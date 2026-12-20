{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* prefilling the booking form */
const fillIssue = (text, place) => {
  const f = $('#f-issue');
  if (text) f.value = text;
  if (place) $('#f-addr').value = place;
  setTimeout(() => $('#f-name').focus({preventScroll:true}), 500);
};
document.addEventListener('click', e => {
  const a = e.target.closest('[data-issue]');
  if (!a) return;
  fillIssue(a.dataset.issue);
  if (/^Fleet/.test(a.dataset.issue)) document.querySelectorAll('.tag-b').forEach(b => { if (b.textContent === 'Fleet') { b.setAttribute('aria-pressed', 'true'); syncTags(); } });
  if (/^Urgent/.test(a.dataset.issue)) $('#f-time').selectedIndex = 0;
});

/* car systems diagram */
const SYS = [
  {id:'cooling', name:'Cooling system', x:68, y:244, tx:16, a:'start', top:1, lx:60,
   signs:['Temperature gauge climbing','Coolant under the car or a sweet smell','Steam from under the hood'],
   check:'We inspect the radiator, water pump and other cooling-system parts, and show you what failed before we quote.', svc:['Cooling systems']},
  {id:'battery', name:'Battery & charging', x:193, y:214, tx:215, top:1,
   signs:['Clicks, but the engine won’t crank','Battery light on the dash','Battery keeps going flat'],
   check:'We test the battery, starter and alternator to find out why it won’t hold a charge — before anyone replaces an expensive part.', svc:['Batteries and charging','Starters and alternators','No-start diagnostics']},
  {id:'ac', name:'A/C & heating', x:252, y:180, tx:350, top:1,
   signs:['A/C blowing warm air','No heat in the cabin','Weak or no airflow'],
   check:'We find out why the cabin won’t cool, heat or move air the way it should.', svc:['A/C and heating']},
  {id:'electrical', name:'Electrical', x:330, y:180, tx:470, top:1,
   signs:['Lights that flicker or die','Warning lights that come and go','Power problems with no clear pattern'],
   check:'We trace vehicle power, starting circuits, lights and intermittent faults, and read the stored fault codes.', svc:['Electrical diagnostics','Computer diagnostics']},
  {id:'fuel', name:'Fuel system', x:606, y:210, tx:640, top:1,
   signs:['Stalling at idle or in traffic','Hard starts','Struggling under load or uphill'],
   check:'We investigate fuel delivery problems that leave a vehicle stalling or struggling under load.', svc:['Fuel systems']},
  {id:'engine', name:'Engine', x:136, y:236, tx:16, a:'start', top:0, lx:40,
   signs:['Check-engine light on','Misfires, shaking or rough idle','Knocking, overheating or loss of power'],
   check:'We start with diagnosis for abnormal noises, misfires, overheating or power loss — and if it’s past saving, we assess whether replacement makes sense.', svc:['Engine diagnostics and repair','Engine replacement','Computer diagnostics']},
  {id:'brakes', name:'Brakes', x:170, y:266, tx:130, top:0,
   signs:['Squealing or grinding','Vibration when you stop','Soft, low or spongy pedal'],
   check:'We inspect brake noise, vibration or a change in pedal feel before you decide on a repair.', svc:['Brake repair']},
  {id:'transmission', name:'Transmission', x:226, y:252, tx:258, top:0,
   signs:['Slipping or revving between gears','Harsh or delayed shifts','Won’t go into gear'],
   check:'We diagnose the transmission first, then talk through repair or replacement once we know what’s wrong.', svc:['Transmission service']},
  {id:'hybrid', name:'Hybrid battery', x:465, y:242, tx:440, top:0,
   signs:['Hybrid system warning light','Fuel economy suddenly drops','Battery won’t hold a charge'],
   check:'We run hybrid-system diagnostics and review the battery repair options available for your vehicle.', svc:['Hybrid battery diagnostics']},
  {id:'suspension', name:'Suspension & steering', x:560, y:266, tx:640, top:0,
   signs:['Clunks over bumps','Pulling to one side','Uneven tire wear'],
   check:'We investigate unusual steering feel, front-end noise or uneven tire wear.', svc:['Suspension and steering']}
];
$('#spots').innerHTML = SYS.map((s, i) => {
  const ly = s.top ? 40 : 326, ty = s.top ? 28 : 348, lx = s.lx ?? s.tx;
  return `<g class="spot" data-id="${s.id}" tabindex="0" role="button" aria-label="${esc(s.name)}" style="--i:${i}">
    <line x1="${s.x}" y1="${s.y}" x2="${lx}" y2="${ly}"/>
    <text x="${s.tx}" y="${ty}" text-anchor="${s.a || 'middle'}">${esc(s.name)}</text>
    <circle class="hit" cx="${s.x}" cy="${s.y}" r="22"/>
    <circle class="ping" cx="${s.x}" cy="${s.y}" r="9"/>
    <circle class="dot" cx="${s.x}" cy="${s.y}" r="9"/></g>`;
}).join('');
$('#syslist').innerHTML = SYS.map((s, i) => `<button type="button" class="chip" data-id="${s.id}" aria-pressed="false" style="--i:${i}">${esc(s.name)}</button>`).join('');

const show = id => {
  const s = SYS.find(x => x.id === id);
  document.querySelectorAll('.spot').forEach(g => g.classList.toggle('on', g.dataset.id === id));
  document.querySelectorAll('#syslist .chip').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id));
  $('#panel').innerHTML = `<h3>${esc(s.name)}</h3>
    <h4>Common signs</h4>
    <ul>${s.signs.map(x => `<li><svg class="i"><use href="#i-alert"/></svg>${esc(x)}</li>`).join('')}</ul>
    <h4>What we check</h4><p>${esc(s.check)}</p>
    <div class="tags">${s.svc.map(x => `<span>${esc(x)}</span>`).join('')}</div>
    <a class="btn red" href="#book" data-issue="${esc(s.name)} — ">Get help with this<span class="ar"><svg class="i"><use href="#i-arrow"/></svg></span></a>`;
};
const onPick = e => { const t = e.target.closest('[data-id]'); if (t) show(t.dataset.id); };
$('#spots').addEventListener('click', onPick);
$('#syslist').addEventListener('click', onPick);
$('#spots').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(e); } });
show('battery');

/* run something once the page loader has cleared, so animations aren't hidden behind it */
const whenRevealed = fn => {
  if (!$('#loader') || document.body.classList.contains('reveal')) return fn();
  new MutationObserver((_, o) => {
    if (document.body.classList.contains('reveal')) { o.disconnect(); setTimeout(fn, 400); }
  }).observe(document.body, {attributes: true, attributeFilter: ['class']});
};

