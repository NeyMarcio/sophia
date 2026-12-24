CONTEUDO.unidades.push({
id: '4.6', titulo: 'Risco e valor de uma empresa', modulo: 4, revisado: '24/12/2026',
objetivos: ['Distinguir o risco que se dilui ao diversificar do risco que atinge todos.', 'Estimar o valor de uma empresa por caminhos diferentes.', 'Reconhecer quais suposições sustentam um preço.'],
abertura: {
  enunciado: 'A academia de Lívia gera R$ 120 mil de caixa por ano e deve R$ 200 mil. Um interessado oferece R$ 300 mil: "É o que mostra o balanço: R$ 500 mil em bens, menos as dívidas". Ela deve aceitar?',
  ops: [
    { t: 'Sim, pois o balanço é um documento oficial e objetivo.', r: 'É um documento sério sobre o passado. Ele registra o que os equipamentos custaram, menos o desgaste, e não quanto a academia vai render.' },
    { t: 'Ainda não: é preciso estimar o que ela deve gerar no futuro.', r: 'É o ponto principal. Quem compra uma empresa compra os próximos anos. A demonstração chega a um valor bem diferente, e mostra do que ele depende.' },
    { t: 'Não, pois ela dedicou dez anos da vida a esse negócio.', r: 'O valor sentimental existe e pode ser um motivo para não vender. Mas o comprador não paga por ele, e isso não ajuda a saber se a proposta é boa.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>O balanço diz uma coisa. A caixa registradora, outra. Quanto vale uma empresa?</p><!--ABERTURA-->` },
{ id: 'risco', t: 'Que risco merece prêmio?', h: `
<p>No dia a dia, risco é a chance de perder. Em finanças, é o quanto o resultado pode <strong>se afastar do esperado</strong>, para baixo ou para cima. Dois negócios podem render 10% em média, e um deles variar entre 8% e 12%, e o outro, entre −30% e 50%.</p>
<h3>Não pôr todos os ovos na mesma cesta</h3>
<p>Uma sorveteria vai bem no calor. Uma casa de sopas, no frio. Quem tem metade de cada dorme melhor: quando uma vai mal, a outra compensa. É a <strong>carteira</strong> que importa, e não cada negócio isolado. A <strong>diversificação</strong> funciona sempre que os resultados <strong>não andam juntos</strong>. A medida disso é a <strong>correlação</strong>: perto de 1, sobem e caem juntos, e juntar os dois quase não ajuda. Perto de zero, já ajuda bastante. Perto de −1, um compensa o outro.</p>
<table><thead><tr><th>Tipo de risco</th><th>Exemplo</th><th>Diversificar ajuda?</th></tr></thead><tbody>
<tr><td><strong>Específico</strong></td><td>O cozinheiro pede demissão; a loja alaga</td><td>Sim: dilui-se entre muitos</td></tr>
<tr><td><strong>Sistemático</strong></td><td>Uma recessão; os juros sobem</td><td>Não: atinge quase todos</td></tr></tbody></table>
<p>Daí vem uma ideia central: quem investe só deveria receber um prêmio pelo risco que <strong>não</strong> consegue diluir. É a base do modelo CAPM. Nele, a letra <strong>beta</strong> mede quanto um investimento costuma acompanhar os movimentos do mercado: beta 1 anda junto; acima de 1, exagera; abaixo, suaviza.</p>
<p>O dono de uma única padaria vive o contrário disso. Seu dinheiro, seu emprego e seu tempo estão na mesma cesta. Para ele, o risco específico pesa muito.</p>
<p class="pense"><strong>Pense:</strong> se o setor em que você trabalha entrasse em crise, o que mais na sua vida seria atingido ao mesmo tempo?</p>` },
{ id: 'comparar', t: 'Valor por comparação', h: `
<p>Como se avalia um terreno? Olha-se o preço do metro quadrado de terrenos parecidos e multiplica-se pela área. Com empresas, faz-se algo semelhante, com um <strong>múltiplo</strong>:</p>
<div class="conta"><p>Valor da empresa = resultado anual × múltiplo de empresas parecidas</p></div>
<p>O resultado mais usado é o <strong>Ebitda</strong>, também chamado Lajida: o lucro antes de juros, impostos, depreciação e amortização. Se três academias foram vendidas por 4, 4,5 e 5 vezes o seu Ebitda, uma quarta, com Ebitda de R$ 180 mil, valeria perto de 4,5 × 180 = R$ 810 mil.</p>
<h3>Três cuidados</h3>
<ul>
<li><strong>Parecidas em quê?</strong> Tamanho, crescimento, cidade e risco mudam o múltiplo.</li>
<li><strong>Cuidado com os extremos.</strong> Uma venda por 12 vezes puxa a média. Use a mediana, como na 2.4.</li>
<li><strong>Todos podem estar errados.</strong> Se o setor está em euforia, o múltiplo carrega a euforia.</li></ul>
<h3>O valor dos livros</h3>
<p>Somar os bens e subtrair as dívidas é rápido e serve para empresas que vão <strong>fechar</strong> ou que vivem do que possuem, como as de imóveis. Para as outras, esquece quase tudo: a clientela, a equipe, o ponto. E pode exagerar: uma fábrica de fitas cassete também tem máquinas no balanço.</p>` },
{ id: 'futuro', t: 'Valor pelo futuro', h: `
<p>O <strong>fluxo de caixa descontado</strong> faz com a empresa o que o VPL faz com um projeto: projeta o caixa livre e o traz para hoje. A diferença é que a empresa <strong>não tem data para acabar</strong>.</p>
<p>A solução é dividir o tempo em dois. Nos primeiros anos, projeta-se ano a ano. Depois disso, supõe-se que o caixa cresça a um ritmo constante, para sempre. É uma <strong>perpetuidade</strong>, e o valor dela cabe em uma linha:</p>
<div class="conta"><p>Valor = caixa do próximo ano ÷ (taxa − crescimento)</p></div>
<p>Com caixa de R$ 120 mil, taxa de 18% e crescimento de 3%: 120 ÷ 0,15 = <strong>R$ 800 mil</strong>.</p>
<h3>Três cuidados antes de usar</h3>
<ul>
<li><strong>Projete primeiro o que consegue enxergar.</strong> Se o caixa ainda vai mudar muito, estime ano a ano, em geral de 5 a 10 anos, e só depois use a perpetuidade. Como ela começa lá na frente, traga-a também para hoje.</li>
<li><strong>Reponha o que se gasta.</strong> Uma máquina não dura para sempre. Quem projeta um caixa eterno precisa descontar, todo ano, pelo menos o equivalente à depreciação para trocá-la.</li>
<li><strong>Some o que está fora do negócio.</strong> Um terreno sem uso ou um dinheiro que sobra no banco não aparecem no caixa projetado. São <strong>ativos não operacionais</strong> e entram à parte.</li></ul>
<h3>De quem é esse valor?</h3>
<p>De todos os que financiam a empresa. Os credores recebem primeiro:</p>
<div class="conta"><p>Valor dos sócios = valor da empresa − dívidas</p></div>
<h3>Uma fórmula pequena e perigosa</h3>
<p>Olhe o divisor. Se o crescimento passa de 3% para 8%, ele cai de 15 para 10, e o valor salta 50%. Quem quer um preço alto não precisa mentir sobre o caixa. Basta ser otimista com o "para sempre". E nenhum negócio cresce para sempre mais do que a economia inteira: acabaria maior do que ela.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>A academia de Lívia, vista por três caminhos. Valores em milhares de reais, criados para o exemplo.</p>
<table><thead><tr><th>Caminho</th><th>Conta</th><th>Empresa</th><th>Dívidas</th><th>Parte de Lívia</th></tr></thead><tbody>
<tr><td>Livros</td><td>Bens registrados</td><td>500</td><td>−200</td><td>300</td></tr>
<tr><td>Comparação</td><td>180 × 4,5</td><td>810</td><td>−200</td><td>610</td></tr>
<tr><td>Futuro</td><td>120 ÷ (0,18 − 0,03)</td><td>800</td><td>−200</td><td><strong>600</strong></td></tr></tbody></table>
<p>Agora, o quanto o terceiro caminho depende das suposições:</p>
<figure><svg viewBox="0 0 520 230" class="graf" role="img" aria-label="Valor da empresa: 500 nos livros; 667 com taxa de 18% e crescimento zero; 706 com taxa de 20%; 800 no caso base; 923 com crescimento de 5%.">
<path class="eixo" d="M210 10V214"/><path class="l2" style="stroke-width:22" d="M210 30H360"/><path class="l1" style="stroke-width:22" d="M210 74H410M210 118H422M210 162H450M210 206H487"/>
<text x="200" y="35" text-anchor="end">Livros</text><text x="200" y="79" text-anchor="end">Sem crescimento</text><text x="200" y="123" text-anchor="end">Taxa de 20%</text><text x="200" y="167" text-anchor="end">Base: 18% e 3%</text><text x="200" y="211" text-anchor="end">Crescimento de 5%</text>
<text class="t2" x="368" y="35">500</text><text x="418" y="79">667</text><text x="430" y="123">706</text><text class="t1" x="458" y="167">800</text><text x="495" y="211">923</text></svg><figcaption>Valor da empresa, em milhares de reais. Duas suposições, uma diferença de quase 260.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>A oferta de R$ 300 mil é boa?</strong> É a parte dela segundo os livros. Os outros dois caminhos sugerem cerca do dobro.</li>
<li><strong>Então vale R$ 600 mil?</strong> Vale algo em uma faixa. Com as dívidas descontadas, ela vai de uns R$ 470 mil a uns R$ 720 mil. Um só número esconderia isso.</li>
<li><strong>Os dois caminhos concordam. É uma prova?</strong> É um bom sinal, e só. Os múltiplos também nascem do que outros compradores supuseram sobre o futuro.</li>
<li><strong>O que o comprador perguntaria?</strong> Se os R$ 120 mil continuam sem Lívia. Se os alunos vêm por causa dela, uma parte do valor vai embora com ela.</li>
<li><strong>Valor é preço?</strong> Não. A estimativa prepara a conversa. O preço sai da negociação, da alternativa de cada um e da pressa, como na 7.4.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Toda avaliação tem um dono.</strong> Quem vende e quem compra chegam a números diferentes com a mesma fórmula. Pergunte quem pagou pelo laudo.</li>
<li><strong>Em uma crise, tudo anda junto.</strong> Investimentos que pareciam independentes podem cair no mesmo dia, justo quando a diversificação mais faria falta.</li>
<li><strong>O Ebitda não é caixa.</strong> Ele ignora impostos, máquinas a trocar e capital de giro.</li>
<li><strong>Esta unidade ensina conceitos,</strong> e não recomenda investimentos. Para comprar, vender ou investir de verdade, procure um profissional habilitado.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Esquecer as dívidas e chamar o valor da empresa de "minha parte".</li>
<li>Supor um crescimento eterno alto.</li>
<li>Copiar o múltiplo de uma gigante para uma loja de bairro.</li>
<li>Ter dez investimentos no mesmo setor e achar que diversificou.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: que risco a diversificação não elimina? O que falta ao valor dos livros? Por que a perpetuidade é perigosa?</p>
<details><summary>Conferir</summary><ul>
<li>O sistemático, que atinge quase todos ao mesmo tempo.</li>
<li>O futuro: clientes, equipe e tudo o que ainda vai gerar caixa.</li>
<li>Porque uma pequena mudança na taxa ou no crescimento muda muito o valor.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Estatística (2.4):</strong> variação, média e mediana.</li>
<li><strong>Opções de crescimento (6.3):</strong> comprar uma empresa em vez de construir.</li>
<li><strong>Quanto custa o dinheiro (4.7):</strong> de onde sai a taxa.</li>
<li><strong>Negociação (7.4):</strong> da estimativa ao acordo.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>BRUNI, Adriano Leal. <em>Administração Financeira de Empresas no Brasil</em>. Material didático em elaboração, versão 2026.1. Os capítulos 18, 20 e 24 tratam de taxas de desconto, avaliação de empresas e carteiras.</li>
<li>DAHLQUIST, Julie; KNIGHT, Rainford. <em>Principles of Finance</em>. Houston: OpenStax, 2022. Gratuito, em inglês.</li></ul>` }
],
exercicios: [
{ id: '4.6-01', tipo: 'escolha', comp: 'financeiro', secao: 'risco',
  enunciado: 'Quatro investidores dizem que diversificaram. Qual deles reduziu mais o risco?',
  dica: 'Em qual caso uma má notícia para um seria indiferente, ou boa, para o outro?',
  ops: [
    { t: 'O que comprou ações de cinco construtoras de cidades diferentes.', d: 'Uma alta de juros prejudica as cinco ao mesmo tempo.', c: 'Ele teria cinco nomes na lista e um só problema.' },
    { t: 'O que tem uma loja de guarda-chuvas e uma de protetor solar.', forte: 1, d: 'O que prejudica uma favorece a outra. Os resultados andam em sentidos opostos.', c: 'O risco não some: uma recessão atinge as duas. Mas a parte que vinha do clima quase se anula.' },
    { t: 'O que dividiu o dinheiro entre três bancos, no mesmo fundo.', d: 'Mudou o endereço, e não o investimento.', c: 'Os três extratos cairiam juntos, com logotipos diferentes.' },
    { t: 'O que aplicou tudo na empresa em que trabalha há vinte anos.', d: 'Conhecê-la bem não a torna independente do seu salário.', c: 'Se a empresa fechar, ele perde o emprego e a poupança na mesma tarde.' }],
  comp_txt: 'Diversificar não é ter muitas coisas. É ter coisas que não caem juntas.',
  principio: 'Conte os motivos diferentes de perda, e não os investimentos.' },
{ id: '4.6-02', tipo: 'escolha', comp: 'analise', secao: 'comparar',
  enunciado: 'Quatro escolas de idiomas foram vendidas por 4, 4,5, 5 e 14 vezes o Ebitda. O vendedor de uma quinta propõe usar a média, de quase 7. O que responder?',
  dica: 'O que aconteceu com a venda de 14?',
  ops: [
    { t: 'Aceitar, pois a média usa todas as informações disponíveis.', d: 'Usa, e deixa que uma delas mande nas outras três.', c: 'O comprador pagaria por algo que só uma escola tinha.' },
    { t: 'Usar 4, o menor deles, para se proteger de pagar demais.', d: 'Trocar um extremo por outro não é estimar. É escolher o lado da mesa.', c: 'A conversa acabaria antes de começar.' },
    { t: 'Perguntar o que a quarta tinha de especial e olhar a mediana.', forte: 1, d: 'Três vendas se parecem. A de 14 pode ter comprado uma marca, um terreno ou um erro. A mediana, 4,75, representa melhor o grupo.', c: 'Se a quinta escola tiver o mesmo que a quarta, o vendedor poderá mostrar. Senão, 14 é uma história, e não uma referência.' },
    { t: 'Descartar os múltiplos, pois variam demais para serem úteis.', d: 'Três dos quatro variam pouco. O método tem utilidade, com cuidado.', c: 'Sobraria só a fórmula do futuro, também cheia de suposições.' }],
  comp_txt: 'O vendedor escolheu a estatística que lhe convinha. A pergunta certa é sobre a escola, e não sobre a conta.',
  principio: 'Antes de fazer a média, entenda o número que destoa.' },
{ id: '4.6-03', tipo: 'calculo', comp: 'financeiro', secao: 'futuro',
  gera() { const g = sorteia(0, 5), x = [10, 20][sorteia(0, 1)], f = sorteia(3, 15) * 10, e = f * 100 / x; return { g, x, k: g + x, f, d: Math.round(e * sorteia(2, 6) / 10 / 10) * 10 }; },
  enunciado: v => `Uma empresa deve gerar R$ ${v.f} mil de caixa livre no próximo ano. ${v.g ? `Depois disso, o caixa deve crescer ${v.g}% ao ano, para sempre` : 'Depois disso, o caixa deve ficar constante, para sempre'}. A taxa é de ${v.k}% ao ano, e as dívidas somam R$ ${v.d} mil. Quanto vale a parte dos sócios, em milhares de reais?`,
  unidade_resp: 'mil reais', rotulo: 'Sua resposta, em milhares de reais',
  resposta: v => v.f * 100 / v.x - v.d, dica: 'Primeiro, o valor da empresa: caixa ÷ (taxa − crescimento). Quem recebe antes dos sócios?',
  erros: [[v => v.f * 100 / v.x, 'Esse é o valor da empresa toda. Falta descontar as dívidas.'], [v => v.f * 100 / v.x + v.d, 'As dívidas se subtraem: os credores recebem antes.'], [v => Math.round(v.f * 100 / (v.k + v.g + 1) * 100) / 100, 'O crescimento se subtrai da taxa, no divisor.']],
  resolucao: v => { const e = v.f * 100 / v.x; return `Empresa: ${v.f} ÷ (${v.k}% − ${v.g}%) = ${v.f} ÷ ${(v.x / 100).toLocaleString('pt-BR')} = ${e.toLocaleString('pt-BR')} mil. Menos as dívidas: <strong>${(e - v.d).toLocaleString('pt-BR')} mil</strong>. Se o crescimento fosse 2 pontos maior, a empresa valeria ${Math.round(v.f * 100 / (v.x - 2)).toLocaleString('pt-BR')} mil. Dois pontos no "para sempre" valem ${Math.round(v.f * 100 / (v.x - 2) - e).toLocaleString('pt-BR')} mil.`; },
  principio: 'Antes de discutir o preço, descubra que crescimento está escondido nele.' },
{ id: '4.6-04', tipo: 'escolha', comp: 'estrategia', secao: 'futuro',
  enunciado: 'Um consultor avalia uma rede de lavanderias em R$ 50 milhões. A conta supõe que o caixa crescerá 12% ao ano, para sempre, com taxa de 15%. A economia do país cresce cerca de 6% ao ano, já com a inflação. Qual é a crítica mais séria?',
  dica: 'O que acontece com a lavanderia em cem anos?',
  ops: [
    { t: 'A taxa de 15% é alta demais para um negócio tão simples.', d: 'Pode ser discutida. Uma taxa menor aumentaria ainda mais o exagero.', c: 'O valor iria para o infinito quando a taxa chegasse perto de 12%.' },
    { t: 'Faltou comparar com o valor registrado no balanço da rede.', d: 'É útil como referência. Não corrige a suposição que manda no resultado.', c: 'Haveria dois números, e o absurdo continuaria em um deles.' },
    { t: 'O consultor deveria ter usado o lucro, e não o caixa livre.', d: 'O caixa é a escolha certa. O problema está no "para sempre".', c: 'A base pioraria, e o crescimento impossível ficaria.' },
    { t: 'Nada cresce para sempre o dobro da economia em que vive.', forte: 1, d: 'Um dia, a rede seria maior do que o país. O crescimento alto pode durar alguns anos, e não a eternidade.', c: 'O caminho é projetar os primeiros anos com 12%, se houver motivo, e depois usar um ritmo modesto. O valor cairá muito, e essa queda mostra o quanto do preço era esperança.' }],
  comp_txt: 'Com 12% contra 15%, o divisor é de só 3. Cada ponto de otimismo vale milhões.',
  principio: 'Leve a suposição ao extremo. Se ficar absurda, ela já era exagerada.' },
{ id: '4.6-05', tipo: 'escolha', comp: 'analise', secao: 'risco',
  enunciado: 'Um investidor exige um retorno enorme para comprar 1% de um restaurante, "porque o cozinheiro pode ir embora". Ele tem outros 200 investimentos, em setores diversos. Um sócio que pôs tudo no restaurante exige o mesmo. Quem tem a melhor justificativa?',
  dica: 'Para quem a saída do cozinheiro seria um desastre?',
  ops: [
    { t: 'O investidor, pois tem mais experiência em avaliar riscos.', d: 'Pela experiência, ele deveria saber que esse risco se dilui nos outros 199.', c: 'Ele perderia bons negócios cobrando por um susto que mal sentiria.' },
    { t: 'O sócio, pois não tem com que compensar uma perda.', forte: 1, d: 'Para ele, o risco específico é o risco todo. Para o investidor, é 1 em 200.', c: 'É por isso que o mesmo negócio pode valer mais para quem é diversificado. E que o dono de um só negócio faz bem em guardar algo fora dele.' },
    { t: 'Os dois, já que o risco do restaurante é o mesmo para ambos.', d: 'O do restaurante é. O que ele faz com a vida de cada um, não.', c: 'O preço ignoraria a diferença que mais importa.' },
    { t: 'Nenhum, pois cozinheiros podem ser substituídos facilmente.', d: 'Às vezes não podem. E a pergunta é sobre quem sofre se não puderem.', c: 'O sócio aceitaria pouco por um risco que carrega sozinho.' }],
  comp_txt: 'O risco não está só no restaurante. Está na relação dele com o resto do que cada um possui.',
  principio: 'Pergunte o risco de quê, e também o risco para quem.' },
{ id: '4.6-06', tipo: 'ordem', comp: 'financeiro', secao: 'futuro',
  enunciado: 'Você vai estimar o valor de uma clínica para uma negociação. Coloque os passos na ordem mais sensata.',
  dica: 'Entenda, projete, compare e só então fale em preço.',
  itens: [['Entender de onde vem o caixa e o que o ameaça.', 'Sem isso, os números não têm história.'], ['Projetar o caixa livre dos próximos anos.', 'É a parte que dá para discutir com fatos.'], ['Trazer para hoje, com um crescimento modesto no fim.', 'Dá o valor da empresa toda.'], ['Descontar as dívidas e comparar com vendas parecidas.', 'Mostra a parte dos sócios e se ela faz sentido.'], ['Variar as suposições e negociar com uma faixa.', 'Um número só finge uma certeza que não existe.']],
  principio: 'Entenda, projete, desconte, compare e negocie com uma faixa.' },
{ id: '4.6-07', tipo: 'calculo', comp: 'financeiro', secao: 'comparar',
  gera() { const b = sorteia(4, 7), a = b - sorteia(1, 2), c = b + sorteia(3, 7), e = sorteia(2, 12) * 30; return { m: [[a, c, b], [c, a, b], [b, c, a]][sorteia(0, 2)], b, s: a + b + c, e, d: sorteia(1, 3) * 30 }; },
  enunciado: v => `Três empresas parecidas foram vendidas por ${v.m[0]}, ${v.m[1]} e ${v.m[2]} vezes o Ebitda. Uma quarta tem Ebitda de R$ ${v.e} mil e dívidas de R$ ${v.d} mil. Usando a mediana dos múltiplos, quanto vale a parte dos sócios, em milhares de reais?`,
  unidade_resp: 'mil reais', rotulo: 'Sua resposta, em milhares de reais',
  resposta: v => v.b * v.e - v.d, dica: 'Coloque os múltiplos em ordem e escolha o do meio. Depois, lembre-se dos credores.',
  erros: [[v => Math.round(v.s / 3 * v.e * 100) / 100 - v.d, 'Você usou a média. O maior múltiplo a puxou para cima.'], [v => v.b * v.e, 'Esse é o valor da empresa toda. Desconte as dívidas.'], [v => v.b * (v.e - v.d), 'As dívidas se descontam do valor, e não do Ebitda.']],
  resolucao: v => `Em ordem: ${[...v.m].sort((a, b) => a - b).join(', ')}. Mediana: ${v.b}. Empresa: ${v.b} × ${v.e} = ${(v.b * v.e).toLocaleString('pt-BR')} mil. Menos ${v.d}: <strong>${(v.b * v.e - v.d).toLocaleString('pt-BR')} mil</strong>. Com a média, o valor da empresa subiria para ${Math.round(v.s / 3 * v.e).toLocaleString('pt-BR')} mil. A diferença vem de uma única venda.`,
  principio: 'O múltiplo do meio representa o grupo. O mais alto representa uma exceção.' },
{ id: '4.6-08', tipo: 'escolha', comp: 'estrategia', secao: 'comparar',
  enunciado: 'Uma gráfica antiga tem R$ 2 milhões em máquinas no balanço e perde dinheiro há cinco anos. O dono pede R$ 2 milhões: "É o que está nos livros". Um avaliador consultou o mercado: as máquinas usadas valem R$ 300 mil. Qual é a melhor leitura?',
  dica: 'O que alguém ganharia comprando a gráfica?',
  ops: [
    { t: 'Ela vale perto do que as máquinas renderiam, se for fechada.', forte: 1, d: 'Sem caixa futuro, resta vender as partes. O livro registra o preço de compra, menos o desgaste, e não o que pagam hoje.', c: 'Do valor ainda saem as dívidas e os custos de encerrar. A exceção seria um comprador que saiba fazê-la lucrar. Aí, o valor vem do plano dele, e não das máquinas.' },
    { t: 'Ela vale R$ 2 milhões, pois a contabilidade segue regras.', d: 'Segue, e nenhuma dessas regras promete um comprador.', c: 'O dono esperaria anos por alguém que nunca viria.' },
    { t: 'Ela não vale nada, já que perde dinheiro há cinco anos.', d: 'As máquinas ainda têm um preço, e talvez o imóvel e a clientela também.', c: 'Ele entregaria de graça o que renderia R$ 300 mil.' },
    { t: 'Ela vale a média dos dois números, R$ 1,15 milhão.', d: 'Dividir a diferença não cria um comprador nem corrige um dos lados.', c: 'O preço seria uma cortesia, e não uma estimativa.' }],
  comp_txt: 'O livro olha para trás, e o mercado, para agora. O futuro, aqui, não oferece nada.',
  principio: 'Os bens valem pelo que rendem em uso ou pelo que rendem vendidos. O maior dos dois.' },
{ id: '4.6-09', tipo: 'escolha', comp: 'financeiro', secao: 'limites',
  enunciado: 'Um empresário comemora: "Vendi a empresa por 6 vezes o Ebitda: R$ 6 milhões!". O contrato diz: R$ 2 milhões agora, R$ 2 milhões se a meta do ano for atingida, e R$ 2 milhões em cinco anos. As dívidas, de R$ 1,5 milhão, ficam com ele. O que ele recebeu?',
  dica: 'O que é certo, o que é possível e o que é distante?',
  ops: [
    { t: 'R$ 6 milhões, pois é o valor assinado pelas duas partes.', d: 'O número está lá. Um terço depende de uma meta, e outro, de cinco anos.', c: 'Ele compraria uma casa com um dinheiro que talvez não venha.' },
    { t: 'R$ 4,5 milhões, que é o preço menos as dívidas da empresa.', d: 'Descontou as dívidas e tratou como certo o que é possível.', c: 'A surpresa seria menor, e ainda seria uma surpresa.' },
    { t: 'R$ 500 mil certos, mais duas promessas de valor incerto.', forte: 1, d: '2 − 1,5 = 0,5 hoje. O resto vale menos: a parte de cinco anos pelo tempo e pelo risco, e a da meta, pela chance de ela falhar.', c: 'Isso não faz do negócio um erro. Mas "6 vezes" compara um preço à vista com um que não é. Quem agora controla se a meta será atingida é o comprador.' },
    { t: 'R$ 2 milhões, pois só o que é pago agora tem algum valor.', d: 'As promessas valem menos do que o seu rosto, e mais do que zero. E faltaram as dívidas.', c: 'Ele não negociaria as garantias que poderiam proteger os outros quatro.' }],
  comp_txt: 'A manchete é um múltiplo. O que se deposita é um contrato.',
  principio: 'Leia quando, se e depois de quem. O preço vem por último.' },
{ id: '4.6-10', tipo: 'escrita', comp: 'financeiro', secao: 'futuro',
  enunciado: 'Escolha um pequeno negócio que você conhece. Estime o seu valor por dois caminhos diferentes, com números aproximados. Explique por que os resultados diferem, diga que suposição mais pesa e o que você perguntaria ao dono antes de confiar em qualquer um deles.',
  referencia: 'Exemplo: a banca de revistas e café da esquina. Pelos bens: balcão, freezer e máquina de café, uns R$ 25 mil usados. Sem dívidas, que eu saiba. Pelo futuro: vi cerca de 90 clientes em um dia; a R$ 9 cada, 26 dias por mês, dá uns R$ 21 mil de vendas. Se sobrarem 15% depois de tudo, inclusive um salário para o dono, são R$ 3,1 mil por mês, ou R$ 38 mil por ano. Com taxa de 25%, porque é um negócio de uma pessoa só, e sem crescimento: 38 ÷ 0,25 = R$ 152 mil. A diferença de seis vezes é o ponto e a freguesia, que não estão no balcão. A suposição que mais pesa são os 15%: com 8%, o valor cai para uns R$ 80 mil. Perguntaria: a licença da banca passa para outra pessoa? Se não passar, tudo isso vale R$ 25 mil. Uma pergunta pode valer mais do que a fórmula.',
  criterios: ['Usou dois caminhos realmente diferentes.', 'Mostrou de onde veio cada número.', 'Explicou a diferença entre os resultados.', 'Testou a suposição mais importante.', 'Fez uma pergunta que poderia mudar tudo.'],
  principio: 'Avaliar é descobrir em que é preciso acreditar para aceitar um preço.' },
{ id: '4.6-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'risco', unidade_resp: 'mil reais', rotulo: 'Sua resposta, em milhares de reais',
  gera() { let v; do v = { a: sorteia(10, 20) * 2, b: -sorteia(1, 8) * 2, c: sorteia(1, 6) * 2, d: sorteia(8, 16) * 2 }; while (v.a + v.c === v.b + v.d || Math.min(v.a + v.c, v.b + v.d) / 2 <= 0 || Math.min(v.a + v.c, v.b + v.d) / 2 === v.c); return v; },
  enunciado: v => `Investir R$ 100 mil em uma sorveteria rende R$ ${v.a} mil em um ano quente e ${v.b < 0 ? `perde R$ ${-v.b}` : `rende R$ ${v.b}`} mil em um ano frio. Em uma casa de sopas, rende R$ ${v.c} mil no ano quente e R$ ${v.d} mil no frio. Quem dividir os R$ 100 mil, metade em cada uma, ganhará quanto no pior dos dois anos?`,
  resposta: v => Math.min(v.a + v.c, v.b + v.d) / 2, dica: 'Calcule o resultado da carteira no ano quente e no frio. Cada negócio recebe metade do dinheiro.',
  erros: [[v => Math.max(v.a + v.c, v.b + v.d) / 2, 'Esse é o melhor dos dois anos.'], [v => Math.min(v.a + v.c, v.b + v.d), 'Cada negócio recebeu só metade do dinheiro.'], [v => v.b, 'Esse é o pior ano de quem pôs tudo na sorveteria.']],
  resolucao: v => { const q = (v.a + v.c) / 2, f = (v.b + v.d) / 2; return `Ano quente: metade de ${v.a} mais metade de ${v.c} = ${q.toLocaleString('pt-BR')}. Ano frio: metade de ${String(v.b).replace('-', '−')} mais metade de ${v.d} = ${f.toLocaleString('pt-BR')}. O pior é <strong>${Math.min(q, f).toLocaleString('pt-BR')} mil</strong>. Só na sorveteria, o pior ano perderia ${-v.b} mil. O preço da calma: em um ano quente, a carteira ganha ${q.toLocaleString('pt-BR')}, e não ${v.a}.`; },
  principio: 'Diversificar troca os melhores anos por menos noites sem dormir.' },
{ id: '4.6-O2', oraculo: 1, liga: ['4.2', '4.6'], tipo: 'escolha', comp: 'financeiro', secao: 'futuro',
  enunciado: 'Uma empresa vale R$ 10 milhões e deve R$ 8 milhões. A economia piora, e o valor dela cai 10%. O dono, que se julgava dono de R$ 2 milhões, está tranquilo: "Perdi só 10%". O que ele não percebeu?',
  dica: 'As dívidas também caíram 10%?',
  ops: [
    { t: 'Que as dívidas também vão cair, e a perda será ainda menor.', d: 'As dívidas estão no contrato. Não caem porque o negócio vai mal.', c: 'Ele esperaria um alívio que os credores não prometeram.' },
    { t: 'Que a parte dele caiu pela metade: de R$ 2 para R$ 1 milhão.', forte: 1, d: 'A empresa foi a 9, e a dívida ficou em 8. Quem recebe por último absorve toda a queda.', c: 'Mais 10% de queda, e a parte dele quase some. A mesma alavanca teria dobrado o ganho se a empresa subisse. Por isso, ela deve ser escolhida, e não descoberta.' },
    { t: 'Que a empresa vai falir, pois perdeu valor com tanta dívida.', d: 'Pode acontecer, se faltar caixa para pagar. Uma queda no valor, sozinha, não quebra ninguém.', c: 'Ele venderia às pressas, com o pior preço.' },
    { t: 'Nada: perder 10% do valor significa perder 10% da sua parte.', d: 'Só sem dívidas. Com elas, a mesma queda pesa muito mais.', c: 'O susto viria no dia de vender.' }],
  comp_txt: 'A 4.2 apresenta a alavanca. A 4.6 mostra o que ela faz com o valor de quem está na ponta.',
  principio: 'Quem recebe por último sente primeiro.' },
{ id: '4.6-O3', oraculo: 1, liga: ['1.3', '4.6'], tipo: 'escolha', comp: 'analise', secao: 'limites',
  enunciado: 'Um avaliador contratado pelo vendedor chega a R$ 12 milhões. Outro, contratado pelo comprador, a R$ 5 milhões. Os dois usaram a mesma fórmula e o mesmo caixa atual. O diretor quer "a média, R$ 8,5 milhões, e pronto". O que você proporia?',
  dica: 'Se a fórmula e o caixa são iguais, o que é diferente?',
  ops: [
    { t: 'Contratar um terceiro avaliador e usar o número que ele der.', d: 'Pode ajudar, se for independente. Ainda será mais um conjunto de suposições.', c: 'Haveria três números e a mesma dúvida.' },
    { t: 'Aceitar a média, já que os dois erram para lados opostos.', d: 'Isso supõe que erram na mesma medida. Um deles pode estar quase certo.', c: 'Quem exagerou mais seria premiado.' },
    { t: 'Descartar os dois laudos, pois foram pagos por interessados.', d: 'O interesse pede cuidado, e não o lixo. As suposições deles estão escritas.', c: 'Meses de trabalho iriam embora, junto com as pistas.' },
    { t: 'Pôr as suposições lado a lado e discutir as que mais pesam.', forte: 1, d: 'A diferença está no crescimento, na taxa ou nas margens futuras. Ali há fatos a procurar.', c: 'Talvez dois números expliquem quase tudo. O que continuar incerto pode ir para o contrato: uma parte do preço paga só se o crescimento acontecer.' }],
  comp_txt: 'A 1.3 lembra que se acha o que se procura. A 4.6 mostra em que linha da planilha cada um achou.',
  principio: 'Não discuta o resultado. Discuta as suposições que o produzem.' },
{ id: '4.6-O4', oraculo: 1, liga: ['2.4', '4.6'], tipo: 'escolha', comp: 'analise', secao: 'risco',
  enunciado: 'Um fundo mostra cinco investimentos que, nos últimos seis anos, quase nunca caíram juntos. O folheto diz: "Diversificação total: impossível perder com todos". Que pergunta falta?',
  dica: 'O que houve nesses seis anos? E o que não houve?',
  ops: [
    { t: 'Se a taxa cobrada pelo fundo é menor do que a dos outros.', d: 'É uma boa pergunta para qualquer fundo. Não testa a frase do folheto.', c: 'O investidor pagaria menos por uma promessa falsa.' },
    { t: 'Se seriam melhores dez investimentos, em vez de cinco.', d: 'Mais investimentos ajudam contra o risco específico. O outro continua.', c: 'Haveria dez coisas para cair no mesmo dia.' },
    { t: 'Como se comportaram em uma crise, quando muita coisa cai junto.', forte: 1, d: 'Seis anos calmos mostram a relação em tempos calmos. O risco sistemático aparece nos outros.', c: 'Se não houver uma crise no período, a resposta honesta é "não sabemos". "Impossível" é uma palavra que nenhum histórico autoriza.' },
    { t: 'Qual dos cinco rendeu mais, para investir uma parte maior nele.', d: 'O melhor dos últimos anos não será necessariamente o dos próximos. E concentrar desfaz a diversificação.', c: 'O investidor terminaria com um só, escolhido pelo passado.' }],
  comp_txt: 'A 2.4 pergunta de que período veio a amostra. A 4.6 explica por que esse período importa tanto.',
  principio: 'Uma amostra sem tempestade não informa sobre o telhado.' }
]});
