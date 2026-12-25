/* Glossário em forma de livro. As folhas são cortadas em tiras para se curvarem ao virar. */
import { UID } from '../nucleo/catalogo.js';
import { E, salvar } from '../nucleo/progresso.js';
import { esc, plural } from '../nucleo/texto.js';
import { SOL } from '../visual/ornamentos.js';

/* Letras das palavras escondidas: formas das inscrições gregas arcaicas, desenhadas em traços. [largura, traço] */
const TRACOS = {
  a: [8, 'M0 12L4 0L8 12M1.6 8.6L6.2 6.4'],
  b: [7, 'M0 12V0L6 3L0 6L7 9L0 12'],
  c: [7, 'M0 0V12M7 0L0 6.5L7 12'],
  d: [9, 'M0 12L4.5 0L9 12Z'],
  e: [7, 'M0 0V12M0 .4L6.5 2M0 5.6L5.5 7.2M0 10.4L6.5 12'],
  f: [8, 'M4 0V12M4 2.5L8 6L4 9.5L0 6Z'],
  g: [6, 'M0 12V0L6 2.6'],
  h: [7, 'M0 0V12M7 0V12M0 6H7'],
  i: [2, 'M1 0V12'],
  l: [8, 'M0 12L4 0L8 12'],
  m: [9, 'M0 12V0L4.5 6.5L9 0V12'],
  n: [7, 'M0 12V0L7 12V0'],
  o: [8, 'M4 1L8 6L4 11L0 6Z'],
  p: [7, 'M0 12V0H7V7'],
  q: [7, 'M3.5 0L7 3.5L3.5 7L0 3.5ZM3.5 7V12'],
  r: [6, 'M0 12V0L6 3L0 6'],
  s: [7, 'M7 0L0 2.5L5 6L0 9.5L7 12'],
  t: [8, 'M0 0H8M4 0V12'],
  u: [8, 'M0 0L4 6L8 0M4 6V12'],
  v: [6, 'M0 12V0H6M0 5H5'],
  w: [9, 'M0 12H3L.5 5L4.5 0L8.5 5L6 12H9'],
  x: [8, 'M0 0L8 12M8 0L0 12'],
  z: [7, 'M0 0H7M3.5 0V12M0 12H7'],
  ' ': [2, 'M1 2.5V2.6M1 6V6.1M1 9.5V9.6']
};
Object.assign(TRACOS, { j: TRACOS.i, k: TRACOS.c, y: TRACOS.u, 1: TRACOS.i, 5: TRACOS.p, '-': TRACOS[' '] });
export const Livro = {
  i: 0,
  tiras: 12,
  mov: null,
  el: null,
  simples: s =>
    s
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase(),
  /* Escreve uma palavra nas letras antigas. A sigla entre parênteses fica de fora. */
  inscricao(a) {
    let n = 0;
    const letra = c => {
      const [w, d] = TRACOS[c] || TRACOS.o;
      return `<svg viewBox="-1 -1 ${w + 2} 14" style="--w:${w + 2};--k:${n++}"><path pathLength="1" d="${d}"/></svg>`;
    };
    return this.simples(a)
      .replace(/ \(.*/, '')
      .split(' ')
      .map((p, i, t) => `<span>${[...p].map(letra).join('')}${i < t.length - 1 ? letra(' ') : ''}</span>`)
      .join('');
  },
  verbete(a, b) {
    const est = E.palavras[a],
      [onde, dica] = PALAVRAS[a],
      [id, n] = onde.split('/'),
      k = est === 2 ? 'vista' : est ? 'nova' : 'oculta';
    const velha =
      k === 'vista'
        ? ''
        : `<dt class="insc"><i aria-hidden="true">${this.inscricao(a)}</i>${est ? '' : '<b class="so-leitor">Palavra ainda não descoberta</b>'}</dt><dd class="dica"${est ? ' aria-hidden="true"' : ''}>${dica} <a href="#/unidade/${id}/${n}"${est ? ' tabindex="-1"' : ''}>${ICO.seta}<span>Unidade ${id} · ${UID[id].secoes[n].t}</span></a></dd>`;
    return [k, (est ? `<dt class="real">${a}</dt><dd class="real">${b}</dd>` : '') + velha];
  },
  novas: () => CONTEUDO.glossario.map(x => x[0]).filter(a => E.palavras[a] === 1),
  verNovas() {
    const a = this.novas()[0];
    if (!a) return;
    const p = this.onde[a] + 2;
    this.ir(this.um ? p : Math.ceil(p / 2));
  },
  /* Vem do aviso: traz o livro para a tela e abre na página da palavra. */
  atender() {
    const a = this.pedido;
    this.pedido = null;
    if (!Object.hasOwn(this.onde, a)) return;
    document.querySelector('.glossario').scrollIntoView();
    const p = this.onde[a] + 2;
    this.ir(this.um ? p : Math.ceil(p / 2));
  },
  contar() {
    const t = CONTEUDO.glossario.length,
      n = CONTEUDO.glossario.filter(([a]) => E.palavras[a]).length,
      v = this.novas().length,
      c = document.getElementById('gl-conta'),
      s = document.getElementById('gl-selo');
    if (c)
      c.innerHTML = `<strong>${n} de ${t}</strong> palavras descobertas${v ? `<button type="button" data-a="novas">${v === 1 ? 'Ver a palavra nova' : `Ver as ${v} novas`}${ICO.seta}</button>` : ''}`;
    if (s) s.textContent = v ? plural(v, 'nova', 'novas') : '';
  },
  /* As palavras descobertas trocam as letras antigas pelas nossas quando a página está à vista. */
  revelar() {
    clearTimeout(this.relogio);
    if (this.mov || !this.vis || !this.el?.isConnected) return;
    const t = this.el.querySelector('.lado .termo.nova:not(.surge)');
    if (!t || !t.offsetParent) return;
    this.relogio = setTimeout(
      () => {
        if (this.mov || !this.vis || !t.isConnected) return;
        const a = t.dataset.t,
          p = this.onde[a] + 2,
          dt = t.querySelector('dt.real'),
          quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
        E.palavras[a] = 2;
        salvar();
        this.pags[p] = this.pags[p].replace(`termo nova" data-t="${esc(a)}"`, `termo vista" data-t="${esc(a)}"`);
        this.contar();
        if (quieto) {
          t.classList.replace('nova', 'vista');
          t.classList.add('achado');
          return this.revelar();
        }
        let k = 0;
        dt.setAttribute('aria-label', a);
        dt.innerHTML = a
          .split(' ')
          .map(w => `<span aria-hidden="true">${[...w].map(c => `<i style="--k:${k++}">${esc(c)}</i>`).join('')}</span>`)
          .join(' ');
        t.style.setProperty('--n', k);
        t.classList.add('surge');
        setTimeout(
          () => {
            if (!t.isConnected) return;
            dt.textContent = a;
            dt.removeAttribute('aria-label');
            t.classList.remove('surge');
            t.classList.replace('nova', 'vista');
          },
          2300 + k * 45
        );
        this.revelar();
      },
      this.primeira ? 450 : 700
    );
    this.primeira = false;
  },
  html() {
    return `<section class="glossario" aria-labelledby="gl-t"><div class="gl-topo"><h2 class="sep" id="gl-t">Glossário</h2><form id="gl-busca" role="search"><label for="gl-q" class="so-leitor">Procurar um termo no glossário</label><input id="gl-q" list="gl-lista" autocomplete="off" placeholder="Procurar um termo"><datalist id="gl-lista">${CONTEUDO.glossario
      .filter(([a]) => E.palavras[a])
      .map(([a]) => `<option value="${esc(a)}">`)
      .join('')}</datalist><button class="bt2">Procurar</button></form></div>
    <p id="gl-conta"></p><p id="gl-msg" class="erro" role="status"></p><div class="mesa"><div class="livro" id="livro" style="${this.L ? `--L:${this.L}px;--A:${this.A}px` : ''}"></div></div>
    <div class="gl-pe"><button type="button" class="bt2" data-a="folha" data-v="-1">${ICO.volta}Página anterior</button><span id="gl-pos" role="status"></span><button type="button" class="bt2" data-a="folha" data-v="1">Próxima página${ICO.seta}</button></div></section>`;
  },
  async montar() {
    const el = (this.el = document.getElementById('livro'));
    if (!el) return;
    this.parar();
    await document.fonts.load('20px Macondo', 'Aç');
    if (!el.isConnected) return;
    const cabe = el.parentElement.clientWidth,
      um = (this.um = cabe < 780);
    this.L = Math.floor(Math.min(492, um ? cabe : cabe / 2) / this.tiras) * this.tiras;
    this.A = Math.round(Math.min(this.L * (um ? 1.35 : 1.28), Math.max(440, innerHeight - 290)));
    el.style.cssText = `--L:${this.L}px;--A:${this.A}px`;
    el.classList.toggle('um', um);
    this.paginar();
    this.i = Math.min(this.i, this.fim());
    this.vis = false;
    this.olho?.disconnect();
    this.primeira = true;
    this.mostrar();
    this.contar();
    (this.olho = new IntersectionObserver(
      ([x]) => {
        this.vis = x.isIntersecting;
        this.revelar();
      },
      { threshold: 0.4 }
    )).observe(el);
    if (this.pedido) this.atender();
  },
  paginar() {
    const prova = document.createElement('div');
    prova.className = 'pg prova';
    prova.innerHTML = '<dl></dl>';
    this.el.replaceChildren(prova);
    const dl = prova.firstChild,
      folhas = [];
    this.onde = {};
    this.letras = {};
    let ant = '',
      atual = [];
    const fecha = () => {
      folhas.push(atual.join(''));
      atual = [];
    };
    for (const [a, b] of CONTEUDO.glossario) {
      const l = this.simples(a)[0].toUpperCase(),
        [k, v] = this.verbete(a, b),
        t = `${l !== ant ? `<div class="letra" aria-hidden="true">${l}</div>` : ''}<div class="termo ${k}" data-t="${esc(a)}">${v}</div>`;
      dl.innerHTML = atual.join('') + t;
      if (atual.length && dl.offsetHeight > dl.parentElement.clientHeight - 96) fecha();
      atual.push(t);
      this.onde[a] = folhas.length;
      if (l !== ant) this.letras[l] = a;
      ant = l;
    }
    fecha();
    const capa = `<div class="pg capa"><div class="capa-m">${SOL}<p class="capa-t">Glossário</p><p>As palavras da SOPHIA</p><svg class="capa-s" viewBox="0 0 7 9" aria-hidden="true"><path d="M4.5 2.5H6.5V.5H.5V4.5H6.5V8.5H.5V6.5H4.5"/></svg></div></div>`;
    const indice = `<div class="pg"><p class="pg-t">Índice</p><p class="pg-s">Escolha uma letra</p><div class="indice">${Object.entries(
      this.letras
    )
      .map(([l, a]) => `<button type="button" data-a="termo" data-t="${esc(a)}" aria-label="Letra ${l}">${l}</button>`)
      .join('')}</div></div>`;
    this.pags = [capa, indice, ...folhas.map((h, n) => `<div class="pg"><dl>${h}</dl><p class="num">${n + 1}</p></div>`)];
    if (!this.um && this.pags.length % 2 === 0)
      this.pags.push(`<div class="pg"><div class="fecho">${SOL}<p>As letras antigas se revelam conforme você estuda.</p></div></div>`);
    this.pags.push('<div class="pg capa"><div class="capa-m"></div></div>');
    this.termos = folhas.length;
  },
  fim() {
    return this.um ? this.pags.length - 1 : this.pags.length / 2;
  },
  /* Páginas à esquerda e à direita na posição i. No modo de uma página, só existe a direita. */
  esq(i) {
    return this.um ? '' : this.pags[2 * i - 1] || '';
  },
  dir(i) {
    return this.um ? this.pags[i] : this.pags[2 * i] || '';
  },
  desloca(i) {
    return this.um ? 0 : i === 0 ? -25 : i === this.fim() ? 25 : 0;
  },
  mostrar() {
    const i = this.i,
      n = p => Math.min(Math.max(p, 1), this.termos),
      u = this.um;
    this.el.innerHTML = `<div class="lado e">${this.esq(i)}</div><div class="lado d">${this.dir(i)}</div>`;
    this.el.style.translate = this.desloca(i) + '%';
    this.el.classList.toggle('aberto', !u && i > 0 && i < this.fim());
    this.el.classList.remove('so-d', 'so-e');
    const p = u ? i - 1 : 2 * i - 2,
      tx =
        i === 0
          ? 'Capa'
          : i === this.fim()
            ? 'Fim do livro'
            : u
              ? p < 1
                ? 'Índice'
                : `Página ${n(p)} de ${this.termos}`
              : i === 1
                ? `Índice e página 1 de ${this.termos}`
                : p > this.termos
                  ? `Página ${this.termos} de ${this.termos}`
                  : p === this.termos
                    ? `Página ${p} de ${this.termos}`
                    : `Páginas ${p} e ${p + 1} de ${this.termos}`;
    document.getElementById('gl-pos').textContent = tx;
    for (const b of document.querySelectorAll('[data-a=folha]')) b.disabled = +b.dataset.v < 0 ? i === 0 : i === this.fim();
    this.primeira = true;
    this.revelar();
  },
  /* Prepara a folha entre a posição atual e a de destino. */
  levantar(alvo) {
    const de = this.i,
      a = Math.min(de, alvo),
      b = Math.max(de, alvo),
      w = this.L / this.tiras,
      dura = a === 0 || b === this.fim();
    const verso = this.um ? '<div class="pg"></div>' : this.esq(b);
    this.el.innerHTML = `<div class="lado e">${this.esq(a)}<i class="sombra"></i></div><div class="lado d">${this.dir(b)}<i class="sombra"></i></div><div class="folha" inert aria-hidden="true"></div>`;
    this.el.classList.toggle('aberto', !this.um && a > 0 && b < this.fim());
    this.el.classList.toggle('so-d', !this.um && a === 0 && b < this.fim());
    this.el.classList.toggle('so-e', !this.um && a > 0 && b === this.fim());
    let pai = this.el.querySelector('.folha');
    const ts = [];
    for (let k = 0; k < this.tiras; k++) {
      const t = document.createElement('div');
      t.className = 'tira';
      t.style.cssText = `width:${w}px;left:${k ? w : 0}px`;
      t.innerHTML = `<div class="face" style="width:${w + 0.7}px"><div style="left:${-k * w}px">${this.dir(a)}</div><i></i></div><div class="face verso" style="width:${w + 0.7}px"><div style="left:${-(this.tiras - 1 - k) * w}px">${verso}</div><i></i></div>`;
      pai.append(t);
      ts.push(t);
      pai = t;
    }
    this.mov = { de, alvo, a, b, ts, atraso: dura ? 0 : 0.38, p: de < alvo ? 0 : 1, sombras: this.el.querySelectorAll('.sombra') };
    this.dobrar(this.mov.p);
  },
  /* p vai de 0 (folha à direita) a 1 (à esquerda). A borda livre anda na frente e puxa o resto. */
  dobrar(p) {
    const m = this.mov,
      n = this.tiras;
    m.p = p;
    let ant = 0,
      sa = null;
    m.ts.forEach((t, k) => {
      const frente = k / (n - 1),
        at = m.atraso,
        q = Math.min(1, Math.max(0, p * (1 + at) - at * (m.alvo > m.de ? 1 - frente : frente))),
        g = -180 * q;
      t.style.transform = `rotateY(${g - ant}deg)`;
      ant = g;
      const s = Math.sin(q * Math.PI) * 0.3,
        x = sa ?? s,
        cor = v => `rgba(28,15,5,${v.toFixed(3)})`;
      sa = s;
      t.children[0].lastChild.style.background = `linear-gradient(90deg,${cor(x)},${cor(s)})`;
      t.children[1].lastChild.style.background = `linear-gradient(270deg,${cor(x * 0.8)},${cor(s * 0.8)})`;
    });
    const s = Math.sin(p * Math.PI);
    m.sombras[0].style.opacity = p > 0.5 ? s * 0.26 : 0;
    m.sombras[1].style.opacity = p < 0.5 ? s * 0.26 : s * 0.08;
    const x = this.desloca(m.a),
      y = this.desloca(m.b);
    this.el.style.translate = x + (y - x) * p + '%';
  },
  soltar(ate, ms) {
    const m = this.mov,
      ini = m.p,
      t0 = performance.now(),
      id = (m.id = {});
    return new Promise(ok => {
      const passo = t => {
        if (this.mov !== m || m.id !== id || !this.el.isConnected) return ok(false);
        const f = Math.min(1, Math.max(0, (t - t0) / ms)),
          e = f < 0.5 ? 2 * f * f : 1 - (2 - 2 * f) ** 2 / 2;
        this.dobrar(ini + (ate - ini) * e);
        if (f < 1) return requestAnimationFrame(passo);
        this.i = ate === 1 ? m.b : m.a;
        this.mov = null;
        this.mostrar();
        ok(true);
      };
      requestAnimationFrame(passo);
    });
  },
  parar() {
    if (this.mov) {
      this.i = this.mov.alvo;
      this.mov = null;
    }
  },
  async ir(alvo) {
    if (this.mov) {
      this.parar();
      this.mostrar();
    }
    alvo = Math.min(Math.max(alvo, 0), this.fim());
    if (alvo === this.i) return true;
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
      this.i = alvo;
      this.mostrar();
      return true;
    }
    this.levantar(alvo);
    return this.soltar(alvo > this.mov.de ? 1 : 0, 900);
  },
  passar(d) {
    return this.ir(this.i + d);
  },
  async termo(a) {
    const p = this.onde[a] + 2;
    if (!(await this.ir(this.um ? p : Math.ceil(p / 2)))) return;
    const t = [...this.el.querySelectorAll('.termo')].find(x => x.dataset.t === a);
    if (t) {
      t.classList.add('achado');
      t.tabIndex = -1;
      t.focus({ preventScroll: true });
    }
  },
  buscar(s) {
    const q = this.simples(s.trim()),
      g = CONTEUDO.glossario.map(x => x[0]),
      msg = document.getElementById('gl-msg');
    if (!q) return;
    const a = g.find(x => this.simples(x) === q) || g.find(x => this.simples(x).startsWith(q)) || g.find(x => this.simples(x).includes(q));
    msg.textContent = !a
      ? 'Esse termo não está no glossário.'
      : E.palavras[a]
        ? ''
        : 'Esta palavra ainda está escondida. A dica mostra onde encontrá-la.';
    if (a) {
      this.el.scrollIntoView({ block: 'nearest' });
      this.termo(a);
    }
  },
  /* Arrastar a página com o mouse, ou clicar nela. */
  pegar(e) {
    if (e.button || e.target.closest('button,a') || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    if (this.mov) {
      this.parar();
      this.mostrar();
    }
    const r = this.el.getBoundingClientRect(),
      eixo = this.um ? r.left : r.left + r.width / 2,
      d = this.um ? (e.clientX > r.left + r.width / 3 ? 1 : -1) : e.clientX > eixo ? 1 : -1,
      x0 = e.clientX;
    if (this.i + d < 0 || this.i + d > this.fim()) return;
    let m = null,
      ux = x0,
      vel = 0;
    const move = v => {
      if (!m) {
        if (Math.abs(v.clientX - x0) < 6) return;
        this.levantar(this.i + d);
        m = this.mov;
      }
      if (this.mov !== m) return solta();
      vel = v.clientX - ux;
      ux = v.clientX;
      const g = (v.clientX - x0) / (2 * this.L);
      this.dobrar(Math.min(1, Math.max(0, d > 0 ? -g : 1 - g)));
    };
    const solta = () => {
      removeEventListener('pointermove', move);
      removeEventListener('pointerup', solta);
      removeEventListener('pointercancel', solta);
      if (!m) return void this.passar(d);
      if (this.mov !== m) return;
      const vai = d > 0 ? vel < -3 || (m.p > 0.35 && vel < 3) : vel > 3 || (m.p < 0.65 && vel > -3),
        ate = d > 0 === vai ? 1 : 0;
      this.soltar(ate, 150 + 600 * Math.abs(ate - m.p));
    };
    addEventListener('pointermove', move);
    addEventListener('pointerup', solta);
    addEventListener('pointercancel', solta);
  }
};
document.addEventListener('pointerdown', e => {
  if (e.target.closest('#livro')) Livro.pegar(e);
});
document.addEventListener('submit', e => {
  if (e.target.id === 'gl-busca') {
    e.preventDefault();
    Livro.buscar(e.target.elements['gl-q'].value);
  }
});
document.addEventListener('keydown', e => {
  const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (d && e.target.closest('.glossario') && e.target.id !== 'gl-q') {
    e.preventDefault();
    Livro.passar(d);
  }
});
{
  let t,
    w = innerWidth;
  addEventListener('resize', () => {
    if (innerWidth === w) return;
    w = innerWidth;
    clearTimeout(t);
    t = setTimeout(() => document.getElementById('livro') && Livro.montar(), 150);
  });
}
