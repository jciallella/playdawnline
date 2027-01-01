const $ = (s, r = document) => r.querySelector(s), D = 'assets/img/dl/', still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const near = (el, fn, m = '300px') => { const o = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { o.disconnect(); fn(); } }, { rootMargin: m }); o.observe(el); };
const seen = (el, st) => new IntersectionObserver((e) => (st.on = e[0].isIntersecting)).observe(el);

/* ---------- nav ---------- */
const nav = $('#nav');
const onScroll = () => { nav.classList.toggle('on', scrollY > 60); nav.style.setProperty('--p', Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)).toFixed(4)); };
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const setMenu = (o) => { nav.classList.toggle('open', o); $('#menu').setAttribute('aria-expanded', o); $('#menu').textContent = o ? 'Close' : 'Menu'; };
$('#menu').onclick = () => setMenu(!nav.classList.contains('open')); nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

/* ---------- hero: the dawn comes in from the right and stops short of the words ---------- */
{
  const lit = $('#lit'), cv = $('#embers'), cx = cv.getContext('2d'), st = { on: true }; seen(cv, st);
  const rest = () => (innerWidth > 900 ? 30 : 0); let x = still ? rest() : 104, to = rest(), t0 = performance.now(), P = [];
  if (innerWidth > 900) addEventListener('pointermove', (e) => { if (st.on) to = 14 + (e.clientX / innerWidth) * 34; }, { passive: true });
  const size = () => { cv.width = cv.clientWidth; cv.height = cv.clientHeight; P = Array.from({ length: Math.min(80, cv.width / 16) }, () => ({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: Math.random() * 1.7 + 0.5, v: Math.random() * 0.5 + 0.15, a: Math.random() * 0.6 + 0.2, f: Math.random() * 6 })); }; size(); addEventListener('resize', size);
  const draw = (n) => {
    if (st.on) {
      if (n - t0 > 500) x += (to - x) * (n - t0 < 5000 ? 0.012 : 0.03); lit.style.setProperty('--x', x.toFixed(2) + '%');
      cx.clearRect(0, 0, cv.width, cv.height); const L = (x / 100) * cv.width;
      for (const p of P) { p.y -= p.v; p.x += Math.sin(n / 1400 + p.f) * 0.3 + 0.15; if (p.y < -4) { p.y = cv.height + 4; p.x = Math.random() * cv.width; } const k = p.x > L ? 1 : 0.25; cx.fillStyle = `rgba(255,${170 + p.f * 9 | 0},100,${p.a * k * (0.6 + 0.4 * Math.sin(n / 500 + p.f * 3))})`; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill(); }
    }
    if (!still) requestAnimationFrame(draw);
  };
  if (still) lit.style.setProperty('--x', rest() + '%'); else requestAnimationFrame(draw);
}

