import { photos } from '../data/photos.ts'
import { site } from '../data/site.ts'
import { html } from '../lib/html.ts'
import { icon } from '../lib/icons.ts'
import { img } from '../lib/photo.ts'
import { container, external } from './ui.ts'

/**
 * Our story (/story). Only what's on the record: the corporation (Aug 2023), the card ("20 | 23"),
 * the storefront having been Tiara Nail & Spa with the same number, Google's women-owned and
 * Latino-owned labels, their line in English and Spanish, Nicole in the reviews, and the Sunday
 * private bookings from their Nov 2023 Google post. Nothing about where Lulu is from or how she
 * started, because none of it is public.
 * TODO: Lulu approves every word. Ask for two or three lines in her own words, and whether she'd
 * like her full name or a photo here. Nicole has to be OK with being named.
 */
export function storyPage(): string {
  const { street } = site.address
  return html`<section class="bg-blush-100" aria-labelledby="story-title">
      <div class="${container} grid gap-12 pt-12 pb-16 sm:pt-16 lg:grid-cols-12 lg:gap-12 lg:pt-20 lg:pb-24">
        <div class="lg:col-span-7 lg:py-4">
          <h1 id="story-title" class="h1">Lulu opened her salon on Metropolitan Avenue in&nbsp;2023.</h1>
          <p class="lede mt-7 max-w-[38rem] text-ink/80">${site.name} is a women-owned, Latina-owned salon in Middle Village. Look for the black sign with a hand holding a polish brush. Inside are pink walls, a row of white stations and a silver velvet sofa.</p>
          <figure class="mt-10 max-w-[38rem] border-t border-ink/15 pt-7">
            <blockquote class="serif text-[clamp(1.7rem,3vw,2.3rem)] leading-[1.15]">
              <p>“${site.motto}.”</p>
              <p class="mt-1 text-ink/70" lang="es">“${site.mottoEs}.”</p>
            </blockquote>
            <figcaption class="mt-4 text-ink/75">The salon’s line, on its Facebook and TikTok, in English and Spanish.</figcaption>
          </figure>
        </div>
        <div class="lg:col-span-5">
          ${img(photos.businessCard, { width: 560, sizes: '(min-width: 1216px) 440px, (min-width: 1024px) 36vw, 100vw', priority: true, class: 'w-full rounded-sm object-cover' })}
          <p class="mt-3 text-[0.95rem] text-ink/70">The business card, with the hand from the sign and the year they opened.</p>
        </div>
      </div>
    </section>

    <section class="py-20 lg:py-28" aria-label="The salon">
      <div class="${container}">
        <div class="max-w-[42rem] space-y-16">
          <div>
            <h2 class="h2">Before Lulu’s, the shop was Tiara Nail&nbsp;&amp;&nbsp;Spa.</h2>
            <div class="mt-6 space-y-4 text-[1.1rem] leading-relaxed text-ink/85">
              <p>Tiara did nails at ${street} for years. Lulu took over the storefront in 2023, put her own name on the sign and kept the phone number, so <a class="link whitespace-nowrap tabular-nums" href="${site.phoneHref}">${site.phone}</a> still rings at the same address.</p>
              <p>Some map apps still show the old name. If yours does, you’re in the right place.</p>
            </div>
          </div>

          <div>
            <h2 class="h2">Regulars ask for their nail tech by&nbsp;name.</h2>
            <div class="mt-6 space-y-4 text-[1.1rem] leading-relaxed text-ink/85">
              <p>In reviews, Nicole comes up again and again: for a gel manicure, a cat-eye French in hard gel, and one client’s “crazy design concept.” Bring a photo or an idea, and mention it when you book.</p>
              <p>Finished sets get their picture taken on the pink cushion at the station or on pink fur, and new ones go up every few days on <a class="link" href="${site.instagram.url}" ${external}>Instagram</a>, <a class="link" href="${site.tiktok.url}" ${external}>TikTok</a> and Google, where the salon has posted nearly 700 photos and videos.</p>
            </div>
          </div>
        </div>

        <div class="mt-16 grid gap-2 sm:grid-cols-3 sm:gap-3">
          ${img(photos.spaLetters, { width: 400, sizes: '(min-width: 1216px) 370px, (min-width: 640px) 31vw, 100vw', class: 'aspect-[4/5] w-full rounded-sm object-cover' })}
          ${img(photos.polishShelves, { width: 360, sizes: '(min-width: 1216px) 370px, (min-width: 640px) 31vw, 100vw', class: 'aspect-[4/5] w-full rounded-sm object-cover' })}
          ${img(photos.pastelFrench, { width: 330, sizes: '(min-width: 1216px) 370px, (min-width: 640px) 31vw, 100vw', class: 'aspect-[4/5] w-full rounded-sm object-cover' })}
        </div>

        <div class="mt-16 max-w-[42rem]">
          <h2 class="h2">Sundays are kept for groups and&nbsp;occasions.</h2>
          <p class="mt-6 text-[1.1rem] leading-relaxed text-ink/85">The salon is open Monday to Saturday. On Sundays it takes private bookings for birthdays, bridal parties and other occasions, so send us a WhatsApp with the date and how many of you there are.</p>
        </div>

        <figure class="mt-16 max-w-[52rem] border-t border-line pt-10">
          <blockquote class="serif text-[clamp(1.6rem,3vw,2.3rem)] leading-[1.2]">“I’d definitely recommend to come try this place out. It’s a hidden gem”</blockquote>
          <figcaption class="mt-5 text-ink/75"><span class="font-medium text-ink">Francesca C.</span>, a regular for about a year, on Yelp, January 2026</figcaption>
        </figure>
      </div>
    </section>

    <section class="bg-blush-100 py-16 lg:py-20" aria-labelledby="story-visit">
      <div class="${container} flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <h2 id="story-visit" class="h2 max-w-[36rem]">Come and see us at <span class="whitespace-nowrap">71-03</span> Metropolitan&nbsp;Avenue.</h2>
        <div class="flex flex-wrap gap-3">
          <a class="btn btn-rose" href="/#book">Book an appointment</a>
          <a class="btn btn-outline" href="${site.links.directions}" ${external}>${icon('pin')} Get directions</a>
        </div>
      </div>
    </section>`
}
