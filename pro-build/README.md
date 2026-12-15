# Web thu phí (pro/)

- `pro/` được dựng tự động từ `stock/` bằng `pro-build/build.py` (đừng sửa tay trong pro/, trừ `pro/config.js`).
- Dữ liệu không nằm trong repo: workflow `pro-sync.yml` đẩy `stock/data` (đã gỡ lot/vốn riêng, bỏ coin và danh mục theo dõi) lên bucket khóa `data` của Supabase.
- Khách tạo tài khoản ở `login.html`, chủ app kích hoạt ở `admin.html` (+1/+3/+12 tháng).
- Cài lần đầu: chạy `schema.sql` trên dự án Supabase; điền URL + publishable key vào `pro/config.js`; thêm secret repo `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`; đăng ký tài khoản chủ app rồi `update profiles set is_admin=true where email=...`.