/* ---------- the turn: twelve minutes of sky ---------- */
{
  const PH = [[0, 'Dawnline', 'A hard line of gold sweeps the ground. Lamps click off as it passes.'], [1.5, 'Twin day', 'Two suns up. Everything has two shadows.'], [4, 'Eclipse', 'A ship crosses the big sun. Half a minute of copper light.'], [4.5, 'Long gold', 'Low sun, long shadows. Walk behind someone and he sees yours first.'], [6, 'Blue hour', 'The big sun is gone. Lamps come on in a wave.'], [7.5, 'Moon night', 'Moon and stars. The map lights itself.'], [10.5, 'Deep night', 'The darkest stretch. Then a thin gold rim in the east.']];
  // time: zenith, middle, horizon, ground
  const K = [[0, '1a2036', '7a4a3c', 'ffb45e', '1a1014'], [0.9, '2f4a66', 'b98a66', 'ffd08a', '4a2c20'], [2.4, '2f7f97', '7cb6b8', 'f4dcae', '7a4630'], [3.9, '2d7488', '85aea6', 'f6d39a', '744028'], [4.1, '1a1820', '5e3a2a', 'c8743a', '2c1812'], [4.4, '1a1820', '5e3a2a', 'c8743a', '2c1812'], [4.6, '2c5a72', 'c08a5c', 'ffc274', '66341f'], [5.7, '2a3550', 'b0563c', 'ff9040', '431f18'], [6.4, '16254a', '35558c', 'c4685a', '161a2c'], [7.4, '0c1734', '22407a', '5a6ea4', '0d1322'], [8.4, '070d20', '16264c', '3d548c', '090e1a'], [10.4, '060a19', '101c3c', '2c3f70', '070a14'], [11.5, '04060f', '0a1128', '241f3c', '05060d'], [12, '1a2036', '7a4a3c', 'ffb45e', '1a1014']];
  const hex = (h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)), KK = K.map((k) => [k[0], ...k.slice(1).map(hex)]), mix = (a, b, f) => a.map((v, i) => v + (b[i] - v) * f), rgb = (c, a = 1) => `rgba(${c.map((v) => v | 0)},${a})`, cl = (v) => Math.max(0, Math.min(1, v));
  const at = (t) => { let i = 0; while (i < KK.length - 2 && KK[i + 1][0] <= t) i++; const a = KK[i], b = KK[i + 1], f = cl((t - a[0]) / (b[0] - a[0])); return [1, 2, 3, 4].map((j) => mix(a[j], b[j], f)); };
  const cv = $('#sky'), cx = cv.getContext('2d'), dial = $('#dial'), st = { on: false }; seen(cv, st); let W, H, R = [], ST = [], t = 0, hold = 0, last = 0, cur = -1;
  let sd = 7; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  const ridge = (n, amp, base, mesa) => { const o = []; let y = 0, flat = 0; for (let i = 0; i <= n; i++) { if (flat-- <= 0) { y = (rnd() - 0.35) * amp; flat = mesa ? 2 + rnd() * 9 : 1; } o.push(base - y - rnd() * amp * 0.08); } return o; };
  const size = () => { const d = Math.min(1.5, devicePixelRatio); W = cv.width = cv.clientWidth * d; H = cv.height = cv.clientHeight * d; sd = 7; R = [ridge(90, 0.13, 0.63, 1), ridge(70, 0.1, 0.68, 1), ridge(46, 0.05, 0.745, 0)]; ST = Array.from({ length: 170 }, () => [rnd(), rnd() * 0.62, rnd() * 1.3 + 0.4, rnd() * 6]); draw(); };
  const orb = (x, y, r, c, g, a) => { if (a <= 0) return; const G = cx.createRadialGradient(x, y, r * 0.4, x, y, r * g); G.addColorStop(0, rgb(c, 0.75 * a)); G.addColorStop(0.2, rgb(c, 0.24 * a)); G.addColorStop(1, rgb(c, 0)); cx.fillStyle = G; cx.fillRect(x - r * g, y - r * g, r * g * 2, r * g * 2); cx.fillStyle = rgb(mix(c, [255, 255, 255], 0.62), a); cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fill(); };
  const arc = (a, b, h, sx = 0.94, ex = 0.1) => { const f = (t - a) / (b - a); return [W * (sx + (ex - sx) * f), H * (0.7 - Math.sin(Math.PI * f) * h), f]; };
  function draw() {
    if (!W) return; const [z, m, h, g] = at(t), hz = H * 0.7, night = cl((t - 6.4) / 1.2) * cl((12 - t) / 0.7), G = cx.createLinearGradient(0, 0, 0, hz);
    G.addColorStop(0, rgb(z)); G.addColorStop(0.62, rgb(m)); G.addColorStop(1, rgb(h)); cx.fillStyle = G; cx.fillRect(0, 0, W, H);
    if (night > 0) for (const s of ST) { cx.fillStyle = `rgba(230,238,255,${night * (0.35 + 0.35 * Math.sin(last / 700 + s[3]))})`; cx.fillRect(s[0] * W, s[1] * H, s[2] * 1.6, s[2] * 1.6); }
    const u = Math.min(W, H * 1.5);
    let [x, y, f] = arc(-0.25, 6.08, 0.5); if (f > 0 && f < 1) { const e = t > 4 && t < 4.45 ? 1 : 0; orb(x, y, u * 0.044, [255, 190, 96], 9, e ? 0.5 : 1);
      const q = (t - 4.22) / 0.42; if (Math.abs(q) < 1.6) { const px = x - q * u * 0.34, s = u * 0.13; cx.fillStyle = '#0c0b10'; cx.beginPath(); cx.moveTo(px - s, y + s * 0.03); cx.lineTo(px - s * 0.42, y - s * 0.13); cx.lineTo(px + s * 0.12, y - s * 0.24); cx.lineTo(px + s * 0.55, y - s * 0.2); cx.lineTo(px + s, y - s * 0.02); cx.lineTo(px + s * 0.8, y + s * 0.09); cx.lineTo(px + s * 0.3, y + s * 0.11); cx.lineTo(px + s * 0.16, y + s * 0.22); cx.lineTo(px - s * 0.14, y + s * 0.13); cx.closePath(); cx.fill(); cx.strokeStyle = 'rgba(138,217,37,.75)'; cx.lineWidth = Math.max(1, u * 0.0014); cx.stroke(); } }
    [x, y, f] = arc(1.3, 7.7, 0.4); if (f > 0 && f < 1) orb(x, y, u * 0.013, [150, 195, 255], 13, 0.95);
    [x, y, f] = arc(7.3, 11, 0.42); if (f > 0 && f < 1) { const r = u * 0.06; cx.globalAlpha = Math.min(1, night + 0.2); orb(x, y, r, [150, 172, 224], 5, 0.8); cx.strokeStyle = 'rgba(196,208,240,.7)'; cx.lineWidth = r * 0.07; cx.beginPath(); cx.ellipse(x, y, r * 1.85, r * 0.4, -0.35, 0.25, Math.PI - 0.25); cx.stroke(); cx.globalAlpha = 1; }
    // the line itself: brightest at first light
    const a = Math.max(cl(1 - t / 1.3), cl((t - 11.4) / 0.6)); if (a > 0) { const L = cx.createLinearGradient(0, 0, W, 0); L.addColorStop(0, 'rgba(255,190,100,0)'); L.addColorStop(0.72, `rgba(255,205,130,${a * 0.8})`); L.addColorStop(0.92, `rgba(255,250,235,${a})`); L.addColorStop(1, `rgba(255,220,150,${a})`); cx.fillStyle = L; const lw = H * 0.006; cx.shadowColor = '#ffae52'; cx.shadowBlur = 40; cx.fillRect(0, hz - H * 0.055, W, lw); cx.shadowBlur = 0; }
    R.forEach((r, i) => { const c = mix(mix(h, g, 0.5 + i * 0.2), [6, 7, 12], 0.12 + i * 0.22); cx.fillStyle = rgb(c); cx.beginPath(); cx.moveTo(0, H); r.forEach((v, j) => cx.lineTo((j / (r.length - 1)) * W, v * H)); cx.lineTo(W, H); cx.fill(); });
    // lamps on the ground at night, off in a wave as the line passes
    for (let i = 0; i < 26; i++) { const lx = ((i * 0.618) % 1), on = cl((t - 6 - (1 - lx) * 1.2) * 5) + cl((lx < 1 - t / 1.4 ? 1 : 0)); if (on <= 0) continue; const X = lx * W, Y = H * (0.765 + ((i * 0.37) % 1) * 0.12), r = H * 0.03; const Q = cx.createRadialGradient(X, Y, 0, X, Y, r); Q.addColorStop(0, `rgba(255,196,110,${0.8 * Math.min(1, on)})`); Q.addColorStop(0.12, `rgba(255,170,80,${0.4 * Math.min(1, on)})`); Q.addColorStop(1, 'rgba(255,150,60,0)'); cx.fillStyle = Q; cx.fillRect(X - r, Y - r, r * 2, r * 2); }
    const B = cx.createLinearGradient(0, H * 0.72, 0, H); B.addColorStop(0, 'rgba(7,8,13,0)'); B.addColorStop(1, 'rgba(7,8,13,.96)'); cx.fillStyle = B; cx.fillRect(0, H * 0.72, W, H * 0.28);
  }
  const say = () => { let i = PH.length - 1; while (PH[i][0] > t) i--; $('#phT').textContent = `${Math.floor(t)}:${String(Math.floor((t % 1) * 60)).padStart(2, '0')}`; if (i !== cur) { cur = i; $('#phN').textContent = PH[i][1]; $('#phP').textContent = PH[i][2]; [...$('#ph').children].forEach((b, j) => b.classList.toggle('on', j === i)); } };
  $('#ph').innerHTML = PH.map((p, i) => `<button style="--n:${(PH[i + 1]?.[0] ?? 12) - p[0]}" data-t="${p[0] + 0.02}"${i === 2 ? ' title="Eclipse" aria-label="Eclipse"' : ''}>${i === 2 ? '●' : p[1]}</button>`).join('');
  const set = (v, u) => { t = v % 12; if (u) hold = performance.now() + 9000; dial.value = t; say(); draw(); };
  dial.oninput = () => set(+dial.value, 1); $('#ph').onclick = (e) => { const b = e.target.closest('button'); if (b) set(+b.dataset.t + 0.18, 1); };
  new ResizeObserver(size).observe(cv); set(still ? 0.6 : 0);
  const loop = (n) => { const d = Math.min(60, n - last); last = n; if (st.on && !document.hidden && n > hold) set(t + d * 0.00026); else if (st.on) draw(); requestAnimationFrame(loop); }; if (!still) requestAnimationFrame(loop);
}

