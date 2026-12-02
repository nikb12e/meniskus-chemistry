(() => {
'use strict';

/* ------------------------------------------------------------------ tools */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad = n => String(n).padStart(2, '0');
const pct = v => Math.round(v * 100);
const fmt = (n, d = 3) => String(+(+n).toFixed(d));
const num = s => { const v = parseFloat(String(s).replace(',', '.').replace(/\s/g, '')); return Number.isFinite(v) ? v : NaN; };
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const chOf = id => CHAPTERS.find(c => c.id === id);
const SOLS = ['cu', 'cr', 'mn', 'ni', 'co', 'cy', 'am'];
const ARROW = '<svg class="ch-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const sup = s => String(s).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g, m => m);

/* ------------------------------------------------------------------ state */
/* Progress lives only in this browser (localStorage). Nothing is sent anywhere. */
const KEY = 'meniskus.en.v1';
const blank = () => ({ v: 2, read: {}, q: {}, c: {}, qa: {}, ca: {}, runs: [], pref: {}, last: 0, t: 0 });
let S = blank();
function loadLocal() {
  S = blank();
  try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(blank(), JSON.parse(raw)); } catch (e) { /* no storage */ }
}
function saveLocal() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* no storage */ } }
const RUNS_MAX = 300;
function logAnswer(id, ok) { const x = S.qa[id] || [0, 0, 0]; S.qa[id] = [x[0] + (ok ? 1 : 0), x[1] + (ok ? 0 : 1), Date.now()]; }
function logCard(id, k) { const x = S.ca[id] || [0, 0, 0]; S.ca[id] = [x[0] + (k ? 1 : 0), x[1] + (k ? 0 : 1), Date.now()]; }
function setPref(k, v) { S.pref = Object.assign({}, S.pref, { [k]: v }); save(); }
function save() { S.t = Date.now(); saveLocal(); }
function refreshProfile() { if (parseRoute().name === 'progress') paintProfile(); }

/* --------------------------------------------------------------- progress */
const qsOf = ch => QUESTIONS.filter(q => q.ch === ch);
const csOf = ch => CARDS.filter(c => c.ch === ch);
const readFrac = ch => { const c = chOf(ch); return new Set((S.read[ch] || []).filter(id => c.sections.some(s => s.id === id))).size / c.sections.length; };
const quizFrac = ch => { const q = qsOf(ch); return q.filter(x => S.q[x.id] === 1).length / q.length; };
const cardFrac = ch => { const c = csOf(ch); return c.filter(x => S.c[x.id] === 1).length / c.length; };
const mastery = ch => 0.25 * readFrac(ch) + 0.45 * quizFrac(ch) + 0.30 * cardFrac(ch);
const total = () => CHAPTERS.reduce((s, c) => s + mastery(c.id), 0) / CHAPTERS.length;
const tubeLevel = m => 0.07 + 0.93 * m;

/* ------------------------------------------------------------------ vessels */
let vid = 0;
const GEO = {
  tube: { xl: 15.5, xr: 44.5, y0: 207, y1: 40, yb: 214, men: 3.2 },
  beaker: { xl: 25, xr: 135, y0: 159, y1: 38, yb: 168, men: 3.4 },
};
function vessel(kind, sol, level, opts = {}) {
  const id = 'vc' + (++vid);
  const g = GEO[kind];
  const attrs = `data-kind="${kind}" data-level="${level}" data-sol="${sol}"${opts.bubbles === false ? '' : ' data-bubbles="1"'} aria-hidden="true" focusable="false"`;
  if (kind === 'tube') {
    let ticks = '';
    for (let i = 1; i <= 10; i++) { const y = (g.y0 + (g.y1 - g.y0) * i / 10).toFixed(1); ticks += `<path class="v-tick" d="M${i % 5 === 0 ? 35.5 : 40} ${y}H44.5"/>`; }
    return `<svg class="vessel vessel--tube" viewBox="0 0 60 222" ${attrs}>
      <defs><clipPath id="${id}"><path d="M15.5 12V194a14.5 14.5 0 0 0 29 0V12z"/></clipPath></defs>
      <path class="v-glass" d="M12 12V194a18 18 0 0 0 36 0V12"/>
      <g class="v-glow"><g clip-path="url(#${id})"><path class="v-liq" fill="url(#lg-${sol})" d=""/><path class="v-surf" d=""/><g class="v-bubs"></g></g></g>
      ${ticks}
      <path class="v-inner" d="M15.5 14V194a14.5 14.5 0 0 0 29 0V14"/>
      <rect class="v-lip" x="7.5" y="6" width="45" height="7.5" rx="3.75"/>
      <path class="v-shine" d="M20.500 24V178"/><path class="v-shine v-shine--2" d="M40.500 22V34"/>
    </svg>`;
  }
  let ticks = '';
  for (let i = 1; i <= 4; i++) { const y = (g.y0 + (g.y1 - g.y0) * i / 4).toFixed(1); ticks += `<path class="v-tick" d="M25 ${y}h12"/><text class="v-num" x="40" y="${(+y + 2.5).toFixed(1)}">${i * 25}</text>`; }
  for (let i = 1; i <= 8; i += 2) { const y = (g.y0 + (g.y1 - g.y0) * i / 8).toFixed(1); ticks += `<path class="v-tick" d="M25 ${y}h6"/>`; }
  return `<svg class="vessel vessel--beaker" viewBox="0 0 160 176" ${attrs}>
    <defs><clipPath id="${id}"><path d="M25 12V151a10 10 0 0 0 10 10h90a10 10 0 0 0 10-10V12z"/></clipPath></defs>
    <path class="v-glass" d="M13 11q9 0 9 10V151a13 13 0 0 0 13 13h90a13 13 0 0 0 13-13V21q0-10 9-10"/>
    <g class="v-glow"><g clip-path="url(#${id})"><path class="v-liq" fill="url(#lg-${sol})" d=""/><path class="v-surf" d=""/><g class="v-bubs"></g></g></g>
    ${ticks}
    <path class="v-inner" d="M25 20V151a10 10 0 0 0 10 10h90a10 10 0 0 0 10-10V20"/>
    <path class="v-shine" d="M127.500 30V140"/><path class="v-shine v-shine--2" d="M120 30V52"/>
  </svg>`;
}

