"""Confere o conteúdo, abre todas as telas e testa salvar e restaurar o progresso.

Uso: pip install playwright && playwright install chromium && python3 testes/conferir.py
"""
import os, json, pathlib, tempfile
from playwright.sync_api import sync_playwright

PAGINA = (pathlib.Path(__file__).parent.parent / 'index.html').as_uri()
SALVO = "JSON.parse(localStorage['sophia.progresso.v1'])"

CONTEUDO = """() => {
  const falhas = [], diz = (c, t) => c || falhas.push(t);
  diz(new Set(QS.map(q => q.id)).size === QS.length, 'há exercícios com o mesmo código');
  for (const u of CONTEUDO.unidades) { const [m, n] = u.id.split('.'); diz(CONTEUDO.modulos[m - 1].u[n - 1] === u.titulo, u.id + ': título diferente do módulo'); diz(u.exercicios.filter(q => !q.oraculo).length >= 10, u.id + ': tem menos de 10 exercícios'); }
  for (const q of QS) {
    diz(UID[q.unidade].secoes.some(s => s.id === q.secao), q.id + ': seção inexistente'); diz(CONTEUDO.competencias[q.comp], q.id + ': competência inexistente');
    if (q.tipo === 'escolha') diz(q.ops.length === 4 && q.ops.filter(o => o.forte).length === 1, q.id + ': precisa de 4 alternativas e 1 correta');
    if (q.tipo === 'calculo') for (let i = 0; i < 500; i++) {
      const v = gerar(q), l = [q.resposta(v), ...q.erros.map(([f]) => f(v))].map(n => Math.round(n * 100));
      if (new Set(l).size !== l.length || /NaN|undefined/.test(q.enunciado(v) + q.resolucao(v))) { diz(false, q.id + ': sorteio inválido ' + JSON.stringify(v)); break; }
    }
  }
  for (const f of FERRAMENTAS.lista) {
    diz(f.unidades.every(u => UID[u]) && (!f.par || Ferramenta.POR[f.par]), f.id + ': ligação inexistente');
    f.exs.forEach((e, i) => diz(e.ops.length === 4 && e.ops.filter(o => o[2]).length === 1 && e.fim, f.id + ': exercício ' + (i + 1) + ' incompleto'));
    const t = f.exemplo[2]; if (t) diz(t.linhas.every(l => l.length === t.colunas.length), f.id + ': exemplo com colunas faltando');
  }
  FERRAMENTAS.escolher.forEach((e, i) => diz(e.ops.length === 4 && e.ops.includes(e.certa) && e.ops.every(o => Ferramenta.POR[o] && e.d[o]), 'escolher ' + (i + 1) + ' incompleto'));
  for (const [t] of CONTEUDO.glossario) diz(PALAVRAS[t], 'glossário sem dica: ' + t);
  return { falhas, unidades: CONTEUDO.unidades.length, exercicios: QS.length, termos: CONTEUDO.glossario.length };
}"""

