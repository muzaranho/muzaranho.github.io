/* Gerado por ferramentas/gerar_en.py. Edite o arquivo em portugues. */
/* Utilidades, entradas ao rolar, menu, trajetória e contato */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const espera = ms => new Promise(r => setTimeout(r, ms));
const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
const cor = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const reais = v => v.toLocaleString('en-US', { style: 'currency', currency: 'BRL' });
const SUAVE = 'cubic-bezier(.2,.8,.2,1)';
const RAIZ = document.documentElement.lang === 'en' ? '../' : '';
const EMAIL = ['muzaranhogabriel2702', 'gmail.com'].join('@');

function aoVer(el, fn, margem = '0px') { new IntersectionObserver(es => fn(es[es.length - 1].isIntersecting), { rootMargin: margem }).observe(el); }
function avisa(t) { const a = $('#aviso'); a.textContent = t; a.classList.add('on'); clearTimeout(avisa.t); avisa.t = setTimeout(() => a.classList.remove('on'), 2400); }
/* roda uma sequência automática só enquanto a área está visível e ninguém mexeu nela */
function sozinho(area, passo, ms) {
  let id = 0, mexeu = calmo;
  const para = () => { mexeu = true; clearInterval(id); };
  ['pointerdown', 'keydown'].forEach(t => area.addEventListener(t, para, { passive: true }));
  aoVer(area, v => { clearInterval(id); if (v && !mexeu) id = setInterval(passo, ms); }, '-20% 0px');
  return para;
}

/* títulos sobem palavra por palavra */
$$('[data-sobe]').forEach(h => { h.innerHTML = h.textContent.split(' ').map((p, i) => `<span class="pl"><i style="--i:${i}">${p}</i></span>`).join(' '); });
const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, i) => { io.unobserve(e.target); e.target.style.transitionDelay = i * 90 + 'ms'; e.target.classList.add('in'); }), { threshold: .08, rootMargin: '0px 0px -7% 0px' });
$$('.e,[data-sobe]').forEach(e => io.observe(e));

/* topo e linha da trajetória */
const topo = $('.topo'), ab = $('#abreMenu'), tl = $('#tl'), tlis = $$('#tl>li');
const secoes = ['sobre', 'trajetoria', 'sistemas', 'loja', 'btrack', 'sites', 'mais', 'stack', 'contato'].map(i => document.getElementById(i));
const pai = { loja: 'sistemas', btrack: 'sistemas', mais: 'sites' };
function rolou() {
  const y = scrollY, m = document.documentElement.scrollHeight - innerHeight, meio = innerHeight * .66;
  $('.lido').style.transform = `scaleX(${m > 0 ? y / m : 0})`; topo.classList.toggle('desceu', y > 20);
  let at = ''; secoes.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .45) at = s.id; }); at = pai[at] || at;
  $$('.topo nav a').forEach(a => a.classList.toggle('aqui', a.hash === '#' + at));
  const r = tl.getBoundingClientRect(), k = Math.max(0, Math.min(1, (meio - r.top) / r.height)); $('.fio i').style.transform = `scaleY(${calmo ? 1 : k})`;
  tlis.forEach(l => { if (calmo || l.getBoundingClientRect().top < meio) l.classList.add('pass'); });
}
addEventListener('scroll', rolou, { passive: true }); addEventListener('resize', rolou); rolou();
const menu = v => { topo.classList.toggle('menu', v); ab.setAttribute('aria-expanded', v); ab.textContent = v ? 'Close' : 'Menu'; };
ab.onclick = () => menu(!topo.classList.contains('menu')); $('#menu').onclick = e => { if (e.target.closest('a')) menu(false); };
addEventListener('keydown', e => { if (e.key === 'Escape' && topo.classList.contains('menu')) { menu(false); ab.focus(); } });

/* trocar de idioma mantém a seção em que a pessoa está */
$('.lg').addEventListener('click', e => { const h = $('.topo nav .aqui')?.hash; if (h) e.currentTarget.hash = h; });

