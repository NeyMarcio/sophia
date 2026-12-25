CONTEUDO.unidades.push({
id: '10.4', titulo: 'Recomendação e implementação', modulo: 10, revisado: '24/12/2026',
objetivos: ['Apresentar uma recomendação que comece pela resposta.', 'Comparar opções, inclusive a de não fazer nada.', 'Transformar a decisão em responsáveis, datas e sinais de alerta.'],
abertura: {
  enunciado: 'Depois de semanas de trabalho, um analista apresenta 40 telas sobre a escola de idiomas: a história, o mercado, o método, os dados. Aos 25 minutos, a diretora o interrompe: "O que você quer que eu faça?". Ele responde: "Já vou chegar lá". O que ele deveria mudar?',
  ops: [
    { t: 'Reduzir para 20 telas, com letras maiores e mais gráficos.', r: 'Ficaria mais agradável e continuaria a esconder a resposta no fim. O problema está na ordem, e não só no tamanho.' },
    { t: 'Começar pela recomendação e depois mostrar as razões.', r: 'É isso. Quem decide quer saber primeiro o que você propõe, e depois se deve confiar. A demonstração traz a recomendação inteira em uma página.' },
    { t: 'Pedir que as perguntas fiquem para o final da reunião.', r: 'Protege a apresentação, e não a decisão. A pergunta dela era a única que importava.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Ele fez um ótimo trabalho. Por que ela não consegue usá-lo?</p><!--ABERTURA-->` },
{ id: 'recomendar', t: 'Comece pela resposta', h: `
<p>Investigamos em uma ordem: dados, análise, conclusão. Quem decide precisa da ordem contrária. Barbara Minto chamou isso de <strong>princípio da pirâmide</strong>: a resposta no topo, as razões abaixo dela e as provas na base.</p>
<table><thead><tr><th>Andar</th><th>Conteúdo</th><th>Exemplo</th></tr></thead><tbody>
<tr><td>Topo</td><td>O que fazer</td><td>"Reabrir a turma das 19h30 em fevereiro"</td></tr>
<tr><td>Meio</td><td>Duas a quatro razões</td><td>"Foi a mudança de horário que causou as saídas"</td></tr>
<tr><td>Base</td><td>Os fatos de cada razão</td><td>"As 100 saídas a mais foram todas nessa turma"</td></tr></tbody></table>
<p>Assim, quem tem um minuto sai com a resposta. Quem tem uma hora desce até onde quiser.</p>
<h3>O que uma <strong>recomendação</strong> precisa ter</h3>
<ul>
<li><strong>Uma ação,</strong> com verbo, dono e data. "Melhorar a comunicação" não é uma ação.</li>
<li><strong>O efeito esperado,</strong> em uma faixa, e as suposições por trás dele.</li>
<li><strong>As opções recusadas,</strong> e por quê.</li>
<li><strong>O maior risco,</strong> dito por você, antes que alguém o descubra.</li>
<li><strong>O que você precisa</strong> de quem está ouvindo: dinheiro, permissão ou só um "sim".</li></ul>
<p>Começar pela resposta não é impor. É dar à outra pessoa algo claro de que ela possa <strong>discordar</strong>.</p>` },
{ id: 'escolher', t: 'Escolher entre opções', h: `
<p>Uma recomendação sem alternativas é um pedido de confiança. Compare pelo menos três, e uma delas deve ser <strong>não fazer nada</strong>. Ela parece grátis e raramente é: a escola que não faz nada continua a perder alunos.</p>
<h3>Critérios antes das notas</h3>
<p>Combine o que importa <strong>antes</strong> de avaliar: resultado, custo, prazo, risco, efeito sobre as pessoas. Se os critérios forem escolhidos depois, eles vão, por coincidência, favorecer a opção preferida.</p>
<h3>Dá para voltar atrás?</h3>
<table><thead><tr><th></th><th>Fácil de desfazer</th><th>Difícil de desfazer</th></tr></thead><tbody>
<tr><td>Efeito pequeno</td><td>Faça logo</td><td>Pense um pouco</td></tr>
<tr><td>Efeito grande</td><td>Teste e ajuste</td><td>Vá devagar e ouça quem discorda</td></tr></tbody></table>
<h3>O quanto você pode estar errado?</h3>
<p>Antes de recomendar, calcule o <strong>mínimo</strong> que precisa acontecer para a opção valer a pena. Se bastarem 15 alunos, e você espera 35, há folga para errar. Se forem precisos 34, a recomendação está pendurada em uma suposição.</p>
<p class="pense"><strong>Pense:</strong> na sua última decisão importante, qual era o custo de não fazer nada? Você o calculou?</p>` },
{ id: 'implementar', t: 'Fazer acontecer', h: `
<p>Uma decisão sem dono é uma opinião. Para cada ação, escreva: <strong>quem</strong> responde (uma pessoa, e não um setor), <strong>o que</strong> entrega e <strong>até quando</strong>. Um <strong>marco</strong> é um ponto do caminho que se pode conferir: "professor contratado", e não "contratação em andamento".</p>
<h3>Vai demorar mais do que você pensa</h3>
<p>Em um estudo de 1994, 37 estudantes previram em quantos dias terminariam a monografia. A média foi de 33,9 dias. Levaram, em média, <strong>55,5</strong>. É a <strong>falácia do planejamento</strong>: imaginamos o caminho em que tudo dá certo. O remédio é perguntar quanto levaram, <strong>de verdade</strong>, os casos parecidos.</p>
<h3>Imagine que já deu errado</h3>
<p>Em 2007, o psicólogo Gary Klein descreveu um exercício simples, o <strong><em>premortem</em></strong>. Antes de começar, a equipe imagina que um ano se passou e que o projeto fracassou. Cada um escreve <strong>por quê</strong>. A pergunta muda de "o que pode dar errado?" para "o que deu errado?". Assim, apontar um risco passa a ser cumprir a tarefa, e não ser do contra.</p>
<h3>Combine o fim</h3>
<p>Marque a data em que vocês vão olhar o resultado e escreva o que fará continuar, ajustar ou parar. É o mesmo critério da 10.1 e o mesmo sinal de alerta da 6.4. Sem isso, projetos não terminam. Só deixam de ser mencionados.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>Na 10.3, descobrimos que a mudança da aula das 19h30 para as 18h tirou 100 alunos da escola. O que fazer? Os números foram criados para o exemplo.</p>
<table><thead><tr><th>Opção</th><th>Efeito esperado</th><th>Custo por mês</th><th>Resultado por mês</th></tr></thead><tbody>
<tr><td>Reabrir às 19h30</td><td>35 alunos voltam: +R$ 7.000</td><td>R$ 3.000</td><td><strong>+R$ 4.000</strong></td></tr>
<tr><td>Campanha</td><td>30 alunos novos: +R$ 6.000</td><td>R$ 5.000</td><td>+R$ 1.000</td></tr>
<tr><td>Desconto de 10% para todos</td><td>20 ficam: +R$ 3.600</td><td>R$ 8.000 a menos dos 400 atuais</td><td>−R$ 4.400</td></tr>
<tr><td>Não fazer nada</td><td>As saídas à noite podem continuar</td><td>Zero, à vista</td><td>Zero ou pior</td></tr></tbody></table>
<figure><svg viewBox="0 0 520 170" class="graf" role="img" aria-label="Resultado por mês: reabrir às 19h30, mais 4 mil reais; campanha, mais mil; desconto, menos 4.400.">
<path class="eixo" d="M320 10V156"/><path class="l1" style="stroke-width:24" d="M320 34H480M320 84H360"/><path class="l2" style="stroke-width:24" d="M144 134H320"/>
<text x="310" y="39" text-anchor="end">Reabrir às 19h30</text><text x="310" y="89" text-anchor="end">Campanha</text><text x="330" y="139">Desconto de 10%</text>
<text class="t1" x="488" y="39">+4</text><text class="t1" x="368" y="89">+1</text><text class="t2" x="136" y="139" text-anchor="end">−4,4</text></svg><figcaption>Resultado por mês, em milhares de reais.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>De onde vêm os 35?</strong> Dos 100 que saíram, 70 disseram que voltariam. A 10.1 nos ensinou a desconfiar. Contamos com a metade.</li>
<li><strong>E se forem ainda menos?</strong> O custo é de R$ 3.000, e cada aluno paga R$ 200. Bastam <strong>15</strong> para empatar. Há boa folga.</li>
<li><strong>Dá para voltar atrás?</strong> Sim. Se em três meses houver menos de 15 alunos, a turma fecha.</li>
<li><strong>Por que não fazer tudo?</strong> Porque não saberíamos o que funcionou, e a campanha traria gente para uma escola que ainda não corrigiu o horário. Ela pode vir depois.</li>
<li><strong>Qual é o maior risco?</strong> Os ex-alunos já terem se matriculado em outra escola. Por isso, a oferta sai na primeira semana.</li></ol>
<h3>A recomendação, em uma página</h3>
<div class="esc"><p><strong>Recomendo reabrir a turma das 19h30 em 3 de fevereiro, por três meses, por R$ 3.000 mensais.</strong></p>
<p><strong>Por quê:</strong> todas as saídas a mais aconteceram nessa turma, depois da mudança de horário. Bastam 15 alunos para empatar, e esperamos cerca de 35. A decisão pode ser desfeita.</p>
<p><strong>Descartei</strong> a campanha, porque a entrada de alunos novos não caiu, e o desconto, que custa mais do que traz.</p>
<p><strong>Quem faz:</strong> Carla liga para os ex-alunos até 17/1. Nuno contrata professor e segurança até 24/1.</p>
<p><strong>Reavaliação em 30/4:</strong> com menos de 15 alunos, fechamos. Com mais de 30, abrimos uma segunda turma.</p>
<p><strong>Preciso de você:</strong> aprovação dos R$ 3.000 até sexta-feira.</p></div>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Nem sempre a resposta vai primeiro.</strong> Para uma notícia dolorosa ou uma plateia hostil, pode ser melhor construir antes o entendimento do problema.</li>
<li><strong>Uma boa decisão pode dar errado.</strong> E uma ruim, dar certo. Julgue-a pelo que se sabia na hora, como na unidade 1.3.</li>
<li><strong>Quem recomenda também responde.</strong> Se a conta não fecha para as pessoas afetadas, isso faz parte da análise, e não é um detalhe.</li>
<li><strong>Você não é a única pessoa que pensou nisso.</strong> Mostre a recomendação a alguém que discorde, antes da reunião.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Contar a história da análise em vez da conclusão.</li>
<li>Comparar a opção preferida com duas absurdas.</li>
<li>Esconder o risco e ser descoberto por uma pergunta.</li>
<li>Deixar "a equipe" como responsável.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: por que começar pela resposta? O que torna uma comparação honesta? O que não pode faltar para que uma decisão aconteça?</p>
<details><summary>Conferir</summary><ul>
<li>Porque quem decide precisa saber o que se propõe para julgar se as razões bastam.</li>
<li>Critérios escolhidos antes, opções de verdade e o custo de não fazer nada.</li>
<li>Uma pessoa responsável, uma data e um critério para continuar, ajustar ou parar.</li></ul></details>
<h3>O caminho até aqui</h3>
<p>Esta é a última unidade. Volte por um momento ao começo. Na 1.1, uma organização era um grupo que cria valor. Depois vieram as decisões, os números, o mercado, a estratégia, as operações e as pessoas. Nenhuma dessas partes resolve um problema de verdade sozinha. A escola de idiomas precisou de quase todas.</p>
<p>O que você leva não são as fórmulas, que se consultam. É o hábito de perguntar: <strong>o que eu veria se estivesse errado?</strong></p>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>No Oráculo:</strong> os desafios agora podem vir de qualquer lugar da ilha.</li>
<li><strong>Cenários (4.3) e sinais de alerta (6.4):</strong> as ferramentas de quem recomenda sem ter certeza.</li>
<li><strong>Gestão de mudanças (9.4):</strong> o que acontece depois do "sim".</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>BUEHLER, Roger; GRIFFIN, Dale; ROSS, Michael. Exploring the "Planning Fallacy". <em>Journal of Personality and Social Psychology</em>, v. 67, n. 3, p. 366-381, 1994.</li>
<li>KLEIN, Gary. Performing a Project Premortem. <em>Harvard Business Review</em>, v. 85, n. 9, p. 18-19, 2007.</li>
<li>MINTO, Barbara. <em>The Pyramid Principle</em>: Logic in Writing and Thinking.</li></ul>` }
],
exercicios: [
{ id: '10.4-01', tipo: 'escolha', comp: 'comunicacao', secao: 'recomendar',
  enunciado: 'Você tem um minuto no elevador com a presidente da empresa, que pediu a sua opinião sobre trocar de fornecedor. Como começar?',
  dica: 'Se a porta se abrir em dez segundos, o que ela precisa ter ouvido?',
  ops: [
    { t: '"Analisei quatro fornecedores, com 23 critérios diferentes..."', d: 'Conta o esforço. Ela desceria no quinto andar sem saber o resultado.', c: 'Ela lembraria que você trabalhou muito.' },
    { t: '"Recomendo trocar: poupa uns R$ 80 mil e reduz os atrasos."', forte: 1, d: 'A ação e as duas razões cabem em uma frase. Ela pode concordar, discordar ou perguntar.', c: 'A frase seguinte deveria ser o risco: "O ponto fraco é a transição, em março". É melhor que ela o ouça de você.' },
    { t: '"É uma decisão complexa, com vantagens dos dois lados."', d: 'É verdade para toda decisão. Ela pediu a sua opinião.', c: 'Ela perguntaria a outra pessoa.' },
    { t: '"Posso mandar o relatório? Está tudo explicado lá."', d: 'Adia uma resposta que você já tem.', c: 'O relatório entraria na fila dos que ela vai ler no fim de semana.' }],
  comp_txt: 'As outras três respondem a perguntas que ela não fez.',
  principio: 'Diga primeiro o que faria. As razões seguram a porta aberta.' },
{ id: '10.4-02', tipo: 'escolha', comp: 'analise', secao: 'escolher',
  enunciado: 'Um relatório compara três opções para um armazém velho: (A) a reforma que o autor defende; (B) derrubar tudo e construir outro pelo triplo do preço; (C) fechar a empresa. Conclui: "A é claramente a melhor". O que há de errado?',
  dica: 'B e C estavam mesmo na disputa?',
  ops: [
    { t: 'Nada: três opções foram comparadas, e a melhor venceu.', d: 'A venceu duas opções que ninguém escolheria.', c: 'A empresa aprovaria uma reforma sem saber se havia algo melhor.' },
    { t: 'Faltou dar notas e pesos a cada uma das três opções.', d: 'Notas em uma disputa de mentira dão um resultado de mentira, com decimais.', c: 'O relatório pareceria mais científico e continuaria combinado.' },
    { t: 'As rivais são de enfeite, e faltou a de não fazer nada.', forte: 1, d: 'B e C existem para que A brilhe. Alugar outro espaço, reformar só uma parte ou esperar um ano seriam rivais de verdade.', c: 'Pedir ao autor a melhor versão da opção de que ele menos gosta costuma mostrar se ele a examinou.' },
    { t: 'O autor deveria ter escondido a sua preferência até o final.', d: 'Declarar a preferência é honesto e ajuda o leitor a ler com cuidado.', c: 'A escolha dirigida continuaria lá, agora sem aviso.' }],
  comp_txt: 'O relatório tem a forma de uma comparação e o conteúdo de um pedido.',
  principio: 'Uma opção só é boa se vencer rivais que também poderiam ganhar.' },
{ id: '10.4-03', tipo: 'calculo', comp: 'operacoes', secao: 'implementar', unidade_resp: 'dias', rotulo: 'Sua resposta, em dias',
  gera() { let v; do v = { a: sorteia(3, 10), b: sorteia(8, 25), c: sorteia(8, 25), d: sorteia(2, 8) }; while (v.b === v.c); return v; },
  enunciado: v => `A abertura de uma loja tem quatro tarefas. O projeto leva ${v.a} dias. Com ele pronto, a obra (${v.b} dias) e o treinamento da equipe (${v.c} dias) podem acontecer ao mesmo tempo. A inspeção final (${v.d} dias) só começa quando as duas terminarem. Em quantos dias, no mínimo, a loja abre?`,
  resposta: v => v.a + Math.max(v.b, v.c) + v.d, dica: 'Quais tarefas acontecem juntas? Qual delas faz a inspeção esperar?',
  erros: [[v => v.a + v.b + v.c + v.d, 'A obra e o treinamento acontecem ao mesmo tempo. Não some os dois.'], [v => v.a + Math.min(v.b, v.c) + v.d, 'A inspeção espera a mais demorada das duas.'], [v => v.a + Math.max(v.b, v.c), 'Faltou a inspeção final.'], [v => Math.max(v.b, v.c) + v.d, 'Faltou o projeto, que vem antes de tudo.']],
  resolucao: v => { const o = v.b > v.c, f = Math.abs(v.b - v.c); return `Projeto: ${v.a}. Depois, a mais longa entre obra e treinamento: ${Math.max(v.b, v.c)}. Depois, a inspeção: ${v.d}. Total: <strong>${v.a + Math.max(v.b, v.c) + v.d}</strong>. ${o ? 'O treinamento' : 'A obra'} pode atrasar até ${f} dia${f > 1 ? 's' : ''} sem adiar a abertura. ${o ? 'A obra' : 'O treinamento'}, nenhum. É ali que a atenção deve estar.`; },
  principio: 'O prazo é o do caminho mais longo. Acompanhe de perto o que não tem folga.' },
{ id: '10.4-04', tipo: 'escolha', comp: 'pessoas', secao: 'implementar',
  enunciado: 'A ata de uma reunião diz: "Ficou decidido que o atendimento precisa melhorar. O setor comercial vai cuidar disso o quanto antes". Três meses depois, nada mudou. O que faltou?',
  dica: 'Quem, na manhã seguinte, saberia o que fazer?',
  ops: [
    { t: 'Uma cobrança mais firme da direção sobre o setor.', d: 'Cobrar o quê, de quem e em que dia? A ata não diz.', c: 'O setor seria cobrado por uma frase.' },
    { t: 'Motivação, pois o setor não abraçou a causa.', d: 'Talvez tenha abraçado e não saiba o que a causa pede.', c: 'Haveria uma palestra animada e o mesmo telefone tocando.' },
    { t: 'Mais uma reunião, para detalhar o que seria melhorar.', d: 'Pode ser útil se terminar com uma ação. Do jeito da primeira, seria só a segunda.', c: 'A nova ata diria "o quanto antes" com mais urgência.' },
    { t: 'Uma pessoa, uma ação que se possa conferir e uma data.', forte: 1, d: '"O setor", "melhorar" e "o quanto antes" são três formas de não combinar nada.', c: 'Algo como: "Ivana responde a todas as mensagens em até 2 horas a partir de 10/3. Olhamos o resultado em 10/4". Agora dá para cumprir ou falhar.' }],
  comp_txt: 'Todos saíram da sala de acordo, porque ninguém saiu com uma tarefa.',
  principio: 'Se ninguém pode dizer "não fiz", ninguém ficou de fazer.' },
{ id: '10.4-05', tipo: 'escolha', comp: 'pessoas', secao: 'implementar',
  enunciado: 'Antes de lançar um produto, a líder faz um premortem: "É dezembro do ano que vem, e o lançamento foi um desastre. Escrevam por quê". Um gerente reclama: "Isso é pessimismo e desanima a equipe". Qual é a melhor resposta?',
  dica: 'O que fica mais fácil dizer quando o fracasso é a premissa?',
  ops: [
    { t: '"Dá licença para dizer agora o que se diria tarde demais."', forte: 1, d: 'Quem tem uma dúvida costuma calar para não parecer do contra. Aqui, apontar o problema é a tarefa.', c: 'O exercício só ajuda se mudar algo: escolha dois ou três dos motivos e ajuste o plano. Depois, a equipe segue com mais confiança, e não com menos.' },
    { t: '"Tem razão. Vamos imaginar que foi um enorme sucesso."', d: 'É agradável e já é o que todos fazem em silêncio.', c: 'Os riscos continuariam nas cabeças de quem não quis falar.' },
    { t: '"É preciso calcular a chance exata de cada risco da lista."', d: 'Primeiro é preciso que os riscos apareçam. Números exatos aqui seriam inventados.', c: 'A conversa trocaria os perigos por casas decimais.' },
    { t: '"Quem não aguenta críticas não deveria estar na equipe."', d: 'Responde a um incômodo com uma ameaça.', c: 'Ele nunca mais falaria, e o exercício perderia o sentido.' }],
  comp_txt: 'O gerente teme o desânimo. O silêncio desanima muito mais, em dezembro.',
  principio: 'É mais barato imaginar o fracasso do que visitá-lo.' },
{ id: '10.4-06', tipo: 'ordem', comp: 'comunicacao', secao: 'recomendar',
  enunciado: 'Você tem uma página para recomendar a troca do sistema de entregas. Coloque os trechos na ordem mais útil para quem decide.',
  dica: 'E se ela parar de ler na terceira linha?',
  itens: [['"Recomendo trocar o sistema em abril, por R$ 18 mil."', 'A resposta, com data e preço.'], ['"Três razões: custa menos, falha menos e já foi testado."', 'O motivo para continuar a ler.'], ['"Descartei manter o atual e criar um próprio, porque..."', 'Mostra que houve uma escolha.'], ['"O maior risco é a primeira semana. Para reduzi-lo..."', 'O ponto fraco, dito por você.'], ['"Preciso da sua aprovação até o dia 15."', 'O que ela deve fazer agora.']],
  principio: 'Resposta, razões, alternativas, risco e pedido.' },
{ id: '10.4-07', tipo: 'calculo', comp: 'operacoes', secao: 'implementar', unidade_resp: 'semanas', rotulo: 'Sua resposta, em semanas',
  gera() { const k = [1.25, 1.5, 2][sorteia(0, 2)], a = sorteia(2, 5) * 4, b = sorteia(2, 5) * 4, c = sorteia(2, 5) * 4, n = sorteia(3, 10) * 4; return { k, a, b, c, n, t: a + b + c }; },
  enunciado: v => `Uma equipe calcula que um projeto levará ${v.n} semanas. Nos três últimos, previu ${v.a}, ${v.b} e ${v.c} semanas, e eles levaram ${v.a * v.k}, ${v.b * v.k} e ${v.c * v.k}. Se o padrão se repetir, em quantas semanas o novo projeto deve terminar?`,
  resposta: v => v.n * v.k, dica: 'Quantas vezes maior do que a previsão foi o prazo real?',
  erros: [[v => v.n, 'Essa é a previsão da equipe. Use o histórico para corrigi-la.'], [v => v.n / v.k, 'Os projetos demoraram mais do que o previsto, e não menos.'], [v => Math.round(v.t * v.k / 3 * 100) / 100, 'Essa é a duração média dos anteriores. Este projeto tem outro tamanho.']],
  resolucao: v => `Previsto: ${v.t}. Real: ${v.t * v.k}. ${v.t * v.k} ÷ ${v.t} = ${v.k.toLocaleString('pt-BR')}. ${v.n} × ${v.k.toLocaleString('pt-BR')} = <strong>${v.n * v.k}</strong> semanas. A equipe dirá que desta vez é diferente. Pode ser. Pergunte se disse o mesmo nas outras três.`,
  principio: 'O histórico conhece os imprevistos que o plano não consegue imaginar.' },
{ id: '10.4-08', tipo: 'escolha', comp: 'estrategia', secao: 'escolher',
  enunciado: 'Uma editora discute duas decisões na mesma reunião: mudar a cor do boletim semanal e vender o prédio histórico da sede. Gastou 50 minutos na cor e 10 no prédio, "porque já estava tarde". O que mudar?',
  dica: 'Qual das duas pode ser desfeita na semana que vem?',
  ops: [
    { t: 'Dividir o tempo igualmente entre todas as decisões.', d: 'Decisões diferentes merecem tempos diferentes.', c: 'A cor ganharia trinta minutos que não vale, e o prédio, só trinta.' },
    { t: 'Decidir as duas por votação, para ser mais rápido.', d: 'Encurta a reunião e não melhora a decisão que importa.', c: 'O prédio seria vendido em dois minutos, por sete a cinco.' },
    { t: 'Dar tempo conforme o efeito e a dificuldade de voltar atrás.', forte: 1, d: 'A cor se muda na semana seguinte. O prédio vendido não volta. É para ele que servem a calma e as opiniões contrárias.', c: 'Uma pessoa pode escolher a cor sozinha, fora da reunião. É comum discutir muito o que todos entendem e pouco o que assusta.' },
    { t: 'Começar as reuniões mais cedo, para que não fique tarde.', d: 'Daria mais tempo para discutir a cor.', c: 'O prédio continuaria a ser o último item.' }],
  comp_txt: 'O tempo foi para o que era fácil de opinar, e não para o que era difícil de desfazer.',
  principio: 'Seja rápido no que se desfaz e lento no que não volta.' },
{ id: '10.4-09', tipo: 'escolha', comp: 'analise', secao: 'limites',
  enunciado: 'Uma equipe recomendou um lançamento com bons dados, riscos declarados e um teste favorável. Uma greve nacional parou os transportes na semana da estreia, e o projeto deu prejuízo. O diretor diz: "Foi uma péssima decisão. Nunca mais ouço essa equipe". O que pesar?',
  dica: 'O que a equipe sabia, e o que podia saber, na hora de decidir?',
  ops: [
    { t: 'O diretor tem razão, pois o que conta são os resultados.', d: 'Resultados contam. Mas uma decisão boa também perde, e uma ruim também ganha.', c: 'Ele passaria a ouvir quem teve sorte.' },
    { t: 'A equipe não errou em nada, pois uma greve não se prevê.', d: 'Talvez não esta. Mas dava para perguntar o que faria se a entrega parasse.', c: 'Ninguém aprenderia a ter um plano para a próxima surpresa.' },
    { t: 'A recomendação devia ter esperado até não haver riscos.', d: 'Esse dia não chega. Esperar também é uma decisão, com um custo.', c: 'A empresa nunca mais lançaria nada, com toda a segurança.' },
    { t: 'Separar as perguntas: a decisão foi bem tomada? E dava para reagir?', forte: 1, d: 'O processo parece bom, e o resultado veio de algo fora dele. Falta ver se havia um sinal de alerta e uma saída preparada.', c: 'Olhar várias decisões da equipe, e não só esta, mostra se ela decide bem. E esta deixa uma lição concreta sobre depender de um só tipo de transporte.' }],
  comp_txt: 'O diretor julgou a decisão com uma informação que só existiu depois.',
  principio: 'Avalie a decisão pelo que se sabia. Avalie o plano pelo que fez quando o mundo mudou.' },
{ id: '10.4-10', tipo: 'escrita', comp: 'comunicacao', secao: 'recomendar',
  enunciado: 'Escreva uma recomendação de até uma página para um problema real que você conhece. Comece pela resposta. Dê as razões com fatos, compare com duas opções de verdade e com não fazer nada, aponte o maior risco, diga quem faz o quê e quando, e escreva o que faria você mudar de ideia. Use pelo menos três ideias de módulos diferentes.',
  referencia: 'Exemplo: Recomendo que a biblioteca do bairro abra aos sábados, das 9h às 13h, de março a maio, em um teste. Razões: (1) dos 60 usuários que ouvi, 38 trabalham em horário comercial e 21 mostraram empréstimos vencidos por não conseguirem vir; (2) no único sábado em que abrimos, no aniversário, vieram 74 pessoas, contra 31 na média dos dias úteis, embora tenha havido um evento, o que infla o número. Opções descartadas: abrir à noite, porque falta segurança na rua; pôr uma caixa de devolução, que ajuda e não empresta livros (podemos fazer também). Não fazer nada custa pouco dinheiro e, talvez, mais leitores: caíram 15% em um ano. Custo: 4 horas de duas pessoas, trocadas pela manhã de terça, a mais vazia. Maior risco: a equipe perder o sábado sem querer. Por isso, só com quem se oferecer e com folga na terça. Quem: Dora organiza a escala até 20/2, eu divulgo nas escolas até 28/2. Decido em 31/5: com menos de 35 visitantes em média, voltamos atrás. Preciso da autorização da coordenação até 10/2. Usei pesquisa (5.1), custo de oportunidade (2.1), piloto (9.4) e sinal de alerta (6.4).',
  criterios: ['Começou pela ação recomendada, com data.', 'Apoiou cada razão em um fato e mostrou os limites dele.', 'Comparou com opções de verdade e com não fazer nada.', 'Declarou o maior risco e como reduzi-lo.', 'Definiu responsáveis, datas e o que faria mudar de ideia.'],
  principio: 'Uma boa recomendação ajuda a outra pessoa a decidir, até mesmo contra você.' },
{ id: '10.4-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'implementar',
  gera() { const k = sorteia(2, 6), g = sorteia(6, 12) * 1000, m = sorteia(1, 4) * 1000, i = sorteia(1, 10) * 2000; return { k, g, m, i }; },
  enunciado: v => `Uma recomendação custa ${reais(v.i)} para ser implementada. A partir daí, traz ${reais(v.g)} por mês e custa ${reais(v.m)} por mês. A implementação leva ${v.k} meses, e nesse tempo não há ganho nem custo mensal. Quanto ela rende no primeiro ano, ao todo? Se der prejuízo, use o sinal negativo.`,
  resposta: v => (12 - v.k) * (v.g - v.m) - v.i, dica: 'Em quantos meses do ano ela já funciona? Quanto sobra em cada um?',
  erros: [[v => 12 * (v.g - v.m) - v.i, 'Nos primeiros meses, ela ainda não funciona.'], [v => (12 - v.k) * (v.g - v.m), 'Faltou descontar o custo de implementar.'], [v => (12 - v.k) * v.g - v.i, 'Faltou descontar o custo mensal.']],
  resolucao: v => { const n = 12 - v.k, l = v.g - v.m, r = n * l - v.i; return `Meses em funcionamento: 12 − ${v.k} = ${n}. Por mês: ${reais(v.g)} − ${reais(v.m)} = ${reais(l)}. ${n} × ${reais(l)} = ${reais(n * l)}. Menos ${reais(v.i)}: <strong>${r < 0 ? '−' : ''}${reais(Math.abs(r))}</strong>. Cada mês de atraso custa ${reais(l)}. Quem promete o ano inteiro, ${reais(12 * l - v.i)}, esqueceu que as coisas levam tempo para existir.`; },
  principio: 'O ganho começa quando a mudança funciona, e não quando é aprovada.' },
{ id: '10.4-O2', oraculo: 1, liga: ['4.3', '10.4'], tipo: 'escolha', comp: 'financeiro', secao: 'escolher',
  enunciado: 'Você recomenda uma máquina de R$ 90 mil. Ela se paga em 2 anos se as vendas crescerem 10%, e nunca se paga se ficarem iguais. Nos últimos quatro anos, cresceram 9%, 2%, 11% e 0%. Como apresentar?',
  dica: 'O que quem decide precisa saber para não ser surpreendida?',
  ops: [
    { t: '"A máquina se paga em 2 anos", com o cenário no anexo.', d: 'É verdade só em parte dos casos. O anexo vira um álibi.', c: 'Em um ano de 0%, a pergunta seria: "Por que não me disse?".' },
    { t: '"Recomendo se crescermos uns 10%. Isso ocorreu em 2 de 4 anos."', forte: 1, d: 'Mostra a condição e o quanto ela é provável. A decisão passa a ser sobre o que importa.', c: 'A partir daí, surgem opções melhores: alugar a máquina por um ano, ou comprá-la quando os pedidos passarem de certo número.' },
    { t: '"Não recomendo, pois há anos em que as vendas não crescem."', d: 'Uma chance de perder não basta para recusar. É preciso comparar com a de ganhar.', c: 'A empresa deixaria passar tudo o que não fosse garantido.' },
    { t: '"A média é 5,5%, então a máquina se paga em uns 4 anos."', d: 'A média quase não aconteceu. E o prazo não cresce em linha reta: a 0%, ela nunca se paga.', c: 'Todos planejariam para um ano que nunca existiu.' }],
  comp_txt: 'A 4.3 monta os cenários. A 10.4 pergunta o que quem decide faria com cada um.',
  principio: 'Diga do que a sua recomendação depende, antes que o futuro diga.' },
{ id: '10.4-O3', oraculo: 1, liga: ['1.4', '10.4'], tipo: 'escolha', comp: 'pessoas', secao: 'limites',
  enunciado: 'Um estudo recomenda fechar a linha de ônibus que atende um povoado, com 40 passageiros por dia. A empresa poupa R$ 30 mil por mês. O relatório dedica uma nota de rodapé ao povoado: "Impacto social: pequeno". O que está faltando?',
  dica: 'Pequeno para quem?',
  ops: [
    { t: 'Quem são os 40, para onde vão e o que fariam sem o ônibus.', forte: 1, d: 'Se for o único caminho até a escola e o posto de saúde, o efeito é enorme para poucos. Isso é parte da decisão, e não um rodapé.', c: 'Pode haver saídas intermediárias: dois horários por dia, uma van, um acordo com a prefeitura. E é preciso ver se o contrato da linha permite fechá-la.' },
    { t: 'Nada: 40 pessoas são poucas perto da economia obtida.', d: 'Soma pessoas e reais como se fossem a mesma coisa.', c: 'A empresa descobriria o tamanho do impacto pelo jornal.' },
    { t: 'Um texto mais delicado, para não causar má impressão.', d: 'Melhora a nota de rodapé. O povoado continua sem ônibus.', c: 'A decisão seria a mesma, com adjetivos melhores.' },
    { t: 'Manter a linha a qualquer custo, pois o transporte é essencial.', d: 'Reconhece as pessoas e ignora a conta. Se a empresa quebrar, todas as linhas param.', c: 'O problema seria adiado sem que ninguém procurasse uma saída.' }],
  comp_txt: 'A 10.4 pede o efeito esperado. A 1.4 pergunta sobre quem ele cai.',
  principio: 'Quando o efeito é pequeno na média, procure em quem ele é grande.' },
{ id: '10.4-O4', oraculo: 1, liga: ['10.1', '10.4'], tipo: 'escolha', comp: 'estrategia', secao: 'escolher',
  enunciado: 'Você tem certeza da sua recomendação. Na véspera de apresentá-la, percebe que não consegue imaginar nenhum fato que o faria mudar de ideia. O que isso significa?',
  dica: 'O que a primeira e a última unidades deste módulo diriam?',
  ops: [
    { t: 'Que a análise foi completa e que a recomendação é sólida.', d: 'Uma recomendação sólida diz o que a derrubaria. A sua não diz.', c: 'Você apresentaria com muita convicção algo que não testou.' },
    { t: 'Que é melhor adiar a reunião e recomeçar a análise do zero.', d: 'Talvez baste uma tarde e uma pessoa que discorde.', c: 'Você trocaria um excesso de certeza por um excesso de medo.' },
    { t: 'Que a parte difícil acabou, e agora só falta convencer.', d: 'Convencer sem dúvida nenhuma é o trabalho de quem vende.', c: 'A primeira boa pergunta da reunião encontraria você sem resposta.' },
    { t: 'Que deixou de investigar e passou a defender.', forte: 1, d: 'Se nenhum fato mudaria a sua opinião, ela já não depende dos fatos.', c: 'Peça a alguém de confiança que ataque a proposta por meia hora. Escreva o que o faria mudar de ideia e leve isso à reunião. A recomendação ficará mais forte, ou será outra.' }],
  comp_txt: 'A 10.1 começou com um critério para desistir. A 10.4 termina com o mesmo pedido, agora feito a você.',
  principio: 'Pergunte sempre: o que eu veria se estivesse errado?' }
]});
Object.assign(CONTEUDO, { glossario: CONTEUDO.glossario.concat([
  ['Árvore de problemas', 'Desenho que divide uma pergunta grande em partes menores, até chegar ao que se pode investigar.'],
  ['Critério de decisão', 'Resultado, combinado antes, que fará seguir, ajustar ou parar.'],
  ['Enquadramento', 'Forma de descrever um problema. Ela influencia as soluções que chegam a ser pensadas.'],
  ['Falácia do planejamento', 'Tendência a prever que uma tarefa levará menos tempo do que costuma levar.'],
  ['Fôlego de caixa', 'Número de meses que o dinheiro dura no ritmo atual de perdas.'],
  ['Marco', 'Ponto de um projeto que se pode conferir: foi feito ou não foi.'],
  ['MECE', 'Divisão em que as partes não se repetem e, juntas, não deixam nada de fora.'],
  ['Nicho', 'Grupo pequeno de clientes com uma necessidade parecida e mal atendida.'],
  ['Oportunidade', 'Problema real, de alguém que pagaria para resolvê-lo, e que você tem como atender.'],
  ['Pivô', 'Mudança de uma parte importante da ideia, aproveitando o que se aprendeu.'],
  ['Plano de negócio', 'Documento que mostra se as partes de uma ideia concordam entre si e de quanto dinheiro ela precisa.'],
  ['Pré-venda', 'Oferta feita antes de o produto existir, com aviso claro e devolução se ele não acontecer.'],
  ['Premortem', 'Exercício em que a equipe imagina que o projeto já fracassou e escreve por quê.'],
  ['Princípio da pirâmide', 'Forma de comunicar que começa pela resposta e depois traz as razões e as provas.'],
  ['Produto mínimo viável', 'Versão mais simples de um produto que permite aprender o que falta saber.'],
  ['Recomendação', 'Proposta de ação, com razões, alternativas, riscos e o que se pede a quem decide.'],
  ['Vantagem do pioneiro', 'O que se ganha por entrar primeiro em um mercado e que o segundo não consegue copiar.']
]).sort((a, b) => a[0].localeCompare(b[0], 'pt-BR')) });

/* Termos das unidades acrescentadas em 24/12/2026. */
Object.assign(CONTEUDO, { glossario: CONTEUDO.glossario.concat([
  ["Fluxo incremental", "Diferença entre o dinheiro que a empresa terá com um projeto e o que teria sem ele."],
  ["Canibalização", "Perda de vendas de um produto causada por outro produto da mesma empresa."],
  ["Fluxo de caixa livre", "Dinheiro que resta depois de impostos, equipamentos e capital de giro, para quem financiou a operação."],
  ["Valor residual", "Dinheiro que um projeto ainda devolve quando termina, como a venda da máquina e o capital de giro."],
  ["Custo anual equivalente", "Parcela fixa por ano que corresponde ao custo total de um bem, com os juros. Compara bens que duram tempos diferentes."],
  ["Risco sistemático", "Parte do risco que atinge quase todos os negócios ao mesmo tempo e não some ao diversificar."],
  ["Beta", "Medida de quanto um investimento costuma acompanhar os movimentos do mercado."],
  ["Ebitda", "Lucro antes de juros, impostos, depreciação e amortização. Em português, Lajida."],
  ["Múltiplo", "Número que relaciona o preço de uma empresa a um resultado dela, para comparar empresas parecidas."],
  ["Fluxo de caixa descontado", "Método que estima o valor de uma empresa trazendo para hoje o caixa que ela deve gerar."],
  ["Perpetuidade", "Sequência de pagamentos sem data para acabar."],
  ["Briefing", "Resumo da decisão, da pergunta, do público, do prazo e da verba que orienta um trabalho."],
  ["Dados secundários", "Informações que já existem, coletadas por outra pessoa ou para outro fim."],
  ["Amostra por cota", "Amostra escolhida à mão até repetir proporções conhecidas do grupo. Não permite calcular margem de erro."],
  ["Grupo de discussão", "Conversa entre poucas pessoas, guiada por um moderador, para descobrir motivos e palavras."],
  ["Tabulação cruzada", "Tabela que separa as respostas de uma pergunta conforme as respostas de outra."],
  ["Economia de escala", "Queda do custo por unidade quando se produz mais no mesmo período."],
  ["Economia de escopo", "Economia de usar o mesmo recurso para fazer coisas diferentes."],
  ["Curva de aprendizagem", "Queda do custo ou do tempo conforme aumenta a experiência acumulada."],
  ["Aprisionamento", "Situação de quem investiu em algo que só serve para um parceiro e perdeu a força para negociar."],
  ["Valor público", "Benefício para quem usa e para o resto da sociedade, a um custo aceitável e com decisões justas."],
  ["Triângulo estratégico", "Três perguntas de Mark Moore: há valor, há apoio, há capacidade?"],
  ["Desvio de missão", "Afastamento gradual do propósito de uma organização, muitas vezes atrás de dinheiro."],
  ["Teoria da mudança", "Descrição das etapas que ligam o que se gasta ao efeito que se espera."],
  ["Valor da marca", "Diferença na reação das pessoas à mesma oferta por causa do nome dela."],
  ["Extensão de marca", "Uso de uma marca conhecida em um produto novo."],
  ["Mapa de serviço", "Fluxograma que separa o que o cliente vê do que acontece nos bastidores."],
  ["Omnicanal", "Uso de vários canais que compartilham preço, estoque e memória do cliente."],
  ["Ciclo de vida do produto", "Fases por que as vendas de um produto costumam passar: introdução, crescimento, maturidade e declínio."],
  ["Problema de agência", "Conflito que surge quando quem faz um trabalho tem interesses e informações diferentes de quem o encomendou."],
  ["Carona", "Receber o benefício de um esforço coletivo sem contribuir para ele."]
]).sort((a, b) => a[0].localeCompare(b[0], 'pt-BR')) });
Object.assign(CONTEUDO, { glossario: CONTEUDO.glossario.concat([
  ["Custo efetivo da dívida", "Taxa que a dívida custa depois de descontado o imposto que os juros fazem economizar."],
  ["CAPM", "Modelo que estima o retorno exigido pelos sócios: taxa segura mais o beta vezes o prêmio do mercado."],
  ["Risco-país", "Retorno a mais que se exige para investir em um país considerado menos seguro."],
  ["Taxa mínima de atratividade", "Retorno mínimo que um projeto precisa dar para pagar todos os que o financiam."],
  ["Valor econômico adicionado (EVA)", "Lucro que resta depois de descontado também o custo do dinheiro dos sócios."],
  ["Payback descontado", "Prazo para recuperar o investimento já remunerado pelo custo do dinheiro."],
  ["Índice de lucratividade", "Valor de hoje das entradas dividido pelo investimento. Mostra quanto volta por real."],
  ["TIR modificada", "Taxa de retorno que supõe um reinvestimento realista das entradas do projeto."],
  ["Projetos excludentes", "Projetos em que escolher um significa recusar os outros."],
  ["Escala Likert", "Pergunta em que se marca o grau de concordância com uma frase."],
  ["Critério Brasil", "Classificação que estima o poder de compra pelos bens da casa e pela escolaridade."],
  ["Pergunta-filtro", "Pergunta que separa quem deve e quem não deve responder às seguintes."],
  ["Codificação", "Agrupamento de respostas abertas parecidas sob um mesmo rótulo."],
  ["Pesquisa qualitativa", "Estudo que ouve poucas pessoas a fundo para entender motivos, sem medir quantos."],
  ["Entrevista em profundidade", "Conversa individual, com roteiro aberto, para explorar um assunto em detalhes."],
  ["Pesquisa etnográfica", "Observação das pessoas no próprio ambiente, com consentimento, para ver o que fazem."],
  ["Técnica projetiva", "Recurso que leva a pessoa a falar de si ao falar de outra pessoa ou de uma imagem."],
  ["Respondente profissional", "Pessoa que participa de muitas pesquisas e já sabe o que se espera ouvir."]
]).sort((a, b) => a[0].localeCompare(b[0], 'pt-BR')) });
Object.assign(CONTEUDO, { glossario: CONTEUDO.glossario.concat([
  ["Preço de referência", "Valor que a pessoa usa para comparar e achar um preço alto ou baixo."],
  ["Preço líquido", "O que sobra do preço de tabela depois de descontos, frete, taxas e outras concessões."],
  ["Desnatar", "Começar com preço alto, para quem valoriza a novidade, e baixar aos poucos."],
  ["Diferenciação de preços", "Cobrar preços diferentes pela mesma oferta, conforme o público, o momento ou a versão."],
  ["Produto cativo", "Item necessário para usar outro, como a cápsula da cafeteira."],
  ["Venda casada", "Obrigar o cliente a levar um produto para poder comprar outro. É proibida no Brasil."],
  ["Custo por mil", "Preço de mil exibições de um anúncio. A sigla é CPM."],
  ["Frequência", "Quantas vezes, em média, a mesma pessoa vê um anúncio."],
  ["Comunicação integrada", "Fazer com que todos os contatos da empresa contem a mesma história."],
  ["Objetivo e tarefa", "Modo de definir a verba: parte do resultado desejado e volta até o que é preciso gastar."],
  ["Demanda derivada", "Procura que depende da procura por outro produto, vendido mais adiante."],
  ["Centro de compras", "Todas as pessoas que participam da decisão de compra em uma organização."],
  ["Custo total de propriedade", "Preço mais tudo o que se gasta para instalar, usar, manter e descartar."],
  ["Carga de trabalho", "Método que calcula o tamanho da equipe a partir das visitas ou tarefas necessárias."],
  ["Representante comercial", "Profissional ou empresa de fora que vende em nome de outra e recebe, em geral, comissão."],
  ["Conceito de produto", "Descrição que diz para quem é um produto, para que serve e quando se usa."],
  ["Recompra", "Parte das pessoas que voltam a comprar depois de provar."],
  ["Difusão da inovação", "Modo como uma novidade se espalha, dos primeiros curiosos até a maioria."],
  ["Plano de marketing", "Documento curto com situação, objetivo, estratégia, ações, números e controle."],
  ["Análise de lucratividade", "Estudo que mostra quanto cada produto, canal ou cliente deixa depois de atendido."]
]).sort((a, b) => a[0].localeCompare(b[0], 'pt-BR')) });
