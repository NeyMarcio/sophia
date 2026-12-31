/* Abre o conteúdo, que vai compactado no index.html: sem isso, a página passa dos 3 MB que o LinkedIn aceita para gerar a prévia.
   Descompacta DEFLATE (RFC 1951) aqui mesmo, porque o DecompressionStream só existe em navegadores a partir de 2023.
   Roda antes do código, sem módulos. Por isso, não entra no esbuild. */
(function () {
  function inflar(e, tamanho) {
    var o = new Uint8Array(tamanho), p = 0, n = 0, bb = 0, bc = 0;
    function bits(q) { while (bc < q) { bb |= e[p++] << bc; bc += 8; } var v = bb & ((1 << q) - 1); bb >>>= q; bc -= q; return v; }
    function arvore(l) {
      var c = new Uint16Array(16), d = new Uint16Array(16), s = new Uint16Array(l.length), i;
      for (i = 0; i < l.length; i++) c[l[i]]++;
      c[0] = 0;
      for (i = 1; i < 16; i++) d[i] = d[i - 1] + c[i - 1];
      for (i = 0; i < l.length; i++) if (l[i]) s[d[l[i]]++] = i;
      return { c: c, s: s };
    }
    function ler(t) {
      var cod = 0, pri = 0, ind = 0;
      for (var k = 1; k < 16; k++) { cod |= bits(1); var q = t.c[k]; if (cod - q < pri) return t.s[ind + cod - pri]; ind += q; pri = (pri + q) << 1; cod <<= 1; }
      throw new Error('conteúdo danificado');
    }
    var LB = [3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258];
    var LE = [0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0];
    var DB = [1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577];
    var DE = [0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
    var OR = [16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15], fim, i;
    do {
      fim = bits(1); var tipo = bits(2), L, D, l;
      if (tipo === 0) { bb = bc = 0; var q = e[p] | e[p + 1] << 8; p += 4; while (q--) o[n++] = e[p++]; continue; }
      if (tipo === 1) { l = []; for (i = 0; i < 288; i++) l.push(i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8); L = arvore(l); l = []; for (i = 0; i < 30; i++) l.push(5); D = arvore(l); }
      else {
        var hl = bits(5) + 257, hd = bits(5) + 1, hc = bits(4) + 4; l = [];
        for (i = 0; i < 19; i++) l.push(0);
        for (i = 0; i < hc; i++) l[OR[i]] = bits(3);
        var C = arvore(l); l = [];
        while (l.length < hl + hd) { var y = ler(C), v = 0, r = 1; if (y < 16) v = y; else if (y === 16) { v = l[l.length - 1]; r = 3 + bits(2); } else r = y === 17 ? 3 + bits(3) : 11 + bits(7); while (r--) l.push(v); }
        L = arvore(l.slice(0, hl)); D = arvore(l.slice(hl));
      }
      for (;;) { var x = ler(L); if (x === 256) break; if (x < 256) { o[n++] = x; continue; } x -= 257; var t = LB[x] + bits(LE[x]), z = ler(D), dist = DB[z] + bits(DE[z]); while (t--) { o[n] = o[n - dist]; n++; } }
    } while (!fim);
    return o;
  }

  var pacote = document.getElementById('conteudo'), texto = atob(pacote.textContent), bytes = new Uint8Array(texto.length);
  for (var i = 0; i < texto.length; i++) bytes[i] = texto.charCodeAt(i);
  // Um script comum, para que CONTEUDO, PALAVRAS, CASOS e FERRAMENTAS continuem globais.
  var s = document.createElement('script');
  s.textContent = new TextDecoder().decode(inflar(bytes, +pacote.getAttribute('data-bytes')));
  document.body.appendChild(s);
})();
