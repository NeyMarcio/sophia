/* Abertura: a marca é desenhada no centro e voa até a barra. Uma vez por sessão; qualquer clique ou tecla pula. */
export function abertura() {
  const marca = document.querySelector('.marca');
  const redesenhar = () => {
    if (marca.classList.contains('traca')) return;
    marca.classList.add('traca');
    setTimeout(() => marca.classList.remove('traca'), 1300);
  };
  marca.addEventListener('mouseenter', redesenhar);
  let vista = false;
  try {
    vista = sessionStorage.getItem('sophia.abertura');
    sessionStorage.setItem('sophia.abertura', '1');
  } catch (e) {
    /* sem sessão: mostra sempre */
  }
  if (vista || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const tela = document.createElement('div'),
    m = marca.cloneNode(true);
  const texto = [...m.childNodes].find(n => n.nodeType === 3),
    letras = document.createElement('span');
  letras.className = 'letras';
  letras.innerHTML = [...'SOPHIA'].map((l, i) => `<span style="animation-delay:${0.75 + i * 0.075}s">${l}</span>`).join('');
  texto.replaceWith(letras);
  m.classList.add('traca', 'marca-voo');
  m.removeAttribute('href');
  /* A fonte pode chegar depois da primeira medida: mede de novo quando ela estiver pronta. */
  let centro;
  const medir = () => {
    const r = marca.getBoundingClientRect(),
      k = Math.min(3.6, (innerWidth * 0.74) / r.width);
    m.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;
    m.style.transform =
      centro = `translate(${innerWidth / 2 - r.left - r.width / 2}px,${innerHeight * 0.47 - r.top - r.height / 2}px) scale(${k})`;
  };
  medir();
  let voando = false;
  document.fonts?.ready.then(() => voando || medir());
  tela.id = 'abertura';
  tela.setAttribute('aria-hidden', 'true');
  tela.innerHTML = '<div class="pano"></div>';
  tela.append(m);
  document.body.append(tela);
  marca.style.visibility = 'hidden';
  let foi = false;
  const fim = () => {
    tela.remove();
    marca.style.visibility = '';
    removeEventListener('pointerdown', pular, true);
    removeEventListener('keydown', pular, true);
  };
  const pular = () => {
    foi = true;
    fim();
  };
  addEventListener('pointerdown', pular, true);
  addEventListener('keydown', pular, true);
  setTimeout(() => {
    if (foi) return;
    voando = true;
    const o = { duration: 720, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'forwards' };
    tela.firstChild.animate({ opacity: [1, 0] }, { ...o, easing: 'ease-in' });
    m.animate({ transform: [centro, 'none'] }, o).finished.then(
      () => foi || fim(),
      () => {}
    );
  }, 1950);
}
