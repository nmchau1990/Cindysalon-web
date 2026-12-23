# Hôm nay ăn gì – cindysalon.at/monan
Bản chạy nằm ở `/monan`, không cần build.
- `viet.txt`, `thai-trung.txt`, `au.txt`: công thức (4 phần). Dòng đầu: `# id | tên | phụ đề | V/T/C/E | to/man/canh/rau/khac | đạm | phút | độ cay 0-2`; `-` nguyên liệu, `=` nhóm, `1.` bước, `!` mẹo; `tc` = thìa canh, `tp` = thìa cà phê.
- `core.js`: chia định lượng, xếp thực đơn, đi chợ, tên tiếng Séc. `app.js`: giao diện.
- Gợi ý hằng ngày KHÔNG bao giờ lấy món Âu (E), chỉ lấy món tới 100 phút.
- Sửa xong: chạy `node source/monan/test.js`, tăng `?v=` trong index.html và hằng `V` trong app.js.
