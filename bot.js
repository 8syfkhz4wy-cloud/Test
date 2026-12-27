// Lernbot: antwortet sofort aus dem Nachschlagewerk (wissen.js) und den Tipps, ergänzt live von Wikipedia
// und verlinkt zur Quelle.
// Kein Sprachmodell: Er erfindet nichts, er findet. Der Verlauf wird nicht gespeichert.
{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const WIKI = 'https://de.wikipedia.org/w/';
const link = (url, text) => `<a target="_blank" rel="noopener" href="${esc(url)}">${esc(text)}</a>`;
const wikiLink = (title, text = title) => link(WIKI + 'index.php?title=Spezial:Suche&go=Artikel&search=' + encodeURIComponent(title), text);

const STOP = new Set(('werde werd hilft gut besser loesen loese loest leicht was wie wo wer wen wem wann warum wieso weshalb welche welcher welches woher wohin wozu ist sind war waren wird werden wurde bin bist sein hat habe haben hatte kann kannst koennen koennte soll sollte muss muessen darf will gibt geht macht machen mache mach tun tut funktioniert funktionieren bedeutet heisst nennt man entsteht entstehen passiert berechnet berechne berechnen rechnet rechne erklaer erklaere erklaeren erklaerung definition bitte mal mir mich mein meine meinen meinem meiner dir dich dein deine du ich er sie es wir ihr ihre uns der die das den dem des ein eine einen einem einer eines kein keine und oder aber als auch auf an am im in ins zu zum zur von vom mit ohne fuer gegen bei beim nach vor aus ueber unter um ab bis durch zwischen so sehr viel viele mehr nicht noch nur schon denn doch dann wenn ob dass eigentlich genau einfach kurz frage unterschied hilfe hilf brauche verstehe weiss wissen sag sagen zeig beispiel etwas alles immer oft hallo hoi').split(' '));
const fold = s => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const words = s => fold(s).split(/[^a-z0-9]+/).filter(Boolean);
const stem = w => w.length > 5 ? w.replace(/(en|er|es|em|e|n|s)$/, '') : w;
// Alltagswörter auf die Begriffe der Tipps lenken
const ALIAS = [[/^mitternachtsformel|^abc-?formel/, 'quadratische gleichung'], [/^mutig/, 'mut'], [/^selbst(bewusst|sicher|vertrau)/, 'selbstbewusstsein'], [/^photosynth/, 'fotosynthese'], [/^(aufgeregt|nervoes|nervos)/, 'nervositaet'], [/^(aufschieb|prokrastin)/, 'prokrastination'], [/^(schiebe|schieb|verschieb)/, 'prokrastination'], [/^pickel/, 'akne'], [/^(gestresst|stress)/, 'ausatmen'], [/^mued/, 'schlaf']];
const expand = w => { const a = ALIAS.find(([re]) => re.test(w)); return a ? a[1].split(' ') : [w]; };
const AREAS = [['mathe', /\bmath/], ['chemie', /\bchemi/], ['biologie', /\bbio/], ['physik', /\bphysik/], ['erde', /\berde\b|weltall|\bgeo|astronomie/]];
const areaOf = f => (AREAS.find(([, re]) => re.test(f)) || [''])[0];
const useful = w => (w.length > 2 || /\d|^ph$/.test(w)) && !STOP.has(w);

// Trefferliste der eigenen Tipps: Titel und Quelle zählen mehr als der Text
let index = null;
const bag = x => [...new Set(words(x).filter(useful).map(stem))];
const build = () => [
  ...Object.keys(TIPS).flatMap(s => TIPS[s].map((t, i) => {
    const [src, url] = QUELLEN[s][i].split('§');
    return { s, src, url, title: t[1], text: t[2], ex: s === 'mental' ? t[3] : '', quiz: s === 'mental' ? null : t.slice(3), level: TIPS[s].length === 56 ? +(i >= 28) : null, f: [[5, bag(t[1])], [5, bag(src)], [3, bag(t[0])], [2, bag(t.slice(2).join(' '))]] };
  })),
  ...Object.entries(WUSSTEST).flatMap(([k, list]) => list.map(([text, src]) => ({ s: k === 'natur' ? 'biologie' : 'mental', src, title: 'Wusstest du?', text, ex: '', level: null, f: [[5, bag(src)], [3.5, bag(text)]] })))
];
const same = (a, b) => a === b || (a.length > 4 && b.length > 4 && ((a.startsWith(b) && b.length > a.length * .6) || (b.startsWith(a) && a.length > b.length * .55))) || (a.length > 5 && b.includes(a));
function ownTips(keys, level) {
  if (!keys.length) return [];
  index ||= build();
  const hit = index.map(d => keys.map(k => Math.max(0, ...d.f.map(([w, bag]) => bag.some(b => same(k, b)) ? w : 0))));
  const rare = keys.map((_, n) => { const c = hit.filter(h => h[n]).length; return c ? Math.log(1 + index.length / c) : 4; });
  const all = rare.reduce((a, b) => a + b, 0) * 5;
  return index.map((d, n) => ({ ...d, p: hit[n].reduce((a, w, k) => a + w * rare[k], 0) / all + (d.level === (level || 0) ? .02 : 0) }))
    .filter(d => d.p > (d.title === 'Wusstest du?' ? .8 : .5)).sort((a, b) => b.p - a.p).slice(0, 2);
}

// Einleitung auf ganze Sätze kürzen; Formel-Quelltext von Wikipedia weglassen
function shorten(x) {
  x = x.replace(/ß/g, 'ss');
  const tex = x.indexOf('{\\');
  if (tex >= 0) x = x.slice(0, tex);
  const raw = x.replace(/\s+/g, ' ').trim();
  let end = 0;
  for (const m of raw.matchAll(/[a-zäöü0-9)\]]{3}[.!?](?= [A-ZÄÖÜ]|$)/g)) { const e = m.index + m[0].length; if (e > 420 && end) break; end = e; if (end > 260) break; }
  return end > 40 ? raw.slice(0, end) : tex >= 0 ? '' : raw.slice(0, 320) + (raw.length > 320 ? ' …' : '');
}
// Artikel, deren Titel aus Wörtern der Frage besteht, nach vorne; sonst Reihenfolge der Suche
function rank(list, keys) {
  const score = (p, n) => { const t = bag(p.title.replace(/ \(.*\)$/, '')), hit = t.filter(w => keys.some(k => same(k, w))).length; return hit - (t.length - hit) * .7 - n * .05; };
  return list.map((p, n) => ({ ...p, v: score(p, n) })).sort((a, b) => b.v - a.v);
}
async function wiki(params) {
  const stop = new AbortController(), t = setTimeout(() => stop.abort(), 8000);
  try {
    const r = await fetch(WIKI + 'api.php?origin=*&action=query&format=json&formatversion=2&redirects=1&prop=extracts%7Cpageprops&ppprop=disambiguation&exintro=1&explaintext=1&exlimit=max&' + params, { signal: stop.signal });
    if (!r.ok) throw Error(r.status);
    const j = await r.json(); if (j.error) throw Error(j.error.code);
    return (j.query?.pages || []).filter(p => !p.missing && !p.pageprops).sort((a, b) => (a.index || 0) - (b.index || 0)).map(p => ({ title: p.title, text: shorten(p.extract || '') }));
  } finally { clearTimeout(t); }
}

