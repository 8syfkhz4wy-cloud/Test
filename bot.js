// Lernbot: sucht zuerst in den eigenen Tipps, dann live bei Wikipedia, und verlinkt zur Quelle.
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

const START = ['Was ist Osmose?', 'Wie funktioniert Fotosynthese?', 'Was ist ein Logarithmus?', 'Warum ist der Himmel blau?', 'Ich bin nervös vor der Prüfung'];
const log = [];
let busy = false;
const say = (who, html) => { log.push({ who, html }); draw(); };
function draw() {
  $('chat').innerHTML = log.map(m => `<div class="msg ${m.who}">${m.html}</div>`).join('');
  $('asks').hidden = log.length > 1;
}
const web = q => `<p class="src">Weitersuchen: ${link('https://de.serlo.org/search?q=' + encodeURIComponent(q), 'Serlo')} ${link('https://duckduckgo.com/?kp=1&kl=ch-de&q=' + encodeURIComponent(q), 'im Internet')}</p>`;

async function answer(q, level) {
  const f = fold(q);
  if (HELP.test(f)) return HELPTEXT;
  if (/^(danke|merci|super|cool)\b/.test(f)) return '<p>Gern! Was möchtest du als Nächstes wissen?</p>';
  const keys = [...new Set(words(q).filter(useful).flatMap(expand).map(stem))];
  if (!keys.length) return '<p>Schreib mir ein Stichwort oder eine ganze Frage, zum Beispiel «Was ist eine Säure?».</p>';
  const plain = q.split(/[^\p{L}\p{N}]+/u).filter(w => useful(fold(w))).join(' ');
  const own = ownTips(keys, level), top = own[0];
  let html = own.map((d, n) => { return `${n ? '' : '<p>Dazu habe ich etwas in deinen Tipps:</p>'}<div class="hit" style="background:var(--${d.s})"><b>${d.title}</b><p>${d.text}</p>${d.ex ? `<p><b>Übung:</b> ${d.ex}</p>` : ''}</div>`; }).join('');
  // Persönliches (Mental, Style) geht nicht ins Netz, wenn ein eigener Tipp passt
  if (top && (top.s === 'mental' || top.s === 'style')) return html + `<p class="src">Nachschlagen: ${top.url ? link(top.url, top.src) : wikiLink(top.src, top.src.replace(/ \(.*\)$/, '') + ' (Wikipedia)')}</p>`;
  try {
    // Artikel direkt nachschlagen und zugleich suchen: Fällt eines aus, trägt das andere
    const title = top && !top.url ? top.src : keys.length === 1 ? plain[0].toUpperCase() + plain.slice(1) : '';
    const find = () => wiki('generator=search&gsrlimit=5&gsrsearch=' + encodeURIComponent(plain));
    const res = await Promise.allSettled([
      title ? wiki('titles=' + encodeURIComponent(title)) : [],
      find().catch(() => new Promise(ok => setTimeout(ok, 1500)).then(find))
    ]);
    const [exact, found] = res.map(x => x.value || []);
    if (res[1].reason && !exact.length) throw res[1].reason;
    const list = [...exact, ...(keys.length > 1 ? rank(found, keys) : found)].filter((p, i, a) => a.findIndex(x => x.title === p.title) === i);
    const best = list.find(p => p.text), sure = best && (exact.includes(best) || keys.length === 1 || best.v > .5), more = list.filter(p => p !== best).slice(0, 3);
    if (best) html += `<p>${!sure ? 'Ich bin nicht sicher, aber das könnte passen:' : own.length ? 'Und online:' : 'Das habe ich online gefunden:'}</p><div class="hit web"><b>${esc(best.title)}</b><p>${esc(best.text)}</p><p>${wikiLink(best.title, 'Ganzen Artikel auf Wikipedia lesen')}</p></div>`;
    else html += `<p>${own.length ? 'Online habe ich dazu keinen passenden Artikel gefunden.' : 'Dazu habe ich nichts gefunden. Versuch es mit einem einzelnen Stichwort.'}</p>`;
    if (more.length) html += `<p class="src">Auch möglich: ${more.map(p => wikiLink(p.title)).join(' ')}</p>`;
  } catch {
    html += `<p>${navigator.onLine === false ? 'Du bist gerade offline.' : 'Wikipedia antwortet mir gerade nicht.'} Hier geht es direkt weiter: ${wikiLink(top && !top.url ? top.src : plain, 'auf Wikipedia suchen')}</p>`;
  }
  return html + web(plain);
}
async function ask(q) {
  q = q.trim(); if (!q || busy) return;
  busy = true;
  say('me', `<p>${esc(q)}</p>`); say('bot wait', '<p>Ich suche …</p>');
  $('frage').value = '';
  let html;
  try { html = await answer(q, window.levelNow?.()); } catch { html = '<p>Da ist etwas schiefgelaufen. Frag mich bitte nochmals.</p>'; }
  log.pop(); busy = false; say('bot', html);
  if (!$('v-fragen').hidden) $('chat').children[log.length - 2].scrollIntoView({ block: 'start' });
}
$('askbot').onsubmit = e => { e.preventDefault(); $('frage').blur(); ask($('frage').value); };
$('asks').innerHTML = START.map(q => `<button type="button">${q}</button>`).join('');
$('asks').onclick = e => { const b = e.target.closest('button'); if (b) ask(b.textContent); };
log.push({ who: 'bot', html: '<p>Hoi! Frag mich etwas zu Mathe, Chemie, Bio, Physik oder zu Prüfungsstress. Ich suche in deinen Tipps und online und zeige dir, wo du es nachlesen kannst.</p>' });
draw();
window.Bot = { draw, answer };
}