/* diagram reveal: when the diagram scrolls into view, the car draws itself, then the hotspots and labels come in */
(() => {
  const diag = $('.diag'), dg = $('.dg');
  if (!diag || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const len = el => { try { return Math.ceil(el.getTotalLength()) + 2; } catch { return 1000; } };
  // [selector, start delay, duration, gap between repeats] in seconds
  [['.gr', 0, .8, 0], ['.bd', .15, 1.5, 0], ['.wh', .6, .8, .12], ['.gl', .8, .7, .1], ['.ln', 1, .7, .06]].forEach(([sel, d, t, step]) =>
    dg.querySelectorAll(sel).forEach((el, i) => {
      if (el.closest('.spot')) return;
      el.classList.add('draw');
      el.style.setProperty('--len', len(el));
      el.style.setProperty('--d', `${d + i * step}s`);
      el.style.setProperty('--t', `${t}s`);
    }));
  dg.querySelectorAll('.spot line').forEach(l => l.style.setProperty('--len', len(l)));
  diag.classList.add('anim');

  const play = () => {
    diag.classList.add('play');
    // once it has finished, drop the animation classes so hover and selection styles work as normal
    setTimeout(() => diag.classList.remove('anim', 'play'), 3600);
  };
  const io = new IntersectionObserver(es => {
    if (es.some(e => e.isIntersecting)) { io.disconnect(); whenRevealed(play); }
  }, {threshold: .35});
  io.observe(dg);
})();

/* hero ticker: runs only while it is on screen */
if ('IntersectionObserver' in window) {
  const mq = $('.mq');
  new IntersectionObserver(([e]) => mq.classList.toggle('on', e.isIntersecting)).observe(mq);
}

/* services index */
const SVC = [
  {g:'Find the problem', items:[
    ['Computer diagnostics','Find out what triggered a check-engine light or changed how your vehicle drives.'],
    ['No-start diagnostics','When the vehicle won’t start, we assess it on-site where it’s parked safely.'],
    ['Electrical diagnostics','Trace problems with vehicle power, starting circuits, lights and intermittent faults.'],
    ['Hybrid battery diagnostics','Hybrid-system diagnostics and a review of available battery repair options.'],
    ['Pre-purchase inspections','A technician’s assessment of a used vehicle before you decide to buy it.']]},
  {g:'Keep it running', items:[
    ['Oil and filter changes','A full synthetic oil change, oil filter included.'],
    ['Preventive maintenance','Service planned around your vehicle’s age, mileage and history.'],
    ['Batteries and charging','Why a battery won’t hold a charge, or why the charging light is on.'],
    ['Starters and alternators','Diagnose the starting or charging system before replacing an expensive part.'],
    ['Cooling systems','Inspection of the radiator, water pump and other cooling parts.'],
    ['A/C and heating','Why the cabin won’t cool, heat or move air as expected.']]},
  {g:'Repair it right', items:[
    ['Brake repair','Brake noise, vibration or a change in pedal feel, inspected before you decide.'],
    ['Suspension and steering','Unusual steering feel, front-end noise or uneven tire wear.'],
    ['Engine diagnostics and repair','Abnormal noises, misfires, overheating or power loss.'],
    ['Engine replacement','An assessment of whether a replacement engine is right for your vehicle.'],
    ['Transmission service','Diagnostics, repair or replacement after review.'],
    ['Fuel systems','Fuel delivery problems that leave a vehicle stalling or struggling under load.']]}
];
// one card per group: its services on the left (each row starts a booking for that service), a photo on the right
const SVC_IMG = [
  ['faq-scan', 'A mechanic checking a car’s diagnostics on a laptop'],
  ['price-3', 'Oil being poured into an engine'],
  ['trust-engine', 'A mechanic’s hands tightening a bolt with a wrench']
];
$('#svc').innerHTML = SVC.map((c, gi) => `<article class="svc-card" style="--i:${gi}">
  <div class="svc-main">
    <div class="svc-top"><span class="svc-no">${String(gi + 1).padStart(2, '0')}</span><span class="svc-count">${c.items.length} services</span></div>
    <h3>${esc(c.g)}</h3>
    <ul class="svc-list">${c.items.map(([n, d]) => `<li><a href="#book" data-issue="${esc(n)} — "><span class="ck"><svg class="i"><use href="#i-check"/></svg></span><span><b>${esc(n)}</b><small>${esc(d)}</small></span><svg class="i"><use href="#i-arrow"/></svg></a></li>`).join('')}</ul>
  </div>
  <figure class="svc-img"><picture><source type="image/webp" srcset="assets/img/${SVC_IMG[gi][0]}.webp?v=g1"><img src="assets/img/${SVC_IMG[gi][0]}.jpg?v=g1" alt="${esc(SVC_IMG[gi][1])}" loading="lazy" decoding="async"></picture></figure>
</article>`).join('');

/* service-area map + checker */
const BASE = [32.9126, -96.6389];
const CITIES = [
  ['Garland',32.9126,-96.6389,1,'b'],['Dallas',32.7767,-96.7970,1,'l'],['Plano',33.0198,-96.6989,1,'r'],['Richardson',32.9483,-96.7299,1,'l'],
  ['Frisco',33.1507,-96.8236,1,'l'],['Carrollton',32.9756,-96.8899,1,'l'],['McKinney',33.1972,-96.6398,0,'r'],['Allen',33.1032,-96.6706,0,'r'],
  ['Rockwall',32.9312,-96.4597,0,'r'],['Mesquite',32.7668,-96.5992,0,'r'],['Irving',32.8140,-96.9489,0,'l'],['Wylie',33.0151,-96.5389,0,'r'],
  ['Rowlett',32.9029,-96.5639],['Sachse',32.9762,-96.5953],['Murphy',33.0151,-96.6131],['Sunnyvale',32.7965,-96.5608],['Addison',32.9618,-96.8292],
  ['Farmers Branch',32.9265,-96.8961],['Coppell',32.9546,-97.0150],['Lewisville',33.0462,-96.9942],['The Colony',33.0890,-96.8864],
  ['Grand Prairie',32.7460,-96.9978],['Arlington',32.7357,-97.1081],['Fort Worth',32.7555,-97.3308],['Forney',32.7482,-96.4719],
  ['Heath',32.8365,-96.4747],['Balch Springs',32.7287,-96.6228],['Seagoville',32.6396,-96.5383],['Duncanville',32.6518,-96.9083],
  ['DeSoto',32.5899,-96.8570],['Cedar Hill',32.5885,-96.9561],['Lancaster',32.5921,-96.7561],['Prosper',33.2362,-96.8011],
  ['Denton',33.2148,-97.1331],['Royse City',32.9751,-96.3325],['University Park',32.8501,-96.8000],['Highland Park',32.8335,-96.7920]
];
const K = Math.cos(BASE[0] * Math.PI / 180);
const offset = (lat, lon) => [(lon - BASE[1]) * 69.17 * K, (lat - BASE[0]) * 69.0];
const miles = (lat, lon) => { const [x, y] = offset(lat, lon); return Math.hypot(x, y); };
// the map is drawn from real coordinates, simplified: main highways, lakes, the 30-mile radius and the cities
const S = 7, VB = [-236, -226, 472, 452]; // px per mile, and the frame (the same numbers as the svg's viewBox)
const pt = (la, lo) => { const [x, y] = offset(la, lo); return [+(x * S).toFixed(1), +(-y * S).toFixed(1)]; };
// a smooth curve through the points (Catmull-Rom turned into Bezier segments); closed for lakes, open for roads
const curve = (pts, closed) => {
  const p = pts.map(q => pt(...q)), n = p.length, at = i => closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))];
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = at(i - 1), b = at(i), c = at(i + 1), e = at(i + 2);
    d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0]} ${c[1]}`;
  }
  return d + (closed ? 'Z' : '');
};
const LAKES = [
  ['Lake Ray Hubbard', [32.842, -96.468, 'start'], [[32.985,-96.515],[32.96,-96.50],[32.93,-96.49],[32.905,-96.49],[32.88,-96.50],[32.85,-96.50],[32.82,-96.505],[32.80,-96.52],[32.81,-96.535],[32.84,-96.53],[32.87,-96.54],[32.90,-96.555],[32.925,-96.575],[32.94,-96.57],[32.93,-96.545],[32.95,-96.53],[32.975,-96.53]]],
  ['', 0, [[32.845,-96.725],[32.835,-96.71],[32.82,-96.715],[32.815,-96.73],[32.828,-96.735]]], // White Rock Lake
  ['Lavon Lake', [33.092, -96.44], [[33.02,-96.50],[33.04,-96.46],[33.08,-96.44],[33.13,-96.45],[33.15,-96.48],[33.12,-96.50],[33.10,-96.53],[33.06,-96.55],[33.03,-96.53]]],
  ['Lewisville Lake', [33.043, -97.03], [[33.06,-96.99],[33.08,-96.95],[33.12,-96.94],[33.17,-96.95],[33.20,-96.98],[33.18,-97.02],[33.15,-97.05],[33.12,-97.08],[33.09,-97.06],[33.07,-97.03]]],
  ['', 0, [[32.95,-97.03],[32.97,-97.02],[33.00,-97.05],[33.00,-97.09],[32.97,-97.10],[32.95,-97.07]]], // Grapevine Lake
  ['', 0, [[32.62,-96.96],[32.65,-96.97],[32.66,-97.02],[32.64,-97.06],[32.62,-97.03]]], // Joe Pool Lake
  ['', 0, [[32.70,-96.93],[32.735,-96.935],[32.74,-96.955],[32.71,-96.96]]] // Mountain Creek Lake
];
// [label, kind ('hw' interstate, 'st' other), where the label sits, the route]
const ROADS = [
  ['30', 'hw', [32.757, -97.07], [[32.755,-97.36],[32.752,-97.20],[32.755,-97.10],[32.76,-97.00],[32.765,-96.90],[32.775,-96.81],[32.79,-96.76],[32.80,-96.71],[32.815,-96.66],[32.835,-96.62],[32.855,-96.58],[32.875,-96.535],[32.895,-96.47],[32.93,-96.40],[32.97,-96.33],[33.01,-96.22]]],
  ['635', 'hw', [32.922, -96.99], [[32.71,-96.64],[32.75,-96.615],[32.79,-96.61],[32.83,-96.62],[32.87,-96.635],[32.905,-96.665],[32.915,-96.71],[32.92,-96.77],[32.925,-96.83],[32.925,-96.89],[32.92,-96.95],[32.92,-97.03],[32.925,-97.08]]],
  ['20', 'hw', [32.672, -96.86], [[32.68,-97.36],[32.68,-97.15],[32.675,-97.00],[32.67,-96.88],[32.675,-96.78],[32.69,-96.70],[32.71,-96.64],[32.735,-96.56],[32.745,-96.45],[32.74,-96.22]]],
  ['35E', 'hw', [32.60, -96.852], [[32.44,-96.86],[32.58,-96.855],[32.66,-96.83],[32.72,-96.82],[32.77,-96.81],[32.81,-96.835],[32.85,-96.875],[32.89,-96.895],[32.94,-96.905],[32.98,-96.91],[33.02,-96.95],[33.05,-96.99],[33.10,-97.03],[33.16,-97.08],[33.24,-97.15]]],
  ['45', 'hw', [32.62, -96.70], [[32.775,-96.79],[32.72,-96.765],[32.65,-96.72],[32.58,-96.68],[32.44,-96.62]]],
  ['75', 'st', [33.235, -96.622], [[32.785,-96.795],[32.82,-96.785],[32.86,-96.77],[32.90,-96.755],[32.94,-96.735],[32.98,-96.72],[33.02,-96.705],[33.06,-96.69],[33.10,-96.672],[33.15,-96.655],[33.20,-96.635],[33.30,-96.60]]],
  ['', 'st', 0, [[32.80,-96.81],[32.86,-96.82],[32.92,-96.825],[32.98,-96.83],[33.05,-96.83],[33.12,-96.83],[33.20,-96.83],[33.30,-96.83]]], // Dallas North Tollway
  ['190', 'st', [32.998, -96.80], [[32.87,-96.53],[32.91,-96.555],[32.95,-96.575],[32.98,-96.61],[32.99,-96.66],[32.995,-96.72],[33.00,-96.78],[32.99,-96.85],[32.985,-96.90],[32.96,-96.96],[32.92,-97.00],[32.87,-97.02],[32.78,-97.03],[32.68,-97.03]]],
  ['121', 'st', [33.095, -96.835], [[33.20,-96.64],[33.15,-96.72],[33.11,-96.80],[33.08,-96.87],[33.05,-96.93],[33.00,-96.99],[32.95,-97.05],[32.92,-97.10]]],
  ['', 'st', 0, [[32.835,-96.70],[32.88,-96.66],[32.915,-96.635],[32.96,-96.605],[33.00,-96.56],[33.02,-96.52],[33.07,-96.43]]],
  ['80', 'st', [32.742, -96.40], [[32.79,-96.66],[32.77,-96.58],[32.755,-96.50],[32.745,-96.43],[32.73,-96.22]]],
  ['', 'st', 0, [[32.81,-96.84],[32.83,-96.95],[32.84,-97.05],[32.83,-97.15],[32.81,-97.30]]] // SH 183
];
const frame = `x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}"`;
let m = `<defs><clipPath id="sm-clip"><rect ${frame}/></clipPath></defs><rect class="land" ${frame}/><g clip-path="url(#sm-clip)">`;
for (let g = -210; g <= 210; g += 70) m += `<line class="grid" x1="${g}" y1="${VB[1]}" x2="${g}" y2="${-VB[1]}"/><line class="grid" x1="${VB[0]}" y1="${g}" x2="${-VB[0]}" y2="${g}"/>`; // one square = 10 miles
m += `<circle class="zone" r="${30 * S}"/>`;
m += LAKES.map(l => `<path class="lake" d="${curve(l[2], true)}"/>`).join('');
m += ROADS.map((r, i) => `<path class="rc ${r[1]}" pathLength="1" style="--d:${(i * .06).toFixed(2)}s" d="${curve(r[3])}"/>`).join('');
m += ROADS.map((r, i) => `<path class="rd ${r[1]}" pathLength="1" style="--d:${(i * .06).toFixed(2)}s" d="${curve(r[3])}"/>`).join('');
m += LAKES.filter(l => l[0]).map(l => { const [x, y] = pt(...l[1]); return `<text class="lake-t" x="${x}" y="${y}" text-anchor="${l[1][2] || 'middle'}">${l[0]}</text>`; }).join('');
m += [10, 20].map((r, i) => `<circle class="ring" r="${r * S}" style="--d:${.1 + i * .15}s"/>`).join('') + `<circle class="edge" r="${30 * S}" style="--d:.45s"/>`;
m += [20, 30].map(r => `<text class="rl" x="${(r * S * .34 + 4).toFixed(1)}" y="${(r * S * .94 - 5).toFixed(1)}">${r} mi</text>`).join('');
// dotted routes from Garland out to the cities we list
CITIES.filter(c => c[3] === 1 && c[4] !== 'b').forEach(([n, la, lo]) => {
  const [x, y] = pt(la, lo), d = .7 + Math.hypot(x, y) / S * .025;
  m += `<line class="route on" x1="0" y1="0" x2="${x}" y2="${y}" style="--d:${(d - .45).toFixed(2)}s"/>`;
});
m += ROADS.filter(r => r[0]).map(r => { const [x, y] = pt(...r[2]), w = r[0].length * 5.6 + 9; return `<g class="sh ${r[1]}"><rect x="${(x - w / 2).toFixed(1)}" y="${y - 7}" width="${w.toFixed(1)}" height="14" rx="${r[1] === 'hw' ? 4 : 7}"/><text x="${x}" y="${y + 3.3}">${r[0]}</text></g>`; }).join('');
CITIES.filter(c => c.length > 3 && c[4] !== 'b').forEach(([n, la, lo, off, side]) => {
  const [x, y] = pt(la, lo);
  // cities appear in order of distance from Garland once the radius is in
  m += `<g class="city${off ? '' : ' near'}" style="--d:${(.7 + Math.hypot(x, y) / S * .025).toFixed(2)}s">`;
  m += `<circle cx="${x}" cy="${y}" r="${off ? 5.5 : 4.5}" fill="${off ? 'var(--red)' : 'var(--land)'}" stroke="${off ? 'var(--land)' : 'var(--mute)'}" stroke-width="2"/>`;
  m += `<text x="${x + (side === 'l' ? -10 : 10)}" y="${y + 4.5}" text-anchor="${side === 'l' ? 'end' : 'start'}">${n}</text></g>`;
});
m += `<circle class="base-ping" r="10"/><circle r="10" fill="var(--fill)" stroke="var(--land)" stroke-width="3"/><circle r="3.2" fill="#fff"/><text class="base-t" x="-15" y="23" text-anchor="end">Garland · our base</text>`;
m += `<g id="map-pick" class="pick"></g></g>`;
m += `<text class="compass" x="${-VB[0] - 18}" y="${VB[1] + 22}" text-anchor="middle">N</text><path class="scale" d="M${-VB[0] - 18} ${VB[1] + 42}v-14m-4 5 4 -5 4 5"/>`;
m += `<path class="scale" d="M${VB[0] + 16} ${-VB[1] - 19}v5h${10 * S}v-5"/><text class="scale-t" x="${VB[0] + 16 + 5 * S}" y="${-VB[1] - 21}" text-anchor="middle">10 miles</text>`;
$('#map').innerHTML = m;
// the address checker rings the city it found on the map
const mapPick = c => {
  const g = $('#map-pick');
  if (!c || c[4] === 'b') { g.innerHTML = ''; return; }
  const [x, y] = pt(c[1], c[2]), labelled = c.length > 3, right = x < 130;
  g.innerHTML = `<circle class="halo" cx="${x}" cy="${y}" r="9"/><circle cx="${x}" cy="${y}" r="9"/>` + (labelled ? '' : `<circle class="dot" cx="${x}" cy="${y}" r="3.5"/><text x="${x + (right ? 14 : -14)}" y="${y + 4.5}" text-anchor="${right ? 'start' : 'end'}">${esc(c[0])}</text>`);
};

