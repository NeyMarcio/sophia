CONTEUDO.unidades.push({
id: '2.3', titulo: 'Valor do dinheiro no tempo', modulo: 2, revisado: '24/12/2026',
objetivos: ['Explicar por que valores em datas diferentes não podem ser somados diretamente.', 'Calcular valor futuro e valor presente.', 'Comparar propostas de pagamento, inclusive as "sem juros".'],
abertura: {
  enunciado: 'Uma padaria precisa de um freezer de R$ 3.000. A loja oferece três parcelas de R$ 1.000, "sem juros", a primeira em 30 dias. À vista, há 10% de desconto. O dinheiro da padaria rende 1% ao mês. O que você faria?',
  ops: [
    { t: 'Pagar à vista, por R$ 2.700, com o dinheiro aplicado.', r: 'É a melhor opção para quem tem o dinheiro sobrando. As três parcelas equivalem hoje a R$ 2.941. À vista, a padaria economiza cerca de R$ 241 em valor de hoje.' },
    { t: 'Parcelar em três vezes, já que não há juros.', r: 'Há juros, só que escondidos. Quem recusa R$ 2.700 para pagar três parcelas de R$ 1.000 está pagando cerca de 5,5% ao mês. Pode fazer sentido se o dinheiro for fazer falta, mas "sem juros" não é.' },
    { t: 'Pegar R$ 2.700 emprestados, a 8% ao mês, para ter o desconto.', r: 'O desconto existe, mas o empréstimo o devora. Em três parcelas, seriam R$ 1.047,69 por mês, mais do que os R$ 1.000 da loja. O empréstimo só compensaria com taxa abaixo de 5,5% ao mês.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Decida antes de calcular. Depois você verá quanto custa, em reais de hoje, cada caminho.</p><!--ABERTURA-->` },
{ id: 'porque', t: 'Hoje vale mais do que amanhã', h: `
<p>Você prefere R$ 1.000 hoje ou R$ 1.000 daqui a um ano? Quase todo mundo escolhe hoje, e há três boas razões:</p>
<ul>
<li><strong>Oportunidade:</strong> o dinheiro de hoje pode render, quitar uma dívida ou aproveitar uma chance.</li>
<li><strong>Risco:</strong> uma promessa pode não ser cumprida.</li>
<li><strong>Inflação:</strong> a mesma quantia tende a comprar menos no futuro.</li></ul>
<p>Mesmo sem inflação e sem risco, a primeira razão continuaria valendo. É o custo de oportunidade, da unidade 2.1, aplicado ao dinheiro.</p>
<p>A consequência é importante: <strong>valores em datas diferentes são como valores em moedas diferentes</strong>. Não se somam dólares com reais sem converter. Também não se somam R$ 1.000 de hoje com R$ 1.000 do ano que vem sem trazê-los para a mesma data.</p>
<p class="pense"><strong>Pense:</strong> a taxa usada na conversão depende de quem decide. Para quem tem dinheiro aplicado, é o que ele renderia. Para quem está endividado, é o juro que deixaria de pagar.</p>` },
{ id: 'futuro', t: 'Juros sobre juros', h: `
<p>Você aplica R$ 1.000 a 10% ao ano. No primeiro ano, ganha R$ 100. No segundo, os 10% incidem sobre R$ 1.100, e você ganha R$ 110. São os <strong>juros compostos</strong>: juros que também rendem juros.</p>
<div class="conta"><p><strong>Valor futuro</strong> = valor presente × (1 + taxa)<sup>períodos</sup></p><p>1.000 × 1,10² = <strong>R$ 1.210</strong></p></div>
<p>Em dois anos, a diferença para os juros simples é de só R$ 10. Com o tempo, ela explode:</p>
<figure><svg viewBox="0 0 480 300" class="graf" role="img" aria-label="Mil reais a 10% ao ano durante 20 anos. Com juros simples, chegam a 3 mil. Com juros compostos, a 6.727 reais.">
<path class="eixo" d="M60 20V250H400"/><path class="l2" d="M60 218.6L145 202.9 230 187.1 315 171.4 400 155.7"/>
<path class="l1" d="M60 218.6L77 215.4 94 212 111 208.2 128 204 145 199.4 162 194.3 179 188.7 196 182.6 213 175.9 230 168.5 247 160.3 264 151.4 281 141.5 298 130.7 315 118.7 332 105.6 349 91.2 366 75.3 383 57.8 400 38.6"/>
<text x="66" y="16">Reais</text><text x="60" y="272" text-anchor="middle">0</text><text x="230" y="272" text-anchor="middle">10</text><text x="400" y="272" text-anchor="middle">20 anos</text><text x="52" y="223" text-anchor="end">1.000</text><text class="t1" x="408" y="42">6.727</text><text class="t2" x="408" y="160">3.000</text><text class="t1" x="330" y="78" text-anchor="end">Compostos</text><text class="t2" x="330" y="194">Simples</text></svg><figcaption>R$ 1.000 a 10% ao ano. A distância entre as linhas são os juros sobre os juros.</figcaption></figure>
<p>A mesma força trabalha contra quem deve. Uma dívida de R$ 1.000 a 10% <strong>ao mês</strong> chega a R$ 3.138 em um ano, e não a R$ 2.200.</p>
<p>A taxa e o período precisam combinar: taxa ao mês com número de meses, taxa ao ano com número de anos.</p>` },
{ id: 'presente', t: 'Trazer o futuro para hoje', h: `
<p>Se multiplicar leva um valor para o futuro, dividir o traz de volta. O <strong>valor presente</strong> é quanto uma quantia futura vale hoje, para uma certa taxa.</p>
<div class="conta"><p><strong>Valor presente</strong> = valor futuro ÷ (1 + taxa)<sup>períodos</sup></p><p>1.210 ÷ 1,10² = <strong>R$ 1.000</strong></p></div>
<p>Quanto maior a taxa ou mais distante a data, menos vale hoje. Com 10% ao ano, R$ 1.000 daqui a 20 anos equivalem a cerca de R$ 149 agora.</p>
<h3>Vários pagamentos</h3>
<p>Desenhe uma linha do tempo, traga cada pagamento separadamente para hoje e só então some. Assim, qualquer proposta pode ser comparada com outra:</p>
<ol><li>Liste todos os valores e suas datas.</li><li>Escolha uma taxa que represente a sua alternativa.</li><li>Traga tudo para a mesma data.</li><li>Compare, e considere também o risco e a folga no caixa.</li></ol>
<h3>E o "sem juros"?</h3>
<p>Quando existe desconto à vista, o preço verdadeiro é o preço à vista. A diferença para o valor parcelado são os juros, com outro nome.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>O dinheiro da padaria rende 1% ao mês. Essa é a taxa que representa a alternativa dela. Vamos trazer as três parcelas para hoje:</p>
<table><thead><tr><th>Parcela</th><th>Quando</th><th>Conta</th><th>Vale hoje</th></tr></thead><tbody>
<tr><td>R$ 1.000</td><td>1 mês</td><td>1.000 ÷ 1,01</td><td>990,10</td></tr><tr><td>R$ 1.000</td><td>2 meses</td><td>1.000 ÷ 1,01²</td><td>980,30</td></tr><tr><td>R$ 1.000</td><td>3 meses</td><td>1.000 ÷ 1,01³</td><td>970,59</td></tr>
<tr><td><strong>Total</strong></td><td></td><td></td><td><strong>2.940,99</strong></td></tr></tbody></table>
<h3>O raciocínio</h3>
<ol>
<li><strong>Parcelar tem uma vantagem?</strong> Tem. Pagar R$ 3.000 em três meses pesa como R$ 2.941 hoje, porque o dinheiro rende enquanto espera.</li>
<li><strong>Ela supera o desconto?</strong> Não. À vista, custa R$ 2.700. A economia é de R$ 241.</li>
<li><strong>Que juro está escondido?</strong> A taxa que faz as três parcelas valerem R$ 2.700 hoje é de cerca de 5,5% ao mês. É quanto a loja cobra pelo prazo.</li>
<li><strong>E se a padaria não tiver folga?</strong> A comparação muda. Se pagar à vista a obrigasse a usar um crédito de 8% ao mês, as parcelas da loja seriam a opção mais barata.</li></ol>
<p>A mesma oferta pode ser ruim para quem tem dinheiro parado e boa para quem está apertado. A conta é igual, a taxa de cada um é que muda.</p>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>A taxa é uma escolha.</strong> Pequenas mudanças alteram muito o resultado em prazos longos. Teste mais de uma.</li>
<li><strong>Descontar o futuro também tem ética.</strong> Com taxas altas, um dano daqui a 50 anos parece valer quase nada hoje. Para quem viver nele, não será assim.</li>
<li><strong>Nem tudo cabe na conta.</strong> Ficar sem nenhuma reserva para ganhar um desconto pode sair caro no primeiro imprevisto.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Somar valores de datas diferentes.</li>
<li>Misturar taxa anual com número de meses.</li>
<li>Escolher o financiamento só pela parcela que cabe no bolso.</li>
<li>Aceitar "sem juros" sem perguntar o preço à vista.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: por que R$ 1.000 hoje valem mais do que R$ 1.000 em um ano, mesmo sem inflação? Como se compara uma proposta parcelada com uma à vista?</p>
<details><summary>Conferir</summary><ul>
<li>Porque o dinheiro de hoje pode ser usado ou aplicado enquanto isso.</li>
<li>Trazendo todos os pagamentos para a mesma data, com a taxa que representa a sua alternativa.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Custo de oportunidade (2.1):</strong> a taxa é o custo de oportunidade do dinheiro.</li>
<li><strong>Juros e inflação (2.2):</strong> por que as taxas mudam ao longo do tempo.</li>
<li><strong>Capital de giro (4.1):</strong> quanto custa vender a prazo.</li>
<li><strong>Investimentos (4.4):</strong> o valor presente de um projeto inteiro.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>DAHLQUIST, Julie; KNIGHT, Rainford; ADAMS, Alan S. <em>Principles of Finance</em>. Houston: OpenStax, 2022. Gratuito, em inglês. Os capítulos 7 a 9 tratam do valor do dinheiro no tempo.</li>
<li>BRASIL. Lei nº 14.690, de 3 de outubro de 2023, artigo 28. Trata do limite de juros e encargos no cartão de crédito. Texto no site do Planalto.</li></ul>` }
],
exercicios: [
{ id: '2.3-01', tipo: 'escolha', comp: 'financeiro', secao: 'porque',
  enunciado: 'Imagine um país sem inflação, onde toda promessa é sempre cumprida. Ainda faria diferença receber R$ 1.000 hoje ou daqui a um ano?',
  dica: 'Tire a inflação e o risco da lista. Sobra alguma razão?',
  ops: [
    { t: 'Não, pois os R$ 1.000 comprariam exatamente as mesmas coisas.', d: 'Comprariam as mesmas coisas, mas em momentos diferentes. Você perde um ano de possibilidades.', c: 'Quem pensa assim emprestaria de graça por tempo indeterminado sem notar que cede algo.' },
    { t: 'Sim, pois o dinheiro de hoje pode ser usado durante esse ano.', forte: 1, d: 'Você poderia aplicá-lo, investir em algo ou simplesmente aproveitá-lo antes. É o custo de oportunidade.', c: 'Por isso haveria juros mesmo nesse país. Seriam menores, sem a parte que paga pela inflação e pelo risco.' },
    { t: 'Sim, pois é impossível ter certeza absoluta de receber no futuro.', d: 'É verdade no mundo real, mas o enunciado eliminou esse risco.', c: 'Atribuir tudo ao risco faria você aceitar esperar de graça sempre que confiasse em quem deve.' },
    { t: 'Não, pois os juros existem apenas para compensar a inflação.', d: 'A inflação é uma das razões, e o enunciado também a eliminou.', c: 'Essa ideia levaria a achar que, com inflação zero, um empréstimo deveria ser gratuito.' }],
  comp_txt: 'A pergunta remove duas das três razões para ver se a terceira se sustenta sozinha. Ela se sustenta.',
  principio: 'Tempo tem valor por si só.' },
{ id: '2.3-02', tipo: 'calculo', comp: 'financeiro', secao: 'futuro',
  gera() { return { p: sorteia(2, 9) * 1000, i: [10, 20][sorteia(0, 1)] }; },
  enunciado: v => `Você aplica ${reais(v.p)} a ${v.i}% ao ano, com juros compostos. Quanto terá depois de dois anos?`,
  resposta: v => v.p * (100 + v.i) ** 2 / 10000, dica: 'Calcule o total ao fim do primeiro ano. O segundo ano rende sobre esse total.',
  erros: [[v => v.p * (100 + 2 * v.i) / 100, 'Você usou juros simples. Faltaram os juros sobre os juros do primeiro ano.'], [v => v.p * (100 + v.i) / 100, 'Esse é o valor depois de um ano só.'], [v => v.p * (100 + v.i) ** 2 / 10000 - v.p, 'Esses são os juros ganhos. A pergunta pede o total.']],
  resolucao: v => { const a = v.p * (100 + v.i) / 100, b = v.p * (100 + v.i) ** 2 / 10000; return `Primeiro ano: ${reais(v.p)} × ${(1 + v.i / 100).toLocaleString('pt-BR')} = ${reais(a)}. Segundo ano: ${reais(a)} × ${(1 + v.i / 100).toLocaleString('pt-BR')} = <strong>${reais(b)}</strong>. Os juros sobre juros somaram ${reais(b - v.p * (100 + 2 * v.i) / 100)}.`; },
  principio: 'Nos juros compostos, cada período começa de onde o anterior parou.' },
{ id: '2.3-03', tipo: 'calculo', comp: 'financeiro', secao: 'presente',
  gera() { return { p: sorteia(2, 9) * 1000, i: [10, 20][sorteia(0, 1)] }; },
  enunciado: v => `Um cliente vai pagar ${reais(v.p * (100 + v.i) ** 2 / 10000)} daqui a dois anos. Seu dinheiro renderia ${v.i}% ao ano. Quanto esse pagamento vale hoje para você?`,
  resposta: v => v.p, dica: 'Que valor, aplicado hoje, chegaria a essa quantia em dois anos? Desfaça a multiplicação.',
  erros: [[v => Math.round(v.p * (100 + v.i) ** 2 / 10000 * (100 - 2 * v.i)) / 100, 'Você tirou a taxa duas vezes do valor futuro. Descontar é dividir, não subtrair a porcentagem.'], [v => v.p * (100 + v.i) / 100, 'Você trouxe o valor apenas um ano. Falta mais um.'], [v => Math.round(v.p * (100 + v.i) ** 2 / (100 + 2 * v.i)) / 100, 'Você usou juros simples para voltar. A divisão deve ser feita uma vez por ano.'], [v => Math.round(v.p * (100 + v.i) ** 2 / 10000 * (100 - v.i) ** 2 / 100) / 100, 'Você subtraiu a porcentagem a cada ano. Tirar 10% não desfaz um aumento de 10%. É preciso dividir.']],
  resolucao: v => { const f = v.p * (100 + v.i) ** 2 / 10000, t = (1 + v.i / 100).toLocaleString('pt-BR'); return `${reais(f)} ÷ ${t}² = <strong>${reais(v.p)}</strong>. Confira: ${reais(v.p)} aplicados por dois anos a ${v.i}% chegam exatamente a ${reais(f)}.`; },
  principio: 'Para trazer ao presente, divida. Subtrair a porcentagem dá outro número.' },
{ id: '2.3-04', tipo: 'escolha', comp: 'financeiro', secao: 'presente',
  enunciado: 'Uma loja anuncia: "R$ 1.200 em 12 vezes de R$ 100, sem juros. Ou R$ 1.080 à vista". Qual é a descrição mais precisa da oferta?',
  dica: 'Qual é o menor preço pelo qual a loja aceita vender o produto?',
  ops: [
    { t: 'Não há juros, e a loja dá um prêmio de R$ 120 a quem paga à vista.', d: 'É o que o anúncio quer que você pense. Se todos podem comprar por R$ 1.080, esse é o preço.', c: 'Você deixaria de perguntar quanto custa o prazo, que é a informação mais importante.' },
    { t: 'Os juros são de 10%, pois 120 é um décimo do preço de R$ 1.200.', d: 'Você viu que há juros. Mas o valor emprestado é R$ 1.080, e ele vai sendo devolvido aos poucos.', c: 'A taxa real fica perto de 1,7% ao mês, ou 22% ao ano. Chamar de "10%" faria o prazo parecer barato.' },
    { t: 'O preço é R$ 1.080, e os R$ 120 pagam pelo prazo.', forte: 1, d: 'O preço à vista é o preço do produto. O restante são juros com outro nome.', c: 'Se seu dinheiro rende menos do que a taxa escondida, pagar à vista compensa, desde que sobre alguma reserva.' },
    { t: 'A oferta é enganosa, então o melhor é não comprar nessa loja.', d: 'A linguagem confunde, mas a loja mostra os dois preços. Dá para decidir bem com eles.', c: 'Você poderia abrir mão do melhor preço da cidade por causa do anúncio.' }],
  comp_txt: 'A mais forte identifica primeiro o preço verdadeiro. Os juros aparecem sozinhos na diferença.',
  principio: 'Diante de um "sem juros", pergunte: quanto custa à vista?' },
{ id: '2.3-05', tipo: 'escolha', comp: 'analise', secao: 'presente',
  enunciado: 'Um comprador oferece R$ 50 mil hoje pelo seu carro de entregas. Outro oferece R$ 54 mil daqui a um ano, com garantia sólida. Seu dinheiro renderia 12% ao ano. Você não precisa do carro nem do dinheiro agora. Qual proposta é melhor?',
  dica: 'Se você aceitar os R$ 50 mil, quanto terá daqui a um ano?',
  ops: [
    { t: 'A de R$ 54 mil, pois são R$ 4 mil a mais e o pagamento é garantido.', d: 'A garantia elimina o risco, mas não o custo de esperar.', c: 'Você receberia R$ 54 mil quando poderia ter R$ 56 mil na mesma data.' },
    { t: 'A de R$ 50 mil, que viraria R$ 56 mil no mesmo prazo.', forte: 1, d: '50 × 1,12 = 56. Ou, trazendo para hoje: 54 ÷ 1,12 = 48,2. Pelos dois lados, a primeira vence.', c: 'A segunda só empataria com uma oferta de R$ 56 mil. Agora você tem um número para negociar.' },
    { t: 'São equivalentes, pois a diferença de 8% apenas cobre a inflação.', d: 'A inflação não foi informada. E a comparação deve usar sua melhor alternativa, que rende 12%.', c: 'Tratar como empate faria você perder R$ 2 mil por não fazer uma multiplicação.' },
    { t: 'A de R$ 50 mil, pois dinheiro na mão é sempre melhor que promessa.', d: 'A escolha está certa, mas a razão falharia se a oferta futura fosse de R$ 70 mil.', c: 'Quem segue o ditado sem calcular recusa bons negócios junto com os ruins.' }],
  comp_txt: 'Duas alternativas escolhem os R$ 50 mil. Só uma mostra a partir de que valor mudaria de ideia.',
  principio: 'Traga tudo para a mesma data. Depois compare.' },
{ id: '2.3-06', tipo: 'ordem', comp: 'analise', secao: 'presente',
  enunciado: 'Um fornecedor apresentou três formas de pagamento bem diferentes. Coloque os passos para compará-las em ordem.',
  dica: 'A conta vem no meio, não no começo nem no fim.',
  itens: [['Listar todos os pagamentos de cada proposta, incluindo taxas.', 'Um custo esquecido estraga qualquer comparação.'], ['Colocar cada valor em uma linha do tempo.', 'Datas diferentes ficam visíveis, e os erros também.'], ['Escolher a taxa que representa a sua alternativa.', 'Ela depende da sua situação, não da do fornecedor.'], ['Trazer cada valor para hoje e somar por proposta.', 'Só depois de trazidos à mesma data os valores podem ser somados.'], ['Comparar os totais e pesar o risco e a folga no caixa.', 'O menor valor presente pode não ser a melhor escolha se deixar a empresa sem reserva.']],
  principio: 'Primeiro as datas, depois a taxa, depois a soma.' },
{ id: '2.3-07', tipo: 'escolha', comp: 'financeiro', secao: 'futuro',
  enunciado: 'João deve R$ 1.000 a uma financeira, a 10% ao mês. Ele calcula: "Se eu não pagar por um ano, devo R$ 1.000 mais 12 vezes R$ 100, ou seja, R$ 2.200". Qual é o erro, e que tamanho ele tem?',
  dica: 'No segundo mês, os 10% incidem sobre R$ 1.000?',
  ops: [
    { t: 'Pequeno: os juros compostos levariam a dívida a cerca de R$ 2.300.', d: 'O tipo de erro está certo, mas o tamanho não. Com taxas altas, o efeito é enorme.', c: 'João adiaria o pagamento achando que a diferença é tolerável.' },
    { t: 'Nenhum: 10% de R$ 1.000 são R$ 100 por mês, durante doze meses.', d: 'Seria assim se os juros incidissem sempre sobre os R$ 1.000 iniciais. Eles incidem sobre o total devido.', c: 'É exatamente o raciocínio que transforma uma dívida pequena em um problema grande.' },
    { t: 'Grande: a dívida passaria de R$ 12 mil, pois cresce sem parar.', d: 'Você percebeu o perigo, mas exagerou. Cada mês multiplica a dívida por 1,10.', c: 'Um número assustador e errado pode levar ao desespero, quando a situação ainda tem solução.' },
    { t: 'Grande: a dívida passaria de R$ 3.100, quase mil a mais do que ele pensa.', forte: 1, d: '1.000 × 1,10¹² = R$ 3.138. São R$ 938 de juros sobre juros.', c: 'Trocar essa dívida por outra mais barata, mesmo a 4% ao mês, faria uma diferença enorme: R$ 1.601 no mesmo prazo. No cartão de crédito, a lei brasileira limita juros e encargos ao valor original da dívida.' }],
  comp_txt: 'Reconhecer os juros compostos é metade da resposta. A outra metade é ter noção de quanto pesam.',
  principio: 'Com taxas altas, o tempo é o maior credor.' },
{ id: '2.3-08', tipo: 'escolha', comp: 'financeiro', secao: 'limites',
  enunciado: 'Uma oficina precisa de R$ 10 mil. O banco cobra 2% ao mês e oferece 24 parcelas de R$ 529 ou 60 parcelas de R$ 288. O dono prefere a segunda, "porque a parcela é bem menor". Qual é a melhor orientação?',
  dica: 'Multiplique cada parcela pelo número de meses. Depois pergunte o que a diferença de R$ 241 por mês faria.',
  ops: [
    { t: 'Aceitar as 60, pois uma parcela menor sempre dá mais segurança.', d: 'A folga mensal tem valor, mas "sempre" esconde o preço dela.', c: 'Ele pagaria R$ 17.280 no total, contra R$ 12.696, sem perceber que comprou tempo por R$ 4.584.' },
    { t: 'Fazer as 24, pois pagar menos juros no total é sempre melhor.', d: 'O total é menor, mas a comparação soma valores de datas diferentes e ignora se a parcela cabe.', c: 'Se a parcela de R$ 529 apertar o caixa, um único atraso pode custar mais do que a economia.' },
    { t: 'Ver se a parcela maior cabe com folga e o que ele faria com a diferença.', forte: 1, d: 'As duas têm a mesma taxa. A escolha depende da folga no caixa e de o dinheiro liberado render mais ou menos de 2% ao mês.', c: 'Se cabe e a diferença ficaria parada, 24 é melhor. Se ela evita um crédito mais caro, 60 pode ser. Também vale perguntar sobre quitar antes.' },
    { t: 'Recusar as duas, pois 2% ao mês é uma taxa alta para uma oficina.', d: 'Pode haver taxa melhor, e vale procurar. Mas o enunciado não diz para que serve o dinheiro.', c: 'Se ele comprar uma ferramenta que rende 5% ao mês, recusar sairia mais caro.' }],
  comp_txt: 'Parcela menor e total menor são atalhos. A mais forte olha o caixa e a alternativa.',
  principio: 'Uma parcela pequena por muito tempo é uma forma cara de comprar tranquilidade. Às vezes vale. Saiba o preço.' },
{ id: '2.3-09', tipo: 'escolha', comp: 'analise', secao: 'limites',
  enunciado: 'Dois projetos prometem R$ 100 mil daqui a cinco anos. O primeiro é um contrato com um cliente sólido. O segundo é um produto novo, em um mercado incerto. Um colega usa a mesma taxa para calcular o valor presente dos dois. O que você diria?',
  dica: 'Você pagaria hoje o mesmo valor pelas duas promessas?',
  ops: [
    { t: 'Que está correto, pois o valor e o prazo são exatamente iguais.', d: 'Valor e prazo são iguais, mas a chance de receber, não.', c: 'A empresa trataria uma aposta como se fosse uma certeza e escolheria mal entre as duas.' },
    { t: 'Que o segundo deveria ter uma taxa maior, por ser mais incerto.', forte: 1, d: 'Exigir mais de quem oferece mais risco reduz o valor presente da promessa incerta.', c: 'Outra forma é estimar cenários, com suas chances, como na unidade 1.3. O importante é que o risco apareça em algum lugar da conta.' },
    { t: 'Que o segundo deveria ter uma taxa menor, para incentivar a inovação.', d: 'Incentivar o novo pode ser uma boa decisão, mas mexer na taxa esconde o risco em vez de assumi-lo.', c: 'O projeto pareceria valer mais justamente por ser mais arriscado.' },
    { t: 'Que o segundo deve ser descartado, pois não há como prever nada.', d: 'Incerteza não é ausência de informação. É possível estimar e testar.', c: 'A empresa só faria o que já conhece, o que também é um risco.' }],
  comp_txt: 'A mais forte inclui o risco na avaliação sem proibi-lo nem disfarçá-lo.',
  principio: 'Promessas mais arriscadas devem prometer mais.' },
{ id: '2.3-10', tipo: 'escrita', comp: 'comunicacao', secao: 'presente',
  enunciado: 'Encontre uma oferta parcelada, real ou lembrada. Explique qual parece ser o preço verdadeiro, o que o prazo custa e em que situação você escolheria cada forma de pagamento.',
  referencia: 'Exemplo: vi um celular por 10 vezes de R$ 150 ou R$ 1.350 à vista. O preço verdadeiro é R$ 1.350, porque é o que a loja aceita receber hoje. Os outros R$ 150 pagam pelo prazo. Se eu tivesse o dinheiro e ainda sobrasse uma reserva, pagaria à vista. Se pagar à vista me deixasse sem nada, escolheria o prazo, sabendo que ele tem um custo. Se o celular atual ainda funciona, existe uma terceira opção: juntar R$ 150 por mês e comprar à vista em nove meses.',
  criterios: ['Identificou o preço à vista como referência.', 'Disse quanto custa o prazo.', 'Considerou a reserva ou a folga no caixa.', 'Mostrou que a escolha depende da situação de quem compra.', 'Pensou em alguma alternativa além das duas oferecidas.'],
  principio: 'A melhor opção nem sempre está no anúncio.' },
{ id: '2.3-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'presente', unidade_resp: '% ao mês', rotulo: 'Sua resposta, em % ao mês',
  gera() { return { v: sorteia(2, 9) * 1000, r: sorteia(2, 8) }; },
  enunciado: v => `Um cliente vai pagar ${reais(v.v * (100 + v.r) / 100)} daqui a um mês. O banco oferece antecipar o valor: você recebe ${reais(v.v)} hoje, e o banco fica com o pagamento. Que taxa mensal você estaria pagando?`,
  resposta: v => v.r, dica: 'É como um empréstimo: quanto você recebe hoje, e quanto devolve em um mês?',
  erros: [[v => v.v * v.r / 100, 'Esse é o custo em reais. A pergunta pede a taxa, em porcentagem.'], [v => Math.round(v.r / (100 + v.r) * 10000) / 100, 'Você dividiu pelo valor futuro. Os juros incidem sobre o que você recebe hoje.']],
  resolucao: v => `Você recebe ${reais(v.v)} e abre mão de ${reais(v.v * (100 + v.r) / 100)}. O custo é de ${reais(v.v * v.r / 100)}. ${reais(v.v * v.r / 100)} ÷ ${reais(v.v)} = <strong>${v.r}% ao mês</strong>, ou cerca de ${((1 + v.r / 100) ** 12 * 100 - 100).toLocaleString('pt-BR', { maximumFractionDigits: 0 })}% ao ano se for repetido todo mês. Se a conta for feita sobre o valor futuro, o número sai um pouco menor.`,
  principio: 'Antecipar o que você tem a receber é tomar emprestado com outro nome.' },
{ id: '2.3-O2', oraculo: 1, liga: ['2.2', '2.3'], tipo: 'escolha', comp: 'estrategia', secao: 'presente',
  enunciado: 'Uma empresa vende um serviço por contrato de cinco anos: R$ 10 mil por ano, sem reajuste. O vendedor diz: "É um contrato de R$ 50 mil". A inflação esperada é de 5% ao ano. O que ele não está vendo?',
  dica: 'O que compram os R$ 10 mil do quinto ano?',
  ops: [
    { t: 'Que o contrato vale menos hoje, e a perda aumenta a cada ano.', forte: 1, d: 'Com pagamentos ao fim de cada ano, só pela inflação os R$ 50 mil equivalem a cerca de R$ 43 mil de hoje. O quinto ano compra o que R$ 7.835 compram agora.', c: 'Uma cláusula de reajuste resolveria a maior parte. E há o custo de oportunidade, que reduz ainda mais o valor.' },
    { t: 'Que o contrato é longo demais, e nenhum cliente fica cinco anos.', d: 'O risco de rompimento existe, mas é uma suposição, e o problema apareceria mesmo com todos os pagamentos em dia.', c: 'Encurtar o contrato sem reajuste repetiria o erro em menor escala.' },
    { t: 'Que o valor total deveria incluir os impostos sobre os R$ 50 mil.', d: 'Impostos importam para o ganho final, mas não explicam a perda ao longo do tempo.', c: 'A empresa calcularia com cuidado o imposto sobre um valor que já está superestimado.' },
    { t: 'Nada: R$ 10 mil por ano durante cinco anos são mesmo R$ 50 mil.', d: 'A soma está certa como registro. Como valor, mistura reais de cinco anos diferentes.', c: 'Um contrato rival de R$ 46 mil pago hoje pareceria pior, quando é melhor.' }],
  comp_txt: 'A inflação da unidade 2.2 mostra o que cada parcela compra. A 2.3 ensina a trazê-las para a mesma data.',
  principio: 'Somar anos diferentes é somar moedas diferentes.' },
{ id: '2.3-O3', oraculo: 1, liga: ['1.3', '2.3'], tipo: 'escolha', comp: 'analise', secao: 'presente',
  enunciado: 'Uma empresa pagou 30 das 48 parcelas de uma máquina. Restam 18 de R$ 1.000. O banco aceita R$ 15 mil para quitar hoje. O diretor hesita: "Já pagamos R$ 30 mil, agora quero ir até o fim". Que comparação importa?',
  dica: 'Quais valores ainda dependem da decisão?',
  ops: [
    { t: 'Entre os R$ 30 mil já pagos e o preço original da máquina.', d: 'Pode ensinar algo sobre a compra, mas nenhum desses valores muda com a decisão de hoje.', c: 'O diretor passaria a reunião julgando o passado e deixaria a oferta vencer.' },
    { t: 'Entre os R$ 15 mil de hoje e os R$ 18 mil que ainda faltam pagar.', d: 'Está muito perto. Os valores certos estão aí, mas em datas diferentes.', c: 'Parece uma economia de R$ 3 mil. Só que esses R$ 15 mil também poderiam render durante 18 meses.' },
    { t: 'Entre os R$ 45 mil no total e os R$ 48 mil do contrato inteiro.', d: 'Mistura o que já foi gasto com o que ainda falta, e soma datas diferentes.', c: 'A diferença de R$ 3 mil parece pequena perto de R$ 48 mil e pode levar a ignorar uma boa oferta.' },
    { t: 'Entre os R$ 15 mil e o valor presente das 18 parcelas que faltam.', forte: 1, d: 'O passado sai da conta, e o futuro vem para hoje. A quitação equivale a um ganho de cerca de 2% ao mês.', c: 'Se o dinheiro da empresa rende menos do que isso e sobra reserva, vale quitar. Se faltaria dinheiro para o mês, não.' }],
  comp_txt: 'O custo afundado, da unidade 1.3, elimina os R$ 30 mil. O valor presente, da 2.3, torna o resto comparável.',
  principio: 'Esqueça o que já pagou. Traga para hoje o que ainda falta.' },
{ id: '2.3-O4', oraculo: 1, tipo: 'escolha', comp: 'financeiro', secao: 'limites',
  enunciado: 'Duas máquinas custam R$ 5 mil. A primeira economiza R$ 500 por mês e dura 12 meses. A segunda economiza R$ 250 por mês e dura 60 meses. O gerente escolhe a primeira, "porque se paga em 10 meses, e a outra leva 20". O que falta nesse critério?',
  dica: 'O que cada máquina faz depois de se pagar?',
  ops: [
    { t: 'Nada: recuperar o dinheiro mais rápido é o que importa.', d: 'A rapidez reduz o risco e é uma boa informação. Mas diz quando o ganho começa, não quanto ele dura.', c: 'A empresa trocaria de máquina todo ano e ganharia R$ 1.000 de cada vez.' },
    { t: 'Falta olhar o que acontece depois que cada máquina se paga.', forte: 1, d: 'A primeira ainda rende 2 meses, R$ 1.000 no total. A segunda rende 40 meses, R$ 10 mil. Mesmo trazendo os valores para hoje, a segunda fica muito à frente.', c: 'O tempo de retorno continua útil quando o caixa está apertado ou a tecnologia muda depressa. Só não pode decidir sozinho.' },
    { t: 'Falta considerar que a segunda máquina tem melhor qualidade.', d: 'A duração sugere isso, mas o que importa para a decisão é a economia que ela gera ao longo do tempo.', c: 'O argumento viraria uma discussão sobre marcas, sem comparar os números.' },
    { t: 'Falta somar as duas economias mensais para ver o total por mês.', d: 'As máquinas são alternativas. A empresa vai comprar uma, não as duas.', c: 'A soma produziria um número que não corresponde a nenhuma escolha real.' }],
  comp_txt: 'A mais forte não descarta o critério do gerente. Mostra o que ele deixa de ver.',
  principio: 'Saber quando o dinheiro volta não diz quanto ainda virá.' }
]});
