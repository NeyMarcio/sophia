"""Confere todos os casos, em todas as combinações, e testa a tela: liberar, salvar no meio, esperar e ganhar a coroa.

Uso: python3 construir.py --teste && python3 testes/casos.py
"""
import os, datetime, json, pathlib
from playwright.sync_api import sync_playwright

PAGINA = (pathlib.Path(__file__).parent.parent / 'teste.html').as_uri()
SALVO = "JSON.parse(localStorage['sophia.teste.v1'])"

CONTEUDO = """() => {
  const falhas = [], diz = (c, t) => c || falhas.length > 30 || falhas.push(t); let contas = 0;
  diz(new Set(CASOS.map(c => c.id)).size === CASOS.length, 'há casos com o mesmo código');
  for (const c of CASOS) {
    const min = { inicial: 2, intermediario: 3, complexo: 5 }[c.nivel]; diz(c.unidades.length >= min, c.id + ': poucas unidades para o nível'); diz(c.unidades.every(u => UID[u]), c.id + ': unidade inexistente');
    diz(new Set(c.unidades.map(u => u.split('.')[0])).size > 1, c.id + ': as unidades são todas do mesmo módulo');
    const cens = Object.keys(c.mercados);
    c.versoes.forEach((_, v) => { const K = Caso.instancia(c, v), on = `${c.id} versão ${v + 1}`, combos = Caso.combinacoes(K), venc = cens.map(() => null);
      diz(K.exemplos.basica && K.exemplos.solida && K.fonte && K.modelo, on + ': falta texto'); diz(Object.keys(K.perguntas).length > K.maxPerg, on + ': dá para perguntar tudo');
      for (const f of K.fatos) for (const ca in K.causas) diz(f[1][ca]?.length, `${on}: fato sem leitura para ${ca}`);
      for (const m of combos) { cens.forEach((cen, i) => { for (const extra of combos) { const m2 = [...new Set([...m, ...extra])], r = K.simular(m, cen, m2);
          diz(r.pt.length === K.fim + 1 && r.pt.every(Number.isFinite), on + ': série incompleta');
          for (let t = 1; t <= K.fim; t++) { contas++; const l = K.conta(r, t), s = l.filter(x => !x[2]).reduce((a, x) => a + x[1], 0); diz(Math.abs(s - (r.pt[t] - r.pt[t - 1])) < 1.01, `${on}: a conta do mês ${t} não fecha (${m2.join('+') || 'nada'}, ${cen})`); } }
          const r = K.simular(m, cen); if (!venc[i] || r.fim > venc[i][1]) venc[i] = [m.join('+'), r.fim]; }); }
      diz(new Set(venc.map(x => x[0])).size > 1, `${on}: a decisão "${venc[0][0]}" vence em todos os mercados`);
    });
  }
  return { falhas, casos: CASOS.length, contas };
}"""

# Abre todas as telas com respostas variadas e procura buracos no texto.
TELAS = """() => { const falhas = []; let n = 0;
  for (const c of CASOS) c.versoes.forEach((_, v) => { const K = Caso.instancia(c, v), combos = Caso.combinacoes(K);
    for (const ca in K.causas) for (const m of combos) for (const cen in c.mercados) for (const boa of [0, 1]) {
      const S = Caso.limparTentativa(c, { t0: 1, versao: v, causa: ca, med: m, med2: boa ? m : null, cen, fechada: 1, porque: '<b>x</b>', descarte: boa ? 'x'.repeat(60) : '', risco: boa ? Object.keys(K.riscos) : [], arg: 'basica', perg: Object.keys(K.perguntas).slice(0, K.maxPerg), ev: Object.fromEntries(K.fatos.map((f, i) => [i, boa ? f[1][ca][0] : 'favor'])), prev: Object.fromEntries(K.previsoes.map(p => [p.k, p.ops[0][0]])) });
      TelaCaso.atual = c; TelaCaso.K = K; TelaCaso.S = S; const l = Caso.avaliacao(c, S, K); S.dims = l.map(d => d.n); S.coroa = !!boa; if (S.dims.length !== 5) falhas.push(c.id + ': precisa de 5 dimensões');
      TelaCaso.telas.forEach((f, i) => { if (i > 4 && !S.med2) S.med2 = m; n++; const h = f.call(TelaCaso); if (/undefined|NaN|\\[object|null/.test(h) || h.includes('<b>x</b>')) falhas.push(`${c.id}: texto quebrado na tela ${i + 1}`); }); } });
  TelaCaso.S = null; return { falhas: [...new Set(falhas)], telas: n }; }"""

