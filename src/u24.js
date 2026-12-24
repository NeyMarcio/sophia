CONTEUDO.unidades.push({
id: '2.4', titulo: 'Estatística essencial', modulo: 2, revisado: '24/12/2026',
objetivos: ['Escolher entre média e mediana.', 'Explicar por que a variação importa tanto quanto a média.', 'Avaliar se uma amostra permite a conclusão que tiraram dela.'],
abertura: {
  enunciado: 'Sua loja promete entregar em até 40 minutos. A empresa A entrega em 30 minutos, em média. A empresa B, em 34. O preço é igual. Qual você contrataria?',
  ops: [
    { t: 'A empresa A, que é mais rápida em média.', r: 'A média é menor, mas esconde duas entregas de 60 e 80 minutos em cada dez. Para quem prometeu 40, a empresa A quebra a promessa em 20% das vezes.' },
    { t: 'A empresa B, mesmo sendo mais lenta em média.', r: 'Nesses dados, a escolha se confirma: nenhuma das dez entregas passou de 38 minutos. Mas, só com a média, seria um palpite. O bom motivo aparece quando se olha a variação.' },
    { t: 'Pedir os tempos de cada entrega antes de decidir.', r: 'É a resposta mais segura. A média não responde à sua pergunta, que é "quantas vezes passa de 40 minutos?". Para isso, é preciso ver como os tempos se distribuem.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Você tem dois números. Bastam para decidir?</p><!--ABERTURA-->` },
{ id: 'centro', t: 'Média e mediana', h: `
<p>Resumir muitos números em um só é útil e perigoso. As duas formas mais comuns são:</p>
<ul>
<li><strong>Média:</strong> some tudo e divida pela quantidade. Todos os valores influenciam, inclusive os extremos.</li>
<li><strong>Mediana:</strong> coloque em ordem e pegue o valor do meio. Metade fica abaixo, metade acima. Com quantidade par, use a média dos dois centrais.</li></ul>
<p>Em um escritório, nove pessoas ganham R$ 2 mil, e o dono, R$ 42 mil. A média é R$ 6 mil, um salário que ninguém recebe. A mediana é R$ 2 mil, que descreve quase todos.</p>
<h3>Qual usar?</h3>
<p>Depende da pergunta. Para saber como é o <strong>caso típico</strong>, a mediana resiste melhor aos extremos. Para calcular um <strong>total</strong>, como a folha de pagamento, a média é a certa: basta multiplicá-la pelo número de pessoas.</p>
<p>Quando a média e a mediana são muito diferentes, há uma pista: alguns valores estão bem longe dos demais. Vale descobrir quais e por quê.</p>
<p class="pense"><strong>Pense:</strong> em média, as pessoas têm um pouco menos de duas pernas. A conta está certa e não descreve quase ninguém. Que outras médias são assim?</p>` },
{ id: 'variacao', t: 'A variação conta a história', h: `
<p>Veja as dez entregas de cada empresa. Cada ponto é uma entrega:</p>
<figure><svg viewBox="0 0 520 250" class="graf" role="img" aria-label="Tempos de dez entregas. A empresa A tem oito entregas entre 15 e 25 minutos, uma de 60 e uma de 80. A empresa B tem dez entregas entre 30 e 38 minutos. O limite prometido é 40.">
<path class="eixo" d="M50 200H500"/><path class="guia" d="M260 30V200"/><text x="260" y="22" text-anchor="middle">Prometido: 40 min</text>
<g class="p1"><circle cx="122.5" cy="80" r="6"/><circle cx="128.5" cy="80" r="6"/><circle cx="139" cy="80" r="6"/><circle cx="151" cy="80" r="6"/><circle cx="151" cy="66" r="6"/><circle cx="163" cy="80" r="6"/><circle cx="175" cy="80" r="6"/><circle cx="181" cy="66" r="6"/><circle cx="365" cy="80" r="6"/><circle cx="470" cy="80" r="6"/></g>
<g class="p2"><circle cx="207.5" cy="160" r="6"/><circle cx="212.75" cy="146" r="6"/><circle cx="218" cy="160" r="6"/><circle cx="223.25" cy="146" r="6"/><circle cx="228.5" cy="160" r="6"/><circle cx="228.5" cy="132" r="6"/><circle cx="233.75" cy="146" r="6"/><circle cx="239" cy="160" r="6"/><circle cx="244.25" cy="146" r="6"/><circle cx="249.5" cy="160" r="6"/></g>
<text x="8" y="85">A</text><text x="8" y="160">B</text><text x="50" y="222" text-anchor="middle">0</text><text x="155" y="222" text-anchor="middle">20</text><text x="260" y="222" text-anchor="middle">40</text><text x="365" y="222" text-anchor="middle">60</text><text x="470" y="222" text-anchor="middle">80 min</text></svg><figcaption>A empresa A costuma ser mais rápida. A empresa B é mais previsível.</figcaption></figure>
<p>Há formas de medir o quanto os valores se espalham:</p>
<ul>
<li><strong>Amplitude:</strong> o maior menos o menor. Fácil, mas usa só dois valores.</li>
<li><strong>Desvio padrão:</strong> indica a distância típica dos valores até a média. Quanto maior, mais espalhados. Na empresa A, é de quase 21 minutos. Na B, de 2 e meio.</li></ul>
<p>O cálculo do desvio padrão fica para a planilha. O importante é a pergunta que ele responde: <strong>quanto posso confiar que o próximo caso será parecido com a média?</strong></p>
<p>Previsibilidade tem valor. Quem planeja com base em uma entrega estável precisa de menos estoque, menos folga e menos desculpas.</p>` },
{ id: 'amostra', t: 'Da amostra ao todo', h: `
<p>Raramente dá para perguntar a todos. Usamos uma <strong>amostra</strong>, uma parte, para falar da <strong>população</strong>, o todo. Dois problemas podem estragar a conclusão.</p>
<h3>1. A amostra é diferente do todo</h3>
<p>Uma pesquisa sobre o cardápio feita só com quem está almoçando não ouve quem desistiu do restaurante. Aumentar o número de entrevistas não resolve: apenas erra com mais certeza. O melhor remédio é o <strong>sorteio</strong>, que dá a todos uma chance conhecida de participar.</p>
<h3>2. A amostra é pequena</h3>
<p>Mesmo com sorteio, há o acaso. Jogue uma moeda 4 vezes: 3 caras não surpreendem ninguém. Jogue 400: 300 caras indicariam uma moeda estranha. Amostras pequenas variam muito, e é nelas que aparecem os resultados mais extremos.</p>
<p>Por isso, pesquisas informam uma <strong>margem de erro</strong>. Um resultado de 52%, com margem de 3 pontos, é compatível com qualquer valor entre 49% e 55%. A margem cobre só o acaso do sorteio. Não corrige uma amostra mal escolhida nem uma pergunta ruim.</p>
<p>Para reduzir a margem pela metade, é preciso cerca de quatro vezes mais pessoas. Precisão custa caro, e nem toda decisão precisa dela.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>A loja conseguiu os tempos, em minutos, já em ordem:</p>
<div class="conta"><p><strong>A:</strong> 15, 16, 18, 20, 20, 22, 24, 25, 60, 80</p><p><strong>B:</strong> 30, 31, 32, 33, 34, 34, 35, 36, 37, 38</p></div>
<table><thead><tr><th>Medida</th><th>Empresa A</th><th>Empresa B</th></tr></thead><tbody>
<tr><td>Média</td><td>30</td><td>34</td></tr><tr><td>Mediana</td><td>21</td><td>34</td></tr><tr><td>Desvio padrão</td><td>20,7</td><td>2,4</td></tr><tr><td>Acima de 40 minutos</td><td>2 em 10</td><td>0 em 10</td></tr></tbody></table>
<h3>O raciocínio</h3>
<ol>
<li><strong>O que cada medida mostra?</strong> A mediana de A é ótima: metade das entregas leva até 21 minutos. A média já avisa que algo puxa para cima.</li>
<li><strong>Qual é a pergunta da loja?</strong> Não é "quem é mais rápida?", e sim "quem cumpre 40 minutos?". Para essa pergunta, B vence.</li>
<li><strong>E se a promessa fosse outra?</strong> Para uma loja que vende por rapidez e aceita algumas falhas, A poderia ser melhor.</li>
<li><strong>Dez entregas bastam?</strong> São um começo. Os dois atrasos de A podem ter vindo do mesmo temporal. Com 100 entregas, em dias variados, a decisão ficaria mais firme.</li>
<li><strong>Há uma pergunta melhor?</strong> O que houve nas entregas de 60 e 80 minutos? Se a causa tiver solução, A pode se tornar a melhor das duas.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Extremos não são lixo.</strong> Um valor muito diferente pode ser um erro de digitação ou a informação mais importante. Investigue antes de apagar.</li>
<li><strong>Depois do extremo, vem o comum.</strong> Um mês excepcional costuma ser seguido por um mais próximo da média, sem que nada tenha mudado. É a <strong>regressão à média</strong>.</li>
<li><strong>Diferença real pode ser irrelevante.</strong> Com muitos dados, até uma diferença minúscula se confirma. Falta perguntar se ela importa.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Fazer a média das médias de grupos com tamanhos diferentes.</li>
<li>Somar porcentagens calculadas sobre bases diferentes.</li>
<li>Confundir uma amostra grande com uma amostra boa.</li>
<li>Tirar conclusões de um gráfico sem olhar onde o eixo começa.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: quando a mediana é melhor do que a média? Por que duas empresas com médias parecidas podem ser muito diferentes? O que uma amostra grande não corrige?</p>
<details><summary>Conferir</summary><ul>
<li>Quando há valores extremos e queremos descrever o caso típico.</li>
<li>Porque uma pode ser estável e a outra, muito variável.</li>
<li>Uma escolha ruim de quem participa, ou uma pergunta mal feita.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Evidências (1.3):</strong> a estatística ajuda a responder "comparado com o quê?".</li>
<li><strong>Modelos de negócio (1.2):</strong> o uso médio de um plano pode esconder poucos usuários muito intensos.</li>
<li><strong>Pesquisa de mercado (5.1):</strong> como escolher quem ouvir.</li>
<li><strong>Estoques (8.3):</strong> por que a variação obriga a guardar mais.</li>
<li><strong>Indicadores (6.4):</strong> o que uma média esconde em um painel.</li></ul>
<p>Com esta unidade, você completa o Módulo 2.</p>
<h3>Para aprofundar</h3>
<ul>
<li>HOLMES, Alexander; ILLOWSKY, Barbara; DEAN, Susan. <em>Introductory Business Statistics</em>. 2. ed. Houston: OpenStax. Gratuito, em inglês.</li></ul>` }
],
exercicios: [
{ id: '2.4-01', tipo: 'escolha', comp: 'analise', secao: 'centro',
  enunciado: 'Um curso anuncia: "Nossos ex-alunos ganham, em média, R$ 9 mil". Uma candidata quer saber quanto pode esperar ganhar. Qual informação mais a ajudaria?',
  dica: 'Se um único ex-aluno ficou milionário, o que acontece com a média?',
  ops: [
    { t: 'O salário mais alto já alcançado por um ex-aluno do curso.', d: 'Mostra o que é possível, não o que é provável.', c: 'Ela planejaria a vida com base em uma exceção.' },
    { t: 'A mediana dos salários, e quantos ex-alunos responderam.', forte: 1, d: 'A mediana mostra o caso típico, sem ser puxada por poucos salários enormes. O número de respostas revela se só os bem-sucedidos falaram.', c: 'Se a mediana for R$ 3.500 e só 10% responderam, a promessa muda de figura.' },
    { t: 'A média dos últimos cinco anos, em vez de só a do último.', d: 'Mais anos deixam a média mais estável, mas com o mesmo problema: poucos extremos podem dominá-la.', c: 'Ela teria um número mais firme e igualmente enganoso.' },
    { t: 'A média salarial de outros cursos parecidos, para comparar.', d: 'Comparar é bom, mas só se as medidas representarem o caso típico em ambos.', c: 'Os cursos com um ex-aluno milionário pareceriam melhores que os demais.' }],
  comp_txt: 'As outras trocam ou refinam a média. A mais forte escolhe a medida que responde à pergunta e verifica de onde veio.',
  principio: 'Diante de uma média, pergunte se ela descreve alguém.' },
{ id: '2.4-02', tipo: 'calculo', comp: 'operacoes', secao: 'limites', unidade_resp: 'minutos', rotulo: 'Sua resposta, em minutos',
  gera() { return { a: sorteia(4, 9), k: sorteia(2, 5) }; },
  enunciado: v => `Um banco atendeu 30 clientes de manhã, com espera média de ${v.a} minutos. À tarde, atendeu 10, com espera média de ${v.a + 4 * v.k} minutos. Qual foi a espera média do dia?`,
  resposta: v => v.a + v.k, dica: 'A manhã teve três vezes mais clientes. Some os minutos de todos antes de dividir.',
  erros: [[v => v.a + 2 * v.k, 'Você fez a média das duas médias. Como os grupos têm tamanhos diferentes, isso dá peso demais à tarde.'], [v => 2 * v.a + 4 * v.k, 'Você somou as médias. O resultado não representa a espera de ninguém.'], [v => v.a + 3 * v.k, 'Você deu o peso maior à tarde. É a manhã que teve mais clientes.']],
  resolucao: v => { const b = v.a + 4 * v.k; return `Minutos da manhã: 30 × ${v.a} = ${30 * v.a}. Da tarde: 10 × ${b} = ${10 * b}. Total: ${30 * v.a + 10 * b} minutos para 40 clientes. ${30 * v.a + 10 * b} ÷ 40 = <strong>${v.a + v.k} minutos</strong>. Fica mais perto da manhã, onde estava a maioria.`; },
  principio: 'Não faça a média das médias. Volte ao total.' },
{ id: '2.4-03', tipo: 'calculo', comp: 'analise', secao: 'centro',
  gera() { const m = sorteia(20, 30), a = [m - sorteia(6, 9), m - sorteia(2, 5), m, m + sorteia(2, 5), m + sorteia(60, 90)]; return { m, l: [a[1], a[4], a[0], a[2], a[3]] }; },
  enunciado: v => `Cinco compras em uma papelaria foram de: ${v.l.map(reais).join(', ')}. Qual é a mediana?`,
  resposta: v => v.m, dica: 'Primeiro coloque os valores em ordem.',
  erros: [[v => v.l[2], 'Você pegou o valor do meio da lista como ela estava. É preciso ordenar antes.'], [v => v.l.reduce((a, b) => a + b) / 5, 'Você calculou a média. Repare como uma única compra a puxou para cima.'], [v => (Math.max(...v.l) + Math.min(...v.l)) / 2, 'Você achou o meio entre o maior e o menor. A mediana é o valor central da lista ordenada.']],
  resolucao: v => { const o = [...v.l].sort((a, b) => a - b); return `Em ordem: ${o.map(reais).join(', ')}. O valor do meio é <strong>${reais(v.m)}</strong>. A média é ${reais(v.l.reduce((a, b) => a + b) / 5)}, porque a compra de ${reais(o[4])} puxa o resultado. Quatro dos cinco clientes gastaram menos do que a média.`; },
  principio: 'A mediana olha a posição. Um valor extremo pode crescer à vontade sem movê-la.' },
{ id: '2.4-04', tipo: 'escolha', comp: 'mercado', secao: 'amostra',
  enunciado: 'Uma livraria quer saber por que as vendas caíram. Ela entrevista 1.000 pessoas dentro da loja e descobre que 92% estão satisfeitas. O que a pesquisa permite concluir?',
  dica: 'Quem deixou de comprar estava dentro da loja?',
  ops: [
    { t: 'Que a queda não tem relação com a satisfação dos clientes.', d: 'A pesquisa não ouviu quem parou de ir, justamente o grupo que explicaria a queda.', c: 'A livraria descartaria a causa mais provável com base em quem não a representa.' },
    { t: 'Que a livraria vai bem, pois mil respostas são uma amostra grande.', d: 'O tamanho dá precisão sobre quem estava ali, não sobre quem foi embora.', c: 'Um número grande daria confiança a uma resposta para a pergunta errada.' },
    { t: 'Quase nada sobre a queda, pois só ouviu quem ainda vai lá.', forte: 1, d: 'É o viés de sobrevivência, da unidade 1.3, dentro de uma amostra. Os insatisfeitos já saíram.', c: 'Falar com 50 ex-clientes ensinaria mais do que outras mil entrevistas na loja.' },
    { t: 'Que 8% de insatisfeitos explicam a maior parte da queda.', d: 'Esses 8% continuam frequentando a loja. A queda vem de quem não foi contado.', c: 'A livraria corrigiria detalhes para quem ficou, sem saber por que os outros saíram.' }],
  comp_txt: 'A mais forte pergunta quem ficou de fora. As outras tiram conclusões sobre pessoas que não foram ouvidas.',
  principio: 'Uma amostra fala apenas de quem poderia ter sido sorteado para ela.' },
{ id: '2.4-05', tipo: 'escolha', comp: 'analise', secao: 'amostra',
  enunciado: 'Uma rede compara a taxa de reclamações de suas 200 lojas. As dez com menos reclamações são todas pequenas. A diretoria quer copiar o que elas fazem. Antes disso, o que verificar?',
  dica: 'Olhe para o outro extremo da lista. Que tamanho têm as piores?',
  ops: [
    { t: 'Se as dez piores também são pequenas.', forte: 1, d: 'Com poucos clientes, uma única reclamação muda muito a taxa. Lojas pequenas aparecem nos dois extremos por puro acaso.', c: 'Se for assim, o "segredo" das melhores não existe. Comparar vários meses mostraria quais são boas de forma consistente.' },
    { t: 'Se as lojas grandes aceitariam adotar os mesmos hábitos das pequenas.', d: 'É a etapa seguinte, e supõe que os hábitos explicam o resultado.', c: 'A rede gastaria energia convencendo gerentes a copiar uma coincidência.' },
    { t: 'Se os funcionários das lojas pequenas são mais bem treinados.', d: 'É uma hipótese possível, mas primeiro é preciso saber se há algo a explicar.', c: 'Alguma diferença sempre será encontrada, e pareceria a causa.' },
    { t: 'Se os clientes das lojas pequenas têm vergonha de reclamar.', d: 'Também é possível, mas explicaria só um lado da lista.', c: 'Uma boa história sobre os melhores desviaria a atenção dos piores, onde está a pista.' }],
  comp_txt: 'As outras buscam uma causa. A mais forte testa antes se o acaso basta como explicação.',
  principio: 'Grupos pequenos vivem nos extremos, nos dois.' },
{ id: '2.4-06', tipo: 'escolha', comp: 'operacoes', secao: 'variacao',
  enunciado: 'Duas confeitarias vendem 20 bolos por dia, em média. Na primeira, a venda fica entre 18 e 22. Na segunda, entre 5 e 40. Bolo que sobra vai para o lixo. O que essa diferença provoca?',
  dica: 'Quantos bolos cada uma deve fazer de manhã?',
  ops: [
    { t: 'Nada no resultado, pois as duas vendem a mesma quantidade por mês.', d: 'As vendas podem ser iguais, mas as sobras e as faltas, não.', c: 'O dono da segunda não entenderia por que ganha menos vendendo o mesmo.' },
    { t: 'A segunda vai ganhar mais, pois há dias em que vende 40 bolos.', d: 'Só se tiver feito 40 naquele dia. E, para isso, jogaria fora muitos nos outros.', c: 'Preparar-se sempre para o melhor dia é a forma mais rápida de encher o lixo.' },
    { t: 'A segunda deve fazer 20 por dia, que é a média das suas vendas.', d: 'Em muitos dias sobrariam vários, e em outros faltariam vários.', c: 'A média é o centro das vendas, mas quase nunca é a venda de amanhã.' },
    { t: 'A segunda terá mais sobras e faltas, e pagará por isso.', forte: 1, d: 'Com vendas imprevisíveis, qualquer produção erra mais. A variação tem um custo que a média não mostra.', c: 'Encomendas antecipadas, massa congelada ou previsão por dia da semana reduziriam a incerteza ou o seu custo.' }],
  comp_txt: 'A média é igual. Todo o problema está na variação.',
  principio: 'Duas médias iguais podem dar vidas muito diferentes a quem planeja.' },
{ id: '2.4-07', tipo: 'escolha', comp: 'financeiro', secao: 'limites',
  enunciado: 'Uma loja aumentou um preço em 50%. Depois, arrependida, deu 50% de desconto. O gerente diz que o preço voltou ao que era. O que aconteceu?',
  dica: 'Teste com um produto de R$ 100.',
  ops: [
    { t: 'Voltou ao original, pois + 50% e − 50% se anulam.', d: 'Os percentuais têm o mesmo tamanho, mas bases diferentes. O segundo incide sobre um valor maior.', c: 'A loja venderia por meses abaixo do que pretendia.' },
    { t: 'Ficou 25% abaixo do preço original.', forte: 1, d: '100 × 1,5 = 150. 150 × 0,5 = 75. O desconto tirou 50% de 150, não de 100.', c: 'Para voltar a 100, o desconto deveria ser de cerca de 33%. Vale sempre perguntar: porcentagem de quê?' },
    { t: 'Ficou 25% acima, pois o aumento foi aplicado primeiro.', d: 'A ordem não altera o resultado: 100 × 0,5 × 1,5 também dá 75.', c: 'O erro de sinal faria a loja achar que ainda ganha com a mudança.' },
    { t: 'Depende do preço, pois em produtos caros a diferença some.', d: 'Em reais, a diferença cresce com o preço. Em porcentagem, é sempre 25%.', c: 'O cuidado seria abandonado justamente nos itens em que o erro custa mais.' }],
  comp_txt: 'Porcentagens se multiplicam, não se somam, quando incidem uma após a outra.',
  principio: 'Toda porcentagem é "de alguma coisa". Descubra de quê.' },
{ id: '2.4-08', tipo: 'ordem', comp: 'analise', secao: 'demonstracao',
  enunciado: 'Você recebeu uma planilha com os tempos de atendimento de um ano. Coloque os passos da análise na ordem mais sensata.',
  dica: 'Olhar os dados vem antes de resumi-los. E a pergunta vem antes de tudo.',
  itens: [['Definir que pergunta os dados devem responder.', 'Sem pergunta, qualquer número parece interessante.'], ['Descobrir como os dados foram coletados e o que ficou de fora.', 'Uma falha na coleta não se conserta com cálculo.'], ['Olhar os valores em um gráfico, procurando extremos e erros.', 'O gráfico mostra o que a média esconde.'], ['Calcular as medidas que respondem à pergunta.', 'Só agora dá para saber se a média, a mediana ou outra medida serve.'], ['Escrever a conclusão, dizendo também o que não dá para afirmar.', 'Os limites fazem parte da resposta.']],
  principio: 'Pergunte, desconfie, olhe, calcule e conclua, nessa ordem.' },
{ id: '2.4-09', tipo: 'escolha', comp: 'comunicacao', secao: 'amostra',
  enunciado: 'Uma pesquisa por sorteio mostra que 52% preferem a embalagem azul e 48%, a verde. A margem de erro é de 3 pontos. O relatório diz: "A maioria prefere a azul". Como você reescreveria?',
  dica: 'Entre que valores pode estar a preferência real pela azul?',
  ops: [
    { t: '"A azul vence por 4 pontos, uma vantagem pequena, mas confirmada."', d: 'A vantagem é pequena e não está confirmada: o valor real pode estar abaixo de 50%.', c: 'A empresa poderia trocar toda a produção por uma preferência que talvez não exista.' },
    { t: '"A pesquisa não serve, e é preciso começar tudo de novo."', d: 'Ela serve: mostra que não há preferência forte por nenhuma das duas.', c: 'Jogar fora esse resultado ignoraria uma informação útil para decidir.' },
    { t: '"As duas estão próximas demais para apontar uma preferida."', forte: 1, d: 'A preferência pela azul pode estar entre 49% e 55%. Os dados combinam com uma leve vantagem e também com um empate.', c: 'Se nenhuma é claramente preferida, a escolha pode considerar outros critérios, como custo e impacto ambiental.' },
    { t: '"Exatamente 52% da população prefere a embalagem azul."', d: 'O valor de 52% é o da amostra. O da população é estimado, com incerteza.', c: 'A palavra "exatamente" daria ao leitor uma segurança que a pesquisa não oferece.' }],
  comp_txt: 'A mais forte diz o que os dados permitem, sem exagerar a certeza nem descartar a informação.',
  principio: 'Relatar a incerteza não enfraquece a conclusão. Torna-a honesta.' },
{ id: '2.4-10', tipo: 'escrita', comp: 'comunicacao', secao: 'limites',
  enunciado: 'Encontre um número em uma notícia ou propaganda. Escreva três perguntas que você faria antes de acreditar nele e explique o que mudaria conforme a resposta.',
  referencia: 'Exemplo: um creme dental diz que "9 em cada 10 dentistas recomendam". Primeira pergunta: quantos dentistas foram ouvidos? Se foram dez, um só já mudaria tudo. Segunda: recomendam essa marca ou podiam indicar várias? Se podiam indicar várias, a frase vale também para os concorrentes. Terceira: como foram escolhidos? Se receberam amostras grátis, podem não representar os demais. Se foram mil, sorteados, e só podiam indicar uma marca, eu acreditaria bem mais.',
  criterios: ['Citou um número concreto.', 'Perguntou sobre a origem: quem, quantos ou como.', 'Perguntou "comparado com o quê?" ou "porcentagem de quê?".', 'Explicou o que mudaria com cada resposta.', 'Disse o que faria você acreditar no número.'],
  principio: 'Desconfiar bem é saber dizer o que convenceria você.' },
{ id: '2.4-O1', oraculo: 1, liga: ['1.3', '2.4'], tipo: 'escolha', comp: 'pessoas', secao: 'limites',
  enunciado: 'Os dez vendedores com pior resultado em março fizeram um treinamento. Em abril, nove deles melhoraram. A consultoria pede para treinar todos. Que explicação alternativa precisa ser descartada?',
  dica: 'O que aconteceria em abril com os dez piores de março se ninguém fizesse nada?',
  ops: [
    { t: 'Os vendedores se esforçaram mais por medo de serem demitidos.', d: 'É possível e merece atenção. Mas há uma explicação que não depende de nenhuma mudança de comportamento.', c: 'Mesmo sem medo e sem treinamento, a maioria provavelmente melhoraria.' },
    { t: 'Eles melhorariam de qualquer forma, por terem sido escolhidos no pior mês.', forte: 1, d: 'É a regressão à média. Parte do mau março foi azar, e o azar não costuma se repetir.', c: 'O teste justo sorteia metade dos piores para o treinamento e compara as duas metades em abril.' },
    { t: 'O treinamento foi bom, mas o décimo vendedor não prestou atenção.', d: 'Já supõe que o treinamento funcionou, que é justamente o que está em dúvida.', c: 'A discussão passaria para o único que não melhorou, e a questão principal ficaria sem resposta.' },
    { t: 'Abril é sempre um mês melhor do que março para as vendas.', d: 'Boa suspeita: a estação pode ajudar. Bastaria ver se os outros vendedores também subiram.', c: 'Mesmo que abril seja igual a março para a equipe, os dez piores ainda tenderiam a subir.' }],
  comp_txt: 'A unidade 1.3 pede um grupo de comparação. A 2.4 explica por que ele é indispensável quando se escolhem os extremos.',
  principio: 'Quem está no fundo do poço costuma subir. Verifique se foi a sua corda.' },
{ id: '2.4-O2', oraculo: 1, tipo: 'calculo', comp: 'analise', secao: 'amostra', unidade_resp: 'compras', rotulo: 'Sua resposta, em número de compras',
  gera() { return { f: sorteia(1, 5) * 100 }; },
  enunciado: v => `Uma loja virtual tem 10.000 compras por mês, das quais ${v.f} são fraudes. Seu sistema de alerta identifica 90% das fraudes, mas também dispara, por engano, em 5% das compras honestas. Quantas compras honestas recebem alerta por mês?`,
  resposta: v => (10000 - v.f) * .05, dica: 'Quantas compras são honestas? O erro de 5% incide só sobre elas.',
  erros: [[v => 500, 'Você calculou 5% de todas as compras. O engano só pode ocorrer nas honestas.'], [v => v.f * .1, 'Essas são as fraudes que escapam do alerta. A pergunta é sobre compras honestas.'], [v => v.f * .9, 'Esses são os alertas corretos, sobre fraudes de verdade.']],
  resolucao: v => { const h = 10000 - v.f, e = h * .05, c = v.f * .9; return `Honestas: 10.000 − ${v.f} = ${h.toLocaleString('pt-BR')}. Alertas por engano: 5% de ${h.toLocaleString('pt-BR')} = <strong>${e} compras</strong>. Alertas corretos: 90% de ${v.f} = ${c}. Portanto, de ${e + c} alertas, só ${Math.round(c / (e + c) * 100)}% são fraudes de verdade. Bloquear todos sem conferir puniria muitos clientes honestos.`; },
  principio: 'Quando algo é raro, até um bom alarme se engana na maior parte das vezes em que toca.' },
{ id: '2.4-O3', oraculo: 1, tipo: 'escolha', comp: 'comunicacao', secao: 'limites',
  enunciado: 'Um gráfico de colunas mostra a satisfação dos clientes: 96% no ano passado e 98% neste ano. A coluna nova parece ter o triplo da altura da antiga. O eixo vertical começa em 95%. O que fazer com o gráfico?',
  dica: 'Quanto a satisfação mudou de verdade? E quanto parece ter mudado?',
  ops: [
    { t: 'Usar assim, pois todos os números mostrados são verdadeiros.', d: 'Os números estão certos, mas a altura das colunas conta outra história. Em colunas, o olho compara tamanhos.', c: 'Quem olhar rápido sairá com uma ideia falsa, sem que ninguém tenha escrito uma mentira.' },
    { t: 'Trocar por um texto, pois gráficos sempre distorcem os dados.', d: 'Um gráfico bem feito mostra o que uma tabela esconde. O problema é este, não todos.', c: 'Você perderia uma ferramenta útil por causa de um uso ruim.' },
    { t: 'Começar o eixo em 50%, como um meio-termo entre os dois.', d: 'Reduz a distorção, mas não a elimina: as alturas ainda não seriam proporcionais.', c: 'O leitor continuaria comparando tamanhos que não correspondem aos valores.' },
    { t: 'Começar o eixo em zero, ou usar pontos com o eixo bem indicado.', forte: 1, d: 'Em colunas, a altura representa o valor, então a base deve ser zero. Com pontos, uma faixa menor é aceitável, se estiver clara.', c: 'A diferença de 2 pontos aparecerá pequena, porque é. Se ela for importante, explique o motivo no texto.' }],
  comp_txt: 'A mais forte corrige a causa da distorção e ainda oferece uma forma honesta de mostrar variações pequenas.',
  principio: 'Um gráfico pode enganar sem conter um único número falso.' },
{ id: '2.4-O4', oraculo: 1, liga: ['1.2', '2.4'], tipo: 'escolha', comp: 'estrategia', secao: 'centro',
  enunciado: 'Um clube de ferramentas cobra R$ 40 por mês. Cada empréstimo custa R$ 10 ao clube. Os membros fazem, em média, 4 empréstimos por mês, mas a mediana é 1. O clube apenas empata. O que os dois números, juntos, sugerem?',
  dica: 'Se metade faz no máximo um empréstimo, quem puxa a média para 4?',
  ops: [
    { t: 'Que poucos membros usam muito, e os demais pagam por eles.', forte: 1, d: 'Quem faz 1 empréstimo deixa R$ 30 para o clube. Quem faz 15 custa R$ 110 a mais do que paga.', c: 'Um limite incluído no plano, com cobrança acima dele, atacaria a causa. Aumentar a mensalidade afastaria justamente quem sustenta o clube.' },
    { t: 'Que a mensalidade está baixa e deve subir para todos.', d: 'Subir melhora a conta de cada um, mas pesa mais para quem quase não usa.', c: 'Os membros de 1 empréstimo sairiam primeiro, e a média de uso subiria ainda mais.' },
    { t: 'Que um dos dois números foi calculado de forma errada.', d: 'Média e mediana diferentes são comuns. Indicam valores extremos, não erro.', c: 'O clube refaria a conta e deixaria de ouvir o que ela já dizia.' },
    { t: 'Que o clube deve incentivar todos a usar mais as ferramentas.', d: 'Mais uso pode aumentar a satisfação, mas cada empréstimo custa R$ 10 e não traz receita.', c: 'Se todos chegassem à média, o clube continuaria empatando. Acima dela, teria prejuízo.' }],
  comp_txt: 'O risco da assinatura, visto na unidade 1.2, está no uso. A diferença entre média e mediana mostra onde ele se concentra.',
  principio: 'Quando a média e a mediana se afastam, procure os poucos que pesam muito.' }
]});
Object.assign(CONTEUDO, { glossario: CONTEUDO.glossario.concat([
  ['Amostra', 'Parte de um grupo, usada para tirar conclusões sobre o grupo inteiro.'],
  ['Câmbio', 'Preço de uma moeda em outra. Por exemplo, quantos reais custa um dólar.'],
  ['Custo de oportunidade', 'Valor da melhor alternativa deixada de lado ao fazer uma escolha.'],
  ['Custo marginal', 'Quanto custa a mais produzir ou atender uma unidade adicional.'],
  ['Demanda', 'Quanto as pessoas querem e podem comprar a cada preço.'],
  ['Desvio padrão', 'Medida de quanto os valores se espalham em torno da média.'],
  ['Elasticidade-preço', 'Medida de quanto a quantidade comprada reage a uma mudança no preço.'],
  ['Externalidade', 'Efeito de uma atividade sobre quem não participa dela e não aparece no preço.'],
  ['Inflação', 'Aumento geral e contínuo dos preços, que reduz o que o dinheiro compra.'],
  ['IPCA', 'Índice Nacional de Preços ao Consumidor Amplo, calculado pelo IBGE. É o índice oficial de inflação do Brasil.'],
  ['Juros compostos', 'Juros calculados também sobre os juros dos períodos anteriores.'],
  ['Margem de erro', 'Faixa em torno do resultado de uma pesquisa por sorteio que reflete o acaso da amostra.'],
  ['Mediana', 'Valor que fica no meio quando os dados são colocados em ordem.'],
  ['Oferta', 'Quanto os vendedores querem vender a cada preço.'],
  ['Regressão à média', 'Tendência de um resultado extremo ser seguido por outro mais próximo do comum.'],
  ['Selic', 'Taxa básica de juros da economia brasileira, com meta definida pelo Copom, do Banco Central.'],
  ['Valor nominal e valor real', 'O nominal é o número escrito. O real desconta a inflação e mostra o que ele compra.'],
  ['Valor presente', 'Quanto vale hoje uma quantia que será paga ou recebida no futuro, para uma certa taxa.']
]).sort((a, b) => a[0].localeCompare(b[0], 'pt-BR')) });
