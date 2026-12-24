CONTEUDO.unidades.push({
id: '7.10', titulo: 'Plano e controle de marketing', modulo: 7, revisado: '24/12/2026',
objetivos: ['Escrever um plano de marketing curto, coerente e que possa ser cobrado.', 'Separar um desvio de vendas em preço e quantidade.', 'Descobrir quais canais e clientes dão lucro antes de cortar algum.'],
abertura: {
  enunciado: 'A Trilha fabrica mochilas e vende R$ 600 mil por mês em três canais: lojas de esporte, papelarias e site. Uma planilha mostra que as papelarias dão R$ 9 mil de prejuízo por mês. O dono quer sair delas amanhã. O que você diria?',
  ops: [
    { t: 'Está certo: canal com prejuízo se corta.', r: 'O corte parece óbvio. A demonstração mostra que, sem as papelarias, a empresa ganharia menos.' },
    { t: 'Eu veria o que há dentro desse prejuízo.', r: 'É o melhor começo. Parte dos custos vai embora com o canal. Parte fica e cai no colo dos outros.' },
    { t: 'Manteria: mais canais significam mais vendas.', r: 'Mais vendas nem sempre significam mais lucro, como você viu na 7.2. Manter sem mudar nada também não resolve.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Um plano diz para onde ir. O controle diz onde você está. Sem um deles, o outro serve para pouco.</p><!--ABERTURA-->` },
{ id: 'plano', t: 'Um plano que cabe na mão', h: `
<p>O <strong>plano de marketing</strong> junta em um documento curto tudo o que este módulo tratou em separado. Ele responde a seis perguntas:</p>
<table><thead><tr><th>Parte</th><th>Pergunta</th><th>De onde vem</th></tr></thead><tbody>
<tr><td>Situação</td><td>Onde estamos, com quem disputamos, o que mudou?</td><td>5.1 a 5.7 e 6.1</td></tr>
<tr><td>Objetivo</td><td>O que será diferente, quanto e até quando?</td><td>7.7</td></tr>
<tr><td>Estratégia</td><td>Para quem, e por que nos escolheriam?</td><td>5.2 e 7.1</td></tr>
<tr><td>Ações</td><td>Produto, preço, canal e comunicação: quem faz o quê, quando e com que verba?</td><td>7.2 a 7.9</td></tr>
<tr><td>Números</td><td>Quanto entra, quanto sai, quanto é preciso vender?</td><td>3.4 e 4.3</td></tr>
<tr><td>Controle</td><td>O que olharemos todo mês, e o que faremos se der errado?</td><td>Esta unidade</td></tr></tbody></table>
<h3>Quatro perguntas para o seu plano</h3>
<ul>
<li>É <strong>simples</strong>? Alguém de outra área entenderia em dez minutos?</li>
<li>É <strong>específico</strong>? Cada ação tem dono, data e custo?</li>
<li>É <strong>realista</strong>? As metas cabem na verba, na equipe e no mercado?</li>
<li>É <strong>coerente</strong>? O preço combina com o público? Os números combinam entre si?</li></ul>
<p>A última é a que mais falha. É comum um texto prometer uma coisa e a tabela, duas páginas depois, calcular outra. Refaça as contas do próprio plano antes de apresentá-lo.</p>
<h3>Três números que não são o mesmo</h3>
<p>A <strong>previsão</strong> é o que você acha que vai vender. A <strong>meta</strong> costuma ficar um pouco acima, para puxar o esforço. O <strong>orçamento</strong> de gastos fica um pouco abaixo, para não comprar material demais. Quem usa um só para tudo ou desanima a equipe ou enche o depósito.</p>` },
{ id: 'desvio', t: 'Quando o resultado foge do plano', h: `
<p>O controle é uma volta que se repete: definir a meta, medir, descobrir <strong>por que</strong> desviou e corrigir. O terceiro passo é o mais pulado.</p>
<h3>Preço ou quantidade?</h3>
<p>O plano previa 1.000 unidades a R$ 50, ou R$ 50.000. Vieram 900 a R$ 45: R$ 40.500. Faltaram R$ 9.500. De onde?</p>
<div class="conta"><p>Pelo preço: (50 − 45) × 900 vendidas = <strong>R$ 4.500</strong></p><p>Pela quantidade: (1.000 − 900) × R$ 50 = <strong>R$ 5.000</strong></p></div>
<p>As duas causas pesam quase o mesmo, e a segunda surpreende: demos desconto <strong>e</strong> vendemos menos. O desconto não segurou ninguém. Esse é o começo da investigação, e não o fim.</p>
<h3>Nós ou o mercado?</h3>
<p>Se as vendas caíram 5% e o mercado caiu 15%, você foi bem. A <strong>participação de mercado</strong>, da 5.4, separa o seu esforço da maré. Ela também se abre em partes: perdemos clientes, eles compram menos de nós ou compram menos de tudo?</p>
<h3>Sinal ou ruído?</h3>
<p>Todo número balança. Antes de reagir, olhe um ano de histórico e veja qual é a faixa normal. Um mês fora da faixa merece uma pergunta. Vários meses andando para o mesmo lado também, <strong>mesmo dentro</strong> dela.</p>
<p class="pense"><strong>Pense:</strong> qual número você acompanha toda semana? Que valor dele faria você mudar alguma coisa?</p>` },
{ id: 'lucro', t: 'Onde se ganha dinheiro', h: `
<p>O lucro total é uma média. Dentro dele há produtos, regiões, canais e clientes que sustentam os outros. A <strong>análise de lucratividade</strong> abre essa média em três passos:</p>
<ol>
<li>Separe os gastos por <strong>atividade</strong>: visitar, anunciar, entregar, cobrar.</li>
<li>Descubra o que <strong>provoca</strong> cada um: número de visitas, de anúncios, de pedidos.</li>
<li>Atribua a cada canal a parte que ele usou.</li></ol>
<p>Assim aparece o cliente que compra muito e pede entrega todo dia, e o pequeno que compra pouco e não dá trabalho.</p>
<h3>Três tipos de custo, três cuidados</h3>
<table><thead><tr><th>Custo</th><th>Exemplo</th><th>Some se o canal acabar?</th></tr></thead><tbody>
<tr><td>Direto</td><td>Comissão, frete</td><td>Sim</td></tr>
<tr><td>Atribuível</td><td>Visitas, emissão de pedidos</td><td>Só se a empresa reduzir mesmo a atividade</td></tr>
<tr><td>Comum</td><td>Aluguel, salário da direção</td><td>Não. Ele se redistribui</td></tr></tbody></table>
<p>Dividir o aluguel pelas vendas de cada canal é uma <strong>escolha</strong>. Com outro critério, o canal "ruim" pode virar "bom". Para decidir se algo continua, use a pergunta da unidade 3.3: <strong>o que muda se ele sair?</strong></p>
<h3>Antes de cortar</h3>
<p>Entre manter e cortar há quase sempre um caminho: pedido mínimo, visita por vídeo, entrega em dias fixos, preço maior para o serviço caro. Muitas vezes, o problema é o <strong>modo</strong> de atender o canal, e não o canal.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>Esta é a planilha da Trilha, em R$ mil por mês. Os números foram criados para o exemplo.</p>
<table><thead><tr><th></th><th>Esporte</th><th>Papelarias</th><th>Site</th><th>Total</th></tr></thead><tbody>
<tr><td>Vendas</td><td>300</td><td>120</td><td>180</td><td>600</td></tr>
<tr><td>Margem bruta (40%)</td><td>120</td><td>48</td><td>72</td><td>240</td></tr>
<tr><td>Visitas (R$ 200 cada)</td><td>34</td><td>15</td><td>1</td><td>50</td></tr>
<tr><td>Anúncios</td><td>10</td><td>5</td><td>25</td><td>40</td></tr>
<tr><td>Entregas (R$ 100 por pedido)</td><td>20</td><td>25</td><td>15</td><td>60</td></tr>
<tr><td>Aluguel e administração, pelas vendas</td><td>30</td><td>12</td><td>18</td><td>60</td></tr>
<tr><td><strong>Resultado</strong></td><td><strong>26</strong></td><td><strong>−9</strong></td><td><strong>13</strong></td><td><strong>30</strong></td></tr></tbody></table>
<figure><svg viewBox="0 0 520 200" class="graf" role="img" aria-label="Resultado com o rateio: esporte 26, papelarias menos 9, site 13. Sem o rateio: esporte 56, papelarias 3, site 31.">
<path class="eixo" d="M190 10V170"/><path class="l2" style="stroke-width:16" d="M190 28H294M154 82H190M190 136H242"/><path class="l1" style="stroke-width:16" d="M190 48H414M190 102H202M190 156H314"/>
<text x="10" y="43">Esporte</text><text x="10" y="97">Papelarias</text><text x="10" y="151">Site</text>
<text class="t2" x="302" y="33">26</text><text class="t1" x="422" y="53">56</text><text class="t2" x="122" y="87">−9</text><text class="t1" x="212" y="107">3</text><text class="t2" x="250" y="141">13</text><text class="t1" x="322" y="161">31</text>
<text class="t2" x="10" y="192">Com o aluguel dividido</text><text class="t1" x="250" y="192">Antes do aluguel</text></svg><figcaption>O que muda se um canal sair é a barra azul, e não a vermelha.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>O que some se as papelarias saírem?</strong> R$ 48 mil de margem e R$ 45 mil de visitas, anúncios e entregas. Os R$ 12 mil de aluguel ficam.</li>
<li><strong>Quanto a Trilha passaria a ganhar?</strong> 30 − 48 + 45 = <strong>R$ 27 mil</strong>. O canal com "prejuízo" deixa R$ 3 mil por mês.</li>
<li><strong>Então está tudo bem?</strong> Não. Três mil é pouco para tanto trabalho. O que pesa são as entregas: 250 pedidos por mês, o maior número entre os três, para vender o menor valor.</li>
<li><strong>O que mudar?</strong> Entrega quinzenal, com pedido mínimo. Se os 250 pedidos virarem 125 sem perder vendas, poupam-se R$ 12,5 mil. O resultado das papelarias iria de −9 para <strong>+3,5</strong>.</li>
<li><strong>O que ainda é suposição?</strong> Que os R$ 15 mil de visitas sumiriam. Se os vendedores têm salário fixo e continuam na empresa, sair das papelarias pioraria a conta ainda mais.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Plano não é promessa.</strong> Serve para notar cedo que a realidade é outra. Mudar o plano com motivo é bom uso dele.</li>
<li><strong>Atribuir custos tem um limite.</strong> Depois de certo ponto, a planilha fica mais precisa do que os dados.</li>
<li><strong>Canais se ajudam.</strong> Quem viu a mochila na papelaria pode ter comprado no site. Um corte leva junto o que não se mede.</li>
<li><strong>Quem avalia o próprio trabalho costuma ser generoso.</strong> De vez em quando, peça a alguém de fora.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Escrever o plano, apresentá-lo e nunca mais abri-lo.</li>
<li>Listar ações sem dono e sem data.</li>
<li>Culpar a equipe por um desvio que foi do mercado inteiro, ou o contrário.</li>
<li>Cortar pelo resultado depois do rateio.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: por que a meta e o orçamento de gastos não devem ser o mesmo número? Como separar preço e quantidade em um desvio? O que perguntar antes de cortar um canal?</p>
<details><summary>Conferir</summary><ul>
<li>A meta puxa o esforço para cima. O orçamento protege o caixa se ela não vier.</li>
<li>Diferença de preço vezes o que se vendeu. Diferença de quantidade vezes o preço do plano.</li>
<li>O que muda no total da empresa se ele sair, e se dá para atendê-lo de outro modo.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Custos (3.3):</strong> o que muda e o que fica.</li>
<li><strong>Execução e indicadores (6.4):</strong> do plano à rotina.</li>
<li><strong>Plano de negócio (10.2):</strong> o plano de marketing é uma parte dele.</li></ul>
<p>Com esta unidade, você completa o Módulo 7.</p>
<h3>Para aprofundar</h3>
<ul>
<li>KOTLER, Philip; KELLER, Kevin Lane. <em>Administração de marketing</em>. 14. ed. São Paulo: Pearson, 2012. O capítulo 2 trata do plano, o 22, do controle, e o apêndice traz um plano completo. Ao lê-lo, faça o que esta unidade sugere: confira se as contas combinam com o texto.</li></ul>` }
],
exercicios: [
{ id: '7.10-01', tipo: 'escolha', comp: 'estrategia', secao: 'plano',
  enunciado: 'Quatro ações estão em um plano de marketing de uma livraria. Qual delas poderá ser cobrada daqui a três meses?',
  dica: 'Procure dono, data, verba e resultado.',
  ops: [
    { t: 'Fortalecer a presença nas redes sociais, com conteúdo de qualidade.', d: 'Quem, quando, quanto e para quê? Qualquer postagem cumpriria.', c: 'Em três meses, todos diriam que foi feito. Ninguém saberia o quê.' },
    { t: 'Lívia fará seis saraus até junho, com R$ 3 mil e 40 pessoas em cada.', forte: 1, d: 'Tem responsável, prazo, custo e um número para conferir.', c: 'Falta dizer para que servem os saraus: vender naquela noite ou trazer quem nunca entrou? A resposta define o que mais se deve contar.' },
    { t: 'Aumentar as vendas em 50%, com o esforço de toda a equipe.', d: 'É uma meta, e não uma ação. E, quando é de todos, não é de ninguém.', c: 'Em junho, cada um explicaria por que dependia do outro.' },
    { t: 'Estudar a possibilidade de abrir um café, se houver interesse.', d: 'Estudar é o começo. Falta quem, até quando e o que decidirá.', c: 'A possibilidade continuaria possível por muitos anos.' }],
  comp_txt: 'Três são intenções. Uma tem nome, data e preço.',
  principio: 'Ação sem dono, data e verba é um desejo bem formatado.' },
{ id: '7.10-02', tipo: 'escolha', comp: 'analise', secao: 'desvio',
  enunciado: 'O painel de uma loja virtual tem 42 indicadores, atualizados todo dia. A equipe passa duas horas por semana olhando para ele. Ninguém lembra a última decisão tomada por causa do painel. O que fazer?',
  dica: 'Para que serve um número que não muda nada?',
  ops: [
    { t: 'Incluir os indicadores que faltam, para ter a visão completa.', d: 'Se 42 não ajudaram, o 43º também não ajudará.', c: 'A reunião passaria a durar três horas.' },
    { t: 'Trocar por um sistema melhor, com gráficos em tempo real.', d: 'Mostra mais depressa o que ninguém usa.', c: 'A loja pagaria por uma versão mais bonita do mesmo hábito.' },
    { t: 'Acabar com o painel: a experiência da equipe basta.', d: 'Joga fora também os três ou quatro números que importam.', c: 'Um problema sério só apareceria no saldo do banco.' },
    { t: 'Ficar com poucos, cada um com a faixa que exige uma ação.', forte: 1, d: 'Um indicador útil vem com uma frase: "se passar disto, faremos aquilo".', c: 'Comece pelas decisões que a equipe toma todo mês e pergunte que número as mudaria. Os outros 35 podem ficar guardados para quando houver uma pergunta.' }],
  comp_txt: 'O problema não é a quantidade de dados. É a falta de uma pergunta para cada um.',
  principio: 'Antes de medir, diga o que fará com o resultado.' },
{ id: '7.10-03', tipo: 'calculo', comp: 'financeiro', secao: 'desvio',
  gera() { let v; do { const p = sorteia(4, 20) * 5, r = p - sorteia(1, 4) * 2, q = sorteia(5, 20) * 100, s = q - sorteia(1, 4) * 50; v = { p, r, q, s }; } while (v.r < v.p * .6 || (v.q - v.s) * v.p === (v.p - v.r) * v.s || v.q === 2 * v.s); return v; },
  enunciado: v => `O plano previa vender ${v.q.toLocaleString('pt-BR')} unidades a ${reais(v.p)}. Foram vendidas ${v.s.toLocaleString('pt-BR')}, a ${reais(v.r)}. Do que faltou na receita, quanto se deve à redução do preço?`,
  resposta: v => (v.p - v.r) * v.s, dica: 'O preço menor atingiu quais unidades?',
  erros: [[v => v.p * v.q - v.r * v.s, 'Esse é o desvio total, que mistura preço e quantidade.'], [v => (v.q - v.s) * v.p, 'Essa é a parte que se deve à quantidade.'], [v => (v.p - v.r) * v.q, 'O preço menor só afetou as unidades que foram vendidas.']],
  resolucao: v => { const a = (v.p - v.r) * v.s, b = (v.q - v.s) * v.p; return `Pelo preço: (${reais(v.p)} − ${reais(v.r)}) × ${v.s.toLocaleString('pt-BR')} = <strong>${reais(a)}</strong>. Pela quantidade: ${v.q - v.s} × ${reais(v.p)} = ${reais(b)}. Total: ${reais(a + b)}, igual a ${reais(v.p * v.q)} − ${reais(v.r * v.s)}. ${a > b ? 'A maior parte veio do desconto.' : 'A maior parte veio das unidades que não saíram.'} Se o desconto existia para vender mais, ele não cumpriu o papel.`; },
  principio: 'Divida o desvio antes de procurar o culpado.' },
{ id: '7.10-04', tipo: 'escolha', comp: 'financeiro', secao: 'lucro',
  enunciado: 'Um cliente compra R$ 50 mil por mês e deixa R$ 10 mil de margem bruta. Pede entrega diária, troca o pedido em cima da hora e liga dez vezes por semana. Atendê-lo custa R$ 11 mil. O vendedor diz: "É o nosso maior cliente, intocável". Qual é o melhor caminho?',
  dica: 'O que custa caro: o cliente ou o modo de atendê-lo?',
  ops: [
    { t: 'Encerrar a relação, pois ele dá R$ 1 mil de prejuízo.', d: 'Se parte dos R$ 11 mil ficar mesmo sem ele, a perda aumenta.', c: 'O caminhão e a atendente continuariam na folha de pagamento.' },
    { t: 'Manter tudo: um cliente grande atrai outros pelo nome.', d: 'Pode atrair, e isso precisa aparecer em alguma conta.', c: 'Os outros clientes pagariam a entrega diária deste.' },
    { t: 'Mostrar a ele o custo e propor outra rotina, ou um preço à parte.', forte: 1, d: 'Entrega três vezes por semana, prazo para mudanças e taxa para a urgência. Ele escolhe o que vale.', c: 'Muitos clientes nem sabem o que provocam. Se ele aceitar metade das mudanças, volta a dar lucro. Se recusar tudo, a conversa sobre encerrar terá números.' },
    { t: 'Aumentar o preço em 20% sem dar explicação alguma.', d: 'Corrige a conta e não o comportamento que a encarece.', c: 'Ele continuaria ligando dez vezes, agora irritado.' }],
  comp_txt: 'Grande é quem compra muito. Bom é quem deixa algo depois de atendido.',
  principio: 'Antes de demitir o cliente, mude o serviço ou o preço dele.' },
{ id: '7.10-05', tipo: 'escolha', comp: 'analise', secao: 'desvio',
  enunciado: 'As vendas de uma marca de café ficaram iguais às do ano passado. Por dentro, o número de clientes caiu 20%, e cada um que ficou compra 25% a mais. O gerente escreve: "Ano estável". O que você acrescentaria?',
  dica: 'O que acontece se essas duas tendências continuarem?',
  ops: [
    { t: 'Que a marca depende cada vez mais de cada vez menos gente.', forte: 1, d: 'O total é o mesmo (0,80 × 1,25 = 1). O risco é outro: há um limite para quanto café uma pessoa bebe.', c: 'Falta saber quem saiu e para onde. Se foram os jovens, os números de daqui a cinco anos já estão sendo escritos.' },
    { t: 'Que o ano foi ótimo, pois os clientes estão mais fiéis.', d: 'Os que ficaram, sim. Talvez só pareçam mais fiéis porque os outros foram embora.', c: 'Uma média subiria porque a parte de baixo desapareceu.' },
    { t: 'Que o ano foi péssimo, pois perder clientes é sempre ruim.', d: 'Às vezes, é uma escolha. Aqui, ninguém escolheu.', c: 'O susto levaria a descontos para trazer qualquer um de volta.' },
    { t: 'Nada: o que importa é a receita, e ela não mudou.', d: 'A receita é a mesma por enquanto, com metade das explicações escondida.', c: 'Quando o total cair, a causa terá dois anos.' }],
  comp_txt: 'Um total parado pode ser duas coisas correndo em sentidos opostos.',
  principio: 'Estabilidade no total não é estabilidade por dentro.' },
{ id: '7.10-06', tipo: 'ordem', comp: 'estrategia', secao: 'plano',
  enunciado: 'Uma escola de dança vai escrever o plano do próximo ano. Coloque as partes na ordem em que uma depende da outra.',
  dica: 'As ações não são o começo, nem o fim.',
  itens: [['Levantar quem são os alunos, por que saem e quem são os rivais.', 'Sem isso, o resto é imaginação.'], ['Definir o que deve mudar, em número e prazo.', 'Uma ou duas mudanças bastam.'], ['Escolher o público principal e o motivo para escolherem a escola.', 'Define tudo o que se faz e o que se recusa.'], ['Listar ações com responsável, data e custo.', 'Cada uma serve ao público e ao objetivo.'], ['Refazer as contas e combinar o que será olhado todo mês.', 'Mostra se o plano cabe no caixa e quando corrigi-lo.']],
  principio: 'Situação, objetivo, estratégia, ações e controle.' },
{ id: '7.10-07', tipo: 'calculo', comp: 'financeiro', secao: 'lucro',
  gera() { let v; do { const m = sorteia(20, 80), d = sorteia(10, 60), c = sorteia(5, 25); v = { m, d, c, t: sorteia(30, 90) }; } while (v.m <= v.d || v.m - v.d - v.c >= 0 || v.m - v.d === v.c || v.d - v.m + v.c === v.m - v.d); return v; },
  enunciado: v => `Uma empresa lucra ${reais(v.t * 1000)} por mês. Um dos canais deixa ${reais(v.m * 1000)} de margem bruta. Ele usa ${reais(v.d * 1000)} em visitas, frete e comissões, que sumiriam com ele, e recebe ${reais(v.c * 1000)} do aluguel, dividido entre os canais. Na planilha, ele dá prejuízo. Se a empresa fechar esse canal, qual será o novo lucro mensal?`,
  resposta: v => (v.t - v.m + v.d) * 1000, dica: 'O que deixa de entrar? O que deixa de sair? E o aluguel?',
  erros: [[v => (v.t - v.m + v.d + v.c) * 1000, 'O aluguel continua a ser pago. Ele só muda de coluna.'], [v => (v.t - v.m) * 1000, 'Faltou o que se deixa de gastar com visitas, frete e comissões.'], [v => (v.t + v.m - v.d) * 1000, 'O sinal está trocado: fechando, a margem some e os gastos também.']],
  resolucao: v => `Na planilha: ${v.m} − ${v.d} − ${v.c} = ${(v.m - v.d - v.c).toString().replace('-', '−')} mil. Ao fechar, somem ${reais(v.m * 1000)} de margem e ${reais(v.d * 1000)} de gastos. Novo lucro: ${reais(v.t * 1000)} − ${reais(v.m * 1000)} + ${reais(v.d * 1000)} = <strong>${reais((v.t - v.m + v.d) * 1000)}</strong>, ou ${reais((v.m - v.d) * 1000)} a menos. O canal ajudava a pagar o aluguel. A decisão muda se houver algo melhor para fazer com o espaço e a equipe.`,
  principio: 'O que decide é o que muda no total, e não o resultado depois do rateio.' },
{ id: '7.10-08', tipo: 'escolha', comp: 'analise', secao: 'plano',
  enunciado: 'Um plano diz: "Venderemos 50 mil unidades no 1º ano, a R$ 80, com custo variável de R$ 50 e fixos de R$ 900 mil. Prevemos prejuízo no primeiro ano e equilíbrio no segundo". Qual é o problema?',
  dica: 'Refaça a conta do primeiro ano.',
  ops: [
    { t: 'Nenhum: todo negócio novo dá prejuízo no primeiro ano.', d: 'Muitos dão. Este, pelos próprios números, não daria.', c: 'O plano seria aprovado com uma contradição na página principal.' },
    { t: 'O preço de R$ 80 é baixo, e por isso haverá prejuízo.', d: 'A margem de R$ 30 paga os fixos com sobra.', c: 'O preço subiria para corrigir um erro de redação.' },
    { t: 'As contas não combinam: esses números dão R$ 600 mil de lucro.', forte: 1, d: '50.000 × R$ 30 = R$ 1,5 milhão, menos R$ 900 mil. O equilíbrio viria com 30 mil unidades, no meio do primeiro ano.', c: 'Ou falta um gasto na lista, como a propaganda do lançamento, ou o texto veio de outra versão. Nos dois casos, é preciso saber qual parte está certa antes de decidir.' },
    { t: 'Falta uma margem de segurança de 10% em cada estimativa.', d: 'Seria prudente. Não explica por que o texto diz uma coisa e a conta, outra.', c: 'O plano ficaria mais cauteloso e igualmente incoerente.' }],
  comp_txt: 'O erro não está em uma linha. Está entre duas.',
  principio: 'Refaça as contas do plano. Os números precisam contar a mesma história do texto.' },
{ id: '7.10-09', tipo: 'escolha', comp: 'analise', secao: 'desvio',
  enunciado: 'A meta era crescer 8%. A equipe cresceu 10% e pede o bônus. O mercado cresceu 22%, porque um produto rival foi retirado das lojas. O que a diretoria deveria concluir?',
  dica: 'A meta mediu o esforço ou a maré?',
  ops: [
    { t: 'Que a equipe foi muito bem: superou a meta com folga.', d: 'Superou o número. Em um mercado que cresceu 22%, a empresa perdeu espaço.', c: 'Todos aprenderiam que está tudo certo, no ano em que mais deixaram de ganhar.' },
    { t: 'Que a equipe falhou e não deve receber nada por isso.', d: 'O combinado era 8%, e foi cumprido. Mudar a regra no fim ensina outra coisa.', c: 'No próximo ano, ninguém confiaria em meta alguma.' },
    { t: 'Que metas não servem, pois o mercado sempre muda.', d: 'Servem melhor quando são comparadas com o mercado.', c: 'Sem meta, nem se notaria a diferença entre 10% e 22%.' },
    { t: 'Que o bônus é devido e a oportunidade foi perdida.', forte: 1, d: 'São duas perguntas: o que foi combinado e o que aconteceu. Paga-se a primeira e investiga-se a segunda.', c: 'Os clientes do rival foram para onde? E, no próximo ano, vale combinar parte do bônus pela participação de mercado.' }],
  comp_txt: 'Cumprir a meta e ir bem são coisas diferentes, nos dois sentidos.',
  principio: 'Honre o combinado e corrija a régua.' },
{ id: '7.10-10', tipo: 'escrita', comp: 'estrategia', secao: 'plano',
  enunciado: 'Escreva um plano de marketing de uma página para um negócio pequeno, real ou imaginado. Inclua a situação em três frases, um objetivo com número e prazo, o público e o motivo da escolha, três ações com dono, data e custo, a conta que mostra se compensa e dois indicadores, com o valor que faria você mudar o plano.',
  referencia: 'Exemplo: Banho e Cia., pet shop de bairro. Situação: 160 banhos por mês, com lugar para 240; as terças e quartas ficam vazias; abriu uma rede a 1 km, mais barata e sem hora marcada. Objetivo: chegar a 200 banhos por mês até agosto. Público e motivo: donos de cães idosos ou medrosos, porque aqui o banho é sem gaiola e com a mesma pessoa. Ações: (1) Ana liga em março para 90 clientes que sumiram e oferece terça ou quarta, custo zero; (2) Rui combina com duas clínicas veterinárias, até abril, a indicação de cães idosos, com R$ 300 em cartões; (3) Ana grava seis vídeos curtos de banhos calmos, de março a maio, por R$ 600. Conta: margem de R$ 35 por banho; 40 banhos a mais são R$ 1.400 por mês; os R$ 900 se pagam no primeiro mês com o objetivo cumprido. Indicadores: banhos às terças e quartas (hoje, 20 por mês; se em abril não passarem de 30, troco o convite) e clientes novos indicados pelas clínicas (se forem menos de 5 até maio, converso com os veterinários para saber por quê). O que mais me preocupa: talvez os que sumiram tenham ido à rede pelo preço, e então ligar não basta. As dez primeiras ligações já dirão.',
  criterios: ['A situação explica por que o objetivo foi escolhido.', 'O público e o motivo aparecem nas ações.', 'Cada ação tem dono, data e custo.', 'A conta usa margem e combina com o texto.', 'Os indicadores têm um valor que provoca uma mudança.'],
  principio: 'Uma página que se abre todo mês vale mais do que quarenta que se guardam.' },
{ id: '7.10-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'lucro',
  gera() { let v; do { v = { v: sorteia(10, 60) * 1000, m: sorteia(4, 9) * 5, a: sorteia(4, 20), ca: sorteia(5, 15) * 10, p: sorteia(5, 40), cp: sorteia(3, 9) * 10 }; v.b = v.v * v.m / 100; v.k = v.a * v.ca + v.p * v.cp; } while (v.b === v.k || v.a * v.ca === v.p * v.cp); return v; },
  enunciado: v => `Um cliente compra ${reais(v.v)} por mês, com margem bruta de ${v.m}%. No mês, recebe ${v.a} visitas, a ${reais(v.ca)} cada, e faz ${v.p} pedidos, que custam ${reais(v.cp)} cada para separar e entregar. Quanto ele deixa por mês, depois de atendido? Use sinal negativo se for prejuízo.`,
  resposta: v => v.b - v.k, dica: 'Comece pela margem bruta, e não pela venda.',
  erros: [[v => v.v - v.k, 'A venda ainda precisa pagar o produto. Comece pela margem bruta.'], [v => v.b - v.a * v.ca, 'Faltou o custo dos pedidos.'], [v => v.b - v.p * v.cp, 'Faltou o custo das visitas.']],
  resolucao: v => `Margem bruta: ${v.m}% de ${reais(v.v)} = ${reais(v.b)}. Visitas: ${v.a} × ${reais(v.ca)} = ${reais(v.a * v.ca)}. Pedidos: ${v.p} × ${reais(v.cp)} = ${reais(v.p * v.cp)}. Sobra: <strong>${reais(v.b - v.k)}</strong>, ou ${String(Math.round((v.b - v.k) / v.v * 100)).replace('-', '−')}% da venda. Com metade dos pedidos, cada um maior, seriam ${reais(v.p * v.cp / 2)} a mais por mês, se as compras não caíssem.`,
  principio: 'Dois clientes que compram igual podem deixar resultados opostos.' },
{ id: '7.10-O2', oraculo: 1, liga: ['2.4', '7.10'], tipo: 'escolha', comp: 'analise', secao: 'desvio',
  enunciado: 'As vendas semanais de uma padaria variam entre R$ 18 mil e R$ 24 mil há dois anos. Nesta semana, foram R$ 18,5 mil. O dono convoca uma reunião urgente e quer lançar uma promoção. O que você perguntaria?',
  dica: 'R$ 18,5 mil é um valor estranho para essa padaria?',
  ops: [
    { t: 'De quem foi a culpa, para que não se repita na próxima.', d: 'Talvez de ninguém: o valor está dentro do que sempre ocorreu.', c: 'Alguém pagaria por uma oscilação comum.' },
    { t: 'De quanto deve ser o desconto para voltar aos R$ 24 mil.', d: 'R$ 24 mil é o melhor caso, e não o normal.', c: 'As vendas subiriam na semana seguinte, com ou sem desconto, e ele levaria a fama.' },
    { t: 'Se é uma semana baixa comum ou parte de uma sequência.', forte: 1, d: 'Um ponto dentro da faixa costuma ser ruído. Várias semanas em queda seguida seriam um sinal, mesmo dentro dela.', c: 'Olhar as últimas oito semanas leva cinco minutos. Reagir a cada oscilação cansa a equipe e impede de notar quando algo muda de verdade.' },
    { t: 'Se vale trocar o sistema por um que mostre as vendas por hora.', d: 'Mais detalhe mostraria mais oscilação.', c: 'Haveria uma reunião urgente por dia.' }],
  comp_txt: 'A 2.4 ensina que tudo varia. O controle existe para saber quando a variação quer dizer algo.',
  principio: 'Conheça a faixa normal antes de reagir a um número.' },
{ id: '7.10-O3', oraculo: 1, liga: ['6.4', '7.10'], tipo: 'escolha', comp: 'pessoas', secao: 'plano',
  enunciado: 'O plano de marketing de uma rede de farmácias tem 60 páginas e foi feito por uma consultoria. Em março, as lojas ainda não começaram nenhuma ação. Os gerentes dizem: "Vimos a apresentação. Ficou ótima". Onde está a falha principal?',
  dica: 'Quem deveria fazer? Quando soube disso?',
  ops: [
    { t: 'Na consultoria, que não conhecia farmácias o bastante.', d: 'Pode ser. Mesmo um plano ruim teria começado, se fosse de alguém.', c: 'Outra consultoria faria outras 60 páginas.' },
    { t: 'Na ponte: quem executa não ajudou a escrever nem assumiu nada.', forte: 1, d: 'Assistir não é se comprometer. Nenhum gerente tem uma ação com o seu nome e uma data.', c: 'Um remédio possível: cada loja escolhe duas ações do plano, diz o que precisa para fazê-las e mostra o resultado em 30 dias. As outras 50 páginas podem esperar.' },
    { t: 'Nos gerentes, que não têm iniciativa para agir sozinhos.', d: 'Eles fazem o que sempre foi cobrado deles. O plano não mudou a cobrança.', c: 'A rede trocaria gerentes e guardaria o mesmo plano.' },
    { t: 'No tamanho: com 20 páginas, todos o teriam cumprido.', d: 'Mais curto seria mais lido. Continuaria sem dono.', c: 'A apresentação seria mais rápida e igualmente ótima.' }],
  comp_txt: 'A 7.10 pede dono e data. A 6.4 mostra que isso se combina com as pessoas, e não na frente delas.',
  principio: 'Plano de que ninguém é dono é literatura.' },
{ id: '7.10-O4', oraculo: 1, liga: ['3.3', '7.10'], tipo: 'escolha', comp: 'financeiro', secao: 'lucro',
  enunciado: 'Uma editora divide o aluguel entre três linhas de livros pelas vendas. A linha de poesia dá prejuízo. Alguém sugere dividir pelo espaço ocupado: agora é a de didáticos que dá prejuízo, e a de poesia lucra. O que isso ensina?',
  dica: 'O que mudou na editora entre uma planilha e a outra?',
  ops: [
    { t: 'Que o segundo critério é o certo, pois aluguel é espaço.', d: 'É mais razoável, e ainda assim não diz qual linha fechar.', c: 'A editora trocaria a vítima sem mudar o raciocínio.' },
    { t: 'Que a contabilidade está errada e deve ser toda refeita.', d: 'As duas planilhas somam o mesmo total, e estão corretas para o que fazem.', c: 'Meses de trabalho produziriam um terceiro rateio.' },
    { t: 'Que convém fechar as duas linhas, por segurança.', d: 'O aluguel inteiro ficaria com a que restasse. Ela também daria prejuízo.', c: 'A editora fecharia, linha por linha, um negócio que se pagava.' },
    { t: 'Que o rateio não serve para decidir o que deve fechar.', forte: 1, d: 'Nada mudou na editora, só a divisão. A pergunta útil é o que cada linha deixa antes do aluguel.', c: 'Se todas deixam algo, todas ajudam a pagá-lo. Mudar o espaço, ou alugar uma parte dele, seria uma decisão de verdade.' }],
  comp_txt: 'Se o resultado muda com a régua e a realidade não, a culpa é da régua.',
  principio: 'Quando o critério decide quem perde, não decida pelo critério.' }
] });
