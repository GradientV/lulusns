import type { WeeklyHours } from '../lib/hours.ts'

const at = (hour: number, minute = 0) => hour * 60 + minute

/**
 * From their Google listing, Nov 30, 2026. Sunday first. Yelp shows Sunday 10 AM – 5 PM, and a
 * Nov 2023 Google post says "Only Sundays we offer reservations for any occasion", so Sundays are
 * closed to walk-ins and kept for private bookings (see "Sundays" in the Visit section).
 * TODO: confirm with Lulu, and ask about Christmas Eve, Christmas, New Year's Eve and New Year's Day.
 */
export const hours: WeeklyHours = [
  null, // Sunday: private bookings only
  { opens: at(9, 30), closes: at(19) }, // Monday, 9:30 AM to 7 PM
  { opens: at(9, 30), closes: at(19) }, // Tuesday
  { opens: at(9, 30), closes: at(19) }, // Wednesday
  { opens: at(9, 30), closes: at(19) }, // Thursday
  { opens: at(9, 30), closes: at(19) }, // Friday
  { opens: at(9), closes: at(18, 30) }, // Saturday, 9 AM to 6:30 PM
]