/* ---------- sides ---------- */
const S = {
  aurelian: { n: 'Aurelian', c: 'var(--au)', px: '56%', p: 'Old money in porcelain and gold. Beam guns that never need a magazine.', m: 'melee_knife', ml: 'Gilded knife' },
  ironwake: { n: 'Ironwake', c: 'var(--iw)', px: '48%', p: 'Rail barons and hot steel. Guns that hit like freight.', m: 'melee_shovel', ml: 'Trench shovel' },
  choir: { n: 'Choir', c: 'var(--ch)', px: '50%', p: 'Aliens. Everything they carry was grown, not built.', m: 'melee_claw', ml: 'Thorn claw' } };
$('#tri').innerHTML = Object.entries(S).map(([k, s]) => `<a class="sd" href="#arsenal" data-f="${k}" style="--c:${s.c};--px:${s.px}"><img class="p" src="${D}side_${k}.webp" alt="${s.n} soldier" loading="lazy"><span class="c"><img class="mk" src="assets/img/faction_${k}.svg" alt=""><h3>${s.n}</h3><p>${s.p}</p><span class="m"><img src="${D}${s.m}.webp" alt="${s.ml}" loading="lazy"></span></span></a>`).join('');

/* ---------- armory (names, prices and lines as in the game's own Armory) ---------- */
const NEW = new Set(['Candle', 'Lance', 'Parhelion', 'Hammerdown', 'Smelter', 'Gilded knife', 'Trench shovel', 'Thorn claw']);
const G = {
  aurelian: [['Candle', 'Sidearm', 0, 'Ten shots, then it vents.'], ['Vesper', 'SMG', 1250, 'Sprays fast up close. Light on your feet.'], ['Lattice', 'Shotgun', 1100, 'One blast clears a doorway. Short reach.'], ['Glint', 'Rifle', 1800, 'Accurate bursts at any range. The all-rounder.'], ['Bastion', 'Heavy', 2900, 'Holds a lane for a long time. Slow to move.'], ['Lance', 'Marksman', 3100, 'Beam rifle. Double damage to power suits.'], ['Parhelion', 'Special', 2400, 'Lobs a burst of light that blinds.']],
  ironwake: [['Patcher', 'Sidearm', 0, 'A rivet gun with ambitions.'], ['Rivet', 'SMG', 1050, 'Drum-fed. Cheap, loud, wide spread.'], ['Nailer', 'Shotgun', 1300, 'Brutal up close.'], ['Hammerdown', 'Heavy rifle', 2200, 'Hits hard, kicks hard.'], ['Smelter', 'Heavy', 2700, 'Short stream of slag. Leaves the ground burning.'], ['Longbore', 'Marksman', 3800, 'One heavy shot. Double damage to power suits.'], ['Breacher', 'Special', 2300, 'Sticky charges. Twice as hard on power suits.']],
  choir: [['Cradle', 'Sidearm', 0, 'Loaded with living seeds.'], ['Swarm', 'SMG', -1, 'Seeker spores that curve to your target.'], ['Hum', 'Shotgun', 900, 'Wide spread, close range.'], ['Choral', 'Rifle', 2000, 'Fast fire, easy to control.'], ['Mycel', 'Heavy', 2800, 'Fires faster the longer you hold.'], ['Quill', 'Marksman', 2500, 'Long, precise shots.'], ['Brood', 'Special', 2200, 'Sprouts a chitin barricade.']] };
