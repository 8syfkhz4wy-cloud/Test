// Formelsatz ohne Bibliothek: [a//b] Bruch, √[x] Wurzel, ∫[0;2] und Σ[k=0;n] mit Grenzen, lim[h→0], vec[a] Vektor, x^(2n) hoch, x_(1) tief
{
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
// Von innen nach aussen ersetzen, damit Brüche in Wurzeln und Wurzeln in Brüchen gehen
const build = x => {
  for (let k = 0, y; k < 12; k++, x = y) {
    y = x.replace(/√\[([^[\]]*)\]/g, '<span class="wz"><span>√</span><span>$1</span></span>').replace(/vec\[([^[\]]*)\]/g, '<span class="vek">$1</span>')
      .replace(/([∫Σ]|lim)\[([^[\];]*)(?:;([^[\]]*))?\]/g, (m, z, a, b) => `<span class="gr${z === 'lim' ? ' li' : ''}"><small>${b || ''}</small><span>${z}</span><small>${a}</small></span>`)
      .replace(/\[([^[\]]*?)\/\/([^[\]]*)\]/g, '<span class="br"><span>$1</span><span class="hid"> durch </span><span>$2</span></span>');
    if (y === x) break;
  }
  return x;
};
// Text mit Formeln: eher nach dem Zeichen umbrechen, e^(2x) hochgestellt, T_U tiefgestellt, __init__ bleibt stehen
const nb = x => build(esc(x).replace(/\((−?[\d.]+) \/ (−?[\d.]+)\)/g, '($1\u00a0/\u00a0$2)').replace(/ ([−+·=≈]) /g, '\u00a0$1 ').replace(/(\d) (?=(?:%|°C|[mcdkMGnµ]?(?:m|g|s|V|J|W|N|A|L|Hz|Pa|Wh|eV|mol)|km\/h|Ω)(?![\p{L}]))/gu, '$1\u00a0').replace(/\^\(((?:[^()]|\([^()]*\))+)\)/g, '<sup>$1</sup>').replace(/__\w+__|_(?:\(([^()]*)\)|(n(?=H)|[A-Za-z0-9]+))/g, (m, a, b) => a || b ? `<sub>${a || b}</sub>` : m));
window.Satz = { esc, nb };
}
