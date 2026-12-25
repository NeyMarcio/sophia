/* Sorteio do Oráculo: só o que já foi estudado, com mais chance para o que foi errado. */
import { QS } from './catalogo.js';
import { feito, ultima, un } from './estudo.js';
import { E, salvar } from './progresso.js';

/* ---------- Oráculo ---------- */
function peso(q) {
  const t = ultima(q.id);
  return !t || t.ok1 ? 1 : t.conf === 3 ? 5 : 3;
}
export function elegiveis(modo) {
  return QS.filter(
    q =>
      q.tipo !== 'escrita' &&
      (q.liga || [q.unidade]).every(u => un(u).conceito) &&
      (modo === 'misto' || feito(q) === (modo === 'respondidos'))
  );
}
export function sortear(modo) {
  if (!elegiveis('misto').length) return { vazio: 'nada' };
  let grupo = elegiveis(modo);
  if (!grupo.length) return { vazio: modo };
  const evitar = E.oraculo.recentes.slice(-Math.min(10, Math.floor(grupo.length / 2)) || Infinity);
  grupo = grupo.filter(q => !evitar.includes(q.id));
  if (modo === 'misto') {
    const a = grupo.filter(q => !feito(q)),
      b = grupo.filter(feito);
    if (a.length && b.length) grupo = Math.random() < 0.5 ? a : b;
  }
  let r = Math.random() * grupo.reduce((s, q) => s + peso(q), 0);
  const q = grupo.find(x => (r -= peso(x)) < 0) || grupo.at(-1);
  E.oraculo.recentes = [...E.oraculo.recentes, q.id].slice(-10);
  salvar();
  return { q, inedito: !feito(q) };
}
