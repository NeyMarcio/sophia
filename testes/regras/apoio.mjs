/* Carrega o conteúdo como a página faz, em nomes globais, e depois os módulos. Sem navegador. */
import { readFileSync, readdirSync } from 'node:fs';
import { runInThisContext } from 'node:vm';

const src = new URL('../../src/', import.meta.url), ler = c => readFileSync(new URL(c, src), 'utf8'), pasta = c => readdirSync(new URL(c, src)).sort().map(f => ler(c + f));
runInThisContext([ler('conteudo/base.js'), ...pasta('conteudo/unidades/'), ler('conteudo/palavras.js'), 'const CASOS = [];', ...pasta('conteudo/casos/'), ...pasta('conteudo/ferramentas/')].join('\n'));

/* Um navegador de mentira, só com o que as regras usam. */
export const gaveta = new Map();
export const navegador = { cheio: false };
globalThis.localStorage = { getItem: k => gaveta.get(k) ?? null, setItem(k, v) { if (navegador.cheio) throw new Error('sem espaço'); gaveta.set(k, String(v)); }, removeItem: k => gaveta.delete(k) };

export const DIA = 864e5;
export const AGORA = Date.UTC(2027, 2, 10, 15);
export const resposta = (q, dias, ok1, conf = 3) => ({ q, t: AGORA + dias * DIA, ok1, ok2: ok1, conf, origem: 'unidade' });
