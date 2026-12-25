CONTEUDO.unidades.push({
id: '7.3', titulo: 'Funil, aquisição e retenção', modulo: 7, revisado: '24/12/2026',
objetivos: ['Encontrar em que etapa os clientes se perdem.', 'Descobrir quanto custa, de verdade, trazer mais um cliente.', 'Explicar por que reter muda tanto o tamanho de um negócio.'],
abertura: {
  enunciado: 'Um curso on-line por assinatura recebe 10 mil visitas por mês. Delas, saem 20 novos alunos. Todo mês, 20% dos alunos cancelam, e o total está parado em 100. Há verba para uma só melhoria. Qual?',
  ops: [
    { t: 'Mais anúncios, para ter 20% a mais de visitas.', r: 'É a escolha mais comum e a que menos rende aqui. Mais gente entraria por um funil que perde quase todos, para cair em um balde furado.' },
    { t: 'Um período de teste melhor, para mais pessoas assinarem.', r: 'Muito bom: na demonstração, os novos alunos passam de 20 para 30 com as mesmas visitas. No primeiro mês, é até igual à melhor opção. Depois, fica para trás.' },
    { t: 'Descobrir por que cancelam e reduzir as saídas à metade.', r: 'É a menos visível, e a que mais cresce com o tempo. Cada aluno que fica se soma aos próximos. O gráfico da demonstração mostra a diferença depois de um ano.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Entram 20, saem 20. O que fazer para sair do lugar?</p><!--ABERTURA-->` },
{ id: 'funil', t: 'Onde as pessoas se perdem', h: `
<p>Entre ouvir falar de você e comprar, a pessoa dá vários passos, e em cada um parte delas fica pelo caminho. O <strong>funil de vendas</strong> conta quantas passam de uma etapa à outra. Veja o do curso:</p>
<table><thead><tr><th>Etapa</th><th>Pessoas</th><th>Passam da anterior</th></tr></thead><tbody>
<tr><td>Visitam a página</td><td>10.000</td><td></td></tr>
<tr><td>Criam um cadastro</td><td>500</td><td>5%</td></tr>
<tr><td>Fazem a aula de teste</td><td>100</td><td>20%</td></tr>
<tr><td>Assinam</td><td>20</td><td>20%</td></tr></tbody></table>
<p>Cada porcentagem é uma <strong>taxa de conversão</strong>. Como as etapas se multiplicam, melhorar qualquer uma delas em 20% aumenta as assinaturas nos mesmos 20%. A questão é onde esses 20% são mais fáceis e baratos de conseguir.</p>
<h3>Como achar o vazamento</h3>
<ol>
<li><strong>Compare</strong> cada taxa com o seu passado ou com grupos diferentes, não com um "número ideal" da internet.</li>
<li><strong>Veja</strong> alguém passar pela etapa. Cinco pessoas tentando se cadastrar na sua frente mostram mais do que uma planilha.</li>
<li><strong>Pergunte</strong> a quem parou o que faltou.</li></ol>
<h3>Um funil não é uma peneira de gente ruim</h3>
<p>Nem todos que visitam precisam comprar. Alguns não têm o problema que você resolve. Forçar a passagem deles enche a etapa seguinte de pessoas que vão desistir, reclamar ou cancelar.</p>` },
{ id: 'aquisicao', t: 'Quanto custa trazer alguém', h: `
<p>O <strong>custo de aquisição de clientes</strong> (CAC, na sigla em português) é tudo o que se gastou para conquistar clientes em um período, dividido pelos clientes novos.</p>
<div class="conta"><p>CAC = gastos com marketing e vendas ÷ clientes novos</p></div>
<p>Inclua salários e comissões, não só anúncios. E calcule por canal, porque a média esconde o canal ruim atrás do bom.</p>
<h3>O próximo cliente custa mais</h3>
<p>Os primeiros anúncios alcançam quem já estava quase comprando. Os seguintes precisam convencer quem não estava. Por isso, dobrar a verba raramente dobra os clientes. Antes de aumentar o gasto, pergunte quanto custou <strong>cada cliente a mais</strong>, e não a média.</p>
<h3>Quem trouxe este cliente?</h3>
<p>Dizer que um cliente "veio" de um anúncio é uma <strong>atribuição</strong>, não um fato. Talvez ele viesse de qualquer jeito.</p>
<p>O eBay testou isso em um estudo publicado em 2015. A empresa pagava para aparecer quando alguém buscava o próprio nome dela. Ao desligar esses anúncios em parte das buscas, quase nada mudou: as pessoas clicavam no resultado gratuito, logo abaixo. O relatório atribuía aos anúncios vendas que já iam acontecer.</p>
<p>A forma honesta de medir é a da unidade 5.1: desligar em um lugar, manter em outro parecido e comparar.</p>` },
{ id: 'retencao', t: 'O balde furado', h: `
<p>Pense no total de clientes como a água de um balde. A torneira são os novos. O furo é a <strong>taxa de cancelamento</strong>: a parte que vai embora a cada mês. O que fica é a <strong>retenção</strong>.</p>
<p>Com torneira e furo constantes, o nível para de subir em um ponto que dá para calcular:</p>
<div class="conta"><p>Clientes no equilíbrio = novos por mês ÷ taxa de cancelamento</p></div>
<p>No curso: 20 ÷ 0,20 = 100. É por isso que está parado. Não é falta de esforço. É aritmética.</p>
<h3>Reter costuma pesar mais</h3>
<p>Em um estudo de 2004, Sunil Gupta, Donald Lehmann e Jennifer Stuart calcularam o efeito de melhorar cada coisa em 1% no valor das empresas analisadas. Um custo de aquisição melhor rendia 0,1%. Uma margem melhor, 1%. Uma <strong>retenção</strong> melhor, cerca de 5%. Os números são daquelas empresas, mas a ordem é um bom alerta.</p>
<h3>Por que as pessoas saem</h3>
<p>Poucas saem de repente. Em geral, param de usar antes de cancelar. Acompanhe grupos que entraram juntos: dos alunos de março, quantos estavam em abril, maio e junho? Se a maioria sai no primeiro mês, o problema está na chegada. Se sai no sexto, talvez o conteúdo tenha acabado.</p>
<h3>Reter não é prender</h3>
<p>Esconder o botão de cancelar diminui o número e aumenta a raiva. Quem fica porque não consegue sair não é um cliente retido. É uma reclamação com data marcada.</p>
<p class="pense"><strong>Pense:</strong> qual foi o último serviço que você cancelou? Quanto tempo antes já tinha parado de usar?</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>Suponha que cada melhoria custe o mesmo e comece hoje, com 100 alunos. Os números foram criados para o exemplo.</p>
<table><thead><tr><th>Melhoria</th><th>Novos por mês</th><th>Cancelam</th><th>Depois de 1 mês</th><th>Depois de 12</th><th>Equilíbrio</th></tr></thead><tbody>
<tr><td>Nenhuma</td><td>20</td><td>20%</td><td>100</td><td>100</td><td>100</td></tr>
<tr><td>20% mais visitas</td><td>24</td><td>20%</td><td>104</td><td>119</td><td>120</td></tr>
<tr><td>Teste melhor: de 20% para 30%</td><td>30</td><td>20%</td><td>110</td><td>147</td><td>150</td></tr>
<tr><td>Cancelamento de 20% para 10%</td><td>20</td><td>10%</td><td>110</td><td>172</td><td><strong>200</strong></td></tr></tbody></table>
<figure><svg viewBox="0 0 520 220" class="graf" role="img" aria-label="Alunos ao longo de 12 meses, partindo de 100: com mais visitas, 119; com teste melhor, 147; com menos cancelamentos, 172 e ainda subindo.">
<path class="eixo" d="M50 10V180H436"/><path class="guia" d="M50 150H434"/><path class="l1" d="M50 150.0L82 144.0L114 139.2L146 135.4L178 132.3L210 129.8L242 127.9L274 126.3L306 125.0L338 124.0L370 123.2L402 122.6L434 122.1"/><path class="l1" d="M50 150.0L82 135.0L114 123.0L146 113.4L178 105.7L210 99.6L242 94.7L274 90.7L306 87.6L338 85.1L370 83.1L402 81.4L434 80.2"/><path class="l2" d="M50 150.0L82 135.0L114 121.5L146 109.3L178 98.4L210 88.6L242 79.7L274 71.7L306 64.6L338 58.1L370 52.3L402 47.1L434 42.4"/>
<text x="44" y="155" text-anchor="end">100</text><text class="t2" x="442" y="46">172</text><text class="t1" x="442" y="84">147</text><text class="t1" x="442" y="126">119</text>
<text class="t2" x="140" y="64" text-anchor="middle">Menos cancelamentos</text><text class="t1" x="330" y="106" text-anchor="middle">Teste melhor</text><text class="t1" x="330" y="142" text-anchor="middle">Mais visitas</text>
<text x="50" y="204" text-anchor="middle">0</text><text x="434" y="204" text-anchor="middle">12 meses</text></svg><figcaption>No começo, as linhas quase se confundem. Reter ganha com o tempo.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>Por que mais visitas rendem pouco?</strong> Trazem quatro alunos a mais por mês e deixam o furo do mesmo tamanho.</li>
<li><strong>Por que reter demora a aparecer?</strong> No primeiro mês, ficam dez alunos que sairiam. O efeito se acumula: em 12 meses, são 72 a mais.</li>
<li><strong>Qual é o risco da escolha?</strong> Ninguém sabe se dá para reduzir o cancelamento à metade. Já 20% mais visitas é só questão de pagar.</li>
<li><strong>Por onde começar?</strong> Pelos dez últimos que cancelaram. Se oito disserem "não tive tempo", mais aulas não ajudariam. Aulas menores, talvez.</li>
<li><strong>O que ainda é suposição?</strong> Que as melhorias custam o mesmo e que as taxas ficam constantes. Na vida real, os alunos novos cancelam mais do que os antigos.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>O caminho real não é uma linha reta.</strong> As pessoas voltam, somem e compram meses depois.</li>
<li><strong>Nem todo negócio tem recompra.</strong> Em uma funerária ou em um vestido de noiva, reter quer dizer ser recomendado.</li>
<li><strong>Medir pessoas exige cuidado.</strong> Peça só os dados necessários e diga para que servem, como na unidade 5.1.</li>
<li><strong>Uma etapa pode melhorar piorando a próxima.</strong> Olhe sempre até o fim do funil.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Comemorar visitas, curtidas e cadastros.</li>
<li>Usar o custo médio para decidir o próximo gasto.</li>
<li>Dar ao último anúncio clicado todo o crédito.</li>
<li>Tratar melhor quem chega do que quem já está.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: para que serve um funil? Por que o próximo cliente custa mais do que a média? O que define o tamanho de um negócio com assinaturas?</p>
<details><summary>Conferir</summary><ul>
<li>Para mostrar em que etapa as pessoas se perdem e onde vale agir.</li>
<li>Porque os primeiros gastos alcançam quem já estava mais perto de comprar.</li>
<li>A relação entre os novos clientes e a taxa de cancelamento.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Comunicação e propaganda (7.7):</strong> o mesmo resultado, com dois vazamentos opostos.</li>
<li><strong>Como uma compra acontece (5.2):</strong> o que se passa na cabeça da pessoa em cada etapa.</li>
<li><strong>Economia por cliente (7.4):</strong> quanto se pode pagar para trazer alguém.</li>
<li><strong>Gargalos (8.2):</strong> a mesma pergunta, dentro da operação.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>KOTLER, Philip; KELLER, Kevin Lane. <em>Administração de marketing</em>. 15. ed. São Paulo: Pearson, 2018. Trata do valor do cliente e da retenção.</li>
<li>ALBRECHT, Maria Gomez; GREEN, Mark; HOFFMAN, Linda. <em>Principles of Marketing</em>. Houston: OpenStax, 2023. A seção 16.3 trata de como medir o marketing na internet. Gratuito, em inglês.</li>
<li>BLAKE, Thomas; NOSKO, Chris; TADELIS, Steven. Consumer Heterogeneity and Paid Search Effectiveness. <em>Econometrica</em>, v. 83, n. 1, p. 155-174, 2015. É o estudo do eBay.</li>
<li>GUPTA, Sunil; LEHMANN, Donald R.; STUART, Jennifer Ames. Valuing Customers. <em>Journal of Marketing Research</em>, v. 41, n. 1, p. 7-18, 2004.</li></ul>` }
],
exercicios: [
{ id: '7.3-01', tipo: 'escolha', comp: 'analise', secao: 'funil',
  enunciado: 'Uma loja virtual tem 20 mil visitas por mês. 8% põem algo no carrinho, e só 10% destes terminam a compra. Há um ano, eram 8% e 35%. O diretor quer aumentar os anúncios. O que você sugeriria?',
  dica: 'Qual das duas taxas mudou em um ano?',
  ops: [
    { t: 'Aumentar os anúncios, pois 20 mil visitas são poucas.', d: 'Com o carrinho perdendo nove em cada dez, cada visita nova renderia quase nada.', c: 'A loja pagaria para mostrar o problema a mais gente.' },
    { t: 'Melhorar as fotos, para mais pessoas usarem o carrinho.', d: 'Os 8% continuam iguais aos de antes. Essa etapa não piorou.', c: 'Mais gente chegaria à etapa que está quebrada.' },
    { t: 'Aceitar, pois taxas de 10% são normais em lojas virtuais.', d: 'O que importa é que a taxa dela era 35%. Algo aconteceu.', c: 'A comparação com os outros esconderia uma queda dentro de casa.' },
    { t: 'Fazer uma compra na própria loja e ver o que mudou no fim.', forte: 1, d: 'O vazamento está entre o carrinho e o pagamento. Pode ser um frete surpresa, um campo novo ou um erro no cartão.', c: 'Se a taxa voltar a 35%, as vendas vão de 160 para 560 por mês sem um anúncio a mais.' }],
  comp_txt: 'As outras mexem no que não mudou ou aceitam o que piorou.',
  principio: 'Antes de abrir mais a torneira, veja onde o cano vaza.' },
{ id: '7.3-02', tipo: 'escolha', comp: 'analise', secao: 'aquisicao',
  enunciado: 'Um consultório gasta R$ 4 mil por mês em anúncios e recebe 40 pacientes novos. O relatório da agência diz: "custo por paciente: R$ 100". Na ficha de entrada, 28 dos 40 disseram ter vindo por indicação. O que isso muda?',
  dica: 'Quantos viriam mesmo sem o anúncio?',
  ops: [
    { t: 'Nada, pois todos chegaram depois dos anúncios.', d: 'Chegar depois não é chegar por causa. Os indicados provavelmente viriam de qualquer modo.', c: 'O consultório agradeceria à agência pelo trabalho dos próprios pacientes.' },
    { t: 'O custo pode ser de uns R$ 333 para os 12 que restam.', forte: 1, d: 'R$ 4.000 ÷ 12. Mesmo esse número é uma estimativa, pois as pessoas nem sempre lembram como chegaram.', c: 'Um bom teste é parar os anúncios por um mês, ou em uma região, e comparar. Enquanto isso, vale perguntar o que faz tanta gente indicar.' },
    { t: 'Os anúncios não funcionam e devem ser cancelados hoje.', d: '12 pacientes podem valer mais de R$ 333 cada. Falta essa conta.', c: 'O consultório poderia perder um canal caro, mas lucrativo.' },
    { t: 'A ficha está errada, pois a agência mede com precisão.', d: 'Ela mede cliques com precisão. A causa da consulta é outra coisa.', c: 'O dado mais próximo do paciente seria descartado.' }],
  comp_txt: 'O relatório divide o gasto por todos. A pergunta é quantos existem por causa dele.',
  principio: 'Custo por cliente só faz sentido com os clientes que o gasto trouxe de fato.' },
{ id: '7.3-03', tipo: 'calculo', comp: 'mercado', secao: 'funil', unidade_resp: 'clientes', rotulo: 'Sua resposta, em clientes por mês',
  gera() { const a = [10, 20, 30][sorteia(0, 2)]; return { v: sorteia(2, 10) * 1000, c: [5, 10, 20][sorteia(0, 2)], a, b: a + [5, 15][sorteia(0, 1)] }; },
  enunciado: v => `Um site recebe ${v.v.toLocaleString('pt-BR')} visitas por mês. ${v.c}% pedem um orçamento, e ${v.a}% dos orçamentos viram vendas. Com respostas mais rápidas, essa última taxa subiria para ${v.b}%. Quantos clientes a mais por mês?`,
  resposta: v => v.v * v.c * (v.b - v.a) / 10000, dica: 'Quantos orçamentos são pedidos? Quantos deles viram vendas, antes e depois?',
  erros: [[v => v.v * v.c * v.b / 10000, 'Esse é o total novo. A pergunta é sobre o acréscimo.'], [v => v.v * (v.b - v.a) / 100, 'Você aplicou a melhoria a todas as visitas. Ela só vale para quem pede orçamento.'], [v => v.v * v.c / 100, 'Esses são os orçamentos pedidos.'], [v => v.v * v.c * v.a / 10000, 'Esses são os clientes que já compram hoje.']],
  resolucao: v => { const o = v.v * v.c / 100; return `Orçamentos: ${o.toLocaleString('pt-BR')}. Antes: ${o * v.a / 100} vendas. Depois: ${o * v.b / 100}. Acréscimo: <strong>${o * (v.b - v.a) / 100}</strong>. As visitas são as mesmas. O que mudou foi o que acontece com quem já levantou a mão.`; },
  principio: 'Quem já pediu um orçamento é o cliente mais barato que você pode ganhar.' },
{ id: '7.3-04', tipo: 'escolha', comp: 'pessoas', secao: 'retencao',
  enunciado: 'Um aplicativo de exercícios perde 15% dos assinantes por mês. A equipe propõe quatro ações para o próximo mês. Qual delas melhora a retenção de verdade?',
  dica: 'Qual faz a pessoa querer ficar, e não apenas demorar a sair?',
  ops: [
    { t: 'Chamar no terceiro dia quem ainda não fez um treino.', forte: 1, d: 'Age no começo, quando o hábito ainda não se formou, e ajuda a pessoa a conseguir o que foi buscar.', c: 'Dá para testar: chamar metade, por sorteio, e comparar quantos continuam depois de dois meses.' },
    { t: 'Exigir uma ligação telefônica para concluir o cancelamento.', d: 'Atrasa a saída e transforma um desinteressado em um inimigo.', c: 'O número melhoraria neste mês, e as avaliações do aplicativo, não.' },
    { t: 'Dar 50% de desconto a todos os que clicarem em cancelar.', d: 'Segura alguns por um tempo e ensina os outros a clicar em cancelar.', c: 'Quem não usa continuaria sem usar, pagando a metade.' },
    { t: 'Lançar uma campanha para trazer 15% de assinantes novos.', d: 'Repõe a água sem mexer no furo. É aquisição, não retenção.', c: 'O total ficaria parado, e o gasto, permanente.' }],
  comp_txt: 'Uma dificulta sair, outra paga para ficar, outra repõe. A mais forte ajuda a pessoa a ter um motivo.',
  principio: 'A melhor forma de reter é a pessoa conseguir aquilo que veio buscar.' },
{ id: '7.3-05', tipo: 'escolha', comp: 'analise', secao: 'retencao',
  enunciado: 'Um clube de livros separou os assinantes pelo mês em que entraram. De todos os grupos, 40% saem no primeiro mês. Depois disso, só 3% por mês. A média geral é de 9% ao mês. Onde agir?',
  dica: 'Quem já passou do primeiro mês está infeliz?',
  ops: [
    { t: 'No conteúdo dos meses seguintes, para manter o interesse.', d: 'Quem chega lá quase não sai. Essa parte já funciona.', c: 'O clube melhoraria o que os satisfeitos já aprovam.' },
    { t: 'Em todos os meses por igual, pois a média de 9% é alta.', d: 'Ninguém sai a 9%. A média mistura dois comportamentos opostos.', c: 'O esforço se espalharia, e o primeiro mês continuaria igual.' },
    { t: 'Na aquisição, para compensar os 40% que vão embora.', d: 'Traria mais gente para passar pelo mesmo primeiro mês ruim.', c: 'O gasto cresceria junto com o número de decepcionados.' },
    { t: 'No primeiro mês e no que o anúncio leva a esperar dele.', forte: 1, d: 'Ali está quase toda a perda. Pode ser a primeira caixa, o prazo da entrega ou uma promessa que não se cumpre.', c: 'Dez conversas com quem saiu logo devem mostrar se o problema é o livro ou a expectativa.' }],
  comp_txt: 'A média de 9% não aponta para lugar nenhum. Os grupos apontam para o primeiro dia.',
  principio: 'Separe por tempo de casa. O momento da saída conta o motivo.' },
{ id: '7.3-06', tipo: 'ordem', comp: 'mercado', secao: 'funil',
  enunciado: 'As vendas de uma escola de música caíram. Coloque os passos da investigação na ordem mais sensata.',
  dica: 'Primeiro, localize. Depois, entenda. Só então mude algo.',
  itens: [['Contar quantas pessoas chegam a cada etapa.', 'Contato, visita, aula de teste, matrícula.'], ['Comparar cada taxa com a do ano passado.', 'Mostra qual etapa piorou, e não só qual é baixa.'], ['Observar a etapa que piorou e falar com quem desistiu nela.', 'O número diz onde. As pessoas dizem por quê.'], ['Mudar uma coisa nessa etapa, para parte dos interessados.', 'Se tudo mudar junto, ninguém saberá o que funcionou.'], ['Ver se as matrículas subiram, e não só aquela taxa.', 'Uma etapa pode melhorar mandando gente errada para a próxima.']],
  principio: 'Conte, compare, converse, mude uma coisa e olhe até o fim.' },
{ id: '7.3-07', tipo: 'calculo', comp: 'mercado', secao: 'retencao', unidade_resp: 'clientes', rotulo: 'Sua resposta, em número de clientes',
  gera() { return { c: [2, 4, 5, 8, 10, 20][sorteia(0, 5)], n: sorteia(2, 15) * 4 }; },
  enunciado: v => `Uma academia ganha ${v.n} alunos por mês e perde ${v.c}% dos que tem. Se nada mudar, com quantos alunos ela vai parar de crescer?`,
  resposta: v => v.n * 100 / v.c, dica: 'Ela para quando a quantidade que sai é igual à que entra.',
  erros: [[v => v.n * v.c / 100, 'Você multiplicou. Procure o total em que essa porcentagem dá o número de novos alunos.'], [v => v.n * 12, 'Isso soma um ano de entradas sem nenhuma saída.'], [v => v.n * (100 - v.c) / 100, 'Essa é a parte dos novos que fica depois de um mês.']],
  resolucao: v => { const t = v.n * 100 / v.c; return `Entram ${v.n}. Saem ${v.c}% de quantos? ${v.n} ÷ ${(v.c / 100).toLocaleString('pt-BR')} = <strong>${t.toLocaleString('pt-BR')}</strong>. Se o cancelamento caísse à metade, o limite dobraria, para ${(t * 2).toLocaleString('pt-BR')}, sem um aluno novo a mais por mês.`; },
  principio: 'Todo negócio com cancelamento tem um teto. Descubra o seu antes de bater nele.' },
{ id: '7.3-08', tipo: 'escolha', comp: 'analise', secao: 'funil',
  enunciado: 'Para ter mais cadastros, um banco digital tirou do formulário a pergunta sobre renda. Os cadastros subiram 60%. As contas abertas ficaram iguais, e a equipe de análise passou a recusar o dobro de pessoas. Como avaliar a mudança?',
  dica: 'Olhe para o fim do funil e para quem trabalha no meio dele.',
  ops: [
    { t: 'Foi um sucesso, pois 60% mais cadastros é muita coisa.', d: 'É muita coisa em uma etapa que, sozinha, não vale nada.', c: 'O banco comemoraria enquanto a fila de análise crescia.' },
    { t: 'Foi neutra, pois as contas abertas não mudaram.', d: 'O resultado final é igual, mas agora com mais trabalho e mais gente recusada.', c: 'O custo ficaria invisível para quem só olha as duas pontas.' },
    { t: 'Piorou: só passou adiante quem antes parava no começo.', forte: 1, d: 'A pergunta fazia uma triagem barata. Sem ela, a recusa acontece depois, mais cara e mais frustrante.', c: 'Vale recolocar a pergunta com uma explicação. E ver se o critério de renda faz sentido ou se afasta bons clientes.' },
    { t: 'Falta contratar analistas para aproveitar os cadastros.', d: 'Mais analistas recusariam mais rápido as mesmas pessoas.', c: 'O banco aumentaria o custo para confirmar um resultado já conhecido.' }],
  comp_txt: 'Uma etapa ficou mais fácil. O funil inteiro, não.',
  principio: 'Uma barreira no lugar certo poupa o tempo de todos.' },
{ id: '7.3-09', tipo: 'escolha', comp: 'mercado', secao: 'limites',
  enunciado: 'Um clube de cafés por assinatura oferece a clientes novos a caixa mensal por R$ 59. Quem é cliente há cinco anos paga R$ 119 pela mesma caixa e só descobre quando um vizinho conta. O diretor diz: "Quem não reclama está satisfeito". Qual é a melhor resposta?',
  dica: 'O que o cliente antigo aprende quando descobre?',
  ops: [
    { t: 'Concordar, pois o antigo já mostrou que aceita pagar.', d: 'Aceita enquanto não sabe. É uma margem apoiada na desinformação.', c: 'O lucro continuaria bom até o dia em que a notícia se espalhasse.' },
    { t: 'Que a lealdade está sendo punida, e o silêncio não é satisfação.', forte: 1, d: 'O cliente antigo não custou nada para trazer e paga o dobro. Quando descobre, sai com raiva e conta aos outros.', c: 'Oferecer ao antigo um preço justo antes que ele peça reduz a margem de hoje e o cancelamento de amanhã. A conta das duas coisas precisa ser feita junto.' },
    { t: 'Acabar com a promoção, para que todos paguem R$ 119.', d: 'Seria igual para todos, mas talvez ninguém novo entrasse.', c: 'O clube trocaria um problema de confiança por um de aquisição.' },
    { t: 'Ligar para os antigos e perguntar se estão satisfeitos.', d: 'Ouvir é bom, mas a empresa já sabe de algo que eles não sabem. A pergunta soaria falsa.', c: 'Muitos diriam que sim, e o diretor se sentiria confirmado.' }],
  comp_txt: 'O funil termina na venda. O negócio, não.',
  principio: 'Se o seu melhor preço é só para quem chega, você ensina as pessoas a ir embora.' },
{ id: '7.3-10', tipo: 'escrita', comp: 'analise', secao: 'funil',
  enunciado: 'Escolha um lugar ou serviço que você usa. Descreva o funil dele em três ou quatro etapas, com números estimados. Aponte onde você acha que mais gente se perde, por quê, e uma mudança para testar. Diga o que faria os clientes voltarem.',
  referencia: 'Exemplo: o estúdio de ioga perto de casa. Etapas: passam na frente, umas 2.000 pessoas por semana; entram para perguntar, talvez 10; fazem a aula de teste, 5; matriculam-se, 3. Quem entra quase sempre fica, então o vazamento está na calçada: de 2.000, só 10 entram. Penso que é porque o vidro é fosco e ninguém sabe o que há lá dentro. Mudança: deixar uma parte do vidro transparente e pôr uma placa com o horário da próxima aula para iniciantes. Teste: quatro semanas, contando quantos entram. Para voltarem: a professora poderia chamar pelo nome quem faltou duas vezes. Meus números são chutes. Eu começaria ficando uma hora na calçada, contando.',
  criterios: ['Descreveu etapas que podem ser contadas.', 'Estimou números e disse que são estimativas.', 'Localizou o vazamento antes de propor a solução.', 'Propôs uma mudança testável.', 'Pensou também em quem já é cliente.'],
  principio: 'Primeiro ache onde as pessoas somem. A ideia boa costuma estar ali.' },
{ id: '7.3-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'aquisicao', rotulo: 'Sua resposta, em reais por cliente',
  gera() { const n1 = sorteia(4, 10) * 10, a = sorteia(1, 4) * 5, c1 = sorteia(3, 8) * 10, k = c1 + sorteia(2, 10) * 20; return { n1, n2: n1 + a, s1: n1 * c1, s2: n1 * c1 + a * k }; },
  enunciado: v => `Com ${reais(v.s1)} de anúncios por mês, uma empresa ganhava ${v.n1} clientes. Aumentou a verba para ${reais(v.s2)} e passou a ganhar ${v.n2}. Se a diferença veio só da verba, quanto custou cada cliente a mais?`,
  resposta: v => (v.s2 - v.s1) / (v.n2 - v.n1), dica: 'Quanto se gastou a mais? Quantos clientes a mais isso trouxe?',
  erros: [[v => Math.round(v.s2 / v.n2 * 100) / 100, 'Essa é a média de todos os clientes. Ela mistura os baratos com os caros.'], [v => v.s1 / v.n1, 'Esse era o custo médio antes do aumento.'], [v => v.s2 - v.s1, 'Esse é o gasto a mais. Falta dividir pelos clientes a mais.'], [v => Math.round(v.s2 / (v.n2 - v.n1) * 100) / 100, 'Você dividiu a verba toda. Só o aumento trouxe esses clientes.']],
  resolucao: v => { const g = v.s2 - v.s1, n = v.n2 - v.n1; return `Gasto a mais: ${reais(g)}. Clientes a mais: ${n}. ${reais(g)} ÷ ${n} = <strong>${reais(g / n)}</strong>. A média foi de ${reais(v.s1 / v.n1)} para ${reais(Math.round(v.s2 / v.n2 * 100) / 100)}. Os últimos clientes custaram bem mais do que ela mostra. É esse número que diz se vale aumentar de novo.`; },
  principio: 'A média conta o passado. O custo do próximo cliente decide o próximo gasto.' },
{ id: '7.3-O2', oraculo: 1, liga: ['1.3', '7.3'], tipo: 'escolha', comp: 'analise', secao: 'aquisicao',
  enunciado: 'Uma loja mostra anúncios a quem já pôs um produto no carrinho e saiu. O relatório comemora: "Quem viu o anúncio comprou quatro vezes mais do que os outros visitantes". O que questionar?',
  dica: 'Quem viu o anúncio era igual a quem não viu, antes de ver?',
  ops: [
    { t: 'O tamanho da amostra, que pode ser pequeno demais.', d: 'Mesmo com um milhão de pessoas, a comparação seria entre grupos diferentes.', c: 'Mais dados dariam mais certeza à conclusão errada.' },
    { t: 'O anúncio, que poderia ser mais bonito e vender mais.', d: 'Talvez. Mas ainda não sabemos se este vende alguma coisa.', c: 'A loja melhoraria algo cujo efeito desconhece.' },
    { t: 'O custo do anúncio, que não aparece no relatório.', d: 'É preciso saber. Mas antes vem o benefício, que está mal medido.', c: 'A conta usaria um custo certo e um ganho imaginário.' },
    { t: 'A comparação: quem encheu o carrinho já queria comprar.', forte: 1, d: 'O interesse explica as duas coisas: ver o anúncio e comprar. O grupo de comparação deveria ser de pessoas que também encheram o carrinho.', c: 'Sortear metade delas para não ver o anúncio responderia em duas semanas.' }],
  comp_txt: 'É a terceira variável, da 1.3: o interesse estava lá antes do anúncio.',
  principio: 'Anunciar para quem já ia comprar deixa qualquer anúncio com cara de gênio.' },
{ id: '7.3-O3', oraculo: 1, liga: ['4.1', '7.3'], tipo: 'escolha', comp: 'financeiro', secao: 'aquisicao',
  enunciado: 'Uma empresa de assinaturas gasta R$ 240 para trazer cada cliente, que deixa R$ 30 de margem por mês e fica, em média, 20 meses. O caixa é pequeno. O diretor quer triplicar os anúncios: "Cada cliente dá R$ 360 de lucro". Qual é o alerta mais importante?',
  dica: 'Quando os R$ 240 voltam? E de onde sairá o dinheiro até lá?',
  ops: [
    { t: 'Cada cliente leva 8 meses para se pagar, e o caixa pode acabar.', forte: 1, d: '240 ÷ 30 = 8. Triplicar as entradas triplica o dinheiro adiantado antes que ele volte.', c: 'Um plano anual pago à vista, com desconto, encurtaria a espera. Ou crescer no ritmo que o caixa aguenta. E o custo por cliente deve subir com mais anúncios.' },
    { t: 'Nenhum: com R$ 360 de lucro, quanto mais clientes, melhor.', d: 'É verdade no fim dos 20 meses. A empresa precisa chegar até lá.', c: 'O crescimento mais rápido da história poderia ser também o último.' },
    { t: 'Os 20 meses podem mudar, e a conta deve usar uma faixa.', d: 'É um bom cuidado. Mas, mesmo que os 20 meses sejam exatos, falta dinheiro no caminho.', c: 'A previsão ficaria mais honesta, e o caixa, igualmente vazio.' },
    { t: 'R$ 240 é caro, e o ideal seria baixar para R$ 100.', d: 'Seria ótimo, mas o valor já compensa. O problema é o tempo.', c: 'A empresa adiaria o crescimento atrás de um custo que talvez não exista.' }],
  comp_txt: 'A 4.1 mostra que crescer prende dinheiro. Aqui, ele fica preso em clientes, e não em estoque.',
  principio: 'Um cliente lucrativo também pode quebrar você, se demorar demais a se pagar.' },
{ id: '7.3-O4', oraculo: 1, liga: ['6.4', '7.3'], tipo: 'escolha', comp: 'estrategia', secao: 'retencao',
  enunciado: 'A equipe de vendas de um software ganha comissão por contrato assinado. O número de contratos subiu 40%. Em seis meses, os cancelamentos dobraram. Clientes dizem: "prometeram coisas que o sistema não faz". O que mudar primeiro?',
  dica: 'Em que momento a comissão considera que o trabalho terminou?',
  ops: [
    { t: 'O sistema, para que passe a fazer tudo o que se promete.', d: 'Alguns pedidos podem ser bons. Mas a próxima promessa já seria outra.', c: 'A equipe técnica correria atrás da imaginação dos vendedores.' },
    { t: 'O atendimento, para acalmar quem se sentir enganado.', d: 'Alivia uma parte, depois do estrago. A causa continua assinando contratos.', c: 'Haveria uma equipe para vender a ilusão e outra para desfazê-la.' },
    { t: 'A comissão, para pagar uma parte só se o cliente ficar.', forte: 1, d: 'Hoje, a venda ruim paga igual à boa. Ligar uma parte à permanência faz o vendedor escolher melhor o que promete e a quem.', c: 'Os contratos podem diminuir, e está tudo bem. É preciso acompanhar também as vendas perdidas por excesso de cautela.' },
    { t: 'O contrato, com uma multa maior para quem cancelar cedo.', d: 'Prende quem foi enganado e registra a insatisfação por escrito.', c: 'Os cancelamentos cairiam no relatório e subiriam nas reclamações.' }],
  comp_txt: 'A 6.4 ensina a perguntar como bater a meta do jeito errado. Aqui, alguém já respondeu.',
  principio: 'Pague pela venda que fica, não pela que assina.' }
]});
