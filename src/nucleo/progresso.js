/* O progresso de quem estuda: formato, leitura cuidadosa, soma entre abas e gravação no navegador. Nenhuma tela é usada aqui. */
import { CHAVE, DIA, QID, UID } from './catalogo.js';
import { obj, plural } from './texto.js';

/* Armazenamento: o progresso mora no navegador (localStorage) e em mais nenhum lugar. */
export const Arquivo = {
  ok: true,
  ultimo: null,
  ler(sufixo = '') {
    try {
      return localStorage.getItem(CHAVE + sufixo);
    } catch (e) {
      this.ok = false;
      return null;
    }
  },
  /* Com o armazenamento bloqueado, não há cópia a fazer: a sessão segue só na memória. */
  get podeGravar() {
    try {
      return !!localStorage;
    } catch (e) {
      return false;
    }
  },
  gravar(s) {
    try {
      localStorage.setItem(CHAVE, s);
      this.ultimo = s;
      this.ok = true;
    } catch (e) {
      this.ok = false;
    }
  },
  /* Cópias auxiliares. Responde se coube. */
  guardar(sufixo, s) {
    try {
      localStorage.setItem(CHAVE + sufixo, s);
      return true;
    } catch (e) {
      return false;
    }
  },
  /* O que não pôde ser lido fica à parte, sem ocupar o lugar do que já estava guardado. */
  ILEGIVEIS: ['.ilegivel', '.ilegivel2', '.ilegivel3'],
  ilegiveis() {
    return this.ILEGIVEIS.map(k => this.ler(k)).filter(Boolean);
  },
  separar(s) {
    if (this.ilegiveis().includes(s)) return true;
    const livre = this.ILEGIVEIS.find(k => !this.ler(k));
    return this.guardar(livre || this.ILEGIVEIS.at(-1), s);
  }
};
/* inicio: quando este progresso começou ou foi restaurado. copia: quando a última cópia foi salva.
   extra: o que veio de uma versão mais nova da SOPHIA e esta não reconhece, guardado sem mexer. Em resto ficam as partes inteiras.
   formato: aumenta quando uma versão muda o que é salvo. Na primeira abertura, o progresso de antes ganha uma cópia. */