/* contato: o assunto já escreve o começo da mensagem */
const MSG = ['Hello Gabriel! I saw your portfolio and would like to talk about a position as ', 'Hello Gabriel! I would like to talk about a project for my company: ', 'Hello Gabriel! ']; let as = 0; const tx = $('#texto'); tx.value = MSG[0];
$$('#assuntos button').forEach((b, i, t) => b.onclick = () => { if (MSG.includes(tx.value) || !tx.value.trim()) tx.value = MSG[i]; as = i; t.forEach((x, k) => x.setAttribute('aria-pressed', k === i)); tx.focus({ preventScroll: true }); });
$('#msg').onsubmit = e => { e.preventDefault(); location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(['Job', 'Project', 'Contact'][as] + ' from your portfolio')}&body=${encodeURIComponent(tx.value.trim())}`; avisa('Opening your email app'); };
$('#copiar').onclick = async () => { try { await navigator.clipboard.writeText(EMAIL); avisa('Email copied'); } catch { avisa(EMAIL); } };

/* outros projetos: painéis que abrem */
(() => {
  const s = $('#sanf'), f = $$('.fole', s);
  const mede = () => { const l = s.clientWidth, n = f.length; s.style.setProperty('--lm', innerWidth > 900 ? (l - 12 * (n - 1)) * 5.2 / (5.2 + n - 1) + 'px' : l + 'px'); };
  new ResizeObserver(mede).observe(s); let at = 0;
  const abre = i => { at = i; f.forEach((x, k) => { x.classList.toggle('on', k === i); $('button', x).setAttribute('aria-expanded', k === i); }); };
  f.forEach((x, i) => $('button', x).onclick = () => abre(i)); sozinho(s, () => abre((at + 1) % f.length), 6500);
  /* SEFAZINHO: uma regra muda e acende a linha do código ligada a ela */
  const le = $('.leis'), larg = [[90, 72, 84, 60, 88, 70, 78], [52, 80, 64, 74, 46, 68, 58]];
  le.innerHTML = larg.map((c, k) => `<div><b>${['Tax law', 'ERP code'][k]}</b>${c.map(w => `<i style="--w:${w}%"></i>`).join('')}</div>`).join('') + '<svg><path pathLength="1"/></svg>';
  const [a, b] = $$('div', le).map(d => $$('i', d)), p = $('path', le); let n = 0;
  const cruza = () => { $$('i', le).forEach(x => x.className = ''); p.classList.remove('v'); const i = n % 7, j = (n * 3 + 2) % 7; n++; const L = le.getBoundingClientRect(), A = a[i].getBoundingClientRect(), B = b[j].getBoundingClientRect(), x1 = A.right - L.left + 8, y1 = A.top - L.top + 5, x2 = B.left - L.left - 8, y2 = B.top - L.top + 5, m = (x1 + x2) / 2; a[i].className = 'a'; setTimeout(() => { p.setAttribute('d', `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`); p.classList.add('v'); }, 350); setTimeout(() => b[j].className = 'b', calmo ? 0 : 900); };
  /* Vigia: uma conferência por minuto, aqui acelerada */
  const pg = $('.pings'), nomes = ['Tunnel', 'API', 'System', 'Store'], est = nomes.map((_, k) => Array.from({ length: 28 }, (_, i) => k === 1 && i > 12 && i < 15 ? 0 : 1));
  const pinta = () => { pg.innerHTML = nomes.map((t, k) => `<p>${t}<div class="b">${est[k].map(v => `<i class="${v ? '' : 'x'}"></i>`).join('')}</div><span>${est[k].at(-1) ? 'Online' : 'Down'}</span></p>`.replace('<div class="b">', '<span class="bb">').replace('</div>', '</span>')).join(''); };
  let t = 0; const bate = () => { t++; est.forEach((e, k) => { e.shift(); e.push(k === (t / 14 | 0) % 4 && t % 14 > 10 ? 0 : 1); }); pinta(); };
  pinta(); let c1, c2; aoVer(s, v => { clearInterval(c1); clearInterval(c2); if (!v) return; cruza(); if (calmo) return; c1 = setInterval(cruza, 2600); c2 = setInterval(bate, 700); });
})();
