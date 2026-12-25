CONTEUDO.unidades.push({
id: '5.4', titulo: 'Concorrência', modulo: 5, revisado: '24/12/2026',
objetivos: ['Reconhecer com quem você realmente disputa a escolha do cliente.', 'Prever a reação do concorrente antes de agir.', 'Saber o que se pode e o que não se pode fazer ao lidar com rivais.'],
abertura: {
  enunciado: 'Sua pizzaria vende 1.000 pizzas por mês a R$ 50. Cada uma custa R$ 30. A rival da esquina, igual em tamanho, acaba de baixar o preço de R$ 50 para R$ 45. O que você faz?',
  ops: [
    { t: 'Baixa para R$ 45 também, para não perder clientes.', r: 'Protege as vendas, mas as duas passam a ganhar menos do que antes. Na conta da demonstração, seu resultado cai de R$ 20 mil para R$ 15.750. E o da rival também.' },
    { t: 'Baixa para R$ 42, para tomar os clientes dela.', r: 'Funciona até ela responder. E ela mostrou que mexe no preço. Cada rodada tira margem das duas, e quem ganha a guerra pode ser só quem tinha mais dinheiro para perder.' },
    { t: 'Mantém o preço e descobre quem está saindo, e por quê.', r: 'Não resolve sozinho: ficar parado custa caro. Mas é o que revela uma saída que o preço esconde. Veja na demonstração o que apareceu nas conversas.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Sua decisão depende do que a rival fará depois dela.</p><!--ABERTURA-->` },
{ id: 'quem', t: 'Com quem você disputa', h: `
<p>Concorrente não é quem se parece com você. É <strong>quem o cliente escolheria no seu lugar</strong>. Isso inclui três tipos:</p>
<table><thead><tr><th>Tipo</th><th>O que é</th><th>Para uma academia</th></tr></thead><tbody>
<tr><td>Direto</td><td>Oferece algo parecido ao mesmo público</td><td>A academia da outra rua</td></tr>
<tr><td>Substituto</td><td>Resolve a mesma necessidade de outro jeito</td><td>Corrida no parque, aulas em vídeo</td></tr>
<tr><td>Não fazer nada</td><td>A pessoa convive com o problema</td><td>O sofá</td></tr></tbody></table>
<p>O terceiro costuma ser o mais forte e o menos citado. Quem diz "não temos concorrentes" quase sempre esqueceu que as pessoas já dão um jeito hoje.</p>
<h3>Que negócio é este?</h3>
<p>Em 1960, Theodore Levitt escreveu que as ferrovias perderam espaço porque se viam no negócio de trens, e não no de transporte. Quem define seu negócio pelo produto não vê chegar quem resolve o mesmo problema de outro jeito.</p>
<p>A ideia tem limites. Henry Mintzberg respondeu que mudar a definição no papel não ensina uma ferrovia a pilotar aviões. Enxergar mais longe ajuda a se preparar. Não cria capacidades.</p>
<p class="pense"><strong>Pense:</strong> no último filme que você deixou de ver no cinema, quem ganhou a sua noite?</p>` },
{ id: 'reacoes', t: 'O outro também joga', h: `
<p>Uma promoção sua muda a situação do rival, e ele responde. Uma boa análise vai um passo além do primeiro efeito: <strong>e depois, o que eles fazem?</strong></p>
<h3>Uma armadilha para dois</h3>
<p>Veja o resultado mensal das duas pizzarias em cada combinação. Os números foram criados para o exemplo:</p>
<table><thead><tr><th></th><th>Rival a R$ 50</th><th>Rival a R$ 45</th></tr></thead><tbody>
<tr><td><strong>Você a R$ 50</strong></td><td>Você 20.000 | Rival 20.000</td><td>Você 12.000 | Rival 21.000</td></tr>
<tr><td><strong>Você a R$ 45</strong></td><td>Você 21.000 | Rival 12.000</td><td>Você 15.750 | Rival 15.750</td></tr></tbody></table>
<p>Se a rival mantiver o preço, baixar rende mais: 21.000 contra 20.000. Se ela baixar, baixar também rende mais: 15.750 contra 12.000. O raciocínio dela é o mesmo. Cada uma faz o melhor para si, e as duas terminam pior do que começaram. Os economistas chamam essa estrutura de <strong>dilema do prisioneiro</strong>.</p>
<h3>Quando a guerra é mais provável</h3>
<ul>
<li>O cliente não vê diferença entre as ofertas.</li>
<li>Trocar de fornecedor é fácil.</li>
<li>Há capacidade sobrando, e vender qualquer coisa parece melhor do que nada.</li></ul>
<p>A saída que depende só de você é a primeira: dar ao cliente um motivo para escolher que não seja o preço.</p>` },
{ id: 'observar', t: 'Observar sem trapacear', h: `
<p>Listar tudo o que o rival faz dá um relatório longo e pouco útil. Três perguntas bastam para começar:</p>
<ol>
<li><strong>Por que o cliente dele o escolhe?</strong> Pergunte a quem compra lá.</li>
<li><strong>O que ele não consegue fazer sem se prejudicar?</strong> Quem promete preço baixo não pode atender cada um por uma hora.</li>
<li><strong>Como ele reagiu nas últimas vezes?</strong> O passado é uma pista melhor do que a intenção anunciada.</li></ol>
<h3>Participação de mercado</h3>
<p>É a sua parte nas vendas totais. Ela mostra o que as vendas escondem: se você cresceu 5% e o mercado, 25%, você <strong>perdeu</strong> espaço. Mas é um termômetro, não um objetivo. Comprar participação com prejuízo é fácil.</p>
<h3>Onde está o limite</h3>
<p>Pode-se olhar vitrines, sites, preços públicos, comprar o produto do rival e conversar com clientes. Não se pode mentir para obter segredos, nem usar informação roubada.</p>
<p>E não se pode <strong>combinar</strong>. A Lei 12.529, de 2011, trata como infração acertar com concorrentes preços, quantidades ou divisão de clientes, quando isso prejudica ou pode prejudicar a concorrência. A multa para empresas vai de 0,1% a 20% do faturamento bruto no ramo afetado. Um acordo desse tipo é um <strong>cartel</strong>. A regra vale também para a conversa informal e para a tabela "sugerida" da associação. A mesma lei diz que ganhar mercado por ser mais eficiente não é infração.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>Você manteve os R$ 50 por duas semanas e conversou com quem deixou de vir. Mais de metade contou a mesma coisa: pedia pizza nas noites de semana, para uma ou duas pessoas, e achava a pizza grande demais. O preço menor da rival foi só o empurrão.</p>
<p>Você criou uma pizza menor, a R$ 38, que custa R$ 22. Compare os três caminhos, com a rival a R$ 45:</p>
<table><thead><tr><th>Caminho</th><th>Vendas</th><th>Conta</th><th>Resultado</th></tr></thead><tbody>
<tr><td>Ficar parado</td><td>600 grandes</td><td>600 × 20</td><td>R$ 12.000</td></tr>
<tr><td>Igualar o preço</td><td>1.050 grandes</td><td>1.050 × 15</td><td>R$ 15.750</td></tr>
<tr><td>Criar a menor</td><td>700 grandes e 300 menores</td><td>700 × 20 + 300 × 16</td><td>R$ 18.800</td></tr></tbody></table>
<figure><svg viewBox="0 0 520 190" class="graf" role="img" aria-label="Resultado por mês: ficar parado, 12.000; igualar o preço, 15.750; criar a pizza menor, 18.800. Antes, eram 20.000.">
<path class="eixo" d="M140 10V160"/><path class="guia" d="M440 10V160"/><path class="l1" style="stroke-width:24" d="M140 38H320M140 84H376"/><path class="l2" style="stroke-width:24" d="M140 130H422"/>
<text x="132" y="43" text-anchor="end">Ficar parado</text><text x="132" y="89" text-anchor="end">Igualar o preço</text><text x="132" y="135" text-anchor="end">Criar a menor</text>
<text x="330" y="43">12.000</text><text x="386" y="89">15.750</text><text class="t2" x="448" y="135">18.800</text>
<text x="440" y="180" text-anchor="middle">Antes: 20.000</text></svg><figcaption>O melhor caminho não devolve o resultado antigo. Evita destruí-lo.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>Por que não igualar logo?</strong> É melhor do que ficar parado. Mas aceita que o preço é a única diferença entre as duas.</li>
<li><strong>O que a conversa revelou?</strong> Que "cliente sensível a preço" escondia outro problema: o tamanho.</li>
<li><strong>A rival pode copiar?</strong> Pode. A vantagem é o tempo até lá e o que você aprender primeiro.</li>
<li><strong>E telefonar para a rival e combinar os R$ 50?</strong> Resolveria a tabela e violaria a lei. Quem pagaria a conta seriam os clientes.</li>
<li><strong>O que ainda é suposição?</strong> As 300 pizzas menores. Alguns clientes da grande podem migrar para ela. Acompanhe a mistura toda semana.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>A tabela simplifica.</strong> Na vida real há mais de dois rivais, mais de dois preços, e o jogo se repete.</li>
<li><strong>Baixar o preço pode ser certo.</strong> Se o seu custo é menor de verdade, preço baixo é uma vantagem, não uma guerra.</li>
<li><strong>Vender abaixo do custo tem riscos.</strong> Além do prejuízo, a lei pode tratar como infração quando não há justificativa e a concorrência é prejudicada.</li>
<li><strong>Rivais também ajudam.</strong> Várias lojas do mesmo tipo em uma rua podem atrair clientes que nenhuma atrairia sozinha.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Vigiar o rival e esquecer o cliente.</li>
<li>Copiar o que ele lançou sem saber se deu certo.</li>
<li>Supor que ele não vai reagir.</li>
<li>Comemorar vendas maiores sem olhar o mercado.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: quais são os três tipos de concorrente? Por que duas empresas espertas podem terminar pior? O que não se pode fazer para sair dessa armadilha?</p>
<details><summary>Conferir</summary><ul>
<li>O direto, o substituto e o não fazer nada.</li>
<li>Porque a melhor resposta de cada uma, somada à da outra, reduz o ganho das duas.</li>
<li>Combinar preços ou dividir clientes com o rival.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Microeconomia (2.1) e preços (3.4):</strong> o que acontece com as vendas e a margem quando o preço muda.</li>
<li><strong>Análise do ambiente (6.1):</strong> as outras forças que disputam o lucro de um setor.</li>
<li><strong>Vantagem competitiva (6.2):</strong> o que os rivais não conseguem copiar.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>BESANKO, David <em>et al</em>. <em>A economia da estratégia</em>. 5. ed. Porto Alegre: Bookman, 2012. Trata da concorrência entre poucas empresas.</li>
<li>GREENLAW, Steven A.; SHAPIRO, David; MACDONALD, Daniel. <em>Principles of Economics</em>. 3. ed. Houston: OpenStax, 2022. O capítulo 10 trata de poucos concorrentes e do dilema do prisioneiro. Gratuito, em inglês.</li>
<li>LEVITT, Theodore. Marketing Myopia. <em>Harvard Business Review</em>, 1960.</li>
<li>MINTZBERG, Henry. <em>"Marketing Myopia" Myopia</em>, 2018. A crítica está no site do autor, em inglês.</li>
<li>BRASIL. Lei nº 12.529, de 30 de novembro de 2011, arts. 36 e 37.</li></ul>` }
],
exercicios: [
{ id: '5.4-01', tipo: 'escolha', comp: 'mercado', secao: 'quem',
  enunciado: 'Uma escola de dança perdeu alunos. A dona listou as outras três escolas da cidade: nenhuma cresceu. Ela conclui que "o problema não é a concorrência". O que você sugeriria?',
  dica: 'O que essas pessoas fazem agora no horário em que dançavam?',
  ops: [
    { t: 'Concordar e procurar o problema na qualidade das aulas.', d: 'Pode ser a qualidade. Mas a lista dela só mostrou que os alunos não foram para outras escolas.', c: 'Ela poderia reformar aulas que os alunos adoravam.' },
    { t: 'Perguntar aos que saíram o que fazem agora nesse horário.', forte: 1, d: 'O substituto pode ser uma academia, aulas em vídeo ou o descanso. Só quem saiu sabe.', c: 'Se muitos disserem "nada, estou cansado", a disputa é com o sofá. Um horário melhor pode valer mais do que uma coreografia nova.' },
    { t: 'Incluir na lista as escolas de dança das cidades vizinhas.', d: 'Amplia o mapa e mantém a mesma ideia de concorrente: quem se parece com ela.', c: 'A lista cresceria sem explicar para onde os alunos foram.' },
    { t: 'Fazer uma promoção antes que as outras escolas façam.', d: 'Reage a rivais que não ganharam ninguém.', c: 'Ela ganharia menos por aluno, sem saber por que saíram.' }],
  comp_txt: 'A dona procurou quem se parece com ela. O cliente não limita assim as opções dele.',
  principio: 'Seu concorrente é o que o cliente faz quando não escolhe você.' },
{ id: '5.4-02', tipo: 'calculo', comp: 'financeiro', secao: 'reacoes', unidade_resp: 'unidades', rotulo: 'Sua resposta, em unidades por mês',
  gera() { const r = [[20, 4], [20, 10], [25, 5], [30, 5], [30, 10], [40, 8], [50, 10]][sorteia(0, 6)]; return { m: r[0], d: r[1], c: sorteia(2, 5) * 10, n: (r[0] - r[1]) * sorteia(4, 15) * (r[0] - r[1] < 20 ? 2 : 1) }; },
  enunciado: v => `Um produto custa ${reais(v.c)} e é vendido por ${reais(v.c + v.m)}. A loja vende ${v.n} por mês. Ela pensa em baixar o preço em ${reais(v.d)}. Quantas unidades precisaria vender para ganhar a mesma margem total de hoje?`,
  resposta: v => v.n * v.m / (v.m - v.d), dica: 'Qual é a margem total de hoje? E a margem de cada unidade com o preço novo?',
  erros: [[v => v.n, 'Essa é a venda de hoje. Com margem menor por unidade, não basta.'], [v => Math.round(v.n * (v.c + v.m) / (v.c + v.m - v.d) * 100) / 100, 'Assim a receita fica igual, mas a margem cai. O custo não baixou junto com o preço.'], [v => v.n * v.m / (v.m - v.d) - v.n, 'Essas são só as unidades a mais. Some as que já vende.'], [v => Math.round(v.n * v.m / v.d * 100) / 100, 'Você dividiu pelo desconto. Divida pela margem que sobra depois dele.']],
  resolucao: v => { const q = v.n * v.m / (v.m - v.d); return `Hoje: ${v.n} × ${reais(v.m)} = ${reais(v.n * v.m)}. Com o desconto, cada uma deixa ${reais(v.m - v.d)}. ${reais(v.n * v.m)} ÷ ${reais(v.m - v.d)} = <strong>${q}</strong>. O preço cai ${(Math.round(v.d / (v.c + v.m) * 1000) / 10).toLocaleString('pt-BR')}%, mas as vendas teriam de subir ${(Math.round((q / v.n - 1) * 1000) / 10).toLocaleString('pt-BR')}%. E isso sem nenhum rival reagir.`; },
  principio: 'Um desconto pequeno no preço pode ser um corte enorme na margem.' },
{ id: '5.4-03', tipo: 'escolha', comp: 'pessoas', secao: 'observar',
  enunciado: 'Em um grupo de mensagens, donos de padarias da cidade reclamam da alta do trigo. Um propõe: "Vamos todos subir o quilo do pão para R$ 20 na segunda, assim ninguém perde cliente". Você é dono de uma delas e precisa mesmo aumentar o preço. O que fazer?',
  dica: 'O que está errado: o preço ou o modo de chegar a ele?',
  ops: [
    { t: 'Aceitar, pois o custo subiu para todos e o aumento é justo.', d: 'O aumento pode ser justo. Combiná-lo é que é o problema: tira do cliente a chance de escolher.', c: 'Todos do grupo ficariam expostos a uma investigação, com as mensagens como prova.' },
    { t: 'Não responder e subir para R$ 20 na segunda, como os outros.', d: 'Você não disse sim, mas agiu como combinado, e a proposta está registrada.', c: 'O silêncio seguido do mesmo ato pode parecer um acordo. E, na prática, o efeito é o mesmo.' },
    { t: 'Sugerir uma tabela por meio da associação, que é oficial.', d: 'O acerto continua sendo entre concorrentes. O papel timbrado não muda isso.', c: 'A combinação ganharia um documento assinado.' },
    { t: 'Recusar por escrito, sair do grupo e decidir seu preço só.', forte: 1, d: 'Você pode aumentar pelo seu custo e pela sua análise. Não pode decidir junto com os rivais.', c: 'Guardar a conta que levou ao seu preço ajuda a mostrar que a decisão foi sua. Em caso de dúvida, procure orientação jurídica.' }],
  comp_txt: 'O mesmo preço pode ser legítimo ou não, conforme como se chegou a ele.',
  principio: 'Observe o preço do rival à vontade. Nunca o combine com ele.' },
{ id: '5.4-04', tipo: 'escolha', comp: 'estrategia', secao: 'quem',
  enunciado: 'Uma startup criou um aplicativo para pequenas oficinas controlarem o estoque. A apresentação diz: "Não temos concorrentes: ninguém oferece isso para oficinas". Qual resposta mais ajuda a equipe?',
  dica: 'Como a oficina sabe hoje quantas peças tem?',
  ops: [
    { t: 'O concorrente é o caderno, que é grátis e já funciona um pouco.', forte: 1, d: 'As oficinas já dão um jeito. O aplicativo precisa ser melhor o bastante para valer o preço e o esforço de mudar.', c: 'A equipe pode medir quanto o caderno custa em peças perdidas. Se for pouco, o rival grátis é muito forte.' },
    { t: 'Ótimo, vocês devem crescer rápido antes que alguém copie.', d: 'Ser o primeiro só ajuda se houver quem queira comprar. Isso ainda não foi mostrado.', c: 'A startup gastaria muito para chegar primeiro a um lugar talvez vazio.' },
    { t: 'Procurem melhor, deve haver algum aplicativo no exterior.', d: 'Pode haver, e ensinaria algo. Mas uma oficina do bairro não o compara com o de vocês.', c: 'A equipe estudaria um rival distante e ignoraria o que está no balcão.' },
    { t: 'Então o mercado não existe, pois senão alguém já estaria nele.', d: 'É uma possibilidade, não uma certeza. Alguém é sempre o primeiro.', c: 'A regra impediria qualquer ideia nova.' }],
  comp_txt: 'Não ter rivais parecidos pode ser uma oportunidade ou um aviso. O que os clientes fazem hoje diz qual.',
  principio: '"Não temos concorrentes" costuma querer dizer "não perguntamos como eles se viram hoje".' },
{ id: '5.4-05', tipo: 'escolha', comp: 'analise', secao: 'observar',
  enunciado: 'O maior rival da sua rede de farmácias lançou um programa de pontos com muita propaganda. A diretoria quer um igual em 60 dias, por R$ 300 mil. Qual é o melhor próximo passo?',
  dica: 'O que se sabe sobre o resultado do programa dele?',
  ops: [
    { t: 'Lançar logo, pois cada semana de atraso leva clientes embora.', d: 'Pode levar. Mas ninguém mostrou que algum cliente saiu por causa dos pontos.', c: 'Vocês pagariam R$ 300 mil para copiar algo que talvez dê prejuízo ao rival.' },
    { t: 'Lançar um programa maior, para superar o do rival de vez.', d: 'Aumenta a aposta sem conferir a premissa.', c: 'O rival responderia, e os dois dariam descontos a clientes que já compravam.' },
    { t: 'Ver se as vendas mudaram nas lojas próximas às do rival.', forte: 1, d: 'Se o programa atrai clientes, o efeito deve aparecer primeiro onde é fácil trocar. As lojas distantes servem de comparação.', c: 'Algumas conversas na porta completam a resposta. Em duas semanas, a diretoria decide com base em algo além do susto.' },
    { t: 'Ignorar, pois programas de pontos são sempre uma moda.', d: 'Pode ser um erro caro, se estiver funcionando.', c: 'A rede só notaria a perda no balanço do ano.' }],
  comp_txt: 'Copiar e ignorar têm algo em comum: decidem sem saber se funcionou.',
  principio: 'Ver o rival agir não é ver o rival acertar.' },
{ id: '5.4-06', tipo: 'ordem', comp: 'estrategia', secao: 'observar',
  enunciado: 'Um novo restaurante abriu ao lado do seu. Coloque as ações na ordem mais sensata.',
  dica: 'Entenda o efeito antes de escolher a resposta. E pense na reação antes de agir.',
  itens: [['Ver nos seus números se algo mudou, e em que horário.', 'Talvez nada tenha mudado, ou só o almoço.'], ['Perguntar aos clientes o que os levou lá.', 'O motivo indica o que responder: preço, novidade ou espera.'], ['Listar respostas que combinem com o que você faz bem.', 'Imitar o outro abre mão do que já atrai gente a você.'], ['Imaginar como ele reagiria a cada uma.', 'Uma promoção pode começar uma guerra. Um serviço novo, talvez não.'], ['Testar a escolhida em pequena escala e acompanhar.', 'Se ele reagir ou nada mudar, o custo do erro é pequeno.']],
  principio: 'Meça, entenda, imagine respostas, preveja a reação e teste.' },
{ id: '5.4-07', tipo: 'calculo', comp: 'mercado', secao: 'observar', unidade_resp: '%', rotulo: 'Sua resposta, em % (só o número)',
  gera() { return { s: [10, 20, 25, 30, 40][sorteia(0, 4)], h: [5, 10, 15, 20][sorteia(0, 3)], m: [200, 400, 800][sorteia(0, 2)], g: 25 }; },
  enunciado: v => `No ano passado, um mercado vendeu ${v.m} mil unidades, e sua empresa tinha ${v.s}% dele. Neste ano, suas vendas cresceram ${v.h}%, e o mercado, ${v.g}%. Qual é a sua participação agora?`,
  resposta: v => Math.round(v.s * (100 + v.h) / (100 + v.g) * 100) / 100, dica: 'Calcule as suas vendas novas e o mercado novo. Depois, divida.',
  erros: [[v => v.s, 'Ela só ficaria igual se você tivesse crescido no mesmo ritmo do mercado.'], [v => v.s * (100 + v.h) / 100, 'Você atualizou suas vendas e esqueceu que o mercado também cresceu.'], [v => v.s + v.h - v.g, 'Taxas de crescimento não se somam à participação. Refaça com as quantidades.'], [v => v.s + v.h, 'O crescimento das vendas não se soma à participação.']],
  resolucao: v => { const a = v.m * v.s / 100, b = a * (100 + v.h) / 100, M = v.m * 1.25; return `Suas vendas: ${a.toLocaleString('pt-BR')} → ${b.toLocaleString('pt-BR')} mil. Mercado: ${v.m} → ${M.toLocaleString('pt-BR')} mil. ${b.toLocaleString('pt-BR')} ÷ ${M.toLocaleString('pt-BR')} = <strong>${(Math.round(b / M * 10000) / 100).toLocaleString('pt-BR')}%</strong>. Você vendeu mais e perdeu espaço: os rivais atraíram mais dos novos clientes.`; },
  principio: 'Compare seu crescimento com o do mercado, não só com o seu passado.' },
{ id: '5.4-08', tipo: 'escolha', comp: 'pessoas', secao: 'observar',
  enunciado: 'Um candidato a uma vaga de vendas trabalhava no seu maior rival. Na entrevista, ele oferece: "Tenho a lista de clientes deles, com preços e datas de renovação". O que fazer?',
  dica: 'De quem é essa lista? E o que a oferta diz sobre quem a faz?',
  ops: [
    { t: 'Aceitar a lista, mas não contratar o candidato.', d: 'Usa a informação e se livra de quem a trouxe. O problema continua com você.', c: 'Se o caso vier à tona, a empresa terá um segredo alheio e nenhum bom argumento.' },
    { t: 'Recusar a lista e pesar a oferta ao avaliar o candidato.', forte: 1, d: 'A informação não é dele para dar. E quem a oferece hoje pode levar a sua amanhã.', c: 'A experiência dele no setor continua valiosa: isso ele pode usar. Para conhecer os clientes do rival, dá para conversar com eles.' },
    { t: 'Contratar, desde que ele use a lista sem comentar com a equipe.', d: 'Esconder não torna correto. Só mostra que se sabia que não era.', c: 'A empresa começaria a relação pedindo segredo a alguém que não os guarda.' },
    { t: 'Olhar só por cima, para saber se a informação é importante.', d: 'Depois de ver, não dá para deixar de saber.', c: 'Qualquer proposta feita a um cliente do rival passaria a ser suspeita.' }],
  comp_txt: 'Contratar experiência é legítimo. Contratar segredos, não.',
  principio: 'Se a informação precisou ser tirada de alguém, ela não é pesquisa.' },
{ id: '5.4-09', tipo: 'escolha', comp: 'estrategia', secao: 'reacoes',
  enunciado: 'Um hipermercado abriu perto de um pequeno mercado de bairro e vende os itens básicos 15% mais barato. O dono do mercadinho quer igualar todos os preços por seis meses, "até eles desistirem". Qual é a melhor avaliação?',
  dica: 'Quem aguenta mais tempo perdendo dinheiro? E o que o grande não consegue oferecer?',
  ops: [
    { t: 'Boa ideia, pois mostra que ele não será intimidado.', d: 'Mostra coragem e gasta dinheiro. O hipermercado talvez nem perceba.', c: 'Em seis meses, o mercadinho pode ter perdido a reserva, e o rival, nada.' },
    { t: 'Boa ideia, se ele conseguir um empréstimo para aguentar.', d: 'Prolonga a disputa no terreno em que o outro é mais forte, e agora com juros.', c: 'O mercadinho perderia mais devagar e deveria mais.' },
    { t: 'Má ideia: ele deveria subir os preços e buscar clientes ricos.', d: 'Fugir do preço baixo faz sentido, mas os vizinhos são os que são.', c: 'Perderia os clientes atuais sem ter como atrair os imaginados.' },
    { t: 'Má ideia: ele disputaria no que o rival faz melhor que ele.', forte: 1, d: 'O grande compra mais barato e tem mais fôlego. A resposta deve estar onde ser pequeno ajuda.', c: 'Compras rápidas a pé, pão quente às 18h, entrega na hora, fiado para quem se conhece. Igualar só alguns itens muito lembrados também pode bastar.' }],
  comp_txt: 'Coragem e crédito não mudam a pergunta: por que lutar no terreno do outro?',
  principio: 'Não responda no terreno do rival. Responda onde ser você é uma vantagem.' },
{ id: '5.4-10', tipo: 'escrita', comp: 'estrategia', secao: 'quem',
  enunciado: 'Escolha um negócio que você conhece. Liste um concorrente direto, um substituto e o que as pessoas fazem quando não fazem nada. Depois, proponha uma ação para esse negócio e diga como um dos rivais provavelmente reagiria.',
  referencia: 'Exemplo: a sorveteria da praça. Direto: a outra sorveteria, a duas quadras, um pouco mais barata. Substituto: o açaí na mesma praça e o picolé do supermercado. Não fazer nada: tomar água em casa, ou guardar o dinheiro no fim do mês. Ação: vender potes para levar, às sextas, com encomenda por mensagem. A outra sorveteria pode copiar em poucas semanas, porque é fácil. O supermercado não reagiria: para ele, é pouco. Por isso, eu não contaria com a novidade como vantagem duradoura. O que eu ganharia é saber quem encomenda e o que prefere, e isso a rival não copia. Se ela respondesse baixando o preço do pote, eu não acompanharia. Criaria sabores da estação.',
  criterios: ['Incluiu um substituto e o "não fazer nada".', 'Definiu concorrente pela escolha do cliente.', 'Propôs uma ação ligada a um ponto forte.', 'Previu uma reação plausível e seu motivo.', 'Disse o que faria depois da reação.'],
  principio: 'Uma jogada só está completa quando inclui a resposta do outro.' },
{ id: '5.4-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'reacoes', unidade_resp: 'clientes', rotulo: 'Sua resposta, em número de clientes',
  gera() { const r = [[20, 5], [20, 4], [25, 5], [40, 10], [40, 8], [50, 10], [50, 20]][sorteia(0, 6)]; return { m: r[0], d: r[1], n: sorteia(4, 15) * 100 }; },
  enunciado: v => `Um rival baixou o preço em ${reais(v.d)}. Você tem ${v.n.toLocaleString('pt-BR')} clientes e ganha ${reais(v.m)} de margem em cada um. Se igualar o preço, mantém todos. Se não igualar, perde alguns. Até quantos clientes pode perder sem que igualar fosse a melhor escolha?`,
  resposta: v => v.n * v.d / v.m, dica: 'Quanto igualar custaria por mês? Quantos clientes com a margem cheia valem isso?',
  erros: [[v => v.n * (v.m - v.d) / v.m, 'Esse é o número de clientes que precisa manter. A pergunta é quantos pode perder.'], [v => Math.round(v.n * v.d / (v.m - v.d) * 100) / 100, 'Você dividiu pela margem reduzida. Quem não iguala continua ganhando a margem cheia.'], [v => v.n * v.d, 'Esse é o custo de igualar, em reais. Converta em clientes.']],
  resolucao: v => { const x = v.n * v.d / v.m; return `Igualar custa ${v.n.toLocaleString('pt-BR')} × ${reais(v.d)} = ${reais(v.n * v.d)} por mês. Cada cliente perdido custa ${reais(v.m)}. ${reais(v.n * v.d)} ÷ ${reais(v.m)} = <strong>${x.toLocaleString('pt-BR')}</strong>. Se achar que perderá menos do que isso, manter o preço é melhor, ao menos neste mês. Clientes que saem também podem não voltar.`; },
  principio: 'Igualar o preço também custa. Compare com o que você perderia sem fazer isso.' },
{ id: '5.4-O2', oraculo: 1, liga: ['1.4', '5.4'], tipo: 'escolha', comp: 'pessoas', secao: 'observar',
  enunciado: 'Sua pousada tem nota 4,3. A rival subiu para 4,9 em um mês, com dezenas de elogios parecidos, de perfis novos. Seu sócio propõe: "Eles compram avaliações. Se não fizermos o mesmo, vamos quebrar". Qual é a melhor resposta?',
  dica: 'Quem é enganado pela sua resposta: a rival ou o hóspede?',
  ops: [
    { t: 'Fazer o mesmo, só até igualar a nota da rival.', d: 'O erro da rival não torna a mentira justa. E o enganado é o hóspede, que não tem nada com isso.', c: 'A pousada passaria a depender de um segredo que qualquer funcionário pode contar.' },
    { t: 'Publicar críticas falsas à rival, para revelar a fraude.', d: 'Usa uma mentira para combater outra, e agora contra alguém.', c: 'Se descoberta, a fraudadora da história passaria a ser a sua pousada.' },
    { t: 'Não fazer nada, pois a verdade acaba aparecendo.', d: 'Às vezes aparece, às vezes tarde. Esperar não é a única alternativa honesta.', c: 'A pousada perderia reservas confiando em uma justiça sem prazo.' },
    { t: 'Denunciar à plataforma e pedir avaliação a hóspedes reais.', forte: 1, d: 'Enfrenta o problema sem criar outro. Muitos hóspedes satisfeitos só não avaliam porque ninguém pede.', c: 'Responder às críticas verdadeiras também conta: mostra a quem lê que há alguém do outro lado.' }],
  comp_txt: '"Todos fazem" é a pressão, da 1.4. O dilema da 5.4 explica por que ela é forte, não por que estaria certa.',
  principio: 'A trapaça do rival muda o seu problema. Não muda o que é certo.' },
{ id: '5.4-O3', oraculo: 1, liga: ['5.2', '5.4'], tipo: 'escolha', comp: 'mercado', secao: 'observar',
  enunciado: 'Você mapeou os restaurantes do centro por preço e rapidez. Todos são rápidos e baratos. O canto "caro e demorado" está vazio. Um consultor comemora: "Achamos um espaço sem concorrência!". O que você perguntaria?',
  dica: 'Um espaço pode estar vazio por dois motivos. Quais?',
  ops: [
    { t: 'Quem, no centro, quer almoçar com calma e pagaria por isso?', forte: 1, d: 'O espaço vazio pode ser uma oportunidade ou um lugar onde ninguém quer estar. Só o cliente desempata.', c: 'Pode haver almoços de negócios que hoje vão a outro bairro. Dez conversas com escritórios valem mais do que o mapa.' },
    { t: 'Quanto custaria montar um restaurante caro nesse lugar?', d: 'É necessário, mas depois de saber se alguém iria.', c: 'Você teria um orçamento detalhado para um salão talvez vazio.' },
    { t: 'Os concorrentes vão copiar se a ideia der muito certo?', d: 'Boa pergunta para mais tarde. Antes, é preciso que dê certo.', c: 'Você se protegeria de rivais em um mercado que ainda não existe.' },
    { t: 'Não seria melhor ficar no meio: preço e tempo médios?', d: 'O meio parece seguro, mas pode não ser a melhor escolha de ninguém.', c: 'Quem tem pressa iria aos rápidos, e quem tem tempo iria a outro bairro.' }],
  comp_txt: 'O mapa da 5.4 mostra onde estão os rivais. Só a 5.2 mostra onde estão os clientes.',
  principio: 'Um espaço sem concorrentes só vale se não for também um espaço sem clientes.' },
{ id: '5.4-O4', oraculo: 1, liga: ['4.4', '5.4'], tipo: 'escolha', comp: 'estrategia', secao: 'reacoes',
  enunciado: 'Uma confecção avalia uma máquina que corta R$ 2 do custo de cada camisa. O VPL é alto, supondo que o preço de venda fique igual por dez anos. A máquina está à venda para qualquer um, e os clientes escolhem pelo preço. O que falta na análise?',
  dica: 'O que os rivais farão com a mesma máquina? E o que acontece se só você não a tiver?',
  ops: [
    { t: 'Nada: o VPL é positivo, e a máquina deve ser comprada.', d: 'O cálculo está certo para um mundo em que ninguém mais age.', c: 'O ganho esperado para dez anos pode durar dois.' },
    { t: 'Os rivais também a comprarão, e o preço pode cair.', forte: 1, d: 'Se todos economizam R$ 2 e disputam por preço, boa parte da economia vai para o cliente.', c: 'Talvez ainda valha a pena comprar: sem a máquina, a confecção teria o custo antigo e o preço novo. A comparação certa é entre esses dois futuros, e não com o presente.' },
    { t: 'Os rivais também a comprarão, então é melhor não comprar.', d: 'A primeira parte está certa. A conclusão, não: ficar para trás também custa.', c: 'A confecção venderia ao preço novo com o custo antigo.' },
    { t: 'Uma taxa de desconto maior, para compensar a incerteza.', d: 'Aumentar a taxa diminui o número sem dizer o que pode acontecer.', c: 'O risco viraria uma casa decimal, e ninguém falaria dos rivais.' }],
  comp_txt: 'A 4.4 desconta o tempo. A 5.4 lembra que, com o tempo, os outros também se mexem.',
  principio: 'Uma vantagem que qualquer um pode comprar não dura. Mas não tê-la pode custar caro.' }
]});
Object.assign(CONTEUDO, { glossario: CONTEUDO.glossario.concat([
  ['Cartel', 'Acordo entre concorrentes para controlar preços, quantidades ou clientes. É proibido no Brasil.'],
  ['Dilema do prisioneiro', 'Situação em que cada parte faz o melhor para si e, juntas, todas terminam pior.'],
  ['Estimativa de baixo para cima', 'Cálculo de um mercado a partir do cliente: quantos são, quantas vezes compram e a que preço.'],
  ['Estimativa de cima para baixo', 'Cálculo de um mercado a partir de um total grande, cortado em partes menores.'],
  ['Intenção de compra', 'O que a pessoa diz que fará. Ajuda a prever, mas não equivale a comprar.'],
  ['Mercado atendível (SAM)', 'Parte do mercado total que cabe na sua oferta, na sua região e nos seus canais.'],
  ['Mercado conquistável (SOM)', 'Parte do mercado que se pode ganhar em um prazo, com os recursos e concorrentes que há.'],
  ['Mercado total (TAM)', 'Quanto se venderia se todos os que têm a necessidade comprassem.'],
  ['Opção padrão', 'O que acontece com quem não escolhe nada. Costuma influenciar muito a decisão.'],
  ['Participação de mercado', 'Parte das vendas totais de um mercado que pertence a uma empresa.'],
  ['Público-alvo', 'Grupo de clientes por quem a empresa decide se esforçar mais.'],
  ['Segmentação', 'Divisão de um mercado em grupos que reagem de modo parecido a uma oferta.'],
  ['Substituto', 'Produto ou hábito diferente que resolve a mesma necessidade.']
]).sort((a, b) => a[0].localeCompare(b[0], 'pt-BR')) });
