CONTEUDO.unidades.push({
id: '4.4', titulo: 'Investimentos e custo de capital', modulo: 4, revisado: '24/12/2026',
objetivos: ['Avaliar um investimento pelo valor presente líquido.', 'Interpretar a TIR e o payback sem cair nas armadilhas de cada um.', 'Explicar o que é custo de capital e por que ele depende do risco.'],
abertura: {
  enunciado: 'Uma lavanderia tem R$ 100 mil para uma máquina. A máquina A traria 60, 50 e 10 mil reais nos próximos três anos e devolve o investimento em menos de dois. A máquina B traria 20, 50 e 90 mil e leva mais de dois anos. O dinheiro custa 15% ao ano à empresa. Qual você escolheria?',
  ops: [
    { t: 'A máquina A, que devolve o dinheiro mais depressa.', r: 'Ela devolve os R$ 100 mil antes, mas para por aí. Trazidas para hoje, a 15%, suas entradas valem R$ 96,6 mil: menos do que ela custa. A rapidez escondeu uma perda.' },
    { t: 'A máquina B, que traz mais dinheiro no total.', r: 'A escolha está certa, mas somar anos diferentes ainda não prova. R$ 160 mil no total valem R$ 114,4 mil hoje. É essa a comparação que decide.' },
    { t: 'Nenhuma ainda, falta trazer tudo para o valor de hoje.', r: 'É o passo que falta. Feita a conta, a A perde R$ 3,4 mil, e a B ganha R$ 14,4 mil. A demonstração mostra cada ano.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Uma devolve mais rápido. A outra devolve mais. Qual critério deve vencer?</p><!--ABERTURA-->` },
{ id: 'vpl', t: 'Valor presente líquido', h: `
<p>Investir é trocar dinheiro de hoje por dinheiro futuro. Na unidade 2.3, você aprendeu a trazer valores futuros para hoje. Agora vamos usar isso para decidir.</p>
<div class="conta"><p><strong>Valor presente líquido (VPL)</strong> = valor de hoje das entradas futuras − investimento</p></div>
<p>Exemplo: investir R$ 10 mil para receber R$ 6.600 em um ano e R$ 6.050 em dois, com taxa de 10%:</p>
<div class="conta"><p>6.600 ÷ 1,10 = 6.000</p><p>6.050 ÷ 1,10² = 5.000</p><p>VPL = 6.000 + 5.000 − 10.000 = <strong>R$ 1.000</strong></p></div>
<ul>
<li><strong>VPL positivo:</strong> o projeto rende mais do que o dinheiro custa. Cria valor.</li>
<li><strong>VPL zero:</strong> rende exatamente o que o dinheiro custa. Paga a espera e o risco, sem sobra.</li>
<li><strong>VPL negativo:</strong> rende menos do que a alternativa. Pode até dar lucro e, mesmo assim, não vale a pena.</li></ul>
<h3>O que entra na conta</h3>
<p>Só o que <strong>muda</strong> por causa do projeto, em dinheiro e na data em que ocorre:</p>
<ul>
<li><strong>Entra:</strong> compra do equipamento, capital de giro adicional, novas receitas e custos, e o que se deixa de ganhar por usar um recurso próprio.</li>
<li><strong>Não entra:</strong> o que já foi gasto e o que seria gasto de qualquer jeito.</li></ul>
<p class="pense"><strong>Pense:</strong> uma empresa usa um galpão próprio em um projeto novo e diz que o espaço "sai de graça". Em que caso isso seria verdade?</p>` },
{ id: 'tir', t: 'TIR e payback', h: `
<h3>Taxa interna de retorno</h3>
<p>A <strong>TIR</strong> é a taxa em que o VPL dá zero. Ela diz quanto o projeto rende por ano. Se for maior do que o custo do dinheiro, o projeto cria valor. A máquina A rende 12,4%, menos do que os 15% exigidos. A B rende 21,8%.</p>
<p>A TIR é fácil de comunicar, mas pode enganar na hora de <strong>escolher entre projetos</strong>, porque ignora o tamanho. Ganhar 50% sobre R$ 10 mil é menos dinheiro do que ganhar 25% sobre R$ 100 mil. Se só um dos dois puder ser feito, compare o VPL.</p>
<h3>Payback</h3>
<p>O <strong>payback</strong> é o tempo até recuperar o investimento. Responde a uma pergunta legítima: por quanto tempo meu dinheiro fica exposto? Mas tem dois pontos cegos: ignora tudo o que vem depois da recuperação e, na versão simples, trata reais de anos diferentes como iguais.</p>
<table><thead><tr><th>Medida</th><th>Responde</th><th>Não vê</th></tr></thead><tbody>
<tr><td>VPL</td><td>Quanto valor o projeto cria, em reais de hoje?</td><td>Quanto tempo o dinheiro fica preso</td></tr>
<tr><td>TIR</td><td>Quanto rende por ano?</td><td>O tamanho do ganho</td></tr>
<tr><td>Payback</td><td>Em quanto tempo o dinheiro volta?</td><td>O que acontece depois</td></tr></tbody></table>
<p>Use o VPL para decidir e os outros dois para entender o caminho.</p>` },
{ id: 'custo', t: 'Quanto custa o capital?', h: `
<p>Toda a conta depende da taxa. De onde ela vem? De quem fornece o dinheiro.</p>
<ul>
<li><strong>Dívida:</strong> o custo são os juros cobrados hoje, não os de um contrato antigo.</li>
<li><strong>Dinheiro dos sócios:</strong> não há boleto, mas há custo. É o que eles poderiam ganhar em outro investimento de risco parecido. É o custo de oportunidade, da unidade 2.1.</li></ul>
<p>Em geral, os sócios exigem mais do que o banco, por uma razão simples: eles recebem por último. Se a empresa vai mal, primeiro se pagam as dívidas.</p>
<h3>A média ponderada</h3>
<p>O <strong>custo de capital</strong> junta as duas fontes, conforme o peso de cada uma. É conhecido pela sigla em inglês, WACC:</p>
<div class="conta"><p>40% em dívida, a 12% → 0,40 × 12 = 4,8</p><p>60% dos sócios, a 20% → 0,60 × 20 = 12,0</p><p>Custo de capital = <strong>16,8% ao ano</strong></p></div>
<h3>A taxa é do projeto, não da empresa</h3>
<p>Esse número vale para projetos com risco parecido com o do negócio atual. Uma rede de farmácias que abre mais uma farmácia pode usá-lo. Se ela quiser lançar um aplicativo de saúde, o risco é outro, e a taxa deve ser maior.</p>
<p>Usar a mesma taxa para tudo tem um efeito perverso: facilita aprovar projetos arriscados demais e recusar os seguros.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>As duas máquinas, com taxa de 15%. Valores em milhares de reais.</p>
<table><thead><tr><th></th><th>Hoje</th><th>Ano 1</th><th>Ano 2</th><th>Ano 3</th><th>Total</th></tr></thead><tbody>
<tr><td>Entradas de A</td><td>−100</td><td>60</td><td>50</td><td>10</td><td>20</td></tr>
<tr><td>A em valor de hoje</td><td>−100</td><td>52,2</td><td>37,8</td><td>6,6</td><td><strong>−3,4</strong></td></tr>
<tr><td>Entradas de B</td><td>−100</td><td>20</td><td>50</td><td>90</td><td>60</td></tr>
<tr><td>B em valor de hoje</td><td>−100</td><td>17,4</td><td>37,8</td><td>59,2</td><td><strong>14,4</strong></td></tr></tbody></table>
<figure><svg viewBox="0 0 520 290" class="graf" role="img" aria-label="VPL das duas máquinas conforme a taxa. A máquina A cruza o zero em 12,4%. A B, em 21,8%. Com taxa de 15%, a A está abaixo de zero e a B, acima.">
<path class="eixo" d="M60 24V240"/><path class="guia" d="M60 175H446M250 60V240"/>
<path class="l2" d="M60 130L98 142L136 154L174 164L212 174L250 183L288 191L326 199L364 206L402 213L440 219"/><path class="l1" d="M60 40L98 65L136 87L174 108L212 126L250 143L288 158L326 172L364 184L402 196L440 207"/>
<circle class="pt" cx="217" cy="175" r="6"/><circle class="pt" cx="336" cy="175" r="6"/>
<text x="66" y="20">VPL, em mil reais</text><text x="52" y="45" text-anchor="end">60</text><text x="52" y="180" text-anchor="end">0</text><text x="52" y="225" text-anchor="end">−20</text><text class="t1" x="142" y="78">Máquina B</text><text class="t2" x="76" y="168">Máquina A</text><text x="200" y="200" text-anchor="middle">12,4%</text><text x="352" y="166" >21,8%</text>
<text x="60" y="258" text-anchor="middle">0%</text><text x="250" y="258" text-anchor="middle">15%</text><text x="440" y="258" text-anchor="middle">30%</text><text x="250" y="280" text-anchor="middle">Taxa ao ano</text></svg><figcaption>Os pontos mostram a TIR de cada máquina: a taxa em que o VPL é zero.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>Por que a A perde, se devolve R$ 120 mil?</strong> Porque o dinheiro custa 15% ao ano. Os R$ 20 mil a mais não pagam a espera.</li>
<li><strong>O payback errou?</strong> Não. Ele respondeu a outra pergunta. A máquina A recupera em 1,8 ano, e a B, em 2,3.</li>
<li><strong>E se a taxa fosse 10%?</strong> As duas teriam VPL positivo, e a B continuaria melhor.</li>
<li><strong>De onde vem o ganho da B?</strong> Quase todo do terceiro ano. Se a máquina durar só dois anos, a perda é de R$ 44,8 mil.</li>
<li><strong>O que investigar antes de comprar?</strong> Justamente o terceiro ano: quanto dura a máquina, se há garantia e se a clientela ficará.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>O VPL herda os erros da projeção.</strong> Uma conta exata sobre entradas inventadas dá um resultado inventado.</li>
<li><strong>A taxa também é uma estimativa.</strong> Teste o resultado com uma taxa maior e uma menor.</li>
<li><strong>Nem tudo cabe em reais.</strong> Segurança, reputação e aprendizado podem justificar um projeto. Diga isso às claras, em vez de inflar as entradas.</li>
<li><strong>Esperar é uma opção.</strong> Às vezes, a melhor decisão é fazer um teste pequeno antes.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Tratar o dinheiro dos sócios como gratuito.</li>
<li>Usar o lucro contábil em vez do dinheiro que entra e sai.</li>
<li>Incluir gastos passados ou custos que existiriam de qualquer jeito.</li>
<li>Escolher entre projetos de tamanhos diferentes só pela TIR.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: o que significa um VPL zero? Por que a TIR pode enganar na escolha entre projetos? Por que o dinheiro dos sócios tem custo?</p>
<details><summary>Conferir</summary><ul>
<li>Que o projeto rende exatamente o que o dinheiro custa.</li>
<li>Porque é uma porcentagem e não mostra o tamanho do ganho.</li>
<li>Porque eles poderiam investir em outra coisa de risco parecido.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Valor do dinheiro no tempo (2.3):</strong> a base de toda a conta.</li>
<li><strong>Endividamento (4.2):</strong> por que mais dívida muda o risco de todos.</li>
<li><strong>Fluxo de caixa de projetos (4.5):</strong> de onde vêm os números que o VPL usa.</li>
<li><strong>Quanto custa o dinheiro (4.7) e escolher entre projetos (4.8):</strong> esta unidade, com mais profundidade.</li>
<li><strong>Opções de crescimento (6.3):</strong> comparar caminhos estratégicos.</li>
<li><strong>Plano de negócio (10.2):</strong> mostrar se uma ideia merece o dinheiro que pede.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>BRUNI, Adriano Leal. <em>Administração Financeira de Empresas no Brasil</em>. Material didático em elaboração, versão 2026.1. Os capítulos 18 e 19 tratam do custo de capital e das técnicas de avaliação.</li>
<li>DAHLQUIST, Julie; KNIGHT, Rainford. <em>Principles of Finance</em>. Houston: OpenStax, 2022. O capítulo 16 trata de payback, VPL e TIR. O 17 trata do custo de capital. Gratuito, em inglês.</li></ul>` }
],
exercicios: [
{ id: '4.4-01', tipo: 'calculo', comp: 'financeiro', secao: 'vpl', rotulo: 'Sua resposta, em reais (use − se for negativo)',
  gera() { const i = [10, 20][sorteia(0, 1)], x = sorteia(4, 12) * 1000, y = sorteia(4, 12) * 1000, d = [-3, -2, -1, 1, 2, 3][sorteia(0, 5)] * 1000; return { i, x, y, a: x * (100 + i) / 100, b: y * (100 + i) * (100 + i) / 10000, k: x + y - d }; },
  enunciado: v => `Um projeto custa ${reais(v.k)} hoje. Ele traz ${reais(v.a)} daqui a um ano e ${reais(v.b)} daqui a dois. O dinheiro custa ${v.i}% ao ano. Qual é o valor presente líquido?`,
  resposta: v => v.x + v.y - v.k, dica: 'Traga cada entrada para hoje separadamente. A segunda espera dois anos.',
  erros: [[v => v.a + v.b - v.k, 'Você somou anos diferentes. Falta trazer cada entrada para hoje.'], [v => v.x + v.y, 'Esse é o valor de hoje das entradas. Falta tirar o investimento.'], [v => Math.round(((v.a + v.b) / (1 + v.i / 100) - v.k) * 100) / 100, 'Você descontou as duas entradas por um ano. A segunda leva dois.'], [v => v.k - v.x - v.y, 'O sinal está trocado: entradas menos investimento.']],
  resolucao: v => { const f = (1 + v.i / 100).toLocaleString('pt-BR'), r = v.x + v.y - v.k; return `${reais(v.a)} ÷ ${f} = ${reais(v.x)}. ${reais(v.b)} ÷ ${f}² = ${reais(v.y)}. ${reais(v.x)} + ${reais(v.y)} − ${reais(v.k)} = <strong>${reais(r)}</strong>. ${r > 0 ? 'O projeto rende mais do que o dinheiro custa.' : 'O projeto rende menos do que o dinheiro custa, mesmo que devolva mais reais do que recebeu.'}`; },
  principio: 'Traga tudo para hoje. Só então compare com o que vai gastar.' },
{ id: '4.4-02', tipo: 'escolha', comp: 'financeiro', secao: 'vpl',
  enunciado: 'Um projeto de baixo risco tem VPL igual a zero, calculado com o custo de capital de 14%. Um diretor diz: "VPL zero quer dizer que não ganhamos nada. É como deixar o dinheiro parado". Qual é a melhor resposta?',
  dica: 'O que os 14% já incluem?',
  ops: [
    { t: 'Ele tem razão, pois um projeto precisa ter VPL positivo para dar lucro.', d: 'O projeto pode dar lucro. VPL zero diz que o lucro é igual ao que o dinheiro custa.', c: 'A empresa trataria um investimento que rende 14% como se rendesse zero.' },
    { t: 'O projeto só devolve o investimento, sem pagar pela espera.', d: 'A espera foi paga: o desconto de 14% ao ano é exatamente isso.', c: 'O projeto seria confundido com um empréstimo sem juros.' },
    { t: 'O projeto rende 14% ao ano, o mesmo que o dinheiro custa.', forte: 1, d: 'Bancos e sócios recebem o que exigem. Não sobra nada além disso.', c: 'Fazer ou não fazer dá no mesmo em termos financeiros. A decisão pode depender de outros motivos ou do que mais se pode fazer com o dinheiro.' },
    { t: 'O projeto dá prejuízo, pois não cobre o custo do capital.', d: 'Se não cobrisse, o VPL seria negativo.', c: 'Um projeto neutro seria recusado com o argumento errado.' }],
  comp_txt: 'Zero é medido em relação ao custo do dinheiro, não em relação a nada.',
  principio: 'VPL zero não é ganhar nada. É ganhar exatamente o exigido.' },
{ id: '4.4-03', tipo: 'escolha', comp: 'analise', secao: 'tir',
  enunciado: 'Uma empresa só pode fazer um destes projetos de um ano, com risco igual. O P custa R$ 10 mil e devolve R$ 15 mil: TIR de 50%. O Q custa R$ 100 mil e devolve R$ 125 mil: TIR de 25%. O dinheiro custa 15% ao ano, e há R$ 100 mil disponíveis. Qual escolher?',
  dica: 'Quanto valor, em reais de hoje, cada um cria? O que acontece com o dinheiro que sobra no P?',
  ops: [
    { t: 'O P, pois rende o dobro em porcentagem.', d: 'Rende 50% sobre pouco. Em valor de hoje, cria cerca de R$ 3 mil.', c: 'Os outros R$ 90 mil renderiam só os 15%, sem criar mais valor.' },
    { t: 'O Q, pois cria cerca de R$ 8,7 mil em valor de hoje.', forte: 1, d: '125 ÷ 1,15 − 100 = 8,7 mil. O P cria 15 ÷ 1,15 − 10 = 3 mil.', c: 'A empresa fica quase três vezes mais rica com a taxa menor. Se pudesse repetir o P dez vezes, a escolha mudaria.' },
    { t: 'O P, pois arrisca menos dinheiro para ganhar.', d: 'O risco dado é o mesmo. Expor menos pode ser um motivo, mas custa R$ 5,7 mil em valor.', c: 'É uma escolha possível para quem não suporta a perda, desde que saiba o preço dela.' },
    { t: 'O Q, pois projetos maiores são sempre melhores.', d: 'A escolha está certa, mas o motivo falharia se o Q devolvesse R$ 110 mil.', c: 'A regra levaria a empresa a preferir grandes projetos que perdem dinheiro.' }],
  comp_txt: 'A TIR mede velocidade. O VPL mede distância. Quem só pode ir uma vez quer chegar mais longe.',
  principio: 'Porcentagem não paga contas. Ao escolher um só projeto, compare reais.' },
{ id: '4.4-04', tipo: 'calculo', comp: 'financeiro', secao: 'custo', unidade_resp: '% ao ano', rotulo: 'Sua resposta, em % ao ano (só o número)',
  gera() { return { w: [20, 30, 40, 60, 70][sorteia(0, 4)], d: sorteia(9, 14), s: sorteia(17, 25) }; },
  enunciado: v => `Uma empresa usa ${v.w}% de dívida, que custa ${v.d}% ao ano, e ${100 - v.w}% de dinheiro dos sócios, que exigem ${v.s}% ao ano. Sem considerar impostos, qual é o custo de capital?`,
  resposta: v => (v.w * v.d + (100 - v.w) * v.s) / 100, dica: 'Cada fonte pesa conforme sua parte no total.',
  erros: [[v => (v.d + v.s) / 2, 'A média simples trata as duas fontes como iguais. Uma pesa mais do que a outra.'], [v => ((100 - v.w) * v.d + v.w * v.s) / 100, 'Os pesos estão trocados.'], [v => v.d, 'Esse é só o custo da dívida. O dinheiro dos sócios também tem custo.'], [v => v.d + v.s, 'As taxas não se somam. Cada real vem de uma fonte só.']],
  resolucao: v => { const f = n => n.toLocaleString('pt-BR'); return `${f(v.w / 100)} × ${v.d} = ${f(v.w * v.d / 100)}. ${f((100 - v.w) / 100)} × ${v.s} = ${f((100 - v.w) * v.s / 100)}. Total: <strong>${f((v.w * v.d + (100 - v.w) * v.s) / 100)}% ao ano</strong>. Um projeto com o mesmo risco da empresa precisa render pelo menos isso.`; },
  principio: 'O custo de capital é a média do que cada fonte exige, conforme seu peso.' },
{ id: '4.4-05', tipo: 'escolha', comp: 'financeiro', secao: 'custo',
  enunciado: 'Uma empresa sem dívidas quer reformar a sede com R$ 500 mil do próprio caixa. A reforma traria uma economia equivalente a 4% ao ano. O dono diz: "O dinheiro é nosso, não pagamos juros. Qualquer retorno é lucro". O que ele esquece?',
  dica: 'O que mais ele poderia fazer com os R$ 500 mil?',
  ops: [
    { t: 'Que a empresa pode precisar do dinheiro em uma emergência.', d: 'É um bom motivo para guardar uma reserva. Mas não responde se 4% é um retorno aceitável.', c: 'Com a reserva garantida, o argumento desapareceria, e o erro continuaria.' },
    { t: 'Que o dinheiro dos sócios poderia render mais em outro lugar.', forte: 1, d: 'O custo não vem em um boleto. É o ganho da melhor alternativa com risco parecido.', c: 'Se uma aplicação segura render mais do que 4%, a reforma empobrece os sócios. Ela ainda pode ser feita por segurança ou conforto, mas não como investimento.' },
    { t: 'Que deveria tomar um empréstimo, para preservar o caixa.', d: 'Trocar a fonte não muda o retorno da reforma. Com juros acima de 4%, a perda só ficaria visível.', c: 'A empresa pagaria ao banco para fazer o mesmo mau negócio.' },
    { t: 'Que reformas sempre custam mais do que o previsto no início.', d: 'Vale conferir, como na unidade 4.3. Mas, mesmo no custo previsto, 4% pode ser pouco.', c: 'Um orçamento exato não tornaria o retorno melhor.' }],
  comp_txt: 'O dono confundiu "não pago juros" com "não custa nada".',
  principio: 'Dinheiro próprio também tem preço: o que ele deixou de render.' },
{ id: '4.4-06', tipo: 'ordem', comp: 'estrategia', secao: 'vpl',
  enunciado: 'Você vai avaliar a compra de um equipamento caro. Coloque os passos na ordem mais sensata.',
  dica: 'Alternativas, dinheiro, taxa, conta e dúvida.',
  itens: [['Listar as alternativas, inclusive não comprar.', 'O equipamento só é bom ou ruim em comparação com algo.'], ['Estimar o que muda no caixa, ano a ano.', 'Só entra o que acontece por causa da compra.'], ['Escolher uma taxa compatível com o risco.', 'É o que o mesmo dinheiro renderia em algo parecido.'], ['Trazer tudo para hoje e calcular o VPL.', 'Torna comparáveis valores de anos diferentes.'], ['Testar as suposições que mais pesam.', 'Mostra o que precisa dar certo para a compra valer a pena.']],
  principio: 'A conta é o quarto passo. Os três primeiros decidem se ela presta.' },
{ id: '4.4-07', tipo: 'escolha', comp: 'analise', secao: 'vpl',
  enunciado: 'Uma fábrica avalia uma nova linha de produtos. Já gastou R$ 30 mil em pesquisa. A linha usaria uma máquina de R$ 200 mil, mais R$ 50 mil de estoque inicial e um galpão próprio, hoje alugado a terceiros por R$ 4 mil ao mês. A contabilidade atribuiria à linha R$ 10 mil por mês do custo da sede. O que entra na avaliação?',
  dica: 'Para cada item, pergunte: isso muda se o projeto não for feito?',
  ops: [
    { t: 'Tudo: pesquisa, máquina, estoque, aluguel perdido e parte da sede.', d: 'A pesquisa já foi paga, e a sede custará o mesmo de qualquer jeito.', c: 'Um bom projeto poderia ser recusado por carregar gastos que não são dele.' },
    { t: 'Pesquisa, máquina e estoque, pois são os gastos em dinheiro.', d: 'A pesquisa não volta. E o aluguel que deixará de entrar também é dinheiro.', c: 'Entraria um gasto do passado e ficaria de fora uma perda do futuro.' },
    { t: 'Só a máquina, pois é o único investimento de verdade.', d: 'O estoque prende dinheiro, e o galpão deixaria de render R$ 4 mil por mês.', c: 'O projeto pareceria melhor do que é e faltaria dinheiro no primeiro mês.' },
    { t: 'Máquina, estoque inicial e o aluguel que deixará de entrar.', forte: 1, d: 'São as três coisas que só mudam se o projeto for feito.', c: 'A pesquisa já passou, e a sede não depende da decisão. O estoque pode voltar no fim do projeto, e isso também deve entrar na conta.' }],
  comp_txt: 'As outras listas misturam o que já foi, o que não muda e o que é esquecido.',
  principio: 'Entra na conta só o que muda com a decisão.' },
{ id: '4.4-08', tipo: 'escolha', comp: 'estrategia', secao: 'custo',
  enunciado: 'Uma transportadora tem custo de capital de 14% e usa essa taxa para tudo. Ela recusou um contrato público de dez anos, muito seguro, com retorno de 12%. Aprovou um aplicativo novo, em um mercado incerto, com retorno esperado de 16%. Qual é o problema?',
  dica: 'Os 14% refletem o risco de quê?',
  ops: [
    { t: 'Nenhum: 16% é maior do que 14%, e 12% é menor.', d: 'A comparação está certa para projetos com o mesmo risco. Estes não têm.', c: 'Com o tempo, a empresa acumularia riscos e recusaria estabilidade.' },
    { t: 'A taxa é alta demais, e deveria ser reduzida para 12%.', d: 'Aprovaria o contrato, mas também o aplicativo e outros projetos arriscados.', c: 'O problema não é o valor da taxa, é usar uma só para tudo.' },
    { t: 'Cada projeto pede uma taxa conforme o seu risco, não o da empresa.', forte: 1, d: 'Para um contrato seguro, exigir 10% pode bastar. Para um aplicativo incerto, 16% pode ser pouco.', c: 'As duas decisões podem se inverter. Vale comparar cada projeto com investimentos de risco parecido.' },
    { t: 'Os retornos são estimativas, e nenhum dos dois é confiável.', d: 'Todo retorno futuro é estimado. A diferença é que um depende de contrato e o outro, de um mercado novo.', c: 'A dúvida geral esconderia que um deles é muito mais incerto do que o outro.' }],
  comp_txt: 'Uma taxa única parece justa e, na prática, favorece quem traz mais risco.',
  principio: 'Exija de cada projeto o retorno que o risco dele merece.' },
{ id: '4.4-09', tipo: 'escolha', comp: 'financeiro', secao: 'tir',
  enunciado: 'Uma empresa pequena, com pouco caixa e sem crédito, compara dois projetos do mesmo tamanho. O X tem VPL de R$ 40 mil, mas só começa a devolver dinheiro no quarto ano. O Y tem VPL de R$ 25 mil e se paga em um ano. O que ela deve considerar?',
  dica: 'O VPL supõe que a empresa ainda estará lá no quarto ano.',
  ops: [
    { t: 'Se consegue pagar as contas até o quarto ano, antes de preferir o X.', forte: 1, d: 'O X cria mais valor, se a empresa sobreviver até lá. Sem caixa nem crédito, essa é a questão.', c: 'Se não conseguir, o Y pode ser melhor agora e gerar o dinheiro para um projeto como o X depois.' },
    { t: 'Só o VPL, que é a medida correta, e escolher o X.', d: 'O VPL é a melhor medida de valor. Mas ele não avisa que o dinheiro pode acabar no caminho.', c: 'A empresa poderia quebrar no terceiro ano com um excelente projeto.' },
    { t: 'Só o payback, pois empresas pequenas não podem esperar.', d: 'Podem, se tiverem caixa ou crédito. A regra descartaria bons projetos sem olhar a situação.', c: 'Escolhendo sempre o mais rápido, ela nunca construiria nada duradouro.' },
    { t: 'A TIR dos dois, que resolve o empate entre VPL e payback.', d: 'A TIR pode favorecer um ou outro, mas não diz se o caixa aguenta o X.', c: 'Uma terceira medida pareceria uma resposta e adiaria a pergunta certa.' }],
  comp_txt: 'O VPL decide o valor. O caixa decide se a empresa chega até ele.',
  principio: 'O melhor projeto é o que cria valor e cabe no fôlego da empresa.' },
{ id: '4.4-10', tipo: 'escrita', comp: 'comunicacao', secao: 'vpl',
  enunciado: 'Pense em um gasto grande que promete economia ou ganho futuro: um curso, um eletrodoméstico econômico, uma bicicleta para trocar o ônibus. Estime as entradas e saídas, escolha uma taxa e diga se vale a pena. Aponte o que não cabe na conta.',
  referencia: 'Exemplo: uma bicicleta de R$ 1.500 para ir ao trabalho. Eu deixaria de gastar R$ 200 por mês em ônibus, mas teria R$ 40 de manutenção: economizo R$ 160 por mês, ou R$ 1.920 por ano. Suponho que ela dure três anos e que meu dinheiro renderia 12% ao ano. Trazidas para hoje, as economias valem cerca de 1.714 + 1.531 + 1.367 = R$ 4.612. O VPL é de R$ 3.112. Mesmo que eu use a bicicleta só metade dos dias, ainda vale a pena: as economias cairiam para cerca de R$ 2.300. A suposição mais fraca é a minha disposição nos dias de chuva. Fora da conta ficam o exercício, que é bom, e o risco no trânsito, que pode pesar mais do que todo o resto.',
  criterios: ['Listou só o que muda por causa da decisão.', 'Explicou de onde veio a taxa.', 'Trouxe os valores para hoje.', 'Testou a suposição mais fraca.', 'Reconheceu o que não cabe em dinheiro.'],
  principio: 'A conta organiza a decisão. Ela não a toma por você.' },
{ id: '4.4-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'vpl',
  gera() { const [i, s, p] = [[10, 1210, 2100], [20, 1440, 2200]][sorteia(0, 1)], n = sorteia(3, 15); return { i, s: s * n, p: p * n }; },
  enunciado: v => `Um equipamento vai economizar ${reais(v.s)} por ano, no fim de cada um dos próximos dois anos, e depois não valerá nada. O dinheiro da empresa custa ${v.i}% ao ano. Qual é o maior preço que ela pode pagar hoje sem perder valor?`,
  resposta: v => v.p, dica: 'Que preço faria o VPL ser zero?',
  erros: [[v => 2 * v.s, 'Você somou as duas economias. Quem espera precisa ser pago por isso.'], [v => Math.round(2 * v.s / (1 + v.i / 100) * 100) / 100, 'Você descontou um ano das duas economias. A segunda leva dois anos.'], [v => Math.round(2 * v.s / (1 + v.i / 100) ** 2 * 100) / 100, 'Você descontou dois anos das duas economias. A primeira chega em um.'], [v => Math.round(v.s / (1 + v.i / 100) * 100) / 100, 'Você trouxe só a primeira economia.']],
  resolucao: v => { const f = 1 + v.i / 100, a = Math.round(v.s / f), b = Math.round(v.s / f / f), t = f.toLocaleString('pt-BR'); return `${reais(v.s)} ÷ ${t} = ${reais(a)}. ${reais(v.s)} ÷ ${t}² = ${reais(b)}. ${reais(a)} + ${reais(b)} = <strong>${reais(v.p)}</strong>. Pagando esse valor, o VPL é zero. Qualquer desconto é ganho.`; },
  principio: 'O valor de hoje das economias é o seu limite na negociação.' },
{ id: '4.4-O2', oraculo: 1, liga: ['1.3', '4.4'], tipo: 'escolha', comp: 'analise', secao: 'vpl',
  enunciado: 'Há um ano, uma gráfica pagou R$ 80 mil por uma máquina, que ainda funcionaria por três anos. Uma nova custa R$ 100 mil e economizaria R$ 40 mil por ano durante três. A antiga pode ser vendida hoje por R$ 20 mil e não valeria nada no fim. O dinheiro custa 10% ao ano, e R$ 40 mil por três anos valem hoje R$ 99,5 mil. O que fazer?',
  dica: 'Quanto a gráfica desembolsa de verdade se trocar hoje?',
  ops: [
    { t: 'Manter a antiga até recuperar os R$ 80 mil que ela custou.', d: 'Os R$ 80 mil já foram gastos. Ficar com a máquina não os traz de volta.', c: 'A gráfica pagaria duas vezes: pela compra antiga e pela economia perdida.' },
    { t: 'Trocar: o gasto é de R$ 80 mil, e a economia vale R$ 99,5 mil.', forte: 1, d: 'A nova custa 100, e a venda da antiga traz 20. O VPL é de R$ 19,5 mil.', c: 'A compra do ano passado pode ter sido um erro ou não. A decisão de hoje não depende disso.' },
    { t: 'Manter a antiga, pois 99,5 é menor do que os 100 da nova.', d: 'Faltou a venda da antiga, que só acontece se houver a troca.', c: 'Por esquecer R$ 20 mil, a gráfica recusaria um bom negócio que parecia empatado.' },
    { t: 'Trocar, mas somando a perda de R$ 60 mil com a máquina antiga.', d: 'A diferença entre 80 e 20 já aconteceu. Trocar ou não trocar não a altera.', c: 'Se ela entrasse na conta, o VPL ficaria negativo e contradiria a própria decisão.' }],
  comp_txt: 'O custo afundado, da 1.3, sai da conta. O valor de venda da antiga, que ainda pode ser recebido, entra no VPL da 4.4.',
  principio: 'Esqueça quanto pagou. Pergunte quanto vale hoje e o que muda daqui em diante.' },
{ id: '4.4-O3', oraculo: 1, liga: ['4.2', '4.4'], tipo: 'escolha', comp: 'financeiro', secao: 'custo',
  enunciado: 'Uma empresa tem 30% de dívida, a 10% ao ano, e 70% de dinheiro dos sócios, que exigem 20%. Seu custo de capital é de 17%. Um consultor propõe 90% de dívida: "0,9 × 10 + 0,1 × 20 = 11%. Todos os projetos ficam mais baratos". Qual é a falha?',
  dica: 'O banco cobraria os mesmos 10% com 90% de dívida? E os sócios?',
  ops: [
    { t: 'A conta está errada, pois o resultado deveria ser maior.', d: 'A multiplicação está certa. O problema está nos números que entraram nela.', c: 'Refazer a conta daria os mesmos 11% e a mesma confiança.' },
    { t: 'Nenhum banco emprestaria tanto, então a proposta é inviável.', d: 'Talvez não emprestasse mesmo. Mas, se emprestasse, a taxa já não seria de 10%.', c: 'Se algum banco topasse, a empresa ficaria sem argumento contra o plano.' },
    { t: 'As duas taxas subiriam, pois o risco de todos aumenta com a dívida.', forte: 1, d: 'Com tanta dívida, uma queda pequena no lucro já ameaça os juros. O banco cobra mais, e os sócios exigem mais.', c: 'O custo real poderia até passar de 17%. Trocar a fonte do dinheiro não torna o negócio mais seguro.' },
    { t: 'Dívida é sempre mais arriscada, e o ideal seria não ter nenhuma.', d: 'Os 30% atuais podem ser razoáveis. O erro é supor que nada muda ao chegar a 90%.', c: 'Sem dívida nenhuma, a empresa abriria mão de uma fonte útil por medo.' }],
  comp_txt: 'A 4.2 mostrou que a dívida amplia o risco dos sócios. A 4.4 transforma esse risco em taxa.',
  principio: 'Mudar quem financia não muda o risco do negócio. Só muda quem o carrega.' },
{ id: '4.4-O4', oraculo: 1, liga: ['1.4', '4.4'], tipo: 'escolha', comp: 'pessoas', secao: 'limites',
  enunciado: 'Um curtume estuda um filtro que eliminaria o mau cheiro no bairro vizinho. Suponha que a lei não o exija. O VPL é de − R$ 50 mil. Um gerente sugere inventar "ganhos de imagem" de R$ 60 mil para o projeto ser aprovado. O que fazer?',
  dica: 'O VPL calcula o valor para quem? E quem está fora dele?',
  ops: [
    { t: 'Recusar o filtro, pois um VPL negativo destrói valor.', d: 'Destrói valor para a empresa. O cheiro também custa, só que aos vizinhos.', c: 'A empresa economizaria R$ 50 mil deixando a conta com o bairro, até que uma lei ou um protesto a cobrasse.' },
    { t: 'Incluir os R$ 60 mil, já que a causa é justa.', d: 'A causa pode ser justa, mas o número é falso. Da próxima vez, a causa será outra.', c: 'Os relatórios perderiam o valor para todas as decisões seguintes.' },
    { t: 'Aprovar o filtro sem mostrar a conta, por ser o certo a fazer.', d: 'A intenção é boa. Mas quem decide tem o direito de saber que custa R$ 50 mil.', c: 'Quando a conta aparecesse, o filtro pareceria um erro, e não uma escolha.' },
    { t: 'Mostrar o custo real e decidir se vale pagá-lo pelos vizinhos.', forte: 1, d: 'A conta fica honesta: R$ 50 mil para deixar de causar um dano. É uma decisão ética com o preço à vista.', c: 'A empresa pode aprovar, buscar um filtro mais barato ou conversar com o bairro. Em todos os casos, sabe o que está escolhendo.' }],
  comp_txt: 'A 4.4 mede o que entra e sai do caixa da empresa. A 1.4 lembra quem paga e não aparece na planilha.',
  principio: 'Não force o número a dizer o que é papel seu decidir.' }
]});
Object.assign(CONTEUDO, { glossario: CONTEUDO.glossario.concat([
  ['Alavancagem financeira', 'Uso de dívida para ampliar o resultado dos sócios, para cima ou para baixo.'],
  ['Análise de sensibilidade', 'Teste que muda uma suposição de cada vez para ver quanto o resultado se move.'],
  ['Capital de giro', 'Recursos que sustentam o dia a dia da empresa, entre pagar pelo que compra e receber pelo que vende.'],
  ['Ciclo financeiro', 'Dias entre pagar o fornecedor e receber do cliente.'],
  ['Cobertura de juros', 'Lucro operacional dividido pelos juros. Mostra se o negócio aguenta o custo da dívida.'],
  ['Custo de capital', 'Retorno mínimo exigido por quem financia a empresa, conforme o peso e o risco de cada fonte.'],
  ['Giro do ativo', 'Receita dividida pelo ativo. Mostra quanto a empresa vende com o que tem.'],
  ['Liquidez corrente', 'Ativo circulante dividido pelo passivo circulante.'],
  ['Necessidade de capital de giro', 'Dinheiro que a operação mantém preso: estoques e clientes, menos fornecedores e outras contas da operação.'],
  ['Orçamento', 'Plano de quanto ganhar e gastar em um período, com responsáveis por cada parte.'],
  ['Payback', 'Tempo necessário para recuperar um investimento.'],
  ['Projeção', 'Estimativa do que deve acontecer. É diferente da meta, que é o que se deseja.'],
  ['ROE', 'Retorno sobre o patrimônio líquido. Compara o lucro com o dinheiro dos sócios.'],
  ['Taxa interna de retorno (TIR)', 'Taxa em que o valor presente líquido de um projeto é zero.'],
  ['Valor presente líquido (VPL)', 'Valor de hoje das entradas futuras de um projeto, menos o investimento.']
]).sort((a, b) => a[0].localeCompare(b[0], 'pt-BR')) });