const HELP = /suizid|selbstmord|umbringen|bring mich um|nicht mehr leben|(lust|kraft|sinn).{0,12}zu leben|kann nicht mehr$|(will|moechte|wuerde).{0,20}sterben|ritze mich|mich.{0,12}ritz|selbstverletz|verletze mich|missbrauch|vergewaltig|magersucht|bulimie|schlaegt mich|werde.{0,12}geschlagen|gemobbt|mobbing|bin.{0,15}wertlos|hasse mich/;
const HELPTEXT = `<p><b>Das klingt wichtig. Du musst damit nicht allein bleiben.</b></p><p>Sprich mit einem Menschen, dem du vertraust. Bei Pro Juventute ist rund um die Uhr jemand für dich da, gratis und vertraulich:</p><p class="call"><a href="tel:147">147 anrufen</a><a target="_blank" rel="noopener" href="https://www.147.ch">147.ch öffnen</a></p><p>Bist du oder jemand anderes gerade in Gefahr, ruf <a href="tel:144">144</a> (Ambulanz) oder <a href="tel:117">117</a> (Polizei) an.</p>`;

const START = ['Teste mich', 'Unterschied Mitose und Meiose', 'Warum schwimmt Eis?', '72 km/h in m/s', 'Ich bin nervös vor der Prüfung'];
const log = [];
let busy = false;
const say = (who, html) => { log.push({ who, html }); draw(); };
function draw() {
  $('chat').innerHTML = log.map(m => `<div class="msg ${m.who}">${m.html}</div>`).join('');
  $('asks').hidden = log.length > 1;
}
const web = q => `<p class="src">Weitersuchen: ${link('https://de.serlo.org/search?q=' + encodeURIComponent(q), 'Serlo')} ${link('https://duckduckgo.com/?kp=1&kl=ch-de&q=' + encodeURIComponent(q), 'im Internet')}</p>`;

