// Rechner des Lernbots: Einheiten, Prozente, Gleichungen und Terme, immer mit Rechenweg.
// Rechner.solve(Frage) gibt { title, text, note } oder null zurück.
{
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const sup = n => String(n).replace(/-/g, '⁻').replace(/\d/g, d => SUP[d]);
// Höchstens sechs gültige Ziffern, grosse Zahlen in Dreiergruppen, sehr grosse und kleine als Zehnerpotenz
function show(x) {
  if (!x) return '0';
  const a = Math.abs(x);
  if (a >= 1e9 || a < 1e-4) { const [m, e] = x.toExponential(4).split('e'); return `${Math.abs(m) === 1 ? (x < 0 ? '−' : '') : String(+m).replace('-', '−') + ' · '}10${sup(+e)}`; }
  const [i, d] = String(+x.toPrecision(a >= 1e6 ? 9 : 6)).split('.');
  return i.replace(/\B(?=(\d{3})+$)/g, i.replace('-', '').length > 4 ? '\u00a0' : '').replace('-', '−') + (d ? '.' + d : '');
}
const sign6 = x => { const a = Math.abs(x); return Math.abs(x - x.toPrecision(a >= 1e9 || a < 1e-4 ? 5 : a >= 1e6 ? 9 : 6)) <= 1e-9 * a ? '=' : '≈'; }; // gerundet oder genau
const near = (a, b) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));

