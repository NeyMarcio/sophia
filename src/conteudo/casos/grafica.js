/* ATENÇÃO: este arquivo revela o caso. Se você pretende jogar, não leia. */
{
const FATOR = { normal: 1, queda: .9, alta: 1.25 };
const BASE = { ped: 400, cap: 455, tick: 520, mat: .36, tx: .07, fixos: 104000, fA: 97500, ret: 12000, caixa: 88000, e0: .115, eA: .04, bon: .05, base: .04, urg: 45, bonus: 6500, premio: 5000, maq: 168000, parc: 36, jm: .019, mcap: .3, conf: .5, insp: 4600, trat: .7, curso: 9500, juros: .06, sai: .16, volta: .04 };
CASOS.push({ id: 'grafica', empresa: 'Gráfica Traço', resumo: 'Uma gráfica nunca produziu tanto nem refez tantos pedidos, e a dona vai decidir sobre uma máquina nova.', nivel: 'intermediario', tempo: '45 a 60 minutos', unidades: ['3.3', '8.4', '9.3'],
  mercados: {
    normal: { nome: 'Procura estável', titulo: 'Os pedidos seguem no mesmo ritmo', texto: 'Nenhum cliente grande chegou, e nenhum concorrente abriu. O que mudar daqui em diante vem de dentro da gráfica.' },
    queda: { nome: 'Clientes trocam papel por tela', titulo: 'Restaurantes e lojas trocaram papel por telas', texto: 'Cardápios e folhetos perderam espaço para os códigos lidos pelo celular. A procura caiu 10%.' },
    alta: { nome: 'Concorrente fecha', titulo: 'A maior concorrente da cidade fechou', texto: 'Os clientes dela procuram outra gráfica. A procura subiu 25%.' } },
  versoes: [BASE,
    { ...BASE, ped: 430, cap: 490, tick: 490, fixos: 106000, fA: 99400, e0: .12, caixa: 92000, maq: 175000 },
    { ...BASE, ped: 370, cap: 420, tick: 560, fixos: 103500, fA: 97200, e0: .11, caixa: 84000, maq: 160000, premio: 4700 }],
  montar(P) {
const { mil, rs, pc, int, dez, tab, nivel } = Caso, mc = P.tick * (1 - P.mat - P.tx), cR = P.tick * P.mat + P.urg, parcela = P.maq * P.jm / (1 - (1 + P.jm) ** -P.parc);
function simular(m1, cen, m2 = m1, { conf = P.conf, bon = P.bon, sai = P.sai } = {}) {
  let cx = P.caixa, D = 1, e = P.e0, div = 0; const pt = [cx], o = [], fatos = [], ini = k => m1.includes(k) ? 1 : m2.includes(k) ? 4 : 99, resto = P.e0 - P.base - P.bon;
  for (let t = 1; t <= 12; t++) {
    const id = k => t - ini(k), on = k => id(k) >= 0, m = t > 3 ? FATOR[cen] : 1;
    let alvo = P.base + resto + (on('premio') ? 0 : bon); if (id('curso') >= 1) alvo -= resto * .6; if (on('arte')) alvo *= 1 - conf;
    e += (alvo - e) * .5; const cap = P.cap * (id('maquina') >= 2 ? 1 + P.mcap : 1), quer = P.ped * D * m * (on('arte') ? .98 : 1), pede = Math.min(quer, cap / (1 + e)), ref = pede * e, visto = on('inspetor') ? .25 : 1, chega = pede * e * visto;
    const gm = pede * mc, gr = ref * cR, ex = (on('inspetor') ? P.insp : 0) + (on('arte') ? 700 : 0) + (on('premio') ? P.premio - P.bonus : 0), inv = (id('curso') === 0 ? P.curso : 0) + (id('arte') === 0 ? 1500 : 0) + (id('maquina') === 0 ? 14000 : 0);
    if (id('maquina') === 0) div = P.maq; const paga = id('maquina') > 0, jl = paga ? div * P.jm : 0, am = paga ? parcela - jl : 0; div -= am;
    const j = cx - inv < 0 ? (inv - cx) * P.juros : 0, ret = cx < 0 ? P.ret / 2 : P.ret, r = gm - gr - P.fixos - ex - jl - j; cx += r - inv - am - ret; pt.push(cx); o.push({ pede, ref, e, gm, gr, ex, inv, jl, am, j, ret, r, div, cheio: quer > pede + 3, perde: quer - pede, D });
    const er = chega / pede; D = Math.max(.5, Math.min(1.05, D * (1 - sai * Math.max(0, er - .045)) + (er < .045 ? P.volta * .25 : 0)));
    if (cx < 0 && !fatos.length) fatos.push([t, 'O caixa ficou negativo. A gráfica passou a usar o limite do banco, a 6% ao mês, e Sônia cortou a própria retirada pela metade.']);
  }
  const valor = m1.includes('maquina') ? .74 : m2.includes('maquina') ? .8 : 0;
  return { pt, o, fatos, fim: cx + P.maq * valor - div, min: Math.min(...pt) };
}
const H = simular([], 'normal').o[0], res0 = P.ped * mc - P.ped * P.e0 * cR - P.fixos, pA = P.ped * .92, resA = pA * mc - pA * P.eA * cR - P.fA, refaz = P.ped * P.e0;
const docs = [
['Mensagem da dona', `<p>"Criei um prêmio por produção há sete meses, e a oficina voou: passamos de ${dez(pA)} para ${dez(P.ped)} pedidos por mês. Só que o lucro caiu. Estamos refazendo pedido demais.</p><p>O Gérson, meu impressor mais antigo, garante que é a máquina, que tem onze anos. O financiamento de uma nova já está aprovado. Assino na sexta?"</p><p>Sônia, dona da Gráfica Traço</p>`],
['Antes e depois do prêmio', tab([['Pedidos entregues por mês', dez(pA), dez(P.ped)], ['Pedidos refeitos por mês', int(pA * P.eA), int(refaz)], ['Gastos fixos, com os prêmios', mil(P.fA), mil(P.fixos)], ['Resultado do mês', mil(resA), mil(res0)]], ['', 'Há sete meses', 'Hoje']) + `<p>Sônia retira ${mil(P.ret)} por mês. Há ${mil(P.caixa)} em caixa.</p>`],
['Um pedido médio', tab([['Preço', rs(P.tick)], ['Papel, tinta e acabamento', pc(P.mat)], ['Impostos sobre a venda', pc(P.tx)], ['Entrega urgente de um pedido refeito', rs(P.urg)]]) + '<p>Quando um pedido sai errado, a gráfica refaz tudo por conta própria e entrega com urgência.</p>'],
['O prêmio', `<p>Cada operador recebe por pedido <strong>terminado</strong>. O prêmio soma ${mil(P.bonus)} por mês para a equipe. Pedido refeito conta de novo, para quem o terminar.</p><p>Todos os oito operadores ganharam mais do que antes. O gasto já está nos fixos.</p>`],
['Conversas na oficina', `<p><strong>Gérson, impressor:</strong> "A velha tem folga no rolo. Uma nova faz 30% a mais e não dá dor de cabeça."</p><p><strong>Tainá, do acabamento:</strong> "Antes, a gente mandava uma foto da arte para o cliente antes de imprimir. Ninguém proibiu. Só não dá tempo."</p><p>A oficina consegue imprimir cerca de ${P.cap} pedidos por mês, contando os refeitos.</p>`],
['Proposta da máquina', `<p>${mil(P.maq)}, em ${P.parc} parcelas de ${mil(parcela)}, a ${pc(P.jm, 1)} ao mês. A instalação custa R$ 14 mil à vista. Ela aumenta a capacidade em ${pc(P.mcap)} e começa a funcionar no terceiro mês. Uma máquina usada perde cerca de um quarto do valor no primeiro ano.</p>`]];
const nEr = Math.round(refaz);
const perguntas = {
  erros: ['Separar os pedidos refeitos do mês por tipo de erro', 'Os pedidos refeitos, um a um', `<p>De ${nEr} pedidos refeitos, <strong>${Math.round(nEr * .68)}</strong> saíram com texto, telefone ou cor diferente do que o cliente pediu. Outros ${Math.round(nEr * .2)} tinham corte torto ou dobra errada. Em ${nEr - Math.round(nEr * .68) - Math.round(nEr * .2)}, a impressão falhou.</p>`],
  maquinas: ['Comparar os erros nas duas máquinas', 'Erros por máquina', `<p>A gráfica já tem uma máquina menor, comprada há dois anos. Nela, ${pc(P.e0 - .006, 1)} dos pedidos são refeitos. Na antiga, ${pc(P.e0 + .004, 1)}.</p>`],
  clientes: ['Ligar para clientes que pararam de comprar', 'Quinze clientes que sumiram', '<p>Nove contaram uma história de erro. O que mais repetiram não foi o erro, e sim a segunda vez. Quatro mudaram de cidade ou fecharam. Dois acharam preço melhor.</p>'],
  novatos: ['Ver quem fez os pedidos refeitos', 'Erros por operador', '<p>Os dois operadores contratados neste ano e os seis antigos têm quase a mesma taxa. Há um ano, os antigos erravam bem menos.</p>'] };
const causas = { maquina: 'A máquina antiga já não imprime direito.', premio: 'O prêmio paga por terminar, e conferir virou perda de tempo.', novatos: 'Os operadores novos ainda não aprenderam.', papel: 'O papel comprado é de má qualidade.' };
const fatos = [
[`Os pedidos refeitos passaram de ${pc(P.eA)} para ${pc(P.e0, 1)} depois que o prêmio começou.`, { maquina: ['neutro', 'contra'], premio: ['favor'], novatos: ['neutro', 'favor'], papel: ['neutro', 'contra'] }, 'A data combina com o prêmio. Uma máquina se desgasta aos poucos, e não de um mês para o outro. Mas uma data, sozinha, não prova a causa.'],
['O pedido refeito conta de novo para o prêmio.', { maquina: ['neutro'], premio: ['favor'], novatos: ['neutro'], papel: ['neutro'] }, 'Errar não custa nada a quem erra. Parar para conferir custa. A regra não pede erro, mas também não paga pelo acerto.'],
['A equipe parou de mandar a foto da arte para o cliente aprovar.', { maquina: ['neutro', 'contra'], premio: ['favor'], novatos: ['neutro', 'favor'], papel: ['neutro', 'contra'] }, 'Era a única conferência feita antes de gastar papel, e por quem melhor conhece o pedido.'],
['A máquina principal tem onze anos.', { maquina: ['favor'], premio: ['neutro'], novatos: ['neutro'], papel: ['neutro'] }, 'É um motivo para desconfiar dela, e não uma prova. Seria preciso comparar os erros dela com os da outra máquina.'],
['Dois dos oito operadores foram contratados neste ano.', { maquina: ['neutro'], premio: ['neutro'], novatos: ['favor'], papel: ['neutro'] }, 'Combina com falta de prática. Só se sabe vendo se são eles que erram mais.'],
['O papel vem do mesmo fornecedor há quatro anos.', { maquina: ['neutro'], premio: ['neutro'], novatos: ['neutro'], papel: ['contra'] }, 'O que não mudou dificilmente explica o que mudou.']];
const medidas = {
  maquina: ['Comprar a máquina nova', `R$ 14 mil agora e ${P.parc} parcelas de ${mil(parcela)}. A capacidade sobe ${pc(P.mcap)} a partir do terceiro mês.`],
  premio: ['Mudar a regra do prêmio', `O total baixa para ${mil(P.premio)} por mês, dividido por toda a equipe conforme os pedidos entregues certos de primeira. Alguns operadores vão ganhar menos do que hoje.`],
  arte: ['Só imprimir com a arte aprovada pelo cliente', 'R$ 1.500 para montar o modelo de aprovação, mais R$ 700 por mês. Alguns clientes apressados devem desistir. Evita parte dos erros, e não se sabe quantos.'],
  inspetor: ['Contratar um inspetor para o fim da linha', `${mil(P.insp)} por mês. Ele pega três em cada quatro erros antes da entrega. O pedido errado é refeito do mesmo jeito, mas o cliente não vê.`],
  curso: ['Treinar todos os operadores', `${mil(P.curso)} por um curso de impressão e acabamento. O efeito aparece no mês seguinte.`] };
const riscos = { divida: 'As parcelas pesarem se a procura cair.', equipe: 'Quem ganha mais com a regra atual reagir mal.', pressa: 'Clientes apressados não quererem esperar a aprovação.', custo: 'Pagar para achar erros que continuam a nascer.', clientes: 'Clientes irem embora enquanto os erros continuam.', papel: 'O preço do papel mudar de repente por causa da cor.' };
const previsoes = [
  { k: 'refeitos', nome: 'pedidos refeitos', t: `Parte dos pedidos refeita no mês 12, hoje em ${pc(P.e0, 1)}:`, ops: [['metade', 'Perto da metade, ou menos', 'Caiu para perto da metade, ou menos'], ['menos', 'Um pouco menor', 'Ficou um pouco menor'], ['igual', 'Parecida', 'Ficou parecida']] },
  { k: 'lucro', nome: 'resultado do mês', t: `Resultado do mês 12, comparado aos ${mil(res0)} de hoje:`, ops: [['sobe', 'Maior'], ['igual', 'Parecido'], ['cai', 'Menor']] },
  { k: 'folego', nome: 'caixa', t: 'No mês mais apertado, o caixa vai ficar:', ops: [['folga', 'Acima de R$ 40 mil', 'Ficou acima de R$ 40 mil'], ['aperto', 'Entre zero e R$ 40 mil', 'Ficou entre zero e R$ 40 mil'], ['negativo', 'Negativo', 'Ficou negativo']] }];
const prever = r => ({ refeitos: r.o[11].e < P.e0 * .62 ? 'metade' : r.o[11].e < P.e0 * .88 ? 'menos' : 'igual', lucro: nivel(r.o[11].r - res0, 2500), folego: r.min >= 40000 ? 'folga' : r.min >= 0 ? 'aperto' : 'negativo' });
function avaliar(S) {
  const h = k => S.med.includes(k), raiz = h('premio') || h('arte');
  return Caso.julgar(S, { fatos, riscos, certa: 'premio', un: [['8.4'], ['8.4'], ['3.3', '9.3'], ['9.3']], pista: 'A causa que você apontou não explica por que tanta coisa mudou ao mesmo tempo. Pergunte o que passou a valer a pena para quem trabalha na oficina, e desde quando.',
    diag: { premio: `O prêmio paga por terminar. Conferir passou a custar dinheiro a quem confere, e o erro não custa nada. A gráfica entrega ${dez(P.ped - pA)} pedidos a mais, que deixam ${rs(mc)} cada, e refaz ${int(refaz - pA * P.eA)} a mais, que custam ${rs(cR)} cada.</p><p>O que ainda conta: a oficina trabalha perto do limite, e os refeitos ocupam o lugar de pedidos novos.`, maquina: 'Você aceitou a explicação de Gérson. A idade da máquina é um motivo para investigar. A máquina nova da oficina erra quase o mesmo, e a maior parte dos erros está no texto e na arte, que nenhuma máquina corrige.', novatos: 'Os operadores antigos erram hoje quase tanto quanto os novos. Há um ano, com a mesma experiência, erravam bem menos.', papel: 'O papel é o mesmo há quatro anos. Ele não mudou quando os erros começaram.' },
    dev: [h('maquina') && 'divida', h('premio') && 'equipe', h('arte') && 'pressa', h('inspetor') && 'custo', !raiz && 'clientes'].filter(Boolean),
    alt: Caso.opcoes(S, [[h('maquina') && !raiz, `A máquina aumenta a capacidade de errar. Com ${pc(P.e0, 1)} de pedidos refeitos, cada parcela de ${mil(parcela)} pede uns ${int(parcela / mc)} pedidos a mais por mês, e a procura não cresceu.`, 'Pergunte o que acontece com os erros quando a mesma equipe, com a mesma regra, trabalha mais depressa. Veja também se há pedidos para encher a nova capacidade.']],
      [[!S.med.length, 'A gráfica continua a refazer pedidos e a perder os clientes que recebem o erro.', 'Não mudar nada também é uma decisão. Calcule quanto os pedidos refeitos custam por mês.'], [!raiz, `Encontrar erros protege o cliente, e treinar ajuda um pouco. Mas a regra que torna a conferência um mau negócio continua lá, e cada erro ainda custa ${rs(cR)}.`, 'Suas medidas cuidam do erro depois que ele nasce. Pergunte o que mudaria a vontade de conferir antes.']],
      'Você mexeu no que produz o erro, e não só no lugar em que ele aparece.') });
}
const { comeco, depois } = Caso.diarios({
  maquina: () => [[0, 'Sônia assinou o financiamento. O técnico mediu a porta duas vezes.'], [2, 'A máquina nova começou a imprimir. É rápida e silenciosa.'], [6, 'Gérson admite que o texto errado sai com ótima definição.']],
  premio: () => [[0, 'Sônia explicou a nova regra. Dois operadores fizeram as contas e saíram calados. Tainá disse: "Agora dá para parar e olhar".'], [2, 'Um operador voltou a chamar o colega para conferir a primeira folha.']],
  arte: () => [[0, 'Nada entra na máquina sem o "aprovado" do cliente. No primeiro dia, um deles achou o próprio telefone errado.'], [1, 'Um cliente com pressa foi a outra gráfica.']],
  inspetor: () => [[0, 'O inspetor começou. Em uma semana, a pilha de pedidos separados chegou à altura da mesa.'], [2, 'Um operador comentou: "Se passar algo, ele vê".']],
  curso: () => [[0, 'O curso ocupou quatro sábados, pagos.'], [2, 'As dobras e os cortes melhoraram. Os textos trocados continuam.']] },
(S, r, fase) => fase === 1 ? [[3, `Foram refeitos ${int(r.o[2].ref)} pedidos no mês. Antes da decisão, eram ${int(refaz)}.`]]
  : [...(r.o.slice(3).some(x => x.cheio) ? [[5, 'A oficina está no limite, e a gráfica recusa pedidos toda semana.']] : []), [9, r.o[8].D > .985 ? 'Um cliente antigo voltou: "Me disseram que vocês acertaram a mão".' : 'Mais um cliente antigo parou de responder aos orçamentos.'], [12, r.o[11].r > res0 + 2500 ? 'O resultado do mês é maior do que no começo.' : r.o[11].r < res0 - 2500 ? 'O resultado do mês é menor do que no começo.' : 'O resultado do mês é parecido com o do começo.']]);
function efeitos(S, r) { const h = k => S.med2.includes(k), u = r.o[11]; return [
  u.D > .985 ? [1, 'Confiança dos clientes', 'Quem recebe certo de primeira não precisa ligar para reclamar. Isso também se conta por aí.'] : [-1, 'Confiança dos clientes', 'Cada erro que chega ao cliente dá a ele um motivo para pedir outro orçamento.'],
  h('premio') ? [0, 'Clima na oficina', 'Metade gostou e metade perdeu dinheiro. A conversa ficou mais difícil e mais honesta.'] : [h('inspetor') ? -1 : 0, 'Clima na oficina', h('inspetor') ? 'O inspetor almoça sozinho. Ninguém gosta de quem conta os erros.' : 'Todos correm, e os mais rápidos ganham mais.'],
  u.e < P.e0 * .62 ? [1, 'Orgulho do trabalho', 'Gérson voltou a mostrar impressos para os visitantes.'] : [-1, 'Orgulho do trabalho', 'Refazer o mesmo pedido cansa mais do que fazer um novo.'],
  u.e < P.e0 * .62 ? [1, 'Desperdício', 'A caçamba de papel passou a ser recolhida metade das vezes.'] : [-1, 'Desperdício', 'Muito papel, tinta e energia ainda viram lixo.']]; }
return { docs, perguntas, maxPerg: 2, causas, fatos, medidas, riscos, previsoes, prever, avaliar, simular, comeco, depois, efeitos, meio: 3, fim: 12, unPrevisao: ['3.3'],
  fonte: 'Empresa, pessoas, números e taxas inventados para o exercício.',
  curto: { nada: 'manter como está', maquina: 'máquina nova', premio: 'prêmio por acerto', arte: 'arte aprovada', inspetor: 'inspetor', curso: 'treinamento' },
  rotulo: { texto: 'O número maior é a <strong>posição financeira</strong> no mês 12: caixa, mais o valor de revenda da máquina nova, menos o que falta pagar dela. Só o caixa deixaria a compra com cara pior do que ela tem.' },
  textos: { investigar: '<p>Sônia quer saber se assina o financiamento. Leia o dossiê inteiro. As pessoas da oficina conhecem o trabalho, e cada uma vê uma parte.</p><p>Até sexta, só dá tempo de buscar <strong>duas</strong> informações. Prefira as que poderiam derrubar a explicação de que você mais gosta.</p>',
    pergunta: 'Por que tantos pedidos são refeitos?', diagnosticar: '<p>A produção subiu, e o resultado caiu. Pergunte o que mudou e quando. Aponte a causa que explica a maior parte.</p>',
    decisao: 'O que Sônia deve fazer?', decidir: '<p>Responda sobre a máquina e diga o que fazer com os erros. Vale combinar medidas, ou não fazer nenhuma. Calcule quanto custa cada pedido refeito antes de escolher.</p>',
    mudar: '<p>O que já foi feito não se desfaz. Você pode acrescentar medidas, com os mesmos custos. O financiamento da máquina continua aprovado.</p>' },
  exemplos: { basica: '"Compraria a máquina porque a atual é velha e a nova produz mais."', solida: `"São ${int(refaz)} pedidos refeitos por mês, a ${rs(cR)} cada: ${mil(refaz * cR)}. Os erros triplicaram junto com o prêmio, então mudaria a regra e só imprimiria com a arte aprovada. Descartei a máquina, porque não falta pedido por falta de capacidade. Se em três meses os refeitos não caírem pela metade, a causa é outra."` },
  premissas: [{ k: 'conf', t: 'Parte dos erros evitada pela aprovação da arte', min: 0, max: .8, passo: .05, ini: P.conf, f: v => pc(v) }, { k: 'bon', t: 'Parte dos pedidos refeita por causa da regra do prêmio', min: 0, max: .07, passo: .005, ini: P.bon, f: v => pc(v, 1) }, { k: 'sai', t: 'Clientes perdidos por mês, de cada 100 que recebem um erro', min: 0, max: .5, passo: .02, ini: P.sai, f: v => int(v * 100) }],
  modelo: `<ul><li>Cada pedido refeito gasta material e entrega de novo e ocupa a oficina.</li><li>A oficina imprime até ${P.cap} pedidos por mês, somando os refeitos. O que passar disso é recusado.</li><li>A taxa de erros caminha para o novo nível aos poucos: metade da distância a cada mês.</li><li>Quem recebe erros compra menos. Quando quase tudo chega certo, os clientes voltam devagar.</li><li>O mercado muda no mês 4 e fica assim até o 12.</li><li>A máquina nova perde perto de um quarto do valor no primeiro ano.</li><li>Caixa negativo paga 6% ao mês.</li></ul><p><strong>O que ficou de fora:</strong> venda da máquina antiga, imposto sobre o lucro, regras trabalhistas para mudar um prêmio (vale consultar um especialista), saída de operadores e diferença entre tipos de pedido.</p>`,
  foiBem: r => r.o[11].r > res0 && r.min >= 0,
  indicadores: (r, t) => [[mil(r.pt[t]), 'em caixa'], [mil(r.o[t - 1].r), `de resultado no mês, antes da retirada de ${mil(P.ret)}`], [pc(r.o[t - 1].e, 1), `dos pedidos refeitos. No começo, eram ${pc(P.e0, 1)}`]],
  conta: (r, t) => { const c = r.o[t - 1], q = r.pt[t] - r.pt[t - 1]; return [[`${int(c.pede)} pedidos × ${rs(mc)}, já sem material e impostos`, c.gm], [`${int(c.ref)} pedidos refeitos × ${rs(cR)}`, -c.gr], ['Gastos fixos', -P.fixos], [c.ex < 0 ? 'Economia com as medidas' : 'Custo mensal das medidas', -c.ex], ['Juros da máquina', -c.jl], ['Juros do banco', -c.j], ['Resultado do mês', c.r, 1], ['Investimento', -c.inv], ['Parte da dívida que foi paga', -c.am], ['Retirada de Sônia', -c.ret], [q < 0 ? 'O que saiu do caixa' : 'O que entrou no caixa', q, 1]].filter(x => x[2] || Math.round(x[1])); },
  celula: x => [`${pc(x.o[11].e, 1)} refeitos`, `menor caixa: ${mil(x.min)}`] };
  } });
}