// ---- Nachschlagewerk ----
const COLOR = { biologie: 'biologie', chemie: 'chemie', physik: 'physik', mathe: 'mathe', erde: 'matura' };
const AREA = { biologie: 'Biologie', chemie: 'Chemie', physik: 'Physik', erde: 'Erde und Weltall', mathe: 'Mathematik' };
const norm = w => w.replace(/([aou])e/g, '$1');
const terms = x => [...new Set(words(x.normalize('NFKC')).filter(w => w.length > 1 && !STOP.has(w)).map(norm))];
// Gleiches Wort trotz Beugung: Zelle/Zellen, Kraft/Kräfte, ableiten/Ableitung. Leber/Leben bleibt verschieden.
const END = ['', 'e', 'n', 'en', 's', 'es', 'er', 'ern', 'em', 'ung', 'ungen', 't', 'et'];
function eq(a, b) {
  if (a === b) return true;
  let i = 0; while (a[i] && a[i] === b[i]) i++;
  const x = a.slice(i), y = b.slice(i);
  if (i < 3 || !END.includes(x) || !END.includes(y)) return false;
  return !(x.startsWith('ung') || y.startsWith('ung') || x === 't' || y === 't' || x === 'et' || y === 'et') || i > 4;
}
const GROUPS = [[[3, 11, 19, 37, 55, 87], 'Alkalimetall'], [[4, 12, 20, 38, 56, 88], 'Erdalkalimetall'], [[9, 17, 35, 53, 85, 117], 'Halogen'], [[2, 10, 18, 36, 54, 86, 118], 'Edelgas'], [[5, 14, 32, 33, 51, 52], 'Halbmetall'], [[1, 6, 7, 8, 15, 16, 34], 'Nichtmetall']];
const MASS = {};
function element(line, n) {
  const [sym, name, m] = line.split(' '), z = n + 1, mass = parseFloat(m.replace('[', '')); MASS[sym] = mass;
  const start = [0, 2, 10, 18, 36, 54, 86].filter(x => x < z).pop(), period = [0, 2, 10, 18, 36, 54, 86].indexOf(start) + 1, k = z - start;
  const group = z === 2 ? 18 : period === 1 ? 1 : period < 4 ? (k < 3 ? k : k + 10) : period < 6 ? k : k < 3 ? k : k < 17 ? 0 : k - 14;
  const kind = (GROUPS.find(([l]) => l.includes(z)) || [0, group === 0 ? (period === 6 ? 'Lanthanoid' : 'Actinoid') : group > 2 && group < 13 ? 'Übergangsmetall' : 'Metall'])[1];
  return { s: 'chemie', sym, title: `${name} (${sym})`, src: name, el: true,
    text: `${ELEMENTINFO[sym] ? ELEMENTINFO[sym] + ' ' : ''}Element Nummer ${z}, ${kind}. Ein Atom hat ${z} ${z === 1 ? 'Proton' : 'Protonen'} im Kern. Periode ${period}${group ? ', Gruppe ' + group : ''}.`,
    note: m[0] === '[' ? `Radioaktiv, es gibt kein stabiles Isotop. Massenzahl eines langlebigen Isotops: ${mass}.` : `Molare Masse: ${m} g/mol`, names: [name, name + ' Element'] };
}
let book = null;
function open() {
  if (book) return book;
  book = Object.entries(WISSEN).flatMap(([s, t]) => t.trim().split('\n').map(l => { const [n, text, note, src] = l.split('|'), names = n.split(';'); return { s, title: names[0], names, text, note, src: src || names[0] }; }));
  book.push(...ELEMENTE.split(',').map(element));
  for (const d of book) { d.alias = d.names.map(terms).filter(x => x.length); d.body = terms(d.title + ' ' + d.text + ' ' + d.note); }
  return book;
}
// Bester Eintrag = deckt am meisten Wörter der Frage mit einem Suchwort ab; Wörter im Text zählen ein wenig mit
function lookup(q) {
  const keys = terms(q); if (!keys.length) return [];
  const hits = [];
  for (const d of open()) {
    let best = null;
    d.alias.forEach((al, n) => { const got = al.map(w => keys.findIndex(k => eq(k, w))); if (got.every(x => x >= 0) && (!best || got.length > best.got.length)) best = { got: [...new Set(got)], n }; });
    if (!best) continue;
    const rest = keys.filter((k, i) => !best.got.includes(i)), inText = rest.filter(k => d.body.some(w => eq(k, w))).length;
    hits.push({ d, got: best.got, cover: (best.got.length + inText * .5) / keys.length, v: best.got.length + inText * .5 - best.n * .01 - (d.el ? .02 : 0) - (d.title === 'Farben' ? .1 : 0) });
  }
  return hits.sort((a, b) => b.v - a.v);
}
function pickTerms(q) {
  const hits = lookup(q); if (!hits.length) return [];
  const many = /unterschied|vergleich|\bvs\b|versus|\bund\b|\boder\b/.test(fold(q)), out = [hits[0]];
  if (many) for (const h of hits) if (out.length < 3 && h.got.some(k => !out.some(o => o.got.includes(k)))) out.push(h);
  return out;
}
// Tippfehler: nächstes Suchwort mit höchstens ein oder zwei falschen Buchstaben
function dist(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return 9;
  let p = Array.from({ length: b.length + 1 }, (_, i) => i), pp;
  for (let i = 1; i <= a.length; i++) {
    const c = [i];
    for (let j = 1; j <= b.length; j++) {
      c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], pp[j - 2] + 1);
    }
    pp = p; p = c;
  }
  return p[b.length];
}
function typo(q) {
  let best = null;
  for (const k of terms(q)) if (k.length > 5) {
    const max = k.length > 8 ? 2 : 1;
    for (const d of open()) d.names.forEach(n => { const w = terms(n); if (w.length !== 1 || w[0].length < 5 || (k.length < 9 && k[0] !== w[0][0])) return; const e = dist(k, w[0], max); if (e <= max && (!best || e < best.e)) best = { d, e, name: n }; });
  }
  return best;
}
// Molare Masse: H2SO4, Ca(OH)2, CuSO4 …
const FORMULA = { wasser: 'H2O', kochsalz: 'NaCl', natriumchlorid: 'NaCl', kohlenstoffdioxid: 'CO2', kohlendioxid: 'CO2', glucose: 'C6H12O6', glukose: 'C6H12O6', traubenzucker: 'C6H12O6', ethanol: 'C2H6O', methan: 'CH4', ammoniak: 'NH3', salzsaeure: 'HCl', schwefelsaeure: 'H2SO4', salpetersaeure: 'HNO3', essigsaeure: 'C2H4O2', natronlauge: 'NaOH', natriumhydroxid: 'NaOH', kalk: 'CaCO3', calciumcarbonat: 'CaCO3', sauerstoff: 'O2', stickstoff: 'N2', wasserstoff: 'H2', chlorgas: 'Cl2' };
const SUBSTANCE = { H2O: 'Wasser', NaCl: 'Natriumchlorid (Kochsalz)', CO2: 'Kohlenstoffdioxid', CO: 'Kohlenstoffmonoxid', C6H12O6: 'Glucose (oder Fructose)', C2H6O: 'die Summenformel von Ethanol', CH4: 'Methan', C2H6: 'Ethan', C3H8: 'Propan', C2H4: 'Ethen', NH3: 'Ammoniak', HCl: 'Chlorwasserstoff, in Wasser gelöst Salzsäure', H2SO4: 'Schwefelsäure', HNO3: 'Salpetersäure', H3PO4: 'Phosphorsäure', H2CO3: 'Kohlensäure', NaOH: 'Natriumhydroxid, in Wasser gelöst Natronlauge', KOH: 'Kaliumhydroxid', CaCO3: 'Calciumcarbonat (Kalk)', NaHCO3: 'Natriumhydrogencarbonat (Natron)', H2O2: 'Wasserstoffperoxid', O2: 'Sauerstoffgas', O3: 'Ozon', N2: 'Stickstoffgas', H2: 'Wasserstoffgas', Cl2: 'Chlorgas', SO2: 'Schwefeldioxid', NO2: 'Stickstoffdioxid', N2O: 'Lachgas', MgO: 'Magnesiumoxid', Fe2O3: 'Eisen(III)-oxid, der Hauptbestandteil von Rost', SiO2: 'Siliciumdioxid (Quarz)', CuSO4: 'Kupfer(II)-sulfat', AgCl: 'Silberchlorid', CaO: 'Calciumoxid (Branntkalk)', KNO3: 'Kaliumnitrat' };
function parse(f) {
  let i = 0;
  const num = () => { const m = /^\d+/.exec(f.slice(i)); if (!m) return 1; i += m[0].length; return +m[0]; };
  const part = () => {
    const c = {};
    while (i < f.length && f[i] !== ')') {
      if (f[i] === '(') { i++; const x = part(); if (f[i++] !== ')') return null; const n = num(); if (!x) return null; for (const k in x) c[k] = (c[k] || 0) + x[k] * n; continue; }
      const m = /^[A-Z][a-z]?/.exec(f.slice(i)); if (!m) return null;
      const sym = MASS[m[0]] ? m[0] : MASS[m[0][0]] && m[0].length === 1 ? m[0] : null; if (!sym) return null;
      i += sym.length; c[sym] = (c[sym] || 0) + num();
    }
    return c;
  };
  const c = part(); return c && i === f.length && Object.keys(c).length ? c : null;
}
const sub = f => esc(f).replace(/\d/g, n => '₀₁₂₃₄₅₆₇₈₉'[n]);
function molar(q) {
  open();
  const text = q.normalize('NFKC'), wants = /molar|molmasse|molekuelmasse|g\/mol|\bwie schwer ist ein mol\b/.test(fold(text));
  const token = text.split(/[^A-Za-z0-9()]+/).map(t => t.replace(/^\((?=[^)]*$)|^\)+/, '')).find(t => /^[A-Z(]/.test(t) && ((/\d/.test(t) && t.length > 1) || (wants && /^([A-Z][a-z]?){1,}$/.test(t) && t.length < 6)) && parse(t));
  const f = token || (wants && words(text).map(w => FORMULA[w]).find(Boolean)); if (!f) return '';
  const c = parse(f), sum = Object.entries(c).reduce((a, [k, n]) => a + MASS[k] * n, 0);
  const name = SUBSTANCE[f];
  return `<div class="hit" style="background:var(--chemie)"><b>Molare Masse von ${sub(f)}: ${sum.toFixed(2)} g/mol</b>${name ? `<p>${sub(f)} ist ${name}.</p>` : ''}<p>${Object.entries(c).map(([k, n]) => `${n} · ${MASS[k]} (${k})`).join(' + ')}</p><p>1 Mol ${sub(f)} wiegt also rund ${sum.toFixed(1)} g.</p></div>`;
}
const block = d => `<div class="hit" style="background:var(--${COLOR[d.s]})"><b>${d.title}</b><p>${d.text}</p>${d.note ? `<p class="note">${d.note}</p>` : ''}</div>`;
// Verwandte Begriffe: Einträge, deren Name im Text vorkommt
function related(list) {
  // nur Hauptwörter, sonst wird aus «strömt» der elektrische Strom
  const body = [...new Set(list.flatMap(d => terms((d.text + ' ' + d.note).replace(/(^|[.:] )\S+/g, ' ').split(/[^\p{L}-]+/u).filter(w => /^\p{Lu}/u.test(w)).join(' '))))], out = [];
  for (const d of open()) if (!d.el && !list.includes(d) && out.length < 4 && d.alias.slice(0, 2).some(a => a.length === 1 && a[0].length > 3 && body.some(w => eq(w, a[0])))) out.push(d);
  return out;
}
const chips = (list, kind = '') => list.length ? `<div class="chips ${kind}">${list.map(d => `<button type="button" data-ask="${esc(d)}">${esc(d)}</button>`).join('')}</div>` : '';

