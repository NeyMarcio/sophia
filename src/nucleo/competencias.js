/* Situação de cada competência: o que as corujas da tela Progresso mostram. */
import { DIA, QS } from './catalogo.js';
import { conta, feito, tent, un } from './estudo.js';

export function competencias() {
  return Object.entries(CONTEUDO.competencias).map(([k, nome]) => {
    const qs = QS.filter(q => q.comp === k && q.tipo !== 'escrita'),
      certas = qs.filter(q => tent(q.id).some(conta)),
      feitas = qs.filter(feito);
    const longe = certas.some(q => {
      const c = un(q.unidade).conceito;
      return c && tent(q.id).some(t => t.t - c >= 14 * DIA && conta(t));
    });
    const datas = qs
        .map(q => un(q.unidade).conceito)
        .filter(Boolean)
        .map(c => c + 14 * DIA),
      dia = datas.length ? Math.min(...datas) : 0;
    const st = !qs.length
      ? 'Sem questões ainda'
      : certas.length >= 2 && longe
        ? 'Consolidada'
        : certas.length
          ? 'Em formação'
          : feitas.length
            ? 'Precisa de reforço'
            : 'Sem evidência';
    return { k, nome, st, total: qs.length, n: certas.length, longe, dia };
  });
}