const Liquid = (() => {
  const items = new Map();
  let raf = 0, last = 0;
  function draw(svg, s) {
    const g = s.g, y = g.y0 + (g.y1 - g.y0) * Math.max(0, Math.min(1.04, s.lvl));
    let top = '';
    const N = 12;
    for (let i = 0; i <= N; i++) {
      const u = i / N, c = 2 * u - 1;
      const yy = y - g.men * c * c + s.tilt * c + s.amp * Math.sin(u * 7 + s.ph);
      top += (i ? 'L' : 'M') + (g.xl + (g.xr - g.xl) * u).toFixed(1) + ' ' + yy.toFixed(2);
    }
    s.liq.setAttribute('d', top + `L${g.xr} ${g.yb}L${g.xl} ${g.yb}Z`);
    s.surf.setAttribute('d', top);
    s.y = y;
  }
  function add(svg) {
    if (items.has(svg)) return;
    const g = GEO[svg.dataset.kind];
    const s = { g, lvl: 0, v: 0, target: +svg.dataset.level || 0, tilt: 0, vt: 0, amp: 1.4, ph: Math.random() * 6, y: g.y0,
      liq: $('.v-liq', svg), surf: $('.v-surf', svg), bubs: $('.v-bubs', svg), nextBub: performance.now() + rnd(600, 2600), bubbles: svg.dataset.bubbles === '1' };
    if (reduced()) { s.lvl = s.target; s.amp = 0; }
    items.set(svg, s);
    draw(svg, s);
    start();
  }
  function bubble(svg, s, now, burst) {
    if (!s.bubbles || s.lvl < 0.12) return;
    const g = s.g, c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    const x = rnd(g.xl + 5, g.xr - 5), r = rnd(1, burst ? 2.6 : 2.1), y0 = g.y0 - rnd(2, 10);
    c.setAttribute('class', 'bub'); c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y0.toFixed(1)); c.setAttribute('r', r.toFixed(1));
    const dy = Math.min(-8, s.y - y0 + 3);
    c.style.setProperty('--dy', dy.toFixed(0) + 'px'); c.style.setProperty('--dx', rnd(-3, 3).toFixed(1) + 'px');
    c.style.setProperty('--dur', (Math.abs(dy) / (burst ? 70 : 46) + 0.5).toFixed(2) + 's');
    c.addEventListener('animationend', () => c.remove());
    s.bubs.appendChild(c);
  }
  function frame(now) {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
    for (const [svg, s] of items) {
      if (!svg.isConnected) { items.delete(svg); continue; }
      s.v += ((s.target - s.lvl) * 38 - s.v * 7.5) * dt; s.lvl += s.v * dt;
      s.vt += (-s.tilt * 70 - s.vt * 5) * dt; s.tilt += s.vt * dt;
      s.amp += (0.55 - s.amp) * dt * 1.4; s.ph += dt * (2.2 + s.amp);
      draw(svg, s);
      if (now > s.nextBub) { bubble(svg, s, now); s.nextBub = now + rnd(900, 3800); }
    }
    start();
  }
  function start() { if (!raf && items.size && !reduced() && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  document.addEventListener('visibilitychange', start);
  return {
    scan(root) { $$('svg.vessel', root).forEach(add); },
    set(svg, level) {
      const s = items.get(svg); if (!svg) return;
      svg.dataset.level = level;
      if (!s) return add(svg);
      const up = level > s.target + 0.005; s.target = level;
      if (reduced()) { s.lvl = level; draw(svg, s); return; }
      s.amp = 2.6; if (up) for (let i = 0; i < 7; i++) setTimeout(() => svg.isConnected && bubble(svg, s, 0, true), i * 90);
    },
    kick(svg, f = 1) { const s = items.get(svg); if (s && !reduced()) { s.vt += f * 60 * (Math.random() < .5 ? -1 : 1); s.amp = 2.4; } },
  };
})();

/* ------------------------------------------------------------ atom model */
const ORDER = [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6], ['4s', 2], ['3d', 10], ['4p', 6]];
function config(e, z) {
  let left = e;
  const c = ORDER.map(([n, cap]) => { const k = Math.min(cap, left); left -= k; return [n, k, cap]; });
  if (z === e && (e === 24 || e === 29)) { c[5][1] = 1; c[6][1] = e === 24 ? 5 : 10; }
  return c;
}
const shellsOf = c => { const s = [0, 0, 0, 0]; c.forEach(([n, k]) => { s[+n[0] - 1] += k; }); return s; };
const cfgHTML = c => c.filter(x => x[1] > 0).map(([n, k]) => `${n}<sup>${k}</sup>`).join(' ');
function cfgShort(c, z) {
  const core = z > 18 ? ['Ar', 18] : z > 10 ? ['Ne', 10] : z > 2 ? ['He', 2] : null;
  if (!core) return '';
  let sum = 0; const rest = [];
  for (const x of c) { if (sum >= core[1]) rest.push(x); sum += x[2]; }
  return `[${core[0]}] ` + cfgHTML(rest);
}
function atomSVG(p, n, e, small) {
  const sh = shellsOf(config(e)), R = [54, 84, 114, 142];
  let out = `<svg class="atom" viewBox="0 0 300 300" role="img" aria-label="Atom model: ${p} protons, ${n} neutrons, ${e} electrons">`;
  const used = Math.max(1, sh.filter(x => x > 0).length);
  for (let i = 0; i < used; i++) {
    out += `<circle class="a-ring" cx="150" cy="150" r="${R[i]}"/>`;
    if (!small) out += `<text class="a-lbl" x="${150 + R[i] * 0.72}" y="${150 - R[i] * 0.72 - 3}">n=${i + 1}</text>`;
    out += `<g class="a-orb" style="--t:${14 + i * 9}s">`;
    for (let k = 0; k < sh[i]; k++) {
      const a = (k / sh[i]) * Math.PI * 2 + i * 0.6;
      out += `<circle class="a-e" cx="${(150 + R[i] * Math.cos(a)).toFixed(1)}" cy="${(150 + R[i] * Math.sin(a)).toFixed(1)}" r="${small ? 8 : 6}"/>`;
    }
    out += '</g>';
  }
  const tot = p + n, c = Math.min(small ? 9 : 5.2, 32 / Math.sqrt(tot || 1)), pr = Math.max(2.6, c * 0.92);
  for (let i = 0; i < tot; i++) {
    const isP = Math.floor((i + 1) * p / tot) > Math.floor(i * p / tot);
    const r = tot === 1 ? 0 : c * Math.sqrt(i + 0.5), a = i * 2.399963;
    out += `<circle class="${isP ? 'a-p' : 'a-n'}" cx="${(150 + r * Math.cos(a)).toFixed(1)}" cy="${(150 + r * Math.sin(a)).toFixed(1)}" r="${pr.toFixed(1)}"/>`;
  }
  return out + '</svg>';
}
const nucHTML = (a, z, sym, charge) => `<span class="nuc"><span class="nuc-s"><span>${a}</span><span>${z}</span></span>${sym}${charge ? `<sup>${charge}</sup>` : ''}</span>`;
const chargeStr = q => q === 0 ? '' : (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '−');

/* ---------------------------------------------------------------- widgets */
function wFrame(el, title, tag = 'Try it') {
  el.className = 'widget plate';
  el.innerHTML = `<div class="w-head"><h3>${title}</h3><span class="chip chip--plain">${tag}</span></div><div class="w-body"></div>`;
  return $('.w-body', el);
}
function stepperHTML(id, label, dot) {
  return `<div class="stepper"><span class="lbl">${dot ? `<i class="dot dot--${dot}"></i>` : ''}${label}</span>
    <span class="stepper-ctl"><button type="button" data-step="${id}" data-d="-1" aria-label="${label}: fewer">−</button><output id="${id}"></output><button type="button" data-step="${id}" data-d="1" aria-label="${label}: more">+</button></span></div>`;
}