$('#citylist').innerHTML = CITIES.map(c => `<option value="${esc(c[0])}">`).join('');
const OFFICIAL = CITIES.filter(c => c[3] === 1).map(c => c[0]);
const res = $('#city-res');
const icon = n => `<svg class="i"><use href="#i-${n}"/></svg>`;
$('#f-city').addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase();
  res.className = 'result';
  if (q.length < 3) { res.innerHTML = ''; mapPick(); return; }
  const c = CITIES.find(x => x[0].toLowerCase() === q);
  mapPick(c);
  if (!c) { res.innerHTML = icon('alert') + '<span>We don’t have that one on file — call and we’ll check your address.</span>'; return; }
  const d = Math.round(miles(c[1], c[2])), name = esc(c[0]);
  if (d <= 25) { res.classList.add('yes'); res.innerHTML = icon('check') + `<span>${name} is about ${d === 0 ? 'zero' : d} miles from our Garland base — inside our service area. We’ll confirm your exact address when you book.</span>`; }
  else if (d <= 30) { res.classList.add('edge'); res.innerHTML = icon('alert') + `<span>${name} is about ${d} miles out, near the edge of our area. Call and we’ll confirm your address.</span>`; }
  else { res.classList.add('no'); res.innerHTML = icon('alert') + `<span>${name} is about ${d} miles away — outside our mobile area. <a href="tel:+19725897804">Call us</a> and we’ll talk it through.</span>`; }
});

