// Silvester-Countdown bis Mitternacht in der Schweiz. Nach dem 2. Januar 2027 erscheint er nicht mehr.
{
const $ = id => document.getElementById(id);
const START = Date.parse('2026-12-29T23:00:00Z'); // 30. Dezember 2026, 00:00 in Zürich
const ZIEL = Date.parse('2026-12-31T23:00:00Z'); // 1. Januar 2027, 00:00 in Zürich
const ENDE = Date.parse('2027-01-02T23:00:00Z'); // ab 3. Januar 2027 nicht mehr zeigen
const KEY = 'silvester-zu';
const ruhig = matchMedia('(prefers-reduced-motion:reduce)');
const karte = $('silvester'), uhr = $('silvesterzeit'), titel = $('silvestertitel'), text = $('silvestertext'), zu = $('silvesterzu');
const brett = $('feuer');
let tick = 0, raf = 0, teile = [], ctx;

function zuFrueh() { return Date.now() < START || Date.now() >= ENDE; }
function jahrNeu() { return Date.now() >= ZIEL; }
function versteckt() { try { return sessionStorage.getItem(KEY) === '1'; } catch { return false; } }
function merken() { try { sessionStorage.setItem(KEY, '1'); } catch {} }

function rest() {
  const ms = Math.max(0, ZIEL - Date.now());
  const s = Math.floor(ms / 1000);
  return { t: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
}
const zwei = n => String(n).padStart(2, '0');

const aufHeute = () => !$('v-heute')?.hidden;
function zeigen() {
  if (!karte || zuFrueh() || versteckt()) { karte && (karte.hidden = true); stopFeuer(); return; }
  karte.hidden = false;
  if (!aufHeute()) { stopFeuer(); return; }
  if (jahrNeu()) {
    karte.classList.add('neu');
    titel.textContent = 'Frohes neues Jahr 2027!';
    text.textContent = 'Mitternacht in der Schweiz ist vorbei. Ein gutes, gesundes neues Jahr.';
    uhr.hidden = true;
  } else {
    karte.classList.remove('neu');
    titel.textContent = 'Silvester-Countdown';
    text.textContent = 'Noch bis Mitternacht in der Schweiz, dann beginnt 2027.';
    uhr.hidden = false;
    const r = rest();
    uhr.innerHTML = [['Tage', r.t], ['Stunden', r.h], ['Minuten', r.m], ['Sekunden', r.s]].map(([l, n]) => `<span><b>${l === 'Tage' ? n : zwei(n)}</b><small>${l}</small></span>`).join('');
  }
  startFeuer();
}

function schliessen() {
  merken();
  karte.hidden = true;
  stopFeuer();
  clearInterval(tick); tick = 0;
}

function farbe() { return ['#ffe08a', '#ff5fa2', '#ffb3a1', '#fff1f7', '#7fe3d2', '#c3a6ff'][Math.floor(Math.random() * 6)]; }
function knall(x, y) {
  const c = farbe(), n = jahrNeu() ? 42 : 28;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = 1.2 + Math.random() * 3.4;
    teile.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, c, g: 0.035 + Math.random() * 0.02 });
  }
}
function startFeuer() {
  if (!brett || ruhig.matches) { stopFeuer(); return; }
  brett.hidden = false;
  ctx = brett.getContext('2d');
  const fit = () => { brett.width = brett.clientWidth || innerWidth; brett.height = brett.clientHeight || 320; };
  fit();
  if (!raf) {
    let last = 0;
    const loop = t => {
      raf = requestAnimationFrame(loop);
      if (!ctx || !aufHeute()) return;
      ctx.clearRect(0, 0, brett.width, brett.height);
      if (t - last > (jahrNeu() ? 700 : 1400)) { last = t; knall(brett.width * (0.18 + Math.random() * 0.64), brett.height * (0.18 + Math.random() * 0.45)); }
      teile = teile.filter(p => p.l > 0.04);
      for (const p of teile) {
        p.x += p.vx; p.y += p.vy; p.vy += p.g; p.l *= 0.975;
        ctx.globalAlpha = p.l; ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, 2.1, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(loop);
    addEventListener('resize', fit);
  }
}
function stopFeuer() {
  cancelAnimationFrame(raf); raf = 0; teile = [];
  if (brett) { brett.hidden = true; ctx && ctx.clearRect(0, 0, brett.width, brett.height); }
}

if (karte && !zuFrueh()) {
  zeigen();
  tick = setInterval(zeigen, 1000);
  zu.onclick = schliessen;
  addEventListener('hashchange', zeigen);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !karte.hidden && aufHeute()) schliessen(); });
}
}
