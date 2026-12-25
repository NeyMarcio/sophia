CONTEUDO.unidades.push({
id: '3.4', titulo: 'Ponto de equilíbrio e preços', modulo: 3, revisado: '24/12/2026',
objetivos: ['Calcular quanto é preciso vender para não ter prejuízo.', 'Medir a folga entre as vendas esperadas e o equilíbrio.', 'Definir um preço a partir do custo, do valor e da concorrência.'],
abertura: {
  enunciado: 'Um estúdio de ioga tem R$ 12 mil de gastos fixos por mês e gasta R$ 20 por aluno. Cabem 150 alunos. Uma pesquisa estima: a R$ 100, viriam 150 alunos ou mais; a R$ 120, 130; a R$ 150, 105. Que mensalidade você cobraria?',
  ops: [
    { t: 'R$ 100, para encher o estúdio.', r: 'Com 150 alunos, o resultado é zero. O estúdio precisaria estar sempre lotado só para não perder dinheiro. Encher a sala não é o mesmo que sustentar o negócio.' },
    { t: 'R$ 120, um valor intermediário.', r: 'Renderia R$ 1.000 por mês, mas com pouca folga: bastaria perder 11 dos 130 alunos para entrar no prejuízo. O meio-termo parece seguro e, aqui, não é.' },
    { t: 'R$ 150, mesmo com menos alunos.', r: 'Renderia R$ 1.650, o maior resultado, e com a maior folga entre as três. O equilíbrio vem com 93 alunos. O risco é a estimativa de 105 estar errada, já que a diferença é de só 12 pessoas.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Três preços, três públicos. Escolha antes de fazer as contas.</p><!--ABERTURA-->` },
{ id: 'equilibrio', t: 'O ponto de equilíbrio', h: `
<p>Cada venda deixa uma margem de contribuição. O <strong>ponto de equilíbrio</strong> é a quantidade em que a soma das margens paga exatamente os gastos fixos. Abaixo dele, há prejuízo. Acima, lucro.</p>
<div class="conta"><p><strong>Ponto de equilíbrio</strong> = gastos fixos ÷ margem de contribuição por unidade</p><p>Estúdio a R$ 120: 12.000 ÷ (120 − 20) = <strong>120 alunos</strong></p></div>
<figure><svg viewBox="0 0 520 300" class="graf" role="img" aria-label="Receita e custo total conforme o número de alunos, com mensalidade de 120 reais. As linhas se cruzam em 120 alunos.">
<path class="eixo" d="M60 20V250H420"/><path class="l2" d="M60 140L400 103.3"/><path class="l1" d="M60 250L400 30"/><path class="guia" d="M264 118V250"/><circle class="pt" cx="264" cy="118" r="7"/>
<text x="66" y="16">Reais por mês</text><text x="52" y="145" text-anchor="end">12 mil</text><text class="t1" x="408" y="34">Receita</text><text class="t2" x="408" y="108">Custo total</text><text x="264" y="272" text-anchor="middle">120 alunos</text><text x="60" y="272" text-anchor="middle">0</text><text x="400" y="272" text-anchor="middle">200</text><text x="110" y="170">Prejuízo</text><text x="318" y="98">Lucro</text></svg><figcaption>O custo começa em R$ 12 mil, antes do primeiro aluno. A receita começa em zero e sobe mais depressa.</figcaption></figure>
<h3>Com uma meta de lucro</h3>
<p>Some a meta aos gastos fixos. Para lucrar R$ 3 mil: (12.000 + 3.000) ÷ 100 = 150 alunos.</p>
<h3>Com muitos produtos</h3>
<p>Use a margem de contribuição em porcentagem da receita. Fixos de R$ 30 mil e margem média de 40%: 30.000 ÷ 0,40 = R$ 75 mil de vendas. Se os clientes passarem a comprar itens de margem menor, esse ponto sobe, mesmo que nada mais mude.</p>
<h3>Margem de segurança</h3>
<p>É quanto as vendas podem cair antes do prejuízo. Com 130 alunos esperados e equilíbrio em 120: (130 − 120) ÷ 130 = <strong>7,7%</strong>. Quanto menor, menos espaço para surpresas.</p>` },
{ id: 'preco', t: 'Três referências para o preço', h: `
<p>Não existe uma fórmula que entregue o preço certo. Existem três perguntas que delimitam a escolha:</p>
<ul>
<li><strong>Custo: qual é o piso?</strong> O preço precisa cobrir o custo variável e, no conjunto das vendas, também os fixos.</li>
<li><strong>Valor: qual é o teto?</strong> Ninguém paga mais do que aquilo vale para si. É a disposição a pagar, da unidade 1.1.</li>
<li><strong>Alternativas: contra o que o cliente compara?</strong> Concorrentes, substitutos e também não comprar nada.</li></ul>
<p>Muitas empresas usam só a primeira: calculam o custo e somam uma porcentagem. É simples e tem dois defeitos. Se o cliente valoriza muito, a empresa cobra menos do que poderia. Se valoriza pouco, o preço não vende, por mais justificado que seja o custo.</p>
<h3>Montar o preço a partir da margem</h3>
<p>Quando parte dos gastos é uma porcentagem do preço, como imposto sobre a venda e comissão, divida:</p>
<div class="conta"><p><strong>Preço</strong> = custo variável em reais ÷ (1 − porcentagens sobre o preço − margem desejada)</p><p>60 ÷ (1 − 0,10 − 0,30) = <strong>R$ 100</strong></p></div>
<p>O resultado é um ponto de partida. Falta conferir se ele cabe entre o valor percebido e as alternativas.</p>
<p class="pense"><strong>Pense:</strong> qual foi a última vez que você achou um preço baixo demais e desconfiou do produto?</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>Compare as três mensalidades do estúdio. As quantidades são estimativas da pesquisa.</p>
<table><thead><tr><th>Preço</th><th>Margem por aluno</th><th>Equilíbrio</th><th>Alunos esperados</th><th>Resultado</th><th>Margem de segurança</th></tr></thead><tbody>
<tr><td>R$ 100</td><td>80</td><td>150</td><td>150</td><td>0</td><td>0%</td></tr><tr><td>R$ 120</td><td>100</td><td>120</td><td>130</td><td>1.000</td><td>7,7%</td></tr><tr><td>R$ 150</td><td>130</td><td>93</td><td>105</td><td>1.650</td><td>11,4%</td></tr></tbody></table>
<h3>O raciocínio</h3>
<ol>
<li><strong>Por que o equilíbrio de R$ 150 é 93?</strong> 12.000 ÷ 130 = 92,3. Como não existe um terço de aluno, arredonda-se para cima.</li>
<li><strong>Qual preço é melhor?</strong> Pelos números, R$ 150: maior resultado e maior folga.</li>
<li><strong>E se a pesquisa errar?</strong> Com 100 alunos em vez de 105, R$ 150 ainda renderia R$ 1.000, o mesmo que R$ 120 com 130 alunos. Abaixo de 93, haveria prejuízo.</li>
<li><strong>Todas as folgas são pequenas.</strong> O verdadeiro alerta é outro: com qualquer preço, o estúdio trabalha perto do limite. Vale rever os R$ 12 mil de fixos ou criar aulas em horários vazios.</li>
<li><strong>O que a conta não mostra?</strong> Quem deixaria de frequentar a R$ 150. Se o acesso faz parte do propósito do estúdio, algumas vagas com preço social podem ser incluídas de forma planejada.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>O modelo supõe linhas retas.</strong> Na vida real, há descontos por volume, horas extras e um segundo aluguel quando a sala lota.</li>
<li><strong>Equilíbrio não é objetivo.</strong> Quem só empata não repõe equipamentos, não paga dívidas e não remunera o risco.</li>
<li><strong>Equilíbrio de resultado não é equilíbrio de caixa.</strong> A depreciação entra na conta sem sair do caixa. A devolução de empréstimos sai do caixa sem entrar na conta.</li>
<li><strong>Preço também é relação.</strong> Mudanças bruscas ou sem explicação custam confiança.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Calcular o preço só pelo custo.</li>
<li>Baixar o preço porque o concorrente baixou, sem saber quem trocaria.</li>
<li>Mudar o preço na planilha e manter a mesma quantidade vendida.</li>
<li>Esquecer impostos, taxas de cartão e comissões.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: o que acontece no ponto de equilíbrio? O que a margem de segurança mede? Quais são o piso e o teto de um preço?</p>
<details><summary>Conferir</summary><ul>
<li>A soma das margens de contribuição iguala os gastos fixos: não há lucro nem prejuízo.</li>
<li>Quanto as vendas podem cair antes de surgir prejuízo.</li>
<li>O piso vem do custo. O teto, do valor para o cliente, comparado com as alternativas dele.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Valor (1.1) e elasticidade (2.1):</strong> quanto o cliente valoriza e quanto reage.</li>
<li><strong>Orçamento (4.3):</strong> como testar cenários com vários produtos.</li>
<li><strong>Posicionamento (7.1):</strong> o que o preço comunica.</li>
<li><strong>Plano de negócio (10.2):</strong> quantos clientes uma ideia precisa ter para existir.</li></ul>
<p>Com esta unidade, você completa o Módulo 3.</p>
<h3>Para aprofundar</h3>
<ul>
<li>FRANKLIN, Mitchell; GRAYBEAL, Patty; COOPER, Dixon. <em>Principles of Accounting, Volume 2: Managerial Accounting</em>. Houston: OpenStax, 2019. O capítulo 3 trata do ponto de equilíbrio. Gratuito, em inglês.</li></ul>` }
],
exercicios: [
{ id: '3.4-01', tipo: 'calculo', comp: 'financeiro', secao: 'equilibrio', unidade_resp: 'unidades', rotulo: 'Sua resposta, em unidades',
  gera() { const m = sorteia(2, 5) * 10, c = sorteia(11, 29), a = sorteia(20, 50), b = sorteia(5, 18); return { m, c, p: c + m, f: a * 10 * m, l: b * 10 * m }; },
  enunciado: v => `Um ateliê vende bolsas por ${reais(v.p)}, com custo variável de ${reais(v.c)}. Os gastos fixos são de ${reais(v.f)} por mês. Quantas bolsas ele precisa vender para lucrar ${reais(v.l)}?`,
  resposta: v => (v.f + v.l) / v.m, dica: 'As margens precisam pagar duas coisas: os gastos fixos e o lucro desejado.',
  erros: [[v => v.f / v.m, 'Com essa quantidade, o ateliê só empata. Falta vender o bastante para o lucro.'], [v => Math.ceil((v.f + v.l) / v.p), 'Você dividiu pelo preço. Uma parte dele paga o custo de cada bolsa.'], [v => v.l / v.m, 'Você considerou o lucro e esqueceu os gastos fixos.'], [v => Math.ceil(v.f / v.p), 'Você dividiu pelo preço e deixou o lucro de fora.']],
  resolucao: v => `Margem por bolsa: ${v.p} − ${v.c} = ${reais(v.m)}. Total a cobrir: ${reais(v.f)} + ${reais(v.l)} = ${reais(v.f + v.l)}. ${v.f + v.l} ÷ ${v.m} = <strong>${(v.f + v.l) / v.m} bolsas</strong>. As primeiras ${v.f / v.m} pagam os gastos fixos. Só as seguintes geram lucro.`,
  principio: 'Trate o lucro desejado como mais uma conta a pagar.' },
{ id: '3.4-02', tipo: 'escolha', comp: 'estrategia', secao: 'equilibrio',
  enunciado: 'Um produto custa R$ 50 ao cliente e tem custo variável de R$ 30. Com fixos de R$ 10 mil, o equilíbrio é de 500 unidades. Qual destas mudanças, sozinha, mais reduz o ponto de equilíbrio?',
  dica: 'Refaça a divisão para cada opção.',
  ops: [
    { t: 'Reduzir os gastos fixos em 10%.', d: '9.000 ÷ 20 = 450 unidades.', c: 'Ajuda, e não depende da reação do cliente. Mas não é o maior efeito.' },
    { t: 'Reduzir o custo variável em 10%.', d: '10.000 ÷ (50 − 27) = 435 unidades.', c: 'Boa opção se não prejudicar a qualidade que sustenta o preço.' },
    { t: 'Aumentar o preço em 10%.', forte: 1, d: '10.000 ÷ (55 − 30) = 400 unidades. O aumento vai inteiro para a margem.', c: 'É o maior efeito na conta e o mais arriscado na prática. Se as vendas caírem muito, o equilíbrio menor não ajuda.' },
    { t: 'Vender 10% a mais do que hoje.', d: 'Vender mais não muda o ponto de equilíbrio. Afasta você dele.', c: 'O resultado melhora, mas a quantidade necessária para empatar continua 500.' }],
  comp_txt: 'O preço atua diretamente na margem. Por isso, pequenas mudanças nele têm grandes efeitos, nas duas direções.',
  principio: 'Nada mexe tanto no equilíbrio quanto o preço, inclusive quando ele cai.' },
{ id: '3.4-03', tipo: 'escolha', comp: 'analise', secao: 'equilibrio',
  enunciado: 'O café A vende 1.200 xícaras por dia e empata com 1.100. O café B vende 600 e empata com 300. Os dois lucram o mesmo valor. Qual está mais exposto a um mês de chuva que reduza o movimento em 15%?',
  dica: 'Calcule quanto cada um pode perder antes de ter prejuízo.',
  ops: [
    { t: 'O B, pois é menor e tem menos clientes para compensar a perda.', d: 'O tamanho não protege. Importa a distância até o equilíbrio.', c: 'Um empréstimo de emergência iria para quem não precisa dele.' },
    { t: 'Os dois igualmente, pois lucram o mesmo e perdem os mesmos 15%.', d: 'O lucro de hoje é igual, mas a folga não: 8% contra 50%.', c: 'O dono do A seria surpreendido por um prejuízo que o relatório já anunciava.' },
    { t: 'O A, pois sua folga é de cerca de 8%, contra 50% do B.', forte: 1, d: 'Com 15% a menos, A vende 1.020 e fica abaixo de 1.100. B vende 510, bem acima de 300.', c: 'O A precisa agir antes da chuva: reduzir fixos, aumentar a margem ou guardar uma reserva.' },
    { t: 'O A, pois quem vende mais sempre perde mais com a queda.', d: 'A escolha está certa, mas o motivo falharia se o A empatasse com 500 xícaras.', c: 'A regra faria qualquer negócio grande parecer frágil.' }],
  comp_txt: 'Lucro igual não significa risco igual. A margem de segurança mostra a diferença.',
  principio: 'Não pergunte só quanto lucra. Pergunte quanto pode cair.' },
{ id: '3.4-04', tipo: 'escolha', comp: 'mercado', secao: 'preco',
  enunciado: 'Uma fotógrafa calcula que cada ensaio lhe custa R$ 200, incluindo suas horas, e cobra R$ 260, "30% de lucro, um preço justo". Sua agenda está cheia por quatro meses, e clientes dizem que pagariam mais. O que ela não está considerando?',
  dica: 'O que uma fila de quatro meses revela sobre o preço?',
  ops: [
    { t: 'O valor para o cliente, que parece bem acima dos R$ 260.', forte: 1, d: 'O custo indica o piso. A fila e os comentários indicam que o teto está longe.', c: 'Um preço maior reduziria a fila e pagaria por horas melhores. Se o acesso importa para ela, pode reservar algumas datas com valor menor.' },
    { t: 'O custo de oportunidade, que tornaria o ensaio mais caro.', d: 'Pode haver, mas ela já incluiu suas horas. O sinal mais forte vem dos clientes.', c: 'Refazer o custo levaria a outro preço calculado de dentro para fora.' },
    { t: 'Os concorrentes, que talvez cobrem menos de R$ 260.', d: 'Vale conhecê-los, mas a fila mostra que os clientes já a escolheram.', c: 'Ela poderia baixar o preço para competir em uma disputa que está vencendo.' },
    { t: 'Nada, pois um preço justo é o que cobre o custo com 30% a mais.', d: 'Os 30% são uma regra, não uma medida de justiça. Quem não consegue data também é afetado.', c: 'Com o preço atual, quem espera menos não é quem mais precisa, e sim quem ligou primeiro.' }],
  comp_txt: 'Somar uma porcentagem ao custo ignora metade da pergunta: quanto isso vale para quem compra.',
  principio: 'O custo diz por quanto você não pode vender. Não diz quanto vale.' },
{ id: '3.4-05', tipo: 'calculo', comp: 'financeiro', secao: 'preco',
  gera() { const p = sorteia(5, 20) * 10, m = [20, 30, 40][sorteia(0, 2)]; return { p, m, t: 10, c: p * (90 - m) / 100 }; },
  enunciado: v => `Um produto tem custo variável de ${reais(v.c)}. Impostos e taxa de cartão somam ${v.t}% do preço de venda. A loja quer que ${v.m}% do preço fiquem como margem de contribuição. Que preço deve cobrar?`,
  resposta: v => v.p, dica: 'Se 100% é o preço, que porcentagem dele sobra para pagar o custo em reais?',
  erros: [[v => v.c * (100 + v.t + v.m) / 100, 'Você somou as porcentagens ao custo. Elas são calculadas sobre o preço, então é preciso dividir.'], [v => Math.round(v.c / (100 - v.m) * 10000) / 100, 'Você esqueceu os impostos e a taxa.'], [v => Math.round(v.c / (100 - v.t) * 10000) / 100, 'Você esqueceu a margem desejada.'], [v => Math.round(v.c / (v.t + v.m) * 10000) / 100, 'Você dividiu pelas porcentagens somadas. Divida pelo que resta delas.']],
  resolucao: v => `O custo corresponde a 100% − ${v.t}% − ${v.m}% = ${90 - v.m}% do preço. ${reais(v.c)} ÷ ${((90 - v.m) / 100).toLocaleString('pt-BR')} = <strong>${reais(v.p)}</strong>. Confira: impostos e taxa de ${reais(v.p * v.t / 100)}, margem de ${reais(v.p * v.m / 100)} e custo de ${reais(v.c)} somam ${reais(v.p)}.`,
  principio: 'O que é porcentagem do preço se resolve dividindo.' },
{ id: '3.4-06', tipo: 'ordem', comp: 'mercado', secao: 'preco',
  enunciado: 'Você vai definir o preço de um serviço novo. Coloque os passos na ordem mais sensata.',
  dica: 'Do piso ao teto, depois às alternativas, e só então ao teste.',
  itens: [['Calcular o custo variável e o quanto de fixos precisa ser coberto.', 'Dá o piso, abaixo do qual não faz sentido vender.'], ['Entender quanto o problema resolvido vale para o cliente.', 'Dá o teto e revela públicos diferentes.'], ['Ver com que alternativas ele vai comparar.', 'O cliente escolhe entre opções, não entre custos.'], ['Escolher um preço e testar com parte dos clientes.', 'A reação real vale mais do que a melhor estimativa.'], ['Acompanhar vendas e margem e rever o preço.', 'Custos, clientes e concorrentes mudam.']],
  principio: 'Piso, teto, alternativas, teste e revisão.' },
{ id: '3.4-07', tipo: 'escolha', comp: 'mercado', secao: 'limites',
  enunciado: 'Um concorrente baixou o preço em 20%. Sua margem de contribuição é de 30% do preço, e seus gerentes pedem para acompanhar. Qual é a primeira coisa a descobrir?',
  dica: 'Se você baixar 20%, quanto resta da margem? Todos os seus clientes iriam embora se não baixasse?',
  ops: [
    { t: 'Se é possível baixar 25%, para ficar mais barato do que ele.', d: 'Restariam 5 dos 30 pontos de margem. E ele pode baixar de novo.', c: 'Seria o começo de uma disputa em que ganha quem aguenta perder por mais tempo.' },
    { t: 'Se o produto dele é pior, para divulgar isso aos clientes.', d: 'A diferença pode ser um bom argumento, mas não diz quantos clientes estão em risco.', c: 'Falar mal do rival sem conhecer o próprio cliente pode soar como desespero.' },
    { t: 'Se ele vai sustentar o preço, observando por alguns meses.', d: 'É uma informação valiosa, mas esperar parado pode custar os clientes mais sensíveis.', c: 'Você descobriria a resposta dele tarde e nada sobre os seus.' },
    { t: 'Quais clientes trocariam por preço e quanto custaria acompanhar.', forte: 1, d: 'Baixar 20% cortaria dois terços da margem em todas as vendas, inclusive para quem ficaria de qualquer jeito.', c: 'Seria preciso vender o triplo para empatar. Uma oferta só para os mais sensíveis pode custar muito menos.' }],
  comp_txt: 'As outras olham para o concorrente. A mais forte olha para os próprios clientes e para o custo da resposta.',
  principio: 'Antes de baixar para todos, descubra quem pediria.' },
{ id: '3.4-08', tipo: 'escolha', comp: 'estrategia', secao: 'equilibrio',
  enunciado: 'Para lançar um produto de demanda incerta, há duas opções. Fábrica própria: fixos de R$ 90 mil, margem de R$ 30 por unidade. Terceirizar: fixos de R$ 10 mil, margem de R$ 10. As vendas podem ficar entre 1.500 e 6.000. O que os números sugerem?',
  dica: 'Calcule o equilíbrio de cada opção e o ponto em que elas rendem o mesmo.',
  ops: [
    { t: 'Fábrica própria, pois rende três vezes mais por unidade.', d: 'Só depois de 3.000 unidades ela deixa de dar prejuízo, e só passa a ser melhor a partir de 4.000.', c: 'Com 1.500 vendas, a perda seria de R$ 45 mil.' },
    { t: 'Terceirizar no início e reavaliar se as vendas passarem de 4.000.', forte: 1, d: 'Terceirizada, empata com 1.000. As duas se igualam em 4.000: 30 × 4.000 − 90.000 = 10 × 4.000 − 10.000.', c: 'Paga-se menos por unidade para comprar informação. Quando a demanda for conhecida, a fábrica pode ser uma decisão segura.' },
    { t: 'Terceirizar sempre, pois os gastos fixos são menores.', d: 'É mais seguro com poucas vendas. Com 6.000, a fábrica renderia R$ 90 mil, contra R$ 50 mil.', c: 'A empresa deixaria R$ 40 mil por mês na mesa quando o produto desse certo.' },
    { t: 'Fábrica própria, pois a média de 3.750 unidades está acima do equilíbrio.', d: 'Em 3.750, ela lucra R$ 22.500, e a terceirização, R$ 27.500. E a média esconde o risco dos extremos.', c: 'Uma média confortável levaria a um compromisso difícil de desfazer.' }],
  comp_txt: 'Custos fixos altos ampliam ganhos e perdas. A mais forte adia o compromisso até saber de que lado se está.',
  principio: 'Com demanda incerta, prefira começar pelo que dá para desfazer.' },
{ id: '3.4-09', tipo: 'escolha', comp: 'analise', secao: 'equilibrio',
  enunciado: 'Uma loja tem fixos de R$ 30 mil e margem média de 40%. Ela sempre passou do equilíbrio, de R$ 75 mil em vendas. Neste mês, vendeu R$ 90 mil e teve prejuízo. Preços, custos e fixos não mudaram. O que pode explicar?',
  dica: 'A margem de 40% é uma média de quê?',
  ops: [
    { t: 'Erro no registro, pois acima de R$ 75 mil sempre há lucro.', d: 'O valor de R$ 75 mil vale para uma margem média de 40%. Ela pode mudar sem que nenhum preço mude.', c: 'A busca por um erro atrasaria a descoberta de uma mudança nos clientes.' },
    { t: 'Aumento da inadimplência, com clientes que não pagaram.', d: 'Afetaria o caixa e poderia virar perda, mas o enunciado aponta para a relação entre vendas e resultado.', c: 'A loja apertaria a cobrança e veria o mesmo prejuízo no mês seguinte.' },
    { t: 'Os clientes compraram mais itens de margem baixa.', forte: 1, d: 'Com margem média de 30%, o equilíbrio sobe para R$ 100 mil. Vender R$ 90 mil deixa de bastar.', c: 'A loja deve olhar a composição das vendas: uma promoção pode ter puxado os itens errados.' },
    { t: 'Os fixos por unidade aumentaram, porque a loja cresceu.', d: 'Com mais vendas, os fixos por unidade diminuem, não aumentam.', c: 'A explicação levaria a cortar estrutura quando o problema está no que se vende.' }],
  comp_txt: 'O equilíbrio em reais depende de uma margem média. Quando a mistura muda, ele muda junto.',
  principio: 'Vender mais do que não sustenta pode ser pior do que vender menos.' },
{ id: '3.4-10', tipo: 'escrita', comp: 'comunicacao', secao: 'demonstracao',
  enunciado: 'Imagine um pequeno negócio que você abriria. Estime preço, custo variável e gastos fixos, calcule o ponto de equilíbrio e diga se ele parece alcançável. Aponte a estimativa em que você menos confia.',
  referencia: 'Exemplo: uma banca de sucos. Preço de R$ 10. Fruta, copo e taxa de cartão somam R$ 4. A margem é de R$ 6. Os fixos seriam de R$ 3 mil: aluguel do ponto, energia e um ajudante de meio período. O equilíbrio é de 500 sucos por mês, ou cerca de 20 por dia em 25 dias. Parece possível em uma rua movimentada. Não incluí meu próprio trabalho: se eu quiser ganhar R$ 2.400, preciso de 900 sucos, 36 por dia, e já não tenho tanta certeza. A estimativa mais fraca é o movimento. Eu contaria as pessoas que passam no ponto durante uma semana antes de alugar.',
  criterios: ['Calculou a margem por unidade.', 'Chegou a um ponto de equilíbrio coerente com os números.', 'Transformou o resultado em algo observável, como vendas por dia.', 'Lembrou do próprio trabalho ou de outro custo esquecido.', 'Apontou a suposição mais fraca e como testá-la.'],
  principio: 'Transforme o equilíbrio em vendas por dia. É aí que a ideia encontra a calçada.' },
{ id: '3.4-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'limites', unidade_resp: 'unidades', rotulo: 'Sua resposta, em unidades por mês',
  gera() { const n = sorteia(2, 6) * 5, d = [5, 10][sorteia(0, 1)], k = sorteia(2, 6) * 20, c = sorteia(20, 50); return { d, c, p: c + n + d, q: k * n / 5, n }; },
  enunciado: v => `Uma loja vende ${v.q} unidades por mês a ${reais(v.p)}, com custo variável de ${reais(v.c)}. Ela pretende baixar o preço em ${reais(v.d)}. Quantas unidades precisará vender por mês para manter a mesma margem de contribuição total?`,
  resposta: v => v.q * (v.n + v.d) / v.n, dica: 'Calcule a margem total de hoje. Depois veja quantas margens menores são necessárias para igualá-la.',
  erros: [[v => Math.ceil(v.q * v.p / (v.p - v.d)), 'Você manteve a receita, não a margem. O custo de cada unidade continua o mesmo.'], [v => v.q, 'Com a mesma quantidade e uma margem menor, o total cai.'], [v => v.q * v.d / v.n, 'Essas são as unidades a mais. A pergunta pede o total.']],
  resolucao: v => { const t = v.q * (v.n + v.d), r = t / v.n; return `Hoje: ${v.q} × ${v.n + v.d} = ${reais(t)}. A nova margem é de ${reais(v.n)}. ${t} ÷ ${v.n} = <strong>${r} unidades</strong>. O preço cairia ${(v.d / v.p * 100).toLocaleString('pt-BR', { maximumFractionDigits: 0 })}%, e as vendas precisariam subir ${((r / v.q - 1) * 100).toLocaleString('pt-BR', { maximumFractionDigits: 0 })}% só para empatar.`; },
  principio: 'Antes de dar um desconto, calcule quanto ele precisa trazer.' },
{ id: '3.4-O2', oraculo: 1, liga: ['1.4', '3.4'], tipo: 'escolha', comp: 'analise', secao: 'preco',
  enunciado: 'Depois de uma enchente, falta água potável em uma cidade. Um mercado tem 500 galões, que custaram R$ 8 e eram vendidos a R$ 12. O gerente percebe que venderia todos a R$ 60. Suponha que não haja lei sobre o caso. Qual análise é a mais completa?',
  dica: 'Quem conseguiria água em cada situação? E o que faria com que mais água chegasse?',
  ops: [
    { t: 'Cobrar R$ 60, pois o preço deve refletir a procura do momento.', d: 'Descreve o que o mercado permite e tem um argumento: preços altos atraem oferta. Mas ignora quem ficaria sem algo essencial.', c: 'A água iria para quem pode pagar, não para quem mais precisa. E a cidade se lembraria disso.' },
    { t: 'Cobrar R$ 12, sem limite, pois lucrar com tragédias é errado.', d: 'Cuida do preço, mas não da distribuição. Os primeiros da fila poderiam levar dez galões cada.', c: 'A água acabaria em uma hora, e alguém poderia revendê-la a R$ 60 na esquina.' },
    { t: 'Doar todos os galões, pois ninguém deveria pagar por água em uma situação dessas.', d: 'É generoso e pode ser a escolha do mercado. Mas não resolve como distribuir nem como repor.', c: 'Sem critério de entrega, o problema da fila continua. Sem receita, pode faltar dinheiro para o próximo caminhão.' },
    { t: 'Pesar acesso e reposição: preço moderado, limite por família e aviso claro.', forte: 1, d: 'O preço cobre o custo de trazer mais. O limite espalha o acesso. A explicação preserva a confiança.', c: 'Pessoas sérias discordam sobre o preço exato. A análise mostra o que cada escolha sacrifica, e isso pode ser dito aos clientes.' }],
  comp_txt: 'O preço, da unidade 3.4, divide o que há e atrai mais. A ética, da 1.4, pergunta quem fica sem e se conseguimos explicar isso.',
  principio: 'O preço que o mercado aceita e o preço que você consegue defender podem ser diferentes.' },
{ id: '3.4-O3', oraculo: 1, liga: ['2.3', '3.4'], tipo: 'escolha', comp: 'financeiro', secao: 'limites',
  enunciado: 'Uma loja lucra 8% em vendas à vista. Para vender mais, oferece o mesmo preço em seis parcelas mensais, "sem acréscimo". O dinheiro custa à loja 3% ao mês. O que acontece com o lucro das vendas parceladas?',
  dica: 'Quanto valem hoje seis parcelas de R$ 100, a 3% ao mês?',
  ops: [
    { t: 'Some: em valor de hoje, a loja recebe quase 10% a menos.', forte: 1, d: 'Seis parcelas de R$ 100 equivalem a R$ 542, não a R$ 600. A perda de 9,7% é maior do que o lucro de 8%.', c: 'A loja pode incluir o prazo no preço e dar desconto à vista, reduzir as parcelas ou aceitar a perda para atrair clientes, sabendo quanto custa.' },
    { t: 'Fica igual, pois o cliente paga exatamente o mesmo total.', d: 'O total em reais é igual, mas em datas diferentes. O valor não é.', c: 'A loja veria o lucro no relatório e a falta de dinheiro no banco.' },
    { t: 'Cai 18%, pois são seis meses a 3% cada um.', d: 'Só a última parcela espera seis meses. Em média, a espera é de três meses e meio.', c: 'O exagero faria a loja abandonar o parcelamento, quando bastaria ajustar o preço.' },
    { t: 'Aumenta, pois as vendas parceladas atraem mais clientes.', d: 'Podem atrair, mas cada venda dessas perde dinheiro. Mais delas pioram o resultado.', c: 'O sucesso da promoção seria a causa do prejuízo.' }],
  comp_txt: 'O valor presente, da unidade 2.3, revela um custo que a formação de preço, da 3.4, precisa incluir.',
  principio: 'Prazo é um produto. Se você não cobra por ele, está dando de presente.' },
{ id: '3.4-O4', oraculo: 1, liga: ['3.2', '3.4'], tipo: 'escolha', comp: 'financeiro', secao: 'limites',
  enunciado: 'Uma oficina tem gastos fixos de R$ 10 mil, que incluem R$ 3 mil de depreciação. Paga também R$ 4 mil por mês para devolver um empréstimo. Neste mês, vendeu exatamente no ponto de equilíbrio, tudo à vista. O que aconteceu com o caixa?',
  dica: 'O que entra na conta do equilíbrio sem sair do caixa? E o que sai do caixa sem entrar na conta?',
  ops: [
    { t: 'Ficou igual, pois no equilíbrio não há lucro nem prejuízo.', d: 'O lucro é zero, mas lucro e caixa medem coisas diferentes.', c: 'O dono não entenderia por que o saldo mudou em um mês "neutro".' },
    { t: 'Aumentou R$ 3 mil, pois a depreciação não sai da conta.', d: 'Você viu metade da história. Falta a parcela do empréstimo.', c: 'O dono contaria com um dinheiro que já foi para o banco.' },
    { t: 'Diminuiu R$ 1 mil, pela diferença entre a parcela e a depreciação.', forte: 1, d: '+ 3 mil de depreciação, que não saiu, e − 4 mil de empréstimo, que saiu sem ser despesa.', c: 'Para o caixa empatar, a oficina precisa vender acima do equilíbrio, até ganhar mais R$ 1 mil de margem.' },
    { t: 'Diminuiu R$ 4 mil, que é o valor da parcela mensal paga pelo empréstimo.', d: 'A parcela saiu, mas parte foi compensada pela depreciação, que reduziu o lucro sem gastar dinheiro.', c: 'O susto poderia levar a cortes maiores do que o necessário.' }],
  comp_txt: 'O equilíbrio, da unidade 3.4, trata do resultado. A 3.2 ensina a passar dele para o caixa.',
  principio: 'Empatar no resultado não garante empatar no banco.' }
]});
Object.assign(CONTEUDO, { glossario: CONTEUDO.glossario.concat([
  ['Ativo', 'O que a empresa controla e deve trazer benefícios, como dinheiro, estoque e máquinas.'],
  ['Balanço patrimonial', 'Relatório que mostra, em uma data, o que a empresa tem, o que deve e o que sobra para os sócios.'],
  ['Circulante', 'Parte do balanço que, em geral, vira dinheiro ou vence em até um ano.'],
  ['Custo fixo', 'Gasto que não muda com a quantidade vendida, dentro de certa faixa.'],
  ['Custo variável', 'Gasto que acompanha a quantidade produzida ou vendida.'],
  ['Depreciação', 'Registro do desgaste de um bem ao longo do tempo. Reduz o lucro sem tirar dinheiro do caixa no período.'],
  ['CPC 51', 'Norma que organiza a DRE em categorias e exige subtotais padronizados. Vale para períodos iniciados a partir de 1º de janeiro de 2027.'],
  ['DRE', 'Demonstração do Resultado do Exercício. Mostra como a receita de um período se transformou em lucro ou prejuízo.'],
  ['Lucro operacional', 'Resultado do negócio em si, antes de investimentos, financiamento e tributos sobre o lucro. No CPC 51, inclui tudo o que não cabe nas outras categorias.'],
  ['Fluxo de caixa', 'Entradas e saídas de dinheiro em um período.'],
  ['Margem de contribuição', 'O que sobra de uma venda, depois dos custos e despesas variáveis, para pagar os fixos e formar o lucro.'],
  ['Margem de segurança', 'Quanto as vendas podem cair antes de surgir prejuízo.'],
  ['Markup', 'Acréscimo aplicado sobre o custo para chegar ao preço. É diferente da margem, que é calculada sobre o preço.'],
  ['Passivo', 'O que a empresa deve a outros, como fornecedores, funcionários e bancos.'],
  ['Patrimônio líquido', 'Ativo menos passivo. A parte que cabe aos sócios, segundo os registros.'],
  ['Ponto de equilíbrio', 'Quantidade ou valor de vendas em que não há lucro nem prejuízo.'],
  ['Rateio', 'Divisão de um gasto comum entre produtos ou setores, segundo uma regra escolhida.'],
  ['Regime de competência', 'Forma de registrar receitas e despesas quando ocorrem, não quando são pagas.']
]).sort((a, b) => a[0].localeCompare(b[0], 'pt-BR')) });
