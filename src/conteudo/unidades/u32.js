CONTEUDO.unidades.push({
id: '3.2', titulo: 'Fluxo de caixa e competência', modulo: 3, revisado: '24/12/2026',
objetivos: ['Explicar por que uma empresa pode lucrar e ficar sem dinheiro.', 'Passar do lucro ao caixa, item por item.', 'Montar uma projeção simples e agir antes que o dinheiro falte.'],
abertura: {
  enunciado: 'Uma marcenaria tem R$ 20 mil em caixa. Surge um pedido de R$ 60 mil, com lucro de R$ 20 mil. Ela gastaria R$ 35 mil no primeiro mês e R$ 5 mil no segundo. O cliente, muito confiável, paga três meses depois da entrega. O que fazer?',
  ops: [
    { t: 'Aceitar, pois o lucro é bom e o cliente é confiável.', r: 'O lucro é real, mas o caixa ficaria negativo já no primeiro mês, chegando a − R$ 20 mil. Sem esse dinheiro, faltaria pagar salários ou material, com um ótimo contrato na gaveta.' },
    { t: 'Recusar, pois não há dinheiro suficiente para produzir.', r: 'Evita o aperto, mas abre mão de R$ 20 mil de lucro sem tentar mudar as condições. O problema não é o pedido, é quando o dinheiro entra e sai.' },
    { t: 'Aceitar, desde que o cliente pague metade na encomenda.', r: 'Com R$ 30 mil de entrada, o caixa nunca fica negativo: o ponto mais baixo é de R$ 10 mil. O lucro é o mesmo nos dois casos. Só o calendário mudou.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>O negócio é bom, e o cliente paga. Mesmo assim, pode dar errado. Por quê?</p><!--ABERTURA-->` },
{ id: 'regimes', t: 'Dois modos de contar', h: `
<p>Você vende um serviço em dezembro e recebe em fevereiro. Em que mês está a venda? Há duas respostas possíveis:</p>
<ul>
<li><strong>Regime de competência:</strong> em dezembro, quando o serviço foi prestado. Receitas e despesas entram quando acontecem, não quando são pagas.</li>
<li><strong>Regime de caixa:</strong> em fevereiro, quando o dinheiro entrou.</li></ul>
<p>A DRE usa a competência, porque quer mostrar se o trabalho do período valeu a pena. O fluxo de caixa mostra se há dinheiro para pagar as contas. Os dois estão certos: respondem a perguntas diferentes.</p>
<table><thead><tr><th>Acontecimento em janeiro</th><th>Competência</th><th>Caixa</th></tr></thead><tbody>
<tr><td>Vende R$ 1.000 para receber em março</td><td>Receita em janeiro</td><td>Entra em março</td></tr>
<tr><td>Paga R$ 1.200 por um ano de seguro</td><td>Despesa de R$ 100 por mês</td><td>Sai tudo em janeiro</td></tr>
<tr><td>Usa energia que vence em fevereiro</td><td>Despesa em janeiro</td><td>Sai em fevereiro</td></tr>
<tr><td>Recebe um empréstimo</td><td>Não é receita</td><td>Entra em janeiro</td></tr></tbody></table>
<p class="pense"><strong>Pense:</strong> quando você compra no cartão, em que dia gastou: no da compra ou no da fatura?</p>` },
{ id: 'ponte', t: 'Do lucro ao caixa', h: `
<p>Se a empresa lucrou R$ 100 mil, por que não há R$ 100 mil a mais na conta? Porque parte do lucro mudou de forma. Para achar o caminho, pergunte o que cada mudança fez com o dinheiro:</p>
<table><thead><tr><th>O que mudou</th><th>Efeito no caixa</th><th>Por quê</th></tr></thead><tbody>
<tr><td>Clientes devem mais</td><td>Reduz</td><td>Vendas que ainda não viraram dinheiro</td></tr>
<tr><td>Estoque aumentou</td><td>Reduz</td><td>Dinheiro que virou mercadoria</td></tr>
<tr><td>Fornecedores a pagar aumentaram</td><td>Aumenta</td><td>Compras que ainda não foram pagas</td></tr>
<tr><td>Depreciação</td><td>Soma de volta</td><td>Reduziu o lucro, mas não saiu dinheiro</td></tr></tbody></table>
<div class="conta"><p><strong>Caixa das operações</strong> = lucro + depreciação − aumento a receber − aumento do estoque + aumento a pagar</p></div>
<h3>Crescer consome dinheiro</h3>
<p>Vender mais pode exigir mais estoque e mais vendas a prazo. Por isso, uma empresa pode ficar sem dinheiro <strong>porque</strong> está crescendo. Quanto mais depressa cresce, maior o aperto.</p>` },
{ id: 'dfc', t: 'De onde vem, para onde vai', h: `
<p>A <strong>Demonstração dos Fluxos de Caixa</strong> separa o movimento do dinheiro em três grupos:</p>
<ul>
<li><strong>Operacional:</strong> o dia a dia do negócio. Receber de clientes, pagar fornecedores e salários.</li>
<li><strong>Investimento:</strong> compra e venda de bens duradouros, como máquinas e imóveis, e rendimentos recebidos de aplicações.</li>
<li><strong>Financiamento:</strong> empréstimos, juros pagos, dinheiro dos sócios e devoluções a eles.</li></ul>
<p>Os nomes são iguais aos das categorias da nova DRE, vistas na unidade 3.1, mas a divisão não é a mesma. Vender uma máquina, por exemplo, gera um ganho <strong>operacional</strong> na DRE e uma entrada de <strong>investimento</strong> no fluxo de caixa.</p>
<p>O total diz se o saldo subiu ou caiu. A separação diz <strong>por quê</strong>. Um caixa que cresce porque a empresa vendeu as máquinas e pegou empréstimos é bem diferente de um que cresce porque os clientes pagam.</p>
<p>De modo geral, uma empresa madura precisa gerar dinheiro nas operações. Uma empresa nova pode ter operação negativa por um tempo, desde que saiba até quando e quem está pagando.</p>
<h3>Olhar para a frente</h3>
<p>A demonstração olha para trás. Para não ser pego de surpresa, faça uma <strong>projeção</strong>: saldo atual, entradas e saídas previstas, semana a semana ou mês a mês. O número mais importante não é o do fim, é o <strong>ponto mais baixo</strong> do caminho.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>Projeção da marcenaria, em milhares de reais. A entrega ocorre no fim do mês 2, e o cliente paga no mês 5.</p>
<table><thead><tr><th></th><th>Início</th><th>Mês 1</th><th>Mês 2</th><th>Mês 3</th><th>Mês 4</th><th>Mês 5</th></tr></thead><tbody>
<tr><td>Pagamentos</td><td></td><td>−35</td><td>−5</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td>Saldo sem entrada</td><td>20</td><td>−15</td><td>−20</td><td>−20</td><td>−20</td><td>40</td></tr>
<tr><td>Saldo com 50% de entrada</td><td>20</td><td>15</td><td>10</td><td>10</td><td>10</td><td>40</td></tr></tbody></table>
<figure><svg viewBox="0 0 520 270" class="graf" role="img" aria-label="Saldo de caixa em cinco meses. Sem entrada, cai abaixo de zero e fica em menos 20 mil até o mês 5. Com entrada, permanece positivo. Os dois terminam em 40 mil.">
<path class="eixo" d="M60 20V240"/><path class="guia" d="M60 160H470"/><text x="52" y="45" text-anchor="end">40</text><text x="52" y="105" text-anchor="end">20</text><text x="52" y="165" text-anchor="end">0</text><text x="52" y="225" text-anchor="end">−20</text>
<path class="l2" d="M60 100L140 205 220 220 300 220 380 220 460 40"/><path class="l1" d="M60 100L140 115 220 130 300 130 380 130 460 40"/>
<text class="t1" x="230" y="118">Com entrada</text><text class="t2" x="230" y="243">Sem entrada</text><text x="60" y="262" text-anchor="middle">Início</text><text x="220" y="262" text-anchor="middle">Mês 2</text><text x="460" y="262" text-anchor="middle">Mês 5</text></svg><figcaption>Mesmo lucro e mesmo saldo final. O perigo está no meio do caminho.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>O lucro mudou?</strong> Não. São R$ 20 mil nos dois casos, reconhecidos na entrega.</li>
<li><strong>Quanto falta sem a entrada?</strong> R$ 20 mil, do mês 2 ao mês 4. É esse o tamanho do problema a resolver.</li>
<li><strong>A entrada é a única saída?</strong> Não. Ela pode negociar prazo com o fornecedor de madeira, dividir a entrega em partes ou tomar um empréstimo, se o custo couber no lucro.</li>
<li><strong>Quando agir?</strong> Antes de assinar. Com o caixa já negativo, todas essas opções ficam mais caras.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Uma projeção é tão boa quanto suas suposições.</strong> Faça uma versão em que os clientes atrasam 30 dias.</li>
<li><strong>Caixa alto também pode ser sinal ruim.</strong> Talvez a empresa tenha deixado de pagar fornecedores ou de cuidar das máquinas.</li>
<li><strong>O formato oficial mudou.</strong> Com o CPC 51, a partir de 2027, o relatório feito pelo chamado método indireto passa a começar no lucro operacional, e não no lucro líquido. Nesta unidade, partimos do lucro líquido e sem juros nem aplicações, para mostrar a ideia de forma simples.</li>
<li><strong>Caixa não substitui o lucro.</strong> Uma empresa pode ter dinheiro hoje e um negócio que perde a cada venda.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Tratar o saldo do banco como lucro.</li>
<li>Comemorar vendas a prazo sem planejar como atravessar o prazo.</li>
<li>Olhar só o saldo do fim do mês e não ver o dia 10.</li>
<li>Misturar o dinheiro da empresa com o do dono.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: como uma empresa lucrativa pode ficar sem dinheiro? Por que a depreciação é somada de volta? Qual é o número mais importante de uma projeção?</p>
<details><summary>Conferir</summary><ul>
<li>Quando o lucro está em vendas a receber ou em estoque, e as contas vencem antes.</li>
<li>Porque ela reduziu o lucro sem que saísse dinheiro no período.</li>
<li>O ponto mais baixo do saldo e quando ele ocorre.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Valor do dinheiro no tempo (2.3):</strong> quanto custa esperar para receber.</li>
<li><strong>Balanço (3.1):</strong> onde o lucro se esconde quando não vira caixa.</li>
<li><strong>Capital de giro (4.1):</strong> quanto dinheiro uma empresa precisa para funcionar.</li>
<li><strong>Orçamento e projeções (4.3):</strong> como projetar com mais cuidado.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>FRANKLIN, Mitchell; GRAYBEAL, Patty; COOPER, Dixon. <em>Principles of Accounting, Volume 1: Financial Accounting</em>. Houston: OpenStax, 2019. O capítulo 16 trata do fluxo de caixa. Gratuito, em inglês.</li>
<li>COMITÊ DE PRONUNCIAMENTOS CONTÁBEIS. <em>CPC 03 (R2): Demonstração dos Fluxos de Caixa</em>. É a norma brasileira sobre o tema, em linguagem técnica.</li></ul>` }
],
exercicios: [
{ id: '3.2-01', tipo: 'escolha', comp: 'financeiro', secao: 'regimes',
  enunciado: 'Uma arquiteta entregou um projeto de R$ 12 mil em novembro. O cliente pagará em janeiro. Ela quer saber se novembro foi um bom mês e se conseguirá pagar o aluguel de dezembro. Como tratar os R$ 12 mil?',
  dica: 'São duas perguntas. Precisam ter a mesma resposta?',
  ops: [
    { t: 'Em janeiro para as duas, pois só conta o que entrou na conta.', d: 'Serve para o aluguel. Mas faria novembro parecer um mês sem trabalho.', c: 'Ela poderia baixar preços achando que vai mal, quando só recebe tarde.' },
    { t: 'Em novembro para as duas, pois o trabalho já foi entregue.', d: 'Serve para avaliar o mês. Mas o dinheiro não estará lá em dezembro.', c: 'Ela contaria com R$ 12 mil para o aluguel e descobriria a falta no vencimento.' },
    { t: 'Metade em cada mês, para equilibrar o resultado e o caixa.', d: 'A divisão não corresponde a nada: nem ao trabalho, nem ao pagamento.', c: 'Os dois meses ficariam errados, e nenhuma das perguntas teria resposta.' },
    { t: 'Em novembro para o resultado e em janeiro para o caixa.', forte: 1, d: 'Cada pergunta usa um regime: competência para o desempenho, caixa para a capacidade de pagar.', c: 'Ela conclui que novembro foi bom e que precisa de outra fonte para o aluguel de dezembro.' }],
  comp_txt: 'A mais forte não escolhe um regime. Usa cada um para o que ele responde.',
  principio: 'Competência diz se valeu a pena. Caixa diz se dá para pagar.' },
{ id: '3.2-02', tipo: 'calculo', comp: 'financeiro', secao: 'ponte', unidade_resp: 'mil reais', rotulo: 'Sua resposta, em milhares de reais (use − se for negativo)',
  gera() { return { l: sorteia(60, 100), r: sorteia(15, 40), e: sorteia(10, 30), f: sorteia(5, 14) }; },
  enunciado: v => `Uma distribuidora lucrou R$ ${v.l} mil no ano. No mesmo período, as contas a receber aumentaram R$ ${v.r} mil, o estoque aumentou R$ ${v.e} mil, e as contas a pagar a fornecedores aumentaram R$ ${v.f} mil. Sem outros efeitos, quanto dinheiro as operações geraram?`,
  resposta: v => v.l - v.r - v.e + v.f, dica: 'Para cada mudança, pergunte: isso prendeu dinheiro ou deixou dinheiro na empresa?',
  erros: [[v => v.l, 'Esse é o lucro. Parte dele ainda não virou dinheiro.'], [v => v.l - v.r - v.e - v.f, 'Dever mais a fornecedores adia pagamentos. Isso mantém dinheiro na empresa, então soma.'], [v => v.l + v.r + v.e - v.f, 'Os sinais estão invertidos. Mais estoque e mais vendas a receber prendem dinheiro.'], [v => v.l - v.r - v.e, 'Faltou considerar as compras que ainda não foram pagas.']],
  resolucao: v => `${v.l} − ${v.r} (clientes ainda devem) − ${v.e} (virou estoque) + ${v.f} (ainda não pago) = <strong>${v.l - v.r - v.e + v.f} mil reais</strong>. A diferença para o lucro não sumiu: está em vendas a receber e mercadorias.`,
  principio: 'O lucro não desaparece. Ele muda de lugar.' },
{ id: '3.2-03', tipo: 'escolha', comp: 'estrategia', secao: 'ponte',
  enunciado: 'Uma fábrica de uniformes dobrou as vendas em um ano, com lucro em todos os meses. Agora não consegue pagar os salários. O dono acha que está sendo roubado. Qual é a explicação mais provável?',
  dica: 'O que uma fábrica precisa pagar antes de receber por um uniforme?',
  ops: [
    { t: 'As vendas não dobraram de verdade, e o relatório está errado.', d: 'Pode haver erro, mas lucro e falta de caixa podem ocorrer juntos quando a empresa cresce depressa.', c: 'O dono perderia semanas conferindo notas enquanto as contas vencem.' },
    { t: 'O crescimento prendeu dinheiro em tecido, produção e vendas a prazo.', forte: 1, d: 'Com o dobro de pedidos, ela compra o dobro de tecido e espera por pagamentos em dobro. O dinheiro sai antes de entrar.', c: 'Pedir entrada, negociar prazo com fornecedores ou crescer mais devagar resolvem a causa. Acusar a equipe cria outro problema.' },
    { t: 'O lucro por peça caiu, porque quem vende muito dá mais desconto.', d: 'É possível, mas o enunciado diz que houve lucro em todos os meses.', c: 'Subir os preços pode ajudar um pouco e não muda o tempo entre pagar e receber.' },
    { t: 'Os salários cresceram mais do que a empresa podia pagar.', d: 'Se fosse assim, o lucro teria diminuído ou sumido, porque salários são despesa.', c: 'Cortar pessoal reduziria a produção com os pedidos em alta.' }],
  comp_txt: 'Só uma explicação combina todos os fatos: lucro, crescimento e falta de dinheiro.',
  principio: 'Crescimento é um cliente que pede para pagar depois.' },
{ id: '3.2-04', tipo: 'calculo', comp: 'financeiro', secao: 'regimes',
  gera() { const s = sorteia(3, 9) * 10000; let p = sorteia(3, 9) * 10000; if (p === s) p += 10000; return { s, p, a: [30, 40][sorteia(0, 1)] }; },
  enunciado: v => `Uma loja recebe ${v.a}% das vendas à vista e o restante no mês seguinte. Vendeu ${reais(v.p)} em abril e ${reais(v.s)} em maio. Quanto dinheiro de vendas entrou em maio?`,
  resposta: v => v.s * v.a / 100 + v.p * (100 - v.a) / 100, dica: 'Em maio, entram uma parte das vendas de maio e uma parte das de abril.',
  erros: [[v => v.s, 'Essa é a receita de maio. Nem toda ela foi recebida no mês.'], [v => v.s * v.a / 100, 'Faltou a parte de abril que os clientes pagaram em maio.'], [v => v.s * (100 - v.a) / 100 + v.p * v.a / 100, 'As porcentagens estão trocadas. A parte à vista é a de maio.'], [v => v.s * v.a / 100 + v.p, 'Você somou todas as vendas de abril. Uma parte já tinha sido paga à vista.']],
  resolucao: v => `Maio, à vista: ${v.a}% de ${reais(v.s)} = ${reais(v.s * v.a / 100)}. Abril, a prazo: ${100 - v.a}% de ${reais(v.p)} = ${reais(v.p * (100 - v.a) / 100)}. Total: <strong>${reais(v.s * v.a / 100 + v.p * (100 - v.a) / 100)}</strong>. A receita de maio, por competência, foi de ${reais(v.s)}.`,
  principio: 'O dinheiro de hoje vem, em parte, das vendas de ontem.' },
{ id: '3.2-05', tipo: 'escolha', comp: 'financeiro', secao: 'ponte',
  enunciado: 'Um táxi teve receita de R$ 6 mil e gastos pagos de R$ 4 mil no mês. A depreciação do carro foi de R$ 1.500. O motorista vê R$ 2 mil a mais na conta e quer gastar tudo. O que dizer a ele?',
  dica: 'O que acontecerá com o carro daqui a alguns anos?',
  ops: [
    { t: 'Que pode gastar, pois a depreciação é um número que não existe.', d: 'Não saiu dinheiro neste mês, é verdade. Mas o carro se gasta, e um dia precisará ser trocado.', c: 'Em cinco anos, ele teria um carro velho e nenhum dinheiro para outro.' },
    { t: 'Que gastou demais, pois a depreciação já saiu da conta dele.', d: 'A depreciação não sai da conta. O dinheiro saiu quando o carro foi comprado.', c: 'Ele procuraria no extrato uma saída que não existe e deixaria de confiar na explicação.' },
    { t: 'Que o ganho foi R$ 500, e o restante repõe o carro.', forte: 1, d: 'Lucro: 6.000 − 4.000 − 1.500 = R$ 500. O caixa subiu R$ 2 mil, mas R$ 1.500 correspondem ao desgaste.', c: 'Guardar essa parte transforma uma troca de carro em um gasto planejado, não em uma emergência.' },
    { t: 'Que o lucro foi R$ 2 mil, mas é bom guardar por segurança.', d: 'O conselho é bom, mas o número está errado: falta o desgaste do carro.', c: 'Ele se acharia mais lucrativo do que é e poderia aceitar corridas baratas demais.' }],
  comp_txt: 'A mais forte separa os dois números e explica para que serve a diferença.',
  principio: 'A depreciação não tira dinheiro da conta. Avisa que ele vai sair.' },
{ id: '3.2-06', tipo: 'ordem', comp: 'operacoes', secao: 'dfc',
  enunciado: 'Você vai montar a projeção de caixa das próximas oito semanas. Coloque os passos em ordem.',
  dica: 'Comece pelo que já existe e termine em uma decisão.',
  itens: [['Conferir o saldo disponível hoje.', 'Toda a projeção parte dele. Se estiver errado, tudo estará.'], ['Lançar os recebimentos na semana em que devem entrar.', 'Importa a data do pagamento, não a da venda.'], ['Lançar os pagamentos na semana em que vencem.', 'Inclua os que não são mensais, como impostos e seguros.'], ['Calcular o saldo semana a semana e achar o ponto mais baixo.', 'O saldo final pode ser ótimo e esconder uma semana impossível.'], ['Decidir como agir nas semanas críticas e atualizar toda semana.', 'Quem vê o buraco com seis semanas de antecedência tem mais opções.']],
  principio: 'Saldo, entradas, saídas, ponto mais baixo e ação.' },
{ id: '3.2-07', tipo: 'escolha', comp: 'analise', secao: 'dfc',
  enunciado: 'O caixa de uma empresa subiu R$ 80 mil no ano. A demonstração mostra: operações − R$ 40 mil, investimento + R$ 20 mil, financiamento + R$ 100 mil. O dono comemora. Qual é a melhor leitura?',
  dica: 'De onde veio o dinheiro que entrou?',
  ops: [
    { t: 'O negócio vai bem, pois o que importa é o saldo ter aumentado.', d: 'O saldo aumentou com dinheiro de outros, não com o do negócio.', c: 'A comemoração duraria até o vencimento da primeira parcela.' },
    { t: 'O negócio perde dinheiro, coberto por dívida e venda de bens.', forte: 1, d: 'O dia a dia consumiu R$ 40 mil. O aumento veio de empréstimos ou sócios e da venda de algum bem.', c: 'Se for uma empresa em início planejado, pode ser aceitável, com prazo. Se for uma empresa madura, é um alerta sério.' },
    { t: 'O negócio cresce, pois o investimento foi positivo no período.', d: 'Investimento positivo significa que entrou dinheiro, ou seja, bens foram vendidos. Quem investe tem saída.', c: 'O sinal seria lido ao contrário, e a empresa pareceria se expandir enquanto encolhe.' },
    { t: 'Nada se conclui, pois os três valores precisam ser analisados juntos.', d: 'Eles foram dados juntos, e a combinação já diz bastante.', c: 'A prudência em excesso adiaria uma conversa urgente.' }],
  comp_txt: 'O mesmo aumento de R$ 80 mil pode ser saúde ou alerta. A origem é que decide.',
  principio: 'Não pergunte só quanto entrou. Pergunte de onde veio e se pode vir de novo.' },
{ id: '3.2-08', tipo: 'escolha', comp: 'operacoes', secao: 'ponte',
  enunciado: 'Uma loja precisa de mais dinheiro em caixa nos próximos 60 dias, sem reduzir seu lucro. Qual destas ações atende às duas condições?',
  dica: 'Quais delas têm um custo que aparece na DRE?',
  ops: [
    { t: 'Dar 10% de desconto a quem pagar à vista.', d: 'Traz dinheiro mais cedo, mas o desconto reduz a receita e o lucro.', c: 'Pode valer a pena em um aperto. Só não atende à condição de manter o lucro.' },
    { t: 'Tomar um empréstimo com juros de 3% ao mês, para pagar depois.', d: 'O caixa sobe imediatamente, mas os juros são despesa.', c: 'Resolve os 60 dias e cria um pagamento maior depois deles.' },
    { t: 'Vender um lote de estoque abaixo do custo.', d: 'Vira dinheiro, mas com prejuízo em cada unidade.', c: 'Se o estoque estiver encalhado, pode ser a decisão certa por outro motivo. O lucro, porém, cai.' },
    { t: 'Combinar com o fornecedor 30 dias a mais, sem acréscimo.', forte: 1, d: 'O pagamento é o mesmo, só acontece depois. O caixa respira, e a DRE não muda.', c: 'A relação importa: pedir antes do vencimento é negociar, depois é atrasar. E o prazo extra não pode virar hábito sem plano.' }],
  comp_txt: 'As quatro trazem dinheiro. Três cobram por isso.',
  principio: 'Mudar a data de um pagamento mexe no caixa. Mudar o valor mexe no lucro.' },
{ id: '3.2-09', tipo: 'escolha', comp: 'financeiro', secao: 'regimes',
  enunciado: 'Uma escola pagou em janeiro R$ 24 mil pelo seguro do ano inteiro. O relatório de janeiro mostra prejuízo de R$ 15 mil, e a direção pensa em aumentar as mensalidades. Qual é o primeiro passo?',
  dica: 'Quantos meses o seguro cobre?',
  ops: [
    { t: 'Lançar R$ 2 mil do seguro em janeiro e refazer o resultado.', forte: 1, d: 'O seguro protege por 12 meses. Com R$ 22 mil a menos de despesa, janeiro passa a ter lucro de R$ 7 mil.', c: 'A decisão sobre mensalidades muda de base. O caixa de janeiro, porém, foi mesmo apertado, e isso deve ser planejado.' },
    { t: 'Aumentar as mensalidades, pois o prejuízo já aconteceu.', d: 'O dinheiro saiu, mas o prejuízo vem da forma de registrar.', c: 'Famílias pagariam mais para corrigir um problema que não existe.' },
    { t: 'Cancelar o seguro, que é a maior despesa do mês.', d: 'É a maior saída do mês, não a maior despesa. E a proteção tem um motivo.', c: 'A escola economizaria no papel e ficaria exposta a uma perda muito maior.' },
    { t: 'Esperar fevereiro, pois o resultado vai melhorar sozinho.', d: 'Vai parecer melhorar, porque os outros meses ficariam sem nenhuma despesa de seguro.', c: 'A direção trocaria um mês ruim demais por onze bons demais, sem entender nenhum deles.' }],
  comp_txt: 'Antes de decidir com um número, a mais forte verifica se ele mede o que parece medir.',
  principio: 'Divida o gasto pelo tempo em que ele serve.' },
{ id: '3.2-10', tipo: 'escrita', comp: 'comunicacao', secao: 'ponte',
  enunciado: 'Um amigo tem uma pequena empresa e pergunta: "Se tive lucro, cadê o dinheiro?". Responda em poucas frases, com um exemplo do dia a dia, e diga o que ele deveria olhar primeiro.',
  referencia: 'Exemplo: imagine que você faça bolos. Em um mês, vendeu 50 e ganhou R$ 10 em cada um: lucro de R$ 500. Mas 30 clientes só vão pagar no mês que vem, e você aproveitou uma promoção e comprou farinha para três meses. O lucro existe. Uma parte está no bolso dos clientes, e a outra, no armário. Comece por duas listas: quem ainda lhe deve e quanto há de estoque a mais do que no mês passado. Depois veja se você pagou algum empréstimo ou tirou dinheiro para casa. São quatro bons lugares para começar a procurar.',
  criterios: ['Deixou claro que lucro e dinheiro são coisas diferentes.', 'Deu um exemplo concreto.', 'Citou vendas a receber ou estoque.', 'Indicou por onde começar a procurar.', 'Usou palavras que o amigo entenderia.'],
  principio: 'Procure o dinheiro do lucro com o cliente, na prateleira, no banco e em casa.' },
{ id: '3.2-O1', oraculo: 1, liga: ['2.3', '3.2'], tipo: 'escolha', comp: 'financeiro', secao: 'dfc',
  enunciado: 'Uma empresa vai precisar de dinheiro neste mês. Um cliente deve R$ 100 mil, com vencimento em 30 dias, e aceita pagar hoje se tiver 3% de desconto. O banco empresta a 5% ao mês. Qual é a melhor comparação?',
  dica: 'Quanto custa receber R$ 97 mil hoje em vez de R$ 100 mil em um mês?',
  ops: [
    { t: 'O desconto custa R$ 3 mil, e é melhor não perder nada.', d: 'Não perder nada só seria possível se não faltasse dinheiro. Como falta, a escolha é entre dois custos.', c: 'A empresa recusaria o desconto e pagaria mais caro ao banco.' },
    { t: 'O desconto equivale a cerca de 3,1% ao mês, menos do que o banco.', forte: 1, d: '3 ÷ 97 = 3,1%. A empresa abre mão de R$ 3 mil para ter R$ 97 mil. No banco, o mesmo valor custaria R$ 4.850.', c: 'Se não precisasse do dinheiro, a conta seria outra: só valeria a pena se ele rendesse mais de 3,1% no mês.' },
    { t: 'O desconto é de 3% e o juro é de 5%, mas são coisas diferentes.', d: 'Têm nomes diferentes, mas os dois são o preço de ter dinheiro um mês antes.', c: 'Achar que não são comparáveis levaria a decidir por hábito.' },
    { t: 'O banco é melhor, pois mantém o valor integral da venda.', d: 'O valor da venda fica inteiro, mas os juros custam mais do que o desconto.', c: 'A receita pareceria preservada, enquanto o lucro cairia mais.' }],
  comp_txt: 'O caixa, da 3.2, cria a necessidade. O valor no tempo, da 2.3, transforma desconto e juros na mesma medida.',
  principio: 'Desconto por antecipação é juro com outro nome. Calcule sobre o que você recebe.' },
{ id: '3.2-O2', oraculo: 1, tipo: 'calculo', comp: 'operacoes', secao: 'dfc', unidade_resp: 'dias', rotulo: 'Sua resposta, em dias',
  gera() { return { e: sorteia(6, 12) * 5, r: sorteia(4, 9) * 5, p: sorteia(3, 5) * 5 + 2 }; },
  enunciado: v => `Uma loja compra um sofá e só paga ao fornecedor ${v.p} dias depois. O sofá fica ${v.e} dias no estoque até ser vendido. O cliente paga ${v.r} dias após a compra. Por quantos dias a loja precisa financiar o sofá com o próprio dinheiro?`,
  resposta: v => v.e + v.r - v.p, dica: 'Marque em uma linha do tempo o dia em que ela paga e o dia em que ela recebe.',
  erros: [[v => v.e + v.r, 'Esse é o tempo entre comprar e receber. Nos primeiros dias, quem financia é o fornecedor.'], [v => v.e + v.r + v.p, 'O prazo do fornecedor ajuda a loja. Ele deve ser descontado, não somado.'], [v => v.e - v.p, 'Faltou o prazo dado ao cliente depois da venda.'], [v => v.r - v.p, 'Faltou o tempo em que o sofá ficou no estoque.']],
  resolucao: v => `A loja recebe no dia ${v.e} + ${v.r} = ${v.e + v.r}. Paga no dia ${v.p}. Entre os dois: ${v.e + v.r} − ${v.p} = <strong>${v.e + v.r - v.p} dias</strong>. É o chamado ciclo de caixa. Vender mais rápido, receber antes ou pagar depois diminui esse número. Você voltará a ele na unidade 4.1.`,
  principio: 'Entre pagar e receber, alguém financia. Descubra por quantos dias é você.' },
{ id: '3.2-O3', oraculo: 1, liga: ['1.3', '3.2'], tipo: 'escolha', comp: 'analise', secao: 'limites',
  enunciado: 'Há oito meses, a projeção de recebimentos de uma empresa fica acima do que realmente entra, sempre entre 15% e 25%. A cada mês, há uma explicação: um feriado, um cliente atrasado, uma greve. O que propor?',
  dica: 'Se os erros fossem azar, de que lado eles cairiam?',
  ops: [
    { t: 'Cobrar mais atenção de quem prepara a projeção todos os meses.', d: 'Atenção reduz erros aleatórios. Aqui, o erro tem sempre a mesma direção.', c: 'A pessoa revisaria mais as contas e manteria o mesmo otimismo.' },
    { t: 'Abandonar as projeções, já que nunca acertam o valor.', d: 'Elas erram de forma previsível, o que é uma informação valiosa.', c: 'Sem projeção, a empresa descobriria a falta de dinheiro só no dia do vencimento.' },
    { t: 'Analisar cada explicação a fundo, para que não se repita.', d: 'Algumas causas podem ser corrigidas. Mas sempre haverá um novo imprevisto, e a projeção não reserva espaço para ele.', c: 'A empresa resolveria a greve de março e seria surpreendida pela chuva de abril.' },
    { t: 'Reduzir a previsão com base no histórico e testar cenários.', forte: 1, d: 'Oito erros para o mesmo lado indicam viés, não azar. O histórico diz quanto corrigir.', c: 'Com uma previsão 20% menor e um cenário pior, a empresa se prepara para o que costuma acontecer, não para o que deseja.' }],
  comp_txt: 'O excesso de confiança, da unidade 1.3, aparece aqui em reais. O registro das previsões é o que permite corrigi-lo.',
  principio: 'Se os imprevistos acontecem todo mês, preveja-os.' },
{ id: '3.2-O4', oraculo: 1, liga: ['3.1', '3.2'], tipo: 'escolha', comp: 'financeiro', secao: 'ponte',
  enunciado: 'Uma empresa lucrou R$ 100 mil, mas o caixa caiu R$ 30 mil. No balanço, as contas a receber subiram R$ 70 mil, e o estoque, R$ 60 mil. O diretor diz: "Tudo explicado, não há com que se preocupar". O que falta?',
  dica: 'A conta fecha. Mas esses R$ 130 mil vão virar dinheiro?',
  ops: [
    { t: 'Nada, pois 100 − 70 − 60 = − 30, e os números se confirmam.', d: 'A conta mostra onde o dinheiro está. Não mostra se ele vai voltar.', c: 'Clientes que não pagam e produtos que não vendem ficariam escondidos atrás de uma soma correta.' },
    { t: 'Verificar se esses clientes pagam e se esse estoque vende.', forte: 1, d: 'O lucro foi registrado supondo que sim. Atrasos crescentes ou mercadoria parada mudariam a história.', c: 'Se as vendas também cresceram no mesmo ritmo, pode ser natural. Se não, o lucro pode ter sido inflado.' },
    { t: 'Refazer a DRE, porque lucro com queda de caixa indica erro.', d: 'As duas coisas podem acontecer juntas, sem erro nenhum.', c: 'O tempo iria para a contabilidade, e não para a cobrança e o estoque.' },
    { t: 'Tomar um empréstimo de R$ 30 mil para repor o que saiu.', d: 'Pode ser necessário, mas sem saber se o dinheiro volta, é impossível dizer quanto e por quanto tempo.', c: 'A dívida cobriria o sintoma. Se os clientes não pagarem, ela terá de ser renovada.' }],
  comp_txt: 'Os três relatórios juntos localizam o dinheiro. A pergunta seguinte é sobre a qualidade do que ficou no lugar dele.',
  principio: 'Explicar uma conta não é o mesmo que confiar nela.' }
]});
