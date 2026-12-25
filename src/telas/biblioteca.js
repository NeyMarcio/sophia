/* Biblioteca e leitura de uma unidade. */
import { UID, doModulo } from '../nucleo/catalogo.js';
import { descobrir, pronta, registro, un } from '../nucleo/estudo.js';
import { salvar } from '../nucleo/progresso.js';
import { TelaCaso } from './casos.js';
import { nada, recorte } from './comum.js';
import { TelaFerramenta } from './ferramentas.js';
import { Livro } from './glossario.js';

export function biblioteca() {
  return `<h1>Biblioteca</h1><p class="intro">São ${CONTEUDO.modulos.length} módulos e ${CONTEUDO.unidades.length} unidades. Você pode seguir a ordem ou começar pelo que mais lhe interessa.</p><div class="atalhos"><button type="button" data-a="glossario">${ICO.biblioteca}Abrir o glossário<span id="gl-selo"></span></button></div>
  <div class="mods">${CONTEUDO.modulos
    .map(
      m =>
        `<section id="mod-${m.n}">${recorte(m.n, 3, 2.6, doModulo(m.n).length ? '' : 'breve')}<h2><span>${m.n}</span> ${m.t}</h2><ul class="unids">${m.u
          .map((t, i) => {
            const id = m.n + '.' + (i + 1);
            const u = UID[id],
              ok = u && pronta(u);
            return u
              ? `<li><a class="${ok ? 'feita' : ''}" href="#/unidade/${id}/${ok ? 0 : un(id).sec}"><span class="n">${id}</span><span class="t">${t}${ok ? '<span class="so-leitor">, concluída</span>' : ''}</span>${ok ? ICO.certo : ICO.seta}</a></li>`
              : `<li><span class="linha-b"><span class="n">${id}</span><span class="t">${t}</span></span></li>`;
          })
          .join('')}</ul></section>`
    )
    .join('')}</div>
  ${Livro.html()}`;
}
export function unidade(id, n) {
  const u = UID[id];
  if (!u) return nada();
  n = Math.min(Math.max(+n || 0, 0), u.secoes.length - 1);
  const e = un(id),
    s = u.secoes[n];
  const achou = descobrir(id, n);
  if (n > e.sec || achou) {
    registro(id).sec = Math.max(n, e.sec);
    salvar();
  }
  const mod = id.split('.')[0],
    antes = n ? `#/unidade/${id}/${n - 1}` : `#/biblioteca/${mod}`;
  const ab = u.abertura,
    fimSec = n === u.secoes.length - 1;
  const aber = `<fieldset class="ops"><legend class="enunciado">${ab.enunciado}</legend>${ab.ops.map((o, i) => `<label class="op"><input type="radio" name="ab" value="${i}" data-m="abertura" ${e.abertura === i ? 'checked' : ''}><span>${o.t}</span></label>`).join('')}</fieldset><p id="ab-ok" class="calib" role="status">${e.abertura !== null ? 'Escolha guardada. Vamos retomá-la na demonstração.' : ''}</p>`;
  const ret =
    e.abertura === null
      ? `<h3>E a sua escolha?</h3><p>Você ainda não respondeu ao <a href="#/unidade/${id}/0">problema de abertura</a>.</p>`
      : `<h3>A sua escolha no início</h3><div class="esc"><p class="tx">${ab.ops[e.abertura].t}</p><p>${ab.ops[e.abertura].r}</p></div>`;
  return `<div class="leitura"><nav class="etapas" aria-label="Etapas da unidade">${recorte(+id.split('.')[0], 4, 1.66)}<p class="sobre">Unidade ${id}</p><ol>${u.secoes.map((x, i) => `<li><a href="#/unidade/${id}/${i}" ${i === n ? 'aria-current="step"' : ''}>${x.t}</a></li>`).join('')}</ol><a class="ex" href="#/laboratorio/${id}">${ICO.laboratorio}Exercícios da unidade</a>${TelaFerramenta.daUnidade(id)}<a class="ex" href="#/biblioteca/${mod}">${ICO.biblioteca}Todas as unidades</a></nav>
  <article><a class="volta" href="${antes}" aria-label="Voltar para ${n ? u.secoes[n - 1].t : 'a Biblioteca'}">${ICO.seta}${n ? u.secoes[n - 1].t : 'Biblioteca'}</a><p class="sobre">${u.titulo}</p><h1>${s.t}</h1>${n === 0 ? `<p>Ao terminar esta unidade, você deverá conseguir:</p><ul>${u.objetivos.map(o => `<li>${o}</li>`).join('')}</ul>` : ''}${s.h.replace('<!--ABERTURA-->', aber).replace('<!--RETORNO-ABERTURA-->', ret)}
  <div class="acoes">${fimSec ? `<button type="button" class="bt" data-a="concluir" data-u="${id}">${e.conceito ? 'Ir para os exercícios' : 'Concluir leitura e praticar'}</button>` : `<a class="bt" href="#/unidade/${id}/${n + 1}">Continuar: ${u.secoes[n + 1].t}</a>`}<a class="bt2" href="${antes}">${n ? 'Voltar' : 'Voltar à Biblioteca'}</a></div>${fimSec ? TelaCaso.aviso(id) : ''}</article></div>`;
}
