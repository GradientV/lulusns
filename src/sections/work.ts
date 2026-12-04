import { work as photos } from '../data/photos.ts'
import { site } from '../data/site.ts'
import { esc, html } from '../lib/html.ts'
import type { Lang } from '../lib/i18n.ts'
import { icon } from '../lib/icons.ts'
import { img, largest } from '../lib/photo.ts'
import { container, external, onNight } from './ui.ts'

const copy: Record<Lang, { title: string; intro: string; viewLarger: string; close: string; prev: string; next: string; bookLook: string }> = {
  en: {
    title: 'French tips, chrome, cat eye and <span class="whitespace-nowrap">hand-painted</span> art, all done here.',
    intro: 'Tap a photo to see it bigger and book the same look. New sets go up every few days on our Instagram and TikTok.',
    viewLarger: 'view larger',
    close: 'Close',
    prev: 'Previous photo',
    next: 'Next photo',
    bookLook: 'Book this look',
  },
  es: {
    title: 'Puntas francesas, cromo, ojo de gato y diseños pintados a mano, todo hecho aquí.',
    intro: 'Toca una foto para verla en grande y reservar el mismo diseño. Cada pocos días subimos sets nuevos a nuestro Instagram y TikTok.',
    viewLarger: 'ver en grande',
    close: 'Cerrar',
    prev: 'Foto anterior',
    next: 'Foto siguiente',
    bookLook: 'Reservar este diseño',
  },
}

/**
 * Their sets on black, like the sign, so the pinks show. Each photo links to its biggest size, so
 * it works without JavaScript; src/ui/lightbox.ts opens it in a viewer instead, with "Book this
 * look", which carries the description into the booking form.
 */
export function work(lang: Lang): string {
  const c = copy[lang]
  return html`<section id="work" class="bg-night py-20 text-white lg:py-28" ${onNight} aria-labelledby="work-title">
    <div class="${container}">
      <div class="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
        <h2 id="work-title" class="h2 lg:col-span-7">${c.title}</h2>
        <p class="text-white/80 lg:col-span-5">${c.intro}</p>
      </div>

      <ul class="mt-12 grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 lg:grid-cols-4">
        ${photos.map(
          (photo, index) => html`<li>
            <a class="group relative block overflow-hidden rounded-sm" href="${esc(largest(photo))}" data-look="${index}" aria-label="${esc(photo.alt[lang])}, ${c.viewLarger}">
              ${img(photo, { lang, width: 400, sizes: '(min-width: 1216px) 270px, (min-width: 1024px) 22vw, (min-width: 768px) 31vw, 48vw', class: 'aspect-[4/5] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]', decorative: true })}
            </a>
          </li>`,
        )}
      </ul>

      <div class="mt-10 flex flex-wrap gap-3">
        <a class="btn btn-outline-light" href="${site.instagram.url}" ${external}>${icon('instagram', 'size-[1.15rem]')} Instagram</a>
        <a class="btn btn-outline-light" href="${site.tiktok.url}" ${external}>${icon('tiktok', 'size-[1.15rem]')} TikTok</a>
      </div>
    </div>

    <dialog class="lightbox grid-rows-[auto_1fr_auto]" data-lightbox aria-labelledby="lightbox-caption">
      <div class="flex items-center justify-between gap-4 px-4 pt-3 sm:px-6">
        <p class="caps text-white/75 tabular-nums" data-lightbox-count></p>
        <button type="button" class="grid size-11 place-items-center rounded-sm border border-white/30 text-white transition-colors hover:border-white" data-lightbox-close aria-label="${c.close}">${icon('close', 'size-6')}</button>
      </div>
      <div class="relative min-h-0" data-lightbox-stage>
        <!-- Pinned to the row, so the photo always fits between the counter and the caption. -->
        <img class="absolute inset-x-4 inset-y-3 h-[calc(100%-1.5rem)] w-[calc(100%-2rem)] bg-transparent object-contain sm:inset-x-16 sm:w-[calc(100%-8rem)]" data-lightbox-img alt="" />
        <button type="button" class="absolute top-1/2 left-2 hidden size-11 -translate-y-1/2 place-items-center rounded-sm border border-white/30 text-white transition-colors hover:border-white sm:grid" data-lightbox-prev aria-label="${c.prev}">${icon('prev', 'size-6')}</button>
        <button type="button" class="absolute top-1/2 right-2 hidden size-11 -translate-y-1/2 place-items-center rounded-sm border border-white/30 text-white transition-colors hover:border-white sm:grid" data-lightbox-next aria-label="${c.next}">${icon('next', 'size-6')}</button>
      </div>
      <div class="flex flex-col gap-4 px-4 pt-2 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:pb-6">
        <p class="max-w-[40rem] text-[1.05rem] text-white" id="lightbox-caption" data-lightbox-caption></p>
        <div class="flex gap-2">
          <button type="button" class="grid size-12 place-items-center rounded-sm border border-white/30 text-white sm:hidden" data-lightbox-prev aria-label="${c.prev}">${icon('prev', 'size-6')}</button>
          <button type="button" class="btn btn-rose flex-1 sm:flex-none" data-lightbox-book>${c.bookLook}</button>
          <button type="button" class="grid size-12 place-items-center rounded-sm border border-white/30 text-white sm:hidden" data-lightbox-next aria-label="${c.next}">${icon('next', 'size-6')}</button>
        </div>
      </div>
    </dialog>
    <script type="application/json" data-looks>${JSON.stringify(photos.map((photo) => ({ src: largest(photo), alt: photo.alt[lang], ratio: photo.ratio }))).replace(/</g, '\\u003c')}</script>
  </section>`
}
