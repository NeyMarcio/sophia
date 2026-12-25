"""Interface: teclado, temas, tamanhos de tela, endereços errados e regras automáticas de acessibilidade (axe-core).

Uso: npm ci (uma vez) e python3 testes/interface.py
"""
import os, pathlib
from playwright.sync_api import sync_playwright

RAIZ = pathlib.Path(__file__).parent.parent
PAGINA, AXE = (RAIZ / 'index.html').as_uri(), (RAIZ / 'node_modules/axe-core/axe.min.js').read_text(encoding='utf-8')
TELAS = ['agora', 'biblioteca', 'laboratorio', 'laboratorio/1.1', 'casos', 'ferramentas', 'ferramentas/escolher/0', 'ferramenta/gut', 'ferramenta/bpmn', 'ferramenta/ishikawa', 'ferramenta/swot', 'oraculo', 'arete', 'unidade/1.1/0', 'unidade/3.1/3', 'exercicio/1.1-01', 'exercicio/1.1-10', 'revisar']
# A leitura das demonstrações tem subtítulos h3 logo depois do título: é conteúdo, e fica como está.
REGRAS = "() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] }).then(r => r.violations.map(v => `${v.id}: ${v.nodes[0].target.join(' ')} (${v.nodes.length})`))"

with sync_playwright() as pw:
    navegador = os.environ.get('NAVEGADOR', 'chromium'); nav = getattr(pw, navegador).launch(); erros, falhas = [], []
    def abrir(w=1366, h=800, tema='claro'):
        p = nav.new_context(viewport={'width': w, 'height': h}, reduced_motion='reduce').new_page(); p.on('pageerror', lambda e: erros.append(str(e))); p.goto(PAGINA)
        p.evaluate("t => { E.tema = t; for (const u of CONTEUDO.unidades.slice(0, 3)) registro(u.id).conceito = Date.now(); salvar(); pintar(); }", tema); return p
    def ir(p, r): p.evaluate("r => { location.hash = '#/' + r }", r); p.wait_for_timeout(120)

    for w, h in ((1366, 800), (1024, 768), (390, 800)):
        for tema in ('claro', 'escuro'):
            p = abrir(w, h, tema); p.evaluate(AXE)
            for r in TELAS:
                ir(p, r); assert p.evaluate("document.documentElement.dataset.tema") == tema and p.evaluate("document.documentElement.scrollWidth") <= w, f'{r} estoura em {w}'
                falhas += [f'{r} ({w}, {tema}) {v}' for v in p.evaluate(REGRAS) if not (r.startswith('unidade/') and v.startswith('heading-order'))]
                if r not in ('revisar',): assert p.evaluate("[...document.querySelectorAll('h1, [aria-level=\"1\"]')].length") == 1, f'{r} precisa de um título principal'
            p.close()
    assert not falhas, '\n'.join(falhas[:20]); print('acessibilidade, temas e tamanhos conferidos')

    # No Mapa, nenhuma placa cobre outra nem o número de outro módulo, seja qual for o módulo atual e o tamanho da tela.
    p = abrir()
    for n in range(11):
        p.evaluate("""n => { E.unidades = {}; E.tentativas = []; for (const u of CONTEUDO.unidades.filter(u => +u.id.split('.')[0] <= n)) { registro(u.id).conceito = 1;
            u.exercicios.filter(q => q.tipo !== 'escrita').slice(0, 2).forEach((q, i) => E.tentativas.push({ q: q.id, t: Date.now() - i - 1, ok1: true, ok2: true, conf: 2, origem: 'unidade' })); } pintar(); }""", n)
        for w, h in ((320, 640), (360, 740), (393, 852), (430, 932), (540, 900), (600, 960), (768, 1024), (961, 700), (1024, 768), (1280, 720), (1920, 1080)):
            p.set_viewport_size({'width': w, 'height': h}); p.wait_for_timeout(50)
            choques = p.evaluate("""() => { const l = [...document.querySelectorAll('.pino')].map(x => ['.disco', '.placa'].map(s => x.querySelector(s).getBoundingClientRect())), r = [];
                const bate = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0.5 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 0.5;
                l.forEach(([d, t], i) => { if (t.left < 0 || t.right > innerWidth) r.push(`${i + 1} sai da tela`); l.forEach(([e, u], j) => { if (i !== j && (bate(t, e) || bate(t, u) || bate(d, e))) r.push(`${i + 1} cobre ${j + 1}`); }); }); return r; }""")
            assert not choques, f'Mapa em {w} de largura, módulo atual {n + 1}: {choques}'
    p.close(); print('Mapa conferido em 11 tamanhos')

    # Só com o teclado: abrir e fechar um módulo, responder e trocar o tema.
    p = abrir(); ir(p, 'agora'); p.focus('.pino'); p.keyboard.press('Enter'); p.wait_for_timeout(200); assert p.evaluate("document.getElementById('modulo').open"); p.keyboard.press('Escape'); p.wait_for_timeout(300)
    assert not p.evaluate("document.getElementById('modulo').open") and 'pino' in p.evaluate('document.activeElement.className'), 'a janela não devolveu o foco'
    ir(p, 'exercicio/1.1-01'); assert p.evaluate('document.activeElement.id') == 'main', 'a tela nova não recebeu o foco'
    p.focus('[name=op]'); p.keyboard.press('Space'); p.keyboard.press('ArrowDown'); p.focus('[name=conf]'); p.keyboard.press('Space'); p.focus('[data-a=confirmar]'); p.keyboard.press('Enter'); p.wait_for_timeout(150)
    assert p.evaluate('E.tentativas.length') == 1 and p.evaluate('document.activeElement.id') == 'resultado', 'o resultado não recebeu o foco'
    p.focus('[data-a=tema]'); p.keyboard.press('Enter'); p.wait_for_timeout(100); assert p.evaluate("document.documentElement.dataset.tema") == 'escuro' and p.evaluate("document.activeElement.dataset.a") == 'tema'
    if navegador != 'webkit': # o Safari só percorre links com Tab quando a pessoa liga essa opção
        ir(p, 'ferramenta/gut'); p.keyboard.press('Tab'); assert p.evaluate("getComputedStyle(document.activeElement).outlineStyle") != 'none', 'foco sem contorno'
    print('uso só pelo teclado conferido')

    # Endereços errados mostram a página de aviso, sem erro e sem deixar a tela anterior.
    for r in ('unidade/constructor/0', 'unidade/__proto__/0', 'exercicio/toString', 'ferramenta/valueOf', 'caso/__proto__', 'toString', 'nada', '%E0%A4%A'):
        ir(p, 'biblioteca'); ir(p, r); assert 'Página não encontrada' in p.inner_text('#main'), r
    ir(p, 'laboratorio/constructor'); assert 'Laboratório' in p.inner_text('h1'); print('endereços errados conferidos')
    assert not erros, erros; nav.close(); print('TUDO CERTO')
