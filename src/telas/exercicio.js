/* Tela de um exercício, usada pelo Laboratório, pelas Revisões e pelo Oráculo. */
import { Caso } from '../nucleo/casos.js';
import { QID, UID } from '../nucleo/catalogo.js';
import { conta, un } from '../nucleo/estudo.js';
import { X, comUnidade, comecar, responder } from '../nucleo/exercicio.js';
import { pendentes } from '../nucleo/revisao.js';
import { esc } from '../nucleo/texto.js';
import { nada } from './comum.js';
import { pintar } from './tela.js';
import { Passagem } from '../visual/transicao.js';

const CONF = { 1: 'baixa', 2: 'média', 3: 'alta' };
/* ---------- Telas ---------- */
const msgErro = q => {
  const v = X.primeira,
    e = q.erros.find(([f]) => Math.abs(f(X.vars) - v) < 0.0051);
  return e ? e[1] : 'O resultado não corresponde a um erro típico. Compare seu cálculo com a resolução.';
};
export function telaExercicio() {
  const q = X.q,
    u = UID[q.unidade],
    fim = X.fase === 'retorno',
    oculto = X.origem === 'oraculo' && !fim && q.tipo !== 'escrita';
  let h = `<p class="sobre">${X.origem === 'oraculo' ? (X.inedito ? 'Desafio inédito' : 'Já respondido antes') : X.origem === 'revisao' ? 'Revisão' : `Exercício ${u.exercicios.filter(x => !x.oraculo).findIndex(x => x.id === q.id) + 1} de ${u.exercicios.filter(x => !x.oraculo).length}`}${oculto || X.origem === 'unidade' ? '' : ' · ' + (q.liga || [q.unidade]).map(i => esc(UID[i].titulo)).join(' + ')}</p>
  <h2 class="enunciado"${X.origem === 'oraculo' ? '' : ' role="heading" aria-level="1"'}>${q.tipo === 'calculo' ? q.enunciado(X.vars) : q.enunciado}</h2>`;
  if (q.tipo === 'escrita') return h + telaEscrita(q);
  if (X.fase === 'dica')
    h += `<div class="aviso" id="resultado" tabindex="-1"><strong class="rever">Vale rever.</strong> ${q.dica} <span>Tente mais uma vez.</span></div>`;
  if (!fim) {
    if (q.tipo === 'escolha')
      h += `<fieldset class="ops"><legend class="so-leitor">Alternativas</legend>${X.ordem
        .map(i => {
          const usada = X.fase === 'dica' && X.primeira === i;
          return `<label class="op${usada ? ' usada' : ''}"><input type="radio" name="op" value="${i}" data-m="sel" ${X.sel === i ? 'checked' : ''} ${usada ? 'disabled' : ''}><span>${q.ops[i].t}${usada ? ' <em>(primeira tentativa)</em>' : ''}</span></label>`;
        })
        .join('')}</fieldset>`;
    if (q.tipo === 'calculo')
      h += `<label class="campo">${q.rotulo || 'Sua resposta, em reais'}<input id="valor" inputmode="decimal" autocomplete="off" value="${esc(X.valor)}" data-m="valor"></label>`;
    if (q.tipo === 'ordem')
      h += `<ol class="ordem">${X.ordem.map((v, i) => `<li><span>${q.itens[v][0]}</span><span class="setas"><button type="button" data-a="sobe" data-i="${i}" id="s${v}" ${i ? '' : 'disabled'} aria-label="Subir: ${esc(q.itens[v][0])}">↑</button><button type="button" data-a="desce" data-i="${i}" id="d${v}" ${i < X.ordem.length - 1 ? '' : 'disabled'} aria-label="Descer: ${esc(q.itens[v][0])}">↓</button></span></li>`).join('')}</ol>`;
    if (X.fase === 'responder')
      h += `<div class="pe"><fieldset class="nivel"><legend>Qual é a sua confiança?</legend>${[1, 2, 3].map(n => `<label><input type="radio" name="conf" value="${n}" data-m="conf" ${X.conf === n ? 'checked' : ''}><span>${CONF[n][0].toUpperCase() + CONF[n].slice(1)}</span></label>`).join('')}</fieldset>`;
    else h += '<div class="pe">';
    return (
      h +
      `<p class="erro" id="erro" role="alert">${X.erro}</p>${X.origem === 'oraculo' && X.fase === 'responder' ? '<button type="button" class="bt2" data-a="sortear">Sortear outra</button>' : ''}<button type="button" class="bt" data-a="confirmar">Responder ${ICO.seta}</button></div>`
    );
  }
  /* Retorno */
  const cal =
    X.ok1 && !conta(X.reg)
      ? 'Você errou este exercício hoje, então este acerto fica como treino. Acerte de novo a partir de amanhã para ele contar.'
      : X.ok1
        ? X.conf === 3
          ? 'Você acertou e sabia que sabia. A questão volta mais tarde.'
          : 'Você acertou, mas sem muita certeza. A questão volta em cerca de uma semana.'
        : X.conf === 3
          ? 'Você tinha confiança alta. Este é o erro que mais ensina: a questão volta amanhã.'
          : 'Você já desconfiava da resposta. A questão volta em alguns dias.';
  h += `<div class="retorno" id="resultado" tabindex="-1"><h3 class="${X.ok1 ? 'solido' : 'rever'}">${X.ok1 ? 'Raciocínio sólido' : X.ok2 ? 'Vale rever: você chegou lá na segunda tentativa' : 'Vale rever'}</h3>`;
  if (q.tipo === 'escolha') {
    const f = q.ops.findIndex(o => o.forte),
      bloco = (i, r) =>
        `<div class="esc"><p class="rot">${r}</p><p class="tx">${q.ops[i].t}</p><p>${q.ops[i].d}</p><p><strong>Consequência:</strong> ${q.ops[i].c}</p></div>`;
    h += X.ok1
      ? bloco(f, 'Sua escolha')
      : bloco(X.primeira, 'Sua primeira escolha') +
        (X.ok2 ? '' : bloco(X.segunda, 'Sua segunda escolha')) +
        bloco(f, X.ok2 ? 'Sua segunda escolha, a mais forte' : 'A mais forte');
    h += `<p><strong>Comparação:</strong> ${q.comp_txt}</p>`;
    const resto = q.ops.map((_, i) => i).filter(i => i !== f && i !== X.primeira && i !== X.segunda);
    if (resto.length)
      h += `<details><summary>Ver as outras alternativas</summary>${resto.map(i => bloco(i, 'Alternativa')).join('')}</details>`;
  } else if (q.tipo === 'calculo') {
    if (!X.ok1) h += `<p><strong>Sua primeira resposta, ${comUnidade(q, X.primeira)}:</strong> ${msgErro(q)}</p>`;
    h += `<p><strong>Resolução:</strong> ${q.resolucao(X.vars)}</p>`;
  } else
    h +=
      (X.ok1
        ? ''
        : `<details><summary>Ver a sua primeira ordem</summary><ol>${X.primeira.map(i => `<li>${q.itens[i][0]}</li>`).join('')}</ol></details>`) +
      `<p>Uma ordem bem justificada:</p><ol class="just">${q.itens.map(i => `<li><strong>${i[0]}</strong> ${i[1]}</li>`).join('')}</ol>`;
  h += `<p class="principio">${q.principio}</p><p class="calib">${cal}</p></div>`;
  return (
    h +
    (X.concluiu
      ? `<p class="conclui">${ICO.certo}Unidade ${u.id} concluída. ${Caso.abriu(u.id).length ? `Caso liberado: ${Caso.abriu(u.id).join(', ')}.` : 'Os outros exercícios são treino.'}</p>`
      : '') +
    `<div class="acoes">${proximo()}<a class="bt2" href="#/unidade/${q.unidade}/${u.secoes.findIndex(s => s.id === q.secao)}">Reler: ${u.secoes.find(s => s.id === q.secao).t}</a></div>`
  );
}
function proximo() {
  const q = X.q,
    u = UID[q.unidade];
  if (X.origem === 'oraculo')
    return `<button type="button" class="bt" data-a="sortear">Outra pergunta ${ICO.seta}</button><button type="button" class="bt2" data-a="limiar">Mudar o sorteio</button>`;
  if (X.origem === 'revisao')
    return pendentes().length
      ? `<button type="button" class="bt" data-a="revisar">Próxima revisão</button>`
      : `<a class="bt" href="#/agora">Revisões concluídas</a>`;
  const l = u.exercicios.filter(x => !x.oraculo),
    p = l[l.findIndex(x => x.id === q.id) + 1];
  const v = X.concluiu && CONTEUDO.unidades[CONTEUDO.unidades.indexOf(u) + 1];
  return p
    ? `<a class="bt" href="#/exercicio/${p.id}">Próximo exercício</a>${v && !un(v.id).conceito ? `<a class="bt2" href="#/unidade/${v.id}/${un(v.id).sec}">Próxima unidade: ${v.id}</a>` : ''}`
    : un(u.id).conceito
      ? (() => {
          const n = CONTEUDO.unidades[CONTEUDO.unidades.indexOf(u) + 1];
          return (
            (n && !un(n.id).conceito ? `<a class="bt" href="#/unidade/${n.id}/${un(n.id).sec}">Próxima unidade: ${n.titulo}</a>` : '') +
            `<a class="${n && !un(n.id).conceito ? 'bt2' : 'bt'}" href="#/oraculo">Ir ao Oráculo</a>`
          );
        })()
      : `<a class="bt" href="#/unidade/${u.id}/${un(u.id).sec}">Voltar à unidade</a>`;
}
function telaEscrita(q) {
  if (X.fase !== 'retorno')
    return `<label class="campo largo">Sua resposta<textarea id="texto" rows="9" data-m="texto">${esc(X.texto)}</textarea></label>${X.retomado ? '<p class="calib">Continuando do seu rascunho.</p>' : ''}<p class="erro" id="erro" role="alert">${X.erro}</p><button type="button" class="bt" data-a="escrever">Comparar com a referência</button>`;
  return `<div class="retorno" id="resultado" tabindex="-1"><h3>Compare as duas respostas</h3><div class="duas"><div class="esc"><p class="rot">A sua</p><p class="pre">${esc(X.texto)}</p></div><div class="esc"><p class="rot">Uma referência</p><p>${q.referencia}</p></div></div>
  <fieldset class="crit"><legend>O que a sua resposta já faz?</legend>${q.criterios.map((c, i) => `<label><input type="checkbox" value="${i}" data-m="crit" ${X.crit.includes(i) ? 'checked' : ''}><span>${c}</span></label>`).join('')}</fieldset>
  <p class="principio">${q.principio}</p><p class="calib">Sua resposta foi guardada em Progresso. A autoavaliação não conta para as competências.</p></div><div class="acoes">${proximo()}<button type="button" class="bt2" data-a="reescrever">Reescrever minha resposta</button></div>`;
}
export function troca(i, d, l) {
  const alt = () => X.ordem.map(v => [v, document.getElementById('s' + v).closest('li')]),
    antes = new Map(alt().map(([v, e]) => [v, e.getBoundingClientRect().top]));
  const v = X.ordem[i];
  [X.ordem[i], X.ordem[i + d]] = [X.ordem[i + d], v];
  pintar(l + v);
  if (document.activeElement.id !== l + v) document.getElementById((l === 's' ? 'd' : 's') + v)?.focus();
  alt().forEach(([v, e]) => {
    const y = antes.get(v) - e.getBoundingClientRect().top;
    if (y) Passagem.move(e, { transform: [`translateY(${y}px)`, 'none'] }, 300);
  });
}
export function exercicio(id) {
  const q = Object.hasOwn(QID, id || '') && QID[id];
  if (!q || q.oraculo) return nada();
  if (!X || X.q.id !== id || X.origem !== 'unidade') comecar(q, 'unidade');
  return `<div class="exer quadro">${telaExercicio()}</div>`;
}
export function revisar() {
  if (!X || X.origem !== 'revisao') {
    const p = pendentes();
    if (!p.length)
      return `<h1>Revisões</h1><p>Nenhuma questão para revisar agora. As questões voltam com o tempo, conforme suas respostas.</p><a class="bt" href="#/agora">Voltar ao mapa</a>`;
    comecar(p[0], 'revisao');
  }
  return `<div class="exer quadro">${telaExercicio()}</div>`;
}

export const confirmar = () => pintar(responder());
