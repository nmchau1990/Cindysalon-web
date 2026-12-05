// Liên hệ chủ app để xin thêm bé / mở khóa ôn thi và lớp 6–9 (hiện trong app)
export const CONTACT = {
  email: 'cindysalonbeauty@gmail.com',
  phone: '+420 732 578 888',
}

// Thu phí bằng chuyển khoản QR Platba. Để trống iban → app không hiện phần thanh toán.
// Giá 0 → mục đó không hiện mã QR (chỉ gửi yêu cầu, sếp tự duyệt).
export const PAYMENT = {
  iban: '', // ví dụ 'CZ6508000000192000145399'
  accountLabel: '', // số tài khoản dạng Séc để hiện cho phụ huynh, ví dụ '19-2000145399/0800'
  accountName: '', // tên chủ tài khoản
  prices: { student: 0, exam: 0, upper: 0, adult: 0, ai: 0 }, // Kč, ví dụ { student: 290, exam: 490, upper: 390 }
  period: 'một lần', // ví dụ 'một năm học'
}

// Mã gia đình dạng số (variabilní symbol) để sếp đối chiếu tiền chuyển khoản
export const familyVS = (familyId: string) => String(parseInt(familyId.replace(/-/g, '').slice(0, 8), 16) % 100000000).padStart(8, '0')
// Chuỗi QR Platba (chuẩn SPD của các ngân hàng Séc)
export const spd = (amount: number, vs: string, msg: string) =>
  `SPD*1.0*ACC:${PAYMENT.iban.replace(/\s/g, '')}*AM:${amount.toFixed(2)}*CC:CZK*X-VS:${vs}*MSG:${msg.normalize('NFD').replace(/[̀-ͯ*]/g, '').toUpperCase().slice(0, 60)}`
