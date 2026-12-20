"""Build the city pages in areas/ from tools/areas.json.

The wording in areas.json was taken from the area pages of the current site (mandsautomechanic.com/en/areas/...),
so nothing here is invented. Mentions of the video service were left out. Run from the project folder:

    python tools/build_areas.py

Not deployed (the tools folder is in .vercelignore); only its output in areas/ is.
"""
import json, math, html, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = '84'  # keep in step with the ?v= on index.html
BASE = (32.9126, -96.6389)  # Garland, the same point js/main.js measures from
CITIES = {  # slug: (name, lat, lon)
    'dallas': ('Dallas', 32.7767, -96.7970), 'garland': ('Garland', 32.9126, -96.6389), 'plano': ('Plano', 33.0198, -96.6989),
    'richardson': ('Richardson', 32.9483, -96.7299), 'frisco': ('Frisco', 33.1507, -96.8236), 'carrollton': ('Carrollton', 32.9756, -96.8899),
    'dallas-fort-worth': ('Dallas–Fort Worth', None, None),
}
e = lambda s: html.escape(s, quote=True)


def miles(lat, lon):
    k = math.cos(math.radians(BASE[0]))
    return round(math.hypot((lon - BASE[1]) * 69.17 * k, (lat - BASE[0]) * 69.0))


def where(slug):
    name, lat, lon = CITIES[slug]
    if slug == 'garland':
        return 'Our home base, ZIP 75040'
    if lat is None:
        return 'Within 30 miles of Garland'
    return f'About {miles(lat, lon)} miles from our Garland base'


ICON = lambda n: f'<svg class="i"><use href="#i-{n}"/></svg>'
SPRITE = '''<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="i-phone" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></symbol>
  <symbol id="i-cal" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol>
  <symbol id="i-pin" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></symbol>
  <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
  <symbol id="i-alert" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></symbol>
</svg>'''


def page(slug, d):
    name = CITIES[slug][0]
    q = f'city={name.replace(" ", "%20").replace("–", "-")}'
    book = f'../?{q}#book'
    ar = f'<span class="ar">{ICON("arrow")}</span>'
    others = ''.join(f'<a class="ct-chip" href="{s}.html">{ICON("pin")}{e(CITIES[s][0])}</a>' for s in CITIES if s != slug)
    services = ''.join(
        f'<li><a href="../?{q}&amp;svc={e(s).replace(" ", "%20")}#book"><span>{i + 1:02d}</span>{e(s)}{ICON("arrow")}</a></li>'
        for i, s in enumerate(d['services']))
    faqs = ''.join(f'<details{" open" if i == 0 else ""}><summary>{e(qn)}</summary><p>{e(a)}</p></details>' for i, (qn, a) in enumerate(d['faqs']))
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow"><!-- preview copy: remove at launch -->
<title>{e(d['title'])}</title>
<meta name="description" content="{e(d['desc'])}">
<meta name="theme-color" content="#0b0b0d">
<link rel="icon" href="../assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&family=Chakra+Petch:wght@400;500;600;700&family=Inter+Tight:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../css/styles.css?v={V}">
</head>
<body class="ap">

{SPRITE}

<header class="hdr scrolled">
  <div class="bar">
    <a class="logo" href="../" aria-label="M And S Auto Mechanic, home">
      <span class="mark"><span>M&amp;S</span></span>
      <span class="wm">M and S<small>Auto mechanic</small></span>
    </a>
    <nav aria-label="Main">
      <a href="../#services">Services</a>
      <a href="../#mobile">Mobile repair</a>
      <a href="../#area">Service area</a>
      <a href="../#pricing">Pricing</a>
      <a href="../#fleet">Fleet</a>
      <a class="nav-sos" href="../#emergency"><i></i>Emergency 24/7</a>
    </nav>
    <div class="hdr-end">
      <a class="btn call" href="tel:+19725897804">{ICON("phone")}<span>972-589-7804</span></a>
      <a class="btn red hdr-book" href="{book}">Book a visit</a>
    </div>
  </div>
</header>

<main id="top">