const W = {
  si(el) {
    const body = wFrame(el, 'Base physical quantities', 'Table');
    const rows = [['length', 'l', 'metre', 'm'], ['mass', 'm', 'kilogram', 'kg'], ['time', 't', 'second', 's'], ['electric current', 'I', 'ampere', 'A'], ['temperature', 'T', 'kelvin', 'K'], ['amount of substance', 'n', 'mole', 'mol'], ['luminous intensity', 'I<sub>v</sub>', 'candela', 'cd']];
    let hidden = false;
    const paint = () => {
      body.innerHTML = `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Physical quantity</th><th>Quantity symbol</th><th>Base unit</th><th>Unit symbol</th></tr></thead><tbody>${rows.map(r =>
        `<tr><td>${r[0]}</td>${r.slice(1).map((c, i) => `<td class="${i === 1 ? '' : 'sym'}">${hidden ? `<button type="button" class="hidecell" data-v="${encodeURIComponent(c)}" aria-label="Show">?</button>` : c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
        <div><button type="button" class="btn btn--sm" id="siToggle">${hidden ? 'Show all' : 'Test yourself: hide symbols and units'}</button></div>`;
    };
    paint();
    body.addEventListener('click', e => {
      const h = e.target.closest('.hidecell');
      if (h) { h.outerHTML = decodeURIComponent(h.dataset.v); return; }
      if (e.target.closest('#siToggle')) { hidden = !hidden; paint(); }
    });
  },

  sorter(el, title, cats, items, tag) {
    const body = wFrame(el, title, tag || 'Sort');
    const key = el.dataset.w;
    body.innerHTML = `<div class="sorter">${items.map((it, i) => `<div class="sort-row" data-i="${i}"><p>${it.t}</p><div class="picks">${cats.map((c, k) => `<button type="button" class="pick" id="${key}-${i}-${k}" data-k="${k}" aria-pressed="false">${c}</button>`).join('')}</div></div>`).join('')}</div><p class="w-note" aria-live="polite"></p>`;
    const note = $('.w-note', body);
    body.addEventListener('click', e => {
      const b = e.target.closest('.pick'); if (!b) return;
      const row = b.closest('.sort-row'), it = items[+row.dataset.i], ok = +b.dataset.k === it.c;
      $$('.pick', row).forEach(x => x.setAttribute('aria-pressed', x === b));
      row.classList.remove('ok', 'no'); void row.offsetWidth; row.classList.add(ok ? 'ok' : 'no');
      if (it.note && ok && !$('small', row)) $('p', row).insertAdjacentHTML('afterbegin', `<small>${it.note}</small>`);
      const done = $$('.sort-row.ok', body).length;
      note.innerHTML = done === items.length ? '<b>All correct.</b>' : `Correct: <b>${done} / ${items.length}</b>`;
    });
  },
  'sort-const'(el) {
    W.sorter(el, 'Constant or variable?', ['constant', 'variable'], [
      { t: 'mass of an electron', c: 0 }, { t: 'temperature', c: 1 }, { t: 'speed of light', c: 0 }, { t: 'pressure', c: 1 }, { t: 'volume', c: 1 },
    ]);
  },
  'sort-hp'(el) {
    W.sorter(el, 'H statement or P statement?', ['H', 'P'], [
      { t: 'Highly flammable liquid and vapour.', c: 0, note: 'H225' },
      { t: 'Keep out of reach of children.', c: 1, note: 'P102' },
      { t: 'Toxic if swallowed.', c: 0, note: 'H301' },
      { t: 'Wear protective gloves/protective clothing/eye protection/face protection.', c: 1, note: 'P280' },
    ], 'Examples from the GHS lists');
  },

  ld50(el) {
    const body = wFrame(el, 'LD₅₀ calculator');
    let unit = 'g';
    body.innerHTML = `<div class="fields">
        <div class="field"><label class="raw" for="ldV">LD₅₀</label><div class="in"><input id="ldV" inputmode="decimal" value="8.5" autocomplete="off"><span class="unit">mg/kg</span></div></div>
        <div class="field"><label for="ldM">Animal mass</label><div class="in"><input id="ldM" inputmode="decimal" value="20" autocomplete="off"><span class="seg"><button type="button" data-u="g" aria-pressed="true">g</button><button type="button" data-u="kg" aria-pressed="false">kg</button></span></div></div>
      </div><div class="result" aria-live="polite"></div>
      <p class="w-note">The default values come from the worked example: KCN and a 20 g mouse.</p>`;
    const out = $('.result', body);
    const calc = () => {
      const ld = num($('#ldV', body).value), m = num($('#ldM', body).value);
      if (!(ld > 0) || !(m > 0)) { out.innerHTML = '<span class="warn">Enter two positive numbers.</span>'; return; }
      const kg = unit === 'g' ? m / 1000 : m, x = ld * kg;
      out.innerHTML = `<span class="eyebrow">Dose for half of the population</span><b>${fmt(x, 4)} mg</b>
        <span class="mono">${unit === 'g' ? `m = ${fmt(m)} g = ${fmt(kg, 5)} kg<br>` : ''}x = ${fmt(ld)} mg/kg · ${fmt(kg, 5)} kg = ${fmt(x, 4)} mg</span>`;
    };
    body.addEventListener('input', calc);
    body.addEventListener('click', e => { const b = e.target.closest('[data-u]'); if (!b) return; unit = b.dataset.u; $$('[data-u]', body).forEach(x => x.setAttribute('aria-pressed', x === b)); calc(); });
    calc();
  },

  atom(el) {
    const body = wFrame(el, 'Build an atom');
    const st = { p: 6, n: 6, e: 6 };
    body.innerHTML = `<div class="picks" role="group" aria-label="Examples">
        <button type="button" class="pick" data-pre="6,6,6"><span class="mono">¹²</span>C</button>
        <button type="button" class="pick" data-pre="11,12,11"><span class="mono">²³</span>Na</button>
        <button type="button" class="pick" data-pre="16,16,16"><span class="mono">³²</span>S</button>
        <button type="button" class="pick" data-pre="11,12,10"><span class="mono">²³</span>Na⁺</button>
      </div>
      <div class="w-grid"><div class="a-host"></div>
      <div class="w-out"><div class="a-sym" aria-live="polite"></div>
        <div class="steppers">${stepperHTML('atP', 'protons', 'p')}${stepperHTML('atN', 'neutrons', 'n')}${stepperHTML('atE', 'electrons', 'e')}</div>
        <dl class="readout"></dl></div></div>`;
    const lim = { p: [1, 20], n: [0, 24], e: [0, 20] }, map = { atP: 'p', atN: 'n', atE: 'e' };
    const paint = () => {
      const el0 = ELEMENTS[st.p - 1], A = st.p + st.n, q = st.p - st.e;
      $('.a-host', body).innerHTML = atomSVG(st.p, st.n, st.e);
      $('.a-sym', body).innerHTML = `<div class="bigsym">${nucHTML(A, st.p, el0.sym, chargeStr(q))}</div>
        <p class="state-line"><span class="chip">${q === 0 ? 'nevtralen atom' : q > 0 ? 'kation' : 'anion'}</span>${el0.name}</p>`;
      $('.readout', body).innerHTML = `<div><dt>Z</dt><dd>${st.p}</dd></div><div><dt>A = Z + N</dt><dd>${A}</dd></div><div><dt>N = A − Z</dt><dd>${st.n}</dd></div><div><dt>charge</dt><dd>${q === 0 ? '0' : chargeStr(q)}</dd></div>`;
      $('#atP', body).textContent = st.p; $('#atN', body).textContent = st.n; $('#atE', body).textContent = st.e;
    };
    body.addEventListener('click', e => {
      const s = e.target.closest('[data-step]'), p = e.target.closest('[data-pre]');
      if (s) { const k = map[s.dataset.step]; st[k] = Math.max(lim[k][0], Math.min(lim[k][1], st[k] + +s.dataset.d)); paint(); }
      if (p) { [st.p, st.n, st.e] = p.dataset.pre.split(',').map(Number); paint(); }
    });
    paint();
  },

  'h-iso'(el) {
    el.className = 'trio';
    el.innerHTML = [['protium', '¹H', 0, '99.985 %'], ['deuterium', '²H', 1, '0.015 %'], ['tritium', '³H', 2, 'radioactive']].map(r =>
      `<figure class="plate">${atomSVG(1, r[2], 1, true)}<figcaption><b>${r[0]}</b><span>${r[1]} · 1 p⁺, ${r[2]} n⁰</span><span>${r[3]}</span></figcaption></figure>`).join('');
  },

  iso(el) {
    const body = wFrame(el, 'A<sub>r</sub> calculator');
    const PRE = {
      chlorine: [['chlorine-35', 75.77, 34.969], ['chlorine-37', 24.23, 36.966]],
      hydrogen: [['protium', 99.985, 1.008], ['deuterium', 0.015, 2.014]],
    };
    let rows = PRE.chlorine.map(r => r.slice());
    body.innerHTML = `<div class="picks"><button type="button" class="pick" data-pre="chlorine">Example: chlorine</button><button type="button" class="pick" data-pre="hydrogen">Example: hydrogen</button><button type="button" class="pick" data-add="1">+ isotope</button></div>
      <div class="iso-rows"></div><div class="iso-bar" aria-hidden="true"></div><div class="result" aria-live="polite"></div>
      <p class="w-note">The chlorine and hydrogen figures are standard natural abundance data.</p>`;
    const host = $('.iso-rows', body), out = $('.result', body), bar = $('.iso-bar', body);
    const paintRows = () => {
      host.innerHTML = rows.map((r, i) => `<div class="iso-row">
        <div class="field"><label for="isoN${i}">Isotope</label><div class="in"><input id="isoN${i}" data-i="${i}" data-k="0" value="${r[0]}" autocomplete="off" style="font-family:var(--f-body)"></div></div>
        <div class="field"><label for="isoP${i}">Abundance</label><div class="in"><input id="isoP${i}" data-i="${i}" data-k="1" inputmode="decimal" value="${fmt(r[1])}" autocomplete="off"><span class="unit">%</span></div></div>
        <div class="field"><label class="raw" for="isoA${i}">A<sub>r</sub> of isotope</label><div class="in"><input id="isoA${i}" data-i="${i}" data-k="2" inputmode="decimal" value="${fmt(r[2])}" autocomplete="off"></div></div>
        <button type="button" class="iso-del" data-del="${i}" aria-label="Remove isotope"${rows.length < 2 ? ' disabled' : ''}>×</button></div>`).join('');
    };
    const calc = () => {
      const ok = rows.every(r => r[1] >= 0 && r[2] > 0), sum = rows.reduce((s, r) => s + r[1], 0);
      bar.innerHTML = rows.map(r => `<i style="width:${Math.max(0, r[1]) / (sum || 1) * 100}%"></i>`).join('');
      if (!ok) { out.innerHTML = '<span class="warn">Enter abundances and relative atomic masses.</span>'; return; }
      const ar = rows.reduce((s, r) => s + r[1] / 100 * r[2], 0), top = rows.slice().sort((a, b) => b[1] - a[1])[0];
      out.innerHTML = `<span class="eyebrow">Relative atomic mass of the element</span><b>A<sub>r</sub> = ${fmt(ar, 3)}</b>
        <span class="mono">${rows.map(r => `${fmt(r[1] / 100, 5)} · ${fmt(r[2])}`).join(' + ')}</span>
        ${Math.abs(sum - 100) > 0.05 ? `<span class="warn">The abundances add up to ${fmt(sum)} %, not 100 %.</span>` : `<span class="w-note"><b>${top[0]}</b> dominates: its mass is closest to the A<sub>r</sub> of the element.</span>`}`;
    };
    body.addEventListener('input', e => { const t = e.target; if (t.dataset.i === undefined) return; const i = +t.dataset.i, k = +t.dataset.k; rows[i][k] = k === 0 ? t.value : num(t.value); calc(); });
    body.addEventListener('click', e => {
      const p = e.target.closest('[data-pre]'), a = e.target.closest('[data-add]'), d = e.target.closest('[data-del]');
      if (p) rows = PRE[p.dataset.pre].map(r => r.slice());
      else if (a) { if (rows.length < 4) rows.push(['isotope ' + (rows.length + 1), 0, 1]); }
      else if (d && rows.length > 1) rows.splice(+d.dataset.del, 1);
      else return;
      paintRows(); calc();
    });
    paintRows(); calc();
  },

  ion(el) {
    const body = wFrame(el, 'Turn an atom into an ion');
    const list = ['H', 'Li', 'N', 'O', 'F', 'Na', 'Mg', 'Al', 'P', 'S', 'Cl', 'K', 'Ca'];
    let cur = ELEMENTS.find(e => e.sym === 'Na'), e = cur.z;
    const noble = { 2: 'helium', 10: 'neon', 18: 'argon' };
    body.innerHTML = `<div class="picks" role="group" aria-label="Element">${list.map(s => `<button type="button" class="pick" data-el="${s}" aria-pressed="${s === 'Na'}">${s}</button>`).join('')}</div>
      <div class="w-grid"><div class="a-host"></div><div class="w-out"><div class="a-sym" aria-live="polite"></div>
        <div class="hero-cta" style="margin:0"><button type="button" class="btn btn--sm" data-de="-1">Lose e⁻</button><button type="button" class="btn btn--sm" data-de="1">Gain e⁻</button><button type="button" class="linkbtn" data-de="0">back to atom</button></div>
        <dl class="readout"></dl><p class="w-note"></p></div></div>`;
    const paint = () => {
      const q = cur.z - e, name = (ION_NAMES[cur.sym] || {})[q];
      $('.a-host', body).innerHTML = atomSVG(cur.z, cur.a - cur.z, e);
      $('.a-sym', body).innerHTML = `<div class="bigsym">${nucHTML(cur.a, cur.z, cur.sym, chargeStr(q))}</div>
        <p class="state-line"><span class="chip">${q === 0 ? 'nevtralen atom' : q > 0 ? 'kation' : 'anion'}</span>${q === 0 ? cur.name : name || 'an ion this element does not usually form'}</p>`;
      $('.readout', body).innerHTML = `<div><dt>protons</dt><dd>${cur.z}</dd></div><div><dt>neutrons</dt><dd>${cur.a - cur.z}</dd></div><div><dt>electrons</dt><dd>${e}</dd></div><div><dt>charge</dt><dd>${q === 0 ? '0' : chargeStr(q)}</dd></div>`;
      $('.w-note', body).innerHTML = q !== 0 && noble[e] ? `The ion now has <b>${e} electrons</b>, the same as an atom of ${noble[e]}: a stable electron configuration.` : q === 0 ? 'Protons and neutrons stay the same. Only the number of electrons changes.' : e === 0 ? 'With no electrons, only the nucleus is left.' : 'This arrangement of electrons is not a noble gas configuration.';
    };
    body.addEventListener('click', ev => {
      const b = ev.target.closest('[data-el]'), d = ev.target.closest('[data-de]');
      if (b) { cur = ELEMENTS.find(x => x.sym === b.dataset.el); e = cur.z; $$('[data-el]', body).forEach(x => x.setAttribute('aria-pressed', x === b)); paint(); }
      if (d) { const k = +d.dataset.de; e = k === 0 ? cur.z : Math.max(Math.max(0, cur.z - 3), Math.min(cur.z + 3, e + k)); paint(); }
    });
    paint();
  },

  shapes(el) {
    const id = 'rg' + (++vid), lobe = 'M60 60C72 34 108 40 108 60C108 80 72 86 60 60Z';
    const two = rot => `<g transform="rotate(${rot} 60 60)"><path class="sh-lobe" fill="url(#${id})" d="${lobe}"/><path class="sh-lobe" fill="url(#${id})" d="${lobe}" transform="rotate(180 60 60)"/></g>`;
    const axes = '<path class="sh-axis" d="M8 60H112M60 8V112M22 98L98 22"/>';
    const fig = (inner, name, desc) => `<div class="shape plate"><svg viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="${id}" cx=".4" cy=".35" r=".8"><stop offset="0" style="stop-color:var(--sol);stop-opacity:.55"/><stop offset="1" style="stop-color:var(--sol-deep);stop-opacity:.95"/></radialGradient></defs>${axes}${inner}</svg><b>${name}</b><span>${desc}</span></div>`;
    el.className = 'shapes';
    el.innerHTML = fig(`<circle class="sh-lobe" fill="url(#${id})" cx="60" cy="60" r="32"/>`, 's', 'spherical') + fig(two(0), 'p<sub>x</sub>', 'two lobes, along the x axis') + fig(two(90), 'p<sub>y</sub>', 'two lobes, along the y axis') + fig(two(-45), 'p<sub>z</sub>', 'two lobes, along the z axis');
  },

  config(el) {
    const body = wFrame(el, 'Electron configuration step by step');
    let z = 8;
    body.innerHTML = `<div class="stepper"><label class="lbl" for="cfgZ">Atomic number Z</label><span class="stepper-ctl"><button type="button" data-d="-1" aria-label="Fewer">−</button><output id="cfgOut"></output><button type="button" data-d="1" aria-label="More">+</button></span></div>
      <input class="range" type="range" id="cfgZ" min="1" max="36" value="8" aria-label="Atomic number">
      <div class="w-grid" style="align-items:start"><div class="orbs" aria-hidden="true"></div>
      <div class="w-out"><div class="cfg-el" aria-live="polite"></div><div class="shellbar"></div><p class="w-note"></p></div></div>`;
    const paint = () => {
      const el0 = ELEMENTS[z - 1], c = config(z, z), sh = shellsOf(c), short = cfgShort(c, z);
      $('#cfgOut', body).textContent = z; $('#cfgZ', body).value = z;
      $('.orbs', body).innerHTML = c.slice().reverse().map(([n, k, cap]) => {
        const m = cap / 2, ind = { s: 0, p: 1, d: 2 }[n[1]];
        let boxes = '';
        for (let i = 0; i < m; i++) { const up = i < Math.min(k, m), dn = i < k - m; boxes += `<span class="orb-box${up ? ' has' : ''}">${up ? '<i>↑</i>' : ''}${dn ? '<i>↓</i>' : ''}</span>`; }
        return `<div class="orb-row${k ? '' : ' is-empty'}"><span>${n}</span><div class="orb-boxes" style="--ind:${ind}">${boxes}</div></div>`;
      }).join('');
      $('.cfg-el', body).innerHTML = `<p class="state-line"><span class="chip">${el0.sym} · Z = ${z}</span>${el0.name}</p>
        <p class="cfg">${cfgHTML(c)}</p>${short ? `<p class="cfg" style="color:var(--ink-2)">${short}</p>` : ''}`;
      $('.shellbar', body).innerHTML = sh.map((k, i) => `<div><span><b>${k}</b>of ${2 * (i + 1) ** 2} · n = ${i + 1}</span><div class="shell-v"><i class="liq" style="--level:${k / (2 * (i + 1) ** 2)}"></i></div></div>`).join('');
      const outer = sh.reduce((a, k, i) => k > 0 ? i : a, 0);
      $('.w-note', body).innerHTML = `The outer shell (n = ${outer + 1}) holds <b>${sh[outer]} electron${sh[outer] === 1 ? '' : 's'}</b>.` +
        (z === 24 || z === 29 ? ' <b>Exception:</b> in chromium and copper the 4s subshell holds only one electron.' : '');
    };
    body.addEventListener('input', e => { if (e.target.id === 'cfgZ') { z = +e.target.value; paint(); } });
    body.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) { z = Math.max(1, Math.min(36, z + +b.dataset.d)); paint(); } });
    paint();
  },

  excite(el) {
    const body = wFrame(el, 'Excite an electron');
    const wave = (x, y, n, dir) => { let d = `M${x} ${y}`; for (let i = 0; i < n; i++) d += `q${6 * dir} ${i % 2 ? 9 : -9} ${12 * dir} 0`; return d; };
    body.innerHTML = `<div class="excite"><svg viewBox="0 0 420 170" role="img" aria-label="Two energy levels and an electron">
        <path class="ex-lvl" d="M130 132H290"/><path class="ex-lvl" d="M130 40H290"/>
        <text class="ex-txt" x="296" y="136">ground state</text><text class="ex-txt" x="296" y="44">higher orbital</text>
        <text class="ex-txt" x="12" y="88">energy</text><text class="ex-txt" x="356" y="88">light</text>
        <path class="ex-in" d="${wave(20, 100, 13, 1)}"/><path class="ex-out" d="${wave(232, 86, 13, 1)}"/>
        <circle class="ex-e" cx="210" cy="132" r="10"/></svg></div>
      <div class="hero-cta" style="margin:0;align-items:center"><button type="button" class="btn btn--fill" id="exBtn">Add energy</button><p class="state-line" aria-live="polite" id="exState">Ground state: the most favourable energy.</p></div>`;
    const svg = $('svg', body), btn = $('#exBtn', body), state = $('#exState', body);
    btn.addEventListener('click', () => {
      btn.disabled = true;
      const k = reduced() ? 0.2 : 1;
      svg.classList.add('ex-absorb'); state.textContent = 'The atom absorbs energy …';
      setTimeout(() => { svg.classList.add('ex-up'); state.textContent = 'Excited state: the electron is in a higher orbital.'; }, 450 * k);
      setTimeout(() => { svg.classList.remove('ex-up', 'ex-absorb'); svg.classList.add('ex-emit'); state.textContent = 'The electron falls back and releases energy as light.'; }, 2100 * k);
      setTimeout(() => { svg.classList.remove('ex-emit'); state.textContent = 'Ground state: the most favourable energy.'; btn.disabled = false; }, 3300 * k);
    });
  },
};
function mountWidgets(root) { $$('[data-w]', root).forEach(el => { const f = W[el.dataset.w]; if (f) f(el); }); }

