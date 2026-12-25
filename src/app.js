/* Funcionamento da SOPHIA. Sem servidor, sem internet, sem IA. */
'use strict';
const CHAVE = 'sophia.progresso.v1', DIA = 864e5;

/* Armazenamento: o progresso mora no navegador (localStorage) e em mais nenhum lugar. */
const Arquivo = {
  ok: true, ultimo: null,
  ler(sufixo = '') { try { return localStorage.getItem(CHAVE + sufixo); } catch (e) { this.ok = false; return null; } },
  /* Com o armazenamento bloqueado, não há cópia a fazer: a sessão segue só na memória. */
  get podeGravar() { try { return !!localStorage; } catch (e) { return false; } },
  gravar(s) { try { localStorage.setItem(CHAVE, s); this.ultimo = s; this.ok = true; } catch (e) { this.ok = false; } },
  /* Cópias auxiliares. Responde se coube. */
  guardar(sufixo, s) { try { localStorage.setItem(CHAVE + sufixo, s); return true; } catch (e) { return false; } },
  /* O que não pôde ser lido fica à parte, sem ocupar o lugar do que já estava guardado. */
  ILEGIVEIS: ['.ilegivel', '.ilegivel2', '.ilegivel3'],
  ilegiveis() { return this.ILEGIVEIS.map(k => this.ler(k)).filter(Boolean); },
  separar(s) { if (this.ilegiveis().includes(s)) return true; const livre = this.ILEGIVEIS.find(k => !this.ler(k)); return this.guardar(livre || this.ILEGIVEIS.at(-1), s); }
};
/* inicio: quando este progresso começou ou foi restaurado. copia: quando a última cópia foi salva.
   extra: o que veio de uma versão mais nova da SOPHIA e esta não reconhece, guardado sem mexer. Em resto ficam as partes inteiras.
   formato: aumenta quando uma versão muda o que é salvo. Na primeira abertura, o progresso de antes ganha uma cópia. */
const FORMATO = 4;
const novo = () => ({ v: 1, formato: FORMATO, inicio: 0, copia: null, tema: 'claro', unidades: {}, tentativas: [], escritos: {}, rascunhos: {}, palavras: {}, oraculo: { modo: 'misto', recentes: [] }, casos: {}, modelos: {}, extra: { casos: {}, modelos: {}, unidades: {}, tentativas: [], escritos: {}, rascunhos: {}, palavras: {}, resto: {} } });
const CONHECE = new Set(Object.keys(novo()));
const plural = (n, a, b) => n + ' ' + (n === 1 ? a : b);
const obj = x => x && typeof x === 'object' && !Array.isArray(x);

const QS = CONTEUDO.unidades.flatMap(u => u.exercicios.map(q => ({ ...q, unidade: u.id })));
/* Sem protótipo: um código estranho, como "constructor", não encontra nada. */
const indice = pares => Object.assign(Object.create(null), Object.fromEntries(pares));
const QID = indice(QS.map(q => [q.id, q])), UID = indice(CONTEUDO.unidades.map(u => [u.id, u]));

/* Aceita só o que reconhece: um arquivo de cópia pode ter sido alterado ou vir de outra versão. */
function limpar(d) {
  if (!obj(d) || d.v !== 1 || !Array.isArray(d.tentativas) || !obj(d.unidades)) return null;
  const e = novo(), num = x => Number.isFinite(x) ? x : null, w = obj(d.extra) ? d.extra : {}, junta = k => ({ ...(obj(w[k]) && w[k]), ...(obj(d[k]) && d[k]) });
  /* Partes inteiras: as que esta versão já conhece voltam para o lugar, e as outras seguem guardadas. */
  for (const [k, x] of [...Object.entries(obj(w.resto) ? w.resto : {}), ...Object.entries(d)]) if (!CONHECE.has(k) && k !== '__proto__') e.extra.resto[k] = x;
  d = { ...(obj(w.resto) && w.resto), ...d };
  d = { ...d, unidades: junta('unidades'), tentativas: [...(Array.isArray(w.tentativas) ? w.tentativas : []), ...d.tentativas], escritos: junta('escritos'), rascunhos: junta('rascunhos'), palavras: obj(d.palavras) ? junta('palavras') : null };
  for (const id in d.unidades) if (!Object.hasOwn(UID, id) && obj(d.unidades[id])) e.extra.unidades[id] = d.unidades[id];
  for (const id in d.escritos) if (!Object.hasOwn(QID, id) && Array.isArray(d.escritos[id])) e.extra.escritos[id] = d.escritos[id];
  for (const id in d.rascunhos) if (!Object.hasOwn(QID, id) && obj(d.rascunhos[id])) e.extra.rascunhos[id] = d.rascunhos[id];
  if (d.palavras) for (const p in d.palavras) if (!Object.hasOwn(PALAVRAS, p) && num(d.palavras[p])) e.extra.palavras[p] = d.palavras[p];
  e.extra.tentativas = d.tentativas.filter(t => obj(t) && typeof t.q === 'string' && !Object.hasOwn(QID, t.q) && num(t.t));
  e.inicio = Math.max(0, num(d.inicio) || 0); e.copia = num(d.copia);
  e.tema = d.tema === 'escuro' ? 'escuro' : 'claro';
  for (const id in UID) if (obj(d.unidades[id])) {
    const u = d.unidades[id];
    e.unidades[id] = { conceito: num(u.conceito), sec: Math.min(Math.max(num(u.sec) | 0, 0), UID[id].secoes.length - 1), abertura: UID[id].abertura.ops[u.abertura] ? +u.abertura : null };
  }
  e.tentativas = d.tentativas.filter(t => obj(t) && Object.hasOwn(QID, t.q) && num(t.t) && [1, 2, 3].includes(t.conf))
    .map(t => ({ q: t.q, t: t.t, ok1: !!t.ok1, ok2: !!t.ok2, conf: t.conf, origem: ['unidade', 'oraculo', 'revisao'].includes(t.origem) ? t.origem : 'unidade' })).sort((a, b) => a.t - b.t);
  for (const id in d.escritos) if (Object.hasOwn(QID, id) && QID[id].tipo === 'escrita' && Array.isArray(d.escritos[id]))
    e.escritos[id] = d.escritos[id].filter(x => obj(x) && typeof x.texto === 'string' && num(x.t)).map(x => ({ t: x.t, texto: x.texto, crit: Array.isArray(x.crit) ? x.crit.filter(Number.isInteger) : [] }));
  for (const id in d.rascunhos) { const x = d.rascunhos[id]; if (Object.hasOwn(QID, id) && QID[id].tipo === 'escrita' && obj(x) && typeof x.texto === 'string' && num(x.t)) e.rascunhos[id] = { t: x.t, texto: x.texto }; }
  /* Palavras do glossário: 1 = descoberta, 2 = já vista no livro. Progresso antigo recebe as das etapas que já abriu. */
  if (obj(d.palavras)) { for (const p in d.palavras) if (Object.hasOwn(PALAVRAS, p) && [1, 2].includes(d.palavras[p])) e.palavras[p] = d.palavras[p]; }
  else for (const p in PALAVRAS) { const [id, n] = PALAVRAS[p][0].split('/'), u = e.unidades[id]; if (u && (u.conceito || u.sec >= n)) e.palavras[p] = 1; }
  Caso.limpar(junta('casos'), e);
  Ferramenta.limpar(junta('modelos'), e);
  /* Quantos itens não puderam ser aproveitados. Só informa: não vai para o arquivo salvo. */
  const partes = o => obj(o) ? Object.keys(o).length : 0, soma = (o, f) => obj(o) ? Object.values(o).reduce((s, x) => s + f(x), 0) : 0, lista = x => Array.isArray(x) ? x.length : 1;
  Object.defineProperty(e, 'perdas', { value: d.tentativas.length - e.tentativas.length - e.extra.tentativas.length + partes(d.unidades) - partes(e.unidades) - partes(e.extra.unidades)
    + soma(d.escritos, lista) - soma(e.escritos, lista) - soma(e.extra.escritos, lista) + partes(d.rascunhos) - partes(e.rascunhos) - partes(e.extra.rascunhos)
    + partes(junta('casos')) - partes(e.casos) - partes(e.extra.casos) + soma(junta('casos'), x => lista(x?.tent || [])) - soma(e.casos, x => x.tent.length) - soma(e.extra.casos, x => lista(x?.tent || []))
    + partes(junta('modelos')) - partes(e.modelos) - partes(e.extra.modelos) });
  if (obj(d.oraculo)) {
    if (['misto', 'ineditos', 'respondidos'].includes(d.oraculo.modo)) e.oraculo.modo = d.oraculo.modo;
    if (Array.isArray(d.oraculo.recentes)) e.oraculo.recentes = d.oraculo.recentes.filter(q => Object.hasOwn(QID, q)).slice(-10);
  }
  return e;
}
const abrirJson = s => { try { return limpar(JSON.parse(String(s).replace(/^\uFEFF/, ''))); } catch (e) { return null; } };
let E = novo(), avisoInicial = '';
/* Quem precisa saber que o progresso foi salvo, trocado por outro ou ganhou palavras. As regras avisam sem conhecer as telas. */
const OUVINTES = { salvou: [], trocou: [], descobriu: [] }, quando = (e, f) => OUVINTES[e].push(f), contar = (e, x) => OUVINTES[e].forEach(f => f(x));
const esquecerAviso = () => { avisoInicial = ''; };
function abrirSalvo() { const s = Arquivo.ultimo = Arquivo.ler();
  if (s) { const d = abrirJson(s);
    if (d) { E = d; if (JSON.parse(s.replace(/^\uFEFF/, '')).formato !== FORMATO) Arquivo.guardar('.antes', JSON.stringify({ em: Date.now(), s }));
      if (d.perdas) { const coube = Arquivo.separar(s); avisoInicial = `${plural(d.perdas, 'item', 'itens')} do seu progresso não ${d.perdas === 1 ? 'pôde' : 'puderam'} ser ${d.perdas === 1 ? 'lido' : 'lidos'}. O resto está aqui.${coube ? ' O original foi guardado: baixe-o em Progresso.' : ''}`; } }
    else { const coube = Arquivo.separar(s); avisoInicial = `O progresso salvo não pôde ser lido, e a SOPHIA começou do zero. ${coube ? 'O original foi guardado: baixe-o em Progresso.' : 'Não houve espaço para guardar o original.'}`; } } }
