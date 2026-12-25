CONTEUDO.unidades.push({
id: '1.2', titulo: 'Modelos de negócio e stakeholders', modulo: 1, revisado: '24/12/2026',
objetivos: ['Explicar como uma organização cria, entrega e captura valor.', 'Encontrar partes de um modelo de negócio que não combinam entre si.', 'Identificar quem afeta e quem é afetado por uma decisão.'],
abertura: {
  enunciado: 'A oficina Roda Livre faz 100 consertos de bicicleta por mês, a R$ 80 cada. As peças custam R$ 30 por conserto e os gastos fixos são de R$ 4 mil. Sobram R$ 1 mil. Qual caminho você escolheria?',
  ops: [
    { t: 'Trocar os consertos avulsos por um plano mensal de R$ 40, com consertos incluídos.', r: 'Com 200 assinantes usando a oficina a cada dois meses, em média, sobraria o mesmo R$ 1 mil, com receita mais previsível. Mas, se o uso subir de 0,5 para 0,7 conserto por mês, o resultado vira um prejuízo de R$ 200. O plano aposta em quanto as pessoas vão usar.' },
    { t: 'Manter os consertos avulsos e gastar R$ 500 por mês em divulgação.', r: 'Se a divulgação trouxer 15 consertos, sobrariam R$ 1.250. Com menos de 10, ela não se paga. É a opção mais simples de testar, mas aposta em quantos clientes novos aparecem.' },
    { t: 'Cuidar de 60 bicicletas de entregadores, por R$ 60 cada ao mês.', r: 'Parece ótimo: são R$ 3.600 a mais de receita. Mas viriam 72 consertos extras e a oficina só consegue fazer 150 no total. Com outro mecânico, por R$ 2 mil, sobrariam R$ 440. A opção aposta em capacidade que a oficina ainda não tem.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Escolha antes de ler. Não há resposta certa aqui: cada caminho depende de uma suposição diferente. O objetivo da unidade é aprender a enxergá-la.</p><!--ABERTURA-->` },
{ id: 'modelo', t: 'O que é um modelo de negócio', h: `
<p>Duas empresas vendem café. A primeira vende pacotes no supermercado. A segunda vende uma máquina barata e ganha com as cápsulas compradas todo mês. O produto é parecido, mas o <strong>modelo de negócio</strong> não.</p>
<p>Um modelo de negócio descreve a lógica pela qual uma organização cria, entrega e captura valor. São três perguntas:</p>
<ul>
<li><strong>Criar:</strong> que problema resolve, e para quem?</li>
<li><strong>Entregar:</strong> como o benefício chega até a pessoa?</li>
<li><strong>Capturar:</strong> que parte do valor fica com a organização, e de que forma?</li>
</ul>
<p>Na unidade 1.1, você viu que criar valor e ficar com parte dele são coisas diferentes. O modelo de negócio é o arranjo que tenta fazer as duas acontecerem <strong>de forma repetida</strong>.</p>
<h3>Quem usa nem sempre é quem paga</h3>
<p>Em uma escola infantil, a criança usa e a família paga. Em um site gratuito, o leitor usa e o anunciante paga. Quando os papéis se separam, a organização precisa oferecer algo de valor para <strong>cada lado</strong>. Se os leitores forem embora, o anunciante também vai.</p>
<p class="pense"><strong>Pense:</strong> em um aplicativo gratuito que você usa, quem paga a conta? O que essa pessoa ou empresa recebe em troca?</p>` },
{ id: 'quadro', t: 'O quadro de modelo de negócio', h: `
<p>Alexander Osterwalder e Yves Pigneur organizaram o modelo em nove blocos. O nome original é <em>Business Model Canvas</em>. Eis os blocos, com o exemplo da oficina:</p>
<table><thead><tr><th>Bloco</th><th>Pergunta</th><th>Na oficina</th></tr></thead><tbody>
<tr><td>Segmentos de clientes</td><td>Para quem?</td><td>Quem pedala para o trabalho</td></tr>
<tr><td>Proposta de valor</td><td>Que benefício oferece?</td><td>Bicicleta pronta no mesmo dia</td></tr>
<tr><td>Canais</td><td>Como alcança e entrega?</td><td>Balcão e mensagens</td></tr>
<tr><td>Relacionamento</td><td>Como trata o cliente ao longo do tempo?</td><td>Lembrete de revisão</td></tr>
<tr><td>Fontes de receita</td><td>Como ganha?</td><td>Pagamento por conserto</td></tr>
<tr><td>Recursos principais</td><td>O que precisa ter?</td><td>Mecânico, ferramentas e peças</td></tr>
<tr><td>Atividades principais</td><td>O que precisa fazer bem?</td><td>Diagnosticar e consertar rápido</td></tr>
<tr><td>Parcerias</td><td>Quem ajuda de fora?</td><td>Distribuidor de peças</td></tr>
<tr><td>Estrutura de custos</td><td>O que mais pesa?</td><td>Aluguel, salário e peças</td></tr></tbody></table>
<h3>O valor está nas ligações</h3>
<p>Preencher os blocos é fácil. O trabalho começa ao ler o quadro inteiro e perguntar se as partes combinam. "Pronta no mesmo dia" exige ter peças em estoque. Isso aumenta o dinheiro parado e pede um bom acordo com o distribuidor. Uma promessa em um bloco cria exigências em outros.</p>` },
{ id: 'stakeholders', t: 'Stakeholders: quem afeta e é afetado', h: `
<p>Um modelo pode funcionar bem para a empresa e para o cliente e ainda assim fracassar porque alguém ficou fora da conta.</p>
<p><strong>Stakeholder</strong>, ou parte interessada, é qualquer pessoa ou grupo que pode afetar os objetivos de uma organização ou ser afetado por eles. A ideia ganhou força com R. Edward Freeman, em 1984. Inclui funcionários, clientes, fornecedores, sócios, vizinhos e governo.</p>
<p>Repare na segunda metade da definição. Quem só <strong>é afetado</strong> pode não ter voz nenhuma, e por isso é fácil de esquecer.</p>
<h3>A quem dar atenção primeiro?</h3>
<p>Mitchell, Agle e Wood sugeriram observar três características:</p>
<ul>
<li><strong>Poder:</strong> consegue influenciar a organização?</li>
<li><strong>Legitimidade:</strong> sua relação ou pedido é reconhecido como apropriado?</li>
<li><strong>Urgência:</strong> a questão não pode esperar?</li></ul>
<p>O modelo ajuda a entender quem <strong>costuma</strong> receber atenção. Não diz quem <strong>merece</strong>. Um grupo com pedido legítimo e urgente, mas sem poder, pode ser justamente o que exige mais cuidado.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>Vamos comparar os caminhos da Roda Livre. A oficina consegue fazer até 150 consertos por mês. Os números são mensais e foram criados para o exemplo.</p>
<table><thead><tr><th>Caminho</th><th>Receita</th><th>Peças</th><th>Fixos</th><th>Resultado</th></tr></thead><tbody>
<tr><td>Hoje: 100 consertos</td><td>8.000</td><td>3.000</td><td>4.000</td><td>1.000</td></tr>
<tr><td>Plano: 200 assinantes, 100 consertos</td><td>8.000</td><td>3.000</td><td>4.000</td><td>1.000</td></tr>
<tr><td>Plano: 200 assinantes, 140 consertos</td><td>8.000</td><td>4.200</td><td>4.000</td><td>−200</td></tr>
<tr><td>Divulgação: 115 consertos</td><td>9.200</td><td>3.450</td><td>4.500</td><td>1.250</td></tr>
<tr><td>Entregadores: 172 consertos, novo mecânico</td><td>11.600</td><td>5.160</td><td>6.000</td><td>440</td></tr></tbody></table>
<h3>O raciocínio</h3>
<ol>
<li><strong>Maior receita não é melhor resultado.</strong> O contrato com entregadores tem a maior receita e quase o menor resultado.</li>
<li><strong>Cada modelo troca um risco por outro.</strong> No conserto avulso, o risco é o movimento cair. No plano, é o uso subir.</li>
<li><strong>Qual é a suposição mais perigosa?</strong> No plano, o uso médio. Ele zera o resultado perto de 0,67 conserto por assinante. E há um detalhe: quem mais pedala tem mais motivos para assinar.</li>
<li><strong>Quem ficou fora da tabela?</strong> Os clientes atuais, que esperariam mais se a oficina aceitasse os entregadores sem contratar. E o mecânico, que receberia o trabalho extra.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>O quadro é uma fotografia.</strong> Não mostra concorrentes, mudanças no mercado nem a ordem em que as coisas precisam acontecer.</li>
<li><strong>Um quadro preenchido é um conjunto de hipóteses.</strong> Estar organizado não significa estar certo.</li>
<li><strong>Nem todo interesse pode ser atendido.</strong> Mapear stakeholders não elimina conflitos. Torna-os visíveis antes da decisão.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Responder "todo mundo" quando perguntam quem é o cliente.</li>
<li>Descrever o produto no lugar do benefício.</li>
<li>Copiar o modelo de outra empresa sem as condições que o faziam funcionar.</li>
<li>Listar só os stakeholders que podem reclamar.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Tente explicar em voz alta: quais são as três perguntas de um modelo de negócio? Por que ler as ligações entre os blocos? Quem é stakeholder?</p>
<details><summary>Conferir</summary><ul>
<li>Como a organização cria, entrega e captura valor.</li>
<li>Porque uma escolha em um bloco cria exigências nos outros.</li>
<li>Quem pode afetar a organização e também quem é afetado por ela, mesmo sem poder de reclamar.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Criação de valor (1.1):</strong> o modelo de negócio é o valor funcionando de forma repetida.</li>
<li><strong>Decisão e evidências (1.3):</strong> como testar a suposição mais perigosa.</li>
<li><strong>Ética e governança (1.4):</strong> o que devemos a quem é afetado e não tem poder.</li>
<li><strong>Ponto de equilíbrio (3.4):</strong> quantas vendas são necessárias para o modelo se pagar.</li>
<li><strong>Validação de oportunidades (10.1):</strong> como testar um modelo novo.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>OSTERWALDER, Alexander; PIGNEUR, Yves. <em>Business Model Generation</em>. Hoboken: Wiley, 2010. Origem do quadro.</li>
<li>FREEMAN, R. Edward. <em>Strategic Management: A Stakeholder Approach</em>. Boston: Pitman, 1984.</li>
<li>MITCHELL, Ronald K.; AGLE, Bradley R.; WOOD, Donna J. Toward a Theory of Stakeholder Identification and Salience. <em>Academy of Management Review</em>, v. 22, n. 4, p. 853-886, 1997.</li></ul>` }
],
exercicios: [
{ id: '1.2-01', tipo: 'escolha', comp: 'estrategia', secao: 'modelo',
  enunciado: 'Duas livrarias vendem os mesmos livros pelos mesmos preços. A primeira vive das vendas. A segunda quase não lucra com livros, mas ganha com cursos dados no espaço. O que mais as diferencia?',
  dica: 'Compare as três perguntas: criar, entregar e capturar. Onde está o dinheiro de cada uma?',
  ops: [
    { t: 'O produto, pois a segunda oferece cursos e a primeira não.', d: 'A oferta é mesmo diferente, mas isso descreve só o que está à venda, não como cada uma se sustenta.', c: 'A primeira poderia criar um curso e continuar dependendo dos livros. O produto mudaria, o modelo quase não.' },
    { t: 'O papel do livro: em uma, sustenta; na outra, atrai.', forte: 1, d: 'Na segunda, os livros trazem as pessoas que depois pagam pelos cursos. A captura de valor acontece em outro ponto.', c: 'Um desconto nos livros seria perigoso para a primeira e poderia ser útil para a segunda. A mesma ação muda de sentido conforme o modelo.' },
    { t: 'A eficiência, pois a segunda não consegue lucrar com livros.', d: 'Você tratou como defeito o que pode ser uma escolha.', c: 'Exigir lucro em cada item poderia levar a livraria a encolher a seção que traz os alunos.' },
    { t: 'O público, pois quem faz curso não costuma comprar livros.', d: 'O enunciado não informa isso. É uma suposição, e o contrário parece até mais provável.', c: 'Separar os públicos sem evidência esconderia a ligação que sustenta a segunda livraria.' }],
  comp_txt: 'A resposta mais forte explica como as partes trabalham juntas. As demais olham uma parte de cada vez.',
  principio: 'Para entender um modelo de negócio, pergunte qual é o papel de cada produto, não só quanto ele rende.' },
{ id: '1.2-02', tipo: 'escolha', comp: 'mercado', secao: 'modelo',
  enunciado: 'Uma plataforma de vagas é gratuita para estudantes. As empresas pagam para divulgar estágios. Ultimamente, algumas empresas publicam vagas falsas para formar cadastro. O diretor diz: "Quem paga é nosso cliente, não vamos incomodar". O que ele não percebeu?',
  dica: 'Por que as empresas pagam? O que elas compram, afinal?',
  ops: [
    { t: 'Que os estudantes também deveriam pagar para ter mais voz.', d: 'Pagamento não é a única razão para alguém importar em um modelo.', c: 'Cobrar tenderia a reduzir o número de estudantes e, com isso, o que atrai as empresas.' },
    { t: 'Que as empresas pagam pelo acesso a estudantes que confiam na plataforma.', forte: 1, d: 'Os dois lados dependem um do outro. A confiança dos estudantes é parte do que as empresas compram.', c: 'Se os estudantes desistirem, as empresas deixam de pagar. O silêncio de hoje protege a receita do mês e ameaça a do ano.' },
    { t: 'Que as empresas podem achar a plataforma cara e procurar outra.', d: 'Pode acontecer, mas não tem relação com o problema descrito.', c: 'Baixar o preço para as empresas não recuperaria a confiança dos estudantes.' },
    { t: 'Que vagas falsas são ruins, mas acabam fazendo parte de qualquer plataforma grande.', d: 'Algum abuso pode ser inevitável. Isso não explica o erro de tratá-lo como sem importância.', c: 'Aceitar como normal impede de medir o problema e perceber quando ele começa a afastar pessoas.' }],
  comp_txt: 'Só a resposta mais forte liga o comportamento de um lado ao que o outro lado compra.',
  principio: 'Quando quem usa não é quem paga, perder um lado é perder os dois.' },
{ id: '1.2-03', tipo: 'calculo', comp: 'financeiro', secao: 'demonstracao',
  gera() { return { n: sorteia(10, 20) * 10, p: sorteia(9, 14) * 5, u: sorteia(2, 3), c: sorteia(8, 12) }; },
  enunciado: v => `Uma lavanderia tem ${v.n} assinantes, que pagam ${reais(v.p)} por mês. Em média, cada um usa o serviço ${v.u} vezes por mês, e cada uso custa ${reais(v.c)}. Quanto sobra por mês, antes dos gastos fixos?`,
  resposta: v => v.n * (v.p - v.u * v.c), dica: 'Descubra primeiro quanto custa atender um assinante durante o mês inteiro.',
  erros: [[v => v.n * v.p, 'Essa é a receita. Falta descontar o custo de atender os assinantes.'], [v => v.n * (v.p - v.c), 'Você descontou um único uso por assinante. Eles usam o serviço mais vezes no mês.'], [v => v.p - v.u * v.c, 'Esse é o valor que sobra por assinante. Falta multiplicar pelo número de assinantes.']],
  resolucao: v => `Cada assinante custa ${v.u} × ${v.c} = ${reais(v.u * v.c)} por mês. Sobram ${v.p} − ${v.u * v.c} = ${reais(v.p - v.u * v.c)} por assinante. No total: ${v.n} × ${v.p - v.u * v.c} = <strong>${reais(v.n * (v.p - v.u * v.c))}</strong>. Com mais um uso por pessoa, sobrariam ${reais(v.n * (v.p - (v.u + 1) * v.c))}.`,
  principio: 'Em uma assinatura, a receita é fixa e o custo acompanha o uso. O risco mora na média de uso.' },
{ id: '1.2-04', tipo: 'escolha', comp: 'pessoas', secao: 'stakeholders',
  enunciado: 'Uma fábrica vai criar um turno da madrugada. A equipe do projeto listou os interessados: sócios, clientes e fornecedores. Qual pergunta melhora mais essa lista?',
  dica: 'A definição de stakeholder tem duas metades. A lista cobre qual delas?',
  ops: [
    { t: 'Qual desses três grupos traz mais dinheiro para a fábrica?', d: 'Ajuda a ordenar a lista, mas não revela quem está faltando nela.', c: 'A equipe aprofundaria a análise dos mesmos grupos e continuaria sem ver os outros.' },
    { t: 'Quem terá a vida alterada, mesmo sem poder decidir nada?', forte: 1, d: 'A pergunta traz os funcionários, suas famílias e os vizinhos, afetados por horários, barulho e transporte.', c: 'Descobrir cedo um problema de transporte ou ruído permite mudar o projeto. Depois, vira falta, reclamação ou processo.' },
    { t: 'Quem poderia tentar impedir a criação do turno?', d: 'É útil para prever resistência, mas só enxerga quem tem poder.', c: 'Quem sofre em silêncio ficaria de fora, e o problema apareceria mais tarde como cansaço e pedidos de demissão.' },
    { t: 'Como convencer os interessados de que o turno é bom?', d: 'Supõe que a decisão já está certa e só falta comunicá-la.', c: 'A equipe perderia a chance de aprender com quem conhece o trabalho e o bairro.' }],
  comp_txt: 'As outras perguntas partem do poder ou do interesse da fábrica. A mais forte usa a metade esquecida da definição.',
  principio: 'Para achar quem falta na lista, procure quem sente os efeitos, não só quem pode reagir.' },
{ id: '1.2-05', tipo: 'ordem', comp: 'estrategia', secao: 'limites',
  enunciado: 'Você quer abrir um serviço de refeições para idosos que moram sozinhos. Coloque as ações na ordem mais sensata.',
  dica: 'Entenda as pessoas antes da solução e teste o maior risco antes de investir.',
  itens: [['Conversar com idosos e familiares sobre como resolvem as refeições hoje.', 'Sem entender o problema, qualquer solução é um palpite.'], ['Descrever o benefício e como o serviço funcionaria.', 'As conversas dão base para uma proposta concreta.'], ['Apontar qual suposição, se errada, derruba o modelo.', 'Com o modelo descrito, dá para comparar os riscos entre si.'], ['Testar essa suposição com poucas pessoas, cobrando de verdade.', 'Testar o maior risco primeiro evita gastar com o resto à toa.'], ['Contratar equipe e alugar uma cozinha própria.', 'O gasto difícil de desfazer vem depois das evidências.']],
  principio: 'Primeiro aprenda barato, depois invista caro.' },
{ id: '1.2-06', tipo: 'escolha', comp: 'operacoes', secao: 'quadro',
  enunciado: 'O quadro de um restaurante diz: "Proposta: almoço em 10 minutos e preço baixo. Clientes: trabalhadores do centro. Atividades: 60 pratos preparados na hora. Receita: venda por prato". Qual é o principal problema?',
  dica: 'Escolha a promessa e pergunte que tipo de cozinha a tornaria possível.',
  ops: [
    { t: 'O público é restrito e deveria incluir famílias e turistas.', d: 'Um público definido é uma qualidade do quadro, não um defeito.', c: 'Ampliar o público traria pedidos ainda mais variados para uma cozinha que já não dá conta.' },
    { t: 'A receita depende só dos pratos e deveria incluir bebidas.', d: 'Pode ser uma boa ideia, mas não toca na contradição do modelo.', c: 'As bebidas não evitariam filas nem devolveriam o tempo do trabalhador.' },
    { t: 'O cardápio extenso trabalha contra a rapidez e o preço baixo.', forte: 1, d: 'Sessenta pratos na hora pedem mais ingredientes, espaço e tempo. Os blocos se contradizem.', c: 'O restaurante gastaria muito para descumprir a promessa. Poucos pratos por dia alinhariam a cozinha à proposta.' },
    { t: 'Faltam parcerias, pois o quadro só funciona com os nove blocos.', d: 'Um bloco vazio merece uma pergunta. Mas completar o quadro não corrige o que não combina.', c: 'A equipe teria um quadro completo e o mesmo atraso no almoço.' }],
  comp_txt: 'As outras acrescentam algo ao modelo. A mais forte mostra que duas partes existentes não podem ser verdade ao mesmo tempo.',
  principio: 'Um modelo falha mais por partes que se contradizem do que por partes que faltam.' },
{ id: '1.2-07', tipo: 'escolha', comp: 'pessoas', secao: 'stakeholders',
  enunciado: 'Um hospital quer ampliar o horário de visitas. As famílias pedem. A enfermagem diz que as visitas atrapalham os cuidados. Qual é o melhor próximo passo?',
  dica: 'Os dois grupos disseram o que querem. Você já sabe por quê?',
  ops: [
    { t: 'Atender as famílias, pois são elas que o hospital deve servir.', d: 'O foco nas famílias é importante, mas o cuidado do paciente depende da enfermagem.', c: 'Se os cuidados piorarem, a família perde justamente o que mais importa.' },
    { t: 'Atender a enfermagem, pois é ela que conhece o trabalho.', d: 'Quem faz o trabalho vê riscos reais. Mas também pode não ver alternativas.', c: 'As famílias continuariam sem solução, sem que alguém tentasse entender o motivo do pedido.' },
    { t: 'Fazer uma votação entre os dois grupos e seguir a maioria.', d: 'Parece justo, mas conta pessoas em vez de examinar as razões.', c: 'O grupo maior venceria, mesmo que o risco apontado pelo menor fosse grave.' },
    { t: 'Descobrir que momentos atrapalham e quais fazem falta.', forte: 1, d: 'Você sai das posições e chega às necessidades. Talvez o conflito esteja só na hora do banho e da medicação.', c: 'Se os momentos forem diferentes, um horário novo pode servir aos dois. Se coincidirem, o hospital decide sabendo o que está em jogo.' }],
  comp_txt: 'Três respostas escolhem um vencedor. A mais forte verifica antes se é preciso haver um.',
  principio: 'Posições se chocam com frequência. Necessidades, nem sempre. Pergunte o porquê antes de escolher um lado.' },
{ id: '1.2-08', tipo: 'escolha', comp: 'financeiro', secao: 'demonstracao',
  enunciado: 'Um aplicativo gratuito gasta R$ 0,50 por usuário ao mês. De cada 100 usuários, 2 pagam R$ 20 pela versão completa. O dono diz: "Falta só crescer". O que os números indicam?',
  dica: 'Faça a conta para um grupo de 100 usuários.',
  ops: [
    { t: 'Ele tem razão: com mais usuários, haverá mais pagantes para cobrir os gastos do aplicativo.', d: 'Haverá mais pagantes, mas também mais custo, na mesma proporção.', c: 'Com 10 vezes mais usuários, a perda mensal também seria 10 vezes maior.' },
    { t: 'Crescer assim aumenta a perda, pois cada 100 usuários custam mais do que rendem.', forte: 1, d: '100 usuários custam R$ 50 e rendem R$ 40. Faltam R$ 10 em cada grupo.', c: 'Para fechar a conta, é preciso converter mais, cobrar mais ou gastar menos por usuário. Com 2,5 pagantes em cada 100, já empataria.' },
    { t: 'O aplicativo deve acabar com a versão gratuita imediatamente.', d: 'Você viu que o modelo atual não fecha. Mas a versão gratuita pode ser o caminho pelo qual surgem os pagantes.', c: 'Sem ela, os custos caem, e talvez os novos pagantes também. Falta testar outras saídas.' },
    { t: 'Não dá para concluir nada sem saber o total de usuários.', d: 'O total define o tamanho do prejuízo, mas não se ele existe. A proporção já responde.', c: 'Esperar por esse dado adiaria uma conclusão que já está disponível.' }],
  comp_txt: 'A resposta mais forte olha a unidade antes do total. Se a unidade perde, multiplicá-la aumenta a perda.',
  principio: 'Crescimento multiplica o que já existe, inclusive o prejuízo.' },
{ id: '1.2-09', tipo: 'escolha', comp: 'analise', secao: 'stakeholders',
  enunciado: 'Uma construtora recebe dois pedidos no mesmo dia. Moradores vizinhos relatam rachaduras que aumentam. Um grande investidor exige um relatório de vendas até amanhã. Só há uma pessoa livre. O que fazer?',
  dica: 'Compare o que acontece se cada pedido esperar um dia.',
  ops: [
    { t: 'Fazer o relatório, pois perder o investidor afetaria toda a empresa.', d: 'O investidor tem poder, e isso pesa. Mas um relatório atrasado raramente é irreversível.', c: 'Se houver risco na estrutura, um dia de espera pode custar vidas. O investidor também seria afetado por isso.' },
    { t: 'Dividir o tempo da pessoa igualmente entre os dois pedidos.', d: 'Tratar igual situações com riscos tão diferentes só parece equilibrado.', c: 'A vistoria ficaria pela metade justamente no caso em que a informação completa importa mais.' },
    { t: 'Tratar as rachaduras já e avisar o investidor do novo prazo.', forte: 1, d: 'O pedido dos moradores é legítimo, urgente e pode ser irreversível. O fato de eles terem pouco poder não reduz o risco.', c: 'A empresa protege pessoas e ainda preserva a relação com o investidor, com uma explicação que ele pode entender.' },
    { t: 'Pedir aos moradores que registrem o pedido pelo canal formal.', d: 'O registro é útil depois. Agora, ele transfere aos moradores o custo da espera.', c: 'Um processo correto no momento errado pode virar prova de que a empresa sabia e não agiu.' }],
  comp_txt: 'As outras deixam o poder, a igualdade ou o procedimento decidir. A mais forte compara o dano de esperar.',
  principio: 'Quem grita mais alto nem sempre corre mais risco. Compare o custo de fazer cada um esperar.' },
{ id: '1.2-10', tipo: 'escrita', comp: 'comunicacao', secao: 'modelo',
  enunciado: 'Escolha um negócio do seu bairro. Explique como ele cria, entrega e captura valor. Depois aponte duas partes interessadas que querem coisas diferentes dele.',
  referencia: 'Exemplo: a feira de sábado cria valor para quem quer alimentos frescos e a conversa com quem vende. Entrega esse valor em um só lugar, uma vez por semana. Os feirantes capturam uma parte na venda direta, sem intermediário. Os clientes gostariam que a feira durasse até mais tarde. Os moradores da rua querem o contrário, por causa do barulho e do trânsito. Não sei quantos clientes chegam na última hora. Esse número ajudaria a saber se encerrar mais cedo prejudicaria muita gente.',
  criterios: ['Separou criar, entregar e capturar.', 'Disse quem se beneficia, sem usar "todos".', 'Explicou de onde vem o ganho da organização.', 'Mostrou um conflito real entre dois grupos.', 'Indicou uma informação que ajudaria a decidir.'],
  principio: 'Descrever bem um conflito já é metade do caminho para lidar com ele.' },
{ id: '1.2-O1', oraculo: 1, tipo: 'escolha', comp: 'estrategia', secao: 'quadro',
  enunciado: 'Uma gráfica tem 70% da receita em um único cliente. Ele pede 15% de desconto. O gerente quer aceitar "para não correr risco". Qual é a melhor resposta?',
  dica: 'O risco começou com o pedido de desconto?',
  ops: [
    { t: 'Aceitar, pois 85% de um grande cliente é melhor do que nada.', d: 'Pode ser melhor do que perdê-lo, se ainda houver ganho. Mas ninguém calculou se há.', c: 'Um desconto pode transformar o maior cliente no maior prejuízo. E ele pode pedir outro no ano seguinte.' },
    { t: 'Recusar, pois ceder uma vez mostra fraqueza e convida a novos pedidos.', d: 'A firmeza pode ajudar, mas aqui ela não se apoia em nenhum número.', c: 'Perder 70% da receita por princípio pode fechar a gráfica.' },
    { t: 'Calcular o ganho com e sem o cliente e planejar depender menos dele.', forte: 1, d: 'A conta mostra até onde ceder. O plano trata a causa: a dependência, que já existia antes do pedido.', c: 'A gráfica negocia com limite claro e, com o tempo, com mais opções. É isso que diminui o risco.' },
    { t: 'Aceitar o desconto e reduzir a qualidade do papel para compensar.', d: 'Protege a margem no curto prazo, mas quebra a promessa sem avisar.', c: 'Se o cliente perceber, a gráfica perde a receita e a reputação ao mesmo tempo.' }],
  comp_txt: 'Aceitar e recusar são respostas ao pedido. A mais forte responde ao pedido e ao problema que deu força a ele.',
  principio: 'Quem tem uma só opção não negocia, obedece. Criar alternativas é parte do modelo.' },
{ id: '1.2-O2', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'demonstracao', unidade_resp: 'assinantes', rotulo: 'Sua resposta, em número de assinantes',
  gera() { const m = sorteia(2, 5) * 5; let c = sorteia(10, 30); if (c === m) c++; const k = sorteia(4, 12) * 10; return { c, p: c + m, k, f: m * k }; },
  enunciado: v => `Um clube do livro cobra ${reais(v.p)} por mês. Cada assinante custa ${reais(v.c)}, entre livro e envio. Os gastos fixos são de ${reais(v.f)} por mês. Quantos assinantes são necessários para o clube não ter lucro nem prejuízo?`,
  resposta: v => v.k, dica: 'Quanto cada assinante deixa para ajudar a pagar os gastos fixos?',
  erros: [[v => Math.ceil(v.f / v.p), 'Você dividiu pelo preço inteiro. Uma parte dele já vai embora com o livro e o envio.'], [v => Math.ceil(v.f / v.c), 'Você dividiu pelo custo de cada assinante. O que paga os gastos fixos é o que sobra depois desse custo.']],
  resolucao: v => `Cada assinante deixa ${v.p} − ${v.c} = ${reais(v.p - v.c)}. Para cobrir ${reais(v.f)}: ${v.f} ÷ ${v.p - v.c} = <strong>${v.k} assinantes</strong>. A partir daí, cada novo assinante gera lucro. Você verá esse cálculo a fundo na unidade 3.4.`,
  principio: 'O que sustenta um negócio não é o preço, é o que sobra de cada venda.' },
{ id: '1.2-O3', oraculo: 1, tipo: 'escolha', comp: 'estrategia', secao: 'limites',
  enunciado: 'Uma padaria 24 horas faz sucesso ao lado de um grande hospital. A dona quer abrir outra igual em um bairro residencial, pois "o modelo já está provado". O que perguntar primeiro?',
  dica: 'Quem compra pão às três da manhã no primeiro endereço?',
  ops: [
    { t: 'Se há um imóvel do mesmo tamanho com aluguel parecido.', d: 'É necessário saber, mas só depois de haver motivo para abrir ali.', c: 'Um bom aluguel não cria clientes de madrugada.' },
    { t: 'Se os vizinhos do novo bairro gostam de pão artesanal.', d: 'Verifica o produto, mas não o que torna esse modelo diferente: o horário.', c: 'A padaria poderia vender bem de manhã e perder tudo no gasto noturno.' },
    { t: 'Se a receita do pão pode ser repetida por outra equipe.', d: 'Garante a qualidade, mas responde se conseguimos copiar, não se devemos.', c: 'A cópia perfeita de um modelo no lugar errado continua no lugar errado.' },
    { t: 'De quais condições do primeiro local o sucesso depende.', forte: 1, d: 'O movimento da madrugada pode vir dos plantões do hospital. Se for isso, o modelo foi provado ali, não em qualquer lugar.', c: 'A dona pode adaptar o horário ao bairro ou procurar outro ponto com movimento noturno.' }],
  comp_txt: 'As outras tratam de como copiar. A mais forte pergunta por que funcionou.',
  principio: 'Sucesso prova que algo funcionou em certas condições. Descubra as condições antes de repetir.' },
{ id: '1.2-O4', oraculo: 1, liga: ['1.1', '1.2'], tipo: 'escolha', comp: 'analise', secao: 'modelo',
  enunciado: 'Um cliente pagaria até R$ 30 por uma marmita entregue em casa. Ele paga R$ 24. O restaurante gasta R$ 18 para prepará-la e deixa R$ 8 de taxa para o aplicativo, que gasta R$ 3 com a entrega. O que esses números mostram?',
  dica: 'Calcule o ganho de cada um dos três: cliente, restaurante e aplicativo.',
  ops: [
    { t: 'O modelo destrói valor, pois um dos participantes sai perdendo.', d: 'Alguém perde, mas o total é positivo: 30 − 18 − 3 = R$ 9.', c: 'Encerrar o serviço jogaria fora um valor que poderia ser dividido de outro jeito.' },
    { t: 'O modelo cria valor, mas o restaurante não tem motivo para continuar.', forte: 1, d: 'Cliente: R$ 6. Aplicativo: 8 − 3 = R$ 5. Restaurante: 24 − 8 − 18 = − R$ 2. A soma é R$ 9.', c: 'Se nada mudar, os restaurantes saem e o aplicativo fica sem oferta. Uma taxa entre R$ 3 e R$ 6 deixaria os três ganhando.' },
    { t: 'O modelo está equilibrado, pois o cliente e o aplicativo ganham em cada pedido.', d: 'Os dois ganham em parte porque o restaurante perde. Ele ficou fora da sua conta.', c: 'Um modelo depende de todos que o fazem funcionar, não só de quem paga e de quem recebe.' },
    { t: 'O preço ao cliente deve subir para R$ 30 e cobrir a perda.', d: 'Cobriria a perda do restaurante, mas deixaria o cliente sem ganho nenhum.', c: 'O cliente trocaria a marmita por qualquer opção um pouco melhor. O prejuízo apenas mudaria de lado.' }],
  comp_txt: 'É preciso juntar as duas unidades: calcular o valor criado e verificar se cada parte interessada ganha o bastante para ficar.',
  principio: 'Um modelo só dura se cada participante necessário estiver melhor dentro dele do que fora.' }
]});
