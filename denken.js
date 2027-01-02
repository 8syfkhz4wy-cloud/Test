// Denken: Training für Logik und Allgemeinbildung. Die Aufgaben erscheinen über die Bedienung von ueben.js.
// Jeder Generator bekommt die Stufe 1 bis 5 und gibt eine Aufgabe zurück (Aufbau siehe ueben.js). Rätsel werden durchgerechnet, bis genau eine Lösung bleibt.
{
const $ = id => document.getElementById(id), esc = Satz.esc;
let rnd = Math.random; // für das Rätsel des Tages durch eine feste Folge ersetzt
const samen = n => { let a = Math.imul(n, 2654435761) >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const fest = (n, f) => { const old = rnd; rnd = samen(n); try { return f(); } finally { rnd = old; } };
const R = (a, b) => a + Math.floor(rnd() * (b - a + 1)), pick = l => l[R(0, l.length - 1)];
const mix = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = R(0, i); [l[i], l[j]] = [l[j], l[i]]; } return l; };
const z = n => String(n).replace('-', '−'), und = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' und ' + l[l.length - 1];
const NAMEN = ['Lea', 'Tim', 'Noa', 'Mia', 'Jan', 'Sara', 'Luca', 'Eva', 'Ben', 'Nina', 'Finn', 'Zoe'];
const perms = n => n === 1 ? [[0]] : perms(n - 1).flatMap(p => Array.from({ length: n }, (_, i) => [...p.slice(0, i), n - 1, ...p.slice(i)]));

// ---- Zahlenreihen ----
const reihe = (l, a, s) => ({ q: `Wie geht die Reihe weiter? **${l.map(z).join(', ')}, ?**`, a, s });
const baue = (n, f) => { const l = []; for (let i = 0; i < n; i++) l.push(f(i, l)); return l; };
const abst = l => 'Abstände: ' + l.slice(1).map((x, i) => (x - l[i] < 0 ? '−' : '+') + Math.abs(x - l[i])).join(', ');
const teil = (l, ...s) => reihe(l.slice(0, -1), l[l.length - 1], s);
const PRIM = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41];
const REIHEN = [
  [() => { const d = pick([3, 4, 6, 7, 8, 9, -3, -4, -6]), a = R(1, 20) + (d < 0 ? 40 : 0), l = baue(6, i => a + i * d); return teil(l, abst(l.slice(0, -1)), `Immer ${d < 0 ? 'minus' : 'plus'} ${Math.abs(d)}`); },
    () => { const k = pick([2, 3]), a = R(1, 5), l = baue(6, i => a * k ** i); return teil(l, 'Die Abstände wachsen schnell, also wird malgenommen.', `Immer mal ${k}`); },
    () => { const l = baue(6, i => pick([1]) * 2 ** (R(0, 0) + 8 - i)); const k = R(1, 3), m = l.map(x => x * k); return teil(m, 'Jede Zahl ist halb so gross wie die vorige.', 'Immer durch 2'); }],
  [() => { const a = R(1, 12), d = R(1, 5), e = R(1, 3), l = baue(6, (i, l) => i ? l[i - 1] + d + (i - 1) * e : a); return teil(l, abst(l.slice(0, -1)), `Der Abstand wächst jedes Mal um ${e}.`); },
    () => { const a = R(5, 20), p = R(5, 9), m = R(2, 4), l = baue(7, (i, l) => i ? l[i - 1] + (i % 2 ? p : -m) : a); return teil(l, abst(l.slice(0, -1)), `Abwechselnd plus ${p} und minus ${m}`); },
    () => { const c = pick([0, 1, 2, -1, 3]), n = R(1, 4), l = baue(6, i => (n + i) ** 2 + c); return teil(l, abst(l.slice(0, -1)), c ? `Quadratzahlen ${c < 0 ? 'minus' : 'plus'} ${Math.abs(c)}: ${n}² ${c < 0 ? '−' : '+'} ${Math.abs(c)} = ${z(l[0])}` : 'Das sind die Quadratzahlen.'); }],
  [() => { const k = pick([2, 3]), c = pick([1, 2, 3, -1, -2]), a = R(3, 6), l = baue(6, (i, l) => i ? l[i - 1] * k + c : a); return teil(l, abst(l.slice(0, -1)), `Immer mal ${k}, dann ${c < 0 ? 'minus' : 'plus'} ${Math.abs(c)}`); },
    () => { const a = R(1, 9), b = R(20, 40), d = R(2, 6), e = R(2, 5), l = baue(8, i => i % 2 ? b - (i >> 1) * e : a + (i >> 1) * d); return teil(l, 'Hier stecken zwei Reihen ineinander: Schau nur jede zweite Zahl an.', `Die eine steigt um ${d}, die andere sinkt um ${e}.`); },
    () => { const a = R(1, 5), b = R(2, 7), l = baue(7, (i, l) => i < 2 ? [a, b][i] : l[i - 1] + l[i - 2]); return teil(l, `Probier, ob die vorigen Zahlen zusammen die nächste geben: ${l[0]} + ${l[1]} = ${l[2]}`, 'Jede Zahl ist die Summe der beiden davor.'); }],
  [() => { const a = R(1, 5), c = R(1, 5), l = baue(8, (i, l) => i ? i % 2 ? l[i - 1] * 2 : l[i - 1] + c : a); return teil(l, abst(l.slice(0, -1)), `Abwechselnd mal 2 und plus ${c}`); },
    () => { const a = R(1, 9), d = R(1, 3), l = baue(7, (i, l) => i ? l[i - 1] + d * 2 ** (i - 1) : a); return teil(l, abst(l.slice(0, -1)), 'Die Abstände verdoppeln sich.'); },
    () => { const c = pick([0, 1, -1, 2]), l = baue(6, i => (i + 1) ** 3 + c); return teil(l, 'Denk an 1, 8, 27, 64.', c ? `Kubikzahlen ${c < 0 ? 'minus' : 'plus'} ${Math.abs(c)}` : 'Das sind die Kubikzahlen: 1³, 2³, 3³ und so weiter.'); },
    () => { const i0 = pick([0, 1, 2, 4, 5]), l = PRIM.slice(i0, i0 + 7); // 7, 11, 13, 17, 19, 23 sähe nach abwechselnd +4, +2 aus
      return teil(l, 'Durch welche Zahlen lassen sie sich teilen?', 'Es sind Primzahlen: nur durch 1 und sich selber teilbar.'); }],
  [() => { const a = R(1, 3), l = baue(6, (i, l) => i ? l[i - 1] * (i + 1) : a); return teil(l, 'Teil jede Zahl durch die vorige.', 'Mal 2, mal 3, mal 4, mal 5, mal 6'); },
    () => { const a = R(1, 3), b = R(1, 3), c = R(1, 4), l = baue(8, (i, l) => i < 3 ? [a, b, c][i] : l[i - 1] + l[i - 2] + l[i - 3]); return teil(l, `Nimm drei Zahlen zusammen: ${l[0]} + ${l[1]} + ${l[2]} = ${l[3]}`, 'Jede Zahl ist die Summe der drei davor.'); },
    () => { const a = R(2, 6), l = baue(7, (i, l) => i ? l[i - 1] + PRIM[i - 1] : a); return teil(l, abst(l.slice(0, -1)), 'Die Abstände sind die Primzahlen 2, 3, 5, 7, 11, 13.'); },
    () => { const l0 = R(1, 4), a = R(3, 9), d = R(3, 7), l = baue(9, i => i % 2 ? a + (i >> 1) * d : l0 * 2 ** (i >> 1)); return teil(l, 'Hier stecken zwei Reihen ineinander: Schau nur jede zweite Zahl an.', `Die erste verdoppelt sich, die zweite steigt um ${d}.`); },
    () => { const c = R(1, 3), l = baue(6, i => (i + 1) * (i + 2) + c - 1); return teil(l, abst(l.slice(0, -1)), `Die Abstände wachsen immer um 2. Bausteine: 1 · 2, 2 · 3, 3 · 4${c > 1 ? `, dazu jedes Mal ${c - 1}` : ''}`); }]
];

