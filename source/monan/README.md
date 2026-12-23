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
- `python3 source/monan/anh.py` tạo `monan/anh.js` từ `anh.txt`, `anh-500.txt` (theo tên món) và `anh-nguyen-lieu.txt` (ảnh nguyên liệu chính, trang món ghi rõ là ảnh nguyên liệu).
- Đổi dữ liệu thì tăng `V` trong `app.js` và `?v=` trong `index.html`.
