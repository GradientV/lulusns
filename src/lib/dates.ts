import type { Weekday } from './hours.ts'
import { LOCALES, type Lang } from './i18n.ts'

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

/** One formatter per language. */
function formats(options: Intl.DateTimeFormatOptions): Record<Lang, Intl.DateTimeFormat> {
  const make = (lang: Lang) => new Intl.DateTimeFormat(LOCALES[lang], { timeZone: 'UTC', ...options })
  return { en: make('en'), es: make('es') }
}

const long = formats({ weekday: 'long', month: 'long', day: 'numeric' })
const month = formats({ month: 'long' })

/** "Tuesday, December 1", or "martes, 1 de diciembre". */
export const longDate = (date: string, lang: Lang) => long[lang].format(at(date))

/** "December", or "diciembre". */
export const monthName = (date: string, lang: Lang) => month[lang].format(at(date))
