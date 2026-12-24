CONTEUDO.unidades.push({
id: '7.8', titulo: 'Equipe de vendas e clientes empresariais', modulo: 7, revisado: '24/12/2026',
objetivos: ['Entender como uma empresa compra e quem participa da decisão.', 'Conduzir uma venda por perguntas, e não por discurso.', 'Dimensionar e remunerar uma equipe sem premiar o comportamento errado.'],
abertura: {
  enunciado: 'Caio vendeu R$ 960 mil no ano, 20% a mais do que no ano passado. Ninguém cresceu tanto. A distribuidora paga 5% de comissão e quer dar a ele o prêmio de melhor vendedor. Você tem um minuto para fazer uma pergunta antes da festa. Qual?',
  ops: [
    { t: 'Quanto ele vendeu de cada produto?', r: 'É a pergunta que muda tudo. A demonstração mostra que o que ele vendeu importa mais do que quanto.' },
    { t: 'Quantos clientes novos ele trouxe?', r: 'Boa pergunta, e ajuda a entender o crescimento. Ainda não diz se a empresa ganhou com ele.' },
    { t: 'Nenhuma: 20% a mais fala por si.', r: 'Fala sobre vendas. O prêmio é pago com o que sobra delas.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>O melhor vendedor é o que vende mais?</p><!--ABERTURA-->` },
{ id: 'empresas', t: 'Quando o cliente é uma empresa', h: `
<p>Vender para empresas, ou <strong>B2B</strong> (do inglês <em>business to business</em>), muda o jogo: são menos compradores, pedidos maiores, decisões mais lentas e relações mais longas.</p>
<h3>A demanda vem de outro lugar</h3>
<p>Ninguém compra botões por gostar de botões. A fábrica de camisas os compra porque alguém compra camisas. É a <strong>demanda derivada</strong>. Duas consequências:</p>
<ul>
<li>Baixar o preço do botão quase não aumenta a venda total de botões. Ele é uma parte pequena da camisa.</li>
<li>As oscilações se ampliam. Se a camisa vende 10% a mais, a fábrica pode ter de comprar uma máquina inteira. Se vende 10% a menos, não compra nenhuma.</li></ul>
<h3>Quem decide?</h3>
<p>Quase nunca uma pessoa só. Em um <strong>centro de compras</strong> aparecem vários papéis, às vezes na mesma pessoa:</p>
<table><thead><tr><th>Papel</th><th>No hospital que compra uniformes</th><th>O que o preocupa</th></tr></thead><tbody>
<tr><td>Usa</td><td>Enfermagem</td><td>Conforto, bolsos</td></tr>
<tr><td>Influencia</td><td>Controle de infecção</td><td>Tecido e lavagem</td></tr>
<tr><td>Decide</td><td>Direção</td><td>Risco e reputação</td></tr>
<tr><td>Compra</td><td>Suprimentos</td><td>Preço e prazo</td></tr>
<tr><td>Filtra</td><td>Quem marca as reuniões</td><td>O tempo dos outros</td></tr></tbody></table>
<p>Quem fala só com o setor de compras ouve só "preço". Os outros motivos moram em outras salas. E lembre que cada um resolve <strong>dois</strong> problemas: o da empresa e o próprio. Ninguém quer explicar por que escolheu o fornecedor que falhou.</p>
<h3>Preço não é custo</h3>
<p>Para a empresa, importa o <strong>custo total de propriedade</strong>: preço, instalação, energia, manutenção, paradas e descarte. Uma máquina R$ 10 mil mais cara que economiza R$ 4 mil por ano se paga em dois anos e meio.</p>
<p class="pense"><strong>Pense:</strong> na última compra feita onde você estuda ou trabalha, quem usou, quem decidiu e quem pagou?</p>` },
{ id: 'venda', t: 'A conversa de venda', h: `
<p>A imagem do vendedor que fala sem parar é um mau modelo. Quem vende bem descobre se há um problema que valha a pena resolver.</p>
<ol>
<li><strong>Qualificar:</strong> a pessoa tem o problema, a verba e o poder de decidir? Se não, agradeça e siga.</li>
<li><strong>Preparar:</strong> o que a empresa faz, como compra, o que mudou nela.</li>
<li><strong>Perguntar:</strong> a parte principal, a seguir.</li>
<li><strong>Propor:</strong> só o que responde ao que você ouviu.</li>
<li><strong>Tratar objeções</strong> e pedir a decisão.</li>
<li><strong>Acompanhar:</strong> a entrega é o começo da próxima venda.</li></ol>
<h3>Quatro tipos de pergunta</h3>
<p>Neil Rackham estudou milhares de visitas de venda e percebeu que, nas vendas grandes, as perguntas seguem uma ordem:</p>
<table><thead><tr><th>Pergunta sobre</th><th>Exemplo</th></tr></thead><tbody>
<tr><td>A <strong>situação</strong></td><td>"Quantas entregas vocês fazem por dia?"</td></tr>
<tr><td>O <strong>problema</strong></td><td>"Quantas voltam por endereço errado?"</td></tr>
<tr><td>A <strong>consequência</strong></td><td>"O que acontece com o cliente nesse dia?"</td></tr>
<tr><td>O valor da <strong>solução</strong></td><td>"Se caíssem pela metade, o que mudaria?"</td></tr></tbody></table>
<p>Faça poucas do primeiro tipo: as respostas estão no site, e a pessoa se cansa. As duas últimas fazem o cliente dizer, com as palavras dele, por que vale a pena.</p>
<h3>"Está caro"</h3>
<p>Pode querer dizer cinco coisas: não vi valor, não tenho verba, o outro cobra menos, quero negociar ou não sou eu quem decide. Antes de responder, pergunte: "Caro em relação a quê?".</p>` },
{ id: 'equipe', t: 'Montar a equipe', h: `
<h3>Quantas pessoas?</h3>
<p>Comece pelo trabalho, e não pela verba. É o método da <strong>carga de trabalho</strong>:</p>
<div class="conta"><p>Vendedores = visitas necessárias por ano ÷ visitas que cada um consegue fazer</p><p>100 clientes grandes × 24 visitas + 400 pequenos × 6 = 4.800</p><p>4.800 ÷ 600 por vendedor = <strong>8</strong></p></div>
<p>Depois, questione as visitas. Os pequenos precisam mesmo de seis? Um telefonema resolveria três?</p>
<h3>Equipe própria ou representantes?</h3>
<p>A equipe própria custa um valor fixo alto e pouco por venda. O <strong>representante comercial</strong> custa quase só comissão. Com poucas vendas, ele sai mais barato. A partir de certo volume, a equipe própria compensa. Além do custo, conte o controle: o representante divide a atenção com outras marcas.</p>
<h3>Como pagar</h3>
<table><thead><tr><th>Forma</th><th>Incentiva</th><th>Risco</th></tr></thead><tbody>
<tr><td>Só fixo</td><td>Cuidar do cliente, fazer relatórios, treinar os novos</td><td>Pouco esforço a mais</td></tr>
<tr><td>Só comissão</td><td>Vender mais</td><td>Empurrar, abandonar o pós-venda, sair na baixa</td></tr>
<tr><td>Misto</td><td>Um pouco de cada</td><td>Regra difícil de entender</td></tr></tbody></table>
<p>A comissão faz o que você manda, e não o que você quer. Se ela incide sobre a <strong>receita</strong>, o vendedor venderá o mais fácil. Se incide sobre a <strong>margem</strong>, ele passa a se importar com o desconto que dá.</p>
<h3>Comparar com justiça</h3>
<p>Um território rico faz qualquer um parecer bom. Compare cada pessoa com o <strong>potencial</strong> da região e com ela mesma no ano anterior, e olhe o caminho: visitas, propostas, conversão, clientes perdidos.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>A distribuidora vende duas linhas. Na linha própria, a margem é de 40%. Na linha de terceiros, 15%, e ela quase se vende sozinha. Os números foram criados para o exemplo.</p>
<table><thead><tr><th>Caio, em R$ mil</th><th>Ano passado</th><th>Este ano</th></tr></thead><tbody>
<tr><td>Vendas da linha própria</td><td>500</td><td>400</td></tr>
<tr><td>Vendas da linha de terceiros</td><td>300</td><td>560</td></tr>
<tr><td><strong>Vendas totais</strong></td><td><strong>800</strong></td><td><strong>960</strong></td></tr>
<tr><td>Margem própria (40%)</td><td>200</td><td>160</td></tr>
<tr><td>Margem de terceiros (15%)</td><td>45</td><td>84</td></tr>
<tr><td><strong>Margem total</strong></td><td><strong>245</strong></td><td><strong>244</strong></td></tr>
<tr><td>Comissão (5% das vendas)</td><td>40</td><td>48</td></tr>
<tr><td><strong>Sobra para a empresa</strong></td><td><strong>205</strong></td><td><strong>196</strong></td></tr></tbody></table>
<figure><svg viewBox="0 0 520 236" class="graf" role="img" aria-label="Vendas de Caio passaram de 800 para 960 mil. A sobra para a empresa passou de 205 para 196 mil.">
<path class="eixo" d="M130 10V206"/><path class="l1" style="stroke-width:24" d="M130 38H410M130 70H466"/><path class="l2" style="stroke-width:24" d="M130 134H202M130 166H199"/>
<text x="10" y="58">Vendas</text><text x="10" y="154">Sobra</text><text class="t1" x="420" y="43">800</text><text class="t1" x="476" y="75">960</text><text class="t2" x="212" y="139">205</text><text class="t2" x="209" y="171">196</text>
<text x="130" y="224">Barra de cima: ano passado. De baixo: este ano.</text></svg><figcaption>Vinte por cento a mais de vendas, e a empresa ficou com menos.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>Caio fez algo errado?</strong> Não. Seguiu a regra. A comissão paga o mesmo por um real fácil e por um real difícil.</li>
<li><strong>Quanto ele trocou?</strong> Deixou de vender R$ 100 mil da linha própria, que rendiam R$ 40 mil, e vendeu R$ 260 mil a mais da outra, que renderam R$ 39 mil.</li>
<li><strong>Como mudar a regra?</strong> Pagar cerca de 16% da margem. No ano passado, daria os mesmos R$ 39 mil. Neste ano, também. O crescimento que não rendeu não seria premiado.</li>
<li><strong>Por que ele vende menos da linha própria?</strong> Pode ser a comissão, ou um concorrente novo. Vale ir a cinco visitas com ele antes de concluir.</li>
<li><strong>E o prêmio?</strong> Quem o recebe ensina os outros. Neste ano, ensinaria a trocar margem por volume.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Nem toda empresa compra com frieza.</strong> Medo, amizade e pressa também entram na sala de reunião.</li>
<li><strong>Presente não é argumento.</strong> Pagar por fora a quem decide a compra corrompe a decisão. Com o setor público, é crime.</li>
<li><strong>Perguntar não é interrogar.</strong> Quatro tipos de pergunta não são um roteiro para ler em voz alta.</li>
<li><strong>Mudar a comissão mexe com a vida das pessoas.</strong> Explique, avise com antecedência e confira a lei trabalhista antes.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Falar com quem compra e nunca com quem usa.</li>
<li>Apresentar o produto antes de entender o problema.</li>
<li>Responder a "está caro" com um desconto.</li>
<li>Comparar vendedores de territórios diferentes pelo total vendido.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: o que é demanda derivada? Por que falar só com o setor de compras é pouco? O que muda se a comissão incidir sobre a margem?</p>
<details><summary>Conferir</summary><ul>
<li>A que depende da procura por outro produto, vendido mais adiante.</li>
<li>Porque quem usa, influencia e decide tem outros motivos, além do preço.</li>
<li>O vendedor passa a cuidar do que vende e do desconto que dá, e não só do total.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Negociação (7.4):</strong> o que acontece depois da proposta.</li>
<li><strong>Desempenho (9.3):</strong> metas e o que elas provocam.</li>
<li><strong>Fazer ou comprar (6.5):</strong> equipe própria ou de fora.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>KOTLER, Philip; KELLER, Kevin Lane. <em>Administração de marketing</em>. 14. ed. São Paulo: Pearson, 2012. O capítulo 7 trata de compras de empresas, e o 19, de equipes de vendas.</li>
<li>RACKHAM, Neil. <em>SPIN Selling</em>. Nova York: McGraw-Hill, 1988. O estudo por trás dos quatro tipos de pergunta.</li></ul>` }
],
exercicios: [
{ id: '7.8-01', tipo: 'escolha', comp: 'mercado', secao: 'empresas',
  enunciado: 'Uma empresa tenta vender um sistema de prontuário a uma clínica. Fez cinco reuniões com o setor de compras, baixou o preço três vezes e perdeu. Depois, soube que as médicas acharam o sistema lento. O que ela não viu?',
  dica: 'Quem usaria o sistema todos os dias?',
  ops: [
    { t: 'Que deveria ter baixado o preço uma quarta vez.', d: 'O motivo da recusa não era o preço. Quem se importava com o preço era quem estava na sala.', c: 'A empresa perderia mais margem e a mesma venda.' },
    { t: 'Que o setor de compras mentiu nas cinco reuniões.', d: 'Provavelmente falou do que lhe cabe: preço e prazo.', c: 'A próxima clínica encontraria um vendedor desconfiado.' },
    { t: 'Que quem usa também decide, e nunca foi ouvido.', forte: 1, d: 'As médicas não assinam o contrato, mas podem barrá-lo. O motivo real estava em outra sala.', c: 'Pedir, logo na primeira reunião, meia hora com quem vai usar mostraria a lentidão a tempo de resolvê-la ou de desistir cedo.' },
    { t: 'Que clínicas não compram de empresas pequenas.', d: 'O caso não diz isso, e a clínica fez cinco reuniões.', c: 'A empresa abandonaria um mercado por um defeito que podia corrigir.' }],
  comp_txt: 'Cinco reuniões com a mesma pessoa valem por uma.',
  principio: 'Conte as pessoas que você ouviu, e não as reuniões que fez.' },
{ id: '7.8-02', tipo: 'escolha', comp: 'comunicacao', secao: 'venda',
  enunciado: 'Você vende um software de escala para restaurantes. A dona contou que toda semana falta alguém no sábado. Qual é a melhor próxima pergunta?',
  dica: 'O problema já apareceu. O que ainda não se sabe sobre ele?',
  ops: [
    { t: '"Posso mostrar em cinco minutos como o sistema resolve?"', d: 'Talvez logo. Por enquanto, nenhum dos dois sabe quanto o problema pesa.', c: 'Ela veria telas e pensaria no preço.' },
    { t: '"O que acontece no salão quando falta alguém?"', forte: 1, d: 'Faz a dona contar a consequência: mesas fechadas, equipe exausta, clientes que não voltam.', c: 'Depois dela, a pergunta sobre a solução vem sozinha: "Quanto valeria não passar por isso?". E, se a resposta for "nada demais", você poupou o tempo dos dois.' },
    { t: '"Quantos funcionários e quantas mesas vocês têm?"', d: 'É sobre a situação. Boa para o começo, ou para o site do restaurante.', c: 'A conversa andaria para trás, justamente quando ficou interessante.' },
    { t: '"A senhora não acha que está perdendo muito dinheiro?"', d: 'Põe a resposta na boca dela, em tom de bronca.', c: 'Ela se defenderia: "Nem tanto". E passaria a acreditar nisso.' }],
  comp_txt: 'Situação, problema, consequência, solução. Ela já deu o segundo passo sozinha.',
  principio: 'O cliente acredita mais no que ele mesmo diz.' },
{ id: '7.8-03', tipo: 'calculo', comp: 'pessoas', secao: 'equipe', unidade_resp: 'vendedores', rotulo: 'Sua resposta, em número de vendedores',
  gera() { let v; do { const c = sorteia(4, 10) * 100, a = sorteia(4, 20) * 10, va = sorteia(2, 6) * 6, b = sorteia(10, 60) * 10, vb = sorteia(1, 4) * 3; v = { c, a, va, b, vb, t: a * va + b * vb }; } while (v.t % v.c || v.t / v.c < 2 || (v.a + v.b) * (v.va + v.vb) === v.t * 2 || (v.a + v.b) * (v.va + v.vb) === v.t); return v; },
  enunciado: v => `Uma distribuidora tem ${v.a} clientes grandes, que pedem ${v.va} visitas por ano, e ${v.b} pequenos, que pedem ${v.vb}. Cada vendedor consegue fazer ${v.c} visitas por ano. Quantos vendedores são necessários?`,
  resposta: v => v.t / v.c, dica: 'Quantas visitas cada grupo pede por ano, no total?',
  erros: [[v => (v.a + v.b) * (v.va + v.vb) / v.c, 'Cada grupo tem o próprio número de visitas. Calcule os dois em separado e some.'], [v => (v.a + v.b) * (v.va + v.vb) / 2 / v.c, 'A média simples trata os grupos como se tivessem o mesmo tamanho.'], [v => v.a * v.va / v.c, 'Faltaram os clientes pequenos.']],
  resolucao: v => `Grandes: ${v.a} × ${v.va} = ${(v.a * v.va).toLocaleString('pt-BR')}. Pequenos: ${v.b} × ${v.vb} = ${(v.b * v.vb).toLocaleString('pt-BR')}. Total: ${v.t.toLocaleString('pt-BR')} visitas ÷ ${v.c} = <strong>${v.t / v.c}</strong>. Os pequenos ocupam ${Math.round(v.b * v.vb / v.t * 100)}% do tempo da equipe. Eles compram o bastante para isso?`,
  principio: 'Comece pelo trabalho a fazer. Depois, pergunte se ele precisa ser feito.' },
{ id: '7.8-04', tipo: 'escolha', comp: 'financeiro', secao: 'empresas',
  enunciado: 'Sua empilhadeira elétrica custa R$ 20 mil a mais do que a concorrente a gás. O cliente diz: "Está caro". Ela poupa R$ 6 mil por ano em combustível e R$ 2 mil em manutenção, e dura dez anos. Qual resposta ajuda mais?',
  dica: 'O que o cliente está comparando? O que falta na comparação?',
  ops: [
    { t: 'Oferecer R$ 10 mil de desconto, para ficar no meio do caminho.', d: 'Aceita a comparação dele, que olha só o primeiro dia.', c: 'Você pagaria para não explicar o melhor argumento que tem.' },
    { t: 'Dizer que a qualidade tem preço e que o barato sai caro.', d: 'É um ditado. Todo vendedor o conhece, inclusive o da concorrente.', c: 'Ele ouviria "não sei explicar a diferença".' },
    { t: 'Fazer com ele a conta da economia por ano e do prazo.', forte: 1, d: 'R$ 8 mil por ano pagam a diferença em dois anos e meio. Nos outros sete e meio, ele ganha.', c: 'Use os números dele: horas de uso e preço do gás. Se a empilhadeira roda pouco, talvez não se pague, e é melhor que você diga isso antes.' },
    { t: 'Sugerir que ele compre a outra e volte quando se arrepender.', d: 'Pode soar confiante. Soa mais como pressa.', c: 'Ele compraria a outra, e por dez anos.' }],
  comp_txt: 'O preço é o de um dia. O custo é o de dez anos.',
  principio: 'Quando disserem "caro", mude o prazo da conta.' },
{ id: '7.8-05', tipo: 'escolha', comp: 'pessoas', secao: 'equipe',
  enunciado: 'Uma empresa vende projetos de energia solar a indústrias. Cada venda leva cerca de um ano e envolve engenheiros. Os vendedores ganham só comissão e pedem demissão, em média, no oitavo mês. O que mudar?',
  dica: 'Quando chega a primeira comissão?',
  ops: [
    { t: 'Pagar um fixo digno, com parcelas ligadas às etapas.', forte: 1, d: 'Ninguém vive oito meses de uma promessa. Etapas como visita técnica e proposta aceita dão sinal do caminho.', c: 'As etapas precisam ser verificáveis, ou aparecerão propostas para clientes que nunca comprariam. E como há engenheiros, parte do ganho deve ser da equipe.' },
    { t: 'Dobrar a comissão, para que o esforço valha a pena.', d: 'O dobro de algo que chega depois da demissão ainda é zero.', c: 'Os que saem sairiam com mais raiva.' },
    { t: 'Contratar pessoas mais ambiciosas e resistentes.', d: 'Se todos saem no oitavo mês, o problema não é cada um deles.', c: 'A empresa treinaria uma equipe nova a cada ano.' },
    { t: 'Cobrar vendas mais rápidas, com metas por semana.', d: 'O prazo é do cliente. Apressar uma indústria faz a venda parar.', c: 'Os vendedores prometeriam o que os engenheiros não entregam.' }],
  comp_txt: 'A comissão pura combina com venda rápida, individual e frequente. Aqui, é o contrário nas três.',
  principio: 'O modo de pagar precisa caber no tempo da venda.' },
{ id: '7.8-06', tipo: 'ordem', comp: 'mercado', secao: 'venda',
  enunciado: 'Você vai oferecer um serviço de limpeza a um prédio comercial. Coloque os passos na ordem mais sensata.',
  dica: 'A proposta só vem depois de ouvir.',
  itens: [['Confirmar que o contrato atual está para vencer e quem decide.', 'Evita gastar tempo onde não há compra possível.'], ['Visitar o prédio como qualquer pessoa e observar.', 'Prepara perguntas melhores.'], ['Perguntar à administração e a quem usa o que mais incomoda.', 'Revela os motivos além do preço.'], ['Apresentar uma proposta que responda a esses incômodos.', 'Cada item tem um porquê.'], ['Ouvir as dúvidas, combinar um teste e pedir a decisão.', 'O teste reduz o risco de quem assina.']],
  principio: 'Qualificar, preparar, perguntar, propor e pedir.' },
{ id: '7.8-07', tipo: 'calculo', comp: 'financeiro', secao: 'equipe',
  gera() { let v; do { const a = sorteia(6, 12), b = sorteia(1, 4), s = sorteia(2, 20) * 20, r = sorteia(0, 4); v = { a, b, r: r * 1000, e: r * 1000 + s * 1000 * (a - b) / 100, s: s * 1000 }; } while (v.a - v.b < 4 || v.r === 0); return v; },
  enunciado: v => `Um representante cobra ${reais(v.r)} por mês, mais ${v.a}% das vendas. Uma equipe própria custaria ${reais(v.e)} por mês, mais ${v.b}% das vendas. Com que venda mensal as duas opções custam o mesmo?`,
  resposta: v => v.s, dica: 'Quanto a equipe custa a mais de fixo? Quanto poupa em cada R$ 100 vendidos?',
  erros: [[v => v.e * 100 / (v.a - v.b), 'Desconte o fixo do representante: ele também cobra um valor mensal.'], [v => (v.e - v.r) * 100 / v.a, 'A equipe também recebe uma porcentagem. Use a diferença entre as duas.'], [v => (v.e - v.r) * 100 / (v.a + v.b), 'Subtraia as porcentagens, em vez de somá-las.']],
  resolucao: v => `Fixo a mais da equipe: ${reais(v.e)} − ${reais(v.r)} = ${reais(v.e - v.r)}. Economia sobre as vendas: ${v.a}% − ${v.b}% = ${v.a - v.b}%. Empate: ${reais(v.e - v.r)} ÷ ${v.a - v.b}% = <strong>${reais(v.s)}</strong> por mês. Abaixo disso, o representante custa menos. Acima, a equipe. A conta só compara custos: quem vende mais e quem cuida melhor do cliente são outras perguntas.`,
  principio: 'Pouca venda pede custo variável. Muita venda paga o custo fixo.' },
{ id: '7.8-08', tipo: 'escolha', comp: 'analise', secao: 'empresas',
  enunciado: 'Uma fábrica de zíperes baixou os preços em 10%, e as rivais fizeram o mesmo. Um ano depois, todas vendem a mesma quantidade de antes. Um diretor sugere baixar mais 10%, "porque ainda não foi o bastante". O que ele não entendeu?',
  dica: 'O que faria uma fábrica de calças comprar mais zíperes?',
  ops: [
    { t: 'Que o desconto precisa de propaganda para funcionar.', d: 'Os poucos compradores de zíperes conhecem muito bem os preços.', c: 'A fábrica anunciaria um desconto que todos já têm.' },
    { t: 'Que as calças deixaram de usar zíper e voltaram ao botão.', d: 'Nada no caso diz isso. As vendas ficaram iguais, e não menores.', c: 'Ele procuraria uma moda para explicar uma conta.' },
    { t: 'Que um ano é pouco para o mercado reagir ao preço.', d: 'Tempo ajuda, mas o que limita não é o prazo.', c: 'Esperaria, com margem menor, por algo que não depende dele.' },
    { t: 'Que a quantidade depende das calças, e não do zíper.', forte: 1, d: 'O zíper é uma parte mínima do preço da calça. Um zíper mais barato não faz ninguém comprar outra.', c: 'O preço só decide quem vende, e não quanto se vende no total. Entrega rápida, menos defeitos ou um zíper que acelere a costura mudariam mais.' }],
  comp_txt: 'Uma baixa tomaria clientes das rivais. Elas acompanharam, e o total não tinha como crescer.',
  principio: 'Em demanda derivada, olhe para o cliente do seu cliente.' },
{ id: '7.8-09', tipo: 'escolha', comp: 'analise', secao: 'equipe',
  enunciado: 'Bia vendeu R$ 900 mil na capital. Davi, R$ 500 mil no interior. O potencial estimado da região dela é de R$ 6 milhões. O da região dele, de R$ 2 milhões. A gerente quer que Davi "aprenda com a Bia". O que você diria?',
  dica: 'Quanto cada um conquistou do que havia para conquistar?',
  ops: [
    { t: 'Que ela tem razão: quem vende mais sabe vender melhor.', d: 'Bia vendeu mais em um lugar três vezes maior.', c: 'Davi copiaria métodos de uma região que não é a dele.' },
    { t: 'Que Davi conquistou 25% do possível, e Bia, 15%.', forte: 1, d: 'Medida pelo potencial, a comparação se inverte. Talvez seja ela quem tenha algo a aprender.', c: 'O potencial é uma estimativa, e a capital pode ter mais rivais. O melhor é que um acompanhe o outro por uma semana e que as regiões sejam redesenhadas.' },
    { t: 'Que os dois devem trocar de região, para comparar melhor.', d: 'Seria um teste, e custaria os clientes que confiam em cada um.', c: 'A empresa perderia relações para resolver uma dúvida de planilha.' },
    { t: 'Que vendas não se comparam, pois cada região é única.', d: 'Se nada se compara, ninguém aprende.', c: 'Bia continuaria com 15%, sem que ninguém percebesse.' }],
  comp_txt: 'O total compara regiões. A fração do potencial começa a comparar pessoas.',
  principio: 'Antes de comparar pessoas, desconte o terreno.' },
{ id: '7.8-10', tipo: 'escrita', comp: 'comunicacao', secao: 'venda',
  enunciado: 'Imagine que você venda um serviço a uma organização que conhece: uma escola, uma clínica, uma loja. Diga quem usa, influencia, decide e paga. Escreva uma pergunta de cada tipo (situação, problema, consequência e solução) e a resposta que daria a "está caro". Explique em que caso você desistiria da venda.',
  referencia: 'Exemplo: manutenção preventiva dos computadores da escola do meu bairro. Usa: professores e secretaria. Influencia: a coordenadora, que ouve as queixas. Decide: a diretora. Paga: o mantenedor, que nunca está lá. Situação: "Quantos computadores vocês têm e quem cuida deles hoje?". Problema: "No último mês, algum parou no meio de uma aula?". Consequência: "O que o professor faz com 30 alunos quando isso acontece?". Solução: "Se todos funcionassem na semana de provas, o que mudaria para vocês?". Resposta a "está caro": "Em relação a quê? Hoje vocês pagam R$ 180 por visita de emergência e me contaram três no mês: R$ 540. O contrato é de R$ 450 e inclui a visita antes das provas". Se a comparação for com o sobrinho que conserta de graça, eu perguntaria em quantos dias ele costuma vir. Desistiria se tivessem só quatro computadores e nenhuma parada no ano: o serviço não valeria o preço, e eu diria isso. Prefiro que me chamem quando crescerem.',
  criterios: ['Identificou papéis diferentes, com preocupações diferentes.', 'As quatro perguntas são de tipos diferentes.', 'Nenhuma pergunta empurra a resposta.', 'Tratou "está caro" com uma comparação, e não com desconto.', 'Disse com honestidade quando não vender.'],
  principio: 'Saber quando não vender é o que dá valor ao resto.' },
{ id: '7.8-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'empresas',
  gera() { let v; do v = { p: sorteia(20, 60) * 1000, a: sorteia(8, 20) * 1000, n: sorteia(3, 8), e: sorteia(2, 7) * 1000, g: sorteia(1, 4) * 1000 }; while (v.e >= v.a || v.a - v.e === v.e || (v.a - v.e) * v.n === v.g || v.n * v.e === v.g); return v; },
  enunciado: v => `A máquina do concorrente custa ${reais(v.p)} e gasta ${reais(v.a)} por ano. A sua gasta ${reais(v.a - v.e)} por ano e exige uma instalação de ${reais(v.g)}, paga pelo cliente. As duas duram ${v.n} anos. Qual é o preço máximo que você pode cobrar para que o custo total do cliente seja o mesmo? Ignore os juros.`,
  resposta: v => v.p + v.n * v.e - v.g, dica: 'Quanto o cliente economiza durante toda a vida da máquina? O que ele paga a mais?',
  erros: [[v => v.p + v.n * v.e, 'Faltou descontar a instalação, que só a sua exige.'], [v => v.p + v.e - v.g, 'A economia se repete em todos os anos de uso.'], [v => v.p + v.n * v.e + v.g, 'A instalação é um custo a mais para o cliente: diminui o preço possível.']],
  resolucao: v => `Economia por ano: ${reais(v.a)} − ${reais(v.a - v.e)} = ${reais(v.e)}. Em ${v.n} anos: ${reais(v.n * v.e)}. Preço máximo: ${reais(v.p)} + ${reais(v.n * v.e)} − ${reais(v.g)} = <strong>${reais(v.p + v.n * v.e - v.g)}</strong>. Cobrando isso, ele fica indiferente. Para que troque, deixe com ele uma parte da economia. E, como o dinheiro futuro vale menos, o limite real é um pouco menor.`,
  principio: 'O teto do seu preço é o custo total da outra opção.' },
{ id: '7.8-O2', oraculo: 1, liga: ['7.8', '9.3'], tipo: 'escolha', comp: 'pessoas', secao: 'equipe',
  enunciado: 'Uma empresa de telefonia mede os vendedores pelo número de planos vendidos no mês. No último dia útil, as vendas triplicam. No dia 5, metade desses planos é cancelada. O que o indicador está produzindo?',
  dica: 'O que ganha quem vende um plano que será cancelado?',
  ops: [
    { t: 'Falta de caráter: vendedores honestos não fariam isso.', d: 'Alguns fariam menos. Mas, se quase todos fazem, a regra está pedindo.', c: 'Trocaria a equipe e veria o próximo dia 5.' },
    { t: 'Bom resultado: metade dos planos ainda permanece.', d: 'A outra metade custa cadastro, suporte e a confiança do cliente.', c: 'A empresa pagaria comissão para ensinar as pessoas a cancelar.' },
    { t: 'Vendas que cumprem a meta, e não a finalidade dela.', forte: 1, d: 'O plano vendido no fim do mês vale o mesmo para a meta, dure cinco dias ou cinco anos.', c: 'Contar só planos ativos após 90 dias muda o incentivo sem discurso. E convém ver outro efeito: ninguém deve empurrar a venda honesta para o mês seguinte.' },
    { t: 'Um pico normal, pois todos deixam tudo para a última hora.', d: 'A pressa explicaria o pico. Não explica os cancelamentos.', c: 'O problema seria tratado como um hábito simpático.' }],
  comp_txt: 'A 7.8 mostra o que a comissão pede. A 9.3 explica por que a medida, virando alvo, deixa de medir.',
  principio: 'Pague pelo que fica, e não pelo que passa.' },
{ id: '7.8-O3', oraculo: 1, liga: ['6.5', '7.8'], tipo: 'escolha', comp: 'estrategia', secao: 'equipe',
  enunciado: 'Uma marca de equipamentos médicos vende por um único representante, há dez anos. As vendas cresceram, e a equipe própria sairia mais barata. O dono quer trocar no mês que vem. O que pesa contra a pressa?',
  dica: 'De quem são os clientes, na prática?',
  ops: [
    { t: 'Nada: se a conta mostra economia, cada mês custa dinheiro.', d: 'A conta compara custos e supõe que as vendas continuem.', c: 'Os médicos ligariam para quem conhecem há dez anos, agora com outra marca.' },
    { t: 'A lealdade: não se troca quem ajudou a empresa a crescer.', d: 'Merece respeito e um bom acordo. Não decide sozinha como atender.', c: 'O dono manteria para sempre um modelo que deixou de servir.' },
    { t: 'A lei, que proíbe encerrar contratos de representação.', d: 'Não proíbe. Há regras e, em geral, indenização. Vale consultar antes.', c: 'Ele se sentiria preso por algo que pode ser negociado.' },
    { t: 'As relações e o conhecimento estão com o representante.', forte: 1, d: 'Dez anos de confiança não passam por contrato. A economia só existe se os clientes ficarem.', c: 'Uma passagem de meses, com visitas em conjunto e uma parte paga por cliente que permanecer, protege os dois. Começar por uma região também serve de teste.' }],
  comp_txt: 'A 6.5 pergunta quem controla o que é difícil de substituir. Aqui, não é a marca.',
  principio: 'Antes de trazer para dentro, veja o que ficou do lado de fora.' },
{ id: '7.8-O4', oraculo: 1, liga: ['7.4', '7.8'], tipo: 'escolha', comp: 'comunicacao', secao: 'venda',
  enunciado: 'Depois de quatro reuniões, a gerente de compras diz: "Gostamos. Só falta baixar 15% para eu aprovar". Você não sabe quem mais participa da decisão. Qual resposta é melhor?',
  dica: 'O que você ainda precisa saber antes de ceder ou recusar?',
  ops: [
    { t: '"Fechado, desde que a senhora assine ainda hoje."', d: 'Dá a margem antes de saber se ela pode assinar.', c: 'Na semana seguinte: "O diretor também quer 10%".' },
    { t: '"Infelizmente, não trabalhamos com desconto."', d: 'Fecha a porta sem saber por que ela pediu 15%.', c: 'Uma venda quase pronta pararia em uma frase.' },
    { t: '"O que os 15% resolvem? E, com isso, a compra está aprovada?"', forte: 1, d: 'Procura o interesse por trás do número e confere se há mais alguém depois dela.', c: 'Pode ser um teto de verba, que se resolve com prazo ou com menos itens. Se houver outro decisor, é melhor levar a ele a conta do custo total antes de falar em preço.' },
    { t: '"Vou ver com meu chefe e respondo assim que puder."', d: 'Ganha tempo e volta sem nenhuma informação nova.', c: 'Dois chefes negociariam por recado.' }],
  comp_txt: 'A 7.4 busca o interesse. A 7.8 lembra que talvez ela não seja a última a falar.',
  principio: 'Não negocie o preço antes de saber com quem está negociando.' }
] });
