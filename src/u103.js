CONTEUDO.unidades.push({
id: '10.3', titulo: 'Diagnóstico e estruturação de problemas', modulo: 10, revisado: '24/12/2026',
objetivos: ['Definir um problema sem esconder nele uma solução.', 'Dividir um problema grande em partes que não se repetem e não deixam buracos.', 'Escolher o que investigar primeiro e reconhecer quando parar.'],
abertura: {
  enunciado: 'A receita de uma escola de idiomas caiu 20% em um semestre. O diretor diz: "Precisamos de uma campanha para atrair alunos novos". Ele pede a você um orçamento de publicidade. O que você faz?',
  ops: [
    { t: 'Preparo o orçamento, com três opções de preço.', r: 'Responde ao pedido, e talvez não ao problema. Se os alunos novos continuam a chegar, a campanha vai encher um balde furado.' },
    { t: 'Pergunto de onde veio a queda antes de falar em campanha.', r: 'É o começo certo. A receita pode cair por menos alunos novos, mais saídas ou preços menores. A demonstração mostra qual dos três foi.' },
    { t: 'Sugiro reduzir custos até a receita se recuperar.', r: 'Pode ser necessário para sobreviver, mas ainda não explica nada. E cortar no lugar errado pode aumentar a queda.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>O pedido é claro. Será que o problema também é?</p><!--ABERTURA-->` },
{ id: 'definir', t: 'Qual é mesmo o problema?', h: `
<p>Um problema é a <strong>distância</strong> entre como as coisas estão e como deveriam estar. Para enunciá-lo, responda: o que mudou, quanto, desde quando, onde e quem se importa com isso?</p>
<table><thead><tr><th>Enunciado</th><th>O que há de errado</th></tr></thead><tbody>
<tr><td>"Falta publicidade"</td><td>É uma solução disfarçada de problema</td></tr>
<tr><td>"A escola vai mal"</td><td>É vago: nenhum fato poderia desmentir</td></tr>
<tr><td>"A receita mensal caiu de R$ 100 mil para R$ 80 mil neste semestre"</td><td>Nada. Agora dá para investigar</td></tr></tbody></table>
<h3>Mude a moldura</h3>
<p>Thomas Wedell-Wedellsborg conta um caso conhecido. Os inquilinos de um prédio reclamam do elevador lento. Se o problema é "o elevador é lento", as soluções são caras: trocar o motor, trocar o elevador. Se o problema é "a espera é chata", basta pôr um <strong>espelho</strong> ao lado da porta.</p>
<p>O <strong>enquadramento</strong> é a forma como se descreve um problema, e ela decide que soluções chegam a ser pensadas. Antes de resolver, tente descrevê-lo de outras duas maneiras: pelos olhos de outra pessoa e pelo objetivo que está por trás.</p>
<p class="pense"><strong>Pense:</strong> escolha um problema seu. Que solução já está escondida no jeito como você o descreve?</p>` },
{ id: 'dividir', t: 'Dividir sem repetir nem esquecer', h: `
<p>Problemas grandes paralisam. Dividi-los em partes menores mostra onde olhar. Uma <strong>árvore de problemas</strong> começa com a pergunta principal e a abre em ramos:</p>
<div class="conta"><p>Receita = número de alunos × mensalidade</p><p>Alunos = os que havia + os que entraram − os que saíram</p></div>
<p>Uma boa divisão tem duas qualidades, resumidas na sigla <strong>MECE</strong>, que Barbara Minto criou na consultoria McKinsey:</p>
<ul>
<li><strong>as partes não se repetem:</strong> nada aparece em dois ramos;</li>
<li><strong>juntas, não deixam buraco:</strong> tudo o que importa está em algum ramo.</li></ul>
<table><thead><tr><th>Dividir clientes em</th><th>Funciona?</th></tr></thead><tbody>
<tr><td>Jovens, mulheres e quem mora longe</td><td>Não: uma jovem que mora longe conta três vezes, e um senhor vizinho, nenhuma</td></tr>
<tr><td>Novos e antigos</td><td>Sim: cada um está em um grupo, e só em um</td></tr></tbody></table>
<h3>Três formas de dividir</h3>
<ol>
<li><strong>Por uma conta:</strong> lucro = receita − custo. É a mais segura.</li>
<li><strong>Por etapas:</strong> viu, visitou, comprou, voltou.</li>
<li><strong>Por grupos:</strong> região, produto, tipo de cliente.</li></ol>
<p>Não existe uma única árvore certa. Se a primeira não separar nada de interessante, corte por outro lado.</p>` },
{ id: 'investigar', t: 'Do ramo à causa', h: `
<p>Uma árvore completa tem muitos ramos. Investigar todos por igual é o jeito mais lento de chegar. Escolha por dois critérios: quanto o ramo <strong>pesa</strong> no resultado e quão <strong>fácil</strong> é conferir.</p>
<h3>Uma hipótese por vez, com data para morrer</h3>
<p>Para cada ramo escolhido, escreva:</p>
<ul>
<li><strong>a hipótese:</strong> "as saídas aumentaram nas turmas da noite";</li>
<li><strong>o que eu veria se fosse verdade:</strong> mais cancelamentos à noite do que de manhã;</li>
<li><strong>o que me faria abandoná-la:</strong> o mesmo aumento em todos os horários.</li></ul>
<p>A terceira linha é a mais importante. Sem ela, procura-se só o que confirma, como avisou a unidade 1.3.</p>
<h3>Compare</h3>
<p>Quase todo diagnóstico é uma comparação: antes e depois, aqui e ali, quem saiu e quem ficou. Um número sozinho não acusa ninguém.</p>
<h3>Quando parar</h3>
<p>Pare quando a causa encontrada <strong>explicar o tamanho</strong> da queda, for confirmada por <strong>mais de uma fonte</strong> e já permitir uma <strong>decisão</strong>. Certeza completa não existe, e esperá-la também tem um custo. Se mais uma semana de análise não mudaria a recomendação, a análise acabou.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>A escola passou de R$ 100 mil para R$ 80 mil por mês. Vamos descer pela árvore. Os números foram criados para o exemplo.</p>
<p><strong>Primeiro corte: preço ou alunos?</strong> A mensalidade continua em R$ 200. Os alunos caíram de 500 para 400. O preço sai da lista.</p>
<p><strong>Segundo corte: entradas ou saídas?</strong></p>
<table><thead><tr><th>No semestre</th><th>Anterior</th><th>Este</th></tr></thead><tbody>
<tr><td>Alunos no início</td><td>500</td><td>500</td></tr>
<tr><td>Entraram</td><td>100</td><td>100</td></tr>
<tr><td>Saíram</td><td>100</td><td><strong>200</strong></td></tr>
<tr><td>Alunos no fim</td><td>500</td><td>400</td></tr></tbody></table>
<p>As entradas não mudaram. A campanha resolveria um problema que a escola não tem.</p>
<p><strong>Terceiro corte: quem saiu?</strong></p>
<figure><svg viewBox="0 0 520 230" class="graf" role="img" aria-label="Saídas por turma, antes e agora. Básico: 60 e 60. Intermediário de manhã: 15 e 15. Intermediário à noite: 25 e 125.">
<path class="eixo" d="M150 10V196"/><path class="l1" style="stroke-width:18" d="M150 26H294M150 92H186M150 158H210"/><path class="l2" style="stroke-width:18" d="M150 48H294M150 114H186M150 180H450"/>
<text x="140" y="42" text-anchor="end">Básico</text><text x="140" y="108" text-anchor="end">Interm. manhã</text><text x="140" y="174" text-anchor="end">Interm. noite</text>
<text x="302" y="31">60</text><text x="302" y="53">60</text><text x="194" y="97">15</text><text x="194" y="119">15</text><text x="218" y="163">25</text><text class="t2" x="458" y="185">125</text>
<text class="t1" x="150" y="222">Semestre anterior</text><text class="t2" x="310" y="222">Este semestre</text></svg><figcaption>As 100 saídas a mais estão todas em um só lugar.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>O que mudou nas turmas da noite?</strong> O horário. Para economizar com o segurança, a aula das 19h30 passou para as 18h.</li>
<li><strong>Coincidência ou causa?</strong> As turmas que não mudaram de horário não perderam mais alunos. É uma boa comparação, e ainda não uma prova.</li>
<li><strong>Uma segunda fonte.</strong> De 20 ex-alunos ouvidos, 16 disseram que saem do trabalho às 18h.</li>
<li><strong>Explica o tamanho?</strong> Sim. As 100 saídas a mais são toda a diferença, e 100 × R$ 200 são os R$ 20 mil.</li>
<li><strong>Qual era o problema, afinal?</strong> Não era "falta de publicidade". Era "a escola fechou a porta na hora em que os alunos chegavam". A solução ainda precisa ser escolhida, e é o tema da próxima unidade.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Nem tudo cabe em uma árvore.</strong> Em problemas em que as partes se influenciam, como o trânsito ou a confiança em uma equipe, separar esconde o principal.</li>
<li><strong>Uma árvore bonita não é uma resposta.</strong> Ela só organiza as perguntas.</li>
<li><strong>Quem pede pode não querer ouvir.</strong> O horário foi mudado por alguém, talvez por quem pediu a campanha. Traga fatos, e não acusações.</li>
<li><strong>Em uma urgência, estanque primeiro.</strong> Diagnostique em seguida.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Aceitar o problema como foi entregue.</li>
<li>Coletar todos os dados antes de ter uma pergunta.</li>
<li>Misturar ramos: "preço, jovens e internet".</li>
<li>Parar na primeira causa que parece boa.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: como saber se um enunciado esconde uma solução? O que faz uma boa divisão? Quando o diagnóstico termina?</p>
<details><summary>Conferir</summary><ul>
<li>Se ele começa com "falta" ou "precisamos de", provavelmente esconde. Um problema descreve uma distância, e não um remédio.</li>
<li>As partes não se repetem e, juntas, não deixam buraco.</li>
<li>Quando a causa explica o tamanho, tem mais de uma fonte e já permite decidir.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Decisão e evidências (1.3):</strong> a prova que poderia desmentir.</li>
<li><strong>Causa-raiz (8.4):</strong> separar antes de explicar, e taxas em vez de quantidades.</li>
<li><strong>Recomendação (10.4):</strong> do diagnóstico ao que fazer na segunda-feira.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>LAVERTY, Michael; LITTEL, Chris <em>et al</em>. <em>Entrepreneurship</em>. OpenStax, 2020. O capítulo 6 trata de solução de problemas. Gratuito, em inglês.</li>
<li>MINTO, Barbara. <em>The Pyramid Principle</em>: Logic in Writing and Thinking.</li>
<li>WEDELL-WEDELLSBORG, Thomas. Are You Solving the Right Problems? <em>Harvard Business Review</em>, v. 95, n. 1, p. 76-83, 2017.</li></ul>` }
],
exercicios: [
{ id: '10.3-01', tipo: 'escolha', comp: 'analise', secao: 'definir',
  enunciado: 'Um hospital discute as longas esperas no pronto-socorro. Qual enunciado do problema é o melhor ponto de partida?',
  dica: 'Qual deles descreve uma distância sem escolher o remédio?',
  ops: [
    { t: '"Precisamos contratar mais médicos para o turno da noite."', d: 'É uma solução. Talvez a espera seja por exames, e não por médicos.', c: 'Haveria mais médicos esperando pelos mesmos exames.' },
    { t: '"O atendimento está péssimo, e a equipe não colabora."', d: 'Junta uma queixa a uma acusação. Nenhuma delas se mede.', c: 'A reunião seria sobre a equipe, e a equipe deixaria de falar.' },
    { t: '"Falta um sistema moderno para organizar a fila."', d: 'Começa com "falta" e termina com uma compra.', c: 'A fila ficaria muito bem organizada e do mesmo tamanho.' },
    { t: '"Desde março, a espera à noite passou de 40 para 95 minutos."', forte: 1, d: 'Diz o que mudou, quanto, quando e onde. Não decide nada antes da hora.', c: 'A próxima pergunta já aparece: o que mudou em março, e por que só à noite?' }],
  comp_txt: 'Três enunciados já sabem a resposta. Um abre uma pergunta.',
  principio: 'Se o problema já contém a solução, ninguém vai procurar outra.' },
{ id: '10.3-02', tipo: 'escolha', comp: 'analise', secao: 'dividir',
  enunciado: 'Uma loja quer entender por que o lucro caiu. Qual divisão não repete nem esquece nada?',
  dica: 'Teste cada uma: algo caberia em dois ramos? Algo ficaria de fora?',
  ops: [
    { t: 'Concorrência, preço, atendimento e crise econômica.', d: 'São causas possíveis, misturadas. A crise afeta o preço, e os custos sumiram.', c: 'O aumento do aluguel não teria em que ramo entrar.' },
    { t: 'Receita e custo; na receita, clientes e gasto por cliente.', forte: 1, d: 'Vem de uma conta. Tudo o que muda o lucro passa por um dos ramos, e só por um.', c: 'Os custos também precisam ser abertos, por exemplo em fixos e variáveis. As causas entram depois, em cada ramo.' },
    { t: 'Produtos caros, produtos populares e produtos importados.', d: 'Um produto importado pode ser caro. E falta tudo o que não é produto.', c: 'O mesmo vinho seria contado duas vezes, e o aluguel, nenhuma.' },
    { t: 'Vendas na loja, vendas pela internet e clientes fiéis.', d: 'Clientes fiéis compram nos dois lugares. E os custos ficaram de fora.', c: 'A soma dos ramos daria mais do que a loja vendeu.' }],
  comp_txt: 'As outras listas parecem completas até alguém perguntar pelo aluguel.',
  principio: 'Quando puder, comece por uma conta. Ela não esquece nada.' },
{ id: '10.3-03', tipo: 'calculo', comp: 'analise', secao: 'dividir',
  gera() { const a = sorteia(6, 12) * 100, d = sorteia(1, 4) * 50, p = sorteia(5, 12) * 10, e = sorteia(1, 3) * 5; return { a, b: a - d, d, p, q: p - e, e }; },
  enunciado: v => `Um restaurante tinha ${v.a.toLocaleString('pt-BR')} clientes por mês, com gasto médio de ${reais(v.p)}. Hoje, tem ${v.b.toLocaleString('pt-BR')}, com gasto médio de ${reais(v.q)}. Quanto da queda da receita se deve à perda de clientes, calculada com o gasto médio antigo?`,
  resposta: v => v.d * v.p, dica: 'Quantos clientes se foram? Quanto cada um deles gastava?',
  erros: [[v => v.a * v.p - v.b * v.q, 'Essa é a queda total. Uma parte vem do gasto menor de quem ficou.'], [v => v.b * v.e, 'Essa é a parte do gasto menor de quem ficou.'], [v => v.d * v.q, 'Você usou o gasto novo. Quem saiu gastava o valor antigo.']],
  resolucao: v => { const t = v.a * v.p - v.b * v.q, c = v.d * v.p, g = v.b * v.e; return `Clientes perdidos: ${v.d}. ${v.d} × ${reais(v.p)} = <strong>${reais(c)}</strong>. O resto vem de quem ficou e gasta menos: ${v.b.toLocaleString('pt-BR')} × ${reais(v.e)} = ${reais(g)}. As duas partes somam ${reais(t)}, a queda toda. ${c > g ? 'A perda de clientes pesa mais: comece por ela.' : g > c ? 'O gasto menor pesa mais, embora a perda de clientes seja mais visível.' : 'As duas partes pesam o mesmo.'}`; },
  principio: 'Divida a queda antes de explicá-la. A parte maior nem sempre é a mais comentada.' },
{ id: '10.3-04', tipo: 'escolha', comp: 'comunicacao', secao: 'definir',
  enunciado: 'Os passageiros de um aeroporto reclamam da demora das malas. A equipe reduziu a espera de 15 para 9 minutos, com alto custo, e as queixas continuam. Que novo enquadramento abre mais caminhos?',
  dica: 'O que as pessoas fazem durante os 9 minutos?',
  ops: [
    { t: '"Como reduzir a espera de 9 para 5 minutos?"', d: 'É a mesma moldura, com um número menor e um custo maior.', c: 'A equipe gastaria mais para continuar a ouvir as mesmas queixas.' },
    { t: '"Como explicar que 9 minutos é um tempo muito bom?"', d: 'Tenta mudar a opinião das pessoas em vez da experiência.', c: 'Os passageiros ficariam parados, agora com um cartaz para ler.' },
    { t: '"Por que a espera incomoda, e o que a tornaria tolerável?"', forte: 1, d: 'Passa do tempo no relógio para o tempo sentido. Ficar parado incomoda mais do que andar ou se ocupar.', c: 'Daí vêm ideias baratas: um caminho um pouco mais longo até a esteira, um aviso com o tempo que falta. É a lógica do espelho no elevador. Só não vale usá-la para esconder um serviço ruim.' },
    { t: '"Quais companhias aéreas geram mais reclamações de malas?"', d: 'É uma divisão útil, dentro do mesmo enquadramento.', c: 'Haveria um ranking de culpados e nenhuma ideia nova.' }],
  comp_txt: 'As outras três perguntam sobre malas. A melhor pergunta sobre pessoas.',
  principio: 'Se as soluções estão ficando caras, tente mudar a pergunta.' },
{ id: '10.3-05', tipo: 'escolha', comp: 'analise', secao: 'investigar',
  enunciado: 'As vendas de uma rede de 30 lojas caíram R$ 300 mil. A equipe lista 14 causas possíveis e pretende estudar todas, por três meses. Um primeiro corte mostra que duas lojas perderam, juntas, R$ 270 mil. O que fazer agora?',
  dica: 'Quanto da queda essas duas lojas explicam?',
  ops: [
    { t: 'Investigar o que mudou nas duas lojas e deixar o resto para depois.', forte: 1, d: 'Elas explicam 90% da queda. Quase todo o esforço deve ir para lá.', c: 'Das 14 causas, só interessam as que poderiam atingir essas duas e poupar as outras 28. Várias saem da lista sem nenhum estudo.' },
    { t: 'Seguir o plano de três meses, para não deixar passar nenhuma causa.', d: 'Trata uma causa de R$ 1 mil com o mesmo cuidado que uma de R$ 270 mil.', c: 'As duas lojas perderiam mais três meses de vendas enquanto o relatório crescia.' },
    { t: 'Fechar as duas lojas, que são claramente o problema da rede.', d: 'São onde o problema aparece. Ainda não se sabe qual é.', c: 'Talvez uma obra na rua terminasse na semana seguinte ao fechamento.' },
    { t: 'Fazer uma votação na equipe, para escolher as três causas prováveis.', d: 'Uma votação mede o que a equipe acha. Os dados já mostram onde olhar.', c: 'Ganharia a causa mais comentada no café.' }],
  comp_txt: 'O primeiro corte valeu mais do que as 14 hipóteses: disse onde procurar.',
  principio: 'Vá primeiro aonde está o tamanho do problema.' },
{ id: '10.3-06', tipo: 'ordem', comp: 'analise', secao: 'investigar',
  enunciado: 'Um clube quer saber por que perde sócios. Coloque os passos do diagnóstico na ordem mais sensata.',
  dica: 'Primeiro o tamanho, depois o lugar, depois a causa.',
  itens: [['Escrever o problema com número, data e lugar.', 'Evita que cada um investigue um problema diferente.'], ['Dividir em partes que não se repetem.', 'Entradas e saídas; por idade; por tempo de clube.'], ['Achar em que parte a mudança se concentra.', 'O resto pode esperar.'], ['Formular uma hipótese e o que a derrubaria.', 'Protege contra a explicação preferida.'], ['Confirmar com outra fonte e ver se explica o tamanho.', 'Se explicar só um terço, ainda há o que procurar.']],
  principio: 'Enuncie, divida, localize, suponha e confirme.' },
{ id: '10.3-07', tipo: 'calculo', comp: 'analise', secao: 'investigar', unidade_resp: 'cabeleireiros', rotulo: 'Sua resposta, em número de cabeleireiros',
  gera() { const h = sorteia(4, 10) * 1, d = [20, 25][sorteia(0, 1)], n = sorteia(2, 12) * 10, c = [1, 2][sorteia(0, 1)]; return { h, d, n, c, p: h * d * n / c }; },
  enunciado: v => `Você quer estimar quantos cabeleireiros há em uma cidade de ${v.p.toLocaleString('pt-BR')} habitantes, sem nenhuma lista. Suponha que cada pessoa corte o cabelo ${v.c === 1 ? 'uma vez' : 'duas vezes'} por mês, em média, e que cada cabeleireiro faça ${v.h} cortes por dia, em ${v.d} dias por mês. Quantos cabeleireiros essa cidade sustenta?`,
  resposta: v => v.n, dica: 'Quantos cortes a cidade faz por mês? Quantos cada cabeleireiro consegue fazer?',
  erros: [[v => v.p * v.c / v.h, 'Você dividiu pelos cortes de um dia. Use os do mês.'], [v => v.h * v.d, 'Esses são os cortes de um cabeleireiro por mês.'], [v => v.p * v.c, 'Esses são os cortes da cidade por mês. Falta dividir pelo que cada um faz.']],
  resolucao: v => `Cortes por mês: ${v.p.toLocaleString('pt-BR')} × ${v.c} = ${(v.p * v.c).toLocaleString('pt-BR')}. Cada cabeleireiro: ${v.h} × ${v.d} = ${v.h * v.d}. ${(v.p * v.c).toLocaleString('pt-BR')} ÷ ${v.h * v.d} = <strong>${v.n}</strong>. O valor exato não importa. Importa a ordem de grandeza: perto de ${v.n}, e não de ${v.n * 10}. E cada suposição está à vista, pronta para ser trocada por um dado melhor.`,
  principio: 'Uma estimativa aberta vale mais do que um número pronto sem origem.' },
{ id: '10.3-08', tipo: 'escolha', comp: 'analise', secao: 'investigar',
  enunciado: 'Uma analista acredita que a queda nas vendas de um site se deve ao novo visual. Reuniu 12 e-mails de clientes que detestaram a mudança. O que mais ajudaria a saber se ela tem razão?',
  dica: 'O que ela veria se estivesse errada?',
  ops: [
    { t: 'Procurar mais e-mails com reclamações sobre o visual.', d: 'Vai encontrá-los. Existiriam mesmo que a causa fosse outra.', c: 'A pilha cresceria, e a dúvida ficaria do mesmo tamanho.' },
    { t: 'Ver em que dia a queda começou e se atingiu a todos igual.', forte: 1, d: 'Se começou antes do novo visual, ou só em um produto, a hipótese cai. É uma prova que pode dizer não.', c: 'Melhor ainda seria mostrar o visual antigo a uma parte dos visitantes, por sorteio, e comparar as vendas.' },
    { t: 'Perguntar à equipe de design o que ela acha do novo visual.', d: 'A equipe tem motivos para defendê-lo. E a opinião dela não mede vendas.', c: 'A discussão seria sobre bom gosto.' },
    { t: 'Voltar já ao visual antigo, para acabar com o problema.', d: 'Pode até servir de teste, se nada mais mudar. Sem isso, não se saberá o que funcionou.', c: 'As vendas subiriam no Natal, e o visual levaria a fama.' }],
  comp_txt: 'Doze e-mails mostram que há quem não goste. Não mostram que é por isso que se vende menos.',
  principio: 'Procure o fato que faria você mudar de ideia. Se ele não aparecer, acredite um pouco mais.' },
{ id: '10.3-09', tipo: 'escolha', comp: 'estrategia', secao: 'investigar',
  enunciado: 'Uma equipe já sabe, por duas fontes, que 85% dos atrasos vêm de um fornecedor. Trocar custa pouco e pode ser desfeito. Um colega pede mais um mês de análise, "para ter 100% de certeza". O que responder?',
  dica: 'O que esse mês poderia mostrar que mudaria a decisão?',
  ops: [
    { t: 'Aceitar, pois decisões importantes pedem toda a certeza possível.', d: 'O possível já custaria um mês de atrasos. E esta decisão pode ser desfeita.', c: 'A equipe teria um relatório impecável e mais trinta dias de clientes irritados.' },
    { t: 'Recusar, pois análises demais são sempre uma perda de tempo.', d: 'Nem sempre são. Aqui é que não mudariam a escolha.', c: 'Na próxima decisão, cara e definitiva, a equipe pularia a análise de que precisava.' },
    { t: 'Fazer a análise nos fins de semana, para não atrasar ninguém.', d: 'Custa o descanso de todos por uma informação que não muda nada.', c: 'A certeza chegaria cansada e igual.' },
    { t: 'Perguntar o que mudaria a decisão. Se for nada, decidir já.', forte: 1, d: 'A informação só vale se puder alterar a escolha. Com uma causa clara e uma decisão reversível, agir também ensina.', c: 'Troque o fornecedor, acompanhe os atrasos por um mês e investigue os outros 15% com os dados novos.' }],
  comp_txt: 'O colega pergunta se temos certeza. A pergunta é se a certeza que falta faria diferença.',
  principio: 'A análise termina quando já não pode mudar a decisão.' },
{ id: '10.3-10', tipo: 'escrita', comp: 'analise', secao: 'dividir',
  enunciado: 'Escolha um problema real, seu ou de uma organização. Escreva-o como uma distância, com números se puder. Reescreva-o com outro enquadramento. Divida-o em partes que não se repitam nem deixem buraco, escolha o ramo mais importante e diga que fato faria você abandonar a sua hipótese.',
  referencia: 'Exemplo: sobra pouco dinheiro no fim do mês. Como distância: eu guardava uns R$ 400 por mês até junho. Desde julho, guardo uns R$ 50. Outro enquadramento: "gasto demais" pode ser "decido tarde demais", porque só olho a conta no dia 28. Divisão: dinheiro que sobra = o que entra − o que sai. O que entra não mudou. O que sai: contas fixas e gastos variáveis. As fixas subiram R$ 60 (aluguel). Faltam explicar R$ 290, nos variáveis: mercado, transporte, comida fora e resto. Hipótese: comida fora, desde que mudei de turno em julho. O que me faria abandoná-la: o extrato mostrar que esse gasto está igual ao de maio. Olhei: subiu R$ 240. Explica quase tudo. Restam R$ 50, e não vou gastar o domingo com eles. A solução talvez não seja "ter disciplina". Talvez seja levar marmita na terça e na quinta, quando saio às 22h.',
  criterios: ['Descreveu uma distância, e não uma solução.', 'Propôs um enquadramento realmente diferente.', 'Dividiu sem repetir nem deixar de fora algo importante.', 'Escolheu o ramo pelo peso no resultado.', 'Disse que fato derrubaria a hipótese.'],
  principio: 'Problema bem dividido já está meio explicado.' },
{ id: '10.3-O1', oraculo: 1, tipo: 'calculo', comp: 'analise', secao: 'investigar', unidade_resp: '%', rotulo: 'Sua resposta, em % (só o número)',
  gera() { const t = [200, 400, 500][sorteia(0, 2)], a = sorteia(7, 11) * 5, b = sorteia(4, 6) * 5; return { t, x: t * a / 100, y: t * b / 100, r: a + b, z: t * (100 - a - b) / 100 }; },
  enunciado: v => `Um serviço de internet recebeu ${v.t} reclamações no mês: ${v.x} sobre lentidão, ${v.y} sobre cobranças erradas e as outras ${v.z} sobre nove assuntos diferentes. Que porcentagem das reclamações sumiria se os dois primeiros problemas fossem resolvidos?`,
  resposta: v => v.r, dica: 'Quantas reclamações são desses dois assuntos? Que parte do total elas representam?',
  erros: [[v => 100 - v.r, 'Essa é a parte que continuaria.'], [v => v.x / v.t * 100, 'Essa é só a lentidão. Some as cobranças.'], [v => Math.round(2 / 11 * 10000) / 100, 'Você contou os assuntos, e não as reclamações.']],
  resolucao: v => `${v.x} + ${v.y} = ${v.x + v.y}. ${v.x + v.y} ÷ ${v.t} = <strong>${v.r}%</strong>. Dois assuntos em onze respondem por ${v.r}% das queixas. É por aí que se começa, a menos que um dos nove restantes seja grave, como um risco de choque no aparelho. Quantidade não é o único peso.`,
  principio: 'Poucos ramos costumam carregar quase toda a árvore. Ache-os e confira se há algum pequeno e perigoso.' },
{ id: '10.3-O2', oraculo: 1, liga: ['8.4', '10.3'], tipo: 'escolha', comp: 'analise', secao: 'dividir',
  enunciado: 'As devoluções de uma loja virtual dobraram. A equipe dividiu por produto, por região e por mês, e o aumento é igual em todos. Um gerente conclui: "Então não há uma causa. É azar". Qual é a melhor resposta?',
  dica: 'O que poderia atingir todos os produtos e regiões ao mesmo tempo?',
  ops: [
    { t: 'Há uma pista: a causa é algo comum a todos. Corte por outro lado.', forte: 1, d: 'Aumento igual em toda parte elimina causas locais. Sobram as gerais: a transportadora, a embalagem, a regra de devolução, o próprio site.', c: 'Dividir pelo motivo da devolução ou pela transportadora pode separar o que os três primeiros cortes não separaram.' },
    { t: 'O gerente tem razão: sem diferença entre os grupos, foi o acaso.', d: 'O acaso não costuma dobrar tudo ao mesmo tempo e por igual.', c: 'A loja esperaria a sorte virar, com o dobro de devoluções.' },
    { t: 'Faltam dados. É preciso dividir por cidade e por cada item.', d: 'É o mesmo corte, mais fino. O aumento continuaria espalhado.', c: 'Mil linhas de planilha mostrariam mil vezes a mesma coisa.' },
    { t: 'A causa são os clientes, que passaram a devolver por qualquer motivo.', d: 'É uma hipótese possível, dita como conclusão. Os motivos das devoluções podem testá-la.', c: 'A loja endureceria as regras contra quem recebeu um produto quebrado.' }],
  comp_txt: 'A 8.4 ensina que o grupo que salta mostra onde procurar. A 10.3 acrescenta: se nenhum salta, isso também diz onde.',
  principio: 'Quando nenhum corte separa, a causa está naquilo que todos têm em comum.' },
{ id: '10.3-O3', oraculo: 1, liga: ['3.3', '10.3'], tipo: 'escolha', comp: 'financeiro', secao: 'dividir',
  enunciado: 'O lucro de uma fábrica caiu, embora ela venda mais unidades do que nunca, pelos mesmos preços e com os mesmos custos unitários e fixos. O dono está perplexo. O que ainda pode explicar a queda?',
  dica: 'As unidades vendidas são todas iguais?',
  ops: [
    { t: 'Algum erro na contabilidade, pois a conta não fecha.', d: 'Pode haver, e vale conferir. Mas existe uma explicação que fecha.', c: 'O contador refaria tudo e chegaria ao mesmo número.' },
    { t: 'A inflação, que reduz o valor do lucro com o passar do tempo.', d: 'Reduz o que ele compra. Não explica um número menor com preços e custos iguais.', c: 'O dono culparia a economia por algo que está na sua lista de vendas.' },
    { t: 'A mistura: vende mais do que deixa pouco e menos do que deixa muito.', forte: 1, d: 'Se cada produto tem uma margem diferente, o total depende de quais são vendidos, e não só de quantos.', c: 'Dividir a margem de contribuição por produto mostra isso em um minuto. Talvez uma comissão igual para todos os produtos esteja empurrando os mais fáceis.' },
    { t: 'O crescimento, pois vender mais sempre custa mais caro.', d: 'O enunciado diz que os custos não mudaram.', c: 'A fábrica venderia menos, de propósito, sem saber de quê.' }],
  comp_txt: 'A 3.3 dá a margem de cada produto. A 10.3 lembra de perguntar pela composição, um ramo que quase todos esquecem.',
  principio: 'Além de quanto e a que preço, pergunte sempre: de quê?' },
{ id: '10.3-O4', oraculo: 1, liga: ['9.2', '10.3'], tipo: 'escolha', comp: 'comunicacao', secao: 'limites',
  enunciado: 'Seu diagnóstico mostra que a queda nas vendas começou com uma mudança de preços decidida pela própria diretora que pediu o estudo. Ela é conhecida por não gostar de más notícias. Como apresentar?',
  dica: 'O que precisa ser dito, e o que pode ser dito de outro modo?',
  ops: [
    { t: 'Deixar essa parte de fora e recomendar mais publicidade.', d: 'Protege você por uma semana e a deixa decidir às cegas.', c: 'A campanha falharia, e alguém acabaria por mostrar o gráfico dos preços.' },
    { t: 'Mostrar os fatos e as datas, a sós, e o que dá para fazer agora.', forte: 1, d: 'A verdade vai inteira, sem adjetivos e com uma saída. A sós, ela pode pensar sem precisar se defender.', c: 'Ajuda dizer o que se sabia na época: a decisão podia ser razoável e ter dado errado. Se ela preferir ignorar, ao menos terá sido avisada, e você terá o registro.' },
    { t: 'Apresentar na reunião geral, para que ninguém possa abafar.', d: 'Garante a publicidade e também a briga. Ela discutiria os seus motivos, e não os preços.', c: 'Os outros aprenderiam a não aceitar pedidos de diagnóstico.' },
    { t: 'Dizer só que "há vários fatores" e deixar que ela descubra.', d: 'É verdade em qualquer caso e não ajuda em nenhum.', c: 'Ela sairia aliviada, e os preços continuariam os mesmos.' }],
  comp_txt: 'A 10.3 encontra a causa. A 9.2 explica por que encontrar é, às vezes, a parte fácil.',
  principio: 'Escolha o lugar e as palavras com cuidado. O fato não se escolhe.' }
]});