const ML = { aurelian: 'Porcelain grip, gold blade.', ironwake: 'Digs in, then digs you out.', choir: 'Grown, with light in the cracks.' };
for (const k in G) G[k].push([S[k].ml, 'Melee', 0, ML[k]]);
const SH = 'assets/img/shots/', slug = (n) => n.toLowerCase().replace(/ /g, '_');
const sideBtns = (el, list, fn) => { el.innerHTML = list.map(([k, n, c, ic]) => `<button data-f="${k}" style="--c:${c}" aria-pressed="false">${ic ? `<img src="${ic}" alt="">` : ''}${n}</button>`).join(''); el.onclick = (e) => { const b = e.target.closest('button'); if (b) fn(b.dataset.f); }; return (k) => [...el.children].forEach((b) => b.setAttribute('aria-pressed', b.dataset.f === k)); };
const IC = (k) => `assets/img/faction_${k}.svg`, B3 = Object.entries(S).map(([k, s]) => [k, s.n, s.c, IC(k)]);
{
  // Every weapon is photographed twice, sun on the left and sun on the right. The mouse slides between the two, so the light really moves over the gun.
  let f = 'aurelian', i = 0, tk = 0; const START = { aurelian: 5, ironwake: 4, choir: 7 }, stg = $('#stage'), box = $('#shots'), st = { on: false }; seen(stg, st);
  const small = matchMedia('(max-width:900px)'), src = (g, s) => `${SH}${slug(g[0])}_${s}${small.matches ? '_m' : ''}.webp`, got = {};
  const get = (g) => (got[src(g, 'l')] ??= Promise.all(['l', 'r'].map((s) => { const m = new Image(); m.src = src(g, s); m.alt = s === 'l' ? g[0] : ''; return m.decode().then(() => m, () => m); })));
  const swap = async (g) => { const me = ++tk, two = await get(g); if (me !== tk) return; const d = document.createElement('div'); d.className = 'shot'; d.append(...two.map((m) => m.cloneNode())); box.append(d); d.offsetWidth; d.classList.add('on'); setTimeout(() => { while (box.children.length > 1 && box.firstChild !== d) box.firstChild.remove(); }, 800); };
  const stage = () => { const g = G[f][i];
    $('#st').innerHTML = `<div><h3>${g[0]}</h3><p>${g[3]}</p></div><div class="pr">${g[2] > 0 ? '$' + g[2].toLocaleString('en-US') : g[2] < 0 ? 'Soon' : 'Always with you'}<small>${g[1]}</small><a class="lnk" href="hangar.html#${slug(g[0])}">Turn it around in 3D</a></div>`;
    [...$('#gl').children].forEach((l, j) => l.firstChild.setAttribute('aria-pressed', j === i)); const ul = $('#gl'); if (ul.scrollWidth > ul.clientWidth) ul.scrollLeft = ul.children[i].offsetLeft - ul.clientWidth / 2 + 80; if (st.near) swap(g); };
  const mark = sideBtns($('#apick'), B3, (k) => side(k));
  const side = (k, idx) => { f = k; i = idx ?? START[k]; $('#arsenal').dataset.f = k; mark(k); $('#gl').innerHTML = G[k].map((g) => `<li><button><span><img src="${SH}${slug(g[0])}_t.webp" alt="" loading="lazy" width="400" height="250">${NEW.has(g[0]) ? '<i class="new" style="font-style:normal">New</i>' : ''}</span><b>${g[0]}</b><small>${g[1]}</small></button></li>`).join(''); stage(); };
  const go = (n) => { i = (n + G[f].length) % G[f].length; stage(); };
  $('#gl').onclick = (e) => { const l = e.target.closest('li'); if (!l) return; go([...$('#gl').children].indexOf(l)); const r = stg.getBoundingClientRect(); if (r.top < -r.height * 0.35) stg.scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' }); };
  $('#gl').addEventListener('pointerover', (e) => { const l = e.target.closest('li'); if (l) get(G[f][[...$('#gl').children].indexOf(l)]); });
  $('#gl').addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); go(i + d); $('#gl').children[i].firstChild.focus(); });
  side('aurelian'); $('#tri').addEventListener('click', (e) => { const a = e.target.closest('.sd'); if (a) side(a.dataset.f); });
  near(stg, () => { st.near = true; swap(G[f][i]); }, '900px');

  // the moving light, and what hangs in the air on each side: gold dust, sparks, spores
  const cv = $('#motes'), cx = cv.getContext('2d'), AIR = { aurelian: [[255, 214, 140], 34, 0.10, 0.05], ironwake: [[255, 138, 48], 46, 0.55, 0.22], choir: [[120, 255, 226], 38, 0.13, 0.10] };
  let lit = 0.3, to = 0.3, mx = 0, my = 0, tx = 0, ty = 0, last = 0, P = [], pf = '', W = 0, H = 0;
  stg.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; const r = stg.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width) * 2 - 1; ty = ((e.clientY - r.top) / r.height) * 2 - 1; to = Math.max(0, Math.min(1, 0.5 + tx * 0.72)); last = performance.now(); }, { passive: true });
  const size = () => { W = cv.width = cv.clientWidth; H = cv.height = cv.clientHeight; pf = ''; }; new ResizeObserver(size).observe(cv);
  const born = (y) => { const z = Math.random(); return { x: Math.random() * W, y: y ?? Math.random() * H, z, r: (z < 0.72 ? 0.8 + z * 1.6 : 5 + (z - 0.72) * 46) * (W / 1600), a: z < 0.72 ? 0.75 : 0.16, s: 0.5 + Math.random(), p: Math.random() * 6.3 }; };
  const loop = (n) => {
    requestAnimationFrame(loop); if (!st.on || document.hidden) return;
    if (n - last > 2600) { to = 0.5 + Math.sin(n / 2900) * 0.46; tx = Math.sin(n / 4300) * 0.5; ty = 0; }
    lit += (to - lit) * 0.045; mx += (tx - mx) * 0.04; my += (ty - my) * 0.04; box.style.setProperty('--lit', lit.toFixed(3)); box.style.setProperty('--mx', mx.toFixed(3)); box.style.setProperty('--my', my.toFixed(3));
    if (!W) return; const [c, k, up, side] = AIR[f]; if (pf !== f) { pf = f; P = Array.from({ length: k }, () => born()); }
    cx.clearRect(0, 0, W, H);
    for (const p of P) { p.y -= up * p.s * (0.5 + p.z) * (H / 700); p.x += Math.sin(n / 1500 + p.p) * side * (1 + p.z) + mx * p.z * 0.12; if (p.y < -30) Object.assign(p, born(H + 20)); const w = p.a * (0.55 + 0.45 * Math.sin(n / 620 * p.s + p.p * 3)), G2 = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2); G2.addColorStop(0, `rgba(${c},${w})`); G2.addColorStop(p.z < 0.72 ? 0.35 : 0.8, `rgba(${c},${w * 0.6})`); G2.addColorStop(1, `rgba(${c},0)`); cx.fillStyle = G2; cx.beginPath(); cx.arc(p.x, p.y, p.r * 2, 0, 7); cx.fill(); }
  };
  if (!still) requestAnimationFrame(loop);
}
{
  const el = $('#gear'); el.innerHTML = [['frag', 'Frag', 'Fire and shrapnel'], ['flashbang', 'Flashbang', 'Whites out anyone looking'], ['smoke', 'Smoke', 'Cuts a sightline'], ['vest', 'Body armor', 'Takes the first hits'], ['cut_kit', 'Cut kit', 'Cuts an uplink faster'], ['charge_cell', 'Charge cell', 'Feeds your suit charge'], ['gun_pod', 'Gun pod', 'Your order, from the sky'], ['suit_pod', 'Suit pod', 'Brings your power suit'], ['supply_pod', 'Supply pod', 'Ammo and gear'], ['supply_crate', 'Supply crate', 'First hands get it'], ['suit_bay', 'Suit bay', 'Change suit, restock'], ['med_station', 'Med station', 'Patch up']].map(([h, n, p]) => `<a href="hangar.html#${h}"><img src="${SH}${h}_l.webp" alt="" loading="lazy" width="840" height="1120"><img src="${SH}${h}_r.webp" alt="" loading="lazy" width="840" height="1120"><span><b>${n}</b><small>${p}</small></span></a>`).join('');
  document.querySelectorAll('.gh .arrow').forEach((b, i) => (b.onclick = () => el.scrollBy({ left: (i ? 1 : -1) * el.clientWidth * 0.7, behavior: still ? 'auto' : 'smooth' })));
}

