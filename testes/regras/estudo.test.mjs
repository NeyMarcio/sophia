import { AGORA, DIA, resposta } from './apoio.mjs';
import test, { beforeEach, mock } from 'node:test';
import assert from 'node:assert/strict';
const { UID, QID, QS } = await import('../../src/nucleo/catalogo.js');
const P = await import('../../src/nucleo/progresso.js');
const { un, registro, certasDe, pronta, conta, descobrir, seguinte } = await import('../../src/nucleo/estudo.js');
const { prazo, pendentes } = await import('../../src/nucleo/revisao.js');
const { sortear, elegiveis } = await import('../../src/nucleo/sorteio.js');
const { competencias } = await import('../../src/nucleo/competencias.js');
const X = await import('../../src/nucleo/exercicio.js');
await import('../../src/nucleo/casos.js'); await import('../../src/nucleo/ferramentas.js');

mock.timers.enable({ apis: ['Date'], now: AGORA });
beforeEach(() => { mock.timers.setTime(AGORA); P.substituir(P.novo()); });
const responder = (...l) => P.E.tentativas.push(...l);

test('ler não cria registros', () => { un('1.1'); un('nada'); seguinte(); assert.deepEqual(P.E.unidades, {}); registro('1.1').sec = 2; assert.equal(un('1.1').sec, 2); assert.equal(un('1.2').sec, 0); });
test('prazo de revisão depende do acerto e da confiança', () => {
  const dias = (ok, conf) => { const t = resposta('1.1-01', 0, ok, conf); P.E.tentativas = [t]; return (prazo(t) - t.t) / DIA; };
  assert.deepEqual([dias(true, 3), dias(true, 2), dias(true, 1), dias(false, 1), dias(false, 2), dias(false, 3)], [21, 7, 7, 3, 3, 1]);
});
test('acertar no mesmo dia do erro é treino: não conta e volta em um dia', () => {
  const erro = resposta('1.1-01', 0, false), depois = { ...resposta('1.1-01', 0, true), t: AGORA + 6e4 }, amanha = resposta('1.1-01', 1, true); responder(erro, depois, amanha);
  assert.deepEqual([conta(depois), conta(amanha)], [false, true]); assert.equal((prazo(depois) - depois.t) / DIA, 1);
});
test('pendentes: só o que venceu, erros primeiro e, entre eles, os de confiança alta', () => {
  responder(resposta('1.1-01', -30, true, 3), resposta('1.1-02', -5, false, 1), resposta('1.1-05', -5, false, 3), resposta('1.1-07', -1, true, 1));
  assert.deepEqual(pendentes().map(q => q.id), ['1.1-05', '1.1-02', '1.1-01']);
});
test('data no futuro, de um relógio errado, não some das revisões', () => { responder(resposta('1.1-01', 400, false, 3)); assert.equal(pendentes().length, 1); responder(resposta('1.1-01', 0, true)); assert.equal(pendentes().length, 0, 'depois de respondida de novo, segue o prazo normal'); });
test('unidade concluída: leitura e dois acertos de primeira', () => {
  const [a, b] = UID['1.2'].exercicios.filter(q => q.tipo === 'escolha' && !q.oraculo).map(q => q.id); responder(resposta(a, -2, true)); assert.equal(certasDe(UID['1.2']), 1);
  responder(resposta(b, -2, true)); assert.equal(pronta(UID['1.2']), false, 'faltou a leitura'); registro('1.2').conceito = AGORA; assert.equal(pronta(UID['1.2']), true);
});
test('o Oráculo só sorteia o que foi estudado, sem escrita, e prefere não repetir', () => {
  assert.equal(sortear('misto').vazio, 'nada'); registro('1.1').conceito = AGORA; const pode = new Set(elegiveis('misto').map(q => q.id)); assert.ok(pode.size > 5);
  let antes = ''; for (let i = 0; i < 60; i++) { const { q } = sortear('misto'); assert.ok(pode.has(q.id) && q.tipo !== 'escrita' && (q.liga || [q.unidade]).every(u => u === '1.1')); assert.notEqual(q.id, antes); antes = q.id; }
  assert.equal(sortear('respondidos').vazio, 'respondidos');
});
test('palavras do glossário aparecem uma vez só', () => { const l = []; P.quando('descobriu', x => l.push(...x)); assert.equal(descobrir('1.1'), true); assert.ok(l.length); assert.equal(descobrir('1.1'), false); });
test('competência consolidada pede dois acertos e um deles 14 dias depois do estudo', () => {
  const q = QS.find(q => q.tipo === 'escolha' && !q.oraculo), outra = QS.find(x => x.comp === q.comp && x.id !== q.id && x.tipo !== 'escrita'), st = () => competencias().find(c => c.k === q.comp).st;
  assert.equal(st(), 'Sem evidência'); registro(q.unidade).conceito = AGORA - 20 * DIA; registro(outra.unidade).conceito = AGORA - 20 * DIA;
  responder(resposta(q.id, -19, false)); assert.equal(st(), 'Precisa de reforço'); responder(resposta(q.id, -18, true), resposta(outra.id, -18, true)); assert.equal(st(), 'Em formação'); responder(resposta(q.id, -1, true)); assert.equal(st(), 'Consolidada');
});
test('duas tentativas: a primeira vale para o registro', () => {
  const q = QID['1.1-01'], certa = q.ops.findIndex(o => o.forte); X.comecar(q, 'unidade'); assert.equal(X.responder(), 'erro'); X.X.sel = (certa + 1) % 4; assert.equal(X.responder(), 'erro'); X.X.conf = 2;
  assert.equal(X.responder(), 'resultado'); assert.equal(X.X.fase, 'dica'); X.X.sel = certa; X.responder(); const t = P.E.tentativas; assert.equal(t.length, 1); assert.deepEqual([t[0].ok1, t[0].ok2, t[0].conf, t[0].r1, t[0].r2], [false, true, 2, (certa + 1) % 4, certa]);
});
