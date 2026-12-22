/* ===== ERP: emissão simulada ===== */
(() => {
  const itens = [['Óleo sintético 5W30', 'NCM 2710.19.32', 54.9, 2], ['Filtro de ar', 'NCM 8421.31.00', 38.5, 1], ['Jogo de velas', 'NCM 8511.10.00', 119, 0]];
  const ul = $('#itens'), reg = $('#registro'), nos = $$('.nos li'), feito = $('.feito'), pulso = $('.pulso'), papel = $('#papel'), bt = $('#emitir'); let num = 1024, vez = 0;
  const tot = () => itens.reduce((s, i) => s + i[2] * i[3], 0);
  function mostra() {
    const erro = $('#erroNcm').checked;
    ul.innerHTML = itens.map((it, i) => `<li><span>${it[0]}<small>${erro && !i ? 'NCM 0000.00.00' : it[1]}, ${reais(it[2])}</small></span><span class="qtd"><button type="button" data-i="${i}" data-v="-1" aria-label="Tirar ${it[0]}">-</button><b>${it[3]}</b><button type="button" data-i="${i}" data-v="1" aria-label="Adicionar ${it[0]}">+</button></span></li>`).join('');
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
    if (!tot()) { log('O pedido está vazio. Adicione um produto para emitir.', 'mau'); return; }
    const erro = $('#erroNcm').checked, qt = itens.filter(i => i[3]).length; bt.disabled = true; bt.textContent = 'Emitindo';
    log(`<b>Tela</b> enviou o pedido ${num} com ${qt} ${qt > 1 ? 'produtos' : 'produto'}`); await passa(0, 1);
    log('<b>API</b> conferiu permissão, empresa e impostos');
    if (erro && itens[0][3]) {
      await espera(350); nos[1].className = 'er'; log(`<b>${itens[0][0]}</b>: o NCM 0000.00.00 não existe. Corrija o cadastro do produto e emita novamente.`, 'mau'); log('A emissão foi interrompida antes do envio à Sefaz.');
      bt.disabled = false; bt.textContent = 'Emitir nota'; return;
    }
    await passa(1, 2); log('<b>Banco</b> gravou a nota e reservou o estoque'); await passa(2, 3);
    log('<b>Sefaz</b> está validando'); await espera(calmo ? 0 : 800); nos[3].className = 'ok'; log('Nota autorizada. Estoque atualizado e conta a receber criada.', 'bom');
    papel.innerHTML = `<strong>Nota ${String(++vez).padStart(3, '0')}</strong>Simulação, sem valor fiscal<hr>${itens.filter(i => i[3]).map(i => `<div><span>${i[3]}x ${i[0]}</span><span>${(i[2] * i[3]).toFixed(2).replace('.', ',')}</span></div>`).join('')}<hr><div><b>Total</b><b>${reais(tot())}</b></div><div class="barras"></div>`;
    papel.style.transform = 'none'; if (!calmo) papel.animate([{ transform: 'translateY(-112%)' }, { transform: 'none' }], { duration: 1500, easing: 'steps(22,end)' });
    num++; $('#pedidoN').textContent = 'Pedido ' + num; bt.disabled = false; bt.textContent = 'Emitir outra nota';
  };
})();