/* ------------------------------------------------------------------- quiz */
const GEN = {
  3() { const ld = pick([2, 5, 8.5, 12, 25, 40]), m = pick([20, 25, 30, 200, 250]), x = ld * m / 1000;
    return { ch: 3, q: `A substance has an LD₅₀ of ${fmt(ld)} mg/kg. What dose corresponds to an animal with a mass of ${m} g?`, opts: [x, x * 10, x / 10, ld * m].map(v => fmt(v, 4) + ' mg'), why: `The mass is ${fmt(m / 1000, 3)} kg. x = ${fmt(ld)} mg/kg · ${fmt(m / 1000, 3)} kg = ${fmt(x, 4)} mg.` }; },
  4() { const e = ELEMENTS[Math.floor(rnd(2, 20))], n = e.a - e.z;
    return { ch: 4, q: `An atom of ${e.name} (${e.sym}) has A = ${e.a} and Z = ${e.z}. How many neutrons does it have?`, opts: [...new Set([n, e.z, e.a, e.a + e.z, n + 1, n - 1])].filter(v => v >= 0).slice(0, 4).map(String), why: `N = A − Z = ${e.a} − ${e.z} = ${n}.` }; },
  5() { const a = pick([10, 20, 24, 35, 63, 79]), p = pick([20, 25, 40, 50, 60, 75, 80]), ar = (p * a + (100 - p) * (a + 2)) / 100;
    return { ch: 5, q: `An element has two isotopes: ${p} % with A<sub>r</sub> = ${a} and ${100 - p} % with A<sub>r</sub> = ${a + 2}. What is the A<sub>r</sub> of the element?`, opts: [...new Set([ar, a + 1, ((100 - p) * a + p * (a + 2)) / 100, a + 2, a, a + 0.5].map(v => fmt(v, 2)))].slice(0, 4), why: `${fmt(p / 100)} · ${a} + ${fmt((100 - p) / 100)} · ${a + 2} = ${fmt(ar, 2)}.` }; },
  6() { const [sym, z, q] = pick([['Na', 11, 1], ['K', 19, 1], ['Mg', 12, 2], ['Al', 13, 3], ['Cl', 17, -1], ['S', 16, -2], ['N', 7, -3], ['F', 9, -1], ['Li', 3, 1]]), e = z - q;
    return { ch: 6, q: `How many electrons does the ion ${sym}<sup>${chargeStr(q)}</sup> (Z = ${z}) have?`, opts: [...new Set([e, z, z + q, Math.abs(q), e + 1])].slice(0, 4).map(String), why: `The atom has ${z} electrons. ${q > 0 ? `It lost ${q}` : `It gained ${-q}`}: ${z} ${q > 0 ? '−' : '+'} ${Math.abs(q)} = ${e}.` }; },
  7() { const z = Math.floor(rnd(3, 19)), e = ELEMENTS[z - 1], alt = [z, z + 1, z - 1, z + 2].map(k => cfgHTML(config(k)));
    return { ch: 7, q: `What is the electron configuration of ${e.sym} (${z} e⁻)?`, opts: [...new Set(alt)], why: `Orbitals are filled in order of increasing energy until all ${z} electrons are placed.` }; },
};
function buildQuiz(chs, n, withGen = true) {
  const pool = QUESTIONS.filter(q => chs.includes(q.ch));
  const fresh = shuffle(pool.filter(q => S.q[q.id] !== 1)), done = shuffle(pool.filter(q => S.q[q.id] === 1));
  let qs = fresh.concat(done).slice(0, n);
  if (withGen) {
    const gens = shuffle(chs.filter(c => GEN[c])).slice(0, Math.max(1, Math.round(n / 5)));
    gens.forEach((c, i) => { if (qs.length > i) qs[qs.length - 1 - i] = Object.assign({ id: null }, GEN[c]()); });
  }
  return shuffle(qs);
}
function fx(btn, kind) {
  if (reduced()) return;
  for (let i = 0; i < (kind === 'bub' ? 12 : 16); i++) {
    const s = document.createElement('span'), size = kind === 'bub' ? rnd(5, 12) : rnd(3, 6);
    s.className = 'fx fx-' + kind;
    s.style.cssText = `left:${rnd(4, 96)}%;width:${size}px;height:${size}px;--d:${rnd(.7, 1.5)}s;--dl:${rnd(0, .5)}s;--x:${rnd(-14, 14)}px;--y:${btn.offsetHeight - 14 - rnd(0, 5)}px`;
    btn.appendChild(s);
    if (kind === 'bub') s.addEventListener('animationend', () => s.remove());
  }
}
function runQuiz(host, qs, opts = {}) {
  let i = 0, right = 0; const wrong = [];
  const show = () => {
    const q = qs[i], ch = chOf(q.ch), order = shuffle(q.opts.map((t, k) => ({ t, ok: k === 0 })));
    host.dataset.sol = ch.sol;
    host.innerHTML = `<div class="q-top"><span class="capillary" style="--v:${i / qs.length}"${i ? '' : ' data-empty="1"'}><i></i></span><span class="mono">${i + 1} / ${qs.length}</span></div>
      <div><span class="chip">${pad(ch.id)} · ${ch.title}</span></div>
      <h2 class="q-text" tabindex="-1">${q.q}</h2>
      <div class="opts">${order.map((o, k) => `<button type="button" class="opt" data-k="${k}"><span class="opt-k">${'ABCD'[k]}</span><span class="opt-t">${o.t}</span></button>`).join('')}</div>
      <div class="q-slot" aria-live="polite"></div>`;
    $('.opts', host).addEventListener('click', e => {
      const b = e.target.closest('.opt'); if (!b || b.disabled) return;
      const ok = order[+b.dataset.k].ok;
      $$('.opt', host).forEach((x, k) => { x.disabled = true; if (order[k].ok) x.classList.add('is-right'); else if (x === b) x.classList.add('is-wrong'); else x.classList.add('is-dim'); });
      fx(ok ? b : $('.opt.is-right', host), 'bub'); if (!ok) fx(b, 'sed');
      if (ok) right++; else wrong.push(q);
      if (q.id) { S.q[q.id] = ok ? 1 : 0; logAnswer(q.id, ok); save(); refreshMeters(); }
      const lastQ = i === qs.length - 1;
      $('.q-slot', host).innerHTML = `<div class="q-fb ${ok ? 'ok' : 'no'}"><div><strong>${ok ? 'Correct.' : 'Not quite.'}</strong><p>${q.why}</p></div><button type="button" class="btn btn--fill" id="qNext">${lastQ ? 'Finish' : 'Next'}</button></div>`;
      const nx = $('#qNext', host); nx.focus({ preventScroll: true });
      nx.addEventListener('click', () => { i++; if (i < qs.length) show(); else done(); });
    });
  };
  const done = () => {
    const f = right / qs.length;
    S.runs = (S.runs || []).concat({ t: Date.now(), ch: [...new Set(qs.map(q => q.ch))], n: qs.length, r: right, w: wrong.filter(q => q.id).map(q => q.id) }).slice(-RUNS_MAX); save();
    host.dataset.sol = opts.sol || 'am';
    host.innerHTML = `<div class="q-done">${vessel('beaker', opts.sol || 'am', f)}
      <div><span class="eyebrow">Result</span><div class="q-score">${right}<small> / ${qs.length}</small></div>
      <p>${f === 1 ? 'All correct. The level is at the top.' : f >= 0.7 ? 'Good. Repeat the wrong answers and the beaker will be full.' : 'Read the chapter once more and try again.'}</p>
      <div class="hero-cta" style="margin:0"><button type="button" class="btn btn--fill" id="qAgain">New quiz</button>${wrong.length ? '<button type="button" class="btn" id="qWrong">Repeat wrong ones</button>' : ''}${opts.exit ? `<a class="btn" href="${opts.exit[0]}">${opts.exit[1]}</a>` : ''}</div></div>
      ${wrong.length ? `<div class="q-review"><span class="eyebrow">Wrong answers</span>${wrong.map(q => `<details><summary>${q.q}</summary><p><b>${q.opts[0]}</b></p><p>${q.why}</p></details>`).join('')}</div>` : ''}</div>`;
    Liquid.scan(host);
    $('#qAgain', host).addEventListener('click', () => opts.again && opts.again());
    const w = $('#qWrong', host); if (w) w.addEventListener('click', () => runQuiz(host, shuffle(wrong), opts));
    if (opts.onDone) opts.onDone();
  };
  show();
}

