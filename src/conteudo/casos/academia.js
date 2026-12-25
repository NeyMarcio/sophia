/* ATENÇÃO: este arquivo revela o caso. Se você pretende jogar, não leia. */
{
const BASE = { ent: 50, entA: 58, cn: .24, cv: .045, vet: 470, preco: 119, baixo: 89, rival: 79.9, tx: .09, porAluno: 7, fixos: 51000, ret: 7000, caixa: 52000, cap: 900, acn: .15, acm: 3400, ads: 4500, adsN: 10, adsE: 14, desc: .15, adere: .35, senior: 7000, seniorM: 2600, seniorN: 8, seniorC: .03, eqp: 95000, juros: .06, baixoN: 1.22 };
CASOS.push({ id: 'academia', empresa: 'Academia Pulso', resumo: 'Uma rede barata abriu a três quadras, e o dono de uma academia de bairro quer baixar o preço para todos.', nivel: 'intermediario', tempo: '45 a 60 minutos', unidades: ['5.4', '7.1', '7.3'],
  mercados: {
    normal: { nome: 'Rede mantém a oferta', titulo: 'A rede barata manteve os preços', texto: 'Ela segue cheia nos horários de pico. O que mudar daqui em diante vem das escolhas da Pulso.' },
    guerra: { nome: 'Rede baixa ainda mais', titulo: 'A rede fez uma promoção de R$ 59,90', texto: 'Um quarto dos interessados nem chega a visitar a Pulso, e mais alunos antigos resolvem experimentar a rede.' },
    alta: { nome: 'Rede perde alunos', titulo: 'A rede ficou cheia demais', texto: 'As filas nos aparelhos viraram assunto no bairro. As visitas à Pulso subiram 30%.' } },
  versoes: [BASE,
    { ...BASE, ent: 54, entA: 63, vet: 455, preco: 129, baixo: 95, rival: 84.9, fixos: 55500, caixa: 56000 },
    { ...BASE, ent: 47, entA: 54, cn: .26, vet: 490, preco: 109, baixo: 82, rival: 74.9, fixos: 46600, caixa: 48000 }],
  montar(P) {
const { mil, rs, un$, pc, int, tab, nivel } = Caso, MERC = { normal: [1, 0], guerra: [.75, .015], alta: [1.3, -.005] };
const n1 = P.ent * (1 - P.cn), n2 = n1 * (1 - P.cn), A0 = P.ent + n1 + n2 + P.vet, liq = p => p * (1 - P.tx) - P.porAluno, sN = (P.ent + n1 + n2) * P.cn, sV = P.vet * P.cv, res0 = A0 * liq(P.preco) - P.fixos;
function simular(m1, cen, m2 = m1, { acn = P.acn, baixoN = P.baixoN, adsN = P.adsN } = {}) {
  let cx = P.caixa, a = [P.ent, n1, n2, P.vet], sen = 0;
  const pt = [cx], o = [], fatos = [], ini = k => m1.includes(k) ? 1 : m2.includes(k) ? 4 : 99;
  for (let t = 1; t <= 12; t++) {
    const id = k => t - ini(k), on = k => id(k) >= 0, [me, mv] = t > 3 ? MERC[cen] : [1, 0], p = on('preco') ? P.baixo : P.preco;
    let cn = id('acolher') >= 1 ? acn : P.cn; if (on('anual')) cn *= 1 - P.adere * .6; if (on('preco')) cn *= .95; if (on('aparelhos')) cn *= .97;
    const cv = Math.max(.02, (P.cv + mv * (on('preco') ? .5 : 1)) * (on('aparelhos') ? .88 : 1) * (id('acolher') >= 3 ? .95 : 1)), novos = P.ent * me * (on('preco') ? baixoN : 1) * (on('aparelhos') ? 1.05 : 1) + (on('anuncio') ? adsN * me : 0);
    const saiN = (a[0] + a[1] + a[2]) * cn, saiV = a[3] * cv, sai = saiN + saiV + sen * P.seniorC;
    a = [novos, a[0] * (1 - cn), a[1] * (1 - cn), a[3] * (1 - cv) + a[2] * (1 - cn)]; sen = sen * (1 - P.seniorC) + (id('manha') >= 1 ? P.seniorN : 0);
    const tot = a[0] + a[1] + a[2] + a[3], corte = Math.min(1, P.cap / (tot + sen * .3)); a = a.map(x => x * corte);
    const alunos = tot * corte, dA = on('anual') ? (a[0] + a[1] + a[2]) * P.adere + Math.min(a[3], id('anual') * 9) : 0, bruta = (alunos + sen) * p - dA * p * P.desc, tx = bruta * P.tx, va = (alunos + sen) * P.porAluno;
    const ex = (on('acolher') ? P.acm : 0) + (on('anuncio') ? P.ads : 0) + (id('manha') >= 1 ? P.seniorM : 0), inv = (id('manha') === 0 ? P.senior : 0) + (id('aparelhos') === 0 ? P.eqp * .3 : 0), parc = id('aparelhos') > 0 ? P.eqp * .7 / 24 * 1.26 : 0;
    const j = cx - inv < 0 ? (inv - cx) * P.juros : 0, ret = cx < 0 ? P.ret / 2 : P.ret, r = bruta - tx - va - P.fixos - ex - parc - j; cx += r - inv - ret; pt.push(cx);
    o.push({ alunos: alunos + sen, novos, sai, saiN, bruta, tx, va, ex, inv, parc, j, ret, r, sen });
    if (cx < 0 && !fatos.length) fatos.push([t, 'O caixa ficou negativo. A academia entrou no limite do banco, a 6% ao mês, e Renan cortou a própria retirada pela metade.']);
  }
  return { pt, o, fatos, fim: cx, min: Math.min(...pt) };
}
const precisa = A0 * liq(P.preco) / liq(P.baixo) - A0;
const docs = [
['Mensagem do dono', `<p>"A rede abriu há seis meses, a três quadras, cobrando ${un$(P.rival)}. Desde então, a gente não cresce mais. Todo mês entra gente e sai gente, e o número não anda.</p><p>Se o problema é preço, a solução é preço. Quero cobrar ${rs(P.baixo)} de todo mundo a partir do dia 1º. Minha sócia pediu para ouvir alguém de fora antes."</p><p>Renan, dono da Academia Pulso</p>`],
['Entradas e saídas', tab([['Entradas por mês', P.entA, P.ent], ['Saídas por mês', int(sN * 1.08 + sV * .85), int(sN + sV)], ['Alunos', int(A0 * .985), int(A0)]], ['', 'Antes da rede', 'Hoje']) + `<p>A mensalidade é de ${rs(P.preco)}. Renan retira ${mil(P.ret)} por mês. Há ${mil(P.caixa)} em caixa.</p>`],
['Quem saiu no último mês', tab([['Alunos nos três primeiros meses', int(P.ent + n1 + n2), int(sN)], ['Alunos há mais de três meses', int(P.vet), int(sV)]], ['', 'Alunos', 'Saídas']) + '<p>A recepcionista montou esta tabela para o contador. Ninguém mais tinha pedido.</p>'],
['Contas do mês', tab([['Mensalidades', mil(A0 * P.preco)], ['Impostos e cartão', pc(P.tx)], ['Água, limpeza e manutenção, por aluno', un$(P.porAluno)], ['Gastos fixos', mil(P.fixos)], ['Resultado do mês, antes da retirada', mil(res0)]])],
['A rede barata', `<p>${un$(P.rival)} por mês, 24 horas, aparelhos novos. Um instrutor por turno para todo o salão. Exige débito automático e cobra uma taxa de manutenção por ano. Nas avaliações, elogiam o preço e reclamam da lotação e de "não ter quem ajude".</p>`],
['No balcão', '<p><strong>Kátia, recepcionista:</strong> "O pessoal novo faz a avaliação, recebe uma ficha e some no meio dos aparelhos. Quando vejo, pararam de vir."</p><p><strong>Bruno, instrutor:</strong> "Os antigos eu conheço pelo nome. Os novos, não dá tempo."</p><p>Bruno ganhou um concurso regional de levantamento de peso.</p>']];
const perguntas = {
  sairam: ['Ligar para quem saiu', 'Trinta e cinco ex-alunos', '<p>Dos 22 que saíram nos primeiros meses, 14 disseram alguma versão de "eu não sabia direito o que fazer lá". Cinco citaram preço. Dos 13 antigos, cinco foram para a rede, e os outros mudaram de casa, de horário ou de saúde. Quem sai costuma dar o motivo mais educado.</p>'],
  historico: ['Ver as saídas do ano passado, antes da rede', 'Saídas antes da rede', `<p>No ano passado, também saía perto de um quarto dos alunos novos a cada mês. O número só não chamava atenção porque entravam ${P.entA} por mês.</p>`],
  visita: ['Visitar a rede como cliente', 'Uma tarde na rede', '<p>Às 18h30, havia fila em metade dos aparelhos. Ninguém ofereceu ajuda. Às 14h, o lugar estava vazio e agradável. Duas pessoas treinavam com fichas da Pulso no celular.</p>'],
  bairro: ['Conversar com o posto de saúde do bairro', 'Conversa no posto de saúde', '<p>"A gente recomenda exercício para muita gente acima dos 60, e eles perguntam onde. Têm vergonha do horário cheio." O posto não indica empresas, mas deixa um cartaz no mural.</p>'] };
const causas = { preco: 'Os alunos estão trocando a Pulso pela rede, por causa do preço.', comeco: 'Boa parte de quem entra desiste nos primeiros meses.', procura: 'Pouca gente nova conhece a academia.', aparelhos: 'Os aparelhos estão velhos, e os alunos antigos se cansaram.' };
const fatos = [
[`De cada 100 alunos nos três primeiros meses, ${int(P.cn * 100)} saem por mês. Entre os outros, menos de 5.`, { preco: ['contra', 'neutro'], comeco: ['favor'], procura: ['neutro', 'contra'], aparelhos: ['contra'] }, `Os novos são ${pc((P.ent + n1 + n2) / A0)} dos alunos e ${pc(sN / (sN + sV))} das saídas. O preço e os aparelhos são os mesmos para todos.`],
[`Entram ${P.ent} alunos por mês. Antes da rede, entravam ${P.entA}.`, { preco: ['favor', 'neutro'], comeco: ['neutro'], procura: ['favor'], aparelhos: ['neutro'] }, `A rede levou parte dos interessados, e isso pesa. Mas saem ${int(sN + sV)} por mês: encher um balde furado custa caro.`],
[`A rede cobra ${un$(P.rival)}, e a Pulso, ${rs(P.preco)}.`, { preco: ['favor'], comeco: ['neutro'], procura: ['neutro', 'favor'], aparelhos: ['neutro'] }, 'A diferença existe e atrai quem escolhe por preço. Sozinha, não diz por que alguém que já paga a Pulso vai embora em poucas semanas.'],
['Nas avaliações da rede, reclamam de não ter quem ajude.', { preco: ['neutro', 'contra'], comeco: ['favor', 'neutro'], procura: ['neutro'], aparelhos: ['neutro', 'contra'] }, 'Mostra algo que parte do público valoriza e que a rede não oferece. A Pulso oferece aos antigos, e não aos novos.'],
['Os alunos novos recebem uma ficha e treinam sozinhos.', { preco: ['neutro'], comeco: ['favor'], procura: ['neutro'], aparelhos: ['neutro'] }, 'É o que acontece justamente nas semanas em que mais gente desiste. Falta confirmar com quem saiu.'],
['Um instrutor ganhou um concurso de levantamento de peso.', { preco: ['neutro'], comeco: ['neutro'], procura: ['neutro'], aparelhos: ['neutro'] }, 'É bom para ele e não diz nada sobre as saídas.']];
const medidas = {
  preco: [`Cobrar ${rs(P.baixo)} de todos`, 'Vale para alunos novos e antigos, já neste mês. Deve atrair mais gente e segurar alguns alunos, e não se sabe quantos.'],
  acolher: ['Acompanhar cada aluno nos três primeiros meses', `${mil(P.acm)} por mês em horas de instrutor: treino montado junto, contato de quem faltou e nova avaliação no fim do segundo mês. O efeito começa no mês seguinte.`],
  anuncio: ['Investir em anúncios no bairro', `${mil(P.ads)} por mês. A agência promete ${P.adsE} matrículas a mais por mês.`],
  anual: ['Criar um plano anual com 15% de desconto', 'Não custa nada para começar. Perto de um terço dos novos deve aderir, e alguns antigos também. Quem sair antes paga uma multa pequena, prevista no contrato.'],
  manha: ['Abrir turmas de manhã para quem tem mais de 60 anos', `${mil(P.senior)} em equipamento leve, mais ${mil(P.seniorM)} por mês com uma professora. Usa um horário quase vazio e começa no mês seguinte.`],
  aparelhos: ['Trocar metade dos aparelhos', `${mil(P.eqp)}: 30% agora e o resto em 24 parcelas de ${mil(P.eqp * .7 / 24 * 1.26)}. Deve agradar principalmente aos alunos antigos.`] };
const riscos = { margem: 'A receita cair mais do que o número de alunos subir.', guerra: 'A rede responder com um preço ainda menor.', furado: 'Os novos continuarem saindo depois de poucas semanas.', rotina: 'O acompanhamento virar só mais uma ficha a preencher.', desconto: 'Antigos que ficariam de qualquer jeito pegarem o desconto.', turma: 'As turmas da manhã demorarem a encher.', divida: 'As parcelas pesarem se os alunos diminuírem.' };
const previsoes = [
  { k: 'alunos', nome: 'alunos', t: `Alunos no mês 12, hoje ${int(A0)}:`, ops: [['sobe', 'Mais'], ['igual', 'Parecido'], ['cai', 'Menos']] },
  { k: 'lucro', nome: 'resultado do mês', t: `Resultado do mês 12, comparado aos ${mil(res0)} de hoje:`, ops: [['sobe', 'Maior'], ['igual', 'Parecido'], ['cai', 'Menor']] },
  { k: 'caixa', nome: 'caixa', t: `Dinheiro em caixa, comparado aos ${mil(P.caixa)} de hoje:`, ops: [['sobe', 'Maior'], ['igual', 'Parecido'], ['cai', 'Menor']] }];
const prever = r => ({ alunos: nivel(r.o[11].alunos / A0 - 1, .05), lucro: nivel(r.o[11].r - res0, 2500), caixa: nivel(r.fim - P.caixa, 8000) });
function avaliar(S) {
  const h = k => S.med.includes(k);
  return Caso.julgar(S, { fatos, riscos, certa: 'comeco', un: [['7.3'], ['5.4'], ['7.1', '7.3'], ['5.4']], pista: 'A causa que você apontou não explica quem está saindo. Volte à tabela das saídas e calcule a parte de cada grupo.',
    diag: { comeco: `Os alunos novos são ${pc((P.ent + n1 + n2) / A0)} do total e ${pc(sN / (sN + sV))} das saídas. Pagam o mesmo e usam os mesmos aparelhos. O que muda é o acompanhamento.</p><p>O que ainda conta: a rede levou ${P.entA - P.ent} matrículas por mês. Isso tornou visível um problema que já existia.`, preco: `Você aceitou a explicação de Renan. A rede tirou ${P.entA - P.ent} matrículas por mês. Mas quem já paga ${rs(P.preco)} há mais de três meses quase não sai: ${pc(P.cv, 1)} por mês.`, procura: `As entradas caíram, e isso pesa. Mas entram ${P.ent} e saem ${int(sN + sV)}. Trazer mais gente para o mesmo começo aumenta também as saídas.`, aparelhos: 'Se os aparelhos fossem a causa, os alunos antigos sairiam mais. São os que menos saem.' },
    dev: [h('preco') && 'margem', h('preco') && 'guerra', !h('acolher') && 'furado', h('acolher') && 'rotina', h('anual') && 'desconto', h('manha') && 'turma', h('aparelhos') && 'divida'].filter(Boolean),
    alt: Caso.opcoes(S, [[h('preco'), `Com ${rs(P.baixo)}, cada aluno deixa ${un$(liq(P.baixo))}, em vez de ${un$(liq(P.preco))}. Só para empatar, seriam precisos mais ${int(precisa)} alunos, e a academia comporta ${P.cap}. A rede ainda pode baixar o preço de novo, e tem fôlego para isso.`, 'Calcule quantos alunos a mais seriam precisos para o novo preço empatar com o de hoje. Compare com o espaço da academia e com o que a rede pode responder.']],
      [[!S.med.length, 'A academia continua girando no mesmo lugar: paga para atrair alunos e perde boa parte em semanas.', 'Não mudar nada também é uma decisão. Veja quantos alunos entram e saem em um ano.'], [h('anuncio') && !h('acolher'), `Os anúncios trazem gente para um começo em que ${int(P.cn * 100)} de cada 100 desistem por mês. Mesmo que a promessa da agência se cumpra, cada matrícula sai por ${rs(P.ads / P.adsE)}, e muita gente vai embora antes de pagar isso de volta.`, 'Calcule quanto custa cada aluno novo que a sua decisão traz e quantos meses ele costuma ficar.'], [h('aparelhos') && !h('acolher'), 'Os aparelhos agradam a quem já fica. O começo, onde está a maior parte das saídas, continua igual.', 'Veja qual grupo de alunos a sua decisão atende e compare com o grupo que mais sai.'], [!h('acolher'), 'A sua decisão traz receita ou segura alguns alunos. O começo solitário, onde está a maior parte das saídas, continua igual.', 'Compare o que a sua decisão muda com o momento em que a maior parte dos alunos desiste.']],
      'Você cuidou primeiro do lugar em que os alunos se perdem, e com algo que a rede barata não oferece.') });
}
const { comeco, depois } = Caso.diarios({
  preco: () => [[0, `A mensalidade caiu para ${rs(P.baixo)}. Os alunos antigos agradeceram o desconto que não tinham pedido.`], [1, 'As matrículas aumentaram. Kátia notou que a pergunta mais comum virou "e se eu cancelar?".']],
  acolher: () => [[0, 'Bruno e outro instrutor dividiram os alunos novos. Cada um tem uma lista de nomes para cumprimentar.'], [1, 'Quem falta uma semana recebe uma mensagem. Uma aluna respondeu: "Achei que ninguém tinha percebido".'], [4, 'Alguns instrutores já copiam a mesma mensagem para todos. Renan pediu que voltassem a escrever de verdade.']],
  anuncio: () => [[0, 'Os anúncios começaram a aparecer no celular de quem mora perto.'], [2, 'Chegaram mais matrículas. Kátia reconhece os rostos novos na entrada, e já não os vê no mês seguinte.']],
  anual: () => [[0, 'O plano anual foi lançado. Os primeiros a aderir foram três alunos que vêm há seis anos.']],
  manha: (S, r, t) => [[0, 'O salão ganhou elásticos, bolas e barras de apoio.'], [1, 'A primeira turma da manhã teve sete pessoas. Uma delas levou café.'], [4, 'As turmas da manhã têm lista de presença e lista de quem leva o bolo.']],
  aparelhos: () => [[0, 'Os aparelhos novos chegaram. Os alunos antigos disputaram a esteira.']] },
(S, r, fase) => fase === 1 ? [[3, `Entraram ${int(r.o[2].novos)} alunos e saíram ${int(r.o[2].sai)} no mês.`]]
  : [...(S.cen === 'guerra' && S.med2.includes('preco') ? [[5, 'Com o novo preço da rede, os R$ ' + P.baixo + ' da Pulso voltaram a parecer caros.']] : []), [9, r.o[8].alunos > A0 * 1.05 ? 'Às 18h, já é preciso esperar por alguns aparelhos.' : 'O movimento é parecido com o do ano passado.'], [12, r.o[11].r > res0 + 2500 ? 'O resultado do mês é maior do que no começo.' : r.o[11].r < res0 - 2500 ? 'O resultado do mês é menor do que no começo.' : 'O resultado do mês é parecido com o do começo.']]);
function efeitos(S, r) { const h = k => S.med2.includes(k), u = r.o[11]; return [
  h('acolher') ? [1, 'Saúde dos alunos', 'Mais gente passa do terceiro mês, quando o exercício começa a virar hábito.'] : [-1, 'Saúde dos alunos', 'Boa parte de quem decide se exercitar desiste antes de sentir a diferença.'],
  h('preco') ? [-1, 'Lugar no bairro', 'A Pulso passou a ser vista como a segunda opção mais barata.'] : h('acolher') || h('manha') ? [1, 'Lugar no bairro', 'As pessoas dizem: "Lá, eles sabem o seu nome". Isso é difícil de copiar.'] : [0, 'Lugar no bairro', 'Quem compara vê duas academias, e uma delas custa menos.'],
  h('acolher') && u.alunos > A0 * 1.1 ? [-1, 'Trabalho dos instrutores', 'Há mais nomes para lembrar no mesmo turno. Alguns já pedem reforço.'] : [0, 'Trabalho dos instrutores', h('acolher') ? 'O trabalho mudou: menos tempo olhando o salão, mais tempo com quem chega.' : 'Os instrutores continuam com os alunos que já conhecem.'],
  h('manha') ? [1, 'Uso do espaço', 'O salão, que ficava vazio de manhã, tem gente e conversa.'] : [0, 'Uso do espaço', 'De manhã, as luzes continuam acesas para poucas pessoas.']]; }
return { docs, perguntas, maxPerg: 2, causas, fatos, medidas, riscos, previsoes, prever, avaliar, simular, comeco, depois, efeitos, meio: 3, fim: 12, unPrevisao: ['7.3'],
  fonte: 'Empresa, pessoas e números inventados para o exercício.',
  curto: { nada: 'manter como está', preco: 'preço menor', acolher: 'acompanhamento', anuncio: 'anúncios', anual: 'plano anual', manha: 'turmas da manhã', aparelhos: 'aparelhos novos' },
  textos: { investigar: '<p>A sócia de Renan pediu uma opinião de fora. Leia o dossiê inteiro. Uma das tabelas ainda não foi vista por ninguém com calma.</p><p>Até o dia 1º, só dá tempo de buscar <strong>duas</strong> informações.</p>',
    pergunta: 'Por que a academia parou de crescer?', diagnosticar: '<p>Há mais de uma causa com parte da razão. Olhe quem sai, e não só quantos saem. Aponte a que explica a maior parte.</p>',
    decisao: 'O que a Academia Pulso deve fazer?', decidir: '<p>Responda à ideia de baixar o preço e diga o que faria. Vale combinar medidas, ou não fazer nenhuma. Faça a conta de quantos alunos cada opção precisa trazer ou manter.</p>',
    mudar: '<p>O que já foi feito não se desfaz. Você pode acrescentar medidas, com os mesmos custos e prazos.</p>' },
  exemplos: { basica: '"Baixaria o preço porque a concorrente é mais barata e os alunos estão indo para lá."', solida: `"${pc(sN / (sN + sV))} das saídas são de alunos com menos de três meses. Investiria em acompanhá-los, porque a rede não oferece isso. Descartei ${rs(P.baixo)}: precisaria de mais ${int(precisa)} alunos só para empatar. Se em quatro meses a saída dos novos não cair de ${pc(P.cn)} para menos de 18%, reviso."` },
  premissas: [{ k: 'acn', t: 'Alunos novos que saem por mês com o acompanhamento', min: .06, max: .24, passo: .01, ini: P.acn, f: v => pc(v) }, { k: 'baixoN', t: 'Matrículas com o preço menor, comparadas às de hoje', min: 1, max: 2.4, passo: .05, ini: P.baixoN, f: v => '+' + pc(v - 1) }, { k: 'adsN', t: 'Matrículas a mais por mês com os anúncios', min: 0, max: 40, passo: 2, ini: P.adsN, f: v => int(v) }],
  modelo: `<ul><li>Cada aluno é "novo" nos três primeiros meses e depois passa ao grupo dos antigos.</li><li>Sem mudança, ${pc(P.cn)} dos novos e ${pc(P.cv, 1)} dos antigos saem por mês.</li><li>O preço menor aumenta as matrículas em ${pc(P.baixoN - 1)} e reduz um pouco as saídas.</li><li>O plano anual reduz as saídas entre os novos que aderem. Aos poucos, alunos antigos também pedem o desconto.</li><li>A academia comporta ${P.cap} alunos. As turmas da manhã quase não disputam espaço.</li><li>O mercado muda no mês 4 e fica assim até o 12.</li><li>Caixa negativo paga 6% ao mês.</li></ul><p><strong>O que ficou de fora:</strong> férias de janeiro, reajuste anual, valor de revenda dos aparelhos e saída de instrutores.</p>`,
  foiBem: r => r.o[11].r >= res0 && r.fim >= P.caixa,
  indicadores: (r, t) => [[mil(r.pt[t]), 'em caixa'], [mil(r.o[t - 1].r), `de resultado no mês, antes da retirada de ${mil(P.ret)}`], [int(r.o[t - 1].alunos), `alunos. No começo, eram ${int(A0)}`]],
  conta: (r, t) => { const c = r.o[t - 1], q = r.pt[t] - r.pt[t - 1]; return [[`Mensalidades de ${int(c.alunos)} alunos, com descontos`, c.bruta], ['Impostos e cartão', -c.tx], ['Água, limpeza e manutenção', -c.va], ['Gastos fixos', -P.fixos], ['Custo mensal das medidas', -c.ex], ['Parcela dos aparelhos', -c.parc], ['Juros do banco', -c.j], ['Resultado do mês', c.r, 1], ['Investimento', -c.inv], ['Retirada de Renan', -c.ret], [q < 0 ? 'O que saiu do caixa' : 'O que entrou no caixa', q, 1]].filter(x => x[2] || Math.round(x[1])); },
  celula: x => [`${int(x.o[11].alunos)} alunos`, mil(x.o[11].r) + ' no último mês'] };
  } });
}
