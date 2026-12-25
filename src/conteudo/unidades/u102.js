CONTEUDO.unidades.push({
id: '10.2', titulo: 'Plano de negócio e entrada no mercado', modulo: 10, revisado: '24/12/2026',
objetivos: ['Usar o plano para descobrir problemas, e não para enfeitar a ideia.', 'Calcular quantos clientes e quanto dinheiro uma ideia precisa para existir.', 'Escolher por onde, como e quando entrar em um mercado.'],
abertura: {
  enunciado: 'Bruna mostra o plano da sua cafeteria: 60 páginas, projeto da fachada e lucro previsto para o quinto ano. Ela tem R$ 70 mil. A reforma e os equipamentos custam R$ 60 mil. Que pergunta você faria primeiro?',
  ops: [
    { t: 'De quanto será o lucro no quinto ano, em um cenário pior.', r: 'É uma boa pergunta, para depois. Antes do quinto ano, há o quarto mês, e nele a cafeteria pode não ter como pagar o aluguel.' },
    { t: 'Quanto falta de caixa até as vendas pagarem as contas.', r: 'É a pergunta que decide se o quinto ano vai existir. A demonstração mostra em que mês os R$ 70 mil acabam.' },
    { t: 'O que a cafeteria terá de diferente das outras do bairro.', r: 'É essencial e vem da unidade 7.1. Mas mesmo uma ótima cafeteria leva meses para encher, e as contas chegam no primeiro.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>O plano tem 60 páginas e uma conta a menos. Qual?</p><!--ABERTURA-->` },
{ id: 'plano', t: 'Para que serve um plano?', h: `
<p>Nenhum <strong>plano de negócio</strong> acerta o futuro. Então, por que escrever um? Porque obriga as partes da ideia a <strong>concordar entre si</strong>. O preço combina com o público? A equipe dá conta dos pedidos? O dinheiro dura até lá?</p>
<table><thead><tr><th>Parte</th><th>Pergunta que responde</th><th>Onde você já viu</th></tr></thead><tbody>
<tr><td>Problema e cliente</td><td>Quem precisa disto, e que prova temos?</td><td>5.2 e 10.1</td></tr>
<tr><td>Oferta e posição</td><td>Por que nos escolheriam?</td><td>6.2 e 7.1</td></tr>
<tr><td>Mercado e rivais</td><td>Quantos são, e quem já os atende?</td><td>5.3 e 5.4</td></tr>
<tr><td>Vendas e canais</td><td>Como chegam até nós, e a que custo?</td><td>7.2 e 7.3</td></tr>
<tr><td>Operação e pessoas</td><td>Quem faz o quê, com que capacidade?</td><td>Módulos 8 e 9</td></tr>
<tr><td>Números</td><td>De quanto precisamos, e quando volta?</td><td>3.4, 4.3 e 4.4</td></tr>
<tr><td>Riscos</td><td>O que nos faria mudar de rumo?</td><td>6.4</td></tr></tbody></table>
<h3>Curto e honesto</h3>
<p>Cinco páginas que alguém lê valem mais do que 60 que impressionam. Separe sempre o que é <strong>fato</strong>, o que foi <strong>testado</strong> e o que é <strong>suposição</strong>. Um bom leitor procura a terceira lista. Se ela não existe, ele desconfia de todo o resto.</p>
<p>O plano muda. Se em seis meses ele estiver igual, provavelmente ninguém o está usando.</p>
<p class="pense"><strong>Pense:</strong> se você só pudesse escrever uma página, o que ficaria?</p>` },
{ id: 'numeros', t: 'Os números que decidem', h: `
<h3>1. Quantos clientes para existir?</h3>
<p>É o ponto de equilíbrio, da unidade 3.4. Traduza-o em algo que se possa imaginar: não "1.200 pedidos por mês", mas "40 por dia, um a cada 15 minutos em 10 horas". Isso cabe nesta rua?</p>
<h3>2. Quanto dinheiro até lá?</h3>
<p>As contas chegam inteiras no primeiro mês. Os clientes chegam aos poucos. Some:</p>
<div class="conta"><p>Dinheiro necessário = investimento inicial + prejuízos até o equilíbrio + reserva</p></div>
<p>A linha do caixa desce, chega a um fundo e depois sobe. O que importa é a <strong>profundidade do fundo</strong>. Muitos negócios que dariam lucro no segundo ano acabam no sexto mês, porque ninguém calculou esse fundo.</p>
<h3>3. Quanto tempo temos?</h3>
<p>O <strong>fôlego de caixa</strong> é o número de meses que o dinheiro dura no ritmo atual:</p>
<div class="conta"><p>Fôlego = dinheiro em caixa ÷ perda por mês</p></div>
<p>Com R$ 30 mil e uma perda de R$ 5 mil por mês, são seis meses. E buscar mais dinheiro também leva meses. Comece antes de precisar.</p>
<h3>4. E se demorar o dobro?</h3>
<p>Quase todos erram a velocidade com que os clientes chegam. Refaça a conta com a metade do ritmo. Se a ideia só sobrevive no ritmo otimista, você descobriu o seu maior risco.</p>` },
{ id: 'entrada', t: 'Por onde, como e quando entrar', h: `
<h3>Por onde: um lugar pequeno</h3>
<p>É mais fácil ser importante para poucos do que lembrado por muitos. Um <strong>nicho</strong> é um grupo pequeno, com uma necessidade parecida e mal atendida. Bons primeiros clientes sentem o problema com força, estão ao seu alcance e conversam entre si. De um nicho bem servido, passa-se ao vizinho, como na expansão da 6.3.</p>
<h3>Como: há mais de um caminho</h3>
<table><thead><tr><th>Caminho</th><th>Ganha</th><th>Entrega</th></tr></thead><tbody>
<tr><td>Começar do zero</td><td>Liberdade</td><td>Tempo e certeza</td></tr>
<tr><td>Comprar um negócio</td><td>Clientes e equipe prontos</td><td>Dinheiro, e problemas herdados</td></tr>
<tr><td>Franquia</td><td>Uma receita testada</td><td>Taxas e autonomia</td></tr>
<tr><td>Parceria</td><td>O que o outro já tem</td><td>Parte do ganho e do controle</td></tr></tbody></table>
<h3>Quando: é preciso ser o primeiro?</h3>
<p>Fala-se muito na <strong>vantagem do pioneiro</strong>. Em 1988, Marvin Lieberman e David Montgomery reuniram os argumentos dos dois lados. O primeiro pode aprender antes, garantir os melhores recursos e criar o hábito nos clientes. Mas quem vem depois aproveita o que o primeiro ensinou, gasta menos e já encontra o mercado mais claro.</p>
<p>A pergunta útil é: <strong>o que você ganharia por chegar antes, e que o segundo não poderia copiar?</strong> Se a resposta for "nada", capriche em vez de correr.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>A cafeteria de Bruna custa R$ 12 mil por mês, com qualquer movimento. Cada pedido deixa R$ 10 de margem de contribuição. Para empatar, são 1.200 pedidos por mês, ou 40 por dia. Ela prevê começar com 400 e ganhar 200 a cada mês, até 1.600. Os números foram criados para o exemplo.</p>
<table><thead><tr><th>Mês</th><th>Pedidos</th><th>Resultado do mês</th><th>Caixa acumulado</th></tr></thead><tbody>
<tr><td>0</td><td>Obra e equipamentos</td><td>−60 mil</td><td>−60 mil</td></tr>
<tr><td>1</td><td>400</td><td>−8 mil</td><td>−68 mil</td></tr>
<tr><td>2</td><td>600</td><td>−6 mil</td><td><strong>−74 mil</strong></td></tr>
<tr><td>3</td><td>800</td><td>−4 mil</td><td>−78 mil</td></tr>
<tr><td>4</td><td>1.000</td><td>−2 mil</td><td>−80 mil</td></tr>
<tr><td>5</td><td>1.200</td><td>0</td><td><strong>−80 mil</strong></td></tr>
<tr><td>6</td><td>1.400</td><td>+2 mil</td><td>−78 mil</td></tr></tbody></table>
<figure><svg viewBox="0 0 520 270" class="graf" role="img" aria-label="Caixa acumulado em 12 meses. No ritmo previsto, o fundo é de 80 mil reais, no mês 4. Com metade do ritmo, é de 96 mil, no mês 8. Bruna tem 70 mil.">
<path class="eixo" d="M60 14V214"/><path class="guia" d="M60 96H470"/><path class="l1" d="M60 58L93 88.4L126 111.2L159 126.4L192 134L225 134L258 126.4L291 111.2L324 96L357 80.8L390 65.6L423 50.4L456 35.2"/><path class="l2" d="M60 58L93 88.4L126 115L159 137.8L192 156.8L225 172L258 183.4L291 191L324 194.8L357 194.8L390 191L423 183.4L456 172"/><text x="52" y="25" text-anchor="end">−50</text><text x="52" y="101" text-anchor="end">−70</text><text x="52" y="210" text-anchor="end">−100</text><text class="t1" x="110" y="42">Ritmo previsto: fundo de 80 mil</text><text x="470" y="118" text-anchor="end">Ela tem 70 mil</text><text class="t2" x="150" y="218">Metade do ritmo: fundo de 96 mil</text><text x="60" y="246" text-anchor="middle">0</text><text x="192" y="246" text-anchor="middle">4</text><text x="324" y="246" text-anchor="middle">8</text><text x="456" y="246" text-anchor="middle">12</text><text x="258" y="264" text-anchor="middle">Meses</text></svg><figcaption>Caixa acumulado, em milhares de reais. Nos dois casos, o dinheiro dela acaba no segundo mês.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>Bruna tem o suficiente para abrir?</strong> Para abrir, sim. Para continuar aberta, não. Faltam R$ 10 mil no ritmo previsto e R$ 26 mil no mais lento, sem nenhuma reserva.</li>
<li><strong>A cafeteria é uma má ideia?</strong> Com 1.600 pedidos, sobram R$ 4 mil por mês. A ideia pode ser boa. O plano é que não chega lá.</li>
<li><strong>O que ela pode mudar?</strong> Fazer uma obra menor, negociar um aluguel que comece mais tarde, abrir primeiro só para entrega ou buscar um sócio. Cada opção muda a profundidade do fundo.</li>
<li><strong>Em quanto tempo recupera?</strong> No ritmo previsto, falta recuperar R$ 74 mil no fim do mês 7. A R$ 4 mil por mês, são mais 19 meses: pouco mais de dois anos. E ela ainda não conta com um salário.</li>
<li><strong>Qual é a suposição mais frágil?</strong> A chegada dos clientes. Vale testá-la antes, vendendo café em uma feira do bairro por algumas semanas.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Uma planilha aceita tudo.</strong> Precisão nas casas decimais não é certeza sobre os clientes.</li>
<li><strong>O plano não substitui o teste.</strong> Um dia vendendo ensina mais sobre a demanda do que um mês escrevendo.</li>
<li><strong>Regras mudam.</strong> Tipo de empresa, impostos, alvarás e contratos de franquia precisam de um contador ou advogado, e de fontes atuais.</li>
<li><strong>Nem todo negócio precisa de investidores.</strong> Dinheiro dos outros vem com expectativas. Alguns negócios crescem melhor devagar.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Prever o quinto ano e esquecer o quarto mês.</li>
<li>Não incluir o próprio salário.</li>
<li>Escolher "todo mundo" como cliente.</li>
<li>Correr para ser o primeiro sem saber o que isso daria.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: para que serve um plano que não acerta o futuro? De quanto dinheiro uma ideia precisa? Quando vale a pena ser o primeiro?</p>
<details><summary>Conferir</summary><ul>
<li>Para mostrar se as partes da ideia concordam entre si e quais suposições a sustentam.</li>
<li>Do investimento, mais os prejuízos até o equilíbrio, mais uma reserva.</li>
<li>Quando chegar antes dá algo que o segundo não pode copiar.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Ponto de equilíbrio (3.4) e capital de giro (4.1):</strong> as contas que sustentam o fundo do caixa.</li>
<li><strong>Metas e sinais (6.4):</strong> o que olhar para saber se o plano ainda vale.</li>
<li><strong>Recomendação (10.4):</strong> apresentar o plano a quem decide.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>LAVERTY, Michael; LITTEL, Chris <em>et al</em>. <em>Entrepreneurship</em>. OpenStax, 2020. O capítulo 11 trata do modelo e do plano de negócio. Gratuito, em inglês.</li>
<li>LIEBERMAN, Marvin B.; MONTGOMERY, David B. First-Mover Advantages. <em>Strategic Management Journal</em>, v. 9, p. 41-58, 1988.</li></ul>` }
],
exercicios: [
{ id: '10.2-01', tipo: 'escolha', comp: 'estrategia', secao: 'plano',
  enunciado: 'Um empreendedor não quer escrever um plano: "Todo plano erra. Prefiro começar e ir ajustando". Qual é a melhor resposta?',
  dica: 'O que se aprende ao escrever, mesmo que o futuro saia diferente?',
  ops: [
    { t: '"Concordo. Planos só servem para convencer os bancos."', d: 'Convencer é um dos usos. O melhor é descobrir o que não fecha.', c: 'Ele descobriria no caixa o que caberia em uma folha.' },
    { t: '"Discordo. Com dados suficientes, um bom plano acerta."', d: 'Nenhum plano acerta tudo, e quem promete isso assusta mais do que ajuda.', c: 'Ele passaria meses atrás de uma certeza que não existe.' },
    { t: '"Ele erra, sim. E mostra antes quais erros seriam fatais."', forte: 1, d: 'O valor está em ver se as partes se encaixam e quais suposições sustentam tudo. Ajustar no caminho fica mais fácil quando se sabe o que olhar.', c: 'Cinco páginas e uma semana bastam para começar. Depois, ele ajusta o plano, que passa a servir de comparação.' },
    { t: '"Escreva um bem completo agora e não mude mais nada nele."', d: 'Troca a falta de plano por uma prisão.', c: 'Ele seguiria fielmente o que já se mostrou errado.' }],
  comp_txt: 'Ele tem razão sobre o acerto e perde de vista a utilidade.',
  principio: 'Escreva o plano para encontrar os buracos, e não para prever o caminho.' },
{ id: '10.2-02', tipo: 'escolha', comp: 'financeiro', secao: 'numeros',
  enunciado: 'Um plano de padaria mostra lucro a partir do sétimo mês e pede exatamente o valor da reforma. O texto diz: "Os primeiros meses serão cobertos pelas vendas". O que está faltando?',
  dica: 'O que acontece com o caixa do primeiro ao sexto mês?',
  ops: [
    { t: 'O dinheiro para cobrir seis meses de prejuízo e uma reserva.', forte: 1, d: 'Se o lucro só vem no sétimo mês, as vendas dos primeiros não cobrem as contas. O próprio plano se contradiz.', c: 'Refazer a conta mês a mês mostra o fundo do caixa. É esse valor, mais uma folga, que a padaria precisa ter.' },
    { t: 'Uma previsão de vendas para os próximos cinco anos, com gráficos.', d: 'Seria mais papel sobre um futuro que depende do sexto mês.', c: 'O leitor veria o ano cinco e não perguntaria pelo mês três.' },
    { t: 'Uma pesquisa sobre os hábitos de consumo de pão no bairro.', d: 'Ajuda a prever as vendas. O buraco no caixa já está nos números do plano.', c: 'A previsão melhoraria, e o dinheiro continuaria a faltar.' },
    { t: 'Nada, pois todo negócio novo tem prejuízo no início.', d: 'Tem, quase sempre. E é por isso que alguém precisa pagar por ele.', c: 'A padaria abriria linda e fecharia antes do lucro prometido.' }],
  comp_txt: 'O plano prevê o prejuízo em uma página e se esquece dele em outra.',
  principio: 'Se o lucro começa no sétimo mês, alguém paga os seis primeiros.' },
{ id: '10.2-03', tipo: 'calculo', comp: 'financeiro', secao: 'numeros',
  gera() { return { i: sorteia(4, 15) * 5000, m: sorteia(4, 9), p: sorteia(2, 8) * 1000, r: sorteia(1, 3) }; },
  enunciado: v => `Uma academia pequena exige ${reais(v.i)} de investimento inicial. Nos primeiros ${v.m} meses, terá um prejuízo de ${reais(v.p)} por mês. Depois, passa a se pagar. Os sócios querem ainda uma reserva igual a ${v.r === 1 ? 'mais 1 mês' : `mais ${v.r} meses`} desse prejuízo. De quanto dinheiro precisam?`,
  resposta: v => v.i + (v.m + v.r) * v.p, dica: 'Some três partes: abrir, atravessar os primeiros meses e a reserva.',
  erros: [[v => v.i, 'Isso só paga a abertura. Faltam os meses de prejuízo.'], [v => v.i + v.m * v.p, 'Faltou a reserva.'], [v => (v.m + v.r) * v.p, 'Faltou o investimento inicial.'], [v => v.i + v.p, 'O prejuízo se repete por vários meses.']],
  resolucao: v => { const a = v.m * v.p, b = v.r * v.p, t = v.i + a + b; return `Abertura: ${reais(v.i)}. Prejuízos: ${v.m} × ${reais(v.p)} = ${reais(a)}. Reserva: ${reais(b)}. Total: <strong>${reais(t)}</strong>. Quem só olha a obra acha que precisa de ${reais(v.i)}, ${Math.round(v.i / t * 100)}% do necessário. E, se os clientes demorarem o dobro, a reserva talvez não baste.`; },
  principio: 'Calcule o dinheiro para continuar aberto, e não só para abrir.' },
{ id: '10.2-04', tipo: 'escolha', comp: 'mercado', secao: 'entrada',
  enunciado: 'Uma empresa criou um programa de gestão que serve a "qualquer pequeno negócio". Tem três vendedores. Para o lançamento, qual primeiro público faz mais sentido?',
  dica: 'Quem sente o problema com força, está ao alcance e conta aos outros?',
  ops: [
    { t: 'Todos os pequenos negócios do país, por meio da internet.', d: 'São milhões de pessoas com necessidades diferentes, e três vendedores.', c: 'A mensagem serviria a todos e não seria lembrada por ninguém.' },
    { t: 'Grandes redes de varejo, que compram mais de uma só vez.', d: 'O programa foi feito para pequenos negócios. Uma rede pediria o que ele não tem.', c: 'Um ano de reuniões terminaria em um "volte quando crescer".' },
    { t: 'Os amigos e parentes dos sócios que têm algum negócio.', d: 'Bons para os primeiros comentários. São poucos, diferentes entre si e gentis.', c: 'A empresa teria dez clientes e nenhuma pista sobre o décimo primeiro.' },
    { t: 'As 80 oficinas mecânicas da cidade, que se conhecem bem.', forte: 1, d: 'É um grupo pequeno, parecido e ao alcance. Um cliente satisfeito fala com outro, e o programa pode atender ao que é próprio delas.', c: 'Primeiro, convém confirmar que as oficinas sentem o problema. Com vinte bem atendidas, fica claro qual é o próximo grupo parecido.' }],
  comp_txt: '"Qualquer pequeno negócio" descreve o que o programa pode fazer, e não por onde começar.',
  principio: 'Escolha um primeiro grupo pequeno o bastante para você ser importante nele.' },
{ id: '10.2-05', tipo: 'escolha', comp: 'estrategia', secao: 'entrada',
  enunciado: 'Dois sócios querem lançar às pressas um serviço de entrega de flores com um dia de antecipação sobre um rival. "Quem chega primeiro leva tudo." Os clientes compram flores três ou quatro vezes por ano, cada vez onde for mais fácil. O que pesar?',
  dica: 'O que um dia de vantagem daria, que o segundo não pudesse copiar?',
  ops: [
    { t: 'Correr, pois os clientes ficam com o primeiro que experimentam.', d: 'Aqui, eles trocam a cada compra. Não há hábito nem custo para mudar.', c: 'A pressa compraria um dia de dianteira e um mês de entregas erradas.' },
    { t: 'Caprichar no serviço, pois chegar antes não prende ninguém.', forte: 1, d: 'Sem hábito, custo de troca ou recurso raro, o pioneiro só ensina o caminho. Quem entrega bem ganha a próxima compra.', c: 'Se houvesse algo a garantir antes, como os melhores floricultores da região, aí valeria correr, por eles.' },
    { t: 'Desistir, pois o rival vai lançar um serviço igual na mesma semana.', d: 'Dois serviços podem conviver, e os clientes compram de vários.', c: 'Eles deixariam o mercado para quem só chegou um dia antes.' },
    { t: 'Baixar o preço no lançamento, para compensar a falta de capricho.', d: 'Atrai uma compra. Flores murchas perdem as próximas, por qualquer preço.', c: 'Eles pagariam para que mais gente conhecesse o pior momento do serviço.' }],
  comp_txt: 'A frase dos sócios vale para alguns mercados. Eles não perguntaram se vale para este.',
  principio: 'Só corra para ser o primeiro se houver algo que o segundo não possa pegar.' },
{ id: '10.2-06', tipo: 'ordem', comp: 'estrategia', secao: 'plano',
  enunciado: 'Você vai montar o plano de um pequeno negócio. Coloque os passos na ordem mais sensata.',
  dica: 'Cada passo usa o que o anterior descobriu.',
  itens: [['Definir o cliente e juntar a prova de que ele paga.', 'Sem isso, o resto é ficção bem formatada.'], ['Escolher a oferta, o preço e o canal.', 'Precisam combinar com o cliente escolhido.'], ['Calcular custos e quantos clientes empatam.', 'Agora há um preço para fazer a conta.'], ['Projetar o caixa mês a mês e achar o fundo.', 'Mostra quanto dinheiro é preciso.'], ['Refazer com metade do ritmo e listar os sinais de alerta.', 'Prepara as decisões antes da pressa.']],
  principio: 'Cliente, oferta, equilíbrio, caixa e, por fim, o que pode dar errado.' },
{ id: '10.2-07', tipo: 'calculo', comp: 'financeiro', secao: 'numeros', unidade_resp: 'pedidos por dia', rotulo: 'Sua resposta, em pedidos por dia',
  gera() { const d = [20, 25, 30][sorteia(0, 2)], q = sorteia(8, 50), m = sorteia(4, 15); let c; do c = sorteia(3, 12); while (c === m); return { d, q, m, c, p: m + c, f: d * q * m }; },
  enunciado: v => `Uma lanchonete terá custos fixos de ${reais(v.f)} por mês e abrirá ${v.d} dias. O pedido médio é de ${reais(v.p)}, com ${reais(v.c)} de custo variável. Quantos pedidos por dia ela precisa vender para empatar?`,
  resposta: v => v.q, dica: 'Quanto cada pedido deixa para pagar os custos fixos? Quantos pedidos por mês? E por dia?',
  erros: [[v => v.q * v.d, 'Esses são os pedidos do mês. Divida pelos dias.'], [v => Math.round(v.f / v.p / v.d * 100) / 100, 'Você usou o preço inteiro. Desconte o custo variável.'], [v => Math.round(v.f / v.c / v.d * 100) / 100, 'Você dividiu pelo custo variável. Use o que sobra de cada pedido.']],
  resolucao: v => `Margem por pedido: ${reais(v.p)} − ${reais(v.c)} = ${reais(v.m)}. Por mês: ${reais(v.f)} ÷ ${reais(v.m)} = ${(v.q * v.d).toLocaleString('pt-BR')}. Por dia: ÷ ${v.d} = <strong>${v.q}</strong>. Agora dá para imaginar. Sente-se em uma lanchonete parecida por um dia e conte. Se ela vende ${Math.round(v.q * .6)}, você tem um problema. Se vende ${v.q * 2}, tem uma pergunta melhor: por que viriam à sua?`,
  principio: 'Traduza o equilíbrio em clientes por dia. Depois, vá à rua contar.' },
{ id: '10.2-08', tipo: 'escolha', comp: 'estrategia', secao: 'entrada',
  enunciado: 'Uma cozinheira com pouca experiência em gestão recebeu uma indenização e quer ter um restaurante. Compara abrir um próprio e comprar uma franquia. O vendedor diz: "Franquia não tem risco: a marca já deu certo". Que resposta é mais cuidadosa?',
  dica: 'O que ela ganha, o que entrega e o que ninguém garante?',
  ops: [
    { t: '"Se a marca já é conhecida, o resultado está quase garantido."', d: 'A marca ajuda. O ponto, a gestão e as taxas ainda decidem.', c: 'Ela investiria a indenização toda em uma promessa de vendedor.' },
    { t: '"Franquias são ruins, pois quem cozinha bem não precisa delas."', d: 'Cozinhar bem é uma parte. Ela mesma diz que não conhece a gestão.', c: 'Ela abriria sozinha com o ponto fraco exposto.' },
    { t: '"Reduz algumas dúvidas. Quero falar com franqueados, inclusive os que saíram."', forte: 1, d: 'A receita testada vale algo e custa taxas e liberdade. Só quem viveu conta como é, e quem saiu conta o que o vendedor não dirá.', c: 'Também convém pedir os documentos da oferta e levá-los a um advogado, e calcular o caixa com as taxas incluídas. E perguntar-se se quer mesmo cozinhar a receita dos outros.' },
    { t: '"Prefiro decidir depois de conhecer a fábrica e a sede da marca."', d: 'A visita mostra o que a marca quer mostrar.', c: 'Ela voltaria encantada e com as mesmas perguntas em aberto.' }],
  comp_txt: 'O vendedor mostra as que deram certo. Falta ver a lista inteira.',
  principio: 'Todo caminho troca um risco por outro. Pergunte a quem saiu qual foi o dele.' },
{ id: '10.2-09', tipo: 'escolha', comp: 'analise', secao: 'plano',
  enunciado: 'Dois planos pedem o mesmo empréstimo. O plano A garante "vendas de R$ 87.436,50 no 14º mês" e não menciona riscos. O plano B estima "entre R$ 60 e R$ 90 mil", lista três suposições e diz o que fará se cada uma falhar. Em qual você confiaria mais?',
  dica: 'Qual autor sabe o que não sabe?',
  ops: [
    { t: 'No A, pois números exatos mostram que houve um estudo sério.', d: 'Ninguém conhece os centavos do 14º mês. A exatidão, aí, é enfeite.', c: 'O dinheiro iria para quem não sabe, ou não conta, o que pode dar errado.' },
    { t: 'No B, pois mostra em que se apoia e o que faria se errasse.', forte: 1, d: 'Uma faixa honesta permite discutir. As suposições mostram onde olhar, e as respostas, que houve reflexão.', c: 'Ainda é preciso examinar as três suposições. Um plano bem escrito sobre uma ideia fraca continua sendo uma ideia fraca.' },
    { t: 'No A, pois quem hesita transmite insegurança ao banco.', d: 'Confunde confiança com certeza.', c: 'O próximo B aprenderia a inventar centavos.' },
    { t: 'Em nenhum, pois os dois fazem previsões sobre o futuro.', d: 'Todo empréstimo depende de uma previsão. A questão é qual delas foi bem pensada.', c: 'O banco não emprestaria a ninguém, com muita prudência.' }],
  comp_txt: 'A precisão do primeiro esconde a dúvida. A faixa do segundo a mede.',
  principio: 'Confie mais em quem diz onde pode estar errado.' },
{ id: '10.2-10', tipo: 'escrita', comp: 'estrategia', secao: 'numeros',
  enunciado: 'Escreva um plano de uma página para um negócio simples, real ou inventado: cliente e prova, oferta e preço, como entraria no mercado, custos, clientes por dia para empatar e dinheiro necessário. Marque cada número como fato, teste ou suposição e diga qual suposição mais o preocupa.',
  referencia: 'Exemplo: conserto de bicicletas em domicílio. Cliente: quem usa a bicicleta para trabalhar e não pode ficar sem ela. Prova (teste): ofereci em um estacionamento, por duas semanas, e fiz 11 consertos pagos. Preço: R$ 70 (teste). Peças e transporte: R$ 25 (fato, média dos 11). Margem: R$ 45. Entrada: só os três prédios com mais bicicletas do centro, um dia fixo em cada. Custos fixos: R$ 1.800, com meu seguro e R$ 1.200 para mim (suposição: é pouco). Equilíbrio: 40 consertos por mês, 2 por dia útil. Dinheiro: R$ 4 mil em ferramentas (fato, orçamento), mais uns 4 meses de prejuízo de R$ 900 em média (suposição) e R$ 1.500 de reserva: R$ 9.100. O que mais me preocupa: 11 em duas semanas dão uns 22 por mês, metade do que preciso, e em um só lugar. Antes de comprar tudo, vou testar os três prédios por um mês com as ferramentas que tenho.',
  criterios: ['Escolheu um cliente específico, com alguma prova.', 'Calculou o equilíbrio em clientes por dia ou por semana.', 'Incluiu os meses de prejuízo e uma reserva.', 'Marcou o que é fato, teste e suposição.', 'Apontou a suposição mais frágil e o que fará com ela.'],
  principio: 'Um bom plano termina com a pergunta que você vai responder amanhã.' },
{ id: '10.2-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'numeros', unidade_resp: 'meses', rotulo: 'Sua resposta, em meses',
  gera() { const n = sorteia(3, 14), l = sorteia(3, 9) * 1000; let r; do r = sorteia(2, 12) * 1000; while (r === l); return { n, r, g: r + l, c: n * l, l }; },
  enunciado: v => `Uma empresa nova tem ${reais(v.c)} em caixa. Gasta ${reais(v.g)} por mês e recebe ${reais(v.r)}. Se nada mudar, para quantos meses o dinheiro dá?`,
  resposta: v => v.n, dica: 'Quanto o caixa diminui por mês?',
  erros: [[v => Math.round(v.c / v.g * 100) / 100, 'Você ignorou o que a empresa recebe.'], [v => Math.round(v.c / v.r * 100) / 100, 'Você dividiu pelas receitas. Use a perda do mês.'], [v => Math.round(v.c / (v.g + v.r) * 100) / 100, 'As receitas reduzem a perda. Subtraia, em vez de somar.']],
  resolucao: v => `Perda por mês: ${reais(v.g)} − ${reais(v.r)} = ${reais(v.l)}. Fôlego: ${reais(v.c)} ÷ ${reais(v.l)} = <strong>${v.n}</strong> meses. ${v.n <= 6 ? 'É pouco: conseguir mais dinheiro também leva meses, e quem negocia com o caixa no fim aceita qualquer condição.' : 'Parece confortável. Marque já no calendário a data em que você vai começar a agir se as vendas não subirem.'}`,
  principio: 'O fôlego diz até quando você ainda pode escolher.' },
{ id: '10.2-O2', oraculo: 1, liga: ['5.3', '10.2'], tipo: 'escolha', comp: 'mercado', secao: 'plano',
  enunciado: 'Um plano de creche para cães diz: "Há 40 mil cães na cidade. Com só 1%, teremos 400 clientes". A creche tem espaço para 30 cães por dia e precisa de 22 para empatar. Que crítica é mais importante?',
  dica: 'De onde vem o 1%?',
  ops: [
    { t: '400 clientes não cabem em um espaço para 30 cães.', d: 'É uma boa observação, embora cada cão possa ir só alguns dias. A dúvida maior é se virão 22.', c: 'Ele aumentaria a creche para clientes que ninguém procurou.' },
    { t: 'O número de cães deve estar desatualizado e precisa de fonte.', d: 'A fonte faz falta. Mas, com 35 ou 45 mil, o 1% continuaria inventado.', c: 'O plano ganharia uma nota de rodapé e a mesma fragilidade.' },
    { t: 'O 1% não veio de lugar nenhum. É preciso contar de baixo.', forte: 1, d: 'Quantos donos passam o dia fora, moram perto, já pagam por algo parecido e aceitariam o preço? Daí pode sair um número com motivo.', c: 'Só são precisos 22 cães por dia. Listar trinta donos do bairro e oferecer uma semana paga diz mais do que os 40 mil.' },
    { t: '1% é pouco. Um bom plano deveria mirar em 5% do mercado.', d: 'Troca um palpite por outro maior.', c: 'O plano ficaria cinco vezes mais otimista, pelo mesmo motivo: nenhum.' }],
  comp_txt: 'A 5.3 desconfia do "só 1%". A 10.2 mostra que a pergunta era muito menor: onde estão os 22?',
  principio: 'Procure os poucos de que precisa, e não uma fatia dos muitos que existem.' },
{ id: '10.2-O3', oraculo: 1, liga: ['4.2', '10.2'], tipo: 'escolha', comp: 'financeiro', secao: 'limites',
  enunciado: 'Uma confeitaria nova precisa de R$ 40 mil para atravessar os oito primeiros meses. Um banco oferece o valor, com parcelas de R$ 2 mil já no mês seguinte. Uma sócia oferece o mesmo por 30% da empresa. O dono diz: "O banco é melhor, pois não divido o lucro". O que falta na conta?',
  dica: 'De onde sairão as parcelas nos oito primeiros meses?',
  ops: [
    { t: 'Que a sócia pode atrapalhar as decisões do dia a dia.', d: 'É um custo real da sociedade. Ele reforça a opinião do dono e não vê o buraco.', c: 'O banco pareceria ainda melhor, até a primeira parcela.' },
    { t: 'Que juros costumam ser mais altos do que parecem.', d: 'Vale verificar o custo total. O problema mais urgente é o prazo.', c: 'Ele negociaria a taxa e assinaria o mesmo calendário.' },
    { t: 'Que o lucro pode ser tão pequeno que nem valha dividir.', d: 'Se for pequeno, a parcela pesa ainda mais.', c: 'A conversa iria para o futuro, e o problema é o mês que vem.' },
    { t: 'Que as parcelas começam antes do lucro e aumentam o fundo.', forte: 1, d: 'Durante os oito meses, a confeitaria perde dinheiro. As parcelas somam até R$ 16 mil ao que falta. O empréstimo precisaria pagar a si mesmo.', c: 'Um prazo de carência, um valor maior ou uma mistura dos dois caminhos mudam a conta. A sócia custa parte do futuro. O banco cobra no presente, em que não há dinheiro.' }],
  comp_txt: 'A 4.2 compara dívida e sócios. A 10.2 lembra que, no começo, o calendário pesa mais do que o preço.',
  principio: 'Antes de comparar o custo do dinheiro, compare as datas em que ele cobra.' },
{ id: '10.2-O4', oraculo: 1, liga: ['6.3', '10.2'], tipo: 'escolha', comp: 'estrategia', secao: 'entrada',
  enunciado: 'Uma marca de sabonetes artesanais vai bem em uma cidade de praia. Quer entrar na capital, a 900 km. Opções: abrir uma loja própria de R$ 200 mil, ou vender por seis meses em três lojas de presentes já existentes, com margem menor. O sócio prefere a loja: "Quem pensa pequeno fica pequeno". O que considerar?',
  dica: 'O que ela sabe sobre os clientes da capital?',
  ops: [
    { t: 'As três lojas testam a capital sem apostar os R$ 200 mil.', forte: 1, d: 'O sucesso na praia pode depender dos turistas. A margem menor é o preço da informação sobre um público novo.', c: 'Combine antes que resultado justifica a loja própria. Se os sabonetes venderem bem em só uma das três, isso também ensina onde abrir.' },
    { t: 'A loja própria, pois mostra compromisso e constrói a marca.', d: 'Pode construir, se houver quem entre. Isso ainda é uma suposição.', c: 'A marca descobriria por R$ 200 mil o que saberia com três prateleiras.' },
    { t: 'Nenhuma: quem vai bem em uma cidade não deve arriscar.', d: 'Há uma forma de crescer que quase não arrisca. Recusá-la também é uma escolha.', c: 'A marca ficaria segura e sem saber o que perdeu.' },
    { t: 'As duas juntas, para comparar os resultados ao mesmo tempo.', d: 'Quem abre a loja já apostou. O teste deixaria de servir à decisão.', c: 'Seis meses depois, haveria uma boa comparação e um aluguel de cinco anos.' }],
  comp_txt: 'A 6.3 olha a distância entre o que se conhece e o que se quer. A 10.2 procura a ponte mais barata.',
  principio: 'Pensar grande combina com começar pequeno. O que não combina é apostar cedo.' }
]});
