/**
 * Services and prices.
 *
 * The services are theirs: what they list on Google ("Manicure regular, gel, dips Pedicure regular,
 * Gel, Acrylic, après Wax Massaging … advantageous packages"), Instagram, Facebook and Yelp, and
 * what their photos and reviews show (hard gel, cat eye, chrome, French, hand-painted art, gems).
 *
 * TODO: THE PRICES AND TIMES ARE OUR ESTIMATES. No price list is public anywhere. They're anchored
 * to what reviews mention ("The manicure service costs $50", "$80–$100 for dip or GelX sets",
 * "$179 for regular pedi … and mani with almond shape and design") and to nearby salons in 2026.
 * Get Lulu's own list before launch; every price on the site and in booking requests comes from
 * this file. Times are used to work out which start times fit before closing.
 */

export interface Service {
  /** Stable id, used by the Add buttons and the booking form. */
  id: string
  name: string
  /** Dollars. */
  price: number
  /** "from $60": the price depends on length, shape or design. */
  from?: boolean
  /** An extra on top of another service: shown as "+$10". */
  extra?: boolean
  /** Usual length of the appointment, in minutes. */
  minutes: number
  /** A few words, only where the name doesn't explain itself. */
  note?: string
}

export interface MenuGroup {
  id: string
  title: string
  /** One line under the group's heading. */
  intro?: string
  items: readonly Service[]
}

export const menu: readonly MenuGroup[] = [
  {
    id: 'manicures',
    title: 'Manicures',
    items: [
      { id: 'classic-manicure', name: 'Classic manicure', price: 25, minutes: 30, note: 'Shape, cuticle care, a hand massage and regular polish.' },
      { id: 'gel-manicure', name: 'Gel manicure', price: 45, minutes: 45, note: 'Gel color that stays glossy for two to three weeks.' },
      { id: 'dip-manicure', name: 'Dip powder manicure', price: 55, minutes: 50, note: 'SNS powder color on your own nails, strong and light.' },
      { id: 'hard-gel', name: 'Hard gel manicure', price: 60, minutes: 60, note: 'A builder-gel layer that strengthens your own nails.' },
    ],
  },
  {
    id: 'pedicures',
    title: 'Pedicures',
    items: [
      { id: 'classic-pedicure', name: 'Classic pedicure', price: 40, minutes: 40, note: 'A soak, nails and cuticles, callus care, a massage and regular polish.' },
      { id: 'gel-pedicure', name: 'Gel pedicure', price: 55, minutes: 50, note: 'The classic pedicure, finished in gel.' },
      { id: 'spa-pedicure', name: 'Spa pedicure', price: 65, minutes: 60, note: 'Adds a scrub, a mask, hot towels and a longer massage.' },
    ],
  },
  {
    id: 'enhancements',
    title: 'Acrylics and extensions',
    intro: 'Any length and shape: almond, square, coffin or stiletto.',
    items: [
      { id: 'acrylic-full-set', name: 'Acrylic full set', price: 60, from: true, minutes: 75 },
      { id: 'acrylic-fill', name: 'Acrylic fill', price: 45, from: true, minutes: 60 },
      { id: 'gel-x', name: 'Gel-X full set', price: 75, from: true, minutes: 75, note: 'Soft-gel tips (Apres), lighter than acrylic.' },
      { id: 'dip-tips', name: 'Dip powder with tips', price: 65, from: true, minutes: 70 },
    ],
  },
  {
    id: 'extras',
    title: 'French, chrome and art',
    intro: 'Added to any manicure, pedicure or set.',
    items: [
      { id: 'french', name: 'French tips', price: 10, extra: true, minutes: 15, note: 'Classic white, colored, glitter-lined or V.' },
      { id: 'chrome', name: 'Chrome or cat eye', price: 10, extra: true, minutes: 10 },
      { id: 'nail-art', name: 'Hand-painted art', price: 5, from: true, extra: true, minutes: 20, note: 'Priced by the nail: flowers, hearts, cats or your own idea.' },
      { id: 'gems', name: 'Gems, pearls and charms', price: 5, from: true, extra: true, minutes: 10 },
      { id: 'gel-removal', name: 'Gel or dip removal', price: 10, minutes: 15 },
      { id: 'acrylic-removal', name: 'Acrylic removal', price: 15, minutes: 20 },
      { id: 'polish-change', name: 'Polish change', price: 15, minutes: 15, note: 'For hands; on toes it’s $20.' },
    ],
  },
  {
    id: 'waxing',
    title: 'Waxing',
    items: [
      { id: 'wax-eyebrows', name: 'Eyebrows', price: 12, minutes: 10 },
      { id: 'wax-lip', name: 'Upper lip', price: 8, minutes: 5 },
      { id: 'wax-chin', name: 'Chin', price: 10, minutes: 5 },
      { id: 'wax-underarms', name: 'Underarms', price: 20, minutes: 10 },
      { id: 'wax-arms', name: 'Full arms', price: 40, minutes: 25 },
      { id: 'wax-half-legs', name: 'Half legs', price: 40, minutes: 25 },
      { id: 'wax-full-legs', name: 'Full legs', price: 60, minutes: 40 },
      { id: 'wax-bikini', name: 'Bikini', price: 40, minutes: 20 },
    ],
  },
  {
    id: 'packages',
    title: 'Manicure and pedicure together',
    intro: 'Book both and pay less than for each on its own.',
    items: [
      { id: 'classic-mani-pedi', name: 'Classic manicure and pedicure', price: 60, minutes: 70 },
      { id: 'gel-mani-classic-pedi', name: 'Gel manicure and classic pedicure', price: 80, minutes: 85 },
      { id: 'gel-mani-pedi', name: 'Gel manicure and gel pedicure', price: 95, minutes: 95 },
    ],
  },
]

/** TODO: from a Feb 2024 Yelp review ("Monday through Thursday they have specials on manis and pedis"). Confirm it still runs, or set to null. */
export const weekdaySpecial: string | null = 'Monday to Thursday, ask about our manicure and pedicure specials.'

export const services: readonly Service[] = menu.flatMap((group) => group.items)

export const serviceById = (id: string): Service | undefined => services.find((service) => service.id === id)

/** "$45", "from $60", "+$10", "from +$5". */
export function priceLabel(service: Service): string {
  const amount = `${service.extra ? '+' : ''}$${service.price}`
  return service.from ? `from ${amount}` : amount
}

/** "1 hr 25 min", "45 min", "2 hr". */
export function durationLabel(minutes: number): string {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (!hours) return `${rest} min`
  return rest ? `${hours} hr ${rest} min` : `${hours} hr`
}
