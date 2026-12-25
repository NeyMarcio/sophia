CONTEUDO.unidades.push({
id: '5.5', titulo: 'Planejar e ler uma pesquisa', modulo: 5, revisado: '24/12/2026',
objetivos: ['Encomendar ou planejar uma pesquisa a partir de uma decisão.', 'Escolher quem ouvir e saber o que essa escolha permite concluir.', 'Cruzar respostas para encontrar o que a média esconde.'],
abertura: {
  enunciado: 'Uma cantina universitária ouviu 400 alunos: 40% comprariam um almoço vegetariano. O dono acha pouco e desiste. Uma sócia pede para ver as respostas separadas por turno. Por que isso importaria?',
  ops: [
    { t: 'Não importaria: 40% é 40%, qualquer que seja o turno.', r: 'O total está certo e pode esconder dois grupos muito diferentes. A demonstração mostra um turno em que a resposta foi de 70%.' },
    { t: 'Porque a média pode juntar um grupo que quer com outro que não quer.', r: 'É isso. A cantina não vende para a média. Vende para quem está ali naquela hora. Separar os grupos pode transformar um "não" em um "sim, à noite".' },
    { t: 'Porque 400 pessoas são poucas para tomar uma decisão.', r: 'Para o total, 400 pessoas sorteadas dão uma margem de cerca de 5 pontos. É razoável. O problema não está no tamanho, e sim no que se perguntou aos dados.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>A pesquisa foi bem-feita, e a resposta foi 40%. A quem pertence esse número?</p><!--ABERTURA-->` },
{ id: 'plano', t: 'Antes de sair perguntando', h: `
<p>A unidade 5.1 mostrou como fazer boas perguntas. Aqui, vamos à pesquisa inteira. Ela começa em uma folha, o <strong><em>briefing</em></strong>, que serve tanto para contratar alguém quanto para não se perder ao fazer sozinho:</p>
<ol>
<li><strong>A decisão</strong> que a pesquisa vai apoiar.</li>
<li><strong>Uma pergunta central.</strong> Uma só. As outras existem para ajudá-la.</li>
<li><strong>As hipóteses:</strong> o que vocês já acham que vão encontrar.</li>
<li><strong>Quem precisa ser ouvido.</strong></li>
<li><strong>Prazo e dinheiro.</strong> A melhor pesquisa do mundo não vale nada se chegar depois da decisão.</li></ol>
<h3>Alguém já perguntou?</h3>
<p><strong>Dados secundários</strong> já existem e foram coletados por outra pessoa ou para outro fim: as suas vendas, o IBGE, associações do setor, estudos publicados. São rápidos e baratos. Ao usá-los, pergunte quem coletou, quando, como e para quê. <strong>Dados primários</strong> são os que você vai buscar, porque ninguém tinha a resposta.</p>
<p>Desconfie de um dado sem <strong>data</strong>, sem <strong>fonte</strong> ou que só apareceu porque convinha a alguém. E anote quando ele foi <strong>coletado</strong>, e não quando foi publicado: um anuário novo pode trazer números de dois anos atrás.</p>
<h3>Quanto vale pesquisar?</h3>
<p>Compare o custo da pesquisa com o custo de errar. Gastar R$ 20 mil para decidir sobre R$ 600 mil, em um mercado que você não conhece, pode ser um bom seguro. Gastar os mesmos R$ 20 mil para decidir sobre R$ 40 mil, não.</p>
<h3>Fazer ou contratar?</h3>
<p>Uma dúvida simples e de baixo risco se resolve em casa. Quando errar custa caro, ou quando os entrevistados não seriam francos com você, um instituto independente vale o preço. O briefing continua sendo seu.</p>
<p class="pense"><strong>Pense:</strong> que pergunta sobre o seu trabalho ou estudo já deve ter sido respondida por alguém? Onde estaria?</p>` },
{ id: 'quem', t: 'Quem ouvir?', h: `
<h3>Quando há sorteio</h3>
<p>Em uma <strong>amostra por sorteio</strong>, cada pessoa do grupo tem uma chance conhecida de ser escolhida. Só assim a margem de erro da unidade 2.4 faz sentido. Há variações práticas:</p>
<ul>
<li><strong>Simples:</strong> sorteiam-se nomes de uma lista completa.</li>
<li><strong>Sistemática:</strong> sorteia-se o primeiro e pula-se sempre o mesmo número. Para 200 em 4.000, um a cada 20.</li>
<li><strong>Estratificada:</strong> divide-se em grupos e sorteia-se dentro de cada um, para que nenhum fique de fora.</li>
<li><strong>Por conglomerado:</strong> sorteiam-se quarteirões ou turmas inteiras. Sai mais barato e é menos preciso.</li></ul>
<h3>Quando não há</h3>
<ul>
<li><strong>Por conveniência:</strong> quem estava por perto. É o tipo mais frágil.</li>
<li><strong>Por julgamento:</strong> quem o pesquisador acha que sabe mais.</li>
<li><strong>Por cota:</strong> escolhe-se à mão até repetir as proporções conhecidas, como metade de mulheres. Parece representativa, mas quem escolheu as pessoas dentro da cota foi o entrevistador.</li></ul>
<p>Essas amostras servem para <strong>descobrir</strong> ideias e testar perguntas. Não autorizam frases como "38% dos moradores acham".</p>
<h3>Quanta gente?</h3>
<table><thead><tr><th>Sorteados</th><th>Margem de erro, com 95% de confiança</th></tr></thead><tbody>
<tr><td>100</td><td>cerca de 10 pontos</td></tr><tr><td>400</td><td>cerca de 5</td></tr><tr><td>1.000</td><td>cerca de 3</td></tr></tbody></table>
<p>De onde vêm esses números? Com 95% de confiança, há um atalho para estimar uma porcentagem:</p>
<div class="conta"><p>Pessoas ≈ 1 ÷ erro²</p><p>Para 5 pontos: 1 ÷ 0,05² = 1 ÷ 0,0025 = <strong>400</strong></p></div>
<p>O tamanho da cidade quase não importa: 400 servem para 100 mil ou 10 milhões de habitantes. Em grupos pequenos, bastam menos. Em um condomínio com 400 moradores, umas 200 pessoas dão os mesmos 5 pontos.</p>
<p>Para cortar o erro pela metade, é preciso quadruplicar a amostra. E nenhum tamanho corrige uma escolha enviesada.</p>` },
{ id: 'campo', t: 'Da conversa ao cruzamento', h: `
<h3>Ouvir poucos, a fundo</h3>
<p>A <strong>pesquisa qualitativa</strong> não mede quantos. Descobre <strong>quais</strong> motivos, palavras e medos existem. As duas formas mais comuns:</p>
<table><thead><tr><th></th><th>Entrevista em profundidade</th><th>Grupo de discussão</th></tr></thead><tbody>
<tr><td>Como é</td><td>Uma pessoa por vez, com um roteiro aberto</td><td>De 7 a 12 pessoas e um moderador</td></tr>
<tr><td>Boa para</td><td>Temas íntimos, agendas difíceis, histórias longas</td><td>Ver ideias se chocarem e se completarem</td></tr>
<tr><td>Cuidado</td><td>Toma muito tempo</td><td>Uma voz forte pode calar as outras</td></tr></tbody></table>
<p>Em geral, três ou quatro grupos bastam: a partir daí, ouve-se quase sempre o que já foi dito.</p>
<h3>Testar o questionário</h3>
<p>O livro de pesquisa da FGV conta um caso. Um fabricante de louças testou seu questionário no Rio e em São Paulo e foi a campo no país todo. Do Rio Grande do Sul vieram casas com um banheiro e <strong>cinco bidês</strong>. Lá, bidê é o criado-mudo, o móvel ao lado da cama. Teste com pessoas parecidas com <strong>todas</strong> as que vão responder.</p>
<h3>Conferir</h3>
<p>Entrevistador cansado inventa. Quem contrata deve verificar uma parte das entrevistas, sorteada, logo depois de feitas.</p>
<h3>Cruzar</h3>
<p>A <strong>tabulação cruzada</strong> separa as respostas de uma pergunta pelas de outra: a intenção de compra por turno, a satisfação por tempo de casa. É simples e costuma ser o melhor primeiro passo da análise. Planeje os cruzamentos <strong>antes</strong>. Quem cruza tudo com tudo sempre acha algo, por puro acaso.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>Os 400 alunos foram sorteados da lista de matrículas. A pergunta foi "Compraria, nesta semana, um almoço ou jantar vegetariano por R$ 18?". Os números foram criados para o exemplo.</p>
<table><thead><tr><th>Turno</th><th>Ouvidos</th><th>Sim</th><th>Parte</th></tr></thead><tbody>
<tr><td>Dia</td><td>240</td><td>48</td><td>20%</td></tr>
<tr><td>Noite</td><td>160</td><td>112</td><td><strong>70%</strong></td></tr>
<tr><td>Todos</td><td>400</td><td>160</td><td>40%</td></tr></tbody></table>
<figure><svg viewBox="0 0 520 180" class="graf" role="img" aria-label="Comprariam: 40% de todos, 20% dos alunos do dia e 70% dos da noite.">
<path class="eixo" d="M120 10V166"/><path class="l1" style="stroke-width:24" d="M120 36H280M120 88H200"/><path class="l2" style="stroke-width:24" d="M120 140H400"/>
<text x="110" y="41" text-anchor="end">Todos</text><text x="110" y="93" text-anchor="end">Dia</text><text x="110" y="145" text-anchor="end">Noite</text><text x="288" y="41">40%</text><text x="208" y="93">20%</text><text class="t2" x="408" y="145">70%</text></svg><figcaption>Nenhum dos dois turnos se parece com a média.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>A média mentiu?</strong> Não. Ela descreveu um aluno que não existe, metade do dia e metade da noite.</li>
<li><strong>Por que a noite?</strong> A tabela não diz. Cinco conversas disseram: quem chega do trabalho quer algo leve, e a cantina só tem salgados a essa hora. Talvez "vegetariano" importe menos do que "leve".</li>
<li><strong>Quão seguros são os 70%?</strong> São 160 pessoas, e não 400. A margem aumenta para uns 8 pontos. Ainda assim, a distância até os 20% é enorme.</li>
<li><strong>Isso já é venda?</strong> É intenção, e a 5.1 ensinou a desconfiar. O próximo passo é vender 30 jantares por noite, durante duas semanas.</li>
<li><strong>E se a sócia tivesse cruzado com vinte perguntas?</strong> Alguma daria diferença por acaso. Ela cruzou com o turno porque tinha um motivo: cardápio e público mudam às 18h.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Quem recusa também informa.</strong> Se só 4 em cada 100 respondem, os outros 96 podem pensar diferente.</li>
<li><strong>Grupos pequenos dentro da amostra têm margens grandes.</strong> Entre 400 pessoas, só 12 podem ser canhotas e vegetarianas.</li>
<li><strong>Um grupo de discussão não vota.</strong> "Sete de dez gostaram" não vale para a cidade.</li>
<li><strong>Quem responde confia em você.</strong> Diga para que serve, guarde o anonimato prometido e colete só o necessário.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Escolher o método antes da pergunta.</li>
<li>Chamar de representativa uma enquete em rede social.</li>
<li>Entregar um relatório com 80 gráficos e nenhuma resposta.</li>
<li>Esconder no rodapé quantas pessoas foram ouvidas, e como.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: o que não pode faltar em um briefing? O que uma amostra por conveniência não permite dizer? Para que serve cruzar respostas?</p>
<details><summary>Conferir</summary><ul>
<li>A decisão, uma pergunta central, as hipóteses, quem ouvir, prazo e dinheiro.</li>
<li>Quantos, na população toda, pensam de certo modo.</li>
<li>Para ver se a média junta grupos muito diferentes.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Amostras (2.4):</strong> de onde vem a margem de erro.</li>
<li><strong>Questionário e campo (5.6) e pesquisa qualitativa (5.7):</strong> como executar o plano.</li>
<li><strong>Segmentação (5.2):</strong> os grupos que o cruzamento revela.</li>
<li><strong>Diagnóstico (10.3):</strong> dividir até achar onde está a diferença.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>PINHEIRO, Roberto Meireles <em>et al</em>. <em>Pesquisa de mercado</em>. Rio de Janeiro: Editora FGV, 2011. Trata do briefing, das amostras, dos grupos de discussão e da análise. É a fonte do caso dos bidês e da tabela de margens.</li>
<li>KOTLER, Philip; KELLER, Kevin Lane. <em>Administração de marketing</em>. 15. ed. São Paulo: Pearson, 2018.</li></ul>` }
],
exercicios: [
{ id: '5.5-01', tipo: 'escolha', comp: 'mercado', secao: 'plano',
  enunciado: 'Uma rede de farmácias vai contratar uma pesquisa. Qual destes pedidos daria o melhor resultado?',
  dica: 'Em qual deles o instituto saberia quando terminou?',
  ops: [
    { t: '"Queremos conhecer melhor o nosso cliente em todos os aspectos."', d: 'Nada fica de fora, e por isso nada fica dentro.', c: 'Chegaria um belo relatório sem nenhuma decisão ao final.' },
    { t: '"Façam quatro grupos de discussão e um questionário na internet."', d: 'Define o método antes do problema. Talvez as vendas já respondessem.', c: 'A rede pagaria por ferramentas à procura de uma pergunta.' },
    { t: '"Precisamos provar que o serviço de entrega é um sucesso."', d: 'Pede uma conclusão, e não uma pesquisa.', c: 'O instituto acharia clientes felizes. Sempre existem alguns.' },
    { t: '"Vamos ou não manter a entrega 24 horas? Decidimos em maio."', forte: 1, d: 'Traz a decisão e o prazo. O instituto pode propor a pergunta central e o método.', c: 'Falta dizer o que vocês já sabem, quem deve ser ouvido e quanto podem gastar. E que resultado faria manter ou encerrar.' }],
  comp_txt: 'Um pede tudo, outro pede uma ferramenta, outro pede aplausos. Só um pede ajuda para decidir.',
  principio: 'Comece o pedido pela decisão. O resto do briefing decorre dela.' },
{ id: '5.5-02', tipo: 'escolha', comp: 'analise', secao: 'quem',
  enunciado: 'Um portal pergunta aos leitores: "Você é a favor do novo parque?". Respondem 48 mil pessoas, e 82% dizem sim. Um instituto sorteia 600 moradores e encontra 51%. Em qual número confiar para saber o que a cidade pensa?',
  dica: 'Quem decidiu quem responderia, em cada caso?',
  ops: [
    { t: 'No do portal, pois 48 mil é uma amostra 80 vezes maior.', d: 'É maior e se escolheu sozinha. Quem quer muito o parque clica mais.', c: 'A prefeitura contaria com um apoio que metade da cidade não dá.' },
    { t: 'No do instituto, pois cada morador podia ser sorteado.', forte: 1, d: 'Com 600 sorteados, a margem é de uns 4 pontos. O portal tem um erro cujo tamanho ninguém conhece.', c: 'Ainda vale perguntar quantos sorteados se recusaram a responder. O portal também informa algo: há 39 mil pessoas dispostas a se manifestar.' },
    { t: 'Na média dos dois, para aproveitar toda a informação.', d: 'Misturar um dado bom com um enviesado estraga o bom.', c: 'O número final não descreveria ninguém.' },
    { t: 'Em nenhum, pois os resultados se contradizem.', d: 'Eles medem coisas diferentes: os moradores e os leitores animados.', c: 'Uma boa pesquisa seria descartada por causa de uma enquete.' }],
  comp_txt: 'O portal contou quem levantou a mão. O instituto escolheu a quem perguntar.',
  principio: 'Antes do tamanho da amostra, olhe a porta por onde as pessoas entraram.' },
{ id: '5.5-03', tipo: 'calculo', comp: 'mercado', secao: 'quem', unidade_resp: 'convites', rotulo: 'Sua resposta, em número de convites',
  gera() { return { n: sorteia(2, 12) * 50, r: [2, 4, 5, 10, 20][sorteia(0, 4)] }; },
  enunciado: v => `Uma empresa precisa de ${v.n} questionários respondidos. Em pesquisas parecidas, enviadas por e-mail, ${v.r}% das pessoas respondem. Quantos convites ela deve enviar?`,
  resposta: v => v.n * 100 / v.r, dica: 'De cada 100 convites, quantas respostas voltam?',
  erros: [[v => v.n * v.r / 100, 'Essas seriam as respostas se você enviasse só o número de que precisa.'], [v => v.n, 'Isso só bastaria se todos respondessem.'], [v => v.n * (1 + (100 - v.r) / 100), 'Somar a parte que falta não basta. Divida pela taxa de resposta.']],
  resolucao: v => `${v.n} ÷ ${(v.r / 100).toLocaleString('pt-BR')} = <strong>${(v.n * 100 / v.r).toLocaleString('pt-BR')}</strong> convites. O número resolve a quantidade, e não o viés: ${100 - v.r}% não vão responder, e podem ser justamente os mais ocupados ou os menos interessados. Um lembrete gentil a quem não respondeu costuma valer mais do que mil convites novos.`,
  principio: 'Convide pensando em quantos respondem e desconfie pensando em quem não respondeu.' },
{ id: '5.5-04', tipo: 'escolha', comp: 'mercado', secao: 'campo',
  enunciado: 'Uma marca quer saber por que homens não compram seu creme para o rosto. Planeja grupos de discussão com dez homens, em uma sala, com a equipe da marca observando. Que mudança ajudaria mais?',
  dica: 'O que eles diriam na frente de outros nove?',
  ops: [
    { t: 'Conversar com cada um a sós, em entrevistas em profundidade.', forte: 1, d: 'Vergonha e aparência são assuntos em que um grupo cala ou faz piada. A sós, aparece o motivo.', c: 'Doze ou quinze boas entrevistas podem bastar para encontrar os motivos. Para saber quantos homens têm cada um, seria preciso um questionário depois.' },
    { t: 'Aumentar os grupos para vinte homens, para ouvir mais gente.', d: 'Mais plateia, menos franqueza. E, com vinte, quase ninguém fala.', c: 'Os dois mais desinibidos fariam a pesquisa pelos outros dezoito.' },
    { t: 'Trocar os grupos por um questionário com mil homens.', d: 'Mede quantos escolhem cada resposta. Vocês ainda não sabem quais respostas oferecer.', c: 'Mil pessoas marcariam "não tenho interesse", e o porquê continuaria oculto.' },
    { t: 'Incluir mulheres nos grupos, para equilibrar as opiniões.', d: 'Elas podem ser quem compra, e vale ouvi-las, à parte. No mesmo grupo, inibem ainda mais.', c: 'Os homens responderiam para impressionar.' }],
  comp_txt: 'O método precisa caber no assunto. Este não gosta de plateia.',
  principio: 'Pergunte onde a pessoa conseguiria dizer a verdade. O método é esse.' },
{ id: '5.5-05', tipo: 'escolha', comp: 'analise', secao: 'campo',
  enunciado: 'Uma escola pergunta a satisfação dos pais: média 7,8, igual à do ano passado. A diretora se tranquiliza. Ao separar por série, uma analista vê: anos iniciais, 9,1; sexto ano, 4,6. O que concluir?',
  dica: 'O que a média de 7,8 estava fazendo com o sexto ano?',
  ops: [
    { t: 'A escola vai bem, pois a média geral continua alta.', d: 'O geral vai bem porque os satisfeitos são muitos. O sexto ano continua lá.', c: 'As famílias do sexto ano sairiam, e a média só cairia depois.' },
    { t: 'A pesquisa está errada, pois a diferença é grande demais.', d: 'Pode haver um erro, e vale conferir. Grupos muito diferentes também existem.', c: 'O aviso seria arquivado como um defeito.' },
    { t: 'Há algo no sexto ano, escondido por quem está satisfeito.', forte: 1, d: 'O cruzamento localizou o problema. Agora é preciso descobrir qual é: a troca de professores, os horários, uma turma difícil.', c: 'Veja quantas famílias do sexto ano responderam: com dez, a nota pode mudar muito. E compare com o sexto ano do ano passado.' },
    { t: 'É preciso cruzar com todas as outras perguntas do questionário.', d: 'Quem cruza tudo acha diferenças por acaso. Já existe uma com sentido para investigar.', c: 'A analista teria quarenta tabelas e perderia a que importava.' }],
  comp_txt: 'A média não mudou, e ninguém perguntou o que ela estava misturando.',
  principio: 'Uma média estável pode ser uma alegria e um problema se cancelando.' },
{ id: '5.5-06', tipo: 'ordem', comp: 'mercado', secao: 'plano',
  enunciado: 'Uma livraria quer decidir se abre aos domingos. Coloque os passos da pesquisa na ordem mais sensata.',
  dica: 'Do que é grátis para o que é caro.',
  itens: [['Escrever a decisão e o resultado que faria abrir.', 'Evita procurar motivos depois.'], ['Ver o que as vendas de sábado e outras lojas já mostram.', 'Dados que existem custam quase nada.'], ['Conversar com alguns clientes, para achar os motivos.', 'Mostra o que perguntar a muitos.'], ['Testar o questionário com poucas pessoas e corrigi-lo.', 'Antes de errar com quatrocentas.'], ['Aplicar a uma amostra sorteada e cruzar o que foi planejado.', 'Agora o número responde à pergunta.']],
  principio: 'Decida, consulte, converse, teste e só então meça.' },
{ id: '5.5-07', tipo: 'calculo', comp: 'analise', secao: 'campo', unidade_resp: '%', rotulo: 'Sua resposta, em % (só o número)',
  gera() { let v, r; do { const a = sorteia(1, 9) * 20, b = sorteia(1, 9) * 20, p = sorteia(1, 9) * 10, q = sorteia(1, 9) * 10; v = { a, b, p, q }; r = (a * p + b * q) / (a + b); } while (v.a === v.b || v.p === v.q || Math.abs(r * 10 - Math.round(r * 10)) > 1e-6 || r === (v.p + v.q) / 2); return v; },
  enunciado: v => `Em uma pesquisa, ${v.p}% dos ${v.a} clientes novos e ${v.q}% dos ${v.b} clientes antigos disseram que recomendariam a loja. Que porcentagem do total de entrevistados recomendaria?`,
  resposta: v => (v.a * v.p + v.b * v.q) / (v.a + v.b), dica: 'Quantas pessoas de cada grupo recomendariam? E quantas foram ouvidas ao todo?',
  erros: [[v => (v.p + v.q) / 2, 'A média simples só serviria se os dois grupos tivessem o mesmo tamanho.'], [v => v.a > v.b ? v.p : v.q, 'Essa é só a porcentagem do grupo maior.'], [v => Math.round((v.a * v.q + v.b * v.p) / (v.a + v.b) * 100) / 100, 'Você trocou os grupos.']],
  resolucao: v => { const x = v.a * v.p / 100, y = v.b * v.q / 100, r = (x + y) / (v.a + v.b) * 100; return `Novos: ${v.p}% de ${v.a} = ${x}. Antigos: ${v.q}% de ${v.b} = ${y}. Total: ${x + y} de ${v.a + v.b} = <strong>${(Math.round(r * 100) / 100).toLocaleString('pt-BR')}%</strong>. O total fica mais perto do grupo maior. Se no próximo ano forem ouvidos mais clientes ${v.p > v.q ? 'antigos' : 'novos'}, ele cairá sem que ninguém tenha mudado de opinião.`; },
  principio: 'O total depende das respostas e também de quantos de cada grupo você ouviu.' },
{ id: '5.5-08', tipo: 'escolha', comp: 'analise', secao: 'plano',
  enunciado: 'Um empresário quer abrir uma creche e cita um estudo: "65% das famílias pagariam mais por uma creche com inglês". O estudo foi feito há nove anos, em outro país, por uma rede de escolas de inglês. Como usá-lo?',
  dica: 'Quem coletou, quando, onde e para quê?',
  ops: [
    { t: 'Usar os 65%, já que é um estudo publicado e com números.', d: 'Ser publicado não o torna recente, próximo nem neutro.', c: 'O plano inteiro se apoiaria em famílias de outro lugar e de outro tempo.' },
    { t: 'Ignorá-lo, pois dados de terceiros nunca são confiáveis.', d: 'Muitos são ótimos, como os do IBGE. Cada um precisa ser examinado.', c: 'Ele pagaria para descobrir coisas que já estão disponíveis de graça.' },
    { t: 'Descontar um terço, para compensar o exagero do estudo.', d: 'Ninguém sabe se o exagero é de um terço, de dois ou de nada.', c: 'O palpite sairia com aparência de correção técnica.' },
    { t: 'Como uma hipótese, a ser testada com famílias do bairro.', forte: 1, d: 'Serve para sugerir a pergunta, e não a resposta. O interesse de quem o fez pede cuidado redobrado.', c: 'Contar quantas crianças pequenas há no bairro, pelos dados do Censo, é um uso muito melhor de dados secundários neste caso.' }],
  comp_txt: 'O número é sedutor porque já vem pronto. Pronto, para outra pessoa.',
  principio: 'Todo dado alheio foi feito para a pergunta de alguém. Veja se é também a sua.' },
{ id: '5.5-09', tipo: 'escolha', comp: 'comunicacao', secao: 'limites',
  enunciado: 'Você recebe um relatório: "72% preferem a nova embalagem". No rodapé: "Pesquisa com 25 pessoas, na saída da nossa loja, em uma terça à tarde". O diretor quer trocar todas as embalagens. O que dizer?',
  dica: 'Quantas pessoas são 72% de 25? E quem elas são?',
  ops: [
    { t: 'Que 18 clientes gostaram, o que é um bom sinal e só um sinal.', forte: 1, d: 'São poucas pessoas, por conveniência, e já são clientes. Dá uma ideia, e não uma medida.', c: 'Um teste melhor é barato: a embalagem nova em metade das lojas, por um mês. As vendas responderão com mais franqueza do que a calçada.' },
    { t: 'Que 72% é uma maioria clara, e a troca pode ser feita.', d: 'É a maioria de 25 pessoas que saíam da loja.', c: 'Se os clientes habituais não reconhecerem o produto, a descoberta virá pelo caixa.' },
    { t: 'Que a pesquisa é inútil e deve ser refeita com 2 mil pessoas.', d: 'Ela tem alguma utilidade. E 2 mil na mesma calçada repetiriam o viés.', c: 'A empresa gastaria muito para perguntar o mesmo às mesmas pessoas.' },
    { t: 'Que falta calcular a margem de erro para uma amostra de 25.', d: 'A margem supõe um sorteio, que não houve.', c: 'Um número técnico daria respeito a uma conversa de calçada.' }],
  comp_txt: 'A porcentagem ocupa o título, e a explicação, o rodapé. Leia de baixo para cima.',
  principio: 'Comece pelo rodapé: quantos, quem e como. Só depois leia o título.' },
{ id: '5.5-10', tipo: 'escrita', comp: 'mercado', secao: 'plano',
  enunciado: 'Escreva um briefing de meia página para uma pesquisa de que você ou alguém precise: decisão, pergunta central, uma ou duas hipóteses, dados que já existem, quem ouvir e como escolher essas pessoas, prazo e gasto. Diga que cruzamento você faria, por que motivo, e o que a pesquisa não vai permitir concluir.',
  referencia: 'Exemplo: um condomínio de 180 apartamentos. Decisão: trocar ou não o salão de festas por uma sala de trabalho, na assembleia de 20/4. Pergunta central: com que frequência cada espaço seria usado? Hipótese: quem trabalha em casa usaria a sala toda semana; o salão tem poucos usuários, mas muito apegados. Dados que existem: o livro de reservas mostra 31 festas em um ano, de 14 apartamentos. Quem ouvir: todos os 180, com um formulário e duas visitas a quem não responder, porque são poucos e o sorteio não compensa. Antes, cinco conversas para achar as palavras e um teste com três vizinhos. Gasto: R$ 40 e umas dez horas minhas. Cruzamento: frequência de uso por trabalhar em casa ou não, porque é a minha hipótese. O que não vai permitir concluir: se as pessoas usarão mesmo a sala. Dizer é barato. Por isso, proponho três meses de teste com mesas no salão, nos dias sem festa.',
  criterios: ['Começou por uma decisão com data.', 'Formulou uma única pergunta central.', 'Procurou dados que já existem.', 'Justificou quem ouvir e como escolher.', 'Disse o que a pesquisa não permitirá concluir.'],
  principio: 'Um bom briefing já diz o que você não vai ficar sabendo.' },
{ id: '5.5-O1', oraculo: 1, tipo: 'calculo', comp: 'analise', secao: 'quem', unidade_resp: 'ª pessoa da lista', rotulo: 'Sua resposta, a posição na lista',
  gera() { const k = [10, 15, 20, 25, 40][sorteia(0, 4)], n = sorteia(3, 12) * 20; return { k, n, N: k * n, s: sorteia(2, k - 1), q: sorteia(4, 9) }; },
  enunciado: v => `Uma lista tem ${v.N.toLocaleString('pt-BR')} clientes, em ordem de cadastro. Você quer uma amostra sistemática de ${v.n}: sorteia o primeiro e depois pula sempre o mesmo número. O sorteio indicou a posição ${v.s}. Em que posição está o ${v.q}º cliente da amostra?`,
  resposta: v => v.s + (v.q - 1) * v.k, dica: 'De quantos em quantos clientes você pula? Quantos pulos há até o que procura?',
  erros: [[v => v.s + v.q * v.k, 'Você deu um pulo a mais. O primeiro já é o sorteado.'], [v => v.q * v.k, 'Você começou do zero, e não da posição sorteada.'], [v => (v.q - 1) * v.k, 'Faltou somar a posição do primeiro.'], [v => v.s * v.q, 'Some os pulos à posição inicial. Não a multiplique.']],
  resolucao: v => `Intervalo: ${v.N.toLocaleString('pt-BR')} ÷ ${v.n} = ${v.k}. O ${v.q}º está a ${v.q - 1} pulos do primeiro: ${v.s} + ${v.q - 1} × ${v.k} = <strong>${v.s + (v.q - 1) * v.k}</strong>. O método é prático, com um cuidado: se a lista tiver um ritmo próprio, como um chefe a cada ${v.k} nomes, a amostra pode cair sempre no mesmo tipo de pessoa.`,
  principio: 'Sorteie o começo, mantenha o passo e veja se a lista não dança no mesmo ritmo.' },
{ id: '5.5-O2', oraculo: 1, liga: ['2.4', '5.5'], tipo: 'escolha', comp: 'analise', secao: 'campo',
  enunciado: 'Uma equipe cruzou a satisfação com 40 características dos clientes, do bairro ao signo. Achou: "Clientes de Libra são 12 pontos mais satisfeitos". O gerente quer uma campanha para librianos. Qual é a melhor explicação?',
  dica: 'Em 40 tentativas, quantas dariam alguma diferença só por acaso?',
  ops: [
    { t: 'Librianos buscam o equilíbrio e se satisfazem mais facilmente.', d: 'Toda coincidência aceita uma boa história, inventada depois.', c: 'A campanha teria um belo texto e nenhum efeito.' },
    { t: 'A diferença é pequena demais para justificar uma campanha.', d: 'Doze pontos não são poucos. O problema é de onde eles vieram.', c: 'Se fossem vinte, o gerente faria a campanha pelo mesmo acaso.' },
    { t: 'Faltou cruzar com o ascendente, para um resultado preciso.', d: 'Mais cruzamentos dão mais coincidências, em grupos cada vez menores.', c: 'A equipe acharia algo ainda mais espetacular e ainda mais falso.' },
    { t: 'Com 40 cruzamentos, uma ou duas diferenças assim são o esperado.', forte: 1, d: 'Quem procura em muitos lugares sempre encontra algo. É o acaso, e não o signo.', c: 'Há um teste simples: ver se a diferença se repete em outra amostra. Quase certamente, no próximo mês, o signo mais feliz será outro.' }],
  comp_txt: 'A 2.4 explica as oscilações do acaso. A 5.5 pede que os cruzamentos sejam escolhidos antes, por um motivo.',
  principio: 'Se você só procurou depois de olhar, chame de pista, e não de descoberta.' },
{ id: '5.5-O3', oraculo: 1, liga: ['5.2', '5.5'], tipo: 'escolha', comp: 'mercado', secao: 'campo',
  enunciado: 'Um aplicativo de exercícios pesquisa seus usuários e descobre que a "duração ideal" do treino é, em média, 32 minutos. Lança só treinos de 32 minutos, e o uso cai. As respostas se concentravam em 10 e em 55 minutos. O que houve?',
  dica: 'Quantas pessoas pediram 32 minutos?',
  ops: [
    { t: 'Os usuários mentiram sobre o tempo que gostariam de treinar.', d: 'Eles foram claros: uns querem 10, outros, 55. Ninguém pediu 32.', c: 'A culpa ficaria com quem respondeu, e a leitura errada se repetiria.' },
    { t: 'Havia dois públicos, e o produto foi feito para o meio vazio.', forte: 1, d: 'Um quer caber no almoço, o outro quer um treino completo. A média caiu onde não há ninguém.', c: 'Olhar a distribuição, e não só a média, teria mostrado os dois grupos. Duas linhas de treino, ou a escolha da duração, atendem os dois.' },
    { t: 'A pesquisa deveria ter usado a mediana em vez da média.', d: 'A mediana também poderia cair no meio dos dois grupos.', c: 'O treino passaria a ter 28 minutos e continuaria a não servir a ninguém.' },
    { t: 'Faltou perguntar a idade, o peso e a renda dos usuários.', d: 'Poderia ajudar a descrever os grupos. O essencial já estava nas respostas.', c: 'Haveria mais colunas na planilha e a mesma média no fim.' }],
  comp_txt: 'A 5.2 divide o mercado. A 5.5 mostra onde a divisão aparece: na forma das respostas.',
  principio: 'Antes de atender a média, veja se há alguém nela.' },
{ id: '5.5-O4', oraculo: 1, liga: ['5.5', '9.2'], tipo: 'escolha', comp: 'pessoas', secao: 'quem',
  enunciado: 'Uma empresa faz uma pesquisa de clima "anônima". O formulário pede setor, cargo, idade e sexo. Todos dão notas altas, mas a rotatividade é enorme. Uma funcionária explica: "Sou a única engenheira de 50 anos aqui". O que mudar?',
  dica: 'Quem conseguiria descobrir o que ela respondeu?',
  ops: [
    { t: 'Repetir a pesquisa e pedir que todos sejam mais sinceros.', d: 'Pedir coragem é mais fácil do que torná-la desnecessária.', c: 'As notas subiriam mais um pouco.' },
    { t: 'Tornar a pesquisa obrigatória, para que ninguém fique de fora.', d: 'Quem tem medo responderia, com medo.', c: 'Haveria 100% de participação e 0% de informação.' },
    { t: 'Tirar o que identifica e deixar alguém de fora coletar os dados.', forte: 1, d: 'Somando as quatro respostas, muita gente fica reconhecível. O anonimato estava só no título.', c: 'Pergunte só o que será usado e publique apenas grupos com um mínimo de pessoas. E converse com quem já saiu: essas pessoas têm menos a temer.' },
    { t: 'Trocar a pesquisa por uma caixa de sugestões na recepção.', d: 'Muda o papel, e não o medo. Com a recepção olhando, talvez piore.', c: 'A caixa ficaria vazia, e a direção concluiria que não há sugestões.' }],
  comp_txt: 'A 9.2 explica o silêncio. A 5.5 mostra que o questionário também pode provocá-lo.',
  principio: 'Se dá para adivinhar quem respondeu, a resposta já foi escolhida com cuidado.' }
]});