/* cities: the six we list and Dallas–Fort Worth each have their own page (areas/*.html, built by tools/build_areas.py);
   every other city on file inside the 30-mile radius is a chip that runs the address checker */
{
  const slug = n => n.toLowerCase().replace(/[^a-z]+/g, '-');
  const card = (name, note) => `<a class="ct-card" href="areas/${slug(name)}.html"><span class="ct-pin">${icon('pin')}</span><span class="ct-t"><b>${esc(name)}</b><small>${note}</small></span>${icon('arrow')}</a>`;
  const near = c => Math.round(miles(c[1], c[2]));
  $('#ct-grid').innerHTML = CITIES.filter(c => c[3] === 1).sort((x, y) => near(x) - near(y))
    .map(c => card(c[0], near(c) ? `About ${near(c)} miles from our base` : 'Our home base, ZIP 75040')).join('') + card('Dallas–Fort Worth', 'Within 30 miles of Garland');
  $('#ct-near').innerHTML = CITIES.filter(c => c[3] !== 1 && near(c) <= 30).sort((x, y) => near(x) - near(y))
    .map(c => `<button type="button" class="ct-chip" data-city="${esc(c[0])}">${icon('pin')}${esc(c[0])}<small>${near(c)} mi</small></button>`).join('');
  $('#ct-near').addEventListener('click', e => {
    const b = e.target.closest('[data-city]'); if (!b) return;
    const box = $('#f-city');
    box.value = b.dataset.city; box.dispatchEvent(new Event('input', {bubbles: true}));
    $('#area').scrollIntoView();
  });
}

