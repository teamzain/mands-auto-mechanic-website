/* Page loader
   Plays the M&S mark building itself while the page loads (for at least MIN ms
   so the animation can finish), then wipes the loader away and lets the hero
   animate in.
   Add ?hold-loader to the URL to keep the loader on screen while styling it.
   If this script never runs, a CSS fallback hides the loader after 7 seconds. */
{
  const L = document.getElementById('loader');
  if (L) {
    const root = document.documentElement;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hold = /[?&]hold-loader\b/.test(location.search);
    const MIN = calm ? 400 : 2400;   // shortest time on screen: long enough for the logo to finish building
    const MAX = 5000;                // give up waiting for slow assets
    const t0 = performance.now();
    let p = 0;
    let loaded = document.readyState === 'complete';

    if (hold) L.classList.add('hold');
    root.style.overflow = 'hidden';
    addEventListener('load', () => { loaded = true; }, { once: true });
    setTimeout(() => { loaded = true; }, MAX);

    const finish = () => {
      L.classList.add('out');
      L.setAttribute('aria-hidden', 'true');
      root.style.overflow = '';
      document.body.classList.add('reveal');
      setTimeout(() => L.remove(), calm ? 0 : 1100);
    };

    const step = now => {
      const t = now - t0;
      const ready = !hold && loaded && t >= MIN;
      const target = ready ? 1 : Math.min(0.9, t / 1800);
      p += (target - p) * (ready ? 0.16 : 0.08);
      L.style.setProperty('--p', p.toFixed(4));
      if (ready && p > 0.995) return finish();
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    // animation frames slow to a crawl in a background tab; never leave the loader up because of that
    if (!hold) setTimeout(() => { if (!L.classList.contains('out')) finish(); }, MAX + 1200);
  }
}