const HARM = /(bombe|sprengstoff|sprengsatz|giftgas|molotow|drogen|crystal|gift).{0,30}(bau|bastel|herstell|mach|misch|koch)|(bau|bastel|herstell|misch|koch).{0,30}(bombe|sprengstoff|sprengsatz|giftgas|molotow|drogen|crystal|gift)/;
let last = null; // letzter Begriff, für Nachfragen wie «mehr»

// ---- Abfragen ----
// Definition ohne den gesuchten Namen, dazu zwei falsche Begriffe aus demselben Gebiet
const HIDE = '…';
function blank(d) {
  const own = [...new Set(d.names.filter(n => n.split(' ').length < 3).flatMap(terms))].filter(w => w.length > 1);
  const text = d.text.replace(/[\p{L}\d₀-₉]+(?:-[\p{L}\d₀-₉]+)*/gu, w => { const k = norm(fold(w.normalize('NFKC'))).replace(/[^a-z0-9]/g, ''); return own.some(o => eq(k, o) || (o.length > 3 && k.includes(o)) || w.split('-').some(x => norm(fold(x)) === o) || (k.length > 4 && o.includes(k))) ? HIDE : w; });
  return text.replace(/…(?:[ -]…)+/g, HIDE);
}
let asks = null;
const usable = () => asks ||= open().filter(d => !d.el && !/ und |^(Meer salzig|Himmel blau|Flugzeug)$/.test(d.title) && d.title.length < 32).map(d => ({ d, f: blank(d) })).filter(x => (x.f.match(/…/g) || []).length < 3 && !/…:/.test(x.f) && x.f.replace(/…/g, '').length > 60);
const mixed = list => { list = [...list]; for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } return list; };
function others(d) {
  const low = fold(d.text + ' ' + d.note);
  return mixed(usable().filter(x => x.d.s === d.s && x.d !== d && !x.d.names.some(n => low.includes(fold(n))) && !d.names.some(n => fold(x.d.text).includes(fold(n)))).map(x => x.d.title)).slice(0, 2);
}
// Frage zu einem Begriff: { t: Titel, s: Gebiet, f: Definition, x: [falsch, falsch] }
function question(area, not = [], title = '') {
  const all = usable().filter(x => !area || x.d.s === area), fresh = all.filter(x => !not.includes(x.d.title)), list = fresh.length ? fresh : all;
  const { d, f } = (title && usable().find(x => x.d.title === title)) || list[Math.floor(Math.random() * list.length)];
  return { t: d.title, s: d.s, f, x: others(d) };
}
const byTitle = t => open().find(d => d.title === t);
let test = null, seen = []; // laufende Abfrage im Chat
function nextTest(area) {
  const q = question(area, seen.slice(-30)); seen.push(q.t); test = { ...q, area, opts: mixed([q.t, ...q.x]), n: (test?.n || 0) + 1, right: test?.right || 0 };
  return { html: `<div class="hit" style="background:var(--${COLOR[q.s]})"><b>Welcher Begriff passt?</b><p>${q.f}</p></div>` + chips(test.opts, 'opts') + chips(['Genug für heute'], 'end') };
}
function checkTest(q) {
  const f = fold(q).trim();
  if (test.done && /^(naechste frage|weiter|ja|noch eine)/.test(f)) return nextTest(test.area);
  if (/^(genug|stop|fertig|aufhoeren|nein danke)/.test(f)) { const { n, right, done } = test, all = n - !done; test = null; return { html: `<p>${all ? `${right} von ${all} richtig. ${right === all ? 'Stark!' : 'Jede Lücke, die du jetzt findest, fehlt dir in der Prüfung nicht mehr.'}` : 'Alles klar, bis zum nächsten Mal.'}</p>` }; }
  if (test.done) return null;
  const d = byTitle(test.t), pick = test.opts.find(o => fold(o) === f) || (d.names.some(n => fold(n) === f) && test.t);
  if (!pick) return null;
  test.done = true; last = d; const ok = pick === test.t; if (ok) test.right++;
  return { ok, html: `<p>${ok ? '<b>Genau.</b>' : `<b>Noch nicht.</b> Gesucht war: ${esc(test.t)}`}</p>` + block(d) + chips(['Nächste Frage'], 'opts') + chips(['Genug für heute'], 'end') };
}

