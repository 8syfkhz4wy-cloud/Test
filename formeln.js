// Formelsammlung des Lernbots: erkennt Grössen an der Einheit, sucht die passende Formel und rechnet mit Rechenweg.
// Formeln.solve(Frage) gibt { title, text, note, s } oder null zurück.
{
const { show, sup } = Rechner, near = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));
// Grösse: [Name, Einheit, Wörter in der Frage]
const Q = {
  v: ['Geschwindigkeit', 'm/s', 'geschwindigkeit|tempo|wie schnell|aufprallgeschwindigkeit'], s: ['Weg', 'm', 'weg|strecke|distanz|wie weit|bremsweg|entfernung'], t: ['Zeit', 's', 'zeit|fallzeit|fahrzeit|dauer|dauert|wie lange'],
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
// Reisen mit Kilometern und Stunden direkt in km/h rechnen
const clock = h => { const m = Math.round(h * 60), r = m % 60; return near(m, h * 60) && m >= 60 ? `${Math.floor(m / 60)} h${r ? ` ${r} min` : ''}` : h < 1 || !near(m, h * 60) ? `${near(m, h * 60) ? '' : 'rund '}${m >= 60 ? `${Math.floor(m / 60)} h ${r} min` : m + ' min'}` : ''; };
function trip(k, { x, from }, gs) {
  const s = x.s / 1000, t = x.t / 3600, v = x.v * 3.6, y = { v: s / t, s: v * t, t: s / v }[k]; if (!Number.isFinite(y)) return null;
  const unit = { v: 'km/h', s: 'km', t: 'h' }, val = { s, t, v }, four = +y.toPrecision(4), n = z => show(+z.toPrecision(6)), has = Object.keys(from), form = { v: ['s / t', `${n(s)} : ${n(t)}`], s: ['v · t', `${n(v)} · ${n(t)}`], t: ['s / v', `${n(s)} : ${n(v)}`] }[k];
  const min = has.includes('t') && /min/i.test(from.t) ? ` ${from.t} sind ${n(t)} h (durch 60 teilen).` : '';
  return { s: 'physik', title: `${k} ${near(four, y) ? '=' : '≈'} ${show(four)} ${unit[k]}${k === 't' && clock(y) ? ` (${clock(y)})` : ''}`, text: `Gegeben: ${has.map(z => `${z} = ${n(val[z])} ${unit[z]}`).join(', ')}.${min} Formel: ${k} = ${form[0]} = ${form[1]}.${k === 'v' ? ` Das sind ${show(+(y / 3.6).toPrecision(4))} m/s.` : ''}`, note: `Gesucht war: ${Q[k][0]}. Das ist der Durchschnitt über die ganze Fahrt.`, k: Q[k][0] };
}
function solve(q) {
  q = q.replace(/(\d)[’' ](?=\d{3}(?!\d))/g, '$1').replace(/(\d),(?=\d)/g, '$1.').replace(/Ω/g, 'ω').replace(/(\d)\s*C\b(?!el)/g, '$1 coulomb').replace(/²/g, '²').replace(/\bpro\b\s*/g, '/').replace(/\s*\/\s*/g, '/').replace(/(?:kilometer\/stunde|kmh|stundenkilometer)/gi, 'km/h').replace(/meter\/sekunde/gi, 'm/s');
  q = q.replace(/von\s+(-?\d+(?:\.\d+)?)\s*(?:°\s*C|Grad)?\s+auf\s+(-?\d+(?:\.\d+)?)\s*(?:°\s*C|Grad)/i, (_, a, b) => `um ${Math.abs(b - a)} °C`);
  const f = fold(q), body = geo(f); if (body) return body;
  const gs = given(q); if (!gs.length || gs.length > 3) return null;
  if (/wasser/.test(f) && gs.some(g => g.d === 'dT')) for (const g of gs) if (g.d === 'V') { g.d = 'm'; g.x *= 1000; }
  let want = wanted(f); const seen = new Set(gs.map(g => g.d));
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
  ['Kugel', /kugel/, { V: ['4/3 · π · r³', null], O: ['4 · π · r²', r => 4 * Math.PI * r * r] }], ['Zylinder', /zylinder/, { V: ['π · r² · h', null], O: ['2 · π · r · (r + h)', (r, h) => 2 * Math.PI * r * (r + h)] }], ['Kegel', /\bkegel/, { V: ['⅓ · π · r² · h', null] }], ['Kreis', /kreis/, { A: ['π · r²', r => Math.PI * r * r], U: ['2 · π · r', r => 2 * Math.PI * r] }]
];
const BARE = { Kugel: r => 4 / 3 * Math.PI * r ** 3, Zylinder: (r, h) => Math.PI * r * r * h, Kegel: (r, h) => Math.PI * r * r * h / 3, Pyramide: (g, h) => g * h / 3, Prisma: (g, h) => g * h };
const KINDS = [['O', /oberflaeche/, 'Oberfläche', '²'], ['V', /volumen|rauminhalt/, 'Volumen', '³'], ['A', /flaeche|wie gross ist (das|ein)/, 'Fläche', '²'], ['U', /umfang/, 'Umfang', ''], ['d', /diagonale/, 'Diagonale', '']];
const about = x => { const y = +x.toPrecision(4); return [near(y, x) ? '=' : '≈', show(y)]; };
function lengths(f) {
  const n = [...f.matchAll(/(\d+(?:\.\d+)?)\s*(km|cm|mm|dm|m)?(?![a-z\d])/g)], unit = n.find(m => m[2])?.[2] || '', L = { km: 1000, m: 1, dm: .1, cm: .01, mm: .001 };
  return { unit, at: n.map(m => m.index), list: n.map(m => +(+m[1] * (m[2] ? L[m[2]] / L[unit] : 1)).toPrecision(12)) };
}
// Rückwärts: Umfang, Fläche oder Volumen ist gegeben, eine Länge gesucht. [Rechnung, Formel, Gesuchtes]
const PI = Math.PI, BACK = {
  Quadrat: { A: [A => Math.sqrt(A), '√A', 'a'], U: [U => U / 4, 'U / 4', 'a'] },
  Rechteck: { A: [(A, a) => A / a, 'A / a', 'b'], U: [(U, a) => U / 2 - a, 'U / 2 − a', 'b'] },
  Dreieck: { A: [(A, g) => 2 * A / g, '2 · A / g', 'h'] }, Parallelogramm: { A: [(A, a) => A / a, 'A / a', 'h'] },
  Kreis: { A: [A => Math.sqrt(A / PI), '√(A / π)', 'r'], U: [U => U / 2 / PI, 'U / (2 · π)', 'r'] },
  Würfel: { V: [V => Math.cbrt(V), '∛V', 'a'], O: [O => Math.sqrt(O / 6), '√(O / 6)', 'a'] }, Quader: { V: [(V, a, b) => V / a / b, 'V / (a · b)', 'c'] },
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
  return { s: 'mathe', title: `${name} ${s} ${y}${un}`, text: `${shape[0]}, nach ${name} umgestellt: ${name} = ${form} mit ${kind} = ${show(G)}${un}${unit ? e : ''}${names.map((v, i) => `, ${v} = ${show(list[i])}${un}`).join('')}.${name === 'r' ? ` Durchmesser: d = 2r ${s} ${about(2 * r)[1]}${un}.` : ''}`, note: 'Schreib zuerst die Formel auf und stell sie dann um.', k: shape[0] };
}
function geo(f) {
  const rück = back(f); if (rück !== undefined) return rück;
  const { unit, at, list } = lengths(f), u = e => unit ? ' ' + unit + e : '';
  if (/hypotenuse|kathete|pythagoras|rechtwinklig|\bseite [abc]\b/.test(f) && list.length === 2 && !/flaeche|umfang|winkel/.test(f)) {
    // Mit Buchstaben: a und b sind Katheten, c ist die Hypotenuse
    const named = [...f.matchAll(/\b([abc])\s*=\s*(?=\d)/g)].map(z => z[1]), m = named.length === 2 ? null : /hypotenuse[^\d]{0,16}(?=\d)/.exec(f), i = named.length === 2 ? named.indexOf('c') : m && !/kathete/.test(m[0]) ? at.findIndex(a => a >= m.index + m[0].length) : -1, [a, b] = i >= 0 ? [list[i], list[1 - i]] : list; if (i >= 0 && a <= b) return null;
    const x = i >= 0 ? Math.sqrt(a * a - b * b) : Math.hypot(a, b), [s, y] = about(x);
    return { s: 'mathe', title: `${i >= 0 ? 'Kathete' : 'Hypotenuse'} ${s} ${y}${u('')}`, text: i >= 0 ? `Satz des Pythagoras: a² + b² = c², umgestellt a = √(c² − b²) = √(${show(a * a)} − ${show(b * b)}) = √${show(+(a * a - b * b).toPrecision(12))}.` : `Satz des Pythagoras: c = √(a² + b²) = √(${show(a * a)} + ${show(b * b)}) = √${show(+(a * a + b * b).toPrecision(12))}.`, note: 'Gilt nur im rechtwinkligen Dreieck. Die Hypotenuse liegt dem rechten Winkel gegenüber.', k: 'Satz des Pythagoras' };
  }
  const shape = SHAPE.find(x => x[1].test(f)), kind = shape && KINDS.find(k => k[1].test(f) && shape[2][k[0]]);
  // Nur Körper und Masse, keine Frage: alles ausrechnen, was geht
  if (shape && !kind && list.length && list.every(Boolean) && /kante|seite|radius|durchmesser|laenge|breite|hoehe|\b[a-hr]\s*=|\d\s*(cm|mm|m|dm|km)\b/.test(f) && !/wahrscheinlich|augen|wuerfeln|wurf|masse|dichte|wieg|schwer|druck/.test(f)) {
    if (/durchmesser|\bd\s*=/.test(f) && /Kreis|Kugel|Zylinder|Kegel/.test(shape[0])) list[0] /= 2;
    const all = Object.entries(shape[2]).filter(([k, [, fn]]) => k !== 'd' && (fn || BARE[shape[0]])?.length === list.length).map(([k, [t, fn]]) => [KINDS.find(z => z[0] === k), t, about((fn || BARE[shape[0]])(...list))]); if (!all.length) return null;
    return { s: 'mathe', title: shape[0] + ': ' + all.map(([k, , [s, y]]) => `${k[0]} ${s} ${y}${u(k[3])}`).join(', '), text: all.map(([k, t]) => `${k[2]}: ${k[0]} = ${t}`).join('. ') + '.', note: 'Mach zuerst eine Skizze und schreib alle Masse an.', k: shape[0] };
  }
  if (!kind) return null;
  const [name, exact] = shape[2][kind[0]], fn = exact || BARE[shape[0]]; if (!fn || fn.length !== list.length || !list.every(Boolean)) return null;
  // Beim Trapez gehört die Höhe ans Ende
  if (shape[0] === 'Trapez') { const h = /hoehe[^\d]{0,10}(?=\d)/.exec(f), i = h ? at.findIndex(a => a >= h.index + h[0].length) : -1; if (i >= 0) list.push(...list.splice(i, 1)); }
  if (/Zylinder|Kegel/.test(shape[0])) { const r = f.search(/\br\s*=|radius|durchmesser|\bd\s*=/), h = f.search(/\bh\s*=|hoehe|hoch/); if (h >= 0 && r > h) list.reverse(); }
  if (/durchmesser|\bd\s*=/.test(f) && /Kreis|Kugel|Zylinder|Kegel/.test(shape[0])) list[0] /= 2;
  const vars = [...new Set(name.match(/\b[a-zG]\b/g))], [s, y] = about(fn(...list));
  return { s: 'mathe', title: `${kind[0]} ${s} ${y}${u(kind[3])}`, text: `${kind[2]} ${shape[0]}: ${kind[0]} = ${name} mit ${vars.map((v, i) => `${v} = ${show(list[i])}${u('')}`).join(', ')}.`, note: 'Mach zuerst eine Skizze und schreib alle Masse an.', k: shape[0] };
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
    if (t.length === 2 && !d.length) { const v = (a * t[0] + b * t[1]) / (t[0] + t[1]); return out('physik', `Durchschnitt ${t4(v)} km/h`, `Ganzer Weg: ${v4(a * t[0])} km + ${v4(b * t[1])} km. Ganze Zeit: ${v4(t[0] + t[1])} h. Geteilt ergibt das ${v4(v)} km/h.`, 'Durchschnitt heisst: ganzer Weg durch ganze Zeit.', 'Geschwindigkeit'); }
    if (!t.length && (d.length === 2 || (d.length < 2 && /hin|rueck|haelfte/.test(x)))) { const e = d.length === 2 ? d : [d[0] || 60, d[0] || 60], h = [e[0] / a, e[1] / b], v = (e[0] + e[1]) / (h[0] + h[1]); return out('physik', `Durchschnitt ${t4(v)} km/h`, `${d.length ? '' : 'Nimm für jeden Teil gleich viele Kilometer an, zum Beispiel 60 km. '}Zeiten: ${v4(e[0])} : ${v4(a)} ${t4(h[0])} h und ${v4(e[1])} : ${v4(b)} ${t4(h[1])} h. Ganzer Weg durch ganze Zeit: ${v4(e[0] + e[1])} : ${v4(h[0] + h[1])} ${t4(v)} km/h.`, `Nicht einfach mitteln: ${v4((a + b) / 2)} km/h wäre falsch, weil du langsam länger unterwegs bist.`, 'Geschwindigkeit'); }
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
    const to = m[1] === 'm/s' ? 'm/s' : 'km/h', given = all('km/h|kmh|m/s'); if (given.length === 1 && !way.length) { const r = Rechner.solve(`${given[0].n} ${given[0].u} in ${to}`); return r && { s: 'physik', ...r, k: 'Geschwindigkeit' }; }
    if (!given.length && way.length === 1 && time.length === 1 && time[0].n) { const v = way[0].n * LEN[way[0].u] / time[0].n / SEC(time[0]); return out('physik', `v ${t4(to === 'm/s' ? v : v * 3.6)} ${to}`, `Weg durch Zeit: ${v4(way[0].n * LEN[way[0].u])} m : ${v4(time[0].n * SEC(time[0]))} s ${t4(v)} m/s.${to === 'm/s' ? '' : ` Mal 3.6 ergibt ${v4(v * 3.6)} km/h.`}`, '', 'Geschwindigkeit'); }
  }
  const kg = all('kg|kilogramm|kilo|g|gramm|t|tonnen?').map(z => z.n * (/^k/.test(z.u) ? 1 : /^t/.test(z.u) ? 1000 : .001));
  if (/\bheb(en|t|st|e)\b|hochheb|hinauf|hochtrag/.test(x) && /arbeit|energie/.test(x) && kg.length === 1 && way.length === 1) { const h = way[0].n * LEN[way[0].u], W = kg[0] * G * h; return out('physik', `W ${t4(W)} J`, `Hubarbeit: W = m · g · h = ${v4(kg[0])} · 9.81 · ${v4(h)}.`, 'So viel potentielle Energie hat der Körper danach mehr.', 'Arbeit'); }
  const watt = all('kw|kilowatt|w|watt').map(z => z.n * (z.u[0] === 'k' ? 1 : .001));
  // Stromkosten
  if (/kost|preis|bezahl/.test(x) && watt.length === 1 && time.length === 1 && (m = /(\d+(?:\.\d+)?)\s*(rappen|rp\.?|franken|chf|fr\.?|cent|euro)\s*(?:pro|je|\/)\s*(?:kwh|kilowattstunde)/.exec(x)) && !/taeglich|pro (tag|woche|monat|jahr)|jeden|im (monat|jahr)/.test(x)) { const h = time[0].n * SEC(time[0]) / 3600, e = watt[0] * h, small = /^(ra|rp|ce)/.test(m[2]), c = e * m[1] * (small ? .01 : 1), cur = /^(ce|eu)/.test(m[2]) ? 'Euro' : 'Franken'; return out('physik', `Kosten: ${c.toFixed(2)} ${cur}`, `Energie: ${v4(watt[0])} kW · ${v4(h)} h = ${v4(e)} kWh. Mal ${m[1]} ${m[2][0].toUpperCase() + m[2].slice(1)} pro kWh.`, 'Eine Kilowattstunde ist die Energie von 1000 Watt während einer Stunde.', 'Elektrische Leistung'); }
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
  if (/\d/.test(f)) { const r = story(f); if (r) return r; }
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
