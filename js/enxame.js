/* Enxame: um só conjunto de símbolos de código atravessa a página e toma a forma de cada projeto */
(() => {
  const cv = $('#enxame'), cx = cv.getContext('2d'), CORES = [cor('--tx'), cor('--am'), cor('--az'), cor('--ve'), cor('--ro')], [TX, AM, AZ, VE, RO] = CORES;
  const GL = [...'{}<>/=;()[]+*#&$01'], TS = 26, T = 440, ninhos = $$('[data-ninho]');
  const foto = $('#retrato'); let intro = 0;
  let W, H, D, P = [], S = 400, SX = 400, SY = 400, ativo = null, forma = '', mx = -1e4, my = -1e4, ult = 0, ys = scrollY, prox = 0, travado = 0, fora = false;
  const at = document.createElement('canvas');
  function atlas() { at.width = TS * 2 * GL.length; at.height = TS * 2 * 5; const a = at.getContext('2d'); a.font = '500 40px Spline,monospace'; a.textAlign = 'center'; a.textBaseline = 'middle'; CORES.forEach((c, l) => { a.fillStyle = c; GL.forEach((g, i) => a.fillText(g, TS * 2 * i + TS, TS * 2 * l + TS)); }); }
  const tc = document.createElement('canvas'); tc.width = tc.height = T; const tx = tc.getContext('2d', { willReadFrequently: true });
  const tr = (c, l, ...ps) => { tx.strokeStyle = c; tx.lineWidth = l; tx.beginPath(); ps.forEach((p, i) => i && p.length === 2 ? tx.lineTo(...p) : tx.moveTo(...p)); tx.stroke(); };
  const bola = (c, x, y, r) => { tx.fillStyle = c; tx.beginPath(); tx.arc(x, y, r, 0, 7); tx.fill(); };
  const F = {
    codigo() { tx.font = '700 285px Archivo,sans-serif'; tx.textAlign = 'center'; tx.textBaseline = 'middle'; tx.fillStyle = AZ; tx.fillText('<', 82, 220); tx.fillText('>', 358, 220); tx.fillStyle = AM; tx.fillText('/', 220, 214); },
    nota() { tr(TX, 24, [90, 30], [268, 30], [348, 110], [348, 406], [90, 406], [90, 30]); tr(TX, 24, [262, 38], [262, 116], [340, 116]); tr(AZ, 24, [140, 165], [215, 165]); tr(AZ, 24, [140, 212], [290, 212]); tr(VE, 30, [155, 312], [200, 352], [290, 268]); },
    carrinho() { tr(AM, 27, [24, 70], [90, 70], [140, 306], [356, 306]); tr(AM, 27, [105, 130], [412, 130], [374, 250], [130, 250]); bola(RO, 172, 372, 29); bola(RO, 328, 372, 29); },
    monitor() { tx.strokeStyle = TX; tx.lineWidth = 24; tx.beginPath(); tx.roundRect(16, 44, 408, 270, 22); tx.stroke(); tr(TX, 24, [220, 322], [220, 392]); tr(TX, 24, [136, 396], [304, 396]); tr(VE, 24, [66, 186], [138, 186], [178, 104], [234, 262], [270, 186], [374, 186]); },
    janela() { tx.strokeStyle = TX; tx.lineWidth = 24; tx.beginPath(); tx.roundRect(16, 50, 408, 340, 24); tx.stroke(); tr(TX, 22, [28, 130], [412, 130]); bola(RO, 66, 92, 15); bola(AM, 112, 92, 15); bola(VE, 158, 92, 15); tx.fillStyle = AZ; tx.fillRect(66, 172, 150, 170); tr(TX, 24, [262, 190], [372, 190]); tr(TX, 24, [262, 252], [372, 252]); tr(AM, 30, [262, 324], [330, 324]); },
    rede() { const n = [[70, 90, AZ], [70, 350, VE], [220, 220, AM], [370, 90, RO], [370, 350, AZ], [220, 30, TX], [220, 410, TX]]; n.forEach(p => tr('#f2efe8', 15, [220, 220], [p[0], p[1]])); n.forEach(p => { tx.save(); tx.globalCompositeOperation = 'destination-out'; bola('#000', p[0], p[1], p === n[2] ? 72 : 46); tx.restore(); bola(p[2], p[0], p[1], p === n[2] ? 58 : 34); }); },
    ramos() { tr(AM, 22, [110, 420], [110, 20]); tx.strokeStyle = AZ; tx.lineWidth = 22; tx.beginPath(); tx.moveTo(110, 340); tx.bezierCurveTo(110, 260, 300, 310, 300, 220); tx.bezierCurveTo(300, 130, 110, 180, 110, 100); tx.stroke(); [[110, 60, AM], [110, 385, AM], [300, 220, RO], [110, 220, VE]].forEach(p => bola(p[2], p[0], p[1], 36)); },
    balao() { tx.strokeStyle = AM; tx.lineWidth = 26; tx.beginPath(); tx.roundRect(24, 50, 392, 260, 40); tx.stroke(); tr(AM, 26, [120, 316], [120, 396], [206, 316]); tr(TX, 24, [92, 140], [348, 140]); tr(AZ, 24, [92, 220], [270, 220]); }
  };
  const TOM = { 'C#': AZ, TS: AM, SQL: VE, Git: RO };
  function palavra(w) { let f = 270; tx.textAlign = 'center'; tx.textBaseline = 'middle'; do { tx.font = `700 ${f}px Archivo,sans-serif`; f -= 6; } while (tx.measureText(w).width > T - 6); tx.fillStyle = TOM[w] || TX; tx.fillText(w, T / 2, T / 2); }
  const RGB = CORES.map(c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16))), guarda = {};
  function alvos(nome) {
    const k = nome + (S | 0) + P.length; if (guarda[k]) return guarda[k];
    if (nome === 'retrato') return guarda[k] = { tam: SX / 64 * 1.25, out: [...RETRATO].map((c, i) => [i, Math.random() ** (1 / (.001 + ((c.charCodeAt(0) - 48) / 15) ** 2.6))]).sort((a, b) => b[1] - a[1]).slice(0, P.length).map(([i]) => [(i % 64 + .5) / 64 - .5, ((i / 64 | 0) + .5) / 80 - .5, 0]) };
    if (nome === 'pixel') return guarda[k] = { tam: SX * .0145, out: PIXEL.pontos.map(p => [Math.random(), p]).sort((a, b) => a[0] - b[0]).slice(0, P.length).map(p => p[1]) };
    tx.clearRect(0, 0, T, T); tx.lineJoin = tx.lineCap = 'round'; nome.startsWith('w:') ? palavra(nome.slice(2)) : F[nome]();
    const d = tx.getImageData(0, 0, T, T).data; let area = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 128) area++;
    const passo = Math.max(6.6 * T / S, Math.sqrt(area / P.length) * 1.02), out = [];
    for (let y = passo / 2; y < T; y += passo) for (let x = passo / 2; x < T; x += passo) { const i = ((y | 0) * T + (x | 0)) * 4; if (d[i + 3] < 128) continue; let m = 1e9, q = 0; RGB.forEach((c, j) => { const e = Math.abs(c[0] - d[i]) + Math.abs(c[1] - d[i + 1]) + Math.abs(c[2] - d[i + 2]); if (e < m) { m = e; q = j; } }); out.push([x / T - .5, y / T - .5, q]); }
    for (let i = out.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [out[i], out[j]] = [out[j], out[i]]; }
    return guarda[k] = { out, passo };
  }
  function monta(nome) {
    if (!ativo) return; forma = nome; const { out, passo, tam: fixa } = alvos(nome), t = performance.now(), tam = fixa || Math.max(6.2, passo * S / T * 1.12);
    P.forEach((p, i) => { p.sobra = i >= out.length; const a = out[i % out.length]; p.tx = a[0]; p.ty = a[1]; p.c = a[2]; p.s = tam * (.85 + Math.random() * .3); p.q = t + Math.random() * 380; });
  }
  function escolhe() {
    let m = 1e9, n = null; if (performance.now() < intro && scrollY < 200) n = foto; else ninhos.forEach(e => { if (e === foto) return; const r = e.getBoundingClientRect(), c = r.top + r.height / 2; if (r.bottom < 60 || r.top > H - 40) return; const d = Math.abs(c - H * .45); if (d < m) { m = d; n = e; } });
    if (n === ativo) return; ativo = n; if (!n) return; const r = n.getBoundingClientRect(); S = SX = SY = Math.min(r.width * .96, r.height, 600); if (n === foto || n.id === 'pixel') { SX = r.width; SY = r.height; } prox = performance.now() + 4600; monta(n.dataset.ninho); marca();
  }
  function mede() { D = Math.min(devicePixelRatio || 1, 2); W = document.documentElement.clientWidth; H = innerHeight; cv.width = W * D; cv.height = H * D; }
  function desenha() {
    cx.setTransform(D, 0, 0, D, 0, 0); cx.clearRect(0, 0, W, H);
    for (const p of P) { if (p.a < .02 || p.y < -20 || p.y > H + 20) continue; cx.globalAlpha = p.a; cx.drawImage(at, p.g * TS * 2, p.c * TS * 2, TS * 2, TS * 2, p.x - p.s, p.y - p.s, p.s * 2, p.s * 2); }
  }
  function quadro(t) {
    if (fora) return; const dt = Math.min(2.5, (t - ult) / 16.7 || 1); ult = t; const dy = scrollY - ys; ys = scrollY; if (dy || (intro && t > intro)) { if (t > intro) intro = 0; escolhe(); }
    const r = ativo?.getBoundingClientRect(), X = r ? r.left + r.width / 2 : 0, Y = r ? r.top + r.height / 2 : 0;
    if (ativo && 'heroi' in ativo.dataset && !travado && t > prox) { const n = ['w:C#', 'w:TS', 'w:SQL', 'w:Git']; monta(n[(n.indexOf(forma) + 1) % n.length]); marca(); prox = t + 4600; }
    const am = Math.pow(.85, dt), R = 92;
    const sumiu = ativo?.id === 'pixel' && ativo.classList.contains('on');
    for (const p of P) {
      p.y -= dy; const vai = ativo && !p.sobra && !sumiu;
      if (vai && t > p.q) { const w = Math.sin(t / 900 + p.f) * 1.3; p.vx += (X + p.tx * SX + w - p.x) * .024 * dt; p.vy += (Y + p.ty * SY + w - p.y) * .024 * dt; }
      p.a += ((vai ? 1 : 0) - p.a) * Math.min(1, .07 * dt);
      const dx = p.x - mx, ey = p.y - my, d2 = dx * dx + ey * ey; if (d2 < R * R) { const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 4.4 * dt; p.vx += dx / d * f; p.vy += ey / d * f; }
      p.vx *= am; p.vy *= am; p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.y < -300) p.y = -300; else if (p.y > H + 300) p.y = H + 300;
    }
    desenha(); requestAnimationFrame(quadro);
  }
  const ind = $$('.indice a'); function marca() { ind.forEach(a => a.classList.toggle('on', a.dataset.f === forma)); }
  ind.forEach(a => { const ver = () => { travado = 1; if (ativo && 'heroi' in ativo.dataset && forma !== a.dataset.f) { monta(a.dataset.f); marca(); if (calmo) fixo(); } }, sai = () => { travado = 0; prox = performance.now() + 2600; }; a.addEventListener('pointerenter', ver); a.addEventListener('focus', ver); a.addEventListener('pointerleave', sai); a.addEventListener('blur', sai); });
  function fixo() { mede(); escolhe(); const r = ativo?.getBoundingClientRect(); P.forEach(p => { p.a = r && !p.sobra ? 1 : 0; if (r) { p.x = r.left + r.width / 2 + p.tx * SX; p.y = r.top + r.height / 2 + p.ty * SY; } }); desenha(); }
  /* só começa com as fontes prontas e todos os scripts carregados */
  const pronto = new Promise(ok => document.readyState === 'complete' ? ok() : addEventListener('DOMContentLoaded', ok, { once: true }));
  Promise.allSettled([pronto, document.fonts.load('700 40px Archivo'), document.fonts.load('500 20px Spline')]).then(() => {
    mede(); atlas(); const n = W < 700 ? 700 : 1150;
    P = Array.from({ length: n }, () => { const l = Math.random() * (H / 24) | 0, lg = (.25 + ((l * 37) % 60) / 100) * W; return { x: (Math.random() * lg / 15 | 0) * 15 + 30, y: l * 24 + 12, vx: 0, vy: 0, g: Math.random() * GL.length | 0, f: Math.random() * 6, q: 0, s: 8, c: Math.random() * 3 | 0, a: .9 }; });
    if (calmo) { fixo(); addEventListener('scroll', fixo, { passive: true }); addEventListener('resize', fixo); return; }
    intro = performance.now() + 2700; escolhe(); P.forEach(p => { p.q = performance.now() + 450 + Math.random() * 700; }); requestAnimationFrame(quadro);
    addEventListener('resize', () => { mede(); ativo = null; escolhe(); });
    document.addEventListener('visibilitychange', () => { fora = document.hidden; if (!fora) { ult = performance.now(); ys = scrollY; requestAnimationFrame(quadro); } });
  });
  addEventListener('pointermove', e => { if (e.pointerType !== 'touch') { mx = e.clientX; my = e.clientY; } }); document.documentElement.addEventListener('pointerleave', () => { mx = my = -1e4; });
  addEventListener('click', e => { if (calmo || !ativo || e.target.closest('a,button,input,textarea,label')) return; const r = ativo.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return; const t = performance.now(); P.forEach(p => { const dx = p.x - e.clientX, dy = p.y - e.clientY, d = Math.hypot(dx, dy) || 1, f = 32 * Math.exp(-d / 200) + 3; p.vx += dx / d * f * (.6 + Math.random()); p.vy += dy / d * f * (.6 + Math.random()); p.q = t + 240 + Math.random() * 260; }); });
})();