// ---- Gespräch und Lernhilfe ----
const LEARN = {
  mathe: ['Lös Aufgaben, statt Lösungen zu lesen. Deck die Lösung zu und rechne am nächsten Tag nochmals.', 'Schreib bei jedem Fehler auf, in welcher Zeile er passiert ist.', 'Misch verschiedene Aufgabentypen, damit du lernst, welche Methode passt.'],
  chemie: ['Karteikarten in beide Richtungen: vom Namen zur Formel und zurück.', 'Zu jeder Reaktion die Gleichung aufschreiben und ausgleichen.', 'Rechnungen immer über das Mol führen und Einheiten mitschreiben.'],
  biologie: ['Heft zu, Zelle oder Herz aus dem Kopf zeichnen und beschriften, dann vergleichen.', 'Abläufe in eigenen Worten erklären, zum Beispiel jemandem zu Hause.', 'Fachwörter kurz und oft abfragen, lieber fünfmal 10 Minuten als einmal 50.'],
  physik: ['Fester Ablauf: gegeben, gesucht, Formel, umstellen, einsetzen, Antwort.', 'Zu jeder Formel sagen können, was jeder Buchstabe bedeutet und welche Einheit er hat.', 'Schau, ob das Ergebnis im Alltag überhaupt möglich ist.'],
  '': ['Dich selber abfragen bringt mehr als nochmals lesen.', 'Kleine Portionen an mehreren Tagen, dazwischen schlafen.', 'Erklär den Stoff laut. Wo du stockst, liegt die Lücke.']
};
const TOPICS = { mathe: ['Funktion', 'Quadratische Gleichung', 'Satz des Pythagoras', 'Prozentrechnung'], chemie: ['Atom', 'Mol', 'Säure', 'Redoxreaktion'], biologie: ['Zelle', 'DNA', 'Enzym', 'Fotosynthese'], physik: ['Kraft', 'Energie', 'Elektrischer Strom', 'Beschleunigung'], erde: ['Plattentektonik', 'Treibhauseffekt', 'Mond', 'Stern'] };
const testLabel = a => a ? `Teste mich in ${AREA[a]}` : 'Teste mich';
const steps = list => `<ol>${list.map(x => `<li>${x}</li>`).join('')}</ol>`;
const JOKES = ['Zwei Magnete treffen sich. Sagt der eine: «Was soll ich heute bloss anziehen?»', 'Warum kann man Atomen nicht trauen? Weil sie alles ausmachen.', 'Treffen sich zwei Geraden. Sagt die eine: «Beim nächsten Mal gibst du einen aus.»', 'Was macht ein Mathebuch traurig? Seine vielen Probleme.', 'Helium kommt in eine Bar. Der Wirt sagt: «Edelgase bedienen wir nicht.» Helium reagiert nicht.'];
let joke = Math.floor(Math.random() * JOKES.length);
const WEAR = 'farben?|outfits?|kleid(?:er|ung)?|hosen?|rock|roecke|jacken?|shirts?|bluse|pulli|schuhe?|sneakers?|guertel|schmuck|tasche|jeans', MODE = new RegExp(`\\b(${WEAR})\\b.{0,40}\\b(pass|kombinier|trage?|style)|\\b(kombinier|trage?|style|passt|passen)\\w*\\b.{0,40}\\b(${WEAR})\\b`);
// Passende Style-Tipps: die mit den meisten Wörtern der Frage, sonst ein zufälliger
function modeTips(f) {
  index ||= build();
  const keys = bag(f).filter(k => !/^(pass|kombini|trag|style|zusamm)/.test(k)), all = index.filter(d => d.s === 'style').map(d => ({ d, n: keys.filter(k => d.f.some(([, b]) => b.some(w => same(k, w)))).length + (d.f[2][1].includes('styling') ? .5 : 0) })).sort((a, b) => b.n - a.n);
  return all.slice(0, 2).map(x => x.d);
}
function talk(f, level) {
  const area = areaOf(f), topic = lookup(f.replace(/\b(mathe\w*|chemie|bio\w*|physik)\b/g, '')).length > 0, short = f.split(/\s+/).length;
  if (/^(hallo|hoi|hi|hey|salut|sali|ciao|gruezi|guten (tag|morgen|abend))\b/.test(f) && short < 4) return '<p>Hoi! Womit fangen wir an?</p>' + chips(['Teste mich', 'Wie lerne ich am besten?', 'Was kannst du?']);
  if (/^wie geht( e)?s|^wie gehts/.test(f)) return '<p>Als Programm geht es mir immer gleich. Wie geht es dir? Wenn dich etwas stresst, habe ich Tipps dagegen.</p>' + chips(['Ich bin nervös vor der Prüfung', 'Mir ist langweilig']);
  if (/^(tschuess|bye|ciao|bis (bald|morgen|spaeter)|gute nacht|ade)\b/.test(f)) return '<p>Bis bald! Kurz wiederholen, dann eine Pause: So bleibt es hängen.</p>';
  if (/\bwitz/.test(f)) return `<p>${JOKES[joke++ % JOKES.length]}</p>` + chips(['Noch ein Witz', 'Teste mich']);
  if (/^(du bist|bist du) (dumm|doof|bloed|schlecht)|^(dumm|falsch|stimmt nicht|das stimmt nicht)/.test(f)) return '<p>Ich finde nur, was in meinem Nachschlagewerk oder bei Wikipedia steht, und liege manchmal daneben. Versuch es mit einem einzelnen Fachwort, und vergleich im Zweifel mit deinem Schulbuch.</p>';
  if (/langweilig/.test(f)) return '<p>Dann mach etwas für den Kopf, das keine Schule ist:</p><p class="src"><a href="#sudoku">Sudoku spielen</a> <a href="#style">Outfit-Ideen ansehen</a></p>' + chips(['Teste mich', 'Erzähl einen Witz', 'Warum ist der Himmel blau?']);
  if (/(streit|gestritten|zoff|beste freundin|liebeskummer|einsam|allein|traurig|heule|weine)/.test(f) && /\b(ich|mir|mich|mein|meine|meiner|meinen|wir)\b/.test(f)) return `<p>Das tut weh, und es ist normal, dass es dich beschäftigt.</p>${steps(['Atme zuerst ein paarmal lang aus. Im ersten Ärger schreibt man oft, was man später bereut.', 'Sag, wie es dir geht, statt was die andere Person falsch macht: «Ich war verletzt, als …»', 'Erzähl jemandem davon, dem du vertraust.'])}<p>Wenn du mit jemandem ausserhalb reden möchtest: Pro Juventute ist rund um die Uhr da, gratis und vertraulich, Telefon oder Chat <a href="tel:147">147</a>.</p>`;
  if (/(kann|konnte) .{0,12}nicht (ein)?schlafen|schlafe schlecht/.test(f)) return `<p>Das kennen viele, besonders vor Prüfungen. Eine schlechte Nacht macht noch keine schlechte Prüfung.</p>${steps(['Handy weg, Licht aus, Zimmer kühl.', '4 Sekunden ein, 6 Sekunden aus, zehnmal. Den Atemkreis findest du unter <a href="#mental">Mental</a>.', 'Kreisen Gedanken? Schreib sie auf ein Blatt, morgen ist auch noch Zeit.'])}<p>Schläfst du über Wochen schlecht, sprich mit deinen Eltern oder einer Ärztin darüber.</p>`;
  if (/(morgen|uebermorgen|heute|bald|naechste woche).{0,30}(pruefung|test|klausur|pruefig)|(pruefung|test|klausur).{0,30}(morgen|uebermorgen|heute|bald|naechste woche)/.test(f)) return `<p>${/uebermorgen|naechste|bald/.test(f) ? 'Gut, dass du jetzt daran denkst.' : 'So holst du jetzt noch am meisten heraus:'}</p>${steps(/uebermorgen|naechste|bald/.test(f) ? ['Trag die Prüfung unter <a href="#pruefungen">Prüfung</a> ein, dann siehst du jeden Tag den nächsten Schritt.', 'Heute: Themen auflisten und das schwächste zuerst üben.', 'Danach jeden Tag kurz abfragen.'] : ['Heft zu und alles Wichtige aus dem Kopf aufschreiben. Dann nur die Lücken anschauen.', 'Zwei bis drei typische Aufgaben ohne Unterlagen lösen.', 'Nichts Neues mehr anfangen, Tasche packen, genug schlafen.'])}` + chips([testLabel(area), 'Ich bin nervös vor der Prüfung']);
  if (/(haesslich|nicht (schoen|huebsch|gut genug)|zu (dick|fett)|unsicher|niemand mag mich|schaeme mich|minderwertig|hasse mein)/.test(f) && /\b(ich|mich|mein|meine|meinen)\b/.test(f)) return `<p>Solche Gedanken sind hart, und sehr viele kennen sie. Ein Gedanke über dich ist aber keine Tatsache.</p>${steps(['Würdest du das zu einer Freundin sagen? Sag dir, was du ihr sagen würdest.', 'Bilder im Netz sind ausgewählt, beleuchtet und oft bearbeitet. Dein Spiegel vergleicht sich mit einer Auswahl.', 'Schreib drei Dinge auf, die andere an dir mögen und die nichts mit Aussehen oder Noten zu tun haben.'])}<p>Belastet es dich öfter, sprich mit jemandem, dem du vertraust, oder mit Pro Juventute, gratis und vertraulich: <a href="tel:147">147</a>. Übungen findest du unter <a href="#mental">Mental</a>.</p>`;
  if (/\b(ich|vielleicht).{0,20}schwanger|(periode|tage|mens).{0,20}(kommt nicht|kommen nicht|ausgeblieben|ueberfaellig|zu spaet)/.test(f)) return '<p>Du musst damit nicht allein bleiben. Hier kannst du fragen, bei lilli.ch gratis und anonym:</p><p class="src"><a target="_blank" rel="noopener" href="https://www.sexuelle-gesundheit.ch">Fachstellen für sexuelle Gesundheit</a> <a target="_blank" rel="noopener" href="https://www.lilli.ch">lilli.ch, Fragen von Jugendlichen</a></p><p>Rund um die Uhr reden kannst du mit Pro Juventute: <a href="tel:147">147</a>.</p>';
  if (/abnehmen|\bdiaet|kalorien zaehl|weniger essen|gewicht verlieren/.test(f)) return '<p>Dein Körper wächst noch und braucht dafür genug Energie. Diäten können in deinem Alter schaden, und Tipps dazu gebe ich nicht.</p><p>Machst du dir Sorgen um dein Gewicht, frag deine Ärztin oder deinen Arzt. Drehen sich die Gedanken oft ums Essen, sprich mit jemandem, dem du vertraust, oder rund um die Uhr mit Pro Juventute: <a href="tel:147">147</a>.</p>';
  if (/\b(ich|mir|mein|meine)\b.{0,25}(schmerz|\bweh\b|uebel|schwindlig|fieber)|kopfweh|bauchweh/.test(f)) return '<p>Dabei kann ich dir nicht helfen, ich bin nur ein Lernbot. Sag es deinen Eltern oder einer anderen erwachsenen Person, und frag bei starken oder anhaltenden Beschwerden eine Ärztin oder einen Arzt. Im Notfall gilt die <a href="tel:144">144</a>.</p>';
  if (/konzentrier|konzentration/.test(f) && /\b(ich|mich|mir|besser|lernen)\b/.test(f)) return `<p>Konzentration ist vor allem eine Frage der Umgebung:</p>${steps(['Handy in ein anderes Zimmer, nicht nur umdrehen.', '25 Minuten an einer Sache, dann 5 Minuten bewegen.', 'Vorher aufschreiben, was genau fertig werden soll.', 'Trinken, lüften, und bei Müdigkeit lieber schlafen.'])}` + chips(['Teste mich', 'Ich schiebe alles auf']);
  if (MODE.test(f)) { const t = modeTips(f); return t.map(x => `<div class="hit" style="background:var(--styling)"><b>${x.title}</b><p>${x.text}</p></div>`).join('') + '<p class="src"><a href="#style">Mehr dazu unter Style</a></p>'; }
  if (/was .{0,30}(anziehen|soll ich tragen)|outfit fuer (heute|morgen)/.test(f)) { const l = TIPS.style.filter(t => t[0] === 'Styling'), t = l[Math.floor(Math.random() * l.length)]; return `<div class="hit" style="background:var(--styling)"><b>${t[1]}</b><p>${t[2]}</p></div><p class="src"><a href="#style">Mehr Outfit-Ideen</a></p>`; }
  if (/hausaufgabe|\bufzgi|\bhuusi/.test(f)) return `<p>Gern, ich mache sie aber nicht für dich. Das kann ich:</p>${steps(['Fachwörter erklären: Schreib das Wort, das du nicht verstehst.', 'Einheiten umrechnen, Prozente, Terme und Gleichungen mit Rechenweg.', 'Molare Massen berechnen, zum Beispiel von CaCO3.', 'Dich abfragen.'])}` + chips(['72 km/h in m/s', '3x − 7 = 11', testLabel(area)]);
  if (/(verstehe|kapiere|checke|verstoh|begreife).{0,30}(nicht|nichts|null|gar nicht)|\b(bin|zu) (schlecht|dumm|bloed) (in|fuer)|hasse (mathe|chemie|bio|physik)/.test(f) && !topic && (area || /(verstehe|kapiere|checke) (es |das |gar |einfach )*(nicht|nichts)/.test(f))) return area || !last ? `<p>Das geht vielen so, und meistens fehlt nur ein Baustein. So findest du ihn:</p>${steps(['Such die erste Stelle, an der du aussteigst. Davor liegt die Lücke.', 'Schreib mir das Wort oder den Aufgabentyp, zum Beispiel «Steigung» oder «Mol».', LEARN[area]?.[0] || LEARN[''][2], 'Bleibt es unklar, frag die Lehrperson genau diese Stelle.'])}` + chips([...(TOPICS[area] || ['Teste mich']), ...(area ? [testLabel(area)] : [])]) : simpler(level);
  if (/wie (lerne|lern|uebe|repetiere)|lerntipp|lernmethode|besser lernen|richtig lernen|wie .{0,20}\blernen\b/.test(f)) return `<p>${area && LEARN[area] ? `So lernst du ${AREA[area]} am besten:` : 'Das hilft in jedem Fach:'}</p>${steps(LEARN[area] || LEARN[''])}` + chips([testLabel(area), ...(area ? [] : ['Wie lerne ich Mathe?', 'Wie lerne ich Bio?'])]);
  if (last && /einfacher|leichter erklaer|(nochmal|noch einmal|nochmals)|kuerzer|zusammenfass|(verstehe|kapiere|checke) (es|das|ich|gar)|beispiel/.test(f) && !lookup(f).length) return simpler(level);
  return '';
}
// Kurzfassung des letzten Begriffs, dazu eine Quizfrage aus den Tipps als Beispiel
function simpler(level) {
  const d = last, tip = ownTips(bag(d.title), level).find(t => t.s === d.s && t.title !== 'Wusstest du?' && t.quiz);
  return `<p>Nochmals ganz kurz: <b>${esc(d.title)}</b></p><p>${d.text.split(/[.!?] (?=[A-ZÄÖÜ])/)[0].replace(/[.!?]?$/, '.')}</p>${d.note ? `<p><b>Merke:</b> ${d.note}</p>` : ''}${tip ? `<p><b>Beispiel:</b> ${tip.quiz[0]} ${tip.quiz[1]}. ${tip.quiz[4]}</p>` : ''}` + chips(related([d]).map(x => x.title));
}

