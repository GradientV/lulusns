import { durationLabel, serviceById, type Service } from '../data/menu.ts'
import { site, smsUrl, whatsappUrl } from '../data/site.ts'
import { bookingMessage, isPhone, openDates, startTimes, totalMinutes, type BookingRequest } from '../lib/booking.ts'
import { longDate, monthName, weekdayOf } from '../lib/dates.ts'
import { formatTime, nowInNewYork, shortDay } from '../lib/hours.ts'
import { esc } from '../lib/html.ts'
import type { Lang } from '../lib/i18n.ts'
import { icon } from '../lib/icons.ts'
import { copyWithFeedback } from './copy.ts'

const phoneLink = `<a class="link whitespace-nowrap tabular-nums" href="${site.phoneHref}">${site.phone}</a>`

/** What the script writes into the page as things change. The rest of the form's words are in src/sections/book.ts. */
const en = {
  add: 'Add',
  added: 'Added',
  addLabel: (name: string) => `Add ${name} to your booking`,
  removeLabel: (name: string) => `Remove ${name} from your booking`,
  remove: (name: string) => `Remove ${name}`,
  /** "2 services added". */
  count: (n: number) => `${n} ${n === 1 ? 'service' : 'services'} added`,
  and: 'and',
  more: (n: number) => `and ${n} more`,
  about: (duration: string) => `About ${duration}.`,
  today: 'Today',
  inMonths: (months: string[]) => `in ${months.join(' and ')}`,
  noFit: `Those services don’t fit before closing on this day. Try another day, or call us at ${phoneLink}.`,
  missing: { service: 'add a service', day: 'choose a day', time: 'choose a time', name: 'add your name', phone: 'add a phone number we can text' },
  toSend: (list: string) => `To send this, ${list}.`,
  readyWhatsapp: 'Your message is ready in WhatsApp.',
  readyText: 'Your message is ready in Messages.',
}

const es: typeof en = {
  add: 'Agregar',
  added: 'Agregado',
  addLabel: (name) => `Agregar ${name} a tu cita`,
  removeLabel: (name) => `Quitar ${name} de tu cita`,
  remove: (name) => `Quitar ${name}`,
  count: (n) => (n === 1 ? '1 servicio agregado' : `${n} servicios agregados`),
  and: 'y',
  more: (n) => `y ${n} más`,
  about: (duration) => `Aproximadamente ${duration}.`,
  today: 'Hoy',
  inMonths: (months) => `en ${months.join(' y ')}`,
  noFit: `Ese día no hay tiempo para esos servicios antes de cerrar. Prueba otro día o llámanos al ${phoneLink}.`,
  missing: { service: 'agrega un servicio', day: 'elige un día', time: 'elige una hora', name: 'escribe tu nombre', phone: 'agrega un número al que podamos escribirte' },
  toSend: (list) => `Para enviarlo, ${list}.`,
  readyWhatsapp: 'Tu mensaje está listo en WhatsApp.',
  readyText: 'Tu mensaje está listo en Mensajes.',
}

const COPY = { en, es }

/**
 * The booking request. One state, shared by the services list's Add buttons, the photo viewer's
 * "Book this look", the form, the tray on large screens and the count on the phone action bar.
 */
const state: { selected: string[]; date?: string; time?: number; look?: string } = { selected: [] }

let render = () => {}

/** Adds a service, or takes it out if it's already in. */
function toggleService(id: string): void {
  state.selected = state.selected.includes(id) ? state.selected.filter((s) => s !== id) : [...state.selected, id]
  render()
}

/** From the photo viewer: carries the photo's description into the form and goes there. */
export function bookLook(description: string): void {
  state.look = description
  render()
  const section = document.getElementById('book')
  section?.scrollIntoView({ block: 'start' })
  document.querySelector<HTMLElement>('[data-look-row]')?.classList.add('settle')
}

const selectedServices = (): Service[] => state.selected.flatMap((id) => serviceById(id) ?? [])

