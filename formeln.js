// Formelsammlung des Lernbots: erkennt Grössen an der Einheit, sucht die passende Formel und rechnet mit Rechenweg.
// Formeln.solve(Frage) gibt { title, text, note, s } oder null zurück.
{
const { show, sup } = Rechner, near = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));
// Grösse: [Name, Einheit, Wörter in der Frage]
const Q = {
  v: ['Geschwindigkeit', 'm/s', 'geschwindigkeit|tempo|wie schnell|aufprallgeschwindigkeit'], s: ['Weg', 'm', 'weg|strecke|distanz|wie weit|bremsweg|entfernung'], t: ['Zeit', 's', 'zeit|dauer|dauert|wie lange'],
  a: ['Beschleunigung', 'm/s²', 'beschleunigung|wie stark beschleunigt'], F: ['Kraft', 'N', 'kraft|gewichtskraft|kraefte'], m: ['Masse', 'kg', 'masse|wie schwer|gewicht'],
  h: ['Höhe', 'm', 'hoehe|wie hoch|tiefe'], Ek: ['Kinetische Energie', 'J', 'kinetische|bewegungsenergie|energie'], Ep: ['Potentielle Energie', 'J', 'potentielle|potenzielle|lageenergie|hoehenenergie|energie'],
  W: ['Arbeit', 'J', 'arbeit|energie'], P: ['Leistung', 'W', 'leistung|wie viel watt'], p: ['Impuls', 'kg·m/s', 'impuls'], U: ['Spannung', 'V', 'spannung|wie viel volt'], R: ['Widerstand', 'Ω', 'widerstand|ohm'], I: ['Stromstärke', 'A', 'strom|stromstaerke|wie viel ampere'],
  Q: ['Ladung', 'C', 'ladung'], pr: ['Druck', 'Pa', 'druck'], A: ['Fläche', 'm²', 'flaeche|flaecheninhalt'], rho: ['Dichte', 'kg/m³', 'dichte'], V: ['Volumen', 'm³', 'volumen|rauminhalt'],
  f: ['Frequenz', 'Hz', 'frequenz'], T: ['Schwingungsdauer', 's', 'periodendauer|schwingungsdauer|periode'], l: ['Wellenlänge', 'm', 'wellenlaenge'], Th: ['Wärme', 'J', 'waerme|waermemenge|energie'], dT: ['Temperaturänderung', 'K', 'temperaturaenderung|temperaturunterschied|erwaermt'],
  n: ['Stoffmenge', 'mol', 'stoffmenge|wie viel mol|wie viele mol'], c: ['Konzentration', 'mol/l', 'konzentration|molaritaet'], M: ['Molare Masse', 'g/mol', 'molare masse|molmasse'], D: ['Federkonstante', 'N/m', 'federkonstante'], r: ['Radius', 'm', 'radius'], u: ['Umfang', 'm', 'umfang']
};
const SIGN = { Ek: 'E', Ep: 'E', Th: 'Q', pr: 'p', rho: 'ρ', l: 'λ', dT: 'ΔT', u: 'U' };
const sy = k => SIGN[k] || k;
const G = 9.81;
// Einheit → [Grösse nach Einheit, Faktor]. Die Zuordnung zur Formel macht die Suche.
const U = { 'km/h': ['v', 1 / 3.6], 'm/s²': ['a', 1], 'm/s2': ['a', 1], 'm/s^2': ['a', 1], 'm/s': ['v', 1], 'kg/m³': ['rho', 1], 'kg/m3': ['rho', 1], 'g/cm³': ['rho', 1000], 'g/cm3': ['rho', 1000], 'kg/l': ['rho', 1000], 'g/mol': ['M', 1], 'mol/l': ['c', 1], 'n/m': ['D', 1], 'n/cm': ['D', 100], mol: ['n', 1], mmol: ['n', .001],
  km: ['L', 1000], cm: ['L', .01], mm: ['L', .001], dm: ['L', .1], nm: ['L', 1e-9], m: ['L', 1], meter: ['L', 1], metern: ['L', 1], 'm²': ['A', 1], m2: ['A', 1], 'cm²': ['A', 1e-4], cm2: ['A', 1e-4], 'mm²': ['A', 1e-6], 'm³': ['V', 1], m3: ['V', 1], 'cm³': ['V', 1e-6], cm3: ['V', 1e-6], ml: ['V', 1e-6], dl: ['V', 1e-4], l: ['V', .001], liter: ['V', .001], 'dm³': ['V', .001],
  kg: ['m', 1], g: ['m', .001], mg: ['m', 1e-6], t: ['m', 1000], gramm: ['m', .001], kilo: ['m', 1], kilogramm: ['m', 1], ms: ['Z', .001], s: ['Z', 1], sek: ['Z', 1], sekunden: ['Z', 1], sekunde: ['Z', 1], min: ['Z', 60], minuten: ['Z', 60], minute: ['Z', 60], h: ['Z', 3600], std: ['Z', 3600], stunden: ['Z', 3600], stunde: ['Z', 3600],
  kn: ['F', 1000], n: ['F', 1], newton: ['F', 1], kj: ['E', 1000], j: ['E', 1], joule: ['E', 1], kwh: ['E', 3.6e6], kw: ['P', 1000], w: ['P', 1], watt: ['P', 1], mv: ['U', .001], kv: ['U', 1000], v: ['U', 1], volt: ['U', 1], ma: ['I', .001], a: ['I', 1], ampere: ['I', 1], 'kω': ['R', 1000], 'ω': ['R', 1], ohm: ['R', 1], coulomb: ['Q', 1], bar: ['pr', 1e5], pa: ['pr', 1], hpa: ['pr', 100], kpa: ['pr', 1000], hz: ['f', 1], khz: ['f', 1000], mhz: ['f', 1e6], ghz: ['f', 1e9], hertz: ['f', 1], '°c': ['dT', 1], grad: ['dT', 1], k: ['dT', 1], kelvin: ['dT', 1] };
