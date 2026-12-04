import { menu, weekdaySpecial, type MenuGroup } from '../data/menu.ts'
import { esc, html } from '../lib/html.ts'
import type { Lang } from '../lib/i18n.ts'
import { icon } from '../lib/icons.ts'
import { container } from './ui.ts'

const copy: Record<Lang, { title: string; intro: string; add: string; addLabel: (name: string) => string; book: string; nothingAdded: string }> = {
  en: {
    title: 'Everything we do, from a polish change to a full&nbsp;set.',
    intro: 'Tap <span class="font-medium text-ink">Add</span> on anything you’d like, then choose a time.',
    add: 'Add',
    addLabel: (name) => `Add ${name} to your booking`,
    book: 'Book an appointment',
    nothingAdded: 'Nothing added yet. You can also pick services in the booking form.',
  },
  es: {
    title: 'Todo lo que hacemos, desde un cambio de esmalte hasta un set&nbsp;completo.',
    intro: 'Toca <span class="font-medium text-ink">Agregar</span> en lo que te guste y luego elige una hora.',
    add: 'Agregar',
    addLabel: (name) => `Agregar ${name} a tu cita`,
    book: 'Reservar cita',
    nothingAdded: 'Aún no has agregado nada. También puedes elegir servicios en el formulario de reserva.',
  },
}

/** Two stacks of about the same length: the main services on the left, extras and waxing on the right. */
const COLUMNS = [
  ['manicures', 'pedicures', 'enhancements', 'packages'],
  ['extras', 'waxing'],
] as const

function group(group: MenuGroup, lang: Lang): string {
  const c = copy[lang]
  return html`<div>
    <h3 class="h3">${esc(group.title[lang])}</h3>
    ${group.intro && html`<p class="mt-2 text-[0.98rem] text-ink/75">${esc(group.intro[lang])}</p>`}
    <ul class="mt-4 border-t border-line">
      ${group.items.map(
        (item) => html`<li class="flex items-start justify-between gap-4 border-b border-line py-3.5">
          <div class="min-w-0 pt-1.5">
            <p class="leading-snug font-medium">${esc(item.name[lang])}</p>
            ${item.note && html`<p class="mt-1 text-[0.95rem] leading-snug text-ink/70">${esc(item.note[lang])}</p>`}
          </div>
          <button type="button" class="add-btn js-only shrink-0" data-add="${item.id}" aria-pressed="false" aria-label="${esc(c.addLabel(item.name[lang]))}">
            ${icon('plus', 'icon-plus size-4')}${icon('check', 'icon-check size-4')}<span data-add-label>${c.add}</span>
          </button>
        </li>`,
      )}
    </ul>
  </div>`
}

/**
 * Every service, set as a list with hairlines (no cards), and no prices. "Add" puts a service in
 * the booking form below; src/ui/booking.ts keeps the buttons and the form in step.
 */
export function menuSection(lang: Lang): string {
  const c = copy[lang]
  const byId = new Map(menu.map((entry) => [entry.id, entry]))
  return html`<section id="menu" class="py-20 lg:py-28" aria-labelledby="menu-title">
    <div class="${container}">
      <div class="grid gap-6 lg:grid-cols-12 lg:gap-10">
        <h2 id="menu-title" class="h2 lg:col-span-7">${c.title}</h2>
        <div class="space-y-3 text-ink/80 lg:col-span-5">
          <p>${c.intro}</p>
          ${weekdaySpecial && html`<p class="font-medium text-rose-700">${esc(weekdaySpecial[lang])}</p>`}
        </div>
      </div>

      <div class="mt-14 grid gap-x-16 gap-y-14 lg:grid-cols-2">
        ${COLUMNS.map(
          (ids) => html`<div class="space-y-14">${ids.map((id) => {
            const entry = byId.get(id)
            return entry ? group(entry, lang) : ''
          })}</div>`,
        )}
      </div>

      <div class="mt-14 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-line pt-8">
        <a class="btn btn-rose" href="#book">${c.book}</a>
        <p class="js-only text-ink/75" data-menu-summary aria-live="polite">${c.nothingAdded}</p>
      </div>
    </div>
  </section>`
}
