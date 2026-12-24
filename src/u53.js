CONTEUDO.unidades.push({
id: '5.3', titulo: 'Dimensionamento', modulo: 5, revisado: '24/12/2026',
objetivos: ['Distinguir o mercado que existe do que você consegue atender e conquistar.', 'Estimar um mercado por partes, com suposições à vista.', 'Descobrir qual suposição decide o resultado.'],
abertura: {
  enunciado: 'Duas sócias querem abrir uma lavanderia de autosserviço em um bairro de 12 mil domicílios. O plano diz: "O setor movimenta R$ 500 milhões por ano no estado. Se conquistarmos só 0,2%, teremos R$ 1 milhão". O que você faria com esse plano?',
  ops: [
    { t: 'Seguiria em frente, pois 0,2% é uma meta modesta.', r: 'Parece modesta porque é uma parte pequena de um número enorme. Em ciclos de lavagem, porém, são mais de 150 por dia. As oito máquinas do projeto fazem, no máximo, 64.' },
    { t: 'Contaria quantas casas do bairro lavariam ali, e quantas vezes.', r: 'É o caminho que revela o que a porcentagem esconde: quem são os clientes, até onde andam e quanto a loja aguenta. A demonstração chega a menos de um terço do valor prometido.' },
    { t: 'Procuraria um número mais atual sobre o setor no estado.', r: 'O dado ficaria melhor, e o raciocínio, igual. O problema não está nos R$ 500 milhões. Está nos 0,2%, que ninguém explicou de onde vieram.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Uma porcentagem pequena de um número grande parece fácil. É?</p><!--ABERTURA-->` },
{ id: 'tamanhos', t: 'Três tamanhos, três perguntas', h: `
<p>"Qual é o tamanho do mercado?" é uma pergunta incompleta. Há pelo menos três:</p>
<table><thead><tr><th>Tamanho</th><th>Sigla em inglês</th><th>Pergunta</th></tr></thead><tbody>
<tr><td>Mercado total</td><td>TAM</td><td>Quanto se venderia se todos os que têm essa necessidade comprassem?</td></tr>
<tr><td>Mercado atendível</td><td>SAM</td><td>Que parte cabe no que ofereço, onde estou e a quem consigo chegar?</td></tr>
<tr><td>Mercado conquistável</td><td>SOM</td><td>Que parte posso ganhar em um prazo definido, com os concorrentes e recursos que há?</td></tr></tbody></table>
<p>O primeiro mostra até onde a ideia poderia ir. O terceiro paga as contas do ano que vem. Confundir os dois é o erro mais comum desta unidade.</p>
<h3>Cuidado com a unidade</h3>
<p>Antes da conta, decida o que está contando. Pessoas, casas, compras ou reais? Um bairro com 30 mil pessoas pode ter 12 mil casas, e máquina de lavar se conta por casa. Diga também o período: por mês ou por ano.</p>
<h3>Ter não é comprar</h3>
<p>Se todas as casas já têm geladeira, o mercado não acabou, mas também não é do tamanho do número de casas. Se cada uma dura dez anos, cerca de um décimo é trocado por ano. Para o que dura, o que importa é o <strong>ritmo de reposição</strong>.</p>
<p class="pense"><strong>Pense:</strong> como você contaria o mercado de guarda-chuvas da sua cidade? O que mudaria em um ano seco?</p>` },
{ id: 'caminhos', t: 'De cima para baixo e de baixo para cima', h: `
<p>Há dois caminhos para estimar.</p>
<p><strong>De cima para baixo</strong> parte de um número grande e vai cortando: setor no estado → cidade → bairro → minha parte. É rápido e mostra a ordem de grandeza. O perigo é o último corte, que costuma ser um palpite.</p>
<p><strong>De baixo para cima</strong> parte de um cliente e vai somando: quantas pessoas, quantas compras, a que preço. Dá mais trabalho, mas cada parte pode ser conferida.</p>
<h3>A armadilha do 1%</h3>
<p>"Se conquistarmos só 1%..." é uma frase que não explica nada. Um por cento não acontece sozinho. É preciso que pessoas concretas saibam que você existe, prefiram você e consigam comprar. Sempre que ler uma parcela sem explicação, troque-a por uma pergunta: <strong>quantos clientes por dia isso significa?</strong></p>
<h3>Use os dois</h3>
<p>Se os caminhos chegam a valores próximos, a confiança aumenta. Se um dá dez vezes o outro, não tire a média. Procure a suposição que os separa. É ali que você vai aprender algo.</p>` },
{ id: 'estimar', t: 'Estimar por partes', h: `
<p>Diante de um número que ninguém publicou, divida a pergunta em partes que você consegue estimar. É um método associado ao físico Enrico Fermi, famoso por esse tipo de cálculo.</p>
<div class="conta"><p>Mercado = pessoas × parte que tem a necessidade × compras por ano × preço</p></div>
<ol>
<li><strong>Escreva cada suposição</strong> em uma linha, com a origem: dado, observação ou palpite.</li>
<li><strong>Use faixas</strong> quando não souber. "De 10% a 25%" é mais honesto do que "17,5%".</li>
<li><strong>Arredonde no fim.</strong> Um resultado de R$ 4.372.918 finge uma precisão que os palpites não têm.</li>
<li><strong>Mude uma de cada vez</strong> e veja qual mexe mais no resultado, como na análise de sensibilidade da unidade 4.3.</li>
<li><strong>Confronte com algo real:</strong> a capacidade da loja, o movimento de um concorrente, o orçamento de uma família.</li></ol>
<h3>Onde buscar dados</h3>
<p>O IBGE publica de graça a população e os domicílios do Censo de 2022, inclusive por município e por bairro onde há essa divisão. Prefeituras e associações do setor também divulgam números. Para o que falta, vale contar: uma hora na porta de um concorrente ensina mais do que um relatório caro sobre o país.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>Vamos refazer a conta da lavanderia de baixo para cima. Cada ciclo custa R$ 18 ao cliente e R$ 6 à loja. Os gastos fixos são de R$ 14 mil por mês. Os números foram criados para o exemplo.</p>
<table><thead><tr><th>Passo</th><th>Suposição</th><th>Domicílios</th><th>Origem</th></tr></thead><tbody>
<tr><td>No bairro</td><td></td><td>12.000</td><td>Dado público</td></tr>
<tr><td>Sem máquina em casa</td><td>25%</td><td>3.000</td><td>Conversa com 60 moradores</td></tr>
<tr><td>A até 10 minutos a pé</td><td>60%</td><td>1.800</td><td>Mapa</td></tr>
<tr><td>Usariam a loja</td><td>20%</td><td>360</td><td><strong>Palpite</strong></td></tr></tbody></table>
<figure><svg viewBox="0 0 520 210" class="graf" role="img" aria-label="Dos 12.000 domicílios do bairro, 3.000 não têm máquina, 1.800 estão perto e 360 usariam a loja.">
<path class="eixo" d="M140 10V186"/><path class="l1" style="stroke-width:24" d="M140 32H440M140 78H215M140 124H185"/><path class="l2" style="stroke-width:24" d="M140 170H149"/>
<text x="132" y="37" text-anchor="end">No bairro</text><text x="132" y="83" text-anchor="end">Sem máquina</text><text x="132" y="129" text-anchor="end">Perto da loja</text><text x="132" y="175" text-anchor="end">Usariam</text>
<text x="450" y="37">12.000</text><text x="225" y="83">3.000</text><text x="195" y="129">1.800</text><text class="t2" x="159" y="175">360 domicílios</text></svg><figcaption>Cada corte tem um motivo. O último é o único que ninguém verificou.</figcaption></figure>
<p>Com quatro ciclos por mês em cada casa, são 1.440 ciclos: receita de R$ 25.920 por mês, ou cerca de <strong>R$ 311 mil por ano</strong>. O plano dizia R$ 1 milhão.</p>
<h3>O raciocínio</h3>
<ol>
<li><strong>A loja aguenta?</strong> Oito máquinas, oito ciclos por dia, 30 dias: 1.920. Os 1.440 cabem. O plano de R$ 1 milhão exigiria cerca de 4.630 por mês. Era impossível antes mesmo de abrir.</li>
<li><strong>Dá lucro?</strong> 1.440 × R$ 12 = R$ 17.280, menos R$ 14.000: sobram R$ 3.280 por mês.</li>
<li><strong>Qual suposição decide?</strong> Os 20%. Com 15%, são 1.080 ciclos, e a loja perde R$ 1.040 por mês.</li>
<li><strong>Quanto é preciso?</strong> R$ 14.000 ÷ R$ 12 = 1.167 ciclos, ou 292 casas. São cerca de 16% das que estão perto.</li>
<li><strong>O que fazer agora?</strong> Testar os 20% antes de assinar o aluguel, por exemplo com uma venda antecipada de pacotes de lavagem.</li></ol>
<p>O novo número é menor do que o do plano e vale muito mais: mostra o que precisa ser verdade.</p>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Pequenos exageros se multiplicam.</strong> Três suposições 20% acima da realidade inflam o resultado em cerca de 73%.</li>
<li><strong>Mercados novos quase não têm dados.</strong> O tamanho atual pode ser zero, e isso não prova nada.</li>
<li><strong>O tamanho muda com o preço.</strong> Quem não compra hoje pode comprar por menos.</li>
<li><strong>Grande não quer dizer bom.</strong> Um mercado enorme pode estar cheio de concorrentes e quase sem margem.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Apresentar o mercado total como se fosse a meta de vendas.</li>
<li>Somar o que não se soma: pessoas de um ano com compras de um mês.</li>
<li>Ajustar as suposições até chegar ao número desejado.</li>
<li>Esquecer a própria capacidade de atender.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: quais são os três tamanhos? Por que "só 1%" não explica nada? O que fazer quando duas estimativas não combinam?</p>
<details><summary>Conferir</summary><ul>
<li>Total, atendível e conquistável.</li>
<li>Porque não diz quem são esses clientes, como você os alcança nem por que o escolheriam.</li>
<li>Procurar a suposição que as separa, em vez de tirar a média.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Ponto de equilíbrio (3.4):</strong> comparar o mercado com o volume de que se precisa.</li>
<li><strong>Projeções (4.3):</strong> transformar a estimativa em cenários.</li>
<li><strong>Plano de negócio (10.2):</strong> decidir por onde entrar.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>LAVERTY, Michael; LITTEL, Chris. <em>Entrepreneurship</em>. Houston: OpenStax, 2020. A seção 8.2 trata do mercado total e do atendível. Gratuito, em inglês.</li>
<li>IBGE. <em>Censo Demográfico 2022</em>. Tabelas gratuitas no sistema Sidra, no site do instituto.</li>
<li>ALBRECHT, Maria Gomez; GREEN, Mark; HOFFMAN, Linda. <em>Principles of Marketing</em>. Houston: OpenStax, 2023. O capítulo 5 trata de como escolher mercados. Gratuito, em inglês.</li></ul>` }
],
exercicios: [
{ id: '5.3-01', tipo: 'escolha', comp: 'analise', secao: 'caminhos',
  enunciado: 'Um amigo criou um aplicativo de receitas e diz: "Há 100 milhões de pessoas que cozinham no país. Se só 1% pagar R$ 5 por mês, são R$ 5 milhões mensais". Qual é a melhor pergunta?',
  dica: 'A conta está certa. O que falta explicar?',
  ops: [
    { t: 'São mesmo 100 milhões de pessoas que cozinham no país?', d: 'Vale conferir, mas, se fossem 80 milhões, o problema seria o mesmo.', c: 'O número ficaria mais exato, e o 1% continuaria sem dono.' },
    { t: 'E se fosse 0,5%, para usar uma meta mais prudente?', d: 'Cortar pela metade dá um ar de cautela a um palpite.', c: 'O plano passaria a prometer R$ 2,5 milhões com a mesma falta de explicação.' },
    { t: 'Como 1 milhão de pessoas vão conhecê-lo e por que pagariam?', forte: 1, d: 'Troca a porcentagem por gente e por motivo. É aí que está a suposição escondida.', c: 'A conversa muda para o que ele consegue fazer: como chegar aos primeiros mil e o que oferecer que as receitas grátis não oferecem.' },
    { t: 'R$ 5 não é pouco para um aplicativo com tantos recursos?', d: 'O preço merece análise, mas ninguém ainda mostrou que alguém pagaria.', c: 'A receita imaginada dobraria sem ganhar um único cliente.' }],
  comp_txt: 'As outras mexem nos números da conta. A mais forte pergunta o que os faria acontecer.',
  principio: 'Uma parcela do mercado não é um argumento. É um resultado que precisa de explicação.' },
{ id: '5.3-02', tipo: 'calculo', comp: 'mercado', secao: 'estimar',
  gera() { return { d: sorteia(4, 12) * 1000, a: [10, 20, 30][sorteia(0, 2)], b: [5, 10, 20][sorteia(0, 2)], f: sorteia(2, 4), p: sorteia(3, 9) * 10 }; },
  enunciado: v => `Um bairro tem ${v.d.toLocaleString('pt-BR')} domicílios, e ${v.a}% têm cachorro. Você estima que ${v.b}% destes usariam seu serviço de banho, ${v.f} vezes por mês, a ${reais(v.p)} cada. Qual seria a receita por mês?`,
  resposta: v => v.d * v.a / 100 * v.b / 100 * v.f * v.p, dica: 'Chegue primeiro ao número de casas que seriam clientes.',
  erros: [[v => v.d * v.a / 100 * v.f * v.p, 'Essa é a receita se todas as casas com cachorro fossem clientes. É o mercado, não a sua parte.'], [v => v.d * v.a / 100 * v.b / 100 * v.p, 'Você contou um banho por mês. São mais.'], [v => v.d * v.a / 100 * v.b / 100, 'Esse é o número de clientes. Falta multiplicar pelos banhos e pelo preço.'], [v => v.d * v.b / 100 * v.f * v.p, 'Você esqueceu de separar as casas que têm cachorro.']],
  resolucao: v => { const c = v.d * v.a / 100, k = c * v.b / 100; return `Com cachorro: ${c.toLocaleString('pt-BR')} casas. Clientes: ${k.toLocaleString('pt-BR')}. Banhos: ${k.toLocaleString('pt-BR')} × ${v.f} = ${(k * v.f).toLocaleString('pt-BR')}. Receita: <strong>${reais(k * v.f * v.p)}</strong>. Seriam cerca de ${Math.round(k * v.f / 25)} banhos por dia em 25 dias. Confira se a sua equipe daria conta.`; },
  principio: 'Transforme a estimativa em trabalho por dia. O absurdo aparece rápido.' },
{ id: '5.3-03', tipo: 'escolha', comp: 'estrategia', secao: 'tamanhos',
  enunciado: 'Uma padaria artesanal quer decidir quantos pães produzir no próximo mês. Ela tem três números: o consumo de pão no país, o consumo no bairro e quanto espera vender, com base em pré-encomendas. Qual usar?',
  dica: 'Qual pergunta cada número responde?',
  ops: [
    { t: 'O consumo no país, que mostra o potencial do negócio.', d: 'Mostra que as pessoas comem pão. Não ajuda a ligar o forno.', c: 'A padaria se animaria muito e continuaria sem saber quanto assar.' },
    { t: 'O consumo no bairro, que é o público que ela alcança.', d: 'É mais próximo, mas inclui tudo o que hoje se compra nos outros lugares.', c: 'Assar para o bairro inteiro encheria o lixo na primeira semana.' },
    { t: 'A média dos três, para equilibrar os exageros.', d: 'Os números respondem a perguntas diferentes. A média deles não responde a nenhuma.', c: 'O resultado seria dominado pelo maior, que é o menos útil aqui.' },
    { t: 'As vendas esperadas, comparadas com o que o forno faz.', forte: 1, d: 'Para o próximo mês, importam o que se pode conquistar e o que se pode produzir.', c: 'O número do bairro volta a ser útil quando ela pensar em crescer ou abrir outra loja.' }],
  comp_txt: 'Nenhum número está errado. Só um responde à decisão desta semana.',
  principio: 'O tamanho certo do mercado depende da decisão que ele vai apoiar.' },
{ id: '5.3-04', tipo: 'escolha', comp: 'analise', secao: 'caminhos',
  enunciado: 'Você estimou o mercado de aulas de música na cidade de duas formas. De cima para baixo, deu R$ 8 milhões por ano. De baixo para cima, R$ 900 mil. O que fazer?',
  dica: 'Os dois não podem estar certos. O que os separa?',
  ops: [
    { t: 'Comparar as suposições até achar qual causa a diferença.', forte: 1, d: 'Uma diferença de quase nove vezes não é detalhe. Alguma suposição está muito errada, ou os dois contam coisas diferentes.', c: 'Pode ser que o número de cima inclua escolas regulares e instrumentos. Descobrir isso já melhora as duas contas.' },
    { t: 'Usar a média, de cerca de R$ 4,5 milhões, como estimativa.', d: 'A média entre um erro e um acerto é só um erro menor.', c: 'O número pareceria equilibrado e não corresponderia a nada.' },
    { t: 'Ficar com o menor, pois é melhor errar para menos.', d: 'Prudência ajuda, mas aqui esconde uma informação: um dos métodos falhou.', c: 'Se o erro estiver no de baixo, você desistiria de uma boa oportunidade.' },
    { t: 'Ficar com o maior, pois vem de um relatório publicado.', d: 'O relatório pode estar certo sobre o setor. Os cortes até a cidade foram seus.', c: 'A fonte respeitável emprestaria seriedade a um palpite no último passo.' }],
  comp_txt: 'Três opções escolhem um número. A mais forte aproveita o desacordo.',
  principio: 'Quando duas estimativas brigam, não separe a briga. Descubra o motivo.' },
{ id: '5.3-05', tipo: 'escolha', comp: 'comunicacao', secao: 'estimar',
  enunciado: 'Seu relatório estima um mercado a partir de quatro suposições, duas delas palpites. A planilha mostra R$ 4.372.918,42. Como apresentar?',
  dica: 'O que alguém concluiria ao ver os centavos?',
  ops: [
    { t: 'R$ 4.372.918,42, para mostrar o rigor do cálculo.', d: 'A conta é rigorosa, as entradas não. Os centavos prometem uma certeza que não existe.', c: 'Alguém copiaria o número para outro relatório, e o palpite viraria fato.' },
    { t: '"Um mercado de milhões", para não se comprometer.', d: 'Evita o erro e também a informação. De 2 a 900 milhões, tudo cabe.', c: 'Ninguém conseguiria decidir com isso.' },
    { t: 'De R$ 3 a 6 milhões, e qual suposição mais pesa.', forte: 1, d: 'A faixa mostra o que se sabe e o que não. A suposição indica o que investigar primeiro.', c: 'Quem decide pode dizer: "Vale a pena até com 3". Ou: "Então vamos conferir esse dado antes".' },
    { t: 'R$ 4,4 milhões, com uma nota de que é aproximado.', d: 'Melhora bastante. Mas a nota costuma sumir, e não diz se o erro é de 5% ou de 50%.', c: 'O leitor ficaria com um único número na cabeça.' }],
  comp_txt: 'Arredondar é honesto. Mostrar a faixa e a causa dela é útil.',
  principio: 'Mostre a dúvida do tamanho que ela tem.' },
{ id: '5.3-06', tipo: 'ordem', comp: 'mercado', secao: 'estimar',
  enunciado: 'Você quer estimar quantas bicicletas são consertadas por ano na sua cidade. Coloque os passos na ordem mais sensata.',
  dica: 'Primeiro, saiba o que está contando. Por último, confronte com o mundo.',
  itens: [['Definir a unidade, o lugar e o período.', 'Consertos por ano, na cidade. Sem isso, as partes não se encaixam.'], ['Dividir a pergunta em partes menores.', 'Pessoas, parte que pedala, consertos por bicicleta.'], ['Dar um valor ou uma faixa a cada parte.', 'Anote a origem: dado, observação ou palpite.'], ['Multiplicar e ver qual parte mais mexe no total.', 'É a que merece mais pesquisa.'], ['Comparar com algo real, como o movimento das oficinas.', 'Se dez oficinas fazem 100 por mês, a cidade não conserta 500 mil por ano.']],
  principio: 'Defina, divida, estime, multiplique e desconfie.' },
{ id: '5.3-07', tipo: 'calculo', comp: 'mercado', secao: 'tamanhos', unidade_resp: 'unidades', rotulo: 'Sua resposta, em unidades por ano',
  gera() { return { d: sorteia(4, 20) * 10000, a: [50, 60, 80, 90][sorteia(0, 3)], n: [5, 8, 10][sorteia(0, 2)] }; },
  enunciado: v => `Em uma cidade com ${v.d.toLocaleString('pt-BR')} casas, ${v.a}% têm máquina de lavar. Cada máquina dura cerca de ${v.n} anos, e as compras se distribuem de forma estável. Contando só a reposição, quantas são vendidas por ano?`,
  resposta: v => v.d * v.a / 100 / v.n, dica: 'Se duram tantos anos, que fração delas é trocada em cada um?',
  erros: [[v => v.d * v.a / 100, 'Essas são as máquinas que existem. Nem todas são trocadas no mesmo ano.'], [v => v.d / v.n, 'Você considerou todas as casas. Só uma parte tem máquina.'], [v => v.d * (100 - v.a) / 100, 'Essas são as casas sem máquina. É outro mercado: o da primeira compra.'], [v => v.d * v.a / 100 * v.n, 'Você multiplicou pela duração. Quanto mais dura, menos se troca.']],
  resolucao: v => { const t = v.d * v.a / 100; return `Máquinas em uso: ${t.toLocaleString('pt-BR')}. Trocadas por ano: ${t.toLocaleString('pt-BR')} ÷ ${v.n} = <strong>${(t / v.n).toLocaleString('pt-BR')}</strong>. Se o produto passar a durar mais, o cliente ganha e as vendas anuais encolhem. É um dilema real para quem fabrica.`; },
  principio: 'Para o que dura, o mercado de um ano é o que se gasta, não o que existe.' },
{ id: '5.3-08', tipo: 'escolha', comp: 'mercado', secao: 'tamanhos',
  enunciado: 'Uma empresa quer vender um curso preparatório para um exame profissional. Na cidade, 40 mil pessoas têm a formação exigida, 2.500 se inscrevem por ano, e 800 já fazem algum curso. Qual número melhor representa o mercado atendível em um ano?',
  dica: 'Quem tem a necessidade neste ano?',
  ops: [
    { t: '40 mil, pois todos têm a formação e poderiam fazer o exame.', d: 'Poderiam, mas a maioria não fará. Ter o direito não é ter a necessidade.', c: 'A propaganda iria para 37 mil pessoas que não vão prestar o exame.' },
    { t: '2.500, pois são os que têm a necessidade neste ano.', forte: 1, d: 'Inclui quem estuda sozinho e poderia ser convencido, sem contar quem nem se inscreveu.', c: 'O próximo passo é entender os 1.700 que não fazem curso: falta dinheiro, tempo ou confiança?' },
    { t: '800, pois são os únicos que provaram pagar por um curso.', d: 'São os mais certos, mas isso supõe que o mercado nunca crescerá além deles.', c: 'A empresa disputaria clientes dos rivais e ignoraria mais do dobro de pessoas sem curso.' },
    { t: '1.700, pois são os que ainda não têm nenhum curso.', d: 'É um bom alvo, mas parte dos 800 também poderia trocar.', c: 'A estimativa trataria os alunos dos rivais como inalcançáveis.' }],
  comp_txt: 'Um número conta possibilidades, outro conta clientes de hoje. O mercado do ano fica entre os dois.',
  principio: 'O mercado é feito de quem tem o problema agora, não de quem poderia ter um dia.' },
{ id: '5.3-09', tipo: 'calculo', comp: 'financeiro', secao: 'demonstracao', unidade_resp: '%', rotulo: 'Sua resposta, em % (só o número)',
  gera() { const m = sorteia(2, 6) * 10, q = sorteia(2, 9) * 50, a = [1000, 2000, 2500, 5000][sorteia(0, 3)]; return { m, f: m * q, a, p: m + sorteia(2, 6) * 10 }; },
  enunciado: v => `Uma academia tem ${reais(v.f)} de gastos fixos por mês. Cada aluno paga ${reais(v.p)} e deixa ${reais(v.m)} de margem. No bairro, ${v.a.toLocaleString('pt-BR')} pessoas treinam ou querem treinar. Que porcentagem delas a academia precisa ter só para empatar?`,
  resposta: v => v.f / v.m / v.a * 100, dica: 'Quantos alunos cobrem os gastos fixos? Que parte do mercado eles são?',
  erros: [[v => v.f / v.m, 'Esse é o número de alunos. Falta dividir pelo mercado.'], [v => Math.round(v.f / v.p / v.a * 10000) / 100, 'Você usou a mensalidade. O que cobre os fixos é a margem.'], [v => v.f / v.m / v.a, 'Está certo como fração. Para porcentagem, multiplique por 100.'], [v => Math.round(v.a / (v.f / v.m) * 100) / 100, 'Você inverteu a divisão. O que precisa ter vai em cima, e o mercado, embaixo.']],
  resolucao: v => { const q = v.f / v.m, s = q / v.a * 100; return `Alunos para empatar: ${reais(v.f)} ÷ ${reais(v.m)} = ${q}. Sobre ${v.a.toLocaleString('pt-BR')}: <strong>${s.toLocaleString('pt-BR')}%</strong>. ${s > 20 ? 'É uma parcela alta. Só faz sentido se houver poucos concorrentes ou se os gastos fixos puderem cair.' : 'Pode ser possível, mas compare com o que os concorrentes conseguiram antes de acreditar.'}`; },
  principio: 'Pergunte que fatia do mercado você precisa ter para não perder dinheiro.' },
{ id: '5.3-10', tipo: 'escrita', comp: 'analise', secao: 'estimar',
  enunciado: 'Estime um número que você não conhece, sem pesquisar: por exemplo, quantos cafés são vendidos por dia no seu bairro. Mostre as partes, dê uma faixa para cada uma e diga qual suposição mais muda o resultado e como a conferiria.',
  referencia: 'Exemplo: cafés vendidos por dia no meu bairro. Penso que moram ali 20 mil pessoas, e que outras 5 mil vêm trabalhar. Destas 25 mil, imagino que de 5% a 15% comprem um café fora de casa em um dia útil: de 1.250 a 3.750. Quase todas compram um só. Então, de 1.300 a 4.000 cafés. Confiro de outro modo: conheço uns 15 lugares que vendem café, e um deles parece servir 150 por dia. 15 × 150 = 2.250, dentro da faixa. A suposição que mais pesa é a parte que compra fora de casa. Eu a conferiria contando, por uma hora, quantas pessoas entram em três cafeterias e quantas passam sem entrar.',
  criterios: ['Dividiu a pergunta em partes claras.', 'Usou faixas onde não sabia.', 'Separou dado, observação e palpite.', 'Apontou a suposição que mais pesa.', 'Conferiu por um segundo caminho ou disse como faria.'],
  principio: 'Uma estimativa boa mostra como poderia ser corrigida.' },
{ id: '5.3-O1', oraculo: 1, tipo: 'calculo', comp: 'analise', secao: 'limites', unidade_resp: '%', rotulo: 'Sua resposta, em % (só o número)',
  gera() { return { p: [10, 20, 50][sorteia(0, 2)], n: sorteia(2, 3) }; },
  enunciado: v => `Uma estimativa multiplica ${v.n === 2 ? 'duas' : 'três'} suposições. Sem perceber, você exagerou cada uma em ${v.p}%. Quantos por cento o resultado final está acima do correto?`,
  resposta: v => Math.round((Math.pow(1 + v.p / 100, v.n) - 1) * 10000) / 100, dica: 'Cada exagero multiplica o resultado por um fator. Quanto dá o produto deles?',
  erros: [[v => v.p * v.n, 'Você somou os exageros. Como as suposições se multiplicam, eles também se multiplicam.'], [v => v.p, 'Esse é o exagero de cada uma, não do resultado.'], [v => Math.round(Math.pow(1 + v.p / 100, v.n) * 10000) / 100, 'Esse é o tamanho do resultado em relação ao correto. Tire os 100% para achar o excesso.']],
  resolucao: v => { const f = 1 + v.p / 100, x = Math.round(Math.pow(f, v.n) * 10000) / 10000; return `${Array(v.n).fill(f.toLocaleString('pt-BR')).join(' × ')} = ${x.toLocaleString('pt-BR', { maximumFractionDigits: 4 })}. O resultado está <strong>${(Math.round((x - 1) * 10000) / 100).toLocaleString('pt-BR')}%</strong> acima. Nenhuma suposição parecia absurda sozinha.`; },
  principio: 'Otimismo em cada parte vira fantasia no total.' },
{ id: '5.3-O2', oraculo: 1, liga: ['1.3', '5.3'], tipo: 'escolha', comp: 'analise', secao: 'limites',
  enunciado: 'Um investidor disse que só apoia mercados acima de R$ 100 milhões. A primeira estimativa da equipe deu R$ 40 milhões. Depois de três dias "refinando as premissas", chegou a R$ 104 milhões. Todas as mudanças foram justificadas. O que mais deveria preocupar?',
  dica: 'A equipe teria revisado as premissas se a primeira conta desse R$ 110 milhões?',
  ops: [
    { t: 'O valor ficou perto demais do limite, sem uma folga.', d: 'A proximidade é um sinal, mas chegar a R$ 130 milhões do mesmo jeito seria igualmente duvidoso.', c: 'A equipe refinaria mais um pouco para ganhar folga.' },
    { t: 'As mudanças só foram feitas em uma direção, a desejada.', forte: 1, d: 'Cada ajuste pode ser razoável. O conjunto não é, porque ninguém procurou os que diminuiriam o número.', c: 'Um bom teste é pedir a alguém de fora que revise as mesmas premissas sem saber do limite. E contar ao investidor as duas contas.' },
    { t: 'Três dias é pouco tempo para revisar uma estimativa.', d: 'Com três semanas e o mesmo objetivo, o resultado seria parecido, com mais páginas.', c: 'Mais tempo daria justificativas melhores ao mesmo desejo.' },
    { t: 'O critério do investidor, que é rígido demais para decidir.', d: 'Pode ser um mau critério, mas isso não corrige a conta.', c: 'A equipe teria um bom motivo para reclamar e uma estimativa ruim.' }],
  comp_txt: 'A âncora de R$ 100 milhões e o viés de confirmação, da 1.3, trabalharam juntos. Nenhum precisou de má-fé.',
  principio: 'Desconfie quando todas as correções vão para o mesmo lado.' },
{ id: '5.3-O3', oraculo: 1, liga: ['3.4', '5.3'], tipo: 'escolha', comp: 'estrategia', secao: 'limites',
  enunciado: 'Você pode lançar um de dois produtos. O A tem 100 mil clientes possíveis, 2% comprariam por mês, a margem é de R$ 5 e os fixos são de R$ 12 mil. O B tem 5 mil clientes possíveis, 10% comprariam, a margem é de R$ 30 e os fixos são de R$ 9 mil. Qual escolher?',
  dica: 'Quantas vendas cada um faz? Quanto sobra depois dos fixos?',
  ops: [
    { t: 'O A, pois o mercado é 20 vezes maior e pode crescer.', d: 'Pode, mas hoje perde dinheiro: 2.000 × 5 = 10 mil, contra 12 mil de fixos.', c: 'Você pagaria R$ 2 mil por mês para estar em um mercado grande.' },
    { t: 'O A, pois vende quatro vezes mais unidades por mês.', d: 'Vende 2.000 contra 500. Mas unidades não pagam contas. Margem paga.', c: 'Muito movimento, muito trabalho e prejuízo.' },
    { t: 'O B, que sobra R$ 6 mil por mês em um mercado menor.', forte: 1, d: '500 × 30 = 15 mil, menos 9 mil. O A fica em −2 mil.', c: 'Ainda convém testar os 10%, que são uma parcela alta. O B empata com 6%, o que dá uma folga razoável.' },
    { t: 'O B, pois mercados pequenos têm menos concorrentes.', d: 'A escolha é boa, mas o motivo não foi dado. Nada foi dito sobre concorrentes.', c: 'A regra falharia no próximo mercado pequeno, se estivesse cheio de rivais.' }],
  comp_txt: 'A 5.3 mede quantos podem comprar. A 3.4 pergunta se bastam para pagar as contas.',
  principio: 'Um mercado é grande o bastante quando cobre os seus custos com folga.' },
{ id: '5.3-O4', oraculo: 1, liga: ['2.1', '5.3'], tipo: 'escolha', comp: 'mercado', secao: 'limites',
  enunciado: 'Em uma cidade, 200 famílias por ano pagam R$ 300 por um ensaio de fotos. Uma fotógrafa criou um formato de 20 minutos por R$ 80. O sócio calcula: "200 × 80 = R$ 16 mil. O mercado vai encolher, não vale a pena". Qual é o erro?',
  dica: 'Quem não aparece no número 200?',
  ops: [
    { t: 'Ele deveria usar R$ 300, que é o preço praticado na cidade.', d: 'O formato novo custa R$ 80. Usar outro preço descreveria outro negócio.', c: 'A estimativa voltaria a R$ 60 mil sem relação com o que ela vende.' },
    { t: 'Ele não descontou as famílias que preferem o formato antigo.', d: 'É verdade que nem todas trocariam. Mas isso só diminuiria mais o número dele.', c: 'A correção deixaria escondido o grupo mais importante.' },
    { t: 'Ele esqueceu que as famílias podem repetir o ensaio todo ano.', d: 'Pode ajudar, e já está contado em parte: são 200 por ano.', c: 'O cálculo cresceria um pouco e continuaria olhando só para quem já compra.' },
    { t: 'Ele supôs que só compra quem já compra ao preço atual.', forte: 1, d: 'A R$ 80, podem entrar famílias que nunca pagariam R$ 300. O número de clientes depende do preço.', c: 'Se 1.500 famílias aceitarem, são R$ 120 mil. Quantas aceitariam é o que ela deve testar, e não supor em nenhuma direção.' }],
  comp_txt: 'A 2.1 mostrou que a quantidade muda com o preço. O tamanho de um mercado também.',
  principio: 'O mercado de hoje conta quem compra a este preço. Não conta quem o preço afastou.' }
]});
