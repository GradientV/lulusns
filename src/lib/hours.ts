/** 0 = Sunday … 6 = Saturday, matching `Date#getDay()`. */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6

export interface OpeningHours {
  /** Minutes after midnight, e.g. `9 * 60 + 30` for 9:30 AM. */
  opens: number
  /** Minutes after the same midnight. */
  closes: number
}

export type Day = OpeningHours | null

/** One entry per weekday, Sunday first. `null` means closed all day. */
export type WeeklyHours = readonly [Day, Day, Day, Day, Day, Day, Day]

export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const
export const SHORT_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const

/** Monday-first order for printed hours. */
export const WEEK_ORDER: readonly Weekday[] = [1, 2, 3, 4, 5, 6, 0]

/** No-break space, so a time never wraps between the number and AM/PM. */
const NBSP = ' '

/** 570 → "9:30 AM", 1140 → "7 PM", 720 → "12 PM". */
export function formatTime(minutes: number): string {
  const hour = Math.floor(minutes / 60) % 24
  const minute = minutes % 60
  const clock = hour % 12 || 12
  const time = minute ? `${clock}:${String(minute).padStart(2, '0')}` : String(clock)
  return `${time}${NBSP}${hour < 12 ? 'AM' : 'PM'}`
}

/** "9:30 AM – 7 PM", or "Closed". */
export function formatHours(day: Day): string {
  if (!day) return 'Closed'
  return `${formatTime(day.opens)} – ${formatTime(day.closes)}`
}

/** 24-hour "HH:MM" for schema.org, e.g. 570 → "09:30". */
export function toIsoTime(minutes: number): string {
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`
}

/**
 * Collapses consecutive days with the same hours. Long: "Monday to Friday". Short: "Mon–Fri".
 */
export function summarizeWeek(week: WeeklyHours, style: 'short' | 'long' = 'long'): { days: string; hours: string }[] {
  const groups: { days: Weekday[]; hours: string }[] = []
  for (const day of WEEK_ORDER) {
    const hours = formatHours(week[day])
    const last = groups.at(-1)
    if (last?.hours === hours) last.days.push(day)
    else groups.push({ days: [day], hours })
  }
  return groups.map(({ days, hours }) => {
    const first = days[0]
    const last = days[days.length - 1]
    const names = style === 'short' ? SHORT_DAYS : DAY_NAMES
    if (first === last) return { days: names[first], hours }
    const joiner = style === 'short' ? '–' : days.length === 2 ? ' & ' : ' to '
    return { days: `${names[first]}${joiner}${names[last]}`, hours }
  })
}

export interface ZonedTime {
  day: Weekday
  /** Minutes after midnight. */
  minutes: number
  /** "2026-11-30". */
  date: string
}

/** The weekday, time and date at the salon, whatever the visitor's own time zone. */
export function nowInNewYork(now = new Date()): ZonedTime {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    weekday: 'short',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(now)
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? ''
  const day = SHORT_DAYS.indexOf(part('weekday') as (typeof SHORT_DAYS)[number])
  return {
    day: (day === -1 ? now.getDay() : day) as Weekday,
    minutes: (Number(part('hour')) % 24) * 60 + Number(part('minute')),
    date: `${part('year')}-${part('month')}-${part('day')}`,
  }
}

export interface OpenStatus {
  state: 'open' | 'closing' | 'closed'
  /** "Open now until 7 PM". */
  label: string
}

/** "Open now until 7 PM", "Closing soon, at 7 PM", "Closed now, opens at 9:30 AM", "Closed now, opens Monday at 9:30 AM". */
export function getOpenStatus(week: WeeklyHours, now: ZonedTime): OpenStatus {
  const today = week[now.day]
  if (today && now.minutes >= today.opens && now.minutes < today.closes) {
    const until = formatTime(today.closes)
    if (today.closes - now.minutes <= 30) return { state: 'closing', label: `Closing soon, at ${until}` }
    return { state: 'open', label: `Open now until ${until}` }
  }
  if (today && now.minutes < today.opens) return { state: 'closed', label: `Closed now, opens at ${formatTime(today.opens)}` }

  for (let offset = 1; offset <= 7; offset++) {
    const day = ((now.day + offset) % 7) as Weekday
    const next = week[day]
    if (!next) continue
    return { state: 'closed', label: `Closed now, opens ${offset === 1 ? 'tomorrow' : DAY_NAMES[day]} at ${formatTime(next.opens)}` }
  }
  return { state: 'closed', label: 'Closed' }
}
