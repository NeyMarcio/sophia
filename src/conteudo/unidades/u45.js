CONTEUDO.unidades.push({
id: '4.5', titulo: 'Fluxo de caixa de projetos', modulo: 4, revisado: '24/12/2026',
objetivos: ['Separar o que um projeto muda do que aconteceria de qualquer jeito.', 'Montar o fluxo de caixa de um projeto, do investimento ao encerramento.', 'Comparar projetos que duram tempos diferentes.'],
abertura: {
  enunciado: 'Uma padaria fecha às 18h. A dona pensa em comprar um forno e vender pizza à noite. O contador fez a conta e incluiu metade do aluguel da loja no custo da pizza: "Ela também usa o espaço". Com isso, o projeto dá prejuízo. O que você faria?',
  ops: [
    { t: 'Desistir, pois a pizza precisa pagar a parte dela do aluguel.', r: 'Parece justo. Mas o aluguel é pago com ou sem pizza. Se o projeto for recusado por causa dele, a padaria continuará a pagá-lo, sem a pizza.' },
    { t: 'Tirar o aluguel da conta, pois ele não muda com a decisão.', r: 'É isso. Na decisão, entra só o que muda por causa dela. A demonstração mostra que o mesmo projeto passa de recusado a aprovado.' },
    { t: 'Aumentar o preço da pizza até cobrir o aluguel também.', r: 'O preço depende do que o cliente aceita pagar, e não do rateio. Um preço alto demais poderia matar uma boa ideia por causa de uma conta errada.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>O contador não errou nenhuma soma. Será que somou as coisas certas?</p><!--ABERTURA-->` },
{ id: 'muda', t: 'Só entra o que muda', h: `
<p>A unidade 4.4 disse que o VPL usa o dinheiro que entra e sai <strong>por causa</strong> do projeto. Na prática, essa é a parte mais difícil. Pergunte de cada valor: <strong>ele seria diferente se eu dissesse não?</strong> O que muda com a decisão é o <strong>fluxo incremental</strong>.</p>
<table><thead><tr><th>Valor</th><th>Entra?</th><th>Por quê</th></tr></thead><tbody>
<tr><td>Parte do aluguel que já se paga</td><td>Não</td><td>Existe com ou sem o projeto</td></tr>
<tr><td>Pesquisa de mercado feita no mês passado</td><td>Não</td><td>Já foi gasta. É um custo afundado</td></tr>
<tr><td>Salário de quem será contratado para a noite</td><td>Sim</td><td>Só existe se houver pizza</td></tr>
<tr><td>Sala própria que poderia ser alugada a outra pessoa</td><td>Sim</td><td>É o que se deixa de ganhar: custo de oportunidade</td></tr>
<tr><td>Sanduíches que deixarão de ser vendidos</td><td>Sim</td><td>O produto novo rouba vendas do antigo</td></tr></tbody></table>
<p>O último item é o mais esquecido. Chama-se <strong>canibalização</strong>: uma parte da venda nova é só a venda antiga com outro nome. O que conta é a diferença.</p>
<p class="pense"><strong>Pense:</strong> você já desistiu de algo por causa de um custo que pagaria de qualquer forma?</p>` },
{ id: 'caixa', t: 'Do lucro ao caixa do projeto', h: `
<p>O caminho mais seguro tem cinco passos:</p>
<ol>
<li>Calcule o <strong>lucro operacional</strong> do projeto: receitas novas, menos custos variáveis, menos gastos fixos novos, menos depreciação.</li>
<li>Tire o <strong>imposto</strong> sobre esse lucro.</li>
<li><strong>Some de volta a depreciação.</strong> Ela reduziu o lucro, mas não saiu do caixa.</li>
<li>Tire o que for investido em <strong>equipamentos</strong>.</li>
<li>Tire o aumento do <strong>capital de giro</strong>, como o estoque de queijo.</li></ol>
<p>O quinto passo se repete <strong>todo ano</strong> em que as vendas crescem. Se o giro equivale a 20% das vendas e elas vão passar de R$ 600 mil para R$ 800 mil, são mais R$ 40 mil presos, e é prudente contá-los no fim do ano <strong>anterior</strong>. No encerramento, o total volta.</p>
<p>O resultado é o <strong>fluxo de caixa livre</strong>: o dinheiro que sobra para quem financiou o projeto, sejam sócios ou bancos.</p>
<h3>Por que incluir a depreciação, se vamos somá-la depois?</h3>
<p>Por causa do imposto. Com depreciação de R$ 100 e imposto de 30%, a empresa paga R$ 30 a menos. Esse dinheiro é real. No Brasil, isso vale para empresas tributadas pelo <strong>lucro real</strong>. No lucro presumido, o imposto parte de uma porcentagem da receita, e a depreciação não muda nada. Pergunte ao contador qual é o caso.</p>
<h3>E os juros do empréstimo?</h3>
<p>Ficam fora deste fluxo. O custo de quem empresta já está na <strong>taxa</strong> usada para trazer os valores para hoje, o custo de capital da 4.4. Colocar os juros nos dois lugares cobra duas vezes. Quem quiser ver só a parte dos sócios faz outro fluxo, com empréstimos e juros, e usa outra taxa: a que os sócios exigem.</p>` },
{ id: 'fim', t: 'O fim também conta', h: `
<p>Um projeto termina, e o fim traz dinheiro:</p>
<ul>
<li><strong>A venda do equipamento.</strong> Se ele for vendido por mais do que vale nos livros, há imposto sobre a diferença.</li>
<li><strong>O capital de giro que volta.</strong> O último estoque é vendido e não é reposto.</li></ul>
<p>Juntos, formam o <strong>valor residual</strong>. Esquecê-lo prejudica o projeto. Exagerá-lo é pior: é fácil salvar uma ideia ruim supondo que alguém pagará caro pela máquina velha.</p>
<h3>Quando os prazos são diferentes</h3>
<p>Uma bomba custa R$ 30 mil e dura 2 anos. Outra custa R$ 54 mil e dura 5. Qual é a mais barata? O preço engana, porque a primeira precisará ser comprada de novo. Compare o <strong>custo anual equivalente</strong>: a parcela fixa por ano que, com os juros, corresponde ao preço.</p>
<table><thead><tr><th>Bomba</th><th>Preço</th><th>Dura</th><th>Por ano, a 10% de juros</th></tr></thead><tbody>
<tr><td>Comum</td><td>R$ 30 mil</td><td>2 anos</td><td>R$ 17,3 mil</td></tr>
<tr><td>Reforçada</td><td>R$ 54 mil</td><td>5 anos</td><td><strong>R$ 14,2 mil</strong></td></tr></tbody></table>
<p>A reforçada custa quase o dobro e sai mais barata a cada ano. Isso supõe que a empresa precisará de uma bomba por muito tempo. Se o contrato acabar em 2 anos, a conta muda.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>A pizza da noite, em milhares de reais por ano, durante 5 anos. A taxa é de 15%, e o imposto, de 30% sobre o lucro. Os números foram criados para o exemplo.</p>
<table><thead><tr><th></th><th>Hoje</th><th>Anos 1 a 5</th><th>No fim do ano 5</th></tr></thead><tbody>
<tr><td>Vendas de pizza</td><td></td><td>120</td><td></td></tr>
<tr><td>Sanduíches que deixam de vender</td><td></td><td>−10</td><td></td></tr>
<tr><td>Custos variáveis (50%)</td><td></td><td>−55</td><td></td></tr>
<tr><td>Gastos fixos novos</td><td></td><td>−27</td><td></td></tr>
<tr><td>Depreciação</td><td></td><td>−8</td><td></td></tr>
<tr><td><strong>Lucro operacional</strong></td><td></td><td>20</td><td></td></tr>
<tr><td>Imposto</td><td></td><td>−6</td><td></td></tr>
<tr><td>Depreciação, de volta</td><td></td><td>+8</td><td></td></tr>
<tr><td>Forno</td><td>−40</td><td></td><td>+7</td></tr>
<tr><td>Capital de giro</td><td>−4</td><td></td><td>+4</td></tr>
<tr><td><strong>Fluxo de caixa livre</strong></td><td><strong>−44</strong></td><td><strong>22</strong></td><td><strong>+11</strong></td></tr></tbody></table>
<figure><svg viewBox="0 0 520 180" class="graf" role="img" aria-label="VPL do projeto em três contas: com o aluguel rateado, menos 7 mil; sem erros, 35 mil; esquecendo os sanduíches e o capital de giro, 49 mil.">
<path class="eixo" d="M250 10V166"/><path class="l2" style="stroke-width:24" d="M215 36H250"/><path class="l1" style="stroke-width:24" d="M250 88H426"/><path class="guia" style="stroke-width:24;stroke-dasharray:none;opacity:.45" d="M250 140H495"/>
<text x="262" y="41">Com o aluguel rateado</text><text class="t2" x="206" y="41" text-anchor="end">−7</text><text x="240" y="93" text-anchor="end">Só o que muda</text><text class="t1" x="434" y="93">35</text><text x="240" y="145" text-anchor="end">Sem canibalização nem giro</text><text x="500" y="145">49</text></svg><figcaption>VPL em milhares de reais. O mesmo projeto, três contas.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>Por que o forno devolve 7, e não 10?</strong> Ele será vendido por 10. Nos livros, já vale zero. O imposto de 30% sobre o ganho leva 3.</li>
<li><strong>De onde vêm os −7 do contador?</strong> Ele incluiu 18 mil por ano de aluguel que a padaria já paga. O VPL fica negativo, e uma boa ideia é recusada.</li>
<li><strong>E os 49?</strong> É a conta de quem está animado: esquece os sanduíches perdidos e o dinheiro do estoque. Aqui, os dois erros não mudam a decisão. Em um projeto apertado, mudariam.</li>
<li><strong>O aluguel não importa, então?</strong> Importa para saber se a padaria, como um todo, vale a pena. É outra decisão, com outra conta.</li>
<li><strong>O que testar primeiro?</strong> As 120 mil em vendas. Com 20% a menos, o fluxo por ano cai de 22 para 13,6, e o VPL quase desaparece: sobram uns 7 mil.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>"Só o que muda" tem uma armadilha.</strong> Se todos os projetos ignorarem os custos comuns, ninguém pagará por eles. Um projeto de cada vez, tudo bem. Vinte juntos podem exigir um escritório maior, e aí ele também muda.</li>
<li><strong>Capacidade ociosa acaba.</strong> O espaço é "de graça" até o dia em que outra coisa precise dele.</li>
<li><strong>As regras de imposto variam</strong> por país, regime e ano. O exemplo é simplificado. Confirme com um contador.</li>
<li><strong>Projetos ligados pedem uma conta só.</strong> A pizza que traz clientes para a sobremesa também muda a venda da sobremesa.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Ratear gastos que já existem.</li>
<li>Esquecer o capital de giro no começo ou no fim.</li>
<li>Descontar os juros do fluxo e também usar a taxa que já os inclui.</li>
<li>Comparar o preço de máquinas que duram tempos diferentes.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: qual é a pergunta que decide se um valor entra na conta? Por que somar a depreciação de volta? Como comparar máquinas com durações diferentes?</p>
<details><summary>Conferir</summary><ul>
<li>"Ele seria diferente se eu dissesse não?"</li>
<li>Porque ela não sai do caixa. Só interessa pelo imposto que poupa.</li>
<li>Pelo custo anual equivalente, se a necessidade for durar.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Custo de oportunidade (2.1):</strong> o recurso próprio que não sai de graça.</li>
<li><strong>Quanto custa o dinheiro (4.7) e escolher entre projetos (4.8):</strong> a taxa e a decisão.</li>
<li><strong>Valor de uma empresa (4.6):</strong> o mesmo fluxo, agora sem data para acabar.</li>
<li><strong>Plano de negócio (10.2):</strong> o fundo do caixa e o que se recupera.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>BRUNI, Adriano Leal. <em>Administração Financeira de Empresas no Brasil</em>. Material didático em elaboração, versão 2026.1. O capítulo 17 trata dos fluxos de caixa de projetos, e o 19, das técnicas de avaliação.</li>
<li>DAHLQUIST, Julie; KNIGHT, Rainford. <em>Principles of Finance</em>. Houston: OpenStax, 2022. Gratuito, em inglês.</li></ul>` }
],
exercicios: [
{ id: '4.5-01', tipo: 'escolha', comp: 'financeiro', secao: 'muda',
  enunciado: 'Um hotel de praia fica vazio no inverno e pensa em receber eventos de empresas. Qual destes gastos deve entrar na análise do projeto?',
  dica: 'Qual deles só existirá se o hotel disser sim?',
  ops: [
    { t: 'O salário da recepcionista, que já trabalha o ano inteiro.', d: 'Ela é paga com ou sem eventos.', c: 'O projeto pareceria caro por causa de alguém que já está ali.' },
    { t: 'A manutenção da piscina, que os participantes poderão usar.', d: 'A piscina é mantida de qualquer forma. Só um gasto extra contaria.', c: 'O hotel recusaria eventos para não "pagar" uma água que já paga.' },
    { t: 'A comissão paga às agências por evento vendido.', forte: 1, d: 'Só existe se houver eventos. É um gasto causado pela decisão.', c: 'Também entram a divulgação nova, a comida dos participantes e a equipe extra. Do outro lado, entram os poucos hóspedes de inverno que talvez fujam do barulho.' },
    { t: 'O estudo de R$ 8 mil feito no mês passado sobre o projeto.', d: 'Já foi gasto. Nada que se decida hoje o traz de volta.', c: 'Um bom projeto poderia ser recusado para não "perder" um dinheiro já perdido.' }],
  comp_txt: 'Três valores são reais e não mudam com a resposta. Um depende dela.',
  principio: 'Imagine os dois mundos, com e sem o projeto. Conte só a diferença.' },
{ id: '4.5-02', tipo: 'escolha', comp: 'analise', secao: 'muda',
  enunciado: 'Uma marca de refrigerante lança a versão sem açúcar e vende 50 mil unidades por mês. O gerente apresenta: "São 50 mil unidades novas". No mesmo período, a versão comum caiu de 200 para 165 mil. Como avaliar o lançamento?',
  dica: 'De onde veio uma parte dos compradores?',
  ops: [
    { t: 'Foi um fracasso, pois tirou 35 mil unidades da versão comum.', d: 'O total ainda subiu. E parte de quem trocou poderia ter ido a um rival.', c: 'A marca retiraria um produto que a deixou maior.' },
    { t: 'O ganho foi de umas 15 mil, se a queda veio do lançamento.', forte: 1, d: 'Cinquenta entraram e 35 saíram da versão comum. O que conta é a diferença.', c: 'Falta comparar a margem das duas e saber se a comum já vinha caindo. Se cairia de qualquer forma, o lançamento salvou clientes, e vale mais do que 15 mil.' },
    { t: 'Foi um sucesso de 50 mil, já que são produtos diferentes.', d: 'São diferentes, e muitos compradores são os mesmos.', c: 'A fábrica investiria com base em clientes contados duas vezes.' },
    { t: 'Não dá para avaliar sem saber quanto custou a campanha.', d: 'O custo é necessário para o resultado final. As unidades já podem ser corrigidas.', c: 'A discussão sobre a campanha começaria com um número errado.' }],
  comp_txt: 'O gerente contou as chegadas. Ninguém contou as mudanças de cadeira.',
  principio: 'Venda nova é o que se vende a mais no total, e não o que o produto novo vende.' },
{ id: '4.5-03', tipo: 'calculo', comp: 'financeiro', secao: 'caixa',
  gera() { const d = sorteia(1, 6) * 10, l = sorteia(2, 12) * 10, f = sorteia(2, 9) * 10; return { d, l, f, m: l + d + f }; },
  enunciado: v => `Um projeto terá, por ano, ${reais(v.m)} de margem de contribuição, ${reais(v.f)} de gastos fixos novos e ${reais(v.d)} de depreciação. O imposto é de 30% sobre o lucro operacional, e a empresa o paga pelo lucro real. Não há novos investimentos no ano. Quanto dinheiro o projeto gera por ano?`,
  resposta: v => v.l * .7 + v.d, dica: 'Calcule o lucro depois do imposto. Que parte dos custos não saiu do caixa?',
  erros: [[v => v.l * .7, 'Esse é o lucro depois do imposto. A depreciação não saiu do caixa: some-a de volta.'], [v => v.m - v.f, 'Faltou o imposto.'], [v => (v.m - v.f) * .7, 'Você ignorou a depreciação. Ela reduz o imposto a pagar.'], [v => v.l, 'Esse é o lucro antes do imposto.']],
  resolucao: v => `Lucro operacional: ${reais(v.m)} − ${reais(v.f)} − ${reais(v.d)} = ${reais(v.l)}. Imposto: 30% = ${reais(v.l * .3)}. Lucro depois do imposto: ${reais(v.l * .7)}. Mais a depreciação: <strong>${reais(v.l * .7 + v.d)}</strong>. Sem declarar a depreciação, sobrariam ${reais((v.m - v.f) * .7)}. A diferença, ${reais(v.d * .3)}, é o imposto que ela poupou.`,
  principio: 'A depreciação não paga contas, mas reduz uma: a do imposto.' },
{ id: '4.5-04', tipo: 'escolha', comp: 'financeiro', secao: 'muda',
  enunciado: 'Uma fábrica joga fora aparas de couro. Descobre que pode fazer chaveiros com elas. O gerente diz: "A matéria-prima é grátis". Uma artesã do bairro já ofereceu R$ 900 por mês pelas aparas. Quanto custa o couro dos chaveiros?',
  dica: 'O que a fábrica deixa de receber se usar as aparas?',
  ops: [
    { t: 'R$ 900 por mês, o valor da venda de que ela abre mão.', forte: 1, d: 'Não sai dinheiro do caixa, e deixa de entrar. Para a decisão, dá no mesmo.', c: 'Se os chaveiros renderem menos do que R$ 900 depois dos outros custos, é melhor vender as aparas. Sem a oferta da artesã, aí, sim, o custo seria zero.' },
    { t: 'Nada, pois as aparas já iriam para o lixo de qualquer forma.', d: 'Iriam, antes da oferta. Agora há uma alternativa que paga.', c: 'A fábrica trabalharia para ganhar menos do que ganharia sem fazer nada.' },
    { t: 'O mesmo que o couro das bolsas, por quilo, para ser justo.', d: 'Esse custo já foi pago pelas bolsas. As aparas têm outro valor.', c: 'O chaveiro pareceria caríssimo, e a ideia morreria por um rateio.' },
    { t: 'O custo da mão de obra que faz os chaveiros, e só isso.', d: 'A mão de obra é outro custo, que também entra. A pergunta é sobre o couro.', c: 'Um custo real ficaria de fora por não ter nota fiscal.' }],
  comp_txt: 'A nota fiscal diz zero. A artesã diz R$ 900. Para decidir, a artesã está certa.',
  principio: 'O que você já tem custa o que alguém pagaria por ele.' },
{ id: '4.5-05', tipo: 'escolha', comp: 'financeiro', secao: 'caixa',
  enunciado: 'Um analista calculou o fluxo de um projeto, descontou os juros do empréstimo e trouxe tudo para hoje com o custo médio de capital, que inclui o custo da dívida. O VPL deu negativo. O que há de errado?',
  dica: 'Quantas vezes o custo da dívida apareceu?',
  ops: [
    { t: 'Nada: juros são uma saída de caixa e precisam ser descontados.', d: 'São uma saída. Mas a taxa usada já cobra por eles.', c: 'Todo projeto financiado pareceria pior do que é.' },
    { t: 'Ele deveria ter usado a taxa de juros do banco como taxa.', d: 'Só uma parte do dinheiro vem do banco. Os sócios também exigem retorno.', c: 'A taxa ficaria baixa demais, e projetos ruins passariam.' },
    { t: 'Faltou somar o valor do empréstimo como uma entrada.', d: 'Isso serviria ao fluxo dos sócios, com a taxa dos sócios. Misturar os dois não resolve.', c: 'O projeto pareceria ótimo só porque alguém emprestou dinheiro.' },
    { t: 'O custo da dívida foi contado duas vezes: no fluxo e na taxa.', forte: 1, d: 'Ou se desconta o fluxo livre pelo custo médio, ou o fluxo dos sócios pela taxa dos sócios.', c: 'Refeita sem os juros no fluxo, a conta pode mudar de sinal. Escreva sempre, no alto da planilha, de quem é o fluxo e de quem é a taxa.' }],
  comp_txt: 'O fluxo era dos sócios, e a taxa, de todos. Cada um precisa do seu par.',
  principio: 'O fluxo e a taxa precisam falar da mesma pessoa.' },
{ id: '4.5-06', tipo: 'ordem', comp: 'financeiro', secao: 'caixa',
  enunciado: 'Você vai montar o fluxo de caixa de uma nova linha de produtos. Coloque os passos na ordem mais sensata.',
  dica: 'Do que muda até a decisão.',
  itens: [['Listar o que será diferente se o projeto existir.', 'Inclui o que se perde em outros produtos.'], ['Estimar o investimento em equipamento e capital de giro.', 'É a saída de hoje.'], ['Projetar o lucro operacional e o imposto de cada ano.', 'Só com receitas e gastos novos.'], ['Somar a depreciação e incluir o que se recupera no fim.', 'Transforma o lucro em caixa e fecha o projeto.'], ['Trazer tudo para hoje e testar a suposição mais frágil.', 'O número final só vale tanto quanto ela.']],
  principio: 'O que muda, o que se investe, o que se ganha, o que volta e o que pode dar errado.' },
{ id: '4.5-07', tipo: 'calculo', comp: 'financeiro', secao: 'fim',
  gera() { const b = sorteia(0, 8) * 1000, g = sorteia(1, 10) * 1000, c = sorteia(1, 6) * 1000; return { b, g, c, p: b + g }; },
  enunciado: v => `No fim de um projeto, a máquina será vendida por ${reais(v.p)}. Nos livros, ela ${v.b ? `ainda vale ${reais(v.b)}` : 'já vale zero'}. O imposto sobre o ganho é de 30%. Além disso, a empresa recupera ${reais(v.c)} de capital de giro, sem imposto. Quanto dinheiro entra no encerramento?`,
  resposta: v => v.p - .3 * v.g + v.c, dica: 'Sobre que valor incide o imposto? O que mais volta para o caixa?',
  erros: [[v => v.p + v.c, 'Faltou o imposto sobre o ganho.'], [v => v.p * .7 + v.c, 'O imposto incide só sobre o ganho, e não sobre o preço todo.'], [v => v.p - .3 * v.g, 'Faltou o capital de giro que volta.'], [v => .7 * v.g + v.c, 'O dinheiro que entra é o preço todo, menos o imposto, e não só o ganho.']],
  resolucao: v => `Ganho: ${reais(v.p)} − ${reais(v.b)} = ${reais(v.g)}. Imposto: 30% = ${reais(v.g * .3)}. Venda líquida: ${reais(v.p - .3 * v.g)}. Mais o capital de giro: <strong>${reais(v.p - .3 * v.g + v.c)}</strong>. Esse dinheiro só chega no fim. Trazido para hoje, vale menos, e é prudente não apostar o projeto nele.`,
  principio: 'Feche o projeto na planilha antes de abri-lo na vida real.' },
{ id: '4.5-08', tipo: 'escolha', comp: 'operacoes', secao: 'fim',
  enunciado: 'Uma escola precisa de cadeiras. As de plástico custam R$ 60 e duram 2 anos. As de madeira custam R$ 150 e duram 8. O comprador escolheu as de plástico: "Economizamos 60%". O que observar?',
  dica: 'Quantas cadeiras de plástico cabem em oito anos?',
  ops: [
    { t: 'Que ele tem razão, pois o orçamento deste ano é o que importa.', d: 'O deste ano importa. Mas a escola vai comprar de novo em dois.', c: 'Em oito anos, ela teria gasto R$ 240 por lugar para economizar R$ 90.' },
    { t: 'Que as de madeira são mais bonitas e valorizam a escola.', d: 'Talvez sejam. O argumento da duração é mais forte e não depende do gosto.', c: 'A discussão seria sobre estética, e o plástico venceria no preço.' },
    { t: 'Que ele deveria pedir um desconto maior pelas de plástico.', d: 'Um bom desconto ajuda e não faz a cadeira durar mais.', c: 'Ele compraria mais barato, quatro vezes.' },
    { t: 'Que, por ano de uso, as de madeira tendem a custar menos.', forte: 1, d: 'São R$ 30 por ano contra uns R$ 19, sem contar os juros. A economia de hoje vira gasto depois.', c: 'Com juros, a diferença diminui, e vale refazer a conta. Se a escola não tiver o dinheiro agora, ou for mudar de prédio em dois anos, o plástico pode ser a escolha certa.' }],
  comp_txt: 'O comprador comparou etiquetas. A escola paga por anos sentados.',
  principio: 'Compare o custo por ano de uso, e não o preço na etiqueta.' },
{ id: '4.5-09', tipo: 'escolha', comp: 'analise', secao: 'limites',
  enunciado: 'Um projeto tem VPL de R$ 12 mil. Desse valor, R$ 40 mil vêm da venda da máquina no fim, daqui a seis anos. Quem propôs explica: "É o preço de uma igual, usada, hoje". O que preocupa?',
  dica: 'O que seria do projeto sem essa venda?',
  ops: [
    { t: 'O projeto só se sustenta com uma venda incerta e distante.', forte: 1, d: 'Sem ela, o VPL seria de −28 mil. As operações, sozinhas, não pagam o investimento.', c: 'Em seis anos, a máquina pode estar ultrapassada. Um bom teste é refazer a conta com metade desse preço e com zero, e ver a partir de que valor o projeto deixa de valer a pena.' },
    { t: 'Nada, pois o preço foi pesquisado e o VPL é positivo.', d: 'O preço é de hoje. A venda será daqui a seis anos.', c: 'A empresa entraria em uma aposta sobre máquinas usadas achando que era um projeto.' },
    { t: 'A venda da máquina deveria ser ignorada em qualquer projeto.', d: 'Ela é dinheiro de verdade e deve entrar, com prudência.', c: 'Projetos bons, com equipamentos que se revendem bem, seriam recusados.' },
    { t: 'O VPL de R$ 12 mil é pequeno demais para valer o trabalho.', d: 'Pequeno e positivo ainda cria valor. A questão é de onde ele vem.', c: 'O tamanho seria discutido, e a fragilidade passaria despercebida.' }],
  comp_txt: 'O resultado é positivo no total e negativo em tudo o que a empresa controla.',
  principio: 'Pergunte de que ano e de que linha vem o VPL. Às vezes, vem de uma só.' },
{ id: '4.5-10', tipo: 'escrita', comp: 'financeiro', secao: 'muda',
  enunciado: 'Escolha um projeto pequeno, seu ou de um negócio que conhece. Liste o que muda se ele for feito: investimento, entradas e gastos novos, o que se perde em outro lugar e o que se recupera no fim. Diga dois valores que alguém incluiria por engano e por quê.',
  referencia: 'Exemplo: comprar uma máquina de costura industrial para fazer ajustes em casa, além do meu emprego. Hoje: R$ 2.800 da máquina e R$ 200 de linhas e agulhas. Por mês: uns 20 ajustes a R$ 35, menos R$ 3 de material cada, ou R$ 640. Gastos novos: R$ 25 de energia. O que perco: aos sábados, eu dava aulas de reforço por R$ 240 ao mês, e não caberá mais. Fica a diferença: 640 − 25 − 240 = R$ 375 por mês. No fim, se eu desistir em dois anos, vendo a máquina por uns R$ 1.500 (vi anúncios de R$ 1.300 a R$ 1.900). O que alguém incluiria por engano: uma parte do meu aluguel, que pago de qualquer jeito, e o curso de costura que fiz no ano passado, que já foi. O número de que mais desconfio são os 20 ajustes. Com 12, sobrariam R$ 119, e eu preferiria as aulas.',
  criterios: ['Separou o que muda do que já existe.', 'Incluiu algo que se perde por causa do projeto.', 'Lembrou do que se recupera no fim.', 'Explicou por que os dois valores não devem entrar.', 'Apontou a suposição mais frágil.'],
  principio: 'Um bom fluxo de caixa conta também o que o projeto tira de você.' },
{ id: '4.5-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'muda',
  gera() { let v; do v = { n: sorteia(3, 10) * 100, a: sorteia(6, 15), l: sorteia(1, 5) * 50, b: sorteia(4, 12) }; while (v.a === v.b || v.n * v.a - v.l * v.b <= 0); return v; },
  enunciado: v => `Uma sorveteria lança o açaí. Vende ${v.n} porções por mês, com ${reais(v.a)} de margem de contribuição cada. Por causa disso, deixa de vender ${v.l} sorvetes, que davam ${reais(v.b)} de margem cada. Quanto o açaí acrescenta por mês à margem da loja?`,
  resposta: v => v.n * v.a - v.l * v.b, dica: 'Quanto o açaí traz? Quanto a loja deixou de ganhar com os sorvetes?',
  erros: [[v => v.n * v.a, 'Esse é o ganho do açaí. Faltou descontar os sorvetes perdidos.'], [v => (v.n - v.l) * v.a, 'Os sorvetes perdidos tinham outra margem.'], [v => v.n * v.a + v.l * v.b, 'Os sorvetes deixaram de ser vendidos: a margem deles se subtrai.']],
  resolucao: v => { const x = v.n * v.a, y = v.l * v.b; return `Açaí: ${v.n} × ${reais(v.a)} = ${reais(x)}. Sorvetes perdidos: ${v.l} × ${reais(v.b)} = ${reais(y)}. Diferença: <strong>${reais(x - y)}</strong>. O relatório do açaí mostrará ${reais(x)}, e o da loja, menos. Os dois estão certos. Só um responde se valeu a pena.`; },
  principio: 'O produto novo se mede no caixa da loja, e não na própria prateleira.' },
{ id: '4.5-O2', oraculo: 1, liga: ['1.3', '4.5'], tipo: 'escolha', comp: 'analise', secao: 'muda',
  enunciado: 'Uma construtora já gastou R$ 6 milhões em um prédio. Faltam R$ 5 milhões, e ele será vendido por R$ 4 milhões, porque o bairro mudou. Parado, o terreno pode ser vendido por R$ 1 milhão. O diretor quer terminar: "Não vamos jogar fora R$ 6 milhões". O que mostra a conta?',
  dica: 'Compare só o que acontece de hoje em diante.',
  ops: [
    { t: 'Terminar, pois o prejuízo total seria menor do que R$ 6 milhões.', d: 'Terminando, gastam-se mais 5 para receber 4. O buraco aumenta.', c: 'A empresa pagaria mais R$ 1 milhão para não admitir os outros seis.' },
    { t: 'Terminar, mas com materiais mais baratos, para equilibrar.', d: 'Só valeria se o que falta caísse para menos de R$ 3 milhões. Isso precisa ser calculado, não desejado.', c: 'O prédio ficaria pior e, provavelmente, seria vendido por menos.' },
    { t: 'Parar: terminar perde R$ 1 milhão, e vender o terreno ganha 1.', forte: 1, d: 'De hoje em diante, a diferença é de R$ 2 milhões a favor de parar. Os seis já se foram nos dois casos.', c: 'Antes de parar, vale ver outros usos para o prédio e os custos de encerrar os contratos, que também mudam com a decisão.' },
    { t: 'Esperar o bairro melhorar, já que os R$ 6 milhões não voltam.', d: 'Esperar tem custos e depende de uma esperança. Pode ser uma opção, se houver motivo para ela.', c: 'O prédio pela metade envelheceria, e o terreno também perderia valor.' }],
  comp_txt: 'A 1.3 chama os seis milhões de custo afundado. A 4.5 mostra o que sobra na conta quando eles saem dela.',
  principio: 'O passado explica como você chegou aqui. Só o futuro diz se vale continuar.' },
{ id: '4.5-O3', oraculo: 1, liga: ['3.3', '4.5'], tipo: 'escolha', comp: 'financeiro', secao: 'limites',
  enunciado: 'Uma fábrica tem três produtos. O escritório, de R$ 90 mil por mês, é dividido por igual. O produto C tem margem de contribuição de R$ 20 mil e, depois do rateio, "perde" R$ 10 mil. O diretor quer eliminá-lo. O que acontece?',
  dica: 'O escritório ficará mais barato sem o C?',
  ops: [
    { t: 'O lucro sobe R$ 10 mil, pois acaba o prejuízo do produto C.', d: 'Só se o escritório diminuísse. Ele continuaria a custar R$ 90 mil.', c: 'A e B passariam a dividir o escritório por dois, e talvez o B virasse o próximo "prejuízo".' },
    { t: 'O lucro cai R$ 20 mil, se o escritório continuar igual.', forte: 1, d: 'O C pagava R$ 20 mil do escritório. Sem ele, os outros pagam tudo.', c: 'Eliminar o C pode fazer sentido se liberar máquinas para algo melhor, ou se o escritório puder mesmo encolher. São essas as mudanças a procurar.' },
    { t: 'Nada muda, pois o rateio é só uma conta de papel.', d: 'O rateio é papel. A margem de R$ 20 mil é dinheiro e sumiria.', c: 'A fábrica descobriria a diferença no caixa do mês seguinte.' },
    { t: 'O lucro cai R$ 10 mil, que era o que o C deixava de cobrir.', d: 'Mistura os dois números. O que se perde é a margem inteira.', c: 'A perda seria o dobro da esperada.' }],
  comp_txt: 'A 3.3 calcula quanto cada produto deixa. A 4.5 pergunta o que muda se ele sair.',
  principio: 'Um produto que "perde" depois do rateio pode ser quem paga a conta de luz.' },
{ id: '4.5-O4', oraculo: 1, liga: ['4.1', '4.5'], tipo: 'escolha', comp: 'financeiro', secao: 'fim',
  enunciado: 'Um distribuidor planeja dobrar as vendas em dois anos. O projeto mostra lucro crescente e nenhum equipamento novo. "É só vender mais, sem investir nada", diz o dono. Os clientes pagam em 60 dias, e o estoque gira a cada 30. O que falta no fluxo?',
  dica: 'O que cresce junto com as vendas, além do lucro?',
  ops: [
    { t: 'A depreciação dos caminhões, que vão rodar o dobro.', d: 'Pode haver desgaste extra, e vale incluir. O buraco maior vem antes.', c: 'A conta ganharia um detalhe e perderia o principal.' },
    { t: 'Uma campanha de publicidade para conseguir mais clientes.', d: 'Talvez seja necessária. O fluxo já supõe que as vendas dobrem.', c: 'O dono discutiria anúncios, e o caixa secaria com as vendas em alta.' },
    { t: 'A inflação, que vai aumentar o preço de venda nos dois anos.', d: 'Afeta receitas e custos. Não explica de onde sairá o dinheiro no meio.', c: 'Os números ficariam maiores, com o mesmo buraco.' },
    { t: 'O dinheiro preso em estoque e em clientes, que também dobra.', forte: 1, d: 'Cada venda a mais é paga ao fornecedor antes de ser recebida. Esse é o investimento do projeto.', c: 'Ele volta no fim, se o negócio um dia encolher. Enquanto cresce, precisa ser financiado. Calcular o aumento ano a ano mostra quanto e quando.' }],
  comp_txt: 'A 4.1 mostra onde o dinheiro fica preso. A 4.5 o coloca na linha do investimento.',
  principio: 'Crescer sem comprar máquinas também é investir. O nome do investimento é capital de giro.' }
]});