const FORMATO = 5;
export const novo = () => ({
  v: 1,
  formato: FORMATO,
  inicio: 0,
  copia: null,
  tema: 'claro',
  unidades: {},
  tentativas: [],
  escritos: {},
  rascunhos: {},
  palavras: {},
  oraculo: { modo: 'misto', recentes: [] },
  casos: {},
  modelos: {},
  extra: { casos: {}, modelos: {}, unidades: {}, tentativas: [], escritos: {}, rascunhos: {}, palavras: {}, resto: {} }
});
const CONHECE = new Set(Object.keys(novo()));
/* r1 e r2: alternativa escolhida em cada tentativa, pela posição no conteúdo, e não na tela. Respostas de antes do formato 5 não têm. */
function escolhas(t) {
  const n = QID[t.q].tipo === 'escolha' ? QID[t.q].ops.length : 0,
    vale = x => Number.isInteger(x) && x >= 0 && x < n;
  return { ...(vale(t.r1) && { r1: t.r1 }), ...(vale(t.r2) && { r2: t.r2 }) };
}
/* Aceita só o que reconhece: um arquivo de cópia pode ter sido alterado ou vir de outra versão. */
export function limpar(d) {
  if (!obj(d) || d.v !== 1 || !Array.isArray(d.tentativas) || !obj(d.unidades)) return null;
  const e = novo(),
    num = x => (Number.isFinite(x) ? x : null),
    w = obj(d.extra) ? d.extra : {},
    junta = k => ({ ...(obj(w[k]) && w[k]), ...(obj(d[k]) && d[k]) });
  /* Partes inteiras: as que esta versão já conhece voltam para o lugar, e as outras seguem guardadas. */
  for (const [k, x] of [...Object.entries(obj(w.resto) ? w.resto : {}), ...Object.entries(d)])
    if (!CONHECE.has(k) && k !== '__proto__') e.extra.resto[k] = x;
  d = { ...(obj(w.resto) && w.resto), ...d };
  d = {
    ...d,
    unidades: junta('unidades'),
    tentativas: [...(Array.isArray(w.tentativas) ? w.tentativas : []), ...d.tentativas],
    escritos: junta('escritos'),
    rascunhos: junta('rascunhos'),
    palavras: obj(d.palavras) ? junta('palavras') : null
  };
  for (const id in d.unidades) if (!Object.hasOwn(UID, id) && obj(d.unidades[id])) e.extra.unidades[id] = d.unidades[id];
  for (const id in d.escritos) if (!Object.hasOwn(QID, id) && Array.isArray(d.escritos[id])) e.extra.escritos[id] = d.escritos[id];
  for (const id in d.rascunhos) if (!Object.hasOwn(QID, id) && obj(d.rascunhos[id])) e.extra.rascunhos[id] = d.rascunhos[id];
  if (d.palavras) for (const p in d.palavras) if (!Object.hasOwn(PALAVRAS, p) && num(d.palavras[p])) e.extra.palavras[p] = d.palavras[p];
  e.extra.tentativas = d.tentativas.filter(t => obj(t) && typeof t.q === 'string' && !Object.hasOwn(QID, t.q) && num(t.t));
  e.inicio = Math.max(0, num(d.inicio) || 0);
  e.copia = num(d.copia);
  e.tema = d.tema === 'escuro' ? 'escuro' : 'claro';
  for (const id in UID)
    if (obj(d.unidades[id])) {
      const u = d.unidades[id];
      e.unidades[id] = {
        conceito: num(u.conceito),
        sec: Math.min(Math.max(num(u.sec) | 0, 0), UID[id].secoes.length - 1),
        abertura: UID[id].abertura.ops[u.abertura] ? +u.abertura : null
      };
    }
  e.tentativas = d.tentativas
    .filter(t => obj(t) && Object.hasOwn(QID, t.q) && num(t.t) && [1, 2, 3].includes(t.conf))
    .map(t => ({
      q: t.q,
      t: t.t,
      ok1: !!t.ok1,
      ok2: !!t.ok2,
      conf: t.conf,
      origem: ['unidade', 'oraculo', 'revisao'].includes(t.origem) ? t.origem : 'unidade',
      ...escolhas(t)
    }))
    .sort((a, b) => a.t - b.t);
  for (const id in d.escritos)
    if (Object.hasOwn(QID, id) && QID[id].tipo === 'escrita' && Array.isArray(d.escritos[id]))
      e.escritos[id] = d.escritos[id]
        .filter(x => obj(x) && typeof x.texto === 'string' && num(x.t))
        .map(x => ({ t: x.t, texto: x.texto, crit: Array.isArray(x.crit) ? x.crit.filter(Number.isInteger) : [] }));
  for (const id in d.rascunhos) {
    const x = d.rascunhos[id];
    if (Object.hasOwn(QID, id) && QID[id].tipo === 'escrita' && obj(x) && typeof x.texto === 'string' && num(x.t))
      e.rascunhos[id] = { t: x.t, texto: x.texto };
  }
  /* Palavras do glossário: 1 = descoberta, 2 = já vista no livro. Progresso antigo recebe as das etapas que já abriu. */
  if (obj(d.palavras)) {
    for (const p in d.palavras) if (Object.hasOwn(PALAVRAS, p) && [1, 2].includes(d.palavras[p])) e.palavras[p] = d.palavras[p];
  } else
    for (const p in PALAVRAS) {
      const [id, n] = PALAVRAS[p][0].split('/'),
        u = e.unidades[id];
      if (u && (u.conceito || u.sec >= n)) e.palavras[p] = 1;
    }
  for (const [k, p] of PARTES) p.limpar(junta(k), e);
  /* Quantos itens não puderam ser aproveitados. Só informa: não vai para o arquivo salvo. */
  const partes = o => (obj(o) ? Object.keys(o).length : 0),
    soma = (o, f) => (obj(o) ? Object.values(o).reduce((s, x) => s + f(x), 0) : 0),
    lista = x => (Array.isArray(x) ? x.length : 1);
  Object.defineProperty(e, 'perdas', {
    value:
      d.tentativas.length -
      e.tentativas.length -
      e.extra.tentativas.length +
      partes(d.unidades) -
      partes(e.unidades) -
      partes(e.extra.unidades) +
      soma(d.escritos, lista) -
      soma(e.escritos, lista) -
      soma(e.extra.escritos, lista) +
      partes(d.rascunhos) -
      partes(e.rascunhos) -
      partes(e.extra.rascunhos) +
      partes(junta('casos')) -
      partes(e.casos) -
      partes(e.extra.casos) +
      soma(junta('casos'), x => lista(x?.tent || [])) -
      soma(e.casos, x => x.tent.length) -
      soma(e.extra.casos, x => lista(x?.tent || [])) +
      partes(junta('modelos')) -
      partes(e.modelos) -
      partes(e.extra.modelos)
  });
  if (obj(d.oraculo)) {
    if (['misto', 'ineditos', 'respondidos'].includes(d.oraculo.modo)) e.oraculo.modo = d.oraculo.modo;
    if (Array.isArray(d.oraculo.recentes)) e.oraculo.recentes = d.oraculo.recentes.filter(q => Object.hasOwn(QID, q)).slice(-10);
  }
  return e;
}
export const abrirJson = s => {
  try {
    return limpar(JSON.parse(String(s).replace(/^\uFEFF/, '')));
  } catch (e) {
    return null;
  }
};
export let E = novo(),
  avisoInicial = '';
