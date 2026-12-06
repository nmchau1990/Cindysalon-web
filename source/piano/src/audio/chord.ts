// Nhận hợp âm qua micro bằng "chroma" (năng lượng 12 cao độ Đô…Si). Hàm thuần → test bằng tín hiệu giả lập.
// Ý tưởng giống các app lớn: không cần biết chính xác từng phím, chỉ cần các tên nốt của hợp âm cùng vang.

/** FFT radix-2 tại chỗ (re, im có độ dài lũy thừa của 2) */
export function fft(re: Float32Array, im: Float32Array) {
  const n = re.length
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1
    for (; j & bit; bit >>= 1) j ^= bit
    j ^= bit
    if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]] }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = (-2 * Math.PI) / len
    const wr = Math.cos(ang), wi = Math.sin(ang)
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0
      for (let k = 0; k < len / 2; k++) {
        const a = i + k, b = a + len / 2
        const tr = re[b] * cr - im[b] * ci, ti = re[b] * ci + im[b] * cr
        re[b] = re[a] - tr; im[b] = im[a] - ti
        re[a] += tr; im[a] += ti
        const ncr = cr * wr - ci * wi
        ci = cr * wi + ci * wr
        cr = ncr
      }
    }
  }
}

/** Chroma 12 chiều (C=0 … B=11), chuẩn hoá max = 1. Chỉ lấy 90–1100 Hz (vùng nốt cơ bản, bớt hoạ âm). */
export function chroma(buf: Float32Array, sampleRate: number): Float32Array {
  let n = 1
  while (n * 2 <= buf.length) n *= 2
  const re = new Float32Array(n), im = new Float32Array(n)
  for (let i = 0; i < n; i++) re[i] = buf[i] * (0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (n - 1)))
  fft(re, im)
  const out = new Float32Array(12)
  const binHz = sampleRate / n
  // tìm đỉnh phổ để chống "rò" sang ô lân cận
  for (let k = 2; k < n / 2 - 1; k++) {
    const f = k * binHz
    if (f < 90 || f > 1100) continue
    const m = Math.hypot(re[k], im[k])
    const ml = Math.hypot(re[k - 1], im[k - 1]), mr = Math.hypot(re[k + 1], im[k + 1])
    if (m < ml || m < mr) continue
    const midi = 69 + 12 * Math.log2(f / 440)
    const p = ((Math.round(midi) % 12) + 12) % 12
    if (Math.abs(midi - Math.round(midi)) > 0.45) continue
    // nốt trầm yếu hơn trên micro điện thoại → bù nhẹ
    out[p] += m * (f < 200 ? 1.5 : 1)
  }
  let max = 0
  for (let i = 0; i < 12; i++) max = Math.max(max, out[i])
  if (max > 0) for (let i = 0; i < 12; i++) out[i] /= max
  return out
}

export interface ChordName { root: number; quality: 'maj' | 'min' }
export const triad = (c: ChordName) => [c.root, (c.root + (c.quality === 'maj' ? 4 : 3)) % 12, (c.root + 7) % 12]

/** Kiểm tra hợp âm mong đợi (danh sách cao độ 0–11) có đang vang không */
export function chordPresent(ch: Float32Array, pcs: number[], minEach = 0.3): boolean {
  const set = new Set(pcs.map(p => ((p % 12) + 12) % 12))
  for (const p of set) if (ch[p] < minEach) return false
  // năng lượng ngoài hợp âm không được lấn át
  let inE = 0, outE = 0
  for (let i = 0; i < 12; i++) (set.has(i) ? (inE += ch[i]) : (outE += ch[i]))
  return inE >= outE * 1.2
}

/** Đoán hợp âm trưởng/thứ gần nhất (để báo "bạn đang bấm hợp âm …") */
export function bestTriad(ch: Float32Array): { chord: ChordName; score: number } {
  let best: ChordName = { root: 0, quality: 'maj' }, bestS = -1
  for (let r = 0; r < 12; r++) for (const q of ['maj', 'min'] as const) {
    const t = triad({ root: r, quality: q })
    let s = 0
    for (let i = 0; i < 12; i++) s += t.includes(i) ? ch[i] : -0.5 * ch[i]
    if (s > bestS) { bestS = s; best = { root: r, quality: q } }
  }
  return { chord: best, score: bestS }
}

/** Phát hiện cú bấm hợp âm từ chuỗi khung micro: báo khi hợp âm ổn định ≥ 2 khung, sau 1 cú gõ (âm lượng tăng). */
export class ChordWatcher {
  private hits = 0
  private fired = false
  private prev = 0
  private target: number[] | null = null
  setTarget(pcs: number[] | null) { this.target = pcs; this.hits = 0; this.fired = false }
  push(buf: Float32Array, sampleRate: number, level: number, minLevel: number): boolean {
    if (!this.target) return false
    const onset = level > this.prev * 1.5 && level > minLevel * 2
    this.prev = level
    if (level < minLevel) { this.hits = 0; this.fired = false; return false }
    if (onset) this.fired = false
    if (this.fired) return false
    if (chordPresent(chroma(buf, sampleRate), this.target)) this.hits++
    else this.hits = 0
    if (this.hits >= 2) { this.fired = true; this.hits = 0; return true }
    return false
  }
}
