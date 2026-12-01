import { menu, priceLabel, weekdaySpecial, type MenuGroup } from '../data/menu.ts'
import { esc, html } from '../lib/html.ts'
import { icon } from '../lib/icons.ts'
import { container } from './ui.ts'

/** Two stacks of about the same length: the main services on the left, extras and waxing on the right. */
const COLUMNS = [
  ['manicures', 'pedicures', 'enhancements', 'packages'],
  ['extras', 'waxing'],
] as const

function group(group: MenuGroup): string {
  return html`<div>
    <h3 class="h3">${esc(group.title)}</h3>
    ${group.intro && html`<p class="mt-2 text-[0.98rem] text-ink/75">${esc(group.intro)}</p>`}
    <ul class="mt-4 border-t border-line">
      ${group.items.map(
        (item) => html`<li class="flex items-start justify-between gap-4 border-b border-line py-3.5">
          <div class="min-w-0 pt-1.5">
            <p class="leading-snug font-medium">${esc(item.name)}</p>
            ${item.note && html`<p class="mt-1 text-[0.95rem] leading-snug text-ink/70">${esc(item.note)}</p>`}
          </div>
          <div class="flex shrink-0 items-center gap-4">
            <span class="price pt-0.5 text-[1.05rem]">${priceLabel(item)}</span>
            <button type="button" class="add-btn js-only" data-add="${item.id}" aria-pressed="false" aria-label="Add ${esc(item.name)} to your booking">
              ${icon('plus', 'icon-plus size-4')}${icon('check', 'icon-check size-4')}<span data-add-label>Add</span>
            </button>
          </div>
        </li>`,
      )}
    </ul>
  </div>`
}

/**
 * Every service with its price, set as a list with hairlines (no cards). "Add" puts a service in
 * the booking form below; src/ui/booking.ts keeps the buttons and the form in step.
 */
export function menuSection(): string {
  const byId = new Map(menu.map((entry) => [entry.id, entry]))
  return html`<section id="menu" class="py-20 lg:py-28" aria-labelledby="menu-title">
    <div class="${container}">
      <div class="grid gap-6 lg:grid-cols-12 lg:gap-10">
        <h2 id="menu-title" class="h2 lg:col-span-7">What everything costs, from a polish change to a full&nbsp;set.</h2>
        <div class="space-y-3 text-ink/80 lg:col-span-5">
          <p>Prices marked “from” depend on length, shape and design, so ask us for the total before we start. Tap <span class="font-medium text-ink">Add</span> on anything you’d like, then choose a time.</p>
          ${weekdaySpecial && html`<p class="font-medium text-rose-700">${esc(weekdaySpecial)}</p>`}
        </div>
      </div>

      <div class="mt-14 grid gap-x-16 gap-y-14 lg:grid-cols-2">
        ${COLUMNS.map(
          (ids) => html`<div class="space-y-14">${ids.map((id) => {
            const entry = byId.get(id)
            return entry ? group(entry) : ''
          })}</div>`,
        )}
      </div>

      <div class="mt-14 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-line pt-8">
        <a class="btn btn-rose" href="#book">Book an appointment</a>
        <p class="js-only text-ink/75" data-menu-summary aria-live="polite">Nothing added yet. You can also pick services in the booking form.</p>
      </div>
    </div>
  </section>`
}
