/* Sites: a página desce sozinha, passa para o próximo, e a janela pode ser arrastada */
(() => {
  const S = [
    ['techimport', 'TechImport', 'Implantes ortopédicos. Peças em 3D que o visitante gira e desmonta, busca por código e versão em inglês.'],
    ['target', 'Target Performance', 'Preparação automotiva. Um gráfico mostra o ganho de potência de cada estágio.'],
    ['btech', 'B-Tech Soluções', 'Empresa de TI onde trabalho. Apresenta os serviços, o ERP e leva o visitante ao contato.', 'btechsolucoes.com.br'],
    ['v8', 'V8 Equipamentos', 'Máquinas para aço. Catálogo com filtro e a linha de produção desenhada etapa por etapa.'],
    ['vistasky', 'VistaSky', 'Monitoramento por drone. Compara a câmera comum com a térmica, em português e inglês.'],
    ['boosthaus', 'Boosthaus', 'Importação de carros clássicos. Site em português e inglês.', 'boosthaus.com.br'],
    ['gigliotti', 'Gigliotti Baldi', 'Corretora de seguros. Coberturas por tipo e cotação pelo WhatsApp.', 'gigliottibaldi.com.br'],
    ['forneria', 'J&L Forneria', 'Pizzaria. Cardápio por tamanho e pedido pelo WhatsApp.', 'jl-forneria.vercel.app']];
  const jn = $('#janela'), tl = $('#tela'), mesa = $('#mesa'), px = $('#puxa'), pc = $('#imgPc'), cel = $('#imgCel'); let at = -1, tocou = calmo, vis = false, pos = 0, ant = 0, pausa = 0;
  $('#lst').innerHTML = S.map((s, i) => `<li><button type="button" data-s="${i}"><b>${s[1]}</b><span class="ab"><p>${s[2]}</p></span></button></li>`).join(''); const bs = $$('#lst button');
  function abre(i, foco) {
    if (i === at) return; const prim = at < 0; at = i; const s = S[i], u = $('#siteUrl'); bs.forEach((b, k) => { b.setAttribute('aria-pressed', k === i); b.style.setProperty('--v', 0); });
    u.innerHTML = s[3] ? `<a href="https://${s[3]}" target="_blank" rel="noopener">${s[3]}</a>` : `${s[1]}, versão nova`;
    const poe = () => { pc.src = `${RAIZ}img/${s[0]}-pc.webp`; cel.src = `${RAIZ}img/${s[0]}-cel.webp`; pc.alt = cel.alt = `Site ${s[1]}`; tl.scrollTop = pos = 0; pausa = performance.now() + 1500; };
    if (prim || calmo) poe(); else { [pc, cel].forEach(m => m.getAnimations().forEach(a => a.cancel())); tl.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }], { duration: 320, easing: 'ease-in' }).finished.then(() => { poe(); tl.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 750, easing: SUAVE }); }); }
    if (innerWidth <= 900 && !prim) { const l = $('#lst'), b = bs[i].parentElement; l.scrollTo({ left: b.offsetLeft - l.offsetLeft - 12, behavior: calmo ? 'auto' : 'smooth' }); }
  }
  function larg(w, tam) { const m = mesa.clientWidth; w = Math.max(Math.min(300, m), Math.min(m, w)); jn.style.width = w >= m - 2 ? '100%' : w + 'px'; const est = tam ? tam === 'cel' : w < 560; if (est !== jn.classList.contains('est')) { jn.classList.toggle('est', est); pos = tl.scrollTop; } $$('[data-tam]').forEach(b => b.setAttribute('aria-pressed', (b.dataset.tam === 'cel') === est)); }
  $('#lst').onclick = e => { const b = e.target.closest('button'); if (b) { tocou = calmo; abre(+b.dataset.s); } };
  $$('[data-tam]').forEach(b => b.onclick = () => larg(b.dataset.tam === 'cel' ? 370 : 1e5, b.dataset.tam));
  px.onpointerdown = e => { px.setPointerCapture(e.pointerId); jn.classList.add('puxando'); const x0 = e.clientX, w0 = jn.offsetWidth; px.onpointermove = m => larg(w0 + (m.clientX - x0) * 2); }; px.onpointerup = px.onpointercancel = () => { px.onpointermove = null; jn.classList.remove('puxando'); };
  px.onkeydown = e => { const k = { ArrowLeft: -60, ArrowRight: 60 }[e.key]; if (k) { e.preventDefault(); larg(jn.offsetWidth + k); } };
  ['wheel', 'pointerdown', 'keydown'].forEach(t => tl.addEventListener(t, () => tocou = true, { passive: true }));
  function anda(t) { if (!vis) return; const dt = Math.min(50, t - ant || 16); ant = t; const m = tl.scrollHeight - tl.clientHeight; if (!tocou && t > pausa && m > 0) { pos += dt * .11; tl.scrollTop = pos; if (pos >= m + 90) abre((at + 1) % S.length); } bs[at].style.setProperty('--v', m > 0 ? Math.min(1, tl.scrollTop / m) : 0); requestAnimationFrame(anda); }
  aoVer(mesa, v => { if (v && !vis) { vis = true; requestAnimationFrame(anda); } else if (!v) vis = false; }, '-10% 0px');
  abre(0); larg(1e5, innerWidth < 640 ? 'cel' : 'pc');
})();
