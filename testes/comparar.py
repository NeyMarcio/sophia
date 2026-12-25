"""Compara duas versões da SOPHIA: o HTML de todas as telas e a imagem das principais, em dois tamanhos e dois temas.

Uso: python3 testes/comparar.py antes.html depois.html            exige telas iguais
     python3 testes/comparar.py antes.html depois.html --imagens  compara também as imagens (precisa do Pillow)
Serve para mudar a organização do código sem mudar nada para quem usa. As imagens diferentes ficam em /tmp/sophia-dif.
"""
import os, pathlib, sys
from playwright.sync_api import sync_playwright

CENARIOS = {'vazio': 0, 'meio': 1, 'fim': 2}
AGORA = 1798300000000  # 26/12/2026: o relógio fica parado para as duas versões
FIXO = f"""(() => {{ const D = Date; class F extends D {{ constructor(...a) {{ a.length ? super(...a) : super({AGORA}); }} static now() {{ return {AGORA}; }} }} window.Date = F;
  let n = 7; window.semear = s => {{ n = s; }}; Math.random = () => {{ n = (n * 1664525 + 1013904223) % 4294967296; return n / 4294967296; }}; const st = window.setTimeout; window.setTimeout = (f, ...a) => st(() => {{ const g = n; f(); n = g; }}, ...a); sessionStorage.setItem('sophia.abertura', '1'); }})();"""
# O progresso é montado no formato salvo, sem usar funções internas: vale para qualquer versão.
SALVO = """n => { const us = CONTEUDO.unidades, d = { v: 1, formato: 4, inicio: 1, copia: null, tema: 'claro', unidades: {}, tentativas: [], escritos: {}, rascunhos: {}, palavras: {}, oraculo: { modo: 'misto', recentes: [] }, casos: {}, modelos: {} };
  if (n) us.slice(0, n === 1 ? 14 : 55).forEach((u, i) => { d.unidades[u.id] = { conceito: Date.now() - (60 - i) * 864e5, sec: u.secoes.length - 1, abertura: i % 3 };
    u.exercicios.filter(q => !q.oraculo).forEach((q, j) => { if (n === 1 && j > 5) return; if (q.tipo === 'escrita') d.escritos[q.id] = [{ t: Date.now() - 1e7 - j, texto: 'Resposta <b>de teste</b>.', crit: [0] }]; else d.tentativas.push({ q: q.id, t: Date.now() - (i * 40 + j) * 36e5 - 1e6, ok1: (i + j) % 4 > 0, ok2: true, conf: 1 + (i + j) % 3, origem: 'unidade' }); }); });
  if (n) d.modelos = { swot: { t: 1, v: { s: 'Força <i>', w: 'Fraqueza' }, l: [] }, gut: { t: 1, v: {}, l: [{ item: 'A', g: '5', u: '4', t: '3' }, { item: 'B', g: '1' }] }, pareto: { t: 1, v: {}, l: [{ item: 'X', n: '1.500' }, { item: 'Y', n: '20' }] }, bpmn: { t: 1, v: {}, l: [{ quem: 'A', tipo: 'Tarefa', item: 'x' }, { quem: 'B', tipo: 'Decisão', item: 'y', nao: '1' }, { quem: 'B', tipo: 'Fim', item: 'z' }] }, ishikawa: { t: 1, v: { efeito: 'E', met: 'a; b' }, l: [] } };
  localStorage['sophia.progresso.v1'] = JSON.stringify(d); }"""
ROTAS = """() => ['agora', 'biblioteca', 'laboratorio', 'casos', 'ferramentas', 'oraculo', 'revisar', 'arete', 'nao-existe', ...FERRAMENTAS.lista.map(f => 'ferramenta/' + f.id), ...FERRAMENTAS.escolher.map((_, i) => 'ferramentas/escolher/' + i),
  ...CONTEUDO.unidades.flatMap(u => [...u.secoes.map((_, i) => `unidade/${u.id}/${i}`), 'laboratorio/' + u.id, ...u.exercicios.map(q => 'exercicio/' + q.id)]), ...CASOS.map(c => 'caso/' + c.id), 'biblioteca', 'arete', 'agora', 'casos']"""
