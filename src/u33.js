CONTEUDO.unidades.push({
id: '3.3', titulo: 'Custos e margem de contribuição', modulo: 3, revisado: '24/12/2026',
objetivos: ['Classificar custos conforme a decisão a tomar.', 'Calcular e interpretar a margem de contribuição.', 'Decidir se vale manter, cortar ou priorizar um produto.'],
abertura: {
  enunciado: 'Uma lanchonete vende hambúrgueres, batatas e saladas. O relatório divide os gastos fixos entre os três e mostra que a salada dá prejuízo de R$ 603 por mês. O lucro total é de R$ 5.200. O que fazer?',
  ops: [
    { t: 'Tirar a salada do cardápio e parar de perder dinheiro.', r: 'O lucro cairia de R$ 5.200 para R$ 3.400. A salada deixa R$ 1.800 por mês para pagar o aluguel e a equipe, e esses gastos continuariam sem ela. O "prejuízo" vem da forma de dividir os custos.' },
    { t: 'Manter a salada, mesmo com o resultado negativo.', r: 'É a melhor decisão com esses números, desde que pela razão certa: cada salada vendida paga seus próprios custos e ainda contribui com R$ 6 para o restante.' },
    { t: 'Aumentar o preço da salada até ela dar lucro no relatório.', r: 'Pode ser uma boa ideia por outros motivos, mas não por esse. O relatório pediria um aumento de cerca de 10% só para cobrir uma divisão arbitrária. Os clientes não ligam para ela.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>O relatório está certo na soma e pode estar errado na conclusão. Decida antes de saber como ele foi feito.</p><!--ABERTURA-->` },
{ id: 'classificar', t: 'Custos mudam conforme a pergunta', h: `
<p>Não existe "o custo" de um produto. Existem classificações, e cada uma serve a uma pergunta.</p>
<h3>Muda quando vendo mais?</h3>
<ul>
<li><strong>Variável:</strong> acompanha a quantidade. Pão, carne, embalagem, comissão por venda.</li>
<li><strong>Fixo:</strong> não muda com a quantidade, dentro de certa faixa. Aluguel, salário do gerente.</li></ul>
<p>Fixo não quer dizer eterno nem imutável. O aluguel pode subir, e uma segunda loja traz um segundo aluguel. Alguns gastos são <strong>mistos</strong>: a conta de energia tem uma parte que existe com a loja vazia e outra que cresce com o movimento.</p>
<h3>Consigo ligar a um produto?</h3>
<ul>
<li><strong>Direto:</strong> pertence claramente a um produto. A carne é do hambúrguer.</li>
<li><strong>Indireto:</strong> serve a vários. O aluguel é da loja toda. Para atribuí-lo a cada produto, é preciso inventar uma regra de divisão, o <strong>rateio</strong>.</li></ul>
<p>O rateio é útil para algumas finalidades, como avaliar estoques. Mas a regra é uma escolha: dividir por receita, por peso ou por tempo dá resultados diferentes. Uma decisão que muda só porque mudou a regra merece desconfiança.</p>
<p class="pense"><strong>Pense:</strong> em uma viagem de carro com amigos, a gasolina é um custo fixo ou variável em relação ao número de passageiros?</p>` },
{ id: 'margem', t: 'Margem de contribuição', h: `
<p>A <strong>margem de contribuição</strong> é o que cada venda deixa para ajudar a pagar os gastos fixos e, depois deles, formar o lucro.</p>
<div class="conta"><p><strong>Margem de contribuição</strong> = preço − custos e despesas variáveis</p><p>Hambúrguer: 25 − 13 = <strong>R$ 12</strong></p></div>
<p>Ela pode ser vista por unidade (R$ 12), no total (R$ 12 mil, com mil hambúrgueres) ou em porcentagem do preço (48%).</p>
<h3>Margem não é markup</h3>
<p>Um produto custa R$ 60 e é vendido por R$ 100. A <strong>margem</strong> é 40% do preço. O <strong>markup</strong>, acréscimo sobre o custo, é de 66,7%. Quem quer 40% de margem e soma 40% ao custo vende por R$ 84 e fica com 28,6%.</p>
<h3>Quando falta espaço, tempo ou gente</h3>
<p>Se a cozinha está no limite, vender mais de um produto significa vender menos de outro. Nesse caso, importa a margem <strong>por unidade do recurso que falta</strong>:</p>
<table><thead><tr><th>Produto</th><th>Margem</th><th>Minutos</th><th>Margem por minuto</th></tr></thead><tbody>
<tr><td>Hambúrguer</td><td>R$ 12</td><td>6</td><td>R$ 2,00</td></tr><tr><td>Batata</td><td>R$ 8</td><td>2</td><td>R$ 4,00</td></tr><tr><td>Salada</td><td>R$ 6</td><td>3</td><td>R$ 2,00</td></tr></tbody></table>
<p>O hambúrguer tem a maior margem por unidade. A batata é a que melhor usa a cozinha.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>Veja o mês da lanchonete. Os gastos fixos são de R$ 15 mil. O relatório os dividiu conforme a receita de cada produto.</p>
<table><thead><tr><th></th><th>Hambúrguer</th><th>Batata</th><th>Salada</th><th>Total</th></tr></thead><tbody>
<tr><td>Quantidade</td><td>1.000</td><td>800</td><td>300</td><td></td></tr><tr><td>Preço</td><td>25</td><td>12</td><td>22</td><td></td></tr><tr><td>Custo variável</td><td>13</td><td>4</td><td>16</td><td></td></tr>
<tr><td><strong>Margem total</strong></td><td><strong>12.000</strong></td><td><strong>6.400</strong></td><td><strong>1.800</strong></td><td><strong>20.200</strong></td></tr>
<tr><td>Fixos divididos</td><td>−9.102</td><td>−3.495</td><td>−2.403</td><td>−15.000</td></tr><tr><td>Resultado</td><td>2.898</td><td>2.905</td><td>−603</td><td>5.200</td></tr></tbody></table>
<h3>O raciocínio</h3>
<ol>
<li><strong>O que some se a salada sair?</strong> A receita e os ingredientes dela. São R$ 1.800 a menos de margem.</li>
<li><strong>O que fica?</strong> Os R$ 15 mil de fixos, agora divididos por dois produtos. O lucro cai para R$ 3.400.</li>
<li><strong>E o efeito nos outros?</strong> Um grupo pode deixar de ir à lanchonete porque uma pessoa só come salada. A perda seria ainda maior.</li>
<li><strong>Quando cortar faria sentido?</strong> Se a margem fosse negativa. Se a saída permitisse eliminar gastos fixos, como o aluguel de uma geladeira. Ou se o espaço servisse para algo que rende mais.</li>
<li><strong>Cuidado com o caminho oposto.</strong> Margem positiva não prova que o produto é ótimo. Se todos forem mantidos só porque "contribuem", pode não haver margem para pagar os fixos.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>O prazo muda a classificação.</strong> Em um mês, quase tudo é fixo. Em cinco anos, quase nada é.</li>
<li><strong>Salários exigem atenção.</strong> Podem ser fixos no mês, mas crescem em degraus. E tratam de pessoas, não só de números.</li>
<li><strong>Os fixos precisam ser pagos por alguém.</strong> A margem de contribuição orienta decisões pontuais. A soma das margens tem de cobrir toda a estrutura.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Cortar um produto por causa de um prejuízo que vem do rateio.</li>
<li>Escolher o produto de maior margem unitária quando falta tempo ou espaço.</li>
<li>Confundir margem com markup.</li>
<li>Produzir mais só para "diluir" os custos fixos, sem ter para quem vender.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: o que é margem de contribuição? Por que um produto com "prejuízo" pode aumentar o lucro da empresa? O que comparar quando a produção está no limite?</p>
<details><summary>Conferir</summary><ul>
<li>O que sobra de cada venda, depois dos custos variáveis, para pagar os fixos e formar o lucro.</li>
<li>Porque ele ajuda a pagar gastos que existiriam sem ele.</li>
<li>A margem por unidade do recurso que falta: por hora, por metro ou por pessoa.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Custo marginal (2.1):</strong> a mesma ideia, vista pela economia.</li>
<li><strong>Ponto de equilíbrio e preços (3.4):</strong> quantas margens pagam os fixos.</li>
<li><strong>Gargalos (8.2):</strong> como descobrir o recurso que limita tudo.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>FRANKLIN, Mitchell; GRAYBEAL, Patty; COOPER, Dixon. <em>Principles of Accounting, Volume 2: Managerial Accounting</em>. Houston: OpenStax, 2019. Os capítulos 2 e 3 tratam de custos e margem de contribuição. Gratuito, em inglês.</li></ul>` }
],
exercicios: [
{ id: '3.3-01', tipo: 'escolha', comp: 'financeiro', secao: 'classificar',
  enunciado: 'A conta de energia de uma malharia foi de R$ 2.500 com 1.000 peças e de R$ 3.500 com 1.500 peças. Quanto esperar para 2.000 peças, se nada mais mudar?',
  dica: 'Quanto a conta subiu com 500 peças a mais? E o que sobra quando se tira essa parte?',
  ops: [
    { t: 'R$ 5.000, pois o dobro de peças gasta o dobro de energia.', d: 'Seria assim se tudo fosse variável. Mas 1.500 peças não custaram 1,5 vez mais.', c: 'A previsão exagerada poderia fazer a malharia recusar um bom pedido.' },
    { t: 'R$ 4.500, pois há R$ 500 fixos e R$ 2 por peça.', forte: 1, d: '500 peças a mais custaram R$ 1.000: R$ 2 cada. De R$ 2.500, tirando R$ 2.000 das mil peças, restam R$ 500 fixos.', c: 'É um custo misto. Separar as duas partes permite prever e calcular a margem com mais cuidado.' },
    { t: 'R$ 3.500, pois a energia é um custo fixo da fábrica.', d: 'A conta já mudou com a produção, então não é inteiramente fixa.', c: 'O orçamento ficaria R$ 1.000 abaixo da conta real.' },
    { t: 'R$ 4.667, seguindo a média de R$ 2,33 por peça.', d: 'A média de cada nível inclui a parte fixa, dividida por quantidades diferentes. Ela não se mantém.', c: 'O erro é pequeno aqui, mas cresce quanto maior for a parte fixa.' }],
  comp_txt: 'A mais forte usa a variação entre os dois meses para separar o que muda do que não muda.',
  principio: 'Compare dois níveis de atividade: a diferença revela o variável, e o resto é fixo.' },
{ id: '3.3-02', tipo: 'calculo', comp: 'financeiro', secao: 'margem',
  gera() { const p = sorteia(3, 9) * 20, t = [5, 10][sorteia(0, 1)]; return { p, t, c: Math.round(p * sorteia(40, 60) / 100), n: sorteia(4, 12) * 50 }; },
  enunciado: v => `Uma loja vende tênis por ${reais(v.p)}. Cada par custa ${reais(v.c)} e gera ${v.t}% de comissão sobre o preço. Com ${v.n} pares vendidos no mês, qual é a margem de contribuição total?`,
  resposta: v => v.n * (v.p - v.c - v.p * v.t / 100), dica: 'A comissão existe em cada venda. Ela é fixa ou variável?',
  erros: [[v => v.n * (v.p - v.c), 'Faltou a comissão. Ela varia com cada venda, então entra na conta.'], [v => v.p - v.c - v.p * v.t / 100, 'Essa é a margem de um par. Falta multiplicar pela quantidade.'], [v => v.n * v.p, 'Essa é a receita. Faltam os custos variáveis.'], [v => v.n * (v.p - v.c - v.c * v.t / 100), 'A comissão é calculada sobre o preço, não sobre o custo.']],
  resolucao: v => { const k = v.p * v.t / 100, m = v.p - v.c - k; return `Comissão: ${reais(k)}. Margem por par: ${v.p} − ${v.c} − ${k} = ${reais(m)}. Total: ${v.n} × ${m} = <strong>${reais(v.n * m)}</strong>. Esse valor ainda precisa pagar aluguel, salários e o que mais não depende das vendas.`; },
  principio: 'Tudo o que nasce com a venda sai da margem, inclusive o que não é produto.' },
{ id: '3.3-03', tipo: 'escolha', comp: 'analise', secao: 'demonstracao',
  enunciado: 'Uma empresa de ônibus tem uma linha com margem de contribuição de R$ 8 mil por mês. O relatório atribui a ela R$ 12 mil de gastos fixos. Destes, R$ 10 mil são de um ônibus e uma garagem alugados só para essa linha, que podem ser devolvidos. O que os números indicam?',
  dica: 'Se a linha acabar, o que deixa de entrar e o que deixa de sair?',
  ops: [
    { t: 'Manter, pois a margem é positiva e ajuda a pagar os fixos.', d: 'A regra funciona quando os fixos continuam. Aqui, R$ 10 mil deles somem com a linha.', c: 'Aplicar a lição da lanchonete sem conferir faria a empresa perder R$ 2 mil por mês.' },
    { t: 'Encerrar, pois a linha dá prejuízo de R$ 4 mil no relatório.', d: 'A direção está certa, mas o valor não: R$ 2 mil do rateio continuariam a existir.', c: 'A empresa esperaria melhorar R$ 4 mil e melhoraria metade disso.' },
    { t: 'Encerrar melhora R$ 2 mil, mas há outros efeitos a considerar.', forte: 1, d: 'Perdem-se R$ 8 mil de margem e evitam-se R$ 10 mil. Faltam o impacto nos passageiros e em outras linhas.', c: 'Antes de encerrar, vale tentar um ônibus menor ou outro horário. E perguntar quem ficará sem transporte.' },
    { t: 'Manter, pois custos fixos nunca devem influenciar a decisão.', d: 'O que não influencia são os gastos que não mudam. "Fixo" não significa "inevitável".', c: 'Uma regra decorada tomaria o lugar da pergunta: o que muda se eu decidir isso?' }],
  comp_txt: 'A mais forte separa os fixos evitáveis dos que ficam. É isso que diferencia este caso do da lanchonete.',
  principio: 'Não pergunte se o custo é fixo. Pergunte se ele some com a decisão.' },
{ id: '3.3-04', tipo: 'escolha', comp: 'mercado', secao: 'margem',
  enunciado: 'Uma loja no aeroporto tem espaço para destacar um só produto no balcão. A pulseira custa R$ 4 e é vendida por R$ 10. O fone custa R$ 35 e é vendido por R$ 50. Quem para no balcão compra, no máximo, um item. As vendas esperadas são iguais. Qual destacar?',
  dica: 'A loja paga o aluguel com porcentagem ou com reais?',
  ops: [
    { t: 'A pulseira, pois sua margem é de 60%, contra 30% do fone.', d: 'A porcentagem é maior, mas sobre um valor pequeno: R$ 6 por venda.', c: 'Com 500 vendas, seriam R$ 3 mil, contra R$ 7.500 com o fone.' },
    { t: 'O fone, pois deixa R$ 15 por venda, contra R$ 6.', forte: 1, d: 'O limite é o número de clientes que param. Cada um deve deixar o máximo de reais possível.', c: 'Se a pulseira vendesse mais do que 2,5 vezes o fone, a resposta mudaria. Por isso vale testar.' },
    { t: 'O fone, pois tem o preço mais alto e aumenta a receita.', d: 'A escolha está certa, mas o motivo não: um produto caro com margem mínima perderia.', c: 'Pela receita, a loja destacaria um notebook que deixa R$ 5 por venda.' },
    { t: 'A pulseira, pois é barata e mais gente pode comprá-la.', d: 'Em geral, é um bom argumento. Mas o enunciado diz que as vendas esperadas são iguais.', c: 'A intuição sobre o preço tomaria o lugar da informação disponível.' }],
  comp_txt: 'Porcentagem compara eficiência. Reais pagam contas. Com clientes limitados, valem os reais por cliente.',
  principio: 'Margem percentual alta sobre um valor baixo ainda é pouco dinheiro.' },
{ id: '3.3-05', tipo: 'escolha', comp: 'operacoes', secao: 'margem',
  enunciado: 'Uma confeitaria recebe mais pedidos do que seu único forno permite. Cada bolo deixa R$ 40 de margem e ocupa o forno por 2 horas. Cada torta deixa R$ 30 e ocupa 1 hora. O que priorizar enquanto o forno for o limite?',
  dica: 'Quanto rende cada hora de forno?',
  ops: [
    { t: 'A torta, que rende R$ 30 por hora de forno.', forte: 1, d: 'O bolo rende R$ 20 por hora. Em 10 horas de forno, são R$ 300 com tortas e R$ 200 com bolos.', c: 'Um segundo forno renderia pelo menos R$ 20 por hora usada. Agora dá para comparar com o preço dele.' },
    { t: 'O bolo, que tem a maior margem em cada unidade.', d: 'Seria a escolha se o limite fosse o número de clientes. O limite aqui é o forno.', c: 'A confeitaria trabalharia o dia todo para ganhar um terço a menos.' },
    { t: 'Os dois na mesma quantidade, para não perder clientes.', d: 'A variedade pode ser importante, mas ela tem um custo que precisa ser conhecido.', c: 'Uma divisão igual pode até ser a decisão final. Sem a conta, não se sabe quanto se paga por ela.' },
    { t: 'O que tiver mais pedidos, pois a demanda deve mandar.', d: 'Há mais pedidos do que capacidade nos dois. A demanda não resolve a escolha.', c: 'O forno se encheria do que é pedido mais, não do que sustenta melhor o negócio.' }],
  comp_txt: 'O recurso escasso muda a unidade de medida: não é por bolo, é por hora de forno.',
  principio: 'Descubra o que limita você. Depois maximize o ganho por unidade disso.' },
{ id: '3.3-06', tipo: 'ordem', comp: 'analise', secao: 'demonstracao',
  enunciado: 'O gerente quer encerrar uma linha de produtos que "dá prejuízo". Coloque as perguntas na ordem em que você as faria.',
  dica: 'Primeiro entenda o número. Depois, o efeito da decisão.',
  itens: [['Como esse prejuízo foi calculado?', 'Se há rateio, o número pode mudar com a regra de divisão.'], ['Qual é a margem de contribuição da linha?', 'Se for negativa, cada venda piora o resultado, e a conversa fica curta.'], ['Quais gastos fixos deixariam de existir sem ela?', 'Só os evitáveis entram na comparação.'], ['O que aconteceria com as vendas dos outros produtos?', 'Clientes podem ir embora ou trocar por outro item da casa.'], ['Que uso melhor haveria para o espaço e as pessoas?', 'É o custo de oportunidade de manter a linha.']],
  principio: 'Entenda o prejuízo antes de cortá-lo.' },
{ id: '3.3-07', tipo: 'calculo', comp: 'operacoes', secao: 'classificar',
  gera() { const v = sorteia(18, 30), f = sorteia(8, 14); return { v, f, s: v + sorteia(2, f - 2), n: sorteia(2, 9) * 100 }; },
  enunciado: v => `Uma fábrica gasta ${reais(v.v)} em material e mão de obra variável para fazer uma peça. O rateio dos gastos fixos acrescenta ${reais(v.f)}, e o relatório mostra custo de ${reais(v.v + v.f)}. Um fornecedor oferece a peça pronta por ${reais(v.s)}. Os gastos fixos não mudariam. Quanto a fábrica gastaria a mais por mês se comprasse ${v.n} peças prontas?`,
  resposta: v => v.n * (v.s - v.v), dica: 'Ao comprar a peça pronta, qual parte dos R$ do relatório deixa mesmo de ser gasta?',
  erros: [[v => v.n * (v.v + v.f - v.s), 'Você comparou com o custo do relatório e achou uma economia. Mas o rateio continuaria a existir.'], [v => v.s - v.v, 'Esse é o valor por peça. Falta multiplicar pela quantidade.'], [v => v.n * v.s, 'Esse é o total pago ao fornecedor. Falta descontar o que a fábrica deixaria de gastar.'], [v => v.n * v.f, 'Esse é o valor do rateio. Ele existe nos dois casos.']],
  resolucao: v => `Comprar custa ${reais(v.s)}. Fazer custa, de verdade, ${reais(v.v)} a mais por peça. Diferença: ${reais(v.s - v.v)}. No mês: ${v.n} × ${v.s - v.v} = <strong>${reais(v.n * (v.s - v.v))}</strong> a mais. Pelo relatório, pareceria uma economia de ${reais(v.n * (v.v + v.f - v.s))}. A conclusão mudaria se o espaço liberado pudesse render mais do que isso.`,
  principio: 'Compare o preço de fora com o que você deixa de gastar, não com o que o relatório atribui.' },
{ id: '3.3-08', tipo: 'escolha', comp: 'financeiro', secao: 'margem',
  enunciado: 'Um lojista compra uma jaqueta por R$ 60 e quer que 40% do preço de venda fiquem como margem. Ele calcula 60 + 40% e chega a R$ 84. O que aconteceu?',
  dica: 'Quanto é 40% de R$ 84?',
  ops: [
    { t: 'Está certo, pois 40% de R$ 60 são R$ 24, e 60 + 24 = 84.', d: 'A soma está certa, mas os 40% foram calculados sobre o custo, não sobre o preço.', c: 'Ele esperaria R$ 40 a cada R$ 100 vendidos e receberia menos de R$ 29.' },
    { t: 'Ele deveria vender por R$ 150, dividindo 60 por 40%.', d: 'Dividir é o caminho, mas pelo que corresponde ao custo: 60% do preço, não 40%.', c: 'A R$ 150, a margem seria de 60%, e o preço poderia afastar clientes sem necessidade.' },
    { t: 'Ele deveria vender por R$ 100, pois o custo é 60% do preço.', forte: 1, d: 'Se a margem é 40% do preço, o custo é 60%. 60 ÷ 0,60 = R$ 100. E 40% de R$ 100 são R$ 40.', c: 'A R$ 84, a margem real é de 28,6%. Em cem jaquetas, seriam R$ 1.600 a menos do que ele planejou.' },
    { t: 'Ele deveria vender por R$ 96, somando 60% ao custo.', d: 'Você percebeu que falta margem, mas ainda soma uma porcentagem ao custo.', c: 'A R$ 96, a margem é de 37,5%. Perto, mas por acaso, não por método.' }],
  comp_txt: 'Margem é parte do preço. Markup é acréscimo ao custo. A mesma porcentagem dá preços diferentes.',
  principio: 'Para ter margem sobre o preço, divida o custo pelo que resta. Não some.' },
{ id: '3.3-09', tipo: 'escolha', comp: 'estrategia', secao: 'margem',
  enunciado: 'Um produto é vendido a R$ 100 e tem custo variável de R$ 80. Um vendedor propõe: "Com 10% de desconto, vendemos 50% a mais". Isso melhora o resultado?',
  dica: 'Quanto sobra por unidade antes e depois do desconto?',
  ops: [
    { t: 'Sim, pois 50% a mais de vendas é bem mais do que 10% de desconto.', d: 'As porcentagens têm bases diferentes. O desconto de 10% no preço corta metade da margem.', c: 'A equipe comemoraria o recorde de vendas em um mês de resultado pior.' },
    { t: 'Sim, pois a receita sobe de R$ 100 para R$ 135 a cada unidade antiga.', d: 'A receita sobe 35%, mas o custo variável sobe 50%.', c: 'Uma receita maior esconderia que sobra menos para pagar o aluguel.' },
    { t: 'Não, pois nenhum desconto compensa a perda de margem.', d: 'Alguns compensam. Tudo depende da margem e de quanto as vendas crescem.', c: 'A empresa recusaria promoções boas junto com as ruins.' },
    { t: 'Não, pois a margem cai à metade e seria preciso dobrar as vendas.', forte: 1, d: 'A margem vai de R$ 20 para R$ 10. Com 150 em vez de 100 unidades, são R$ 1.500 contra R$ 2.000.', c: 'O vendedor precisaria de 100% a mais, não de 50%. Com uma margem inicial maior, a exigência seria menor.' }],
  comp_txt: 'A mais forte transforma a proposta em uma pergunta clara: quanto é preciso vender só para empatar?',
  principio: 'Quanto menor a margem, mais caro é cada ponto de desconto.' },
{ id: '3.3-10', tipo: 'escrita', comp: 'comunicacao', secao: 'classificar',
  enunciado: 'Pense em um negócio que você conhece. Liste dois custos variáveis e dois fixos, estime a margem de contribuição de um produto e diga em que situação valeria a pena vendê-lo mais barato.',
  referencia: 'Exemplo: a barbearia do bairro. Variáveis: a lâmina descartável e a taxa do cartão. Fixos: o aluguel e a internet. O corte custa R$ 40. Estimo R$ 4 de variáveis, então a margem é de R$ 36. O barbeiro recebe por hora, por isso o tratei como fixo. Se recebesse por corte, a margem seria bem menor. Valeria cobrar R$ 25 nas manhãs de terça, quando as cadeiras ficam vazias: ainda sobrariam R$ 21 em um horário que hoje rende zero. No sábado, com fila, o desconto só tiraria dinheiro.',
  criterios: ['Separou corretamente fixos e variáveis.', 'Estimou a margem por unidade.', 'Explicitou alguma suposição.', 'Ligou o desconto a uma capacidade ociosa ou a outro motivo claro.', 'Disse quando o desconto seria um erro.'],
  principio: 'O mesmo desconto pode ser ótimo na terça e péssimo no sábado.' },
{ id: '3.3-O1', oraculo: 1, tipo: 'escolha', comp: 'operacoes', secao: 'limites',
  enunciado: 'Uma fábrica faz 1.000 cadeiras por mês, com fixos de R$ 50 mil, ou R$ 50 por cadeira. O diretor manda produzir 2.000, "porque o fixo cai para R$ 25 por cadeira e ficamos mais lucrativos". A demanda é de 1.000. O que acontece?',
  dica: 'Quanto a fábrica gasta de fixos nos dois casos? E o que faz com as cadeiras a mais?',
  ops: [
    { t: 'O custo por cadeira cai, e o lucro por unidade vendida aumenta.', d: 'No papel, o custo médio cai. Mas o gasto total com fixos continua de R$ 50 mil.', c: 'Dependendo da forma de registrar, o lucro pode até parecer maior, porque parte dos fixos fica "guardada" no estoque.' },
    { t: 'Nada muda, pois os fixos são de R$ 50 mil nos dois casos.', d: 'Os fixos não mudam, é verdade. Mas mil cadeiras extras consomem material, trabalho e espaço.', c: 'A fábrica não perceberia o dinheiro saindo para virar mercadoria parada.' },
    { t: 'A fábrica troca dinheiro por mil cadeiras que ninguém pediu.', forte: 1, d: 'Os fixos não diminuem. E o material das cadeiras extras sai do caixa sem previsão de volta.', c: 'O custo médio menor é uma ilusão de conta. Só vender mais dilui os fixos de verdade.' },
    { t: 'A fábrica pode baixar o preço, já que cada cadeira custa menos.', d: 'Com preço menor, talvez venda mais, mas não necessariamente o dobro. E a decisão partiu de um custo ilusório.', c: 'Se a demanda não dobrar, sobram cadeiras e a margem de cada uma ainda diminui.' }],
  comp_txt: 'O fixo por unidade é uma divisão, não um gasto. Mudar o divisor não muda o que se paga.',
  principio: 'Produzir não dilui custo fixo. Vender, sim.' },
{ id: '3.3-O2', oraculo: 1, tipo: 'calculo', comp: 'operacoes', secao: 'margem', rotulo: 'Sua resposta, em reais por hora',
  gera() { const t = [15, 20, 30][sorteia(0, 2)], c = sorteia(12, 30); return { t, c, p: c + sorteia(8, 24) }; },
  enunciado: v => `Uma gráfica tem uma única máquina, sempre ocupada. Cada banner é vendido por ${reais(v.p)}, tem custo variável de ${reais(v.c)} e ocupa a máquina por ${v.t} minutos. Quanto rende, em margem de contribuição, cada hora de máquina?`,
  resposta: v => (v.p - v.c) * 60 / v.t, dica: 'Quantos banners cabem em uma hora?',
  erros: [[v => v.p - v.c, 'Essa é a margem de um banner. Falta ver quantos cabem em uma hora.'], [v => v.p * 60 / v.t, 'Essa é a receita por hora. Falta descontar os custos variáveis.'], [v => v.c * 60 / v.t, 'Esse é o custo variável por hora, não a margem.']],
  resolucao: v => `Margem por banner: ${v.p} − ${v.c} = ${reais(v.p - v.c)}. Banners por hora: 60 ÷ ${v.t} = ${60 / v.t}. Total: <strong>${reais((v.p - v.c) * 60 / v.t)} por hora</strong>. Qualquer outro serviço que use a mesma máquina deve ser comparado com esse valor, não com o preço ou a margem por unidade.`,
  principio: 'Com a máquina no limite, a hora dela é a sua verdadeira moeda.' },
{ id: '3.3-O3', oraculo: 1, liga: ['2.4', '3.3'], tipo: 'escolha', comp: 'analise', secao: 'demonstracao',
  enunciado: 'Uma distribuidora tem margem média de R$ 200 por cliente. Um estudo mostra que, entre os 100 clientes, 85 deixam entre R$ 250 e R$ 400, e 15 têm margem negativa, chegando a − R$ 1.500. Os 15 são os que mais compram. O que propor?',
  dica: 'O que a média de R$ 200 estava escondendo?',
  ops: [
    { t: 'Dispensar os 15, pois cada venda a eles gera prejuízo.', d: 'A margem negativa pede ação, mas a causa pode ser corrigida.', c: 'A distribuidora perderia os maiores compradores sem tentar uma conversa, e parte da estrutura ficaria ociosa.' },
    { t: 'Dar mais atenção aos 15, pois são os maiores clientes.', d: 'São os maiores em compras, não em contribuição. Mais atenção pode significar mais perda.', c: 'A equipe se dedicaria a crescer justamente onde cada venda piora o resultado.' },
    { t: 'Descobrir o que torna os 15 negativos e renegociar as condições.', forte: 1, d: 'Descontos, entregas urgentes ou devoluções podem explicar. São variáveis, e podem ser cobrados ou mudados.', c: 'Se algum não aceitar condições que paguem seus próprios custos, deixá-lo ir melhora o resultado.' },
    { t: 'Manter tudo, pois a margem média continua positiva.', d: 'A média é positiva porque 85 clientes pagam pelos outros 15.', c: 'A situação se manteria até um dos 85 receber uma oferta melhor de um concorrente que não carrega esse peso.' }],
  comp_txt: 'A média, da unidade 2.4, escondia dois grupos. A margem por cliente, da 3.3, mostra qual deles sustenta o outro.',
  principio: 'Vender muito a quem deixa pouco é trabalhar para o cliente dos outros.' },
{ id: '3.3-O4', oraculo: 1, liga: ['1.4', '3.3'], tipo: 'escolha', comp: 'pessoas', secao: 'margem',
  enunciado: 'Vendedores recebem comissão sobre a receita e podem dar descontos. As vendas batem recordes, e o lucro cai. O diretor chama a equipe de irresponsável. Qual mudança ataca a causa?',
  dica: 'Quando o vendedor dá um desconto, quem paga a maior parte dele?',
  ops: [
    { t: 'Proibir qualquer desconto, sem exceção, a partir de agora.', d: 'Interrompe a perda, mas também impede descontos que compensariam.', c: 'Vendas boas seriam perdidas, e a equipe continuaria sem motivo para pensar na margem.' },
    { t: 'Treinar a equipe para negociar melhor e valorizar o produto.', d: 'Pode ajudar, mas o vendedor treinado continua ganhando mais ao vender de qualquer jeito.', c: 'Em poucas semanas, a comissão ensinaria mais do que o curso.' },
    { t: 'Cobrar responsabilidade e trocar quem der mais descontos.', d: 'Culpa pessoas por seguirem o que a regra premia.', c: 'Os substitutos receberiam a mesma comissão e fariam o mesmo.' },
    { t: 'Calcular a comissão sobre a margem, e não sobre a receita.', forte: 1, d: 'O vendedor passa a sentir o desconto na mesma proporção que a empresa.', c: 'A regra precisa ser simples e conversada antes, porque muda a renda das pessoas. E a margem de cada produto terá de ser conhecida por elas.' }],
  comp_txt: 'O incentivo, da unidade 1.4, estava ligado ao número errado. A margem, da 3.3, oferece o certo.',
  principio: 'Pague pelo que você quer que aconteça.' }
]});
