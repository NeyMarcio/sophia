CONTEUDO.unidades.push({
id: '8.1', titulo: 'Processos', modulo: 8, revisado: '24/12/2026',
objetivos: ['Desenhar um processo como ele acontece, e não como deveria ser.', 'Separar o tempo de trabalho do tempo de espera.', 'Usar a relação entre o que chega, o que espera e quanto demora.'],
abertura: {
  enunciado: 'Uma ótica promete óculos em 10 dias. Os clientes reclamam da demora. Somando todas as etapas, cada par recebe só 50 minutos de trabalho. O dono quer entregar em 5 dias. Por onde ele deveria começar?',
  ops: [
    { t: 'Pedindo à equipe que trabalhe mais rápido.', r: 'Se todos fizessem tudo 20% mais depressa, cada par ganharia 10 minutos em 10 dias. O cliente não notaria, e a equipe terminaria exausta.' },
    { t: 'Contratando mais uma pessoa para a montagem.', r: 'Pode ser útil um dia. Mas ainda não se sabe se os óculos esperam por falta de gente ou pelo modo como o trabalho foi organizado.' },
    { t: 'Descobrindo onde os óculos ficam parados.', r: 'Dos 10 dias, quase todos são espera. A demonstração mostra duas regras antigas da própria ótica que respondem por metade do prazo.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>São 50 minutos de trabalho e 10 dias de prazo. O que acontece no resto do tempo?</p><!--ABERTURA-->` },
{ id: 'mapear', t: 'Ver o trabalho como ele é', h: `
<p>Um <strong>processo</strong> é uma sequência de atividades que transforma algo que entra em algo que alguém quer receber. Fazer um pão, atender uma ligação e aprovar um reembolso são processos. A diferença é que, em escritórios, o que está parado não ocupa espaço no chão, e por isso ninguém vê.</p>
<h3>Como desenhar</h3>
<ol>
<li><strong>Escolha um pedido</strong> real e siga-o do começo ao fim, andando. Não peça a descrição ao chefe: ele conta como deveria ser.</li>
<li><strong>Anote cada passo:</strong> quem faz, quanto leva e quanto espera antes.</li>
<li><strong>Marque as passagens</strong> de uma pessoa para outra. É ali que as coisas costumam parar, se perder ou voltar.</li>
<li><strong>Anote os retornos:</strong> quantas vezes algo volta por erro ou por falta de informação.</li></ol>
<h3>Três tipos de atividade</h3>
<table><thead><tr><th>Tipo</th><th>Pergunta</th><th>Na ótica</th></tr></thead><tbody>
<tr><td>Cria valor</td><td>O cliente pagaria por isso?</td><td>Cortar e montar as lentes</td></tr>
<tr><td>Necessária</td><td>É exigida por lei, segurança ou controle?</td><td>Conferir a receita</td></tr>
<tr><td>Desperdício</td><td>Se sumisse, alguém sentiria falta?</td><td>Digitar o pedido duas vezes</td></tr></tbody></table>
<p>Cuidado com a palavra desperdício. Ela descreve a atividade, não a pessoa que a faz. Quase sempre alguém a criou para resolver um problema que talvez ainda exista.</p>
<p class="pense"><strong>Pense:</strong> no seu último dia de trabalho ou estudo, quanto tempo algo ficou parado esperando por você? E você, esperando por alguém?</p>` },
{ id: 'tempo', t: 'O tempo que ninguém vê', h: `
<p>O <strong>tempo de atravessamento</strong> vai do pedido à entrega. Ele tem duas partes: trabalho e espera. Na maior parte dos processos, a espera é muito maior. Por isso, trabalhar mais rápido quase não muda o prazo. <strong>Esperar menos</strong> muda.</p>
<h3>Uma relação que vale para filas de tudo</h3>
<p>Em 1961, John Little demonstrou uma igualdade simples, hoje chamada de <strong>Lei de Little</strong>. Em um processo estável:</p>
<div class="conta"><p>Itens em andamento = itens que chegam por dia × dias que cada um passa no processo</p></div>
<p>Se a ótica recebe 12 pedidos por dia, e cada um passa 10 dias lá dentro, há 120 óculos em andamento. A fórmula também funciona ao contrário: conte 120 caixas na prateleira, divida por 12 por dia, e o prazo real aparece, sem perguntar a ninguém.</p>
<p>Há uma consequência que surpreende: com a mesma entrada por dia, <strong>quem começa mais coisas ao mesmo tempo demora mais em cada uma</strong>. Reduzir o que está em andamento reduz o prazo.</p>` },
{ id: 'melhorar', t: 'Melhorar, nesta ordem', h: `
<p>A tentação é começar pela tecnologia. Automatizar um processo ruim só faz a confusão andar mais depressa. Uma ordem melhor é:</p>
<ol>
<li><strong>Eliminar:</strong> essa etapa precisa existir?</li>
<li><strong>Juntar:</strong> duas passagens podem virar uma?</li>
<li><strong>Reordenar:</strong> o que descobre erros pode vir antes?</li>
<li><strong>Simplificar:</strong> formulário menor, regra mais clara.</li>
<li><strong>Automatizar:</strong> o que sobrou e se repete.</li></ol>
<h3>Lotes criam espera</h3>
<p>Juntar 50 pedidos para conferir de uma vez parece eficiente: a pessoa se prepara uma vez só. Mas o primeiro pedido espera o quinquagésimo chegar. Lotes menores exigem mais preparações e entregam muito antes. O tamanho certo depende de quanto custa a preparação e de quanto vale a rapidez.</p>
<h3>Padrão não é prisão</h3>
<p>Um padrão é o melhor jeito conhecido <strong>até agora</strong>, escrito por quem faz o trabalho. Sem ele, cada um faz de um modo, e não dá para saber se uma mudança melhorou algo. Quando alguém encontra um jeito melhor, muda-se o padrão.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>O dono seguiu vinte pedidos e anotou tudo. Os números foram criados para o exemplo.</p>
<table><thead><tr><th>Etapa</th><th>Trabalho</th><th>Espera antes dela</th><th>Por que espera</th></tr></thead><tbody>
<tr><td>Registrar o pedido</td><td>5 min</td><td>1 dia</td><td>O balcão envia tudo no fim do dia</td></tr>
<tr><td>Conferir a receita</td><td>5 min</td><td>2 dias</td><td>Só é feito quando junta uma pilha</td></tr>
<tr><td>Cortar as lentes</td><td>20 min</td><td>4 dias</td><td>A máquina é preparada duas vezes por semana</td></tr>
<tr><td>Montar</td><td>15 min</td><td>2 dias</td><td>Fila</td></tr>
<tr><td>Avisar o cliente</td><td>5 min</td><td>1 dia</td><td>Uma pessoa liga pela manhã</td></tr>
<tr><td><strong>Total</strong></td><td><strong>50 min</strong></td><td><strong>10 dias</strong></td><td></td></tr></tbody></table>
<p>Ele mudou duas regras: a receita passou a ser conferida no balcão, com o cliente presente, e a máquina passou a ser preparada todos os dias.</p>
<figure><svg viewBox="0 0 520 330" class="graf" role="img" aria-label="Dias de espera, antes e depois: registrar, 1 e 1; conferir, 2 e zero; cortar, 4 e 1; montar, 2 e 2; avisar, 1 e 1.">
<path class="eixo" d="M120 10V290"/><path class="l1" style="stroke-width:16" d="M120 26H195M120 82H270M120 138H420M120 194H270M120 250H195"/><path class="l2" style="stroke-width:16" d="M120 46H195M120 158H195M120 214H270M120 270H195"/>
<text x="112" y="41" text-anchor="end">Registrar</text><text x="112" y="97" text-anchor="end">Conferir</text><text x="112" y="153" text-anchor="end">Cortar</text><text x="112" y="209" text-anchor="end">Montar</text><text x="112" y="265" text-anchor="end">Avisar</text>
<text x="203" y="32">1</text><text x="203" y="52">1</text><text x="278" y="88">2</text><text x="128" y="108">0</text><text x="428" y="144">4</text><text x="203" y="164">1</text><text x="278" y="200">2</text><text x="278" y="220">2</text><text x="203" y="256">1</text><text x="203" y="276">1</text>
<text class="t1" x="120" y="318">Antes: 10 dias</text><text class="t2" x="270" y="318">Depois: 5 dias</text></svg><figcaption>Dias de espera antes de cada etapa. Duas regras valiam metade do prazo.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>Quanto do prazo era trabalho?</strong> Um dia tem 8 horas, e 10 dias, 4.800 minutos. Cinquenta minutos são cerca de 1%.</li>
<li><strong>Quanto custou a mudança?</strong> Preparar a máquina todos os dias gasta 3 preparações a mais por semana, de 20 minutos: uma hora.</li>
<li><strong>O que mais melhorou?</strong> Conferir com o cliente presente evita ligações: antes, uma em cada dez receitas tinha uma dúvida.</li>
<li><strong>O que diz a Lei de Little?</strong> Com 12 pedidos por dia, eram 12 × 10 = 120 óculos em andamento. Agora, 60. Menos caixas, menos trocas, menos "cadê o meu?".</li>
<li><strong>O que ainda é suposição?</strong> Que os 12 pedidos por dia continuem iguais. Com entrega em 5 dias, talvez venham mais, e a fila da montagem pode crescer. É o assunto da próxima unidade.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>A Lei de Little usa médias.</strong> Vale para um processo estável, em que entra mais ou menos o que sai. Não diz quanto <strong>um</strong> pedido vai demorar.</li>
<li><strong>Nem toda espera é ruim.</strong> A massa precisa crescer. A tinta precisa secar.</li>
<li><strong>Nem todo trabalho se padroniza.</strong> Uma conversa difícil com um paciente não cabe em um roteiro.</li>
<li><strong>Cada área pode melhorar e o todo piorar.</strong> Siga o pedido, não o departamento.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Desenhar o processo na sala de reunião.</li>
<li>Cobrar velocidade de quem está esperando.</li>
<li>Automatizar antes de simplificar.</li>
<li>Criar uma aprovação para cada erro que já aconteceu.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: por que trabalhar mais rápido quase não muda o prazo? O que a Lei de Little relaciona? Por que automatizar vem por último?</p>
<details><summary>Conferir</summary><ul>
<li>Porque a maior parte do prazo costuma ser espera, e não trabalho.</li>
<li>Itens em andamento, chegada por dia e tempo no processo.</li>
<li>Porque não vale a pena acelerar o que poderia ser eliminado ou simplificado.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Cadeia de valor (1.1):</strong> as mesmas atividades, vistas de mais longe.</li>
<li><strong>Gargalos (8.2):</strong> qual etapa define o ritmo de todas.</li>
<li><strong>Gestão de mudanças (9.4):</strong> por que uma boa mudança ainda encontra resistência.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>ABBAS, Azim; GOOSHEH, Seyed (org.). <em>Fundamentals of Operations Management</em>. Fanshawe College Pressbooks, 2024. Livro introdutório gratuito, em inglês.</li>
<li>LITTLE, John D. C. A Proof for the Queuing Formula: L = λW. <em>Operations Research</em>, v. 9, n. 3, p. 383-387, 1961.</li></ul>` }
],
exercicios: [
{ id: '8.1-01', tipo: 'escolha', comp: 'operacoes', secao: 'mapear',
  enunciado: 'Uma prefeitura quer entender por que um alvará leva 45 dias. O secretário pediu a cada setor um desenho do seu processo. Todos vieram bonitos e somam 9 dias. O que fazer agora?',
  dica: 'Onde estão os outros 36 dias? Quem os veria?',
  ops: [
    { t: 'Pedir aos setores que refaçam os desenhos com mais detalhes.', d: 'Cada um desenharia melhor a sua parte. A espera entre eles continuaria sem dono.', c: 'Haveria desenhos mais bonitos, somando os mesmos 9 dias.' },
    { t: 'Acompanhar alguns alvarás reais, do pedido até a entrega.', forte: 1, d: 'Os 36 dias estão entre os setores, onde ninguém desenha. Só quem segue o papel os encontra.', c: 'É provável que apareçam pilhas, devoluções por falta de um documento e uma mesa por onde tudo passa duas vezes.' },
    { t: 'Aceitar os 9 dias como meta e cobrar quem passar do prazo.', d: 'Cobra velocidade de setores que já são rápidos. O atraso não está dentro deles.', c: 'Cada um provaria que cumpriu a sua parte, e o cidadão esperaria 45 dias.' },
    { t: 'Comprar um sistema que registre a data de cada etapa.', d: 'Ajudaria a medir, mas demora, custa e registraria um caminho que talvez nem devesse existir.', c: 'O processo atual ficaria gravado em um programa caro.' }],
  comp_txt: 'Os setores descreveram o que fazem. O alvará sabe o que acontece quando ninguém está fazendo nada.',
  principio: 'Siga o pedido, não o organograma.' },
{ id: '8.1-02', tipo: 'escolha', comp: 'analise', secao: 'tempo',
  enunciado: 'Um escritório de tradução tem 5 tradutores e 60 textos em andamento. Todos os clientes reclamam do prazo. Para mostrar serviço, o gerente orienta: "Comecem todos os textos, para cada cliente ver que o dele já está andando". O que acontece?',
  dica: 'Quantos textos cada tradutor termina por semana? Isso mudou?',
  ops: [
    { t: 'Os prazos melhoram, pois nenhum texto fica esperando o início.', d: 'Eles param de esperar para começar e passam a esperar no meio.', c: 'Todos os clientes teriam um texto começado, e nenhum, pronto.' },
    { t: 'Nada muda, pois a quantidade de trabalho é a mesma.', d: 'A quantidade é a mesma, mas trocar de texto a toda hora também gasta tempo.', c: 'O gerente se surpreenderia ao ver a produção cair.' },
    { t: 'Os clientes ficam satisfeitos, pois recebem mais notícias.', d: 'Talvez na primeira semana. O que eles querem é o texto.', c: 'As notícias acabariam quando todos ouvissem "está quase".' },
    { t: 'Cada texto demora mais, pois todos dividem as mesmas pessoas.', forte: 1, d: 'As entregas por semana não aumentam. Com mais coisas abertas, cada uma espera mais pela sua vez.', c: 'Terminar doze antes de abrir outros doze entregaria os primeiros muito mais cedo, sem atrasar os últimos.' }],
  comp_txt: 'Começar dá sensação de progresso. Só terminar é progresso para quem espera.',
  principio: 'Para entregar antes, comece menos coisas ao mesmo tempo.' },
{ id: '8.1-03', tipo: 'calculo', comp: 'operacoes', secao: 'tempo', unidade_resp: 'dias', rotulo: 'Sua resposta, em dias',
  gera() { const t = sorteia(3, 15), r = sorteia(4, 20); return { t, r, n: t * r }; },
  enunciado: v => `Uma assistência técnica recebe ${v.r} aparelhos por dia e conserta, em média, a mesma quantidade. Você conta ${v.n} aparelhos lá dentro, entre a fila e a bancada. Em média, quantos dias um aparelho passa na assistência?`,
  resposta: v => v.n / v.r, dica: 'Se entram e saem tantos por dia, quantos dias levaria para sair tudo o que está lá?',
  erros: [[v => v.n * v.r, 'Você multiplicou. A quantidade lá dentro já é o produto de chegada por tempo.'], [v => Math.round(v.r / v.n * 100) / 100, 'Você inverteu a divisão.'], [v => v.n - v.r, 'Isso é o que sobra depois de um dia de consertos, se nada entrasse.']],
  resolucao: v => `Itens em andamento = chegada × tempo. Então, tempo = ${v.n} ÷ ${v.r} = <strong>${v.n / v.r}</strong> dias. Se o balcão promete 2 dias, já se sabe que promete errado, sem precisar medir nenhum aparelho. Para reduzir o prazo à metade com a mesma chegada, seria preciso ter metade dos aparelhos lá dentro.`,
  principio: 'Conte o que está parado e saberá quanto demora.' },
{ id: '8.1-04', tipo: 'escolha', comp: 'operacoes', secao: 'melhorar',
  enunciado: 'Todo reembolso de uma empresa passa por três aprovações. A segunda pessoa aprova 100% do que recebe, sem ler: "Se o primeiro aprovou, está certo". A diretora quer um aplicativo para agilizar as três assinaturas. O que você sugeriria primeiro?',
  dica: 'O que aconteceria se a segunda aprovação sumisse?',
  ops: [
    { t: 'O aplicativo, que reduz a espera em todas as etapas.', d: 'Faria uma etapa inútil acontecer mais depressa.', c: 'A empresa pagaria para digitalizar uma assinatura que ninguém lê.' },
    { t: 'Um treinamento para que a segunda pessoa leia tudo.', d: 'Só faz sentido se houver algo que o primeiro não vê. Isso ainda não foi mostrado.', c: 'O prazo aumentaria, com o mesmo resultado.' },
    { t: 'Descobrir por que ela existe e, se possível, eliminá-la.', forte: 1, d: 'Uma etapa que aprova tudo não protege nada. Mas alguém a criou por um motivo, e vale saber qual.', c: 'Se o motivo foi uma fraude antiga, conferir por sorteio pode proteger mais do que uma assinatura automática. Depois disso, o aplicativo serve ao que restou.' },
    { t: 'Trocar a segunda pessoa por alguém mais cuidadoso.', d: 'Trata como falha pessoal o que é uma etapa sem função clara.', c: 'A nova pessoa leria por um mês e depois faria igual.' }],
  comp_txt: 'Antes de perguntar como fazer mais rápido, pergunte se precisa ser feito.',
  principio: 'Não automatize o que você poderia deixar de fazer.' },
{ id: '8.1-05', tipo: 'escolha', comp: 'operacoes', secao: 'melhorar',
  enunciado: 'Uma gráfica faz cartões em quatro etapas. O erro mais comum, um telefone digitado errado, é descoberto na última, a embalagem, quando tudo precisa ser refeito. Qual mudança tende a render mais?',
  dica: 'Quanto trabalho já foi feito quando o erro aparece?',
  ops: [
    { t: 'Pedir ao cliente que aprove a arte antes de imprimir.', forte: 1, d: 'Move a conferência para antes do trabalho caro, e para quem melhor conhece o telefone.', c: 'O erro continuaria a acontecer às vezes, mas custaria uma correção de dez segundos.' },
    { t: 'Pôr duas pessoas para conferir na embalagem.', d: 'Descobriria mais erros, sempre depois de gastar papel, tinta e tempo.', c: 'A gráfica ficaria melhor em achar o que não pode mais consertar.' },
    { t: 'Descontar o material perdido de quem digitou errado.', d: 'Assusta e não impede o próximo dedo de escorregar.', c: 'Os erros passariam a ser escondidos, e apareceriam na mão do cliente.' },
    { t: 'Embalar mais depressa, para compensar o que é refeito.', d: 'Economiza minutos na etapa que menos importa.', c: 'O retrabalho chegaria mais rápido.' }],
  comp_txt: 'O mesmo erro custa dez segundos no começo e uma tiragem no fim.',
  principio: 'Leve a conferência para o ponto mais cedo em que o erro pode ser visto.' },
{ id: '8.1-06', tipo: 'ordem', comp: 'operacoes', secao: 'melhorar',
  enunciado: 'Uma clínica quer reduzir o tempo entre o pedido de um exame e o resultado. Coloque os passos na ordem mais sensata.',
  dica: 'Veja antes de mudar. Elimine antes de automatizar.',
  itens: [['Acompanhar alguns exames reais e anotar trabalho e espera.', 'O mapa precisa mostrar o que acontece, e não o manual.'], ['Achar onde está a maior parte da espera e o motivo.', 'Lotes, horários, passagens e informações que faltam.'], ['Eliminar, juntar ou reordenar o que causa essa espera.', 'Costuma custar pouco e render muito.'], ['Escrever o novo jeito com quem faz o trabalho e testar.', 'Quem faz conhece as exceções que o papel esquece.'], ['Automatizar o que se repete e continuar medindo.', 'Agora a tecnologia acelera algo que vale a pena.']],
  principio: 'Observe, localize, simplifique, padronize e só então automatize.' },
{ id: '8.1-07', tipo: 'calculo', comp: 'analise', secao: 'tempo', unidade_resp: '%', rotulo: 'Sua resposta, em % (só o número)',
  gera() { const d = [5, 10, 20][sorteia(0, 2)], p = [1, 2, 5, 10][sorteia(0, 3)], m = d * 480 * p / 100, h = Math.floor(m / 60); return { d, m, p, tx: m < 60 ? `${m} minutos` : `${h} ${h > 1 ? 'horas' : 'hora'}${m % 60 ? ` e ${m % 60} minutos` : ''}` }; },
  enunciado: v => `Um pedido leva ${v.d} dias úteis do início ao fim. Cada dia útil tem 8 horas. Somando todas as etapas, ele recebe ${v.tx} de trabalho. Que porcentagem do prazo é trabalho?`,
  resposta: v => v.p, dica: 'Quantos minutos há no prazo todo? Compare na mesma unidade.',
  erros: [[v => 100 - v.p, 'Essa é a parte que é espera.'], [v => Math.round(v.m / (v.d * 1440) * 10000) / 100, 'Você contou dias de 24 horas. O enunciado usa dias úteis de 8.'], [v => Math.round(v.p) / 100, 'Está certo como fração. Multiplique por 100.']],
  resolucao: v => `Prazo: ${v.d} × 8 × 60 = ${(v.d * 480).toLocaleString('pt-BR')} minutos. Trabalho: ${v.m.toLocaleString('pt-BR')}. ${v.m.toLocaleString('pt-BR')} ÷ ${(v.d * 480).toLocaleString('pt-BR')} = <strong>${v.p}%</strong>. Os outros ${100 - v.p}% são espera. Se todos trabalhassem duas vezes mais rápido, o prazo cairia só ${(v.p / 2).toLocaleString('pt-BR')}%.`,
  principio: 'O prazo mora na espera. Procure ali.' },
{ id: '8.1-08', tipo: 'escolha', comp: 'pessoas', secao: 'melhorar',
  enunciado: 'Uma rede de lavanderias quer que todas as unidades lavem do mesmo modo. A matriz escreve um manual de 80 páginas e envia. Três meses depois, cada unidade continua do seu jeito. O que mais provavelmente faltou?',
  dica: 'Quem conhece as manchas, as máquinas e as exceções?',
  ops: [
    { t: 'Fiscalização, com multa para quem não seguir o manual.', d: 'Obriga a parecer que se segue. Se o manual não funciona, o problema só fica escondido.', c: 'O manual ficaria na mesa quando o fiscal chegasse, e na gaveta depois.' },
    { t: 'Um manual mais completo, com todas as situações possíveis.', d: 'Se 80 páginas não foram lidas, 200 também não serão.', c: 'A matriz trabalharia mais para ser menos lida.' },
    { t: 'Quem lava participar da escrita e poder propor mudanças.', forte: 1, d: 'Um padrão útil junta o que as melhores unidades já fazem. Quem ajudou a criar entende o motivo e o usa.', c: 'Uma folha por tipo de peça, colada ao lado da máquina e revista a cada trimestre, pode valer mais do que o livro.' },
    { t: 'Aceitar que lavar roupa é um trabalho que não se padroniza.', d: 'É um dos que mais se beneficiam: repete-se, e o cliente espera o mesmo resultado.', c: 'O cliente continuaria a ter uma loja preferida, e as outras, reclamações.' }],
  comp_txt: 'O manual dizia o que fazer. Ninguém perguntou a quem já sabia.',
  principio: 'Um padrão que não veio de quem faz o trabalho é só um papel.' },
{ id: '8.1-09', tipo: 'escolha', comp: 'analise', secao: 'limites',
  enunciado: 'Cada setor de um hospital reduziu o próprio tempo em 15%. O tempo total de internação ficou igual. O diretor não entende. Qual é a explicação mais provável?',
  dica: 'O paciente está sempre dentro de algum setor sendo atendido?',
  ops: [
    { t: 'Os setores informaram números falsos para agradar.', d: 'É possível, mas há uma explicação que não precisa de má-fé.', c: 'O diretor abriria uma investigação e perderia a confiança de quem melhorou.' },
    { t: 'O tempo poupado virou mais espera entre um setor e outro.', forte: 1, d: 'O exame sai antes e aguarda o médico, que só passa às 7h da manhã. Cada parte melhorou, e o paciente não.', c: 'Olhar um dia inteiro de um paciente mostraria os vazios. O horário da visita ou da alta pode valer mais do que todos os 15% juntos.' },
    { t: 'Quinze por cento é pouco, e a meta deveria ser de 30%.', d: 'Se 15% sumiram na espera, 30% também podem sumir.', c: 'As equipes se esforçariam o dobro pelo mesmo resultado.' },
    { t: 'Os pacientes deste período eram mais graves que antes.', d: 'Vale conferir. Mas a igualdade tão exata sugere algo na ligação entre os setores.', c: 'Uma causa externa pouparia o hospital de olhar para dentro.' }],
  comp_txt: 'Quinze por cento de quê? Do trabalho de cada um, e não do tempo do paciente.',
  principio: 'Partes mais rápidas não fazem um todo mais rápido se o tempo está nos vãos.' },
{ id: '8.1-10', tipo: 'escrita', comp: 'operacoes', secao: 'mapear',
  enunciado: 'Escolha um processo que você vive: pedir uma refeição, marcar uma consulta, fazer um trabalho em grupo. Liste as etapas com o tempo de trabalho e o de espera. Aponte a maior espera, a causa provável e uma mudança que não dependa de tecnologia.',
  referencia: 'Exemplo: marcar um exame no posto. Pegar a senha, 1 minuto. Espera de 50. Entregar o pedido, 5 minutos. Espera de 12 dias pela ligação com a data. Anotar a data, 2 minutos. Espera de 20 dias. Fazer o exame, 15 minutos. Trabalho: 23 minutos em 32 dias. A maior espera é a do dia do exame, e talvez dependa de vagas. A segunda, de 12 dias pela ligação, me parece mais fácil: soube que uma pessoa marca tudo às sextas, juntando os pedidos da semana. Mudança: marcar no próprio balcão, com a agenda aberta, na hora da entrega. O que não sei: se a agenda do laboratório pode ser vista do posto. Eu perguntaria isso a quem faz as ligações.',
  criterios: ['Listou etapas reais, com trabalho e espera separados.', 'Somou os dois tempos.', 'Apontou uma causa para a maior espera.', 'Propôs uma mudança simples e testável.', 'Reconheceu o que ainda precisaria verificar.'],
  principio: 'Escreva os tempos. A surpresa quase sempre está na coluna da espera.' },
{ id: '8.1-O1', oraculo: 1, tipo: 'calculo', comp: 'operacoes', secao: 'melhorar', unidade_resp: 'minutos', rotulo: 'Sua resposta, em minutos',
  gera() { return { n: sorteia(5, 20) * 2, m: sorteia(2, 6) }; },
  enunciado: v => `Um pedido de ${v.n} convites passa por duas etapas, imprimir e dobrar. Cada etapa leva ${v.m} minutos por convite, feita por pessoas diferentes. Hoje, imprimem-se os ${v.n} e só então se começa a dobrar. Se cada convite passasse para a dobra assim que impresso, em quantos minutos o pedido ficaria pronto?`,
  resposta: v => (v.n + 1) * v.m, dica: 'O último convite impresso ainda precisa ser dobrado. Quando ele fica impresso?',
  erros: [[v => 2 * v.n * v.m, 'Esse é o tempo de hoje, com uma etapa esperando a outra terminar.'], [v => v.n * v.m, 'Nesse instante, o último convite acabou de ser impresso. Falta dobrá-lo.'], [v => (v.n - 1) * v.m, 'Esse é o tempo que se economiza.']],
  resolucao: v => `Hoje: ${v.n} × ${v.m} + ${v.n} × ${v.m} = ${2 * v.n * v.m} minutos. Passando um a um, as duas pessoas trabalham ao mesmo tempo. O último é impresso no minuto ${v.n * v.m} e dobrado em mais ${v.m}: <strong>${(v.n + 1) * v.m}</strong> minutos. Ninguém trabalhou mais rápido. Além disso, um erro na impressão seria visto no primeiro convite, e não no último.`,
  principio: 'Quem espera o lote inteiro espera também os erros do lote inteiro.' },
{ id: '8.1-O2', oraculo: 1, liga: ['1.4', '8.1'], tipo: 'escolha', comp: 'pessoas', secao: 'melhorar',
  enunciado: 'Para agilizar pagamentos, um gerente propõe que a mesma pessoa cadastre o fornecedor, aprove a nota e faça a transferência: "São duas passagens a menos". O processo cairia de 6 para 1 dia. O que você responderia?',
  dica: 'Essas passagens são espera inútil ou têm outra função?',
  ops: [
    { t: 'Aprovar: eliminar passagens é o caminho certo para o prazo.', d: 'Em geral, sim. Mas uma dessas passagens é a que impede alguém de pagar a si mesmo.', c: 'O pagamento ficaria rápido também para um fornecedor inventado.' },
    { t: 'Recusar: controles existem para ser cumpridos, e não discutidos.', d: 'Protege a empresa e abandona o problema dos 6 dias.', c: 'Os fornecedores continuariam a esperar por uma pilha na mesa de alguém.' },
    { t: 'Aprovar, desde que a pessoa escolhida seja de confiança.', d: 'Confiança não é controle. E a regra fica quando a pessoa sair.', c: 'Um funcionário honesto ficaria exposto a uma suspeita que não teria como afastar.' },
    { t: 'Manter duas pessoas e atacar a espera entre uma e outra.', forte: 1, d: 'A separação leva minutos. Os 6 dias vêm da pilha. Dá para ter o controle sem a demora.', c: 'Aprovar todos os dias, em vez de uma vez por semana, pode trazer o prazo para 2 dias, com o risco de hoje.' }],
  comp_txt: 'A 1.4 explica por que separar funções. A 8.1 mostra que o problema raramente é a segunda pessoa. É a pilha dela.',
  principio: 'Corte a espera do controle, não o controle.' },
{ id: '8.1-O3', oraculo: 1, liga: ['4.1', '8.1'], tipo: 'escolha', comp: 'financeiro', secao: 'tempo',
  enunciado: 'Uma marcenaria gasta R$ 1.000 em materiais por móvel, comprados no primeiro dia. Ela faz 2 móveis por dia, e cada um leva 30 dias até ficar pronto. Uma reorganização reduziria isso a 12 dias. Além de clientes mais felizes, o que muda?',
  dica: 'Quantos móveis há em andamento hoje? Quanto dinheiro há neles?',
  ops: [
    { t: 'O lucro por móvel, pois cada um passa a gastar menos material.', d: 'O material por móvel é o mesmo. O que muda é por quanto tempo ele fica parado.', c: 'Alguém procuraria na DRE um ganho que está no caixa.' },
    { t: 'Nada no dinheiro, pois a marcenaria faz os mesmos 2 por dia.', d: 'A produção é a mesma, mas o dinheiro preso no meio do caminho, não.', c: 'O dono deixaria de ver R$ 36 mil saindo da oficina para a conta.' },
    { t: 'O material em andamento cai de R$ 60 mil para R$ 24 mil.', forte: 1, d: 'Pela Lei de Little: 2 × 30 = 60 móveis; 2 × 12 = 24. A R$ 1.000 cada, são R$ 36 mil liberados.', c: 'Esse dinheiro pode pagar dívidas ou comprar à vista com desconto. E acontece uma vez só: não se repete todo mês.' },
    { t: 'A capacidade, que passa de 2 para 5 móveis por dia.', d: 'Esperar menos não faz as pessoas produzirem mais. O ritmo depende da etapa mais lenta.', c: 'A marcenaria aceitaria pedidos que não consegue entregar.' }],
  comp_txt: 'A 4.1 procura dinheiro preso no estoque. A 8.1 mostra que ele também está preso no que ainda está sendo feito.',
  principio: 'Prazo menor é também dinheiro que volta para casa.' },
{ id: '8.1-O4', oraculo: 1, liga: ['7.3', '8.1'], tipo: 'escolha', comp: 'mercado', secao: 'tempo',
  enunciado: 'Uma empresa de reformas recebe 40 pedidos de orçamento por mês e fecha 8. Os orçamentos levam 9 dias. Uma pesquisa com quem não fechou mostra: 60% já tinham contratado outra empresa quando a proposta chegou. O orçamentista trabalha 2 horas em cada um. O que atacar?',
  dica: 'O funil vaza em uma etapa. O que há dentro dela?',
  ops: [
    { t: 'O preço, que deve estar acima do das outras empresas.', d: 'Quem já contratou outra nem chegou a ver o preço.', c: 'A empresa daria descontos em propostas que chegam tarde.' },
    { t: 'Os 9 dias: há 2 horas de trabalho e o resto é espera.', forte: 1, d: 'O vazamento é o atraso. Descobrir por que o pedido fica parado custa menos do que qualquer anúncio.', c: 'Se 60% dos 32 perdidos são 19, recuperar um terço deles levaria os fechamentos de 8 para uns 14. Uma estimativa em 24 horas, com a visita depois, pode ser um bom teste.' },
    { t: 'A divulgação, para receber 60 pedidos no lugar de 40.', d: 'Mais pedidos aumentariam a fila do orçamentista e o atraso.', c: 'Os 9 dias virariam 13, e mais gente contrataria outra empresa.' },
    { t: 'O orçamentista, que deveria fazer cada um em 1 hora.', d: 'Pouparia uma hora em nove dias.', c: 'A proposta chegaria com mais erros e com o mesmo atraso.' }],
  comp_txt: 'A 7.3 localiza o vazamento. A 8.1 abre a etapa e encontra uma pilha.',
  principio: 'Às vezes, o melhor investimento em vendas é responder antes.' }
]});
