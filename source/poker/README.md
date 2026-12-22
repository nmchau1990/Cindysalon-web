# App poker nâng cao (cindysalon.at/poker)
Không cần build. Mã chạy nằm thẳng trong `/poker`:
- `engine.js` equity, ICM, push/fold Nash, 3-bet all-in, solver river (CFR+)
- `eq.js` bảng equity 169x169, tạo từ `source/poker/eqmatrix.c`
- `charts.js` bảng preflop, `content.js` bài học + ca khó, `worker.js` tính nền + sinh ván, `app.js` giao diện
Sửa file nào thì tăng `?v=` trong `index.html`, `worker.js` và chỗ gọi `worker.js` trong `app.js`.
