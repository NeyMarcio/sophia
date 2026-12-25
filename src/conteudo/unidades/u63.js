CONTEUDO.unidades.push({
id: '6.3', titulo: 'Opções de crescimento', modulo: 6, revisado: '24/12/2026',
objetivos: ['Reconhecer os quatro caminhos de crescimento e o que há de novo em cada um.', 'Comparar opções pelo ganho, pelo risco e pelo que dá para desfazer.', 'Dividir uma aposta grande em passos que ensinam.'],
abertura: {
  enunciado: 'Uma sorveteria artesanal tem fila no verão e salão vazio no inverno. Sobraram R$ 60 mil em caixa. Os sócios discutem três ideias: vender mais sorvete aos clientes atuais, criar um cardápio de inverno ou abrir uma filial em outra cidade, que custa R$ 120 mil. O que você sugeriria?',
  ops: [
    { t: 'A filial, que é a que tem o maior ganho possível.', r: 'Tem mesmo o maior ganho, e a demonstração confirma. Mas, se der errado, a perda passa do dinheiro que a empresa tem. O tamanho do ganho é só metade da pergunta.' },
    { t: 'Vender mais do mesmo, que é o caminho mais seguro.', r: 'É o mais seguro e o que menos rende. Escolher sempre assim também tem um risco: o de ficar parado enquanto o inverno continua vazio.' },
    { t: 'Um quiosque de temporada na outra cidade, como teste.', r: 'É uma quarta opção, que ninguém tinha posto na mesa. Custa bem menos e responde à dúvida que torna a filial perigosa. Veja as contas na demonstração.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Três ideias, pouco dinheiro. Será que são só três?</p><!--ABERTURA-->` },
{ id: 'direcoes', t: 'Quatro caminhos para crescer', h: `
<p>Em 1957, Igor Ansoff organizou o crescimento com duas perguntas: o produto é novo para nós? O mercado é novo para nós?</p>
<table><thead><tr><th></th><th>Produto atual</th><th>Produto novo</th></tr></thead><tbody>
<tr><td><strong>Mercado atual</strong></td><td><strong>Penetração:</strong> vender mais do mesmo a quem já conhecemos</td><td><strong>Desenvolvimento de produto:</strong> algo novo para os clientes de hoje</td></tr>
<tr><td><strong>Mercado novo</strong></td><td><strong>Desenvolvimento de mercado:</strong> o mesmo produto para outro público ou lugar</td><td><strong>Diversificação:</strong> tudo novo</td></tr></tbody></table>
<p>Quanto mais coisas novas, mais suposições ainda não testadas. Por isso, a penetração costuma ser o caminho de menor risco, e a diversificação, o de maior. É uma tendência, não uma lei: um mercado atual que encolhe pode ser o lugar mais perigoso para ficar.</p>
<h3>Novo para quem?</h3>
<p>A pergunta é sobre a <strong>sua</strong> empresa. Café existe há séculos, mas para a sorveteria é um produto novo: ela não sabe comprar grãos, não tem máquina nem barista.</p>
<h3>Uma quinta opção: não crescer</h3>
<p>Crescer consome caixa, como mostrou a unidade 4.1, e atenção. Há empresas que ganham mais ficando do mesmo tamanho e melhorando a margem. "Crescer para quê?" é uma pergunta legítima, e "porque todos crescem" não é uma resposta.</p>` },
{ id: 'como', t: 'Construir, unir-se ou comprar', h: `
<p>Escolhida a direção, falta decidir o meio:</p>
<table><thead><tr><th>Meio</th><th>A favor</th><th>Contra</th></tr></thead><tbody>
<tr><td><strong>Construir</strong> com a própria equipe</td><td>Controle e aprendizado</td><td>É mais lento</td></tr>
<tr><td><strong>Unir-se</strong> a um parceiro</td><td>Divide custo e risco, usa o que o outro já sabe</td><td>Divide também o ganho e as decisões</td></tr>
<tr><td><strong>Comprar</strong> uma empresa pronta</td><td>Rápido, já vem com clientes e equipe</td><td>Caro, e juntar duas empresas dá trabalho</td></tr></tbody></table>
<h3>A palavra "sinergia"</h3>
<p>Sinergia é o que duas partes geram juntas e não gerariam separadas. Ela existe, mas a palavra também serve para justificar qualquer negócio. Peça sempre a conta: <strong>que custo some ou que venda aparece, quanto vale e quem vai fazer acontecer?</strong></p>
<p>Quem compra uma empresa costuma pagar mais do que ela vale sozinha. Esse valor a mais só volta se a sinergia for real. "Seremos mais fortes juntos" não paga prestação.</p>
<p class="pense"><strong>Pense:</strong> uma cafeteria e uma livraria que dividem o mesmo salão. Que custo some? Que venda aparece?</p>` },
{ id: 'escolher', t: 'Comparar apostas diferentes', h: `
<p>Opções de crescimento raramente são parecidas. Quatro perguntas ajudam a pôr todas na mesma mesa:</p>
<ol>
<li><strong>O alvo vale a pena?</strong> O tamanho do mercado (5.3) e as forças do setor (6.1).</li>
<li><strong>Por que ganharíamos lá?</strong> Que vantagem (6.2) viaja conosco? A fila da sorveteria vem do sabor ou da praça onde ela fica?</li>
<li><strong>E se der errado?</strong> A pior perda cabe no caixa?</li>
<li><strong>Dá para voltar atrás?</strong> Um cardápio se muda em um dia. Um aluguel de cinco anos, não.</li></ol>
<h3>O ganho médio</h3>
<p>Quando há um caso bom e um ruim, multiplique cada resultado pela sua chance e some. É o <strong>valor esperado</strong>. Ele compara apostas, mas esconde o pior caso. Uma aposta com ótima média pode quebrar quem só tem uma chance de jogar.</p>
<h3>Comprar informação antes de comprar a loja</h3>
<p>Se a dúvida é grande e a decisão é difícil de desfazer, procure um passo menor que responda à dúvida. O teste custa, e às vezes atrasa. Em troca, você só paga a aposta grande quando o sinal for bom.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>Os sócios estimaram cada opção, já em valores de hoje. Os números foram criados para o exemplo.</p>
<table><thead><tr><th>Opção</th><th>Investe</th><th>Se der certo, volta</th><th>Se der errado, volta</th><th>Chance de dar certo</th><th>Ganho médio</th><th>Pior caso</th></tr></thead><tbody>
<tr><td>Mais do mesmo</td><td>10</td><td>30</td><td>0</td><td>80%</td><td>+14</td><td>−10</td></tr>
<tr><td>Cardápio de inverno</td><td>30</td><td>90</td><td>10</td><td>60%</td><td>+28</td><td>−20</td></tr>
<tr><td>Filial</td><td>120</td><td>330</td><td>40</td><td>50%</td><td>+65</td><td><strong>−80</strong></td></tr>
<tr><td>Quiosque, depois filial</td><td>25, depois 120</td><td>330</td><td>0</td><td>50%</td><td><strong>+80</strong></td><td>−25</td></tr></tbody></table>
<p>Valores em milhares de reais. Caixa disponível: 60.</p>
<figure><svg viewBox="0 0 520 250" class="graf" role="img" aria-label="Ganho médio e pior caso, em milhares: mais do mesmo, 14 e menos 10; inverno, 28 e menos 20; filial, 65 e menos 80; quiosque antes, 80 e menos 25. O caixa é 60.">
<path class="eixo" d="M320 10V210"/><path class="guia" d="M200 10V210"/><path class="l1" style="stroke-width:24" d="M320 32H348M320 80H376M320 128H450M320 176H480"/><path class="l2" style="stroke-width:24" d="M320 32H300M320 80H280M320 128H160M320 176H270"/>
<text x="4" y="37">Mais do mesmo</text><text x="4" y="85">Inverno</text><text x="4" y="133">Filial</text><text x="4" y="181">Quiosque antes</text>
<text x="356" y="37">+14</text><text x="384" y="85">+28</text><text x="458" y="133">+65</text><text x="488" y="181">+80</text>
<text x="292" y="37" text-anchor="end">−10</text><text x="272" y="85" text-anchor="end">−20</text><text x="152" y="133" text-anchor="end">−80</text><text x="262" y="181" text-anchor="end">−25</text>
<text x="196" y="230" text-anchor="end">Limite do caixa: −60</text><text class="t2" x="308" y="230" text-anchor="end">Pior caso</text><text class="t1" x="332" y="230">Ganho médio</text></svg><figcaption>Só a filial direta tem um pior caso além do que a empresa aguenta.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>Por que não a filial?</strong> Em média, ganha 65. Na metade ruim dos casos, perde 80, e só há 60 em caixa.</li>
<li><strong>De onde vêm os 80 do quiosque?</strong> Se o teste for bom, a filial rende 330 − 120 = 210. Metade de 210 é 105. Menos os 25 do quiosque, pagos sempre: 80.</li>
<li><strong>Por que o teste aumenta o ganho?</strong> Porque evita abrir a filial nos casos ruins. Paga-se 25 para não perder 80.</li>
<li><strong>E o dinheiro da filial?</strong> Os 120 ainda não existem. Com um verão de vendas para mostrar, fica mais fácil conseguir um sócio ou um empréstimo.</li>
<li><strong>O que ainda é suposição?</strong> Que o quiosque revela a verdade. Um verão bom não garante o inverno. Na vida real, o teste reduz a dúvida, não a elimina.</li></ol>
<p>O cardápio de inverno também não compete com o quiosque: usa outra época do ano e cabe no caixa junto com ele.</p>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>As chances são palpites.</strong> Mude os 50% para 40% e veja se a escolha continua a mesma.</li>
<li><strong>Testar também tem custo.</strong> Se rivais correm para ocupar o lugar, esperar um ano pode sair caro.</li>
<li><strong>O novo pode roubar do velho.</strong> Se o café tirar vendas do sorvete, desconte.</li>
<li><strong>A matriz não escolhe.</strong> Ela mostra o que é novo, não o que é bom.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Fazer um pouco de tudo e nada direito.</li>
<li>Escolher pelo ganho máximo, sem olhar o pior caso.</li>
<li>Usar "sinergia" sem número.</li>
<li>Continuar uma expansão ruim para justificar o que já foi gasto.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: quais são os quatro caminhos? Por que o ganho médio não basta? Quando vale a pena fazer um teste antes?</p>
<details><summary>Conferir</summary><ul>
<li>Penetração, desenvolvimento de produto, desenvolvimento de mercado e diversificação.</li>
<li>Porque esconde o pior caso, que pode ser maior do que a empresa aguenta.</li>
<li>Quando a dúvida é grande, a decisão é difícil de desfazer e o teste custa pouco perto da perda que evita.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Cenários (4.3) e investimentos (4.4):</strong> as contas por trás de cada opção.</li>
<li><strong>Execução e indicadores (6.4):</strong> como saber se o caminho escolhido está funcionando.</li>
<li><strong>Entrada no mercado (10.2):</strong> os primeiros passos em um lugar novo.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>KENNEDY, Reed (adapt.). <em>Strategic Management</em>. Blacksburg: Virginia Tech Publishing, 2020. Livro introdutório gratuito, em inglês.</li>
<li>ANSOFF, H. Igor. Strategies for Diversification. <em>Harvard Business Review</em>, 1957.</li></ul>` }
],
exercicios: [
{ id: '6.3-01', tipo: 'escolha', comp: 'estrategia', secao: 'direcoes',
  enunciado: 'Uma autoescola estuda quatro ideias. Qual delas é uma diversificação?',
  dica: 'Procure a que é nova nas duas perguntas: o produto e o público.',
  ops: [
    { t: 'Oferecer aulas de reforço a quem já tirou a carteira ali.', d: 'O serviço muda, mas o público é o de sempre: seus ex-alunos.', c: 'É desenvolvimento de produto. A confiança deles viaja junto.' },
    { t: 'Abrir uma unidade igual em uma cidade vizinha.', d: 'O serviço é o mesmo. Muda o lugar.', c: 'É desenvolvimento de mercado. O que se sabe fazer continua valendo.' },
    { t: 'Dar desconto a quem indicar um amigo do bairro.', d: 'Mesmo serviço, mesmo público. Só se busca vender mais.', c: 'É penetração, o caminho com menos novidade.' },
    { t: 'Vender um sistema de gestão de frotas a transportadoras.', forte: 1, d: 'Produto novo e cliente novo. Quase nada do que a autoescola sabe se aproveita.', c: 'Pode até dar certo, mas a empresa começaria do zero nas duas frentes. O risco pede um ganho e um teste à altura.' }],
  comp_txt: 'Conte as novidades para a empresa: nenhuma, uma ou duas.',
  principio: 'Cada novidade é uma suposição a mais que precisa dar certo.' },
{ id: '6.3-02', tipo: 'escolha', comp: 'estrategia', secao: 'escolher',
  enunciado: 'Uma confeitaria famosa por bolos de casamento sob medida quer vender bolos congelados em supermercados. A dona argumenta: "Nossa marca é amada, vamos levar nossa vantagem para um mercado maior". Qual pergunta ajuda mais?',
  dica: 'De onde vem a vantagem de hoje? Ela sobrevive ao congelador?',
  ops: [
    { t: 'O que os clientes amam continua existindo em um bolo congelado?', forte: 1, d: 'Hoje compram atenção, desenho único e frescor. No supermercado, contam preço, validade e espaço na prateleira.', c: 'Talvez só o nome viaje. Nesse caso, a confeitaria seria uma novata em um jogo de indústrias, e com a marca em risco.' },
    { t: 'Quantos supermercados existem na região para negociar?', d: 'Ajuda a medir o alvo, mas antes é preciso ter um motivo para ganhar lá.', c: 'Ela teria uma lista de compradores e nenhum argumento para eles.' },
    { t: 'Quanto custa uma câmara fria com capacidade suficiente?', d: 'É necessário no plano. Não diz se alguém escolheria o bolo.', c: 'O orçamento ficaria pronto antes da estratégia.' },
    { t: 'Que nome e embalagem combinam com o novo produto?', d: 'É uma boa pergunta para quem já decidiu.', c: 'A equipe passaria semanas na caixa e um minuto no que vai dentro.' }],
  comp_txt: 'O mercado maior é atraente. A pergunta é se a vantagem cabe nele.',
  principio: 'Vantagem não viaja sozinha. Verifique se o que a cria vai junto.' },
{ id: '6.3-03', tipo: 'calculo', comp: 'analise', secao: 'escolher',
  gera() { let v; do { const s = [20, 25, 30, 40, 60, 70, 75, 80][sorteia(0, 7)]; v = { s, g: sorteia(4, 15) * 20000, l: sorteia(1, 5) * 20000 }; } while ((x => !x || [v.s * v.g, 100 * (v.g - v.l), v.s * (v.g - v.l), v.s * v.g + (100 - v.s) * v.l].some(y => Math.abs(y) === Math.abs(x)))(v.s * v.g - (100 - v.s) * v.l)); return v; },
  enunciado: v => `Uma expansão tem ${v.s}% de chance de dar certo e gerar um ganho de ${reais(v.g)}. Se der errado, a perda é de ${reais(v.l)}. Qual é o valor esperado?`,
  resposta: v => (v.s * v.g - (100 - v.s) * v.l) / 100, dica: 'Multiplique cada resultado pela sua chance. A perda entra com sinal negativo.',
  erros: [[v => v.s * v.g / 100, 'Você esqueceu os casos em que dá errado.'], [v => v.g - v.l, 'Falta considerar as chances de cada resultado.'], [v => v.s * (v.g - v.l) / 100, 'A perda acontece nos outros casos, não nos mesmos em que há ganho.'], [v => (v.s * v.g + (100 - v.s) * v.l) / 100, 'A perda diminui o resultado. Ela entra com sinal negativo.']],
  resolucao: v => { const a = v.s * v.g / 100, b = (100 - v.s) * v.l / 100, e = a - b; return `${v.s}% × ${reais(v.g)} = ${reais(a)}. ${100 - v.s}% × ${reais(v.l)} = ${reais(b)}. ${reais(a)} − ${reais(b)} = <strong>${e < 0 ? '−' : ''}${reais(Math.abs(e))}</strong>. ${e > 0 ? `Em média, compensa. Falta perguntar se a empresa aguenta perder ${reais(v.l)} em uma única tentativa.` : 'Em média, perde dinheiro, mesmo que o ganho possível pareça atraente.'}`; },
  principio: 'O valor esperado compara apostas. O pior caso diz se você pode apostar.' },
{ id: '6.3-04', tipo: 'escolha', comp: 'financeiro', secao: 'como',
  enunciado: 'Uma rede de clínicas vai comprar uma concorrente por R$ 5 milhões. Sozinha, a concorrente vale R$ 4 milhões. O presidente explica: "A sinergia compensa a diferença". O que o conselho deveria pedir?',
  dica: 'A diferença é de R$ 1 milhão. De onde virá esse dinheiro?',
  ops: [
    { t: 'Que a compra seja feita logo, antes que outra rede a faça.', d: 'A pressa pode ser real, e é justamente quando se paga demais.', c: 'O conselho aprovaria uma palavra no lugar de uma conta.' },
    { t: 'Um desconto até R$ 4 milhões, que é o valor justo.', d: 'Seria ótimo, mas dificilmente alguém vende por esse valor. E a sinergia pode justificar mais.', c: 'A negociação travaria sem que se soubesse até onde ir.' },
    { t: 'A lista de custos que somem e vendas que surgem, com donos.', forte: 1, d: 'Transforma a palavra em itens que podem ser conferidos: quanto, quando e quem responde por isso.', c: 'Se um laboratório comum economizar R$ 300 mil por ano, já se pode discutir. Também é preciso descontar o custo de juntar as equipes.' },
    { t: 'Uma pesquisa para saber se as equipes gostam da ideia.', d: 'As pessoas importam muito para dar certo. Mas o entusiasmo delas não mede R$ 1 milhão.', c: 'O conselho teria apoio e nenhuma conta.' }],
  comp_txt: 'Ninguém é contra a sinergia. O problema é pagar por ela antes de encontrá-la.',
  principio: 'Se a sinergia não cabe em uma lista com valores, ela ainda é só uma esperança.' },
{ id: '6.3-05', tipo: 'escolha', comp: 'estrategia', secao: 'escolher',
  enunciado: 'Uma escola de culinária quer entrar no ensino on-line. Pode construir um estúdio próprio, por R$ 200 mil, com contrato de três anos, ou alugar um por R$ 3 mil ao mês. Usando muito, o próprio sai mais barato. Ninguém sabe quantos alunos virão. O que você recomendaria?',
  dica: 'O que ela saberá daqui a três meses que não sabe hoje?',
  ops: [
    { t: 'O próprio, pois o custo por aula será menor.', d: 'Só será menor se houver muitas aulas, e isso é o que ninguém sabe.', c: 'Se os alunos não vierem, o estúdio barato por aula sairá caríssimo.' },
    { t: 'O alugado por alguns meses, com uma meta para decidir.', forte: 1, d: 'Paga um pouco mais por aula para poder parar. A meta impede que o "provisório" vire eterno.', c: 'Por exemplo: "com 300 alunos em quatro meses, construímos". O aluguel compra a informação que falta.' },
    { t: 'Nenhum, até que uma pesquisa mostre quantos alunos virão.', d: 'A pesquisa ajuda, mas diz o que as pessoas pretendem. O teste mostra o que fazem.', c: 'Meses de espera por uma certeza que não chega por questionário.' },
    { t: 'O alugado para sempre, pois evita qualquer risco grande.', d: 'Protege do fracasso e também cobra caro pelo sucesso.', c: 'Com muitos alunos, a escola pagaria a mais todos os meses.' }],
  comp_txt: 'O próprio é melhor em um futuro, o alugado, em outro. Alugar por um tempo é o que permite descobrir em qual se está.',
  principio: 'Enquanto a dúvida for grande, pague um pouco mais para poder mudar de ideia.' },
{ id: '6.3-06', tipo: 'ordem', comp: 'estrategia', secao: 'escolher',
  enunciado: 'Uma rede de papelarias quer decidir como crescer. Coloque os passos na ordem mais sensata.',
  dica: 'Antes das opções, saiba para quê. Antes da aposta grande, a pequena.',
  itens: [['Definir para que crescer e quanto se pode perder.', 'O objetivo e o limite filtram as opções.'], ['Levantar opções diferentes, inclusive a de não crescer.', 'Duas opções parecidas são uma só.'], ['Comparar ganho, vantagem, pior caso e volta atrás.', 'As mesmas perguntas para todas.'], ['Testar a mais promissora em pequena escala.', 'Procure a suposição que mais assusta.'], ['Ampliar, ajustar ou parar conforme o resultado.', 'Com o critério definido antes do teste.']],
  principio: 'Propósito, opções, comparação, teste e só então escala.' },
{ id: '6.3-07', tipo: 'calculo', comp: 'financeiro', secao: 'limites',
  gera() { const m0 = sorteia(4, 8) * 5, m1 = m0 - sorteia(1, 2) * 5, k = [20, 30, 40, 50][sorteia(0, 3)]; return { m0, m1, k, n: sorteia(3, 12) * 100 }; },
  enunciado: v => `Uma marca lança uma versão mais simples do seu produto e vende ${v.n.toLocaleString('pt-BR')} unidades por mês, com margem de ${reais(v.m1)} cada. Mas ${v.k}% dessas vendas são de clientes que comprariam o produto antigo, que deixa ${reais(v.m0)}. Quanto o lançamento acrescenta de margem por mês?`,
  resposta: v => v.n * v.m1 - v.n * v.k / 100 * v.m0, dica: 'Some o que o novo traz e desconte o que o antigo deixou de trazer.',
  erros: [[v => v.n * v.m1, 'Faltou descontar as vendas perdidas do produto antigo.'], [v => v.n * (100 - v.k) / 100 * v.m1, 'Quem trocou também paga a margem do novo. O que se perde é a margem do antigo.'], [v => v.n * v.k / 100 * v.m0, 'Essa é só a margem perdida. Falta comparar com a que entrou.'], [v => v.n * (v.m1 - v.m0), 'Nem todos os clientes vieram do produto antigo.']],
  resolucao: v => { const a = v.n * v.m1, b = v.n * v.k / 100 * v.m0; return `O novo traz ${v.n.toLocaleString('pt-BR')} × ${reais(v.m1)} = ${reais(a)}. O antigo perde ${v.n * v.k / 100} × ${reais(v.m0)} = ${reais(b)}. Acréscimo: <strong>${reais(a - b)}</strong>. Mesmo assim, pode ser melhor perder uma venda para si do que para o rival.`; },
  principio: 'Meça um lançamento pelo que ele acrescenta, não pelo que ele vende.' },
{ id: '6.3-08', tipo: 'escolha', comp: 'pessoas', secao: 'direcoes',
  enunciado: 'Uma oficina de restauro de móveis tem três artesãs, lista de espera e boa margem. O contador sugere contratar dez pessoas e triplicar as vendas. As sócias gostam do trabalho com as mãos e do ritmo atual. O que você diria?',
  dica: 'O que as sócias querem que a empresa faça por elas?',
  ops: [
    { t: 'Que devem crescer, pois uma empresa parada sempre morre.', d: 'Parada no tamanho não é parada no tempo. Podem melhorar preço, técnica e margem.', c: 'As artesãs virariam gerentes de um trabalho que deixariam de fazer.' },
    { t: 'Que o contador não entende de arte e deve ser ignorado.', d: 'Ele viu algo real: há procura não atendida. A resposta a isso é que pode ser outra.', c: 'Um bom sinal seria jogado fora junto com a sugestão.' },
    { t: 'Que crescer é uma opção, e a fila também permite subir o preço.', forte: 1, d: 'A lista de espera mostra que o preço pode ser baixo. Há mais de um jeito de ganhar mais, e o tamanho é só um deles.', c: 'As sócias podem escolher sabendo do que abrem mão. Convém também pensar no que acontece se uma delas parar.' },
    { t: 'Que contratem só cinco pessoas, como um meio-termo.', d: 'O meio-termo não responde à pergunta: elas querem uma empresa maior?', c: 'Teriam metade dos problemas de crescer sem ter decidido crescer.' }],
  comp_txt: 'A recomendação do contador depende de um objetivo que ninguém perguntou às donas.',
  principio: 'Crescer é um meio. Pergunte de que fim.' },
{ id: '6.3-09', tipo: 'escolha', comp: 'estrategia', secao: 'como',
  enunciado: 'Uma marca brasileira de cosméticos quer vender no Peru, onde nunca atuou. O mercado é promissor, e as regras sanitárias e os hábitos são diferentes. Ela tem bom produto e pouco dinheiro. Qual meio parece mais adequado para começar?',
  dica: 'O que falta à marca, e quem já tem isso?',
  ops: [
    { t: 'Uma parceria com uma distribuidora local por prazo definido.', forte: 1, d: 'O que falta é conhecimento do lugar e acesso às lojas, e a parceira tem os dois. O prazo permite rever.', c: 'A marca ganha menos por unidade e aprende mais rápido. O contrato deve garantir que ela receba os dados das vendas.' },
    { t: 'Comprar uma marca peruana, para já ter clientes e lojas.', d: 'Resolveria quase tudo, menos o dinheiro, que é pouco.', c: 'A empresa se endividaria para entrar em um país que ainda não entende.' },
    { t: 'Abrir uma filial própria, para controlar cada detalhe.', d: 'O controle ajuda quem sabe o que fazer. Aqui, ela ainda não sabe.', c: 'Pagaria para cometer sozinha erros que uma parceira já conhece.' },
    { t: 'Vender pela internet do Brasil, sem ninguém no país.', d: 'Parece um teste barato, mas as regras sanitárias valem também para o que chega pelo correio.', c: 'Produtos poderiam ficar retidos, e o teste mediria a alfândega, não o interesse.' }],
  comp_txt: 'Cada meio resolve uma falta. A pergunta é qual falta é a sua.',
  principio: 'Escolha o meio pelo que lhe falta, não pelo que impressiona mais.' },
{ id: '6.3-10', tipo: 'escrita', comp: 'estrategia', secao: 'escolher',
  enunciado: 'Escolha um pequeno negócio que você conhece e dê a ele três opções de crescimento, em pelo menos dois quadros da matriz. Compare o ganho, o motivo para vencer, o pior caso e a chance de voltar atrás. Recomende uma e descreva um teste barato para ela.',
  referencia: 'Exemplo: o açougue do Seu Jorge. 1) Penetração: entregar no bairro. Ganho pequeno, pior caso baixo, dá para parar em um dia. 2) Produto novo: carnes temperadas prontas para assar. Ganho médio, usa o que ele já sabe, e o pior caso é perder carne. 3) Mercado novo: vender a restaurantes. Ganho maior, mas eles pagam a prazo e exigem preço, e não sei por que o escolheriam. Recomendo a 2: os clientes já confiam no gosto dele e perguntam como temperar. Teste: por quatro sábados, preparar 15 quilos com encomenda antecipada. Se mais de 80% for encomendado antes das 10h na última semana, ele amplia. Se não, volta ao que fazia, com perda pequena. Pode ser que as temperadas tirem vendas da carne comum, e eu contaria isso também.',
  criterios: ['Usou pelo menos dois quadros da matriz.', 'Comparou todas pelas mesmas perguntas.', 'Explicou por que o negócio venceria ali.', 'Considerou o pior caso e a volta atrás.', 'Propôs um teste com um critério definido antes.'],
  principio: 'Uma boa recomendação de crescimento vem com o jeito de descobrir que estava errada.' },
{ id: '6.3-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'como',
  gera() { const n = [4, 5][sorteia(0, 1)], a = sorteia(2, 9) * n * 100000, p = [10, 20, 30][sorteia(0, 2)]; return { n, a: a * 2, p, i: sorteia(1, 4) * n * 10000 }; },
  enunciado: v => `Uma empresa vale ${reais(v.a)} sozinha. O comprador paga ${v.p}% a mais e gastará ${reais(v.i)} para juntar as duas. Sem descontar o tempo, quanto de sinergia por ano é preciso para recuperar, em ${v.n} anos, só o que passou do valor dela?`,
  resposta: v => (v.a * v.p / 100 + v.i) / v.n, dica: 'O que foi pago além do valor da empresa? Inclua o custo de juntar as duas.',
  erros: [[v => v.a * v.p / 100 / v.n, 'Faltou o custo de juntar as empresas.'], [v => (v.a * (100 + v.p) / 100 + v.i) / v.n, 'O valor da própria empresa já vem com ela. A sinergia só precisa pagar o excesso.'], [v => v.a * v.p / 100 + v.i, 'Esse é o total a recuperar. Divida pelos anos.'], [v => (v.a * v.p / 100 - v.i) / v.n, 'O custo de juntar aumenta o que precisa ser recuperado.']],
  resolucao: v => { const x = v.a * v.p / 100; return `Pago a mais: ${v.p}% de ${reais(v.a)} = ${reais(x)}. Com ${reais(v.i)} para juntar: ${reais(x + v.i)}. ÷ ${v.n} anos = <strong>${reais((x + v.i) / v.n)}</strong> por ano. Agora a conversa fica concreta: que custos somem ou que vendas surgem para chegar a esse número?`; },
  principio: 'O preço pago a mais é uma promessa de sinergia com prazo e valor.' },
{ id: '6.3-O2', oraculo: 1, liga: ['1.3', '6.3'], tipo: 'escolha', comp: 'pessoas', secao: 'limites',
  enunciado: 'Uma rede de lanchonetes abriu uma filial em outra cidade. Em um ano, gastou R$ 400 mil e perdeu dinheiro todos os meses. Fechar custa R$ 30 mil. Continuar exige mais R$ 150 mil, e a melhor previsão é recuperar R$ 90 mil. O diretor diz: "Não podemos jogar fora R$ 400 mil". O que você responderia?',
  dica: 'Quais valores ainda dependem da decisão de hoje?',
  ops: [
    { t: 'Que ele tem razão: fechar tornaria a perda definitiva.', d: 'Os R$ 400 mil já se foram nos dois caminhos. Fechar não os perde de novo.', c: 'A rede colocaria mais R$ 150 mil atrás deles.' },
    { t: 'Que feche: continuar perde mais R$ 60 mil, e fechar, 30.', forte: 1, d: 'Daqui para a frente, continuar dá 90 − 150 = −60 mil. Fechar dá −30 mil. O passado não entra na conta.', c: 'O que os R$ 400 mil ainda podem render é aprendizado: por que a previsão falhou? Isso vale para a próxima filial.' },
    { t: 'Que continue mais seis meses e decida com mais dados.', d: 'Pode fazer sentido quando há algo novo a descobrir. Aqui, já há um ano de dados e uma previsão ruim.', c: 'Cada mês de espera custaria mais do que o último.' },
    { t: 'Que feche, pois um ano de prejuízo prova que foi um erro abrir.', d: 'Fechar está certo, mas o motivo não. Muitas filiais boas perdem no começo. O que decide é o futuro.', c: 'A mesma regra fecharia, um dia, uma filial prestes a dar lucro.' }],
  comp_txt: 'Duas opções chegam à mesma decisão. Uma olha para a frente. A outra julga pelo passado, como o diretor.',
  principio: 'Decida pelo que ainda vai gastar e receber. O resto é história.' },
{ id: '6.3-O3', oraculo: 1, liga: ['4.1', '6.3'], tipo: 'escolha', comp: 'financeiro', secao: 'direcoes',
  enunciado: 'Uma confecção pode dobrar as vendas entrando em uma grande rede de lojas. O pedido dá lucro. A rede paga em 90 dias, e a confecção paga tecido e costureiras em 15. O caixa cobre dois meses do ritmo atual. O que deveria ser decidido primeiro?',
  dica: 'Quem banca a produção até o primeiro pagamento chegar?',
  ops: [
    { t: 'Quantas costureiras contratar para atender o pedido.', d: 'É importante, mas só depois de saber como pagá-las até a rede pagar.', c: 'A equipe estaria pronta, e a folha, sem cobertura.' },
    { t: 'Se a marca da confecção aparecerá na etiqueta da roupa.', d: 'Importa para o futuro da marca. Não resolve o próximo mês.', c: 'A negociação gastaria seu melhor argumento na coisa errada.' },
    { t: 'Se o lucro do pedido compensa o trabalho de dobrar.', d: 'O texto diz que há lucro. O problema é que ele chega três meses depois das contas.', c: 'A análise aprovaria um pedido capaz de quebrar a empresa.' },
    { t: 'Como financiar o intervalo, ou com que parte começar.', forte: 1, d: 'Crescer prende dinheiro. Sem uma solução, o melhor pedido da história pode parar a confecção.', c: 'Pode pedir um adiantamento, entregar em lotes, negociar prazo com o fornecedor de tecido ou buscar crédito com o pedido na mão.' }],
  comp_txt: 'A 4.1 explica por que crescer consome caixa. A 6.3 põe isso entre os critérios da escolha.',
  principio: 'A pergunta não é só se o crescimento dá lucro. É se você chega vivo até ele.' },
{ id: '6.3-O4', oraculo: 1, liga: ['5.1', '6.3'], tipo: 'escolha', comp: 'analise', secao: 'escolher',
  enunciado: 'Para testar uma filial em outra cidade, uma sorveteria montou um quiosque por três meses: no verão, em frente à praia, com sorvete a preço de custo. Vendeu muito. Os sócios concluem: "A cidade aprovou, podemos abrir no centro". O que o teste realmente mostrou?',
  dica: 'Compare o quiosque com a futura loja: época, lugar e preço.',
  ops: [
    { t: 'Que a cidade gosta do sorvete e receberá bem a filial.', d: 'Mostrou que veranistas compram sorvete barato na praia. A filial será outra coisa.', c: 'A loja abriria no centro, em junho, com o preço cheio.' },
    { t: 'Que o ideal seria abrir a filial também na praia.', d: 'Talvez, mas o preço de custo e a alta temporada ainda distorcem o resultado.', c: 'Os sócios trocariam o endereço e manteriam a ilusão.' },
    { t: 'Que vende bem em condições que a filial não terá.', forte: 1, d: 'Um teste só responde pela situação que imita. Este imitou o melhor mês, o melhor lugar e um preço que não paga as contas.', c: 'Dá para corrigir: um mês no centro, com o preço real e fora da temporada. Se vender metade e pagar as contas, vale mais do que o sucesso na praia.' },
    { t: 'Nada, pois três meses são pouco tempo para concluir.', d: 'Um ano nas mesmas condições enganaria por mais tempo.', c: 'O problema não é a duração. É a diferença entre o teste e a decisão.' }],
  comp_txt: 'A 5.1 ensina a pedir um compromisso real. A 6.3 lembra que o teste deve se parecer com o que se vai decidir.',
  principio: 'Teste a situação que vai enfrentar, não a que gostaria de ter.' }
]});
