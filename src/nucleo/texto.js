/* Texto e números: ler o que a pessoa digita e escrever sem risco no HTML. */
export const plural = (n, a, b) => n + ' ' + (n === 1 ? a : b);
/* ---------- Consultas ---------- */
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const obj = x => x && typeof x === 'object' && !Array.isArray(x);
export function lerNumero(s) {
  s = s.replace(/R\$|%|\s/gi, '').replace(/[−–]/g, '-');
  /* 5.400 e 5.400,50 têm ponto de milhar. 12.5 e 0.125 têm ponto decimal. */
  if (/^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, '').replace(',', '.');
  else if (!s.includes('.')) s = s.replace(',', '.');
  return /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : null;
}
export const embaralha = a => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
