/* Robô em pixel art: 60 x 36 pontos. Tira blocos de código do banco e monta a tela, peça por peça */
const PIXEL = (() => {
  const L = 60, A = 36, cv = $('#pixel'), of = document.createElement('canvas'); of.width = cv.width = L; of.height = cv.height = A;
  const c = of.getContext('2d', { willReadFrequently: true }), v = cv.getContext('2d'), r = (x, y, w, h, k) => { c.fillStyle = k; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const AM = '#ffc83d', AZ = '#7ea2ff', VE = '#4fdc9e', RO = '#ff8bb0', TX = '#f2efe8', FE = '#8b95b2', ESC = 'rgba(5,6,8,.5)';
  /* peças da tela, na ordem em que são montadas: x, y, largura, altura, cor */
  const PECAS = [[41, 6, 16, 3, AZ], [41, 10, 4, 14, VE], [46, 10, 11, 6, RO], [46, 17, 5, 4, AM], [52, 17, 5, 4, TX], [46, 22, 11, 2, AZ]];
  const PEGA = 12, SOLTA = 27, T = 17; let q = 0, est = 'pega', n = 0, i = 0, x = PEGA, pisca = 0, prox = 30, turbo = false;
  const mix = (a, b, t) => a + (b - a) * t;

  function bloco(bx, by, w, h, k) { r(bx, by, w, h, k); if (h > 3 && w > 8) { r(bx + 1, by + 1, 3, 1, ESC); r(bx + 5, by + 1, 4, 1, ESC); r(bx + 2, by + 3, 5, 1, ESC); } }
  function banco() { for (let d = 0; d < 3; d++) { const y = 19 + d * 5; r(2, y, 8, 1, '#a9c0ff'); r(1, y + 1, 10, 3, AZ); r(1, y + 1, 1, 3, '#a9c0ff'); r(9, y + 1, 2, 3, '#5a7ad6'); r(2, y + 4, 8, 1, '#3c549c'); r(3, y + 2, 1, 1, (q >> 2) % 3 === d ? VE : '#3c549c'); } }
  function monitor() {
    const ok = est === 'pronto'; r(39, 4, 20, 22, '#3a4258'); r(39, 4, 20, 1, '#565f7a'); r(40, 5, 18, 20, ok ? '#18213a' : '#0d1220'); r(46, 26, 6, 6, '#2b3142'); r(43, 32, 12, 2, '#3a4258');
    PECAS.forEach(([px, py, w, h, k], j) => {
      if (j >= i) { r(px, py, w, h, '#1b2438'); return; }
      r(px, py, w, h, k); if (j === 0) { r(px + 1, py + 1, 3, 1, ESC); [9, 11, 13].forEach(a => r(px + a, py + 1, 1, 1, ESC)); } if (j === 1) [2, 5, 8, 11].forEach(a => r(px + 1, py + a, 2, 1, ESC)); if (j === 2) { r(px + 1, py + 1, 6, 1, ESC); r(px + 1, py + 3, 4, 1, ESC); } if (j === 3 || j === 4) r(px + 1, py + 2, 3, 1, ESC);
      if (j === 5 && ok && q % 6 < 3) r(px, py, w, h, TX);
    });
    /* faíscas quando a tela fica pronta */
    if (ok) [[37, 8], [36, 16], [37, 23], [44, 2], [54, 1], [49, 1]].forEach(([a, b], j) => (q + j * 2) % 6 < 3 && r(a, b, 1, 1, [AM, RO, VE][j % 3]));
  }
  function robo(passa) {
    const anda = est === 'leva' || est === 'volta', b = (anda && q % 4 < 2) || (est === 'pronto' && q % 6 < 3) ? 1 : 0, y = T - b;
    /* esteiras */
    r(x, 31, 10, 3, '#3a4258'); r(x + 1, 30, 8, 1, '#2b3142'); for (let a = 0; a < 5; a++) r(x + (a * 2 + (anda ? (est === 'leva' ? q : 9 - q % 10) : 0)) % 10, 32, 1, 1, FE);
    /* corpo */
    r(x + 1, 25 - b, 8, 6, AM); r(x + 1, 25 - b, 8, 1, '#ffe08a'); r(x + 8, 26 - b, 1, 5, '#c8942a'); r(x + 3, 27 - b, 4, 2, '#7a5a17'); r(x + 3 + (q >> 2) % 4, 27 - b, 1, 1, RO); r(x + 3, y + 7, 4, 1, FE);
    /* cabeça */
    r(x, y, 10, 7, AM); r(x, y, 10, 1, '#ffe08a'); r(x + 9, y + 1, 1, 6, '#c8942a'); r(x + 1, y + 2, 8, 3, '#10151f');
    const d = est === 'volta' || (est === 'pega' && n < 5) ? 0 : 1; if (est === 'pronto') { [1, 6].forEach(a => { r(x + a, y + 3, 1, 1, VE); r(x + a + 1, y + 2, 1, 1, VE); r(x + a + 2, y + 3, 1, 1, VE); }); } else if (pisca) { r(x + 2 + d, y + 3, 2, 1, VE); r(x + 5 + d, y + 3, 2, 1, VE); } else { r(x + 2 + d, y + 2, 2, 2, VE); r(x + 5 + d, y + 2, 2, 2, VE); }
    /* braços: para cima quando segura ou comemora */
    if (passa || est === 'pronto') { const s = est === 'pronto' && q % 6 < 3 ? 1 : 0; [[-1, 0], [10, 1]].forEach(([a, l]) => { r(x + a, y - 1 - s, 1, 10 + s, FE); r(x + (l ? 9 : -1), y + 9, 2, 1, FE); passa ? r(x + (l ? 8 : -1), y - 1, 3, 1, TX) : r(x + a - (l ? 0 : 1), y - 3 - s, 2, 2, TX); }); }
    else { r(x, 26 - b, 1, 4, FE); r(x + 9, 26 - b, 1, 4, FE); r(x - 1, 29 - b, 2, 2, TX); r(x + 9, 29 - b, 2, 2, TX); }
    if (!passa) { r(x + 4, y - 2, 1, 2, FE); r(x + 4, y - 3, 1, 1, q % 8 < 4 ? RO : '#8a4a60'); }
    return y;
  }
  function cena() {
    c.clearRect(0, 0, L, A); const p = PECAS[i], k = p?.[4]; r(0, 34, L, 1, '#2b3142'); monitor();
    if (est === 'pega' && n < 6) bloco(1, 20 - Math.min(5, n + 1) - 1, 10, 5, k); banco();
    const segura = est === 'leva' || (est === 'pega' && n > 6) || (est === 'encaixa' && n < 2), y = robo(segura);
    if (est === 'pega' && n >= 6) { const t = Math.min(1, (n - 5) / 5); bloco(mix(1, x, t), mix(14, y - 6, t) - Math.sin(t * Math.PI) * 4, 10, 5, k); }
    if (est === 'leva') bloco(x, y - 6, 10, 5, k);
    if (est === 'encaixa') { const t = Math.min(1, n / 7); bloco(mix(x, p[0], t), mix(y - 6, p[1], t) - Math.sin(t * Math.PI) * 3, mix(10, p[2], t), mix(5, p[3], t), k); }
  }

  /* pontos que o enxame usa para montar a silhueta antes de o desenho aparecer */
  est = 'pronto'; i = 6; x = SOLTA - 6; cena(); const d0 = c.getImageData(0, 0, L, A).data, pontos = [], TOM = [[242, 239, 232], [255, 200, 61], [126, 162, 255], [79, 220, 158], [255, 139, 176]];
  for (let y = 0; y < A; y++) for (let a = 0; a < L; a++) { const j = (y * L + a) * 4; if (!d0[j + 3] || d0[j] + d0[j + 1] + d0[j + 2] < 120) continue; let m = 1e9, k = 0; TOM.forEach((t, z) => { const e = Math.abs(t[0] - d0[j]) + Math.abs(t[1] - d0[j + 1]) + Math.abs(t[2] - d0[j + 2]); if (e < m) { m = e; k = z; } }); for (const s of [.25, .75]) pontos.push([(a + s) / L - .5, (y + s) / A - .5, k]); }

  const sorte = Array.from({ length: L * A }, Math.random); let mostra = calmo ? 1 : 0, visto = false, visivel = false, t0 = 0;
  function pinta() { cena(); v.clearRect(0, 0, L, A); v.drawImage(of, 0, 0); if (mostra < 1) sorte.forEach((s, j) => { if (s > mostra) v.clearRect(j % L, j / L | 0, 1, 1); }); }
  const vai = e => { est = e; n = 0; cv.dataset.estado = e; cv.dataset.pecas = i; };
  function passo() {
    q++; n++; if (pisca) pisca--; else if (--prox < 0) { pisca = 2; prox = 30 + Math.random() * 40 | 0; } if (!visto) { n = 0; return; }
    if (est === 'pega') { if (n > 10) vai('leva'); } else if (est === 'leva') { if (++x >= SOLTA) vai('encaixa'); }
    else if (est === 'encaixa') { if (n > 7) { i++; i < PECAS.length ? vai('volta') : vai('pronto'); } }
    else if (est === 'volta') { x = Math.max(PEGA, x - 2); if (x === PEGA) vai('pega'); }
    else if (est === 'pronto') { if (n > 44) vai('limpa'); } else if (n % 2 === 0) { i--; if (i <= 0) { i = 0; vai('volta'); } }
  }
  cv.addEventListener('pointerenter', e => { turbo = e.pointerType !== 'touch'; }); cv.addEventListener('pointerleave', () => { turbo = false; }); cv.addEventListener('click', () => { if (visto && i > 0 && !calmo) vai('limpa'); });
  const mede = () => { cv.style.width = Math.max(4, Math.min(9, Math.floor(cv.parentElement.clientWidth / L))) * L + 'px'; }; new ResizeObserver(mede).observe(cv.parentElement); mede();
  let ant = 0; function anda(t) { if (!visivel) return; if (visto && mostra < 1) { mostra = Math.min(1, (t - t0) / 900); if (mostra > .5) cv.classList.add('on'); } if (t - ant > (turbo ? 32 : 70)) { ant = t; passo(); pinta(); } else if (mostra < 1) pinta(); requestAnimationFrame(anda); }
  if (calmo) { cv.dataset.estado = 'pronto'; cv.classList.add('on'); pinta(); }
  else { i = 0; x = PEGA; vai('pega'); aoVer(cv, a => { if (a && !visto) setTimeout(() => { visto = true; t0 = performance.now(); }, 1300); if (a && !visivel) { visivel = true; requestAnimationFrame(anda); } else if (!a) visivel = false; }, '-12% 0px'); }
  return { pontos };
})();
