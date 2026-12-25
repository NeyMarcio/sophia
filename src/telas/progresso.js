/* Progresso: corujas, coroas, respostas escritas e cópia de segurança. */
import { Caso } from '../nucleo/casos.js';
import { QID, QS, UID } from '../nucleo/catalogo.js';
import { competencias } from '../nucleo/competencias.js';
import { conta, ultima } from '../nucleo/estudo.js';
import { Arquivo, E, abrirJson, deAntes, novo, salvar, substituir } from '../nucleo/progresso.js';
import { esc, plural } from '../nucleo/texto.js';
import { TelaCaso } from './casos.js';
import { pintar } from './tela.js';
import { coruja } from '../visual/ornamentos.js';

let zerando = false,
  msgArq = '';
const naWeb = /^https?:$/.test(location.protocol);
function ondeCopia() {
  if (!E.copia) return 'Você ainda não salvou nenhuma cópia.';
  const n = E.tentativas.filter(t => t.t > E.copia).length;
  return `Última cópia: ${new Date(E.copia).toLocaleDateString('pt-BR')}${n ? `. Depois dela, ${plural(n, 'resposta nova', 'respostas novas')}` : ''}.`;
}
function baixar(nome, s, tipo) {
  const l = document.createElement('a'),
    url = URL.createObjectURL(new Blob([s], { type: tipo }));
  l.href = url;
  l.download = nome;
  l.click();
  setTimeout(() => URL.revokeObjectURL(url), 1e4);
  return nome;
}
function copiar() {
  E.copia = Date.now();
  salvar();
  return baixar(`sophia-progresso-${new Date().toLocaleDateString('sv')}.json`, JSON.stringify(E, null, 1), 'application/json');
}
const NAO_COUBE =
  'O progresso atual não coube na cópia que permite voltar atrás. Nada foi alterado. Salve uma cópia antes e libere espaço no navegador.';
