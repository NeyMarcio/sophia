CONTEUDO.unidades.push({
id: '7.6', titulo: 'Estratégias de preço', modulo: 7, revisado: '24/12/2026',
objetivos: ['Estimar quanto uma oferta vale para o cliente, em reais.', 'Calcular quanto é preciso vender para um novo preço compensar.', 'Criar preços diferentes e preços em conjunto sem enganar ninguém.'],
abertura: {
  enunciado: 'A Lume vende 500 luminárias por mês a R$ 100. Cada uma custa R$ 60, e os gastos fixos são de R$ 14 mil. Uma rival apareceu a R$ 90, e a equipe pede: "Vamos igualar, são só 10%". O que você faria?',
  ops: [
    { t: 'Baixaria para R$ 90, para não perder clientes.', r: 'São 10% do preço e 25% da margem, que cai de R$ 40 para R$ 30. A demonstração mostra quanto seria preciso vender a mais só para ficar no mesmo lugar.' },
    { t: 'Manteria R$ 100 e explicaria melhor a diferença.', r: 'Pode funcionar, se houver uma diferença que importe. Falta descobrir quem compra pelo preço e quem compra por outro motivo.' },
    { t: 'Subiria para R$ 110, para mostrar que é melhor.', r: 'Parece ousado, e a conta não é ruim. O preço comunica, mas só sustenta a mensagem se o produto confirmar.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Um preço muda em um minuto. O efeito dele aparece em meses. Como decidir antes?</p><!--ABERTURA-->` },
{ id: 'comparar', t: 'Caro em relação a quê?', h: `
<p>Na unidade 3.4, você viu os limites de um preço: o custo é o piso, e o valor para o cliente é o teto. Agora vamos medir esse teto.</p>
<h3>Preço pelo valor</h3>
<p>Comece pela <strong>melhor alternativa</strong> do cliente e some ou subtraia o que a sua oferta tem de diferente. Veja um freezer para restaurantes:</p>
<table><thead><tr><th>Parte</th><th>Valor para o cliente</th></tr></thead><tbody>
<tr><td>Freezer da concorrente</td><td>R$ 3.000</td></tr>
<tr><td>Economia de energia na vida útil</td><td>+ R$ 600</td></tr>
<tr><td>Um ano a mais de garantia</td><td>+ R$ 200</td></tr>
<tr><td>Assistência mais distante</td><td>− R$ 100</td></tr>
<tr><td><strong>Quanto vale a sua oferta</strong></td><td><strong>R$ 3.700</strong></td></tr></tbody></table>
<p>Isso é o <strong>valor percebido</strong>, se o cliente concordar com a conta. A R$ 3.700, tanto faz comprar de você ou do outro. A R$ 3.400, ele ganha R$ 300 para trocar. A diferença entre o que vale e o que se cobra é o <strong>motivo</strong> da compra.</p>
<h3>O preço de referência</h3>
<p>Pouca gente sabe quanto uma coisa "deveria" custar. As pessoas comparam com o que pagaram da última vez, com o produto ao lado, com o que imaginavam. É o <strong>preço de referência</strong>. Por isso, um item caro no cardápio faz o segundo mais caro parecer razoável.</p>
<h3>O preço também fala</h3>
<p>Quando não dá para avaliar a qualidade, o preço vira uma pista: "se é tão barato, algo está errado". A pista perde força quando há outra informação, como uma amostra, uma avaliação ou alguém que já usou. Quanto menos o cliente precisar adivinhar, menos o preço precisa falar.</p>
<p class="pense"><strong>Pense:</strong> em que compra você já escolheu o do meio, sem saber explicar a diferença entre os três?</p>` },
{ id: 'mudar', t: 'Mudar o preço', h: `
<p>Antes de mudar, faça uma pergunta que dispensa previsões: <strong>quanto eu teria de vender para ficar igual?</strong></p>
<div class="conta"><p>Vendas para empatar = margem total de hoje ÷ nova margem por unidade</p><p>Luminária a R$ 90: (500 × 40) ÷ 30 = <strong>667</strong>, ou 33% a mais</p><p>Luminária a R$ 110: (500 × 40) ÷ 50 = <strong>400</strong>, ou 20% a menos</p></div>
<p>Depois, sim, vem a previsão: é razoável esperar 33% a mais? Repare na diferença. Baixar exige que muita gente nova apareça. Subir exige que pouca gente vá embora. Quanto menor a margem, mais forte é o efeito.</p>
<h3>O que a rival fará?</h3>
<p>Quem baixa o preço ensina o cliente a esperar por preço e convida o outro a baixar também, como na unidade 5.4. Um corte se justifica melhor quando você tem <strong>custo menor</strong> do que os rivais, e não apenas vontade.</p>
<h3>Entrar por cima ou por baixo</h3>
<ul>
<li><strong>Desnatar:</strong> começar caro, para quem valoriza muito a novidade, e baixar aos poucos. Pede algo difícil de copiar.</li>
<li><strong>Penetrar:</strong> começar barato, para crescer depressa. Pede um público sensível a preço e um custo que caia com o volume.</li></ul>
<h3>O preço que chega ao caixa</h3>
<p>Na tabela, R$ 200. Mas houve 10% de desconto, R$ 12 de frete grátis e R$ 5 de taxa do cartão. Sobram R$ 163. Esse é o <strong>preço líquido</strong>. Cada concessão parece pequena e quase nunca alguém soma todas. Antes de aumentar a tabela, veja o que vaza dela.</p>
<h3>Subir sem perder a confiança</h3>
<p>Avise antes, explique o motivo e ofereça uma opção mais simples. Diminuir a embalagem e manter o preço, em silêncio, é um aumento escondido. No Brasil, uma portaria do Ministério da Justiça, a 392 de 2021, obriga a informar a redução no rótulo por pelo menos seis meses.</p>` },
{ id: 'conjunto', t: 'Vários preços', h: `
<p>Um preço único deixa duas perdas: quem pagaria mais paga pouco, e quem pagaria um pouco menos vai embora.</p>
<h3>Preços diferentes para públicos diferentes</h3>
<p>Ingresso mais barato na terça, tarifa menor com antecedência, versão básica e versão completa. A <strong>diferenciação de preços</strong> funciona com três condições:</p>
<ul>
<li>os grupos reagem de modos diferentes ao preço;</li>
<li>há uma <strong>cerca</strong> entre eles: quem paga cheio não consegue usar o desconto com facilidade;</li>
<li>as pessoas entendem a regra e a consideram justa.</li></ul>
<p>Hora, antecedência e versão costumam ser aceitas. Cobrar mais de alguém por quem ele é não é estratégia: ofende e pode ser ilegal. Já cobrar menos de quem paga à vista ou em dinheiro é permitido no Brasil pela Lei 13.455, de 2017, desde que o desconto seja informado de forma visível.</p>
<h3>O preço de um conjunto</h3>
<table><thead><tr><th>Forma</th><th>Exemplo</th><th>Cuidado</th></tr></thead><tbody>
<tr><td><strong>Opcionais</strong></td><td>Bolo simples, recheio à parte</td><td>O básico precisa ser bom sozinho</td></tr>
<tr><td><strong>Produto cativo</strong></td><td>Impressora barata, tinta cara</td><td>Tinta cara demais convida o imitador</td></tr>
<tr><td><strong>Fixo mais uso</strong></td><td>Mensalidade e preço por aula extra</td><td>A parte fixa não pode assustar</td></tr>
<tr><td><strong>Pacote</strong></td><td>Curso, apostila e prova juntos</td><td>Vender também em separado</td></tr></tbody></table>
<p>Obrigar o cliente a levar um produto para poder comprar outro é <strong>venda casada</strong>, prática proibida pelo Código de Defesa do Consumidor. O pacote pode ser vantajoso. Não pode ser a única porta.</p>
<h3>Desfazer o pacote</h3>
<p>Às vezes o ganho está no contrário. Se a entrega custa R$ 100 e alguns clientes preferem buscar, um desconto de R$ 80 deixa os dois lados melhor: eles pagam menos, e você guarda R$ 20.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>A Lume estimou o que aconteceria com cada preço. Os números foram criados para o exemplo.</p>
<table><thead><tr><th></th><th>R$ 90</th><th>R$ 100 (hoje)</th><th>R$ 110</th></tr></thead><tbody>
<tr><td>Margem por unidade</td><td>R$ 30</td><td>R$ 40</td><td>R$ 50</td></tr>
<tr><td>Precisa vender para empatar</td><td>667</td><td>500</td><td>400</td></tr>
<tr><td>Espera vender</td><td>575</td><td>500</td><td>430</td></tr>
<tr><td>Margem total</td><td>R$ 17.250</td><td>R$ 20.000</td><td>R$ 21.500</td></tr>
<tr><td><strong>Resultado, menos R$ 14 mil fixos</strong></td><td><strong>R$ 3.250</strong></td><td><strong>R$ 6.000</strong></td><td><strong>R$ 7.500</strong></td></tr></tbody></table>
<figure><svg viewBox="0 0 520 230" class="graf" role="img" aria-label="A 90 reais, precisa vender 667 e espera 575. A 110 reais, precisa vender 400 e espera 430.">
<path class="eixo" d="M120 10V206"/><path class="l2" style="stroke-width:24" d="M120 38H440M120 140H312"/><path class="l1" style="stroke-width:24" d="M120 68H396M120 170H326"/>
<text x="10" y="58">A R$ 90</text><text x="10" y="160">A R$ 110</text>
<text class="t2" x="450" y="43">667</text><text class="t1" x="406" y="73">575</text><text class="t2" x="322" y="145">400</text><text class="t1" x="336" y="175">430</text>
<text class="t2" x="120" y="222">Precisa vender</text><text class="t1" x="260" y="222">Espera vender</text></svg><figcaption>A R$ 90, a Lume venderia mais e ganharia menos.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>Por que baixar é ruim?</strong> As vendas subiriam 15%. Precisavam subir 33%.</li>
<li><strong>Então é subir para R$ 110?</strong> A folga é de 30 unidades. Se saírem 21% dos clientes, e não 14%, o ganho some.</li>
<li><strong>Quem está comprando?</strong> A dona ligou para 30 clientes. Uns queriam só uma luz de mesa. Outros usavam o regulador de intensidade todos os dias.</li>
<li><strong>E se houver duas luminárias?</strong> Uma simples a R$ 90, com custo de R$ 52, e uma completa a R$ 120, com custo de R$ 64. Se venderem 250 e 280, a margem é de R$ 9.500 + R$ 15.680 = R$ 25.180. Tirando os R$ 14 mil e mais R$ 2 mil da segunda linha, sobram <strong>R$ 9.180</strong>.</li>
<li><strong>O que ainda é suposição?</strong> As quantidades. Um teste: oferecer as duas por um mês em metade dos pontos de venda e comparar.</li></ol>
<p>A rival fez uma pergunta sobre preço. A melhor resposta foi sobre produto.</p>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>A conta do empate não prevê nada.</strong> Ela diz o que precisa acontecer. Se vai acontecer, é outra pergunta.</li>
<li><strong>O valor é o do cliente.</strong> Uma vantagem que ele não entende ou não usa vale zero, por mais que tenha custado.</li>
<li><strong>Truques cansam.</strong> Terminar em 9 às vezes ajuda, e o efeito varia muito. Preço cheio que ninguém paga é propaganda enganosa.</li>
<li><strong>Preço baixo atrai quem sai por preço baixo.</strong></li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Comparar o desconto com o preço, e não com a margem.</li>
<li>Dividir os gastos fixos por uma quantidade que depende do próprio preço, e tratar o resultado como "o custo".</li>
<li>Dar o mesmo desconto a todos, inclusive a quem já ia comprar.</li>
<li>Somar vantagens à oferta sem perguntar se alguém pagaria por elas.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: como estimar o valor de uma oferta para o cliente? Por que baixar 10% pode exigir 33% a mais de vendas? O que faz uma cerca?</p>
<details><summary>Conferir</summary><ul>
<li>Pelo preço da melhor alternativa, mais e menos o que há de diferente, medido por ele.</li>
<li>Porque o desconto sai inteiro da margem, que é só uma parte do preço.</li>
<li>Impede que quem pagaria o preço cheio use o desconto com facilidade.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Elasticidade (2.1):</strong> quanto as vendas reagem ao preço.</li>
<li><strong>Ponto de equilíbrio (3.4):</strong> o piso e a primeira conta.</li>
<li><strong>Negociação (7.4):</strong> trocar em vez de ceder.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>KOTLER, Philip; KELLER, Kevin Lane. <em>Administração de marketing</em>. 14. ed. São Paulo: Pearson, 2012. O capítulo 14 trata de preços, e o 12, do preço de conjuntos.</li>
<li>BRASIL. Lei nº 13.455, de 26 de junho de 2017, e Lei nº 8.078, de 11 de setembro de 1990 (Código de Defesa do Consumidor), artigo 39. Textos no site do Planalto.</li></ul>` }
],
exercicios: [
{ id: '7.6-01', tipo: 'escolha', comp: 'mercado', secao: 'comparar',
  enunciado: 'Uma técnica conserta notebooks em uma cidade onde ninguém a conhece. Cobra R$ 40, menos da metade dos outros. Poucos aparecem, e alguns perguntam: "Mas funciona mesmo?". O que explica melhor?',
  dica: 'O que o cliente consegue saber sobre a qualidade antes de entregar o aparelho?',
  ops: [
    { t: 'O preço ainda está alto para a renda da cidade.', d: 'Os outros cobram mais do que o dobro e têm clientes.', c: 'Ela baixaria para R$ 30 e ouviria a mesma pergunta.' },
    { t: 'Sem outra informação, o preço baixo virou sinal de risco.', forte: 1, d: 'Ninguém consegue ver a qualidade do conserto. O preço é a única pista, e ela diz a coisa errada.', c: 'Subir o preço é um caminho. O outro é dar pistas melhores: garantia de seis meses, avaliações, orçamento explicado. Com elas, o preço para de falar sozinho.' },
    { t: 'As pessoas da cidade não gostam de pagar barato por nada.', d: 'Gostam, quando sabem o que estão levando.', c: 'Ela concluiria que o problema são os clientes.' },
    { t: 'Falta propaganda: quem conhece o preço baixo sempre compra.', d: 'Os que perguntam já conhecem o preço. É ele que os preocupa.', c: 'Mais gente faria a mesma pergunta e iria embora.' }],
  comp_txt: 'Três tratam o preço como custo para o cliente. Ele também é informação.',
  principio: 'Quando nada mais fala pela qualidade, o preço fala.' },
{ id: '7.6-02', tipo: 'escolha', comp: 'estrategia', secao: 'mudar',
  enunciado: 'Uma empresa criou um molho de pimenta saboroso, fácil de imitar. O custo cai pela metade quando se produz muito, e o público compara preços na prateleira. Como entrar no mercado?',
  dica: 'Quais condições favorecem começar caro? Elas estão aqui?',
  ops: [
    { t: 'Caro, para aproveitar os primeiros meses de novidade.', d: 'Pede algo difícil de copiar. Um molho é copiado em semanas.', c: 'O preço alto avisaria aos imitadores que há espaço logo abaixo.' },
    { t: 'No preço médio dos rivais, para não chamar atenção.', d: 'É seguro e não aproveita nenhuma das condições do caso.', c: 'O volume demoraria, e o custo continuaria alto.' },
    { t: 'De graça por um ano, até que todos conheçam o sabor.', d: 'Amostra é bom. Um ano sem preço ensina que o molho não vale nada.', c: 'No dia em que cobrasse, começaria do zero e sem caixa.' },
    { t: 'Barato, para crescer antes que os imitadores cheguem.', forte: 1, d: 'Público sensível, custo que cai com volume e cópia fácil: as três condições apontam para o mesmo lado.', c: 'O risco é a demanda não vir e o custo não cair. Convém saber, antes, até que volume a empresa aguenta perder dinheiro.' }],
  comp_txt: 'Não há uma entrada melhor em geral. Há condições, e aqui elas são claras.',
  principio: 'Comece caro se for difícil de copiar. Comece barato se crescer depressa for a sua defesa.' },
{ id: '7.6-03', tipo: 'calculo', comp: 'financeiro', secao: 'mudar', unidade_resp: 'unidades', rotulo: 'Sua resposta, em unidades a mais',
  gera() { let v; do { const m = sorteia(2, 8) * 5, d = sorteia(1, 5) * 5, c = sorteia(4, 16) * 5, k = sorteia(4, 20); v = { m, d, c, k, p: m + d + c, q: m * k }; } while (v.c === v.d || v.d > v.p * .3); return v; },
  enunciado: v => `Um produto é vendido a ${reais(v.p)}, com custo variável de ${reais(v.c)}. São ${v.q} unidades por mês. A empresa pensa em baixar o preço em ${reais(v.d)}. Quantas unidades a mais precisa vender por mês só para manter a mesma margem total?`,
  resposta: v => v.d * v.k, dica: 'Qual é a margem total de hoje? Quanto sobra por unidade no preço novo?',
  erros: [[v => (v.m + v.d) * v.k, 'Esse é o total a vender. A pergunta é quantas a mais.'], [v => v.q * v.d / (v.p - v.d), 'Isso manteria a receita. O que precisa ser mantido é a margem.'], [v => v.q * v.d / (v.m + v.d), 'Você dividiu pela margem antiga. No preço novo, cada unidade deixa menos.']],
  resolucao: v => `Margem de hoje: ${reais(v.p)} − ${reais(v.c)} = ${reais(v.m + v.d)} por unidade, ou ${reais((v.m + v.d) * v.q)} por mês. No preço novo, sobram ${reais(v.m)}. ${reais((v.m + v.d) * v.q)} ÷ ${reais(v.m)} = ${(v.m + v.d) * v.k} unidades. São <strong>${v.d * v.k}</strong> a mais, ou ${Math.round(v.d / v.m * 100)}%, para um desconto de ${Math.round(v.d / v.p * 100)}%.`,
  principio: 'O desconto se mede contra a margem, e não contra o preço.' },
{ id: '7.6-04', tipo: 'escolha', comp: 'mercado', secao: 'conjunto',
  enunciado: 'Um teatro lota aos sábados e fica meio vazio às quartas. A diretora quer atrair quem tem tempo livre durante a semana e acha o ingresso caro, sem perder a receita de sábado. Qual proposta tem a melhor "cerca"?',
  dica: 'Em qual delas quem paga cheio hoje continuaria pagando cheio?',
  ops: [
    { t: 'Ingresso pela metade às quartas, para qualquer pessoa.', forte: 1, d: 'O dia separa os públicos. Quem trabalha e quer o sábado continua a pagar o preço dele.', c: 'Alguns de sábado vão migrar, e isso abre lugar para outros. A regra é simples, igual para todos e fácil de explicar na bilheteria.' },
    { t: 'Desconto de 30% em todos os dias, com divulgação forte.', d: 'Não há cerca. Os sábados, que já lotam, renderiam 30% a menos.', c: 'O teatro pagaria para vender ingressos que já vendia.' },
    { t: 'Desconto secreto para quem reclamar do preço na bilheteria.', d: 'A cerca é a coragem de reclamar. Em um mês, todos saberão.', c: 'Quem pagou cheio na fila ao lado se sentiria enganado.' },
    { t: 'Preço maior para quem chega de carro, que tem mais renda.', d: 'Separa mal e ofende: carro não mede renda nem interesse.', c: 'As pessoas estacionariam na outra rua, e contariam a história.' }],
  comp_txt: 'Uma boa cerca usa o que os grupos já fazem diferente. A quarta-feira faz isso sozinha.',
  principio: 'Separe pelo que a pessoa escolhe, e não por quem ela é.' },
{ id: '7.6-05', tipo: 'escolha', comp: 'comunicacao', secao: 'mudar',
  enunciado: 'O cacau encareceu. Uma fábrica de chocolates precisa ganhar 12% a mais por unidade. O diretor sugere reduzir a barra de 100 g para 88 g, com a mesma embalagem, "e ninguém vai notar". Qual é a melhor resposta?',
  dica: 'O que acontece quando alguém nota?',
  ops: [
    { t: 'Aceitar: o cliente prefere menos chocolate a pagar mais.', d: 'Alguns preferem. Para preferir, precisam saber.', c: 'Um vídeo com uma balança faria a comunicação no lugar da fábrica.' },
    { t: 'Aceitar, mas com letras bem pequenas no verso da barra.', d: 'O aviso precisa ser visível. Letras pequenas mostram que a empresa sabia que devia avisar.', c: 'Além da multa possível, ela perderia o argumento da boa-fé.' },
    { t: 'Informar com clareza, seja no peso novo, seja no preço novo.', forte: 1, d: 'Mudar o peso é permitido. Esconder, não: a redução tem de aparecer no rótulo por pelo menos seis meses.', c: 'A escolha entre peso e preço pode ser testada. Uma barra de 88 g ao lado de uma de 100 g mais cara deixa o cliente decidir.' },
    { t: 'Recusar qualquer mudança e absorver o aumento do cacau.', d: 'Se a margem não aguenta, só adia o problema e o deixa maior.', c: 'Em alguns meses, o reajuste seria o dobro e viria sem aviso.' }],
  comp_txt: 'O problema nunca foram os 12 gramas. Foi o "ninguém vai notar".',
  principio: 'Se a mudança só funciona escondida, ela não funciona.' },
{ id: '7.6-06', tipo: 'ordem', comp: 'estrategia', secao: 'comparar',
  enunciado: 'Você vai definir o preço de uma cadeira ergonômica nova, vendida a escritórios. Coloque os passos na ordem mais sensata.',
  dica: 'Comece pelo cliente e pelo objetivo. A tabela de preços é o fim.',
  itens: [['Decidir o que se quer com este produto: crescer depressa ou ganhar mais por unidade.', 'Sem objetivo, qualquer preço parece bom.'], ['Descobrir o que os escritórios usam hoje e quanto pagam.', 'É a referência com que vão comparar.'], ['Calcular quanto valem, para eles, as diferenças da cadeira.', 'Dá o teto.'], ['Conferir o custo e quanto seria preciso vender em cada preço.', 'Dá o piso e mostra o risco.'], ['Testar dois preços com poucos clientes e só então fechar a tabela.', 'O teste corrige as estimativas antes que elas fiquem caras.']],
  principio: 'Objetivo, referência, valor, custo e teste.' },
{ id: '7.6-07', tipo: 'calculo', comp: 'financeiro', secao: 'mudar',
  gera() { let v; do v = { t: sorteia(4, 20) * 100, d: sorteia(1, 4) * 5, f: sorteia(1, 6) * 10, x: sorteia(2, 5) }; while (v.f * 1e4 === v.t * v.d * v.x || v.f * 1e4 === v.t * (100 - v.d) * v.x); return v; },
  enunciado: v => `Uma mesa custa ${reais(v.t)} na tabela. A loja dá ${v.d}% de desconto, paga ${reais(v.f)} de frete e deixa ${v.x}% do valor pago pelo cliente com a operadora do cartão. Qual é o preço líquido?`,
  resposta: v => v.t * (100 - v.d) * (100 - v.x) / 1e4 - v.f, dica: 'Quanto o cliente paga? A taxa do cartão incide sobre qual valor?',
  erros: [[v => v.t * (100 - v.d - v.x) / 100 - v.f, 'A taxa incide sobre o que o cliente pagou, já com desconto, e não sobre a tabela.'], [v => v.t * (100 - v.d) / 100 - v.f, 'Faltou a taxa do cartão.'], [v => v.t * (100 - v.d) * (100 - v.x) / 1e4, 'Faltou o frete, que também sai do seu bolso.']],
  resolucao: v => { const a = v.t * (100 - v.d) / 100, b = a * v.x / 100; return `O cliente paga ${reais(v.t)} − ${v.d}% = ${reais(a)}. Cartão: ${v.x}% de ${reais(a)} = ${reais(b)}. Frete: ${reais(v.f)}. Líquido: ${reais(a)} − ${reais(b)} − ${reais(v.f)} = <strong>${reais(a - b - v.f)}</strong>, ou ${Math.round((a - b - v.f) / v.t * 100)}% da tabela. É com esse número que se calcula a margem.`; },
  principio: 'O preço que importa é o que chega ao caixa.' },
{ id: '7.6-08', tipo: 'escolha', comp: 'estrategia', secao: 'conjunto',
  enunciado: 'Uma empresa vende cafeteiras quase a preço de custo e ganha nas cápsulas, a R$ 3 cada. Um concorrente lança cápsulas compatíveis a R$ 1,50. As vendas de cápsulas caem 40%. Qual leitura é a mais útil?',
  dica: 'De onde vinha o lucro? O que o protegia?',
  ops: [
    { t: 'O concorrente é desleal e deve ser processado sempre.', d: 'Só se violou alguma patente ou marca. Fazer algo compatível não é, por si, ilegal.', c: 'A empresa gastaria em advogados enquanto a margem escorre.' },
    { t: 'A cafeteira barata foi um erro desde o primeiro dia.', d: 'Pode ter sido o que criou o público. O modelo funciona enquanto o cliente aceita o preço da cápsula.', c: 'Subir a cafeteira agora afastaria os novos sem trazer de volta os antigos.' },
    { t: 'A cápsula cara criou espaço para quem cobrasse menos.', forte: 1, d: 'Todo o lucro estava em uma peça simples de copiar, com margem alta à vista de todos.', c: 'Há respostas: baixar a cápsula básica, criar sabores que valham a diferença, ganhar um pouco mais na máquina. Todas repartem o lucro entre as peças.' },
    { t: 'Basta esperar: a cápsula barata é pior, e todos voltarão.', d: 'Talvez alguns. Quarenta por cento já provaram e continuam lá.', c: 'Cada mês de espera formaria um hábito novo.' }],
  comp_txt: 'O produto cativo só é cativo enquanto não há outra porta.',
  principio: 'Lucro concentrado em uma peça fácil de copiar é um convite.' },
{ id: '7.6-09', tipo: 'escolha', comp: 'analise', secao: 'demonstracao',
  enunciado: 'Uma escola de idiomas subiu a mensalidade de R$ 200 para R$ 220. O custo por aluno é de R$ 120. Em três meses, os alunos passaram de 400 para 372. O gerente diz: "Perdemos 28 alunos. O aumento fracassou". O que os números mostram?',
  dica: 'Quantos alunos a escola podia perder sem ganhar menos?',
  ops: [
    { t: 'Ele tem razão: uma escola que perde alunos está encolhendo.', d: 'Encolheu em alunos. Ele não olhou a margem.', c: 'Ele desfaria uma decisão que estava dando certo.' },
    { t: 'A margem subiu: podia perder até 80 alunos e perdeu 28.', forte: 1, d: 'Antes, 400 × R$ 80 = R$ 32.000. Agora, 372 × R$ 100 = R$ 37.200. O empate seria com 320 alunos.', c: 'Falta saber se as saídas pararam e se vieram do preço: todo trimestre alguém sai. Comparar com o ano anterior ajudaria.' },
    { t: 'Nada: três meses são pouco para qualquer conclusão.', d: 'É pouco para concluir tudo, e já é o bastante para corrigir a frase do gerente.', c: 'Ninguém acompanharia as saídas até ser tarde.' },
    { t: 'O preço deve subir de novo, já que quase ninguém saiu.', d: 'Um aumento bem recebido não garante o próximo.', c: 'O segundo reajuste pegaria justamente quem ficou por pouco.' }],
  comp_txt: 'O gerente contou pessoas. A decisão pedia pessoas vezes margem.',
  principio: 'Compare a perda com a que você podia aceitar, e não com zero.' },
{ id: '7.6-10', tipo: 'escrita', comp: 'estrategia', secao: 'comparar',
  enunciado: 'Escolha um produto ou serviço que você poderia vender. Estime quanto ele vale para um cliente, partindo da melhor alternativa que ele tem. Proponha um preço, calcule quanto precisaria vender se o baixasse 10% e sugira uma forma de atender quem não pode ou não quer pagar o preço cheio.',
  referencia: 'Exemplo: aulas particulares de violão em casa. Alternativa: escola do bairro, R$ 70 por aula. Diferenças: não precisar se deslocar vale uns R$ 20 (transporte e meia hora); aula só para um, mais R$ 15; falta de um diploma ou apresentação no fim do ano, menos R$ 10. Valor: cerca de R$ 95. Preço: R$ 85, para dar R$ 10 de motivo a quem compara. Meu custo por aula é o deslocamento, R$ 15: margem de R$ 70. Se baixasse 10%, para R$ 76,50, a margem seria R$ 61,50. Com 20 aulas por semana, precisaria de 1.400 ÷ 61,50 = 23. São três aulas a mais, e eu não tenho horário: baixar não faz sentido para mim. Para quem não pode pagar: aula em dupla a R$ 50 por pessoa. Ganho R$ 100 no mesmo horário, e a cerca é natural, porque quem quer aula só para si continua a pagar R$ 85. O que não sei: se o deslocamento vale mesmo R$ 20. Perguntaria a cinco alunos da escola quanto tempo gastam para chegar.',
  criterios: ['Partiu de uma alternativa real, com preço.', 'Somou e também subtraiu diferenças.', 'Calculou o empate pela margem, e não pela receita.', 'A opção mais barata tem uma cerca e é honesta.', 'Disse o que ainda é suposição e como verificar.'],
  principio: 'Um bom preço conta uma história que o cliente poderia repetir.' },
{ id: '7.6-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'conjunto',
  gera() { let v; do { v = { n: sorteia(4, 20) * 50, a: sorteia(2, 5) * 10, c: sorteia(8, 15) * 10, g: sorteia(1, 4) * 10, k: sorteia(3, 20), m: sorteia(3, 12) * 10 }; v.d = v.c - v.g; v.z = v.n * v.a / 100; } while (v.k * v.m === v.z * v.d || v.k * v.m === v.z * v.g); return v; },
  enunciado: v => `Uma loja de móveis vende ${v.n} armários por mês, sempre com montagem incluída. A montagem custa ${reais(v.c)} à loja. Ela oferecerá um desconto de ${reais(v.d)} a quem dispensar a montagem e espera que ${v.a}% dos clientes atuais aceitem. O preço menor deve atrair mais ${v.k} clientes por mês, com margem de ${reais(v.m)} cada. Em quanto o resultado mensal vai aumentar?`,
  resposta: v => v.z * v.g + v.k * v.m, dica: 'Quanto a loja economiza com cada cliente que dispensa? E quanto deixa de receber?',
  erros: [[v => v.z * v.c + v.k * v.m, 'A loja economiza a montagem, mas também recebe menos: desconte o abatimento.'], [v => v.k * v.m, 'Faltou o ganho com os clientes atuais que dispensam a montagem.'], [v => v.k * v.m - v.z * v.d, 'Você contou o desconto e esqueceu a montagem que deixou de ser paga.']],
  resolucao: v => `Dispensam: ${v.a}% de ${v.n} = ${v.z} clientes. Em cada um, a loja poupa ${reais(v.c)} e abate ${reais(v.d)}: ganha ${reais(v.g)}. Total: ${reais(v.z * v.g)}. Clientes novos: ${v.k} × ${reais(v.m)} = ${reais(v.k * v.m)}. Aumento: <strong>${reais(v.z * v.g + v.k * v.m)}</strong>. A conta supõe que o montador receba por serviço. Se ele tiver salário fixo, a economia não aparece no mês seguinte.`,
  principio: 'Desfazer um pacote pode deixar os dois lados melhor.' },
{ id: '7.6-O2', oraculo: 1, liga: ['3.4', '7.6'], tipo: 'escolha', comp: 'analise', secao: 'limites',
  enunciado: 'Uma fábrica divide os gastos fixos pelas vendas do mês, soma o custo variável e acrescenta 20%. As vendas caíram, e o "custo por peça" subiu de R$ 50 para R$ 58. O sistema aumentou o preço. As vendas caíram de novo. O que está acontecendo?',
  dica: 'O que mudou no custo de fazer uma peça a mais?',
  ops: [
    { t: 'Os clientes não aceitam reajustes, mesmo os justos.', d: 'Eles aceitam alguns. Este veio de uma divisão, e não de um custo novo.', c: 'A fábrica pensaria que o problema é a comunicação do aumento.' },
    { t: 'A margem de 20% é pequena, e convém subi-la para 30%.', d: 'Aceleraria o mesmo ciclo.', c: 'Menos vendas, custo "maior", preço maior, menos vendas.' },
    { t: 'O custo variável subiu e ainda não foi percebido por ninguém.', d: 'Nada indica isso. A conta mudou porque a quantidade caiu.', c: 'A equipe caçaria um aumento que não existe.' },
    { t: 'O preço muda a quantidade, e a quantidade muda o "custo".', forte: 1, d: 'Os fixos são os mesmos, divididos por menos peças. A fórmula responde à falta de clientes cobrando mais de quem ficou.', c: 'A saída é separar as perguntas: quanto cada preço venderia e que margem deixaria. Os fixos entram uma vez, no total.' }],
  comp_txt: 'O sistema fez a conta certa para a pergunta errada, três vezes seguidas.',
  principio: 'Gasto fixo por unidade não é causa do preço. É consequência das vendas.' },
{ id: '7.6-O3', oraculo: 1, liga: ['5.2', '7.6'], tipo: 'escolha', comp: 'mercado', secao: 'conjunto',
  enunciado: 'Um aplicativo de estacionamento cobra R$ 12 por hora. A análise mostra dois usos: quem vai a consultas médicas, que paga qualquer preço, e quem vai ao parque, que desiste acima de R$ 8. O diretor propõe: "Vamos cobrar R$ 18 de quem para perto dos hospitais". O que você diria?',
  dica: 'Os grupos são diferentes. A regra seria considerada justa?',
  ops: [
    { t: 'Usar o parque para baixar: menor preço longe dos hospitais.', forte: 1, d: 'A análise serve para atrair quem desiste, sem cobrar mais de quem não tem escolha.', c: 'O aplicativo ganha usuários no parque, onde sobra vaga. Subir junto ao hospital renderia mais por um tempo, e a primeira reportagem custaria mais do que isso.' },
    { t: 'Aprovar: é o preço pelo valor, aplicado com rigor.', d: 'O teto é alto porque a pessoa está aflita, e não porque o serviço melhorou.', c: 'Os clientes pagariam uma vez e contariam a todos.' },
    { t: 'Manter R$ 12 em todo lugar, para tratar todos do mesmo modo.', d: 'É defensável e desperdiça uma boa informação: no parque, as vagas ficam vazias.', c: 'O aplicativo perderia o público que mais facilmente ganharia.' },
    { t: 'Aprovar, desde que o motivo do aumento não seja divulgado.', d: 'Se precisa esconder, já respondeu se é justo.', c: 'Os mapas de preço do próprio aplicativo mostrariam o padrão.' }],
  comp_txt: 'A 5.2 encontrou os grupos. A 7.6 lembra que uma regra de preço também é julgada.',
  principio: 'Nem tudo o que o cliente pagaria é um preço que convém cobrar.' },
{ id: '7.6-O4', oraculo: 1, liga: ['7.6', '8.2'], tipo: 'escolha', comp: 'operacoes', secao: 'mudar',
  enunciado: 'Uma marcenaria trabalha no limite: a fila é de três meses. Para "fidelizar", o dono oferece 15% de desconto a quem encomendar neste mês. Os pedidos dobram. O que ele conseguiu?',
  dica: 'Quantos móveis a mais ele consegue entregar?',
  ops: [
    { t: 'Garantiu trabalho para mais tempo, o que reduz o risco.', d: 'Trabalho já não faltava. Agora ele tem mais, pago com desconto.', c: 'Seis meses de fila afastariam quem paga cheio.' },
    { t: 'Vendeu com desconto a mesma produção que já venderia.', forte: 1, d: 'A oficina é o gargalo. O desconto aumenta a fila, e não as entregas.', c: 'Com fila, a pergunta é a oposta: subir o preço, escolher os pedidos que rendem mais por hora ou ampliar a oficina.' },
    { t: 'Ganhou participação de mercado, que virará lucro depois.', d: 'Participação se mede em entregas. Elas não mudaram.', c: 'Ele comemoraria uma pilha de atrasos.' },
    { t: 'Mostrou que o preço normal estava alto demais.', d: 'A fila de três meses mostra o contrário.', c: 'Ele tornaria permanente um desconto de que ninguém precisava.' }],
  comp_txt: 'A 7.6 pergunta quanto é preciso vender a mais. A 8.2 responde que não dá.',
  principio: 'Desconto serve para encher capacidade vazia. Com fila, ele só esvazia a margem.' }
] });
