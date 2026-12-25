/* Começo de tudo: registra as telas, liga os eventos e abre o progresso. */
import { CHAVE } from './nucleo/catalogo.js';
import { descobrir, registro } from './nucleo/estudo.js';
import { X, largar } from './nucleo/exercicio.js';
import { E, abrirSalvo, esquecerAviso, quando, salvar, salvarDepois, salvarPendente, sincronizar } from './nucleo/progresso.js';
import { rota } from './rota.js';
import { biblioteca, unidade } from './telas/biblioteca.js';
import { TelaCaso } from './telas/casos.js';
import { nada } from './telas/comum.js';
import { confirmar, exercicio, revisar, troca } from './telas/exercicio.js';
import { TelaFerramenta } from './telas/ferramentas.js';
import { Livro } from './telas/glossario.js';
import { laboratorio } from './telas/laboratorio.js';
import { abrirModulo, agora } from './telas/mapa.js';
import { Novidade } from './telas/novidade.js';
import { novoDesafio, oraculo } from './telas/oraculo.js';
import { acoesProgresso, arete, limparMensagem, restaurar } from './telas/progresso.js';
import { PAI, T, avisar, barra, pintar } from './telas/tela.js';
import { abertura } from './visual/abertura.js';
import { Assinatura } from './visual/assinatura.js';
import { Fundo } from './visual/fundo.js';
import { Passagem } from './visual/transicao.js';

