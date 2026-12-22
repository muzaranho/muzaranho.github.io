/* Gerado por ferramentas/gerar_en.py. Edite o arquivo em portugues. */
/* Mapa: liga cada projeto às tecnologias usadas nele */
(() => {
  const P = [['Invoicing ERP', 'Lead developer', '--am'], ['E-commerce', 'Sole developer', '--ro'], ['BTrack', 'Sole developer', '--ve'], ['Websites', 'Sole developer', '--az'], ['BTech Vigia', 'Alerts on Discord', '--tx']];
  const A = { 'Back end': { 'C#': [0, 1, 2], '.NET': [0, 1, 2], 'ASP.NET Core': [0, 1, 2], 'Entity Framework': [0, 1], 'SignalR': [2], 'SQL Server': [0, 1], 'REST APIs': [0, 1, 2] }, 'Front end': { 'TypeScript': [0, 1], 'React': [0, 1], 'Next.js': [0, 1], 'Tailwind CSS': [0, 1, 3], 'JavaScript': [2, 3, 4], 'HTML and CSS': [2, 3], 'Three.js': [3] }, 'Testing': { 'xUnit': [0, 1, 2], 'Vitest': [0, 1], 'Playwright': [0] }, 'Infrastructure and integrations': { 'Git': [0, 1, 2], 'GitHub Actions': [0], 'Docker': [0], 'Cloudflare': [0, 1, 2, 4], 'Windows Server': [0, 1, 2], 'Mercado Pago': [1], 'Melhor Envio': [1] } };
  const mapa = $('#mapa'), sv = $('#fios'); $('#mpProj').innerHTML = P.map((p, i) => `<li><button type="button" data-p="${i}" style="--cor:var(${p[2]})">${p[0]}<small>${p[1]}</small></button></li>`).join('');
  $('#mpTec').innerHTML = Object.entries(A).map(([n, t]) => `<div><h3>${n}</h3><ul>${Object.entries(t).map(([k, v]) => `<li><button type="button" data-t="${v}">${k}</button></li>`).join('')}</ul></div>`).join('');
  const ps = $$('[data-p]', mapa), ts = $$('[data-t]', mapa).map(b => [b, b.dataset.t.split(',').map(Number)]); let ult = null;
  function mostra(proj, tec) {
    ult = [proj, tec]; const pares = []; ps.forEach((b, i) => { const on = tec ? tec[1].includes(i) : i === proj; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    ts.forEach(t => { const on = tec ? t === tec : t[1].includes(proj); t[0].classList.toggle('on', on); t[0].setAttribute('aria-pressed', on); t[0].style.setProperty('--cor', `var(${P[tec ? tec[1][0] : proj][2]})`); if (on) (tec ? tec[1] : [proj]).forEach(p => pares.push([p, t[0]])); });
    const L = mapa.getBoundingClientRect(), x1 = $('#mpProj').getBoundingClientRect().right - L.left + 16;
    sv.innerHTML = innerWidth <= 900 ? '' : pares.map(([p, b], i) => { const a = ps[p].getBoundingClientRect(), r = b.getBoundingClientRect(), y1 = a.top - L.top + a.height / 2, y2 = r.top - L.top + r.height / 2, x2 = $('#mpTec').getBoundingClientRect().left - L.left - 14, m = (x1 + x2) / 2, sub = r.left - L.left - x2 > 20 ? `L${r.left - L.left - 6} ${r.bottom - L.top + 1}L${r.right - L.left} ${r.bottom - L.top + 1}` : ''; return `<path pathLength="1" style="stroke:var(${P[p][2]});animation-delay:${i * 45}ms" d="M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}"/>`; }).filter((x, i, t) => t.findIndex(y => y.split(' d=')[1] === x.split(' d=')[1]) === i).join('');
  }
  let at = 0; const para = sozinho(mapa, () => mostra(at = (at + 1) % P.length), 3400);
  mapa.addEventListener('pointerover', e => { if (e.pointerType === 'touch') return; const b = e.target.closest('button'); if (!b) return; para(); escolhe(b); }); mapa.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) { para(); escolhe(e.target); } }); mapa.addEventListener('click', e => { const b = e.target.closest('button'); if (b) escolhe(b); });
  function escolhe(b) { if (b.dataset.p) { if (ult[0] !== +b.dataset.p) mostra(at = +b.dataset.p); } else { const t = ts.find(x => x[0] === b); if (ult[1] !== t) mostra(undefined, t); } }
  aoVer(mapa, v => { if (v) mostra(...(ult || [0])); }); mostra(0); new ResizeObserver(() => mostra(...ult)).observe(mapa);
})();
