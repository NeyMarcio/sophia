/* ATENÇÃO: este arquivo revela o caso. Se você pretende jogar, não leia. */
{
const FATOR = { normal: 1, queda: .85, alta: 1.18 };
const BASE = { i: 30, antes: 24, novo: 34, baixo: 20, fds: 2600, sem: 1400, ef: .75, es: 2.2, paga: .68, imp: .05, dist: .5, gasto: 9.5, mb: .7, fixos: 62000, fixA: 59500, ret: 8000, caixa: 74000, volta: .5, migra: .08, combo: 11.6, mbc: .62, obra: 47000, conf: .14, juros: .06 };
CASOS.push({ id: 'cine', empresa: 'Cine Aurora', resumo: 'O cinema de uma cidade média está perdendo dinheiro, e o dono quer decidir o preço do ingresso até segunda.', nivel: 'inicial', tempo: '30 a 40 minutos', unidades: ['1.2', '2.1'],
  mercados: {
    normal: { nome: 'Filmes dentro do esperado', titulo: 'O calendário de filmes seguiu normal', texto: 'Houve estreias boas e estreias fracas, como em todo ano. O que mudar daqui em diante vem das escolhas do cinema.' },
    queda: { nome: 'Grandes estreias adiadas', titulo: 'Os estúdios adiaram as grandes estreias', texto: 'Três filmes muito esperados ficaram para o ano que vem. O público cai 15% em todos os dias.' },
    alta: { nome: 'Temporada de grandes filmes', titulo: 'Uma sequência de grandes filmes chegou', texto: 'As estreias caíram no gosto da cidade. A procura subiu 18% em todos os dias.' } },
  versoes: [BASE,
    { ...BASE, i: 32, antes: 26, novo: 36, baixo: 22, fds: 2500, sem: 1350, gasto: 10, combo: 12.2, fixos: 64500, fixA: 62000, caixa: 86000, obra: 49000 },
    { ...BASE, i: 28, antes: 22, novo: 32, baixo: 18, fds: 2750, sem: 1500, gasto: 9, combo: 11, fixos: 60500, fixA: 58200, caixa: 70000, obra: 46000 }],
  montar(P) {
const { mil, rs, un$, pc, int, dez, tab, nivel } = Caso;
const liq = p => p * P.paga * (1 - P.imp) * (1 - P.dist), bomb = P.gasto * P.mb, bombC = P.combo * P.mbc, deixa = p => liq(p) + bomb;
const eraF = P.fds * (P.i / P.antes) ** P.ef, eraS = P.sem * (P.i / P.antes) ** P.es, res0 = (P.fds + P.sem) * deixa(P.i) - P.fixos, resA = (eraF + eraS) * deixa(P.antes) - P.fixA;
function simular(m1, cen, m2 = m1, { volta = P.volta, ef = P.ef, conf = P.conf } = {}) {
  let cx = P.caixa, f = 1, s = 1; const pt = [cx], o = [], fatos = [], ini = k => m1.includes(k) ? 1 : m2.includes(k) ? 4 : 99;
  for (let t = 1; t <= 12; t++) {
    const id = k => t - ini(k), on = k => id(k) >= 0, m = t > 3 ? FATOR[cen] : 1, sobe = on('aumentar') && !on('voltar'), desce = on('voltar') && !on('aumentar');
    const pf = sobe ? P.novo : desce ? P.antes : P.i, ps = on('semana') ? P.baixo : pf, alvo = (p, e) => p >= P.i ? (p / P.i) ** -e : 1 + volta * ((p / P.i) ** -e - 1), anda = (x, a) => x + (a - x) * (a > x ? .4 : .7);
    f = anda(f, alvo(pf, ef)); s = anda(s, alvo(ps, P.es));
    let vf = P.fds * m * f * (id('poltronas') >= 2 ? 1 + conf : 1), vs = P.sem * m * s; const mg = on('semana') ? vf * P.migra : 0; vf -= mg; vs += mg;
    if (id('poltronas') === 1) { vf *= .8; vs *= .9; }
    const v = vf + vs, bil = vf * liq(pf) + vs * liq(ps), b = v * (on('combo') ? bombC : bomb), ex = on('combo') ? 500 : 0, inv = (id('combo') === 0 ? 1200 : 0) + (id('poltronas') === 0 ? P.obra : 0), j = cx - inv < 0 ? (inv - cx) * P.juros : 0, ret = cx < 0 ? P.ret / 2 : P.ret, r = bil + b - P.fixos - ex - j;
    cx += r - inv - ret; pt.push(cx); o.push({ vf, vs, v, bil, b, ex, inv, j, ret, r, pf, ps });
    if (cx < 0 && !fatos.length) fatos.push([t, 'O dinheiro em caixa acabou. O cinema entrou no limite do banco, a 6% ao mês, e Otávio cortou a própria retirada pela metade.']);
  }
  return { pt, o, fatos, fim: cx, min: Math.min(...pt) };
}
const hoje = P.fds + P.sem, era = eraF + eraS, dif = resA - res0;
const docs = [
['Mensagem do dono', `<p>"Há oito meses, passei o ingresso de ${rs(P.antes)} para ${rs(P.i)}, e nem assim a conta fecha. O pessoal só quer saber de ver filme no celular. Contra isso, não há o que fazer: quem ainda vem precisa pagar pelo cinema.</p><p>Penso em ${rs(P.novo)} a partir da semana que vem. Minha filha, Lia, acha loucura. Você desempata?"</p><p>Otávio, dono do Cine Aurora</p>`],
['Antes e depois do aumento', tab([['Ingresso inteiro', rs(P.antes), rs(P.i)], ['Público de sexta a domingo, por mês', dez(eraF), dez(P.fds)], ['Público de segunda a quinta, por mês', dez(eraS), dez(P.sem)], ['Gastos fixos', mil(P.fixA), mil(P.fixos)], ['Resultado do mês', mil(resA), mil(res0)]], ['', 'Há oito meses', 'Hoje']) + `<p>São duas salas, abertas todos os dias. Do resultado, Otávio retira ${mil(P.ret)} para viver. Há ${mil(P.caixa)} em caixa.</p>`],
['O que acontece com um ingresso', tab([['Ingresso inteiro', un$(P.i)], ['Média paga por pessoa, porque muitos têm direito à meia-entrada', un$(P.i * P.paga)], ['Imposto sobre a venda', pc(P.imp)], ['Parte da distribuidora do filme, depois do imposto', pc(P.dist)]]) + '<p>A distribuidora sempre ficou com a mesma parte. O cinema não decide isso sozinho.</p>'],
['A bomboniere', `<p>Cada pessoa que entra gasta, em média, <strong>${un$(P.gasto)}</strong> em pipoca, bebida e doces. De cada R$ 100 vendidos ali, sobram ${rs(P.mb * 100)} depois dos produtos e do imposto. Essa parte é toda do cinema.</p>`],
['Conversas no saguão', '<p><strong>Lia, que cuida da bilheteria:</strong> "Terça-feira era o dia das famílias e dos aposentados. Agora, tem sessão com nove pessoas. No sábado, a fila é quase a mesma."</p><p><strong>Marcos, projecionista:</strong> "As poltronas rangem. Tem gente que só vem quando o filme não passa em outro lugar."</p>'],
['Recorte do jornal', '<p>"O número de casas da cidade que assinam algum serviço de filmes pela internet cresceu 8% em um ano."</p>']];
const perguntas = {
  vizinha: ['Ligar para o cinema da cidade vizinha', 'O cinema da cidade vizinha', '<p>Ele tem tamanho parecido e passa os mesmos filmes. Não mexeu no preço neste ano. O público caiu <strong>3%</strong> em oito meses.</p>'],
  sumidos: ['Falar com quem deixou de vir', 'Quarenta antigos clientes', '<p>Lia procurou 40 pessoas do cadastro de aniversário. A resposta mais comum: "Para quatro pessoas, no meio da semana, ficou pesado". Seis disseram que preferem ver em casa. O cadastro reúne quem mais gostava do cinema.</p>'],
  ocupacao: ['Medir a ocupação das salas', 'Lugares ocupados', '<p>Nas noites de sexta e sábado, 6 de cada 10 lugares ficam ocupados. De segunda a quinta, menos de 1 em cada 10. Uma sessão custa quase o mesmo com a sala cheia ou vazia.</p>'],
  poltronas: ['Pedir um orçamento de poltronas', 'Orçamento das poltronas', `<p>Trocar as poltronas da sala maior custa ${mil(P.obra)}, com um mês de obra. O fornecedor diz que o público do fim de semana "sobe 20%, fácil". Um cliente dele, em outra cidade, contou que subiu perto de 14%.</p>`] };
const causas = { casa: 'As pessoas trocaram o cinema pelos filmes em casa.', preco: 'O ingresso mais caro afastou gente que também deixava dinheiro na bomboniere.', distribuidora: 'A distribuidora fica com uma parte grande demais do ingresso.', fixos: 'Os gastos fixos subiram e passaram do que o cinema suporta.' };
const fatos = [
[`Desde o aumento, o público de segunda a quinta caiu ${pc(1 - P.sem / eraS)}, e o do fim de semana, ${pc(1 - P.fds / eraF)}.`, { casa: ['contra', 'neutro'], preco: ['favor'], distribuidora: ['neutro', 'contra'], fixos: ['neutro', 'contra'] }, 'A queda veio com o preço e pesou mais nos dias de quem escolhe com o bolso. O costume de ver filmes em casa cresceria aos poucos, e em todos os dias.'],
[`Cada pessoa que entra deixa ${un$(bomb)} na bomboniere, livres para o cinema.`, { casa: ['neutro', 'favor'], preco: ['favor'], distribuidora: ['neutro'], fixos: ['neutro'] }, `Do ingresso de ${rs(P.i)}, ficam em média ${un$(liq(P.i))}. Quem deixa de vir leva embora os dois valores.`],
['A distribuidora fica com metade do ingresso.', { casa: ['neutro'], preco: ['neutro', 'favor'], distribuidora: ['favor', 'neutro'], fixos: ['neutro'] }, 'É muito, e já era assim quando o cinema dava lucro. O que não mudou não explica, sozinho, uma mudança.'],
[`Os gastos fixos subiram ${mil(P.fixos - P.fixA)} por mês.`, { casa: ['neutro', 'contra'], preco: ['neutro', 'contra'], distribuidora: ['neutro', 'contra'], fixos: ['favor'] }, `É uma parte da queda de ${mil(dif)} no resultado, e a menor delas.`],
['Mais casas da cidade assinam serviços de filmes.', { casa: ['favor'], preco: ['neutro', 'contra'], distribuidora: ['neutro', 'contra'], fixos: ['neutro', 'contra'] }, 'Combina com a explicação de Otávio. Mas um crescimento de 8% nas assinaturas dificilmente tira, em oito meses, tanta gente de um dia e tão pouca de outro.']];
const medidas = {
  aumentar: [`Aumentar o ingresso para ${rs(P.novo)}`, 'Vale todos os dias, já no primeiro mês, e não custa nada. Quem achar caro deixa de vir.'],
  voltar: [`Voltar o ingresso para ${rs(P.antes)}`, 'Vale todos os dias. O público volta aos poucos, e não se sabe se volta inteiro: parte criou outros hábitos. Junto com o aumento, uma medida anula a outra.'],
  semana: [`Cobrar ${rs(P.baixo)} de segunda a quinta`, 'O fim de semana continua com o preço que tiver. A volta do público é gradual. Alguns clientes do fim de semana devem mudar de dia para pagar menos.'],
  combo: ['Criar um combo de pipoca e bebida', `R$ 1.200 em material, mais R$ 500 por mês. O gasto por pessoa deve subir para ${un$(P.combo)}, e a margem cai para ${pc(P.mbc)}, por causa do desconto.`],
  poltronas: ['Trocar as poltronas da sala maior', `${mil(P.obra)} à vista. A obra atrapalha as sessões do segundo mês. A partir do terceiro, o fim de semana deve receber mais gente, e a promessa do fornecedor parece otimista.`] };
const riscos = { perder: 'Mais gente deixar de vir por causa do preço.', migra: 'Quem paga o preço cheio mudar de dia para pagar menos.', volta: 'Quem deixou de vir não voltar.', margem: 'A pessoa gastar o mesmo, agora com desconto.', caixa: 'O dinheiro em caixa acabar.', filmes: 'A distribuidora deixar de mandar filmes.' };
const previsoes = [
  { k: 'caixa', nome: 'caixa', t: `Dinheiro em caixa, comparado aos ${mil(P.caixa)} de hoje:`, ops: [['sobe', 'Maior'], ['igual', 'Parecido'], ['cai', 'Menor']] },
  { k: 'publico', nome: 'público', t: 'Público do mês 12, comparado ao de hoje:', ops: [['sobe', 'Maior'], ['igual', 'Parecido'], ['cai', 'Menor']] },
  { k: 'retirada', nome: 'retirada de Otávio', t: `O resultado do mês vai cobrir a retirada de ${mil(P.ret)}?`, ops: [['sim', 'Vai cobrir', 'Cobre'], ['nao', 'Não vai cobrir', 'Não cobre']] }];
const prever = r => ({ caixa: nivel(r.fim - P.caixa, 8000), publico: nivel(r.o[11].v / hoje - 1, .05), retirada: r.o[11].r >= P.ret ? 'sim' : 'nao' });
function avaliar(S) {
  const h = k => S.med.includes(k), so = h('aumentar') && !h('voltar');
  return Caso.julgar(S, { fatos, riscos, certa: 'preco', un: [['2.1'], ['2.1'], ['1.2'], ['2.1']], pista: 'A causa que você apontou não explica por que a queda foi tão diferente entre os dias. Calcule quanto cada pessoa que entra deixa no cinema, somando ingresso e bomboniere.',
    diag: { preco: `Antes, cada pessoa deixava ${un$(deixa(P.antes))}. Hoje, deixa ${un$(deixa(P.i))}. É mais por pessoa, com ${int(era - hoje)} pessoas a menos por mês. O resultado caiu ${mil(dif)}.</p><p>O que ainda conta: os gastos fixos subiram ${mil(P.fixos - P.fixA)}, e ver filmes em casa pesa um pouco todo ano.`, casa: `Você aceitou a explicação de Otávio. Ela tem parte da razão, mas não explica por que o meio da semana caiu ${pc(1 - P.sem / eraS)} e o fim de semana, só ${pc(1 - P.fds / eraF)}, logo depois do aumento.`, distribuidora: 'A distribuidora leva metade do ingresso hoje e levava metade quando o cinema dava lucro. É uma condição do negócio, e não o que mudou.', fixos: `Os gastos fixos subiram ${mil(P.fixos - P.fixA)}, e o resultado caiu ${mil(dif)}. Falta explicar a maior parte.` },
    dev: [so && 'perder', h('semana') && 'migra', (h('semana') || (h('voltar') && !h('aumentar'))) && 'volta', h('combo') && 'margem', (h('poltronas') || !S.med.length) && 'caixa'].filter(Boolean),
    alt: Caso.opcoes(S, [[so && !h('semana'), `Com ${rs(P.novo)}, cada pessoa deixaria ${un$(deixa(P.novo))}, em vez de ${un$(deixa(P.i))}. Para empatar, o cinema não poderia perder mais de ${pc(1 - deixa(P.i) / deixa(P.novo))} do público. O último aumento custou ${pc(1 - hoje / era)}.`, 'Calcule quanto público o cinema pode perder antes de o novo preço dar prejuízo. Compare com o que aconteceu da última vez.']],
      [[h('aumentar') && h('voltar'), 'Subir e baixar o mesmo ingresso ao mesmo tempo deixa tudo como está. Uma medida anula a outra.', 'Duas das medidas que você escolheu não funcionam juntas. Releia as condições de cada uma.'], [!S.med.length, `Hoje o resultado de ${mil(res0)} não cobre a retirada de ${mil(P.ret)}. Sem mudança, o caixa diminui todo mês.`, 'Não mudar nada também é uma decisão. Confira o que acontece com o caixa se tudo seguir como está.']],
      'Você tratou o ingresso e a bomboniere como uma conta só, ou mexeu no que a pessoa recebe. Os dois caminhos fazem sentido aqui.') });
}
const { comeco, depois } = Caso.diarios({
  aumentar: S => S.med.includes('voltar') ? [[0, 'O cartaz do preço novo foi impresso e jogado fora no mesmo dia.']] : [[0, `O ingresso passou a ${rs(P.novo)}. Na bilheteria, Lia passou a ouvir: "De novo?".`], [2, 'O fim de semana sentiu pouco. O meio da semana, bem mais.']],
  voltar: S => S.med.includes('aumentar') ? [] : [[0, `O ingresso voltou a ${rs(P.antes)}. No sábado, quem já vinha gostou da notícia e pagou menos.`], [3, 'Algumas famílias voltaram. Outras ainda não souberam que o preço baixou.']],
  semana: () => [[0, `O cartaz "Segunda a quinta, ${rs(P.baixo)}" foi para a porta e para o grupo de mensagens da cidade.`], [2, 'Os aposentados reapareceram na sessão das 15h. Uma turma que vinha aos sábados passou para a quarta.']],
  combo: () => [[0, 'O combo entrou no cardápio. A fila da pipoca anda mais devagar.'], [2, 'Metade dos que levam o combo já comprava pipoca. A outra metade não comprava nada.']],
  poltronas: () => [[0, `Otávio pagou ${mil(P.obra)} pelas poltronas.`], [1, 'A sala maior ficou em obras, e várias sessões foram para a sala pequena.'], [2, 'As poltronas novas estrearam. Marcos sentou em todas.']] },
(S, r, fase) => fase === 1 ? [...(S.med.length ? [] : [[2, `Otávio retirou ${mil(P.ret)}, mais do que o mês deixou.`]]), [3, `O cinema recebeu ${dez(r.o[2].v)} pessoas no mês. Antes da decisão, eram ${dez(hoje)}.`]]
  : [[8, r.o[7].vs > P.sem * 1.25 ? 'Uma escola perguntou se pode trazer turmas às quartas.' : 'Na terça, uma sessão começou com quatro pessoas. O projetor custa o mesmo.'], [12, r.o[11].r >= P.ret ? 'O resultado do mês cobre a retirada de Otávio.' : 'O resultado do mês não cobre a retirada de Otávio. A diferença sai do caixa.']]);
function efeitos(S, r) { const h = k => S.med2.includes(k), u = r.o[11]; return [
  u.vs > P.sem * 1.15 ? [1, 'Acesso ao cinema', 'Famílias e aposentados, que tinham parado de vir, cabem de novo na conta.'] : u.vs < P.sem * .92 ? [-1, 'Acesso ao cinema', 'O cinema ficou para menos gente e para menos dias.'] : [0, 'Acesso ao cinema', 'Quem parou de vir pelo preço continua fora.'],
  h('poltronas') ? [1, 'Experiência na sala', 'As poltronas novas viraram assunto na cidade. A sala pequena ainda range.'] : [0, 'Experiência na sala', 'As poltronas são as mesmas, e a reclamação também.'],
  u.r >= P.ret ? [1, 'Tranquilidade de Otávio', 'O cinema voltou a sustentar a família.'] : [-1, 'Tranquilidade de Otávio', 'Ele vive de uma reserva que diminui.'],
  h('semana') && h('aumentar') && !h('voltar') ? [-1, 'Imagem do preço', 'A diferença entre os dias ficou grande, e quem só pode ir no sábado reclama.'] : [0, 'Imagem do preço', h('semana') ? 'Todos entendem a regra: ela depende do dia, e não da pessoa.' : 'O preço é um só e fácil de explicar.']]; }
return { docs, perguntas, maxPerg: 2, causas, fatos, medidas, riscos, previsoes, prever, avaliar, simular, comeco, depois, efeitos, meio: 3, fim: 12, unPrevisao: ['2.1'],
  fonte: 'Empresa, pessoas e números inventados para o exercício. A divisão do ingresso com a distribuidora varia de contrato para contrato. Aqui, é uma premissa.',
  curto: { nada: 'manter como está', aumentar: 'ingresso mais caro', voltar: 'preço antigo', semana: 'preço menor na semana', combo: 'combo', poltronas: 'poltronas novas' },
  textos: { investigar: '<p>Otávio pediu que você desempate. Leia o dossiê inteiro antes de concordar com alguém.</p><p>Até segunda, só dá tempo de buscar <strong>duas</strong> informações. Escolha as que poderiam mudar a sua opinião.</p>',
    pergunta: 'Por que o cinema passou a perder dinheiro?', diagnosticar: '<p>O ingresso ficou mais caro, e o resultado piorou. Pegue papel e calcule quanto uma pessoa deixa no cinema antes de escolher. Aponte a causa que explica a maior parte.</p>',
    decisao: 'O que o Cine Aurora deve fazer?', decidir: '<p>Combine quantas medidas quiser, ou nenhuma. Pense em quem vem, em que dia, e em quanto deixa além do ingresso. A meia-entrada é um direito e continua valendo sobre qualquer preço.</p>',
    mudar: '<p>O que já foi feito não se desfaz. Você pode acrescentar medidas, com os mesmos custos e prazos.</p>' },
  exemplos: { basica: '"Aumentaria o ingresso porque os custos subiram e o cinema precisa de mais receita."', solida: `"Cada pessoa deixa ${un$(deixa(P.i))}, e só ${un$(liq(P.i))} vêm do ingresso. O meio da semana perdeu ${pc(1 - P.sem / eraS)} do público, com a sala vazia. Baixaria o preço só nesses dias. Descartei o preço único menor, porque daria desconto a quem já vem no sábado. Se em três meses a semana não crescer um terço, desisto."` },
  premissas: [{ k: 'volta', t: 'Parte do público perdido que volta quando o preço baixa', min: .1, max: 1, passo: .1, ini: P.volta, f: v => pc(v) }, { k: 'ef', t: 'Reação do fim de semana ao preço (quanto maior, mais gente desiste)', min: .2, max: 1.6, passo: .05, ini: P.ef, f: v => v.toLocaleString('pt-BR') }, { k: 'conf', t: 'Público a mais no fim de semana com as poltronas', min: 0, max: .3, passo: .02, ini: P.conf, f: v => pc(v) }],
  modelo: `<ul><li>Quem escolhe o meio da semana reage muito mais ao preço do que quem vai no fim de semana. A diferença foi medida no último aumento.</li><li>Quando o preço sobe, a queda aparece quase toda em dois meses. Quando baixa, a volta é mais lenta, e só ${pc(P.volta)} do público perdido retorna.</li><li>Com o preço menor de segunda a quinta, ${pc(P.migra)} do fim de semana muda de dia.</li><li>Sessões cheias não chegam a deixar gente de fora.</li><li>O mercado muda no mês 4 e fica assim até o 12.</li><li>Caixa negativo paga 6% ao mês, e Otávio retira só metade.</li></ul><p><strong>O que ficou de fora:</strong> diferença entre os filmes, férias escolares, publicidade na tela e desgaste das poltronas antigas.</p>`,
  foiBem: r => r.fim >= P.caixa && r.o[11].r >= P.ret,
  indicadores: (r, t) => [[mil(r.pt[t]), 'em caixa'], [mil(r.o[t - 1].r), `de resultado no mês, antes da retirada de ${mil(P.ret)}`], [dez(r.o[t - 1].v), `pessoas no mês. No começo, eram ${dez(hoje)}`]],
  conta: (r, t) => { const c = r.o[t - 1], q = r.pt[t] - r.pt[t - 1]; return [['Ingressos, depois do imposto e da distribuidora', c.bil], [`Bomboniere, já sem os produtos: ${int(c.v)} pessoas`, c.b], ['Gastos fixos', -P.fixos], ['Custo mensal das medidas', -c.ex], ['Juros do banco', -c.j], ['Resultado do mês', c.r, 1], ['Investimento', -c.inv], ['Retirada de Otávio', -c.ret], [q < 0 ? 'O que saiu do caixa' : 'O que entrou no caixa', q, 1]].filter(x => x[2] || Math.round(x[1])); },
  celula: x => [`${dez(x.o[11].v)} pessoas por mês`, mil(x.o[11].r) + ' no último mês'] };
  } });
}
