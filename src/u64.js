CONTEUDO.unidades.push({
id: '6.4', titulo: 'Execução e indicadores', modulo: 6, revisado: '24/12/2026',
objetivos: ['Transformar uma escolha estratégica em ações com responsável e prazo.', 'Escolher poucos indicadores que mostrem causa e resultado.', 'Prever como uma meta pode distorcer o comportamento.'],
abertura: {
  enunciado: 'Uma rede de hotéis decidiu ser "a melhor em resolver problemas do hóspede". Seis meses depois, o painel da diretoria tem 47 indicadores, quase todos no verde. Mesmo assim, só 20% dos hóspedes voltam, como antes. O que você faria?',
  ops: [
    { t: 'Criaria um indicador de satisfação, que está faltando.', r: 'Seria o 48º. Se os outros 47 não ajudaram ninguém a decidir, o problema não é falta de números.' },
    { t: 'Cortaria o painel, ligando poucos números à estratégia.', r: 'Este caminho obriga a responder à pergunta difícil: se resolvemos melhor os problemas, o que deve mudar primeiro, e o que muda depois? A demonstração usa só quatro números.' },
    { t: 'Daria um bônus aos gerentes que aumentassem a volta.', r: 'O bônus vai fazer o número mudar. A questão é como. Um gerente pode ganhar a volta do hóspede ou comprá-la com descontos. Veja o que a unidade diz sobre metas.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Tudo verde, e nada mudou. O que o painel está medindo?</p><!--ABERTURA-->` },
{ id: 'desdobrar', t: 'Da escolha à segunda-feira', h: `
<p>"Ser a melhor em resolver problemas" é uma direção. Ninguém consegue fazê-la às 9h de segunda-feira. Executar é traduzir a direção em algo que uma pessoa faça de modo diferente.</p>
<table><thead><tr><th>Degrau</th><th>Pergunta</th><th>No hotel</th></tr></thead><tbody>
<tr><td>Escolha</td><td>Em que seremos diferentes?</td><td>Resolver o problema na primeira conversa</td></tr>
<tr><td>Ação</td><td>O que muda no trabalho?</td><td>O recepcionista pode gastar até R$ 200 sem pedir autorização</td></tr>
<tr><td>Responsável</td><td>Quem responde por isso?</td><td>Uma pessoa com nome, não "a equipe"</td></tr>
<tr><td>Prazo</td><td>Quando estará pronto?</td><td>Todas as recepções treinadas em 60 dias</td></tr>
<tr><td>Renúncia</td><td>O que vamos parar de fazer?</td><td>O relatório diário que ninguém lê</td></tr></tbody></table>
<p>A última linha é a mais esquecida. Uma prioridade nova sem nada que saia da lista é só mais trabalho. E, quando tudo é prioridade, cada um escolhe a sua.</p>
<h3>A pergunta que revela o problema</h3>
<p>Pergunte a três pessoas da linha de frente: "Qual é a nossa prioridade, e o que você faz diferente por causa dela?". Se vierem três respostas, a estratégia ainda está na sala da diretoria.</p>` },
{ id: 'indicadores', t: 'Medir a causa e o resultado', h: `
<p>Há dois tipos de indicador, e um bom painel precisa dos dois:</p>
<ul>
<li><strong>De resultado:</strong> mostra o que aconteceu. O lucro, a parcela de hóspedes que voltam. É o que importa, mas chega tarde.</li>
<li><strong>De causa:</strong> mostra o que deve produzir o resultado. Os problemas resolvidos na primeira conversa. Chega cedo, e dá para agir sobre ele.</li></ul>
<h3>Uma corrente de quatro elos</h3>
<p>Em 1992, Robert Kaplan e David Norton propuseram olhar a empresa por quatro lados, para não depender só das finanças. Lidos de baixo para cima, eles contam uma história:</p>
<div class="conta"><p>Pessoas aprendem → processos melhoram → clientes percebem → finanças respondem</p></div>
<p>Escrever essa corrente é fazer uma <strong>hipótese</strong>: "se treinarmos a recepção, mais problemas serão resolvidos, mais gente voltará, e a receita crescerá". Os indicadores servem para testar cada seta, não só para enfeitar cada caixa.</p>
<h3>Um indicador completo</h3>
<p>Antes de aceitar um número no painel, peça cinco coisas: a definição exata, o ponto de partida, a meta com prazo, o responsável e <strong>a decisão que ele pode mudar</strong>. Se ninguém souber dizer a última, retire-o.</p>
<p class="pense"><strong>Pense:</strong> que número você acompanha na sua vida: passos, notas, gastos? Que decisão ele já mudou?</p>` },
{ id: 'distorcoes', t: 'Quando a meta atrapalha', h: `
<p>Metas claras e desafiadoras costumam melhorar o desempenho. Há muitos estudos sobre isso. Mas em 2009 Lisa Ordóñez e colegas argumentaram que os efeitos colaterais recebem pouca atenção: foco estreito, riscos exagerados, trapaça e perda da vontade de cooperar.</p>
<p>A causa é simples. A meta mede <strong>uma parte</strong> do que você quer. As pessoas atendem à parte medida, e o resto paga a conta. Você já viu isso na unidade 1.4, com a central que premiava ligações curtas.</p>
<h3>Três proteções</h3>
<ol>
<li><strong>Ande com pares.</strong> Para cada meta, um número que piora se ela for atingida do jeito errado. Rapidez com qualidade. Vendas com cancelamentos.</li>
<li><strong>Pergunte como trapacear.</strong> Antes de anunciar a meta, peça à equipe: "Como vocês bateriam isso sem melhorar nada?". As respostas mostram o que falta proteger.</li>
<li><strong>Separe aprender de premiar.</strong> Se todo número vira bônus, ninguém mostra os ruins. Alguns devem servir só para entender.</li></ol>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>A rede trocou os 47 indicadores por quatro, um para cada elo, em um hotel de 1.000 hóspedes por mês. Os números foram criados para o exemplo.</p>
<table><thead><tr><th>Elo</th><th>Indicador</th><th>Mês 0</th><th>Mês 3</th><th>Mês 6</th></tr></thead><tbody>
<tr><td>Pessoas</td><td>Recepcionistas treinados</td><td>0%</td><td>100%</td><td>100%</td></tr>
<tr><td>Processo</td><td>Problemas resolvidos na 1ª conversa</td><td>55%</td><td>74%</td><td>78%</td></tr>
<tr><td>Cliente</td><td>Hóspedes que voltam, sobre os 1.000 do início</td><td>20%</td><td>21%</td><td>26%</td></tr>
<tr><td>Finanças</td><td>Margem extra por mês</td><td>R$ 0</td><td>R$ 1.500</td><td>R$ 9.000</td></tr></tbody></table>
<figure><svg viewBox="0 0 520 240" class="graf" role="img" aria-label="Problemas resolvidos na primeira conversa sobem de 55% para 78%, com a maior parte até o mês 3. Hóspedes que voltam ficam em 20% até o mês 2 e chegam a 26% no mês 6.">
<path class="eixo" d="M50 10V200H440"/><path class="guia" d="M245 10V200"/>
<path class="l1" d="M50 90L115 80L180 64L245 52L310 48L375 46L440 44"/><path class="l2" d="M50 160L115 160L180 160L245 158L310 154L375 151L440 148"/>
<text x="44" y="94" text-anchor="end">55%</text><text x="44" y="164" text-anchor="end">20%</text><text class="t1" x="448" y="48">78%</text><text class="t2" x="448" y="152">26%</text>
<text class="t1" x="258" y="80">Resolvidos na 1ª conversa</text><text class="t2" x="258" y="184">Hóspedes que voltam</text>
<text x="50" y="222" text-anchor="middle">0</text><text x="245" y="222" text-anchor="middle">Mês 3</text><text x="440" y="222" text-anchor="middle">6</text></svg><figcaption>No mês 3, a causa já tinha mudado. O resultado, quase nada.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>Quanto valem os 6 pontos?</strong> 6% de 1.000 hóspedes são 60 a mais por mês. Cada um deixa R$ 150 de margem: R$ 9.000. O programa custa R$ 4.000. Sobram R$ 5.000 por mês.</li>
<li><strong>O que aconteceria sem o indicador de causa?</strong> No mês 3, a diretoria veria R$ 1.500 de margem contra R$ 4.000 de custo e cancelaria o programa.</li>
<li><strong>E se os problemas resolvidos não tivessem subido?</strong> O defeito estaria no treinamento.</li>
<li><strong>E se tivessem subido, e ninguém voltasse?</strong> A hipótese estaria errada: resolver problemas não seria o que traz o hóspede de volta. Também é bom descobrir isso.</li>
<li><strong>Qual par protege a meta?</strong> O gasto médio por problema. Sem ele, seria fácil "resolver" tudo dando uma diária grátis.</li>
<li><strong>O que ainda é suposição?</strong> Que o aumento veio do programa. Comparar com um hotel da rede que ainda não o adotou ajudaria a separar isso da temporada.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Nem tudo que importa se mede bem.</strong> Confiança e cuidado aparecem mal em painéis. Converse também.</li>
<li><strong>Painel não executa.</strong> Ele mostra onde olhar. Alguém precisa ir lá.</li>
<li><strong>A corrente pode estar errada.</strong> Se a causa melhora e o resultado não, reveja a hipótese, não só o esforço.</li>
<li><strong>O tempo da resposta varia.</strong> Defina antes quanto esperar, para não desistir cedo nem insistir para sempre.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Medir o que é fácil, e não o que importa.</li>
<li>Ter dez prioridades.</li>
<li>Contar atividades: "fizemos 12 treinamentos".</li>
<li>Culpar a equipe por números que ela não controla.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: o que transforma uma direção em execução? Por que medir causas e resultados? Como proteger uma meta?</p>
<details><summary>Conferir</summary><ul>
<li>Uma ação concreta, com responsável, prazo e algo que se deixa de fazer.</li>
<li>O resultado mostra se valeu, mas chega tarde. A causa avisa cedo e permite agir.</li>
<li>Com um segundo número, que piora se a meta for atingida do jeito errado.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Ética (1.4):</strong> metas que empurram as pessoas para o erro.</li>
<li><strong>Processos (8.1):</strong> onde o trabalho muda de verdade.</li>
<li><strong>Desempenho (9.3):</strong> metas e retorno para pessoas.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>CABRAL, Sandro. <em>Strategy for Public and Nonprofit Organizations</em>: An Applied Perspective. Cham: Springer, 2024. O capítulo 5 trata de indicadores quando o lucro não é a medida. Em inglês.</li>
<li>KENNEDY, Reed (adapt.). <em>Strategic Management</em>. Blacksburg: Virginia Tech Publishing, 2020. Trata também de como medir o desempenho. Gratuito, em inglês.</li>
<li>KAPLAN, Robert S.; NORTON, David P. The Balanced Scorecard: Measures That Drive Performance. <em>Harvard Business Review</em>, jan.-fev. 1992.</li>
<li>ORDÓÑEZ, Lisa D. et al. Goals Gone Wild: The Systematic Side Effects of Overprescribing Goal Setting. <em>Academy of Management Perspectives</em>, v. 23, n. 1, p. 6-16, 2009.</li></ul>` }
],
exercicios: [
{ id: '6.4-01', tipo: 'escolha', comp: 'estrategia', secao: 'desdobrar',
  enunciado: 'O plano de uma rede de lojas diz: "Prioridade do ano: encantar o cliente. Responsável: todos. Prazo: contínuo". Seis meses depois, nada mudou. O que mais faltou?',
  dica: 'O que o vendedor da loja deveria fazer de diferente amanhã?',
  ops: [
    { t: 'Uma campanha interna para motivar as equipes das lojas.', d: 'Motivadas a fazer o quê? O plano não diz.', c: 'Haveria cartazes nas paredes e as mesmas rotinas.' },
    { t: 'Uma palavra mais clara do que "encantar", como "satisfazer".', d: 'Trocar a palavra não cria uma ação.', c: 'O plano ficaria mais sóbrio e igualmente parado.' },
    { t: 'Uma mudança concreta no trabalho, com um dono e uma data.', forte: 1, d: 'Por exemplo: "a partir de março, toda troca se resolve em 5 minutos, sem gerente. Responsável: Lívia". Isso alguém consegue fazer e conferir.', c: 'Também aparece o que sai da lista, como o formulário de três vias que torna a troca demorada.' },
    { t: 'Uma cobrança mais dura da diretoria sobre os gerentes.', d: 'Cobrar um pedido vago produz explicações, não mudanças.', c: 'Os gerentes escreveriam relatórios sobre encantamento.' }],
  comp_txt: 'Quando todos são responsáveis e o prazo é sempre, ninguém está atrasado.',
  principio: 'Uma prioridade existe quando alguém faz algo diferente por causa dela.' },
{ id: '6.4-02', tipo: 'escolha', comp: 'analise', secao: 'indicadores',
  enunciado: 'Uma escola quer que menos alunos abandonem o curso. Ela já mede quantos abandonam por semestre. Qual indicador mais ajudaria a agir a tempo?',
  dica: 'O que acontece com o aluno semanas antes de ele sair?',
  ops: [
    { t: 'O número de alunos que saíram, agora por mês.', d: 'Chega mais cedo do que por semestre, mas ainda conta quem já foi.', c: 'A escola saberia da perda mais rápido, e não antes dela.' },
    { t: 'Alunos com duas faltas seguidas que ninguém procurou.', forte: 1, d: 'É um sinal que vem antes da saída e já aponta a ação: procurar.', c: 'Falta confirmar que faltas seguidas antecedem mesmo o abandono. Os registros dos últimos anos podem dizer.' },
    { t: 'A nota média de satisfação na festa de fim de ano.', d: 'Quem está para sair provavelmente não estará na festa.', c: 'O número seria alto e só ouviria quem ficou.' },
    { t: 'Quantas reuniões a equipe fez sobre abandono.', d: 'Mede esforço, não efeito.', c: 'A escola poderia bater a meta de reuniões e perder os mesmos alunos.' }],
  comp_txt: 'O resultado diz o que se perdeu. A causa diz a quem telefonar hoje.',
  principio: 'Um bom indicador de causa chega antes do problema e já sugere o que fazer.' },
{ id: '6.4-03', tipo: 'calculo', comp: 'analise', secao: 'indicadores', unidade_resp: '%', rotulo: 'Sua resposta, em % (só o número)',
  gera() { const h = [20, 25, 40][sorteia(0, 2)], b = sorteia(5, 9) * 5; return { b, m: b + h, a: b + h * [20, 40, 60, 80][sorteia(0, 3)] / 100 }; },
  enunciado: v => `Um hotel resolvia ${v.b}% dos problemas na primeira conversa. A meta é chegar a ${v.m}%. Hoje está em ${v.a}%. Que parte do caminho, do ponto de partida à meta, já foi percorrida?`,
  resposta: v => (v.a - v.b) / (v.m - v.b) * 100, dica: 'Qual é a distância total? Quanto dela já foi vencido?',
  erros: [[v => Math.round(v.a / v.m * 10000) / 100, 'Você dividiu o número de hoje pela meta. Isso conta como avanço o que já existia no início.'], [v => v.a - v.b, 'Esses são os pontos ganhos. Compare com os pontos que era preciso ganhar.'], [v => (v.m - v.a) / (v.m - v.b) * 100, 'Essa é a parte que ainda falta.'], [v => Math.round((v.a - v.b) / v.b * 10000) / 100, 'Você comparou o avanço com o ponto de partida, e não com o caminho.']],
  resolucao: v => { const x = (v.a - v.b) / (v.m - v.b) * 100; return `Caminho: ${v.m} − ${v.b} = ${v.m - v.b} pontos. Percorrido: ${v.a} − ${v.b} = ${v.a - v.b}. ${v.a - v.b} ÷ ${v.m - v.b} = <strong>${x}%</strong>. Um painel que mostrasse "${Math.round(v.a / v.m * 100)}% da meta" pareceria mais animador e diria menos.`; },
  principio: 'Meça o avanço a partir de onde se começou, não do zero.' },
{ id: '6.4-04', tipo: 'escolha', comp: 'operacoes', secao: 'distorcoes',
  enunciado: 'Um serviço de entregas criou a meta "95% das entregas no prazo". O número foi de 82% para 96% em dois meses, e as reclamações aumentaram. Os entregadores marcam "cliente ausente" quando vão se atrasar, e a entrega sai da conta. O que fazer?',
  dica: 'Que segundo número teria denunciado isso no primeiro mês?',
  ops: [
    { t: 'Punir quem marcou "ausente" sem ter ido ao endereço.', d: 'A trapaça precisa parar, mas a meta continuará pedindo por ela.', c: 'Surgiria outro jeito de tirar o atraso da conta.' },
    { t: 'Baixar a meta para 88%, para reduzir a pressão.', d: 'Alivia um pouco. A brecha continua aberta.', c: 'O número seria mais fácil de alcançar, com ou sem entrega.' },
    { t: 'Abandonar as metas, pois sempre causam distorções.', d: 'Sem medida, os 82% originais também passariam despercebidos.', c: 'O serviço trocaria um número enganoso por nenhum.' },
    { t: 'Contar o que chega de primeira e vigiar os "ausentes".', forte: 1, d: 'Muda a definição para o que o cliente quer e cria um par que denuncia o atalho.', c: 'Convém também perguntar por que as entregas atrasam. Se as rotas são impossíveis, a trapaça era um aviso.' }],
  comp_txt: 'O número melhorou porque a conta mudou, não a entrega.',
  principio: 'Se dá para bater a meta sem melhorar nada, alguém vai descobrir como.' },
{ id: '6.4-05', tipo: 'escolha', comp: 'estrategia', secao: 'desdobrar',
  enunciado: 'Uma empresa de 60 pessoas aprovou 14 "projetos prioritários" para o ano. Em junho, todos estão pela metade. O diretor quer contratar um gerente de projetos para cobrar os prazos. Qual é a melhor sugestão?',
  dica: 'As mesmas pessoas trabalham em quantos projetos?',
  ops: [
    { t: 'Escolher três para terminar e parar os outros, por ora.', forte: 1, d: 'Com 14 frentes, ninguém termina nada. Um projeto pela metade custa e ainda não rende.', c: 'A conversa difícil será sobre os 11 que esperam. Mas eles já estavam parados, só que sem ninguém admitir.' },
    { t: 'Contratar o gerente, pois falta alguém que organize tudo.', d: 'Organizar 14 filas para as mesmas 60 pessoas não cria tempo.', c: 'O atraso continuaria, agora com relatórios semanais.' },
    { t: 'Dividir as pessoas, com uma pequena equipe em cada projeto.', d: 'Quatro pessoas por projeto, e a rotina da empresa por fazer.', c: 'Todos avançariam um pouco, e nenhum chegaria ao fim.' },
    { t: 'Estender todos os prazos até dezembro, de forma realista.', d: 'É mais honesto, mas adia os 14 resultados ao mesmo tempo.', c: 'Em dezembro, haveria 14 projetos quase prontos.' }],
  comp_txt: 'O problema parece ser de cobrança. É de escolha.',
  principio: 'Prioridade no plural demais deixa de ser prioridade.' },
{ id: '6.4-06', tipo: 'ordem', comp: 'estrategia', secao: 'desdobrar',
  enunciado: 'Uma livraria decidiu ser a melhor em recomendar livros. Coloque os passos da execução na ordem mais sensata.',
  dica: 'Primeiro, a ação. O indicador vem para testar a hipótese.',
  itens: [['Dizer o que muda no trabalho de quem atende.', 'Por exemplo, perguntar qual foi o último livro de que a pessoa gostou.'], ['Escrever por que isso traria resultado.', 'Boa indicação → cliente satisfeito → volta → vendas. É a hipótese.'], ['Escolher um indicador de causa e um de resultado.', 'Um para cada ponta da corrente, com o ponto de partida medido.'], ['Começar em uma loja, com um responsável e um prazo.', 'Uma loja sem a mudança serve de comparação.'], ['Comparar com o esperado e ampliar, ajustar ou parar.', 'Se a causa subiu e o resultado não, reveja a hipótese.']],
  principio: 'Ação, hipótese, medida, teste e decisão.' },
{ id: '6.4-07', tipo: 'calculo', comp: 'analise', secao: 'indicadores', unidade_resp: 'unidades', rotulo: 'Sua resposta, em unidades por mês',
  gera() { let v; do { const k = [4, 6, 8, 9][sorteia(0, 3)], r = 12 - k, x = sorteia(8, 20) * 10, y = sorteia(8, 20) * 10; v = { k, d: k * x, m: k * x + r * y, x, y }; } while (v.x === v.y || v.m % 12); return v; },
  enunciado: v => `A meta do ano é vender ${v.m.toLocaleString('pt-BR')} unidades. Em ${v.k} meses, foram vendidas ${v.d.toLocaleString('pt-BR')}. Quantas é preciso vender por mês, em média, até dezembro?`,
  resposta: v => v.y, dica: 'Quanto falta? Em quantos meses?',
  erros: [[v => v.m / 12, 'Essa era a média necessária no começo do ano.'], [v => v.x, 'Esse é o ritmo de até agora.'], [v => Math.round((v.m - v.d) / 12 * 100) / 100, 'O que falta deve ser dividido pelos meses que restam, não por doze.'], [v => v.m - v.d, 'Esse é o total que falta. Divida pelos meses restantes.']],
  resolucao: v => `Faltam ${(v.m - v.d).toLocaleString('pt-BR')} em ${12 - v.k} meses: <strong>${v.y}</strong> por mês. O ritmo até aqui foi de ${v.x}. ${v.y > v.x ? `É preciso vender ${Math.round((v.y / v.x - 1) * 100)}% mais por mês. Pergunte o que vai mudar para que isso aconteça. Se a resposta for "vamos nos esforçar", reveja a meta ou o plano.` : 'O ritmo atual basta, com folga. Vale perguntar se a meta era fácil demais ou se algo funcionou bem e merece ser repetido.'}`,
  principio: 'Traduza a meta em ritmo. É aí que se vê se ela ainda é possível.' },
{ id: '6.4-08', tipo: 'escolha', comp: 'analise', secao: 'demonstracao',
  enunciado: 'Uma fábrica apostou: menos acidentes levariam a mais produtividade. Em um ano, os acidentes caíram 60%. A produtividade ficou igual. O diretor quer encerrar o programa de segurança. Qual é a melhor leitura?',
  dica: 'A segurança só vale pelo que faz com a produtividade?',
  ops: [
    { t: 'O programa falhou, pois não trouxe o resultado esperado.', d: 'Falhou uma das setas, não o programa. Ele fez o que fazia: evitou acidentes.', c: 'A fábrica voltaria a machucar pessoas por causa de uma hipótese errada sobre lucro.' },
    { t: 'É preciso esperar mais um ano, pois o efeito demora.', d: 'Pode demorar, mas a decisão de manter a segurança não deveria depender disso.', c: 'Em um ano, a mesma pergunta voltaria, com a mesma ameaça.' },
    { t: 'Os dados devem estar errados, pois a relação é conhecida.', d: 'Vale conferir os dados. Mas rejeitá-los porque contrariam a hipótese é o caminho do autoengano.', c: 'A fábrica perderia a chance de descobrir o que limita a produtividade.' },
    { t: 'A hipótese falhou, mas menos acidentes já é um bom resultado.', forte: 1, d: 'Separa duas coisas: a ligação com a produtividade, que não apareceu, e o valor de não ferir ninguém, que independe dela.', c: 'O programa continua por seu próprio motivo, e a busca pelo que trava a produtividade recomeça em outro lugar.' }],
  comp_txt: 'O diretor julgou uma coisa boa só pela utilidade que esperava dela.',
  principio: 'Quando uma seta da corrente falha, reveja a seta. Não descarte o que é bom em si.' },
{ id: '6.4-09', tipo: 'escolha', comp: 'pessoas', secao: 'distorcoes',
  enunciado: 'Uma diretora propõe um bônus alto para cada vendedor que bater a meta individual de vendas. As vendas grandes dependem de dois ou três vendedores trabalhando juntos por meses. O que é mais provável que aconteça?',
  dica: 'O que um vendedor faz com uma boa pista que serviria a um colega?',
  ops: [
    { t: 'Todos venderão mais, pois o bônus motiva cada um.', d: 'Pode motivar cada um a vender sozinho, o que não é o que as vendas grandes pedem.', c: 'As pequenas subiriam por um tempo, e as grandes perderiam ajuda.' },
    { t: 'Os vendedores guardarão informações e evitarão ajudar.', forte: 1, d: 'Ajudar passa a custar dinheiro. A meta individual castiga a cooperação de que a empresa depende.', c: 'Uma parte do bônus pela equipe, ou pelas vendas conjuntas, mudaria o cálculo. E convém perguntar a eles como a regra poderia dar errado.' },
    { t: 'Nada mudará, pois bons vendedores não ligam para bônus.', d: 'Um bônus alto costuma mudar comportamentos. A dúvida é quais.', c: 'A diretora seria pega de surpresa pelo que a regra ensinou.' },
    { t: 'Os melhores pedirão demissão, por não gostarem de metas.', d: 'Os melhores talvez sejam os que mais ganhem no começo.', c: 'O problema apareceria nos clientes grandes, e não na lista de demissões.' }],
  comp_txt: 'A pergunta não é se o bônus funciona. É o que ele compra e o que ele expulsa.',
  principio: 'Antes de premiar, veja que comportamento a regra vai tornar caro.' },
{ id: '6.4-10', tipo: 'escrita', comp: 'estrategia', secao: 'indicadores',
  enunciado: 'Escolha um objetivo seu ou de uma organização que você conhece. Escreva uma ação concreta, a corrente que liga essa ação ao resultado, um indicador de causa, um de resultado e um par que denuncie se a meta for batida do jeito errado.',
  referencia: 'Exemplo: a biblioteca comunitária quer que mais crianças leiam. Ação: aos sábados, às 10h, a voluntária Rute lê um capítulo e empresta o livro. Corrente: ouvir o começo → querer o resto → levar para casa → ler → voltar. Causa: livros emprestados depois da leitura, hoje 4 por sábado, meta de 12 em dois meses. Resultado: crianças que voltam no mês seguinte, hoje 9. Par: livros devolvidos sem terem sido abertos, que eu descobriria com uma pergunta rápida: "Qual parte foi a mais legal?". Sem o par, seria fácil empurrar um livro a cada criança na saída. Se os empréstimos subirem e as crianças não voltarem, a minha hipótese estava errada: talvez elas viessem pela companhia, e não pelos livros.',
  criterios: ['Descreveu uma ação que alguém pode fazer.', 'Escreveu a ligação entre ação e resultado como hipótese.', 'Separou causa de resultado.', 'Deu ponto de partida e meta.', 'Incluiu um par contra distorções.'],
  principio: 'Se você não sabe o que provaria que a ideia falhou, ainda não terminou de escrevê-la.' },
{ id: '6.4-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'demonstracao',
  gera() { const h = sorteia(5, 20) * 100, d = sorteia(3, 8), m = sorteia(5, 15) * 10, a = sorteia(10, 30); return { h, a, d, m, c: Math.floor(h * d / 100 * m * sorteia(3, 7) / 1000) * 100 }; },
  enunciado: v => `Um hotel recebe ${v.h.toLocaleString('pt-BR')} hóspedes por mês. Com um programa que custa ${reais(v.c)} mensais, os que voltam passaram de ${v.a}% para ${v.a + v.d}% desse total de antes, e os demais não diminuíram. Cada hóspede a mais deixa ${reais(v.m)} de margem. Quanto o programa acrescenta por mês?`,
  resposta: v => v.h * v.d / 100 * v.m - v.c, dica: 'Quantos hóspedes a mais vieram? Quanto deixam? O que custou trazê-los?',
  erros: [[v => v.h * v.d / 100 * v.m, 'Faltou descontar o custo do programa.'], [v => v.h * (v.a + v.d) / 100 * v.m - v.c, 'Você contou todos os que voltam. Uma parte já voltava antes.'], [v => v.h * v.m - v.c, 'Você contou todos os hóspedes do hotel.'], [v => v.h * v.d / 100 * v.m + v.c, 'O programa é um custo. Ele diminui o ganho.']],
  resolucao: v => { const q = v.h * v.d / 100, g = q * v.m; return `Hóspedes a mais: ${v.d}% de ${v.h.toLocaleString('pt-BR')} = ${q}. Margem: ${q} × ${reais(v.m)} = ${reais(g)}. Menos ${reais(v.c)}: <strong>${reais(g - v.c)}</strong>. A conta supõe que a mudança veio do programa. Um hotel parecido, sem ele, ajudaria a conferir.`; },
  principio: 'Traduza os pontos ganhos em pessoas, e as pessoas em dinheiro.' },
{ id: '6.4-O2', oraculo: 1, liga: ['2.4', '6.4'], tipo: 'escolha', comp: 'analise', secao: 'distorcoes',
  enunciado: 'O painel de um hospital mostra o tempo médio de espera: 25 minutos, dentro da meta de 30. Um médico insiste que há um problema grave. Ao abrir os dados, vê-se que a maioria espera 10 minutos, e um em cada dez espera mais de duas horas. O que mudar no painel?',
  dica: 'A quem a média esconde?',
  ops: [
    { t: 'Baixar a meta da média de 30 para 20 minutos.', d: 'A equipe poderia chegar lá apressando quem já espera pouco.', c: 'Os que esperam duas horas continuariam onde estão, invisíveis.' },
    { t: 'Trocar a média pela mediana, que é mais confiável.', d: 'Mostraria uns 10 minutos: o caso típico. Esconderia ainda melhor os casos graves.', c: 'O painel ficaria mais verde, e o problema, mais escondido.' },
    { t: 'Mostrar quantos esperam mais de uma hora, e por quê.', forte: 1, d: 'Aponta para quem sofre o problema e já convida à ação.', c: 'Pode ser um horário, um exame ou um tipo de caso. A média de 25 minutos nunca diria qual.' },
    { t: 'Manter o painel, pois a meta do hospital está cumprida.', d: 'A meta foi cumprida para a média. Ninguém é atendido em média.', c: 'O médico pararia de insistir, e a espera, não.' }],
  comp_txt: 'A 2.4 mostrou que média e mediana escondem coisas diferentes. A 6.4 pergunta que decisão o número deve mudar.',
  principio: 'Escolha o número pelo problema que ele revela, não pelo conforto que ele dá.' },
{ id: '6.4-O3', oraculo: 1, liga: ['4.2', '6.4'], tipo: 'escolha', comp: 'financeiro', secao: 'distorcoes',
  enunciado: 'O bônus do presidente de uma indústria depende só do retorno sobre o ativo deste ano. Ele adia a troca de máquinas velhas e corta a manutenção. O índice sobe de 10% para 13%. O que o conselho deveria concluir?',
  dica: 'O índice é uma divisão. O que aconteceu com cada parte?',
  ops: [
    { t: 'Que o presidente é desonesto e deve ser substituído.', d: 'Talvez ele tenha feito só o que o bônus pedia. O próximo faria o mesmo.', c: 'O conselho trocaria a pessoa e manteria a regra.' },
    { t: 'Que a empresa melhorou, pois rende mais com menos ativos.', d: 'O ativo encolheu porque as máquinas envelheceram, e o lucro subiu porque a manutenção parou.', c: 'A conta chegaria quando a primeira máquina quebrasse, talvez com outro presidente.' },
    { t: 'Que o índice não serve e deveria ser trocado pelo lucro.', d: 'O lucro também subiria com o corte da manutenção.', c: 'O bônus mudaria de nome, e as máquinas continuariam velhas.' },
    { t: 'Que a regra premia o ano e cobra a conta dos seguintes.', forte: 1, d: 'O índice subiu por cortes que pioram o futuro. O defeito está no que o bônus deixa de fora.', c: 'Pagar uma parte depois de três anos e acompanhar as paradas das máquinas tornaria caro fazer isso de novo.' }],
  comp_txt: 'A 4.2 ensina a abrir o índice. A 6.4 pergunta quem foi pago para movê-lo.',
  principio: 'Um bom número neste ano pode ser um empréstimo tomado do próximo.' },
{ id: '6.4-O4', oraculo: 1, liga: ['6.2', '6.4'], tipo: 'escolha', comp: 'estrategia', secao: 'desdobrar',
  enunciado: 'Uma loja de vinhos se distingue pela conversa: os atendentes passam 20 minutos com cada cliente. Um novo gerente adota as metas do setor: atendimentos por hora e tamanho das filas. O que tende a acontecer?',
  dica: 'O que faz as pessoas escolherem essa loja? A meta protege ou castiga isso?',
  ops: [
    { t: 'A loja ficará mais eficiente e poderá atender mais gente.', d: 'Atenderia mais gente com menos do que a fazia especial.', c: 'Em alguns meses, seria uma loja de vinhos comum, com preços de uma especial.' },
    { t: 'As metas vão corroer aquilo que faz os clientes voltarem.', forte: 1, d: 'Medidas boas para uma loja rápida punem a conversa, que é a vantagem desta.', c: 'Medidas próprias serviriam melhor: clientes que voltam e pedem pelo atendente, ou que compram o que foi sugerido.' },
    { t: 'Nada, pois os atendentes experientes vão ignorar as metas.', d: 'Talvez no começo. Se as metas valerem para avaliar e pagar, a conversa encurta.', c: 'Os melhores escolheriam entre a loja que conheciam e o salário.' },
    { t: 'Os clientes gostarão, pois ninguém quer passar 20 minutos ali.', d: 'Os clientes desta loja querem. Quem tem pressa já compra no supermercado.', c: 'O gerente adaptaria a loja a quem não a escolhe.' }],
  comp_txt: 'A 6.2 diz qual é a vantagem. A 6.4 avisa que uma medida emprestada pode destruí-la.',
  principio: 'Meça o que faz você ser escolhido, não o que o setor costuma medir.' }
]});
Object.assign(CONTEUDO, { glossario: CONTEUDO.glossario.concat([
  ['Barreira de entrada', 'O que torna caro, lento ou difícil para novas empresas começar a disputar um mercado.'],
  ['Cinco forças', 'Modelo que analisa quem disputa o lucro de um setor: entrantes, fornecedores, clientes, substitutos e rivais.'],
  ['Desenvolvimento de mercado', 'Crescer levando o produto atual a outro público ou lugar.'],
  ['Desenvolvimento de produto', 'Crescer oferecendo algo novo aos clientes atuais.'],
  ['Diferenciação', 'Oferecer algo pelo qual o cliente paga mais do que custou a mais.'],
  ['Diversificação', 'Crescer com um produto novo em um mercado novo para a empresa.'],
  ['Indicador de causa', 'Medida do que deve produzir o resultado. Avisa cedo e permite agir.'],
  ['Indicador de resultado', 'Medida do que já aconteceu, como o lucro. É o que importa, mas chega tarde.'],
  ['Penetração de mercado', 'Crescer vendendo mais do produto atual ao público atual.'],
  ['PESTEL', 'Lista de seis lentes para observar o ambiente: política, economia, sociedade, tecnologia, ambiente e leis.'],
  ['Sinal de alerta', 'Fato definido com antecedência que mostra que um cenário está chegando e pede uma decisão.'],
  ['Sinergia', 'O que duas partes geram juntas e não gerariam separadas.'],
  ['Valor esperado', 'Média dos resultados possíveis, cada um multiplicado pela sua chance.'],
  ['Vantagem competitiva', 'Situação de quem cria mais valor do que os rivais para o mesmo cliente.']
]).sort((a, b) => a[0].localeCompare(b[0], 'pt-BR')) });
