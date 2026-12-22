# App poker nâng cao (cindysalon.at/poker)
Không cần build. Mã chạy nằm thẳng trong `/poker`:
- `engine.js` equity, ICM, push/fold Nash, 3-bet all-in, solver river (CFR+)
- `eq.js` bảng equity 169x169, tạo từ `source/poker/eqmatrix.c`
- `charts.js` bảng preflop, `content.js` bài học + ca khó, `worker.js` tính nền + sinh ván, `app.js` giao diện
Sửa file nào thì tăng `?v=` trong `index.html`, `worker.js` và chỗ gọi `worker.js` trong `app.js`.

## Thêm bài mới hằng tuần
- Bài học: thêm vào CUỐI phần mtt hoặc cash trong mảng L của `content.js`, id mới (mt12, ca11…), kèm `n:'YYYY-MM-DD'` để hiện nhãn "Mới".
- Ca khó: chỉ thêm vào CUỐI mảng S, không chèn, không đổi thứ tự (tiến độ lưu theo số thứ tự). Cũng có `n`.
- Mọi con số phải tính lại bằng `engine.js` (cần nạp `eq.js` trước). Tăng `content.js?v=` trong index.html.
- Kiểm tra: `node source/poker/test/content.test.js`, `node source/poker/test/play.test.js`, và chạy `python3 -m http.server 8123` ở gốc repo rồi `python3 source/poker/test/e2e.py light`.
- Bài mới hợp giai đoạn nào của giải (level thấp, level cao, bubble, ITM, chung kết, heads-up) thì thêm id vào `L`, số thứ tự ca khó vào `S` của mảng ST trong `content.js`.

## Phòng tập của bot (source/poker/lab)
- `node tune.js <vòng 3|4|5> <giây> <bảng.json> <ra.json>`: thử đổi cách chơi của Reg giỏi, chỉ giữ thay đổi làm người khai thác kiếm ít hơn; có mẫu kiểm tra riêng.
- `node duel.js ../../../poker/play.js <kiểu> <số vòng nhìn trước> <số ván> <seed> [bảng.json]`: đo lãi mỗi ván và so với dự đoán của huấn luyện viên.
- 22.12.2026: lãi trước Reg giảm 2,35 → 2,01 bb/ván (12.000 ván mỗi bên, ±0,2). Dự đoán 1,04 → 1,72 so với thực tế 2,01 khi nhìn trước 1 vòng.
