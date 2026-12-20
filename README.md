# M And S Auto Mechanic — website redesign

A redesign of [mandsautomechanic.com](https://mandsautomechanic.com/), a 24/7 mobile mechanic serving Dallas–Fort Worth from Garland, TX.

Plain HTML, CSS and JavaScript — no build step, no dependencies.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 5173
```

Then visit http://localhost:5173. (In the Claude desktop app, the `site` entry in `.claude/launch.json` does the same.)

## Live preview (Vercel)

The site is deployed to Vercel, on the `teamzain` account, as the project `mands-auto-mechanic-website`. The preview is at https://mands-auto-mechanic-website.vercel.app and anyone with the link can open it.

- **Hidden from search:** this is a preview copy of a real business's site, so it must never compete with mandsautomechanic.com in search results. `vercel.json` sends an `X-Robots-Tag: noindex, nofollow` header, and `index.html` has a matching `<meta name="robots">` tag. Remove both only when this becomes the real site.
- **Left out of the upload:** `.vercelignore` skips `.claude/`, this README and the full-size photo originals in `assets/img/src/`.
- **The booking form sends nothing.** It says so on the page ("Design preview — this form doesn’t send anything yet."). Connect it to a real inbox or form service before launch.
- **Re-deploy after changes:** run `vercel deploy --prod` in this folder. The `.vercel/` folder links the folder to the project and is git-ignored.

## Structure

```
index.html          Page markup, inline SVG illustrations, SEO + schema.org data
css/styles.css      All styles
js/loader.js        Animated M&S loader shown while the page loads
js/main.js          Car diagram, services, service-area map + city checker, route lines,
                    step cards, pricing tabs, hero video, quick-answers chat, FAQ, booking form
tools/grade.py      The shared colour grade for photos and video (not deployed)
tools/build_areas.py  Builds the city pages from tools/areas.json (not deployed)
areas/              City pages (generated)
docs/               Audit of the current site (not deployed)
assets/video/       Hero background clip (two sizes) and its original
assets/favicon.svg  M&S mark
```

## Current design (20 December 2026 redesign)

**This section describes the site as it is now.** Everything under "Earlier rounds" further down is history: it explains where copy and decisions came from, but the layouts it describes were replaced.

The page was rebuilt from Sania's Loom review (19 December) with two layout references the client side picked: [zinca.webflow.io](https://zinca.webflow.io/) and [cargonic.webflow.io](https://cargonic.webflow.io/). The layouts are borrowed, not the content: all copy, prices and policies still come from the current site, and the accent stays M&S red.

- **Look:** a warm light-grey page with near-black and white rounded panels set in from the screen edge. Dark panels carry a small notch tab at the top. Each section opens with a pill tag (dot + label). Buttons are pills with a round arrow badge.
- **Type:** Chakra Petch for headings and figures, Inter Tight for text, Archivo only for the M&S logo.
- **Colours:** red `#d1202b`, ink `#0b0b0d`, page `#ecebe6`, amber `#ffb400` for stars only. Tokens are at the top of `css/styles.css`.
- **Route line (from Cargonic):** a red line that draws itself as you scroll and lights each pin it passes. In "Mobile car repair" the M&S van rides the line past Your driveway, Your workplace and The roadside, and each card turns from grey to colour as the van reaches it. The van is timed to the cards, not the line: it reaches the middle pin once a bit more than half of the cards' height is on screen (the `.58` in the route code). The footer has a second line from "Garland, our base" to "You". Code: "route lines" in `js/main.js`; markup: any block with `data-route`.
- **Page order:** header → emergency strip → makes → about and trust figures → services → "Point to where it hurts" → mobile repair → how it works → booking → why choose us and comparison → service area map and cities → pricing → fleet → reviews → FAQ → footer.

What each piece of the Loom feedback became:

| Feedback | On the page |
|---|---|
| Google rating at the top, like Prizm | White rating pill (5.0, 13 Google reviews) above the headline, linking to the listing, beside an "Open 24/7" pill |
| Booking faster | Booking card in the header (pick a need, city or ZIP, phone, "Continue booking" carries the answers into the full form). A red "Book a visit" button stays in the menu bar, and phones keep a Call now / Book bar |
| Blank space beside the booking form | The booking panel now has the heading, three reassurance points and the contact buttons on the left, with the form in a white card on the right |
| A "why us" section | "Why drivers choose M&S": five cards (photo card, two promises, the Google rating in red, a dark checklist), then the side-by-side comparison |
| "We repair all vehicle manufacturers" | Strip under the emergency band: two rows of tiles moving in opposite directions, each with the make's logo and name. The logos are in `assets/makes/` (from the MIT-licensed `@cardog-icons/core` set, v1.2.0); the marks themselves belong to their makers and are shown only to say which vehicles M&S works on. **Salah should confirm the list** (`MAKES` in `js/main.js`) |
| All cities in the 30-mile radius, with click-through | Service area panel: road map, city checker, a card per city page, and a chip for every other city on file |
| Emergency with animation and the number; also in the menu | Red strip directly under the header: moving hazard stripes, a ringing phone inside pulsing rings, the number in large type, "Send a priority request". The menu has a blinking "Emergency 24/7" link |
| Same sections as his site, nothing missing | Warranty and service details (pricing tabs), services, reviews, three-step request (our four steps), service area, emergency, final call to action. Left out on purpose: the "Online Mechanic" video service |
| English / Spanish toggle | The Español button (bottom right) |

Sections:

- **Header:** a floating pill bar. Dark glass over the header photo, white once you scroll. Below 1180px the links fold into a menu button.
- **Hero:** the looping clip inside a rounded panel, the three-line headline, call and book buttons, the booking card, the "At a glance" ticker and a "Scroll for more" notch.
- **About:** the heading lights up word by word as it scrolls into view, with the driveway photo beside it. Under it, the "Why drivers trust us" statement and four figures that count up (10+, 24/7, 24 mo, $120).
- **Services:** three large cards (Find the problem, Keep it running, Repair it right) holding all 17 services. On wide, tall screens each card slides up over the one before it. Every row starts a booking for that service. Photos are set in `SVC_IMG` in `js/main.js`.
- **How it works:** four cards; the active one turns black while a line fills underneath. Pointing at a card jumps to it.
- **Pricing:** three tabs (Diagnostic, Repair warranty, Oil change) that change by themselves every 5 seconds while the section is on screen (`DWELL` in `js/main.js`); a red line fills along the active tab. They wait while the pointer or keyboard focus is on the block, and don't move at all with reduced motion on. Without JavaScript all three panels show in a column.
- **Fleet:** six problem and fix cards in a dark panel, then the free first-vehicle check.
- **Reviews:** the Google rating card. Review text is still not copied onto the page (see "Reviews" under the December review round); add permitted reviews to `REVIEWS` in `js/main.js` and cards appear under the rating.
- **Footer:** a closing call to action with the second route line, link columns (including every city page), and a large moving M&S Auto Mechanic wordmark.
- **City pages:** rebuilt in the same design by `tools/build_areas.py`.

Motion runs only when `main.js` adds the `motion` class; with JavaScript off or reduced motion on, everything shows at once and the route lines are fully drawn. The word-by-word headings are put back into whole sentences before the Español button translates the page, because machine translation needs full sentences.

The previous design is in git history on `main` (commit 79fd39c). `css/styles.css` was rewritten from scratch for this round, so class names from earlier rounds (`vx-`, `svx-`, `tk-`, `hw-`, `tb-`) no longer exist.

## Earlier rounds (history)

### Loader

The page opens on a loader where the M&S logo is built in front of you: a white outline traces the badge, the red plate wipes in from the left, the letters M, & and S rise into place one after another, "Mobile mechanic" settles underneath and a shine passes over the badge. It stays at least 2.4 s and at most about 5 s, then wipes up (dark layer, then red) and the hero animates in.

- Timing lives at the top of `js/loader.js` (`MIN`, `MAX`); the look is in the `page loader` section of `css/styles.css`.
- Open `index.html?hold-loader` to keep the loader on screen while you style it.
- Safe fallbacks: without JavaScript it never shows; if the script fails it hides itself after 7 s; a timer clears it even when the tab is in the background; with reduced motion turned on the finished logo shows with no build-up.

Content that repeats (car systems, services, cities, FAQ) lives as arrays at the top of each section in `js/main.js` — edit the data there, not the HTML.

### Hero

The layout follows a Dribbble reference ("Real Estate Platform: Modern Property Experience" by Abdul Wahab Sarwar):
- a full-screen photo with the header floating over it in a glass pill menu (desktop only; it turns solid once you scroll)
- a centered uppercase headline
- pill buttons with a round icon
- a glass strip of key facts
- a small tilted paper card in the corner, showing the written warranty

**Hero photo now:** a white van seen from behind, driving down an open highway under a grey-blue sky, by Soroush Karimi on Pexels (photo 9704670, free to use under the Pexels license, original in `assets/img/src/pexels-9704670.jpg`). It was picked from a side-by-side of 13 options. The name sticker on the van's roof and its plate were blurred so no third-party name shows. It is cropped 16:9 for tablet and desktop (`hero-van-1400`, `hero-van-2400`) with the van in the lower third so the heading sits on the sky, and cropped tall around the van for phones (`hero-van-mobile`); the files carry `?v=2` because they replaced an earlier van photo (a parked van under a stormy sky, Andreas Ebner, photo 14578181, original still in `assets/img/src/`). The skyline files below (`hero-dallas-*`) are no longer used by the hero but are kept; the comparison background is still a blurred copy of the skyline.

Originally, the photo was "Bird's Eye View of City During Sunset" by Orlando Vera on Pexels (photo 822321), free to use under the Pexels license. The original is in `assets/img/src/`. It was edited with a script, not in Canva:
- cropped to 16:9
- toned down and warmed
- darkened at the top, behind the headline and at the bottom
- given a light vignette and film grain

The exports in `assets/img/` are 2400 px and 1400 px wide (WebP and JPEG), plus a portrait crop for phones. The drawn M&S van moved from the hero to the Fleet section, and was later dropped when Fleet became ticket cards.

### Sections restyled after the same reference

- **Site-wide:** lighter, sentence-case section headings; small uppercase eyebrows with a red four-point star; all buttons are pills.
- **Services:** the three groups are cards, each with a line illustration (scan tool, oil can, brake disc and wrench), a count of its services and a "Book this" button. All 17 services are still listed.
- **Pricing:** a centred heading, then three cream cards (Diagnostic, Repair warranty, Oil change). Each card has a small mono name, a skyline image, a big price, a short line, a checklist and a full-width button. The warranty card is marked "Included" and has the dark button. These cards now live inside the online mechanic section (see "Online mechanic + pricing" below).
- **Areas of work (new, right after the hero):** "Our main areas of work" on the left, with a staggered 3×2 grid of cards on the right: Diagnostics, Brakes and suspension, Oil and maintenance, Batteries and charging, Fleet services, Engine repair. The fine red ribbon art is drawn by `main.js`.
- **Why M&S (new, before Pricing):** three dark panels marked // 01 to // 03, each with a glowing red line illustration: Repairs where you’re parked, Diagnosis before parts, Written warranty.
- **Reviews (new, before booking):** a sliding row of review cards with arrows. Later replaced by the Viselio-style reviews below.
- **Booking:** a full-width roadside photo with a glass form panel on the right. The panel holds an uppercase heading, translucent fields and tap-to-pick service tags that fill a hidden `services` field. A white "Send request" button is at the bottom. Phone, email and the "stranded? call instead" note sit over the photo on the left.
- **Fleet:** a grid of cards with the drawn van and a red "10% off" card. Later replaced by the Viselio-style ticket cards below.
- **FAQ:** a dark band with a large "Frequently asked questions." heading on the left, which stays in view as you scroll. Questions are white rounded bars, and the answers sit indented below them. The first answer starts open.
- **Service area map:** dotted routes run from Garland to every city, then their dots keep flowing outward.
- **About:** a photo grid. A large photo and two small ones carry glass labels, a dark card holds a big "10+" (years of repair), and a light card holds three promises and the Google review buttons.
- **Footer:** see the Faronix section below.

About photos, all free to use under the Pexels license, with originals in `assets/img/src/`. They were cropped and toned to match the hero by the same kind of script:

- "Man in Black Crew Neck T Shirt Fixing a Car" by Sergey Meshkov (photo 8478234). This is the large photo.
- "Smart Phone on Black Bolts" by Erik Mclean (photo 16303695).
- "Person Fixing a Car" by Sergey Meshkov (photo 8478206).
- Booking background: "A Man Having Car Problems on the Roadside" by Pavel Khlystunov (photo 6140995).

Photo refresh: the man in overalls was on six sections and the skyline on all three pricing cards, so nine images were swapped for Pexels photos that match what each card says. All are free to use under the Pexels license. The 2400 px downloads are in `assets/img/src/pexels-<id>.jpg`. Each was only cropped and resized, saved as JPEG (quality 80) and WebP (76); the `?v=2` on those image links makes browsers fetch the new files.

| File | Where | Photo | Pexels photo |
|---|---|---|---|
| `price-1` | Pricing: Diagnostic | Hands holding a diagnostic tablet inside a car | 4116193, Jose Ricardo Barraza Morachis |
| `price-2` | Pricing: Repair warranty | Gloved hand on a brake disc | 30470930, agustin olmedo |
| `price-3` | Pricing: Oil change | Oil poured into an engine | 13065691, Daniel Andraski |
| `stage-2` | How it works, step 2 | A woman on the phone beside parked cars | 6216919, Thành Đỗ |
| `stage-4` (`?v=3`) | How it works, step 4 ("We come to you") | Gloved hands loosening a car's wheel nuts with a wrench, kneeling on a residential driveway; face out of frame. Replaced a close-up of a young man looking at the camera | 41253540 |
| `about-driveway` | About (the growing photo) | A mechanic in navy overalls leaning under the hood of a white car, outdoors. Mirrored so the heading that fades in at the top left sits on open ground, not on him. Served with `?v=3`. It replaced a worn blue car in a village (15742737, Dmitrii Eremin) | 8478222, Sergey Meshkov |
| `trust-engine` | Why drivers trust us | Hands tightening a bolt with a wrench | 27665740, christian buehner |
| `rv-mechanic` | Reviews, dark card | A mechanic working on a front wheel (face not the focus, so it doesn't pass for Salah) | 16682794, FBO Media |
| `faq-scan` | FAQ help box | A mechanic checking diagnostics on a laptop | 10490631, Fatih Erden |

Unchanged: the hero skyline and its blurred copy behind Why M&S and the comparison, the blurred services background, step 1 and the booking background (the roadside breakdown), step 3 (the phone app) and the services photo (now the only use of the man in overalls). Real photos of Salah, the van or real jobs would still beat any stock photo, above all in About and Reviews.

### Mobile repair and Salah's M3

A section added to make "we come to you" impossible to miss, and one line for a bit of personality.

- **Mobile car repair** (`#mobile`, right after the hero): "Wherever your car is, that's where we fix it." Below the heading is a road with three numbered pins: Your driveway, Your workplace, The roadside. An M&S van (drawn in SVG in brand red, with "MOBILE MECHANIC" on the side) drives in from the left when the road scrolls into view. It stops at each pin in turn, the wheels spinning while it moves, and the matching photo card turns from grey to colour. It plays once. With reduced motion turned on, the van is already parked at the last stop and all three cards are lit. On wide screens each pin sits above the middle of its card. On phones the pins show only their numbers, the van is smaller and the cards stack as a photo on the left with the text on the right. Under the cards: "Bigger job? For complex repairs, we offer garage options." and a "Check your address" button to the service-area checker. The copy only uses facts already on the site.
- **Salah's M3, a small nod:** under the About intro sits a pill: a red star and "Salah's favorite car? The BMW M3." A full dark "Meet your mechanic" section with a large stock M3 photo was tried here first and dropped: it felt like too much, and a stock M3 labelled "Salah's favorite" could pass for his own car. The line makes no claim about BMW training or certification. Add one only if it's true.
- **Elsewhere:** the "At a glance" ticker now starts with **Mobile** / "We come to your home, work or roadside". That word is left translatable for the Español button; the other figures in the ticker are not, so `js/main.js` marks only `.mq strong:not(.tr)`. The main nav and the phone menu both start with "Mobile repair". Between 1061 and 1280px the nav links are a touch tighter, and up to 1180px the "Book a visit" text link hides (the call button stays), so the longer nav stays on one line.

| File | Where | Photo | Pexels photo |
|---|---|---|---|
| `mob-home` | Mobile repair: Your driveway | A house with two cars in the driveway and a basketball hoop. Both plates blurred | 13965994, Yura Forrat |
| `mob-work` | Mobile repair: Your workplace | An office building with palm trees and a parking lot. The company name and building number on the front were painted out | 7770791, Larkin Hammond |
| `mob-road` (`?v=2`) | Mobile repair: The roadside | Hands holding jumper cable clamps over an open car hood, on grass. The engine badge was blurred. (The first pick, 6140995, was already step 1 and the booking background) | 5572275 |

Their full-size originals are in `assets/img/src/` as `pexels-<id>.jpg`. Photographer names for 5572275 and 41253540 weren't recorded: Pexels was showing a bot check when they were picked, and Pexels doesn't require credit.

### December 2026 review round

Changes made from the design review on the Asana task (Sania's comment of 17 December 2026). Where a later section of this README describes something differently, this section is the current state.

- **Page order:** hero → emergency strip → "Point to where it hurts" → mobile repair → service-area map → all 17 services → why M&S + comparison → how it works → pricing → fleet → about → trust → reviews → booking → FAQ.
- **Hero** (`.hero.photo.vid`): a muted, looping background clip with a left-aligned headline in capitals, "Your vehicle. Your location. Our expertise.", a short line, and two buttons (call, book). The "At a glance" ticker stays along the bottom. A **Pause video** button sits top right. Visitors who ask for reduced motion or data saving get the still frame only, and the clip stops while it's off screen.
  - **The clip is a stand-in.** It is Pexels video 9518892 (a mechanic showing a customer an open engine bay outdoors, no faces, no branding), free under the Pexels license. The original is in `assets/video/src/`. To use real footage of the M&S van, replace `assets/video/hero-mechanic-1600.mp4` and `hero-mechanic-960.mp4` (and the poster images `assets/img/hero-video-poster*.jpg/.webp`) with files of the same names. Keep them silent, about 10 seconds, and under about 2 MB.
- **Emergency strip** (`.sos-band`): red band under the hero with the current site's line "Car trouble doesn't wait. Neither do we.", a call button, a "Send a priority request" button (pre-fills the booking form with "Urgent"), the 911 safety note and "Online requests don't guarantee immediate dispatch."
- **Mobile repair cards:** the three photos were replaced by three line drawings in one style (house and car, office and car, roadside with the hood up), so the row no longer mixes colour casts. The pin on each drawing drops in when the van reaches that stop.
- **Service-area map** (`#area`, now right after the mobile section): a simplified road map drawn in `js/main.js` from real coordinates: the main highways (I-30, I-635, I-20, I-35E, I-45, US-75, 190, 121, US-80), the lakes, the 30-mile radius and the cities. The city checker now also rings the city it found on the map. The roads and lakes are approximate and the caption says so. To move or add a road, edit `ROADS` or `LAKES` (lists of latitude/longitude points).
- **Services:** the "Our main areas of work" cards and the auto-scrolling list were merged into one section (`#services`, `.svx`): three columns (Find the problem, Keep it running, Repair it right) with all 17 services visible at once. Each row starts a booking for that service.
- **Why M&S:** the section now has a heading ("Three promises on every job.") and three trust badges (seals with a slowly turning ring of text) in place of the abstract drawings, plus a row of four facts (24/7, 10 yrs, EN · ES, $120 diagnostic).
- **How it works:** the photos are gone. Four numbered dials fill like timers one after another, and the line between them fills as each step completes. Each step has a short time cue. The cues only restate what the site already says (for example "Same day when available"); no arrival times are promised.
- **Pricing:** card titles are large; the figures ($120, 24 mo, Synthetic) are smaller.
- **Fleet:** an X draws in beside every "Problem" label and a check beside every "How we solve".
- **Reviews:** a Google rating card (5.0 from 13 reviews, all five stars, as of December 2026) with a button to the Google listing. **Review text is not copied onto the page**: Google's terms don't allow it and the words belong to the reviewers. To show review text, get each reviewer's permission and add it to `REVIEWS` in `js/main.js` (the scrolling rows then appear), or use Google's Places API. Update the count in `index.html` (`.rv-google`) when it changes.
- **Quick answers chat** (bottom right, above the Español button): a scripted helper with no server and no AI. It matches keywords to facts already on the page (prices, hours, warranty, services, fleet, Spanish), checks a typed city with the same list as the map, and always offers the phone number. The header says it is automated. Answers live in `BOT` in `js/main.js`.
- **One colour grade for every photo:** all remaining photos and the hero clip were run through `tools/grade.py` (white balance pulled toward neutral, a shared warm tone, lower saturation, a soft contrast curve) so none reads cooler or warmer than the rest. Run any new photo through it before adding it:
  `python tools/grade.py image <in> <out.jpg> <out.webp>`. Pre-grade copies were kept outside the project during the work; the ungraded originals are still in `assets/img/src/`.
- **Removed files:** the photos for the old hero, the mobile cards, the step cards and the old services section are no longer in `assets/img/` (their originals are still in `assets/img/src/`).

### 19 December 2026 review round (Loom)

Changes made from Sania's Loom review. This section and the one above it describe the current state.

- **Page order now:** hero → emergency strip → "Point to where it hurts" → mobile repair → service area (map, then cities) → all 17 services → makes strip → how it works → booking → why choose us + comparison → pricing → fleet → about → trust → reviews → FAQ.
- **Hero:** a Google rating pill (5.0, 13 Google reviews, links to the listing) sits above the headline, three trust points sit under the buttons, and a **booking card** sits on the right: pick what you need, enter a city or ZIP and a phone number, and "Continue booking" carries those answers into the full form further down. The caption and Pause video button moved under the card.
- **Booking section** moved up to follow "How it works". The heading, intro and three reassurance points now sit on the left over the photo, with the contact details at the bottom of that column, so the left side is no longer empty.
- **Emergency:** the strip has the anchor `#emergency`, a blinking live dot, a ringing phone icon and larger buttons. The menu has a red **Emergency** link (desktop and phone menus).
- **Cities** (under the map): a card for each listed city (Garland, Richardson, Plano, Dallas, Carrollton, Frisco) and Dallas–Fort Worth, each opening its own page, then a chip for every other city on file within 30 miles; a chip runs the address checker and rings the city on the map.
- **City pages** (`areas/*.html`): seven pages built by `tools/build_areas.py` from `tools/areas.json`. The wording (intro, "Before your visit", services, FAQ) comes from the matching area pages on the current site; mentions of the video service were left out. They share `css/styles.css`, have a simple header and no chat or Español button. Their booking links open the home page form with the city (and service) filled in, using `?city=…&svc=…`. To change one, edit `areas.json` and run `python tools/build_areas.py`; don't edit the generated files.
- **Makes strip** (after services): "U.S., Asian and European makes" with two moving rows of make names as plain text. No manufacturer logos are used. **The list of names is ours, written to illustrate the site's claim; Salah should confirm it** (edit `MAKES` in `js/main.js`).
- **Why choose us:** the section is now titled "Why drivers choose M&S." and the facts row shows the Google rating.
- **Reviews:** a second button, "Review us on Google", using the same Google link the current site uses.
- **Audit of the current site:** `docs/current-site-audit.md` (not deployed).
- **Left out on purpose:** the current site's "Online Mechanic" video service. It was taken out of this redesign in an earlier round; say so if it should come back.

### Sections after the Xeon template (xeon-webflow-template.webflow.io)

The layouts are borrowed, not the content. Everything is in M&S red and uses only facts already on the current site. Small grey boxes in uppercase monospace (`.mono-tag`) label the new sections, like the template's labels.

- **Before and after:** a pinned two-card comparison after the hero. This was later removed, as was the "What's going on with your car?" quick request bar (problem chips, ZIP box and "Request a mechanic").
- **Side-by-side comparison (new, before Pricing):** a real `<table>` over a blurred, darkened copy of the hero skyline (`assets/img/cmp-bg.*`). The M&S column is a red strip that runs above and below the glass rows. The other columns are "Repair shop" and "Dealership", worded "Rarely" or "Varies" wherever they really do vary. A note under the heading says to check with your own shop, so the table doesn't make hard claims about competitors. Why M&S and the comparison now share this background: both sit in one `.why-cmp` wrapper whose blurred skyline runs behind the Why panels and straight into the table, with no line between the two sections.
- **How it works:** a dark timeline band with an isometric stack. This was later replaced by the Viselio-style step cards.
- **Footer:** two cards. This was later replaced by the Faronix-style footer.

### Site-wide look after Faronix (faronix.webflow.io)

This pass sits at the end of `css/styles.css`, under "Faronix-style pass", so it overrides the earlier styles.

- **Type:** sentence-case headings. The serif (IBM Plex Serif) was later swapped for Parkinsans; see the Viselio section.
- **Colour:** in the light theme the page is a warm off-white (`#f7f5f2`) with near-black text, and M&S red is kept for calls to action. The dark theme is unchanged.
- **Buttons:** 12px corners instead of full pills. The round icons inside became rounded squares.
- **Navbar:** the black info bar along the top is gone (it had the live clock and "Se habla español"; the Español button covers Spanish now). The header shows the logo, then plain text links with an underline that slides in on hover, then a "Book a visit" text link and a dark rounded call button with a red phone icon. It sits transparently over the hero photo and gets a background once you scroll. Below 1060px the links fold into a menu button that opens a full-width panel of serif links with Call and Book buttons. The old row of scrolling section links on phones is gone.
- **Navbar on phones and tablets (up to 1060px):** the call and menu buttons sit at the right edge of the bar. They used to stop partway across, leaving a gap, because the push-right rule was on the call button after it moved inside `.hdr-end`; the push now sits on `.hdr-end`. The open menu runs edge to edge and fills the screen under the bar. While it is open the page behind it doesn't scroll, and the bottom "Call now / Book" bar and the Español button are hidden. Tapping a link or pressing Esc closes it as before.
- **Hero:** now just the heading "The repair shop that / drives to you.", centred over the photo of a van on the highway with a soft centred shade (the `//` label was removed here too, so the hero is the one section without it). The heading rides a little above centre (more so on phones) so it clears the van's roof. On desktop and tablet the heading is always two lines (a `<br class="h-br">` breaks it after "that", and the size scales up to 124 px on wide screens); on phones it wraps to three. The description, the Call and Book buttons, the "Call for the earliest availability" note and the tilted "Written warranty · 24 months" card were removed: the header keeps the phone number and Book a visit, and phones keep the Call now / Book bar. The "At a glance" ticker still sits right on the fold.
- **Footer:** the red "Stuck right now?" band became a photo call card for a while and was later removed. The footer now has three parts: the logo with a line and a "Book a visit" button, contact details (call, email, based in) and quick links. A thin bar at the bottom holds the copyright, "English & Español" and "Back to top".

### Sections after Viselio (viselio.webflow.io)

These rules sit at the very end of `css/styles.css`, under "Viselio-style sections". Every section now opens with the same label, `// Label` with red slashes (`.vx-tag`): the hero ("24/7 mobile mechanic · Dallas–Fort Worth", in white), areas of work ("What we fix", new), the car diagram, services, the comparison, pricing, how it works, service area, fleet, about, trust, reviews, booking and FAQ. It replaced the older starred uppercase labels, the grey monospace boxes and the plain booking label. A `.band .vx-tag` rule keeps its size, colour and spacing the same even where a section styles its own paragraphs.

- **Font:** the whole site now uses **Parkinsans** (Google Fonts): body at 400, headings and big figures at 600 with tight letter-spacing. Only the logo, the loader and the van's logo keep Archivo (`--brand`), so the M&S mark looks the same.
- **Services:** a dark band over a blurred photo (`svc-bg`). Centred heading, then a column of glass cards that scrolls upward by itself next to a large photo (`svc-photo`). Each card has its group's icon, group name, service name, description and a "Book this" link that fills in the booking form. The list holds all 17 services twice so it can loop with no jump. The copy is hidden from screen readers and can't be tabbed to. The list pauses on hover or focus, runs only while on screen, and becomes a plain scrollable box when reduced motion is on.
- **How it works:** a two-line heading on the left, a short note on the right and a thin divider. Below are four photo cards side by side, "Step 01." to "Step 04." (the three booking steps plus "We come to you"). There is no pinning or sideways scrolling: two cards per row on tablets, one on phones. This section and its cards run wider than the standard 1240 px page width (up to 1680 px). Photos: `stage-1` … `stage-4`.
- **About:** a centred `// About M&S` label, heading and paragraph, then a photo under them that grows to nearly fill the screen as you scroll (the section pins while it grows), then a "Book a visit" button. When the photo is nearly full size, the heading fades in again at its top left in white, over a soft shade. To use a clip instead of the photo, put an MP4 in `assets/video/` and set `data-video="assets/video/your-clip.mp4"` on `.vx-media` in `index.html`. It plays muted and looped and gets a pause button. Phones and reduced motion get the photo at a normal size with no pinning. This replaces the old bento grid.
- **Why drivers trust us (new, after About):** a big statement, then a photo (`trust-engine`) next to four numbered cards [01]–[04]: 10+ years of hands-on repair, 24/7, 24 mo written parts warranty, and the $120 honest diagnosis. The numbers count up.
- **FAQ:** now light. On the left are the heading, a short line and a dark "Still not sure what's wrong?" card with a photo (`faq-scan`) and a white call button. On the right, the questions sit between thin dividers with round outlined + buttons that turn into a red ×.
- **Fleet (replaces the old Fleet section, still at `#fleet`):** after Viselio's "The problem we solve". There's a centred `// Fleet services` label, the heading "Fleet downtime isn't bad luck. It comes down to six things we fix." and the fleet intro. Below are six ticket-shaped cards. Each has a round notch on both sides, level with a dashed line, a problem number, a short tag, the problem, and "How we solve" with the fix. The six fixes are the fleet benefits from the current site: at your yard, after hours and weekends, one monthly invoice, a record per vehicle, priority response and 10% off. On wide screens the cards start as a tilted pile and deal themselves out into a 3×2 grid once they come into view. Phones get a plain column. A white card underneath keeps the vehicle types, the free first-vehicle check and the "Request fleet service" and "Call for fleet pricing" buttons. The drawn van is gone from this section.
- **Reviews (`#reviews`):** after Viselio's "Behind the work". The section runs nearly edge to edge (up to 1840 px), and on wide screens the heading always sits on two lines: its size follows the width of its column. The `// Reviews` heading sits on the left, with a line and a "Read our Google reviews" pill on the right. Below, a dark photo card ("Open 24/7", M and S Auto Mechanic, a big **10** years of hands-on repair, photo `rv-mechanic`) sits beside two rows of review cards that drift in opposite directions. Each card shows who wrote it, the quote, the date, an "n of 5" pill and the stars as five short bars. They are still clearly marked "Review slot" placeholders until real Google reviews go into `REVIEWS` in `js/main.js`, which uses the same fields as before; a `video` link shows as "Watch the video".

### Motion

Subtle scroll animations, modeled on sites known for restrained motion: Linear-style short fade-ups, Mazda USA-style gentle fades with nothing abrupt, and card lifts on hover.

- **Every section:** headings, cards and list items fade up 24 px as they scroll into view, with a small stagger between items. Each plays once.
- **Header:** gains a soft shadow once you scroll.
- **Car diagram:** the car draws itself, then the hotspots, lines and labels come in, then the info card. The selected hotspot pulses.
- **Services:** the glass cards drift slowly upward in a loop (paused on hover).
- **Pricing:** the heading and cards rise in, $120 and 24 mo count up, and the images zoom slightly on hover.
- **Pricing (`#pricing`, after how it works):** a dark section with a `// Pricing and warranty` label, the heading "Clear prices. Written warranty." with the $120 note on the right, then the Diagnostic, Repair warranty and Oil change cards in a row (dark palette, red button on the warranty card). It briefly shared the online mechanic section; that section's video-call block ("Outside Dallas? Video-call a real mechanic." with the $29 / $49 / $89 cards) was then removed. So were the "Video call" menu item and the footer "Online mechanic" link. The last two video-call mentions are gone too: the services help box now says "Describe what you’re noticing by phone, or book a diagnostic and we’ll find the cause." (the link opens the booking form with "Diagnostic — " filled in), and the service-area checker tells people outside the area to "Call us and we’ll talk it through" (a tel: link). The areas-of-work card "Online mechanic (From $29)" became "Engine repair" (wording from the services list), and the comparison row "Video call with a mechanic" was dropped, so those no longer mention video calls.
- **Areas of work:** the cards rise in one by one. The ribbon texture sways continuously (redrawn about 30 times a second, only while the cards are on screen) and zooms slightly on hover.
- **Hero ticker:** an "At a glance" label on the left, then the quick facts (24/7, 10 yrs, 24 mo, EN · ES, $120, 30 mi) gliding along the bottom of the hero photo with wide spacing and faded edges, like the "As featured in" logo strip on the reference site. It only runs while it is on screen and pauses on hover. On desktop the hero fills the first screen, so the ticker sits right on the fold.
- **Why M&S:** the bars build up, the shield ring turns slowly and the stripes flicker.
- **Reviews:** the two rows of cards drift sideways in opposite directions (paused on hover or focus, and only while on screen).
- **Booking:** the photo settles in from a slight zoom and the glass panel rises.
- **How it works:** the four cards rise in one after another.
- **About:** the photo grows from a card under the heading to nearly full screen, zooming out slightly as it grows. The heading then fades in at its top left.

- **Service area map:** the 10, 20 and 30-mile rings spread out from Garland, dotted routes reach out to each city, cities appear nearest first, and Garland pulses.
- **Fleet:** the six ticket cards wait as a tilted pile under the heading. Once the cards are mostly in view, they deal themselves out into a 3×2 grid, top card first (about 1.7 seconds, once). Scrolling doesn't drive it and the page doesn't pin.
- **About:** the photo cards rise in and the big "10" counts up.
- **Footer:** the big wordmark rises up into view.
- **FAQ:** answers slide open in browsers that support it; others just open.
- **Emergency band:** the phone icon rings briefly every few seconds.
- **Hover:** cards lift slightly and arrow icons nudge right.

All of this is in the "scroll motion" parts of `js/main.js` and `css/styles.css`. It only runs when `main.js` adds the `motion` class to the page. With JavaScript off, or with reduced motion turned on in the device settings, everything shows straight away with no animation.

The CSS and JS links in `index.html` carry a `?v=` number. Bump it after changing those files so browsers fetch the new copies.

### Spanish translation

A round "Español" button sits at the bottom right, just above the Call/Book bar on phones. One click translates the whole page into Spanish in place, and clicking "English" switches it back. The choice is remembered on the next visit.

- **How it works:** it uses Google's free website translator (`translate.google.com/translate_a/element.js`), which needs no API key. The script only loads when someone clicks the button, so no page text goes to Google until then. Google's own toolbar and hover pop-ups are hidden with CSS so the design stays intact.
- **What isn't translated:** the logo, the live clock, the email address and the ticker figures are marked `translate="no"`.
- **Quality:** this is machine translation. For the pages that matter most, a proper hand-written Spanish version will read better. The old "Se habla español →" link to the existing `/es` site went with the top bar.
- **Reliability:** it depends on Google keeping this free widget online. If the script can't load, the button shows a short message instead.

## Design

- See "Current design" near the top for the typefaces, colours and page order.
- On phones, Call / Book buttons stay pinned to the bottom of the screen.

All copy, prices and policies come from the current site. Nothing is invented. There are no testimonials: the review cards are empty slots until real Google reviews are pasted into `REVIEWS` in `js/main.js`, and the review buttons link to Google.

## Still to do

- [ ] **Booking form backend** — the form only shows a confirmation; it does not send. Connect it to email or a form service (Formspree, Netlify Forms, etc.).
- [ ] **Spanish version** — the Español button uses machine translation; a hand-written Spanish page would read better (the current site has one at `/es`).
- [ ] **Real photos** — of the mechanic and van, to sit alongside or replace the illustration.
- [ ] **Inner pages** — individual service pages, warranty, privacy policy and terms.
- [ ] **City pages** — they have no Español button or chat yet, and need unique, longer text before launch (the current site's are about 64% alike).
- [ ] **Makes list** — confirm the make names with Salah.
- [ ] **Hero video** — the clip is stock. Film the M&S van and Salah working in a driveway (10 seconds, landscape) so the header shows the real branding, then swap the files as described above.
- [ ] **Google reviews** — the rating card links to the listing. Review text needs each reviewer's permission or the Places API. Keep the review count current.
- [ ] **Chat** — the helper is scripted. A live chat or AI assistant would need a service and someone to answer.
- [ ] **Self-host the fonts** (Chakra Petch, Inter Tight and Archivo) — for speed and to work offline.
- [ ] **Salah's M3** — if Salah has his own M3 (or a photo of one he worked on), it could sit beside the "Salah's favorite car" line in About. A real car would work there where a stock one didn't.
- [ ] **Real photos** — the stock photos were refreshed so no photo now shows up more than twice (see the photo table), but real photos of Salah, the van or real jobs (or the van video for the About section) would beat them.
- [ ] **Service-area checker** — distances are straight-line estimates from Garland 75040; the page tells visitors their address is confirmed at booking.
