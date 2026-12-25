CONTEUDO.unidades.push({
id: '8.3', titulo: 'Estoques e logística', modulo: 8, revisado: '24/12/2026',
objetivos: ['Explicar para que serve um estoque e quanto ele custa.', 'Decidir quando pedir e quanto pedir.', 'Reconhecer como pequenas oscilações crescem ao longo de uma cadeia.'],
abertura: {
  enunciado: 'Uma loja vende 20 sacos de ração por dia. O fornecedor leva 5 dias para entregar. O dono faz um novo pedido quando restam 50 sacos. Quase todo mês, falta ração por alguns dias. O que mudar?',
  ops: [
    { t: 'Pedir uma quantidade maior de cada vez.', r: 'A falta demoraria mais a acontecer, mas aconteceria. O problema não é o tamanho do pedido. É que ele sai tarde demais.' },
    { t: 'Fazer o pedido mais cedo, com mais sacos na loja.', r: 'É isso. Durante a entrega, saem 100 sacos, e só havia 50. A demonstração calcula em que momento pedir, com uma reserva para as semanas agitadas.' },
    { t: 'Trocar de fornecedor por um que entregue mais rápido.', r: 'Ajudaria. Mas 5 dias não são um problema se forem previsíveis e se o pedido for feito a tempo. E um fornecedor rápido que falha é pior.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>A ração não falta porque se vende muito. Falta por quê?</p><!--ABERTURA-->` },
{ id: 'porque', t: 'Por que guardar?', h: `
<p>Estoque é uma resposta a um desencontro. Guarda-se porque o que chega e o que sai não combinam no tempo nem na quantidade:</p>
<ul>
<li><strong>A entrega demora,</strong> e os clientes não esperam.</li>
<li><strong>A procura varia,</strong> e ninguém sabe quanto venderá amanhã.</li>
<li><strong>Compra-se em lotes,</strong> porque cada pedido tem um custo.</li>
<li><strong>Há temporadas:</strong> o panetone é feito antes do Natal.</li></ul>
<h3>Os dois lados do custo</h3>
<table><thead><tr><th>Ter demais custa</th><th>Ter de menos custa</th></tr></thead><tbody>
<tr><td>Dinheiro parado, que poderia render em outro lugar</td><td>A venda perdida</td></tr>
<tr><td>Espaço, seguro e manuseio</td><td>O cliente que descobre o concorrente</td></tr>
<tr><td>Produto que vence, quebra ou sai de moda</td><td>Compras de urgência, mais caras</td></tr></tbody></table>
<p>Quem cuida do caixa vê o lado esquerdo. Quem cuida das vendas vê o direito. Uma boa decisão põe os dois na mesma conta.</p>
<h3>Nem tudo merece a mesma atenção</h3>
<p>Em muitas lojas, poucos produtos respondem pela maior parte do valor vendido. A <strong>curva ABC</strong> os separa: os itens A são acompanhados todos os dias, os B, toda semana, e os C, com uma regra simples. Só cuidado: um parafuso de R$ 0,50 pode ser um item C e parar uma máquina inteira.</p>
<p class="pense"><strong>Pense:</strong> o que você guarda em casa em excesso? E o que sempre acaba? As duas coisas têm o mesmo motivo?</p>` },
{ id: 'quando', t: 'Quando pedir e quanto pedir', h: `
<p>São duas perguntas diferentes, e quase todo problema de estoque nasce de confundi-las.</p>
<h3>Quando: o ponto de pedido</h3>
<p>Peça quando o que resta for suficiente para atravessar a espera, com uma reserva:</p>
<div class="conta"><p>Ponto de pedido = venda por dia × dias de entrega + estoque de segurança</p></div>
<p>O <strong>estoque de segurança</strong> cobre o que foge da média: uma semana mais forte ou um caminhão atrasado. Quanto mais <strong>variam</strong> as vendas e a entrega, maior ele precisa ser. É por isso que a unidade 2.4 disse que a variação obriga a guardar mais. Um fornecedor que sempre leva 5 dias exige menos reserva do que um que leva 3 em média, e às vezes 9.</p>
<h3>Quanto: o tamanho do lote</h3>
<p>Pedidos grandes são poucos, e economizam frete e trabalho. Mas enchem o depósito. Pedidos pequenos fazem o contrário. Em 1913, Ford Harris mostrou que existe um ponto de equilíbrio entre os dois custos, o <strong>lote econômico</strong>.</p>
<p>Há uma lição mais útil do que a fórmula: perto desse ponto, a curva do custo é <strong>quase plana</strong>. Errar um pouco o tamanho custa pouco. Errar muito custa muito. Não vale a pena discutir se o melhor é 190 ou 210.</p>` },
{ id: 'cadeia', t: 'Do fornecedor ao cliente', h: `
<p><strong>Logística</strong> é fazer a coisa certa chegar ao lugar certo, na hora combinada, a um custo que se possa pagar. Transporte rápido e caro permite guardar pouco. Transporte lento e barato exige guardar mais. Por isso, a conta deve incluir o frete <strong>e</strong> o estoque.</p>
<h3>Um chicote na cadeia</h3>
<p>Imagine que as vendas de uma loja sobem 5%. Com medo de faltar, a loja pede 10% a mais. O distribuidor vê esses 10%, imagina uma tendência e pede 20%. A fábrica compra matéria-prima para 40%. Então, as vendas voltam ao normal, e todos param de pedir ao mesmo tempo.</p>
<p>É o <strong>efeito chicote</strong>: um pequeno movimento na mão vira um grande movimento na ponta. Em 1997, Hau Lee, V. Padmanabhan e Seungjin Whang apontaram quatro causas:</p>
<ol>
<li>cada um refaz a previsão a partir dos pedidos, e não das vendas reais;</li>
<li>os pedidos são juntados em lotes grandes;</li>
<li>promoções fazem todos comprarem adiantado;</li>
<li>quando falta produto, cada um pede mais do que precisa.</li></ol>
<p>Repare que ninguém errou sozinho. Cada decisão era sensata para quem a tomou. O remédio mais simples é compartilhar a venda real com a cadeia toda.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p><strong>Quando pedir.</strong> Saem 20 sacos por dia, e a entrega leva 5 dias: 100 sacos. Nas semanas fortes, a loja vende até 28 por dia, ou 40 a mais no período. O ponto de pedido é 100 + 40 = <strong>140 sacos</strong>. O dono pedia com 50.</p>
<p><strong>Quanto pedir.</strong> A loja vende 600 sacos por mês. Cada pedido custa R$ 100 em frete e conferência. Guardar um saco por um mês custa R$ 3, entre dinheiro parado, espaço e perdas. Os números foram criados para o exemplo.</p>
<table><thead><tr><th>Tamanho do pedido</th><th>Pedidos por mês</th><th>Custo dos pedidos</th><th>Estoque médio</th><th>Custo de guardar</th><th>Total</th></tr></thead><tbody>
<tr><td>100</td><td>6</td><td>R$ 600</td><td>50</td><td>R$ 150</td><td>R$ 750</td></tr>
<tr><td><strong>200</strong></td><td>3</td><td>R$ 300</td><td>100</td><td>R$ 300</td><td><strong>R$ 600</strong></td></tr>
<tr><td>300</td><td>2</td><td>R$ 200</td><td>150</td><td>R$ 450</td><td>R$ 650</td></tr>
<tr><td>600</td><td>1</td><td>R$ 100</td><td>300</td><td>R$ 900</td><td>R$ 1.000</td></tr></tbody></table>
<figure><svg viewBox="0 0 520 260" class="graf" role="img" aria-label="Custo total por mês conforme o tamanho do pedido: cai até 200 sacos, com R$ 600, fica quase igual até 300 e depois sobe até R$ 1.000 com 600 sacos.">
<path class="eixo" d="M60 10V210H470"/><path class="guia" d="M193 128V210"/><path class="l1" d="M106.7 29.0L113.3 54.2L120.0 72.9L126.7 87.0L133.3 97.8L140.0 106.1L146.7 112.6L156.7 119.5L166.7 123.9L176.7 126.5L186.7 127.8L196.7 128.0L206.7 127.3L216.7 125.9L226.7 123.9L236.7 121.5L246.7 118.6L256.7 115.5L266.7 112.0L276.7 108.3L286.7 104.4L296.7 100.3L306.7 96.0L316.7 91.6L326.7 87.0L336.7 82.3L346.7 77.6L356.7 72.7L366.7 67.8L376.7 62.7L386.7 57.6L396.7 52.5L406.7 47.3L416.7 42.0L426.7 36.7L436.7 31.3L446.7 25.9L456.7 20.5L460.0 18.7"/><circle class="pt" cx="193" cy="128" r="6"/>
<text class="t2" x="193" y="112" text-anchor="middle">R$ 600</text><text x="478" y="66" text-anchor="end">R$ 1.000</text><text x="138" y="84">R$ 750</text>
<text x="127" y="232" text-anchor="middle">100</text><text x="193" y="232" text-anchor="middle">200</text><text x="260" y="232" text-anchor="middle">300</text><text x="460" y="232" text-anchor="middle">600</text><text x="260" y="254" text-anchor="middle">Sacos por pedido</text></svg><figcaption>Entre 150 e 270 sacos, o custo quase não muda. Longe dali, muda bastante.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>Por que o estoque médio é metade do pedido?</strong> Ele chega cheio e vai a zero. Em média, está pela metade. A reserva de segurança fica por baixo, sempre.</li>
<li><strong>Quanto custa a reserva?</strong> 40 sacos × R$ 3 = R$ 120 por mês. É o preço de não faltar.</li>
<li><strong>Vale a pena?</strong> Se faltassem 40 sacos por mês, a R$ 15 de margem, seriam R$ 600 perdidos, sem contar quem não volta.</li>
<li><strong>E se o fornecedor der 10% de desconto a partir de 600?</strong> Refaça a conta com o desconto. Em um produto de R$ 80, seriam R$ 4.800 por mês, muito mais do que os R$ 400 a mais de custo. Mas verifique a validade e o caixa.</li>
<li><strong>O que ainda é suposição?</strong> Os 28 por dia. São o maior movimento que o dono lembra. Os registros dos últimos meses diriam melhor.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>As fórmulas supõem vendas estáveis.</strong> Para moda, flores ou peixe, a decisão é outra: compra-se uma vez, e o que sobra se perde.</li>
<li><strong>O custo de faltar é invisível.</strong> Ninguém registra a venda que não aconteceu.</li>
<li><strong>Estoque zero também é frágil.</strong> Economiza até o dia em que o caminhão não chega.</li>
<li><strong>O sistema pode estar errado.</strong> Conte as prateleiras de vez em quando.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Resolver faltas aumentando tudo, em vez de olhar o item que falta.</li>
<li>Usar a média de vendas sem pensar na variação.</li>
<li>Comprar muito por causa de um desconto e pagar em espaço e validade.</li>
<li>Adivinhar a procura pelos pedidos, e não pelas vendas.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: o que define o ponto de pedido? Por que o tamanho exato do lote importa pouco? O que causa o efeito chicote?</p>
<details><summary>Conferir</summary><ul>
<li>A venda durante a espera, mais uma reserva para o que foge da média.</li>
<li>Porque, perto do melhor ponto, a curva do custo é quase plana.</li>
<li>Previsões feitas sobre pedidos, lotes grandes, promoções e pedidos exagerados na falta.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Estatística (2.4):</strong> a variação que obriga a ter reserva.</li>
<li><strong>Capital de giro (4.1):</strong> o dinheiro que dorme na prateleira.</li>
<li><strong>Canais (7.2):</strong> quem guarda o produto até o cliente chegar.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>ABBAS, Azim; GOOSHEH, Seyed (org.). <em>Fundamentals of Operations Management</em>. Fanshawe College Pressbooks, 2024. Os capítulos 7 e 8 tratam de cadeias de suprimento e estoques. Gratuito, em inglês.</li>
<li>HARRIS, Ford W. How Many Parts to Make at Once. <em>Operations Research</em>, v. 38, n. 6, p. 947-950, 1990. É a reedição do artigo de 1913.</li>
<li>LEE, Hau L.; PADMANABHAN, V.; WHANG, Seungjin. The Bullwhip Effect in Supply Chains. <em>Sloan Management Review</em>, primavera de 1997, p. 93-102.</li></ul>` }
],
exercicios: [
{ id: '8.3-01', tipo: 'escolha', comp: 'operacoes', secao: 'quando',
  enunciado: 'Dois fornecedores vendem o mesmo tecido pelo mesmo preço. O A entrega em 8 dias, sempre. O B entrega em 5 dias em média, mas às vezes em 2, às vezes em 14. Uma confecção não pode parar. Qual exige menos estoque de segurança?',
  dica: 'Para qual prazo você precisa se preparar em cada caso?',
  ops: [
    { t: 'O B, pois a média de 5 dias é menor do que 8.', d: 'A média é menor, mas a reserva precisa cobrir os 14, e não os 5.', c: 'A confecção guardaria tecido para 5 dias e pararia no dia 6.' },
    { t: 'Os dois igual, pois vendem o mesmo tecido ao mesmo preço.', d: 'O preço é igual. A certeza, não.', c: 'A escolha seria feita no cara ou coroa, e a parada, também.' },
    { t: 'O A: um prazo mais longo e certo pede uma reserva pequena.', forte: 1, d: 'A segurança cobre a surpresa, não a espera. Com A, basta pedir 8 dias antes.', c: 'O B exigiria uma reserva para cobrir uns 9 dias além da média. Se ele cobrasse menos, haveria uma conta a fazer.' },
    { t: 'O B, desde que se peça sempre com dois dias de antecedência.', d: 'Dois dias a mais cobrem 7. E os 14?', c: 'Funcionaria quase sempre, e o "quase" pararia a fábrica.' }],
  comp_txt: 'A média diz quando costuma chegar. A variação diz quanto você precisa guardar.',
  principio: 'Previsível e lento pode custar menos do que rápido e incerto.' },
{ id: '8.3-02', tipo: 'escolha', comp: 'financeiro', secao: 'porque',
  enunciado: 'Um lojista compra 12 meses de papel higiênico porque o fornecedor deu 5% de desconto. Ele paga 2% ao mês em um empréstimo para manter a loja. O depósito ficou cheio, e parte da mercadoria nova dorme no corredor. Como avaliar a compra?',
  dica: 'Em média, por quantos meses o dinheiro ficará parado? Quanto isso custa?',
  ops: [
    { t: 'Foi ótima, pois 5% de desconto é dinheiro garantido.', d: 'É garantido uma vez. O custo de guardar acontece todos os meses.', c: 'Ele repetiria a compra com outros produtos, até faltar corredor.' },
    { t: 'Foi ruim: o dinheiro parado custa mais do que o desconto.', forte: 1, d: 'O estoque dura 12 meses e fica, em média, 6 na prateleira. A 2% ao mês, são cerca de 12%, contra 5% ganhos.', c: 'E ainda faltam o espaço e as perdas. Um pedido de dois meses, com um desconto menor, provavelmente renderia mais.' },
    { t: 'Foi neutra, pois papel higiênico não estraga e será vendido.', d: 'Será vendido, sim. Mas o empréstimo cobra juros enquanto isso.', c: 'O custo apareceria nos juros, e ninguém o ligaria ao papel.' },
    { t: 'Só dá para saber no fim do ano, quando tudo for vendido.', d: 'Dá para calcular agora. No fim do ano, só haveria a confirmação.', c: 'Ele descobriria tarde algo que cabia em uma linha de conta.' }],
  comp_txt: 'O desconto vem impresso na nota. O custo de guardar não vem impresso em lugar nenhum.',
  principio: 'Compare o desconto com o custo do tempo que a mercadoria vai dormir.' },
{ id: '8.3-03', tipo: 'calculo', comp: 'operacoes', secao: 'quando', unidade_resp: 'unidades', rotulo: 'Sua resposta, em unidades',
  gera() { const d = sorteia(5, 30), l = sorteia(3, 10); return { d, l, s: sorteia(1, 5) * 10 }; },
  enunciado: v => `Uma farmácia vende ${v.d} unidades de um protetor solar por dia. O distribuidor entrega em ${v.l} dias. A farmacêutica quer uma reserva de ${v.s} unidades para imprevistos. Com quantas unidades na prateleira ela deve fazer o novo pedido?`,
  resposta: v => v.d * v.l + v.s, dica: 'Quanto será vendido até a entrega chegar? E a reserva?',
  erros: [[v => v.d * v.l, 'Isso cobre a espera, mas não os imprevistos. Some a reserva.'], [v => v.d * v.l - v.s, 'A reserva se soma: ela existe para sobrar.'], [v => v.s, 'Se ela esperar chegar à reserva, faltará produto antes da entrega.'], [v => v.d + v.l + v.s, 'A venda por dia multiplica os dias de espera.']],
  resolucao: v => `Durante a entrega: ${v.d} × ${v.l} = ${v.d * v.l}. Mais a reserva: ${v.d * v.l} + ${v.s} = <strong>${v.d * v.l + v.s}</strong>. Se tudo correr na média, a entrega chega quando restam ${v.s}. Quanto pedir é outra pergunta, e a resposta não muda este número.`,
  principio: 'Peça quando ainda há o bastante para esperar.' },
{ id: '8.3-04', tipo: 'escolha', comp: 'analise', secao: 'porque',
  enunciado: 'Uma livraria tem R$ 200 mil em estoque, e os clientes reclamam que nunca há o livro que procuram. O gerente pede mais R$ 50 mil para comprar livros. O que verificar primeiro?',
  dica: 'Dá para ter muito e faltar ao mesmo tempo?',
  ops: [
    { t: 'Se o banco aceita emprestar os R$ 50 mil a juros baixos.', d: 'Resolve como pagar antes de saber o que comprar.', c: 'A livraria teria R$ 250 mil em livros e as mesmas reclamações.' },
    { t: 'Se há espaço nas estantes para receber mais títulos.', d: 'É um cuidado prático que supõe que faltam livros. Talvez faltem os certos.', c: 'As estantes novas ficariam cheias do que não se vende.' },
    { t: 'Que livros estão parados há mais de um ano e quais acabam logo.', forte: 1, d: 'O dinheiro pode já estar na loja, nas prateleiras erradas. Muito de uns e nada de outros dá exatamente esse resultado.', c: 'Uma liquidação dos parados pode pagar a compra dos que faltam, sem dinheiro novo. E a regra de compra precisa mudar, ou tudo se repete.' },
    { t: 'Se as outras livrarias da cidade têm um estoque maior.', d: 'O tamanho do estoque dos outros não diz o que falta neste.', c: 'Ele copiaria o total e manteria a mistura.' }],
  comp_txt: 'O total está certo ou até sobrando. A mistura é que está errada.',
  principio: 'Falta e excesso convivem na mesma prateleira. Olhe item por item.' },
{ id: '8.3-05', tipo: 'escolha', comp: 'estrategia', secao: 'cadeia',
  enunciado: 'As vendas de um chocolate nas lojas são quase constantes. Mesmo assim, a fábrica recebe pedidos que vão de 200 a 1.400 caixas por semana. O diretor quer um programa melhor para prever os pedidos. O que você sugeriria?',
  dica: 'O que varia: o consumo ou os pedidos?',
  ops: [
    { t: 'Pedir às lojas os dados de venda e produzir a partir deles.', forte: 1, d: 'O consumo é estável. O que oscila é criado no caminho: lotes, promoções e medo de faltar.', c: 'Com a venda real, a fábrica pode combinar entregas menores e mais regulares. As promoções da própria fábrica também merecem um exame.' },
    { t: 'Comprar o programa, pois a variação é grande demais.', d: 'Ele tentaria prever um barulho que a própria cadeia produz.', c: 'A fábrica gastaria com matemática o que uma planilha compartilhada resolveria.' },
    { t: 'Manter 1.400 caixas prontas, para nunca faltar nada.', d: 'Protege as vendas e guarda chocolate que talvez vença.', c: 'O custo de um problema de informação seria pago em espaço.' },
    { t: 'Limitar os pedidos das lojas a 600 caixas por semana.', d: 'Quando se limita, muitos pedem mais do que precisam, para receber o bastante.', c: 'A distorção que já existe ganharia um novo motivo.' }],
  comp_txt: 'Um programa melhor preveria o eco. O dado das lojas é a voz.',
  principio: 'Não preveja o que você pode simplesmente perguntar.' },
{ id: '8.3-06', tipo: 'ordem', comp: 'operacoes', secao: 'quando',
  enunciado: 'Uma loja de ferragens com 3 mil itens vive com faltas e sobras. Coloque os passos na ordem mais sensata.',
  dica: 'Não dá para cuidar de 3 mil itens do mesmo jeito.',
  itens: [['Contar o que há e corrigir o sistema.', 'Uma decisão certa sobre um número errado dá errado.'], ['Separar os itens pelo valor que vendem e pelo estrago se faltarem.', 'Mostra onde a atenção rende mais.'], ['Medir venda, variação e prazo dos mais importantes.', 'São os dados do ponto de pedido.'], ['Definir quando e quanto pedir de cada grupo.', 'Regras simples para os muitos, cuidado para os poucos.'], ['Acompanhar faltas e sobras e ajustar as regras.', 'As vendas mudam, e a regra de ontem envelhece.']],
  principio: 'Conte, separe, meça, defina regras e revise.' },
{ id: '8.3-07', tipo: 'calculo', comp: 'financeiro', secao: 'demonstracao',
  gera() { const n = sorteia(2, 6), q = sorteia(2, 10) * 50; return { n, q, d: n * q, s: sorteia(3, 12) * 10, h: sorteia(1, 4) }; },
  enunciado: v => `Uma loja vende ${v.d.toLocaleString('pt-BR')} unidades por mês e pede ${v.q} de cada vez. Cada pedido custa ${reais(v.s)}. Guardar uma unidade por um mês custa ${reais(v.h)}. O estoque chega com ${v.q} e vai até zero, sem reserva. Qual é o custo mensal de pedir e de guardar, somados?`,
  resposta: v => v.n * v.s + v.q / 2 * v.h, dica: 'Quantos pedidos por mês? Qual é o estoque médio entre uma entrega e outra?',
  erros: [[v => v.n * v.s + v.q * v.h, 'O estoque não fica cheio o mês todo. Em média, está pela metade.'], [v => v.n * v.s, 'Esse é só o custo dos pedidos.'], [v => v.q / 2 * v.h, 'Esse é só o custo de guardar.'], [v => v.s + v.q / 2 * v.h, 'Você contou um só pedido. São vários por mês.']],
  resolucao: v => { const a = v.n * v.s, b = v.q / 2 * v.h; return `Pedidos: ${v.d.toLocaleString('pt-BR')} ÷ ${v.q} = ${v.n}, a ${reais(v.s)}: ${reais(a)}. Estoque médio: ${v.q / 2}, a ${reais(v.h)}: ${reais(b)}. Total: <strong>${reais(a + b)}</strong>. ${a > b * 1.3 ? 'Pedir custa mais do que guardar: vale testar pedidos maiores.' : b > a * 1.3 ? 'Guardar custa mais do que pedir: vale testar pedidos menores.' : 'Os dois custos estão próximos, sinal de que o tamanho do pedido está perto do melhor.'}`; },
  principio: 'Quando pedir e guardar custam parecido, o lote está perto do certo.' },
{ id: '8.3-08', tipo: 'escolha', comp: 'estrategia', secao: 'cadeia',
  enunciado: 'Uma marca de roupas pode importar por navio, em 60 dias, a R$ 4 por peça, ou por avião, em 5 dias, a R$ 14. O gerente de transporte escolheu o navio: "Economizamos R$ 10 por peça". O que ele pode não ter visto?',
  dica: 'O que a marca precisa decidir 60 dias antes, e quanto custa errar?',
  ops: [
    { t: 'Que o navio polui menos do que o avião por peça levada.', d: 'É verdade em geral, e reforça a escolha dele. Não aponta o que faltou na conta.', c: 'A decisão ganharia mais um motivo, sem ser examinada.' },
    { t: 'Que R$ 4 pode subir, pois o frete marítimo varia bastante.', d: 'É um risco real, mas o avião também varia, e a diferença é grande.', c: 'Ele negociaria melhor o frete de uma decisão incompleta.' },
    { t: 'Que o avião impressiona os clientes, e o navio, não.', d: 'O cliente não sabe como a roupa chegou. Sabe se há o tamanho dele.', c: 'A discussão iria para a imagem, e o custo ficaria escondido.' },
    { t: 'O custo de adivinhar a moda dois meses antes e guardar mais.', forte: 1, d: 'Com 60 dias, erra-se mais a quantidade: sobra o que não vendeu, e falta o que fez sucesso.', c: 'Um caminho comum é misturar: o básico, previsível, por navio, e as novidades por avião, em pequenas remessas, conforme as vendas.' }],
  comp_txt: 'Ele otimizou a linha "frete". A empresa paga também as linhas "encalhe" e "falta".',
  principio: 'O frete barato pode sair caro na prateleira. Some os dois.' },
{ id: '8.3-09', tipo: 'escolha', comp: 'operacoes', secao: 'limites',
  enunciado: 'Um hospital quer reduzir estoques. Uma planilha mostra que um antídoto raro foi usado uma vez em dois anos. Ele vence a cada 18 meses e custa R$ 3 mil. O analista sugere: "Item C, giro quase nulo. Eliminar". O que você diria?',
  dica: 'O que acontece no dia em que alguém precisar?',
  ops: [
    { t: 'Que a planilha está certa, pois o custo é alto e o uso, raro.', d: 'Olha quanto se usa, e não quanto custa faltar.', c: 'O hospital pouparia R$ 2 mil por ano e aceitaria perder uma vida.' },
    { t: 'Que o custo de faltar pesa mais aqui do que o giro.', forte: 1, d: 'O giro serve para camisetas. Para um antídoto, a pergunta é o que acontece sem ele, e em quanto tempo dá para consegui-lo.', c: 'Talvez hospitais próximos possam dividir o custo de manter um, se ele chegar em minutos. Essa é uma boa economia. Eliminar, não.' },
    { t: 'Que deveriam manter o dobro, por segurança.', d: 'Mais segurança do que o necessário também custa, e o segundo venceria junto com o primeiro.', c: 'O hospital jogaria fora duas doses a cada 18 meses.' },
    { t: 'Que basta comprar quando aparecer um paciente.', d: 'Só se o prazo de entrega for menor do que o tempo que o paciente tem.', c: 'O pedido chegaria com a nota fiscal, e tarde.' }],
  comp_txt: 'A curva ABC separa pelo dinheiro. Alguns itens se separam pelo que evitam.',
  principio: 'Pergunte quanto custa ter e, sempre, quanto custa não ter.' },
{ id: '8.3-10', tipo: 'escrita', comp: 'operacoes', secao: 'quando',
  enunciado: 'Escolha algo que se repõe em casa ou em um negócio. Estime o consumo, o prazo para repor e a variação. Calcule um ponto de pedido com reserva, diga quanto compraria por vez e por quê, e compare o custo de faltar com o de sobrar.',
  referencia: 'Exemplo: café em grão na minha casa. Consumo: um pacote de 500 g a cada 10 dias, ou 50 g por dia. Compro de um produtor que entrega em 6 dias: 300 g durante a espera. Quando recebemos visitas, gastamos o dobro, e a entrega já levou 9 dias uma vez. Reserva: 200 g. Ponto de pedido: 500 g, ou seja, quando abro o último pacote. Quanto comprar: o frete é R$ 18, então um pacote por vez sai caro. Com quatro, o frete cai para R$ 4,50 por pacote, mas o café perde aroma depois de uns 40 dias. Compro três ou quatro. Faltar custa um café ruim por dois dias, comprado na esquina. Sobrar custa café velho. Para mim, os dois são pequenos, e não preciso de mais precisão do que essa.',
  criterios: ['Estimou consumo e prazo na mesma unidade de tempo.', 'Incluiu uma reserva ligada à variação.', 'Separou "quando pedir" de "quanto pedir".', 'Comparou os custos de faltar e de sobrar.', 'Usou uma precisão adequada à importância do item.'],
  principio: 'Cuide do estoque com o cuidado que a falta dele merece.' },
{ id: '8.3-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'porque', unidade_resp: 'dias', rotulo: 'Sua resposta, em dias',
  gera() { const c = sorteia(2, 12) * 3000, d = [15, 20, 45, 60, 75, 90][sorteia(0, 5)]; return { c, d, e: c / 30 * d, r: c * [1.25, 1.5, 2][sorteia(0, 2)] }; },
  enunciado: v => `Uma loja vende ${reais(v.r)} por mês. A mercadoria vendida custou a ela ${reais(v.c)}. O estoque, registrado pelo custo, é de ${reais(v.e)}. Para quantos dias de vendas ele dá, contando meses de 30 dias?`,
  resposta: v => v.d, dica: 'O estoque está pelo custo. Compare com o custo do que se vende por dia.',
  erros: [[v => Math.round(v.e / (v.r / 30) * 100) / 100, 'Você usou o preço de venda. O estoque está registrado pelo custo.'], [v => Math.round(v.e / v.c * 100) / 100, 'Esse é o número de meses. Converta em dias.'], [v => Math.round(v.c / v.e * 30 * 100) / 100, 'Você inverteu a divisão.']],
  resolucao: v => `Custo do que se vende por dia: ${reais(v.c)} ÷ 30 = ${reais(v.c / 30)}. ${reais(v.e)} ÷ ${reais(v.c / 30)} = <strong>${v.d}</strong> dias. Se o fornecedor entrega em uma semana, ${v.d > 40 ? 'é provável que haja muito dinheiro dormindo ali. Mas verifique item por item: a média pode esconder faltas.' : 'pode ser um nível razoável. Verifique item por item: a média pode esconder faltas e sobras.'}`,
  principio: 'Traduza o estoque em dias. Em reais, ele não diz se é muito.' },
{ id: '8.3-O2', oraculo: 1, liga: ['2.4', '8.3'], tipo: 'escolha', comp: 'analise', secao: 'quando',
  enunciado: 'Uma rede tem 9 lojas, e cada uma guarda sua própria reserva de um produto para dias de muita procura. Uma analista sugere guardar a reserva em um só depósito central, perto de todas, e cortar o total pela metade ou mais. O diretor teme faltas. Quem tem razão?',
  dica: 'É provável que as nove lojas tenham o seu melhor dia no mesmo dia?',
  ops: [
    { t: 'O diretor: menos reserva sempre significa mais faltas.', d: 'Seria assim em uma loja só. Aqui, a reserva passa a servir a quem precisar.', c: 'A rede pagaria nove seguros contra um incêndio por vez.' },
    { t: 'A analista: os picos de umas compensam os vales de outras.', forte: 1, d: 'Se as lojas variam de forma independente, a soma varia bem menos do que cada parte. Uma reserva comum rende mais.', c: 'Só vale se o depósito entregar rápido e se os picos não vierem juntos. Em uma onda de calor, todas pedem ventilador no mesmo dia.' },
    { t: 'A analista, pois um depósito central é sempre mais barato.', d: 'Nem sempre: há aluguel, transporte e tempo. A vantagem aqui vem da variação.', c: 'Ela defenderia a ideia certa com um motivo que nem sempre vale.' },
    { t: 'Nenhum dos dois, pois seria preciso dobrar a reserva atual.', d: 'Nada nos dados sugere que falte reserva hoje.', c: 'O estoque dobraria por medo de uma ideia que o reduziria.' }],
  comp_txt: 'A 2.4 mostrou que grupos maiores variam menos. A 8.3 transforma isso em espaço livre na prateleira.',
  principio: 'Reserva compartilhada protege mais com menos, desde que o azar não chegue a todos no mesmo dia.' },
{ id: '8.3-O3', oraculo: 1, liga: ['5.1', '8.3'], tipo: 'escolha', comp: 'analise', secao: 'limites',
  enunciado: 'Uma loja planeja as compras pela média de vendas dos últimos três meses. Um tênis vendeu 30 pares por mês. O vendedor avisa: "No dia 10, ele sempre acaba". O que os números de venda não mostram?',
  dica: 'O que aconteceu do dia 11 ao dia 30?',
  ops: [
    { t: 'Que o vendedor se engana, pois os números são claros.', d: 'Os números registram vendas. Ele registra as pessoas que saíram sem comprar.', c: 'A loja continuaria pedindo 30, e 30 continuaria sendo a venda.' },
    { t: 'Que as vendas caem na segunda metade de cada mês.', d: 'Caem a zero, porque o produto acabou. Não é a procura que cai.', c: 'A loja concluiria que os clientes somem depois do dia 10.' },
    { t: 'A procura: 30 é o que havia para vender, não o que queriam.', forte: 1, d: 'Se 30 pares saem em 10 dias, a procura pode ser de uns 90 por mês. A falta apagou o resto do registro.', c: 'Comprar 60 no próximo mês e observar em que dia acaba responde melhor do que qualquer média. Anotar os pedidos não atendidos também.' },
    { t: 'O preço ideal, que deveria ser maior para o estoque durar.', d: 'Subir o preço é uma opção legítima. Mas antes é preciso saber quanto se procura.', c: 'O tênis duraria o mês inteiro, e a loja venderia os mesmos 30.' }],
  comp_txt: 'A 5.1 lembra que quem não respondeu também conta. Aqui, é quem não comprou porque não havia.',
  principio: 'Venda registrada é o menor valor entre a procura e o estoque.' },
{ id: '8.3-O4', oraculo: 1, liga: ['4.1', '8.3'], tipo: 'escolha', comp: 'financeiro', secao: 'porque',
  enunciado: 'Uma confecção sem dinheiro em caixa tem 120 dias de estoque. O dono pensa em um empréstimo de R$ 100 mil, a 3% ao mês. Cada dia de estoque equivale a R$ 2 mil. O fornecedor entrega em 15 dias. Qual é a melhor sugestão?',
  dica: 'Onde já existem R$ 100 mil?',
  ops: [
    { t: 'Pegar o empréstimo e usar o prazo para vender o estoque.', d: 'Pagaria R$ 3 mil por mês para não mexer no dinheiro que já é seu.', c: 'O estoque continuaria em 120 dias, agora com juros.' },
    { t: 'Pedir mais prazo ao fornecedor, para adiar os pagamentos.', d: 'Pode ajudar no curto prazo. O dinheiro continuaria dormindo no depósito.', c: 'A confecção trocaria um credor por outro.' },
    { t: 'Liquidar todo o estoque logo, para ficar com o caixa cheio.', d: 'Vender tudo às pressas destrói a margem e deixa a loja sem o que vender.', c: 'Haveria dinheiro por um mês e nada na vitrine no seguinte.' },
    { t: 'Comprar menos até o estoque cair para uns 70 dias.', forte: 1, d: 'Cinquenta dias a menos são R$ 100 mil que voltam para o caixa, sem juros.', c: 'Leva cerca de dois meses, e pode ser preciso um crédito pequeno até lá. Escolha o que cortar item por item: parte dos 120 dias pode ser do que não se vende mais.' }],
  comp_txt: 'A 4.1 procura o dinheiro preso. A 8.3 diz em que prateleira ele está e quanto dá para soltar.',
  principio: 'Antes de pedir dinheiro emprestado, conte o que está dormindo no depósito.' }
]});
