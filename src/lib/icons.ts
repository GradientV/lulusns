/**
 * One family of 24×24 line icons, all at the same stroke, used only where the icon adds something
 * the words don't: calling, WhatsApp, texting, directions, hours, the social links, the menu,
 * adding a service, copying, and moving through photos.
 */
const ICONS = {
  phone:
    '<path d="M6.5 3.5h3l1.6 4.4-2.1 1.3a11.5 11.5 0 0 0 5.8 5.8l1.3-2.1 4.4 1.6v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z"/>',
  whatsapp:
    '<path d="M4.2 19.8 5.3 16A8.5 8.5 0 1 1 8.6 19.1Z"/><path d="M9.3 8.6c.2-.5.5-.6.8-.6h.5l1 2.3-.7.9a5.3 5.3 0 0 0 2.4 2.4l.9-.7 2.3 1v.5c0 .3-.1.6-.6.8-.5.3-1.4.4-2.6-.2a8.6 8.6 0 0 1-3.8-3.8c-.6-1.2-.5-2.1-.2-2.6Z"/>',
  message: '<path d="M4.5 5.5h15v10h-9l-4.5 3.5v-3.5h-1.5Z"/><path d="M8 9.5h8M8 12.5h5"/>',
  pin: '<path d="M12 21.5s-6.8-6-6.8-11.6a6.8 6.8 0 0 1 13.6 0C18.8 15.5 12 21.5 12 21.5Z"/><circle cx="12" cy="9.8" r="2.4"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  external: '<path d="M13.5 4.5h6v6M19.5 4.5l-8.5 8.5M17.5 13.5v6h-13v-13h6"/>',
  menu: '<path d="M3.5 7h17M3.5 12h17M3.5 17h17"/>',
  close: '<path d="m5.5 5.5 13 13M18.5 5.5l-13 13"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="1"/><path d="M15.5 8.5v-4h-11v11h4"/>',
  prev: '<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>',
  next: '<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
  instagram:
    '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="3.9"/><circle cx="17.1" cy="6.9" r=".9" fill="currentColor" stroke="none"/>',
  facebook: '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><path d="M15.5 8h-1.6A2.4 2.4 0 0 0 11.5 10.4V20.5M9 13h5.5"/>',
  tiktok: '<path d="M13.5 3.5v11.3a3.2 3.2 0 1 1-3.2-3.2"/><path d="M13.5 3.5a4.6 4.6 0 0 0 4.6 4.6"/>',
} as const

export type IconName = keyof typeof ICONS

/** A line icon in the current text color. Decorative: the link or button around it carries the label. */
export function icon(name: IconName, className = 'size-5'): string {
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`
}