FOTOS = ['agora', 'biblioteca', 'biblioteca/3', 'laboratorio', 'laboratorio/3.1', 'unidade/1.1/0', 'unidade/3.1/4', 'unidade/8.4/2', 'exercicio/1.1-01', 'exercicio/1.2-03', 'casos', 'ferramentas', 'ferramenta/swot', 'ferramenta/gut', 'ferramenta/bpmn', 'ferramenta/ishikawa', 'ferramentas/escolher/2', 'oraculo', 'revisar', 'arete']
# Acerta, erra e responde de novo, para ver também as telas de retorno.
RETORNO = """() => { const h = []; const clica = s => document.querySelector(s)?.click(), marca = (n, i) => { const r = document.querySelectorAll(`[name=${n}]`)[i]; if (r) { r.checked = true; r.dispatchEvent(new Event('input', { bubbles: true })); } };
  for (const i of [0, 1, 2, 3]) { marca('op', i); marca('conf', i % 3); const v = document.getElementById('valor'); if (v) { v.value = '5' + i; v.dispatchEvent(new Event('input', { bubbles: true })); } clica('[data-a=confirmar]'); h.push(document.getElementById('main').innerHTML); } return h.join('|'); }"""

def telas(p, url, cen, ir):
    p.goto(url); p.evaluate(SALVO, cen); p.reload(); p.wait_for_timeout(300); r = {}
    for i, rota in enumerate(p.evaluate(ROTAS)):
        p.evaluate('s => semear(s)', i + 11); ir(rota); k = f'{rota} ({i})'
        r[k] = p.evaluate("() => ['nav', 'ferramentas', 'main', 'aviso'].map(i => document.getElementById(i).innerHTML).join('|') + document.title")
        if rota.startswith('exercicio/') and rota.endswith(('-01', '-03', '-05', '-08')): r[k + ' retorno'] = p.evaluate(RETORNO)
    r['salvo'] = p.evaluate("""() => { const d = JSON.parse(localStorage['sophia.progresso.v1']); for (const k in d.unidades) { const u = d.unidades[k]; if (!u.conceito && !u.sec && u.abertura === null) delete d.unidades[k]; } return JSON.stringify(d); }""")
    return r

if __name__ == '__main__':
    a, b = [pathlib.Path(x).resolve().as_uri() for x in sys.argv[1:3]]; dif = []
    with sync_playwright() as pw:
        nav = getattr(pw, os.environ.get('NAVEGADOR', 'chromium')).launch()
        def abrir(w=1366, h=800):
            ctx = nav.new_context(viewport={'width': w, 'height': h}, reduced_motion='reduce'); ctx.add_init_script(FIXO); p = ctx.new_page(); p.on('pageerror', lambda e: dif.append('erro: ' + str(e)[:200]))
            def ir(rota, t=25): p.evaluate("r => { location.hash = '#/' + r }", rota); p.wait_for_timeout(t)
            return p, ir
        for nome, cen in CENARIOS.items():
            p, ir = abrir(); x = telas(p, a, cen, ir); q, ir2 = abrir(); y = telas(q, b, cen, ir2); p.close(); q.close()
            for k in x: 
                if x[k] != y.get(k):
                    i = next((i for i, (m, n) in enumerate(zip(x[k], y.get(k, ''))) if m != n), 0); dif.append(f'{nome} · {k}:\n   antes  {x[k][max(0, i - 60):i + 90]!r}\n   depois {y.get(k, "")[max(0, i - 60):i + 90]!r}')
            print(nome, len(x), 'telas comparadas')
        if '--imagens' in sys.argv:
            import io; from PIL import Image, ImageChops
            pasta = pathlib.Path('/tmp/sophia-dif'); pasta.mkdir(exist_ok=True); n = 0
            for w in (1366, 390):
                for tema in ('claro', 'escuro'):
                    f = []
                    for url in (a, b):
                        p, ir = abrir(w); p.goto(url); p.evaluate(SALVO, 1); p.evaluate("t => { const d = JSON.parse(localStorage['sophia.progresso.v1']); d.tema = t; localStorage['sophia.progresso.v1'] = JSON.stringify(d); }", tema); p.reload(); p.wait_for_timeout(400); l = []
                        for i, rota in enumerate(FOTOS): p.evaluate('s => semear(s)', i + 11); ir(rota, 250); l.append(Image.open(io.BytesIO(p.screenshot(full_page=True, animations='disabled'))).convert('RGB'))
                        f.append(l); p.close()
                    for rota, m, o in zip(FOTOS, *f):
                        n += 1; igual = m.size == o.size and max(e[1] for e in ImageChops.difference(m, o).getextrema()) <= 8
                        if not igual: k = f"{rota.replace('/', '_')}-{w}-{tema}"; m.save(pasta / f'{k}-antes.png'); o.save(pasta / f'{k}-depois.png'); dif.append(f'imagem diferente: {k}')
            print(n, 'imagens comparadas')
        nav.close()
    assert not dif, f'{len(dif)} diferenças:\n' + '\n'.join(dif[:25]); print('TUDO CERTO')
