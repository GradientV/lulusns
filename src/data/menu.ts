import type { Lang, Text } from '../lib/i18n.ts'

/**
 * Services, in English and Spanish.
 *
 * The services are theirs: what they list on Google ("Manicure regular, gel, dips Pedicure regular,
 * Gel, Acrylic, après Wax Massaging … advantageous packages"), Instagram, Facebook and Yelp, and
 * what their photos and reviews show (hard gel, cat eye, chrome, French, hand-painted art, gems).
 *
 * The site shows no prices (taken off on Dec 4, 2026). The minutes are our estimates; they decide
 * which start times the booking form offers.
 * TODO: confirm the list and the minutes with Lulu.
 */

export interface Service {
  /** Stable id, used by the Add buttons and the booking form. */
  id: string
  name: Text
  /** Usual length of the appointment, in minutes. */
  minutes: number
  /** A few words, only where the name doesn't explain itself. */
  note?: Text
}

export interface MenuGroup {
  id: string
  title: Text
  /** One line under the group's heading. */
  intro?: Text
  items: readonly Service[]
}

export const menu: readonly MenuGroup[] = [
  {
    id: 'manicures',
    title: { en: 'Manicures', es: 'Manicuras' },
    items: [
      {
        id: 'classic-manicure',
        name: { en: 'Classic manicure', es: 'Manicura clásica' },
        minutes: 30,
        note: { en: 'Shape, cuticle care, a hand massage and regular polish.', es: 'Forma, cuidado de cutículas, masaje de manos y esmalte tradicional.' },
      },
      {
        id: 'gel-manicure',
        name: { en: 'Gel manicure', es: 'Manicura en gel' },
        minutes: 45,
        note: { en: 'Gel color that stays glossy for two to three weeks.', es: 'Color en gel que se mantiene brillante de dos a tres semanas.' },
      },
      {
        id: 'dip-manicure',
        name: { en: 'Dip powder manicure', es: 'Manicura con polvo dip' },
        minutes: 50,
        note: { en: 'SNS powder color on your own nails, strong and light.', es: 'Color en polvo SNS sobre tus uñas naturales, resistente y ligero.' },
      },
      {
        id: 'hard-gel',
        name: { en: 'Hard gel manicure', es: 'Manicura en gel duro' },
        minutes: 60,
        note: { en: 'A builder-gel layer that strengthens your own nails.', es: 'Una capa de gel constructor que fortalece tus uñas naturales.' },
      },
    ],
  },
  {
    id: 'pedicures',
    title: { en: 'Pedicures', es: 'Pedicuras' },
    items: [
      {
        id: 'classic-pedicure',
        name: { en: 'Classic pedicure', es: 'Pedicura clásica' },
        minutes: 40,
        note: {
          en: 'A soak, nails and cuticles, callus care, a massage and regular polish.',
          es: 'Remojo, uñas y cutículas, cuidado de callosidades, masaje y esmalte tradicional.',
        },
      },
      {
        id: 'gel-pedicure',
        name: { en: 'Gel pedicure', es: 'Pedicura en gel' },
        minutes: 50,
        note: { en: 'The classic pedicure, finished in gel.', es: 'La pedicura clásica, terminada en gel.' },
      },
      {
        id: 'spa-pedicure',
        name: { en: 'Spa pedicure', es: 'Pedicura spa' },
        minutes: 60,
        note: { en: 'Adds a scrub, a mask, hot towels and a longer massage.', es: 'Con exfoliación, mascarilla, toallas calientes y un masaje más largo.' },
      },
    ],
  },
  {
    id: 'enhancements',
    title: { en: 'Acrylics and extensions', es: 'Acrílicas y extensiones' },
    intro: { en: 'Any length and shape: almond, square, coffin or stiletto.', es: 'Del largo y la forma que quieras: almendra, cuadrada, bailarina o stiletto.' },
    items: [
      { id: 'acrylic-full-set', name: { en: 'Acrylic full set', es: 'Set completo de acrílico' }, minutes: 75 },
      { id: 'acrylic-fill', name: { en: 'Acrylic fill', es: 'Relleno de acrílico' }, minutes: 60 },
      {
        id: 'gel-x',
        name: { en: 'Gel-X full set', es: 'Set completo de Gel-X' },
        minutes: 75,
        note: { en: 'Soft-gel tips (Apres), lighter than acrylic.', es: 'Tips de gel suave (Apres), más ligeros que el acrílico.' },
      },
      { id: 'dip-tips', name: { en: 'Dip powder with tips', es: 'Polvo dip con tips' }, minutes: 70 },
    ],
  },
  {
    id: 'extras',
    title: { en: 'French, chrome and art', es: 'Francés, cromo y diseños' },
    intro: { en: 'Added to any manicure, pedicure or set.', es: 'Para agregar a cualquier manicura, pedicura o set.' },
    items: [
      {
        id: 'french',
        name: { en: 'French tips', es: 'Puntas francesas' },
        minutes: 15,
        note: { en: 'Classic white, colored, glitter-lined or V.', es: 'Blanco clásico, de color, con brillo o en V.' },
      },
      { id: 'chrome', name: { en: 'Chrome or cat eye', es: 'Cromo u ojo de gato' }, minutes: 10 },
      {
        id: 'nail-art',
        name: { en: 'Hand-painted art', es: 'Diseños pintados a mano' },
        minutes: 20,
        note: { en: 'Flowers, hearts, cats or your own idea.', es: 'Flores, corazones, gatitos o tu propia idea.' },
      },
      { id: 'gems', name: { en: 'Gems, pearls and charms', es: 'Piedras, perlas y charms' }, minutes: 10 },
      { id: 'gel-removal', name: { en: 'Gel or dip removal', es: 'Retiro de gel o dip' }, minutes: 15 },
      { id: 'acrylic-removal', name: { en: 'Acrylic removal', es: 'Retiro de acrílico' }, minutes: 20 },
      { id: 'polish-change', name: { en: 'Polish change', es: 'Cambio de esmalte' }, minutes: 15, note: { en: 'Hands or toes.', es: 'En manos o pies.' } },
    ],
  },
  {
    id: 'waxing',
    title: { en: 'Waxing', es: 'Depilación con cera' },
    items: [
      { id: 'wax-eyebrows', name: { en: 'Eyebrows', es: 'Cejas' }, minutes: 10 },
      { id: 'wax-lip', name: { en: 'Upper lip', es: 'Labio superior' }, minutes: 5 },
      { id: 'wax-chin', name: { en: 'Chin', es: 'Barbilla' }, minutes: 5 },
      { id: 'wax-underarms', name: { en: 'Underarms', es: 'Axilas' }, minutes: 10 },
      { id: 'wax-arms', name: { en: 'Full arms', es: 'Brazos completos' }, minutes: 25 },
      { id: 'wax-half-legs', name: { en: 'Half legs', es: 'Media pierna' }, minutes: 25 },
      { id: 'wax-full-legs', name: { en: 'Full legs', es: 'Pierna completa' }, minutes: 40 },
      { id: 'wax-bikini', name: { en: 'Bikini', es: 'Bikini' }, minutes: 20 },
    ],
  },
  {
    id: 'packages',
    title: { en: 'Manicure and pedicure together', es: 'Manicura y pedicura juntas' },
    intro: { en: 'Book both and pay less than for each on its own.', es: 'Reserva las dos y paga menos que por separado.' },
    items: [
      { id: 'classic-mani-pedi', name: { en: 'Classic manicure and pedicure', es: 'Manicura y pedicura clásicas' }, minutes: 70 },
      { id: 'gel-mani-classic-pedi', name: { en: 'Gel manicure and classic pedicure', es: 'Manicura en gel y pedicura clásica' }, minutes: 85 },
      { id: 'gel-mani-pedi', name: { en: 'Gel manicure and gel pedicure', es: 'Manicura y pedicura en gel' }, minutes: 95 },
    ],
  },
]

/** TODO: from a Feb 2024 Yelp review ("Monday through Thursday they have specials on manis and pedis"). Confirm it still runs, or set to null. */
export const weekdaySpecial: Text | null = {
  en: 'Monday to Thursday, ask about our manicure and pedicure specials.',
  es: 'De lunes a jueves, pregunta por nuestras promociones de manicura y pedicura.',
}

export const services: readonly Service[] = menu.flatMap((group) => group.items)

export const serviceById = (id: string): Service | undefined => services.find((service) => service.id === id)

/** "1 hr 25 min", "45 min", "2 hr"; in Spanish "1 h 25 min". */
export function durationLabel(minutes: number, lang: Lang): string {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  const hr = lang === 'es' ? 'h' : 'hr'
  if (!hours) return `${rest} min`
  return rest ? `${hours} ${hr} ${rest} min` : `${hours} ${hr}`
}
