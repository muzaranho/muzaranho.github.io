/* Gerado por ferramentas/gerar_en.py. Edite o arquivo em portugues. */
/* ===== Loja: um sistema, três clientes ===== */
const I = {
  chave: '<path d="M44 12a13 13 0 0 0-16 17L10 47l7 7 18-18a13 13 0 0 0 17-16l-8 8-8-8z"/>', pneu: '<circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="10"/><path d="M32 10v12M32 42v12M10 32h12M42 32h12"/>', oleo: '<path d="M18 22h28v32H18zM26 22v-9h12v9M25 34h14M25 42h14"/>',
  xicara: '<path d="M12 24h34v14a14 14 0 0 1-14 14h-6a14 14 0 0 1-14-14zM46 28h4a7 7 0 0 1 0 14h-5M23 16v-5M34 16v-5"/>', grao: '<path d="M50 14c8 12 2 28-10 35S12 52 12 42 20 20 30 14s16-6 20 0zM46 16C34 24 40 36 18 48"/>', prensa: '<path d="M18 20h26v34H18zM44 28h8v16h-8M31 20V8M25 8h12M18 32h26"/>',
  livro: '<path d="M32 16c-6-5-14-5-22-4v36c8-1 16-1 22 4 6-5 14-5 22-4V12c-8-1-16-1-22 4zM32 16v36"/>', caneta: '<path d="M12 52l4-14L42 12l10 10-26 26zM36 18l10 10"/>', lampada: '<path d="M22 54h24M34 54V38M20 36L28 14h16l8 22z"/>'
};
const LOJAS = [
  { nome: 'Oficina Rota', dom: 'loja.oficinarota.example', c: ['#f4f4f1', '#1b1c20', '#c8321f'], r: '3px', promo: 'Everything for your next service', p: [['Wheel wrench', 89.9, 'chave', 6], ['15-inch tire', 389, 'pneu', 4], ['5W30 oil', 54.9, 'oleo', 9]] },
  { nome: 'Café Serrano', dom: 'www.cafeserrano.example', c: ['#23392f', '#f3ead7', '#e9b872'], r: '18px', promo: 'Roasted this week, ground on shipping day', p: [['Ceramic cup', 42, 'xicara', 5], ['Coffee beans 500 g', 58, 'grao', 8], ['French press', 134, 'prensa', 2]] },
  { nome: 'Livraria Margem', dom: 'margemlivros.example', c: ['#dfe3ff', '#20205c', '#4a49d6'], r: '9px', promo: 'Three books for the price of two', p: [['Short stories', 49.9, 'livro', 7], ['Fountain pen', 96, 'caneta', 3], ['Desk lamp', 159, 'lampada', 4]] }];