/** Restarts a one-shot animation, so it plays again on every change. */
function replay(el: Element | null, className: string): void {
  if (!el) return
  el.classList.remove(className)
  void (el as HTMLElement).offsetWidth
  el.classList.add(className)
}

/** "Gel manicure, French tips and 2 more". */
function namesLabel(services: Service[], lang: Lang): string {
  const names = services.map((service) => service.name[lang])
  if (names.length <= 3) return names.join(', ')
  return `${names.slice(0, 2).join(', ')} ${COPY[lang].more(names.length - 2)}`
}

export function initBooking(lang: Lang): void {
  const t = COPY[lang]
  const form = document.querySelector<HTMLFormElement>('[data-booking]')
  const addButtons = document.querySelectorAll<HTMLButtonElement>('[data-add]')
  const menuSummary = document.querySelector<HTMLElement>('[data-menu-summary]')
  const tray = document.querySelector<HTMLElement>('[data-tray]')
  const bookCount = document.querySelector<HTMLElement>('[data-book-count]')
  // The page's own words for "nothing added yet", to put back when the last service comes out.
  const nothingAdded = menuSummary?.textContent ?? ''

  addButtons.forEach((button) => button.addEventListener('click', () => toggleService(button.dataset.add ?? '')))

  // The tray shows only while the booking form is off screen.
  let formInView = false
  const bookSection = document.getElementById('book')
  if (bookSection && tray) {
    new IntersectionObserver(([entry]) => {
      formInView = entry.isIntersecting
      render()
    }).observe(bookSection)
  }

  const f = form ? formParts(form, lang) : null
  let lastCount = 0

  render = () => {
    const services = selectedServices()
    const n = services.length

    // Add buttons in the services list.
    addButtons.forEach((button) => {
      const added = state.selected.includes(button.dataset.add ?? '')
      if (button.getAttribute('aria-pressed') === String(added)) return
      const name = serviceById(button.dataset.add ?? '')?.name[lang] ?? ''
      button.setAttribute('aria-pressed', String(added))
      button.setAttribute('aria-label', added ? t.removeLabel(name) : t.addLabel(name))
      const label = button.querySelector('[data-add-label]')
      if (label) label.textContent = added ? t.added : t.add
    })

    if (menuSummary) {
      menuSummary.textContent = n ? `${t.count(n)}: ${namesLabel(services, lang)}. ${t.about(durationLabel(totalMinutes(services), lang))}` : nothingAdded
    }

    if (tray) {
      tray.hidden = !n || formInView
      tray.querySelector('[data-tray-count]')!.textContent = t.count(n)
      tray.querySelector('[data-tray-names]')!.textContent = namesLabel(services, lang)
    }

    if (bookCount) {
      bookCount.hidden = !n
      bookCount.textContent = ` (${n})`
    }

    if (n !== lastCount) {
      replay(bookCount, 'bump')
      replay(tray?.querySelector('[data-tray-count]') ?? null, 'bump')
      lastCount = n
    }

    f?.render(services)
  }

  render()
}

