# Audit of the current site: mandsautomechanic.com

Checked 19 December 2026. Scope: the 35 English pages listed in the site's own sitemap, read from the public HTML (no access to the site's analytics, Search Console or source code).

## Short version

The technical SEO basics are in good shape, so "it isn't indexing properly" is **not** something we can say about this site. The real gaps are elsewhere: thin, repetitive content, almost no proof that real customers trust the business, a slow path to booking, and no visible way to measure any of it. Those are the points to lead with.

## What the site already does well

Worth acknowledging, because the owner will check:

- All 35 English pages return 200, each with one H1, a unique title, a unique description and a correct canonical tag.
- `robots.txt` allows crawling and points to an XML sitemap with 70 URLs (English and Spanish) and `hreflang` pairs.
- `http://` and `www.` both redirect to `https://mandsautomechanic.com/en`.
- Structured data: an `AutoRepair` entry with address, coordinates, 24/7 hours, areas served and a service catalog.
- Security headers are set (HSTS, CSP, X-Frame-Options, nosniff).
- Separate pages exist for every service (17) and area (7), plus a full Spanish version.

## Issues found

Ordered by how much they are likely to cost in calls and bookings.

### 1. No customer proof on the page

- The home page has a "What our customers say" heading with two buttons and **no reviews, rating or count**. The business has a 5.0 rating from 13 Google reviews that visitors never see.
- No photos of the mechanic, the van or real jobs. The whole site has **2 photos**, both stock, on 35 pages.
- No "why choose us" section, no years-in-business proof beyond one line, no badges.

### 2. Booking takes too many steps

- There is **no form on the home page**. "Book a mobile mechanic" opens a separate page with a 3-step form (vehicle, then location, then time).
- Someone with a dead car has to read past a warranty table to find the next action. The phone number is the only fast path.
- The emergency band near the bottom of the home page has no phone number in it, only a link to another page.

### 3. Thin pages

- **25 of the 35 English pages have under 250 words** of body text. The 17 service pages run 193 to 227 words each; Warranty has 69, Contact 107, About 132, Mobile Mechanic 148.
- The 7 area pages are about 300 to 370 words and **roughly 64% identical** to each other (measured Plano against Frisco): the same warranty, fee, service list and three of five FAQ answers repeat on each. Search engines tend to treat pages like these as near-duplicates.
- No page explains a repair in any depth (symptoms, what the check involves, what affects the price), which is the content that earns local search traffic.

### 4. Nothing visible to measure results

- No analytics or tag manager code was found in the page source (no Google Analytics, Tag Manager, Vercel Analytics, Meta pixel or call tracking). If that is right, the owner cannot see how many visitors call or book, or where they come from. Worth confirming with him, since some tools load in ways that don't show in the HTML.
- No Google Search Console verification tag in the HTML either (it may be verified by DNS instead).

### 5. Smaller technical points

- **Titles too long:** 18 of 35 titles are over 60 characters and will be cut off in search results. 5 descriptions are over 160 characters (all on area pages, up to 211) and 3 are under 70.
- **Images have empty alt text:** every image on the site (the two photos and the logo) has `alt=""`, so none of them can rank in image search or describe the business to screen-reader users.
- **`/favicon.ico` returns 404.** The site declares an SVG icon, which modern browsers use, but some crawlers and older browsers ask for `/favicon.ico` and get nothing.
- **Structured data is missing links:** `sameAs` holds one Google Maps short link; there are no social profiles. (Review stars can't be added by the business itself; Google ignores self-declared ratings for local businesses.)
- **Home page heading order:** the page's only H1 is a small label above the real headline; the large "Car won't start? We come to you." line is not a heading at all.

## Not checked

- **Page speed scores.** Google PageSpeed's public quota was exhausted when this was run. Run https://pagespeed.web.dev on the home page before quoting numbers. Raw server response was fast (about 0.3 to 0.7 seconds per page).
- **Whether Google has actually indexed the pages.** That needs the owner's Search Console; nothing on the site blocks indexing.
- **The booking and emergency forms' back end** (where submissions go, whether confirmations are sent).
- **Our own "free website scanner"** was not run; its address isn't in the project notes.

## How the redesign answers these

| Gap on the current site | In the redesign |
|---|---|
| No rating or reviews shown | Google rating in the header and a rating card with links to read and leave reviews |
| No form on the home page | A booking card in the header, and the full form straight after "How it works" |
| Emergency band has no number | Red emergency strip under the header with the number, plus an Emergency link in the menu |
| 2 photos, no motion | Header video, one consistent photo treatment, illustrated sections |
| No "why us" | "Why drivers choose M&S" with three trust badges and a side-by-side comparison |
| Areas are a row of links | A road map of the 30-mile radius, a city checker, and a page for each listed city |
| Services spread over 17 thin pages | All 17 visible in one section, each starting a booking |

Still open on our side before launch: real photos or video of the van, a form back end, analytics, and longer per-service content.
