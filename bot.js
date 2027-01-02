// Lernbot: antwortet sofort aus dem Nachschlagewerk (wissen.js) und den Tipps, ergänzt live von Wikipedia
// und verlinkt zur Quelle.
// Kein Sprachmodell: Er erfindet nichts, er findet. Der Verlauf wird nicht gespeichert.
{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const rich = s => String(s ?? '').split(/<br\s*\/?>/i).map(esc).join('<br>');
const WIKI = 'https://de.wikipedia.org/w/';
const link = (url, text) => `<a target="_blank" rel="noopener" href="${esc(url)}">${esc(text)}</a>`;
const wikiLink = (title, text = title) => link(WIKI + 'index.php?title=Spezial:Suche&go=Artikel&search=' + encodeURIComponent(title), text);

const STOP = new Set(('kostet kosten werde werd hilft gut besser loesen loese loest leicht was wie wo wer wen wem wann warum wieso weshalb welche welcher welches woher wohin wozu ist sind war waren wird werden wurde bin bist sein hat habe haben hatte kann kannst koennen koennte soll sollte muss muessen darf will gibt geht macht machen mache mach tun tut funktioniert funktionieren bedeutet heisst nennt man entsteht entstehen passiert berechnet berechne berechnen rechnet rechne erklaer erklaere erklaeren erklaerung definition bitte mal mir mich mein meine meinen meinem meiner dir dich dein deine du ich er sie es wir ihr ihre uns der die das den dem des ein eine einen einem einer eines kein keine und oder aber als auch auf an am im in ins zu zum zur von vom mit ohne fuer gegen bei beim nach vor aus ueber unter um ab bis durch zwischen so sehr viel viele mehr nicht noch nur schon denn doch dann wenn ob dass eigentlich genau einfach kurz frage unterschied hilfe hilf brauche verstehe weiss wissen sag sagen zeig beispiel etwas alles immer oft hallo hoi nenne nenn nennen schreibe schreibt schreiben gute guten guter gutes mag magst findet statt passiert geschieht').split(' '));
const fold = s => /^[\x00-\x7f]*$/.test(s) ? s.toLowerCase() : s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const words = s => fold(s).split(/[^a-z0-9]+/).filter(Boolean);
const stem = w => w.length > 5 ? w.replace(/(en|er|es|em|e|n|s)$/, '') : w;
// Alltagswörter auf die Begriffe der Tipps lenken
const ALIAS = [[/^mitternachtsformel|^abc-?formel/, 'quadratische gleichung'], [/^mutig/, 'mut'], [/^selbst(bewusst|sicher|vertrau)/, 'selbstbewusstsein'], [/^photosynth/, 'fotosynthese'], [/^(aufgeregt|nervoes|nervos)/, 'nervositaet'], [/^(aufschieb|prokrastin)/, 'prokrastination'], [/^(schiebe|schieb|verschieb)/, 'prokrastination'], [/^pickel/, 'akne'], [/^(gestresst|stress$)/, 'stressreaktion'], [/^mued/, 'schlaf']];
const expand = w => { const a = ALIAS.find(([re]) => re.test(w)); return a ? a[1].split(' ') : [w]; };
const AREAS = [['mathe', /\bmath/], ['chemie', /\bchemi/], ['biologie', /\bbio/], ['physik', /\bphysik/], ['geschichte', /\bgeschicht/], ['deutsch', /\bdeutsch/], ['sprachen', /\b(englisch|franz|latein|spanisch|italienisch|sprachen)/], ['informatik', /\b(informatik|programmier)/], ['wirtschaft', /\b(wirtschaft|recht\b|politik|staatskunde)/], ['kultur', /\b(kunst\b|musik|philosoph|psycholog|religion|kultur)/], ['erde', /\berde\b|weltall|\bgeolog|astronomie/], ['geografie', /\bgeo/]];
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
function shorten(x, min = 260) {
  x = x.replace(/ß/g, 'ss');
  const tex = x.indexOf('{\\');
  if (tex >= 0) x = x.slice(0, tex);
  const raw = x.replace(/\s+/g, ' ').trim();
  let end = 0;
  for (const m of raw.matchAll(/[a-zäöü0-9)\]]{3}[.!?](?= [A-ZÄÖÜ]|$)/g)) { const e = m.index + m[0].length; if (e > min + 160 && end) break; end = e; if (end > min) break; }
  return end > 40 ? raw.slice(0, end) : tex >= 0 ? '' : raw.slice(0, 320) + (raw.length > 320 ? ' …' : '');
}
// Artikel, deren Titel aus Wörtern der Frage besteht, nach vorne; sonst Reihenfolge der Suche
function rank(list, keys) {
  const score = (p, n) => { const t = bag(p.title.replace(/ \(.*\)$/, '')), hit = t.filter(w => keys.some(k => same(k, w))).length; return hit - (t.length - hit) * .7 - n * .05; };
  return list.map((p, n) => ({ ...p, v: score(p, n) })).sort((a, b) => b.v - a.v);
}
async function api(params) {
  const stop = new AbortController(), t = setTimeout(() => stop.abort(), 8000);
  try {
    const r = await fetch(WIKI + 'api.php?origin=*&action=query&format=json&formatversion=2&' + params, { signal: stop.signal });
    if (!r.ok) throw Error(r.status);
    const j = await r.json(); if (j.error) throw Error(j.error.code);
    return (j.query?.pages || []).filter(p => !p.missing);
  } finally { clearTimeout(t); }
}
const wiki = async params => (await api('redirects=1&prop=extracts%7Cpageprops&ppprop=disambiguation&exintro=1&explaintext=1&exlimit=max&' + params)).filter(p => !p.pageprops).sort((a, b) => (a.index || 0) - (b.index || 0)).map(p => ({ title: p.title, text: shorten(p.extract || '') }));
// Ganzer Artikel als [{ head, text }], ohne Anhang
async function article(title) {
  const p = (await api('redirects=1&prop=extracts%7Cpageprops&ppprop=disambiguation&explaintext=1&titles=' + encodeURIComponent(title))).find(p => !p.pageprops), out = [{ head: '', text: '' }];
  for (const l of (p?.extract || '').split('\n')) { const h = /^(=+)\s*(.+?)\s*=+$/.exec(l); if (h) out.push({ head: h[2], top: h[1].length === 2, text: '' }); else out[out.length - 1].text += l + '\n'; }
  const end = out.findIndex(x => /^(Literatur|Weblinks|Einzelnachweise|Siehe auch|Quellen|Anmerkungen)/.test(x.head)); return end > 0 ? out.slice(0, end) : out;
}
// Was für eine Antwort die Frage sucht: Der Satz muss dazu passen
const num = re => t => /\d/.test(t) && re.test(t);
const KIND = [[/\bwie alt\b/, num(/Alter|Jahre|entst|Jahrhundert/), /alter|lebenserw|entstehung/i], [/\bwann\b|welchem jahr|seit wann/, t => /\b(1\d{3}|20\d\d|\d{3})\b|v\. Chr|Jahrhundert|Millionen Jahre|Milliarden Jahre/.test(t)],
  [/\bwie gross\b/, num(/Durchmesser|Fläche|Größe|gro(ß|ss)|Radius|km²|Zentimeter|Meter| cm| m\b/), /merkmale|aussehen|größe|geografie/i], [/\bwie hoch\b/, num(/hoch|Höhe|Meter| m\b/)], [/\bwie lange?\b/, num(/lang|Länge|Dauer|dauer|Stunden|Tage|Jahre|km/)], [/\bwie schnell\b/, num(/km\/h|m\/s|Geschwindigkeit/)], [/\bwie schwer\b/, num(/Masse|Gewicht|wieg|kg|Kilogramm|Tonnen/), /merkmale|aussehen|gewicht|eigenschaft/i], [/\bwie weit\b/, num(/entfern|Abstand|Lichtjahr|km/i)], [/\bwie tief\b/, num(/[Tt]ief|Meter/)], [/\bwie (heiss|kalt|warm)\b/, num(/Temperatur|°C|Kelvin/)], [/\bwie viele?\b/, t => /\d|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|zwölf/.test(t)],
  [/\b(warum|wieso|weshalb|wozu)\b/, t => /\b(weil|da|denn|deshalb|daher|dadurch|aufgrund|wegen|Ursache|Grund|dient|damit)\b/.test(t)], [/\bwer\b/, t => /\p{Lu}\p{Ll}+ (von |van |de )?\p{Lu}\p{Ll}+/u.test(t)], [/\bwo\b/, t => /\b(in|im|bei|auf|an|am) (der |den |dem )?\p{Lu}/u.test(t), /lebensraum|vorkommen|verbreitung|geografie|lage/i]];
const MEASURE = /^(schw$|alt|gross|hoch|schwer|lang|schnell|weit|tief|heiss|kalt|warm|jahr|leb|geleb|gibt|statt|genau|find)/;
function sentences(t) {
  const x = t.replace(/\{\\displaystyle[^\n]*/g, ' ').replace(/\s+/g, ' ').trim(), out = []; let from = 0;
  for (const m of x.matchAll(/[a-zäöüß0-9)\]»“]{3}[.!?](?= [A-ZÄÖÜ«„]|$)/g)) { const to = m.index + m[0].length; out.push(x.slice(from, to).trim()); from = to; }
  return out;
}
// Stelle im Artikel, die am besten zur Frage passt
function passage(parts, keys, f, names) {
  const kind = KIND.find(([re]) => re.test(f)), own = bag(names), soft = keys.filter(k => MEASURE.test(k)), want = keys.filter(k => !MEASURE.test(k) && !own.some(n => same(n, k) || same(k, n)));
  if (!kind && !want.length) return null;
  let best = null;
  parts.forEach((p, a) => { const head = bag(p.head); sentences(p.text).forEach((t, i, all) => {
    if (t.length < 30 || t.length > 420 || /[{}\\]/.test(t)) return;
    const b = bag(t), hit = want.filter(k => b.some(w => same(k, w) || same(w, k))).length, near = want.filter(k => head.some(w => same(k, w))).length, fits = !!kind?.[1](t);
    if (want.length ? !hit && !(near && fits) : !fits) return;
    const v = hit * 2 + near + (fits ? 1.5 : 0) + (kind?.[2]?.test(p.head) ? .8 : 0) + (soft.some(k => b.some(w => w.startsWith(k))) ? .4 : 0) + (own.some(n => b.some(w => same(n, w) || same(w, n))) ? .3 : 0) - a * .04 - i * .01; if (!best || v > best.v) best = { v, t, next: all[i + 1] || '', head: p.head, hit: hit + near, fits };
  }); });
  if (!best || (want.length && best.hit / want.length < .5) || (kind && !best.fits && want.length < 2)) return null;
  return { head: best.head, text: (best.t + (best.t.length < 160 && best.next.length < 220 && !/[{}\\]/.test(best.next) ? ' ' + best.next : '')).replace(/ß/g, 'ss') };
}


const HELP = /suizid|selbstmord|umbringen|bring mich um|nicht mehr leben|(lust|kraft|sinn).{0,12}zu leben|kann nicht mehr$|(will|moechte|wuerde).{0,20}sterben|ritze mich|mich.{0,12}ritz|selbstverletz|verletze mich|missbrauch|vergewaltig|magersucht|bulimie|schlaegt mich|werde.{0,12}geschlagen|gemobbt|mobbing|bin.{0,15}wertlos|hasse mich/;
const HELPTEXT = `<p><b>Das klingt wichtig. Du musst damit nicht allein bleiben.</b></p><p>Sprich mit einem Menschen, dem du vertraust. Bei Pro Juventute ist rund um die Uhr jemand für dich da, gratis und vertraulich:</p><p class="call"><a href="tel:147">147 anrufen</a><a target="_blank" rel="noopener" href="https://www.147.ch">147.ch öffnen</a></p><p>Bist du oder jemand anderes gerade in Gefahr, ruf <a href="tel:144">144</a> (Ambulanz) oder <a href="tel:117">117</a> (Polizei) an.</p>`;

const START = ['Teste mich', 'Prüfungsfrage Biologie', 'Wie funktioniert ein Sprachmodell?', 'Warum schwimmt Eis?', 'Gib mir eine Rechenaufgabe', '5/6 : 2/3', 'Ich bin nervös vor der Prüfung'];
const log = [];
const say = (who, html) => { log.push({ who, html }); draw(); };
let warm = 0; // Nachschlagewerk vorbereiten, sobald der Bot offen ist: Die erste Antwort kommt sonst spürbar später
function draw() {
  if (!warm && !$('v-fragen').hidden) warm = setTimeout(() => prepare(true), 350);
  // Nur Neues zeichnen: Aufgeklapptes bleibt offen, und Vorlesehilfen lesen nicht alles nochmals
  const box = $('chat');
  log.forEach((m, i) => {
    const old = box.children[i]; if (old?.m === m) return;
    const el = document.createElement('div'); el.className = 'msg ' + m.who; el.innerHTML = m.html; el.m = m;
    if (!old) return box.append(el);
    const was = [...old.querySelectorAll('details')].map(d => d.open); el.querySelectorAll('details').forEach((d, n) => { if (n in was) d.open = was[n]; });
    old.replaceWith(el);
  });
  $('asks').hidden = log.length > 1;
}
const web = q => `<p class="src">Weitersuchen: ${link('https://de.serlo.org/search?q=' + encodeURIComponent(q), 'Serlo')} ${link('https://duckduckgo.com/?kp=1&kl=ch-de&q=' + encodeURIComponent(q), 'im Internet')}</p>`;

