import type { Lang } from './i18n.ts'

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

/** English names, also used for schema.org. */
export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const
/** English short names, also used to read the weekday back from `Intl`. */
export const SHORT_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const

/** Spanish names are lower case in a sentence ("abre el lunes"); `capitalize` them to start a label. */
const DAY_NAMES_ES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'] as const
const SHORT_DAYS_ES = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'] as const

/** "Monday", or "lunes". */
export const dayName = (day: Weekday, lang: Lang): string => (lang === 'es' ? DAY_NAMES_ES : DAY_NAMES)[day]

/** "Mon", or "lun". */
export const shortDay = (day: Weekday, lang: Lang): string => (lang === 'es' ? SHORT_DAYS_ES : SHORT_DAYS)[day]

/** "lunes a viernes" → "Lunes a viernes". */
export const capitalize = (text: string): string => text.charAt(0).toUpperCase() + text.slice(1)

/** Monday-first order for printed hours. */
export const WEEK_ORDER: readonly Weekday[] = [1, 2, 3, 4, 5, 6, 0]

/** No-break space, so a time never wraps between the number and AM/PM. */
const NBSP = ' '

/** 570 → "9:30 AM", 1140 → "7 PM", 720 → "12 PM". In Spanish, "9:30 a.m.", as US Spanish writes it. */
export function formatTime(minutes: number, lang: Lang): string {
  const hour = Math.floor(minutes / 60) % 24
  const minute = minutes % 60
  const clock = hour % 12 || 12
  const time = minute ? `${clock}:${String(minute).padStart(2, '0')}` : String(clock)
  const period = lang === 'es' ? (hour < 12 ? 'a.m.' : 'p.m.') : hour < 12 ? 'AM' : 'PM'
  return `${time}${NBSP}${period}`
}

/** Spanish says "las 7" but "la 1". */
const article = (minutes: number) => ((Math.floor(minutes / 60) % 12 || 12) === 1 ? 'la' : 'las')

/** "at 7 PM", or "a las 7 p.m." ("a la 1 p.m." at one o'clock). */
export function atTime(minutes: number, lang: Lang): string {
  const time = formatTime(minutes, lang)
  return lang === 'es' ? `a ${article(minutes)} ${time}` : `at ${time}`
}

/** "9:30 AM – 7 PM", or "Closed". */
export function formatHours(day: Day, lang: Lang): string {
  if (!day) return lang === 'es' ? 'Cerrado' : 'Closed'
  return `${formatTime(day.opens, lang)} – ${formatTime(day.closes, lang)}`
}

/** 24-hour "HH:MM" for schema.org, e.g. 570 → "09:30". */
export function toIsoTime(minutes: number): string {
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`
}

/** Collapses consecutive days with the same hours: "Monday to Friday", or "Lunes a viernes". */
export function summarizeWeek(week: WeeklyHours, lang: Lang): { days: string; hours: string; closed: boolean }[] {
  const groups: { days: Weekday[]; hours: string; closed: boolean }[] = []
  for (const day of WEEK_ORDER) {
    const hours = formatHours(week[day], lang)
    const last = groups.at(-1)
    if (last?.hours === hours) last.days.push(day)
    else groups.push({ days: [day], hours, closed: !week[day] })
  }
  return groups.map(({ days, hours, closed }) => {
    const first = dayName(days[0], lang)
    if (days.length === 1) return { days: capitalize(first), hours, closed }
    const joiner = lang === 'es' ? (days.length === 2 ? ' y ' : ' a ') : days.length === 2 ? ' & ' : ' to '
    return { days: capitalize(`${first}${joiner}${dayName(days[days.length - 1], lang)}`), hours, closed }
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

/**
 * "Open now until 7 PM", "Closing soon, at 7 PM", "Closed now, opens at 9:30 AM", "Closed now, opens
 * Monday at 9:30 AM". In Spanish: "Abierto ahora, hasta las 7 p.m.", "Cierra pronto, a las 7 p.m.",
 * "Cerrado ahora, abre a las 9:30 a.m.", "Cerrado ahora, abre el lunes a las 9:30 a.m.".
 */
export function getOpenStatus(week: WeeklyHours, now: ZonedTime, lang: Lang): OpenStatus {
  const es = lang === 'es'
  const today = week[now.day]
  if (today && now.minutes >= today.opens && now.minutes < today.closes) {
    if (today.closes - now.minutes <= 30) {
      return { state: 'closing', label: es ? `Cierra pronto, ${atTime(today.closes, lang)}` : `Closing soon, ${atTime(today.closes, lang)}` }
    }
    const until = formatTime(today.closes, lang)
    return { state: 'open', label: es ? `Abierto ahora, hasta ${article(today.closes)} ${until}` : `Open now until ${until}` }
  }
  if (today && now.minutes < today.opens) {
    return { state: 'closed', label: es ? `Cerrado ahora, abre ${atTime(today.opens, lang)}` : `Closed now, opens ${atTime(today.opens, lang)}` }
  }

  for (let offset = 1; offset <= 7; offset++) {
    const day = ((now.day + offset) % 7) as Weekday
    const next = week[day]
    if (!next) continue
    const when = offset === 1 ? (es ? 'mañana' : 'tomorrow') : es ? `el ${dayName(day, lang)}` : dayName(day, lang)
    return { state: 'closed', label: es ? `Cerrado ahora, abre ${when} ${atTime(next.opens, lang)}` : `Closed now, opens ${when} ${atTime(next.opens, lang)}` }
  }
  return { state: 'closed', label: es ? 'Cerrado' : 'Closed' }
}
