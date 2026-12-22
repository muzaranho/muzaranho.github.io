/* Retrato: o enxame desenha o rosto, que vira código e depois foto a partir do centro; o mouse faz voltar ao código */
(() => {
  const cv = $('#retrato'), c = cv.getContext('2d'), NX = 64, NY = 80, G = ' .:-;=+*<>/{}#&$', im = new Image(); let w, h, D, on = false, foto = 0, ox = .5, oy = .4, t0 = -1e9, rod = false, volta;
  const ru = Array.from({ length: NX * NY }, () => Math.random()), DUR = 1300;
  function mede() { D = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * D; cv.height = h * D; }
  function pinta(t) {
    const k = calmo ? 1.3 : Math.min(1.3, (t - t0) / DUR * 1.3), cw = w / NX, ch = h / NY, iw = im.naturalWidth / NX, ih = im.naturalHeight / NY; c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, w, h);
    const cheia = k >= 1.3; if (cheia && foto) { c.drawImage(im, 0, 0, w, h); rod = false; return; }
    c.font = `500 ${ch * 1.12}px Spline,monospace`; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) {
      const i = y * NX + x, d = Math.hypot((x / NX - ox) * .8, y / NY - oy) + ru[i] * .16, dentro = cheia || d < k, f = dentro ? foto : !foto;
      if (f) { c.drawImage(im, x * iw, y * ih, iw, ih, x * cw, y * ch, cw + .5, ch + .5); continue; }
      const v = RETRATO.charCodeAt(i) - 48; if (!v) continue; const borda = !cheia && Math.abs(d - k) < .05; c.globalAlpha = .08 + Math.pow(v / 15, 1.7) * .92; c.fillStyle = borda ? '#ffc83d' : '#f2efe8'; c.fillText(G[v], (x + .5) * cw, (y + .5) * ch); c.globalAlpha = 1;
    }
    if (cheia) { rod = false; return; } requestAnimationFrame(pinta);
  }
  function troca(f, x, y) { if (f === foto) return; foto = f; ox = x; oy = y; t0 = performance.now(); if (!rod) { rod = true; requestAnimationFrame(pinta); } clearTimeout(volta); if (!f) volta = setTimeout(() => troca(1, x, y), 2600); }
  im.onload = () => document.fonts.load('500 12px Spline').finally(() => {
    mede(); if (calmo) { foto = 1; cv.classList.add('on'); pinta(0); return; } pinta(1e9);
    aoVer(cv, v => { if (v && !on) { on = true; const e = scrollY < 200 ? 1900 : 100; setTimeout(() => cv.classList.add('on'), e); setTimeout(() => troca(1, .5, .4), e + 1000); } });
    const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
    cv.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch' && on) troca(0, ...pos(e)); }); cv.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch' && on) troca(1, ...pos(e)); });
    cv.addEventListener('click', e => { if (matchMedia('(hover:none)').matches) troca(1 - foto, ...pos(e)); });
  });
  im.src = RAIZ + 'img/gabriel.webp'; new ResizeObserver(() => { if (!im.complete || !im.naturalWidth || rod) return; mede(); pinta(1e9); }).observe(cv);
})();