/* makes: each tile shows the make's logo (assets/makes/<name>.svg, from the MIT-licensed @cardog-icons/core set) and its name.
   The list illustrates "U.S., Asian and European makes"; to add a make, add its name here and a logo file of the same name */
{
  const MAKES = [
    ['Ford', 'Chevrolet', 'GMC', 'Dodge', 'Jeep', 'Ram', 'Chrysler', 'Cadillac', 'Buick', 'Lincoln', 'Toyota', 'Honda', 'Nissan', 'Hyundai', 'Kia'],
    ['Lexus', 'Acura', 'Infiniti', 'Mazda', 'Subaru', 'Mitsubishi', 'BMW', 'Mercedes-Benz', 'Audi', 'Volkswagen', 'Volvo', 'Mini', 'Land Rover', 'Jaguar', 'Porsche']
  ];
  const rows = $('#mk-rows');
  rows.innerHTML = MAKES.map((row, i) => {
    const set = dup => `<ul class="mk-set"${dup ? ' aria-hidden="true"' : ''}>${row.map(m => `<li><img src="assets/makes/${m.toLowerCase().replace(/[^a-z]+/g, '-')}.svg" alt="" width="40" height="40" loading="lazy" decoding="async">${m}</li>`).join('')}</ul>`;
    return `<div class="mk-row${i ? ' rev' : ''}"><div class="mk-move">${set()}${set(true)}</div></div>`;
  }).join('');
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => rows.classList.toggle('on', e.isIntersecting)).observe(rows);
}

/* reviews: the Google rating card shows by default. Add reviews here only with the reviewer's permission
   (Google's terms don't allow copying review text); once this list has entries, the cards appear under the rating.
   Each review: {name, quote, stars (1-5), date: 'MM/DD/YYYY'} */
const REVIEWS = [];
if (REVIEWS.length) {
  const list = $('#rv-list');
  list.innerHTML = REVIEWS.map(r => {
    const n = Math.max(1, Math.min(5, r.stars || 5));
    return `<article class="rv-card">
      <header><span class="rv-av">${esc(r.name.trim()[0] || '?')}</span><span><small>Google review</small><strong>${esc(r.name)}</strong></span></header>
      <blockquote>“${esc(r.quote)}”</blockquote>
      <span class="stars" role="img" aria-label="${n} out of 5 stars">${'<svg class="i"><use href="#i-star"/></svg>'.repeat(n)}</span>
      <p class="rv-meta">${esc(r.date || '')}</p>
    </article>`;
  }).join('');
  list.hidden = false;
}

/* FAQ */
const FAQ = [
  ['How much is a diagnostic?','The diagnostic fee is $120. We waive it when we complete the repair and provide both the parts and the labor.'],
  ['What warranty comes with a repair?','Parts are covered for 24 months or 24,000 miles, and labor for 12 months or 12,000 miles — whichever comes first. We also accept extended warranties.'],
  ['How soon can you get to me?','Call 972-589-7804 for the earliest availability. We offer same-day service when it’s available, and any requested time is pending until we confirm it.'],
  ['What if the job is too big for my driveway?','Some repairs need more than a mobile setup. For complex jobs, we offer garage options and will talk you through them.'],
  ['Which vehicles do you work on?','U.S., Asian and European makes, including luxury vehicles, trucks and hybrids.'],
  ['Do you speak Spanish?','Yes. Service is available 24/7 in English and Spanish — sí, hablamos español.'],
  ['Do you work on company vehicles?','Yes. We service small fleets on-site and after hours, with 10% off all fleet work, one monthly invoice and a free first-vehicle check.']
];
$('#faqlist').innerHTML = FAQ.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');

/* booking form (preview only) */
// service tags: tap to pick one or more, mirrored into a hidden field
const TAGS = ['Diagnostics', 'Won’t start', 'Battery or charging', 'Brakes', 'Oil change', 'A/C or heating', 'Engine', 'Fleet', 'Other'];
$('#tags').innerHTML = TAGS.map(t => `<button type="button" class="tag-b" aria-pressed="false">${esc(t)}</button>`).join('');
const syncTags = () => { $('#f-svc').value = [...document.querySelectorAll('.tag-b[aria-pressed="true"]')].map(b => b.textContent).join(', '); };
$('#tags').addEventListener('click', e => {
  const b = e.target.closest('.tag-b'); if (!b) return;
  b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); syncTags();
});
$('#f-date').min = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, ok = $('#ok');
  const bad = [...f.querySelectorAll('[required]')].find(x => x.type === 'checkbox' ? !x.checked : !x.value.trim());
  if (bad) { bad.focus(); ok.className = 'ok show'; ok.style.background = '#d1202b1a'; ok.style.borderColor = 'var(--red)'; ok.textContent = 'Please fill in ' + (bad.labels[0]?.textContent.trim().toLowerCase() || 'the highlighted field') + '.'; return; }
  ok.removeAttribute('style'); ok.className = 'ok show';
  ok.textContent = 'Thanks, ' + $('#f-name').value.trim().split(' ')[0] + ' — your request is ready. In this design preview nothing is sent; on the live site it would go straight to the shop for confirmation.';
});

/* scroll motion: things fade up as they come into view, numbers count up, and marked sentences light up word by word */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
// sentences marked data-words are split into words; the split is undone before machine translation, which needs whole sentences
const splitWords = () => document.querySelectorAll('[data-words]').forEach(el => {
  if (el._txt) return;
  el._txt = el.textContent.trim();
  el.innerHTML = el._txt.split(/\s+/).map(w => `<span class="w">${esc(w)}</span>`).join(' ');
});
const joinWords = () => document.querySelectorAll('[data-words]').forEach(el => { if (el._txt) { el.textContent = el._txt; el._txt = ''; } });
(() => {
  const hdr = $('.hdr');
  const onScroll = () => hdr.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, {passive: true}); onScroll();

  if (!('IntersectionObserver' in window) || calm) return;
  document.documentElement.classList.add('motion');

  const items = new Set();
  document.querySelectorAll('[data-rv]').forEach(el => items.add(el));
  document.querySelectorAll('[data-rv-kids]').forEach(box => [...box.children].forEach((el, i) => { el.style.setProperty('--dl', `${Math.min(i, 7) * 80}ms`); items.add(el); }));
  items.forEach(el => el.classList.add('rvx'));

  const countUp = el => {
    const to = +el.dataset.count, t0 = performance.now(), dur = 1200;
    const step = now => {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    e.target.classList.add('in');
    if (e.target.matches('[data-count]')) countUp(e.target);
  }), {threshold: .12, rootMargin: '0px 0px -6% 0px'});

  // word-by-word: each sentence lights up as it travels up the screen
  if (localStorage.getItem('ms-lang') !== 'es') splitWords();
  let raf = 0;
  const words = () => {
    raf = 0;
    document.querySelectorAll('[data-words]').forEach(el => {
      const ws = el.querySelectorAll('.w'); if (!ws.length) return;
      const r = el.getBoundingClientRect(), p = (innerHeight * .9 - r.top) / (innerHeight * .5);
      ws.forEach((w, i) => w.classList.toggle('on', i / ws.length < p));
    });
  };
  addEventListener('scroll', () => { raf ||= requestAnimationFrame(words); }, {passive: true});

  whenRevealed(() => {
    items.forEach(el => io.observe(el));
    document.querySelectorAll('[data-count], #map').forEach(el => io.observe(el));
    words();
  });
})();

