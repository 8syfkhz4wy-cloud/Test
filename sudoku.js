// Sudoku: erzeugt Rätsel mit genau einer Lösung, speichert den Stand im Browser.
{
const $ = id => document.getElementById(id), KEY = 'sunset-sudoku';
const LEVELS = { leicht: 42, mittel: 34, schwer: 28 }; // Anzahl vorgegebener Zahlen
const row = i => i / 9 | 0, col = i => i % 9, box = i => (row(i) / 3 | 0) * 3 + (col(i) / 3 | 0);
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Zählt Lösungen bis zum Limit; grid enthält danach bei limit = 1 die gefundene Lösung
function solve(grid, limit, random) {
  const R = Array(9).fill(0), C = Array(9).fill(0), B = Array(9).fill(0);
  grid.forEach((v, i) => { if (v) { const m = 1 << v; R[row(i)] |= m; C[col(i)] |= m; B[box(i)] |= m; } });
  let found = 0;
  const go = () => {
    let best = -1, opts = null;
    for (let i = 0; i < 81; i++) if (!grid[i]) {
      const used = R[row(i)] | C[col(i)] | B[box(i)], o = [];
      for (let v = 1; v < 10; v++) if (!(used >> v & 1)) o.push(v);
      if (!opts || o.length < opts.length) { best = i; opts = o; if (o.length < 2) break; }
    }
    if (best < 0) return ++found >= limit;
    if (random) shuffle(opts);
    for (const v of opts) {
      const m = 1 << v, r = row(best), c = col(best), b = box(best);
      grid[best] = v; R[r] |= m; C[c] |= m; B[b] |= m;
      if (go()) return true;
      grid[best] = 0; R[r] ^= m; C[c] ^= m; B[b] ^= m;
    }
    return false;
  };
  go();
  return found;
}
function create(level) {
  const full = Array(81).fill(0); solve(full, 1, true);
  const p = full.slice(); let left = 81;
  for (const i of shuffle([...Array(81).keys()])) {
    if (left <= LEVELS[level]) break;
    const old = p[i]; p[i] = 0;
    if (solve(p.slice(), 2) === 1) left--; else p[i] = old;
  }
  return { level, given: p, full, v: p.slice(), n: Array(81).fill(0), t: 0, tips: 0, done: false };
}

let g = null, sel = 40, notes = false, undo = [];
// Beschädigter Stand: lieber ein neues Spiel als eines, das sich nicht lösen lässt
const int = (v, max) => Number.isInteger(v) && v >= 0 && v <= max;
const valid = o => ['v', 'full', 'given', 'n'].every(k => Array.isArray(o?.[k]) && o[k].length === 81) && Object.hasOwn(LEVELS, o.level) && int(o.t, 1e9) && (o.tips == null || int(o.tips, 1e9))
  && o.full.every((f, i) => int(f, 9) && f && int(o.v[i], 9) && int(o.n[i], 1023) && (!o.given[i] ? o.given[i] === 0 : o.given[i] === f && o.v[i] === f))
  && [row, col, box].every(at => new Set(o.full.map((f, i) => at(i) * 10 + f)).size === 81);
try { const o = JSON.parse(localStorage.getItem(KEY)); if (valid(o)) g = { ...o, tips: o.tips || 0, done: o.v.every((v, i) => v === o.full[i]) }; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(g)); } catch {} };
const time = () => `${g.t / 60 | 0}:${String(g.t % 60).padStart(2, '0')}`;

$('grid').innerHTML = Array.from({ length: 81 }, (_, i) => `<button data-c="${i}" class="${col(i) % 3 === 2 && col(i) < 8 ? 'r' : ''} ${row(i) % 3 === 2 && row(i) < 8 ? 'b' : ''}"></button>`).join('');
$('pad').innerHTML = Array.from({ length: 9 }, (_, i) => `<button data-n="${i + 1}">${i + 1}<small></small></button>`).join('');
const cells = [...$('grid').children];