abrirSalvo();
/* Duas abas abertas somam o que cada uma fez, em vez de uma apagar a outra. */
function fundir(d) {
  const chave = t => t.q + '|' + t.t, meus = new Map(E.tentativas.map(t => [chave(t), t]));
  for (const t of d.tentativas) { const m = meus.get(chave(t)); if (m) m.ok2 ||= t.ok2; else E.tentativas.push(t); }
  E.tentativas.sort((a, b) => a.t - b.t);
  for (const id in d.unidades) { const a = E.unidades[id], b = d.unidades[id]; if (!a) E.unidades[id] = b; else { a.conceito = a.conceito && b.conceito ? Math.min(a.conceito, b.conceito) : a.conceito || b.conceito; a.sec = Math.max(a.sec, b.sec); a.abertura ??= b.abertura; } }
  for (const id in d.escritos) { const a = E.escritos[id] ||= []; for (const x of d.escritos[id]) if (!a.some(y => y.t === x.t)) a.push(x); a.sort((x, y) => x.t - y.t); }
  for (const id in d.rascunhos) if (!(E.rascunhos[id]?.t >= d.rascunhos[id].t)) E.rascunhos[id] = d.rascunhos[id];
  for (const p in d.palavras) E.palavras[p] = Math.max(E.palavras[p] || 0, d.palavras[p]);
  /* Esta versão nunca altera o que está em extra: se as abas diferem, a outra tem o mais novo. */
  Caso.fundir(d); Ferramenta.fundir(d);
  for (const k of ['casos', 'modelos', 'unidades', 'escritos', 'rascunhos', 'palavras', 'resto']) E.extra[k] = { ...E.extra[k], ...d.extra[k] };
  const x = new Set(E.extra.tentativas.map(chave)); E.extra.tentativas.push(...d.extra.tentativas.filter(t => !x.has(chave(t))));
  E.copia = Math.max(E.copia || 0, d.copia || 0) || null;
}
/* Traz o que outra aba gravou. Se lá o progresso foi apagado ou restaurado depois, vale o de lá. */
function sincronizar() {
  const s = Arquivo.ler(); if (!s || s === Arquivo.ultimo) return false;
  const d = abrirJson(s); if (!d || d.inicio < E.inicio) return false;
  Arquivo.ultimo = s; if (d.inicio > E.inicio) { E = d; contar('trocou'); } else fundir(d);
  return true;
}
let esperaTexto = 0;
function salvar() { clearTimeout(esperaTexto); esperaTexto = 0; sincronizar(); Arquivo.gravar(JSON.stringify(E)); firmar(); contar('salvou'); }
/* Enquanto a pessoa digita, salva depois de uma pausa. */
function salvarDepois(faz = salvar) { clearTimeout(esperaTexto); esperaTexto = setTimeout(faz, 400); }
const salvarPendente = () => esperaTexto ? (salvar(), true) : false;
/* No site, pede ao navegador que não descarte os dados quando faltar espaço. O Firefox abriria uma pergunta, então fica de fora. */
let firme = false;
function firmar() { if (firme || !E.tentativas.length || !isSecureContext || location.protocol === 'file:' || 'mozInnerScreenX' in window) return; firme = true; navigator.storage?.persist?.().catch(() => {}); }
/* Troca todo o progresso, guardando o atual para poder voltar. Se o atual não couber, não troca e responde false. */
function substituir(d) { if (E.tentativas.length || Object.keys(E.unidades).length || Object.keys(E.escritos).length || Object.keys(E.casos).length || Object.keys(E.modelos).length) { if (Arquivo.podeGravar && !Arquivo.guardar('.anterior', JSON.stringify(E))) return false; } d.inicio = Math.max(Date.now(), E.inicio + 1); E = d; contar('trocou'); salvar(); return true; }

/* Progresso como estava antes da última atualização. Fica à vista por 30 dias. */
function deAntes() { try { const c = JSON.parse(Arquivo.ler('.antes')); return c && Date.now() - c.em < 30 * DIA ? abrirJson(c.s) : null; } catch (e) { return null; } }

/* ---------- Consultas ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/* Ler não cria nada. Só registro(id) abre um espaço para a unidade no progresso. */
const VAZIA = Object.freeze({ conceito: null, sec: 0, abertura: null });
const un = id => E.unidades[id] || VAZIA, registro = id => E.unidades[id] ||= { ...VAZIA };
/* Descobre as palavras de uma etapa ou, sem n, da unidade inteira. */
function descobrir(id, n) {
  const achou = [];
  for (const p in PALAVRAS) if (!E.palavras[p] && (n === undefined ? PALAVRAS[p][0].startsWith(id + '/') : PALAVRAS[p][0] === id + '/' + n)) { E.palavras[p] = 1; achou.push(p); }
  if (achou.length) contar('descobriu', achou);
  return achou.length > 0;
}
/* Respostas por exercício. O índice é refeito só quando o histórico muda. */
const porQuestao = { lista: null, n: 0, mapa: null };
function tent(id) {
  const l = E.tentativas, p = porQuestao;
  if (p.lista !== l || p.n !== l.length) { p.lista = l; p.n = l.length; p.mapa = Map.groupBy ? Map.groupBy(l, t => t.q) : l.reduce((m, t) => m.set(t.q, [...(m.get(t.q) || []), t]), new Map()); }
  return p.mapa.get(id) || [];
}
const ultima = id => tent(id).at(-1);
const feito = q => q.tipo === 'escrita' ? !!(E.escritos[q.id] || []).length : tent(q.id).length > 0;
const CONF = { 1: 'baixa', 2: 'média', 3: 'alta' };
/* Um acerto conta se o mesmo exercício não foi errado antes no mesmo dia: a resposta acabou de ser vista. Vale para o que foi respondido desde REGRA_DIA. */
const REGRA_DIA = Date.UTC(2026, 11, 24, 22), dia = t => new Date(t).toDateString();
const conta = t => t.ok1 && (t.t < REGRA_DIA || !tent(t.q).some(p => !p.ok1 && p.t < t.t && dia(p.t) === dia(t.t)));
function prazo(t) { return t.t + DIA * (t.ok1 && !conta(t) ? 1 : t.ok1 ? (t.conf === 3 ? 21 : 7) : (t.conf === 3 ? 1 : 3)); }
function pendentes(agora = Date.now()) {
  const mais = new Set(Caso.reforco());
  return QS.map(q => [q, ultima(q.id)]).filter(([q, t]) => t && (prazo(t) <= agora || mais.has(q.id)))
    .sort((a, b) => (a[1].ok1 - b[1].ok1) || (b[1].conf - a[1].conf)).map(x => x[0]);
}

/* ---------- Oráculo ---------- */
function peso(q) { const t = ultima(q.id); return !t || t.ok1 ? 1 : t.conf === 3 ? 5 : 3; }
function elegiveis(modo) {
  return QS.filter(q => q.tipo !== 'escrita' && (q.liga || [q.unidade]).every(u => un(u).conceito) && (modo === 'misto' || feito(q) === (modo === 'respondidos')));
}
function sortear(modo) {
  if (!elegiveis('misto').length) return { vazio: 'nada' };
  let grupo = elegiveis(modo);
  if (!grupo.length) return { vazio: modo };
  const evitar = E.oraculo.recentes.slice(-Math.min(10, Math.floor(grupo.length / 2)) || Infinity);
  grupo = grupo.filter(q => !evitar.includes(q.id));
  if (modo === 'misto') { const a = grupo.filter(q => !feito(q)), b = grupo.filter(feito); if (a.length && b.length) grupo = Math.random() < .5 ? a : b; }
  let r = Math.random() * grupo.reduce((s, q) => s + peso(q), 0);
  const q = grupo.find(x => (r -= peso(x)) < 0) || grupo.at(-1);
  E.oraculo.recentes = [...E.oraculo.recentes, q.id].slice(-10); salvar();
  return { q, inedito: !feito(q) };
}

/* ---------- Exercício em andamento ---------- */
let X = null;
const largar = () => { X = null; }, porta = (extra = {}) => { X = { origem: 'oraculo', porta: true, ...extra }; };
quando('trocou', largar);
function gerar(q) { for (let n = 0; ; n++) { const v = q.gera(), l = [q.resposta(v), ...q.erros.map(([f]) => f(v))].map(n => Math.round(n * 100)); if (new Set(l).size === l.length || n > 300) return v; } }
const comUnidade = (q, n) => q.unidade_resp ? n.toLocaleString('pt-BR') + ' ' + q.unidade_resp : reais(n);
const embaralha = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function comecar(q, origem, extra = {}) {
  X = { q, origem, fase: 'responder', conf: null, sel: null, primeira: null, valor: '', erro: '', ...extra };
  if (q.tipo === 'escolha') X.ordem = embaralha(q.ops.map((_, i) => i));
  if (q.tipo === 'calculo') X.vars = gerar(q);
  if (q.tipo === 'ordem') { const certo = q.itens.map((_, i) => i); do X.ordem = embaralha(certo); while (X.ordem.every((v, i) => v === i)); }
  if (q.tipo === 'escrita') { X.texto = E.rascunhos[q.id]?.texto || ''; X.retomado = !!X.texto; X.crit = []; }
}
function lerNumero(s) {
  s = s.replace(/R\$|%|\s/gi, '').replace(/[−–]/g, '-');
  /* 5.400 e 5.400,50 têm ponto de milhar. 12.5 e 0.125 têm ponto decimal. */
  if (/^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, '').replace(',', '.'); else if (!s.includes('.')) s = s.replace(',', '.');
  return /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : null;
}
function avaliar() {
  const q = X.q;
  if (q.tipo === 'escolha') return !!q.ops[X.sel].forte;
  if (q.tipo === 'calculo') return Math.abs(lerNumero(X.valor) - q.resposta(X.vars)) < .0051;
  return X.ordem.every((v, i) => v === i);
}
function confirmar() {
  const q = X.q; X.erro = '';
  if (q.tipo === 'escolha' && X.sel === null) X.erro = 'Escolha uma alternativa.';
  else if (q.tipo === 'calculo' && lerNumero(X.valor) === null) X.erro = 'Digite um número, como 12 ou 12,50.';
  else if (X.fase === 'responder' && !X.conf) X.erro = 'Diga também qual é a sua confiança.';
  if (X.erro) return pintar('erro');
  const ok = avaliar(), resp = q.tipo === 'escolha' ? X.sel : q.tipo === 'calculo' ? lerNumero(X.valor) : [...X.ordem];
  if (X.fase === 'responder') {
    X.ok1 = ok; X.primeira = resp;
    X.reg = { q: q.id, t: Date.now(), ok1: ok, ok2: ok, conf: X.conf, origem: X.origem };
    const u = UID[X.q.unidade], antes = pronta(u); E.tentativas.push(X.reg); X.concluiu = !antes && pronta(u); X.fase = ok ? 'retorno' : 'dica';
    if (!ok) { X.sel = null; X.valor = ''; }
  } else { X.ok2 = ok; X.segunda = resp; X.reg.ok2 = ok; X.fase = 'retorno'; }
  X.reage = true; salvar(); pintar('resultado');
}

