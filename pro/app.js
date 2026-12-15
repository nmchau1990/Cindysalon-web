(() => {
  const $ = s => document.querySelector(s);
  const COIN = new URLSearchParams(location.search).get('m') === 'coin';
  const fmtPx = x => COIN ? (x >= 1 ? x.toLocaleString('vi-VN', { maximumFractionDigits: x >= 100 ? 2 : 4 }) : String(+x.toPrecision(5)).replace('.', ',')) : (x * 1000).toLocaleString('vi-VN', { maximumFractionDigits: 0 });
  document.querySelectorAll('.mk a').forEach(a => a.classList.toggle('on', a.dataset.m === (COIN ? 'coin' : 'vn')));
  if (COIN) {
    document.title = 'Tín hiệu coin Binance'; $('#btitle').textContent = 'Tín hiệu coin Binance';
    document.querySelector('[data-tab="co_tuc"]').hidden = true; $('#exch').hidden = true;
    $('#q').placeholder = 'Tìm coin…';
  }
  const pct = (x, d = 1) => x == null ? '–' : (x > 0 ? '+' : '') + x.toFixed(d).replace('.', ',') + '%';
  const TREND = { 1: ['Tăng', 'up'], '-1': ['Giảm', 'down'], 0: ['Đi ngang', 'muted'] };
  const actCls = a => a.startsWith('MUA') ? 'a-buy' : a === 'THEO DÕI MUA' || a === 'KHUYẾN NGHỊ MUA' ? 'a-hold' : a === 'NẮM GIỮ' ? 'a-hold' : a.startsWith('BÁN') || a === 'TRÁNH MUA' ? 'a-sell' : a === 'THEO DÕI BÁN' || a === 'KHUYẾN NGHỊ BÁN' ? 'a-tp' : a.startsWith('CHỐT') ? 'a-tp' : 'a-wait';
  const ORDER = ['MUA', 'MUA THĂM DÒ', 'MUA KHI ĐIỀU CHỈNH', 'KHUYẾN NGHỊ MUA', 'THEO DÕI MUA', 'NẮM GIỮ', 'THEO DÕI', 'CHỐT LỜI MỘT PHẦN', 'BÁN KHỐNG', 'KHUYẾN NGHỊ BÁN', 'THEO DÕI BÁN', 'BÁN / TRÁNH MUA', 'TRÁNH MUA', 'ĐỨNG NGOÀI'];
  let DATA, tab = 'all', sel = null, chart = null, chartMode = 'lw', tf = 'D1', allMk = false, HIST = null;
  const TVI = { H1: '60', H4: '240', D1: 'D', W: 'W' };

  const getJSON = async f => {
    const r = await fetch('data/' + (COIN ? 'coin/' : '') + f + '?t=' + Date.now());
    if (!r.ok) throw new Error('http ' + r.status);
    return r.json();
  };
  boot();

  function boot() { getJSON('signals.json').then(d => {
    DATA = d;
    const m = d.meta;
    $('#meta').textContent = `Cập nhật ${m.generated} · ${m.ok}/${m.universe} mã · nến ngày`;
    $('#demo').hidden = !m.demo;
    renderTop();
    if (d.rows.some(r => r.cats.includes('tiem_nang'))) setTab('tiem_nang');
    render();
    const hs = decodeURIComponent(location.hash.slice(1)).toUpperCase();
    if (hs && d.rows.some(r => r.symbol === hs)) { setTab('all'); render(); show(hs); }
    else { const first = rowsFor()[0] || d.rows[0];
    if (first && window.innerWidth > 900) show(first.symbol); }
  }).catch(e => { $('#list').innerHTML = '<div class="muted">Chưa có dữ liệu hoặc lỗi tải (' + e.message + ').</div>'; }); }

  function setTab(t) { tab = t; document.querySelectorAll('#tabs button').forEach(x => x.classList.toggle('on', x.dataset.tab === t)); }
  document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => { setTab(b.dataset.tab); render(); });
  const MOBILE = () => window.innerWidth <= 900;
  // trên điện thoại: khung chart + phân tích mở ngay dưới mã vừa bấm
  function parkDetail() { const d = $('#detail'); if (d.parentElement !== $('main')) $('main').insertBefore(d, $('#page')); }
  function collapse() { sel = null; parkDetail(); $('#detail').classList.remove('open'); document.querySelectorAll('.card').forEach(c => c.classList.remove('sel')); if (chart) { chart.remove(); chart = null; } }
  $('#q').oninput = () => {
    renderList();
    const q = $('#q').value.trim().toUpperCase(), hit = DATA && DATA.rows.find(r => r.symbol === q);
    if (hit && sel !== q && (window.innerWidth > 900 || q.length >= 3)) { $('#q').blur(); show(q); }
  };
  $('#q').onkeydown = e => { if (e.key === 'Enter') { const r = rowsFor()[0]; if (r) { $('#q').blur(); show(r.symbol); } } }; $('#act').onchange = renderList; $('#exch').onchange = renderList;

  function rowsFor() {
    let rows = DATA.rows;
    if ($('#q').value.trim()) rows = DATA.rows;
    else if (tab === 'watch') rows = rows.filter(r => r.watch);
    else if (tab !== 'all') rows = rows.filter(r => r.cats.includes(tab));
    if (tab === 'co_tuc') rows = [...rows].sort((a, b) => a.dividends[0].days - b.dividends[0].days);
    else if (tab === 'all' || tab === 'watch') rows = [...rows].sort((a, b) => ORDER.indexOf(a.action) - ORDER.indexOf(b.action) || b.score - a.score);
    const q = $('#q').value.trim().toUpperCase(), a = $('#act').value, x = $('#exch').value;
    if (q) return DATA.rows.filter(r => r.symbol.startsWith(q)).sort((a, b) => (b.symbol === q) - (a.symbol === q) || a.symbol.localeCompare(b.symbol));
    return rows.filter(r => (!a || r.action === a) && (!x || r.exchange === x));
  }

  const BUY = ['MUA', 'MUA THĂM DÒ', 'MUA KHI ĐIỀU CHỈNH', 'KHUYẾN NGHỊ MUA', 'THEO DÕI MUA'];
  const SELL = ['BÁN KHỐNG', 'BÁN / TRÁNH MUA', 'CHỐT LỜI MỘT PHẦN', 'KHUYẾN NGHỊ BÁN', 'THEO DÕI BÁN'];
  function renderTop() {
    const rank = (L, r) => (r.star ? -100 : 0) + L.indexOf(r.action);
    const top = DATA.rows.filter(r => BUY.includes(r.action)).sort((a, b) => rank(BUY, a) - rank(BUY, b) || b.score - a.score).slice(0, 20);
    const sells = DATA.rows.filter(r => SELL.includes(r.action)).sort((a, b) => rank(SELL, a) - rank(SELL, b) || a.score - b.score).slice(0, 15);
    const el = $('#top');
    const win = r => r.levels && r.levels.exp ? Math.round(r.levels.exp.win) + '% thắng' : '';
    const lab = r => /THEO DÕI/.test(r.action) ? '◐ tham khảo' : (r.wave === 'dai' ? 'sóng dài · ' : r.wave === 'ngan' ? 'sóng ngắn · ' : '') + (r.levels && r.levels.rule ? 'thời điểm TT · ' : '') + win(r);
    const chips = arr => arr.map(r => `<span class="chip ${SELL.includes(r.action) ? 's' : ''}${r.star ? ' star' : ''}" data-s="${r.symbol}">${r.star ? '★ ' : ''}${r.symbol}<small>${lab(r)}</small></span>`).join('');
    const M = DATA.meta.market;
    el.className = 'top';
    el.innerHTML = (M ? `<div class="mkt ${M.tone > 0 ? 'm-up' : M.tone < 0 ? 'm-dn' : ''}"><b>Thời tiết thị trường: ${M.mood}</b><br><span>${M.text}</span></div>` : '')
      + '<b class="h">Ưu tiên mua</b>' + (top.length ? chips(top) : '<span class="muted" style="font-size:13px"> chưa có mã nào đủ điều kiện.</span>')
      + '<br><b class="h" style="color:#ff7b83">' + (COIN ? 'Ưu tiên bán khống' : 'Ưu tiên bán / thoát hàng') + '</b>'
      + (sells.length ? chips(sells) : `<span class="muted" style="font-size:13px"> chưa có ${COIN ? 'coin' : 'mã'} nào có tín hiệu bán.</span>`)
      + `<br><small class="muted">★ = thắng từ 70% trở lên trong kiểm định. Số % = tỷ lệ thắng quá khứ sau phí (kế hoạch sóng ngắn). Sóng dài: khoảng 4/10 lệnh đạt +20%, giữ tới khi đóng dưới MA50. ◐ = ứng viên, chỉ tham khảo.${COIN ? '' : ' Cổ phiếu VN không bán khống được: bán = thoát hàng.'}</small>`;
    el.querySelectorAll('.chip').forEach(c => c.onclick = () => { setTab('all'); render(); show(c.dataset.s); });
  }




  function render() {
    const page = tab === 'stats' || tab === 'method';
    $('main').classList.toggle('full', page);
    $('#listWrap').hidden = page; $('#detail').hidden = page; $('#page').hidden = !page;
    if (tab === 'stats') return renderStats();
    if (tab === 'method') return renderMethod();
    renderList();
  }

  function renderList() {
    parkDetail();
    const all = rowsFor(), CAP = 200, rows = all.slice(0, CAP);
    const empty = { tiem_nang: 'Hôm nay không có mã nào đạt điều kiện mua thuận xu hướng. Không có tín hiệu cũng là tín hiệu: đứng ngoài.', dao_chieu: 'Không có mô hình đảo chiều nào trong 5 phiên gần nhất.', co_tuc: 'Không có mã nào GDKHQ cổ tức trong 45 ngày tới.', song_dai: 'Hôm nay không có mã nào đủ điều kiện ăn sóng dài (khung tuần lên, trên đầu thoáng).' };
    $('#list').innerHTML = rows.length ? rows.map(r => {
      const tr = TREND[r.trend];
      const tags = r.patterns.map(p => `<span class="tag ${p.valid || p.cand ? (p.dir > 0 ? 'b' : 's') : ''}" title="${p.valid ? 'Đã kiểm định có edge' : p.cand ? 'Ứng viên: edge dương ổn định nhưng mỏng' : 'Không có edge thống kê, chỉ tham khảo'}">${p.valid ? '✓ ' : p.cand ? '◐ ' : ''}${p.name.split(' (')[0]}</span>`).join('')
        + (r.dividends.length ? `<span class="tag">Cổ tức: còn ${r.dividends[0].days} ngày</span>` : '');
      return `<div class="card ${sel === r.symbol ? 'sel' : ''}" data-s="${r.symbol}">
        <div class="row"><span class="sym">${r.symbol}<small>${r.exchange || ''}</small>${r.wave ? `<small class="wv ${r.wave}">${r.wave === 'dai' ? 'SÓNG DÀI' : 'SÓNG NGẮN'}</small>` : ''}</span>
        <span class="px">${fmtPx(r.price)}</span><span class="chg ${r.chg >= 0 ? 'up' : 'down'}">${pct(r.chg, 1)}</span>
        <span class="act ${actCls(r.action)}" ${r.action==='NẮM GIỮ'?'title="Lệnh giả định theo tín hiệu cũ của app, không phải danh mục thật"':''}>${r.star?'★ ':''}${r.action==='NẮM GIỮ'?'NẮM GIỮ*':r.action}</span></div>
        <div class="sub"><span>Xu hướng <span class="${tr[1]}">${tr[0]}</span> · RSI ${r.rsi == null ? '–' : r.rsi.toFixed(0)}</span>${tags}</div></div>`;
    }).join('') + (all.length > CAP ? `<div class="more">Đang hiện ${CAP}/${all.length} mã. Gõ mã hoặc lọc theo sàn/khuyến nghị để tìm nhanh.</div>` : '') : `<div class="muted" style="padding:16px">${empty[tab] || 'Không có mã phù hợp.'}</div>`;
    document.querySelectorAll('.card').forEach(c => c.onclick = () => (MOBILE() && sel === c.dataset.s && $('#detail').classList.contains('open')) ? collapse() : show(c.dataset.s));
    if (MOBILE() && sel && rows.find(r => r.symbol === sel)) show(sel, true);
    if (rows.length && sel && !rows.find(r => r.symbol === sel) && window.innerWidth > 900) show(rows[0].symbol);
  }

  function show(sym, keep) {
    sel = sym;
    const det = $('#detail');
    det.classList.add('open');
    if (MOBILE()) {
      let card = document.querySelector(`.card[data-s="${sym}"]`);
      if (card) card.after(det); else $('#list').prepend(det);
    } else parkDetail();
    document.querySelectorAll('.card').forEach(c => c.classList.toggle('sel', c.dataset.s === sym));
    const r = DATA.rows.find(x => x.symbol === sym), L = r.levels, tr = TREND[r.trend];
    const buy = r.action.startsWith('MUA') || r.action === 'THEO DÕI MUA' || r.action === 'KHUYẾN NGHỊ MUA' || !!(r.levels && r.levels.open_trade);
    const sell = !buy && !!(L && L.side === -1);
    $('#detail').innerHTML = `
      <button class="back" id="back">▲ Thu gọn</button>
      <div class="dhead"><div><h2>${r.symbol} <span class="muted" style="font-size:13px">${r.exchange} · phiên ${r.date.split('-').reverse().join('/')}</span></h2>
      <div class="kpis">
        <div class="kpi"><b>${fmtPx(r.price)} <span class="${r.chg >= 0 ? 'up' : 'down'}" style="font-size:13px">${pct(r.chg, 2)}</span></b><span>Giá</span></div>
        <div class="kpi"><b class="${tr[1]}">${tr[0]}</b><span>Xu hướng</span></div>
        <div class="kpi"><b>${r.rsi == null ? '–' : r.rsi.toFixed(0)}</b><span>RSI 14</span></div>
        <div class="kpi"><b>${r.volRatio == null ? '–' : r.volRatio.toFixed(1).replace('.', ',') + 'x'}</b><span>KL / TB20</span></div>
        <div class="kpi"><b>${r.value20 == null ? '–' : r.value20.toLocaleString('vi-VN') + (COIN ? ' tr USDT' : ' tỷ')}</b><span>GTGD TB20</span></div>
        <div class="kpi"><b class="${r.ret63 >= 0 ? 'up' : 'down'}">${r.ret63 == null ? '–' : pct(r.ret63)}</b><span>3 tháng</span></div>
      </div></div><span class="act bigact ${actCls(r.action)}">${r.star?'★ ':''}${r.action==='NẮM GIỮ'?'NẮM GIỮ (giả định)':r.action}</span></div>
      <div class="chartbar">
        <span class="tfs">${['H1', 'H4', 'D1', 'W'].map(x => `<button class="tf ${tf === x ? 'on' : ''}" data-tf="${x}">${x}</button>`).join('')}</span>
        <button id="bLw" class="${chartMode === 'lw' && !TVONLY() ? 'on' : ''}" ${TVONLY() ? 'disabled title="Chart tín hiệu chỉ có nến ngày/tuần"' : ''}>Chart + tín hiệu</button>
        <button id="bTv" class="${chartMode === 'tv' || TVONLY() ? 'on' : ''}">TradingView</button>
        <a href="https://www.tradingview.com/chart/?symbol=${encodeURIComponent(r.tv)}&interval=${TVI[tf]}" target="_blank" rel="noopener">Mở ↗</a>
        ${useTV() || INTRA() ? '' : `<button id="bRich" class="${rich ? 'on' : ''}" title="Mặc định chỉ hiện khuyến nghị hiện tại cho gọn">${rich ? 'Ẩn mô hình & lịch sử' : 'Mô hình & lịch sử'}</button>`}
        ${useTV() || !rich ? '' : `<button id="bMk" class="${allMk ? 'on' : ''}" title="Mặc định chỉ hiện tín hiệu đã kiểm định/ứng viên">${allMk ? 'Mọi mô hình' : 'Chỉ tín hiệu kiểm định'}</button>`}
        <div class="legend"><span><i style="background:#f0b90b"></i>EMA20</span><span><i style="background:#4c8dff"></i>EMA50</span><span><i style="background:#c084fc"></i>EMA200</span></div>
      </div>
      <div id="chart" ${useTV() ? 'hidden' : ''}></div><div id="tvchart" ${useTV() ? '' : 'hidden'}></div>
      <p class="muted" style="font-size:11px;margin:4px 0 0">${INTRA() ? `Nến ${tf} giờ Việt Nam, ~120 phiên gần nhất (H4: phiên sáng 9:00 và phiên chiều 13:00). Nến giờ không điều chỉnh cổ tức. Tín hiệu và kiểm định của app tính trên nến ngày; ${tf} chỉ để canh điểm vào. Đường đỏ/xanh = cắt lỗ/mục tiêu nếu có khuyến nghị.` : TVONLY() ? `Khung ${tf} lấy từ TradingView. Tín hiệu và kiểm định của app tính trên nến ngày (D1); trên ${tf} chỉ để canh điểm vào.` : `Tín hiệu và kiểm định của app tính trên nến ngày (D1). Vùng xanh = mục tiêu, vùng đỏ = cắt lỗ, từ ngày mua tới ngày thoát; ✓/✗ = kết quả sau phí. "KN mua" = khuyến nghị app đã ghi lúc ra (cố định, không tính lại), "Mua" = áp quy tắc app lên dữ liệu quá khứ.${tf === 'W' ? ' Nến tuần tổng hợp từ ~200 phiên gần nhất; mũi tên = ngày có tín hiệu.' : ''}`}</p>
      <h3 class="sec">Phân tích nhanh</h3>
      <div class="plain" id="plain"><p class="muted">Đang tải…</p></div>
      <details class="more"><summary>Xem chi tiết: lý do đầy đủ, số liệu, lịch sử mã</summary>
      <ul class="reasons" id="rs"><li>Đang tải bài phân tích…</li></ul></details>
      ${sell ? `<div class="levels">
        <div><span>${COIN ? 'Vùng bán khống' : 'Bán quanh'}</span>${fmtPx(L.entry)}</div>
        <div><span>${COIN ? 'Cắt lỗ' : 'Sai nếu vượt'}</span><b class="down">${fmtPx(L.stop)}</b> <small class="muted">+${String(L.risk_pct).replace('.', ',')}%</small></div>
        <div><span>Giá có thể về</span><b class="up">${fmtPx(L.target)}</b> <small class="muted">−${String(L.target_pct).replace('.', ',')}%</small></div>
        <div><span>Tỷ lệ đúng (quá khứ)</span>${L.exp ? String(L.exp.win).replace('.', ',') + '% / ' + L.exp.n + ' lần' : '–'}</div></div>
        <p class="muted" style="font-size:12px">${COIN ? 'Bán khống Futures: đòn bẩy thấp, luôn đặt cắt lỗ.' : 'Cổ phiếu VN không bán khống được: "bán" nghĩa là thoát hàng nếu đang giữ, chưa có hàng thì đứng ngoài.'} Tỷ lệ đúng = trong quá khứ, bao nhiêu % lần có tín hiệu này mà bán ra là đúng (giá thấp hơn sau tối đa 20 phiên, đã trừ phí).</p>` : ''}
      ${buy ? `<div class="levels">
        <div><span>${L.open_trade ? 'Giá mua ' + L.open_trade.date.slice(0, 5) : 'Vùng mua'}</span>${fmtPx(L.entry)}</div>
        <div><span>Cắt lỗ</span><b class="down">${fmtPx(L.stop)}</b> <small class="muted">−${String(L.risk_pct).replace('.', ',')}%</small></div>
        <div><span>Mục tiêu (2R)</span><b class="up">${fmtPx(L.target)}</b> <small class="muted">+${String(L.target_pct || L.risk_pct * 2).replace('.', ',')}%</small></div>
        <div><span>Lãi TB / lệnh sau phí</span>${L.exp ? `<b class="${L.exp.avg >= 0 ? 'up' : 'down'}">${pct(L.exp.avg, 2)}</b>` : '–'}</div>
        ${L.exp ? `<div><span>Tỷ lệ thắng</span>${String(L.exp.win).replace('.', ',')}%</div><div><span>Giữ TB</span>${Math.round(L.exp.hold)} phiên</div><div><span>Mẫu kiểm định</span>${L.exp.n} lệnh</div><div><span>Phí${COIN ? '' : ' + thuế'}</span>${String(L.exp.cost).replace('.', ',')}%</div>` : ''}</div>
        <p class="muted" style="font-size:12px">Lãi TB/tỷ lệ thắng là mô phỏng lệnh thật trên dữ liệu quá khứ (vào giá đóng cửa, cắt lỗ/mục tiêu như trên, tối đa 20 phiên${COIN ? '' : ', không bán được trước chiều T+2'}), đã trừ phí${COIN ? '' : ' và thuế bán 0,1%'}. Quá khứ không bảo đảm tương lai. Khối lượng gợi ý: số tiền chấp nhận mất ÷ (giá mua − cắt lỗ), ví dụ 1% vốn mỗi lệnh. ${COIN ? 'Coin biến động mạnh: không dùng đòn bẩy cao.' : ''}</p>` : ''}`;
    $('#back').onclick = () => { const c = document.querySelector(`.card[data-s="${sym}"]`); collapse(); if (c) c.scrollIntoView({ block: 'nearest' }); };
    $('#bLw').onclick = () => { chartMode = 'lw'; show(sym, true); };
    $('#bTv').onclick = () => { chartMode = 'tv'; show(sym, true); };
    if ($('#bRich')) $('#bRich').onclick = () => { rich = !rich; try { localStorage.setItem('rich', rich ? '1' : '0'); } catch (e) {} show(sym, true); };
    if ($('#bMk')) $('#bMk').onclick = () => { allMk = !allMk; show(sym, true); };
    document.querySelectorAll('.tf').forEach(b => b.onclick = () => { tf = b.dataset.tf; show(sym, true); });
    if (useTV()) drawTV(r.tv);
    Promise.all([getJSON(`ohlc/${sym}.json`), HIST ? HIST : getJSON('history.json').catch(() => []).then(h => (HIST = h))]).then(([d]) => {
      if (sel !== sym) return;
      $('#rs').innerHTML = (d.info ? d.info.reasons : []).map(x => `<li class="${x.t}">${x.txt}</li>`).join('');
      const P = d.info && d.info.plain;
      if (P) $('#plain').innerHTML = `<div class="pv"><span class="act ${actCls(P.verdict)}">${P.verdict === 'NẮM GIỮ' ? 'NẮM GIỮ (giả định)' : P.verdict}</span></div>
        <div class="pb"><b>Vì sao</b><ul>${P.why.map(x => `<li>${x}</li>`).join('')}</ul></div>
        ${P.plan ? `<div class="pb"><b>Kế hoạch</b><p>${P.plan}</p>${P.plan_long ? `<p style="margin-top:6px">${P.plan_long}</p>` : ''}</div>` : ''}
        ${P.odds ? `<div class="pb"><b>Khả năng đúng</b><p>${P.odds}</p></div>` : ''}
        <div class="pb"><b>Rủi ro chính</b><p>${P.risk}</p></div>
        ${P.mtf ? `<div class="pb"><b>Khung lớn → nhỏ</b><ul>${P.mtf.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}`;
      else $('#plain').innerHTML = '<p class="muted">Bản tóm tắt sẽ có sau lần quét tới. Xem chi tiết bên dưới.</p>';
      if (!COIN) fundAll().then(FA => { if (sel === sym && FA && $('#plain')) $('#plain').insertAdjacentHTML('beforeend', fundHTML(FA, sym, r)); });
      const ph = (d.info && d.info.phist) || [];
      if (ph.length) $('#rs').insertAdjacentHTML('afterend', `<h3 class="sec">Mã này từng đi theo mô hình nào (${String(d.info.years).replace('.', ',')} năm dữ liệu)</h3>
        <div class="tscroll"><table><thead><tr><th>Mô hình</th><th>Số lần ở mã này</th><th>Đúng hướng (mã)</th><th>Lãi TB 20p (mã)</th><th>Toàn thị trường</th><th>Ước lượng gộp</th></tr></thead><tbody>
        ${ph.map(x => `<tr class="${x.n < 5 ? 'weak' : ''}"><td>${x.valid ? '✅ ' : x.cand ? '◐ ' : ''}${x.name.split(' (')[0]} ${x.dir > 0 ? '↑' : '↓'}</td><td>${x.n}</td><td>${String(x.win).replace('.', ',')}%</td><td class="${x.mean >= 0 ? 'up' : 'down'}">${pct(x.mean, 1)}</td><td>${String(x.win_all).replace('.', ',')}% · ${pct(x.mean_all, 1)}</td><td><b>${String(x.win_mix).replace('.', ',')}% · ${pct(x.mean_mix, 1)}</b></td></tr>`).join('')}
        </tbody></table></div><p class="muted" style="font-size:11px">Mỗi mã chỉ có ít lần xuất hiện mỗi mô hình nên số liệu riêng rất nhiễu. Cột "ước lượng gộp" trộn số liệu của mã với toàn thị trường, trọng số theo số mẫu (mã có n lần thì toàn thị trường được tính như 20 lần): mẫu càng ít thì càng dựa vào toàn thị trường. "Lãi TB 20p" tính theo hướng mô hình (mô hình giảm: giá giảm là đúng), chưa trừ phí.</p>`);
      if (!useTV()) {
        if (INTRA()) getJSON(`h1/${sym}.json`).then(x => { if (sel === sym && INTRA()) drawIntra(sym, tf === 'H4' ? h4of(x) : x); })
          .catch(() => { const el = $('#chart'); if (el) el.innerHTML = '<p class="muted" style="padding:20px">Chưa có dữ liệu nến giờ cho mã này (cập nhật sau lần quét tới). Bấm TradingView hoặc "Mở ↗" để xem.</p>'; });
        else drawChart(sym, tf === 'W' ? weekly(d) : d);
      }
    }).catch(e => { $('#rs').innerHTML = `<li class="warn">Không tải được dữ liệu mã này (${e.message}).</li>`; });
    if (MOBILE() && !keep) { const c = document.querySelector(`.card[data-s="${sym}"]`) || det; setTimeout(() => c.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30); }
  }

  // số liệu cơ bản tự lấy (VNDirect), file chung cho mọi mã
  let FAP = null;
  const fundAll = () => FAP || (FAP = getJSON('fund_all.json').catch(() => null));
  function fundHTML(FA, sym, r) {
    const f = FA.stocks && FA.stocks[sym];
    if (!f) return `<div class="pb"><b>Cơ bản</b><p class="muted">Chưa có số liệu cơ bản cho mã này.</p></div>`;
    const k1 = x => String(x).replace('.', ',');
    const n1 = x => x == null ? '–' : k1(x.toFixed(1));
    const pc = x => x == null ? '–' : Math.round(x * 100) + '%';
    const ta = r.action || '', px = r.price;
    let act;
    if (!f.eps || f.eps <= 0 || f.val === 'BẪY GIÁ RẺ?') act = 'KHÔNG MUA (cơ bản xấu)';
    else if (/BÁN|THOÁT/.test(ta)) act = 'CHỜ (kỹ thuật đang xấu)';
    else if (f.val === 'ĐẮT' || (f.fair_hi && px > f.fair_hi)) act = 'CHỜ ĐIỀU CHỈNH (đang đắt)';
    else if (ta.startsWith('MUA')) act = 'MUA (cơ bản ổn + kỹ thuật báo mua)';
    else if (f.val) act = 'THEO DÕI (cơ bản ổn, chờ app báo MUA)';
    else act = 'CHƯA ĐỦ SỐ LIỆU ĐỂ ĐỊNH GIÁ';
    const c = /KHÔNG/.test(act) ? 'a-sell' : /CHỜ/.test(act) ? 'a-tp' : /^MUA/.test(act) ? 'a-buy' : 'a-wait';
    const li = [];
    li.push(`P/E ${n1(f.pe)}${f.pe_med ? ` (5 năm: thấp ${n1(f.pe_lo)} · giữa ${n1(f.pe_med)} · cao ${n1(f.pe_hi)})` : ''}, P/B ${n1(f.pb)}, ROE ${pc(f.roe)}.`);
    li.push(`EPS 4 quý ${f.eps ? Math.round(f.eps).toLocaleString('vi-VN') + 'đ' : '–'}${f.eps_g != null ? ` (${f.eps_g >= 0 ? '+' : ''}${pc(f.eps_g)} so với cùng kỳ)` : ''}. Cổ tức tiền 12 tháng ${f.div12 ? Math.round(f.div12).toLocaleString('vi-VN') + 'đ' : '0'}${f.dy ? ` (~${k1((f.dy * 100).toFixed(1))}%/năm)` : ''}.`);
    li.push(f.fair ? `Giá tham khảo ~${k1(f.fair.toFixed(1))} (vùng ${k1(f.fair_lo.toFixed(1))}-${k1(f.fair_hi.toFixed(1))}) nghìn đồng, giá hiện tại ${fmtPx(px)}.` : 'Không tính giá tham khảo (đang lỗ, lãi rơi mạnh hoặc thiếu lịch sử P/E).');
    if (f.good && f.good.length) li.push('Điểm tốt: ' + f.good.join('; ') + '.');
    if (f.flags && f.flags.length) li.push('Rủi ro: ' + f.flags.join('; ') + '.');
    return `<div class="pb"><b>Cơ bản (tự lấy ${FA.updated.slice(0, 10)})</b> <span class="act ${c}" style="font-size:11px">${act}</span>${f.val ? ` <small class="muted">Định giá: ${f.val}</small>` : ''}
      <ul>${li.map(x => `<li>${x}</li>`).join('')}</ul>
      <p class="muted" style="font-size:11px">Giá tham khảo = EPS 4 quý × P/E trung vị 5 năm của chính mã: định giá thô. Tin xấu (kiện tụng, mất thanh toán…) số liệu không bắt được.</p></div>`;
  }

  function drawChart(sym, d) {
    {
      const el = $('#chart'); if (!el) return;
      if (chart) { chart.remove(); chart = null; }
      chart = LightweightCharts.createChart(el, {
        layout: { background: { color: '#181a20' }, textColor: '#848e9c', fontFamily: 'ui-monospace,Menlo,Consolas,monospace', fontSize: 11 },
        grid: { vertLines: { color: '#1f242b' }, horzLines: { color: '#1f242b' } },
        rightPriceScale: { borderColor: '#2b3139' }, timeScale: { borderColor: '#2b3139' },
        crosshair: { mode: 0 }, autoSize: true,
        localization: { priceFormatter: p => fmtPx(p) },
      });
      const cs = chart.addCandlestickSeries({ upColor: '#0ecb81', downColor: '#f6465d', borderVisible: false, wickUpColor: '#0ecb81', wickDownColor: '#f6465d' });
      cs.setData(d.t.map((t, i) => ({ time: t, open: d.o[i], high: d.h[i], low: d.l[i], close: d.c[i] })));
      const vs = chart.addHistogramSeries({ priceScaleId: 'vol', priceFormat: { type: 'volume' }, lastValueVisible: false, priceLineVisible: false });
      chart.priceScale('vol').applyOptions({ scaleMargins: { top: 0.82, bottom: 0 } });
      vs.setData(d.t.map((t, i) => ({ time: t, value: d.v[i], color: d.c[i] >= d.o[i] ? 'rgba(14,203,129,.4)' : 'rgba(246,70,93,.4)' })));
      [['ema20', '#f0b90b'], ['ema50', '#4c8dff'], ['ema200', '#c084fc']].forEach(([k, col]) => {
        const s = chart.addLineSeries({ color: col, lineWidth: 2, lastValueVisible: false, priceLineVisible: false, crosshairMarkerVisible: false });
        s.setData(d.t.map((t, i) => ({ time: t, value: d[k][i] })));
      });
      const ST = DATA.meta.stats || {}, good = m => ST[m.k] && (ST[m.k].valid || ST[m.k].candidate);
      const mk = d.markers.filter(m => allMk || good(m) || (d.geo || []).some(g => g.time === m.time && g.k === m.k)).map(m => ({ time: m.time, position: m.dir > 0 ? 'belowBar' : 'aboveBar', color: m.dir > 0 ? '#0ecb81' : '#f6465d', shape: m.dir > 0 ? 'arrowUp' : 'arrowDown', text: m.short || m.name }));
      if (d.weekly) cs.setMarkers(rich ? mk : []);
      const r = DATA.rows.find(x => x.symbol === sym);
      if (r.action.startsWith('MUA') || r.action === 'THEO DÕI MUA' || r.action === 'KHUYẾN NGHỊ MUA' || r.levels.open_trade || r.levels.side === -1) {
        cs.createPriceLine({ price: r.levels.stop, color: '#f6465d', lineStyle: 2, lineWidth: 1, title: 'Cắt lỗ' });
        cs.createPriceLine({ price: r.levels.target, color: '#0ecb81', lineStyle: 2, lineWidth: 1, title: 'Mục tiêu' });
      }
      const Z = r.supply;   // vùng tích luỹ cũ khung tuần trên đầu (giá tới +20%)
      if (Z && Z.pct >= 10 && Z.lo && Z.hi) {
        cs.createPriceLine({ price: Z.hi, color: '#a78bfa', lineStyle: 1, lineWidth: 2, title: `Vùng cản ${Z.pct >= 25 ? 'dày' : 'mỏng'}` });
        cs.createPriceLine({ price: Z.lo, color: '#a78bfa', lineStyle: 1, lineWidth: 2, title: '' });
      }
      if (Z && Z.s_pct >= 10 && Z.s_lo && Z.s_hi) {
        cs.createPriceLine({ price: Z.s_hi, color: '#2dd4bf', lineStyle: 1, lineWidth: 2, title: `Vùng hỗ trợ ${Z.s_pct >= 25 ? 'dày' : 'mỏng'}` });
        cs.createPriceLine({ price: Z.s_lo, color: '#2dd4bf', lineStyle: 1, lineWidth: 2, title: '' });
      }
      const TD = r.f && r.f.tdl, nT = d.t.length;   // trendline nhịp chỉnh khung ngày (chỉ hiện ở chế độ Mô hình & lịch sử)
      if (!d.weekly && rich && TD && TD.a < nT) {
        chart.addLineSeries({ color: '#eaecef', lineWidth: 2, lineStyle: TD.brk ? 0 : 2, lastValueVisible: false, priceLineVisible: false, crosshairMarkerVisible: false })
          .setData([{ time: d.t[nT - 1 - TD.a], value: TD.va }, { time: d.t[nT - 1 - TD.e], value: TD.ve }]);
      }
      if (!d.weekly) { if (rich) { drawGeo(d, good); drawForming(cs, d); } drawZones(cs, d, sym, rich ? mk : []); }
      chart.timeScale().setVisibleLogicalRange({ from: d.weekly ? 0 : d.t.length - (MOBILE() ? 70 : 130), to: d.t.length + 3 });
    }
  }

  // khoanh vùng từng khuyến nghị: vào lệnh, cắt lỗ (đỏ), mục tiêu (xanh), từ ngày vào tới ngày thoát
  function drawZones(cs, d, sym, mk) {
    const iso = x => x.includes('/') ? x.split('/').reverse().join('-') : x;
    const last = d.t[d.t.length - 1], first = d.t[0];
    const z = [];
    (HIST || []).filter(h => h.symbol === sym && h.stop && h.target && /MUA/.test(h.action) && !/TRÁNH/.test(h.action))
      .forEach(h => z.push({ a: h.date, b: h.exit_date || last, e: h.price, s: h.stop, t: h.target, ret: h.closed ? h.result : h.now, open: !h.closed, src: 'KN' }));
    const near = (a, b) => Math.abs(Date.parse(a) - Date.parse(b)) <= 10 * 864e5;
    const kn = z.slice();
    ((d.info && d.info.trades) || []).forEach(t => { const a = iso(t.date); if (!kn.some(k => near(k.a, a) || (k.open && t.open))) z.push({ a, b: iso(t.exit_date), e: t.entry, s: t.stop, t: t.target, ret: t.ret, open: t.open, src: 'mô phỏng' }); });
    z.sort((p, q) => p.a < q.a ? -1 : 1);
    const zs = rich ? z : z.filter(x => x.open).slice(-1);
    zs.filter(x => x.b >= first).forEach(x => {
      const ts = d.t.filter(t => t >= x.a && t <= x.b);
      if (!ts.length) return;
      const win = x.ret > 0, hot = x.open ? .16 : win ? .3 : .12, cold = x.open ? .16 : win ? .12 : .3;
      const opt = { baseValue: { type: 'price', price: x.e }, lineWidth: 1, lastValueVisible: false, priceLineVisible: false, crosshairMarkerVisible: false };
      const g = chart.addBaselineSeries({ ...opt, topLineColor: 'rgba(14,203,129,.9)', topFillColor1: `rgba(14,203,129,${hot})`, topFillColor2: `rgba(14,203,129,${hot})`, bottomLineColor: 'transparent', bottomFillColor1: 'transparent', bottomFillColor2: 'transparent' });
      g.setData(ts.map(t => ({ time: t, value: x.t })));
      const r = chart.addBaselineSeries({ ...opt, bottomLineColor: 'rgba(246,70,93,.9)', bottomFillColor1: `rgba(246,70,93,${cold})`, bottomFillColor2: `rgba(246,70,93,${cold})`, topLineColor: 'transparent', topFillColor1: 'transparent', topFillColor2: 'transparent' });
      r.setData(ts.map(t => ({ time: t, value: x.s })));
      const en = chart.addLineSeries({ color: '#eaecef', lineWidth: 1, lineStyle: 2, lastValueVisible: false, priceLineVisible: false, crosshairMarkerVisible: false });
      en.setData(ts.map(t => ({ time: t, value: x.e })));
      mk.push({ time: ts[0], position: 'belowBar', color: '#f0b90b', shape: 'arrowUp', text: x.src === 'KN' ? 'KN mua' : 'Mua' });
      mk.push({ time: ts[ts.length - 1], position: 'aboveBar', color: x.open ? '#f0b90b' : win ? '#0ecb81' : '#f6465d', shape: 'circle',
        text: (x.open ? 'đang giữ ' : win ? '✓ ' : '✗ ') + (x.ret > 0 ? '+' : '') + String(x.ret).replace('.', ',') + '%' });
    });
    mk.sort((p, q) => p.time < q.time ? -1 : p.time > q.time ? 1 : 0);
    cs.setMarkers(mk);
  }
  // vẽ mô hình giá (vai đầu vai, tam giác, nêm, chữ nhật): đường nối đỉnh/đáy, viền cổ, trendline
  function drawGeo(d, good) {
    (d.geo || []).forEach(g => {
      const ok = good({ k: g.k }), col = g.dir > 0 ? '#0ecb81' : '#f6465d';
      g.lines.forEach(seg => {
        const pts = []; seg.forEach(([t, v]) => { if (!pts.length || t > pts[pts.length - 1].time) pts.push({ time: t, value: v }); });
        if (pts.length < 2) return;
        const s = chart.addLineSeries({ color: ok ? col : '#b7bdc6', lineWidth: ok ? 2 : 1, lineStyle: ok ? 0 : 2, lastValueVisible: false, priceLineVisible: false, crosshairMarkerVisible: false });
        s.setData(pts);
      });
    });
  }
  // mô hình đang hình thành: phần đã có (vàng), phần dự kiến (nét đứt), mức kích hoạt
  function drawForming(cs, d) {
    (d.forming || []).forEach(f => {
      const add = (segs, style) => segs.forEach(seg => {
        const pts = []; seg.forEach(([t, v]) => { if (!pts.length || t > pts[pts.length - 1].time) pts.push({ time: t, value: v }); });
        if (pts.length < 2) return;
        chart.addLineSeries({ color: '#f0b90b', lineWidth: 2, lineStyle: style, lastValueVisible: false, priceLineVisible: false, crosshairMarkerVisible: false }).setData(pts);
      });
      add(f.lines, 0); add(f.proj, 2);
      cs.createPriceLine({ price: f.trigger, color: '#f0b90b', lineStyle: 1, lineWidth: 1, title: 'Kích hoạt' + (f.dir === 0 ? ' ↑' : '') });
      if (f.dir === 0) cs.createPriceLine({ price: f.trigger_dn, color: '#f0b90b', lineStyle: 1, lineWidth: 1, title: 'Kích hoạt ↓' });
    });
  }
  let rich = false; try { rich = localStorage.getItem('rich') === '1'; } catch (e) {}
  function TVONLY() { return COIN && (tf === 'H1' || tf === 'H4'); }
  function INTRA() { return !COIN && (tf === 'H1' || tf === 'H4'); }
  function useTV() { return chartMode === 'tv' || TVONLY(); }
  function h4of(x) {
    const o = { t: [], o: [], h: [], l: [], c: [], v: [] };
    x.t.forEach((t, i) => {
      const dt = new Date(t * 1000), hr = dt.getUTCHours(), k = Math.floor(t / 86400) * 86400 + (hr < 12 ? 9 : 13) * 3600, n = o.t.length - 1;
      if (n < 0 || o.t[n] !== k) { o.t.push(k); o.o.push(x.o[i]); o.h.push(x.h[i]); o.l.push(x.l[i]); o.c.push(x.c[i]); o.v.push(x.v[i]); }
      else { o.h[n] = Math.max(o.h[n], x.h[i]); o.l[n] = Math.min(o.l[n], x.l[i]); o.c[n] = x.c[i]; o.v[n] += x.v[i]; }
    });
    return o;
  }
  function drawIntra(sym, d) {
    const el = $('#chart'); if (!el) return;
    if (chart) { chart.remove(); chart = null; }
    chart = LightweightCharts.createChart(el, {
      layout: { background: { color: '#181a20' }, textColor: '#848e9c', fontFamily: 'ui-monospace,Menlo,Consolas,monospace', fontSize: 11 },
      grid: { vertLines: { color: '#1f242b' }, horzLines: { color: '#1f242b' } },
      rightPriceScale: { borderColor: '#2b3139' }, timeScale: { borderColor: '#2b3139', timeVisible: true, secondsVisible: false },
      crosshair: { mode: 0 }, autoSize: true, localization: { priceFormatter: p => fmtPx(p) },
    });
    const cs = chart.addCandlestickSeries({ upColor: '#0ecb81', downColor: '#f6465d', borderVisible: false, wickUpColor: '#0ecb81', wickDownColor: '#f6465d' });
    cs.setData(d.t.map((t, i) => ({ time: t, open: d.o[i], high: d.h[i], low: d.l[i], close: d.c[i] })));
    const vs = chart.addHistogramSeries({ priceScaleId: 'vol', priceFormat: { type: 'volume' }, lastValueVisible: false, priceLineVisible: false });
    chart.priceScale('vol').applyOptions({ scaleMargins: { top: 0.82, bottom: 0 } });
    vs.setData(d.t.map((t, i) => ({ time: t, value: d.v[i], color: d.c[i] >= d.o[i] ? 'rgba(14,203,129,.4)' : 'rgba(246,70,93,.4)' })));
    [[20, '#f0b90b'], [50, '#4c8dff'], [200, '#c084fc']].forEach(([n, col]) => {
      if (d.c.length < n) return;
      const k = 2 / (n + 1); let e = d.c[0]; const pts = [];
      d.c.forEach((c, i) => { e = i ? c * k + e * (1 - k) : c; if (i >= n - 1) pts.push({ time: d.t[i], value: e }); });
      chart.addLineSeries({ color: col, lineWidth: 2, lastValueVisible: false, priceLineVisible: false, crosshairMarkerVisible: false }).setData(pts);
    });
    const r = DATA.rows.find(x => x.symbol === sym), L = r && r.levels;
    if (L && (r.action.startsWith('MUA') || r.action === 'THEO DÕI MUA' || r.action === 'KHUYẾN NGHỊ MUA' || L.open_trade)) {
      cs.createPriceLine({ price: L.stop, color: '#f6465d', lineStyle: 2, lineWidth: 1, title: 'Cắt lỗ' });
      cs.createPriceLine({ price: L.target, color: '#0ecb81', lineStyle: 2, lineWidth: 1, title: 'Mục tiêu' });
      if (L.open_trade) cs.createPriceLine({ price: L.entry, color: '#f0b90b', lineStyle: 1, lineWidth: 1, title: 'Giá mua' });
    }
    chart.timeScale().setVisibleLogicalRange({ from: Math.max(0, d.t.length - (tf === 'H4' ? 120 : 200)), to: d.t.length + 3 });
  }
  function weekly(d) {
    const out = { t: [], o: [], h: [], l: [], c: [], v: [], ema20: [], ema50: [], ema200: [], markers: [] };
    const wk = t => { const x = new Date(t + 'T00:00:00Z'); const k = new Date(x - ((x.getUTCDay() + 6) % 7) * 864e5); return k.toISOString().slice(0, 10); };
    d.t.forEach((t, i) => {
      const k = wk(t), n = out.t.length - 1;
      if (n < 0 || out.t[n] !== k) { out.t.push(k); out.o.push(d.o[i]); out.h.push(d.h[i]); out.l.push(d.l[i]); out.c.push(d.c[i]); out.v.push(d.v[i]); ['ema20', 'ema50', 'ema200'].forEach(e => out[e].push(d[e][i])); }
      else { out.h[n] = Math.max(out.h[n], d.h[i]); out.l[n] = Math.min(out.l[n], d.l[i]); out.c[n] = d.c[i]; out.v[n] += d.v[i]; ['ema20', 'ema50', 'ema200'].forEach(e => out[e][n] = d[e][i]); }
    });
    out.markers = (d.markers || []).map(m => ({ ...m, time: wk(m.time) }));
    const seen = new Set(); out.markers = out.markers.filter(m => { const k = m.time + m.dir; if (seen.has(k)) return false; seen.add(k); return true; }).sort((a, b) => a.time < b.time ? -1 : 1);
    out.weekly = true; return out;
  }
  function drawTV(symbol) {
    const el = $('#tvchart');
    el.innerHTML = `<iframe style="width:100%;height:100%;border:0" src="https://s.tradingview.com/widgetembed/?symbol=${encodeURIComponent(symbol)}&interval=${TVI[tf]}&theme=dark&style=1&locale=vi_VN&studies=${encodeURIComponent('["MAExp@tv-basicstudies","Volume@tv-basicstudies","RSI@tv-basicstudies"]')}&hide_side_toolbar=0&allow_symbol_change=1"></iframe>`;
  }

  function renderStats() {
    const s = DATA.meta.stats, b = s._base, live = DATA.meta.live || {};
    const keys = Object.keys(s).filter(k => !k.startsWith('_')).sort((x, y) => (s[y].edge || -9) - (s[x].edge || -9));
    const liveRows = Object.entries(live).map(([k, v]) => `<tr><td>${k}</td><td>${v.n}</td><td>${v.win.toString().replace('.', ',')}%</td><td>${pct(v.avg, 2)}</td></tr>`).join('');
    $('#page').innerHTML = `<h2>Tín hiệu nào thực sự có tác dụng?</h2>
      <p class="muted">Mỗi mô hình được kiểm tra trên toàn bộ rổ ${DATA.meta.ok} mã, dữ liệu ngày từ ${(DATA.meta.from||'').split('-').reverse().join('/')} (trung vị ${String(DATA.meta.years_median).replace('.', ',')} năm/mã; mã niêm yết sau thì ít năm hơn): nếu mua (hoặc bán) ở giá đóng cửa phiên có tín hiệu, sau ${b.fwd} phiên giá đi đúng hướng bao nhiêu phần trăm? So với "nền" là xác suất tăng/giảm của một phiên bất kỳ. Edge = lãi trung bình của tín hiệu trừ lãi trung bình của mọi phiên.</p>
      <div class="tscroll"><table><thead><tr><th>Mô hình</th><th>Hướng</th><th>Số lần</th><th>Đúng hướng</th><th>Nền</th><th>Lãi TB ${b.fwd} phiên</th><th>Edge</th><th>Edge 2014-19</th><th>Edge 2020-nay</th><th>Lệnh thật sau phí</th></tr></thead><tbody>
      ${keys.map(k => { const x = s[k]; if (!x.n) return `<tr><td>${x.name}</td><td>${x.dir > 0 ? 'Tăng' : 'Giảm'}</td><td>0</td><td colspan="7" class="weak">chưa xuất hiện</td></tr>`;
        const good = x.valid;
        return `<tr class="${good || x.candidate ? '' : 'weak'}"><td>${good ? '✅ ' : x.candidate ? '◐ ' : ''}${x.name}</td><td>${x.dir > 0 ? 'Tăng' : 'Giảm'}</td><td>${x.n}</td><td class="${good ? 'good' : ''}">${(x.win * 100).toFixed(0)}%</td><td>${(x.base_win * 100).toFixed(0)}%</td><td>${pct(x.mean * 100)}</td><td>${pct(x.edge * 100)}</td>${(x.periods || [{}, {}]).map(q => `<td>${q.edge == null ? '–' : pct(q.edge * 100, 2)}</td>`).join('')}<td>${x.trade ? `${pct(x.trade.avg * 100, 2)} · thắng ${(x.trade.win * 100).toFixed(0)}%` : '–'}</td></tr>`; }).join('')}
      </tbody></table></div>
      <p class="muted" style="font-size:12px">✅ = app dùng mô hình này để ra khuyến nghị MUA/BÁN. ◐ = ứng viên: edge dương ở cả hai giai đoạn 2014-2019 và 2020-nay nhưng tỷ lệ thắng chưa đủ, chỉ cho nhãn THEO DÕI MUA. Điều kiện: ít nhất 30 mẫu, đúng hướng hơn nền 3 điểm % và edge > 0,5%. Lưu ý trung thực: đây là kiểm tra trong mẫu, các lần xuất hiện chồng lấn nhau và cùng một thị trường, nên con số lạc quan hơn thực tế. Các cột edge chưa trừ phí. Cột "Lệnh thật sau phí" mô phỏng lệnh như người thật đánh: vào giá đóng cửa, cắt lỗ theo app, chốt lời 2R, tối đa 20 phiên, không chồng lệnh${COIN ? ', phí 0,2%' : ', không bán được trước chiều T+2, trừ phí + thuế 0,4%'}. Dùng để loại bỏ tín hiệu vô dụng, không phải để tin tuyệt đối vào tín hiệu tốt.</p>
      <h3>Mô hình đang hình thành: bao nhiêu % thực sự hoàn thành?</h3>
      <p class="muted">Mỗi lần app phát hiện một mô hình đang dang dở (chưa phá vỡ) trong lịch sử, sau 40 phiên kết cục ra sao. Lãi TB 20 phiên tính theo hướng kỳ vọng từ lúc phát hiện, chưa trừ phí.</p>
      <div class="tscroll"><table><thead><tr><th>Mô hình đang hình thành</th><th>Số lần</th><th>Hoàn thành đúng hướng</th><th>Phá ngược</th><th>Tan rã</th><th>Lãi TB 20p</th></tr></thead><tbody>
      ${Object.values(s._forming || {}).map(f => `<tr><td>${f.name}</td><td>${f.n}</td><td>${(f.done * 100).toFixed(0)}%</td><td>${(f.opposite * 100).toFixed(0)}%</td><td>${(f.none * 100).toFixed(0)}%</td><td>${f.fwd == null ? '–' : pct(f.fwd * 100, 2)}</td></tr>`).join('')}</tbody></table></div>
      <h3>Xu hướng có giúp gì không?</h3>
      <p class="muted">Lãi trung bình ${b.fwd} phiên sau, tách theo trạng thái xu hướng tại thời điểm đó.</p>
      <table><thead><tr><th>Trạng thái</th><th>Số phiên</th><th>Tỷ lệ tăng</th><th>Lãi TB</th></tr></thead><tbody>
      ${Object.values(s._trend || {}).map(t => `<tr><td>${t.name}</td><td>${t.n}</td><td>${(t.up * 100).toFixed(0)}%</td><td>${pct(t.mean * 100)}</td></tr>`).join('')}</tbody></table>
      ${(() => { const P = DATA.meta.perf; if (!P || !P.rows || !P.rows.length) return '';
        const n = v => v == null ? '–' : String(v).replace('.', ',');
        return `<h3>Hiệu suất thực tế của khuyến nghị (6 tháng gần)</h3>
      <p class="muted">Lệnh giả định: mua theo đúng tín hiệu MUA/THEO DÕI MUA của app, cắt lỗ/chốt 2R/tối đa 20 phiên${COIN ? '' : ', T+2'}, đã trừ phí. Tính lại theo bộ quy tắc hiện tại cho mọi mã (không chỉ các mã đang hiện trên đầu), xếp theo tháng vào lệnh. Cột "Thị trường" là biến động trung vị của mọi mã trong tháng đó, để so sánh. Đây là con số thật, không chọn lọc.</p>
      <div class="tscroll"><table><thead><tr><th>Tháng</th><th>Lệnh đã đóng</th><th>Thắng</th><th>Lãi TB/lệnh</th><th>Chạm mục tiêu</th><th>Cắt lỗ</th><th>Đang mở</th><th>Đang mở TB</th><th>Thị trường</th></tr></thead><tbody>
      ${P.rows.map(r => `<tr><td>${r.month}</td><td>${r.n}</td><td>${r.win == null ? '–' : n(r.win) + '%'}</td><td class="${r.avg > 0 ? 'good' : r.avg < 0 ? 'bad' : ''}">${r.avg == null ? '–' : pct(r.avg, 2)}</td><td>${r.tp}</td><td>${r.sl}</td><td>${r.open}</td><td>${r.open_avg == null ? '–' : pct(r.open_avg, 1)}</td><td>${r.mkt == null ? '–' : pct(r.mkt, 1)}</td></tr>`).join('')}
      <tr><td><b>Tổng</b></td><td><b>${P.total.n}</b></td><td><b>${P.total.win == null ? '–' : n(P.total.win) + '%'}</b></td><td><b>${P.total.avg == null ? '–' : pct(P.total.avg, 2)}</b></td><td colspan="5"></td></tr></tbody></table></div>`; })()}
      <h3>Tỷ lệ đúng thực tế của app (theo dõi từ khi chạy)</h3>
      <p class="muted">Mỗi ngày app ghi lại các khuyến nghị MUA/BÁN kèm giá. Sau ${b.fwd} phiên tự chấm đúng/sai. Đây mới là thước đo thật, cần vài tháng mới có ý nghĩa.</p>
      ${liveRows ? `<table><thead><tr><th>Loại</th><th>Số lệnh đã chấm</th><th>Đúng</th><th>Lãi TB</th></tr></thead><tbody>${liveRows}</tbody></table>` : `<p>Đã ghi ${DATA.meta.journal} tín hiệu, chưa có cái nào đủ ${b.fwd} phiên để chấm.</p>`}`;
  }

  function renderMethod() {
    $('#page').innerHTML = `<h2>Cách app ra khuyến nghị</h2>
    <ol>
      <li><b>Xu hướng trước, mô hình sau.</b> Tăng = giá > EMA50 > EMA200 và EMA200 đang dốc lên. Giảm thì ngược lại. Mô hình nến chỉ là điểm vào, xu hướng mới quyết định có nên giao dịch.</li>
      <li><b>Tín hiệu thuận xu hướng:</b> vượt đỉnh 55 phiên kèm khối lượng, điều chỉnh về EMA50 rồi bật lên.</li>
      <li><b>Tín hiệu đảo chiều:</b> búa, sao băng, nhấn chìm, sao mai, sao hôm, phân kỳ RSI, hai đáy, hai đỉnh, cao trào bán (Wyckoff). Chỉ tính khi xuất hiện sau một nhịp tăng/giảm rõ.</li>
      <li><b>Chỉ dùng tín hiệu đã kiểm định:</b> mỗi lần chạy, app đo lại tỷ lệ đúng của từng mô hình trên dữ liệu thật. Mô hình nào không hơn ngẫu nhiên (tab Thống kê, không có ✅) vẫn được vẽ trên chart và ghi trong lý do để bạn tham khảo, nhưng KHÔNG được dùng để ra khuyến nghị.</li>
      <li><b>Khuyến nghị:</b> MUA khi có tín hiệu tăng đã kiểm định và không ngược xu hướng. THEO DÕI MUA khi chỉ có tín hiệu ứng viên (edge dương ổn định ở cả hai giai đoạn lịch sử nhưng còn mỏng). MUA KHI ĐIỀU CHỈNH nếu giá đã chạy quá xa EMA20. Đảo chiều tăng trong xu hướng giảm chỉ là THEO DÕI, trừ khi có xác nhận (vượt EMA20) thì MUA THĂM DÒ tỷ trọng nhỏ. NẮM GIỮ (giả định) khi lệnh mô phỏng theo tín hiệu cũ của app vẫn còn mở hoặc xu hướng tăng còn nguyên; đây không phải danh mục thật. CHỐT LỜI khi có tín hiệu giảm ở vùng cao. BÁN / TRÁNH MUA khi có tín hiệu giảm đã kiểm định. TRÁNH MUA khi xu hướng giảm mà chưa có tín hiệu gì.</li>
      <li><b>Bán khống:</b> cổ phiếu cơ sở ở Việt Nam gần như không bán khống được. "Bán" trong app nghĩa là thoát hàng hoặc không mua. Muốn kiếm tiền chiều giảm thì phải dùng phái sinh VN30F (rủi ro đòn bẩy cao).</li>
      <li><b>Cắt lỗ:</b> dưới đáy 10 phiên hoặc 1,5 ATR, không xa quá 3 ATR. Mục tiêu 2R.</li>
      <li><b>T+2:</b> mua hôm nay thì chiều ngày làm việc thứ 2 mới bán được (áp dụng từ 29/8/2022). Kiểm định lệnh thật đã tính điều này: giá thủng cắt lỗ trước T+2 thì chỉ bán được ở T+2, lỗ thực có thể lớn hơn mức cắt lỗ. Phí mua + bán ~0,3%, thuế bán 0,1%.</li>
      <li><b>Cổ tức:</b> mã có ngày GDKHQ trong 45 ngày tới. Giá bị trừ đúng bằng cổ tức vào ngày GDKHQ và còn mất 5% thuế, nên "mua ăn cổ tức ngắn hạn" không phải chiến lược có lãi tự thân.</li>
    </ol>
    <h3>Mức độ tin cậy</h3>
    <ul>
      <li><b>Đã kiểm chứng (trong app):</b> tab Thống kê đo tỷ lệ đúng từng mô hình trên dữ liệu thật của rổ này.</li>
      <li><b>Kinh nghiệm/nghiên cứu chung:</b> mô hình nến đứng một mình thường chỉ hơn ngẫu nhiên vài phần trăm; tín hiệu theo xu hướng (breakout, pullback) bền hơn tín hiệu bắt đáy.</li>
      <li><b>Giới hạn:</b> chỉ dùng giá và khối lượng ngày, không có phân tích cơ bản, tin tức, khối ngoại. Dữ liệu từ nguồn công khai, có thể trễ hoặc sai.</li>
    </ul>`;
  }
})();