/* ---------- skins ---------- */
{
  // [picture, name, side, width / height of the picture, size, the side of a mech]. Finished 3D models only (Jack 12-25).
  // Every figure is photographed twice, sun on the left (_l) and on the right (_r), with its own shadow and reflection. The mouse slides between the two.
  const K = [['au_glasswright', 'Glasswright', 'au', 0.5046, 0.86], ['au_checkmate', 'Checkmate', 'au', 0.5184, 0.9], ['au_indigo_enamel', 'Indigo Enamel', 'au', 0.49, 0.86], ['au_dune_pilgrim', 'Dune Pilgrim', 'au', 0.4923, 0.88], ['au_chana', 'Chana', 'au', 0.5138, 0.86], ['au_couture', 'Ivory Couture', 'au', 0.5115, 0.86], ['au_whitegold', 'White and Gold', 'au', 0.5383, 0.9],
    ['iw_premium_woman', 'Ember Widow', 'iw', 0.5727, 0.87], ['iw_emberglass', 'Emberglass', 'iw', 0.5375, 0.9], ['iw_railcrew', 'Rail Crew', 'iw', 0.5168, 0.86], ['iw_bee', 'Ironwake Bee', 'iw', 0.5176, 0.86], ['iw_lamplight', 'Lamplight', 'iw', 0.5184, 0.86], ['iw_bladesmith', 'Bladesmith', 'iw', 0.5375, 0.9],
    ['ch_reliquary', 'Reliquary', 'ch', 0.5077, 0.88], ['ch_haymaker', 'Haymaker', 'ch', 0.5145, 0.9], 
    ['au_mech_scepter', 'Scepter', 'me', 0.8622, 0.79, 'Aurelian'], ['iw_mech_steamhammer', 'Steamhammer', 'me', 0.7534, 0.79, 'Ironwake'], ['ch_mech_thornback', 'Thornback', 'me', 0.9066, 0.8, 'Choir'], ['au_mech_mantle', 'Mantle', 'me', 1.0528, 0.72, 'Aurelian'],
    ['iw_mech_ironbraid', 'Dynamo', 'me', 0.9472, 0.74, 'Ironwake'], ['ch_mech_chrysalis', 'Chrysalis', 'me', 0.791, 0.72, 'Choir'], ['au_mech_fanaticus_sunburst', 'Pearl Sunburst', 'me', 0.7243, 0.79, 'Aurelian'], ['iw_mech_boiler', 'Boiler', 'me', 0.804, 0.66, 'Ironwake'],
    ['ch_mech_mantis', 'Mantis', 'me', 0.7841, 0.7, 'Choir'], ['au_mech_coronet', 'Coronet', 'me', 0.8821, 0.74, 'Aurelian'], ['iw_mech_emberglass', 'Emberglass', 'me', 0.7006, 0.79, 'Ironwake'], ['ch_mech_reliquary', 'Reliquary', 'me', 0.5888, 0.71, 'Choir'],
    ['au_mech_glasswright', 'Glasswright', 'me', 0.5957, 0.71, 'Aurelian'], ['au_mech_surveyor_regent', 'Surveyor Regent', 'me', 0.6141, 0.66, 'Aurelian']];
  const C = { au: ['Aurelian', 'var(--au)', 'aurelian'], iw: ['Ironwake', 'var(--iw)', 'ironwake'], ch: ['Choir', 'var(--ch)', 'choir'], me: ['Mechs', '#f0b45c', 'field'] };
  const P = 'assets/img/shots/', line = $('#line'), sets = $('#sets'), row = $('#row'), dlg = $('#look'), small = Math.min(innerWidth, innerHeight) * devicePixelRatio < 1000 ? 'm' : ''; let cur = [], at = 0;
  sets.innerHTML = Object.keys(C).map((k) => `<img data-k="${k}" alt="">`).join('');
  const fig = (s, alt) => ['l', 'r'].map((t, i) => `<img src="${P}sk_${s[0]}_${t}${small}.webp" alt="${i ? '' : alt}" loading="lazy" draggable="false">`).join('');
  const fit = () => line.classList.toggle('fit', row.scrollWidth <= row.clientWidth + 2);
  const mark = sideBtns($('#spick'), Object.entries(C).map(([k, v]) => [k, v[0], v[1]]), (k) => show(k));
  const show = (k) => { mark(k); $('#skins h2').textContent = k === 'me' ? 'Pick a mech' : 'Pick a skin'; $('#skins').style.setProperty('--side', C[k][1]); dlg.style.setProperty('--side', C[k][1]); cur = K.filter((s) => s[2] === k);
    for (const i of sets.children) { if (i.dataset.k === k && !i.src) i.src = `${P}set_${C[k][2]}.webp`; i.classList.toggle('on', i.dataset.k === k); }
    row.innerHTML = cur.map((s, i) => `<button class="fg" style="--i:${i};--h:${s[4]};--ar:${s[3]};--w:calc(var(--lh)*var(--fh,.88)*${(s[3] * s[4]).toFixed(3)})"><i>${fig(s, s[1])}</i><span>${s[1]}<small>${s[5] ? s[5] + ' mech' : 'Skin'}</small></span></button>`).join(''); row.scrollLeft = 0; requestAnimationFrame(fit); };
  const open = (i) => { at = (i + cur.length) % cur.length; const s = cur[at]; $('#fs').innerHTML = `<img class="bg" src="${P}set_${C[s[2]][2]}.webp" alt=""><i style="--ar:${s[3]}">${fig(s, s[1])}</i>`; $('#lkN').textContent = s[1]; $('#lkP').textContent = s[5] ? s[5] + ' mech' : C[s[2]][0] + ' skin'; if (!dlg.open) dlg.showModal(); };
  row.onclick = (e) => { const b = e.target.closest('.fg'); if (b) open([...row.children].indexOf(b)); };
  dlg.onclick = (e) => { const b = e.target.closest('button'); if (b?.dataset.d) open(at + +b.dataset.d); else if (b || e.target.closest('#fs')) dlg.close(); };
  dlg.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') open(at + 1); if (e.key === 'ArrowLeft') open(at - 1); });
  document.querySelectorAll('#line .arrow').forEach((b, i) => (b.onclick = () => row.scrollBy({ left: (i ? 1 : -1) * row.clientWidth * 0.7, behavior: still ? 'auto' : 'smooth' })));
  // the light: follows the mouse, sways by itself without one
  const st = { on: false }; seen(line, st); let to = 0.5, now = 0.5, mx = 0, tx = 0, last = -1e9;
  const move = (e) => { if (e.pointerType === 'touch') return; tx = (e.clientX / innerWidth) * 2 - 1; to = Math.max(0, Math.min(1, 0.5 + tx * 0.65)); last = performance.now(); };
  line.addEventListener('pointermove', move, { passive: true }); dlg.addEventListener('pointermove', move, { passive: true }); addEventListener('resize', fit, { passive: true });
  if (!still) { const l = (n) => { if (st.on || dlg.open) { if (n - last > 2600) { to = 0.5 + Math.sin(n / 1900) * 0.45; tx *= 0.98; } now += (to - now) * 0.07; mx += (tx - mx) * 0.06; for (const el of [line, dlg]) { el.style.setProperty('--lit', now.toFixed(3)); el.style.setProperty('--mx', mx.toFixed(3)); } } requestAnimationFrame(l); }; requestAnimationFrame(l); }
  show('au');
}