/* ---------- Telas ---------- */
const msgErro = q => { const v = X.primeira, e = q.erros.find(([f]) => Math.abs(f(X.vars) - v) < .0051); return e ? e[1] : 'O resultado não corresponde a um erro típico. Compare seu cálculo com a resolução.'; };

function telaExercicio() {
  const q = X.q, u = UID[q.unidade], fim = X.fase === 'retorno', oculto = X.origem === 'oraculo' && !fim && q.tipo !== 'escrita';
  let h = `<p class="sobre">${X.origem === 'oraculo' ? (X.inedito ? 'Desafio inédito' : 'Já respondido antes') : X.origem === 'revisao' ? 'Revisão' : `Exercício ${u.exercicios.filter(x => !x.oraculo).findIndex(x => x.id === q.id) + 1} de ${u.exercicios.filter(x => !x.oraculo).length}`}${oculto || X.origem === 'unidade' ? '' : ' · ' + (q.liga || [q.unidade]).map(i => esc(UID[i].titulo)).join(' + ')}</p>
  <h2 class="enunciado">${q.tipo === 'calculo' ? q.enunciado(X.vars) : q.enunciado}</h2>`;
  if (q.tipo === 'escrita') return h + telaEscrita(q);
  if (X.fase === 'dica') h += `<div class="aviso" id="resultado" tabindex="-1"><strong class="rever">Vale rever.</strong> ${q.dica} <span>Tente mais uma vez.</span></div>`;
  if (!fim) {
    if (q.tipo === 'escolha') h += `<fieldset class="ops"><legend class="so-leitor">Alternativas</legend>${X.ordem.map(i => { const usada = X.fase === 'dica' && X.primeira === i;
      return `<label class="op${usada ? ' usada' : ''}"><input type="radio" name="op" value="${i}" data-m="sel" ${X.sel === i ? 'checked' : ''} ${usada ? 'disabled' : ''}><span>${q.ops[i].t}${usada ? ' <em>(primeira tentativa)</em>' : ''}</span></label>`; }).join('')}</fieldset>`;
    if (q.tipo === 'calculo') h += `<label class="campo">${q.rotulo || 'Sua resposta, em reais'}<input id="valor" inputmode="decimal" autocomplete="off" value="${esc(X.valor)}" data-m="valor"></label>`;
    if (q.tipo === 'ordem') h += `<ol class="ordem">${X.ordem.map((v, i) => `<li><span>${q.itens[v][0]}</span><span class="setas"><button type="button" data-a="sobe" data-i="${i}" id="s${v}" ${i ? '' : 'disabled'} aria-label="Subir: ${esc(q.itens[v][0])}">↑</button><button type="button" data-a="desce" data-i="${i}" id="d${v}" ${i < X.ordem.length - 1 ? '' : 'disabled'} aria-label="Descer: ${esc(q.itens[v][0])}">↓</button></span></li>`).join('')}</ol>`;
    if (X.fase === 'responder') h += `<div class="pe"><fieldset class="nivel"><legend>Qual é a sua confiança?</legend>${[1, 2, 3].map(n => `<label><input type="radio" name="conf" value="${n}" data-m="conf" ${X.conf === n ? 'checked' : ''}><span>${CONF[n][0].toUpperCase() + CONF[n].slice(1)}</span></label>`).join('')}</fieldset>`; else h += '<div class="pe">';
    return h + `<p class="erro" id="erro" role="alert">${X.erro}</p>${X.origem === 'oraculo' && X.fase === 'responder' ? '<button type="button" class="bt2" data-a="sortear">Sortear outra</button>' : ''}<button type="button" class="bt" data-a="confirmar">Responder ${ICO.seta}</button></div>`;
  }
  /* Retorno */
  const cal = X.ok1 && !conta(X.reg) ? 'Você errou este exercício hoje, então este acerto fica como treino. Acerte de novo a partir de amanhã para ele contar.' : X.ok1 ? (X.conf === 3 ? 'Você acertou e sabia que sabia. A questão volta mais tarde.' : 'Você acertou, mas sem muita certeza. A questão volta em cerca de uma semana.')
    : (X.conf === 3 ? 'Você tinha confiança alta. Este é o erro que mais ensina: a questão volta amanhã.' : 'Você já desconfiava da resposta. A questão volta em alguns dias.');
  h += `<div class="retorno" id="resultado" tabindex="-1"><h3 class="${X.ok1 ? 'solido' : 'rever'}">${X.ok1 ? 'Raciocínio sólido' : X.ok2 ? 'Vale rever: você chegou lá na segunda tentativa' : 'Vale rever'}</h3>`;
  if (q.tipo === 'escolha') {
    const f = q.ops.findIndex(o => o.forte), bloco = (i, r) => `<div class="esc"><p class="rot">${r}</p><p class="tx">${q.ops[i].t}</p><p>${q.ops[i].d}</p><p><strong>Consequência:</strong> ${q.ops[i].c}</p></div>`;
    h += X.ok1 ? bloco(f, 'Sua escolha') : bloco(X.primeira, 'Sua primeira escolha') + (X.ok2 ? '' : bloco(X.segunda, 'Sua segunda escolha')) + bloco(f, X.ok2 ? 'Sua segunda escolha, a mais forte' : 'A mais forte');
    h += `<p><strong>Comparação:</strong> ${q.comp_txt}</p>`;
    const resto = q.ops.map((_, i) => i).filter(i => i !== f && i !== X.primeira && i !== X.segunda);
    if (resto.length) h += `<details><summary>Ver as outras alternativas</summary>${resto.map(i => bloco(i, 'Alternativa')).join('')}</details>`;
  } else if (q.tipo === 'calculo') {
    if (!X.ok1) h += `<p><strong>Sua primeira resposta, ${comUnidade(q, X.primeira)}:</strong> ${msgErro(q)}</p>`;
    h += `<p><strong>Resolução:</strong> ${q.resolucao(X.vars)}</p>`;
  } else h += (X.ok1 ? '' : `<details><summary>Ver a sua primeira ordem</summary><ol>${X.primeira.map(i => `<li>${q.itens[i][0]}</li>`).join('')}</ol></details>`) + `<p>Uma ordem bem justificada:</p><ol class="just">${q.itens.map(i => `<li><strong>${i[0]}</strong> ${i[1]}</li>`).join('')}</ol>`;
  h += `<p class="principio">${q.principio}</p><p class="calib">${cal}</p></div>`;
  return h + (X.concluiu ? `<p class="conclui">${ICO.certo}Unidade ${u.id} concluída. ${Caso.abriu(u.id).length ? `Caso liberado: ${Caso.abriu(u.id).join(', ')}.` : 'Os outros exercícios são treino.'}</p>` : '') + `<div class="acoes">${proximo()}<a class="bt2" href="#/unidade/${q.unidade}/${u.secoes.findIndex(s => s.id === q.secao)}">Reler: ${u.secoes.find(s => s.id === q.secao).t}</a></div>`;
}
function proximo() {
  const q = X.q, u = UID[q.unidade];
  if (X.origem === 'oraculo') return `<button type="button" class="bt" data-a="sortear">Outra pergunta ${ICO.seta}</button><button type="button" class="bt2" data-a="limiar">Mudar o sorteio</button>`;
  if (X.origem === 'revisao') return pendentes().length ? `<button type="button" class="bt" data-a="revisar">Próxima revisão</button>` : `<a class="bt" href="#/agora">Revisões concluídas</a>`;
  const l = u.exercicios.filter(x => !x.oraculo), p = l[l.findIndex(x => x.id === q.id) + 1];
  const v = X.concluiu && CONTEUDO.unidades[CONTEUDO.unidades.indexOf(u) + 1];
  return p ? `<a class="bt" href="#/exercicio/${p.id}">Próximo exercício</a>${v && !un(v.id).conceito ? `<a class="bt2" href="#/unidade/${v.id}/${un(v.id).sec}">Próxima unidade: ${v.id}</a>` : ''}` : un(u.id).conceito ? (() => { const n = CONTEUDO.unidades[CONTEUDO.unidades.indexOf(u) + 1]; return (n && !un(n.id).conceito ? `<a class="bt" href="#/unidade/${n.id}/${un(n.id).sec}">Próxima unidade: ${n.titulo}</a>` : '') + `<a class="${n && !un(n.id).conceito ? 'bt2' : 'bt'}" href="#/oraculo">Ir ao Oráculo</a>`; })() : `<a class="bt" href="#/unidade/${u.id}/${un(u.id).sec}">Voltar à unidade</a>`;
}
function telaEscrita(q) {
  if (X.fase !== 'retorno') return `<label class="campo largo">Sua resposta<textarea id="texto" rows="9" data-m="texto">${esc(X.texto)}</textarea></label>${X.retomado ? '<p class="calib">Continuando do seu rascunho.</p>' : ''}<p class="erro" id="erro" role="alert">${X.erro}</p><button type="button" class="bt" data-a="escrever">Comparar com a referência</button>`;
  return `<div class="retorno" id="resultado" tabindex="-1"><h3>Compare as duas respostas</h3><div class="duas"><div class="esc"><p class="rot">A sua</p><p class="pre">${esc(X.texto)}</p></div><div class="esc"><p class="rot">Uma referência</p><p>${q.referencia}</p></div></div>
  <fieldset class="crit"><legend>O que a sua resposta já faz?</legend>${q.criterios.map((c, i) => `<label><input type="checkbox" value="${i}" data-m="crit" ${X.crit.includes(i) ? 'checked' : ''}><span>${c}</span></label>`).join('')}</fieldset>
  <p class="principio">${q.principio}</p><p class="calib">Sua resposta foi guardada em Progresso. A autoavaliação não conta para as competências.</p></div><div class="acoes">${proximo()}<button type="button" class="bt2" data-a="reescrever">Reescrever minha resposta</button></div>`;
}

