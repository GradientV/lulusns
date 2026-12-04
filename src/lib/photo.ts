import { esc } from './html.ts'
import type { Lang, Text } from './i18n.ts'

export interface Photo {
  /** What's in the photo. In "Our work" it's also the caption, and what "Book this look" sends. */
  alt: Text
  /** Width ÷ height, as cropped by scripts/photos.ts. The space is reserved before it loads. */
  ratio: number
  /** Widths saved in public/images, smallest first. */
  widths: readonly number[]
  /** URL for the photo at `width` pixels wide (or the next size up). */
  url(width: number): string
  /** Where it was posted, for knowing what's theirs and what to ask about. */
  source: string
}

/**
 * One of the salon's photos, cropped by scripts/photos.ts and saved in public/images as
 * `${name}-${width}.jpg` for each of `widths`.
 */
export function local(name: string, options: { alt: Text; ratio: number; widths: readonly number[]; source: string }): Photo {
  const { widths } = options
  return {
    ...options,
    url: (width) => `/images/${name}-${widths.find((w) => w >= width) ?? widths[widths.length - 1]}.jpg`,
  }
}

/** The biggest size saved, for the photo viewer. */
export const largest = (photo: Photo) => photo.url(photo.widths[photo.widths.length - 1])

export interface ImgOptions {
  /** The page's language, for the alt text. */
  lang: Lang
  /** Width of the default `src`. The height follows from the photo's ratio. */
  width: number
  /** The `sizes` attribute, e.g. `(min-width: 1024px) 25vw, 50vw`. */
  sizes: string
  class?: string
  /** Load right away at high priority. Only for the first screen. */
  priority?: boolean
  /** Empty alt, for photos next to text that already says the same thing. */
  decorative?: boolean
}

export function img(photo: Photo, options: ImgOptions): string {
  const { lang, width, sizes, class: className = '', priority = false, decorative = false } = options
  const height = Math.round(width / photo.ratio)
  const srcset = esc(photo.widths.map((w) => `${photo.url(w)} ${w}w`).join(', '))
  const loading = priority ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'
  const alt = decorative ? '' : esc(photo.alt[lang])
  return `<img src="${esc(photo.url(width))}" srcset="${srcset}" sizes="${sizes}" width="${width}" height="${height}" alt="${alt}" class="${className}" ${loading}>`
}