/* ---------- maps ---------- */
{
  const c = $('#cmp'), r = $('input', c), set = (v) => c.style.setProperty('--x', v + '%'); let touched = false; r.oninput = () => { touched = true; set(r.value); };
  const st = { on: false }; seen(c, st); if (!still) { const l = (n) => { if (touched) return; if (st.on) { const v = 50 + Math.sin(n / 2100) * 24; set(v); r.value = v; } requestAnimationFrame(l); }; requestAnimationFrame(l); }
  const M = [['dawn', 'The Dawn Runner', 'Free for all, 15 players', 'A train as fast as the sun. Tunnel ahead? Get below the yellow line.'], ['low', 'Low Water', '6 v 6 v 6', 'The sea leaves. You fight on the harbor floor. A horn blows, and it comes back.'], ['giant', 'The Sleeping Giant', '6 v 6 v 6', 'The roads run through his head, his chest and his drill arm.'], ['zenith', 'Zenith', '6 v 6 v 6', 'A beam of light turns above the city. It is a bridge, to two roofs at a time.'], ['anchor', 'The Anchor', '6 v 6 v 6', 'The foot of a space elevator. The cable goes up through the middle of everything.'], ['hollow', 'Sporefall', 'Free for all, 15 players', 'A rainforest in a hole in the mountain. No sides, no friends.']];
  const I = $('#mvi'), N = $('#mvn'); I.innerHTML = M.map((m) => `<img alt="${m[1]}" data-s="${D}mp_${m[0]}.webp">`).join(''); N.innerHTML = M.map((m) => `<button><img src="${D}mp_${m[0]}_s.webp" alt="" loading="lazy" width="480" height="270"><b>${m[1]}</b></button>`).join('');
  const ld = (i) => { const m = I.children[i]; if (!m.src) m.src = m.dataset.s; }, go = (i) => { ld(i); [...I.children].forEach((m, k) => m.classList.toggle('on', k === i)); [...N.children].forEach((b, k) => b.setAttribute('aria-pressed', k === i)); $('#mvt').innerHTML = `<small>${M[i][2]}</small><h3>${M[i][1]}</h3><p>${M[i][3]}</p>`; ld((i + 1) % M.length); };
  N.onclick = (e) => { const b = e.target.closest('button'); if (b) go([...N.children].indexOf(b)); }; near($('#mv'), () => go(0), '700px');
}

