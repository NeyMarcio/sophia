CONTEUDO.unidades.push({
id: '4.8', titulo: 'Escolher entre projetos', modulo: 4, revisado: '24/12/2026',
objetivos: ['Reunir prazo, valor e taxa em uma mesma leitura.', 'Reconhecer quando a TIR engana e o que usar no lugar.', 'Escolher projetos quando falta dinheiro ou capacidade para todos.'],
abertura: {
  enunciado: 'Uma escola de dança tem R$ 500 mil e quatro ideias boas. A maior, uma nova sede, usa todo o dinheiro e cria R$ 45 mil de valor. As outras três são pequenas e criam 27, 24 e 20 mil. A diretora quer a sede: "É a que cria mais valor". O que você faria?',
  ops: [
    { t: 'A sede, pois o VPL dela é o maior entre as quatro.', r: 'É o maior de cada vez. Mas o dinheiro da sede paga outra combinação. A demonstração soma as alternativas.' },
    { t: 'Veria quanto criam juntas as três pequenas com o mesmo dinheiro.', r: 'É a comparação certa. Quando o dinheiro é limitado, a pergunta muda de "qual é o maior?" para "que conjunto rende mais?".' },
    { t: 'A que tiver a maior taxa de retorno, em porcentagem.', r: 'Pode ajudar a ordenar. Mas, se só uma pudesse ser feita, a maior taxa talvez fosse a de um projeto minúsculo.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Todas as ideias são boas. Isso torna a escolha mais fácil ou mais difícil?</p><!--ABERTURA-->` },
{ id: 'lentes', t: 'Quatro lentes para o mesmo projeto', h: `
<p>A 4.4 apresentou o VPL, a TIR e o payback. Vamos usá-los juntos em um projeto: investir R$ 100 mil para receber 50, 50 e 50 mil em três anos, com taxa de 10%.</p>
<table><thead><tr><th>Fim do ano</th><th>Hoje</th><th>1</th><th>2</th><th>3</th></tr></thead><tbody>
<tr><td>Fluxo</td><td>−100</td><td>50</td><td>50</td><td>50</td></tr>
<tr><td>Falta recuperar</td><td>−100</td><td>−50</td><td>0</td><td>+50</td></tr>
<tr><td>Valor de hoje</td><td>−100</td><td>45,5</td><td>41,3</td><td>37,6</td></tr>
<tr><td>Falta recuperar, em valor de hoje</td><td>−100</td><td>−54,5</td><td>−13,2</td><td>+24,3</td></tr></tbody></table>
<ul>
<li><strong>Payback simples:</strong> 2 anos.</li>
<li><strong>Payback descontado:</strong> 2 anos e mais 13,2 ÷ 37,6 = 0,35. São <strong>2,35 anos</strong>. É o prazo para recuperar o dinheiro <strong>e</strong> o que ele custou.</li>
<li><strong>VPL:</strong> R$ 24,3 mil. É o último número da última linha.</li>
<li><strong>Índice de lucratividade:</strong> 124,3 ÷ 100 = 1,24. Cada real investido volta como R$ 1,24, em valor de hoje.</li></ul>
<p>O prazo mede exposição. O valor mede ganho. O índice mede ganho <strong>por real</strong>, e será útil quando o dinheiro faltar.</p>
<p class="pense"><strong>Pense:</strong> ao escolher um curso, você olharia mais para o prazo, o ganho total ou o ganho por real? Por quê?</p>` },
{ id: 'taxa', t: 'Quando a TIR engana', h: `
<h3>Tamanhos diferentes</h3>
<p>Só dá para fazer um: investir 100 e receber 140 em um ano, ou investir 500 e receber 600. As TIRs são 40% e 20%. Com taxa de 10%, os VPLs são 27 e 45. A TIR prefere o pequeno, e o VPL, o grande.</p>
<p>Para que as duas concordem, olhe o <strong>projeto incremental</strong>: o que o grande tem a mais. São 400 a mais hoje, por 460 a mais daqui a um ano: 15%. Como o dinheiro custa 10%, o passo extra compensa. O grande vence.</p>
<h3>Mais de uma TIR</h3>
<p>Uma mina exige 100 hoje, devolve 230 em um ano e cobra 132 no segundo, para recuperar o terreno. O VPL é zero a 10% <strong>e</strong> a 20%. Qual é a TIR? As duas, ou nenhuma que ajude. Isso pode ocorrer quando o fluxo <strong>muda de sinal mais de uma vez</strong>. Use o VPL.</p>
<h3>O que ela supõe</h3>
<p>Uma TIR de 40% só vira 40% ao ano, até o fim, se o dinheiro que voltar no caminho também for reinvestido a 40%. Raramente há onde. A <strong>TIR modificada</strong> corrige isso: usa uma taxa realista para reaplicar as entradas.</p>
<p>Há um jeito seguro de usar a TIR: compare-a com o <strong>custo do dinheiro</strong> daquele projeto, e não com a TIR de outro.</p>` },
{ id: 'falta', t: 'Quando falta para todos', h: `
<p>Projetos <strong>independentes</strong> não disputam nada: faça todos os que têm VPL positivo. Projetos <strong>excludentes</strong> disputam o mesmo lugar, como dois prédios para um terreno: escolha o maior VPL. O caso mais comum fica no meio: poderiam ser feitos juntos, mas falta algo.</p>
<h3>Olhe o que falta</h3>
<p>Se falta <strong>dinheiro</strong>, ordene pelo VPL por real investido. Se falta <strong>capacidade</strong>, pelo VPL por hora de máquina, por tonelada, por mês do engenheiro. É a lógica do gargalo, da 8.2, aplicada a investimentos:</p>
<div class="conta"><p>Prioridade = VPL ÷ uso do recurso que falta</p></div>
<table><thead><tr><th>Produto</th><th>VPL</th><th>Horas de forno</th><th>VPL por hora</th></tr></thead><tbody>
<tr><td>Vasos</td><td>R$ 90 mil</td><td>300</td><td>R$ 300</td></tr>
<tr><td>Azulejos</td><td>R$ 60 mil</td><td>120</td><td><strong>R$ 500</strong></td></tr></tbody></table>
<p>Com um forno disputado, os azulejos vêm primeiro, mesmo com VPL menor.</p>
<h3>A ordem é um guia</h3>
<p>Se os projetos não puderem ser divididos, a lista pode deixar dinheiro sobrando. Teste algumas combinações e fique com a de maior VPL total. E, se os projetos duram tempos diferentes e se repetem, use o custo ou o ganho <strong>anual equivalente</strong>, da 4.5.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>As ideias da escola de dança duram um ano, com taxa de 10%. Valores em milhares de reais, criados para o exemplo.</p>
<table><thead><tr><th>Projeto</th><th>Investe</th><th>Recebe</th><th>TIR</th><th>VPL</th><th>VPL por real</th></tr></thead><tbody>
<tr><td>Aulas on-line</td><td>100</td><td>140</td><td>40%</td><td>27,3</td><td><strong>0,27</strong></td></tr>
<tr><td>Loja de roupas</td><td>200</td><td>246,4</td><td>23,2%</td><td>24,0</td><td>0,12</td></tr>
<tr><td>Turmas em empresas</td><td>200</td><td>242</td><td>21%</td><td>20,0</td><td>0,10</td></tr>
<tr><td>Nova sede</td><td>500</td><td>600</td><td>20%</td><td><strong>45,5</strong></td><td>0,09</td></tr></tbody></table>
<figure><svg viewBox="0 0 520 170" class="graf" role="img" aria-label="Com 500 mil: a nova sede cria 45,5 mil; os três projetos pequenos, juntos, criam 71,3 mil.">
<path class="l2" style="stroke-width:28" d="M130 46H312"/><path class="l1" style="stroke-width:28" d="M130 110H239M242 110H335M338 110H415"/><path class="eixo" d="M130 14V142"/>
<text x="120" y="51" text-anchor="end">Nova sede</text><text x="120" y="115" text-anchor="end">Três pequenos</text><text class="t2" x="320" y="51">45,5</text><text class="t1" x="423" y="115">71,3</text><text x="184" y="140" text-anchor="middle">27,3</text><text x="288" y="140" text-anchor="middle">24,0</text><text x="376" y="140" text-anchor="middle">20,0</text></svg><figcaption>VPL que os mesmos R$ 500 mil criam em cada caso.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>A diretora errou a conta?</strong> Não. Errou a pergunta. O maior VPL individual não é o maior VPL por R$ 500 mil.</li>
<li><strong>E se só coubesse um projeto?</strong> Se a equipe só desse conta de um, o recurso escasso seria a atenção, e não o dinheiro. A sede venceria.</li>
<li><strong>E se houvesse R$ 1 milhão?</strong> Todos seriam feitos, pois todos têm VPL positivo. A falta de dinheiro criou o dilema.</li>
<li><strong>Vale a pena conseguir mais dinheiro?</strong> Recusar a sede custa R$ 45 mil em valor. Mesmo que o dinheiro extra custe um pouco mais, talvez compense. O limite também é uma decisão.</li>
<li><strong>O que a tabela esconde?</strong> Três projetos ao mesmo tempo pedem três responsáveis. E a sede pode abrir portas que as aulas on-line não abrem. Se isso pesa, escreva, com o motivo.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>As lentes herdam a projeção.</strong> Quatro métodos sobre o mesmo palpite não são quatro provas.</li>
<li><strong>O prazo máximo é uma regra da casa.</strong> "Só três anos" protege o caixa e elimina florestas, escolas e pesquisas.</li>
<li><strong>Retorno contábil não é TIR.</strong> Dividir o lucro médio pelo investimento é rápido, e trata igual o lucro do primeiro e o do décimo ano.</li>
<li><strong>Há projetos obrigatórios.</strong> Segurança e lei não esperam na fila do VPL.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Pôr projetos em ordem de TIR quando só um pode ser feito.</li>
<li>Calcular a TIR de um fluxo com gastos no fim e aceitar o primeiro número da planilha.</li>
<li>Escolher o maior VPL e esquecer o que mais o dinheiro compraria.</li>
<li>Mudar de método até achar um que aprove a ideia favorita.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: o que o payback descontado acrescenta ao simples? Quando a TIR pode ter mais de um valor? Como ordenar projetos quando falta dinheiro?</p>
<details><summary>Conferir</summary><ul>
<li>O custo do dinheiro: é o prazo para recuperar o investimento já remunerado.</li>
<li>Quando o fluxo muda de sinal mais de uma vez.</li>
<li>Pelo VPL por real investido, testando depois as combinações.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Fluxo de caixa de projetos (4.5):</strong> os números que alimentam as lentes.</li>
<li><strong>Opções de crescimento (6.3):</strong> escolher também é recusar.</li>
<li><strong>Gargalos (8.2):</strong> o recurso que manda na ordem.</li></ul>
<p>Com esta unidade, você completa o Módulo 4.</p>
<h3>Para aprofundar</h3>
<ul>
<li>BRUNI, Adriano Leal. <em>Administração Financeira de Empresas no Brasil</em>. Material didático em elaboração, versão 2026.1. O capítulo 19 trata das técnicas de avaliação e mostra os cálculos na HP 12C e no Excel.</li>
<li>DAHLQUIST, Julie; KNIGHT, Rainford. <em>Principles of Finance</em>. Houston: OpenStax, 2022. O capítulo 16 trata das técnicas de avaliação. Gratuito, em inglês.</li></ul>` }
],
exercicios: [
{ id: '4.8-01', tipo: 'escolha', comp: 'financeiro', secao: 'lentes',
  enunciado: 'Um projeto recupera o investimento em 3 anos no payback simples e em 4,2 no descontado. Ele dura 4 anos. O que se pode afirmar sobre o VPL?',
  dica: 'O que ainda falta recuperar no fim do quarto ano?',
  ops: [
    { t: 'É positivo, já que o investimento volta em 3 anos.', d: 'Volta o dinheiro, sem pagar o que ele custou. Para isso, faltou tempo.', c: 'A empresa aprovaria um projeto que lhe tira valor.' },
    { t: 'Não dá para saber nada sem conhecer os fluxos de cada ano.', d: 'O valor exato, não. O sinal já está dado pelo prazo.', c: 'Perderiam uma conclusão que estava pronta.' },
    { t: 'É zero, pois os dois prazos são quase iguais à duração.', d: 'Seria zero se o descontado fosse exatamente 4.', c: 'O projeto pareceria indiferente, e não é.' },
    { t: 'É negativo: ele acaba antes de pagar o custo do dinheiro.', forte: 1, d: 'Em valor de hoje, seriam precisos 4,2 anos, e só há 4. Algo fica por recuperar.', c: 'O payback descontado existir dentro da vida do projeto é o mesmo que ter VPL positivo. Um pouco mais de vida útil, ou um valor de venda no fim, mudaria o resultado.' }],
  comp_txt: 'Os dois prazos contam histórias diferentes. Só um deles inclui o preço de esperar.',
  principio: 'Se o prazo descontado não cabe na vida do projeto, o VPL é negativo.' },
{ id: '4.8-02', tipo: 'escolha', comp: 'financeiro', secao: 'taxa',
  enunciado: 'Dois anúncios disputam o único outdoor da cidade. O A custa R$ 10 mil e devolve R$ 16 mil em um ano. O B custa R$ 60 mil e devolve R$ 78 mil. O dinheiro custa 12%, e há R$ 60 mil. Qual escolher?',
  dica: 'Quanto rende o dinheiro que o B usa a mais?',
  ops: [
    { t: 'O A, pois rende 60%, o dobro dos 30% do anúncio B.', d: 'É a melhor taxa, sobre pouco dinheiro. Os outros R$ 50 mil renderiam 12%.', c: 'A empresa ganharia uma porcentagem linda e R$ 5 mil a menos.' },
    { t: 'O B: os R$ 50 mil a mais rendem 24%, o dobro do custo.', forte: 1, d: 'A diferença é investir 50 e receber 62. O VPL do B, de uns R$ 9,6 mil, supera os R$ 4,3 mil do A.', c: 'Se os dois pudessem ser feitos, a conversa seria outra: os dois têm VPL positivo.' },
    { t: 'O A, porque arrisca menos dinheiro se algo der errado.', d: 'O risco importa e deveria estar na taxa de cada um. O enunciado dá 12% para os dois.', c: 'O tamanho seria tratado como risco, sem nenhuma conta.' },
    { t: 'Metade de cada um, para diversificar o investimento.', d: 'Há um só outdoor. Projetos excludentes não se dividem.', c: 'Ninguém entenderia metade de um anúncio.' }],
  comp_txt: 'A TIR responde quanto rende cada real. A pergunta era quantos reais.',
  principio: 'Entre excludentes, veja o que rende o passo do menor para o maior.' },
{ id: '4.8-03', tipo: 'calculo', comp: 'financeiro', secao: 'lentes', unidade_resp: 'anos', rotulo: 'Sua resposta, em anos (com até duas casas decimais)',
  gera() { let v; do { const a = sorteia(2, 6) * 10, b = sorteia(2, 6) * 10, c = [40, 50, 80, 100][sorteia(0, 3)], f = c * [2, 4, 5, 6, 8][sorteia(0, 4)] / 10; v = { a, b, c, i: a + b + f, f }; } while (v.f >= v.c || v.f * 2 === v.c || !Number.isInteger(v.f) || [2 + v.f / v.c, 3, 3 - v.f / v.c].some(x => Math.abs(v.i * 4 / (v.a + v.b + 2 * v.c) - x) < .01)); return v; },
  enunciado: v => `Um projeto custa R$ ${v.i} mil e devolve R$ ${v.a} mil no primeiro ano, R$ ${v.b} mil no segundo e R$ ${v.c} mil em cada um dos dois seguintes. As entradas se distribuem ao longo do ano. Qual é o payback simples, em anos?`,
  resposta: v => 2 + v.f / v.c, dica: 'Quanto falta recuperar depois de dois anos? Que parte do terceiro ano isso representa?',
  erros: [[v => 3, 'O dinheiro termina de voltar durante o terceiro ano, antes do fim.'], [v => Math.round(v.i / ((v.a + v.b + 2 * v.c) / 4) * 100) / 100, 'Dividir pela média só serve quando os fluxos são iguais.'], [v => 2 + (v.c - v.f) / v.c, 'Você usou o que sobra no terceiro ano. Use o que falta.']],
  resolucao: v => `Em dois anos, voltam ${v.a} + ${v.b} = ${v.a + v.b}. Faltam ${v.f}. No terceiro ano, entram ${v.c}: ${v.f} ÷ ${v.c} = ${(v.f / v.c).toLocaleString('pt-BR')}. Payback: <strong>${(2 + v.f / v.c).toLocaleString('pt-BR')} anos</strong>. O prazo ignora os ${2 * v.c - v.f} mil que ainda virão depois e o custo de esperar. Diz por quanto tempo você fica exposto, e só.`,
  principio: 'O payback mede a espera, e não a recompensa.' },
{ id: '4.8-04', tipo: 'escolha', comp: 'analise', secao: 'taxa',
  enunciado: 'Um aterro industrial custa R$ 10 milhões, rende bem durante oito anos e, no nono, exige R$ 12 milhões para recuperar a área. A planilha mostra TIR de 31%, e a diretoria se anima. O que você faria?',
  dica: 'Quantas vezes o fluxo muda de sinal?',
  ops: [
    { t: 'Aprovaria, pois 31% está muito acima do custo do dinheiro.', d: 'O fluxo começa e termina negativo. Pode haver outra TIR, e a planilha mostra só uma.', c: 'A diretoria decidiria com um número que talvez não signifique nada.' },
    { t: 'Tiraria o gasto do nono ano, para a TIR voltar a funcionar.', d: 'A conta ficaria limpa. O terreno, não.', c: 'A obrigação apareceria no nono ano, sem dinheiro reservado.' },
    { t: 'Calcularia o VPL, com várias taxas, e decidiria por ele.', forte: 1, d: 'O VPL dá uma resposta para cada taxa. Desenhá-lo mostra em que faixa o projeto é bom.', c: 'Vale ainda perguntar quem garante os R$ 12 milhões. Um gasto distante pesa pouco no VPL e muito em quem mora ao lado.' },
    { t: 'Pediria à equipe que recalculasse a TIR com mais cuidado.', d: 'O cálculo pode estar perfeito. É a medida que não serve para este fluxo.', c: 'Viria outro número, igualmente correto e igualmente inútil.' }],
  comp_txt: 'Mais de uma troca de sinal pode dar mais de uma resposta. A planilha escolhe uma sem avisar.',
  principio: 'Se o fluxo termina com uma conta a pagar, deixe a TIR de lado.' },
{ id: '4.8-05', tipo: 'escolha', comp: 'estrategia', secao: 'falta',
  enunciado: 'Um estúdio de animação tem dinheiro de sobra e uma só equipe, com 12 meses livres. Projetos: curta, VPL de R$ 120 mil, 3 meses; série, R$ 300 mil, 12 meses; clipes, R$ 160 mil, 5 meses; jogo, R$ 100 mil, 4 meses. O que fazer?',
  dica: 'O que está faltando: dinheiro ou meses?',
  ops: [
    { t: 'Curta, clipes e jogo: somam R$ 380 mil nos 12 meses.', forte: 1, d: 'Por mês, rendem 40, 32 e 25 mil. A série também rende 25, mas ocupa tudo sozinha.', c: 'A troca entre projetos também gasta dias, e nem tudo cabe perfeitamente. Se a série abrir uma segunda temporada, a conta muda, e isso deve ser estimado.' },
    { t: 'A série, que tem o maior VPL entre os quatro projetos.', d: 'É o maior, e consome os 12 meses. O mesmo tempo rende mais nos outros três.', c: 'O estúdio deixaria R$ 80 mil na mesa.' },
    { t: 'Os quatro, já que todos têm VPL positivo e há dinheiro.', d: 'Somam 24 meses. Há 12.', c: 'Todos atrasariam, e os VPLs calculados deixariam de valer.' },
    { t: 'O curta e o jogo, por serem mais rápidos de terminar.', d: 'Usam 7 meses e somam 220. Sobram 5, exatamente os dos clipes.', c: 'A equipe ficaria parada quase meio ano.' }],
  comp_txt: 'Dinheiro não falta. Cada projeto paga o seu preço em meses.',
  principio: 'Descubra o que falta e divida o VPL por isso.' },
{ id: '4.8-06', tipo: 'ordem', comp: 'financeiro', secao: 'falta',
  enunciado: 'A direção tem oito propostas e verba para algumas. Coloque os passos na ordem mais sensata.',
  dica: 'Separe o que não se discute, calcule, ordene e teste.',
  itens: [['Separar os projetos obrigatórios, por lei ou segurança.', 'Não disputam a verba com os outros.'], ['Calcular o VPL de cada um, com a taxa do seu risco.', 'Os negativos saem aqui.'], ['Entre os que se excluem, ficar com o de maior VPL.', 'Dois prédios não cabem no mesmo terreno.'], ['Ordenar os restantes pelo VPL por real investido.', 'É o recurso que falta.'], ['Testar combinações e registrar o que ficou de fora.', 'A lista pode deixar verba sobrando, e os recusados podem voltar.']],
  principio: 'Obrigatórios, valor, excludentes, ordem e combinação.' },
{ id: '4.8-07', tipo: 'calculo', comp: 'financeiro', secao: 'lentes', unidade_resp: '(índice)', rotulo: 'Sua resposta, com até duas casas decimais',
  gera() { const i = sorteia(2, 10) * 100, x = i * (100 + sorteia(1, 9) * 5) / 100, a = sorteia(1, 3); return { i, x, a, p: Math.round(x * [.3, .4, .5][a - 1]) }; },
  enunciado: v => `Um projeto exige R$ ${v.i.toLocaleString('pt-BR')} mil hoje. As entradas futuras, já trazidas para valor de hoje, são R$ ${v.p.toLocaleString('pt-BR')} mil no primeiro ano e R$ ${(v.x - v.p).toLocaleString('pt-BR')} mil no segundo. Qual é o índice de lucratividade?`,
  resposta: v => v.x / v.i, dica: 'Quanto volta, em valor de hoje, para cada real investido?',
  erros: [[v => (v.x - v.i) / v.i, 'Esse é o VPL por real. O índice inclui o real que você pôs: some 1.'], [v => v.x - v.i, 'Esse é o VPL, em milhares de reais.'], [v => v.i / v.x, 'A divisão está invertida.']],
  resolucao: v => { const f = n => (Math.round(n * 100) / 100).toLocaleString('pt-BR'); return `Entradas: ${f(v.p)} + ${f(v.x - v.p)} = ${f(v.x)}. ${f(v.x)} ÷ ${f(v.i)} = <strong>${f(v.x / v.i)}</strong>. Cada real volta como R$ ${f(v.x / v.i)}, em valor de hoje. O VPL é de ${f(v.x - v.i)} mil. Os dois dizem que o projeto vale a pena. O índice só ganha importância quando há outros na fila e a verba não chega.`; },
  principio: 'O VPL diz quanto. O índice diz quanto por real.' },
{ id: '4.8-08', tipo: 'escolha', comp: 'analise', secao: 'limites',
  enunciado: 'Uma indústria só aprova projetos com payback de até 2 anos. Em dez anos, comprou muitas máquinas pequenas e nunca renovou a fábrica, que ficou obsoleta. Qual foi o papel da regra?',
  dica: 'Que tipo de projeto a regra nunca deixaria passar?',
  ops: [
    { t: 'Nenhum: a regra protegeu o caixa, como deveria fazer.', d: 'Protegeu, e filtrou sempre do mesmo jeito. O efeito somou dez anos.', c: 'A próxima década repetiria a primeira.' },
    { t: 'Barrou tudo o que demora, inclusive o que mais criaria valor.', forte: 1, d: 'Uma reforma grande leva mais de 2 anos para voltar. O critério nem chega a olhar o que vem depois.', c: 'O prazo pode continuar como alerta de risco e liquidez. Mas a decisão deve ser do VPL, com uma reserva para projetos longos.' },
    { t: 'O problema foi a falta de projetos bons para a fábrica.', d: 'Talvez ninguém os propusesse mais, sabendo da regra. É um efeito dela.', c: 'Culpariam a criatividade da equipe.' },
    { t: 'A regra foi frouxa: deveria exigir retorno em 1 ano.', d: 'Eliminaria ainda mais projetos longos.', c: 'Restariam lâmpadas econômicas e parafusos.' }],
  comp_txt: 'Cada decisão pareceu prudente. A soma delas foi uma fábrica velha.',
  principio: 'Todo critério tem um ponto cego. Repetido por anos, ele vira estratégia.' },
{ id: '4.8-09', tipo: 'escolha', comp: 'comunicacao', secao: 'limites',
  enunciado: 'Um gerente apresenta o seu projeto: "TIR de 28%!". Você pede o VPL: negativo, com a taxa de 30% definida para esse risco. Ele responde: "Então vamos olhar o payback, que é de 1,8 ano". O que está acontecendo?',
  dica: 'O que muda de uma resposta para a outra?',
  ops: [
    { t: 'Ele tenta mostrar o projeto por ângulos diferentes, o que é bom.', d: 'Seria bom se mostrasse todos desde o início. Ele troca quando um reprova.', c: 'Haveria sempre mais um ângulo, até a aprovação.' },
    { t: 'O VPL e a TIR se contradizem, e o payback serve de desempate.', d: 'Eles concordam: 28% é menor do que 30%, e o VPL é negativo.', c: 'O payback decidiria uma questão que já estava resolvida.' },
    { t: 'A taxa de 30% está alta demais e deveria ser revista.', d: 'Pode ser revista, com argumentos sobre o risco. Não porque o projeto não passou.', c: 'A régua seria cortada no tamanho do pano.' },
    { t: 'Ele procura uma medida que aprove a decisão que já tomou.', forte: 1, d: 'As duas primeiras reprovam. A terceira nem responde se o projeto cria valor.', c: 'Uma saída gentil: combinar, antes de ver os números, que medida decide. E perguntar o que no projeto não está na conta. Às vezes, há algo real ali.' }],
  comp_txt: 'O projeto não mudou. Mudou a janela por onde ele o mostrava.',
  principio: 'Escolha a medida antes de conhecer o resultado.' },
{ id: '4.8-10', tipo: 'escrita', comp: 'estrategia', secao: 'falta',
  enunciado: 'Imagine que você tem uma quantia ou um tempo limitado e pelo menos três usos possíveis. Diga o que falta, estime o ganho de cada opção e quanto ela consome, ordene e teste uma combinação. Explique uma razão fora da conta que poderia mudar a sua escolha.',
  referencia: 'Exemplo: tenho 10 horas livres por semana neste semestre. Opções: aula particular de matemática (4 horas, R$ 240 por semana), monitoria na faculdade (6 horas, R$ 150 e conta no currículo), entregas de bicicleta (até 10 horas, R$ 20 por hora, já sem a manutenção). O que falta é tempo, não dinheiro. Por hora: aula, R$ 60; monitoria, R$ 25; entregas, R$ 20. Pela ordem: aula (4) + monitoria (6) = 10 horas e R$ 390. Testei aula + entregas: 240 + 6 × 20 = R$ 360. Só entregas: R$ 200. Fico com a primeira. Fora da conta: se eu quisesse tentar uma bolsa de pesquisa, a monitoria pesaria muito mais do que R$ 25 por hora, e eu a escolheria até no lugar da aula. O que não sei: se o aluno particular continua depois das provas. Se ele parar em outubro, a aula rende só dois meses. Por isso combinei com a mãe dele um pacote até dezembro.',
  criterios: ['Identificou o recurso que realmente falta.', 'Comparou o ganho por unidade desse recurso.', 'Testou uma combinação, e não só a ordem.', 'Deu uma razão fora da conta, sem usá-la como desculpa.', 'Apontou uma incerteza importante.'],
  principio: 'Escolher bem é saber o que você está gastando além de dinheiro.' },
{ id: '4.8-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'taxa', unidade_resp: '%', rotulo: 'Sua resposta, em % (só o número)',
  gera() { let v; do { const a = sorteia(1, 5) * 100, d = sorteia(1, 5) * 100, r = sorteia(11, 25), t = sorteia(30, 60); v = { a, b: a + d, d, r, t, ra: a * (100 + t) / 100, rb: a * (100 + t) / 100 + d * (100 + r) / 100 }; } while (Math.abs(v.t - (v.rb / v.b - 1) * 100 - v.r) < .02 || Math.abs(v.t - 2 * (v.rb / v.b - 1) * 100) < .02); return v; },
  enunciado: v => `Só um destes projetos de um ano pode ser feito. O pequeno investe R$ ${v.a} mil e devolve R$ ${v.ra} mil. O grande investe R$ ${v.b} mil e devolve R$ ${v.rb} mil. Quanto rende, em %, o dinheiro que o grande usa a mais?`,
  resposta: v => v.r, dica: 'Quanto se investe a mais? Quanto se recebe a mais?',
  erros: [[v => Math.round((v.rb / v.b - 1) * 1e4) / 100, 'Essa é a TIR do projeto grande inteiro. Olhe só a diferença entre os dois.'], [v => v.t, 'Essa é a TIR do projeto pequeno.'], [v => Math.round((v.t - (v.rb / v.b - 1) * 100) * 100) / 100, 'Subtrair as taxas não dá o rendimento da diferença. Subtraia os valores.']],
  resolucao: v => `A mais, investem-se ${v.b} − ${v.a} = ${v.d} mil. A mais, recebem-se ${v.rb} − ${v.ra} = ${v.rb - v.ra} mil. ${v.rb - v.ra} ÷ ${v.d} − 1 = <strong>${v.r}%</strong>. Se o dinheiro custar menos do que ${v.r}%, o grande é melhor, embora a TIR dele, de ${(Math.round((v.rb / v.b - 1) * 1e3) / 10).toLocaleString('pt-BR')}%, seja menor do que os ${v.t}% do pequeno.`,
  principio: 'O último real investido precisa render mais do que custa. É ele que decide o tamanho.' },
{ id: '4.8-O2', oraculo: 1, liga: ['4.8', '6.3'], tipo: 'escolha', comp: 'estrategia', secao: 'falta',
  enunciado: 'Uma rede de clínicas aprova todos os projetos com VPL positivo: 14 em um ano. O dinheiro dá. No fim, 3 foram concluídos, e os outros estão atrasados, disputando os mesmos quatro gerentes. O que faltou na análise?',
  dica: 'Que recurso os 14 projetos usavam e ninguém contou?',
  ops: [
    { t: 'Uma taxa maior, que teria reprovado alguns dos projetos.', d: 'Reduziria a lista por acaso. O critério continuaria sem ver os gerentes.', c: 'Projetos bons cairiam, e os ruins para a agenda ficariam.' },
    { t: 'O tempo dos gerentes: era ele que faltava, e não o dinheiro.', forte: 1, d: 'Cada VPL supunha um prazo que só existia se o projeto estivesse sozinho.', c: 'Ordenar pelo VPL por mês de gerente mostraria quais começar. Atrasos também destroem VPL: as entradas chegam mais tarde e valem menos.' },
    { t: 'Mais gerentes, contratados logo depois das aprovações.', d: 'Pode ser parte da saída, e custa e demora. A análise deveria ter visto isso antes.', c: 'Quatro novos gerentes passariam meses aprendendo com os quatro ocupados.' },
    { t: 'Dedicação: com mais empenho, os 14 seriam concluídos.', d: 'Quatro pessoas em 14 projetos não é um problema de empenho.', c: 'Os gerentes sairiam, e faltaria ainda mais do que já falta.' }],
  comp_txt: 'A 6.3 diz que escolher um caminho é recusar outros. A 4.8 mostra o que obriga à recusa.',
  principio: 'Antes de aprovar tudo o que é bom, conte quem vai fazer.' },
{ id: '4.8-O3', oraculo: 1, liga: ['3.3', '4.8'], tipo: 'escolha', comp: 'operacoes', secao: 'falta',
  enunciado: 'Uma confeitaria tem o forno ocupado o dia todo. O bolo deixa R$ 40 de margem e usa 1 hora. A torta deixa R$ 60 e usa 2 horas. Há fila para os dois. A dona dá prioridade à torta. O que você sugere?',
  dica: 'Quanto cada um deixa por hora de forno?',
  ops: [
    { t: 'Manter a torta, pois ela deixa R$ 20 a mais por unidade.', d: 'Por unidade, sim. Mas em cada torta cabem dois bolos.', c: 'Cada dia de 10 horas deixaria R$ 100 a menos.' },
    { t: 'Fazer metade de cada, para agradar aos dois públicos.', d: 'É um meio-termo sem conta. Pode haver razão para manter alguma torta, e é outra.', c: 'A confeitaria perderia metade da diferença por gentileza.' },
    { t: 'Priorizar o bolo: R$ 40 por hora de forno, contra R$ 30.', forte: 1, d: 'O forno é o que falta. O bolo o usa melhor.', c: 'Se quem compra torta também leva outras coisas, ou se a fila do bolo acabar, a ordem muda. E vale calcular quanto valeria um segundo forno.' },
    { t: 'Aumentar o preço da torta até ela valer mais por hora.', d: 'É uma boa ideia para testar. A R$ 80 de margem, ela empataria. Enquanto isso, o forno está cheio.', c: 'Sem saber a margem por hora, ela não saberia quanto aumentar.' }],
  comp_txt: 'A 3.3 calcula a margem por produto. A 4.8 divide pelo que falta.',
  principio: 'No gargalo, a margem que importa é a margem por hora.' },
{ id: '4.8-O4', oraculo: 1, liga: ['1.3', '4.8'], tipo: 'escolha', comp: 'analise', secao: 'lentes',
  enunciado: 'Uma equipe compara três projetos com payback, payback descontado, VPL, TIR e índice de lucratividade. Os cinco escolhem o mesmo. "Cinco métodos independentes concordam", conclui o relatório. O que falta notar?',
  dica: 'De onde saíram os números de cada método?',
  ops: [
    { t: 'Que cinco métodos são poucos para uma decisão importante.', d: 'Mais métodos sobre os mesmos dados repetiriam o mesmo acordo.', c: 'O relatório teria mais páginas e a mesma fragilidade.' },
    { t: 'Que eles não são independentes: usam a mesma projeção.', forte: 1, d: 'Se as vendas estiverem exageradas, os cinco erram juntos.', c: 'Uma prova de verdade viria de outra fonte: um teste, um concorrente parecido, uma projeção feita por quem não propôs o projeto.' },
    { t: 'Que o payback deveria ter escolhido um projeto diferente.', d: 'Pode concordar com os outros sem nenhum problema.', c: 'Procurariam um erro onde não há.' },
    { t: 'Que a decisão está segura e pode seguir para a diretoria.', d: 'Está segura quanto à aritmética. Ninguém testou os dados.', c: 'A diretoria receberia cinco selos sobre um único palpite.' }],
  comp_txt: 'A 1.3 ensina a perguntar de onde vem a evidência. Aqui, as cinco vêm da mesma planilha.',
  principio: 'Concordância só vale como prova quando as fontes são diferentes.' }
]});
