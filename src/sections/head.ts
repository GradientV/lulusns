import { hours } from '../data/hours.ts'
import { menu } from '../data/menu.ts'
import { site } from '../data/site.ts'
import { DAY_NAMES, toIsoTime, WEEK_ORDER } from '../lib/hours.ts'
import { esc, html } from '../lib/html.ts'
import type { Page } from './ui.ts'

const image = `${site.url}/og-image.jpg`

const pages: Record<Page, { title: string; description: string; path: string }> = {
  home: {
    title: `${site.name} | Nail Salon in Middle Village, Queens`,
    description:
      'Manicures, pedicures, gel, dip, acrylics, Gel-X, hand-painted nail art and waxing at 71-03 Metropolitan Avenue in Middle Village, Queens. Open Monday to Saturday. See the prices and our work, and book by WhatsApp, text or phone.',
    path: '/',
  },
  story: {
    title: `Our Story | ${site.name}, Middle Village`,
    description:
      'Lulu opened Lulu’s Nails & Spa on Metropolitan Avenue in Middle Village in 2023. A women-owned, Latina-owned salon with pink walls, a long row of white stations, and a new set on Instagram every few days.',
    path: '/story',
  },
}

/** Days with the same hours share one OpeningHoursSpecification. */
function openingHours() {
  const byHours = new Map<string, { opens: string; closes: string; days: string[] }>()
  for (const day of WEEK_ORDER) {
    const open = hours[day]
    if (!open) continue
    const opens = toIsoTime(open.opens)
    const closes = toIsoTime(open.closes)
    const entry = byHours.get(`${opens}-${closes}`) ?? { opens, closes, days: [] }
    entry.days.push(`https://schema.org/${DAY_NAMES[day]}`)
    byHours.set(`${opens}-${closes}`, entry)
  }
  return [...byHours.values()].map(({ opens, closes, days }) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens, closes }))
}

/**
 * schema.org data, so search engines show the right name, hours, address and phone (MapQuest and
 * OpenStreetMap still call the shop Tiara Nail & Spa). Services are listed without prices until
 * Lulu confirms them.
 */
function structuredData(): string {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'NailSalon',
    '@id': `${site.url}/#salon`,
    name: site.name,
    alternateName: site.alternateNames,
    slogan: site.motto,
    url: `${site.url}/`,
    image,
    description: pages.home.description,
    foundingDate: String(site.since),
    telephone: '+1-718-894-1111',
    priceRange: '$$',
    paymentAccepted: 'Credit card',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: 'US',
    },
    geo: { '@type': 'GeoCoordinates', ...site.geo },
    hasMap: site.links.google,
    openingHoursSpecification: openingHours(),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: menu.map((group) => ({
        '@type': 'OfferCatalog',
        name: group.title,
        itemListElement: group.items.map((item) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: item.name } })),
      })),
    },
    sameAs: [site.instagram.url, site.tiktok.url, site.facebook.url],
  }
  // Escape "<" so nothing in the data can close the <script> tag early.
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

export function head(page: Page): string {
  const { title, description, path } = pages[page]
  const url = `${site.url}${path}`
  return html`<title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <link rel="canonical" href="${url}" />
    <meta name="theme-color" content="#161114" />
    <meta name="format-detection" content="telephone=no" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${esc(site.name)}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Almond nails with red French tips edged in gold glitter, at Lulu’s Nails &amp; Spa" />
    <meta name="twitter:card" content="summary_large_image" />
    ${page === 'home' && html`<script type="application/ld+json">${structuredData()}</script>`}`
}
