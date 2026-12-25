/* Desenhos das ferramentas, feitos a partir do que a pessoa escreve: Pareto, espinha de peixe e fluxo do processo. */
import { Ferramenta } from '../nucleo/ferramentas.js';
import { esc, lerNumero } from '../nucleo/texto.js';

export const Desenho = {
  corta(s, n) {
    s = String(s || '')
      .trim()
      .replace(/\s+/g, ' ');
    return s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s;
  },
  /* Quebra um texto em linhas de até n letras. */
  quebra(s, n, max) {
    const l = [''];
    for (const p of this.corta(s, n * max).split(' ')) {
      const u = l.at(-1);
      if (!u) l[l.length - 1] = this.corta(p, n);
      else if ((u + ' ' + p).length <= n) l[l.length - 1] = u + ' ' + p;
      else if (l.length < max) l.push(this.corta(p, n));
      else {
        l[l.length - 1] = this.corta(u + ' ' + p, n);
        break;
      }
    }
    return l;
  },
  texto(l, x, y, extra = '') {
    return `<text x="${x}" y="${y}" ${extra}>${l.map((t, i) => `<tspan x="${x}" dy="${i ? 18 : 0}">${esc(t)}</tspan>`).join('')}</text>`;
  },
  vazio(t) {
    return `<p class="calib">${t}</p>`;
  },

  pareto(l) {
    const v = Ferramenta.partes(l);
    if (v.length < 2) return this.vazio('O gráfico aparece quando houver duas quantidades.');
    const w = Math.max(560, v.length * 120 + 90),
      H = 220,
      b = 260,
      passo = (w - 90) / v.length,
      y = p => b - p * H,
      x = i => 50 + passo * (i + 0.5);
    return `<svg class="des" viewBox="0 0 ${w} 330" style="width:${w}px" role="img" aria-label="Gráfico de Pareto: ${esc(v.map(z => `${z.r.item || 'sem nome'}, ${Math.round(z.p * 100)}%`).join('; '))}">
      ${[0, 0.5, 1].map(p => `<path class="gr-l" d="M50 ${y(p)}H${w - 40}"/><text class="gr-t" x="44" y="${y(p) + 5}" text-anchor="end">${p * 100}%</text>`).join('')}
      ${v.map((z, i) => `<rect class="barra-p" x="${x(i) - passo * 0.36}" y="${y(z.p)}" width="${passo * 0.72}" height="${z.p * H}"/>${this.texto(this.quebra(z.r.item || '–', Math.floor(passo / 8.5), 3), x(i), b + 22, 'text-anchor="middle"')}`).join('')}
      <path class="linha-p" d="M${v.map((z, i) => `${x(i)} ${y(z.ac)}`).join('L')}"/>${v.map((z, i) => `<circle class="ponto-p" cx="${x(i)}" cy="${y(z.ac)}" r="5"/><text class="forte" x="${x(i)}" y="${y(z.ac) - 12}" text-anchor="middle">${Math.round(z.ac * 100)}%</text>`).join('')}</svg>`;
  },

  peixe(v, efeito) {
    const fam = [
      ['met', 'Método'],
      ['maq', 'Máquina'],
      ['pes', 'Pessoas'],
      ['mat', 'Material'],
      ['med', 'Medida'],
      ['amb', 'Ambiente']
    ];
    const osso = ([k, t], i) => {
      const c = i % 3,
        cima = i < 3,
        x = 250 + c * 235,
        s = cima ? -1 : 1,
        y0 = 200,
        y1 = y0 + s * 140,
        cs = String(v[k] || '')
          .split(/\n|;/)
          .map(z => z.trim())
          .filter(Boolean)
          .slice(0, 2);
      return `<path class="osso" d="M${x} ${y0}L${x - 62} ${y1}"/><text class="forte" x="${x - 62}" y="${y1 + (cima ? -10 : 24)}" text-anchor="middle">${t}</text>${cs
        .map((z, j) => {
          const f = cs.length === 1 ? 0.5 : j ? 0.72 : 0.3,
            px = x - 62 * f,
            py = y0 + s * 140 * f;
          return `<path class="osso fino" d="M${px} ${py}h-150"/>${this.texto(this.quebra(z, cima ? 18 : 22, 2), px - 154 + 4, py - (this.quebra(z, cima ? 18 : 22, 2).length > 1 ? 24 : 6))}`;
        })
        .join('')}`;
    };
    return `<svg class="des" viewBox="0 0 960 400" style="width:960px" role="img" aria-label="Diagrama de causa e efeito: ${esc(efeito || 'problema em branco')}">${fam.map(osso).join('')}<path class="osso grosso" d="M30 200H768"/><path class="caixa-e" d="M768 150h176v100H768z"/>${(l => this.texto(l, 856, 206 - (l.length - 1) * 9, 'text-anchor="middle" class="forte"'))(this.quebra(efeito || 'O problema', 19, 4))}</svg>`;
  },

  /* Uma raia por papel, uma coluna por etapa. O "não" passa por cima, sem cruzar as tarefas. */
  bpmn(l) {
    const e = l.map((r, i) => ({ ...r, i })).filter(r => r.tipo);
    if (e.length < 2) return this.vazio('O desenho aparece quando houver duas etapas com símbolo.');
    const nome = r => (r.quem || '').trim() || 'Sem nome',
      raias = [...new Set(e.map(nome))],
      nao = e.filter(r => r.tipo === 'Decisão' && e.some(z => z.i === lerNumero(r.nao || '') - 1 && z !== r && z.tipo !== 'Início'));
    const P = 158,
      A = 132,
      E0 = 44,
      topo = 16 + nao.length * 14,
      w = E0 + e.length * P + 14,
      h = topo + raias.length * A + 4;
    e.forEach((r, c) => {
      r.x = E0 + P * (c + 0.5);
      r.y = topo + A * (raias.indexOf(nome(r)) + 0.5) - 8;
      r.m = { Tarefa: 60, 'Decisão': 27 }[r.tipo] || 18;
      r.a = { Tarefa: 34, 'Decisão': 27 }[r.tipo] || 18;
    });
    const forma = r =>
      r.tipo === 'Tarefa'
        ? `<rect class="bp" x="${r.x - 60}" y="${r.y - 34}" width="120" height="68" rx="9"/>${(t => this.texto(t, r.x, r.y + 6 - (t.length - 1) * 9, 'text-anchor="middle"'))(this.quebra(r.item || '–', 15, 3))}`
        : (r.tipo === 'Decisão'
            ? `<path class="bp" d="M${r.x} ${r.y - 27}l27 27-27 27-27-27z"/>`
            : `<circle class="bp${r.tipo === 'Fim' ? ' fim' : ''}" cx="${r.x}" cy="${r.y}" r="18"/>`) +
          this.texto(this.quebra(r.item || r.tipo, 18, 2), r.x, r.y + r.a + 18, 'text-anchor="middle"');
    const liga = e
      .slice(0, -1)
      .map((r, c) => {
        const z = e[c + 1],
          mx = r.x + P / 2;
        if (r.tipo === 'Fim') return '';
        return `<path class="fluxo" marker-end="url(#seta-f)" d="M${r.x + r.m} ${r.y}${r.y === z.y ? '' : `H${mx}V${z.y}`}H${z.x - z.m - 2}"/>${r.tipo === 'Decisão' ? `<text x="${r.x + 30}" y="${r.y - 7}">Sim</text>` : ''}`;
      })
      .join('');
    const volta = nao
      .map((r, k) => {
        const z = e.find(q => q.i === lerNumero(r.nao) - 1),
          y = 12 + k * 14;
        return `<path class="fluxo" marker-end="url(#seta-f)" d="M${r.x} ${r.y - 27}V${y}H${z.x + 8}V${z.y - z.a - 2}"/><text x="${r.x + 7}" y="${r.y - 34}">Não</text>`;
      })
      .join('');
    return `<svg class="des" viewBox="0 0 ${w} ${h}" style="width:${w}px" role="img" aria-label="Fluxo: ${esc(e.map(r => `${r.i + 1}, ${nome(r)}, ${r.tipo}: ${r.item || ''}`).join('; '))}"><defs><marker id="seta-f" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10z" class="ponta"/></marker></defs>
      ${raias
        .map((t, i) => {
          const y = topo + i * A;
          return `<path class="raia" d="M1 ${y}H${w - 1}V${y + A}H1zM34 ${y}V${y + A}"/><text class="forte" text-anchor="middle" transform="translate(23 ${y + A / 2}) rotate(-90)">${esc(this.corta(t, 15))}</text>`;
        })
        .join('')}${liga}${volta}${e.map(forma).join('')}</svg>`;
  }
};
