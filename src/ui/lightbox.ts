import type { Lang } from '../lib/i18n.ts'

interface Look {
  src: string
  alt: string
}

/** "3 of 12", or "3 de 12". */
const OF: Record<Lang, string> = { en: 'of', es: 'de' }

/**
 * The photo viewer for "Our work": a full-screen <dialog> with the photo, what it is, previous and
 * next (buttons, arrow keys or a swipe), and "Book this look", which hands the description to the
 * booking form. Without JavaScript each photo is a plain link to the image.
 */
export function initLightbox(lang: Lang, onBook: (description: string) => void): void {
  const dialog = document.querySelector<HTMLDialogElement>('[data-lightbox]')
  const data = document.querySelector('[data-looks]')
  if (!dialog || !data) return
  const looks = JSON.parse(data.textContent ?? '[]') as Look[]
  if (!looks.length) return

  const image = dialog.querySelector<HTMLImageElement>('[data-lightbox-img]')!
  const caption = dialog.querySelector<HTMLElement>('[data-lightbox-caption]')!
  const count = dialog.querySelector<HTMLElement>('[data-lightbox-count]')!
  let index = 0
  let opener: HTMLElement | null = null

  const show = (next: number) => {
    index = (next + looks.length) % looks.length
    const look = looks[index]
    // Fade the new photo in once it has loaded; the band's dark tint shows meanwhile.
    image.style.opacity = '0'
    image.onload = () => {
      image.style.opacity = '1'
    }
    image.src = look.src
    image.alt = look.alt
    caption.textContent = look.alt
    count.textContent = `${index + 1} ${OF[lang]} ${looks.length}`
  }

  image.style.transition = 'opacity 200ms ease'

  document.querySelectorAll<HTMLAnchorElement>('[data-look]').forEach((link) =>
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
      event.preventDefault()
      opener = link
      show(Number(link.dataset.look))
      dialog.showModal()
    }),
  )

  dialog.querySelectorAll('[data-lightbox-prev]').forEach((button) => button.addEventListener('click', () => show(index - 1)))
  dialog.querySelectorAll('[data-lightbox-next]').forEach((button) => button.addEventListener('click', () => show(index + 1)))
  dialog.querySelector('[data-lightbox-close]')?.addEventListener('click', () => dialog.close())
  dialog.querySelector('[data-lightbox-book]')?.addEventListener('click', () => {
    const description = looks[index].alt
    opener = null
    dialog.close()
    onBook(description)
  })

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(index - 1)
    if (event.key === 'ArrowRight') show(index + 1)
  })

  // A click on the dark area around the photo closes it.
  const stage = dialog.querySelector('[data-lightbox-stage]')
  stage?.addEventListener('click', (event) => {
    if (event.target === stage) dialog.close()
  })

  // Swipe left or right on phones.
  let startX = 0
  dialog.addEventListener('touchstart', (event) => (startX = event.touches[0].clientX), { passive: true })
  dialog.addEventListener('touchend', (event) => {
    const dx = event.changedTouches[0].clientX - startX
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1))
  })

  dialog.addEventListener('close', () => {
    opener?.focus()
    opener = null
  })
}