let loja = 0; const sacolas = [0, 0, 0];
function mudaLoja(n) {
  const troca = () => {
    loja = n; const L = LOJAS[n], el = $('#lj'); el.dataset.l = n; el.style.setProperty('--r', L.r); L.c.forEach((c, i) => el.style.setProperty('--c' + (i + 1), c));
    el.innerHTML = `<header><strong>${L.nome}</strong><span class="sacola">Bag <b>${sacolas[n]}</b></span></header><div class="corpo"><div class="promo">${L.promo}</div><div class="prods">${L.p.map((p, i) => `<article class="prod"><div class="foto"><svg viewBox="0 0 64 64" aria-hidden="true">${I[p[2]]}</svg></div><p><b>${p[0]}</b>${reais(p[1])}</p><button type="button" class="comprar" data-p="${i}" ${p[3] ? '' : 'disabled'}>${p[3] ? 'Buy' : 'Sold out'}</button></article>`).join('')}</div></div>`;
    limpaEtapas(); estoque(); $$('#clientes button').forEach((b, i) => b.setAttribute('aria-pressed', i === n));
    const d = $('#dominio'); clearInterval(mudaLoja.t); if (calmo) { d.textContent = L.dom; return; } let k = 0; mudaLoja.t = setInterval(() => { d.textContent = L.dom.slice(0, ++k); if (k >= L.dom.length) clearInterval(mudaLoja.t); }, 24);
  };
  const el = $('#lj'); if (calmo || !el.children.length) return troca();
  const antes = $$('.promo,.prod', el).map(x => x.getBoundingClientRect()); troca();
  $$('.promo,.prod', el).forEach((x, i) => { const a = antes[i], b = x.getBoundingClientRect(); if (!a) return; x.animate([{ transformOrigin: '0 0', transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})`, opacity: .35 }, { transformOrigin: '0 0', transform: 'none', opacity: 1 }], { duration: 720, delay: i * 45, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }); });
}
const proximaLoja = () => mudaLoja((loja + 1) % LOJAS.length);
function estoque(m) { $('#estoque').innerHTML = LOJAS[loja].p.map((p, i) => `<li>${p[0]}<b class="${p[3] < 3 ? 'pouco' : ''}">${p[3]}</b></li>`).join(''); if (m != null && !calmo) $$('#estoque b')[m].animate([{ transform: 'translateY(-14px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' }); }
$('#clientes').innerHTML = LOJAS.map((l, i) => `<button type="button" class="op" data-n="${i}">${l.nome}</button>`).join('');
$('#clientes').onclick = e => { const b = e.target.closest('button'); if (b && +b.dataset.n !== loja) mudaLoja(+b.dataset.n); };
$('#lj').onclick = e => {
  const b = e.target.closest('.comprar'); if (!b || b.disabled) return; const i = +b.dataset.p, p = LOJAS[loja].p[i], s = $('.sacola b'); if (!p[3]) return;
  p[3]--; sacolas[loja]++; if (!comprando) { $('#finalizar').textContent = 'Check out'; } const chega = () => { $('#finalizar').disabled = comprando || !sacolas[loja]; s.textContent = sacolas[LOJAS.findIndex(l => l.nome === $('#lj strong').textContent)]; };
  if (!p[3]) { b.disabled = true; b.textContent = 'Sold out'; } estoque(i);
  if (calmo) return chega();
  const a = b.closest('.prod').querySelector('.foto').getBoundingClientRect(), z = s.getBoundingClientRect(), v = document.createElement('i'); v.className = 'voa'; v.style.cssText = `left:${a.left + a.width / 2 - 13}px;top:${a.top + a.height / 2 - 13}px;background:${LOJAS[loja].c[2]}`; document.body.append(v);
  const dx = z.left - a.left - a.width / 2 + 13, dy = z.top - a.top - a.height / 2 + 10;
  v.animate([{ transform: 'none' }, { transform: `translate(${dx * .5}px,${dy * .5 - 70}px) scale(1.2)` }, { transform: `translate(${dx}px,${dy}px) scale(.4)` }], { duration: 620, easing: 'cubic-bezier(.4,0,.4,1)' }).finished.then(() => { v.remove(); chega(); s.animate([{ transform: 'scale(1.45)' }, { transform: 'none' }], 260); });
};

/* depois da compra: pagamento, nota, etiqueta e envio */
let comprando = false, vezCompra = 0;
function limpaEtapas() { vezCompra++; comprando = false; $$('#etapas li').forEach(x => x.className = ''); const b = $('#finalizar'); b.disabled = !sacolas[loja]; b.textContent = 'Check out'; }
$('#finalizar').onclick = async e => {
  const b = e.currentTarget, li = $$('#etapas li'); li.forEach(x => x.className = ''); const v = ++vezCompra; comprando = true; b.disabled = true; b.textContent = 'Processing';
  for (const x of li) { x.className = 'ag'; await espera(calmo ? 60 : 950); if (v !== vezCompra) return; x.className = 'ok'; }
  sacolas[loja] = 0; $('.sacola b').textContent = 0; comprando = false; b.textContent = 'Order shipped'; b.disabled = true;
};
mudaLoja(0); sozinho($('#loja'), proximaLoja, 4800);

