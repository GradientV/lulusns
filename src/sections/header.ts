import { site } from '../data/site.ts'
import { esc, html } from '../lib/html.ts'
import type { Lang } from '../lib/i18n.ts'
import { icon } from '../lib/icons.ts'
import { container, external, langSwitch, logo, onHome, onNight, openStatus, pagePath, type Page } from './ui.ts'

const en = {
  services: 'Services',
  work: 'Our work',
  visit: 'Hours & location',
  story: 'Our story',
  book: 'Book an appointment',
  bookShort: 'Book',
  call: 'Call',
  home: 'home',
  mainNav: 'Main',
  mobileNav: 'Mobile',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
}

const es: typeof en = {
  services: 'Servicios',
  work: 'Nuestro trabajo',
  visit: 'Horario y ubicación',
  story: 'Nuestra historia',
  book: 'Reservar cita',
  bookShort: 'Reservar',
  call: 'Llamar',
  home: 'inicio',
  mainNav: 'Principal',
  mobileNav: 'Menú',
  openMenu: 'Abrir menú',
  closeMenu: 'Cerrar menú',
}

export const headerCopy = { en, es }

export function navLinks(lang: Lang, page: Page) {
  const c = headerCopy[lang]
  return [
    { href: onHome(page, lang, '#menu'), label: c.services },
    { href: onHome(page, lang, '#work'), label: c.work },
    { href: onHome(page, lang, '#visit'), label: c.visit },
    { href: pagePath('story', lang), label: c.story, current: page === 'story' },
  ]
}

/**
 * A thin black bar like the sign over the door, with the live status, the address and both
 * numbers; then the header in white, with the name, the button that switches the page between
 * English and Spanish, and the one rose button: booking.
 */
export function header(lang: Lang, page: Page): string {
  const c = headerCopy[lang]
  const { streetShort, locality } = site.address
  const links = navLinks(lang, page)
  const book = onHome(page, lang, '#book')
  return html`<div class="bg-night text-[0.9rem] text-white/80" ${onNight}>
    <div class="${container} flex h-10 items-center justify-between gap-6">
      <!-- Phones get the live status up here; from sm up the first screen shows it, so this bar holds the address. -->
      ${openStatus(lang, 'font-medium text-white sm:hidden data-[state=open]:text-rose-200 data-[state=closing]:text-rose-200')}
      <a class="hidden transition-colors hover:text-white sm:inline" href="${site.links.directions}" ${external}>${streetShort}, ${locality}, Queens</a>
      <div class="flex items-center gap-5">
        <!-- On phones the Call button is in the bar at the bottom, so the status gets this whole bar. -->
        <a class="hidden font-medium whitespace-nowrap tabular-nums transition-colors hover:text-white sm:inline" href="${site.phoneHref}">${site.phone}</a>
        <a class="hidden items-center gap-1.5 tabular-nums transition-colors hover:text-white md:inline-flex" href="https://wa.me/${site.whatsapp.number}" ${external}>${icon('whatsapp', 'size-[1.05rem]')}<span><span class="sr-only">WhatsApp </span>${site.whatsapp.display}</span></a>
        <a class="hidden transition-colors hover:text-white sm:inline" href="${site.instagram.url}" ${external} aria-label="Instagram">${icon('instagram', 'size-[1.05rem]')}</a>
        <a class="hidden transition-colors hover:text-white sm:inline" href="${site.tiktok.url}" ${external} aria-label="TikTok">${icon('tiktok', 'size-[1.05rem]')}</a>
        <a class="hidden transition-colors hover:text-white sm:inline" href="${site.facebook.url}" ${external} aria-label="Facebook">${icon('facebook', 'size-[1.05rem]')}</a>
      </div>
    </div>
  </div>

  <header data-header class="sticky top-0 z-40 border-b border-line bg-white">
    <div class="${container} flex h-[4.5rem] items-center justify-between gap-6 lg:h-[5rem]">
      <a href="${pagePath('home', lang)}" class="-my-1 py-1 transition-colors hover:text-rose-700" aria-label="${esc(site.name)}, ${c.home}">${logo()}</a>

      <!--
        The links fit beside both buttons from xl up (in Spanish too). Below that they're in the menu
        panel, and the language button stays here on every screen size, next to Book from lg up.
      -->
      <div class="flex items-center gap-2.5">
        <nav aria-label="${c.mainNav}" class="mr-6 hidden items-center gap-8 xl:flex">
          ${links.map((link) => html`<a class="nav-link whitespace-nowrap" href="${link.href}" ${link.current && 'aria-current="page"'}>${link.label}</a>`)}
        </nav>
        ${langSwitch(lang, page, 'btn btn-outline btn-sm h-11 border-ink/25 xl:h-10')}
        <a class="btn btn-rose btn-sm hidden h-11 lg:inline-flex xl:h-10" href="${book}">${c.book}</a>
        <button type="button" class="grid size-11 place-items-center rounded-sm border border-ink/25 transition-colors hover:border-ink xl:hidden" data-nav-toggle aria-expanded="false" aria-controls="mobile-nav" aria-label="${c.openMenu}" data-label-open="${c.openMenu}" data-label-close="${c.closeMenu}">
          <span data-icon-open>${icon('menu', 'size-6')}</span>
          <span data-icon-close hidden>${icon('close', 'size-6')}</span>
        </button>
      </div>
    </div>

    <div id="mobile-nav" class="fixed inset-x-0 bottom-0 z-40 overflow-y-auto border-t border-line bg-white xl:hidden" style="top: var(--nav-top, 4.5rem)" hidden>
      <nav aria-label="${c.mobileNav}" class="${container} flex min-h-full flex-col pt-2 pb-8">
        <ul>
          ${links.map((link) => html`<li class="border-b border-line"><a class="serif block py-4 text-[1.8rem] leading-none aria-[current=page]:text-rose-700" href="${link.href}" ${link.current && 'aria-current="page"'}>${link.label}</a></li>`)}
        </ul>
        <div class="mt-7 space-y-1.5 text-ink/85">
          ${openStatus(lang, 'font-medium text-rose-700')}
          <p><a class="underline decoration-ink/25 underline-offset-4 hover:decoration-ink" href="${site.links.directions}" ${external}>${site.address.street}, ${locality}</a></p>
        </div>
        <div class="mt-7 grid grid-cols-2 gap-3">
          <a class="btn btn-rose" href="${book}">${c.bookShort}</a>
          <a class="btn btn-outline tabular-nums" href="${site.phoneHref}">${c.call}</a>
        </div>
      </nav>
    </div>
  </header>`
}