/* small screens: menu button opens a drop-down panel under the header */
(() => {
  const b = $('.burger'), panel = $('#mpanel'), hdr = $('.hdr');
  if (!b || !panel) return;
  const set = open => {
    b.setAttribute('aria-expanded', open); b.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    panel.hidden = !open; hdr.classList.toggle('menu-open', open);
  };
  b.addEventListener('click', () => set(b.getAttribute('aria-expanded') !== 'true'));
  panel.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { set(false); b.focus(); } });
  matchMedia('(min-width: 1181px)').addEventListener?.('change', e => e.matches && set(false));
})();

/* one-click Spanish: Google's website translator, loaded only when someone asks for it */
(() => {
  const btn = $('#xlate'), txt = btn.querySelector('.xl-txt'), KEY = 'ms-lang';
  // keep brand marks, the live clock and the email address as they are
  document.querySelectorAll('.logo, .mark, .ld-logo, a[href^="mailto:"], .mq strong:not(.tr), #map, .svc-no, .stat-no').forEach(el => { el.translate = false; el.classList.add('notranslate'); });
  let ready = null;
  const load = () => ready ||= new Promise((res, rej) => {
    window.msTranslateInit = () => {
      new google.translate.TranslateElement({pageLanguage: 'en', includedLanguages: 'es', autoDisplay: false}, 'gt');
      res();
    };
    const sc = document.createElement('script');
    sc.src = 'https://translate.google.com/translate_a/element.js?cb=msTranslateInit';
    sc.onerror = () => { ready = null; rej(new Error('translator unavailable')); };
    document.head.append(sc);
  });
  const combo = () => new Promise((res, rej) => {
    let n = 0;
    const t = setInterval(() => {
      const c = document.querySelector('.goog-te-combo');
      if (c && [...c.options].some(o => o.value === 'es')) { clearInterval(t); res(c); }
      else if (++n > 80) { clearInterval(t); rej(new Error('translator did not start')); }
    }, 100);
  });
  const show = lang => {
    const es = lang === 'es';
    txt.textContent = es ? 'English' : 'Español';
    btn.setAttribute('aria-label', es ? 'Show this page in English' : 'Traducir la página al español');
    btn.title = btn.getAttribute('aria-label');
    btn.classList.toggle('on', es);
  };
  const clearCookie = () => {
    const host = location.hostname, past = 'expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    document.cookie = `googtrans=; ${past}`;
    if (host.includes('.')) { document.cookie = `googtrans=; ${past}; domain=${host}`; document.cookie = `googtrans=; ${past}; domain=.${host}`; }
  };
  const toSpanish = async () => {
    btn.classList.add('busy');
    joinWords();
    try {
      await load();
      const c = await combo();
      c.value = 'es'; c.dispatchEvent(new Event('change'));
      localStorage.setItem(KEY, 'es'); show('es');
    } catch (e) {
      alert('Sorry — the translator could not load. Please check your connection and try again.');
    } finally { btn.classList.remove('busy'); }
  };
  const toEnglish = () => {
    localStorage.setItem(KEY, 'en'); show('en');
    // Google's hidden bar has a "Show original" button; use it, or fall back to a clean reload
    let restore = null;
    for (const f of document.querySelectorAll('iframe.skiptranslate')) {
      try { restore = f.contentDocument.querySelector('[id$=".restore"]'); } catch (e) {}
      if (restore) break;
    }
    clearCookie();
    if (restore) restore.click(); else location.reload();
    if (document.documentElement.classList.contains('motion')) setTimeout(splitWords, 600);
  };
  btn.addEventListener('click', () => {
    if (btn.classList.contains('busy')) return; // a switch is still running
    btn.classList.contains('on') ? toEnglish() : toSpanish();
  });
  if (localStorage.getItem(KEY) === 'es') toSpanish(); else show('en');
})();

/* route lines: the red line draws itself as you scroll, lighting each pin it passes.
   In the mobile-repair section the M&S van rides the line and each stop's card lights up as the van reaches it. */
document.querySelectorAll('[data-route]').forEach(box => {
  const svg = box.querySelector('svg'), base = box.querySelector('.rt-base'), line = box.querySelector('.rt-line');
  const van = box.querySelector('.rt-van'), pins = [...box.querySelectorAll('.rt-pin')];
  const stops = van ? [...document.querySelectorAll('.mob-stop')] : [], cards = van && document.querySelector('.mob-stops');
  const [, , VW, VH] = svg.getAttribute('viewBox').split(' ').map(Number);
  const D = line.getAttribute('d');
  let len = 0, marks = [], idle = 0, raf = 0;
  const draw = () => {
    raf = 0;
    if (!len) return;
    let p = 1;
    if (!calm) {
      if (cards) { // the van reaches the middle pin once a bit more than half of the cards under the line is on screen
        const c = cards.getBoundingClientRect(), mid = marks[Math.floor(marks.length / 2)] || .5;
        p = (innerHeight - c.top) / c.height * (mid / .58);
      } else { const r = box.getBoundingClientRect(); p = (innerHeight * .88 - r.top) / (innerHeight * .62); }
      p = Math.max(0, Math.min(1, p));
    }
    line.style.strokeDashoffset = len * (1 - p);
    pins.forEach((pin, i) => { if (p >= marks[i] - .004) { pin.classList.add('on'); stops[i]?.classList.add('on'); } });
    if (van) { const at = line.getPointAtLength(len * p); van.style.left = `${at.x}px`; van.style.top = `${at.y}px`; }
  };
  // the path is redrawn in real pixels for the current width, so its length and the pin positions are exact
  const lay = () => {
    const W = box.clientWidth, H = box.clientHeight;
    if (!W || !H) return;
    let k = 0;
    const d = D.replace(/-?\d+(\.\d+)?/g, n => ((k++ % 2 ? H / VH : W / VW) * n).toFixed(1));
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.removeAttribute('preserveAspectRatio');
    base.setAttribute('d', d); line.setAttribute('d', d);
    len = line.getTotalLength();
    marks = pins.map(pin => {
      const x = pin.dataset.x / VW * W; let lo = 0, hi = len;
      for (let i = 0; i < 22; i++) { const mid = (lo + hi) / 2; line.getPointAtLength(mid).x < x ? lo = mid : hi = mid; }
      const at = line.getPointAtLength(lo); pin.style.left = `${at.x}px`; pin.style.top = `${at.y}px`;
      return lo / len;
    });
    line.style.strokeDasharray = len;
    draw();
  };
  lay();
  if ('ResizeObserver' in window) new ResizeObserver(lay).observe(box); else addEventListener('resize', lay);
  addEventListener('scroll', () => {
    raf ||= requestAnimationFrame(draw);
    if (van && !calm) { van.classList.add('moving'); clearTimeout(idle); idle = setTimeout(() => van.classList.remove('moving'), 160); }
  }, {passive: true});
});