/* Partes do progresso com regras próprias, como casos e modelos de ferramentas. Cada uma traz limpar(dados, destino) e fundir(outro). */
export const PARTES = [],
  registrarParte = (nome, regras) => PARTES.push([nome, regras]);
/* Quem precisa saber que o progresso foi salvo, trocado por outro ou ganhou palavras. As regras avisam sem conhecer as telas. */
export const OUVINTES = { salvou: [], trocou: [], descobriu: [] },
  quando = (e, f) => OUVINTES[e].push(f),
  contar = (e, x) => OUVINTES[e].forEach(f => f(x));
export const esquecerAviso = () => {
  avisoInicial = '';
};
export function abrirSalvo() {
  const s = (Arquivo.ultimo = Arquivo.ler());
  if (s) {
    const d = abrirJson(s);
    if (d) {
      E = d;
      if (JSON.parse(s.replace(/^\uFEFF/, '')).formato !== FORMATO) Arquivo.guardar('.antes', JSON.stringify({ em: Date.now(), s }));
      if (d.perdas) {
        const coube = Arquivo.separar(s);
        avisoInicial = `${plural(d.perdas, 'item', 'itens')} do seu progresso não ${d.perdas === 1 ? 'pôde' : 'puderam'} ser ${d.perdas === 1 ? 'lido' : 'lidos'}. O resto está aqui.${coube ? ' O original foi guardado: baixe-o em Progresso.' : ''}`;
      }
    } else {
      const coube = Arquivo.separar(s);
      avisoInicial = `O progresso salvo não pôde ser lido, e a SOPHIA começou do zero. ${coube ? 'O original foi guardado: baixe-o em Progresso.' : 'Não houve espaço para guardar o original.'}`;
    }
  }
}
/* Duas abas abertas somam o que cada uma fez, em vez de uma apagar a outra. */
function fundir(d) {
  const chave = t => t.q + '|' + t.t,
    meus = new Map(E.tentativas.map(t => [chave(t), t]));
  for (const t of d.tentativas) {
    const m = meus.get(chave(t));
    if (m) {
      m.ok2 ||= t.ok2;
      Object.assign(m, { ...escolhas(t), ...escolhas(m) });
    } else E.tentativas.push(t);
  }
  E.tentativas.sort((a, b) => a.t - b.t);
  for (const id in d.unidades) {
    const a = E.unidades[id],
      b = d.unidades[id];
    if (!a) E.unidades[id] = b;
    else {
      a.conceito = a.conceito && b.conceito ? Math.min(a.conceito, b.conceito) : a.conceito || b.conceito;
      a.sec = Math.max(a.sec, b.sec);
      a.abertura ??= b.abertura;
    }
  }
  for (const id in d.escritos) {
    const a = (E.escritos[id] ||= []);
    for (const x of d.escritos[id]) if (!a.some(y => y.t === x.t)) a.push(x);
    a.sort((x, y) => x.t - y.t);
  }
  for (const id in d.rascunhos) if (!(E.rascunhos[id]?.t >= d.rascunhos[id].t)) E.rascunhos[id] = d.rascunhos[id];
  for (const p in d.palavras) E.palavras[p] = Math.max(E.palavras[p] || 0, d.palavras[p]);
  /* Esta versão nunca altera o que está em extra: se as abas diferem, a outra tem o mais novo. */
  for (const [, p] of PARTES) p.fundir(d);
  for (const k of ['casos', 'modelos', 'unidades', 'escritos', 'rascunhos', 'palavras', 'resto'])
    E.extra[k] = { ...E.extra[k], ...d.extra[k] };
  const x = new Set(E.extra.tentativas.map(chave));
  E.extra.tentativas.push(...d.extra.tentativas.filter(t => !x.has(chave(t))));
  E.copia = Math.max(E.copia || 0, d.copia || 0) || null;
}
/* Traz o que outra aba gravou. Se lá o progresso foi apagado ou restaurado depois, vale o de lá. */
export function sincronizar() {
  const s = Arquivo.ler();
  if (!s || s === Arquivo.ultimo) return false;
  const d = abrirJson(s);
  if (!d || d.inicio < E.inicio) return false;
  Arquivo.ultimo = s;
  if (d.inicio > E.inicio) {
    E = d;
    contar('trocou');
  } else fundir(d);
  return true;
}
let esperaTexto = 0;
export function salvar() {
  clearTimeout(esperaTexto);
  esperaTexto = 0;
  sincronizar();
  Arquivo.gravar(JSON.stringify(E));
  firmar();
  contar('salvou');
}
/* Enquanto a pessoa digita, salva depois de uma pausa. */
export function salvarDepois(faz = salvar) {
  clearTimeout(esperaTexto);
  esperaTexto = setTimeout(faz, 400);
}
export const salvarPendente = () => (esperaTexto ? (salvar(), true) : false);
/* No site, pede ao navegador que não descarte os dados quando faltar espaço. O Firefox abriria uma pergunta, então fica de fora. */
let firme = false;
function firmar() {
  if (firme || !E.tentativas.length || !globalThis.isSecureContext || location.protocol === 'file:' || 'mozInnerScreenX' in window) return;
  firme = true;
  navigator.storage?.persist?.().catch(() => {});
}
/* Troca todo o progresso, guardando o atual para poder voltar. Se o atual não couber, não troca e responde false. */
export function substituir(d) {
  if (
    E.tentativas.length ||
    Object.keys(E.unidades).length ||
    Object.keys(E.escritos).length ||
    Object.keys(E.casos).length ||
    Object.keys(E.modelos).length
  ) {
    if (Arquivo.podeGravar && !Arquivo.guardar('.anterior', JSON.stringify(E))) return false;
  }
  d.inicio = Math.max(Date.now(), E.inicio + 1);
  E = d;
  contar('trocou');
  salvar();
  return true;
}
/* Progresso como estava antes da última atualização. Fica à vista por 30 dias. */
export function deAntes() {
  try {
    const c = JSON.parse(Arquivo.ler('.antes'));
    return c && Date.now() - c.em < 30 * DIA ? abrirJson(c.s) : null;
  } catch (e) {
    return null;
  }
}