// ---- Muster ergänzen ----
const FORM = ['Kreis', 'Quadrat', 'Dreieck', 'Raute', 'Kreuz'], PL = ['Kreise', 'Quadrate', 'Dreiecke', 'Rauten', 'Kreuze'], FUELL = ['leer', 'mit Kern', 'voll'], ORT = ['oben links', 'oben rechts', 'unten rechts', 'unten links'];
const UMRISS = ['M12 0A12 12 0 1 1-12 0 12 12 0 0 1 12 0z', 'M-11-11H11V11H-11z', 'M0-13L13 10H-13z', 'M0-14L11 0 0 14-11 0z', 'M-4-12H4V-4H12V4H4V12H-4V4H-12V-4H-4z'];
const figur = ({ f, n, v, p }) => { const s = [0, 1.5, .92, .66][n], x = [0, [0], [-14, 14], [-19, 0, 19]][n];
  return x.map(x => `<g transform="translate(${x} 0) scale(${s})"><path d="${UMRISS[f]}" stroke="#fff1f7" stroke-width="${2.2 / s}" fill="${v === 2 ? '#ff86bb' : 'none'}"/>${v === 1 ? `<path d="${UMRISS[f]}" transform="scale(.42)" fill="#ff86bb" stroke="none"/>` : ''}</g>`).join('') + (p == null ? '' : `<circle cx="${[-25, 25, 25, -25][p]}" cy="${[-25, -25, 25, 25][p]}" r="4.500" fill="#ffe08a" stroke="none"/>`); };
const sag = o => `${o.n === 1 ? '1 ' + FORM[o.f] : o.n + ' ' + PL[o.f]}, ${FUELL[o.v]}${o.p == null ? '' : `, Punkt ${ORT[o.p]}`}`;
const feld = (zelle, i, w = 66) => `<g transform="translate(${8 + w / 2 + (i % 3) * (w + 6)} ${8 + w / 2 + (i / 3 | 0) * (w + 6)})"><rect x="${-w / 2}" y="${-w / 2}" width="${w}" height="${w}" rx="10" fill="#3b1650" stroke="#5b2f70"/>${zelle}</g>`;
const neun = (l, mal) => [230, () => `<g transform="translate(55 0)">${l.map((c, i) => feld(i === 8 ? '<text y="11" text-anchor="middle" font-size="32" font-weight="700" fill="#ffe08a">?</text>' : mal(c), i)).join('')}</g>`];
const klein = inhalt => `<svg viewBox="-34 -34 68 68" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">${inhalt}</svg>`;
const REGEL = { c: [(r, c) => c, 'ändert sich von links nach rechts, in jeder Zeile gleich'], r: [(r, c) => r, 'ändert sich von oben nach unten, in jeder Spalte gleich'], l: [(r, c) => (r + c) % 3, 'kommt in jeder Zeile und jeder Spalte genau einmal vor'], m: [(r, c) => (r + 2 * c) % 3, 'kommt in jeder Zeile und jeder Spalte genau einmal vor'] };
function muster(st) {
  if (st > 3 && R(0, 1)) return linien();
  const [cr, rc] = mix(['c', 'r']), [l, m] = mix(['l', 'm']);
  const plan = [0, { f: cr, v: rc }, { f: pick(['l', 'm']), v: cr }, { f: l, v: m }, { f: l, v: m, n: cr }, { f: l, v: m, n: pick(['l', 'm']), p: cr }][st];
  const w = { f: mix([0, 1, 2, 3, 4]).slice(0, 3), v: mix([0, 1, 2]), n: mix([1, 2, 3]), p: mix([0, 1, 2, 3]).slice(0, 3) }, fix = { f: 0, v: 0, n: R(1, 2), p: null };
  const zelle = (r, c) => Object.fromEntries(['f', 'n', 'v', 'p'].map(k => [k, plan[k] ? w[k][REGEL[plan[k]][0](r, c)] : fix[k]]));
  const all = Array.from({ length: 9 }, (_, i) => zelle(i / 3 | 0, i % 3)), ok = all[8], text = new Map([[sag(ok), ok]]);
  const keys = Object.keys(plan); for (let i = 0; text.size < 4 && i < 200; i++) { const o = { ...ok }; for (const k of mix(keys).slice(0, i < 6 ? 1 : 2)) o[k] = pick(w[k]); text.set(sag(o), o); }
  const TITEL = { f: 'Die Form', v: 'Die Füllung', n: 'Die Anzahl', p: 'Der gelbe Punkt' };
  return { q: 'Welches Feld gehört an die Stelle des Fragezeichens?', f: neun(all, figur), alt: all.slice(0, 8).map((c, i) => `Feld ${i + 1}: ${sag(c)}`).join('. '), o: [...text.keys()], svg: o => klein(figur(text.get(o))), h: 'Schau immer nur eine Eigenschaft an: zuerst die Form, dann die Füllung, dann die Anzahl. Notiere jede einzeln.', s: [...keys.map(k => `${TITEL[k]} ${REGEL[plan[k]][1]}.`), `Darum fehlt: ${sag(ok)}.`] };
}
// Zeile für Zeile: Das dritte Feld entsteht aus den ersten beiden
const STRICH = ['M-22 0H22', 'M0-22V22', 'M-20-20L20 20', 'M20-20L-20 20', 'M14 0A14 14 0 1 1-14 0 14 14 0 0 1 14 0z', 'M-25-25H25V25H-25z'], SNAME = ['Waagrechte', 'Senkrechte', 'Diagonale nach rechts unten', 'Diagonale nach links unten', 'Kreis', 'Rahmen'];
function linien() {
  const art = pick(['x', 'x', 'o', 'u']), F = { x: (a, b) => a ^ b, o: (a, b) => a | b, u: (a, b) => a & b }, mal = m => STRICH.map((d, i) => m >> i & 1 ? `<path d="${d}" stroke="${i > 3 ? '#ff86bb' : '#fff1f7'}" stroke-width="3.500"/>` : '').join(''), sagt = m => STRICH.map((_, i) => m >> i & 1 ? SNAME[i] : '').filter(Boolean).join(', ') || 'leer';
  for (;;) {
    const l = []; for (let i = 0; i < 3; i++) { const a = R(1, 62), b = R(1, 62); l.push(a, b, F[art](a, b)); }
    const anz = m => m.toString(2).replace(/0/g, '').length; if (l.some((m, i) => i % 3 < 2 ? anz(m) < 2 || anz(m) > 4 : !anz(m))) continue;
    // Jede andere Regel muss in den ersten beiden Zeilen scheitern
    // Auch naheliegende Regeln wie «erstes Feld ohne das zweite» dürfen nicht zufällig passen
    if ([...Object.keys(F).filter(k => k !== art).map(k => F[k]), (a, b) => a & ~b, (a, b) => b & ~a, a => a, (a, b) => b].some(f => [0, 3].every(i => f(l[i], l[i + 1]) === l[i + 2]))) continue;
    const ok = l[8], falsch = new Set(Object.keys(F).map(k => F[k](l[6], l[7])).concat(l[6], l[7])); falsch.delete(ok); for (let i = 0; falsch.size < 5; i++) { const m = ok ^ 1 << R(0, 5); if (m && m !== ok) falsch.add(m); }
    const o = [ok, ...mix([...falsch].filter(Boolean)).slice(0, 3)], T = new Map(o.map(m => [sagt(m), m]));
    return { q: 'Welches Feld gehört an die Stelle des Fragezeichens?', f: neun(l, mal), alt: l.slice(0, 8).map((m, i) => `Feld ${i + 1}: ${sagt(m)}`).join('. '), o: [...T.keys()], svg: t => klein(mal(T.get(t))), h: 'Leg in jeder Zeile die ersten beiden Felder in Gedanken übereinander. Was passiert mit Linien, die in beiden vorkommen?', s: ['Betrachte jede Zeile für sich: Aus den ersten beiden Feldern entsteht das dritte.', { x: 'Linien, die in beiden Feldern vorkommen, löschen sich aus. Alle anderen bleiben.', o: 'Alle Linien aus beiden Feldern kommen zusammen.', u: 'Nur Linien, die in beiden Feldern vorkommen, bleiben.' }[art]] };
  }
}

