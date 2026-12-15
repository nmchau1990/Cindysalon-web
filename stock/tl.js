// Tín hiệu phụ "phá trendline khi hệ H4 có lệnh cùng chiều" — dùng chung cho ftmo.html (BTC) và xau.html (vàng).
window.TLH4 = {
  box(el, T, o) {
    // o: {asset, f (định dạng giá), cz (giờ Séc), track, riskTxt, lot(dist, est) -> chuỗi}
    if (!T) { el.style.display = 'none'; return; }
    const f = o.f, cz = o.cz, sd = s => s > 0 ? 'MUA' : 'BÁN', cl = s => s > 0 ? 'up' : 'dn', dz = x => String(x).replace('.', ',');
    let now = '';
    for (const r of T.open) {
      if (r.status === 'cho_vao') now += `<p style="margin:6px 0;font-size:15px"><b class="${cl(r.side)}">${sd(r.side)} Ở GIÁ MỞ NẾN NÀY</b> (~${f(r.est)}). Cắt lỗ ${r.side > 0 ? 'dưới' : 'trên'} ${f(r.dist)}, chốt lời ${r.side > 0 ? 'trên' : 'dưới'} ${f(2 * r.dist)} (2R). ${o.lot(r.dist, r.est)}</p>`;
      else {
        const old = r.t_in < o.track;
        now += `<p style="margin:6px 0;font-size:15px"><b class="${cl(r.side)}">ĐANG CÓ LỆNH ${sd(r.side)}</b> vào ${cz(r.t_in)} giá ${f(r.entry)}, cắt lỗ ${f(r.sl)}, chốt lời ${f(r.tp)}, đóng muộn nhất ${cz(r.due)} (tạm tính ${dz(r.R.toFixed(1))}R).${old ? ' Lệnh này có trước khi sếp theo dõi: đừng vào đuổi.' : ''}</p>`;
      }
    }
    if (!now) now = `<p style="margin:6px 0">Chưa có: không làm gì. Tín hiệu chỉ xuất hiện khi hệ H4 đang có lệnh.</p>`;
    const st = T.stats.n ? `Trong dữ liệu trang đang tải (từ ${T.stats.since}): ${T.stats.n} lệnh, thắng ${T.stats.win}%, ${dz(T.stats.avgR)}R/lệnh.` : '';
    const rows = T.open.filter(r => r.status === 'mo').concat(T.trades.slice().reverse()).map(r => `<tr><td class="${cl(r.side)}">${sd(r.side)}</td><td>${cz(r.t_in)}</td><td>${f(r.entry)}</td><td>${f(r.sl)}</td><td>${f(r.tp)}</td><td>${r.t_out ? cz(r.t_out) : 'đang mở'}</td><td>${r.why === 'TP' ? 'chốt lời' : r.why === 'SL' ? 'cắt lỗ' : (r.why || '')}</td><td class="${(r.R || 0) > 0 ? 'up' : 'dn'}">${r.R != null ? dz(r.R.toFixed(2)) : ''}</td></tr>`).join('');
    el.innerHTML = `<h3 class="sec" style="margin-top:0">Tín hiệu phụ: phá trendline cùng chiều lệnh H4</h3>${now}
      <p class="note" style="color:var(--text)"><b>Nói thẳng:</b> đây là lệnh <b>nhồi thêm</b> vào lệnh H4 đang mở cùng chiều. Thị trường quay đầu thì cả hai cùng thua, nên chia rủi ro: ${o.riskTxt}. Kiểm định sau phí: ${o.test}. Hôm nay đã thử nhiều biến thể nên kỳ vọng thật có thể thấp hơn.</p>
      <p class="note" style="margin:0">${st}</p>
      <details class="more" style="margin-top:8px"><summary>Quy tắc và các lệnh</summary>
      <ol class="note" style="color:var(--text)">
        <li><b>Trendline</b> tự vẽ: nối 2 đỉnh xoay chiều liền nhau, đỉnh sau thấp hơn (nhịp chỉnh), cách nhau tối đa 60 nến H4. Đỉnh xoay chiều = cao nhất trong 5 nến mỗi bên, chỉ dùng sau khi đủ 5 nến xác nhận. Chiều bán: nối 2 đáy, đáy sau cao hơn.</li>
        <li><b>MUA</b> khi nến H4 đóng vượt lên đường (trong 40 nến), nến ngày hôm trước trên EMA50 dốc lên, và <b>hệ H4 phá kênh đang có lệnh MUA</b>. BÁN đối xứng.</li>
        <li>Vào giá mở nến sau. Cắt lỗ 1,5 ATR14, chốt lời 2R, quá 10 ngày chưa chạm thì đóng theo giá.</li>
      </ol>
      <div class="tscroll"><table><thead><tr><th>Chiều</th><th>Vào (giờ Séc)</th><th>Giá vào</th><th>Cắt lỗ</th><th>Chốt lời</th><th>Ra</th><th>Kết quả</th><th>R</th></tr></thead><tbody>${rows || '<tr><td colspan="8" class="note">Chưa có lệnh trong dữ liệu đang hiển thị.</td></tr>'}</tbody></table></div></details>`;
    el.style.display = '';
  },
  draw(ch, cs, T, B) {
    // vẽ trendline + giá vào/SL/TP cho lệnh đang mở hoặc chờ vào; trả về markers để trang gộp
    const mk = []; if (!T) return mk;
    const ts = s => Date.parse(s.replace(' ', 'T') + 'Z') / 1000;
    for (const r of T.open) {
      const a = ts(r.t_a), sg = ts(r.t_sig); if (a < B.t[0]) continue;
      const s = ch.addLineSeries({ color: '#3b82f6', lineWidth: 2, priceLineVisible: false, lastValueVisible: false });
      s.setData([{ time: a, value: r.va }, { time: sg, value: r.vs }]);
      mk.push({ time: sg, position: r.side > 0 ? 'belowBar' : 'aboveBar', color: '#3b82f6', shape: r.side > 0 ? 'arrowUp' : 'arrowDown', text: 'TL' });
      if (r.entry != null) {
        cs.createPriceLine({ price: r.entry, color: '#3b82f6', lineWidth: 1, lineStyle: 0, title: 'TL vào' });
        cs.createPriceLine({ price: r.sl, color: '#f6465d', lineWidth: 1, lineStyle: 3, title: 'TL SL' });
        cs.createPriceLine({ price: r.tp, color: '#0ecb81', lineWidth: 1, lineStyle: 3, title: 'TL TP' });
      }
    }
    for (const r of T.trades) { const sg = ts(r.t_sig); if (sg >= B.t[0]) mk.push({ time: sg, position: r.side > 0 ? 'belowBar' : 'aboveBar', color: '#3b82f6', shape: r.side > 0 ? 'arrowUp' : 'arrowDown', text: 'TL' }); }
    return mk;
  }
};
