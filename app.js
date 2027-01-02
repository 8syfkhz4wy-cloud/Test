{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const NAMES = { mathe: 'Mathematik', chemie: 'Chemie', biologie: 'Biologie', physik: 'Physik', informatik: 'Informatik', mental: 'Mental', style: 'Style', matura: 'Matura' };
// Fächer nur für Prüfungen: Name und Farbe
const MORE = { deutsch: ['Deutsch', 'beauty'], franz: ['Französisch', 'styling'], englisch: ['Englisch', 'informatik'], italienisch: ['Italienisch', 'biologie'], latein: ['Latein', 'matura'], geschichte: ['Geschichte', 'style'], geografie: ['Geografie', 'biologie'], wirtschaft: ['Wirtschaft und Recht', 'mathe'], kunst: ['Kunst und Musik', 'matura'], philosophie: ['Philosophie und Psychologie', 'physik'] };
const SUBJECTS = ['mathe', 'chemie', 'biologie', 'physik', 'informatik', 'mental'], ALL = [...SUBJECTS, 'style'];
const PICS = {
  mathe: 'M4 44h40M10 48V4M12 8c6 40 20 40 26 0',
  chemie: 'M18 4h12M20 4v14L7 40c-2 3 0 5 3 5h28c3 0 5-2 3-5L28 18V4M13 31h22M20 38h.1M28 36h.1',
  biologie: 'M8 44C10 20 20 6 42 5c1 24-12 36-30 32M8 44c6-12 13-20 23-28M18 28v-9M24 23h9',
  physik: 'M6 6h36M24 6 38 34M24 6v32M44 38a6 6 0 1 1-12 0 6 6 0 0 1 12 0M12 34c6 6 12 7 18 5',
  informatik: 'M8 8h32v24H8zM3 40h42M20 15l-5 5 5 5M28 15l5 5-5 5',
  mental: 'M24 44c-9 0-18-5-20-14 6-1 11 1 15 5-4-8-2-17 5-25 7 8 9 17 5 25 4-4 9-6 15-5-2 9-11 14-20 14z',
  style: 'M17 5 5 11l4 10 5-2v24h20V19l5 2 4-10-12-6a7 7 0 0 1-14 0z',
  begriff: 'M6 8c8-3 14-2 18 3 4-5 10-6 18-3v30c-8-3-14-2-18 3-4-5-10-6-18-3zM24 11v30',
  fehler: 'M40 24a16 16 0 1 1-5-11.5M36 4v9h-9'
};
// Style hat pro Thema eine eigene Farbe und ein eigenes Symbol
const LOOK = { Beauty: ['beauty', 'M18 22h12v22H18zM20 22v-8l8-7v15M18 30h12'], Styling: ['styling', 'M24 14v-3a5 5 0 1 1 5-5M24 14 4 32c-2 2-1 5 2 5h36c3 0 4-3 2-5z'] };
const look = (s, i) => (s === 'style' && LOOK[TIPS.style[i][0]]) || [s, PICS[s]];
const tint = (s, i) => `background-color:var(--${look(s, i)[0]})`;
const pic = (s, i = 0) => `<svg class="pic" viewBox="0 0 48 48" aria-hidden="true"><path d="${look(s, i)[1]}"/></svg>`;

// Tage als ganze Zahlen, immer nach lokalem Kalender
const DAY = 864e5, START = Date.UTC(2026, 11, 26) / DAY;
const today = () => { const d = new Date(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY; };
const formate = new Map(); // Datumsformate sind teuer zu erstellen, darum jedes nur einmal
const fmt = (n, o) => { const k = JSON.stringify(o); if (!formate.has(k)) formate.set(k, new Intl.DateTimeFormat('de-CH', { timeZone: 'UTC', ...o })); return formate.get(k).format(n * DAY); };
const mod = (a, n) => (a % n + n) % n;
// Jede Stufe hat pro Schulfach 28 Tipps; Mental und Style gelten für alle Stufen
const pool = s => s === 'style' || s === 'mental' ? [0, TIPS[s].length] : [stage() * 28, 28];
const tipIndex = (s, day) => { const [from, n] = pool(s); return from + mod((day - START) * (s === 'mental' ? 29 : 1), n); }; // Mental: Schritt 29 mischt Prüfung und innere Stärke
// Antworten älterer Versionen waren nur eine Zahl
const given = (s, d) => { const v = (db.a[d] || {})[s]; return typeof v === 'number' ? { i: mod(d - START, 28), k: v } : v; };

// Speicher: a = Antworten pro Tag, act = aktive Tage, fav = gemerkt, bad = nochmals üben, ex = Prüfungen
const KEY = 'gipfelroute';
let db = { a: {}, act: {}, fav: {}, bad: {}, ok: null, ex: [], stufe: null, name: '', quiz: null, jar: [], stress: {}, sorgen: [], karten: {}, zuletzt: '', denk: Denken.leer() }; // ok = sitzt, jar = Mutglas, stress = Stress-Check pro Tag, sorgen = Kopf leeren, karten = Lernkarten, zuletzt = gelesenes Kapitel, denk = Logik und Allgemeinbildung
// Nur Werte in der erwarteten Form übernehmen, sonst bringt ein beschädigter Eintrag ganze Seiten zum Absturz
const form = x => Array.isArray(x) ? 'liste' : x === null ? 'leer' : typeof x;
const passt = (soll, x) => Object.fromEntries(Object.entries(form(x) === 'object' ? x : {}).filter(([k, v]) => !(k in soll) || soll[k] === null || form(v) === form(soll[k])));
try { db = { ...db, ...passt(db, JSON.parse(localStorage.getItem(KEY) || '{}')) }; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch {} };

// Ab dem dritten Schuljahr (August 2028) automatisch Matura-Stoff, von Hand umstellbar
const stage = () => db.stufe ?? (today() >= Date.UTC(2028, 7, 14) / DAY ? 1 : 0);

window.levelNow = stage;
let now = today(), day = now, filter = 'alle', styleFilter = 'Alle', quiz = db.quiz; // angefangene Runde übersteht App-Wechsel
let auf = null; // Handy: offene Karten auf der Startseite, die übrigen sind Zeilen zum Antippen
const practice = {}; // Antworten in «Wissen», nur für diesen Besuch

// Feste Reihenfolge pro Frage, damit die richtige Antwort nicht immer oben steht
const order = (s, i) => [[0, 1, 2], [1, 0, 2], [2, 1, 0], [1, 2, 0], [0, 2, 1], [2, 0, 1]][(i * 5 + ALL.indexOf(s)) % 6];

const nb = x => esc(x).replace(/ ([−+·]) /g, '\u00a0$1\u00a0'); // Formeln nicht mitten im Term umbrechen, Zeichen wie < bleiben Text
// Die Wikipedia-Suche springt direkt zum Artikel und zeigt sonst Treffer an, der Link läuft also nie ins Leere
const wikiLink = name => `<p class="src">Nachschlagen: <a target="_blank" rel="noopener" href="https://de.wikipedia.org/w/index.php?title=Spezial:Suche&amp;go=Artikel&amp;search=${encodeURIComponent(name)}">${esc(name.replace(/ \(.*\)$/, ''))} (Wikipedia)</a></p>`;
function source(s, i) {
  const [name, url] = QUELLEN[s][i].split('§');
  if (!url) return wikiLink(name);
  return `<p class="src">Nachschlagen: <a target="_blank" rel="noopener" href="${esc(url)}">${esc(name)}</a></p>`;
}
// Einheitliche Quizfrage: { f: Frage, a: [richtig, falsch, falsch], w: Erklärung }
// Bei Begriffen ist i keine Nummer, sondern die Frage aus dem Nachschlagewerk { t, s, f, x }
const idOf = (s, i) => s + '-' + (s === 'begriff' ? i.t : i);
const question = (s, i) => { if (s === 'begriff') return { f: 'Welcher Begriff passt?', p: nb(i.f), a: [i.t, ...i.x].map(esc), w: '' }; const t = TIPS[s][i].map(nb), o = s === 'mental' ? 4 : 3; return { f: t[o], a: t.slice(o + 1, o + 4), w: t[o + 4] }; };
const explain = (s, i) => { if (s !== 'begriff') return `<div class="try"><b>${nb(TIPS[s][i][1])}${/[.?!]$/.test(TIPS[s][i][1]) ? '' : '.'}</b> ${nb(TIPS[s][i][2])}</div>${deeper(s, i)}${source(s, i)}`; const d = Bot.byTitle(i.t); return d ? `<div class="try"><b>${esc(d.title)}.</b> ${nb(d.text)}${d.note ? ` <b>Merke:</b> ${nb(d.note)}` : ''}</div>${Bot.deepOf(d.title)}${wikiLink(d.src)}` : ''; };
// Vertiefung zum Aufklappen: Schulfächer aus tiefe-*.js, bei Mental der Grund aus der Forschung. Offenes bleibt nach einer Antwort offen.
const wide = new Set();
const deeper = (s, i) => { const x = s === 'mental' ? `<p>${esc(WARUM[i] || '')}</p>` : Bot.deepTip(s, i); return x ? `<details class="deep" data-deep="${s}-${i}" ${wide.has(`${s}-${i}`) ? 'open' : ''}><summary>${s === 'mental' ? 'Warum das wirkt' : 'Genauer erklärt'}</summary>${x}</details>` : ''; };
document.addEventListener('toggle', e => { const k = e.target.dataset?.deep; if (k) wide[e.target.open ? 'add' : 'delete'](k); }, true);
function answers(s, i, picked, sorted = order(s, i)) {
  const q = question(s, i), open = picked == null;
  return `<div class="ans">` + sorted.map(k => {
    const c = open ? '' : k === 0 ? 'yes' : k === picked ? 'no' : '';
    return `<button class="${c}" data-ans="${k}" ${open ? '' : 'disabled'}><span>${q.a[k]}</span><small>${c === 'yes' ? 'Richtig' : c === 'no' ? 'Deine Antwort' : ''}</small></button>`;
  }).join('') + '</div>' + (open ? '' : `<p role="status"><b>${picked === 0 ? 'Genau.' : 'Noch nicht.'}</b> ${q.w}</p>`);
}
function card(s, i, picked, where, next) {
  const t = TIPS[s][i].map(nb), id = s + '-' + i, fav = !!db.fav[id];
  const zu = where === 'today' && !auf.has(s);
  return `<article class="tip${zu ? ' zu' : ''}" style="${tint(s, i)}" data-id="${id}" data-where="${where}" ${where === 'today' ? `id="t-${s}"` : ''}>${pic(s, i)}${zu ? `<button class="oeffner" data-auf="${s}" aria-expanded="false" aria-label="${NAMES[s]} öffnen: ${esc(TIPS[s][i][1])}${picked == null ? '' : ', erledigt'}">${picked == null ? '' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 5L19 6"/></svg>'}</button>` : ''}<p class="sub">${NAMES[s]}: ${t[0]}</p><h3>${t[1]}</h3><p>${t[2]}</p>
${s === 'mental' ? `<div class="try"><b>Übung:</b> ${t[3]}</div>` : ''}<p class="q">${question(s, i).f}</p>${answers(s, i, picked)}${deeper(s, i)}
<div class="foot">${source(s, i)}<div class="row">${picked != null && where === 'list' ? `<button class="quiet" data-again="${id}">Nochmals versuchen</button>` : ''}<button class="quiet save" data-fav="${id}" aria-pressed="${fav}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v16l-5-4-5 4z"/></svg>${fav ? 'Gemerkt' : 'Merken'}</button></div></div>${picked != null && next ? `<button class="main" data-go="${next}">Weiter zu ${NAMES[next]}</button>` : ''}</article>`;
}

function streak() {
  let d = db.act[now] ? now : now - 1, n = 0;
  while (db.act[d]) { n++; d--; }
  return n;
}

const POS = { mathe: [370, 420], chemie: [570, 420], biologie: [770, 420], physik: [710, 340], informatik: [565, 340], mental: [425, 340] };
// Auto: fährt auf der Strasse bis kurz vor die nächste offene Etappe
const road = $('road'), LEN = road.getTotalLength();
const STOP = { mathe: 60, chemie: 228, biologie: 428, physik: LEN - 430, informatik: LEN - 290, mental: LEN - 138, ziel: LEN - 5 };
let at = 0, goal = 0, raf = 0, seen = true;
const calm = matchMedia('(prefers-reduced-motion:reduce)');
function park(x) {
  at = x; const p = road.getPointAtLength(x), q = road.getPointAtLength(Math.min(LEN, x + 1)), left = q.x < p.x || x > LEN - 6;
  $('car').setAttribute('transform', `translate(${p.x} ${p.y - 6}) scale(${left ? -1 : 1} 1)`);
}
function drive() {
  cancelAnimationFrame(raf);
  if (calm.matches) return park(goal);
  if (!seen || at === goal) return;
  const from = at, t0 = performance.now(), ms = Math.min(2600, 500 + Math.abs(goal - from) * 3);
  const step = t => { const u = Math.min(1, Math.max(0, (t - t0) / ms)); park(u < 1 ? from + (goal - from) * (u * u * (3 - 2 * u)) : goal); if (u < 1) raf = requestAnimationFrame(step); };
  raf = requestAnimationFrame(step);
}
park(0);
const watch = new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; e[0].target.classList.toggle('ruht', !seen); if (seen) drive(); }, { threshold: .3 });
watch.observe(document.querySelector('.hero'));

function drawToday() {
  const got = Object.fromEntries(ALL.map(s => [s, given(s, day)])), left = SUBJECTS.filter(s => !got[s]), n = streak();
  const h = new Date().getHours();
  $('hello').textContent = (h < 11 ? 'Guten Morgen' : h < 18 ? 'Hoi' : 'Guten Abend') + (db.name ? ' ' + db.name : '');
  $('ask').hidden = !!db.name; $('status').hidden = !db.name;
  if (document.activeElement !== $('name2')) $('name2').value = db.name || '';
  $('status').textContent = (!left.length ? 'Angekommen! Alle sechs Etappen geschafft.' : left.length === 6 ? 'Sechs kurze Etappen bis zum Strand.' : left.length === 1 ? 'Noch eine Etappe bis zum Strand.' : `Noch ${left.length} Etappen bis zum Strand.`) + (n > 1 ? ` Du bist ${n} Tage in Folge dabei.` : '');
  $('stops').innerHTML = SUBJECTS.map(s => {
    const [x, y] = POS[s], ok = !!got[s];
    return `<g class="stop ${ok ? 'ok' : ''}" transform="translate(${x} ${y})" data-go="${s}" role="button" tabindex="0" aria-label="${s === 'mathe' ? 'Mathe' : NAMES[s]}${ok ? ', erledigt' : ''}"><rect x="-55" y="-50" width="110" height="74" fill="transparent"/><circle r="13"/>${ok ? '<path d="M-6 0l4 5 8-9"/>' : ''}<text y="-27" text-anchor="middle">${s === 'mathe' ? 'Mathe' : NAMES[s]}</text></g>`;
  }).join('');
  goal = STOP[left[0] || 'ziel']; drive();
  // Nächste Prüfung mit heutigem Lernschritt
  const ex = db.ex.filter(e => e.d >= now).sort((a, b) => a.d - b.d)[0];
  $('soon').hidden = !ex;
  if (ex) {
    const n = ex.d - now, st = (ex.s === 'matura' ? MATURA : STEPS).filter(([k]) => k >= n).pop();
    $('soon').innerHTML = `<b>${n === 0 ? 'Heute' : n === 1 ? 'Morgen' : `In ${n} Tagen`}: ${esc(ex.t)}</b><span>${st ? st[1] : 'Du hast noch Zeit. Dein Lernplan steht bereit.'}</span>`;
  }
  const cards = Lernen.dueCount(); $('due').hidden = !cards || day !== now;
  $('due').innerHTML = `<b>${cards === 1 ? '1 Lernkarte ist' : `${cards} Lernkarten sind`} heute fällig</b><span>Ein paar Minuten genügen, dann sitzt es länger.</span>`;
  $('dayname').textContent = (day === now ? 'Heute, ' : day === now - 1 ? 'Gestern, ' : '') + fmt(day, { weekday: 'long', day: 'numeric', month: 'long' });
  $('next').disabled = day >= now;
  $('prev').disabled = day <= now - 27;
  $('stufe').value = stage();
  $('facts').innerHTML = [['mindset', 'Mindset', 'mental'], ['natur', 'Naturwissenschaften', 'biologie']].map(([k, l, c]) => {
    const [t, src] = WUSSTEST[k][mod(day - START, WUSSTEST[k].length)];
    return `<article class="fact" style="background-color:var(--${c})"><p class="sub">${l}</p><h3>Wusstest du?</h3><p>${nb(t)}</p>${wikiLink(src)}</article>`;
  }).join('');
  if (auf?.day !== day) { auf = new Set(ALL.filter(s => !got[s]).slice(0, 1)); auf.day = day; }
  $('kopf').hidden = day !== now; $('kopf').innerHTML = Denken.tages();
  $('today').innerHTML = ALL.map((s, n) => card(s, got[s] ? got[s].i : tipIndex(s, day), got[s]?.k, 'today', [...ALL.slice(n + 1), ...ALL.slice(0, n)].find(x => !got[x]))).join('');
}

const PICK = { alle: 'Gemischte Runde', mathe: 'Mathematik', chemie: 'Chemie', biologie: 'Biologie', physik: 'Physik', informatik: 'Informatik', mental: 'Mental', style: 'Style', begriff: 'Fachbegriffe', fehler: 'Meine Fehler' };
// Antworten in jeder Runde neu mischen, damit man sich nicht die Position merkt
const mix = () => { quiz.order = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]][Math.floor(Math.random() * 6)]; };
const shuffle = list => { for (let k = list.length - 1; k > 0; k--) { const r = Math.floor(Math.random() * (k + 1)); [list[k], list[r]] = [list[r], list[k]]; } return list; };
const items = s => { const [from, n] = pool(s); return Array.from({ length: n }, (_, k) => [s, from + k]); };
// Falsch beantwortete Fragen, auch Fachbegriffe; was es nicht mehr gibt, fällt weg
const split = id => { const n = id.indexOf('-'); return [id.slice(0, n), id.slice(n + 1)]; };
let titles; // schneller Blick ins Nachschlagewerk, ohne es ganz aufzubauen
const term = t => (titles ||= new Set(Object.values(WISSEN).flatMap(x => x.trim().split('\n').map(l => l.split(/[;|]/, 1)[0])))).has(t);
const known = id => { const [s, r] = split(id); return s === 'begriff' ? term(r) : /^\d+$/.test(r) && ALL.includes(s) && !!TIPS[s][r]; };
// Gespeicherte Runde nur fortsetzen, wenn alles daran stimmt
const str = x => typeof x === 'string', three = k => [0, 1, 2].includes(k);
const entry = x => Array.isArray(x) && (x[0] === 'begriff' ? form(x[1]) === 'object' && term(x[1].t) && str(Bot.area(x[1].s)) && str(x[1].f) && Array.isArray(x[1].x) && x[1].x.length === 2 && x[1].x.every(str) : ALL.includes(x[0]) && Number.isInteger(x[1]) && !!TIPS[x[0]][x[1]]);
if (quiz && !(str(quiz.what) && Object.hasOwn(PICK, quiz.what) && Array.isArray(quiz.list) && quiz.list.length && quiz.list.every(entry) && Number.isInteger(quiz.n) && quiz.n >= 0 && quiz.n <= quiz.list.length && (quiz.picked == null || three(quiz.picked)) && Array.isArray(quiz.wrong) && quiz.wrong.length <= quiz.list.length && quiz.wrong.every(entry) && (quiz.order == null || Array.isArray(quiz.order) && quiz.order.length === 3 && [0, 1, 2].every(k => quiz.order.includes(k))))) quiz = null;
const mistakes = () => Object.keys(db.bad).filter(known);
function newQuiz(what) {
  let list;
  if (what === 'fehler') { const ok = new Set(mistakes().some(x => x.startsWith('begriff-')) ? Bot.usable().map(x => 'begriff-' + x.d.title) : []); for (const id of mistakes()) if (split(id)[0] === 'begriff' && !ok.has(id)) delete db.bad[id]; }
  if (what === 'fehler') list = shuffle(mistakes()).slice(0, 10).map(id => { const [s, r] = split(id); return s === 'begriff' ? [s, Bot.question('', [], r)] : [s, Number(r)]; });
  else if (what === 'begriff') {
    const all = shuffle(Bot.usable().map(x => x.d.title)), open = all.filter(t => !db.ok['begriff-' + t]);
    list = [...open, ...all.filter(t => db.ok['begriff-' + t]).sort((a, b) => db.ok['begriff-' + a] - db.ok['begriff-' + b])].slice(0, 10).map(t => ['begriff', Bot.question('', [], t)]);
  } else {
    // Sieben Fragen, die noch nicht sitzen, und drei zur Wiederholung: die am längsten her sind (db.ok merkt sich den Tag)
    const all = shuffle((what === 'alle' ? SUBJECTS : [what]).flatMap(items)), done = all.filter(x => db.ok[idOf(...x)]).sort((a, b) => db.ok[idOf(...a)] - db.ok[idOf(...b)]), open = all.filter(x => !db.ok[idOf(...x)]);
    const n = Math.max(7, 10 - done.length); list = shuffle([...open.slice(0, n), ...done].slice(0, 10));
  }
  if (!list.length) { quiz = null; return; }
  quiz = { what, list, n: 0, picked: null, wrong: [], order: null };
  mix();
}
// Wie viel sitzt schon? Zuletzt richtig beantwortet zählt. Text und Balken für die Kachel
function progress(k) {
  if (k === 'fehler') { const n = mistakes().length; return `<small>${n === 1 ? '1 Frage zum Üben' : `${n} Fragen zum Üben`}</small>`; }
  if (k === 'begriff' && !Bot.ready()) { setTimeout(() => Bot.prepare(false, () => { const el = document.querySelector('[data-quiz=begriff] .lvl'); if (el) el.innerHTML = progress(k); }), 120); return '<small>Aus dem Lernbot</small><i></i>'; }
  const ids = k === 'begriff' ? Bot.usable().map(x => 'begriff-' + x.d.title) : (k === 'alle' ? SUBJECTS : [k]).flatMap(items).map(x => idOf(...x));
  const n = ids.filter(id => db.ok[id]).length;
  return `<small>${n} von ${ids.length} sitzen</small><i><i style="width:${n / ids.length * 100}%"></i></i>`;
}
function drawQuiz() {
  db.quiz = quiz; save();
  const box = $('runde'); box.className = quiz ? 'eng' : ''; $('lookup').hidden = !!quiz && quiz.n < quiz.list.length; // während der Runde lenkt nichts ab
  if (!quiz) {
    box.innerHTML = `<h1>Quiz</h1><p class="lead">Zehn Fragen, drei Antworten zur Auswahl, Lösung sofort. Womit fängst du an?</p><div class="pick">${Object.entries(PICK).filter(([k]) => k !== 'fehler' || mistakes().length).map(([k, l]) => `<button data-quiz="${k}" ${k === 'alle' ? '' : `style="background-color:var(--${{ begriff: 'matura', fehler: 'beauty' }[k] || k})"`}><b>${l}</b>${PICS[k] ? pic(k) : ''}<span class="lvl">${progress(k)}</span></button>`).join('')}</div>`;
  } else if (quiz.n >= quiz.list.length) {
    const right = quiz.list.length - quiz.wrong.length;
    box.innerHTML = `<h1>Geschafft</h1><div class="qbox" style="background-color:var(--matura)"><p class="score">${right} von ${quiz.list.length}</p><p>${right === quiz.list.length ? 'Alles richtig!' : right >= quiz.list.length * .7 ? 'Stark. Schau dir nur noch die Lücken an.' : 'Guter Anfang. Jede Lücke hier ist eine weniger in der Prüfung.'}</p>
${quiz.wrong.length ? `<h3>Das solltest du nochmals ansehen</h3><ul class="wrong">${quiz.wrong.map(([s, i]) => { const q = question(s, i); return `<li>${q.p || q.f} <b>${q.a[0]}</b>${s === 'begriff' ? wikiLink(Bot.byTitle(i.t)?.src || i.t) : source(s, i)}</li>`; }).join('')}</ul>` : ''}<div class="row">${quiz.wrong.length ? `<button class="main" data-quiz="fehler">Fehler nochmals üben</button><button class="quiet" data-quiz="${quiz.what}">Neue Runde</button>` : quiz.what === 'fehler' && !mistakes().length ? '' : `<button class="main" data-quiz="${quiz.what}">Neue Runde</button>`}<button class="quiet" data-quiz="">Anderes Thema</button></div></div>`;
  } else {
    const [s, i] = quiz.list[quiz.n], open = quiz.picked == null;
    box.innerHTML = `<h1>Quiz</h1><div class="qbox" style="${s === 'begriff' ? `background-color:var(--${Bot.color(i.s)})` : tint(s, i)}"><p>Frage ${quiz.n + 1} von ${quiz.list.length}, ${s === 'begriff' ? Bot.area(i.s) : NAMES[s]}</p><div class="bar"><i style="width:${(quiz.n + !open) / quiz.list.length * 100}%"></i></div><h2>${question(s, i).f}</h2>${s === 'begriff' ? `<p class="def">${question(s, i).p}</p>` : ''}${answers(s, i, quiz.picked, quiz.order || undefined)}${open ? '' : `${explain(s, i)}<div class="next"><button class="main" data-step="1">${quiz.n + 1 < quiz.list.length ? 'Weiter' : 'Ergebnis ansehen'}</button></div>`}<button class="quiet" style="justify-self:start" data-quiz="">Quiz beenden</button></div>`;
  }
}

const few = () => matchMedia('(min-width:700px)').matches ? 4 : 3;
const shown = { list: 6, styles: 6, mentals: few() };
function fill(box, cards) {
  if (cards.length - shown[box] < 3) shown[box] = Math.max(shown[box], cards.length); // für ein, zwei Karten lohnt sich der Knopf nicht
  $(box).innerHTML = cards.slice(0, shown[box]).map(c => c()).join('') + (cards.length > shown[box] ? `<button class="more" data-more="${box}">Mehr anzeigen (${cards.length - shown[box]} weitere)</button>` : '');
}
function drawList() {
  const opts = [['alle', 'Alle'], ...ALL.map(s => [s, NAMES[s]]), ['fav', 'Gemerkt'], ['bad', 'Nochmals üben']];
  $('chips').innerHTML = opts.map(([k, l]) => `<button data-filter="${k}" aria-pressed="${filter === k}">${l}</button>`).join('');
  const q = $('search').value.trim().toLowerCase();
  const hits = ALL.flatMap(s => TIPS[s].map((t, i) => [s, i, t])).filter(([s, i, t]) => {
    const id = s + '-' + i;
    const f = filter === 'fav' ? db.fav[id] : filter === 'bad' ? db.bad[id] || practice[id] != null : q && filter === 'alle' || ((filter === 'alle' ? SUBJECTS.includes(s) && s !== 'mental' : s === filter) && (q || i >= pool(s)[0] && i < pool(s)[0] + pool(s)[1]));
    return f && (!q || (NAMES[s] + ' ' + t.slice(0, 4).join(' ')).toLowerCase().includes(q));
  });
  fill('list', hits.map(([s, i]) => () => card(s, i, practice[s + '-' + i], 'list'))); // nur sichtbare Karten bauen
  if (!hits.length) $('list').innerHTML = `<p class="empty">${q ? 'Dazu gibt es noch keinen Tipp. Versuch ein kürzeres Wort oder frag den Lernbot.' : filter === 'fav' ? 'Noch nichts gemerkt. Tippe bei einem Tipp auf «Merken».' : 'Hier ist alles erledigt. Falsch beantwortete Fragen erscheinen hier.'}</p>${q ? '<button class="main" data-bot="1">Lernbot fragen</button>' : ''}`;
}

const MATURA = [
  [180, 'Alle Fächer und Themen auflisten. Pro Woche einen festen Platz für die Wiederholung einplanen.'],
  [120, 'Grosse Lücken schliessen, pro Woche ein Thema. Früh Fragen stellen.'],
  [60, 'Alte Maturaprüfungen lösen und Fehler sammeln.'],
  [30, 'Prüfungen mit Stoppuhr lösen. Mündliche Themen laut erklären.'],
  [14, 'Nur noch wiederholen: Fehlerliste, Formeln, Karteikarten.'],
  [7, 'Jeden Tag kurz abfragen und genug schlafen.'],
  [1, 'Tasche packen, bewegen, früh ins Bett.'],
  [0, 'Maturatag: lang ausatmen, überfliegen, mit dem Sicheren beginnen.']
];
const STEPS = [
  [7, 'Überblick: Stoff auflisten und markieren, was sicher ist und was nicht.'],
  [5, 'Schwächstes Thema zuerst: verstehen, dann drei Aufgaben lösen.'],
  [3, 'Abfragen: Heft zu, alles Wichtige aus dem Kopf aufschreiben.'],
  [2, 'Probelauf: Aufgaben mit Stoppuhr und ohne Unterlagen lösen.'],
  [1, 'Nur noch kurz repetieren, Tasche packen, früh schlafen.'],
  [0, 'Prüfungstag: lang ausatmen, überfliegen, mit dem Sicheren beginnen.']
];
let adding = false; // Formular auf dem Handy erst auf Knopfdruck, sobald eine Prüfung eingetragen ist
function drawExams() {
  const list = db.ex.filter(e => e.d >= now).sort((a, b) => a.d - b.d);
  $('v-pruefungen').classList.toggle('voll', !!list.length && !adding); $('no').hidden = !list.length;
  $('exams').innerHTML = list.map(e => {
    const n = e.d - now, plan = e.s === 'matura' ? MATURA : STEPS, cur = plan.filter(([k]) => k >= n).pop();
    return `<article class="exam"><header><div class="count" style="background-color:var(--${MORE[e.s]?.[1] || e.s})">${n ? `<b>${n}</b>${n === 1 ? 'Tag' : 'Tage'}` : '<b class="tag">Heute</b>'}</div><div><h2>${esc(e.t)}</h2><p>${e.s === 'mental' ? '' : (e.s === 'matura' ? 'Maturaprüfung' : MORE[e.s]?.[0] || NAMES[e.s]) + ', '}${fmt(e.d, { weekday: 'long', day: 'numeric', month: 'long' }).replace('. ', '.\u00a0')}</p></div><button class="quiet" data-del="${e.id}" aria-label="Prüfung löschen: ${esc(e.t)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>
<ol class="plan">${plan.filter(s => s[0] <= n || s === cur).map(s => `<li class="${s === cur ? 'now' : ''}"><span>${s === cur ? 'Jetzt' : fmt(e.d - s[0], { weekday: 'short', day: 'numeric', month: 'numeric' })}</span><span>${s[1]}</span></li>`).join('')}</ol><div class="row">${e.s === 'mental' ? '' : `<button class="main" data-train="${e.s}">Jetzt üben</button><a class="line" href="${Lernen.link(e.s, e.t)}">Theorie</a>`}<button class="quiet" data-topic="${esc(e.t)}">Lernbot fragen</button></div></article>`;
  }).join('') || '<p class="empty">Keine Prüfung eingetragen. Trag die nächste ein, dann erscheint hier dein Lernplan.</p>';
}
const drawStyle = () => {
  $('stylechips').innerHTML = ['Alle', 'Modetrends', 'Beauty', 'Styling'].map(k => `<button data-style="${k}" aria-pressed="${styleFilter === k}">${k}</button>`).join('');
  fill('styles', TIPS.style.flatMap((t, i) => styleFilter === 'Alle' || t[0] === styleFilter ? [() => card('style', i, practice['style-' + i], 'list')] : []));
};
let mentalFilter = 'Resilienz';
function drawMental() {
  $('mentalchips').innerHTML = ['Resilienz', 'Mut', 'Selbstbewusstsein', 'Stress', 'Entspannung', 'Prüfungen', 'Alle'].map(k => `<button data-mental="${k}" aria-pressed="${mentalFilter === k}">${k}</button>`).join('');
  // Die ersten 28 Tipps drehen sich um Prüfungen und Lernen
  fill('mentals', TIPS.mental.flatMap((t, i) => mentalFilter === 'Alle' || (i < 28 ? 'Prüfungen' : t[0]) === mentalFilter ? [() => card('mental', i, practice['mental-' + i], 'list')] : []));
  drawJar(); Ruhe.draw();
}
function drawJar() {
  const n = db.jar.length;
  $('jarrow').hidden = $('jarall').hidden = !n; if (!n) $('note').hidden = true;
  $('jarcount').textContent = n === 1 ? '1 Zettel im Glas' : `${n} Zettel im Glas`;
  $('jarlist').innerHTML = db.jar.map((t, i) => `<li><span>${esc(t)}</span><button class="quiet" data-jar="${i}" aria-label="Zettel löschen: ${esc(t)}">Löschen</button></li>`).reverse().join('');
}
$('jarform').onsubmit = e => {
  e.preventDefault(); const t = $('jartext').value.trim(); if (!t) return;
  db.jar.push(t); active(); save(); e.target.reset(); drawJar(); burst($('jarform').querySelector('button'));
};
$('draw').onclick = () => {
  const old = $('note').textContent, pick = db.jar.length > 1 ? db.jar.filter(t => t !== old) : db.jar;
  $('note').textContent = (pick.length ? pick : db.jar)[Math.floor(Math.random() * (pick.length || db.jar.length))]; $('note').hidden = false;
};

// Alte Adresse #wissen weiterhin öffnen; Namen wie «constructor» bringen Lernen und Ruhe durcheinander
function route() {
  const [v, s = ''] = location.hash.slice(1).split('/');
  if (location.hash === '#wissen') history.replaceState(null, '', '#quiz');
  else if ((v === 'lernen' || v === 'mental') && s in {}) history.replaceState(null, '', '#' + v);
}
const VIEWS = { heute: drawToday, lernen: Lernen.drawTheory, karten: Lernen.drawCards, quiz: () => { drawQuiz(); if (!$('lookup').hidden) drawList(); }, fragen: () => Bot.draw(), style: drawStyle, pruefungen: drawExams, mental: drawMental, denken: Denken.drawDenken, welt: Denken.drawWelt, sudoku: () => Sudoku.draw() };
const view = () => { const v = location.hash.slice(1).split('/')[0]; return Object.hasOwn(VIEWS, v) ? v : 'heute'; };
// Nach Mitternacht zum neuen Tag wechseln, auch wenn die App offen blieb
function morgen() { const t = today(); if (t === now) return false; if (day === now) day = t; now = t; day = Math.max(now - 27, Math.min(now, day)); return true; }
function show() {
  route(); morgen(); const v = view();
  for (const k in VIEWS) $('v-' + k).hidden = k !== v;
  document.querySelectorAll('nav a').forEach(a => a.hash === (['karten', 'quiz'].includes(v) ? '#lernen' : ['welt', 'sudoku'].includes(v) ? '#denken' : '#' + v) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  document.querySelectorAll('.bit').forEach(b => b.remove());
  if (v !== 'mental') { stop(); Ruhe.stop(); }
  VIEWS[v]();
  const el = $('v-' + v); el.classList.add('enter'); clearTimeout(show.t); show.t = setTimeout(() => el.classList.remove('enter'), 900);
}

// Atemübungen: [Name, Beschreibung, Runden, Phasen [Wort, Sekunden, Grösse des Kreises]]
const ATEM = {
  ruhig: ['Ruhig', '4 Sekunden einatmen, 6 Sekunden ausatmen. Das lange Ausatmen beruhigt den Puls.', 12, [['Einatmen', 4, 1], ['Ausatmen', 6, .62]]],
  viereck: ['Viereck', 'Einatmen, halten, ausatmen, halten, je 4 Sekunden. Das sammelt die Gedanken.', 8, [['Einatmen', 4, 1], ['Halten', 4, 1], ['Ausatmen', 4, .62], ['Halten', 4, .62]]],
  seufzer: ['Seufzer', 'Durch die Nase einatmen, noch einen kleinen Schluck Luft dazu, dann lang durch den Mund ausatmen.', 12, [['Einatmen', 3, .9], ['Noch etwas', 1, 1], ['Ausatmen', 6, .62]]]
};
let timer = null, atem = 'ruhig';
const drawAtem = () => { $('atemart').innerHTML = Object.keys(ATEM).map(k => `<button type="button" data-atem="${k}" aria-pressed="${k === atem}">${ATEM[k][0]}</button>`).join(''); $('atemtext').textContent = ATEM[atem][1]; };
const lung = (s, gross) => document.querySelectorAll('.lung i').forEach(i => { i.style.transitionDuration = s ? s + 's' : ''; i.style.transform = s ? `scale(${gross})` : ''; });
// Bildschirm während der Übung wach halten, wo der Browser es erlaubt
let lock = null;
function stop(text = 'Bereit?') {
  lock?.then(l => l?.release()).catch(() => {}); lock = null;
  clearInterval(timer); timer = null; lung(0);
  $('phase').textContent = text; $('go').textContent = 'Atemübung starten';
}
function start() {
  const t0 = Date.now(), [, , runden, phasen] = ATEM[atem], dauer = phasen.reduce((s, p) => s + p[1], 0); let last = -1;
  $('go').textContent = 'Beenden';
  const tick = () => {
    const t = Math.floor((Date.now() - t0) / 1000);
    if (t >= runden * dauer) return stop('Gut gemacht');
    let p = t % dauer, i = 0; while (p >= phasen[i][1]) p -= phasen[i++][1];
    const [wort, sek, gross] = phasen[i];
    if (i !== last) { lung(sek, gross); last = i; }
    $('phase').innerHTML = `${wort}<br>${sek - p}`;
  };
  lock = navigator.wakeLock?.request('screen').catch(() => null);
  timer = setInterval(tick, 200); tick();
}
$('go').onclick = () => timer ? stop() : start();
drawAtem();

// Konfetti bei richtiger Antwort
function burst(el) {
  if (calm.matches) return;
  const r = el.getBoundingClientRect(), c = ['#ff4f9a', '#ffe08a', '#7fe3d2', '#c3a6ff', '#fff'];
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('i'); p.className = 'bit';
    p.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;background:${c[i % 5]}`;
    document.body.append(p);
    const x = (Math.random() - .5) * 280, y = -60 - Math.random() * 130;
    p.animate([{ transform: 'none' }, { transform: `translate(${x}px,${y}px) rotate(200deg)`, offset: .45 }, { transform: `translate(${x * 1.2}px,${y + 260}px) rotate(500deg)`, opacity: 0 }], { duration: 1100, easing: 'ease-out' }).onfinish = () => p.remove();
  }
}
window.burst = burst;
const active = () => { db.act[today()] = 1; };
function rateTip(id, k) { delete db[k ? 'ok' : 'bad'][id]; db[k ? 'bad' : 'ok'][id] = k ? 1 : today(); } // bei ok zählt der Tag, damit Wiederholungen bei der ältesten Frage beginnen
// Nach dem Neuzeichnen einer Karte den Tastaturfokus auf der Karte halten
const focusCard = (id, where) => { const el = document.querySelector(`[data-id="${id}"][data-where="${where}"]`); if (el) { el.tabIndex = -1; el.focus({ preventScroll: true }); } };

// Karte der Startseite öffnen und hinspringen. Mit «Weiter» klappt die erledigte zu.
function open(s, only) {
  const day = auf.day; if (only) { auf = new Set(); auf.day = day; }
  auf.add(s); drawToday(); const el = $('t-' + s); el.tabIndex = -1; el.focus({ preventScroll: true }); el.scrollIntoView({ block: 'start' });
}
// Die Frage geht los, bevor die Seite sichtbar ist: Nach dem Wechsel zur neuen Frage springen
let asked = false;
const toBot = q => { asked = location.hash !== '#fragen'; location.hash = '#fragen'; return Bot.ask(q); };
document.addEventListener('click', e => {
  const b = e.target.closest('button,[data-go]'); if (!b) return;
  if (b.closest('#v-heute,#v-pruefungen') && wach() && !b.isConnected) return; // Seite war noch von gestern
  const d = b.dataset, box = b.closest('.tip');
  if (d.go) return open(d.go, !!box);
  if (d.auf) return open(d.auf);
  if (d.more) {
    const box = d.more, first = shown[box]; shown[box] += 12;
    ({ list: drawList, styles: drawStyle, mentals: drawMental })[box]();
    const el = $(box).children[first]; el.tabIndex = -1; return el.focus({ preventScroll: true });
  }
  // Von der Prüfung direkt ins Üben: Schulfächer im Quiz, die übrigen mit Lernkarten
  if (d.train) { const s = d.train; if (MORE[s]) return Lernen.play(s); newQuiz(s === 'matura' ? 'alle' : s); drawQuiz(); location.hash = '#quiz'; return; }
  if (d.topic) return toBot(d.topic);
  if (d.bot) return toBot($('search').value.trim());
  if (d.filter) { filter = d.filter; shown.list = 6; if (filter === 'bad') for (const k in practice) delete practice[k]; drawList(); return document.querySelector(`[data-filter="${filter}"]`).focus(); }
  if ('quiz' in d) { quiz = null; if (d.quiz) newQuiz(d.quiz); VIEWS.quiz(); $('runde').querySelector('button').focus({ preventScroll: true }); return scrollTo({ top: 0, behavior: 'instant' }); }
  if (d.step) { quiz.n++; quiz.picked = null; mix(); VIEWS.quiz(); $('runde').querySelector('button').focus({ preventScroll: true }); return scrollTo({ top: 0, behavior: 'instant' }); }
  if (d.atem) { atem = d.atem; stop(); drawAtem(); return document.querySelector(`[data-atem="${atem}"]`).focus(); }
  if (d.mental) { mentalFilter = d.mental; shown.mentals = few(); drawMental(); return document.querySelector(`[data-mental="${d.mental}"]`).focus(); }
  if (d.jar) { const t = db.jar.splice(Number(d.jar), 1)[0]; if ($('note').textContent === t) $('note').hidden = true; save(); drawJar(); return $('jartext').focus({ preventScroll: true }); }
  if (d.style) { styleFilter = d.style; shown.styles = 6; drawStyle(); return document.querySelector(`[data-style="${d.style}"]`).focus(); }
  if (d.ans && b.closest('#runde')) {
    const [s, i] = quiz.list[quiz.n], k = Number(d.ans);
    quiz.picked = k; if (k) quiz.wrong.push([s, i]); else burst(b);
    rateTip(idOf(s, i), k); active(); drawQuiz();
    return $('runde').querySelector('[data-step]').focus({ preventScroll: true });
  }
  if (d.del) {
    const gone = db.ex.find(x => x.id === d.del);
    db.ex = db.ex.filter(x => x !== gone); save(); drawExams();
    toast('Prüfung gelöscht', () => { db.ex.push(gone); save(); drawExams(); }); return $('undo').focus({ preventScroll: true });
  }
  if (!box) return;
  const { id, where } = box.dataset, s = id.split('-')[0];
  if (d.fav) { if (db.fav[id]) delete db.fav[id]; else db.fav[id] = 1; }
  else if (d.again) delete practice[id];
  else if (d.ans) {
    const k = Number(d.ans);
    if (k === 0) burst(b);
    if (where === 'today') (db.a[day] ||= {})[s] = { i: Number(id.split('-')[1]), k }; else practice[id] = k;
    rateTip(id, k);
    active();
  } else return;
  save(); if (view() === 'quiz') { if (d.ans && !quiz) drawQuiz(); drawList(); } else VIEWS[view()](); focusCard(id, where);
});
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset?.go && e.target.localName !== 'button') { e.preventDefault(); open(e.target.dataset.go); }
});
function toast(text, back, label = 'Rückgängig', ms = 7000) {
  $('msg').textContent = text; $('undo').textContent = label; $('undo').hidden = !back; $('undo').onclick = () => { $('toast').hidden = true; back(); };
  $('toast').hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => { $('toast').hidden = true; }, ms);
}
// Lernstand als Datei sichern und wieder laden
$('backup').onclick = async () => {
  const file = new File([JSON.stringify({ app: 'brain-beauty', db: { ...db, quiz: null } })], `brain-beauty-${new Date(today() * DAY).toISOString().slice(0, 10)}.txt`, { type: 'text/plain' });
  // Auf dem Handy das Teilen-Menü: dort «In Dateien sichern» wählen
  if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [file] })) try { return await navigator.share({ files: [file] }); } catch (e) { if (e.name === 'AbortError') return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1e4);
  toast('Sicherung gespeichert');
};
const plain = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
const only = (x, ok) => Object.fromEntries(Object.keys(plain(x)).filter(ok).map(k => [k, 1]));
const text = (x, n) => (str(x) || typeof x === 'number') && x ? String(x).slice(0, n) : '';
const LAST = Date.UTC(9999, 11, 31) / DAY; // letzter Tag, den das Datumsfeld annimmt
// Fremde oder beschädigte Dateien: nur übernehmen, was die App wirklich kennt
function tidy(x) {
  const n = { a: {}, act: only(x.act, k => /^\d+$/.test(k)), fav: only(x.fav, known), bad: only(x.bad, known), ok: Object.fromEntries(Object.keys(only(x.ok, known)).map(k => [k, Number.isInteger(x.ok[k]) && x.ok[k] > 0 && x.ok[k] <= today() ? x.ok[k] : 1])), karten: Lernen.clean(x.karten), zuletzt: str(x.zuletzt) && Object.hasOwn(Lernen.FACH, x.zuletzt.split('|')[0]) ? Lernen.last(x.zuletzt) : '', ...Ruhe.clean(x), denk: Denken.clean(x.denk), quiz: null, stufe: [0, 1].includes(x.stufe) ? x.stufe : null, name: text(x.name, 20) };
  n.ex = (Array.isArray(x.ex) ? x.ex : []).filter(e => e && Number.isInteger(e.d) && Math.abs(e.d) <= LAST && str(e.s) && (Object.hasOwn(MORE, e.s) || [...SUBJECTS, 'matura'].includes(e.s))).map((e, i) => ({ id: str(e.id) && /^e\d+$/.test(e.id) ? e.id : 'e' + Date.now() + i, s: e.s, t: text(e.t, 80), d: e.d }));
  n.jar = (Array.isArray(x.jar) ? x.jar : []).filter(t => typeof t === 'string').map(t => t.slice(0, 140));
  for (const d of Object.keys(plain(x.a)).filter(k => /^\d+$/.test(k))) for (const s of ALL) {
    const v = plain(x.a)[d]?.[s], g = typeof v === 'number' ? { i: mod(d - START, 28), k: v } : v;
    if (g && Number.isInteger(g.i) && TIPS[s][g.i] && three(g.k)) (n.a[d] ||= {})[s] = { i: g.i, k: g.k };
  }
  return n;
}
$('load').onclick = () => $('restore').click();
$('restore').onchange = async e => {
  const file = e.target.files[0]; e.target.value = ''; if (!file) return;
  let x; try { x = JSON.parse(await file.text()); } catch {}
  let n = null; try { if (x?.app === 'brain-beauty' && Object.keys(plain(x.db)).some(k => Object.hasOwn(db, k))) n = tidy(x.db); } catch {}
  if (!n) return toast('Das ist keine Sicherung dieser App.'); // eine leere Datei soll nichts löschen
  const old = db, was = quiz, use = (v, q = null) => { db = v; quiz = q; save(); show(); };
  use(n); toast('Sicherung geladen', () => use(old, was));
};
const turn = (k, a, b) => () => { day += k; drawToday(); if ($(a).disabled) $(b).focus({ preventScroll: true }); }; // Fokus nicht auf einem gesperrten Knopf verlieren
$('prev').onclick = turn(-1, 'prev', 'next');
$('next').onclick = turn(1, 'next', 'prev');
// Der Name bleibt auf dem Gerät und steht nirgends im Code
const setName = v => { db.name = v.trim(); save(); drawToday(); };
$('ask').onsubmit = e => { e.preventDefault(); if ($('name1').value.trim()) { $('name1').blur(); setName($('name1').value); $('hello').tabIndex = -1; $('hello').focus({ preventScroll: true }); } };
$('name2').onchange = e => setName(e.target.value);
$('stufe').onchange = e => { db.stufe = Number(e.target.value); quiz = db.quiz = null; save(); drawToday(); };
$('search').oninput = () => { shown.list = 6; drawList(); };
$('form').onsubmit = e => {
  e.preventDefault();
  const [y, m, d] = $('datum').value.split('-').map(Number), when = Date.UTC(y, m - 1, d) / DAY, t = $('thema').value.trim();
  const bad = !(when >= today() && when <= LAST);
  $('datum').setCustomValidity(!bad ? '' : when < today() ? 'Das Datum liegt in der Vergangenheit.' : 'Bitte ein gültiges Datum wählen.');
  $('thema').setCustomValidity(t ? '' : 'Bitte ein Thema eintragen.');
  if (bad || !t) return e.target.reportValidity();
  db.ex.push({ id: 'e' + Date.now(), s: $('fach').value, t, d: when });
  adding = false; save(); e.target.reset(); drawExams(); $('add').focus({ preventScroll: true });
};
$('add').onclick = () => { adding = true; drawExams(); $('fach').focus(); };
$('no').onclick = () => { adding = false; for (const id of ['datum', 'thema']) $(id).setCustomValidity(''); drawExams(); $('add').focus(); };
for (const id of ['datum', 'thema']) $(id).addEventListener('input', () => $(id).setCustomValidity(''));
addEventListener('hashchange', e => {
  adding = false; show(); scrollTo({ top: 0, behavior: 'instant' });
  if (asked && view() === 'fragen') [...$('chat').querySelectorAll('.msg.me')].pop()?.scrollIntoView({ block: 'start', behavior: 'instant' });
  asked = false;
  const row = Lernen.spot(new URL(e.oldURL).hash); if (row) { row.scrollIntoView({ block: 'center', behavior: 'instant' }); row.focus({ preventScroll: true }); }
  Ruhe.spot();
});
// «Zum Inhalt springen»: Die Adresse darf sich nicht ändern, sonst öffnet sich die Startseite
document.querySelector('.skip').onclick = e => { e.preventDefault(); const t = $('v-' + view()).querySelector('h1') || $('v-' + view()).querySelector('h2'); t.tabIndex = -1; t.focus(); };
// App blieb über Mitternacht offen: neuen Tag laden
function wach() { if (document.hidden || today() === now) return false; day = now; show(); return true; }
document.addEventListener('visibilitychange', wach);
// Auch bei offenem Bildschirm, aber nur auf Seiten, wo dabei keine Eingabe verloren geht
setInterval(() => { const v = view(); if (v === 'heute' || v === 'pruefungen' || /^#(denken|welt)$/.test(location.hash) || v === 'karten' && !$('v-karten').classList.contains('lauf')) wach(); }, 30000);

Lernen.init({ db: () => db, save, active, today, burst, quiz: s => SUBJECTS.includes(s) });
Denken.init({ db: () => db, save, today });
// Gespeichertes gleich streng prüfen wie eine geladene Sicherung: Ein beschädigter Eintrag darf keine Seite leer lassen
const frueher = !db.ok; db = { ...tidy(db), quiz: db.quiz };
if (frueher) for (const d in db.a) for (const s in db.a[d]) { const g = given(s, +d); if (g?.k === 0) db.ok[s + '-' + g.i] = 1; } // Fortschritt aus älteren Versionen
Ruhe.init({ db: () => db, save, active, today, burst, atemstop: () => stop() });
show(); Ruhe.spot(); document.fonts?.ready.then(() => { if (scrollY) Ruhe.spot(); }); // Schriften verschieben den Text noch etwas
if ($('fassung') && typeof APP_VERSION === 'string') $('fassung').textContent = 'Version ' + APP_VERSION;
navigator.storage?.persist?.().catch(() => {}); // Browser bitten, den Lernstand nicht aufzuräumen
if ('serviceWorker' in navigator) try {
  const sw = navigator.serviceWorker, had = !!sw.controller, t0 = Date.now(); let used = false, last = t0;
  for (const k of ['pointerdown', 'keydown', 'wheel']) addEventListener(k, () => { used = true; }, { once: true, passive: true });
  // Neue Version geladen: gleich nach dem Start still wechseln, sonst fragen
  sw.addEventListener('controllerchange', () => {
    if (!had) return; // erster Besuch, die Seite ist schon aktuell
    if (!used && Date.now() - t0 < 8000) return location.reload();
    toast('Eine neue Version ist da.', () => location.reload(), 'Neu laden', 30000);
  });
  sw.register('sw.js').then(reg => document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - last > 36e5) { last = Date.now(); reg.update().catch(() => {}); } })).catch(() => {});
} catch {}
}
