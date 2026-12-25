import './apoio.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
const { lerNumero, esc, plural } = await import('../../src/nucleo/texto.js');
const { QS } = await import('../../src/nucleo/catalogo.js');
const { gerar } = await import('../../src/nucleo/exercicio.js');

test('lê números como se escreve no Brasil', () => {
  for (const [s, v] of Object.entries({ '5.400': 5400, '5400': 5400, '5.400,50': 5400.5, 'R$ 1.200.000': 1200000, '12,5': 12.5, '12.5': 12.5, '0.125': .125, '−1.500': -1500, '35%': 35 })) assert.equal(lerNumero(s), v, s);
  for (const s of ['', 'abc', '1.2.3', '1,500.00', '1.50,2', '5.']) assert.equal(lerNumero(s), null, s);
});
test('todo exercício de cálculo tem resposta própria, erros diferentes dela e texto completo', () => {
  for (const q of QS.filter(q => q.tipo === 'calculo')) for (let i = 0; i < 200; i++) {
    const v = gerar(q), certa = q.resposta(v); assert.ok(Number.isFinite(certa), q.id);
    for (const [f] of q.erros) assert.ok(Math.abs(f(v) - certa) >= .005, `${q.id}: um erro típico dá a resposta certa com ${JSON.stringify(v)}`);
    assert.doesNotMatch(q.enunciado(v) + q.resolucao(v), /NaN|undefined|Infinity/, q.id);
  }
});
test('texto da pessoa não vira código', () => { assert.equal(esc('<b a="1">\'&'), '&lt;b a=&quot;1&quot;&gt;&#39;&amp;'); assert.equal(plural(1, 'dia', 'dias') + plural(2, 'dia', 'dias'), '1 dia2 dias'); });