/* hero: the background clip loads only for visitors who haven't asked for less motion or data; it stops while off screen and can be paused */
(() => {
  const v = $('.hero-video'), btn = $('.hero-pause'); if (!v) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return; // the still frame stays
  v.src = matchMedia('(max-width: 700px)').matches ? v.dataset.sm : v.dataset.lg;
  v.addEventListener('playing', () => v.classList.add('on'), {once: true});
  let paused = false;
  const play = () => v.play().catch(() => {});
  btn.hidden = false;
  btn.addEventListener('click', () => {
    paused = !paused;
    paused ? v.pause() : play();
    btn.querySelector('use').setAttribute('href', paused ? '#i-play' : '#i-pause');
    btn.querySelector('span').textContent = paused ? 'Play video' : 'Pause video';
  });
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { if (!paused) e.isIntersecting ? play() : v.pause(); }).observe(v);
  else play();
})();

/* how it works: the four steps light up in turn while the line under them fills; pointing at a step jumps to it */
(() => {
  const box = $('.how-steps'), bar = $('.how-line'); if (!box || !bar) return;
  const steps = [...box.children], dots = [...bar.querySelectorAll('span')], n = steps.length;
  const set = i => { steps.forEach((el, k) => el.classList.toggle('on', k === i)); dots.forEach((el, k) => el.classList.toggle('on', k <= i)); };
  if (!('IntersectionObserver' in window) || calm) { set(0); return; }
  const STEP = 2600;
  let i = 0, timer = 0, seen = false;
  const fill = (p, ms) => { bar.style.setProperty('--t', `${ms}ms`); bar.style.setProperty('--p', p); };
  const run = () => {
    clearTimeout(timer);
    if (!seen) return;
    if (i >= n) { i = 0; fill(0, 0); bar.offsetWidth; } // start over with no backwards animation
    set(i); fill((i + 1) / n, STEP);
    timer = setTimeout(() => { i++; run(); }, STEP + (i === n - 1 ? 1400 : 0));
  };
  steps.forEach((el, k) => el.addEventListener('pointerenter', () => { if (k === i) return; i = k; fill(k / n, 0); bar.offsetWidth; run(); }));
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; seen ? run() : clearTimeout(timer); }, {threshold: .3}).observe(box);
})();

/* pricing: three tabs, one panel showing. The tabs change by themselves every few seconds while the section is on screen
   (a red line fills along the active tab to show it); they wait while the pointer or keyboard focus is on the block.
   Without JavaScript all three panels simply show in a column. */
(() => {
  const pr = $('.pr'); if (!pr) return;
  const tabs = [...pr.querySelectorAll('[role="tab"]')], panels = tabs.map(t => document.getElementById(t.getAttribute('aria-controls')));
  const DWELL = 5000;
  let cur = 0, timer = 0, seen = false, over = false;
  const pick = (i, focus) => {
    cur = i;
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; panels[k].hidden = k !== i; });
    if (focus) tabs[i].focus();
  };
  const auto = () => {
    clearTimeout(timer); pr.classList.remove('run');
    if (calm || !seen || over || pr.matches(':focus-within')) return;
    pr.offsetWidth; pr.classList.add('run'); // restarts the line on the active tab
    timer = setTimeout(() => { pick((cur + 1) % tabs.length); auto(); }, DWELL);
  };
  pr.style.setProperty('--dwell', `${DWELL}ms`);
  pr.classList.add('js'); pick(0);
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => { pick(i); auto(); });
    t.addEventListener('keydown', e => {
      const d = {ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1}[e.key];
      if (d) { e.preventDefault(); pick((i + d + tabs.length) % tabs.length, true); }
    });
  });
  pr.addEventListener('pointerenter', () => { over = true; auto(); });
  pr.addEventListener('pointerleave', () => { over = false; auto(); });
  pr.addEventListener('focusin', auto);
  pr.addEventListener('focusout', () => setTimeout(auto));
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { seen = e.isIntersecting; auto(); }, {threshold: .35}).observe(pr);
})();

/* quick answers: a small scripted helper (no server, no AI). It matches keywords to the facts already on this page,
   checks cities with the same list as the map, and always offers the phone number. */