with sync_playwright() as pw:
    nav = getattr(pw, os.environ.get('NAVEGADOR', 'chromium')).launch(); ctx = nav.new_context(offline=True, accept_downloads=True); erros = []
    def aba():
        p = ctx.new_page(); p.on('pageerror', lambda e: erros.append(str(e))); p.goto(PAGINA); p.wait_for_timeout(300); return p
    def ir(p, r, t=20): p.evaluate("r => { location.hash = '#/' + r }", r); p.wait_for_timeout(t)
    def responder(p, q): ir(p, 'exercicio/' + q, 600); p.evaluate("() => { X.sel = X.q.ops.findIndex(o => o.forte); X.conf = 3; confirmar(); }")

    p = aba(); r = p.evaluate(CONTEUDO); print({k: v for k, v in r.items() if k != 'falhas'}); assert not r['falhas'], '\n'.join(r['falhas'])

    rotas = ['agora', 'biblioteca', 'laboratorio', 'ferramentas', 'oraculo', 'revisar', 'arete'] + p.evaluate("[...FERRAMENTAS.lista.map(f => 'ferramenta/' + f.id), ...FERRAMENTAS.escolher.map((_, i) => 'ferramentas/escolher/' + i), ...CONTEUDO.unidades.flatMap(u => u.secoes.map((_, i) => `unidade/${u.id}/${i}`)), ...CONTEUDO.unidades.map(u => 'laboratorio/' + u.id), ...QS.filter(q => !q.oraculo).map(q => 'exercicio/' + q.id)]")
    for rota in rotas:
        ir(p, rota); texto = p.inner_text('#main'); assert texto and 'undefined' not in texto and 'Página não encontrada' not in texto, rota
    print(len(rotas), 'telas abertas')

    ctx.clear_cookies(); p.evaluate('localStorage.clear()'); p.reload()
    responder(p, '1.1-01'); q = aba(); responder(q, '1.1-02'); responder(p, '1.1-05')
    assert len(p.evaluate(SALVO)['tentativas']) == 3, 'uma aba apagou o progresso da outra'
    ir(p, 'exercicio/1.1-10', 600); p.fill('#texto', 'Um rascunho que não pode se perder.'); p.reload(); p.wait_for_timeout(300)
    assert 'rascunho' in p.input_value('#texto'), 'rascunho perdido'
    # Modelos das ferramentas: cálculo, ordem, exercício e outra aba.
    ir(p, 'ferramenta/gut', 700)
    for i, (t, notas) in enumerate([('Fila <b>', '222'), ('Freezer', '544')]):
        p.fill(f'#f-{i}-item', t)
        for k, n in zip('gut', notas): p.select_option(f'#f-{i}-{k}', n)
    assert p.inner_text('#f-res-1') == '80', 'conta da GUT errada'
    p.click('#f-ord'); assert p.input_value('#f-0-item') == 'Freezer' and p.input_value('#f-1-item') == 'Fila <b>', 'não ordenou'
    p.click('#p-gut-0 .op:has-text("Resolver o gás")'); p.click('#p-gut-0 [data-a=ferResponde]'); assert 'Raciocínio sólido' in p.inner_text('#p-gut-0'), 'exercício da ferramenta'
    p.click('#f-mais'); p.click('.fer-linhas li:nth-child(4) .remove'); p.click('.fer-linhas li:nth-child(3) .remove')
    q2 = aba(); ir(q2, 'ferramenta/swot', 700); q2.locator('[data-k=s]').fill('Clube de leitura'); q2.wait_for_timeout(1500); q2.close()
    ir(p, 'ferramenta/tows', 700); assert 'Clube de leitura' in p.text_content('.abre-swot'), 'a SWOT de outra aba não chegou'
    m = p.evaluate(SALVO)['modelos']; assert [r.get('item') for r in m['gut']['l']] == ['Freezer', 'Fila <b>'] and m['swot']['v'] == {'s': 'Clube de leitura'}, m
    ir(p, 'ferramenta/swot', 700); p.click('#f-apaga'); p.click('#f-apaga'); assert not p.evaluate("Ferramenta.tem('swot')"), 'não apagou o modelo'
    ir(p, 'ferramenta/pareto', 700)
    for i, (t, n) in enumerate([('Menor', '25'), ('Maior <i>', '75')]): p.fill(f'#f-{i}-item', t); p.fill(f'#f-{i}-n', n)
    assert [p.inner_text(f'#f-res-{i}') for i in (0, 1)] == ['25% · 100%', '75% · 75%'] and p.locator('#f-des .barra-p').count() == 2, 'Pareto errado'
    p.click('#f-ord'); assert p.input_value('#f-0-n') == '75', 'Pareto fora de ordem'
    ir(p, 'ferramenta/bpmn', 700)
    for i, (q_, s_, t) in enumerate([('Loja', 'Tarefa', 'Chega'), ('Loja', 'Decisão', 'Tem?'), ('Estoque', 'Fim', 'Sai')]): p.fill(f'#f-{i}-quem', q_); p.select_option(f'#f-{i}-tipo', s_); p.fill(f'#f-{i}-item', t)
    p.fill('#f-1-nao', '1'); assert p.locator('#f-des .raia').count() == 2 and p.locator('#f-des .fluxo').count() == 3 and 'Não' in p.text_content('#f-des'), 'desenho do processo'
    p.select_option('#f-0-tipo', 'Início'); assert p.locator('#f-des .fluxo').count() == 2, 'o não voltou ao início'
    p.select_option('#f-0-tipo', 'Tarefa'); p.fill('#f-1-nao', '99'); assert p.locator('#f-des .fluxo').count() == 2, 'etapa que não existe'
    print('modelos das ferramentas conferidos')
    ir(p, 'arete', 700)
    with p.expect_download() as d: p.click('[data-a=exportar]')
    copia = pathlib.Path(tempfile.mkdtemp()) / 'copia.json'; d.value.save_as(copia)
    p.click('[data-a=zerar]'); assert 'não pode ser desfeito' in p.inner_text('#arq-msg') and p.evaluate(SALVO)['tentativas'], 'apagou sem confirmar'; p.click('[data-a=zerar]'); assert not p.evaluate(SALVO)['tentativas'], 'não apagou'
    p.set_input_files('#arq', copia); p.wait_for_timeout(300)
    antes, depois = json.loads(copia.read_text(encoding='utf-8')), p.evaluate(SALVO)
    assert all(antes[k] == depois[k] for k in antes if k != 'inicio'), 'a cópia restaurada ficou diferente'
    assert all('r1' in t and p.evaluate('([q, r]) => !!QID[q].ops[r].forte', [t['q'], t['r1']]) == t['ok1'] for t in depois['tentativas'] if p.evaluate('q => QID[q].tipo', t['q']) == 'escolha'), 'a alternativa guardada não é a escolhida'
    print('progresso salvo, copiado, apagado e restaurado')

    # Progresso de uma versão mais nova: o que esta não conhece precisa continuar guardado.
    futuro = {**depois, 'formato': 99, 'parteNova': {'x': [1]}, 'modelos': {**depois['modelos'], 'nova': {'t': 1, 'v': {'a': 'b'}, 'l': []}}, 'palavras': {**depois['palavras'], 'Palavra nova': 1}, 'rascunhos': {'99.9-01': {'t': 1, 'texto': 'novo'}}}
    q.close(); p.evaluate("s => { localStorage['sophia.progresso.v1'] = s }", json.dumps(futuro)); p.reload(); p.wait_for_timeout(300)
    responder(p, '1.1-07'); s = p.evaluate(SALVO)
    assert s['extra']['resto']['parteNova'] == {'x': [1]} and s['extra']['palavras'] == {'Palavra nova': 1} and '99.9-01' in s['extra']['rascunhos'] and 'nova' in s['extra']['modelos'], 'apagou o que não conhece'
    futuro['parteNova'] = {'x': [1, 2]}; p.evaluate("s => { localStorage['sophia.progresso.v1'] = s; salvar(); }", json.dumps({**futuro, 'inicio': s['inicio']}))
    assert p.evaluate(SALVO)['extra']['resto']['parteNova'] == {'x': [1, 2]}, 'uma aba antiga desfez o que a nova gravou'
    p.evaluate("() => { for (const k of ['.antes', '.anterior']) localStorage['sophia.progresso.v1' + k] = '{}'; }"); p.reload(); p.wait_for_timeout(300); ir(p, 'arete', 700)
    assert not p.evaluate("Object.keys(localStorage).filter(k => /\\.ante/.test(k))") and p.locator('[data-a=antes], [data-a=anterior]').count() == 0, 'sobrou cópia antiga'
    print('dados de outra versão preservados')

    # Unidade concluída: leitura e dois acertos de primeira. Errar não conta, e quem já fez todos continua com ela concluída.
    p.evaluate("() => { substituir(novo()); registro('1.2').conceito = Date.now(); salvar(); }")
    pronta = lambda: p.evaluate("pronta(UID['1.2'])"); tres = p.evaluate("UID['1.2'].exercicios.filter(q => q.tipo === 'escolha' && !q.oraculo).slice(0, 2).map(q => q.id)")
    responder(p, tres[0]); assert not pronta(), 'um acerto não conclui'
    responder(p, tres[1]); assert pronta() and p.locator('.conclui').count() == 1, 'dois acertos deveriam concluir'
    p.evaluate("() => { E.tentativas = UID['1.2'].exercicios.filter(q => q.tipo !== 'escrita').map((q, i) => ({ q: q.id, t: i + 1, ok1: false, ok2: false, conf: 1, origem: 'unidade' })); }"); assert not pronta(), 'só erros não concluem'
    p.evaluate("() => { for (const q of UID['1.2'].exercicios) if (q.tipo === 'escrita') E.escritos[q.id] = [{ t: 1, texto: 'x', crit: [] }]; }"); assert pronta(), 'quem já fez todos perdeu a conclusão'
    # Acertar logo depois de errar é treino: só conta a partir do dia seguinte. Respostas anteriores à regra não mudam.
    n = lambda ts: p.evaluate("ts => { E.tentativas = ts.map(([dias, ok]) => ({ q: '1.2-01', t: REGRA_DIA + dias * DIA, ok1: ok, ok2: ok, conf: 3, origem: 'unidade' })); return certasDe(UID['1.2']); }", ts)
    assert [n([[1, False], [1.01, True]]), n([[1, False], [2.01, True]]), n([[1, True], [1.01, False]]), n([[-9, False], [-8.99, True]])] == [0, 1, 1, 1], 'regra do dia seguinte'
    p.evaluate("() => { substituir(novo()); E.tentativas.push({ q: '1.2-01', t: Date.now() - 1, ok1: false, ok2: false, conf: 1, origem: 'unidade' }); salvar(); }")
    responder(p, '1.2-01'); esperado = p.evaluate("Date.now() >= REGRA_DIA"); assert ('fica como treino' in p.inner_text('#resultado')) == esperado, 'faltou avisar que é treino'
    print('regra de conclusão conferida'); assert not erros, erros; nav.close(); print('TUDO CERTO')