/* ---------- screens ---------- */
{
  const T = [['Armory', 'ui_armory_iw', 'Buy with one key. You see what your squad is buying too.'], ['You are down', 'ui_down', 'Who got you, with what, and what it pays to get even.'], ['Scores', 'ui_scores', 'The race to 75, and what each side has earned.'], ['Victory', 'ui_victory', 'The winning side takes the screen.'], ['Results', 'ui_results', 'Your match, the best of the match, and what you take home.'], ['Main menu', 'ui_menu', 'Where you wait for the next one.']];
  $('#tabs').innerHTML = T.map((t) => `<button role="tab">${t[0]}</button>`).join(''); $('#scr').innerHTML = T.map((t) => `<img alt="${t[0]} screen" data-s="${D}${t[1]}.webp" width="1600" height="900">`).join('');
  const I = [...$('#scr').children], B = [...$('#tabs').children], load = (i) => { if (I[i] && !I[i].src) I[i].src = I[i].dataset.s; }, show = (i) => { load(i); I.forEach((m, j) => m.classList.toggle('on', j === i)); B.forEach((b, j) => b.setAttribute('aria-selected', j === i)); $('#cap').textContent = T[i][2]; load((i + 1) % T.length); };
  $('#tabs').onclick = (e) => { const i = B.indexOf(e.target.closest('button')); if (i >= 0) show(i); }; near($('#scr'), () => show(0), '700px');
}

