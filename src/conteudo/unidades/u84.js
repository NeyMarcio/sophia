CONTEUDO.unidades.push({
id: '8.4', titulo: 'Qualidade e causa-raiz', modulo: 8, revisado: '24/12/2026',
objetivos: ['Definir qualidade a partir do que foi prometido e do que o cliente precisa.', 'Distinguir a variação normal de um sinal de que algo mudou.', 'Investigar um defeito até uma causa que se possa corrigir.'],
abertura: {
  enunciado: 'Uma confecção faz 4 mil camisas por mês. Neste mês, 240 voltaram com o botão solto. O gerente diz: "Foi a costureira nova, que é desatenta". O que você faria primeiro?',
  ops: [
    { t: 'Conversar com a costureira nova e reforçar o treinamento.', r: 'Pode ser um cuidado justo, se ela tiver algo a ver com isso. A demonstração mostra que a taxa de defeitos dela é igual à das outras.' },
    { t: 'Conferir cada camisa antes de enviar.', r: 'Protege o cliente enquanto não se acha a causa, e isso tem valor. Mas, sozinho, transforma o defeito em um custo permanente.' },
    { t: 'Separar os defeitos por pessoa, máquina, material e dia.', r: 'É o que transforma uma opinião em uma pergunta que os dados respondem. A resposta não estava em nenhuma pessoa.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Alguém errou. Será que a pergunta certa é "quem"?</p><!--ABERTURA-->` },
{ id: 'qualidade', t: 'Qualidade para quem?', h: `
<p>Uma caneta de R$ 2 e uma de R$ 2 mil podem ter, as duas, ótima qualidade. <strong>Qualidade</strong> não é luxo. É cumprir, todas as vezes, o que foi prometido a quem vai usar. A caneta barata que sempre escreve tem mais qualidade do que a cara que vaza.</p>
<p>Disso saem duas perguntas: o que o cliente precisa que aconteça? E em quantas vezes acontece?</p>
<h3>Quatro lugares em que se paga</h3>
<table><thead><tr><th>Custo</th><th>Exemplo</th></tr></thead><tbody>
<tr><td>Prevenir</td><td>Treinar, escolher o fornecedor, melhorar o projeto</td></tr>
<tr><td>Verificar</td><td>Inspecionar, testar, medir</td></tr>
<tr><td>Corrigir dentro de casa</td><td>Refazer, jogar fora</td></tr>
<tr><td>Corrigir na mão do cliente</td><td>Trocar, indenizar, perder a confiança</td></tr></tbody></table>
<p>Em geral, quanto mais tarde o defeito é descoberto, mais caro ele fica. Um botão mal pregado custa centavos na mesa de costura e um cliente na festa.</p>
<h3>Inspeção não cria qualidade</h3>
<p>Inspecionar separa o bom do ruim, <strong>depois</strong> que o ruim foi feito. E inspetores também falham, sobretudo em tarefas repetidas. A inspeção ajuda a proteger e a aprender. Quem melhora a qualidade é a mudança no processo.</p>` },
{ id: 'variacao', t: 'Nem todo dia ruim é um sinal', h: `
<p>Nenhum processo dá exatamente o mesmo resultado duas vezes. Nos anos 1920, Walter Shewhart separou dois tipos de variação:</p>
<table><thead><tr><th>Tipo</th><th>De onde vem</th><th>O que fazer</th></tr></thead><tbody>
<tr><td><strong>Causa comum</strong></td><td>Muitas pequenas coisas, sempre presentes</td><td>Mudar o processo todo</td></tr>
<tr><td><strong>Causa especial</strong></td><td>Algo específico, que não estava ali antes</td><td>Encontrar e tratar aquilo</td></tr></tbody></table>
<p>Se uma padaria queima de 3 a 9 pães por dia há um ano, os 8 de hoje não têm nada de especial. Procurar o culpado de hoje é perder tempo. Se amanhã forem 40, algo aconteceu.</p>
<h3>Dois erros opostos</h3>
<ul>
<li><strong>Reagir a tudo:</strong> mudar a receita a cada dia ruim. As mudanças criam mais variação do que havia.</li>
<li><strong>Não reagir a nada:</strong> chamar de azar o que já mudou.</li></ul>
<p>Um gráfico simples ajuda: anote o resultado de cada dia, marque a média e a faixa em que ele costuma ficar. É a ideia da <strong>carta de controle</strong>. Pontos dentro da faixa pedem melhoria do processo. Pontos fora pedem investigação do dia.</p>
<p class="pense"><strong>Pense:</strong> quando foi a última vez que você viu alguém ser elogiado ou cobrado por uma oscilação normal?</p>` },
{ id: 'causa', t: 'Do sintoma à causa', h: `
<h3>1. Separe antes de explicar</h3>
<p>Divida os defeitos por pessoa, máquina, material, horário e lugar. Se a taxa é igual em todos os grupos, a causa não está ali. Se salta em um deles, você achou onde procurar. Compare sempre <strong>taxas</strong>, não quantidades: quem produz mais erra mais em número.</p>
<h3>2. Comece pelos poucos que pesam</h3>
<p>Conte os tipos de defeito e coloque-os em ordem. Muitas vezes, poucos tipos respondem pela maior parte. É o gráfico de Pareto. Só não esqueça a gravidade: um defeito raro que machuca vem antes de um comum que incomoda.</p>
<h3>3. Pergunte por quê, com prova</h3>
<p>Repita a pergunta até chegar a algo que você possa mudar. Em cada passo, verifique. "Por quê?" sem conferir é só uma cadeia de palpites. Para não ficar em uma só linha de pensamento, desenhe um <strong>diagrama de Ishikawa</strong>, ou espinha de peixe, com ramos para pessoas, método, máquina, material, medida e ambiente.</p>
<h3>4. Desconfie de "falha humana"</h3>
<p>O psicólogo James Reason comparou dois modos de ver um erro. Um culpa a pessoa: distraída, descuidada. O outro pergunta pelo <strong>sistema</strong>: por que foi tão fácil errar, e por que nada segurou o erro? Pessoas vão falhar, mesmo as melhores. "Tenha mais atenção" não é uma correção.</p>
<h3>5. Torne o erro difícil</h3>
<p>Prefira mudanças que não dependam da memória. A tomada que só encaixa de um lado, o carro que apita com o farol aceso, o formulário que não aceita uma data impossível. São <strong>dispositivos à prova de erro</strong>.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>A confecção separou as 4 mil camisas do mês de dois modos. Os números foram criados para o exemplo.</p>
<table><thead><tr><th>Por costureira</th><th>Camisas</th><th>Defeitos</th><th>Taxa</th></tr></thead><tbody>
<tr><td>Ana</td><td>1.000</td><td>62</td><td>6,2%</td></tr>
<tr><td>Bia</td><td>1.000</td><td>58</td><td>5,8%</td></tr>
<tr><td>Célia</td><td>1.000</td><td>61</td><td>6,1%</td></tr>
<tr><td>Duda (nova)</td><td>1.000</td><td>59</td><td>5,9%</td></tr></tbody></table>
<table><thead><tr><th>Por lote de linha</th><th>Camisas</th><th>Defeitos</th><th>Taxa</th></tr></thead><tbody>
<tr><td>Linha antiga</td><td>3.000</td><td>50</td><td>1,7%</td></tr>
<tr><td>Linha nova</td><td>1.000</td><td>190</td><td><strong>19%</strong></td></tr></tbody></table>
<figure><svg viewBox="0 0 520 290" class="graf" role="img" aria-label="Taxa de defeitos: Ana 6,2%, Bia 5,8%, Célia 6,1%, Duda 5,9%; linha antiga 1,7%, linha nova 19%.">
<path class="eixo" d="M130 10V270"/><path class="l1" style="stroke-width:20" d="M130 28H229M130 64H223M130 100H228M130 136H224M130 208H157"/><path class="l2" style="stroke-width:20" d="M130 244H434"/>
<text x="122" y="33" text-anchor="end">Ana</text><text x="122" y="69" text-anchor="end">Bia</text><text x="122" y="105" text-anchor="end">Célia</text><text x="122" y="141" text-anchor="end">Duda</text><text x="122" y="213" text-anchor="end">Linha antiga</text><text x="122" y="249" text-anchor="end">Linha nova</text>
<text x="237" y="33">6,2%</text><text x="231" y="69">5,8%</text><text x="236" y="105">6,1%</text><text x="232" y="141">5,9%</text><text x="165" y="213">1,7%</text><text class="t2" x="442" y="249">19%</text></svg><figcaption>Entre as pessoas, quase nenhuma diferença. Entre as linhas, onze vezes.</figcaption></figure>
<p>Seguindo os porquês, com uma verificação em cada um:</p>
<ol>
<li>Por que o botão solta? O ponto se abre. <em>Visto em 20 camisas.</em></li>
<li>Por que se abre? A linha escorrega. <em>Testado puxando os dois tipos.</em></li>
<li>Por que escorrega? É mais fina do que a antiga. <em>Medida.</em></li>
<li>Por que se comprou uma mais fina? Estava mais barata, e a compradora não sabia da diferença. <em>Perguntado a ela.</em></li>
<li>Por que não sabia? O pedido diz só "linha branca". Não há uma especificação.</li></ol>
<h3>O raciocínio</h3>
<ol>
<li><strong>O que teria acontecido com o palpite do gerente?</strong> Duda receberia uma advertência, e os botões continuariam a cair, na mesa de todas.</li>
<li><strong>Quanto custou a economia?</strong> A linha nova poupava R$ 400 por mês. As 240 trocas custaram R$ 25 cada: R$ 6.000.</li>
<li><strong>Qual é a correção?</strong> Voltar à linha antiga resolve este caso. Escrever a espessura no pedido evita os próximos.</li>
<li><strong>Por que não parar em "a linha é fina"?</strong> Porque, no mês seguinte, o mesmo buraco no processo compraria um botão ruim.</li>
<li><strong>O que ainda falta?</strong> Os 1,7% da linha antiga. Esse é o nível normal do processo. Reduzi-lo pede outra investigação, sem pressa e sem culpados.</li></ol>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Raramente há uma causa só.</strong> Falhas graves costumam juntar várias, cada uma pequena.</li>
<li><strong>Os "cinco" porquês são um costume.</strong> Pare quando chegar a algo que possa mudar e verificar, sejam três ou sete.</li>
<li><strong>Olhar para o sistema não elimina a responsabilidade.</strong> Quem age de má-fé ou ignora uma regra clara é outro caso.</li>
<li><strong>Zero defeito tem um preço.</strong> Vale para aviões e remédios. Para guardanapos, talvez não.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Escolher a causa antes de olhar os dados.</li>
<li>Comparar quantidades em vez de taxas.</li>
<li>Terminar a investigação em "falta de atenção".</li>
<li>Corrigir o caso e não o que o permitiu.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: o que é qualidade? Como tratar um resultado ruim que está dentro da faixa normal? O que torna uma correção duradoura?</p>
<details><summary>Conferir</summary><ul>
<li>Cumprir, todas as vezes, o que foi prometido a quem vai usar.</li>
<li>Melhorando o processo todo, em vez de procurar o culpado daquele dia.</li>
<li>Mudar o que permitiu o erro, de um modo que não dependa da memória de ninguém.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Vieses (1.3) e estatística (2.4):</strong> a hipótese que convence e o acaso que imita um sinal.</li>
<li><strong>Cultura (9.2):</strong> por que em alguns lugares ninguém conta que errou.</li>
<li><strong>Diagnóstico (10.3):</strong> a mesma investigação, para qualquer problema.</li></ul>
<h3>Para aprofundar</h3>
<ul>
<li>ABBAS, Azim; GOOSHEH, Seyed (org.). <em>Fundamentals of Operations Management</em>. Fanshawe College Pressbooks, 2024. O capítulo 6 trata de qualidade e das ferramentas. Gratuito, em inglês.</li>
<li>REASON, James. Human error: models and management. <em>BMJ</em>, v. 320, n. 7237, p. 768-770, 2000. Gratuito, em inglês.</li>
<li>ASQ. <em>Quality Resources</em>. Explicações de cada ferramenta, no site da associação, em inglês.</li></ul>` }
],
exercicios: [
{ id: '8.4-01', tipo: 'escolha', comp: 'operacoes', secao: 'qualidade',
  enunciado: 'Um hotel simples, de R$ 120 a diária, promete cama limpa, chuveiro quente e silêncio. As notas caíram. Um hóspede escreve: "O chuveiro esfriou duas vezes". Outro: "Não tem academia". O que melhorar primeiro?',
  dica: 'Qual das duas queixas é sobre algo prometido?',
  ops: [
    { t: 'A academia, que tornaria o hotel mais completo.', d: 'Nunca foi prometida. Quem quer academia escolhe e paga por outro hotel.', c: 'A diária subiria, e o chuveiro continuaria a esfriar.' },
    { t: 'As duas coisas, pois a opinião de todo cliente importa.', d: 'Importa ouvir todas. Mas não têm o mesmo peso.', c: 'O dinheiro seria dividido, e o banho, morno.' },
    { t: 'O chuveiro, pois falha no que o hotel promete a todos.', forte: 1, d: 'Qualidade é cumprir a promessa todas as vezes. Uma cama limpa e um banho quente sempre valem mais do que uma esteira.', c: 'Vale contar em quantos quartos e em que horários esfria. Pode ser um aquecedor pequeno para as 7h da manhã.' },
    { t: 'O texto do anúncio, para avisar que não há academia.', d: 'É barato e útil. Mas não aquece a água.', c: 'As expectativas ficariam certas, e o banho, errado.' }],
  comp_txt: 'Uma queixa pede outro hotel. A outra pede que este seja o que disse ser.',
  principio: 'Primeiro cumpra sempre o prometido. Depois pense em prometer mais.' },
{ id: '8.4-02', tipo: 'escolha', comp: 'analise', secao: 'variacao',
  enunciado: 'Uma equipe de suporte resolve de 40 a 60 casos por semana há um ano. Na última, resolveu 42. O diretor marcou uma reunião de emergência "para entender a queda". O que você diria?',
  dica: 'O número de 42 está fora do que costuma acontecer?',
  ops: [
    { t: 'Que 42 está na faixa normal, e a reunião procura um fantasma.', forte: 1, d: 'Não há nada de especial para encontrar. Mas quem procura uma explicação sempre encontra uma, e age com base nela.', c: 'Se 50 por semana é pouco, a conversa deve ser sobre o processo, e não sobre a semana passada.' },
    { t: 'Que a reunião é boa, pois toda queda deve ser explicada.', d: 'Explicar o acaso produz histórias convincentes e mudanças inúteis.', c: 'Na semana seguinte viriam 55, e todos achariam que a reunião funcionou.' },
    { t: 'Que a equipe precisa de uma meta mínima de 50 por semana.', d: 'Metade das semanas ficaria abaixo por simples variação.', c: 'A equipe aprenderia a dividir um caso em dois.' },
    { t: 'Que é melhor esperar mais um ano para ter dados suficientes.', d: 'Um ano de semanas já mostra bem a faixa. O dado que falta não é esse.', c: 'Se algo mudasse de verdade amanhã, ninguém reagiria.' }],
  comp_txt: 'O diretor viu uma queda. O histórico vê mais uma terça-feira.',
  principio: 'Antes de explicar um número, veja se ele precisa de explicação.' },
{ id: '8.4-03', tipo: 'calculo', comp: 'operacoes', secao: 'qualidade', unidade_resp: '%', rotulo: 'Sua resposta, em % (só o número)',
  gera() { const s = [80, 90, 95]; return { a: s[sorteia(0, 2)], b: s[sorteia(0, 2)], c: s[sorteia(0, 1)] }; },
  enunciado: v => `Um pedido passa por três etapas. A separação acerta ${v.a}% das vezes, a embalagem, ${v.b}%, e a entrega, ${v.c}%. Um erro em uma etapa não influencia as outras. Que porcentagem dos pedidos chega sem nenhum erro? Se precisar, arredonde para duas casas.`,
  resposta: v => Math.round(v.a * v.b * v.c / 100) / 100, dica: 'De cada 100 pedidos, quantos passam bem pela primeira etapa? E, destes, pela segunda?',
  erros: [[v => Math.round((v.a + v.b + v.c) / 3 * 100) / 100, 'A média não serve: o pedido precisa passar bem pelas três.'], [v => Math.min(v.a, v.b, v.c), 'As etapas melhores também erram, e os erros se acumulam.'], [v => v.a + v.b + v.c - 200, 'Você somou os erros. Alguns pedidos errariam em duas etapas e foram contados duas vezes.'], [v => Math.round(v.a * v.b) / 100, 'Faltou a última etapa.']],
  resolucao: v => { const r = Math.round(v.a * v.b * v.c / 100) / 100, f = x => (x / 100).toLocaleString('pt-BR'); return `${f(v.a)} × ${f(v.b)} × ${f(v.c)} = <strong>${r.toLocaleString('pt-BR')}%</strong>. Cada setor pode mostrar um bom número no próprio relatório. O cliente recebe o produto dos três. Com dez etapas de 95%, só uns 60% dos pedidos chegariam perfeitos.`; },
  principio: 'O cliente não vê a sua melhor etapa. Vê a multiplicação de todas.' },
{ id: '8.4-04', tipo: 'escolha', comp: 'analise', secao: 'causa',
  enunciado: 'Uma transportadora quer reduzir acidentes. O motorista Ivo teve 6 no ano. Os outros, 1 ou 2. O gerente quer afastá-lo. Ivo dirige 9 mil km por mês, à noite, na serra. Os outros fazem 2 mil km, na cidade. O que verificar?',
  dica: 'Seis em quantos quilômetros, e em que condições?',
  ops: [
    { t: 'Se Ivo tem algum problema de saúde ou de visão.', d: 'Pode valer para todos os motoristas. Aqui, já supõe que a causa está nele.', c: 'O exame daria normal, e a serra continuaria escura.' },
    { t: 'A taxa por quilômetro e quantos acidentes há naquela rota.', forte: 1, d: 'Ele roda 4,5 vezes mais: 6 em 108 mil km é parecido com 1,3 em 24 mil. E a rota pode explicar o resto.', c: 'Se outros motoristas naquela estrada tiveram taxas iguais, afastar Ivo só mudaria o nome no próximo registro. Freios, horários e descanso podem ser o caminho.' },
    { t: 'Se os outros motoristas também o consideram imprudente.', d: 'Opiniões depois do fato costumam confirmar o que o gerente já disse.', c: 'Alguém lembraria de uma ultrapassagem, e o caso estaria fechado.' },
    { t: 'Nada: seis acidentes é muito, e a segurança vem primeiro.', d: 'A segurança vem primeiro, e por isso é preciso acertar a causa.', c: 'O próximo motorista assumiria a mesma rota, com a mesma chance.' }],
  comp_txt: 'Seis contra um parece uma sentença. Por quilômetro, quase empata.',
  principio: 'Antes de comparar pessoas, compare o que cada uma enfrentou.' },
{ id: '8.4-05', tipo: 'escolha', comp: 'pessoas', secao: 'causa',
  enunciado: 'Uma enfermeira quase aplicou o remédio errado. Os dois frascos são do mesmo tamanho, com rótulos azuis parecidos, e ficam lado a lado. O relatório conclui: "Falha humana. Funcionária orientada a ter mais atenção". Qual conclusão protegeria mais os pacientes?',
  dica: 'O que impediria a próxima pessoa, cansada, às 3h da manhã?',
  ops: [
    { t: 'Afastar a enfermeira até ela fazer um novo treinamento.', d: 'Ela provavelmente é, hoje, a pessoa mais atenta a esses frascos. O risco continua para as outras.', c: 'Os frascos ficariam lado a lado, e a próxima quase falha não seria contada.' },
    { t: 'Colar um cartaz: "Confira sempre o rótulo antes de aplicar".', d: 'Todos concordam com o cartaz e deixam de vê-lo em uma semana.', c: 'A segurança dependeria da memória de quem está mais cansado.' },
    { t: 'Exigir que cada funcionário assine um termo de compromisso.', d: 'Distribui a culpa com antecedência. Não muda o que facilita o erro.', c: 'O hospital teria papéis para se defender e pacientes no mesmo risco.' },
    { t: 'Separar os frascos e usar rótulos de formato e cor diferentes.', forte: 1, d: 'Torna a troca difícil para qualquer pessoa, em qualquer noite.', c: 'E agradecer a enfermeira por ter contado: uma quase falha relatada é um acidente que se pode evitar. Vale procurar outros pares de frascos parecidos.' }],
  comp_txt: 'Três respostas pedem mais de quem já dava o que podia. Uma muda a prateleira.',
  principio: 'Se a correção depende de atenção, o erro só está esperando a distração.' },
{ id: '8.4-06', tipo: 'ordem', comp: 'operacoes', secao: 'causa',
  enunciado: 'Clientes de uma padaria reclamam de bolos solados. Coloque os passos da investigação na ordem mais sensata.',
  dica: 'Proteja quem compra, descubra onde, depois por quê, e só então mude.',
  itens: [['Separar os bolos com defeito e avisar quem comprou.', 'O cliente não deve pagar pela investigação.'], ['Descrever o defeito e quando começou.', '"Solado no centro, desde segunda" já elimina muitas hipóteses.'], ['Comparar taxas por forno, massa, horário e pessoa.', 'Mostra onde procurar e, tão importante quanto, onde não.'], ['Perguntar por quê até uma causa que se possa testar.', 'Faça o defeito aparecer e sumir de propósito.'], ['Mudar o que permitiu o erro e acompanhar a taxa.', 'Se ela não cair, a causa era outra.']],
  principio: 'Proteja, descreva, separe, teste a causa e confirme o efeito.' },
{ id: '8.4-07', tipo: 'calculo', comp: 'financeiro', secao: 'qualidade',
  gera() { const p = sorteia(4, 8), q = sorteia(1, 2); return { n: sorteia(2, 10) * 500, p, q, f: sorteia(2, 8) * 10, c: sorteia(2, 8) * 200 }; },
  enunciado: v => `Uma fábrica vende ${v.n.toLocaleString('pt-BR')} lanternas por mês, e ${v.p}% voltam com defeito. Cada troca custa ${reais(v.f)}. Uma mudança no processo custa ${reais(v.c)} por mês e baixa a taxa para ${v.q}%. Quanto a fábrica ganha por mês com a mudança? Se perder, use o sinal negativo.`,
  resposta: v => v.n * (v.p - v.q) / 100 * v.f - v.c, dica: 'Quantas trocas deixam de acontecer? Quanto isso poupa, já pago o custo da mudança?',
  erros: [[v => v.n * (v.p - v.q) / 100 * v.f, 'Faltou descontar o custo da mudança.'], [v => v.n * v.p / 100 * v.f - v.c, 'Você supôs que todos os defeitos acabam. Uma parte continua.'], [v => v.n * v.q / 100 * v.f, 'Esse é o custo das trocas que continuam.'], [v => v.n * v.q / 100 * v.f - v.c, 'Você usou os defeitos que ficam, e não os que deixam de acontecer.']],
  resolucao: v => { const e = v.n * (v.p - v.q) / 100, g = e * v.f, r = g - v.c; return `Trocas evitadas: ${v.p - v.q}% de ${v.n.toLocaleString('pt-BR')} = ${e}. Economia: ${e} × ${reais(v.f)} = ${reais(g)}. Menos ${reais(v.c)}: <strong>${r < 0 ? '−' : ''}${reais(Math.abs(r))}</strong>. ${r > 0 ? 'E ainda falta contar os clientes que desistiriam sem reclamar.' : 'Pela conta das trocas, não compensa. Falta estimar os clientes que desistem sem reclamar, que podem mudar o resultado.'}`; },
  principio: 'Prevenir tem um custo visível. O defeito tem um custo espalhado. Junte-o antes de comparar.' },
{ id: '8.4-08', tipo: 'escolha', comp: 'analise', secao: 'causa',
  enunciado: 'Uma equipe fez os cinco porquês para um atraso: "O sistema caiu. Por quê? O servidor esquentou. Por quê? O ar parou. Por quê? Faltou manutenção. Por quê? Falta cultura de prevenção. Por quê? As pessoas não se importam". Qual é a melhor crítica?',
  dica: 'Em que ponto eles pararam de verificar?',
  ops: [
    { t: 'Faltaram perguntas: seriam precisos pelo menos sete porquês.', d: 'O problema não é a quantidade. Os dois últimos já saíram do que se pode conferir.', c: 'A equipe chegaria à natureza humana e, talvez, à origem do universo.' },
    { t: 'O método não funciona e deveria ser trocado por um software.', d: 'Funciona quando cada resposta é verificada. Um software receberia os mesmos palpites.', c: 'As opiniões ficariam registradas com data e hora.' },
    { t: 'Está correta, pois chegou à causa mais profunda de todas.', d: 'É profunda, vaga e não pode ser testada nem corrigida na segunda-feira.', c: 'O relatório pediria "mais comprometimento", e o ar pararia de novo.' },
    { t: 'Trocaram fatos por julgamentos. Deviam parar na manutenção.', forte: 1, d: 'Até ali, tudo se confere. Dali em diante, a pergunta útil é: quem deveria fazer, e o que falhou no aviso?', c: 'Uma data no calendário, um responsável e um sensor de temperatura custam pouco. "Mudar a cultura" pode vir depois, com exemplos como esse.' }],
  comp_txt: 'O método desce por fatos. Eles desceram até uma opinião sobre os colegas.',
  principio: 'Pare de perguntar quando chegar a algo que você possa mudar e conferir.' },
{ id: '8.4-09', tipo: 'escolha', comp: 'operacoes', secao: 'qualidade',
  enunciado: 'Uma gráfica tem 2% de livros com páginas trocadas. Um inspetor confere todos antes do envio e acha a maior parte. A diretora propõe um segundo inspetor, "para chegar a zero". Qual é a melhor resposta?',
  dica: 'O que o segundo inspetor muda na produção dos 2%?',
  ops: [
    { t: 'Aceitar, pois dois pares de olhos veem mais do que um.', d: 'Veem um pouco mais. Também é comum cada um relaxar, contando com o outro.', c: 'A gráfica pagaria dois salários para sempre, e os 2% continuariam a nascer.' },
    { t: 'Dispensar também o primeiro e confiar na equipe.', d: 'Sem corrigir a causa, os defeitos chegariam todos ao leitor.', c: 'A confiança seria bonita, e as devoluções, muitas.' },
    { t: 'Investir em descobrir por que as páginas se trocam.', forte: 1, d: 'Os inspetores separam o defeito já pago. A causa, uma vez corrigida, deixa de produzi-lo.', c: 'Uma marca na lombada, em diagonal, faria a troca saltar aos olhos na própria montagem. Até lá, o primeiro inspetor continua a proteger o leitor.' },
    { t: 'Aceitar os 2%, pois nenhum processo do mundo é perfeito.', d: 'Nenhum é. Mas nada indica que este já esteja no seu melhor.', c: 'Um problema talvez fácil ganharia o nome de destino.' }],
  comp_txt: 'Mais inspeção melhora a peneira. A diretora quer menos pedras.',
  principio: 'Inspecione para proteger e aprender. Para melhorar, mude o processo.' },
{ id: '8.4-10', tipo: 'escrita', comp: 'analise', secao: 'causa',
  enunciado: 'Escolha um problema que se repete na sua vida ou no seu trabalho. Descreva-o com precisão, liste possíveis causas em pelo menos três ramos, siga uma delas com porquês que você possa verificar e proponha uma correção que não dependa de atenção.',
  referencia: 'Exemplo: chego atrasado à aula de quinta, umas três vezes por mês, de 10 a 20 minutos. Só às quintas. Ramos: método (não separo o material na véspera), ambiente (feira na rua às quintas), material (chave que some), pessoa (durmo tarde na quarta). Comparei: nas segundas também durmo tarde e não atraso. A feira só existe às quintas. Por que a feira atrasa? O ônibus faz um desvio. Verifiquei no aplicativo: leva 14 minutos a mais. Por que isso me pega? Meu despertador é igual todos os dias. Correção: um alarme só de quinta, 20 minutos antes, já repetido para o semestre inteiro. Não preciso lembrar de nada. Se eu continuar atrasando, a causa era outra, e volto aos ramos.',
  criterios: ['Descreveu o problema com frequência e situação.', 'Considerou causas em mais de um ramo.', 'Comparou situações para eliminar hipóteses.', 'Verificou os porquês em vez de só imaginar.', 'Propôs uma correção que não depende de lembrar.'],
  principio: 'Uma boa correção continua a funcionar no dia em que você está cansado.' },
{ id: '8.4-O1', oraculo: 1, tipo: 'calculo', comp: 'operacoes', secao: 'qualidade', unidade_resp: 'peças', rotulo: 'Sua resposta, em número de peças',
  gera() { return { n: sorteia(2, 10) * 1000, p: [2, 4, 5][sorteia(0, 2)], d: [50, 80, 90][sorteia(0, 2)] }; },
  enunciado: v => `Uma fábrica produz ${v.n.toLocaleString('pt-BR')} peças, e ${v.p}% têm um defeito. Dois inspetores examinam todas, um depois do outro. Cada um encontra ${v.d}% dos defeitos que passam por ele, sem saber do trabalho do outro. As peças ruins encontradas são retiradas. Quantas peças com defeito chegam ao cliente?`,
  resposta: v => Math.round(v.n * v.p / 100 * (100 - v.d) * (100 - v.d) / 100) / 100, dica: 'Quantas passam pelo primeiro? Quantas destas passam pelo segundo?',
  erros: [[v => v.n * v.p * (100 - v.d) / 10000, 'Essas são as que passam pelo primeiro. O segundo ainda retira uma parte.'], [v => 0, 'Dois inspetores não encontram tudo. Cada um deixa passar uma parte.'], [v => v.n * v.p / 100, 'Essas são as peças defeituosas produzidas.'], [v => v.n * v.p * v.d * v.d / 1000000, 'Você calculou com a parte encontrada. Use a parte que cada um deixa passar.']],
  resolucao: v => { const a = v.n * v.p / 100, b = a * (100 - v.d) / 100, c = Math.round(b * (100 - v.d)) / 100; return `Com defeito: ${a}. Passam pelo primeiro: ${100 - v.d}% = ${b.toLocaleString('pt-BR')}. Passam pelo segundo: ${100 - v.d}% destas = <strong>${c.toLocaleString('pt-BR')}</strong>. É o melhor caso. Na vida real, os dois tendem a não ver os mesmos defeitos difíceis, e cada um confia um pouco no outro.`; },
  principio: 'Duas barreiras só valem por duas quando não falham pelo mesmo motivo.' },
{ id: '8.4-O2', oraculo: 1, liga: ['2.4', '8.4'], tipo: 'escolha', comp: 'analise', secao: 'variacao',
  enunciado: 'Toda vez que uma fábrica tem um mês muito ruim de defeitos, o diretor faz um discurso duro. No mês seguinte, quase sempre melhora. Depois de meses ótimos, ele elogia, e o seguinte costuma piorar. Ele conclui: "Bronca funciona, elogio estraga". O que explica isso?',
  dica: 'O que costuma vir depois de um mês extremo, com ou sem discurso?',
  ops: [
    { t: 'As pessoas se acomodam quando são elogiadas demais.', d: 'Pode ocorrer com alguém. Mas o padrão apareceria mesmo que o diretor ficasse calado.', c: 'A fábrica teria um diretor cada vez mais duro e os mesmos defeitos.' },
    { t: 'O medo aumenta a atenção, e a atenção reduz os defeitos.', d: 'Às vezes, por alguns dias. O medo também faz esconder os defeitos.', c: 'Os números melhorariam no relatório antes de melhorar na fábrica.' },
    { t: 'Meses extremos tendem a ser seguidos por meses comuns.', forte: 1, d: 'É a regressão à média. O discurso chega na hora em que a melhora já viria.', c: 'Um teste: em alguns meses ruins, não dizer nada. Se melhorar igual, o discurso era só barulho. O que muda a média é o processo.' },
    { t: 'O diretor deveria elogiar em público e cobrar em particular.', d: 'É um bom conselho de convivência. Não explica o padrão dos números.', c: 'O tom melhoraria, e a conclusão errada continuaria de pé.' }],
  comp_txt: 'A 2.4 deu nome ao fenômeno. A 8.4 mostra quem leva a fama por ele.',
  principio: 'Quem só age nos extremos sempre parece ter resolvido alguma coisa.' },
{ id: '8.4-O3', oraculo: 1, liga: ['1.4', '8.4'], tipo: 'escolha', comp: 'pessoas', secao: 'causa',
  enunciado: 'Uma fábrica de brinquedos descobre que uma peça pequena pode se soltar. Nenhuma criança se feriu, e 8 mil unidades já foram vendidas. A causa foi achada e corrigida na linha. O gerente diz: "Problema resolvido. Avisar agora só assustaria". O que falta?',
  dica: 'A correção na linha protege quem já tem o brinquedo em casa?',
  ops: [
    { t: 'Nada: a causa-raiz foi corrigida, e o próximo lote é seguro.', d: 'O próximo lote, sim. As 8 mil unidades continuam nas mãos de crianças.', c: 'A fábrica esperaria pelo primeiro acidente para contar o que já sabia.' },
    { t: 'Acompanhar as reclamações e agir se alguma criança se ferir.', d: 'Transforma uma criança em detector de defeito.', c: 'O aviso viria, com atraso e com um nome.' },
    { t: 'Oferecer um desconto na próxima compra a quem tem o brinquedo.', d: 'Agrada sem dizer por quê. O risco ficaria em casa, com um cupom ao lado.', c: 'Alguém ligaria os fatos, e a fábrica teria de explicar o silêncio.' },
    { t: 'Avisar as famílias, recolher as peças e consertar ou devolver.', forte: 1, d: 'Corrigir a causa cuida do futuro. As pessoas que já compraram também precisam ser protegidas, e logo.', c: 'O Código de Defesa do Consumidor obriga a comunicar logo às autoridades e aos consumidores um risco descoberto depois da venda. A orientação de um advogado ajuda no modo, não na dúvida entre avisar ou não.' }],
  comp_txt: 'A 8.4 encontra e corrige a causa. A 1.4 lembra de quem já saiu da loja com o problema.',
  principio: 'O problema só está resolvido quando ninguém mais corre o risco.' },
{ id: '8.4-O4', oraculo: 1, liga: ['8.1', '8.4'], tipo: 'escolha', comp: 'operacoes', secao: 'causa',
  enunciado: 'Depois de cada erro grave, um cartório criou uma nova conferência. Hoje, um documento passa por sete, leva 20 dias, e os erros não diminuíram. Um funcionário comenta: "Alguém depois de mim vai ver". Qual é o melhor diagnóstico?',
  dica: 'As sete conferências são sete barreiras de verdade?',
  ops: [
    { t: 'Faltam pessoas para que as conferências sejam feitas com calma.', d: 'Com mais gente, haveria mais calma e a mesma frase: "alguém depois de mim vai ver".', c: 'O cartório ficaria mais caro, com os mesmos 20 dias.' },
    { t: 'As conferências se enfraquecem entre si e escondem as causas.', forte: 1, d: 'Cada uma confia nas outras. E criar uma conferência deu a sensação de resolver, sem tocar no que gera o erro.', c: 'Olhar os últimos 50 erros e corrigir as duas ou três causas mais comuns permitiria manter uma conferência boa e acabar com seis ruins. O prazo cairia junto.' },
    { t: 'O funcionário é o problema e deveria ser responsabilizado.', d: 'Ele descreveu com honestidade o que o sistema ensina a todos.', c: 'Ninguém mais contaria o que pensa, e as sete assinaturas continuariam.' },
    { t: 'Falta uma oitava conferência, feita por alguém de fora.', d: 'Repetiria a receita que já falhou sete vezes.', c: 'O prazo iria a 23 dias, e o próximo erro criaria a nona.' }],
  comp_txt: 'A 8.1 vê sete esperas. A 8.4 vê sete barreiras que são uma só, e fraca.',
  principio: 'Uma barreira em que alguém confia vale mais do que sete em que todos se apoiam.' }
]});
Object.assign(CONTEUDO, { glossario: CONTEUDO.glossario.concat([
  ['Capacidade', 'Quanto uma etapa ou empresa consegue fazer em um período.'],
  ['Carta de controle', 'Gráfico que mostra resultados ao longo do tempo e a faixa em que costumam variar.'],
  ['Causa comum e causa especial', 'A comum vem de muitas pequenas coisas sempre presentes. A especial, de algo específico que mudou.'],
  ['Curva ABC', 'Separação dos itens de estoque conforme o valor que vendem, para dar mais atenção aos poucos que mais pesam.'],
  ['Diagrama de Ishikawa', 'Desenho em forma de espinha de peixe que organiza as causas possíveis de um problema.'],
  ['Dispositivo à prova de erro', 'Mudança que torna um erro difícil ou impossível, sem depender da atenção de ninguém.'],
  ['Efeito chicote', 'Aumento das oscilações dos pedidos à medida que se sobe na cadeia, da loja à fábrica.'],
  ['Estoque de segurança', 'Reserva para cobrir vendas acima da média ou entregas atrasadas.'],
  ['Gargalo', 'Etapa de menor capacidade, que limita o resultado de todo o processo.'],
  ['Lei de Little', 'Em um processo estável, itens em andamento = chegada por dia × dias no processo.'],
  ['Lote econômico', 'Tamanho de pedido que equilibra o custo de pedir e o custo de guardar.'],
  ['Ponto de pedido', 'Quantidade em estoque que indica a hora de comprar de novo.'],
  ['Processo', 'Sequência de atividades que transforma algo que entra em algo que alguém quer receber.'],
  ['Produtividade', 'Resultado obtido dividido pelos recursos usados.'],
  ['Tempo de atravessamento', 'Tempo entre o pedido e a entrega, somando trabalho e espera.'],
  ['Utilização', 'Parte da capacidade que está em uso.']
]).sort((a, b) => a[0].localeCompare(b[0], 'pt-BR')) });