const FITS = { L: ['s', 'h', 'l', 'r'], Z: ['t', 'T'], E: ['W', 'Ek', 'Ep', 'Th'] };
// Formel: Bild, Grössen, Auflösungen (Text und Rechnung), Bedingung in der Frage, Fach
const F = [
  ['v = s / t', { v: ['s / t', x => x.s / x.t], s: ['v · t', x => x.v * x.t], t: ['s / v', x => x.s / x.v] }, null, 'physik', /beschleunig|brems|stillstand|dem stand|der ruhe|anfaehrt|faellt|fallen/],
  ['s = ½ · v · t', { s: ['½ · v · t', x => x.v * x.t / 2], t: ['2 · s / v', x => 2 * x.s / x.v], v: ['2 · s / t', x => 2 * x.s / x.t] }, /beschleunig|brems|stillstand|dem stand|der ruhe|anfaehrt/],
  ['v = a · t', { v: ['a · t', x => x.a * x.t], a: ['v / t', x => x.v / x.t], t: ['v / a', x => x.v / x.a] }],
  ['s = ½ · a · t²', { s: ['½ · a · t²', x => x.a * x.t ** 2 / 2], a: ['2 · s / t²', x => 2 * x.s / x.t ** 2], t: ['√(2 · s / a)', x => Math.sqrt(2 * x.s / x.a)] }],
  ['v² = 2 · a · s', { v: ['√(2 · a · s)', x => Math.sqrt(2 * x.a * x.s)], a: ['v² / (2 · s)', x => x.v ** 2 / 2 / x.s], s: ['v² / (2 · a)', x => x.v ** 2 / 2 / x.a] }],
  ['v = √(2 · g · h)', { v: ['√(2 · g · h)', x => Math.sqrt(2 * G * x.h)], h: ['v² / (2 · g)', x => x.v ** 2 / 2 / G] }, /fall|faellt|falle|aufprall|sturz|wirf|werf|wurf|auftreff/],
  ['h = ½ · g · t²', { h: ['½ · g · t²', x => G * x.t ** 2 / 2], t: ['√(2 · h / g)', x => Math.sqrt(2 * x.h / G)] }, /fall|faellt|falle|sturz|brunnen/],
  ['F = m · a', { F: ['m · a', x => x.m * x.a], m: ['F / a', x => x.F / x.a], a: ['F / m', x => x.F / x.m] }],
  ['F = m · g', { F: ['m · g', x => x.m * G], m: ['F / g', x => x.F / G] }, /gewicht|schwerkraft|wie schwer/],
  ['Eₖ = ½ · m · v²', { Ek: ['½ · m · v²', x => x.m * x.v ** 2 / 2], v: ['√(2 · E / m)', x => Math.sqrt(2 * x.Ek / x.m)], m: ['2 · E / v²', x => 2 * x.Ek / x.v ** 2] }],
  ['Eₚ = m · g · h', { Ep: ['m · g · h', x => x.m * G * x.h], h: ['E / (m · g)', x => x.Ep / x.m / G], m: ['E / (g · h)', x => x.Ep / G / x.h] }],
  ['W = F · s', { W: ['F · s', x => x.F * x.s], F: ['W / s', x => x.W / x.s], s: ['W / F', x => x.W / x.F] }],
  ['Q = c · m · ΔT', { Th: ['c · m · ΔT', x => 4182 * x.m * x.dT] }, /wasser|tee/],
  ['P = W / t', { P: ['W / t', x => x.W / x.t], W: ['P · t', x => x.P * x.t], t: ['W / P', x => x.W / x.P] }],
  ['p = m · v', { p: ['m · v', x => x.m * x.v] }],
  ['F = D · s', { F: ['D · s', x => x.D * x.s], D: ['F / s', x => x.F / x.s], s: ['F / D', x => x.F / x.D] }],
  ['p = F / A', { pr: ['F / A', x => x.F / x.A], F: ['p · A', x => x.pr * x.A], A: ['F / p', x => x.F / x.pr] }],
  ['p = ρ · g · h', { pr: ['ρ · g · h', x => (x.rho || 1000) * G * x.h] }, /wasser|tiefe|tauch|schweredruck|see|meer/],
  ['ρ = m / V', { rho: ['m / V', x => x.m / x.V], m: ['ρ · V', x => x.rho * x.V], V: ['m / ρ', x => x.m / x.rho] }],
  ['U = R · I', { U: ['R · I', x => x.R * x.I], R: ['U / I', x => x.U / x.I], I: ['U / R', x => x.U / x.R] }],
  ['P = U · I', { P: ['U · I', x => x.U * x.I], U: ['P / I', x => x.P / x.I], I: ['P / U', x => x.P / x.U] }],
  ['Q = I · t', { Q: ['I · t', x => x.I * x.t], I: ['Q / t', x => x.Q / x.t], t: ['Q / I', x => x.Q / x.I] }],
  ['v = f · λ', { v: ['f · λ', x => x.f * x.l], f: ['v / λ', x => x.v / x.l], l: ['v / f', x => x.v / x.f] }],
  ['f = 1 / T', { f: ['1 / T', x => 1 / x.T], T: ['1 / f', x => 1 / x.f] }],
  ['A = π · r²', { A: ['π · r²', x => Math.PI * x.r ** 2] }, /kreis/, 'mathe'],
  ['U = 2 · π · r', { u: ['2 · π · r', x => 2 * Math.PI * x.r] }, /kreis/, 'mathe'],
  ['V = 4/3 · π · r³', { V: ['4/3 · π · r³', x => 4 / 3 * Math.PI * x.r ** 3] }, /kugel/, 'mathe'],
  ['V = π · r² · h', { V: ['π · r² · h', x => Math.PI * x.r ** 2 * x.h], h: ['V / (π · r²)', x => x.V / Math.PI / x.r ** 2] }, /zylinder|dose|roehre/, 'mathe'],
  ['V = ⅓ · π · r² · h', { V: ['⅓ · π · r² · h', x => Math.PI * x.r ** 2 * x.h / 3] }, /kegel/, 'mathe'],
  ['c = n / V', { c: ['n / V', x => x.n / x.V], n: ['c · V', x => x.c * x.V], V: ['n / c', x => x.n / x.c] }, null, 'chemie'],
  ['n = m / M', { n: ['m / M', x => x.m / x.M], m: ['n · M', x => x.n * x.M], M: ['m / n', x => x.m / x.n] }, null, 'chemie']
].map(([eq, by, when, s = 'physik', not]) => ({ eq, by, when, s, not, vars: Object.keys(by) }));
// Diese Formeln haben mehr Grössen, als sich auflösen lassen
Object.assign(F.find(x => x.eq === 'p = m · v'), { vars: ['p', 'm', 'v'] }); Object.assign(F.find(x => x.eq === 'p = ρ · g · h'), { vars: ['pr', 'h'] }); Object.assign(F.find(x => x.eq === 'Q = c · m · ΔT'), { vars: ['Th', 'm', 'dT'] });
for (const [eq, vars] of [['A = π · r²', ['A', 'r']], ['U = 2 · π · r', ['u', 'r']], ['V = 4/3 · π · r³', ['V', 'r']], ['V = π · r² · h', ['V', 'r', 'h']], ['V = ⅓ · π · r² · h', ['V', 'r', 'h']]]) F.find(x => x.eq === eq).vars = vars;