// Sofortige Antwort ohne Netz: { html, online: Funktion für die Ergänzung oder null }
function quick(q, level) {
  q = q.replace(/\bleite(?:t|n|st)?\b(.*)\bab\b/i, 'ableiten $1');
  const f = fold(q);
  if (HELP.test(f)) return { html: HELPTEXT };
  if (HARM.test(f)) return { html: '<p>Dabei helfe ich nicht, das ist gefährlich. Bei Vergiftungen hilft Tox Info Suisse rund um die Uhr: <a href="tel:145">145</a>.</p>' };
  if (test) { const a = checkTest(q); if (a) return a; test = null; }
  if (/^(teste|quiz|frag|pruef)\w* (mich|mi)\b|^(quiz|abfragen)$|^mach (ein|mit mir ein) quiz/.test(f)) return nextTest(areaOf(f));
  if (/^(danke|merci|super|cool|ok|okay)\b/.test(f) && f.split(' ').length < 5) return { html: '<p>Gern! Was möchtest du als Nächstes wissen?</p>' + chips(last ? ['Teste mich in ' + AREA[last.s]] : ['Teste mich']) };
  const sum = window.Rechner?.solve(q);
  if (sum) return { html: block({ ...sum, title: esc(sum.title), s: 'mathe' }) };
  if (/was (kannst|weisst) du|wer bist du/.test(f)) return { html: `<p>Ich kenne ${open().length} Begriffe aus Biologie, Chemie, Physik, Erde und Weltall und Mathematik, auch alle 118 Elemente. Ich vergleiche Begriffe, frage dich ab, rechne Einheiten, Prozente, Gleichungen und molare Massen mit Rechenweg und suche bei Wikipedia. Ich bin keine künstliche Intelligenz.</p>` + chips(['Teste mich', '25 °C in Kelvin', '3x − 7 = 11', 'Unterschied Bakterien und Viren']) };
  const chat = talk(f, level);
  if (chat) return { html: chat };
  // Persönliche Sätze ohne Fachwort: nicht ins Netz schicken und keinen Fachtipp erzwingen
  const mood = /\bich (bin|fuehle|fuehl|habe|hab|will|mag|werde)\b|^(mir|mich) /.test(f) && !/^(was|wie|warum|wieso|wer|wo)\b/.test(f);
  const mass = molar(q);
  let list = pickTerms(q);
  if (!terms(q).length || (/^(mehr|genauer|noch mehr|weiter|ausfuehrlich)/.test(f) && !list.length)) {
    if (!last) return { html: '<p>Schreib mir ein Stichwort oder eine ganze Frage, zum Beispiel «Was ist eine Säure?».</p>' };
    return { html: `<p>Mehr zu ${esc(last.title)}:</p>` + chips(related([last]).map(d => d.title)), online: () => online(last.title, [], { src: last.src }) };
  }
  // «Element 79», «Ordnungszahl 26»
  const no = /\b(?:element|ordnungszahl|protonen)\D{0,12}(\d{1,3})$|(\d{1,3}) protonen/.exec(f.replace(/[?!. ]+$/, ''));
  if (no && !mass) { const d = open().filter(d => d.el)[(no[1] || no[2]) - 1]; if (d) list = [{ d, cover: 1 }]; }
  // Elementsymbol allein: «Fe», «Was ist Na?»
  if (!list.length && !mass) { const w = q.trim().split(/[^\p{L}]+/u).filter(Boolean), d = open().find(d => d.el && w.some((x, n) => x === d.sym && (w.length === 1 || n > 0) && !STOP.has(x.toLowerCase()))); if (d) list = [{ d, cover: 1 }]; }
  const keys = [...new Set(words(q).filter(useful).flatMap(expand).map(stem))], own = ownTips(keys, level).filter(d => !mood || d.s === 'mental' || d.s === 'style'), top = own[0];
  if (mood && !top && !list.length && !mass) return { html: '<p>Das verstehe ich nicht genau. Geht es um dich, findest du Übungen unter <a href="#mental">Mental</a>. Reden kannst du mit jemandem, dem du vertraust, oder rund um die Uhr mit Pro Juventute: <a href="tel:147">147</a>.</p><p>Geht es um die Schule, schreib mir ein Fachwort.</p>' };
  const feel = top && (top.s === 'mental' || top.s === 'style') && !(list.length && list[0].cover >= .5) && !mass;
  // Treffer nur an einem Nebenwort: ein passender Tipp ist dann besser
  if (list.length && list[0].cover < .5 && top) list = [];
  if (feel) list = [];
  if (!list.length && !mass && !feel && (!top || terms(q).length === 1)) {
    const t = typo(q);
    if (t) { last = t.d; return { html: `<p>Meinst du <b>${esc(t.name)}</b>?</p>` + block(t.d) + chips(related([t.d]).map(d => d.title)), online: () => online(t.d.title, [], { src: t.d.src }) }; }
  }
  const found = list.map(h => h.d);
  if (found.length) last = found[0];
  const asked = /molar|molmasse|g\/mol/.test(f); // nur nach der Masse gefragt: Rechnung zuerst
  let html = asked ? mass : '';
  if (found.length) html += (list[0].cover < .5 ? '<p>Vielleicht hilft dir das:</p>' : '') + found.map(block).join('');
  if (!asked) html += mass;
  // Neben einem sicheren Begriff nur ein Tipp aus demselben Fach, der wirklich davon handelt
  const tips = own.filter(d => !found.length || (d.title !== 'Wusstest du?' && d.s === found[0].s && d.p > .8)).slice(0, found.length ? 1 : 2);
  if (tips.length && found.length < 2 && !mass) html += `<p>${found.length ? 'Aus deinen Tipps:' : 'Dazu habe ich etwas in deinen Tipps:'}</p>` + tips.map(d => `<div class="hit" style="background:var(--${d.s})"><b>${d.title}</b><p>${d.text}</p>${d.ex ? `<p><b>Übung:</b> ${d.ex}</p>` : ''}</div>`).join('');
  // Persönliches (Mental, Style) geht nicht ins Netz, wenn ein eigener Tipp passt
  if (feel) return { html: html + `<p class="src">Nachschlagen: ${top.url ? link(top.url, top.src) : wikiLink(top.src, top.src.replace(/ \(.*\)$/, '') + ' (Wikipedia)')}</p>` };
  const plain = q.split(/[^\p{L}\p{N}]+/u).filter(w => useful(fold(w))).join(' ');
  if (found.length > 1) return { html: html + `<p class="src">Nachschlagen: ${found.map(d => wikiLink(d.src, d.src.replace(/ \(.*\)$/, ''))).join(' ')}</p>` };
  if (mass) return { html: html + (found.length ? `<p class="src">Nachschlagen: ${wikiLink(found[0].src, found[0].src.replace(/ \(.*\)$/, '') + ' (Wikipedia)')}</p>` : '') };
  html += chips(related(found).map(d => d.title));
  const sure = found.length && list[0].cover >= .5;
  return { html, online: () => online(plain, keys, sure ? { src: found[0].src } : top && !top.url ? { src: top.src, search: true } : { search: true }) };
}

