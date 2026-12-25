/* Regras das ferramentas: modelo salvo, contas e texto para copiar. */
import { E, registrarParte, salvar, salvarDepois } from './progresso.js';
import { lerNumero } from './texto.js';

export const Ferramenta = {
  POR: Object.assign(Object.create(null), Object.fromEntries(FERRAMENTAS.lista.map(f => [f.id, f]))),
  /* ---------- Modelo salvo: { t, v: textos por campo, l: linhas } ---------- */
  textos(f) {
    const m = f.modelo;
    return [...(m.antes || []), ...(m.campos || []), ...(m.depois || [])].map(c => c[0]);
  },
  aceita(c, x) {
    return (
      typeof x === 'string' &&
      (c[2] === 'nota'
        ? /^[1-5]$/.test(x)
        : c[2] === 'sim'
          ? ['sim', 'nao'].includes(x)
          : c[2] === 'numero'
            ? /^[\d.,]{1,12}$/.test(x)
            : c[2] === 'escolha'
              ? c[3].includes(x)
              : x !== '')
    );
  },
  limpar(d, e) {
    for (const id in d) {
      const x = d[id];
      if (!x || typeof x !== 'object' || !Number.isFinite(x.t)) continue;
      if (!Object.hasOwn(this.POR, id)) {
        e.extra.modelos[id] = x;
        continue;
      }
      const f = this.POR[id],
        cs = f.modelo.linhas?.colunas || [],
        v = {};
      for (const k of this.textos(f)) if (typeof x.v?.[k] === 'string' && x.v[k]) v[k] = x.v[k];
      const l = Array.isArray(x.l)
        ? x.l.slice(0, 200).map(r => Object.fromEntries(cs.filter(c => this.aceita(c, r?.[c[0]])).map(c => [c[0], r[c[0]]])))
        : [];
      e.modelos[id] = { t: x.t, v, l };
    }
  },
  fundir(d) {
    for (const id in d.modelos) if (!(E.modelos[id]?.t >= d.modelos[id].t)) E.modelos[id] = d.modelos[id];
  },
  tem(id) {
    const m = E.modelos[id];
    return !!m && (Object.values(m.v).some(x => x.trim()) || m.l.some(r => Object.values(r).some(x => x.trim())));
  },
  meu(id) {
    return E.modelos[id] || { t: 0, v: {}, l: [] };
  },
  linhas(id) {
    const l = this.meu(id).l;
    return l.length ? l : [{}, {}, {}];
  },
  mudar(id, faz, ja) {
    const m = structuredClone(this.meu(id));
    if (this.POR[id].modelo.linhas && !m.l.length) m.l = [{}, {}, {}];
    faz(m);
    m.t = Math.max(Date.now(), m.t + 1);
    E.modelos[id] = m;
    if (ja) salvar();
    else salvarDepois();
  },
  ORDENA: ['gut', 'lnd', 'pareto'],
  /* Resultado de uma linha, que pode depender das outras: [valor para ordenar, texto]. */
  conta: {
    gut: r => (r.g && r.u && r.t ? [r.g * r.u * r.t, String(r.g * r.u * r.t)] : [-1, '–']),
    lnd: r => (r.h && r.n ? [r.n - r.h, r.n > r.h ? String(r.n - r.h) : 'Já atende'] : [-99, '–']),
    eisenhower: r => [
      0,
      r.u && r.i
        ? { simsim: 'Fazer agora', naosim: 'Marcar um horário', simnao: 'Delegar ou simplificar', naonao: 'Cortar' }[r.u + r.i]
        : '–'
    ],
    pestel: r => [
      0,
      r.m && r.c
        ? { simsim: 'Agir agora', simnao: 'Criar um cenário', naosim: 'Ajustar na rotina', naonao: 'Deixar de lado' }[r.m + r.c]
        : '–'
    ],
    porques: r => [0, !r.item?.trim() ? '–' : r.ok === 'sim' && r.prova?.trim() ? 'Pode seguir' : 'Ainda é palpite'],
    kpi: r => [
      0,
      !r.item?.trim()
        ? '–'
        : !r.hoje?.trim()
          ? 'Falta o valor de hoje'
          : !r.meta?.trim()
            ? 'Falta a meta'
            : !r.dec?.trim()
              ? 'Falta a decisão'
              : 'Completo'
    ],
    bpmn: (r, i) => [0, String(i + 1)],
    pareto(r, i, l) {
      const p = Ferramenta.partes(l).find(x => x.r === r);
      return p ? [p.n, `${Math.round(p.p * 100)}% · ${Math.round(p.ac * 100)}%`] : [-1, '–'];
    },
    lnt: r => [
      0,
      {
        'Não sabe fazer': 'Treinar',
        'Falta tempo ou ferramenta': 'Mudar a condição',
        'Uma regra ou prêmio atrapalha': 'Rever a regra',
        'Ainda não sei': 'Observar o trabalho'
      }[r.causa] || '–'
    ]
  },
  dados(chave) {
    const [id, n] = chave.split('/');
    if (id !== 'escolher') {
      const e = this.POR[id].exs[n];
      return [e.p, e.ops, e.ops.findIndex(o => o[2]), e.fim];
    }
    const e = FERRAMENTAS.escolher[n];
    return [
      e.p + ' Qual ferramenta ajuda mais agora?',
      e.ops.map(o => [`<b>${this.POR[o].sigla}</b> · ${this.POR[o].nome}`, e.d[o]]),
      e.ops.indexOf(e.certa),
      ''
    ];
  },
  texto(f) {
    const m = f.modelo,
      x = this.meu(f.id),
      nome = { sim: 'Sim', nao: 'Não' },
      bl = l => (l || []).filter(c => x.v[c[0]]?.trim()).map(c => `${c[1]}\n${x.v[c[0]].trim()}`);
    const ls = m.linhas
      ? x.l
          .filter(r => Object.values(r).some(v => v.trim()))
          .map((r, i, l) =>
            [
              ...m.linhas.colunas
                .filter(c => r[c[0]]?.trim())
                .map(c => `${c[1]}: ${nome[r[c[0]]] && c[2] === 'sim' ? nome[r[c[0]]] : (r[c[0]] || '–').trim()}`),
              `${m.linhas.titulo}: ${this.conta[m.linhas.calculo](r, i, l)[1]}`
            ].join('\n')
          )
      : [];
    return [`${f.sigla}: ${f.nome}`, ...bl(m.antes), ...bl(m.campos), ...ls, ...bl(m.depois)].join('\n\n');
  },
  /* Cada item com a sua parte e o acumulado, do maior para o menor. */
  partes(l) {
    const v = l
        .map(r => ({ r, n: lerNumero(r.n || '') }))
        .filter(x => x.n > 0)
        .sort((a, b) => b.n - a.n),
      tot = v.reduce((s, x) => s + x.n, 0);
    let ac = 0;
    return v.map(x => ({ ...x, p: x.n / tot, ac: (ac += x.n) / tot }));
  }
};
registrarParte('modelos', Ferramenta);