/* ------------------------------------------------------------------ views */
const view = $('#view');
let observers = [];
const cleanup = () => { observers.forEach(o => o.disconnect()); observers = []; };

function refreshMeters() {
  const t = total();
  $('#topMeter').innerHTML = `<span class="capillary" style="--v:${t}"${t ? '' : ' data-empty="1"'}><i></i></span><span>${pct(t)} %</span>`;
  $$('[data-meter]').forEach(el => {
    const m = mastery(+el.dataset.meter);
    if (el.matches('svg.vessel')) Liquid.set(el, el.dataset.kind === 'tube' ? tubeLevel(m) : m);
    else if (el.matches('.capillary')) { el.style.setProperty('--v', m); el.toggleAttribute('data-empty', !m); }
    else el.textContent = pct(m) + (el.dataset.unit === '0' ? '' : ' %');
  });
  $$('[data-total]').forEach(el => { el.textContent = pct(t); });
  $$('[data-part]').forEach(el => { const [ch, k] = el.dataset.part.split(':'); el.textContent = partText(+ch, k); });
}
function partText(ch, k) {
  if (k === 'r') return `${new Set(S.read[ch] || []).size}/${chOf(ch).sections.length}`;
  if (k === 'q') return `${qsOf(ch).filter(x => S.q[x.id] === 1).length}/${qsOf(ch).length}`;
  return `${csOf(ch).filter(x => S.c[x.id] === 1).length}/${csOf(ch).length}`;
}

