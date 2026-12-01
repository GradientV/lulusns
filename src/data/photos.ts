import { local, type Photo } from '../lib/photo.ts'

/**
 * The salon's own photos: frames and photos Lulu's posted to their Google listing, their Instagram
 * and Facebook, and Yelp photos that carry their TikTok watermark or business card. Cropped and
 * sized by scripts/photos.ts (`npm run photos`); the ratio and widths here match that script.
 *
 * `alt` describes the set, and in "Our work" it's also the caption and what "Book this look" sends.
 * TODO: ask Lulu for the originals (these are re-compressed by the apps), a photo of the
 * storefront, and one of the room, and check she's happy with every photo here.
 */
export const photos = {
  // First screen.
  redFrench: local('red-french', {
    alt: 'Almond nails with red French tips edged in gold glitter, on the pink cushion at a station',
    ratio: 4 / 5,
    widths: [480, 720, 960],
    source: 'Google listing, photo posted by Lulus Nail & Spa',
  }),
  heartFrench: local('heart-french', {
    alt: 'Almond nails with white French tips and a small red heart on each',
    ratio: 1,
    widths: [320, 480, 600],
    source: 'Google listing, video posted by Lulus Nail & Spa',
  }),
  burgundyChrome: local('burgundy-chrome', {
    alt: 'Almond nails mixing burgundy, chrome outlines and pearl-lined tips, with hand-painted hearts',
    ratio: 1,
    widths: [320, 480, 600],
    source: 'Google listing, video posted by Lulus Nail & Spa (also on Instagram, Nov 10, 2026)',
  }),

  // Our work.
  chocolateFrench: local('chocolate-french', {
    alt: 'Almond nails with chocolate-brown French tips, stripes, white flowers and gems',
    ratio: 4 / 5,
    widths: [400, 560, 720],
    source: 'Google listing, video posted by Lulus Nail & Spa',
  }),
  pinkVFrench: local('pink-v-french', {
    alt: 'Long square nails in pink with a V French and a hand-painted flower',
    ratio: 4 / 5,
    widths: [400, 560, 800],
    source: 'Yelp, salon photo (their SPA letters)',
  }),
  blackCats: local('black-cats', {
    alt: 'Short almond nails with black French tips and painted black cats',
    ratio: 4 / 5,
    widths: [400, 600],
    source: 'Google listing, video posted by Lulus Nail & Spa',
  }),
  navyFrench: local('navy-french', {
    alt: 'Almond nails with navy French tips, a thin gold line and tiny navy hearts',
    ratio: 4 / 5,
    widths: [400, 600],
    source: 'Yelp, salon photo (their pink fur)',
  }),
  blueChromeFlowers: local('blue-chrome-flowers', {
    alt: 'Short square nails in pearly baby blue and pink, with 3D flowers',
    ratio: 4 / 5,
    widths: [400, 640],
    source: 'Google listing, video posted by Lulus Nail & Spa',
  }),
  doodleArt: local('doodle-art', {
    alt: 'Short nails with neon doodles, stitches and a patchwork bear',
    ratio: 4 / 5,
    widths: [400, 440],
    source: 'Google listing, video posted by Lulus Nail & Spa (also on Instagram, Nov 23, 2026)',
  }),
  stilettoFrench: local('stiletto-french', {
    alt: 'Long stiletto nails with a classic white French',
    ratio: 4 / 5,
    widths: [400, 560, 720],
    source: 'Yelp, salon photo with their TikTok watermark (cropped out)',
  }),
  glazedPink: local('glazed-pink', {
    alt: 'Almond nails in glazed pink chrome',
    ratio: 4 / 5,
    widths: [400, 480],
    source: 'Google listing, video posted by Lulus Nail & Spa',
  }),
  goldSwirlFrench: local('gold-swirl-french', {
    alt: 'Almond nails with white French tips, gold chrome swirls and gems',
    ratio: 330 / 413,
    widths: [330],
    source: 'Facebook, photo posted by lulus Nails & spa',
  }),
  dotsAndStripes: local('dots-and-stripes', {
    alt: 'Almond nails mixing yellow polka dots, pink stripes and plaid',
    ratio: 4 / 5,
    widths: [400],
    source: 'Google listing, video posted by Lulus Nail & Spa',
  }),
  iridescentChrome: local('iridescent-chrome', {
    alt: 'Almond nails in iridescent blue chrome, next to a Lulu’s business card',
    ratio: 4 / 5,
    widths: [400, 600],
    source: 'Yelp, salon photo (their business card)',
  }),
  lilacHearts: local('lilac-hearts', {
    alt: 'Short nails in lilac, white and black, with hand-painted hearts',
    ratio: 4 / 5,
    widths: [400, 560],
    source: 'Google listing, video posted by Lulus Nail & Spa',
  }),

  // Our story.
  spaLetters: local('spa-letters', {
    alt: 'Square nails with a dark French outlined in white, in front of the white SPA letters on the salon’s shelf',
    ratio: 4 / 5,
    widths: [400, 472],
    source: 'Yelp, salon photo with their TikTok watermark (cropped out)',
  }),
  businessCard: local('business-card', {
    alt: 'Pale pink almond nails above the Lulu’s business card, with the hand holding a polish brush and “20 23”',
    ratio: 5 / 6,
    widths: [400, 560, 750],
    source: 'Yelp, salon photo (their business card)',
  }),
  pastelFrench: local('pastel-french', {
    alt: 'Almond nails with pastel blue and mint French tips and a painted daisy, beside a pink Lulu’s plaque',
    ratio: 330 / 413,
    widths: [330],
    source: 'Facebook, photo posted by lulus Nails & spa',
  }),
  polishShelves: local('polish-shelves', {
    alt: 'Burgundy and white French nails with gems on white fur, with the polish shelves behind',
    ratio: 4 / 5,
    widths: [360],
    source: 'Instagram, reel posted by @lulus.nails.spa on Oct 24, 2026',
  }),
} satisfies Record<string, Photo>

/** "Our work", in order. The first one is shown larger. */
export const work: readonly Photo[] = [
  photos.chocolateFrench,
  photos.pinkVFrench,
  photos.blackCats,
  photos.navyFrench,
  photos.blueChromeFlowers,
  photos.doodleArt,
  photos.stilettoFrench,
  photos.glazedPink,
  photos.goldSwirlFrench,
  photos.dotsAndStripes,
  photos.iridescentChrome,
  photos.lilacHearts,
]
