/* Fundo: começa vazio. Cada unidade concluída acende uma estrela nas margens; estrelas ligadas do mesmo módulo formam a constelação dele.
   Conhecimentos soltos passam a formar um desenho. Deve passar despercebido. */
import { pronta } from '../nucleo/estudo.js';

export const Fundo = {
  /* Por módulo: lado, posição na margem (% livre à esquerda e % da altura), escala, giro, uma estrela por unidade e quais se ligam. */
  ceu: [
    [
      'e',
      18,
      31,
      1,
      -8,
      [
        [8, 44],
        [36, 16],
        [62, 34],
        [94, 6]
      ],
      [
        [0, 1],
        [1, 2],
        [2, 3]
      ]
    ],
    [
      'd',
      78,
      12,
      1.08,
      14,
      [
        [10, 12],
        [40, 46],
        [88, 30],
        [52, 4]
      ],
      [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 0]
      ]
    ],
    [
      'e',
      86,
      66,
      0.86,
      10,
      [
        [14, 58],
        [44, 36],
        [50, 4],
        [90, 48]
      ],
      [
        [0, 1],
        [1, 2],
        [1, 3]
      ]
    ],
    [
      'd',
      12,
      52,
      0.92,
      -16,
      [
        [6, 20],
        [34, 50],
        [64, 18],
        [94, 46],
        [72, 60],
        [40, 4],
        [12, 62],
        [86, 6]
      ],
      [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [2, 5],
        [1, 6],
        [2, 7]
      ]
    ],
    [
      'e',
      70,
      9,
      0.8,
      22,
      [
        [10, 40],
        [48, 8],
        [90, 34],
        [54, 60],
        [84, 6],
        [14, 10],
        [90, 60]
      ],
      [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 0],
        [2, 4],
        [1, 5],
        [2, 6]
      ]
    ],
    [
      'd',
      92,
      78,
      1,
      6,
      [
        [12, 8],
        [30, 42],
        [66, 52],
        [92, 20],
        [62, 6],
        [6, 60],
        [44, 22],
        [96, 50],
        [36, 4],
        [78, 34]
      ],
      [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [1, 5],
        [4, 6],
        [2, 7],
        [6, 8],
        [3, 9]
      ]
    ],
    [
      'e',
      8,
      86,
      1.05,
      -12,
      [
        [8, 30],
        [46, 32],
        [86, 8],
        [84, 56],
        [40, 60]
      ],
      [
        [0, 1],
        [1, 2],
        [1, 3],
        [1, 4]
      ]
    ],
    [
      'd',
      40,
      33,
      0.78,
      28,
      [
        [10, 50],
        [26, 12],
        [70, 10],
        [92, 44]
      ],
      [
        [0, 1],
        [1, 2],
        [2, 3]
      ]
    ],
    [
      'e',
      48,
      48,
      0.82,
      4,
      [
        [12, 14],
        [50, 52],
        [58, 14],
        [94, 36]
      ],
      [
        [0, 1],
        [1, 2],
        [2, 3]
      ]
    ],
    [
      'd',
      26,
      92,
      0.9,
      -6,
      [
        [8, 36],
        [42, 10],
        [92, 22],
        [50, 58]
      ],
      [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 0]
      ]
    ]
  ],
  acesas: null,
  montar() {
    const c = document.createElement('div');
    c.id = 'carta';
    c.setAttribute('aria-hidden', 'true');
    document.body.prepend(c);
  },
  atualizar() {
    const agora = new Set(CONTEUDO.unidades.filter(pronta).map(u => u.id)),
      antes = this.acesas;
    if (antes && antes.size === agora.size && [...agora].every(i => antes.has(i))) return;
    this.acesas = agora;
    const nova = id => (antes && !antes.has(id) ? ' nasce' : '');
    const estrela = (x, y, r, id) =>
      `<path class="estrela${nova(id)}" transform="translate(${x} ${y})" d="M0 ${-r}Q${r * 0.14} ${-r * 0.14} ${r} 0Q${r * 0.14} ${r * 0.14} 0 ${r}Q${-r * 0.14} ${r * 0.14} ${-r} 0Q${-r * 0.14} ${-r * 0.14} 0 ${-r}Z"/>`;
    const lado = l =>
      this.ceu
        .map(([d, x, y, e, g, pts, liga], k) => {
          const id = i => `${k + 1}.${i + 1}`,
            ok = i => agora.has(id(i));
          if (d !== l || !pts.some((_, i) => ok(i))) return '';
          return `<svg viewBox="0 0 100 64" style="--x:${x};--y:${y};--e:${e};rotate:${g}deg">${liga
            .filter(([a, b]) => ok(a) && ok(b))
            .map(([a, b]) => `<path class="elo${nova(id(a)) || nova(id(b))}" pathLength="1" d="M${pts[a]}L${pts[b]}"/>`)
            .join('')}${pts.map(([px, py], i) => (ok(i) ? estrela(px, py, [5.2, 3.8, 4.6, 3.6][(i + k) % 4], id(i)) : '')).join('')}</svg>`;
        })
        .join('');
    document.getElementById('carta').innerHTML = `<div class="margem me">${lado('e')}</div><div class="margem md">${lado('d')}</div>`;
  }
};
