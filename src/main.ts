import '@fontsource-variable/bodoni-moda/opsz.css'
import '@fontsource-variable/jost/wght.css'
import './styles.css'
import type { Lang } from './lib/i18n.ts'
import { bookLook, initBooking } from './ui/booking.ts'
import { initCopyButtons } from './ui/copy.ts'
import { initHeader } from './ui/header.ts'
import { initLightbox } from './ui/lightbox.ts'
import { initOpenStatus } from './ui/open-status.ts'

/** The page's language, set on <html> by es.html and es/story.html. */
const lang: Lang = document.documentElement.lang === 'es' ? 'es' : 'en'

initHeader()
initOpenStatus(lang)
initCopyButtons()
initBooking(lang)
initLightbox(lang, bookLook)

document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = String(new Date().getFullYear())
})
