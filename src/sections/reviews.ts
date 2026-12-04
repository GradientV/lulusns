import { reviews, type Review } from '../data/reviews.ts'
import { site } from '../data/site.ts'
import { esc, html } from '../lib/html.ts'
import type { Lang } from '../lib/i18n.ts'
import { container, external } from './ui.ts'

const copy: Record<Lang, { title: string; readThem: string; on: string; translated: string | null }> = {
  en: {
    title: `${site.rating.stars} stars from ${site.rating.count} reviews on&nbsp;Google.`,
    readThem: 'Read them on Google',
    on: 'on',
    translated: null,
  },
  es: {
    title: `${site.rating.stars} estrellas en ${site.rating.count} reseñas de&nbsp;Google.`,
    readThem: 'Léelas en Google',
    on: 'en',
    // The reviews were written in English; say these are our translations.
    translated: 'Reseñas traducidas del inglés.',
  },
}

/** "Erica W., on Google, November 2026". */
const byline = (review: Review, lang: Lang) => html`<span class="font-medium text-ink">${esc(review.name)}</span>, ${copy[lang].on} ${review.where}, ${review.date[lang]}`

/** The rating as the headline, one quote large, three small, grouped by hairlines. */
export function reviewsSection(lang: Lang): string {
  const c = copy[lang]
  const [first, ...rest] = reviews
  return html`<section id="reviews" class="py-20 lg:py-28" aria-labelledby="reviews-title">
    <div class="${container}">
      <div class="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <h2 id="reviews-title" class="h2 max-w-[44rem]">${c.title}</h2>
        <div class="space-y-1 sm:text-right">
          <a class="link" href="${site.links.google}" ${external}>${c.readThem}</a>
          ${c.translated && html`<p class="text-[0.95rem] text-ink/70">${c.translated}</p>`}
        </div>
      </div>

      ${first &&
      html`<figure class="mt-12 max-w-[58rem]">
        <blockquote class="serif text-[clamp(1.6rem,3vw,2.35rem)] leading-[1.2]">“${esc(first.quote[lang])}”</blockquote>
        <figcaption class="mt-5 text-ink/75">${byline(first, lang)}</figcaption>
      </figure>`}

      <div class="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
        ${rest.map(
          (review) => html`<figure class="border-t border-line pt-6">
            <blockquote class="text-[1.06rem] leading-relaxed">“${esc(review.quote[lang])}”</blockquote>
            <figcaption class="mt-4 text-[0.95rem] text-ink/75">${byline(review, lang)}</figcaption>
          </figure>`,
        )}
      </div>
    </div>
  </section>`
}
