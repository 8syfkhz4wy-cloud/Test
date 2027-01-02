// Lernen: Theorie in Kapiteln mit Formeln, Grafiken und Aufgaben, Lernkarten mit Wiederholung in wachsenden Abständen, Tipps pro Fach. Texte in theorie-*.js und vertieft-*.js, Zeichnungen in bilder.js
{
const $ = id => document.getElementById(id);
const { esc, nb } = Satz; // Text mit Formeln, siehe satz.js
// «1. … 2. … 3. …» wird zur Liste, alles andere bleibt ein Absatz
const para = t => { const [a, ...l] = ` ${t}`.split(/ (?=\d\. )/); return l.length > 2 && l.every((x, i) => x.startsWith(`${i + 1}. `) && /[.?!]»?$/.test(x)) ? `${a.trim() ? `<p>${nb(a.trim())}</p>` : ''}<ol>${l.map(x => `<li>${nb(x.slice(3))}</li>`).join('')}</ol>` : `<p>${nb(t)}</p>`; };
const plain = s => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
// Fach: Name, Farbe, Symbol
const FACH = {
  mathe: ['Mathematik', 'mathe', 'M4 44h40M10 48V4M12 8c6 40 20 40 26 0'],
  chemie: ['Chemie', 'chemie', 'M18 4h12M20 4v14L7 40c-2 3 0 5 3 5h28c3 0 5-2 3-5L28 18V4M13 31h22'],
  biologie: ['Biologie', 'biologie', 'M8 44C10 20 20 6 42 5c1 24-12 36-30 32M8 44c6-12 13-20 23-28M18 28v-9M24 23h9'],
  physik: ['Physik', 'physik', 'M6 6h36M24 6 38 34M24 6v32M44 38a6 6 0 1 1-12 0 6 6 0 0 1 12 0M12 34c6 6 12 7 18 5'],
  informatik: ['Informatik', 'informatik', 'M8 8h32v24H8zM3 40h42M20 15l-5 5 5 5M28 15l5 5-5 5'],
  deutsch: ['Deutsch', 'beauty', 'M6 42l4-12L34 6l8 8-24 24zM29 11l8 8M6 42h36'],
  franz: ['Französisch', 'styling', 'M24 4 14 44M24 4l10 40M11 44h6M31 44h6M19 24h10M16 34h16M24 4v5'],
  englisch: ['Englisch', 'informatik', 'M8 18h26v14a10 10 0 0 1-10 10h-6a10 10 0 0 1-10-10zM34 21h4a5 5 0 0 1 0 11h-4M16 12c0-3 3-3 3-7M25 12c0-3 3-3 3-7'],
  italienisch: ['Italienisch', 'biologie', 'M5 13c12-8 26-8 38 0L24 45zM9 20c10-6 20-6 30 0M20 26h.01M28 27h.01M24 35h.01'],
  latein: ['Latein', 'matura', 'M5 42h38M9 36h30M6 16 24 5l18 11zM13 16v20M24 16v20M35 16v20'],
  geschichte: ['Geschichte', 'style', 'M12 5h24M12 43h24M15 5c0 12 18 14 18 19S15 31 15 43M33 5c0 12-18 14-18 19s18 7 18 19'],
  geografie: ['Geografie', 'biologie', 'M43 24a19 19 0 1 1-38 0 19 19 0 0 1 38 0zM5 24h38M24 5c-12 12-12 26 0 38M24 5c12 12 12 26 0 38'],
  wirtschaft: ['Wirtschaft und Recht', 'mathe', 'M24 5v37M14 43h20M8 12h32M8 12 3 28h11zM40 12l-6 16h11z'],
  kunst: ['Kunst und Musik', 'matura', 'M16 36V9l24-5v27M16 36a5 5 0 1 1-10 0 5 5 0 0 1 10 0zM40 31a5 5 0 1 1-10 0 5 5 0 0 1 10 0zM16 17l24-5'],
  philosophie: ['Philosophie und Psychologie', 'physik', 'M17 35c0-6-7-9-7-18a14 14 0 0 1 28 0c0 9-7 12-7 18zM18 41h12M21 46h6']
};
const name = s => FACH[s][0], color = s => `background-color:var(--${FACH[s][1]})`;
const icon = s => `<svg class="pic" viewBox="0 0 48 48" aria-hidden="true"><path d="${FACH[s][2]}"/></svg>`;

// Texte erst beim ersten Öffnen zerlegen
let books = null;
function book() {
  if (books) return books;
  books = {};
  for (const s in FACH) {
    const b = books[s] = { tips: [], all: [], first: null }; let c;
    for (const line of [...(BASIS[s] || '').trim().split('\n'), 0, ...THEORIE[s].trim().split('\n')]) {
      if (line === 0) { b.first = b.all.length; continue; } // so viele Kapitel gehören zum 1. Jahr
      const k = line[0], p = line.slice(2).split('|');
      if (k === '@') b.tips.push(p[0]);
      else if (k === '#') b.all.push(c = { s, n: b.all.length, t: p[0], lead: p[1], terms: p[2].split(';'), parts: [], deep: [], steps: [], wrong: [], keys: [], tasks: [], cards: [], first: b.first == null });
      else if (k === '-') c.parts.push(p);
      else if (k === '*') c.keys.push(p[0]);
      else if (k === '+') c.tasks.push(p);
      else if (k === '~') c.top = p[0];
      else if (k === '!') c.tip = p[0];
      else if (k === '?') c.cards.push(card(s, c, p));
    }
    // Vertiefung dazu, Zuordnung über den Titel des Kapitels
    for (const line of VERTIEFT[s].split('\n').filter(Boolean)) {
      const k = line[0], p = line.slice(2).split('|');
      if (k === '#') c = b.all.find(x => x.t === p[0]);
      else if (k === '?') c.cards.push(card(s, c, p));
      else ({ '-': c.deep, '=': c.steps, x: c.wrong, '+': c.tasks })[k].push(p);
    }
    for (const c of b.all) c.cards.push(...c.terms.map(t => ({ id: 'begriff-' + t, s, c, term: t })));
  }
  return books;
}
// Kurzer Schlüssel aus der Frage: bleibt gleich, auch wenn Karten dazukommen oder den Platz wechseln
const code = x => { let h = 5381; for (const z of x) h = (h * 33 ^ z.codePointAt(0)) >>> 0; return h.toString(36); };
const card = (s, c, p) => ({ id: `${s}-${code(p[0])}`, s, c, f: p[0], b: p[1] });
const unique = list => { const seen = new Set(); return list.filter(k => !seen.has(k.id) && seen.add(k.id)); };
const deck = s => book()[s].deck ||= unique(book()[s].all.flatMap(c => c.cards)); // eigene Karten und Begriffe in der Reihenfolge der Kapitel
let every = null;
const cards = () => every ||= new Map(Object.keys(FACH).flatMap(deck).reverse().map(k => [k.id, k]));
let homes = null; // Begriff → erstes Kapitel, in dem er vorkommt
const chapterOf = t => { if (!homes) { homes = new Map(); for (const s in FACH) for (const c of book()[s].all) for (const x of c.terms) if (!homes.has(x)) homes.set(x, c); } return homes.get(t); };

// ---- Wiederholung ---- db.karten[id] = [Fach im Karteikasten, Tag der nächsten Wiederholung]
let api;
const STEPS = [1, 3, 7, 16, 35, 90]; // Tage bis zur nächsten Wiederholung
const mine = () => api.db().karten;
const due = list => list.filter(k => mine()[k.id]?.[1] <= api.today()).sort((a, b) => mine()[a.id][1] - mine()[b.id][1]);
const known = list => list.filter(k => mine()[k.id]?.[0]).length;
const allDue = () => due([...cards().values()]);
const dueCount = () => { const t = api.today(), m = mine(); let n = 0; for (const id in m) if (Array.isArray(m[id]) && m[id][1] <= t) n++; return n; }; // ohne die Texte zu zerlegen, für die Startseite
// Was nach der Antwort gilt: 0 = nicht gewusst, 1 = unsicher, 2 = gewusst
function after(id, r) {
  const [box, day] = mine()[id] || [0, 0], t = api.today();
  if (r === 0) return [0, t + 1];
  if (r === 1) return [Math.max(0, box - 1), t + 1];
  if (box && day > t) return [box, day]; // freiwillig zu früh geübt: Der Abstand wächst nur, wenn die Karte wirklich fällig war
  const b = Math.min(box + 1, STEPS.length - 1); return [b, t + STEPS[b]];
}
const wait = n => n === 1 ? 'morgen' : `in ${n} Tagen`;
const shuffle = list => { for (let k = list.length - 1; k > 0; k--) { const r = Math.floor(Math.random() * (k + 1)); [list[k], list[r]] = [list[r], list[k]]; } return list; };

let round = null; // { deck, list, n, open, marks, again }
const scope = d => { const [s, n] = d.split('/'); return d === 'faellig' ? [...cards().values()] : n == null ? deck(s) : unique(book()[s].all[n].cards); };
// Zuerst Fälliges, dann höchstens zehn neue Karten, zusammen rund 15. Ist beides leer, eine freiwillige Runde.
function start(d) {
  const list = scope(d), old = due(list).slice(0, 15), fresh = d === 'faellig' ? [] : list.filter(k => !mine()[k.id]).sort((a, b) => !!a.term - !!b.term || (api.db().stufe ? a.c.first - b.c.first : 0)).slice(0, Math.min(10, 15 - old.length));
  let pick = [...old, ...fresh], extra = false;
  if (!pick.length) { extra = true; pick = list.filter(k => mine()[k.id]).sort((a, b) => mine()[a.id][1] - mine()[b.id][1]).slice(0, 10); }
  round = pick.length ? { deck: d, list: shuffle(pick), total: pick.length, n: 0, open: false, marks: {}, extra } : null;
}
function rate(r) {
  const k = round.list[round.n];
  mine()[k.id] = after(k.id, r); round.marks[k.id] ??= r;
  if (r === 0) round.list.push(k); // kommt in dieser Runde nochmals
  round.n++; round.open = false; api.active(); api.save();
}

// ---- Seiten ----
const tile = (s, tag, small, part) => `<${tag} style="${color(s)}"><b>${name(s)}</b>${icon(s)}<span class="lvl"><small>${small}</small>${part == null ? '' : `<i><i style="width:${part * 100}%"></i></i>`}</span></${tag.split(' ')[0]}>`;
const share = s => { const d = deck(s), n = known(d); return [`${n} von ${d.length} gewusst`, n / d.length]; };
const back = (href, text) => `<a class="back" href="${href}"><span aria-hidden="true">‹</span> ${esc(text)}</a>`;
const row = (c, sub) => { const d = unique(c.cards), n = known(d); return `<a class="kap" id="kap-${c.s}-${c.n}" href="#lernen/${c.s}/${c.n + 1}"><i style="${color(c.s)}">${sub ? icon(c.s) : c.n + 1}</i><span><b>${esc(c.t)}</b><small>${sub || (n ? `${n} von ${d.length} Karten gewusst` : esc(c.lead))}</small></span></a>`; };

// Überschrift der Formeln je nach Fach
const SATZBAU = ['deutsch', 'franz', 'englisch', 'italienisch', 'latein'], BLATT = s => SATZBAU.includes(s) ? 'Baupläne' : s === 'informatik' ? 'Formeln und Muster' : s === 'philosophie' ? 'Auf einen Blick' : 'Formeln';
const SAMMLUNG = s => SATZBAU.includes(s) ? 'Alle Baupläne' : s === 'philosophie' ? 'Alles auf einen Blick' : 'Formelsammlung';
const extraRow = (s, ziel, t, sub, d) => `<a class="kap" id="extra-${ziel}" href="#lernen/${s}/${ziel}"><i style="${color(s)}"><svg class="pic" viewBox="0 0 48 48" aria-hidden="true"><path d="${d}"/></svg></i><span><b>${t}</b><small>${sub}</small></span></a>`;
const blatt = l => `<div class="formeln">${l.map(([t, f, x]) => `<div><h3>${nb(t)}</h3><p class="eq">${nb(f)}</p><p>${nb(x)}</p></div>`).join('')}</div>`;
function drawFormulas(s, b, box) {
  const l = b.all.map(c => [c, Ueben.formeln(s, c.t)]).filter(x => x[1].length);
  box.innerHTML = `${back('#lernen/' + s, name(s))}<h1 id="t-oben" tabindex="-1">${SAMMLUNG(s)}</h1><p class="lead">${name(s)}, ${l.reduce((n, x) => n + x[1].length, 0)} Einträge aus ${l.length} Kapiteln. Lern sie nicht auswendig, sondern mit einem Beispiel dazu.</p>
<div class="inhalt" role="group" aria-label="Kapitel">${l.map(([c]) => `<button data-jump="f${c.n}">${esc(c.t)}</button>`).join('')}</div>
${l.map(([c, f]) => `<section class="block" aria-labelledby="t-f${c.n}"><h2 id="t-f${c.n}" tabindex="-1">${esc(c.t)}</h2>${blatt(f)}<p class="src"><a href="#lernen/${s}/${c.n + 1}">Kapitel lesen</a></p></section>`).join('') || `<p class="lead">Für ${name(s)} gibt es keine Formeln. Dafür Zeitstrahlen und Tabellen in den Kapiteln.</p>`}<button class="quiet" data-jump="oben">Nach oben</button>`;
}
function drawMixed(s, b, box) {
  box.innerHTML = `${back('#lernen/' + s, name(s))}<h1>Gemischt üben</h1><p class="lead">${name(s)}, quer durch ${b.all.length} Kapitel. Mischen ist anstrengender als Block um Block, aber es bleibt viel besser hängen.</p>
<div class="panel jetzt">${Ueben.block(s)}</div>${FORMELN[s] ? `<p class="src"><a href="#lernen/${s}/formeln">${SAMMLUNG(s)}</a></p>` : ''}`;
}

function drawTheory() {
  const [, s, n] = location.hash.slice(1).split('/'), b = FACH[s] && book()[s], c = b && b.all[n - 1], box = $('theorie');
  const extra = b && (n === 'formeln' ? drawFormulas : n === 'ueben' && drawMixed);
  $('v-lernen').classList.toggle('lesen', !!(c || extra)); $('v-lernen').classList.toggle('leiste', !!(c || extra === drawFormulas)); spyAt = null;
  if (c) return drawChapter(b, c, box);
  if (extra) return extra(s, b, box);
  if (b) {
    const [text] = share(s), open = due(deck(s)).length;
    box.innerHTML = `${back('#lernen', 'Alle Fächer')}<h1>${name(s)}</h1><p class="lead">${b.all.length} Kapitel mit Theorie, Aufgaben und Lernkarten. Karten: ${text}.</p>
<div class="row"><button class="main" data-deck="${s}">Karten üben${open ? ` (${open} fällig)` : ''}</button>${api.quiz(s) ? `<button class="line" data-train="${s}">Quiz starten</button>` : ''}</div>
<div class="kaps mehr">${extraRow(s, 'ueben', 'Gemischt üben', 'Aufgaben aus allen Kapiteln, immer neu', 'M8 40l4-12L32 8l8 8-20 20zM27 13l8 8')}${FORMELN[s] ? extraRow(s, 'formeln', SAMMLUNG(s), 'Alles auf einer Seite zum Nachschlagen', 'M34 8H14l12 16-12 16h20') : ''}</div>
<details class="panel rat"><summary><h2>So lernst du ${name(s)}</h2></summary><ol>${b.tips.map(t => `<li>${nb(t)}</li>`).join('')}</ol></details>
${[['1. Gymijahr', b.all.slice(0, b.first)], ['Ab dem 2. Jahr bis zur Matura', b.all.slice(b.first)]].filter(x => x[1].length).map(([h, l]) => `<h2 class="klein">${h}</h2><div class="kaps">${l.map(c => row(c)).join('')}</div>`).join('')}`;
    return;
  }
  const last = opened();
  box.innerHTML = `<h1>Lernen</h1><p class="lead">Theorie, Lernkarten und Tipps für ${Object.keys(FACH).length} Fächer, vom 1. Gymijahr bis zur Matura.</p>
<div class="find"><label for="thema2">Kapitel suchen<input id="thema2" type="search" autocomplete="off" placeholder="z. B. Integral, Meiose, Weimar"></label></div><div class="kaps" id="treffer" aria-live="polite" hidden></div>
<div id="alle">${last ? `<h2 class="klein">Zuletzt gelesen</h2><div class="kaps">${row(last, name(last.s))}</div><h2 class="klein">Alle Fächer</h2>` : ''}<div class="pick frei">${Object.keys(FACH).map(s => tile(s, `a href="#lernen/${s}"`, `${book()[s].all.length} Kapitel, ${deck(s).length} Karten`, share(s)[1])).join('')}</div>
<div class="panel rat"><h2>So holst du am meisten heraus</h2><ol><li><b>Lesen:</b> ein Kapitel, nicht drei. Bei jedem Abschnitt kurz stoppen und in eigenen Worten sagen, was er bedeutet.</li><li><b>Zudecken:</b> Handy weg und alles aufschreiben, was du noch weisst. Die Lücken sind dein Lernplan.</li><li><b>Karten:</b> am gleichen Tag eine Runde, danach immer dann, wenn sie fällig sind. Fünf Minuten genügen.</li><li><b>Aufgaben:</b> zuerst selber lösen, dann die Lösung öffnen. Am nächsten Tag nochmals ohne Hilfe.</li></ol></div></div>`;
  $('thema2').oninput = e => find(e.target.value);
}
// Kapitel suchen: Titel zählt mehr als Begriffe, Begriffe mehr als der Text. Bei Gleichstand zählt das ganze Wort («Kant» vor «Kantone») und wie oft es vorkommt
function search(q, only) {
  const w = plain(q).split(/[^\p{L}\p{N}]+/u).filter(x => x.length > 1); if (!w.length) return [];
  const hit = (t, x) => t.includes(x) || x.length > 6 && t.includes(x.slice(0, -2));
  return (only ? [only] : Object.keys(FACH)).flatMap(s => book()[s].all.map(c => {
    c.find ||= [plain(c.t), plain(c.terms.join(' ') + ' ' + [...c.parts, ...c.deep, ...Ueben.formeln(s, c.t)].map(p => p[0]).join(' ') + ' ' + name(s)), plain([c.lead, ...c.parts.flat(), ...c.keys, c.top, ...c.deep.flat(), ...c.steps.flat(), ...c.wrong.flat(), ...Ueben.formeln(s, c.t).map(f => f[2])].join(' '))].map(t => t.replace(/[^\p{L}\p{N}]+/gu, ' '));
    let sum = 0; for (const x of w) { const k = c.find.findIndex(t => hit(t, x)); if (k < 0) return [0, c]; sum += [9, 4, 1][k] + (` ${c.find[k]} `.includes(` ${x} `) ? .4 : 0) + Math.min(.4, (c.find[2].split(x).length - 1) * .04); } return [sum / w.length, c];
  })).filter(x => x[0]).sort((a, b) => b[0] - a[0]);
}
function find(q) {
  const list = q.trim().length > 1 ? search(q).slice(0, 12) : null;
  $('alle').hidden = !!list; $('treffer').hidden = !list;
  if (list) $('treffer').innerHTML = list.map(([, c]) => row(c, name(c.s))).join('') || `<p class="empty">Dazu gibt es kein Kapitel. Frag den Lernbot, er kennt noch mehr Begriffe.</p><button class="main" data-topic="${esc(q.trim())}">Lernbot fragen</button>`;
}
// Zuletzt gelesenes Kapitel: Fach und Titel, damit neue Kapitel nichts verschieben
const opened = (x = api.db().zuletzt) => { const [s, t] = String(x || '').split('|'); return FACH[s] && book()[s].all.find(c => c.t === t); };
const HAKEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 5L19 6"/></svg>', KREUZ = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
function drawChapter(b, c, box) {
  if (opened() !== c) { api.db().zuletzt = `${c.s}|${c.t}`; api.save(); }
  const d = unique(c.cards), next = b.all[c.n + 1], f = Ueben.formeln(c.s, c.t), lab = Labor.of(c.s, c.t);
  const toc = [['grund', 'Das Wichtigste'], f.length && ['formel', BLATT(c.s)], ['merk', 'Merke dir'], ['tief', 'Genauer erklärt'], lab && ['labor', 'Ausprobieren'], ['schritt', 'Schritt für Schritt'], ['fehler', 'Typische Fehler'], ['jetzt', 'Jetzt du'], ['uben', `${c.tasks.length} Aufgaben`], ['sechs', 'Für die Note 6']].filter(Boolean);
  const h = (id, t) => `<h2 id="t-${id}" tabindex="-1">${t}</h2>`;
  box.innerHTML = `${back('#lernen/' + c.s, name(c.s))}<p class="sub">Kapitel ${c.n + 1} von ${b.all.length}</p><h1 id="t-oben" tabindex="-1">${esc(c.t)}</h1><p class="lead">${nb(c.lead)}</p>
<div class="inhalt" role="group" aria-label="Inhalt dieses Kapitels">${toc.map(([id, t]) => `<button data-jump="${id}">${t}</button>`).join('')}</div>
<section class="text" aria-labelledby="t-grund">${h('grund', 'Das Wichtigste')}${c.parts.map(([t, x]) => `<h3>${esc(t)}</h3>${para(x)}${Bilder.after(c.s, t)}`).join('')}</section>
${f.length ? `<section class="block" aria-labelledby="t-formel">${h('formel', BLATT(c.s))}${blatt(f)}</section>` : ''}
<div class="merk">${h('merk', 'Merke dir')}<ul>${c.keys.map(k => `<li>${nb(k)}</li>`).join('')}</ul></div>
<section class="text" aria-labelledby="t-tief">${h('tief', 'Genauer erklärt')}${c.deep.map(([t, x]) => `<h3>${esc(t)}</h3>${para(x)}${Bilder.after(c.s, t)}`).join('')}</section>
${lab ? `<section class="block" aria-labelledby="t-labor">${h('labor', 'Ausprobieren')}${lab}</section>` : ''}
<section class="schritte" aria-labelledby="t-schritt">${h('schritt', 'Schritt für Schritt')}${c.steps.map(([t, ...l]) => `<div class="panel"><h3>${nb(t)}</h3><ol>${l.map(x => `<li>${nb(x)}</li>`).join('')}</ol></div>`).join('')}</section>
<section class="fehler" aria-labelledby="t-fehler">${h('fehler', 'Typische Fehler')}${c.wrong.map(([x, y]) => `<div><p class="nein">${KREUZ}<span><span class="hid">Falsch: </span>${nb(x)}</span></p><p class="ja">${HAKEN}<span><span class="hid">Richtig: </span>${nb(y)}</span></p></div>`).join('')}</section>
<div class="panel jetzt">${h('jetzt', 'Jetzt du')}<p class="hinweis">Immer neue Aufgaben. Rechne zuerst selber, Tipps gibt es Schritt für Schritt.</p>${Ueben.block(`${c.s}/${c.n}`)}</div>
<div class="panel uben">${h('uben', 'Aufgaben mit Lösung')}${c.tasks.map(([q, a], i) => `<div><p><b>${i + 1}.</b> ${nb(q)}</p><details><summary>Lösung zeigen</summary><p>${nb(a)}</p></details></div>`).join('')}</div>
<div class="sechs">${h('sechs', 'Für die Note 6')}<p>${nb(c.top)}</p></div>
<p class="tipp"><b>Tipp:</b> ${nb(c.tip)}</p>
<h2 class="klein">Begriffe dazu im Lernbot</h2><div class="chips">${c.terms.map(t => `<button data-topic="${esc(t)}">${esc(t)}</button>`).join('')}</div>
<div class="row weiter"><button class="main" data-deck="${c.s}/${c.n}">${d.length} Karten zu diesem Kapitel</button>${next ? `<a class="line" href="#lernen/${c.s}/${c.n + 2}">Nächstes Kapitel: ${esc(next.t)}</a>` : `<a class="line" href="#lernen/${c.s}">Zur Übersicht</a>`}</div><button class="quiet" data-jump="oben">Nach oben</button>`;
}

// Leiste mit dem Inhalt: zeigt beim Scrollen, wo man gerade ist
let spyAt = null, spyRaf = 0;
function spy() {
  spyRaf = 0; const bar = $('theorie').querySelector('.inhalt'); if (!bar || !bar.offsetParent) return;
  const list = [...bar.children], top = bar.getBoundingClientRect().top, rows = innerWidth < 1100;
  let now = null; for (const b of list) if ($('t-' + b.dataset.jump).getBoundingClientRect().top < 150) now = b;
  if (scrollY + innerHeight > document.documentElement.scrollHeight - 4 && scrollY > 300) now = list.at(-1);
  bar.classList.toggle('fest', rows && !!now && top < 80);
  if (now === spyAt) return;
  spyAt?.removeAttribute('aria-current'); now?.setAttribute('aria-current', 'true'); spyAt = now;
  if (rows) bar.scrollTo({ left: now ? now.offsetLeft - (bar.clientWidth - now.offsetWidth) / 2 : 0 });
  else now?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
}
addEventListener('scroll', () => { spyRaf ||= requestAnimationFrame(spy); }, { passive: true });

function answer(k) {
  if (!k.term) return `<p class="try">${nb(k.b)}</p>`;
  const d = Bot.byTitle(k.term);
  return `<div class="try"><p>${nb(d.text)}</p>${d.note ? `<p><b>Merke:</b> ${nb(d.note)}</p>` : ''}</div>${Bot.deepOf(d.title)}`;
}
function drawCards() {
  const box = $('kartei'); $('v-karten').classList.toggle('lauf', !!round);
  if (!round) {
    const n = allDue().length;
    box.innerHTML = `<h1>Karten</h1><p class="lead">Antwort überlegen, umdrehen, ehrlich bewerten. Was du kannst, kommt immer seltener. Was wackelt, kommt morgen wieder.</p>
${n ? `<button class="heute" data-deck="faellig"><b>${n === 1 ? '1 Karte ist' : `${n} Karten sind`} heute fällig</b><span>Jetzt wiederholen</span></button>` : Object.keys(mine()).length ? '<p class="heute ruhig"><b>Für heute alles wiederholt</b><span>Wähl ein Fach, wenn du neue Karten lernen willst.</span></p>' : ''}
<div class="pick frei">${Object.keys(FACH).map(s => { const [text, part] = share(s), n = due(deck(s)).length; return tile(s, `button data-deck="${s}"`, n ? `${n} fällig, ${known(deck(s))} gewusst` : text, part); }).join('')}</div>`;
    return;
  }
  if (round.n >= round.list.length) {
    const ids = Object.keys(round.marks), good = ids.filter(id => round.marks[id] === 2).length, weak = [...new Set(ids.filter(id => round.marks[id] < 2).map(id => round.list.find(k => k.id === id).c))].slice(0, 4), more = round.deck === 'faellig' ? allDue().length : scope(round.deck).some(k => !mine()[k.id] || mine()[k.id][1] <= api.today());
    const soon = Object.values(mine()).filter(v => v[1] === api.today() + 1).length;
    box.innerHTML = `<h1>Geschafft</h1><div class="qbox" style="background-color:var(--matura)"><p class="score">${good} von ${round.total}</p><p>${good === round.total ? 'Alles auf Anhieb gewusst!' : 'Auf Anhieb gewusst. Der Rest kommt bald wieder, genau so lernt dein Gedächtnis.'}${soon ? ` Für morgen ${soon === 1 ? 'steht 1 Karte' : `stehen ${soon} Karten`} bereit.` : ''}</p>
${weak.length ? `<h2 class="klein">Lies hier nochmals nach</h2><ul class="wrong">${weak.map(c => `<li><a href="#lernen/${c.s}/${c.n + 1}">${esc(c.t)}</a> (${name(c.s)})</li>`).join('')}</ul>` : ''}<div class="row">${more ? `<button class="main" data-deck="${round.deck}">Nächste Runde</button>` : ''}<button class="${more ? 'quiet' : 'main'}" data-deck="">Anderes Fach</button></div></div>`;
    return;
  }
  const k = round.list[round.n], again = round.n >= round.total, days = r => wait(after(k.id, r)[1] - api.today());
  box.innerHTML = `<h1>Karten</h1><div class="qbox karte ${round.open ? 'auf' : ''}" style="${color(k.s)}"><p>${again ? 'Nochmals' : `Karte ${round.n + 1} von ${round.total}`}, ${name(k.s)}</p><div class="bar"><i style="width:${Math.min(1, round.n / round.list.length) * 100}%"></i></div>
<div class="seite"><p class="sub">${k.term ? 'Erkläre den Begriff' : esc(k.c.t)}</p><h2>${nb(k.term || k.f)}</h2></div>
${round.open ? `<div class="loesung" tabindex="-1">${answer(k)}<p class="src"><a href="#lernen/${k.c.s}/${k.c.n + 1}">Kapitel nachlesen: ${esc(k.c.t)}</a></p></div><div class="next note3" role="group" aria-label="Wie gut wusstest du es?"><button data-note="0">Nicht gewusst<small>gleich nochmals</small></button><button data-note="1">Unsicher<small>${days(1)}</small></button><button data-note="2">Gewusst<small>${days(2)}</small></button></div>` : '<div class="next"><button class="main" data-flip="1">Umdrehen</button></div>'}<button class="quiet" data-deck="">Runde beenden</button></div>`;
}

function flip() { round.open = true; drawCards(); $('kartei').querySelector('.loesung').focus({ preventScroll: true }); }
function mark(r, el) { if (r === 2 && el) api.burst(el); rate(r); drawCards(); ($('kartei').querySelector('[data-flip]') || $('kartei').querySelector('button')).focus({ preventScroll: true }); scrollTo({ top: 0, behavior: 'instant' }); }
function play(d) { round = null; if (d) start(d); if (location.hash !== '#karten') location.hash = '#karten'; else { drawCards(); scrollTo({ top: 0, behavior: 'instant' }); $('kartei').querySelector('[data-flip],button').focus({ preventScroll: true }); } }
document.addEventListener('click', e => {
  const b = e.target.closest('button'), d = b?.dataset || {};
  if (d.jump) { const t = $('t-' + d.jump); t.focus({ preventScroll: true }); return d.jump === 'oben' ? scrollTo({ top: 0 }) : t.scrollIntoView(); }
  if ('deck' in d) return play(d.deck);
  if (d.note) return mark(Number(d.note), b);
  if (d.flip || e.target.closest('.karte:not(.auf) .seite')) flip();
});
// Am Computer: 1, 2, 3 bewertet
document.addEventListener('keydown', e => { if (/^[123]$/.test(e.key) && round?.open && !$('v-karten').hidden && !e.ctrlKey && !e.metaKey && !e.altKey) mark(e.key - 1); });

// Lernbot: «Theorie Integral», «Lernkarten Chemie», «Zusammenfassung zur Genetik»
function ask(q) {
  const m = /^\s*(?:(?:gib|zeig|mach|öffne|hast|gibt|ich)\b.{0,30}?)?(?:\b|(?=ü))(theorie|lernkarten?|karteikarten?|karten|kapitel|zusammenfassung|übersicht|lernstoff|stoff|formelsammlung|formeln|baupläne|übungen|übungsaufgaben|aufgaben)\b\s*(?:(?:zu[mr]?|über|von|vo[mn]|im?n?|für|fach|der|die|das|den|dem|bitte|mir)\b\s*)*([^?!.]*)[?!. ]*$/i.exec(q); if (!m) return '';
  const rest = m[2].trim(), kar = /karte/i.test(m[1]); if (!rest && /^(form|bau)/i.test(m[1])) return `<p>In jedem Fach findest du alle Formeln oder Baupläne auf einer Seite. Wähl eines:</p><p class="src">${Object.keys(FORMELN).map(s => `<a href="#lernen/${s}/formeln">${name(s)}</a>`).join(' ')}</p>`;
  if (!rest) return kar || /^theorie$/i.test(m[1]) ? `<p>Wähl ein Fach, dann geht es los:</p><p class="src"><a href="#lernen">Theorie</a> <a href="#karten">Karten</a></p>` : '';
  const w = plain(rest), s = Object.keys(FACH).find(s => plain(name(s)).startsWith(w.replace(/^geographie$/, 'geo').replace(/^psycho$/, 'psychologie')) || s === w || w.length > 4 && plain(name(s)).split(' ').includes(w));
  if (s && FORMELN[s] && /^(form|bau)/i.test(m[1])) return `<p>${SAMMLUNG(s)} ${name(s)}, nach Kapiteln geordnet:</p><p class="src"><a href="#lernen/${s}/formeln">${SAMMLUNG(s)} öffnen</a></p>`;
  if (s && /^(übung|aufgabe)/i.test(m[1])) return `<p>Aufgaben aus allen Kapiteln, jedes Mal mit neuen Zahlen und Beispielen:</p><p class="src"><a href="#lernen/${s}/ueben">${name(s)} üben</a></p>`;
  if (s) return `<p>Hier ist ${name(s)}, mit ${book()[s].all.length} Kapiteln:</p><p class="src"><a href="#lernen/${s}">Theorie und Tipps</a></p><p><button class="line" data-deck="${s}">Karten üben</button></p>`;
  if (/^(form|bau|übung|aufgabe)/i.test(m[1])) return '';
  const all = search(rest), good = all.filter(x => x[0] >= 4 && x[0] * 2 > all[0][0]).slice(0, 3), list = good.length || kar ? good : all.slice(0, 1); // steht es nur im Text, das beste Kapitel
  return list.length ? `<p>Dazu passt:</p><div class="kaps">${list.map(([, c]) => row(c, name(c.s))).join('')}</div>` : '';
}

window.Lernen = {
  init: x => { api = x; Ueben.melden = () => { api.active(); api.save(); }; }, drawTheory, drawCards, play, dueCount, ask, FACH, book, cards, search,
  last: x => opened(x) ? x : '',
  // Passt das Thema einer Prüfung zu einem Kapitel, direkt dorthin, sonst zum Fach
  link: (s, topic) => { if (!FACH[s]) return '#lernen'; const c = search(topic, s)[0]; return `#lernen/${s}${c && c[0] >= 4 ? '/' + (c[1].n + 1) : ''}`; },
  chapter: t => { const c = chapterOf(t); return c ? `<p class="src"><a href="#lernen/${c.s}/${c.n + 1}">Ganzes Kapitel: ${esc(c.t)}</a></p>` : ''; },
  // Beim Laden einer Sicherung nur übernehmen, was es wirklich gibt
  clean: x => Object.fromEntries(Object.entries(x && typeof x === 'object' && !Array.isArray(x) ? x : {}).filter(([id, v]) => cards().has(id) && Array.isArray(v) && v.length === 2 && v.every(Number.isInteger) && v[0] >= 0 && v[0] < STEPS.length && v[1] > 0 && v[1] <= api.today() + 90)),
  // Zurück aus einem Kapitel: die Zeile, aus der man kam
  spot: from => { const [v, s, n] = from.split('/'); return v === '#lernen' && n && location.hash === `#lernen/${s}` ? $(`kap-${s}-${n - 1}`) || $('extra-' + n) : null; }
};
}
