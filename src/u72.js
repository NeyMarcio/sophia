CONTEUDO.unidades.push({
id: '7.2', titulo: 'Mix e canais', modulo: 7, revisado: '24/12/2026',
objetivos: ['Usar os quatro elementos do mix como um conjunto, e não como uma lista.', 'Calcular o que sobra em cada canal de venda.', 'Pesar alcance, margem, controle e dependência ao escolher por onde vender.'],
abertura: {
  enunciado: 'Uma dupla faz geleias artesanais: 600 potes por mês, a R$ 30 cada. Vende em uma feira e em alguns empórios. Uma rede de supermercados quer 1.500 potes por mês, mas pagará menos e venderá a R$ 26. O que você faria?',
  ops: [
    { t: 'Aceitaria: 1.500 potes é mais que o dobro de hoje.', r: 'O volume é enorme. Na demonstração, cada pote deixa R$ 2,30, e a dupla precisaria produzir duas vezes e meia o que produz hoje para ganhar menos do que ganha na feira.' },
    { t: 'Recusaria: o supermercado tira o charme do produto.', r: 'O charme conta, e muito. Mas dito assim é só um sentimento. A conta dos canais transforma o desconforto em um motivo que dá para discutir.' },
    { t: 'Calcularia quanto sobra por pote e por mês em cada canal.', r: 'É o começo certo. Depois da conta, falta o que ela não mostra: o que os empórios farão ao ver o pote a R$ 26 na esquina.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Mais lugares vendendo o seu produto. Isso é sempre bom?</p><!--ABERTURA-->` },
{ id: 'mix', t: 'Quatro decisões, uma mensagem', h: `
<p>O <strong>mix de marketing</strong> reúne as decisões que fazem uma oferta chegar a alguém. A versão mais conhecida tem quatro partes, os "4 Ps", do inglês:</p>
<table><thead><tr><th>Decisão</th><th>Pergunta</th><th>Na geleia</th></tr></thead><tbody>
<tr><td>Produto</td><td>O que exatamente a pessoa leva?</td><td>Pote pequeno, fruta da estação, sem conservante</td></tr>
<tr><td>Preço</td><td>Quanto paga, quando e como?</td><td>R$ 30, com desconto para três</td></tr>
<tr><td>Praça (canal)</td><td>Onde encontra?</td><td>Feira e empórios</td></tr>
<tr><td>Promoção (comunicação)</td><td>Como fica sabendo?</td><td>Prova na feira, etiqueta com a história</td></tr></tbody></table>
<h3>As partes se puxam</h3>
<p>O valor da lista está nas ligações. "Sem conservante" encurta a validade. A validade curta exige canais em que o produto não fique parado. Um canal assim costuma ser menor e pede um preço maior. O preço maior precisa de alguém que explique o produto. E pronto: uma decisão sobre a receita definiu onde vender.</p>
<p>Quando for mudar um elemento, percorra os outros três e pergunte: <strong>isso ainda combina?</strong></p>
<h3>Serviços têm mais um detalhe</h3>
<p>Em um corte de cabelo ou uma aula, o produto é feito na frente do cliente. Quem atende, como atende e o ambiente fazem parte do que se vende. Por isso, algumas listas acrescentam pessoas, processos e ambiente.</p>
<h3>O mix muda com a idade do produto</h3>
<table><thead><tr><th>Fase</th><th>Vendas</th><th>O que costuma pesar</th></tr></thead><tbody>
<tr><td>Introdução</td><td>Poucas</td><td>Explicar o que é e fazer provar</td></tr>
<tr><td>Crescimento</td><td>Sobem rápido</td><td>Chegar a mais lugares, antes dos imitadores</td></tr>
<tr><td>Maturidade</td><td>Estáveis</td><td>Diferenciar-se e cuidar do custo</td></tr>
<tr><td>Declínio</td><td>Caem</td><td>Simplificar, renovar ou encerrar</td></tr></tbody></table>
<p>É o <strong>ciclo de vida do produto</strong>. Use-o como pergunta, e não como destino. Na hora, é difícil saber em que fase se está. E uma empresa que corta a propaganda porque o produto "está em declínio" pode causar a queda que previu.</p>
<p class="pense"><strong>Pense:</strong> escolha um produto na sua cozinha. Se ele custasse o dobro, o que mais teria de mudar para fazer sentido?</p>` },
{ id: 'canais', t: 'O que um canal faz por você', h: `
<p><strong>Canal de distribuição</strong> é o caminho entre quem faz e quem usa. Pode ser <strong>direto</strong> (a sua loja, a sua feira, o seu site) ou passar por outros (lojas, distribuidores, plataformas).</p>
<p>É comum chamar o intermediário de alguém que "fica com uma parte sem fazer nada". Quase sempre ele faz muito:</p>
<ul>
<li><strong>Alcança</strong> gente que você não alcançaria.</li>
<li><strong>Guarda</strong> estoque e corre o risco de encalhar.</li>
<li><strong>Junta</strong> produtos: ninguém vai a uma loja só por uma geleia.</li>
<li><strong>Empresta</strong> a confiança que o cliente já tem nele.</li></ul>
<p>Você pode eliminar o intermediário, mas não o trabalho. Quem vende pelo próprio site passa a cuidar de entrega, troca e propaganda.</p>
<h3>A conta do canal</h3>
<p>Lojistas costumam calcular a parte deles <strong>sobre o preço final</strong>. Se o empório fica com 40% de R$ 30, são R$ 12, e você recebe R$ 18.</p>
<div class="conta"><p>Você recebe = preço final × (1 − parte do canal)</p></div>
<p>Para fazer o caminho contrário, divida. Se você precisa receber R$ 18 e a loja fica com 40%, o preço final é 18 ÷ 0,60 = R$ 30. Somar 40% a 18 daria R$ 25,20, e a loja não aceitaria.</p>` },
{ id: 'escolher', t: 'Escolher e conviver', h: `
<p>Compare os canais por cinco perguntas:</p>
<table><thead><tr><th>Pergunta</th><th>O que olhar</th></tr></thead><tbody>
<tr><td>Quem ele alcança?</td><td>É o seu público ou só muita gente?</td></tr>
<tr><td>Quanto sobra?</td><td>Por unidade e por mês, depois de todos os custos do canal</td></tr>
<tr><td>Quando paga?</td><td>Vender em 60 dias prende dinheiro, como na unidade 4.1</td></tr>
<tr><td>Quanto controle resta?</td><td>Preço, apresentação e contato com o cliente</td></tr>
<tr><td>Quanto você dependerá dele?</td><td>Se ele sair amanhã, você continua?</td></tr></tbody></table>
<h3>Quantos pontos de venda?</h3>
<p>A abertura desta unidade perguntava se mais lugares é sempre bom. Depende de como a pessoa compra:</p>
<table><thead><tr><th>Cobertura</th><th>Quando combina</th><th>Exemplo</th></tr></thead><tbody>
<tr><td><strong>Intensiva</strong></td><td>Compra-se sem pensar, onde estiver</td><td>Água, chiclete</td></tr>
<tr><td><strong>Seletiva</strong></td><td>Compara-se antes de comprar</td><td>Tênis, móveis</td></tr>
<tr><td><strong>Exclusiva</strong></td><td>Procura-se aquela marca, e o atendimento conta</td><td>Instrumento feito à mão</td></tr></tbody></table>
<p>Aumentar a cobertura vende mais no começo. Se as lojas passarem a disputar por preço, as que orientavam o cliente desistem de fazer isso.</p>
<h3>Quando os canais brigam</h3>
<p>Se o supermercado vende a R$ 26 o pote que o empório vende a R$ 30, o empório parece caro e pode desistir de você. É o <strong>conflito de canais</strong>. Algumas saídas: produtos ou tamanhos diferentes para cada um, regiões separadas ou simplesmente escolher.</p>
<h3>Quem conhece o cliente?</h3>
<p>Na feira, você sabe quem compra, o que diz e por que volta. No supermercado, sabe quantos potes saíram. Um canal que vende bem e não conta nada pode deixar você sem saber para quem trabalha. Muitas empresas mantêm um canal próprio pequeno só para continuar ouvindo.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>Cada pote custa R$ 12 para fazer. Os números são mensais e foram criados para o exemplo.</p>
<table><thead><tr><th></th><th>Feira</th><th>Site próprio</th><th>Empórios</th><th>Supermercado</th></tr></thead><tbody>
<tr><td>Preço ao cliente</td><td>30,00</td><td>30,00</td><td>30,00</td><td>26,00</td></tr>
<tr><td>Fica com o canal</td><td>0</td><td>2,00</td><td>12,00</td><td>11,70</td></tr>
<tr><td>Frete por sua conta</td><td>0</td><td>8,00</td><td>0</td><td>0</td></tr>
<tr><td>Custo do pote</td><td>12,00</td><td>12,00</td><td>12,00</td><td>12,00</td></tr>
<tr><td><strong>Sobra por pote</strong></td><td><strong>18,00</strong></td><td><strong>8,00</strong></td><td><strong>6,00</strong></td><td><strong>2,30</strong></td></tr>
<tr><td>Potes</td><td>200</td><td>150</td><td>400</td><td>1.500</td></tr>
<tr><td>Gasto fixo do canal</td><td>1.200</td><td>300</td><td>200</td><td>2.500</td></tr>
<tr><td><strong>Resultado</strong></td><td><strong>R$ 2.400</strong></td><td><strong>R$ 900</strong></td><td><strong>R$ 2.200</strong></td><td><strong>R$ 950</strong></td></tr></tbody></table>
<figure><svg viewBox="0 0 520 290" class="graf" role="img" aria-label="Potes e resultado por canal: feira, 200 potes e 2.400 reais; site, 150 e 900; empórios, 400 e 2.200; supermercado, 1.500 potes e 950 reais.">
<path class="eixo" d="M130 10V250"/><path class="l1" style="stroke-width:18" d="M130 28H170M130 88H160M130 148H210M130 208H430"/><path class="l2" style="stroke-width:18" d="M130 50H430M130 110H243M130 170H405M130 230H249"/>
<text x="122" y="45" text-anchor="end">Feira</text><text x="122" y="105" text-anchor="end">Site</text><text x="122" y="165" text-anchor="end">Empórios</text><text x="122" y="225" text-anchor="end">Supermercado</text>
<text x="178" y="33">200</text><text x="438" y="56">R$ 2.400</text><text x="168" y="93">150</text><text x="251" y="116">R$ 900</text><text x="218" y="153">400</text><text x="413" y="176">R$ 2.200</text><text x="438" y="213">1.500</text><text x="257" y="236">R$ 950</text>
<text class="t1" x="130" y="278">Potes</text><text class="t2" x="190" y="278">Resultado por mês</text></svg><figcaption>O canal que mais vende é um dos que menos deixam.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>Quanto a dupla consegue produzir?</strong> 600 potes. Feira e empórios já ocupam todos: 200 + 400. O resultado é de R$ 4.600.</li>
<li><strong>E se trocassem tudo pelo supermercado?</strong> Ele quer 1.500. Além de não caber, renderia R$ 950.</li>
<li><strong>E se ampliassem a cozinha para atender todos?</strong> Mais R$ 950 por mês, antes de pagar a ampliação, com recebimento em 60 dias e o pote a R$ 26 na esquina dos empórios.</li>
<li><strong>Então o supermercado é ruim?</strong> Não para todos. Para quem tem fábrica com capacidade sobrando e custo de R$ 7, ele pode ser o melhor canal.</li>
<li><strong>O que fazer com o interesse da rede?</strong> Oferecer outra coisa: um pote menor, com outro rótulo, se o custo permitir. Ou agradecer.</li>
<li><strong>O que ainda é suposição?</strong> O tempo da dupla na feira não está na conta. Se somar 30 horas por mês, vale refazê-la.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Plataformas mudam as regras.</strong> A comissão de hoje pode não ser a de amanhã.</li>
<li><strong>O canal também muda o cliente.</strong> Quem conheceu você em uma promoção espera a próxima.</li>
<li><strong>Os 4 Ps olham pela janela da empresa.</strong> Comece pelo cliente e use a lista para não esquecer nada.</li>
<li><strong>Mais canais dão mais trabalho.</strong> Cada um pede estoque, conversa e conferência.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Escolher o canal pelo volume, sem olhar a sobra.</li>
<li>Somar a porcentagem do lojista sobre o seu preço, em vez de dividir.</li>
<li>Esquecer o frete, as devoluções e o próprio tempo.</li>
<li>Entregar todo o contato com o cliente a um intermediário.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: por que o mix é um conjunto? O que faz um intermediário? Como saber se um canal vale a pena?</p>
<details><summary>Conferir</summary><ul>
<li>Porque mudar uma decisão costuma obrigar a rever as outras.</li>
<li>Alcança pessoas, guarda estoque, junta produtos e empresta confiança.</li>
<li>Vendo quanto sobra por mês depois de todos os custos, quando paga, quanto controle resta e quanta dependência cria.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Margem de contribuição (3.3):</strong> a conta por trás de cada canal.</li>
<li><strong>Comunicação (7.7) e equipe de vendas (7.8):</strong> empurrar ou puxar, e com quem.</li>
<li><strong>Cinco forças (6.1):</strong> o poder de um canal que concentra os clientes.</li>
<li><strong>Estoques e logística (8.3):</strong> como o produto chega de verdade.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>KOTLER, Philip; KELLER, Kevin Lane. <em>Administração de marketing</em>. 15. ed. São Paulo: Pearson, 2018. Trata do mix, do ciclo de vida e dos canais.</li>
<li>ALBRECHT, Maria Gomez; GREEN, Mark; HOFFMAN, Linda. <em>Principles of Marketing</em>. Houston: OpenStax, 2023. A seção 1.2 apresenta os 4 Ps, e o capítulo 17, a distribuição. Gratuito, em inglês.</li></ul>` }
],
exercicios: [
{ id: '7.2-01', tipo: 'escolha', comp: 'mercado', secao: 'mix',
  enunciado: 'Uma marca de cosméticos naturais, cara e pouco conhecida, exige que a cliente entenda como usar cada produto. Ela só é vendida em farmácias de autosserviço, sem ninguém para explicar. As vendas são baixas. Qual ligação do mix está quebrada?',
  dica: 'O que o produto pede que o canal não oferece?',
  ops: [
    { t: 'Entre produto e preço: algo natural deveria custar menos.', d: 'O preço alto pode se justificar, desde que alguém entenda o motivo.', c: 'Mais barato, o produto continuaria parado e incompreendido.' },
    { t: 'Entre preço e promoção: falta um desconto de lançamento.', d: 'O desconto atrai um olhar. Não ensina a usar.', c: 'Algumas levariam, usariam errado e não voltariam.' },
    { t: 'Entre produto e canal: ele precisa de explicação, e ali não há.', forte: 1, d: 'O produto depende de uma conversa. O canal foi feito para quem já sabe o que quer.', c: 'Salões, lojas com consultoras ou um bom material no próprio ponto podem resolver. A escolha muda o preço e a margem, e será preciso refazer as contas.' },
    { t: 'Entre promoção e canal: a marca deveria anunciar na TV.', d: 'Mais gente chegaria à prateleira com a mesma dúvida.', c: 'A marca pagaria caro para levar pessoas até o mesmo problema.' }],
  comp_txt: 'Nenhuma decisão está errada sozinha. Duas delas não conversam.',
  principio: 'Quando algo não vende, procure a ligação quebrada, não só a peça ruim.' },
{ id: '7.2-02', tipo: 'escolha', comp: 'estrategia', secao: 'canais',
  enunciado: 'Uma pequena fábrica de brinquedos de madeira vende por lojas que ficam com 45% do preço. O dono quer "cortar o intermediário" e vender só pelo próprio site, para ficar com tudo. O que ele precisa considerar?',
  dica: 'O que as lojas fazem hoje que passará a ser trabalho dele?',
  ops: [
    { t: 'Que o trabalho das lojas não some: passa a ser dele.', forte: 1, d: 'Atrair visitantes, embalar, enviar, trocar, responder. Parte dos 45% vai virar custo com outro nome.', c: 'Vale calcular quanto. O site pode ser ótimo como segundo canal, até mostrar que se sustenta sozinho.' },
    { t: 'Que deve fazer isso logo, pois 45% é um abuso das lojas.', d: 'Pode ser muito ou pouco, conforme o que elas entregam. A indignação não faz a conta.', c: 'Ele descobriria o preço do frete depois de perder as lojas.' },
    { t: 'Que ninguém compra brinquedos de madeira pela internet.', d: 'É um palpite, e fácil de testar.', c: 'Uma boa possibilidade seria descartada sem uma única venda de teste.' },
    { t: 'Que deve subir o preço no site para cobrir todo o frete.', d: 'Pode ser necessário, mas antes é preciso ter quem visite o site.', c: 'O preço estaria certo em uma loja vazia.' }],
  comp_txt: 'Cortar o intermediário é uma decisão sobre quem faz o trabalho, não sobre se ele existe.',
  principio: 'Dá para eliminar o intermediário. Não dá para eliminar o que ele faz.' },
{ id: '7.2-03', tipo: 'calculo', comp: 'financeiro', secao: 'canais',
  gera() { const k = [20, 25, 30, 40][sorteia(0, 3)], p = sorteia(3, 12) * 20; return { k, r: p * (100 - k) / 100 }; },
  enunciado: v => `Você precisa receber ${reais(v.r)} por unidade. A loja fica com ${v.k}% do preço pago pelo cliente. Qual deve ser o preço final?`,
  resposta: v => v.r * 100 / (100 - v.k), dica: 'O que você recebe é que parte do preço final?',
  erros: [[v => v.r * (100 + v.k) / 100, 'Você somou a porcentagem ao que recebe. A loja calcula sobre o preço final.'], [v => v.r, 'Esse é o valor que você recebe. Falta a parte da loja.'], [v => v.r * v.k / 100, 'Essa conta aplica a parte da loja ao seu valor, e não ao preço final.'], [v => Math.round(v.r * 10000 / v.k) / 100, 'Você dividiu pela parte da loja. Divida pela sua.']],
  resolucao: v => { const p = v.r * 100 / (100 - v.k); return `Você fica com ${100 - v.k}% do preço. ${reais(v.r)} ÷ ${((100 - v.k) / 100).toLocaleString('pt-BR')} = <strong>${reais(p)}</strong>. Conferindo: a loja fica com ${v.k}% de ${reais(p)} = ${reais(p * v.k / 100)}, e sobram ${reais(v.r)}. Agora pergunte se o cliente pagaria isso.`; },
  principio: 'Porcentagem sobre o preço final se desfaz dividindo, não somando.' },
{ id: '7.2-04', tipo: 'escolha', comp: 'estrategia', secao: 'escolher',
  enunciado: 'Uma marca de tênis vende por 60 lojas especializadas, que orientam cada corredor. A marca abriu um site com preços 20% menores. Os clientes experimentam na loja, recebem a orientação e compram no site. O que tende a acontecer?',
  dica: 'Quem paga pela orientação? Quem recebe pela venda?',
  ops: [
    { t: 'A marca ganha mais, pois não divide a margem do site.', d: 'Ganha enquanto houver lojas para fazer o trabalho de graça.', c: 'O resultado subiria por alguns meses, até as lojas perceberem.' },
    { t: 'Nada muda, pois as lojas e o site têm públicos diferentes.', d: 'O enunciado mostra o contrário: é a mesma pessoa, em dois lugares.', c: 'A marca só descobriria o conflito quando uma loja devolvesse o estoque.' },
    { t: 'As lojas vão baixar os preços até igualar os do site.', d: 'Algumas podem tentar, mas elas pagam aluguel e vendedores que o site não paga.', c: 'As que tentassem ficariam sem margem e sem motivo para vender a marca.' },
    { t: 'As lojas deixam de orientar ou de vender, e o site perde força.', forte: 1, d: 'O site se apoia em um serviço que as lojas pagam. Se elas saírem, some o que fazia a pessoa querer aquele tênis.', c: 'Preços iguais, uma comissão à loja da região ou modelos só do site são formas de não punir quem trabalha pela marca.' }],
  comp_txt: 'Os 20% a menos do site não são eficiência. São o custo da orientação, pago por outro.',
  principio: 'Se um canal vive do esforço do outro, os dois acabam perdendo.' },
{ id: '7.2-05', tipo: 'escolha', comp: 'operacoes', secao: 'mix',
  enunciado: 'Uma confeitaria famosa por doces frescos, feitos no dia, recebe a sugestão de criar uma linha com validade de seis meses, para vender em aeroportos. Qual é a melhor sequência de perguntas?',
  dica: 'Percorra os outros elementos do mix antes de olhar para a venda.',
  ops: [
    { t: 'Quantos passageiros há por dia, e quanto cada um costuma gastar?', d: 'Mede a oportunidade. Não diz se um doce de seis meses ainda é o doce dela.', c: 'A conta ficaria linda para um produto que ninguém provou.' },
    { t: 'A receita aguenta? Que preço? O que isso diz da promessa de fresco?', forte: 1, d: 'Segue as ligações: a validade muda o produto, o produto muda o preço, e tudo mexe com a promessa.', c: 'Talvez a resposta seja outra marca, ou um biscoito que já nasça durável, em vez de um doce fresco que dura demais.' },
    { t: 'Qual seria a melhor embalagem para uma loja de aeroporto?', d: 'É uma boa pergunta depois de decidir se o produto deve existir.', c: 'A embalagem ficaria pronta para algo ainda indefinido.' },
    { t: 'Os concorrentes já vendem em aeroportos? Quanto eles cobram?', d: 'Ajuda, mas nada garante que o caso deles seja o dela.', c: 'Ela copiaria um preço sem saber o que está vendendo.' }],
  comp_txt: 'O canal parecia só um novo endereço. Ele pede outro produto.',
  principio: 'Todo canal novo faz um pedido ao produto. Escute-o antes de aceitar.' },
{ id: '7.2-06', tipo: 'ordem', comp: 'mercado', secao: 'escolher',
  enunciado: 'Uma marca de sabonetes artesanais quer entrar em um novo canal. Coloque os passos na ordem mais sensata.',
  dica: 'Primeiro, quem se quer alcançar. O contrato grande fica para o fim.',
  itens: [['Definir que público quer alcançar e onde ele compra.', 'O canal existe para chegar a alguém.'], ['Listar canais possíveis e o que cada um faz e cobra.', 'Comissão, prazo, frete, devoluções e exclusividade.'], ['Calcular quanto sobra em cada um, por unidade e por mês.', 'Com todos os custos do canal, inclusive o seu tempo.'], ['Verificar se combina com os canais e a promessa atuais.', 'Um preço muito diferente pode afastar quem já vende para você.'], ['Testar em poucas lojas antes de assinar algo maior.', 'O teste mostra vendas, devoluções e atrasos que a planilha não previu.']],
  principio: 'Público, opções, contas, coerência e teste.' },
{ id: '7.2-07', tipo: 'calculo', comp: 'financeiro', secao: 'escolher', unidade_resp: 'unidades', rotulo: 'Sua resposta, em unidades por mês',
  gera() { const b = sorteia(4, 9), d = sorteia(3, 8); return { b, a: b + d, q: sorteia(4, 20) * 25, d }; },
  enunciado: v => `Vendendo por lojas, sobram ${reais(v.b)} por unidade, sem gasto fixo. Com uma barraca própria, sobrariam ${reais(v.a)} por unidade, mas ela custa ${reais(v.q * v.d)} por mês. A quantidade vendida seria a mesma nos dois casos. A partir de quantas unidades por mês os dois canais rendem igual?`,
  resposta: v => v.q, dica: 'Quanto a barraca ganha a mais em cada unidade? Quantas unidades pagam o gasto fixo?',
  erros: [[v => Math.round(v.q * v.d / v.a * 100) / 100, 'Isso só cobre o gasto da barraca. Falta compensar o que as lojas já renderiam.'], [v => Math.round(v.q * v.d / v.b * 100) / 100, 'Você dividiu pela sobra das lojas. Use a diferença entre os dois canais.'], [v => Math.round(v.q * v.d / (v.a + v.b) * 100) / 100, 'Os canais são alternativos. Suas sobras não se somam.'], [v => v.q * v.d, 'Esse é o gasto fixo, em reais.']],
  resolucao: v => `A barraca rende ${reais(v.a)} − ${reais(v.b)} = ${reais(v.d)} a mais por unidade. ${reais(v.q * v.d)} ÷ ${reais(v.d)} = <strong>${v.q}</strong>. Conferindo: ${v.q} × ${reais(v.b)} = ${reais(v.q * v.b)} nas lojas, e ${v.q} × ${reais(v.a)} − ${reais(v.q * v.d)} = ${reais(v.q * v.b)} na barraca. Abaixo disso, as lojas são melhores. Na prática, a quantidade também mudaria de um canal para o outro.`,
  principio: 'O canal próprio só compensa acima de um certo volume. Descubra qual.' },
{ id: '7.2-08', tipo: 'escolha', comp: 'estrategia', secao: 'escolher',
  enunciado: 'Uma marca de ração faz 85% das vendas por uma única plataforma na internet. A plataforma traz muitos clientes e subiu a comissão de 12% para 18%. A dona calcula que ainda sobra lucro. O que mais deveria preocupá-la?',
  dica: 'O que ela faria se a comissão fosse a 25% no ano que vem?',
  ops: [
    { t: 'O aumento de 6 pontos, que ela deveria contestar já.', d: 'Pode tentar, mas com 85% das vendas ali, o que ela diria se ouvissem um não?', c: 'A conversa mostraria a fraqueza dela, sem mudar a comissão.' },
    { t: 'Depender de quem muda as regras e conhece os clientes dela.', forte: 1, d: 'O lucro de hoje existe porque a plataforma permite. Sem contato com quem compra, ela não tem para onde ir.', c: 'O melhor momento para criar outros canais é agora, enquanto ainda há lucro: um cadastro no pacote, lojas de bairro, entrega recorrente própria.' },
    { t: 'A qualidade das fotos, que ajudam a vender na plataforma.', d: 'Ajudariam a vender mais no mesmo lugar, e a depender mais dele.', c: 'As vendas subiriam junto com o risco.' },
    { t: 'O lucro, que diminuiu, e o preço, que deveria subir 6 pontos.', d: 'Repassar pode ser preciso. Mas trata o sintoma de cada aumento, um por um.', c: 'Na próxima mudança, ela subiria o preço de novo, até não poder mais.' }],
  comp_txt: 'A conta deste mês fecha. A pergunta é quem decide a conta do próximo.',
  principio: 'Um canal que traz quase tudo também pode levar quase tudo.' },
{ id: '7.2-09', tipo: 'escolha', comp: 'analise', secao: 'demonstracao',
  enunciado: 'Uma editora compara dois canais. Na livraria, sobram R$ 9 por livro. No evento, R$ 20. A diretora quer levar toda a equipe a eventos: "Rendem mais que o dobro". Em cada evento, vendem-se 60 livros, e a viagem de duas pessoas custa R$ 1.500. O que ela não viu?',
  dica: 'Quanto sobra do evento depois da viagem?',
  ops: [
    { t: 'Que os livros vendidos em eventos podem ser devolvidos.', d: 'É possível, mas a conta já não fecha mesmo sem devoluções.', c: 'Ela criaria uma política de trocas para um canal com prejuízo.' },
    { t: 'Que deveria vender mais títulos diferentes em cada evento.', d: 'Pode melhorar as vendas. Antes, é preciso ver de quanto seria a melhora necessária.', c: 'A equipe levaria mais caixas para o mesmo resultado.' },
    { t: 'Que a livraria dá mais prestígio aos autores da editora.', d: 'Talvez, mas a decisão está sendo tomada por dinheiro, e é aí que está o erro.', c: 'O argumento seria vencido por uma conta errada.' },
    { t: 'Que 60 × 20 dá R$ 1.200, menos do que a viagem custa.', forte: 1, d: 'A sobra por unidade é maior, mas não paga o gasto fixo do canal. Cada evento perde R$ 300.', c: 'O evento pode valer por outros motivos, como conhecer leitores. Nesse caso, é um investimento e deve ser tratado assim. Para empatar, seriam 75 livros.' }],
  comp_txt: 'A sobra por unidade é só o começo da conta do canal.',
  principio: 'Compare canais pelo que sobra no fim do mês, não em cada venda.' },
{ id: '7.2-10', tipo: 'escrita', comp: 'mercado', secao: 'mix',
  enunciado: 'Escolha um produto que você conhece e descreva os quatro elementos do mix dele. Mostre uma ligação entre dois deles. Depois, proponha um novo canal e diga o que teria de mudar nos outros elementos para dar certo.',
  referencia: 'Exemplo: a marmita que compro no trabalho. Produto: comida caseira, um prato por dia. Preço: R$ 22. Canal: a dona entrega de bicicleta em dois prédios. Comunicação: uma mensagem às 9h com o prato do dia. Ligação: um só prato permite preparar tudo às 6h e entregar quente, e por isso o preço é baixo. Novo canal: a geladeira de uma academia próxima. O produto teria de ser frio ou de aquecer, com validade no rótulo. O preço precisaria incluir a parte da academia: se ela ficar com 25%, para receber R$ 22 seria preciso cobrar uns R$ 29. A mensagem das 9h não funcionaria, porque ali se compra na hora. No fim, seria quase outro negócio. Eu testaria com dez saladas por dia durante duas semanas.',
  criterios: ['Descreveu os quatro elementos.', 'Mostrou como um deles depende de outro.', 'Propôs um canal específico.', 'Percorreu os outros elementos e disse o que mudaria.', 'Fez a conta da parte do canal ou reconheceu que falta fazê-la.'],
  principio: 'Mudar o canal é quase sempre mudar o produto também.' },
{ id: '7.2-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'canais',
  gera() { return { f: sorteia(2, 10) * 20, d: [10, 20, 25][sorteia(0, 2)], l: [40, 50, 60, 80][sorteia(0, 3)] }; },
  enunciado: v => `Uma fábrica vende um produto a um distribuidor por ${reais(v.f)}. O distribuidor acrescenta ${v.d}% ao preço que pagou. A loja acrescenta ${v.l}% ao preço que pagou ao distribuidor. Quanto o cliente paga?`,
  resposta: v => v.f * (100 + v.d) * (100 + v.l) / 10000, dica: 'Calcule um elo de cada vez. O segundo acréscimo incide sobre qual valor?',
  erros: [[v => v.f * (100 + v.d + v.l) / 100, 'Você somou as porcentagens. A segunda incide sobre um preço já aumentado.'], [v => v.f * (100 + v.d) / 100, 'Esse é o preço que a loja paga. Falta o acréscimo dela.'], [v => v.f * (100 + v.l) / 100, 'Você pulou o distribuidor.'], [v => v.f * v.d * v.l / 10000, 'Você multiplicou os acréscimos, e não os preços.']],
  resolucao: v => { const a = v.f * (100 + v.d) / 100, b = a * (100 + v.l) / 100; return `Distribuidor vende por ${reais(v.f)} × ${(1 + v.d / 100).toLocaleString('pt-BR')} = ${reais(a)}. A loja vende por ${reais(a)} × ${(1 + v.l / 100).toLocaleString('pt-BR')} = <strong>${reais(b)}</strong>. Cada real a mais no preço da fábrica vira ${reais(b / v.f)} para o cliente. Uma pequena redução na origem também se multiplica até o fim.`; },
  principio: 'Em uma cadeia de vendas, os acréscimos se multiplicam até a etiqueta.' },
{ id: '7.2-O2', oraculo: 1, liga: ['6.1', '7.2'], tipo: 'escolha', comp: 'estrategia', secao: 'escolher',
  enunciado: 'Uma grande rede oferece a um pequeno fabricante de queijos um contrato de exclusividade: ela compra toda a produção, por um preço 5% maior do que o atual. Ele deixaria os 30 clientes que tem. Qual é a questão central?',
  dica: 'Quem terá mais poder na renovação do contrato?',
  ops: [
    { t: 'O preço, que deveria ser pelo menos 10% maior.', d: 'Um preço melhor ajuda neste ano. Não muda a posição dele no próximo.', c: 'Ele venderia a própria independência um pouco mais caro.' },
    { t: 'O trabalho, que diminui ao atender um só cliente.', d: 'É uma vantagem real. O problema é o que se perde com os 30 clientes de hoje.', c: 'Ele teria mais tempo livre para se preocupar com uma única ligação.' },
    { t: 'O que lhe restará se a rede sair ou exigir desconto depois.', forte: 1, d: 'Hoje ele tem 30 alternativas. Depois, terá uma. O poder de negociar muda de lado.', c: 'Vender uma parte da produção à rede, com um prazo longo e um aviso antecipado de saída, traria volume sem entregar a chave.' },
    { t: 'A tradição, pois o queijo deve ficar com quem o conhece.', d: 'O vínculo tem valor, mas não explica o risco do contrato.', c: 'Ele recusaria pelo motivo certo, sem saber dizer qual é.' }],
  comp_txt: 'A 6.1 ensina que poucos clientes têm muito poder. A 7.2 mostra como se cria essa situação assinando um papel.',
  principio: 'Antes de aceitar um grande cliente, conte quantos sobram se ele for embora.' },
{ id: '7.2-O3', oraculo: 1, liga: ['2.1', '7.2'], tipo: 'escolha', comp: 'analise', secao: 'mix',
  enunciado: 'Uma marca de sucos fez promoção de 30% em um mês. As vendas dobraram, e a gerente comemorou. No mês seguinte, com o preço normal, as vendas caíram à metade do habitual. O que mais provavelmente aconteceu?',
  dica: 'As pessoas beberam mais suco ou só mudaram a data da compra?',
  ops: [
    { t: 'Os clientes experimentaram e não gostaram do suco.', d: 'Explicaria os novos. Mas a queda abaixo do habitual envolve quem já comprava.', c: 'A marca mudaria a receita sem necessidade.' },
    { t: 'Parte das pessoas estocou: comprou antes o que compraria depois.', forte: 1, d: 'A promoção adiantou vendas. Nos dois meses juntos: 2 + 0,5 = 2,5, contra 2 sem ela. O ganho real foi bem menor, e com 30% a menos no preço.', c: 'Ao avaliar uma promoção, olhe também as semanas seguintes. Para o que se guarda, como suco, o efeito é forte. Para o que estraga, menor.' },
    { t: 'A promoção foi curta e deveria virar o preço definitivo.', d: 'O preço baixo permanente não repetiria o dobro, pois ninguém precisaria estocar.', c: 'A margem cairia todos os meses para manter um pico que foi único.' },
    { t: 'Um concorrente deve ter feito uma promoção em seguida.', d: 'É possível e vale verificar. Mas há uma explicação mais simples nos próprios números.', c: 'A gerente responderia com outra promoção, e o ciclo recomeçaria.' }],
  comp_txt: 'A 2.1 mede a reação ao preço. A 7.2 lembra de perguntar de onde veio a venda: de mais consumo ou do mês que vem.',
  principio: 'Uma promoção pode vender mais ou só vender antes.' },
{ id: '7.2-O4', oraculo: 1, liga: ['1.1', '7.2'], tipo: 'escolha', comp: 'estrategia', secao: 'canais',
  enunciado: 'Agricultores vendem tomate a R$ 2 o quilo. No mercado, ele custa R$ 7. Um vereador propõe proibir os atravessadores: "Eles não produzem nada". Qual análise é a mais completa?',
  dica: 'O que acontece com o tomate entre a roça e a banca? Alguém paga por isso?',
  ops: [
    { t: 'Ele tem razão: quem não planta não cria valor algum.', d: 'Transportar, separar, conservar e juntar pequenas quantidades muda o que o cliente recebe. Isso é valor.', c: 'Sem ninguém para levar, parte do tomate apodreceria na roça.' },
    { t: 'Ele está errado: se o preço é R$ 7, é porque vale R$ 7.', d: 'O preço também pode refletir poder. Se há um só comprador na região, o agricultor não escolhe.', c: 'Um possível abuso ficaria escondido atrás da palavra "mercado".' },
    { t: 'Bastaria limitar por lei a margem do atravessador a 20%.', d: 'Sem saber os custos dele, a regra pode acabar com o transporte ou não mudar nada.', c: 'Os agricultores mais distantes seriam os primeiros a ficar sem comprador.' },
    { t: 'É preciso ver quanto paga serviços e quanto vem de falta de opção.', forte: 1, d: 'Os R$ 5 misturam trabalho útil, perdas, impostos e, talvez, poder. A solução depende da proporção.', c: 'Se o problema for poder, ajudam cooperativas, feiras diretas e informação sobre preços. Se forem perdas, ajudam caixas melhores e estradas.' }],
  comp_txt: 'A 1.1 mostra que o valor nasce em várias atividades. A 7.2 pergunta quem faz cada uma e quanto recebe por isso.',
  principio: 'Antes de cortar um elo da cadeia, descubra o que ele segura.' }
]});
