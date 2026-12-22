/* Gerado por ferramentas/gerar_en.py. Edite o arquivo em portugues. */
/* ===== ERP: emissão simulada ===== */
(() => {
  const itens = [['Synthetic oil 5W30', 'NCM 2710.19.32', 54.9, 2], ['Air filter', 'NCM 8421.31.00', 38.5, 1], ['Spark plug set', 'NCM 8511.10.00', 119, 0]];
  const ul = $('#itens'), reg = $('#registro'), nos = $$('.nos li'), feito = $('.feito'), pulso = $('.pulso'), papel = $('#papel'), bt = $('#emitir'); let num = 1024, vez = 0;
  const tot = () => itens.reduce((s, i) => s + i[2] * i[3], 0);
  function mostra() {
    const erro = $('#erroNcm').checked;
    ul.innerHTML = itens.map((it, i) => `<li><span>${it[0]}<small>${erro && !i ? 'NCM 0000.00.00' : it[1]}, ${reais(it[2])}</small></span><span class="qtd"><button type="button" data-i="${i}" data-v="-1" aria-label="Remove ${it[0]}">-</button><b>${it[3]}</b><button type="button" data-i="${i}" data-v="1" aria-label="Add ${it[0]}">+</button></span></li>`).join('');
    $('#total').textContent = reais(tot());
  }
  ul.onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = b.dataset.i, v = b.dataset.v; itens[i][3] = Math.max(0, Math.min(9, itens[i][3] + +v)); mostra(); $(`[data-i="${i}"][data-v="${v}"]`, ul).focus({ preventScroll: true }); };
  $('#erroNcm').onchange = mostra; mostra();
  const log = (t, c = '') => reg.insertAdjacentHTML('beforeend', `<p class="${c}">${t}</p>`);
  const passa = async (de, para) => {
    nos[de].className = 'ok'; nos[para].className = 'ag'; feito.style.transform = `scaleX(${para / 3})`;
    if (!calmo) await pulso.animate([{ left: de / 3 * 100 + '%', opacity: 1, transform: 'none' }, { left: para / 3 * 100 + '%', opacity: 1, transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.5,0,.2,1)' }).finished;
    await espera(calmo ? 0 : 260);
  };
  let usou = calmo; $('#nf').addEventListener('pointerdown', () => usou = true); $('#nf').addEventListener('keydown', () => usou = true);
  /* a primeira nota sai sozinha quando a área aparece */
  aoVer($('#nf'), v => { if (v && !usou) { usou = true; setTimeout(() => $('#pedido').requestSubmit(), 900); } }, '-30% 0px');
  $('#pedido').onsubmit = async e => {
    e.preventDefault(); if (bt.disabled) return;
    reg.innerHTML = ''; nos.forEach(n => n.className = ''); feito.style.transform = 'scaleX(0)';
    papel.getAnimations().forEach(a => a.cancel()); papel.style.transform = '';
    if (!tot()) { log('The order is empty. Add a product to issue the invoice.', 'mau'); return; }
    const erro = $('#erroNcm').checked, qt = itens.filter(i => i[3]).length; bt.disabled = true; bt.textContent = 'Issuing';
    log(`<b>Screen</b> sent order ${num} with ${qt} ${qt > 1 ? 'products' : 'product'}`); await passa(0, 1);
    log('<b>API</b> checked permission, company and taxes');
    if (erro && itens[0][3]) {
      await espera(350); nos[1].className = 'er'; log(`<b>${itens[0][0]}</b>: tax code (NCM) 0000.00.00 does not exist. Fix the product and issue it again.`, 'mau'); log('The invoice stopped here, before reaching the tax office.');
      bt.disabled = false; bt.textContent = 'Issue invoice'; return;
    }
    await passa(1, 2); log('<b>Database</b> saved the invoice and reserved the stock'); await passa(2, 3);
    log('<b>Tax office</b> is validating'); await espera(calmo ? 0 : 800); nos[3].className = 'ok'; log('Invoice authorized. Stock was updated and the receivable was created.', 'bom');
    papel.innerHTML = `<strong>Invoice ${String(++vez).padStart(3, '0')}</strong>Simulation, no tax validity<hr>${itens.filter(i => i[3]).map(i => `<div><span>${i[3]}x ${i[0]}</span><span>${(i[2] * i[3]).toFixed(2)}</span></div>`).join('')}<hr><div><b>Total</b><b>${reais(tot())}</b></div><div class="barras"></div>`;
    papel.style.transform = 'none'; if (!calmo) papel.animate([{ transform: 'translateY(-112%)' }, { transform: 'none' }], { duration: 1500, easing: 'steps(22,end)' });
    num++; $('#pedidoN').textContent = 'Order ' + num; bt.disabled = false; bt.textContent = 'Issue another invoice';
  };
})();

