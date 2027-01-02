// Algebra des Lernbots: Brüche, Terme, Faktorisieren, Geraden, Ungleichungen, Prozentaufgaben und Dreisatz.
// Rechnet exakt mit Brüchen und zeigt den Rechenweg. Algebra.solve(Frage) gibt { title, text, note, k } oder null zurück.
{
const { show, sup } = Rechner;
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
// Bruch als [Zähler, Nenner]: immer gekürzt, Nenner positiv. Wird eine Zahl zu gross, bricht die Rechnung ab.
const R = (n, d = 1) => { if (!d || !Number.isSafeInteger(n) || !Number.isSafeInteger(d)) throw 0; const g = gcd(n, d) || 1, s = d < 0 ? -1 : 1; return [s * n / g || 0, s * d / g]; };
const plus = (a, b) => R(a[0] * b[1] + b[0] * a[1], a[1] * b[1]), neg = a => R(-a[0], a[1]), minus = (a, b) => plus(a, neg(b));
const times = (a, b) => R(a[0] * b[0], a[1] * b[1]), over = (a, b) => R(a[0] * b[1], a[1] * b[0]);
const val = a => a[0] / a[1], int = n => (n < 0 ? '−' : '') + show(Math.abs(n)), str = a => a[1] === 1 ? int(a[0]) : `${int(a[0])}/${show(a[1])}`, wrap = a => a[0] < 0 ? `(${str(a)})` : str(a);
const read = s => { const [a, b] = s.split('/'), f = x => { const d = (x.split('.')[1] || '').length; return R(Math.round(x * 10 ** d), 10 ** d); }; return b ? over(f(a), f(b)) : f(a); };
const about = x => `${Math.abs(x - +x.toPrecision(6)) < 1e-12 * Math.max(1, Math.abs(x)) ? '=' : '≈'} ${show(+x.toPrecision(6))}`;
const decimal = a => { let d = a[1]; for (const p of [2, 5]) while (d % p === 0) d /= p; return d === 1 && a[1] <= 1e4; }; // endliche Dezimalzahl?
let asFraction = false; // steht in der Frage ein Bruch, bleibt auch die Antwort ein Bruch
const nice = a => a[1] === 1 ? str(a) : decimal(a) && !asFraction ? show(val(a)) : str(a);

// ---- Terme: Map von Buchstaben («xxy» = x²y) zu Koeffizient ----
const P = (k, c) => new Map(c[0] ? [[k, c]] : []);
const sum = (p, q, k = [1, 1]) => { const r = new Map(p); for (const [m, c] of q) { const x = plus(r.get(m) || [0, 1], times(c, k)); x[0] ? r.set(m, x) : r.delete(m); } return r; };
const prod = (p, q) => { let r = new Map(); for (const [a, c] of p) for (const [b, d] of q) r = sum(r, P([...a + b].sort().join(''), times(c, d))); if (r.size > 40) throw 0; return r; };
const constant = p => { if (!p.size) return [0, 1]; if (p.size > 1 || !p.has('')) throw 0; return p.get(''); };
function parse(s) {
  let i = 0; const eat = c => s[i] === c && ++i;
  const atom = () => {
    if (eat('(')) { const x = add(); if (!eat(')')) throw 0; return x; }
    let m = /^(\d+)_(\d+)\/(\d+)/.exec(s.slice(i)); if (m) { i += m[0].length; return P('', plus(R(+m[1]), R(+m[2], +m[3]))); } // gemischte Zahl
    m = /^\d+\/\d+(?![\d^.])/.exec(s.slice(i)) || /^\d+(\.\d+)?/.exec(s.slice(i)); if (m) { i += m[0].length; return P('', read(m[0])); }
    if (/[a-z]/.test(s[i] || '')) return P(s[i++], [1, 1]); throw 0;
  };
  const pow = () => { const x = atom(); if (!eat('^')) return x; const m = /^\d/.exec(s.slice(i)); if (!m || /^\d\d/.test(s.slice(i))) throw 0; i++; let r = P('', [1, 1]); for (let n = 0; n < +m[0]; n++) r = prod(r, x); return r; };
  const sign = () => eat('-') ? prod(P('', [-1, 1]), sign()) : pow();
  const mul = () => { let x = sign(); for (;;) if (eat('*')) x = prod(x, sign()); else if (eat('/') || eat(':')) { const c = constant(sign()); x = prod(x, P('', over([1, 1], c))); } else if (/[a-z(]/.test(s[i] || '')) x = prod(x, pow()); else return x; };
  const add = () => { eat('+'); let x = mul(); for (;;) if (eat('+')) x = sum(x, mul()); else if (eat('-')) x = sum(x, mul(), [-1, 1]); else return x; };
  const r = add(); if (i < s.length) throw 0; return r;
}
const mono = m => [...new Set(m)].map(v => { const n = m.split(v).length - 1; return v + (n > 1 ? sup(n) : ''); }).join('');
const order = p => [...p].sort(([a], [b]) => b.length - a.length || (a < b ? -1 : 1));
const write = p => order(p).map(([m, c], i) => { const a = [Math.abs(c[0]), c[1]], one = m && a[0] === 1 && a[1] === 1; return `${c[0] < 0 ? (i ? ' − ' : '−') : i ? ' + ' : ''}${one ? '' : nice(a)}${m && !one && nice(a).includes('/') ? ' · ' : ''}${mono(m)}`; }).join('') || '0';
const pretty = s => s.replace(/(\d)_(\d)/g, '$1 $2').replace(/\^(\d)/g, (_, n) => sup(n)).replace(/\*/g, ' · ').replace(/:/g, ' : ').replace(/([\da-z)⁰¹²³⁴⁵⁶⁷⁸⁹])([-+])/g, '$1 $2 ').replace(/-/g, '−');
const letters = s => [...new Set(s.replace(/[^a-z]/g, ''))];
// √n = s·√r
const root = n => { let s = 1; for (let k = 2; k * k <= n; k++) while (n % (k * k) === 0) { n /= k * k; s *= k; } return [s, n]; };

// ---- Frage vorbereiten ----
const FR = { '½': '1/2', '⅓': '1/3', '⅔': '2/3', '¼': '1/4', '¾': '3/4', '⅕': '1/5', '⅖': '2/5', '⅗': '3/5', '⅘': '4/5', '⅙': '1/6', '⅚': '5/6', '⅛': '1/8', '⅜': '3/8', '⅝': '5/8', '⅞': '7/8' };
const tidy = q => q.trim().replace(/[½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞]/g, (c, i, s) => (/\d/.test(s[i - 1] || '') ? ' ' : '') + FR[c]).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, x => '^' + [...x].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join(''))
  .replace(/[−–]/g, '-').replace(/[·×]/g, '*').replace(/÷/g, ':').replace(/≤|=</g, '<=').replace(/≥|=>/g, '>=').replace(/(\d)[’'](?=\d{3}(?!\d))/g, '$1').replace(/[?!.\s]+$/, '');
const LEAD = /^(?:(?:bitte|berechne|rechne|vereinfache|kürze|was|ist|gibt|ergibt|wie|viel|viele|macht|sind|der|den|das|die|term|bruch|mir|wert|von|ausdruck|aus(?=:|\s*[-+(\d]))(?![a-zäöü])[\s:]*)+/;
const compact = s => s.replace(/(\d+)\s+(\d{1,3})\/(\d{1,3})(?!\d)/g, '$1_$2/$3').replace(/\bmal\b/g, '*').replace(/\bplus\b/g, '+').replace(/\bminus\b/g, '-').replace(/\b(?:geteilt|dividiert) durch\b|\bdurch\b|\s+\/\s+/g, ':').replace(/\s+/g, '');

// ---- Brüche ----
const mixed = a => { const n = Math.abs(a[0]), w = Math.floor(n / a[1]); return a[1] > 1 && w ? `${a[0] < 0 ? '−' : ''}${show(w)} ${n % a[1]}/${a[1]}` : ''; };
const notes = a => a[1] === 1 ? '' : [mixed(a) && `Als gemischte Zahl: ${mixed(a)}.`, `Als Dezimalzahl: ${about(val(a)).replace('= ', '')}.`].filter(Boolean).join(' ');
const reduce = (n, d) => { const g = gcd(n, d); return g > 1 ? ` Kürzen mit ${show(g)}: ${str(R(n, d))}.` : ''; };
// Runden, Quersumme, Winkelsumme, Anordnungen
const COUNT = { ein: 1, eine: 1, zwei: 2, drei: 3, vier: 4, 'fünf': 5, sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10, elf: 11, 'zwölf': 12 }, PLACE = { tausender: -3, hunderter: -2, zehner: -1, einer: 0, ganze: 0, ganzzahl: 0, zehntel: 1, hundertstel: 2, tausendstel: 3 }, W1 = Object.keys(COUNT).join('|');
function basics(q) {
  const s = q.toLowerCase().replace(/(\d),(?=\d)/g, '$1.').replace(/(\d)[’' ](?=\d{3}(?!\d))/g, '$1').replace(/[?!. ]+$/, ''), num = x => COUNT[x] ?? +x; let m;
  if (/rund/.test(s) && (m = /(-?\d+(?:\.\d+)?)(?:\s*(?:%|franken|chf|cm|km|kg|m|g))?\s*(?:auf|zu)\s*(.+)$/.exec(s))) {
    const x = m[1], sig = new RegExp(`(\\d+|${W1})\\s*(?:signifikante|gültige|wesentliche)`).exec(m[2]), st = new RegExp(`(\\d+|${W1})\\s*(?:stellen?|dezimal|nachkomma|kommastellen|ziffern)`).exec(m[2]), pl = Object.keys(PLACE).find(k => new RegExp(`\\b${k}n?\\b`).test(m[2]));
    if (sig && num(sig[1]) > 0 && num(sig[1]) < 13) return { title: `${x} ≈ ${num(sig[1]) > 6 && !/e/.test(String(+(+x).toPrecision(num(sig[1])))) ? String(+(+x).toPrecision(num(sig[1]))).replace('-', '−') : show(+(+x).toPrecision(num(sig[1])))}`, text: `${num(sig[1])} signifikante Ziffern: ab der ersten Ziffer zählen, die nicht null ist.`, note: 'Ab 5 wird aufgerundet.', k: 'Messfehler' };
    const n = pl !== undefined ? PLACE[pl] : st ? num(st[1]) : null; if (n === null || n > 9) return null;
    const neg = x[0] === '-', r = +(Math.round(+(x.replace('-', '') + 'e' + n)) + 'e' + -n), digits = x.replace('-', '').split('.'), next = n >= 0 ? (digits[1] || '')[n] || '0' : digits[0][digits[0].length + n] || '0', out = (neg && r ? '−' : '') + (n > 0 ? r.toFixed(n) : show(r)); if (!Number.isFinite(r)) return null;
    return { title: `${x.replace('-', '−')} ≈ ${out}`, text: `Die nächste Ziffer ist ${next}, also ${+next >= 5 ? 'aufrunden' : 'abrunden'}.`, note: '0 bis 4 abrunden, 5 bis 9 aufrunden.', k: 'Messfehler' };
  }
  if ((m = /quersumme\D*(\d{1,18})$/.exec(s))) { const d = [...m[1]].map(Number), z = d.reduce((a, b) => a + b, 0); return { title: `Quersumme von ${m[1]} = ${z}`, text: `${d.join(' + ')} = ${z}.`, note: z % 9 === 0 ? 'Durch 9 teilbar, also ist es auch die Zahl selbst.' : z % 3 === 0 ? 'Durch 3 teilbar, also ist es auch die Zahl selbst, aber nicht durch 9.' : 'Nicht durch 3 teilbar, also ist es die Zahl selbst auch nicht.', k: 'Teilbarkeitsregeln' }; }
  if (/winkel/.test(s) && (m = new RegExp(`(\\d+|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf)-?ecke?s?\\b`).exec(s)) && num(m[1]) > 2 && num(m[1]) < 1000 && (/summe/.test(s) || /regelmässig|innenwinkel/.test(s)) && !/recht/.test(s)) { const n = num(m[1]), z = (n - 2) * 180; return { title: `Winkelsumme im ${n}-Eck: ${show(z)}°`, text: `(n − 2) · 180° = ${n - 2} · 180° = ${show(z)}°. Von einer Ecke aus lässt sich das Vieleck in ${n - 2} ${n === 3 ? 'Dreieck' : 'Dreiecke'} zerlegen.`.replace('in 1 Dreieck ', 'in 1 Dreieck '), note: `Sind alle Winkel gleich, misst jeder ${about(z / n).replace('= ', '')}°.`, k: 'Winkel' }; }
  if (/möglichkeit|auf wie viele arten|wie oft|wie viele reihenfolgen/.test(s) && (m = new RegExp(`(?:^|\\s)(\\d+|${W1})\\s+(?:verschiedene\\s+)?[a-zäöü]+\\s.*(?:anordn|anzuordn|reihe|nebeneinander|aufstell|aufzustell|sortier|hinstell|reihenfolge)`).exec(s)) && num(m[1]) > 0 && num(m[1]) < 19 && !/ von | aus /.test(s)) { const n = num(m[1]), l = Array.from({ length: n }, (_, i) => n - i), z = l.reduce((a, b) => a * b, 1); return { title: `${n}! = ${show(z)} Möglichkeiten`, text: `Für den ersten Platz gibt es ${n}, für den nächsten je eine weniger: ${n > 8 ? l.slice(0, 4).join(' · ') + ' · … · 1' : l.join(' · ')} = ${show(z)}.`, note: 'Gilt, wenn alle verschieden sind und die Reihenfolge zählt.', k: 'Kombinatorik' }; }
  if (/wahrscheinlich/.test(s) && (m = /(zwei|drei|vier|[2-6])\s+(einser?n?|zweier|dreier|vierer|fünfer|sechser|sechsen)\b/.exec(s)) && !/mindest|genau|höchst|\bbei \d|\d+ ?mal|\d würf/.test(s)) { const n = num(m[1]), d = 6 ** n; return { title: `P = 1/${show(d)} ${about(100 / d)} %`, text: `Jeder Wurf trifft mit 1/6, die Würfe sind unabhängig: ${Array(n).fill('1/6').join(' · ')} = 1/${show(d)}.`, note: `Gilt für ${m[1]} Würfel oder ${m[1]} Würfe.`, k: 'Wahrscheinlichkeit' }; }
  // 3/8 von 240
  if ((m = /(\d+)\s*\/\s*(\d+)\s*(?:von|aus|der|des)\s*(?:den\s*)?(\d+(?:\.\d+)?)\s*(franken|chf|kg|km|cm|ml|dl|g|m|l|h|min|schülern?|personen)?$/.exec(s)) && +m[2] && !/\d\s+$/.test(s.slice(0, m.index))) { const r = m[1] * m[3] / m[2], u = m[4] ? ' ' + m[4].replace('chf', 'CHF').replace('franken', 'Franken') : ''; return { title: `${m[1]}/${m[2]} von ${show(+m[3])}${u} ${about(r)}${u}`, text: `Durch den Nenner teilen, mal den Zähler: ${show(+m[3])} : ${m[2]} ${about(m[3] / m[2])}, mal ${m[1]} ${about(r)}.`, note: '«Von» heisst bei Brüchen: malnehmen.', k: 'Bruch' }; }
  return null;
}
function fractions(q) {
  const s = q.toLowerCase(), fr = /(\d+)\s*\/\s*(\d+)/.exec(s), a = fr && +fr[2] ? [+fr[1], +fr[2]] : null; let m;
  if (/(?:^|[\s(])-\s*\d[\d.,]*\s*(?:\/\s*\d+(?:\s*\/\s*\d+)?)?\s*(?:%|prozent)?\s*(?:als|in)\s/.test(s)) return null; // negative Zahlen würden ihr Vorzeichen verlieren
  if (a && /k(ü|ue)rz/.test(s) && !/[-+*:]/.test(s.replace(fr[0], ''))) { const g = gcd(...a), r = R(...a); return { title: g === 1 ? `${a.join('/')} ist schon gekürzt` : `${a.join('/')} = ${str(r)}`, text: g === 1 ? `${a[0]} und ${a[1]} haben keinen gemeinsamen Teiler ausser 1.` : `Grösster gemeinsamer Teiler von ${a[0]} und ${a[1]} ist ${g}. Zähler und Nenner durch ${g} teilen.`, note: g === 1 ? '' : notes(r), k: 'Bruch' }; }
  if (a && /erweiter/.test(s) && (m = /(auf|mit)\D*(\d+)\D*$/.exec(s.slice(s.indexOf(fr[0]) + fr[0].length)))) {
    const k = m[1] === 'mit' ? +m[2] : m[2] / a[1]; if (!k || !Number.isSafeInteger(a[0] * k) || !Number.isSafeInteger(a[1] * k)) return null;
    return Number.isInteger(k) ? { title: `${a.join('/')} = ${a[0] * k}/${a[1] * k}`, text: `Zähler und Nenner mal ${k}.`, note: 'Erweitern ändert die Schreibweise, nicht den Wert.', k: 'Bruch' } : { title: 'Das geht nicht mit einer ganzen Zahl', text: `${m[2]} ist kein Vielfaches von ${a[1]}.`, note: '', k: 'Bruch' };
  }
  if ((m = /(?:(\d+)\s+)?(\d+)\s*\/\s*(\d+)\s*(?:als|in)\s*(?:eine?r?n?\s*)?(dezimal|komma|prozent|%|gemischte|bruch|unechten)/.exec(s)) && +m[3]) {
    const r = plus(R(+(m[1] || 0)), R(+m[2], +m[3])), name = `${m[1] ? m[1] + ' ' : ''}${m[2]}/${m[3]}`;
    if (/^(prozent|%)/.test(m[4])) return { title: `${name} ${about(val(r) * 100)} %`, text: `Zähler durch Nenner: ${r[0]} : ${r[1]} ${about(val(r))}. Dann mal 100.`, note: 'Merke: 1/2 = 50 %, 1/4 = 25 %, 1/5 = 20 %, 1/8 = 12.5 %.', k: 'Prozent' };
    if (/^gemischte/.test(m[4])) return mixed(r) ? { title: `${name} = ${mixed(r)}`, text: `${r[0]} : ${r[1]} geht ${Math.floor(r[0] / r[1])}-mal, Rest ${r[0] % r[1]}.`, note: '', k: 'Bruch' } : null;
    if (/^(bruch|unechten)/.test(m[4])) return m[1] ? { title: `${name} = ${str(r)}`, text: `Ganze mal Nenner plus Zähler: ${m[1]} · ${m[3]} + ${m[2]} = ${m[1] * m[3] + +m[2]}.${reduce(m[1] * m[3] + +m[2], +m[3])}`, note: '', k: 'Bruch' } : null;
    return { title: `${name} ${about(val(r))}`, text: `Zähler durch Nenner: ${r[0]} : ${r[1]}.${decimal(r) ? '' : ' Die Dezimalzahl hört nie auf, sie ist periodisch.'}`, note: '', k: 'Dezimalzahl' };
  }
  if ((m = /(\d+(?:[.,]\d+)?)\s*(%|prozent)?\s*(?:als|in)\s*(?:eine?n?\s*)?(?:gekürzten?r?\s*)?bruch/.exec(s)) && (m[2] || /[.,]/.test(m[1]))) {
    const x = m[1].replace(',', '.'), d = 10 ** (x.split('.')[1] || '').length * (m[2] ? 100 : 1), n = Math.round(x * d / (m[2] ? 100 : 1)), r = R(n, d);
    return { title: `${x}${m[2] ? ' %' : ''} = ${str(r)}`, text: `${m[2] ? 'Prozent heisst Hundertstel' : 'Die letzte Stelle gibt den Nenner'}: ${n}/${d}.${reduce(n, d)}`, note: mixed(r) ? `Als gemischte Zahl: ${mixed(r)}.` : '', k: 'Bruch' };
  }
  if ((m = /(\d+(?:[.,]\d+)?)\s*(?:als|in)\s*(?:prozent|%)$/.exec(s)) && !/\/|\bvon\b|\baus\b/.test(s)) { const x = +m[1].replace(',', '.'); return { title: `${show(x)} ${about(x * 100)} %`, text: 'Mal 100 rechnen: Das Komma rückt zwei Stellen nach rechts.', note: '', k: 'Prozent' }; }
  if ((m = /(\d+)\s*\/\s*(\d+)\s*(?:oder|und|mit)\s*(\d+)\s*\/\s*(\d+)/.exec(s)) && /gr(ö|oe)sse?r|kleiner|vergleich/.test(s) && +m[2] && +m[4]) {
    const [n1, d1, n2, d2] = m.slice(1).map(Number), d = d1 * d2 / gcd(d1, d2), x = n1 * d / d1, y = n2 * d / d2; if (![d, x, y].every(Number.isSafeInteger)) return null;
    return { title: `${n1}/${d1} ${x > y ? '>' : x < y ? '<' : '='} ${n2}/${d2}`, text: `Gleicher Nenner ${show(d)}: ${x}/${d} und ${y}/${d}. ${x === y ? 'Beide sind gleich gross.' : `Grösser ist ${x > y ? `${n1}/${d1}` : `${n2}/${d2}`}.`}`, note: '', k: 'Bruch' };
  }
  const e = compact(s.replace(/(\d),(?=\d)/g, '$1.').replace(LEAD, '').replace(/\s*=$/, ''));
  if (!/^[-+*/:^().\d_]+$/.test(e) || !/\d\/\d/.test(e) || /\d\/\d+\/\d/.test(e) || /^-?\d+\/\d+$/.test(e)) return null;
  const r = constant(parse(e)); m = /^((?:\d+_)?\d+(?:\/\d+)?)([-+*:])((?:\d+_)?\d+(?:\/\d+)?)$/.exec(e); let text = 'Zuerst Klammern, dann mal und durch, zuletzt plus und minus. Für plus und minus den gemeinsamen Nenner suchen.';
  if (m) {
    const [x, y] = [m[1], m[3]].map(z => { const p = /^(?:(\d+)_)?(\d+)(?:\/(\d+))?$/.exec(z); return [(p[1] || 0) * (p[3] || 1) + +p[2], +(p[3] || 1)]; }), b = z => z[1] === 1 ? show(z[0]) : `${z[0]}/${z[1]}`;
    text = [[m[1], x], [m[3], y]].filter(([z]) => z.includes('_')).map(([z, w]) => `${z.replace('_', ' ')} = ${b(w)}. `).join('');
    if (/[-+]/.test(m[2])) { const d = x[1] * y[1] / gcd(x[1], y[1]), u = x[0] * d / x[1], v = y[0] * d / y[1], z = m[2] === '+' ? u + v : u - v; text += `${x[1] === y[1] ? `Gleicher Nenner, also nur die Zähler rechnen` : `Gemeinsamer Nenner ${d}`}: ${u}/${d} ${m[2] === '+' ? '+' : '−'} ${v}/${d} = ${int(z)}/${d}.${z ? reduce(z, d) : ''}`; }
    else { const w = m[2] === ':' ? [y[1], y[0]] : y; text += `${m[2] === ':' ? 'Durch einen Bruch teilen heisst mit dem Kehrwert malnehmen' : 'Zähler mal Zähler, Nenner mal Nenner'}: ${b(x)} · ${b(w)} = ${show(x[0] * w[0])}/${show(x[1] * w[1])}.${reduce(x[0] * w[0], x[1] * w[1])}`; }
  }
  return { title: `${pretty(e)} = ${str(r)}`, text, note: notes(r), k: 'Bruch' };
}

// ---- Prozentaufgaben und Dreisatz ----
const N = '(\\d+(?:\\.\\d+)?)', CUR = '(?:chf|franken|fr\\.?|euro|€)', money = (x, u) => `${/franken|chf|euro|€/i.test(u) && !Number.isInteger(+x.toFixed(6)) ? x.toFixed(2) : show(+x.toFixed(6))}${u}`;
const OFF = '(?:rabatt|reduktion|skonto|abzug|ersparnis|preisnachlass)';
const saved = s => new RegExp(`wie ?viele? (?:\\p{L}+ )?(?:an )?${OFF}|wie ?viele? (?:\\p{L}+ ){0,4}(?:spar|erspar|weniger|günstiger|guenstiger|billiger)|wie (?:hoch|gross|viel) (?:\\p{L}+ ){0,3}(?:der|die|das|den|mein) ${OFF}|(?:was|welcher betrag) (?:ist|macht|beträgt|betraegt) (?:der|die|das) ${OFF}|(?:berechne|bestimme|ermittle|finde) (?:mir )?(?:den|die|das) ${OFF}|${OFF}s?betrag|betrag (?:des|der|vom) ${OFF}|${OFF} in (?:franken|chf|euro|fr)|ersparnis|wie ?viel (?:\\p{L}+ )?(?:bekomme|erhalte|kriege|gibt es|bekommt man|erhält man)[^.?!\\d]*${OFF}|(?:den|die|das) ${OFF} (?:berechnen|bestimmen)|(?:um )?wie ?viel (?:\\p{L}+ ){0,3}(?:sinkt|sank|fällt|faellt|verringert|reduziert sich)`, 'u').test(s)
  && !/neue[rnm]? preis|endpreis|schlusspreis|aktionspreis|angebotspreis|reduzierte[rnm]? preis|preis (?:nach|danach|mit)|was (?:kostet|zahl|bezahl|muss)|wie ?viel (?:kostet|zahl|bezahl|muss|bleibt)|(?:zahl|bezahl|kost)\p{L}* (?:ich|du|man|er|sie|es|wir)?\s*(?:noch|dann|jetzt|danach|nun)/u.test(s);
function percent(q) {
  const s = q.toLowerCase().replace(/(\d),(?=\d)/g, '$1.'), u = /franken|chf|\bfr\b\.?/.test(s) ? ' Franken' : /euro|€/.test(s) ? ' Euro' : ''; let m;
  // Rabatt und Aufschlag
  const less = /rabatt|reduktion|reduziert|günstiger|guenstiger|billiger|weniger|skonto|abzug|gesenkt|sinkt|sank|gesunken|gefallen|\bminus\b|-\s*\d+(?:\.\d+)?\s*(%|prozent)/.test(s), more = /aufschlag|zuschlag|teurer|mehrwertsteuer|mwst|trinkgeld|erh(ö|oe)ht|lohnerh|steigt|stieg|gestiegen|\bplus\b|\+\s*\d+(?:\.\d+)?\s*(%|prozent)/.test(s);
  // Rückwärts: Der Preis nachher ist bekannt, gesucht ist der vorher
  if (less !== more && !/von\s+\d[\d.]*\s*(?:chf|franken|fr\.?|euro|€)?\s*auf\s+\d/.test(s) && (/vorher|zuvor|urspr(ü|ue)nglich|davor|fr(ü|ue)her|normalpreis|alte[rn]? preis|regul(ä|ae)r|(ohne|vor) (der |dem |die |den )?(rabatt|mwst|mehrwertsteuer|erh|aufschlag|steuer|reduktion|abzug)|wie viel ohne|kostet[^\d]{0,24}\bnoch\b|nach\s+(einem|dem|der|einer)?\s*(rabatt|abzug)?\s*(von\s+)?\d[\d.]*\s*(%|prozent)\s*(rabatt|reduktion|abzug|aufschlag|erh(ö|oe)hung|skonto|\w*nachlass)?\s*(kostet|ist|sind|betr(ä|ae)gt|zahl\w*|bezahl\w*|macht)[^\d]*\d|inklusive|inkl/.test(s) || /(steigt|stieg|gestiegen|erh(ö|oe)ht|sinkt|sank|gesunken|gefallen|gesenkt)[^\d]*\d[\d.]*\s*(%|prozent)\s*auf\s*\d/.test(s))) {
    const p = /(\d+(?:\.\d+)?)\s*(?:%|prozent)/.exec(s), g = p && [...s.matchAll(/(\d+(?:\.\d+)?)(?!\s*(?:%|prozent)|\d|\.\d)/g)].filter(z => z.index !== p.index); if (!p || g.length !== 1 || (less && +p[1] >= 100)) return null;
    const f = less ? 1 - p[1] / 100 : 1 + p[1] / 100, y = +g[0][1], r = y / f, near = Math.abs(r - +r.toFixed(2)) < 1e-9; return { title: `Vorher: ${near ? '' : 'rund '}${money(+r.toFixed(2), u)}`, text: `Der neue Preis sind ${show(+(f * 100).toFixed(4))} % vom alten. Also teilen: ${show(y)} : ${show(+f.toFixed(6))} ${near ? '=' : '≈'} ${show(+r.toFixed(2))}.`, note: `Probe: ${show(+r.toFixed(2))} ${less ? 'minus' : 'plus'} ${p[1]} % ergibt wieder ${show(y)}. Die ${p[1]} % gelten vom alten Preis, nicht vom neuen.`, k: 'Prozent' };
  }
  if (less !== more && (m = new RegExp(`${N}\\s*(?:%|prozent)[^\\d]*?${N}(?!\\s*(?:%|prozent|[\\d.]))[^\\d]*$`).exec(s) || (m = new RegExp(`${N}\\s*${CUR}?[^\\d]*?${N}\\s*(?:%|prozent)[^\\d]*$`).exec(s)) && [0, m[2], m[1]])) {
    const p = +m[1], g = +m[2], d = g * p / 100, r = less ? g - d : g + d; if (p > 100 && less) return null;
    // «Wie viel Rabatt sind 20 % von 80?»: Gefragt ist der Rabatt selbst, nicht der neue Preis
    if (less && saved(s)) return { title: `Rabatt: ${money(d, u)}`, text: `${show(p)} % von ${show(g)} sind ${show(+d.toFixed(6))}. Rechenweg: ${show(g)} · ${show(+(p / 100).toFixed(6))} = ${show(+d.toFixed(6))}.`, note: `Danach bleiben ${money(r, u)}: ${show(g)} − ${show(+d.toFixed(6))} = ${show(+r.toFixed(6))}.`, k: 'Prozent' };
    return { title: `${money(r, u)}`, text: `${/e/.test(String(p)) ? show(p) : p} % von ${show(g)} sind ${show(+d.toFixed(6))}. ${show(g)} ${less ? '−' : '+'} ${show(+d.toFixed(6))} = ${show(+r.toFixed(6))}.`, note: `Schneller in einem Schritt: mal ${show(+(less ? 1 - p / 100 : 1 + p / 100).toFixed(6))}.`, k: 'Prozent' };
  }
  // Veränderung von … auf …
  if (/%|prozent/.test(s) && (m = new RegExp(`von\\s+${N}\\s*${CUR}?\\s*auf\\s+${N}`).exec(s)) && +m[1]) {
    const a = +m[1], b = +m[2], d = (b - a) / a * 100; return { title: `${d >= 0 ? '+' : '−'}${about(Math.abs(d)).replace('= ', '').replace('≈ ', '')} %`, text: `Unterschied durch Anfangswert: (${show(b)} − ${show(a)}) : ${show(a)} ${about((b - a) / a)}. Dann mal 100.`, note: 'Der Anfangswert ist immer 100 %.', k: 'Prozent' };
  }
  // 12 von 48 in Prozent
  if ((m = new RegExp(`${N}\\s*(?:von|aus)\\s*${N}[^\\d]*(?:in|als|sind wie viele?|wie ?viele?|=)\\s*(?:%|prozent)`).exec(s)) && +m[2]) { const a = +m[1], b = +m[2]; return { title: `${show(a)} von ${show(b)} ${about(a / b * 100)} %`, text: `Teil durch Ganzes: ${show(a)} : ${show(b)} ${about(a / b)}. Dann mal 100.`, note: 'Prozentsatz = Teil : Ganzes · 100', k: 'Prozent' }; }
  // Grundwert: 20 % sind 15, wie viel ist das Ganze?
  if (/ganze|grundwert|100\s*(%|prozent)|insgesamt|total/.test(s) && ((m = new RegExp(`${N}\\s*(?:%|prozent)\\s*(?:sind|ist|entsprechen|entspricht|=)\\s*${N}`).exec(s)) || (m = new RegExp(`${N}\\s*${CUR}?\\s*(?:sind|ist|entsprechen|entspricht|=)\\s*${N}\\s*(?:%|prozent)`).exec(s)) && (m = [0, m[2], m[1]])) && +m[1]) { const p = +m[1], w = +m[2]; return { title: `Das Ganze ist ${money(w / p * 100, u)}`, text: `1 % sind ${show(w)} : ${show(p)} ${about(w / p)}. Dann mal 100.`, note: 'Grundwert = Prozentwert : Prozentsatz · 100', k: 'Prozent' }; }
  return null;
}
function ruleOfThree(q) {
  const s = q.toLowerCase().replace(/(\d),(?=\d)/g, '$1.').replace(/^(?:dreisatz|wenn)[: ]+/, ''), V = 'kosten|kostet|wiegen|wiegt|brauchen|braucht|verbrauchen|verbraucht|reichen|reicht|ergeben|ergibt|schaffen|schafft|fahren|fährt|machen|macht', W = '([a-zäöüé.%²³]*)';
  let m = new RegExp(`^(?:für\\s+)?${N}\\s*${W}(?:\\s+[a-zäöüé]+){0,2}?\\s+(${V})(?:\\s+(?:man|für|insgesamt|zusammen|rund))*\\s+${N}\\s*${W}[^\\d]*?\\b(${V})[^\\d]*?${N}\\s*${W}[^\\d]*$`).exec(s), swap = false;
  if (!m && (m = new RegExp(`^(?:für\\s+)?${N}\\s*${W}(?:\\s+[a-zäöüé]+){0,2}?\\s+(${V})(?:\\s+(?:man|für|insgesamt|zusammen|rund))*\\s+${N}\\s*${W}[^\\d]*?${N}\\s*${W}\\s*[^\\d]*?(?:${V})?[^\\d]*$`).exec(s))) { m.splice(6, 0, m[3]); }
  // 6 Liter für 100 km, wie viel für 250 km?
  if (!m && (m = new RegExp(`${N}\\s*${W}(?:\\s+[a-zäöüé]+)?\\s+(?:für|auf|pro|in)\\s+${N}\\s*${W}[^\\d]*(?:wie|was)[^\\d]*(?:für|auf|in)\\s+${N}\\s*${W}[^\\d]*$`).exec(s))) { if (m[4].slice(0, 4) !== m[6].slice(0, 4)) return null; m = [0, m[3], m[4], '', m[1], m[2], '', m[5], m[6]]; }
  if (!m) return null;
  const a = +m[1], b = +m[4], c = +m[7], thing = m[2], unit = m[5]; if (!a || !b || !c) return null;
  // Fragt nach der anderen Seite: 3 Äpfel kosten 2.40 Franken, wie viele Äpfel gibt es für 8 Franken?
  const same = (x, y) => x && y && (x === y || x.slice(0, 4) === y.slice(0, 4)); if (same(m[8], unit) && !same(m[8], thing)) swap = true;
  const U = x => { const w = new RegExp(`(?:^|[^\\p{L}])(${x.replace(/[.%]/g, '\\$&')})(?![\\p{L}])`, 'iu').exec(q); return x && w ? ' ' + w[1] : x ? ' ' + x : ''; }, inverse = /arbeiter|maler|bagger|pumpen?|maschinen?|personen|leute|hähne|gärtner|helfer|kinder|drucker|schüler/.test(thing) && /stunden?|tage?n?|minuten?|wochen?|\bh\b|monate?/.test(unit) && !swap;
  const r = inverse ? a * b / c : swap ? a / b * c : b / a * c, one = inverse ? a * b : swap ? a / b : b / a;
  return { title: `${show(c)}${U(m[8]) || U(swap ? unit : thing)}: ${/≈/.test(about(r)) ? 'rund ' : ''}${money(+r.toPrecision(6), U(swap ? thing : unit))}`, text: `${inverse ? `Umgekehrt proportional: Mehr${U(thing)} brauchen weniger Zeit. Allein wären es ${show(a)} · ${show(b)} = ${show(one)}${U(unit)}.` : `Auf 1 rechnen: ${show(swap ? a : b)} : ${show(swap ? b : a)} ${about(one)}.`} Dann ${inverse ? `durch ${show(c)} teilen` : `mal ${show(c)}`}.`, note: inverse ? 'Das gilt, wenn alle gleich schnell arbeiten.' : 'Dreisatz: zuerst auf 1, dann auf die gesuchte Menge.', k: 'Dreisatz' };
}

// ---- Terme vereinfachen, ausmultiplizieren, zerlegen ----
const UNIT = /(?:^|[^a-z])(?:mm|cm|dm|km|kg|mg|ml|dl|cl|ms|kj|kw|ph|m\/s)(?![a-z])/;
const body = s => compact(s.replace(/(\d),(?=\d)/g, '$1.').replace(/[a-zäöü]{3,}/g, w => /^(mal|plus|minus|durch)$/.test(w) ? w : ' ').replace(/(^|\s)(?:zu|in|so|es|du|an|ob|er|je)(?=\s|$)/g, ' ').replace(/[:]\s*(?=[(a-z\d])/, x => /[a-z)\d]\s*$/.test(x) ? x : x)).replace(/^[:,;]+|[:,;]+$/g, '');
const pieces = s => { const out = []; let d = 0, t = ''; for (const c of s) { if (c === '(') d++; if (c === ')') d--; if (!d && /[+-]/.test(c) && t) { out.push(t); t = c === '-' ? '-' : ''; } else if (c !== '+' || d) t += c; } return t ? [...out, t] : out; };
function expand(e, asked) {
  const p = parse(e), out = write(p), src = pretty(e); if (out.replace(/\s/g, '') === src.replace(/\s/g, '').replace(/·/g, '')) return asked || /[a-z]\s*[-+]\s*\d*[a-z]/.test(e) ? { title: `${out} ist schon vereinfacht`, text: 'Hier gibt es keine Klammern und keine gleichartigen Glieder mehr. Verschiedene Buchstaben lassen sich nicht zusammenzählen.', note: '', k: 'Term' } : null;
  let text = /\(/.test(e) ? 'Klammern auflösen: jeden Summanden mal den Faktor davor. Ein Minus vor der Klammer dreht alle Vorzeichen. Dann gleichartige Glieder zusammenfassen.' : 'Gleichartige Glieder zusammenfassen: nur solche mit denselben Buchstaben und Hochzahlen.', k = 'Term', m;
  const two = x => { const t = pieces(x); return t.length === 2 && t.map(z => parse(z)); }, abs = z => write(z).replace('−', ''), sq = z => { const w = abs(z); return w.length > 1 ? `(${w})²` : `${w}²`; };
  if ((m = /^\(([^()]+)\)\^2$/.exec(e)) && (m = two(m[1]))) { const [a, b] = m, minus = write(b)[0] === '−'; if (write(a)[0] !== '−') { text = `${minus ? 'Zweite' : 'Erste'} binomische Formel: (a ${minus ? '−' : '+'} b)² = a² ${minus ? '−' : '+'} 2ab + b²${abs(a) + abs(b) === 'ab' ? '.' : ` mit a = ${abs(a)} und b = ${abs(b)}. Also ${sq(a)} ${minus ? '−' : '+'} 2 · ${abs(a)} · ${abs(b)} + ${sq(b)}.`}`; k = 'Binomische Formeln'; } }
  else if ((m = /^\(([^()]+)\)\*?\(([^()]+)\)$/.exec(e))) {
    const [l, r] = [pieces(m[1]).map(parse), pieces(m[2]).map(parse)], w = l.map(write), v = r.map(write), par = x => x[0] === '−' ? `(${x})` : x;
    if (w.length === 2 && v.length === 2 && w[0] === v[0] && w[0][0] !== '−' && w[1].replace('−', '') === v[1].replace('−', '') && w[1] !== v[1]) { text = `Dritte binomische Formel: (a + b)(a − b) = a² − b²${abs(l[0]) + abs(l[1]) === 'ab' ? '.' : ` mit a = ${abs(l[0])} und b = ${abs(l[1])}. Also ${sq(l[0])} − ${sq(l[1])}.`}`; k = 'Binomische Formeln'; }
    else if (l.length * r.length < 7) text = `Jeden Summanden der ersten Klammer mal jeden der zweiten: ${l.flatMap((_, i) => r.map((_, j) => `${par(w[i])} · ${par(v[j])}`)).join(' + ')}. Dann zusammenfassen.`;
  }
  return { title: `${src} = ${out}`, text, note: letters(e).length === 1 ? `Probe: Setz für ${letters(e)[0]} eine Zahl ein. Beide Seiten müssen gleich viel ergeben.` : '', k };
}
const sqrtOf = (m, c) => { const r = Math.sqrt(c[0]), v = [...new Set(m)]; return c[1] === 1 && Number.isInteger(r) && r && v.every(x => (m.split(x).length - 1) % 2 === 0) ? P(v.map(x => x.repeat((m.split(x).length - 1) / 2)).join(''), [r, 1]) : null; };
const uni = p => { const v = letters([...p.keys()].join('')); if (v.length !== 1) return null; const c = []; for (const [m, x] of p) { if (x[1] !== 1) return null; c[m.length] = x[0]; } return { v: v[0], c: Array.from(c, x => x || 0) }; };
// Ganzzahlige Faktoren suchen; how sammelt die Begründungen
function split(p, how) {
  const t = order(p); if (t.length < 2) return [p];
  if (t.length === 2) { const [a, b] = [sqrtOf(...t[0]), sqrtOf(t[1][0], neg(t[1][1]))]; if (a && b) { how.push('Dritte binomische Formel: a² − b² = (a + b)(a − b).'); return [...split(sum(a, b), how), ...split(sum(a, b, [-1, 1]), how)]; } }
  if (t.length === 3) { const [a, b] = [sqrtOf(...t[0]), sqrtOf(...t[2])]; if (a && b) for (const s of [1, -1]) { const f = sum(a, b, [s, 1]); if (write(prod(f, f)) === write(p)) { how.push(`${s > 0 ? 'Erste' : 'Zweite'} binomische Formel rückwärts.`); return [f, f]; } } }
  // x² + 5xy + 6y² wie x² + 5x + 6 behandeln
  const v = letters([...p.keys()].join('')); if (v.length === 2 && t.every(([m]) => m.length === 2)) { const [x, y] = v, q = new Map(t.map(([m, c]) => [m.replaceAll(y, ''), c])), f = split(q, how); return f.length < 2 ? [p] : f.map(g => new Map([...g].map(([m, c]) => [m || y, c]))); }
  const u = uni(p); if (!u || u.c.length < 3) return [p]; const { c } = u, n = c.length - 1, lead = c[n], last = c[0]; if (Math.abs(lead) > 1e4 || Math.abs(last) > 1e6) return [p];
  const div = x => { const r = []; x = Math.abs(x); for (let i = 1; i * i <= x; i++) if (x % i === 0) r.push(i, x / i); return [...new Set(r)]; };
  for (const s of div(lead).sort((a, b) => a - b)) for (const r0 of div(last).sort((a, b) => a - b)) for (const r of [r0, -r0]) if (gcd(r, s) === 1 && c.reduce((a, k, i) => a + k * r ** i * s ** (n - i), 0) === 0) {
    // Durch (s·x − r) teilen
    const q = Array(n).fill(0); let rest = 0; for (let i = n; i > 0; i--) { rest = (c[i] + r * rest) / s; q[i - 1] = rest; } if (q.some(z => !Number.isInteger(z))) continue;
    const f = sum(P(u.v, [s, 1]), P('', [-r, 1])), g = new Map(q.map((k, i) => [u.v.repeat(i), [k, 1]]).filter(([, k]) => k[0]));
    if (n === 2 && lead === 1) how.push(`Gesucht sind zwei Zahlen mit Summe ${int(c[1])} und Produkt ${int(last)}: ${int(-r)} und ${int(g.get('')?.[0] || 0)}.`); else how.push(n === 2 ? `Nullstellen suchen: Eine ist ${u.v} = ${str(R(r, s))}.` : `Nullstelle ausprobieren: ${u.v} = ${str(R(r, s))} passt, also durch (${write(f)}) teilen.`);
    return [f, ...split(g, how)];
  }
  return [p];
}
function factor(e) {
  const p = parse(e), t = order(p), src = write(p); if (t.length < 2 || t.some(([, c]) => c[1] !== 1)) return null;
  let g = t.reduce((a, [, c]) => gcd(a, c[0]), 0); if (t[0][1][0] < 0) g = -g;
  const common = letters(t[0][0]).map(v => v.repeat(Math.min(...t.map(([m]) => m.split(v).length - 1)))).join(''), rest = new Map(t.map(([m, c]) => { for (const v of common) m = m.replace(v, ''); return [m, [c[0] / g, 1]]; })), how = [];
  const head = P(common, [g, 1]), outer = write(head); if (outer !== '1') how.push(`Gemeinsamen Faktor ${outer} ausklammern: ${outer === '−1' ? '−' : outer}(${write(rest)}).`);
  const f = split(rest, how).sort((a, b) => write(a).length - write(b).length); if (write([head, ...f].reduce(prod)) !== src) return null;
  if (f.length === 1 && outer === '1') { const u = uni(p), D = u?.c.length === 3 && u.c[1] ** 2 - 4 * u.c[2] * u.c[0]; return { title: 'Lässt sich nicht mit ganzen Zahlen zerlegen', text: D === false || D === undefined ? `${src} hat keinen gemeinsamen Faktor und passt zu keiner binomischen Formel.` : `Diskriminante von ${src}: D = b² − 4ac = ${int(D)}. ${D < 0 ? 'Sie ist negativ, es gibt keine reellen Nullstellen.' : 'Das ist keine Quadratzahl.'}`, note: '', k: 'Faktorisieren' }; }
  const seen = []; for (const x of f) { const w = write(x), o = seen.find(z => z[0] === w); o ? o[1]++ : seen.push([w, 1]); }
  return { title: `${src} = ${outer === '1' ? '' : outer === '−1' ? '−' : outer}${seen.map(([w, n]) => `(${w})${n > 1 ? sup(n) : ''}`).join('')}`, text: [...new Set(how)].join(' '), note: 'Probe: wieder ausmultiplizieren.', k: 'Faktorisieren' };
}
function terms(q) {
  const s = q.toLowerCase(), fac = /faktorisier|ausklammer|klammere|als produkt|zerleg|linearfaktor|faktorform/.test(s), exp = /ausmultiplizier|multiplizier|vereinfach|zusammenfass|\bfasse?\b|klammern? (auf|weg)|expandier|ausrechnen|term/.test(s);
  if (/[=<>]/.test(s) || /ableit|integr|stammfunktion|wurzel|\bsqrt|\bexp\b|\bsin|\bcos|\btan|\blo?g|\bln\b|\bl[bd]\s*\(?\d/.test(s)) return null;
  const pure = q.replace(/^(?:\p{L}{3,}\s+)+/u, ''), e = fac || exp ? body(s) : compact(s.replace(/(\d),(?=\d)/g, '$1.').replace(LEAD, ''));
  if (!/[a-z]/.test(e) || !/^[-+*/:^().\da-z_]+$/.test(e) || /[a-z]{4}/.test(e) || /\d\/\d+\/\d/.test(e) || !/[-+*/:^(]/.test(e) || UNIT.test(s)) return null;
  // Ohne Auftrag nur antworten, wenn es klar ein Term ist
  if (!fac && !exp && (/[A-Z]/.test(pure) || /[a-z]{3}/.test(e) || !/\d|\(/.test(e))) return null;
  return fac ? factor(e) : expand(e, exp);
}

// ---- Geraden, Schnittpunkte, Funktionswerte ----
const fx = s => { const p = parse(compact(s.toLowerCase().replace(/(\d),(?=\d)/g, '$1.'))); if (letters([...p.keys()].join('')).some(v => v !== 'x')) throw 0; return p; };
const at = (p, x) => [...p].reduce((a, [m, c]) => { let r = c; for (let i = 0; i < m.length; i++) r = times(r, x); return plus(a, r); }, [0, 1]);
const line = (m, b) => `y = ${write(sum(P('x', m), P('', b)))}`;
function functions(q) {
  let s = q.toLowerCase(); const C = '(-?\\d+(?:[.,]\\d+)?(?:\\/\\d+)?)', num = x => { x = x.replace(',', '.'); return x[0] === '-' ? neg(read(x.slice(1))) : read(x); };
  let pts = [...s.matchAll(new RegExp(`\\(\\s*${C}\\s*[|;]\\s*${C}\\s*\\)`, 'g'))]; if (!pts.length) pts = [...s.matchAll(/\(\s*(-?\d+(?:\.\d+)?)\s*[,/]\s*(-?\d+(?:\.\d+)?)\s*\)/g)]; const p = pts.map(m => [num(m[1]), num(m[2])]), pt = ([x, y]) => `(${nice(x)} / ${nice(y)})`; let m; s = s.replace(/(\d),(?=\d)/g, '$1.');
  if (p.length === 2 && !/vektor|winkel/.test(s)) {
    const [[x1, y1], [x2, y2]] = p, dx = minus(x2, x1), dy = minus(y2, y1);
    if (/abstand|entfernung|distanz|l(ä|ae)nge|strecke/.test(s) && !/mittelpunkt/.test(s)) { const z = plus(times(dx, dx), times(dy, dy)), w = Math.sqrt(val(z)), [a, b] = z[1] === 1 && z[0] < 1e9 ? root(z[0]) : [1, 0]; return { title: `Abstand ${a > 1 && b > 1 ? `= ${a}√${b} ` : ''}${about(w)}`, text: `Satz des Pythagoras: √(Δx² + Δy²) = √(${wrap(dx)}² + ${wrap(dy)}²) = √${nice(z)}.`, note: '', k: 'Satz des Pythagoras' }; }
    if (/mittelpunkt|\bmitte\b/.test(s)) return { title: `Mittelpunkt ${pt([over(plus(x1, x2), [2, 1]), over(plus(y1, y2), [2, 1])])}`, text: 'Durchschnitt der x-Werte und Durchschnitt der y-Werte.', note: '', k: 'Lineare Funktion' };
    if (!/gerade|steigung|funktion|gleichung/.test(s)) return null;
    if (!dx[0]) return dy[0] ? { title: `x = ${nice(x1)}`, text: 'Beide Punkte haben den gleichen x-Wert. Die Gerade ist senkrecht, ihre Steigung ist nicht definiert.', note: '', k: 'Lineare Funktion' } : null;
    const k = over(dy, dx), b = minus(y1, times(k, x1)), only = /steigung/.test(s) && !/gerade|funktion|gleichung/.test(s);
    return { title: only ? `m = ${nice(k)}` : line(k, b), text: `Steigung: m = Δy / Δx = (${nice(y2)} − ${wrap(y1)}) / (${nice(x2)} − ${wrap(x1)}) = ${nice(k)}. Punkt ${pt(p[0])} einsetzen: q = ${nice(y1)} − ${wrap(k)} · ${wrap(x1)} = ${nice(b)}.`, note: only ? `Gleichung der Geraden: ${line(k, b)}` : 'Probe: Setz den zweiten Punkt ein.', k: 'Lineare Funktion' };
  }
  if (p.length === 1 && (m = /steigung\s*(?:von\s*|m\s*)?=?\s*(-?\d+(?:\.\d+)?(?:\/\d+)?)/.exec(s))) { const k = num(m[1]), [x, y] = p[0], b = minus(y, times(k, x)); return { title: line(k, b), text: `Ansatz y = ${write(P('x', k)) || '0'} + q. Punkt ${pt(p[0])} einsetzen: q = ${nice(y)} − ${wrap(k)} · ${wrap(x)} = ${nice(b)}.`, note: '', k: 'Lineare Funktion' }; }
  const DEF = /(?:y|[fgh]\(x\))\s*=\s*([-+*/:^().\dx\s]*[\dx)])(?![a-z(])/g, defs = [...s.matchAll(DEF)].map(d => d[1].trim());
  if (/schnitt|schneiden/.test(s) && defs.length === 2) {
    const [f, g] = defs.map(fx), d = sum(f, g, [-1, 1]), c = n => d.get('x'.repeat(n)) || [0, 1]; if ([...d.keys()].some(k => k.length > 2)) return null;
    const [c0, c1, c2] = [c(0), c(1), c(2)], start = `Gleichsetzen: ${write(f)} = ${write(g)}.`;
    if (!c2[0]) { if (!c1[0]) return { title: c0[0] ? 'Kein Schnittpunkt' : 'Beide Graphen sind gleich', text: `${start} ${c0[0] ? 'x fällt weg und es bleibt etwas Falsches: Die Geraden sind parallel.' : 'Das stimmt für jedes x.'}`, note: '', k: 'Lineare Funktion' }; const x = over(neg(c0), c1), y = at(f, x); return { title: `Schnittpunkt S${pt([x, y])}`, text: `${start} Daraus x = ${nice(x)}. In die erste Gleichung eingesetzt: y = ${nice(y)}.`, note: 'Setz S zur Probe in beide Gleichungen ein.', k: 'Lineare Funktion' }; }
    const D = minus(times(c1, c1), times([4, 1], times(c2, c0))); if (D[0] < 0) return { title: 'Kein Schnittpunkt', text: `${start} Die quadratische Gleichung hat D = ${nice(D)}, also keine Lösung.`, note: '', k: 'Quadratische Gleichung' };
    const w = Math.sqrt(val(D)), exact = Number.isInteger(Math.sqrt(D[0])) && Number.isInteger(Math.sqrt(D[1])), xs = [-1, 1].map(z => exact ? over(plus(neg(c1), R(z * Math.sqrt(D[0]), Math.sqrt(D[1]))), times([2, 1], c2)) : (-val(c1) + z * w) / 2 / val(c2)).sort((a, b) => (exact ? val(a) - val(b) : a - b)).slice(0, D[0] ? 2 : 1);
    const S = xs.map(x => exact ? pt([x, at(f, x)]) : `(${show(+x.toPrecision(4))} / ${show(+[...f].reduce((a, [k, v]) => a + val(v) * x ** k.length, 0).toPrecision(4))})`);
    return { title: S.length > 1 ? `S₁${S[0]} und S₂${S[1]}` : `Berührpunkt S${S[0]}`, text: `${start} Alles auf eine Seite: ${write(d)} = 0. Diskriminante D = ${nice(D)}. Die x-Werte in eine der Gleichungen einsetzen.${exact ? '' : ' Gerundet auf vier Stellen.'}`, note: '', k: 'Quadratische Gleichung' };
  }
  if (defs.length === 1) {
    m = /[fgh]\(\s*(-?\d+(?:\.\d+)?(?:\/\d+)?)\s*\)/.exec(s) || /(?:bei|für|fuer|stelle|wenn)\s*(?:x\s*=?\s*)?(-?\d+(?:\.\d+)?(?:\/\d+)?)$/.exec(s) || /,\s*x\s*=\s*(-?\d+(?:\.\d+)?)$/.exec(s);
    const f = fx(defs[0]), order2 = Math.max(0, ...[...f.keys()].map(k => k.length));
    if (m) { const x = num(m[1]), y = at(f, x); return { title: `f(${nice(x)}) = ${nice(y)}`, text: `Für x überall ${wrap(x)} einsetzen: ${pretty(compact(defs[0])).replace(/(\d)?x/g, (_, d) => (d ? d + ' · ' : '') + (x[0] < 0 || x[1] > 1 ? `(${nice(x)})` : nice(x)))} = ${nice(y)}.`, note: `Der Punkt ${pt([x, y])} liegt auf dem Graphen.`, k: 'Funktion' }; }
    if (/zeichne|skizz|wertetabelle|graph|tabelle/.test(s) && order2 < 4) {
      const xs = [-2, -1, 0, 1, 2, 3].map(x => R(x)), k = f.get('x') || [0, 1], b = f.get('') || [0, 1];
      return { title: `Wertetabelle für y = ${write(f)}`, text: xs.map(x => `x = ${nice(x)}: y = ${nice(at(f, x))}`).join(', ') + '.', note: order2 < 2 ? `Gerade: Start auf der y-Achse bei ${nice(b)}, dann pro Schritt nach rechts ${k[0] < 0 ? nice(neg(k)) + ' nach unten' : nice(k) + ' nach oben'}.` : 'Punkte eintragen und mit einer glatten Kurve verbinden, nicht mit dem Lineal.', k: order2 < 2 ? 'Lineare Funktion' : 'Quadratische Funktion' };
    }
  }
  return null;
}
function inequality(q) {
  const s = compact(q.toLowerCase().replace(/(\d),(?=\d)/g, '$1.').replace(/^(?:(?:bitte|löse?|loese?|die|ungleichung|berechne|was|ist)(?![a-zäöü])[\s:]*)+/, '')), m = /^([-+*/:^().\da-z]+?)(<=|>=|<|>)([-+*/:^().\da-z]+)$/.exec(s); if (!m || letters(m[1] + m[3]).length !== 1) return null;
  const v = letters(m[1] + m[3])[0], d = sum(parse(m[1]), parse(m[3]), [-1, 1]); if ([...d.keys()].some(k => k.length > 1)) return null;
  const a = d.get(v) || [0, 1], b = neg(d.get('') || [0, 1]), S = { '<': '<', '>': '>', '<=': '≤', '>=': '≥' }, T = { '<': '>', '>': '<', '<=': '>=', '>=': '<=' }; if (!a[0]) { const ok = { '<': 0 < val(b), '>': 0 > val(b), '<=': 0 <= val(b), '>=': 0 >= val(b) }[m[2]]; return { title: ok ? 'Jede Zahl ist eine Lösung' : 'Keine Lösung', text: `${v} fällt weg, übrig bleibt 0 ${S[m[2]]} ${nice(b)}. Das ist ${ok ? 'immer' : 'nie'} wahr.`, note: '', k: 'Ungleichung' }; }
  return { title: `${v} ${S[a[0] < 0 ? T[m[2]] : m[2]]} ${nice(over(b, a))}`, text: `Ordnen: ${write(P(v, a))} ${S[m[2]]} ${nice(b)}.${a[0] === 1 && a[1] === 1 ? '' : ` Durch ${wrap(a)} teilen${a[0] < 0 ? ', das Zeichen dreht sich um' : ''}.`}`, note: a[0] < 0 ? 'Beim Teilen durch eine negative Zahl dreht sich das Zeichen um.' : 'Probe: Setz eine Zahl aus der Lösung ein.', k: 'Ungleichung' };
}
function roots(q) {
  const m = /^(?:(?:vereinfache|was|ist|ziehe|die|teilweise|berechne|bitte)\s+)*(?:√|(?:quadrat)?wurzel\s*(?:aus|von)?)\s*\(?(\d{1,8})\)?(?:\s*(?:vereinfachen|teilweise ziehen|teilweise radizieren))?$/.exec(q.toLowerCase()); if (!m) return null;
  const [s, r] = root(+m[1]); return s > 1 && r > 1 ? { title: `√${m[1]} = ${s}√${r} ${about(s * Math.sqrt(r))}`, text: `Grösste Quadratzahl suchen, die in ${m[1]} steckt: ${m[1]} = ${s * s} · ${r}. Dann √${s * s} = ${s} vor die Wurzel ziehen.`, note: '', k: 'Wurzel' } : null;
}
function solve(raw) {
  const q = tidy(raw); if (q.length > 160 || !/\d|\)|winkel|wahrscheinlich|möglichkeit|arten/i.test(q)) return null;
  asFraction = /\d\s*\//.test(q);
  for (const f of [basics, roots, functions, percent, fractions, ruleOfThree, inequality, terms]) { let r = null; try { r = f(q); } catch {} if (r) return { s: 'mathe', ...r }; }
  return null;
}
// ---- Übungsaufgaben mit typischen Fehlern als falsche Antworten ----
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), nz = n => rnd(1, n) * (Math.random() < .5 ? -1 : 1), X = (...c) => write(c.map((k, i) => P('x'.repeat(c.length - 1 - i), Array.isArray(k) ? k : R(k))).reduce((a, b) => sum(a, b)));
const vulgar = () => { const d = rnd(2, 9); let n; do n = rnd(1, d - 1); while (gcd(n, d) > 1); return [n, d]; };
const TASKS = [
  () => { const a = rnd(2, 9), x = nz(9), b = nz(15), c = a * x + b, l = X(a, b); return { f: `Löse nach x auf: ${l} = ${int(c)}`, a: `x = ${int(x)}`, x: [R(c + b, a), R(-x), R(x + 1)].map(z => `x = ${str(z)}`), w: `${l} = ${int(c)}: ${b > 0 ? 'minus' : 'plus'} ${Math.abs(b)} auf beiden Seiten gibt ${a}x = ${int(c - b)}. Dann durch ${a} teilen.`, k: 'Lineare Gleichung' }; },
  () => { const n = nz(9); return { f: `Multipliziere aus: (${X(1, n)})²`, a: X(1, 2 * n, n * n), x: [X(1, 0, n * n), X(1, n, n * n), X(1, 2 * n, -n * n)], w: solve(`(x${n < 0 ? n : '+' + n})^2`).text, k: 'Binomische Formeln' }; },
  () => { const a = nz(7); let b = nz(7); if (b === -a) b = a + (a === -1 ? 3 : 1) || 2; return { f: `Multipliziere aus: (${X(1, a)})(${X(1, b)})`, a: X(1, a + b, a * b), x: [X(1, a + b, -a * b), X(1, a * b, a + b), X(1, 0, a * b), X(1, -a - b, a * b)], w: solve(`(x${a < 0 ? a : '+' + a})(x${b < 0 ? b : '+' + b})`).text, k: 'Term' }; },
  () => { const a = vulgar(), b = vulgar(), r = plus(a, b); return { f: `Rechne aus: ${str(a)} + ${str(b)}`, a: str(r), x: [R(a[0] + b[0], a[1] + b[1]), R(a[0] + b[0], a[1] * b[1]), times(a, b)].map(str), w: solve(`${str(a)} + ${str(b)}`).text, k: 'Bruch' }; },
  () => { const a = vulgar(), b = vulgar(), r = over(a, b); return { f: `Rechne aus: ${str(a)} : ${str(b)}`, a: str(r), x: [times(a, b), over(b, a), plus(a, b)].map(str), w: solve(`${str(a)} : ${str(b)}`).text, k: 'Bruch' }; },
  () => { const p = rnd(1, 9) * 10, g = rnd(2, 20) * 10, r = g * (100 - p) / 100, z = v => show(v) + ' Franken'; return { f: `Ein Pulli kostet ${g} Franken. Du bekommst ${p} % Rabatt. Was bezahlst du?`, a: z(r), x: [g * p / 100, g * (100 + p) / 100, g - p].filter(v => v > 0).map(z).concat(z(r + 5)), w: solve(`${p}% Rabatt auf ${g} Franken`).text, k: 'Prozent' }; },
  () => { const a = nz(6); let b = nz(6); if (b === a || b === -a) b += a > 0 ? 7 : -7; const t = (m, n) => [m, n].sort((x, y) => x - y).map(v => `(${X(1, v)})`).join(''); return { f: `Zerlege in Faktoren: ${X(1, a + b, a * b)}`, a: t(a, b), x: [t(-a, -b), t(a, -b), t(-a, b)], w: `Gesucht sind zwei Zahlen mit Summe ${int(a + b)} und Produkt ${int(a * b)}: ${int(Math.min(a, b))} und ${int(Math.max(a, b))}.`, k: 'Faktorisieren' }; },
  () => { const x1 = rnd(-4, 3), y1 = rnd(-5, 5), dx = rnd(1, 4), dy = nz(8), m = R(dy, dx); return { f: `Welche Steigung hat die Gerade durch (${int(x1)} / ${int(y1)}) und (${int(x1 + dx)} / ${int(y1 + dy)})?`, a: `m = ${str(m)}`, x: [R(dx, dy), neg(m), R(dy)].map(z => `m = ${str(z)}`).concat(`m = ${str(plus(m, [1, 1]))}`), w: `m = Δy / Δx = (${int(y1 + dy)} − ${wrap(R(y1))}) / (${int(x1 + dx)} − ${wrap(R(x1))}) = ${str(m)}.`, k: 'Lineare Funktion' }; },
  () => { const h = rnd(2, 6), v = rnd(4, 12) * 10; return { f: `Ein Zug fährt ${v * h} km in ${h} Stunden. Wie schnell ist er im Durchschnitt?`, a: `${v} km/h`, x: [`${v * h * h} km/h`, `${v + 10} km/h`, `${v - 10} km/h`], w: `v = s / t = ${v * h} km : ${h} h = ${v} km/h.`, k: 'Geschwindigkeit' }; }
];
let before = -1;
function task() { let i; do i = rnd(0, TASKS.length - 1); while (i === before); before = i; asFraction = true; let t, x; do { t = TASKS[i](); x = [...new Set(t.x)].filter(x => x !== t.a); } while (x.length < 2); return { ...t, x: x.slice(0, 2) }; }
window.Algebra = { solve, parse, write, factor, task };
}
