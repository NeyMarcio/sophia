/* Sol, coroa de louros e coruja, usados em mais de uma tela. */
export const SOL = `<svg viewBox="-25 -25 50 50" aria-hidden="true">${Array.from({ length: 16 }, (_, i) => `<path transform="rotate(${i * 22.5})" d="M-1.9-9L0 ${i % 2 ? -19 : -25}L1.9-9Z"/>`).join('')}<circle r="7"/></svg>`;
/* Coroa de louros, marca do caso: cresce com as dimensões sólidas e fica dourada quando conquistada. */
export function louros(esq, dir, ic) {
  const ramo = (cheias, d) =>
    Array.from({ length: 7 }, (_, i) => {
      const a = ((162 - i * 23) * Math.PI) / 180,
        x = 50 + d * 36 * Math.sin(a),
        y = 50 - 36 * Math.cos(a),
        g = d * (162 - i * 23);
      return `<path class="${i < cheias ? 'f' : ''}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(g - d * 28).toFixed(0)})" d="M0 0C${-7 * d}-3 ${-8 * d}-11 ${-2 * d}-17C${3 * d}-11 ${4 * d}-5 0 0Z"/>`;
    }).join('');
  return `<span class="louros" aria-hidden="true"><svg viewBox="0 0 100 100">${ramo(esq, -1)}${ramo(dir, 1)}</svg>${ic}</span>`;
}
/* Coruja de Atena, marca do conteúdo. Cada questão certa abre um olho, e o acerto depois de 14 dias enche o ramo de oliveira. */
export function coruja(olhos, ramo, ic) {
  const olho = (x, aberto) =>
    aberto
      ? `<circle class="iris" cx="${x}" cy="33" r="8.6"/><circle class="pupila" cx="${x}" cy="33" r="4"/>`
      : `<path d="M${x - 7} 33Q${x} 39 ${x + 7} 33"/>`;
  const folha = (x, y, g) =>
    `<path class="folha${ramo ? ' f' : ''}" transform="translate(${x} ${y}) rotate(${g})" d="M0 0C-4.5-3-4.5-9 0-14C4.5-9 4.5-3 0 0Z"/>`;
  return `<span class="coruja" aria-hidden="true"><svg viewBox="0 0 100 100"><path class="corpo" d="M50 17C43 17 36 15 29 8C27 17 26 25 27 33C22 44 21 62 28 74C33 83 41 88 50 88S67 83 72 74C79 62 78 44 73 33C74 25 73 17 71 8C64 15 57 17 50 17Z"/>
  <path class="asa${olhos ? ' f' : ''}" d="M27 42C18 54 18 72 28 84C34 76 36 58 27 42Z"/><path class="asa${olhos > 1 ? ' f' : ''}" d="M73 42C82 54 82 72 72 84C66 76 64 58 73 42Z"/>
  <circle class="disco-o" cx="38.5" cy="33" r="11.5"/><circle class="disco-o" cx="61.5" cy="33" r="11.5"/>${olho(38.5, olhos > 0)}${olho(61.5, olhos > 1)}<path class="bico" d="M50 36L46 43L50 50L54 43Z"/>
  <path class="galho" d="M6 93Q50 86 94 93M43 87v4M47 87v4M53 87v4M57 87v4"/>${folha(20, 91, -62)}${folha(13, 92, -118)}${folha(30, 90, -118)}${folha(80, 91, 62)}${folha(87, 92, 118)}${folha(70, 90, 118)}</svg>${ic}</span>`;
}
