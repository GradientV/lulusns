export interface Review {
  quote: string
  name: string
  /** Where it was posted, and when. */
  where: 'Google' | 'Yelp'
  date: string
}

/**
 * Picked for the work, the staff and how easy it is to book. Quoted word for word, cut with an
 * ellipsis; only capital letters were added where the reviewer typed in lower case.
 * TODO: get Lulu's OK on the picks, and Nicole's on being named.
 */
export const reviews: readonly Review[] = [
  {
    quote: 'Love coming here. Nicole did an amazing job with my crazy design concept I approached her with.',
    name: 'Erica W.',
    where: 'Google',
    date: 'November 2026',
  },
  {
    quote:
      'Consistently delivers very good quality manicures and pedicures with a friendly and very attentive staff. The salon is impeccably clean, displays a huge selection of colors…',
    name: 'Otilia',
    where: 'Google',
    date: '2025',
  },
  {
    quote: 'Everyone in here is always so sweet making appointments are very easy… My nails always come out fantastic!',
    name: 'Francesca C.',
    where: 'Yelp',
    date: 'January 2026',
  },
  {
    quote: 'I had my gel manicure done by Nicole and it turned out amazing! The owner is very attentive and welcoming towards all clients.',
    name: 'Celly L.',
    where: 'Yelp',
    date: 'November 2024',
  },
]
