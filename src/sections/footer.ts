import { site, whatsappUrl } from '../data/site.ts'
import { esc, html } from '../lib/html.ts'
import { icon } from '../lib/icons.ts'
import { navLinks } from './header.ts'
import { container, external, logo, onHome, onNight, weekSummary, type Page } from './ui.ts'

const heading = 'caps text-white'
const linkClass = 'transition-colors hover:text-white hover:underline underline-offset-4'

/** The fixed Call / Book / Directions bar on phones, with Book in rose and a count once services are added. */
function actionBar(page: Page): string {
  const cell = 'caps flex flex-col items-center justify-center gap-1 py-2.5 text-[0.74rem]'
  return html`<nav aria-label="Quick actions" class="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 divide-x divide-white/15 border-t border-white/15 bg-night pb-[env(safe-area-inset-bottom)] text-white lg:hidden" ${onNight}>
    <a class="${cell}" href="${site.phoneHref}">${icon('phone', 'size-5')} Call</a>
    <a class="${cell} relative bg-rose" href="${onHome(page, '#book')}">${icon('calendar', 'size-5')} <span>Book<span class="tabular-nums" data-book-count hidden></span></span></a>
    <a class="${cell}" href="${site.links.directions}" ${external}>${icon('pin', 'size-5')} Directions</a>
  </nav>`
}

/** On large screens, once something's added from the prices, a small panel says so and links to the form. */
function tray(): string {
  return html`<div class="js-only fixed right-6 bottom-6 z-30 hidden w-[21rem] rounded-md border border-ink/12 bg-white p-5 shadow-[0_10px_30px_-12px_rgb(28_21_25/0.35)] lg:block" data-tray hidden aria-live="polite">
    <p class="flex items-baseline justify-between gap-4 font-medium"><span data-tray-count></span><span class="price" data-tray-total></span></p>
    <p class="mt-1 line-clamp-2 text-[0.95rem] text-ink/70" data-tray-names></p>
    <a class="btn btn-rose btn-sm mt-4 w-full" href="#book">Choose a time</a>
  </div>`
}

/** The black of the sign, with their own line set large, in English and Spanish. */
export function footer(page: Page): string {
  const { street, locality, region, postalCode } = site.address
  return html`<footer class="bg-night text-white/80" ${onNight}>
    <div class="${container} pt-16 pb-14">
      <div class="flex flex-col gap-8 border-b border-white/15 pb-12 md:flex-row md:items-end md:justify-between">
        <a href="/" class="inline-block self-start text-white transition-colors hover:text-rose-200" aria-label="${esc(site.name)}, home">${logo('[&_.logo-name]:text-[2.6rem] [&_.logo-sub]:text-[0.7rem]')}</a>
        <div class="md:text-right">
          <p class="serif text-[2.1rem] leading-[1.08] text-white lg:text-[2.7rem]">${site.motto}.</p>
          <p class="mt-2 text-white/70" lang="es">${site.mottoEs}.</p>
        </div>
      </div>

      <div class="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div class="lg:col-span-4">
          <h2 class="${heading}">Find us</h2>
          <address class="mt-4 leading-relaxed not-italic">
            <a class="${linkClass}" href="${site.links.directions}" ${external}>${street}<br />${locality}, ${region} ${postalCode}</a><br />
            <a class="${linkClass} mt-3 inline-block text-[1.1rem] font-medium text-white tabular-nums" href="${site.phoneHref}">${site.phone}</a><br />
            <a class="${linkClass} inline-flex items-center gap-2 tabular-nums" href="${whatsappUrl()}" ${external}>${icon('whatsapp', 'size-4')} WhatsApp ${site.whatsapp.display}</a>
          </address>
        </div>
        <div class="lg:col-span-3">
          <h2 class="${heading}">Hours</h2>
          <dl class="mt-4 leading-relaxed">
            ${weekSummary().map((group) => html`<dt>${group.days}</dt><dd class="mb-2 text-white tabular-nums">${group.hours === 'Closed' ? 'Private bookings only' : group.hours}</dd>`)}
          </dl>
        </div>
        <div class="lg:col-span-3">
          <h2 class="${heading}">On this site</h2>
          <ul class="mt-4 space-y-1.5 leading-relaxed">
            ${navLinks(page).map((link) => html`<li><a class="${linkClass}" href="${link.href}">${link.label}</a></li>`)}
            <li><a class="${linkClass}" href="${onHome(page, '#book')}">Book an appointment</a></li>
          </ul>
        </div>
        <div class="lg:col-span-2">
          <h2 class="${heading}">Follow</h2>
          <ul class="mt-4 space-y-1.5 leading-relaxed">
            <li><a class="${linkClass} inline-flex items-center gap-2" href="${site.instagram.url}" ${external}>${icon('instagram', 'size-4')} Instagram</a></li>
            <li><a class="${linkClass} inline-flex items-center gap-2" href="${site.tiktok.url}" ${external}>${icon('tiktok', 'size-4')} TikTok</a></li>
            <li><a class="${linkClass} inline-flex items-center gap-2" href="${site.facebook.url}" ${external}>${icon('facebook', 'size-4')} Facebook</a></li>
          </ul>
        </div>
      </div>
    </div>

    <div class="border-t border-white/15">
      <div class="${container} flex flex-col gap-2 py-6 text-[0.92rem] text-white/70 md:flex-row md:items-center md:justify-between">
        <p>© <span data-year>${new Date().getFullYear()}</span> ${esc(site.name)}, Middle Village, Queens</p>
        <p>Designed and built by <a class="font-medium text-white underline-offset-4 hover:underline" href="https://gradientv.com" ${external}>GradientV</a></p>
      </div>
    </div>
    <div class="h-16 lg:hidden" aria-hidden="true"></div>
  </footer>
  ${actionBar(page)}
  ${page === 'home' && tray()}`
}
