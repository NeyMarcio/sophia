/* Laboratório: exercícios por módulo e por unidade. */
import { QS, UID, doModulo } from '../nucleo/catalogo.js';
import { falta, feito, pronta, seguinte, ultima, un } from '../nucleo/estudo.js';
import { TelaCaso } from './casos.js';
import { portal, recorte } from './comum.js';

const marca = q => {
  const t = ultima(q.id);
  return q.tipo === 'escrita'
    ? feito(q)
      ? ['escrita-m', 'Respondido']
      : ['', 'A fazer']
    : !t
      ? ['', 'A fazer']
      : t.ok1
        ? ['solida', 'Raciocínio sólido']
        : ['revisar-m', 'Vale rever'];
};
export function laboratorio(id) {
  const u = UID[id],
    comuns = u => u.exercicios.filter(q => !q.oraculo);
  if (!u) {
    const s = seguinte(),
      l = comuns(s.u),
      prox = l.find(q => !feito(q)) || l[0],
      ini = l.some(feito);
    return `<h1>Laboratório</h1><p class="intro">Responda sem consultar. Você tem duas tentativas, com uma dica entre elas. O registro considera a primeira.</p>
    <a class="bt seguir lab-ir" href="#/exercicio/${prox.id}"><span><b>${ini ? 'Continuar praticando' : 'Praticar agora'}</b><span>${s.u.id} ${s.u.titulo}</span></span>${ICO.seta}</a>
    <p class="legenda"><span><i class="m solida"></i>Raciocínio sólido</span><span><i class="m revisar-m"></i>Vale rever</span><span><i class="m escrita-m"></i>Resposta escrita</span><span><i class="m"></i>A fazer</span></p>
    ${CONTEUDO.modulos
      .filter(m => doModulo(m.n).length)
      .map(
        m =>
          `<section class="bancada">${recorte(m.n, 3.4, 1.05)}<div><h2><span>${m.n}</span> ${m.t}</h2><ol>${doModulo(m.n)
            .map(u => {
              const l = comuns(u),
                n = l.filter(feito).length;
              return `<li><a href="#/laboratorio/${u.id}"><span class="n">${u.id}</span><span class="t">${u.titulo}</span><span class="marcas" aria-hidden="true">${l.map(q => `<i class="m ${marca(q)[0]}"></i>`).join('')}</span><span class="st">${n === l.length ? 'Completo' : n ? `${n} de ${l.length} feitos` : `${l.length} exercícios`}</span></a></li>`;
            })
            .join('')}</ol></div></section>`
      )
      .join('')}
    ${portal(QS)}`;
  }
  const nome = { escolha: 'Escolha comentada', calculo: 'Cálculo', ordem: 'Ordenar', escrita: 'Resposta escrita' };
  const l = comuns(u),
    prox = l.find(q => !feito(q)),
    n = l.filter(feito).length;
  return `<p class="sobre"><a href="#/laboratorio">Laboratório</a> · Unidade ${u.id}</p><h1>${u.titulo}</h1>${un(id).conceito ? '' : `<p class="intro">Você ainda não concluiu a leitura desta unidade. Pode praticar mesmo assim, ou <a href="#/unidade/${id}/${un(id).sec}">ler primeiro</a>.</p>`}
  <div class="lab-topo"><p><strong>${n} de ${l.length}</strong> exercícios feitos<span class="meta">${pronta(u) ? 'Unidade concluída. Os outros exercícios são treino.' : un(id).conceito ? `${falta(u)} para concluir a unidade` : 'Leia a unidade e acerte dois de primeira para concluí-la'}</span></p>${prox ? `<a class="bt" href="#/exercicio/${prox.id}">${n ? 'Continuar' : 'Começar'}: exercício ${l.indexOf(prox) + 1}${ICO.seta}</a>` : `<a class="bt" href="#/oraculo">Ir ao Oráculo${ICO.seta}</a>`}</div>
  <ol class="fichas">${l
    .map((q, i) => {
      const [c, tx] = marca(q);
      return `<li><a class="${c}" href="#/exercicio/${q.id}"><span class="num-ex">${i + 1}</span><span class="corpo"><span class="tp">${ICO[q.tipo]}${nome[q.tipo]}</span><span class="en">${q.tipo === 'calculo' ? q.titulo || 'Problema com números sorteados' : q.enunciado}</span></span><span class="st">${tx}</span></a></li>`;
    })
    .join('')}</ol>${TelaCaso.aviso(id)}${portal(
    QS.filter(q => q.unidade === id),
    'desta unidade'
  )}`;
}
