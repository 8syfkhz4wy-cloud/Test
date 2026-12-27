// Rechner des Lernbots: Einheiten, Prozente, Gleichungen und Terme, immer mit Rechenweg.
// Rechner.solve(Frage) gibt { title, text, note } oder null zurück.
{
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const sup = n => String(n).replace(/-/g, '⁻').replace(/\d/g, d => SUP[d]);
// Höchstens sechs gültige Ziffern, grosse Zahlen in Dreiergruppen, sehr grosse und kleine als Zehnerpotenz
function show(x) {
  if (!x) return '0';
  const a = Math.abs(x);
  if (a >= 1e9 || a < 1e-4) { const [m, e] = x.toExponential(4).split('e'); return `${String(+m).replace('-', '−')} · 10${sup(+e)}`; }
  const [i, d] = String(+x.toPrecision(a >= 1e6 ? 9 : 6)).split('.');
  return i.replace(/\B(?=(\d{3})+$)/g, i.replace('-', '').length > 4 ? '\u00a0' : '').replace('-', '−') + (d ? '.' + d : '');
}
const sign6 = x => near(x, +x.toPrecision(6)) ? '=' : '≈'; // gerundet oder genau
const near = (a, b) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));

// [Grösse, Faktor zur Grundeinheit, weitere Schreibweisen]
const UNITS = {
  nm: ['l', 1e-9, 'nanometer'], 'µm': ['l', 1e-6, 'um mikrometer'], mm: ['l', 1e-3, 'millimeter'], cm: ['l', .01, 'zentimeter'], dm: ['l', .1, 'dezimeter'], m: ['l', 1, 'meter metern'], km: ['l', 1000, 'kilometer kilometern'],
  'mm²': ['a', 1e-6, 'mm2 quadratmillimeter'], 'cm²': ['a', 1e-4, 'cm2 quadratzentimeter'], 'dm²': ['a', .01, 'dm2 quadratdezimeter'], 'm²': ['a', 1, 'm2 quadratmeter'], a: ['a', 100, 'are aren'], ha: ['a', 1e4, 'hektar hektare hektaren'], 'km²': ['a', 1e6, 'km2 quadratkilometer'],
  'mm³': ['v', 1e-9, 'mm3 kubikmillimeter'], ml: ['v', 1e-6, 'milliliter'], 'cm³': ['v', 1e-6, 'cm3 kubikzentimeter'], cl: ['v', 1e-5, 'zentiliter'], dl: ['v', 1e-4, 'deziliter'], l: ['v', 1e-3, 'liter litern'], 'dm³': ['v', 1e-3, 'dm3 kubikdezimeter'], 'm³': ['v', 1, 'm3 kubikmeter'],
  'µg': ['m', 1e-9, 'ug mikrogramm'], mg: ['m', 1e-6, 'milligramm'], g: ['m', 1e-3, 'gramm'], kg: ['m', 1, 'kilogramm kilo'], t: ['m', 1000, 'tonne tonnen'],
  ms: ['t', 1e-3, 'millisekunden'], s: ['t', 1, 'sek sekunde sekunden'], min: ['t', 60, 'minute minuten'], h: ['t', 3600, 'std stunde stunden'], Tag: ['t', 86400, 'd tage tagen'], Jahr: ['t', 31557600, 'jahre jahren'],
  'm/s': ['s', 1, 'meter/sekunde'], 'km/h': ['s', 1 / 3.6, 'kmh stundenkilometer'],
  J: ['e', 1, 'joule'], kJ: ['e', 1000, 'kilojoule'], MJ: ['e', 1e6, 'megajoule'], Wh: ['e', 3600, 'wattstunden'], kWh: ['e', 3.6e6, 'kilowattstunde kilowattstunden'], cal: ['e', 4.184, 'kalorien'], kcal: ['e', 4184, 'kilokalorien'], eV: ['e', 1.602177e-19, 'elektronenvolt'],
  W: ['p', 1, 'watt'], kW: ['p', 1000, 'kilowatt'], MW: ['p', 1e6, 'megawatt'], PS: ['p', 735.49875, ''],
  Pa: ['d', 1, 'pascal'], hPa: ['d', 100, 'hektopascal mbar millibar'], kPa: ['d', 1000, 'kilopascal'], bar: ['d', 1e5, ''], atm: ['d', 101325, ''],
  N: ['f', 1, 'newton'], kN: ['f', 1000, 'kilonewton'],
  '°': ['w', Math.PI / 180, 'grad deg'], rad: ['w', 1, 'bogenmass radiant'],
  '°C': ['T', 1, 'c grad°c gradcelsius celsius'], K: ['T', 1, 'kelvin gradkelvin'], '°F': ['T', 1, 'f fahrenheit gradfahrenheit']
};
const NAME = {}; for (const u in UNITS) { NAME[u] = NAME[u.toLowerCase()] ||= u; for (const n of UNITS[u][2].split(' ')) if (n) NAME[n] = u; }
const unit = x => { x = x.replace(/\s+/g, '').replace(/\^/g, '').replace(/μ/g, 'µ').replace(/pro/, '/'); return UNITS[x] ? x : NAME[x.toLowerCase()]; };
const with1 = (x, u) => `${show(x)} ${u}${x !== 1 && /^(Tag|Jahr)$/.test(u) ? 'e' : ''}`;
const KELVIN = { '°C': [x => x + 273.15, x => x - 273.15, 'Celsius + 273.15 = Kelvin'], K: [x => x, x => x, ''], '°F': [x => (x - 32) / 1.8 + 273.15, x => (x - 273.15) * 1.8 + 32, 'Fahrenheit = Celsius · 1.8 + 32'] };
function convert(q) {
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
  return { title: `${with1(x, a)} ${sign6(y)} ${with1(y, b)}`, text: `Rechenweg: ${show(x)} ${div ? ':' : '·'} ${show(div ? 1 / f : f)} ${sign6(y)} ${show(y)}`, note: div ? `1 ${b} = ${with1(1 / f, a)}` : `1 ${a} ${sign6(f)} ${with1(f, b)}` };
}
function percent(q) {
  let m = /(\d+(?:\.\d+)?)\s*(?:%|prozent)\s+(?:von|aus)\s+(\d+(?:\.\d+)?)\s*(chf|franken|fr\.?|g|kg|m|l)?\s*$/i.exec(q);
  if (m) { const p = +m[1], g = +m[2], u = m[3] ? ' ' + m[3] : ''; return { title: `${show(p)} % von ${show(g)}${u} = ${show(p * g / 100)}${u}`, text: `Rechenweg: ${show(g)} · ${show(p / 100)} = ${show(p * g / 100)}`, note: 'Prozent ist ein Malfaktor: durch 100 teilen, dann mal rechnen.' }; }
  m = /(?:wie ?viel|wieviele?)\s*(?:%|prozent)\s+(?:sind|ist|macht|machen)\s+(\d+(?:\.\d+)?)\s+(?:von|aus)\s+(\d+(?:\.\d+)?)\s*$/i.exec(q);
  if (m && +m[2]) { const w = +m[1], g = +m[2]; return { title: `${show(w)} von ${show(g)} ${near(w / g * 1e4, +(w / g).toPrecision(6) * 1e4) ? 'sind' : 'sind rund'} ${show(w / g * 100)} %`, text: `Rechenweg: ${show(w)} : ${show(g)} ${sign6(w / g)} ${show(w / g)}, mal 100 = ${show(w / g * 100)} %`, note: 'Prozentsatz = Teil : Ganzes · 100' }; }
  return null;
}
// Einleitende Wörter weglassen und Rechenwörter in Zeichen übersetzen. Bleibt danach Text übrig, rechnet er nicht.
const LEAD = /^(?:(?:bitte|löse?|loese?|löst|loest|berechne|rechne|vereinfache|was|ist|gibt|ergibt|wie|viele?|wieviel|sind|macht|die|der|das|den|diese|gleichung|quadratische|lineare|aufgabe|mir|man|kannst|du)(?![a-zäöü])[\s:]*)+/;
const clean = q => q.toLowerCase().replace(LEAD, '').replace(/\s+aus$/, '').replace(/(?:quadrat)?wurzel (?:aus|von)|wurzel/g, '√').replace(/geteilt durch|dividiert durch/g, '/').replace(/\bmal\b/g, '*').replace(/\bplus\b/g, '+').replace(/\bminus\b/g, '-').replace(/\bhoch\b/g, '^').replace(/²/g, '^2').replace(/³/g, '^3').replace(/[·×]/g, '*').replace(/[÷:]/g, '/').replace(/[−–]/g, '-').replace(/(\d)\s*x\s*(?=\d)/g, '$1*').replace(/\s+/g, '');
// Eine Seite der Gleichung als Polynom [c, b, a] lesen, mit Klammern
function side(s, v) {
  let i = 0; const eat = c => s[i] === c && ++i;
  const add = (p, q, k = 1) => Array.from({ length: Math.max(p.length, q.length) }, (_, n) => (p[n] || 0) + k * (q[n] || 0));
  const mul = (p, q) => { const r = Array(p.length + q.length - 1).fill(0); p.forEach((a, n) => q.forEach((b, m) => { r[n + m] += a * b; })); return r; };
  const atom = () => { if (eat('(')) { const x = sum(); if (!eat(')')) throw 0; return x; } if (eat(v)) return [0, 1]; const m = /^\d+(\.\d+)?/.exec(s.slice(i)); if (!m) throw 0; i += m[0].length; return [+m[0]]; };
  const pow = () => { const x = atom(); if (!eat('^')) return x; const m = /^[1-4]/.exec(s.slice(i)); if (!m) throw 0; i++; let r = [1]; for (let n = 0; n < +m[0]; n++) r = mul(r, x); return r; };
  const sign = () => eat('-') ? mul([-1], sign()) : pow();
  const prod = () => { let x = sign(); for (;;) { if (eat('*')) x = mul(x, sign()); else if (eat('/')) { const y = sign(); if (y.slice(1).some(Boolean) || !y[0]) throw 0; x = x.map(n => n / y[0]); } else if (s[i] === '(' || s[i] === v) x = mul(x, pow()); else return x; } };
  const sum = () => { eat('+'); let x = prod(); for (;;) if (eat('+')) x = add(x, prod()); else if (eat('-')) x = add(x, prod(), -1); else return x; };
  const r = sum(); if (i < s.length || r.slice(3).some(n => !near(n, 0))) throw 0;
  return [r[0] || 0, r[1] || 0, r[2] || 0];
}
const poly = (a, b, c, v) => [[a, v + '²'], [b, v], [c, '']].filter(([n]) => n).map(([n, t], i) => `${n < 0 ? (i ? ' − ' : '−') : i ? ' + ' : ''}${Math.abs(n) === 1 && t ? '' : show(Math.abs(n))}${t}`).join('') || '0';
const par = n => n < 0 ? `(${show(n)})` : show(n);
function equation(q) {
  const m = /^([^=]+)=([^=]+)$/.exec(clean(q)); if (!m) return null;
  const v = (/[xyz]/.exec(m[0]) || [])[0]; if (!v) return null;
  let l, r; try { l = side(m[1], v); r = side(m[2], v); } catch { return null; }
  const [c, b, a] = l.map((x, i) => +(x - r[i]).toPrecision(12));
  if (!a) {
    const sum = `Vereinfacht: ${poly(l[2], l[1], l[0], v)} = ${poly(r[2], r[1], r[0], v)}. `;
    if (!b) return { title: near(c, 0) ? 'Jede Zahl ist eine Lösung' : 'Keine Lösung', text: `${sum}${v} fällt weg, übrig bleibt ${show(c)} = 0. Das ist ${near(c, 0) ? 'immer' : 'nie'} wahr.`, note: '' };
    return { title: `${v} ${sign6(-c / b)} ${show(-c / b)}`, text: `${/\(/.test(m[0]) ? sum : ''}Alle ${v} nach links, alle Zahlen nach rechts: ${poly(0, b, 0, v)} = ${show(-c)}.${b === 1 ? '' : ` Dann durch ${par(b)} teilen.`}`, note: 'Mach die Probe: Setz deine Lösung in die ursprüngliche Gleichung ein.' };
  }
  const D = +(b * b - 4 * a * c).toPrecision(12), start = `Alles auf eine Seite: ${poly(a, b, c, v)} = 0. Diskriminante: D = b² − 4ac = ${par(b)}² − 4 · ${par(a)} · ${par(c)} = ${show(D)}.`;
  if (D < 0) return { title: 'Keine reelle Lösung', text: start, note: 'D ist negativ, darum gibt es keine reelle Wurzel. Die Parabel trifft die x-Achse nicht.' };
  const [x1, x2] = [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)].sort((x, y) => x - y).map(x => x || 0);
  const whole = a === 1 && Number.isInteger(x1) && Number.isInteger(x2), f = x => x ? `(${v} ${x > 0 ? '−' : '+'} ${show(Math.abs(x))})` : v;
  return { title: D ? `${v}₁ ${sign6(x1)} ${show(x1)} und ${v}₂ ${sign6(x2)} ${show(x2)}` : `${v} = ${show(x1)}`, text: `${start} Dann ${v} = (−b ± √D) / 2a = (${show(-b || 0)} ± ${show(Math.sqrt(D))}) / ${show(2 * a)}.`, note: whole && D ? `Als Produkt: ${f(x1)}${f(x2)} = 0` : D ? 'D ist positiv: zwei Lösungen. Mach die Probe mit beiden.' : 'D = 0: genau eine Lösung.' };
}
// Terme aus Zahlen, + − · : ^ √ und Klammern
function term(q) {
  const s = clean(q).replace(/=$/, '');
  if (!/^[-+*/^√().\d]+$/.test(s) || !/\d[-+*/^]+[(√\d-]|√|\)[-+*/^]/.test(s) || /^\d+\.\d+\.|^\d+\/\d+\/\d+$/.test(s)) return null;
  let i = 0; const eat = c => s[i] === c && ++i;
  const atom = () => { if (eat('(')) { const v = sum(); if (!eat(')')) throw 0; return v; } if (eat('√')) return Math.sqrt(atom()); const m = /^\d+(\.\d+)?/.exec(s.slice(i)); if (!m) throw 0; i += m[0].length; return +m[0]; };
  const pow = () => { const v = atom(); return eat('^') ? v ** sign() : v; };
  const sign = () => eat('-') ? -sign() : pow();
  const prod = () => { let v = sign(); for (;;) if (eat('*')) v *= sign(); else if (eat('/')) v /= sign(); else return v; };
  const sum = () => { let v = prod(); for (;;) if (eat('+')) v += prod(); else if (eat('-')) v -= prod(); else return v; };
  try {
    const v = sum(); if (i < s.length) return null;
    const pretty = s.replace(/\^\(?(-?\d+)\)?(?![.\d])/g, (_, n) => sup(n)).replace(/\*/g, ' · ').replace(/\//g, ' : ').replace(/([\d)⁰¹²³⁴⁵⁶⁷⁸⁹])([-+])/g, '$1 $2 ').replace(/-/g, '−');
    if (!Number.isFinite(v)) return { title: 'Das geht nicht', text: `${pretty} hat kein Ergebnis. Durch null teilen und Wurzeln aus negativen Zahlen sind nicht erlaubt.`, note: '' };
    const round = +v.toPrecision(12), out = show(round);
    if (pretty === out) return null;
    return { title: `${pretty} ${sign6(round)} ${out}`, text: 'Reihenfolge: Klammern, dann Potenzen und Wurzeln, dann mal und durch, zuletzt plus und minus.', note: '' };
  } catch { return null; }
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
  const m = /^(sin|cos|tan|log|lg|ln)\s*\(?\s*(-?\d+(?:\.\d+)?)\s*(°|grad)?\s*\)?$/.exec(q.toLowerCase().replace(LEAD, '')); if (!m) return null;
  const x = +m[2], f = m[1], trig = /^[sct]/.test(f);
  if (!trig) return m[3] ? null : x <= 0 ? { title: 'Das geht nicht', text: 'Logarithmen gibt es nur von positiven Zahlen.', note: '' } : (y => ({ title: `${f}(${show(x)}) ${sign6(y)} ${show(y)}`, text: f === 'ln' ? 'ln fragt: e hoch wie viel ergibt diese Zahl?' : `${f} hat hier die Basis 10: 10 hoch wie viel ergibt diese Zahl?`, note: '' }))(+(f === 'ln' ? Math.log(x) : Math.log10(x)).toPrecision(12));
  if (f === 'tan' && near(Math.abs(x % 180), 90)) return { title: `tan(${show(x)}°) ist nicht definiert`, text: 'Dort ist cos null, und durch null kann man nicht teilen.', note: '' };
  const y = +Math[f](x * Math.PI / 180).toFixed(12) || 0;
  return { title: `${f}(${show(x)}°) ${sign6(y)} ${show(y)}`, text: 'Gerechnet in Grad.', note: 'Stell den Taschenrechner auf DEG. Für Bogenmass brauchst du RAD.' };
}
function solve(q) {
  q = q.trim().replace(/(\d)[’' ](?=\d{3}(?!\d))/g, '$1').replace(/(\d),(?=\d)/g, '$1.').replace(/[?!.]+$/, '').trim()
    .replace(/^wie ?viele?\s+(\S+)\s+(?:hat|haben|sind|ist|gibt)\s+(\d\S*|eine?)\s+(\S+)$/i, (_, b, n, a) => `${/^ein/i.test(n) ? 1 : n} ${a} in ${b}`);
  return /\d/.test(q) ? percent(q) || convert(q) || (q.includes('=') && equation(q)) || whole(q) || func(q) || term(q) : null;
}
window.Rechner = { solve };
}
