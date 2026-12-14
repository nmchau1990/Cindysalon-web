# Bộ quét tín hiệu cổ phiếu VN

Chạy tự động mỗi ngày làm việc bằng GitHub Actions (`.github/workflows/stock-scan.yml`),
ghi kết quả vào `stock/data/`, hiển thị ở https://cindysalon.at/stock/.

Chạy tay: `pip install pandas numpy requests && STOCK_OUT=../stock/data python run.py`
Dữ liệu: Vietcap (giá đã điều chỉnh), DNSE (dự phòng), VNDirect (cổ tức). Chỉ để tham khảo, không phải lời khuyên đầu tư.
