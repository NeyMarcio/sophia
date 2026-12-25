/* Índices do conteúdo: exercícios e unidades pelo código. */
export const QS = CONTEUDO.unidades.flatMap(u => u.exercicios.map(q => ({ ...q, unidade: u.id })));
/* Sem protótipo: um código estranho, como "constructor", não encontra nada. */
const indice = pares => Object.assign(Object.create(null), Object.fromEntries(pares));
export const QID = indice(QS.map(q => [q.id, q])),
  UID = indice(CONTEUDO.unidades.map(u => [u.id, u]));
export const doModulo = n => CONTEUDO.unidades.filter(u => +u.id.split('.')[0] === n);
export const CHAVE = 'sophia.progresso.v1',
  DIA = 864e5;
