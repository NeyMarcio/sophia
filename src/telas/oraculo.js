/* Oráculo: o templo, a escolha do sorteio e o desafio. */
import { un } from '../nucleo/estudo.js';
import { X, comecar, porta } from '../nucleo/exercicio.js';
import { E } from '../nucleo/progresso.js';
import { elegiveis, sortear } from '../nucleo/sorteio.js';
import { telaExercicio } from './exercicio.js';
import { Olhar } from '../visual/olhar.js';

/* Cenário do Oráculo: interior de um templo, nas cores da cerâmica grega. */
const CENARIO = (() => {
  const coluna = c => `<div class="coluna ${c}"><i class="capitel"></i><i class="fuste"></i><i class="base"></i></div>`;
  const greca = Array.from({ length: 5 }, (_, i) => `<path class="risco" d="M${41 + i * 24} 134h16v-12h-9v5m9 7"/>`).join('');
  const fogo =
    l => `<div class="braseiro ${l}"><i class="clarao"></i><svg viewBox="0 0 200 340"><g class="chama"><path fill="#C2491D" d="M100 8C112 44 146 58 142 96C140 112 124 118 100 118S60 112 58 96C55 66 92 52 100 8Z"/></g><g class="chama c2"><path fill="#F0943C" d="M104 40C108 62 130 74 126 98C122 112 114 116 100 116S78 112 75 98C72 80 98 70 104 40Z"/></g><g class="chama c3"><path fill="#FBE3A2" d="M99 72C102 84 114 90 112 104C110 113 106 116 100 116S90 113 88 104C87 94 97 88 99 72Z"/></g>
    <circle class="alca" cx="26" cy="106" r="11"/><circle class="alca" cx="174" cy="106" r="11"/><path class="terra" d="M22 114H178V123H172C170 152 142 170 100 170S30 152 28 123H22Z"/>${greca}<path class="terra" d="M44 150L30 310H41L60 158ZM156 150L170 310H159L140 158ZM95 166H105L104 310H96Z"/><path class="barra-t" d="M37 222H163M33 266H167"/><path class="terra" d="M22 310h26l3 10h-32zM152 310h26l3 10h-32zM87 310h26l3 10h-32zM8 324H192V334H8Z"/></svg></div>`;
  return `<div class="cenario" aria-hidden="true"><i class="entablamento"></i>${coluna('fundo esq')}${coluna('fundo dir')}${coluna('esq')}${coluna('dir')}${fogo('esq')}${fogo('dir')}${Array.from({ length: 14 }, (_, i) => `<i class="fagulha" style="left:${(i % 2 ? 78 : 12) + ((i * 37) % 11)}%;animation-delay:${(-i * 1.37).toFixed(2)}s;animation-duration:${6 + (i % 5)}s"></i>`).join('')}</div>`;
})();
const RAIOS = `<svg class="raios" viewBox="-200 -200 400 400"><g>${Array.from({ length: 48 }, (_, i) => `<path transform="rotate(${i * 7.5})" d="M-2.6-132L0-${i % 4 === 0 ? 196 : i % 2 ? 158 : 176}L2.6-132Z"/>`).join('')}</g></svg>`;
export function novoDesafio() {
  const r = sortear(E.oraculo.modo);
  if (r.vazio) porta({ vazio: r.vazio });
  else comecar(r.q, 'oraculo', { inedito: r.inedito, nova: true });
}
export function oraculo() {
  if (!X || X.origem !== 'oraculo') porta();
  if (!X.porta) {
    const nova = X.nova,
      reage = X.reage;
    X.nova = X.reage = false;
    const humor = X.fase === 'dica' ? 'erro' : X.fase === 'retorno' ? (X.ok2 || X.ok1 ? 'acerto' : 'erro') : '';
    return `${CENARIO}<div class="exer desafio${nova ? ' surge' : ''}"><div class="selo-olho" aria-hidden="true">${Olhar.svg(humor, reage)}</div><h1 class="so-leitor">Oráculo</h1>${telaExercicio()}</div>`;
  }
  const m = E.oraculo.modo,
    livre = elegiveis('misto').length,
    u = CONTEUDO.unidades.find(u => !un(u.id).conceito);
  const msg = {
    ineditos: 'Você já respondeu a todos os desafios disponíveis. Novos aparecem quando você estuda outra unidade.',
    respondidos: 'Você ainda não respondeu a nenhum exercício. Comece por um inédito.'
  }[X.vazio];
  return `${CENARIO}<div class="limiar"><div class="grande-olho" aria-hidden="true">${RAIOS}${Olhar.svg()}</div><h1>Oráculo</h1>${
    livre
      ? `<p class="convite">Uma pergunta sorteada entre os assuntos que você já estudou. O tema só é revelado depois da resposta.</p>
      <fieldset class="sorte"><legend class="so-leitor">O que você quer enfrentar?</legend>${[
        ['misto', 'Misto', 'O que vier'],
        ['ineditos', 'Inéditos', 'Só novas'],
        ['respondidos', 'Já respondidos', 'Erros aparecem mais']
      ]
        .map(
          ([k, t, d]) =>
            `<label><input type="radio" name="modo" value="${k}" data-m="modo" ${m === k ? 'checked' : ''}><span><b>${t}</b><span>${d}</span></span><em>${elegiveis(k).length}</em></label>`
        )
        .join('')}</fieldset>
      <p class="erro" role="alert">${msg || ''}</p><button type="button" class="bt" data-a="sortear">Consultar o Oráculo ${ICO.seta}</button>`
      : `<p class="convite">O Oráculo só pergunta sobre o que você já estudou. Conclua a leitura de uma unidade para receber desafios.</p><a class="bt" href="#/unidade/${u.id}/${un(u.id).sec}">Ir para a unidade ${u.id} ${ICO.seta}</a>`
  }</div>`;
}
