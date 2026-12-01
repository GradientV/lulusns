import { site } from '../data/site.ts'
import { esc, html } from '../lib/html.ts'
import { icon } from '../lib/icons.ts'
import { container, external, logo, onHome, onNight, openStatus, type Page } from './ui.ts'

export function navLinks(page: Page) {
  return [
    { href: onHome(page, '#menu'), label: 'Prices' },
    { href: onHome(page, '#work'), label: 'Our work' },
    { href: onHome(page, '#visit'), label: 'Hours & location' },
    { href: '/story', label: 'Our story', current: page === 'story' },
  ]
}

/**
 * A thin black bar like the sign over the door, with the live status, the address and both
 * numbers; then the header in white, with the name and the one rose button: booking.
 */
export function header(page: Page): string {
  const { streetShort, locality } = site.address
  const links = navLinks(page)
  const book = onHome(page, '#book')
  return html`<div class="bg-night text-[0.9rem] text-white/80" ${onNight}>
    <div class="${container} flex h-10 items-center justify-between gap-6">
      <!-- Phones get the live status up here; from sm up the first screen shows it, so this bar holds the address. -->
      ${openStatus('font-medium text-white sm:hidden data-[state=open]:text-rose-200 data-[state=closing]:text-rose-200')}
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
      <a href="/" class="-my-1 py-1 transition-colors hover:text-rose-700" aria-label="${esc(site.name)}, home">${logo()}</a>

      <nav aria-label="Main" class="hidden items-center gap-8 lg:flex">
        ${links.map((link) => html`<a class="nav-link" href="${link.href}" ${link.current && 'aria-current="page"'}>${link.label}</a>`)}
        <a class="btn btn-rose btn-sm ml-1" href="${book}">Book an appointment</a>
      </nav>

      <button type="button" class="grid size-11 place-items-center rounded-sm border border-ink/25 transition-colors hover:border-ink lg:hidden" data-nav-toggle aria-expanded="false" aria-controls="mobile-nav" aria-label="Open menu" data-label-open="Open menu" data-label-close="Close menu">
        <span data-icon-open>${icon('menu', 'size-6')}</span>
        <span data-icon-close hidden>${icon('close', 'size-6')}</span>
      </button>
    </div>

    <div id="mobile-nav" class="fixed inset-x-0 bottom-0 z-40 overflow-y-auto border-t border-line bg-white lg:hidden" style="top: var(--nav-top, 4.5rem)" hidden>
      <nav aria-label="Mobile" class="${container} flex min-h-full flex-col pt-2 pb-8">
        <ul>
          ${links.map((link) => html`<li class="border-b border-line"><a class="serif block py-4 text-[1.8rem] leading-none aria-[current=page]:text-rose-700" href="${link.href}" ${link.current && 'aria-current="page"'}>${link.label}</a></li>`)}
        </ul>
        <div class="mt-7 space-y-1.5 text-ink/85">
          ${openStatus('font-medium text-rose-700')}
          <p><a class="underline decoration-ink/25 underline-offset-4 hover:decoration-ink" href="${site.links.directions}" ${external}>${site.address.street}, ${locality}</a></p>
        </div>
        <div class="mt-7 grid grid-cols-2 gap-3">
          <a class="btn btn-rose" href="${book}">Book</a>
          <a class="btn btn-outline tabular-nums" href="${site.phoneHref}">Call</a>
        </div>
      </nav>
    </div>
  </header>`
}