const fold = s => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
const unitRe = Object.keys(U).sort((a, b) => b.length - a.length).map(u => u.replace(/[/^]/g, '\\$&')).join('|');
function given(q) {
  const re = new RegExp(`(-?\\d+(?:\\.\\d+)?)\\s*(?:·\\s*10\\^?(-?\\d+)\\s*)?(${unitRe})(?![a-zäöü²³/\\d])`, 'giu'), out = [];
  for (const m of q.matchAll(re)) { const raw = m[3], key = raw.toLowerCase(), [d, k] = U[key]; out.push({ d, x: +m[1] * 10 ** +(m[2] || 0) * k, text: m[1] + ' ' + raw, i: m.index }); }
  return out;
}
const wanted = f => {
  const hits = Object.keys(Q).map(k => { const m = new RegExp(`(?:^|[^a-z])(?:${Q[k][2]})(?:[^a-z]|$)`).exec(f); return m && { k, i: m.index, n: m[0].length }; }).filter(Boolean).sort((a, b) => a.i - b.i || b.n - a.n);
  return hits;
};
// Welche Länge, Zeit oder Energie gemeint ist, sagt die Formel; ein Wort direkt davor entscheidet zuerst
function assign(F, target, gs, f) {
  const need = F.vars.filter(v => v !== target), used = new Set(), x = {}, from = {};
  if (need.length !== gs.length) return null;
  for (const v of need) {
    const g = gs.find((g, i) => !used.has(i) && (g.d === v || (FITS[g.d] || []).includes(v)) && (used.add(i), true));
    if (!g) return null; x[v] = g.x; from[v] = g.text;
  }
  return { x, from };
}
const unitOut = (k, y, chem, geo) => k === 'V' && geo && y < .1 ? [y * 1e6, 'cm³'] : k === 'V' && (chem || y < .1) ? [y * 1000, 'l'] : k === 'm' && (chem || Math.abs(y) < .1) ? [y * 1000, 'g'] : k === 'l' && y < 1e-5 ? [y * 1e9, 'nm'] : k === 'r' || k === 's' || k === 'h' || k === 'u' ? (y < .5 && y > 0 ? [y * 100, 'cm'] : [y, 'm']) : k === 'A' && y < .5 ? [y * 1e4, 'cm²'] : [y, Q[k][1]];
function solve(q) {
  q = q.replace(/(\d)[’' ](?=\d{3}(?!\d))/g, '$1').replace(/(\d),(?=\d)/g, '$1.').replace(/Ω/g, 'ω').replace(/(\d)\s*C\b(?!el)/g, '$1 coulomb').replace(/²/g, '²').replace(/\bpro\b\s*/g, '/').replace(/\s*\/\s*/g, '/').replace(/(?:kilometer\/stunde|kmh|stundenkilometer)/gi, 'km/h').replace(/meter\/sekunde/gi, 'm/s');
  q = q.replace(/von\s+(-?\d+(?:\.\d+)?)\s*(?:°\s*C|Grad)?\s+auf\s+(-?\d+(?:\.\d+)?)\s*(?:°\s*C|Grad)/i, (_, a, b) => `um ${Math.abs(b - a)} °C`);
  const f = fold(q), body = geo(f); if (body) return body;
  const gs = given(q); if (!gs.length || gs.length > 3) return null;
  if (/wasser/.test(f) && gs.some(g => g.d === 'dT')) for (const g of gs) if (g.d === 'V') { g.d = 'm'; g.x *= 1000; }
  let want = wanted(f); const seen = new Set(gs.map(g => g.d));
  // Die gesuchte Grösse darf nicht schon gegeben sein
  want = want.filter(w => !seen.has(w.k) && !(['s', 'h', 'l', 'r'].includes(w.k) && seen.has('L') && /(?:hoehe|tiefe|radius|weg|strecke|wellenlaenge)[a-z]*\s*(?:von|=|:|ist|betraegt)?\s*\d/.test(f.slice(w.i))));
  if (/durchmesser/.test(f)) { const g = gs.find(g => g.d === 'L'); if (g) { g.x /= 2; g.text = `½ · ${g.text}`; } }
  for (const w of want) {
    const list = F.filter(x => x.by[w.k] && (!x.when || x.when.test(f)) && !x.not?.test(f)).sort((a, b) => !!b.when - !!a.when);
    for (const x of list) {
      const a = assign(x, w.k, gs, f); if (!a) continue;
      const chem = x.s === 'chemie', v = { ...a.x }; if (chem) { if (v.m) v.m *= 1000; if (v.V) v.V *= 1000; }
      let y = x.by[w.k][1](v); if (!Number.isFinite(y)) return null; y = +y.toPrecision(12);
      const back = chem && (w.k === 'm' || w.k === 'V') ? y / 1000 : y, [z, unit] = unitOut(w.k, back, chem, x.s === 'mathe');
      const conv = Object.keys(v).filter(k => { const g = gs.find(g => g.text === a.from[k]); return g && !near(v[k], parseFloat(g.text)) && !g.text.startsWith('½'); }).map(k => `${sy(k)} = ${a.from[k].replace('ω', 'Ω')} = ${show(v[k])} ${chem && k === 'V' ? 'l' : chem && k === 'm' ? 'g' : Q[k][1]}`);
      const own = Object.keys(v).map(k => `${sy(k)} = ${show(v[k])} ${chem && k === 'V' ? 'l' : chem && k === 'm' ? 'g' : Q[k][1]}`).join(', ');
      const g = /g/.test(x.by[w.k][0].replace(/[^g]/g, '')) ? ' Mit g = 9.81 m/s².' : '', rho = x.eq === 'p = ρ · g · h' ? ' Dichte von Wasser: 1000 kg/m³.' : x.eq[0] === 'Q' && w.k === 'Th' ? ' Für Wasser gilt c = 4182 J/(kg·K).' : '';
      const alt = w.k === 'v' && unit === 'm/s' ? ` Das sind ${show(+(z * 3.6).toPrecision(4))} km/h.` : w.k === 'rho' ? ` Das sind ${show(+(z / 1000).toPrecision(4))} g/cm³.` : w.k === 'pr' && z >= 1e4 ? ` Das sind ${show(+(z / 1e5).toPrecision(4))} bar.` : w.k === 't' && z >= 120 ? ` Das sind ${show(+(z / 60).toPrecision(4))} min${z >= 7200 ? ` oder ${show(+(z / 3600).toPrecision(4))} h` : ''}.` : w.k === 's' && unit === 'm' && z >= 2000 ? ` Das sind ${show(+(z / 1000).toPrecision(4))} km.` : '';
      const four = +z.toPrecision(4);
      return { s: x.s, title: `${sy(w.k)} ${near(four, z) ? '=' : '≈'} ${show(four)} ${unit}`, text: `Gegeben: ${own}.${conv.length ? ` Umgerechnet: ${conv.join(', ')}.` : ''} Formel: ${x.eq}${x.by[w.k][0] === x.eq.split(' = ')[1] ? '' : `, umgestellt ${sy(w.k)} = ${x.by[w.k][0]}`}.${g}${rho}${alt}`, note: `Gesucht war: ${Q[w.k][0]}. Prüf, ob die Formel zu deiner Aufgabe passt.`, k: Q[w.k][0] };
    }
  }
  return null;
}
// ---- Flächen und Körper: Die Masse stehen in der Frage, mit oder ohne Einheit ----
const SHAPE = [
  ['Würfel', /wuerfel/, { V: ['a³', a => a ** 3], O: ['6 · a²', a => 6 * a * a] }], ['Quader', /quader|schachtel|aquarium/, { V: ['a · b · c', (a, b, c) => a * b * c], O: ['2 · (a · b + a · c + b · c)', (a, b, c) => 2 * (a * b + a * c + b * c)] }],
  ['Rechteck', /rechteck/, { A: ['a · b', (a, b) => a * b], U: ['2 · (a + b)', (a, b) => 2 * (a + b)], d: ['√(a² + b²)', (a, b) => Math.hypot(a, b)] }], ['Quadrat', /\bquadrat(s|es)?\b/, { A: ['a²', a => a * a], U: ['4 · a', a => 4 * a], d: ['a · √2', a => a * Math.SQRT2] }],
  ['Parallelogramm', /parallelogramm/, { A: ['a · h', (a, h) => a * h] }], ['Trapez', /trapez/, { A: ['½ · (a + c) · h', (a, c, h) => (a + c) * h / 2] }], ['Raute', /raute|rhombus|drachenviereck/, { A: ['½ · e · f', (e, f) => e * f / 2] }],
  ['Dreieck', /dreieck/, { A: ['½ · g · h', (g, h) => g * h / 2], U: ['a + b + c', (a, b, c) => a + b + c] }], ['Pyramide', /pyramide/, { V: ['⅓ · G · h', null] }], ['Prisma', /prisma/, { V: ['G · h', null] }],
  ['Kugel', /kugel/, { V: ['4/3 · π · r³', null], O: ['4 · π · r²', r => 4 * Math.PI * r * r] }], ['Zylinder', /zylinder/, { V: ['π · r² · h', null], O: ['2 · π · r · (r + h)', (r, h) => 2 * Math.PI * r * (r + h)] }], ['Kegel', /\bkegel/, { V: ['⅓ · π · r² · h', null] }], ['Kreis', /kreis/, { A: ['π · r²', r => Math.PI * r * r], U: ['2 · π · r', r => 2 * Math.PI * r] }]
];
const KINDS = [['O', /oberflaeche/, 'Oberfläche', '²'], ['V', /volumen|rauminhalt/, 'Volumen', '³'], ['A', /flaeche|wie gross ist (das|ein)/, 'Fläche', '²'], ['U', /umfang/, 'Umfang', ''], ['d', /diagonale/, 'Diagonale', '']];
const about = x => { const y = +x.toPrecision(4); return [near(y, x) ? '=' : '≈', show(y)]; };
function lengths(f) {
  const n = [...f.matchAll(/(\d+(?:\.\d+)?)\s*(km|cm|mm|dm|m)?(?![a-z\d])/g)], unit = n.find(m => m[2])?.[2] || '', L = { km: 1000, m: 1, dm: .1, cm: .01, mm: .001 };
  return { unit, at: n.map(m => m.index), list: n.map(m => +(+m[1] * (m[2] ? L[m[2]] / L[unit] : 1)).toPrecision(12)) };
}
function geo(f) {
  const { unit, at, list } = lengths(f), u = e => unit ? ' ' + unit + e : '';
  if (/hypotenuse|kathete|pythagoras|rechtwinklig/.test(f) && list.length === 2 && !/flaeche|umfang|winkel/.test(f)) {
    const m = /hypotenuse[^\d]{0,16}(?=\d)/.exec(f), i = m && !/kathete/.test(m[0]) ? at.findIndex(a => a >= m.index + m[0].length) : -1, [a, b] = i >= 0 ? [list[i], list[1 - i]] : list; if (i >= 0 && a <= b) return null;
    const x = i >= 0 ? Math.sqrt(a * a - b * b) : Math.hypot(a, b), [s, y] = about(x);
    return { s: 'mathe', title: `${i >= 0 ? 'Kathete' : 'Hypotenuse'} ${s} ${y}${u('')}`, text: i >= 0 ? `Satz des Pythagoras: a² + b² = c², umgestellt a = √(c² − b²) = √(${show(a * a)} − ${show(b * b)}) = √${show(+(a * a - b * b).toPrecision(12))}.` : `Satz des Pythagoras: c = √(a² + b²) = √(${show(a * a)} + ${show(b * b)}) = √${show(+(a * a + b * b).toPrecision(12))}.`, note: 'Gilt nur im rechtwinkligen Dreieck. Die Hypotenuse liegt dem rechten Winkel gegenüber.', k: 'Satz des Pythagoras' };
  }
  const shape = SHAPE.find(x => x[1].test(f)), kind = shape && KINDS.find(k => k[1].test(f) && shape[2][k[0]]); if (!kind) return null;
  const [name, fn] = shape[2][kind[0]]; if (!fn || fn.length !== list.length || !list.every(Boolean)) return null;
  // Beim Trapez gehört die Höhe ans Ende
  if (shape[0] === 'Trapez') { const h = /hoehe[^\d]{0,10}(?=\d)/.exec(f), i = h ? at.findIndex(a => a >= h.index + h[0].length) : -1; if (i >= 0) list.push(...list.splice(i, 1)); }
  if (/durchmesser/.test(f)) list[0] /= 2;
  const vars = [...new Set(name.match(/\b[a-z]\b/g))], [s, y] = about(fn(...list));
  return { s: 'mathe', title: `${kind[0]} ${s} ${y}${u(kind[3])}`, text: `${kind[2]} ${shape[0]}: ${kind[0]} = ${name} mit ${vars.map((v, i) => `${v} = ${show(list[i])}${u('')}`).join(', ')}.`, note: 'Mach zuerst eine Skizze und schreib alle Masse an.', k: shape[0] };
}
// ---- Zahlensysteme, Zinsen, Zerfall, pH, Parabeln und Vektoren ----
const ROMAN = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
const toRoman = n => { let s = ''; for (const [v, r] of ROMAN) while (n >= v) { s += r; n -= v; } return s; };
function extra(raw) {
  const q = raw.normalize('NFKC').trim().replace(/[?!.]+$/, ''), f = fold(q).replace(/(\d)[’' ](?=\d{3}(?!\d))/g, '$1'); let m;
  // Römische Zahlen
  if (/roemisch/.test(f)) {
    if ((m = /\b(\d{1,4})\b/.exec(f)) && +m[1] && +m[1] < 4000) return { s: 'mathe', title: `${m[1]} = ${toRoman(+m[1])}`, text: 'M = 1000, D = 500, C = 100, L = 50, X = 10, V = 5, I = 1. Eine kleinere Zahl vor einer grösseren wird abgezogen.', note: '' };
    if ((m = q.split(/[^A-Za-z]+/).find(w => /^[MDCLXVI]+$/.test(w)))) { let n = 0, s = m; for (const [v, r] of ROMAN) while (s.startsWith(r)) { n += v; s = s.slice(r.length); } if (!s && toRoman(n) === m) return { s: 'mathe', title: `${m} = ${n}`, text: 'M = 1000, D = 500, C = 100, L = 50, X = 10, V = 5, I = 1. Eine kleinere Zahl vor einer grösseren wird abgezogen.', note: '' }; }
  }
  // Binär und hexadezimal
  if (/binaer|dual(zahl|system)|dezimal|\bhex/.test(f)) {
    const hexIn = /(?:hex\w*\s+|0x)([0-9a-f]+)\b|\b([0-9a-f]+) (?:hex\w*)/.exec(f.replace(/in(s)? (hex\w*)/, '')), binIn = /\b([01]{2,24})\b/.exec(f), toBin = /(in|ins|als) (eine )?(binaer|dual)/.test(f), toHex = /(in|ins|als) (eine )?hex/.test(f), dec = /\b(\d{1,9})\b/.exec(f);
    const how = (n, b) => { const out = []; while (n && out.length < 9) { out.push(`${n} : ${b} = ${Math.floor(n / b)} Rest ${n % b > 9 ? (n % b).toString(16).toUpperCase() : n % b}`); n = Math.floor(n / b); } return out.join(', ') + (n ? ' …' : '') + '. Die Reste von hinten nach vorne lesen.'; };
    if ((toBin || toHex) && dec && !(toHex && /binaer/.test(f.replace(/(in|als) (eine )?hex.*/, '')))) { const n = +dec[1], b = toBin ? 2 : 16; return { s: 'informatik', title: `${show(n)} = ${n.toString(b).toUpperCase()} (${toBin ? 'binär' : 'hexadezimal'})`, text: n ? how(n, b) : 'Null bleibt null.', note: '', k: 'Binärsystem' }; }
    if (binIn && /binaer|dual/.test(f)) { const w = binIn[1], n = parseInt(w, 2); return { s: 'informatik', title: `${w} (binär) = ${show(n)}`, text: `Von rechts zählen die Stellen 1, 2, 4, 8 und so weiter: ${[...w].map((d, i) => d === '1' ? show(2 ** (w.length - 1 - i)) : '').filter(Boolean).join(' + ') || 0} = ${show(n)}. Hexadezimal: ${n.toString(16).toUpperCase()}.`, note: '', k: 'Binärsystem' }; }
    const h = hexIn && (hexIn[1] || hexIn[2]); if (h && h.length < 9 && (/\d/.test(h) || /^[A-F]+$/.test(q.split(/\s+/).find(w => fold(w) === h) || ''))) { const n = parseInt(h, 16); return { s: 'informatik', title: `${h.toUpperCase()} (hexadezimal) = ${show(n)}`, text: `Von rechts zählen die Stellen 1, 16, 256 und so weiter, A bis F stehen für 10 bis 15: ${[...h].map((d, i) => `${parseInt(d, 16)} · ${show(16 ** (h.length - 1 - i))}`).join(' + ')} = ${show(n)}. Binär: ${n.toString(2)}.`, note: '', k: 'Hexadezimalsystem' }; }
  }
  const x = f.replace(/(\d),(?=\d)/g, '$1.');
  // Zinseszins
  if (/zins|anleg|verzins|spare/.test(x) && (m = /(\d+(?:\.\d+)?)\s*(?:%|prozent)/.exec(x))) {
    const y = /(\d+)\s*jahre?n?/.exec(x), k = /(?:(?:fr\.?|chf|franken|euro)\s*(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s*(?:fr\b|fr\.|chf|franken|euro))/.exec(x);
    if (y && k) { const K = +(k[1] || k[2]), n = +y[1], e = K * (1 + m[1] / 100) ** n, money = z => show(+z.toFixed(2)); if (n < 201 && Number.isFinite(e)) return { s: 'mathe', title: `Nach ${n} Jahren: ${money(e)}`, text: `Zinseszins: K · (1 + p/100)ⁿ = ${show(K)} · ${show(1 + m[1] / 100)}${sup(n)} ≈ ${money(e)}. Davon sind ${money(e - K)} Zins.`, note: `Ohne Zinseszins wären es ${money(K + K * m[1] / 100 * n)}.`, k: 'Exponentielles Wachstum' }; }
  }
  // Zerfall
  if (/halbwertszeit/.test(x)) {
    const n = [...x.matchAll(/(\d+(?:\.\d+)?)\s*(jahre?n?|tage?n?|stunden?|minuten?|sekunden?|h|min|s|d)\b/g)], h = /halbwertszeit[^\d]{0,14}(\d+(?:\.\d+)?)/.exec(x), T = n.length === 2 && n[0][2][0] === n[1][2][0] && h && n.find(z => z[1] === h[1]);
    if (T && +T[1]) { const t = n.find(z => z !== T), c = t[1] / T[1], p = 100 * .5 ** c; return { s: 'physik', title: `Noch ${about(p).join(' ').replace('= ', '')} % übrig`, text: `Zeit durch Halbwertszeit: ${show(+t[1])} : ${show(+T[1])} = ${about(c)[1]}. Dann ½ hoch ${about(c)[1]} = ${about(p / 100)[1]}.`, note: 'Nach jeder Halbwertszeit halbiert sich, was noch da ist.', k: 'Halbwertszeit' }; }
  }
  // pH starker Säuren und Basen
  if (/\bph\b|ph-?wert/.test(x) && (m = /(\d+(?:\.\d+)?(?:e-?\d+)?)(?:\s*[·*]\s*10\^?(-?\d+))?\s*(m?mol\/l|\bm\b)/.exec(x))) {
    const c = m[1] * 10 ** +(m[2] || 0) * (/^mmol/.test(m[3]) ? .001 : 1), base = /natronlauge|naoh|koh|lauge|base\b/.test(x), two = /schwefelsaeure|h2so4/.test(x) ? 2 : 1, weak = /essig|ammoniak|nh3|kohlensaeure|hf\b|schwache/.test(x), p = -Math.log10(c * two);
    if (!weak && c > 0 && p > -1.2 && p < 6.5) return { s: 'chemie', title: `pH ${about(base ? 14 - p : p).join(' ')}`, text: `${base ? `pOH = −log(${show(c)}) ${about(p).join(' ')}, dann pH = 14 − pOH.` : `pH = −log(c(H₃O⁺)) = −log(${show(c * two)}).${two === 2 ? ' Schwefelsäure gibt pro Teilchen zwei Protonen ab, das zweite nicht ganz vollständig.' : ''}`}`, note: 'Gilt für starke Säuren und Basen, die vollständig reagieren.', k: 'pH-Wert' };
  }
  // Nullstellen und Scheitelpunkt
  if ((m = /(nullstellen?|scheitel\w*).*?((?:-|\+)?\s*[\d.]*\s*\*?\s*x\s*(?:\^2|²).*|(?:f\(x\)|y)\s*=.*)$/.exec(fold(raw.trim().replace(/[?!.]+$/, '').replace(/(\d),(?=\d)/g, '$1.').replace(/[−–]/g, '-').replace(/²/g, '^2'))))) {
    const body = m[2].replace(/^(?:f\(x\)|y)\s*=/, '').replace(/\s*=\s*0$/, '').trim(); if (/[^\dx+\-*/^().\s]/.test(body)) return null;
    if (m[1][0] === 'n') { const r = Rechner.solve(body + ' = 0'); return r && { ...r, s: 'mathe', text: 'Nullstellen: Funktion gleich null setzen. ' + r.text, k: 'Nullstelle' }; }
    const t = body.replace(/\s+/g, '').replace(/\*/g, ''), num = v => v === '' || v === '+' ? 1 : v === '-' ? -1 : +v; let a = 0, b = 0, c = 0, ok = true;
    for (const p of t.match(/[+-]?[^+-]+/g) || []) { const z = /^([+-]?[\d.]*)x(\^2)?$/.exec(p); if (z) z[2] ? a += num(z[1]) : b += num(z[1]); else if (/^[+-]?[\d.]+$/.test(p)) c += +p; else ok = false; }
    if (!ok || !a) return null; const xs = +(-b / 2 / a).toPrecision(12) || 0, ys = +(c - b * b / 4 / a).toPrecision(12) || 0;
    return { s: 'mathe', title: `Scheitelpunkt S(${show(xs)} / ${show(ys)})`, text: `x = −b / 2a = ${show(xs)}. Eingesetzt: y = ${show(ys)}. Die Parabel ist nach ${a > 0 ? 'oben' : 'unten'} geöffnet, also ist es der ${a > 0 ? 'tiefste' : 'höchste'} Punkt.`, note: 'Scheitelform: y = a · (x − u)² + v mit S(u / v).', k: 'Quadratische Funktion' };
  }
  // Vektoren: (1, 2, 3) und (4, 5, 6)
  if (/vektor|skalarprodukt|kreuzprodukt|betrag|winkel zwischen/.test(f)) {
    const v = [...q.matchAll(/\(([^()]+)\)/g)].map(z => z[1].split(/[;|/]/.test(z[1]) ? /[;|/]/ : ',').map(n => +n.trim().replace(',', '.').replace(/[−–]/, '-'))); if (!v.length || v.length > 2 || v.some(a => a.length < 2 || a.length > 3 || a.some(n => !Number.isFinite(n))) || (v[1] && v[1].length !== v[0].length)) return null;
    const [a, b] = v, len = a => Math.hypot(...a), dot = b && a.reduce((s, n, i) => s + n * b[i], 0), p = n => n < 0 ? `(${show(n)})` : show(n), sum = a => a.map(n => p(n) + '²').join(' + ');
    if (!b) return { s: 'mathe', title: `Länge ${about(len(a)).join(' ')}`, text: `Betrag: √(${sum(a)}) = √${show(+a.reduce((s, n) => s + n * n, 0).toPrecision(12))}.`, note: '', k: 'Vektor' };
    if (/kreuz|vektorprodukt/.test(f) && a.length === 3) { const c = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]].map(n => n || 0); return { s: 'mathe', title: `Vektorprodukt = (${c.map(show).join(' / ')})`, text: `Komponenten: a₂b₃ − a₃b₂, a₃b₁ − a₁b₃, a₁b₂ − a₂b₁. Der neue Vektor steht senkrecht auf beiden, seine Länge ${about(len(c)).join(' ')} ist die Fläche des Parallelogramms.`, note: '', k: 'Skalarprodukt' }; }
    if (/winkel/.test(f)) { if (!len(a) || !len(b)) return null; const w = Math.acos(Math.max(-1, Math.min(1, dot / len(a) / len(b)))) * 180 / Math.PI; return { s: 'mathe', title: `Winkel ${about(w).join(' ')}°`, text: `cos φ = (a · b) / (|a| · |b|) = ${show(dot)} / (${about(len(a))[1]} · ${about(len(b))[1]}) ≈ ${about(dot / len(a) / len(b))[1]}.`, note: 'Skalarprodukt null heisst: rechter Winkel.', k: 'Skalarprodukt' }; }
    if (/skalar/.test(f)) return { s: 'mathe', title: `Skalarprodukt = ${show(+dot.toPrecision(12))}`, text: `${a.map((n, i) => `${p(n)} · ${p(b[i])}`).join(' + ')} = ${show(+dot.toPrecision(12))}.${dot ? '' : ' Die Vektoren stehen senkrecht aufeinander.'}`, note: '', k: 'Skalarprodukt' };
  }
  return null;
}
// «Formel für kinetische Energie»: alle Formeln zu einer Grösse
function find(q) {
  const f = fold(q); if (!/\bformeln?\b|wie (berechne|rechne)|berechnet man/.test(f)) return null;
  const shape = SHAPE.find(x => x[1].test(f)), one = shape && KINDS.find(k => k[1].test(f) && shape[2][k[0]]);
  if (shape) { const l = Object.entries(shape[2]).filter(([k]) => !one || k === one[0]); return { s: 'mathe', k: shape[0], list: l.map(([k, [t]]) => `${KINDS.find(z => z[0] === k)[2]}: ${k} = ${t}`) }; }
  const w = wanted(f)[0]; if (!w) return null;
  const list = F.filter(x => x.by[w.k] && x.s !== 'mathe');
  return list.length ? { s: list[0].s, k: Q[w.k][0], list: list.map(x => { const e = x.by[w.k][0]; return `${sy(w.k)} = ${e}`; }) } : null;
}
window.Formeln = { solve, find, extra };
}
