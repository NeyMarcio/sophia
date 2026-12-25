CONTEUDO.unidades.push({
id: '6.5', titulo: 'Escala, escopo e fazer ou comprar', modulo: 6, revisado: '24/12/2026',
objetivos: ['Explicar por que crescer às vezes barateia e às vezes encarece.', 'Distinguir escala, escopo e aprendizagem.', 'Decidir o que fazer dentro de casa e o que comprar de fora.'],
abertura: {
  enunciado: 'Uma confeitaria compra 3.000 caixas por mês, a R$ 2,00 cada. O sócio propõe comprar uma máquina e fazê-las: "Material e tinta custam R$ 0,80. Estamos dando R$ 1,20 de lucro ao fornecedor em cada caixa!". O que você pensa?',
  ops: [
    { t: 'Ele tem razão: fazer em casa elimina a margem do fornecedor.', r: 'Os R$ 1,20 não são só lucro. Pagam a máquina, o galpão e as pessoas do fornecedor. A confeitaria teria de pagar as suas, e com muito menos caixas para dividir a conta.' },
    { t: 'Depende de quantas caixas ela usa, pois a máquina custa todo mês.', r: 'É o ponto principal. A demonstração calcula a partir de quantas caixas a ideia se paga. E mostra que o volume é só a primeira pergunta.' },
    { t: 'Ele está errado: uma empresa deve fazer só o que sabe fazer melhor.', r: 'É uma frase comum e nem sempre verdadeira. Às vezes, vale fazer algo em que não se é o melhor, para proteger um segredo ou não depender de ninguém.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Toda empresa compra algumas coisas e faz outras. Quem decidiu onde passa a linha?</p><!--ABERTURA-->` },
{ id: 'escala', t: 'Por que o grande às vezes é barato', h: `
<p>Há <strong>economia de escala</strong> quando o custo de cada unidade cai porque se produz mais <strong>no mesmo período</strong>. A causa mais comum você já conhece da 3.3: gastos fixos divididos por mais unidades. Um forno que assa 10 ou 200 pães gasta quase o mesmo.</p>
<table><thead><tr><th>Efeito</th><th>O custo cai porque…</th><th>Exemplo</th></tr></thead><tbody>
<tr><td><strong>Escala</strong></td><td>se faz muito da mesma coisa agora</td><td>Uma gráfica que roda 100 mil folhetos iguais</td></tr>
<tr><td><strong>Escopo</strong></td><td>coisas diferentes usam o mesmo recurso</td><td>O posto que vende combustível e café</td></tr>
<tr><td><strong>Aprendizagem</strong></td><td>já se fez muito antes</td><td>A costureira no centésimo vestido</td></tr></tbody></table>
<p>A diferença tem consequências. Se a vantagem vem da escala, ela some quando o volume cai. Se vem da aprendizagem, fica, enquanto as pessoas que aprenderam ficarem.</p>
<h3>E às vezes não é</h3>
<p>Uma chef tem um restaurante cheio e abre mais dois. A comida piora nos três. O recurso que fazia a diferença era <strong>ela</strong>, e ela não se divide. Outras causas de <strong>deseconomia de escala</strong>: mais níveis de chefia, mais reuniões, gente que não se conhece, entregas mais distantes.</p>
<p>Por isso, o custo costuma cair no começo, ficar quase parado por um bom trecho e, em alguns negócios, voltar a subir. Pergunte sempre <strong>em que parte</strong> da curva você está.</p>
<p class="pense"><strong>Pense:</strong> em um lugar que piorou depois de crescer, que recurso deixou de ser suficiente para todos?</p>` },
{ id: 'comprar', t: 'As vantagens de comprar', h: `
<p>Quem vende para muitos clientes tem duas forças que você, sozinho, dificilmente terá:</p>
<ul>
<li><strong>Escala e prática.</strong> O fabricante de caixas soma os pedidos de cem confeitarias.</li>
<li><strong>Pressão.</strong> Se ele relaxar, perde o cliente. Um setor interno que relaxa continua com o mesmo cliente garantido.</li></ul>
<h3>Três argumentos que parecem bons</h3>
<table><thead><tr><th>Argumento</th><th>O que falta nele</th></tr></thead><tbody>
<tr><td>"Vamos ficar com a margem do fornecedor."</td><td>A margem paga máquinas e risco. Fazendo em casa, os dois passam a ser seus</td></tr>
<tr><td>"Assim não sofremos com a variação de preço."</td><td>O papel que você comprará também varia. E há contratos de preço fixo</td></tr>
<tr><td>"Já temos espaço e gente sobrando."</td><td>Pode ser válido. Mas pergunte por quanto tempo sobrarão e o que mais fariam</td></tr></tbody></table>` },
{ id: 'fazer', t: 'Quando fazer em casa', h: `
<p>Comprar exige um acordo, e nenhum contrato prevê tudo. Fazer dentro de casa ganha força em quatro situações:</p>
<ol>
<li><strong>Coordenação delicada.</strong> As partes precisam se encaixar no minuto ou no milímetro, e um atraso para tudo.</li>
<li><strong>Segredo.</strong> Contar ao fornecedor é contar, talvez, ao concorrente que ele também atende.</li>
<li><strong>Qualidade difícil de verificar.</strong> Se você só descobre o defeito meses depois, o contrato protege pouco.</li>
<li><strong>Investimento que só serve para um cliente.</strong> É o caso mais traiçoeiro, e merece um exemplo.</li></ol>
<h3>O refém</h3>
<p>Uma metalúrgica gasta R$ 500 mil em um molde que só serve para as peças de uma montadora. Antes da compra, havia dez clientes possíveis. Depois, há um. A montadora sabe disso e pede desconto. O contrário também acontece: se só aquela metalúrgica tem o molde, é a montadora que fica presa.</p>
<p>Esse risco chama-se <strong>aprisionamento</strong> (<em>holdup</em>, em inglês). O pior efeito vem antes: com medo dele, ninguém faz o investimento, e os dois perdem.</p>
<h3>Entre fazer e comprar</h3>
<p>Há um caminho largo no meio: contratos longos, molde pago pelo cliente, dois fornecedores, sociedade em uma fábrica, ou fazer uma parte para conhecer o custo e comprar o resto.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>A máquina de caixas, com o operador e a manutenção, custaria R$ 6.000 por mês. Material e tinta, R$ 0,80 por caixa. Comprar pronta custa R$ 2,00. Os números foram criados para o exemplo.</p>
<table><thead><tr><th>Caixas por mês</th><th>Fazer: custo total</th><th>Fazer: por caixa</th><th>Comprar: por caixa</th></tr></thead><tbody>
<tr><td>2.000</td><td>R$ 7.600</td><td>3,80</td><td>2,00</td></tr>
<tr><td><strong>3.000 (hoje)</strong></td><td>R$ 8.400</td><td><strong>2,80</strong></td><td>2,00</td></tr>
<tr><td>5.000</td><td>R$ 10.000</td><td>2,00</td><td>2,00</td></tr>
<tr><td>10.000</td><td>R$ 14.000</td><td>1,40</td><td>2,00</td></tr></tbody></table>
<figure><svg viewBox="0 0 520 250" class="graf" role="img" aria-label="O custo por caixa feita em casa cai de 3,80 com 2 mil caixas para 1,40 com 10 mil. Cruza o preço de compra, de 2 reais, em 5 mil caixas.">
<path class="eixo" d="M50 14V210H500"/><path class="l2" d="M50 110H490"/><path class="l1" d="M130 20Q145 55 170 70Q205 95 250 110Q330 129 450 140"/><path class="guia" d="M170 70V210M250 110V210"/><circle class="pt" cx="170" cy="70" r="5"/><circle class="pt" cx="250" cy="110" r="5"/>
<text class="t1" x="182" y="66">2,80 hoje</text><text class="t2" x="380" y="100">Comprar: 2,00</text><text class="t1" x="380" y="160">Fazer</text><text x="170" y="230" text-anchor="middle">3 mil</text><text x="250" y="230" text-anchor="middle">5 mil</text><text x="450" y="230" text-anchor="middle">10 mil</text></svg><figcaption>Custo de cada caixa, em reais, conforme o número de caixas por mês.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>Quanto custaria hoje?</strong> R$ 2,80 por caixa. A confeitaria perderia R$ 0,80 em cada uma, ou R$ 2.400 por mês.</li>
<li><strong>Quando empata?</strong> Fazer poupa R$ 1,20 por caixa. 6.000 ÷ 1,20 = 5.000 caixas por mês.</li>
<li><strong>E se ela crescer até lá?</strong> Aí começa a segunda conversa: quem cuidará da máquina quando quebrar? O preço do fornecedor não cairia também, com um pedido maior?</li>
<li><strong>Existe risco em comprar?</strong> Pouco. Há muitos fabricantes, a caixa é simples de conferir e não guarda nenhum segredo.</li>
<li><strong>E a receita do recheio?</strong> É o oposto: segredo, difícil de verificar e motivo da compra. Mesmo que alguém a fizesse mais barato, valeria manter em casa.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Tamanho não é escala.</strong> Uma rede com vinte cozinhas pequenas pode ter o custo de uma cozinha pequena, vinte vezes.</li>
<li><strong>A escala precisa de compradores.</strong> A fábrica enorme é a mais barata cheia e a mais cara pela metade.</li>
<li><strong>Terceirizar não terceiriza a responsabilidade.</strong> Se o fornecedor explora pessoas ou polui, o problema também é seu, na lei muitas vezes e na reputação quase sempre.</li>
<li><strong>Conhecimento se perde.</strong> Depois de anos comprando, talvez ninguém na empresa saiba mais fazer, nem avaliar quem faz.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Comparar o preço do fornecedor só com o custo do material.</li>
<li>Confundir a prática acumulada com o volume de hoje.</li>
<li>Depender de um único fornecedor em algo que para a empresa.</li>
<li>Fazer tudo em casa por orgulho, ou comprar tudo por moda.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: qual a diferença entre escala e aprendizagem? Por que a margem do fornecedor não é toda sua se você fizer? Quando um investimento cria um refém?</p>
<details><summary>Conferir</summary><ul>
<li>Escala depende do volume de agora. Aprendizagem, de tudo o que já se fez.</li>
<li>Porque ela paga máquinas, pessoas e risco, que passariam a ser seus.</li>
<li>Quando só serve para uma relação e não tem outro uso.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Ponto de equilíbrio (3.4):</strong> a mesma conta, aplicada a uma escolha.</li>
<li><strong>Recursos (6.2):</strong> o que vale a pena guardar em casa.</li>
<li><strong>Estoques e logística (8.3):</strong> viver com fornecedores.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>BESANKO, David <em>et al</em>. <em>A economia da estratégia</em>. 5. ed. Porto Alegre: Bookman, 2012. Trata das economias de escala e de escopo e da decisão de fazer ou comprar.</li></ul>` }
],
exercicios: [
{ id: '6.5-01', tipo: 'escolha', comp: 'estrategia', secao: 'escala',
  enunciado: 'Uma oficina fazia uma cadeira em 6 horas. Dois anos e 900 cadeiras depois, faz em 4, com as mesmas ferramentas e o mesmo volume por mês. O que explica a queda?',
  dica: 'O que mudou: o volume de agora ou o que já foi feito?',
  ops: [
    { t: 'Economia de escala, pois 900 cadeiras são um volume grande.', d: 'É o total de dois anos. O volume por mês não mudou.', c: 'A oficina tentaria crescer para manter um ganho que não veio do tamanho.' },
    { t: 'Economia de escopo, já que ela usa as mesmas ferramentas.', d: 'Escopo seria usá-las para fazer coisas diferentes, como mesas.', c: 'A oficina lançaria mesas esperando um efeito que já tinha.' },
    { t: 'Aprendizagem: a prática acumulada encurtou o trabalho.', forte: 1, d: 'Nada mudou, a não ser a experiência. O ganho mora nas pessoas e no jeito de fazer.', c: 'Se dois marceneiros saírem, parte dele sai junto. Vale registrar o método e ensinar os novos antes que isso aconteça.' },
    { t: 'Sorte, pois sem ferramentas novas não haveria ganho real.', d: 'Um ganho de um terço, mantido, não é sorte. Muito progresso vem sem máquina.', c: 'Ninguém procuraria entender o que melhorou, e o ganho poderia se perder.' }],
  comp_txt: 'As três causas barateiam. Cada uma se perde de um jeito diferente.',
  principio: 'Pergunte de onde vem a vantagem. A resposta diz como você pode perdê-la.' },
{ id: '6.5-02', tipo: 'escolha', comp: 'financeiro', secao: 'comprar',
  enunciado: 'Uma rede de cafés gasta R$ 40 mil por mês com torrefação de terceiros. Um diretor soube que o fornecedor lucra 15% e propõe torrar em casa: "Economizamos R$ 6 mil por mês, garantidos". O que responder?',
  dica: 'O que o fornecedor faz com os outros 85%? A rede faria pelo mesmo custo?',
  ops: [
    { t: 'Que a economia só existe se a rede torrar com o mesmo custo dele.', forte: 1, d: 'Ele torra para muitos clientes. Com menos volume e sem prática, os 85% da rede podem virar 110%.', c: 'Peça a conta completa: máquina, pessoas, perdas, espaço e o dinheiro parado. Conhecer o lucro dele ajuda, sim, a negociar o preço.' },
    { t: 'Que ele está certo, pois 15% de R$ 40 mil são mesmo R$ 6 mil.', d: 'A multiplicação está certa. "Garantidos" supõe custos iguais aos de um especialista.', c: 'A rede compraria um torrador para descobrir por que alguém cobrava aquilo.' },
    { t: 'Que 15% é um lucro abusivo, e o fornecedor deve ser trocado.', d: 'Não há nada que mostre abuso. O próximo também precisará lucrar.', c: 'A rede perderia um parceiro por causa de um número comum.' },
    { t: 'Que torrar é uma atividade nobre e valorizaria a marca.', d: 'Pode ser um bom motivo, e é outro. Precisa ser avaliado, e não somado às pressas.', c: 'O argumento financeiro fraco se esconderia atrás de um bonito.' }],
  comp_txt: 'O diretor viu o lucro do outro. Não viu o custo que assumiria.',
  principio: 'Eliminar o intermediário não elimina o trabalho que ele faz.' },
{ id: '6.5-03', tipo: 'calculo', comp: 'operacoes', secao: 'escala',
  gera() { const q = sorteia(1, 5) * 1000, m = [2, 4, 5][sorteia(0, 2)], u = sorteia(2, 12), f = q * m * sorteia(1, 4); return { q, m, u, f }; },
  enunciado: v => `Uma gráfica tem ${reais(v.f)} de gastos fixos por mês e gasta ${reais(v.u)} de material por livro. Hoje faz ${v.q.toLocaleString('pt-BR')} livros. Se fizer ${(v.q * v.m).toLocaleString('pt-BR')}, com a mesma estrutura, em quanto cairá o custo de cada livro?`,
  resposta: v => v.f / v.q - v.f / (v.q * v.m), dica: 'Que parte do custo muda por livro? Calcule-a antes e depois.',
  erros: [[v => v.f / (v.q * v.m) + v.u, 'Esse é o novo custo por livro. A pergunta é de quanto foi a queda.'], [v => v.f / (v.q * v.m), 'Essa é a parte fixa por livro no volume maior. Compare com a de hoje.'], [v => v.f / v.q, 'Essa é a parte fixa por livro hoje. Ela diminui, e não desaparece.']],
  resolucao: v => { const a = v.f / v.q, b = v.f / (v.q * v.m); return `O material continua em ${reais(v.u)}. A parte fixa por livro vai de ${reais(a)} para ${reais(b)}. Queda: <strong>${reais(a - b)}</strong>. Se o volume crescesse ${v.m} vezes de novo, cairia só mais ${reais(b - b / v.m)}. A escala ajuda muito no começo e cada vez menos depois.`; },
  principio: 'Só a parte fixa se dilui, e cada vez mais devagar.' },
{ id: '6.5-04', tipo: 'escolha', comp: 'estrategia', secao: 'fazer',
  enunciado: 'Uma fábrica de salgadinhos pede a um fornecedor uma embalagem com um formato único. Para isso, ele precisa de uma máquina de R$ 800 mil, que não serve para mais nada. O fornecedor hesita. Qual proposta resolve melhor o impasse?',
  dica: 'Do que o fornecedor tem medo?',
  ops: [
    { t: 'Prometer, de boa-fé, que a parceria vai durar muitos anos.', d: 'Promessa sem compromisso não paga máquina. A diretoria pode mudar.', c: 'Ele recusaria ou embutiria o medo no preço.' },
    { t: 'Ameaçar levar todas as outras embalagens para um rival.', d: 'Confirma o medo: mostra como ele seria tratado depois de investir.', c: 'Ele poderia aceitar hoje e se proteger cortando qualidade amanhã.' },
    { t: 'Procurar outro fornecedor que aceite sem fazer perguntas.', d: 'Quem não percebe o risco agora vai percebê-lo depois, no meio do contrato.', c: 'O impasse voltaria quando já fosse caro trocar.' },
    { t: 'Comprar a máquina e cedê-la a ele, com um contrato de uso.', forte: 1, d: 'O investimento fica com quem se beneficia dele. O fornecedor deixa de ser refém, e a fábrica pode levar a máquina embora.', c: 'Um contrato longo, com volume mínimo, seria outra saída. As duas distribuem o risco antes, em vez de discuti-lo depois.' }],
  comp_txt: 'A hesitação dele é um cálculo correto. Mude o cálculo, e não o tom de voz.',
  principio: 'Quem pede um investimento exclusivo deve dividir o risco dele.' },
{ id: '6.5-05', tipo: 'escolha', comp: 'estrategia', secao: 'escala',
  enunciado: 'Um hospital de olhos famoso faz 300 cirurgias por mês, com um só cirurgião renomado. Os investidores querem abrir mais quatro unidades: "Com escala, o custo cai". Que pergunta vem primeiro?',
  dica: 'O que atrai os pacientes? Isso se multiplica por cinco?',
  ops: [
    { t: 'Quanto custa construir e equipar cada uma das unidades?', d: 'É necessária e vem depois. Antes, é preciso saber se elas terão o que faz a primeira funcionar.', c: 'O orçamento ficaria perfeito para quatro prédios sem o cirurgião.' },
    { t: 'O sucesso depende dele ou de um método que outros aprendem?', forte: 1, d: 'Se for dele, o recurso não se divide. Se for do método, pode ser ensinado e repetido.', c: 'Dá para testar antes de construir: comparar os resultados de outros médicos formados ali. Equipamentos e compras ainda podem ter escala, e a reputação, não.' },
    { t: 'Quais cidades têm mais gente com problemas de visão?', d: 'Ajuda a escolher o lugar, se já houver algo a levar para lá.', c: 'Haveria muita demanda por um serviço que ainda não se sabe repetir.' },
    { t: 'Quanto o preço pode cair quando houver cinco unidades?', d: 'Aceita a escala como certa. É ela que precisa ser demonstrada.', c: 'O preço cairia antes do custo.' }],
  comp_txt: 'Os investidores olharam para o prédio. Os pacientes vêm por outra coisa.',
  principio: 'Antes de multiplicar, descubra qual peça não tem cópia.' },
{ id: '6.5-06', tipo: 'ordem', comp: 'estrategia', secao: 'fazer',
  enunciado: 'Uma marca de cosméticos avalia passar a fabricar os seus cremes. Coloque os passos na ordem mais sensata.',
  dica: 'Entenda a atividade antes de fazer contas, e faça contas antes de comprar máquinas.',
  itens: [['Ver se a atividade envolve segredo ou define a compra.', 'Diz o quanto o assunto é estratégico.'], ['Calcular o custo completo de fazer, no volume atual.', 'Com máquina, gente e perdas.'], ['Comparar com o que fornecedores ofereceriam por mais volume.', 'O preço de hoje pode ser negociado.'], ['Procurar saídas intermediárias, como produzir só uma linha.', 'Entre fazer tudo e nada, há muito espaço.'], ['Testar em pequena escala antes do investimento maior.', 'Mostra o custo real e o que ninguém previu.']],
  principio: 'Importância, custo, alternativa, meio-termo e teste.' },
{ id: '6.5-07', tipo: 'calculo', comp: 'operacoes', secao: 'demonstracao', unidade_resp: 'unidades por mês', rotulo: 'Sua resposta, em unidades por mês',
  gera() { const v = sorteia(2, 12), d = sorteia(1, 8), n = sorteia(4, 30) * 100; return { v, p: v + d, d, f: n * d, n }; },
  enunciado: v => `Uma peça pode ser comprada por ${reais(v.p)}. Para fazê-la, a empresa teria ${reais(v.f)} de gastos fixos por mês e ${reais(v.v)} de material por peça. A partir de quantas peças por mês fazer deixa de sair mais caro do que comprar?`,
  resposta: v => v.n, dica: 'Quanto se poupa em cada peça feita em casa? Quantas dessas economias pagam o gasto fixo?',
  erros: [[v => Math.round(v.f / v.p * 100) / 100, 'Você dividiu pelo preço todo. A economia por peça é a diferença entre comprar e o material.'], [v => Math.round(v.f / v.v * 100) / 100, 'Você dividiu pelo material. Use a economia por peça.'], [v => Math.round(v.f / (v.p + v.v) * 100) / 100, 'O material se subtrai do preço de compra, e não se soma.']],
  resolucao: v => `Cada peça feita em casa poupa ${reais(v.p)} − ${reais(v.v)} = ${reais(v.d)}. ${reais(v.f)} ÷ ${reais(v.d)} = <strong>${v.n.toLocaleString('pt-BR')} peças</strong>. Com metade disso, cada peça feita em casa custaria ${reais(v.f / (v.n / 2) + v.v)}. E o empate só diz que os custos são iguais: a empresa ainda teria uma fábrica para cuidar.`,
  principio: 'No empate, comprar ainda ganha: dá menos trabalho e se desfaz com um telefonema.' },
{ id: '6.5-08', tipo: 'escolha', comp: 'estrategia', secao: 'comprar',
  enunciado: 'Uma empresa de aplicativos terceirizou, ao longo de seis anos, o suporte, o desenho e, por fim, toda a programação. Os custos caíram. Agora, um concorrente lança novidades por semana, e ela depende da agenda do fornecedor. O que foi perdido?',
  dica: 'O que ela ainda sabe fazer?',
  ops: [
    { t: 'O controle dos custos, pois o fornecedor pode subir o preço.', d: 'É um risco real. O problema que já apareceu é outro: a velocidade.', c: 'Ela negociaria o preço e continuaria a perder clientes.' },
    { t: 'Nada que um contrato mais bem escrito não possa resolver.', d: 'Um contrato pode fixar prazos. Não consegue descrever novidades que ninguém teve ainda.', c: 'Haveria multas por atraso e nenhuma ideia nova.' },
    { t: 'A capacidade de aprender e mudar no que define o produto.', forte: 1, d: 'Programar não era apoio. Era onde ela aprendia com os usuários. Isso foi junto com a economia.', c: 'Cada corte fazia sentido na sua planilha. A soma deles esvaziou a empresa. Recuperar leva tempo: comece por uma equipe pequena na parte que o cliente mais nota.' },
    { t: 'A motivação da equipe, que ficou menor e com menos colegas.', d: 'Pode ter ocorrido. Não explica a dependência da agenda de outro.', c: 'Uma festa de fim de ano não devolveria o que saiu.' }],
  comp_txt: 'Terceirizar o suporte pode ser sensato. Terceirizar o motivo de existir, raramente.',
  principio: 'Compre o que é igual para todos. Guarde o que faz você ser escolhido.' },
{ id: '6.5-09', tipo: 'escolha', comp: 'analise', secao: 'escala',
  enunciado: 'Uma entregadora de supermercado constrói um galpão automático para 8.000 pedidos por dia, com custo de R$ 9 por pedido, contra R$ 20 dos rivais. Recebe 2.500 pedidos. Quem decidiu diz: "A tecnologia é a melhor do setor". O que deu errado?',
  dica: 'Os R$ 9 valiam para que volume?',
  ops: [
    { t: 'A tecnologia, que deveria ser mais simples e mais barata.', d: 'Ela funciona. O que falta são pedidos.', c: 'Outro galpão, mais simples e também vazio, seria a próxima lição.' },
    { t: 'O custo baixo dependia de um volume que não veio.', forte: 1, d: 'O gasto fixo enorme foi dividido por menos de um terço dos pedidos. A máquina mais eficiente cheia é a mais cara vazia.', c: 'Começar com um galpão menor teria custado mais por pedido e muito menos no total. E permitiria medir a procura antes de apostar nela.' },
    { t: 'O preço cobrado, que deveria ter sido muito mais alto.', d: 'Um preço maior talvez trouxesse ainda menos pedidos.', c: 'O galpão ficaria mais vazio, com clientes mais aborrecidos.' },
    { t: 'A concorrência, que não deixou a empresa crescer em paz.', d: 'Rivais existem em qualquer plano. Um plano que só funciona sem eles não é um plano.', c: 'A culpa ficaria lá fora, e a aposta seria repetida.' }],
  comp_txt: '"Melhor do setor" responde como o galpão trabalha. Ninguém respondeu para quem.',
  principio: 'Escala é uma promessa que os clientes precisam cumprir.' },
{ id: '6.5-10', tipo: 'escrita', comp: 'estrategia', secao: 'fazer',
  enunciado: 'Escolha uma organização que você conhece e uma atividade que ela faz ou compra. Defenda se deveria continuar assim. Compare os custos com números aproximados e trate de pelo menos dois outros pontos: coordenação, segredo, qualidade difícil de verificar ou dependência. Diga o que faria você mudar de opinião.',
  referencia: 'Exemplo: a escola de música em que estudo faz a própria limpeza, com uma funcionária contratada. Uma empresa cobraria cerca de R$ 2.900 por mês, por 3 horas diárias. A funcionária custa uns R$ 2.600, com encargos e produtos. A diferença, R$ 300, é pequena para decidir sozinha. Coordenação: as aulas mudam de sala a toda hora, e ela se adapta sem que ninguém escreva um pedido. Qualidade: é fácil de ver, o que favorece comprar. Dependência: se ela adoece, não há quem a substitua, e a empresa mandaria outra pessoa. Segredo: não há. Eu manteria como está, pela adaptação e porque ela conhece os alunos e avisa quando algo está estranho. Já a afinação dos pianos deve continuar a ser comprada: são três por semestre, e ninguém aprende a afinar com seis pianos por ano. Mudaria de opinião se abrissem uma segunda unidade. Aí, uma empresa cobriria as duas, e uma pessoa, não.',
  criterios: ['Descreveu uma atividade específica.', 'Comparou custos completos, e não só o preço.', 'Tratou de dois pontos além do custo.', 'Reconheceu a principal vantagem da outra opção.', 'Disse que mudança o faria decidir diferente.'],
  principio: 'A linha entre fazer e comprar deve ser revista quando o volume ou o risco muda.' },
{ id: '6.5-O1', oraculo: 1, tipo: 'calculo', comp: 'operacoes', secao: 'escala',
  gera() { const q = [10, 20, 25, 50][sorteia(0, 3)], r = [10, 20][sorteia(0, 1)], n = sorteia(2, 3); return { q, r, n, c: sorteia(2, 12) * 100, t: q * 2 ** n }; },
  enunciado: v => `Em uma fábrica de barcos, cada vez que a produção acumulada dobra, o custo do próximo barco cai ${v.r}%. O de número ${v.q} custou ${reais(v.c)} em horas de trabalho. Mantido o ritmo, quanto custará o de número ${v.t}?`,
  resposta: v => v.c * ((100 - v.r) / 100) ** v.n, dica: 'Quantas vezes a produção acumulada dobra entre um e outro? A queda incide sempre sobre o custo anterior.',
  erros: [[v => v.c * (100 - v.r * v.n) / 100, 'As quedas não se somam: cada uma incide sobre um custo já menor.'], [v => v.c * (100 - v.r) / 100, 'A produção dobra mais de uma vez nesse caminho.'], [v => v.c * (1 - ((100 - v.r) / 100) ** v.n), 'Essa é a queda. A pergunta é o custo que resta.']],
  resolucao: v => { let q = v.q, c = v.c, s = `Barco ${q}: ${reais(c)}`; for (let i = 0; i < v.n; i++) { q *= 2; c *= (100 - v.r) / 100; s += `; barco ${q}: ${reais(c)}`; } return `${s}. Resposta: <strong>${reais(c)}</strong>. A próxima queda igual só virá no barco ${q * 2}. Quem começou antes tem uma vantagem, e ela cresce cada vez mais devagar.`; },
  principio: 'A prática ensina muito no começo e cobra cada vez mais repetições depois.' },
{ id: '6.5-O2', oraculo: 1, liga: ['6.2', '6.5'], tipo: 'escolha', comp: 'estrategia', secao: 'fazer',
  enunciado: 'Um restaurante é famoso pelo molho. Um fornecedor oferece produzi-lo por 30% menos, desde que receba a receita, "sob sigilo". O dono faria a comida toda em casa, menos o molho. Como você avalia?',
  dica: 'O que aconteceria se a receita saísse de casa? Dá para trazê-la de volta?',
  ops: [
    { t: 'É bom: 30% é uma economia alta, e há um acordo de sigilo.', d: 'O acordo permite processar alguém depois. Não faz a receita voltar a ser secreta.', c: 'O dono ganharia a causa e perderia a razão das filas.' },
    { t: 'É bom, desde que o fornecedor aceite fazer por 40% menos.', d: 'Um preço melhor paga melhor pelo que não deveria ser vendido.', c: 'O problema continuaria igual, com um desconto.' },
    { t: 'É ruim, pois um restaurante deve produzir tudo o que serve.', d: 'Pão, sorvete e molho comum podem vir de fora sem prejuízo.', c: 'A cozinha ficaria cheia de tarefas que ninguém nota.' },
    { t: 'Está invertido: o molho é o que ele deveria manter em casa.', forte: 1, d: 'É valioso, raro e difícil de imitar enquanto for segredo. O resto do cardápio é o que se pode comprar.', c: 'Se faltar capacidade, há saídas: comprar as bases prontas e fazer em casa só a etapa que dá o sabor.' }],
  comp_txt: 'A 6.2 diz qual recurso sustenta a vantagem. A 6.5 diz onde guardá-lo.',
  principio: 'Antes de terceirizar, pergunte se você está vendendo a tarefa ou o segredo.' },
{ id: '6.5-O3', oraculo: 1, liga: ['6.5', '8.3'], tipo: 'escolha', comp: 'operacoes', secao: 'fazer',
  enunciado: 'Uma montadora de bicicletas compra os freios de um só fornecedor, 12% mais barato do que os outros. Uma enchente fecha a fábrica dele por seis semanas, e a montadora para. O diretor decide: "Vamos fabricar os nossos freios". O que você diria?',
  dica: 'O problema era comprar ou comprar de um só?',
  ops: [
    { t: 'Que um segundo fornecedor resolve o risco com muito menos gasto.', forte: 1, d: 'A falha foi depender de um. Fabricar criaria outra fábrica única, que também pode alagar.', c: 'O segundo pode receber 20% dos pedidos, a um preço um pouco maior. É o custo de um seguro. Um estoque maior de freios também ajuda.' },
    { t: 'Que ele está certo, pois assim ninguém mais para a empresa.', d: 'A própria fábrica de freios poderia pará-la, sem um concorrente para socorrer.', c: 'Ela gastaria muito para trocar uma dependência por outra.' },
    { t: 'Que enchentes são raras, e nada precisa ser mudado.', d: 'Esta é rara. Incêndio, greve e falência também, cada um. Somados, nem tanto.', c: 'O próximo susto encontraria a empresa igual.' },
    { t: 'Que é melhor cobrar do fornecedor o prejuízo das seis semanas.', d: 'Pode haver esse direito, conforme o contrato. Não faz bicicletas.', c: 'O processo levaria anos, e o risco continuaria amanhã.' }],
  comp_txt: 'A 8.3 mostra o custo de ficar sem peças. A 6.5 lembra que há mais do que duas saídas.',
  principio: 'O contrário de depender de um não é fazer sozinho. É ter dois.' },
{ id: '6.5-O4', oraculo: 1, liga: ['6.5', '9.2'], tipo: 'escolha', comp: 'pessoas', secao: 'escala',
  enunciado: 'Uma agência com 12 pessoas entregava projetos em 3 semanas. Com 60, leva 9. Contrataram gente boa e compraram ferramentas melhores. Todos trabalham mais. O que provavelmente cresceu mais do que a equipe?',
  dica: 'Quantas conversas são possíveis entre 12 pessoas? E entre 60?',
  ops: [
    { t: 'A preguiça, pois em grupos grandes cada um se esforça menos.', d: 'Pode ocorrer em algum grau. O enunciado diz que todos trabalham mais.', c: 'Viriam controles de horário, mais uma tarefa para quem já não tem tempo.' },
    { t: 'A exigência dos clientes, que agora pedem projetos maiores.', d: 'É possível e pode ser conferido. O padrão, porém, é típico do crescimento interno.', c: 'A agência culparia os clientes e continuaria a crescer do mesmo jeito.' },
    { t: 'O número de combinações, aprovações e passagens entre pessoas.', forte: 1, d: 'Com 12, há 66 pares. Com 60, 1.770. O trabalho passa a ser combinar o trabalho.', c: 'Uma saída é voltar a ter equipes de 8 a 10, que entregam um projeto do começo ao fim e decidem sozinhas quase tudo.' },
    { t: 'O salário médio, que exige projetos mais caros e demorados.', d: 'Salário afeta o custo. Não explica por que um projeto triplica de prazo.', c: 'A discussão iria para o orçamento, e a fila continuaria.' }],
  comp_txt: 'A 6.5 chama isso de deseconomia de escala. A 9.2 mostra onde ela mora: na estrutura.',
  principio: 'Dobrar as pessoas mais do que dobra as conversas.' }
]});