// [Grösse, Faktor zur Grundeinheit, weitere Schreibweisen]
const UNITS = {
  nm: ['l', 1e-9, 'nanometer'], 'µm': ['l', 1e-6, 'um mikrometer'], mm: ['l', 1e-3, 'millimeter'], cm: ['l', .01, 'zentimeter'], dm: ['l', .1, 'dezimeter'], m: ['l', 1, 'meter metern'], km: ['l', 1000, 'kilometer kilometern'], AE: ['l', 1.495978707e11, ''], Lichtjahr: ['l', 9.4607304725808e15, 'lj lichtjahre lichtjahren'],
  'mm²': ['a', 1e-6, 'mm2 quadratmillimeter'], 'cm²': ['a', 1e-4, 'cm2 quadratzentimeter'], 'dm²': ['a', .01, 'dm2 quadratdezimeter'], 'm²': ['a', 1, 'm2 quadratmeter'], a: ['a', 100, 'are aren'], ha: ['a', 1e4, 'hektar hektare hektaren'], 'km²': ['a', 1e6, 'km2 quadratkilometer'],
  'mm³': ['v', 1e-9, 'mm3 kubikmillimeter'], ml: ['v', 1e-6, 'milliliter'], 'cm³': ['v', 1e-6, 'cm3 kubikzentimeter'], cl: ['v', 1e-5, 'zentiliter'], dl: ['v', 1e-4, 'deziliter'], l: ['v', 1e-3, 'liter litern'], 'dm³': ['v', 1e-3, 'dm3 kubikdezimeter'], 'm³': ['v', 1, 'm3 kubikmeter'],
  'µg': ['m', 1e-9, 'ug mikrogramm'], mg: ['m', 1e-6, 'milligramm'], g: ['m', 1e-3, 'gramm'], kg: ['m', 1, 'kilogramm kilo'], t: ['m', 1000, 'tonne tonnen'],
  ms: ['t', 1e-3, 'millisekunden'], s: ['t', 1, 'sek sekunde sekunden'], min: ['t', 60, 'minute minuten'], h: ['t', 3600, 'std stunde stunden'], Tag: ['t', 86400, 'd tage tagen'], Woche: ['t', 604800, 'wochen'], Jahr: ['t', 31557600, 'jahre jahren'],
  'm/s': ['s', 1, 'meter/sekunde'], 'km/h': ['s', 1 / 3.6, 'kmh stundenkilometer'],
  J: ['e', 1, 'joule'], kJ: ['e', 1000, 'kilojoule'], MJ: ['e', 1e6, 'megajoule'], Wh: ['e', 3600, 'wattstunden'], kWh: ['e', 3.6e6, 'kilowattstunde kilowattstunden'], cal: ['e', 4.184, 'kalorien'], kcal: ['e', 4184, 'kilokalorien'], eV: ['e', 1.602177e-19, 'elektronenvolt'],
  W: ['p', 1, 'watt'], kW: ['p', 1000, 'kilowatt'], MW: ['p', 1e6, 'megawatt'], PS: ['p', 735.49875, ''],
  Pa: ['d', 1, 'pascal'], hPa: ['d', 100, 'hektopascal mbar millibar'], kPa: ['d', 1000, 'kilopascal'], bar: ['d', 1e5, ''], atm: ['d', 101325, ''],
  Bit: ['b', 1 / 8, 'bits'], Byte: ['b', 1, 'bytes'], KB: ['b', 1e3, 'kilobyte'], MB: ['b', 1e6, 'megabyte'], GB: ['b', 1e9, 'gigabyte'], TB: ['b', 1e12, 'terabyte'], MBit: ['b', 125000, 'mbit megabit'], GBit: ['b', 1.25e8, 'gbit gigabit'],
  N: ['f', 1, 'newton'], kN: ['f', 1000, 'kilonewton'],
  '°': ['w', Math.PI / 180, 'grad deg'], rad: ['w', 1, 'bogenmass radiant'],
  '°C': ['T', 1, 'c grad°c gradcelsius celsius'], K: ['T', 1, 'kelvin gradkelvin'], '°F': ['T', 1, 'f fahrenheit gradfahrenheit']
};
const NAME = Object.create(null); for (const u in UNITS) { NAME[u] = NAME[u.toLowerCase()] ||= u; for (const n of UNITS[u][2].split(' ')) if (n) NAME[n] = u; }
const unit = x => { x = x.replace(/\s+/g, '').replace(/\^/g, '').replace(/μ/g, 'µ').replace(/pro/, '/'); return NAME[x] === x ? x : NAME[x.toLowerCase()]; };
const with1 = (x, u) => `${show(x)} ${u}${x !== 1 && /^(Tag|Jahr|Lichtjahr)$/.test(u) ? 'e' : x !== 1 && u === 'Woche' ? 'n' : ''}`;
const KELVIN = { '°C': [x => x + 273.15, x => x - 273.15, 'Celsius + 273.15 = Kelvin'], K: [x => x, x => x, ''], '°F': [x => (x - 32) / 1.8 + 273.15, x => (x - 273.15) * 1.8 + 32, 'Fahrenheit = Celsius · 1.8 + 32'] };
// 10^-3 m und 2.5 · 10^4 g als gewöhnliche Zahl
const plainNumber = q => q.replace(/(?:(\d+(?:\.\d+)?)\s*[*·x×]\s*)?\b10\^?(\(?-?\d+\)?|[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)(?=\s*[a-zµμ°])/i, (all, a, e) => { if (!/\^|[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(all)) return all; const n = +e.replace(/[()]/g, '').replace(/⁻/g, '-').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(d)); return Math.abs(n) > 15 ? all : (+((a || 1) + 'e' + n)).toFixed(Math.min(20, Math.max(1, 12 - n))).replace(/\.?0+$/, ''); });
const RATE = /\b([kmgt]?(?:bit|byte|b))\s*(?:\/|pro )\s*s(?:ek(?:unde)?)?\b/gi;
function convert(q) {
  // Datenraten: Mbit/s in MB/s
  if ((q.match(RATE) || []).length === 2) { const r = convert(q.replace(RATE, '$1')); if (r) for (const k of ['title', 'note']) r[k] = r[k].replace(/\b(MBit|GBit|Bit|Byte|KB|MB|GB|TB)\b/g, '$1/s'); return r; }
  const m = /(-?\d+(?:\.\d+)?)\s*([a-zµμ°][a-zµμ°²³/^ ]*?\d?)\s+(?:in|nach|zu|als|sind|=|->|gleich)\s+(?:wie ?viel(?:e)?\s+)?([a-zµμ°][a-zµμ°²³/^]*(?: (?:celsius|kelvin|fahrenheit|pro [a-z]+))?\d?)\s*$/i.exec(q); if (!m) return null;
  const x = +m[1], a = unit(m[2]), b = unit(m[3]); if (!a || !b || a === b || UNITS[a][0] !== UNITS[b][0]) return null;
  if (UNITS[a][0] === 'T') {
    const k = KELVIN[a][0](x), y = +KELVIN[b][1](k).toFixed(2); if (k < -1e-9) return { title: 'Das gibt es nicht', text: 'Kälter als −273.15 °C (0 K) geht nicht. Das ist der absolute Nullpunkt.', note: '' };
    return { title: `${show(x)} ${a} = ${show(y)} ${b}`, text: `Merke: ${(a !== 'K' && b !== 'K' ? [KELVIN['°F'][2]] : [KELVIN[a][2], KELVIN[b][2]].filter(Boolean)).join(', ')}`, note: '' };
  }
  const f = UNITS[a][1] / UNITS[b][1], y = x * f;
  if (UNITS[a][0] === 'w') return a === '°'
    ? { title: `${show(x)}° ${sign6(y)} ${show(y)} rad`, text: `Rechenweg: ${show(x)} · π / 180 = ${show(+(x / 180).toPrecision(6))} · π`, note: '180° = π' }
    : { title: `${show(x)} rad ${sign6(y)} ${show(y)}°`, text: `Rechenweg: ${show(x)} · 180 / π = ${show(y)}`, note: '180° = π' };
  // Teilen nur, wenn der Teiler eine runde Zahl ist
  const div = f < 1 && near(1 / f, +(1 / f).toPrecision(4));
  return { title: `${with1(x, a)} ${sign6(y)} ${with1(y, b)}`, text: `Rechenweg: ${show(x)} ${div ? ':' : '·'} ${show(div ? 1 / f : f)} ${sign6(y)} ${show(y)}`, note: (div ? `1 ${b} = ${with1(1 / f, a)}` : `1 ${a} ${sign6(f)} ${with1(f, b)}`) + (UNITS[a][0] === 'b' && !/Bit/.test(a + b) ? '. Manche Programme rechnen mit 1024 statt 1000.' : '') };
}
// |x − 2| = 5
function absolute(q) {
  const m = /^\|([^|]+)\|=(-?\d+(?:\.\d+)?)$/.exec(clean(q)); if (!m) return null;
  const v = (/[a-z]/.exec(m[1]) || [])[0]; let s; try { s = v && side(m[1], v); } catch { return null; } if (!s || !s[1] || s[2] || s[3] || s[4]) return null;
  const nice = z => { const e = frac(z); return /\//.test(e) && sign6(z) === '≈' ? `= ${e}` : `${sign6(z)} ${show(z)}`; };
  const c = +m[2], [b, a] = s, t = poly(0, a, b, v), x = [(-c - b) / a, (c - b) / a].sort((p, q) => p - q);
  if (c < 0) return { title: 'Keine Lösung', text: `Ein Betrag ist nie negativ, |${t}| kann also nicht ${show(c)} sein.`, note: 'Der Betrag ist der Abstand zur Null.' };
  return { title: c ? `${v}₁ ${nice(x[0])} und ${v}₂ ${nice(x[1])}` : `${v} ${nice(x[0])}`, text: c ? `Zwei Fälle: ${t} = ${show(c)} oder ${t} = ${show(-c)}. Beide auflösen.` : `Der Betrag ist nur null, wenn ${t} = 0 ist.`, note: 'Der Betrag ist der Abstand zur Null.' };
}
function percent(q) {
  let m = /(\d+(?:\.\d+)?)\s*(?:%|prozent)\s+(?:von|aus)\s+(\d+(?:\.\d+)?)\s*(chf|franken|fr\.?|g|kg|m|l)?\s*$/i.exec(q);
  if (m) { const p = +m[1], g = +m[2], u = m[3] ? ' ' + m[3] : ''; return { title: `${show(p)} % von ${show(g)}${u} = ${show(p * g / 100)}${u}`, text: `Rechenweg: ${show(g)} · ${show(p / 100)} = ${show(p * g / 100)}`, note: 'Prozent ist ein Malfaktor: durch 100 teilen, dann mal rechnen.' }; }
  m = /(?:wie ?viel|wieviele?)\s*(?:%|prozent)\s+(?:sind|ist|macht|machen)\s+(\d+(?:\.\d+)?)\s+(?:von|aus)\s+(\d+(?:\.\d+)?)\s*\p{L}*[?!. ]*$/iu.exec(q);
  if (m && +m[2]) { const w = +m[1], g = +m[2]; return { title: `${show(w)} von ${show(g)} ${near(w / g * 1e4, +(w / g).toPrecision(6) * 1e4) ? 'sind' : 'sind rund'} ${show(w / g * 100)} %`, text: `Rechenweg: ${show(w)} : ${show(g)} ${sign6(w / g)} ${show(w / g)}, mal 100 = ${show(w / g * 100)} %`, note: 'Prozentsatz = Teil : Ganzes · 100' }; }
  return null;
}
// Einleitende Wörter weglassen und Rechenwörter in Zeichen übersetzen. Bleibt danach Text übrig, rechnet er nicht.
const LEAD = /^(?:(?:bitte|löse?|loese?|löst|loest|berechne|rechne|vereinfache|was|ist|gibt|ergibt|wie|viele?|wieviel|sind|macht|die|der|das|den|diese|gleichung|quadratische|lineare|aufgabe|mir|man|kannst|du|aus(?=:|\s*[-+(√\d]))(?![a-zäöü])[\s:]*)+/;
const clean = q => q.toLowerCase().replace(LEAD, '').replace(/\s+aus$/, '').replace(/(?:quadrat)?wurzel (?:aus|von)|wurzel/g, '√').replace(/geteilt durch|dividiert durch|\bdurch\b/g, '/').replace(/\bmal\b/g, '*').replace(/\bplus\b/g, '+').replace(/\bminus\b/g, '-').replace(/\bhoch\b/g, '^').replace(/²/g, '^2').replace(/³/g, '^3').replace(/[·×]/g, '*').replace(/[÷:]/g, '/').replace(/[−–]/g, '-').replace(/(\d)\s*x\s*(?=\d)/g, '$1*').replace(/\s+/g, '');
// Polynome als Listen [Zahl, x, x², …]
const padd = (p, q, k = 1) => Array.from({ length: Math.max(p.length, q.length) }, (_, n) => (p[n] || 0) + k * (q[n] || 0));
const pmul = (p, q) => { const r = Array(p.length + q.length - 1).fill(0); p.forEach((a, n) => q.forEach((b, m) => { r[n + m] += a * b; })); return r; };
const pval = (p, x) => p.reduceRight((s, a) => s * x + a, 0);
const trim = p => { p = p.map(x => +x.toPrecision(12)); while (p.length > 1 && near(p[p.length - 1], 0)) p.pop(); return p; };
// Eine Seite der Gleichung als Bruch { n, d } aus zwei Polynomen lesen, mit Klammern. In poles steht alles, was nicht null werden darf.
function ratio(s, v, poles = []) {
  let i = 0; const eat = c => s[i] === c && ++i, same = (p, q) => p.length === q.length && p.every((a, n) => near(a, q[n]));
  const add = (p, q, k = 1) => same(p.d, q.d) ? { n: padd(p.n, q.n, k), d: p.d } : { n: padd(pmul(p.n, q.d), pmul(q.n, p.d), k), d: pmul(p.d, q.d) };
  const mul = (p, q) => ({ n: pmul(p.n, q.n), d: pmul(p.d, q.d) });
  const div = (p, q) => { const t = trim(q.n); if (t.length === 1) { if (!t[0]) throw 0; return { n: pmul(p.n, q.d).map(x => x / t[0]), d: p.d }; } poles.push(t); return { n: pmul(p.n, q.d), d: pmul(p.d, t) }; };
  const atom = () => { if (eat('(')) { const x = sum(); if (!eat(')')) throw 0; return x; } if (eat(v)) return { n: [0, 1], d: [1] }; const m = /^\d+(\.\d+)?/.exec(s.slice(i)); if (!m) throw 0; i += m[0].length; return { n: [+m[0]], d: [1] }; };
  const pow = () => { const x = atom(); if (!eat('^')) return x; const m = /^[1-4]/.exec(s.slice(i)); if (!m) throw 0; i++; let r = { n: [1], d: [1] }; for (let n = 0; n < +m[0]; n++) r = mul(r, x); return r; };
  const sign = () => eat('-') ? mul({ n: [-1], d: [1] }, sign()) : pow();
  const prod = () => { let x = sign(); for (;;) { if (eat('*')) x = mul(x, sign()); else if (eat('/')) x = div(x, sign()); else if (s[i] === '(' || s[i] === v) x = mul(x, pow()); else return x; } };
  const sum = () => { eat('+'); let x = prod(); for (;;) if (eat('+')) x = add(x, prod()); else if (eat('-')) x = add(x, prod(), -1); else return x; };
  const r = sum(); if (i < s.length) throw 0;
  return { n: trim(r.n), d: trim(r.d), poles };
}
// Eine Seite ohne x im Nenner als Polynom [Zahl, x, x², x³, x⁴]
function side(s, v) { const { n, d } = ratio(s, v); if (d.length > 1 || n.length > 5) throw 0; return Array.from({ length: 5 }, (_, k) => (n[k] || 0) / d[0]); }
const polyN = (p, v) => p.map((n, k) => [n, k ? v + (k > 1 ? sup(k) : '') : '']).reverse().filter(([n]) => n).map(([n, t], i) => `${n < 0 ? (i ? ' − ' : '−') : i ? ' + ' : ''}${Math.abs(n) === 1 && t ? '' : show(Math.abs(n))}${t}`).join('') || '0';
const poly = (a, b, c, v) => polyN([c, b, a], v);
const par = n => n < 0 ? `(${show(n)})` : show(n);
// (−b ± √D) / 2a mit gekürzter Wurzel, wenn alles ganze Zahlen sind und die Wurzel nicht aufgeht
function surd(a, b, D) {
  if (![a, b, D].every(Number.isInteger) || D > 1e8 || Number.isInteger(Math.sqrt(D))) return '';
  let s = 1, r = D; for (let k = 2; k * k <= r; k++) while (r % (k * k) === 0) { r /= k * k; s *= k; }
  const g = (x, y) => y ? g(y, x % y) : Math.abs(x), t = g(g(b, s), 2 * a), d = Math.abs(2 * a / t), p = -b / t * Math.sign(a), w = `${s / t === 1 ? '' : s / t}√${r}`, top = p ? `${show(p)} ± ${w}` : `±${w}`;
  return d === 1 ? top : `(${top}) / ${d}`;
}
// Lösungen eines Polynoms bis Grad 4: erst Brüche durchprobieren und abspalten, dann Mitternachtsformel oder Wurzel. null = so nicht lösbar
function roots(p) {
  p = trim(p); const out = [], how = []; let k = 1; while (k <= 1000 && !p.every(x => near(x * k, Math.round(x * k)))) k++;
  if (k <= 1000) p = p.map(x => Math.round(x * k));
  while (p.length > 1 && !p[0]) { p = p.slice(1); if (!out.includes(0)) { out.push(0); how.push(0); } }
  const teiler = n => { n = Math.abs(n); const r = []; for (let d = 1; d * d <= n; d++) if (n % d === 0) r.push(d, n / d); return r; };
  while (p.length > 3 && p.every(Number.isInteger) && Math.abs(p[0]) <= 1e8 && Math.abs(p[p.length - 1]) <= 1e4) {
    // Erst prüfen, dann nur die Treffer ordnen: Bei vielen Teilern spart das die meiste Zeit
    const T = [...new Set(teiler(p[0]))], hit = [], g = p.length - 1;
    for (const q of new Set(teiler(p[g]))) for (const t of T) for (let x = t / q, i = 0; i < 2; i++, x = -x) {
      let y = 0, m = 0; for (let n = g; n >= 0; n--) { y = y * x + p[n]; m = m * Math.abs(x) + Math.abs(p[n]); }
      if (Math.abs(y) < 1e-8 * m && Math.abs(pval(p, x)) < 1e-9 * p.reduce((s, a, n) => s + Math.abs(a * x ** n), 0)) hit.push(x);
    }
    const x = hit.sort((a, b) => Number.isInteger(b) - Number.isInteger(a) || Math.abs(a) - Math.abs(b) || b - a)[0];
    if (x == null) break;
    const r = []; let c = 0; for (let n = p.length - 1; n > 0; n--) { c = c * x + p[n]; r[n - 1] = c; }
    p = trim(r); if (!out.includes(x)) { out.push(x); how.push(x); }
  }
  const quad = ([c, b, a]) => { const D = +(b * b - 4 * a * c).toPrecision(12); return D < 0 ? [] : [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)]; }, g = p.length - 1;
  if (g === 1) out.push(-p[0] / p[1]);
  else if (g === 2) out.push(...quad(p));
  else if (g === 3 && !p[1] && !p[2]) out.push(Math.cbrt(-p[0] / p[3]));
  else if (g === 4 && !p[1] && !p[3]) for (const u of quad([p[0], p[2], p[4]])) { if (u >= 0) out.push(Math.sqrt(u), -Math.sqrt(u)); }
  else if (g > 0) return null;
  return { x: out.map(x => +x.toPrecision(12) || 0).sort((a, b) => a - b).filter((x, i, a) => !i || !near(x, a[i - 1])), how, rest: p };
}
const exact = x => { const e = frac(x); return /\//.test(e) && sign6(x) === '≈' ? `= ${e} ≈ ${show(x)}` : `${sign6(x)} ${show(x)}`; };
const listed = (x, v) => x.length === 1 ? `${v} ${exact(x[0])}` : x.map((n, i) => `${v}${'₁₂₃₄'[i]} ${exact(n)}`).join(', ').replace(/, (?=[^,]*$)/, ' und ');
const FALLS = 'Mach die Probe: Setz jede Lösung in die ursprüngliche Gleichung ein.';
// Gleichungen dritten und vierten Grades
function higher(p, v) {
  const r = roots(p); if (!r) return null;
  const start = `Alles auf eine Seite: ${polyN(p, v)} = 0.`, pure = p.slice(1, -1).every(x => !x) && p[0], n = p.length - 1;
  if (!r.x.length) return { title: 'Keine reelle Lösung', text: `${start} Die linke Seite wird nie null.`, note: '' };
  const text = pure ? `Nach ${v}${sup(n)} auflösen: ${v}${sup(n)} = ${show(-p[0] / p[n])}. Dann die ${n === 3 ? 'dritte' : 'vierte'} Wurzel ziehen.`
    : r.how.length ? `${start} ${r.how[0] === 0 ? `${v} ausklammern: Eine Lösung ist 0.` : 'Eine Lösung durch Probieren finden, meist ein Teiler der Zahl ohne ' + v + `: ${v} = ${show(r.how[0])}.`}${r.how.length > 1 ? ` Ebenso ${r.how.slice(1).map(x => `${v} = ${show(x)}`).join(' und ')}.` : ''}${r.rest.length > 1 ? ` Abspalten, dann bleibt ${polyN(r.rest, v)} = 0.` : ''}`
    : `${start} Ersetze ${v}² durch u, dann ist es eine quadratische Gleichung.`;
  return { title: listed(r.x, v), text, note: pure && n === 4 ? 'Bei geradem Exponenten gibt es eine positive und eine negative Lösung.' : FALLS };
}
// Gleichungen mit x im Nenner: mit den Nennern multiplizieren und verbotene Werte ausschliessen
function broken(l, r, v) {
  const p = trim(padd(pmul(l.n, r.d), pmul(r.n, l.d), -1)); if (p.length > 5) return null;
  const poles = [...l.poles, ...r.poles], bad = [...new Set(poles.flatMap(x => roots(x)?.x || []))].sort((a, b) => a - b), not = bad.length ? `${v} darf nicht ${bad.map(show).join(' oder ')} sein, sonst steht null im Nenner. ` : '';
  if (p.length === 1) return near(p[0], 0) ? { title: 'Jede erlaubte Zahl ist eine Lösung', text: `${not}Beide Seiten sind gleich.`, note: '' } : { title: 'Keine Lösung', text: `${not}Mit den Nennern multipliziert bleibt ${show(p[0])} = 0, das ist nie wahr.`, note: '' };
  const s = roots(p); if (!s) return null;
  const ok = s.x.filter(x => !poles.some(q => Math.abs(pval(q, x)) <= 1e-9 * q.reduce((a, c, n) => a + Math.abs(c * x ** n), 0))), out = s.x.length - ok.length, text = `${not}Mit den Nennern multiplizieren und alles auf eine Seite bringen: ${polyN(p, v)} = 0.${out ? ' Eine Lösung davon ist verboten und fällt weg.' : ''}`;
  return ok.length ? { title: listed(ok, v), text, note: FALLS } : { title: out ? 'Keine Lösung' : 'Keine reelle Lösung', text, note: '' };
}
function equation(q) {
  const m = /^([^=]+)=([^=]+)$/.exec(clean(q)); if (!m) return null;
  const s = m[0], one = [...new Set(s.replace(/[^a-z]/g, ''))], v = (/[xyz]/.exec(s) || [])[0] || (one.length === 1 && /\d[a-z]|[a-z][-+*/^)]|[-+*/(][a-z]/.test(s) && one[0]); if (!v) return null;
  let l, r; try { l = ratio(m[1], v); r = ratio(m[2], v); if (l.d.length > 1 || r.d.length > 1 || l.poles.length || r.poles.length) return broken(l, r, v); l = side(m[1], v); r = side(m[2], v); } catch { return null; }
  const all = trim(l.map((x, i) => x - r[i])), [c, b = 0, a = 0] = all; if (all.length > 3) return higher(all, v);
  if (!a) {
    const sum = `Vereinfacht: ${poly(l[2], l[1], l[0], v)} = ${poly(r[2], r[1], r[0], v)}. `;
    if (!b) return { title: near(c, 0) ? 'Jede Zahl ist eine Lösung' : 'Keine Lösung', text: `${sum}${v} fällt weg, übrig bleibt ${show(c)} = 0. Das ist ${near(c, 0) ? 'immer' : 'nie'} wahr.`, note: '' };
    const up = !Number.isInteger(b) && /\//.test(m[0]) && /^−?\d+\/\d+$/.test(frac(b)) ? frac(b).replace('−', '').split('/') : null, part = b > 0 && b < 1 && Math.abs(1 / b - Math.round(1 / b)) < 1e-9 ? Math.round(1 / b) : 0, ex = frac(-c / b), bruch = /\//.test(ex) && sign6(-c / b) === '≈' ? `= ${ex} ` : '';
    return { title: `${v} ${bruch}${sign6(-c / b)} ${show(-c / b)}`, text: `${/\(/.test(m[0]) ? sum : ''}Alle ${v} nach links, alle Zahlen nach rechts: ${part ? `${v} / ${part}` : up ? `${b < 0 ? '−' : ''}${up[0]}/${up[1]} · ${v}` : poly(0, b, 0, v)} = ${show(-c)}.${b === 1 ? '' : part ? ` Dann mal ${part} rechnen.` : up ? ` Dann mal den Kehrwert ${b < 0 ? '−' : ''}${up[1]}/${up[0]} rechnen.` : ` Dann durch ${par(b)} teilen.`}`, note: 'Mach die Probe: Setz deine Lösung in die ursprüngliche Gleichung ein.' };
  }
  const D = +(b * b - 4 * a * c).toPrecision(12), start = `Alles auf eine Seite: ${poly(a, b, c, v)} = 0. Diskriminante: D = b² − 4ac = ${par(b)}² − 4 · ${par(a)} · ${par(c)} = ${show(D)}.`;
  if (D < 0) return { title: 'Keine reelle Lösung', text: start, note: 'D ist negativ, darum gibt es keine reelle Wurzel. Die Parabel trifft die x-Achse nicht.' };
  const [x1, x2] = [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)].sort((x, y) => x - y).map(x => x || 0);
  const whole = a === 1 && Number.isInteger(x1) && Number.isInteger(x2), f = x => x ? `(${v} ${x > 0 ? '−' : '+'} ${show(Math.abs(x))})` : v;
  return { title: D ? `${v}₁ ${sign6(x1)} ${show(x1)} und ${v}₂ ${sign6(x2)} ${show(x2)}` : `${v} = ${show(x1)}`, text: `${start} Dann ${v} = (−b ± √D) / 2a = (${show(-b || 0)} ± ${show(Math.sqrt(D))}) / ${show(2 * a)}.`, note: whole && D ? `Als Produkt: ${f(x1)}${f(x2)} = 0` : D && surd(a, b, D) ? `Genau: ${v} = ${surd(a, b, D)}` : D ? 'D ist positiv: zwei Lösungen. Mach die Probe mit beiden.' : 'D = 0: genau eine Lösung.' };
}
// Terme aus Zahlen, + − · : ^ √ und Klammern
function term(q) {
  let s = clean(q).replace(/=$/, '');
  // 2(3 + 4) und (1 + 2)(3 + 4) heissen mal. Nur wenn in einer Klammer gerechnet wird, damit Punkte, Daten und Aufzählungen bleiben
  if (/[\d)]\(/.test(s) && /^[-+*/^√().\d]+$/.test(s) && /\((?:[^()]|\([^()]*\))*(?:[\d)][-+*/^]|√)/.test(s) && !/\d\.\d+\.\d|\d\/\d+\/\d/.test(s)) s = s.replace(/([\d)])(?=\()/g, '$1*');
  if (!/^[-+*/^√().\d]+$/.test(s) || !/\d[-+*/^]+[(√\d-]|√|\)[-+*/^]/.test(s) || /^\d+\.\d+\.|^\d+\/\d+\/\d+$/.test(s)) return null;
  let i = 0; const eat = c => s[i] === c && ++i;
  const atom = () => { if (eat('(')) { const v = sum(); if (!eat(')')) throw 0; return v; } if (eat('√')) return Math.sqrt(atom()); const m = /^\d+(\.\d+)?/.exec(s.slice(i)); if (!m) throw 0; i += m[0].length; return +m[0]; };
  const pow = () => { const v = atom(); return eat('^') ? v ** sign() : v; };
  const sign = () => eat('-') ? -sign() : pow();
  const prod = () => { let v = sign(); for (;;) if (eat('*')) v *= sign(); else if (eat('/')) v /= sign(); else return v; };
  const sum = () => { let v = prod(); for (;;) if (eat('+')) v += prod(); else if (eat('-')) v -= prod(); else return v; };
  try {
    const v = sum(); if (i < s.length) return null;
    const pretty = s.replace(/\^(\d+\^(?:\(-?\d+\)|-?\d+))(?![.\d^])/g, '^($1)').replace(/\^(?:\((-?\d+)\)|(-?\d+))(?![.\d^])/g, (_, a, b) => sup(a ?? b)).replace(/\*/g, ' · ').replace(/\//g, ' : ').replace(/([\d)⁰¹²³⁴⁵⁶⁷⁸⁹])([-+])/g, '$1 $2 ').replace(/-/g, '−');
    if (!Number.isFinite(v)) return { title: 'Das geht nicht', text: `${pretty} hat kein Ergebnis. Durch null teilen und Wurzeln aus negativen Zahlen sind nicht erlaubt.`, note: '' };
    const round = +v.toPrecision(12), out = show(round);
    if (pretty === out) return null;
    return { title: `${pretty} ${sign6(round)} ${out}`, text: 'Reihenfolge: Klammern, dann Potenzen und Wurzeln, dann mal und durch, zuletzt plus und minus.', note: '' };
  } catch { return null; }
}
// «0.003 in wissenschaftlicher Schreibweise»
function science(q) {
  q = q.replace(/(\d+(?:\.\d+)?)\s*(tausend|mio\.?|millionen|million|mrd\.?|milliarden|milliarde|billionen|billion)\b/i, (all, n, w) => (v => /e/.test(String(v)) ? all : v)(+(n * (/^t/i.test(w) ? 1e3 : /^mi?o|^millio/i.test(w) ? 1e6 : /^b/i.test(w) ? 1e12 : 1e9)).toPrecision(12)));
  if (!/wissenschaftlich|exponentialschreib|zehnerpotenz|normdarstellung/i.test(q) || /\d\s*(tausend|mio\.?|millionen|million|mrd\.?|milliarden|milliarde|billionen|billion)\b/i.test(q)) return null;
  const m = /(-?\d+(?:\.\d+)?)(?![\d^])/.exec(q.replace(/(\d)[’' ](?=\d{3}(?!\d))/g, '$1')); if (!m || !+m[1]) return null;
  const [a, e] = (+m[1]).toExponential().split('e'), n = Math.abs(+e); return { title: `${m[1].replace('-', '−')} = ${a.replace('-', '−')}${+e ? ' · 10' + sup(+e) : ''}`, text: +e ? `Das Komma rückt um ${n} ${n === 1 ? 'Stelle' : 'Stellen'} nach ${+e > 0 ? 'links, der Exponent ist positiv' : 'rechts, der Exponent ist negativ'}.` : 'Die Zahl liegt schon zwischen 1 und 10.', note: 'Vor dem Komma steht genau eine Ziffer, die nicht null ist.' };
}
// Primzahlen, ggT und kgV
const factors = n => { const r = []; for (let p = 2; p * p <= n; p++) while (n % p === 0) { r.push(p); n /= p; } if (n > 1) r.push(n); return r; };
function whole(q) {
  const f = q.toLowerCase(); let m = /(?:ist (?:die )?(\d{1,9}) (?:eine )?(?:primzahl|prim)$)|(?:primfaktor\S*|prim) (?:von |ist )?(\d{1,9})$/.exec(f);
  if (m) {
    const n = +(m[1] || m[2]), p = factors(n);
    return n < 2 ? { title: `${n} ist keine Primzahl`, text: 'Die kleinste Primzahl ist 2.', note: '' }
      : p.length === 1 ? { title: `${show(n)} ist eine Primzahl`, text: 'Sie ist nur durch 1 und durch sich selbst teilbar.', note: '' }
      : { title: `${show(n)} = ${p.join(' · ')}`, text: `${show(n)} ist keine Primzahl. Das ist die Zerlegung in Primfaktoren.`, note: 'Probier der Reihe nach: Ist die Zahl durch 2, 3, 5, 7, 11 … teilbar?' };
  }
  m = /(ggt|kgv|gr(?:ö|oe)sster gemeinsamer teiler|kleinstes gemeinsames vielfaches)\D*?(\d{1,6})(?: und |[, ;]+)(\d{1,6})\)?$/.exec(f); if (!m || !+m[2] || !+m[3]) return null;
  const a = +m[2], b = +m[3], gcd = (x, y) => y ? gcd(y, x % y) : x, g = gcd(a, b), z = n => `${n} = ${factors(n).join(' · ') || 1}`;
  return { title: /^g/.test(m[1]) ? `ggT(${a}, ${b}) = ${g}` : `kgV(${a}, ${b}) = ${show(a / g * b)}`, text: `In Primfaktoren: ${z(a)} und ${z(b)}.`, note: 'ggT: nur die gemeinsamen Faktoren. kgV: jeden Faktor so oft, wie er höchstens vorkommt.' };
}
// sin, cos, tan in Grad; log zur Basis 10, ln zur Basis e
function func(q) {
  const l = /^log_?(\d+)\s*\(\s*(\d+(?:\.\d+)?)\s*\)$|^log(?:arithmus)? (?:von )?(\d+(?:\.\d+)?) zur basis (\d+(?:\.\d+)?)$/.exec(q.toLowerCase().replace(LEAD, ''));
  if (l) { const b = +(l[1] ?? l[4]), x = +(l[2] ?? l[3]); if (b > 0 && b !== 1 && x > 0 && !/e/.test(String(b))) { const y = +(Math.log(x) / Math.log(b)).toPrecision(12); return { title: `log${String(b).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d])}(${show(x)}) ${sign6(y)} ${show(y)}`, text: `Die Frage dahinter: ${show(b)} hoch wie viel ergibt ${show(x)}?`, note: 'Am Taschenrechner: log(Zahl) : log(Basis)' }; } }
  const m = /^(sin|cos|tan|log|lg|ln|lb|ld)\s*\(?\s*(-?\d+(?:\.\d+)?|e)\s*(°|grad)?\s*\)?$/.exec(q.toLowerCase().replace(LEAD, '')); if (!m) return null;
  if (m[2] === 'e' && m[1] !== 'ln') return null;
  const x = m[2] === 'e' ? Math.E : +m[2], f = m[1], trig = /^[sct]/.test(f);
  if (/^l[bd]$/.test(f)) { if (x <= 0 || m[3]) return null; const y = +Math.log2(x).toPrecision(12); return { title: `${f}(${show(x)}) ${sign6(y)} ${show(y)}`, text: `${f} hat die Basis 2: 2 hoch wie viel ergibt diese Zahl?`, note: '' }; }
  if (!trig) return m[3] ? null : x <= 0 ? { title: 'Das geht nicht', text: 'Logarithmen gibt es nur von positiven Zahlen.', note: '' } : (y => ({ title: `${f}(${m[2] === 'e' ? 'e' : show(x)}) ${sign6(y)} ${show(y)}`, text: f === 'ln' ? 'ln fragt: e hoch wie viel ergibt diese Zahl?' : `${f} hat hier die Basis 10: 10 hoch wie viel ergibt diese Zahl?`, note: '' }))(+(f === 'ln' ? Math.log(x) : Math.log10(x)).toPrecision(12));
  if (f === 'tan' && near(Math.abs(x % 180), 90)) return { title: `tan(${show(x)}°) ist nicht definiert`, text: 'Dort ist cos null, und durch null kann man nicht teilen.', note: '' };
  const y = +Math[f](x * Math.PI / 180).toFixed(12) || 0;
  return { title: `${f}(${show(x)}°) ${sign6(y)} ${show(y)}`, text: 'Gerechnet in Grad.', note: 'Stell den Taschenrechner auf DEG. Für Bogenmass brauchst du RAD.' };
}
// ---- Ableiten und Integrieren: Summen aus Potenzen und den Grundfunktionen ----
const split = s => { const out = []; let d = 0, t = ''; for (const c of s) { if (c === '(') d++; if (c === ')') d--; if (!d && /[+-]/.test(c) && t && !/[\^*/(]$/.test(t)) { out.push(t); t = c === '-' ? '-' : ''; } else if (!(c === '+' && !t)) t += c; } return t ? [...out, t] : out; };
const num = x => x === '' || x === '+' ? 1 : x === '-' ? -1 : /^-?\d+(\.\d+)?(\/\d+)?$/.test(x) ? (([a, b = 1]) => a / b)(x.split('/').map(Number)) : NaN;
const frac = x => { if (Number.isInteger(+x.toFixed(9))) return show(+x.toFixed(9)); for (let d = 2; d < 13; d++) if (near(x * d, Math.round(x * d))) return `${x < 0 ? '−' : ''}${Math.abs(Math.round(x * d))}/${d}`; return show(x); };
// Ein Summand: { k, n } für k·xⁿ, { k, f, a } für k·f(ax), mit m zusätzlich mal xᵐ, mit c für k·(cx + b)ⁿ
function piece(t) {
  if (/[\d.]\*[\d.]/.test(t)) return null; // sonst würde aus 2*3 die Zahl 23
  t = t.replace(/\*/g, '').replace(/\(x\)/g, 'x'); let m;
  if ((m = /^(-?[\d./]*)\/\((-?\d*(?:\.\d+)?)x([+-]\d+(?:\.\d+)?)\)(?:\^(\d+))?$/.exec(t)) && !/^-?$/.test(m[1])) return { k: num(m[1]), n: -(m[4] || 1), c: num(m[2]), b: +m[3] };
  if ((m = /^(-?[\d./]*)\((-?\d*(?:\.\d+)?)x([+-]\d+(?:\.\d+)?)\)(?:\^\(?(-?\d+)\)?)?$/.exec(t))) return { k: num(m[1]), n: +(m[4] ?? 1), c: num(m[2]), b: +m[3] };
  if ((m = /^(-?[\d./]*)x(?:\^(\d+))?((?:sin|cos|ln|e\^).+)$/.exec(t))) { const p = piece(m[3]); return p && p.f && !p.m ? { ...p, k: num(m[1]), m: +(m[2] || 1) } : null; }
  if ((m = /^(-?[\d./]*)(?:\/x(?:\^(\d+))?)$/.exec(t)) && m[1] !== '' && m[1] !== '-') return { k: num(m[1]), n: -(m[2] || 1) };
  if ((m = /^(-?[\d./]*)√x$/.exec(t))) return { k: num(m[1]), n: .5 };
  if ((m = /^(-?[\d./]*)x(?:\^\(?(-?\d+(?:\.\d+)?)\)?)?(?:\/(\d+))?$/.exec(t))) return { k: num(m[1]) / (m[3] || 1), n: +(m[2] ?? 1) };
  if ((m = /^(-?[\d./]*)(sin|cos|ln)\(?(\d*)x\)?$/.exec(t)) || (m = /^(-?[\d./]*)(e)\^\(?(-?\d*)x\)?$/.exec(t))) return { k: num(m[1]), f: m[2], a: num(m[3]) };
  return /^-?[\d./]+$/.test(t) ? { k: num(t), n: 0 } : null;
}
const inner = a => a === 1 ? 'x' : a === -1 ? '−x' : show(a) + 'x';
function write(list) {
  const sum = new Map(); for (const p of list) { const id = [p.f, p.a, p.m || 0, p.n, p.c, p.b].join(); sum.set(id, sum.has(id) ? { ...p, k: p.k + sum.get(id).k } : p); }
  const pot = n => n === 1 ? '' : Number.isInteger(n) ? sup(n) : `^(${frac(n)})`;
  const out = [...sum.values()].filter(p => p.k).map(p => { const k = Math.abs(p.k), body = (p.m ? `x${pot(p.m)} · ` : '') + (p.c && p.n ? `(${inner(p.c)} ${p.b < 0 ? '−' : '+'} ${show(Math.abs(p.b))})${pot(p.n)}` : p.f === 'log' ? `ln|${p.c ? `${inner(p.c)} ${p.b < 0 ? '−' : '+'} ${show(Math.abs(p.b))}` : 'x'}|` : p.f === 'e' ? `e^(${inner(p.a)})`.replace('^(x)', 'ˣ') : p.f ? `${p.f}(${inner(p.a)})` : p.n === 0 ? '' : p.n === .5 ? '√x' : p.n === 1 ? 'x'  : 'x' + pot(p.n)); const f = frac(k); return [p.k < 0, body ? (near(k, 1) ? '' : /\//.test(f) ? f + ' · ' : f) + body : f]; });
  return out.map(([neg, t], i) => (i ? (neg ? ' − ' : ' + ') : neg ? '−' : '') + t).join('') || '0';
}
function calculus(q) {
  const f = q.toLowerCase().replace(/²/g, '^2').replace(/³/g, '^3').replace(/⁴/g, '^4').replace(/[−–]/g, '-').replace(/[·×]/g, '*').replace(/wurzel(?: (?:aus|von))? ?/g, '√').replace(/zwischen\s+(-?\d+(?:\.\d+)?)\s+und\s+(?=-?\d)/, 'von $1 bis ');
  const dif = /ableitung|ableiten|\bleite\b|differenzier|f['′]\s*\(/.test(f), int = /integral|integrier|stammfunktion|aufleiten/.test(f); if (!dif && !int) return null;
  const range = int && /von\s+(-?\d+(?:\.\d+)?)\s+bis\s+(-?\d+(?:\.\d+)?)/.exec(f), second = /zweite|2\. ableitung/.test(f);
  if (/\b(?:tan|tangens|cot|arc\w+|sinh|cosh|tanh|exp|log\w*|sqrt)\b/.test(f)) return null;
  const body = f.replace(/\b(?:geteilt |dividiert )?durch\b/g, '/').replace(/\bhoch\b/g, '^').replace(/\bplus\b/g, '+').replace(/\bminus\b/g, '-').replace(/\bsinus\b/g, 'sin').replace(/\b[ck]osinus\b/g, 'cos').replace(/(\d)\s*:\s*(?=\d)/g, '$1/').replace(/(?:in den grenzen )?von\s+-?\d+(?:\.\d+)?\s+bis\s+-?\d+(?:\.\d+)?/, '').replace(/f['′]*\s*\(x\)\s*=?|y\s*=|\bdx\b|2\. ableitung|[a-zäöü]{3,}/g, x => x === 'sin' || x === 'cos' ? x : ' ').replace(/\b(?:ab|zu|ist|die|der|das|von|was)\b|[?:,;]/g, ' ').replace(/(\d)\s+(?=\d)/g, '$1#').replace(/\s+/g, '');
  if (!/x/.test(body) || !/^[-+*/^√().\dxesincoln]+$/.test(body)) return null;
  const list = split(body).map(piece); if (list.some(p => !p || !Number.isFinite(p.k) || p.a === 0 || p.c === 0 || Math.abs(p.n || 0) > 1e15 || Math.abs(p.m || 0) > 1e15)) return null;
  const orig = write(list), D = l => l.flatMap(p => p.m ? [{ ...p, k: p.k * p.m, m: p.m - 1 }, ...D([{ ...p, m: 0 }]).map(d => d.f ? { ...d, m: p.m } : { k: d.k, n: d.n + p.m })] : [p.c ? { ...p, k: p.k * p.n * p.c, n: p.n - 1 } : p.f === 'sin' ? { k: p.k * p.a, f: 'cos', a: p.a } : p.f === 'cos' ? { k: -p.k * p.a, f: 'sin', a: p.a } : p.f === 'e' ? { k: p.k * p.a, f: 'e', a: p.a } : p.f === 'ln' ? { k: p.k, n: -1 } : { k: p.k * p.n, n: p.n - 1 }]);
  if (dif) {
    const one = D(list), two = second ? D(one) : null;
    return { title: `f${second ? '″' : '′'}(x) = ${write(two || one)}`, text: `f(x) = ${orig}. ${list.length > 1 ? 'Jeden Summanden einzeln ableiten.' : list[0].m ? 'Produktregel anwenden.' : list[0].c ? 'Kettenregel anwenden.' : 'Regel anwenden.'}${two ? ` Erste Ableitung: f′(x) = ${write(one)}.` : ''}`, note: list.some(p => p.m) ? 'Produktregel: (u · v)′ = u′ · v + u · v′' : list.some(p => p.c) ? 'Kettenregel: äussere Ableitung mal innere Ableitung. Die innere ist die Zahl vor dem x.' : list.some(p => p.f) ? '(sin x)′ = cos x, (cos x)′ = −sin x, (eˣ)′ = eˣ, (ln x)′ = 1/x. Ein Faktor vor dem x kommt nach vorne.' : 'Potenzregel: Exponent nach vorne, dann um 1 verkleinern. Konstanten fallen weg.' };
  }
  if (list.some(p => p.f === 'ln' || p.m)) return null;
  const F = list.map(p => p.n === -1 ? { ...p, k: p.k / (p.c || 1), f: 'log', n: undefined } : p.c ? { ...p, k: p.k / (p.c * (p.n + 1)), n: p.n + 1 } : p.f === 'sin' ? { k: -p.k / p.a, f: 'cos', a: p.a } : p.f === 'cos' ? { k: p.k / p.a, f: 'sin', a: p.a } : p.f ? { k: p.k / p.a, f: 'e', a: p.a } : { k: p.k / (p.n + 1), n: p.n + 1 });
  if (!range) return { title: `F(x) = ${write(F)} + C`, text: `f(x) = ${orig}. ${list.length > 1 ? 'Jeden Summanden einzeln integrieren.' : 'Regel umkehren.'}`, note: list.some(p => p.n === -1) ? 'Die Stammfunktion von 1/x ist ln|x|. Probe: F ableiten.' : 'Potenzen: Exponent um 1 erhöhen, dann durch den neuen Exponenten teilen. Probe: F ableiten.' };
  const [a, b] = [+range[1], +range[2]], at = x => F.reduce((s, p) => s + p.k * (p.f === 'log' ? Math.log(Math.abs(p.c ? p.c * x + p.b : x)) : p.c ? (p.c * x + p.b) ** p.n : p.f === 'e' ? Math.exp(p.a * x) : p.f ? Math[p.f](p.a * x) : x ** p.n), 0), y = +(at(b) - at(a)).toPrecision(12);
  if (!Number.isFinite(y) || list.some(p => p.n < 0 && Math.min(a, b) <= (p.c ? -p.b / p.c : 0) && Math.max(a, b) >= (p.c ? -p.b / p.c : 0))) return null;
  return { title: `Integral ${sign6(y)} ${/\//.test(frac(y)) ? `${frac(y)} ≈ ${show(y)}` : show(y)}`.replace(/≈ (?=−?\d+\/)/, '= '), text: `Stammfunktion: F(x) = ${write(F)}. Dann F(${show(b)}) − F(${show(a)}) = ${show(at(b))} − ${par(+at(a).toPrecision(12) || 0)}.`, note: 'Flächen unter der x-Achse zählen negativ.' };
}
// ---- Zwei Gleichungen mit x und y ----
function away([a, b, c], [d, g, h]) {
  const gcd = (x, y) => y > 1e-9 ? gcd(y, x % y) : x, t = [b, g].every(Number.isInteger) ? gcd(Math.abs(b), Math.abs(g)) : 1, p = Math.abs(g) / t, r = Math.abs(b) / t, k = b * g > 0 ? -1 : 1;
  const times = [p !== 1 && `die erste Gleichung mal ${show(p)}`, r !== 1 && `die zweite mal ${show(r)}`].filter(Boolean).join(' und ');
  return `Damit y wegfällt: ${times ? times + ', dann ' : ''}beide ${k > 0 ? 'addieren' : 'voneinander abziehen'}. Es bleibt ${show(+(a * p + k * d * r).toPrecision(12))}x = ${show(+(c * p + k * h * r).toPrecision(12))}.`;
}
function system(q) {
  const m = q.toLowerCase().replace(LEAD, '').replace(/^.*?(?:gleichungssystem|system)[: ]*/, '').replace(/[−–]/g, '-').replace(/[·×]/g, '*').split(/\s*(?:;|,|\bund\b|\n)\s*/).filter(Boolean); if (m.length !== 2 || !m.every(x => /^[-+*/().\dxy\s]+=[-+*/().\dxy\s]+$/.test(x))) return null;
  // Eine Seite [Zahl, x, y] lesen; nur lineare Summanden
  const lin = s => { const r = [0, 0, 0]; for (const t of split(s.replace(/\s+/g, ''))) { const p = /^(-?[\d./]*)\*?([xy]?)(?:\/(\d+))?$/.exec(t), k = p && (p[2] ? num(p[1]) : p[1] === '' || p[1] === '-' ? NaN : num(p[1])) / (p[3] || 1); if (!p || !Number.isFinite(k)) return null; r[p[2] ? (p[2] === 'x' ? 1 : 2) : 0] += k; } return r; };
  const e = m.map(x => { const [l, r] = x.split('=').map(lin); return l && r && [l[1] - r[1], l[2] - r[2], r[0] - l[0]]; }); if (e.some(x => !x)) return null;
  const [[a, b, c], [d, g, h]] = e, det = a * g - b * d; if ([a, d].every(x => !x) || [b, g].every(x => !x)) return null;
  const eq = ([p, r, s]) => `${[[p, 'x'], [r, 'y']].filter(([n]) => n).map(([n, v], i) => `${n < 0 ? (i ? ' − ' : '−') : i ? ' + ' : ''}${Math.abs(n) === 1 ? '' : show(Math.abs(n))}${v}`).join('')} = ${show(s)}`;
  if (near(det, 0)) return near(a * h, c * d) && near(b * h, c * g) ? { title: 'Unendlich viele Lösungen', text: `${eq(e[0])} und ${eq(e[1])} beschreiben dieselbe Gerade.`, note: '' } : { title: 'Keine Lösung', text: `${eq(e[0])} und ${eq(e[1])} sind parallele Geraden, sie schneiden sich nie.`, note: '' };
  const x = +((c * g - b * h) / det).toPrecision(12) || 0, y = +((a * h - c * d) / det).toPrecision(12) || 0;
  return { title: `x ${sign6(x)} ${show(x)} und y ${sign6(y)} ${show(y)}`, text: `Geordnet: ${eq(e[0])} und ${eq(e[1])}. ${b && g ? away([a, b, c], [d, g, h]) : 'In einer Gleichung kommt nur eine Unbekannte vor: Dort anfangen und einsetzen.'}`, note: 'Setz beide Werte zur Probe in beide Gleichungen ein. Im Bild ist das der Schnittpunkt zweier Geraden.' };
}
// ---- Mittelwert, Median, Noten, Fakultät ----
// Punkte für eine Note: «Wie viele Punkte brauche ich für eine 5 bei 40 Punkten?»
function points(f) {
  if (!/wie ?viele? punkte?/.test(f) || !/note|fuer|für|brauch/.test(f)) return null;
  const max = /(?:von|bei|aus|maximal|max\.?|insgesamt|total)\s*(?:insgesamt\s*|maximal\s*|total\s*)?(\d+(?:\.\d+)?)/.exec(f), n = /(?:eine?r?|note|fuer|für)\s+(?:note\s+|eine\s+)?([1-6](?:\.\d+)?)(?![\d.]*\s*punkt)/.exec(f); if (!max || !n || +n[1] > 6 || max.index === n.index) return null;
  const p = (n[1] - 1) / 5 * max[1], up = Math.ceil(p * 2 - 1e-9) / 2;
  return { title: `${near(p, +p.toFixed(1)) ? '' : 'Rund '}${show(+p.toFixed(1))} Punkte für eine ${show(+n[1])}`, text: `Lineare Skala umgestellt: Punkte = (Note − 1) : 5 · Maximum = (${show(+n[1])} − 1) : 5 · ${show(+max[1])} = ${show(+p.toFixed(2))}.${near(p, up) ? '' : ` Mit ${show(up)} Punkten bist du sicher.`}`, note: 'Deine Lehrperson kann eine andere Skala verwenden, frag nach.' };
}
function stats(raw) {
  const pts = points(raw.toLowerCase().replace(/(\d),(?=\d)/g, '$1.')); if (pts) return pts;
  // «einen Schnitt von 5 will», «damit ich auf 5 komme», «um eine 5 zu haben»: das Ziel ans Ende stellen
  if (/note|schreiben|brauche|schnitt/i.test(raw)) { const t = raw.replace(/(\d),(?=\d)(?!\d,\d)/g, '$1.'), z = /(?:,?\s*(?:und|wenn|damit|um|dass)\b[^\d]*?)?(?:(?:einen?|den|im|auf|mindestens)\s+)*(?:noten)?(?:durch)?schnitt\s+(?:von|ueber|über|auf)\s+(?:mindestens\s+)?([1-6](?:\.\d+)?)\s*(?:will|moechte|möchte|haben|habe|erreichen|erreiche|komme|zu|kommen|brauche)[^\d]*|(?:damit|um|dass)\b[^\d]*?(?:auf|eine?n?|mindestens)\s+([1-6](?:\.\d+)?)\s*(?:im schnitt\s*)?(?:komme|zu kommen|erreiche|zu erreichen|habe|schaffe|zu haben)\b/i.exec(t) || /\b(?:und|aber|,)?\s*(?:ich\s+)?(?:brauche|will|möchte|muss)\s+(?:ich\s+)?(?:einen?|den)\s+(?:noten)?(?:durch)?schnitt\s+von\s+(?:mindestens\s+)?([1-6](?:\.\d+)?)[^\d]*$/i.exec(t); if (z && /brauche|muss|welche note|will|möchte/i.test(t)) { const rest = t.slice(0, z.index) + ' ' + t.slice(z.index + z[0].length); if (/\d/.test(rest)) return stats1(`welche note brauche ich bei ${rest.replace(/[^\d.,]+/g, ' und ').replace(/^ und | und $/g, '')} für eine ${z[1] || z[2]}`); } }
  return stats1(raw);
}
function stats1(raw) {
  const f = raw.toLowerCase().replace(/[−–]/g, '-').replace(/^(.*?)\s*(?:(?:für|fuer|auf|um)\s+)?(?:einen?|den|im)?\s*(\d(?:[.,]\d+)?)er[- ]?(?:noten|durch)?-?schnitt(.*)$/, '$1$3 für eine $2'), kind = /median|zentralwert/.test(f) ? 'Median' : /standardabweichung|varianz/.test(f) ? 'Standardabweichung' : /mittelwert|durchschnitt|notenschnitt|\bschnitt\b/.test(f) ? 'Mittelwert' : '', note = /welche note|was muss ich (?:schreiben|haben|machen)|brauche ich|note (?:bei|mit|fuer|für)/.test(f);
  // «28 von 40 Punkten», «Note bei 28 von 40», «Punkte 28 von 40»: ein Verhältnis und das Wort Punkte oder Note
  let m = kind || /wahrscheinlich|prozent|%|wie ?viele? punkte?/.test(f) || (f.match(/\d+(?:[.,]\d+)?/g) || []).length !== 2 || !/\bpunkte?n?\b|\bnote\b/.test(f) ? null : /(\d+(?:[.,]\d+)?)\s*(?:punkte?n?\s*)?(?:von|\/|aus)\s*(?:maximal |total |insgesamt )?(\d+(?:[.,]\d+)?)/.exec(f);
  if (m) m = [m[0], m[1].replace(',', '.'), m[2].replace(',', '.')];
  if (!m && !kind && !note) return null;
  if (m && +m[2] && +m[1] <= +m[2]) { const n = +(m[1] / m[2] * 5 + 1).toFixed(2); return { title: `Note ${show(n)}`, text: `Lineare Skala: Punkte : Maximum · 5 + 1 = ${show(+m[1])} : ${show(+m[2])} · 5 + 1 = ${show(n)}.`, note: 'Deine Lehrperson kann eine andere Skala verwenden.' }; }
  const goal = note && /(?:für|fuer|auf|um|damit).{0,40}?(\d(?:[.,]\d+)?)[^\d]*$/.exec(f), body = goal ? f.slice(0, goal.index) : f;
  const commas = /\d,\d+,\d/.test(body) && !/\.\d/.test(body), list = (body.replace(/(\d),(\d)/g, commas ? '$1 , $2' : '$1.$2').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  if (goal) {
    goal[1] = goal[1].replace(',', '.');
    if (!list.length || list.some(n => n < 1 || n > 6) || +goal[1] > 6) return null;
    const n = +(+goal[1] * (list.length + 1) - list.reduce((a, b) => a + b, 0)).toFixed(4);
    return { title: n > 6 ? 'Mit einer Prüfung geht das nicht' : n <= 1 ? 'Das hast du schon' : `Du brauchst eine ${show(n)}`, text: `${show(+goal[1])} · ${list.length + 1} Noten = ${show(+goal[1] * (list.length + 1))}, minus deine bisherigen ${show(+list.reduce((a, b) => a + b, 0).toFixed(4))} ergibt ${show(n)}.`, note: `Gerechnet mit gleich zählenden Noten und ohne Runden.${n > 6 ? ' Mit einer weiteren guten Note kommst du näher heran.' : ''}` };
  }
  // «Durchschnittsgeschwindigkeit bei 100 m in 10 s» ist Weg durch Zeit, kein Mittelwert der beiden Zahlen
  if (kind === 'Mittelwert' && /\d\s*(?:km|m|metern?|kilometern?)(?![a-z/])/.test(f) && /\d\s*(?:h|std|stunden?|min|minuten?|s|sek|sekunden?)\b/.test(f)) return null;
  if (!kind || list.length < 2 || (kind === 'Mittelwert' && !/mittelwert|durchschnitt|notenschnitt/.test(f) && list.some(n => n < 1 || n > 6))) return null;
  const sum = +list.reduce((a, b) => a + b, 0).toPrecision(12), avg = sum / list.length, sorted = [...list].sort((a, b) => a - b), n = list.length, med = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
  if (kind === 'Median') return { title: `Median = ${show(med)}`, text: `Sortiert: ${sorted.map(show).join(', ')}. ${n % 2 ? 'Der mittlere Wert ist der Median.' : `Bei ${n} Werten: Durchschnitt der beiden mittleren, also ${show(sorted[n / 2 - 1])} und ${show(sorted[n / 2])}.`}`, note: `Zum Vergleich der Mittelwert: ${show(avg)}` };
  if (kind === 'Mittelwert') return { title: `Mittelwert ${sign6(avg)} ${show(avg)}`, text: `Summe durch Anzahl: ${show(sum)} : ${n} ${sign6(avg)} ${show(avg)}.`, note: `Zum Vergleich der Median: ${show(med)}` };
  const v = list.reduce((a, x) => a + (x - avg) ** 2, 0) / n, sd = Math.sqrt(v);
  return { title: `Standardabweichung ${sign6(sd)} ${show(sd)}`, text: `Mittelwert ${show(avg)}. Durchschnitt der quadrierten Abweichungen (Varianz): ${show(v)}. Daraus die Wurzel: ${show(sd)}.`, note: `Bei einer Stichprobe teilt man durch n − 1 statt durch n, dann sind es ${show(Math.sqrt(v * n / (n - 1)))}.` };
}
function counting(q) {
  const f = q.toLowerCase().replace(LEAD, ''); let m = /^(\d{1,3})\s*!$|^(\d{1,3}) fakultät$|^fakultät (?:von )?(\d{1,3})$/.exec(f);
  const fac = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
  if (m) { const n = +(m[1] || m[2] || m[3]); return n > 170 ? null : { title: `${n}! = ${show(fac(n))}`, text: n ? `${n < 11 ? Array.from({ length: n }, (_, i) => n - i).join(' · ') : `${n} · ${n - 1} · … · 1`} = ${show(fac(n))}` : 'Es ist festgelegt, dass 0! = 1 ist.', note: `So viele Reihenfolgen gibt es für ${n} verschiedene Dinge.` }; }
  m = /^(\d{1,3}) (?:über|ueber|tief|choose) (\d{1,3})$/.exec(f) || (m = /^(\d{1,2}) aus (\d{1,3})$/.exec(f)) && [0, m[2], m[1]]; if (!m || +m[2] > +m[1] || +m[1] > 170) return null;
  const n = +m[1], k = +m[2], r = Math.round(fac(n) / fac(k) / fac(n - k));
  return { title: `${n} über ${k} = ${show(r)}`, text: `n! / (k! · (n − k)!) = ${n}! / (${k}! · ${n - k}!) = ${show(r)}`, note: `So viele Möglichkeiten gibt es, ${k} aus ${n} auszuwählen, ohne Reihenfolge. Lotto geht genauso.` };
}
function solve(q) {
  q = q.replace(/−/g, '-');
  const raw = q.trim().replace(/[?.]+$/, '');
  if (/\d/.test(raw)) { const r = stats(raw) || counting(raw); if (r) return r; }
  q = q.trim().replace(/(\d)[’' ](?=\d{3}(?!\d))/g, '$1').replace(/(^|[^\d.,])([1-9]\d{0,2}(?:\.\d{3}){2,})(?![\d.])/g, (_, a, x) => a + x.replace(/\./g, '')).replace(/=[^=]*,[^=]*=/, x => x.replace(',', ';')).replace(/(\d),(?=\d)/g, /(ggt|kgv|teiler|vielfaches)/i.test(q) ? '$1, ' : '$1.').replace(/[?!.]+$/, '').trim()
    .replace(/^wie ?viele?\s+(\S+)\s+(?:hat|haben|sind|ist|gibt)\s+(\d\S*|eine?)\s+(\S+)$/i, (_, b, n, a) => `${/^ein/i.test(n) ? 1 : n} ${a} in ${b}`);
  // «Löse nach x auf: 3x + 5 = 20»
  if (q.includes('=')) q = q.replace(/\b(?:und\s+)?nach\s+([a-z])(?![a-zäöü])\s*(?:auf(?:lösen|loesen|gelöst)?|umstellen|um)?\s*:?/i, ' ').replace(/\s+(?:auflösen|lösen|umstellen)\s*$/i, '').trim();
  if (/x/i.test(q)) { const r = calculus(q); if (r) return r; }
  return /\d/.test(q) ? science(q) || (/=.*=/.test(q) && system(q)) || absolute(q) || percent(q) || convert(plainNumber(q)) || (q.includes('=') && equation(q)) || whole(q) || func(q) || term(q) : /\bln\b/i.test(q) ? func(q) : null;
}
window.Rechner = { solve, show, sup };
}