function viewHome() {
  const next = CHAPTERS.find(c => c.id === S.last && mastery(c.id) < 0.995) || CHAPTERS.find(c => mastery(c.id) < 0.995) || CHAPTERS[0];
  const known = CARDS.filter(c => S.c[c.id] === 1).length, solved = QUESTIONS.filter(q => S.q[q.id] === 1).length;
  const started = total() > 0;
  return `
  <section class="hero">
    <div class="hero-top">
      <span class="eyebrow"><b>Chemistry</b> · 7 chapters, first year</span>
      <h1>Knowledge shows at the <em>meniscus</em>.</h1>
      <p class="hero-lead">Each test tube is one chapter. As you read, take quizzes and flip cards, the level inside it rises.</p>
      <div class="hero-cta">
        <a class="btn btn--fill btn--lg" href="#p${next.id}" data-flood="${next.sol}" data-sol="${next.sol}">${started ? 'Continue' : 'Start'}: ${next.title}</a>
        <a class="btn btn--lg" href="#quiz">Mixed quiz</a>
      </div>
    </div>
    <div class="hero-stats">
        <div class="stat"><b><span data-total>${pct(total())}</span><small>%</small></b><span>mastered overall</span></div>
        <div class="stat"><b>${solved}<small>/ ${QUESTIONS.length}</small></b><span>questions answered correctly</span></div>
        <div class="stat"><b>${known}<small>/ ${CARDS.length}</small></b><span>cards you know</span></div>
    </div>
    <div class="rack-wrap">
      <div class="rack" id="rack">
        <span class="rack-bar" aria-hidden="true"></span>
        ${CHAPTERS.map(c => { const m = mastery(c.id); return `<a class="tube" href="#p${c.id}" data-flood="${c.sol}" data-sol="${c.sol}" aria-label="Chapter ${c.id}: ${c.title}, ${pct(m)} % mastered">
          <span class="tube-pct" data-meter="${c.id}">${pct(m)} %</span>
          ${vessel('tube', c.sol, tubeLevel(m)).replace('<svg ', `<svg data-meter="${c.id}" `)}
          <span class="tube-no">${pad(c.id)}</span><span class="tube-name">${c.short}</span></a>`; }).join('')}
      </div>
      <div class="rack-foot" aria-hidden="true"></div>
    </div>
  </section>

  <div class="sec-title"><h2>Chapters</h2><p>Level = 25 % reading, 45 % quiz, 30 % cards.</p></div>
  <ol class="chapters plate">
    ${CHAPTERS.map(c => { const m = mastery(c.id); return `<li data-sol="${c.sol}"><a class="ch-row" href="#p${c.id}" data-flood="${c.sol}">
      <span class="ch-no">${pad(c.id)}</span>
      <div class="ch-main"><h3>${c.title}</h3><p>${c.sum}</p><div class="ch-meta"><span class="chip" title="${c.solFull}">${c.solName}</span><span class="chip chip--plain">${c.sections.length} sections</span><span class="chip chip--plain">${qsOf(c.id).length} questions</span></div></div>
      <div class="ch-prog"><span class="mono"><span>mastered</span><span>${pct(m)} %</span></span><span class="capillary" style="--v:${m}"${m ? '' : ' data-empty="1"'}><i></i></span></div>
      ${ARROW}</a></li>`; }).join('')}
  </ol>

  <div class="sec-title"><h2>Practice</h2></div>
  <div class="duo">
    <a class="duo-card plate" href="#cards" data-sol="co"><span class="eyebrow"><b>${CARDS.length} cards</b></span><h3>Cards</h3><p>The question is on top, the answer is below the surface. Pour off the liquid and check if you knew it.</p></a>
    <a class="duo-card plate" href="#lab" data-sol="ni"><span class="eyebrow"><b>6 tools</b></span><h3>Lab</h3><p>Build an atom, make an ion, place electrons and calculate A<sub>r</sub> or LD<sub>50</sub>.</p></a>
  </div>`;
}

function viewChapter(c) {
  const m = mastery(c.id), nx = CHAPTERS[c.id % CHAPTERS.length];
  return `
  <a class="back" href="#home"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>All chapters</a>
  <header class="ch-head">
    <div>
      <span class="eyebrow"><b>Chapter ${pad(c.id)}</b> · solution ${c.solName}</span>
      <h1>${c.title}</h1>
      <p class="lead">${c.sum}</p>
      <div class="hero-cta"><a class="btn btn--fill" href="#p${c.id}" data-jump="check">Test yourself</a><a class="btn" href="#cards" data-cards="${c.id}">Cards (${csOf(c.id).length})</a></div>
    </div>
    <div class="ch-beaker">
      ${vessel('beaker', c.sol, m).replace('<svg ', `<svg data-meter="${c.id}" `)}
      <b data-meter="${c.id}">${pct(m)} %</b>
      <span>reading <span data-part="${c.id}:r">${partText(c.id, 'r')}</span> · quiz <span data-part="${c.id}:q">${partText(c.id, 'q')}</span> · cards <span data-part="${c.id}:c">${partText(c.id, 'c')}</span></span>
    </div>
  </header>
  <div class="ch-body">
    <nav class="toc" aria-label="Sections"><span class="eyebrow">Sections</span>
      ${c.sections.map(s => `<a href="#p${c.id}" data-jump="s-${s.id}" data-toc="${s.id}" class="${(S.read[c.id] || []).includes(s.id) ? 'is-read' : ''}"><i></i><span>${s.t}</span></a>`).join('')}
      <a href="#p${c.id}" data-jump="check"><i style="visibility:hidden"></i><span>Test yourself</span></a>
    </nav>
    <div class="prose">
      ${c.sections.map(s => `<section class="sec" id="s-${s.id}" data-sec="${s.id}"><h2>${s.t}</h2>${s.html}<i class="sec-end" aria-hidden="true"></i></section>`).join('')}
      <section class="sec" id="check"><h2>Test yourself</h2>
        <div class="quiz plate" id="chQuiz"><div class="q-start"><p>${qsOf(c.id).length} questions from this chapter${GEN[c.id] ? ' plus a calculation with fresh numbers' : ''}. Questions you have not answered correctly yet come first.</p><button type="button" class="btn btn--fill btn--lg" id="chQuizStart">Start quiz</button></div></div>
      </section>
      <a class="next plate" href="#p${nx.id}" data-flood="${nx.sol}" data-sol="${nx.sol}" style="text-decoration:none;color:inherit;margin:0">
        <span class="next-no">${pad(nx.id)}</span><div><span class="eyebrow">Next chapter</span><h3>${nx.title}</h3><p>${nx.sum}</p></div>${ARROW}</a>
    </div>
  </div>`;
}
function afterChapter(c) {
  if (S.last !== c.id) { S.last = c.id; save(); }
  const start = () => runQuiz($('#chQuiz'), buildQuiz([c.id], 8), { sol: c.sol, again: start });
  $('#chQuizStart').addEventListener('click', start);
  // read: the end of a section was on screen
  const seen = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const id = en.target.parentElement.dataset.sec;
      setTimeout(() => {
        if (!en.target.isConnected) return;
        const r = en.target.getBoundingClientRect();
        if (r.top > innerHeight) return;
        const list = S.read[c.id] || (S.read[c.id] = []);
        if (list.includes(id)) return;
        list.push(id); save(); refreshMeters();
        const t = $(`[data-toc="${id}"]`); if (t) t.classList.add('is-read');
      }, 1300);
    });
  }, { threshold: 0 });
  $$('.sec-end').forEach(el => seen.observe(el));
  const now = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { $$('.toc a').forEach(a => a.classList.toggle('is-now', a.dataset.toc === en.target.dataset.sec)); } });
  }, { rootMargin: '-20% 0px -65% 0px' });
  $$('.sec[data-sec]').forEach(el => now.observe(el));
  observers.push(seen, now);
}

