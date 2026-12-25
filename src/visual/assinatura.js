/* Assinatura do autor, no fim da Biblioteca, do Laboratório e do Progresso. O botão só aparece com o endereço preenchido. */
import { esc } from '../nucleo/texto.js';
import { SOL } from './ornamentos.js';

const AUTOR = { nome: 'Ney Marcio', linkedin: 'https://www.linkedin.com/in/ney-marcio' };
export const Assinatura = {
  giro: 0,
  /* Roda do céu: Sol e Lua em lados opostos. 0 grau = Sol no alto; 180 = Lua no alto. Sempre gira no mesmo sentido. */
  certo() {
    return document.documentElement.dataset.tema === 'escuro' ? 180 : 0;
  },
  girar(g) {
    this.giro = g;
    document.getElementById('assinatura').style.setProperty('--giro', g + 'deg');
  },
  ceu() {
    if ((this.giro - this.certo()) % 360) this.girar(this.giro + 180);
  },
  astros() {
    const lua = `<svg viewBox="-75 -75 150 150"><path class="lua" d="M20-52A56 56 0 1 0 20 52A45 45 0 1 1 20-52Z"/>${Array.from({ length: 16 }, (_, i) => `<circle class="halo" r="${i % 2 ? 1.9 : 3}" cx="${(68 * Math.cos((i * Math.PI) / 8)).toFixed(1)}" cy="${(68 * Math.sin((i * Math.PI) / 8)).toFixed(1)}"/>`).join('')}</svg>`;
    const est = [
      [6, 60, 9],
      [13, 28, 6],
      [20, 92, 6],
      [27, 44, 10],
      [33, 18, 5],
      [48, 30, 7],
      [51, 84, 5],
      [72, 22, 6],
      [77, 78, 10],
      [84, 40, 7],
      [90, 96, 6],
      [95, 30, 9]
    ]
      .map(
        ([x, y, r], i) =>
          `<svg viewBox="-10 -10 20 20" style="left:${x}%;top:${y}px;width:${r * 2}px;animation-delay:${-i * 0.7}s"><path d="M0-10Q1.4-1.4 10 0Q1.4 1.4 0 10Q-1.4 1.4-10 0Q-1.4-1.4 0-10Z"/></svg>`
      )
      .join('');
    return `<span class="estrelas">${est}</span><span class="roda"><span class="astro sol">${SOL}</span><span class="astro noite">${lua}</span></span>`;
  },
  montar() {
    const onda = (a, y) => {
      let d = `M0 ${y}`;
      for (let x = 0; x < 2400; x += 120) d += `q30-${a} 60 0t60 0`;
      return `<svg viewBox="0 0 2400 200" preserveAspectRatio="none"><path d="${d}V200H0Z"/></svg>`;
    };
    const remos = Array.from({ length: 8 }, (_, i) => `<path d="M${70 + i * 16} 150l-13 42"/>`).join('');
    const barco = `<svg viewBox="0 0 260 200"><path class="cabo" d="M136 26L36 116M136 26L238 130"/><path class="mastro" d="M136 24V144M74 41H198"/>
      <path class="vela" d="M80 42H192C201 66 201 92 189 117C152 105 118 105 83 117C92 92 91 66 80 42Z"/><path class="listra" d="M106 42C115 66 114 90 108 110M166 42C174 66 174 90 164 110"/><path class="marca-s" transform="translate(123.5 57) scale(4)" d="M4.5 2.5H6.5V.5H.5V4.5H6.5V8.5H.5V6.5H4.5"/>
      <g class="remos">${remos}</g><path class="casco" d="M242 132C220 140 200 142 140 142S60 140 38 120C28 108 24 92 32 78C16 88 12 112 24 134C36 156 64 166 140 166C190 166 220 160 234 150L256 146Z"/><path class="friso" d="M40 138C70 153 180 154 226 143"/><circle class="olho-b" cx="219" cy="146" r="5"/><circle class="pupila" cx="220" cy="146" r="2.2"/></svg>`;
    const f = document.getElementById('assinatura');
    f.innerHTML = `<div class="cena-mar" aria-hidden="true">${this.astros()}<span class="onda o1">${onda(15, 30)}</span><span class="barco"><span>${barco}</span></span><span class="onda o2">${onda(19, 34)}</span><span class="onda o3">${onda(13, 30)}</span></div>
      <div class="credito"><p>Idealizado e criado por</p><p class="nome"><span>${esc(AUTOR.nome)}</span></p><svg class="floreio" viewBox="0 0 320 22" aria-hidden="true"><path pathLength="1" d="M4 13C60 2 104 2 144 12S176 20 166 11S140 6 160 13S262 20 316 7"/></svg>${AUTOR.linkedin ? `<a class="bt" href="${esc(AUTOR.linkedin)}" target="_blank" rel="noopener">Falar comigo no LinkedIn ${ICO.seta}</a>` : ''}</div>`;
    new IntersectionObserver(
      ([e]) => {
        f.classList.toggle('vista', e.isIntersecting);
        if (e.intersectionRatio >= 0.45 && !f.classList.contains('viva')) {
          f.classList.add('viva');
          this.ceu();
        }
      },
      { threshold: [0, 0.45] }
    ).observe(f);
    this.recomecar();
  },
  /* Ao chegar, o astro errado está no céu: ele se põe e o do tema atual nasce. */
  recomecar() {
    document.getElementById('assinatura').classList.remove('viva');
    this.girar(this.certo() - (matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 180));
  }
};
