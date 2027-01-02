// Formelsammlung des Lernbots: erkennt Grössen an der Einheit, sucht die passende Formel und rechnet mit Rechenweg.
// Formeln.solve(Frage) gibt { title, text, note, s } oder null zurück.
{
const { show, sup } = Rechner, near = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));
// Grösse: [Name, Einheit, Wörter in der Frage]
const Q = {
  v: ['Geschwindigkeit', 'm/s', '(?:durchschnitts)?geschwindigkeit|(?:durchschnitts)?tempo|wie schnell|aufprallgeschwindigkeit'], s: ['Weg', 'm', 'weg|strecke|distanz|wie weit|bremsweg|entfernung'], t: ['Zeit', 's', 'zeit|fallzeit|fahrzeit|dauer|dauert|wie lange'],
  a: ['Beschleunigung', 'm/s²', 'beschleunigung|wie stark beschleunigt|\\w*verzoegerung'], F: ['Kraft', 'N', 'kraft|gewichtskraft|kraefte|federkraft'], m: ['Masse', 'kg', 'masse|wie schwer|gewicht'],
  h: ['Höhe', 'm', 'hoehe|fallhoehe|wie hoch|tiefe|wie tief|wie weit faellt'], Ek: ['Kinetische Energie', 'J', 'kinetische|bewegungsenergie|energie'], Ep: ['Potentielle Energie', 'J', 'potentielle|potenzielle|lageenergie|hoehenenergie|energie'],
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
  ['v = g · t', { v: ['g · t', x => G * x.t], t: ['v / g', x => x.v / G] }, /fall|faellt|falle|aufprall|sturz/],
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
  const re = new RegExp(`(-?\\d+(?:\\.\\d+)?)\\s*(?:·\\s*10\\^?(-?\\d+)\\s*)?(${unitRe})(?![a-zäöü²³/\\d^])`, 'giu'), out = [];
  for (const m of q.matchAll(re)) { const raw = m[3], key = raw.toLowerCase(), [d, k] = U[key]; out.push({ d, x: +m[1] * 10 ** +(m[2] || 0) * k, text: (m[2] ? `${m[1]} · 10${sup(+m[2])}` : m[1]) + ' ' + raw, i: m.index }); }
  return out;
}
const wanted = f => {
  const hits = Object.keys(Q).map(k => { const m = new RegExp(`(?:^|[^a-z])(?:${Q[k][2]})(?:[^a-z]|$)`).exec(f); return m && { k, i: m.index, n: m[0].length }; }).filter(Boolean).sort((a, b) => a.i - b.i || b.n - a.n);
  return hits;
};
// «F = 10 N, m = 2 kg, a = ?», «gesucht: a»
const MEANS = { E: ['Ek', 'Ep', 'W'], p: ['pr', 'p'], Q: ['Q', 'Th'], 'ρ': ['rho'], 'λ': ['l'] };
const symbol = q => { const m = /(?:^|[\s,;.(])([A-Za-zρλ])\s*(?:=\s*\?|\?|(?:ist |wird )?gesucht)/.exec(q) || /(?:gesucht|berechne|bestimme|finde|wie gross ist)\s*(?:ist|wird)?\s*:?\s*([A-Za-zρλ])(?=[\s?.!,]|$)/i.exec(q); return m ? (MEANS[m[1]] || (Q[m[1]] ? [m[1]] : [])).map(k => ({ k, i: m.index, n: 1 })) : []; };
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
// Reisen mit Kilometern und Stunden direkt in km/h rechnen
const clock = h => { if (!(h < 1e9)) return ''; const m = Math.round(h * 60), r = m % 60; return near(m, h * 60) && m >= 60 ? `${Math.floor(m / 60)} h${r ? ` ${r} min` : ''}` : h < 1 || !near(m, h * 60) ? `${near(m, h * 60) ? '' : 'rund '}${m >= 60 ? `${Math.floor(m / 60)} h ${r} min` : m + ' min'}` : ''; };
function trip(k, { x, from }, gs) {
  const s = x.s / 1000, t = x.t / 3600, v = x.v * 3.6, y = { v: s / t, s: v * t, t: s / v }[k]; if (!Number.isFinite(y)) return null;
  const unit = { v: 'km/h', s: 'km', t: 'h' }, val = { s, t, v }, four = +y.toPrecision(4), n = z => show(+z.toPrecision(6)), has = Object.keys(from), form = { v: ['s / t', `${n(s)} : ${n(t)}`], s: ['v · t', `${n(v)} · ${n(t)}`], t: ['s / v', `${n(s)} : ${n(v)}`] }[k];
  const min = has.includes('t') && /min/i.test(from.t) ? ` ${from.t} sind ${n(t)} h (durch 60 teilen).` : '';
  return { s: 'physik', title: `${k} ${near(four, y) ? '=' : '≈'} ${show(four)} ${unit[k]}${k === 't' && clock(y) ? ` (${clock(y)})` : ''}`, text: `Gegeben: ${has.map(z => `${z} = ${n(val[z])} ${unit[z]}`).join(', ')}.${min} Formel: ${k} = ${form[0]} = ${form[1]}.${k === 'v' ? ` Das sind ${show(+(y / 3.6).toPrecision(4))} m/s.` : ''}`, note: `Gesucht war: ${Q[k][0]}. Das ist der Durchschnitt über die ganze Fahrt.`, k: Q[k][0] };
}
// 2*10^-3, 2·10⁻³, 2e-3 und 10^-3 einheitlich als 2·10^-3
const power = q => q.replace(/[−⁻]/g, '-').replace(/10(-?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, e) => '10^' + e.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(d))).replace(/(\d)e(-?\d+)\b/g, '$1·10^$2').replace(/(\d)\s*[*x×]\s*10\^/g, '$1·10^').replace(/(^|[^\d.·^])(\s*)10\^(?=-?\d)/g, (z, a, b, i, s) => /·\s*$/.test(s.slice(0, i + a.length + b.length)) ? z : `${a}${b}1·10^`);
function solve(q) {
  q = power(q).replace(/(m|\/s)\^([23])\b/g, '$1$2').replace(/(\d)[’' ](?=\d{3}(?!\d))/g, '$1').replace(/(\d),(?=\d)/g, '$1.').replace(/Ω/g, 'ω').replace(/(\d)\s*C\b(?!el)/g, '$1 coulomb').replace(/²/g, '²').replace(/\bpro\b\s*/g, '/').replace(/\s*\/\s*/g, '/').replace(/(?:kilometer\/stunde|kmh|stundenkilometer)/gi, 'km/h').replace(/meter\/sekunde/gi, 'm/s');
  q = q.replace(/von\s+(-?\d+(?:\.\d+)?)\s*(?:°\s*C|Grad)?\s+auf\s+(-?\d+(?:\.\d+)?)\s*(?:°\s*C|Grad)/i, (all, a, b) => /e/.test(String(Math.abs(b - a))) ? all : `um ${Math.abs(b - a)} °C`);
  const f = fold(q), body = geo(f); if (body) return body;
  if (/halb(?:kugel|kreis)/.test(f)) return null;
  const gs = given(q); if (!gs.length || gs.length > 3) return null;
  // Bei Zylinder und Kegel steht der Radius zuerst, auch wenn die Frage mit der Höhe beginnt
  if (/zylinder|kegel|dose|roehre/.test(f) && gs.length === 2 && gs.every(g => g.d === 'L')) { const r = f.search(/\br\s*=|radius|durchmesser|\bd\s*=/), h = f.search(/\bh\s*=|hoehe|hoch/); if (h >= 0 && r > h) gs.reverse(); }
  if (/wasser/.test(f) && gs.some(g => g.d === 'dT')) for (const g of gs) if (g.d === 'V') { g.d = 'm'; g.x *= 1000; }
  let want = wanted(f); if (!want.length) want = symbol(q); const seen = new Set(gs.map(g => g.d));
  // Die gesuchte Grösse darf nicht schon gegeben sein
  want = want.filter(w => !seen.has(w.k) && !(['s', 'h', 'l', 'r'].includes(w.k) && seen.has('L') && /(?:hoehe|tiefe|radius|weg|strecke|wellenlaenge)[a-z]*\s*(?:von|=|:|ist|betraegt)?\s*\d/.test(f.slice(w.i))));
  if (/durchmesser|(?=.*(kreis|kugel|zylinder|kegel|dose|roehre|rohr)).*\bd\s*=\s*[\d.]+\s*(mm|cm|dm|m|km)?(?![a-z\/])/.test(f)) { const g = gs.find(g => g.d === 'L'); if (g) { g.x /= 2; g.text = `½ · ${g.text}`; } }
  for (const w of want) {
    const list = F.filter(x => x.by[w.k] && (!x.when || x.when.test(f)) && !x.not?.test(f)).sort((a, b) => !!b.when - !!a.when);
    for (const x of list) {
      const a = assign(x, w.k, gs, f); if (!a) continue;
      if (x.eq === 'v = s / t' && gs.every(g => /(?:km|km\/h|h|std|stunden?|min|minuten?)$/i.test(g.text)) && gs.some(g => /km/i.test(g.text))) return trip(w.k, a, gs);
      const chem = x.s === 'chemie', v = { ...a.x }; if (chem) { if (v.m) v.m *= 1000; if (v.V) v.V *= 1000; }
      let y = x.by[w.k][1](v); if (!Number.isFinite(y)) return null; y = +y.toPrecision(12);
      const back = chem && (w.k === 'm' || w.k === 'V') ? y / 1000 : y, [z, unit] = unitOut(w.k, back, chem, x.s === 'mathe');
      const conv = Object.keys(v).filter(k => { const g = gs.find(g => g.text === a.from[k]); return g && !near(v[k], parseFloat(g.text)) && !g.text.startsWith('½'); }).map(k => `${sy(k)} = ${a.from[k].replace('ω', 'Ω')} = ${show(v[k])} ${chem && k === 'V' ? 'l' : chem && k === 'm' ? 'g' : Q[k][1]}`);
      const own = Object.keys(v).map(k => `${sy(k)} = ${show(v[k])} ${chem && k === 'V' ? 'l' : chem && k === 'm' ? 'g' : Q[k][1]}`).join(', ');
      const g = /g/.test(x.by[w.k][0].replace(/[^g]/g, '')) ? ' Mit g = 9.81 m/s².' : '', rho = x.eq === 'p = ρ · g · h' ? ' Dichte von Wasser: 1000 kg/m³.' : x.eq[0] === 'Q' && w.k === 'Th' ? ' Für Wasser gilt c = 4182 J/(kg·K).' : '';
      const alt = w.k === 'v' && unit === 'm/s' ? ` Das sind ${show(+(z * 3.6).toPrecision(4))} km/h.` : w.k === 'rho' ? ` Das sind ${show(+(z / 1000).toPrecision(4))} g/cm³.` : /^(W|E|J)/.test(w.k) && w.k !== 'Ek' && z >= 3.6e5 ? ` Das sind ${show(+(z / 3.6e6).toPrecision(4))} kWh.` : w.k === 'pr' && z >= 1e4 ? ` Das sind ${show(+(z / 1e5).toPrecision(4))} bar.` : w.k === 't' && z >= 120 ? ` Das sind ${show(+(z / 60).toPrecision(4))} min${z >= 7200 ? ` oder ${show(+(z / 3600).toPrecision(4))} h` : ''}.` : w.k === 's' && unit === 'm' && z >= 2000 ? ` Das sind ${show(+(z / 1000).toPrecision(4))} km.` : '';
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
  ['Halbkugel', /(?:^|[^a-z])halbkugel/, { V: ['2/3 · π · r³', r => 2 / 3 * Math.PI * r ** 3], O: ['3 · π · r²', r => 3 * Math.PI * r * r] }], ['Halbkreis', /(?:^|[^a-z])halbkreis/, { A: ['½ · π · r²', r => Math.PI * r * r / 2], U: ['π · r + 2 · r', r => Math.PI * r + 2 * r] }],
  ['Kugel', /kugel/, { V: ['4/3 · π · r³', null], O: ['4 · π · r²', r => 4 * Math.PI * r * r] }], ['Zylinder', /zylinder/, { V: ['π · r² · h', null], O: ['2 · π · r · (r + h)', (r, h) => 2 * Math.PI * r * (r + h)] }], ['Kegel', /\bkegel/, { V: ['⅓ · π · r² · h', null] }], ['Kreis', /kreis/, { A: ['π · r²', r => Math.PI * r * r], U: ['2 · π · r', r => 2 * Math.PI * r] }]
];
const BARE = { Kugel: r => 4 / 3 * Math.PI * r ** 3, Zylinder: (r, h) => Math.PI * r * r * h, Kegel: (r, h) => Math.PI * r * r * h / 3, Pyramide: (g, h) => g * h / 3, Prisma: (g, h) => g * h };
const KINDS = [['O', /oberflaeche/, 'Oberfläche', '²'], ['V', /volumen|rauminhalt/, 'Volumen', '³'], ['A', /flaeche|wie gross ist (das|ein)/, 'Fläche', '²'], ['U', /umfang/, 'Umfang', ''], ['d', /diagonale/, 'Diagonale', '']];
const about = x => { const y = +x.toPrecision(4); return [near(y, x) ? '=' : '≈', show(y)]; };
function lengths(f) {
  const n = [...f.matchAll(/(\d+(?:\.\d+)?)\s*(km|cm|mm|dm|m)?(?=x\s*\d|(?![a-z\d]))/g)], unit = n.find(m => m[2])?.[2] || '', L = { km: 1000, m: 1, dm: .1, cm: .01, mm: .001 };
  return { unit, at: n.map(m => m.index), list: n.map(m => +(+m[1] * (m[2] ? L[m[2]] / L[unit] : 1)).toPrecision(12)) };
}
// Rückwärts: Umfang, Fläche oder Volumen ist gegeben, eine Länge gesucht. [Rechnung, Formel, Gesuchtes]
const PI = Math.PI, BACK = {
  Quadrat: { A: [A => Math.sqrt(A), '√A', 'a'], U: [U => U / 4, 'U / 4', 'a'] },
  Rechteck: { A: [(A, a) => A / a, 'A / a', 'b'], U: [(U, a) => U / 2 - a, 'U / 2 − a', 'b'] },
  Dreieck: { A: [(A, g) => 2 * A / g, '2 · A / g', 'h'] }, Parallelogramm: { A: [(A, a) => A / a, 'A / a', 'h'] },
  Kreis: { A: [A => Math.sqrt(A / PI), '√(A / π)', 'r'], U: [U => U / 2 / PI, 'U / (2 · π)', 'r'] },
  Würfel: { V: [V => Math.cbrt(V), '∛V', 'a'], O: [O => Math.sqrt(O / 6), '√(O / 6)', 'a'] }, Quader: { V: [(V, a, b) => V / a / b, 'V / (a · b)', 'c'] },
  Halbkugel: { V: [V => Math.cbrt(3 * V / 2 / PI), '∛(3 · V / (2 · π))', 'r'], O: [O => Math.sqrt(O / 3 / PI), '√(O / (3 · π))', 'r'] }, Halbkreis: { A: [A => Math.sqrt(2 * A / PI), '√(2 · A / π)', 'r'], U: [U => U / (PI + 2), 'U / (π + 2)', 'r'] },
  Kugel: { V: [V => Math.cbrt(3 * V / 4 / PI), '∛(3 · V / (4 · π))', 'r'], O: [O => Math.sqrt(O / 4 / PI), '√(O / (4 · π))', 'r'] }, Zylinder: { V: [(V, r) => V / PI / r / r, 'V / (π · r²)', 'h'] }
};
// undefined: nichts Passendes, null: gegeben ist etwas anderes als eine Länge, also nicht vorwärts rechnen
function back(f) {
  const shape = SHAPE.find(x => x[1].test(f)); if (!shape) return;
  const L = { km: 1000, m: 1, dm: .1, cm: .01, mm: .001 }, t = [...f.matchAll(/(\d+(?:\.\d+)?)\s*(?:(km|cm|mm|dm|m)\s*\^?([23²³])?)?(?![a-z\d])/g)].map(m => ({ i: m.index, n: +m[1], u: m[2] || '', d: { 2: 2, '²': 2, 3: 3, '³': 3 }[m[3]] || 1 }));
  let kind, g; for (const [k, re] of KINDS) if (k !== 'd') { const m = new RegExp(`(?:${re.source.replace(/\|wie gross.*/, '')}${k === 'A' ? '' : `|\\b${k.toLowerCase()}\\s*=`})[a-z]*\\s*(?:von|ist|betraegt|hat|misst|=|:)?\\s*(?=\\d)`).exec(f), x = m && t.find(z => z.i === m.index + m[0].length), dim = { U: 1, A: 2, O: 2, V: 3 }[k]; if (x && (!x.u || x.d === dim)) { kind = k; g = x; break; } const y = dim > 1 && t.find(z => z.d === dim && (dim === 3 || k === 'A' && !/oberflaeche/.test(f) || k === 'O' && /oberflaeche/.test(f))); if (y) { kind = k; g = y; break; } }
  if (!g || !g.n) return; const b = BACK[shape[0]]?.[kind], rest = t.filter(z => z !== g);
  if (!b || rest.length !== b[0].length - 1 || !rest.every(z => z.n && z.d === 1)) return null;
  const unit = rest.find(z => z.u)?.u || g.u, c = (z, d) => z.u ? z.n * (L[z.u] / L[unit]) ** d : z.n, dim = { U: 1, A: 2, O: 2, V: 3 }[kind], list = rest.map(z => +c(z, 1).toPrecision(12)), G = +c(g, dim).toPrecision(12), un = unit ? ' ' + unit : '', e = ['', '', '²', '³'][dim];
  if (shape[0] === 'Zylinder' && /durchmesser|\bd\s*=/.test(f)) list[0] /= 2; if (shape[0] === 'Zylinder' && /hoehe\D{0,8}\d|\bh\s*=/.test(f)) return null;
  const r = b[0](G, ...list); if (!(r > 0) || !Number.isFinite(r)) return null;
  // Beim Dreieck kann auch die Höhe gegeben sein
  const swap = /Dreieck|Parallelogramm/.test(shape[0]) && /hoehe\D{0,8}\d|\bh\s*=/.test(f), name = swap ? (shape[0] === 'Dreieck' ? 'g' : 'a') : b[2], form = swap ? b[1].replace(/[ag]$/, 'h') : b[1], names = swap ? ['h'] : [...new Set(form.replace(/[AUVO]/g, '').match(/\b[a-z]\b/g) || [])], [s, y] = about(r);
  return { s: 'mathe', title: `${name} ${s} ${y}${un}`, text: `${shape[0]}, nach ${name} umgestellt: ${name} = ${form} mit ${kind} = ${show(G)}${un}${unit ? e : ''}${names.map((v, i) => `, ${v} = ${show(list[i])}${un}`).join('')}.${name === 'r' ? ` Durchmesser: d = 2r ${s} ${about(2 * r)[1]}${un}.` : ''}`, note: 'Schreib zuerst die Formel auf und stell sie dann um.', k: topic(shape[0]) };
}
// Pyramide und Prisma: Grundfläche (mit oder ohne Einheit) mal Höhe
function base(f) {
  const shape = SHAPE.find(x => x[1].test(f)); if (!shape || !/^(Pyramide|Prisma)$/.test(shape[0]) || /oberflaeche|mantel|stumpf|umfang|seitenflaeche|masse|dichte|wieg|schwer|druck/.test(f)) return;
  const L = { km: 1000, m: 1, dm: .1, cm: .01, mm: .001 }, t = [...f.matchAll(/(\d+(?:\.\d+)?)\s*(?:(km|cm|mm|dm|m)\s*\^?([23²³])?)?(?![a-z\d])/g)].map(m => ({ i: m.index, n: +m[1], u: m[2] || '', d: { 2: 2, '²': 2, 3: 3, '³': 3 }[m[3]] || 1 }));
  if (t.length !== 2 || (f.replace(/m\s*\^?[23]/g, 'm').match(/\d+(?:\.\d+)?/g) || []).length !== 2 || t.some(z => !z.n || z.d === 3)) return;
  const at = re => { const m = re.exec(f); return m ? t.findIndex(z => z.i === m.index + m[0].length) : -1; };
  const gi = at(/(?:grundflaeche[a-z]*|basisflaeche[a-z]*|\bg)\s*(?:von|ist|betraegt|hat|misst|=|:)?\s*(?=\d)/), hi = at(/(?:hoehe|\bh)\s*(?:von|ist|betraegt|hat|misst|=|:)?\s*(?=\d)/);
  let i = t.findIndex(z => z.d === 2); if (i < 0) i = gi >= 0 ? gi : hi >= 0 && /grundflaeche|basisflaeche/.test(f) ? 1 - hi : -1; if (i < 0 || !/volumen|rauminhalt|\bv\b/.test(f) && /(?:^|[^a-z])flaeche/.test(f)) return;
  const g = t[i], h = t[1 - i]; if (h.d !== 1 || gi === 1 - i || hi === i) return;
  const unit = h.u || g.u, G = +(g.u ? g.n * (L[g.u] / L[unit]) ** 2 : g.n).toPrecision(12), V = BARE[shape[0]](G, h.n); if (!Number.isFinite(V)) return null;
  const [s, y] = about(V), u = e => unit ? ' ' + unit + e : '';
  return { s: 'mathe', title: `V ${s} ${y}${u('³')}`, text: `Volumen ${shape[0]}: V = ${shape[2].V[0]} mit G = ${show(G)}${u('²')}, h = ${show(h.n)}${u('')}.`, note: 'Mach zuerst eine Skizze und schreib alle Masse an.', k: topic(shape[0]) };
}
// Raute mit Seite und Höhe wie ein Parallelogramm, sonst mit den Diagonalen
const SIDE = ['Raute', /raute|rhombus/, { A: ['a · h', (a, h) => a * h] }];
const HALFNOTE = { Halbkugel: 'Die Oberfläche zählt die gewölbte Fläche (2 · π · r²) und den Kreis am Boden (π · r²).', Halbkreis: 'Der Umfang zählt den Bogen (π · r) und den Durchmesser (2 · r).' };
const topic = n => ({ Halbkugel: 'Kugel', Halbkreis: 'Kreis', Raute: 'Rhombus', Prisma: 'Prisma Geometrie' })[n] || n;
function geo(f) {
  if (/halb(?:kugel|kreis)/.test(f) && (/[a-z]halb(?:kugel|kreis)|gehirn|hirn|erde|nord|sued|mantel|gewoelbt|bogen|ohne/.test(f) || SHAPE.filter(x => x[1].test(f)).length > 2)) return null;
  const solid = base(f); if (solid !== undefined) return solid;
  const rück = back(f); if (rück !== undefined) return rück;
  const { unit, at, list } = lengths(f), u = e => unit ? ' ' + unit + e : '';
  if (/hypotenuse|kathete|pythagoras|rechtwinklig|\bseite [abc]\b/.test(f) && list.length === 2 && !/flaeche|umfang|winkel/.test(f)) {
    // Mit Buchstaben: a und b sind Katheten, c ist die Hypotenuse
    const named = [...f.matchAll(/\b([abc])\s*=\s*(?=\d)/g)].map(z => z[1]), m = named.length === 2 ? null : /hypotenuse[^\d]{0,16}(?=\d)/.exec(f), i = named.length === 2 ? named.indexOf('c') : m && !/kathete/.test(m[0]) ? at.findIndex(a => a >= m.index + m[0].length) : -1, [a, b] = i >= 0 ? [list[i], list[1 - i]] : list; if (i >= 0 && a <= b) return null;
    const x = i >= 0 ? Math.sqrt(a * a - b * b) : Math.hypot(a, b), [s, y] = about(x);
    return { s: 'mathe', title: `${i >= 0 ? 'Kathete' : 'Hypotenuse'} ${s} ${y}${u('')}`, text: i >= 0 ? `Satz des Pythagoras: a² + b² = c², umgestellt a = √(c² − b²) = √(${show(a * a)} − ${show(b * b)}) = √${show(+(a * a - b * b).toPrecision(12))}.` : `Satz des Pythagoras: c = √(a² + b²) = √(${show(a * a)} + ${show(b * b)}) = √${show(+(a * a + b * b).toPrecision(12))}.`, note: 'Gilt nur im rechtwinkligen Dreieck. Die Hypotenuse liegt dem rechten Winkel gegenüber.', k: 'Satz des Pythagoras' };
  }
  let shape = SHAPE.find(x => x[1].test(f));
  if (shape?.[0] === 'Raute' && !/drachen|diagonal|\b[ef]\s*=/.test(f) && /hoehe|\d\s*[a-z]*\s*hoch\b|\bh[a-c]?\s*(?:=|:)?\s*\d/.test(f)) shape = SIDE;
  const kind = shape && KINDS.find(k => k[1].test(f) && shape[2][k[0]]);
  // Nur Körper und Masse, keine Frage: alles ausrechnen, was geht
  // Beim Trapez gehört die Höhe ans Ende, bei Zylinder und Kegel der Radius an den Anfang
  const order = () => {
    if (shape === SIDE && list.length === 2) { const h = /(?:hoehe[^\d]{0,10}|\bh[a-c]?\s*(?:=|:)?\s*)(?=\d)/.exec(f), i = h ? at.findIndex(a => a >= h.index + h[0].length) : -1; if (i === 0) list.reverse(); }
    if (shape[0] === 'Trapez' && list.length === 3) { const h = /(?:hoehe[^\d]{0,10}|\bh\s*=\s*)(?=\d)/.exec(f), i = h ? at.findIndex(a => a >= h.index + h[0].length) : -1; if (i >= 0) list.push(...list.splice(i, 1)); }
    if (/Zylinder|Kegel/.test(shape[0])) { const r = f.search(/\br\s*=|radius|durchmesser|\bd\s*=/), h = f.search(/\bh\s*=|hoehe|hoch/); if (h >= 0 && r > h) list.reverse(); }
  };
  if (shape && !kind && list.length && list.every(Boolean) && /kante|seite|radius|durchmesser|laenge|breite|hoehe|\b[a-hr]\s*=|\d\s*(cm|mm|m|dm|km)\b/.test(f) && !/wahrscheinlich|augen|wuerfeln|wurf|masse|dichte|wieg|schwer|druck/.test(f)) {
    order();
    if (/durchmesser|\bd\s*=/.test(f) && /kreis|kugel|zylinder|kegel/i.test(shape[0])) list[0] /= 2;
    const all = Object.entries(shape[2]).filter(([k, [, fn]]) => k !== 'd' && (fn || BARE[shape[0]])?.length === list.length).map(([k, [t, fn]]) => [KINDS.find(z => z[0] === k), t, about((fn || BARE[shape[0]])(...list))]); if (!all.length) return null;
    return { s: 'mathe', title: shape[0] + ': ' + all.map(([k, , [s, y]]) => `${k[0]} ${s} ${y}${u(k[3])}`).join(', '), text: all.map(([k, t]) => `${k[2]}: ${k[0]} = ${t}`).join('. ') + '.', note: HALFNOTE[shape[0]] || 'Mach zuerst eine Skizze und schreib alle Masse an.', k: topic(shape[0]) };
  }
  if (!kind) return null;
  const [name, exact] = shape[2][kind[0]], fn = exact || BARE[shape[0]]; if (!fn || fn.length !== list.length || !list.every(Boolean)) return null;
  order();
  if (/durchmesser|\bd\s*=/.test(f) && /kreis|kugel|zylinder|kegel/i.test(shape[0])) list[0] /= 2;
  const vars = [...new Set(name.match(/\b[a-zG]\b/g))], [s, y] = about(fn(...list));
  return { s: 'mathe', title: `${kind[0]} ${s} ${y}${u(kind[3])}`, text: `${kind[2]} ${shape[0]}: ${kind[0]} = ${name} mit ${vars.map((v, i) => `${v} = ${show(list[i])}${u('')}`).join(', ')}.`, note: /[OU]/.test(kind[0]) && HALFNOTE[shape[0]] || 'Mach zuerst eine Skizze und schreib alle Masse an.', k: topic(shape[0]) };
}
// ---- Formeln umstellen ---- «Löse E = ½ · m · v² nach v auf»: Schritt für Schritt, solange der Buchstabe nur einmal vorkommt
const NAMES = /^(?:Ekin|Epot|E[kpk]|F[GgRrNnZzHhAa]|Δ[a-zA-Z]|[A-Za-zα-ωΑ-Ω][₀-₉]|[A-Za-z]_?[0-9](?![0-9.]))/;
function parseFormula(t) {
  let i = 0; t = t.replace(/\s+/g, ' ').replace(/½/g, '(1/2)').replace(/⅓/g, '(1/3)').replace(/¼/g, '(1/4)').replace(/[·×*]/g, '*').replace(/[÷:]/g, '/').replace(/[−–]/g, '-').replace(/²/g, '^2').replace(/³/g, '^3').replace(/\bwurzel\b(?: aus)?/gi, '√').replace(/\bpi\b/gi, 'π').replace(/\bdelta ?(?=[a-zA-Z])/gi, 'Δ').replace(/ ?([-+*/^()√]) ?/g, '$1').trim();
  const sum = () => { const l = [[1, prod(t[i] === '-' ? (i++, true) : false)]]; if (l[0][1].neg) { l[0] = [-1, l[0][1].x]; } else l[0] = [1, l[0][1].x]; while (t[i] === '+' || t[i] === '-') { const g = t[i++] === '-' ? -1 : 1; l.push([g, prod().x]); } return l.length === 1 && l[0][0] === 1 ? l[0][1] : { k: 'sum', l }; };
  const prod = neg => { const n = [pow()], d = []; for (;;) { if (t[i] === ' ') i++; if (t[i] === '*') { i++; n.push(pow()); } else if (t[i] === '/') { i++; d.push(pow()); } else if (i < t.length && /[^-+*/^)]/.test(t[i])) n.push(pow()); else break; } return { neg, x: d.length || n.length > 1 ? { k: 'prod', n, d } : n[0] }; };
  const pow = () => { const a = atom(); if (t[i] !== '^') return a; i++; const m = /^(?:\((\d)\)|(\d))(?![\d.])/.exec(t.slice(i)); if (m) m[1] = m[1] || m[2]; if (!m || !+m[1]) throw 0; i += m[0].length; return { k: 'pow', a, e: +m[1] }; };
  const atom = () => { if (t[i] === '(') { i++; const x = sum(); if (t[i++] !== ')') throw 0; return x; } if (t[i] === '√') { i++; return { k: 'root', a: atom(), e: 2 }; } let m = /^\d+(?:\.\d+)?/.exec(t.slice(i)); if (m) { i += m[0].length; return { k: 'num', v: +m[0] }; } m = NAMES.exec(t.slice(i)) || /^[A-Za-zα-ωΑ-Ω]/.exec(t.slice(i)); if (!m) throw 0; i += m[0].length; return { k: 'sym', s: m[0] }; };
  const x = sum(); if (i < t.length) throw 0; return x;
}
const inTree = (x, s) => x.k === 'sym' ? +(x.s === s) : x.k === 'sum' ? x.l.reduce((a, [, y]) => a + inTree(y, s), 0) : x.k === 'prod' ? [...x.n, ...x.d].reduce((a, y) => a + inTree(y, s), 0) : x.a ? inTree(x.a, s) : 0;
const HALF = { '1/2': '½', '1/3': '⅓', '1/4': '¼' };
function text(x, tight) {
  if (x.k === 'num') return show(x.v); if (x.k === 'sym') return x.s;
  if (x.k === 'pow') return (/sum|prod|pow|root/.test(x.a.k) ? `(${text(x.a)})` : text(x.a)) + sup(x.e);
  if (x.k === 'root') return (x.e === 2 ? '√' : x.e === 3 ? '∛' : sup(x.e) + '√') + (/sym|num/.test(x.a.k) ? text(x.a) : `(${text(x.a)})`);
  if (x.k === 'sum') { const s = x.l.map(([g, y], i) => (i ? (g < 0 ? ' − ' : ' + ') : g < 0 ? '−' : '') + text(y, g < 0 && y.k === 'sum')).join(''); return tight ? `(${s})` : s; }
  const flat = l => l.flatMap(y => y.k === 'prod' && !y.d.length ? flat(y.n) : [y]), n = flat(x.n).filter(y => y.k !== 'num' || y.v !== 1), d = flat(x.d), one = y => text(y, true), N = n.map(y => y.k === 'prod' ? (/^[½⅓¼]$/.test(text(y)) ? text(y) : HALF[text(y)] || (y.d.length ? `(${text(y)})` : text(y))) : one(y)).join(' · ') || '1', s = d.length ? `${N} / ${d.length > 1 || d[0].k === 'prod' ? `(${d.map(one).join(' · ')})` : one(d[0])}` : N;
  return HALF[s.replace(/ /g, '')] || s;
}
// Brüche in Brüchen auflösen, damit das Ergebnis schön aussieht
function tidy(x) {
  if (x.k !== 'prod') return x; const n = [], d = []; const put = (y, up) => { if (y.k === 'prod') { y.n.forEach(z => put(z, up)); y.d.forEach(z => put(z, !up)); } else (up ? n : d).push(y); }; put(x, true);
  const num = l => l.filter(y => y.k === 'num').reduce((a, y) => a * y.v, 1), a = num(n), b = num(d), rest = l => l.filter(y => y.k !== 'num'); let p = a, q = b; if (Number.isInteger(p) && Number.isInteger(q) && p > 0 && q > 0) { let g = p, h = q; while (h) [g, h] = [h, g % h]; p /= g; q /= g; }
  const N = [...(p !== 1 ? [{ k: 'num', v: p }] : []), ...rest(n)], D = [...(q !== 1 ? [{ k: 'num', v: q }] : []), ...rest(d)]; return D.length || N.length !== 1 ? { k: 'prod', n: N.length ? N : [{ k: 'num', v: 1 }], d: D } : N[0];
}
const KNOWN = `a²+b²=c²|Satz des Pythagoras|Im rechtwinkligen Dreieck sind die beiden Quadrate über den Katheten zusammen so gross wie das über der Hypotenuse c.
F=m·a|Newtonsche Gesetze|Kraft gleich Masse mal Beschleunigung. Einheit: Newton, 1 N = 1 kg · m/s².
U=R·I|Elektrischer Widerstand|Ohmsches Gesetz: Spannung gleich Widerstand mal Stromstärke. 1 V = 1 Ω · 1 A.
P=U·I|Elektrische Leistung|Leistung gleich Spannung mal Stromstärke. 1 W = 1 V · 1 A.
E=m·c²|Relativitätstheorie|Masse und Energie sind ineinander umrechenbar. c ist die Lichtgeschwindigkeit, rund 300 000 km/s.
v=s/t|Geschwindigkeit|Geschwindigkeit gleich Weg durch Zeit. Mal 3.6 macht aus m/s km/h.
ρ=m/V|Dichte|Dichte gleich Masse durch Volumen. Wasser hat 1 g/cm³.
p=F/A|Druck|Druck gleich Kraft durch Fläche. 1 Pa = 1 N/m².
W=F·s|Arbeit|Arbeit gleich Kraft mal Weg, wenn beide in dieselbe Richtung zeigen. Einheit: Joule.
E=1/2·m·v²|Energie|Kinetische Energie, die Energie der Bewegung. Doppelte Geschwindigkeit heisst vierfache Energie.
Ekin=1/2·m·v²|Energie|Kinetische Energie, die Energie der Bewegung. Doppelte Geschwindigkeit heisst vierfache Energie.
E=m·g·h|Energie|Potenzielle Energie, die Energie der Lage. g ist 9.81 m/s².
Epot=m·g·h|Energie|Potenzielle Energie, die Energie der Lage. g ist 9.81 m/s².
F=m·g|Gravitation|Gewichtskraft: Masse mal Fallbeschleunigung. Ein Kilogramm wiegt auf der Erde rund 9.81 N.
F=G·m1·m2/r²|Gravitation|Gravitationsgesetz: Zwei Massen ziehen sich an. Doppelter Abstand heisst ein Viertel der Kraft.
F=D·s|Hookesches Gesetz|Federkraft gleich Federkonstante mal Auslenkung.
s=1/2·a·t²|Beschleunigung|Weg bei gleichmässiger Beschleunigung aus der Ruhe.
v=a·t|Beschleunigung|Geschwindigkeit bei gleichmässiger Beschleunigung aus der Ruhe.
p=m·v|Impuls|Impuls gleich Masse mal Geschwindigkeit. Er bleibt in einem abgeschlossenen System erhalten.
Q=c·m·ΔT|Wärme|Wärme gleich Wärmekapazität mal Masse mal Temperaturänderung.
E=h·f|Quantenphysik|Energie eines Photons: Planck-Konstante mal Frequenz. Violettes Licht hat mehr Energie als rotes.
c=λ·f|Welle|Geschwindigkeit einer Welle gleich Wellenlänge mal Frequenz.
v=λ·f|Welle|Geschwindigkeit einer Welle gleich Wellenlänge mal Frequenz.
n=m/M|Mol|Stoffmenge gleich Masse durch molare Masse. Einheit: Mol.
c=n/V|Konzentration|Konzentration gleich Stoffmenge durch Volumen. Einheit: mol/l.
p·V=n·R·T|Ideales Gas|Gasgesetz: Druck, Volumen, Stoffmenge und Temperatur in Kelvin hängen zusammen.
A=π·r²|Kreis|Fläche eines Kreises. Doppelter Radius heisst vierfache Fläche.
U=2·π·r|Kreis|Umfang eines Kreises.
V=4/3·π·r³|Kugel|Volumen einer Kugel.
y=m·x+q|Lineare Funktion|Gerade mit der Steigung m und dem y-Achsenabschnitt q.
y=m·x+b|Lineare Funktion|Gerade mit der Steigung m und dem y-Achsenabschnitt b. In der Schweiz schreibt man meistens q statt b.`.split('\n').map(l => l.split('|'));
const flatten = t => t.replace(/\s+/g, '').replace(/[·×*]/g, '').replace(/½|0\.5/g, '1/2').replace(/\^2/g, '²').replace(/\^3/g, '³').replace(/pi/gi, 'π').replace(/[₀-₉]/g, c => c.charCodeAt(0) - 8320).replace(/\(1\/2\)/g, '1/2').replace(/_/g, '');
const LAWS = [[/ohm/, 'U=R·I'], [/pythagoras/, 'a²+b²=c²'], [/kinetisch|bewegungsenergie/, 'Ekin=1/2·m·v²'], [/potenziell|potentiell|lageenergie/, 'Epot=m·g·h'], [/zweites newton|grundgesetz der mechanik/, 'F=m·a'], [/gravitationsgesetz/, 'F=G·m1·m2/r²'], [/hooke|federkraft/, 'F=D·s'], [/gasgesetz|gasgleichung/, 'p·V=n·R·T'], [/kreisflaeche/, 'A=π·r²'], [/kreisumfang/, 'U=2·π·r'], [/kugelvolumen/, 'V=4/3·π·r³'], [/gewichtskraft/, 'F=m·g'], [/elektrische leistung/, 'P=U·I'], [/dichte/, 'ρ=m/V'], [/geschwindigkeit/, 'v=s/t'], [/druck/, 'p=F/A']];
function known(raw) {
  const f = fold(raw), t = raw.normalize('NFC').replace(/[?!.]+$/, '').replace(/^\s*(?:was (?:ist|bedeutet|heisst)|erkläre?|formel)\s*(?:die formel|mir)?\s*:?/i, '');
  if (t.includes('=') && t.length < 40) { const k = KNOWN.find(r => flatten(r[0]) === flatten(t)); if (k) return { s: /^(a²|A=|U=2|V=|y=)/.test(k[0]) ? 'mathe' : /^(n=|c=n)/.test(k[0]) ? 'chemie' : 'physik', title: k[0].replace(/([=+])/g, ' $1 ').replace(/·/g, ' · ').replace(/^E = 1\/2/, 'E = ½').replace(/^(Ekin|s) = 1\/2/, '$1 = ½'), text: k[2], note: `Umstellen kann ich sie auch: «${k[0].replace(/·/g, '')} nach ${(k[0].split('=')[1].match(/Δ?[a-zA-Z]\d?/g) || ['m']).filter(x => !/[πGgcRh]/.test(x)).pop() || 'a'} auflösen».`, k: k[1] }; }
  if (!t.includes('=') && /umstell|umform|aufloes|umgestellt|stell\w* .{0,40}\bum$/.test(f.replace(/[?!. ]+$/, ''))) {
    const l = LAWS.find(([re]) => re.test(f)), to = /\bnach\s+([A-Za-zρ]\d?)(?=\s|$)/.exec(raw); if (l && to) return rearrange(`${l[1]} nach ${to[1]} auflösen`);
    if (/formel/.test(f) && f.split(/\s+/).length < 9) return { s: 'mathe', title: 'Formeln umstellen', text: 'Ziel ist, dass die gesuchte Grösse allein steht. Tu auf beiden Seiten das Gleiche, und zwar von aussen nach innen: zuerst Plus und Minus weg, dann Mal und Geteilt, zuletzt Quadrate oder Wurzeln.', note: 'Schreib mir deine Formel, dann zeige ich dir jeden Schritt: «E = ½ · m · v² nach v auflösen».', k: 'Gleichung' };
  }
  return null;
}
// Der gesuchte Buchstabe kommt mehrmals vor: ausklammern, wenn jeder Teil ihn genau einmal als Faktor hat
function several(L, R, s) {
  const parts = (x, sign) => (x.k === 'sum' ? x.l : [[1, x]]).map(([g, y]) => [g * sign, y]), head = `${text(L)} = ${text(R)}`, has = [], rest = [], one = { k: 'num', v: 1 };
  const factor = y => { if (y.k === 'sym') return y.s === s ? one : null; if (y.k !== 'prod') return null; const t = tidy(y); if (t.k !== 'prod') return null; const n = t.n.filter(z => !(z.k === 'sym' && z.s === s)); return t.n.length - n.length === 1 && ![...n, ...t.d].some(z => inTree(z, s)) ? (n.length || t.d.length ? tidy({ k: 'prod', n: n.length ? n : [one], d: t.d }) : one) : null; };
  let bad = false; for (const [x, sign] of inTree(L, s) ? [[L, 1], [R, -1]] : [[R, 1], [L, -1]]) for (const [g, y] of parts(x, sign)) { if (!inTree(y, s)) rest.push([-g, y]); else { const c = factor(y); if (!c) bad = true; else has.push([g, c]); } }
  if (bad || !rest.length) return { s: 'mathe', title: `${s} kommt mehrmals vor`, text: `${head}. Bring zuerst alles mit ${s} auf eine Seite. Steht ${s} nur einfach da, klammerst du ${s} aus und teilst durch die Klammer. Steht auch ${s}² da, ordnest du nach ${s}², ${s} und dem Rest und nimmst die Mitternachtsformel.`, note: 'Mitternachtsformel: (−b ± √(b² − 4ac)) / (2a)', k: 'Quadratische Gleichung' };
  const up = l => l.sort((p, q) => q[0] - p[0]), sum = l => l.length === 1 && l[0][0] > 0 ? l[0][1] : { k: 'sum', l: up(l) }, top = sum(rest), low = sum(has);
  return { s: 'mathe', title: `${s} = ${text(tidy({ k: 'prod', n: [top], d: [low] }))}`, text: `${head}. Zuerst alles mit ${s} auf eine Seite: ${text({ k: 'sum', l: up(has.map(([g, c]) => [g, c === one ? { k: 'sym', s } : tidy({ k: 'prod', n: [c, { k: 'sym', s }], d: [] })])) })} = ${text(top)}. Dann ${s} ausklammern und durch ${text(low, true)} teilen.`, note: `Kommt ein Buchstabe mehrmals vor, hilft fast immer Ausklammern.`, k: 'Faktorisieren' };
}
function rearrange(raw) {
  const q = raw.normalize('NFC').replace(/[?!.]+$/, '').trim(), f = fold(q); if (!q.includes('=') || !/\bnach\b/.test(f) || !/loes|stell|form|aufl|\bauf\b|\bum\b|\bnach \S{1,3}$/.test(f)) return null;
  const to = /\bnach\s+(?:der\s+|dem\s+|variable[n]?\s+)?([A-Za-zα-ωΑ-ΩΔ][A-Za-z0-9₀-₉_]{0,3})(?=\s|$|[:,])/u.exec(q); if (!to) return null;
  const eq = /((?:[^\s:,=]+\s*)+?)=\s*(.+)$/u.exec(q.replace(to[0], ' ').replace(/(^|[^\p{L}])(?:kannst|du|bitte|mir|mal|löse?|loese?|lös|stelle?|forme?|die|diese|formel|gleichung|auflösen|aufloesen|umstellen|umformen|umgestellt|aufgelöst|umstell|auf|um|zu|wie|ich|man)(?=[^\p{L}]|$)/giu, '$1').replace(/^[\s:,]+|[\s:,]+$/g, '')); if (!eq) return null;
  let L, R; try { L = parseFormula(eq[1]); R = parseFormula(eq[2].replace(/[\s:,]+$/, '')); } catch { return null; }
  const s = to[1], a = inTree(L, s), b = inTree(R, s), names = new Set((eq[1] + eq[2]).match(/[A-Za-zα-ωΑ-ΩΔ]/gu)); if (names.size < 2 || !(a + b)) return null;
  if (a + b > 1) return several(L, R, s);
  let T = a ? L : R, O = a ? R : L; const how = [], head = `${text(L)} = ${text(R)}`;
  for (let n = 0; n < 12 && T.k !== 'sym'; n++) {
    if (T.k === 'sum') { const [g, y] = T.l.find(([, y]) => inTree(y, s)), rest = T.l.filter(([, z]) => z !== y); rest.forEach(([h, z]) => how.push(`${h > 0 ? 'minus' : 'plus'} ${text(z, true)}`)); const flip = ([h, z]) => [-h, z], base = O.k === 'sum' ? O.l : [[1, O]], l = [...base, ...rest.map(flip)]; if (g < 0) how.push('mal −1'); O = { k: 'sum', l: (g < 0 ? l.map(flip) : l).sort((p, q) => q[0] - p[0]) }; T = y; }
    else if (T.k === 'prod') {
      const T1 = tidy(T); if (T1.k !== 'prod') { T = T1; continue; } const up = T1.n.find(y => inTree(y, s)), y = up || T1.d.find(y => inTree(y, s)), n1 = T1.n.filter(z => z !== y && !(z.k === 'num' && z.v === 1)), d1 = T1.d.filter(z => z !== y);
      if (up) { d1.forEach(z => how.push(`mal ${text(z, true)}`)); n1.forEach(z => how.push(`durch ${text(z, true)}`)); O = tidy({ k: 'prod', n: [...d1.filter(z => z.k === 'num'), O, ...d1.filter(z => z.k !== 'num')], d: n1 }); }
      else { how.push(`mal ${text(y, true)}`); d1.forEach(z => how.push(`mal ${text(z, true)}`)); how.push(`durch ${text(O, true)}`); d1.forEach(() => how.splice(how.length - 2, 1)); O = tidy({ k: 'prod', n: n1.length ? n1 : [{ k: 'num', v: 1 }], d: [...d1, O] }); }
      T = y;
    } else if (T.k === 'pow') { how.push(T.e === 2 ? 'Wurzel ziehen' : T.e === 3 ? 'dritte Wurzel ziehen' : `${T.e}. Wurzel ziehen`); O = { k: 'root', a: O, e: T.e }; T = T.a; }
    else if (T.k === 'root') { how.push('beide Seiten quadrieren'); O = { k: 'pow', a: O, e: 2 }; T = T.a; }
    else return null;
  }
  return T.k === 'sym' ? { s: /[a-z]\s*[·*]?\s*x/i.test(head) && /y/.test(head) ? 'mathe' : 'physik', title: `${s} = ${text(O)}`, text: how.length ? `${head}. Schritte auf beiden Seiten: ${how.join(', dann ')}.` : `${head}. Hier musst du nur die Seiten tauschen.`, note: `Probe: Setz einfache Zahlen ein und schau, ob beide Formeln dasselbe ergeben.${/Wurzel ziehen/.test(how.join()) ? ' Beim Wurzelziehen gibt es auch die negative Lösung, in der Physik passt meistens die positive.' : ''}`, k: 'Gleichung' } : null;
}
// ---- Zahlensysteme, Zinsen, Zerfall, pH, Parabeln und Vektoren ----
const ROMAN = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
const toRoman = n => { let s = ''; for (const [v, r] of ROMAN) while (n >= v) { s += r; n -= v; } return s; };
// ---- Typische Textaufgaben, bei denen eine einzelne Formel nicht reicht ----
function story(f) {
  const x = f.replace(/(\d),(?=\d)/g, '$1.').replace(/\bnull\b/g, '0'), all = u => [...x.matchAll(new RegExp(`(\\d+(?:\\.\\d+)?)\\s*(${u})(?![a-z\\d/^])`, 'g'))].map(m => ({ n: +m[1], u: m[2], i: m.index })), t4 = z => about(z).join(' '), v4 = z => about(z)[1], out = (s, title, text, note = '', k = '') => ({ s, title, text, note, k });
  const LEN = { km: 1000, m: 1, meter: 1, metern: 1, dm: .1, cm: .01, mm: .001 }, SEC = z => /^h|^st/.test(z.u) ? 3600 : /^min/.test(z.u) ? 60 : 1;
  const speed = all('km/h|kmh|m/s').map(z => z.n * (z.u === 'm/s' ? 3.6 : 1)), way = all('km|metern?|cm|mm|dm|m'), time = all('stunden?|std|h|minuten?|min|sekunden?|sek|s'); let m;
  // Durchschnitt über zwei Teilstrecken: ganzer Weg durch ganze Zeit
  if (speed.length === 2 && speed.every(Boolean) && /durchschnitt|mittlere|im mittel|im schnitt/.test(x)) {
    const d = way.map(z => z.n * LEN[z.u] / 1000), t = time.map(z => z.n * SEC(z) / 3600), [a, b] = speed;
    if (t.length === 2 && !d.length && t[0] + t[1]) { const v = (a * t[0] + b * t[1]) / (t[0] + t[1]); return out('physik', `Durchschnitt ${t4(v)} km/h`, `Ganzer Weg: ${v4(a * t[0])} km + ${v4(b * t[1])} km. Ganze Zeit: ${v4(t[0] + t[1])} h. Geteilt ergibt das ${v4(v)} km/h.`, 'Durchschnitt heisst: ganzer Weg durch ganze Zeit.', 'Geschwindigkeit'); }
    if (!t.length && d.every(Boolean) && (d.length === 2 || (d.length < 2 && /hin|rueck|haelfte/.test(x)))) { const e = d.length === 2 ? d : [d[0] || 60, d[0] || 60], h = [e[0] / a, e[1] / b], v = (e[0] + e[1]) / (h[0] + h[1]); return out('physik', `Durchschnitt ${t4(v)} km/h`, `${d.length ? '' : 'Nimm für jeden Teil gleich viele Kilometer an, zum Beispiel 60 km. '}Zeiten: ${v4(e[0])} : ${v4(a)} ${t4(h[0])} h und ${v4(e[1])} : ${v4(b)} ${t4(h[1])} h. Ganzer Weg durch ganze Zeit: ${v4(e[0] + e[1])} : ${v4(h[0] + h[1])} ${t4(v)} km/h.`, `Nicht einfach mitteln: ${v4((a + b) / 2)} km/h wäre falsch, weil du langsam länger unterwegs bist.`, 'Geschwindigkeit'); }
  }
  // Zwei fahren aufeinander zu
  if (speed.length === 2 && way.length === 1 && /treffen|entgegen|begegne/.test(x) && !/einhol|ueberhol|gleiche richtung/.test(x)) { const d = way[0].n * LEN[way[0].u] / 1000, v = speed[0] + speed[1], h = d / v; return v ? out('physik', `Treffpunkt nach ${v4(h)} h${clock(h) && !Number.isInteger(h) ? ` (${clock(h)})` : ''}`, `Sie kommen sich pro Stunde ${v4(speed[0])} + ${v4(speed[1])} = ${v4(v)} km näher. Zeit = ${v4(d)} : ${v4(v)} ${t4(h)} h.`, `Der erste ist dann ${v4(speed[0] * h)} km gefahren, der zweite ${v4(speed[1] * h)} km.`, 'Geschwindigkeit') : null; }
  // Beschleunigen oder bremsen von … auf …
  if (/beschleunig|brems|verzoeger/.test(x) && time.length === 1 && !way.length && (m = /von (\d+(?:\.\d+)?)\s*(km\/h|m\/s)?\b.*?(?:auf (\d+(?:\.\d+)?)\s*(km\/h|m\/s)?|stillstand|zum stehen)/.exec(x)) && (m[2] || m[4])) {
    const u = z => z === 'km/h' ? 3.6 : 1, a = m[1] / u(m[2] || m[4]), b = (m[3] || 0) / u(m[4] || m[2]), t = time[0].n * SEC(time[0]), r = (b - a) / t; if (!t) return null;
    return out('physik', `a ${t4(r)} m/s²`, `Änderung der Geschwindigkeit: ${v4(b)} m/s − ${v4(a)} m/s ${t4(b - a)} m/s. Geteilt durch die Zeit: ${v4(b - a)} : ${v4(t)} ${t4(r)} m/s².`, r < 0 ? 'Das Minus heisst: Der Körper wird langsamer.' : 'a = Δv / Δt', 'Beschleunigung');
  }
  // … wie viele km/h sind das?
  if ((m = /wie ?viele? (km\/h|kmh|stundenkilometer|m\/s)/.exec(x))) {
    const to = m[1] === 'm/s' ? 'm/s' : 'km/h', given = all('km/h|kmh|m/s'); if (given.length === 1 && !way.length) { if (/e/.test(String(given[0].n))) return null; const r = Rechner.solve(`${given[0].n} ${given[0].u} in ${to}`); return r && { s: 'physik', ...r, k: 'Geschwindigkeit' }; }
    if (!given.length && way.length === 1 && time.length === 1 && time[0].n) { const v = way[0].n * LEN[way[0].u] / time[0].n / SEC(time[0]); return out('physik', `v ${t4(to === 'm/s' ? v : v * 3.6)} ${to}`, `Weg durch Zeit: ${v4(way[0].n * LEN[way[0].u])} m : ${v4(time[0].n * SEC(time[0]))} s ${t4(v)} m/s.${to === 'm/s' ? '' : ` Mal 3.6 ergibt ${v4(v * 3.6)} km/h.`}`, '', 'Geschwindigkeit'); }
  }
  const kg = all('kg|kilogramm|kilo|g|gramm|t|tonnen?').map(z => z.n * (/^k/.test(z.u) ? 1 : /^t/.test(z.u) ? 1000 : .001));
  if (/\bheb(en|t|st|e)\b|hochheb|hinauf|hochtrag/.test(x) && /arbeit|energie/.test(x) && kg.length === 1 && way.length === 1) { const h = way[0].n * LEN[way[0].u], W = kg[0] * G * h; return out('physik', `W ${t4(W)} J`, `Hubarbeit: W = m · g · h = ${v4(kg[0])} · 9.81 · ${v4(h)}.`, 'So viel potentielle Energie hat der Körper danach mehr.', 'Arbeit'); }
  const watt = all('kw|kilowatt|w|watt').map(z => z.n * (z.u[0] === 'k' ? 1 : .001));
  // Stromkosten
  if (/kost|preis|bezahl/.test(x) && watt.length === 1 && time.length === 1 && (m = /(\d+(?:\.\d+)?)\s*(rappen|rp\.?|franken|chf|fr\.?|cent|euro)\s*(?:pro|je|\/)\s*(?:kwh|kilowattstunde)/.exec(x)) && !/taeglich|pro (tag|woche|monat|jahr)|jeden|im (monat|jahr)/.test(x)) { const h = time[0].n * SEC(time[0]) / 3600, e = watt[0] * h, small = /^(ra|rp|ce)/.test(m[2]), c = e * m[1] * (small ? .01 : 1), cur = /^(ce|eu)/.test(m[2]) ? 'Euro' : 'Franken'; return out('physik', `Kosten: ${c < 1e15 ? c.toFixed(2) : show(c)} ${cur}`, `Energie: ${v4(watt[0])} kW · ${v4(h)} h = ${v4(e)} kWh. Mal ${m[1]} ${m[2][0].toUpperCase() + m[2].slice(1)} pro kWh.`, 'Eine Kilowattstunde ist die Energie von 1000 Watt während einer Stunde.', 'Elektrische Leistung'); }
  // Stromverbrauch eines Geräts
  if (watt.length === 1 && time.length === 1 && time[0].n && /strom|verbrauch|kwh|kilowattstunde|energie/.test(x) && /wie ?viel|verbrauch|berechne/.test(x) && !/kost|preis|stromstaerke|ampere|volt|\d\s*(v|a)\b|taeglich|pro (tag|woche|monat|jahr)|jeden/.test(x)) { const h = time[0].n * SEC(time[0]) / 3600, e = watt[0] * h; return out('physik', `E ${t4(e)} kWh`, `Energie = Leistung · Zeit: ${v4(watt[0])} kW · ${v4(h)} h ${t4(e)} kWh. In Joule: ${v4(e * 3.6e6)} J.`, 'Strom verbrauchen heisst genau genommen: elektrische Energie umwandeln.', 'Elektrische Leistung'); }
  // Widerstände zusammenzählen
  const ohm = all('ohm|ω|kω').map(z => z.n * (z.u[0] === 'k' ? 1000 : 1)), par = /parallel/.test(x), row = /serie|in reihe|reihenschaltung|hintereinander/.test(x);
  if (ohm.length > 1 && ohm.every(Boolean) && par !== row && !/\d\s*(v|volt|a|ampere)\b/.test(x)) { const r = par ? 1 / ohm.reduce((s, z) => s + 1 / z, 0) : ohm.reduce((s, z) => s + z, 0); return out('physik', `R ${t4(r)} Ω`, par ? `Parallel addieren sich die Kehrwerte: 1/R = ${ohm.map(z => `1/${show(z)}`).join(' + ')}, also R ${t4(r)} Ω.` : `In Serie addieren sich die Widerstände: ${ohm.map(show).join(' + ')} = ${v4(r)} Ω.`, par ? 'Der Ersatzwiderstand ist kleiner als der kleinste einzelne.' : 'Durch alle fliesst derselbe Strom.', 'Elektrischer Widerstand'); }
  // Licht und Schall
  const light = /\blicht\b/.test(x), sound = /\bschall\b|gewitter|blitz|donner|\becho\b/.test(x); if (light !== sound) {
    const c = light ? 299792458 : 343, name = light ? 'Licht: rund 300 000 km pro Sekunde' : 'Schall in Luft: rund 343 m pro Sekunde (bei 20 °C)';
    if (time.length === 1 && !way.length && /weit|weg|entfern|distanz/.test(x) && !/echo/.test(x)) { const s = c * time[0].n * SEC(time[0]); return out('physik', `s ≈ ${s >= 1000 ? show(+(s / 1000).toPrecision(3)) + ' km' : show(+s.toPrecision(3)) + ' m'}`, `${name}. Mal ${v4(time[0].n * SEC(time[0]))} s.`, light ? '' : 'Faustregel beim Gewitter: Sekunden durch 3 ergibt die Kilometer.', light ? 'Lichtgeschwindigkeit' : 'Schall'); }
    if ((m = /(\d+(?:\.\d+)?)\s*(millionen|mio\.?|milliarden|mrd\.?)?\s*(km|m)\b/.exec(x)) && way.length < 2 && !time.length && /wie lange|zeit|dauert/.test(x)) { const s = m[1] * (!m[2] ? 1 : /^mi(o|llionen)/.test(m[2]) ? 1e6 : 1e9) * LEN[m[3]], t = s / c; return out('physik', `t ≈ ${show(+t.toPrecision(3))} s${t >= 120 ? ` (${show(+(t / 60).toPrecision(3))} min)` : ''}`, `${name}. Weg durch Geschwindigkeit: ${v4(s / 1000)} km : ${v4(c / 1000)} km/s.`, '', light ? 'Lichtgeschwindigkeit' : 'Schall'); }
  }
  // Hebel: Kraft mal Hebelarm ist auf beiden Seiten gleich
  if (/hebel|wippe/.test(x)) {
    const F = all('n|newton'), M = all('kg'), load = F.length ? F : M, u = F.length ? 'N' : 'kg', L = way.map(z => z.n * LEN[z.u]);
    if (!(F.length && M.length) && load.every(z => z.n) && L.every(Boolean)) {
      if (load.length === 1 && L.length === 2) { const near1 = Math.abs(way[0].i - load[0].i) <= Math.abs(way[1].i - load[0].i) ? 0 : 1, r = load[0].n * L[near1] / L[1 - near1]; return out('physik', `${u === 'N' ? 'F' : 'm'} ${t4(r)} ${u}`, `Hebelgesetz: ${v4(load[0].n)} ${u} · ${v4(L[near1])} m = x · ${v4(L[1 - near1])} m, also x ${t4(r)} ${u}.`, 'Kraft mal Hebelarm ist auf beiden Seiten gleich.', 'Hebelgesetz'); }
      if (load.length === 2 && L.length === 1) { const near1 = Math.abs(load[0].i - way[0].i) <= Math.abs(load[1].i - way[0].i) ? 0 : 1, r = load[near1].n * L[0] / load[1 - near1].n; return out('physik', `Abstand ${t4(r)} m`, `Hebelgesetz: ${v4(load[near1].n)} ${u} · ${v4(L[0])} m = ${v4(load[1 - near1].n)} ${u} · x, also x ${t4(r)} m.`, 'Wer schwerer ist, sitzt näher beim Drehpunkt.', 'Hebelgesetz'); }
    }
  }
  const litre = all('liter|l|dl|ml|m3').map(z => z.n * ({ dl: .1, ml: .001, m3: 1000 }[z.u] || 1));
  if (/wasser/.test(x) && !/mol|loesung|salz|mineral|heiss/.test(x)) {
    // Wasser erwärmen mit bekannter Leistung
    const w = litre.length === 1 && !kg.length ? litre[0] : kg.length === 1 && !litre.length ? kg[0] : 0;
    if (w && watt.length === 1 && watt[0] && (m = /von (\d+(?:\.\d+)?)\s*(?:°c?|grad\w*)?\s*(?:celsius\s*)?auf (\d+(?:\.\d+)?)/.exec(x)) && /wie lange|zeit|dauert/.test(x)) { const E = 4182 * w * (m[2] - m[1]), t = E / watt[0] / 1000; return t > 0 ? out('physik', `t ≈ ${show(+t.toPrecision(3))} s${t >= 90 ? ` (rund ${show(+(t / 60).toPrecision(2))} min)` : ''}`, `Wärme: Q = c · m · ΔT = 4182 · ${v4(w)} · ${v4(m[2] - m[1])} ${t4(E)} J. Zeit: t = Q / P = ${v4(E)} : ${v4(watt[0] * 1000)}.`, 'In Wirklichkeit dauert es etwas länger, weil Wärme verloren geht.', 'Wärmekapazität') : null; }
    if (litre.length === 1 && !kg.length && !watt.length && !way.length && !time.length && /wieg|schwer|masse|wie viele? (kg|kilo|gramm)/.test(x) && x.replace(/[^\d.]+/g, ' ').trim().split(' ').length <= 2) return out('physik', `${litre[0] < 1 ? `${show(+(litre[0] * 1000).toPrecision(6))} g` : `${show(litre[0])} kg`}`, `Ein Liter Wasser wiegt ziemlich genau 1 kg. ${show(litre[0])} l sind also ${show(litre[0])} kg.`, 'Dichte von Wasser: 1 kg pro Liter, das sind 1000 kg/m³.', 'Dichte');
  }
  const mol = all('mol').map(z => z.n);
  if (mol.length === 1 && /wie ?viele? (molekuele?|atome?|teilchen|ionen)\b|teilchenzahl/.test(x)) return out('chemie', `${v4(mol[0] * 6.02214076e23)} Teilchen`, `Teilchenzahl = Stoffmenge mal Avogadro-Konstante: ${v4(mol[0])} · 6.022 · 10²³.`, 'Je nach Stoff sind die Teilchen Moleküle, Atome oder Ionen.', 'Mol');
  if (/normbeding|\bgas(es)?\b/.test(x) && /volumen|liter|wie gross|wie viel l\b|wie viele? mol/.test(x) && !kg.length && !/°|grad|druck|bar\b|\dk\b/.test(x)) {
    if (mol.length === 1 && !litre.length) return out('chemie', `V ${t4(mol[0] * 22.4)} l`, `Molares Volumen: 22.4 Liter pro Mol bei 0 °C und Normaldruck. ${v4(mol[0])} · 22.4 ${t4(mol[0] * 22.4)} l.`, 'Bei 20 °C sind es rund 24 Liter pro Mol. Das gilt für jedes Gas.', 'Molares Volumen');
    if (litre.length === 1 && !mol.length && /mol|stoffmenge/.test(x)) return out('chemie', `n ${t4(litre[0] / 22.4)} mol`, `Molares Volumen: 22.4 Liter pro Mol bei 0 °C und Normaldruck. ${v4(litre[0])} : 22.4 ${t4(litre[0] / 22.4)} mol.`, 'Bei 20 °C sind es rund 24 Liter pro Mol.', 'Molares Volumen');
  }
  return null;
}
function extra(raw) {
  const q = raw.normalize('NFKC').trim().replace(/[?!.]+$/, ''), f = fold(q).replace(/(\d)[’' ](?=\d{3}(?!\d))/g, '$1'); let m;
  const turned = rearrange(raw) || known(raw); if (turned) return turned;
  if (/\d/.test(f)) { const r = story(f); if (r) return r; }
  // Römische Zahlen
  if (/roemisch/.test(f)) {
    if ((m = /\b(\d{1,4})\b/.exec(f)) && +m[1] && +m[1] < 4000) return { s: 'mathe', title: `${m[1]} = ${toRoman(+m[1])}`, text: 'M = 1000, D = 500, C = 100, L = 50, X = 10, V = 5, I = 1. Eine kleinere Zahl vor einer grösseren wird abgezogen.', note: '' };
    if ((m = q.split(/[^A-Za-z]+/).find(w => /^[MDCLXVI]+$/.test(w)))) { let n = 0, s = m; for (const [v, r] of ROMAN) while (s.startsWith(r)) { n += v; s = s.slice(r.length); } if (!s && toRoman(n) === m) return { s: 'mathe', title: `${m} = ${n}`, text: 'M = 1000, D = 500, C = 100, L = 50, X = 10, V = 5, I = 1. Eine kleinere Zahl vor einer grösseren wird abgezogen.', note: '' }; }
  }
  // Binär und hexadezimal
  if (/binaer|dual(zahl|system)|dezimal|\bhex/.test(f)) {
    const hexIn = /(?:hex\w*\s+|0x)([0-9a-f]+)\b|\b([0-9a-f]+) (?:hex\w*)|\b((?=[0-9]*[a-f])[0-9a-f]{2,}) (?:in|ins|als) (?:eine )?dezimal/.exec(f.replace(/in(s)? (hex\w*)/, '')), binIn = /\b([01]{2,24})\b/.exec(f), toBin = /(in|ins|als) (eine )?(binaer|dual)/.test(f), toHex = /(in|ins|als) (eine )?hex/.test(f), dec = /\b(\d{1,9})\b/.exec(f);
    const how = (n, b) => { const out = []; while (n && out.length < 9) { out.push(`${n} : ${b} = ${Math.floor(n / b)} Rest ${n % b > 9 ? (n % b).toString(16).toUpperCase() : n % b}`); n = Math.floor(n / b); } return out.join(', ') + (n ? ' …' : '') + '. Die Reste von hinten nach vorne lesen.'; };
    if ((toBin || toHex) && /\d[.,]\d/.test(f)) return null;
    if ((toBin || toHex) && dec && !(toHex && /binaer/.test(f.replace(/(in|als) (eine )?hex.*/, ''))) && !(toBin && hexIn && /\bhex|0x/.test(f.replace(/(in|ins|als) (eine )?(binaer|dual).*/, '')))) { const n = +dec[1], b = toBin ? 2 : 16; return { s: 'informatik', title: `${show(n)} = ${n.toString(b).toUpperCase()} (${toBin ? 'binär' : 'hexadezimal'})`, text: n ? how(n, b) : 'Null bleibt null.', note: '', k: 'Binärsystem' }; }
    if (binIn && (/binaer|dual/.test(f) || (binIn[1].length > 2 && /(in|ins|als) (eine )?dezimal/.test(f) && !/bruch|\//.test(f)))) { const w = binIn[1], n = parseInt(w, 2); return { s: 'informatik', title: `${w} (binär) = ${show(n)}`, text: `Von rechts zählen die Stellen 1, 2, 4, 8 und so weiter: ${[...w].map((d, i) => d === '1' ? show(2 ** (w.length - 1 - i)) : '').filter(Boolean).join(' + ') || 0} = ${show(n)}. Hexadezimal: ${n.toString(16).toUpperCase()}.`, note: '', k: 'Binärsystem' }; }
    const h = hexIn && (hexIn[1] || hexIn[2] || hexIn[3]); if (h && h.length < 9 && (/\d/.test(h) || /^[A-F]+$/.test(q.split(/\s+/).find(w => fold(w) === h) || ''))) { const n = parseInt(h, 16); return { s: 'informatik', title: `${h.toUpperCase()} (hexadezimal) = ${show(n)}`, text: `Von rechts zählen die Stellen 1, 16, 256 und so weiter, A bis F stehen für 10 bis 15: ${[...h].map((d, i) => `${parseInt(d, 16)} · ${show(16 ** (h.length - 1 - i))}`).join(' + ')} = ${show(n)}. Binär: ${n.toString(2)}.`, note: '', k: 'Hexadezimalsystem' }; }
  }
  const x = f.replace(/(\d),(?=\d)/g, '$1.');
  // Dauer eines Downloads
  const load = /(\d+(?:\.\d+)?)\s*(kb|mb|gb|tb|kilobyte|megabyte|gigabyte|terabyte)\b(?!\s*(?:\/|pro )\s*s)/.exec(x), rate = /(\d+(?:\.\d+)?)\s*(k|m|g)(bit|byte|b)\s*(?:ps\b|(?:\/|pro )?\s*(?:s\b|sek))?/.exec(load ? x.replace(load[0], ' ') : '');
  if (load && rate && +rate[1] && /lange|dauer|zeit|minuten|sekunden/.test(x)) { const P = { k: 1e3, m: 1e6, g: 1e9, t: 1e12 }, bit = (rate[3] === 'bit' || /ps$/.test(rate[0])), B = load[1] * P[load[2][0]], v = rate[1] * P[rate[2]] / (bit ? 8 : 1), t = B / v, n = z => show(+z.toPrecision(4)), r = z => show(+z.toFixed(1)); return { s: 'informatik', title: `Rund ${t >= 5400 ? r(t / 3600) + ' Stunden' : t >= 90 ? r(t / 60) + ' Minuten' : r(t) + ' Sekunden'}`, text: `${bit ? `Zuerst Bit in Byte: ${show(+rate[1])} ${rate[2].toUpperCase()}Bit/s : 8 = ${n(rate[1] / 8)} ${rate[2].toUpperCase()}B/s. ` : ''}Zeit = Datenmenge : Datenrate = ${n(B / P[rate[2]])} ${rate[2].toUpperCase()}B : ${n(v / P[rate[2]])} ${rate[2].toUpperCase()}B/s = ${n(t)} s.`, note: 'In Wirklichkeit dauert es etwas länger, weil die Leitung selten voll ausgelastet ist.', k: 'Bit und Byte' }; }
  // Zinseszins
  if (/zins|anleg|\blege?\b.*\ban\b|verzins|spare|kapital/.test(x) && (m = /(\d+(?:\.\d+)?)\s*(?:%|prozent)/.exec(x))) {
    const y = /(\d+)\s*jahre?n?/.exec(x), k = /(?:(?:fr\.?|chf|franken|euro)\s*(\d+(?:\.\d+)?)(?![\d.]|\s*(?:%|prozent|jahr))|(\d+(?:\.\d+)?)\s*(?:fr\b|fr\.|chf|franken|euro)|(?:kapital|betrag|guthaben)\D{0,12}(\d+(?:\.\d+)?)(?![\d.]|\s*(?:%|prozent|jahr)))/.exec(x);
    if (y && k) { const K = +(k[1] || k[2] || k[3]), n = +y[1]; if (/am anfang|anfangs|urspr|startkapital|anfangskapital|angelegt haben|einzahlen|einbezahl|vorher/.test(x) && /sind|jetzt|heute|haben (will|moechte)|zu haben|damit|endkapital|gewachsen|auf dem konto/.test(x)) { const f = (1 + m[1] / 100) ** n, a = K / f, w = show(+a.toFixed(2)); return { s: 'mathe', title: `Am Anfang: ${w}`, text: `Rückwärts rechnen: K₀ = Kₙ : (1 + p/100)ⁿ = ${show(K)} : ${show(1 + m[1] / 100)}${sup(n)} ≈ ${w}.`, note: `Probe: ${w} · ${show(1 + m[1] / 100)}${sup(n)} ergibt wieder ${show(K)}.`, k: 'Zinseszins' }; }
      const e = K * (1 + m[1] / 100) ** n, money = z => show(+z.toFixed(2)); if (n < 201 && Number.isFinite(e)) return { s: 'mathe', title: `Nach ${n} Jahren: ${money(e)}`, text: `Zinseszins: K · (1 + p/100)ⁿ = ${show(K)} · ${show(1 + m[1] / 100)}${sup(n)} ≈ ${money(e)}. Davon sind ${money(e - K)} Zins.`, note: `Ohne Zinseszins wären es ${money(K + K * m[1] / 100 * n)}.`, k: 'Exponentielles Wachstum' }; }
  }
  // Zerfall
  if (/halbwertszeit/.test(x)) {
    const n = [...x.matchAll(/(\d+(?:\.\d+)?)\s*(jahre?n?|tage?n?|stunden?|minuten?|sekunden?|h|min|s|d)\b/g)], h = /halbwertszeit[^\d]{0,14}(\d+(?:\.\d+)?)/.exec(x), T = n.length === 2 && n[0][2][0] === n[1][2][0] && h && n.find(z => z[1] === h[1]);
    if (T && +T[1]) { const t = n.find(z => z !== T), c = t[1] / T[1], p = 100 * .5 ** c; return { s: 'physik', title: `Noch ${about(p).join(' ').replace('= ', '')} % übrig`, text: `Zeit durch Halbwertszeit: ${show(+t[1])} : ${show(+T[1])} = ${about(c)[1]}. Dann ½ hoch ${about(c)[1]} = ${about(p / 100)[1]}.`, note: 'Nach jeder Halbwertszeit halbiert sich, was noch da ist.', k: 'Halbwertszeit' }; }
  }
  // pH starker Säuren und Basen
  if (/\bph\b|ph-?wert/.test(x) && (m = /(\d+(?:\.\d+)?(?:e-?\d+)?)(?:\s*[·*]\s*10\^?(-?\d+))?\s*(m?mol\/l|\bm\b)/.exec(power(fold(raw)).replace(/(\d),(?=\d)/g, '$1.')))) {
    const c = m[1] * 10 ** +(m[2] || 0) * (/^mmol/.test(m[3]) ? .001 : 1), base = /natronlauge|naoh|koh|lauge|base\b/.test(x), two = /schwefelsaeure|h2so4/.test(x) ? 2 : 1, weak = /essig|ammoniak|nh3|kohlensaeure|hf\b|schwache/.test(x), p = -Math.log10(c * two);
    if (!weak && c > 0 && p > -1.2 && p < 6.5) return { s: 'chemie', title: `pH ${about(base ? 14 - p : p).join(' ')}`, text: `${base ? `pOH = −log(${show(c)}) ${about(p).join(' ')}, dann pH = 14 − pOH.` : `pH = −log(c(H₃O⁺)) = −log(${show(c * two)}).${two === 2 ? ' Schwefelsäure gibt pro Teilchen zwei Protonen ab, das zweite nicht ganz vollständig.' : ''}`}`, note: 'Gilt für starke Säuren und Basen, die vollständig reagieren.', k: 'pH-Wert' };
  }
  // Nullstellen und Scheitelpunkt
  if ((m = /(nullstellen?|scheitel\w*)(.*?)((?:-|\+)?\s*[\d.]*\s*\*?\s*x\s*(?:\^2|²).*|(?:f\(x\)|y)\s*=.*)$/.exec(fold(raw.trim().replace(/\s+/g, ' ').replace(/[?!.]+$/, '').replace(/(\d),(?=\d)/g, '$1.').replace(/[−–]/g, '-').replace(/²/g, '^2'))))) {
    // «4 − x²» und «1/2x²»: Was vor dem x² steht, gehört auch zum Term
    const pre = /^(?:f\(x\)|y)/.test(m[3]) ? '' : /[-+*/^().\dx\s]*$/.exec(m[2])[0].replace(/^[\s.)]*/, '');
    const body = ((/[\dx(]/.test(pre) ? pre : '') + m[3]).replace(/^(?:f\(x\)|y)\s*=/, '').replace(/\s*=\s*0$/, '').trim(); if (/[^\dx+\-*/^().\s]/.test(body)) return null;
    if (m[1][0] === 'n') { const r = Rechner.solve(body + ' = 0'); return r && { ...r, s: 'mathe', text: 'Nullstellen: Funktion gleich null setzen. ' + r.text, k: 'Nullstelle' }; }
    const t = body.replace(/\s+/g, '').replace(/\*/g, ''), num = v => v === '' || v === '+' ? 1 : v === '-' ? -1 : +v; let a = 0, b = 0, c = 0, ok = true;
    for (const p of t.match(/[+-]?[^+-]+/g) || []) { const z = /^([+-]?[\d.]*)x(\^2)?$/.exec(p); if (z) z[2] ? a += num(z[1]) : b += num(z[1]); else if (/^[+-]?[\d.]+$/.test(p)) c += +p; else ok = false; }
    if (!ok || !a || ![a, b, c].every(Number.isFinite)) return null; const xs = +(-b / 2 / a).toPrecision(12) || 0, ys = +(c - b * b / 4 / a).toPrecision(12) || 0;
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
