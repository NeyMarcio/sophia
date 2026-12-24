CONTEUDO.unidades.push({
id: '5.6', titulo: 'Questionário e trabalho de campo', modulo: 5, revisado: '24/12/2026',
objetivos: ['Montar um questionário com o tipo certo de pergunta em cada ponto.', 'Escolher como coletar e saber que erro cada forma favorece.', 'Limpar os dados antes de acreditar neles.'],
abertura: {
  enunciado: 'Um café decidiu que só abrirá aos domingos se pelo menos metade dos moradores do bairro disser que iria. Voltaram 400 questionários, e 52% dizem sim. O dono quer contratar a equipe. A pesquisadora pede dois dias para revisar as fichas. Vale a pena esperar?',
  ops: [
    { t: 'Não: 52% passa da metade, e a regra foi definida antes.', r: 'A regra é boa. O número é que ainda não está pronto. Entre os 400, há fichas que não deveriam contar, e a demonstração mostra o que acontece sem elas.' },
    { t: 'Sim: parte das fichas pode estar errada, e a folga é pequena.', r: 'Com 2 pontos de folga, umas poucas fichas ruins viram a decisão. Dois dias custam pouco perto de uma equipe contratada.' },
    { t: 'Tanto faz: 400 respostas são tantas que os erros se anulam.', r: 'Erros ao acaso se compensam um pouco. Erros que puxam para o mesmo lado, não. Quem responde sem ler ou inventa fichas costuma marcar "sim".' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>A pergunta foi boa, e a amostra, também. O que pode dar errado entre a rua e a planilha?</p><!--ABERTURA-->` },
{ id: 'perguntas', t: 'A pergunta certa em cada ponto', h: `
<p>A 5.1 mostrou como escrever sem empurrar a resposta. Agora, que <strong>tipo</strong> usar?</p>
<table><thead><tr><th>Tipo</th><th>Exemplo</th><th>Cuidado</th></tr></thead><tbody>
<tr><td><strong>Filtro</strong></td><td>Você mora neste bairro?</td><td>Vem primeiro. Quem não serve sai aqui</td></tr>
<tr><td><strong>Aberta</strong></td><td>Por que parou de vir?</td><td>Rica e trabalhosa: alguém terá de agrupar as respostas</td></tr>
<tr><td><strong>Sim ou não</strong></td><td>Veio aqui neste mês?</td><td>Diz pouco sozinha. Junte um "quantas vezes?"</td></tr>
<tr><td><strong>Múltipla escolha</strong></td><td>Onde toma café aos domingos?</td><td>Inclua "outro". Varie a ordem: o topo da lista ganha votos</td></tr>
<tr><td><strong>Escala</strong></td><td>De 1 a 5, quão satisfeito?</td><td>Dê nome às pontas e use sempre a mesma direção</td></tr>
<tr><td><strong>Concordância</strong></td><td>"O atendimento é rápido." Concorda?</td><td>Há quem concorde com tudo. Misture frases positivas e negativas</td></tr>
<tr><td><strong>Caracterização</strong></td><td>Idade, bairro, escolaridade</td><td>No fim, e só o que será usado</td></tr></tbody></table>
<p>A escala de concordância leva o nome de Rensis <strong>Likert</strong>, que a propôs nos anos 1930.</p>
<h3>Dê a todos a mesma régua</h3>
<p>"Quanto suco há neste refrigerante?" recebe "muito", "um pouco" e "sei lá". Ofereça faixas: até 10%, de 11% a 30%, mais de 30%. Todos respondem na mesma medida, e dá para somar.</p>
<h3>Perguntas delicadas</h3>
<p>Muita gente erra ou se cala sobre idade e renda. Use <strong>faixas</strong>, deixe para o fim e explique para que serve. Em vez da renda, os institutos brasileiros costumam perguntar sobre bens da casa e escolaridade, e estimam o poder de compra pelo <strong>Critério Brasil</strong>. Perguntar de outro modo é legítimo. <strong>Enganar</strong> sobre quem pesquisa ou para quê, não.</p>
<p class="pense"><strong>Pense:</strong> que pergunta você responderia de um jeito a um desconhecido e de outro a um formulário?</p>` },
{ id: 'coleta', t: 'Onde e como perguntar', h: `
<table><thead><tr><th>Forma</th><th>Força</th><th>Fraqueza</th></tr></thead><tbody>
<tr><td><strong>Em casa ou no trabalho</strong></td><td>Permite perguntas longas e difíceis</td><td>Cara. O entrevistador pode influenciar</td></tr>
<tr><td><strong>Na rua</strong></td><td>Barata e rápida</td><td>Só cabe o curto. Quem passa ali não é todo mundo</td></tr>
<tr><td><strong>Por telefone</strong></td><td>Rápida e alcança longe</td><td>Muita recusa. Difícil saber quem atendeu</td></tr>
<tr><td><strong>Formulário próprio</strong></td><td>Barata. Dá privacidade</td><td>Pouca resposta. Ninguém explica uma dúvida</td></tr></tbody></table>
<p>Nenhuma é livre de erro. Escolha pela pergunta e pelo público, e reforce a parte fraca. Se o assunto constrange, o formulário ganha. Se é preciso mostrar algo ou explicar, ganha a conversa.</p>
<h3>Na rua, a regra escolhe</h3>
<p>Deixado à vontade, o entrevistador para quem sorri. Dê uma regra: "a cada quatro pessoas, aborde uma; troque de calçada a cada meia hora". Não vira sorteio, mas tira a preferência das mãos dele.</p>
<h3>Quem pergunta também pesa</h3>
<p>As pessoas mudam as respostas conforme quem está à frente. Falam menos de preconceito com quem não o sofre e se mostram mais modernas para os jovens. Escolha entrevistadores próximos do público, treine todos <strong>juntos</strong> e com o mesmo roteiro, e simule entrevistas antes.</p>` },
{ id: 'limpar', t: 'Conferir, limpar, agrupar', h: `
<h3>Conferir enquanto dá tempo</h3>
<p>Uma prática comum é voltar a falar com <strong>20%</strong> dos entrevistados, sorteados, logo depois da entrevista. Pergunta-se se ela ocorreu, quanto durou e uma ou duas respostas. Se houver invenção, <strong>todas</strong> as fichas daquele entrevistador ficam suspeitas. No fim da pesquisa, já não há como corrigir.</p>
<h3>O que procurar nas fichas</h3>
<ul>
<li><strong>Fora do público:</strong> mora em outra cidade.</li>
<li><strong>Contradição:</strong> diz que nunca foi ao café e dá nota ao atendimento.</li>
<li><strong>Resposta em série:</strong> marcou 5 nas trinta perguntas.</li>
<li><strong>Em branco:</strong> pulou uma página.</li></ul>
<p>Para cada caso, há quatro saídas: perguntar de novo, descartar só a resposta, marcar "não respondeu" ou descartar a ficha. Decida a <strong>regra antes</strong> de ver o resultado e anote quantas saíram. Limpar só as fichas que atrapalham é fabricar a resposta.</p>
<h3>Agrupar as abertas</h3>
<p><strong>Codificar</strong> é juntar respostas parecidas sob um rótulo. "É mais gostoso", "gosto do sabor" e "o outro é amargo" viram "sabor". Duas pessoas devem codificar uma parte separadamente. Se discordam muito, os rótulos estão ruins.</p>
<h3>Entregar</h3>
<p>Um bom relatório começa pela resposta à decisão. Depois, mostra como foi feito, os resultados em gráficos, os <strong>limites</strong> e o que recomenda. As tabelas completas vão no anexo. E reserve tempo para a conversa: é nela que o resultado vira ação, ou não.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>A pesquisadora conferiu os 400 questionários do café. Os números foram criados para o exemplo.</p>
<table><thead><tr><th></th><th>Fichas</th><th>Dizem sim</th><th>Parte</th></tr></thead><tbody>
<tr><td>Recebidas</td><td>400</td><td>208</td><td><strong>52%</strong></td></tr>
<tr><td>Moram em outro bairro</td><td>−30</td><td>−24</td><td></td></tr>
<tr><td>Mesma resposta em tudo</td><td>−18</td><td>−18</td><td></td></tr>
<tr><td>Inventadas por um entrevistador</td><td>−12</td><td>−10</td><td></td></tr>
<tr><td>Válidas</td><td>340</td><td>156</td><td><strong>46%</strong></td></tr></tbody></table>
<figure><svg viewBox="0 0 520 130" class="graf" role="img" aria-label="Sim: 52% das fichas recebidas e 46% das válidas. A regra pedia 50%.">
<path class="l2" style="stroke-width:26" d="M110 36H422"/><path class="l1" style="stroke-width:26" d="M110 92H386"/><path class="eixo" d="M110 10V118"/><path class="eixo" style="stroke-dasharray:6 5" d="M410 10V118"/>
<text x="100" y="41" text-anchor="end">Recebidas</text><text x="100" y="97" text-anchor="end">Válidas</text><text class="t2" x="432" y="41">52%</text><text class="t1" x="426" y="97">46%</text></svg><figcaption>A linha tracejada é a regra de 50%. Saíram 15% das fichas, e a resposta mudou de lado.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>Por que as fichas ruins diziam sim?</strong> Quem responde sem ler ou inventa vai pelo caminho mais fácil. O erro teve um lado.</li>
<li><strong>Como se descobriram as inventadas?</strong> Na conferência de 20%, duas pessoas disseram que nunca foram entrevistadas. As duas fichas eram do mesmo entrevistador, que confessou.</li>
<li><strong>Então a resposta é não?</strong> É "não alcançou a regra". Com 340 pessoas, a margem é de uns 5 pontos. O valor real pode estar pouco acima da metade.</li>
<li><strong>O que fazer?</strong> Sem folga, não contratar uma equipe fixa. Abrir quatro domingos, com quem já trabalha lá e aceite, e contar os clientes.</li>
<li><strong>E se a limpeza tivesse aumentado o sim?</strong> A regra de descarte seria a mesma. Ela foi escrita antes, e isso lhe dá valor.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Prêmios atraem os errados.</strong> Um sorteio aumenta as respostas e também quem só quer o brinde.</li>
<li><strong>Questionário longo cansa,</strong> e o cansaço responde qualquer coisa. Meça o tempo no teste.</li>
<li><strong>Dar mais peso a um grupo</strong> corrige uma amostra torta, se você conhece as proporções verdadeiras. Dar peso a quem concorda com você é outra coisa.</li>
<li><strong>Dados pessoais pedem cuidado.</strong> Guarde nomes e respostas separados, e apague o que não for mais necessário.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Começar por perguntas pessoais.</li>
<li>Oferecer opções que se sobrepõem: "de 20 a 30", "de 30 a 40".</li>
<li>Economizar na conferência e gastar no gráfico.</li>
<li>Omitir quantas fichas foram descartadas, e por quê.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: para que serve uma pergunta-filtro? Que forma de coleta combina com um assunto constrangedor? Por que decidir a regra de limpeza antes?</p>
<details><summary>Conferir</summary><ul>
<li>Para ouvir só quem pertence ao público e pular o que não se aplica.</li>
<li>O formulário respondido a sós, que dá mais privacidade.</li>
<li>Para que o resultado desejado não escolha quais fichas ficam.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Vieses (1.3):</strong> o erro que tem um lado preferido.</li>
<li><strong>Qualidade (8.4):</strong> conferir uma amostra durante o processo.</li>
<li><strong>Recomendação (10.4):</strong> começar pela resposta.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>PINHEIRO, Roberto Meireles <em>et al</em>. <em>Pesquisa de mercado</em>. Rio de Janeiro: Editora FGV, 2011. Os capítulos 3 e 4 tratam do questionário, da coleta, do campo e do relatório.</li>
<li>KOTLER, Philip; KELLER, Kevin Lane. <em>Administração de marketing</em>. 15. ed. São Paulo: Pearson, 2018. Traz um capítulo sobre pesquisa de marketing.</li></ul>` }
],
exercicios: [
{ id: '5.6-01', tipo: 'escolha', comp: 'mercado', secao: 'perguntas',
  enunciado: 'Uma marca de ração quer saber o que donos de gatos acham do preço. Qual deve ser a primeira pergunta?',
  dica: 'Quem não deveria responder ao resto?',
  ops: [
    { t: '"O senhor considera a nossa ração cara, justa ou barata?"', d: 'É o que se quer saber, e quem não tem gato também opinaria.', c: 'Metade das respostas viria de quem nunca comprou ração.' },
    { t: '"Qual é a sua renda familiar mensal, aproximadamente?"', d: 'Assusta logo no começo e nem filtra o público.', c: 'Muitos parariam na primeira linha.' },
    { t: '"Tem gato em casa? Se sim, quem compra a comida dele?"', forte: 1, d: 'Separa quem tem gato e chega a quem decide a compra.', c: 'Quem diz que não é liberado em segundos, com um agradecimento. Só não anuncie antes que a pesquisa é para donos de gato: há quem invente um para participar.' },
    { t: '"Que qualidades não podem faltar em uma boa ração?"', d: 'É uma boa pergunta aberta, para quem compra ração.', c: 'Viriam opiniões gentis de quem não faz ideia.' }],
  comp_txt: 'As quatro podem estar no questionário. Só uma guarda a porta.',
  principio: 'Filtre primeiro. A melhor pergunta não salva a pessoa errada.' },
{ id: '5.6-02', tipo: 'escolha', comp: 'mercado', secao: 'coleta',
  enunciado: 'Um sindicato quer saber quantos trabalhadores já sofreram assédio do chefe. Que forma de coleta tende a trazer respostas mais verdadeiras?',
  dica: 'O que faria alguém calar?',
  ops: [
    { t: 'Formulário anônimo, respondido fora do local de trabalho.', forte: 1, d: 'Ninguém vê a resposta, e o chefe não está por perto.', c: 'A resposta será menor em número. Vale divulgar bem, garantir que ninguém seja identificado e informar onde buscar ajuda.' },
    { t: 'Entrevista na saída da empresa, com um crachá do sindicato.', d: 'Colegas e chefes passam pelo mesmo portão.', c: 'Quem mais tem a contar seria o primeiro a dizer "estou com pressa".' },
    { t: 'Telefonema no horário do expediente, para achar todos lá.', d: 'A pessoa responderia ao lado de quem a assedia.', c: 'O índice sairia baixo, e a empresa o usaria como prova.' },
    { t: 'Conversa em grupo, para que uns encorajem os outros.', d: 'Pode ajudar a entender, em um espaço seguro. Não mede quantos, e expõe quem fala.', c: 'Alguns falariam, e a maioria ouviria calada.' }],
  comp_txt: 'O método mais barato aqui é também o mais corajoso para quem responde.',
  principio: 'Se a verdade tem um preço para quem fala, tire as testemunhas.' },
{ id: '5.6-03', tipo: 'calculo', comp: 'analise', secao: 'limpar', unidade_resp: '%', rotulo: 'Sua resposta, em % (só o número)',
  gera() { let v; do { const val = sorteia(2, 5) * 100, p = sorteia(5, 14) * 5, r = sorteia(2, 9) * 10, sr = r - sorteia(0, 2) * 5; v = { val, p, r, sr, n: val + r, s: val * p / 100 + sr }; } while (v.sr < 0 || v.s / v.n * 100 === v.p || Math.abs(v.s / v.val * 100 - v.p) < .01 || (v.s - v.sr) / v.n * 100 === v.p); return v; },
  enunciado: v => `Voltaram ${v.n} questionários, com ${v.s} respostas "sim". Na conferência, ${v.r} foram descartados, e ${v.sr} deles diziam "sim". Que porcentagem dos questionários válidos diz "sim"?`,
  resposta: v => v.p, dica: 'Quantos questionários sobraram? Quantos "sim" sobraram?',
  erros: [[v => Math.round(v.s / v.n * 1e4) / 100, 'Esse é o resultado antes da limpeza.'], [v => Math.round(v.s / v.val * 1e4) / 100, 'Você tirou os questionários ruins do total, mas deixou os "sim" deles.'], [v => Math.round((v.s - v.sr) / v.n * 1e4) / 100, 'Você tirou os "sim" ruins, mas manteve os questionários no total.']],
  resolucao: v => `Válidos: ${v.n} − ${v.r} = ${v.val}. "Sim" válidos: ${v.s} − ${v.sr} = ${v.s - v.sr}. ${v.s - v.sr} ÷ ${v.val} = <strong>${v.p}%</strong>. Antes da limpeza, eram ${(Math.round(v.s / v.n * 1e3) / 10).toLocaleString('pt-BR')}%. Informe os dois números e a regra usada para descartar. Quem lê precisa saber quanto a limpeza mexeu no resultado.`,
  principio: 'O que sai do total também sai da conta de cima.' },
{ id: '5.6-04', tipo: 'escolha', comp: 'analise', secao: 'perguntas',
  enunciado: 'Um questionário tem 24 frases, todas elogiosas: "O app é rápido", "O app é bonito"… A média de concordância é de 4,6 em 5. Um analista nota que um terço marcou 5 em tudo. O que mudar na próxima vez?',
  dica: 'Como saber se quem marcou 5 leu a frase?',
  ops: [
    { t: 'Aumentar a escala para 10 pontos, para captar mais detalhes.', d: 'Quem marca tudo igual marcaria dez vezes seguidas o 10.', c: 'A média viraria 9,2 e continuaria sem significar nada.' },
    { t: 'Nada: 4,6 mostra que os usuários gostam muito do aplicativo.', d: 'Mostra que concordam com elogios. Muita gente concorda com quase tudo.', c: 'O próximo problema do app apareceria só nos cancelamentos.' },
    { t: 'Fazer o dobro de frases, para diluir quem responde sem ler.', d: 'Mais frases cansam mais e criam mais gente sem ler.', c: 'Dois terços marcariam 5 em tudo.' },
    { t: 'Reduzir as frases e misturar algumas em sentido contrário.', forte: 1, d: 'Quem concorda com "é rápido" e com "demora a abrir" não leu.', c: 'As contradições mostram quais fichas revisar. E 8 frases bem escolhidas dizem mais do que 24 marcadas às pressas.' }],
  comp_txt: 'O número alto pode ser satisfação ou pressa. As frases não deixavam separar.',
  principio: 'Inclua perguntas que permitam descobrir quem não está lendo.' },
{ id: '5.6-05', tipo: 'escolha', comp: 'operacoes', secao: 'limpar',
  enunciado: 'Na primeira semana de campo, a conferência mostra que um dos dez entrevistadores inventou 3 fichas. Ele já entregou 60. O coordenador quer descartar as 3 e seguir. O que você faria?',
  dica: 'Quantas das outras 57 foram conferidas?',
  ops: [
    { t: 'O mesmo que ele: tirar as 3, pois as outras não falharam.', d: 'As outras não foram conferidas. A amostra só achou 3.', c: 'Dezenas de fichas inventadas poderiam entrar no resultado.' },
    { t: 'Descartar as 600 fichas de todos e recomeçar a pesquisa.', d: 'Não há indício contra os outros nove. Vale conferir um pouco mais deles.', c: 'A pesquisa perderia uma semana por causa de um só.' },
    { t: 'Suspender as 60, conferi-las e refazer o que for preciso.', forte: 1, d: 'A confiança era no entrevistador, e ela acabou. As fichas dele passam a ser suspeitas até prova em contrário.', c: 'Como a conferência foi feita cedo, ainda há tempo. Vale perguntar também por que ele inventou: meta impossível e pagamento por ficha convidam à fraude.' },
    { t: 'Conversar com ele e pedir mais cuidado a partir de agora.', d: 'Conversar, sim. Mas as 60 já estão na planilha.', c: 'O resultado carregaria o problema, com um pedido de desculpas.' }],
  comp_txt: 'A conferência é uma amostra do trabalho dele. Três falhas ali anunciam outras.',
  principio: 'Achou uma ficha inventada? O problema é o maço, e não a ficha.' },
{ id: '5.6-06', tipo: 'ordem', comp: 'mercado', secao: 'perguntas',
  enunciado: 'Coloque as partes de um questionário sobre hábitos de leitura na ordem mais sensata.',
  dica: 'Quem é, o fácil, o específico, o difícil, o pessoal.',
  itens: [['"Leu algum livro nos últimos três meses?"', 'Filtro: separa quem segue adiante.'], ['"Quantos? E onde costuma ler?"', 'Fatos recentes, fáceis de lembrar.'], ['"De 1 a 5, como avalia a variedade da nossa livraria?"', 'Agora, sim, a avaliação.'], ['"O que faria você comprar aqui com mais frequência?"', 'Aberta: exige pensar, quando a pessoa já está no assunto.'], ['"Qual é a sua faixa de idade? E o seu bairro?"', 'Pessoal, no fim, quando já há confiança.']],
  principio: 'Filtro, fatos, avaliação, motivos e dados pessoais.' },
{ id: '5.6-07', tipo: 'calculo', comp: 'operacoes', secao: 'coleta',
  gera() { let v; do v = { e: sorteia(4, 12) * 50, c: sorteia(6, 20) * 2, k: sorteia(2, 5) * 2 }; while (v.c === 5 * v.k || v.c === v.k); return v; },
  enunciado: v => `Uma pesquisa terá ${v.e} entrevistas pessoais, a ${reais(v.c)} cada. Depois, 20% delas serão conferidas por telefone, a ${reais(v.k)} por contato. Quanto custará o trabalho de campo, com a conferência?`,
  resposta: v => v.e * v.c + v.e * .2 * v.k, dica: 'Quantas entrevistas serão conferidas?',
  erros: [[v => v.e * v.c, 'Faltou a conferência.'], [v => v.e * (v.c + v.k), 'Só 20% serão conferidas, e não todas.'], [v => v.e * v.c * 1.2, 'A conferência custa menos do que a entrevista. Use o valor do contato.']],
  resolucao: v => { const a = v.e * v.c, b = v.e * .2 * v.k; return `Entrevistas: ${v.e} × ${reais(v.c)} = ${reais(a)}. Conferência: ${v.e * .2} × ${reais(v.k)} = ${reais(b)}. Total: <strong>${reais(a + b)}</strong>. A conferência acrescenta ${(Math.round(b / a * 1e3) / 10).toLocaleString('pt-BR')}% ao custo do campo. É um seguro barato para ${reais(a)} de informação.`; },
  principio: 'Conferir custa pouco perto do que protege.' },
{ id: '5.6-08', tipo: 'escolha', comp: 'analise', secao: 'limpar',
  enunciado: 'O resultado deu 47%, e a diretoria esperava mais de 50%. Um gerente relê as fichas e encontra 25 "mal preenchidas", quase todas com "não". Sem elas, dá 51%. Ele propõe retirá-las. O que perguntar?',
  dica: 'Ele procurou defeitos em todas as fichas?',
  ops: [
    { t: 'Se 25 fichas são suficientes para mudar tanto o resultado.', d: 'São, e ele já mostrou. A questão é por que justamente essas.', c: 'Discutiriam aritmética, e o truque passaria.' },
    { t: 'Se a diretoria aceitaria 47% com uma boa explicação.', d: 'Ajuda na apresentação. Não diz se as 25 devem sair.', c: 'O resultado dependeria do humor da reunião.' },
    { t: 'Se é possível entrevistar mais pessoas até passar de 50%.', d: 'Parar quando o número agrada também é escolher a resposta.', c: 'Com paciência, qualquer pesquisa diria sim.' },
    { t: 'Se a mesma regra foi aplicada às fichas que dizem "sim".', forte: 1, d: 'Ele foi procurar depois de ver o número. A mesma regra, em todas, talvez retire outras tantas do outro lado.', c: 'Peça a alguém que não conheça o resultado para limpar todas, com critérios escritos. Se ainda der 51%, ótimo. E o relatório deve contar essa história.' }],
  comp_txt: 'Pode haver 25 fichas ruins de verdade. O problema é só ter procurado de um lado.',
  principio: 'Limpeza feita depois do resultado precisa ser feita às cegas.' },
{ id: '5.6-09', tipo: 'escolha', comp: 'mercado', secao: 'coleta',
  enunciado: 'Uma prefeitura quer saber se os moradores aprovam o novo hospital. Faz a pesquisa pelo aplicativo da prefeitura: 9 mil respostas, 81% aprovam. Quem ficou de fora?',
  dica: 'Quem tem o aplicativo? Quem mais precisa do hospital?',
  ops: [
    { t: 'Quem não usa o app, como muitos idosos e gente sem internet.', forte: 1, d: 'São, talvez, os que mais usam o hospital. Nove mil respostas não os representam.', c: 'Entrevistas na sala de espera e em bairros com menos conexão completariam o quadro. O app ainda serve para saber o que pensam os seus usuários.' },
    { t: 'Quase ninguém, pois 9 mil é uma amostra muito grande.', d: 'O tamanho reduz o acaso. Não traz quem não foi convidado.', c: 'A prefeitura comemoraria, e a sala de espera discordaria.' },
    { t: 'Os insatisfeitos, que nunca respondem a pesquisas oficiais.', d: 'Às vezes, são os que mais respondem. Não dá para afirmar.', c: 'Trocariam um palpite por outro.' },
    { t: 'Os funcionários do hospital, que conhecem melhor o serviço.', d: 'Vale ouvi-los, em outra pesquisa. A pergunta era sobre os moradores.', c: 'A equipe seria ouvida, e os pacientes, não.' }],
  comp_txt: 'O canal parece neutro porque é de graça. Ele já escolheu quem fala.',
  principio: 'Antes de contar respostas, veja quem não recebeu a pergunta.' },
{ id: '5.6-10', tipo: 'escrita', comp: 'mercado', secao: 'perguntas',
  enunciado: 'Escreva um questionário de seis a oito perguntas para uma decisão real. Indique o tipo de cada uma, a forma de coleta e o motivo. Diga a regra que usará para descartar fichas e uma pergunta que você pensou em fazer e tirou, com a razão.',
  referencia: 'Exemplo: decidir se a biblioteca da escola abre no intervalo do almoço. Coleta: formulário em papel, na sala, recolhido em uma urna, porque todos estão ali e ninguém vê a resposta. 1. Almoça na escola? (filtro: quem não almoça pula para a 6.) 2. Quantos dias, na semana passada? (número) 3. O que fez depois de comer, ontem? (aberta) 4. Entrou na biblioteca neste mês? (sim ou não) 5. Se estivesse aberta ontem no almoço, o que você teria deixado de fazer para ir? (aberta: obriga a pensar na troca) 6. De 1 (péssima) a 5 (ótima), como avalia a biblioteca? 7. Em que ano está? (caracterização) Descarte: ficha com o mesmo número em tudo, com contradição entre a 1 e a 2, ou em branco em mais de duas. Conto e informo. Tirei: "Você gostaria que a biblioteca abrisse no almoço?". Todo mundo diria sim, porque não custa nada. Testei com quatro colegas. Um não entendeu "ontem", porque era segunda. Troquei por "no último dia de aula".',
  criterios: ['Ligou as perguntas a uma decisão.', 'Começou por um filtro e deixou o pessoal para o fim.', 'Justificou a forma de coleta pelo público.', 'Definiu a regra de descarte antes.', 'Explicou por que retirou uma pergunta.'],
  principio: 'Um bom questionário também se mede pelas perguntas que ficaram de fora.' },
{ id: '5.6-O1', oraculo: 1, tipo: 'calculo', comp: 'analise', secao: 'limites', unidade_resp: '%', rotulo: 'Sua resposta, em % (só o número)',
  gera() { let v; do v = { w: sorteia(2, 8) * 10, a: sorteia(6, 9) * 10, p: sorteia(1, 9) * 10, q: sorteia(1, 9) * 10 }; while (v.w === v.a || v.p === v.q || v.w === 50 || v.w + v.a === 100); return v; },
  enunciado: v => `Em uma cidade, ${v.w}% dos moradores têm mais de 40 anos. Na amostra, por falha do campo, eles são ${v.a}%. Entre eles, ${v.p}% aprovam uma obra. Entre os mais jovens, ${v.q}%. Que aprovação a pesquisa deve informar, dando a cada grupo o seu peso verdadeiro na cidade?`,
  resposta: v => (v.w * v.p + (100 - v.w) * v.q) / 100, dica: 'Use a parte de cada grupo na cidade, e não na amostra.',
  erros: [[v => (v.a * v.p + (100 - v.a) * v.q) / 100, 'Você usou o peso da amostra, que está torto.'], [v => (v.p + v.q) / 2, 'A média simples daria o mesmo peso aos dois grupos.'], [v => (v.w * v.q + (100 - v.w) * v.p) / 100, 'Os pesos estão trocados.']],
  resolucao: v => { const f = n => n.toLocaleString('pt-BR'), r = (v.w * v.p + (100 - v.w) * v.q) / 100; return `${f(v.w / 100)} × ${v.p} + ${f(1 - v.w / 100 === .30000000000000004 ? .3 : Math.round(100 - v.w) / 100)} × ${v.q} = <strong>${f(r)}%</strong>. Sem corrigir, a amostra diria ${f((v.a * v.p + (100 - v.a) * v.q) / 100)}%. O ajuste só funciona porque os dois grupos foram ouvidos. Quem não aparece na amostra não pode ganhar peso.`; },
  principio: 'Dá para corrigir quem apareceu demais. Não dá para corrigir quem não apareceu.' },
{ id: '5.6-O2', oraculo: 1, liga: ['5.6', '8.4'], tipo: 'escolha', comp: 'operacoes', secao: 'limpar',
  enunciado: 'Um instituto confere as entrevistas só no fim da pesquisa, "para não atrapalhar o campo". Na última, 22% foram descartadas, e o prazo estourou. O que a gestão da qualidade sugeriria?',
  dica: 'Quando é mais barato achar um defeito?',
  ops: [
    { t: 'Conferir 100% das fichas no fim, para não deixar passar nada.', d: 'Acharia ainda mais defeitos, quando já é tarde para corrigi-los.', c: 'O descarte subiria, e o prazo, também.' },
    { t: 'Fazer 22% de entrevistas a mais, já contando com a perda.', d: 'Paga pelo defeito em vez de evitá-lo. E o entrevistador ruim continuaria.', c: 'A perda viraria um custo normal, e cresceria.' },
    { t: 'Conferir um pouco todo dia, desde o primeiro, e corrigir logo.', forte: 1, d: 'Um erro de instrução achado na terça não se repete na quarta.', c: 'O que se aprende ali também melhora o treinamento da próxima pesquisa. E o teste do questionário evita parte dos defeitos antes de tudo.' },
    { t: 'Dispensar a conferência, já que ela só revela os problemas.', d: 'Os problemas existiriam da mesma forma, dentro do resultado.', c: 'O cliente decidiria com 22% de fichas ruins.' }],
  comp_txt: 'A 8.4 ensina a olhar o processo enquanto ele roda. A 5.6 mostra que entrevistar também é um processo.',
  principio: 'Conferir no fim conta os defeitos. Conferir no caminho os impede.' },
{ id: '5.6-O3', oraculo: 1, liga: ['5.6', '9.3'], tipo: 'escolha', comp: 'pessoas', secao: 'limpar',
  enunciado: 'Uma empresa paga aos entrevistadores R$ 12 por ficha completa, sem teto. As fichas chegam rápido, impecáveis, sem um "não sei". Um terço foi preenchido entre 21h e 23h. O que o pagamento está comprando?',
  dica: 'Qual é o jeito mais fácil de ganhar R$ 12?',
  ops: [
    { t: 'Dedicação: a equipe trabalha até tarde para cumprir o prazo.', d: 'Pode ser. Mas quem abre a porta a um entrevistador às 22h30?', c: 'O gestor elogiaria quem mais inventa.' },
    { t: 'Fichas completas, tenham ou não havido entrevistas.', forte: 1, d: 'Paga-se pelo papel cheio. Uma recusa honesta não vale nada.', c: 'Pagar por jornada, com a conferência decidindo a renovação, muda o que compensa fazer. E contar as recusas como trabalho deixa que elas apareçam.' },
    { t: 'Velocidade, que é o que mais importa em uma pesquisa.', d: 'Rápido e falso não serve a ninguém.', c: 'A decisão chegaria cedo, apoiada em ficção.' },
    { t: 'Nada de errado, pois não há prova de que houve fraude.', d: 'Não há prova. Há sinais suficientes para conferir.', c: 'A prova viria depois, com o cliente.' }],
  comp_txt: 'A 9.3 pergunta como ganhar o prêmio sem fazer o trabalho. A 5.6 mostra onde procurar os vestígios.',
  principio: 'Dados perfeitos demais merecem uma ligação.' },
{ id: '5.6-O4', oraculo: 1, liga: ['5.6', '10.4'], tipo: 'escolha', comp: 'comunicacao', secao: 'limpar',
  enunciado: 'Você tem 20 minutos para apresentar uma pesquisa à diretoria, que decide hoje se renova um contrato. Há 64 gráficos. Como usar o tempo?',
  dica: 'O que eles precisam saber para decidir?',
  ops: [
    { t: 'Mostrar os 64 bem depressa, para provar que o trabalho foi sério.', d: 'São 19 segundos por gráfico. Ninguém lembraria de nenhum.', c: 'A decisão seria adiada "para analisar melhor o material".' },
    { t: 'Explicar a metodologia em 15 minutos e os resultados em 5.', d: 'O método dá confiança e cabe em um minuto, com o resto no anexo.', c: 'A diretoria sairia sabendo tudo sobre amostragem.' },
    { t: 'Enviar o relatório e usar o tempo para responder a perguntas.', d: 'Boa ideia se eles lerem antes. Muitos não lerão, e a decisão é hoje.', c: 'O silêncio inicial seria longo.' },
    { t: 'Dar a resposta, três evidências, os limites, e deixar 10 para debate.', forte: 1, d: 'Eles decidem na sala. A conversa vale mais do que o quarto gráfico.', c: 'Leve os 64 no anexo: uma pergunta pode precisar do 41. E termine com quem fará o quê, até quando.' }],
  comp_txt: 'A 10.4 começa pela recomendação. A 5.6 lembra que é na reunião que a pesquisa vira ação, ou papel.',
  principio: 'A pesquisa termina quando alguém decide, e não quando o relatório fica pronto.' }
]});
