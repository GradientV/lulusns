import { menu } from '../data/menu.ts'
import { site, whatsappUrl } from '../data/site.ts'
import { esc, html } from '../lib/html.ts'
import type { Lang } from '../lib/i18n.ts'
import { icon } from '../lib/icons.ts'
import { container, external } from './ui.ts'

const phoneLink = `<a class="link whitespace-nowrap tabular-nums" href="${site.phoneHref}">${site.phone}</a>`
const whatsappNumber = `<span class="whitespace-nowrap tabular-nums">${site.whatsapp.display}</span>`

const en = {
  title: 'Choose your services and a time, and we’ll text you to&nbsp;confirm.',
  lede: `Your request comes to our WhatsApp at ${whatsappNumber}, the number on our sign, and we reply with your time.`,
  callTerm: 'Would you rather call?',
  callDetail: `Call ${phoneLink}, Monday to Saturday.`,
  designTerm: 'Bringing a design?',
  designDetail: 'Tell us about it in the notes, then send the photo in the same WhatsApp chat.',
  groupTerm: 'Coming as a group?',
  groupDetail: 'Sundays are kept for private bookings: birthdays, bridal parties and other occasions. Ask in your message.',
  services: 'What would you like?',
  nothingAdded: 'Nothing added yet. Pick from this list, or tap Add in the services above.',
  addService: 'Add a service',
  addServiceOption: 'Add a service…',
  duration: 'Takes about',
  look: 'The look:',
  remove: 'Remove',
  day: 'Day',
  loadingDays: 'Loading the next two weeks…',
  sundays: 'Closed on Sundays, apart from private bookings.',
  time: 'Time',
  pickDayFirst: 'Choose a day to see the times.',
  name: 'Your name',
  phone: 'Phone number',
  withWhom: 'Anyone you’d like to book with?',
  noPreference: 'No preference',
  notes: 'Notes',
  notesPlaceholder: 'Shape, length, colors, or the design you have in mind',
  optional: '(optional)',
  message: 'Your message',
  sendWhatsapp: 'Send on WhatsApp',
  sendText: 'Send as a text',
  copy: 'Copy message',
  copied: 'Copied',
  notABooking: 'This sends a request, not a booking. We’ll reply to confirm your time.',
  sentTitle: 'Your message is ready in WhatsApp.',
  sentDetail: `Press send there, and we’ll reply to confirm. If nothing opened, copy the message above or call ${phoneLink}.`,
  startAgain: 'Start a new request',
  noScript: 'Send us the services, day and time you’d like on WhatsApp, or give us a call.',
}

const es: typeof en = {
  title: 'Elige tus servicios y una hora, y te escribimos para&nbsp;confirmar.',
  lede: `Tu solicitud llega a nuestro WhatsApp, al ${whatsappNumber}, el número de nuestro letrero, y te respondemos con tu hora.`,
  callTerm: '¿Prefieres llamar?',
  callDetail: `Llama al ${phoneLink}, de lunes a sábado.`,
  designTerm: '¿Traes un diseño?',
  designDetail: 'Cuéntanos en las notas y luego mándanos la foto en el mismo chat de WhatsApp.',
  groupTerm: '¿Vienen en grupo?',
  groupDetail: 'Los domingos son para reservas privadas: cumpleaños, bodas y otras ocasiones. Pregúntanos en tu mensaje.',
  services: '¿Qué te gustaría hacerte?',
  nothingAdded: 'Aún no has agregado nada. Elige en esta lista o toca Agregar en los servicios de arriba.',
  addService: 'Agregar un servicio',
  addServiceOption: 'Agrega un servicio…',
  duration: 'Tarda aproximadamente',
  look: 'El diseño:',
  remove: 'Quitar',
  day: 'Día',
  loadingDays: 'Cargando las próximas dos semanas…',
  sundays: 'Cerrado los domingos, salvo reservas privadas.',
  time: 'Hora',
  pickDayFirst: 'Elige un día para ver los horarios.',
  name: 'Tu nombre',
  phone: 'Número de teléfono',
  withWhom: '¿Con quién te gustaría reservar?',
  noPreference: 'Sin preferencia',
  notes: 'Notas',
  notesPlaceholder: 'Forma, largo, colores o el diseño que tienes en mente',
  optional: '(opcional)',
  message: 'Tu mensaje',
  sendWhatsapp: 'Enviar por WhatsApp',
  sendText: 'Enviar por mensaje',
  copy: 'Copiar mensaje',
  copied: 'Copiado',
  notABooking: 'Esto envía una solicitud, no una reserva. Te responderemos para confirmar tu hora.',
  sentTitle: 'Tu mensaje está listo en WhatsApp.',
  sentDetail: `Envíalo desde ahí y te responderemos para confirmar. Si no se abrió nada, copia el mensaje de arriba o llama al ${phoneLink}.`,
  startAgain: 'Empezar otra solicitud',
  noScript: 'Mándanos por WhatsApp los servicios, el día y la hora que quieras, o llámanos.',
}

