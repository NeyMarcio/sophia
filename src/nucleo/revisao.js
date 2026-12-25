/* Quando cada exercício volta. */
import { Caso } from './casos.js';
import { DIA, QS } from './catalogo.js';
import { conta, ultima, noFuturo } from './estudo.js';

export function prazo(t) {
  return t.t + DIA * (t.ok1 && !conta(t) ? 1 : t.ok1 ? (t.conf === 3 ? 21 : 7) : t.conf === 3 ? 1 : 3);
}
export function pendentes(agora = Date.now()) {
  const mais = new Set(Caso.reforco());
  return QS.map(q => [q, ultima(q.id)])
    .filter(([q, t]) => t && (prazo(t) <= agora || noFuturo(t) || mais.has(q.id)))
    .sort((a, b) => a[1].ok1 - b[1].ok1 || b[1].conf - a[1].conf)
    .map(x => x[0]);
}
