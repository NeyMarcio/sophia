/* Movimento: a passagem entre telas e a resposta ao clique. Tudo se desliga se o sistema pedir menos movimento. */
import { QID, UID } from '../nucleo/catalogo.js';
import { rota } from '../rota.js';

export const Passagem = {
  quieto: matchMedia('(prefers-reduced-motion:reduce)'),
  curva: 'cubic-bezier(.2,.75,.25,1)',
  de: null,
  cores: '--fundo --sup --tinta --suave --linha --fio --link --rever --solido --marcado --placa --creme --verm --ocre --terra'.split(' '),
  move(el, quadros, tempo, mais) {
    return el && !this.quieto.matches ? el.animate(quadros, { duration: tempo, easing: this.curva, ...mais }) : null;
  },
  /* Posição de cada tela na ordem do menu e da leitura: diz se a página anda para a frente ou para trás. */
  lugar([r, a, b]) {
    const u = x => CONTEUDO.unidades.findIndex(k => k.id === x) + 1,
      q = r === 'exercicio' ? QID[a] : null;
    return (
      new Map(
        Object.entries({
          agora: [0, 0],
          biblioteca: [1, 0],
          unidade: [1, u(a) * 100 + +(b || 0)],
          laboratorio: [2, a ? u(a) * 100 : 0],
          exercicio: [2, q ? u(q.unidade) * 100 + 1 + UID[q.unidade].exercicios.indexOf(q) : 1],
          oraculo: [3, 0],
          arete: [4, 0],
          revisar: [5, 0]
        })
      ).get(r) || [0, 0]
    );
  },
  trocar(pinta) {
    const de = this.de || ['agora'],
      para = (this.de = rota());
    if (this.quieto.matches) return pinta();
    const [a, b] = this.lugar(de),
      [c, d] = this.lugar(para),
      s = (c - a || d - b) < 0 ? -1 : 1,
      mesma = de[0] === 'unidade' && para[0] === 'unidade' && de[1] === para[1];
    const m = document.getElementById('main'),
      q = m.getBoundingClientRect(),
      topo = Math.max(0, document.querySelector('header').getBoundingClientRect().bottom);
    /* A tela que sai vira uma cópia sem função, que se afasta enquanto a nova entra. */
    document.getElementById('sombra')?.remove();
    const copia = m.cloneNode(true),
      sombra = document.createElement('div');
    sombra.id = 'sombra';
    sombra.inert = true;
    sombra.setAttribute('aria-hidden', 'true');
    sombra.style.top = topo + 'px';
    copia.removeAttribute('id');
    copia.querySelectorAll('[id]').forEach(e => e.closest('svg') || e.removeAttribute('id'));
    copia.querySelectorAll('[name]').forEach(e => e.removeAttribute('name'));
    copia.style.cssText = `position:absolute;margin:0;max-width:none;left:${q.left}px;top:${q.top - topo}px;width:${q.width}px;height:${q.height}px`;
    if (mesma) copia.querySelector('.etapas')?.style.setProperty('visibility', 'hidden');
    /* Entrar no Oráculo ou sair dele muda todas as cores: a cópia leva as suas e se dissolve por cima. */
    const muda = (de[0] === 'oraculo') !== (para[0] === 'oraculo');
    if (muda) {
      const v = getComputedStyle(document.documentElement);
      this.cores.forEach(k => sombra.style.setProperty(k, v.getPropertyValue(k)));
      sombra.style.background = 'var(--fundo)';
      sombra.style.color = 'var(--tinta)';
    }
    sombra.append(copia);
    document.body.append(sombra);
    pinta();
    if (muda)
      return void this.move(sombra, { opacity: [1, 0] }, 520, { easing: 'ease-in-out', fill: 'forwards' }).finished.then(
        () => sombra.remove(),
        () => {}
      );
    this.move(copia, { opacity: [1, 0], transform: ['none', `translateX(${s * -30}px)`] }, 170, {
      easing: 'ease-in',
      fill: 'forwards'
    }).finished.then(
      () => sombra.remove(),
      () => {}
    );
    this.move(mesma ? m.querySelector('.leitura>article') : m, { opacity: [0, 1], transform: [`translateX(${s * 44}px)`, 'none'] }, 400, {
      delay: 140,
      fill: 'backwards'
    });
  },
  /* O traço do menu desliza da seção antiga para a nova. */
  traco(antes) {
    const f = document.querySelector('#nav .fio');
    if (!f || !antes) return;
    const n = f.getBoundingClientRect();
    if (Math.abs(n.left - antes.left) > 1)
      this.move(f, { transform: [`translateX(${antes.left - n.left}px) scaleX(${antes.width / n.width})`, 'none'] }, 420);
  },
  /* O painel do módulo nasce do pino tocado e se recolhe ao fechar. */
  abrir(d, b) {
    const p = b.getBoundingClientRect(),
      r = d.getBoundingClientRect();
    this.move(
      d,
      {
        opacity: [0, 1, 1],
        transform: [
          `translate(${p.left + p.width / 2 - r.left - r.width / 2}px,${p.top + p.height / 2 - r.top - r.height / 2}px) scale(.12)`,
          'none'
        ]
      },
      440
    );
    this.move(d, { opacity: [0, 1] }, 260, { pseudoElement: '::backdrop' });
  },
  fechar(d) {
    const a = this.move(d, { opacity: [1, 0], transform: ['none', 'translateY(14px) scale(.96)'] }, 170, {
      easing: 'ease-in',
      fill: 'forwards'
    });
    if (!a) return d.close();
    this.move(d, { opacity: [1, 0] }, 170, { pseudoElement: '::backdrop', fill: 'forwards' });
    a.finished.then(
      () => {
        d.close();
        d.getAnimations({ subtree: true }).forEach(x => x.cancel());
      },
      () => {}
    );
  },
  resposta() {
    this.move(document.getElementById('resultado'), { opacity: [0, 1], transform: ['translateY(22px)', 'none'] }, 460, {
      fill: 'backwards'
    });
  },
  erro() {
    this.move(
      document.getElementById('erro'),
      { transform: ['none', 'translateX(-7px)', 'translateX(6px)', 'translateX(-3px)', 'none'] },
      320,
      { easing: 'ease-out' }
    );
  },
  /* O item clicado cede um pouco, e um anel se abre onde o dedo tocou. */
  toque(e) {
    if (e.button || this.quieto.matches) return;
    const el = e.target.closest('a,button,label,summary');
    if (!el || el.disabled || el.closest('#abertura')) return;
    if (!el.closest('#livro')) {
      const w = el.getBoundingClientRect().width;
      this.move(el, { transform: ['none', `scale(${w > 500 ? 0.985 : w > 200 ? 0.97 : 0.93})`, 'none'] }, 260, {
        composite: 'add',
        easing: 'ease-out'
      });
    }
    const n = document.createElement('i');
    n.className = 'anel';
    n.style.cssText = `left:${e.clientX}px;top:${e.clientY}px`;
    (el.closest('dialog') || document.body).append(n);
    if (el.closest('dialog')) {
      const r = n.getBoundingClientRect();
      n.style.left = 2 * e.clientX - r.left - r.width / 2 + 'px';
      n.style.top = 2 * e.clientY - r.top - r.height / 2 + 'px';
    }
    this.move(n, { opacity: [0.85, 0], transform: ['scale(.2)', 'scale(1)'] }, 480, { fill: 'forwards' }).finished.then(
      () => n.remove(),
      () => n.remove()
    );
  }
};
addEventListener('pointerdown', e => Passagem.toque(e));
