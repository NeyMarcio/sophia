/* ATENÇÃO: este arquivo revela o caso. Se você pretende jogar, não leia. */
{
const BASE = { q: 18, nf: 9.5, ns: 20.5, dF: 188, dS: 112, preco: 320, alto: 370, baixo: 250, site: .7, siteA: .4, com: .18, mais: .05, volta: .5, custo: 62, tx: .08, fixos: 51500, fixA: 50000, ret: 8000, caixa: 46000, el: .6, g: .6, conv: .5, convR: .35, ben: .05, dir0: 4800, dirm: 900, prog: .18, juros: .06 };
CASOS.push({ id: 'pousada', empresa: 'Pousada Pedra Azul', resumo: 'Uma pousada na serra vende mais diárias do que nunca e lucra menos. O site de reservas ofereceu um programa especial.', nivel: 'intermediario', tempo: '45 a 60 minutos', unidades: ['2.1', '7.2', '7.6'],
  mercados: {
    normal: { nome: 'Procura estável', titulo: 'A serra segue com o movimento de sempre', texto: 'Nenhuma pousada abriu ou fechou por perto. O que mudar daqui em diante vem das escolhas de Vilma.' },
    comissao: { nome: 'Site cobra mais', titulo: 'O site de reservas aumentou a comissão', texto: 'Todas as pousadas da região passam a pagar mais cinco pontos percentuais por reserva feita nele.' },
    baixa: { nome: 'Estrada em obras', titulo: 'A estrada da serra entrou em obras', texto: 'A viagem demora uma hora a mais, sem data para terminar. A procura caiu 15%, no fim de semana e fora dele.' } },
  versoes: [BASE,
    { ...BASE, q: 20, dF: 209, dS: 118, preco: 300, alto: 350, baixo: 235, custo: 58, fixos: 52800, fixA: 51200, caixa: 48000 },
    { ...BASE, q: 16, dF: 168, dS: 104, preco: 350, alto: 405, baixo: 275, custo: 68, fixos: 51000, fixA: 49600, caixa: 44000 }],
  montar(P) {
const { mil, rs, pc, int, tab, nivel } = Caso, capF = P.q * P.nf, capS = P.q * P.ns;
function simular(m1, cen, m2 = m1, { conv = P.conv, g = P.g, el = P.el } = {}) {
  let cx = P.caixa, k = 0; const pt = [cx], o = [], fatos = [], ini = x => m1.includes(x) ? 1 : m2.includes(x) ? 4 : 99;
  for (let t = 1; t <= 12; t++) {
    const id = x => t - ini(x), on = x => id(x) >= 0, m = t > 3 && cen === 'baixa' ? .85 : 1, com = P.com + (t > 3 && cen === 'comissao' ? .05 : 0) + (on('programa') ? P.mais : 0);
    const alvo = Math.min(.85, (on('direto') ? conv : 0) + (on('retorno') ? P.convR + (on('direto') ? .08 : -.05) : 0)); k += (alvo - k) * .4;
    const pf = on('fds') ? P.alto : P.preco, ps = on('semana') ? P.baixo : P.preco, dir = 1 - P.site, vis = on('programa') ? 1 + P.prog : 1;
    const parte = (d, cap) => { const D = d * dir, R = d * P.site * P.volta, N = d * P.site * (1 - P.volta) * vis, tot = D + R + N, f = Math.min(1, cap / tot); return { n: tot * f, s: (R * (1 - k) + N) * f, r: (R * k + D * .4) * f, fora: tot * (1 - f) }; };
    const F = parte(P.dF * m * (pf / P.preco) ** -el, capF * .97), S = parte(P.dS * m * (on('semana') ? 1 + g : 1), capS);
    const dia = F.n * pf + S.n * ps, cs = (F.s * pf + S.s * ps) * com, tx = dia * P.tx, cu = (F.n + S.n) * P.custo, ben = on('retorno') ? (F.r * pf + S.r * ps) * P.ben : 0, ex = (on('direto') ? P.dirm : 0) + (on('semana') ? 400 : 0), inv = id('direto') === 0 ? P.dir0 : 0;
    const j = cx - inv < 0 ? (inv - cx) * P.juros : 0, ret = cx < 0 ? P.ret / 2 : P.ret, r = dia - tx - cs - cu - ben - P.fixos - ex - j; cx += r - inv - ret; pt.push(cx);
    o.push({ n: F.n + S.n, F, S, dia, tx, cs, cu, ben, ex, inv, j, ret, r, ps: (F.s + S.s) / (F.n + S.n), com });
    if (cx < 0 && !fatos.length) fatos.push([t, 'O caixa ficou negativo. A pousada entrou no limite do banco, a 6% ao mês, e Vilma cortou a própria retirada pela metade.']);
  }
  return { pt, o, fatos, fim: cx, min: Math.min(...pt) };
}
const H = simular([], 'normal').o[0], nA = H.n * .97, pA = P.preco * .97, diaA = nA * pA, csA = diaA * P.siteA * P.com, resA = diaA * (1 - P.tx) - csA - nA * P.custo - P.fixA, deixaD = P.preco * (1 - P.tx) - P.custo, deixaS = deixaD - P.preco * P.com, volta = H.n * P.site * P.volta;
const docs = [
['Mensagem da dona', `<p>"Nunca vendemos tantas diárias. No fim de semana, a pousada lota, e eu ainda digo não por telefone. No fim do mês, sobra menos do que há dois anos.</p><p>O site de reservas me convidou para o programa especial dele: apareço antes das outras e pago um pouco mais. Meu sócio, Hélio, diz que o vilão é a lavanderia, que ficou cara. Aceito o convite? O prazo é domingo."</p><p>Vilma, dona da Pousada Pedra Azul</p>`],
['Dois anos em uma tabela', tab([['Diárias vendidas por mês', int(nA), int(H.n)], ['Preço médio da diária', rs(pA), rs(P.preco)], ['Reservas pelo site', pc(P.siteA), pc(P.site)], ['Comissões pagas ao site', mil(csA), mil(H.cs)], ['Gastos fixos', mil(P.fixA), mil(P.fixos)], ['Resultado do mês', mil(resA), mil(H.r)]], ['', 'Há dois anos', 'Hoje']) + `<p>Vilma retira ${mil(P.ret)} por mês. Há ${mil(P.caixa)} em caixa.</p>`],
['Quando a pousada enche', tab([['Sextas, sábados e feriados', int(capF), int(H.F.n), int(P.dF - H.F.n) + ' recusadas'], ['Outros dias', int(capS), int(H.S.n), 'nenhuma recusada']], ['Por mês', 'Diárias que cabem', 'Vendidas', 'Procura a mais']) + `<p>São ${P.q} quartos. O preço é o mesmo todos os dias: ${rs(P.preco)}.</p>`],
['O que custa uma diária', tab([['Café da manhã, lavanderia e limpeza', rs(P.custo)], ['Impostos e cartão', pc(P.tx)], ['Comissão do site, quando a reserva vem dele', pc(P.com)]]) + '<p>Há dois anos, a lavanderia custava R$ 6 a menos por diária.</p>'],
['Convite do site', `<p>"Entre no Programa Destaque! Sua pousada aparece no topo da busca. Parceiros recebem até ${pc(P.prog)} mais reservas de novos hóspedes. A comissão passa de ${pc(P.com)} para ${pc(P.com + P.mais)} em <strong>todas</strong> as reservas feitas pelo site."</p><p>O contrato atual pede que o preço aberto ao público, no site da pousada, não seja menor do que o do site de reservas. Vantagens para hóspedes cadastrados são permitidas.</p>`],
['Conversas na recepção', '<p><strong>Dirce, recepcionista:</strong> "Seu Amauri vem todo mês de junho. Este ano, reservou pelo site. Perguntei por quê, e ele disse: \'É o que aparece no celular\'."</p><p><strong>Hélio, sócio:</strong> "A lavanderia subiu demais. Se a gente lavasse aqui, o lucro voltava."</p>'],
['O jardim', '<p>O jardim da pousada saiu na capa de uma revista de decoração em 2019.</p>']];
const perguntas = {
  quem: ['Cruzar as reservas do site com o caderno de hóspedes', 'Quem reserva pelo site', `<p>Das reservas do último trimestre feitas pelo site, <strong>${pc(P.volta)}</strong> são de pessoas que já tinham se hospedado na pousada. Há dois anos, quase todas elas ligavam.</p>`],
  recusa: ['Perguntar às pessoas recusadas quanto pagariam', 'Quem ficou sem quarto', `<p>Dirce ligou para 20 pessoas que não acharam vaga no sábado. Onze ficaram em outra pousada da serra, e pagaram entre ${rs(P.alto - 20)} e ${rs(P.alto + 40)}.</p>`],
  vazio: ['Testar um preço menor em duas semanas comuns', 'Duas semanas de teste', `<p>Com ${rs(P.baixo)} de domingo a quinta, a pousada vendeu ${pc(P.g + .08)} mais diárias nesses dias. Parte dos hóspedes era de cidades próximas, e a notícia correu em um grupo. Duas semanas são pouco para saber se isso dura.</p>`],
  vizinha: ['Conversar com uma pousada que entrou no programa', 'Uma pousada do programa', '<p>"No começo, veio mais gente. Depois, metade da serra entrou no programa, e todo mundo voltou para o mesmo lugar na busca, pagando mais. No sábado, eu já lotava antes."</p>'] };
const causas = { canal: 'Hóspedes que já conhecem a pousada passaram a reservar pelo site, com comissão.', lavanderia: 'O custo de cada diária subiu, por causa da lavanderia.', procura: 'Falta procura: a pousada precisa aparecer mais.', fixos: 'Os gastos fixos cresceram demais.' };
const fatos = [
[`As reservas pelo site passaram de ${pc(P.siteA)} para ${pc(P.site)}, com quase as mesmas diárias.`, { canal: ['favor'], lavanderia: ['neutro', 'contra'], procura: ['contra', 'neutro'], fixos: ['neutro', 'contra'] }, `Uma diária reservada direto deixa ${rs(deixaD)}. Pelo site, ${rs(deixaS)}. O site trouxe pouca gente a mais: ele mudou o caminho de quem já vinha.`],
['Um hóspede de todo ano reservou pelo site porque "é o que aparece no celular".', { canal: ['favor'], lavanderia: ['neutro'], procura: ['neutro', 'contra'], fixos: ['neutro'] }, 'É uma história só, e mostra um caminho possível. Vale conferir quantos são como ele.'],
['A lavanderia custa R$ 6 a mais por diária.', { canal: ['neutro'], lavanderia: ['favor'], procura: ['neutro'], fixos: ['neutro'] }, `São ${mil(6 * H.n)} por mês. As comissões cresceram ${mil(H.cs - csA)}.`],
['No fim de semana, a pousada recusa hóspedes. Nos outros dias, sobram quartos.', { canal: ['neutro'], lavanderia: ['neutro'], procura: ['contra', 'neutro'], fixos: ['neutro'] }, 'A procura existe, e não está distribuída. Aparecer mais no sábado só aumentaria as recusas.'],
[`Os gastos fixos subiram ${mil(P.fixos - P.fixA)}.`, { canal: ['neutro', 'contra'], lavanderia: ['neutro'], procura: ['neutro'], fixos: ['favor'] }, 'Conta, e é bem menos do que o aumento das comissões.'],
['O jardim saiu em uma revista em 2019.', { canal: ['neutro'], lavanderia: ['neutro'], procura: ['neutro'], fixos: ['neutro'] }, 'Bonito, antigo e sem ligação com o resultado de agora.']];
const medidas = {
  programa: ['Entrar no programa do site', `Mais ${int(P.mais * 100)} pontos percentuais de comissão em todas as reservas do site, já neste mês. Deve trazer mais hóspedes novos. No fim de semana, não há quarto para eles.`],
  direto: ['Criar um caminho fácil para reservar direto', `${mil(P.dir0)} para um sistema simples de reservas no site da pousada e nas mensagens, mais ${rs(P.dirm)} por mês. Só ajuda com quem já conhece a pousada, e não se sabe quantos vão usar.`],
  retorno: ['Dar uma vantagem a quem volta e reserva direto', `Hóspedes cadastrados ganham saída mais tarde e um jantar, o que custa perto de ${pc(P.ben)} da diária. Quem já reservaria direto também recebe.`],
  semana: [`Cobrar ${rs(P.baixo)} de domingo a quinta`, 'Vale para todos os canais, o que o contrato permite. São R$ 400 por mês em divulgação. O aumento da procura é incerto.'],
  fds: [`Cobrar ${rs(P.alto)} nas sextas, nos sábados e nos feriados`, 'Vale para todos os canais. Alguns hóspedes vão desistir. Hoje, há mais procura do que quartos nesses dias.'] };
const riscos = { depende: 'A pousada depender ainda mais de um site que muda as regras quando quer.', uso: 'Poucos hóspedes trocarem o site pela reserva direta.', presente: 'Dar a vantagem a quem já reservaria direto.', habito: 'O preço menor da semana virar o preço que todos esperam.', caro: 'O fim de semana deixar de lotar com o preço novo.', comissao: 'As comissões continuarem a crescer.', planta: 'As plantas do jardim não resistirem ao frio.' };
const previsoes = [
  { k: 'site', nome: 'parte do site', t: `Parte das reservas que virá do site no mês 12, hoje em ${pc(P.site)}:`, ops: [['cai', 'Menor'], ['igual', 'Parecida'], ['sobe', 'Maior']] },
  { k: 'res', nome: 'resultado do mês', t: `Resultado do mês 12, comparado aos ${mil(H.r)} de hoje:`, ops: [['sobe', 'Maior'], ['igual', 'Parecido'], ['cai', 'Menor']] },
  { k: 'diarias', nome: 'diárias vendidas', t: `Diárias vendidas no mês 12, hoje ${int(H.n)}:`, ops: [['sobe', 'Mais'], ['igual', 'Parecido'], ['cai', 'Menos']] }];
const prever = r => ({ site: nivel(r.o[11].ps - P.site, .03), res: nivel(r.o[11].r - H.r, 2000), diarias: nivel(r.o[11].n / H.n - 1, .05) });
function avaliar(S) {
  const h = k => S.med.includes(k), canal = h('direto') || h('retorno'), nov = H.S.n * P.site * (1 - P.volta) * P.prog;
  return Caso.julgar(S, { fatos, riscos, certa: 'canal', un: [['7.2'], ['7.2'], ['2.1', '7.6'], ['7.2']], pista: 'A causa que você apontou não explica por que as vendas subiram e o resultado caiu. Compare o que cada linha da tabela de dois anos tirou do resultado.',
    diag: { canal: `As comissões subiram ${mil(H.cs - csA)}, e o resultado caiu ${mil(resA - H.r)}. Cada diária que troca o telefone pelo site deixa ${rs(P.preco * P.com)} a menos, com o mesmo hóspede no mesmo quarto.</p><p>O que ainda conta: a lavanderia e os gastos fixos também subiram, e o preço único desperdiça a diferença entre os dias.`, lavanderia: `Você aceitou a explicação de Hélio. A lavanderia custa ${mil(6 * H.n)} a mais por mês. As comissões custam ${mil(H.cs - csA)} a mais.`, procura: `A pousada recusa ${int(P.dF - H.F.n)} diárias por mês no fim de semana. Há procura. Ela chega nos dias errados e pelo caminho mais caro.`, fixos: `Os gastos fixos subiram ${mil(P.fixos - P.fixA)}. É a menor parte da queda.` },
    dev: [h('programa') && 'depende', !canal && 'comissao', h('direto') && 'uso', h('retorno') && 'presente', h('semana') && 'habito', h('fds') && 'caro'].filter(Boolean),
    alt: Caso.opcoes(S, [[h('programa'), `O programa cobra ${int(P.mais * 100)} pontos percentuais a mais de todas as reservas do site: cerca de ${mil(H.cs / P.com * P.mais)} por mês. Em troca, traria umas ${int(nov)} diárias a mais fora do fim de semana, que deixam ${mil(nov * (deixaS - P.preco * P.mais))}. No sábado, não cabe mais ninguém.`, 'O convite cobra a mais só das reservas novas ou de todas? Faça a conta dos dois lados e veja em que dias há quarto para vender.']],
      [[!S.med.length, 'Recusar o convite evita uma piora. As reservas de quem já conhece a pousada continuam a pagar comissão.', 'Não mudar nada também é uma decisão. Veja para onde a parte do site está indo.'], [!canal, 'O preço por dia ajuda, e bastante. Mas o hóspede antigo continua a chegar pelo caminho mais caro, que foi o que mudou em dois anos.', 'Compare o que a sua decisão muda com a linha da tabela que mais cresceu em dois anos.']],
      `Você cuidou do caminho pelo qual o hóspede chega.${h('fds') || h('semana') ? ' E usou o preço para separar os dias cheios dos vazios.' : ''}`) });
}
const { comeco, depois } = Caso.diarios({
  programa: () => [[0, 'A pousada subiu para o topo da busca. O telefone de Vilma não para de avisar.'], [2, 'Duas pousadas vizinhas entraram no mesmo programa.'], [5, 'A pousada voltou para a segunda página da busca. A comissão continua a mesma do primeiro dia.']],
  direto: () => [[0, 'O botão "Reservar" apareceu no site da pousada. Dirce testou três vezes.'], [2, 'Seu Amauri reservou direto. "Bem mais fácil do que eu pensava."']],
  retorno: () => [[0, 'Cada hóspede recebe um cartão na saída: "Na próxima, fale direto com a gente".'], [3, 'O jantar para quem volta deu trabalho à cozinha e rendeu elogios.']],
  semana: () => [[0, `De domingo a quinta, a diária passou a ${rs(P.baixo)}.`], [2, 'Um casal de aposentados ficou de segunda a sexta. Disse que a serra sem trânsito é outra.']],
  fds: () => [[0, `O fim de semana passou a ${rs(P.alto)}. Dirce esperava reclamações e recebeu duas.`]] },
(S, r, fase) => fase === 1 ? [...(S.med.includes('programa') ? [] : [[1, 'O prazo do convite passou. O site mandou outro, igual, na semana seguinte.']]), [3, `Foram ${int(r.o[2].n)} diárias no mês, e ${mil(r.o[2].cs)} em comissões.`]]
  : [[9, r.o[8].F.fora > 3 ? 'Mais um sábado com gente procurando quarto e a pousada cheia.' : 'No sábado, sobraram dois quartos.'], [12, `A parte do site está em ${pc(r.o[11].ps)}. O resultado do mês foi de ${mil(r.o[11].r)}.`]]);
function efeitos(S, r) { const h = k => S.med2.includes(k), u = r.o[11]; return [
  u.ps < P.site - .05 ? [1, 'Independência do site', 'Se o site mudar as regras amanhã, a pousada ainda tem como falar com quem já veio.'] : [-1, 'Independência do site', 'Quem decide o que o hóspede vê primeiro continua sendo outra empresa.'],
  h('retorno') || h('direto') ? [1, 'Relação com os hóspedes', 'Dirce voltou a saber quem chega antes de a pessoa chegar.'] : [0, 'Relação com os hóspedes', 'Muitos hóspedes antigos aparecem na lista como se fossem novos.'],
  h('semana') ? [-1, 'Trabalho da equipe', 'A folga dos dias vazios acabou. A arrumadeira pediu uma ajudante nas quartas.'] : [0, 'Trabalho da equipe', 'O ritmo é o de sempre: correria no sábado e silêncio na terça.'],
  u.r >= P.ret ? [1, 'Tranquilidade de Vilma', 'O resultado do mês cobre a retirada dela.'] : [-1, 'Tranquilidade de Vilma', 'Ela retira mais do que a pousada deixa.']]; }
return { docs, perguntas, maxPerg: 2, causas, fatos, medidas, riscos, previsoes, prever, avaliar, simular, comeco, depois, efeitos, meio: 3, fim: 12, unPrevisao: ['7.6'],
  fonte: 'Empresa, pessoas, números e regras do contrato inventados para o exercício. Comissões e cláusulas variam de site para site.',
  curto: { nada: 'manter como está', programa: 'programa do site', direto: 'reserva direta', retorno: 'vantagem para quem volta', semana: 'semana mais barata', fds: 'fim de semana mais caro' },
  textos: { investigar: '<p>Vilma precisa responder ao site até domingo. Leia o dossiê inteiro: a tabela de dois anos e a dos dias cheios contam histórias diferentes.</p><p>Só dá tempo de buscar <strong>duas</strong> informações.</p>',
    pergunta: 'Por que sobra menos, com mais diárias vendidas?', diagnosticar: '<p>Várias coisas mudaram em dois anos. Calcule quanto cada uma tirou do resultado e aponte a que pesou mais.</p>',
    decisao: 'O que a Pedra Azul deve fazer?', decidir: '<p>Responda ao convite e diga o que mais faria. Vale combinar medidas, ou não fazer nenhuma. Pense em que dias há quarto para vender e em quanto cada caminho de reserva deixa.</p>',
    mudar: '<p>O que já foi feito não se desfaz. Você pode acrescentar medidas, com os mesmos custos. O convite do site continua de pé.</p>' },
  exemplos: { basica: '"Entraria no programa porque mais visibilidade traz mais reservas."', solida: `"Uma reserva direta deixa ${rs(deixaD)}, e uma pelo site, ${rs(deixaS)}. O programa cobraria mais de todas, e o sábado já lota. Recusaria e facilitaria a reserva direta de quem volta. Descartei lavar a roupa aqui: a lavanderia pesa ${mil(6 * H.n)}, e as comissões cresceram ${mil(H.cs - csA)}. Se em quatro meses o site não cair para menos de ${pc(P.site - .08)} das reservas, mudo a oferta."` },
  premissas: [{ k: 'conv', t: 'Hóspedes antigos que trocam o site pela reserva direta', min: 0, max: .8, passo: .05, ini: P.conv, f: v => pc(v) }, { k: 'g', t: 'Aumento da procura com a semana mais barata', min: 0, max: 1, passo: .05, ini: P.g, f: v => pc(v) }, { k: 'el', t: 'Reação ao preço no fim de semana (quanto maior, mais gente desiste)', min: 0, max: 3, passo: .2, ini: P.el, f: v => v.toLocaleString('pt-BR') }],
  modelo: `<ul><li>No fim de semana, a pousada vende no máximo 97% dos quartos. A procura a mais se perde.</li><li>Os hóspedes antigos que reservam pelo site são ${pc(P.volta)} das reservas dele. Só eles trocam de caminho, e aos poucos.</li><li>A vantagem para quem volta também é paga a 40% dos que já reservavam direto.</li><li>O programa aumenta as reservas de hóspedes novos em ${pc(P.prog)} e cobra mais de todas as reservas do site.</li><li>O mercado muda no mês 4 e fica assim até o 12.</li><li>Caixa negativo paga 6% ao mês.</li></ul><p><strong>O que ficou de fora:</strong> diferença entre estações do ano, cancelamentos, perda de posição na busca por recusar o programa e efeito das avaliações.</p>`,
  foiBem: r => r.o[11].r > H.r + 1000 && r.fim >= 0,
  indicadores: (r, t) => [[mil(r.pt[t]), 'em caixa'], [mil(r.o[t - 1].r), `de resultado no mês, antes da retirada de ${mil(P.ret)}`], [pc(r.o[t - 1].ps), `das reservas pelo site. No começo, eram ${pc(P.site)}`]],
  conta: (r, t) => { const c = r.o[t - 1], q = r.pt[t] - r.pt[t - 1]; return [[`${int(c.n)} diárias vendidas`, c.dia], ['Impostos e cartão', -c.tx], [`Comissão do site, a ${pc(c.com)}`, -c.cs], ['Café da manhã, lavanderia e limpeza', -c.cu], ['Vantagens para quem volta', -c.ben], ['Gastos fixos', -P.fixos], ['Custo mensal das medidas', -c.ex], ['Juros do banco', -c.j], ['Resultado do mês', c.r, 1], ['Investimento', -c.inv], ['Retirada de Vilma', -c.ret], [q < 0 ? 'O que saiu do caixa' : 'O que entrou no caixa', q, 1]].filter(x => x[2] || Math.round(x[1])); },
  celula: x => [`${pc(x.o[11].ps)} das reservas pelo site`, mil(x.o[11].r) + ' no último mês'] };
  } });
}