// ---- Drehen und Falten ----
const ordne = c => { const x = Math.min(...c.map(p => p[0])), y = Math.min(...c.map(p => p[1])); return c.map(p => [p[0] - x, p[1] - y]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); };
const dreh = (c, k) => ordne(k ? dreh(c.map(([x, y]) => [-y, x]), k - 1) : c), kenn = c => JSON.stringify(c), spiegel = c => ordne(c.map(([x, y]) => [-x, y]));
const wuchs = n => { const c = [[0, 0]]; while (c.length < n) { const [x, y] = pick(c), [a, b] = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]); if (!c.some(p => p[0] === x + a && p[1] === y + b)) c.push([x + a, y + b]); } return ordne(c); };
const kachel = (c, u, text) => { const w = Math.max(...c.map(p => p[0])) + 1, h = Math.max(...c.map(p => p[1])) + 1; return c.map(([x, y], i) => `<g transform="translate(${(x - w / 2) * u} ${(y - h / 2) * u})"><rect width="${u}" height="${u}" rx="2" fill="${text ? '#3b1650' : '#8fc7ff'}" stroke="${text ? '#8fc7ff' : '#2a0f3d'}" stroke-width="2"/>${text ? `<text x="${u / 2}" y="${u / 2 + 7}" text-anchor="middle" font-size="20" font-weight="700" fill="#fff1f7">${text[i]}</text>` : ''}</g>`).join(''); };
function drehen(st) {
  if (st > 1 && R(0, 2) === 0) return netz(st);
  for (;;) {
    const c = wuchs([0, 5, 5, 6, 7, 8][st]), g = [0, 1, 2, 3].map(k => dreh(c, k)), s = [0, 1, 2, 3].map(k => dreh(spiegel(c), k));
    if (Math.max(...c.flat()) > 3 || new Set([...g, ...s].map(kenn)).size < 8) continue; // weder dreh- noch spiegelsymmetrisch
    const k = R(1, 3), wahl = mix(s).slice(0, 3), T = new Map([[kenn(g[k]), g[k]], ...wahl.map(x => [kenn(x), x])]), liste = c => c.map(([x, y]) => `${x + 1}/${y + 1}`).join(' ');
    return { q: 'Welche Figur ist die gleiche, nur gedreht? Die anderen sind gespiegelt.', f: [130, () => `<g transform="translate(170 65)">${kachel(c, 26)}</g>`], alt: `Felder als Spalte/Zeile: ${liste(c)}`, o: [...T.keys()], name: o => `Felder ${liste(T.get(o))}`, svg: o => klein(kachel(T.get(o), 14)), h: 'Such dir eine auffällige Ecke. Lauf in Gedanken vom langen Teil zu ihr: Biegst du links oder rechts ab? Beim Drehen bleibt das gleich.', s: [`Die richtige Figur ist um ${[0, 90, 180, 270][k]}° im Uhrzeigersinn gedreht.`, 'Bei einem Spiegelbild wird aus jeder Linkskurve eine Rechtskurve. Mit Drehen allein bringst du es nie zur Deckung, wie die linke und die rechte Hand.'] };
  }
}
// Würfelnetz: Der Würfel rollt in Gedanken über das Netz, jede Fläche liegt dabei genau einmal unten
function rollen(c) {
  const at = (x, y) => c.findIndex(p => p[0] === x && p[1] === y), unten = Array(6), start = { u: 0, o: 1, l: 2, r: 3, v: 4, h: 5 }, los = [[0, start]]; unten[0] = 0;
  while (los.length) { const [i, w] = los.shift(), [x, y] = c[i];
    for (const [a, b, n] of [[1, 0, { u: w.r, r: w.o, o: w.l, l: w.u, v: w.v, h: w.h }], [-1, 0, { u: w.l, l: w.o, o: w.r, r: w.u, v: w.v, h: w.h }], [0, 1, { u: w.v, v: w.o, o: w.h, h: w.u, l: w.l, r: w.r }], [0, -1, { u: w.h, h: w.o, o: w.v, v: w.u, l: w.l, r: w.r }]]) { const j = at(x + a, y + b); if (j >= 0 && unten[j] == null) { unten[j] = n.u; los.push([j, n]); } } }
  return new Set(unten).size === 6 ? unten : null;
}
function netz(st) {
  for (;;) {
    const c = wuchs(6), u = Math.max(...c.flat()) < 5 && rollen(c); if (!u) continue;
    if (st < 4 && !c.some(([x, y]) => [1, 2, 3].every(d => c.some(p => p[0] === x + d && p[1] === y) ) || [1, 2, 3].every(d => c.some(p => p[1] === y + d && p[0] === x)))) continue; // zuerst Netze mit einem Viererstreifen
    const T = mix(['A', 'B', 'C', 'D', 'E', 'F']), i = R(0, 5), j = u.indexOf(u[i] ^ 1), rest = mix(T.filter((_, k) => k !== i && k !== j)).slice(0, 3), h = Math.max(...c.map(p => p[1])) + 1;
    return { q: `Falte das Netz in Gedanken zu einem Würfel. Welche Fläche liegt gegenüber von **${T[i]}**?`, f: [h * 38 + 16, () => `<g transform="translate(170 ${h * 19 + 8})">${kachel(c, 38, T)}</g>`], alt: `Flächen als Spalte/Zeile: ${c.map(([x, y], k) => `${T[k]} ${x + 1}/${y + 1}`).join(', ')}`, gross: 1, o: [T[j], ...rest], h: 'Flächen, die sich im Netz berühren, liegen am Würfel nebeneinander, nie gegenüber.', s: ['In einer geraden Reihe liegt immer genau eine Fläche dazwischen: die erste und die dritte, die zweite und die vierte.', `Gegenüber liegen: ${[0, 2, 4].map(k => `${T[u.indexOf(k)]} und ${T[u.indexOf(k + 1)]}`).join(', ')}.`] };
  }
}

