CONTEUDO.unidades.push({
id: '1.3', titulo: 'Decisão, evidências e vieses', modulo: 1, revisado: '24/12/2026',
objetivos: ['Separar a qualidade de uma decisão do resultado que ela teve.', 'Diferenciar fato, interpretação e hipótese.', 'Reconhecer seis armadilhas do raciocínio e o que fazer contra elas.'],
abertura: {
  enunciado: 'Em um curso pré-vestibular, 68% dos aprovados frequentaram o plantão de dúvidas. A direção acredita que o plantão aprova. O que você faria?',
  ops: [
    { t: 'Tornar o plantão obrigatório para todos os alunos.', r: 'O dado parece forte, mas só olha para os aprovados. Como 60% de todos os alunos frequentam o plantão, 68% não é tão surpreendente. A obrigação poderia ocupar o tempo de quem precisa de outra ajuda.' },
    { t: 'Comparar a aprovação de quem foi ao plantão e de quem não foi.', r: 'É o melhor começo. A comparação mostra 57% contra 40%. Mas ainda não basta: quem vai ao plantão pode já chegar mais preparado. A demonstração mostra o que muda quando se verifica isso.' },
    { t: 'Encerrar o plantão, já que não há prova de que funciona.', r: 'Falta de prova não é prova de que não funciona. O plantão pode ajudar de formas ainda não medidas. Encerrar é uma decisão com efeitos e também precisa de evidência.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Decida com o que você sabe agora. Depois, veja se mudaria de ideia.</p><!--ABERTURA-->` },
{ id: 'decisao', t: 'Decisão não é resultado', h: `
<p>Alguém atravessa a rua sem olhar e chega bem do outro lado. O resultado foi bom. A decisão, não.</p>
<p>Um resultado depende da decisão <strong>e</strong> de fatores que não controlamos. Por isso, uma boa decisão pode terminar mal, e uma ruim pode dar certo. Se julgarmos apenas pelo resultado, repetiremos apostas perigosas que tiveram sorte e abandonaremos bons caminhos por causa de um azar.</p>
<h3>O que torna uma decisão boa?</h3>
<ul>
<li>O problema está claro.</li>
<li>Existem alternativas reais, incluindo não fazer nada.</li>
<li>Os critérios foram definidos <strong>antes</strong> de ver qual opção vence.</li>
<li>As evidências disponíveis foram usadas, e as que faltam foram reconhecidas.</li>
<li>O cuidado foi proporcional ao que está em jogo.</li></ul>
<h3>Quanto analisar?</h3>
<p>Nem toda decisão merece uma semana. Pergunte duas coisas: <strong>qual é o impacto?</strong> e <strong>dá para voltar atrás?</strong> Decisões pequenas e reversíveis pedem rapidez, porque testar ensina mais do que discutir. Decisões grandes e difíceis de desfazer pedem calma.</p>
<p class="pense"><strong>Pense:</strong> anote suas previsões antes de decidir. Assim, depois do resultado, você compara com o que pensava de verdade, e não com o que lembra ter pensado.</p>` },
{ id: 'evidencias', t: 'O que conta como evidência', h: `
<p>Três frases sobre a mesma loja:</p>
<ul>
<li>"As vendas caíram 12% em maio." É um <strong>fato</strong>: pode ser conferido.</li>
<li>"Maio foi um mês ruim." É uma <strong>interpretação</strong>: depende do que se esperava.</li>
<li>"As vendas caíram porque o concorrente fez promoção." É uma <strong>hipótese</strong>: uma explicação possível, que precisa de teste.</li></ul>
<p>As três são úteis. O problema surge quando uma hipótese circula como se fosse fato.</p>
<h3>Andar junto não é causar</h3>
<p>Cidades com mais bombeiros têm mais incêndios. Ninguém conclui que os bombeiros causam incêndios: cidades maiores têm mais dos dois. Quando duas coisas variam juntas, há pelo menos quatro explicações:</p>
<ol><li>A primeira causa a segunda.</li><li>A segunda causa a primeira.</li><li>Uma terceira coisa influencia as duas.</li><li>Foi coincidência.</li></ol>
<h3>Comparado com o quê?</h3>
<p>Essa é a pergunta mais útil da unidade. "Oito em cada dez clientes satisfeitos usaram o suporte" não diz nada até sabermos quantos <strong>insatisfeitos</strong> também usaram. Para saber se algo faz diferença, compare grupos parecidos, com e sem aquilo.</p>` },
{ id: 'vieses', t: 'Seis armadilhas do raciocínio', h: `
<p>Nossa mente usa atalhos. Eles costumam ajudar, mas podem errar sempre na mesma direção. Esses erros são chamados de <strong>vieses</strong>. Amos Tversky e Daniel Kahneman descreveram alguns deles em um artigo de 1974.</p>
<table><thead><tr><th>Viés</th><th>Como aparece</th><th>O que fazer</th></tr></thead><tbody>
<tr><td>Confirmação</td><td>Procuro o que apoia o que já penso</td><td>Perguntar: "o que me faria mudar de ideia?"</td></tr>
<tr><td>Ancoragem</td><td>O primeiro número puxa os seguintes</td><td>Fazer minha estimativa antes de ouvir outra</td></tr>
<tr><td>Disponibilidade</td><td>O que lembro com facilidade parece mais comum</td><td>Buscar a frequência real</td></tr>
<tr><td>Custo afundado</td><td>Continuo porque já gastei muito</td><td>Comparar só custos e benefícios futuros</td></tr>
<tr><td>Sobrevivência</td><td>Só vejo quem deu certo</td><td>Procurar quem tentou e não conseguiu</td></tr>
<tr><td>Excesso de confiança</td><td>Tenho mais certeza do que deveria</td><td>Registrar previsões e conferir depois</td></tr></tbody></table>
<p>Conhecer os nomes não basta para se proteger. É mais fácil ver um viés nos outros do que em si. Por isso, vale criar <strong>hábitos</strong>: anotar critérios, pedir que alguém discorde e registrar previsões. É também por isso que a SOPHIA pergunta sua confiança em cada resposta.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>O curso tem 200 alunos. Destes, 120 frequentaram o plantão e 100 foram aprovados. Entre os aprovados, 68 frequentaram o plantão. Os números foram criados para o exemplo.</p>
<h3>Primeira pergunta: comparado com o quê?</h3>
<table><thead><tr><th>Grupo</th><th>Alunos</th><th>Aprovados</th><th>Taxa</th></tr></thead><tbody>
<tr><td>Foi ao plantão</td><td>120</td><td>68</td><td>57%</td></tr><tr><td>Não foi</td><td>80</td><td>32</td><td>40%</td></tr></tbody></table>
<p>Agora existe uma comparação. Quem foi ao plantão passou mais. A diferença é de quase 17 pontos percentuais. Caso encerrado?</p>
<h3>Segunda pergunta: os grupos são parecidos?</h3>
<p>Alguém lembra da prova feita no primeiro dia de aula. Com ela, dá para separar quem já chegou com base forte.</p>
<table><thead><tr><th>Base inicial</th><th>Plantão</th><th>Alunos</th><th>Aprovados</th><th>Taxa</th></tr></thead><tbody>
<tr><td>Forte</td><td>Sim</td><td>80</td><td>56</td><td>70%</td></tr><tr><td>Forte</td><td>Não</td><td>20</td><td>14</td><td>70%</td></tr>
<tr><td>Fraca</td><td>Sim</td><td>40</td><td>12</td><td>30%</td></tr><tr><td>Fraca</td><td>Não</td><td>60</td><td>18</td><td>30%</td></tr></tbody></table>
<p>A diferença desapareceu. Entre alunos com a mesma base, ir ou não ao plantão não mudou a taxa. O plantão parecia aprovar porque atraía quem já estava mais preparado.</p>
<h3>O que decidir?</h3>
<ol><li>Os dados <strong>não apoiam</strong> tornar o plantão obrigatório do jeito que ele é.</li>
<li>Também não provam que ele é inútil. Pode ajudar em coisas que a aprovação não mede.</li>
<li>Surge uma pergunta melhor: por que os alunos com base fraca vão menos, e o que os ajudaria?</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Evidência perfeita não existe.</strong> Esperar por ela também é decidir, e pode custar caro.</li>
<li><strong>Nem tudo pode ser testado.</strong> Não se faz experimento com a segurança das pessoas. Nesses casos, usam-se o conhecimento existente e a prudência.</li>
<li><strong>Acusar o outro de viés não refuta o argumento.</strong> Alguém pode ter um viés e ainda assim estar certo. Examine as razões.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Avaliar uma decisão apenas pelo resultado.</li>
<li>Buscar dados depois de decidir, só para justificar.</li>
<li>Concluir que "não há evidência" significa "é falso".</li>
<li>Analisar por semanas algo que poderia ser testado amanhã.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: por que um bom resultado não prova uma boa decisão? Qual é a pergunta mais útil diante de um dado? O que fazer com o dinheiro que já foi gasto?</p>
<details><summary>Conferir</summary><ul>
<li>Porque o resultado também depende de sorte e de fatores fora do nosso controle.</li>
<li>"Comparado com o quê?"</li>
<li>Deixá-lo fora da conta. Só importam os custos e benefícios daqui para a frente.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Criação de valor (1.1):</strong> a disposição a pagar é uma hipótese a testar.</li>
<li><strong>Modelos de negócio (1.2):</strong> todo quadro é um conjunto de hipóteses.</li>
<li><strong>Estatística essencial (2.4):</strong> como saber se uma diferença é grande ou acaso.</li>
<li><strong>Pesquisa de mercado (5.1):</strong> como perguntar sem induzir a resposta.</li>
<li><strong>Diagnóstico (10.3):</strong> como organizar hipóteses em problemas complexos.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>TVERSKY, Amos; KAHNEMAN, Daniel. Judgment under Uncertainty: Heuristics and Biases. <em>Science</em>, v. 185, n. 4157, p. 1124-1131, 1974.</li>
<li>ARKES, Hal R.; BLUMER, Catherine. The Psychology of Sunk Cost. <em>Organizational Behavior and Human Decision Processes</em>, v. 35, p. 124-140, 1985.</li>
<li>PRONIN, Emily; LIN, Daniel Y.; ROSS, Lee. The Bias Blind Spot: Perceptions of Bias in Self Versus Others. <em>Personality and Social Psychology Bulletin</em>, v. 28, n. 3, p. 369-381, 2002. Trata da dificuldade de ver os próprios vieses.</li></ul>` }
],
exercicios: [
{ id: '1.3-01', tipo: 'escolha', comp: 'analise', secao: 'decisao',
  enunciado: 'Um gerente gastou toda a reserva da empresa em um lançamento, sem pesquisa nem plano de emergência. Deu muito certo. A diretoria quer que os outros gerentes sigam o exemplo. O que você diria?',
  dica: 'Imagine cem gerentes fazendo a mesma aposta. O que aconteceria com a maioria?',
  ops: [
    { t: 'Que o resultado mostra que ele tem boa intuição e merece confiança.', d: 'Pode ter intuição, mas um único caso não permite separá-la da sorte.', c: 'Dar mais liberdade com base nisso pode financiar uma segunda aposta, sem reserva para cobrir a perda.' },
    { t: 'Que é preciso avaliar o que ele sabia e o que arriscou.', forte: 1, d: 'Você separou decisão e resultado. Com a reserva inteira em jogo, um fracasso poderia ter fechado a empresa.', c: 'A diretoria pode comemorar o ganho e, ainda assim, não transformar o método em regra.' },
    { t: 'Que ele deveria ser punido, pois colocou a empresa em perigo.', d: 'Você enxergou o risco, mas concluiu rápido. Falta saber que regras existiam e quem autorizou.', c: 'Punir quem deu certo sem explicar o critério ensina a esconder riscos, não a avaliá-los.' },
    { t: 'Que outros gerentes devem copiar, mas com apostas um pouco menores.', d: 'Diminuir a aposta ajuda. Mas o método continua sem pesquisa e sem plano.', c: 'A empresa teria vários riscos menores e mal avaliados ao mesmo tempo.' }],
  comp_txt: 'As outras partem do resultado para julgar. A mais forte volta ao momento da decisão.',
  principio: 'Pergunte se a decisão era boa com o que se sabia na hora. O resultado chega depois, e traz sorte junto.' },
{ id: '1.3-02', tipo: 'escolha', comp: 'comunicacao', secao: 'evidencias',
  enunciado: 'Qual destas frases de um relatório é um fato, e não uma interpretação ou hipótese?',
  dica: 'Qual delas duas pessoas que discordam em tudo ainda poderiam conferir juntas?',
  ops: [
    { t: 'O atendimento piorou bastante no segundo semestre.', d: '"Piorou bastante" é uma avaliação. Falta dizer o que foi medido e qual é o padrão.', c: 'Cada leitor imaginará uma piora diferente e discutirá sem perceber que fala de outra coisa.' },
    { t: 'Os clientes desistem porque a espera é longa.', d: 'O "porque" traz uma explicação de causa. É uma hipótese razoável, mas precisa de teste.', c: 'Se a causa for outra, a empresa vai gastar para reduzir a espera e continuar perdendo clientes.' },
    { t: 'Na terça-feira, 40 pessoas entraram e 6 compraram.', forte: 1, d: 'Pode ser conferido com contagem e registros. Não diz se é bom ou ruim, nem por quê.', c: 'Serve de base comum para a discussão. A partir dele, cada um pode propor sua interpretação.' },
    { t: 'A maioria das pessoas só entra na loja para olhar.', d: 'Parece um fato, mas atribui uma intenção às pessoas. Elas podem querer comprar e não encontrar o que procuram.', c: 'Aceitar essa frase faria a loja ignorar problemas de preço, estoque ou atendimento.' }],
  comp_txt: 'As outras três misturam observação com julgamento, causa ou intenção.',
  principio: 'Comece pelo que todos podem conferir. Depois discuta o que significa.' },
{ id: '1.3-03', tipo: 'calculo', comp: 'analise', secao: 'evidencias', unidade_resp: 'pontos percentuais', rotulo: 'Sua resposta, em pontos percentuais',
  gera() { const a = sorteia(5, 9) * 5, d = sorteia(1, 3) * 5; return { a, b: a - d }; },
  enunciado: v => `Uma loja enviou um cupom a 200 clientes, e ${2 * v.a} compraram. Outros 600 clientes parecidos não receberam o cupom, e ${6 * v.b} compraram. Quantos pontos percentuais separam as taxas de compra dos dois grupos?`,
  resposta: v => v.a - v.b, dica: 'Os grupos têm tamanhos diferentes. Transforme cada um em porcentagem antes de comparar.',
  erros: [[v => Math.abs(6 * v.b - 2 * v.a), 'Você comparou quantidades. Como um grupo é três vezes maior, isso engana.'], [v => v.a, 'Essa é a taxa de quem recebeu o cupom. Falta comparar com a de quem não recebeu.'], [v => (v.a - v.b) / v.b * 100, 'Você calculou o aumento relativo, em porcentagem. A pergunta pede a diferença entre as duas taxas, em pontos percentuais.']],
  resolucao: v => `Com cupom: ${2 * v.a} ÷ 200 = ${v.a}%. Sem cupom: ${6 * v.b} ÷ 600 = ${v.b}%. Diferença: <strong>${v.a - v.b} pontos percentuais</strong>. Só é justo atribuir a diferença ao cupom se os grupos forem mesmo parecidos.`,
  principio: 'Compare taxas, não quantidades, quando os grupos têm tamanhos diferentes.' },
{ id: '1.3-04', tipo: 'escolha', comp: 'analise', secao: 'evidencias',
  enunciado: 'Uma rede percebe que suas lojas com mais vendedores vendem mais. A proposta é contratar vendedores para as lojas que vendem pouco. Qual é a melhor observação?',
  dica: 'Que outra característica poderia explicar, ao mesmo tempo, muitos vendedores e muitas vendas?',
  ops: [
    { t: 'As lojas podem ter mais vendedores porque já vendem mais.', forte: 1, d: 'A rede pode ter contratado onde o movimento era maior. A causa andaria no sentido contrário, ou viria do tamanho e do ponto.', c: 'Contratar em uma rua vazia aumentaria o custo, não o movimento. Um teste em lojas parecidas ajudaria a descobrir.' },
    { t: 'A proposta é boa, pois os dados mostram uma relação clara.', d: 'A relação existe, mas não diz qual coisa provoca a outra.', c: 'A rede poderia gastar com salários nas lojas que menos podem pagá-los.' },
    { t: 'A proposta é ruim, pois vendedores não influenciam as vendas.', d: 'Você trocou uma certeza por outra. Os dados também não mostram isso.', c: 'Se faltar gente para atender em algumas lojas, a rede perderia uma melhoria simples.' },
    { t: 'É preciso incluir mais lojas até a relação ficar mais forte.', d: 'Mais dados do mesmo tipo dariam mais certeza sobre a relação, não sobre a causa.', c: 'A rede teria um gráfico mais bonito e a mesma dúvida.' }],
  comp_txt: 'A resposta mais forte oferece outra explicação para os mesmos dados. É assim que se descobre o que falta testar.',
  principio: 'Quando duas coisas andam juntas, pergunte se a seta pode apontar para o outro lado.' },
{ id: '1.3-05', tipo: 'escolha', comp: 'financeiro', secao: 'vieses',
  enunciado: 'Uma empresa já gastou R$ 200 mil em um sistema próprio. Faltam R$ 100 mil para concluí-lo. Agora surgiu um sistema pronto que faz o mesmo, por R$ 40 mil. Os dois trariam R$ 60 mil de benefício. O que fazer?',
  dica: 'Quais valores ainda podem mudar com a decisão de hoje?',
  ops: [
    { t: 'Concluir o próprio, para não perder os R$ 200 mil investidos.', d: 'É o custo afundado em ação. Os R$ 200 mil já foram gastos em qualquer um dos caminhos.', c: 'A empresa gastaria mais R$ 100 mil para receber R$ 60 mil. A perda cresceria mais R$ 40 mil.' },
    { t: 'Adotar o pronto, pois é o único que compensa daqui para a frente.', forte: 1, d: 'Pronto: 60 − 40 = + R$ 20 mil. Próprio: 60 − 100 = − R$ 40 mil. O passado não entra na conta.', c: 'A diferença entre os caminhos é de R$ 60 mil. Vale registrar o que levou ao projeto anterior, para aprender com ele.' },
    { t: 'Abandonar os dois, pois o gasto total já supera o benefício.', d: 'Você percebeu que o projeto foi ruim, mas voltou a colocar o passado na conta.', c: 'A empresa deixaria de ganhar R$ 20 mil por causa de uma perda que não pode mais evitar.' },
    { t: 'Concluir o próprio, pois um sistema exclusivo vale mais no futuro.', d: 'Poderia ser um bom argumento, mas o enunciado diz que os dois fazem o mesmo e trazem o mesmo benefício.', c: 'Uma vantagem nova que surge só para salvar a decisão antiga merece desconfiança. Peça evidência.' }],
  comp_txt: 'As outras deixam o passado, ou uma promessa vaga, decidir. A mais forte compara apenas o que ainda está por vir.',
  principio: 'O dinheiro gasto ensina, mas não vota. Decida com o que ainda pode mudar.' },
{ id: '1.3-06', tipo: 'escolha', comp: 'financeiro', secao: 'vieses',
  enunciado: 'Um fornecedor pede R$ 50 mil por uma reforma. Depois de conversar, oferece por R$ 38 mil. Seu colega comemora: "Economizamos R$ 12 mil!". O que falta verificar?',
  dica: 'A economia foi medida em relação a quê? Quem escolheu esse número?',
  ops: [
    { t: 'Se o fornecedor aceita baixar ainda mais, já que cedeu fácil.', d: 'Insistir pode render algo, mas continua usando o número dele como ponto de partida.', c: 'Se a reforma valer R$ 25 mil, chegar a R$ 35 mil ainda pareceria uma vitória.' },
    { t: 'Se o desconto vale também para pagamento parcelado.', d: 'A condição de pagamento importa, mas só depois de saber se o preço faz sentido.', c: 'Parcelar um preço ruim o deixa mais confortável, não melhor.' },
    { t: 'Quanto a reforma custaria em outros orçamentos.', forte: 1, d: 'O primeiro número funcionou como âncora. Outros orçamentos mostram se R$ 38 mil é barato ou caro.', c: 'Com referência própria, a comparação deixa de depender de quem fez a primeira oferta.' },
    { t: 'Se a qualidade vai cair, pois um desconto assim é suspeito.', d: 'É uma dúvida legítima, mas também supõe que R$ 50 mil era o preço correto.', c: 'Sem referência, você não sabe se houve corte de qualidade ou só um primeiro preço inflado.' }],
  comp_txt: 'Todas as outras aceitam R$ 50 mil como medida. A mais forte pergunta se esse número merecia ser a medida.',
  principio: 'Um desconto só é bom em relação a uma referência que não foi escolhida por quem vende.' },
{ id: '1.3-07', tipo: 'escolha', comp: 'analise', secao: 'vieses',
  enunciado: 'Uma revista entrevistou 20 donos de empresas famosas. Quase todos largaram o emprego cedo para arriscar tudo. A matéria conclui: "Arriscar tudo é o segredo do sucesso". Qual é a principal falha?',
  dica: 'Quem não foi entrevistado, e por quê?',
  ops: [
    { t: 'Vinte pessoas são poucas. Seriam necessárias pelo menos duzentas.', d: 'Mais entrevistas dariam mais precisão, mas com o mesmo defeito de escolha.', c: 'Duzentos empresários famosos contariam a mesma história, com ainda mais autoridade.' },
    { t: 'Faltam as pessoas que também arriscaram tudo e fracassaram.', forte: 1, d: 'Se milhares fizeram o mesmo e quebraram, arriscar tudo não distingue quem dá certo.', c: 'O leitor pode copiar um hábito comum tanto ao sucesso quanto ao fracasso.' },
    { t: 'Os entrevistados podem ter mentido para parecer corajosos.', d: 'É possível. Mas, mesmo que todos dissessem a verdade, a conclusão não se sustentaria.', c: 'Confirmar os relatos daria segurança a uma comparação que nunca foi feita.' },
    { t: 'O sucesso deveria ser medido pela felicidade, não pela fama.', d: 'É uma boa discussão, mas troca o assunto sem corrigir o raciocínio.', c: 'Com outra medida de sucesso, ainda faltariam os que tentaram e não o alcançaram.' }],
  comp_txt: 'A falha está em quem ficou fora da amostra. Aumentá-la, conferi-la ou mudar o tema não resolve.',
  principio: 'Quem fracassou pode ter ficado fora da entrevista. Procure essas pessoas antes de copiar os que venceram.' },
{ id: '1.3-08', tipo: 'ordem', comp: 'analise', secao: 'decisao',
  enunciado: 'Sua equipe vai escolher um novo fornecedor importante. Coloque as etapas na ordem que mais protege contra vieses.',
  dica: 'O que precisa ser definido antes de alguém se apaixonar por uma opção?',
  itens: [['Definir o que se espera do fornecedor e o peso de cada critério.', 'Critérios criados antes não podem ser ajustados para favorecer alguém.'], ['Levantar várias opções, incluindo manter o atual.', 'Com uma opção só, não há com o que comparar.'], ['Cada pessoa avaliar as opções por conta própria.', 'Assim, a opinião de um não influencia a do outro.'], ['Reunir as avaliações e discutir as diferenças.', 'As discordâncias mostram o que alguém viu e os demais não.'], ['Decidir e registrar o que se espera que aconteça.', 'O registro permite conferir depois se o raciocínio estava certo.']],
  principio: 'Primeiro os critérios, depois as opções. Primeiro a opinião de cada um, depois a do grupo.' },
{ id: '1.3-09', tipo: 'escolha', comp: 'operacoes', secao: 'decisao',
  enunciado: 'Uma loja precisa tomar quatro decisões nesta semana. Só há tempo para analisar uma com profundidade. Qual?',
  dica: 'Para cada uma, imagine que deu errado. Quanto custa voltar atrás?',
  ops: [
    { t: 'Qual das duas vitrines montar para o próximo mês.', d: 'O efeito existe, mas a vitrine pode ser trocada em um dia.', c: 'Testar uma semana de cada ensinaria mais do que uma longa reunião.' },
    { t: 'Se abrirá aos domingos durante as próximas quatro semanas.', d: 'Afeta a equipe e merece conversa, mas tem prazo e pode ser encerrado.', c: 'O período já é um teste. Definir o que será medido basta para começar.' },
    { t: 'Se assinará um aluguel de dez anos, sem cláusula de saída.', forte: 1, d: 'O impacto é alto e quase não há volta. Aqui, uma semana de análise é barata.', c: 'Um erro acompanharia a loja por dez anos. A análise pode até mudar a pergunta: por que não negociar uma saída?' },
    { t: 'Se fará um pequeno pedido a um fornecedor desconhecido.', d: 'O desconhecido assusta, mas o pedido pequeno limita a perda.', c: 'O próprio pedido trará a informação que falta sobre a qualidade e o prazo.' }],
  comp_txt: 'As outras três podem ser desfeitas ou têm perda limitada. Nelas, experimentar é a melhor análise.',
  principio: 'Gaste seu cuidado onde não há volta. No resto, teste e aprenda.' },
{ id: '1.3-10', tipo: 'escrita', comp: 'comunicacao', secao: 'decisao',
  enunciado: 'Lembre de uma decisão importante que você tomou. Conte o que sabia na época, quais eram as alternativas e avalie a decisão sem usar o resultado como argumento.',
  referencia: 'Exemplo: decidi trocar de curso no segundo ano. Eu sabia que gostava pouco das matérias e que perderia um semestre. As alternativas eram continuar, trancar ou trocar. Conversei com dois alunos do curso novo, mas ambos estavam felizes. Não procurei ninguém que tivesse desistido. Foi uma decisão razoável, porque considerei três caminhos e o custo de voltar era aceitável. O ponto fraco foi ouvir só quem gostava. O fato de ter dado certo não corrige essa falha.',
  criterios: ['Descreveu o que sabia na época, sem misturar com o que soube depois.', 'Citou mais de uma alternativa.', 'Separou a qualidade da decisão do resultado.', 'Reconheceu uma falha ou um possível viés.', 'Disse o que faria diferente no processo.'],
  principio: 'Avaliar o processo ensina mesmo quando o resultado foi bom.' },
{ id: '1.3-O1', oraculo: 1, tipo: 'escolha', comp: 'pessoas', secao: 'vieses',
  enunciado: 'Uma equipe está animada com um novo produto. Na reunião final, todos trazem pesquisas favoráveis. Qual pergunta mais ajudaria?',
  dica: 'Se existisse uma notícia ruim, essa reunião a encontraria?',
  ops: [
    { t: 'Alguém tem alguma objeção antes de aprovarmos o lançamento hoje?', d: 'A intenção é boa, mas, em um grupo animado, discordar em público custa caro.', c: 'O silêncio seria lido como acordo, e a dúvida apareceria só depois do lançamento.' },
    { t: 'O que precisaríamos descobrir para desistir do lançamento?', forte: 1, d: 'Obriga todos a imaginar evidências contrárias e a definir um limite. Discordar passa a ser a tarefa.', c: 'Se a resposta for "nada", a equipe não está avaliando, está comemorando. Se houver uma, já se sabe o que verificar.' },
    { t: 'Podemos conseguir mais pesquisas que apoiem o produto?', d: 'Aumenta a pilha do mesmo lado. É o viés de confirmação com mais trabalho.', c: 'A confiança cresceria sem que o risco diminuísse.' },
    { t: 'Quem será responsável se o produto fracassar?', d: 'Responsabilidade importa, mas a pergunta provoca defesa, não reflexão.', c: 'As pessoas passariam a esconder dúvidas para não parecerem culpadas.' }],
  comp_txt: 'Só a resposta mais forte procura ativamente a evidência que falta e a torna segura de mencionar.',
  principio: 'Uma opinião que nada poderia mudar não é uma conclusão, é uma torcida.' },
{ id: '1.3-O2', oraculo: 1, tipo: 'calculo', comp: 'analise', secao: 'decisao', unidade_resp: 'mil reais', rotulo: 'Sua resposta, em milhares de reais',
  gera() { for (;;) { const v = { x: sorteia(3, 6), g: sorteia(6, 12), l: sorteia(1, 4) }; if (v.x * v.g > (10 - v.x) * v.l) return v; } },
  enunciado: v => `Um projeto tem ${v.x * 10}% de chance de ganhar R$ ${v.g * 10} mil. Se não der certo, perde R$ ${v.l * 10} mil. Em média, se projetos assim fossem repetidos muitas vezes, quanto cada um renderia?`,
  resposta: v => v.x * v.g - (10 - v.x) * v.l, dica: 'Multiplique cada resultado pela sua chance. Não esqueça que a perda também tem uma.',
  erros: [[v => v.x * v.g, 'Você considerou só o ganho. Falta descontar a perda, com a chance dela.'], [v => v.g * 10 - v.l * 10, 'Você descontou a perda do ganho sem usar as chances. Nunca acontecem os dois juntos.'], [v => v.x * v.g - v.l * 10, 'Você descontou a perda inteira. Ela só acontece quando o projeto não dá certo.'], [v => v.x * v.g + (10 - v.x) * v.l, 'As contas estão certas, mas a perda deve ser subtraída.']],
  resolucao: v => { const r = v.x * v.g - (10 - v.x) * v.l; return `Ganho: ${v.x * 10}% de ${v.g * 10} = ${v.x * v.g}. Perda: ${100 - v.x * 10}% de ${v.l * 10} = ${(10 - v.x) * v.l}. Média: ${v.x * v.g} − ${(10 - v.x) * v.l} = <strong>${r} mil reais</strong>. Em uma única tentativa, porém, esse valor nunca ocorre: ou se ganham ${v.g * 10} mil, ou se perdem ${v.l * 10} mil. Uma média positiva não basta se a empresa não puder suportar a perda.`; },
  principio: 'A média ajuda a comparar apostas. Mas só vale para quem consegue sobreviver às perdas até ela aparecer.' },
{ id: '1.3-O3', oraculo: 1, liga: ['1.1', '1.3'], tipo: 'escolha', comp: 'mercado', secao: 'evidencias',
  enunciado: 'Uma loja perguntou a 300 clientes se pagariam R$ 5 a mais por uma embalagem reciclável. 85% disseram que sim. O custo extra é de R$ 3. O gerente concluiu que cada venda criará R$ 2 a mais de valor. Qual é o melhor próximo passo?',
  dica: 'A disposição a pagar foi observada ou declarada?',
  ops: [
    { t: 'Adotar a embalagem em tudo, pois 85% é uma maioria clara.', d: 'A maioria é grande, mas mede o que as pessoas dizem. Dizer sim na pesquisa não custou nada.', c: 'A loja aumentaria preço e custo de tudo com base em uma resposta que não custou nada a quem a deu.' },
    { t: 'Desistir, pois as pessoas sempre mentem em pesquisas.', d: 'Você desconfiou com razão, mas exagerou. A pesquisa indica interesse, só não mede a disposição real.', c: 'A loja poderia abandonar uma melhoria que parte dos clientes valoriza de verdade.' },
    { t: 'Oferecer as duas embalagens, com os dois preços, e contar as vendas.', forte: 1, d: 'Com dinheiro em jogo, a escolha revela a disposição a pagar. E mostra quem valoriza a mudança.', c: 'Se poucos escolherem, a loja evita um erro caro. Se muitos escolherem, os R$ 2 deixam de ser suposição.' },
    { t: 'Repetir a pesquisa com três mil clientes, para aumentar bastante a precisão.', d: 'Mais respostas tornariam o número mais preciso, sem mudar o que ele mede.', c: 'Três mil opiniões gratuitas continuam sendo opiniões gratuitas.' }],
  comp_txt: 'O cálculo da unidade 1.1 está certo, mas usa uma disposição a pagar que ninguém verificou. A unidade 1.3 mostra como verificá-la.',
  principio: 'Uma conta correta sobre um número suposto continua sendo uma suposição.' },
{ id: '1.3-O4', oraculo: 1, liga: ['1.2', '1.3'], tipo: 'escolha', comp: 'estrategia', secao: 'evidencias',
  enunciado: 'Um serviço de assinatura para pequenos comerciantes foi testado com 50 amigos da equipe. 40% assinaram. O plano de negócio usa 40% como taxa esperada. Qual é o problema mais grave?',
  dica: 'Por que essas 50 pessoas disseram sim? O mesmo motivo valerá para um desconhecido?',
  ops: [
    { t: 'Cinquenta pessoas é um grupo pequeno demais para qualquer teste.', d: 'O tamanho limita a precisão, mas não é o maior problema. Quinhentos amigos também enganariam.', c: 'A equipe poderia ampliar o teste com mais conhecidos e ficar ainda mais confiante no número errado.' },
    { t: 'Amigos têm outros motivos para assinar.', forte: 1, d: 'Eles podem assinar por afeto ou curiosidade, e talvez nem sejam comerciantes. Não representam o público do qual o modelo depende.', c: 'Se a taxa real for 4%, a receita será dez vezes menor do que a planejada. Um teste com comerciantes desconhecidos traria a resposta.' },
    { t: 'A taxa deveria ser de pelo menos 50% para o negócio valer a pena.', d: 'Não existe uma taxa mínima universal. Depende do preço, do custo e do público disponível.', c: 'A equipe descartaria um bom modelo, ou aprovaria um ruim, por um limite inventado.' },
    { t: 'O teste deveria ter sido gratuito, para atrair mais interessados.', d: 'Gratuito, mediria curiosidade. Cobrar foi uma das coisas certas nesse teste.', c: 'A taxa subiria, e com ela a ilusão sobre quantos pagariam depois.' }],
  comp_txt: 'O segmento de clientes, na unidade 1.2, define com quem testar. A unidade 1.3 lembra que o teste vale para quem se parece com os testados.',
  principio: 'Teste com quem não tem motivo para agradar você.' }
]});
