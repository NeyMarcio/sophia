/* Peças usadas em mais de uma tela. */
import { feito, un } from '../nucleo/estudo.js';
import { plural } from '../nucleo/texto.js';
import { Olhar } from '../visual/olhar.js';

/* Recorte da ilustração em volta do lugar do módulo. z: largura da imagem em relação à moldura. */
export function recorte(n, z, prop, classe = '') {
  const [x, y] = LUGAR[n - 1],
    p = (c, v) => Math.min(100, Math.max(0, ((c * v - 0.5) / (v - 1)) * 100)).toFixed(1) + '%';
  return `<div class="recorte ${classe}" aria-hidden="true" style="--z:${z * 100}%;--x:${p(x / 900, z)};--y:${p(y / 600, (z / 1.5) * prop)}"></div>`;
}
/* ---------- Mapa ---------- */
/* Lugar de cada módulo no mapa, em um quadro de 900 x 600, e nome curto da placa. */
export const LUGAR = [
  [184, 314, 'Fundamentos'],
  [397, 390, 'Bases econômicas'],
  [683, 412, 'Contabilidade'],
  [758, 276, 'Finanças'],
  [552, 292, 'Mercado'],
  [390, 239, 'Estratégia'],
  [215, 164, 'Marketing'],
  [378, 128, 'Operações'],
  [523, 165, 'Pessoas'],
  [689, 98, 'Novos negócios']
];
/* Entrada para o Oráculo no fim do Laboratório. */
export function portal(qs, onde = '') {
  const l = qs.filter(q => q.oraculo),
    livres = l.filter(q => (q.liga || [q.unidade]).every(u => un(u).conceito)),
    ined = livres.filter(q => !feito(q)).length,
    tem = CONTEUDO.unidades.some(u => un(u.id).conceito),
    de = onde ? ' ' + onde : '';
  const tx = !livres.length
    ? `${plural(l.length, 'desafio', 'desafios')}${de} ${l.length === 1 ? 'espera' : 'esperam'} por você. ${onde ? 'Conclua a leitura desta unidade para que comecem a aparecer.' : 'Conclua a leitura de uma unidade para liberar os primeiros.'}`
    : ined
      ? `${plural(ined, 'desafio inédito', 'desafios inéditos')}${de} que você não encontra no Laboratório. O assunto só é revelado depois da resposta.`
      : `Você já respondeu aos desafios${de} liberados até agora. Eles podem voltar no sorteio.`;
  return `<section class="portal"><span class="selo-olho" aria-hidden="true">${Olhar.svg()}</span><div><h2>O Oráculo guarda outras perguntas</h2><p>${tx}</p></div>${tem ? `<a class="bt" href="#/oraculo">Consultar o Oráculo${ICO.seta}</a>` : ''}</section>`;
}
export function nada() {
  return `<h1>Página não encontrada</h1><a class="bt" href="#/agora">Voltar ao mapa</a>`;
}
