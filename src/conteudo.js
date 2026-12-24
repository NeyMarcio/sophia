/* Conteúdo da SOPHIA. Separado do funcionamento (app.js): para acrescentar uma unidade, basta incluir outro objeto em "unidades". */
const sorteia = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const reais = n => (n < 0 ? '− ' : '') + 'R$ ' + Math.abs(n).toLocaleString('pt-BR', Number.isInteger(n) ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const CONTEUDO = {
competencias: {
  estrategia: 'Estratégia e visão sistêmica', financeiro: 'Raciocínio financeiro', mercado: 'Mercado e clientes',
  operacoes: 'Operações e execução', pessoas: 'Pessoas e liderança', analise: 'Análise e decisão', comunicacao: 'Comunicação e argumentação'
},
modulos: [
  { n: 1, t: 'Fundamentos e decisão', u: ['O que é uma organização e como ela cria valor', 'Modelos de negócio e stakeholders', 'Decisão, evidências e vieses', 'Ética e governança'] },
  { n: 2, t: 'Bases quantitativas e econômicas', u: ['Microeconomia para negócios', 'Juros, inflação e câmbio', 'Valor do dinheiro no tempo', 'Estatística essencial'] },
  { n: 3, t: 'Contabilidade e custos', u: ['Balanço e DRE', 'Fluxo de caixa e competência', 'Custos e margem de contribuição', 'Ponto de equilíbrio e preços'] },
  { n: 4, t: 'Finanças', u: ['Capital de giro', 'Liquidez, rentabilidade e endividamento', 'Orçamento e projeções', 'Investimentos e custo de capital', 'Fluxo de caixa de projetos', 'Risco e valor de uma empresa', 'Quanto custa o dinheiro', 'Escolher entre projetos'] },
  { n: 5, t: 'Mercado', u: ['Pesquisa', 'Segmentação e comportamento', 'Dimensionamento', 'Concorrência', 'Planejar e ler uma pesquisa', 'Questionário e trabalho de campo', 'Pesquisa qualitativa'] },
  { n: 6, t: 'Estratégia', u: ['Análise do ambiente', 'Recursos e vantagem competitiva', 'Opções de crescimento', 'Execução e indicadores', 'Escala, escopo e fazer ou comprar', 'Valor público'] },
  { n: 7, t: 'Marketing e vendas', u: ['Posicionamento e proposta de valor', 'Mix e canais', 'Funil, aquisição e retenção', 'Negociação e economia por cliente', 'Marcas, serviços e experiência', 'Estratégias de preço', 'Comunicação e propaganda', 'Equipe de vendas e clientes empresariais', 'Novos produtos e ciclo de vida', 'Plano e controle de marketing'] },
  { n: 8, t: 'Operações', u: ['Processos', 'Gargalos e produtividade', 'Estoques e logística', 'Qualidade e causa-raiz'] },
  { n: 9, t: 'Pessoas', u: ['Liderança e equipes', 'Cultura e estrutura', 'Desempenho', 'Gestão de mudanças'] },
  { n: 10, t: 'Novos negócios e solução de problemas', u: ['Validação de oportunidades', 'Plano de negócio e entrada no mercado', 'Diagnóstico e estruturação de problemas', 'Recomendação e implementação'] }
],
glossario: [
  ['Atividade de apoio', 'Atividade que dá condições para as outras funcionarem, como contratar pessoas, comprar recursos ou manter sistemas.'],
  ['Atividade primária', 'Atividade ligada diretamente a produzir, vender, entregar ou dar assistência ao que a organização oferece.'],
  ['Cadeia de valor', 'Forma de enxergar a organização como um conjunto de atividades ligadas, para entender onde surgem o valor e os custos.'],
  ['Custo', 'Neste ponto do estudo, tudo o que a organização precisa gastar para oferecer uma unidade do produto ou serviço.'],
  ['Disposição a pagar', 'O máximo que uma pessoa aceitaria pagar antes de preferir ficar sem o produto ou escolher outra opção.'],
  ['Organização', 'Grupo de pessoas que coordena atividades e recursos para alcançar um propósito comum.'],
  ['Preço', 'O que o cliente de fato paga. Define como o valor criado é dividido entre cliente e organização.'],
  ['Valor criado', 'Diferença entre a disposição do cliente a pagar e o custo de oferecer o produto ou serviço.']
],
unidades: [{
id: '1.1', titulo: 'O que é uma organização e como ela cria valor', modulo: 1, revisado: '24/12/2026',
objetivos: ['Reconhecer uma organização e o que a mantém unida.', 'Diferenciar valor, preço e custo.', 'Usar a cadeia de valor para encontrar onde uma mudança produz efeito.'],
abertura: {
  enunciado: 'A Padaria Aurora vende um pão artesanal por R$ 14. Cada pão custa R$ 9 para ser feito. A dona só pode fazer uma mudança agora. Qual você escolheria?',
  ops: [
    { t: 'Usar uma farinha mais barata e economizar R$ 1 por pão.', r: 'A padaria passaria a ganhar R$ 6 por pão, em vez de R$ 5. Mas o ganho do cliente cairia pela metade, de R$ 6 para R$ 3. O valor total diminui de R$ 11 para R$ 9: a economia é menor do que a perda de qualidade percebida.' },
    { t: 'Assar pequenas fornadas o dia todo, gastando R$ 1,50 a mais por pão.', r: 'O valor total sobe de R$ 11 para R$ 13,50. Porém, se o preço continuar em R$ 14, a padaria ganha menos por pão. A escolha cria mais valor, mas precisa vir acompanhada de uma decisão sobre preço.' },
    { t: 'Aumentar o preço para R$ 16, sem mudar mais nada.', r: 'A padaria ganharia R$ 7 por pão, mas o valor total continuaria em R$ 11. Os R$ 2 a mais saem do ganho do cliente. Isso pode funcionar, mas é dividir de outro jeito, não criar.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `
<p>Tente resolver antes de ler a teoria. Não vale ponto: o objetivo é descobrir como você pensa hoje, para comparar no fim.</p>
<!--ABERTURA-->` },
{ id: 'organizacao', t: 'O que é uma organização', h: `
<p>Dez pessoas esperando um ônibus têm algo em comum, mas não formam uma organização. Se elas combinarem dividir um transporte, escolherem quem recolhe o dinheiro e definirem um horário, a situação muda. Agora existem propósito, papéis e coordenação.</p>
<p>Uma <strong>organização</strong> é um grupo de pessoas que coordena atividades e recursos para alcançar um propósito comum. Quatro elementos ajudam a reconhecê-la:</p>
<ul>
<li><strong>Propósito:</strong> o resultado que justifica o esforço conjunto.</li>
<li><strong>Pessoas:</strong> quem participa e o que se espera de cada um.</li>
<li><strong>Coordenação:</strong> os combinados que fazem o trabalho de um se encaixar no do outro.</li>
<li><strong>Recursos:</strong> dinheiro, equipamentos, conhecimento, tempo e reputação.</li>
</ul>
<p>Uma empresa é uma organização, mas nem toda organização é uma empresa. Hospitais públicos, escolas, cooperativas e associações de bairro também são. O lucro é um objetivo possível, não o que define o conceito.</p>
<h3>Por que não fazer tudo sozinho?</h3>
<p>Porque dividir o trabalho permite que cada pessoa se especialize e que o grupo faça algo que ninguém faria sozinho. Isso tem um preço: quanto mais dividido o trabalho, maior o esforço para coordenar. Muitos problemas de uma organização não estão dentro de uma tarefa, e sim <strong>na passagem de uma tarefa para outra</strong>.</p>
<p class="pense"><strong>Pense:</strong> na última vez que um serviço falhou com você, o erro foi de uma pessoa ou da passagem entre pessoas?</p>` },
{ id: 'valor', t: 'Valor, preço e custo', h: `
<p>No dia a dia, usamos "valor" e "preço" como sinônimos. Para decidir bem, é preciso separá-los.</p>
<ul>
<li><strong>Disposição a pagar:</strong> o máximo que o cliente aceitaria pagar. Reflete o quanto aquilo vale para ele, diante das outras opções que tem.</li>
<li><strong>Preço:</strong> o que ele paga de fato.</li>
<li><strong>Custo:</strong> o que a organização gasta para oferecer aquilo.</li>
</ul>
<p>Suponha que um cliente pagaria até R$ 20 por um pão. O preço é R$ 14 e o custo é R$ 9.</p>
<div class="barra" role="img" aria-label="Dos 20 reais de disposição a pagar, 9 são custo, 5 ficam com a padaria e 6 são o ganho do cliente.">
<div style="flex:9" class="b-custo"><b>R$ 9</b><span>Custo</span></div><div style="flex:5" class="b-org"><b>R$ 5</b><span>Padaria</span></div><div style="flex:6" class="b-cli"><b>R$ 6</b><span>Cliente</span></div></div>
<div class="conta"><p><strong>Valor criado</strong> = disposição a pagar − custo = 20 − 9 = <strong>R$ 11</strong></p>
<p><strong>Ganho do cliente</strong> = disposição a pagar − preço = 20 − 14 = <strong>R$ 6</strong></p>
<p><strong>Ganho da organização</strong> = preço − custo = 14 − 9 = <strong>R$ 5</strong></p></div>
<p>Repare que o preço não aparece na primeira conta. Ele <strong>divide</strong> o valor, mas não o cria. Há somente dois caminhos para criar mais valor: aumentar o quanto aquilo vale para o cliente ou reduzir o custo. Às vezes um puxa o outro: melhorar o produto pode custar mais. Vale a pena quando o cliente valoriza a melhora mais do que ela custa.</p>
<h3>E quando ninguém paga?</h3>
<p>Uma biblioteca pública não cobra do leitor. Mesmo assim, cria valor se o benefício para as pessoas for maior do que os recursos usados. Muda a forma de medir: em vez do preço, observam-se resultados ligados ao propósito, como pessoas atendidas e aprendizado.</p>` },
{ id: 'cadeia', t: 'A cadeia de valor', h: `
<p>Dizer que "a padaria cria valor" ainda é vago. Em 1985, Michael Porter propôs examinar a organização como um conjunto de atividades. É a <strong>cadeia de valor</strong>.</p>
<p>As <strong>atividades primárias</strong> lidam diretamente com o produto ou serviço:</p>
<table><thead><tr><th>Atividade</th><th>Na padaria</th></tr></thead><tbody>
<tr><td>Logística de entrada</td><td>Receber e guardar a farinha</td></tr>
<tr><td>Operações</td><td>Preparar e assar os pães</td></tr>
<tr><td>Logística de saída</td><td>Levar os pães ao balcão ou à casa do cliente</td></tr>
<tr><td>Marketing e vendas</td><td>Divulgar, atender e vender</td></tr>
<tr><td>Serviço</td><td>Resolver reclamações e orientar sobre conservação</td></tr></tbody></table>
<p>As <strong>atividades de apoio</strong> dão condições para as primárias: infraestrutura administrativa, gestão de pessoas, tecnologia e compras.</p>
<p>"Apoio" não significa "menos importante". Se a padaria contrata mal seus padeiros, todas as atividades primárias sofrem.</p>
<h3>Como usar</h3>
<ol><li>Liste as atividades que a organização realiza.</li><li>Pergunte de cada uma: ela aumenta o quanto o cliente valoriza ou só gera custo?</li><li>Observe as ligações. Uma mudança em compras pode afetar operações, vendas e reclamações.</li></ol>
<p>O terceiro passo é o mais esquecido. Economizar em uma atividade pode custar mais em outra.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>Voltemos à Padaria Aurora. Preço de R$ 14, custo de R$ 9. A dona conversou com clientes e estimou que eles pagariam até R$ 20. Os números a seguir são estimativas criadas para este exemplo.</p>
<table><thead><tr><th>Opção</th><th>Disposição a pagar</th><th>Custo</th><th>Preço</th><th>Valor criado</th><th>Cliente</th><th>Padaria</th></tr></thead><tbody>
<tr><td>Hoje</td><td>20,00</td><td>9,00</td><td>14,00</td><td>11,00</td><td>6,00</td><td>5,00</td></tr>
<tr><td>Farinha barata</td><td>17,00</td><td>8,00</td><td>14,00</td><td>9,00</td><td>3,00</td><td>6,00</td></tr>
<tr><td>Pequenas fornadas</td><td>24,00</td><td>10,50</td><td>14,00</td><td>13,50</td><td>10,00</td><td>3,50</td></tr>
<tr><td>Pequenas fornadas, novo preço</td><td>24,00</td><td>10,50</td><td>15,50</td><td>13,50</td><td>8,50</td><td>5,00</td></tr>
<tr><td>Só aumentar o preço</td><td>20,00</td><td>9,00</td><td>16,00</td><td>11,00</td><td>4,00</td><td>7,00</td></tr></tbody></table>
<h3>O raciocínio</h3>
<ol>
<li><strong>Quem cria valor?</strong> Só as pequenas fornadas aumentam o total.</li>
<li><strong>Quem fica com ele?</strong> Sem mudar o preço, só o cliente. A padaria passa a ganhar menos por pão.</li>
<li><strong>Dá para os dois ganharem?</strong> Com o preço a R$ 15,50, a padaria mantém seus R$ 5 e o cliente ganha mais do que antes. Qualquer preço entre R$ 15,50 e R$ 18 deixa cada lado igual ou melhor do que hoje.</li>
<li><strong>O que falta saber?</strong> A quantidade vendida. A conta é por pão. Ganhar R$ 7 em 50 pães rende menos do que ganhar R$ 5 em 100.</li>
</ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>A disposição a pagar é uma estimativa.</strong> O que as pessoas dizem que pagariam pode ser diferente do que pagam. Sempre que possível, teste em pequena escala.</li>
<li><strong>Clientes são diferentes.</strong> O pão quente pode valer muito para quem passa cedo e quase nada para quem congela.</li>
<li><strong>Nem todo efeito aparece na conta.</strong> Um produto pode ser bom para quem compra e vende, mas poluir o bairro. O cálculo entre os dois não mostra o prejuízo de terceiros.</li>
<li><strong>A cadeia de valor é um mapa, não a realidade.</strong> Em um serviço digital, por exemplo, algumas atividades se misturam. Adapte as categorias em vez de forçar o encaixe.</li>
</ul>
<h3>Erros frequentes</h3>
<ul>
<li>Achar que preço alto prova que há muito valor.</li>
<li>Achar que vender mais é sempre criar mais valor.</li>
<li>Cortar uma despesa olhando só para ela, sem ver as atividades ligadas.</li>
<li>Tratar atividade de apoio como dispensável.</li>
</ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Antes de ler, tente responder em voz alta: o que é uma organização? O que o preço faz com o valor? Para que serve a cadeia de valor?</p>
<details><summary>Conferir</summary><ul>
<li>Uma organização coordena pessoas e recursos em torno de um propósito.</li>
<li>Valor criado é a disposição a pagar menos o custo. O preço divide esse valor.</li>
<li>A cadeia de valor mostra em quais atividades o valor e o custo surgem, e como uma afeta a outra.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Modelos de negócio (1.2):</strong> como uma organização cria, entrega e captura valor de forma repetida.</li>
<li><strong>Decisão e evidências (1.3):</strong> como testar se o cliente valoriza mesmo a mudança.</li>
<li><strong>Custos (3.3):</strong> o que "custo" inclui de verdade.</li>
<li><strong>Vantagem competitiva (6.2):</strong> por que uma organização cria mais valor do que outra.</li>
<li><strong>Processos (8.1):</strong> como melhorar a passagem entre atividades.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>PORTER, Michael E. <em>Competitive Advantage: Creating and Sustaining Superior Performance</em>. New York: Free Press, 1985. Origem da cadeia de valor.</li>
<li>BRANDENBURGER, Adam M.; STUART, Harborne W. Value-based Business Strategy. <em>Journal of Economics &amp; Management Strategy</em>, v. 5, n. 1, p. 5-24, 1996. Define o valor criado; é um texto avançado. Lá, o custo é o de oportunidade do fornecedor. Aqui, usamos uma versão simplificada.</li>
<li>OPENSTAX. <em>Principles of Management</em>. Livro gratuito, em inglês: openstax.org.</li></ul>` }
],
exercicios: [
{ id: '1.1-01', tipo: 'escolha', comp: 'pessoas', secao: 'organizacao',
  enunciado: 'Qual destas situações descreve melhor uma organização?',
  dica: 'Procure propósito comum e, principalmente, coordenação entre as pessoas.',
  ops: [
    { t: 'Moradores que revezam o cuidado de uma horta.', forte: 1, d: 'Há propósito, papéis e coordenação. Não ter lucro, sede ou registro não impede que seja uma organização.', c: 'Se o revezamento falhar, a horta sofre. O resultado depende do encaixe entre as pessoas.' },
    { t: 'Torcedores de um time que assistem ao jogo no mesmo bar.', d: 'Eles têm um interesse em comum, mas ninguém depende da tarefa do outro.', c: 'Se metade for embora, o jogo continua igual para os demais. Falta coordenação.' },
    { t: 'Clientes que compram todos os dias no mesmo supermercado.', d: 'O supermercado é uma organização. O conjunto de clientes, não.', c: 'Cada cliente decide sozinho e busca o próprio objetivo. Não há papéis combinados entre eles.' },
    { t: 'Um prédio comercial moderno, com várias salas equipadas.', d: 'O prédio e os equipamentos são recursos. Recursos não se coordenam sozinhos.', c: 'Confundir a organização com sua estrutura física leva a investir em espaço quando o problema é de coordenação.' }],
  comp_txt: 'A horta é a única opção em que o trabalho de uma pessoa precisa se encaixar no de outra para chegar a um propósito comum.',
  principio: 'O que forma uma organização é a coordenação em torno de um propósito, não o tamanho, o lucro ou o prédio.' },
{ id: '1.1-02', tipo: 'escolha', comp: 'financeiro', secao: 'valor',
  enunciado: 'Uma loja subiu o preço de uma mochila de R$ 150 para R$ 180, sem mudar o produto. As vendas ficaram iguais. O gerente disse: "Criamos mais valor". Qual é a melhor avaliação?',
  dica: 'Escreva a fórmula do valor criado. O preço aparece nela?',
  ops: [
    { t: 'Ele tem razão, porque a loja passou a ganhar mais por mochila.', d: 'A loja realmente ganha mais. O erro é concluir que o total aumentou.', c: 'Confundir os dois leva a repetir aumentos até o cliente perceber que não vale mais a pena.' },
    { t: 'Ele se enganou: a loja ficou com uma parte maior do valor.', forte: 1, d: 'Produto e custo não mudaram, então o valor criado por mochila é o mesmo. O que mudou foi a divisão.', c: 'Os R$ 30 saíram do ganho do cliente. O aumento pode ser uma boa decisão, mas deixa menos folga diante dos concorrentes.' },
    { t: 'Ele se enganou: aumentar o preço sempre destrói valor.', d: 'Você percebeu que há um engano, mas exagerou a conclusão. As vendas não caíram.', c: 'Haveria perda de valor total se clientes que se beneficiariam da compra desistissem dela. Não foi o caso.' },
    { t: 'Ele tem razão, porque os clientes provaram que a mochila vale R$ 180.', d: 'As compras indicam que ela vale pelo menos R$ 180 para eles. Mas já podia valer isso quando custava R$ 150.', c: 'O preço novo revelou uma informação sobre os clientes. Não tornou a mochila melhor.' }],
  comp_txt: 'A resposta mais forte separa criar de dividir. As outras tomam o preço como medida do valor.',
  principio: 'O preço divide o valor criado. Para aumentá-lo, é preciso mudar o benefício ou o custo.' },
{ id: '1.1-03', tipo: 'calculo', comp: 'financeiro', secao: 'valor',
  gera() { const c = sorteia(8, 20), a = sorteia(3, 9); let b = sorteia(2, 10); if (b === a) b++; return { c, p: c + a, v: c + a + b }; },
  enunciado: v => `Um cliente pagaria até ${reais(v.v)} por um lanche. O preço é ${reais(v.p)} e o custo é ${reais(v.c)}. Quanto valor é criado por lanche?`,
  resposta: v => v.v - v.c, dica: 'Some o que fica com o cliente e o que fica com a lanchonete.',
  erros: [[v => v.v - v.p, 'Esse é só o ganho do cliente. Falta a parte que fica com a lanchonete.'], [v => v.p - v.c, 'Esse é só o ganho da lanchonete. Falta a parte que fica com o cliente.'], [v => v.v, 'Essa é a disposição a pagar. Ainda é preciso descontar o custo.']],
  resolucao: v => `Valor criado = disposição a pagar − custo = ${v.v} − ${v.c} = <strong>${reais(v.v - v.c)}</strong>. Dele, ${reais(v.v - v.p)} ficam com o cliente e ${reais(v.p - v.c)} com a lanchonete.`,
  principio: 'O valor criado é o todo. Os ganhos do cliente e da organização são as partes.' },
{ id: '1.1-04', tipo: 'calculo', comp: 'financeiro', secao: 'demonstracao',
  gera() { const c = sorteia(20, 40), g = sorteia(12, 20), x = sorteia(3, 6); let y = x + sorteia(3, 8); if (y === 2 * x) y++; return { c, p: c + g, v: c + g + sorteia(10, 20), x, y }; },
  enunciado: v => `Uma lavanderia cobra ${reais(v.p)} por cesto, com custo de ${reais(v.c)}. Ela passa a entregar em casa. O custo sobe ${reais(v.x)} por cesto e o cliente passaria a pagar até ${reais(v.y)} a mais. O preço não muda. Qual é o novo ganho da lavanderia por cesto?`,
  resposta: v => v.p - v.c - v.x, dica: 'O ganho da organização depende do preço e do custo. Qual deles mudou?',
  erros: [[v => v.p - v.c, 'Esse era o ganho antes da entrega. O custo aumentou.'], [v => v.p - v.c + v.y - v.x, 'Você somou o aumento da disposição a pagar. Como o preço não mudou, a lavanderia não recebe essa parte.'], [v => v.p - v.c + v.x, 'O custo subiu, então ele reduz o ganho em vez de aumentar.'], [v => v.p - v.c + v.y, 'O aumento da disposição a pagar não entra no caixa se o preço não muda. E falta descontar o novo custo.']],
  resolucao: v => `Ganho = preço − novo custo = ${v.p} − ${v.c + v.x} = <strong>${reais(v.p - v.c - v.x)}</strong>. A entrega criou ${reais(v.y - v.x)} a mais de valor por cesto, mas, com o preço igual, todo o benefício foi para o cliente. Ainda pode valer a pena se atrair mais clientes.`,
  principio: 'Criar valor e ficar com parte dele são duas decisões diferentes.' },
{ id: '1.1-05', tipo: 'escolha', comp: 'operacoes', secao: 'cadeia',
  enunciado: 'Em uma empresa de entregas, qual destas é uma atividade de apoio?',
  dica: 'Qual delas prepara a empresa para entregar bem, sem lidar com uma encomenda específica?',
  ops: [
    { t: 'Levar as encomendas até a casa dos clientes.', d: 'Essa é a própria essência do serviço. É uma atividade primária.', c: 'Em uma fábrica, entregar seria a logística de saída. Aqui, é a operação principal.' },
    { t: 'Treinar os motoristas em direção segura.', forte: 1, d: 'Treinar faz parte da gestão de pessoas, que dá suporte a várias atividades primárias.', c: 'Um bom treinamento pode reduzir acidentes, atrasos e reclamações. O efeito aparece em outras atividades.' },
    { t: 'Resolver a reclamação de um pacote danificado.', d: 'Atender depois da venda é serviço, uma das atividades primárias.', c: 'Ela parece secundária por vir no fim, mas lida diretamente com o que o cliente recebeu.' },
    { t: 'Vender contratos de entrega para lojas.', d: 'Marketing e vendas são atividades primárias no modelo de Porter.', c: 'Sem vender, a empresa não tem o que entregar. A ligação com o serviço é direta.' }],
  comp_txt: 'O treinamento é o único item que não trata de uma encomenda ou cliente específico, mas melhora a capacidade de atender todos.',
  principio: 'Atividades de apoio agem por meio das primárias. Por isso, seu efeito costuma aparecer em outro lugar.' },
{ id: '1.1-06', tipo: 'ordem', comp: 'analise', secao: 'cadeia',
  enunciado: 'Uma livraria recebe reclamações de atraso nas entregas. Coloque as ações na ordem mais sensata, da primeira à última.',
  dica: 'Primeiro confirme o problema. Só depois procure onde, por que e como resolver.',
  itens: [['Medir quantas entregas atrasam e de quanto é o atraso.', 'Reclamações indicam um problema, mas não seu tamanho.'], ['Descobrir em qual atividade o tempo é perdido.', 'O atraso pode surgir na compra, na separação ou no transporte.'], ['Investigar a causa dentro dessa atividade.', 'Saber onde ocorre ainda não explica por que ocorre.'], ['Testar uma mudança em parte dos pedidos.', 'Um teste pequeno custa menos do que errar em toda a operação.'], ['Comparar os resultados e decidir se amplia a mudança.', 'Sem comparação, não há como saber se o teste funcionou.']],
  principio: 'Confirmar, localizar, explicar, testar e comparar. Pular etapas é como receitar o remédio antes do exame.' },
{ id: '1.1-07', tipo: 'escolha', comp: 'analise', secao: 'demonstracao',
  enunciado: 'Um relatório de uma escola de idiomas informa: em junho, havia 240 alunos; todos pagam R$ 300 por mês, sem descontos ou atrasos; a receita de mensalidades foi de R$ 66 mil. O que você faria primeiro?',
  dica: 'Multiplique o número de alunos pela mensalidade.',
  ops: [
    { t: 'Propor uma campanha para atrair mais alunos.', d: 'É uma solução antes do diagnóstico. Os dados ainda não são confiáveis.', c: 'A escola gastaria dinheiro sem saber se perde receita dos alunos que já tem.' },
    { t: 'Aumentar a mensalidade para melhorar a receita.', d: 'Pode até ser útil um dia, mas não explica o número que está errado.', c: 'Se houver falha de cobrança ou de registro, ela continuará depois do aumento.' },
    { t: 'Conferir os três dados nos registros.', forte: 1, d: '240 × R$ 300 = R$ 72 mil. Há uma diferença de R$ 6 mil, equivalente a 20 mensalidades.', c: 'Pelo menos um dos dados está errado. Só a conferência mostra qual: o número de alunos, a regra de pagamento ou a receita.' },
    { t: 'Concluir que 20 alunos deixaram de pagar.', d: 'Você achou a diferença certa, mas escolheu uma explicação cedo demais.', c: 'Também pode haver erro na contagem ou no registro. Cobrar 20 alunos sem conferir criaria um novo problema.' }],
  comp_txt: 'As outras opções aceitam os dados ou adivinham a causa. A conferência resolve primeiro a contradição.',
  principio: 'Quando números não combinam, a contradição é a primeira descoberta. Confira antes de explicar.' },
{ id: '1.1-08', tipo: 'escolha', comp: 'estrategia', secao: 'valor',
  enunciado: 'Um banco de sangue não cobra dos pacientes e não tem lucro. Ele cria valor?',
  dica: 'Compare o benefício gerado com os recursos usados, sem pensar em quem paga.',
  ops: [
    { t: 'Não, porque sem preço não é possível haver valor.', d: 'O preço divide o valor, mas não é condição para que ele exista.', c: 'Por essa lógica, uma vacina gratuita não valeria nada para quem a recebe.' },
    { t: 'Sim, se o benefício às pessoas superar os recursos usados.', forte: 1, d: 'A ideia é a mesma de uma empresa. Muda a forma de medir, que passa por vidas atendidas, segurança e disponibilidade.', c: 'Isso permite perguntar se o banco usa bem seus recursos, mesmo sem olhar para o lucro.' },
    { t: 'Sim, porque toda organização sem lucro cria valor.', d: 'A conclusão sobre o banco de sangue pode estar certa, mas o motivo não. Boa intenção não garante bom resultado.', c: 'Aceitar isso impediria de avaliar desperdícios em organizações sociais e públicas.' },
    { t: 'Só se ele terminar cada ano com mais dinheiro do que começou.', d: 'Equilibrar as contas é importante para continuar existindo, mas é outra questão.', c: 'Poderia sobrar dinheiro justamente porque o banco atendeu menos pessoas.' }],
  comp_txt: 'A resposta mais forte mantém um critério que permite dizer sim ou não. As demais usam o preço, a intenção ou o saldo como atalho.',
  principio: 'Valor depende do benefício e dos recursos usados, não de haver cobrança.' },
{ id: '1.1-09', tipo: 'escolha', comp: 'estrategia', secao: 'limites',
  enunciado: 'Um hotel gasta R$ 18 por hóspede com o café da manhã, incluído na diária. Uma contagem mostra que só 1 em cada 5 hóspedes toma o café. O que recomendar?',
  dica: 'Quem não usa pode valorizar algo diferente de quem usa. Como descobrir sem arriscar tudo?',
  ops: [
    { t: 'Eliminar o café, já que a maioria não usa.', d: 'A baixa utilização é um bom sinal de alerta, mas não mostra o quanto o café pesa para quem usa.', c: 'Se esses hóspedes escolhem o hotel pelo café, a economia pode custar várias diárias.' },
    { t: 'Manter o café, porque ele sempre foi um diferencial importante do hotel.', d: 'Pode ser verdade, mas "sempre foi" não é evidência. Os dados sugerem reavaliar.', c: 'O hotel pode continuar pagando por algo que poucos valorizam.' },
    { t: 'Testar diárias com e sem café e comparar reservas e ganhos.', forte: 1, d: 'O teste revela quem valoriza o café e quanto pagaria por ele.', c: 'O hotel aprende com risco limitado. Precisa comparar períodos parecidos, pois feriados e estações mudam as reservas.' },
    { t: 'Melhorar o café para que mais hóspedes queiram usá-lo.', d: 'Supõe que o problema é a qualidade. Os hóspedes podem apenas sair cedo.', c: 'O custo subiria antes de haver qualquer sinal de que a mudança resolve.' }],
  comp_txt: 'As outras três decidem com base em uma suposição. O teste transforma a suposição em pergunta.',
  principio: 'Usar pouco não é o mesmo que valorizar pouco. Quando faltam evidências e a mudança pode ser revertida, teste.' },
{ id: '1.1-10', tipo: 'escrita', comp: 'comunicacao', secao: 'cadeia',
  enunciado: 'Escolha uma organização que você conhece bem. Explique para quem ela cria valor, qual atividade mais contribui para isso e o que aconteceria se essa atividade piorasse.',
  referencia: 'Exemplo: a biblioteca do meu bairro cria valor para estudantes que não têm um lugar silencioso em casa. A atividade que mais contribui não é o empréstimo de livros, e sim manter o salão aberto e organizado à noite. Se o horário fosse reduzido, o gasto cairia, mas os estudantes que trabalham durante o dia perderiam o principal benefício. Eu confirmaria isso contando os visitantes por horário e perguntando por que vão até lá.',
  criterios: ['Disse para quem o valor é criado, sem responder "para todos".', 'Apontou uma atividade concreta, não uma qualidade como "bom atendimento".', 'Explicou a ligação entre a atividade e o benefício.', 'Descreveu uma consequência da piora.', 'Indicou o que não sabe ou como verificaria.'],
  principio: 'Uma boa explicação permite que alguém discorde de um ponto específico.' },
{ id: '1.1-O1', oraculo: 1, tipo: 'escolha', comp: 'financeiro', secao: 'valor',
  enunciado: 'Um aplicativo de caronas cobra R$ 10 por viagem, que custa R$ 12 para ser oferecida. Os passageiros pagariam até R$ 15. As viagens cresceram 40%. Qual leitura é a mais completa?',
  dica: 'Calcule separadamente o valor criado, o ganho do passageiro e o ganho do aplicativo.',
  ops: [
    { t: 'O negócio vai bem, pois a procura cresce rapidamente.', d: 'A procura cresce em parte porque o preço está abaixo do custo.', c: 'Com R$ 2 de perda por viagem, crescer 40% também aumenta a perda total em 40%.' },
    { t: 'O serviço destrói valor, pois o aplicativo perde dinheiro.', d: 'O aplicativo perde R$ 2, mas o passageiro ganha R$ 5. O total é positivo: R$ 3.', c: 'Encerrar o serviço por esse motivo eliminaria algo que pode dar certo com outro preço.' },
    { t: 'O serviço cria valor, mas o aplicativo não fica com nenhuma parte.', forte: 1, d: 'Valor criado: 15 − 12 = R$ 3. Passageiro: 15 − 10 = R$ 5. Aplicativo: 10 − 12 = − R$ 2.', c: 'Um preço entre R$ 12 e R$ 15 poderia servir aos dois. Falta saber quantos passageiros continuariam.' },
    { t: 'O preço deve subir para R$ 15, o máximo que os passageiros pagariam.', d: 'O raciocínio usa o limite certo, mas deixa o passageiro sem ganho algum.', c: 'Com ganho zero, qualquer alternativa um pouco melhor leva o passageiro embora.' }],
  comp_txt: 'A melhor leitura distingue o valor criado de quem fica com ele. Crescimento e prejuízo, sozinhos, contam só metade.',
  principio: 'Um serviço pode ser útil e insustentável ao mesmo tempo.' },
{ id: '1.1-O2', oraculo: 1, tipo: 'calculo', comp: 'mercado', secao: 'demonstracao',
  gera() { const c = sorteia(20, 35), p = c + sorteia(10, 18), x = sorteia(2, 6); let y = x + sorteia(2, 7); if (y === 2 * x) y++; return { c, p, v: p + sorteia(9, 20), x, y }; },
  enunciado: v => `Uma floricultura vende um buquê por ${reais(v.p)}, com custo de ${reais(v.c)}. O cliente pagaria até ${reais(v.v)}. Com flores mais duráveis, o custo sobe ${reais(v.x)} e o cliente passaria a pagar até ${reais(v.y)} a mais. Qual é o maior preço que mantém o ganho do cliente igual ao de hoje?`,
  resposta: v => v.p + v.y, dica: 'Ganho do cliente = disposição a pagar − preço. Se a primeira sobe, quanto o preço pode subir para a diferença não mudar?',
  erros: [[v => v.p + v.x, 'Esse preço mantém o ganho da floricultura, não o do cliente. É o menor aumento que ela precisaria, não o maior possível.'], [v => v.v + v.y, 'Nesse preço, o cliente pagaria tudo o que o buquê vale para ele e ficaria sem ganho.'], [v => v.p, 'Mantendo o preço, o ganho do cliente aumentaria. A pergunta pede que fique igual.'], [v => v.p + v.y - v.x, 'Você descontou o aumento do custo. Ele afeta a floricultura, mas não o ganho do cliente.']],
  resolucao: v => `O cliente valoriza ${reais(v.y)} a mais, então o preço pode subir até ${v.p} + ${v.y} = <strong>${reais(v.p + v.y)}</strong>. Entre ${reais(v.p + v.x)} e ${reais(v.p + v.y)}, nenhum dos dois fica pior do que hoje.`,
  principio: 'O custo indica o menor preço que interessa à organização. O valor para o cliente indica o maior.' },
{ id: '1.1-O3', oraculo: 1, tipo: 'escolha', comp: 'operacoes', secao: 'cadeia',
  enunciado: 'Uma clínica pretende terceirizar a recepção. O argumento é: "Recepção é só apoio, não é a nossa atividade principal". O que verificar antes de decidir?',
  dica: 'Esqueça o nome da atividade. Com quais outras ela se liga?',
  ops: [
    { t: 'Se a terceirização custa menos do que a equipe atual.', d: 'O custo importa, mas sozinho repete o erro de olhar uma atividade isolada.', c: 'Uma economia na recepção pode aparecer depois como faltas, atrasos e pacientes perdidos.' },
    { t: 'Se outras clínicas da cidade já terceirizaram.', d: 'O exemplo de outras pode trazer aprendizado, mas elas podem ter pacientes e problemas diferentes.', c: 'Copiar a decisão sem conhecer o resultado é adotar também os erros.' },
    { t: 'Se o modelo de Porter classifica a recepção como apoio.', d: 'A classificação ajuda a organizar o raciocínio, mas não mede a importância.', c: 'O debate sobre o nome tomaria o lugar do debate sobre o efeito.' },
    { t: 'Como a recepção afeta os pacientes e as consultas.', forte: 1, d: 'A recepção marca horários, orienta o preparo e dá a primeira impressão. Suas ligações mostram o que está em risco.', c: 'Com isso, a clínica pode comparar custo e efeito, e até definir o que exigir de um fornecedor.' }],
  comp_txt: 'Só a última opção examina as ligações entre atividades. As demais usam custo, imitação ou rótulo.',
  principio: 'O nome da atividade não diz quanto ela importa. Suas ligações dizem.' },
{ id: '1.1-O4', oraculo: 1, tipo: 'escolha', comp: 'analise', secao: 'limites',
  enunciado: 'Um museu recebeu 30% mais visitantes depois de oferecer ônibus gratuito às escolas. O tempo médio de visita caiu de 70 para 25 minutos. O diretor concluiu que o museu cria mais valor. Qual é a melhor resposta?',
  dica: 'Qual é o propósito do museu? O número de visitantes mede isso?',
  ops: [
    { t: 'Concordar, pois mais pessoas estão sendo atendidas.', d: 'O alcance aumentou, e isso é relevante. Mas entrar no museu não é o mesmo que aproveitar a visita.', c: 'O museu pode passar a buscar quantidade e perder de vista o que queria provocar.' },
    { t: 'Discordar, pois o tempo menor prova que a visita piorou.', d: 'O tempo é um indício, não uma prova. Uma visita guiada curta pode ensinar mais do que uma longa e dispersa.', c: 'Encerrar o programa eliminaria o acesso de alunos que talvez nunca fossem ao museu.' },
    { t: 'Verificar o que os visitantes aproveitam e o custo.', forte: 1, d: 'Valor compara benefício e recursos. Os dois números atuais não medem nenhum deles por completo.', c: 'Separar escolas e demais visitantes também mostraria se o tempo caiu para todos ou só pela mudança de público.' },
    { t: 'Propor uma visita mínima de 60 minutos para as escolas.', d: 'Muda o indicador sem saber se ele representa o propósito.', c: 'O tempo médio subiria mesmo que os alunos ficassem apenas esperando.' }],
  comp_txt: 'As outras escolhem um dos dois números e o tratam como resposta. A mais forte pergunta o que eles deixam de mostrar.',
  principio: 'Um indicador fácil de contar pode não medir o propósito.' }
]
}]
};
