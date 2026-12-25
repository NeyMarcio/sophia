/* O que já foi estudado: leitura, respostas, palavras e conclusão de unidades. */
import { DIA } from './catalogo.js';
import { E, contar } from './progresso.js';

/* Ler não cria nada. Só registro(id) abre um espaço para a unidade no progresso. */
const VAZIA = Object.freeze({ conceito: null, sec: 0, abertura: null });
export const un = id => E.unidades[id] || VAZIA,
  registro = id => (E.unidades[id] ||= { ...VAZIA });
/* Descobre as palavras de uma etapa ou, sem n, da unidade inteira. */
export function descobrir(id, n) {
  const achou = [];
  for (const p in PALAVRAS)
    if (!E.palavras[p] && (n === undefined ? PALAVRAS[p][0].startsWith(id + '/') : PALAVRAS[p][0] === id + '/' + n)) {
      E.palavras[p] = 1;
      achou.push(p);
    }
  if (achou.length) contar('descobriu', achou);
  return achou.length > 0;
}
/* Respostas por exercício. O índice é refeito só quando o histórico muda. */
const porQuestao = { lista: null, n: 0, mapa: null };
export function tent(id) {
  const l = E.tentativas,
    p = porQuestao;
  if (p.lista !== l || p.n !== l.length) {
    p.lista = l;
    p.n = l.length;
    p.mapa = Map.groupBy ? Map.groupBy(l, t => t.q) : l.reduce((m, t) => m.set(t.q, [...(m.get(t.q) || []), t]), new Map());
  }
  return p.mapa.get(id) || [];
}
/* Uma resposta com data adiante, de quando o relógio do aparelho estava errado, não esconde as que vieram depois. */
export const noFuturo = t => t.t > Date.now() + DIA;
export const ultima = id =>
  tent(id)
    .filter(t => !noFuturo(t))
    .at(-1) || tent(id).at(-1);
export const feito = q => (q.tipo === 'escrita' ? !!(E.escritos[q.id] || []).length : tent(q.id).length > 0);
/* Um acerto conta se o mesmo exercício não foi errado antes no mesmo dia: a resposta acabou de ser vista. Vale para o que foi respondido desde REGRA_DIA. */
const REGRA_DIA = Date.UTC(2026, 11, 24, 22),
  dia = t => new Date(t).toDateString();
export const conta = t => t.ok1 && (t.t < REGRA_DIA || !tent(t.q).some(p => !p.ok1 && p.t < t.t && dia(p.t) === dia(t.t)));
/* Unidade concluída: leitura feita e dois exercícios certos de primeira. Quem já fez todos também conclui. */
export const certasDe = u => u.exercicios.filter(q => q.tipo !== 'escrita' && tent(q.id).some(conta)).length;
export const pronta = u => !!un(u.id).conceito && (certasDe(u) >= 2 || u.exercicios.every(q => q.oraculo || feito(q)));
export const falta = u => {
  const n = Math.max(0, 2 - certasDe(u));
  return n ? `${n === 1 ? 'Falta 1 acerto' : 'Faltam 2 acertos'} de primeira` : 'Falta a leitura';
};
export const situacao = u =>
  pronta(u) ? 'Concluída' : un(u.id).conceito ? 'Lida' : un(u.id).sec || un(u.id).abertura !== null ? 'Em leitura' : 'A estudar';
/* Próximo passo em uma unidade: rótulo, endereço e detalhe. */
export function passo(u) {
  const e = un(u.id),
    l = u.exercicios.filter(q => !q.oraculo),
    n = l.filter(feito).length;
  const ok = pronta(u);
  return !e.conceito
    ? [
        e.sec || e.abertura !== null ? 'Continuar a leitura' : 'Começar',
        `#/unidade/${u.id}/${e.sec}`,
        `Etapa ${e.sec + 1} de ${u.secoes.length}`
      ]
    : n < l.length
      ? [
          ok ? 'Treinar mais' : n ? 'Continuar os exercícios' : 'Fazer os exercícios',
          `#/exercicio/${l.find(q => !feito(q)).id}`,
          ok ? 'Concluída' : falta(u)
        ]
      : ['Rever a unidade', `#/unidade/${u.id}/0`, 'Concluída'];
}
export function seguinte() {
  const us = CONTEUDO.unidades,
    u = us.find(u => un(u.id).conceito && !pronta(u)) || us.find(u => !pronta(u)) || us.at(-1),
    [r, a, d] = passo(u);
  return { u, r, a, d };
}
