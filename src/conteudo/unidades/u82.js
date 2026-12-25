CONTEUDO.unidades.push({
id: '8.2', titulo: 'Gargalos e produtividade', modulo: 8, revisado: '24/12/2026',
objetivos: ['Encontrar a etapa que limita o resultado de todas.', 'Decidir onde uma melhoria rende e onde ela se perde.', 'Explicar por que uma equipe sempre ocupada pode ser lenta.'],
abertura: {
  enunciado: 'Em uma hamburgueria, há fila no caixa todas as noites. O caixa registra 60 pedidos por hora. A chapa faz 30 hambúrgueres. A montagem, 45. A entrega no balcão, 50. Chegam cerca de 40 clientes por hora. O que você faria?',
  ops: [
    { t: 'Abriria um segundo caixa, porque é ali que está a fila.', r: 'A fila está ali porque o caixa para de registrar quando a cozinha não dá conta. Um segundo caixa só faria os clientes esperarem do outro lado, já tendo pago.' },
    { t: 'Aumentaria a produção da chapa.', r: 'É a etapa certa. Mas quanto? Dobrar a chapa não dobra as vendas: outra coisa passa a limitar. A demonstração mostra o que dá para ganhar antes de comprar qualquer máquina.' },
    { t: 'Pediria a todos que trabalhassem um pouco mais rápido.', r: 'Três das quatro etapas já são mais rápidas do que precisam. Se elas acelerarem, só haverá mais coisas esperando pela chapa.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>A fila aparece em um lugar. A causa pode estar em outro.</p><!--ABERTURA-->` },
{ id: 'gargalo', t: 'A etapa que manda nas outras', h: `
<p><strong>Capacidade</strong> é quanto uma etapa consegue fazer em um período. Em uma sequência, o conjunto não produz mais do que a etapa de menor capacidade: o <strong>gargalo</strong>. O nome vem do pescoço da garrafa. Não importa a largura do resto, o líquido sai na velocidade do ponto mais estreito.</p>
<div class="conta"><p>Resultado do processo = o menor entre as capacidades e a procura</p></div>
<h3>Como encontrar</h3>
<ul>
<li><strong>Antes</strong> do gargalo, o trabalho se acumula.</li>
<li><strong>Depois</strong> dele, as pessoas esperam.</li>
<li>Quando ele para, <strong>tudo</strong> para logo em seguida.</li></ul>
<p>Cuidado com a fila visível. Se a cozinha está cheia, o caixa trava, e a fila aparece lá na porta. Caminhe para dentro, no sentido do trabalho, até encontrar a última pilha.</p>
<h3>Uma hora aqui, uma hora ali</h3>
<p>Uma hora perdida no gargalo é uma hora perdida pela empresa inteira. Uma hora ganha em outra etapa não vale nada: só aumenta a pilha ou a espera. Na unidade 3.3, você escolheu produtos pela margem por hora do recurso que falta. Esse recurso é o gargalo.</p>` },
{ id: 'cinco', t: 'Cinco passos, sem pular nenhum', h: `
<p>Em 1984, o físico Eliyahu Goldratt publicou um romance sobre uma fábrica em crise, <em>A Meta</em>. Dele saiu um método em cinco passos:</p>
<ol>
<li><strong>Encontre</strong> o gargalo.</li>
<li><strong>Aproveite-o ao máximo</strong> como ele está. Ele para no almoço? Recebe peças com defeito? Espera material?</li>
<li><strong>Ajuste o resto ao ritmo dele.</strong> Produzir mais do que ele consome só cria estoque.</li>
<li><strong>Aumente a capacidade dele,</strong> se ainda for preciso: outra máquina, outra pessoa, um terceiro.</li>
<li><strong>Volte ao começo.</strong> O gargalo provavelmente mudou de lugar.</li></ol>
<p>Quase todos pulam do primeiro para o quarto passo, que é o caro. O segundo costuma ser de graça.</p>
<h3>O terceiro passo incomoda</h3>
<p>Ele pede que as outras etapas <strong>façam menos do que poderiam</strong>. Para quem foi ensinado que gente parada é desperdício, parece errado. Mas uma pessoa que produz peças que ninguém vai usar hoje não está ajudando. Está ocupando espaço, dinheiro e atenção. É melhor que ela ajude no gargalo, aprenda algo ou organize o próximo dia.</p>
<p class="pense"><strong>Pense:</strong> na sua casa, em um dia de festa, qual é o gargalo: o fogão, o banheiro ou quem lava a louça?</p>` },
{ id: 'produtividade', t: 'Ocupado não é produtivo', h: `
<p><strong>Produtividade</strong> compara o que sai com o que se usou para produzir:</p>
<div class="conta"><p>Produtividade = resultado ÷ recursos usados</p></div>
<p>Trabalhar mais horas aumenta a produção, não a produtividade. E cuidado com o que se chama de resultado: 100 ligações atendidas ou 100 problemas resolvidos?</p>
<h3>Por que 100% de ocupação é uma má ideia</h3>
<p><strong>Utilização</strong> é a parte da capacidade que está em uso. Parece que 100% seria perfeito. Mas pedidos não chegam em intervalos iguais, e nenhum leva exatamente o mesmo tempo. Sem folga, qualquer atraso empurra todos os seguintes.</p>
<p>Um modelo simples de fila, com um só atendente e chegadas ao acaso, mostra o tamanho do efeito:</p>
<table><thead><tr><th>Utilização</th><th>Espera média na fila</th></tr></thead><tbody>
<tr><td>50%</td><td>1 vez o tempo de um atendimento</td></tr>
<tr><td>80%</td><td>4 vezes</td></tr>
<tr><td>90%</td><td>9 vezes</td></tr>
<tr><td>95%</td><td>19 vezes</td></tr></tbody></table>
<p>De 90% para 95%, a ocupação sobe um pouco, e a espera dobra. Os números mudam com o modelo, mas o formato não: <strong>perto do limite, a fila explode</strong>. É por isso que um pronto-socorro precisa ter leitos vazios.</p>
<h3>Folga não é preguiça</h3>
<p>A folga é o que absorve o imprevisto. Quanto mais variados os pedidos e mais caro o atraso, mais folga faz sentido.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>O movimento forte dura 3 horas por noite, em 25 noites: 75 horas por mês. Cada lanche deixa R$ 12 de margem. Os números foram criados para o exemplo.</p>
<figure><svg viewBox="0 0 520 240" class="graf" role="img" aria-label="Capacidade por hora: caixa 60, chapa 30, montagem 45, balcão 50. A procura é de 40.">
<path class="eixo" d="M120 10V190"/><path class="guia" d="M340 10V190"/><path class="l1" style="stroke-width:24" d="M120 32H450M120 124H367.5M120 170H395"/><path class="l2" style="stroke-width:24" d="M120 78H285"/>
<text x="112" y="37" text-anchor="end">Caixa</text><text x="112" y="83" text-anchor="end">Chapa</text><text x="112" y="129" text-anchor="end">Montagem</text><text x="112" y="175" text-anchor="end">Balcão</text>
<text x="460" y="37">60</text><text class="t2" x="295" y="83">30</text><text x="377" y="129">45</text><text x="405" y="175">50</text><text x="340" y="214" text-anchor="middle">Procura: 40 por hora</text></svg><figcaption>Só a chapa não alcança a procura.</figcaption></figure>
<p>Observando, o dono notou algo: a chapa <strong>poderia</strong> fazer 30 por hora, mas fazia 24. Parava para esperar a carne descongelar e quando o cozinheiro ia buscar pão no estoque.</p>
<table><thead><tr><th>Situação</th><th>Lanches por hora</th><th>O que limita</th><th>Margem a mais por mês</th><th>Custo por mês</th></tr></thead><tbody>
<tr><td>Hoje</td><td>24</td><td>Chapa, com paradas</td><td></td><td></td></tr>
<tr><td>Carne e pão prontos às 18h</td><td>30</td><td>Chapa</td><td>6 × 75 × 12 = R$ 5.400</td><td>R$ 0</td></tr>
<tr><td>Segunda chapa</td><td>40</td><td><strong>Procura</strong></td><td>10 × 75 × 12 = R$ 9.000</td><td>R$ 2.000</td></tr></tbody></table>
<h3>O raciocínio</h3>
<ol>
<li><strong>O que veio primeiro?</strong> Aproveitar a chapa que já existia. R$ 5.400 por mês em troca de meia hora de preparação.</li>
<li><strong>A segunda chapa dobra as vendas?</strong> Não. A chapa iria a 60, mas a montagem faz 45, e só chegam 40 clientes. O ganho é de 10 por hora, e não de 30.</li>
<li><strong>Ainda vale a pena?</strong> R$ 9.000 de margem menos R$ 2.000 de custo: sobram R$ 7.000 por mês.</li>
<li><strong>E agora, onde está o gargalo?</strong> Na procura. A partir daqui, melhorar a cozinha não aumenta as vendas. Divulgar, sim, e só até 45 por hora.</li>
<li><strong>O que aconteceu com a fila do caixa?</strong> Diminuiu, sem que ninguém tocasse no caixa.</li>
<li><strong>O que ainda é suposição?</strong> Que os 40 clientes chegam bem distribuídos. Se 25 chegarem na mesma meia hora, haverá fila mesmo com capacidade sobrando na média.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>O gargalo muda.</strong> Com o cardápio, com o horário, com quem faltou.</li>
<li><strong>Nem tudo é uma linha.</strong> Em um hospital ou em uma oficina, cada caso segue um caminho.</li>
<li><strong>O gargalo pode ser uma regra.</strong> "Só o diretor assina" limita mais do que muita máquina.</li>
<li><strong>Produtividade tem um limite humano.</strong> Acelerar pessoas sem parar aparece depois em erros, acidentes e demissões.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Melhorar a etapa mais fácil, em vez da que limita.</li>
<li>Comprar capacidade antes de usar a que existe.</li>
<li>Medir cada pessoa por quão ocupada está.</li>
<li>Planejar com a capacidade do melhor dia.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: o que define o resultado de um processo em sequência? O que fazer antes de comprar mais capacidade? Por que a folga pode aumentar o resultado?</p>
<details><summary>Conferir</summary><ul>
<li>A etapa de menor capacidade, ou a procura, se ela for menor ainda.</li>
<li>Aproveitar melhor o gargalo que já existe e ajustar o resto ao ritmo dele.</li>
<li>Porque absorve a variação. Sem folga, qualquer atraso vira fila.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Margem de contribuição (3.3):</strong> o que produzir quando falta capacidade.</li>
<li><strong>Funil (7.3):</strong> onde as pessoas somem antes de virar clientes.</li>
<li><strong>Estoques (8.3):</strong> uma pequena pilha antes do gargalo pode ser útil.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>ABBAS, Azim; GOOSHEH, Seyed (org.). <em>Fundamentals of Operations Management</em>. Fanshawe College Pressbooks, 2024. O capítulo 4 trata de capacidade e gargalos. Gratuito, em inglês.</li>
<li>GOLDRATT, Eliyahu M.; COX, Jeff. <em>The Goal: A Process of Ongoing Improvement</em>. 1984.</li></ul>` }
],
exercicios: [
{ id: '8.2-01', tipo: 'escolha', comp: 'operacoes', secao: 'gargalo',
  enunciado: 'Em uma lavanderia industrial, há montes de roupa molhada entre as lavadoras e as secadoras. Quem passa a ferro vive esperando. As lavadoras nunca param. Onde está o gargalo?',
  dica: 'O que se acumula antes de quem? E quem espera depois?',
  ops: [
    { t: 'Na lavagem, pois as máquinas trabalham sem parar.', d: 'Trabalham sem parar e produzem mais do que a etapa seguinte consegue receber.', c: 'Uma lavadora nova aumentaria os montes de roupa molhada.' },
    { t: 'Na secagem: a pilha está antes dela, e a espera, depois.', forte: 1, d: 'São os dois sinais clássicos. A roupa se acumula na entrada e falta na saída.', c: 'Antes de comprar uma secadora, veja se as atuais ficam paradas entre uma carga e outra, ou se rodam pela metade.' },
    { t: 'Na passadoria, pois é ali que as pessoas estão paradas.', d: 'Elas estão paradas porque a roupa não chega. A capacidade delas sobra.', c: 'Alguém seria demitido por esperar pelo que ninguém enviou.' },
    { t: 'No transporte entre as etapas, que deixa a roupa parada.', d: 'A roupa está parada em frente às secadoras. Levá-la mais depressa a deixaria parada no mesmo lugar.', c: 'Um carrinho novo entregaria a pilha com mais elegância.' }],
  comp_txt: 'O mais ocupado e o mais parado chamam a atenção. O gargalo está entre a pilha e a espera.',
  principio: 'Procure a pilha antes e a espera depois. No meio está quem manda no ritmo.' },
{ id: '8.2-02', tipo: 'escolha', comp: 'operacoes', secao: 'cinco',
  enunciado: 'O gargalo de uma clínica é a única médica que faz ultrassom. Ela atende 16 pessoas por dia. A diretora quer contratar outra, por R$ 25 mil mensais. Entre um exame e outro, a médica preenche o cadastro, procura o pedido e ajuda o paciente a se vestir. O que você sugeriria antes?',
  dica: 'O que ela faz que outra pessoa poderia fazer?',
  ops: [
    { t: 'Pedir que ela faça cada exame em menos tempo.', d: 'Pode piorar o exame, que é justamente o que só ela sabe fazer.', c: 'Haveria mais laudos, e alguns errados.' },
    { t: 'Contratar logo, pois o gargalo só some com capacidade.', d: 'Talvez seja preciso um dia. Antes, há capacidade dela sendo gasta em outras coisas.', c: 'A clínica teria duas médicas procurando pedidos em gavetas.' },
    { t: 'Aumentar o horário de atendimento em duas horas por dia.', d: 'Produz mais e cansa mais, mantendo o desperdício em cada hora.', c: 'Ela preencheria cadastros também à noite.' },
    { t: 'Passar a uma assistente tudo o que não exige uma médica.', forte: 1, d: 'Aproveita ao máximo o tempo que limita a clínica, com um custo muito menor.', c: 'Se essas tarefas tomam um terço do dia dela, ela pode ir de 16 para cerca de 24 exames. Depois disso, a conta da contratação muda.' }],
  comp_txt: 'O quarto passo custa R$ 25 mil. O segundo custa uma assistente e uma conversa.',
  principio: 'Proteja o tempo do gargalo de tudo o que outra pessoa pode fazer.' },
{ id: '8.2-03', tipo: 'calculo', comp: 'operacoes', secao: 'gargalo', unidade_resp: 'unidades', rotulo: 'Sua resposta, em unidades por dia',
  gera() { let v; do { v = { a: sorteia(4, 15) * 5, b: sorteia(4, 15) * 5, c: sorteia(4, 15) * 5, d: sorteia(4, 15) * 5, h: sorteia(6, 10) }; } while (new Set([v.a, v.b, v.c, v.d]).size < 4 || (v.a + v.b + v.c) / 3 === Math.min(v.a, v.b, v.c, v.d)); return v; },
  enunciado: v => `Uma fábrica de velas tem três etapas em sequência. Por hora, a primeira faz ${v.a} velas, a segunda, ${v.b}, e a terceira, ${v.c}. Os clientes compram ${v.d} por hora de trabalho. Quantas velas a fábrica vende em um dia de ${v.h} horas?`,
  resposta: v => Math.min(v.a, v.b, v.c, v.d) * v.h, dica: 'Qual é o menor número, contando também o que os clientes compram?',
  erros: [[v => Math.max(v.a, v.b, v.c) * v.h, 'A etapa mais rápida não puxa as outras. Procure a mais lenta.'], [v => Math.round((v.a + v.b + v.c) / 3 * v.h * 100) / 100, 'A média não vale aqui: o que sobra em uma etapa não cobre o que falta em outra.'], [v => Math.min(v.a, v.b, v.c, v.d), 'Esse é o resultado de uma hora.'], [v => { const m = Math.min(v.a, v.b, v.c); return m === Math.min(m, v.d) ? v.d * v.h : m * v.h; }, 'Compare de novo: a produção e a procura limitam as vendas, e vale a menor das duas.']],
  resolucao: v => { const m = Math.min(v.a, v.b, v.c), r = Math.min(m, v.d); return `A menor capacidade é ${m} por hora. A procura é ${v.d}. Vale o menor: ${r}. × ${v.h} horas = <strong>${r * v.h}</strong>. ${v.d < m ? 'Aqui, o gargalo é a procura. Melhorar a fábrica não venderia uma vela a mais.' : `Melhorar qualquer outra etapa não mudaria nada. Melhorar esta ajuda até o próximo limite, que é ${[v.a, v.b, v.c, v.d].sort((x, y) => x - y)[1]}.`}`; },
  principio: 'O conjunto anda no passo do mais lento, e o mais lento pode ser o cliente.' },
{ id: '8.2-04', tipo: 'escolha', comp: 'analise', secao: 'cinco',
  enunciado: 'Uma fábrica de móveis gastou R$ 80 mil em uma serra que corta três vezes mais rápido. A pintura, que já não dava conta, continua igual. Seis meses depois, o que se deve encontrar?',
  dica: 'Para onde vão as peças que a serra corta?',
  ops: [
    { t: 'Três vezes mais móveis prontos, graças à nova serra.', d: 'A serra corta três vezes mais. A pintura solta a mesma quantidade de sempre.', c: 'A previsão de vendas seria feita com base na etapa errada.' },
    { t: 'Um pouco mais de móveis, pois algum ganho sempre chega.', d: 'Nenhum ganho passa por um gargalo que não mudou.', c: 'O diretor procuraria no relatório um aumento que não existe.' },
    { t: 'A mesma produção e muito mais peças cortadas à espera.', forte: 1, d: 'O gargalo define a saída. O corte mais rápido só enche o corredor de peças.', c: 'As peças ocupam espaço, prendem dinheiro e podem empenar. Os R$ 80 mil renderiam mais na pintura, ou talvez bastasse organizar melhor os horários dela.' },
    { t: 'A pintura mais rápida, pressionada pelo volume de peças.', d: 'A pressão não cria capacidade. A tinta seca no tempo dela.', c: 'Surgiriam móveis malpintados, e a pintura ainda perderia tempo refazendo.' }],
  comp_txt: 'A serra melhorou de verdade. A fábrica, não.',
  principio: 'Melhorar o que não limita é pagar para aumentar a pilha.' },
{ id: '8.2-05', tipo: 'escolha', comp: 'pessoas', secao: 'produtividade',
  enunciado: 'Uma consultora analisou uma equipe de manutenção de elevadores e concluiu: "Eles ficam parados 35% do tempo. Dá para cortar um terço". O tempo médio até chegar a uma emergência é de 20 minutos. O que você perguntaria?',
  dica: 'O que esses 35% estão comprando?',
  ops: [
    { t: 'Se os 35% foram medidos em todos os turnos e em todas as semanas.', d: 'É um bom cuidado com o dado. Mas, mesmo que seja exato, a conclusão pode estar errada.', c: 'A medição ficaria perfeita, e o corte, igualmente arriscado.' },
    { t: 'Quanto a empresa pouparia por mês com um terço a menos.', d: 'É metade da conta. Falta a outra: o que acontece com quem está preso no elevador.', c: 'A economia apareceria no relatório. A espera, nos jornais.' },
    { t: 'Se a equipe poderia fazer relatórios enquanto está parada.', d: 'Pode ser bom, desde que largue tudo quando o telefone tocar.', c: 'Os 35% diminuiriam na planilha, e a pergunta principal ficaria sem resposta.' },
    { t: 'Quanto tempo levaria para atender uma emergência depois do corte.', forte: 1, d: 'A folga é o que permite chegar em 20 minutos. Com a equipe quase sempre ocupada, a espera pode se multiplicar.', c: 'Se o contrato promete 30 minutos, talvez haja algo a ajustar. Se promete 15, falta gente. O tempo parado sozinho não diz nenhuma das duas coisas.' }],
  comp_txt: 'Bombeiros também ficam parados a maior parte do tempo. Ninguém chama isso de ociosidade.',
  principio: 'Antes de cortar a folga, descubra o que ela está segurando.' },
{ id: '8.2-06', tipo: 'ordem', comp: 'operacoes', secao: 'cinco',
  enunciado: 'Uma oficina não consegue entregar tudo o que vende. Coloque os passos na ordem mais sensata.',
  dica: 'O caro vem depois do que é de graça.',
  itens: [['Encontrar a etapa que limita as entregas.', 'Procure a pilha antes e a espera depois.'], ['Eliminar paradas e tarefas inúteis nessa etapa.', 'Costuma render muito e custar quase nada.'], ['Fazer as outras etapas seguirem o ritmo dela.', 'Produzir além disso só cria pilhas.'], ['Aumentar a capacidade dela, se ainda for preciso.', 'Agora se sabe quanto falta, e não quanto parecia faltar.'], ['Procurar onde está o novo limite.', 'Ele mudou de lugar, e talvez esteja na procura.']],
  principio: 'Encontre, aproveite, acompanhe, amplie e recomece.' },
{ id: '8.2-07', tipo: 'calculo', comp: 'analise', secao: 'produtividade', unidade_resp: '%', rotulo: 'Sua resposta, em % (só o número)',
  gera() { const p = [10, 20, 25, 50][sorteia(0, 3)], h1 = sorteia(4, 10) * 20, b = 40; let h2; do { h2 = sorteia(4, 14) * 20; } while (h2 === h1 || Math.abs((h2 / h1 - 1) * 100 - p) < .1); return { p, h1, h2, q1: h1 * b, q2: h2 * b * (100 + p) / 100 }; },
  enunciado: v => `No mês passado, uma equipe embalou ${v.q1.toLocaleString('pt-BR')} caixas em ${v.h1} horas. Neste mês, depois de reorganizar as bancadas, embalou ${v.q2.toLocaleString('pt-BR')} em ${v.h2} horas. Em quantos por cento a produtividade por hora aumentou?`,
  resposta: v => v.p, dica: 'Calcule as caixas por hora em cada mês. Só depois compare.',
  erros: [[v => Math.round((v.q2 / v.q1 - 1) * 10000) / 100, 'Essa é a variação da produção. As horas também mudaram.'], [v => Math.round((v.h2 / v.h1 - 1) * 10000) / 100, 'Essa é a variação das horas.'], [v => v.q2 / v.h2 - v.q1 / v.h1, 'Essa é a diferença em caixas por hora. Falta dividir pelo valor inicial.'], [v => v.q2 / v.h2, 'Essa é a produtividade de agora, em caixas por hora.']],
  resolucao: v => { const a = v.q1 / v.h1, b = v.q2 / v.h2; return `Antes: ${v.q1.toLocaleString('pt-BR')} ÷ ${v.h1} = ${a} por hora. Agora: ${v.q2.toLocaleString('pt-BR')} ÷ ${v.h2} = ${b}. ${b} ÷ ${a} − 1 = <strong>${v.p}%</strong>. A produção total ${v.q2 > v.q1 ? 'subiu' : 'caiu'} ${Math.abs(Math.round((v.q2 / v.q1 - 1) * 100)).toLocaleString('pt-BR')}%, e esse número sozinho contaria outra história.`; },
  principio: 'Produção diz quanto se fez. Produtividade diz quanto se fez com o que se tinha.' },
{ id: '8.2-08', tipo: 'escolha', comp: 'operacoes', secao: 'gargalo',
  enunciado: 'Uma editora pode lançar 24 livros por ano. Lança 10. Os autores entregam no prazo, os revisores sobram e a gráfica espera. Todos os textos ficam parados na mesa do diretor, que aprova pessoalmente cada capa, título e orelha. Qual é o gargalo, e o que fazer?',
  dica: 'O gargalo precisa ser uma máquina?',
  ops: [
    { t: 'A regra de aprovação. Definir o que só ele precisa decidir.', forte: 1, d: 'O limite não é uma pessoa lenta. É a decisão de que tudo passe por ela.', c: 'Ele pode aprovar o título e delegar a orelha, com alguns exemplos do que considera bom. É de graça e pode ser revisto em dois meses.' },
    { t: 'O diretor. Contratar outro para dividir as aprovações.', d: 'Dois diretores com a mesma regra dobrariam a capacidade e as reuniões.', c: 'A editora pagaria caro para manter uma etapa que talvez não precise existir.' },
    { t: 'Não há gargalo, pois nenhuma equipe está sobrecarregada.', d: 'Todas esperam. É exatamente o que acontece depois de um gargalo.', c: 'A editora concluiria que 10 é o seu tamanho natural.' },
    { t: 'A gráfica. Pedir que ela prepare as capas com antecedência.', d: 'Ela espera pela aprovação. Adiantar capas não aprovadas criaria capas perdidas.', c: 'O retrabalho aumentaria, e o diretor teria mais uma versão para aprovar.' }],
  comp_txt: 'Máquinas limitam à vista de todos. Regras limitam em silêncio.',
  principio: 'Se tudo espera por uma assinatura, o gargalo é a assinatura.' },
{ id: '8.2-09', tipo: 'escolha', comp: 'analise', secao: 'produtividade',
  enunciado: 'Um call center trabalha com 85% de ocupação, e o cliente espera 2 minutos em média. A gerência corta atendentes para chegar a 95%: "Só 10 pontos a mais". O que esperar da fila?',
  dica: 'Olhe a tabela da unidade. A espera cresce no mesmo ritmo da ocupação?',
  ops: [
    { t: 'A espera sobe cerca de 10%, junto com a ocupação.', d: 'A relação não é proporcional. Perto do limite, cada ponto pesa muito mais.', c: 'A gerência prometeria 2 minutos e 12 segundos e entregaria outra coisa.' },
    { t: 'A espera pode triplicar ou mais, pois a folga quase acabou.', forte: 1, d: 'No modelo simples, a espera vai de 5,7 para 19 vezes o tempo de um atendimento. Com muitos atendentes o número muda, mas a curva continua a subir depressa.', c: 'Clientes desistem, ligam de novo e aumentam a própria fila. Testar o corte em um turno, por duas semanas, custa menos do que descobrir com todos.' },
    { t: 'A espera fica igual, pois ainda há 5% de capacidade livre.', d: 'Na média, sim. Mas as ligações não chegam na média: chegam juntas.', c: 'A gerência veria 5% de folga no relatório e filas às segundas-feiras.' },
    { t: 'A espera diminui, pois os atendentes vão se esforçar mais.', d: 'Por alguns dias, talvez. Depois vêm o cansaço e os pedidos de demissão.', c: 'O corte de hoje viraria as contratações às pressas de amanhã.' }],
  comp_txt: 'Dez pontos parecem poucos. A pergunta é quanto restava de folga: de 15, sobram 5.',
  principio: 'Perto do limite, meça a folga que resta, não a ocupação que sobe.' },
{ id: '8.2-10', tipo: 'escrita', comp: 'operacoes', secao: 'cinco',
  enunciado: 'Escolha um lugar com filas ou atrasos. Liste três ou quatro etapas com a capacidade que você estima para cada uma. Aponte o gargalo e os sinais que o indicam. Proponha algo para aproveitá-lo melhor sem gastar e diga onde o limite apareceria depois.',
  referencia: 'Exemplo: a cantina da faculdade ao meio-dia. Etapas: escolher e pesar o prato, umas 5 pessoas por minuto; pagar, 2 por minuto; sentar, 60 lugares, com 20 minutos cada um, o que dá 3 por minuto. O gargalo é o caixa: há fila antes dele, e, quando cheguei às mesas, havia lugares vazios. Sem gastar: quem paga em dinheiro atrasa muito, porque a moça procura troco. Uma placa pedindo que a forma de pagamento seja escolhida antes, e o troco já separado em pacotinhos, talvez leve a 2,5 por minuto. Se um segundo caixa fosse aberto, iria a 4, e as mesas passariam a limitar, com 3. Então o segundo caixa renderia menos do que parece. Contei por dez minutos em uma terça. Pode ser diferente às sextas.',
  criterios: ['Estimou capacidades na mesma unidade.', 'Identificou o gargalo por sinais, e não só pela fila mais visível.', 'Propôs aproveitar antes de ampliar.', 'Previu para onde o limite iria.', 'Reconheceu os limites da observação.'],
  principio: 'Diga onde está o limite e para onde ele vai quando você o resolver.' },
{ id: '8.2-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'gargalo',
  gera() { const g = sorteia(3, 9) * 10; return { g, e: g * sorteia(2, 3), m: sorteia(4, 12), t: sorteia(1, 4) }; },
  enunciado: v => `Em uma fábrica que vende tudo o que produz, o forno faz ${v.g} peças por hora e é o gargalo. A embaladora, que vem depois, faz ${v.e} por hora e tem folga. Ontem, o forno parou por ${v.t} ${v.t > 1 ? 'horas' : 'hora'}. Em outro momento, a embaladora também parou por ${v.t} ${v.t > 1 ? 'horas' : 'hora'} e depois recuperou o atraso no mesmo dia. Cada peça deixa ${reais(v.m)} de margem. Quanto a fábrica deixou de ganhar com as duas paradas?`,
  resposta: v => v.g * v.t * v.m, dica: 'Qual das duas paradas diminuiu o número de peças prontas no fim do dia?',
  erros: [[v => (v.g + v.e) * v.t * v.m, 'A embaladora recuperou o atraso. A parada dela não reduziu a produção do dia.'], [v => v.e * v.t * v.m, 'Você usou a embaladora. Ela tem folga, e o que ela perdeu foi recuperado.'], [v => v.g * v.t, 'Essas são as peças perdidas. Multiplique pela margem.'], [v => 2 * v.g * v.t * v.m, 'Você contou duas perdas. Só a do forno não pode ser recuperada.']],
  resolucao: v => `Forno: ${v.t} × ${v.g} = ${v.g * v.t} peças que não existirão mais. × ${reais(v.m)} = <strong>${reais(v.g * v.t * v.m)}</strong>. Embaladora: parou, acumulou uma pilha e a consumiu depois, porque trabalha mais rápido que o forno. Perda: zero. As duas paradas parecem iguais no relatório de manutenção. Uma merece um plano de prevenção caro, e a outra, não.`,
  principio: 'Uma hora perdida no gargalo se perde para sempre. Nas outras etapas, quase sempre se recupera.' },
{ id: '8.2-O2', oraculo: 1, liga: ['6.4', '8.2'], tipo: 'escolha', comp: 'pessoas', secao: 'cinco',
  enunciado: 'Uma fábrica paga bônus a cada setor por peças produzidas. O corte, que vem antes do gargalo, bate a meta todos os meses. O corredor está cheio de peças cortadas, algumas já de modelos que saíram de linha. O que está errado?',
  dica: 'O corte deveria querer bater essa meta?',
  ops: [
    { t: 'O corte, que deveria perceber sozinho que há peças demais.', d: 'Percebe, provavelmente. Mas parar custa o bônus.', c: 'A fábrica pediria bom senso e pagaria pelo contrário.' },
    { t: 'O gargalo, que deveria acompanhar o ritmo do corte.', d: 'Se ele pudesse, não seria o gargalo.', c: 'O setor mais lento seria cobrado por aquilo que o define.' },
    { t: 'O corredor, que é pequeno para o volume que se produz.', d: 'Um depósito maior guardaria mais peças que ninguém vai usar.', c: 'A fábrica alugaria um galpão para um problema de bônus.' },
    { t: 'A meta, que premia cada parte por produzir o que o todo não usa.', forte: 1, d: 'O corte ajudaria mais seguindo o ritmo do gargalo. O bônus o castiga por isso.', c: 'Premiar as entregas da fábrica, ou o cumprimento do programa do dia, alinharia os setores. O corte teria tempo para ajudar quem limita.' }],
  comp_txt: 'A 6.4 avisa que a meta molda o comportamento. A 8.2 mostra o corredor cheio que resulta disso.',
  principio: 'Se cada parte é premiada por correr, o todo tropeça nas pilhas.' },
{ id: '8.2-O3', oraculo: 1, liga: ['3.3', '8.2'], tipo: 'escolha', comp: 'financeiro', secao: 'gargalo',
  enunciado: 'Uma costureira de noivas é o gargalo do próprio ateliê. Um vestido deixa R$ 1.800 de margem e toma 30 horas. Um ajuste deixa R$ 120 e toma 1 hora. Há procura de sobra para os dois. Ela se orgulha dos vestidos e recusa ajustes. O que os números dizem?',
  dica: 'Quanto cada trabalho rende por hora dela?',
  ops: [
    { t: 'Que está certa: um vestido vale 15 vezes um ajuste.', d: 'Vale, por peça. Mas toma 30 vezes mais horas.', c: 'Ela trabalharia o mesmo e ganharia a metade.' },
    { t: 'Que o ajuste rende R$ 120 por hora, e o vestido, R$ 60.', forte: 1, d: 'Quando o tempo dela é o que falta, compara-se por hora, e não por peça.', c: 'Isso não a obriga a largar os vestidos: eles podem trazer a fama que traz os ajustes. Mas ela pode subir o preço deles ou reservar algumas horas por semana para ajustes, sabendo quanto custa cada escolha.' },
    { t: 'Que deve fazer metade do tempo de cada um, para equilibrar.', d: 'O equilíbrio não vem de lugar nenhum. A conta não o sugere.', c: 'Ela ganharia mais do que hoje, sem saber por que nem quanto.' },
    { t: 'Que deve contratar alguém e continuar só com os vestidos.', d: 'Pode ser um bom caminho, mas antes é preciso saber o que cada hora rende.', c: 'A nova pessoa seria treinada no trabalho que menos rende.' }],
  comp_txt: 'A 3.3 deu a regra: margem por unidade do recurso que falta. A 8.2 ensina a descobrir qual recurso é esse.',
  principio: 'No gargalo, a medida de valor é a hora, não a peça.' },
{ id: '8.2-O4', oraculo: 1, liga: ['6.3', '8.2'], tipo: 'escolha', comp: 'estrategia', secao: 'demonstracao',
  enunciado: 'Uma padaria recusa encomendas porque o forno está cheio das 5h às 9h. O dono planeja uma filial de R$ 200 mil. O forno fica vazio das 10h às 18h. O que ele deveria examinar antes?',
  dica: 'Falta forno ou falta forno naquele horário?',
  ops: [
    { t: 'Se um forno maior caberia no espaço da padaria atual.', d: 'Pode ser mais barato que a filial, mas ainda compra capacidade antes de usar a que sobra.', c: 'Haveria um forno maior, vazio das 10h às 18h.' },
    { t: 'Qual bairro tem mais procura para receber a filial.', d: 'É a pergunta certa para depois de saber se a filial é necessária.', c: 'Ele escolheria muito bem o endereço de um problema de horário.' },
    { t: 'Se o preço das encomendas não deveria ser mais baixo.', d: 'Ele já recusa pedidos. Baixar o preço traria mais pedidos para recusar.', c: 'A fila aumentaria, e a margem, não.' },
    { t: 'Que encomendas poderiam ser assadas à tarde ou na véspera.', forte: 1, d: 'O gargalo só existe por quatro horas. Oito horas de forno já estão pagas e sem uso.', c: 'Bolos, tortas e pães embalados podem ir para a tarde, talvez com um pequeno desconto para quem aceitar. Se ainda faltar forno, a filial fará mais sentido, e com dados.' }],
  comp_txt: 'A 6.3 pede para comparar opções. A 8.2 mostra uma que não estava na lista: usar o que já existe em outra hora.',
  principio: 'Antes de comprar capacidade, veja a que horas falta a que você tem.' }
]});
