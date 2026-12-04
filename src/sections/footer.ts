import { site, whatsappUrl } from '../data/site.ts'
import { esc, html } from '../lib/html.ts'
import type { Lang } from '../lib/i18n.ts'
import { icon } from '../lib/icons.ts'
import { headerCopy, navLinks } from './header.ts'
import { container, external, langSwitch, logo, onHome, onNight, pagePath, weekSummary, type Page } from './ui.ts'

const heading = 'caps text-white'
const linkClass = 'transition-colors hover:text-white hover:underline underline-offset-4'

const en = {
  findUs: 'Find us',
  hours: 'Hours',
  privateOnly: 'Private bookings only',
  onThisSite: 'On this site',
  follow: 'Follow',
  credit: 'Designed &amp; built by',
  quickActions: 'Quick actions',
  directions: 'Directions',
  chooseTime: 'Choose a time',
}

const es: typeof en = {
  findUs: 'Encuéntranos',
  hours: 'Horario',
  privateOnly: 'Solo reservas privadas',
  onThisSite: 'En este sitio',
  follow: 'Síguenos',
  credit: 'Diseñado y desarrollado por',
  quickActions: 'Acciones rápidas',
  directions: 'Cómo llegar',
  chooseTime: 'Elige una hora',
}

const copy = { en, es }

/** The fixed Call / Book / Directions bar on phones, with Book in rose and a count once services are added. */
function actionBar(lang: Lang, page: Page): string {
  const cell = 'caps flex flex-col items-center justify-center gap-1 py-2.5 text-[0.74rem]'
  const nav = headerCopy[lang]
  return html`<nav aria-label="${copy[lang].quickActions}" class="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 divide-x divide-white/15 border-t border-white/15 bg-night pb-[env(safe-area-inset-bottom)] text-white lg:hidden" ${onNight}>
    <a class="${cell}" href="${site.phoneHref}">${icon('phone', 'size-5')} ${nav.call}</a>
    <a class="${cell} relative bg-rose" href="${onHome(page, lang, '#book')}">${icon('calendar', 'size-5')} <span>${nav.bookShort}<span class="tabular-nums" data-book-count hidden></span></span></a>
    <a class="${cell}" href="${site.links.directions}" ${external}>${icon('pin', 'size-5')} ${copy[lang].directions}</a>
  </nav>`
}

/** On large screens, once something's added from the services list, a small panel says so and links to the form. */
function tray(lang: Lang): string {
  return html`<div class="js-only fixed right-6 bottom-6 z-30 hidden w-[21rem] rounded-md border border-ink/12 bg-white p-5 shadow-[0_10px_30px_-12px_rgb(28_21_25/0.35)] lg:block" data-tray hidden aria-live="polite">
    <p class="font-medium"><span class="inline-block" data-tray-count></span></p>
    <p class="mt-1 line-clamp-2 text-[0.95rem] text-ink/70" data-tray-names></p>
    <a class="btn btn-rose btn-sm mt-4 w-full" href="#book">${copy[lang].chooseTime}</a>
  </div>`
}

/** The black of the sign, with their own line set large, in the page's language first and the other one under it. */
export function footer(lang: Lang, page: Page): string {
  const c = copy[lang]
  const { street, locality, region, postalCode } = site.address
  const motto = lang === 'es' ? { first: site.mottoEs, second: site.motto, secondLang: 'en' } : { first: site.motto, second: site.mottoEs, secondLang: 'es' }
  return html`<footer class="bg-night text-white/80" ${onNight}>
    <div class="${container} pt-16 pb-14">
      <div class="flex flex-col gap-8 border-b border-white/15 pb-12 md:flex-row md:items-end md:justify-between">
        <a href="${pagePath('home', lang)}" class="inline-block self-start text-white transition-colors hover:text-rose-200" aria-label="${esc(site.name)}, ${headerCopy[lang].home}">${logo('[&_.logo-name]:text-[2.6rem] [&_.logo-sub]:text-[0.7rem]')}</a>
        <div class="md:text-right">
          <p class="serif text-[2.1rem] leading-[1.08] text-white lg:text-[2.7rem]">${motto.first}.</p>
          <p class="mt-2 text-white/70" lang="${motto.secondLang}">${motto.second}.</p>
        </div>
      </div>

      <div class="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div class="lg:col-span-4">
          <h2 class="${heading}">${c.findUs}</h2>
          <address class="mt-4 leading-relaxed not-italic">
            <a class="${linkClass}" href="${site.links.directions}" ${external}>${street}<br />${locality}, ${region} ${postalCode}</a><br />
            <a class="${linkClass} mt-3 inline-block text-[1.1rem] font-medium text-white tabular-nums" href="${site.phoneHref}">${site.phone}</a><br />
            <a class="${linkClass} inline-flex items-center gap-2 tabular-nums" href="${whatsappUrl()}" ${external}>${icon('whatsapp', 'size-4')} WhatsApp ${site.whatsapp.display}</a>
          </address>
        </div>
        <div class="lg:col-span-3">
          <h2 class="${heading}">${c.hours}</h2>
          <dl class="mt-4 leading-relaxed">
            ${weekSummary(lang).map((group) => html`<dt>${group.days}</dt><dd class="mb-2 text-white tabular-nums">${group.closed ? c.privateOnly : group.hours}</dd>`)}
          </dl>
        </div>
        <div class="lg:col-span-3">
          <h2 class="${heading}">${c.onThisSite}</h2>
          <ul class="mt-4 space-y-1.5 leading-relaxed">
            ${navLinks(lang, page).map((link) => html`<li><a class="${linkClass}" href="${link.href}">${link.label}</a></li>`)}
            <li><a class="${linkClass}" href="${onHome(page, lang, '#book')}">${headerCopy[lang].book}</a></li>
            <li>${langSwitch(lang, page, linkClass)}</li>
          </ul>
        </div>
        <div class="lg:col-span-2">
          <h2 class="${heading}">${c.follow}</h2>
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
        <p>${c.credit} <a class="font-medium text-white underline-offset-4 hover:underline" href="https://gradientv.com" ${external}>GradientV</a></p>
      </div>
    </div>
    <div class="h-16 lg:hidden" aria-hidden="true"></div>
  </footer>
  ${actionBar(lang, page)}
  ${page === 'home' && tray(lang)}`
}
