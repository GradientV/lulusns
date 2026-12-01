/**
 * Crops and sizes the salon's photos for the site, with macOS's built-in `sips` (no extra tools).
 *
 *   npm run photos
 *
 * Reads the originals from images-raw/ (kept on this computer, not pushed), crops each one to the
 * box below, and writes `public/images/${name}-${width}.jpg` for every width up to the crop's own
 * width. src/data/photos.ts lists the same names, widths and ratios, so after changing a crop here,
 * update the ratio and widths there too.
 *
 * Every photo is the salon's own: frames and photos Lulu's posted to their Google listing, their
 * Instagram and Facebook, and Yelp photos that carry their TikTok watermark or business card.
 * Context/research-notes.md has the sources.
 */
import { execFileSync } from 'node:child_process'
import { mkdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'

interface Job {
  name: string
  /** Path inside images-raw/. */
  src: string
  /** Crop box in source pixels: left, top, width, height. */
  crop: readonly [x: number, y: number, w: number, h: number]
  /** Widths to write. Anything wider than the crop is skipped; the crop's own width is always written. */
  widths: readonly number[]
}

const QUALITY = 74

const jobs: readonly Job[] = [
  // First screen: the tall photo and the two beside it.
  { name: 'red-french', src: 'batch-1/g-03-photo.jpg', crop: [290, 0, 960, 1200], widths: [480, 720] },
  { name: 'heart-french', src: 'batch-1/g-02.jpg', crop: [40, 500, 600, 600], widths: [320, 480] },
  { name: 'burgundy-chrome', src: 'batch-1/g-01.jpg', crop: [80, 400, 600, 600], widths: [320, 480] },

  // Our work: 4:5.
  { name: 'chocolate-french', src: 'batch-1/g-07.jpg', crop: [0, 260, 720, 900], widths: [400, 560] },
  { name: 'pink-v-french', src: 'yelp/y26-0c_k5bDCvJUf2T7nJYlJqA.jpg', crop: [150, 0, 800, 1000], widths: [400, 560] },
  { name: 'black-cats', src: 'batch-1/g-09.jpg', crop: [60, 320, 600, 750], widths: [400] },
  { name: 'navy-french', src: 'yelp/y22-mChDazcNoLCPsLbDzHHnVA.jpg', crop: [80, 60, 600, 750], widths: [400] },
  { name: 'blue-chrome-flowers', src: 'batch-1/g-04.jpg', crop: [60, 180, 640, 800], widths: [400] },
  { name: 'doodle-art', src: 'batch-1/g-06.jpg', crop: [150, 540, 440, 550], widths: [400] },
  { name: 'stiletto-french', src: 'yelp/y09-7dmpmkgW1YMjEAwSuA5HPg.jpg', crop: [180, 0, 720, 900], widths: [400, 560] },
  { name: 'glazed-pink', src: 'batch-1/g-08.jpg', crop: [140, 300, 480, 600], widths: [400] },
  { name: 'gold-swirl-french', src: 'facebook/fb-122217583382036609.jpg', crop: [42, 0, 330, 413], widths: [] },
  { name: 'dots-and-stripes', src: 'batch-1/g-05.jpg', crop: [120, 580, 400, 500], widths: [] },
  { name: 'iridescent-chrome', src: 'yelp/y19-aH0L9h4GjfygcJOTR6iQnA.jpg', crop: [220, 0, 600, 750], widths: [400] },
  { name: 'lilac-hearts', src: 'batch-1/g-10.jpg', crop: [40, 380, 560, 700], widths: [400] },

  // Our story.
  { name: 'spa-letters', src: 'yelp/y20-VYwzFL6cJUOmKVpNBo_4mw.jpg', crop: [90, 140, 472, 590], widths: [400] },
  { name: 'business-card', src: 'yelp/y24-A4AeUgweAzVEy4lXwVsm9A.jpg', crop: [0, 99, 750, 900], widths: [400, 560] },
  { name: 'pastel-french', src: 'facebook/fb-122216678690036609.jpg', crop: [42, 0, 330, 413], widths: [] },
  { name: 'polish-shelves', src: 'batch-1/ig-2026-10-24-De4tMEeJ7QI.jpg', crop: [0, 40, 360, 450], widths: [] },
]

const root = join(import.meta.dirname, '..')
const raw = join(root, 'images-raw')
const out = join(root, 'public', 'images')
const tmp = join(root, 'images-raw', '.crop.jpg')

mkdirSync(out, { recursive: true })

const sips = (...args: string[]) => execFileSync('sips', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] })

/** Width and height of an image, read back with sips. */
function size(file: string): [number, number] {
  const out = sips('-g', 'pixelWidth', '-g', 'pixelHeight', file)
  const read = (key: string) => Number(out.match(new RegExp(`${key}: (\\d+)`))?.[1])
  return [read('pixelWidth'), read('pixelHeight')]
}

for (const job of jobs) {
  const [x, y, w, h] = job.crop
  sips('-c', String(h), String(w), '--cropOffset', String(y), String(x), join(raw, job.src), '--out', tmp)
  // sips skips a crop without an error when the box touches the right and bottom edges at once
  // (with any offset), so check what came out. Moving the box in by a pixel fixes it.
  const [cw, ch] = size(tmp)
  if (cw !== w || ch !== h) {
    throw new Error(`${job.name}: sips gave ${cw}×${ch}, not ${w}×${h}. If the box ends at the image's right and bottom edges, move it in by 1px.`)
  }
  const widths = [...new Set([...job.widths.filter((width) => width < w), w])].sort((a, b) => a - b)
  for (const width of widths) {
    const file = join(out, `${job.name}-${width}.jpg`)
    sips('--resampleWidth', String(width), '-s', 'format', 'jpeg', '-s', 'formatOptions', String(QUALITY), tmp, '--out', file)
  }
  console.log(`${job.name}: ${widths.join(', ')} (ratio ${w}:${h})`)
}

rmSync(tmp, { force: true })
