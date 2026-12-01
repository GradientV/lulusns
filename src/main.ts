import '@fontsource-variable/bodoni-moda/opsz.css'
import '@fontsource-variable/jost/wght.css'
import './styles.css'
import { bookLook, initBooking } from './ui/booking.ts'
import { initCopyButtons } from './ui/copy.ts'
import { initHeader } from './ui/header.ts'
import { initLightbox } from './ui/lightbox.ts'
import { initOpenStatus } from './ui/open-status.ts'

initHeader()
initOpenStatus()
initCopyButtons()
initBooking()
initLightbox(bookLook)

document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = String(new Date().getFullYear())
})
