import { hours } from '../data/hours.ts'
import { dayName, summarizeWeek, WEEK_ORDER } from '../lib/hours.ts'
import { esc, html } from '../lib/html.ts'
import { LANG_NAMES, otherLang, type Lang } from '../lib/i18n.ts'

export type Page = 'home' | 'story'

export const isPage = (value: string): value is Page => value === 'home' || value === 'story'

/** Where each page lives in each language. The Spanish home page is es.html, and its story es/story.html. */
const PATHS: Record<Lang, Record<Page, string>> = {
  en: { home: '/', story: '/story' },
  es: { home: '/es', story: '/es/story' },
}

/** "/", "/story", "/es" or "/es/story". */
export const pagePath = (page: Page, lang: Lang): string => PATHS[lang][page]

/** Page gutter and max width, shared by every section. */
export const container = 'mx-auto w-full max-w-[76rem] px-5 sm:px-8 lg:px-10'

/** Attributes for links that leave the site. */
export const external = 'target="_blank" rel="noopener"'

/** Attributes for a black band: light rose focus rings, and photos that load on a dark tint. */
export const onNight = 'style="--focus-ring: var(--color-rose-200); --img-bg: var(--color-night-800)"'

/** A link to a part of the home page that also works from the story page: "#book", "/#book" or "/es#book". */
export const onHome = (page: Page, lang: Lang, hash: string) => (page === 'home' ? hash : `${pagePath('home', lang)}${hash}`)

/** The same page in the other language, named in that language: "Español" on the English pages, "English" on the Spanish ones. */
export function langSwitch(lang: Lang, page: Page, className: string): string {
  const other = otherLang(lang)
  return html`<a class="${className}" href="${pagePath(page, other)}" hreflang="${other}" lang="${other}">${LANG_NAMES[other]}</a>`
}

/** The name, set in type until we have their logo. Decorative: the link around it carries the name for screen readers. */
export function logo(className = ''): string {
  return html`<span class="logo ${className}" aria-hidden="true"><span class="logo-name">Lulu’s</span><span class="logo-sub">Nails &amp; Spa</span></span>`
}

/** What the status line says until the script fills in the live one: "Open Monday to Saturday". */
export function statusFallback(lang: Lang): string {
  const open = WEEK_ORDER.filter((day) => hours[day])
  if (!open.length) return lang === 'es' ? 'Llámanos para saber el horario' : 'Call for hours'
  const first = dayName(open[0], lang)
  const last = dayName(open[open.length - 1], lang)
  return lang === 'es' ? `Abierto de ${first} a ${last}` : `Open ${first} to ${last}`
}

/** "Open now until 7 PM", kept current in New York time by src/ui/open-status.ts. */
export function openStatus(lang: Lang, className = ''): string {
  return html`<p class="${className}" data-open-status><span data-open-status-label>${esc(statusFallback(lang))}</span></p>`
}

/** Hours, one line per run of days: "Monday to Friday: 9:30 AM – 7 PM". */
export function weekSummary(lang: Lang): { days: string; hours: string; closed: boolean }[] {
  return summarizeWeek(hours, lang)
}
