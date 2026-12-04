# Lulu’s Nails & Spa — official website

Website for Lulu’s Nails & Spa (“Lulus Nail & Spa” on Google), the nail salon at 71-03 Metropolitan Avenue in Middle Village, Queens, just east of 71st Street. Lulu opened it in 2023 in the storefront that had been Tiara Nail & Spa. Built and maintained by [GradientV](https://gradientv.com).

Not to be confused with **Lulu’s Nail** in the East Village (129 1st Ave), **Lulu’s Perfect Nails** in Astoria, or **Lulu Nails & Spa** in East Amherst, NY. Everything here was checked against their Google listing, Instagram ([@lulus.nails.spa](https://www.instagram.com/lulus.nails.spa/)), Facebook, TikTok ([@lulus.nail.spa](https://www.tiktok.com/@lulus.nail.spa)), Yelp and the sign over the door, for **71-03 Metropolitan Ave, phone (718) 894-1111**. Research and sources: `Context/research-notes.md` (kept on this computer, not pushed).

**Status: mockup for the owner.** Jorel spoke with her briefly; she didn’t ask for anything specific. The site shows **no prices** (taken off on Dec 4, 2026), every page is in **English and Spanish**, and the copy flagged below needs her OK.

## Pages

**Home (`/`)**, in the order a customer needs it:

- **First screen:** the pink of the walls, one specific line (“Hand-painted nail art, gel and acrylics in Middle Village.”), how booking works in one more, “Book an appointment” in rose, the phone number, the live status (“Open now until 7 PM”), and three of their sets beside it.
- **Services:** every service in six groups (manicures, pedicures, acrylics and extensions, French/chrome/art, waxing, manicure and pedicure together), with a short note where the name doesn’t explain itself, and no prices. Each one has an **Add** button that puts it straight into the booking form.
- **Our work:** twelve of their sets on black, like the sign. Tap one to see it full screen, and **Book this look** carries its description into the booking form.
- **Reviews:** “4.4 stars from 64 reviews on Google”, one long quote and three short ones (two from Google, two from Yelp).
- **Book:** see below.
- **Visit:** the address as the headline, a copy button, the live status, the week’s hours with today marked, getting there (the M train, the Q54), parking, paying, Sundays, and the map.
- **Footer:** their own line set large, “Let your hands talk for you.”, with the Spanish from their TikTok under it (“Deja que tus manos hablen por ti.”), the other way round on the Spanish pages. On phones a fixed Call / Book / Directions bar.

**Our story (`/story`)**: Lulu opening in 2023, the shop having been Tiara Nail & Spa (and some map apps still saying so), the name and their line, Nicole in the reviews, the pink cushions and the pink fur, Sundays for groups, and a regular’s quote. Only what’s on the record; see “Before launch”.

**In Spanish (`/es` and `/es/story`)**: the same two pages with every word translated, down to the booking form, the hours (“9:30 a.m. – 7 p.m.”), the live status (“Abierto ahora, hasta las 7 p.m.”), the photo descriptions and the message the customer sends. The button beside **Book** in the header (beside the menu button on phones) names the other language in that language, **Español** or **English**, and opens the same page in it; the footer links it too. The four reviews were written in English, so the Spanish pages show our translations and say so.

## Booking

**How Lulu’s takes bookings today:** by phone or WhatsApp. Their Instagram bio ends “CALL FOR APPOINTMENT 📲📞”; the sign shows (718) 894-1111 and (516) 680-3902, and Facebook lists the 516 number as their WhatsApp. They aren’t on Booksy, Fresha, Vagaro, StyleSeat, GlossGenius or Square, and Google has no booking button.

**So the site books the same way, just faster for the customer:**

1. They pick services (from the services list or the form), a day in the next two weeks the salon is open, and a start time. Times run every half hour and only as late as the services can finish before closing, in New York time; today only shows times at least an hour away.
2. They add their name, number, anyone they’d like to book with, and notes. The form shows the exact message as they type.
3. **Send on WhatsApp** opens WhatsApp to (516) 680-3902 with the message filled in. On phones, **Send as a text** does the same in Messages. **Copy message** is there for anything else. They press send; Lulu replies to confirm, the way she already does.

The message lists the services, day and time, name, number and notes, with no prices or estimate. From the Spanish pages it’s written in Spanish (“¡Hola, Lulu’s Nails & Spa! Quisiera hacer una cita.”).

Nothing new for Lulu to install or log into, no monthly fee, and the site stores nothing. Without JavaScript the form is hidden and WhatsApp and call buttons show instead.

**Later, if she wants live online booking** (a calendar that blocks taken slots), Square Appointments and Fresha both have free plans; the booking section can embed either, and the services list and Add buttons stay as they are.

## Stack

- **Vite 6 + TypeScript + Tailwind CSS v4**, no UI framework (same setup as our other client sites).
- All four pages are rendered to static HTML at build time: a small plugin in `vite.config.ts` swaps each `<!-- @section name [page] -->` marker in `index.html`, `story.html`, `es.html` and `es/story.html` for the markup from `src/sections/`, in the language on the page’s `<html lang>`. The services, hours and address are in the page source, so search engines can read them without running JavaScript. Every page links its other-language version with `hreflang`. The English home page’s `<head>` carries schema.org `NailSalon` data with the hours, address, phone, the services (no prices), the names Google and Yelp use, and all three social pages.
- **Two languages.** `src/lib/i18n.ts` has the types. The services, reviews and photo descriptions in `src/data/` carry each text as `{ en, es }`, and each file in `src/sections/` starts with its words in both languages, typed so the build fails if a Spanish line is missing. In the browser, `src/main.ts` reads `<html lang>` and passes it on.
- The browser runs about 9 KB (gzipped) of TypeScript, in `src/ui/`: the booking form and its Add buttons, tray and counter (`booking.ts`), the photo viewer (`lightbox.ts`), the live open status and today’s row (`open-status.ts`), the menu panel and the copy buttons.
- Fonts are self-hosted through Fontsource: Bodoni Moda for the name and headings, Jost for everything else.
- Photos are theirs, cropped and sized by `scripts/photos.ts` into `public/images` (see “Photos”).

## Design

**The salon is the brand**: the black sign with the name in a high-contrast serif and a line drawing of a hand holding a polish brush; pink walls; bubblegum-pink wrist cushions on every station; the pale pink fur they shoot sets on; white stations. Checked against the 40 rules in `../CLAUDE.md`.

- **Color:** white pages; pink bands where you’d see the walls (first screen, booking); black where you’d see the sign (the thin top bar, the photos, the footer); one accent, a deep rose (#c2366c, 5.2:1 with white text), only for booking and today’s status. No cream anywhere.
- **Type:** Bodoni Moda for the name and headings, close to the serif on their sign and card. Its display cut is so fine that “4.4” read as “4.I”, so headings use its sturdier small-text optical size at every size. Jost for text, with spaced capitals for nav and buttons, and tabular figures for every time and phone number.
- **Their photos do the work:** a three-photo mosaic beside the first screen, twelve sets on black, and the business card, the SPA letters and the polish wall on the story page.
- **Grouped with spacing and hairlines, not cards.** The only boxed things are the booking form and the small tray that shows what you’ve added. No eyebrows, numbered sections, colored left borders, “·” separators, arrows on buttons, status dots, badges, glows or scroll animations. 4px corners on buttons, fields and tiles; nothing pill-shaped.
- **Header:** the four links fit beside the language button and **Book an appointment** from 1280px up, in Spanish too. Narrower than that they move into the menu panel, and the language button stays in the header at every size.
- **Feedback where it helps:** Add turns rose with a check; new services settle into the list; how long it all takes and the counter on the Book button flash rose when they change; “Copied” on the copy buttons; photos fade in once they’ve loaded; “Loading the next two weeks…” and “Loading map…” hold the space.
- **The name is set in type** (“Lulu’s” over “Nails & Spa”) until we have their logo file, and the favicon is a stand-in “L” in rose.

## Commands

```bash
npm install
```

```bash
npm run dev       # http://localhost:5180 (and /story, /es, /es/story)
```

```bash
npm run build     # type-checks, then builds all four pages to dist/
```

```bash
npm run preview   # serves dist/
```

```bash
npm run photos    # re-crops the photos from images-raw/ into public/images (macOS)
```

Vite is pinned to v6 because this machine runs Node 22.9; Vite 7+ needs Node 20.19+ or 22.12+. The dev server restarts on its own when anything in `src/data`, `src/sections` or `src/lib` changes.

## Updating content

| What | Where |
| --- | --- |
| Name, phones, WhatsApp, address, social links, domain, Google rating | `src/data/site.ts` |
| Opening hours | `src/data/hours.ts` |
| Services in English and Spanish, how long each takes, the weekday special | `src/data/menu.ts` |
| Reviews, with our Spanish translations | `src/data/reviews.ts` |
| Photos (and which ones are in “Our work”), described in both languages | `src/data/photos.ts`, crops in `scripts/photos.ts` |
| The story, in both languages | `src/sections/story-page.ts` |
| Other page copy (both languages, at the top of each file) and layout | `src/sections/*.ts` |
| What the booking form writes as it changes | `src/ui/booking.ts`; the message to the salon in `src/lib/booking.ts` |
| Colors and fonts | `@theme` in `src/styles.css` |

**Services.** Every service on the site, in the booking form and in the WhatsApp message comes from `src/data/menu.ts`, with its name (and note, if it has one) in English and Spanish, so each one changes in one place. The minutes decide the last start time the form offers. There are no prices on the site.

**Photos.** Save the original in `images-raw/` (not pushed), add a line to `scripts/photos.ts` with the crop box (left, top, width, height in pixels) and the widths, run `npm run photos`, then add the photo to `src/data/photos.ts` with the same ratio and widths, and a description. The script stops if a crop doesn’t come out the size it asked for (`sips` quietly skips a crop that touches the right and bottom edges at once; move the box in a pixel).

**Link preview.** `public/og-image.jpg` is their red French set, cropped to 1200 × 630 with `sips`. `public/favicon.svg` and `public/apple-touch-icon.png` are the stand-in “L”.

## Deploying

Vercel picks up `vercel.json` (build command, output folder, clean URLs so `/story` serves `story.html`, `/es` serves `es.html` and `/es/story` serves `es/story.html`, an address typed with a slash at the end (`/es/`) redirecting to the one without, caching and security headers). Push a branch to get a preview deployment, then merge to `main` to go live.

## Before launch

- [ ] **Services and times.** The list comes from her Google listing, social posts and reviews, and the minutes are our estimates. Confirm both in `src/data/menu.ts`, the three manicure-and-pedicure packages (she says she offers “advantageous packages”), and whether the **Monday-to-Thursday specials** from a 2024 Yelp review still run, or set `weekdaySpecial` to `null`.
- [ ] **Spanish.** Have Lulu (or another native speaker) read `/es` and `/es/story`, the service names especially. Ask whether she’d rather keep the reviews in English on the Spanish pages.
- [ ] **Booking.** Confirm requests should go to (516) 680-3902 on WhatsApp (it’s on the sign, and Facebook lists it as WhatsApp), that texts to it reach her, and that she’s happy to reply to confirm. Ask whether she takes walk-ins; if so, we can say so.
- [ ] **Name.** The sign says “Lulu Nails & Spa”, the card “Lulus Nails & Spa”, Google “Lulus Nail & Spa”, and she writes “Lulu’s Nails & Spa”. We use the last; ask which she prefers.
- [ ] **Our story.** Lulu approves every word, or it comes out. Check she’s happy mentioning Tiara Nail & Spa, that “women-owned, Latina-owned” is how she’d put it (Google lists the salon as women-owned and Latino-owned), and that **Nicole** is OK being named (here and in two review quotes). Ask for two or three lines in her own words, and whether she’d like her full name or a photo on the page. Her personal Instagram is linked from the salon’s Facebook; we haven’t used it.
- [ ] **Hours.** From Google: Mon–Fri 9:30 AM – 7 PM, Sat 9 AM – 6:30 PM, Sun closed. Yelp says Sunday 10 AM – 5 PM. Confirm, confirm that **Sundays are still private bookings for groups** (a Nov 2023 Google post), and ask about Christmas Eve, Christmas Day, New Year’s Eve and New Year’s Day.
- [ ] **Visit notes.** Street parking, “cards or cash”, and the six-minute walk from the M are ours to confirm. Google lists a wheelchair-accessible parking lot; if the entrance is accessible too, add an Access line.
- [ ] **Reviews.** Get her OK on the four picks (Erica W. and Otilia on Google; Francesca C. and Celly L. on Yelp).
- [ ] **Photos.** All are hers (her Google posts, Instagram, Facebook, and Yelp photos with her TikTok watermark or business card), but they’re re-compressed by the apps: ask for the originals, a photo of the storefront and one of the room. Check she’s happy with each, and that clients don’t mind their hands being shown.
- [ ] **Logo.** The name is a stand-in set in Bodoni. Their logo (the hand holding a polish brush, on the sign and the card) needs the original file; it would replace the wordmark and the “L” favicon.
- [x] **Domain.** `www.lulusnailsandspa.com` is the main address, and Vercel redirects the bare `lulusnailsandspa.com` to it. `site.url`, `public/robots.txt` and `public/sitemap.xml` all use the www address; change them together. Still to check: that the domain is registered in the salon’s name.
- [ ] **Google Business Profile.** No website listed. Add the site, set the appointment link to `/#book`, and add the services.
- [ ] **Social bios.** Instagram has no link in its bio; add the site to Instagram, TikTok and Facebook.
- [ ] **MapQuest and OpenStreetMap** still call the shop **Tiara Nail & Spa**, with Tiara’s hours and old reviews. Claim the MapQuest listing and correct OpenStreetMap; fix Yelp’s Sunday hours.
- [ ] Optional: turn on Vercel Web Analytics.

## Photo sources

All photos are Lulu’s Nails & Spa’s own, posted to their Google listing, Instagram (@lulus.nails.spa), Facebook (lulus Nails & spa) and, for photos carrying their TikTok watermark or business card, Yelp. Each photo’s source is listed in `src/data/photos.ts`.

## License

Copyright (c) 2026 GradientV LLC. All rights reserved. See [LICENSE](LICENSE).