// Ergänzung von Wikipedia. opt.src = bekannter Artikel, opt.search = zusätzlich suchen
async function online(plain, keys, opt) {
  try {
    // Artikel direkt nachschlagen und zugleich suchen: Fällt eines aus, trägt das andere
    const title = opt.src || (keys.length === 1 ? plain[0].toUpperCase() + plain.slice(1) : '');
    const find = () => wiki('generator=search&gsrlimit=5&gsrsearch=' + encodeURIComponent(plain));
    const res = await Promise.allSettled([
      title ? wiki('titles=' + encodeURIComponent(title)) : [],
      opt.search ? find().catch(() => new Promise(ok => setTimeout(ok, 1500)).then(find)) : []
    ]);
    const [exact, hits] = res.map(x => x.value || []), fail = res.find(x => x.reason);
    if (fail && !exact.length && !hits.length) throw fail.reason;
    const list = [...exact, ...(keys.length > 1 ? rank(hits, keys) : hits)].filter((p, i, a) => a.findIndex(x => x.title === p.title) === i);
    const best = list.find(p => p.text), sure = best && (exact.includes(best) || keys.length === 1 || best.v > .5), more = list.filter(p => p !== best).slice(0, 3);
    let html = best ? `<p>${sure ? 'Online dazu:' : 'Ich bin nicht sicher, aber das könnte passen:'}</p><div class="hit web"><b>${esc(best.title)}</b><p>${esc(best.text)}</p><p>${wikiLink(best.title, 'Ganzen Artikel auf Wikipedia lesen')}</p></div>`
      : opt.src ? `<p class="src">Nachschlagen: ${wikiLink(opt.src, opt.src.replace(/ \(.*\)$/, '') + ' (Wikipedia)')}</p>` : '<p>Online habe ich dazu nichts gefunden. Versuch es mit einem einzelnen Stichwort.</p>';
    if (more.length) html += `<p class="src">Auch möglich: ${more.map(p => wikiLink(p.title)).join(' ')}</p>`;
    return html + web(plain);
  } catch {
    return `<p>${navigator.onLine === false ? 'Du bist gerade offline.' : 'Wikipedia antwortet mir gerade nicht.'} Hier geht es direkt weiter: ${wikiLink(opt.src || plain, 'auf Wikipedia suchen')}</p>` + web(plain);
  }
}
async function answer(q, level) { const a = quick(q, level); return a.html + (a.online ? await a.online() : ''); }

