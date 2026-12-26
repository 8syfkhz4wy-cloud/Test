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
const ALIAS = [[/^mitternachtsformel|^abc-?formel/, 'quadratische gleichung'], [/^mutig/, 'mut'], [/^selbst(bewusst|sicher|vertrau)/, 'selbstbewusstsein'], [/^photosynth/, 'fotosynthese'], [/^(aufgeregt|nervoes|nervos)/, 'nervositaet'], [/^(aufschieb|prokrastin)/, 'prokrastination'], [/^(schiebe|schieb|verschieb)/, 'prokrastination'], [/^pickel/, 'akne']];
const expand = w => { const a = ALIAS.find(([re]) => re.test(w)); return a ? a[1].split(' ') : [w]; };
const useful = w => (w.length > 2 || /\d|^ph$/.test(w)) && !STOP.has(w);

// Trefferliste der eigenen Tipps: Titel und Quelle zählen mehr als der Text
let index = null;
const bag = x => [...new Set(words(x).filter(useful).map(stem))];
const build = () => [
  ...Object.keys(TIPS).flatMap(s => TIPS[s].map((t, i) => {
    const [src, url] = QUELLEN[s][i].split('§');
    return { s, src, url, title: t[1], text: t[2], ex: s === 'mental' ? t[3] : '', level: TIPS[s].length === 56 ? +(i >= 28) : null, f: [[5, bag(t[1])], [5, bag(src)], [3, bag(t[0])], [2, bag(t.slice(2).join(' '))]] };
  })),
  ...Object.entries(WUSSTEST).flatMap(([k, list]) => list.map(([text, src]) => ({ s: k === 'natur' ? 'biologie' : 'mental', src, title: 'Wusstest du?', text, ex: '', level: null, f: [[5, bag(src)], [3.5, bag(text)]] })))
];
const same = (a, b) => a === b || (a.length > 4 && b.length > 4 && ((a.startsWith(b) && b.length > a.length * .6) || b.startsWith(a))) || (a.length > 5 && b.includes(a));
function ownTips(keys, level) {
  if (!keys.length) return [];
  index ||= build();
  const hit = index.map(d => keys.map(k => Math.max(0, ...d.f.map(([w, bag]) => bag.some(b => same(k, b)) ? w : 0))));
  const rare = keys.map((_, n) => { const c = hit.filter(h => h[n]).length; return c ? Math.log(1 + index.length / c) : 4; });
  const all = rare.reduce((a, b) => a + b, 0) * 5;
  return index.map((d, n) => ({ ...d, p: hit[n].reduce((a, w, k) => a + w * rare[k], 0) / all + (d.level === (level || 0) ? .02 : 0) }))
    .filter(d => d.p > .5).sort((a, b) => b.p - a.p).slice(0, 2);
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

const START = ['Unterschied Mitose und Meiose', 'Warum schwimmt Eis?', 'Molare Masse von H2SO4', 'Was ist Natrium?', 'Ohmsches Gesetz', 'Ich bin nervös vor der Prüfung'];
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
    hits.push({ d, got: best.got, cover: (best.got.length + inText * .5) / keys.length, v: best.got.length + inText * .5 - best.n * .01 - (d.el ? .02 : 0) });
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
    for (const d of open()) d.names.forEach((n, i) => { const w = terms(n); if (w.length !== 1 || w[0].length < 5) return; const e = dist(k, w[0], max); if (e <= max && (!best || e < best.e)) best = { d, e, name: n }; });
  }
  return best;
}
// Molare Masse: H2SO4, Ca(OH)2, CuSO4 …
const FORMULA = { wasser: 'H2O', kochsalz: 'NaCl', natriumchlorid: 'NaCl', kohlenstoffdioxid: 'CO2', kohlendioxid: 'CO2', glucose: 'C6H12O6', glukose: 'C6H12O6', traubenzucker: 'C6H12O6', ethanol: 'C2H6O', methan: 'CH4', ammoniak: 'NH3', salzsaeure: 'HCl', schwefelsaeure: 'H2SO4', salpetersaeure: 'HNO3', essigsaeure: 'C2H4O2', natronlauge: 'NaOH', natriumhydroxid: 'NaOH', kalk: 'CaCO3', calciumcarbonat: 'CaCO3', sauerstoff: 'O2', stickstoff: 'N2', wasserstoff: 'H2', chlorgas: 'Cl2' };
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
  return `<div class="hit" style="background:var(--chemie)"><b>Molare Masse von ${sub(f)}: ${sum.toFixed(2)} g/mol</b><p>${Object.entries(c).map(([k, n]) => `${n} · ${MASS[k]} (${k})`).join(' + ')}</p><p>1 Mol ${sub(f)} wiegt also rund ${sum.toFixed(1)} g.</p></div>`;
}
const block = d => `<div class="hit" style="background:var(--${COLOR[d.s]})"><b>${d.title}</b><p>${d.text}</p>${d.note ? `<p class="note">${d.note}</p>` : ''}</div>`;
// Verwandte Begriffe: Einträge, deren Name im Text vorkommt
function related(list) {
  // nur Hauptwörter, sonst wird aus «strömt» der elektrische Strom
  const body = [...new Set(list.flatMap(d => terms((d.text + ' ' + d.note).replace(/(^|[.:] )\S+/g, ' ').split(/[^\p{L}-]+/u).filter(w => /^\p{Lu}/u.test(w)).join(' '))))], out = [];
  for (const d of open()) if (!d.el && !list.includes(d) && out.length < 4 && d.alias.slice(0, 2).some(a => a.length === 1 && a[0].length > 3 && body.some(w => eq(w, a[0])))) out.push(d);
  return out;
}
const chips = list => list.length ? `<div class="chips">${list.map(d => `<button type="button" data-ask="${esc(d)}">${esc(d)}</button>`).join('')}</div>` : '';

