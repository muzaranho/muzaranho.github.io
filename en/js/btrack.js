/* Gerado por ferramentas/gerar_en.py. Edite o arquivo em portugues. */
/* BTrack: a primeira máquina é esta aba, medida de verdade; as outras são simuladas */
(() => {
  const N = 120, cv = $('#grafico'), c = cv.getContext('2d'), bt = $('#agir'), VE = cor('--ve'), RO = cor('--ro');
  const M = [['This tab', 0], ['Checkout 01', 18], ['Checkout 02', 24], ['Finance', 42], ['Warehouse', 30], ['Front desk', 12], ['Server', 58]].map(([n, b], i) => ({ n, b, i, d: i ? Array.from({ length: N }, (_, k) => b + Math.sin(k / 9 + i) * 6 + Math.random() * 6) : [], mem: 38 + (i * 13) % 40, tmp: 44 + (i * 7) % 18, off: false }));
  let at = 0, vis = false, ult = 0, jan = [], carga = 0, ruim = false, sec = 0, sim = 0, w, h, D, mini = [];
  $('#pcs').innerHTML = M.map((m, i) => `<li><button type="button" data-i="${i}"><b>${m.n}</b><small></small><canvas width="148" height="68" aria-hidden="true"></canvas></button></li>`).join('');
  const bs = $$('#pcs button'); mini = bs.map(b => $('canvas', b).getContext('2d'));
  function aviso(t, mau) { const o = $('#avisos'); o.insertAdjacentHTML('afterbegin', `<li class="${mau ? 'mau' : ''}">${t}<time>${new Date().toLocaleTimeString('en-US')}</time></li>`); while (o.children.length > 4) o.lastChild.remove(); }
  aviso('Seven computers connected');
  function estado() { const m = M[at], e = $('#pcEstado'), mau = at ? m.off : ruim; e.className = mau ? 'mau' : ''; const t = at ? (m.off ? 'Not responding' : 'Connected') : (ruim ? 'Slow right now' : 'Running well'); if (e.textContent !== t) e.textContent = t; bt.disabled = at ? m.off : performance.now() < carga; bt.textContent = at ? (m.off ? 'Waiting for it to return' : 'Simulate an outage') : (bt.disabled ? 'Overloading' : 'Overload this tab'); }
  function dados() { const m = M[at], md = at ? [[m.off ? 'No data' : Math.round(m.d.at(-1)) + '%', 'processor'], [m.off ? 'No data' : m.mem + '%', 'memory'], [m.off ? 'No data' : m.tmp + ' °C', 'temperature']] : [[jan.length ? Math.round(1000 / (jan.reduce((s, j) => s + j[1], 0) / jan.length)) : 0, 'frames per second'], [Math.round(Math.max(0, ...jan.map(j => j[1]))) + ' ms', 'worst frame in the last second'], [navigator.hardwareConcurrency || 'No data', 'processor cores']]; $('#medidas').innerHTML = md.map(x => `<li><b>${x[0]}</b>${x[1]}</li>`).join(''); }
  function abre(i) { at = i; $('#pcNome').textContent = M[i].n; bs.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); estado(); dados(); }
  $('#pcs').onclick = e => { const b = e.target.closest('button'); if (b) abre(+b.dataset.i); };
  function cai(m) { m.off = true; aviso(m.n + ' stopped responding', 1); estado(); dados(); setTimeout(() => { m.off = false; aviso(m.n + ' is back'); estado(); dados(); }, 4500); }
  bt.onclick = () => { if (at) cai(M[at]); else { carga = performance.now() + 3500; estado(); } };
  function mede() { D = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * D; cv.height = h * D; } new ResizeObserver(mede).observe(cv);
  function traco(x, d, l, a, max, cr, enche, y0) { const o = N - d.length, X = i => (i + o) / (N - 1) * l, Y = v => a - y0 - Math.min(v, max) / max * (a - y0 - 8); x.beginPath(); d.forEach((v, i) => x.lineTo(X(i), Y(v))); x.strokeStyle = x.fillStyle = cr; x.lineJoin = 'round'; x.stroke(); if (enche) { x.lineTo(l, Y(0)); x.lineTo(X(0), Y(0)); x.closePath(); x.globalAlpha = .13; x.fill(); x.globalAlpha = 1; } return Y; }
  function grande() {
    const m = M[at], d = m.d.map((_, i) => { const s = m.d.slice(Math.max(0, i - 2), i + 1); return s.reduce((a, b) => a + b, 0) / s.length; }), max = at ? 100 : Math.max(70, ...d) * 1.08; c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, w, h); c.font = '13px Archivo,sans-serif'; c.lineWidth = 1;
    (at ? [0, 50, 100] : [0, 30, 60]).forEach(v => { const y = h - 20 - v / max * (h - 28); c.strokeStyle = '#20242c'; c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); c.fillStyle = '#9da1ac'; c.fillText(v + (at ? '%' : ''), 0, y + 15); });
    if (d.length < 2) return; c.lineWidth = 2.5; const mau = at ? m.off : ruim, Y = traco(c, d, w - 6, h, max, mau ? RO : VE, 1, 20); c.beginPath(); c.arc(w - 6, Y(d.at(-1)), 5, 0, 7); c.fill();
  }
  function q(t) {
    if (!vis) return; const dt = t - ult; ult = t; if (dt > 0 && dt < 900) { jan.push([t, dt]); M[0].d.push(Math.min(1000 / dt, 260)); if (M[0].d.length > N) M[0].d.shift(); } jan = jan.filter(j => t - j[0] < 1000);
    if (t < carga) { const f = performance.now() + 45; while (performance.now() < f) Math.sqrt(Math.random()); }
    if (t - sim > 90) { sim = t; M.forEach((m, i) => { if (!i) return; const u = m.d.at(-1); m.d.push(m.off ? 0 : Math.max(3, Math.min(96, u + (m.b - u) * .12 + (Math.random() - .5) * 11 + (Math.random() < .012 ? 32 : 0)))); m.d.shift(); }); }
    if (t - sec > 260 && jan.length > 2) { sec = t; const fps = 1000 / (jan.reduce((s, j) => s + j[1], 0) / jan.length), r = fps < 28; if (M[0].d.length > 40 && r !== ruim) { ruim = r; aviso(r ? 'This tab slowed down' : 'This tab is back to normal', r); } estado(); dados();
      M.forEach((m, i) => { const x = mini[i]; x.clearRect(0, 0, 148, 68); x.lineWidth = 4; const mau = i ? m.off : ruim; if (m.d.length > 1) traco(x, m.d, 148, 68, i ? 100 : Math.max(70, ...m.d) * 1.1, mau ? RO : VE, 0, 4); bs[i].classList.toggle('off', mau); $('small', bs[i]).textContent = mau && i ? 'Not responding' : i ? Math.round(m.d.at(-1)) + '% in use' : Math.round(fps) + ' fps'; }); }
    grande(); requestAnimationFrame(q);
  }
  abre(0); aoVer($('#mon'), v => { if (v && !vis) { vis = true; ult = performance.now(); jan = []; mede(); requestAnimationFrame(q); } else if (!v) { vis = false; carga = 0; } });
  /* mostra uma queda sozinho, até alguém mexer */
  let p = 0; sozinho($('#mon'), () => { p++; if (p === 1) { abre(3); setTimeout(() => { if (!M[3].off) cai(M[3]); }, 1500); } else if (p === 3) abre(6); else if (p === 5) { abre(0); p = 0; } }, 3600);
})();
