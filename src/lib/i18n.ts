/**
 * The site is in English (at `/` and `/story`) and Spanish (at `/es` and `/es/story`). Each page
 * says which in `<html lang>`; the sections render in that language at build time, and the script
 * reads the same attribute in the browser.
 */
export type Lang = 'en' | 'es'

export const isLang = (value: string): value is Lang => value === 'en' || value === 'es'

/** A piece of text in both languages. */
export type Text = Readonly<Record<Lang, string>>

/** The other language, for the button that switches between them. */
export const otherLang = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es')

/** Each language named in itself, for the switch button. */
export const LANG_NAMES: Record<Lang, string> = { en: 'English', es: 'Español' }

/** For dates in the browser and og:locale. */
export const LOCALES: Record<Lang, string> = { en: 'en-US', es: 'es-US' }
