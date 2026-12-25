/* Exercício em andamento: começar, conferir e registrar a resposta. */
import { UID } from './catalogo.js';
import { pronta } from './estudo.js';
import { E, quando, salvar } from './progresso.js';
import { embaralha, lerNumero } from './texto.js';

/* ---------- Exercício em andamento ---------- */
export let X = null;
export const largar = () => {
    X = null;
  },
  porta = (extra = {}) => {
    X = { origem: 'oraculo', porta: true, ...extra };
  };
export function gerar(q) {
  for (let n = 0; ; n++) {
    const v = q.gera(),
      l = [q.resposta(v), ...q.erros.map(([f]) => f(v))].map(n => Math.round(n * 100));
    if (new Set(l).size === l.length || n > 300) return v;
  }
}
export const comUnidade = (q, n) => (q.unidade_resp ? n.toLocaleString('pt-BR') + ' ' + q.unidade_resp : reais(n));
export function comecar(q, origem, extra = {}) {
  X = { q, origem, fase: 'responder', conf: null, sel: null, primeira: null, valor: '', erro: '', ...extra };
  if (q.tipo === 'escolha') X.ordem = embaralha(q.ops.map((_, i) => i));
  if (q.tipo === 'calculo') X.vars = gerar(q);
  if (q.tipo === 'ordem') {
    const certo = q.itens.map((_, i) => i);
    do X.ordem = embaralha(certo);
    while (X.ordem.every((v, i) => v === i));
  }
  if (q.tipo === 'escrita') {
    X.texto = E.rascunhos[q.id]?.texto || '';
    X.retomado = !!X.texto;
    X.crit = [];
  }
}
function avaliar() {
  const q = X.q;
  if (q.tipo === 'escolha') return !!q.ops[X.sel].forte;
  if (q.tipo === 'calculo') return Math.abs(lerNumero(X.valor) - q.resposta(X.vars)) < 0.0051;
  return X.ordem.every((v, i) => v === i);
}
/* Confere a resposta, registra e diz o que mostrar: 'erro' ou 'resultado'. */
export function responder() {
  const q = X.q;
  X.erro = '';
  if (q.tipo === 'escolha' && X.sel === null) X.erro = 'Escolha uma alternativa.';
  else if (q.tipo === 'calculo' && lerNumero(X.valor) === null) X.erro = 'Digite um número, como 12 ou 12,50.';
  else if (X.fase === 'responder' && !X.conf) X.erro = 'Diga também qual é a sua confiança.';
  if (X.erro) return 'erro';
  const ok = avaliar(),
    resp = q.tipo === 'escolha' ? X.sel : q.tipo === 'calculo' ? lerNumero(X.valor) : [...X.ordem];
  if (X.fase === 'responder') {
    X.ok1 = ok;
    X.primeira = resp;
    X.reg = { q: q.id, t: Date.now(), ok1: ok, ok2: ok, conf: X.conf, origem: X.origem };
    if (q.tipo === 'escolha') X.reg.r1 = resp;
    const u = UID[X.q.unidade],
      antes = pronta(u);
    E.tentativas.push(X.reg);
    X.concluiu = !antes && pronta(u);
    X.fase = ok ? 'retorno' : 'dica';
    if (!ok) {
      X.sel = null;
      X.valor = '';
    }
  } else {
    X.ok2 = ok;
    X.segunda = resp;
    X.reg.ok2 = ok;
    if (q.tipo === 'escolha') X.reg.r2 = resp;
    X.fase = 'retorno';
  }
  X.reage = true;
  salvar();
  return 'resultado';
}
quando('trocou', largar);
