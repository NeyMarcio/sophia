CONTEUDO.unidades.push({
id: '7.9', titulo: 'Novos produtos e ciclo de vida', modulo: 7, revisado: '24/12/2026',
objetivos: ['Transformar uma ideia em um conceito que possa ser testado.', 'Ler um teste separando quem experimenta de quem volta a comprar.', 'Decidir o que fazer com um produto conforme a fase em que ele está.'],
abertura: {
  enunciado: 'A fábrica de lanches Serra Doce testou dois produtos por um mês, cada um em lojas que atendem 10 mil famílias. A pipoca picante vendeu 6.000 pacotes. A barra de castanha, 1.500. Só há verba para lançar um. Qual?',
  ops: [
    { t: 'A pipoca: vendeu quatro vezes mais.', r: 'No primeiro mês, quase tudo é curiosidade. A demonstração mostra o que aconteceu quando a curiosidade acabou.' },
    { t: 'Ainda não sei: falta ver quem comprou de novo.', r: 'É a informação que decide. Um mês de vendas mostra quantos provaram, e não quantos gostaram.' },
    { t: 'A barra: castanha é saudável e está na moda.', r: 'Pode ser que ela vença, e por outro motivo. Moda explica o desejo de provar. O que sustenta um produto é a volta.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Todo lançamento começa com gente curiosa. Como saber o que virá depois?</p><!--ABERTURA-->` },
{ id: 'ideia', t: 'Da ideia ao produto', h: `
<p>"Um pó para misturar no leite" é uma <strong>ideia</strong>. Ninguém consegue dizer se compraria. Um <strong>conceito de produto</strong> responde a três perguntas: para quem, para quê e quando.</p>
<ul>
<li>Café da manhã rápido, para adultos que saem com pressa.</li>
<li>Lanche gostoso da tarde, para crianças.</li>
<li>Complemento à noite, para idosos que comem pouco.</li></ul>
<p>A mesma ideia virou três produtos, com sabores, preços e rivais diferentes. Agora dá para mostrar cada um a quem interessa e perguntar: está claro? Resolve algo seu? O que você usa hoje? Quanto pagaria?</p>
<h3>Um funil que filtra cedo</h3>
<p>Entre a ideia e a prateleira, há etapas. Cada uma custa mais do que a anterior:</p>
<table><thead><tr><th>Etapa</th><th>Entram</th><th>Custo de cada</th><th>Total</th></tr></thead><tbody>
<tr><td>Seleção no papel</td><td>40 ideias</td><td>R$ 500</td><td>R$ 20 mil</td></tr>
<tr><td>Teste de conceito</td><td>10</td><td>R$ 4 mil</td><td>R$ 40 mil</td></tr>
<tr><td>Protótipo</td><td>4</td><td>R$ 30 mil</td><td>R$ 120 mil</td></tr>
<tr><td>Teste de mercado</td><td>2</td><td>R$ 100 mil</td><td>R$ 200 mil</td></tr>
<tr><td><strong>Lançamento</strong></td><td><strong>1</strong></td><td></td><td><strong>R$ 380 mil gastos até aqui</strong></td></tr></tbody></table>
<p>Uma ideia ruim que para no papel custa R$ 500. Se só parar no teste de mercado, terá custado R$ 134.500. Os números são de exemplo. A lição é geral: <strong>erre onde é barato</strong>.</p>
<h3>Dois erros opostos</h3>
<p>Um é <strong>seguir</strong> com o que devia parar, muitas vezes porque "já gastamos tanto". O outro é <strong>abandonar</strong> o que daria certo, e esse quase nunca aparece em relatório: ninguém mede o produto que não existiu.</p>` },
{ id: 'adocao', t: 'Provar, voltar, adotar', h: `
<p>As vendas de um produto novo misturam duas coisas: a <strong>experimentação</strong> (quantos provam) e a <strong>recompra</strong> (quantos voltam). Separe-as, e a decisão aparece:</p>
<table><thead><tr><th></th><th>Muitos voltam</th><th>Poucos voltam</th></tr></thead><tbody>
<tr><td><strong>Muitos provam</strong></td><td>Lançar</td><td>Melhorar o produto antes, ou parar</td></tr>
<tr><td><strong>Poucos provam</strong></td><td>Divulgar mais, dar amostras</td><td>Encerrar</td></tr></tbody></table>
<p>Pouca experimentação se resolve com comunicação e canal. Pouca recompra é um defeito do <strong>produto</strong>, e a propaganda só o espalha mais depressa.</p>
<h3>Por que algumas novidades pegam</h3>
<p>Everett Rogers estudou como as novidades se espalham e encontrou cinco características que ajudam:</p>
<ul>
<li><strong>Vantagem:</strong> é claramente melhor do que o que se usa hoje?</li>
<li><strong>Compatibilidade:</strong> cabe nos hábitos e nos valores da pessoa?</li>
<li><strong>Simplicidade:</strong> dá para entender e usar sem esforço?</li>
<li><strong>Teste:</strong> dá para experimentar um pouco antes de se comprometer?</li>
<li><strong>Visibilidade:</strong> os outros conseguem ver o resultado?</li></ul>
<h3>Uns antes, outros depois</h3>
<p>A <strong>difusão da inovação</strong> começa com poucos que gostam de novidade, passa pelos que os outros consultam e só então chega à maioria. Quem compra primeiro não é uma amostra de quem comprará depois: aceita defeitos que a maioria não aceita. Um começo ótimo entre entusiastas ainda não provou nada sobre os vizinhos.</p>
<p class="pense"><strong>Pense:</strong> escolha uma novidade que você demorou a usar. Qual das cinco características faltava?</p>` },
{ id: 'vida', t: 'Cuidar do que já existe', h: `
<p>Na unidade 7.2, você viu o ciclo de vida: introdução, crescimento, maturidade e declínio. A maior parte dos produtos que você conhece está na maturidade, e é lá que a maioria dos gestores trabalha.</p>
<h3>De onde pode vir mais venda</h3>
<div class="conta"><p>Volume = número de usuários × quanto cada um usa</p></div>
<ul>
<li><strong>Mais usuários:</strong> quem não usa, quem usa o do rival, quem está em outra região.</li>
<li><strong>Mais uso:</strong> outra ocasião, outra finalidade, uma quantidade maior.</li></ul>
<p>Uma marca de aveia que só cresce no café da manhã pode mostrar a aveia no bolo. Só não invente um uso que não faz bem a quem usa.</p>
<h3>O próprio produto como rival</h3>
<p>Uma versão nova pode tirar vendas da antiga: é a <strong>canibalização</strong>. Às vezes vale a pena, porque o rival o faria. Conte só o que ela <strong>acrescenta</strong>.</p>
<h3>No fim: colher ou sair</h3>
<p><strong>Colher</strong> é cortar aos poucos os gastos e manter o que ainda vende. <strong>Abandonar</strong> é vender ou encerrar. Produtos fracos cobram um preço invisível: reuniões, estoque, espaço e a atenção que os bons deixam de receber.</p>
<h3>Quem chega primeiro vence?</h3>
<p>Listas de líderes estão cheias de pioneiros, e isso engana. Muitos pioneiros <strong>fecharam</strong> e ninguém se lembra deles. É o viés de sobrevivência, parente dos que você viu na 1.3. Chegar primeiro ajuda quando cria algo difícil de copiar. Chegar depois permite aprender com os erros alheios.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>A Serra Doce esperou mais dois meses e contou quem voltou. Considere 10 mil famílias por produto, e que cada família que volta compra 6 pacotes por ano. Os números foram criados para o exemplo.</p>
<table><thead><tr><th></th><th>Pipoca picante</th><th>Barra de castanha</th></tr></thead><tbody>
<tr><td>Provam</td><td>60% = 6.000</td><td>15% = 1.500</td></tr>
<tr><td>Voltam, dos que provaram</td><td>10% = 600</td><td>70% = 1.050</td></tr>
<tr><td>Pacotes no 1º ano (prova + voltas)</td><td>6.000 + 3.600 = <strong>9.600</strong></td><td>1.500 + 6.300 = <strong>7.800</strong></td></tr>
<tr><td>Pacotes por ano, depois</td><td><strong>3.600</strong></td><td><strong>6.300</strong></td></tr></tbody></table>
<figure><svg viewBox="0 0 520 240" class="graf" role="img" aria-label="Pipoca: 9.600 pacotes no primeiro ano e 3.600 depois. Barra: 7.800 no primeiro ano e 6.300 depois.">
<path class="eixo" d="M60 206H470"/><path class="guia" d="M130 20V206M400 20V206"/><path class="l2" d="M130 38L400 143"/><path class="l1" d="M130 70L400 96"/><circle class="pt" cx="130" cy="38" r="4"/><circle class="pt" cx="400" cy="143" r="4"/><circle class="pt" cx="130" cy="70" r="4"/><circle class="pt" cx="400" cy="96" r="4"/>
<text class="t2" x="142" y="34">Pipoca 9.600</text><text class="t1" x="142" y="92">Barra 7.800</text><text class="t1" x="412" y="93">6.300</text><text class="t2" x="412" y="148">3.600</text><text x="98" y="228">1º ano</text><text x="376" y="228">Depois</text></svg><figcaption>A pipoca ganha a corrida do primeiro ano. A barra ganha as outras.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>O que o primeiro mês mostrou?</strong> Só a experimentação. Seis mil pessoas curiosas, das quais 5.400 não quiseram de novo.</li>
<li><strong>O que dá para melhorar na barra?</strong> A experimentação. Com amostras que levassem 30% a provar, seriam 3.000 + 2.100 × 6 = <strong>15.600</strong> pacotes no primeiro ano.</li>
<li><strong>E na pipoca?</strong> A recompra, e isso exige mudar o produto. Os que desistiram diziam: "É forte demais para comer um pacote inteiro".</li>
<li><strong>Os que provariam depois são iguais aos primeiros?</strong> Provavelmente não. Quem só prova com amostra grátis tende a voltar menos. É prudente refazer a conta com 50%.</li>
<li><strong>A decisão?</strong> Lançar a barra. A pipoca volta à cozinha com uma pergunta clara, e não com uma campanha.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>A curva do ciclo de vida só é clara depois.</strong> No meio do caminho, uma queda pode ser declínio, inverno ou um corte de verba feito por você.</li>
<li><strong>Taxas de fracasso variam com a definição.</strong> Dependendo do estudo, metade ou quase todos os produtos novos "fracassam". Pergunte o que contaram.</li>
<li><strong>Testar também avisa.</strong> Um teste aberto dá meses ao concorrente.</li>
<li><strong>Nem toda novidade é boa.</strong> Vender muito não prova que faz bem.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Perguntar "o que você acha da ideia?" sem dizer para quem e para quê.</li>
<li>Projetar o ano pelo primeiro mês.</li>
<li>Responder à baixa recompra com propaganda.</li>
<li>Manter vinte sabores porque cada um "vende um pouquinho".</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: o que falta a uma ideia para ser um conceito? O que fazer quando muitos provam e poucos voltam? Por que listas de pioneiros famosos enganam?</p>
<details><summary>Conferir</summary><ul>
<li>Dizer para quem é, para que serve e quando se usa.</li>
<li>Melhorar o produto ou parar. Mais divulgação só traria mais gente que não volta.</li>
<li>Porque os que fecharam não estão na lista.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Projetos (4.5):</strong> o fluxo incremental, com a canibalização.</li>
<li><strong>Validação (10.1):</strong> testar antes de investir.</li>
<li><strong>Opções de crescimento (6.3):</strong> produto novo ou mercado novo?</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>KOTLER, Philip; KELLER, Kevin Lane. <em>Administração de marketing</em>. 14. ed. São Paulo: Pearson, 2012. O capítulo 20 trata de novos produtos, e o 11, do ciclo de vida.</li>
<li>ROGERS, Everett. <em>Diffusion of Innovations</em>. 5. ed. Nova York: Free Press, 2003. A origem das cinco características.</li></ul>` }
],
exercicios: [
{ id: '7.9-01', tipo: 'escolha', comp: 'mercado', secao: 'ideia',
  enunciado: 'Uma equipe quer testar "uma garrafa inteligente". Qual descrição já é um conceito que se pode mostrar a possíveis clientes?',
  dica: 'Procure para quem, para quê e quando.',
  ops: [
    { t: 'Uma garrafa com sensor, bateria e aplicativo, em aço escovado.', d: 'Lista peças. Ninguém sabe o que ela faz por si.', c: 'As pessoas opinariam sobre a cor do aço.' },
    { t: 'A garrafa mais moderna do mercado, feita para quem é exigente.', d: 'Elogia o produto e o cliente, sem dizer o que muda.', c: 'Todos achariam interessante, e ninguém compraria.' },
    { t: 'Uma garrafa que ajuda as pessoas a terem mais saúde e bem-estar.', d: 'O benefício é tão amplo que serve para uma maçã.', c: 'O teste daria notas altas e nenhuma pista.' },
    { t: 'Uma garrafa que avisa o idoso, e a família, quando ele não bebe água.', forte: 1, d: 'Diz quem usa, quem se preocupa, o problema e o momento.', c: 'Agora há o que perguntar: quem compraria, o filho ou o idoso? O que usam hoje? Ele carregaria a garrafa pela casa?' }],
  comp_txt: 'Três descrevem a garrafa. Uma descreve uma terça-feira na vida de alguém.',
  principio: 'O conceito não é o que a coisa é. É o que ela muda, para quem e quando.' },
{ id: '7.9-02', tipo: 'escolha', comp: 'estrategia', secao: 'adocao',
  enunciado: 'Em um teste, 8% das pessoas provaram um molho novo. Dessas, 75% compraram de novo. O diretor quer encerrar: "Só 8%, ninguém quis". O que você faria?',
  dica: 'Em que casa da tabela o molho está?',
  ops: [
    { t: 'Concordaria: um produto que ninguém prova não tem futuro.', d: 'Poucos provaram, e quase todos voltaram. É um bom produto mal apresentado.', c: 'O caso do que daria certo e foi abandonado. Ninguém saberia.' },
    { t: 'Mudaria a receita, para agradar a mais gente.', d: 'Quem provou gostou. O problema vem antes do sabor.', c: 'Perderia os 75% tentando ganhar os outros.' },
    { t: 'Daria amostras e melhoraria o lugar na prateleira.', forte: 1, d: 'Falta experimentação, e ela responde a divulgação, amostra e canal.', c: 'Os próximos podem voltar menos do que 75%, pois os primeiros eram os mais interessados. Um segundo teste, em poucas lojas, dirá quanto.' },
    { t: 'Baixaria o preço à metade, para todos experimentarem.', d: 'Também faz provar, e acostuma mal quem já voltava pagando o preço cheio.', c: 'Quando o preço subisse, não se saberia quem gosta do molho e quem gosta do desconto.' }],
  comp_txt: 'O diretor olhou a porta de entrada. A informação boa estava na de volta.',
  principio: 'Pouca prova se resolve com divulgação. Pouca volta, com produto.' },
{ id: '7.9-03', tipo: 'calculo', comp: 'mercado', secao: 'demonstracao', unidade_resp: 'unidades', rotulo: 'Sua resposta, em unidades',
  gera() { return { n: sorteia(2, 20) * 1000, e: sorteia(2, 8) * 5, r: sorteia(2, 8) * 10, k: sorteia(3, 10) }; },
  enunciado: v => `Um produto novo será oferecido a ${v.n.toLocaleString('pt-BR')} famílias. Espera-se que ${v.e}% comprem uma unidade para provar e que ${v.r}% dessas virem clientes, comprando mais ${v.k} unidades no ano. Quantas unidades serão vendidas no primeiro ano?`,
  resposta: v => v.n * v.e / 100 * (1 + v.r / 100 * v.k), dica: 'Some a compra de quem só provou com as compras de quem voltou.',
  erros: [[v => v.n * v.e / 100 * v.r / 100 * v.k, 'Faltaram as unidades compradas para provar.'], [v => v.n * v.e / 100 * (1 + v.k), 'Nem todos os que provam voltam.'], [v => v.n * v.e / 100 * (1 + v.r / 100), 'Quem volta compra mais de uma unidade no ano.']],
  resolucao: v => { const p = v.n * v.e / 100, w = p * v.r / 100; return `Provam: ${v.e}% de ${v.n.toLocaleString('pt-BR')} = ${p.toLocaleString('pt-BR')}. Voltam: ${v.r}% = ${w.toLocaleString('pt-BR')}, com ${v.k} unidades cada: ${(w * v.k).toLocaleString('pt-BR')}. Total: <strong>${(p + w * v.k).toLocaleString('pt-BR')}</strong>. No segundo ano, sem a novidade, seriam ${(w * v.k).toLocaleString('pt-BR')}. É esse número que sustenta a fábrica.`; },
  principio: 'O primeiro ano inclui a curiosidade. Planeje pelo segundo.' },
{ id: '7.9-04', tipo: 'escolha', comp: 'mercado', secao: 'adocao',
  enunciado: 'Um sistema de irrigação economiza 30% de água, combina com o que o agricultor já faz e é simples de usar. Custa R$ 40 mil, e ninguém na região tem um. As vendas não saem. Qual característica falta trabalhar primeiro?',
  dica: 'O que o agricultor arrisca se a promessa for falsa?',
  ops: [
    { t: 'A possibilidade de testar, em um pedaço pequeno do terreno.', forte: 1, d: 'Vantagem, encaixe e simplicidade existem. O medo é apostar R$ 40 mil sem ter visto funcionar.', c: 'Emprestar o sistema para um hectare durante uma safra reduz o risco. E, se for à beira da estrada, os vizinhos verão o resultado: a visibilidade vem junto.' },
    { t: 'A vantagem: 30% de economia é pouco para convencer alguém.', d: 'Pode ser muito dinheiro. O problema é acreditar nela.', c: 'A empresa buscaria 40%, e ouviria a mesma dúvida.' },
    { t: 'A simplicidade, com um manual ilustrado e mais curto.', d: 'O enunciado diz que já é simples.', c: 'O manual ficaria ótimo na caixa que ninguém comprou.' },
    { t: 'A compatibilidade, mudando o sistema para cada fazenda.', d: 'Já combina com o que se faz. Personalizar aumentaria o custo.', c: 'O preço passaria de R$ 40 mil, e o risco também.' }],
  comp_txt: 'O produto não precisa ficar melhor. A primeira decisão precisa ficar menor.',
  principio: 'Quando a dúvida é grande, diminua o tamanho do primeiro passo.' },
{ id: '7.9-05', tipo: 'escolha', comp: 'financeiro', secao: 'ideia',
  enunciado: 'Uma empresa gastou R$ 2 milhões em um aplicativo. O teste mostra que 4% dos usuários voltam depois da primeira semana. Faltam R$ 600 mil para lançar. O diretor: "Não vamos jogar 2 milhões fora". Como decidir?',
  dica: 'Quais valores ainda podem mudar com a decisão?',
  ops: [
    { t: 'Lançar: faltam só 23% do total, e o pior já passou.', d: 'A fração gasta não diz nada sobre o que virá.', c: 'A perda passaria de R$ 2 milhões para R$ 2,6 milhões.' },
    { t: 'Comparar os R$ 600 mil com o que ainda se espera ganhar.', forte: 1, d: 'Os R$ 2 milhões já saíram nas duas opções. Com 4% de volta, é provável que o ganho futuro não pague nem os R$ 600 mil.', c: 'Há uma terceira opção: gastar R$ 30 mil para saber por que saem. Se a causa tiver conserto barato, a conta muda.' },
    { t: 'Encerrar sem analisar, para dar o exemplo à equipe.', d: 'Pode ser a decisão certa, tomada pelo motivo errado.', c: 'Ninguém aprenderia o que falhou, e o exemplo seria o medo de tentar.' },
    { t: 'Lançar com uma campanha forte, para recuperar o gasto.', d: 'Traria muita gente para sair na primeira semana.', c: 'A campanha espalharia a decepção com eficiência.' }],
  comp_txt: 'O diretor quer salvar um dinheiro que já não existe com um que ainda existe.',
  principio: 'Pergunte se você começaria hoje, pelo que falta pagar.' },
{ id: '7.9-06', tipo: 'ordem', comp: 'operacoes', secao: 'ideia',
  enunciado: 'Uma marca de cosméticos quer criar um produto para cabelos cacheados. Coloque os passos na ordem mais sensata.',
  dica: 'Do mais barato para o mais caro.',
  itens: [['Conversar com quem tem cabelo cacheado sobre o que a incomoda hoje.', 'As ideias partem de um problema real.'], ['Escolher, no papel, as poucas ideias que cabem na marca e no caixa.', 'Custa quase nada eliminar aqui.'], ['Descrever cada conceito e mostrá-lo a possíveis clientes.', 'Testa a promessa antes da fórmula.'], ['Desenvolver a fórmula e verificar se ela é segura e funciona.', 'Só agora entra o gasto maior.'], ['Vender em poucas lojas e medir quantas provam e quantas voltam.', 'O teste mais caro é também o mais verdadeiro.']],
  principio: 'Problema, seleção, conceito, produto e mercado: erre onde é barato.' },
{ id: '7.9-07', tipo: 'calculo', comp: 'financeiro', secao: 'ideia',
  gera() { let v; do { const c = sorteia(2, 6), b = c * sorteia(2, 4), a = b * sorteia(2, 5); v = { a, b, c, x: sorteia(1, 5) * 200, y: sorteia(2, 8) * 1000, z: sorteia(2, 6) * 10000 }; } while (v.a > 90); return v; },
  enunciado: v => `Para lançar um produto, uma empresa seleciona ${v.a} ideias no papel (${reais(v.x)} cada), testa o conceito de ${v.b} (${reais(v.y)} cada) e faz o protótipo de ${v.c} (${reais(v.z)} cada). Só um será lançado. Quanto custa, ao todo, chegar a esse produto?`,
  resposta: v => v.a * v.x + v.b * v.y + v.c * v.z, dica: 'Os que ficaram pelo caminho também custaram.',
  erros: [[v => v.x + v.y + v.z, 'Esse é o caminho só do vencedor. Os eliminados também foram pagos.'], [v => v.c * (v.x + v.y + v.z), 'Cada etapa teve um número diferente de candidatos.'], [v => v.b * v.y + v.c * v.z, 'Faltou a seleção no papel: é barata, mas são muitas ideias.']],
  resolucao: v => `Seleção: ${v.a} × ${reais(v.x)} = ${reais(v.a * v.x)}. Conceito: ${v.b} × ${reais(v.y)} = ${reais(v.b * v.y)}. Protótipo: ${v.c} × ${reais(v.z)} = ${reais(v.c * v.z)}. Total: <strong>${reais(v.a * v.x + v.b * v.y + v.c * v.z)}</strong>. Fazer o protótipo de todas as ${v.a} custaria ${reais(v.a * v.z)} só nessa etapa. É para isso que servem os filtros baratos.`,
  principio: 'Um sucesso paga também pelos que ficaram no caminho.' },
{ id: '7.9-08', tipo: 'escolha', comp: 'analise', secao: 'vida',
  enunciado: 'Um consultor analisou 50 marcas líderes e viu que 35 foram pioneiras na sua categoria. Conclui: "Quem chega primeiro tem 70% de chance de liderar". O que está errado?',
  dica: 'Quem não aparece entre as 50 marcas?',
  ops: [
    { t: 'Cinquenta marcas são poucas para uma conclusão tão forte.', d: 'Quinhentas líderes teriam o mesmo defeito.', c: 'O estudo ficaria maior e igualmente enganado.' },
    { t: 'As categorias são diferentes, e a média esconde isso.', d: 'É verdade, e há um problema anterior.', c: 'Ele separaria por setor e erraria em cada um deles.' },
    { t: 'Nada: 35 em 50 são exatamente 70% dos casos.', d: 'São 70% das líderes. A frase dele é sobre os pioneiros.', c: 'Uma empresa apressaria um lançamento por causa de uma divisão.' },
    { t: 'Faltam os pioneiros que fecharam: ele só olhou quem venceu.', forte: 1, d: '"Dos líderes, 70% foram pioneiros" não é "dos pioneiros, 70% viraram líderes". Para isso, é preciso partir de todos os pioneiros.', c: 'Se, para cada pioneiro que lidera, nove fecharam, a chance é de 10%. Os números podem ser outros. Do jeito que foi feito, o estudo não tem como saber.' }],
  comp_txt: 'Ele visitou o pódio para saber quantos correram.',
  principio: 'Para saber a chance de vencer, conte também quem perdeu.' },
{ id: '7.9-09', tipo: 'escolha', comp: 'estrategia', secao: 'vida',
  enunciado: 'Quase toda casa já tem fermento da marca líder. As vendas estão paradas há cinco anos. A pesquisa mostra que as pessoas o usam duas vezes por ano, em bolos. Onde está a maior chance de crescer?',
  dica: 'Volume = usuários × uso. Qual dos dois ainda tem espaço?',
  ops: [
    { t: 'Em conquistar quem ainda não tem fermento em casa.', d: 'Quase não resta ninguém.', c: 'A marca gastaria muito para achar as últimas casas.' },
    { t: 'Em baixar o preço, para que comprem mais potes.', d: 'O pote dura meses. Ninguém faz mais bolos porque o fermento barateou.', c: 'A marca venderia os mesmos potes por menos.' },
    { t: 'Em mostrar outros usos e outras receitas simples.', forte: 1, d: 'Os usuários já existem. Eles só lembram do fermento em dois aniversários por ano.', c: 'Panqueca, bolinho de chuva, pão de frigideira. Imprimir receitas no pote e deixar a validade bem visível também ajuda: muita gente usa fermento vencido e culpa a receita.' },
    { t: 'Em trocar a embalagem, que parece antiga na prateleira.', d: 'Pode refrescar a imagem e não muda quantos bolos se fazem.', c: 'Os clientes talvez nem achassem o pote de sempre.' }],
  comp_txt: 'O número de casas está no teto. O uso está no chão.',
  principio: 'Em mercado cheio, cresça no uso.' },
{ id: '7.9-10', tipo: 'escrita', comp: 'mercado', secao: 'adocao',
  enunciado: 'Pense em um produto ou serviço novo para um público que você conhece. Escreva o conceito (para quem, para quê, quando). Avalie as cinco características de Rogers. Descreva um teste barato que separe quem prova de quem volta e diga, antes do teste, que resultado o faria seguir, corrigir ou parar.',
  referencia: 'Exemplo: marmita de café da manhã vendida na porta da faculdade. Conceito: para quem chega às 7h sem comer, uma marmita quente de cuscuz com ovo, para comer em cinco minutos antes da aula. Vantagem: alimenta mais do que o salgado, a R$ 10 contra R$ 8. Compatibilidade: alta, é o que se come em casa aqui. Simplicidade: total. Teste: fácil, custa R$ 10. Visibilidade: alta, o cheiro anuncia. Ponto fraco: comer sentado, e não há mesa. Teste: vender por três semanas, 40 por dia, anotando o primeiro nome. Prova: quantas pessoas diferentes compram na primeira semana. Volta: quantas delas compram pelo menos duas vezes nas semanas seguintes. Seguir: 80 pessoas provam e 40% voltam. Corrigir: provam muitos e voltam menos de 20%; perguntaria se é o preço, o sabor ou a falta de mesa. Também corrigiria se poucos provassem e muitos voltassem: seria problema de lugar. Parar: poucos provam e poucos voltam. Cuidado: os primeiros serão meus amigos, então não os contaria.',
  criterios: ['O conceito diz para quem, para quê e quando.', 'Reconheceu pelo menos um ponto fraco entre as características.', 'O teste mede prova e volta em separado.', 'Os critérios foram escritos antes, com números.', 'Percebeu quem, no teste, não representa o público.'],
  principio: 'Decida o que fará com cada resultado antes de conhecê-lo.' },
{ id: '7.9-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'ideia',
  gera() { let v; do v = { g: sorteia(5, 20) * 100000, p: sorteia(3, 8) * 10, s: sorteia(4, 9) * 10, a: sorteia(2, 10) * 10000, b: sorteia(5, 20) * 10000 }; while (v.p === v.s || v.g * v.s / 100 <= v.b || v.a + v.b === v.a + v.p * v.b / 100); return v; },
  enunciado: v => `Um teste de conceito custa ${reais(v.a)} e tem ${v.p}% de chance de aprovar a ideia. Se for aprovada, o lançamento custa ${reais(v.b)} e tem ${v.s}% de chance de dar certo, com ganho de ${reais(v.g)}. Se for reprovada, para-se ali. Qual é o resultado esperado de começar? Use sinal negativo se for prejuízo.`,
  resposta: v => v.g * v.p * v.s / 1e4 - v.a - v.b * v.p / 100, dica: 'O lançamento só é pago se o teste aprovar. Com que chance isso ocorre?',
  erros: [[v => v.g * v.p * v.s / 1e4 - v.a - v.b, 'Se a ideia for reprovada, o lançamento não é pago. Multiplique o custo dele pela chance de aprovação.'], [v => v.g * v.s / 100 - v.a - v.b, 'Faltou a chance de o teste aprovar.'], [v => v.g * v.p * v.s / 1e4, 'Esse é só o ganho esperado. Faltaram os custos.']],
  resolucao: v => { const g = v.g * v.p * v.s / 1e4, b = v.b * v.p / 100, r = g - v.a - b; return `Chance de chegar ao sucesso: ${v.p}% × ${v.s}% = ${(v.p * v.s / 100).toLocaleString('pt-BR')}%. Ganho esperado: ${reais(g)}. Custo do teste: ${reais(v.a)}. Custo esperado do lançamento: ${v.p}% de ${reais(v.b)} = ${reais(b)}. Resultado esperado: <strong>${reais(r)}</strong>. Poder parar no meio vale dinheiro: sem essa opção, o custo esperado seria ${reais(v.b - b)} maior.`; },
  principio: 'Um teste barato vale pelo gasto que ele permite evitar.' },
{ id: '7.9-O2', oraculo: 1, liga: ['4.5', '7.9'], tipo: 'escolha', comp: 'financeiro', secao: 'vida',
  enunciado: 'Uma sorveteria lança um picolé fino, com margem de R$ 4. Vende 5.000 no mês. No mesmo período, o picolé comum, com margem de R$ 3, cai de 8.000 para 5.500. A gerente apresenta "R$ 20 mil de margem nova". Qual é o número certo?',
  dica: 'O que a sorveteria teria sem o picolé fino?',
  ops: [
    { t: 'R$ 20 mil: os dois produtos têm resultados separados.', d: 'Têm fichas separadas. Os clientes são os mesmos.', c: 'Um lançamento que só trocasse vendas pareceria um sucesso.' },
    { t: 'R$ 12.500: é preciso descontar o que o comum perdeu.', forte: 1, d: 'Foram 2.500 picolés comuns a menos, ou R$ 7.500. O que o novo acrescentou foi R$ 20.000 − R$ 7.500.', c: 'A conta supõe que a queda venha toda do picolé fino. Se fez frio, parte dela ocorreria de qualquer jeito, e o ganho verdadeiro é maior.' },
    { t: 'Zero: um produto que tira venda do outro não acrescenta nada.', d: 'Tirou 2.500 e vendeu 5.000, com margem maior.', c: 'A sorveteria abandonaria R$ 12.500 por mês.' },
    { t: 'R$ 5 mil: só conta a diferença de R$ 1 entre as margens.', d: 'Isso valeria se todos os 5.000 tivessem trocado de picolé.', c: 'Metade das vendas veio de quem não compraria o comum.' }],
  comp_txt: 'A 4.5 chama isso de fluxo incremental. O sorvete é outro, e a conta é a mesma.',
  principio: 'O valor do novo é o que ele soma ao total, e não o que ele vende.' },
{ id: '7.9-O3', oraculo: 1, liga: ['7.9', '8.3'], tipo: 'escolha', comp: 'operacoes', secao: 'vida',
  enunciado: 'Uma fábrica de tintas tem 180 cores. Quarenta delas fazem 85% das vendas. Das outras 140, cada uma "vende um pouquinho". A diretora comercial não quer cortar nenhuma. O que falta na conta dela?',
  dica: 'O que cada cor custa, mesmo parada?',
  ops: [
    { t: 'O gosto dos arquitetos, que valorizam uma cartela completa.', d: 'Pode ser um bom motivo para manter algumas. Ela já o usa para manter todas.', c: 'A fábrica conservaria 140 cores por causa de cinco.' },
    { t: 'A propaganda: com divulgação, as 140 venderiam mais.', d: 'Talvez, e tirando vendas das quarenta melhores.', c: 'A verba se espalharia por 180 latas diferentes.' },
    { t: 'O preço: cores raras deveriam custar o dobro das comuns.', d: 'Pode ajudar em algumas. Ainda não se sabe quanto cada uma custa.', c: 'Um preço novo sobre um custo desconhecido é outro palpite.' },
    { t: 'O custo da variedade: estoque, trocas de máquina e atenção.', forte: 1, d: 'Cada cor ocupa espaço, exige uma limpeza de máquina e vence na prateleira. Nada disso aparece no "pouquinho".', c: 'Não é preciso cortar às cegas. Fazer algumas só por encomenda, ou misturar na loja, mantém a cartela sem o estoque. E vale ver quais das 140 são compradas junto com as outras.' }],
  comp_txt: 'A 7.9 pergunta o que merece continuar. A 8.3 mostra quanto custa deixar na prateleira.',
  principio: 'Produto fraco não custa pouco. Custa disfarçado.' },
{ id: '7.9-O4', oraculo: 1, liga: ['7.9', '10.1'], tipo: 'escolha', comp: 'analise', secao: 'adocao',
  enunciado: 'Um aplicativo de finanças teve 5 mil usuários em um mês, quase todos de um grupo de fãs de tecnologia. Eles usam todo dia e dão nota 9. A dona vai a investidores: "Provamos que as pessoas querem". O que a frase esconde?',
  dica: 'Quem são "as pessoas"?',
  ops: [
    { t: 'Que os primeiros usuários não são como os próximos.', forte: 1, d: 'Fãs de tecnologia toleram defeitos e gostam de aprender telas novas. A maioria, não.', c: 'O resultado é bom e vale para esse grupo. O próximo teste é com 200 pessoas que nunca trocaram de aplicativo de banco. Se metade delas voltar na segunda semana, a frase começa a ser verdade.' },
    { t: 'Que 5 mil usuários são poucos para um investidor sério.', d: 'Depende do estágio. O problema não é a quantidade.', c: 'Ela buscaria 50 mil do mesmo tipo e teria a mesma dúvida.' },
    { t: 'Que nota 9 é alta demais, e deve haver algo errado.', d: 'Fãs satisfeitos dão notas altas. É coerente.', c: 'Ela procuraria uma fraude onde só há entusiasmo.' },
    { t: 'Que falta o lucro, a única prova que importa no começo.', d: 'É a prova mais forte. Antes dela há outras, úteis e mais baratas.', c: 'Ela esperaria anos por algo que um teste já adiantaria.' }],
  comp_txt: 'A 10.1 pede provas de uso. A 7.9 pergunta de quem.',
  principio: 'Os primeiros a gostar provam que alguém gosta. Falta provar que os outros também.' }
] });