(() => {
  const fab = $('#chat-open'), panel = $('#chat-panel'); if (!fab || !panel) return;
  const log = $('#chat-log'), chips = $('#chat-chips'), form = $('#chat-form'), input = $('#chat-in');
  const CALL = ['call'], TEL = '972-589-7804';
  // checked in this order; the first match answers
  const BOT = [
    {k: 'stuck', re: /won.?t (start|crank|turn)|no.?start|dead|stuck|strand|broke|break.?down|emergenc|urgent|accident|jump|asap|right now/,
      a: `Sorry you’re stuck. If you’re somewhere unsafe, get to a safe place first, and call 911 if you’re in danger. For urgent help call us any time at ${TEL}. We’re available 24/7 and can diagnose a no-start where the car is parked.`,
      acts: [CALL, ['go', '#book', 'Send a priority request', 'Urgent — ']]},
    {k: 'spanish', re: /spanish|espa[nñ]ol|habla|hola|ingles/,
      a: `Sí, hablamos español. Llámenos al ${TEL}, las 24 horas. You can also switch this whole page to Spanish.`, acts: [['es'], CALL]},
    {k: 'warranty', re: /warrant|guarant/,
      a: 'Parts are covered for 24 months or 24,000 miles, and labor for 12 months or 12,000 miles, whichever comes first. We also accept extended warranties.', acts: [['go', '#pricing', 'Pricing and warranty']]},
    {k: 'price', re: /pric|cost|how much|fee|charg|\$|quote|estimat|cheap|expens|pay/,
      a: 'The diagnostic fee is $120. We waive it when we complete the repair and provide both the parts and the labor. Repair prices depend on the job, so we find the cause first and then quote.', acts: [['go', '#pricing', 'See pricing'], CALL]},
    {k: 'book', re: /book|appoint|schedul|reserv|visit|come out|availab/,
      a: `Send your vehicle, address and preferred time with the booking form and we’ll follow up to confirm. For the earliest availability, call ${TEL}.`, acts: [['go', '#book', 'Open the booking form'], CALL]},
    {k: 'fleet', re: /fleet|company (car|van|vehicle)|business|work vans?/,
      a: 'Yes. We service small fleets on-site and after hours, with 10% off all fleet work, one monthly invoice and a free first-vehicle check.', acts: [['go', '#fleet', 'Fleet services']]},
    {k: 'area', re: /area|where|city|cities|come to|location|miles|zip|travel|near|cover|serve|far/,
      a: 'We serve Dallas, Garland, Plano, Richardson, Frisco, Carrollton and nearby areas within 30 miles of Garland (ZIP 75040). Type your city and I’ll check it.', acts: [['go', '#area', 'See the map']]},
    {k: 'makes', re: /make|model|brand|toyota|honda|ford|chev|bmw|merced|nissan|hyundai|kia|lexus|audi|vw|volks|jeep|dodge|tesla|truck|luxury|europ|asian|import/,
      a: 'We work on U.S., Asian and European makes, including luxury vehicles, trucks and hybrids.'},
    {k: 'garage', re: /garage|shop|too big|complex|major/,
      a: 'Some repairs need more than a mobile setup. For complex jobs we offer garage options and will talk you through them.'},
    {k: 'services', re: /service|repair|fix|brake|oil|batter|alternator|starter|engine|transmi|a\/?c\b|air con|heat|cool|radiator|suspens|steer|fuel|diagnos|check.?engine|inspect|hybrid|electric|noise|leak|light/,
      a: 'We handle 17 services: diagnostics and no-start calls, batteries, starters and alternators, oil changes, A/C and cooling, brakes, suspension, engine, transmission and fuel systems.', acts: [['go', '#services', 'See all 17 services'], ['go', '#problem', 'Find my problem']]},
    {k: 'hours', re: /hour|open|close|when|time|night|weekend|sunday|saturday|holiday|24|today|soon|fast|quick/,
      a: `We’re available 24/7, day or night, every day, with same-day service when it’s available. Call ${TEL} for the earliest time.`, acts: [CALL]},
    {k: 'human', re: /human|person|someone|talk|speak|call|phone|number|contact|email|mechanic|salah/,
      a: `You can reach us any time at ${TEL}, or by email at mandsautomechanic@gmail.com.`, acts: [CALL]},
    {k: 'hello', re: /^(hi|hello|hey|yo|good (morning|afternoon|evening))\b/, a: 'Hi! Ask me about prices, hours, the warranty, or whether we come to your city.'},
    {k: 'thanks', re: /thank|thx|great|perfect|awesome|^ok/, a: `You’re welcome. If anything else comes up, ask here or call ${TEL}.`}
  ];
  const CHIPS = [['My car won’t start', 'stuck'], ['Prices', 'price'], ['Do you come to my city?', 'area'], ['Hours', 'hours'], ['Warranty', 'warranty'], ['Book a visit', 'book'], ['Español', 'spanish']];
  const scroll = () => { log.scrollTop = log.scrollHeight; };
  const actHtml = acts => !acts ? '' : `<div class="chat-acts">${acts.map(([t, href, label, issue]) =>
    t === 'call' ? `<a class="chat-act red" href="tel:+19725897804"><svg class="i"><use href="#i-phone"/></svg>Call ${TEL}</a>` :
    t === 'es' ? `<button class="chat-act" type="button" data-es>Ver la página en español</button>` :
    `<a class="chat-act" href="${href}" data-go${issue ? ` data-issue="${esc(issue)}"` : ''}>${esc(label)}</a>`).join('')}</div>`;
  const say = (text, who, acts) => {
    const el = document.createElement('div');
    el.className = `chat-m ${who}`;
    el.innerHTML = esc(text) + (who === 'bot' ? actHtml(acts) : '');
    log.append(el); scroll();
    return el;
  };
  const reply = (text, acts) => {
    const dots = document.createElement('div');
    dots.className = 'chat-m bot'; dots.innerHTML = '<span class="chat-dots" aria-label="Typing"><i></i><i></i><i></i></span>';
    log.append(dots); scroll();
    setTimeout(() => { dots.remove(); say(text, 'bot', acts); }, 520);
  };
  // a city named anywhere in the message gets the same distance check as the map's own checker
  const cityAnswer = q => {
    const c = CITIES.filter(x => new RegExp(`\\b${x[0].toLowerCase()}\\b`).test(q)).sort((a, b) => b[0].length - a[0].length)[0];
    if (!c) return null;
    const d = Math.round(miles(c[1], c[2])), go = [['go', '#book', 'Book a visit'], CALL];
    if (d <= 25) return [`${c[0]} is about ${d === 0 ? 'zero' : d} miles from our Garland base, inside our service area. We’ll confirm your exact address when you book.`, go];
    if (d <= 30) return [`${c[0]} is about ${d} miles out, near the edge of our area. Call and we’ll confirm your address.`, [CALL]];
    return [`${c[0]} is about ${d} miles away, outside our mobile area. Call us and we’ll talk it through.`, [CALL]];
  };
  const answer = raw => {
    const q = raw.toLowerCase().trim();
    const city = cityAnswer(q);
    const hit = BOT.find(b => b.re.test(q));
    if (city && (!hit || hit.k === 'area' || hit.k === 'hours' || hit.k === 'hello')) return reply(...city);
    if (hit) return reply(hit.a, hit.acts);
    reply(`I don’t have an answer for that one. The quickest way is a call to ${TEL}, or send a request and we’ll follow up.`, [CALL, ['go', '#book', 'Send a request']]);
  };
  const ask = text => { say(text, 'me'); answer(text); };
  chips.innerHTML = CHIPS.map(([t, k]) => `<button type="button" data-k="${k}">${esc(t)}</button>`).join('');
  chips.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const hit = BOT.find(x => x.k === b.dataset.k);
    say(b.textContent, 'me'); reply(hit.a, hit.acts);
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const text = input.value.trim(); if (!text) return;
    input.value = ''; ask(text);
  });
  let greeted = false;
  const open = on => {
    panel.hidden = !on; fab.setAttribute('aria-expanded', on);
    if (on) {
      if (!greeted) { greeted = true; say('Hi! I’m the M&S quick-answer helper. I can answer common questions, check whether we cover your city and point you to booking. What do you need?', 'bot'); }
      if (matchMedia('(min-width: 701px)').matches) input.focus({preventScroll: true});
      scroll();
    } else fab.focus({preventScroll: true});
  };
  fab.addEventListener('click', () => open(true));
  panel.querySelector('.chat-x').addEventListener('click', () => open(false));
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') open(false); });
  log.addEventListener('click', e => {
    if (e.target.closest('[data-es]')) { $('#xlate').click(); return; }
    if (e.target.closest('[data-go]')) { panel.hidden = true; fab.setAttribute('aria-expanded', 'false'); } // step aside so the section is visible
  });
})();

/* hero booking card: a short start that hands over to the full form with the answers filled in.
   A city page can also link here with ?city=…&svc=… to prefill the form. */
(() => {
  const q = $('#quick'); if (!q) return;
  q.addEventListener('click', e => { const b = e.target.closest('.hb-chip'); if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });
  q.addEventListener('submit', e => {
    e.preventDefault();
    const chips = [...q.querySelectorAll('.hb-chip')], tags = [...document.querySelectorAll('.tag-b')];
    const picked = chips.filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.textContent);
    if (picked.length) { tags.forEach(t => t.setAttribute('aria-pressed', picked.includes(t.textContent))); syncTags(); }
    const zip = $('#q-zip').value.trim(), phone = $('#q-phone').value.trim();
    if (zip) $('#f-addr').value = zip;
    if (phone) $('#f-phone').value = phone;
    $('#book').scrollIntoView();
    setTimeout(() => $('#f-name').focus({preventScroll: true}), 600);
  });
  const qs = new URLSearchParams(location.search), city = (qs.get('city') || '').slice(0, 40), svc = (qs.get('svc') || '').slice(0, 60);
  if (city) $('#f-addr').value = `${city}, TX`;
  if (svc) $('#f-issue').value = `${svc} — `;
})();
}
