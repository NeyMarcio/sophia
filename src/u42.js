CONTEUDO.unidades.push({
id: '4.2', titulo: 'Liquidez, rentabilidade e endividamento', modulo: 4, revisado: '24/12/2026',
objetivos: ['Escolher o indicador que responde à sua pergunta.', 'Calcular liquidez, retorno e endividamento e dizer o que cada um esconde.', 'Explicar como a dívida pode aumentar ou destruir o retorno dos sócios.'],
abertura: {
  enunciado: 'Duas redes de farmácias têm o mesmo tamanho. No último ano, a rede A rendeu 30% sobre o dinheiro dos sócios. A rede B rendeu 15%. Um conhecido conclui que a A é mais bem administrada. O que você diria?',
  ops: [
    { t: 'Concordo, pois 30% é o dobro do retorno para os sócios.', r: 'O retorno é mesmo maior. Mas as duas tiveram exatamente o mesmo lucro operacional. A diferença vem só de quanto cada uma deve. A demonstração mostra o que acontece com a A em um ano ruim.' },
    { t: 'Discordo, pois um retorno tão alto só pode ser erro ou fraude.', r: 'Desconfiar é saudável, mas 30% pode ser verdadeiro. Aqui, os números estão certos. O que falta é saber como foram obtidos.' },
    { t: 'Ainda não dá para dizer, falta saber quanto cada uma deve.', r: 'É a pergunta certa. A rede A tem R$ 800 mil em dívidas para cada R$ 200 mil dos sócios. A B, o contrário. O negócio é igual, e o risco é muito diferente.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Mesmo tamanho, retornos diferentes. O que explica a distância?</p><!--ABERTURA-->` },
{ id: 'liquidez', t: 'A empresa consegue pagar?', h: `
<p>Um indicador é uma divisão que responde a uma pergunta. Comece sempre pela pergunta. A primeira é: <strong>a empresa consegue pagar o que vence logo?</strong></p>
<div class="conta"><p><strong>Liquidez corrente</strong> = ativo circulante ÷ passivo circulante</p><p><strong>Liquidez seca</strong> = (ativo circulante − estoques) ÷ passivo circulante</p><p><strong>Liquidez imediata</strong> = caixa e aplicações ÷ passivo circulante</p></div>
<p>As três fazem a mesma pergunta com exigências crescentes. A corrente aceita tudo o que deve virar dinheiro em até um ano. A seca tira o estoque, que ainda precisa ser vendido. A imediata só conta o que já é dinheiro.</p>
<p>Uma empresa tem R$ 300 mil no circulante, dos quais R$ 180 mil em estoque e R$ 30 mil em caixa. Deve R$ 200 mil no curto prazo:</p>
<table><thead><tr><th>Liquidez</th><th>Conta</th><th>Leitura</th></tr></thead><tbody>
<tr><td>Corrente</td><td>300 ÷ 200 = 1,50</td><td>Há R$ 1,50 para cada R$ 1 a pagar</td></tr>
<tr><td>Seca</td><td>120 ÷ 200 = 0,60</td><td>Sem vender o estoque, falta dinheiro</td></tr>
<tr><td>Imediata</td><td>30 ÷ 200 = 0,15</td><td>Hoje, paga 15% do que vence no ano</td></tr></tbody></table>
<p>Não existe um número ideal para todas. Quem vende à vista e gira o estoque em uma semana vive bem com uma liquidez que assustaria uma fábrica. E liquidez alta demais também pode ser mau sinal: estoque encalhado ou dinheiro sem uso.</p>
<p class="pense"><strong>Pense:</strong> se você perdesse a renda hoje, por quantos meses pagaria suas contas com o que tem disponível?</p>` },
{ id: 'retorno', t: 'De onde vem o retorno?', h: `
<p>A segunda pergunta é: <strong>o dinheiro investido está rendendo?</strong></p>
<div class="conta"><p><strong>Retorno sobre o ativo</strong> = lucro ÷ ativo total</p><p><strong>Retorno sobre o patrimônio</strong> = lucro ÷ patrimônio líquido</p></div>
<p>O segundo é conhecido pela sigla em inglês, <strong>ROE</strong>. Ele interessa aos sócios, porque compara o lucro com o dinheiro que é deles.</p>
<h3>Abrir o número em três</h3>
<p>Um ROE de 24% pode nascer de caminhos bem diferentes. Uma análise conhecida como <strong>DuPont</strong> separa três forças:</p>
<div class="conta"><p><strong>ROE</strong> = margem líquida × giro do ativo × alavancagem</p><p>margem = lucro ÷ receita</p><p>giro = receita ÷ ativo</p><p>alavancagem = ativo ÷ patrimônio líquido</p></div>
<table><thead><tr><th>Empresa</th><th>Margem</th><th>Giro</th><th>Alavancagem</th><th>ROE</th></tr></thead><tbody>
<tr><td>Joalheria</td><td>20%</td><td>0,8</td><td>1,5</td><td>24%</td></tr>
<tr><td>Supermercado</td><td>3%</td><td>4,0</td><td>2,0</td><td>24%</td></tr>
<tr><td>Loja endividada</td><td>4%</td><td>1,5</td><td>4,0</td><td>24%</td></tr></tbody></table>
<p>A primeira ganha muito em cada venda. A segunda ganha pouco, muitas vezes. A terceira tem um negócio mediano e muita dívida. O mesmo número conta três histórias.</p>` },
{ id: 'divida', t: 'O que a dívida faz', h: `
<p>A terceira pergunta é: <strong>quanto risco a dívida traz?</strong></p>
<div class="conta"><p><strong>Endividamento</strong> = total de dívidas ÷ ativo total</p><p><strong>Cobertura de juros</strong> = lucro operacional ÷ juros</p></div>
<p>O endividamento mostra o tamanho da dívida. A cobertura mostra se o negócio aguenta seu custo. Cobertura de 4 significa que o lucro operacional poderia cair 75% e ainda pagar os juros.</p>
<h3>A regra da alavanca</h3>
<p>Imagine tomar R$ 100 emprestados a 10% para investir em algo que rende 14%. Sobram R$ 4 para você, sem usar dinheiro seu. Agora imagine que o investimento rendeu 7%. Você paga R$ 10 do mesmo jeito e perde R$ 3.</p>
<ul>
<li>Se o ativo rende <strong>mais</strong> do que o custo da dívida, a dívida aumenta o retorno dos sócios.</li>
<li>Se rende <strong>menos</strong>, ela diminui o retorno e pode transformá-lo em perda.</li></ul>
<p>Isso se chama <strong>alavancagem financeira</strong>. Ela não cria um negócio melhor. Só amplia o resultado do que existe, para os dois lados.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>As duas redes têm ativo de R$ 1 milhão e pagam 10% ao ano sobre suas dívidas. A rede A tem R$ 800 mil em dívidas e R$ 200 mil dos sócios. A B tem R$ 200 mil em dívidas e R$ 800 mil dos sócios. Para simplificar, não há impostos. Valores em milhares de reais.</p>
<table><thead><tr><th>Lucro operacional</th><th>Lucro de A</th><th>ROE de A</th><th>Lucro de B</th><th>ROE de B</th></tr></thead><tbody>
<tr><td>140 (ano bom)</td><td>140 − 80 = 60</td><td>30%</td><td>140 − 20 = 120</td><td>15%</td></tr>
<tr><td>100</td><td>20</td><td>10%</td><td>80</td><td>10%</td></tr>
<tr><td>70 (ano ruim)</td><td>−10</td><td>−5%</td><td>50</td><td>6,25%</td></tr></tbody></table>
<figure><svg viewBox="0 0 520 280" class="graf" role="img" aria-label="Retorno dos sócios conforme o lucro operacional. A linha da rede A é muito inclinada, de menos 20% a 40%. A da rede B é quase plana, de 2,5% a 17,5%. Elas se cruzam em 10%, quando o lucro operacional é de 100 mil.">
<path class="eixo" d="M60 20V240"/><path class="guia" d="M60 163H440M250 130V240"/><path class="l2" d="M60 230L440 30"/><path class="l1" d="M60 155L440 105"/><circle class="pt" cx="250" cy="130" r="7"/>
<text x="66" y="14">Retorno dos sócios</text><text x="52" y="35" text-anchor="end">40%</text><text x="52" y="168" text-anchor="end">0%</text><text x="52" y="235" text-anchor="end">−20%</text><text class="t2" x="446" y="35">Rede A</text><text class="t1" x="446" y="110">Rede B</text><text x="250" y="258" text-anchor="middle">100 mil</text><text x="60" y="258" text-anchor="middle">40 mil</text><text x="440" y="258" text-anchor="middle">160 mil</text><text x="250" y="276" text-anchor="middle">Lucro operacional</text></svg><figcaption>No ponto em que o ativo rende os mesmos 10% da dívida, tanto faz dever muito ou pouco.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>As operações são diferentes?</strong> Não. Mesmo ativo, mesmo lucro operacional.</li>
<li><strong>Por que A rende mais no ano bom?</strong> O ativo rendeu 14%, e a dívida custou 10%. A diferença ficou com poucos sócios.</li>
<li><strong>O que muda no ano ruim?</strong> O ativo rendeu 7%, menos do que os 10% da dívida. O que ajudava passou a atrapalhar.</li>
<li><strong>Qual é a cobertura de juros?</strong> No ano bom, 1,75 na A e 7 na B. A rede A só aguenta uma queda de 43% no lucro operacional.</li>
<li><strong>Então a A está errada?</strong> Não necessariamente. Se as vendas forem muito estáveis, a escolha pode fazer sentido. Mas o ROE de 30% não prova que ela é mais bem administrada.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>O balanço é uma foto.</strong> A liquidez de 31 de dezembro pode ter sido arrumada para a ocasião.</li>
<li><strong>Compare o comparável.</strong> Use a própria empresa em anos anteriores e empresas do mesmo ramo, com o mesmo modo de vender.</li>
<li><strong>Olhe os dois lados da divisão.</strong> Um ROE sobe quando o lucro cresce ou quando o patrimônio encolhe.</li>
<li><strong>Impostos ficaram de fora.</strong> Os juros podem afetar o imposto sobre o lucro, conforme a forma de tributação. Isso muda os valores, mas não a lógica da alavanca.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Calcular vinte indicadores sem ter uma pergunta.</li>
<li>Usar um "número ideal" igual para todos os ramos.</li>
<li>Elogiar o retorno sem olhar a dívida.</li>
<li>Tratar toda dívida como ruim.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: qual é a diferença entre liquidez corrente e seca? Quais são as três forças do ROE? Quando a dívida ajuda os sócios?</p>
<details><summary>Conferir</summary><ul>
<li>A seca desconsidera o estoque, que ainda precisa ser vendido.</li>
<li>Margem, giro e alavancagem.</li>
<li>Quando o ativo rende mais do que a dívida custa.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Balanço e DRE (3.1):</strong> de onde vêm todos os números.</li>
<li><strong>Capital de giro (4.1):</strong> por que a liquidez depende do ciclo.</li>
<li><strong>Custo de capital (4.4):</strong> quanto custa cada fonte de dinheiro.</li>
<li><strong>Execução e indicadores (6.4):</strong> como escolher poucas medidas.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>DAHLQUIST, Julie; KNIGHT, Rainford. <em>Principles of Finance</em>. Houston: OpenStax, 2022. O capítulo 6 trata dos indicadores, e a seção 6.6, da análise DuPont. Gratuito, em inglês.</li></ul>` }
],
exercicios: [
{ id: '4.2-01', tipo: 'calculo', comp: 'financeiro', secao: 'liquidez', unidade_resp: 'vezes', rotulo: 'Sua resposta, com até duas casas decimais',
  gera() { const p = [50, 100, 200, 250][sorteia(0, 3)], s = [0.6, 0.7, 0.8, 0.9, 1.2, 1.4][sorteia(0, 5)]; return { p, e: p * [0.4, 0.5, 0.7][sorteia(0, 2)], s, q: Math.round(p * s) }; },
  enunciado: v => `Uma empresa tem R$ ${v.q + v.e} mil no ativo circulante, dos quais R$ ${v.e} mil em estoque. Seu passivo circulante é de R$ ${v.p} mil. Qual é a liquidez seca?`,
  resposta: v => v.q / v.p, dica: 'O estoque ainda precisa ser vendido. O que sobra sem ele?',
  erros: [[v => (v.q + v.e) / v.p, 'Essa é a liquidez corrente. A seca desconsidera o estoque.'], [v => v.e / v.p, 'Você usou só o estoque. A seca usa tudo, menos ele.'], [v => Math.round(v.p / v.q * 100) / 100, 'A divisão está invertida. O que se tem vai em cima, o que se deve, embaixo.'], [v => Math.round(v.p / (v.q + v.e) * 100) / 100, 'A divisão está invertida, e o estoque deveria sair.']],
  resolucao: v => `Sem o estoque, restam ${v.q + v.e} − ${v.e} = ${v.q} mil. ${v.q} ÷ ${v.p} = <strong>${(v.q / v.p).toLocaleString('pt-BR')}</strong>. ${v.q < v.p ? 'Para pagar tudo o que vence no ano, a empresa depende de vender o estoque.' : 'Mesmo sem vender o estoque, ela tem com que pagar o que vence no ano.'}`,
  principio: 'Liquidez seca pergunta: e se o estoque não vender?' },
{ id: '4.2-02', tipo: 'escolha', comp: 'analise', secao: 'liquidez',
  enunciado: 'A liquidez corrente de uma loja de eletrônicos subiu de 1,2 para 1,9 em um ano. A liquidez seca caiu de 0,8 para 0,6. As vendas ficaram paradas. O diretor diz que a loja está mais segura. O que os números sugerem?',
  dica: 'O que entra em uma conta e não entra na outra?',
  ops: [
    { t: 'Ele tem razão, pois a liquidez corrente é a medida mais completa.', d: 'Ela inclui mais itens, mas também inclui os que podem não virar dinheiro.', c: 'A loja relaxaria no momento em que mercadorias estão envelhecendo.' },
    { t: 'O estoque cresceu sem que as vendas acompanhassem.', forte: 1, d: 'O estoque passou de 0,4 para 1,3 vez a dívida de curto prazo. É ele que explica a subida.', c: 'Eletrônicos perdem valor depressa. O que parece folga pode virar prejuízo. Vale descobrir quais itens encalharam.' },
    { t: 'A loja pagou dívidas, por isso a liquidez corrente subiu.', d: 'Se fosse só isso, a liquidez seca também teria subido.', c: 'A explicação tranquiliza e não combina com o segundo indicador.' },
    { t: 'Nada, pois os dois indicadores se contradizem.', d: 'Eles medem coisas diferentes. A distância entre os dois é a informação.', c: 'Descartar os dois seria perder o sinal mais claro do relatório.' }],
  comp_txt: 'Quando dois indicadores parecidos se afastam, a causa está no que os diferencia: aqui, o estoque.',
  principio: 'A diferença entre dois indicadores pode dizer mais do que cada um.' },
{ id: '4.2-03', tipo: 'calculo', comp: 'financeiro', secao: 'retorno', unidade_resp: '%', rotulo: 'Sua resposta, em % (só o número)',
  gera() { return { m: sorteia(3, 9), g: [1.5, 2, 2.5, 3][sorteia(0, 3)], a: [1.5, 2, 3][sorteia(0, 2)] }; },
  enunciado: v => `Uma empresa tem margem líquida de ${v.m}%. Sua receita é ${v.g.toLocaleString('pt-BR')} vez${v.g < 2 ? '' : 'es'} o ativo total, e o ativo é ${v.a.toLocaleString('pt-BR')} vez${v.a < 2 ? '' : 'es'} o patrimônio líquido. Qual é o retorno sobre o patrimônio?`,
  resposta: v => v.m * v.g * v.a, dica: 'São três forças que se multiplicam: quanto ganha, quantas vezes gira e quanto usa de dinheiro de outros.',
  erros: [[v => v.m * v.g, 'Esse é o retorno sobre o ativo. Falta a alavancagem.'], [v => v.m * v.a, 'Faltou o giro: quanto a empresa vende com o que tem.'], [v => v.m + v.g + v.a, 'As três forças se multiplicam. Não se somam.'], [v => v.m, 'Essa é só a margem sobre as vendas, não o retorno do dinheiro investido.']],
  resolucao: v => { const f = n => n.toLocaleString('pt-BR'); return `${v.m}% × ${f(v.g)} × ${f(v.a)} = <strong>${f(v.m * v.g * v.a)}%</strong>. Sem dívida, o retorno seria de ${f(v.m * v.g)}%. O restante vem do uso de dinheiro de terceiros.`; },
  principio: 'Margem, giro e dívida: sempre pergunte qual das três está fazendo o trabalho.' },
{ id: '4.2-04', tipo: 'escolha', comp: 'estrategia', secao: 'retorno',
  enunciado: 'Um atacado tem margem líquida de 2% e receita de 5 vezes o ativo. Uma loja de instrumentos musicais tem margem de 12% e receita de 0,6 vez o ativo. Um investidor diz que a loja é seis vezes melhor. Qual é a melhor resposta?',
  dica: 'Quanto cada uma ganha por ano para cada R$ 100 investidos em ativos?',
  ops: [
    { t: 'Ele tem razão, pois 12% de margem é seis vezes 2%.', d: 'É seis vezes mais por real vendido. Mas o atacado vende muito mais com o mesmo investimento.', c: 'O investidor pagaria caro por uma loja que rende menos.' },
    { t: 'O atacado rende mais: R$ 10 por ano para cada R$ 100 em ativos.', forte: 1, d: '2% × 5 = 10%. Na loja, 12% × 0,6 = 7,2%.', c: 'As duas estratégias podem funcionar. A loja pode melhorar girando mais, e o atacado, sem deixar a margem fina sumir.' },
    { t: 'As duas são iguais, pois margem e giro sempre se compensam.', d: 'Costumam andar em sentidos opostos, mas não se anulam. Aqui, a conta dá 10% e 7,2%.', c: 'A frase soa equilibrada e dispensa a conta que decide.' },
    { t: 'O atacado é pior, pois qualquer descuido nos custos acaba com seus 2%.', d: 'O alerta sobre o risco é bom. Mas a pergunta é se a loja rende seis vezes mais, e ela rende menos.', c: 'O risco deve entrar na decisão depois da conta, não no lugar dela.' }],
  comp_txt: 'Margem é o ganho por venda. Retorno é o ganho por real investido. O giro liga os dois.',
  principio: 'Ganhar pouco muitas vezes pode ser melhor do que ganhar muito poucas vezes.' },
{ id: '4.2-05', tipo: 'escolha', comp: 'financeiro', secao: 'divida',
  enunciado: 'Uma empresa rende 12% ao ano sobre seus ativos. Quer dobrar de tamanho, repetindo o mesmo negócio com o mesmo rendimento, e só consegue empréstimos a 15% ao ano. O dono argumenta que, com o dobro do tamanho, o lucro também dobra. O que acontece?',
  dica: 'Para cada R$ 100 emprestados, quanto entra e quanto sai por ano?',
  ops: [
    { t: 'O lucro dobra, pois o negócio rende o mesmo em escala maior.', d: 'O lucro operacional dobra. Mas os juros consomem mais do que a parte nova rende.', c: 'A empresa teria o dobro do trabalho e menos dinheiro no fim.' },
    { t: 'O lucro aumenta, mas menos do que o dobro, por causa dos juros.', d: 'Isso ocorreria se os juros fossem menores do que 12%. A 15%, a parte nova dá prejuízo.', c: 'O erro parece prudente e leva à mesma decisão ruim.' },
    { t: 'O lucro diminui, pois cada R$ 100 novos rendem 12 e custam 15.', forte: 1, d: 'A expansão perde R$ 3 para cada R$ 100. O lucro antigo passa a pagar pela parte nova.', c: 'Ela pode crescer com lucro guardado ou novos sócios, melhorar o rendimento antes ou esperar juros menores.' },
    { t: 'O lucro não muda, pois quem paga a expansão é o banco.', d: 'O banco empresta. Quem paga é a empresa, com juros.', c: 'A dívida seria tratada como um presente até a primeira parcela.' }],
  comp_txt: 'A dívida só ajuda quando o que ela compra rende mais do que ela custa.',
  principio: 'Crescer com dívida mais cara do que o negócio é encolher por dentro.' },
{ id: '4.2-06', tipo: 'ordem', comp: 'analise', secao: 'limites',
  enunciado: 'Você vai analisar as finanças de uma empresa. Coloque os passos na ordem mais sensata.',
  dica: 'A pergunta vem antes da conta. A causa vem antes da conclusão.',
  itens: [['Definir a pergunta: emprestar, investir ou melhorar?', 'Ela decide quais indicadores importam.'], ['Conferir se os dados são confiáveis e comparáveis.', 'Regras e datas diferentes estragam a comparação.'], ['Calcular poucos indicadores ligados à pergunta.', 'Três bem escolhidos valem mais do que vinte.'], ['Comparar com anos anteriores e empresas parecidas.', 'Sozinho, um número não é alto nem baixo.'], ['Investigar a causa das diferenças antes de concluir.', 'O indicador mostra onde olhar, não o que aconteceu.']],
  principio: 'Indicadores fazem boas perguntas. Quem responde é a investigação.' },
{ id: '4.2-07', tipo: 'calculo', comp: 'financeiro', secao: 'divida', unidade_resp: '%', rotulo: 'Sua resposta, em % (só o número)',
  gera() { const l = [200, 400, 500, 800][sorteia(0, 3)], q = [15, 20, 25, 30, 40, 60, 65, 70][sorteia(0, 7)]; return { l, q, j: l * (100 - q) / 100 }; },
  enunciado: v => `Uma empresa teve lucro operacional de R$ ${v.l} mil e pagou R$ ${v.j} mil de juros. Que porcentagem do lucro operacional ela pode perder e ainda conseguir pagar os juros?`,
  resposta: v => v.q, dica: 'Quanto sobra depois dos juros? Compare com o lucro operacional.',
  erros: [[v => 100 - v.q, 'Essa é a parte que os juros consomem. A pergunta é sobre a que sobra.'], [v => Math.round((v.l - v.j) / v.j * 10000) / 100, 'Você dividiu a folga pelos juros. A queda é medida sobre o lucro operacional.'], [v => Math.round(v.l / v.j * 100) / 100, 'Essa é a cobertura de juros, em vezes. A pergunta pede a queda possível.']],
  resolucao: v => `Sobram ${v.l} − ${v.j} = ${v.l - v.j} mil. ${v.l - v.j} ÷ ${v.l} = <strong>${v.q}%</strong>. A cobertura de juros é de ${(v.l / v.j).toLocaleString('pt-BR', { maximumFractionDigits: 2 })} vezes. ${v.q <= 30 ? 'É uma folga pequena: um ano ruim pode bastar.' : 'Há uma folga razoável, se as vendas não oscilarem demais.'}`,
  principio: 'Não pergunte só se a empresa paga os juros. Pergunte até quando pagaria.' },
{ id: '4.2-08', tipo: 'escolha', comp: 'analise', secao: 'limites',
  enunciado: 'O retorno sobre o patrimônio de uma empresa saltou de 15% para 40% em um ano. O presidente pede um bônus. O lucro passou de R$ 100 mil para R$ 80 mil. Qual é a explicação que combina com todos os números?',
  dica: 'Se o lucro caiu e a divisão aumentou, o que aconteceu com o número de baixo?',
  ops: [
    { t: 'A empresa ficou mais eficiente e fez mais com menos recursos.', d: 'Se fosse eficiência, o lucro não teria caído. O que diminuiu foi o dinheiro dos sócios.', c: 'O bônus premiaria um ano pior do que o anterior.' },
    { t: 'O cálculo está errado, pois o retorno cai quando o lucro cai.', d: 'Só se o patrimônio ficar igual. Ele também pode mudar.', c: 'A conta seria refeita, daria o mesmo resultado, e a causa ficaria escondida.' },
    { t: 'As vendas cresceram, e a margem menor foi compensada pelo giro.', d: 'O giro pode compensar a margem, mas o resultado apareceria no lucro, que caiu.', c: 'A explicação usa as palavras certas para uma história que não aconteceu.' },
    { t: 'O patrimônio dos sócios encolheu muito mais do que o lucro.', forte: 1, d: '100 ÷ 0,15 dá cerca de R$ 667 mil. 80 ÷ 0,40 dá R$ 200 mil. O patrimônio caiu 70%, e o lucro, 20%.', c: 'Falta saber por quê: grande distribuição aos sócios, perdas antigas ou troca de capital próprio por dívida. Cada causa pede uma conversa diferente.' }],
  comp_txt: 'Um retorno sobe por dois caminhos. A mais forte refez a conta de baixo.',
  principio: 'Quando uma divisão melhorar, confira se foi o de cima que subiu.' },
{ id: '4.2-09', tipo: 'escolha', comp: 'financeiro', secao: 'liquidez',
  enunciado: 'Um banco compara dois pedidos de empréstimo. O supermercado X tem liquidez corrente de 0,8. A fábrica Y, de 2,1. O analista quer recusar o X e aprovar a Y só por isso. O que falta considerar?',
  dica: 'Em quantos dias cada um transforma o que tem em dinheiro?',
  ops: [
    { t: 'Nada, pois abaixo de 1 a empresa deve mais do que tem.', d: 'Deve mais do que tem no curto prazo, na data do balanço. Mas o dinheiro entra todos os dias.', c: 'O banco perderia um bom cliente por aplicar a mesma régua a negócios diferentes.' },
    { t: 'O ritmo: quem vende à vista recebe antes de pagar os fornecedores.', forte: 1, d: 'O supermercado pode funcionar bem com 0,8. A fábrica pode ter 2,1 e estar cheia de estoque parado.', c: 'O analista deve ver o ciclo financeiro, o caixa das operações e a cobertura de juros antes de decidir sobre os dois.' },
    { t: 'O tamanho, pois empresas maiores conseguem negociar melhor com o banco.', d: 'Pode influenciar, mas não explica por que a liquidez dos dois não se compara.', c: 'O tamanho entraria no lugar da pergunta principal: de onde virá o pagamento?' },
    { t: 'O lucro, pois quem lucra sempre consegue pagar suas contas.', d: 'O lucro importa, mas a unidade 3.2 mostrou que ele não garante caixa.', c: 'O banco trocaria um indicador insuficiente por outro.' }],
  comp_txt: 'A liquidez diz quanto. O ciclo diz quando. Quem empresta precisa dos dois.',
  principio: 'Antes de julgar um indicador, entenda como a empresa vende e recebe.' },
{ id: '4.2-10', tipo: 'escrita', comp: 'comunicacao', secao: 'retorno',
  enunciado: 'Um amigo dono de um pequeno negócio quer acompanhar só três números por mês. Escolha quais seriam, explique que pergunta cada um responde e diga o que pode enganar em cada caso.',
  referencia: 'Exemplo para uma oficina mecânica. Primeiro, dias de caixa: quantos dias de contas o dinheiro disponível paga. Responde se há aperto à vista, mas engana logo depois de um recebimento grande. Segundo, margem de contribuição sobre as vendas. Responde se os serviços deixam o bastante para pagar os fixos, mas a média esconde serviços que dão prejuízo. Terceiro, parcela dos juros no lucro operacional. Responde se a dívida está pesada, mas um mês ruim isolado pode assustar à toa, então eu olharia a média de três meses. Deixei de fora o retorno sobre o patrimônio, porque ele muda pouco de um mês para outro e o patrimônio da oficina está mal registrado.',
  criterios: ['Partiu das perguntas do dono, não dos indicadores.', 'Escolheu três medidas que se completam.', 'Explicou cada uma em linguagem simples.', 'Mostrou o que pode enganar em cada caso.', 'Justificou o que ficou de fora.'],
  principio: 'Escolher o que não medir também é decidir.' },
{ id: '4.2-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'divida', unidade_resp: '%', rotulo: 'Sua resposta, em % (só o número)',
  gera() { const d = [200, 500, 600, 750][sorteia(0, 3)]; return { d, r: sorteia(14, 20), i: sorteia(8, 12) }; },
  enunciado: v => `Uma empresa tem ativo de R$ 1.000 mil, financiado por R$ ${v.d} mil em dívidas, a ${v.i}% ao ano, e pelo restante em dinheiro dos sócios. O lucro operacional equivale a ${v.r}% do ativo. Sem considerar impostos, qual é o retorno sobre o patrimônio?`,
  resposta: v => (1000 * v.r - v.d * v.i) / (1000 - v.d), dica: 'Calcule o lucro operacional em reais, tire os juros e divida pelo dinheiro dos sócios.',
  erros: [[v => v.r, 'Esse é o retorno sobre o ativo, antes dos juros.'], [v => (1000 * v.r - v.d * v.i) / 1000, 'Você tirou os juros, mas dividiu pelo ativo inteiro. Parte dele não é dos sócios.'], [v => Math.round(1000 * v.r / (1000 - v.d) * 100) / 100, 'Faltou descontar os juros da dívida.'], [v => v.r - v.i, 'Você subtraiu as taxas. Elas incidem sobre valores diferentes.']],
  resolucao: v => { const x = (1000 * v.r - v.d * v.i) / 100, f = n => n.toLocaleString('pt-BR', { maximumFractionDigits: 2 }); return `Lucro operacional: ${v.r}% de 1.000 = ${v.r * 10} mil. Juros: ${v.i}% de ${v.d} = ${f(v.d * v.i / 100)} mil. Lucro: ${f(x)} mil. Sobre ${1000 - v.d} mil dos sócios: <strong>${f(x / (1000 - v.d) * 100)}%</strong>. Como o ativo rende ${v.r}% e a dívida custa ${v.i}%, a diferença aumenta o retorno dos sócios.`; },
  principio: 'Os sócios ficam com o que o ativo rende menos o que a dívida cobra.' },
{ id: '4.2-O2', oraculo: 1, liga: ['1.3', '4.2'], tipo: 'escolha', comp: 'analise', secao: 'divida',
  enunciado: 'Um relatório estudou as 50 redes de academias que existem hoje. As mais endividadas cresceram três vezes mais rápido nos últimos cinco anos. O relatório recomenda tomar mais dívida para crescer. Qual é a principal falha?',
  dica: 'Quem deveria estar na lista e não está?',
  ops: [
    { t: 'Faltam as redes que se endividaram e fecharam no caminho.', forte: 1, d: 'A dívida amplia os dois lados. O estudo só vê quem ficou com o lado bom.', c: 'Uma lista das redes de cinco anos atrás, com as que fecharam, poderia mudar a conclusão ou até invertê-la.' },
    { t: 'Cinco anos é pouco tempo para avaliar o crescimento de uma rede.', d: 'Um prazo maior ajudaria, mas não resolveria. As que fecharam continuariam fora.', c: 'O estudo de dez anos repetiria a mesma falha, com mais confiança.' },
    { t: 'Crescimento não é lucro, e o relatório deveria medir o retorno.', d: 'É uma boa crítica. Mas o retorno das sobreviventes teria o mesmo problema.', c: 'Trocar a medida sem corrigir a amostra só muda o número enganoso.' },
    { t: 'A amostra é pequena, pois 50 redes não representam o setor todo.', d: 'O estudo reúne todas as redes que existem hoje. O problema é quem deixou de existir.', c: 'Buscar mais redes vivas não traria de volta as que quebraram.' }],
  comp_txt: 'O viés de sobrevivência, da unidade 1.3, encontra a alavancagem, da 4.2: o risco some da foto junto com quem não resistiu.',
  principio: 'Estudar dívida só entre sobreviventes é perguntar sobre o mar a quem não naufragou.' },
{ id: '4.2-O3', oraculo: 1, liga: ['3.1', '4.2'], tipo: 'escolha', comp: 'financeiro', secao: 'retorno',
  enunciado: 'O retorno sobre o ativo de uma gráfica subiu de 8% para 14%. Na DRE, as vendas caíram 5%, e o lucro operacional inclui R$ 90 mil de ganho com a venda de um terreno. O lucro do ano foi de R$ 140 mil, sobre um ativo de R$ 1 milhão. O que concluir?',
  dica: 'Quanto seria o retorno sem o que não vai se repetir?',
  ops: [
    { t: 'A gráfica melhorou muito, pois o retorno quase dobrou.', d: 'O retorno contábil quase dobrou. Mas a maior parte veio de um terreno que só se vende uma vez.', c: 'O plano do próximo ano partiria de um lucro que não voltará.' },
    { t: 'O relatório está errado, pois vender terreno não é operação.', d: 'Pela regra atual, vista na 3.1, esse ganho fica mesmo no resultado operacional.', c: 'Contestar o relatório certo desviaria a atenção da análise, que é sua.' },
    { t: 'O negócio piorou: sem o terreno, o retorno seria de cerca de 5%.', forte: 1, d: '140 − 90 = 50 mil sobre 1 milhão. É menos do que os 8% do ano anterior e combina com a queda nas vendas.', c: 'A venda pode ter sido boa, se o terreno estava sem uso. Mas o problema a resolver está na operação.' },
    { t: 'Não dá para concluir nada, pois os dois anos não são comparáveis.', d: 'Não são, como estão. Mas é possível torná-los comparáveis tirando o ganho único.', c: 'A dúvida viraria desculpa para não ver a queda.' }],
  comp_txt: 'A 3.1 mostrou que o subtotal operacional pode incluir ganhos únicos. A 4.2 mostra como eles inflam o retorno.',
  principio: 'Antes de comemorar o retorno, retire o que só acontece uma vez.' },
{ id: '4.2-O4', oraculo: 1, liga: ['4.1', '4.2'], tipo: 'escolha', comp: 'estrategia', secao: 'liquidez',
  enunciado: 'Em um ano, a liquidez corrente de uma empresa caiu de 1,8 para 1,1. No mesmo período, ela reduziu o estoque pela metade sem perder vendas, passou a receber em 20 dias, em vez de 45, e usou o dinheiro liberado para quitar uma dívida de longo prazo. O que concluir?',
  dica: 'O que ela tinha a mais antes, e isso ajudava em quê?',
  ops: [
    { t: 'A empresa piorou, pois tem menos folga para pagar as contas.', d: 'O indicador caiu, mas o que saiu foi estoque sobrando e prazo longo, não capacidade de pagar.', c: 'Voltar a encher o depósito melhoraria o número e pioraria a empresa.' },
    { t: 'A empresa está mais eficiente, mas deve acompanhar o caixa de perto.', forte: 1, d: 'A operação prende menos dinheiro e transforma vendas em caixa mais depressa. Uma liquidez menor passa a bastar.', c: 'Com menos gordura, um atraso aparece mais rápido. Uma reserva ou um limite no banco completam a mudança.' },
    { t: 'A troca foi neutra, pois só mudou dinheiro de um lugar para outro.', d: 'A dívida diminuiu, e os juros também. A operação faz o mesmo com menos.', c: 'A conclusão ignoraria a economia que se repetirá todos os anos.' },
    { t: 'Ela errou ao quitar a dívida longa, pois pagar a curta melhoraria o indicador.', d: 'Pagar a curta deixaria a liquidez mais bonita. A escolha certa depende do custo e do prazo de cada uma.', c: 'A decisão seria guiada pelo indicador, não pelo dinheiro economizado.' }],
  comp_txt: 'Com a 4.1, você vê por que o indicador da 4.2 caiu. Sem ela, a melhora pareceria um problema.',
  principio: 'Um indicador pode piorar porque a empresa melhorou.' }
]});
