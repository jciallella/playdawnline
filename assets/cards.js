// The cards section: a shelf of real card faces, and packs you can open for fun. Nothing is saved, nothing is sold here.
const C = [ // id, name, kind, side, rarity, text
  ['doubleornothing', 'Double or Nothing', 'play', 'any', 0, 'Your next kill pays <em>triple</em>. No kill in time and it costs you.'],
  ['coffeebreak', 'Coffee Break', 'play', 'foundry', 1, 'You and teammates close by <em>reload faster</em>.'],
  ['highnoon', 'High Noon', 'play', 'aurelian', 1, 'A second sun over that spot. It <em>blinds</em> enemies who see it.'],
  ['thorntrap', 'Thorn Trap', 'play', 'choir', 1, 'A seed that <em>bursts</em> when an enemy comes near.'],
  ['supplydrop', 'Supply Drop', 'play', 'any', 2, '<em>Ammo</em> and a little health for teammates close by.'],
  ['rushorder', 'Rush Order', 'play', 'any', 2, 'Your team’s uplink message goes out <em>sooner</em>.'],
  ['lastbullets', 'Last Three', 'perk', 'any', 0, 'The last 3 bullets in a magazine <em>hit harder</em>.'],
  ['tollbooth', 'Toll Booth', 'perk', 'any', 0, 'Your team’s message goes out, <em>you get paid</em>.'],
  ['demolitionpermit', 'Demolition Permit', 'perk', 'foundry', 1, 'Your grenades hit <em>harder</em> and reach <em>further</em>.'],
  ['compoundinterest', 'Compound Interest', 'perk', 'aurelian', 1, 'Every minute, the cash you hold earns <em>interest</em>.'],
  ['hungryvine', 'Hungry Vine', 'perk', 'choir', 1, 'Every kill gives you some <em>health</em> back.'],
  ['mossbed', 'Moss Bed', 'perk', 'choir', 1, 'Crouch still, and no radar or scan can <em>see you</em>.'],
  ['gun_lapis', 'Lapis Court', 'gun', 'aurelian', 1], ['gun_onyx', 'Black Marble', 'gun', 'aurelian', 2],
  ['gun_orchid', 'Orchid', 'gun', 'choir', 1], ['gun_frog', 'Poison Frog', 'gun', 'choir', 2]];
const WHAT = { play: 'You play these in the fight. The number is the wait, in seconds, before you can play it again.', perk: 'One perk, on all match. No button, it just works.', gun: 'One paint fits every gun of that side. It only changes the look.' };
const SIDE = { any: 'Any side', foundry: 'Ironwake', aurelian: 'Aurelian', choir: 'Choir' }, P = 'assets/img/cards/';
const q = (s, r = document) => r.querySelector(s), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, fine = matchMedia('(hover:hover)').matches;

function card([id, n, k, s, r, t], up) {
  const b = document.createElement('button'); b.type = 'button';
  b.className = `fc ${k} r${r}${r > 1 || k === 'gun' ? ' foil' : ''}${n.length > 14 ? ' lg' : ''}${up ? ' up' : ''}`;
  const kind = k === 'gun' ? `${r > 1 ? 'EPIC' : 'RARE'} · ${SIDE[s].toUpperCase()}` : k === 'play' ? 'PLAY' : 'PERK · ALWAYS ON';
  b.innerHTML = `<i><span class="a"><img src="${P}${id}.webp" alt="" loading="lazy" draggable="false"><b class="n">${n.toUpperCase()}</b><span class="k">${kind}</span>${t ? `<span class="t">${t}</span>` : ''}</span><span class="z"><img src="${P}back_${s}.webp" alt="" loading="lazy" draggable="false"></span></i>`;
  const say = () => b.setAttribute('aria-label', b.classList.contains('up') ? `${n}. ${k === 'gun' ? 'Gun paint' : k}, ${SIDE[s]}. ${(t || '').replace(/<[^>]+>/g, '')}` : 'Card, face down. Turn it over');
  b.turn = (o) => { b.classList.toggle('up', o); say(); }; b.onclick = () => b.turn(!b.classList.contains('up')); say();
  if (fine && !calm) {
    b.onpointermove = (e) => { const c = b.getBoundingClientRect(); b.classList.add('live'); b.style.setProperty('--rx', (((e.clientX - c.left) / c.width - .5) * 26).toFixed(1)); b.style.setProperty('--ry', ((.5 - (e.clientY - c.top) / c.height) * 20).toFixed(1)); };
    b.onpointerleave = () => { b.classList.remove('live'); b.style.setProperty('--rx', 0); b.style.setProperty('--ry', 0); };
  }
  return b;
}

/* the shelf: face down until you get there, then they turn over one by one */
const tabs = [...document.querySelectorAll('.stabs button')], rows = {};
tabs.forEach((t) => {
  const k = t.dataset.k, row = q('#row-' + k); rows[k] = row; C.filter((c) => c[2] === k).forEach((c) => row.append(card(c, calm)));
  t.onclick = () => { tabs.forEach((o) => { const on = o === t; o.setAttribute('aria-selected', on); o.tabIndex = on ? 0 : -1; rows[o.dataset.k].hidden = !on; }); q('#swhat').textContent = WHAT[k]; reveal(row); };
  t.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const o = tabs[(tabs.indexOf(t) + d + tabs.length) % tabs.length]; o.focus(); o.click(); } };
});
function reveal(row) { if (row.done) return; row.done = 1; [...row.children].forEach((c, i) => setTimeout(() => c.turn(true), calm ? 0 : 160 + i * 110)); }
q('#swhat').textContent = WHAT.play;
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); reveal(rows.play); } }, { threshold: .35 }).observe(rows.play);

/* packs */
const st = q('.pst'), deal = q('.deal'), note = q('.pnote'), first = note.innerHTML; let last = '';
const pick = (a) => a.splice(Math.random() * a.length | 0, 1)[0];
document.querySelectorAll('.pks button').forEach((b) => b.onclick = () => {
  if (st.classList.contains('open')) return;
  const s = b.dataset.s, own = C.filter((c) => c[3] === s && !last.includes(c[0])), any = C.filter((c) => c[3] === 'any' && !last.includes(c[0]));
  if (s === 'any') any.push(...C.filter((c) => c[3] !== 'any' && c[2] !== 'gun' && !last.includes(c[0])));
  const h = [pick(s === 'any' ? any : own), pick(any), pick(any)].sort((x, y) => x[4] - y[4]); last = h.map((c) => c[0]).join();
  b.classList.add('hit'); st.classList.add('open'); note.textContent = '';
  setTimeout(() => {
    deal.replaceChildren(...h.map((c) => { const x = card(c); const f = x.onclick; x.onclick = () => { f(); if (!deal.querySelector('.fc:not(.up)')) again(b); }; return x; }));
    st.classList.add('out'); note.textContent = 'Turn them over'; deal.firstChild.focus({ preventScroll: true });
  }, calm ? 0 : 900);
});
function again(b) {
  if (q('button', note)) return;
  note.innerHTML = '<button type="button" class="lnk">Open another</button>';
  q('button', note).onclick = () => { st.classList.remove('open', 'out'); b.classList.remove('hit'); deal.replaceChildren(); note.innerHTML = first; b.focus({ preventScroll: true }); };
}