const cardsState = { ch: 0, deck: [], i: 0, known: 0 };
function viewCards() {
  if (typeof S.pref.fc === 'number' && (S.pref.fc === 0 || chOf(S.pref.fc))) cardsState.ch = S.pref.fc;
  return `<header class="page-head"><span class="eyebrow"><b>Cards</b> · ${CARDS.length} questions</span><h1>The answer is below the surface.</h1><p>Answer in your head first, then pour off the liquid. Cards you do not know yet come first.</p></header>
  <div class="fc-bar"><div class="tabs" role="group" aria-label="Chapter">
    <button type="button" class="pick" data-fc="0" aria-pressed="${cardsState.ch === 0}">All</button>
    ${CHAPTERS.map(c => `<button type="button" class="pick" data-sol="${c.sol}" data-fc="${c.id}" aria-pressed="${cardsState.ch === c.id}"><span class="mono">${pad(c.id)}</span>${c.short}</button>`).join('')}
  </div></div>
  <div id="fcHost"></div>
  <p class="fc-hint">space: pour · 1: not yet · 2: I know it</p>`;
}
function afterCards() {
  const host = $('#fcHost');
  const deal = () => {
    const pool = CARDS.filter(c => !cardsState.ch || c.ch === cardsState.ch);
    cardsState.deck = shuffle(pool.filter(c => S.c[c.id] !== 1)).concat(shuffle(pool.filter(c => S.c[c.id] === 1)));
    cardsState.i = 0; cardsState.known = 0; paint();
  };
  const paint = () => {
    const d = cardsState.deck, c = d[cardsState.i];
    if (!c) {
      host.innerHTML = `<div class="empty plate"><span class="eyebrow">End of deck</span><h2>You know ${cardsState.known} of ${d.length}.</h2><p>${cardsState.known === d.length ? 'You know every card in this deck.' : 'Cards you do not know yet will be on top next time.'}</p><button type="button" class="btn btn--fill" id="fcAgain">Another round</button></div>`;
      $('#fcAgain').addEventListener('click', deal); return;
    }
    const ch = chOf(c.ch);
    host.innerHTML = `<article class="fc plate swap" data-sol="${ch.sol}">
      <div class="fc-top"><span class="chip">${pad(ch.id)} · ${ch.title}</span><span class="mono">${cardsState.i + 1} / ${d.length}</span></div>
      <h2 class="fc-q">${c.q}</h2>
      <button type="button" class="fc-vessel" id="fcVessel" aria-expanded="false" aria-label="Show answer">
        <span class="fc-a" aria-hidden="true">${c.a}</span>
        <span class="fc-cover"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v12M6 11l6 6 6-6M5 20h14"/></svg>Pour off and see the answer</span></span>
      </button>
      <div class="fc-actions" hidden><button type="button" class="btn" data-know="0">Not yet</button><button type="button" class="btn btn--fill" data-know="1">I know it</button></div>
    </article>`;
  };
  const flip = () => {
    const v = $('#fcVessel'); if (!v || v.getAttribute('aria-expanded') === 'true') return;
    v.setAttribute('aria-expanded', 'true'); v.removeAttribute('aria-label'); $('.fc-a', v).removeAttribute('aria-hidden'); $('.fc-actions', host).hidden = false;
  };
  const rate = k => {
    const c = cardsState.deck[cardsState.i]; if (!c || $('.fc-actions', host).hidden) return;
    S.c[c.id] = k; logCard(c.id, k); if (k) cardsState.known++; save(); refreshMeters(); cardsState.i++; paint();
  };
  host.addEventListener('click', e => { if (e.target.closest('#fcVessel')) flip(); const b = e.target.closest('[data-know]'); if (b) rate(+b.dataset.know); });
  $('.tabs', view).addEventListener('click', e => { const b = e.target.closest('[data-fc]'); if (!b) return; cardsState.ch = +b.dataset.fc; setPref('fc', cardsState.ch); $$('[data-fc]', view).forEach(x => x.setAttribute('aria-pressed', x === b)); deal(); });
  keyHandler = e => {
    if (e.target.closest('input, textarea') || e.metaKey || e.ctrlKey) return;
    if (e.key === ' ' && !e.target.closest('button, a')) { e.preventDefault(); flip(); }
    if (e.key === '1') rate(0); if (e.key === '2') rate(1);
  };
  deal();
}

const quizState = { chs: CHAPTERS.map(c => c.id), n: 10 };
function viewQuiz() {
  if (S.pref.quiz && Array.isArray(S.pref.quiz.chs)) { quizState.chs = S.pref.quiz.chs.filter(x => chOf(x)); quizState.n = S.pref.quiz.n || 10; }
  return `<header class="page-head"><span class="eyebrow"><b>Quiz</b> · ${QUESTIONS.length} questions and calculations</span><h1>Right answers fizz, wrong ones settle.</h1><p>Pick chapters and a length. Questions you have not answered correctly yet come first.</p></header>
  <div class="quiz plate" id="qHost"></div>`;
}
function afterQuiz() {
  const host = $('#qHost');
  const setup = () => {
    host.dataset.sol = 'am';
    host.innerHTML = `<div class="q-start">
      <div class="q-setup"><span class="eyebrow">Chapters</span><div class="picks" id="qChs">${CHAPTERS.map(c => `<button type="button" class="pick" data-sol="${c.sol}" data-ch="${c.id}" aria-pressed="${quizState.chs.includes(c.id)}"><span class="mono">${pad(c.id)}</span>${c.short}</button>`).join('')}</div></div>
      <div class="q-setup"><span class="eyebrow">Number of questions</span><div class="picks" id="qLen">${[5, 10, 20].map(n => `<button type="button" class="pick" data-n="${n}" aria-pressed="${quizState.n === n}">${n}</button>`).join('')}</div></div>
      <button type="button" class="btn btn--fill btn--lg" id="qGo">Start quiz</button></div>`;
    host.onclick = e => {
      const c = e.target.closest('[data-ch]'), n = e.target.closest('[data-n]');
      if (c) { const id = +c.dataset.ch, on = quizState.chs.includes(id); quizState.chs = on ? quizState.chs.filter(x => x !== id) : quizState.chs.concat(id); setPref('quiz', { chs: quizState.chs, n: quizState.n }); c.setAttribute('aria-pressed', !on); $('#qGo').disabled = !quizState.chs.length; }
      if (n) { quizState.n = +n.dataset.n; setPref('quiz', { chs: quizState.chs, n: quizState.n }); $$('[data-n]', host).forEach(x => x.setAttribute('aria-pressed', x === n)); }
      if (e.target.closest('#qGo')) { host.onclick = null; runQuiz(host, buildQuiz(quizState.chs, quizState.n), { again: setup }); }
    };
  };
  setup();
}

const LAB = [['atom', 'Atom', 'ni'], ['ion', 'Ions', 'cy'], ['config', 'Configuration', 'am'], ['iso', 'Isotopes', 'co'], ['ld50', 'LD₅₀', 'mn'], ['excite', 'Excited state', 'cu']];
let labTab = 'atom';
function viewLab() {
  if (S.pref.lab && LAB.some(t => t[0] === S.pref.lab)) labTab = S.pref.lab;
  return `<header class="page-head"><span class="eyebrow"><b>Lab</b> · 6 tools</span><h1>Try it yourself.</h1><p>The same tools as in the chapters, in one place.</p></header>
  <div class="tabs" role="tablist" aria-label="Tools">${LAB.map(t => `<button type="button" class="pick" role="tab" data-sol="${t[2]}" data-tab="${t[0]}" aria-selected="${labTab === t[0]}">${t[1]}</button>`).join('')}</div>
  <div id="labHost"></div>`;
}
function afterLab() {
  const host = $('#labHost');
  const paint = () => { const t = LAB.find(x => x[0] === labTab); host.dataset.sol = t[2]; host.innerHTML = `<div data-w="${t[0]}"></div>`; mountWidgets(host); host.firstElementChild.style.animation = 'rise .45s var(--pour) both'; };
  $('.tabs', view).addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (!b) return; labTab = b.dataset.tab; setPref('lab', labTab); $$('[data-tab]', view).forEach(x => x.setAttribute('aria-selected', x === b)); paint(); });
  paint();
}

/* ---------------------------------------------------------------- progress */
function viewProfile() {
  return `<header class="page-head"><span class="eyebrow"><b>Progress</b> · this browser</span><h1>Your progress.</h1></header><div id="profHost"></div>`;
}
function historyHTML() {
  const runs = (S.runs || []).slice().reverse();
  const answers = Object.values(S.qa || {}).reduce((a, x) => [a[0] + x[0], a[1] + x[1]], [0, 0]);
  const cards = Object.values(S.ca || {}).reduce((a, x) => a + x[0] + x[1], 0);
  const when = t => new Date(t).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  return `<div class="prof-hist"><div class="prof-hist-head"><span class="eyebrow">History</span><span class="mono">${runs.length} quizzes · ${answers[0] + answers[1]} answers (${answers[0]} correct) · ${cards} card ratings</span></div>
    ${runs.length ? `<ol class="prof-runs">${runs.slice(0, 8).map(r => `<li><span class="mono">${when(r.t)}</span><span class="prof-run-ch">${r.ch.map(c => pad(c)).join(' · ')}</span><span class="capillary" style="--v:${r.r / r.n}"><i></i></span><b>${r.r}/${r.n}</b></li>`).join('')}</ol>` : '<p class="w-note">Your first quiz result will show up here.</p>'}</div>`;
}
function paintProfile() {
  const host = $('#profHost'); if (!host) return;
  const t = total();
  const solved = QUESTIONS.filter(q => S.q[q.id] === 1).length, known = CARDS.filter(c => S.c[c.id] === 1).length;
  const read = CHAPTERS.reduce((a, c) => a + (S.read[c.id] || []).length, 0), secs = CHAPTERS.reduce((a, c) => a + c.sections.length, 0);
  host.innerHTML = `<div class="prof plate">
    <p class="w-note">Progress is saved only in this browser. Nothing is sent to a server, and clearing site data resets it.</p>
    <div class="prof-stats">
      <div class="stat"><b>${pct(t)}<small>%</small></b><span>mastered overall</span></div>
      <div class="stat"><b>${read}<small>/ ${secs}</small></b><span>sections read</span></div>
      <div class="stat"><b>${solved}<small>/ ${QUESTIONS.length}</small></b><span>questions correct</span></div>
      <div class="stat"><b>${known}<small>/ ${CARDS.length}</small></b><span>cards you know</span></div></div>
    <div class="prof-chs">${CHAPTERS.map(c => { const m = mastery(c.id); return `<a class="prof-ch" href="#p${c.id}" data-sol="${c.sol}"><span class="mono">${pad(c.id)}</span><span class="prof-ch-t">${c.short}</span><span class="capillary" style="--v:${m}"${m ? '' : ' data-empty="1"'}><i></i></span><span class="mono">${pct(m)} %</span></a>`; }).join('')}</div>
    ${historyHTML()}
  </div>`;
}

