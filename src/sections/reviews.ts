import { reviews } from '../data/reviews.ts'
import { site } from '../data/site.ts'
import { esc, html } from '../lib/html.ts'
import { container, external } from './ui.ts'

/** The rating as the headline, one quote large, three small, grouped by hairlines. */
export function reviewsSection(): string {
  const [first, ...rest] = reviews
  return html`<section id="reviews" class="py-20 lg:py-28" aria-labelledby="reviews-title">
    <div class="${container}">
      <div class="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <h2 id="reviews-title" class="h2 max-w-[44rem]">${site.rating.stars} stars from ${site.rating.count} reviews on&nbsp;Google.</h2>
        <a class="link" href="${site.links.google}" ${external}>Read them on Google</a>
      </div>

      ${first &&
      html`<figure class="mt-12 max-w-[58rem]">
        <blockquote class="serif text-[clamp(1.6rem,3vw,2.35rem)] leading-[1.2]">“${esc(first.quote)}”</blockquote>
        <figcaption class="mt-5 text-ink/75"><span class="font-medium text-ink">${esc(first.name)}</span>, on ${first.where}, ${first.date}</figcaption>
      </figure>`}

      <div class="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
        ${rest.map(
          (review) => html`<figure class="border-t border-line pt-6">
            <blockquote class="text-[1.06rem] leading-relaxed">“${esc(review.quote)}”</blockquote>
            <figcaption class="mt-4 text-[0.95rem] text-ink/75"><span class="font-medium text-ink">${esc(review.name)}</span>, on ${review.where}, ${review.date}</figcaption>
          </figure>`,
        )}
      </div>
    </div>
  </section>`
}
