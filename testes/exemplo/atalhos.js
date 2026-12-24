/* Só na versão de teste: faixa com atalhos para não precisar estudar nem esperar. */
document.addEventListener('DOMContentLoaded', () => {
  const f = document.createElement('div'); f.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px 18px;align-items:center;justify-content:center;padding:8px 20px;background:var(--placa);color:#FFF5E0;font-size:16px'; f.innerHTML = '<span>Versão de teste. O progresso daqui é separado do seu.</span>';
  const b = (t, a) => { const x = document.createElement('button'); x.type = 'button'; x.textContent = t; x.style.cssText = 'font:inherit;color:inherit;background:none;border:1px solid #FFF5E088;padding:4px 14px;cursor:pointer'; x.onclick = a; f.append(x); };
  b('Liberar o caso', () => { for (const c of CASOS) for (const u of c.unidades) { un(u).conceito ||= Date.now(); UID[u].exercicios.filter(q => q.tipo !== 'escrita' && !q.oraculo).slice(0, 2).forEach((q, i) => { if (!tent(q.id).some(conta)) E.tentativas.push({ q: q.id, t: Date.now() - 100 + i, ok1: true, ok2: true, conf: 2, origem: 'unidade' }); }); } salvar(); location.hash = '#/casos'; pintar(); });
  b('Adiantar 7 dias', () => { for (const id in E.casos) for (const t of E.casos[id].tent) t.fechada -= 7 * DIA; Arquivo.gravar(JSON.stringify(E)); location.hash = '#/casos'; pintar(); });
  b('Recomeçar o teste', () => { substituir(novo()); Caso.S = null; Caso.ver = null; location.hash = '#/casos'; pintar(); });
  document.body.prepend(f);
});
