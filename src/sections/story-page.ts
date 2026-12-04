import { photos } from '../data/photos.ts'
import { site } from '../data/site.ts'
import { html } from '../lib/html.ts'
import type { Lang } from '../lib/i18n.ts'
import { icon } from '../lib/icons.ts'
import { img } from '../lib/photo.ts'
import { container, external, pagePath } from './ui.ts'

const { street } = site.address
const phoneLink = `<a class="link whitespace-nowrap tabular-nums" href="${site.phoneHref}">${site.phone}</a>`
const instagram = `<a class="link" href="${site.instagram.url}" ${external}>Instagram</a>`
const tiktok = `<a class="link" href="${site.tiktok.url}" ${external}>TikTok</a>`

const en = {
  title: 'Lulu opened her salon on Metropolitan Avenue in&nbsp;2023.',
  lede: `${site.name} is a women-owned, Latina-owned salon in Middle Village. Look for the black sign with a hand holding a polish brush. Inside are pink walls, a row of white stations and a silver velvet sofa.`,
  mottoCaption: 'The salon’s line, on its Facebook and TikTok, in English and Spanish.',
  cardCaption: 'The business card, with the hand from the sign and the year they opened.',
  tiaraTitle: 'Before Lulu’s, the shop was Tiara Nail&nbsp;&amp;&nbsp;Spa.',
  tiaraText: [
    `Tiara did nails at ${street} for years. Lulu took over the storefront in 2023, put her own name on the sign and kept the phone number, so ${phoneLink} still rings at the same address.`,
    'Some map apps still show the old name. If yours does, you’re in the right place.',
  ],
  techTitle: 'Regulars ask for their nail tech by&nbsp;name.',
  techText: [
    'In reviews, Nicole comes up again and again: for a gel manicure, a cat-eye French in hard gel, and one client’s “crazy design concept.” Bring a photo or an idea, and mention it when you book.',
    `Finished sets get their picture taken on the pink cushion at the station or on pink fur, and new ones go up every few days on ${instagram}, ${tiktok} and Google, where the salon has posted nearly 700 photos and videos.`,
  ],
  sundaysTitle: 'Sundays are kept for groups and&nbsp;occasions.',
  sundaysText: 'The salon is open Monday to Saturday. On Sundays it takes private bookings for birthdays, bridal parties and other occasions, so send us a WhatsApp with the date and how many of you there are.',
  quote: 'I’d definitely recommend to come try this place out. It’s a hidden gem',
  quoteBy: 'a regular for about a year, on Yelp, January 2026',
  visitTitle: 'Come and see us at <span class="whitespace-nowrap">71-03</span> Metropolitan&nbsp;Avenue.',
  book: 'Book an appointment',
  directions: 'Get directions',
  salon: 'The salon',
}

const es: typeof en = {
  title: 'Lulu abrió su salón en Metropolitan Avenue en&nbsp;2023.',
  lede: `${site.name} es un salón de dueña latina en Middle Village. Busca el letrero negro con una mano que sostiene un pincel de esmalte. Adentro hay paredes rosadas, una fila de estaciones blancas y un sofá de terciopelo plateado.`,
  mottoCaption: 'La frase del salón, en su Facebook y su TikTok, en español y en inglés.',
  cardCaption: 'La tarjeta del salón, con la mano del letrero y el año en que abrieron.',
  tiaraTitle: 'Antes de Lulu’s, el local era Tiara Nail&nbsp;&amp;&nbsp;Spa.',
  tiaraText: [
    `Tiara hizo uñas en el ${street} durante años. Lulu se quedó con el local en 2023, puso su propio nombre en el letrero y mantuvo el número de teléfono, así que el ${phoneLink} sigue sonando en la misma dirección.`,
    'Algunas aplicaciones de mapas todavía muestran el nombre anterior. Si la tuya también, estás en el lugar correcto.',
  ],
  techTitle: 'Los clientes de siempre piden a su manicurista por su&nbsp;nombre.',
  techText: [
    'En las reseñas, Nicole aparece una y otra vez: por una manicura en gel, un francés ojo de gato en gel duro y hasta una “loca idea de diseño”. Trae una foto o una idea, y menciónala cuando reserves.',
    `Cada set terminado se fotografía sobre el cojín rosado de la estación o sobre peluche rosado, y cada pocos días suben sets nuevos a ${instagram}, ${tiktok} y Google, donde el salón ya ha publicado casi 700 fotos y videos.`,
  ],
  sundaysTitle: 'Los domingos son para grupos y ocasiones&nbsp;especiales.',
  sundaysText: 'El salón abre de lunes a sábado. Los domingos acepta reservas privadas para cumpleaños, bodas y otras ocasiones: mándanos un WhatsApp con la fecha y cuántas personas son.',
  quote: 'Sin duda recomiendo venir a probar este lugar. Es una joya escondida',
  quoteBy: 'cliente habitual desde hace un año, en Yelp, enero de 2026 (reseña traducida del inglés)',
  visitTitle: 'Visítanos en el <span class="whitespace-nowrap">71-03</span> de Metropolitan&nbsp;Avenue.',
  book: 'Reservar cita',
  directions: 'Cómo llegar',
  salon: 'El salón',
}