const copy = { en, es }

/**
 * Booking, the way Lulu's already takes it: by WhatsApp, text or phone. The form collects the
 * services (from the services list or the menu here), a day and a start time that fit their hours,
 * a name and number, and writes the message; "Send on WhatsApp" opens it to the salon's number,
 * ready to send. Lulu's replies to confirm. src/ui/booking.ts runs it, in the page's language;
 * without JavaScript the form is hidden and the WhatsApp and call buttons show instead.
 */
export function book(lang: Lang): string {
  const c = copy[lang]
  return html`<section id="book" class="bg-blush-100 py-20 lg:py-28" aria-labelledby="book-title">
    <!-- Phones: heading, form, then the notes. Large screens: heading and notes on the left, the form on the right. -->
    <div class="${container} grid gap-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-0">
      <div class="lg:col-span-5 lg:row-start-1">
        <h2 id="book-title" class="h2">${c.title}</h2>
        <p class="lede mt-6 text-ink/80">${c.lede}</p>
      </div>
      <div class="lg:col-span-5 lg:row-start-2">
        <dl class="space-y-6 border-t border-ink/15 pt-8 lg:mt-10">
          <div>
            <dt class="font-medium">${c.callTerm}</dt>
            <dd class="mt-1 text-ink/80">${c.callDetail}</dd>
          </div>
          <div>
            <dt class="font-medium">${c.designTerm}</dt>
            <dd class="mt-1 text-ink/80">${c.designDetail}</dd>
          </div>
          <div>
            <dt class="font-medium">${c.groupTerm}</dt>
            <dd class="mt-1 text-ink/80">${c.groupDetail}</dd>
          </div>
        </dl>
      </div>

      <div class="row-start-2 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
        <form class="js-only rounded-md border border-ink/10 bg-white p-5 sm:p-8" data-booking novalidate aria-labelledby="book-title">
          <fieldset>
            <legend class="label">${c.services}</legend>
            <ul class="border-t border-line" data-selected></ul>
            <p class="border-b border-line py-3.5 text-ink/70" data-selected-empty>${c.nothingAdded}</p>
            <label for="booking-add" class="sr-only">${c.addService}</label>
            <select id="booking-add" class="field mt-4" data-add-select>
              <option value="">${c.addServiceOption}</option>
              ${menu.map(
                (group) => html`<optgroup label="${esc(group.title[lang])}">
                  ${group.items.map((item) => html`<option value="${item.id}">${esc(item.name[lang])}</option>`)}
                </optgroup>`,
              )}
            </select>
            <p class="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1" data-total hidden>
              <span class="text-ink/75">${c.duration}</span>
              <span class="text-[1.15rem] font-medium tabular-nums" data-total-value></span>
            </p>
          </fieldset>

          <div class="mt-6 flex items-start justify-between gap-4 rounded-sm bg-blush-50 px-4 py-3.5" data-look-row hidden>
            <p><span class="font-medium">${c.look}</span> <span data-look-text></span></p>
            <button type="button" class="link shrink-0 text-[0.95rem]" data-look-remove>${c.remove}</button>
          </div>

          <fieldset class="mt-9">
            <legend class="label">${c.day} <span class="font-normal text-ink/60" data-days-month></span></legend>
            <div class="grid grid-cols-4 gap-2 sm:grid-cols-7" role="radiogroup" aria-label="${c.day}" data-days>
              <p class="col-span-full text-ink/70">${c.loadingDays}</p>
            </div>
            <p class="mt-2.5 text-[0.95rem] text-ink/70">${c.sundays}</p>
          </fieldset>

          <fieldset class="mt-9">
            <legend class="label">${c.time}</legend>
            <div class="grid grid-cols-3 gap-2 sm:grid-cols-5" role="radiogroup" aria-label="${c.time}" data-times>
              <p class="col-span-full text-ink/70">${c.pickDayFirst}</p>
            </div>
          </fieldset>

          <div class="mt-9 grid gap-5 sm:grid-cols-2">
            <div>
              <label class="label" for="booking-name">${c.name}</label>
              <input id="booking-name" class="field" name="name" autocomplete="name" required data-field="name" />
            </div>
            <div>
              <label class="label" for="booking-phone">${c.phone}</label>
              <input id="booking-phone" class="field tabular-nums" name="phone" type="tel" autocomplete="tel" inputmode="tel" required data-field="phone" />
            </div>
          </div>
          <div class="mt-5">
            <label class="label" for="booking-with">${c.withWhom} <span class="font-normal text-ink/60">${c.optional}</span></label>
            <input id="booking-with" class="field" name="with" data-field="withWhom" placeholder="${c.noPreference}" />
          </div>
          <div class="mt-5">
            <label class="label" for="booking-notes">${c.notes} <span class="font-normal text-ink/60">${c.optional}</span></label>
            <textarea id="booking-notes" class="field" rows="3" name="notes" data-field="notes" placeholder="${c.notesPlaceholder}"></textarea>
          </div>

          <div class="mt-9">
            <p class="label">${c.message}</p>
            <div class="rounded-sm bg-blush-50 px-4 py-3.5 text-[0.97rem] leading-relaxed whitespace-pre-line" data-preview></div>
          </div>

          <p class="mt-5 font-medium text-rose-700 empty:hidden" data-error role="alert"></p>

          <div class="mt-5 flex flex-wrap gap-3" data-send-row>
            <a class="btn btn-rose" href="${whatsappUrl()}" data-send="whatsapp" ${external}>${icon('whatsapp')} ${c.sendWhatsapp}</a>
            <a class="btn btn-outline phone-only" href="sms:+${site.whatsapp.number}" data-send="sms">${icon('message')} ${c.sendText}</a>
            <button type="button" class="btn btn-outline" data-copy-message data-copied="${c.copied}">${icon('copy')}${icon('check', 'size-5 hidden')}<span data-copy-label>${c.copy}</span></button>
          </div>
          <p class="mt-4 text-[0.95rem] text-ink/70">${c.notABooking}</p>

          <div class="settle mt-6 rounded-sm border border-rose/30 bg-blush-50 p-5" data-sent hidden tabindex="-1">
            <p class="font-medium" data-sent-title>${c.sentTitle}</p>
            <p class="mt-1 text-ink/80">${c.sentDetail}</p>
            <button type="button" class="link mt-3" data-reset>${c.startAgain}</button>
          </div>
        </form>

        <div class="no-js-only rounded-md border border-ink/10 bg-white p-6 sm:p-8">
          <p class="lede">${c.noScript}</p>
          <div class="mt-6 flex flex-wrap gap-3">
            <a class="btn btn-rose tabular-nums" href="${whatsappUrl()}" ${external}>${icon('whatsapp')} ${site.whatsapp.display}</a>
            <a class="btn btn-outline tabular-nums" href="${site.phoneHref}">${icon('phone')} ${site.phone}</a>
          </div>
        </div>
      </div>
    </div>
  </section>`
}