with sync_playwright() as pw:
    nav = getattr(pw, os.environ.get('NAVEGADOR', 'chromium')).launch(); ctx = nav.new_context(viewport={'width': 1366, 'height': 800}); erros = []; p = ctx.new_page(); p.on('pageerror', lambda e: erros.append(str(e)))
    p.clock.install(time=datetime.datetime(2027, 1, 10, 10)); p.goto(PAGINA); p.clock.run_for(4000)
    r = p.evaluate(CONTEUDO); assert not r['falhas'], '\n'.join(r['falhas']); print({k: v for k, v in r.items() if k != 'falhas'})
    r = p.evaluate(TELAS); assert not r['falhas'], '\n'.join(r['falhas']); print(r['telas'], 'telas de caso conferidas')

    def ir(rota): p.evaluate("r => { location.hash = '#/' + r }", rota); p.clock.run_for(900)
    def clica(a): p.click(f'[data-a={a}]'); p.clock.run_for(600)
    p.evaluate("() => { substituir(novo()); }"); ir('casos'); p.evaluate("document.querySelectorAll('.cc-uni').forEach(d => d.open = true)"); assert 'Bloqueado' in p.inner_text('#main') and 'Ler e acertar 2 exercícios de primeira' in p.inner_text('#main')
    ir('caso/exemplo'); assert p.locator('.caso-c').count(), 'caso bloqueado abriu pelo endereço'
    p.evaluate("""() => { for (const u of ['1.3', '8.2']) { registro(u).conceito = Date.now() - DIA; UID[u].exercicios.filter(q => q.tipo !== 'escrita' && !q.oraculo).slice(0, 2).forEach((q, i) => E.tentativas.push({ q: q.id, t: Date.now() - 1000 + i, ok1: true, ok2: true, conf: 3, origem: 'unidade' })); } salvar(); }""")
    ir('agora'); assert 'Caso liberado' in p.inner_text('.atalhos'); ir('casos'); assert 'Abrir o dossiê' in p.inner_text('#main')

    def responder(boa):
        ir('caso/exemplo'); clica('casoSegue'); assert 'Peça pelo menos' in p.inner_text('#erro')
        p.check('[value=sexta]'); p.check('[value=reservas]'); assert p.locator('[data-k=perg]:enabled').count() == 0; clica('casoSegue')
        p.check(f"[data-k=causa][value={'passar' if boa else 'entrega'}]")
        for i, v in enumerate(['favor', 'favor', 'neutro', 'favor', 'neutro'] if boa else ['favor'] * 5): p.check(f'[data-k=ev{i}][value={v}]', force=True)
        p.reload(); p.clock.run_for(4000); assert p.locator('[data-k=ev4]:checked').count() == 1, 'perdeu as respostas ao recarregar'; clica('casoSegue')
        p.check(f"[data-k=med][value={'combinar' if boa else 'secadora'}]"); p.fill('#cs-porque', 'Passar é a etapa mais lenta, e combinar os dias custa pouco agora.'); p.fill('#cs-descarte', 'A secadora, porque não muda a etapa que limita.' if boa else '')
        if boa: p.check('[data-k=risco][value=adesao]')
        for k, v in (('caixa', 'sobe'), ('atraso', 'menos'), ('sai', 'nao')): p.check(f'[data-k=prev-{k}][value={v}]', force=True)
        if boa: # escrever em uma ferramenta não pode mexer no caso aberto
            ir('ferramenta/lnt'); p.select_option('#f-0-causa', 'Falta tempo ou ferramenta'); p.clock.run_for(600); assert p.evaluate(SALVO)['casos']['exemplo']['andamento']['causa'] == 'passar', 'a ferramenta mexeu no caso'; ir('caso/exemplo')
        p.clock.run_for(500); p.reload(); p.clock.run_for(4000); assert 'etapa mais lenta' in p.input_value('#cs-porque'), 'perdeu o texto ao recarregar'; clica('casoSegue')
        s = p.evaluate(SALVO)['casos']['exemplo']['andamento']; assert s['fechada'] and s['coroa'] == boa, s['dims']; return s

    s1 = responder(False); tx = p.inner_text('#main'); assert 'Ainda sem coroa' in tx and 'O motorista leva' not in tx and 'Os dias cheios pedem' not in tx and '17 de janeiro' in tx, 'entregou a explicação sem a coroa'
    p.check('[data-k=arg][value=basica]'); clica('casoSegue'); p.check('[data-k=med2][value=passadoria]'); clica('casoFim'); clica('casoSegue'); assert 'Guardado até a coroa' in p.inner_text('#main') and not p.locator('.cmp').count()
    clica('casoSegue'); p.fill('#cs-ref', 'Mediria antes.'); clica('casoEncerra'); assert 'Volta em 17 de janeiro' in p.inner_text('#main'); ir('caso/exemplo'); assert p.locator('.caso-c').count(), 'abriu durante a espera'
    assert p.evaluate("Caso.reforco().length") >= 2, 'as unidades frágeis não voltaram às revisões'; ir('caso/exemplo/rever'); assert 'tentativa anterior' in p.inner_text('#main'); ir('arete'); assert 'Em espera' in p.inner_text('#main')
    p.clock.set_system_time(datetime.datetime(2027, 1, 17, 11)); ir('casos'); assert 'Tentar de novo' in p.inner_text('#main')

    s2 = responder(True); assert s2['versao'] != s1['versao'] and s2['cen'] != s1['cen'], 'a segunda tentativa deveria mudar'; assert 'A coroa deste caso é sua' in p.inner_text('#main')
    p.check('[data-k=arg][value=solida]'); clica('casoSegue'); clica('casoFim'); clica('casoSegue'); a = p.inner_text('.cmp'); p.fill('#pr-ad', '0'); p.clock.run_for(600); assert p.inner_text('.cmp') != a; clica('casoSegue'); clica('casoEncerra')
    d = p.evaluate(SALVO); assert len(d['casos']['exemplo']['tent']) == 2 and d['casos']['exemplo']['andamento'] is None and 'Conquistada' in (ir('arete') or p.inner_text('#main')); assert not p.evaluate("Caso.reforco().length")

    # Voltar no tempo ou a versão antiga não apagam nada; restaurar devolve tudo.
    igual = p.evaluate("s => { const o = limpar(JSON.parse(s)); return JSON.stringify(o.casos) === JSON.stringify(E.casos); }", json.dumps(d)); assert igual, 'a cópia mudou os casos'
    assert p.evaluate("""s => { const d = JSON.parse(s); d.casos.outro = { x: 1 }; d.casos.exemplo.tent[0].med = ['nao-existe', 'secadora']; d.casos.exemplo.tent.push(5, { t0: 'x' }); const o = limpar(d); return o.extra.casos.outro.x === 1 && o.casos.exemplo.tent.length === 2 && o.casos.exemplo.tent[0].med.join() === 'secadora'; }""", json.dumps(d)), 'caso estranho ou alterado mal tratado'
    # Duas abas no mesmo caso: vale a mais recente, e uma tentativa encerrada não reabre.
    assert p.evaluate("""() => { const t = E.casos.exemplo.tent, a = { ...structuredClone(t[1]), mod: 1 }; fundir({ ...structuredClone(E), casos: { exemplo: { tent: [structuredClone(t[0])], andamento: a } } }); return E.casos.exemplo.tent.length === 2 && E.casos.exemplo.andamento === null; }"""), 'aba antiga reabriu o caso'
    m = ctx.new_page(); m.set_viewport_size({'width': 390, 'height': 800}); m.clock.install(time=datetime.datetime(2027, 1, 18)); m.goto(PAGINA + '#/casos'); m.clock.run_for(4000)
    for rota in ('casos', 'caso/exemplo/rever', 'unidade/8.2/6', 'laboratorio/8.2', 'arete'): m.evaluate("r => { location.hash = '#/' + r }", rota); m.clock.run_for(900); assert m.evaluate("document.documentElement.scrollWidth") <= 390, 'estoura no celular: ' + rota
    assert not erros, erros; nav.close(); print('TUDO CERTO')