/** Everything inside the booking form. */
function formParts(form: HTMLFormElement, lang: Lang) {
  const t = COPY[lang]
  const q = <T extends Element>(selector: string) => form.querySelector<T>(selector)!
  const selectedList = q<HTMLUListElement>('[data-selected]')
  const selectedEmpty = q<HTMLElement>('[data-selected-empty]')
  const addSelect = q<HTMLSelectElement>('[data-add-select]')
  const total = q<HTMLElement>('[data-total]')
  const totalValue = q<HTMLElement>('[data-total-value]')
  const lookRow = q<HTMLElement>('[data-look-row]')
  const lookText = q<HTMLElement>('[data-look-text]')
  const days = q<HTMLElement>('[data-days]')
  const daysMonth = form.querySelector<HTMLElement>('[data-days-month]')
  const times = q<HTMLElement>('[data-times]')
  const preview = q<HTMLElement>('[data-preview]')
  const error = q<HTMLElement>('[data-error]')
  const sendLinks = form.querySelectorAll<HTMLAnchorElement>('[data-send]')
  const copyButton = q<HTMLButtonElement>('[data-copy-message]')
  const sent = q<HTMLElement>('[data-sent]')
  const sentTitle = q<HTMLElement>('[data-sent-title]')
  const fields = {
    name: q<HTMLInputElement>('[data-field="name"]'),
    phone: q<HTMLInputElement>('[data-field="phone"]'),
    withWhom: q<HTMLInputElement>('[data-field="withWhom"]'),
    notes: q<HTMLTextAreaElement>('[data-field="notes"]'),
  }
  // "Choose a day to see the times", in the page's language, for when no day is chosen.
  const pickDayFirst = times.innerHTML

  let shownIds: string[] = []
  let attempted = false

  const request = (): BookingRequest => ({
    services: selectedServices(),
    date: state.date,
    time: state.time,
    name: fields.name.value,
    phone: fields.phone.value,
    withWhom: fields.withWhom.value,
    notes: fields.notes.value,
    look: state.look,
  })

  // Days: the next two weeks the salon is open. Today only if there's still time to come in.
  function renderDays(): void {
    const now = nowInNewYork()
    const dates = openDates(now, 15).filter((date) => date !== now.date || startTimes(date, 30, now).length > 0).slice(0, 14)
    // Tiles show the weekday and the date; the month goes in the legend ("in December").
    const months = [...new Set(dates.map((date) => monthName(date, lang)))]
    if (daysMonth) daysMonth.textContent = months.length ? t.inMonths(months) : ''
    days.innerHTML = dates
      .map((date) => {
        const top = date === now.date ? t.today : shortDay(weekdayOf(date), lang)
        return `<label class="choice">
          <input class="sr-only" type="radio" name="booking-day" value="${date}" aria-label="${longDate(date, lang)}"${date === state.date ? ' checked' : ''}>
          <span class="text-[0.72rem] tracking-[0.08em] uppercase opacity-80" aria-hidden="true">${top}</span>
          <span class="text-[1.15rem] font-medium tabular-nums" aria-hidden="true">${Number(date.slice(8))}</span>
        </label>`
      })
      .join('')
  }

  // Times: every half hour, as long as the services finish by closing. Only redrawn when the list
  // of times changes, so picking one (with the arrow keys, say) never loses focus.
  function renderTimes(services: Service[]): void {
    if (!state.date) {
      delete times.dataset.key
      times.innerHTML = pickDayFirst
      return
    }
    const options = startTimes(state.date, totalMinutes(services), nowInNewYork())
    if (state.time !== undefined && !options.includes(state.time)) state.time = undefined
    if (!options.length) {
      delete times.dataset.key
      times.innerHTML = `<p class="col-span-full text-ink/70">${t.noFit}</p>`
      return
    }
    const key = `${state.date}|${options.join(',')}`
    if (times.dataset.key === key) return
    times.dataset.key = key
    times.innerHTML = options
      .map(
        (time) => `<label class="choice">
          <input class="sr-only" type="radio" name="booking-time" value="${time}" aria-label="${formatTime(time, lang)}"${time === state.time ? ' checked' : ''}>
          <span class="tabular-nums" aria-hidden="true">${formatTime(time, lang)}</span>
        </label>`,
      )
      .join('')
  }

  function renderSelected(services: Service[]): void {
    const ids = services.map((service) => service.id)
    if (ids.join() !== shownIds.join()) {
      selectedList.innerHTML = services
        .map(
          (service) => `<li class="flex items-center justify-between gap-4 border-b border-line py-3${shownIds.includes(service.id) ? '' : ' settle'}">
            <span class="min-w-0 font-medium">${esc(service.name[lang])}</span>
            <button type="button" class="grid size-9 shrink-0 cursor-pointer place-items-center rounded-sm border border-ink/20 text-ink/70 transition-colors hover:border-ink hover:text-ink" data-remove="${service.id}" aria-label="${esc(t.remove(service.name[lang]))}">${icon('close', 'size-4')}</button>
          </li>`,
        )
        .join('')
      if (services.length !== shownIds.length) replay(totalValue, 'bump')
      shownIds = ids
    }
    selectedEmpty.hidden = services.length > 0
    total.hidden = !services.length
    totalValue.textContent = services.length ? durationLabel(totalMinutes(services), lang) : ''
  }

  /** What's missing, in the order of the form, with the element to focus for each. */
  function problems(): { message: string; focus: HTMLElement | null }[] {
    const list: { message: string; focus: HTMLElement | null }[] = []
    if (!state.selected.length) list.push({ message: t.missing.service, focus: addSelect })
    if (!state.date) list.push({ message: t.missing.day, focus: days.querySelector('input') })
    else if (state.time === undefined) list.push({ message: t.missing.time, focus: times.querySelector('input') })
    if (!fields.name.value.trim()) list.push({ message: t.missing.name, focus: fields.name })
    if (!isPhone(fields.phone.value)) list.push({ message: t.missing.phone, focus: fields.phone })
    return list
  }

  function showProblems(): boolean {
    const list = problems()
    fields.name.setAttribute('aria-invalid', String(attempted && !fields.name.value.trim()))
    fields.phone.setAttribute('aria-invalid', String(attempted && !isPhone(fields.phone.value)))
    if (!attempted || !list.length) {
      error.textContent = ''
      return list.length === 0
    }
    const parts = list.map((p) => p.message)
    const sentence = parts.length > 1 ? `${parts.slice(0, -1).join(', ')} ${t.and} ${parts.at(-1)}` : parts[0]
    error.textContent = t.toSend(sentence)
    return false
  }

  function renderForm(services: Service[]): void {
    renderSelected(services)
    lookRow.hidden = !state.look
    lookText.textContent = state.look ?? ''
    renderTimes(services)
    const message = bookingMessage(request(), lang)
    preview.textContent = message
    sendLinks.forEach((link) => {
      link.href = link.dataset.send === 'sms' ? smsUrl(message) : whatsappUrl(message)
    })
    showProblems()
  }

  // Events. Enter in a field never submits: sending is the WhatsApp or text link.
  form.addEventListener('submit', (event) => event.preventDefault())
  addSelect.addEventListener('change', () => {
    const id = addSelect.value
    if (id && !state.selected.includes(id)) toggleService(id)
    addSelect.value = ''
  })
  selectedList.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest<HTMLButtonElement>('[data-remove]') : null
    if (button) toggleService(button.dataset.remove ?? '')
  })
  q<HTMLButtonElement>('[data-look-remove]').addEventListener('click', () => {
    state.look = undefined
    render()
  })
  days.addEventListener('change', (event) => {
    if (!(event.target instanceof HTMLInputElement)) return
    state.date = event.target.value
    state.time = undefined
    render()
  })
  times.addEventListener('change', (event) => {
    if (!(event.target instanceof HTMLInputElement)) return
    state.time = Number(event.target.value)
    render()
  })
  Object.values(fields).forEach((field) => field.addEventListener('input', () => render()))

  sendLinks.forEach((link) =>
    link.addEventListener('click', (event) => {
      attempted = true
      if (!showProblems()) {
        event.preventDefault()
        problems()[0]?.focus?.focus()
        return
      }
      // The link opens WhatsApp or Messages with the message filled in; say what happens next.
      sentTitle.textContent = link.dataset.send === 'sms' ? t.readyText : t.readyWhatsapp
      sent.hidden = false
      replay(sent, 'settle')
      window.setTimeout(() => sent.focus({ preventScroll: true }), 50)
    }),
  )

  copyButton.addEventListener('click', () => copyWithFeedback(copyButton, bookingMessage(request(), lang)))

  q<HTMLButtonElement>('[data-reset]').addEventListener('click', () => {
    state.selected = []
    state.date = undefined
    state.time = undefined
    state.look = undefined
    attempted = false
    form.reset()
    sent.hidden = true
    renderDays()
    render()
    addSelect.focus()
  })

  renderDays()
  // Midnight in New York moves "Today" along, if the page is left open.
  window.setInterval(() => {
    const before = days.innerHTML
    renderDays()
    if (days.innerHTML !== before) render()
  }, 5 * 60_000)

  return { render: renderForm }
}
