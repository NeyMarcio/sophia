/* Quem pode usar quem: nucleo não conhece telas nem visual, e visual não conhece telas. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
const src = new URL('../../src/', import.meta.url), de = p => readdirSync(new URL(p + '/', src)).map(f => [p + '/' + f, readFileSync(new URL(`${p}/${f}`, src), 'utf8')]);
const usa = t => [...t.matchAll(/from '([^']+)'/g)].map(m => m[1]);
test('o núcleo não usa telas, efeitos nem a página', () => { for (const [f, t] of de('nucleo')) { assert.ok(usa(t).every(m => m.startsWith('./')), f + ' importa de fora do núcleo'); assert.doesNotMatch(t, /\bdocument\.|\blocation\.hash|\binnerHTML/, f + ' mexe na página'); } });
test('os efeitos não usam telas', () => { for (const [f, t] of de('visual')) assert.ok(usa(t).every(m => !m.includes('/telas/')), f); });
test('o conteúdo não importa nada', () => { for (const p of ['conteudo/unidades', 'conteudo/casos', 'conteudo/ferramentas']) for (const [f, t] of de(p)) assert.equal(usa(t).length, 0, f); });
