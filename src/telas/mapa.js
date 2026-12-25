/* Mapa: a tela inicial e a janela de cada módulo. */
import { Caso } from '../nucleo/casos.js';
import { doModulo } from '../nucleo/catalogo.js';
import { falta, feito, passo, pronta, seguinte, situacao, un } from '../nucleo/estudo.js';
import { pendentes } from '../nucleo/revisao.js';
import { plural } from '../nucleo/texto.js';
import { LUGAR, recorte } from './comum.js';
import { SOL } from '../visual/ornamentos.js';

export function agora() {
  const p = pendentes().length,
    us = CONTEUDO.unidades,
    tem = us.some(u => un(u.id).conceito),
    s = seguinte(),
    n = us.filter(pronta).length,
    fim = n === us.length,
    onde = fim ? 0 : +s.u.id.split('.')[0];
  const pino = (m, i) => {
    const l = doModulo(i + 1),
      ok = l.length && l.every(pronta),
      c = !l.length ? 'breve' : i + 1 === onde ? 'atual' : ok ? 'pronto' : 'aberto',
      [x, y, nome] = LUGAR[i];
    return `<button type="button" class="pino ${c}" data-a="modulo" data-n="${i + 1}" style="left:${x / 9}%;top:${y / 6}%"><span class="so-leitor">Módulo </span><span class="disco">${i + 1}</span>${ok ? `<span class="selo">${ICO.certo}</span>` : c === 'breve' ? `<span class="selo">${ICO.espera}</span>` : ''}<span class="so-leitor"> </span><span class="placa">${nome}${c === 'breve' ? ' · em preparação' : ''}</span>${ok || c === 'atual' ? `<span class="so-leitor">, ${ok ? 'concluído' : 'você está aqui'}</span>` : ''}</button>`;
  };
  return `<div class="cena"><div class="abre"><p class="olho">${SOL}Seus estudos</p><h1>Mapa</h1><p class="lema">Negócios e pensamento crítico</p>
  <p class="conta-un"><strong>${n} de ${us.length}</strong> unidades concluídas</p><div class="passos" aria-hidden="true">${us.map(u => `<i class="${pronta(u) ? 'pronta' : un(u.id).conceito ? 'lida' : ''}"></i>`).join('')}</div>
  ${fim ? `<a class="retomar" href="#/oraculo"><span class="rt-un"><span class="rt-n fim">${ICO.certo}</span><span class="rt-t"><b>Você percorreu toda a ilha</b><span>O Oráculo agora mistura tudo o que você estudou.</span></span></span><span class="rt-ir">Sortear um desafio${ICO.seta}</span></a>` : `<a class="retomar" href="${s.a}"><span class="rt-un"><span class="rt-n">${s.u.id}</span><span class="rt-t"><b>${s.u.titulo}</b><span>${s.d}</span></span></span><span class="rt-ir">${s.r}${ICO.seta}</span></a>`}
  <div class="atalhos">${fim ? `<a href="#/biblioteca">${ICO.biblioteca}Rever uma unidade</a>` : tem ? `<a href="#/oraculo">${ICO.oraculo}Sortear um desafio</a>` : ''}${!tem && CASOS.some(c => c.piloto && Caso.situacao(c) === 'aberto') && !CASOS.some(c => Caso.situacao(c) === 'andamento') ? `<a href="#/casos">${ICO.casos}Experimentar um caso</a>` : ''}${CASOS.filter(
    c => Caso.situacao(c) === 'andamento' || (!c.piloto && ['aberto', 'refazer'].includes(Caso.situacao(c)))
  )
    .slice(0, 1)
    .map(c => `<a href="#/casos">${ICO.casos}${Caso.situacao(c) === 'andamento' ? 'Continuar o caso' : 'Caso liberado:'} ${c.empresa}</a>`)
    .join(
      ''
    )}${p ? `<a href="#/revisar" title="Revisões">${ICO.revisoes}${plural(p, 'questão', 'questões')} para revisar</a>` : ''}</div></div>
  <div class="mapa"><svg class="rota" viewBox="0 0 900 600" aria-hidden="true"><path class="viva" d="M184 314C280 300 286 385 397 390S575 350 683 412"/><path d="M683 412C820 386 803 310 758 276S628 318 552 292S456 213 390 239S209 225 215 164S327 146 378 128S467 195 523 165S585 90 689 98"/></svg>${CONTEUDO.modulos.map(pino).join('')}</div></div>`;
}
export function abrirModulo(n) {
  const m = CONTEUDO.modulos[n - 1],
    d = document.getElementById('modulo'),
    us = doModulo(n),
    feitas = us.filter(pronta).length,
    aqui = seguinte().u;
  const alvo = us.includes(aqui) ? aqui : us.find(u => !pronta(u)) || us[0];
  const parada = u => {
    const l = u.exercicios.filter(q => !q.oraculo),
      f = l.filter(feito).length,
      e = un(u.id),
      st = situacao(u),
      c = { 'Concluída': 'pronta', 'Lida': 'lida', 'Em leitura': 'lendo', 'A estudar': '' }[st];
    const det =
      c === 'pronta'
        ? `Concluída · ${f} de ${l.length} exercícios feitos`
        : c === 'lida'
          ? `Leitura feita · ${falta(u).toLowerCase()}`
          : c === 'lendo'
            ? `Etapa ${e.sec + 1} de ${u.secoes.length}`
            : `${u.secoes.length} etapas · ${l.length} exercícios`;
    return `<li class="${c}${u === alvo && c !== 'pronta' ? ' agora' : ''}"><a href="${passo(u)[1]}"><span class="ponto">${c === 'pronta' ? ICO.certo : u.id}</span><span class="t"><b>${u.titulo}</b><span>${det}</span></span><span class="st">${c === 'pronta' ? 'Concluída' : c === 'lida' ? 'Praticar' : c === 'lendo' ? 'Continuar' : 'Ler'}${ICO.seta}</span></a></li>`;
  };
  d.innerHTML = `<div class="mod-topo">${recorte(n, 2.1, 3.1, us.length ? '' : 'breve')}<button type="button" class="fechar" data-a="fechar" aria-label="Fechar">${ICO.x}</button></div>
  <div class="dentro"><div class="mod-nome"><span class="disco ${!us.length ? 'breve' : feitas === us.length ? 'pronto' : us.includes(aqui) ? 'atual' : ''}">${n}</span><div><h2 id="modulo-t">${m.t}</h2><p>${us.length ? `<strong>${feitas} de ${us.length}</strong> unidades concluídas` : 'Em preparação'}</p></div></div>
  ${
    us.length
      ? `<ol class="caminho">${us.map(parada).join('')}</ol><a class="bt" href="${passo(alvo)[1]}">${passo(alvo)[0]}: ${alvo.id} ${ICO.seta}</a>`
      : `<ol class="caminho futuro">${m.u.map((t, i) => `<li><div><span class="ponto">${n}.${i + 1}</span><span class="t"><b>${t}</b></span></div></li>`).join('')}</ol><p class="mod-nota">${ICO.espera}Este módulo ainda está sendo escrito. Ele abre quando o conteúdo estiver testado.</p>`
  }</div>`;
  d.showModal();
  d.scrollTop = 0;
}
