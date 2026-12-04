// Công cụ sinh số ngẫu nhiên và chuẩn hoá đáp án.
export const int = (rnd: () => number, min: number, max: number) =>
  Math.floor(rnd() * (max - min + 1)) + min

export const pick = <T,>(rnd: () => number, arr: T[]): T => arr[Math.floor(rnd() * arr.length)]

export const shuffle = <T,>(rnd: () => number, arr: T[]): T[] => {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Sinh số ngẫu nhiên có hạt giống (để test lặp lại được)
export const seeded = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296
  return seed / 4294967296
}

// Số theo kiểu Séc: 12 345 (khoảng trắng hàng nghìn), dấu phẩy thập phân
export const fmt = (n: number) =>
  String(n).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

// Chuẩn hoá: bỏ khoảng trắng, đổi dấu chấm thành phẩy, bỏ số 0 thừa ở đầu
export const norm = (s: string) =>
  s.trim().toLowerCase().replace(/\s| /g, '').replace(/[−–]/g, '-').replace('.', ',').replace(/^0+(?=\d)/, '')

// Giá trị số của chuỗi đã chuẩn hoá ('2,50' → 2.5); không phải số → null
const numVal = (t: string) => (/^-?\d+(,\d+)?$/.test(t) ? parseFloat(t.replace(',', '.')) : null)
const fracVal = (t: string) => {
  const m = t.match(/^(-?\d+)\/(\d+)$/)
  return m ? (+m[2] ? +m[1] / +m[2] : null) : numVal(t)
}
const eq = (p: number | null, q: number | null) => p !== null && q !== null && Math.abs(p - q) < 1e-9

// Đúng nếu giống hệt sau chuẩn hoá, hoặc cùng giá trị số (2,50 = 2,5)
export const same = (given: string, answer: string) => {
  const x = norm(given), y = norm(answer)
  return x === y || eq(numVal(x), numVal(y))
}

// Ô nhập đúng nếu khớp đáp án chính hoặc cách ghi khác (alt). Bé lỡ gõ cả đơn vị (300 cm) vẫn tính.
export const fieldOk = (f: { answer: string; alt?: string[]; suffix?: string; equiv?: boolean }, given: string) => {
  let g = norm(given).replace(/[.,]$/, '') // '3.' (cách 3.) vẫn tính là 3
  const s = f.suffix ? norm(f.suffix) : ''
  if (s && g.length > s.length && g.endsWith(s)) g = g.slice(0, -s.length)
  if (same(g, f.answer) || (f.alt ?? []).some((a) => same(g, a))) return true
  return !!f.equiv && eq(fracVal(g), fracVal(norm(f.answer)))
}


// Tạo các lựa chọn sai hợp lý quanh đáp án đúng
export const numChoices = (rnd: () => number, ans: number, spread = 3, n = 4) => {
  const set = new Set<number>([ans])
  let guard = 0
  while (set.size < n && guard++ < 100) {
    const d = int(rnd, -spread, spread)
    if (d !== 0 && ans + d >= 0) set.add(ans + d)
  }
  return shuffle(rnd, [...set].map(String))
}

// Ngữ pháp số nhiều tiếng Séc: 1 jablko, 2–4 jablka, 5+ jablek
export const pl = (n: number, f: [string, string, string]) => (n === 1 ? f[0] : n >= 2 && n <= 4 ? f[1] : f[2])
export const je = (n: number) => (n >= 2 && n <= 4 ? 'jsou' : 'je')