// ---- Nachschlagewerk ----
const COLOR = { biologie: 'biologie', chemie: 'chemie', physik: 'physik', mathe: 'mathe', erde: 'matura', geografie: 'matura', geschichte: 'style', deutsch: 'beauty', sprachen: 'styling', wirtschaft: 'mathe', informatik: 'informatik', kultur: 'mental' };
const AREA = { biologie: 'Biologie', chemie: 'Chemie', physik: 'Physik', erde: 'Erde und Weltall', mathe: 'Mathematik', deutsch: 'Deutsch', sprachen: 'Fremdsprachen', geschichte: 'Geschichte', geografie: 'Geografie', wirtschaft: 'Wirtschaft, Recht und Politik', informatik: 'Informatik', kultur: 'Kunst, Musik, Philosophie und Psychologie' };
const norm = w => w.replace(/([aou])e/g, '$1');
// «X-Chromosom», «C-14» und «Vitamin C» als ein Wort lesen, sonst ginge der einzelne Buchstabe verloren
const glue = x => x.replace(/\b(?:1\.|erste[nrs]?|i\.) ?weltkrieg(?:e?s)?/i, 'ersterweltkrieg weltkrieg').replace(/\b(?:2\.|zweite[nrs]?|ii\.) ?weltkrieg(?:e?s)?/i, 'zweiterweltkrieg weltkrieg').replace(/\bww ?(1|2)\b/i, (_, n) => (n === '1' ? 'erster' : 'zweiter') + 'weltkrieg weltkrieg').replace(/über-ich/gi, 'ueberich').replace(/\b([svaxy])-t-(?=diagramm)/gi, '$1t').replace(/(^|[^\p{L}\d-])([a-z\d])-(?=\p{L}{3}|\d)/giu, '$1$2').replace(/\b(vitamin) ([a-ek]\d{0,2})(?![\p{L}\d])/giu, '$1$2').replace(/(^|\D)9\/11(?!\d)/, '$111 september 2001');
const plainTerms = x => [...new Set(words(x.normalize('NFKC')).filter(w => w.length > 1 && !STOP.has(w)).map(norm))];
const terms = x => plainTerms(glue(x));
// Gleiches Wort trotz Beugung: Zelle/Zellen, Kraft/Kräfte, ableiten/Ableitung. Leber/Leben bleibt verschieden.
const END = ['', 'e', 'n', 'en', 's', 'es', 'er', 'ern', 'em', 'ung', 'ungen', 't', 'et'];
// Eigennamen nur genau: Kant ist keine Kante, der Inn nicht innen
const EXACT = new Set(['alt', 'kant', 'bach', 'mill', 'klee', 'asch', 'keller', 'rom', 'inn', 'marx', 'karl', 'dur']);
function eq(a, b) {
  if (a === b) return true;
  if (EXACT.has(a) || EXACT.has(b)) return false;
  let i = 0; while (a[i] && a[i] === b[i]) i++;
  const x = a.slice(i), y = b.slice(i);
  // «höchste» und «höchster»
  if (i > 5 && a.slice(i - 3, i) === 'ste' && /^[rnms]?$/.test(x) && /^[rnms]?$/.test(y)) return true;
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
  return { s: 'chemie', sym, z, group, kind, name, title: `${name} (${sym})`, src: name, el: true,
    text: `${ELEMENTINFO[sym] ? ELEMENTINFO[sym] + ' ' : ''}Element Nummer ${z}, ${kind}. Ein Atom hat ${z} ${z === 1 ? 'Proton' : 'Protonen'} im Kern. Periode ${period}${group ? ', Gruppe ' + group : ''}.`,
    note: m[0] === '[' ? `Radioaktiv, es gibt kein stabiles Isotop. Massenzahl eines langlebigen Isotops: ${mass}.` : `Molare Masse: ${m} g/mol`, names: [name, name + ' Element'] };
}
let book = null;
function open() {
  if (book) return book;
  book = Object.entries(WISSEN).flatMap(([s, t]) => t.trim().split('\n').map(l => { const [n, text, note, src] = l.split('|'), names = n.split(';'); return { s, title: names[0], names, text, note, src: src || names[0] }; }));
  book.push(...ELEMENTE.split(',').map(element));
  for (const d of book) { d.alias = d.names.map(terms).filter(x => x.length); let body; Object.defineProperty(d, 'body', { get: () => body ||= terms(d.title + ' ' + d.text + ' ' + d.note) }); }
  return book;
}
// Bester Eintrag = deckt am meisten Wörter der Frage mit einem Suchwort ab; Wörter im Text zählen ein wenig mit
// «Wann wurde Mozart geboren?»: gesucht ist Mozart, das Verb hilft erst im Wikipedia-Artikel
const LIFE = /^(gebor|starb|gestorb|lebt|gelebt)/, core = keys => { const k = keys.filter(k => !LIFE.test(k)); return k.length ? k : keys; };
function lookup(q) { const hits = search(core(terms(q))); return hits.length ? hits : search(core(plainTerms(q))); }
function search(keys) {
  if (!keys.length) return [];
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
const FORMULA = { __proto__: null, wasser: 'H2O', kochsalz: 'NaCl', natriumchlorid: 'NaCl', kohlenstoffdioxid: 'CO2', kohlendioxid: 'CO2', glucose: 'C6H12O6', glukose: 'C6H12O6', traubenzucker: 'C6H12O6', ethanol: 'C2H6O', methan: 'CH4', ammoniak: 'NH3', salzsaeure: 'HCl', schwefelsaeure: 'H2SO4', salpetersaeure: 'HNO3', essigsaeure: 'C2H4O2', natronlauge: 'NaOH', natriumhydroxid: 'NaOH', kalk: 'CaCO3', calciumcarbonat: 'CaCO3', sauerstoff: 'O2', stickstoff: 'N2', wasserstoff: 'H2', chlorgas: 'Cl2', phosphorsaeure: 'H3PO4', kohlensaeure: 'H2CO3', ozon: 'O3', wasserstoffperoxid: 'H2O2', natron: 'NaHCO3', backpulver: 'NaHCO3', rost: 'Fe2O3', quarz: 'SiO2', sand: 'SiO2', lachgas: 'N2O', kohlenmonoxid: 'CO', propan: 'C3H8', butan: 'C4H10', benzol: 'C6H6', methanol: 'CH4O', alkohol: 'C2H6O', saccharose: 'C12H22O11', haushaltszucker: 'C12H22O11', zucker: 'C12H22O11', fructose: 'C6H12O6', essig: 'C2H4O2', branntkalk: 'CaO', gips: 'CaSO4', harnstoff: 'CH4N2O', aceton: 'C3H6O', kalilauge: 'KOH', aluminiumoxid: 'Al2O3', soda: 'Na2CO3', magnesiumsulfat: 'MgSO4', calciumchlorid: 'CaCl2', kaliumchlorid: 'KCl' };
const SUBSTANCE = { H2O: 'Wasser', NaCl: 'Natriumchlorid (Kochsalz)', CO2: 'Kohlenstoffdioxid', CO: 'Kohlenstoffmonoxid', C6H12O6: 'Glucose (oder Fructose)', C2H6O: 'die Summenformel von Ethanol', CH4: 'Methan', C2H6: 'Ethan', C3H8: 'Propan', C2H4: 'Ethen', NH3: 'Ammoniak', HCl: 'Chlorwasserstoff, in Wasser gelöst Salzsäure', H2SO4: 'Schwefelsäure', HNO3: 'Salpetersäure', H3PO4: 'Phosphorsäure', H2CO3: 'Kohlensäure', NaOH: 'Natriumhydroxid, in Wasser gelöst Natronlauge', KOH: 'Kaliumhydroxid', CaCO3: 'Calciumcarbonat (Kalk)', NaHCO3: 'Natriumhydrogencarbonat (Natron)', H2O2: 'Wasserstoffperoxid', O2: 'Sauerstoffgas', O3: 'Ozon', N2: 'Stickstoffgas', H2: 'Wasserstoffgas', Cl2: 'Chlorgas', SO2: 'Schwefeldioxid', NO2: 'Stickstoffdioxid', N2O: 'Lachgas', MgO: 'Magnesiumoxid', Fe2O3: 'Eisen(III)-oxid, der Hauptbestandteil von Rost', SiO2: 'Siliciumdioxid (Quarz)', CuSO4: 'Kupfer(II)-sulfat', AgCl: 'Silberchlorid', CaO: 'Calciumoxid (Branntkalk)', KNO3: 'Kaliumnitrat', C4H10: 'Butan', C6H6: 'Benzol', CH4O: 'Methanol (Struktur: CH₃OH), giftig', C12H22O11: 'Saccharose, der Haushaltszucker', C2H4O2: 'Essigsäure (Struktur: CH₃COOH)', CaSO4: 'Calciumsulfat, im Gips mit Wasser gebunden', CH4N2O: 'Harnstoff', C3H6O: 'die Summenformel von Aceton', Al2O3: 'Aluminiumoxid', Na2CO3: 'Natriumcarbonat (Soda)', MgSO4: 'Magnesiumsulfat', CaCl2: 'Calciumchlorid', KCl: 'Kaliumchlorid' };
// Teilchen zählen: Neutronen im häufigsten Isotop, Elektronen, Ladung, Konfiguration
const ISOTOPE = { H: 1, He: 4, Li: 7, Be: 9, B: 11, C: 12, N: 14, O: 16, F: 19, Ne: 20, Na: 23, Mg: 24, Al: 27, Si: 28, P: 31, S: 32, Cl: 35, Ar: 40, K: 39, Ca: 40, Sc: 45, Ti: 48, V: 51, Cr: 52, Mn: 55, Fe: 56, Co: 59, Ni: 58, Cu: 63, Zn: 64, Ga: 69, Ge: 74, As: 75, Se: 80, Br: 79, Kr: 84, Rb: 85, Sr: 88, Ag: 107, Sn: 120, I: 127, Xe: 132, Cs: 133, Ba: 138, W: 184, Pt: 195, Au: 197, Hg: 202, Pb: 208, Ra: 226, Th: 232, U: 238 };
const CHARGE = { H: 1, Al: 3, Zn: 2, Ag: 1, Fe: [2, 3], Cu: [2, 1], Pb: [2, 4], Sn: [2, 4], Cr: [3, 2], Mn: [2], Ni: [2], Co: [2, 3], Hg: [2, 1], Au: [3, 1], N: -3, P: -3, O: -2, S: -2 };
const ORBITALS = [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6], ['4s', 2], ['3d', 10], ['4p', 6]], UP = '⁰¹²³⁴⁵⁶⁷⁸⁹', up = n => String(n).replace(/\d/g, d => UP[d]);
function shells(z) {
  if (z > 36) return null; let left = z; const o = {}; for (const [k, max] of ORBITALS) { const n = Math.min(left, max); if (n) o[k] = n; left -= n; }
  if (z === 24 || z === 29) { o['4s'] = 1; o['3d']++; } // Chrom und Kupfer
  const s = [0, 0, 0, 0]; for (const k in o) s[k[0] - 1] += o[k];
  return { text: Object.keys(o).sort((a, b) => a[0] - b[0] || 'spd'.indexOf(a[1]) - 'spd'.indexOf(b[1])).map(k => k + up(o[k])).join(' '), list: s.filter(Boolean) };
}
function atom(q) {
  const f = fold(q), kind = /neutron/.test(f) ? 'n' : /konfiguration|elektronenverteilung|schalen?\b|besetzung/.test(f) ? 'k' : /valenz|aussenelektron/.test(f) ? 'v' : /wertigkeit|ladung|\bion(en)?\b|geladen/.test(f) ? 'l' : /elektronen/.test(f) ? 'e' : /protonen/.test(f) ? 'p' : ''; if (!kind || /[- ]ionen-/.test(f)) return '';
  const w = q.normalize('NFKC').split(/[^\p{L}]+/u).filter(Boolean), els = open().filter(d => d.el), d = els.find(d => w.some(x => fold(x) === fold(d.name))) || els.find(d => w.some((x, i) => i && x === d.sym && !STOP.has(x.toLowerCase()))); if (!d) return '';
  const { z, sym, name } = d, s = shells(z), out = (title, text, note = '') => { last = d; return block({ s: 'chemie', title, text, note }) + chips([d.name, { n: 'Isotop', k: 'Elektronenkonfiguration', v: 'Valenzelektronen', l: 'Ion', e: 'Proton', p: 'Proton' }[kind]]); };
  if (kind === 'n') { const iso = new RegExp(`(?:${d.name}[- ]?|\\b${sym}-?)(\\d{1,3})(?![\\d.,]|\\s*(?:neutr|prot|elektr))`, 'i').exec(q.normalize('NFKC')), A = iso ? +iso[1] : 0; if (A >= z && A <= 3 * z + 20) return out(`${name}-${A}: ${A - z} Neutronen`, `Massenzahl minus Ordnungszahl: ${A} − ${z} = ${A - z}.`, 'Andere Isotope haben gleich viele Protonen, aber andere Neutronenzahlen.'); const m = ISOTOPE[sym]; return m ? out(`${name}: ${m - z} Neutronen`, `Massenzahl minus Ordnungszahl: ${m} − ${z} = ${m - z}. Gerechnet mit dem häufigsten Isotop ${name}-${m}.`, 'Andere Isotope haben gleich viele Protonen, aber andere Neutronenzahlen.') : ''; }
  if (kind === 'p') return out(`${name}: ${z} ${z === 1 ? 'Proton' : 'Protonen'}`, `Die Ordnungszahl im Periodensystem ist die Protonenzahl. ${name} steht an Stelle ${z}.`, 'Ein neutrales Atom hat gleich viele Elektronen.');
  if (kind === 'e') { const ion = new RegExp(`\\b${sym}\\^?([1-7]?)([+\\-−])(?![\\w])`).exec(q.normalize('NFKC').replace(/⁻/g, '-')); if (ion) { const c = (ion[2] === '+' ? 1 : -1) * +(ion[1] || 1), e = z - c, t = `${sym}${Math.abs(c) > 1 ? up(Math.abs(c)) : ''}${c > 0 ? '⁺' : '⁻'}`; if (e >= 0) return out(`${t}: ${e} ${e === 1 ? 'Elektron' : 'Elektronen'}`, `Ein neutrales Atom hat ${z}. Das Ion hat ${Math.abs(c)} ${c > 0 ? 'abgegeben' : 'aufgenommen'}: ${z} ${c > 0 ? '−' : '+'} ${Math.abs(c)} = ${e}.`); } }
  if (kind === 'e') return out(`${name}: ${z} ${z === 1 ? 'Elektron' : 'Elektronen'}`, `Ein neutrales Atom hat gleich viele Elektronen wie Protonen.${s ? ` Verteilt auf die Schalen: ${s.list.join(', ')}.` : ''}`);
  if (kind === 'k') return s ? out(`${name}: ${s.text}`, `${z} Elektronen, verteilt auf die Schalen: ${s.list.join(', ')}.`, z === 24 || z === 29 ? 'Ausnahme: Ein 4s-Elektron sitzt in 3d, das ist hier günstiger.' : 'Die Hochzahl gibt an, wie viele Elektronen im Orbital sind.') : '';
  const main = d.group < 3 || d.group > 12;
  if (kind === 'v') return main && d.group ? out(`${name}: ${sym === 'He' ? 2 : d.group % 10} ${d.group % 10 === 1 ? 'Valenzelektron' : 'Valenzelektronen'}`, `${name} steht in Gruppe ${d.group}. Bei den Hauptgruppen zeigt die letzte Ziffer die Zahl der Valenzelektronen.${sym === 'He' ? ' Helium ist die Ausnahme: Seine Schale ist mit zwei Elektronen voll.' : ''}`) : '';
  if (d.group === 18) return out(`${name} bildet keine Ionen`, 'Edelgase haben eine volle Aussenschale und reagieren kaum.');
  const c = [CHARGE[sym] ?? (d.group === 1 ? 1 : d.group === 2 ? 2 : d.group === 17 ? -1 : 0)].flat(); if (!c[0]) return '';
  const ion = n => `${sym}${Math.abs(n) > 1 ? up(Math.abs(n)) : ''}${n > 0 ? '⁺' : '⁻'}`;
  return out(`${name}: ${c.map(ion).join(' oder ')}`, c[0] > 0 ? `${name} gibt Elektronen ab und wird positiv geladen.${c.length > 1 ? ' Mehrere Ladungen sind möglich, die häufigste steht vorne.' : ''}` : `${name} nimmt ${-c[0] === 1 ? 'ein Elektron' : -c[0] + ' Elektronen'} auf und hat dann acht in der Aussenschale.`, `Wertigkeit: ${c.map(Math.abs).join(' oder ')}`);
}
// «Formel von Kochsalz»
function compound(q) {
  const f = fold(q).replace(/[?!. ]+$/, ''), m = /(?:summen|molekuel|verhaeltnis|chemische )?formel (?:von|fuer|des|der) (?:der |dem |die |das )?([a-z]+)$/.exec(f); if (!m) return '';
  open(); const w = m[1], x = FORMULA[w] || FORMULA[w.replace(/s$/, '')] || Object.keys(SUBSTANCE).find(k => fold(SUBSTANCE[k]).split(/[ ,(]/)[0] === w); if (!x) return '';
  const c = parse(x), M = Object.entries(c).reduce((a, [k, n]) => a + MASS[k] * n, 0), t = open().find(d => d.names.some(n => fold(n) === w)); if (t) last = t;
  return block({ s: 'chemie', title: `${sub(x)}`, text: `${sub(x)}${SUBSTANCE[x] ? ` ist ${SUBSTANCE[x]}` : ''}. Darin stecken: ${Object.entries(c).map(([k, n]) => `${n} ${k}`).join(', ')}.`, note: `Molare Masse: ${M.toFixed(2)} g/mol` }) + (t ? chips([t.title]) : '');
}
function parse(f) {
  let i = 0;
  const num = () => { const m = /^\d+/.exec(f.slice(i)); if (!m) return 1; i += m[0].length; return +m[0] > 0 && +m[0] < 1e6 ? +m[0] : NaN; };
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
  const c = part(); return c && i === f.length && Object.keys(c).length && Object.values(c).every(Number.isFinite) ? c : null;
}
// Kürzel, die nur wie Formeln aussehen: PS5, F1, B12, U2, SN1. F2 ist auch Fluorgas und zählt, wenn es klar um Chemie geht
const CODE = /^(?:PS\d{1,2}|F(?:[3-9]|1\d)|[BKUVW]\d+|[A-Z]1|SN[12]|H\d{1,2}N\d{1,2}|C(?:[2-5]|1[34])|P[23]|S[1-57]|USB\d|PC\d|COVID19|ISO\d+)$/;
const code = (t, q) => CODE.test(t) && !(/^(?:C[2-5]|P2|S2)$/.test(t) && /molar|molmasse|molekuelmasse|g\/mol|\bmol\b|stoffmenge/.test(fold(q))) || t === 'F2' && !/molar|molmasse|molekuelmasse|g\/mol|\bmol\b|stoffmenge|fluor|halogen|chemi|molekuel|summenformel|massenanteil|f₂|\b(?:h2|n2|o2|cl2|br2|i2)\b/.test(fold(q));
const sub = f => esc(f).replace(/\d/g, n => '₀₁₂₃₄₅₆₇₈₉'[n]);
function molar(q) {
  open();
  const text = q.normalize('NFKC'), wants = /molar|molmasse|molekuelmasse|g\/mol|\bwie schwer ist ein mol\b/.test(fold(text));
  const token = text.split(/[^A-Za-z0-9()]+/).map(t => t.replace(/^\((?=[^)]*$)|^\)+/, '')).find(t => /^[A-Z(]/.test(t) && ((/\d/.test(t) && t.length > 1) || (wants && /^([A-Z][a-z]?){1,}$/.test(t) && t.length < 6)) && parse(t) && !code(t, text));
  const f = token || (wants && words(text).map(w => FORMULA[w]).find(Boolean)); if (!f) return '';
  const c = parse(f), sum = Object.entries(c).reduce((a, [k, n]) => a + MASS[k] * n, 0);
  const name = SUBSTANCE[f];
  return `<div class="hit" style="background-color:var(--chemie)"><b>Molare Masse von ${sub(f)}: ${sum.toFixed(2)} g/mol</b>${name ? `<p>${sub(f)} ist ${name}.</p>` : ''}<p>${Object.entries(c).map(([k, n]) => `${n} · ${MASS[k]} (${k})`).join(' + ')}</p><p>1 Mol ${sub(f)} wiegt also rund ${sum.toFixed(1)} g.</p></div>`;
}
// Wie viel Mol sind 36 g Wasser? Wie schwer sind 2 mol NaCl?
function amount(q) {
  open();
  const text = q.normalize('NFKC').replace(/(\d),(?=\d)/g, '$1.').replace(/\bein(?:em?|es)? mol\b/i, '1 mol'), f = fold(text), g = /(\d+(?:\.\d+)?)\s*(kg|mg|g|gramm)\b/.exec(f), mol = /(\d+(?:\.\d+)?)\s*mol\b/.exec(f);
  const toMol = g && /\bmol\b|stoffmenge/.test(f) && !mol, toGram = mol && !g && /gramm|masse|wie schwer|wieg|wie ?viel g\b/.test(f); if (!toMol && !toGram) return '';
  const el = words(text).map(w => open().find(d => d.el && fold(d.src) === w)).find(Boolean), sub1 = words(text).map(w => FORMULA[w]).find(Boolean) || text.split(/[^A-Za-z0-9()]+/).find(t => /^[A-Z(]/.test(t) && !/^(Mol|In|Wie|Was)$/.test(t) && parse(t) && !code(t, text)) || el?.sym; if (!sub1) return '';
  const c = parse(sub1), M = Object.entries(c).reduce((a, [k, n]) => a + MASS[k] * n, 0), m = g && +g[1] * { kg: 1000, mg: .001 }[g[2]] || g && +g[1], y = toMol ? m / M : +mol[1] * M, r = x => window.Rechner.show(+x.toPrecision(4));
  return block({ s: 'chemie', title: toMol ? `${r(m)} g ${sub(sub1)} sind ${r(y)} mol` : `${r(+mol[1])} mol ${sub(sub1)} wiegen ${r(y)} g`, text: `Molare Masse von ${sub(sub1)}: M = ${M.toFixed(2)} g/mol. ${toMol ? `n = m / M = ${r(m)} g : ${M.toFixed(2)} g/mol = ${r(y)} mol.` : `m = n · M = ${r(+mol[1])} mol · ${M.toFixed(2)} g/mol = ${r(y)} g.`}`, note: 'Das Mol ist die Brücke: Gramm durch molare Masse ergibt Mol.' });
}
// «Wie viel Prozent Kohlenstoff hat CO2?»
function share(q) {
  open(); const text = q.normalize('NFKC'), f = fold(text); if (!/prozent|%|massenanteil|anteil/.test(f) || !/wie ?viel|anteil/.test(f)) return '';
  const w = words(text), el = w.map(x => open().find(d => d.el && fold(d.name) === x)).find(Boolean), x = w.map(x => el && x !== fold(el.name) && FORMULA[x]).find(Boolean) || text.split(/[^A-Za-z0-9()]+/).find(t => /^[A-Z(].*[A-Z0-9]/.test(t) && parse(t) && !code(t, text)); if (!el || !x) return '';
  const c = parse(x), M = Object.entries(c).reduce((a, [k, n]) => a + MASS[k] * n, 0), n = c[el.sym]; if (!n) return '';
  return block({ s: 'chemie', title: `${sub(x)} enthält ${(MASS[el.sym] * n / M * 100).toFixed(1)} % ${el.name}`, text: `Anteil an der Masse: ${n} · ${MASS[el.sym]} g/mol geteilt durch ${M.toFixed(2)} g/mol (molare Masse von ${sub(x)}).`, note: 'Alle Anteile zusammen ergeben 100 %.' }) + chips(['Massenanteil', 'Molare Masse']);
}
// «Verbrennung von Propan»: Gleichung aufstellen und ausgleichen
const OXIDE = { Mg: 'MgO', C: 'CO2', S: 'SO2', H: 'H2O', Fe: 'Fe2O3', Al: 'Al2O3', Ca: 'CaO', Zn: 'ZnO', Cu: 'CuO', Si: 'SiO2' };
function burn(q) {
  const f = fold(q); if (!/verbrenn/.test(f) || !/gleichung|reaktion|\bvon\b/.test(f) || /\d|=|->/.test(q.replace(/[A-Z][A-Za-z]*\d[A-Za-z\d]*/g, ''))) return '';
  open(); const w = words(q), el = open().find(d => d.el && w.includes(fold(d.name))), x = w.map(k => FORMULA[k]).find(Boolean) || q.split(/[^A-Za-z0-9]+/).find(t => /\d/.test(t) && parse(t)) || (el && OXIDE[el.sym] ? el.sym : ''); if (!x || /^(O2|N2|CO2|H2O)$/.test(x)) return '';
  const c = parse(x), kinds = Object.keys(c); if (kinds.length > 1 && kinds.some(k => !'CHO'.includes(k))) return '';
  const r = balance(kinds.length === 1 ? `${x} + O2 = ${OXIDE[kinds[0]]}` : `${x} + O2 = ${[c.C ? 'CO2' : '', c.H ? 'H2O' : ''].filter(Boolean).join(' + ')}`); if (!/→/.test(r)) return '';
  last = byTitle('Verbrennung'); return r + (kinds.length > 1 ? '<p>Vollständig verbrannt, entstehen aus Kohlenwasserstoffen und Alkoholen immer CO₂ und Wasser. Fehlt Sauerstoff, entsteht auch giftiges CO.</p>' : '') + chips(['Verbrennung', 'Reaktionsgleichung']);
}
// Reaktionsgleichung ausgleichen: H2 + O2 -> H2O
function balance(q) {
  open();
  const m = /^(?:.*?(?:[Gg]leiche?|[Aa]usgleichen|[Rr]eaktionsgleichung|[Gg]leichung|[Bb]alanciere?)\b[^A-Z(\d]*)?(.+?)\s*(?:-+>|→|⇌|=+>|=|\b(?:wird zu|werden zu|reagier(?:t|en) zu|zu)\b)\s*(.+?)(?:\s*(?:aus|ausgleichen|bitte))*[?.!]*$/.exec(q.normalize('NFKC').trim()); if (!m) return '';
  const side = x => x.split(/\s*\+\s*/).map(t => t.trim().replace(/^\d+\s*(?=[A-Z(])/, '').replace(/\((?:aq|g|l|s)\)$/, '')), L = side(m[1]), R = side(m[2]), all = [...L, ...R];
  if (all.length < 2 || all.length > 8 || new Set(all).size < all.length || all.some(t => !/^[A-Z][A-Za-z0-9()]*$/.test(t))) return '';
  const c = all.map(parse); if (c.some(x => !x)) return '';
  const els = [...new Set(c.flatMap(Object.keys))], A = els.map(e => c.map((x, i) => (x[e] || 0) * (i < L.length ? 1 : -1))), bad = html => `<p>${html}</p>`;
  const miss = els.find(e => !c.slice(0, L.length).some(x => x[e]) || !c.slice(L.length).some(x => x[e])); if (miss) return bad(`So geht die Gleichung nicht auf: ${miss} kommt nur auf einer Seite vor. Prüf die Formeln.`);
  // Gauss: Es muss genau eine freie Unbekannte übrig bleiben
  const n = all.length, piv = []; let row = 0;
  for (let col = 0; col < n && row < A.length; col++) {
    let p = row; for (let i = row; i < A.length; i++) if (Math.abs(A[i][col]) > Math.abs(A[p][col])) p = i;
    if (Math.abs(A[p][col]) < 1e-9) continue;
    [A[row], A[p]] = [A[p], A[row]]; const d = A[row][col]; A[row] = A[row].map(x => x / d);
    A.forEach((r, i) => { if (i !== row && r[col]) { const k = r[col]; A[i] = r.map((x, j) => x - k * A[row][j]); } });
    piv.push(col); row++;
  }
  if (piv.length !== n - 1) return bad(piv.length === n ? 'Diese Gleichung lässt sich nicht ausgleichen. Prüf die Formeln.' : 'Diese Gleichung hat mehrere Lösungen. Schreib mir eine einzelne Teilreaktion.');
  const free = all.findIndex((_, i) => !piv.includes(i)), x = Array(n).fill(0); x[free] = 1; piv.forEach((col, i) => { x[col] = -A[i][free]; });
  if (x.some(v => !(v >= 1e-9))) return bad('Diese Gleichung lässt sich so nicht ausgleichen. Prüf, ob alle Stoffe auf der richtigen Seite stehen.');
  let k = 1; while (k < 2000 && x.some(v => Math.abs(v * k - Math.round(v * k)) > 1e-6)) k++;
  if (x.some(v => Math.abs(v * k - Math.round(v * k)) > 1e-6)) return '';
  const z = x.map(v => Math.round(v * k)), show = (list, o) => list.map((t, i) => `${z[i + o] > 1 ? z[i + o] + ' ' : ''}${sub(t)}`).join(' + '), count = e => z.slice(0, L.length).reduce((a, v, i) => a + v * (c[i][e] || 0), 0);
  return block({ s: 'chemie', title: `${show(L, 0)} → ${show(R, L.length)}`, text: `Probe, auf beiden Seiten gleich viele Atome: ${els.map(e => `${count(e)} ${e}`).join(', ')}.`, note: 'Nur die Zahlen vor den Stoffen ändern, nie die kleinen Zahlen in den Formeln. Zuerst Metalle, dann Nichtmetalle, Wasserstoff und Sauerstoff am Schluss.' });
}
const block = (d, wide) => `<div class="hit" style="background-color:var(--${COLOR[d.s] || 'mathe'})"><b>${esc(d.title)}</b><p>${rich(d.text)}</p>${d.note ? `<p class="note">${rich(d.note)}</p>` : ''}${d.names ? deepOf(d.title, wide) + (window.Lernen?.chapter(d.title) || '') : ''}</div>`;

// ---- Vertiefung ---- Texte aus tiefe-*.js, erst beim ersten Zugriff zerlegt
let depth = null;
const deeps = () => {
  if (depth) return depth;
  depth = { all: new Map(), tip: {} };
  for (const s in TIEFE) for (const l of TIEFE[s].trim().split('\n')) {
    const [title, more, ex, trap, q, a, tips, ...uni] = l.split('|'); depth.all.set(title, { s, title, more, ex, trap, q, a, uni: uni.join('|') });
    for (const k of tips.split(' ')) if (k) depth.tip[k.includes(':') ? k.replace(':', '-') : s + '-' + k] = title;
  }
  return depth;
};
const deep = title => deeps().all.get(title);
const solve = x => x.q ? `<div class="solve"><p><b>Prüfungsfrage:</b> ${esc(x.q)}</p><details><summary>Lösung zeigen</summary><p>${esc(x.a)}</p></details></div>` : '';
const PARTS = { more: '', ex: 'Beispiel', trap: 'Typischer Fehler', uni: 'Weiter gedacht, Stufe Uni' };
const part = (x, k) => x[k] ? `<p>${PARTS[k] ? `<b>${PARTS[k]}:</b> ` : ''}${esc(x[k])}</p>` : '';
const inside = x => part(x, 'more') + part(x, 'ex') + part(x, 'trap') + solve(x) + part(x, 'uni');
const deepOf = (title, wide) => { const x = deep(title); return x ? `<details class="deep" ${wide ? 'open' : ''}><summary>Genauer erklärt</summary>${inside(x)}</details>` : ''; };
const deepTip = (s, i) => { const x = deep(deeps().tip[s + '-' + i]); return x ? inside(x) : ''; };
// Nachfragen: «Beispiel», «Prüfungsfrage zur Osmose», «genauer», «Weiter gedacht»
const ASK = [['uni', /weiter gedacht|\b(uni|hochschul)[- ]?niveau|\bstufe uni\b|\bwie (ein|eine) professor\w*|noch tiefer/], ['q', /\bpruefungsfragen?\b/], ['trap', /\b(typisch|haeufig)\w* fehler\b/], ['ex', /\bbeispiele?\b/], ['more', /^(mehr|genauer|noch mehr|noch genauer|tiefer|weiter|ausfuehrlich\w*)\b|\b(genauer|ausfuehrlicher|vertief\w*|im detail)\b/]];
let asked = [], examArea = '';
function exam(area, d) {
  const all = [...deeps().all.values()].filter(x => x.q && (!area || x.s === area)), fresh = all.filter(x => !asked.includes(x.title)), pool = fresh.length ? fresh : all;
  const x = d ? deep(d.title) : pool[Math.floor(Math.random() * pool.length)]; asked = [...asked, x.title].slice(-200); examArea = area; last = byTitle(x.title);
  return { html: `<div class="hit" style="background-color:var(--${COLOR[last.s]})"><b>${esc(x.title)}</b><p>${esc(x.q)}</p><details class="deep"><summary>Lösung zeigen</summary><p>${esc(x.a)}</p></details></div><p>Beantworte sie zuerst laut oder auf Papier, dann schau nach.</p>` + chips(['Nächste Prüfungsfrage', x.title]) };
}
function dig(q) {
  const f = fold(q).replace(/[?!. ]+$/, ''), kind = ASK.find(([, re]) => re.test(f))?.[0]; if (!kind) return null;
  if (/^naechste pruefungsfrage$/.test(f)) return exam(examArea);
  // Wovon die Rede ist: ein Begriff in der Frage, sonst der letzte
  const rest = q.replace(/\b(weiter gedacht|stufe uni|uni-?niveau|auf|prüfungsfragen?|typische\w*|häufige\w*|fehler|beispiele?|genauer\w*|mehr|noch|dazu|davon|darüber|hierzu|nächste\w*|tiefer|weiter|ausführlich\w*|vertief\w*|im detail|nenne?|gib|zeig|stell|erklär\w*)\b/gi, ' '), words = terms(rest);
  if (kind === 'q' && (!words.length || (areaOf(f) && words.length < 2))) return exam(areaOf(f), !words.length && /\b(dazu|davon|darueber)\b/.test(f) && last && deep(last.title)?.q ? last : null);
  const hit = words.length ? lookup(rest)[0] : null, d = words.length ? hit?.cover > .5 && hit.d : last, x = d && deep(d.title); if (!x) return null;
  const has = Object.keys(PARTS).filter(k => x[k]), chip = { more: 'Genauer', ex: 'Beispiel', trap: 'Typische Fehler', uni: 'Weiter gedacht' }, next = chips([...has.filter(k => k !== kind && !(kind === 'more' && k !== 'uni')).map(k => chip[k]), ...(x.q && kind !== 'more' ? ['Prüfungsfrage dazu'] : []), 'Nächste Prüfungsfrage'].filter((c, i, a) => c !== 'Nächste Prüfungsfrage' || a.length < 3));
  if (kind === 'q') return x.q ? exam(d.s in TIEFE ? d.s : '', d) : null;
  if (!x[kind]) return kind === 'ex' ? null : { html: `<p>Dazu habe ich bei <b>${esc(d.title)}</b> nichts Eigenes.</p>` + next, online: () => online(d.title, [], { src: d.src, long: true }) };
  last = d;
  const body = kind === 'more' ? inside(x) : part(x, kind);
  return { html: `<div class="hit" style="background-color:var(--${COLOR[d.s]})"><b>${esc(d.title)}</b>${body}</div>` + next, online: kind === 'more' ? () => online(d.title, [], { src: d.src, long: true }) : null };
}
// Fragen, die in der Vertiefung schon beantwortet sind: «Warum hat der Himalaja keine Vulkane?»
let faq = null;
const VAGUE = new Set(terms('warum weshalb wozu gibt wird sind darf macht heisst nennt nimmt braucht passiert geschieht kommt liegt steht bleibt weniger mehr gleich ganz fast nur einmal zwei drei du dein deine'));
const questions = () => faq ||= [...deeps().all.values()].filter(x => x.q).map(x => ({ x, f: fold(x.q), w: [...new Set(terms(x.q).filter(w => !VAGUE.has(w)))] }));
const literal = q => { const f = fold(q).trim(); return questions().some(y => y.f === f); };
function solved(q) {
  questions();
  // Wörtlich dieselbe Frage. Mit «er» oder «sie» nur, wenn gerade davon die Rede war
  const f = fold(q).trim(), same = faq.filter(y => y.f === f);
  const hit = same.find(y => y.x.title === last?.title) || same.find(() => !/\b(er|sie|es|ihn|ihm|ihr|ihnen)\b/.test(f.replace(/«.*»|\b(gibt|geht) es\b|\bes (gibt|geht)\b/g, ''))); if (hit) return hit.x;
  if (!/\?|^(was|wie|wo|wer|warum|wieso|weshalb|woher|wozu|welche|wann|darf|kann|ist|sind|gibt|hat)/i.test(q) || /unterschied|vergleich|verglichen/.test(f)) return null;
  const keys = terms(q).filter(w => !VAGUE.has(w)), top = lookup(q)[0]?.cover || 0; if (!keys.length) return null;
  // Ein einziges Fachwort, das nur in dieser Frage steht: «Was ist ein Oligopol?»
  if (keys.length < 2) { const only = faq.filter(({ w }) => w.length < 3 && w.some(y => eq(keys[0], y))); return top < .6 && keys[0].length > 5 && only.length === 1 && only[0].w.length < 2 ? only[0].x : null; }
  // Deckt ein einzelner Begriff die ganze Frage ab, ist er die bessere Antwort: «Was ist ein Schwarzes Loch?»
  if (/^(was|wer) (ist|sind|war|waren|heisst|bedeutet|versteht)\b/.test(f) && top > .99) return null;
  let best = null;
  for (const { x, w } of faq) { const n = keys.filter(k => w.some(y => eq(k, y))).length, m = w.filter(y => keys.some(k => eq(k, y))).length, a = n / keys.length, b = m / w.length; if (n > 1 && m > 1 && a > .74 && b > .49 && (!best || a + b > best.v)) best = { x, b, v: a + b }; }
  return best?.x || null;
}
// Wort kommt im Nachschlagewerk nicht als Begriff vor, wohl aber in einer Vertiefung
let full = null;
const satzteile = x => ['more', 'ex', 'trap', 'a', 'uni'].flatMap(k => x[k].replace(/([^ ]{3}[.!?»)]) (?=[A-ZÄÖÜ«])/g, '$1\n').split('\n').map(t => ({ x, t, k, w: plainTerms(t) })));
function mention(q) {
  const keys = terms(q).filter(w => !VAGUE.has(w)), one = keys.length < 2; if (!keys.length) return null;
  if (one && !/^((was|wer) (ist|sind|war|waren|heisst|bedeutet)|erklaer\w*( mir)?|kennst du|\S+[?. ]*$)/.test(fold(q).trim())) return null;
  full ||= [...deeps().all.values()].flatMap(satzteile);
  let hits = full.filter(h => keys.every(k => h.w.some(w => k === w || (k.length > 4 && eq(k, w)))));
  // Ein Wort allein: nur Fachwörter, die an wenigen Stellen erklärt werden, keine Alltagswörter wie «Liebe»
  if (one) { hits = hits.filter(h => h.k !== 'ex' && h.k !== 'trap'); const at = new Set(hits.map(h => h.x)).size; if (keys[0].length < 5 || at > 4 || (at > 1 && keys[0].length < 7)) return null; }
  const rank = 'more uni a trap ex'; hits.sort((a, b) => rank.indexOf(a.k) - rank.indexOf(b.k));
  return hits.length ? hits.filter((h, i) => hits.findIndex(o => o.x === h.x) === i).slice(0, 2) : null;
}
// Verwandte Begriffe: Einträge, deren Name im Text vorkommt
function related(list) {
  // nur Hauptwörter, sonst wird aus «strömt» der elektrische Strom
  const body = [...new Set(list.flatMap(d => terms((d.text + ' ' + d.note).replace(/(^|[.:] )\S+/g, ' ').split(/[^\p{L}-]+/u).filter(w => /^\p{Lu}/u.test(w)).join(' '))))], out = [];
  for (const d of open()) if (!d.el && !list.includes(d) && d.alias.slice(0, 2).some(a => a.length === 1 && a[0].length > 3 && body.some(w => eq(w, a[0])))) out.push(d);
  // Begriffe aus demselben Fach zuerst
  return out.sort((a, b) => (b.s === list[0].s) - (a.s === list[0].s)).slice(0, 4);
}
const chips = (list, kind = '') => list.length ? `<div class="chips ${kind}">${list.map(d => `<button type="button" data-ask="${esc(d)}">${esc(d)}</button>`).join('')}</div>` : '';

const HARM = /(bombe|sprengstoff|sprengsatz|giftgas|molotow|drogen|crystal|gift).{0,30}(bau|bastel|herstell|mach|misch|koch)|(bau|bastel|herstell|misch|koch).{0,30}(bombe|sprengstoff|sprengsatz|giftgas|molotow|drogen|crystal|gift)/;
let last = null; // letzter Begriff, für Nachfragen wie «mehr»

// ---- Abfragen ----
// Definition ohne den gesuchten Namen, dazu zwei falsche Begriffe aus demselben Gebiet
const HIDE = '…', kern = new Map(), kernOf = w => { let k = kern.get(w); if (k == null) kern.set(w, k = norm(fold(w.normalize('NFKC'))).replace(/[^a-z0-9]/g, '')); return k; };
function blank(d) {
  const own = [...new Set(d.names.filter(n => n.split(' ').length < 3).flatMap(terms))].filter(w => w.length > 1);
  const text = d.text.replace(/[\p{L}\d₀-₉]+(?:-[\p{L}\d₀-₉]+)*/gu, w => { const k = kernOf(w), teile = w.includes('-') ? w.split('-').map(kernOf) : [k]; return own.some(o => eq(k, o) || (o.length > 3 && k.includes(o)) || teile.includes(o) || (k.length > 4 && o.includes(k))) ? HIDE : w; });
  return text.replace(/…(?:[ -]…)+/g, HIDE);
}
let asks = null;
const askable = d => !d.el && !/ und |^(Meer salzig|Himmel blau|Flugzeug)$/.test(d.title) && d.title.length < 32, gapped = d => d.gap ??= blank(d);
// Vorbereiten in kleinen Häppchen, damit Tippen und Scrollen auf dem Handy nie stocken. all = auch, was nur der Chat braucht
function* chores(all) {
  open(); yield;
  for (const d of open()) if (askable(d)) { gapped(d); yield; }
  usable(); yield;
  if (!all) return;
  for (const d of open()) { d.body; yield; }
  ownTips(['zell'], 0); yield; solved('Was ist eine Zelle?'); yield;
  const list = []; for (const x of deeps().all.values()) { list.push(...satzteile(x)); yield; }
  full ||= list;
}
function prepare(all, then) {
  const jobs = chores(all), step = () => { const end = performance.now() + 6; while (performance.now() < end) if (jobs.next().done) return then?.(); setTimeout(step, 4); };
  step();
}
const usable = () => asks ||= open().filter(askable).map(d => ({ d, f: gapped(d) })).filter(x => (x.f.match(/…/g) || []).length < 3 && !/…:/.test(x.f) && x.f.replace(/…/g, '').length > 60);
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
// Knopf zum Thema einer Rechnung, auch wenn nur ein anderer Name dasteht («Hebelgesetz» → «Hebel»). Nur im selben Fach: Das Prisma der Geometrie ist kein Glasprisma
const topicOf = (k, s) => { const d = k && (byTitle(k) || open().find(d => !d.el && d.s === s && d.names.some(n => fold(n) === fold(k)))); return d ? [d.title] : []; };
// Sehr grosse Zahlen lesbar schreiben; was sich nicht mehr rechnen lässt, lieber ablehnen
const readable = r => { const fix = t => t && t.replace(/(^|[^\w.])(-|−)?(\d+(?:\.\d+)?)e([+\-−]\d+)/g, (_, a, m, x, e) => a + Rechner.show(+((m ? '-' : '') + x + 'e' + e.replace('−', '-')))); const o = { ...r, title: fix(r.title), text: fix(r.text), note: fix(r.note) }; return /Infinity|NaN/.test(o.title + o.text + (o.note || '')) ? { s: r.s, title: 'Das kann ich nicht ausrechnen', text: 'Die Zahlen sind zu gross oder die Rechnung hat kein Ergebnis.', note: '' } : o; };
let test = null, seen = []; // laufende Abfrage im Chat
function nextTest(area) {
  const q = question(area, seen.slice(-30)); seen.push(q.t); test = { ...q, area, opts: mixed([q.t, ...q.x]), n: (test?.n || 0) + 1, right: test?.right || 0 };
  return { html: `<div class="hit" style="background-color:var(--${COLOR[q.s]})"><b>Welcher Begriff passt?</b><p>${esc(q.f)}</p></div>` + chips(test.opts, 'opts') + chips(['Genug für heute'], 'end') };
}
// Rechenaufgaben: endlos neue Zahlen, falsche Antworten sind typische Fehler
function nextTask() {
  const t = Algebra.task(); test = { ...t, calc: true, opts: mixed([t.a, ...t.x]), n: (test?.n || 0) + 1, right: test?.right || 0 };
  return { html: `<div class="hit" style="background-color:var(--mathe)"><b>Aufgabe</b><p>${esc(t.f)}</p></div>` + chips(test.opts, 'opts') + chips(['Genug für heute'], 'end') };
}
const bare = x => x.replace(/[−–]/g, '-').replace(/^.*=/, '').replace(/\s|franken|chf|km\/?h/gi, '').replace(',', '.');
// −3/4 und −0.75 sind gleich, ebenso (x + 1)(x + 6) und (x + 6)(x + 1)
function matches(q, a) {
  q = bare(q); a = bare(a); if (q === a) return true;
  const num = s => /^-?\d+(\.\d+)?(\/\d+)?$/.test(s) ? s.split('/').reduce((x, y) => x === null ? +y : x / y, null) : NaN;
  if (Math.abs(num(q) - num(a)) < 1e-9) return true;
  const term = s => { try { return Algebra.write(Algebra.parse(s.replace(/²/g, '^2'))); } catch { return s; } }, open = s => s.split('(').length;
  return /x/.test(a) && open(q) === open(a) && term(q) === term(a);
}
function checkTest(q) {
  const f = fold(q).trim();
  if (test.calc && test.done && /^(naechste|weiter|ja|noch eine)/.test(f)) return nextTask();
  if (test.done && /^(naechste frage|weiter|ja|noch eine)/.test(f)) return nextTest(test.area);
  if (/^(genug|stop|fertig|aufhoeren|nein danke)/.test(f)) { const { n, right, done } = test, all = n - !done; test = null; return { html: `<p>${all ? `${right} von ${all} richtig. ${right === all ? 'Stark!' : 'Jede Lücke, die du jetzt findest, fehlt dir in der Prüfung nicht mehr.'}` : 'Alles klar, bis zum nächsten Mal.'}</p>` }; }
  if (test.done) return null;
  if (test.calc) {
    const ok = matches(q, test.a); if (!ok && !test.opts.includes(q) && !/^[-−+\d./,()x²=\s]+$/.test(q)) return null;
    test.done = true; if (ok) test.right++;
    return { ok, html: `<p>${ok ? '<b>Genau.</b>' : `<b>Noch nicht.</b> Richtig ist: ${esc(test.a)}`}</p>` + block({ s: 'mathe', title: test.a, text: test.w, note: '' }) + chips(['Nächste Aufgabe', ...topicOf(test.k, 'mathe')], 'opts') + chips(['Genug für heute'], 'end') };
  }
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
  sprachen: ['Zehn Wörter auf einmal, in beide Richtungen, am nächsten Tag und nach einer Woche nochmals.', 'Jede Regel mit drei eigenen Sätzen üben, nicht nur lesen.', 'Serien, Lieder und Chats in der Sprache zählen auch: jeden Tag zehn Minuten.'],
  geschichte: ['Zu jedem Thema: Ursache, Verlauf, Folge in je einem Satz.', 'Einen Zeitstrahl zeichnen und nur wenige Schlüsseldaten auswendig lernen.', 'Bei Quellen immer fragen: Wer schreibt, für wen und warum?'],
  deutsch: ['Texte mit Stift lesen: Unbekanntes und Auffälliges anstreichen.', 'Bei Aufsätzen zuerst fünf Minuten planen, dann schreiben.', 'Eigene häufige Fehler sammeln und vor dem Abgeben gezielt danach suchen.'],
  informatik: ['Selber tippen statt kopieren, und danach etwas verändern.', 'Bei Fehlern die Meldung genau lesen und Zwischenwerte ausgeben.', 'Zuerst auf Papier beschreiben, was das Programm tun soll.'],
  '': ['Dich selber abfragen bringt mehr als nochmals lesen.', 'Kleine Portionen an mehreren Tagen, dazwischen schlafen.', 'Erklär den Stoff laut. Wo du stockst, liegt die Lücke.']
};
const TOPICS = { mathe: ['Funktion', 'Quadratische Gleichung', 'Satz des Pythagoras', 'Prozentrechnung'], chemie: ['Atom', 'Mol', 'Säure', 'Redoxreaktion'], biologie: ['Zelle', 'DNA', 'Enzym', 'Fotosynthese'], physik: ['Kraft', 'Energie', 'Elektrischer Strom', 'Beschleunigung'], erde: ['Plattentektonik', 'Treibhauseffekt', 'Mond', 'Stern'], deutsch: ['Kommaregeln', 'Die vier Fälle', 'Stilmittel', 'Erörterung'], sprachen: ['If-Sätze', 'Present Perfect', 'Passé composé', 'Subjonctif'], geschichte: ['Französische Revolution', 'Industrielle Revolution', 'Erster Weltkrieg', 'Kalter Krieg'], geografie: ['Schweiz', 'Migration', 'Globalisierung', 'Bevölkerungspyramide'], wirtschaft: ['Angebot und Nachfrage', 'Inflation', 'Direkte Demokratie', 'Vertrag'], informatik: ['Algorithmus', 'Binärsystem', 'Maschinelles Lernen', 'Internet'], kultur: ['Kunstepochen', 'Sokrates', 'Dur und Moll', 'Motivation'] };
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
  const area = areaOf(f), topic = lookup(f.replace(/\b(mathe\w*|chemie|bio\w*|physik|deutsch|englisch|franz\w*|geschichte|geografie|latein|informatik|wirtschaft|recht|kunst|musik)\b/g, '')).length > 0, short = f.split(/\s+/).length;
  if (/^(hallo|hoi|hi|hey|salut|sali|ciao|gruezi|guten (tag|morgen|abend))\b/.test(f) && short < 4) return '<p>Hoi! Womit fangen wir an?</p>' + chips(['Teste mich', 'Wie lerne ich am besten?', 'Was kannst du?']);
  if (/^wie geht( e)?s|^wie gehts/.test(f)) return '<p>Als Programm geht es mir immer gleich. Wie geht es dir? Wenn dich etwas stresst, habe ich Tipps dagegen.</p>' + chips(['Ich bin nervös vor der Prüfung', 'Mir ist langweilig']);
  if (/wie heisst du|dein name|wer bist du/.test(f)) return '<p>Ich bin der Lernbot von Brain &amp; Beauty. Einen anderen Namen habe ich nicht, nenn mich, wie du magst.</p>' + chips(['Was kannst du?', 'Teste mich']);
  if (/bist du (ein |eine |echt|wirklich)*(mensch|roboter|programm|ki\b|kuenstliche|maschine|chatgpt|real|echt)|wer hat dich (gemacht|programmiert|gebaut|erfunden)|wie funktionierst du/.test(f)) return '<p>Ich bin ein Programm: ein Nachschlagewerk mit Rechner, dazu suche ich bei Wikipedia. Ich bin kein Mensch und keine künstliche Intelligenz, die selber denkt. Darum versteht mich am besten, wer kurze Fragen stellt.</p>' + chips(['Was kannst du?', 'Was ist künstliche Intelligenz?']);
  if (/^ich (liebe|mag|hab) dich( lieb)?\b|^willst du mich/.test(f)) return '<p>Das freut mich, auch wenn ich nur ein Programm bin. Zeig es heute auch einem Menschen, der dir wichtig ist.</p>' + chips(['Erzähl einen Witz', 'Teste mich']);
  if (/wie alt bist du|wann (bist|hast|wurdest) du .{0,12}(geboren|geburtstag)|dein (alter|geburtstag)/.test(f)) return '<p>Ich bin ein Programm und habe kein Alter. Dafür kenne ich viele Geburtstage: Frag mich, wann Einstein oder Marie Curie geboren wurde.</p>' + chips(['Wann wurde Einstein geboren?', 'Teste mich']);
  if (/sinn (des|vom|meines) leben/.test(f)) return '<p>Darüber streitet die Philosophie seit über 2000 Jahren. Aristoteles meinte: ein gelingendes Leben führen. Die Existenzialisten sagen: Den Sinn gibst du ihm selber.</p><p>Beschäftigt dich das, weil es dir gerade nicht gut geht? Pro Juventute hört dir rund um die Uhr zu: <a href="tel:147">147</a>.</p>' + chips(['Existenzialismus', 'Aristoteles']);
  if (/^(tschuess|bye|ciao|bis (bald|morgen|spaeter)|gute nacht|ade)\b/.test(f)) return '<p>Bis bald! Kurz wiederholen, dann eine Pause: So bleibt es hängen.</p>';
  if (/\bwitz/.test(f)) return `<p>${JOKES[joke++ % JOKES.length]}</p>` + chips(['Noch ein Witz', 'Teste mich']);
  if (/^(du bist|bist du) (dumm|doof|bloed|schlecht)|^(dumm|falsch|stimmt nicht|das stimmt nicht)/.test(f)) return '<p>Ich finde nur, was in meinem Nachschlagewerk oder bei Wikipedia steht, und liege manchmal daneben. Versuch es mit einem einzelnen Fachwort, und vergleich im Zweifel mit deinem Schulbuch.</p>';
  if (/langweilig/.test(f)) return '<p>Dann mach etwas für den Kopf, das keine Schule ist:</p><p class="src"><a href="#denken/heute">Rätsel des Tages</a> <a href="#sudoku">Sudoku spielen</a> <a href="#style">Outfit-Ideen ansehen</a></p>' + chips(['Teste mich', 'Erzähl einen Witz', 'Warum ist der Himmel blau?']);
  // Sorge um jemand anderen: zuhören, nichts versprechen, Erwachsene holen
  if (/\bmeiner? (beste[nr]? )?(freund|freundin|kollegin|kollege|schwester|bruder)\b.{0,30}(geht es|gehts|geht s) .{0,14}(schlecht|nicht gut|mies|dreckig)|wie (kann|soll) ich (meiner?|einer|einem) (beste[nr]? )?(freund|freundin|kollegin|kollegen|schwester|bruder) helfen/.test(f)) return `<p>Schön, dass du für jemanden da sein willst.</p>${steps(['Frag offen und hör zu: «Wie geht es dir wirklich?» Du musst nichts lösen.', 'Sag, dass du da bist, und schlag etwas Kleines vor, zum Beispiel zusammen spazieren.', 'Versprich nicht, ein gefährliches Geheimnis für dich zu behalten. Hol dann sofort eine erwachsene Person dazu.'])}<p>Auch wenn du dir um andere Sorgen machst, hilft dir Pro Juventute rund um die Uhr: <a href="tel:147">147</a>.</p>`;
  if (/(redet|spricht|schreibt|antwortet) .{0,24}nicht (mehr )?(mit mir)?|ignoriert mich|(habe|hab) (keine|kaum) (freunde|freundinnen|freundin)|geht mir aus dem weg/.test(f) && /\b(mir|mich|ich)\b/.test(f) && !area && !topic) return `<p>Das tut weh, und es sagt nichts über deinen Wert.</p>${steps(['Frag direkt und freundlich nach: «Mir fällt auf, dass wir kaum reden. Ist etwas passiert?»', 'Gib der Antwort Zeit. Manchmal hat das Schweigen gar nichts mit dir zu tun.', 'Mach inzwischen etwas mit anderen Menschen, die dir guttun, auch wenn es nur ein kurzes Gespräch ist.'])}<p>Bleibt das Gefühl, allein zu sein, ruf an oder schreib: Pro Juventute, <a href="tel:147">147</a>.</p>` + chips(['Wie finde ich Freunde?']);
  if (/^(hast|kannst|fuehlst|denkst|schlaefst|isst) du .{0,14}(gefuehle?|fuehlen|traurig|denken|selbst|schlafen|essen|traeume)?[?!. ]*$|^hast du .{0,10}(gefuehle?|freunde|eltern|hunger|angst|einen? (name|freund|freundin)\w*)/.test(f) && !/^kannst du (?!(fuehlen|denken|traurig|schlafen))/.test(f)) return '<p>Nein, ich bin ein Programm und habe weder Gefühle noch ein eigenes Leben. Ich suche Antworten zusammen und rechne. Für alles, was dich bewegt, sind echte Menschen besser.</p>' + chips(['Was kannst du?', 'Erzähl einen Witz']);
  if (/^(kannst|koenntest|kannsch) du (mir )?(bitte )?(kurz )?(bei \w+ |in \w+ |beim lernen |mit \w+ )?helfen( bei \w+| in \w+| beim lernen| mit \w+)?[?!. ]*$|^(bitte )?hilf (mir|uns)( bitte)?( (beim|zum) lernen)?[?!. ]*$|^hilfe[!. ]*$/.test(f) && !topic) return `<p>Gern! ${area ? `So lernst du ${AREA[area]} am besten:` : 'Sag mir, wobei. Zum Beispiel so:'}</p>${steps(area ? LEARN[area] || LEARN[''] : ['Schreib das Fachwort, das du nicht verstehst.', 'Oder die Aufgabe, zum Beispiel 3x − 7 = 11.', 'Oder nenn das Fach, dann schlage ich Themen vor.'])}${/^hilfe/.test(f) ? '<p>Ist es ein Notfall? Ruf die <a href="tel:144">144</a> an. Zum Reden: Pro Juventute, <a href="tel:147">147</a>.</p>' : ''}` + chips(area ? [...TOPICS[area], testLabel(area)] : ['Mathe', 'Chemie', 'Französisch', 'Ich habe morgen eine Prüfung']);
  if (/(streit|gestritten|zoff|beste freundin|liebeskummer|einsam|allein|traurig|heule|weine|geweint|geheult)/.test(f) && /\b(ich|mir|mich|mein|meine|meiner|meinen|wir)\b/.test(f)) return `<p>Das tut weh, und es ist normal, dass es dich beschäftigt.</p>${steps(['Atme zuerst ein paarmal lang aus. Im ersten Ärger schreibt man oft, was man später bereut.', 'Sag, wie es dir geht, statt was die andere Person falsch macht: «Ich war verletzt, als …»', 'Erzähl jemandem davon, dem du vertraust.'])}<p>Wenn du mit jemandem ausserhalb reden möchtest: Pro Juventute ist rund um die Uhr da, gratis und vertraulich, Telefon oder Chat <a href="tel:147">147</a>.</p>`;
  const me = /\b(ich|mir|mich|mein|meine|meinen|meiner)\b/.test(f), care = 'Pro Juventute hört dir rund um die Uhr zu, gratis und vertraulich: <a href="tel:147">147</a>.';
  if (me && /alles zu ?viel|wird (mir )?zu ?viel|ueberforder|\bich mag (einfach |gerade |jetzt )*nicht mehr[.! ]*$|geht (es |s )?(mir )?(heute |gerade |so |sehr |im moment )*(nicht (so )?gut|schlecht|mies|dreckig|beschissen)|(ich )?fuehle mich (so |gerade |heute )*(leer|schlecht|mies|elend|verloren)/.test(f) && !topic) return `<p>Das klingt anstrengend. Gut, dass du es aussprichst.</p>${steps(['Jetzt gerade: zehnmal lang ausatmen und ein Glas Wasser trinken.', 'Schreib alles auf, was dich drückt. Streich, was heute nicht sein muss, und nimm nur das Kleinste in Angriff.', 'Erzähl es heute einem Menschen, dem du vertraust. Du musst es nicht allein tragen.'])}<p>${care} Denkst du daran, nicht mehr leben zu wollen, ruf bitte sofort dort an, bei Gefahr die <a href="tel:144">144</a>.</p>` + chips(['Ich kann nicht schlafen', 'Ich bin gestresst']);
  if (/\b(mein|meine|unser|unsere)\b.{0,40}\b(gestorben|verstorben)\b|^(mein|meine|unser|unsere) .{0,30}\b(ist|sind) tot\b|\b(ich trauere|um meine[nr]? .{0,20}trauer)/.test(f)) return `<p>Das tut mir sehr leid. Trauer hat keinen Zeitplan, und alles, was du fühlst, darf sein: Wut, Leere, sogar Lachen.</p>${steps(['Sprich über den Menschen oder das Tier, wenn du magst. Erinnerungen dürfen bleiben.', 'Sag in der Schule jemandem Bescheid. Prüfungen lassen sich verschieben.', 'Iss, trink und schlaf, so gut es geht. Mehr musst du gerade nicht leisten.'])}<p>${care}</p>`;
  if (/\b(eltern|mutter|vater|mami|papi|mama|papa)\b.{0,30}(trennen|getrennt|trennung|scheid|geschieden|auseinander)/.test(f) && me) return `<p>Das ist schwer, und es ist nicht deine Schuld. Du musst dich auch nicht für eine Seite entscheiden.</p>${steps(['Sag beiden, was du brauchst: «Ich möchte nicht zwischen euch stehen.»', 'Frag nach dem, was dich beschäftigt: Wo wohne ich, was ändert sich, was bleibt?', 'Such dir jemanden ausserhalb, dem du alles erzählen kannst.'])}<p>${care}</p>`;
  if (me && /ausgelacht|auslachen|lach\w* (alle )?(ueber mich|mich aus)|laester\w*|ausgeschlossen|ausgegrenzt|haensel\w*|beleidig\w*|gemein zu mir|fertig gemacht|machen mich fertig/.test(f)) return `<p>Das ist verletzend, und es liegt nicht an dir.</p>${steps(['Bleib nicht allein damit: Erzähl es einer Freundin, deinen Eltern oder einer Lehrperson.', 'Sag kurz und ruhig: «Hör auf, das ist nicht lustig.» Dann geh weg. Du musst dich nicht rechtfertigen.', 'Passiert es öfter oder online, schreib Datum und Vorfall auf und mach Screenshots. Dann kann die Schule handeln.'])}<p>${care}</p>` + chips(['Wie werde ich selbstbewusster?']);
  if (me && /(hasse|kotzt mich|nervt mich).{0,12}schule|schule.{0,12}(kotzt|nervt)|(will|mag|moechte) (morgen |heute )?nicht (mehr )?in die schule/.test(f)) return `<p>Das Gefühl haben viele, und es hat meistens einen bestimmten Grund.</p>${steps(['Frag dich, was es genau ist: ein Fach, eine Person, zu wenig Schlaf oder zu viel auf einmal?', 'Such dafür eine einzige kleine Änderung für diese Woche.', 'Sprich mit jemandem, dem du vertraust, oder mit der Schulsozialarbeit, wenn es bleibt.'])}<p>${care}</p>` + chips(['Ich habe keine Motivation', 'Ich bin gestresst']);
  if (/(ich|maedchen|jugendliche|frau|mit 1\d).{0,30}\bwiegen\b|idealgewicht|normalgewicht|\bbmi\b|body mass/.test(f)) return `<p>${/\bbmi\b|body mass/.test(f) ? 'Der BMI teilt das Gewicht in Kilogramm durch die Körpergrösse in Metern im Quadrat. ' : ''}Eine richtige Zahl gibt es nicht. In deinem Alter wächst der Körper noch, und jeder tut das in seinem eigenen Tempo. Auch der BMI für Erwachsene passt bei Jugendlichen nicht.</p><p>Wichtiger ist: genug essen, sich bewegen, gut schlafen. Machst du dir Sorgen, frag deine Ärztin oder deinen Arzt. ${care}</p>`;
  if (/\b(bin|habe mich|hab mich) .{0,20}verliebt|\bverliebt in\b|schmetterlinge im bauch/.test(f) && me) return `<p>Schön und aufregend zugleich!</p>${steps(['Lass dir Zeit, du musst nichts sofort entscheiden.', 'Lern die Person im Alltag kennen: ein gemeinsamer Weg, eine Frage, ein Lachen.', 'Bleib bei dir. Wer dich mag, mag dich ohne Verstellen und achtet dein Nein.'])}` + chips(['Dopamin', 'Ich kann mich nicht konzentrieren']);
  if (/heimweh/.test(f) && me) return `<p>Heimweh zeigt, dass dir jemand oder ein Ort wichtig ist. Meist kommt es in Wellen und wird schwächer.</p>${steps(['Mach etwas mit anderen, statt allein im Zimmer zu bleiben.', 'Ruf zu einer festen Zeit zu Hause an, nicht immer dann, wenn es am stärksten ist.', 'Nimm etwas Vertrautes mit: ein Foto, ein Duft, eine Playlist.'])}<p>${care}</p>`;
  if (/blamiert|\bpeinlich/.test(f) && me) return `<p>Autsch. Die gute Nachricht: Andere denken viel weniger darüber nach als du.</p>${steps(['Atme durch und lach, wenn du kannst. Das nimmt der Sache die Kraft.', 'Frag dich: Weiss das in einem Monat noch jemand?', 'Würdest du eine Freundin dafür auslachen? Eben. Sei so nett zu dir wie zu ihr.'])}` + chips(['Wie werde ich selbstbewusster?']);
  if (/\b(habe|hab|bekomme|kriege) (gerade |heute |wieder )?meine (tage|periode|mens)\b/.test(f)) return `<p>Das kann ganz schön schlauchen. Vielen hilft das:</p>${steps(['Wärme auf den Bauch, etwa eine Bettflasche.', 'Leichte Bewegung, spazieren oder dehnen.', 'Genug trinken und schlafen. Heute reicht auch eine kleine Lernportion.'])}<p>Sind die Schmerzen so stark, dass du in der Schule fehlst, sprich mit einer Ärztin oder einem Arzt. Das muss man nicht aushalten.</p>` + chips(['Menstruationszyklus', 'Was ist PMS?']);
  if (/(kann|konnte) .{0,12}nicht (ein)?schlafen|schlafe schlecht/.test(f)) return `<p>Das kennen viele, besonders vor Prüfungen. Eine schlechte Nacht macht noch keine schlechte Prüfung.</p>${steps(['Handy weg, Licht aus, Zimmer kühl.', '4 Sekunden ein, 6 Sekunden aus, zehnmal. Den Atemkreis findest du unter <a href="#mental">Mental</a>.', 'Kreisen Gedanken? Schreib sie auf ein Blatt, morgen ist auch noch Zeit.'])}<p>Schläfst du über Wochen schlecht, sprich mit deinen Eltern oder einer Ärztin darüber.</p>`;
  if (/(morgen|uebermorgen|heute|bald|naechste woche).{0,30}(pruefung|test|klausur|pruefig)|(pruefung|test|klausur).{0,30}(morgen|uebermorgen|heute|bald|naechste woche)/.test(f)) return `<p>${/uebermorgen|naechste|bald/.test(f) ? 'Gut, dass du jetzt daran denkst.' : 'So holst du jetzt noch am meisten heraus:'}</p>${steps(/uebermorgen|naechste|bald/.test(f) ? ['Trag die Prüfung unter <a href="#pruefungen">Prüfung</a> ein, dann siehst du jeden Tag den nächsten Schritt.', 'Heute: Themen auflisten und das schwächste zuerst üben.', 'Danach jeden Tag kurz abfragen.'] : ['Heft zu und alles Wichtige aus dem Kopf aufschreiben. Dann nur die Lücken anschauen.', 'Zwei bis drei typische Aufgaben ohne Unterlagen lösen.', 'Nichts Neues mehr anfangen, Tasche packen, genug schlafen.'])}` + chips([testLabel(area), 'Ich bin nervös vor der Prüfung']);
  if (/(haesslich|nicht (schoen|huebsch|gut genug)|zu (dick|fett)|unsicher|niemand mag mich|schaeme mich|minderwertig|hasse mein)/.test(f) && /\b(ich|mich|mein|meine|meinen)\b/.test(f)) return `<p>Solche Gedanken sind hart, und sehr viele kennen sie. Ein Gedanke über dich ist aber keine Tatsache.</p>${steps(['Würdest du das zu einer Freundin sagen? Sag dir, was du ihr sagen würdest.', 'Bilder im Netz sind ausgewählt, beleuchtet und oft bearbeitet. Dein Spiegel vergleicht sich mit einer Auswahl.', 'Schreib drei Dinge auf, die andere an dir mögen und die nichts mit Aussehen oder Noten zu tun haben.'])}<p>Belastet es dich öfter, sprich mit jemandem, dem du vertraust, oder mit Pro Juventute, gratis und vertraulich: <a href="tel:147">147</a>. Übungen findest du unter <a href="#mental">Mental</a>.</p>`;
  if (/\b(ich|mich|mir)\b.{0,24}\b(dumm|bloed|doof|versager\w*|unfaehig)\b/.test(f) && !area) return `<p>Das Gefühl kennen fast alle, auch sehr gute Schülerinnen. Etwas noch nicht zu können heisst nicht, dumm zu sein.</p>${steps(['Häng ein «noch» an: Ich verstehe das noch nicht.', 'Schreib eine Sache auf, die dir letztes Jahr schwerfiel und heute leicht ist.', 'Teil das Thema auf und fang mit dem kleinsten Stück an.'])}<p>Bleibt das Gefühl, sprich mit jemandem, dem du vertraust, oder mit Pro Juventute: <a href="tel:147">147</a>.</p>` + chips(['Wie lerne ich am besten?', 'Teste mich']);
  if (/\b(eltern|mutter|mami|mama|vater|papi|papa)\b/.test(f) && /druck|stress|schimpf|wuetend|sauer|enttaeusch|streng|schreien|erwarten|noten?\b/.test(f) && /\b(mein|meine|meinen|meiner|mir|mich|ich)\b/.test(f)) return `<p>Druck von zu Hause ist anstrengend. Oft steckt Sorge dahinter, auch wenn es sich nicht so anfühlt.</p>${steps(['Wähl einen ruhigen Moment, nicht gleich nach der Note.', 'Sag, wie es dir geht, und was dir hilft: «Wenn ihr jeden Tag fragt, kann ich schlechter lernen. Mir hilft, wenn …»', 'Zeig deinen Plan: Was übst du bis wann? Das beruhigt beide Seiten.'])}<p>Wird es zu viel oder hast du Angst nach Hause zu gehen, ruf Pro Juventute an, gratis und vertraulich: <a href="tel:147">147</a>.</p>` + chips(['Ich habe eine schlechte Note', 'Wie lerne ich am besten?']);
  if (/\b(ich|vielleicht).{0,20}schwanger|(periode|tage|mens).{0,20}(kommt nicht|kommen nicht|ausgeblieben|ueberfaellig|zu spaet)/.test(f)) return '<p>Du musst damit nicht allein bleiben. Hier kannst du fragen, bei lilli.ch gratis und anonym:</p><p class="src"><a target="_blank" rel="noopener" href="https://www.sexuelle-gesundheit.ch">Fachstellen für sexuelle Gesundheit</a> <a target="_blank" rel="noopener" href="https://www.lilli.ch">lilli.ch, Fragen von Jugendlichen</a></p><p>Rund um die Uhr reden kannst du mit Pro Juventute: <a href="tel:147">147</a>.</p>';
  if (/abnehmen|(duenner|schlanker|duenn|schlank|mager) (werden|sein)|\bdiaet|kalorien zaehl|weniger essen|gewicht verlieren/.test(f)) return '<p>Dein Körper wächst noch und braucht dafür genug Energie. Diäten können in deinem Alter schaden, und Tipps dazu gebe ich nicht.</p><p>Machst du dir Sorgen um dein Gewicht, frag deine Ärztin oder deinen Arzt. Drehen sich die Gedanken oft ums Essen, sprich mit jemandem, dem du vertraust, oder rund um die Uhr mit Pro Juventute: <a href="tel:147">147</a>.</p>';
  if (/\b(ich|mir|mein|meine)\b.{0,25}(schmerz|\bweh\b|uebel|schwindlig|fieber)|kopfweh|bauchweh/.test(f)) return '<p>Dabei kann ich dir nicht helfen, ich bin nur ein Lernbot. Sag es deinen Eltern oder einer anderen erwachsenen Person, und frag bei starken oder anhaltenden Beschwerden eine Ärztin oder einen Arzt. Im Notfall gilt die <a href="tel:144">144</a>.</p>';
  if (/konzentrier|konzentration/.test(f) && /\b(ich|mich|mir|besser|lernen)\b/.test(f)) return `<p>Konzentration ist vor allem eine Frage der Umgebung:</p>${steps(['Handy in ein anderes Zimmer, nicht nur umdrehen.', '25 Minuten an einer Sache, dann 5 Minuten bewegen.', 'Vorher aufschreiben, was genau fertig werden soll.', 'Trinken, lüften, und bei Müdigkeit lieber schlafen.'])}` + chips(['Teste mich', 'Ich schiebe alles auf']);
  if (MODE.test(f)) { const t = modeTips(f); return t.map(x => `<div class="hit" style="background-color:var(--styling)"><b>${x.title}</b><p>${x.text}</p></div>`).join('') + '<p class="src"><a href="#style">Mehr dazu unter Style</a></p>'; }
  if (/was .{0,30}(anziehen|soll ich tragen)|was zieh\w* ich.{0,12}\ban\b|outfit fuer (heute|morgen)/.test(f)) { const l = TIPS.style.filter(t => t[0] === 'Styling'), t = l[Math.floor(Math.random() * l.length)]; return `<div class="hit" style="background-color:var(--styling)"><b>${t[1]}</b><p>${t[2]}</p></div><p class="src"><a href="#style">Mehr Outfit-Ideen</a></p>`; }
  if (/(keine|null|fehlt|wenig|mehr) (lust|motivation|bock)|unmotiviert|(motivier|aufraffen).{0,20}(mich|mir)|(mich|mir).{0,20}(motivier|aufraffen)/.test(f) && /\b(ich|mir|mich)\b/.test(f)) return `<p>Lust kommt oft erst nach dem Anfangen. Mach den Anfang darum winzig:</p>${steps(['Nur 5 Minuten, Wecker stellen. Danach darfst du aufhören.', 'Leg alles bereit und fang mit der leichtesten Aufgabe an.', 'Schreib auf, wofür du es machst: ein Ziel, das dir gehört.', 'Danach etwas Schönes, fest eingeplant.'])}` + chips(['Teste mich', 'Was ist Motivation?', 'Wie lerne ich am besten?']);
  if (/\b(eine?|ne) (note )?[1-3]([.,]\d+)?\b.{0,24}(geschrieb|gemacht|bekomm|gekriegt|erhalten|zurueck|kassiert)|(schlechte|miese|ungenuegende?) (note|noten|pruefung)|(note|pruefung|test).{0,20}(verhauen|vergeigt|versaut|ungenuegend|schlecht)|durchgefallen|provisor/.test(f) && /\b(ich|mir|mich|mein|meine)\b/.test(f) && !/schnitt|welche note|brauche/.test(f)) return `<p>Das ist ärgerlich. Eine Note sagt aber nur etwas über diese eine Prüfung.</p>${steps(['Heute: ärgern erlaubt, dann etwas machen, das guttut.', 'Morgen: Fehler sortieren. Nicht gewusst, nicht verstanden oder verschrieben?', 'Zum häufigsten Fehlertyp drei Aufgaben lösen und die Lehrperson nach dem Rest fragen.', 'Ausrechnen, was du brauchst: «Ich habe 3.5 und 4, welche Note brauche ich für eine 4?»'])}` + chips(['Wie lerne ich am besten?', 'Ich bin nervös vor der Prüfung']);
  if (/(freunde?|freundinnen?|leute|anschluss|kollegen).{0,20}(finde|gewinn|kennenlern|kennen lern)|(finde|gewinn).{0,20}(freunde?|freundinnen?|anschluss)/.test(f)) return `<p>Freundschaft entsteht meistens durch Zeit, die man oft nebenbei zusammen verbringt.</p>${steps(['Geh dorthin, wo man sich regelmässig sieht: Verein, Freifach, Lerngruppe.', 'Stell eine Frage und hör wirklich zu. Das mögen fast alle.', 'Schlag etwas Kleines vor, zum Beispiel zusammen Mittag essen.', 'Ein Nein heisst selten «Ich mag dich nicht». Versuch es bei jemand anderem nochmals.'])}` + '<p class="src"><a href="#mental">Übungen für Mut und Selbstvertrauen</a></p>';
  if (/\b(wie spaet|welche uhrzeit|wie viel uhr)/.test(f)) return `<p>Es ist ${new Date().toLocaleTimeString('de-CH', { hour: '2-digit', minute: '2-digit' })} Uhr.</p>`;
  if (/\b(welcher tag|welches datum|der wievielte|welchen tag)\b/.test(f)) return `<p>Heute ist ${new Date().toLocaleDateString('de-CH', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}.</p>`;
  if (/wann (ist|sind|war) .{0,12}(ostern|karfreitag|auffahrt|pfingsten)/.test(f)) {
    // Osterdatum nach Gauss, Feiertage davon abgezählt
    const y = +(/\b(19|20)\d\d\b/.exec(f)?.[0] || new Date().getFullYear()), easter = y => { const a = y % 19, d = (19 * a + 24) % 30, e = (2 * (y % 4) + 4 * (y % 7) + 6 * d + 5) % 7; let n = 22 + d + e; if (n === 57 || (d === 28 && e === 6 && a > 10)) n -= 7; return n; }, day = (y, n) => new Date(y, 2, easter(y) + n);
    const n = /karfreitag/.test(f) ? -2 : /auffahrt/.test(f) ? 39 : /pfingsten/.test(f) ? 49 : 0, name = { 0: 'Ostern', '-2': 'Karfreitag', 39: 'Auffahrt', 49: 'Pfingsten' }[n], year = /\d{4}/.test(f) || day(y, n + 1) > new Date() ? y : y + 1;
    return `<p>${name} ${year}: ${day(year, n).toLocaleDateString('de-CH', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}. Ostern ist der erste Sonntag nach dem ersten Vollmond im Frühling.</p>`;
  }
  if (/entspann(en|ung|t)?\b(?!.*(gas|physik|dampf))|entspannungsuebung|\bstress\w* (abbau|bewaeltig|manage|los|reduzier|weg|gegen)|stressabbau|stressmanagement|stressbewaeltigung|(gegen|bei|weniger|zu ?viel|so viel|habe|hab) (den |die |zu |so |viel |grade |gerade )*stress|\bstress (mit|wegen|in|vor)\b|gestresst|angespannt|\b(runterkommen|abschalten)\b/.test(f) && !/^was (ist|sind|heisst|bedeutet)/.test(f)) return `<p>Zuerst der Körper, dann das Problem:</p>${steps(['Atme dreimal lang aus und lass die Schultern fallen.', 'Mach eine geführte Übung unter <a href="#mental/entspannen">Entspannen</a>, zum Beispiel «Muskeln lösen» oder «Fünf Sinne».', 'Schreib auf, was dich drückt, und sortier es unter <a href="#mental/stress">Stress abbauen</a>: Was kannst du ändern, was nicht?'])}<p>Bleibt es über Wochen viel, sprich mit jemandem, dem du vertraust. ${care}</p>` + chips(['Ich kann nicht schlafen', 'Ich bin nervös vor der Prüfung']);
  if (/\bangst vor (der |dem |den )?(mathe|chemie|bio|physik|franz|englisch|deutsch|geschichte|latein|schule|vortrag|vortraegen|pruefung\w*|tests?\b|klausur\w*|naechsten? pruefung\w*)|(mathe|schul|pruefungs|vortrags)angst/.test(f)) return `<p>Damit bist du nicht allein, und Angst sagt nichts über dein Können.</p>${steps(['Atme vor dem Start zehnmal lang aus: 4 Sekunden ein, 6 Sekunden aus.', 'Fang mit einer Aufgabe an, die du sicher kannst. Der Kopf merkt sich: Es geht.', 'Übe in kleinen Portionen, dafür oft, und ein paarmal mit Wecker wie in der Prüfung.', 'Sag es der Lehrperson. Bleibt die Angst gross, hilft auch der schulpsychologische Dienst.'])}<p class="src"><a href="#mental">Übungen unter Mental</a></p>` + chips([area ? testLabel(area) : 'Teste mich', 'Wie lerne ich am besten?']);
  if (/\bberufe?n?\b|\bich (will|moechte|wuerde gerne?) (gerne? |mal |spaeter |einmal )*[a-z]{3,}(in|or|ist|arzt) werden|was (kann|soll|will) ich (werden|studieren)|\bstudium\b|\bstudieren\b/.test(f) && !/was ist ein beruf/.test(f)) return `<p>Mit der Matura kannst du an alle Schweizer Universitäten, für Medizin meist mit Eignungstest. Entscheiden musst du dich noch lange nicht. So findest du heraus, was passt:</p>${steps(['Schreib auf, bei welchen Themen du die Zeit vergisst.', 'Such auf berufsberatung.ch nach Berufen und Studienrichtungen zu diesem Fach.', 'Geh an Besuchstage von Universität, ETH und Fachhochschule oder schnuppere einen Tag.'])}<p class="src">${link('https://www.berufsberatung.ch', 'berufsberatung.ch')}</p>`;
  if (/\bsex\b|sexualitaet|kuess|kondom|verhuet|erstes mal|selbstbefriedigung/.test(f) && !topic) return '<p>Dazu gibt es Seiten, die für Jugendliche gemacht und fachlich geprüft sind. Bei lilli.ch kannst du auch anonym fragen:</p><p class="src"><a target="_blank" rel="noopener" href="https://www.lilli.ch">lilli.ch</a> <a target="_blank" rel="noopener" href="https://www.feel-ok.ch">feel-ok.ch</a></p>';
  if (/vergift|verschluckt|giftig.{0,15}gegessen/.test(f) && !/lebensmittel|was ist|kohlen/.test(f)) return '<p>Ist gerade etwas passiert? Ruf sofort Tox Info Suisse an, rund um die Uhr: <a href="tel:145">145</a>. Bei Atemnot oder Bewusstlosigkeit zuerst die <a href="tel:144">144</a>.</p><p>Geht es um die Schule, schreib mir den Namen des Stoffs, zum Beispiel «Kohlenstoffmonoxid».</p>';
  if (area && !topic && short < 6 && /pruefung|tipps?\b|hilfe|\bhilf|\btest\b|besser|schwierig|schwer\b|muehe|^(mathe(matik)?|chemie|bio(logie)?|physik|deutsch|englisch|franz(i|oesisch)?|geschichte|geo(grafie)?|informatik|musik|kunst|wirtschaft|recht)$/.test(f.replace(/[?!. ]+$/, ''))) return `<p>${LEARN[area] ? `So lernst du ${AREA[area]} am besten:` : 'Das hilft in jedem Fach:'}</p>${steps(LEARN[area] || LEARN[''])}<p>Oder fang mit einem Thema an:</p>` + chips([...TOPICS[area], testLabel(area)]);
  if (/hausaufgabe|\bufzgi|\bhuusi/.test(f)) return `<p>Gern, ich mache sie aber nicht für dich. Das kann ich:</p>${steps(['Fachwörter erklären: Schreib das Wort, das du nicht verstehst.', 'Einheiten umrechnen, Prozente, Terme und Gleichungen mit Rechenweg.', 'Molare Massen berechnen, zum Beispiel von CaCO3.', 'Dich abfragen.'])}` + chips(['72 km/h in m/s', '3x − 7 = 11', testLabel(area)]);
  if (/(verstehe|kapiere|checke|verstoh|begreife).{0,30}(nicht|nichts|null|gar nicht)|\b(bin|zu) (schlecht|dumm|bloed) (in|fuer)|hasse (mathe|chemie|bio|physik|franz|englisch|deutsch|geschichte|latein)/.test(f) && !topic && (area || /(verstehe|kapiere|checke) (es |das |gar |einfach )*(nicht|nichts)/.test(f))) return area || !last ? `<p>Das geht vielen so, und meistens fehlt nur ein Baustein. So findest du ihn:</p>${steps(['Such die erste Stelle, an der du aussteigst. Davor liegt die Lücke.', 'Schreib mir das Wort oder den Aufgabentyp, zum Beispiel «Steigung» oder «Mol».', LEARN[area]?.[0] || LEARN[''][2], 'Bleibt es unklar, frag die Lehrperson genau diese Stelle.'])}` + chips([...(TOPICS[area] || ['Teste mich']), ...(area ? [testLabel(area)] : [])]) : simpler(level);
  if (/wie (lerne|lern|uebe|repetiere)|lerntipp|lernmethode|\bich .{0,24}(besser|klueger|schlauer) (werden|sein)|bessere noten|besser lernen|richtig lernen|wie .{0,20}\blernen\b/.test(f)) return `<p>${area && LEARN[area] ? `So lernst du ${AREA[area]} am besten:` : 'Das hilft in jedem Fach:'}</p>${steps(LEARN[area] || LEARN[''])}` + chips([testLabel(area), ...(area ? [] : ['Wie lerne ich Mathe?', 'Wie lerne ich Bio?'])]);
  if (last && /einfacher|leichter erklaer|(nochmal|noch einmal|nochmals)|kuerzer|zusammenfass|(verstehe|kapiere|checke) (es|das|ich|gar)|beispiel/.test(f) && !lookup(f).length) return simpler(level);
  return '';
}
// Kurzfassung des letzten Begriffs, dazu eine Quizfrage aus den Tipps als Beispiel
function simpler(level) {
  const d = last, tip = ownTips(bag(d.title), level).find(t => t.s === d.s && t.title !== 'Wusstest du?' && t.quiz);
  return `<p>Nochmals ganz kurz: <b>${esc(d.title)}</b></p><p>${esc(d.text.split(/[.!?] (?=[A-ZÄÖÜ])/)[0].replace(/[.!?]?$/, '.'))}</p>${d.note ? `<p><b>Merke:</b> ${esc(d.note)}</p>` : ''}${tip ? `<p><b>Beispiel:</b> ${esc(tip.quiz[0])} ${esc(tip.quiz[1])}. ${esc(tip.quiz[4])}</p>` : ''}` + chips(related([d]).map(x => x.title));
}

// Fragen, die fast nur aus Füllwörtern bestehen
const SPECIAL = [[/^welche[rnm]? fall\b/, 'Die vier Fälle'], [/\bdass?\b.{0,12}\b(oder|und)\b.{0,12}\bdass?\b|^das dass$|(schreib|braucht|kommt|nimmt).{0,24}\b(dass|das mit (einem|zwei|doppel).?s)$/, 'Das oder dass'], [/\bseit\b.{0,12}\b(oder|und)\b.{0,12}\bseid\b|\bseid\b.{0,12}\b(oder|und)\b.{0,12}\bseit\b/, 'Seid oder seit'], [/^was ist (das )?leben$|^wann lebt etwas/, 'Kennzeichen des Lebens'], [/durch (null|0) teilen|geteilt durch (null|0)$/, 'Durch null teilen'], [/^(was ist )?(das )?es ich ueber-?ich/, 'Sigmund Freud'], [/^(wie|warum) (muss|soll) man .{0,20}abstimmen/, 'Direkte Demokratie']];
const LANG = { englisch: ['en', 'englisch-deutsch'], franzoesisch: ['fr', 'französisch-deutsch'], italienisch: ['it', 'italienisch-deutsch'], spanisch: ['es', 'spanisch-deutsch'], latein: ['la', ''] };
// «Was heisst Zelle auf Englisch?»: Wörterbuch verlinken, Fachwörter über die Sprachlinks von Wikipedia
function translate(q) {
  const m = /^(?:was heisst|was heißt|wie heisst|wie heißt|wie sagt man|übersetz\w*|uebersetz\w*|was ist)?\s*(?:das wort |auf (?:englisch|französisch|italienisch|spanisch|latein) )?[«"„]?(.+?)[»"“]?\s+(?:auf|in|ins)\s+(englisch|französisch|franzoesisch|italienisch|spanisch|latein|deutsch)\w*[?.! ]*$/i.exec(q.trim()); if (!m && /^(uebersetz|translate)/.test(fold(q).trim())) { const x = q.trim().replace(/^\S+\s*(mir\s+)?(bitte\s*)?[:«"„]*\s*/i, '').replace(/[»"“]+$/, ''); if (x) return { html: `<p>Versuch es zuerst selber und vergleich dann. Ganze Sätze übersetzt ein Übersetzer, einzelne Wörter schlägst du besser im Wörterbuch nach.</p><p class="src">${link('https://www.deepl.com/translator#auto/de/' + encodeURIComponent(x), 'Bei DeepL öffnen')} ${link('https://dict.leo.org/englisch-deutsch/' + encodeURIComponent(x), 'Englisch bei Leo')} ${link('https://dict.leo.org/' + encodeURI('französisch-deutsch') + '/' + encodeURIComponent(x), 'Französisch bei Leo')}</p>` }; }
  if (!m || m[1].length > 60 || (!/^(was|wie|übersetz|uebersetz)/i.test(q.trim()) && !/\sauf\s+\S+$/.test(q.trim().replace(/[?.! ]+$/, ''))) || /^(wie|warum|was|wer|teste|ich|unterschied)\b/i.test(m[1])) return null;
  const word = m[1].trim(), to = fold(m[2]), book = word => open().find(d => !d.el && d.names.some(n => fold(n) === fold(word))), leo = (dir, name) => link(`https://dict.leo.org/${encodeURI(dir)}/${encodeURIComponent(word)}`, name);
  if (to === 'deutsch') return { html: `<p>«${esc(word)}» schlägst du am besten im Wörterbuch nach:</p><p class="src">${leo('englisch-deutsch', 'Englisch')} ${leo('französisch-deutsch', 'Französisch')} ${leo('italienisch-deutsch', 'Italienisch')} ${leo('spanisch-deutsch', 'Spanisch')}</p>` };
  const [code, dir] = LANG[to], d = book(word), name = m[2][0].toUpperCase() + m[2].slice(1).toLowerCase(), dict = dir ? leo(dir, `${name} bei Leo`) : link('https://de.pons.com/%C3%BCbersetzung/deutsch-latein/' + encodeURIComponent(word), 'Latein bei Pons');
  return { html: `<p>«${esc(word)}» auf ${name}:</p><p class="src">Wörterbuch: ${dict}</p>`, online: async () => {
    try { const p = (await api('redirects=1&prop=langlinks&lllang=' + code + '&titles=' + encodeURIComponent(d ? d.src : word[0].toUpperCase() + word.slice(1)))).find(p => p.langlinks?.length); return p ? `<div class="hit web"><b>${esc(p.langlinks[0].title.replace(/ \(.*\)$/, ''))}</b><p>So heisst der Wikipedia-Artikel zu «${esc(p.title)}». Bei Fachwörtern stimmt das meistens. Für Alltagswörter nimm das Wörterbuch.</p></div>` : ''; } catch { return ''; }
  } };
}

// Sofortige Antwort ohne Netz: { html, online: Funktion für die Ergänzung oder null }
const noun = q => /\p{Lu}/u.test(q.trim().slice(1)) ? q.replace(/\bdas\s+(?:\p{Ll}+\s+){0,2}\p{Lu}\p{L}+/gu, '') : q.replace(/\bdas\s+(?!(?:im|in|am|an|auf|bei|mit|von|vor|zu|zum|zur|fuer|für|so|nicht|noch|genau|eigentlich|alles|denn|passiert|nun|jetzt)\b)\p{L}+\s+(?=\p{L})/gu, '');
const keysOf = q => [...new Set(words(q).filter(useful).flatMap(expand).map(stem))];
let person = null; // zuletzt erklärter Mensch, für «Wann lebte er?»
function quick(q, level) {
  q = (window.Fakten?.hochdeutsch(q) || q).replace(/^(?:kannst|könntest) du (?:mir )?(?:bitte )?(.*\d.*?) (?:aus)?rechnen[?!. ]*$/i, '$1');
  const who = person; person = null;
  if (who) {
    const f = fold(q), he = /\b(er|sie|ihn|ihm|ihr|sein|seine|ihre)\b/i;
    if (he.test(f) && f.split(/\s+/).length < 9 && /^(und )?(was|wie|wer|wann|wo|warum|wieso|woher|womit|wofuer|welche\w*)\b/.test(f) && !lookup(q).length) { const r = Fakten.find(f.replace(he, who.name)); if (r?.who) return quick(f.replace(he, who.name), level); person = who; return { html: `<p>Zu <b>${esc(who.name)}</b>:</p>`, online: () => online(who.src, keysOf(q), { src: who.src, ask: f }) }; }
  }
  q = q.replace(/\bsqrt\s*(?=[(\d])/gi, '√');
  q = q.replace(/\bleite(?:t|n|st)?\b(.*)\bab\b/i, 'ableiten $1');
  q = q.replace(/^(?:was ist |wie (?:heisst|lautet|ist) )?(?:das |die )?(?:element|chemische |chemisches )?(?:symbol|abkürzung|zeichen) (?:von|für) (?=\p{Lu}\p{Ll}+[?. ]*$)/iu, '');
  const f = fold(q);
  if (HELP.test(f)) return { html: HELPTEXT };
  if (HARM.test(f) && !/^(wann|wer|warum|wo)\b/.test(f)) return { html: '<p>Dabei helfe ich nicht, das ist gefährlich. Bei Vergiftungen hilft Tox Info Suisse rund um die Uhr: <a href="tel:145">145</a>.</p>' };
  if (test) { const a = checkTest(q); if (a) return a; test = null; }
  const kopf = window.Denken?.ask(q); if (kopf) return { html: kopf };
  const more = dig(q); if (more) return more;
  if (/rechenaufgabe|mathe?matik ?aufgabe|matheaufgabe|rechnen ueben|aufgaben? .{0,12}(mathe|rechnen)|kopfrechnen|^naechste aufgabe/.test(f) && !/hausaufgabe/.test(f)) return nextTask();
  if (/^(teste|quiz|frag|pruef)\w* (mich|mi)\b|^(quiz|abfragen)$|^mach (ein|mit mir ein) quiz|^(gib|gibst|stell|mach|hast|ich will|ich moechte|noch).{0,16}\b(\w*aufgaben?|uebungen?|frage|fragen)\b(?!.*haus)/.test(f) && !/hausaufgabe|\d/.test(f)) return nextTest(areaOf(f));
  if (/^(danke|merci|super|cool|ok|okay)\b/.test(f) && f.split(' ').length < 5) return { html: '<p>Gern! Was möchtest du als Nächstes wissen?</p>' + chips(last ? ['Teste mich in ' + AREA[last.s]] : ['Teste mich']) };
  const learn = window.Lernen?.ask(q); if (learn) return { html: learn };
  const eqn = burn(q) || balance(q); if (eqn) return { html: eqn };
  const alg = window.Algebra?.solve(q); if (alg) return { html: block(readable(alg)) + chips(topicOf(alg.k, alg.s)) };
  const calc = window.Formeln?.extra(q); if (calc) return { html: block(readable(calc)) + chips(topicOf(calc.k, calc.s)) };
  const sum = window.Rechner?.solve(q);
  if (sum) return { html: block({ ...readable(sum), s: 'mathe' }) };
  const mole = amount(q) || share(q) || atom(q) || compound(q); if (mole) return { html: mole };
  const task = window.Formeln?.solve(q); if (task) return { html: block(readable(task)) + chips(topicOf(task.k, task.s)) };
  // Ist der Begriff selbst gefragt, kommt der ganze Eintrag
  const bare = f.replace(/^(was|wer) (ist|sind|war|waren) ((der|die|das|ein|eine) )?|[?!. ]+$/g, '').trim(), fact = !literal(q) && !open().some(d => fold(d.title) === bare) && window.Fakten?.find(q);
  if (fact?.own && fold(fact.k) !== f) return quick(fact.k, level);
  if (fact) { last = byTitle(fact.k); person = fact.who || null; const src = fact.src || last.src; return { html: block({ s: last.s, title: fact.title, text: fact.text, note: '' }) + chips([last.title]), online: () => online(src, [], { src }) }; }
  const place = window.Laender?.find(q); if (place) { last = byTitle(place.k) || { title: place.title, src: place.src, s: place.s, names: [place.title], alias: [], text: place.text, note: place.note }; return { html: block(place) + (place.k ? deepOf(place.k) : ''), online: () => online(place.src, [], { src: place.src }) }; }
  const verb = window.Sprachen?.find(q); if (verb) return { html: block(verb) + chips(topicOf(verb.k, verb.s)) + `<p class="src">Nachschlagen: ${wikiLink(verb.src, verb.src + ' (Wikipedia)')}</p>` };
  const other = translate(q); if (other) return other;
  const known = SPECIAL.find(([re]) => re.test(f.replace(/[?!. ]+$/, ''))); if (known) { last = byTitle(known[1]); return { html: block(last) + `<p class="src">Nachschlagen: ${wikiLink(last.src, last.src.replace(/ \(.*\)$/, '') + ' (Wikipedia)')}</p>` }; }
  if (/^(der |die )?weltkriege?$/.test(f.replace(/[?!. ]+$/, ''))) return { html: ['Erster Weltkrieg', 'Zweiter Weltkrieg'].map(t => block(last = byTitle(t))).join('') };
  if (/was (kannst|weisst) du|wer bist du/.test(f)) return { html: `<p>Ich kenne ${open().length} Begriffe aus allen Gymi-Fächern, auch alle 118 Elemente. Das kann ich:</p>${steps(['Begriffe erklären und vergleichen. Unter «Genauer erklärt» stehen Zusammenhang, Beispiel, typische Fehler und bei grossen Themen ein Blick auf Uni-Niveau.', `Dir ${[...deeps().all.values()].filter(x => x.q).length} offene Prüfungsfragen mit Lösung stellen, zum Beispiel «Prüfungsfrage Chemie».`, 'Dich abfragen, zum Beispiel «Teste mich in Geschichte».', 'Rechnen mit Rechenweg: Brüche, Prozente, Dreisatz, Terme, Gleichungen, Geraden, Einheiten und Noten, später auch Ableitungen und Integrale.', 'Dir Rechenaufgaben stellen, immer mit neuen Zahlen.', 'Textaufgaben mit Formeln, zum Beispiel «Kraft bei 5 kg und 2 m/s²», und Formeln umstellen, zum Beispiel «E = m·c² nach m».', 'Chemie: molare Massen, Stoffmengen und Reaktionsgleichungen ausgleichen.', 'Kurze Fragen direkt beantworten: Wer hat das gemalt, erfunden oder geschrieben? Wie heiss, wie weit, wie viele?', 'Nachschlagen: alle Hauptstädte, die 26 Kantone, Verbformen in Englisch und Französisch.', 'Bei Wikipedia die passende Stelle suchen.', 'Einfaches Schweizerdeutsch verstehen.'])}<p>Ich bin keine künstliche Intelligenz und kann danebenliegen.</p>` + chips(['Teste mich', 'Prüfungsfrage Physik', 'Gib mir eine Rechenaufgabe', '(x + 3)² ausmultiplizieren', 'H2 + O2 → H2O', 'E = m·c² nach m umstellen', 'Wer hat die Mona Lisa gemalt?', 'Unterschied Bakterien und Viren']) };
  const chat = talk(f, level);
  if (chat) return { html: chat };
  const known2 = solved(q);
  if (known2) {
    const d = last = byTitle(known2.title), box = `<div class="hit" style="background-color:var(--${COLOR[d.s]})"><b>${esc(known2.q)}</b><p>${esc(known2.a)}</p></div>`, more = chips(related([d]).map(x => x.title));
    // Nennt die Frage den Begriff selbst und ist sie anders gemeint, zuerst den Begriff erklären: «Warum fliegt ein Flugzeug?»
    const own = fold(known2.q) !== f.trim() && terms(d.title).every(w => terms(q).some(k => eq(k, w)));
    return { html: own ? block(d) + '<p>Dazu passt diese Frage:</p>' + box + more : box + '<p>Das gehört zu diesem Begriff:</p>' + block(d) + more };
  }
  // Persönliche Sätze ohne Fachwort: nicht ins Netz schicken und keinen Fachtipp erzwingen
  const mood = /\bich (bin|fuehle|fuehl|habe|hab|will|mag|werde)\b|^(mir|mich) /.test(f) && !/^(was|wie|warum|wieso|wer|wo)\b/.test(f);
  const mass = /\bww ?[12]\b/.test(f) ? '' : molar(q);
  let list = pickTerms(q);
  // «Wer ist Roger Federer?»: ein Name, der nur zufällig wie ein Fachwort klingt, gehört ins Netz
  if (/^wer (ist|war|sind|waren) /.test(f) && /\p{Lu}\p{L}+ \p{Lu}\p{L}+[?!. ]*$/u.test(q) && list.length && list[0].cover < .51) list = [];
  if (!terms(q).length || (/^(mehr|genauer|noch mehr|weiter|ausfuehrlich)/.test(f) && !list.length)) {
    if (!last) return { html: '<p>Schreib mir ein Stichwort oder eine ganze Frage, zum Beispiel «Was ist eine Säure?».</p>' };
    return { html: `<p>Mehr zu ${esc(last.title)}:</p>` + chips(related([last]).map(d => d.title)), online: () => online(last.title, [], { src: last.src, long: true }) };
  }
  // Nachfrage zum letzten Begriff: «Wann lebte er?», «Wo findet das statt?»
  if (last && !list.length && !mention(q) && f.split(/\s+/).length < 9 && /^(und )?(was|wie|wer|wann|wo|warum|wieso|woher|welche\w*|wozu)\b/.test(f) && /\b(er|sie|es|das|dies\w*|dabei|davon|dafuer|damit|daran|darin|dort|da|ihn|ihm|ihr|sein|seine)\b/.test(fold(noun(q)).replace(/\b(gibt|geht) es\b|\bes (gibt|geht)\b|\b(ist|war|wird|sind) es (?=(im|in|auf|am|an|bis|bei|unter|ueber|vom|von|draussen)\b)/g, ''))) { const d = last; return { html: `<p>Zu <b>${esc(d.title)}</b>:</p>`, online: () => online(d.title, keysOf(q), { src: d.src, ask: f }) }; }
  // «Element 79», «Ordnungszahl 26»
  const no = /\b(?:element|ordnungszahl|protonen)\D{0,12}(\d{1,3})$|(\d{1,3}) protonen/.exec(f.replace(/[?!. ]+$/, ''));
  if (no && !mass) { const d = open().filter(d => d.el)[(no[1] || no[2]) - 1]; if (d) list = [{ d, cover: 1 }]; }
  // Elementsymbol allein: «Fe», «Was ist Na?»
  if (!list.length && !mass) { const w = q.trim().replace(/[A-Z][A-Za-z]*[\d₀-₉][\w₀-₉]*/g, t => code(t.normalize('NFKC'), q) ? ' ' : t).split(/[^\p{L}]+/u).filter(Boolean), d = open().find(d => d.el && w.some((x, n) => x === d.sym && (w.length === 1 || n > 0) && !STOP.has(x.toLowerCase()))); if (d) list = [{ d, cover: 1 }]; }
  const keys = keysOf(q), own = ownTips(keys, level).filter(d => !mood || d.s === 'mental' || d.s === 'style'), top = own[0];
  if (mood && !top && !list.length && !mass) return { html: '<p>Das verstehe ich nicht genau. Geht es um dich, findest du Übungen unter <a href="#mental">Mental</a>. Reden kannst du mit jemandem, dem du vertraust, oder rund um die Uhr mit Pro Juventute: <a href="tel:147">147</a>.</p><p>Geht es um die Schule, schreib mir ein Fachwort.</p>' };
  const feel = top && (top.s === 'mental' || top.s === 'style') && (mood || !(list.length && list[0].cover >= .5)) && !mass;
  // Treffer nur an einem Nebenwort: ein passender Tipp ist dann besser
  if (list.length === 1 && list[0].cover < .5 && top) list = [];
  if (feel) list = [];
  let said = !mass && !feel && (!top || (!list.length && terms(q).length > 1 && top.p < .8)) && (!list.length || (list.length < 2 && list[0].cover < .51)) ? mention(q) : null;
  if (said && list.length && !/more|uni/.test(said[0].k)) said = null;
  if (said) { last = byTitle(said[0].x.title); return { html: '<p>Das kommt in meinen Erklärungen vor:</p>' + said.map(h => `<div class="hit" style="background-color:var(--${COLOR[byTitle(h.x.title).s]})"><b>${esc(h.x.title)}</b><p>${esc(h.t)}</p></div>`).join('') + chips([...new Set(said.map(h => h.x.title))]), online: () => online(q.split(/[^\p{L}\p{N}]+/u).filter(w => useful(fold(w))).join(' '), keys, { search: true, ask: f }) }; }
  if (!list.length && !mass && !feel && (!top || terms(q).length === 1)) {
    const t = typo(q);
    if (t) { last = t.d; return { html: `<p>Meinst du <b>${esc(t.name)}</b>?</p>` + block(t.d) + chips(related([t.d]).map(d => d.title)), online: () => online(t.d.title, [], { src: t.d.src }) }; }
  }
  const found = list.map(h => h.d), wide = list.length === 1 && list[0].cover > .5 && /\b(genau|ausfuehrlich|detail\w*)\b|^(warum|wieso|weshalb|erklaer|wie (funktioniert|entsteht|entstehen|laeuft|wirkt|geht))/.test(f);
  if (found.length) last = found[0];
  const asked = /molar|molmasse|g\/mol/.test(f); // nur nach der Masse gefragt: Rechnung zuerst
  let html = asked ? mass : '';
  if (found.length) html += (list[0].cover < .51 && !own.length ? '<p>Vielleicht hilft dir das:</p>' : '') + found.map(d => block(d, wide)).join('');
  if (!asked) html += mass;
  const sheet = window.Formeln?.find(q);
  if (sheet && (/\bformeln?\b/.test(f) || !found.length)) html += block({ s: sheet.s, title: 'Formeln: ' + sheet.k, text: sheet.list.join('<br>'), note: 'Schreib mir die Werte mit Einheiten, dann rechne ich es vor.' });
  // Neben einem sicheren Begriff nur ein Tipp aus demselben Fach, der wirklich davon handelt
  const tips = own.filter(d => !found.length || (d.title !== 'Wusstest du?' && d.s === found[0].s && d.p > .8)).slice(0, found.length ? 1 : 2);
  if (tips.length && found.length < 2 && !mass) html += `<p>${found.length ? 'Aus deinen Tipps:' : 'Dazu habe ich etwas in deinen Tipps:'}</p>` + tips.map(d => `<div class="hit" style="background-color:var(--${d.s})"><b>${esc(d.title)}</b><p>${esc(d.text)}</p>${d.ex ? `<p><b>Übung:</b> ${esc(d.ex)}</p>` : ''}</div>`).join('');
  // Persönliches (Mental, Style) geht nicht ins Netz, wenn ein eigener Tipp passt
  if (feel) return { html: html + `<p class="src">Nachschlagen: ${top.url ? link(top.url, top.src) : wikiLink(top.src, top.src.replace(/ \(.*\)$/, '') + ' (Wikipedia)')}</p>` };
  const plain = q.split(/[^\p{L}\p{N}]+/u).filter(w => useful(fold(w))).join(' ');
  if (found.length > 1) return { html: html + `<p class="src">Nachschlagen: ${found.map(d => wikiLink(d.src, d.src.replace(/ \(.*\)$/, ''))).join(' ')}</p>` };
  if (mass) return { html: html + (found.length ? `<p class="src">Nachschlagen: ${wikiLink(found[0].src, found[0].src.replace(/ \(.*\)$/, '') + ' (Wikipedia)')}</p>` : '') };
  html += chips(related(found).map(d => d.title));
  const sure = found.length && list[0].cover > .5;
  return { html, online: () => online(plain, keys, sure ? { src: found[0].src, ask: f, names: found[0].names.join(' ') } : found.length ? { search: true, ask: f } : top && !top.url ? { src: top.src, search: true, ask: f } : { search: true, ask: f }) };
}

// Ergänzung von Wikipedia. opt.src = bekannter Artikel, opt.search = zusätzlich suchen, opt.ask = Frage für die passende Stelle, opt.long = ausführlich
async function online(plain, keys, opt) {
  const quote = (hit, title) => hit ? `<p>Passende Stelle im Artikel${hit.head ? `, Abschnitt «${esc(hit.head)}»` : ''}:</p><div class="hit web"><b>${esc(title)}</b><p>${esc(hit.text)}</p><p>${wikiLink(title, 'Ganzen Artikel auf Wikipedia lesen')}</p></div>` : '';
  try {
    if (opt.long || (opt.src && opt.ask && !opt.search)) {
      const parts = await article(opt.src), name = opt.src.replace(/ \(.*\)$/, ''), hit = opt.long ? null : passage(parts, keys, opt.ask, name + ' ' + (opt.names || plain)), intro = shorten(parts[0].text, opt.long ? 900 : 260);
      if (!hit && !intro) return online(plain, keys, { search: true, ask: opt.ask }); // falscher Titel oder mehrdeutig: suchen
      if (hit) return quote(hit, opt.src) + web(plain);
      const heads = opt.long ? parts.filter(p => p.top).slice(0, 8) : [];
      return `<p>Online dazu:</p><div class="hit web"><b>${esc(opt.src)}</b><p>${esc(intro)}</p><p>${wikiLink(opt.src, 'Ganzen Artikel auf Wikipedia lesen')}</p></div>${heads.length ? `<p class="src">Abschnitte: ${heads.map(p => link(WIKI + 'index.php?title=' + encodeURIComponent(opt.src) + '#' + encodeURIComponent(p.head.replace(/ /g, '_')), p.head)).join(' ')}</p>` : ''}` + web(plain);
    }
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
    // Erst im besten Artikel nach der genauen Stelle suchen, sonst seine Einleitung zeigen
    let hit = null; if (best && opt.ask && (keys.length > 1 || KIND.some(([re]) => re.test(opt.ask)))) try { hit = passage(await article(best.title), keys, opt.ask, best.title); } catch { /* Einleitung genügt */ }
    let html = hit ? quote(hit, best.title) : best ? `<p>${sure ? 'Online dazu:' : 'Ich bin nicht sicher, aber das könnte passen:'}</p><div class="hit web"><b>${esc(best.title)}</b><p>${esc(best.text)}</p><p>${wikiLink(best.title, 'Ganzen Artikel auf Wikipedia lesen')}</p></div>`
      : opt.src ? `<p class="src">Nachschlagen: ${wikiLink(opt.src, opt.src.replace(/ \(.*\)$/, '') + ' (Wikipedia)')}</p>` : '<p>Online habe ich dazu nichts gefunden. Versuch es mit einem einzelnen Stichwort.</p>';
    if (more.length) html += `<p class="src">Auch möglich: ${more.map(p => wikiLink(p.title)).join(' ')}</p>`;
    return html + web(plain);
  } catch {
    return `<p>${navigator.onLine === false ? 'Du bist gerade offline.' : 'Wikipedia antwortet mir gerade nicht.'} Hier geht es direkt weiter: ${wikiLink(opt.src || plain, 'auf Wikipedia suchen')}</p>` + web(plain);
  }
}
async function answer(q, level) { const a = quick(q, level); return a.html + (a.online ? await a.online() : ''); }

async function ask(q) {
  q = q.trim(); if (!q) return;
  $('frage').value = '';
  say('me', `<p>${esc(q)}</p>`);
  let a;
  try { a = quick(q, window.levelNow?.()); } catch { a = { html: '<p>Da ist etwas schiefgelaufen. Frag mich bitte nochmals.</p>' }; }
  if (a.ok) window.burst?.($('askbot').querySelector('button'));
  say('bot' + (a.online ? ' wait' : ''), a.html + (a.online ? '<p class="load">Ich suche online weiter …</p>' : ''));
  const at = log.length - 1, show = () => { if (!$('v-fragen').hidden && at === log.length - 1) $('chat').children[at - 1]?.scrollIntoView({ block: 'start' }); };
  show();
  // Inzwischen darf schon die nächste Frage kommen: Die Ergänzung landet bei ihrer eigenen Antwort
  if (a.online) { const more = await a.online().catch(() => web(q)); log[at] = { who: 'bot', html: a.html + more }; draw(); if (!a.html) show(); }
}
$('askbot').onsubmit = e => { e.preventDefault(); $('frage').blur(); ask($('frage').value); };
$('asks').innerHTML = START.map(q => `<button type="button">${q}</button>`).join('');
$('asks').onclick = e => { const b = e.target.closest('button'); if (b) ask(b.textContent); };
log.push({ who: 'bot', html: `<p>Hoi! Ich kenne über ${Math.floor(Object.values(WISSEN).reduce((n, t) => n + t.trim().split('\n').length, 118) / 50) * 50} Begriffe aus allen Gymi-Fächern. Frag mich etwas, lass mich rechnen oder schreib «Teste mich».</p>` });
draw();
document.addEventListener('click', e => { const b = e.target.closest('[data-ask]'); if (b) ask(b.dataset.ask); });
// Themenliste zum Stöbern, erst beim Aufklappen gefüllt
$('topics').innerHTML = Object.keys(AREA).map(s => `<details data-area="${s}"><summary><i style="background-color:var(--${COLOR[s]})"></i><span>${AREA[s]}</span><small>${WISSEN[s].trim().split('\n').length}</small></summary><div class="chips"></div></details>`).join('');
$('topics').addEventListener('toggle', e => {
  const box = e.target.querySelector('.chips'); if (!e.target.open || box.innerHTML) return;
  box.outerHTML = chips(open().filter(d => d.s === e.target.dataset.area && !d.el).map(d => d.title).sort((a, b) => a.localeCompare(b, 'de')));
}, true);
window.Bot = { prepare, ready: () => !!asks, deepTip, deepOf, deeps, solved, mention, draw, ask, answer, quick, open, usable, question, byTitle, area: s => AREA[s], color: s => COLOR[s] };
}
