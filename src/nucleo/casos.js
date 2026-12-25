/* Regras dos casos: ajudas para os arquivos de conteúdo, situação de cada caso, salvamento e avaliação. */
import { DIA, UID } from './catalogo.js';
import { certasDe, pronta, tent, ultima, un } from './estudo.js';
import { E, registrarParte } from './progresso.js';
import { obj } from './texto.js';

export const Caso = {
  por: id => CASOS.find(c => c.id === id),
  prontos: {},
  /* ---------- Ajudas para os arquivos de caso ---------- */
  mil: v =>
    Math.abs(v) >= 999950
      ? (v < 0 ? '−' : '') +
        'R$ ' +
        Math.abs(v / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 2, minimumFractionDigits: 1 }) +
        (Math.abs(v) >= 1995000 ? ' milhões' : ' milhão')
      : (v < 0 ? '−' : '') +
        'R$ ' +
        Math.abs(v / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1, minimumFractionDigits: 1 }) +
        ' mil',
  rs: v => (Math.round(v) < 0 ? '−' : '') + 'R$ ' + Math.abs(Math.round(v)).toLocaleString('pt-BR'),
  diario: l =>
    `<ol class="diario">${[...l]
      .sort((a, b) => a[0] - b[0])
      .map(([t, x]) => `<li><strong>Mês ${t}</strong><p>${x}</p></li>`)
      .join('')}</ol>`,
  pc: (v, d = 0) => (v * 100).toLocaleString('pt-BR', { maximumFractionDigits: d }) + '%',
  int: v => Math.round(v).toLocaleString('pt-BR'),
  dez: v => (Math.round(v / 10) * 10).toLocaleString('pt-BR'),
  un$: v => (v < 0 ? '−' : '') + 'R$ ' + Math.abs(v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
  nivel: (d, folga) => (d > folga ? 'sobe' : d < -folga ? 'cai' : 'igual'),
  tab: (l, cab) =>
    `<table class="p">${cab ? `<tr>${cab.map((t, i) => `<th${i ? ' class="n"' : ''}>${t}</th>`).join('')}</tr>` : ''}${l
      .map(
        x =>
          `<tr><td>${x[0]}</td>${x
            .slice(1)
            .map(v => `<td class="n">${v}</td>`)
            .join('')}</tr>`
      )
      .join('')}</table>`,
  /* As quatro primeiras dimensões. o: fatos, riscos, certa, diag (texto por causa), pista, dev (riscos que a decisão cria), alt { n, h, pista }, un (unidades de cada dimensão). */
  julgar(S, o) {
    const N = o.fatos.length,
      ok = e => e[1][S.causa].includes(S.ev[o.fatos.indexOf(e)]),
      n = o.fatos.filter(ok).length,
      falta = o.dev.filter(k => !S.risco.includes(k)),
      sobra = S.risco.filter(k => !o.dev.includes(k)),
      nr = falta.length > o.dev.length / 2 ? 'c' : falta.length || sobra.length > 1 ? 'b' : 'a',
      certa = S.causa === o.certa;
    const leu = `<p>${n} de ${N} leituras coerentes com a causa que você apontou.`,
      demais = 'Quando tudo é risco, fica difícil saber o que vigiar.';
    return [
      { k: 'Diagnóstico', n: certa ? 'a' : 'c', un: o.un[0], pista: `<p>${o.pista}</p>`, h: `<p>${o.diag[S.causa]}</p>` },
      {
        k: 'Evidências',
        n: n === N ? 'a' : n > N / 2 ? 'b' : 'c',
        un: o.un[1],
        pista: leu + ' Para cada fato, pergunte: ele seria diferente se a causa fosse outra?</p>',
        h:
          leu +
          `</p><ul>${o.fatos.map(e => `<li><strong>${e[0]}</strong> ${ok(e) ? '' : 'A sua leitura não se sustenta. '}${e[2]}</li>`).join('')}</ul>`
      },
      { k: 'Alternativas', n: o.alt.n, un: o.un[2], pista: `<p>${o.alt.pista}</p>`, h: `<p>${o.alt.h}</p>` },
      {
        k: 'Riscos',
        n: nr,
        un: o.un[3],
        pista: falta.length
          ? `<p>Sua decisão deixa em aberto ${falta.length === 1 ? 'um risco que você não marcou' : `${falta.length} riscos que você não marcou`}. Pense no que precisa dar certo para ela funcionar.</p>`
          : `<p>Você marcou riscos que esta decisão não cria. ${demais}</p>`,
        h: falta.length
          ? `<p>Sua decisão deixa riscos em aberto que você não marcou:</p><ul>${falta.map(k => `<li>${o.riscos[k]}</li>`).join('')}</ul>`
          : nr === 'b'
            ? `<p>Você viu os riscos principais, mas marcou outros que esta decisão não cria. ${demais}</p>`
            : '<p>Você previu os principais riscos da combinação que escolheu.</p>'
      }
    ];
  },
  /* Primeiro problema grave, depois os leves. graves e leves: [condição, explicação, pista]. */
  opcoes(S, graves, leves, bom) {
    const f = l => l.find(x => x[0]),
      g = f(graves),
      l =
        g ||
        f([
          ...leves,
          [
            S.descarte.trim().length <= 20,
            bom + ' Faltou dizer o que você descartou e por quê.',
            'Faltou dizer o que você descartou e por quê. Sem isso, não houve comparação.'
          ],
          [
            S.med.length > 3,
            bom + ' São muitas mudanças ao mesmo tempo: se algo piorar, ninguém saberá qual foi a causa.',
            'São muitas mudanças ao mesmo tempo. Se algo piorar, ninguém saberá qual delas foi a causa.'
          ]
        ]);
    return l ? { n: g ? 'c' : 'b', h: l[1], pista: l[2] } : { n: 'a', h: bom, pista: '' };
  },
  /* Diário: ev[medida] = (S, r) => [[meses depois do início, texto]]. extra(S, r, fase) acrescenta o resto. */
  diarios(ev, extra, meio = 3, fim = 12) {
    const de = (m, t, S, r) => m.flatMap(k => ev[k](S, r, t).map(([d, x]) => [t + d, x]));
    return {
      comeco: (S, r) => [...de(S.med, 1, S, r), ...extra(S, r, 1), ...r.fatos].filter(x => x[0] <= meio),
      depois: (S, r, m) =>
        [
          ...de(S.med, 1, S, r),
          [meio + 1, m.titulo + '. ' + m.texto],
          ...de(
            S.med2.filter(k => !S.med.includes(k)),
            meio + 1,
            S,
            r
          ),
          ...extra(S, r, 2),
          ...r.fatos
        ].filter(x => x[0] > meio && x[0] <= fim)
    };
  },
  ESPERA: 7,
  data: t => new Date(t).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' }),
  /* ---------- Situação ---------- */
  feito: id => E.casos[id] || { tent: [], andamento: null },
  instancia(c, v) {
    const k = c.id + '/' + v;
    if (!this.prontos[k]) {
      const m = c.montar(c.versoes[v]);
      if (c.piloto) m.docs = [['Antes de começar', m.ajuda], ...m.docs];
      this.prontos[k] = { ...m, id: c.id };
    }
    return this.prontos[k];
  },
  /* Pilotos: abertos a todos, sem coroa e sem espera. */
  coroa: id => !Caso.por(id)?.piloto && (Caso.feito(id).tent.some(t => t.coroa) || !!Caso.feito(id).andamento?.coroa),
  volta(id) {
    const t = this.feito(id).tent.at(-1);
    return t && !this.por(id)?.piloto && !this.coroa(id) ? t.fechada + this.ESPERA * DIA : 0;
  },
  situacao(c) {
    const f = this.feito(c.id);
    if (f.andamento) return 'andamento';
    if (this.coroa(c.id)) return 'coroa';
    if (f.tent.length) return Date.now() < this.volta(c.id) ? 'espera' : 'refazer';
    return c.piloto || c.unidades.every(u => pronta(UID[u])) ? 'aberto' : 'bloqueado';
  },
  falta(u) {
    const l = !un(u.id).conceito,
      n = Math.max(0, 2 - certasDe(u)),
      a = n === 1 ? '1 exercício' : '2 exercícios';
    return l ? (n ? `Ler e acertar ${a} de primeira` : 'Concluir a leitura') : `Acertar mais ${a} de primeira`;
  },
  /* Unidades dos pontos frágeis voltam às Revisões: até duas questões já respondidas de cada uma. */
  reforco() {
    const l = [];
    for (const c of CASOS) {
      const t = this.feito(c.id).tent.at(-1);
      if (!t || t.coroa || c.piloto) continue;
      for (const u of t.rever)
        if (Object.hasOwn(UID, u)) {
          const qs = UID[u].exercicios.filter(q => q.tipo !== 'escrita' && !q.oraculo && tent(q.id).length),
            novas = qs.filter(q => ultima(q.id).t > t.fechada).length;
          l.push(
            ...qs
              .filter(q => ultima(q.id).t <= t.fechada)
              .sort((a, b) => ultima(a.id).t - ultima(b.id).t)
              .slice(0, Math.max(0, 2 - novas))
              .map(q => q.id)
          );
        }
    }
    return [...new Set(l)];
  },
  /* ---------- Salvamento: aceita só o que reconhece ---------- */
  limparTentativa(c, x) {
    if (!obj(x) || !Number.isFinite(x.t0) || !(x.versao in c.versoes)) return null;
    const k = this.instancia(c, x.versao),
      so = (l, o) => (Array.isArray(l) ? [...new Set(l.filter(i => typeof i === 'string' && Object.hasOwn(o, i)))] : []),
      tx = t => (typeof t === 'string' ? t : ''),
      num = n => (Number.isFinite(n) ? n : 0);
    const s = {
      t0: x.t0,
      mod: num(x.mod),
      versao: x.versao,
      tela: Math.min(6, Math.max(0, num(x.tela) | 0)),
      abertos: Array.isArray(x.abertos) ? x.abertos.filter(Number.isInteger) : [0],
      perg: so(x.perg, k.perguntas).slice(0, k.maxPerg),
      causa: Object.hasOwn(k.causas, x.causa || '') ? x.causa : '',
      ev: {},
      med: so(x.med, k.medidas),
      porque: tx(x.porque),
      descarte: tx(x.descarte),
      risco: so(x.risco, k.riscos),
      prev: {},
      arg: ['basica', 'solida'].includes(x.arg) ? x.arg : '',
      cen: Object.hasOwn(c.mercados, x.cen || '') ? x.cen : '',
      med2: Array.isArray(x.med2) ? so(x.med2, k.medidas) : null,
      tmp: so(x.tmp, k.medidas),
      ref: tx(x.ref),
      prem: {},
      fechada: num(x.fechada),
      dims: Array.isArray(x.dims) ? x.dims.filter(d => 'abc'.includes(d) && d) : [],
      coroa: x.coroa === true,
      rever: Array.isArray(x.rever) ? x.rever.filter(u => typeof u === 'string') : []
    };
    k.fatos.forEach((_, i) => {
      if (obj(x.ev) && ['favor', 'contra', 'neutro'].includes(x.ev[i])) s.ev[i] = x.ev[i];
    });
    for (const p of k.previsoes) if (obj(x.prev) && p.ops.some(o => o[0] === x.prev[p.k])) s.prev[p.k] = x.prev[p.k];
    for (const p of k.premissas)
      s.prem[p.k] = obj(x.prem) && Number.isFinite(x.prem[p.k]) ? Math.min(p.max, Math.max(p.min, x.prem[p.k])) : p.ini;
    if (!s.fechada || !s.cen) {
      s.tela = Math.min(s.tela, s.causa ? 2 : 1);
      s.fechada = 0;
      s.coroa = false;
      s.dims = [];
    }
    return s;
  },
  limpar(d, e) {
    for (const id in obj(d) ? d : {}) {
      const c = this.por(id),
        x = d[id];
      if (!obj(x)) continue;
      if (!c) {
        e.extra.casos[id] = x;
        continue;
      }
      const tent = (Array.isArray(x.tent) ? x.tent : [])
          .map(t => this.limparTentativa(c, t))
          .filter(t => t?.fechada)
          .sort((a, b) => a.t0 - b.t0),
        a = x.andamento && this.limparTentativa(c, x.andamento);
      e.casos[id] = { tent, andamento: a && !tent.some(t => t.t0 === a.t0) ? a : null };
    }
  },
  fundir(d) {
    for (const id in d.casos) {
      const o = d.casos[id],
        m = E.casos[id];
      if (!m) {
        E.casos[id] = o;
        continue;
      }
      for (const t of o.tent) {
        const i = m.tent.findIndex(x => x.t0 === t.t0);
        if (i < 0) m.tent.push(t);
        else if (t.mod > m.tent[i].mod) m.tent[i] = t;
      }
      m.tent.sort((a, b) => a.t0 - b.t0);
      if (o.andamento && !(m.andamento?.mod >= o.andamento.mod)) m.andamento = o.andamento;
      if (m.andamento && m.tent.some(t => t.t0 === m.andamento.t0)) m.andamento = null;
    }
  },
  folhas(id) {
    const t = this.feito(id).tent.at(-1);
    return this.coroa(id) ? 7 : Math.min(6, (t?.dims || []).filter(d => d === 'a').length);
  },
  combinacoes: K => {
    const k = Object.keys(K.medidas);
    return Array.from({ length: 2 ** k.length }, (_, i) => k.filter((_, j) => (i >> j) & 1));
  },
  /* Casos que acabaram de abrir com a última unidade concluída. */
  abriu: id => CASOS.filter(c => !c.piloto && c.unidades.includes(id) && Caso.situacao(c) === 'aberto').map(c => c.empresa),
  /* As cinco dimensões da análise. */
  avaliacao(c, S, K) {
    const l = K.avaliar(S),
      cens = Object.keys(c.mercados).map(m => K.prever(K.simular(S.med, m))),
      fora = K.previsoes.filter(p => !cens.some(r => r[p.k] === S.prev[p.k])),
      n = fora.length ? (fora.length > 1 ? 'c' : 'b') : 'a';
    l.push({
      k: 'Previsão',
      n,
      un: K.unPrevisao,
      h: fora.length
        ? `<p>Em nenhum dos mercados possíveis a sua decisão levaria ao que você previu sobre: ${fora.map(p => p.nome).join(', ')}.</p>`
        : '<p>O que você previu era possível com os dados da época. Prever bem não é adivinhar o mercado, é saber até onde a decisão pode chegar.</p>',
      pista: `<p>Reveja a previsão sobre: ${fora.map(p => p.nome).join(', ')}. Refaça a conta em um mercado bom e em um ruim.</p>`
    });
    return l;
  },
  /* Fecha a decisão: guarda a análise, a coroa e sorteia o mercado, diferente do anterior. */
  fechar(c, S, K) {
    const l = this.avaliacao(c, S, K);
    S.dims = l.map(d => d.n);
    S.rever = [...new Set(l.filter(d => d.n === 'c').flatMap(d => d.un))];
    if (!S.rever.length) S.rever = [...new Set(l.filter(d => d.n === 'b').flatMap(d => d.un))];
    S.coroa = !S.dims.includes('c') && S.dims.filter(d => d === 'a').length >= 3;
    S.fechada = Date.now();
    const antes = this.feito(c.id).tent.at(-1)?.cen,
      l2 = Object.keys(c.mercados).filter(x => x !== antes);
    S.cen = l2[Math.floor(Math.random() * l2.length)];
  }
};
registrarParte('casos', Caso);
