# SOPHIA

**Plataforma gratuita para estudar negócios e gestão, em português.** O objetivo não é decorar definições: é treinar pensamento crítico, tomada de decisão e a ligação entre os assuntos.

**[Abrir a SOPHIA](https://neymarcio.github.io/sophia/)**

[![Mapa da SOPHIA, com os dez módulos ligados por uma rota](imagens/mapa.webp)](https://neymarcio.github.io/sophia/)

Não tem cadastro, anúncio, custo nem inteligência artificial em funcionamento. Todo o conteúdo já vem pronto dentro de um único arquivo, que funciona **sem internet**.

## Como usar

**No navegador:** abra **[neymarcio.github.io/sophia](https://neymarcio.github.io/sophia/)**.

**No seu computador:**

1. Clique em **Code** e depois em **Download ZIP**.
2. Extraia a pasta. Abrir direto de dentro do ZIP pode impedir que o progresso seja salvo.
3. Dê dois cliques em `index.html`. Ele abre no seu navegador, com tudo dentro.

Se preferir, copie só o `index.html` para onde quiser: os outros arquivos servem para quem quer mexer no projeto.

> **Vai jogar os casos?** Não abra os arquivos de `src/conteudo/casos`: eles contam o problema e as consequências.

## Como ela ensina

- **Perguntas que fazem pensar.** As alternativas são plausíveis, e a explicação mostra por que cada uma ajuda ou atrapalha.
- **Decisões com consequência.** Nos casos, você escolhe com informação incompleta e convive com o resultado.
- **Raciocínio antes da sorte.** Uma boa decisão pode dar errado. A SOPHIA avalia como você pensou, e não só o fim da história.
- **Saber o que se sabe.** Você declara a sua confiança em cada resposta, e as revisões voltam conforme ela.

## O que tem dentro

| | |
|---|---|
| **10 módulos, 55 unidades** | Fundamentos, bases econômicas, contabilidade, finanças, mercado, estratégia, marketing, operações, pessoas e novos negócios |
| **772 exercícios** | Escolha comentada, cálculo com números sorteados, ordenação e resposta escrita. Cada alternativa explica por que ajuda ou atrapalha |
| **Casos** | Uma organização, informações incompletas e uma decisão sua, com consequências mês a mês. Três pilotos, um de cada nível, estão abertos a todos: dá para jogar sem ter estudado. Os outros abrem quando você conclui as unidades que eles usam |
| **Ferramentas** | 21 métodos de gestão, como SWOT, 5W2H, PDCA, Ishikawa e OKR, com limites, exemplo, exercícios e um modelo para preencher com o seu caso |
| **Oráculo** | Desafios aleatórios sobre o que você já estudou, muitos deles misturando dois assuntos |
| **Revisões** | As questões voltam depois de alguns dias, conforme o acerto e a confiança que você declarou |
| **Glossário** | Um livro com 231 termos, que se revelam conforme você avança |

| Leitura | Exercício |
|---|---|
| ![Demonstração com tabela e gráfico](imagens/leitura.webp) | ![Exercício com quatro alternativas](imagens/exercicio.webp) |

| Oráculo | Glossário |
|---|---|
| ![Tela do Oráculo](imagens/oraculo.webp) | ![Glossário em forma de livro](imagens/glossario.webp) |

Quem está começando a faculdade consegue acompanhar desde a primeira unidade. O ritmo é livre.

## Seu progresso

- É salvo sozinho, a cada passo, **no navegador do seu computador**. Nada é enviado para lugar nenhum.
- Limpar os dados do navegador ou usar uma janela anônima apaga o progresso.
- Em **Progresso**, no fim da página, dá para **salvar uma cópia** e **restaurá-la** depois, inclusive em outro computador ou navegador.
- O site e o arquivo baixado guardam progressos separados. Para levar o seu de um para o outro, salve uma cópia em um e restaure no outro.
- **Vai baixar uma versão nova?** Salve uma cópia antes. Se o progresso não aparecer na versão nova, basta restaurar.

## Para quem quer mexer no projeto

```
index.html      a SOPHIA pronta (gerada, não edite à mão)
construir.py    junta tudo e gera o index.html
src/            conteúdo, regras, telas, efeitos e estilo
arte/           ilustração do mapa e textura do papel
fontes/ icones/ fontes e ícones, com as licenças
testes/         regras, conteúdo, telas, casos e acessibilidade
docs/           como o projeto funciona por dentro
```

A página é HTML, CSS e JavaScript puro, sem bibliotecas. Para gerar o `index.html`, instale o [Node](https://nodejs.org) 20 e o Python 3.10, ou mais novos:

```
npm ci
python3 construir.py
npm test
```

O `npm ci` instala duas ferramentas de desenvolvimento: o esbuild, que reúne os módulos, e o axe-core, que confere a acessibilidade. Nenhuma vai para a página. Os outros testes e a organização do código estão em **[docs/ARQUITETURA.md](docs/ARQUITETURA.md)**.

As unidades ficam em arquivos como `src/conteudo/unidades/u76.js` (unidade 7.6) e `u101.js` (unidade 10.1). A 1.1 está em `src/conteudo/base.js`.

## Achou um erro?

Me avise pelo [LinkedIn](https://www.linkedin.com/in/ney-marcio), dizendo a unidade ou o código do exercício (por exemplo, 7.6-03), o que está errado e, se possível, uma fonte. Correções são muito bem-vindas. O repositório não recebe contribuições diretas: veja [CONTRIBUTING.md](CONTRIBUTING.md).

## Avisos

- É um material de estudo independente. Não substitui orientação contábil, jurídica ou financeira. Leis e normas mudam: confira a versão atual antes de usá-las em uma decisão.
- As empresas e os números das demonstrações foram criados para os exemplos.
- As obras citadas em "Para aprofundar" são indicações de leitura. O projeto não tem vínculo com autores nem editoras e não inclui trechos dos livros.

## Licenças

- **Código:** [MIT](LICENSE).
- **Conteúdo** (textos, exercícios e gráficos): [CC BY-SA 4.0](LICENSE-CONTEUDO). Pode copiar, adaptar e distribuir, desde que cite a autoria e mantenha a mesma licença.
- Fontes, ícones e ilustração: veja [CREDITOS.md](CREDITOS.md).

Idealizado e criado por **Ney Marcio** · [LinkedIn](https://www.linkedin.com/in/ney-marcio)