const HARM = /(bombe|sprengstoff|sprengsatz|giftgas|molotow|drogen|crystal|gift).{0,30}(bau|bastel|herstell|mach|misch|koch)|(bau|bastel|herstell|misch|koch).{0,30}(bombe|sprengstoff|sprengsatz|giftgas|molotow|drogen|crystal|gift)/;
let last = null; // letzter Begriff, für Nachfragen wie «mehr»

// Sofortige Antwort ohne Netz: { html, online: Funktion für die Ergänzung oder null }
function quick(q, level) {
  q = q.replace(/\bleite(?:t|n|st)?\b(.*)\bab\b/i, 'ableiten $1');
  const f = fold(q);
  if (HELP.test(f)) return { html: HELPTEXT };
  if (HARM.test(f)) return { html: '<p>Dabei helfe ich nicht, das ist gefährlich. Bei Vergiftungen hilft Tox Info Suisse rund um die Uhr: <a href="tel:145">145</a>.</p>' };
  if (/^(danke|merci|super|cool)\b/.test(f)) return { html: '<p>Gern! Was möchtest du als Nächstes wissen?</p>' };
  if (/was (kannst|weisst) du|wer bist du/.test(f)) return { html: `<p>Ich kenne ${open().length} Begriffe aus Biologie, Chemie, Physik, Erde und Weltall und Mathematik, auch alle 118 Elemente. Ich vergleiche Begriffe, rechne molare Massen aus und suche bei Wikipedia. Ich bin keine künstliche Intelligenz und löse keine Hausaufgaben.</p>` };
  const mass = molar(q);
  let list = pickTerms(q);
  if (!terms(q).length || (/^(mehr|genauer|noch mehr|weiter|ausfuehrlich)/.test(f) && !list.length)) {
    if (!last) return { html: '<p>Schreib mir ein Stichwort oder eine ganze Frage, zum Beispiel «Was ist eine Säure?».</p>' };
    return { html: `<p>Mehr zu ${esc(last.title)}:</p>` + chips(related([last]).map(d => d.title)), online: () => online(last.title, [], { src: last.src }) };
  }
  // Elementsymbol allein: «Fe», «Was ist Na?»
  if (!list.length && !mass) { const w = q.trim().split(/[^\p{L}]+/u).filter(Boolean), d = open().find(d => d.el && w.some((x, n) => x === d.sym && (w.length === 1 || n > 0) && !STOP.has(x.toLowerCase()))); if (d) list = [{ d, cover: 1 }]; }
  const keys = [...new Set(words(q).filter(useful).flatMap(expand).map(stem))], own = ownTips(keys, level), top = own[0];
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
  const tips = own.filter(d => !found.length || (d.title !== 'Wusstest du?' && d.p > .7)).slice(0, found.length ? 1 : 2);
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
  say('bot' + (a.online ? ' wait' : ''), a.html + (a.online ? '<p class="load">Ich suche online weiter …</p>' : ''));
  const show = () => { if (!$('v-fragen').hidden) $('chat').children[log.length - 2]?.scrollIntoView({ block: 'start' }); };
  show();
  if (a.online) { const more = await a.online(); log[log.length - 1] = { who: 'bot', html: a.html + more }; draw(); if (!a.html) show(); }
  busy = false;
}
$('askbot').onsubmit = e => { e.preventDefault(); $('frage').blur(); ask($('frage').value); };
$('asks').innerHTML = START.map(q => `<button type="button">${q}</button>`).join('');
$('asks').onclick = e => { const b = e.target.closest('button'); if (b) ask(b.textContent); };
log.push({ who: 'bot', html: '<p>Hoi! Ich kenne fast 400 Begriffe aus Bio, Chemie, Physik, Erde und Weltall und Mathe. Frag nach einem Begriff, einem Element oder einem Vergleich. Auch bei Prüfungsstress habe ich Tipps.</p>' });
draw();
document.addEventListener('click', e => { const b = e.target.closest('[data-ask]'); if (b) ask(b.dataset.ask); });
// Themenliste zum Stöbern, erst beim Aufklappen gefüllt
$('topics').innerHTML = Object.keys(AREA).map(s => `<details data-area="${s}"><summary>${AREA[s]}</summary><div class="chips"></div></details>`).join('');
$('topics').addEventListener('toggle', e => {
  const box = e.target.querySelector('.chips'); if (!e.target.open || box.innerHTML) return;
  box.outerHTML = chips(open().filter(d => d.s === e.target.dataset.area && !d.el).map(d => d.title).sort((a, b) => a.localeCompare(b, 'de')));
}, true);
window.Bot = { draw, answer, quick, open };
}
