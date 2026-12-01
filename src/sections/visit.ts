import { hours } from '../data/hours.ts'
import { fullAddress, site, whatsappUrl } from '../data/site.ts'
import { DAY_NAMES, formatHours, WEEK_ORDER } from '../lib/hours.ts'
import { html } from '../lib/html.ts'
import { icon } from '../lib/icons.ts'
import { container, external, openStatus } from './ui.ts'

/**
 * Good to know before you come, grouped with hairlines.
 * TODO: confirm parking, cash, and that Sundays are still private bookings only.
 */
const notes = [
  { term: 'Getting here', detail: 'Just east of 71st Street, a six-minute walk from the M train at Middle Village–Metropolitan Avenue. The Q54 bus runs along Metropolitan Avenue.' },
  { term: 'Parking', detail: 'Street parking on Metropolitan Avenue and the side streets.' },
  { term: 'Paying', detail: 'Cards or cash.' },
  { term: 'Sundays', detail: 'Closed to walk-ins and kept for private bookings, for groups and occasions. Ask us on WhatsApp.' },
] as const

/** The address as the headline, the live status, the week's hours with today marked, and the map. */
export function visit(): string {
  const { street, locality, borough, region, postalCode } = site.address
  // "71-03" never splits at its hyphen, and "Metropolitan Avenue" stays on one line.
  const [number, ...name] = street.split(' ')
  return html`<section id="visit" class="border-t border-line py-20 lg:py-28" aria-labelledby="visit-title">
    <div class="${container} grid gap-12 lg:grid-cols-12 lg:gap-10">
      <div class="lg:col-span-5 lg:pr-6">
        <h2 id="visit-title" class="h2"><span class="whitespace-nowrap">${number}</span> <span class="whitespace-nowrap">${name.join(' ')}</span></h2>
        <p class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-ink/80">
          <span>${locality}, ${borough}, ${region} ${postalCode}</span>
          <button type="button" class="js-only inline-flex cursor-pointer items-center gap-1.5 font-medium text-rose-700 underline decoration-rose-700/35 decoration-[1.5px] underline-offset-[5px] transition-colors hover:decoration-rose-700" data-copy="${fullAddress}" data-copied="Copied">
            ${icon('copy', 'size-4')}${icon('check', 'size-4 hidden')}
            <span data-copy-label>Copy address</span>
          </button>
        </p>

        ${openStatus('mt-9 font-medium text-rose-700')}
        <table class="hours-table mt-3">
          <caption class="sr-only">Opening hours</caption>
          <tbody>
            ${WEEK_ORDER.map(
              (day) => html`<tr data-hours-day="${day}">
                <th scope="row">${DAY_NAMES[day]}</th>
                <td>${formatHours(hours[day])}</td>
              </tr>`,
            )}
          </tbody>
        </table>

        <dl class="mt-9">
          ${notes.map(
            (note) => html`<div class="grid grid-cols-[7.5rem_1fr] gap-4 py-1.5">
              <dt class="font-medium">${note.term}</dt>
              <dd class="text-ink/80">${note.detail}</dd>
            </div>`,
          )}
        </dl>

        <div class="mt-9 flex flex-wrap gap-3">
          <a class="btn btn-rose" href="${site.links.directions}" ${external}>${icon('pin')} Get directions</a>
          <a class="btn btn-outline tabular-nums" href="${site.phoneHref}">${icon('phone')} Call</a>
          <a class="btn btn-outline" href="${whatsappUrl()}" ${external}>${icon('whatsapp')} WhatsApp</a>
        </div>
      </div>

      <div class="lg:col-span-7">
        <div class="map-frame aspect-[4/3] overflow-hidden rounded-sm lg:sticky lg:top-28 lg:aspect-auto lg:h-[min(40rem,calc(100vh-9rem))]">
          <p class="absolute inset-0 grid place-items-center text-ink/70" aria-hidden="true">Loading map…</p>
          <iframe class="relative block size-full" src="${site.links.mapEmbed}" title="Map: Lulu’s Nails &amp; Spa at 71-03 Metropolitan Avenue, Middle Village" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
      </div>
    </div>
  </section>`
}
