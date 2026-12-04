const place = 'Lulus Nail & Spa, 71-03 Metropolitan Ave, Middle Village, NY 11379'

/**
 * Business details shared by the sections, the <head> tags and the structured data. Checked on
 * Nov 30, 2026 against their Google listing, Facebook page, Instagram, TikTok, Yelp and their sign.
 * Research and sources: Context/research-notes.md.
 */
export const site = {
  /**
   * The sign says "Lulu Nails & Spa", the card "Lulus Nails & Spa", and Lulu writes "Lulu's Nails
   * & Spa" when she answers reviews. Google, Yelp, Instagram and TikTok use "Nail".
   */
  name: 'Lulu’s Nails & Spa',
  /** How Google, Yelp, Instagram and TikTok spell it, for the structured data. */
  alternateNames: ['Lulus Nail & Spa', 'Lulu Nail & Spa', 'Lulu’s Nail & Spa', 'Lulus Nails & Spa', 'Lulu Nails & Spa'],
  /** Their own line: Facebook intro in English, TikTok bio in Spanish. */
  motto: 'Let your hands talk for you',
  mottoEs: 'Deja que tus manos hablen por ti',
  /**
   * The main address. Vercel sends the bare lulusnailsandspa.com here (Settings > Domains), so the
   * canonical tags, the link previews and the structured data all name this one. public/robots.txt
   * and public/sitemap.xml write it out too: change all three together.
   */
  url: 'https://www.lulusnailsandspa.com',
  /** The business card: "20 | 23". Incorporated Aug 22, 2023, in the storefront that was Tiara Nail & Spa. */
  since: 2023,
  /** On the sign, the card, Google and Facebook. Tiara Nail & Spa had the same number, so it's treated as a landline: no texting. */
  phone: '(718) 894-1111',
  phoneHref: 'tel:+17188941111',
  /** On the sign too. Facebook lists it as their WhatsApp. Booking requests from the site go here. */
  whatsapp: {
    display: '(516) 680-3902',
    /** Digits only, with the country code, for wa.me and sms: links. */
    number: '15166803902',
  },
  address: {
    street: '71-03 Metropolitan Avenue',
    /** Short form for tight spots. */
    streetShort: '71-03 Metropolitan Ave',
    locality: 'Middle Village',
    borough: 'Queens',
    region: 'NY',
    postalCode: '11379',
  },
  geo: { latitude: 40.712367, longitude: -73.8840986 },
  instagram: { handle: 'lulus.nails.spa', url: 'https://www.instagram.com/lulus.nails.spa/' },
  tiktok: { handle: 'lulus.nail.spa', url: 'https://www.tiktok.com/@lulus.nail.spa' },
  facebook: { url: 'https://www.facebook.com/p/lulus-Nails-spa-61551098276963/' },
  links: {
    directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place)}`,
    mapEmbed: `https://maps.google.com/maps?q=${encodeURIComponent(place)}&z=16&output=embed`,
    /** Their Google listing: 4.4 stars from 64 reviews on Nov 30, 2026. No website listed. */
    google:
      'https://www.google.com/maps/place/Lulus+Nail+%26+Spa/@40.712367,-73.8840986,17z/data=!4m6!3m5!1s0x89c25f32a46e8261:0xcaaf931e6f3b6576!8m2!3d40.712367!4d-73.8840986!16s%2Fg%2F11vbcbg7r5',
    yelp: 'https://www.yelp.com/biz/lulus-nail-and-spa-new-york-2',
  },
  rating: { stars: '4.4', count: 64 },
} as const

/** "71-03 Metropolitan Avenue, Middle Village, NY 11379". */
export const fullAddress = `${site.address.street}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}`

export const whatsappUrl = (text?: string) => `https://wa.me/${site.whatsapp.number}${text ? `?text=${encodeURIComponent(text)}` : ''}`

/** `?&body=` works on both iPhone and Android. */
export const smsUrl = (text?: string) => `sms:+${site.whatsapp.number}${text ? `?&body=${encodeURIComponent(text)}` : ''}`
