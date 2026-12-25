/* Telas das ferramentas de gestão. O modelo preenchido fica no progresso (E.modelos), como todo o resto. */
const Ferramenta = {
  POR: Object.fromEntries(FERRAMENTAS.lista.map(f => [f.id, f])),
  ordens: {}, resp: {}, apagar: '', aviso: '',

  /* ---------- Modelo salvo: { t, v: textos por campo, l: linhas } ---------- */
  textos(f) { const m = f.modelo; return [...(m.antes || []), ...(m.campos || []), ...(m.depois || [])].map(c => c[0]); },
  aceita(c, x) { return typeof x === 'string' && (c[2] === 'nota' ? /^[1-5]$/.test(x) : c[2] === 'sim' ? ['sim', 'nao'].includes(x) : c[2] === 'numero' ? /^[\d.,]{1,12}$/.test(x) : c[2] === 'escolha' ? c[3].includes(x) : x !== ''); },
  limpar(d, e) {
    for (const id in d) { const x = d[id]; if (!x || typeof x !== 'object' || !Number.isFinite(x.t)) continue;
      if (!Object.hasOwn(this.POR, id)) { e.extra.modelos[id] = x; continue; }
      const f = this.POR[id], cs = f.modelo.linhas?.colunas || [], v = {};
      for (const k of this.textos(f)) if (typeof x.v?.[k] === 'string' && x.v[k]) v[k] = x.v[k];
      const l = Array.isArray(x.l) ? x.l.slice(0, 200).map(r => Object.fromEntries(cs.filter(c => this.aceita(c, r?.[c[0]])).map(c => [c[0], r[c[0]]]))) : [];
      e.modelos[id] = { t: x.t, v, l }; }
  },
  fundir(d) { for (const id in d.modelos) if (!(E.modelos[id]?.t >= d.modelos[id].t)) E.modelos[id] = d.modelos[id]; },
  tem(id) { const m = E.modelos[id]; return !!m && (Object.values(m.v).some(x => x.trim()) || m.l.some(r => Object.values(r).some(x => x.trim()))); },
  meu(id) { return E.modelos[id] || { t: 0, v: {}, l: [] }; },
  linhas(id) { const l = this.meu(id).l; return l.length ? l : [{}, {}, {}]; },
  mudar(id, faz, ja) { const m = structuredClone(this.meu(id)); if (this.POR[id].modelo.linhas && !m.l.length) m.l = [{}, {}, {}]; faz(m); m.t = Math.max(Date.now(), m.t + 1); E.modelos[id] = m; clearTimeout(esperaTexto); if (ja) salvar(); else esperaTexto = setTimeout(() => { salvar(); const a = document.getElementById('f-aviso'); if (a) a.textContent = this.situacao(); }, 400); },
  situacao: () => Arquivo.ok ? 'O que você escreve fica salvo neste navegador, enquanto digita.' : 'O que você escreveu agora não foi salvo. Salve uma cópia pelo aviso no alto da página.',

  ORDENA: ['gut', 'lnd', 'pareto'],
  /* Resultado de uma linha, que pode depender das outras: [valor para ordenar, texto]. */
  conta: {
    gut: r => r.g && r.u && r.t ? [r.g * r.u * r.t, String(r.g * r.u * r.t)] : [-1, '–'],
    lnd: r => r.h && r.n ? [r.n - r.h, r.n > r.h ? String(r.n - r.h) : 'Já atende'] : [-99, '–'],
    eisenhower: r => [0, r.u && r.i ? { simsim: 'Fazer agora', naosim: 'Marcar um horário', simnao: 'Delegar ou simplificar', naonao: 'Cortar' }[r.u + r.i] : '–'],
    pestel: r => [0, r.m && r.c ? { simsim: 'Agir agora', simnao: 'Criar um cenário', naosim: 'Ajustar na rotina', naonao: 'Deixar de lado' }[r.m + r.c] : '–'],
    porques: r => [0, !r.item?.trim() ? '–' : r.ok === 'sim' && r.prova?.trim() ? 'Pode seguir' : 'Ainda é palpite'],
    kpi: r => [0, !r.item?.trim() ? '–' : !r.hoje?.trim() ? 'Falta o valor de hoje' : !r.meta?.trim() ? 'Falta a meta' : !r.dec?.trim() ? 'Falta a decisão' : 'Completo'],
    bpmn: (r, i) => [0, String(i + 1)],
    pareto(r, i, l) { const p = Desenho.partes(l).find(x => x.r === r); return p ? [p.n, `${Math.round(p.p * 100)}% · ${Math.round(p.ac * 100)}%`] : [-1, '–']; },
    lnt: r => [0, { 'Não sabe fazer': 'Treinar', 'Falta tempo ou ferramenta': 'Mudar a condição', 'Uma regra ou prêmio atrapalha': 'Rever a regra', 'Ainda não sei': 'Observar o trabalho' }[r.causa] || '–']
  },

  /* ---------- Desenho ---------- */
  sinal(id) {
    const d = { swot: 'M8 8h14v14H8zM26 8h14v14H26zM8 26h14v14H8zM26 26h14v14H26z', tows: 'M9 9h9v9H9zM30 9h9v9h-9zM9 30h9v9H9zM30 30h9v9h-9zM19 19l10 10M29 19L19 29', gut: 'M8 40h32M12 40V28h6v12M21 40V19h6v21M30 40V8h6v32', eisenhower: 'M24 6v36M6 24h36M30 10h8v8h-8zM12 14h5M12 32h5M31 32h5',
      scamper: 'M8 24a16 16 0 0 1 27-11.500M40 24a16 16 0 0 1-27 11.500M35 6v7h-7M13 42v-7h7M24 18l6 6-6 6-6-6z', pdca: 'M24 7a17 17 0 0 1 17 17M41 24a17 17 0 0 1-17 17M24 41A17 17 0 0 1 7 24M7 24A17 17 0 0 1 24 7M37 20l4 4 4-4M28 37l-4 4 4 4M11 28l-4-4-4 4M20 11l4-4-4-4', '5s': 'M8 40h32M10 33h28v7H10zM13 26h22v7H13zM16 19h16v7H16zM19 12h10v7H19zM22 6h4v6h-4z',
      okr: 'M24 7a17 17 0 1 0 17 17M24 15a9 9 0 1 0 9 9M24 24L40 8M34 8h6v6', lnt: 'M8 41h12V29H8zM28 41h12V13H28zM14 24v-5M14 14v-2M24 41v-4M24 32v-4M24 23v-4M24 14v-4', lnd: 'M7 41h9v-9h9v-9h9v-9h7M29 7l12 0 0 12',
      pestel: 'M24 6l16 9v18l-16 9-16-9V15zM24 18l6 3v7l-6 3-6-3v-7zM24 6v12M40 15l-10 6M40 33l-10-5M24 42V31M8 33l10-5M8 15l10 6', persona: 'M24 8a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM8 41c1-9 7-13 16-13s15 4 16 13z', mece: 'M18 6h12v9H18zM6 32h9v9H6zM19.500 32h9v9h-9zM33 32h9v9h-9zM24 15v17M10.500 32v-8h27v8', pareto: 'M7 41h34M10 41V18h6v23M19 41V26h6v15M28 41v-9h6v9M13 13l9-5 9-2 9-1', ishikawa: 'M5 24h29M34 16l9 8-9 8zM11 10l7 14M23 10l7 14M11 38l7-14M23 38l7-14', porques: 'M17 15a7 7 0 1 1 10 6c-2 1-3 3-3 6M24 33v1M6 41h36',
      '7p': 'M24 6l4 8 9 1-6 6 1 9-8-4-8 4 1-9-6-6 9-1zM10 41h28M16 36h16', '5w2h': 'M12 7h24v35H12zM19 4h10v6H19zM17 18l2 2 3-4M17 27l2 2 3-4M26 19h6M26 28h6M17 36h15', bpmn: 'M10 20a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM14 24h5M19 19h10v10H19zM29 24h4M39 18l6 6-6 6-6-6zM39 30v9H24V29', smart: 'M12 42V7M12 9h24l-6 8 6 8H12M7 42h10', kpi: 'M7 34a17 17 0 0 1 34 0M24 34l8-11M7 34h5M36 34h5M24 17v4M12 22l3 3' }[id];
    return `<span class="cc-sim"><svg class="cap" viewBox="0 0 48 48" aria-hidden="true"><path d="${d}"/></svg></span>`;
  },
  lista() {
    const card = f => `<li class="caso-c fer-c">${`<div class="cc-topo">${this.sinal(f.id)}<h3>${f.sigla}</h3></div>`}<p class="fer-n">${f.nome}</p><p class="cc-res">${f.frase}</p><div class="acao"><a class="bt2" href="#/ferramenta/${f.id}">${this.tem(f.id) ? 'Continuar o meu modelo' : 'Aprender e usar'}${ICO.seta}</a></div></li>`;
    return `<h1>Ferramentas</h1><p class="intro">Métodos para analisar uma situação, escolher prioridades e agir. Cada um traz os limites, um exemplo e um modelo para você preencher com o seu próprio caso.</p>
    <a class="bt seguir fer-ir" href="#/ferramentas/escolher"><span><b>Qual ferramenta usar?</b><span>${FERRAMENTAS.escolher.length} situações para treinar a escolha</span></span>${ICO.seta}</a>
    ${FERRAMENTAS.grupos.map(([g, t]) => `<section class="cc-grupo"><h3>${t}</h3><ul class="casos">${FERRAMENTAS.lista.filter(f => f.grupo === g).map(card).join('')}</ul></section>`).join('')}`;
  },
  exemplo(f) {
    const [t, pares, tab, des] = f.exemplo;
    return `<p class="fer-caso">${t}</p>${des ? `<div class="rola fer-des" tabindex="0" role="group" aria-label="Desenho do exemplo">${Desenho[des.tipo](des.l || des.v, des.efeito)}</div>` : ''}` + (pares ? `<dl class="fer-ex${f.modelo.quadro ? ' quadros' : ''}">${pares.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`
      : `<div class="rola"><table class="fer-tab"><thead><tr>${tab.colunas.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${tab.linhas.map(l => `<tr>${l.map((c, i) => `<td data-c="${tab.colunas[i]}"${typeof c === 'number' ? ' class="n"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p>${tab.nota}</p>`);
  },
  modelo(f) {
    const m = f.modelo, x = this.meu(f.id), campo = ([k, t, d]) => `<label class="fer-campo"><b>${t}</b><span>${d}</span><textarea rows="3" data-m="fcampo" data-k="${k}">${esc(x.v[k] || '')}</textarea></label>`, L = m.linhas;
    const celula = (c, r, i) => { const [k, t, tipo, ops] = c, v = r[k] || '', id = `f-${i}-${k}`;
      return `<label class="c-${tipo}"><span class="rt">${t}</span>${tipo === 'texto' ? `<textarea id="${id}" rows="1" data-m="flinha" data-i="${i}" data-k="${k}">${esc(v)}</textarea>`
        : tipo === 'numero' ? `<input id="${id}" type="text" inputmode="decimal" autocomplete="off" maxlength="12" data-m="flinha" data-i="${i}" data-k="${k}" value="${esc(v)}">` : `<select id="${id}" data-m="flinha" data-i="${i}" data-k="${k}"><option value="">–</option>${(tipo === 'nota' ? ['1', '2', '3', '4', '5'].map(n => [n, n]) : tipo === 'sim' ? [['sim', 'Sim'], ['nao', 'Não']] : ops.map(o => [o, o])).map(([a, b]) => `<option value="${a}"${a === v ? ' selected' : ''}>${b}</option>`).join('')}</select>`}</label>`; };
    const ls = L && this.linhas(f.id);
    return (m.antes || []).map(campo).join('') + (m.campos ? `<div class="fer-campos${m.quadro ? ' quadros' : ''}">${m.campos.map(campo).join('')}</div>` : '')
      + (L ? `${L.ajuda ? `<p class="m2">${L.ajuda}</p>` : ''}<ol class="fer-linhas" style="--cols:${L.colunas.map(c => c[2] === 'texto' ? 'minmax(0,2fr)' : c[2] === 'escolha' ? 'minmax(0,1.6fr)' : c[2] === 'numero' ? '118px' : '92px').join(' ')} ${['gut', 'lnd', 'bpmn'].includes(L.calculo) ? '92px' : 'minmax(0,1fr)'} 44px">${ls.map((r, i) => `<li>${L.colunas.map(c => celula(c, r, i)).join('')}<div class="c-res"><span class="rt">${L.titulo}</span><output id="f-res-${i}">${this.conta[L.calculo](r, i, ls)[1]}</output></div><button type="button" class="remove" data-a="ferTira" data-i="${i}" aria-label="Remover a linha ${i + 1}">${ICO.x}</button></li>`).join('')}</ol>
      <div class="fer-bts"><button type="button" class="bt2" data-a="ferMais" id="f-mais">Acrescentar linha</button>${this.ORDENA.includes(L.calculo) ? '<button type="button" class="bt2" data-a="ferOrdena" id="f-ord">Ordenar do maior para o menor</button>' : ''}</div>` : '')
      + (m.desenho || L?.desenho ? `<div class="rola fer-des" id="f-des" tabindex="0" role="group" aria-label="Desenho do seu modelo">${this.desenho(f)}</div>` : '')
      + (m.depois || []).map(campo).join('')
      + `<div class="fer-bts"><button type="button" class="bt2" data-a="ferCopia" id="f-copia">Copiar como texto</button><button type="button" class="bt2" data-a="ferApaga" id="f-apaga">${this.apagar === f.id ? 'Confirmar: apagar tudo' : 'Apagar o modelo'}</button></div><p class="calib" id="f-aviso" role="status">${this.aviso || this.situacao()}</p>`;
  },
  desenho(f) { const x = this.meu(f.id), L = f.modelo.linhas; return L ? Desenho[L.desenho](x.l) : Desenho[f.modelo.desenho](x.v, x.v.efeito); },
  /* Pergunta comentada. Não entra no registro de acertos: serve para treinar o uso do método. */
  pergunta(chave, p, ops, certa, fim, titulo) {
    const o = this.ordens[chave] ||= embaralha(ops.map((_, i) => i)), r = this.resp[chave] || {}, k = 'p-' + chave.replace('/', '-');
    let h = `<section class="fer-perg" id="${k}" tabindex="-1"><p class="sobre">${titulo}</p><h3 class="enunciado">${p}</h3>`;
    if (!r.feito) return h + `<fieldset class="ops"><legend class="so-leitor">Alternativas</legend>${o.map(i => `<label class="op"><input type="radio" name="${k}" value="${i}" data-m="fop" data-k="${chave}" ${r.sel === i ? 'checked' : ''}><span>${ops[i][0]}</span></label>`).join('')}</fieldset><p class="erro" role="alert">${r.erro || ''}</p><button type="button" class="bt" data-a="ferResponde" data-k="${chave}">Responder ${ICO.seta}</button></section>`;
    const ok = r.sel === certa, bloco = (i, t) => `<div class="esc"><p class="rot">${t}</p><p class="tx">${ops[i][0]}</p><p>${ops[i][1]}</p></div>`;
    return h + `<div class="retorno"><h3 class="${ok ? 'solido' : 'rever'}">${ok ? 'Raciocínio sólido' : 'Vale rever'}</h3>${bloco(r.sel, 'Sua escolha')}${ok ? '' : bloco(certa, 'A mais forte')}<details><summary>Ver as outras alternativas</summary>${o.filter(i => i !== r.sel && i !== certa).map(i => bloco(i, 'Alternativa')).join('')}</details>${fim ? `<p class="principio">${fim}</p>` : ''}</div></section>`;
  },
  dados(chave) { const [id, n] = chave.split('/'); if (id !== 'escolher') { const e = this.POR[id].exs[n]; return [e.p, e.ops, e.ops.findIndex(o => o[2]), e.fim]; }
    const e = FERRAMENTAS.escolher[n]; return [e.p + ' Qual ferramenta ajuda mais agora?', e.ops.map(o => [`<b>${this.POR[o].sigla}</b> · ${this.POR[o].nome}`, e.d[o]]), e.ops.indexOf(e.certa), '']; },
  escolher(n) {
    const l = FERRAMENTAS.escolher; n = Math.min(Math.max(+n || 0, 0), l.length - 1); const c = 'escolher/' + n, [p, ops, certa] = this.dados(c), r = this.resp[c];
    return `<div class="exer quadro fer-esc"><p class="sobre"><a href="#/ferramentas">Ferramentas</a> · Qual ferramenta usar?</p>${this.pergunta(c, p, ops, certa, '', `Situação ${n + 1} de ${l.length}`)}
    ${r?.feito ? `<div class="acoes">${n < l.length - 1 ? `<a class="bt" href="#/ferramentas/escolher/${n + 1}">Próxima situação ${ICO.seta}</a>` : `<a class="bt" href="#/ferramentas">Ver as ferramentas ${ICO.seta}</a>`}<a class="bt2" href="#/ferramenta/${l[n].certa}">Conhecer: ${this.POR[l[n].certa].sigla}</a></div>` : ''}</div>`;
  },
  tela(id) {
    if (!Object.hasOwn(this.POR, id || '')) return T.nada();
    const f = this.POR[id], par = f.par && this.POR[f.par], sw = id === 'tows' && this.tem('swot') && this.meu('swot').v;
    return `<a class="volta" href="#/ferramentas">${ICO.seta}Ferramentas</a><div class="fer-topo">${this.sinal(id)}<div><h1>${f.sigla}</h1><p>${f.nome}</p></div></div>
    <p class="intro">${f.intro}</p>
    <div class="atalhos fer-ind">${[['passos', 'Passo a passo'], ['exemplo', 'Exemplo'], ['modelo', 'Meu modelo'], ['praticar', 'Praticar'], ['origem', 'Origem']].map(([k, t]) => `<button type="button" data-a="ferVai" data-k="${k}">${t}</button>`).join('')}</div>
    <div class="fer-duas"><section><h2>Quando usar</h2><ul>${f.quando.map(x => `<li>${x}</li>`).join('')}</ul></section><section><h2>Quando não usar</h2><ul>${f.nao.map(x => `<li>${x}</li>`).join('')}</ul></section></div>
    <section id="fer-passos" tabindex="-1"><h2>Passo a passo</h2><ol class="fer-passos">${f.passos.map(x => `<li><span>${x}</span></li>`).join('')}</ol></section>
    <section id="fer-exemplo" tabindex="-1"><h2>Exemplo preenchido</h2>${this.exemplo(f)}</section>
    <section id="fer-modelo" tabindex="-1"><h2>Meu modelo</h2><p>Use uma situação sua: do trabalho, de um projeto ou de um negócio que você conhece.</p>
    ${sw ? `<details class="abre-swot"><summary>Ver a minha SWOT</summary>${[['s', 'Forças'], ['w', 'Fraquezas'], ['o', 'Oportunidades'], ['t', 'Ameaças']].map(([k, t]) => `<p class="rot">${t}</p><p class="pre">${esc(sw[k] || 'Em branco')}</p>`).join('')}</details>` : ''}${this.modelo(f)}</section>
    <section id="fer-praticar" tabindex="-1"><h2>Praticar</h2>${f.exs.map((e, i) => this.pergunta(`${id}/${i}`, ...this.dados(`${id}/${i}`), `Situação ${i + 1} de ${f.exs.length}`)).join('')}</section>
    <section id="fer-origem" tabindex="-1"><h2>De onde vem</h2><p>${f.origem}</p><details><summary>Fontes</summary><ul class="fer-fontes">${f.fontes.map(x => `<li>${x}</li>`).join('')}</ul></details></section>
    <section><h2>Continue por aqui</h2><ul class="usa">${par ? `<li><a href="#/ferramenta/${par.id}">${ICO.ferramentas}<span>${par.sigla}<small>${par.nome}</small></span>${ICO.seta}</a></li>` : ''}${f.unidades.map(u => `<li><a href="#/unidade/${u}/0">${ICO.biblioteca}<span>${UID[u].titulo}<small>Unidade ${u}</small></span>${ICO.seta}</a></li>`).join('')}</ul></section>`;
  },
  /* Atalho na lateral das unidades. */
  daUnidade(u) { const l = FERRAMENTAS.lista.filter(f => f.unidades.includes(u)); return l.length ? `<p class="fer-un">${ICO.ferramentas}<span>Ferramentas: ${l.map(f => `<a href="#/ferramenta/${f.id}">${f.sigla}</a>`).join(', ')}</span></p>` : ''; },

  /* ---------- Ações ---------- */
  redesenha(foco) { const y = scrollY; pintar(); scrollTo(0, y); if (foco) document.getElementById(foco)?.focus({ preventScroll: true }); },
  digita(c) {
    const f = this.POR[rota()[1]], { k, i, m } = c.dataset;
    if (m === 'fop') { (this.resp[k] ||= {}).sel = +c.value; return; }
    this.mudar(f.id, x => { if (m === 'fcampo') x.v[k] = c.value; else { const r = x.l[i] ||= {}; if (c.value) r[k] = c.value; else delete r[k]; } });
    if (m === 'flinha') this.meu(f.id).l.forEach((r, n, l) => { const o = document.getElementById('f-res-' + n); if (o) o.textContent = this.conta[f.modelo.linhas.calculo](r, n, l)[1]; });
    const d = document.getElementById('f-des'); if (d) d.innerHTML = this.desenho(f);
  },
  texto(f) {
    const m = f.modelo, x = this.meu(f.id), nome = { sim: 'Sim', nao: 'Não' }, bl = l => (l || []).filter(c => x.v[c[0]]?.trim()).map(c => `${c[1]}\n${x.v[c[0]].trim()}`);
    const ls = m.linhas ? x.l.filter(r => Object.values(r).some(v => v.trim())).map((r, i, l) => [...m.linhas.colunas.filter(c => r[c[0]]?.trim()).map(c => `${c[1]}: ${nome[r[c[0]]] && c[2] === 'sim' ? nome[r[c[0]]] : (r[c[0]] || '–').trim()}`), `${m.linhas.titulo}: ${this.conta[m.linhas.calculo](r, i, l)[1]}`].join('\n')) : [];
    return [`${f.sigla}: ${f.nome}`, ...bl(m.antes), ...bl(m.campos), ...ls, ...bl(m.depois)].join('\n\n');
  },
  async copia() {
    const f = this.POR[rota()[1]], s = this.texto(f); let ok = this.tem(f.id);
    if (ok) try { await navigator.clipboard.writeText(s); } catch (e) { const t = document.createElement('textarea'); t.value = s; document.body.append(t); t.select(); ok = document.execCommand('copy'); t.remove(); document.getElementById('f-copia')?.focus({ preventScroll: true }); }
    const a = document.getElementById('f-aviso'); if (a) a.textContent = !this.tem(f.id) ? 'O modelo ainda está em branco.' : ok ? 'Modelo copiado. Cole em um documento ou em uma mensagem.' : 'O navegador não deixou copiar.';
  },
  acoes: {
    ferVai(b) { const s = document.getElementById('fer-' + b.dataset.k); s.focus({ preventScroll: true }); s.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); },
    ferResponde(b) { const k = b.dataset.k, r = Ferramenta.resp[k] ||= {}; if (r.sel === undefined) r.erro = 'Escolha uma alternativa.'; else { r.feito = true; r.erro = ''; } Ferramenta.redesenha('p-' + k.replace('/', '-')); if (r.feito) document.getElementById('p-' + k.replace('/', '-')).scrollIntoView({ block: 'nearest' }); },
    ferMais() { const id = rota()[1]; Ferramenta.mudar(id, m => m.l.push({}), 1); Ferramenta.redesenha(`f-${E.modelos[id].l.length - 1}-item`); },
    ferTira(b) { Ferramenta.mudar(rota()[1], m => { m.l.splice(+b.dataset.i, 1); if (!m.l.length) m.l.push({}); }, 1); Ferramenta.redesenha('f-mais'); },
    ferOrdena() { const id = rota()[1], c = Ferramenta.conta[Ferramenta.POR[id].modelo.linhas.calculo]; Ferramenta.mudar(id, m => { const o = new Map(m.l.map((r, i) => [r, c(r, i, m.l)[0]])); m.l.sort((a, b) => o.get(b) - o.get(a)); }, 1); Ferramenta.redesenha('f-ord'); },
    ferCopia() { Ferramenta.copia(); },
    ferApaga() { const id = rota()[1]; if (Ferramenta.apagar !== id) { Ferramenta.apagar = id; Ferramenta.aviso = 'Isso apaga o que você escreveu neste modelo e não tem volta.'; } else { Ferramenta.apagar = ''; Ferramenta.aviso = 'Modelo apagado.'; Ferramenta.mudar(id, m => { m.v = {}; m.l = []; }, 1); } Ferramenta.redesenha('f-apaga'); }
  },
  sair() { this.apagar = this.aviso = ''; this.ordens = {}; this.resp = {}; }
};