// ---- Schlüsse ---- [Mehrzahl, «Kein …», «ist …»]
const GRUPPEN = [
  [['Musikerinnen', 'Keine Musikerin', 'Musikerin'], ['Schwimmerinnen', 'Keine Schwimmerin', 'Schwimmerin'], ['Velofahrerinnen', 'Keine Velofahrerin', 'Velofahrerin']],
  [['Blaps', 'Kein Blap', 'ein Blap'], ['Zorks', 'Kein Zork', 'ein Zork'], ['Mimms', 'Kein Mimm', 'ein Mimm']],
  [['Romane', 'Kein Roman', 'ein Roman'], ['Bestseller', 'Kein Bestseller', 'ein Bestseller'], ['Klassiker', 'Kein Klassiker', 'ein Klassiker']],
  [['Lufis', 'Kein Lufi', 'ein Lufi'], ['Tolks', 'Kein Tolk', 'ein Tolk'], ['Rumpis', 'Kein Rumpi', 'ein Rumpi']],
  [['Sängerinnen', 'Keine Sängerin', 'Sängerin'], ['Gamerinnen', 'Keine Gamerin', 'Gamerin'], ['Läuferinnen', 'Keine Läuferin', 'Läuferin']],
  [['Quins', 'Kein Quin', 'ein Quin'], ['Dabos', 'Kein Dabo', 'ein Dabo'], ['Felts', 'Kein Felt', 'ein Felt']]
];
const SATZ = { alle: (a, b) => `Alle ${a[0]} sind ${b[0]}.`, kein: (a, b) => `${a[1]} ist ${b[2]}.`, ein: (a, b) => `Einige ${a[0]} sind ${b[0]}.`, nicht: (a, b) => `Einige ${a[0]} sind keine ${b[0]}.` };
const BILD = { alle: (a, b) => `Der Kreis der ${a[0]} liegt ganz im Kreis der ${b[0]}.`, kein: (a, b) => `Die Kreise der ${a[0]} und der ${b[0]} berühren sich nicht.`, ein: (a, b) => `Die Kreise der ${a[0]} und der ${b[0]} überschneiden sich.`, nicht: (a, b) => `Ein Teil vom Kreis der ${a[0]} liegt ausserhalb der ${b[0]}.` };
// Eine Welt = welche der 7 Bereiche im Kreisbild bewohnt sind. Jede Gruppe hat mindestens ein Mitglied.
const WELTEN = Array.from({ length: 128 }, (_, m) => [1, 2, 3, 4, 5, 6, 7].filter(b => m >> b - 1 & 1)).filter(w => [1, 2, 4].every(g => w.some(b => b & g)));
const gilt = (w, [t, a, b]) => { const A = w.filter(x => x >> a & 1); return t === 'alle' ? A.every(x => x >> b & 1) : t === 'kein' ? A.every(x => !(x >> b & 1)) : t === 'ein' ? A.some(x => x >> b & 1) : A.some(x => !(x >> b & 1)); };
const NICHTS = 'Nichts davon folgt sicher';
function kreise(st) {
  const arten = st < 3 ? ['alle', 'alle', 'kein'] : ['alle', 'alle', 'kein', 'ein', 'nicht'];
  for (;;) {
    const g = GRUPPEN[st < 2 ? pick([0, 2, 4]) : R(0, 5)], P = [[0, 1], [1, 2]].map(([a, b]) => [pick(arten), ...(R(0, 1) ? [a, b] : [b, a])]);
    const w = WELTEN.filter(w => P.every(p => gilt(w, p))); if (!w.length) continue;
    const alle = ['alle', 'kein', 'ein', 'nicht'].flatMap(t => [[t, 0, 2], [t, 2, 0]]), wahr = alle.filter(c => w.every(x => gilt(x, c))), falsch = mix(alle.filter(c => !wahr.includes(c)));
    if (st === 1 && !wahr.length || st > 1 && !wahr.length && R(0, 2)) continue;
    const S = p => SATZ[p[0]](g[p[1]], g[p[2]]), ok = wahr[0], o = ok ? [S(ok), ...falsch.slice(0, 2).map(S), NICHTS] : [NICHTS, ...falsch.slice(0, 3).map(S)];
    return { q: `${S(P[0])} ${S(P[1])} Was folgt daraus sicher?`, o, letzte: NICHTS, h: 'Zeichne für jede Gruppe einen Kreis, in jedem ist mindestens jemand drin. Gibt es eine Zeichnung, die zu beiden Sätzen passt, aber nicht zur Antwort? Dann folgt sie nicht sicher.', s: [...P.map(p => BILD[p[0]](g[p[1]], g[p[2]])), ok ? `Egal, wie du die Kreise sonst zeichnest, es gilt immer: ${S(ok)}` : 'Die Kreise lassen sich auf mehrere Arten zeichnen, und jede Antwort scheitert an einer davon.'] };
  }
}
const WENN = [ // Regel, p, nicht p, q, nicht q
  ['Wenn es regnet, ist der Pausenplatz nass.', 'Es regnet.', 'Es regnet nicht.', 'Der Pausenplatz ist nass.', 'Der Pausenplatz ist trocken.', 'Vielleicht hat jemand den Platz abgespritzt.'],
  ['Wenn Lea trainiert, hat sie Muskelkater.', 'Lea trainiert.', 'Lea trainiert nicht.', 'Lea hat Muskelkater.', 'Lea hat keinen Muskelkater.', 'Vielleicht kommt er vom Zügeln.'],
  ['Wenn der Akku leer ist, geht das Handy aus.', 'Der Akku ist leer.', 'Der Akku ist nicht leer.', 'Das Handy ist aus.', 'Das Handy ist an.', 'Vielleicht hat es jemand ausgeschaltet.'],
  ['Wenn eine Zahl durch 6 teilbar ist, ist sie gerade.', 'Die Zahl ist durch 6 teilbar.', 'Die Zahl ist nicht durch 6 teilbar.', 'Die Zahl ist gerade.', 'Die Zahl ist ungerade.', 'Die 8 ist gerade, aber nicht durch 6 teilbar.'],
  ['Wenn Feueralarm ist, gehen alle hinaus.', 'Es ist Feueralarm.', 'Es ist kein Feueralarm.', 'Alle gehen hinaus.', 'Nicht alle gehen hinaus.', 'Vielleicht ist einfach Pause.'],
  ['Wenn der Zug ausfällt, kommt Tim zu spät.', 'Der Zug fällt aus.', 'Der Zug fällt nicht aus.', 'Tim kommt zu spät.', 'Tim kommt pünktlich.', 'Vielleicht hat er verschlafen.'],
  ['Wenn ein Tier ein Hund ist, hat es eine Nase.', 'Das Tier ist ein Hund.', 'Das Tier ist kein Hund.', 'Das Tier hat eine Nase.', 'Das Tier hat keine Nase.', 'Auch Katzen haben eine Nase.']
];
function wenn(st) {
  const [regel, p, np, q, nq, grund] = pick(WENN), art = st < 2 ? pick(['p', 'p', 'nq', 'q']) : pick(['p', 'nq', 'nq', 'q', 'np']);
  const [fakt, ok, o, s] = { p: [p, q, [q, nq], ['Die Bedingung ist erfüllt, also tritt die Folge ein.']], nq: [nq, np, [np, p], ['Wäre die Bedingung erfüllt, müsste die Folge eintreten. Sie fehlt, also war die Bedingung nicht erfüllt.', 'Dieser Schluss rückwärts ist sicher und heisst Kontraposition.']], q: [q, NICHTS, [p, np], ['Die Folge kann auch eine andere Ursache haben.', grund]], np: [np, NICHTS, [q, nq], ['Die Regel sagt nur, was geschieht, wenn die Bedingung erfüllt ist. Sonst ist alles offen.', grund]] }[art];
  return { q: `${regel} ${fakt} Was folgt sicher?`, o: [ok, ...[...o, NICHTS].filter(x => x !== ok)], letzte: NICHTS, h: 'Frag dich: Könnte es trotz Regel und Beobachtung auch anders sein? Wenn ja, folgt es nicht sicher.', s };
}
const GEGEN = [
  ['Alle Fenster sind zu.', 'Mindestens ein Fenster ist offen.', 'Alle Fenster sind offen.', 'Die meisten Fenster sind offen.'], ['Niemand hat die Aufgabe gelöst.', 'Mindestens eine Person hat sie gelöst.', 'Alle haben sie gelöst.', 'Die Hälfte hat sie gelöst.'],
  ['Ich nehme Tee oder Kaffee.', 'Ich nehme weder Tee noch Kaffee.', 'Ich nehme Tee und Kaffee.', 'Ich nehme nur Tee.'], ['Sie singt und tanzt.', 'Mindestens eines von beidem tut sie nicht.', 'Sie singt nicht und tanzt nicht.', 'Sie tanzt nur.'],
  ['Höchstens drei sind krank.', 'Mindestens vier sind krank.', 'Mindestens drei sind krank.', 'Genau drei sind krank.'], ['Es sind mehr als zehn Leute da.', 'Es sind höchstens zehn Leute da.', 'Es sind weniger als zehn Leute da.', 'Es ist niemand da.'],
  ['Wenn es schneit, fällt die Schule aus.', 'Es schneit, und die Schule fällt nicht aus.', 'Wenn es schneit, fällt die Schule nicht aus.', 'Es schneit nicht, und die Schule fällt aus.'], ['Manche Vögel können nicht fliegen.', 'Alle Vögel können fliegen.', 'Kein Vogel kann fliegen.', 'Manche Vögel können fliegen.']
];
const gegen = () => { const [a, ok, ...f] = pick(GEGEN); return { q: `«${a}» Welcher Satz ist die genaue Verneinung?`, o: [ok, ...f], h: 'Genau einer der beiden Sätze muss wahr sein, in jeder denkbaren Lage. Es darf keine Lücke dazwischen geben.', s: ['Eine Verneinung ist wahr, sobald der Satz falsch ist, und sonst nie.', `Such die kleinste Lage, in der «${a.slice(0, -1)}» nicht stimmt. Dann passt nur: ${ok}`] }; };
const schluss = st => { const w = R(1, 10); return w <= (st > 2 ? 3 : 4) ? wenn(st) : st > 1 && w > 8 ? gegen() : kreise(st); };

// ---- Wahrheit oder Lüge ----
function luegen(st) {
  const n = [0, 2, 3, 3, 4, 4][st], N = mix(NAMEN).slice(0, n), faelle = Array.from({ length: 1 << n }, (_, m) => N.map((_, i) => !!(m >> i & 1))), zahl = T => T.filter(x => !x).length;
  const spruch = i => { const j = pick(N.map((_, k) => k).filter(k => k !== i)), k = R(1, n - 1), t = pick(st < 2 ? 'abcde' : st < 4 ? 'abcdef' : 'abcdefgg'.split(''));
    return { a: [`${N[j]} lügt.`, T => !T[j]], b: [`${N[j]} sagt die Wahrheit.`, T => T[j]], c: [`${N[j]} und ich sind gleich: beide ehrlich oder beide am Lügen.`, T => T[j] === T[i]], d: [`Genau eine Person von uns lügt.`, T => zahl(T) === 1], e: [`Mindestens eine Person von uns lügt.`, T => zahl(T) > 0], f: [`Genau ${k === 1 ? 'eine' : k === 2 ? 'zwei' : 'drei'} von uns ${k === 1 ? 'lügt' : 'lügen'}.`, T => zahl(T) === k], g: (() => { const l = N.map((_, k) => k).filter(k => k !== i && k !== j), m = pick(l.length ? l : [j]); return [`Von ${N[j]} und ${N[m]} lügt mindestens eine Person.`, T => !T[j] || !T[m]]; })() }[t]; };
  const wer = T => { const l = N.filter((_, i) => T[i]); return l.length === n ? 'alle' : !l.length ? 'niemand' : l.length === 1 ? `nur ${l[0]}` : und(l); };
  for (;;) {
    const s = N.map((_, i) => spruch(i)); if (new Set(s.map(x => x[0])).size < n) continue;
    const ok = faelle.filter(T => T.every((x, i) => x === s[i][1](T))); if (ok.length !== 1) continue;
    // Lösungsweg: die falsche Annahme so lange weiterverfolgen, bis sie sich widerspricht
    const T = ok[0], anders = !T[0], ist = v => v ? 'ist ehrlich' : 'lügt', weg = [], klar = new Map([[0, anders]]), weg2 = new Set; let w = faelle.filter(x => x[0] === anders);
    while (w.length) {
      const i = [...klar.keys()].find(i => !weg2.has(i)); if (i == null) { weg.push('Auch jeder Fall, der noch bleibt, widerspricht mindestens einem Satz.'); break; }
      weg2.add(i); w = w.filter(x => s[i][1](x) === klar.get(i)); const stimmt = `Der Satz von ${N[i]} ${klar.get(i) ? 'müsste stimmen' : 'müsste falsch sein'}`;
      if (!w.length) { weg.push(`${stimmt}, das ist unmöglich.`); break; }
      const neu = N.map((_, j) => j).filter(j => !klar.has(j) && w.every(x => x[j] === w[0][j])); for (const j of neu) klar.set(j, w[0][j]);
      if (neu.length) weg.push(`${stimmt}, also: ${neu.map(j => `${N[j]} ${ist(w[0][j])}`).join(', ')}.`);
    }
    const falsch = mix(faelle.filter(x => x !== T));
    return { q: `Jede Person sagt entweder immer die Wahrheit oder lügt immer. Wer ist ehrlich?`, l: s.map((x, i) => `<b>${N[i]}:</b> «${esc(x[0])}»`), o: [wer(T), ...falsch.slice(0, 3).map(wer)], h: `Nimm an, ${N[0]} sagt die Wahrheit, und folge den Sätzen. Stösst du auf einen Widerspruch, lügt ${N[0]}.`, s: [`Angenommen, ${N[0]} ${anders ? 'sagt die Wahrheit' : 'lügt'}: ${weg.join(' ')}`, `Ein Widerspruch! Also ${anders ? `lügt ${N[0]}` : `sagt ${N[0]} die Wahrheit`}.`, `Probe: ${N.map((x, i) => `${x} ${T[i] ? 'ist ehrlich, der Satz stimmt' : 'lügt, der Satz ist falsch'}`).join('. ')}.`] };
  }
}

