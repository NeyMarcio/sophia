CONTEUDO.unidades.push({
id: '3.1', titulo: 'Balanço e DRE', modulo: 3, revisado: '24/12/2026',
objetivos: ['Ler um balanço e dizer o que a empresa tem e o que ela deve.', 'Seguir o caminho da receita até o lucro.', 'Usar os dois relatórios juntos para avaliar uma empresa.'],
abertura: {
  enunciado: 'Duas livrarias estão à venda pelo mesmo preço: R$ 150 mil. A Farol lucrou R$ 60 mil no ano. A Âncora lucrou R$ 45 mil. Você assume a empresa inteira, com tudo o que ela tem e deve. Qual escolheria?',
  ops: [
    { t: 'A Farol, que tem o maior lucro.', r: 'O lucro é maior, mas vem com R$ 420 mil em dívidas, das quais R$ 260 mil vencem em um ano. Descontado o que deve, a Farol vale R$ 80 mil nos registros. Um mês ruim pode deixá-la sem como pagar.' },
    { t: 'A Âncora, mesmo com um lucro menor.', r: 'Os números confirmam: ela tem R$ 240 mil em patrimônio e quase nenhuma dívida. Mas, só com o lucro em mãos, seria um palpite. A boa razão aparece no balanço.' },
    { t: 'Nenhuma, antes de saber o que cada uma tem e deve.', r: 'É o caminho mais seguro. O lucro conta como foi o ano. Falta saber em que situação cada empresa está hoje, e isso está em outro relatório: o balanço.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Você recebeu só um número de cada empresa. É assim que muitos negócios são oferecidos.</p><!--ABERTURA-->` },
{ id: 'balanco', t: 'O balanço é uma fotografia', h: `
<p>O <strong>balanço patrimonial</strong> mostra a situação de uma empresa em uma data. Ele responde a duas perguntas: em que o dinheiro está aplicado e de onde ele veio.</p>
<ul>
<li><strong>Ativo:</strong> o que a empresa controla e deve trazer benefícios. Dinheiro, valores a receber, estoque, máquinas.</li>
<li><strong>Passivo:</strong> o que ela deve a outros. Fornecedores, salários, empréstimos.</li>
<li><strong>Patrimônio líquido:</strong> o que sobra para os sócios.</li></ul>
<div class="conta"><p><strong>Ativo = Passivo + Patrimônio líquido</strong></p></div>
<p>Pense em uma casa de R$ 300 mil com financiamento de R$ 200 mil. O ativo é R$ 300 mil, o passivo é R$ 200 mil, e a sua parte é R$ 100 mil.</p>
<h3>Curto e longo prazo</h3>
<p>Ativos e passivos são separados pelo tempo. O <strong>circulante</strong> reúne, em geral, o que vira dinheiro ou precisa ser pago em até um ano. O <strong>não circulante</strong> reúne o restante. A separação importa: uma empresa pode ter muito patrimônio, todo em prédios, e não conseguir pagar a conta de luz.</p>
<h3>Por que sempre fecha?</h3>
<p>Porque cada acontecimento mexe em pelo menos dois lugares. Se a empresa pega R$ 50 mil emprestados, o caixa sobe R$ 50 mil, e a dívida também. O patrimônio não muda: ninguém fica mais rico por dever.</p>
<p class="pense"><strong>Pense:</strong> se você fizesse seu balanço pessoal hoje, o que entraria no ativo? E no passivo?</p>` },
{ id: 'dre', t: 'A DRE é um filme', h: `
<p>A <strong>Demonstração do Resultado do Exercício</strong>, ou DRE, conta o que aconteceu durante um período. Começa nas vendas e desconta, em etapas, o que foi consumido para realizá-las.</p>
<div class="pense"><p><strong>Formato novo a partir de 2027.</strong> Esta unidade ensina a DRE como manda a norma CPC 51, obrigatória para períodos iniciados a partir de 1º de janeiro de 2027. Relatórios mais antigos têm outra organização. A próxima etapa explica a diferença.</p></div>
<p>Exemplo da livraria Âncora, em milhares de reais:</p>
<table><thead><tr><th>Linha</th><th>Valor</th><th>O que conta</th></tr></thead><tbody>
<tr><td>Receita</td><td>500</td><td>Vendas do período, sem impostos sobre elas</td></tr>
<tr><td>− Custo do que foi vendido</td><td>−300</td><td>Quanto custaram os livros vendidos</td></tr>
<tr><td>= Lucro bruto</td><td>200</td><td>O que resta para pagar a estrutura</td></tr>
<tr><td>− Despesas operacionais</td><td>−142</td><td>Aluguel, salários, divulgação</td></tr>
<tr><td><strong>= Lucro operacional</strong></td><td><strong>58</strong></td><td>O que o negócio gera por si</td></tr>
<tr><td>+ Rendimento de aplicações</td><td>5</td><td>O que o dinheiro guardado rendeu</td></tr>
<tr><td><strong>= Lucro antes de financiamento e tributos sobre o lucro</strong></td><td><strong>63</strong></td><td>O resultado antes de olhar como a empresa se financia</td></tr>
<tr><td>− Juros de empréstimos</td><td>−3</td><td>O preço das dívidas</td></tr>
<tr><td>− Tributos sobre o lucro</td><td>−15</td><td>A parte do governo</td></tr>
<tr><td><strong>= Lucro líquido</strong></td><td><strong>45</strong></td><td>O que sobra para os sócios</td></tr></tbody></table>
<p>As três linhas em negrito são os <strong>subtotais e o total obrigatórios</strong>. O lucro bruto não está entre eles, mas pode ser apresentado e continua muito útil.</p>
<h3>O que não aparece na DRE</h3>
<ul>
<li><strong>Comprar uma máquina:</strong> é uma troca de dinheiro por outro ativo. A despesa surge aos poucos, conforme ela se desgasta. É a <strong>depreciação</strong>.</li>
<li><strong>Devolver um empréstimo:</strong> reduz a dívida. Só os juros são despesa.</li>
<li><strong>Retirada de lucro pelos sócios:</strong> é distribuição do resultado, não gasto do negócio.</li></ul>
<h3>Os dois se encontram</h3>
<p>O lucro da DRE aumenta o patrimônio líquido do balanço. O prejuízo o reduz. O filme do ano explica por que a fotografia de dezembro é diferente da de janeiro.</p>` },
{ id: 'categorias', t: 'As categorias do CPC 51', h: `
<p>Antes, duas empresas parecidas podiam calcular o "resultado operacional" de formas diferentes, e o leitor comparava coisas distintas com o mesmo nome. A nova norma manda colocar cada receita e despesa em uma de cinco categorias:</p>
<table><thead><tr><th>Categoria</th><th>O que entra</th><th>Exemplos</th></tr></thead><tbody>
<tr><td><strong>Operacional</strong></td><td>O negócio em si e tudo o que não couber nas outras</td><td>Vendas, custos, salários, depreciação, ganho na venda de uma máquina</td></tr>
<tr><td><strong>Investimento</strong></td><td>O que rende separado do negócio principal</td><td>Rendimento de aplicações, resultado de participação em outra empresa</td></tr>
<tr><td><strong>Financiamento</strong></td><td>O custo de se financiar</td><td>Juros de empréstimos e de aluguéis registrados como dívida</td></tr>
<tr><td><strong>Tributos sobre o lucro</strong></td><td>Impostos calculados sobre o lucro</td><td>Imposto de renda da empresa</td></tr>
<tr><td><strong>Operações descontinuadas</strong></td><td>Partes do negócio que foram encerradas ou vendidas</td><td>Uma divisão inteira que deixou de existir</td></tr></tbody></table>
<h3>Três cuidados ao ler</h3>
<ol>
<li><strong>O operacional é a categoria do "resto".</strong> Um ganho raro, como o da venda de um caminhão velho, também entra ali. O lucro operacional pode incluir algo que não vai se repetir.</li>
<li><strong>Os nomes enganam.</strong> O fluxo de caixa também fala em operacional, investimento e financiamento, mas a divisão não é a mesma. O ganho na venda de uma máquina é operacional na DRE. O dinheiro recebido por ela é de investimento no fluxo de caixa.</li>
<li><strong>O tipo de empresa importa.</strong> Para um banco, emprestar e aplicar dinheiro é o negócio principal. Parte dos juros dele vai para o operacional.</li></ol>
<h3>Como ler relatórios antigos</h3>
<p>Relatórios feitos pela norma anterior, o CPC 26, não seguem essas categorias. Ao ler um deles, veja o que a empresa incluiu em cada subtotal antes de comparar. A mudança reorganiza as linhas: pode alterar o lucro operacional, mas não o lucro líquido.</p>
<p>Cuidado ao comparar anos: no primeiro relatório anual no formato novo, a empresa deve apresentar também o ano anterior nesse formato e mostrar, linha por linha, a passagem dos valores antigos para os novos. Use essa versão, e não o relatório publicado na época.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>Agora com os relatórios completos, em milhares de reais. Os números foram criados para o exemplo.</p>
<table><thead><tr><th>Balanço</th><th>Farol</th><th>Âncora</th></tr></thead><tbody>
<tr><td>Caixa</td><td>10</td><td>50</td></tr><tr><td>Clientes a receber</td><td>40</td><td>40</td></tr><tr><td>Estoque</td><td>70</td><td>60</td></tr><tr><td>Equipamentos e instalações</td><td>380</td><td>150</td></tr><tr><td><strong>Ativo total</strong></td><td><strong>500</strong></td><td><strong>300</strong></td></tr>
<tr><td>Dívidas em até um ano</td><td>260</td><td>40</td></tr><tr><td>Dívidas de longo prazo</td><td>160</td><td>20</td></tr><tr><td><strong>Patrimônio líquido</strong></td><td><strong>80</strong></td><td><strong>240</strong></td></tr></tbody></table>
<table><thead><tr><th>DRE</th><th>Farol</th><th>Âncora</th></tr></thead><tbody>
<tr><td>Receita</td><td>900</td><td>500</td></tr><tr><td>Lucro bruto</td><td>340</td><td>200</td></tr><tr><td>Despesas operacionais</td><td>−200</td><td>−142</td></tr><tr><td><strong>Lucro operacional</strong></td><td><strong>140</strong></td><td><strong>58</strong></td></tr><tr><td>Rendimento de aplicações</td><td>0</td><td>5</td></tr><tr><td><strong>Lucro antes de financiamento e tributos</strong></td><td><strong>140</strong></td><td><strong>63</strong></td></tr><tr><td>Juros de empréstimos</td><td>−60</td><td>−3</td></tr><tr><td>Tributos sobre o lucro</td><td>−20</td><td>−15</td></tr><tr><td><strong>Lucro líquido</strong></td><td><strong>60</strong></td><td><strong>45</strong></td></tr></tbody></table>
<h3>O raciocínio</h3>
<ol>
<li><strong>Quem vai melhor como negócio?</strong> A Farol. Seu lucro operacional é de R$ 140 mil, contra R$ 58 mil. Os juros consomem R$ 60 mil disso.</li>
<li><strong>Quem está em perigo?</strong> Também a Farol. Ela precisa pagar R$ 260 mil em um ano e só tem R$ 120 mil que podem virar dinheiro nesse prazo.</li>
<li><strong>Quanto você leva?</strong> Pelos mesmos R$ 150 mil, a Âncora traz R$ 240 mil de patrimônio, e a Farol, R$ 80 mil.</li>
<li><strong>Então a Farol é ruim?</strong> Não necessariamente. Para quem pode quitar parte das dívidas, ela é um bom negócio com uma estrutura ruim. O preço é que deveria refletir isso.</li>
<li><strong>O que ainda falta?</strong> Saber se o estoque é vendável, se os clientes pagam e como foram os anos anteriores.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Valor contábil não é preço de mercado.</strong> Muitos itens são registrados pelo que custaram, não pelo que valem hoje.</li>
<li><strong>Nem tudo o que importa está ali.</strong> Reputação, uma equipe excelente e clientes fiéis, quando construídos pela própria empresa, em geral não aparecem no ativo.</li>
<li><strong>Há estimativas.</strong> Alguém decidiu em quantos anos a máquina se desgasta e quantos clientes não vão pagar.</li>
<li><strong>As regras mudam.</strong> Esta unidade simplifica o CPC 51 e deixa de fora casos especiais. Para um relatório oficial, consulte o texto atual.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Olhar só o lucro.</li>
<li>Chamar de despesa a compra de uma máquina ou a devolução de um empréstimo.</li>
<li>Achar que ativo grande significa empresa saudável.</li>
<li>Confundir patrimônio líquido com dinheiro disponível.</li>
<li>Comparar o lucro operacional de um relatório antigo com o de um novo.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: por que o balanço sempre fecha? O que a DRE mostra que o balanço não mostra? Por que devolver um empréstimo não é despesa? Onde ficam, na nova DRE, o rendimento de uma aplicação e o juro de uma dívida?</p>
<details><summary>Conferir</summary><ul>
<li>Porque todo recurso aplicado veio de algum lugar: de outros, como dívida, ou dos sócios.</li>
<li>Como o resultado foi formado ao longo do período.</li>
<li>Porque reduz, no mesmo valor, o dinheiro e a dívida. O patrimônio não muda.</li>
<li>O rendimento fica em investimento. O juro da dívida, em financiamento.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Governança (1.4):</strong> por que os números precisam ser confiáveis para quem não os preparou.</li>
<li><strong>Fluxo de caixa (3.2):</strong> por que o lucro e o dinheiro contam histórias diferentes.</li>
<li><strong>Custos (3.3):</strong> o que existe dentro da linha "custo".</li>
<li><strong>Liquidez e endividamento (4.2):</strong> como medir o perigo visto na Farol.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>FRANKLIN, Mitchell; GRAYBEAL, Patty; COOPER, Dixon. <em>Principles of Accounting, Volume 1: Financial Accounting</em>. Houston: OpenStax, 2019. Gratuito, em inglês.</li>
<li>BRASIL. Lei nº 6.404, de 15 de dezembro de 1976. Os artigos 178 e 187 tratam do balanço e da DRE.</li>
<li>COMITÊ DE PRONUNCIAMENTOS CONTÁBEIS. <em>CPC 51: Apresentação e Divulgação nas Demonstrações Contábeis</em>. Aprovado pela Resolução CVM nº 237. Os itens 47 a 74 tratam das categorias e dos subtotais.</li></ul>
<p>Esta unidade ensina a ler relatórios. Para elaborar os oficiais de uma empresa, é preciso um profissional de contabilidade.</p>` }
],
exercicios: [
{ id: '3.1-01', tipo: 'escolha', comp: 'financeiro', secao: 'balanco',
  enunciado: 'Um banco quer saber se uma empresa conseguirá pagar as contas que vencem nos próximos meses. Por onde começar?',
  dica: 'A pergunta é sobre a situação de agora ou sobre o que ocorreu no ano?',
  ops: [
    { t: 'Pelo lucro líquido da DRE, pois empresa lucrativa paga suas contas.', d: 'O lucro ajuda no longo prazo, mas pode estar em estoque ou em vendas ainda não recebidas.', c: 'Empresas lucrativas também quebram. O banco emprestaria sem ver o vencimento das dívidas.' },
    { t: 'Pela comparação, no balanço, entre ativo e passivo circulantes.', forte: 1, d: 'Mostra o que deve virar dinheiro no curto prazo e o que precisa ser pago no mesmo período.', c: 'É um começo. Falta ver se o estoque vende e se os clientes pagam em dia.' },
    { t: 'Pelo ativo total do balanço, que mostra o tamanho da empresa.', d: 'O tamanho não diz quanto disso pode virar dinheiro a tempo. Um galpão não paga salários.', c: 'Uma empresa grande e sem caixa pareceria mais segura do que uma pequena e líquida.' },
    { t: 'Pela receita da DRE, pois mostra quanto dinheiro a empresa movimenta.', d: 'Receita é venda, não recebimento. E não revela o que a empresa deve.', c: 'O banco aprovaria crédito para quem vende muito, a prazo, e deve ainda mais.' }],
  comp_txt: 'A pergunta trata de prazos e obrigações. Só o balanço organiza essas informações.',
  principio: 'Escolha o relatório pela pergunta: situação no balanço, desempenho na DRE.' },
{ id: '3.1-02', tipo: 'escolha', comp: 'financeiro', secao: 'balanco',
  enunciado: 'Uma confeitaria recebeu R$ 50 mil de um empréstimo. O dono vê o saldo da conta e diz: "Hoje a empresa ficou R$ 50 mil mais rica". O que mudou no balanço?',
  dica: 'Todo acontecimento mexe em pelo menos dois lugares.',
  ops: [
    { t: 'Só o ativo aumentou, porque o dinheiro entrou na conta.', d: 'O ativo aumentou mesmo. Mas o balanço deixaria de fechar se fosse só isso.', c: 'O dono poderia gastar como lucro um dinheiro que terá de devolver.' },
    { t: 'O ativo e o patrimônio líquido aumentaram R$ 50 mil cada.', d: 'Isso ocorreria se um sócio tivesse colocado o dinheiro na empresa.', c: 'Confundir dívida com capital dos sócios esconde o compromisso assumido.' },
    { t: 'O ativo aumentou e o passivo diminuiu, porque há como pagar as contas.', d: 'O passivo só diminui quando uma dívida é paga. Aqui surgiu uma nova.', c: 'A empresa pareceria menos endividada justamente no dia em que mais se endividou.' },
    { t: 'O ativo e o passivo aumentaram, e o patrimônio não mudou.', forte: 1, d: 'Entraram R$ 50 mil no caixa e R$ 50 mil em dívida. A parte dos sócios é a mesma.', c: 'A empresa ganhou possibilidades, não riqueza. Ela virá, ou não, do que fizer com o dinheiro.' }],
  comp_txt: 'A equação do balanço resolve a dúvida: se o ativo sobe por causa de uma dívida, o outro lado que sobe é o passivo.',
  principio: 'Dinheiro na conta não é riqueza. Pergunte de quem ele é.' },
{ id: '3.1-03', tipo: 'calculo', comp: 'financeiro', secao: 'balanco',
  gera() { const c = sorteia(5, 20) * 1000, e = sorteia(10, 30) * 1000, m = sorteia(40, 90) * 1000, f = sorteia(8, 20) * 1000; return { c, e, m, f, b: sorteia(20, 35) * 1000 }; },
  enunciado: v => `Uma oficina tem ${reais(v.c)} em caixa, ${reais(v.e)} em estoque e ${reais(v.m)} em máquinas. Deve ${reais(v.f)} a fornecedores e ${reais(v.b)} ao banco. Qual é o patrimônio líquido?`,
  resposta: v => v.c + v.e + v.m - v.f - v.b, dica: 'Some tudo o que ela tem. Depois desconte tudo o que ela deve.',
  erros: [[v => v.c + v.e + v.m, 'Esse é o ativo total. Falta descontar as dívidas.'], [v => v.c + v.e + v.m - v.b, 'Você esqueceu a dívida com os fornecedores.'], [v => v.c + v.e + v.m - v.f, 'Você esqueceu a dívida com o banco.'], [v => v.c + v.e - v.f - v.b, 'Você deixou as máquinas de fora. Elas também são ativos.']],
  resolucao: v => `Ativo: ${reais(v.c + v.e + v.m)}. Passivo: ${reais(v.f + v.b)}. Patrimônio líquido: <strong>${reais(v.c + v.e + v.m - v.f - v.b)}</strong>. Isso não significa que esse valor esteja disponível: a maior parte está em máquinas.`,
  principio: 'Patrimônio líquido é o que sobraria para os sócios, nos registros, depois de pagar todas as dívidas.' },
{ id: '3.1-04', tipo: 'calculo', comp: 'financeiro', secao: 'dre',
  gera() { const r = sorteia(80, 150), c = Math.round(r * sorteia(45, 55) / 100), d = sorteia(12, 22); return { r, c, d, j: sorteia(2, 5), p: sorteia(6, 9) }; },
  enunciado: v => `Em um mês, uma loja teve receita de R$ ${v.r} mil. Os produtos vendidos custaram R$ ${v.c} mil. Aluguel e salários somaram R$ ${v.d} mil. Ela pagou ao banco R$ ${v.p + v.j} mil: R$ ${v.j} mil de juros e R$ ${v.p} mil para reduzir a dívida. Não houve outras receitas. Qual foi o lucro do mês, antes dos tributos?`,
  unidade_resp: 'mil reais', rotulo: 'Sua resposta, em milhares de reais',
  resposta: v => v.r - v.c - v.d - v.j, dica: 'Todo o pagamento ao banco é despesa?',
  erros: [[v => v.r - v.c - v.d - v.j - v.p, 'Você descontou a devolução do empréstimo. Ela reduz a dívida, não o lucro.'], [v => v.r - v.c - v.d, 'Esse é o lucro operacional. Faltam os juros, que ficam na categoria de financiamento.'], [v => v.r - v.c, 'Esse é o lucro bruto. Faltam as despesas e os juros.'], [v => v.r - v.d - v.j, 'Você esqueceu o custo dos produtos vendidos.']],
  resolucao: v => `${v.r} − ${v.c} = ${v.r - v.c} (lucro bruto). ${v.r - v.c} − ${v.d} = ${v.r - v.c - v.d} (lucro operacional). ${v.r - v.c - v.d} − ${v.j} = <strong>${v.r - v.c - v.d - v.j} mil reais</strong>. Os R$ ${v.p} mil devolvidos saem do caixa, mas também diminuem a dívida. Essa diferença entre lucro e caixa é o tema da próxima unidade.`,
  principio: 'Do pagamento ao banco, só os juros são despesa.' },
{ id: '3.1-05', tipo: 'escolha', comp: 'financeiro', secao: 'dre',
  enunciado: 'Neste mês, uma clínica fez quatro pagamentos. Qual deles aparece por inteiro como despesa na DRE do mês?',
  dica: 'Qual deles foi totalmente consumido neste mês, sem deixar nada para depois?',
  ops: [
    { t: 'R$ 36 mil por um equipamento que deve durar cinco anos.', d: 'É a troca de dinheiro por um ativo. A despesa aparece aos poucos: R$ 600 por mês, se o desgaste for uniforme.', c: 'Lançar tudo agora mostraria um mês péssimo e 59 meses bons demais.' },
    { t: 'R$ 10 mil para devolver parte de um empréstimo.', d: 'Diminui o caixa e a dívida no mesmo valor. Só os juros seriam despesa.', c: 'A clínica pareceria menos lucrativa quanto mais depressa pagasse suas dívidas.' },
    { t: 'R$ 4 mil de energia elétrica consumida no próprio mês.', forte: 1, d: 'A energia foi usada para atender os pacientes do mês e não deixa nada para o futuro.', c: 'Comparar essa despesa com a receita do mês mostra o resultado verdadeiro do período.' },
    { t: 'R$ 8 mil de lucro retirado pelas duas sócias.', d: 'É a divisão do resultado, não um gasto para obtê-lo. Reduz o patrimônio, não o lucro.', c: 'Se as sócias trabalham na clínica, a remuneração pelo trabalho é outra coisa, e essa sim é despesa.' }],
  comp_txt: 'Todos saem do caixa. Só um foi consumido por inteiro no mês para gerar a receita dele.',
  principio: 'Pagamento é saída de dinheiro. Despesa é consumo de recursos no período. Nem sempre coincidem.' },
{ id: '3.1-06', tipo: 'ordem', comp: 'financeiro', secao: 'dre',
  enunciado: 'Coloque as linhas da DRE, no formato do CPC 51, na ordem em que aparecem.',
  dica: 'Comece pelo operacional. Depois vêm investimento, financiamento e tributos.',
  itens: [['Receita de vendas', 'O ponto de partida: o que foi vendido no período.'], ['Custo do que foi vendido', 'O gasto ligado diretamente aos produtos entregues.'], ['Despesas operacionais', 'A estrutura que mantém a empresa funcionando. Aqui se chega ao lucro operacional.'], ['Rendimento de aplicações', 'Categoria de investimento. Depois dela vem o lucro antes de financiamento e tributos.'], ['Juros de empréstimos', 'Categoria de financiamento: o preço de usar dinheiro de outros.'], ['Tributos sobre o lucro', 'Dependem do resultado de todas as linhas anteriores.'], ['Lucro líquido', 'O que resta, já descontado tudo.']],
  principio: 'Cada etapa da DRE responde a uma pergunta: o produto se paga? A estrutura se paga? As dívidas se pagam?' },
{ id: '3.1-07', tipo: 'escolha', comp: 'analise', secao: 'demonstracao',
  enunciado: 'De um ano para outro, a margem bruta de uma loja subiu de 35% para 38% da receita. A margem líquida caiu de 8% para 3%. Onde procurar o problema?',
  dica: 'O que existe entre o lucro bruto e o lucro líquido?',
  ops: [
    { t: 'No preço de compra dos produtos, que deve ter aumentado.', d: 'Se tivesse aumentado sem repasse, a margem bruta cairia. Ela subiu.', c: 'A loja pressionaria fornecedores que não causaram o problema.' },
    { t: 'Nas despesas da estrutura ou nos juros das dívidas.', forte: 1, d: 'O produto rende mais do que antes. O que piorou fica entre as duas margens: aluguel, salários, divulgação, juros ou tributos.', c: 'Os subtotais dividem a dúvida. Se o lucro operacional também caiu, comece pela estrutura. Se não, olhe as linhas depois dele.' },
    { t: 'Nas vendas, que provavelmente diminuíram durante o ano.', d: 'É possível: com menos receita, a estrutura pesa mais. Mas isso explicaria o peso das despesas, e não é o único caminho.', c: 'Começar pela venda pode acertar por sorte. Começar pelas linhas da DRE leva até lá com método.' },
    { t: 'Em um erro contábil, pois as duas margens andam juntas.', d: 'Elas medem etapas diferentes e podem ir em direções opostas.', c: 'A loja refaria as contas e perderia tempo que faltaria para agir.' }],
  comp_txt: 'A DRE em etapas funciona como um mapa: a margem que mudou indica onde procurar.',
  principio: 'Quando o lucro cair, desça a DRE linha por linha até achar onde a história mudou.' },
{ id: '3.1-08', tipo: 'escolha', comp: 'analise', secao: 'dre',
  enunciado: 'Uma empresa lucrou R$ 80 mil no ano. Mesmo assim, seu patrimônio líquido caiu de R$ 200 mil para R$ 160 mil. Os sócios não venderam nenhuma parte. O que explica a queda?',
  dica: 'O lucro somou R$ 80 mil. Quanto precisa ter saído para chegar a R$ 160 mil?',
  ops: [
    { t: 'A empresa pagou R$ 120 mil em dívidas durante o ano.', d: 'Pagar dívidas reduz o ativo e o passivo juntos. O patrimônio não se altera.', c: 'Essa ideia levaria a evitar o pagamento de dívidas para "proteger" o patrimônio.' },
    { t: 'As máquinas se desgastaram R$ 120 mil no período.', d: 'O desgaste é a depreciação, que já foi descontada para chegar ao lucro de R$ 80 mil.', c: 'Contá-la outra vez descontaria o mesmo desgaste duas vezes.' },
    { t: 'Há um erro, pois o lucro sempre aumenta o patrimônio.', d: 'O lucro aumenta o patrimônio, mas não é o único acontecimento do ano.', c: 'Procurar um erro inexistente esconderia uma decisão dos sócios que precisa ser discutida.' },
    { t: 'Os sócios retiraram R$ 120 mil em lucros.', forte: 1, d: '200 + 80 − 120 = 160. Eles retiraram todo o lucro do ano e mais R$ 40 mil de anos anteriores.', c: 'Pode ser legítimo, mas não para sempre. Repetido por alguns anos, esvazia a empresa.' }],
  comp_txt: 'O patrimônio muda com lucro, prejuízo, aportes e retiradas. Só a última opção usa um desses caminhos.',
  principio: 'Lucro alimenta o patrimônio. Retirada o consome. Compare os dois.' },
{ id: '3.1-09', tipo: 'escolha', comp: 'estrategia', secao: 'balanco',
  enunciado: 'Uma empresa tem ativos de R$ 300 mil e dívidas de R$ 340 mil. O que esse balanço diz?',
  dica: 'Quanto é o patrimônio líquido? O que isso exige, e o que não exige?',
  ops: [
    { t: 'Que ela vai fechar, pois não tem como pagar o que deve.', d: 'O risco é real, mas o desfecho depende dos prazos, da geração de caixa e de novos aportes.', c: 'Decretar o fim cedo demais afastaria credores e sócios de uma solução possível.' },
    { t: 'Que há um erro, pois o patrimônio líquido não pode ser negativo.', d: 'Pode. Basta que prejuízos ou retiradas superem o que os sócios colocaram e acumularam.', c: 'Tratar o sinal como erro faria a empresa ignorar o alerta mais claro que tem.' },
    { t: 'Que as dívidas superam os ativos registrados, e o risco é alto.', forte: 1, d: 'O patrimônio é negativo em R$ 40 mil. Nos registros, vender tudo não bastaria para pagar todos.', c: 'As próximas perguntas são: quando as dívidas vencem? O negócio gera caixa? Há ativos que valem mais do que o registrado?' },
    { t: 'Que ela é nova, pois todo negócio começa com patrimônio negativo.', d: 'Normalmente, começa com o dinheiro dos sócios, que é patrimônio positivo.', c: 'Achar normal faria a empresa se acostumar com uma situação que pede ação.' }],
  comp_txt: 'A mais forte lê o que o número mostra e aponta o que ele ainda não responde.',
  principio: 'Patrimônio negativo é um alarme, não uma sentença.' },
{ id: '3.1-11', tipo: 'calculo', comp: 'financeiro', secao: 'categorias', unidade_resp: 'mil reais', rotulo: 'Sua resposta, em milhares de reais',
  gera() { return { r: sorteia(20, 40) * 10, c: sorteia(60, 100), d: sorteia(40, 70), a: sorteia(4, 12), j: sorteia(13, 25), t: sorteia(5, 11) }; },
  enunciado: v => `Uma empresa teve, em milhares de reais: receita de ${v.r}, custo do que foi vendido de ${v.c}, despesas operacionais de ${v.d}, rendimento de aplicações de ${v.a}, juros de empréstimos de ${v.j} e tributos sobre o lucro de ${v.t}. Pelo CPC 51, qual é o lucro antes de financiamento e tributos sobre o lucro?`,
  resposta: v => v.r - v.c - v.d + v.a, dica: 'Quais categorias já entraram nesse subtotal? O próprio nome diz quais ainda não.',
  erros: [[v => v.r - v.c - v.d, 'Esse é o lucro operacional. Falta a categoria de investimento, com o rendimento das aplicações.'], [v => v.r - v.c - v.d + v.a - v.j, 'Você já descontou os juros. Eles são a categoria de financiamento, que vem depois desse subtotal.'], [v => v.r - v.c - v.d + v.a - v.j - v.t, 'Esse é o lucro líquido. O subtotal pedido vem antes dos juros e dos tributos.'], [v => v.r - v.c - v.d - v.a, 'O rendimento das aplicações é receita. Ele soma, em vez de diminuir.']],
  resolucao: v => { const o = v.r - v.c - v.d; return `Operacional: ${v.r} − ${v.c} − ${v.d} = ${o}. Investimento: + ${v.a}. Subtotal: <strong>${o + v.a} mil reais</strong>. Depois vêm os juros (− ${v.j}) e os tributos (− ${v.t}), até o lucro líquido de ${o + v.a - v.j - v.t}. Esse subtotal permite comparar empresas sem que a dívida de cada uma atrapalhe.`; },
  principio: 'Operacional, investimento, financiamento, tributos. Cada subtotal para em um ponto do caminho.' },
{ id: '3.1-12', tipo: 'escolha', comp: 'analise', secao: 'categorias',
  enunciado: 'O lucro operacional de uma transportadora subiu de R$ 200 mil para R$ 290 mil. No ano, ela vendeu caminhões usados com ganho de R$ 120 mil. O relatório segue o CPC 51. Como avaliar o desempenho?',
  dica: 'Em que categoria entra o ganho na venda de um caminhão? Ele se repetirá no ano que vem?',
  ops: [
    { t: 'O negócio melhorou 45%, pois o lucro operacional mede o negócio principal.', d: 'Mede, mas também recebe tudo o que não cabe nas outras categorias. O ganho com os caminhões está ali.', c: 'Os sócios aprovariam um plano baseado em um lucro que não volta a acontecer.' },
    { t: 'O relatório está errado, pois vender bens duradouros é investimento.', d: 'É assim no fluxo de caixa, para o dinheiro recebido. Na DRE, o ganho é operacional.', c: 'Exigir a correção mostraria que os dois relatórios foram confundidos.' },
    { t: 'Sem os caminhões, o lucro operacional caiu para R$ 170 mil.', forte: 1, d: '290 − 120 = 170, menos do que os 200 do ano anterior. O transporte em si piorou 15%.', c: 'A próxima pergunta é por que caiu. Vale também saber se os caminhões vendidos farão falta.' },
    { t: 'Não dá para avaliar, pois a nova norma impede comparar com o ano anterior.', d: 'A empresa deve reapresentar o ano anterior no formato novo. A comparação é possível.', c: 'A mudança de regra viraria desculpa para não olhar um problema real.' }],
  comp_txt: 'A mais forte conhece a regra e não para nela: separa o que se repete do que aconteceu uma vez.',
  principio: 'O subtotal padroniza a conta. Separar o que se repete ainda é trabalho seu.' },
{ id: '3.1-10', tipo: 'escrita', comp: 'comunicacao', secao: 'dre',
  enunciado: 'Explique a uma pessoa que nunca viu um relatório contábil a diferença entre balanço e DRE. Use a vida de uma família como exemplo.',
  referencia: 'Exemplo: a DRE é a história do ano da família: ganharam R$ 60 mil, gastaram R$ 50 mil para viver e sobraram R$ 10 mil. O balanço é uma foto em 31 de dezembro: têm uma casa de R$ 200 mil e R$ 15 mil guardados, e devem R$ 120 mil do financiamento. O que é mesmo deles são R$ 95 mil. Uma família pode ter tido um ano ótimo e ainda estar muito endividada. Outra pode ter perdido o emprego e estar tranquila, porque juntou antes. Por isso é preciso olhar a história e a foto.',
  criterios: ['Mostrou que um cobre um período, e o outro, uma data.', 'Incluiu o que a família tem e o que deve.', 'Calculou ou indicou o que sobra depois das dívidas.', 'Deu um caso em que os dois contam histórias diferentes.', 'Evitou ou explicou os termos técnicos.'],
  principio: 'Um bom ano não garante uma boa situação, nem o contrário.' },
{ id: '3.1-O1', oraculo: 1, tipo: 'escolha', comp: 'analise', secao: 'limites',
  enunciado: 'Uma loja de celulares tem estoque registrado de R$ 200 mil. Metade são modelos de três anos atrás, comprados por R$ 100 mil e que hoje seriam vendidos por R$ 30 mil. Você vai comprar a loja. O que fazer com esse número?',
  dica: 'O estoque vale o que custou ou o que ainda pode render?',
  ops: [
    { t: 'Aceitar, pois o balanço foi preparado por um contador.', d: 'O profissional trabalha com as informações que recebe. Você precisa verificar se elas ainda valem.', c: 'Você pagaria R$ 70 mil por aparelhos que ninguém quer.' },
    { t: 'Descartar o balanço inteiro, pois ele não é confiável.', d: 'Um item superestimado pede uma revisão, não o abandono de todo o relatório.', c: 'Você ficaria sem a melhor base disponível para as outras perguntas.' },
    { t: 'Corrigir para R$ 130 mil e perguntar por que não foi ajustado.', forte: 1, d: '100 dos modelos atuais mais 30 dos antigos. Estoque não deveria ficar registrado acima do que pode render.', c: 'O patrimônio da loja é R$ 70 mil menor. E a falta de ajuste sugere que o lucro também foi exagerado.' },
    { t: 'Corrigir para R$ 100 mil, zerando os modelos antigos.', d: 'É prudente, mas exagera: eles ainda rendem R$ 30 mil.', c: 'Uma oferta baixa demais, com base em um erro para o outro lado, pode fazer você perder o negócio.' }],
  comp_txt: 'A mais forte ajusta o número ao que ele pode render e ainda investiga o que o erro revela.',
  principio: 'Um ativo vale pelo benefício que ainda pode trazer.' },
{ id: '3.1-O2', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'dre',
  gera() { return { i: sorteia(10, 30) * 10, l: sorteia(5, 9) * 10, a: sorteia(2, 4) * 10, r: sorteia(1, 9) * 5 + 2 }; }, unidade_resp: 'mil reais', rotulo: 'Sua resposta, em milhares de reais',
  enunciado: v => `Uma empresa começou o ano com patrimônio líquido de R$ ${v.i} mil. Teve lucro de R$ ${v.l} mil, recebeu R$ ${v.a} mil de um novo sócio, em troca de participação, distribuiu R$ ${v.r} mil em lucros e tomou um empréstimo de R$ 50 mil. Qual é o patrimônio líquido no fim do ano?`,
  resposta: v => v.i + v.l + v.a - v.r, dica: 'Quais desses acontecimentos mudam a parte dos sócios?',
  erros: [[v => v.i + v.l + v.a - v.r + 50, 'Você somou o empréstimo. Ele aumenta o caixa e a dívida, mas não o patrimônio.'], [v => v.i + v.l - v.r, 'Faltou o dinheiro do novo sócio. Ele aumenta o patrimônio.'], [v => v.i + v.l + v.a, 'Faltou descontar os lucros distribuídos.'], [v => v.i + v.l + v.a + v.r, 'A distribuição de lucros reduz o patrimônio, em vez de aumentar.']],
  resolucao: v => `${v.i} + ${v.l} (lucro) + ${v.a} (novo sócio) − ${v.r} (distribuição) = <strong>${v.i + v.l + v.a - v.r} mil reais</strong>. O empréstimo não entra: soma R$ 50 mil no ativo e R$ 50 mil no passivo.`,
  principio: 'O patrimônio muda com o resultado e com o que os sócios colocam ou retiram. Dívida não entra.' },
{ id: '3.1-O3', oraculo: 1, liga: ['1.4', '3.1'], tipo: 'escolha', comp: 'pessoas', secao: 'limites',
  enunciado: 'Em 28 de dezembro, chega uma despesa de R$ 40 mil referente a um serviço já prestado. O diretor pede: "Registre em janeiro. Assim batemos a meta, e todos recebem o bônus". Qual é o ponto mais importante a levantar?',
  dica: 'Quem usa esse relatório para decidir? O que essa pessoa pensaria se soubesse?',
  ops: [
    { t: 'Que são só alguns dias, e o total dos dois anos fica igual.', d: 'O total fica igual, mas o relatório de dezembro diria algo falso.', c: 'Janeiro começaria com R$ 40 mil a menos, e a tentação voltaria no ano seguinte, maior.' },
    { t: 'Que o lucro ficaria falso para quem decide com base nele.', forte: 1, d: 'Sócios, bancos e a própria equipe confiam no número. E o diretor tem interesse pessoal no resultado: é um conflito.', c: 'Há saída: registrar corretamente e discutir às claras se a meta ou o bônus devem ser revistos.' },
    { t: 'Que é preciso pedir a ordem por escrito, para se proteger.', d: 'Guardar registro é prudente, mas protege você, não quem será enganado.', c: 'O relatório continuaria falso, agora com um documento que mostra que você sabia.' },
    { t: 'Que a equipe trabalhou muito e merece receber o bônus.', d: 'Pode merecer. Então a discussão honesta é sobre o bônus, não sobre a data da despesa.', c: 'Uma causa simpática tornaria mais fácil aceitar um meio errado.' }],
  comp_txt: 'A unidade 3.1 mostra o que muda no relatório. A 1.4 mostra quem é enganado e onde está o conflito de interesses.',
  principio: 'Mudar a data de uma despesa muda a verdade de um ano inteiro.' },
{ id: '3.1-O4', oraculo: 1, liga: ['1.1', '3.1'], tipo: 'escolha', comp: 'estrategia', secao: 'limites',
  enunciado: 'Uma empresa de software tem ativos de R$ 400 mil e patrimônio de R$ 150 mil. Um comprador oferece R$ 3 milhões. O contador se espanta: "Isso é vinte vezes o que ela vale!". O que explica melhor a oferta?',
  dica: 'O que cria valor nessa empresa? Onde isso aparece no balanço?',
  ops: [
    { t: 'O comprador se enganou, pois o patrimônio mostra o valor da empresa.', d: 'O patrimônio mostra o que foi registrado segundo as regras, não tudo o que pode gerar valor.', c: 'O dono poderia recusar uma boa oferta ou vender por um preço baixo demais em outra ocasião.' },
    { t: 'O balanço está errado e deveria registrar os R$ 3 milhões que a empresa vale.', d: 'Em geral, o valor criado internamente em marca e equipe não é registrado, porque é difícil medir com confiança.', c: 'Se cada empresa registrasse o que acha que vale, os balanços deixariam de ser comparáveis.' },
    { t: 'O que mais gera valor nela, como equipe e clientes, quase não é registrado.', forte: 1, d: 'O comprador paga pelo que espera receber no futuro. O balanço registra, sobretudo, o que já aconteceu.', c: 'A oferta ainda pode ser alta demais. Para julgá-la, é preciso estimar o futuro, não conferir o balanço.' },
    { t: 'O comprador quer eliminar um concorrente, e o valor não importa.', d: 'Pode haver esse motivo, mas o enunciado não indica, e a diferença se explica sem ele.', c: 'Supor uma intenção escondida impediria de entender uma situação muito comum.' }],
  comp_txt: 'A criação de valor, da unidade 1.1, nem sempre passa por itens que a contabilidade registra.',
  principio: 'O balanço mostra o que foi possível medir. O valor inclui o que ainda vai acontecer.' }
]});
