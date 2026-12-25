CONTEUDO.unidades.push({
id: '2.2', titulo: 'Juros, inflação e câmbio', modulo: 2, revisado: '24/12/2026',
objetivos: ['Separar valores nominais de valores reais.', 'Explicar como juros e inflação se influenciam.', 'Identificar quem ganha e quem perde quando o câmbio muda.'],
abertura: {
  enunciado: 'Uma loja importa fones por 20 dólares e os vende a R$ 160. Outros gastos somam R$ 30 por fone. O dólar subiu de R$ 5,00 para R$ 5,50, e o ganho por fone caiu de R$ 30 para R$ 20. A loja vende 500 fones a cada seis meses. O que você faria?',
  ops: [
    { t: 'Aumentar o preço em R$ 10 para manter o ganho.', r: 'Mantém os R$ 30 por fone se todos continuarem comprando. Como você viu na unidade 2.1, isso depende da elasticidade. Se os concorrentes também importam, sofrem a mesma pressão, e o repasse fica mais fácil.' },
    { t: 'Manter o preço e aceitar o ganho menor por enquanto.', r: 'Protege as vendas, mas aposta que o dólar vai voltar ou que o ganho de R$ 20 basta. É razoável por um tempo, se houver um limite definido para rever a decisão.' },
    { t: 'Comprar agora, a prazo, os fones de todo o semestre.', r: 'Parece prudente, mas tem custo. Com juros de 2% ao mês, os R$ 55 mil virariam quase R$ 62 mil em seis meses. Só compensaria se o dólar passasse de R$ 6,19 até lá. É uma aposta, não uma proteção gratuita.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Ninguém sabe para onde vai o dólar. Decida mesmo assim: é a situação de toda empresa que importa.</p><!--ABERTURA-->` },
{ id: 'inflacao', t: 'Inflação: o que o dinheiro compra', h: `
<p><strong>Inflação</strong> é o aumento geral e contínuo dos preços. Com ela, a mesma quantia compra menos.</p>
<p>No Brasil, o índice oficial é o <strong>IPCA</strong>, calculado pelo IBGE. Ele acompanha uma cesta de produtos e serviços consumida por famílias urbanas com renda de 1 a 40 salários mínimos. Cada item tem um peso, conforme sua importância no orçamento.</p>
<p>Como é uma média, quase ninguém tem exatamente a inflação do índice. Quem gasta metade da renda com aluguel sente mais o aumento do aluguel.</p>
<h3>Nominal e real</h3>
<ul>
<li><strong>Nominal:</strong> o número que está escrito. Seu salário subiu 5%.</li>
<li><strong>Real:</strong> o que esse número compra. Se os preços subiram 8%, seu salário compra menos.</li></ul>
<div class="conta"><p><strong>Variação real</strong> = (1 + variação nominal) ÷ (1 + inflação) − 1</p><p>1,05 ÷ 1,08 − 1 = <strong>−2,8%</strong></p></div>
<p>Para taxas pequenas, subtrair (5% − 8% = −3%) dá uma boa aproximação.</p>
<p class="pense"><strong>Cuidado com as palavras:</strong> inflação menor não significa preços menores. Se ela cai de 8% para 4%, os preços continuam subindo, só que mais devagar. Queda geral de preços chama-se <strong>deflação</strong>.</p>` },
{ id: 'juros', t: 'Juros: o preço do dinheiro no tempo', h: `
<p><strong>Juro</strong> é o que se paga para usar agora um dinheiro que é de outra pessoa. Quem empresta abre mão de usá-lo, corre o risco de não receber e sofre a inflação. A taxa paga por tudo isso.</p>
<p>A <strong>Selic</strong> é a taxa básica da economia brasileira. O Comitê de Política Monetária (Copom), do Banco Central, define sua meta. Ela serve de referência para as demais, mas a taxa que chega a você também inclui o risco de calote, impostos e o ganho do banco.</p>
<h3>Por que o Banco Central mexe nos juros?</h3>
<p>O Brasil tem uma meta de inflação, definida pelo Conselho Monetário Nacional. Quando a inflação ameaça passar da meta, o Banco Central tende a subir os juros. Crédito mais caro reduz compras e investimentos, e fica mais difícil aumentar preços. O efeito demora meses e tem um custo: a economia e o emprego podem crescer menos.</p>
<p>O remédio age sobre a procura. Se os preços subiram porque uma seca destruiu a colheita, juros altos não fazem chover. Por isso há debate sobre quanto e quando usá-lo.</p>
<h3>Juro real</h3>
<p>Uma aplicação rende 10% e a inflação é de 7%. O ganho real é de cerca de 2,8%. Se a inflação for de 12%, quem aplicou recebe mais reais e compra menos com eles.</p>` },
{ id: 'cambio', t: 'Câmbio: o preço de outra moeda', h: `
<p>A <strong>taxa de câmbio</strong> diz quantos reais custa um dólar. Se ela vai de R$ 5,00 para R$ 5,50, o dólar ficou mais caro e o real <strong>se desvalorizou</strong>.</p>
<table><thead><tr><th>Quem</th><th>Com o dólar mais caro</th></tr></thead><tbody>
<tr><td>Exportador com gastos em reais</td><td>Recebe mais reais pelos mesmos dólares</td></tr>
<tr><td>Importador</td><td>Paga mais reais pelos mesmos produtos</td></tr>
<tr><td>Empresa que só vende no Brasil, com peças importadas</td><td>Tem custo maior, mesmo sem importar diretamente</td></tr>
<tr><td>Quem tem dívida em dólar e recebe em reais</td><td>Vê a dívida crescer sem ter pedido mais nada</td></tr>
<tr><td>Hotel que recebe estrangeiros</td><td>Fica mais barato para o visitante</td></tr></tbody></table>
<p>O câmbio também afeta quem nunca viu um dólar. Trigo, combustível e eletrônicos têm preços ligados ao mercado internacional. Por isso, uma desvalorização pode alimentar a inflação.</p>
<h3>Dá para prever?</h3>
<p>No curto prazo, muito pouco. O câmbio reage a juros, exportações, política, crises e expectativas, tudo ao mesmo tempo. Para a maioria das empresas, a boa pergunta não é "para onde vai o dólar?", e sim <strong>"o que acontece conosco se ele subir, e se cair?"</strong>.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>A loja pensa em comprar já os 500 fones do semestre, a R$ 110 cada. São R$ 55 mil, com juros de 2% ao mês. Vamos simplificar: ela paga tudo ao final de seis meses.</p>
<div class="conta"><p>55.000 × 1,02<sup>6</sup> = 55.000 × 1,126 = <strong>R$ 61.939</strong></p><p>Por fone: 61.939 ÷ 500 = <strong>R$ 123,88</strong></p></div>
<p>A alternativa é comprar daqui a seis meses. O custo dependerá do dólar:</p>
<table><thead><tr><th>Dólar em seis meses</th><th>Custo se esperar</th><th>Custo se comprar já</th><th>Melhor</th></tr></thead><tbody>
<tr><td>R$ 5,00</td><td>100,00</td><td>123,88</td><td>Esperar</td></tr><tr><td>R$ 5,50</td><td>110,00</td><td>123,88</td><td>Esperar</td></tr><tr><td>R$ 6,00</td><td>120,00</td><td>123,88</td><td>Esperar</td></tr><tr><td>R$ 6,50</td><td>130,00</td><td>123,88</td><td>Comprar já</td></tr></tbody></table>
<h3>O raciocínio</h3>
<ol>
<li><strong>Qual é o ponto de virada?</strong> R$ 6,19. Abaixo disso, os juros custam mais do que a alta evitada.</li>
<li><strong>Então nunca vale comprar antes?</strong> Vale se um dólar muito alto quebrasse a loja. Pagar para evitar um desastre pode ser sensato, mesmo que, na média, custe dinheiro. É o que fazemos com um seguro.</li>
<li><strong>Há saídas intermediárias?</strong> Sim: comprar uma parte, buscar um fornecedor nacional ou negociar o preço em reais.</li>
<li><strong>O que faltou na conta?</strong> Espaço para guardar os fones e o risco de o modelo sair de linha.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Taxas mudam.</strong> Esta unidade não informa os valores atuais. Consulte o Banco Central e o IBGE antes de usar um número em uma decisão.</li>
<li><strong>Economistas discordam.</strong> Há consenso sobre muitos mecanismos, mas não sobre a dose certa dos juros em cada momento.</li>
<li><strong>Relações não são automáticas.</strong> "Juros sobem, dólar cai" é uma relação possível, não uma regra.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Comemorar um aumento nominal sem olhar a inflação.</li>
<li>Confundir inflação menor com preços menores.</li>
<li>Comparar uma taxa ao mês com outra ao ano.</li>
<li>Montar um plano que só funciona se a previsão do dólar estiver certa.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: o que é uma variação real? Por que subir os juros tende a conter a inflação? Quem se beneficia de um dólar mais caro?</p>
<details><summary>Conferir</summary><ul>
<li>A variação do que o dinheiro compra, descontada a inflação.</li>
<li>O crédito encarece, as compras diminuem e fica mais difícil aumentar preços.</li>
<li>Principalmente quem recebe em dólar e gasta em reais.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Elasticidade (2.1):</strong> quanto do aumento de custo dá para repassar.</li>
<li><strong>Valor do dinheiro no tempo (2.3):</strong> como comparar valores em datas diferentes.</li>
<li><strong>Endividamento (4.2):</strong> o risco de dever em uma moeda e receber em outra.</li>
<li><strong>Análise do ambiente (6.1):</strong> a economia como parte do cenário de qualquer estratégia.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>IBGE. <em>Inflação</em>. Página da série IBGE Explica: ibge.gov.br/explica/inflacao.php. Tem calculadora do IPCA.</li>
<li>BANCO CENTRAL DO BRASIL. Páginas sobre taxa Selic e metas para a inflação: bcb.gov.br.</li>
<li>ROSSI, Barbara. Exchange Rate Predictability. <em>Journal of Economic Literature</em>, v. 51, n. 4, p. 1063-1119, 2013. Revisa os estudos sobre a dificuldade de prever o câmbio. Texto avançado.</li>
<li>GREENLAW, Steven A.; SHAPIRO, David; MACDONALD, Daniel. <em>Principles of Economics</em>. 3. ed. Houston: OpenStax, 2022. Gratuito, em inglês.</li></ul>` }
],
exercicios: [
{ id: '2.2-01', tipo: 'escolha', comp: 'financeiro', secao: 'inflacao',
  enunciado: 'O faturamento de um mercado cresceu 10% no ano. Os preços que ele cobra subiram, em média, 12%. O gerente comemora o crescimento. Qual é a leitura mais correta?',
  dica: 'Se cada produto ficou 12% mais caro, quanto o faturamento cresceria com as mesmas vendas?',
  ops: [
    { t: 'O mercado cresceu 10%, mas menos do que poderia ter crescido.', d: 'O valor em reais cresceu 10%. A quantidade de coisas vendidas, não.', c: 'O gerente manteria uma estratégia que está perdendo clientes ou itens por compra.' },
    { t: 'O mercado vendeu cerca de 2% menos em quantidade.', forte: 1, d: '1,10 ÷ 1,12 = 0,982. O aumento veio dos preços, e o volume encolheu quase 2%.', c: 'Agora há uma pergunta útil: vieram menos clientes ou cada um levou menos?' },
    { t: 'O mercado teve prejuízo de 2%, pois os preços subiram mais que a receita.', d: 'A comparação é boa, mas fala de vendas. Lucro ou prejuízo depende dos custos, que não foram informados.', c: 'O gerente cortaria gastos para resolver um prejuízo que talvez nem exista.' },
    { t: 'Não dá para concluir nada sem saber a inflação oficial do período.', d: 'Para saber o volume vendido, os preços do próprio mercado são até melhores do que o índice geral.', c: 'Usar o IPCA aqui poderia esconder a queda, se ele tiver subido menos do que os preços da loja.' }],
  comp_txt: 'A resposta mais forte separa o efeito do preço do efeito da quantidade, usando o índice certo para a pergunta.',
  principio: 'Em tempos de inflação, um número maior pode esconder um negócio menor.' },
{ id: '2.2-02', tipo: 'escolha', comp: 'analise', secao: 'inflacao',
  enunciado: 'A notícia diz: "Inflação cai de 8% para 4% ao ano". Dona Célia reclama: "Mentira, no mercado tudo continua subindo". O que explica melhor a situação?',
  dica: 'Se um carro reduz de 80 para 40 km/h, ele parou ou andou para trás?',
  ops: [
    { t: 'Dona Célia está errada, pois, com a inflação em queda, os preços diminuem.', d: 'É a confusão mais comum. A inflação é a velocidade da subida, não o nível dos preços.', c: 'Quem pensa assim espera por preços que não vão voltar e adia compras sem motivo.' },
    { t: 'A notícia está errada, pois o índice não mede os preços do mercado.', d: 'Alimentos fazem parte da cesta. O índice pode diferir do que ela compra, mas não os ignora.', c: 'Desconfiar do índice inteiro por uma compra tiraria de Dona Célia uma informação útil.' },
    { t: 'As duas estão certas: os preços sobem, mas mais devagar do que antes.', forte: 1, d: 'Com 4% ao ano, tudo continua ficando mais caro, em ritmo menor. E a cesta dela pode subir mais do que a média.', c: 'Entender isso muda a pergunta: a renda dela está subindo mais ou menos do que os preços?' },
    { t: 'As duas estão certas: os preços caíram, mas ela ainda não percebeu.', d: 'Preços em queda seriam uma inflação negativa. Aqui, ela é de + 4%.', c: 'Dona Célia seria convencida a duvidar do que vê, e com razão não acreditaria.' }],
  comp_txt: 'Só uma alternativa respeita o que a palavra "inflação" mede e também a experiência de quem compra.',
  principio: 'Inflação menor é subida mais lenta, não descida.' },
{ id: '2.2-03', tipo: 'calculo', comp: 'financeiro', secao: 'inflacao',
  gera() { const i = sorteia(8, 14); return { x: sorteia(2, 9) * 1000, i, f: i - sorteia(2, 5) }; },
  enunciado: v => `Você guardou ${reais(v.x)}, exatamente o preço de um computador. Em um ano, o dinheiro rendeu ${v.i}% e o preço do computador subiu ${v.f}%. Depois de comprá-lo, quanto sobra?`,
  resposta: v => v.x * (v.i - v.f) / 100, dica: 'Calcule quanto você tem e quanto custa o computador depois de um ano.',
  erros: [[v => v.x * v.i / 100, 'Esse é todo o rendimento. Parte dele foi embora com o aumento do preço.'], [v => v.x * (v.i + v.f) / 100, 'Você somou as taxas. O aumento do preço reduz o que sobra.'], [v => v.x * (100 + v.i) / 100, 'Esse é o total que você tem depois de um ano. Falta pagar o computador.'], [v => v.x * v.f / 100, 'Esse é o aumento do preço. A pergunta é quanto sobra depois da compra.']],
  resolucao: v => `Você passa a ter ${reais(v.x * (100 + v.i) / 100)}. O computador passa a custar ${reais(v.x * (100 + v.f) / 100)}. Sobram <strong>${reais(v.x * (v.i - v.f) / 100)}</strong>. O ganho nominal foi de ${v.i}%, mas o ganho real foi de cerca de ${((1 + v.i / 100) / (1 + v.f / 100) * 100 - 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}%.`,
  principio: 'O ganho real é o que sobra depois de recuperar o poder de compra.' },
{ id: '2.2-04', tipo: 'escolha', comp: 'mercado', secao: 'cambio',
  enunciado: 'O dólar passa de R$ 5,00 para R$ 6,00 e fica assim por um ano. Se o resto não mudar, qual destas empresas tende a se beneficiar mais?',
  dica: 'Para cada uma, pergunte: em que moeda ela recebe? E em que moeda gasta?',
  ops: [
    { t: 'Uma fábrica de celulares que importa peças e vende no Brasil.', d: 'Recebe em reais e gasta em dólar: a pior combinação para esse cenário.', c: 'Ela terá de escolher entre ganhar menos ou subir preços e vender menos.' },
    { t: 'Uma companhia aérea nacional com aviões alugados em dólar.', d: 'Parte importante dos gastos sobe, enquanto a maioria dos passageiros paga em reais.', c: 'Mesmo com aviões cheios, o resultado pode piorar por um motivo que ela não controla.' },
    { t: 'Uma loja de vinhos que compra de um distribuidor brasileiro.', d: 'Ela paga em reais, mas os vinhos importados ficam mais caros para o distribuidor, que repassa.', c: 'Os vinhos nacionais podem ganhar espaço, mas o efeito imediato é de aumento de custo.' },
    { t: 'Uma fazenda que exporta manga em dólar e gasta em reais.', forte: 1, d: 'Cada caixa rende mais reais, com o mesmo gasto.', c: 'O benefício tem limite: adubos importados podem subir depois, e compradores podem pedir desconto.' }],
  comp_txt: 'A mais forte recebe em moeda estrangeira e gasta em reais. As demais têm custos, diretos ou não, ligados ao dólar.',
  principio: 'Para saber o efeito do câmbio, compare a moeda do que entra com a do que sai.' },
{ id: '2.2-05', tipo: 'escolha', comp: 'analise', secao: 'inflacao',
  enunciado: 'A inflação oficial foi de 5%. Uma família viu seus gastos subirem 9%, comprando as mesmas coisas. Qual é a explicação mais provável?',
  dica: 'O índice usa uma cesta. É a cesta dessa família?',
  ops: [
    { t: 'O índice foi calculado de forma errada ou alterado.', d: 'Uma diferença entre a média e um caso não mostra erro. É esperada.', c: 'A suspeita encerraria a investigação antes de olhar para onde vai o dinheiro da família.' },
    { t: 'A família gasta mais em itens que subiram acima da média.', forte: 1, d: 'Se aluguel e escola subiram 12% e pesam muito para ela, seus gastos sobem mais do que o índice.', c: 'Saber quais itens pesam ajuda a decidir onde agir. O índice serve para comparar, não para descrever cada casa.' },
    { t: 'A família deve ter passado a consumir mais, sem perceber.', d: 'O enunciado diz que ela comprou as mesmas coisas.', c: 'Procurar um excesso que não existe geraria culpa e nenhuma solução.' },
    { t: 'O índice mede só produtos, e a família paga muitos serviços.', d: 'A cesta do IPCA inclui serviços, como transporte, educação e saúde.', c: 'A ideia de peso continua válida, mas o motivo apontado está errado.' }],
  comp_txt: 'Médias combinam situações muito diferentes. A mais forte explica a diferença pelos pesos.',
  principio: 'A inflação oficial é de todos em média, e de ninguém em particular.' },
{ id: '2.2-06', tipo: 'ordem', comp: 'estrategia', secao: 'juros',
  enunciado: 'Coloque em ordem como uma alta da taxa básica de juros tende a chegar aos preços.',
  dica: 'Comece na decisão do Banco Central e siga o dinheiro até a prateleira.',
  itens: [['O Banco Central aumenta a taxa básica.', 'É o ponto de partida, tomado quando a inflação ameaça a meta.'], ['Empréstimos e financiamentos ficam mais caros.', 'A taxa básica serve de referência para as outras.'], ['Famílias e empresas adiam compras e investimentos.', 'Pagar mais juros torna muitos planos menos atraentes.'], ['As lojas vendem menos e têm dificuldade para subir preços.', 'Com menos procura, um aumento afasta mais clientes.'], ['A inflação tende a perder força.', 'O efeito leva meses e pode vir com menos crescimento e emprego.']],
  principio: 'Os juros não mexem nos preços diretamente. Mexem na procura, e isso leva tempo.' },
{ id: '2.2-07', tipo: 'escolha', comp: 'financeiro', secao: 'limites',
  enunciado: 'Dois empréstimos de um ano, com pagamento único no final: o banco A cobra 2% ao mês. O banco B cobra 25% ao ano. Não há outras taxas. Qual é mais barato?',
  dica: 'No segundo mês, os juros de A incidem sobre o quê?',
  ops: [
    { t: 'O banco A, pois 2% × 12 meses resulta em 24% no ano.', d: 'A conta esquece que, a cada mês, os juros incidem também sobre os juros anteriores.', c: 'Você escolheria o mais caro achando que economiza 1 ponto percentual.' },
    { t: 'O banco B, pois 2% ao mês equivalem a quase 27% ao ano.', forte: 1, d: '1,02 elevado a 12 é 1,268. São 26,8% ao ano, contra 25%.', c: 'Em R$ 10 mil, a diferença é de cerca de R$ 180. Em prazos ou taxas maiores, cresce depressa.' },
    { t: 'O banco A, pois uma taxa de 2% é sempre menor que uma de 25%.', d: 'Os números estão em unidades diferentes, como comparar 2 metros com 25 centímetros.', c: 'O número menor convence quem não confere o período.' },
    { t: 'São praticamente iguais, então tanto faz qual deles escolher.', d: 'Estão próximos, mas não iguais, e a comparação pode ser feita em uma linha.', c: 'Tratar como empate cria um hábito que sai caro quando a diferença é maior.' }],
  comp_txt: 'Só é possível comparar taxas no mesmo período. E converter exige juros sobre juros, tema da próxima unidade.',
  principio: 'Antes de comparar taxas, coloque-as no mesmo período.' },
{ id: '2.2-08', tipo: 'escolha', comp: 'estrategia', secao: 'cambio',
  enunciado: 'Uma escola recebe mensalidades em reais e tem uma dívida em dólar, escolhida porque os juros eram menores. Ela pergunta a você: "O dólar vai subir ou cair?". Qual é a resposta mais útil?',
  dica: 'E se você responder, com toda a honestidade, que não sabe?',
  ops: [
    { t: 'Que deve cair, pois subiu muito nos últimos meses e tende a voltar.', d: 'Uma alta recente não obriga uma queda. O dólar não tem memória do que "deveria" custar.', c: 'A escola ficaria exposta confiando em um palpite que parecia análise.' },
    { t: 'Que deve subir, então é melhor comprar dólares com toda a reserva.', d: 'É a mesma aposta, virada para o outro lado.', c: 'Se o dólar cair, a escola perde a reserva. Se faltar dinheiro para salários, o acerto também não ajuda.' },
    { t: 'Que é difícil prever, e que dá para calcular quanto ela aguenta.', forte: 1, d: 'O problema não é a previsão, é dever em uma moeda e receber em outra. A conta mostra a partir de que dólar a escola fica em perigo.', c: 'Com esse limite, ela pode trocar parte da dívida para reais ou contratar proteção. Os juros menores tinham um preço: o risco.' },
    { t: 'Que consulte vários especialistas e siga a previsão da maioria deles.', d: 'Ouvir mais gente ajuda a ver cenários, mas a maioria também pode errar.', c: 'O consenso traria conforto, e a exposição continuaria do mesmo tamanho.' }],
  comp_txt: 'As outras tentam adivinhar. A mais forte torna a escola menos dependente de adivinhação.',
  principio: 'Se um plano depende de acertar o futuro, mude o plano.' },
{ id: '2.2-09', tipo: 'escolha', comp: 'pessoas', secao: 'inflacao',
  enunciado: 'Com inflação de 6%, uma empresa pode anunciar duas coisas: reajuste de 4% para todos, ou reajuste zero com um bônus único de 4% do salário anual. O custo é igual neste ano. O que os funcionários deveriam observar?',
  dica: 'Olhe para o salário do ano seguinte nas duas opções.',
  ops: [
    { t: 'O bônus é melhor, pois o dinheiro chega todo de uma vez.', d: 'Receber antes tem valor. Mas o bônus acaba, e o reajuste permanece.', c: 'No ano seguinte, quem recebeu só o bônus parte de um salário cerca de 4% menor.' },
    { t: 'As opções são iguais, pois custam o mesmo para a empresa.', d: 'Neste ano, sim. A diferença aparece depois.', c: 'Olhar só para o primeiro ano esconde o efeito sobre todos os reajustes futuros.' },
    { t: 'As duas são boas, pois em ambas todos passam a ganhar mais.', d: 'Em reais, sim. Mas 4% com inflação de 6% é perda de poder de compra.', c: 'A comemoração duraria até a primeira ida ao mercado.' },
    { t: 'As duas perdem da inflação, e só o reajuste continua no ano seguinte.', forte: 1, d: 'Nominalmente há ganho, realmente há perda de quase 2%. E o reajuste vira base para os próximos.', c: 'A empresa também deveria dizer isso com clareza. Apresentar uma perda real como presente custa confiança.' }],
  comp_txt: 'A mais forte une as duas ideias: valor real e efeito ao longo do tempo.',
  principio: 'Pergunte sempre: quanto isso compra, e por quanto tempo dura?' },
{ id: '2.2-10', tipo: 'escrita', comp: 'comunicacao', secao: 'inflacao',
  enunciado: 'Explique a alguém que nunca estudou economia por que um salário pode subir e, ainda assim, a pessoa ficar mais pobre. Use um exemplo com números e evite termos técnicos sem explicação.',
  referencia: 'Exemplo: imagine que você ganhe R$ 100 por semana e gaste tudo em 10 almoços de R$ 10. No ano seguinte, você passa a ganhar R$ 105. Parece bom. Mas o almoço agora custa R$ 11. Com R$ 105, você compra 9 almoços e sobram R$ 6. Seu dinheiro aumentou, seus almoços diminuíram. O que importa não é o número no papel, é quantos almoços ele compra. Para não perder nada, você precisaria ganhar R$ 110.',
  criterios: ['Usou números que se podem conferir de cabeça.', 'Mostrou o que o dinheiro compra antes e depois.', 'Explicou ou evitou termos técnicos.', 'Disse quanto seria preciso ganhar para empatar.', 'Uma criança de 12 anos entenderia.'],
  principio: 'Se você explica com almoços, entendeu. Se só explica com jargão, talvez ainda não.' },
{ id: '2.2-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'cambio',
  gera() { const u = sorteia(5, 20) * 2, d = [.5, 1][sorteia(0, 1)]; return { u, d, p: u * 5 + sorteia(4, 9) * 10 }; },
  enunciado: v => `Uma loja importa mochilas por ${v.u} dólares e as vende por ${reais(v.p)}. O dólar sobe de R$ 5,00 para ${reais(5 + v.d)}. Que novo preço mantém, em reais, o mesmo ganho por mochila?`,
  resposta: v => v.p + v.u * v.d, dica: 'Quantos reais a mais a loja paga agora por mochila?',
  erros: [[v => v.p * (5 + v.d) / 5, 'Você aumentou o preço na mesma porcentagem do dólar. Só uma parte do preço depende dele, então isso aumentaria o ganho.'], [v => v.p + v.d, 'Você somou a alta de um único dólar. Cada mochila custa vários.'], [v => v.u * (5 + v.d), 'Esse é o novo custo da mochila, não o preço de venda.']],
  resolucao: v => `O custo sobe ${v.u} × ${reais(v.d)} = ${reais(v.u * v.d)}. Novo preço: ${v.p} + ${v.u * v.d} = <strong>${reais(v.p + v.u * v.d)}</strong>. O dólar subiu ${v.d / 5 * 100}%, mas o preço só precisa subir ${(v.u * v.d / v.p * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}%. Se a loja vai mesmo vender a mesma quantidade é outra pergunta.`,
  principio: 'Um custo que sobe 10% não exige um preço 10% maior.' },
{ id: '2.2-O2', oraculo: 1, liga: ['2.1', '2.2'], tipo: 'escolha', comp: 'financeiro', secao: 'juros',
  enunciado: 'Uma empresa tem R$ 100 mil em caixa e nenhuma dívida. Um projeto renderia 9% ao ano, com algum risco. Uma aplicação muito segura rende 11%. O sócio diz: "O dinheiro é nosso, não pagamos juros, então 9% é lucro". O que responder?',
  dica: 'O que acontece com os R$ 100 mil se o projeto não for feito?',
  ops: [
    { t: 'Que ele tem razão, pois juros só importam para quem toma emprestado.', d: 'Quem tem dinheiro também enfrenta a taxa: ela é o que se deixa de ganhar.', c: 'A empresa aceitaria mais risco para receber menos.' },
    { t: 'Que o projeto precisa render mais de 11%, ou trazer outro benefício claro.', forte: 1, d: 'Os 11% são o custo de oportunidade do dinheiro. Como há risco, o projeto deveria até superá-los com folga.', c: 'Se o projeto abre caminho para algo maior, isso pode justificá-lo, desde que esteja escrito e não seja só uma desculpa.' },
    { t: 'Que o ideal é pegar um empréstimo e deixar o caixa aplicado a 11%.', d: 'O empréstimo dificilmente custaria menos do que uma aplicação segura rende.', c: 'O projeto de 9% ficaria ainda pior, agora com juros de verdade.' },
    { t: 'Que nenhum projeto vale a pena quando os juros estão altos.', d: 'Juros altos elevam a exigência. Não a tornam impossível.', c: 'A empresa ficaria parada e deixaria passar projetos que rendem 20%.' }],
  comp_txt: 'O custo de oportunidade, da unidade 2.1, tem aqui uma medida: a taxa de juros.',
  principio: 'Dinheiro próprio não é dinheiro grátis.' },
{ id: '2.2-O3', oraculo: 1, liga: ['1.3', '2.2'], tipo: 'escolha', comp: 'analise', secao: 'cambio',
  enunciado: 'O dólar subiu quatro dias seguidos. Um colega comprou no segundo dia, ganhou e agora sugere que a empresa use a reserva para comprar também. Ele mostra três reportagens que preveem alta. O que mais enfraquece o argumento?',
  dica: 'Ele procurou reportagens que preveem queda?',
  ops: [
    { t: 'Quatro dias são poucos. Com dez dias seguidos de alta, faria sentido.', d: 'Uma sequência mais longa também não garante a continuação.', c: 'A empresa só entraria mais tarde, pagando mais caro pela mesma incerteza.' },
    { t: 'As reportagens podem estar erradas, pois jornalistas não são economistas.', d: 'Atacar quem escreveu não resolve. Economistas também erram o câmbio.', c: 'Três relatórios de especialistas convenceriam você, e o problema seria o mesmo.' },
    { t: 'Ele julga pela sorte que teve e só reuniu o que confirma a ideia.', forte: 1, d: 'Um acerto não prova o método, e as fontes foram escolhidas a dedo. Além disso, a reserva existe para outra finalidade.', c: 'A pergunta melhor é o que acontece com a empresa se o dólar cair 10% na semana seguinte.' },
    { t: 'O ganho dele foi pequeno demais para servir de exemplo à empresa.', d: 'Se fosse grande, o argumento não seria melhor. Seria mais sedutor.', c: 'Um ganho maior aumentaria a confiança sem acrescentar evidência.' }],
  comp_txt: 'A unidade 1.3 explica o erro de raciocínio, e a 2.2, por que o câmbio castiga quem o comete.',
  principio: 'Acertar uma vez ensina pouco. Acertar pelo motivo certo ensina mais.' },
{ id: '2.2-O4', oraculo: 1, liga: ['1.2', '2.2'], tipo: 'escolha', comp: 'estrategia', secao: 'inflacao',
  enunciado: 'Uma academia lança um plano: pague três anos adiantados, com 30% de desconto e preço congelado. A adesão é enorme, e o caixa enche. Com inflação de 8% ao ano, qual é o principal risco do modelo?',
  dica: 'Quando o dinheiro entra? E quando os gastos acontecem?',
  ops: [
    { t: 'Os gastos sobem por três anos, e a receita deles já foi recebida.', forte: 1, d: 'Em três anos, os gastos ficam cerca de 26% maiores. O dinheiro já entrou e talvez já tenha sido usado.', c: 'A saída seria separar parte do valor para os anos seguintes ou limitar o número de planos. Senão, os novos alunos pagam pelos antigos.' },
    { t: 'O desconto de 30% é alto, e outras academias podem oferecer 40%.', d: 'A disputa por preço é um risco, mas quem já pagou por três anos dificilmente troca.', c: 'A academia responderia com mais desconto e agravaria o problema real.' },
    { t: 'Os alunos podem desistir de treinar antes de completar três anos.', d: 'Isso até alivia os gastos da academia, embora diga algo sobre o serviço.', c: 'O modelo contaria com a ausência dos clientes, o que é uma base frágil e pouco honesta.' },
    { t: 'O caixa cheio aumenta o imposto a pagar no primeiro ano do plano.', d: 'Pode haver efeito tributário, mas ele não é o que ameaça a continuidade.', c: 'Resolver o imposto deixaria intacta a promessa de três anos de serviço já pago.' }],
  comp_txt: 'A captura de valor, da unidade 1.2, acontece hoje. A entrega, com a inflação da 2.2, custará cada vez mais.',
  principio: 'Dinheiro recebido por um serviço ainda não prestado é também uma dívida.' }
]});
