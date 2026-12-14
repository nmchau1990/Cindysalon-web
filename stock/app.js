(() => {
  const $ = s => document.querySelector(s);
  const fmtPx = x => (x * 1000).toLocaleString('vi-VN', { maximumFractionDigits: 0 });
  const pct = (x, d = 1) => (x > 0 ? '+' : '') + x.toFixed(d).replace('.', ',') + '%';
  const TREND = { 1: ['Tăng', 'up'], '-1': ['Giảm', 'down'], 0: ['Đi ngang', 'muted'] };
  const actCls = a => a.startsWith('MUA') ? 'a-buy' : a === 'THEO DÕI MUA' ? 'a-hold' : a === 'NẮM GIỮ' ? 'a-hold' : a.startsWith('BÁN') || a === 'TRÁNH MUA' ? 'a-sell' : a.startsWith('CHỐT') ? 'a-tp' : 'a-wait';
  const ORDER = ['MUA', 'MUA THĂM DÒ', 'MUA KHI ĐIỀU CHỈNH', 'THEO DÕI MUA', 'NẮM GIỮ', 'THEO DÕI', 'CHỐT LỜI MỘT PHẦN', 'BÁN / TRÁNH MUA', 'TRÁNH MUA', 'ĐỨNG NGOÀI'];
  let DATA, tab = 'tiem_nang', sel = null, chart = null, chartMode = 'lw';

  const getJSON = async f => {
    const r = await fetch('data/' + f + '?t=' + Date.now());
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
    render();
  }).catch(e => { $('#list').innerHTML = '<div class="muted">Chưa có dữ liệu hoặc lỗi tải (' + e.message + ').</div>'; }); }

  document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => {
    document.querySelectorAll('#tabs button').forEach(x => x.classList.toggle('on', x === b));
    tab = b.dataset.tab; render();
  });
  $('#q').oninput = renderList; $('#act').onchange = renderList; $('#exch').onchange = renderList;

  function rowsFor() {
    let rows = DATA.rows;
    if ($('#q').value.trim()) rows = DATA.rows;
    else if (tab === 'watch') rows = rows.filter(r => r.watch);
    else if (tab !== 'all') rows = rows.filter(r => r.cats.includes(tab));
    if (tab === 'co_tuc') rows = [...rows].sort((a, b) => a.dividends[0].days - b.dividends[0].days);
    else if (tab === 'all' || tab === 'watch') rows = [...rows].sort((a, b) => ORDER.indexOf(a.action) - ORDER.indexOf(b.action) || b.score - a.score);
    const q = $('#q').value.trim().toUpperCase(), a = $('#act').value, x = $('#exch').value;
    return rows.filter(r => (!q || r.symbol.startsWith(q)) && (!a || r.action === a) && (!x || r.exchange === x));
  }

  const BUY = ['MUA', 'MUA THĂM DÒ', 'MUA KHI ĐIỀU CHỈNH', 'THEO DÕI MUA'];
  function renderTop() {
    const top = DATA.rows.filter(r => BUY.includes(r.action)).sort((a, b) => BUY.indexOf(a.action) - BUY.indexOf(b.action) || b.score - a.score).slice(0, 20);
    const el = $('#top');
    if (!top.length) { el.className = 'top none'; el.innerHTML = '<b>Ưu tiên mua hôm nay:</b> chưa có mã nào đủ điều kiện. Đứng ngoài cũng là một vị thế.'; return; }
    el.className = 'top';
    el.innerHTML = '<b class="h">Ưu tiên mua hôm nay</b>' + top.map(r => `<span class="chip" data-s="${r.symbol}">${r.symbol}<small>${r.action === 'THEO DÕI MUA' ? '◐ theo dõi' : r.action.toLowerCase()}</small></span>`).join('');
    el.querySelectorAll('.chip').forEach(c => c.onclick = () => { tab = 'all'; document.querySelectorAll('#tabs button').forEach(x => x.classList.toggle('on', x.dataset.tab === 'all')); $('#q').value = c.dataset.s; render(); show(c.dataset.s); });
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
    const all = rowsFor(), CAP = 200, rows = all.slice(0, CAP);
    const empty = { tiem_nang: 'Hôm nay không có mã nào đạt điều kiện mua thuận xu hướng. Không có tín hiệu cũng là tín hiệu: đứng ngoài.', dao_chieu: 'Không có mô hình đảo chiều nào trong 5 phiên gần nhất.', co_tuc: 'Không có mã nào GDKHQ cổ tức trong 45 ngày tới.' };
    $('#list').innerHTML = rows.length ? rows.map(r => {
      const tr = TREND[r.trend];
      const tags = r.patterns.map(p => `<span class="tag ${p.valid || p.cand ? (p.dir > 0 ? 'b' : 's') : ''}" title="${p.valid ? 'Đã kiểm định có edge' : p.cand ? 'Ứng viên: edge dương ổn định nhưng mỏng' : 'Không có edge thống kê, chỉ tham khảo'}">${p.valid ? '✓ ' : p.cand ? '◐ ' : ''}${p.name.split(' (')[0]}</span>`).join('')
        + (r.dividends.length ? `<span class="tag">Cổ tức: còn ${r.dividends[0].days} ngày</span>` : '');
      return `<div class="card ${sel === r.symbol ? 'sel' : ''}" data-s="${r.symbol}">
        <div class="row"><span class="sym">${r.symbol}<small>${r.exchange}</small></span>
        <span class="px">${fmtPx(r.price)} <span class="${r.chg >= 0 ? 'up' : 'down'}">${pct(r.chg, 2)}</span></span></div>
        <div class="row"><span class="muted" style="font-size:12px">Xu hướng <span class="${tr[1]}">${tr[0]}</span> · RSI ${r.rsi.toFixed(0)}</span>
        <span class="act ${actCls(r.action)}">${r.action}</span></div>${tags}</div>`;
    }).join('') + (all.length > CAP ? `<div class="more">Đang hiện ${CAP}/${all.length} mã. Gõ mã hoặc lọc theo sàn/khuyến nghị để tìm nhanh.</div>` : '') : `<div class="muted" style="padding:16px">${empty[tab] || 'Không có mã phù hợp.'}</div>`;
    document.querySelectorAll('.card').forEach(c => c.onclick = () => show(c.dataset.s));
    if (rows.length && (!sel || !rows.find(r => r.symbol === sel)) && window.innerWidth > 900) show(rows[0].symbol);
  }

  function show(sym) {
    sel = sym;
    document.querySelectorAll('.card').forEach(c => c.classList.toggle('sel', c.dataset.s === sym));
    const r = DATA.rows.find(x => x.symbol === sym), L = r.levels, tr = TREND[r.trend];
    const buy = r.action.startsWith('MUA') || r.action === 'THEO DÕI MUA';
    $('#detail').innerHTML = `
      <div class="dhead"><div><h2>${r.symbol} <span class="muted" style="font-size:13px">${r.exchange} · phiên ${r.date.split('-').reverse().join('/')}</span></h2>
      <div class="kpis">
        <div class="kpi"><b>${fmtPx(r.price)} <span class="${r.chg >= 0 ? 'up' : 'down'}" style="font-size:13px">${pct(r.chg, 2)}</span></b><span>Giá</span></div>
        <div class="kpi"><b class="${tr[1]}">${tr[0]}</b><span>Xu hướng</span></div>
        <div class="kpi"><b>${r.rsi.toFixed(0)}</b><span>RSI 14</span></div>
        <div class="kpi"><b>${r.volRatio.toFixed(1).replace('.', ',')}x</b><span>KL / TB20</span></div>
        <div class="kpi"><b>${r.value20.toLocaleString('vi-VN')} tỷ</b><span>GTGD TB20</span></div>
        <div class="kpi"><b class="${r.ret63 >= 0 ? 'up' : 'down'}">${pct(r.ret63)}</b><span>3 tháng</span></div>
      </div></div><span class="act ${actCls(r.action)}" style="font-size:15px;padding:6px 14px">${r.action}</span></div>
      <div class="chartbar">
        <button id="bLw" class="${chartMode === 'lw' ? 'on' : ''}">Chart + tín hiệu</button>
        <button id="bTv" class="${chartMode === 'tv' ? 'on' : ''}">Chart TradingView</button>
        <a href="https://www.tradingview.com/chart/?symbol=${encodeURIComponent(r.tv)}" target="_blank" rel="noopener">Mở trên TradingView ↗</a>
        <div class="legend"><span><i style="background:#f0b429"></i>EMA20</span><span><i style="background:#4c8dff"></i>EMA50</span><span><i style="background:#c084fc"></i>EMA200</span></div>
      </div>
      <div id="chart" ${chartMode === 'tv' ? 'hidden' : ''}></div><div id="tvchart" ${chartMode === 'lw' ? 'hidden' : ''}></div>
      <ul class="reasons" id="rs"><li>Đang tải bài phân tích…</li></ul>
      ${buy ? `<div class="levels">
        <div><span>Vùng mua</span>${fmtPx(L.entry)}</div>
        <div><span>Cắt lỗ</span><b class="down">${fmtPx(L.stop)}</b></div>
        <div><span>Mục tiêu (2R)</span><b class="up">${fmtPx(L.target)}</b></div>
        <div><span>Rủi ro / lệnh</span>${L.risk_pct.toString().replace('.', ',')}%</div></div>
        <p class="muted" style="font-size:12px">Khối lượng gợi ý: số tiền chấp nhận mất ÷ (giá mua − cắt lỗ). Ví dụ chấp nhận mất 1% vốn mỗi lệnh. Nhớ T+2: không bán được ngay nếu giá đảo chiều.</p>` : ''}`;
    $('#bLw').onclick = () => { chartMode = 'lw'; show(sym); };
    $('#bTv').onclick = () => { chartMode = 'tv'; show(sym); };
    if (chartMode === 'tv') drawTV(r.tv);
    getJSON(`ohlc/${sym}.json`).then(d => {
      if (sel !== sym) return;
      $('#rs').innerHTML = (d.info ? d.info.reasons : []).map(x => `<li class="${x.t}">${x.txt}</li>`).join('');
      if (chartMode === 'lw') drawChart(sym, d);
    }).catch(e => { $('#rs').innerHTML = `<li class="warn">Không tải được dữ liệu mã này (${e.message}).</li>`; });
    if (window.innerWidth <= 900) $('#detail').scrollIntoView({ behavior: 'smooth' });
  }

  function drawChart(sym, d) {
    {
      const el = $('#chart'); if (!el) return;
      if (chart) { chart.remove(); chart = null; }
      chart = LightweightCharts.createChart(el, {
        layout: { background: { color: '#161b24' }, textColor: '#8a93a3' },
        grid: { vertLines: { color: '#1d232e' }, horzLines: { color: '#1d232e' } },
        rightPriceScale: { borderColor: '#252c38' }, timeScale: { borderColor: '#252c38' },
        crosshair: { mode: 0 }, autoSize: true,
        localization: { priceFormatter: p => fmtPx(p) },
      });
      const cs = chart.addCandlestickSeries({ upColor: '#26a69a', downColor: '#ef5350', borderVisible: false, wickUpColor: '#26a69a', wickDownColor: '#ef5350' });
      cs.setData(d.t.map((t, i) => ({ time: t, open: d.o[i], high: d.h[i], low: d.l[i], close: d.c[i] })));
      const vs = chart.addHistogramSeries({ priceScaleId: 'vol', priceFormat: { type: 'volume' }, lastValueVisible: false, priceLineVisible: false });
      chart.priceScale('vol').applyOptions({ scaleMargins: { top: 0.82, bottom: 0 } });
      vs.setData(d.t.map((t, i) => ({ time: t, value: d.v[i], color: d.c[i] >= d.o[i] ? 'rgba(38,166,154,.45)' : 'rgba(239,83,80,.45)' })));
      [['ema20', '#f0b429'], ['ema50', '#4c8dff'], ['ema200', '#c084fc']].forEach(([k, col]) => {
        const s = chart.addLineSeries({ color: col, lineWidth: 2, lastValueVisible: false, priceLineVisible: false, crosshairMarkerVisible: false });
        s.setData(d.t.map((t, i) => ({ time: t, value: d[k][i] })));
      });
      cs.setMarkers(d.markers.map(m => ({ time: m.time, position: m.dir > 0 ? 'belowBar' : 'aboveBar', color: m.dir > 0 ? '#26a69a' : '#ef5350', shape: m.dir > 0 ? 'arrowUp' : 'arrowDown', text: m.short || m.name })));
      const r = DATA.rows.find(x => x.symbol === sym);
      if (r.action.startsWith('MUA') || r.action === 'THEO DÕI MUA') {
        cs.createPriceLine({ price: r.levels.stop, color: '#ef5350', lineStyle: 2, lineWidth: 1, title: 'Cắt lỗ' });
        cs.createPriceLine({ price: r.levels.target, color: '#26a69a', lineStyle: 2, lineWidth: 1, title: 'Mục tiêu' });
      }
      chart.timeScale().setVisibleLogicalRange({ from: d.t.length - 130, to: d.t.length + 3 });
    }
  }

  function drawTV(symbol) {
    const el = $('#tvchart');
    el.innerHTML = `<iframe style="width:100%;height:100%;border:0" src="https://s.tradingview.com/widgetembed/?symbol=${encodeURIComponent(symbol)}&interval=D&theme=dark&style=1&locale=vi_VN&studies=${encodeURIComponent('["MAExp@tv-basicstudies","Volume@tv-basicstudies","RSI@tv-basicstudies"]')}&hide_side_toolbar=0&allow_symbol_change=1"></iframe>`;
  }

  function renderStats() {
    const s = DATA.meta.stats, b = s._base, live = DATA.meta.live || {};
    const keys = Object.keys(s).filter(k => !k.startsWith('_')).sort((x, y) => (s[y].edge || -9) - (s[x].edge || -9));
    const liveRows = Object.entries(live).map(([k, v]) => `<tr><td>${k}</td><td>${v.n}</td><td>${v.win.toString().replace('.', ',')}%</td><td>${pct(v.avg, 2)}</td></tr>`).join('');
    $('#page').innerHTML = `<h2>Tín hiệu nào thực sự có tác dụng?</h2>
      <p class="muted">Mỗi mô hình được kiểm tra trên toàn bộ rổ ${DATA.meta.ok} mã, dữ liệu ngày từ ${(DATA.meta.from||'').split('-').reverse().join('/')} (trung vị ${String(DATA.meta.years_median).replace('.', ',')} năm/mã; mã niêm yết sau thì ít năm hơn): nếu mua (hoặc bán) ở giá đóng cửa phiên có tín hiệu, sau ${b.fwd} phiên giá đi đúng hướng bao nhiêu phần trăm? So với "nền" là xác suất tăng/giảm của một phiên bất kỳ. Edge = lãi trung bình của tín hiệu trừ lãi trung bình của mọi phiên.</p>
      <table><thead><tr><th>Mô hình</th><th>Hướng</th><th>Số lần</th><th>Đúng hướng</th><th>Nền</th><th>Lãi TB ${b.fwd} phiên</th><th>Edge</th><th>Edge 2014-19</th><th>Edge 2020-nay</th></tr></thead><tbody>
      ${keys.map(k => { const x = s[k]; if (!x.n) return `<tr><td>${x.name}</td><td>${x.dir > 0 ? 'Tăng' : 'Giảm'}</td><td>0</td><td colspan="6" class="weak">chưa xuất hiện</td></tr>`;
        const good = x.valid;
        return `<tr class="${good || x.candidate ? '' : 'weak'}"><td>${good ? '✅ ' : x.candidate ? '◐ ' : ''}${x.name}</td><td>${x.dir > 0 ? 'Tăng' : 'Giảm'}</td><td>${x.n}</td><td class="${good ? 'good' : ''}">${(x.win * 100).toFixed(0)}%</td><td>${(x.base_win * 100).toFixed(0)}%</td><td>${pct(x.mean * 100)}</td><td>${pct(x.edge * 100)}</td>${(x.periods || [{}, {}]).map(q => `<td>${q.edge == null ? '–' : pct(q.edge * 100, 2)}</td>`).join('')}</tr>`; }).join('')}
      </tbody></table>
      <p class="muted" style="font-size:12px">✅ = app dùng mô hình này để ra khuyến nghị MUA/BÁN. ◐ = ứng viên: edge dương ở cả hai giai đoạn 2014-2019 và 2020-nay nhưng tỷ lệ thắng chưa đủ, chỉ cho nhãn THEO DÕI MUA. Điều kiện: ít nhất 30 mẫu, đúng hướng hơn nền 3 điểm % và edge > 0,5%. Lưu ý trung thực: đây là kiểm tra trong mẫu, các lần xuất hiện chồng lấn nhau và cùng một thị trường, nên con số lạc quan hơn thực tế. Chưa trừ phí, thuế, trượt giá. Dùng để loại bỏ tín hiệu vô dụng, không phải để tin tuyệt đối vào tín hiệu tốt.</p>
      <h3>Xu hướng có giúp gì không?</h3>
      <p class="muted">Lãi trung bình ${b.fwd} phiên sau, tách theo trạng thái xu hướng tại thời điểm đó.</p>
      <table><thead><tr><th>Trạng thái</th><th>Số phiên</th><th>Tỷ lệ tăng</th><th>Lãi TB</th></tr></thead><tbody>
      ${Object.values(s._trend || {}).map(t => `<tr><td>${t.name}</td><td>${t.n}</td><td>${(t.up * 100).toFixed(0)}%</td><td>${pct(t.mean * 100)}</td></tr>`).join('')}</tbody></table>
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
      <li><b>Chỉ dùng tín hiệu đã kiểm định:</b> mỗi lần chạy, app đo lại tỷ lệ đúng của từng mô hình trên dữ liệu thật. Mô hình nào không hơn ngẫu nhiên (tab Thống kê, không có ✅) vẫn được vẽ trên chart và ghi trong lý do để sếp tham khảo, nhưng KHÔNG được dùng để ra khuyến nghị.</li>
      <li><b>Khuyến nghị:</b> MUA khi có tín hiệu tăng đã kiểm định và không ngược xu hướng. THEO DÕI MUA khi chỉ có tín hiệu ứng viên (edge dương ổn định ở cả hai giai đoạn lịch sử nhưng còn mỏng). MUA KHI ĐIỀU CHỈNH nếu giá đã chạy quá xa EMA20. Đảo chiều tăng trong xu hướng giảm chỉ là THEO DÕI, trừ khi có xác nhận (vượt EMA20) thì MUA THĂM DÒ tỷ trọng nhỏ. NẮM GIỮ khi xu hướng tăng còn nguyên. CHỐT LỜI khi có tín hiệu giảm ở vùng cao. BÁN / TRÁNH MUA khi có tín hiệu giảm đã kiểm định. TRÁNH MUA khi xu hướng giảm mà chưa có tín hiệu gì.</li>
      <li><b>Bán khống:</b> cổ phiếu cơ sở ở Việt Nam gần như không bán khống được. "Bán" trong app nghĩa là thoát hàng hoặc không mua. Muốn kiếm tiền chiều giảm thì phải dùng phái sinh VN30F (rủi ro đòn bẩy cao).</li>
      <li><b>Cắt lỗ:</b> dưới đáy 10 phiên hoặc 1,5 ATR, không xa quá 3 ATR. Mục tiêu 2R.</li>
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
