CONTEUDO.unidades.push({
id: '2.1', titulo: 'Microeconomia para negócios', modulo: 2, revisado: '24/12/2026',
objetivos: ['Enxergar o que se abre mão em cada escolha.', 'Explicar como preço, demanda e oferta se influenciam.', 'Prever se uma mudança de preço aumenta ou diminui a receita.'],
abertura: {
  enunciado: 'Um cinema cobra R$ 30 e recebe 40 pessoas nas noites de terça. A sala tem 200 lugares. Cada pessoa custa R$ 2 em limpeza. A sessão gasta R$ 800, dos quais R$ 500 são aluguel, pago mesmo com a sala fechada. O que você faria?',
  ops: [
    { t: 'Baixar o ingresso para R$ 20 para todos.', r: 'Se vierem 70 pessoas, o resultado sobe de R$ 320 para R$ 460. Mas, com menos de 63, seria melhor não ter mexido no preço. Tudo depende de quanto o público reage, e é isso que a elasticidade mede.' },
    { t: 'Vender a R$ 15, às terças, para quem trabalha nas lojas vizinhas.', r: 'Se 50 vendedores comprarem, incluindo 5 que antes pagavam R$ 30, o resultado chega a R$ 830. A força da ideia é cobrar menos só de quem é mais sensível ao preço. O risco é muitos clientes atuais também terem direito ao desconto.' },
    { t: 'Fechar às terças, pois a sala está quase vazia.', r: 'Fechar evita R$ 300 de equipe e energia, mas os R$ 500 de aluguel continuam. O resultado iria de + R$ 320 para − R$ 500. Sala vazia não significa sessão inútil.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Escolha com o que você sabe hoje. Preste atenção em quais gastos realmente mudam com cada opção.</p><!--ABERTURA-->` },
{ id: 'escolha', t: 'Toda escolha tem um custo', h: `
<p>Tempo, dinheiro e atenção são limitados. Usá-los em uma coisa significa não usá-los em outra. O <strong>custo de oportunidade</strong> é o valor da melhor alternativa que você deixou de lado.</p>
<p>Se você tem uma sala própria e abre uma loja nela, não paga aluguel. Mas poderia alugá-la por R$ 2 mil. Esse valor não aparece em nenhum boleto e, mesmo assim, é um custo da sua escolha.</p>
<p>Atenção ao detalhe: é a <strong>melhor</strong> alternativa, não a soma de todas. Você não poderia ter feito todas ao mesmo tempo.</p>
<h3>Pense no próximo passo</h3>
<p>Muitas decisões não são "tudo ou nada". São "um pouco mais ou um pouco menos": atender mais um cliente, abrir mais uma hora, contratar mais uma pessoa. Nesses casos, compare o que muda.</p>
<ul>
<li><strong>Benefício marginal:</strong> o que o próximo passo acrescenta.</li>
<li><strong>Custo marginal:</strong> o que o próximo passo gasta a mais.</li></ul>
<p>Enquanto o benefício do próximo passo superar o custo, vale avançar. Os gastos que existiriam de qualquer forma ficam fora da comparação.</p>
<p class="pense"><strong>Pense:</strong> qual é o custo de oportunidade da hora que você está usando para estudar agora?</p>` },
{ id: 'mercado', t: 'Demanda, oferta e preço', h: `
<p>A <strong>demanda</strong> mostra quanto as pessoas querem e podem comprar a cada preço. Em geral, quando o preço sobe, a quantidade cai. A <strong>oferta</strong> mostra quanto os vendedores querem vender a cada preço. Em geral, quando o preço sobe, a quantidade sobe.</p>
<figure><svg viewBox="0 0 460 300" class="graf" role="img" aria-label="Gráfico com preço no eixo vertical e quantidade no horizontal. A demanda desce, a oferta sobe e as duas se cruzam no equilíbrio.">
<path class="eixo" d="M60 20V250H440"/><path class="l1" d="M90 50L400 220"/><path class="l2" d="M90 220L400 50"/><path class="guia" d="M60 135H245V250"/><circle class="pt" cx="245" cy="135" r="7"/>
<text x="66" y="16">Preço</text><text x="440" y="274" text-anchor="end">Quantidade</text><text class="t1" x="408" y="226">Demanda</text><text class="t2" x="408" y="50">Oferta</text><text x="245" y="112" text-anchor="middle">Equilíbrio</text></svg><figcaption>No cruzamento, a quantidade procurada é igual à oferecida.</figcaption></figure>
<p>Acima desse preço, sobram produtos, e os vendedores tendem a baixar. Abaixo dele, faltam, e o preço tende a subir. É um modelo simples: na vida real, preços demoram a se ajustar, e a informação é incompleta.</p>
<h3>Andar na curva ou mover a curva?</h3>
<p>Se o <strong>preço do próprio produto</strong> muda, andamos ao longo da curva de demanda. Se muda <strong>outra coisa</strong>, como a renda, a moda, a estação ou o preço de um concorrente, a curva inteira se desloca. Confundir as duas situações leva a conclusões estranhas, como "subimos o preço e vendemos mais, então preço alto atrai".</p>` },
{ id: 'elasticidade', t: 'Elasticidade: quanto as pessoas reagem', h: `
<p>Saber que a quantidade cai quando o preço sobe não basta. É preciso saber <strong>quanto</strong>. A <strong>elasticidade-preço</strong> compara as duas variações:</p>
<div class="conta"><p><strong>Elasticidade</strong> = variação % da quantidade ÷ variação % do preço</p></div>
<p>Se o preço sobe 10% e a quantidade cai 20%, a elasticidade tem tamanho 2. O sinal é negativo, mas costuma-se falar só do tamanho.</p>
<table><thead><tr><th>Tamanho</th><th>Nome</th><th>Se o preço subir, a receita</th></tr></thead><tbody>
<tr><td>Maior que 1</td><td>Demanda elástica: reage muito</td><td>Cai</td></tr><tr><td>Igual a 1</td><td>Unitária</td><td>Fica praticamente igual</td></tr><tr><td>Menor que 1</td><td>Demanda inelástica: reage pouco</td><td>Sobe</td></tr></tbody></table>
<h3>O que torna a demanda mais sensível?</h3>
<ul>
<li>Existem substitutos parecidos e fáceis de encontrar.</li>
<li>O gasto pesa no orçamento.</li>
<li>A compra pode ser adiada ou dispensada.</li>
<li>As pessoas têm tempo para mudar de hábito.</li></ul>
<p>Receita não é ganho. Mesmo quando um preço menor aumenta a receita, os custos de atender mais pessoas também aumentam.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>Voltemos ao cinema. Os R$ 800 da sessão incluem R$ 500 de aluguel e R$ 300 de equipe e energia. A resposta do público é uma suposição do exemplo.</p>
<table><thead><tr><th>Opção</th><th>Público</th><th>Receita</th><th>Limpeza</th><th>Sessão</th><th>Resultado</th></tr></thead><tbody>
<tr><td>Hoje</td><td>40</td><td>1.200</td><td>80</td><td>800</td><td>320</td></tr>
<tr><td>R$ 20 para todos</td><td>70</td><td>1.400</td><td>140</td><td>800</td><td>460</td></tr>
<tr><td>R$ 20, com pouca reação</td><td>50</td><td>1.000</td><td>100</td><td>800</td><td>100</td></tr>
<tr><td>Lojas vizinhas a R$ 15</td><td>85</td><td>1.800</td><td>170</td><td>800</td><td>830</td></tr>
<tr><td>Fechar</td><td>0</td><td>0</td><td>0</td><td>500</td><td>−500</td></tr></tbody></table>
<p>Na opção das lojas vizinhas, 35 pessoas pagam R$ 30 e 50 pagam R$ 15.</p>
<h3>O raciocínio</h3>
<ol>
<li><strong>Quanto custa mais uma pessoa?</strong> R$ 2. O lugar já está ali. Por isso, quase qualquer ingresso extra ajuda, desde que não substitua um mais caro.</li>
<li><strong>Por que o preço único é arriscado?</strong> Ele dá desconto também a quem já pagava R$ 30. O cinema precisa de 63 pessoas só para superar o resultado de hoje.</li>
<li><strong>Por que o preço para um grupo rende mais?</strong> Ela separa dois públicos com sensibilidades diferentes.</li>
<li><strong>E fechar?</strong> O aluguel existe nos dois casos, então não pode ser motivo para fechar. Só R$ 300 seriam evitados, e a sessão rende R$ 1.120 depois da limpeza.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Pessoas não são calculadoras.</strong> Hábito, justiça e confiança também influenciam compras. Um aumento visto como abuso pode afastar mais gente do que a conta prevê.</li>
<li><strong>A elasticidade muda.</strong> Vale para certo produto, público, faixa de preço e momento.</li>
<li><strong>O preço nem sempre inclui tudo.</strong> Quando uma atividade afeta quem não participa da troca, como o barulho para os vizinhos, há uma <strong>externalidade</strong>.</li>
<li><strong>Eficiente não é sinônimo de justo.</strong> O modelo descreve quem compra a cada preço, não quem deveria ter acesso.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Considerar grátis o que não gera boleto.</li>
<li>Rejeitar um pedido porque o preço está abaixo do custo médio, sem ver o custo que ele realmente acrescenta.</li>
<li>Achar que baixar o preço sempre aumenta o ganho.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: o que é custo de oportunidade? O que muda quando a curva inteira se desloca? Com demanda elástica, o que acontece com a receita se o preço sobe?</p>
<details><summary>Conferir</summary><ul>
<li>O valor da melhor alternativa deixada de lado.</li>
<li>As pessoas passam a comprar mais ou menos ao mesmo preço, por causa de outro fator.</li>
<li>Ela cai, porque a perda de quantidade pesa mais do que o ganho no preço.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Valor e preço (1.1):</strong> a demanda reúne a disposição a pagar de muitas pessoas.</li>
<li><strong>Custo afundado (1.3):</strong> o outro gasto que deve ficar fora da decisão.</li>
<li><strong>Valor do dinheiro no tempo (2.3):</strong> o custo de oportunidade do dinheiro.</li>
<li><strong>Preços (3.4) e concorrência (5.4):</strong> como usar tudo isso para decidir quanto cobrar.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>GREENLAW, Steven A.; SHAPIRO, David; MACDONALD, Daniel. <em>Principles of Economics</em>. 3. ed. Houston: OpenStax, 2022. Gratuito, em inglês. O capítulo 5 trata de elasticidade.</li></ul>` }
],
exercicios: [
{ id: '2.1-01', tipo: 'escolha', comp: 'financeiro', secao: 'escolha',
  enunciado: 'Rita abriu um ateliê em uma sala que é dela. No fim do mês, sobraram R$ 1.500. Ela diz: "Como não pago aluguel, esse é o ganho real do ateliê". Um vizinho ofereceu R$ 2 mil por mês pela sala. Qual é a melhor observação?',
  dica: 'O que Rita receberia por mês se não tivesse ateliê nenhum?',
  ops: [
    { t: 'Ela está certa, pois só deve contar o dinheiro que realmente saiu do caixa.', d: 'Para saber se há dinheiro no caixa, sim. Para saber se a escolha compensa, falta a alternativa.', c: 'Rita poderia manter por anos algo que rende menos do que não fazer nada.' },
    { t: 'O ateliê rende menos do que alugar a sala.', forte: 1, d: 'O custo de oportunidade da sala é R$ 2 mil. Comparado a ele, o ateliê fica R$ 500 atrás, sem contar o trabalho dela.', c: 'Isso não obriga Rita a fechar. Ela pode gostar do que faz ou esperar crescer. Mas agora sabe quanto paga por essa escolha.' },
    { t: 'Ela deve fechar o ateliê, pois ele dá prejuízo todos os meses.', d: 'Você viu a comparação, mas chamou de prejuízo um caixa que é positivo, e decidiu por ela.', c: 'Prazer, aprendizado e futuro também contam. O número informa a decisão, não a substitui.' },
    { t: 'O ateliê perde R$ 3.500 por mês, a soma do aluguel e do que sobrou.', d: 'A diferença entre os dois caminhos é 2.000 − 1.500, não a soma.', c: 'Uma perda exagerada levaria a uma decisão apressada com um número que não existe.' }],
  comp_txt: 'A melhor resposta compara dois caminhos completos: ateliê ou aluguel. As outras olham um só, ou misturam os dois.',
  principio: 'O que não gera boleto também pode custar.' },
{ id: '2.1-02', tipo: 'escolha', comp: 'financeiro', secao: 'escolha',
  enunciado: 'Um hotel tem quartos vazios hoje. Cada quarto custa, em média, R$ 150 por noite, somando tudo. Limpar e atender mais um hóspede custa R$ 40. Às 22 horas, alguém oferece R$ 90. O que decidir?',
  dica: 'Se o quarto ficar vazio, quais gastos deixam de existir?',
  ops: [
    { t: 'Recusar, pois R$ 90 não cobrem o custo médio de R$ 150.', d: 'A média inclui gastos que ocorrerão com o quarto cheio ou vazio.', c: 'O hotel deixaria de ganhar R$ 50 para evitar uma perda que não acontece.' },
    { t: 'Aceitar, e passar a cobrar R$ 90 de todos os hóspedes.', d: 'O raciocínio vale para um quarto que ficaria vazio, não para todos.', c: 'Se todos pagarem R$ 90, ninguém cobre os gastos gerais, e o hotel fecha.' },
    { t: 'Aceitar, se isso não levar outros hóspedes a esperar pelo desconto.', forte: 1, d: 'O hóspede acrescenta R$ 90 e custa R$ 40. O cuidado é com os que pagariam o preço normal.', c: 'Se virar hábito, clientes podem passar a chegar tarde de propósito. Regras claras protegem o preço cheio.' },
    { t: 'Recusar, pois dar desconto sempre desvaloriza a imagem do hotel.', d: 'O efeito na imagem merece atenção, mas "sempre" é forte demais para um caso isolado e discreto.', c: 'Uma regra absoluta impediria ganhos sem risco, como vender por canais que não mostram o nome do hotel.' }],
  comp_txt: 'A resposta mais forte usa o custo que muda e ainda verifica o efeito sobre os outros clientes.',
  principio: 'Para o próximo passo, compare o que ele acrescenta com o que ele gasta a mais.' },
{ id: '2.1-03', tipo: 'calculo', comp: 'mercado', secao: 'elasticidade', rotulo: 'Sua resposta, em reais (use − se a receita cair)',
  gera() { return { p: sorteia(2, 6) * 10, q: sorteia(2, 5) * 100, d: [5, 15, 20, 25][sorteia(0, 3)] }; },
  enunciado: v => `Uma loja vende ${v.q} camisetas por mês a ${reais(v.p)}. Ela sobe o preço em 10%, e a quantidade vendida cai ${v.d}%. Quanto a receita mensal mudou?`,
  resposta: v => v.p * 1.1 * v.q * (100 - v.d) / 100 - v.p * v.q, dica: 'Calcule a receita de antes e a de depois. A diferença é a resposta.',
  erros: [[v => v.p * .1 * v.q, 'Você contou o aumento do preço sobre todas as vendas antigas. Parte delas não existe mais.'], [v => v.p * .1 * v.q * (100 - v.d) / 100, 'Você contou o ganho em cada camiseta vendida, mas não a receita perdida com as que deixaram de ser vendidas.'], [v => -(v.p * 1.1 * v.q * (100 - v.d) / 100 - v.p * v.q), 'O tamanho está certo, mas o sinal está trocado. Compare qual receita é maior.'], [v => v.p * v.q * (10 - v.d) / 100, 'Você somou as porcentagens diretamente. É uma aproximação: a queda acontece sobre o preço já aumentado.']],
  resolucao: v => { const q2 = v.q * (100 - v.d) / 100, a = v.p * v.q, b = Math.round(v.p * 1.1 * q2 * 100) / 100; return `Antes: ${v.q} × ${v.p} = ${reais(a)}. Depois: ${q2} × ${reais(v.p * 1.1)} = ${reais(b)}. Diferença: <strong>${reais(Math.round((b - a) * 100) / 100)}</strong>. A elasticidade tem tamanho ${(v.d / 10).toLocaleString('pt-BR')}, ${v.d > 10 ? 'maior que 1: subir o preço reduziu a receita' : 'menor que 1: subir o preço aumentou a receita'}.`; },
  principio: 'Subir o preço ganha em cada venda e perde em vendas. A elasticidade diz qual lado pesa mais.' },
{ id: '2.1-04', tipo: 'escolha', comp: 'analise', secao: 'mercado',
  enunciado: 'Em julho, uma cafeteria subiu o preço do chocolate quente e vendeu o dobro. O dono concluiu: "Para o nosso público, quanto mais caro, melhor". O que provavelmente ocorreu?',
  dica: 'Além do preço, o que mudou em julho?',
  ops: [
    { t: 'O frio deslocou a demanda, e o preço subiu ao mesmo tempo.', forte: 1, d: 'Com o frio, mais pessoas querem chocolate quente a qualquer preço. O aumento pode até ter reduzido um pouco a procura.', c: 'Se ele continuar subindo o preço em setembro, pode ver a venda cair duas vezes: pelo calor e pelo preço.' },
    { t: 'Os clientes associaram o preço maior a uma qualidade melhor.', d: 'Isso existe em alguns produtos. Mas explicar um efeito tão grande assim exige descartar causas mais simples.', c: 'O dono poderia investir em imagem de luxo para um produto que as pessoas só queriam por causa do frio.' },
    { t: 'A lei da demanda não vale para produtos baratos como esse.', d: 'Ela fala do efeito do preço quando o resto fica igual. Em julho, o resto não ficou igual.', c: 'Abandonar a ideia impediria de prever o que acontece quando só o preço muda.' },
    { t: 'O preço antigo era tão baixo que afastava os clientes.', d: 'É possível, mas o enunciado não dá nenhum sinal disso, e há uma mudança evidente na mesma época.', c: 'Uma explicação que ignora a estação levaria a novos aumentos pelo motivo errado.' }],
  comp_txt: 'Duas coisas mudaram juntas. A mais forte separa o deslocamento da curva do movimento ao longo dela.',
  principio: 'Antes de creditar o preço, veja o que mais mudou.' },
{ id: '2.1-05', tipo: 'ordem', comp: 'mercado', secao: 'elasticidade',
  enunciado: 'Uma rede de mercados quer saber como os clientes reagem ao preço do iogurte. Coloque os passos na ordem mais sensata.',
  dica: 'É a mesma lógica de um teste justo: grupos parecidos e uma mudança de cada vez.',
  itens: [['Definir o que se quer descobrir e quanto tempo o teste vai durar.', 'Sem prazo e pergunta, é fácil parar quando o resultado agrada.'], ['Escolher dois grupos de lojas parecidas.', 'Lojas diferentes demais misturam o efeito do preço com outros.'], ['Mudar o preço em um dos grupos, sem outras promoções.', 'Uma mudança por vez permite saber a quem creditar o efeito.'], ['Comparar a variação das vendas entre os dois grupos.', 'O grupo sem mudança mostra o que aconteceria de qualquer forma.'], ['Calcular o ganho, já descontados os custos, e decidir.', 'Vender mais só interessa se o ganho também melhora.']],
  principio: 'Para medir uma reação, mude uma coisa e mantenha um grupo como estava.' },
{ id: '2.1-06', tipo: 'escolha', comp: 'mercado', secao: 'elasticidade',
  enunciado: 'Todos estes produtos sobem 15% de preço no mesmo dia. Qual deve perder a maior proporção de vendas?',
  dica: 'Para qual deles é mais fácil trocar ou desistir sem sentir muita falta?',
  ops: [
    { t: 'Um remédio de uso contínuo que não tem genérico nem substituto.', d: 'Quem depende dele compra quase a mesma quantidade, ainda que sofra com o preço.', c: 'A baixa reação não significa que o aumento seja aceitável. É justamente aí que as pessoas têm menos defesa.' },
    { t: 'O sal de cozinha, em todas as marcas ao mesmo tempo.', d: 'Pesa muito pouco no orçamento e quase não tem substituto.', c: 'O aumento mal mudaria a conta do mercado, e não há por que salgar menos a comida.' },
    { t: 'Uma marca de suco, ao lado de outras nove na prateleira.', forte: 1, d: 'Trocar custa apenas esticar o braço. Se as outras não subiram, a demanda por essa marca é muito sensível.', c: 'Repare: a demanda por "suco" é menos sensível do que a demanda por uma marca. Quanto mais estreita a definição, mais substitutos.' },
    { t: 'A energia elétrica das casas durante o primeiro mês.', d: 'No curto prazo, há pouco a fazer além de apagar algumas luzes.', c: 'Em alguns anos, a reação cresce: aparelhos mais econômicos, painéis solares, novos hábitos.' }],
  comp_txt: 'A existência de substitutos próximos pesa mais do que o tipo de produto.',
  principio: 'A sensibilidade ao preço mora nas alternativas do cliente.' },
{ id: '2.1-07', tipo: 'escolha', comp: 'analise', secao: 'mercado',
  enunciado: 'Um condomínio limita a R$ 5 o preço de todas as vagas alugadas entre moradores, que antes custavam R$ 12 por dia. Segundo o modelo simples de demanda e oferta, o que tende a acontecer?',
  dica: 'A R$ 5, quantos querem alugar uma vaga? E quantos querem ceder a sua?',
  ops: [
    { t: 'Todos ganham, pois a mesma quantidade de vagas fica mais barata.', d: 'Quem conseguir uma vaga ganha. Mas parte dos donos deixa de oferecê-la por R$ 5.', c: 'O condomínio esperaria satisfação e encontraria fila e reclamação.' },
    { t: 'Mais gente procura, menos gente oferece e faltam vagas.', forte: 1, d: 'Abaixo do equilíbrio, a quantidade procurada supera a oferecida. Alguém fica sem.', c: 'As vagas passam a ser divididas por ordem de chegada, amizade ou sorteio. O limite pode ter bons motivos, mas é preciso escolher esse critério também.' },
    { t: 'Nada muda, pois o número de vagas do prédio é sempre o mesmo.', d: 'O total de vagas é fixo, mas não o de vagas oferecidas. Isso depende da decisão de cada dono.', c: 'Ignorar essa decisão faria a regra falhar sem que se entendesse por quê.' },
    { t: 'O limite é ruim e deve ser revogado, porque preços devem ser livres.', d: 'O modelo prevê um efeito. Dizer se o limite é bom depende também de valores, como acesso e justiça.', c: 'Apresentar uma preferência como se fosse resultado da teoria encerra um debate que ainda precisa acontecer.' }],
  comp_txt: 'A mais forte descreve o efeito previsto sem confundi-lo com um julgamento sobre a regra.',
  principio: 'Um modelo ajuda a prever quem fica sem. Decidir o que é justo exige mais do que o modelo.' },
{ id: '2.1-08', tipo: 'escolha', comp: 'estrategia', secao: 'limites',
  enunciado: 'Um bar lucra bem e tem clientes satisfeitos. Os vizinhos, porém, não dormem nos fins de semana. O dono argumenta: "Se o negócio é bom para mim e para os clientes, é bom". Qual conceito mostra a falha do argumento?',
  dica: 'Alguém paga um custo que não aparece na conta do bar.',
  ops: [
    { t: 'Demanda elástica, pois os clientes podem trocar de bar a qualquer hora.', d: 'Pode ser verdade, mas trata da relação entre o bar e seus clientes, não com os vizinhos.', c: 'O dono cuidaria do preço e continuaria sem enxergar o problema.' },
    { t: 'Custo afundado, pois o dono já investiu e não quer perder o que gastou.', d: 'O enunciado não fala de gastos passados nem de insistir em algo que dá errado.', c: 'O bar dá lucro. O problema está em quem fica fora dessa conta.' },
    { t: 'Custo de oportunidade, pois o espaço poderia ter outro uso mais rentável.', d: 'É uma pergunta interessante para o dono, mas ainda olha apenas para ele.', c: 'Mesmo que o bar fosse o melhor uso do ponto, os vizinhos continuariam sem dormir.' },
    { t: 'Externalidade, pois parte do custo recai sobre quem não participa.', forte: 1, d: 'Os vizinhos pagam com o sono e não aparecem no preço da bebida.', c: 'Isolar o som, mudar o horário ou compensar os vizinhos são formas de trazer esse custo para dentro da decisão.' }],
  comp_txt: 'Os outros conceitos analisam as escolhas do bar e dos clientes. Só este inclui quem está fora da troca.',
  principio: 'Uma troca pode ser boa para os dois lados e ruim para um terceiro.' },
{ id: '2.1-09', tipo: 'escolha', comp: 'estrategia', secao: 'mercado',
  enunciado: 'A primeira loja de açaí de uma cidade teve lucro muito alto no primeiro ano. O dono planeja os próximos cinco com esse mesmo lucro. O que ele deveria perguntar?',
  dica: 'Quem mais está vendo esse lucro?',
  ops: [
    { t: 'O que impede outras pessoas de abrir lojas iguais?', forte: 1, d: 'Lucro alto e entrada fácil atraem concorrentes. Com mais oferta, preço e ganho tendem a cair.', c: 'Se a resposta for "nada", ele precisa criar algo difícil de copiar ou usar cinco anos com ganhos menores no plano.' },
    { t: 'Quanto preciso produzir para atender à demanda dos próximos cinco anos?', d: 'É uma boa pergunta depois. Ela supõe que os clientes continuarão sendo todos dele.', c: 'Ele poderia comprar máquinas para um movimento que será dividido com outras lojas.' },
    { t: 'Devo dobrar o preço agora, enquanto ainda não tenho concorrentes?', d: 'Aproveita o momento, mas aumenta o convite para que outros entrem.', c: 'Um preço muito alto também deixa clientes prontos para trocar assim que puderem.' },
    { t: 'Será que o açaí vai sair de moda antes de cinco anos?', d: 'É um risco real. Mas, mesmo que a moda dure, o lucro pode desaparecer.', c: 'Ele vigiaria os clientes e não notaria a placa de "em breve" do outro lado da rua.' }],
  comp_txt: 'As outras olham para a demanda. A mais forte lembra que o lucro também muda a oferta.',
  principio: 'Lucro alto é um convite. Pergunte o que mantém a porta fechada.' },
{ id: '2.1-10', tipo: 'escrita', comp: 'comunicacao', secao: 'escolha',
  enunciado: 'Escolha algo que você costuma chamar de "grátis". Explique qual é o custo de oportunidade e diga se, contando com ele, a escolha ainda vale a pena.',
  referencia: 'Exemplo: chamo de grátis o jogo que baixei no celular. Não paguei nada, mas gasto cerca de uma hora por dia nele. A melhor alternativa para essa hora seria caminhar, que me faz bem e que vivo adiando. O jogo também me mostra anúncios, então alguém paga pela minha atenção. Continua valendo a pena em dias cansativos, quando eu não caminharia de qualquer jeito. Nos outros, o custo é maior do que eu percebia.',
  criterios: ['Apontou uma alternativa concreta, e não várias somadas.', 'Escolheu a melhor alternativa, não uma qualquer.', 'Explicou o que se perde ao não segui-la.', 'Chegou a uma conclusão, mesmo que dependa da situação.', 'Reconheceu o que é difícil de medir.'],
  principio: 'Dizer "é grátis" muitas vezes só significa "ainda não pensei no custo".' },
{ id: '2.1-O1', oraculo: 1, tipo: 'escolha', comp: 'financeiro', secao: 'escolha',
  enunciado: 'Lia largou um emprego de R$ 3.500 para vender doces. Depois de todos os gastos, sobram R$ 3.000 por mês. Ela trabalha as mesmas horas e gosta mais do que faz. Um amigo diz que ela perde dinheiro. Outro diz que ela lucra. Quem tem razão?',
  dica: 'Os dois podem estar usando a palavra "lucro" com sentidos diferentes.',
  ops: [
    { t: 'O segundo, pois sobra dinheiro todo mês depois de pagar os gastos.', d: 'Descreve bem o caixa, mas ignora o salário de que ela abriu mão.', c: 'Lia poderia nunca perceber que paga R$ 500 por mês pela escolha.' },
    { t: 'O primeiro, pois ela ganharia mais se voltasse ao emprego.', d: 'A comparação financeira está certa. Mas a conclusão ignora que gostar do trabalho também tem valor.', c: 'Ela poderia voltar a um emprego pior para ganhar um valor que talvez aceite pagar.' },
    { t: 'Os dois: há sobra no caixa e R$ 500 a menos do que na alternativa.', forte: 1, d: 'São medidas diferentes. A segunda inclui o custo de oportunidade. As duas são verdadeiras ao mesmo tempo.', c: 'A pergunta útil passa a ser: gostar mais do trabalho, e o que ele pode virar, vale R$ 500 por mês para ela?' },
    { t: 'Nenhum, pois só dará para saber depois de alguns anos de negócio.', d: 'O futuro importa, mas a situação de hoje já pode ser medida.', c: 'Adiar a conta tiraria de Lia a chance de escolher com clareza agora.' }],
  comp_txt: 'A mais forte mostra que a discussão é sobre o que cada um está medindo.',
  principio: 'Quando duas pessoas razoáveis discordam sobre um número, veja se estão medindo a mesma coisa.' },
{ id: '2.1-O2', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'escolha',
  gera() { const c = sorteia(8, 14), m = c + sorteia(6, 10); return { c, m, p: sorteia(c + 2, m - 1), n: sorteia(3, 8) * 50 }; },
  enunciado: v => `Uma gráfica tem máquinas paradas. Em média, cada agenda custa ${reais(v.m)}, somando todos os gastos da empresa. Papel, tinta e mão de obra extra custam ${reais(v.c)} por agenda. Um cliente novo oferece ${reais(v.p)} por unidade, em um pedido único de ${v.n} agendas. Quanto o pedido muda o resultado da gráfica?`,
  resposta: v => v.n * (v.p - v.c), dica: 'Quais gastos só existirão se o pedido for aceito?',
  erros: [[v => v.n * (v.p - v.m), 'Você usou o custo médio. Ele inclui gastos que a gráfica já teria sem o pedido.'], [v => v.n * v.p, 'Essa é a receita do pedido. Falta descontar o que ele acrescenta de custo.'], [v => v.p - v.c, 'Esse é o ganho por agenda. Falta multiplicar pela quantidade.']],
  resolucao: v => `Cada agenda acrescenta ${v.p} − ${v.c} = ${reais(v.p - v.c)}. No pedido inteiro: ${v.n} × ${v.p - v.c} = <strong>${reais(v.n * (v.p - v.c))}</strong>. Pelo custo médio, pareceria uma perda de ${reais(v.n * (v.m - v.p))}. O raciocínio só vale enquanto houver máquina parada e os outros clientes não passarem a exigir o mesmo preço.`,
  principio: 'O custo médio explica o passado. Para decidir o próximo pedido, use o custo que ele acrescenta.' },
{ id: '2.1-O3', oraculo: 1, liga: ['1.1', '2.1'], tipo: 'escolha', comp: 'mercado', secao: 'mercado',
  enunciado: 'Cinco pessoas querem uma aula de violão. Cada uma pagaria, no máximo: R$ 50, R$ 40, R$ 30, R$ 20 e R$ 10. Cada aula custa R$ 15 ao professor. Com um preço único, qual rende mais a ele, e o que isso revela?',
  dica: 'Para cada preço, conte quantos comprariam e multiplique pelo ganho em cada aula.',
  ops: [
    { t: 'R$ 50, porque é o preço com o maior ganho em cada aula vendida.', d: 'O ganho por aula é de R$ 35, mas só uma pessoa compra.', c: 'O total fica em R$ 35. O maior ganho por unidade pode não ser o maior ganho total.' },
    { t: 'R$ 40, e duas pessoas ficam sem aula mesmo podendo pagar o custo.', forte: 1, d: 'R$ 40: 2 × 25 = R$ 50. R$ 30: 3 × 15 = R$ 45. R$ 20: 4 × 5 = R$ 20. As pessoas de R$ 30 e R$ 20 cobririam os R$ 15.', c: 'Com preço único, parte do valor possível não é criada. Aulas em grupo ou descontos em certos horários poderiam alcançá-las.' },
    { t: 'R$ 30, porque é o valor médio que as cinco pessoas pagariam.', d: 'A média é R$ 30, mas ela não considera o custo nem quantas pessoas compram.', c: 'O professor ganharia R$ 45, perto do melhor, mas por sorte, não por método.' },
    { t: 'R$ 20, porque é o menor preço que ainda cobre o custo da aula.', d: 'Atende mais gente, o que pode ser um objetivo legítimo, mas rende só R$ 20.', c: 'Quatro aulas para ganhar menos do que com duas. Se a meta for o acesso, vale dizer isso claramente.' }],
  comp_txt: 'A disposição a pagar, da unidade 1.1, forma a curva de demanda. O preço único escolhe onde cortá-la, e quem fica de fora.',
  principio: 'O preço que mais rende e o que mais cria valor podem ser diferentes.' },
{ id: '2.1-O4', oraculo: 1, liga: ['1.2', '2.1'], tipo: 'escolha', comp: 'estrategia', secao: 'elasticidade',
  enunciado: 'Um aplicativo liga professores particulares a alunos. Hoje cobra R$ 10 por mês dos dois. Uma pesquisa mostra: com qualquer cobrança, 60% dos alunos desistem. Os professores quase não reagem, pois um aluno novo rende muito mais. O que faz mais sentido testar?',
  dica: 'De quem depende a razão para o outro lado pagar?',
  ops: [
    { t: 'Cobrar mais dos alunos, que são a maioria e recebem o benefício da aula.', d: 'São muitos, mas muito sensíveis. A maior parte iria embora.', c: 'Sem alunos, os professores também sairiam. O aplicativo perderia os dois lados.' },
    { t: 'Dividir a cobrança em partes iguais, pois os dois lados usam o serviço.', d: 'Parece justo, mas é o que já ocorre, e trata igualmente reações muito diferentes.', c: 'Continuaria afastando seis em cada dez alunos para arrecadar pouco.' },
    { t: 'Deixar tudo gratuito até o aplicativo ficar conhecido na cidade.', d: 'Ajuda a crescer, mas adia a pergunta sobre como o modelo se sustenta.', c: 'Os professores aceitariam pagar já hoje. Não há por que abrir mão dessa receita.' },
    { t: 'Deixar grátis para alunos e cobrar mais dos professores.', forte: 1, d: 'Cobra de quem reage pouco e atrai quem reage muito. E são os alunos que dão aos professores motivo para pagar.', c: 'É um teste, não uma certeza: professores iniciantes podem reagir de outro jeito. Vale começar com um grupo.' }],
  comp_txt: 'O modelo de dois lados, da unidade 1.2, encontra a elasticidade: a cobrança pesa onde afasta menos.',
  principio: 'Em um modelo de dois lados, cobre menos de quem atrai o outro.' }
]});