const A = {
  glossario() {
    document.querySelector('.glossario').scrollIntoView({ behavior: 'smooth' });
    if (Livro.novas().length) Livro.verNovas();
    else if (!Livro.i) Livro.passar(1);
  },
  novas() {
    Livro.verNovas();
  },
  folha(b) {
    Livro.passar(+b.dataset.v);
  },
  termo(b) {
    Livro.termo(b.dataset.t);
  },
  modulo(b) {
    abrirModulo(+b.dataset.n);
    Passagem.abrir(document.getElementById('modulo'), b);
  },
  fechar() {
    Passagem.fechar(document.getElementById('modulo'));
  },
  confirmar,
  sortear() {
    novoDesafio();
    pintar('main');
    scrollTo(0, 0);
  },
  revisar() {
    largar();
    pintar('main');
    scrollTo(0, 0);
  },
  limiar() {
    largar();
    pintar('main');
    scrollTo(0, 0);
  },
  sobe(b) {
    troca(+b.dataset.i, -1, 's');
  },
  desce(b) {
    troca(+b.dataset.i, 1, 'd');
  },
  escrever() {
    if (X.texto.trim().length < 40) {
      X.erro = 'Escreva pelo menos uma ou duas frases antes de ver a referência.';
      return pintar('texto');
    }
    X.reg = { t: Date.now(), texto: X.texto.trim(), crit: [] };
    X.crit = X.reg.crit;
    (E.escritos[X.q.id] ||= []).push(X.reg);
    E.rascunhos[X.q.id] = { t: Date.now(), texto: '' };
    X.retomado = false;
    X.fase = 'retorno';
    X.erro = '';
    salvar();
    pintar('resultado');
  },
  reescrever() {
    X.fase = 'responder';
    pintar('texto');
  },
  concluir(b) {
    const u = registro(b.dataset.u);
    u.conceito ||= Date.now();
    descobrir(b.dataset.u);
    salvar();
    location.hash = '#/laboratorio/' + b.dataset.u;
  },
  /* Troca só as cores: a tela não é redesenhada, então nada se perde nem sai do lugar. */
  tema() {
    E.tema = E.tema === 'claro' ? 'escuro' : 'claro';
    salvar();
    document.documentElement.dataset.tema = E.tema;
    const r = rota()[0];
    barra(PAI[r] ?? r);
    {
      const b = document.querySelector('[data-a=tema]');
      b.focus({ preventScroll: true });
      Passagem.move(b.firstElementChild, { opacity: [0, 1], transform: ['rotate(-80deg) scale(.5)', 'none'] }, 420);
    }
    if (document.getElementById('assinatura').classList.contains('viva')) Assinatura.ceu();
    else Assinatura.recomecar();
  },
  ...TelaCaso.acoes,
  ...TelaFerramenta.acoes,
  ...acoesProgresso
};
Object.assign(T, {
  agora,
  biblioteca,
  unidade,
  laboratorio,
  exercicio,
  revisar,
  oraculo,
  arete,
  nada,
  casos: () => (CASOS.length ? TelaCaso.lista() : nada()),
  caso: (id, modo) => TelaCaso.abrir(id, modo),
  ferramentas: (modo, n) => (modo === 'escolher' ? TelaFerramenta.escolher(n) : modo ? nada() : TelaFerramenta.lista()),
  ferramenta: id => TelaFerramenta.tela(id)
});
quando('salvou', avisar);
quando('salvou', () => {
  const a = document.getElementById('f-aviso');
  if (a && !TelaFerramenta.aviso) a.textContent = TelaFerramenta.situacao();
});
quando('descobriu', ps => Novidade.avisar(ps));
document.addEventListener('click', e => {
  if (e.target.id === 'modulo') return A.fechar();
  const b = e.target.closest('[data-a]');
  if (b) A[b.dataset.a](b);
});
document.addEventListener('input', e => {
  const c = e.target,
    m = c.dataset.m;
  if (!m) return;
  if (m === 'sel' || m === 'conf') X[m] = +c.value;
  else if (m === 'valor') X.valor = c.value;
  else if (m === 'texto') {
    X.texto = c.value;
    E.rascunhos[X.q.id] = { t: Date.now(), texto: c.value };
    salvarDepois();
  } else if (['fcampo', 'flinha', 'fop'].includes(m)) TelaFerramenta.digita(c);
  else if (m === 'crit') {
    const n = +c.value;
    c.checked ? X.crit.push(n) : X.crit.splice(X.crit.indexOf(n), 1);
    salvar();
  } else if (m === 'abertura') {
    registro(rota()[1]).abertura = +c.value;
    salvar();
    document.getElementById('ab-ok').textContent = 'Escolha guardada. Vamos retomá-la na demonstração.';
  } else if (m === 'modo') {
    E.oraculo.modo = c.value;
    salvar();
    X.vazio = null;
    pintar();
    document.querySelector('[name=modo]:checked').focus();
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'valor') confirmar();
});
document.addEventListener('change', e => {
  if (e.target.id === 'arq' && e.target.files[0]) restaurar(e.target.files[0]);
});
addEventListener('hashchange', () => {
  document.getElementById('modulo').close();
  Assinatura.recomecar();
  limparMensagem();
  esquecerAviso();
  largar();
  if (!salvarPendente()) sincronizar();
  TelaFerramenta.sair();
  Passagem.trocar(() => {
    pintar('main');
    scrollTo(0, 0);
    const [r, n] = rota();
    if (r === 'biblioteca' && n) document.getElementById('mod-' + n)?.scrollIntoView();
  });
});
/* Outra aba mudou algo: atualiza sem interromper um exercício em andamento. */
function deFora() {
  if (!sincronizar()) return;
  if (X || /^(TEXTAREA|SELECT|INPUT)$/.test(document.activeElement?.tagName)) {
    barra(PAI[rota()[0]] ?? rota()[0]);
    if (TelaCaso.S && !TelaCaso.ver && rota()[0] === 'caso') TelaCaso.S = E.casos[TelaCaso.atual.id]?.andamento || TelaCaso.S;
  } else pintar();
}
addEventListener('storage', e => {
  if (e.key === CHAVE) deFora();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) salvarPendente();
  else deFora();
});
addEventListener('pagehide', salvarPendente);
addEventListener('pageshow', e => {
  if (e.persisted) deFora();
});
abrirSalvo();
document.documentElement.dataset.tema = E.tema;
Fundo.montar();
Assinatura.montar();
pintar();
Passagem.de = rota();
abertura();