export function arete() {
  const agora = Date.now(),
    comps = competencias();
  const cartao = c => {
    const duas = Math.min(c.n, 2),
      sinal = ok => `<span class="caixa">${ok ? ICO.certo : ''}</span>`;
    return `<section class="comp ${c.st === 'Consolidada' ? 'ouro' : c.n ? 'forma' : ''}">${coruja(duas, c.longe, ICO['c_' + c.k])}<h2>${c.nome}</h2><p class="sit">${c.st}</p>
    <ul><li class="${duas === 2 ? 'ok' : ''}">${sinal(duas === 2)}<span>${duas} de 2 questões certas de primeira</span></li><li class="${c.longe ? 'ok' : ''}">${sinal(c.longe)}<span>Um acerto 14 dias após o estudo${!c.longe && c.dia ? (c.dia > agora ? `, a partir de ${new Date(c.dia).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' }).replace('.', '')}` : ', já pode tentar') : ''}</span></li></ul><p class="tot">${c.n} de ${c.total} questões do acervo</p></section>`;
  };
  const erros = QS.filter(q => {
    const t = ultima(q.id);
    return t && !t.ok1;
  }).sort((a, b) => ultima(b.id).conf - ultima(a.id).conf);
  const n = E.tentativas.length,
    altas = E.tentativas.filter(t => t.conf === 3 && (!t.ok1 || conta(t))),
    ca = altas.filter(t => t.ok1).length,
    ouro = comps.filter(c => c.st === 'Consolidada').length;
  const esc_ = Object.entries(E.escritos)
    .flatMap(([id, l]) => l.map(x => [id, x]))
    .sort((a, b) => b[1].t - a[1].t);
  return `<h1>Progresso</h1><p class="intro">Cada área do conhecimento tem uma coruja, a ave de Atena. Ela abre os olhos com duas questões certas de primeira e ganha o ramo de oliveira com um acerto 14 dias depois do estudo.</p>
  <p class="sit-geral"><strong>${ouro} de ${comps.length}</strong> corujas completas</p>
  <div class="comps">${comps.map(cartao).join('')}<section class="comp confia"><h2>Confiança</h2>${altas.length ? `<p class="grande">${ca}<span> de ${altas.length}</span></p><p>respostas certas de primeira quando sua confiança era alta.</p>` : `<p>${n ? 'Você ainda não respondeu com confiança alta.' : 'Aparece aqui depois das primeiras respostas.'}</p>`}<p class="tot">Mostra se você sabe o que sabe.</p></section></div>
  ${
    CASOS.some(c => !c.piloto)
      ? `<h2 class="sep">Coroas dos casos</h2><div class="comps">${CASOS.filter(c => !c.piloto)
          .map(c => {
            const k = Caso.coroa(c.id),
              st = Caso.situacao(c);
            return `<section class="comp ${k ? 'ouro' : ''}">${TelaCaso.coroaSvg(c.id)}<h2>${c.empresa}</h2><p class="sit">${{ bloqueado: 'Bloqueado', aberto: 'Liberado', andamento: 'Em andamento', espera: 'Em espera', refazer: 'Pode tentar de novo', coroa: 'Conquistada' }[st]}</p><p class="tot"><a href="#/casos">Ver o caso</a></p></section>`;
          })
          .join('')}</div>`
      : ''
  }
  <h2 class="sep">Para rever</h2>${
    erros.length
      ? `<ul class="notas">${erros
          .slice(0, 6)
          .map(q => {
            const u = UID[q.unidade];
            return `<li><a href="#/unidade/${u.id}/${u.secoes.findIndex(s => s.id === q.secao)}"><span class="fala">${q.principio}</span><span class="onde">${u.id} ${u.titulo}</span><span class="reler">Reler${ICO.seta}</span></a></li>`;
          })
          .join(
            ''
          )}</ul>${erros.length > 6 ? `<p class="calib">E mais ${erros.length - 6}. Eles voltam nas revisões e no Oráculo.</p>` : ''}`
      : '<p class="calib">Nenhum ponto pendente.</p>'
  }
  <h2 class="sep">Minhas respostas escritas</h2>${esc_.length ? `<div class="escritos">${esc_.map(([id, x]) => `<details><summary><span class="data">${new Date(x.t).toLocaleDateString('pt-BR')}</span><span>${QID[id].enunciado}</span></summary><p class="pre">${esc(x.texto)}</p><p class="calib">Critérios marcados: ${x.crit.length} de ${QID[id].criterios.length}</p></details>`).join('')}</div>` : '<p class="calib">Nenhuma ainda. Elas aparecem aqui quando você faz um exercício de resposta escrita.</p>'}
  <section class="guarda"><div><h2>Cópia de segurança</h2><p>Seu progresso fica guardado somente neste navegador, neste computador. Limpar os dados do navegador apaga tudo. Salve uma cópia de vez em quando.</p><p>${ondeCopia()}</p>${naWeb ? `<p>Para estudar sem internet, <a href="${esc(location.pathname)}" download="SOPHIA.html">baixe a SOPHIA</a> e abra o arquivo no computador. O site e o arquivo guardam progressos separados: para levar o seu, salve uma cópia aqui e restaure lá.</p>` : ''}</div><div class="acoes"><button type="button" class="bt" data-a="exportar">${ICO.baixar}Salvar uma cópia</button><button type="button" class="bt2" data-a="importar">${ICO.subir}Restaurar uma cópia</button>${Arquivo.ler('.anterior') ? '<button type="button" class="bt2" data-a="anterior">Voltar ao anterior</button>' : ''}${Arquivo.ilegiveis().length ? '<button type="button" class="bt2" data-a="ilegivel">Baixar o progresso que não pôde ser lido</button>' : ''}${deAntes() ? '<button type="button" class="bt2" data-a="antes">Voltar para antes da atualização</button>' : ''}<button type="button" class="bt2 perigo" data-a="zerar">${zerando ? 'Confirmar: apagar tudo' : 'Recomeçar do zero'}</button></div><input type="file" id="arq" accept=".json,application/json" hidden><p id="arq-msg" role="status">${msgArq}</p></section>`;
}

export const acoesProgresso = {
  exportar() {
    msgArq = `Cópia criada: ${copiar()}. Ela fica na pasta de downloads.`;
    pintar();
  },
  copiar() {
    copiar();
  },
  ilegivel() {
    msgArq = `Arquivo criado: ${baixar('sophia-progresso-ilegivel.txt', Arquivo.ilegiveis().join('\n\n'), 'text/plain')}. Ele guarda o progresso como estava, para tentar recuperar.`;
    pintar();
  },
  importar() {
    document.getElementById('arq').click();
  },
  zerar() {
    if (!zerando) {
      zerando = true;
      msgArq = 'Isso apaga todo o progresso deste navegador. O atual fica guardado só até a próxima troca.';
      return pintar();
    }
    const d = novo();
    d.tema = E.tema;
    zerando = false;
    msgArq = substituir(d) ? 'Progresso apagado. Se foi engano, use Voltar ao anterior.' : NAO_COUBE;
    pintar();
  },
  antes() {
    const d = deAntes();
    if (d) msgArq = substituir(d) ? 'Progresso de antes da atualização de volta. Para desfazer, use Voltar ao anterior.' : NAO_COUBE;
    pintar();
  },
  anterior() {
    const d = abrirJson(Arquivo.ler('.anterior'));
    if (d) msgArq = substituir(d) ? 'Progresso anterior de volta.' : NAO_COUBE;
    else msgArq = 'Não há progresso anterior guardado.';
    pintar();
  }
};
export async function restaurar(arquivo) {
  let d = null;
  try {
    d = abrirJson(await arquivo.text());
  } catch (x) {
    /* arquivo não pôde ser lido */
  }
  if (d && !substituir(d)) msgArq = NAO_COUBE;
  else if (d)
    msgArq = `Progresso restaurado: ${plural(Object.values(d.unidades).filter(u => u.conceito).length, 'unidade lida', 'unidades lidas')} e ${plural(d.tentativas.length, 'resposta', 'respostas')}.${d.perdas ? ` O arquivo tinha ${plural(d.perdas, 'item estragado, que foi ignorado', 'itens estragados, que foram ignorados')}. Guarde o arquivo original.` : ''}`;
  else msgArq = 'Esse arquivo não é uma cópia válida da SOPHIA. Nada foi alterado.';
  pintar();
}
export function limparMensagem() {
  zerando = false;
  msgArq = '';
}
