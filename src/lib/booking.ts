import { hours } from '../data/hours.ts'
import type { Service } from '../data/menu.ts'
import { site } from '../data/site.ts'
import { addDays, longDate, weekdayOf } from './dates.ts'
import { atTime, type ZonedTime } from './hours.ts'
import type { Lang } from './i18n.ts'

/**
 * The booking request: which days and start times to offer, and the message the customer sends
 * on WhatsApp or by text. Nothing is booked automatically; Lulu's replies to confirm, the way they
 * take bookings now.
 */

/** Start times every half hour. */
export const SLOT_STEP = 30
/** How far ahead a same-day request has to be, in minutes. */
export const LEAD_TIME = 60
/** How many open days to offer. */
export const DAYS_AHEAD = 14

/** The next `count` dates the salon is open, starting today. */
export function openDates(now: ZonedTime, count = DAYS_AHEAD): string[] {
  const dates: string[] = []
  for (let offset = 0; dates.length < count && offset < count * 2; offset++) {
    const date = addDays(now.date, offset)
    if (hours[weekdayOf(date)]) dates.push(date)
  }
  return dates
}

/** Total minutes for the chosen services, at least one slot. */
export const totalMinutes = (services: readonly Service[]) => Math.max(SLOT_STEP, services.reduce((sum, service) => sum + service.minutes, 0))

/**
 * Start times on `date` (minutes after midnight) that finish by closing time. Today, only times at
 * least an hour from now.
 */
export function startTimes(date: string, minutes: number, now: ZonedTime): number[] {
  const day = hours[weekdayOf(date)]
  if (!day) return []
  const earliest = date === now.date ? Math.ceil((now.minutes + LEAD_TIME) / SLOT_STEP) * SLOT_STEP : day.opens
  const times: number[] = []
  for (let time = Math.max(day.opens, earliest); time + minutes <= day.closes; time += SLOT_STEP) times.push(time)
  return times
}

export interface BookingRequest {
  services: readonly Service[]
  date?: string
  time?: number
  name: string
  phone: string
  /** Someone they'd like to book with. */
  withWhom: string
  notes: string
  /** A photo from "Our work" they want copied. */
  look?: string
}

/** The message's labels. A customer on the Spanish pages writes to the salon in Spanish. */
const MESSAGE = {
  en: {
    hello: `Hi ${site.name}! I’d like to book an appointment.`,
    services: 'Services',
    day: 'Day',
    name: 'Name',
    phone: 'Phone',
    with: 'With',
    look: 'Look from your website',
    notes: 'Notes',
  },
  es: {
    hello: `¡Hola, ${site.name}! Quisiera hacer una cita.`,
    services: 'Servicios',
    day: 'Día',
    name: 'Nombre',
    phone: 'Teléfono',
    with: 'Con',
    look: 'Diseño de su página web',
    notes: 'Notas',
  },
} satisfies Record<Lang, Record<string, string>>

/** The message that goes to the salon. Plain text, one fact per line, so it reads well in WhatsApp. */
export function bookingMessage(request: BookingRequest, lang: Lang): string {
  const { services, date, time, name, phone, withWhom, notes, look } = request
  const m = MESSAGE[lang]
  const lines = [m.hello, '']
  if (services.length) lines.push(`${m.services}: ${services.map((service) => service.name[lang]).join(', ')}`)
  if (date) lines.push(`${m.day}: ${longDate(date, lang)}${time !== undefined ? ` ${atTime(time, lang)}` : ''}`)
  if (name.trim()) lines.push(`${m.name}: ${name.trim()}`)
  if (phone.trim()) lines.push(`${m.phone}: ${phone.trim()}`)
  if (withWhom.trim()) lines.push(`${m.with}: ${withWhom.trim()}`)
  if (look) lines.push(`${m.look}: ${look}`)
  if (notes.trim()) lines.push(`${m.notes}: ${notes.trim()}`)
  // Plain spaces in place of the no-break ones in times, for apps that show them oddly.
  return lines.join('\n').replaceAll(' ', ' ')
}

/** At least ten digits, so the salon can text back. */
export const isPhone = (value: string) => value.replace(/\D/g, '').length >= 10