// ---- Logikrätsel ---- je Merkmal: [Wort, hat, hat nicht, Wer … , Frage]
const DINGE = [
  ['hat ein anderes Tier', ['Hund', 'Hasen', 'Papagei', 'Hamster'].map(x => [`hat einen ${x}`, `hat keinen ${x}`, `Wer einen ${x} hat`, `Wer hat einen ${x}?`])],
  ['spielt ein anderes Instrument', ['Klavier', 'Geige', 'Gitarre', 'Schlagzeug'].map(x => [`spielt ${x}`, `spielt nicht ${x}`, `Wer ${x} spielt`, `Wer spielt ${x}?`])],
  ['bestellt etwas anderes', ['Pizza', 'Suppe', 'Lasagne', 'Rösti'].map(x => [`bestellt ${x}`, `bestellt keine ${x}`, `Wer ${x} bestellt`, `Wer bestellt ${x}?`])],
  ['macht einen anderen Sport', ['klettert', 'schwimmt', 'tanzt', 'reitet'].map(x => [x, `${x} nicht`, `Wer ${x}`, `Wer ${x}?`])],
  ['trägt eine andere Farbe', ['Rot', 'Blau', 'Grün', 'Gelb'].map(x => [`trägt ${x}`, `trägt nicht ${x}`, `Wer ${x} trägt`, `Wer trägt ${x}?`])]
];
function logik(st) {
  const n = st < 4 ? 3 : 4, m = st < 3 ? 2 : 3, N = mix(NAMEN).slice(0, n), D = mix(DINGE).slice(0, m).map(([t, l]) => [t, mix(l).slice(0, n)]), P = perms(n);
  let welt = [[]]; for (let i = 0; i < m; i++) welt = welt.flatMap(w => P.map(p => [...w, p])); // w[d][ding] = Person
  const L = pick(welt), pool = [];
  D.forEach(([, l], d) => l.forEach((x, k) => { N.forEach((name, i) => { const ja = L[d][k] === i; pool.push({ t: `${name} ${x[ja ? 0 : 1]}.`, f: w => (w[d][k] === i) === ja, art: ja ? 'da' : 'nein', d, k }); }); D.forEach(([, l2], e) => { if (e !== d) l2.forEach((y, j) => { const ja = L[d][k] === L[e][j]; if (ja && e < d) return; pool.push({ t: `${x[2]}, ${y[ja ? 0 : 1]}.`, f: w => (w[d][k] === w[e][j]) === ja, art: ja ? 'paar' : 'fremd' }); }); }); }));
  // Starke Hinweise zuerst, danach alles Überflüssige wieder streichen
  const lauf = () => {
    let rest = welt; const H = [], max = { da: [0, 2, 1, 1, 2, 1][st], paar: [0, 1, 1, 2, 4, 5][st] }, zahl = {};
    for (const h of [...mix(pool.filter(h => max[h.art])), ...mix(pool.filter(h => !max[h.art]))]) { if (max[h.art] && (zahl[h.art] = (zahl[h.art] || 0) + 1) > max[h.art]) continue; const neu = rest.filter(h.f); if (neu.length < rest.length) { H.push(h); rest = neu; } if (rest.length === 1) break; }
    if (rest.length > 1) return null;
    for (const h of [...H].reverse()) { const o = H.filter(x => x !== h); let n = 0; for (const w of welt) if (o.every(x => x.f(w)) && ++n > 1) break; if (n === 1) H.splice(H.indexOf(h), 1); }
    return H;
  };
  let H = null; for (let i = 0; !H || H.length > n + m + (i >> 3); i++) H = lauf();
  const offen = D.flatMap(([, l], d) => l.map((x, k) => [d, k])).filter(([d, k]) => !H.some(h => h.art === 'da' && h.d === d && h.k === k)), [d, k] = pick(offen), ok = N[L[d][k]];
  return { q: `${und(N)}: Jede Person ${und(D.map(x => x[0]))}. ${D[d][1][k][3]}`, l: mix(H).map(h => esc(h.t)), o: [ok, ...N.filter(x => x !== ok)], h: `Zeichne eine Tabelle: oben die Namen, links ${und(D.map(x => x[0].replace(/^\S+ (ein(en|e)?|etwas) ande\S+ ?/, '') || 'das Essen'))}. Setz bei jedem Hinweis ein Kreuz oder ein Häkchen. Ein Häkchen gibt Kreuze in der ganzen Reihe.`, s: ['Trag jeden Hinweis in eine Tabelle ein und streich aus, was nicht mehr geht, bis pro Person nur etwas übrig bleibt.', ...N.map((x, i) => `${x} ${und(D.map(([, l], d) => l[L[d].indexOf(i)][0]))}.`)] };
}

// ---- Symbolwaage ----
function symbole(st) {
  const [A, B, C] = mix(['●', '■', '▲', '★']), [a, b, c] = [R(2, 9), R(1, 9), R(2, 9)], F = (q, l, x, s, h) => ({ q, l: l.map(t => `<b>${t}</b>`), a: x, h, s });
  if (st === 1) return F(`Jedes Zeichen steht für eine Zahl. Wie gross ist **${B}**?`, [`${A} + ${A} = ${2 * a}`, `${A} + ${B} = ${a + b}`], b, [`Zwei gleiche geben ${2 * a}, also ${A} = ${a}`, `${B} = ${a + b} − ${a} = ${b}`]);
  if (st === 2) return F(`Jedes Zeichen steht für eine Zahl. Wie gross ist **${A} + ${C}**?`, [`${A} + ${A} + ${A} = ${3 * a}`, `${A} + ${B} = ${a + b}`, `${B} + ${C} = ${b + c}`], a + c, [`${A} = ${3 * a} : 3 = ${a}`, `${B} = ${a + b} − ${a} = ${b} und ${C} = ${b + c} − ${b} = ${c}`, `${A} + ${C} = ${a + c}`]);
  if (st === 3) { const g = Math.max(a, b) + 1, k = Math.min(a, b); return F(`Wie gross ist **${A}**?`, [`${A} + ${B} = ${g + k}`, `${A} − ${B} = ${g - k}`], g, [`Zähl beide Zeilen zusammen, dann fällt ${B} weg.`, `${A} + ${A} = ${2 * g}, also ${A} = ${g}`]); }
  if (st === 4) return F(`Wie gross ist **${A} + ${B} + ${C}**?`, [`${A} + ${B} = ${a + b}`, `${B} + ${C} = ${b + c}`, `${A} + ${C} = ${a + c}`], a + b + c, ['Zähl alle drei Zeilen zusammen: Jedes Zeichen kommt genau zweimal vor.', `(${a + b} + ${b + c} + ${a + c}) : 2 = ${a + b + c}`]);
  return F(`Wie gross ist **${A} + ${B} · ${C}**? Achtung, Punkt vor Strich.`, [`${A} = ${B} + ${B}`, `${A} + ${B} = ${3 * b}`, `${C} + ${A} = ${c + 2 * b}`], 2 * b + b * c, [`Setz die erste Zeile in die zweite ein: ${B} + ${B} + ${B} = ${3 * b}, also ${B} = ${b}`, `${A} = ${2 * b} und ${C} = ${c + 2 * b} − ${2 * b} = ${c}`, `${2 * b} + ${b} · ${c} = ${2 * b} + ${b * c} = ${2 * b + b * c}`]);
}

