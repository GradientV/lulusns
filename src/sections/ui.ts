import { hours } from '../data/hours.ts'
import { DAY_NAMES, summarizeWeek, WEEK_ORDER } from '../lib/hours.ts'
import { esc, html } from '../lib/html.ts'

export type Page = 'home' | 'story'

export const isPage = (value: string): value is Page => value === 'home' || value === 'story'

/** Page gutter and max width, shared by every section. */
export const container = 'mx-auto w-full max-w-[76rem] px-5 sm:px-8 lg:px-10'

/** Attributes for links that leave the site. */
export const external = 'target="_blank" rel="noopener"'

/** Attributes for a black band: light rose focus rings, and photos that load on a dark tint. */
export const onNight = 'style="--focus-ring: var(--color-rose-200); --img-bg: var(--color-night-800)"'

/** A link to a part of the home page that also works from /story. */
export const onHome = (page: Page, hash: string) => (page === 'home' ? hash : `/${hash}`)

/** The name, set in type until we have their logo. Decorative: the link around it carries the name for screen readers. */
export function logo(className = ''): string {
  return html`<span class="logo ${className}" aria-hidden="true"><span class="logo-name">Lulu’s</span><span class="logo-sub">Nails &amp; Spa</span></span>`
}

/** What the status line says until the script fills in the live one: "Open Monday to Saturday". */
export function statusFallback(): string {
  const open = WEEK_ORDER.filter((day) => hours[day])
  if (!open.length) return 'Call for hours'
  return `Open ${DAY_NAMES[open[0]]} to ${DAY_NAMES[open[open.length - 1]]}`
}

/** "Open now until 7 PM", kept current in New York time by src/ui/open-status.ts. */
export function openStatus(className = ''): string {
  return html`<p class="${className}" data-open-status><span data-open-status-label>${esc(statusFallback())}</span></p>`
}

/** Hours, one line per run of days: "Monday to Friday: 9:30 AM – 7 PM". */
export function weekSummary(style: 'short' | 'long' = 'long'): { days: string; hours: string }[] {
  return summarizeWeek(hours, style)
}
