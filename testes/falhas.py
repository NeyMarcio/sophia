"""Situações ruins: número escrito de vários jeitos, navegador sem espaço, dados estragados e cópia de segurança incompleta.

Uso: python3 testes/falhas.py
"""
import os, json, pathlib, tempfile
from playwright.sync_api import sync_playwright

PAGINA, CHAVE = (pathlib.Path(__file__).parent.parent / 'index.html').as_uri(), 'sophia.progresso.v1'
CHEIO = "() => { window.gravarDeVerdade ||= Storage.prototype.setItem; Storage.prototype.setItem = function () { throw new DOMException('sem espaço', 'QuotaExceededError'); }; }"
VAZIO = "() => { Storage.prototype.setItem = window.gravarDeVerdade; }"

with sync_playwright() as pw:
    nav = getattr(pw, os.environ.get('NAVEGADOR', 'chromium')).launch(); erros = []
    def aba(inicio=None, salvo=None):
        ctx = nav.new_context(accept_downloads=True, reduced_motion='reduce')
        if inicio: ctx.add_init_script(inicio)
        p = ctx.new_page(); p.on('pageerror', lambda e: erros.append(str(e))); p.goto(PAGINA)
        if salvo is not None: p.evaluate("([k, v]) => { localStorage.clear(); localStorage[k] = v; }", [CHAVE, salvo]); p.reload()
        p.wait_for_timeout(300); return p
    def ir(p, r): p.evaluate("r => { location.hash = '#/' + r }", r); p.wait_for_timeout(600)

    # Números
    p = aba(); casos = {'5.400': 5400, '5400': 5400, '5.400,00': 5400, 'R$ 5.400': 5400, 'R$ 1.200.000,50': 1200000.5, '12,5': 12.5, '12.5': 12.5, '12.50': 12.5, '0.125': .125, '0,125': .125, '-1.500': -1500, '− 1.500,25': -1500.25, '35%': 35, '999.999': 999999,
        '': None, 'abc': None, '1.2.3': None, '1,500.00': None, '1.50,2': None, '1,2,3': None, '5.': None}
    for s, v in casos.items(): assert p.evaluate('s => lerNumero(s)', s) == v, f'{s!r} deveria ser {v}, e foi {p.evaluate("s => lerNumero(s)", s)}'
    ruins = p.evaluate("""() => { const f = []; for (const q of QS.filter(q => q.tipo === 'calculo')) for (let i = 0; i < 40; i++) { comecar(q, 'unidade'); const r = Math.round(q.resposta(X.vars) * 100) / 100;
      for (const s of [r.toLocaleString('pt-BR'), r.toLocaleString('pt-BR', { minimumFractionDigits: 2 }), String(r).replace('.', ','), reais(r)]) { X.valor = s; if (!avaliar()) f.push(q.id + ': ' + s); } } X = null; return [...new Set(f)].slice(0, 9); }""")
    assert not ruins, ruins; print('números conferidos em todos os exercícios de cálculo')

    # Sem espaço: avisa na hora, também em uma ferramenta, e para de avisar quando volta a salvar.
    p = aba(); ir(p, 'ferramenta/swot'); assert p.locator('#aviso').is_hidden(); p.evaluate(CHEIO); p.fill('textarea[data-k=s]', 'Texto que não coube'); p.wait_for_timeout(600)
    assert p.locator('#aviso').is_visible() and 'não' in p.inner_text('#aviso') and 'não foi salvo' in p.inner_text('#f-aviso'), 'faltou avisar que não salvou'
    assert p.input_value('textarea[data-k=s]') == 'Texto que não coube' and p.evaluate("document.activeElement.dataset.k") == 's', 'o aviso atrapalhou quem escrevia'
    with p.expect_download() as d: p.click('#aviso button')
    assert 'Texto que não coube' in pathlib.Path(d.value.path()).read_text(encoding='utf-8'), 'a cópia não levou o que faltava salvar'
    p.evaluate(VAZIO); p.fill('textarea[data-k=s]', 'Agora coube'); p.wait_for_timeout(600); assert p.locator('#aviso').is_hidden() and 'Agora coube' in p.evaluate('k => localStorage[k]', CHAVE), 'o aviso não saiu'
    # Sem lugar para o progresso de antes, apagar não pode prometer volta.
    p.evaluate(CHEIO); ir(p, 'arete'); p.click('[data-a=zerar]'); p.click('[data-a=zerar]'); assert 'não coube' in p.inner_text('#arq-msg') and p.evaluate("Ferramenta.tem('swot')"), 'apagou sem ter como voltar'
    p = aba("Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('x', 'SecurityError'); } })"); assert p.locator('#aviso').is_visible(); ir(p, 'exercicio/1.1-01')
    p.evaluate("() => { X.sel = X.q.ops.findIndex(o => o.forte); X.conf = 3; confirmar(); }"); assert p.locator('#resultado').is_visible(); print('avisos de salvamento conferidos')

    # Progresso ilegível: guarda, oferece e não troca o primeiro pelo segundo.
    for lixo in ('{{{', 'null', '[]', '{"v":2}', '{"v":1,"unidades":{}}'):
        p = aba(salvo=lixo); assert 'não pôde ser lido' in p.inner_text('#aviso'), lixo
        for r in ('agora', 'biblioteca', 'laboratorio', 'casos', 'ferramentas', 'revisar', 'oraculo'): ir(p, r)
    p = aba(salvo='primeiro estrago'); p.evaluate("k => { localStorage[k] = 'segundo estrago'; }", CHAVE); p.reload(); p.wait_for_timeout(300); p.reload(); ir(p, 'arete')
    with p.expect_download() as d: p.click('[data-a=ilegivel]')
    t = pathlib.Path(d.value.path()).read_text(encoding='utf-8'); assert 'primeiro estrago' in t and 'segundo estrago' in t, 'perdeu um dos arquivos ilegíveis'; print('progresso ilegível guardado e oferecido')

    # Cópia de segurança
    pasta = pathlib.Path(tempfile.mkdtemp())
    def restaurar(p, d, nome='c.json'):
        (pasta / nome).write_text(d if isinstance(d, str) else json.dumps(d), encoding='utf-8'); ir(p, 'arete'); p.set_input_files('#arq', pasta / nome); p.wait_for_timeout(300); return p.inner_text('#arq-msg')
    p = aba(); boa = {'v': 1, 'formato': 5, 'unidades': {'1.1': {'conceito': 5, 'sec': 1, 'abertura': 0}}, 'tentativas': [{'q': '1.1-01', 't': 9, 'ok1': True, 'ok2': True, 'conf': 3, 'origem': 'unidade'}], 'escritos': {'1.1-10': [{'t': 3, 'texto': 'meu texto', 'crit': [0]}]}, 'rascunhos': {}, 'palavras': {}, 'casos': {}, 'modelos': {'swot': {'t': 1, 'v': {'s': 'x'}, 'l': []}}}
    m = restaurar(p, boa); assert '1 unidade lida e 1 resposta' in m and 'ignorad' not in m, m
    for ruim in ('', '{{{', '[]', '{"v":1}', 'texto qualquer'): assert 'Nada foi alterado' in restaurar(p, ruim) and p.evaluate('E.tentativas.length') == 1, ruim
    falha = json.loads(json.dumps(boa)); falha['tentativas'] += [{'q': '1.1-02', 't': 'x', 'conf': 1}, {'q': '1.1-05', 't': 5, 'conf': 9}, None]; falha['escritos']['1.1-10'].append({'t': 'ontem', 'texto': 'sem data'}); falha['modelos']['gut'] = 5
    m = restaurar(p, falha); assert '5 itens' in m and p.evaluate('E.tentativas.length') == 1, m
    nova = {**boa, 'formato': 99, 'tentativas': boa['tentativas'] + [{'q': '99.1-01', 't': 4, 'ok1': True, 'conf': 1}], 'modelos': {**boa['modelos'], 'futura': {'t': 1}}, 'casos': {'futuro': {'tent': []}}, 'parteNova': 1}
    m = restaurar(p, nova); assert 'ignorad' not in m, 'tratou o que é de outra versão como estrago: ' + m
    # Aberto com partes estragadas: guarda o original inteiro.
    p = aba(salvo=json.dumps(falha)); assert '5 itens' in p.inner_text('#aviso'); ir(p, 'arete'); assert p.locator('[data-a=ilegivel]').count() == 1
    # Nada que venha de uma cópia pode virar código.
    x = '</textarea><img src=x onerror="window.INVADIU = 1">'
    restaurar(p, {**boa, 'tema': x, 'escritos': {'1.1-10': [{'t': 1, 'texto': x}]}, 'rascunhos': {'1.1-10': {'t': 1, 'texto': x}}, 'palavras': {x: 1}, 'modelos': {'swot': {'t': 1, 'v': {'s': x}, 'l': []}, 'pareto': {'t': 1, 'v': {}, 'l': [{'item': x, 'n': '5'}, {'item': x, 'n': '6'}]}, 'bpmn': {'t': 1, 'v': {}, 'l': [{'quem': x, 'tipo': 'Início', 'item': x}, {'quem': x, 'tipo': 'Fim', 'item': x}]}}})
    for r in ('arete', 'exercicio/1.1-10', 'ferramenta/swot', 'ferramenta/tows', 'ferramenta/pareto', 'ferramenta/bpmn', 'biblioteca'): ir(p, r)
    assert not p.evaluate('window.INVADIU'), 'a cópia executou código'; print('cópias de segurança conferidas')
    assert not erros, erros; nav.close(); print('TUDO CERTO')