// ---- Von Hand geschriebene Aufgaben ---- (denkfragen.js, weltwissen.js) Was noch nicht sitzt, kommt zuerst.
const code = x => { let h = 5381; for (const y of x) h = (h * 33 ^ y.codePointAt(0)) >>> 0; return h.toString(36); };
let api, texte = null;
const buch = () => texte ||= Object.fromEntries([
  ...Object.entries(DENKFRAGEN).map(([k, t]) => [k, t.trim().split('\n').map(l => { const p = l.slice(2).split('|'); return { id: 'd' + code(p[0]), st: +l[0], q: p[0], o: p.slice(1, -1), s: [p[p.length - 1]] }; })]),
  ...WELT.fragen.trim().split(/^# /m).filter(Boolean).map(t => { const [k, ...l] = t.trim().split('\n'); return [k, l.map(x => { const p = x.split('|'); return { id: 'w' + code(p[0]), k, q: p[0], o: p.slice(1, 4), s: [p[4]] }; })]; })]);
const stand = () => api.db().denk, sitzt = id => stand().w[id]?.[0] > 0;
// Reihenfolge: früher falsch und wieder fällig, dann Neues, sonst am längsten her
function ziehe(l, alt) {
  const t = api.today(), w = stand().w, f = l.filter(x => x.id !== alt), faellig = f.filter(x => w[x.id]?.[1] <= t), neu = f.filter(x => !w[x.id]);
  if (faellig.length && (!neu.length || R(0, 2) === 0)) return pick(faellig);
  return neu.length ? pick(neu) : f.sort((a, b) => w[a.id][1] - w[b.id][1])[R(0, Math.min(4, f.length - 1))];
}
const ANALOG = 'Bilde einen Satz mit dem ersten Paar und setz das zweite Paar genau gleich ein.';
const fertigText = k => (st, alt) => { const l = buch()[k], x = ziehe(l.filter(x => [0, [1], [1, 2], [2], [2, 3], [3]][st].includes(x.st)), alt); return { ...x, q: k === 'analogien' ? `**${x.q}**` : x.q, ...(k === 'analogien' ? { h: ANALOG } : {}) }; };

// Arten: Titel, Farbe, Symbol, worum es geht, Tipps, Generator
const ARTEN = {
  reihen: ['Zahlenreihen', 'mathe', 'M5 38h8v-8H5zM20 38h8V20h-8zM35 38h8V8h-8z', 'Finde die Regel und setz die Reihe fort.', ['Schreib die Abstände zwischen den Zahlen auf. Oft liegt die Regel dort.', 'Wachsen die Zahlen schnell? Dann wird malgenommen.', 'Springen sie hin und her? Dann stecken zwei Reihen ineinander.', 'Prüf deine Regel an jeder Zahl, nicht nur an den ersten zwei.'], st => { const r = REIHEN[st - 1]; return pick(r)(); }],
  muster: ['Muster ergänzen', 'informatik', 'M6 6h10v10H6zM19 6h10v10H19zM32 6h10v10H32zM6 19h10v10H6zM19 19h10v10H19zM32 19h10v10H32zM6 32h10v10H6zM19 32h10v10H19zM35 33c0-3 6-3 6 1 0 2-3 2-3 5M38 42h.1', 'Welches Feld fehlt? Solche Aufgaben kommen in vielen Denktests vor.', ['Betrachte Form, Füllung, Anzahl und Lage getrennt.', 'Geh zuerst zeilenweise durch, dann spaltenweise.', 'Überleg dir das fehlende Feld, bevor du die Antworten anschaust.', 'Streich danach jede Antwort, die eine Regel verletzt.'], muster],
  drehen: ['Drehen und Falten', 'physik', 'M40 24a16 16 0 1 1-5-11.500M36 4v9h-9M18 18h12v12H18z', 'Räumliches Denken: drehen, spiegeln, Würfel falten.', ['Dreh nicht die ganze Figur, sondern verfolge nur eine auffällige Ecke.', 'Beim Spiegeln wird links zu rechts, beim Drehen nie.', 'Falte das Netz in Gedanken um eine feste Bodenfläche.', 'Übung hilft hier besonders viel. Bastle ein Netz aus Papier nach.'], drehen],
  schluesse: ['Richtig schliessen', 'biologie', 'M30 18a12 12 0 1 1-24 0 12 12 0 0 1 24 0zM42 30a12 12 0 1 1-24 0 12 12 0 0 1 24 0z', 'Was folgt sicher und was nur vielleicht?', ['Zeichne Kreise für jede Gruppe.', '«Einige» heisst: mindestens eines, vielleicht auch alle.', 'Aus «Wenn A, dann B» folgt nicht «Wenn B, dann A».', 'Such ein Gegenbeispiel. Findest du eines, folgt der Satz nicht.'], schluss],
  luege: ['Wahrheit oder Lüge', 'chemie', 'M6 8h26v18H18l-8 7v-7H6zM38 16h4v18h-4v7l-8-7H20', 'Wer ist ehrlich, wer lügt immer?', ['Nimm bei einer Person an, dass sie ehrlich ist, und folge den Sätzen.', 'Stösst du auf einen Widerspruch, gilt das Gegenteil.', '«Ich lüge» kann niemand sagen: Es wäre in beiden Fällen ein Widerspruch.', 'Mach am Schluss mit jeder Aussage die Probe.'], luegen],
  logik: ['Logikrätsel', 'style', 'M6 6h36v36H6zM6 18h36M18 6v36M30 6v36M6 30h36M10 25l2 2 4-5M34 13l4-3', 'Aus wenigen Hinweisen wird eine eindeutige Lösung.', ['Zeichne eine Tabelle mit Kreuzen und Häkchen.', 'Beginne mit dem Hinweis, der am meisten verrät.', 'Jedes Häkchen macht Kreuze in seiner Zeile und Spalte.', 'Lies danach alle Hinweise nochmals: Jetzt sagen sie mehr.'], logik],
  symbole: ['Symbolwaage', 'matura', 'M24 6v36M14 42h20M8 14h32M8 14 3 28h11zM40 14l-6 14h11z', 'Zeichen statt Zahlen: So beginnt Algebra.', ['Such die Zeile mit nur einem Zeichen.', 'Setz ein, was du schon weisst.', 'Zeilen darf man zusammenzählen und voneinander abziehen.', 'Mach die Probe in jeder Zeile.'], symbole],
  analogien: ['Wortpaare', 'styling', 'M5 14h14v20H5zM29 14h14v20H29zM21 21h6M21 27h6', 'Welches Wort passt gleich gut dazu?', ['Sag die Beziehung in einem ganzen Satz.', 'Achte auf Richtung und Wortart.', 'Mach den Satz genauer, wenn zwei Antworten passen.', 'Frag: Teil, Gegenteil, Werkzeug, Ursache oder Steigerung?'], fertigText('analogien')],
  fallen: ['Denkfallen', 'beauty', 'M24 5 4 41h40zM24 18v11M24 35h.1', 'Der erste Einfall ist oft falsch. Hier merkst du, warum.', ['Halt kurz an, wenn eine Antwort zu leicht kommt.', 'Lies die Frage nochmals, Wort für Wort.', 'Rechne mit einfachen Zahlen nach, zum Beispiel mit 1000 Personen.', 'Frag: Wer oder was fehlt in den Daten?'], fertigText('fallen')],
  argumente: ['Argumente prüfen', 'mental', 'M6 8h36v24H22l-10 9v-9H6zM15 17h18M15 24h11', 'Erkenne schwache Argumente und falsche Tricks.', ['Trenn Behauptung, Begründung und Beispiel.', 'Greift jemand die Person an statt die Aussage?', 'Frag nach Belegen und nach Gegenbeispielen.', 'Prüf auch deine eigenen Argumente so streng.'], fertigText('argumente')],
  knobeln: ['Knobelaufgaben', 'informatik', 'M18 8a6 6 0 0 1 12 0h10v11a6 6 0 0 1 0 12v11H8V31a6 6 0 0 0 0-12V8z', 'Klassiker zum Tüfteln. Nimm Papier und lass dir Zeit.', ['Probier einen kleineren Fall aus.', 'Denk vom Ziel her rückwärts.', 'Mach eine Skizze oder eine Liste aller Fälle.', 'Bleibst du stecken, schlaf eine Nacht darüber. Das wirkt wirklich.'], fertigText('knobeln')]
};
const LISTE = Object.keys(ARTEN), GEO = ['Hauptstädte und Kantone', 'informatik', 'M24 44S9 29 9 18a15 15 0 0 1 30 0c0 11-15 26-15 26zM30 18a6 6 0 1 1-12 0 6 6 0 0 1 12 0z'];
function geo() {
  if (R(0, 2) === 0) { const [k, name, ort] = pick(Laender.KANTON), l = mix(Laender.KANTON.filter(x => x[1] !== name)).slice(0, 3); return R(0, 1) ? { q: `Wie heisst der Hauptort von ${name}?`, o: [ort, ...mix(Laender.KANTON.filter(x => x[2] !== ort)).slice(0, 3).map(x => x[2])], s: [`${name} (${k}): Hauptort ${ort}`] } : { q: `Welcher Kanton hat das Kürzel ${k}?`, o: [name, ...l.map(x => x[1])], s: [`${k} steht für ${name}, Hauptort ${ort}.`] }; }
  const x = pick(Laender.LIST), n = x.names[0], l = mix(Laender.LIST.filter(y => y !== x && y.teil === x.teil && y.stadt !== n && y.stadt !== x.stadt)).slice(0, 3);
  return R(0, 1) && n !== x.stadt ? { q: `Zu welchem Land gehört die Hauptstadt ${x.stadt}?`, o: [n, ...l.map(y => y.names[0])], s: [Laender.find(`Hauptstadt ${n}`)?.text || `${x.stadt}: ${n}`] } : { q: `Wie heisst die Hauptstadt? Land: ${n}`, o: [x.stadt, ...l.map(y => y.stadt)], s: [Laender.find(`Hauptstadt ${n}`)?.text || `${n}: ${x.stadt}`] };
}

// ---- Verbindung zu ueben.js ----
const lage = k => { const v = stand().stufe[k]; return v || [1, 0, 0]; };
const FUENF = 5, tagesfragen = t => { const l = fest(7, () => mix(Object.keys(WELT).filter(k => k !== 'fragen').flatMap(k => buch()[k]))), n = Math.floor(l.length / FUENF); const i = ((t % n) + n) % n * FUENF; return l.slice(i, i + FUENF); };
const tagesart = t => LISTE[((t % LISTE.length) + LISTE.length) % LISTE.length];
const heute = () => { const f = stand().fuenf; return f[0] === api.today() ? f : [api.today(), 0, 0]; };
Ueben.EIGEN.denken = {
  neu(k, old) {
    if (k === 'heute') { const t = api.today(); if (stand().tag === t) return null; const art = tagesart(t); return { ...fest(t, () => ARTEN[art][5](3)), art, tag: 1 }; }
    const art = k === 'mix' ? pick(LISTE.filter(a => a !== old?.x?.art)) : k; return { ...ARTEN[art][5](lage(art)[0], old?.x?.id), art };
  },
  kopf: (k, a) => k === 'heute' ? `Heute: ${ARTEN[a.x.art][0]}` : `${k === 'mix' ? `<a href="#denken/${a.x.art}">${ARTEN[a.x.art][0]}</a>, ` : ''}Stufe ${lage(a.x.art)[0]} von 5${a.folge > 1 ? `, ${a.folge} in Folge richtig` : ''}`,
  fertig(k, gut, a) {
    const D = stand(), t = api.today(); if (a.x.id) merke(a.x.id, gut);
    if (k === 'heute') { D.tag = t; return ''; }
    let [st, lauf, n] = lage(a.x.art); lauf = gut ? Math.max(0, lauf) + 1 : Math.min(0, lauf) - 1; if (gut) n++; let text = '';
    if (lauf >= 3 && st < 5) { st++; lauf = 0; text = ` Stufe ${st} erreicht.`; } else if (lauf <= -2 && st > 1) { st--; lauf = 0; text = ` Weiter auf Stufe ${st}, dort wird es wieder klarer.`; }
    D.stufe[a.x.art] = [st, lauf, n]; setTimeout(zeichneStufen); return text;
  },
  schluss: () => `<h2 class="frage" tabindex="-1">Rätsel des Tages geschafft</h2><p>Morgen wartet ein neues. Magst du weitermachen?</p><div class="row"><a class="main" href="#denken/mix">Gemischt trainieren</a><a class="line" href="#welt/heute">Fünf Fragen heute</a></div>`
};
const merke = (id, gut) => { const w = stand().w, b = w[id]?.[0] || 0, n = gut ? Math.min(4, b + 1) : 0; w[id] = [n, api.today() + [1, 7, 21, 60, 120][n]]; };
Ueben.EIGEN.welt = {
  neu(k, old) {
    if (k === 'heute') { const [, n] = heute(), x = tagesfragen(api.today())[n]; return x ? { ...x, tag: 1 } : null; }
    if (k === 'geo') return geo();
    return ziehe(k === 'mix' ? Object.keys(WELT).filter(k => k !== 'fragen').flatMap(k => buch()[k]) : buch()[k], old?.x?.id);
  },
  kopf: (k, a) => k === 'heute' ? `Frage ${heute()[1] + (a.fertig ? 0 : 1)} von ${FUENF}, ${WELT[a.x.k][0]}` : `${k === 'mix' ? WELT[a.x.k][0] : `Frage ${a.nr}`}${a.folge > 1 ? `, ${a.folge} in Folge richtig` : ''}`,
  fertig(k, gut, a) { if (a.x.id) merke(a.x.id, gut); if (k === 'heute') { const [t, n, r] = heute(); stand().fuenf = [t, n + 1, r + gut]; } return ''; },
  schluss: () => { const [, , r] = heute(); return `<h2 class="frage" tabindex="-1">${r} von ${FUENF} richtig</h2><p>${r === FUENF ? 'Alles gewusst, stark!' : r > 2 ? 'Gut gemacht. Was falsch war, kommt später wieder.' : 'Heute hast du viel Neues gelernt. Was falsch war, kommt später wieder.'} Erzähl heute jemandem eine der Antworten, dann bleibt sie.</p><div class="row"><a class="main" href="#welt/mix">Weiter fragen</a><a class="line" href="#denken/heute">Rätsel des Tages</a></div>`; }
};

// ---- Seiten ----
const bild = d => `<svg class="pic" viewBox="0 0 48 48" aria-hidden="true"><path d="${d}"/></svg>`;
const kachel2 = (href, [t, farbe, d], small, part) => `<a href="${href}" style="background-color:var(--${farbe})"><b>${t}</b>${bild(d)}<span class="lvl"><small>${small}</small><i><i style="width:${part * 100}%"></i></i></span></a>`;
const zurueck = (href, t) => `<a class="back" href="${href}"><span aria-hidden="true">‹</span> ${t}</a>`;
const LAMPE = 'M18 38h12M20 44h8M24 4a13 13 0 0 0-8 23c2 2 3 4 3 6h10c0-2 1-4 3-6a13 13 0 0 0-8-23z', KUGEL = WELT.welt[2], HAKEN = 'M10 25l9 10L39 13';
const tagRow = (id, href, titel, sub, fertig, d, farbe) => `<a class="kap" id="${id}" href="${href}"><i style="background-color:var(--${farbe})">${bild(fertig ? HAKEN : d)}</i><span><b>${titel}</b><small>${sub}</small></span></a>`;
// Zwei Zeilen für die Startseite und oben auf den Seiten
function tages(wo = 'h') {
  const t = api.today(), r = stand().tag === t, [, n, ok] = heute();
  return tagRow(wo + '-raetsel', '#denken/heute', 'Rätsel des Tages', r ? 'Geschafft, morgen kommt ein neues' : `${ARTEN[tagesart(t)][0]}, zwei Minuten Logik`, r, LAMPE, 'matura') + tagRow(wo + '-fuenf', '#welt/heute', 'Fünf Fragen heute', n >= FUENF ? `Geschafft, ${ok} von ${FUENF} richtig` : n ? `Weiter bei Frage ${n + 1}` : 'Allgemeinbildung in zwei Minuten', n >= FUENF, KUGEL, 'biologie');
}
function zeichneStufen() { const el = $('stufen'); if (!el) return; const st = lage(el.dataset.art)[0]; for (const b of el.children) b.setAttribute('aria-pressed', Number(b.dataset.stufe) === st); }
function drawDenken() {
  const [, k] = location.hash.slice(1).split('/'), box = $('denkbox'), A = Object.hasOwn(ARTEN, k || '') && ARTEN[k];
  $('v-denken').classList.toggle('lesen', !!(A || k === 'mix' || k === 'heute'));
  if (k === 'heute') { frisch('denken/heute'); box.innerHTML = `${zurueck('#denken', 'Logisch denken')}<h1>Rätsel des Tages</h1><p class="lead">Jeden Tag eine andere Art. Nimm Papier und lass dir Zeit.</p><div class="panel jetzt">${Ueben.block('denken/heute')}</div>`; return; }
  if (k === 'mix') { box.innerHTML = `${zurueck('#denken', 'Logisch denken')}<h1>Gemischt trainieren</h1><p class="lead">Jede Aufgabe ist eine andere Art. Zuerst erkennen, was gefragt ist, dann lösen: Genau das übt den Kopf am meisten.</p><div class="panel jetzt">${Ueben.block('denken/mix')}</div>`; return; }
  if (A) {
    box.innerHTML = `${zurueck('#denken', 'Logisch denken')}<h1>${A[0]}</h1><p class="lead">${A[3]}</p>
<div class="stufen" id="stufen" data-art="${k}" role="group" aria-label="Stufe wählen">${[1, 2, 3, 4, 5].map(i => `<button data-stufe="${i}" aria-pressed="false"><span class="hid">Stufe </span>${i}</button>`).join('')}</div>
<div class="panel jetzt">${Ueben.block('denken/' + k)}</div>
<details class="panel rat"><summary><h2>So gehst du vor</h2></summary><ol>${A[4].map(t => `<li>${t}</li>`).join('')}</ol></details>`;
    zeichneStufen(); return;
  }
  const n = LISTE.reduce((s, a) => s + lage(a)[2], 0);
  box.innerHTML = `<h1>Logisch denken</h1><p class="lead">${LISTE.length} Arten von Rätseln, jede mit fünf Stufen. Drei richtige in Folge bringen dich weiter.${n ? ` Bisher gelöst: ${n}.` : ''}</p>
<div class="kaps">${tages('d')}</div>
<a class="heute" href="#denken/mix"><b>Gemischt trainieren</b><span>Alle Arten durcheinander, auf deiner Stufe</span></a>
<div class="pick frei">${LISTE.map(a => { const [st, , n] = lage(a); return kachel2('#denken/' + a, ARTEN[a], `Stufe ${st}${n ? `, ${n} gelöst` : ''}`, n ? st / 5 : 0); }).join('')}</div>
<div class="panel rat"><h2>Sechs Werkzeuge für jedes Problem</h2><ol><li><b>Langsam lesen:</b> Was ist gegeben, was ist gefragt? Sag es in eigenen Worten.</li><li><b>Sichtbar machen:</b> Tabelle, Skizze oder Liste. Im Kopf hat nicht alles Platz.</li><li><b>Kleiner machen:</b> Löse zuerst denselben Fall mit 2 oder 3 statt mit 100.</li><li><b>Ausschliessen:</b> Streich, was sicher nicht geht. Was übrig bleibt, stimmt.</li><li><b>Rückwärts denken:</b> Beginne beim Ziel und frag, was davor sein musste.</li><li><b>Gegenbeispiel suchen:</b> Versuch deine Lösung zu widerlegen. Hält sie, ist sie gut.</li></ol></div>`;
}
// Die Aufgabe von gestern nicht stehen lassen
function frisch(key) { const a = Ueben.stand[key], t = api.today(), bleibt = a && a.tag === t && !a.fertig && a.x && (key === 'welt/heute' ? a.x.id === tagesfragen(t)[heute()[1]]?.id : stand().tag !== t); if (!bleibt) { delete Ueben.stand[key]; Ueben.neu(key); } Ueben.stand[key].tag = t; }
function drawWelt() {
  const [, k] = location.hash.slice(1).split('/'), box = $('weltbox'), A = k === 'geo' ? GEO : k !== 'fragen' && Object.hasOwn(WELT, k || '') && WELT[k];
  $('v-welt').classList.toggle('lesen', !!(A || k === 'mix' || k === 'heute'));
  if (k === 'heute') { frisch('welt/heute'); box.innerHTML = `${zurueck('#welt', 'Allgemeinbildung')}<h1>Fünf Fragen heute</h1><p class="lead">Rate mutig. Auch eine falsche Antwort hilft: Die Erklärung bleibt danach besser hängen.</p><div class="panel jetzt">${Ueben.block('welt/heute')}</div>`; return; }
  if (A || k === 'mix') { box.innerHTML = `${zurueck('#welt', 'Allgemeinbildung')}<h1>${A ? A[0] : 'Alles gemischt'}</h1><p class="lead">${k === 'geo' ? `${Laender.LIST.length} Hauptstädte und 26 Kantone, immer neu gemischt.` : 'Was du falsch hast, kommt morgen wieder, was du weisst, erst später.'}</p><div class="panel jetzt">${Ueben.block('welt/' + k)}</div>`; return; }
  const zahl = k => { const l = buch()[k], n = l.filter(x => sitzt(x.id)).length; return [`${n} von ${l.length} sitzen`, n / l.length]; }, alle = Object.keys(WELT).filter(k => k !== 'fragen');
  box.innerHTML = `<h1>Allgemeinbildung</h1><p class="lead">Wissen, das man im Leben, in Gesprächen und in den Nachrichten braucht. Jede Antwort mit einer kurzen Erklärung.</p>
<div class="kaps">${tages('w')}</div>
<a class="heute" href="#welt/mix"><b>Alles gemischt</b><span>${alle.reduce((s, k) => s + buch()[k].length, 0)} Fragen aus ${alle.length} Gebieten</span></a>
<div class="pick frei">${alle.map(k => kachel2('#welt/' + k, WELT[k], ...zahl(k))).join('')}${kachel2('#welt/geo', GEO, 'Alle Länder, alle Kantone', 0)}</div>
<div class="panel rat"><h2>So wächst deine Allgemeinbildung</h2><ol><li><b>Eine Nachricht pro Tag:</b> Lies einen Artikel ganz statt zehn Überschriften.</li><li><b>Nachfragen:</b> Schlag ein Wort nach, das du nicht kennst. Eines pro Tag sind 365 im Jahr.</li><li><b>Verbinden:</b> Wo liegt das? Wann war das? Was kam davor?</li><li><b>Erzählen:</b> Was du jemandem erklärst, vergisst du kaum mehr.</li><li><b>Prüfen:</b> Wer sagt das, woher weiss man es, und wer sieht es anders?</li></ol></div>`;
}
document.addEventListener('click', e => { const b = e.target.closest('[data-stufe]'); if (!b) return; const k = b.parentNode.dataset.art, v = lage(k); stand().stufe[k] = [Number(b.dataset.stufe), 0, v[2]]; api.save(); delete Ueben.stand['denken/' + k]; drawDenken(); document.querySelector(`[data-stufe="${b.dataset.stufe}"]`).focus({ preventScroll: true }); });

window.Denken = {
  init: x => { api = x; }, drawDenken, drawWelt, tages, ARTEN, buch, geo, fest, tagesfragen, tagesart, rollen, WELTEN, gilt,
  leer: () => ({ stufe: {}, tag: 0, w: {}, fuenf: [0, 0, 0] }),
  // Beim Laden einer Sicherung nur übernehmen, was es wirklich gibt
  clean(x) {
    const o = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {}, zahl = (l, n) => Array.isArray(l) && l.length === n && l.every(Number.isInteger), t = api.today(), ids = new Set(Object.values(buch()).flat().map(q => q.id)); x = o(x);
    return { stufe: Object.fromEntries(Object.entries(o(x.stufe)).filter(([k, v]) => LISTE.includes(k) && zahl(v, 3) && v[0] > 0 && v[0] < 6 && v[2] >= 0)), tag: x.tag === t ? t : 0, w: Object.fromEntries(Object.entries(o(x.w)).filter(([k, v]) => ids.has(k) && zahl(v, 2) && v[0] >= 0 && v[0] < 5 && v[1] <= t + 120)), fuenf: zahl(x.fuenf, 3) && x.fuenf[0] === t && x.fuenf[1] >= 0 && x.fuenf[1] <= FUENF && x.fuenf[2] >= 0 && x.fuenf[2] <= x.fuenf[1] ? x.fuenf : [0, 0, 0] };
  },
  // Lernbot: «Gib mir ein Rätsel», «Allgemeinbildung»
  ask(q) {
    const kurz = q.length < 60, w = /\b(?:logik|denk|knobel)?(?:rätsel|knobeleien)\b|\b(?:denk|knobel|logik)(?:sport|training|fallen|spiele?|aufgaben?|übung(?:en)?)\b|\b(?:logisch\w* denken|zahlenreihen?)\b/i;
    if (kurz && w.test(q) && !/kreuzwort|was ist|was sind|erklär|definition/i.test(q)) return `<p>Gerne, das trainiert den Kopf für alle Fächer:</p><p class="src"><a href="#denken/heute">Rätsel des Tages</a> <a href="#denken">Logisch denken</a></p>`;
    if (/\b(allgemeinbildung|allgemeinwissen)\b/i.test(q) && q.length < 60) return `<p>Fragen zu Schweiz, Welt, Geschichte, Politik, Kunst und mehr:</p><p class="src"><a href="#welt/heute">Fünf Fragen heute</a> <a href="#welt">Allgemeinbildung</a></p>`;
    return '';
  }
};
}