/* ---------- 3D ---------- */
near($('#bay3d'), async () => {
  const bar = $('#ld b'), ld = $('#ld'), hint = $('#hint');
  const setFor = (c) => { const n = { '#F2CF70': 'aurelian', '#FF9A4C': 'ironwake', '#6FE6D8': 'choir' }[c] || 'field', b = $('#bset'); let m = b.querySelector(`[data-n=${n}]`); if (!m) { m = new Image(); m.dataset.n = n; m.alt = ''; m.src = `${SH}set_${n}.webp`; b.append(m); m.offsetWidth; } [...b.children].forEach((x) => x.classList.toggle('on', x === m)); };
  try {
    const { mount } = await import('./bay.js?v=3'), ul = $('#bl');
    const bay = mount($('#bay3d'), { progress: (p) => { ld.style.opacity = 1; bar.style.width = p * 100 + '%'; }, done: () => { ld.style.opacity = 0; hint.textContent = 'Drag to turn'; }, fail: () => { ld.style.opacity = 0; hint.textContent = 'This model did not load. Try another.'; }, select: (i, m) => { setFor(m.c); return [...ul.children].forEach((l, j) => l.firstChild.setAttribute('aria-pressed', j === i)); } });
    ul.innerHTML = bay.items.map((m) => `<li><button style="--c:${m.c}">${m.n}<small>${m.s}</small></button></li>`).join(''); ul.onclick = (e) => { const l = e.target.closest('li'); if (l) bay.pick([...ul.children].indexOf(l)); }; bay.pick(0);
  } catch (e) { ld.style.opacity = 0; hint.textContent = '3D needs a browser with WebGL.'; }
}, '500px');

/* ---------- sign-up: the list is kept by our own small service (listEndpoint in config.js), Jack gets a note through FormSubmit ---------- */
{
  const C = window.IC_CONFIG || {}, url = C.listEndpoint, note = C.signupEndpoint, box = $('#signup');
  const from = (new URLSearchParams(location.search).get('from') || '').replace(/[^a-z0-9_-]/gi, '').slice(0, 24);
  if (url && box) {
    box.innerHTML = `<p class="lead" style="margin-inline:auto">Playtest invites go to the list first.</p><form class="sign" novalidate><fieldset class="pick"><legend>What should we write to you about?</legend><label><input type="checkbox" name="topics" value="playtest"><span>Playtest nights</span></label><label><input type="checkbox" name="topics" value="news"><span>Big news</span></label><label><input type="checkbox" name="topics" value="weekend"><span>Bonus weekends</span></label></fieldset><input type="email" name="email" required autocomplete="email" placeholder="Your email" aria-label="Your email"><input type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn">Join the list</button><span class="ok" role="status"></span></form><p class="fine">Leave any time. We never sell or share your address. <a href="privacy.html">Privacy</a></p>`;
    const f = $('.sign', box), ok = $('.ok', f), b = $('button', f);
    f.onsubmit = async (e) => {
      e.preventDefault();
      const topics = [...f.querySelectorAll('[name=topics]:checked')].map((x) => x.value), mail = f.email.value.trim();
      if (!topics.length) { ok.textContent = 'Pick at least one thing to hear about.'; f.querySelector('[name=topics]').focus(); return; }
      if (!f.email.checkValidity() || !mail) { ok.textContent = 'That email address does not look right.'; f.email.focus(); return; }
      b.disabled = true; ok.textContent = 'Sending…';
      try {
        const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: mail, topics, website: f.website.value, source: from || 'front' }) });
        const d = await r.json().catch(() => ({}));
        if (r.status === 429) { ok.textContent = 'That is a lot of sign-ups from one place. Try again tomorrow.'; b.disabled = false; return; }
        if (d.why === 'email') { ok.textContent = 'That email address does not look right.'; b.disabled = false; return; }
        if (!r.ok || !d.ok) throw 0;
        if (note && !f.website.value) fetch(note, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ email: mail, wants: topics.join(', '), _subject: 'Dawnline sign-up', _template: 'table', _captcha: 'false' }) }).catch(() => {});
        thanks();
      } catch (_) { ok.textContent = 'That did not go through. Try again in a minute.'; b.disabled = false; }
    };
    /* The player's own phone or app sends the message, never we */
    function thanks() {
      const link = 'https://www.playdawnline.com/?from=friend', msg = `Dawnline: three armies, six maps, free on PC. Join the list so we get into the playtest together: ${link}`;
      const phone = /Android|iPhone|iPad/i.test(navigator.userAgent), sep = /iPhone|iPad/i.test(navigator.userAgent) ? '&' : '?';
      box.innerHTML = `<h3 class="yes" tabindex="-1">You're on the list.</h3><p class="lead" style="margin-inline:auto">Three armies need squads. Bring yours.</p><div class="squad">${phone ? `<a class="btn" href="sms:${sep}body=${encodeURIComponent(msg)}">Text a friend</a>` : ''}<button class="btn${phone ? ' alt' : ''}" data-copy>Copy the invite</button>${navigator.share ? '<button class="btn alt" data-share>Share</button>' : ''}</div><p class="ok" role="status"></p>`;
      const st = $('.ok', box); $('.yes', box).focus({ preventScroll: true });
      $('[data-copy]', box).onclick = async () => { try { await navigator.clipboard.writeText(msg); st.textContent = 'Copied. Paste it to your friends.'; } catch (_) { st.textContent = link; } };
      const sh = $('[data-share]', box); if (sh) sh.onclick = () => navigator.share({ title: 'Dawnline', text: msg }).catch(() => {});
    }
  }
}