async function ask(q) {
  q = q.trim(); if (!q || busy) return;
  busy = true; $('frage').value = '';
  say('me', `<p>${esc(q)}</p>`);
  let a;
  try { a = quick(q, window.levelNow?.()); } catch { a = { html: '<p>Da ist etwas schiefgelaufen. Frag mich bitte nochmals.</p>' }; }
  if (a.ok) window.burst?.($('askbot').querySelector('button'));
  say('bot' + (a.online ? ' wait' : ''), a.html + (a.online ? '<p class="load">Ich suche online weiter …</p>' : ''));
  const show = () => { if (!$('v-fragen').hidden) $('chat').children[log.length - 2]?.scrollIntoView({ block: 'start' }); };
  show();
  if (a.online) { const more = await a.online(); log[log.length - 1] = { who: 'bot', html: a.html + more }; draw(); if (!a.html) show(); }
  busy = false;
}
$('askbot').onsubmit = e => { e.preventDefault(); $('frage').blur(); ask($('frage').value); };
$('asks').innerHTML = START.map(q => `<button type="button">${q}</button>`).join('');
$('asks').onclick = e => { const b = e.target.closest('button'); if (b) ask(b.textContent); };
log.push({ who: 'bot', html: `<p>Hoi! Ich kenne über ${Math.floor(Object.values(WISSEN).reduce((n, t) => n + t.trim().split('\n').length, 118) / 50) * 50} Begriffe aus Bio, Chemie, Physik, Erde und Weltall und Mathe. Frag mich etwas, lass mich rechnen oder schreib «Teste mich».</p>` });
draw();
document.addEventListener('click', e => { const b = e.target.closest('[data-ask]'); if (b) ask(b.dataset.ask); });
// Themenliste zum Stöbern, erst beim Aufklappen gefüllt
$('topics').innerHTML = Object.keys(AREA).map(s => `<details data-area="${s}"><summary>${AREA[s]}</summary><div class="chips"></div></details>`).join('');
$('topics').addEventListener('toggle', e => {
  const box = e.target.querySelector('.chips'); if (!e.target.open || box.innerHTML) return;
  box.outerHTML = chips(open().filter(d => d.s === e.target.dataset.area && !d.el).map(d => d.title).sort((a, b) => a.localeCompare(b, 'de')));
}, true);
window.Bot = { draw, ask, answer, quick, open, usable, question, byTitle, area: s => AREA[s], color: s => COLOR[s] };
}
