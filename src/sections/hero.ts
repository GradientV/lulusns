import { photos } from '../data/photos.ts'
import { site } from '../data/site.ts'
import { html } from '../lib/html.ts'
import type { Lang } from '../lib/i18n.ts'
import { icon } from '../lib/icons.ts'
import { img } from '../lib/photo.ts'
import { container, openStatus } from './ui.ts'

const copy: Record<Lang, { title: string; lede: string; book: string; allHours: string }> = {
  en: {
    title: '<span class="whitespace-nowrap">Hand-painted</span> nail art, gel and acrylics in Middle&nbsp;Village.',
    lede: 'Manicures, pedicures, full sets and waxing at 71-03 Metropolitan Avenue, Monday to Saturday. Choose your services and a time here, and we’ll confirm by WhatsApp or text.',
    book: 'Book an appointment',
    allHours: 'All hours',
  },
  es: {
    title: 'Diseño de uñas pintado a mano, gel y acrílicas en Middle&nbsp;Village.',
    lede: 'Manicuras, pedicuras, sets completos y depilación con cera en el 71-03 de Metropolitan Avenue, de lunes a sábado. Elige aquí tus servicios y una hora, y te confirmamos por WhatsApp o mensaje de texto.',
    book: 'Reservar cita',
    allHours: 'Ver horario',
  },
}

/**
 * The first screen is the pink of the walls: what Lulu's does and where in one line, how booking
 * works in another, the rose button to book, and whether they're open right now. Beside it, three
 * of their sets, shot on the pink cushions at the stations, in a grid exactly as tall as the text
 * on large screens (absolutely positioned inside its column, so it never adds height).
 */
export function hero(lang: Lang): string {
  const c = copy[lang]
  return html`<section class="bg-blush-100" aria-labelledby="hero-title">
    <div class="${container} grid gap-10 pt-10 pb-14 sm:pt-14 lg:grid-cols-12 lg:gap-12 lg:pt-16 lg:pb-20">
      <div class="lg:col-span-6 lg:py-6">
        <h1 id="hero-title" class="h1">${c.title}</h1>
        <p class="lede mt-6 max-w-[34rem] text-ink/80">${c.lede}</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a class="btn btn-rose" href="#book">${c.book}</a>
          <a class="btn btn-outline tabular-nums" href="${site.phoneHref}">${icon('phone', 'size-[1.15rem]')} ${site.phone}</a>
        </div>

        <!-- On phones the status is in the black bar at the very top already. -->
        <div class="mt-10 hidden max-w-[34rem] items-center justify-between gap-6 border-t border-ink/15 pt-5 sm:flex">
          ${openStatus(lang, 'font-medium data-[state=open]:text-rose-700 data-[state=closing]:text-rose-700')}
          <a class="link shrink-0 text-[0.95rem] whitespace-nowrap" href="#visit">${c.allHours}</a>
        </div>
      </div>

      <div class="relative min-h-[26rem] sm:min-h-[34rem] lg:col-span-6 lg:min-h-0">
        <div class="absolute inset-0 grid grid-cols-[3fr_2fr] grid-rows-2 gap-2 sm:gap-3">
          ${img(photos.redFrench, { lang, width: 720, sizes: '(min-width: 1216px) 340px, (min-width: 1024px) 29vw, 58vw', priority: true, class: 'row-span-2 size-full rounded-sm object-cover' })}
          ${img(photos.heartFrench, { lang, width: 480, sizes: '(min-width: 1216px) 220px, (min-width: 1024px) 19vw, 38vw', priority: true, class: 'size-full rounded-sm object-cover' })}
          ${img(photos.burgundyChrome, { lang, width: 480, sizes: '(min-width: 1216px) 220px, (min-width: 1024px) 19vw, 38vw', priority: true, class: 'size-full rounded-sm object-cover' })}
        </div>
      </div>
    </div>
  </section>`
}