/* ---------- Mapa ---------- */
/* Lugar de cada módulo no mapa, em um quadro de 900 x 600, e nome curto da placa. */
const LUGAR = [[184, 314, 'Fundamentos'], [397, 390, 'Bases econômicas'], [683, 412, 'Contabilidade'], [758, 276, 'Finanças'], [552, 292, 'Mercado'], [390, 239, 'Estratégia'], [215, 164, 'Marketing'], [378, 128, 'Operações'], [523, 165, 'Pessoas'], [689, 98, 'Novos negócios']];
const doModulo = n => CONTEUDO.unidades.filter(u => +u.id.split('.')[0] === n);
/* Unidade concluída: leitura feita e dois exercícios certos de primeira. Quem já fez todos também conclui. */
const certasDe = u => u.exercicios.filter(q => q.tipo !== 'escrita' && tent(q.id).some(conta)).length;
const pronta = u => !!un(u.id).conceito && (certasDe(u) >= 2 || u.exercicios.every(q => q.oraculo || feito(q)));
const falta = u => { const n = Math.max(0, 2 - certasDe(u)); return n ? `${n === 1 ? 'Falta 1 acerto' : 'Faltam 2 acertos'} de primeira` : 'Falta a leitura'; };
const situacao = u => pronta(u) ? 'Concluída' : un(u.id).conceito ? 'Lida' : un(u.id).sec || un(u.id).abertura !== null ? 'Em leitura' : 'A estudar';
/* Recorte da ilustração em volta do lugar do módulo. z: largura da imagem em relação à moldura. */
function recorte(n, z, prop, classe = '') { const [x, y] = LUGAR[n - 1], p = (c, v) => Math.min(100, Math.max(0, (c * v - .5) / (v - 1) * 100)).toFixed(1) + '%';
  return `<div class="recorte ${classe}" aria-hidden="true" style="--z:${z * 100}%;--x:${p(x / 900, z)};--y:${p(y / 600, z / 1.5 * prop)}"></div>`; }
