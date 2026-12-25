CONTEUDO.unidades.push({
id: '7.4', titulo: 'Negociação e economia por cliente', modulo: 7, revisado: '24/12/2026',
objetivos: ['Calcular quanto vale um cliente e quanto se pode gastar para conquistá-lo.', 'Preparar uma negociação a partir de interesses e alternativas.', 'Trocar concessões em vez de apenas cedê-las.'],
abertura: {
  enunciado: 'Uma cozinha vende 500 refeições por mês a uma empresa, a R$ 30 cada. O custo é de R$ 21. O comprador escreve: "Queremos 20% de desconto ou vamos procurar outro fornecedor". O que você responde?',
  ops: [
    { t: 'Aceita, pois perder o maior cliente seria pior.', r: 'Pode ser verdade. Mas 20% do preço são dois terços da margem: de R$ 9 para R$ 3 por refeição. E o cliente aprende que pedir com firmeza funciona.' },
    { t: 'Recusa, pois o preço já é justo e a comida é boa.', r: 'O preço talvez seja justo mesmo. Só que "não" encerra a conversa antes de você saber o que o comprador realmente precisa resolver.' },
    { t: 'Pergunta o que está por trás do pedido.', r: 'Foi o que a cozinha fez. O comprador não precisava de 20%. Precisava que o gasto não mudasse todo mês. A demonstração mostra o acordo que saiu daí.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Um pedido, um prazo e uma ameaça. O que você ainda não sabe?</p><!--ABERTURA-->` },
{ id: 'valor', t: 'Quanto vale um cliente', h: `
<p>Antes de negociar, saiba o que está em jogo. O valor de um cliente não é a venda de hoje. É a margem que ele deixa <strong>enquanto ficar</strong>. A sigla em inglês, LTV, aparece muito em empresas de tecnologia.</p>
<div class="conta"><p>Valor do cliente = margem por mês × meses que ele fica</p><p>Meses que fica, em média = 1 ÷ taxa de cancelamento mensal</p></div>
<p>Um cliente que deixa R$ 40 por mês, em um serviço com 5% de cancelamento, fica em média 20 meses e vale R$ 800. Se conquistá-lo custou R$ 200, sobram R$ 600.</p>
<h3>Três perguntas, na ordem</h3>
<ol>
<li><strong>Vale mais do que custa?</strong> Se o valor não supera o custo de aquisição, cada cliente novo aumenta o prejuízo.</li>
<li><strong>Em quanto tempo se paga?</strong> R$ 200 ÷ R$ 40 = 5 meses. Até lá, o dinheiro é seu e está preso.</li>
<li><strong>De quais clientes estou falando?</strong> A média mistura os que ficam anos com os que saem logo. Separe-os, como na unidade 5.2.</li></ol>
<h3>Use a margem, não a receita</h3>
<p>O erro mais comum é multiplicar o que o cliente <strong>paga</strong> pelo tempo. Quem paga R$ 100 e custa R$ 60 vale R$ 40 por mês. E, para prazos longos, lembre-se da unidade 2.3: o dinheiro de daqui a três anos vale menos do que o de hoje.</p>` },
{ id: 'preparar', t: 'Preparar vale mais do que falar bem', h: `
<p>Roger Fisher e William Ury publicaram em 1981 um método que continua a ser a base de muitos cursos de negociação. Duas ideias dele mudam a conversa:</p>
<h3>Interesse não é posição</h3>
<p>A <strong>posição</strong> é o que a pessoa pede: "quero 20%". O <strong>interesse</strong> é por que ela pede: "meu chefe reclama que o gasto varia todo mês". Uma posição só pode ser aceita ou recusada. Um interesse pode ser atendido de vários modos.</p>
<h3>Conheça a sua alternativa</h3>
<p>O que você fará se não houver acordo? A <strong>melhor alternativa</strong> fora da mesa é a sua régua: só aceite o que for melhor do que ela. Em inglês, usa-se a sigla BATNA. Quem tem uma boa alternativa negocia com calma. Quem não tem deve tentar criar uma antes de sentar.</p>
<p>Pense também na alternativa <strong>do outro</strong>. Trocar de fornecedor custa tempo, testes e risco. Talvez a ameaça seja mais fraca do que parece.</p>
<h3>A zona de acordo</h3>
<p>Se a cozinha aceita no mínimo R$ 25, e o comprador paga no máximo R$ 29, qualquer valor entre os dois é melhor para ambos do que não fechar. Essa faixa é a <strong>zona de acordo</strong>. Se o mínimo de um for maior do que o máximo do outro, ela não existe, e insistir só gasta o tempo dos dois.</p>` },
{ id: 'mesa', t: 'Na mesa', h: `
<h3>O primeiro número pesa</h3>
<p>Em experimentos de 2001, Adam Galinsky e Thomas Mussweiler viram que quem fazia a primeira oferta, comprador ou vendedor, conseguia em média um resultado melhor. É a ancoragem, da unidade 1.3. Mas o efeito sumia quando a outra parte se concentrava no próprio objetivo ou na alternativa de quem ofereceu.</p>
<p>Duas lições: se você conhece bem o valor, proponha primeiro, com um motivo. Se ouvir um número absurdo, não discuta a partir dele. Volte às suas anotações.</p>
<h3>Troque, não ceda</h3>
<p>Uma concessão sem nada em volta ensina que havia gordura. Prefira "<strong>se</strong> vocês..., <strong>então</strong> nós...":</p>
<ul>
<li>Se assinarem por doze meses, então reduzimos o preço.</li>
<li>Se pagarem à vista, então o frete é nosso.</li>
<li>Se o pedido chegar até terça, então entregamos na quinta.</li></ul>
<p>As melhores trocas dão ao outro algo que vale muito para ele e custa pouco para você.</p>
<h3>Apoie-se em algo de fora</h3>
<p>"Eu acho caro" é uma queda de braço. "O índice de alimentos subiu 7%" ou "estes são três orçamentos" põem os dois do mesmo lado, olhando para um critério.</p>
<h3>Firme sem mentir</h3>
<p>Você não precisa contar tudo: pode não revelar o seu mínimo. Inventar uma proposta de um concorrente é outra coisa. Se for descoberto, o que você disser depois não valerá nada, e uma mentira sobre algo essencial pode até anular o acordo.</p>
<p class="pense"><strong>Pense:</strong> na última vez em que você pediu desconto, qual era o seu interesse? Havia outro jeito de atendê-lo?</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>A cozinha perguntou: "O que mudaria para vocês com um preço menor?". O comprador explicou que a conta variava muito, porque cada dia tinha um cardápio e uma quantidade, e que o financeiro reclamava. A cozinha voltou com uma proposta:</p>
<ul>
<li>preço de R$ 27,60, ou 8% a menos;</li>
<li><strong>se</strong> o contrato for de doze meses, com 500 refeições fixas por mês;</li>
<li><strong>se</strong> houver um cardápio semanal único e uma só entrega por dia, o que baixa o custo da cozinha de R$ 21 para R$ 18,60.</li></ul>
<table><thead><tr><th></th><th>Hoje</th><th>Ceder 20%</th><th>Troca</th></tr></thead><tbody>
<tr><td>Preço</td><td>R$ 30,00</td><td>R$ 24,00</td><td>R$ 27,60</td></tr>
<tr><td>Custo</td><td>R$ 21,00</td><td>R$ 21,00</td><td>R$ 18,60</td></tr>
<tr><td>Margem por refeição</td><td>R$ 9,00</td><td>R$ 3,00</td><td>R$ 9,00</td></tr>
<tr><td>Margem por mês</td><td>R$ 4.500</td><td>R$ 1.500</td><td>R$ 4.500</td></tr>
<tr><td>Meses que o cliente deve ficar</td><td>8</td><td>14</td><td>14</td></tr>
<tr><td><strong>Valor do cliente</strong></td><td><strong>R$ 36.000</strong></td><td><strong>R$ 21.000</strong></td><td><strong>R$ 63.000</strong></td></tr></tbody></table>
<figure><svg viewBox="0 0 520 170" class="graf" role="img" aria-label="Valor do cliente: hoje, 36 mil; cedendo 20 por cento, 21 mil; com a troca, 63 mil.">
<path class="eixo" d="M130 10V140"/><path class="l1" style="stroke-width:24" d="M130 32H301M130 78H230"/><path class="l2" style="stroke-width:24" d="M130 124H430"/>
<text x="122" y="37" text-anchor="end">Hoje</text><text x="122" y="83" text-anchor="end">Ceder 20%</text><text x="122" y="129" text-anchor="end">Troca</text>
<text x="311" y="37">36 mil</text><text x="240" y="83">21 mil</text><text class="t2" x="440" y="129">63 mil</text></svg><figcaption>Ceder segura o cliente por mais tempo e o faz valer menos. A troca segura e preserva a margem.</figcaption></figure>
<h3>O raciocínio</h3>
<ol>
<li><strong>Por que 20% doem tanto?</strong> O desconto sai do preço, mas come a margem: R$ 6 dos R$ 9.</li>
<li><strong>O comprador saiu perdendo com 8%?</strong> Não. Pediu 20% e conseguiu o que precisava: uma conta de R$ 13.800, igual todo mês.</li>
<li><strong>De onde veio o ganho?</strong> De descobrir que o cardápio único valia pouco para o cliente e muito para a cozinha.</li>
<li><strong>E se ele só quisesse mesmo os 20%?</strong> A cozinha usaria a régua: o que faria com 500 refeições a menos? Se a resposta fosse "perder R$ 4.500 por mês", R$ 1.500 ainda seria melhor do que nada, por um tempo.</li>
<li><strong>O que ainda é suposição?</strong> Os 14 meses. Um contrato de doze ajuda, mas não garante. E depender de um cliente só continua a ser um risco.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>"1 ÷ cancelamento" supõe uma taxa constante.</strong> Serve para uma estimativa, não para prometer lucros a dez anos.</li>
<li><strong>Nem toda negociação tem troca.</strong> Vender um carro usado a um desconhecido é quase só preço.</li>
<li><strong>Relações continuam depois do acordo.</strong> Espremer o fornecedor hoje aparece na qualidade amanhã.</li>
<li><strong>Poder desigual não some com técnica.</strong> A melhor preparação ainda é ter alternativas.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Calcular o valor do cliente pela receita.</li>
<li>Responder a uma posição com outra posição.</li>
<li>Dar um desconto antes de perguntar por quê.</li>
<li>Fechar a qualquer custo, porque já se gastou muito tempo.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: como estimar quanto vale um cliente? Qual é a diferença entre posição e interesse? Por que trocar é melhor do que ceder?</p>
<details><summary>Conferir</summary><ul>
<li>Margem por mês vezes o tempo que ele costuma ficar.</li>
<li>A posição é o que se pede. O interesse é o motivo, e pode ser atendido de outras formas.</li>
<li>Porque protege o que você precisa e não ensina que basta pedir.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Preço (7.6) e clientes empresariais (7.8):</strong> o que calcular e descobrir antes de sentar à mesa.</li>
<li><strong>Valor do dinheiro no tempo (2.3):</strong> por que a margem distante vale menos.</li>
<li><strong>Retenção (7.3):</strong> o que faz um cliente ficar mais meses.</li>
<li><strong>Liderança (9.1):</strong> negociar com quem trabalha com você.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>FISHER, Roger; URY, William; PATTON, Bruce. <em>Getting to Yes: Negotiating Agreement Without Giving In</em>. 3. ed. New York: Penguin, 2011.</li>
<li>GALINSKY, Adam D.; MUSSWEILER, Thomas. First Offers as Anchors: The Role of Perspective-Taking and Negotiator Focus. <em>Journal of Personality and Social Psychology</em>, v. 81, n. 4, p. 657-669, 2001.</li>
<li>ALBRECHT, Maria Gomez; GREEN, Mark; HOFFMAN, Linda. <em>Principles of Marketing</em>. Houston: OpenStax, 2023. A seção 1.6 trata da gestão do relacionamento com clientes. Gratuito, em inglês.</li></ul>` }
],
exercicios: [
{ id: '7.4-01', tipo: 'escolha', comp: 'pessoas', secao: 'preparar',
  enunciado: 'Duas irmãs disputam o uso de uma sala nas noites de terça. As duas dizem: "Preciso da sala às terças". Uma quer ensaiar violoncelo. A outra, estudar em silêncio. Qual pergunta tem mais chance de resolver?',
  dica: 'As posições são iguais. E os motivos?',
  ops: [
    { t: 'Quem de vocês usa a sala há mais tempo?', d: 'Escolhe uma vencedora com base no passado. A outra continua sem resolver a sua necessidade.', c: 'Haveria uma decisão e uma irmã ressentida.' },
    { t: 'Vocês aceitam alternar uma terça para cada uma?', d: 'Parece justo e deixa as duas sem o que precisam metade do tempo.', c: 'Dividiriam a sala antes de saber se as duas precisavam mesmo dela.' },
    { t: 'O que cada uma precisa fazer, e por que ali e nesse dia?', forte: 1, d: 'Troca as posições pelos interesses. Quem estuda precisa de silêncio, e não daquela sala.', c: 'Um quarto com a porta fechada, no fim do corredor, pode atender a estudante, e a sala fica para o violoncelo.' },
    { t: 'Quanto cada uma pagaria para ficar com a sala?', d: 'Descobre quem quer mais, ou quem tem mais dinheiro. Não procura uma saída em que as duas ganhem.', c: 'A sala iria para a maior oferta, e a estudante continuaria sem silêncio.' }],
  comp_txt: 'Três perguntas dividem a sala. Uma descobre que talvez não seja preciso dividi-la.',
  principio: 'Antes de repartir, descubra se os dois querem mesmo a mesma coisa.' },
{ id: '7.4-02', tipo: 'escolha', comp: 'analise', secao: 'valor',
  enunciado: 'Uma escola de idiomas diz: "Cada aluno paga R$ 250 por mês e fica 10 meses. Vale R$ 2.500. Podemos gastar até R$ 1.000 para trazer cada um". Cada aluno custa R$ 170 por mês em professores e material. O que corrigir?',
  dica: 'Dos R$ 250, quanto fica para a escola?',
  ops: [
    { t: 'Usar 12 meses, que é o tempo de um curso completo.', d: 'O tempo que importa é o que os alunos ficam de fato, e não o que deveriam ficar.', c: 'O valor do aluno subiria no papel, e o prejuízo, no caixa.' },
    { t: 'Usar a margem: 80 × 10 = R$ 800, menos do que os R$ 1.000.', forte: 1, d: 'O que paga a conquista é o que sobra, não o que entra. Gastando R$ 1.000, a escola perderia R$ 200 por aluno.', c: 'Quanto mais alunos trouxesse, mais perderia. O limite precisa ficar bem abaixo de R$ 800, para pagar também os gastos fixos.' },
    { t: 'Baixar o limite de R$ 1.000 para R$ 900, por prudência.', d: 'R$ 900 ainda é mais do que o aluno vale. A prudência foi aplicada ao número errado.', c: 'A escola perderia R$ 100 por aluno, mais tranquila.' },
    { t: 'Nada: R$ 1.000 é menos da metade de R$ 2.500.', d: 'A comparação está certa entre dois números. Um deles é receita, e o outro, gasto.', c: 'O crescimento seria comemorado até a conta dos professores chegar.' }],
  comp_txt: 'A frase da escola parece lucrativa porque esquece quem dá a aula.',
  principio: 'Um cliente vale a margem que deixa, não o dinheiro que passa por ele.' },
{ id: '7.4-03', tipo: 'calculo', comp: 'financeiro', secao: 'valor',
  gera() { const c = [2, 4, 5, 10, 20][sorteia(0, 4)], m = sorteia(2, 9) * 10, t = m * 100 / c; return { c, m, a: Math.max(20, Math.floor(t * sorteia(2, 7) / 100) * 10) }; },
  enunciado: v => `Em um serviço por assinatura, cada cliente deixa ${reais(v.m)} de margem por mês, e ${v.c}% cancelam a cada mês. Trazer um cliente custa ${reais(v.a)}. Em média, quanto cada cliente deixa no total, já descontado o que custou trazê-lo?`,
  resposta: v => v.m * 100 / v.c - v.a, dica: 'Quantos meses um cliente fica, em média? Quanto deixa nesse tempo?',
  erros: [[v => v.m * 100 / v.c, 'Faltou descontar o custo de trazer o cliente.'], [v => v.m * 12 - v.a, 'Você supôs um ano. O tempo médio vem da taxa de cancelamento.'], [v => v.m - v.a, 'Você contou só um mês de margem.'], [v => v.m * v.c - v.a, 'A taxa não é o número de meses. O tempo médio é 1 dividido por ela.']],
  resolucao: v => { const n = 100 / v.c, t = v.m * n; return `Tempo médio: 1 ÷ ${(v.c / 100).toLocaleString('pt-BR')} = ${n} meses. Margem: ${n} × ${reais(v.m)} = ${reais(t)}. Menos ${reais(v.a)} = <strong>${reais(t - v.a)}</strong>. O custo volta em ${(Math.round(v.a / v.m * 10) / 10).toLocaleString('pt-BR')} meses. Quem sai antes disso dá prejuízo, e a média não mostra quantos são.`; },
  principio: 'Reduza o cancelamento, e o mesmo cliente passa a valer mais sem pagar um centavo a mais.' },
{ id: '7.4-04', tipo: 'escolha', comp: 'pessoas', secao: 'mesa',
  enunciado: 'Você pede R$ 8 mil por um projeto. O cliente responde: "Está bom, mas consegue fazer por 7?". Você está com pouco trabalho e gostaria de fechar. Qual resposta protege melhor o seu preço e a relação?',
  dica: 'O que ele aprende com cada resposta?',
  ops: [
    { t: '"Consigo sim, por 7 fechamos agora mesmo."', d: 'Fecha, e ensina que os 8 tinham folga. No próximo projeto, ele pedirá 6.', c: 'Você ganharia o contrato e perderia a credibilidade do seu orçamento.' },
    { t: '"Meu preço é 8. É pegar ou largar."', d: 'Defende o preço sem explicar nem abrir caminho. O cliente talvez tivesse um limite real.', c: 'Um trabalho possível poderia se perder por causa de uma frase.' },
    { t: '"Por 7, consigo, se tirarmos a etapa de treinamento."', forte: 1, d: 'O preço menor vem com um escopo menor. O cliente vê que cada parte tem um custo.', c: 'Se o treinamento for importante, ele volta aos 8 por conta própria. Se não for, os dois ganham com um projeto mais simples.' },
    { t: '"Vamos dividir a diferença: R$ 7,5 mil."', d: 'Parece justo, mas é só uma concessão menor, dada antes de saber o motivo.', c: 'Quem pede primeiro aprende a pedir mais longe, para a metade cair onde quer.' }],
  comp_txt: 'Três respostas falam só de preço. Uma lembra o que o preço compra.',
  principio: 'Se o preço muda, algo na entrega muda junto. Senão, o primeiro preço era mentira.' },
{ id: '7.4-05', tipo: 'escolha', comp: 'estrategia', secao: 'preparar',
  enunciado: 'Uma costureira negocia com a única loja que compra suas peças. A loja propõe um preço 15% menor. Ela tem duas semanas até a reunião. Como usar melhor esse tempo?',
  dica: 'O que daria a ela a liberdade de dizer não?',
  ops: [
    { t: 'Treinar argumentos sobre a qualidade das suas peças.', d: 'Ajuda a falar. Não muda o que ela fará se a loja disser não.', c: 'Ela chegaria mais eloquente e igualmente sem saída.' },
    { t: 'Descobrir quanto a loja lucra com cada peça vendida.', d: 'É útil para saber até onde a loja pode ir. Mas saber que o outro pode pagar mais não o obriga.', c: 'Ela teria um bom argumento e nenhuma alternativa.' },
    { t: 'Preparar um desconto menor, de 7%, para oferecer logo.', d: 'Decide ceder antes de a conversa começar.', c: 'A loja partiria dos 7% para pedir mais.' },
    { t: 'Procurar outros compradores, mesmo que comprem pouco.', forte: 1, d: 'Muda a situação real, e não só a conversa. Com uma alternativa, ela pode comparar e recusar.', c: 'Duas pequenas encomendas confirmadas já dão outra calma à reunião. E, se nada aparecer, ela saberá que precisa negociar com mais cuidado.' }],
  comp_txt: 'As outras preparam o que dizer. A mais forte prepara o que fazer se não houver acordo.',
  principio: 'A melhor frase em uma negociação é uma boa alternativa.' },
{ id: '7.4-06', tipo: 'ordem', comp: 'pessoas', secao: 'preparar',
  enunciado: 'Você vai negociar um contrato importante com um fornecedor. Coloque os passos na ordem mais sensata.',
  dica: 'Boa parte acontece antes da reunião.',
  itens: [['Listar os seus interesses, do essencial ao desejável.', 'Sem isso, você troca o importante pelo urgente.'], ['Definir o que fará se não houver acordo.', 'É a régua para saber quando dizer não.'], ['Estimar os interesses e as alternativas do outro lado.', 'Mostra que trocas podem existir e se a ameaça é real.'], ['Na mesa, perguntar e ouvir antes de propor trocas.', 'As suas estimativas podem estar erradas.'], ['Comparar a proposta final com a sua régua e registrar.', 'Um acordo que cada um lembra de um jeito será negociado de novo.']],
  principio: 'Saiba o que quer, o que fará sem o acordo e só então sente para conversar.' },
{ id: '7.4-07', tipo: 'calculo', comp: 'analise', secao: 'preparar', unidade_resp: '%', rotulo: 'Sua resposta, em % (só o número)',
  gera() { const z = [20, 40, 50, 100][sorteia(0, 3)], x = [20, 30, 40, 60, 70, 80, 90][sorteia(0, 6)]; const lo = sorteia(10, 40) * 10; return { lo, hi: lo + z, p: lo + z * x / 100 }; },
  enunciado: v => `Um vendedor aceita no mínimo ${reais(v.lo)} por uma bicicleta. O comprador paga no máximo ${reais(v.hi)}. Eles fecham por ${reais(v.p)}. Que parte do ganho total do acordo ficou com o vendedor?`,
  resposta: v => (v.p - v.lo) / (v.hi - v.lo) * 100, dica: 'Qual é o tamanho da zona de acordo? Quanto o vendedor recebeu acima do seu mínimo?',
  erros: [[v => (v.hi - v.p) / (v.hi - v.lo) * 100, 'Essa é a parte do comprador.'], [v => Math.round(v.p / v.hi * 10000) / 100, 'Você comparou o preço com o máximo. O que se divide é a faixa entre o mínimo e o máximo.'], [v => v.p - v.lo, 'Esse é o ganho dele em reais. Compare com o ganho total.'], [v => Math.round((v.p - v.lo) / v.lo * 10000) / 100, 'Você comparou com o mínimo dele, e não com a zona de acordo.']],
  resolucao: v => { const g = v.p - v.lo, z = v.hi - v.lo; return `Ganho total: ${reais(v.hi)} − ${reais(v.lo)} = ${reais(z)}. Do vendedor: ${reais(v.p)} − ${reais(v.lo)} = ${reais(g)}. ${reais(g)} ÷ ${reais(z)} = <strong>${g / z * 100}%</strong>. Na vida real, nenhum dos dois vê a faixa inteira. Cada um sai achando que foi bem, e, comparado com não fechar, os dois foram.`; },
  principio: 'Qualquer preço dentro da zona de acordo é melhor para os dois do que não fechar.' },
{ id: '7.4-08', tipo: 'escolha', comp: 'pessoas', secao: 'mesa',
  enunciado: 'Um cliente pergunta: "Você tem outra proposta por este apartamento?". Você não tem. Precisa vender logo e sabe que dizer sim aceleraria a decisão. O que fazer?',
  dica: 'Há uma diferença entre não contar e contar algo falso.',
  ops: [
    { t: 'Dizer que sim, pois todos fazem isso ao vender.', d: 'É uma mentira sobre algo que pesa na decisão dele. O costume não muda isso.', c: 'Se ele descobrir, desconfiará de tudo, inclusive do que é verdade sobre o apartamento.' },
    { t: 'Dizer que não e contar que precisa vender com pressa.', d: 'É honesto, mas entrega sem necessidade o que mais enfraquece você.', c: 'A próxima oferta viria bem mais baixa.' },
    { t: 'Dizer que não há outra hoje e explicar por que o preço é justo.', forte: 1, d: 'Responde à pergunta sem mentir e leva a conversa a um critério. Você não é obrigado a contar a sua pressa.', c: 'Três vendas recentes no prédio valem mais do que um comprador inventado. E a relação sobrevive à assinatura.' },
    { t: 'Responder: "Não posso falar sobre outras propostas".', d: 'Não é uma mentira literal, mas foi feita para que ele acredite em algo falso.', c: 'Funcionaria até ele perguntar de novo, de forma direta.' }],
  comp_txt: 'Você pode guardar o seu limite. Não pode criar um mundo que não existe.',
  principio: 'Guardar uma informação é negociar. Inventar uma é enganar.' },
{ id: '7.4-09', tipo: 'escolha', comp: 'financeiro', secao: 'valor',
  enunciado: 'Uma agência tem dois tipos de cliente. Os pequenos deixam R$ 300 por mês, ficam 24 meses e custam R$ 900 para conquistar. Os grandes deixam R$ 2.000, ficam 6 meses e custam R$ 9.000. Os vendedores preferem os grandes. O que os números dizem?',
  dica: 'Calcule quanto cada cliente deixa e compare com o que foi gasto.',
  ops: [
    { t: 'Que os grandes são melhores, pois deixam R$ 2.000 por mês.', d: 'Por seis meses: R$ 12.000. Menos R$ 9.000, sobram 3.000.', c: 'A agência correria atrás do cliente que mais impressiona na reunião.' },
    { t: 'Que devem buscar só os pequenos, e recusar os grandes.', d: 'Os grandes ainda deixam R$ 3.000 cada. Recusar todos jogaria isso fora.', c: 'Uma boa descoberta viraria uma regra exagerada.' },
    { t: 'Que os dois se equivalem, pois vivem de serviços iguais.', d: 'O pequeno deixa 7.200 − 900 = 6.300. O grande, 3.000. Não é igual.', c: 'A verba seria dividida como se nada tivesse sido aprendido.' },
    { t: 'Que o pequeno deixa mais que o dobro, com um décimo do gasto.', forte: 1, d: '300 × 24 − 900 = 6.300, contra 2.000 × 6 − 9.000 = 3.000. Com R$ 9 mil, conquistam-se dez pequenos.', c: 'Falta saber se há pequenos suficientes e se a equipe consegue atender dez no lugar de um. E por que os grandes saem em seis meses: aí pode estar o maior ganho.' }],
  comp_txt: 'O tamanho aparece na primeira fatura. O valor, só no fim da relação.',
  principio: 'O melhor cliente não é o que paga mais por mês. É o que deixa mais até o fim.' },
{ id: '7.4-10', tipo: 'escrita', comp: 'pessoas', secao: 'mesa',
  enunciado: 'Pense em uma negociação que você fez ou fará: salário, aluguel, compra, divisão de tarefas. Escreva a posição e o interesse de cada lado, a sua melhor alternativa e uma troca com "se... então...". Diga em que ponto você não fecharia.',
  referencia: 'Exemplo: o aluguel do meu apartamento. Posição do dono: aumento de 15%. Interesse, eu suponho: renda segura e nada de dor de cabeça com troca de inquilino. Minha posição: nenhum aumento. Meu interesse: ficar perto do trabalho e saber quanto vou pagar. Minha melhor alternativa: um apartamento parecido, a três quadras, por 6% a mais do que pago hoje, mais o custo da mudança. Troca: se ele aceitar um reajuste de 7%, então eu assino por 30 meses e cuido por minha conta da pintura que ele já queria fazer. Eu não fecharia acima de 12%, porque aí a mudança compensaria. O que não sei: se ele tem alguém interessado. Vou perguntar o que mais o preocupa antes de falar em números.',
  criterios: ['Separou posição de interesse nos dois lados.', 'Definiu a melhor alternativa antes do limite.', 'Propôs uma troca, e não só uma concessão.', 'Marcou um ponto em que não fecharia, com motivo.', 'Reconheceu o que não sabe sobre o outro lado.'],
  principio: 'Escreva o seu limite antes da conversa. Durante, ele parecerá negociável.' },
{ id: '7.4-O1', oraculo: 1, tipo: 'calculo', comp: 'financeiro', secao: 'demonstracao',
  gera() { const m = sorteia(5, 9), d = sorteia(2, 4), s = sorteia(0, 2), q = sorteia(3, 10) * 100; return { p: 20 + m, c: 20, d, s, q, q2: q + sorteia(1, 5) * 100, m }; },
  enunciado: v => `Você vende ${v.q} unidades por mês a um cliente, por ${reais(v.p)}, com custo de ${reais(v.c)}. Ele propõe: se você baixar ${reais(v.d)} no preço, ele passa a comprar ${v.q2}. ${v.s ? `Com o volume maior, seu custo cai ${reais(v.s)} por unidade.` : 'Seu custo não muda com o volume.'} Quanto a sua margem mensal aumenta com a troca? Se diminuir, use o sinal negativo.`,
  resposta: v => v.q2 * (v.m - v.d + v.s) - v.q * v.m, dica: 'Calcule a margem por unidade e a do mês, antes e depois.',
  erros: [[v => v.q2 * (v.m - v.d + v.s), 'Essa é a margem depois da troca. Falta comparar com a de hoje.'], [v => (v.q2 - v.q) * (v.m - v.d + v.s), 'O preço novo vale para todas as unidades, e não só para as que ele compra a mais.'], [v => (v.q2 - v.q) * v.m, 'Você usou a margem antiga. O desconto muda a margem de todas.'], [v => v.q2 * (v.m - v.d - v.s) - v.q * v.m, 'A queda do custo aumenta a margem. Ela se soma.']],
  resolucao: v => { const n = v.m - v.d + v.s, a = v.q * v.m, b = v.q2 * n, r = b - a; return `Hoje: ${v.q} × ${reais(v.m)} = ${reais(a)}. Depois: margem de ${reais(v.p - v.d)} − ${reais(v.c - v.s)} = ${reais(n)}, × ${v.q2.toLocaleString('pt-BR')} = ${reais(b)}. Diferença: <strong>${r < 0 ? '−' : ''}${reais(Math.abs(r))}</strong>. ${r > 0 ? 'A troca compensa, se você conseguir produzir mais e se ele cumprir o volume. Ponha a quantidade no contrato.' : 'O volume maior não paga o desconto. Mais trabalho por menos margem não é uma troca.'}`; },
  principio: 'Desconto por volume só é bom negócio depois da conta. O volume impressiona, e o desconto vale para tudo.' },
{ id: '7.4-O2', oraculo: 1, liga: ['1.3', '7.4'], tipo: 'escolha', comp: 'pessoas', secao: 'mesa',
  enunciado: 'Você quer comprar uma sala e pesquisou: as parecidas saem por cerca de R$ 200 mil. O vendedor abre com R$ 320 mil. Você se pega pensando em oferecer 270. O que aconteceu, e o que fazer?',
  dica: 'De onde veio o 270: da sua pesquisa ou do número dele?',
  ops: [
    { t: 'Nada demais: 270 é um meio-termo entre os dois valores.', d: 'O meio entre um número pesquisado e um número qualquer é meio qualquer.', c: 'Você pagaria R$ 70 mil pela ousadia da primeira frase dele.' },
    { t: 'A âncora puxou você. Volte à pesquisa e parta dos 200.', forte: 1, d: 'O 320 virou o ponto de partida sem trazer nenhuma informação. O antídoto é voltar ao que você sabia antes.', c: 'Você pode dizer: "Vi três vendas perto de 200 mil. O que torna esta diferente?". Se houver uma boa razão, ela aparece. Se não, o 320 perde a força.' },
    { t: 'Ele está mentindo, e você deve encerrar a conversa já.', d: 'Pedir alto não é mentir. E talvez haja um motivo que você não conhece.', c: 'Uma compra possível terminaria antes da primeira pergunta.' },
    { t: 'Responda com 80, para puxar o número para o seu lado.', d: 'Usa a mesma arma, também sem fundamento. Dois absurdos não formam um preço.', c: 'A conversa viraria uma disputa de quem exagera melhor.' }],
  comp_txt: 'A 1.3 mostrou que a âncora age mesmo quando se sabe dela. A 7.4 dá o remédio: anote os seus números antes de ouvir os do outro.',
  principio: 'O primeiro número da conversa não precisa ser o primeiro da sua conta.' },
{ id: '7.4-O3', oraculo: 1, liga: ['3.3', '7.4'], tipo: 'escolha', comp: 'financeiro', secao: 'mesa',
  enunciado: 'Um hotel fora de temporada tem 40 quartos vazios. Uma empresa oferece R$ 90 por diária para 20 pessoas, por três noites. O preço normal é R$ 220. O custo médio por quarto é R$ 130, dos quais R$ 45 são variáveis. O gerente quer recusar: "É menos do que custa". O que você diria?',
  dica: 'O que muda nas contas se os quartos ficarem vazios?',
  ops: [
    { t: 'Que ele tem razão, pois 90 é menos do que 130.', d: 'Dos 130, R$ 85 serão pagos com ou sem os hóspedes. Eles não dependem desta decisão.', c: 'O hotel recusaria R$ 2.700 para proteger uma média.' },
    { t: 'Que aceite, pois qualquer dinheiro é melhor do que nada.', d: 'A conclusão está certa, e o motivo é perigoso. A R$ 40, por exemplo, seria pior do que nada.', c: 'A regra "qualquer dinheiro" um dia aceitaria um preço abaixo do custo variável.' },
    { t: 'Que ofereça 130, o valor em que não ganha nem perde.', d: 'Pode tentar mais do que 90, mas 130 não é o ponto de equilíbrio desta decisão.', c: 'Se a empresa recusar, o hotel terá perdido o grupo por causa do número errado.' },
    { t: 'Que 90 cobre os 45 variáveis, e pode pedir algo em troca.', forte: 1, d: 'Cada diária deixa R$ 45: 20 × 3 × 45 = R$ 2.700 a mais. A alternativa são quartos vazios.', c: 'Dá para trocar: esse preço se fecharem até sexta e jantarem no hotel. E convém deixar claro que é um preço de baixa temporada, para não virar a referência do verão.' }],
  comp_txt: 'A 3.3 mostra qual custo importa na decisão. A 7.4 lembra que aceitar não impede de pedir.',
  principio: 'Seu mínimo em uma negociação é o custo que a decisão muda, não o custo médio.' },
{ id: '7.4-O4', oraculo: 1, liga: ['1.4', '7.4'], tipo: 'escolha', comp: 'pessoas', secao: 'limites',
  enunciado: 'Você compra de uma pequena fornecedora e descobre que ela está com dívidas e aceitaria quase qualquer preço. Seu chefe diz: "É a hora de pedir 40% de desconto". Você sabe que, com isso, ela não paga os próprios funcionários. O que propor?',
  dica: 'Quem arca com os 40%? E o que acontece com você se ela fechar?',
  ops: [
    { t: 'Pedir os 40%, pois negócios são negócios.', d: 'O contrato seria válido, mas apoiado no desespero dela e pago por quem não está na mesa.', c: 'Em dois meses, você poderia ter um ótimo preço e nenhuma fornecedora.' },
    { t: 'Pedir um desconto menor em troca de pagamento adiantado.', forte: 1, d: 'Ela precisa de dinheiro rápido, e isso pode custar pouco a vocês. Os dois ganham algo que vale mais do que o preço.', c: 'Adiantar tem risco, já que ela está endividada. Pagar por entrega, em prazos curtos, limita isso. E vocês mantêm uma fornecedora que lembrará de como foi tratada.' },
    { t: 'Manter o preço e não contar ao chefe o que descobriu.', d: 'Protege a fornecedora escondendo algo de quem confia em você. E há risco para a empresa se ela quebrar.', c: 'Se ela fechasse, seu chefe descobriria que você sabia.' },
    { t: 'Trocar de fornecedora, para não se envolver no problema.', d: 'Evita o dilema e tira dela o cliente de que mais precisa.', c: 'O problema não sumiria. Só deixaria de ser visto por você.' }],
  comp_txt: 'A 1.4 pergunta quem é afetado. A 7.4 mostra que, muitas vezes, existe uma troca melhor do que espremer.',
  principio: 'Poder para impor um preço não é motivo suficiente para impô-lo.' }
]});
Object.assign(CONTEUDO, { glossario: CONTEUDO.glossario.concat([
  ['Atribuição', 'Regra que diz a que anúncio ou canal se deve uma venda. É uma escolha de quem mede, não um fato.'],
  ['Canal de distribuição', 'Caminho entre quem faz e quem usa um produto. Pode ser direto ou passar por intermediários.'],
  ['Conflito de canais', 'Quando dois canais da mesma marca disputam o mesmo cliente e um prejudica o outro.'],
  ['Custo de aquisição de clientes (CAC)', 'Gastos com marketing e vendas divididos pelos clientes novos do período.'],
  ['Funil de vendas', 'Contagem de quantas pessoas passam de cada etapa à seguinte, até a compra.'],
  ['Mapa de percepção', 'Desenho que posiciona concorrentes conforme o que os clientes pensam deles em duas qualidades.'],
  ['Melhor alternativa', 'O que você fará se não houver acordo. Serve de régua para aceitar ou recusar uma proposta.'],
  ['Mix de marketing', 'Conjunto de decisões sobre produto, preço, canal e comunicação, que precisam combinar entre si.'],
  ['Posicionamento', 'Lugar que uma oferta ocupa na cabeça do cliente, em comparação com as outras opções.'],
  ['Publicidade enganosa', 'A que é falsa ou leva o consumidor ao erro, inclusive por esconder algo essencial. É proibida no Brasil.'],
  ['Retenção', 'Parte dos clientes que continua de um período para o outro.'],
  ['Taxa de cancelamento', 'Parte dos clientes que vai embora em um período.'],
  ['Taxa de conversão', 'Parte das pessoas que passa de uma etapa do funil à próxima.'],
  ['Valor do cliente (LTV)', 'Margem que um cliente deixa durante todo o tempo em que fica.'],
  ['Zona de acordo', 'Faixa entre o mínimo que um lado aceita e o máximo que o outro oferece.']
]).sort((a, b) => a[0].localeCompare(b[0], 'pt-BR')) });
