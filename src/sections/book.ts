import { menu, priceLabel } from '../data/menu.ts'
import { site, whatsappUrl } from '../data/site.ts'
import { esc, html } from '../lib/html.ts'
import { icon } from '../lib/icons.ts'
import { container, external } from './ui.ts'

/**
 * Booking, the way Lulu's already takes it: by WhatsApp, text or phone. The form collects the
 * services (from the price list or the menu here), a day and a start time that fit their hours,
 * a name and number, and writes the message; "Send on WhatsApp" opens it to the salon's number,
 * ready to send. Lulu's replies to confirm. src/ui/booking.ts runs it; without JavaScript the form
 * is hidden and the WhatsApp and call buttons show instead.
 */
export function book(): string {
  return html`<section id="book" class="bg-blush-100 py-20 lg:py-28" aria-labelledby="book-title">
    <!-- Phones: heading, form, then the notes. Large screens: heading and notes on the left, the form on the right. -->
    <div class="${container} grid gap-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-0">
      <div class="lg:col-span-5 lg:row-start-1">
        <h2 id="book-title" class="h2">Choose your services and a time, and we’ll text you to&nbsp;confirm.</h2>
        <p class="lede mt-6 text-ink/80">Your request comes to our WhatsApp at <span class="whitespace-nowrap tabular-nums">${site.whatsapp.display}</span>, the number on our sign, and we reply with your time.</p>
      </div>
      <div class="lg:col-span-5 lg:row-start-2">
        <dl class="space-y-6 border-t border-ink/15 pt-8 lg:mt-10">
          <div>
            <dt class="font-medium">Would you rather call?</dt>
            <dd class="mt-1 text-ink/80">Call <a class="link whitespace-nowrap tabular-nums" href="${site.phoneHref}">${site.phone}</a>, Monday to Saturday.</dd>
          </div>
          <div>
            <dt class="font-medium">Bringing a design?</dt>
            <dd class="mt-1 text-ink/80">Tell us about it in the notes, then send the photo in the same WhatsApp chat.</dd>
          </div>
          <div>
            <dt class="font-medium">Coming as a group?</dt>
            <dd class="mt-1 text-ink/80">Sundays are kept for private bookings: birthdays, bridal parties and other occasions. Ask in your message.</dd>
          </div>
        </dl>
      </div>

      <div class="row-start-2 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
        <form class="js-only rounded-md border border-ink/10 bg-white p-5 sm:p-8" data-booking novalidate aria-labelledby="book-title">
          <fieldset>
            <legend class="label">What would you like?</legend>
            <ul class="border-t border-line" data-selected></ul>
            <p class="border-b border-line py-3.5 text-ink/70" data-selected-empty>Nothing added yet. Pick from this list, or tap Add in the prices above.</p>
            <label for="booking-add" class="sr-only">Add a service</label>
            <select id="booking-add" class="field mt-4" data-add-select>
              <option value="">Add a service…</option>
              ${menu.map(
                (group) => html`<optgroup label="${esc(group.title)}">
                  ${group.items.map((item) => html`<option value="${item.id}">${esc(item.name)}, ${priceLabel(item)}</option>`)}
                </optgroup>`,
              )}
            </select>
            <p class="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1" data-total hidden>
              <span class="text-ink/75">Estimate, before tip</span>
              <span class="price text-[1.15rem]" data-total-value></span>
            </p>
          </fieldset>

          <div class="mt-6 flex items-start justify-between gap-4 rounded-sm bg-blush-50 px-4 py-3.5" data-look-row hidden>
            <p><span class="font-medium">The look:</span> <span data-look-text></span></p>
            <button type="button" class="link shrink-0 text-[0.95rem]" data-look-remove>Remove</button>
          </div>

          <fieldset class="mt-9">
            <legend class="label">Day <span class="font-normal text-ink/60" data-days-month></span></legend>
            <div class="grid grid-cols-4 gap-2 sm:grid-cols-7" role="radiogroup" aria-label="Day" data-days>
              <p class="col-span-full text-ink/70">Loading the next two weeks…</p>
            </div>
            <p class="mt-2.5 text-[0.95rem] text-ink/70">Closed on Sundays, apart from private bookings.</p>
          </fieldset>

          <fieldset class="mt-9">
            <legend class="label">Time</legend>
            <div class="grid grid-cols-3 gap-2 sm:grid-cols-5" role="radiogroup" aria-label="Time" data-times>
              <p class="col-span-full text-ink/70">Choose a day to see the times.</p>
            </div>
          </fieldset>

          <div class="mt-9 grid gap-5 sm:grid-cols-2">
            <div>
              <label class="label" for="booking-name">Your name</label>
              <input id="booking-name" class="field" name="name" autocomplete="name" required data-field="name" />
            </div>
            <div>
              <label class="label" for="booking-phone">Phone number</label>
              <input id="booking-phone" class="field tabular-nums" name="phone" type="tel" autocomplete="tel" inputmode="tel" required data-field="phone" />
            </div>
          </div>
          <div class="mt-5">
            <label class="label" for="booking-with">Anyone you’d like to book with? <span class="font-normal text-ink/60">(optional)</span></label>
            <input id="booking-with" class="field" name="with" data-field="withWhom" placeholder="No preference" />
          </div>
          <div class="mt-5">
            <label class="label" for="booking-notes">Notes <span class="font-normal text-ink/60">(optional)</span></label>
            <textarea id="booking-notes" class="field" rows="3" name="notes" data-field="notes" placeholder="Shape, length, colors, or the design you have in mind"></textarea>
          </div>

          <div class="mt-9">
            <p class="label">Your message</p>
            <div class="rounded-sm bg-blush-50 px-4 py-3.5 text-[0.97rem] leading-relaxed whitespace-pre-line" data-preview></div>
          </div>

          <p class="mt-5 font-medium text-rose-700 empty:hidden" data-error role="alert"></p>

          <div class="mt-5 flex flex-wrap gap-3" data-send-row>
            <a class="btn btn-rose" href="${whatsappUrl()}" data-send="whatsapp" ${external}>${icon('whatsapp')} Send on WhatsApp</a>
            <a class="btn btn-outline phone-only" href="sms:+${site.whatsapp.number}" data-send="sms">${icon('message')} Send as a text</a>
            <button type="button" class="btn btn-outline" data-copy-message data-copied="Copied">${icon('copy')}${icon('check', 'size-5 hidden')}<span data-copy-label>Copy message</span></button>
          </div>
          <p class="mt-4 text-[0.95rem] text-ink/70">This sends a request, not a booking. We’ll reply to confirm your time.</p>

          <div class="settle mt-6 rounded-sm border border-rose/30 bg-blush-50 p-5" data-sent hidden tabindex="-1">
            <p class="font-medium" data-sent-title>Your message is ready in WhatsApp.</p>
            <p class="mt-1 text-ink/80">Press send there, and we’ll reply to confirm. If nothing opened, copy the message above or call <a class="link whitespace-nowrap tabular-nums" href="${site.phoneHref}">${site.phone}</a>.</p>
            <button type="button" class="link mt-3" data-reset>Start a new request</button>
          </div>
        </form>

        <div class="no-js-only rounded-md border border-ink/10 bg-white p-6 sm:p-8">
          <p class="lede">Send us the services, day and time you’d like on WhatsApp, or give us a call.</p>
          <div class="mt-6 flex flex-wrap gap-3">
            <a class="btn btn-rose tabular-nums" href="${whatsappUrl()}" ${external}>${icon('whatsapp')} ${site.whatsapp.display}</a>
            <a class="btn btn-outline tabular-nums" href="${site.phoneHref}">${icon('phone')} ${site.phone}</a>
          </div>
        </div>
      </div>
    </div>
  </section>`
}