const marca = q => { const t = ultima(q.id); return q.tipo === 'escrita' ? (feito(q) ? ['escrita-m', 'Respondido'] : ['', 'A fazer']) : !t ? ['', 'A fazer'] : t.ok1 ? ['solida', 'Raciocínio sólido'] : ['revisar-m', 'Vale rever']; };
/* Coruja de Atena, marca do conteúdo. Cada questão certa abre um olho, e o acerto depois de 14 dias enche o ramo de oliveira. */
function coruja(olhos, ramo, ic) {
  const olho = (x, aberto) => aberto ? `<circle class="iris" cx="${x}" cy="33" r="8.6"/><circle class="pupila" cx="${x}" cy="33" r="4"/>` : `<path d="M${x - 7} 33Q${x} 39 ${x + 7} 33"/>`;
  const folha = (x, y, g) => `<path class="folha${ramo ? ' f' : ''}" transform="translate(${x} ${y}) rotate(${g})" d="M0 0C-4.5-3-4.5-9 0-14C4.5-9 4.5-3 0 0Z"/>`;
  return `<span class="coruja" aria-hidden="true"><svg viewBox="0 0 100 100"><path class="corpo" d="M50 17C43 17 36 15 29 8C27 17 26 25 27 33C22 44 21 62 28 74C33 83 41 88 50 88S67 83 72 74C79 62 78 44 73 33C74 25 73 17 71 8C64 15 57 17 50 17Z"/>
  <path class="asa${olhos ? ' f' : ''}" d="M27 42C18 54 18 72 28 84C34 76 36 58 27 42Z"/><path class="asa${olhos > 1 ? ' f' : ''}" d="M73 42C82 54 82 72 72 84C66 76 64 58 73 42Z"/>
  <circle class="disco-o" cx="38.5" cy="33" r="11.5"/><circle class="disco-o" cx="61.5" cy="33" r="11.5"/>${olho(38.5, olhos > 0)}${olho(61.5, olhos > 1)}<path class="bico" d="M50 36L46 43L50 50L54 43Z"/>
  <path class="galho" d="M6 93Q50 86 94 93M43 87v4M47 87v4M53 87v4M57 87v4"/>${folha(20, 91, -62)}${folha(13, 92, -118)}${folha(30, 90, -118)}${folha(80, 91, 62)}${folha(87, 92, 118)}${folha(70, 90, 118)}</svg>${ic}</span>`;
}
/* Coroa de louros, marca do caso: cresce com as dimensões sólidas e fica dourada quando conquistada. */
function louros(esq, dir, ic) {
  const ramo = (cheias, d) => Array.from({ length: 7 }, (_, i) => { const a = (162 - i * 23) * Math.PI / 180, x = 50 + d * 36 * Math.sin(a), y = 50 - 36 * Math.cos(a), g = d * (162 - i * 23);
    return `<path class="${i < cheias ? 'f' : ''}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(g - d * 28).toFixed(0)})" d="M0 0C${-7 * d}-3 ${-8 * d}-11 ${-2 * d}-17C${3 * d}-11 ${4 * d}-5 0 0Z"/>`; }).join('');
  return `<span class="louros" aria-hidden="true"><svg viewBox="0 0 100 100">${ramo(esq, -1)}${ramo(dir, 1)}</svg>${ic}</span>`;
}
/* Cenário do Oráculo: interior de um templo, nas cores da cerâmica grega. */
const CENARIO = (() => {
  const coluna = c => `<div class="coluna ${c}"><i class="capitel"></i><i class="fuste"></i><i class="base"></i></div>`;
  const greca = Array.from({ length: 5 }, (_, i) => `<path class="risco" d="M${41 + i * 24} 134h16v-12h-9v5m9 7"/>`).join('');
  const fogo = l => `<div class="braseiro ${l}"><i class="clarao"></i><svg viewBox="0 0 200 340"><g class="chama"><path fill="#C2491D" d="M100 8C112 44 146 58 142 96C140 112 124 118 100 118S60 112 58 96C55 66 92 52 100 8Z"/></g><g class="chama c2"><path fill="#F0943C" d="M104 40C108 62 130 74 126 98C122 112 114 116 100 116S78 112 75 98C72 80 98 70 104 40Z"/></g><g class="chama c3"><path fill="#FBE3A2" d="M99 72C102 84 114 90 112 104C110 113 106 116 100 116S90 113 88 104C87 94 97 88 99 72Z"/></g>
    <circle class="alca" cx="26" cy="106" r="11"/><circle class="alca" cx="174" cy="106" r="11"/><path class="terra" d="M22 114H178V123H172C170 152 142 170 100 170S30 152 28 123H22Z"/>${greca}<path class="terra" d="M44 150L30 310H41L60 158ZM156 150L170 310H159L140 158ZM95 166H105L104 310H96Z"/><path class="barra-t" d="M37 222H163M33 266H167"/><path class="terra" d="M22 310h26l3 10h-32zM152 310h26l3 10h-32zM87 310h26l3 10h-32zM8 324H192V334H8Z"/></svg></div>`;
  return `<div class="cenario" aria-hidden="true"><i class="entablamento"></i>${coluna('fundo esq')}${coluna('fundo dir')}${coluna('esq')}${coluna('dir')}${fogo('esq')}${fogo('dir')}${Array.from({ length: 14 }, (_, i) => `<i class="fagulha" style="left:${(i % 2 ? 78 : 12) + (i * 37 % 11)}%;animation-delay:${(-i * 1.37).toFixed(2)}s;animation-duration:${6 + i % 5}s"></i>`).join('')}</div>`;
})();
const RAIOS = `<svg class="raios" viewBox="-200 -200 400 400"><g>${Array.from({ length: 48 }, (_, i) => `<path transform="rotate(${i * 7.5})" d="M-2.6-132L0-${i % 4 === 0 ? 196 : i % 2 ? 158 : 176}L2.6-132Z"/>`).join('')}</g></svg>`;
/* Entrada para o Oráculo no fim do Laboratório. */
function portal(qs, onde = '') {
  const l = qs.filter(q => q.oraculo), livres = l.filter(q => (q.liga || [q.unidade]).every(u => un(u).conceito)), ined = livres.filter(q => !feito(q)).length, tem = CONTEUDO.unidades.some(u => un(u.id).conceito), de = onde ? ' ' + onde : '';
  const tx = !livres.length ? `${plural(l.length, 'desafio', 'desafios')}${de} ${l.length === 1 ? 'espera' : 'esperam'} por você. ${onde ? 'Conclua a leitura desta unidade para que comecem a aparecer.' : 'Conclua a leitura de uma unidade para liberar os primeiros.'}`
    : ined ? `${plural(ined, 'desafio inédito', 'desafios inéditos')}${de} que você não encontra no Laboratório. O assunto só é revelado depois da resposta.` : `Você já respondeu aos desafios${de} liberados até agora. Eles podem voltar no sorteio.`;
  return `<section class="portal"><span class="selo-olho" aria-hidden="true">${Olhar.svg()}</span><div><h2>O Oráculo guarda outras perguntas</h2><p>${tx}</p></div>${tem ? `<a class="bt" href="#/oraculo">Consultar o Oráculo${ICO.seta}</a>` : ''}</section>`;
}
/* Próximo passo em uma unidade: rótulo, endereço e detalhe. */
function passo(u) {
  const e = un(u.id), l = u.exercicios.filter(q => !q.oraculo), n = l.filter(feito).length;
  const ok = pronta(u);
  return !e.conceito ? [e.sec || e.abertura !== null ? 'Continuar a leitura' : 'Começar', `#/unidade/${u.id}/${e.sec}`, `Etapa ${e.sec + 1} de ${u.secoes.length}`]
    : n < l.length ? [ok ? 'Treinar mais' : n ? 'Continuar os exercícios' : 'Fazer os exercícios', `#/exercicio/${l.find(q => !feito(q)).id}`, ok ? 'Concluída' : falta(u)] : ['Rever a unidade', `#/unidade/${u.id}/0`, 'Concluída'];
}
function seguinte() {
  const us = CONTEUDO.unidades, u = us.find(u => un(u.id).conceito && !pronta(u)) || us.find(u => !pronta(u)) || us.at(-1), [r, a, d] = passo(u);
  return { u, r, a, d };
}
function abrirModulo(n) {
  const m = CONTEUDO.modulos[n - 1], d = document.getElementById('modulo'), us = doModulo(n), feitas = us.filter(pronta).length, aqui = seguinte().u;
  const alvo = us.includes(aqui) ? aqui : us.find(u => !pronta(u)) || us[0];
  const parada = u => { const l = u.exercicios.filter(q => !q.oraculo), f = l.filter(feito).length, e = un(u.id), st = situacao(u), c = { 'Concluída': 'pronta', 'Lida': 'lida', 'Em leitura': 'lendo', 'A estudar': '' }[st];
    const det = c === 'pronta' ? `Concluída · ${f} de ${l.length} exercícios feitos` : c === 'lida' ? `Leitura feita · ${falta(u).toLowerCase()}` : c === 'lendo' ? `Etapa ${e.sec + 1} de ${u.secoes.length}` : `${u.secoes.length} etapas · ${l.length} exercícios`;
    return `<li class="${c}${u === alvo && c !== 'pronta' ? ' agora' : ''}"><a href="${passo(u)[1]}"><span class="ponto">${c === 'pronta' ? ICO.certo : u.id}</span><span class="t"><b>${u.titulo}</b><span>${det}</span></span><span class="st">${c === 'pronta' ? 'Concluída' : c === 'lida' ? 'Praticar' : c === 'lendo' ? 'Continuar' : 'Ler'}${ICO.seta}</span></a></li>`; };
  d.innerHTML = `<div class="mod-topo">${recorte(n, 2.1, 3.1, us.length ? '' : 'breve')}<button type="button" class="fechar" data-a="fechar" aria-label="Fechar">${ICO.x}</button></div>
  <div class="dentro"><div class="mod-nome"><span class="disco ${!us.length ? 'breve' : feitas === us.length ? 'pronto' : us.includes(aqui) ? 'atual' : ''}">${n}</span><div><h2 id="modulo-t">${m.t}</h2><p>${us.length ? `<strong>${feitas} de ${us.length}</strong> unidades concluídas` : 'Em preparação'}</p></div></div>
  ${us.length ? `<ol class="caminho">${us.map(parada).join('')}</ol><a class="bt" href="${passo(alvo)[1]}">${passo(alvo)[0]}: ${alvo.id} ${ICO.seta}</a>`
    : `<ol class="caminho futuro">${m.u.map((t, i) => `<li><div><span class="ponto">${n}.${i + 1}</span><span class="t"><b>${t}</b></span></div></li>`).join('')}</ol><p class="mod-nota">${ICO.espera}Este módulo ainda está sendo escrito. Ele abre quando o conteúdo estiver testado.</p>`}</div>`;
  d.showModal(); d.scrollTop = 0;
}
const SOL = `<svg viewBox="-25 -25 50 50" aria-hidden="true">${Array.from({ length: 16 }, (_, i) => `<path transform="rotate(${i * 22.5})" d="M-1.9-9L0 ${i % 2 ? -19 : -25}L1.9-9Z"/>`).join('')}<circle r="7"/></svg>`;
const T = {
agora() {
  const p = pendentes().length, us = CONTEUDO.unidades, tem = us.some(u => un(u.id).conceito), s = seguinte(), n = us.filter(pronta).length, fim = n === us.length, onde = fim ? 0 : +s.u.id.split('.')[0];
  const pino = (m, i) => { const l = doModulo(i + 1), ok = l.length && l.every(pronta), c = !l.length ? 'breve' : i + 1 === onde ? 'atual' : ok ? 'pronto' : 'aberto', [x, y, nome] = LUGAR[i];
    return `<button type="button" class="pino ${c}" data-a="modulo" data-n="${i + 1}" style="left:${x / 9}%;top:${y / 6}%" aria-label="Módulo ${i + 1}: ${m.t}${c === 'breve' ? ', em preparação' : ok ? ', concluído' : c === 'atual' ? ', você está aqui' : ''}"><span class="disco">${i + 1}</span>${ok ? `<span class="selo">${ICO.certo}</span>` : c === 'breve' ? `<span class="selo">${ICO.espera}</span>` : ''}<span class="placa">${nome}${c === 'breve' ? ' · em preparação' : ''}</span></button>`; };
  return `<div class="cena"><div class="abre"><p class="olho">${SOL}Seus estudos</p><h1>Mapa</h1><p class="lema">Negócios e pensamento crítico</p>
  <p class="conta-un"><strong>${n} de ${us.length}</strong> unidades concluídas</p><div class="passos" aria-hidden="true">${us.map(u => `<i class="${pronta(u) ? 'pronta' : un(u.id).conceito ? 'lida' : ''}"></i>`).join('')}</div>
  ${fim ? `<a class="retomar" href="#/oraculo"><span class="rt-un"><span class="rt-n fim">${ICO.certo}</span><span class="rt-t"><b>Você percorreu toda a ilha</b><span>O Oráculo agora mistura tudo o que você estudou.</span></span></span><span class="rt-ir">Sortear um desafio${ICO.seta}</span></a>` : `<a class="retomar" href="${s.a}"><span class="rt-un"><span class="rt-n">${s.u.id}</span><span class="rt-t"><b>${s.u.titulo}</b><span>${s.d}</span></span></span><span class="rt-ir">${s.r}${ICO.seta}</span></a>`}
  <div class="atalhos">${fim ? `<a href="#/biblioteca">${ICO.biblioteca}Rever uma unidade</a>` : tem ? `<a href="#/oraculo">${ICO.oraculo}Sortear um desafio</a>` : ''}${!tem && CASOS.some(c => c.piloto && Caso.situacao(c) === 'aberto') && !CASOS.some(c => Caso.situacao(c) === 'andamento') ? `<a href="#/casos">${ICO.casos}Experimentar um caso</a>` : ''}${CASOS.filter(c => Caso.situacao(c) === 'andamento' || !c.piloto && ['aberto', 'refazer'].includes(Caso.situacao(c))).slice(0, 1).map(c => `<a href="#/casos">${ICO.casos}${Caso.situacao(c) === 'andamento' ? 'Continuar o caso' : 'Caso liberado:'} ${c.empresa}</a>`).join('')}${p ? `<a href="#/revisar" title="Revisões">${ICO.revisoes}${plural(p, 'questão', 'questões')} para revisar</a>` : ''}</div></div>
  <div class="mapa"><svg class="rota" viewBox="0 0 900 600" aria-hidden="true"><path class="viva" d="M184 314C280 300 286 385 397 390S575 350 683 412"/><path d="M683 412C820 386 803 310 758 276S628 318 552 292S456 213 390 239S209 225 215 164S327 146 378 128S467 195 523 165S585 90 689 98"/></svg>${CONTEUDO.modulos.map(pino).join('')}</div></div>`;
},
biblioteca() {
  return `<h1>Biblioteca</h1><p class="intro">São ${CONTEUDO.modulos.length} módulos e ${CONTEUDO.unidades.length} unidades. Você pode seguir a ordem ou começar pelo que mais lhe interessa.</p><div class="atalhos"><button type="button" data-a="glossario">${ICO.biblioteca}Abrir o glossário<span id="gl-selo"></span></button></div>
  <div class="mods">${CONTEUDO.modulos.map(m => `<section id="mod-${m.n}">${recorte(m.n, 3, 2.6, doModulo(m.n).length ? '' : 'breve')}<h2><span>${m.n}</span> ${m.t}</h2><ul class="unids">${m.u.map((t, i) => { const id = m.n + '.' + (i + 1); const u = UID[id], ok = u && pronta(u); return u ? `<li><a class="${ok ? 'feita' : ''}" href="#/unidade/${id}/${ok ? 0 : un(id).sec}"><span class="n">${id}</span><span class="t">${t}${ok ? '<span class="so-leitor">, concluída</span>' : ''}</span>${ok ? ICO.certo : ICO.seta}</a></li>` : `<li><span class="linha-b"><span class="n">${id}</span><span class="t">${t}</span></span></li>`; }).join('')}</ul></section>`).join('')}</div>
  ${Livro.html()}`;
},
unidade(id, n) {
  const u = UID[id]; if (!u) return T.nada();
  n = Math.min(Math.max(+n || 0, 0), u.secoes.length - 1); const e = un(id), s = u.secoes[n];
  const achou = descobrir(id, n); if (n > e.sec || achou) { registro(id).sec = Math.max(n, e.sec); salvar(); }
  const mod = id.split('.')[0], antes = n ? `#/unidade/${id}/${n - 1}` : `#/biblioteca/${mod}`;
  const ab = u.abertura, fimSec = n === u.secoes.length - 1;
  const aber = `<fieldset class="ops"><legend class="enunciado">${ab.enunciado}</legend>${ab.ops.map((o, i) => `<label class="op"><input type="radio" name="ab" value="${i}" data-m="abertura" ${e.abertura === i ? 'checked' : ''}><span>${o.t}</span></label>`).join('')}</fieldset><p id="ab-ok" class="calib" role="status">${e.abertura !== null ? 'Escolha guardada. Vamos retomá-la na demonstração.' : ''}</p>`;
  const ret = e.abertura === null ? `<h3>E a sua escolha?</h3><p>Você ainda não respondeu ao <a href="#/unidade/${id}/0">problema de abertura</a>.</p>` : `<h3>A sua escolha no início</h3><div class="esc"><p class="tx">${ab.ops[e.abertura].t}</p><p>${ab.ops[e.abertura].r}</p></div>`;
  return `<div class="leitura"><nav class="etapas" aria-label="Etapas da unidade">${recorte(+id.split('.')[0], 4, 1.66)}<p class="sobre">Unidade ${id}</p><ol>${u.secoes.map((x, i) => `<li><a href="#/unidade/${id}/${i}" ${i === n ? 'aria-current="step"' : ''}>${x.t}</a></li>`).join('')}</ol><a class="ex" href="#/laboratorio/${id}">${ICO.laboratorio}Exercícios da unidade</a>${Ferramenta.daUnidade(id)}<a class="ex" href="#/biblioteca/${mod}">${ICO.biblioteca}Todas as unidades</a></nav>
  <article><a class="volta" href="${antes}" aria-label="Voltar para ${n ? u.secoes[n - 1].t : 'a Biblioteca'}">${ICO.seta}${n ? u.secoes[n - 1].t : 'Biblioteca'}</a><p class="sobre">${u.titulo}</p><h1>${s.t}</h1>${n === 0 ? `<p>Ao terminar esta unidade, você deverá conseguir:</p><ul>${u.objetivos.map(o => `<li>${o}</li>`).join('')}</ul>` : ''}${s.h.replace('<!--ABERTURA-->', aber).replace('<!--RETORNO-ABERTURA-->', ret)}
  <div class="acoes">${fimSec ? `<button type="button" class="bt" data-a="concluir" data-u="${id}">${e.conceito ? 'Ir para os exercícios' : 'Concluir leitura e praticar'}</button>` : `<a class="bt" href="#/unidade/${id}/${n + 1}">Continuar: ${u.secoes[n + 1].t}</a>`}<a class="bt2" href="${antes}">${n ? 'Voltar' : 'Voltar à Biblioteca'}</a></div>${fimSec ? Caso.aviso(id) : ''}</article></div>`;
},
laboratorio(id) {
  const u = UID[id], comuns = u => u.exercicios.filter(q => !q.oraculo);
  if (!u) {
    const s = seguinte(), l = comuns(s.u), prox = l.find(q => !feito(q)) || l[0], ini = l.some(feito);
    return `<h1>Laboratório</h1><p class="intro">Responda sem consultar. Você tem duas tentativas, com uma dica entre elas. O registro considera a primeira.</p>
    <a class="bt seguir lab-ir" href="#/exercicio/${prox.id}"><span><b>${ini ? 'Continuar praticando' : 'Praticar agora'}</b><span>${s.u.id} ${s.u.titulo}</span></span>${ICO.seta}</a>
    <p class="legenda"><span><i class="m solida"></i>Raciocínio sólido</span><span><i class="m revisar-m"></i>Vale rever</span><span><i class="m escrita-m"></i>Resposta escrita</span><span><i class="m"></i>A fazer</span></p>
    ${CONTEUDO.modulos.filter(m => doModulo(m.n).length).map(m => `<section class="bancada">${recorte(m.n, 3.4, 1.05)}<div><h2><span>${m.n}</span> ${m.t}</h2><ol>${doModulo(m.n).map(u => { const l = comuns(u), n = l.filter(feito).length;
      return `<li><a href="#/laboratorio/${u.id}"><span class="n">${u.id}</span><span class="t">${u.titulo}</span><span class="marcas" aria-hidden="true">${l.map(q => `<i class="m ${marca(q)[0]}"></i>`).join('')}</span><span class="st">${n === l.length ? 'Completo' : n ? `${n} de ${l.length} feitos` : `${l.length} exercícios`}</span></a></li>`; }).join('')}</ol></div></section>`).join('')}
    ${portal(QS)}`;
  }
  const nome = { escolha: 'Escolha comentada', calculo: 'Cálculo', ordem: 'Ordenar', escrita: 'Resposta escrita' };
  const l = comuns(u), prox = l.find(q => !feito(q)), n = l.filter(feito).length;
  return `<p class="sobre"><a href="#/laboratorio">Laboratório</a> · Unidade ${u.id}</p><h1>${u.titulo}</h1>${un(id).conceito ? '' : `<p class="intro">Você ainda não concluiu a leitura desta unidade. Pode praticar mesmo assim, ou <a href="#/unidade/${id}/${un(id).sec}">ler primeiro</a>.</p>`}
  <div class="lab-topo"><p><strong>${n} de ${l.length}</strong> exercícios feitos<span class="meta">${pronta(u) ? 'Unidade concluída. Os outros exercícios são treino.' : un(id).conceito ? `${falta(u)} para concluir a unidade` : 'Leia a unidade e acerte dois de primeira para concluí-la'}</span></p>${prox ? `<a class="bt" href="#/exercicio/${prox.id}">${n ? 'Continuar' : 'Começar'}: exercício ${l.indexOf(prox) + 1}${ICO.seta}</a>` : `<a class="bt" href="#/oraculo">Ir ao Oráculo${ICO.seta}</a>`}</div>
  <ol class="fichas">${l.map((q, i) => { const [c, tx] = marca(q);
    return `<li><a class="${c}" href="#/exercicio/${q.id}"><span class="num-ex">${i + 1}</span><span class="corpo"><span class="tp">${ICO[q.tipo]}${nome[q.tipo]}</span><span class="en">${q.tipo === 'calculo' ? q.titulo || 'Problema com números sorteados' : q.enunciado}</span></span><span class="st">${tx}</span></a></li>`; }).join('')}</ol>${Caso.aviso(id)}${portal(QS.filter(q => q.unidade === id), 'desta unidade')}`;
},
exercicio(id) { const q = Object.hasOwn(QID, id || '') && QID[id]; if (!q || q.oraculo) return T.nada(); if (!X || X.q.id !== id || X.origem !== 'unidade') comecar(q, 'unidade'); return `<div class="exer quadro">${telaExercicio()}</div>`; },
revisar() { if (!X || X.origem !== 'revisao') { const p = pendentes(); if (!p.length) return `<h1>Revisões</h1><p>Nenhuma questão para revisar agora. As questões voltam com o tempo, conforme suas respostas.</p><a class="bt" href="#/agora">Voltar ao mapa</a>`; comecar(p[0], 'revisao'); } return `<div class="exer quadro">${telaExercicio()}</div>`; },
oraculo() {
  if (!X || X.origem !== 'oraculo') porta();
  if (!X.porta) { const nova = X.nova, reage = X.reage; X.nova = X.reage = false;
    const humor = X.fase === 'dica' ? 'erro' : X.fase === 'retorno' ? (X.ok2 || X.ok1 ? 'acerto' : 'erro') : '';
    return `${CENARIO}<div class="exer desafio${nova ? ' surge' : ''}"><div class="selo-olho" aria-hidden="true">${Olhar.svg(humor, reage)}</div><h1 class="so-leitor">Oráculo</h1>${telaExercicio()}</div>`; }
  const m = E.oraculo.modo, livre = elegiveis('misto').length, u = CONTEUDO.unidades.find(u => !un(u.id).conceito);
  const msg = { ineditos: 'Você já respondeu a todos os desafios disponíveis. Novos aparecem quando você estuda outra unidade.', respondidos: 'Você ainda não respondeu a nenhum exercício. Comece por um inédito.' }[X.vazio];
  return `${CENARIO}<div class="limiar"><div class="grande-olho" aria-hidden="true">${RAIOS}${Olhar.svg()}</div><h1>Oráculo</h1>${livre
    ? `<p class="convite">Uma pergunta sorteada entre os assuntos que você já estudou. O tema só é revelado depois da resposta.</p>
      <fieldset class="sorte"><legend class="so-leitor">O que você quer enfrentar?</legend>${[['misto', 'Misto', 'O que vier'], ['ineditos', 'Inéditos', 'Só novas'], ['respondidos', 'Já respondidos', 'Erros aparecem mais']].map(([k, t, d]) => `<label><input type="radio" name="modo" value="${k}" data-m="modo" ${m === k ? 'checked' : ''}><span><b>${t}</b><span>${d}</span></span><em>${elegiveis(k).length}</em></label>`).join('')}</fieldset>
      <p class="erro" role="alert">${msg || ''}</p><button type="button" class="bt" data-a="sortear">Consultar o Oráculo ${ICO.seta}</button>`
    : `<p class="convite">O Oráculo só pergunta sobre o que você já estudou. Conclua a leitura de uma unidade para receber desafios.</p><a class="bt" href="#/unidade/${u.id}/${un(u.id).sec}">Ir para a unidade ${u.id} ${ICO.seta}</a>`}</div>`;
},
arete() {
  const agora = Date.now(), comps = Object.entries(CONTEUDO.competencias).map(([k, nome]) => {
    const qs = QS.filter(q => q.comp === k && q.tipo !== 'escrita'), certas = qs.filter(q => tent(q.id).some(conta)), feitas = qs.filter(feito);
    const longe = certas.some(q => { const c = un(q.unidade).conceito; return c && tent(q.id).some(t => t.t - c >= 14 * DIA && conta(t)); });
    const datas = qs.map(q => un(q.unidade).conceito).filter(Boolean).map(c => c + 14 * DIA), dia = datas.length ? Math.min(...datas) : 0;
    const st = !qs.length ? 'Sem questões ainda' : certas.length >= 2 && longe ? 'Consolidada' : certas.length ? 'Em formação' : feitas.length ? 'Precisa de reforço' : 'Sem evidência';
    return { k, nome, st, total: qs.length, n: certas.length, longe, dia }; });
  const cartao = c => { const duas = Math.min(c.n, 2), sinal = ok => `<span class="caixa">${ok ? ICO.certo : ''}</span>`;
    return `<section class="comp ${c.st === 'Consolidada' ? 'ouro' : c.n ? 'forma' : ''}">${coruja(duas, c.longe, ICO['c_' + c.k])}<h2>${c.nome}</h2><p class="sit">${c.st}</p>
    <ul><li class="${duas === 2 ? 'ok' : ''}">${sinal(duas === 2)}<span>${duas} de 2 questões certas de primeira</span></li><li class="${c.longe ? 'ok' : ''}">${sinal(c.longe)}<span>Um acerto 14 dias após o estudo${!c.longe && c.dia ? (c.dia > agora ? `, a partir de ${new Date(c.dia).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' }).replace('.', '')}` : ', já pode tentar') : ''}</span></li></ul><p class="tot">${c.n} de ${c.total} questões do acervo</p></section>`; };
  const erros = QS.filter(q => { const t = ultima(q.id); return t && !t.ok1; }).sort((a, b) => ultima(b.id).conf - ultima(a.id).conf);
  const n = E.tentativas.length, altas = E.tentativas.filter(t => t.conf === 3 && (!t.ok1 || conta(t))), ca = altas.filter(t => t.ok1).length, ouro = comps.filter(c => c.st === 'Consolidada').length;
  const esc_ = Object.entries(E.escritos).flatMap(([id, l]) => l.map(x => [id, x])).sort((a, b) => b[1].t - a[1].t);
  return `<h1>Progresso</h1><p class="intro">Cada área do conhecimento tem uma coruja, a ave de Atena. Ela abre os olhos com duas questões certas de primeira e ganha o ramo de oliveira com um acerto 14 dias depois do estudo.</p>
  <p class="sit-geral"><strong>${ouro} de ${comps.length}</strong> corujas completas</p>
  <div class="comps">${comps.map(cartao).join('')}<section class="comp confia"><h2>Confiança</h2>${altas.length ? `<p class="grande">${ca}<span> de ${altas.length}</span></p><p>respostas certas de primeira quando sua confiança era alta.</p>` : `<p>${n ? 'Você ainda não respondeu com confiança alta.' : 'Aparece aqui depois das primeiras respostas.'}</p>`}<p class="tot">Mostra se você sabe o que sabe.</p></section></div>
  ${CASOS.some(c => !c.piloto) ? `<h2 class="sep">Coroas dos casos</h2><div class="comps">${CASOS.filter(c => !c.piloto).map(c => { const k = Caso.coroa(c.id), st = Caso.situacao(c); return `<section class="comp ${k ? 'ouro' : ''}">${Caso.coroaSvg(c.id)}<h2>${c.empresa}</h2><p class="sit">${{ bloqueado: 'Bloqueado', aberto: 'Liberado', andamento: 'Em andamento', espera: 'Em espera', refazer: 'Pode tentar de novo', coroa: 'Conquistada' }[st]}</p><p class="tot"><a href="#/casos">Ver o caso</a></p></section>`; }).join('')}</div>` : ''}
  <h2 class="sep">Para rever</h2>${erros.length ? `<ul class="notas">${erros.slice(0, 6).map(q => { const u = UID[q.unidade]; return `<li><a href="#/unidade/${u.id}/${u.secoes.findIndex(s => s.id === q.secao)}"><span class="fala">${q.principio}</span><span class="onde">${u.id} ${u.titulo}</span><span class="reler">Reler${ICO.seta}</span></a></li>`; }).join('')}</ul>${erros.length > 6 ? `<p class="calib">E mais ${erros.length - 6}. Eles voltam nas revisões e no Oráculo.</p>` : ''}` : '<p class="calib">Nenhum ponto pendente.</p>'}
  <h2 class="sep">Minhas respostas escritas</h2>${esc_.length ? `<div class="escritos">${esc_.map(([id, x]) => `<details><summary><span class="data">${new Date(x.t).toLocaleDateString('pt-BR')}</span><span>${QID[id].enunciado}</span></summary><p class="pre">${esc(x.texto)}</p><p class="calib">Critérios marcados: ${x.crit.length} de ${QID[id].criterios.length}</p></details>`).join('')}</div>` : '<p class="calib">Nenhuma ainda. Elas aparecem aqui quando você faz um exercício de resposta escrita.</p>'}
  <section class="guarda"><div><h2>Cópia de segurança</h2><p>Seu progresso fica guardado somente neste navegador, neste computador. Limpar os dados do navegador apaga tudo. Salve uma cópia de vez em quando.</p><p>${ondeCopia()}</p>${naWeb ? `<p>Para estudar sem internet, <a href="${esc(location.pathname)}" download="SOPHIA.html">baixe a SOPHIA</a> e abra o arquivo no computador. O site e o arquivo guardam progressos separados: para levar o seu, salve uma cópia aqui e restaure lá.</p>` : ''}</div><div class="acoes"><button type="button" class="bt" data-a="exportar">${ICO.baixar}Salvar uma cópia</button><button type="button" class="bt2" data-a="importar">${ICO.subir}Restaurar uma cópia</button>${Arquivo.ler('.anterior') ? '<button type="button" class="bt2" data-a="anterior">Voltar ao anterior</button>' : ''}${Arquivo.ilegiveis().length ? '<button type="button" class="bt2" data-a="ilegivel">Baixar o progresso que não pôde ser lido</button>' : ''}${deAntes() ? '<button type="button" class="bt2" data-a="antes">Voltar para antes da atualização</button>' : ''}<button type="button" class="bt2 perigo" data-a="zerar">${zerando ? 'Confirmar: apagar tudo' : 'Recomeçar do zero'}</button></div><input type="file" id="arq" accept=".json,application/json" hidden><p id="arq-msg" role="status">${msgArq}</p></section>`;
},
casos() { return CASOS.length ? Caso.lista() : T.nada(); },
caso(id, modo) { return Caso.abrir(id, modo); },
ferramentas(modo, n) { return modo === 'escolher' ? Ferramenta.escolher(n) : modo ? T.nada() : Ferramenta.lista(); },
ferramenta(id) { return Ferramenta.tela(id); },
nada() { return `<h1>Página não encontrada</h1><a class="bt" href="#/agora">Voltar ao mapa</a>`; }
};
let zerando = false, msgArq = '';
const naWeb = /^https?:$/.test(location.protocol);
function ondeCopia() { if (!E.copia) return 'Você ainda não salvou nenhuma cópia.'; const n = E.tentativas.filter(t => t.t > E.copia).length; return `Última cópia: ${new Date(E.copia).toLocaleDateString('pt-BR')}${n ? `. Depois dela, ${plural(n, 'resposta nova', 'respostas novas')}` : ''}.`; }
function baixar(nome, s, tipo) { const l = document.createElement('a'), url = URL.createObjectURL(new Blob([s], { type: tipo })); l.href = url; l.download = nome; l.click(); setTimeout(() => URL.revokeObjectURL(url), 1e4); return nome; }
function copiar() { E.copia = Date.now(); salvar(); return baixar(`sophia-progresso-${new Date().toLocaleDateString('sv')}.json`, JSON.stringify(E, null, 1), 'application/json'); }
const NAO_COUBE = 'O progresso atual não coube na cópia que permite voltar atrás. Nada foi alterado. Salve uma cópia antes e libere espaço no navegador.';
function novoDesafio() { const r = sortear(E.oraculo.modo); if (r.vazio) porta({ vazio: r.vazio }); else comecar(r.q, 'oraculo', { inedito: r.inedito, nova: true }); }

/* ---------- Desenho e eventos ---------- */
const NAV = [['agora', 'Mapa'], ['biblioteca', 'Biblioteca'], ['laboratorio', 'Laboratório'], ...(CASOS.length ? [['casos', 'Casos']] : []), ['ferramentas', 'Ferramentas'], ['oraculo', 'Oráculo'], ['arete', 'Progresso']];
const PAI = { unidade: 'biblioteca', exercicio: 'laboratorio', caso: 'casos', ferramenta: 'ferramentas', revisar: '' };
const rota = () => (location.hash.replace(/^#\//, '') || 'agora').split('/');
/* Menu e ferramentas do topo. */
function barra(at) {
  const fio = document.querySelector('#nav .fio')?.getBoundingClientRect();
  document.getElementById('nav').innerHTML = NAV.map(([k, t]) => `<a href="#/${k}" ${at === k ? 'aria-current="page"' : ''}>${ICO[k]}${t}${at === k ? '<i class="fio"></i>' : ''}</a>`).join('');
  { const n = document.getElementById('nav'), a = n.querySelector('[aria-current]'); if (a && n.scrollWidth > n.clientWidth) n.scrollLeft = a.offsetLeft - n.offsetLeft - (n.clientWidth - a.offsetWidth) / 2; }
  Passagem.traco(fio);
  const np = pendentes().length, tm = E.tema === 'claro' ? 'Modo escuro' : 'Modo claro';
  document.getElementById('ferramentas').innerHTML = `<a href="#/revisar" title="Revisões">${ICO.revisoes}<span class="txt">Revisões</span>${np ? `<b>${np}</b>` : ''}</a><button type="button" data-a="tema" aria-label="${tm}" title="${tm}">${E.tema === 'claro' ? ICO.lua : ICO.sol}</button>`;
}
/* Faixa no alto: progresso que não pôde ser lido ou que não está sendo salvo. Aparece na hora em que a gravação falha. */
function avisar() {
  const av = document.getElementById('aviso'), falhou = !Arquivo.ok, tx = falhou ? 'Seu progresso não está sendo salvo: o navegador está sem espaço ou não permite salvar aqui. Salve uma cópia para não perder o que fez.' : avisoInicial;
  if (av.dataset.tx === tx) return;
  av.dataset.tx = tx; av.hidden = !tx; av.textContent = tx; av.className = falhou ? 'falha' : '';
  if (falhou) { const b = document.createElement('button'); b.type = 'button'; b.dataset.a = 'copiar'; b.textContent = 'Salvar uma cópia'; av.append(b); }
}
quando('salvou', avisar); quando('salvou', () => { const a = document.getElementById('f-aviso'); if (a && !Ferramenta.aviso) a.textContent = Ferramenta.situacao(); }); quando('descobriu', ps => Novidade.avisar(ps));
function pintar(foco) {
  const [r, ...a] = rota(), tela = Object.hasOwn(T, r) && r !== 'nada' ? r : 'nada', at = PAI[tela] || tela;
  document.documentElement.dataset.tema = E.tema; document.documentElement.dataset.lugar = tela;
  barra(at);
  const m = document.getElementById('main'); m.className = tela; m.innerHTML = T[tela](...a);
  if (tela === 'biblioteca') Livro.montar();
  Olhar.acordar(); Fundo.atualizar();
  avisar();
  document.title = (m.querySelector('h1, h2')?.textContent.slice(0, 60) || 'SOPHIA') + ' · SOPHIA';
  if (foco === 'resultado' && tela === 'oraculo') { Passagem.resposta(); document.getElementById(foco)?.focus({ preventScroll: true }); return scrollTo(0, 0); } /* o olho reage no alto da tela */
  if (foco) document.getElementById(foco)?.focus(); if (foco === 'resultado') document.getElementById(foco)?.scrollIntoView({ block: 'nearest' });
  if (foco === 'resultado') Passagem.resposta(); else if (foco === 'erro') Passagem.erro();
}
const A = {
  ...Ferramenta.acoes,
  glossario() { document.querySelector('.glossario').scrollIntoView({ behavior: 'smooth' }); if (Livro.novas().length) Livro.verNovas(); else if (!Livro.i) Livro.passar(1); }, novas() { Livro.verNovas(); },
  folha(b) { Livro.passar(+b.dataset.v); }, termo(b) { Livro.termo(b.dataset.t); },
  modulo(b) { abrirModulo(+b.dataset.n); Passagem.abrir(document.getElementById('modulo'), b); }, fechar() { Passagem.fechar(document.getElementById('modulo')); },
  casoSegue() { Caso.segue(); }, casoVolta() { Caso.voltar(); }, casoFim() { Caso.fim(); }, casoEncerra() { Caso.encerra(); },
  confirmar, sortear() { novoDesafio(); pintar('main'); scrollTo(0, 0); }, revisar() { largar(); pintar('main'); scrollTo(0, 0); },
  limiar() { largar(); pintar('main'); scrollTo(0, 0); },
  sobe(b) { troca(+b.dataset.i, -1, 's'); }, desce(b) { troca(+b.dataset.i, 1, 'd'); },
  escrever() { if (X.texto.trim().length < 40) { X.erro = 'Escreva pelo menos uma ou duas frases antes de ver a referência.'; return pintar('texto'); }
    X.reg = { t: Date.now(), texto: X.texto.trim(), crit: [] }; X.crit = X.reg.crit; (E.escritos[X.q.id] ||= []).push(X.reg); E.rascunhos[X.q.id] = { t: Date.now(), texto: '' }; X.retomado = false; X.fase = 'retorno'; X.erro = ''; salvar(); pintar('resultado'); },
  reescrever() { X.fase = 'responder'; pintar('texto'); },
  concluir(b) { const u = registro(b.dataset.u); u.conceito ||= Date.now(); descobrir(b.dataset.u); salvar(); location.hash = '#/laboratorio/' + b.dataset.u; },
  /* Troca só as cores: a tela não é redesenhada, então nada se perde nem sai do lugar. */
  tema() { E.tema = E.tema === 'claro' ? 'escuro' : 'claro'; salvar(); document.documentElement.dataset.tema = E.tema; const r = rota()[0]; barra(PAI[r] ?? r); { const b = document.querySelector('[data-a=tema]'); b.focus({ preventScroll: true }); Passagem.move(b.firstElementChild, { opacity: [0, 1], transform: ['rotate(-80deg) scale(.5)', 'none'] }, 420); }
    if (document.getElementById('assinatura').classList.contains('viva')) Assinatura.ceu(); else Assinatura.recomecar(); },
  exportar() { msgArq = `Cópia criada: ${copiar()}. Ela fica na pasta de downloads.`; pintar(); }, copiar() { copiar(); },
  ilegivel() { msgArq = `Arquivo criado: ${baixar('sophia-progresso-ilegivel.txt', Arquivo.ilegiveis().join('\n\n'), 'text/plain')}. Ele guarda o progresso como estava, para tentar recuperar.`; pintar(); },
  importar() { document.getElementById('arq').click(); },
  zerar() { if (!zerando) { zerando = true; msgArq = 'Isso apaga todo o progresso deste navegador. O atual fica guardado só até a próxima troca.'; return pintar(); } const d = novo(); d.tema = E.tema; zerando = false; msgArq = substituir(d) ? 'Progresso apagado. Se foi engano, use Voltar ao anterior.' : NAO_COUBE; pintar(); },
  antes() { const d = deAntes(); if (d) msgArq = substituir(d) ? 'Progresso de antes da atualização de volta. Para desfazer, use Voltar ao anterior.' : NAO_COUBE; pintar(); },
  anterior() { const d = abrirJson(Arquivo.ler('.anterior')); if (d) msgArq = substituir(d) ? 'Progresso anterior de volta.' : NAO_COUBE; else msgArq = 'Não há progresso anterior guardado.'; pintar(); }
};
function troca(i, d, l) { const alt = () => X.ordem.map(v => [v, document.getElementById('s' + v).closest('li')]), antes = new Map(alt().map(([v, e]) => [v, e.getBoundingClientRect().top])); const v = X.ordem[i]; [X.ordem[i], X.ordem[i + d]] = [X.ordem[i + d], v]; pintar(l + v); if (document.activeElement.id !== l + v) document.getElementById((l === 's' ? 'd' : 's') + v)?.focus(); alt().forEach(([v, e]) => { const y = antes.get(v) - e.getBoundingClientRect().top; if (y) Passagem.move(e, { transform: [`translateY(${y}px)`, 'none'] }, 300); }); }
document.addEventListener('click', e => { if (e.target.id === 'modulo') return A.fechar(); const b = e.target.closest('[data-a]'); if (b) A[b.dataset.a](b); });
document.addEventListener('input', e => {
  const c = e.target, m = c.dataset.m; if (!m) return;
  if (m === 'sel' || m === 'conf') X[m] = +c.value; else if (m === 'valor') X.valor = c.value;
  else if (m === 'texto') { X.texto = c.value; E.rascunhos[X.q.id] = { t: Date.now(), texto: c.value }; salvarDepois(); }
  else if (['fcampo', 'flinha', 'fop'].includes(m)) Ferramenta.digita(c);
  else if (m === 'crit') { const n = +c.value; c.checked ? X.crit.push(n) : X.crit.splice(X.crit.indexOf(n), 1); salvar(); }
  else if (m === 'abertura') { registro(rota()[1]).abertura = +c.value; salvar(); document.getElementById('ab-ok').textContent = 'Escolha guardada. Vamos retomá-la na demonstração.'; }
  else if (m === 'modo') { E.oraculo.modo = c.value; salvar(); X.vazio = null; pintar(); document.querySelector('[name=modo]:checked').focus(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'valor') confirmar(); });
document.addEventListener('change', async e => {
  if (e.target.id !== 'arq' || !e.target.files[0]) return;
  let d = null; try { d = abrirJson(await e.target.files[0].text()); } catch (x) { /* arquivo não pôde ser lido */ }
  if (d && !substituir(d)) msgArq = NAO_COUBE; else if (d) msgArq = `Progresso restaurado: ${plural(Object.values(d.unidades).filter(u => u.conceito).length, 'unidade lida', 'unidades lidas')} e ${plural(d.tentativas.length, 'resposta', 'respostas')}.${d.perdas ? ` O arquivo tinha ${plural(d.perdas, 'item estragado, que foi ignorado', 'itens estragados, que foram ignorados')}. Guarde o arquivo original.` : ''}`; else msgArq = 'Esse arquivo não é uma cópia válida da SOPHIA. Nada foi alterado.';
  pintar();
});
addEventListener('hashchange', () => { document.getElementById('modulo').close(); Assinatura.recomecar(); zerando = false; msgArq = ''; esquecerAviso(); largar(); if (!salvarPendente()) sincronizar(); Ferramenta.sair(); Passagem.trocar(() => { pintar('main'); scrollTo(0, 0); const [r, n] = rota(); if (r === 'biblioteca' && n) document.getElementById('mod-' + n)?.scrollIntoView(); }); });
/* Outra aba mudou algo: atualiza sem interromper um exercício em andamento. */
function deFora() { if (!sincronizar()) return; if (X || /^(TEXTAREA|SELECT|INPUT)$/.test(document.activeElement?.tagName)) { barra(PAI[rota()[0]] ?? rota()[0]); if (Caso.S && !Caso.ver && rota()[0] === 'caso') Caso.S = E.casos[Caso.atual.id]?.andamento || Caso.S; } else pintar(); }
addEventListener('storage', e => { if (e.key === CHAVE) deFora(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) salvarPendente(); else deFora(); });
addEventListener('pagehide', salvarPendente);
addEventListener('pageshow', e => { if (e.persisted) deFora(); });
document.documentElement.dataset.tema = E.tema;
Fundo.montar();
Assinatura.montar();
pintar();
Passagem.de = rota();
abertura();
