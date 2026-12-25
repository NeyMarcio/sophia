CONTEUDO.unidades.push({
id: '4.7', titulo: 'Quanto custa o dinheiro', modulo: 4, revisado: '24/12/2026',
objetivos: ['Calcular o custo da dívida depois do imposto e o custo do dinheiro dos sócios.', 'Juntar as fontes em uma taxa e usá-la com o fluxo certo.', 'Saber se um lucro paga todos os que financiaram a empresa.'],
abertura: {
  enunciado: 'Uma fábrica de móveis avalia uma máquina que renderia 12% ao ano. O banco empresta parte do dinheiro e, depois do imposto, custa 10,5%. "Rende mais do que o banco cobra", diz o gerente. "Vamos comprar." O que falta na conta?',
  ops: [
    { t: 'Nada: a máquina rende mais do que custa o empréstimo.', r: 'Rende mais do que uma das fontes. A outra parte vem dos sócios, que também esperam retorno. A demonstração mostra uma máquina que paga o banco e deve aos donos.' },
    { t: 'O custo do dinheiro dos sócios, que também entra na compra.', r: 'É isso. Ninguém manda boleto, mas o dinheiro deles poderia render em outro lugar, com risco parecido.' },
    { t: 'Negociar com o banco, para baixar os 10,5% e ganhar mais.', r: 'Negociar é sempre bom. Mas a máquina continuaria a ser comparada só com a fonte mais barata.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>O banco cobra todo mês. Os sócios esperam em silêncio. Qual dos dois é mais caro?</p><!--ABERTURA-->` },
{ id: 'divida', t: 'A dívida e o imposto', h: `
<p>A 4.4 apresentou o custo de capital. Aqui, vamos abrir cada parte. Comece pela dívida.</p>
<p>O <strong>custo aparente</strong> é a taxa do contrato. Se a empresa paga R$ 60 mil de juros por ano sobre R$ 400 mil, ele é de 15%. Mas os juros são despesa e diminuem o lucro tributado. Com imposto de 30%, dos R$ 60 mil, R$ 18 mil voltam como imposto que não se paga. O custo de verdade é o <strong>custo efetivo</strong>:</p>
<div class="conta"><p>Custo efetivo = custo aparente × (1 − imposto)</p><p>15% × 0,70 = <strong>10,5%</strong></p></div>
<h3>Para quem isso vale</h3>
<p>Para empresas <strong>lucrativas</strong> e tributadas pelo <strong>lucro real</strong>. No lucro presumido, o imposto parte da receita, e pagar juros não o reduz: o custo efetivo é o próprio 15%. Quem tem prejuízo também não aproveita o benefício na hora.</p>
<h3>O preço do risco de calote</h3>
<p>Quem empresta cobra mais de quem parece menos capaz de pagar. Agências de classificação dão notas a governos e grandes empresas, de AAA, a melhor, até D, de quem já deixou de pagar. Uma nota rebaixada encarece o próximo empréstimo. Para a empresa pequena, a "nota" é o histórico no banco.</p>
<p class="pense"><strong>Pense:</strong> se você emprestasse dinheiro a três conhecidos, cobraria o mesmo dos três? O que olharia antes?</p>` },
{ id: 'socios', t: 'O dinheiro dos sócios', h: `
<p>O custo do capital próprio é um <strong>custo de oportunidade</strong>: o que os sócios ganhariam em outro lugar, com risco parecido. Ele tem duas partes:</p>
<div class="conta"><p>Retorno exigido = prêmio pelo tempo + prêmio pelo risco</p></div>
<ul>
<li><strong>Prêmio pelo tempo:</strong> o que renderia uma aplicação muito segura. No Brasil, a Selic costuma servir de referência.</li>
<li><strong>Prêmio pelo risco:</strong> o adicional por aceitar a incerteza do negócio.</li></ul>
<h3>Como estimar o segundo?</h3>
<p>O modelo mais conhecido é o <strong>CAPM</strong>. Ele usa o <strong>beta</strong>, da 4.6, para dosar o prêmio do mercado:</p>
<div class="conta"><p>Custo dos sócios = taxa segura + beta × prêmio do mercado</p><p>10% + 1,2 × 5% = <strong>16%</strong></p></div>
<p>Beta 1,2 significa que o negócio costuma exagerar em 20% os movimentos do mercado. Mais dívida aumenta o beta: os juros são fixos e ampliam a oscilação do que sobra para os sócios.</p>
<h3>No Brasil, com cuidado</h3>
<p>O modelo precisa de empresas negociadas em bolsa, e aqui há poucas. Um caminho comum é partir de dados dos Estados Unidos e fazer ajustes: somar o <strong>risco-país</strong>, a diferença de inflação e, às vezes, um prêmio por a empresa ser pequena ou difícil de vender. Cada ajuste é uma estimativa. Para a padaria da esquina, uma conversa franca sobre "por menos de quanto eu não valeria a pena?" pode ser tão útil quanto a fórmula.</p>` },
{ id: 'juntar', t: 'Juntar, comparar, usar', h: `
<p>O custo de todas as fontes é a <strong>média ponderada</strong> pelo peso de cada uma. Na empresa, chama-se <strong>custo médio ponderado de capital</strong>. Em um projeto, <strong>taxa mínima de atratividade</strong>. As duas coincidem quando o projeto usa as mesmas fontes e tem o mesmo risco da empresa. Se não, a taxa é a do projeto: risco maior, taxa maior.</p>
<h3>Cada fluxo com a sua taxa</h3>
<table><thead><tr><th>O dinheiro que sobra para…</th><th>Taxa certa</th></tr></thead><tbody>
<tr><td>todos os financiadores (fluxo de caixa livre)</td><td>Custo médio, com a dívida depois do imposto</td></tr>
<tr><td>os sócios, já pagos os juros e as parcelas</td><td>Custo dos sócios</td></tr></tbody></table>
<p>O mesmo vale para a inflação. Se o fluxo cresce com os preços, a taxa também precisa incluí-los. Misturar um com o outro estraga a conta sem nenhum aviso.</p>
<h3>Um lucro que não basta</h3>
<p>A demonstração de resultado desconta os juros do banco e não menciona o custo dos sócios. O <strong>valor econômico adicionado</strong>, conhecido como <strong>EVA</strong>, faz esse desconto:</p>
<div class="conta"><p>EVA = lucro líquido − custo dos sócios × dinheiro dos sócios</p><p>R$ 80 mil − 16% × R$ 600 mil = <strong>−R$ 16 mil</strong></p></div>
<p>A empresa lucrou R$ 80 mil, e os donos teriam feito R$ 96 mil em outro lugar. Pagou a todos, menos a eles. Um ano assim pode ser investimento. Muitos anos assim são um aviso.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>A fábrica tem lucro e é tributada pelo lucro real, com imposto de 30%. Os números foram criados para o exemplo.</p>
<table><thead><tr><th>Fonte</th><th>Valor</th><th>Peso</th><th>Custo</th><th>Peso × custo</th></tr></thead><tbody>
<tr><td>Banco (15%, menos o imposto)</td><td>R$ 400 mil</td><td>40%</td><td>10,5%</td><td>4,2</td></tr>
<tr><td>Sócios (10% + 1,2 × 5%)</td><td>R$ 600 mil</td><td>60%</td><td>16,0%</td><td>9,6</td></tr>
<tr><td><strong>Média</strong></td><td>R$ 1 milhão</td><td>100%</td><td></td><td><strong>13,8%</strong></td></tr></tbody></table>
<p>Dois projetos disputam o dinheiro: a máquina, que rende 12%, e um novo forno de secagem, que rende 15%.</p>
<figure><svg viewBox="0 0 520 230" class="graf" role="img" aria-label="Custo do banco: 10,5%. A máquina rende 12%. O custo médio é de 13,8%. O forno rende 15%. O custo dos sócios é de 16%.">
<path class="guia" style="stroke-width:22;stroke-dasharray:none;opacity:.45" d="M150 30H339M150 206H438"/><path class="l2" style="stroke-width:22" d="M150 74H366"/><path class="l1" style="stroke-width:22" d="M150 162H420"/><path class="eixo" d="M150 10V222"/><path class="eixo" style="stroke-dasharray:6 5" d="M398 10V222"/>
<text x="140" y="35" text-anchor="end">Banco</text><text x="140" y="79" text-anchor="end">Máquina</text><text x="140" y="123" text-anchor="end">Custo médio</text><text x="140" y="167" text-anchor="end">Forno</text><text x="140" y="211" text-anchor="end">Sócios</text>
<text x="292" y="35">10,5%</text><text class="t2" x="406" y="79">12%</text><text x="406" y="123">13,8%</text><text class="t1" x="428" y="167">15%</text><text x="446" y="211">16%</text></svg><figcaption>A linha tracejada é o que o dinheiro custa, em média. A máquina fica antes dela.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>A máquina dá lucro?</strong> Dá. Paga o banco e ainda sobra. Mas a sobra não alcança o que os sócios teriam em outro lugar.</li>
<li><strong>E se ela fosse toda financiada pelo banco?</strong> Parece aprovada: 12% contra 10,5%. Só que o empréstimo gasta a capacidade de endividamento da empresa inteira. O próximo projeto teria de usar o dinheiro caro.</li>
<li><strong>E se a empresa fosse do lucro presumido?</strong> A dívida custaria 15%, e a média, 15,6%. O forno, que rende 15%, também seria recusado.</li>
<li><strong>Por que não usar só dívida, que é mais barata?</strong> Porque ela é barata enquanto é pouca. Com mais dívida, o banco e os sócios veem mais risco, e os dois cobram mais.</li>
<li><strong>Qual número é o mais frágil?</strong> O dos sócios. Com beta de 1,5, a média vai a 14,7%, e o forno passa raspando.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Casas decimais não são certeza.</strong> "13,82%" vem de estimativas. Trabalhe com uma faixa, como de 13% a 15%.</li>
<li><strong>Use taxas de hoje.</strong> O empréstimo de 2019 não diz quanto custa o próximo.</li>
<li><strong>Beta olha para trás.</strong> É calculado com o passado, e o negócio pode ter mudado.</li>
<li><strong>As regras de imposto mudam.</strong> O exemplo é simplificado. Confirme o regime e as alíquotas com um contador.</li>
<li><strong>O EVA de um ano pode punir quem investe,</strong> porque o gasto vem antes do retorno.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Comparar o projeto só com a taxa do banco.</li>
<li>Descontar o imposto da dívida em uma empresa do lucro presumido.</li>
<li>Usar o custo médio em um fluxo do qual os juros já saíram.</li>
<li>Aplicar a mesma taxa ao projeto seguro e ao arriscado.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: por que a dívida custa menos do que diz o contrato, e quando isso não vale? Quais são as duas partes do retorno exigido pelos sócios? O que significa um EVA negativo em uma empresa com lucro?</p>
<details><summary>Conferir</summary><ul>
<li>Os juros reduzem o imposto. Não vale no lucro presumido nem para quem não tem lucro.</li>
<li>O prêmio pelo tempo e o prêmio pelo risco.</li>
<li>Que o lucro ficou abaixo do que os sócios ganhariam em outro lugar, com risco parecido.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Endividamento (4.2):</strong> a dívida que ajuda e a que aperta.</li>
<li><strong>Risco (4.6):</strong> de onde vem o beta.</li>
<li><strong>Escolher entre projetos (4.8):</strong> o que fazer com a taxa que você calculou.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>BRUNI, Adriano Leal. <em>Administração Financeira de Empresas no Brasil</em>. Material didático em elaboração, versão 2026.1. O capítulo 18 trata das taxas de desconto, com os ajustes para o Brasil, e o 24, do beta. A seção sobre valor econômico adicionado está no 19.</li>
<li>DAHLQUIST, Julie; KNIGHT, Rainford. <em>Principles of Finance</em>. Houston: OpenStax, 2022. O capítulo 17 trata do custo de capital. Gratuito, em inglês.</li></ul>` }
],
exercicios: [
{ id: '4.7-01', tipo: 'escolha', comp: 'financeiro', secao: 'divida',
  enunciado: 'Duas empresas pegam o mesmo empréstimo, a 20% ao ano. A Alfa tem lucro e é do lucro real, com imposto de 30%. A Beta é do lucro presumido. Quanto custa a dívida para cada uma?',
  dica: 'Para qual delas pagar juros diminui o imposto?',
  ops: [
    { t: '20% para as duas, pois o contrato com o banco é o mesmo.', d: 'O contrato é igual. O imposto que cada uma deixa de pagar, não.', c: 'A Alfa recusaria projetos que valem a pena.' },
    { t: '14% para a Alfa e 20% para a Beta, que não abate os juros.', forte: 1, d: '20% × 0,70 = 14%. No lucro presumido, o imposto parte da receita, e os juros não o reduzem.', c: 'Se a Alfa entrar em prejuízo, o benefício deixa de aparecer na hora, e a dívida volta a pesar 20%, justo no pior momento.' },
    { t: '14% para as duas, pois o imposto sempre devolve uma parte.', d: 'Para a Beta, não devolve. A base do imposto dela não muda com os juros.', c: 'A Beta aprovaria projetos que não pagam o banco.' },
    { t: '26% para a Alfa, já que ela ainda paga imposto por cima.', d: 'O imposto não se soma aos juros. Os juros é que diminuem o imposto.', c: 'A Alfa fugiria de uma fonte que é das mais baratas.' }],
  comp_txt: 'O mesmo papel, assinado por empresas diferentes, custa diferente.',
  principio: 'Antes de tirar o imposto da dívida, pergunte qual é o regime e se há lucro.' },
{ id: '4.7-02', tipo: 'escolha', comp: 'financeiro', secao: 'socios',
  enunciado: 'Uma sorveteria foi aberta com R$ 200 mil dos donos e nenhuma dívida. "Não devemos a ninguém, então o nosso capital é de graça", dizem eles. O negócio deixa R$ 14 mil por ano. Uma aplicação segura renderia R$ 20 mil. O que concluir?',
  dica: 'O que os donos deixaram de receber?',
  ops: [
    { t: 'Eles têm razão: sem dívida, qualquer lucro é ganho.', d: 'Sem dívida, não há boleto. Há R$ 20 mil que deixaram de entrar.', c: 'Eles trabalhariam anos para ganhar menos do que dormindo.' },
    { t: 'Eles deveriam pegar um empréstimo, que daria mais lucro.', d: 'Dívida em um negócio que rende 7% só aumentaria o aperto.', c: 'Haveria um boleto além do problema.' },
    { t: 'A sorveteria dá prejuízo e deve registrar isso no balanço.', d: 'Na contabilidade, há lucro. O custo de oportunidade não aparece nela.', c: 'O contador recusaria, e com razão.' },
    { t: 'O negócio rende menos do que o dinheiro parado e seguro.', forte: 1, d: 'Rende 7%, contra 10% sem risco. Faltam os 10% e mais algum prêmio pelo risco.', c: 'Pode haver motivos para continuar: ainda é cedo, ou os donos gostam do que fazem. Mas é bom saber quanto esse gosto custa por ano.' }],
  comp_txt: 'O balanço mostra lucro. A alternativa mostra o preço dele.',
  principio: 'Dinheiro próprio não cobra juros. Cobra o que você deixou de fazer com ele.' },
{ id: '4.7-03', tipo: 'calculo', comp: 'financeiro', secao: 'juntar', unidade_resp: '% ao ano', rotulo: 'Sua resposta, em % (só o número)',
  gera() { let v; do { const p = sorteia(2, 7) * 10, a = sorteia(2, 6) * 5, s = sorteia(14, 28); v = { p, a, s, kd: a * .7 }; } while (v.kd >= v.s || v.a === v.s || v.p === 50 || Math.abs((v.p * v.a + (100 - v.p) * v.s) * .7 - (v.p * v.s + (100 - v.p) * v.kd)) < 2); return v; },
  enunciado: v => `Uma empresa do lucro real, com imposto de 30%, financia ${v.p}% do que tem com dívidas a ${v.a}% ao ano. O resto vem dos sócios, que exigem ${v.s}%. Qual é o custo médio do capital?`,
  resposta: v => (v.p * v.kd + (100 - v.p) * v.s) / 100, dica: 'Primeiro, tire o imposto da dívida. Depois, pondere pelos pesos.',
  erros: [[v => (v.p * v.a + (100 - v.p) * v.s) / 100, 'Você usou a dívida antes do imposto. Os juros reduzem o imposto a pagar.'], [v => (v.kd + v.s) / 2, 'A média simples só serviria com metade de cada fonte.'], [v => (v.p * v.s + (100 - v.p) * v.kd) / 100, 'Os pesos estão trocados.'], [v => (v.p * v.a + (100 - v.p) * v.s) / 100 * .7, 'Só a dívida reduz o imposto. O retorno dos sócios, não.']],
  resolucao: v => { const f = n => (Math.round(n * 100) / 100).toLocaleString('pt-BR'), r = (v.p * v.kd + (100 - v.p) * v.s) / 100; return `Dívida depois do imposto: ${v.a}% × 0,70 = ${f(v.kd)}%. Média: ${f(v.p / 100)} × ${f(v.kd)} + ${f(1 - v.p / 100)} × ${v.s} = <strong>${f(r)}%</strong>. No lucro presumido, seriam ${f((v.p * v.a + (100 - v.p) * v.s) / 100)}%. A diferença de ${f(v.p * v.a * .3 / 100)} ponto${v.p * v.a * .3 / 100 >= 2 ? 's' : ''} pode decidir um projeto apertado.`; },
  principio: 'Cada fonte entra com o seu custo e o seu peso. Só a dívida leva o desconto do imposto.' },
{ id: '4.7-04', tipo: 'escolha', comp: 'estrategia', secao: 'juntar',
  enunciado: 'Um grupo de supermercados tem custo médio de 13%. Avalia duas ideias: mais uma loja, que rende 14%, e uma empresa de tecnologia, que rende 16%. O diretor prefere a segunda: "Passa com mais folga". O que você diria?',
  dica: 'As duas ideias têm o mesmo risco?',
  ops: [
    { t: 'Que a tecnologia tem outro risco e precisa de outra taxa.', forte: 1, d: 'Os 13% valem para o risco de supermercado. Para tecnologia, os sócios talvez exijam 20% ou mais.', c: 'Com a taxa certa, a loja pode criar valor, e a tecnologia, destruir. Se a segunda ainda interessar, um teste pequeno compra informação a um preço baixo.' },
    { t: 'Que ele está certo, pois 16% é bem maior do que os 13%.', d: 'É maior do que a taxa errada. O retorno mais alto pode ser só o pagamento por um risco maior.', c: 'O grupo trocaria boas lojas por apostas, uma de cada vez.' },
    { t: 'Que as duas devem ser recusadas, por renderem tão pouco.', d: 'A loja rende mais do que custa o dinheiro. Pouco e positivo ainda cria valor.', c: 'O grupo pararia de crescer no que sabe fazer.' },
    { t: 'Que é melhor investir metade em cada uma, para equilibrar.', d: 'Dividir não corrige a taxa. Só garante uma parte do erro.', c: 'Haveria meia loja e meia empresa de tecnologia.' }],
  comp_txt: 'Uma régua só, para riscos diferentes, sempre escolhe o mais arriscado.',
  principio: 'A taxa é do projeto. A da empresa só serve para o que se parece com ela.' },
{ id: '4.7-05', tipo: 'escolha', comp: 'analise', secao: 'socios',
  enunciado: 'Um consultor calcula o custo dos sócios de uma clínica no interior: 18,47%. Usou um beta de hospitais americanos, mais o risco-país. A sócia pergunta se pode confiar no número. Qual é a melhor resposta?',
  dica: 'De onde veio cada peça da conta?',
  ops: [
    { t: 'Sim, pois a fórmula é reconhecida e foi aplicada corretamente.', d: 'A fórmula é boa. As peças vieram de hospitais enormes, em outro país.', c: 'Ela recusaria um projeto de 18% por causa de uma casa decimal imaginária.' },
    { t: 'Não, pois modelos feitos nos Estados Unidos não servem aqui.', d: 'Servem como ponto de partida, com ajustes. É o que se faz quando faltam dados locais.', c: 'Sobraria só o palpite, sem nada com que compará-lo.' },
    { t: 'Só como ordem de grandeza: perto de 18%, talvez de 16 a 22.', forte: 1, d: 'Cada ajuste é uma estimativa. A clínica ainda é pequena e difícil de vender, o que pode pedir mais.', c: 'Vale refazer a decisão com 16% e com 22%. Se ela não mudar, a precisão não importa. Se mudar, o projeto é apertado, e é bom saber disso.' },
    { t: 'Sim, desde que ele acrescente mais duas casas decimais.', d: 'Mais algarismos não trazem mais informação.', c: 'O número ficaria mais comprido e igualmente incerto.' }],
  comp_txt: 'Uma conta correta sobre peças emprestadas ainda é uma estimativa.',
  principio: 'Teste a decisão nas pontas da faixa. Se ela resiste, a taxa exata é detalhe.' },
{ id: '4.7-06', tipo: 'ordem', comp: 'financeiro', secao: 'juntar',
  enunciado: 'Você precisa da taxa para avaliar um projeto. Coloque os passos na ordem mais sensata.',
  dica: 'Fontes, custos, média, comparação.',
  itens: [['Listar quem financiará o projeto, e com quanto.', 'Sem isso, não há pesos.'], ['Achar o custo da dívida, com o efeito do imposto, se houver.', 'Depende do regime da empresa.'], ['Estimar o retorno que os sócios exigem por esse risco.', 'O do projeto, e não o da empresa em geral.'], ['Calcular a média ponderada pelos valores.', 'É a taxa mínima.'], ['Refazer a decisão com uma taxa maior e outra menor.', 'Mostra se ela depende de uma estimativa frágil.']],
  principio: 'Quem, por quanto, com que risco, em média, e se eu estiver errado.' },
{ id: '4.7-07', tipo: 'calculo', comp: 'financeiro', secao: 'juntar', unidade_resp: 'mil reais', rotulo: 'Sua resposta, em milhares de reais (negativa, se for o caso)',
  gera() { let v; do v = { pl: sorteia(2, 20) * 50, k: sorteia(12, 24), l: sorteia(1, 30) * 10, d: sorteia(1, 10) * 50 }; while (v.l === v.pl * v.k / 100 || Math.abs(v.l - v.pl * v.k / 100) > 90 || v.l * 2 === v.pl * v.k / 100 || v.l * 200 === (v.pl * 2 + v.d) * v.k || v.pl * 2 * v.k === (v.pl + v.d) * v.k); return v; },
  enunciado: v => `Uma empresa teve lucro líquido de R$ ${v.l} mil. Os sócios têm R$ ${v.pl.toLocaleString('pt-BR')} mil no negócio e exigem ${v.k}% ao ano. As dívidas somam R$ ${v.d} mil, e os juros já foram descontados do lucro. Qual é o valor econômico adicionado, em milhares de reais?`,
  resposta: v => v.l - v.pl * v.k / 100, dica: 'Quanto os sócios esperavam ganhar? O lucro alcançou esse valor?',
  erros: [[v => v.pl * v.k / 100, 'Isso é o que os sócios exigiam. Compare com o lucro.'], [v => v.l - (v.pl + v.d) * v.k / 100, 'As dívidas já foram pagas pelos juros. Use só o dinheiro dos sócios.'], [v => v.pl * v.k / 100 - v.l, 'O sinal está trocado: lucro menos o custo dos sócios.']],
  resolucao: v => { const c = v.pl * v.k / 100, e = v.l - c, f = n => n.toLocaleString('pt-BR').replace('-', '−'); return `Os sócios exigiam ${v.k}% de ${f(v.pl)} = ${f(c)} mil. ${f(v.l)} − ${f(c)} = <strong>${f(e)} mil</strong>. ${e > 0 ? 'Depois de pagar todos, ainda sobrou: a empresa criou valor.' : 'Houve lucro, e ele não alcançou o que os sócios teriam em outro lugar com risco parecido.'} Um ano isolado diz pouco. Veja a sequência.`; },
  principio: 'Lucro é o que sobra depois do banco. Valor é o que sobra depois de todos.' },
{ id: '4.7-08', tipo: 'escolha', comp: 'financeiro', secao: 'demonstracao',
  enunciado: 'A dívida custa 10% a uma empresa, e os sócios exigem 18%. O diretor financeiro propõe: "Vamos trocar quase todo o dinheiro dos sócios por dívida. O custo médio cairá para perto de 10%". Qual é a falha?',
  dica: 'Os 10% e os 18% continuariam os mesmos?',
  ops: [
    { t: 'Nenhuma, pois a conta da média ponderada está correta.', d: 'A conta está certa para custos que não mudam. Estes mudam.', c: 'O primeiro trimestre ruim encontraria a empresa sem folga nenhuma.' },
    { t: 'A dívida deve ser evitada, pois sempre aumenta o risco.', d: 'Em dose moderada, ela costuma baratear o capital. O problema é a dose.', c: 'A empresa pagaria 18% por tudo, sem necessidade.' },
    { t: 'Os sócios nunca aceitariam reduzir a parte deles.', d: 'Alguns aceitariam, e com prazer. Não é esse o ponto fraco da conta.', c: 'A discussão seria sobre poder, e a conta errada sobreviveria.' },
    { t: 'Com tanta dívida, o risco sobe, e as duas fontes encarecem.', forte: 1, d: 'O banco passa a temer um calote. Os sócios que restarem recebem por último, depois de uma fila enorme.', c: 'Existe uma mistura em que o custo médio é o menor, e ninguém sabe o ponto exato. Olhar o que fazem empresas parecidas dá uma boa ideia.' }],
  comp_txt: 'Ele mudou os pesos e congelou os preços. Os preços dependem dos pesos.',
  principio: 'Dívida barata é a de quem deve pouco.' },
{ id: '4.7-09', tipo: 'escolha', comp: 'financeiro', secao: 'juntar',
  enunciado: 'Uma planilha projeta as receitas em reais de cada ano futuro, com inflação de 4% embutida nos preços. A taxa usada é de 8%, "já descontada a inflação". O VPL ficou ótimo. O que verificar?',
  dica: 'O fluxo e a taxa falam da mesma moeda?',
  ops: [
    { t: 'Se a inflação projetada não deveria ser de 5%, e não de 4%.', d: 'Pode ser discutida. O erro maior existe com qualquer inflação.', c: 'Ajustariam um detalhe de uma conta torta.' },
    { t: 'O fluxo inclui a inflação, e a taxa, não: o VPL está inflado.', forte: 1, d: 'Fluxo com inflação pede taxa com inflação, perto de 12,3% aqui: 1,08 × 1,04.', c: 'A outra saída é tirar a inflação dos dois lados. Feitas direito, as duas contas dão a mesma decisão.' },
    { t: 'Nada, pois descontar a inflação da taxa é o procedimento certo.', d: 'É certo quando o fluxo também está sem inflação. Este não está.', c: 'Todo projeto longo pareceria excelente.' },
    { t: 'Se as receitas dos últimos anos não são altas demais.', d: 'Vale conferir sempre. Mesmo receitas perfeitas dariam um VPL errado aqui.', c: 'Cortariam receitas boas para compensar uma taxa errada.' }],
  comp_txt: 'O numerador engordou com os preços. O denominador ficou de fora.',
  principio: 'Inflação nos dois lados ou em nenhum.' },
{ id: '4.7-10', tipo: 'escrita', comp: 'financeiro', secao: 'socios',
  enunciado: 'Escolha um pequeno negócio, real ou possível. Diga de onde viria o dinheiro e estime a taxa mínima: custo da dívida, retorno que os donos deveriam exigir, com os dois prêmios separados, e a média. Explique o que mudaria a sua estimativa e diga se o negócio parece alcançá-la.',
  referencia: 'Exemplo: a van escolar que o meu tio quer comprar, por R$ 120 mil. Ele tem R$ 72 mil (60%) e financiaria R$ 48 mil (40%). Dívida: a simulação do banco deu 22% ao ano. Ele é pequeno e não abate os juros do imposto, então fica 22%. Dinheiro dele: em uma aplicação segura, renderia uns 11% (vi hoje no aplicativo do banco). Prêmio pelo risco: a van pode quebrar, a escola pode fechar, e tudo depende da saúde dele. Eu poria mais 10 pontos, total de 21%. Média: 0,4 × 22 + 0,6 × 21 = 21,4%. É curioso que a dívida custe mais do que o dinheiro dele. Isso me diz que os 10 pontos talvez sejam pouco: se o banco, que recebe primeiro e fica com a van se houver calote, quer 22%, ele deveria querer mais. Com 27%, a média vai a 25%. Para alcançar isso, a van teria de deixar uns R$ 30 mil por ano, além de um salário para ele. Com 20 crianças a R$ 260, depois de combustível, seguro e salário, minha conta dá R$ 24 mil. Não alcança. Com 24 crianças, sim.',
  criterios: ['Separou as fontes e os seus pesos.', 'Disse se os juros reduzem o imposto nesse caso.', 'Separou o prêmio pelo tempo do prêmio pelo risco.', 'Questionou a própria estimativa.', 'Comparou a taxa com o que o negócio rende.'],
  principio: 'Estimar a própria taxa obriga a dizer quanto vale o risco que se corre.' },
{ id: '4.7-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'socios', unidade_resp: '% ao ano', rotulo: 'Sua resposta, em % (só o número)',
  gera() { let v; do v = { r: sorteia(6, 13), b: [6, 8, 12, 14, 15, 18][sorteia(0, 5)] / 10, m: sorteia(4, 8) }; while (v.r === v.m || v.r + v.m === v.r * v.b); v.t = v.r + v.m; return v; },
  enunciado: v => `Uma aplicação segura rende ${v.r}% ao ano. O mercado de ações, em média, deve render ${v.t}%. Uma empresa tem beta ${v.b.toLocaleString('pt-BR')}. Que retorno os sócios deveriam exigir, segundo o CAPM?`,
  resposta: v => v.r + v.b * v.m, dica: 'Qual é o prêmio do mercado, isto é, o que ele rende acima da aplicação segura?',
  erros: [[v => v.r + v.b * v.t, 'O beta multiplica o prêmio do mercado, e não o retorno todo.'], [v => v.b * v.t, 'Faltou separar a taxa segura: ela entra inteira, sem beta.'], [v => v.b * v.m, 'Esse é só o prêmio pelo risco. Some a taxa segura.'], [v => v.r + v.m, 'Esse é o retorno do mercado. O beta desta empresa não é 1.']],
  resolucao: v => { const f = n => (Math.round(n * 100) / 100).toLocaleString('pt-BR'); return `Prêmio do mercado: ${v.t}% − ${v.r}% = ${v.m}%. Prêmio da empresa: ${f(v.b)} × ${v.m} = ${f(v.b * v.m)}%. Retorno exigido: ${v.r} + ${f(v.b * v.m)} = <strong>${f(v.r + v.b * v.m)}%</strong>. ${v.b > 1 ? 'Como o beta passa de 1, os sócios pedem mais do que o mercado rende.' : 'Com beta abaixo de 1, o negócio suaviza as oscilações, e os sócios aceitam menos do que o mercado rende.'}`; },
  principio: 'Primeiro o tempo, depois o risco, na dose do beta.' },
{ id: '4.7-O2', oraculo: 1, liga: ['4.2', '4.7'], tipo: 'escolha', comp: 'financeiro', secao: 'juntar',
  enunciado: 'Uma empresa tem ROE de 15% e comemora: "Acima da inflação!". Metade das empresas do setor, com risco parecido, entrega 19% aos sócios. O lucro cresceu todos os anos. Qual é a melhor leitura?',
  dica: 'Com o que os sócios comparam os 15%?',
  ops: [
    { t: 'A empresa vai bem, pois o lucro cresce e supera a inflação.', d: 'Superar a inflação preserva o dinheiro. Não paga o risco.', c: 'Os sócios sairiam aos poucos, e ninguém entenderia por quê.' },
    { t: 'A empresa está quebrada e deveria ser vendida logo.', d: 'Ela lucra e cresce. Render menos do que poderia não é quebrar.', c: 'Venderiam às pressas algo que talvez tenha conserto.' },
    { t: 'O ROE está errado, pois não considera o que ela deve.', d: 'O ROE mede o retorno dos sócios, já pagos os juros. O número está certo.', c: 'Refariam a conta em vez de olhar a comparação.' },
    { t: 'Ela lucra, e pode estar rendendo menos do que os sócios exigem.', forte: 1, d: 'Se 19% é o preço desse risco, faltam 4 pontos. O lucro cresce, e o valor encolhe.', c: 'Vale conferir se o risco é mesmo parecido: as rivais podem dever mais, o que infla o ROE delas. E se há investimentos ainda jovens.' }],
  comp_txt: 'A 4.2 calcula o ROE. A 4.7 diz com o que compará-lo.',
  principio: 'Um retorno só é bom ou ruim ao lado do que se exige por aquele risco.' },
{ id: '4.7-O3', oraculo: 1, liga: ['2.2', '4.7'], tipo: 'escolha', comp: 'estrategia', secao: 'socios',
  enunciado: 'A Selic sobe de 9% para 14% em um ano. Uma rede de academias tinha um plano de expansão que rendia 17%, aprovado com taxa de 15%. Nada mudou nas academias. O que fazer com o plano?',
  dica: 'O que aconteceu com as alternativas dos sócios?',
  ops: [
    { t: 'Mantê-lo, já que foi aprovado e as academias não mudaram.', d: 'As academias não mudaram. O preço do dinheiro mudou.', c: 'A rede investiria para render menos do que uma aplicação com algum risco.' },
    { t: 'Refazer a taxa: a mínima subiu, e os 17% podem não bastar.', forte: 1, d: 'O prêmio pelo tempo subiu 5 pontos, e a dívida nova também encareceu. A mínima pode estar perto de 20%.', c: 'Adiar algumas unidades e manter as melhores é uma saída. Se os juros caírem, os 17% voltam a ser bons, com as mesmas academias.' },
    { t: 'Aumentar as mensalidades, para o plano render 22%.', d: 'Se fosse possível, já deveria ter sido feito. Com juros altos, os clientes também têm menos folga.', c: 'O plano ficaria bonito na planilha e vazio nas manhãs.' },
    { t: 'Financiá-lo todo com dívida, para poupar o dinheiro dos sócios.', d: 'A dívida nova também acompanha a Selic. E mais dívida aumenta o risco.', c: 'A rede ficaria presa a juros altos durante anos.' }],
  comp_txt: 'A 2.2 explica por que os juros sobem. A 4.7 mostra por que isso cancela projetos bons.',
  principio: 'Um projeto não precisa piorar para deixar de valer a pena.' },
{ id: '4.7-O4', oraculo: 1, liga: ['4.5', '4.7'], tipo: 'escolha', comp: 'analise', secao: 'juntar',
  enunciado: 'Dois analistas avaliam o mesmo projeto. Ana desconta os juros e as parcelas do fluxo e usa a taxa dos sócios, 20%. Bruno ignora a dívida no fluxo e usa o custo médio, 15%. Chegam a valores próximos. Um terceiro quer "o fluxo da Ana com a taxa do Bruno". O que você diria?',
  dica: 'A quem pertence cada fluxo?',
  ops: [
    { t: 'Que é a melhor combinação, por juntar os dois trabalhos.', d: 'Junta metades que não se encaixam. O fluxo dos sócios pede a taxa dos sócios.', c: 'O projeto pareceria melhor do que é.' },
    { t: 'Que só o Bruno está certo, pois juros nunca entram no fluxo.', d: 'Entram no fluxo dos sócios, desde que a taxa seja a deles.', c: 'Uma análise útil iria para o lixo.' },
    { t: 'Que a mistura não vale: cada fluxo tem a taxa do seu dono.', forte: 1, d: 'O da Ana é dos sócios, e a taxa deles é 20%. O do Bruno é de todos, e a taxa é a média.', c: 'Os dois resultados próximos são uma boa conferência. Se fossem muito diferentes, algum peso ou imposto estaria errado.' },
    { t: 'Que é preciso tirar a média entre os dois resultados.', d: 'Os dois já concordam. A média não acrescenta nada.', c: 'O terceiro continuaria sem saber por que a ideia dele não serve.' }],
  comp_txt: 'A 4.5 monta os dois fluxos. A 4.7 dá a cada um o seu par.',
  principio: 'Antes de escolher a taxa, pergunte: este dinheiro é de quem?' }
]});
