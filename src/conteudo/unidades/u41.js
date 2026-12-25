CONTEUDO.unidades.push({
id: '4.1', titulo: 'Capital de giro', modulo: 4, revisado: '24/12/2026',
objetivos: ['Explicar por que uma empresa com lucro precisa de dinheiro preso para funcionar.', 'Calcular o ciclo financeiro e a necessidade de capital de giro.', 'Escolher entre mexer nos prazos e buscar financiamento.'],
abertura: {
  enunciado: 'Uma distribuidora vende R$ 100 mil por mês, com lucro. A operação mantém R$ 90 mil presos em estoque e vendas a prazo, já descontado o que ela deve aos fornecedores. Há R$ 40 mil em caixa. Um novo cliente dobraria as vendas, com os mesmos prazos. O que fazer?',
  ops: [
    { t: 'Aceitar logo e pagar o crescimento com o lucro das novas vendas.', r: 'O lucro existe, mas chega depois. Com o dobro das vendas, o dinheiro preso também dobra: passa de R$ 90 mil para R$ 180 mil. Há R$ 40 mil em caixa. Faltariam R$ 50 mil antes de o lucro aparecer.' },
    { t: 'Aceitar e tomar um empréstimo para cobrir o que faltar.', r: 'Resolve a falta, mas não é um aperto de um mês. Enquanto as vendas ficarem nesse nível, o dinheiro continua preso, e os juros continuam correndo. Antes de pagar por isso, vale ver quanto dá para reduzir.' },
    { t: 'Calcular quanto dinheiro ficará preso e negociar prazos antes.', r: 'É o caminho mais seguro. Com prazos um pouco melhores, a necessidade cairia de R$ 180 mil para R$ 100 mil, e o caixa atual daria conta. A demonstração mostra como.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Dobrar as vendas parece só uma boa notícia. O que mais dobra junto?</p><!--ABERTURA-->` },
{ id: 'giro', t: 'O dinheiro que fica preso', h: `
<p>Uma loja compra hoje, vende daqui a um mês e recebe do cliente no mês seguinte. Durante esse tempo, o dinheiro está lá, mas em forma de mercadoria e de promessas de pagamento. Os recursos que sustentam esse giro são o <strong>capital de giro</strong>.</p>
<p>Na unidade 3.2, você viu que crescer consome dinheiro. Agora vamos medir quanto.</p>
<h3>Duas contas parecidas</h3>
<div class="conta"><p><strong>Capital circulante líquido</strong> = ativo circulante − passivo circulante</p><p><strong>Necessidade de capital de giro</strong> = estoques + clientes a receber − contas da operação a pagar</p></div>
<p>A primeira usa tudo o que vence em até um ano, inclusive caixa e empréstimos. A segunda olha só o que nasce da operação: comprar, produzir, vender, receber. Por isso, ela responde à pergunta mais útil: <strong>quanto dinheiro este negócio prende só para funcionar?</strong></p>
<table><thead><tr><th>Item</th><th>Entra na necessidade?</th><th>Por quê</th></tr></thead><tbody>
<tr><td>Estoque</td><td>Sim, soma</td><td>Dinheiro que virou mercadoria</td></tr>
<tr><td>Clientes a receber</td><td>Sim, soma</td><td>Venda feita, dinheiro ainda fora</td></tr>
<tr><td>Fornecedores a pagar</td><td>Sim, subtrai</td><td>Eles financiam parte da operação</td></tr>
<tr><td>Dinheiro em caixa</td><td>Não</td><td>Não está preso, está disponível</td></tr>
<tr><td>Empréstimo no banco</td><td>Não</td><td>É uma forma de pagar a necessidade, não parte dela</td></tr></tbody></table>
<p>Se a conta der <strong>negativa</strong>, os fornecedores pagam mais do que a operação inteira prende. Acontece com quem vende à vista, gira o estoque depressa e paga depois.</p>
<p class="pense"><strong>Pense:</strong> em uma padaria e em uma fábrica de móveis sob encomenda, onde o dinheiro fica preso por mais tempo?</p>` },
{ id: 'ciclo', t: 'O caminho do dinheiro', h: `
<p>A necessidade de giro depende de três prazos médios:</p>
<ul>
<li><strong>Prazo de estocagem:</strong> quantos dias a mercadoria espera até ser vendida.</li>
<li><strong>Prazo de recebimento:</strong> quantos dias o cliente leva para pagar.</li>
<li><strong>Prazo de pagamento:</strong> quantos dias a empresa leva para pagar o fornecedor.</li></ul>
<div class="conta"><p><strong>Ciclo operacional</strong> = estocagem + recebimento</p><p><strong>Ciclo financeiro</strong> = ciclo operacional − pagamento</p><p>Distribuidora: 45 + 30 − 50 = <strong>25 dias</strong></p></div>
<figure><svg viewBox="0 0 520 210" class="graf" role="img" aria-label="Linha do tempo de 75 dias. A mercadoria fica 45 dias em estoque e o cliente paga 30 dias depois. O fornecedor é pago no dia 50. Do dia 50 ao 75, são 25 dias em que a empresa banca a operação.">
<path class="eixo" d="M40 110H480"/><path class="l1" style="stroke-width:12" d="M40 70H304"/><path class="l1" style="stroke-width:12;opacity:.55" d="M304 70H480"/><path class="eixo" style="stroke-width:12" d="M40 150H333"/><path class="l2" style="stroke-width:12" d="M333 150H480"/>
<path class="guia" d="M304 52V120M333 100V172M480 52V172"/><circle class="pt" cx="40" cy="110" r="6"/><circle class="pt" cx="304" cy="110" r="6"/><circle class="pt" cx="333" cy="110" r="6"/><circle class="pt" cx="480" cy="110" r="6"/>
<text x="172" y="54" text-anchor="middle">Em estoque: 45 dias</text><text x="392" y="54" text-anchor="middle">A receber: 30 dias</text><text x="186" y="178" text-anchor="middle">O fornecedor banca: 50 dias</text><text class="t2" x="406" y="178" text-anchor="middle">A empresa banca: 25</text><text x="40" y="202" text-anchor="middle">Compra</text><text x="298" y="202" text-anchor="middle">Paga o fornecedor</text><text x="478" y="202" text-anchor="end">Recebe</text></svg><figcaption>O ciclo financeiro vai do dia em que o dinheiro sai ao dia em que ele volta.</figcaption></figure>
<h3>De dias para reais</h3>
<p>Cada dia custa um valor. Para o estoque e os fornecedores, use o custo diário das mercadorias. Para os clientes, a venda diária.</p>
<p>Se a distribuidora vende R$ 100 mil por mês e as mercadorias custam R$ 60 mil, cada dia de prazo dado ao cliente prende R$ 3.333. Cada dia de estoque prende R$ 2.000. Dias iguais não prendem valores iguais.</p>` },
{ id: 'alavancas', t: 'Três alavancas e um empréstimo', h: `
<p>Há três formas de prender menos dinheiro. Todas têm um preço:</p>
<table><thead><tr><th>Alavanca</th><th>Como</th><th>O que pode custar</th></tr></thead><tbody>
<tr><td>Girar o estoque mais depressa</td><td>Comprar menos de cada vez, liquidar o que está parado</td><td>Falta de produto, perda do desconto por volume</td></tr>
<tr><td>Receber antes</td><td>Pedir entrada, reduzir o prazo, dar desconto à vista</td><td>Perder clientes, vender com margem menor</td></tr>
<tr><td>Pagar depois</td><td>Negociar prazo com o fornecedor</td><td>Preço maior, menos prioridade, desgaste na relação</td></tr></tbody></table>
<h3>E o que sobrar?</h3>
<p>O que não der para reduzir precisa ser financiado, com dinheiro dos sócios, lucro guardado ou empréstimo. Aqui vale uma regra simples: <strong>combine o prazo da dívida com a duração da necessidade</strong>.</p>
<ul>
<li><strong>Necessidade passageira</strong>, como o estoque de fim de ano: uma dívida curta, paga quando as vendas entram.</li>
<li><strong>Necessidade permanente</strong>, que existe enquanto a empresa vender naquele nível: dinheiro de longo prazo.</li></ul>
<p>Pagar uma necessidade permanente com empréstimos de 60 dias obriga a renovar a dívida várias vezes por ano. Funciona até o dia em que o banco diz não.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>A distribuidora vende R$ 100 mil por mês, e as mercadorias custam R$ 60 mil. Veja o que muda se as vendas dobrarem, com os prazos atuais e com prazos negociados. Valores em milhares de reais, com mês de 30 dias.</p>
<table><thead><tr><th></th><th>Hoje</th><th>Dobro, mesmos prazos</th><th>Dobro, prazos negociados</th></tr></thead><tbody>
<tr><td>Estoque</td><td>90 (45 dias)</td><td>180 (45 dias)</td><td>160 (40 dias)</td></tr>
<tr><td>Clientes a receber</td><td>100 (30 dias)</td><td>200 (30 dias)</td><td>160 (24 dias)</td></tr>
<tr><td>Fornecedores a pagar</td><td>−100 (50 dias)</td><td>−200 (50 dias)</td><td>−220 (55 dias)</td></tr>
<tr><th>Necessidade de giro</th><th>90</th><th>180</th><th>100</th></tr></tbody></table>
<h3>O raciocínio</h3>
<ol>
<li><strong>Por que a necessidade dobra?</strong> Os prazos são os mesmos, mas cada dia agora vale o dobro.</li>
<li><strong>Quanto falta?</strong> São R$ 90 mil a mais, e o caixa tem R$ 40 mil. Faltam R$ 50 mil.</li>
<li><strong>O que a negociação muda?</strong> Cinco dias a menos de estoque, seis a menos para receber e cinco a mais para pagar. A necessidade sobe só R$ 10 mil.</li>
<li><strong>Qual alavanca pesou mais?</strong> A do recebimento: R$ 40 mil. Cada uma das outras valeu R$ 20 mil.</li>
<li><strong>E se o cliente não aceitar?</strong> Ainda há saídas: começar com metade do volume, dividir o ganho com o fornecedor ou tomar um empréstimo, se o custo couber na margem.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Prazos médios escondem extremos.</strong> Um prazo médio de 30 dias pode reunir clientes que pagam em 10 e um grande que paga em 90.</li>
<li><strong>Necessidade negativa não é dinheiro livre.</strong> Ela depende de vendas constantes. Se as vendas caem, as contas antigas vencem e falta dinheiro novo.</li>
<li><strong>Menos nem sempre é melhor.</strong> Um estoque muito enxuto deixa clientes sem produto.</li>
<li><strong>Quem paga o seu prazo?</strong> Alongar pagamentos melhora o seu ciclo e piora o do fornecedor. Um pequeno pode não aguentar.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Aceitar um grande pedido sem calcular o giro adicional.</li>
<li>Usar o dinheiro do giro para comprar uma máquina.</li>
<li>Renovar empréstimos curtos para uma necessidade permanente.</li>
<li>Comemorar a venda e só depois perguntar o prazo.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: o que a necessidade de capital de giro mede? Como se calcula o ciclo financeiro? Por que uma empresa que cresce pode precisar de mais dinheiro?</p>
<details><summary>Conferir</summary><ul>
<li>Quanto dinheiro a operação mantém preso só para funcionar.</li>
<li>Prazo de estocagem mais prazo de recebimento menos prazo de pagamento.</li>
<li>Porque estoque e vendas a prazo crescem junto com as vendas, antes de o lucro entrar.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Fluxo de caixa (3.2):</strong> os mesmos itens, vistos como entradas e saídas.</li>
<li><strong>Liquidez (4.2):</strong> como avaliar se a empresa consegue pagar as contas próximas.</li>
<li><strong>Investimentos (4.4):</strong> um projeto novo também prende capital de giro.</li>
<li><strong>Estoques e logística (8.3):</strong> quanto manter guardado.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>DAHLQUIST, Julie; KNIGHT, Rainford. <em>Principles of Finance</em>. Houston: OpenStax, 2022. O capítulo 19 trata do capital de giro. Gratuito, em inglês.</li>
<li>MATOS FILHO, Antonio Costa. <em>Análise Dinâmica: Modelo Fleuriet</em>. Belo Horizonte: UFMG, 2019. Trabalho acadêmico que aplica a necessidade de capital de giro a empresas brasileiras. Gratuito, em português.</li></ul>` }
],
exercicios: [
{ id: '4.1-01', tipo: 'calculo', comp: 'financeiro', secao: 'ciclo', unidade_resp: 'dias', rotulo: 'Sua resposta, em dias',
  gera() { return { e: sorteia(30, 60), r: sorteia(25, 45), p: sorteia(12, 24) }; },
  enunciado: v => `Em uma loja de móveis, a mercadoria fica ${v.e} dias em estoque. Os clientes pagam ${v.r} dias depois da compra. A loja paga os fornecedores ${v.p} dias depois de receber a mercadoria. De quantos dias é o ciclo financeiro?`,
  resposta: v => v.e + v.r - v.p, dica: 'Em que dia o dinheiro sai? Em que dia ele volta?',
  erros: [[v => v.e + v.r, 'Esse é o ciclo operacional. Durante parte dele, quem banca é o fornecedor.'], [v => v.e + v.r + v.p, 'O prazo do fornecedor adia a saída do dinheiro. Ele encurta o ciclo, não aumenta.'], [v => v.e - v.p, 'Faltou o tempo em que o cliente ainda não pagou.'], [v => v.r - v.p, 'Faltou o tempo em que a mercadoria espera na loja.']],
  resolucao: v => `O dinheiro volta no dia ${v.e} + ${v.r} = ${v.e + v.r}. Ele saiu no dia ${v.p}. ${v.e + v.r} − ${v.p} = <strong>${v.e + v.r - v.p} dias</strong>. Durante esse tempo, a loja precisa bancar a operação com outro dinheiro.`,
  principio: 'Conte do dia em que o dinheiro sai até o dia em que ele volta.' },
{ id: '4.1-02', tipo: 'escolha', comp: 'financeiro', secao: 'giro',
  enunciado: 'Uma empresa tem R$ 50 mil em caixa, R$ 80 mil em estoque e R$ 40 mil a receber. Deve R$ 60 mil a fornecedores e R$ 70 mil ao banco, tudo com vencimento em até um ano. O que esses números mostram?',
  dica: 'Separe o que nasce da operação do que é caixa e banco. Quanto cada grupo soma?',
  ops: [
    { t: 'A operação prende R$ 60 mil, e o banco cobre parte disso com dívida curta.', forte: 1, d: 'Estoque e clientes somam 120. Menos 60 de fornecedores, sobram 60. O banco, descontado o caixa, cobre 20 deles.', c: 'Se o banco não renovar, faltará dinheiro para manter a operação do mesmo tamanho. É melhor alongar essa dívida enquanto não há urgência.' },
    { t: 'A operação prende R$ 170 mil, que é a soma do caixa, do estoque e dos valores a receber.', d: 'Esse é o ativo circulante. O caixa não está preso, e os fornecedores já bancam uma parte.', c: 'A empresa buscaria quase três vezes mais dinheiro do que a operação exige.' },
    { t: 'A situação é folgada, pois sobram R$ 40 mil depois de pagar tudo.', d: 'Os 40 são o capital circulante líquido. Só existem em dinheiro se o estoque for vendido e os clientes pagarem.', c: 'Contar com essa folga ignora que a operação precisa de 60 para continuar rodando.' },
    { t: 'Falta dinheiro, pois o caixa é menor do que a dívida com o banco.', d: 'A diferença existe, mas a dívida não vence toda hoje, e há valores a receber.', c: 'O alarme levaria a cortes sem mostrar de onde vem a pressão.' }],
  comp_txt: 'As outras somam tudo ou olham só um pedaço. A mais forte separa operação e financiamento.',
  principio: 'Primeiro, quanto a operação prende. Depois, quem está pagando por isso.' },
{ id: '4.1-03', tipo: 'escolha', comp: 'financeiro', secao: 'ciclo',
  enunciado: 'Uma distribuidora vende R$ 300 mil por mês, e as mercadorias custam R$ 180 mil. Ela quer liberar o máximo de dinheiro com uma só mudança. Qual destas libera mais?',
  dica: 'Quanto vale um dia de venda? E um dia de custo?',
  ops: [
    { t: 'Reduzir o estoque em 7 dias.', d: 'Um dia de custo vale R$ 6 mil. São R$ 42 mil liberados.', c: 'É um bom resultado e não depende de ninguém de fora. Mas não é o maior.' },
    { t: 'Receber dos clientes 5 dias antes.', forte: 1, d: 'Um dia de venda vale R$ 10 mil. São R$ 50 mil liberados, com o menor número de dias.', c: 'Libera mais, desde que os clientes aceitem. Vale começar por quem compra muito e tem folga para pagar.' },
    { t: 'Pagar os fornecedores 8 dias depois.', d: 'Um dia de custo vale R$ 6 mil. São R$ 48 mil liberados.', c: 'Quase empata com a melhor, mas transfere o aperto para o fornecedor.' },
    { t: 'Vender 10% a mais, com os mesmos prazos.', d: 'Mais vendas com os mesmos prazos prendem mais dinheiro, não menos.', c: 'O lucro cresceria, e o caixa ficaria mais apertado no início.' }],
  comp_txt: 'O maior número de dias não foi o maior valor. Dias de venda valem mais do que dias de custo.',
  principio: 'Antes de comparar prazos, transforme cada dia em reais.' },
{ id: '4.1-04', tipo: 'calculo', comp: 'financeiro', secao: 'ciclo',
  gera() { const c = sorteia(2, 6), v = c + sorteia(1, 4); return { c: c * 1000, v: v * 1000, e: sorteia(25, 50), r: sorteia(20, 40), p: sorteia(8, 18) }; },
  enunciado: v => `Uma empresa vende ${reais(v.v)} por dia, e as mercadorias vendidas custam ${reais(v.c)} por dia. O estoque dura ${v.e} dias, os clientes pagam em ${v.r} dias, e os fornecedores são pagos em ${v.p} dias. Qual é a necessidade de capital de giro?`,
  resposta: v => v.c * v.e + v.v * v.r - v.c * v.p, dica: 'Estoque e fornecedores são medidos pelo custo. Clientes, pela venda.',
  erros: [[v => v.v * (v.e + v.r - v.p), 'Você usou a venda diária em tudo. Estoque e fornecedores são registrados pelo custo.'], [v => v.c * (v.e + v.r - v.p), 'Você usou o custo diário em tudo. O cliente deve o preço de venda.'], [v => v.c * v.e + v.v * v.r, 'Faltou descontar a parte bancada pelos fornecedores.'], [v => v.c * v.e + v.v * v.r + v.c * v.p, 'O que se deve ao fornecedor reduz a necessidade. É preciso subtrair.']],
  resolucao: v => `Estoque: ${v.e} × ${reais(v.c)} = ${reais(v.c * v.e)}. Clientes: ${v.r} × ${reais(v.v)} = ${reais(v.v * v.r)}. Fornecedores: ${v.p} × ${reais(v.c)} = ${reais(v.c * v.p)}. ${reais(v.c * v.e)} + ${reais(v.v * v.r)} − ${reais(v.c * v.p)} = <strong>${reais(v.c * v.e + v.v * v.r - v.c * v.p)}</strong>.`,
  principio: 'Prazo vira dinheiro quando você multiplica pelo valor de um dia.' },
{ id: '4.1-05', tipo: 'escolha', comp: 'financeiro', secao: 'alavancas',
  enunciado: 'Um fornecedor oferece duas condições: pagar em 30 dias pelo preço cheio ou pagar hoje com 3% de desconto. A loja não tem dinheiro sobrando, mas o banco lhe empresta a 2% ao mês. O que ela deve considerar?',
  dica: 'Se a loja recusar o desconto, quanto está pagando para ficar 30 dias com o dinheiro?',
  ops: [
    { t: 'Usar os 30 dias, pois prazo de fornecedor não tem custo.', d: 'O preço à vista mostra que tem. Quem paga depois desembolsa R$ 100 por algo que custa R$ 97 hoje.', c: 'A loja pagaria cerca de 3,1% por um mês de prazo, achando que era grátis.' },
    { t: 'Usar os 30 dias, pois nunca vale a pena se endividar para comprar.', d: 'Pagar depois também é uma dívida, só que com o fornecedor.', c: 'A regra evita o banco e aceita um empréstimo mais caro sem perceber.' },
    { t: 'Pagar hoje, pois 3% de desconto é sempre uma boa oferta.', d: 'Aqui, sim. Mas a resposta depende do custo do dinheiro. Com um banco a 5% ao mês, seria o contrário.', c: 'Sem comparar, a loja acertaria agora e erraria quando os juros subissem.' },
    { t: 'Pagar hoje com o empréstimo, que custa menos do que o prazo.', forte: 1, d: 'O prazo custa 3 ÷ 97, cerca de 3,1% no mês. O banco cobra 2%.', c: 'Para cada R$ 100 em compras, a loja economiza perto de R$ 1. Vale manter o limite do banco para emergências antes de usar tudo nisso.' }],
  comp_txt: 'A mais forte compara duas dívidas pelo custo. As outras não veem que o prazo já é uma.',
  principio: 'Recusar um desconto à vista é tomar dinheiro emprestado do fornecedor.' },
{ id: '4.1-06', tipo: 'ordem', comp: 'operacoes', secao: 'alavancas',
  enunciado: 'Uma empresa vive sem dinheiro no fim do mês, apesar do lucro. Coloque os passos na ordem mais sensata.',
  dica: 'Medir, projetar, reduzir e só então financiar o que restar.',
  itens: [['Medir os três prazos: estoque, recebimento e pagamento.', 'Sem isso, qualquer solução é palpite.'], ['Calcular quanto dinheiro a operação prende.', 'Transforma dias em reais e mostra o tamanho do problema.'], ['Descobrir qual prazo pesa mais e por quê.', 'Um cliente grande ou um item encalhado pode explicar quase tudo.'], ['Negociar prazos e reduzir o estoque parado.', 'Diminui a necessidade antes de pagar por ela.'], ['Financiar o que sobrar com um prazo compatível.', 'A dívida fica do tamanho certo e com a duração certa.']],
  principio: 'Reduza a necessidade antes de financiá-la.' },
{ id: '4.1-07', tipo: 'escolha', comp: 'analise', secao: 'limites',
  enunciado: 'Um restaurante recebe à vista e paga os fornecedores em 30 dias. Durante anos, o caixa sempre teve folga, e o dono usou o dinheiro para reformar a casa. Neste mês, as vendas caíram 40% e faltou dinheiro para as contas. O que aconteceu?',
  dica: 'As contas que vencem hoje foram feitas quando as vendas estavam em que nível?',
  ops: [
    { t: 'Os fornecedores passaram a cobrar antes do prazo combinado.', d: 'O enunciado não diz isso, e não é preciso para explicar o aperto.', c: 'O dono discutiria com quem está cumprindo o acordo.' },
    { t: 'O restaurante já dava prejuízo havia tempo, e a folga no caixa escondia isso dele.', d: 'É possível e vale verificar. Mas a queda de vendas basta para explicar o aperto deste mês.', c: 'Rever preços e custos pode ser útil, mas não mostra que o dinheiro era dos fornecedores.' },
    { t: 'As contas do mês bom venceram no mês ruim, com menos dinheiro entrando.', forte: 1, d: 'A folga vinha do prazo dos fornecedores. Enquanto as vendas se mantinham, compras novas adiavam as antigas. Quando caíram, a conta chegou.', c: 'Aquele dinheiro nunca foi lucro. Parte dele deveria ter ficado guardada para um mês como este.' },
    { t: 'A reforma foi o único problema, pois sem ela sobraria dinheiro.', d: 'A reforma piorou, mas a causa é o vencimento de contas maiores com vendas menores.', c: 'O dono evitaria a próxima reforma e gastaria a folga em outra coisa.' }],
  comp_txt: 'Quem recebe antes de pagar tem um empréstimo dos fornecedores. Ele precisa ser devolvido quando as vendas diminuem.',
  principio: 'Folga de caixa que vem de prazo é dinheiro emprestado, não ganho.' },
{ id: '4.1-08', tipo: 'escolha', comp: 'estrategia', secao: 'alavancas',
  enunciado: 'Uma fábrica de sorvetes precisa de dinheiro para duas coisas: uma câmara fria que durará dez anos e o estoque extra do verão. O banco oferece uma linha de 4 meses e outra de 5 anos, um pouco mais cara. Como usá-las?',
  dica: 'Quando cada uma dessas compras devolve o dinheiro?',
  ops: [
    { t: 'A de 4 meses para o estoque e a de 5 anos para a câmara.', forte: 1, d: 'O estoque vira dinheiro no fim do verão. A câmara se paga aos poucos, ao longo de anos.', c: 'Cada dívida é paga com o dinheiro que ela ajudou a gerar.' },
    { t: 'A de 4 meses para as duas, pois é a mais barata.', d: 'O estoque se paga no prazo. A câmara, não: em quatro meses, ela mal começou a render.', c: 'A fábrica teria de renovar a dívida muitas vezes e ficaria nas mãos do banco a cada vencimento.' },
    { t: 'A de 5 anos para as duas, pois é a mais segura.', d: 'É seguro, mas a fábrica pagaria juros durante anos por um estoque vendido no primeiro verão.', c: 'Sobraria dinheiro parado no inverno, custando mais do que rende.' },
    { t: 'A de 5 anos para o estoque e a de 4 meses para a câmara.', d: 'Está invertido: a dívida curta ficou com o que demora a dar retorno.', c: 'No quarto mês, a parcela da câmara venceria sem que ela tivesse gerado o bastante.' }],
  comp_txt: 'Não há linha melhor em geral. Há a que vence quando o dinheiro volta.',
  principio: 'A dívida deve durar tanto quanto aquilo que ela paga.' },
{ id: '4.1-09', tipo: 'escolha', comp: 'financeiro', secao: 'alavancas',
  enunciado: 'Uma confecção vende R$ 100 mil por mês, com 30 dias de prazo e margem de contribuição de 20%. Se o prazo passar a 60 dias, as vendas subiriam 10%. O dinheiro lhe custa 3% ao mês. Olhando só para esses dados, vale a pena?',
  dica: 'Quanto a margem aumenta por mês? E quanto passa a ficar com os clientes?',
  ops: [
    { t: 'Sim, pois as vendas e a margem aumentam ao mesmo tempo.', d: 'A margem sobe R$ 2 mil. Falta ver o que o prazo custa.', c: 'A empresa venderia mais e terminaria o mês com menos.' },
    { t: 'Sim, pois 10% a mais de vendas superam os 3% de juros.', d: 'As porcentagens são sobre bases diferentes: 10% das vendas e 3% de todo o valor a receber.', c: 'A comparação parece clara e leva à decisão errada.' },
    { t: 'Não, pois os clientes deixariam de pagar com mais frequência.', d: 'Pode acontecer, mas o enunciado não informa. A conta já responde sem isso.', c: 'A conclusão está certa por um motivo que ninguém mediu.' },
    { t: 'Não, pois o dinheiro parado custa mais do que a margem extra.', forte: 1, d: 'O valor a receber vai de R$ 100 mil para R$ 220 mil. A 3%, os R$ 120 mil a mais custam cerca de R$ 3.600 por mês, contra R$ 2 mil de margem.', c: 'A confecção pode oferecer o prazo só para clientes novos ou cobrar por ele. Assim, não paga para dar prazo a quem já comprava.' }],
  comp_txt: 'O prazo maior vale também para quem já comprava. É isso que torna a oferta cara.',
  principio: 'Prazo novo para todos custa sobre todas as vendas, não só sobre as novas.' },
{ id: '4.1-10', tipo: 'escrita', comp: 'comunicacao', secao: 'ciclo',
  enunciado: 'Escolha um negócio que você conhece. Descreva o caminho do dinheiro, da compra ao recebimento, estime os três prazos e diga onde ele fica preso por mais tempo. Proponha uma mudança e aponte o que ela pode custar.',
  referencia: 'Exemplo: uma loja de roupas de bairro. Ela compra a coleção e paga em 60 dias. As peças ficam, em média, uns 90 dias na loja. Metade dos clientes paga à vista e metade em três vezes, o que dá perto de 30 dias em média. O ciclo é de 90 + 30 − 60 = 60 dias. O dinheiro fica preso principalmente no estoque. Eu proporia comprar metade da coleção no início e o restante depois de ver o que vende. O custo é perder parte do desconto por volume e correr o risco de não encontrar mais uma peça que fez sucesso. O prazo de 90 dias é um palpite meu: eu pediria à dona a data de compra de dez peças que ainda estão na arara.',
  criterios: ['Descreveu o caminho do dinheiro em ordem.', 'Estimou os três prazos e calculou o ciclo.', 'Apontou onde o dinheiro fica preso por mais tempo.', 'Propôs uma mudança e reconheceu seu custo.', 'Disse qual estimativa precisa ser verificada.'],
  principio: 'Siga o dinheiro como se fosse uma pessoa: onde ele para, e por quanto tempo?' },
{ id: '4.1-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'giro',
  gera() { const k = [10, 15, 20, 25][sorteia(0, 3)], v = sorteia(6, 12) * 100000, a = sorteia(3, 6) * 100000; return { k, v, a, l: k * a / 100 - sorteia(1, 4) * 5000 }; },
  enunciado: v => `Em uma empresa, a operação mantém preso o equivalente a ${v.k}% das vendas do ano. As vendas devem passar de ${reais(v.v)} para ${reais(v.v + v.a)}. Ela espera guardar ${reais(v.l)} de lucro no ano, já em dinheiro, antes do giro adicional. Quanto faltará para bancar o crescimento?`,
  resposta: v => v.k * v.a / 100 - v.l, dica: 'Quanto a necessidade de giro vai aumentar? O que já existe não precisa ser pago de novo.',
  erros: [[v => v.k * v.a / 100, 'Esse é o giro adicional. Falta descontar o lucro que ficará na empresa.'], [v => v.k * (v.v + v.a) / 100 - v.l, 'Você usou a necessidade total. Parte dela já está bancada hoje.'], [v => v.k * (v.v + v.a) / 100, 'Essa é a necessidade total depois do crescimento.'], [v => v.a - v.l, 'O aumento das vendas não fica todo preso. Só uma porcentagem dele.']],
  resolucao: v => `As vendas crescem ${reais(v.a)}. O giro adicional é de ${v.k}% disso: ${reais(v.k * v.a / 100)}. Com ${reais(v.l)} de lucro guardado, faltam <strong>${reais(v.k * v.a / 100 - v.l)}</strong>. Se as vendas crescessem ${reais(v.l * 100 / v.k)} em vez de ${reais(v.a)}, o lucro bastaria.`,
  principio: 'Toda empresa tem uma velocidade de crescimento que consegue pagar sozinha.' },
{ id: '4.1-O2', oraculo: 1, liga: ['1.4', '4.1'], tipo: 'escolha', comp: 'pessoas', secao: 'limites',
  enunciado: 'Uma grande rede passa a pagar seus pequenos fornecedores em 120 dias, em vez de 30. O contrato permite. O diretor financeiro comemora: o ciclo financeiro ficou 90 dias menor. Qual análise é a mais completa?',
  dica: 'O dinheiro que a rede deixou de prender foi parar onde? Quem consegue suportar isso melhor?',
  ops: [
    { t: 'Foi um ganho limpo, pois o contrato permite e o caixa melhorou.', d: 'O caixa melhorou de fato. Mas estar no contrato responde só à pergunta legal.', c: 'A rede seria surpreendida por preços maiores, faltas e fornecedores que fecham.' },
    { t: 'Foi errado, pois nenhuma empresa deve pagar depois de 30 dias.', d: 'Prazos maiores podem ser justos, se combinados e se o outro lado tiver condições.', c: 'A regra geral ignoraria fornecedores grandes que aceitariam 60 dias sem problema.' },
    { t: 'A necessidade só mudou de lugar, para quem tem menos fôlego.', forte: 1, d: 'Os pequenos agora bancam 90 dias a mais, talvez com dinheiro mais caro. Alguns podem repassar o custo, e outros podem quebrar.', c: 'A rede pode separar por porte, ajudar os pequenos a receber antes com seu custo de crédito menor e avisar das mudanças com antecedência.' },
    { t: 'Foi neutro, pois o que a rede ganha os fornecedores perdem.', d: 'O valor é o mesmo, mas o custo não. Quem tem menos opções para se financiar paga mais para esperar.', c: 'A conta parece zerar e esconde quem não aguenta esperar.' }],
  comp_txt: 'O giro, da unidade 4.1, mostra para onde o dinheiro foi. A 1.4 pergunta quem carrega o peso e se poderia recusar.',
  principio: 'Encurtar o seu ciclo pode ser alongar o de alguém.' },
{ id: '4.1-O3', oraculo: 1, liga: ['3.3', '4.1'], tipo: 'escolha', comp: 'estrategia', secao: 'ciclo',
  enunciado: 'Uma importadora tem R$ 60 mil e não consegue mais crédito. O produto A deixa 30% sobre o valor investido, e o dinheiro volta em seis meses. O B deixa 10%, e o dinheiro volta em um mês. Há demanda para os dois. Em qual investir?',
  dica: 'O que limita esta empresa? Quantas vezes por ano cada real pode trabalhar?',
  ops: [
    { t: 'No A, pois o ganho em cada venda é três vezes maior.', d: 'Por venda, sim. Mas em um ano o dinheiro só gira duas vezes.', c: 'Com R$ 60 mil, o A renderia R$ 36 mil no ano.' },
    { t: 'No B, pois o mesmo dinheiro trabalha doze vezes por ano.', forte: 1, d: 'Doze giros de 10% rendem R$ 72 mil sobre R$ 60 mil. Dois giros de 30% rendem R$ 36 mil. Isso sem reinvestir os ganhos.', c: 'Enquanto o dinheiro for o limite, o B é melhor. Se surgir crédito, a escolha muda, e o A pode entrar também.' },
    { t: 'Metade em cada um, para não depender de um só produto.', d: 'Dividir reduz o risco e pode ser sensato. Mas renderia R$ 54 mil, e a pergunta é onde o dinheiro rende mais.', c: 'É uma escolha defensável, desde que a empresa saiba que paga R$ 18 mil por ela.' },
    { t: 'No A, pois vender doze vezes por ano dá muito mais trabalho.', d: 'O trabalho tem um custo, mas o enunciado não o informa. Ele teria de ser grande para inverter o resultado.', c: 'A comodidade custaria até R$ 36 mil por ano.' }],
  comp_txt: 'A 3.3 ensinou a buscar o maior ganho por unidade do que falta. Aqui, o que falta é dinheiro, e a 4.1 mostra que ele se mede com o tempo.',
  principio: 'Quando falta dinheiro, compare quanto cada real rende por mês, não por venda.' },
{ id: '4.1-O4', oraculo: 1, liga: ['2.2', '4.1'], tipo: 'escolha', comp: 'financeiro', secao: 'giro',
  enunciado: 'Uma loja vende a mesma quantidade há dois anos, com os mesmos prazos. No período, todos os preços, de compra e de venda, subiram 20%. Os sócios retiraram todo o lucro. Agora falta dinheiro para repor o estoque. Por quê?',
  dica: 'Quanto custa hoje encher a mesma prateleira de dois anos atrás?',
  ops: [
    { t: 'A loja passou a ter prejuízo, já que os custos subiram 20%.', d: 'Os preços de venda subiram na mesma proporção. O lucro também cresceu 20% em reais.', c: 'Um aumento de preços sem necessidade poderia afastar clientes.' },
    { t: 'A quantidade em estoque aumentou aos poucos, sem que os sócios notassem.', d: 'O enunciado diz que as vendas e os prazos são os mesmos. O número de peças não mudou.', c: 'A contagem do estoque confirmaria que não há nada sobrando.' },
    { t: 'Os clientes estão atrasando, e o dinheiro ficou com eles.', d: 'Os prazos não mudaram. O valor a receber subiu, mas pelo mesmo motivo do estoque.', c: 'A cobrança ficaria mais dura sem que houvesse atraso.' },
    { t: 'As mesmas mercadorias e prazos agora prendem 20% mais dinheiro.', forte: 1, d: 'A loja não cresceu, mas cada peça e cada venda a prazo valem mais. A necessidade de giro subiu com a inflação.', c: 'Parte do lucro precisava ficar na empresa só para ela continuar do mesmo tamanho. Retirar tudo foi encolhê-la aos poucos.' }],
  comp_txt: 'A 2.2 mostrou que o dinheiro perde valor. A 4.1 revela a consequência: até quem não cresce precisa de mais giro.',
  principio: 'Com inflação, ficar do mesmo tamanho também custa dinheiro.' }
]});