function draw() {
  if (!g) { g = create('leicht'); save(); }
  const cur = g.v[sel];
  cells.forEach((el, i) => {
    const v = g.v[i], wrong = v && v !== g.full[i];
    for (const [c, on] of Object.entries({ given: g.given[i], wrong, sel: i === sel, same: v && v === cur && i !== sel, peer: row(i) === row(sel) || col(i) === col(sel) || box(i) === box(sel) })) el.classList.toggle(c, !!on);
    el.tabIndex = i === sel ? 0 : -1;
    if (v) el.textContent = v;
    else el.innerHTML = g.n[i] ? `<span>${Array.from({ length: 9 }, (_, k) => `<i>${g.n[i] >> (k + 1) & 1 ? k + 1 : ''}</i>`).join('')}</span>` : '';
    el.setAttribute('aria-label', `Zeile ${row(i) + 1}, Spalte ${col(i) + 1}: ${v || 'leer'}${g.given[i] ? ', vorgegeben' : wrong ? ', falsch' : ''}`);
  });
  document.querySelectorAll('#pad button').forEach(b => {
    const n = Number(b.dataset.n), left = 9 - g.v.filter((v, i) => v === n && v === g.full[i]).length;
    b.lastChild.innerHTML = `<span class="hid"> noch </span>${left}`; b.disabled = !left || g.done;
  });
  document.querySelectorAll('#levels button').forEach(b => b.setAttribute('aria-pressed', b.dataset.level === g.level));
  $('su-notes').setAttribute('aria-pressed', notes);
  $('su-undo').disabled = !undo.length || g.done;
  $('su-erase').disabled = $('su-hint').disabled = $('su-notes').disabled = g.done;
  $('su-time').textContent = time();
  $('su-msg').textContent = g.done ? `Gelöst in ${time()} Minuten${g.tips ? `, mit ${g.tips} ${g.tips === 1 ? 'Tipp' : 'Tipps'}` : ', ganz ohne Tipps'}. Stark!` : '';
}
const keep = () => { undo.push([g.v.slice(), g.n.slice()]); if (undo.length > 200) undo.shift(); };
function put(n) {
  if (g.done || g.given[sel] || g.v[sel] === g.full[sel]) return; // Richtiges bleibt stehen
  if (notes && n) { if (g.v[sel]) return; keep(); g.n[sel] ^= 1 << n; }
  else {
    if (!n && !g.v[sel] && !g.n[sel]) return;
    keep(); if (!g.v[sel] && !n || n === g.full[sel]) g.n[sel] = 0; g.v[sel] = g.v[sel] === n ? 0 : n; // Notizen überstehen einen Fehlgriff
    // Passende Notizen in Zeile, Spalte und Block aufräumen
    if (n && n === g.full[sel]) for (let i = 0; i < 81; i++) if (row(i) === row(sel) || col(i) === col(sel) || box(i) === box(sel)) g.n[i] &= ~(1 << n);
    if (g.v.every((v, i) => v === g.full[i])) { g.done = true; undo = []; window.burst?.($('grid')); }
  }
  save(); draw();
}
function hint() {
  if (g.done) return;
  if (g.v[sel] === g.full[sel]) sel = shuffle([...Array(81).keys()].filter(i => g.v[i] !== g.full[i]))[0];
  const was = notes; notes = false; g.tips++;
  put(g.full[sel]); notes = was; draw();
}
let ask = 0;
function fresh(level, b) {
  // Angefangenes Spiel nicht aus Versehen verlieren: zweimal tippen
  if (!g.done && g.v.some((v, i) => v !== g.given[i]) && ask !== level) { ask = level; $('su-msg').textContent = `Nochmals auf «${b.textContent}» tippen, um neu zu beginnen. Dein Spiel geht dabei verloren.`; return; }
  ask = 0; g = create(level); undo = []; notes = false; sel = g.v.indexOf(0); save(); draw();
}
$('v-sudoku').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.level) return fresh(b.dataset.level, b);
  ask = 0;
  if (b.dataset.c) { sel = Number(b.dataset.c); draw(); }
  else if (b.dataset.n) put(Number(b.dataset.n));
  else if (b.id === 'su-notes') { notes = !notes; draw(); }
  else if (b.id === 'su-erase') put(0);
  else if (b.id === 'su-hint') hint();
  else if (b.id === 'su-undo' && undo.length) { [g.v, g.n] = undo.pop(); save(); draw(); }
});
document.addEventListener('keydown', e => {
  if ($('v-sudoku').hidden || !g || !e.key || e.ctrlKey || e.metaKey || e.altKey) return;
  if (/^([1-9nN]|Backspace|Delete|Arrow\w+)$/.test(e.key)) ask = 0; // Enter und Leertaste bestätigen den Knopf
  const move = { ArrowUp: -9, ArrowDown: 9, ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (move && $('grid').contains(document.activeElement)) {
    const to = sel + move;
    if (to >= 0 && to < 81 && (Math.abs(move) === 9 || row(to) === row(sel))) { sel = to; draw(); cells[sel].focus(); }
  } else if (/^[1-9]$/.test(e.key)) put(Number(e.key));
  else if (e.key === 'Backspace' || e.key === 'Delete') put(0);
  else if (e.key.toLowerCase() === 'n') { notes = !notes; draw(); }
  else return;
  e.preventDefault();
});
setInterval(() => { if (g && !g.done && !document.hidden && !$('v-sudoku').hidden) { g.t++; $('su-time').textContent = time(); if (g.t % 10 === 0) save(); } }, 1000);
document.addEventListener('visibilitychange', () => { if (document.hidden && g && !g.done && !$('v-sudoku').hidden) save(); }); // Spielzeit nicht verlieren
window.Sudoku = { draw, create, solve };
}
