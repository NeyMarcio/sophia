# Arquitetura da SOPHIA

A SOPHIA é um único arquivo, `index.html`, que funciona sem servidor e sem internet. Ele é gerado a partir de arquivos separados.

```
src/conteudo/   o que se estuda: unidades, casos, ferramentas e glossário
src/nucleo/     as regras: progresso, revisão, avaliação, sorteio e contas
src/telas/      o que se vê: uma tela por arquivo
src/visual/     movimento, olho do Oráculo, fundo, desenhos e assinatura
src/estilo/     o CSS, dividido por assunto
src/abrir.js    descompacta o conteúdo no navegador
src/inicio.js   registra as telas, liga os eventos e abre o progresso
```

## Quem pode usar quem

`telas` usa `nucleo` e `visual`. `visual` pode ler `nucleo`. `nucleo` só usa `conteudo`: não conhece as telas nem mexe na página. `testes/regras/arquitetura.test.mjs` recusa o contrário.

Quando o núcleo precisa avisar algo, ele chama `contar('salvou')`, `contar('trocou')` ou `contar('descobriu')`. Quem se interessa se inscreve com `quando(...)`.

## Conteúdo

Os arquivos de conteúdo são scripts comuns, e não módulos. Entram no `index.html` compactados, antes do código. `src/abrir.js` os abre como um script comum, e eles criam quatro nomes globais: `CONTEUDO`, `PALAVRAS`, `CASOS` e `FERRAMENTAS`. Um exercício de cálculo traz funções para sortear os números, resolver e explicar os erros típicos. Por isso, o conteúdo não é JSON.

Os casos usam funções de apoio do objeto `Caso`, de `src/nucleo/casos.js`, como `Caso.julgar` e `Caso.diarios`.

## O que acontece ao abrir

1. `src/abrir.js` descompacta o conteúdo, e o navegador o lê antes do código.
2. `src/inicio.js` registra as telas em `T` e liga os eventos.
3. `abrirSalvo()` lê o progresso, confere tudo e guarda uma cópia se a versão mudou.
4. `pintar()` desenha a tela indicada no endereço, como `#/unidade/3.1/0`.

Cada tela é uma função que devolve HTML. Cliques passam por `data-a` e chegam ao objeto `A`. Digitação passa por `data-m` ou `data-k`.

## Estado

| Estado | Dono | Como mudar |
|---|---|---|
| Progresso (`E`) | `nucleo/progresso.js` | Mude o campo e chame `salvar()`. Para trocar tudo, `substituir(d)` |
| Exercício em andamento (`X`) | `nucleo/exercicio.js` | `comecar`, `responder` e `largar` |
| Caso aberto | `telas/casos.js` | Métodos de `TelaCaso` |

`un(id)` lê uma unidade sem criar nada. `registro(id)` cria o espaço dela no progresso.

## Progresso salvo

Fica no `localStorage`, na chave `sophia.progresso.v1`. As cópias auxiliares usam a mesma chave com um final:

| Final | O que guarda |
|---|---|
| `.ilegivel`, `.ilegivel2`, `.ilegivel3` | O que não pôde ser lido |

`limpar(d)` aceita só o que reconhece. O que veio de uma versão mais nova fica em `extra`, sem alteração, e volta ao lugar depois. O que está estragado é contado em `perdas`. `fundir(d)` soma o que duas abas fizeram.

Cada resposta guarda o exercício, a data, o acerto na primeira e na segunda tentativa (`ok1` e `ok2`), a confiança e a origem. Nas questões de alternativas, `r1` e `r2` dizem qual foi escolhida em cada tentativa, pela posição no conteúdo. Por isso, **não mude a ordem das alternativas de um exercício publicado**: as respostas antigas passariam a apontar para outra. Nada disso sai do navegador de quem estuda.

**Para salvar algo novo:** acrescente a parte em `novo()`, aumente `FORMATO` e ensine `limpar` e `fundir`. Uma parte com regras próprias usa `registrarParte(nome, { limpar, fundir })`, como fazem os casos e as ferramentas.

## Build

`construir.py` reúne os módulos com o esbuild, a partir de `src/inicio.js`, e junta conteúdo, estilo, fontes, ícones e imagens. O código não é minimizado, para continuar legível. O conteúdo vai compactado (DEFLATE em base64), porque o LinkedIn só gera a prévia de páginas com até 3 MB: para ler os textos, veja `src/conteudo/`. O build falha se a página passar desse limite. Com `--teste`, gera `teste.html`, que inclui um caso de exemplo e guarda o progresso em outra chave.

O CSS entra na ordem dos nomes dos arquivos, porque uma regra posterior vale mais.

## Testes

| Comando | O que confere | Tempo aproximado |
|---|---|---|
| `npm test` | Regras, sem navegador | 1 segundo |
| `python3 testes/impressao.py` | Nenhum texto, resposta ou conta mudou sem querer | 5 segundos |
| `python3 testes/interface.py` | Teclado, temas, tamanhos e acessibilidade | 1 minuto |
| `python3 testes/falhas.py` | Navegador sem espaço, dados estragados e cópias ruins | 1 minuto |
| `python3 testes/conferir.py` | Todas as telas, abas simultâneas e cópia de segurança | 1 minuto |
| `python3 construir.py --teste && python3 testes/casos.py` | Todos os casos, em todas as combinações | 4 minutos |
| `python3 testes/comparar.py antes.html depois.html --imagens` | Duas versões com telas iguais | 6 minutos |

O GitHub roda todos, menos o último, a cada envio, em Chromium, Firefox e WebKit. A variável `NAVEGADOR` escolhe o navegador.

**Mudou o conteúdo de propósito?** Rode `python3 testes/impressao.py`, confira se a lista traz só o que você quis mudar e registre com `--gravar`.

## Publicar uma versão

1. Trabalhe em um ramo e rode `python3 construir.py`. O `index.html` vai junto no envio.
2. Espere os testes passarem no GitHub.
3. Leve o ramo para `main`. O GitHub Pages publica em cerca de um minuto.
