/* O que envolve todas as telas: menu, aviso e desenho. As telas se registram em T, e assim nenhuma precisa conhecer as outras. */
import { Arquivo, E, avisoInicial } from '../nucleo/progresso.js';
import { pendentes } from '../nucleo/revisao.js';
import { rota } from '../rota.js';
import { Livro } from './glossario.js';
import { Fundo } from '../visual/fundo.js';
import { Olhar } from '../visual/olhar.js';
import { Passagem } from '../visual/transicao.js';

export const T = {};
/* ---------- Desenho e eventos ---------- */
const NAV = [
  ['agora', 'Mapa'],
  ['biblioteca', 'Biblioteca'],
  ['laboratorio', 'Laboratório'],
  ...(CASOS.length ? [['casos', 'Casos']] : []),
  ['ferramentas', 'Ferramentas'],
  ['oraculo', 'Oráculo'],
  ['arete', 'Progresso']
];
export const PAI = { unidade: 'biblioteca', exercicio: 'laboratorio', caso: 'casos', ferramenta: 'ferramentas', revisar: '' };
/* Menu e ferramentas do topo. */
export function barra(at) {
  const fio = document.querySelector('#nav .fio')?.getBoundingClientRect();
  document.getElementById('nav').innerHTML = NAV.map(
    ([k, t]) => `<a href="#/${k}" ${at === k ? 'aria-current="page"' : ''}>${ICO[k]}${t}${at === k ? '<i class="fio"></i>' : ''}</a>`
  ).join('');
  {
    const n = document.getElementById('nav'),
      a = n.querySelector('[aria-current]');
    if (a && n.scrollWidth > n.clientWidth) n.scrollLeft = a.offsetLeft - n.offsetLeft - (n.clientWidth - a.offsetWidth) / 2;
  }
  Passagem.traco(fio);
  const np = pendentes().length,
    tm = E.tema === 'claro' ? 'Modo escuro' : 'Modo claro';
  document.getElementById('ferramentas').innerHTML =
    `<a href="#/revisar" title="Revisões">${ICO.revisoes}<span class="txt">Revisões</span>${np ? `<b>${np}</b>` : ''}</a><button type="button" data-a="tema" aria-label="${tm}" title="${tm}">${E.tema === 'claro' ? ICO.lua : ICO.sol}</button>`;
}
/* Faixa no alto: progresso que não pôde ser lido ou que não está sendo salvo. Aparece na hora em que a gravação falha. */
export function avisar() {
  const av = document.getElementById('aviso'),
    falhou = !Arquivo.ok,
    tx = falhou
      ? 'Seu progresso não está sendo salvo: o navegador está sem espaço ou não permite salvar aqui. Salve uma cópia para não perder o que fez.'
      : avisoInicial;
  if (av.dataset.tx === tx) return;
  av.dataset.tx = tx;
  av.hidden = !tx;
  av.textContent = tx;
  av.className = falhou ? 'falha' : '';
  if (falhou) {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.a = 'copiar';
    b.textContent = 'Salvar uma cópia';
    av.append(b);
  }
}
export function pintar(foco) {
  const [r, ...a] = rota(),
    tela = Object.hasOwn(T, r) && r !== 'nada' ? r : 'nada',
    at = PAI[tela] || tela;
  document.documentElement.dataset.tema = E.tema;
  document.documentElement.dataset.lugar = tela;
  barra(at);
  const m = document.getElementById('main');
  m.className = tela;
  m.innerHTML = T[tela](...a);
  if (tela === 'biblioteca') Livro.montar();
  Olhar.acordar();
  Fundo.atualizar();
  avisar();
  document.title = (m.querySelector('h1, h2')?.textContent.slice(0, 60) || 'SOPHIA') + ' · SOPHIA';
  if (foco === 'resultado' && tela === 'oraculo') {
    Passagem.resposta();
    document.getElementById(foco)?.focus({ preventScroll: true });
    return scrollTo(0, 0);
  } /* o olho reage no alto da tela */
  if (foco) document.getElementById(foco)?.focus();
  if (foco === 'resultado') document.getElementById(foco)?.scrollIntoView({ block: 'nearest' });
  if (foco === 'resultado') Passagem.resposta();
  else if (foco === 'erro') Passagem.erro();
}
