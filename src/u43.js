CONTEUDO.unidades.push({
id: '4.3', titulo: 'Orçamento e projeções', modulo: 4, revisado: '24/12/2026',
objetivos: ['Montar uma projeção a partir de causas, e não de porcentagens soltas.', 'Testar cenários e descobrir qual suposição mais importa.', 'Usar a diferença entre previsto e realizado para aprender.'],
abertura: {
  enunciado: 'Uma escola de idiomas tem 380 alunos e cresceu 20% no último ano. Para o próximo, o diretor montou o orçamento somando 20% a todas as linhas: receitas e gastos. A escola funciona com 400 vagas. O que você diria a ele?',
  ops: [
    { t: 'Pode aprovar, pois o passado é o melhor guia que temos.', r: 'O passado ajuda, mas não conhece os limites da escola. Crescer 20% exigiria 456 alunos, e há 400 vagas. O orçamento prevê uma receita que não cabe no prédio.' },
    { t: 'Melhor usar 10%, para ter uma margem de segurança.', r: 'Também não cabe: seriam 418 alunos. E um corte pela metade continua sendo um palpite. Prudência sem causa é só um palpite menor.' },
    { t: 'É melhor refazer, partindo de vagas, alunos e mensalidade.', r: 'Sim. Quando se parte das causas, aparece a verdadeira decisão: lotar as 400 vagas ou abrir mais uma sala? A demonstração compara as duas.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>A planilha fecha, e a conta está certa. Ainda assim, algo não funciona.</p><!--ABERTURA-->` },
{ id: 'causas', t: 'Da causa ao número', h: `
<p>Três palavras costumam ser misturadas:</p>
<ul>
<li><strong>Projeção:</strong> o que você acredita que vai acontecer.</li>
<li><strong>Meta:</strong> o que você quer que aconteça.</li>
<li><strong>Orçamento:</strong> o plano de quanto ganhar e gastar, com responsáveis por cada parte.</li></ul>
<p>Confundi-las custa caro. Se a meta entra no lugar da projeção, a empresa compra estoque e contrata pessoas para um futuro que ela só deseja.</p>
<h3>Parta do que move o número</h3>
<p>"A receita vai crescer 20%" não explica nada. Desmonte a receita até chegar a coisas que alguém pode observar ou decidir:</p>
<div class="conta"><p><strong>Receita da escola</strong> = alunos × mensalidade</p><p><strong>Alunos</strong> = alunos de hoje − quem sai + quem entra, até o limite de vagas</p></div>
<p>Essas causas são os <strong>direcionadores</strong>. Com eles, uma discussão sobre opinião vira uma discussão sobre fatos: quantos alunos saíram no ano passado? Quantos interessados viraram matrícula?</p>
<h3>Nem tudo cresce junto</h3>
<p>Os gastos também têm causas. O material cresce com os alunos. O aluguel não muda até a escola precisar de outra sala, e então salta de uma vez. Aplicar a mesma porcentagem a tudo apaga essa diferença, vista na unidade 3.3.</p>
<p class="pense"><strong>Pense:</strong> desmonte sua conta de energia. Quais são as causas, e quais delas você controla?</p>` },
{ id: 'cenarios', t: 'E se eu estiver errado?', h: `
<p>Toda projeção vai errar. A pergunta útil é: <strong>em que direção, por quê e com que consequência?</strong> Há duas ferramentas para isso.</p>
<h3>Cenários</h3>
<p>Um cenário muda várias suposições ao mesmo tempo, contando uma história coerente. Faça pelo menos três: um provável, um ruim e um bom. O ruim não é "tudo 10% menor". É algo que pode acontecer: um concorrente abre na esquina, e metade dos novos alunos vai para lá.</p>
<p>Para cada cenário, defina um <strong>sinal</strong> e uma <strong>resposta</strong>: "se até março houver menos de 410 alunos, adiamos a segunda contratação".</p>
<h3>Análise de sensibilidade</h3>
<p>Aqui você muda <strong>uma suposição de cada vez</strong>, na mesma proporção, e vê quanto o resultado se move. Ela responde: em qual número vale a pena gastar tempo para acertar?</p>
<p>Uma suposição merece atenção quando reúne duas condições: mexe muito no resultado <strong>e</strong> é incerta. O aluguel pode pesar muito, mas, se o contrato está assinado, não há o que pesquisar.</p>
<h3>O otimismo de quem planeja</h3>
<p>Estudos mostram que as pessoas tendem a subestimar o tempo de suas próprias tarefas, mesmo sabendo que tarefas parecidas atrasaram antes. Elas pensam no plano, passo a passo, e não no histórico. Em um dos experimentos, quem foi levado a ligar a experiência passada à previsão deixou de ser otimista demais.</p>
<p>Daí uma boa pergunta para qualquer projeção: <strong>como terminaram os últimos casos parecidos?</strong></p>` },
{ id: 'variacoes', t: 'Previsto e realizado', h: `
<p>Um orçamento guardado na gaveta não serve para nada. Seu valor aparece quando você compara o previsto com o que aconteceu e pergunta por quê.</p>
<h3>Separe preço e quantidade</h3>
<p>Uma loja previu vender 100 unidades a R$ 50. Vendeu 90 a R$ 54. A receita foi de R$ 4.860, contra R$ 5.000 previstos. A diferença de R$ 140 parece pequena, mas esconde dois movimentos:</p>
<div class="conta"><p><strong>Efeito da quantidade</strong> = (90 − 100) × R$ 50 = − R$ 500</p><p><strong>Efeito do preço</strong> = (54 − 50) × 90 = + R$ 360</p><p>− 500 + 360 = <strong>− R$ 140</strong></p></div>
<p>Agora há uma pergunta de verdade: o preço maior afastou os clientes?</p>
<h3>Ajuste o orçamento ao volume</h3>
<p>Uma fábrica previu produzir 1.000 peças e gastar R$ 20 mil em material. Produziu 1.200 e gastou R$ 23 mil. Gastou demais? Para 1.200 peças, o previsto seria R$ 24 mil. Ela economizou R$ 1 mil. Comparar com o valor recalculado para o volume real chama-se <strong>orçamento flexível</strong>.</p>
<h3>Revise sem apagar</h3>
<p>Quando o mundo mudar, atualize a projeção. Mas guarde a original. É a comparação entre as duas que mostra o que você não sabia.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>A mensalidade é de R$ 300. Cada aluno gasta R$ 60 em material e taxas, e sobram R$ 240. Os gastos fixos são de R$ 75 mil por mês. Uma sala nova levaria a capacidade a 500 vagas e custaria mais R$ 9 mil por mês. Valores mensais.</p>
<table><thead><tr><th>Opção</th><th>Alunos</th><th>Margem total</th><th>Fixos</th><th>Resultado</th></tr></thead><tbody>
<tr><td>Hoje</td><td>380</td><td>91.200</td><td>75.000</td><td>16.200</td></tr>
<tr><td>Lotar as 400 vagas</td><td>400</td><td>96.000</td><td>75.000</td><td>21.000</td></tr>
<tr><td>Sala nova, cenário ruim</td><td>400</td><td>96.000</td><td>84.000</td><td>12.000</td></tr>
<tr><td>Sala nova, provável</td><td>440</td><td>105.600</td><td>84.000</td><td>21.600</td></tr>
<tr><td>Sala nova, bom</td><td>480</td><td>115.200</td><td>84.000</td><td>31.200</td></tr></tbody></table>
<p>Agora, a sensibilidade. Partindo do cenário provável, quanto o resultado cai se cada suposição piorar 5%?</p>
<figure><svg viewBox="0 0 520 220" class="graf" role="img" aria-label="Queda no resultado quando cada suposição piora 5%. Mensalidade, 6.600 reais. Número de alunos, 5.280. Gastos fixos, 4.200. Custo por aluno, 1.320.">
<path class="eixo" d="M150 14V196"/><path class="l2" style="stroke-width:24" d="M150 38H414M150 84H361M150 130H318M150 176H203"/>
<text x="142" y="43" text-anchor="end">Mensalidade</text><text x="142" y="89" text-anchor="end">Alunos</text><text x="142" y="135" text-anchor="end">Gastos fixos</text><text x="142" y="181" text-anchor="end">Custo por aluno</text>
<text x="424" y="43">− 6.600</text><text x="371" y="89">− 5.280</text><text x="328" y="135">− 4.200</text><text x="213" y="181">− 1.320</text></svg><figcaption>Barras maiores mostram onde um erro custa mais caro.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>Quantos alunos a sala nova exige?</strong> Para valer mais do que lotar o prédio atual, ela precisa pagar seus R$ 9 mil: 9.000 ÷ 240 = 37,5. São 438 alunos.</li>
<li><strong>O cenário provável compensa?</strong> Por pouco: 440 alunos rendem R$ 600 a mais do que lotar as vagas atuais.</li>
<li><strong>Qual suposição investigar?</strong> A mensalidade pesa mais, mas é a escola que a define. O número de alunos pesa quase o mesmo e é incerto. É nele que vale gastar tempo.</li>
<li><strong>Como reduzir a dúvida?</strong> Lotar as 20 vagas restantes primeiro e abrir uma lista de espera. Se ela passar de 40 nomes, a sala deixa de ser uma aposta.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Precisão não é acerto.</strong> Prever R$ 21.637,42 não é melhor do que prever "entre 12 e 31 mil".</li>
<li><strong>Orçamento muda comportamento.</strong> Se a sobra de um ano reduz a verba do seguinte, as pessoas aprendem a gastar em dezembro.</li>
<li><strong>Quem é cobrado pela projeção tende a prever pouco.</strong> Separe a conversa sobre o que vai acontecer da conversa sobre o bônus.</li>
<li><strong>Lucro projetado não é caixa projetado.</strong> Faça os dois, como na unidade 3.2.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Aplicar a mesma porcentagem a todas as linhas.</li>
<li>Ignorar limites de espaço, de pessoas ou de caixa.</li>
<li>Montar três cenários e não decidir nada diferente em nenhum deles.</li>
<li>Explicar todo desvio como azar e toda sobra como mérito.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: qual é a diferença entre meta e projeção? Quando uma suposição merece ser investigada? Por que ajustar o orçamento ao volume real?</p>
<details><summary>Conferir</summary><ul>
<li>A meta é o que se quer. A projeção é o que se acredita que vai acontecer.</li>
<li>Quando ela mexe muito no resultado e é incerta.</li>
<li>Para não confundir "produziu mais" com "gastou mal".</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Fluxo de caixa (3.2):</strong> a projeção do dinheiro, mês a mês.</li>
<li><strong>Ponto de equilíbrio (3.4):</strong> quantas vendas pagam um gasto novo.</li>
<li><strong>Investimentos (4.4):</strong> avaliar projetos de vários anos a partir de projeções.</li>
<li><strong>Plano de negócio (10.2):</strong> projetar uma empresa que ainda não existe.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>FRANKLIN, Mitchell; GRAYBEAL, Patty; COOPER, Dixon. <em>Principles of Accounting, Volume 2: Managerial Accounting</em>. Houston: OpenStax, 2019. O capítulo 7 trata de orçamentos, e a seção 7.4, do orçamento flexível. Gratuito, em inglês.</li>
<li>BUEHLER, Roger; GRIFFIN, Dale; ROSS, Michael. Exploring the "Planning Fallacy": Why People Underestimate Their Task Completion Times. <em>Journal of Personality and Social Psychology</em>, v. 67, n. 3, p. 366-381, 1994. É o estudo citado sobre o otimismo de quem planeja.</li></ul>` }
],
exercicios: [
{ id: '4.3-01', tipo: 'calculo', comp: 'financeiro', secao: 'causas', rotulo: 'Sua resposta, em reais',
  gera() { const k = sorteia(8, 15) * 10, p = sorteia(18, 30) * 10, c = sorteia(4, 9) * 10; return { k, d: k + sorteia(2, 6) * 10, p, c, f: Math.round(k * (p - c) * [0.6, 0.7, 0.8][sorteia(0, 2)] / 100) * 100 }; },
  enunciado: v => `Uma academia de dança tem ${v.k} vagas. Uma pesquisa indica que ${v.d} pessoas se matriculariam a ${reais(v.p)} por mês. Cada aluno gera ${reais(v.c)} de gastos variáveis, e os fixos são de ${reais(v.f)}. Qual é o resultado mensal projetado?`,
  resposta: v => v.k * (v.p - v.c) - v.f, dica: 'Quantos alunos cabem de verdade?',
  erros: [[v => v.d * (v.p - v.c) - v.f, 'Você usou todos os interessados. A academia não tem vagas para todos.'], [v => v.k * v.p - v.f, 'Faltaram os gastos variáveis de cada aluno.'], [v => v.k * (v.p - v.c), 'Essa é a margem total. Faltam os gastos fixos.'], [v => v.d * v.p - v.f, 'Você ignorou o limite de vagas e os gastos variáveis.']],
  resolucao: v => `Cabem ${v.k} alunos. Cada um deixa ${reais(v.p - v.c)}. ${v.k} × ${reais(v.p - v.c)} = ${reais(v.k * (v.p - v.c))}. Menos ${reais(v.f)} de fixos: <strong>${reais(v.k * (v.p - v.c) - v.f)}</strong>. Os ${v.d - v.k} interessados que sobram são uma informação útil sobre preço ou expansão, mas não são receita.`,
  principio: 'Projete o menor entre o que querem comprar e o que você consegue entregar.' },
{ id: '4.3-02', tipo: 'escolha', comp: 'estrategia', secao: 'causas',
  enunciado: 'O setor de vendas projetou 800 unidades para o trimestre. O diretor mudou para 1.000 na planilha, "para motivar a equipe". A partir dela, a empresa compra matéria-prima e contrata temporários. Qual é o problema?',
  dica: 'Quantas decisões usam esse número? Todas querem saber a mesma coisa?',
  ops: [
    { t: 'A equipe pode desanimar se a meta parecer impossível.', d: 'Pode ser, mas é um efeito menor. O número também está decidindo compras e contratações.', c: 'O diretor ajustaria o discurso, e o estoque sobraria do mesmo jeito.' },
    { t: 'O desejo virou previsão, e a empresa vai gastar com base nele.', forte: 1, d: 'Se vender 800, sobrará material para 200 unidades e gente contratada sem trabalho.', c: 'O certo é manter dois números: a meta de 1.000 para a equipe e a projeção de 800 para as compras, com um plano para o caso de a demanda subir.' },
    { t: 'O diretor deveria ter escolhido 900, um valor intermediário.', d: 'O meio-termo mistura as duas coisas. Não é uma boa meta nem uma boa previsão.', c: 'A sobra seria menor, e a confusão continuaria no trimestre seguinte.' },
    { t: 'Só quem vende deveria poder alterar uma projeção de vendas.', d: 'O diretor pode discordar, se tiver um motivo sobre a demanda. Motivar não é um motivo sobre a demanda.', c: 'A regra de quem manda não impede que o próximo número também seja um desejo.' }],
  comp_txt: 'O erro não está no tamanho do número, mas em pedir a ele dois trabalhos diferentes.',
  principio: 'Meta puxa pessoas. Projeção guia compras. Não use um número para os dois.' },
{ id: '4.3-03', tipo: 'escolha', comp: 'estrategia', secao: 'cenarios',
  enunciado: 'Uma empresa de eventos fez três cenários para o ano. No provável, lucra R$ 200 mil. No bom, R$ 350 mil. No ruim, fica sem caixa em agosto. O dono diz: "Como o provável é bom, seguimos o plano". O que falta?',
  dica: 'O que o cenário ruim deveria mudar na segunda-feira?',
  ops: [
    { t: 'Um sinal de alerta e uma ação para antes de agosto.', forte: 1, d: 'O cenário ruim não precisa ser o mais provável para merecer preparo. Basta ser possível e grave.', c: 'Ele pode decidir hoje: se até abril houver menos de seis contratos, corta tal gasto e ativa um limite já negociado com o banco.' },
    { t: 'Trocar o plano pelo cenário ruim, que é o mais seguro.', d: 'Planejar só para o pior faria a empresa recusar oportunidades que provavelmente virão.', c: 'O medo de agosto custaria o lucro do ano.' },
    { t: 'Calcular a média dos três e usá-la como número final.', d: 'A média não descreve nenhum futuro e esconde justamente a falta de caixa.', c: 'O plano teria um número só e nenhuma proteção.' },
    { t: 'Fazer mais cenários, até cobrir todas as possibilidades.', d: 'Nunca se cobrem todas. Três já bastam para decidir, se cada um levar a uma ação.', c: 'Mais planilhas adiariam a única conversa necessária.' }],
  comp_txt: 'Cenários não servem para adivinhar. Servem para decidir antes o que fazer em cada caso.',
  principio: 'Um cenário sem um sinal e uma resposta é só uma história triste.' },
{ id: '4.3-04', tipo: 'calculo', comp: 'financeiro', secao: 'variacoes',
  gera() { const p = sorteia(4, 9) * 10, a = sorteia(1, 4) * 2, q = sorteia(20, 40) * 10; return { p, a, q, b: sorteia(3, 8) * 10 }; },
  enunciado: v => `Uma loja previu vender ${v.q} unidades a ${reais(v.p)}. Vendeu ${v.q - v.b} unidades a ${reais(v.p + v.a)}. Quanto da receita prevista deixou de entrar por causa da quantidade menor, medido pelo preço previsto?`,
  resposta: v => v.b * v.p, dica: 'Isole a quantidade: mantenha o preço que estava no plano.',
  erros: [[v => Math.abs(v.q * v.p - (v.q - v.b) * (v.p + v.a)), 'Essa é a diferença total. Ela mistura a quantidade e o preço.'], [v => v.b * (v.p + v.a), 'Você usou o preço realizado. O efeito da quantidade se mede pelo preço previsto.'], [v => v.a * (v.q - v.b), 'Esse é o efeito do preço, que foi na direção contrária.'], [v => v.a * v.q, 'Você multiplicou a mudança de preço pela quantidade prevista. A pergunta é sobre a quantidade.']],
  resolucao: v => { const t = (v.q - v.b) * (v.p + v.a) - v.q * v.p; return `Foram ${v.b} unidades a menos. ${v.b} × ${reais(v.p)} = <strong>${reais(v.b * v.p)}</strong> a menos. O preço maior compensou ${reais(v.a)} × ${v.q - v.b} = ${reais(v.a * (v.q - v.b))}. No total, a receita ficou ${reais(Math.abs(t))} ${t < 0 ? 'abaixo' : 'acima'} do previsto.`; },
  principio: 'Um desvio pequeno pode esconder dois grandes.' },
{ id: '4.3-05', tipo: 'escolha', comp: 'operacoes', secao: 'variacoes',
  enunciado: 'Uma cozinha industrial previu 5.000 refeições e R$ 40 mil em ingredientes. Serviu 6.000 refeições e gastou R$ 45 mil. O relatório mostra "estouro de R$ 5 mil", e o gerente foi chamado a se explicar. O que ele deveria dizer?',
  dica: 'Quanto o plano previa gastar por refeição?',
  ops: [
    { t: 'Que o estouro foi pequeno, de só 12,5% sobre o previsto.', d: 'A porcentagem está certa, mas a base não. O plano era para 5.000 refeições.', c: 'Ele pediria desculpas por um resultado bom.' },
    { t: 'Que os preços dos ingredientes subiram e fugiram ao controle.', d: 'O enunciado não diz isso. E o gasto por refeição caiu.', c: 'A desculpa faria a empresa trocar de fornecedor sem necessidade.' },
    { t: 'Que serviu mais refeições, então o orçamento não vale mais nada.', d: 'O volume mudou, mas o plano ainda serve: basta recalculá-lo para 6.000.', c: 'Sem referência, a empresa não saberia quando houvesse desperdício de verdade.' },
    { t: 'Que, para 6.000 refeições, o previsto seria gastar R$ 48 mil.', forte: 1, d: 'O plano previa R$ 8 por refeição. Ele gastou R$ 7,50. Economizou R$ 3 mil.', c: 'A conversa muda de lado: o que ele fez para gastar menos, e a qualidade foi mantida?' }],
  comp_txt: 'Só a última compara com o que o plano previa para o trabalho que foi feito.',
  principio: 'Antes de apontar o estouro, ajuste o plano ao volume.' },
{ id: '4.3-06', tipo: 'ordem', comp: 'analise', secao: 'causas',
  enunciado: 'Você vai projetar as vendas de um novo serviço. Coloque os passos na ordem mais sensata.',
  dica: 'Para que serve a projeção? O que move o número? Cabe? E se estiver errado?',
  itens: [['Definir qual decisão a projeção vai apoiar.', 'Isso determina o prazo e o nível de detalhe.'], ['Listar as causas que movem as vendas.', 'Número de clientes, frequência e preço, por exemplo.'], ['Estimar cada causa com dados e casos parecidos.', 'O histórico corrige o otimismo do plano.'], ['Conferir se cabe na capacidade e no caixa.', 'Uma venda que não se consegue entregar não é receita.'], ['Variar as suposições mais incertas e definir sinais.', 'Mostra onde pesquisar mais e quando mudar de rumo.']],
  principio: 'Decisão, causas, dados, limites e dúvidas, nessa ordem.' },
{ id: '4.3-07', tipo: 'escolha', comp: 'analise', secao: 'cenarios',
  enunciado: 'Uma rede vai reformar uma loja. A equipe detalhou cada etapa e prevê 6 semanas. As quatro reformas anteriores levaram de 9 a 12 semanas, "mas cada uma teve um imprevisto diferente". Qual prazo usar no plano?',
  dica: 'O que as quatro reformas tiveram em comum?',
  ops: [
    { t: '6 semanas, pois o plano atual é mais detalhado que os outros.', d: 'O detalhe mostra o que se sabe. Os atrasos vieram do que ninguém previu.', c: 'A loja marcaria a reabertura, e o anúncio sairia antes da pintura.' },
    { t: '7 semanas, para deixar uma folga de segurança razoável.', d: 'A folga parte do plano, não da experiência. Nenhuma reforma ficou perto disso.', c: 'O plano ficaria um pouco menos errado, com aparência de prudente.' },
    { t: 'De 9 a 12 semanas, a menos que algo concreto tenha mudado.', forte: 1, d: 'Os imprevistos foram diferentes, mas sempre houve um. Isso é o padrão.', c: 'Se a equipe tiver um motivo real para ser mais rápida, como uma obra bem menor, pode reduzir o prazo e dizer por quê.' },
    { t: 'Nenhum, pois imprevistos não podem ser previstos por ninguém.', d: 'Cada um, não. Mas a frequência deles, sim: quatro em quatro.', c: 'Sem prazo, não há como contratar, avisar os clientes nem planejar o caixa.' }],
  comp_txt: 'O plano olha para dentro do projeto. O histórico olha para projetos iguais. Comece pelo segundo.',
  principio: 'Se sempre há um imprevisto diferente, o imprevisto é previsível.' },
{ id: '4.3-08', tipo: 'escolha', comp: 'analise', secao: 'cenarios',
  enunciado: 'Você tem uma semana para melhorar a projeção de um restaurante novo. Se cada item estiver 10% errado, o resultado muda: aluguel, R$ 3 mil; clientes por dia, R$ 7 mil; preço dos guardanapos, R$ 40; salários, R$ 5 mil. O contrato de aluguel já foi assinado, e os salários seguem o acordo do sindicato. Onde gastar a semana?',
  dica: 'Cruze duas perguntas: pesa muito? Ainda há dúvida?',
  ops: [
    { t: 'Nos quatro itens, dividindo o tempo por igual entre eles.', d: 'Parece justo e gasta três quartos da semana no que já se sabe ou não importa.', c: 'A maior dúvida receberia um dia e meio de atenção.' },
    { t: 'Nos salários, pois são um gasto alto que se repete todo mês.', d: 'Pesam bastante, mas o valor está definido pelo acordo. Há pouco a descobrir.', c: 'A semana confirmaria um número que você já tinha.' },
    { t: 'No aluguel, pois é um compromisso longo e difícil de desfazer.', d: 'É importante, mas já foi decidido. A incerteza acabou com a assinatura.', c: 'Você estudaria uma decisão que não pode mais tomar.' },
    { t: 'Nos clientes por dia, contando o movimento em locais parecidos.', forte: 1, d: 'É o item que mais mexe no resultado e o único grande que ainda é incerto.', c: 'Uma semana contando quem entra em restaurantes vizinhos vale mais do que qualquer ajuste na planilha.' }],
  comp_txt: 'Peso sem dúvida não pede pesquisa. Dúvida sem peso não a merece.',
  principio: 'Pesquise onde o erro é provável e caro.' },
{ id: '4.3-09', tipo: 'escolha', comp: 'pessoas', secao: 'limites',
  enunciado: 'Em uma empresa, os departamentos gastam pouco até outubro. Em dezembro, compram cadeiras, cursos e equipamentos às pressas. A regra é: quem não usa a verba recebe menos no ano seguinte. A diretoria quer mais fiscalização em dezembro. O que você faria?',
  dica: 'Se você fosse gerente de um desses departamentos, o que faria em novembro?',
  ops: [
    { t: 'Fiscalizar mais, exigindo três orçamentos para cada compra.', d: 'Dificulta as compras ruins e as boas. O motivo para gastar continua lá.', c: 'A correria começaria em novembro, com mais papel.' },
    { t: 'Proibir compras em dezembro para todos os departamentos.', d: 'A regra é simples e empurra o mesmo comportamento para o mês anterior.', c: 'E quem precisasse de algo de verdade em dezembro ficaria sem.' },
    { t: 'Mudar a regra, para que economizar não custe verba no futuro.', forte: 1, d: 'Os gerentes não são descuidados. Estão respondendo bem a um incentivo ruim.', c: 'A verba pode partir da necessidade de cada ano, e parte da sobra pode ficar com quem economizou. É preciso cuidar para que ninguém corte o que faz falta só para sobrar.' },
    { t: 'Treinar os gerentes para planejarem melhor os gastos do ano.', d: 'Eles já planejam: guardam a verba e a usam antes que ela suma.', c: 'O curso, aliás, provavelmente seria comprado em dezembro.' }],
  comp_txt: 'As outras combatem a compra. A mais forte retira o motivo para comprar.',
  principio: 'Quando todos fazem a mesma coisa estranha, olhe para a regra.' },
{ id: '4.3-10', tipo: 'escrita', comp: 'comunicacao', secao: 'cenarios',
  enunciado: 'Escolha algo que você pretende fazer nos próximos meses e que custa dinheiro ou tempo. Faça uma projeção a partir de causas, aponte a suposição mais incerta e escreva um sinal que faria você mudar o plano.',
  referencia: 'Exemplo: uma viagem de cinco dias. O gasto depende de passagem, noites de hotel, refeições por dia e passeios. Projeto R$ 600 de passagem, 4 noites a R$ 180, 5 dias de comida a R$ 90 e R$ 250 em passeios: R$ 2.020. Em viagens anteriores, sempre gastei perto de 20% a mais do que previ, então trabalho com R$ 2.400. A suposição mais incerta é a passagem, que muda toda semana. Sinal: se ela passar de R$ 900 até o dia 15, troco de destino ou viajo de ônibus. O que mais pesa é o hotel, mas ele já está reservado com preço fechado.',
  criterios: ['Desmontou o total em causas observáveis.', 'Usou uma experiência anterior para ajustar a previsão.', 'Separou o que pesa do que é incerto.', 'Definiu um sinal claro, com valor e data.', 'Disse o que faria se o sinal aparecesse.'],
  principio: 'Um bom plano já diz em que condições deixaria de valer.' },
{ id: '4.3-O1', oraculo: 1, tipo: 'calculo', comp: 'estrategia', secao: 'demonstracao', unidade_resp: 'clientes', rotulo: 'Sua resposta, em número de clientes',
  gera() { const m = sorteia(4, 12) * 10, x = sorteia(10, 40), c = sorteia(3, 8) * 10; return { m, p: m + c, c, k: sorteia(10, 25) * 10, f: m * x, x }; },
  enunciado: v => `Um consultório atende até ${v.k} clientes por mês e está sempre lotado. Cada um paga ${reais(v.p)} e gera ${reais(v.c)} de gastos variáveis. Uma nova sala aumentaria os gastos fixos em ${reais(v.f)} por mês. Quantos clientes por mês, no total, o consultório precisará atender para que a sala não piore o resultado?`,
  resposta: v => v.k + v.x, dica: 'Quantos clientes a mais pagam o novo gasto fixo? E quantos já vinham?',
  erros: [[v => v.x, 'Esses são os clientes a mais. A pergunta pede o total.'], [v => v.k + Math.ceil(v.f / v.p), 'Você dividiu pelo preço. Parte dele paga o gasto de cada atendimento.'], [v => Math.ceil(v.f / v.p), 'Você dividiu pelo preço e esqueceu os clientes que já vinham.'], [v => v.k, 'Com o mesmo número de clientes, o gasto novo sai do lucro.']],
  resolucao: v => `Cada cliente deixa ${reais(v.p)} − ${reais(v.c)} = ${reais(v.m)}. ${v.f} ÷ ${v.m} = ${v.x} clientes a mais. Somados aos ${v.k} de hoje: <strong>${v.k + v.x} clientes</strong>. Abaixo disso, crescer deixaria o consultório pior do que ficar parado.`,
  principio: 'Compare a expansão com o melhor que você já consegue fazer sem ela.' },
{ id: '4.3-O2', oraculo: 1, liga: ['2.4', '4.3'], tipo: 'escolha', comp: 'operacoes', secao: 'cenarios',
  enunciado: 'Uma padaria vende, em média, 100 tortas por dia e passou a produzir exatamente 100. Nos últimos 20 dias, a procura ficou entre 70 e 130, e em 9 dias passou de 100. O dono não entende: "Produzo a média e vivo com sobra ou falta". O que explicar?',
  dica: 'Em quantos dias a procura foi igual à média?',
  ops: [
    { t: 'Que a média foi mal calculada e precisa de mais dias de dados.', d: 'Mais dados podem ajustar a média, mas não acabam com a variação em torno dela.', c: 'Ele produziria 98 ou 103 e teria o mesmo problema.' },
    { t: 'Que a média não diz quanto varia: ele acerta o centro e erra os dias.', forte: 1, d: 'Em 9 dos 20 dias, faltou torta. Nos outros, quase sempre sobrou. A média sozinha não mostra isso.', c: 'A escolha depende do custo de cada erro. Se perder uma venda custa mais do que jogar fora uma torta, vale produzir acima da média.' },
    { t: 'Que deve produzir 130, para nunca deixar um cliente sem torta.', d: 'Acabaria com a falta e criaria sobra quase todos os dias.', c: 'Pode até compensar, se a torta custar pouco e vender com margem alta. Sem essa conta, é só trocar de erro.' },
    { t: 'Que a procura é aleatória e não adianta tentar planejar.', d: 'Ela varia, mas dentro de uma faixa conhecida. Isso é muita informação.', c: 'A desistência custaria tanto quanto a média.' }],
  comp_txt: 'A 2.4 ensinou que a média esconde a variação. A 4.3 mostra o custo de planejar como se ela não existisse.',
  principio: 'Planejar pela média é preparar-se para um dia que quase nunca acontece.' },
{ id: '4.3-O3', oraculo: 1, liga: ['1.4', '4.3'], tipo: 'escolha', comp: 'pessoas', secao: 'limites',
  enunciado: 'Para conseguir um empréstimo, o sócio pede que você apresente ao banco só o cenário otimista, chamando-o de "projeção provável". Ele argumenta: "Projeção não é fato, então não é mentira. E o banco sempre desconta". O que fazer?',
  dica: 'O que o banco vai entender quando ler a palavra "provável"?',
  ops: [
    { t: 'Aceitar, pois ninguém pode provar que o futuro será diferente.', d: 'Não dá para provar o futuro, mas dá para saber no que vocês acreditam hoje.', c: 'Se faltar dinheiro, os e-mails internos com o cenário provável contarão a história.' },
    { t: 'Aceitar, mas com uma nota em letra pequena sobre os riscos.', d: 'A nota protege quem escreveu e continua enganando quem lê depressa.', c: 'O banco descobriria a nota no pior momento e deixaria de confiar no resto.' },
    { t: 'Recusar e não apresentar nenhuma projeção, para evitar problemas.', d: 'Evita a mentira, mas também abre mão de uma informação útil e, talvez, do crédito.', c: 'Há um caminho honesto que ainda permite pedir o empréstimo.' },
    { t: 'Mostrar os três cenários, com as causas e o plano para o ruim.', forte: 1, d: 'A incerteza é do futuro. Dizer que se acredita no que não se acredita é outra coisa.', c: 'O banco pode oferecer menos ou pedir garantias, e é direito dele decidir com a mesma informação que vocês têm. Um plano para o cenário ruim também mostra preparo.' }],
  comp_txt: 'A 4.3 separa projeção de desejo. A 1.4 pergunta se quem decide conhece a diferença.',
  principio: 'Uma projeção honesta pode errar o futuro. Não pode errar o que você pensa hoje.' },
{ id: '4.3-O4', oraculo: 1, liga: ['2.1', '4.3'], tipo: 'escolha', comp: 'mercado', secao: 'causas',
  enunciado: 'Uma loja vende 1.000 unidades por mês a R$ 100, com custo variável de R$ 60. Ela projeta subir o preço para R$ 110 e manter as 1.000 unidades. No último aumento, cada 1% a mais no preço reduziu a quantidade em 1,5%. Corrigindo a projeção, o que acontece?',
  dica: 'Calcule a nova quantidade. Depois, a receita e a margem total. As duas vão na mesma direção?',
  ops: [
    { t: 'A receita cai, e a margem total sobe um pouco.', forte: 1, d: '10% a mais no preço, 15% a menos em quantidade: 850 × 110 = R$ 93.500, contra R$ 100 mil. A margem vai de R$ 40 mil para 850 × 50 = R$ 42.500.', c: 'O aumento ainda parece valer a pena, mas rende R$ 2.500, não os R$ 10 mil da projeção original. Se a reação for um pouco mais forte, o ganho some.' },
    { t: 'A receita e a margem total caem, e o aumento é um erro.', d: 'A receita cai, sim. Mas a loja também deixa de comprar 150 unidades, a R$ 60 cada.', c: 'A loja desistiria de uma mudança que melhora o resultado.' },
    { t: 'A receita e a margem total sobem, só menos do que o previsto.', d: 'A margem sobe, mas a receita cai: a quantidade diminui mais do que o preço aumenta.', c: 'O dono se assustaria com a queda na receita e poderia voltar atrás sem motivo.' },
    { t: 'Nada muda, pois o preço maior compensa a quantidade menor.', d: 'Compensaria a receita só se a queda fosse de cerca de 9%. Aqui, é de 15%.', c: 'A empresa não perceberia que os dois efeitos têm tamanhos diferentes.' }],
  comp_txt: 'A elasticidade, da 2.1, corrige uma projeção que tratava preço e quantidade como independentes.',
  principio: 'Ao mudar uma célula da planilha, pergunte quais outras deveriam mudar junto.' }
]});
