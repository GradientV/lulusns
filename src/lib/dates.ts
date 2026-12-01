import type { Weekday } from './hours.ts'

/**
 * Plain "YYYY-MM-DD" dates for the booking form. They're read at noon UTC and formatted in UTC,
 * so a date never slips a day whatever time zone the visitor is in.
 */
function at(date: string): Date {
  const [year, month, day] = date.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, day, 12))
}

const iso = (date: Date) => date.toISOString().slice(0, 10)

/** "2026-11-30" + 2 → "2026-12-02". */
export function addDays(date: string, days: number): string {
  const next = at(date)
  next.setUTCDate(next.getUTCDate() + days)
  return iso(next)
}

export const weekdayOf = (date: string) => at(date).getUTCDay() as Weekday

const format = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...options })

const long = format({ weekday: 'long', month: 'long', day: 'numeric' })
const month = format({ month: 'long' })

/** "Tuesday, December 1". */
export const longDate = (date: string) => long.format(at(date))

/** "December". */
export const monthName = (date: string) => month.format(at(date))
