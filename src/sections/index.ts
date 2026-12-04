import { isLang, type Lang } from '../lib/i18n.ts'
import { book } from './book.ts'
import { footer } from './footer.ts'
import { head } from './head.ts'
import { header } from './header.ts'
import { hero } from './hero.ts'
import { menuSection } from './menu.ts'
import { reviewsSection } from './reviews.ts'
import { storyPage } from './story-page.ts'
import { isPage, type Page } from './ui.ts'
import { visit } from './visit.ts'
import { work } from './work.ts'

/** Every section renders in the page's language; those that differ by page also take its name: `<!-- @section head story -->`. */
const SECTIONS: Record<string, (lang: Lang, page: Page) => string> = {
  head,
  header,
  hero,
  menu: menuSection,
  work,
  reviews: reviewsSection,
  book,
  visit,
  story: storyPage,
  footer,
}

const MARKER = /<!--\s*@section\s+([\w-]+)(?:\s+([\w-]+))?\s*-->/g

/** The page's language, from `<html lang="…">`. */
const HTML_LANG = /<html\b[^>]*\blang="([^"]*)"/

/** Replaces every `<!-- @section name [page] -->` in an HTML page with that section's markup, in the page's language. */
export function renderSections(html: string): string {
  const lang = HTML_LANG.exec(html)?.[1] ?? ''
  if (!isLang(lang)) throw new Error(`An HTML page has no lang="en" or lang="es" on <html> (found "${lang}")`)
  return html.replace(MARKER, (_marker, name: string, arg: string | undefined) => {
    const render = SECTIONS[name]
    if (!render) throw new Error(`An HTML page references an unknown section: "${name}"`)
    const page = arg ?? 'home'
    if (!isPage(page)) throw new Error(`Unknown page "${page}" in the "${name}" section marker`)
    return render(lang, page)
  })
}