<section class="panel dark ap-hero">
  <div class="wrap">
    <div class="ap-crumb" role="navigation" aria-label="Breadcrumb"><a href="../">Home</a><span>/</span><a href="../#area">Service area</a><span>/</span><b>{e(name)}</b></div>
    <div class="hero-chips"><span class="hero-live"><i></i>Open 24/7</span><span class="ap-where">{ICON("pin")}{e(where(slug))}</span></div>
    <h1>Mobile mechanic in <span class="hl">{e(name)}, TX</span></h1>
    <p class="ap-intro">{e(d['intro'])}</p>
    <div class="hero-cta">
      <a class="btn red big" href="tel:+19725897804">{ICON("phone")}Call 972-589-7804</a>
      <a class="btn glass big" href="{book}">Book a mobile mechanic{ar}</a>
    </div>
    <ul class="ap-facts">
      <li><b>24/7</b><span>Day or night, every day</span></li>
      <li><b>$120</b><span>Diagnostic, waived with the repair</span></li>
      <li><b>24 mo</b><span>Parts warranty in writing</span></li>
      <li><b>EN · ES</b><span>Help in English and Spanish</span></li>
    </ul>
  </div>
</section>

<section class="sec">
  <div class="wrap ap-grid">
    <div class="ap-card">
      <p class="tag"><i></i>Good to know</p>
      <h2>Before your visit</h2>
      <p>{e(d['before'])}</p>
      <ul class="ticks">
        <li>{ICON("check")}We check your service address before confirming. Eligible locations are within 30 miles of Garland ZIP 75040.</li>
        <li>{ICON("check")}The diagnostic fee is $120. We waive it when we complete the repair and provide both parts and labor.</li>
        <li>{ICON("check")}Parts: 24 months or 24,000 miles. Labor: 12 months or 12,000 miles. Whichever comes first.</li>
        <li>{ICON("check")}Some jobs need garage equipment. We offer garage options for complex repairs.</li>
      </ul>
    </div>
    <div class="ap-svc">
      <p class="tag"><i></i>Services</p>
      <h2>Services you can request in {e(name)}</h2>
      <ul class="ap-list">{services}</ul>
      <a class="btn dark" href="../#services">See all 17 services{ar}</a>
    </div>
  </div>
</section>

<section class="sec faq-sec">
  <div class="wrap faq-grid">
    <div class="faq-side"><p class="tag"><i></i>FAQ</p><h2 class="h2">Questions from {e(name)} drivers</h2><p class="lead">Something we didn’t cover? Call <a href="tel:+19725897804">972-589-7804</a>, day or night.</p></div>
    <div class="faq">{faqs}</div>
  </div>
</section>

<section class="sos" aria-labelledby="sos-h">
  <div class="sos-in">
    <span class="sos-beacon" aria-hidden="true"><i></i><i></i>{ICON("phone")}</span>
    <div class="sos-txt">
      <p class="sos-k"><i></i>24/7 emergency service</p>
      <h2 id="sos-h">Car trouble doesn’t wait. Neither do we.</h2>
      <p>Call for urgent help or send a priority request. In immediate danger? Get to a safe place and call 911.</p>
    </div>
    <div class="sos-act">
      <a class="sos-num" href="tel:+19725897804" aria-label="Call 972-589-7804"><small>Call now, day or night</small><span>972-589-7804</span></a>
      <a class="btn light sos-req" href="{book}">Send a priority request{ar}</a>
      <p class="sos-note">Online requests don’t guarantee immediate dispatch.</p>
    </div>
  </div>
</section>

<section class="sec ap-more">
  <div class="wrap">
    <p class="tag"><i></i>Service area</p>
    <h2 class="h2">More service areas</h2>
    <p class="lead">We serve eligible locations within 30 miles of Garland ZIP 75040.</p>
    <div class="ct-chips">{others}<a class="ct-chip map" href="../#area">See the map{ICON("arrow")}</a></div>
  </div>
</section>

</main>

<footer class="panel dark ft ap-foot">
  <div class="wrap">
    <a class="logo" href="../"><span class="mark"><span>M&amp;S</span></span><span class="wm">M and S<small>Auto mechanic</small></span></a>
    <p><a href="tel:+19725897804">972-589-7804</a> · <a href="mailto:mandsautomechanic@gmail.com">mandsautomechanic@gmail.com</a> · Garland, TX 75040</p>
    <p class="ap-copy">© 2026 M And S Auto Mechanic. All rights reserved. <a href="../">Back to the home page</a></p>
  </div>
</footer>

<div class="mbar">
  <a class="btn red" href="tel:+19725897804">{ICON("phone")}Call now</a>
  <a class="btn light" href="{book}">{ICON("cal")}Book</a>
</div>
</body>
</html>
'''


data = json.load(open(os.path.join(ROOT, 'tools', 'areas.json'), encoding='utf-8'))
os.makedirs(os.path.join(ROOT, 'areas'), exist_ok=True)
for slug, d in data.items():
    with open(os.path.join(ROOT, 'areas', slug + '.html'), 'w', encoding='utf-8', newline='\n') as f:
        f.write(page(slug, d))
    print('built areas/' + slug + '.html', '|', where(slug))
