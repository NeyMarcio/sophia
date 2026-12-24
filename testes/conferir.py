"""Confere o conteúdo, abre todas as telas e testa salvar e restaurar o progresso.

Uso: pip install playwright && playwright install chromium && python3 testes/conferir.py
"""
import json, pathlib, tempfile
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
  for (const [t] of CONTEUDO.glossario) diz(PALAVRAS[t], 'glossário sem dica: ' + t);
  return { falhas, unidades: CONTEUDO.unidades.length, exercicios: QS.length, termos: CONTEUDO.glossario.length };
}"""

with sync_playwright() as pw:
    nav = pw.chromium.launch(); ctx = nav.new_context(offline=True, accept_downloads=True); erros = []
    def aba():
        p = ctx.new_page(); p.on('pageerror', lambda e: erros.append(str(e))); p.goto(PAGINA); p.wait_for_timeout(300); return p
    def ir(p, r, t=20): p.evaluate("r => { location.hash = '#/' + r }", r); p.wait_for_timeout(t)
    def responder(p, q): ir(p, 'exercicio/' + q, 600); p.evaluate("() => { X.sel = X.q.ops.findIndex(o => o.forte); X.conf = 3; confirmar(); }")

    p = aba(); r = p.evaluate(CONTEUDO); print({k: v for k, v in r.items() if k != 'falhas'}); assert not r['falhas'], '\n'.join(r['falhas'])

    rotas = ['agora', 'biblioteca', 'laboratorio', 'oraculo', 'revisar', 'arete'] + p.evaluate("[...CONTEUDO.unidades.flatMap(u => u.secoes.map((_, i) => `unidade/${u.id}/${i}`)), ...CONTEUDO.unidades.map(u => 'laboratorio/' + u.id), ...QS.filter(q => !q.oraculo).map(q => 'exercicio/' + q.id)]")
    for rota in rotas:
        ir(p, rota); texto = p.inner_text('#main'); assert texto and 'undefined' not in texto and 'Página não encontrada' not in texto, rota
    print(len(rotas), 'telas abertas')

    ctx.clear_cookies(); p.evaluate('localStorage.clear()'); p.reload()
    responder(p, '1.1-01'); q = aba(); responder(q, '1.1-02'); responder(p, '1.1-05')
    assert len(p.evaluate(SALVO)['tentativas']) == 3, 'uma aba apagou o progresso da outra'
    ir(p, 'exercicio/1.1-10', 600); p.fill('#texto', 'Um rascunho que não pode se perder.'); p.reload(); p.wait_for_timeout(300)
    assert 'rascunho' in p.input_value('#texto'), 'rascunho perdido'
    ir(p, 'arete', 700)
    with p.expect_download() as d: p.click('[data-a=exportar]')
    copia = pathlib.Path(tempfile.mkdtemp()) / 'copia.json'; d.value.save_as(copia)
    p.click('[data-a=zerar]'); p.click('[data-a=zerar]'); assert not p.evaluate(SALVO)['tentativas'], 'não apagou'
    p.set_input_files('#arq', copia); p.wait_for_timeout(300)
    antes, depois = json.loads(copia.read_text(encoding='utf-8')), p.evaluate(SALVO)
    assert all(antes[k] == depois[k] for k in antes if k != 'inicio'), 'a cópia restaurada ficou diferente'
    print('progresso salvo, copiado, apagado e restaurado'); assert not erros, erros; nav.close(); print('TUDO CERTO')