const copy = { en, es }

/**
 * Our story (/story, and /es/story in Spanish). Only what's on the record: the corporation (Aug
 * 2023), the card ("20 | 23"), the storefront having been Tiara Nail & Spa with the same number,
 * Google's women-owned and Latino-owned labels, their line in English and Spanish, Nicole in the
 * reviews, and the Sunday private bookings from their Nov 2023 Google post. Nothing about where Lulu
 * is from or how she started, because none of it is public.
 * TODO: Lulu approves every word. Ask for two or three lines in her own words, and whether she'd
 * like her full name or a photo here. Nicole has to be OK with being named.
 */
export function storyPage(lang: Lang): string {
  const c = copy[lang]
  // Their line in the page's language first, the other one under it.
  const motto = lang === 'es' ? { first: site.mottoEs, second: site.motto, secondLang: 'en' } : { first: site.motto, second: site.mottoEs, secondLang: 'es' }
  return html`<section class="bg-blush-100" aria-labelledby="story-title">
      <div class="${container} grid gap-12 pt-12 pb-16 sm:pt-16 lg:grid-cols-12 lg:gap-12 lg:pt-20 lg:pb-24">
        <div class="lg:col-span-7 lg:py-4">
          <h1 id="story-title" class="h1">${c.title}</h1>
          <p class="lede mt-7 max-w-[38rem] text-ink/80">${c.lede}</p>
          <figure class="mt-10 max-w-[38rem] border-t border-ink/15 pt-7">
            <blockquote class="serif text-[clamp(1.7rem,3vw,2.3rem)] leading-[1.15]">
              <p>“${motto.first}.”</p>
              <p class="mt-1 text-ink/70" lang="${motto.secondLang}">“${motto.second}.”</p>
            </blockquote>
            <figcaption class="mt-4 text-ink/75">${c.mottoCaption}</figcaption>
          </figure>
        </div>
        <div class="lg:col-span-5">
          ${img(photos.businessCard, { lang, width: 560, sizes: '(min-width: 1216px) 440px, (min-width: 1024px) 36vw, 100vw', priority: true, class: 'w-full rounded-sm object-cover' })}
          <p class="mt-3 text-[0.95rem] text-ink/70">${c.cardCaption}</p>
        </div>
      </div>
    </section>

    <section class="py-20 lg:py-28" aria-label="${c.salon}">
      <div class="${container}">
        <div class="max-w-[42rem] space-y-16">
          <div>
            <h2 class="h2">${c.tiaraTitle}</h2>
            <div class="mt-6 space-y-4 text-[1.1rem] leading-relaxed text-ink/85">
              ${c.tiaraText.map((paragraph) => html`<p>${paragraph}</p>`)}
            </div>
          </div>

          <div>
            <h2 class="h2">${c.techTitle}</h2>
            <div class="mt-6 space-y-4 text-[1.1rem] leading-relaxed text-ink/85">
              ${c.techText.map((paragraph) => html`<p>${paragraph}</p>`)}
            </div>
          </div>
        </div>

        <div class="mt-16 grid gap-2 sm:grid-cols-3 sm:gap-3">
          ${img(photos.spaLetters, { lang, width: 400, sizes: '(min-width: 1216px) 370px, (min-width: 640px) 31vw, 100vw', class: 'aspect-[4/5] w-full rounded-sm object-cover' })}
          ${img(photos.polishShelves, { lang, width: 360, sizes: '(min-width: 1216px) 370px, (min-width: 640px) 31vw, 100vw', class: 'aspect-[4/5] w-full rounded-sm object-cover' })}
          ${img(photos.pastelFrench, { lang, width: 330, sizes: '(min-width: 1216px) 370px, (min-width: 640px) 31vw, 100vw', class: 'aspect-[4/5] w-full rounded-sm object-cover' })}
        </div>

        <div class="mt-16 max-w-[42rem]">
          <h2 class="h2">${c.sundaysTitle}</h2>
          <p class="mt-6 text-[1.1rem] leading-relaxed text-ink/85">${c.sundaysText}</p>
        </div>

        <figure class="mt-16 max-w-[52rem] border-t border-line pt-10">
          <blockquote class="serif text-[clamp(1.6rem,3vw,2.3rem)] leading-[1.2]">“${c.quote}”</blockquote>
          <figcaption class="mt-5 text-ink/75"><span class="font-medium text-ink">Francesca C.</span>, ${c.quoteBy}</figcaption>
        </figure>
      </div>
    </section>

    <section class="bg-blush-100 py-16 lg:py-20" aria-labelledby="story-visit">
      <div class="${container} flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <h2 id="story-visit" class="h2 max-w-[36rem]">${c.visitTitle}</h2>
        <div class="flex flex-wrap gap-3">
          <a class="btn btn-rose" href="${pagePath('home', lang)}#book">${c.book}</a>
          <a class="btn btn-outline" href="${site.links.directions}" ${external}>${icon('pin')} ${c.directions}</a>
        </div>
      </div>
    </section>`
}