function viewLang() {
  return `<header class="page-head"><span class="eyebrow"><b>Meniskus</b> · design language</span><h1>An interface that behaves like liquid in glass.</h1><p>The language was made for this app alone. Everything that measures progress is a vessel; everything you can press fills up.</p></header>
  <div class="lang">
    <section class="lang-sec"><h2>Three materials</h2>
      <div class="principles">
        <div class="tile plate"><span class="eyebrow">Surface</span><h4>Porcelain</h4><p>A cool white glazed plate with a sharp top edge and a rounded bottom. It carries text and tables and never competes with the content.</p></div>
        <div class="tile plate"><span class="eyebrow">Vessel</span><h4>Borosilicate</h4><p>Glass is drawn with a double line: outer and inner wall. No blur and no frosted panels. It has an engraved measuring scale.</p></div>
        <div class="tile plate"><span class="eyebrow">State</span><h4>Solution</h4><p>Colour is always a liquid with a surface. It gets darker with depth, because light travels further. In dark mode it fluoresces.</p></div>
      </div></section>
    <section class="lang-sec"><h2>Palette: seven solutions</h2><p>The colours are not picked by feel. Each is the colour of a real aqueous solution and belongs to one chapter.</p>
      <div class="vials plate">${CHAPTERS.map(c => `<div class="vial" data-sol="${c.sol}">${vessel('tube', c.sol, 0.78)}<b>${c.solName}</b><span>${c.solFull.split(',')[1].trim().replace(' solution', '')}</span></div>`).join('')}</div>
      <div class="swatches">${[['--bench', 'bench'], ['--plate', 'plate'], ['--plate-2', 'plate 2'], ['--bench-2', 'well'], ['--glass', 'glass'], ['--ink-3', 'ink 3'], ['--ink-2', 'ink 2'], ['--ink', 'ink']].map((s, i) => `<div class="swatch" style="background:var(${s[0]});color:var(${i > 3 ? '--plate' : '--ink'})">${s[1]}<br>${s[0]}</div>`).join('')}</div></section>
    <section class="lang-sec"><h2>Typography</h2>
      <div class="specimen plate"><div class="d">Level 0.17 mg</div><p class="b">Headings are set in condensed Bricolage Grotesque, body text in Instrument Sans. Numbers, units and scale marks are in Martian Mono, like the engraving on a measuring cylinder.</p><p class="m">1s² 2s² 2p⁶ · LD₅₀ = 8.5 mg/kg · A = Z + N · [Ar] 4s² 3d¹⁰ 4p¹</p></div></section>
    <section class="lang-sec"><h2>Shape: the open vessel</h2><p>Every element has a tight top edge and a rounded bottom, like a beaker or a test tube. Pills and drops are reserved for labels and selection.</p>
      <div class="demo plate"><button type="button" class="btn btn--fill">Filled button</button><button type="button" class="btn">Glass button</button><button type="button" class="pick" aria-pressed="true">Selected</button><button type="button" class="pick" aria-pressed="false">Not selected</button><span class="chip">CuSO₄(aq)</span><span class="capillary" style="--v:.62;width:140px"><i></i></span></div></section>
    <section class="lang-sec"><h2>Motion: five verbs</h2>
      <div class="principles">
        <div class="tile plate"><h4>Pour</h4><p>The level rises with a slight overshoot. That is how every bit of progress shows.</p></div>
        <div class="tile plate"><h4>Slosh</h4><p>On touch the liquid tilts and settles. The test tubes on the home page react to the pointer.</p></div>
        <div class="tile plate"><h4>Fizz</h4><p>A correct answer releases bubbles.</p></div>
        <div class="tile plate"><h4>Settle</h4><p>A wrong answer leaves a precipitate at the bottom.</p></div>
        <div class="tile plate"><h4>Flood</h4><p>When you enter a chapter, its solution floods the screen and drains away.</p></div>
      </div>
      <div class="demo plate"><button type="button" class="btn btn--fill" id="demoFlood">Trigger a flood</button><button type="button" class="btn" id="demoPour">Fill the tubes</button></div></section>
  </div>`;
}
function afterLang() {
  $('#demoFlood').addEventListener('click', () => flood(pick(SOLS), () => {}));
  $('#demoPour').addEventListener('click', () => $$('.vial .vessel').forEach((v, i) => { Liquid.set(v, 0.15); setTimeout(() => Liquid.set(v, rnd(.55, .95)), 350 + i * 90); }));
}

/* ---------------------------------------------------------------- routing */
let keyHandler = null, pendingJump = null;
function parseRoute() {
  const h = (location.hash || '').slice(1);
  const m = /^p([1-7])$/.exec(h);
  if (m) return { name: 'p', ch: chOf(+m[1]) };
  return { name: ['cards', 'quiz', 'lab', 'design', 'progress'].includes(h) ? h : 'home' };
}
function render(scrollTop = true) {
  cleanup(); keyHandler = null;
  const r = parseRoute();
  const sol = r.name === 'p' ? r.ch.sol : 'am';
  document.body.dataset.sol = sol;
  view.innerHTML = r.name === 'p' ? viewChapter(r.ch) : r.name === 'cards' ? viewCards() : r.name === 'quiz' ? viewQuiz() : r.name === 'lab' ? viewLab() : r.name === 'design' ? viewLang() : r.name === 'progress' ? viewProfile() : viewHome();
  mountWidgets(view);
  if (r.name === 'p') afterChapter(r.ch); else if (r.name === 'cards') afterCards(); else if (r.name === 'quiz') afterQuiz(); else if (r.name === 'lab') afterLab(); else if (r.name === 'design') afterLang(); else if (r.name === 'progress') paintProfile(); else afterHome();
  Liquid.scan(view);
  refreshMeters();
  const nav = r.name === 'p' || r.name === 'design' || r.name === 'progress' ? 'home' : r.name;
  const links = $$('#dock a');
  links.forEach((a, i) => { const on = a.dataset.nav === nav; if (on) { a.setAttribute('aria-current', 'page'); const d = $('#dockDrop'); if (d.style.getPropertyValue('--i') !== String(i)) { d.style.setProperty('--i', i); d.classList.remove('go'); void d.offsetWidth; d.classList.add('go'); } } else a.removeAttribute('aria-current'); });
  if (scrollTop) {
    if (pendingJump) { const t = document.getElementById(pendingJump); pendingJump = null; if (t) { t.scrollIntoView(); return; } }
    window.scrollTo(0, 0);
  }
}
function afterHome() {
  const rack = $('#rack'); if (!rack) return;
  const bar = $('.rack-bar', rack), v = $('.vessel', rack);
  const place = () => { const r = rack.getBoundingClientRect(), b = v.getBoundingClientRect(); bar.style.setProperty('--bar-y', (b.top - r.top + b.height * 0.115) + 'px'); };
  place(); const ro = new ResizeObserver(place); ro.observe(rack); observers.push(ro);
  let lx = 0;
  rack.addEventListener('pointermove', e => {
    const dx = e.clientX - lx; lx = e.clientX;
    if (Math.abs(dx) < 6) return;
    const t = e.target.closest('.tube'); if (t) Liquid.kick($('.vessel', t), Math.min(1, Math.abs(dx) / 40) * 0.35);
  });
  rack.addEventListener('pointerenter', e => { lx = e.clientX; });
  $$('.tube', rack).forEach(t => t.addEventListener('pointerenter', () => Liquid.kick($('.vessel', t), 0.5)));
}

const floodEl = $('#flood');
let flooding = false;
function flood(sol, mid) {
  if (reduced() || flooding) { mid(); return; }
  flooding = true;
  floodEl.dataset.sol = sol; floodEl.className = 'flood'; void floodEl.offsetWidth; floodEl.classList.add('up');
  setTimeout(() => {
    mid();
    requestAnimationFrame(() => { floodEl.classList.remove('up'); floodEl.classList.add('down'); setTimeout(() => { floodEl.className = 'flood'; flooding = false; }, 600); });
  }, 480);
}

document.addEventListener('click', e => {
  const a = e.target.closest('a');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
  if (a.dataset.jump) { e.preventDefault(); const t = document.getElementById(a.dataset.jump); if (t) t.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' }); return; }
  if (a.dataset.cards) { cardsState.ch = +a.dataset.cards; setPref('fc', cardsState.ch); return; }
  if (a.dataset.flood) {
    const href = a.getAttribute('href');
    if (href === location.hash) return;
    e.preventDefault();
    flood(a.dataset.flood, () => { location.hash = href; });
  }
});
document.addEventListener('keydown', e => { if (keyHandler) keyHandler(e); });
window.addEventListener('hashchange', () => render());

function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2200); }
$('#resetBtn').addEventListener('click', () => { $('#resetConfirm').hidden = false; $('#resetNo').focus(); });
$('#resetNo').addEventListener('click', () => { $('#resetConfirm').hidden = true; });
$('#resetYes').addEventListener('click', () => { S = blank(); save(); $('#resetConfirm').hidden = true; render(); toast('Progress cleared.'); });

/* ------------------------------------------------------------------ start */
$('#svgDefs').innerHTML = SOLS.map(s => `<linearGradient id="lg-${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--${s})"/><stop offset="1" style="stop-color:var(--${s}-deep)"/></linearGradient>`).join('');
loadLocal();
render();
void sup;
})();
