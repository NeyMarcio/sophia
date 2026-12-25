/* Olho do Oráculo: acompanha o ponteiro (ou o item em foco no teclado) e pisca de tempos em tempos. */
export const Olhar = {
  n: 0,
  alvo: null,
  atual: [0, 0],
  quadro: 0,
  calmo: matchMedia('(prefers-reduced-motion:reduce)'),
  /* humor: '', 'acerto' ou 'erro'. reage: toca a animação uma vez; depois fica só a cor suave. */
  svg(humor = '', reage = false) {
    if (reage) this.ocupado = Date.now() + 1900;
    const id = 'olho' + ++this.n,
      borda = 'M-116 0C-72-50-36-60 0-60S72-50 116 0C72 44 36 52 0 52S-72 44-116 0Z';
    const fios = Array.from(
      { length: 28 },
      (_, i) => `<path transform="rotate(${((i * 360) / 28).toFixed(1)})" d="M0-25V-${i % 2 ? 35 : 38}"/>`
    ).join('');
    return `<svg class="olho-vivo ${humor} ${reage ? 'reage' : ''}" viewBox="-152 -106 304 176"><defs>${[
      ['v', '#FFB199', '#F0331C', '#6E0F08'],
      ['g', '#E2FFC9', '#43C86A', '#0F5B34']
    ]
      .map(
        ([k, a, b, c]) =>
          `<radialGradient id="${id}${k}"><stop offset=".35" stop-color="${a}"/><stop offset=".66" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`
      )
      .join('')}
      <radialGradient id="${id}h"><stop stop-color="currentColor" stop-opacity=".85"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient><clipPath id="${id}c"><path d="${borda}"/></clipPath>
      <radialGradient id="${id}i"><stop offset=".35" stop-color="#F7CE73"/><stop offset=".68" stop-color="#DD7C38"/><stop offset="1" stop-color="#7B3414"/></radialGradient>
      <linearGradient id="${id}b" x2="0" y2="1"><stop stop-color="#B98A62"/><stop offset=".42" stop-color="#F8E6CC"/><stop offset="1" stop-color="#E3C49C"/></linearGradient>
      <linearGradient id="${id}p" x2="0" y2="1"><stop stop-color="#7A3A19"/><stop offset="1" stop-color="#C96F38"/></linearGradient></defs>
      <circle class="aura" r="165" cy="-6" fill="url(#${id}h)"/><path class="terra" d="M-124-32C-78-92-38-101 0-101S78-92 124-32C76-76 38-86 0-86S-76-76-124-32Z"/>
      <path class="traco" d="M116 0Q132 6 142-8M-116 0Q-132 6-142-8"/>
      <g clip-path="url(#${id}c)"><path d="${borda}" fill="url(#${id}b)"/>
        <g class="iris"><g class="nucleo"><circle r="42" fill="#2A140A"/><circle r="39" fill="url(#${id}i)"/><circle class="cor-erro" r="39" fill="url(#${id}v)"/><circle class="cor-acerto" r="39" fill="url(#${id}g)"/><g class="fios">${fios}</g><circle r="24" fill="none" stroke="#F8E6CC" stroke-width="2.4"/><circle class="pupila-o" r="17"/><circle cx="-11" cy="-13" r="5.5" fill="#FFF8EA"/><circle cx="9" cy="10" r="2.4" fill="#FFF8EA" opacity=".6"/></g></g>
        <g class="palpebra"><path d="M-140-190H140V0H116C72 44 36 52 0 52S-72 44-116 0H-140Z" fill="url(#${id}p)"/><path d="M-116 0C-72 44-36 52 0 52S72 44 116 0" fill="none" stroke="#17100C" stroke-width="7"/><path d="M-96-6C-60 28-30 36 0 36S60 28 96-6" fill="none" stroke="#7A3A19" stroke-width="2.5"/></g></g>
      <path class="contorno" d="${borda}"/></svg>`;
  },
  mirar(x, y) {
    this.alvo = [x, y];
    this.acordar();
  },
  acordar() {
    if (!this.quadro && !this.calmo.matches) this.quadro = requestAnimationFrame(() => this.passo());
  },
  passo() {
    this.quadro = 0;
    const olhos = document.querySelectorAll('.olho-vivo');
    if (!olhos.length) return;
    let mexe = false;
    for (const o of olhos) {
      const r = o.getBoundingClientRect();
      if (!r.width) continue;
      let gx = 0,
        gy = 0;
      if (this.alvo) {
        const dx = this.alvo[0] - r.left - r.width / 2,
          dy = this.alvo[1] - r.top - r.height * 0.6,
          d = Math.hypot(dx, dy) || 1,
          f = Math.min(1, d / Math.max(170, r.width));
        gx = (dx / d) * f;
        gy = (dy / d) * f;
      }
      const p = o.pos || (o.pos = [...this.atual]);
      p[0] += (gx - p[0]) * 0.16;
      p[1] += (gy - p[1]) * 0.16;
      this.atual = [...p];
      if (Math.hypot(gx - p[0], gy - p[1]) > 0.004) mexe = true;
      /* A íris achata um pouco perto dos cantos, como em uma esfera. */
      o.querySelector('.iris').setAttribute(
        'transform',
        `translate(${(p[0] * 56).toFixed(2)} ${(p[1] * 17 - 3).toFixed(2)}) scale(${(1 - Math.abs(p[0]) * 0.13).toFixed(3)} ${(1 - Math.abs(p[1]) * 0.05).toFixed(3)})`
      );
    }
    if (mexe) this.acordar();
  },
  piscar(vezes = 1) {
    if (this.calmo.matches || Date.now() < (this.ocupado || 0)) return;
    const l = document.querySelectorAll('.olho-vivo');
    l.forEach(o => o.classList.add('pisca'));
    setTimeout(() => {
      l.forEach(o => o.classList.remove('pisca'));
      if (vezes > 1) setTimeout(() => this.piscar(vezes - 1), 170);
    }, 130);
  },
  ritmo() {
    setTimeout(
      () => {
        if (!document.hidden) this.piscar(Math.random() < 0.22 ? 2 : 1);
        this.ritmo();
      },
      2400 + Math.random() * 3800
    );
  }
};
document.addEventListener('pointermove', e => Olhar.mirar(e.clientX, e.clientY), { passive: true });
document.addEventListener('focusin', e => {
  if (!e.target.matches(':focus-visible')) return;
  const r = e.target.getBoundingClientRect();
  if (e.target.id !== 'main') Olhar.mirar(r.left + r.width / 2, r.top + r.height / 2);
});
addEventListener('scroll', () => Olhar.acordar(), { passive: true });
Olhar.ritmo();
