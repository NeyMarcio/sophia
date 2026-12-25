import { AGORA, gaveta, navegador, resposta } from './apoio.mjs';
import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';
const P = await import('../../src/nucleo/progresso.js');
const { Caso } = await import('../../src/nucleo/casos.js'), { Ferramenta } = await import('../../src/nucleo/ferramentas.js');
globalThis.Caso = Caso; /* os arquivos de caso usam este nome global */
const CHAVE = 'sophia.progresso.v1', copia = x => JSON.parse(JSON.stringify(x));
beforeEach(() => { navegador.cheio = false; gaveta.clear(); P.Arquivo.ultimo = null; P.substituir(P.novo()); });

test('salvar e abrir devolve o mesmo progresso', () => { P.E.tentativas.push(resposta('1.1-01', 0, true)); Ferramenta.mudar('swot', m => { m.v.s = 'x'; }, true); const antes = copia(P.E); assert.deepEqual(copia(P.abrirJson(gaveta.get(CHAVE))), antes); });
test('recusa o que não é uma cópia e conta o que veio estragado', () => {
  for (const s of ['', '{{{', 'null', '[]', '{"v":2}', '{"v":1}']) assert.equal(P.abrirJson(s), null, s);
  assert.equal(P.limpar({ v: 1, unidades: { '1.1': 5 }, tentativas: [null, resposta('1.1-01', 0, true)], modelos: { gut: 3 } }).perdas, 3);
  assert.equal(P.limpar({ v: 1, unidades: { '99.9': {} }, tentativas: [resposta('99.9-01', 0, true)], modelos: { futura: { t: 1 } }, casos: { futuro: {} }, novidade: 1 }).perdas, 0, 'o que é de outra versão não é estrago');
});
test('o que é de uma versão mais nova continua guardado', () => { const d = P.limpar({ v: 1, unidades: {}, tentativas: [], novidade: { a: 1 }, modelos: { futura: { t: 1 } } }), e = P.limpar(copia(d)); assert.deepEqual(copia(e.extra.resto.novidade), { a: 1 }); assert.deepEqual(copia(e.extra.modelos.futura), { t: 1 }); });
test('duas abas somam o que fizeram', () => {
  P.E.tentativas.push(resposta('1.1-01', 0, true)); P.salvar(); const outra = copia(P.E); outra.tentativas.push(resposta('1.1-02', 0, true)); outra.modelos.swot = { t: 9, v: { s: 'da outra' }, l: [] }; gaveta.set(CHAVE, JSON.stringify(outra));
  P.E.tentativas.push(resposta('1.1-05', 0, true)); P.salvar(); const s = JSON.parse(gaveta.get(CHAVE)); assert.deepEqual(s.tentativas.map(t => t.q).sort(), ['1.1-01', '1.1-02', '1.1-05']); assert.equal(s.modelos.swot.v.s, 'da outra');
});
test('sem espaço, avisa e não troca o progresso sem ter como voltar', () => {
  P.E.tentativas.push(resposta('1.1-01', 0, true)); P.salvar(); assert.equal(P.Arquivo.ok, true); navegador.cheio = true; P.salvar(); assert.equal(P.Arquivo.ok, false); assert.equal(P.substituir(P.novo()), false); assert.equal(P.E.tentativas.length, 1);
});
test('atualizar guarda como estava antes', () => { const velho = JSON.stringify({ v: 1, formato: 3, unidades: {}, tentativas: [resposta('1.1-01', 0, true)] }); gaveta.set(CHAVE, velho); P.abrirSalvo(); assert.equal(P.E.tentativas.length, 1); assert.equal(JSON.parse(gaveta.get(CHAVE + '.antes')).s, velho); });
test('contas das ferramentas', () => {
  const c = Ferramenta.conta; assert.equal(c.gut({ g: '5', u: '4', t: '4' })[1], '80'); assert.equal(c.gut({ g: '5' })[1], '–'); assert.equal(c.eisenhower({ u: 'nao', i: 'sim' })[1], 'Marcar um horário'); assert.equal(c.lnd({ h: '4', n: '3' })[1], 'Já atende');
  const l = [{ n: '1.500' }, { n: '500' }, {}]; assert.deepEqual(l.map((r, i) => c.pareto(r, i, l)[1]), ['75% · 75%', '25% · 100%', '–']); assert.equal(c.porques({ item: 'x', ok: 'sim' })[1], 'Ainda é palpite');
});
test('casos: abre com as unidades prontas, e uma tentativa encerrada não reabre', () => {
  const c = CASOS.find(c => !c.piloto); assert.equal(Caso.situacao(c), 'bloqueado'); assert.equal(Caso.situacao(CASOS.find(c => c.piloto)), 'aberto');
  const t = Caso.limparTentativa(c, { t0: 5, versao: 0 }); assert.equal(Caso.limparTentativa(c, { t0: 5, versao: 99 }), null); P.E.casos[c.id] = { tent: [{ ...t, fechada: AGORA, dims: [], rever: [] }], andamento: null };
  Caso.fundir({ casos: { [c.id]: { tent: [], andamento: { ...t, mod: AGORA + 1 } } } }); assert.equal(P.E.casos[c.id].andamento, null);
});
