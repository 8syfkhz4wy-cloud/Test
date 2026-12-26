{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const NAMES = { mathe: 'Mathematik', chemie: 'Chemie', biologie: 'Biologie', physik: 'Physik', mental: 'Mental' };
const SUBJECTS = Object.keys(NAMES);
const PICS = {
  mathe: 'M4 44h40M10 48V4M12 8c6 40 20 40 26 0',
  chemie: 'M18 4h12M20 4v14L7 40c-2 3 0 5 3 5h28c3 0 5-2 3-5L28 18V4M13 31h22M20 38h.1M28 36h.1',
  biologie: 'M8 44C10 20 20 6 42 5c1 24-12 36-30 32M8 44c6-12 13-20 23-28M18 28v-9M24 23h9',
  physik: 'M6 6h36M24 6 38 34M24 6v32M44 38a6 6 0 1 1-12 0 6 6 0 0 1 12 0M12 34c6 6 12 7 18 5',
  mental: 'M24 44c-9 0-18-5-20-14 6-1 11 1 15 5-4-8-2-17 5-25 7 8 9 17 5 25 4-4 9-6 15-5-2 9-11 14-20 14z'
};
const pic = s => `<svg class="pic" viewBox="0 0 48 48" aria-hidden="true"><path d="${PICS[s]}"/></svg>`;

// Tage als ganze Zahlen, immer nach lokalem Kalender
const DAY = 864e5, START = Date.UTC(2026, 11, 26) / DAY;
const today = () => { const d = new Date(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY; };
const fmt = (n, o) => new Date(n * DAY).toLocaleDateString('de-CH', { timeZone: 'UTC', ...o });
const tipIndex = (s, day) => { const n = TIPS[s].length; return ((day - START) % n + n) % n; };

// Speicher: a = Antworten pro Tag, act = aktive Tage, fav = gemerkt, bad = nochmals üben, ex = Prüfungen
const KEY = 'gipfelroute';
let db = { a: {}, act: {}, fav: {}, bad: {}, ex: [] };
try { db = { ...db, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch {} };

let now = today(), day = now, filter = 'alle';
const practice = {}; // Antworten in «Wissen», nur für diesen Besuch

// Feste Reihenfolge pro Frage, damit die richtige Antwort nicht immer oben steht
const order = (s, i) => [[0, 1, 2], [1, 0, 2], [2, 1, 0], [1, 2, 0], [0, 2, 1], [2, 0, 1]][(i * 5 + SUBJECTS.indexOf(s)) % 6];

function card(s, i, picked, where) {
  const t = TIPS[s][i].map(x => x.replace(/ ([−+·]) /g, '\u00a0$1\u00a0')), id = s + '-' + i, fav = !!db.fav[id];
  const keep = `<button class="quiet save" data-fav="${id}" aria-pressed="${fav}">${fav ? 'Gemerkt' : 'Merken'}</button>`;
  let body;
  if (s === 'mental') {
    body = `<div class="try"><b>Übung:</b> ${t[3]}</div><div class="row">` +
      (where === 'today' ? `<button class="main" data-done="${s}" ${picked != null ? 'disabled' : ''}>${picked != null ? 'Gemacht' : 'Hab ich gemacht'}</button>` : '') + keep + '</div>';
  } else {
    const open = picked == null;
    body = `<p class="q">${t[3]}</p><div class="ans">` + order(s, i).map(k => {
      const c = open ? '' : k === 0 ? 'yes' : k === picked ? 'no' : '';
      const mark = c === 'yes' ? 'Richtig' : c === 'no' ? 'Deine Antwort' : '';
      return `<button class="${c}" data-ans="${k}" ${open ? '' : 'disabled'}><span>${t[4 + k]}</span><small>${mark}</small></button>`;
    }).join('') + `</div>` + (open ? '' : `<p role="status"><b>${picked === 0 ? 'Genau.' : 'Noch nicht.'}</b> ${t[7]}</p>`) +
      `<div class="row">${!open && where === 'list' ? `<button class="quiet" data-again="${id}">Nochmals versuchen</button>` : ''}${keep}</div>`;
  }
  return `<article class="tip" style="background:var(--${s})" data-id="${id}" data-where="${where}" ${where === 'today' ? `id="t-${s}"` : ''}>${pic(s)}<p class="sub">${NAMES[s]}: ${t[0]}</p><h3>${t[1]}</h3><p>${t[2]}</p>${body}</article>`;
}

function streak() {
  let d = db.act[now] ? now : now - 1, n = 0;
  while (db.act[d]) { n++; d--; }
  return n;
}

const POS = { mathe: [365, 392], chemie: [545, 358], biologie: [750, 305], physik: [610, 232], mental: [640, 96] };
function drawToday() {
  const got = db.a[day] || {}, left = SUBJECTS.filter(s => got[s] == null), n = streak();
  const h = new Date().getHours();
  $('hello').textContent = (h < 11 ? 'Guten Morgen' : h < 18 ? 'Hoi' : 'Guten Abend') + ' Maylin';
  const run = n > 1 ? ` Du bist ${n} Tage in Folge dabei.` : '';
  $('status').textContent = (!left.length ? 'Gipfel erreicht. Alle fünf Etappen geschafft!' : left.length === 5 ? 'Fünf kurze Etappen bis zum Gipfel.' : left.length === 1 ? 'Noch eine Etappe bis zum Gipfel.' : `Noch ${left.length} Etappen bis zum Gipfel.`) + run;
  $('stops').innerHTML = SUBJECTS.map(s => {
    const [x, y] = POS[s], ok = got[s] != null;
    const hiker = s === left[0] ? `<g transform="translate(${s === 'mental' ? -44 : -42} -6)"><path d="M-9 -20q-9 2 -7 16h8z" style="fill:var(--mathe);stroke:none"/><path d="M0 -22v20l-7 18M0 -2l8 18M0 -16l11 8" style="stroke:var(--coral);stroke-width:7"/><path d="M13 -16v32" style="stroke:#fff;stroke-width:3"/><circle cy="-32" r="8" style="fill:#ffd9bd;stroke:none"/><path d="M-10 -35h20" style="stroke:var(--coral);stroke-width:5"/></g>` : '';
    const flag = s === 'mental' && ok ? '<path d="M0 -16v-46" style="stroke:#fff"/><path d="M2 -62h38l-10 12 10 12H2z" style="fill:var(--coral);stroke:none"/>' : '';
    return `<g class="stop ${ok ? 'ok' : ''} ${s === 'mental' ? 'top' : ''}" transform="translate(${x} ${y})" data-go="${s}" role="button" tabindex="0" aria-label="${NAMES[s]}${ok ? ', erledigt' : ''}"><rect x="-26" y="-26" width="150" height="52" fill="transparent"/>${flag}${hiker}<circle r="15"/>${ok ? '<path d="M-6 0l4 5 8-9"/>' : ''}<text x="${s === 'mathe' || s === 'physik' ? 20 : 26}" y="${s === 'mental' ? -2 : s === 'mathe' || s === 'physik' ? -13 : 8}">${s === 'mathe' ? 'Mathe' : NAMES[s]}</text></g>`;
  }).join('');
  $('dayname').textContent = (day === now ? 'Heute, ' : day === now - 1 ? 'Gestern, ' : '') + fmt(day, { weekday: 'long', day: 'numeric', month: 'long' });
  $('next').disabled = day >= now;
  $('prev').disabled = day <= now - 27;
  $('today').innerHTML = SUBJECTS.map(s => card(s, tipIndex(s, day), got[s], 'today')).join('');
}

function drawList() {
  const opts = [['alle', 'Alle'], ...SUBJECTS.slice(0, 4).map(s => [s, NAMES[s]]), ['fav', 'Gemerkt'], ['bad', 'Nochmals üben']];
  $('chips').innerHTML = opts.map(([k, l]) => `<button data-filter="${k}" aria-pressed="${filter === k}">${l}</button>`).join('');
  const q = $('search').value.trim().toLowerCase();
  const hits = SUBJECTS.flatMap(s => TIPS[s].map((t, i) => [s, i, t])).filter(([s, i, t]) => {
    const id = s + '-' + i;
    const f = filter === 'fav' ? db.fav[id] : filter === 'bad' ? db.bad[id] || practice[id] != null : filter === 'alle' ? q || s !== 'mental' : s === filter;
    return f && (!q || (NAMES[s] + ' ' + t.slice(0, 4).join(' ')).toLowerCase().includes(q));
  });
  $('list').innerHTML = hits.map(([s, i]) => card(s, i, practice[s + '-' + i], 'list')).join('') ||
    `<p class="empty">${q ? 'Dazu gibt es noch keinen Tipp. Versuch ein kürzeres Wort.' : filter === 'fav' ? 'Noch nichts gemerkt. Tippe bei einem Tipp auf «Merken».' : 'Hier ist alles erledigt. Falsch beantwortete Fragen erscheinen hier.'}</p>`;
}

const STEPS = [
  [7, 'Überblick: Stoff auflisten und markieren, was sicher ist und was nicht.'],
  [5, 'Schwächstes Thema zuerst: verstehen, dann drei Aufgaben lösen.'],
  [3, 'Abfragen: Heft zu, alles Wichtige aus dem Kopf aufschreiben.'],
  [2, 'Probelauf: Aufgaben mit Stoppuhr und ohne Unterlagen lösen.'],
  [1, 'Nur noch kurz repetieren, Tasche packen, früh schlafen.'],
  [0, 'Prüfungstag: lang ausatmen, überfliegen, mit dem Sicheren beginnen.']
];
function drawExams() {
  const list = db.ex.filter(e => e.d >= now).sort((a, b) => a.d - b.d);
  $('exams').innerHTML = list.map(e => {
    const n = e.d - now, cur = STEPS.filter(([k]) => k >= n).pop();
    return `<article class="exam"><header><div class="count" style="background:var(--${e.s})">${n ? `<b>${n}</b>${n === 1 ? 'Tag' : 'Tage'}` : '<b style="font-size:24px">Heute</b>'}</div><div><h2>${esc(e.t)}</h2><p>${e.s === 'mental' ? '' : NAMES[e.s] + ', '}${fmt(e.d, { weekday: 'long', day: 'numeric', month: 'long' })}</p><button class="quiet" style="margin-left:-10px" data-del="${e.id}">Löschen</button></div></header>
<ol class="plan">${STEPS.filter(s => s[0] <= n || s === cur).map(s => `<li class="${s === cur ? 'now' : ''}"><span>${s === cur ? 'Jetzt' : fmt(e.d - s[0], { weekday: 'short', day: 'numeric', month: 'numeric' })}</span><span>${s[1]}</span></li>`).join('')}</ol></article>`;
  }).join('') || '<p class="empty">Keine Prüfung eingetragen. Trag oben die nächste ein, dann erscheint hier dein Lernplan.</p>';
}
const drawMental = () => { $('mentals').innerHTML = TIPS.mental.map((_, i) => card('mental', i, null, 'list')).join(''); };

const VIEWS = { heute: drawToday, wissen: drawList, pruefungen: drawExams, mental: drawMental };
const view = () => VIEWS[location.hash.slice(1)] ? location.hash.slice(1) : 'heute';
function show() {
  const v = view();
  for (const k in VIEWS) $('v-' + k).hidden = k !== v;
  document.querySelectorAll('nav a').forEach(a => a.hash === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (v !== 'mental') stop();
  VIEWS[v]();
}

// Atemübung: 12 Runden à 4 s ein und 6 s aus
let timer = null;
const lung = s => document.querySelectorAll('.lung i').forEach(i => { i.style.transitionDuration = s ? s + 's' : ''; i.style.transform = s === 4 ? 'scale(1)' : ''; });
function stop(text = 'Bereit?') {
  clearInterval(timer); timer = null; lung(0);
  $('phase').textContent = text; $('go').textContent = 'Atemübung starten';
}
function start() {
  const t0 = Date.now(); let last = '';
  $('go').textContent = 'Beenden';
  const tick = () => {
    const t = Math.floor((Date.now() - t0) / 1000);
    if (t >= 120) return stop('Gut gemacht');
    const p = t % 10, phase = p < 4 ? 'Einatmen' : 'Ausatmen';
    if (phase !== last) { lung(p < 4 ? 4 : 6); last = phase; }
    $('phase').innerHTML = `${phase}<br>${p < 4 ? 4 - p : 10 - p}`;
  };
  timer = setInterval(tick, 200); tick();
}
$('go').onclick = () => timer ? stop() : start();

const active = () => { db.act[now] = 1; };
function rateTip(id, k) { if (k === 0) delete db.bad[id]; else db.bad[id] = 1; }
// Nach dem Neuzeichnen einer Karte den Tastaturfokus auf der Karte halten
const focusCard = (id, where) => { const el = document.querySelector(`[data-id="${id}"][data-where="${where}"]`); if (el) { el.tabIndex = -1; el.focus({ preventScroll: true }); } };

document.addEventListener('click', e => {
  const b = e.target.closest('button,[data-go]'); if (!b) return;
  const d = b.dataset, box = b.closest('.tip');
  if (d.go) return $('t-' + d.go).scrollIntoView({ block: 'start' });
  if (d.filter) { filter = d.filter; if (filter === 'bad') for (const k in practice) delete practice[k]; drawList(); return document.querySelector(`[data-filter="${filter}"]`).focus(); }
  if (d.del) {
    const gone = db.ex.find(x => x.id === d.del);
    db.ex = db.ex.filter(x => x !== gone); save(); drawExams();
    $('toast').hidden = false; clearTimeout(undo.t); undo.t = setTimeout(() => { $('toast').hidden = true; }, 7000);
    undo.last = gone; return;
  }
  if (!box) return;
  const { id, where } = box.dataset, s = id.split('-')[0];
  if (d.fav) { if (db.fav[id]) delete db.fav[id]; else db.fav[id] = 1; }
  else if (d.again) delete practice[id];
  else if (d.ans || d.done) {
    const k = Number(d.ans || 0);
    if (where === 'today') (db.a[day] ||= {})[s] = k; else practice[id] = k;
    if (d.ans) rateTip(id, k);
    active();
  } else return;
  save(); VIEWS[view()](); focusCard(id, where);
});
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset?.go) { e.preventDefault(); $('t-' + e.target.dataset.go).scrollIntoView(); }
});
const undo = {};
$('undo').onclick = () => { if (undo.last) db.ex.push(undo.last); undo.last = null; save(); drawExams(); $('toast').hidden = true; };
$('prev').onclick = () => { day--; drawToday(); };
$('next').onclick = () => { day++; drawToday(); };
$('search').oninput = drawList;
$('form').onsubmit = e => {
  e.preventDefault();
  const [y, m, d] = $('datum').value.split('-').map(Number), when = Date.UTC(y, m - 1, d) / DAY, t = $('thema').value.trim();
  const bad = when < today();
  $('datum').setCustomValidity(bad ? 'Das Datum liegt in der Vergangenheit.' : '');
  $('thema').setCustomValidity(t ? '' : 'Bitte ein Thema eintragen.');
  if (bad || !t) return e.target.reportValidity();
  db.ex.push({ id: 'e' + Date.now(), s: $('fach').value, t, d: when });
  save(); e.target.reset(); drawExams();
};
for (const id of ['datum', 'thema']) $(id).addEventListener('input', () => $(id).setCustomValidity(''));
addEventListener('hashchange', () => { show(); scrollTo(0, 0); });
// App blieb über Mitternacht offen: neuen Tag laden
document.addEventListener('visibilitychange', () => { if (!document.hidden && today() !== now) { now = day = today(); show(); } });

show();
if ('serviceWorker' in navigator) try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch {}
}
