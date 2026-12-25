/* Casos: a tela, o salvamento e as regras. O conteúdo de cada caso fica em src/casos, um arquivo por caso.
   Um caso tem versões de números. montar(P) devolve textos, contas e avaliação para uma delas. */
const Caso = {
  ETAPAS: ['Investigar', 'Diagnosticar', 'Decidir', 'Seu raciocínio', 'Consequências', 'Comparar', 'Refletir'],
  NIVEIS: { inicial: 'Inicial', intermediario: 'Intermediário', complexo: 'Complexo' }, ESPERA: 7, FORCA: { a: 'Sólido', b: 'Parcial', c: 'Frágil' },
  /* Sem a coroa, os exemplos vêm de outra história. */
  NEUTROS: { basica: '"Escolhi abrir aos domingos porque aumenta as vendas e os clientes pediram."', solida: '"Aos domingos passam 90 pessoas na porta, e 30 comprando já pagam o turno. Descartei o forno novo, porque o atual só trabalha meio dia. Se em seis domingos vierem menos de 30, volto atrás."' },
  por: id => CASOS.find(c => c.id === id), prontos: {}, ver: null, tv: 3, erro: '',
  /* ---------- Ajudas para os arquivos de caso ---------- */
  mil: v => Math.abs(v) >= 999950 ? (v < 0 ? '−' : '') + 'R$ ' + Math.abs(v / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 2, minimumFractionDigits: 1 }) + (Math.abs(v) >= 1995000 ? ' milhões' : ' milhão') : (v < 0 ? '−' : '') + 'R$ ' + Math.abs(v / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1, minimumFractionDigits: 1 }) + ' mil',
  rs: v => (Math.round(v) < 0 ? '−' : '') + 'R$ ' + Math.abs(Math.round(v)).toLocaleString('pt-BR'),
  diario: l => `<ol class="diario">${[...l].sort((a, b) => a[0] - b[0]).map(([t, x]) => `<li><strong>Mês ${t}</strong><p>${x}</p></li>`).join('')}</ol>`,
  pc: (v, d = 0) => (v * 100).toLocaleString('pt-BR', { maximumFractionDigits: d }) + '%', int: v => Math.round(v).toLocaleString('pt-BR'), dez: v => (Math.round(v / 10) * 10).toLocaleString('pt-BR'),
  un$: v => (v < 0 ? '−' : '') + 'R$ ' + Math.abs(v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }), nivel: (d, folga) => d > folga ? 'sobe' : d < -folga ? 'cai' : 'igual',
  tab: (l, cab) => `<table class="p">${cab ? `<tr>${cab.map((t, i) => `<th${i ? ' class="n"' : ''}>${t}</th>`).join('')}</tr>` : ''}${l.map(x => `<tr><td>${x[0]}</td>${x.slice(1).map(v => `<td class="n">${v}</td>`).join('')}</tr>`).join('')}</table>`,
  /* As quatro primeiras dimensões. o: fatos, riscos, certa, diag (texto por causa), pista, dev (riscos que a decisão cria), alt { n, h, pista }, un (unidades de cada dimensão). */
  julgar(S, o) {
    const N = o.fatos.length, ok = e => e[1][S.causa].includes(S.ev[o.fatos.indexOf(e)]), n = o.fatos.filter(ok).length, falta = o.dev.filter(k => !S.risco.includes(k)), sobra = S.risco.filter(k => !o.dev.includes(k)), nr = falta.length > o.dev.length / 2 ? 'c' : falta.length || sobra.length > 1 ? 'b' : 'a', certa = S.causa === o.certa;
    const leu = `<p>${n} de ${N} leituras coerentes com a causa que você apontou.`, demais = 'Quando tudo é risco, fica difícil saber o que vigiar.';
    return [{ k: 'Diagnóstico', n: certa ? 'a' : 'c', un: o.un[0], pista: `<p>${o.pista}</p>`, h: `<p>${o.diag[S.causa]}</p>` },
      { k: 'Evidências', n: n === N ? 'a' : n > N / 2 ? 'b' : 'c', un: o.un[1], pista: leu + ' Para cada fato, pergunte: ele seria diferente se a causa fosse outra?</p>', h: leu + `</p><ul>${o.fatos.map(e => `<li><strong>${e[0]}</strong> ${ok(e) ? '' : 'A sua leitura não se sustenta. '}${e[2]}</li>`).join('')}</ul>` },
      { k: 'Alternativas', n: o.alt.n, un: o.un[2], pista: `<p>${o.alt.pista}</p>`, h: `<p>${o.alt.h}</p>` },
      { k: 'Riscos', n: nr, un: o.un[3], pista: falta.length ? `<p>Sua decisão deixa em aberto ${falta.length === 1 ? 'um risco que você não marcou' : `${falta.length} riscos que você não marcou`}. Pense no que precisa dar certo para ela funcionar.</p>` : `<p>Você marcou riscos que esta decisão não cria. ${demais}</p>`,
        h: falta.length ? `<p>Sua decisão deixa riscos em aberto que você não marcou:</p><ul>${falta.map(k => `<li>${o.riscos[k]}</li>`).join('')}</ul>` : nr === 'b' ? `<p>Você viu os riscos principais, mas marcou outros que esta decisão não cria. ${demais}</p>` : '<p>Você previu os principais riscos da combinação que escolheu.</p>' }];
  },
  /* Primeiro problema grave, depois os leves. graves e leves: [condição, explicação, pista]. */
  opcoes(S, graves, leves, bom) {
    const f = l => l.find(x => x[0]), g = f(graves), l = g || f([...leves, [S.descarte.trim().length <= 20, bom + ' Faltou dizer o que você descartou e por quê.', 'Faltou dizer o que você descartou e por quê. Sem isso, não houve comparação.'], [S.med.length > 3, bom + ' São muitas mudanças ao mesmo tempo: se algo piorar, ninguém saberá qual foi a causa.', 'São muitas mudanças ao mesmo tempo. Se algo piorar, ninguém saberá qual delas foi a causa.']]);
    return l ? { n: g ? 'c' : 'b', h: l[1], pista: l[2] } : { n: 'a', h: bom, pista: '' };
  },
  /* Diário: ev[medida] = (S, r) => [[meses depois do início, texto]]. extra(S, r, fase) acrescenta o resto. */
  diarios(ev, extra, meio = 3, fim = 12) {
    const de = (m, t, S, r) => m.flatMap(k => ev[k](S, r, t).map(([d, x]) => [t + d, x]));
    return { comeco: (S, r) => [...de(S.med, 1, S, r), ...extra(S, r, 1), ...r.fatos].filter(x => x[0] <= meio),
      depois: (S, r, m) => [...de(S.med, 1, S, r), [meio + 1, m.titulo + '. ' + m.texto], ...de(S.med2.filter(k => !S.med.includes(k)), meio + 1, S, r), ...extra(S, r, 2), ...r.fatos].filter(x => x[0] > meio && x[0] <= fim) };
  },
  data: t => new Date(t).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' }),
  /* ---------- Situação ---------- */
  feito: id => E.casos[id] || { tent: [], andamento: null },
  instancia(c, v) { const k = c.id + '/' + v; if (!this.prontos[k]) { const m = c.montar(c.versoes[v]); if (c.piloto) m.docs = [['Antes de começar', m.ajuda], ...m.docs]; this.prontos[k] = { ...m, id: c.id }; } return this.prontos[k]; },
  /* Pilotos: abertos a todos, sem coroa e sem espera. */
  coroa: id => !Caso.por(id)?.piloto && (Caso.feito(id).tent.some(t => t.coroa) || !!Caso.feito(id).andamento?.coroa),
  volta(id) { const t = this.feito(id).tent.at(-1); return t && !this.por(id)?.piloto && !this.coroa(id) ? t.fechada + this.ESPERA * DIA : 0; },
  situacao(c) {
    const f = this.feito(c.id); if (f.andamento) return 'andamento'; if (this.coroa(c.id)) return 'coroa';
    if (f.tent.length) return Date.now() < this.volta(c.id) ? 'espera' : 'refazer';
    return c.piloto || c.unidades.every(u => pronta(UID[u])) ? 'aberto' : 'bloqueado';
  },
  falta(u) { const l = !un(u.id).conceito, n = Math.max(0, 2 - certasDe(u)), a = n === 1 ? '1 exercício' : '2 exercícios'; return l ? (n ? `Ler e acertar ${a} de primeira` : 'Concluir a leitura') : `Acertar mais ${a} de primeira`; },
  /* Unidades dos pontos frágeis voltam às Revisões: até duas questões já respondidas de cada uma. */
  reforco() {
    const l = [];
    for (const c of CASOS) { const t = this.feito(c.id).tent.at(-1); if (!t || t.coroa || c.piloto) continue;
      for (const u of t.rever) if (Object.hasOwn(UID, u)) { const qs = UID[u].exercicios.filter(q => q.tipo !== 'escrita' && !q.oraculo && tent(q.id).length), novas = qs.filter(q => ultima(q.id).t > t.fechada).length;
        l.push(...qs.filter(q => ultima(q.id).t <= t.fechada).sort((a, b) => ultima(a.id).t - ultima(b.id).t).slice(0, Math.max(0, 2 - novas)).map(q => q.id)); } }
    return [...new Set(l)];
  },
  /* ---------- Salvamento: aceita só o que reconhece ---------- */
  limparTentativa(c, x) {
    if (!obj(x) || !Number.isFinite(x.t0) || !(x.versao in c.versoes)) return null;
    const k = this.instancia(c, x.versao), so = (l, o) => Array.isArray(l) ? [...new Set(l.filter(i => typeof i === 'string' && Object.hasOwn(o, i)))] : [], tx = t => typeof t === 'string' ? t : '', num = n => Number.isFinite(n) ? n : 0;
    const s = { t0: x.t0, mod: num(x.mod), versao: x.versao, tela: Math.min(6, Math.max(0, num(x.tela) | 0)), abertos: Array.isArray(x.abertos) ? x.abertos.filter(Number.isInteger) : [0],
      perg: so(x.perg, k.perguntas).slice(0, k.maxPerg), causa: Object.hasOwn(k.causas, x.causa || '') ? x.causa : '', ev: {}, med: so(x.med, k.medidas), porque: tx(x.porque), descarte: tx(x.descarte), risco: so(x.risco, k.riscos), prev: {},
      arg: ['basica', 'solida'].includes(x.arg) ? x.arg : '', cen: Object.hasOwn(c.mercados, x.cen || '') ? x.cen : '', med2: Array.isArray(x.med2) ? so(x.med2, k.medidas) : null, tmp: so(x.tmp, k.medidas), ref: tx(x.ref), prem: {},
      fechada: num(x.fechada), dims: Array.isArray(x.dims) ? x.dims.filter(d => 'abc'.includes(d) && d) : [], coroa: x.coroa === true, rever: Array.isArray(x.rever) ? x.rever.filter(u => typeof u === 'string') : [] };
    k.fatos.forEach((_, i) => { if (obj(x.ev) && ['favor', 'contra', 'neutro'].includes(x.ev[i])) s.ev[i] = x.ev[i]; });
    for (const p of k.previsoes) if (obj(x.prev) && p.ops.some(o => o[0] === x.prev[p.k])) s.prev[p.k] = x.prev[p.k];
    for (const p of k.premissas) s.prem[p.k] = obj(x.prem) && Number.isFinite(x.prem[p.k]) ? Math.min(p.max, Math.max(p.min, x.prem[p.k])) : p.ini;
    if (!s.fechada || !s.cen) { s.tela = Math.min(s.tela, s.causa ? 2 : 1); s.fechada = 0; s.coroa = false; s.dims = []; }
    return s;
  },
  limpar(d, e) {
    for (const id in obj(d) ? d : {}) { const c = this.por(id), x = d[id]; if (!obj(x)) continue; if (!c) { e.extra.casos[id] = x; continue; }
      const tent = (Array.isArray(x.tent) ? x.tent : []).map(t => this.limparTentativa(c, t)).filter(t => t?.fechada).sort((a, b) => a.t0 - b.t0), a = x.andamento && this.limparTentativa(c, x.andamento);
      e.casos[id] = { tent, andamento: a && !tent.some(t => t.t0 === a.t0) ? a : null }; }
  },
  fundir(d) {
    for (const id in d.casos) { const o = d.casos[id], m = E.casos[id]; if (!m) { E.casos[id] = o; continue; }
      for (const t of o.tent) { const i = m.tent.findIndex(x => x.t0 === t.t0); if (i < 0) m.tent.push(t); else if (t.mod > m.tent[i].mod) m.tent[i] = t; }
      m.tent.sort((a, b) => a.t0 - b.t0);
      if (o.andamento && !(m.andamento?.mod >= o.andamento.mod)) m.andamento = o.andamento;
      if (m.andamento && m.tent.some(t => t.t0 === m.andamento.t0)) m.andamento = null; }
  },
  /* ---------- Tela dos casos ---------- */
  coroaSvg(id) { const t = this.feito(id).tent.at(-1) || this.feito(id).andamento, n = this.coroa(id) ? 7 : Math.min(6, (t?.dims || []).filter(d => d === 'a').length); return louros(n, n, this.coroa(id) ? ICO.certo : ICO.casos); },
  cartao(c) {
    const st = this.situacao(c), n = c.unidades.filter(u => pronta(UID[u])).length, f = this.feito(c.id), ir = (r, t, k = 'bt') => `<a class="${k}" href="#/caso/${c.id}${r}">${t}</a>`;
    const acao = { aberto: ir('', 'Abrir o dossiê'), andamento: ir('', 'Continuar'), espera: `<span class="trava">${ICO.espera}Volta em ${this.data(this.volta(c.id))}</span>` + ir('/rever', 'Rever a análise', 'bt2'), refazer: ir('', 'Tentar de novo') + ir('/rever', 'Rever a análise', 'bt2'), coroa: ir('/rever', 'Rever o caso', 'bt2') }[st];
    const nota = { bloqueado: `Conclua ${c.unidades.length - n === 1 ? 'a unidade que falta' : `as ${c.unidades.length - n} unidades que faltam`} para abrir este caso.`, aberto: 'Liberado. Você já estudou o que ele pede.', andamento: f.andamento && `Parado em: ${this.ETAPAS[f.andamento.tela]}.`, espera: 'Os números e o mercado mudam na próxima tentativa. Enquanto isso, reveja os pontos frágeis.', refazer: 'A espera acabou. Os números e o mercado mudaram.', coroa: `Coroa conquistada${f.tent.findIndex(t => t.coroa) > 0 ? ` na tentativa ${f.tent.findIndex(t => t.coroa) + 1}` : ''}.` }[st];
    const topo = (extra = '') => `<div class="cc-topo">${this.coroa(c.id) || f.tent.length && !c.piloto ? `<span class="cc-sim com">${louros(this.folhas(c.id), this.folhas(c.id), this.capitel(c.nivel))}</span>` : `<span class="cc-sim">${this.capitel(c.nivel)}</span>`}<p class="cc-niv"><b>${this.NIVEIS[c.nivel]}</b>${extra}<span>${c.tempo}</span></p></div><h3>${c.empresa}</h3><p class="cc-res">${c.resumo}</p>`;
    const classe = `caso-c n-${c.nivel} ${c.piloto ? 'piloto ' : ''}${st}`;
    if (c.piloto) return `<li class="${classe}">${topo(' · piloto')}<p class="cc-inf">${{ aberto: 'Aberto a todos. Não é preciso ter estudado antes.', andamento: nota, refazer: `Você já jogou ${f.tent.length === 1 ? 'uma vez' : f.tent.length + ' vezes'}. Os números e o mercado mudam a cada tentativa.` }[st]}</p><div class="acao">${st === 'aberto' ? ir('', 'Jogar agora') : st === 'andamento' ? ir('', 'Continuar') : ir('', 'Jogar de novo') + ir('/rever', 'Rever o caso', 'bt2')}</div></li>`;
    const falta = c.unidades.length - n;
    return `<li class="${classe}">${topo()}${st === 'bloqueado' ? '' : `<p class="cc-inf">${nota}</p>`}
    <details class="cc-uni"><summary>${st === 'bloqueado' ? `${ICO.trava}<b>Bloqueado</b> · ` : ''}${falta ? `${n} de ${c.unidades.length} unidades` : `As ${c.unidades.length} unidades do caso`}</summary><ul class="usa">${c.unidades.map(id => { const u = UID[id], ok = pronta(u); return `<li class="${ok ? 'ok' : ''}"><a href="${ok ? `#/unidade/${id}/0` : passo(u)[1]}"><span class="caixa">${ok ? ICO.certo : ''}</span><span><b>${id}</b> ${u.titulo}${ok ? '<span class="so-leitor">, concluída</span>' : `<small>${this.falta(u)}</small>`}</span>${ok ? '' : ICO.seta}</a></li>`; }).join('')}</ul></details>${st === 'bloqueado' ? '' : `<div class="acao">${acao}</div>`}</li>`;
  },
  folhas(id) { const t = this.feito(id).tent.at(-1); return this.coroa(id) ? 7 : Math.min(6, (t?.dims || []).filter(d => d === 'a').length); },
  /* As três ordens das colunas gregas, da mais simples à mais trabalhada, marcam o nível. */
  capitel(n) {
    const fuste = '<path d="M21 40V62M27 40V62M32 40V62M37 40V62M43 40V62"/>';
    return `<svg class="cap" viewBox="0 0 64 64" aria-hidden="true">${{
      inicial: `<path d="M8 13H56V21H8ZM12 21C13 29 18 33 21 34H43C46 33 51 29 52 21M20 37H44"/>${fuste}`,
      intermediario: `<path d="M10 9H54V14H10ZM14 14C6 14 3 20 4 26 5 32 11 35 16 33 20 31 21 26 18 23 15 21 11 23 12 26 12 27.500 13.500 28 14.500 27.500M50 14C58 14 61 20 60 26 59 32 53 35 48 33 44 31 43 26 46 23 49 21 53 23 52 26 52 27.500 50.500 28 49.500 27.500M19 23C26 28 38 28 45 23M22 34H42M20 37H44"/>${fuste}`,
      complexo: `<path d="M6 5C18 10 46 10 58 5V10C46 14 18 14 6 10ZM20 37H44"/><path d="M21 36C14 34 11 29 13 24 17 25 21 29 21 36M43 36C50 34 53 29 51 24 47 25 43 29 43 36M32 36C26 32 26 24 32 20 38 24 38 32 32 36M32 35V25M24 36C20 30 21 25 24 22M40 36C44 30 43 25 40 22M16 24C11 22 8 17 11 14 15 13 17 17 14.500 19M48 24C53 22 56 17 53 14 49 13 47 17 49.500 19M27 21C24 17 26 14 29 15M37 21C40 17 38 14 35 15"/>${fuste}` }[n]}</svg>`;
  },
  lista() {
    const pil = CASOS.filter(c => c.piloto), ab = CASOS.filter(c => !c.piloto), ok = ab.filter(c => this.situacao(c) !== 'bloqueado').length, co = ab.filter(c => this.coroa(c.id)).length, ordem = Object.keys(this.NIVEIS);
    const diz = { inicial: 'Uma decisão, poucos dados.', intermediario: 'Mais dados, e eles nem sempre concordam.', complexo: 'Muitos dados, causas misturadas e consequências longas.' }, livre = c => this.situacao(c) === 'bloqueado' ? 1 : 0;
    return `<h1>Casos</h1><p class="intro">Uma organização, informações incompletas e uma decisão sua. Nem sempre há resposta certa. Sempre há consequência.</p>
    ${pil.length ? `<h2 class="sep">Pilotos: comece por aqui</h2><p>Um caso aberto de cada nível, para você conhecer o formato. Eles não valem coroa.</p><ul class="casos">${pil.sort((a, b) => ordem.indexOf(a.nivel) - ordem.indexOf(b.nivel)).map(c => this.cartao(c)).join('')}</ul>` : ''}
    ${ab.length ? `<h2 class="sep">Para desbloquear</h2><p>Cada caso abre quando você conclui as unidades que ele usa. <strong>${ok} de ${ab.length}</strong> ${ab.length === 1 ? 'liberado' : 'liberados'} · <strong>${co}</strong> ${co === 1 ? 'coroa' : 'coroas'}</p>
    ${ordem.map(n => { const g = ab.filter(c => c.nivel === n).sort((a, b) => livre(a) - livre(b)); return g.length ? `<section class="cc-grupo"><h3>${{ inicial: 'Iniciais', intermediario: 'Intermediários', complexo: 'Complexos' }[n]} <span>${g.length}</span></h3><p class="m2">${diz[n]}</p><ul class="casos">${g.map(c => this.cartao(c)).join('')}</ul></section>` : ''; }).join('')}` : ''}
    <details class="regras"><summary>Como se ganha a coroa</summary><p>A SOPHIA avalia o seu raciocínio em cinco dimensões, antes de o resultado aparecer. Ganha a coroa quem não tem nenhuma frágil e tem pelo menos três sólidas. O dinheiro que sobra no fim não conta: uma boa decisão pode dar errado, e uma ruim pode dar certo por sorte.</p><p>Sem coroa, o caso volta em ${this.ESPERA} dias, com outros números e outro mercado. A comparação com as outras decisões fica guardada até lá.</p></details>`;
  },
  /* Linha no fim da unidade: que caso ela ajuda a abrir. */
  aviso(id) {
    const l = CASOS.filter(c => !c.piloto && c.unidades.includes(id)); if (!l.length) return '';
    return `<div class="ajuda-caso">${l.map(c => { const st = this.situacao(c), f = c.unidades.filter(u => !pronta(UID[u])), so = f.length === 1 && f[0] === id; return `<a href="#/casos">${st === 'bloqueado' ? ICO.trava : ICO.casos}<span>${st === 'bloqueado' ? `Esta unidade ajuda a abrir o caso <b>${c.empresa}</b>. ${so ? 'Só falta ela.' : `Faltam ${f.length} unidades.`}` : `Esta unidade é usada no caso <b>${c.empresa}</b>, ${{ aberto: 'já liberado', andamento: 'em andamento', espera: 'em espera', refazer: 'pronto para nova tentativa', coroa: 'com a coroa conquistada' }[st]}.`}</span>${ICO.seta}</a>`; }).join('')}</div>`;
  },
  /* Casos que acabaram de abrir com a última unidade concluída. */
  abriu: id => CASOS.filter(c => !c.piloto && c.unidades.includes(id) && Caso.situacao(c) === 'aberto').map(c => c.empresa),
  /* ---------- Um caso ---------- */
  atual: null, S: null, K: null,
  abrir(id, modo) {
    const c = this.por(id); if (!c) return T.nada(); const st = this.situacao(c), f = E.casos[id];
    if (modo === 'rever') { if (!f?.tent.length) return this.lista(); if (this.ver !== id) { this.ver = id; this.tv = 3; } this.S = f.tent.at(-1); }
    else { this.ver = null; if (['bloqueado', 'espera', 'coroa'].includes(st)) return this.lista();
      if (st !== 'andamento') { const n = f?.tent.length || 0; (E.casos[id] ||= { tent: [], andamento: null }).andamento = this.limparTentativa(c, { t0: Date.now(), mod: Date.now(), versao: n % c.versoes.length }); this.erro = ''; salvar(); }
      this.S = E.casos[id].andamento; }
    this.atual = c; this.K = this.instancia(c, this.S.versao);
    const t = this.ver ? this.tv : this.S.tela;
    return `<p class="sobre"><a href="#/casos">Casos</a> · ${c.empresa}${this.ver ? ' · tentativa anterior' : ''}</p><ol class="andar" aria-label="Etapas do caso">${this.ETAPAS.map((e, i) => `<li class="${i < t ? 'foi' : i === t ? 'aqui' : ''}" ${i === t ? 'aria-current="step"' : ''}>${e}</li>`).join('')}</ol><div class="caso-t">${this.telas[t].call(this)}</div>`;
  },
  livre() { return this.atual.piloto || this.coroa(this.atual.id); },
  dossie() { const S = this.S, K = this.K; return `<aside class="dossie" aria-label="Dossiê"><h2>Dossiê</h2>${[...K.docs.map(d => [d[0], d[1], '']), ...S.perg.map(k => [K.perguntas[k][1], K.perguntas[k][2], 'novo'])].map(([t, h, c], i) => `<details class="${c}" data-doc="${i}" ${S.abertos.includes(i) ? 'open' : ''}><summary>${t}</summary><div>${h}</div></details>`).join('')}<p class="calib">${K.fonte}</p></aside>`; },
  ops(tipo, nome, o, sel, dis = () => false) { return Object.entries(o).map(([k, v]) => `<label class="op2"><input type="${tipo}" name="${nome}" value="${k}" data-k="${nome}" ${sel(k) ? 'checked' : ''} ${dis(k) ? 'disabled' : ''}><span>${Array.isArray(v) ? `<b>${v[0]}</b>${v[1] ? `<span>${v[1]}</span>` : ''}` : v}</span></label>`).join(''); },
  trio(nome, ops, v) { return `<div class="trio" role="radiogroup">${ops.map(([k, t]) => `<label><input type="radio" name="${nome}" value="${k}" data-k="${nome}" ${v === k ? 'checked' : ''}>${t}</label>`).join('')}</div>`; },
  pe(t, a = 'casoSegue') { const n = this.ver ? this.tv : this.S.tela, v = n > 0 && n !== 3; return `<p class="erro" id="erro" role="alert" tabindex="-1">${this.erro}</p><div class="acoes"><button type="button" class="bt" data-a="${a}">${t}</button>${v ? '<button type="button" class="bt2" data-a="casoVolta">Voltar</button>' : ''}</div>`; },
  avaliacao(S = this.S, K = this.K) {
    const l = K.avaliar(S), cens = Object.keys(this.atual.mercados).map(c => K.prever(K.simular(S.med, c))), fora = K.previsoes.filter(p => !cens.some(r => r[p.k] === S.prev[p.k])), n = fora.length ? fora.length > 1 ? 'c' : 'b' : 'a';
    l.push({ k: 'Previsão', n, un: K.unPrevisao, h: fora.length ? `<p>Em nenhum dos mercados possíveis a sua decisão levaria ao que você previu sobre: ${fora.map(p => p.nome).join(', ')}.</p>` : '<p>O que você previu era possível com os dados da época. Prever bem não é adivinhar o mercado, é saber até onde a decisão pode chegar.</p>', pista: `<p>Reveja a previsão sobre: ${fora.map(p => p.nome).join(', ')}. Refaça a conta em um mercado bom e em um ruim.</p>` });
    return l;
  },
  fechar() { const S = this.S, l = this.avaliacao(); S.dims = l.map(d => d.n); S.rever = [...new Set(l.filter(d => d.n === 'c').flatMap(d => d.un))]; if (!S.rever.length) S.rever = [...new Set(l.filter(d => d.n === 'b').flatMap(d => d.un))]; S.coroa = !S.dims.includes('c') && S.dims.filter(d => d === 'a').length >= 3; S.fechada = Date.now();
    const c = Object.keys(this.atual.mercados), antes = this.feito(this.atual.id).tent.at(-1)?.cen, l2 = c.filter(x => x !== antes); S.cen = l2[Math.floor(Math.random() * l2.length)]; },
  nomes(m) { const t = m.length ? m.map(k => this.K.curto[k]).join(' + ') : this.K.curto.nada; return t[0].toUpperCase() + t.slice(1); },
  conta(r, mes) { return `<details class="abre-conta"><summary>De onde vem o resultado do mês ${mes}</summary><table class="p">${this.K.conta(r, mes).map(([t, v, tot]) => { const n = (this.K.valor?.f || this.rs)(v); return `<tr><td>${tot ? `<strong>${t}</strong>` : t}</td><td class="n">${tot ? `<strong>${n}</strong>` : n}</td></tr>`; }).join('')}</table></details>`; },
  fatos(r, mes) { return `<div class="fatos">${this.K.indicadores(r, mes).map(([v, t]) => `<div><b>${v}</b><span>${t}</span></div>`).join('')}</div>`; },
  grafico(m1, m2, cen) {
    const K = this.K, f = K.fim, me = K.meio, W = innerWidth < 900 ? 480 : 900, H = 300, L = 84, R = W - 110, seu = K.simular(m1, cen, m2).pt, t3 = Object.keys(this.atual.mercados).map(c => K.simular(m1, c, m2).pt), tudo = [...t3.flat(), 0], mx = Math.max(...tudo) * 1.08 || (Math.min(...tudo) < 0 ? 0 : 10), mn = Math.min(...tudo);
    const x = i => L + (R - L) * i / f, y = v => 20 + (H - 60) * (mx - v) / (mx - mn), li = a => a.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(''), hi = seu.map((_, i) => Math.max(...t3.map(a => a[i]))), lo = seu.map((_, i) => Math.min(...t3.map(a => a[i]))), mi = K.valor?.f || (v => (v < 0 ? '−' : '') + (Math.abs(v) >= 999500 ? Math.abs(v / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' mi' : Math.abs(Math.round(v / 1000)) + ' mil'));
    return `<svg class="gr" viewBox="0 0 ${W} ${H}" role="img" aria-label="${K.valor?.nome || 'Caixa'} em ${f} meses: começa em ${mi(seu[0])} e termina em ${mi(seu[f])}."><path class="faixa" d="${li(hi)}${lo.map((v, i) => `L${x(i).toFixed(1)} ${y(v).toFixed(1)}`).reverse().join('')}Z"/><path class="e" d="M${L} ${y(0)}H${R}"/><path class="z" d="M${x(me)} 20V${H - 40}"/><path class="lin" d="${li(seu)}"/><text x="0" y="${y(0) + 6}">${K.valor ? 0 : 'R$ 0'}</text>${Math.abs(y(seu[0]) - y(0)) > 22 ? `<text x="0" y="${y(seu[0]) + 6}">${mi(seu[0])}</text>` : ''}<text class="seu" x="${R + 10}" y="${y(seu[f]) + 6}">${mi(seu[f])}</text><text x="${x(me) - 30}" y="${H - 14}">mês ${me}</text><text x="${x(f) - 44}" y="${H - 14}">mês ${f}</text></svg>`;
  },
  combinacoes: K => { const k = Object.keys(K.medidas); return Array.from({ length: 2 ** k.length }, (_, i) => k.filter((_, j) => i >> j & 1)); },
  tabela() {
    const S = this.S, K = this.K, ig = (a, b) => a.length === b.length && a.every(k => b.includes(k)), ms = Object.keys(this.atual.mercados), prem = S.prem;
    const todas = this.combinacoes(K).map(m => [m, ms.map(c => K.simular(m, c, m, prem))]), mx = ms.map((_, i) => Math.max(...todas.map(x => x[1][i].fim))), ordem = todas.sort((a, b) => a[0].length - b[0].length), melhor = ms.map((_, i) => ordem.find(x => x[1][i].fim === mx[i])), l = ordem.filter(x => x[0].length < 2 || ig(x[0], S.med) || melhor.includes(x));
    return `<div class="rola" id="tabela-caso"><table class="p cmp"><tr><th>Decisão</th>${ms.map(c => `<th class="n">${this.atual.mercados[c].nome}</th>`).join('')}</tr>${l.map(([m, r]) => `<tr class="${ig(m, S.med) ? 'eu' : ''}"><td>${this.nomes(m)}${ig(m, S.med) ? ' (a sua)' : ''}</td>${r.map((x, i) => `<td class="n ${(K.critico ? K.critico(x) : x.min < 0) ? 'neg' : ''} ${x.fim === mx[i] ? 'mx' : ''}">${(K.valor?.f || this.mil)(x.fim)}${K.celula(x).map(t => `<small>${t}</small>`).join('')}</td>`).join('')}</tr>`).join('')}</table></div>`;
  },
  telas: [
    function () { const S = this.S, K = this.K; return `<div class="mesa2">${this.dossie()}<div class="analise"><h1>O que você quer saber?</h1>${K.textos.investigar}${this.ops('checkbox', 'perg', Object.fromEntries(Object.entries(K.perguntas).map(([k, v]) => [k, v[0]])), k => S.perg.includes(k), k => S.perg.includes(k) || S.perg.length >= K.maxPerg)}<p class="calib">${S.perg.length ? 'O que você descobriu entrou no dossiê.' : 'O que você pedir entra no dossiê e não pode ser trocado.'}</p>${this.pe('Fazer o diagnóstico')}</div></div>`; },
    function () { const S = this.S, K = this.K; return `<div class="mesa2">${this.dossie()}<div class="analise"><h1>${K.textos.pergunta}</h1>${K.textos.diagnosticar}${this.ops('radio', 'causa', K.causas, k => S.causa === k)}<h3>O que cada fato diz sobre essa causa?</h3><p>"A favor" reforça a causa que você escolheu. "Contra" a enfraquece. "Não ajuda" vale para o fato que seria verdade de qualquer jeito.</p>${K.fatos.map((e, i) => `<div class="ev"><p>${e[0]}</p>${this.trio('ev' + i, [['favor', 'A favor'], ['contra', 'Contra'], ['neutro', 'Não ajuda']], S.ev[i])}</div>`).join('')}${this.pe('Tomar a decisão')}</div></div>`; },
    function () { const S = this.S, K = this.K; return `<div class="mesa2">${this.dossie()}<div class="analise"><h1>${K.textos.decisao}</h1>${K.textos.decidir}${this.ops('checkbox', 'med', K.medidas, k => S.med.includes(k))}<label class="rot2" for="cs-porque">Por que essa decisão?</label><textarea id="cs-porque" rows="4" data-k="porque">${esc(S.porque)}</textarea><label class="rot2" for="cs-descarte">O que você descartou, e por quê?</label><textarea id="cs-descarte" rows="3" data-k="descarte">${esc(S.descarte)}</textarea><h3>Que riscos ela traz?</h3><p>Marque os que a sua decisão cria ou deixa em aberto.</p>${this.ops('checkbox', 'risco', K.riscos, k => S.risco.includes(k))}<h3>O que você espera em ${K.fim} meses?</h3>${K.previsoes.map(p => `<p class="pq">${p.t}</p>${this.trio('prev-' + p.k, p.ops, S.prev[p.k])}`).join('')}${this.pe('Fechar a decisão')}<p class="calib">Depois de fechar, a decisão não muda.</p></div></div>`; },
    function () { const S = this.S, K = this.K, livre = this.livre(), l = this.avaliacao(), ruim = S.dims.map((d, i) => d === 'c' ? l[i].k.toLowerCase() : '').filter(Boolean);
      return `<div class="larga"><h1>Antes do resultado, o seu raciocínio</h1><p class="intro">Esta análise olha só para o que você podia saber na hora de decidir. O resultado ainda não existe: uma boa decisão pode dar errado, e uma ruim pode dar certo por sorte.</p>${l.map(d => `<section class="dim"><div><h3>${d.k}</h3><span class="nv ${d.n}">${this.FORCA[d.n]}</span></div><div>${livre || d.n === 'a' ? d.h : d.pista}</div></section>`).join('')}
      <section class="dim"><div><h3>Argumentação</h3><span class="nv">Você avalia</span></div><div><p>A SOPHIA não consegue julgar um texto livre. Compare o seu com dois exemplos e diga de qual ele mais se aproxima.</p><p class="pre seu-texto">${esc(S.porque)}</p>${livre ? '' : '<p class="calib">Os exemplos são de outra empresa, uma padaria, para não entregar nada deste caso.</p>'}${this.ops('radio', 'arg', livre ? K.exemplos : this.NEUTROS, k => S.arg === k, () => !!this.ver)}<p>${S.arg === 'solida' ? 'Confira se o seu texto também tem um número, uma alternativa descartada e uma condição para mudar de ideia.' : S.arg ? 'Faltam três coisas nesse tipo de resposta: um número que sustente, o motivo de descartar as outras e o que faria você mudar de ideia.' : ''}</p></div></section>
      ${this.atual.piloto ? `<section class="veredito"><span class="louros">${ICO.casos}</span><div><h2>${S.coroa ? 'Este raciocínio valeria uma coroa' : 'Num caso para valer, ainda faltaria um pouco'}</h2><p>${S.coroa ? 'Nenhuma dimensão frágil e pelo menos três sólidas.' : ruim.length ? `Ficou frágil em: ${ruim.join(', ')}.` : 'Nada ficou frágil, mas seriam precisas três dimensões sólidas.'} Pilotos não dão coroa. Aqui, as explicações já aparecem completas.</p></div></section>` : `<section class="veredito ${S.coroa ? 'ouro' : ''}">${this.coroaSvg(this.atual.id)}<div><h2>${S.coroa ? 'A coroa deste caso é sua' : 'Ainda sem coroa'}</h2><p>${S.coroa ? `Nenhuma dimensão frágil e ${S.dims.filter(d => d === 'a').length} sólidas. Isso vale qualquer que seja o resultado a seguir.` : `${ruim.length ? `Ficou frágil em: ${ruim.join(', ')}.` : 'Nada ficou frágil, mas são precisas três dimensões sólidas.'} O caso volta em ${this.data(S.fechada + this.ESPERA * DIA)}, com outros números e outro mercado. Até lá, as explicações completas ficam guardadas, para você não voltar com a resposta pronta.`}</p></div></section>`}${this.pe('Ver o que aconteceu')}</div>`; },
    function () { const S = this.S, K = this.K, me = K.meio, m = this.atual.mercados[S.cen];
      if (!S.med2) { const r = K.simular(S.med, S.cen); return `<div class="larga"><h1>Depois de ${me} meses</h1>${this.fatos(r, me)}${this.conta(r, me)}<h3>O que aconteceu no caminho</h3>${this.diario(K.comeco(S, r))}<section class="vire"><h2>${m.titulo}</h2><p>${m.texto}</p></section><h3>Você muda alguma coisa?</h3>${K.textos.mudar}${this.ops('checkbox', 'med2', Object.fromEntries(Object.entries(K.medidas).map(([k, v]) => [k, S.med.includes(k) ? v : K.depoisMedida?.[k] || v])), k => S.med.includes(k) || S.tmp.includes(k), k => S.med.includes(k))}${this.pe(`Seguir até o mês ${K.fim}`, 'casoFim')}</div>`; }
      const r = K.simular(S.med, S.cen, S.med2); return `<div class="larga"><h1>Depois de ${K.fim} meses</h1>${this.fatos(r, K.fim)}${this.conta(r, K.fim)}<h3>O que aconteceu no caminho</h3>${this.diario(K.depois(S, r, m))}<h3>${K.valor?.nome || 'Caixa'}, mês a mês</h3>${this.grafico(S.med, S.med2, S.cen)}<p class="calib">A linha é o que aconteceu. A faixa mostra onde ela poderia estar se o mercado tivesse ido para outro lado.</p><h3>O que não se mede em reais</h3><ul class="efs">${K.efeitos(S, r).map(([d, t, p]) => `<li>${this.seta(d)}<strong>${t}</strong><p>${p}</p></li>`).join('')}</ul><p class="calib">Sem números de propósito: aqui o modelo só indica a direção e o motivo.</p>${this.pe('Comparar com as outras decisões')}</div>`; },
    function () { const S = this.S, K = this.K;
      if (!this.livre()) return `<div class="larga"><h1>E se tivesse sido diferente?</h1><section class="guardado">${ICO.trava}<div><h2>Guardado até a coroa</h2><p>Aqui você vai comparar a sua decisão com as outras, em todos os mercados, e mexer nas premissas mais frágeis. Abrir agora entregaria a resposta da próxima tentativa.</p></div></section>${this.pe('Refletir')}</div>`;
      return `<div class="larga"><h1>E se tivesse sido diferente?</h1><p class="intro">${K.rotulo ? '' : `Caixa no mês ${K.fim} se a decisão fosse tomada no início e nada mudasse depois. `}O traço dourado marca o maior valor de cada mercado, entre as ${2 ** Object.keys(K.medidas).length} combinações possíveis. Dinheiro não é tudo: veja também as outras linhas.</p>${K.rotulo ? `<p>${K.rotulo.texto} A tabela supõe que a decisão foi tomada no início e nada mudou depois.</p>` : ''}${this.tabela()}<p class="calib">${K.rotulo?.vermelho || 'Em vermelho, o caixa ficou negativo em algum mês.'}</p><section class="prem"><h3>Mexa nas premissas mais frágeis</h3>${K.premissas.map(p => `<p><label for="pr-${p.k}">${p.t}: <strong id="prv-${p.k}">${p.f(S.prem[p.k])}</strong></label></p><p><input type="range" id="pr-${p.k}" data-k="prem-${p.k}" min="${p.min}" max="${p.max}" step="${p.passo}" value="${S.prem[p.k]}"></p>`).join('')}<p class="calib">Ninguém sabe esses números na hora de decidir. Se a melhor decisão muda quando você mexe neles, vale investigar antes.</p></section><details class="abre-conta"><summary>Todas as premissas deste modelo</summary>${K.modelo}</details>${this.pe('Refletir')}</div>`; },
    function () { const S = this.S, K = this.K, r = K.simular(S.med, S.cen, S.med2), o = K.prever(r), bom = K.foiBem(r), nome = (p, v, i) => p.ops.find(x => x[0] === v)?.[i] || '';
      return `<div class="larga"><h1>O que fica</h1><h3>O que você previu e o que ocorreu</h3><table class="p"><tr><th></th><th>Você esperava</th><th>Aconteceu</th></tr>${K.previsoes.map(p => `<tr><td>${p.nome[0].toUpperCase() + p.nome.slice(1)}</td><td>${nome(p, S.prev[p.k], 1)}</td><td>${nome(p, o[p.k], 2) || nome(p, o[p.k], 1)}</td></tr>`).join('')}</table>
      <h3>Raciocínio e resultado</h3><p>${S.coroa ? (bom ? 'Raciocínio firme e bom resultado. Veja na comparação se ele também resistiria aos outros mercados.' : 'O raciocínio foi firme, e o resultado não ajudou. Volte ao mês em que as coisas mudaram: ainda dava tempo de agir?') : (bom ? 'O resultado foi bom, mas o raciocínio teve pontos frágeis. Parte disso foi sorte. Em outro mercado, a mesma decisão poderia ter custado caro.' : 'O raciocínio teve pontos frágeis, e o resultado mostrou isso.')}</p><p>Desta vez, o mercado foi: <strong>${this.atual.mercados[S.cen].nome.toLowerCase()}</strong>.</p>
      <h3>Para reforçar</h3>${S.rever.length ? `<p>${this.atual.piloto ? 'Estas unidades da Biblioteca tratam do que ficou menos firme.' : S.coroa ? 'Você ganhou a coroa. Estas unidades ajudam a firmar o que ficou parcial.' : 'Estas unidades voltam às suas Revisões.'}</p><ul class="usa">${S.rever.filter(u => UID[u]).map(u => `<li><a href="#/unidade/${u}/0"><span class="caixa"></span><span><b>${u}</b> ${UID[u].titulo}</span>${ICO.seta}</a></li>`).join('')}</ul>` : `<p>Nenhuma lacuna clara neste caso.${this.atual.piloto ? ` Ele usa as unidades ${this.atual.unidades.join(', ')}, na Biblioteca.` : ''}</p>`}<label class="rot2" for="cs-ref">O que você faria diferente?</label><textarea id="cs-ref" rows="4" data-k="ref">${esc(S.ref)}</textarea>${this.pe(this.ver ? 'Voltar aos casos' : 'Encerrar o caso', 'casoEncerra')}</div>`; }
  ],
  seta: d => `<svg viewBox="0 0 24 24" class="${d > 0 ? 'sobe' : d < 0 ? 'cai' : ''}" role="img" aria-label="${d > 0 ? 'melhora' : d < 0 ? 'piora' : 'sem mudança clara'}"><path d="${d > 0 ? 'M12 20V5M5 12l7-7 7 7' : d < 0 ? 'M12 4v15M5 12l7 7 7-7' : 'M4 12h16'}"/></svg>`,
  /* ---------- Ações ---------- */
  pendencia() {
    const S = this.S, K = this.K;
    return [() => S.perg.length ? '' : 'Peça pelo menos uma informação.', () => !S.causa ? 'Escolha a causa mais provável.' : Object.keys(S.ev).length < K.fatos.length ? 'Diga o que cada fato indica.' : '',
      () => S.porque.trim().length < 40 ? 'Explique a decisão em uma ou duas frases.' : K.previsoes.some(p => !S.prev[p.k]) ? 'Registre o que você espera em cada item.' : '', () => S.arg ? '' : 'Compare o seu texto com os dois exemplos.'][S.tela]?.() || '';
  },
  grava() { const id = this.atual.id; this.S.mod = Date.now(); salvar(); if (!this.ver) this.S = E.casos[id]?.andamento || this.S; },
  mostra() { pintar('main'); scrollTo(0, 0); Passagem.move(document.querySelector('.caso-t'), { opacity: [0, 1], transform: ['translateX(34px)', 'none'] }, 380); },
  segue() { if (this.ver) { this.tv++; return this.mostra(); } this.erro = this.pendencia(); if (this.erro) return pintar('erro'); if (this.S.tela === 2) this.fechar(); this.S.tela++; this.grava(); this.mostra(); },
  voltar() { this.erro = ''; if (this.ver) this.tv--; else { this.S.tela--; this.grava(); } this.mostra(); },
  fim() { this.S.med2 = [...this.S.med, ...this.S.tmp.filter(k => !this.S.med.includes(k))]; this.grava(); this.mostra(); },
  encerra() { if (this.ver) { this.ver = null; location.hash = '#/casos'; return; } const f = E.casos[this.atual.id]; this.grava(); f.tent.push(f.andamento); f.andamento = null; salvar(); location.hash = '#/casos'; },
  muda(c) {
    const S = this.S, k = c.dataset.k, v = c.value, liga = l => c.checked ? [...new Set([...l, v])] : l.filter(x => x !== v); if (this.ver && !k.startsWith('prem-') && k !== 'ref') return;
    const refaz = () => { const y = scrollY, el = `[data-k="${k}"][value="${v}"]`; pintar(); scrollTo(0, y); (document.querySelector(el + ':enabled') || document.querySelector('[data-k="' + k + '"]:enabled'))?.focus({ preventScroll: true }); };
    if (k === 'perg') { S.perg = liga(S.perg); S.abertos = [this.K.docs.length + S.perg.length - 1]; this.erro = ''; this.grava(); return refaz(); }
    if (k === 'arg') { S.arg = v; this.erro = ''; this.grava(); return refaz(); }
    if (k.startsWith('prem-')) { const p = this.K.premissas.find(p => 'prem-' + p.k === k); S.prem[p.k] = +v; document.getElementById('prv-' + p.k).textContent = p.f(+v); document.getElementById('tabela-caso').outerHTML = this.tabela(); clearTimeout(esperaTexto); esperaTexto = setTimeout(() => this.grava(), 400); return; }
    if (k === 'causa') S.causa = v; else if (k.startsWith('ev')) S.ev[k.slice(2)] = v; else if (k === 'med') S.med = liga(S.med); else if (k === 'med2') S.tmp = liga(S.tmp); else if (k === 'risco') S.risco = liga(S.risco); else if (k.startsWith('prev-')) S.prev[k.slice(5)] = v;
    else { S[k] = v; S.mod = Date.now(); clearTimeout(esperaTexto); esperaTexto = setTimeout(() => this.grava(), 400); return; }
    this.grava();
  }
};
document.addEventListener('input', e => { if (e.target.dataset.k && Caso.S) Caso.muda(e.target); });
document.addEventListener('toggle', e => { const d = e.target.dataset?.doc; if (d === undefined || !Caso.S || Caso.ver) return; const S = Caso.S, i = +d; S.abertos = e.target.open ? [...new Set([...S.abertos, i])] : S.abertos.filter(x => x !== i); }, true);
