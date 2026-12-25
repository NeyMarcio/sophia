"""Impressão digital do conteúdo: avisa se um texto, uma resposta certa ou uma conta mudou, de propósito ou não.

Uso: python3 testes/impressao.py            compara com testes/impressao.json
     python3 testes/impressao.py --gravar   registra o conteúdo atual (só depois de conferir a lista do que mudou)
O arquivo guarda códigos e resumos, nunca o conteúdo: dá para abrir sem descobrir nada dos casos.
"""
import os, json, pathlib, sys
from playwright.sync_api import sync_playwright

AQUI = pathlib.Path(__file__).parent
ARQUIVO, PAGINA = AQUI / 'impressao.json', (AQUI.parent / 'index.html').as_uri()

RESUMO = """async () => {
  /* Os navegadores divergem no resto minúsculo de algumas contas, então os números entram com seis casas. */
  /* Pelo mesmo motivo, o rótulo de uma linha que deu zero não conta: pode ser "entrou" ou "saiu". */
  const puro = x => JSON.stringify(x, (k, v) => typeof v === 'function' ? 'f:' + v : typeof v === 'number' && Number.isFinite(v) ? Math.round(v * 1e6) / 1e6 + 0 : v);
  const resumo = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].slice(0, 8).map(b => b.toString(16).padStart(2, '0')).join('');
  /* Sorteio sempre igual, para as contas darem o mesmo resultado em toda execução. */
  const sorte = Math.random; let n = 0; const semente = s => { n = s; Math.random = () => { n = (n * 1664525 + 1013904223) % 4294967296; return n / 4294967296; }; };
  const o = {}, por = async (k, x) => { if (k in o) throw Error('código repetido: ' + k); o[k] = await resumo(typeof x === 'string' ? x : puro(x)); };
  const { unidades, ...geral } = CONTEUDO; await por('geral', geral); await por('dicas do glossário', PALAVRAS);
  for (const { exercicios, ...u } of unidades) {
    await por('unidade ' + u.id, { ...u, ordem: exercicios.map(q => q.id) });
    for (const q of exercicios) { let contas = '';
      if (q.tipo === 'calculo') for (let i = 1; i <= 25; i++) { semente(i * 7919); const v = q.gera(); contas += puro([v, q.enunciado(v), q.resposta(v), q.resolucao(v), q.erros.map(([f, t]) => [f(v), t])]); }
      await por('exercício ' + q.id, puro(q) + contas); }
  }
  for (const c of CASOS) { let contas = '';
    for (let v = 0; v < c.versoes.length; v++) { const K = c.montar(c.versoes[v]); /* As funções de K entram pelo que produzem: o texto delas já está no caso. */ contas += JSON.stringify(K); const com = Caso.combinacoes(K); for (const m of com) for (const cen in c.mercados) { const r = K.simular(m, cen); contas += puro([r, K.conta(r, K.fim).map(l => Math.abs(l[1]) < 1e-6 ? 0 : l), K.indicadores(r, K.fim), ...[0, 1].map(i => { const S = Caso.limparTentativa(c, { t0: 1, versao: v, causa: Object.keys(K.causas)[i], med: m, med2: m, cen, fechada: 1, porque: 'x', descarte: i ? 'x'.repeat(30) : '', risco: i ? Object.keys(K.riscos) : [], ev: {}, prev: {} }); return [K.comeco(S, r), K.depois(S, r, c.mercados[cen]), K.efeitos(S, r), K.avaliar(S)]; })]); } }
    await por('caso ' + c.id, puro(c) + contas); }
  for (const f of FERRAMENTAS.lista) await por('ferramenta ' + f.id, f);
  await por('ferramentas: escolha', [FERRAMENTAS.grupos, FERRAMENTAS.escolher]);
  Math.random = sorte; return o;
}"""

def ler(pagina=PAGINA):
    with sync_playwright() as pw:
        nav = getattr(pw, os.environ.get('NAVEGADOR', 'chromium')).launch(); p = nav.new_page(); p.goto(pagina); r = p.evaluate(RESUMO); nav.close(); return r

if __name__ == '__main__':
    agora = ler()
    if '--gravar' in sys.argv: ARQUIVO.write_text(json.dumps(agora, ensure_ascii=False, indent=0, sort_keys=True) + '\n', encoding='utf-8')
    antes = json.loads(ARQUIVO.read_text(encoding='utf-8'))
    dif = [f'{nome}: {k}' for nome, l in (('sumiu', antes.keys() - agora.keys()), ('novo', agora.keys() - antes.keys()), ('mudou', {k for k in antes.keys() & agora.keys() if antes[k] != agora[k]})) for k in sorted(l)]
    assert not dif, 'o conteúdo mudou:\n' + '\n'.join(dif)
    print(len(agora), 'itens de conteúdo iguais ao registro'); print('TUDO CERTO')
