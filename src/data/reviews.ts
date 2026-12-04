import type { Text } from '../lib/i18n.ts'

export interface Review {
  /** In English, word for word as posted. The Spanish is our translation, and the page says so. */
  quote: Text
  name: string
  /** Where it was posted, and when. */
  where: 'Google' | 'Yelp'
  date: Text
}

/**
 * Picked for the work, the staff and how easy it is to book. Quoted word for word, cut with an
 * ellipsis; only capital letters were added where the reviewer typed in lower case.
 * TODO: get Lulu's OK on the picks, and Nicole's on being named.
 */
export const reviews: readonly Review[] = [
  {
    quote: {
      en: 'Love coming here. Nicole did an amazing job with my crazy design concept I approached her with.',
      es: 'Me encanta venir aquí. Nicole hizo un trabajo increíble con la loca idea de diseño que le llevé.',
    },
    name: 'Erica W.',
    where: 'Google',
    date: { en: 'November 2026', es: 'noviembre de 2026' },
  },
  {
    quote: {
      en: 'Consistently delivers very good quality manicures and pedicures with a friendly and very attentive staff. The salon is impeccably clean, displays a huge selection of colors…',
      es: 'Siempre ofrece manicuras y pedicuras de muy buena calidad, con un personal amable y muy atento. El salón está impecablemente limpio y tiene una enorme variedad de colores…',
    },
    name: 'Otilia',
    where: 'Google',
    date: { en: '2025', es: '2025' },
  },
  {
    quote: {
      en: 'Everyone in here is always so sweet making appointments are very easy… My nails always come out fantastic!',
      es: 'Todos aquí son siempre muy amables y hacer una cita es muy fácil… ¡Mis uñas siempre quedan fantásticas!',
    },
    name: 'Francesca C.',
    where: 'Yelp',
    date: { en: 'January 2026', es: 'enero de 2026' },
  },
  {
    quote: {
      en: 'I had my gel manicure done by Nicole and it turned out amazing! The owner is very attentive and welcoming towards all clients.',
      es: '¡Nicole me hizo la manicura en gel y quedó increíble! La dueña es muy atenta y recibe muy bien a todos los clientes.',
    },
    name: 'Celly L.',
    where: 'Yelp',
    date: { en: 'November 2024', es: 'noviembre de 2024' },
  },
]
