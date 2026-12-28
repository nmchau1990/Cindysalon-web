# Hôm nay ăn gì – cindysalon.at/monan
Bản chạy nằm ở `/monan`, không cần build.
- `viet.txt`, `them-1.txt`, `thai-trung.txt`, `them-2.txt`, `au.txt`: công thức (4 phần). Dòng đầu: `# id | tên | phụ đề | V/T/C/E | to/man/canh/rau/khac | đạm | phút | độ cay 0-2 | ngày bắt đầu gợi ý (YYYY-MM-DD, đặt ngày mai để thực đơn hôm nay không đổi)`; `-` nguyên liệu, `=` nhóm, `1.` bước, `!` mẹo; `tc` = thìa canh, `tp` = thìa cà phê.
- `core.js`: chia định lượng, xếp thực đơn, đi chợ, tên tiếng Séc. `app.js`: giao diện.
- Gợi ý hằng ngày KHÔNG bao giờ lấy món Âu (E), chỉ lấy món tới 100 phút.
- Sửa xong: chạy `node source/monan/test.js`, tăng `?v=` trong index.html và hằng `V` trong app.js.
- Ảnh: `anh.txt` (id|tên file Wikimedia Commons) → chạy `python3 source/monan/anh.py` để tạo `monan/anh.js`. Ảnh tải thẳng từ Wikimedia, trang món ghi tác giả và giấy phép.
- `calo.js`: bảng calo/đạm theo nguyên liệu (USDA, ước tính), bữa ăn kiêng (`M`), tỷ lệ chia bữa (`SPLIT`).

## Bản 500 món
- `python3 source/monan/tao.py` tạo `monan/mon-500.txt` (372 món) từ `source/monan/mon/*.txt` và các khuôn món nhà. Đừng sửa tay `mon-500.txt`.
- `python3 source/monan/anh.py` tạo `monan/anh.js` từ `anh.txt`, `anh-500.txt`, `anh-them.txt` (dòng cuối: `=` món đúng ảnh, `~` món dùng ảnh món tương tự, trang món ghi rõ).
- Đổi dữ liệu thì tăng `V` trong `app.js` và `?v=` trong `index.html`.

## Định lượng và nguồn (24/12/2026)
- Dữ liệu vẫn ghi `tc`/`tp`; trang tự hiện gram trước, thìa sau (bảng `DENS`, `UNIT` trong `core.js`; `step()` đổi thìa trong các bước). `test.js` báo lỗi nếu còn gia vị không ra gram hoặc ghi "chút muối", "1 thìa canh…".
- `gam.py` thêm số lượng cho dòng chưa ghi lượng; `tao.py` tự gọi, món soạn tay đã chạy một lần.
- Dòng `@ tên nguồn | https://…` = nguồn đã đối chiếu, hiện ở cuối món. Chỉ ghi khi đã mở nguồn thật. Quy tắc chủ tiệm: món nước nào lấy nguồn của nước đó; phở theo kiểu Bắc.
- Số người ăn chọn ở trang Hôm nay (`opt.n`, nhớ trên máy), dùng chung cho công thức, các bước và đồ cần mua. Bánh, món đếm miếng vẫn tính theo miếng.
- Mỗi lần sửa: tăng cả `?v=` trong index.html lẫn `V` trong app.js, nếu quên `V` thì máy khách vẫn đọc công thức cũ.
- Số món bữa trưa (`opt.mt`, 1–4; 1 = một tô bún, mì, cơm) và bữa tối (`opt.m`, 1–4). 4 món = 2 mặn + canh + rau, mỗi món mặn nấu 2/3 lượng (`part()`, link món có đuôi `/2`). `core.js`: `BASE` là thực đơn gốc, `MORE` là món thêm xếp sau nên không làm đổi thực đơn gốc.
- Bản cũ: số món bữa tối (`opt.m`, 1–3) chọn ở trang Hôm nay; chưa chọn thì theo số người. 2 món = mặn + canh/rau luân phiên theo ngày. Đồ cần mua và nút gửi thực đơn chỉ lấy món đang hiện.
- Tab Gia đình / 1 người (`opt.solo`) ở Hôm nay và Đi chợ. Tab 1 người: mỗi bữa 1 món, tối đa 45 phút, lượng cho 1 người; lần đổi món lưu riêng (`ov1`, `seen1`). Khi lưu cài đặt phải dùng `own()`, không dùng `opt()`.

## Trang "Có sẵn" (nhà có gì nấu nấy)
- `core.js`: `HAVE` là các nút chọn `[mã, tên, nhóm, mẫu khớp, mẫu loại trừ]`; `needs(r)` lấy nguyên liệu chính của món; `cook(all, have)` xếp món theo số thứ còn thiếu (0, 1, 2).
- `LEFT` là thứ coi như nhà có sẵn (hành, tỏi, gừng, rau thơm). `RARE` là gia vị phải tính là "thiếu". `SWAP` là thịt thay được cho nhau.
- Thêm nguyên liệu mới: thêm một dòng vào `HAVE`. `test.js` báo lỗi nếu nút không khớp món nào.

## Tính calo theo số kg muốn giảm
- `calo.js` `need({..., kg, per})`: 1 kg ≈ 7.700 kcal; tối đa 1 kg và 1 % cân nặng mỗi tuần; sàn 1.500 kcal (nam), 1.200 kcal (nữ); BMI dưới 20 không tính giảm.

## Thêm món (28/12/2026)
- Món mới soạn trong `source/monan/mon/moi-1.txt` (dạng gọn, có thể thêm dòng `@ nguồn | link`), ngày bắt đầu gợi ý ghi ở `MOI` trong `tao.py`. Đợt sau tạo `moi-2.txt` và thêm ngày vào `MOI`.
