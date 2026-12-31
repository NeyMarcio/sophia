"""Junta conteúdo, código, fontes, ícones e imagens em um único index.html, que abre sem internet.

Uso: npm ci (uma vez) e python3 construir.py. Precisa do Python 3.10 e do Node 20, ou mais novos.
O conteúdo entra compactado, e src/abrir.js o abre no navegador. Os módulos de src/ são reunidos pelo esbuild, a partir de src/inicio.js.
"""
import base64, pathlib, shutil, subprocess, sys, zlib
raiz = pathlib.Path(__file__).parent
FAIXA = {'latin': 'U+0000-02FF,U+2000-22FF', 'greek': 'U+0370-03FF'}
css = ''
for pasta, nome, pesos in [('gfs-neohellenic', 'GFS Neohellenic', (700,)), ('source-sans-3', 'Source Sans 3', (400, 600)), ('macondo', 'Macondo', (400,))]:
    for p in pesos:
        for f in FAIXA:
            arq = raiz / 'fontes' / f'{pasta}-{f}-{p}-normal.woff2'
            if not arq.exists(): continue
            b = base64.b64encode(arq.read_bytes()).decode()
            css += f"@font-face{{font-family:'{nome}';font-weight:{p};src:url(data:font/woff2;base64,{b}) format('woff2');unicode-range:{FAIXA[f]}}}\n"
b64 = lambda p: base64.b64encode(p.read_bytes()).decode()
# Ícones Lucide (licença ISC)
import re, json
ICONES = dict(agora='map', biblioteca='library', laboratorio='pencil-line', oraculo='eye', arete='award', revisoes='scroll-text', lua='moon', sol='sun', espera='hourglass', casos='signpost', ferramentas='drafting-compass', trava='lock', certo='check', seta='arrow-right', volta='arrow-left', escolha='list-checks', calculo='calculator', ordem='list-ordered', escrita='feather', baixar='download', subir='upload', c_estrategia='compass', c_financeiro='coins', c_mercado='store', c_operacoes='cog', c_pessoas='users', c_analise='scale', c_comunicacao='message-square-text', x='x')
def icone(n):
    t = re.sub(r'<!--.*?-->', '', (raiz / 'icones' / (n + '.svg')).read_text(encoding='utf-8'), flags=re.S)
    return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + re.sub(r'\s+', ' ', re.search(r'<svg[^>]*>(.*)</svg>', t, re.S)[1]).strip() + '</svg>'
ico = 'const ICO = ' + json.dumps({k: icone(v) for k, v in ICONES.items()}) + ';'
css += f'''.mapa,.recorte{{background-image:url(data:image/webp;base64,{b64(raiz / 'arte/mapa.webp')})!important}}
:root:not([data-tema=escuro]) :is(body,header,.quadro,dialog){{background-image:url(data:image/png;base64,{b64(raiz / 'arte/papel.png')})}}
:root{{--friso:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='36' height='26' fill='none' stroke='%23000'%3E%3Cpath stroke-width='3' d='M0 21h25V11H15m21-6H5v11h5m15-11h6v16h5'/%3E%3Cpath d='M0 0h36M0 26h36' stroke-width='2'/%3E%3C/svg%3E")}}
'''
# Com --teste, junta também o caso de exemplo, que não é publicado, e grava em teste.html.
TESTE = '--teste' in sys.argv
casos = 'const CASOS = [];\n' + chr(10).join(p.read_text(encoding='utf-8') for p in [*sorted((raiz / 'src/conteudo/casos').glob('*.js')), *(sorted((raiz / 'testes/exemplo').glob('*.js')) if TESTE else [])])
ler = lambda n: (raiz / 'src' / n).read_text(encoding='utf-8')
numero = lambda p: tuple(int(n) for n in re.match(r'u(\d0?)(\d+)', p.stem).groups()) if not p.stem.startswith('u10') else (10, int(p.stem[3:]))
conteudo = chr(10).join(p.read_text(encoding='utf-8') for p in [raiz / 'src/conteudo/base.js', *sorted((raiz / 'src/conteudo/unidades').glob('u*.js'), key=numero)]).replace('R$ ', 'R$' + chr(160))
# A ordem dos arquivos importa: uma regra posterior vale mais.
estilo = ''.join(p.read_text(encoding='utf-8') for p in sorted((raiz / 'src/estilo').glob('*.css')))
esbuild = shutil.which('esbuild', path=str(raiz / 'node_modules/.bin'))
if not esbuild: sys.exit('Falta preparar o ambiente: instale o Node 20 ou mais novo e rode "npm ci" nesta pasta.')
# format=esm sem exportações: o resultado é um script comum, com os nomes de cada módulo preservados.
nucleo = subprocess.run([esbuild, str(raiz / 'src/inicio.js'), '--bundle', '--format=esm', '--charset=utf8', '--target=es2022', '--log-level=warning'], capture_output=True, text=True, encoding='utf-8')
if nucleo.returncode: sys.exit(nucleo.stderr)
nucleo = "'use strict';\n" + nucleo.stdout
pagina = raiz / ('teste.html' if TESTE else 'index.html')
textos = '\n'.join(['', ico, conteudo, ler('conteudo/palavras.js'), casos, ler('conteudo/ferramentas/1.js'), ler('conteudo/ferramentas/2.js')]).encode()
def compactar(dados):
    # Outra versão da zlib pode gerar bytes diferentes para o mesmo texto. Se o conteúdo não mudou, fica o pacote que já existe.
    antes = re.search(r'id="conteudo"[^>]*>([^<]+)<', pagina.read_text(encoding='utf-8')) if pagina.exists() else None
    try:
        if antes and zlib.decompress(base64.b64decode(antes[1]), -15) == dados: return antes[1]
    except (ValueError, zlib.error): pass
    z = zlib.compressobj(9, zlib.DEFLATED, -15)
    return base64.b64encode(z.compress(dados) + z.flush()).decode()
