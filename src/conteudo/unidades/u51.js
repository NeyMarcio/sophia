CONTEUDO.unidades.push({
id: '5.1', titulo: 'Pesquisa', modulo: 5, revisado: '24/12/2026',
objetivos: ['Definir que decisão uma pesquisa deve apoiar antes de fazer a primeira pergunta.', 'Escrever perguntas que não empurram para uma resposta.', 'Distinguir o que as pessoas dizem do que elas fazem.'],
abertura: {
  enunciado: 'A dona de uma academia pensa em abrir uma turma às 5 da manhã. Ela perguntou a 200 alunos: "Você gostaria de ter um horário às 5h?". 62% disseram que sim. A turma custa R$ 2.400 por mês e precisa de 20 alunos pagando R$ 120 cada. O que fazer?',
  ops: [
    { t: 'Abrir a turma, pois 124 pessoas disseram que gostariam.', r: 'São seis vezes mais do que o necessário, no papel. Mas "gostaria" não custa nada a quem responde. Quando a academia pediu um pagamento adiantado, só 14 aceitaram.' },
    { t: 'Fazer a mesma pergunta a mais pessoas, para ter certeza.', r: 'Mais respostas à mesma pergunta dariam a mesma ilusão, com mais precisão. O problema não é a quantidade. É que a pergunta não mede o que ela precisa saber.' },
    { t: 'Abrir uma pré-matrícula paga antes de contratar o professor.', r: 'É um bom teste: pede um compromisso parecido com o real. Foi assim que ela descobriu que o horário estava errado, e não a ideia. Veja na demonstração.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>A resposta foi boa. A pergunta também?</p><!--ABERTURA-->` },
{ id: 'decisao', t: 'Comece pela decisão', h: `
<p>Pesquisar custa tempo e dinheiro. Só vale a pena se o resultado puder mudar o que você vai fazer. Por isso, antes de escrever qualquer pergunta, responda a três:</p>
<ol>
<li><strong>Que decisão está em jogo?</strong> "Conhecer melhor o cliente" não é uma decisão. "Abrir ou não a turma das 5h" é.</li>
<li><strong>Que resultado me faria decidir diferente?</strong> Se nenhum faria, não pesquise. Decida.</li>
<li><strong>Alguém já sabe a resposta?</strong> Olhe primeiro os seus registros de vendas, as reclamações e as fontes públicas.</li></ol>
<h3>Cada método responde a uma coisa</h3>
<table><thead><tr><th>Método</th><th>Serve para</th><th>Não serve para</th></tr></thead><tbody>
<tr><td>Entrevista</td><td>Descobrir motivos e palavras que você não imaginava</td><td>Dizer quantas pessoas pensam assim</td></tr>
<tr><td>Observação</td><td>Ver o que fazem, inclusive o que não contariam</td><td>Saber por que fazem</td></tr>
<tr><td>Questionário</td><td>Medir quantos, quando você já sabe o que perguntar</td><td>Descobrir o que você nem pensou em perguntar</td></tr>
<tr><td>Teste</td><td>Ver o que acontece quando algo muda de verdade</td><td>Explorar ideias ainda vagas</td></tr></tbody></table>
<p>Uma sequência comum é descobrir com poucas conversas, medir com muitos questionários e confirmar com um teste pequeno. Começar pelo questionário é tentador e arriscado: você mede com cuidado as respostas à pergunta errada.</p>
<p class="pense"><strong>Pense:</strong> qual foi a última pesquisa de satisfação que você respondeu? Que decisão ela poderia mudar?</p>` },
{ id: 'perguntas', t: 'Perguntas que não empurram', h: `
<p>O modo de perguntar muda a resposta. Em uma pesquisa feita nos Estados Unidos em janeiro de 2002, o centro Pew perguntou em que o presidente deveria se concentrar. Quando as opções eram política interna ou externa, 52% escolheram a interna. Quando "política externa" foi trocada por "guerra ao terrorismo", só 33% escolheram a interna. O assunto era quase o mesmo. As palavras, não.</p>
<h3>Quatro defeitos comuns</h3>
<table><thead><tr><th>Defeito</th><th>Exemplo</th><th>Melhor assim</th></tr></thead><tbody>
<tr><td>Sugere a resposta</td><td>Você não acha nosso atendimento rápido?</td><td>Como foi o tempo de atendimento?</td></tr>
<tr><td>Pergunta duas coisas</td><td>O preço e a qualidade são bons?</td><td>Uma pergunta para cada</td></tr>
<tr><td>É vaga</td><td>Você compra sempre aqui?</td><td>Quantas vezes comprou nos últimos 30 dias?</td></tr>
<tr><td>Pede para adivinhar o futuro</td><td>Você usaria este aplicativo?</td><td>Como você resolveu isso na última vez?</td></tr></tbody></table>
<p>A última troca é a mais valiosa. As pessoas sabem contar o que fizeram na terça passada. Não sabem dizer o que farão em uma situação que nunca viveram.</p>
<h3>A ordem também fala</h3>
<p>Se você pergunta sobre três problemas do serviço e só depois pede uma nota geral, a nota já vem com os problemas na cabeça. Comece pelo geral e vá para o específico. E teste o questionário com cinco pessoas antes de enviá-lo a quinhentas.</p>` },
{ id: 'comportamento', t: 'O que dizem e o que fazem', h: `
<p>Intenções de compra ajudam a prever vendas, mas de forma imperfeita. É o que conclui uma revisão de cerca de 60 anos de estudos. A pessoa pode ser sincera e, mesmo assim, mudar de ideia, esquecer ou não ter dinheiro no dia.</p>
<p>Por isso, vale perguntar quanto a resposta <strong>custou</strong> a quem respondeu. Quanto mais custa, mais vale como evidência:</p>
<div class="conta"><p>Elogio → "Eu compraria" → deixar o contato → pagar um sinal → comprar → <strong>comprar de novo</strong></p></div>
<p>Um elogio é grátis. Um contato custa alguns segundos e um pouco de privacidade. Um sinal custa dinheiro. A segunda compra é a mais difícil de fingir, porque a pessoa já conhece o produto.</p>
<h3>Testar em pequena escala</h3>
<p>Um teste simples compara dois grupos parecidos que só diferem em uma coisa. Uma loja mostra a embalagem antiga em metade das unidades e a nova na outra metade, no mesmo período. Se tudo mais for igual, a diferença nas vendas vem da embalagem. É a mesma lógica do grupo de comparação da unidade 1.3.</p>
<p>Se o teste envolver uma promessa, cumpra-a ou devolva o dinheiro. Vender algo que não existe só para medir interesse é uma pesquisa paga com a confiança dos outros.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>A dona da academia pediu compromissos cada vez maiores aos mesmos 200 alunos.</p>
<figure><svg viewBox="0 0 520 210" class="graf" role="img" aria-label="Dos 200 alunos, 124 disseram que gostariam, 31 deixaram o nome e 14 pagaram adiantado. A turma precisa de 20.">
<path class="eixo" d="M150 10V186"/><path class="l1" style="stroke-width:24" d="M150 32H450M150 78H336M150 124H197"/><path class="l2" style="stroke-width:24" d="M150 170H171"/>
<text x="142" y="37" text-anchor="end">Ouvidos</text><text x="142" y="83" text-anchor="end">Gostariam</text><text x="142" y="129" text-anchor="end">Deram o nome</text><text x="142" y="175" text-anchor="end">Pagaram</text>
<text x="460" y="37">200</text><text x="346" y="83">124</text><text x="207" y="129">31</text><text class="t2" x="181" y="175">14, e são necessários 20</text></svg><figcaption>Cada degrau pede um pouco mais. O interesse encolhe na mesma medida.</figcaption></figure>
<p>Em vez de desistir, ela conversou com cinco alunos que deram o nome e não pagaram. Quatro contaram a mesma história: queriam treinar antes do trabalho, mas o primeiro ônibus passa às 5h10. Ela refez a oferta para as 5h40. Pagaram 26.</p>
<h3>O raciocínio</h3>
<ol>
<li><strong>A primeira pesquisa mentiu?</strong> Não. Ela mediu simpatia pela ideia, e a decisão pedia pagamento.</li>
<li><strong>Por que as conversas vieram depois?</strong> O pagamento mostrou <strong>que</strong> havia um problema. Só a conversa mostrou <strong>qual</strong>.</li>
<li><strong>Cinco conversas bastam?</strong> Para descobrir um motivo, sim. Para saber quantos têm esse motivo, não. Por isso ela testou de novo.</li>
<li><strong>Vale a pena abrir?</strong> 26 × R$ 120 = R$ 3.120, menos R$ 2.400: sobram R$ 720 por mês, com folga de seis alunos.</li>
<li><strong>O que ainda não se sabe?</strong> Quantos continuarão no terceiro mês. Pagar uma vez não é o mesmo que ficar.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Quem não respondeu também conta.</strong> Se só os muito satisfeitos e os muito irritados respondem, o meio some.</li>
<li><strong>Clientes atuais não explicam os que faltam.</strong> Para saber por que alguém não compra, fale com quem não compra.</li>
<li><strong>Pesquisa não inventa produtos.</strong> As pessoas descrevem bem seus problemas. A solução é trabalho seu.</li>
<li><strong>Dados pessoais têm regras.</strong> A Lei Geral de Proteção de Dados pede uma finalidade clara e só os dados necessários para ela.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Pesquisar para confirmar uma decisão já tomada.</li>
<li>Fazer 40 perguntas porque "já que estamos perguntando".</li>
<li>Entrevistar amigos e tratá-los como mercado.</li>
<li>Apresentar porcentagens de oito pessoas.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: o que vem antes da primeira pergunta? Por que perguntar sobre o passado? O que torna uma evidência mais forte?</p>
<details><summary>Conferir</summary><ul>
<li>A decisão que a pesquisa vai apoiar e o resultado que a mudaria.</li>
<li>Porque as pessoas lembram o que fizeram e só imaginam o que fariam.</li>
<li>O quanto ela custou a quem respondeu: tempo, dinheiro ou compromisso.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Planejar (5.5), perguntar (5.6) e ouvir a fundo (5.7):</strong> a pesquisa completa, passo a passo.</li>
<li><strong>Vieses (1.3) e amostras (2.4):</strong> quem ouvir e como não ouvir só o que se quer.</li>
<li><strong>Segmentação (5.2):</strong> como agrupar pessoas a partir do que elas fazem.</li>
<li><strong>Validação de oportunidades (10.1):</strong> testar uma ideia antes de investir nela.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>PINHEIRO, Roberto Meireles <em>et al</em>. <em>Pesquisa de mercado</em>. Rio de Janeiro: Editora FGV, 2011. Mostra uma pesquisa do pedido inicial ao relatório.</li>
<li>ALBRECHT, Maria Gomez; GREEN, Mark; HOFFMAN, Linda. <em>Principles of Marketing</em>. Houston: OpenStax, 2023. O capítulo 6 trata de pesquisa. Gratuito, em inglês.</li>
<li>PEW RESEARCH CENTER. <em>Writing Survey Questions</em>. Guia sobre como escrever perguntas, com o exemplo de 2002. Gratuito, em inglês, no site do centro.</li>
<li>MORWITZ, Vicki. Consumers' Purchase Intentions and their Behavior. <em>Foundations and Trends in Marketing</em>, v. 7, n. 3, p. 181-230, 2014. É a revisão citada sobre intenção e compra.</li></ul>` }
],
exercicios: [
{ id: '5.1-01', tipo: 'escolha', comp: 'mercado', secao: 'decisao',
  enunciado: 'O dono de uma pizzaria quer "fazer uma pesquisa com os clientes" e já escreveu 30 perguntas, da massa à cor do guardanapo. Ele pede sua ajuda para melhorar o questionário. Por onde você começaria?',
  dica: 'O que ele fará de diferente na segunda-feira, conforme as respostas?',
  ops: [
    { t: 'Reduzir para dez perguntas, para mais gente responder até o fim.', d: 'Um questionário curto ajuda, mas ainda não se sabe quais dez importam.', c: 'Ele teria um questionário mais leve e o mesmo relatório sem uso.' },
    { t: 'Perguntar que decisão ele precisa tomar e o que a mudaria.', forte: 1, d: 'Sem isso, não há como escolher perguntas, nem método, nem saber se a pesquisa é necessária.', c: 'Se a dúvida for por que as vendas caíram às terças, talvez bastem os registros do caixa e algumas conversas.' },
    { t: 'Corrigir as perguntas que sugerem a resposta desejada.', d: 'É um bom cuidado para depois. Uma pergunta bem escrita sobre algo inútil continua inútil.', c: 'As 30 perguntas ficariam neutras, e o guardanapo teria uma cor preferida.' },
    { t: 'Definir quantos clientes precisam responder para ser confiável.', d: 'O tamanho da amostra depende do que se quer medir, e isso ainda não foi dito.', c: 'Ele buscaria 400 respostas sem saber o que fazer com elas.' }],
  comp_txt: 'As outras melhoram o questionário. A mais forte pergunta se ele deveria existir.',
  principio: 'Pesquisa boa começa pela decisão, não pela pergunta.' },
{ id: '5.1-02', tipo: 'escolha', comp: 'comunicacao', secao: 'perguntas',
  enunciado: 'Você pensa em vender marmitas saudáveis para escritórios e vai conversar com alguns trabalhadores. Qual pergunta traz a informação mais útil?',
  dica: 'Qual delas a pessoa consegue responder sem imaginar nada?',
  ops: [
    { t: 'Você compraria uma marmita saudável, saborosa e barata?', d: 'Quem diria não? A pergunta oferece três qualidades e nenhum preço.', c: 'Quase todos diriam que sim, e você não saberia nada sobre eles.' },
    { t: 'Quanto você pagaria por uma marmita saudável no almoço?', d: 'Parece concreta, mas pede um palpite sobre algo que a pessoa nunca comprou.', c: 'Você montaria o preço com base em um chute educado.' },
    { t: 'Você se preocupa com a qualidade do que come no trabalho?', d: 'Mede uma opinião sobre si mesmo. É fácil dizer que sim.', c: 'As respostas mostrariam como as pessoas querem ser vistas, não o que almoçam.' },
    { t: 'O que você almoçou ontem, quanto custou e por que escolheu?', forte: 1, d: 'Pergunta por um fato recente. Revela preço, concorrentes e motivo, sem sugerir nada.', c: 'Depois de dez conversas, você saberá contra o que a marmita disputa. Talvez descubra que o motivo é a fila, e não a saúde.' }],
  comp_txt: 'Três perguntas pedem opinião ou imaginação. Uma pede memória.',
  principio: 'Pergunte pelo que a pessoa fez ontem, não pelo que faria um dia.' },
{ id: '5.1-03', tipo: 'calculo', comp: 'mercado', secao: 'comportamento', unidade_resp: 'pessoas', rotulo: 'Sua resposta, em número de pessoas',
  gera() { const a = [10, 20, 25][sorteia(0, 2)], b = [20, 40, 50][sorteia(0, 2)]; return { a, b, n: sorteia(2, 6) * 10 }; },
  enunciado: v => `Em um teste, ${v.a}% das pessoas que viram a oferta deixaram o contato. Destas, ${v.b}% pagaram um sinal. O negócio precisa de ${v.n} pagantes para começar. Se as taxas se mantiverem, quantas pessoas precisam ver a oferta?`,
  resposta: v => v.n * 10000 / (v.a * v.b), dica: 'Volte pelo caminho: quantos contatos geram esses pagantes? E quantas pessoas geram esses contatos?',
  erros: [[v => v.n * 100 / v.b, 'Esse é o número de contatos. Falta voltar mais um passo.'], [v => v.n * 100 / v.a, 'Você usou só a primeira taxa. Nem todo contato vira pagante.'], [v => Math.round(v.n * 10000 / (v.a + v.b)) / 100, 'As taxas agem uma depois da outra. Elas não se somam.'], [v => v.n * v.a * v.b / 10000, 'Você foi na direção contrária. O número de pessoas precisa ser maior do que o de pagantes.']],
  resolucao: v => { const c = v.n * 100 / v.b; return `Contatos: ${v.n} ÷ ${(v.b / 100).toLocaleString('pt-BR')} = ${c}. Pessoas: ${c} ÷ ${(v.a / 100).toLocaleString('pt-BR')} = <strong>${v.n * 10000 / (v.a * v.b)}</strong>. De cada 100 que veem, ${(v.a * v.b / 100).toLocaleString('pt-BR')} pagam.`; },
  principio: 'Comece pelos clientes de que precisa e volte até o público que terá de alcançar.' },
{ id: '5.1-04', tipo: 'escolha', comp: 'mercado', secao: 'comportamento',
  enunciado: 'Uma marca nova de mochilas reuniu quatro sinais de interesse. Qual é a evidência mais forte de que haverá compradores?',
  dica: 'Quanto cada resposta custou a quem respondeu? E quem respondeu?',
  ops: [
    { t: '800 curtidas em uma foto do protótipo na internet.', d: 'Curtir custa um toque e pode significar só "bonita foto".', c: 'A marca produziria para um público que gosta de ver mochilas.' },
    { t: '120 respostas "com certeza compraria" em um questionário.', d: 'É uma intenção, dita sem preço nem compromisso. Ajuda, mas costuma exagerar.', c: 'Pode orientar o próximo passo. Não basta para encomendar 120 unidades.' },
    { t: '25 desconhecidos que pagaram um sinal de R$ 50 pela entrega.', forte: 1, d: 'Pagaram com dinheiro próprio, sem laço com a marca. É o que mais se parece com uma compra.', c: 'Ainda falta saber se ficarão satisfeitos e quantos mais existem. Mas é um começo sólido.' },
    { t: '30 amigos da equipe que já compraram a mochila pronta.', d: 'É uma compra de verdade, mas a amizade pode explicá-la.', c: 'Os amigos acabam. Os próximos compradores não conhecem ninguém da equipe.' }],
  comp_txt: 'O número maior tem o menor custo. O segundo maior compromisso vem de quem tem outro motivo para comprar.',
  principio: 'Não conte quantos disseram sim. Pergunte quanto o sim custou.' },
{ id: '5.1-05', tipo: 'escolha', comp: 'mercado', secao: 'decisao',
  enunciado: 'Um serviço de assinatura perde 8% dos clientes por mês, e ninguém sabe por quê. A equipe propõe um questionário com cinco motivos possíveis para marcar. Qual é o melhor primeiro passo?',
  dica: 'Quem escreveu os cinco motivos? Como saberia se faltasse um?',
  ops: [
    { t: 'Aplicar o questionário a todos os clientes ativos do serviço.', d: 'Quem continua não sabe por que os outros saíram. E os motivos já vieram prontos.', c: 'O resultado diria do que os clientes fiéis reclamam.' },
    { t: 'Conversar com alguns que cancelaram há pouco tempo.', forte: 1, d: 'Quando não se conhecem os motivos, é preciso descobri-los antes de contá-los.', c: 'Oito ou dez conversas podem revelar algo fora da lista. Depois, um questionário mede quanto cada motivo pesa.' },
    { t: 'Oferecer um desconto a quem pedir o cancelamento.', d: 'É uma ação, não uma pesquisa. Supõe que o motivo seja o preço.', c: 'Se o problema for outro, a empresa pagará para adiar a saída.' },
    { t: 'Comparar a taxa de 8% com a de empresas parecidas.', d: 'Ajuda a saber se 8% é muito. Não explica por que as pessoas saem.', c: 'A equipe se sentiria melhor ou pior, com a mesma dúvida.' }],
  comp_txt: 'Questionários medem o que você já imagina. Conversas encontram o que você não imaginou.',
  principio: 'Primeiro descubra os motivos. Depois conte quantos têm cada um.' },
{ id: '5.1-06', tipo: 'ordem', comp: 'mercado', secao: 'decisao',
  enunciado: 'Uma papelaria pensa em alugar fantasias. Coloque os passos da pesquisa na ordem mais sensata.',
  dica: 'Do mais barato ao mais caro, e do que descobre ao que confirma.',
  itens: [['Definir a decisão e o resultado que a mudaria.', 'Sem isso, não há como saber quando parar de pesquisar.'], ['Olhar os dados que já existem.', 'Pedidos anotados, vendas em datas festivas e lojas vizinhas saem quase de graça.'], ['Conversar com poucas pessoas que já alugaram.', 'Revela motivos, preços e problemas que ninguém previu.'], ['Medir o interesse em um grupo maior.', 'Agora se sabe o que perguntar e com que palavras.'], ['Testar com algumas fantasias em uma data.', 'Mostra se as pessoas alugam de verdade e quanto trabalho dá.']],
  principio: 'Decida, consulte, converse, meça e teste.' },
{ id: '5.1-07', tipo: 'calculo', comp: 'analise', secao: 'comportamento',
  gera() { const a = sorteia(2, 4), b = a + sorteia(1, 3); return { a, b, n: sorteia(4, 10) * 1000, m: sorteia(3, 9) * 10, n1: 2000 }; },
  enunciado: v => `Uma loja virtual testou duas páginas, cada uma com ${v.n1.toLocaleString('pt-BR')} visitantes escolhidos por sorteio. A atual vendeu para ${v.n1 * v.a / 100} pessoas. A nova, para ${v.n1 * v.b / 100}. A loja recebe ${v.n.toLocaleString('pt-BR')} visitantes por mês e ganha ${reais(v.m)} por venda. Se o resultado se mantiver, quanto a página nova acrescenta por mês?`,
  resposta: v => v.n * (v.b - v.a) / 100 * v.m, dica: 'Calcule a taxa de cada página. A diferença entre elas vale para todos os visitantes do mês.',
  erros: [[v => v.n * v.b / 100 * v.m, 'Esse é o ganho total com a página nova. A atual já traz uma parte dele.'], [v => v.n1 * (v.b - v.a) / 100 * v.m, 'Você usou só os visitantes do teste. A loja recebe mais do que isso por mês.'], [v => v.n * (v.b - v.a) / 100, 'Essas são as vendas a mais. Falta multiplicar pelo ganho em cada uma.'], [v => v.n * v.a / 100 * v.m, 'Esse é o ganho da página atual.']],
  resolucao: v => { const d = v.n * (v.b - v.a) / 100; return `Taxas: ${v.a}% e ${v.b}%. A diferença de ${v.b - v.a} ponto${v.b - v.a > 1 ? 's' : ''} sobre ${v.n.toLocaleString('pt-BR')} visitantes dá ${d} vendas a mais. ${d} × ${reais(v.m)} = <strong>${reais(d * v.m)}</strong> por mês. O sorteio é o que permite atribuir a diferença à página.`; },
  principio: 'Um bom teste compara o novo com o que você já tem, não com zero.' },
{ id: '5.1-08', tipo: 'escolha', comp: 'comunicacao', secao: 'perguntas',
  enunciado: 'Uma escola perguntou às famílias: "Você está satisfeito com a qualidade do ensino e com a comunicação dos professores?". 70% responderam que não. A diretora vai trocar os professores. O que você diria?',
  dica: 'Uma família feliz com o ensino e irritada com a comunicação responderia o quê?',
  ops: [
    { t: 'A resposta não diz qual das duas coisas desagrada.', forte: 1, d: 'Um "não" pode vir do ensino, da comunicação ou dos dois. A pergunta juntou o que precisava separar.', c: 'Com duas perguntas, a escola pode descobrir que bastam mensagens semanais, e que o ensino vai bem.' },
    { t: 'A decisão está certa, pois 70% é uma maioria clara.', d: 'É uma maioria clara sobre uma pergunta confusa.', c: 'A escola poderia perder bons professores por causa de bilhetes que não chegavam.' },
    { t: 'Faltou uma escala de 0 a 10 no lugar de sim ou não.', d: 'A escala daria mais detalhe, mas a nota continuaria misturando dois assuntos.', c: 'Uma média 4 deixaria a diretora na mesma dúvida.' },
    { t: 'As famílias não entendem de ensino para avaliar.', d: 'Podem ter uma visão parcial, mas conhecem bem a comunicação, que também foi perguntada.', c: 'Desprezar a resposta jogaria fora o único sinal de que algo vai mal.' }],
  comp_txt: 'O defeito não está em quem respondeu nem na conta. Está no "e" da pergunta.',
  principio: 'Se a pergunta tem um "e", talvez sejam duas.' },
{ id: '5.1-09', tipo: 'escolha', comp: 'pessoas', secao: 'limites',
  enunciado: 'Uma sorveteria fará uma pesquisa sobre novos sabores. O formulário pede nome completo, CPF, renda, religião e estado de saúde. O gerente explica: "Um dia, esses dados podem ser úteis". O que você faria?',
  dica: 'Quais desses dados mudam a escolha dos sabores?',
  ops: [
    { t: 'Manter tudo, com um aviso de que os dados estarão seguros.', d: 'Segurança é importante, mas não justifica pedir o que não será usado.', c: 'Quanto mais a loja guarda, mais tem a perder em um vazamento, e as pessoas também.' },
    { t: 'Manter tudo, mas deixar as respostas opcionais.', d: 'Melhora um pouco. Ainda assim, a loja pediria dados delicados sem ter um motivo.', c: 'Parte dos clientes desistiria no meio, desconfiada de uma sorveteria que quer saber sua religião.' },
    { t: 'Pedir só o que ajuda a decidir e explicar para que serve.', forte: 1, d: 'A lei brasileira pede finalidade clara e o mínimo necessário. Para sabores, talvez baste saber o que a pessoa costuma pedir.', c: 'Se alergias importarem para a receita, dá para perguntar isso sem identificar ninguém.' },
    { t: 'Pedir tudo e apagar depois o que não tiver sido usado.', d: 'Apagar é bom, mas o dado já foi coletado sem necessidade.', c: 'O "depois" costuma não ter data, e a planilha já teria sido copiada.' }],
  comp_txt: '"Um dia pode ser útil" não é uma finalidade. É a falta de uma.',
  principio: 'Peça só o que vai usar. O resto é risco guardado.' },
{ id: '5.1-10', tipo: 'escrita', comp: 'comunicacao', secao: 'perguntas',
  enunciado: 'Escolha uma ideia de produto, serviço ou mudança. Escreva a decisão em jogo, três perguntas que você faria em uma conversa e um teste que pedisse algum compromisso. Diga que resultado faria você desistir.',
  referencia: 'Exemplo: um clube de leitura pago no meu bairro. Decisão: alugar ou não uma sala por três meses. Perguntas: Qual foi o último livro que você leu até o fim, e quando? Como o escolheu? Você já participou de algum grupo, e por que ficou ou saiu? Evitei perguntar "você participaria?", porque todos diriam que sim. Teste: um encontro único, a R$ 15, com pagamento adiantado, em uma cafeteria. Se menos de oito desconhecidos pagarem em duas semanas, não alugo a sala. Amigos não contam para esse número. Se pagarem e não aparecerem, também é um sinal, e eu ligaria para perguntar o que houve.',
  criterios: ['Partiu de uma decisão concreta.', 'Perguntou sobre fatos passados, não sobre intenções.', 'Evitou perguntas que sugerem a resposta.', 'Propôs um teste com algum custo para quem participa.', 'Definiu antes o resultado que levaria à desistência.'],
  principio: 'Escreva o que faria você desistir antes de ver o resultado.' },
{ id: '5.1-O1', oraculo: 1, tipo: 'calculo', comp: 'analise', secao: 'limites', unidade_resp: '%', rotulo: 'Sua resposta, em % (só o número)',
  gera() { return { r: [20, 25, 40][sorteia(0, 2)], s: [70, 75, 80, 90][sorteia(0, 3)], n: [400, 800, 1000][sorteia(0, 2)] }; },
  enunciado: v => `Uma empresa enviou uma pesquisa a ${v.n.toLocaleString('pt-BR')} clientes. Só ${v.r}% responderam. Destes, ${v.s}% aprovaram uma mudança. O relatório diz: "${v.s}% dos clientes aprovam". No pior caso, em que ninguém que ficou calado aprova, que porcentagem de todos os clientes aprovaria a mudança?`,
  resposta: v => v.r * v.s / 100, dica: 'Quantas pessoas aprovaram de fato? Compare com todos os clientes.',
  erros: [[v => v.s, 'Essa é a taxa entre os que responderam. A pergunta é sobre todos.'], [v => v.r, 'Essa é a parte que respondeu. Nem todos eles aprovaram.'], [v => v.s - v.r, 'As porcentagens têm bases diferentes. Subtrair não faz sentido aqui.'], [v => 100 - v.r, 'Essa é a parte que não respondeu.']],
  resolucao: v => `Responderam ${v.n * v.r / 100}. Aprovaram ${v.n * v.r * v.s / 10000}. Sobre ${v.n.toLocaleString('pt-BR')}: <strong>${(v.r * v.s / 100).toLocaleString('pt-BR')}%</strong>. No melhor caso, em que todos os calados aprovam, seriam ${(100 - v.r * (100 - v.s) / 100).toLocaleString('pt-BR')}%. A verdade está em algum lugar dessa faixa enorme. Vale descobrir por que tanta gente não respondeu.`,
  principio: 'Silêncio não é aprovação nem recusa. É o tamanho do que você não sabe.' },
{ id: '5.1-O2', oraculo: 1, liga: ['1.3', '5.1'], tipo: 'escolha', comp: 'analise', secao: 'limites',
  enunciado: 'Uma equipe pesquisou se os clientes querem um novo plano. Na primeira rodada, 41% disseram que sim. Na segunda, 44%. Na terceira, 53%, e a equipe parou: "Finalmente uma maioria. Podemos lançar". Qual é o principal problema?',
  dica: 'O que a equipe teria feito se a terceira rodada desse 43%?',
  ops: [
    { t: 'A diferença entre 50% e 53% é pequena demais para decidir.', d: 'É pequena mesmo. Mas o problema seria parecido se a terceira rodada desse 60%.', c: 'A equipe faria uma quarta rodada, até o número convencer.' },
    { t: 'As três rodadas deveriam ter usado perguntas diferentes.', d: 'Usar a mesma pergunta é o que permite comparar. O erro está em quando pararam.', c: 'Perguntas diferentes dariam ainda mais chances de achar o resultado desejado.' },
    { t: 'Pararam quando o resultado agradou, e ignoraram os outros.', forte: 1, d: 'Quem repete até ouvir sim sempre acaba ouvindo. As três rodadas juntas dão cerca de 46%, se tiverem o mesmo tamanho.', c: 'O certo é definir antes quantas pessoas ouvir e que número levaria ao lançamento, e depois respeitar isso.' },
    { t: 'O plano já deveria ter sido lançado depois da primeira rodada.', d: 'Com 41%, talvez até valesse a pena, conforme o custo. Mas isso não corrige o modo de pesquisar.', c: 'A pressa evitaria a pesquisa enviesada tornando-a inútil.' }],
  comp_txt: 'O viés de confirmação, da 1.3, não precisa mentir. Basta escolher a hora de parar de perguntar.',
  principio: 'Decida quando vai parar antes de começar a perguntar.' },
{ id: '5.1-O3', oraculo: 1, liga: ['2.4', '5.1'], tipo: 'escolha', comp: 'analise', secao: 'limites',
  enunciado: 'Uma pesquisa com 400 clientes de uma livraria mostra: "75% dos clientes acima de 70 anos preferem audiolivros". A diretoria quer criar uma linha para esse público. No anexo, você lê que só 8 dos entrevistados tinham mais de 70 anos. O que fazer?',
  dica: '75% de 8 são quantas pessoas?',
  ops: [
    { t: 'Aprovar a linha, pois 400 é uma amostra de bom tamanho.', d: 'É, para falar de todos os clientes. Para os maiores de 70, a amostra é de 8.', c: 'A linha nasceria da opinião de seis pessoas.' },
    { t: 'Descartar a pesquisa toda, pois a amostra é desequilibrada.', d: 'Os resultados gerais podem continuar úteis. O problema está nesse recorte.', c: 'A livraria perderia informação boa por causa de uma frase exagerada.' },
    { t: 'Dobrar a porcentagem de cautela e trabalhar com 37%.', d: 'Cortar pela metade parece prudente, mas é um número inventado.', c: 'A dúvida ganharia um valor preciso e continuaria do mesmo tamanho.' },
    { t: 'Tratar como uma pista e ouvir mais pessoas dessa idade.', forte: 1, d: 'São 6 pessoas em 8. É curioso o bastante para investigar e pouco para decidir.', c: 'Algumas conversas e uma nova medição só com esse público custam muito menos do que uma linha de produtos.' }],
  comp_txt: 'A 2.4 mostrou que grupos pequenos vão aos extremos. Todo recorte de uma pesquisa cria um grupo menor.',
  principio: 'A amostra que conta é a do recorte, não a do total.' },
{ id: '5.1-O4', oraculo: 1, liga: ['4.3', '5.1'], tipo: 'escolha', comp: 'estrategia', secao: 'decisao',
  enunciado: 'Lançar um produto custa R$ 100 mil. Se der certo, a empresa ganha R$ 150 mil, já descontado esse custo. Se der errado, perde os R$ 100 mil. As chances são iguais. Um teste de R$ 10 mil revelaria com segurança qual dos dois casos vai ocorrer. O teste vale a pena?',
  dica: 'O que a empresa faria depois de cada resultado do teste?',
  ops: [
    { t: 'Não, pois o lançamento já é vantajoso em média, sem o teste.', d: 'É vantajoso: em média, + R$ 25 mil. Mas o teste permite evitar o caso ruim.', c: 'Metade das vezes, a empresa perderia R$ 100 mil que poderia ter poupado.' },
    { t: 'Sim, pois evita a perda: a média sobe de 25 para 65 mil.', forte: 1, d: 'Com o teste, a empresa ganha 150 na metade boa, não perde nada na ruim e paga 10. Média: 75 − 10 = 65.', c: 'Na vida real, nenhum teste é perfeito. Mas a conta mostra até quanto valeria pagar por um muito bom: R$ 50 mil.' },
    { t: 'Sim, pois decisões caras sempre merecem uma pesquisa.', d: 'Só se o resultado puder mudar a decisão. Se a empresa fosse lançar de qualquer jeito, o teste seria desperdício.', c: 'A regra faria a empresa pagar por pesquisas que ninguém seguiria.' },
    { t: 'Não, pois R$ 10 mil reduzem o ganho e não mudam as chances.', d: 'As chances de o produto dar certo não mudam. O que muda é o que a empresa faz ao saber.', c: 'O raciocínio parece correto e joga fora o valor da informação.' }],
  comp_txt: 'A 4.3 ensina a pesar cenários. A 5.1 lembra que uma pesquisa vale pelo que permite deixar de fazer.',
  principio: 'Informação vale o tamanho do erro que ela evita.' }
]});
