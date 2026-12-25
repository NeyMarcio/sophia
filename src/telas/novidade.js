/* Aviso de conceito desbloqueado. Fica 5 segundos no canto e leva ao glossário, onde a palavra se revela. */
import { rota } from '../rota.js';
import { Livro } from './glossario.js';

export const Novidade = {
  tempo: 5000,
  el: null,
  relogio: 0,
  avisar(ps) {
    this.fechar(true);
    if (!ps.length) return;
    const n = ps.length,
      el = (this.el = document.createElement('div'));
    el.className = 'novidade';
    el.innerHTML = `<button type="button" class="nv-ir"><span class="nv-insc" aria-hidden="true">${Livro.inscricao(ps[0])}</span><strong>${n > 1 ? n + ' conceitos desbloqueados' : 'Conceito desbloqueado'}</strong><span class="nv-t">Adicionado${n > 1 ? 's' : ''} ao glossário. <b>Revelar</b>${ICO.seta}</span></button><button type="button" class="nv-x" aria-label="Fechar aviso">${ICO.x}</button><i class="nv-fio"></i>`;
    el.querySelector('.nv-ir').onclick = () => {
      this.fechar(true);
      Livro.pedido = ps[0];
      if (rota()[0] === 'biblioteca') Livro.atender();
      else location.hash = '#/biblioteca';
    };
    el.querySelector('.nv-x').onclick = () => {
      this.fechar();
      document.getElementById('main').focus({ preventScroll: true });
    };
    /* Com o mouse ou o teclado sobre o aviso, a contagem espera. */
    let resta = this.tempo,
      ini = 0;
    const corre = () => {
      clearTimeout(this.relogio);
      if (this.el !== el) return;
      ini = performance.now();
      el.classList.remove('espera');
      this.relogio = setTimeout(() => this.fechar(), resta);
    };
    const pausa = () => {
      if (el.classList.contains('espera')) return;
      clearTimeout(this.relogio);
      resta = Math.max(1200, resta - (performance.now() - ini));
      el.classList.add('espera');
    };
    const volta = () => {
      if (!el.matches(':hover') && !el.contains(document.activeElement)) corre();
    };
    el.addEventListener('pointerenter', pausa);
    el.addEventListener('focusin', pausa);
    el.addEventListener('pointerleave', volta);
    el.addEventListener('focusout', () => setTimeout(volta));
    document.getElementById('novidades').append(el);
    corre();
  },
  fechar(ja) {
    clearTimeout(this.relogio);
    const el = this.el;
    if (!el) return;
    this.el = null;
    if (ja || matchMedia('(prefers-reduced-motion:reduce)').matches) return el.remove();
    el.classList.add('sai');
    setTimeout(() => el.remove(), 350);
  }
};