html = f'''<!DOCTYPE html>
<!--
SOPHIA. Idealizada e criada por Ney Marcio (www.linkedin.com/in/ney-marcio).
Código sob a licença MIT. Conteúdo sob a licença CC BY-SA 4.0.
Fontes GFS Neohellenic, Source Sans 3 e Macondo sob a SIL Open Font License 1.1 (openfontlicense.org).
Ícones Lucide sob a licença ISC (lucide.dev/license). Detalhes em CREDITOS.md, no repositório.
-->
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>SOPHIA</title>
<meta name="description" content="Plataforma gratuita de estudos de negócios e gestão, em português. Funciona sem internet e sem cadastro.">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:url" content="https://neymarcio.github.io/sophia/">
<meta property="og:title" content="SOPHIA: aprenda negócios decidindo">
<meta property="og:description" content="Plataforma gratuita, em português: 55 unidades, 772 exercícios e casos em que cada decisão tem consequência. Sem cadastro.">
<meta property="og:image" content="https://neymarcio.github.io/sophia/imagens/compartilhar.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="627">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-2 -1 11 11'%3E%3Cpath fill='%23AC3422' d='M-2-1h11v11H-2z'/%3E%3Cpath d='M4.5 2.5H6.5V.5H.5V4.5H6.5V8.5H.5V6.5H4.5' fill='none' stroke='%23fff' stroke-linecap='square'/%3E%3Cpath fill='%23E2A62B' d='M2 2h1v1H2z'/%3E%3C/svg%3E">
<style>
{css}{estilo}</style>
</head>
<body>
<header><a class="marca" href="#/agora"><svg viewBox="0 0 7 9" aria-hidden="true"><path class="tr" pathLength="1" d="M4.5 2.5H6.5V.5H.5V4.5H6.5V8.5H.5V6.5H4.5" fill="none" stroke="currentColor" stroke-linecap="square"/><path class="pt-m" fill="#E2A62B" d="M2 2h1v1H2z"/></svg>SOPHIA</a><nav id="nav" aria-label="Principal"></nav><div id="ferramentas"></div></header>
<div id="aviso" role="status" hidden></div>
<main id="main" tabindex="-1"></main>
<div id="novidades" role="status"></div>
<footer id="assinatura"></footer>
<dialog id="modulo" aria-labelledby="modulo-t"></dialog>
<script type="text/plain" id="conteudo" data-bytes="{len(textos)}">{compactar(textos)}</script>
<script>
{ler('abrir.js')}</script>
<script>
{nucleo}</script>
</body>
</html>
'''
if TESTE: html = html.replace('"sophia.progresso.v1"', '"sophia.teste.v1"')
pagina.write_text(html, encoding='utf-8', newline='\n')
tamanho = len(html.encode())
print(tamanho // 1024, 'KB')
if tamanho > 3 * 1024 * 1024: sys.exit('A página passou de 3 MB, e o LinkedIn não gera mais a prévia do link.')
