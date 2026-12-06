// Nhận cao độ bằng thuật toán YIN (de Cheveigné & Kawahara, 2002).
// Hàm thuần, không phụ thuộc trình duyệt → test được bằng tín hiệu giả lập.
import { freqToMidiFloat } from './notes'

export interface PitchResult { freq: number; clarity: number }

/**
 * Trả về tần số cơ bản (Hz) hoặc null nếu không rõ cao độ.
 * minFreq mặc định 60 Hz (≈ B1) để khung 2048 mẫu đủ dài; maxFreq 4200 Hz (≈ C8).
 */
export function detectPitch(buf: Float32Array, sampleRate: number, minFreq = 60, maxFreq = 4200, threshold = 0.15): PitchResult | null {
  const n = buf.length
  const maxTau = Math.min(Math.floor(sampleRate / minFreq), Math.floor(n / 2))
  const minTau = Math.max(2, Math.floor(sampleRate / maxFreq))
  const W = n - maxTau
  if (W < 64) return null

  // 1) hàm hiệu d(τ)
  const d = new Float32Array(maxTau + 1)
  for (let tau = 1; tau <= maxTau; tau++) {
    let s = 0
    for (let i = 0; i < W; i++) { const x = buf[i] - buf[i + tau]; s += x * x }
    d[tau] = s
  }
  // 2) chuẩn hoá trung bình tích luỹ d'(τ)
  const cmnd = new Float32Array(maxTau + 1)
  cmnd[0] = 1
  let running = 0
  for (let tau = 1; tau <= maxTau; tau++) {
    running += d[tau]
    cmnd[tau] = running > 0 ? (d[tau] * tau) / running : 1
  }
  // 3) ngưỡng tuyệt đối: τ đầu tiên < threshold, rồi đi tới đáy cục bộ
  let tau = -1
  for (let t = minTau; t <= maxTau; t++) {
    if (cmnd[t] < threshold) {
      while (t + 1 <= maxTau && cmnd[t + 1] < cmnd[t]) t++
      tau = t
      break
    }
  }
  if (tau < 0) return null
  // 4) nội suy parabol để chính xác hơn
  let better = tau
  if (tau > 1 && tau < maxTau) {
    const a = cmnd[tau - 1], b = cmnd[tau], c = cmnd[tau + 1]
    const den = a + c - 2 * b
    if (den !== 0) better = tau + (a - c) / (2 * den)
  }
  const freq = sampleRate / better
  if (freq < minFreq || freq > maxFreq) return null
  return { freq, clarity: 1 - cmnd[tau] }
}

export function rms(buf: Float32Array): number {
  let s = 0
  for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i]
  return Math.sqrt(s / buf.length)
}

export interface DetectorOptions {
  /** mức âm lượng tối thiểu để coi là có tiếng đàn */
  minRms: number
  /** số khung liên tiếp cùng nốt trước khi báo (chống nhiễu) */
  stableFrames: number
  /** âm lượng tăng bao nhiêu lần so với khung trước thì coi là gõ phím mới (nhấn lại cùng nốt) */
  onsetRatio: number
  /** đàn nhà lệch tông bao nhiêu cent (+ = cao hơn chuẩn A4 = 440 Hz) – app tự bù */
  tuneCents?: number
}

export const DEFAULT_DETECTOR: DetectorOptions = { minRms: 0.01, stableFrames: 2, onsetRatio: 1.6 }

/**
 * Biến chuỗi khung âm thanh thành sự kiện "nốt được đánh".
 * - Báo nốt khi cao độ ổn định ≥ stableFrames khung.
 * - Cùng nốt chỉ báo lại khi có cú gõ mới (âm lượng tăng vọt) hoặc sau khi im lặng.
 */
export class NoteDetector {
  private candidate = -1
  private count = 0
  private current = -1 // nốt đang vang đã báo
  private prevRms = 0
  private armedOnset = false
  private opt: DetectorOptions
  constructor(opt: DetectorOptions = DEFAULT_DETECTOR) { this.opt = opt }

  setSensitivity(minRms: number) { this.opt = { ...this.opt, minRms } }
  setTuning(cents: number) { this.opt = { ...this.opt, tuneCents: cents } }
  /** cao độ thô của khung gần nhất (để đo độ lệch tông) */
  lastMidiFloat: number | null = null

  /** Trả về số MIDI nếu khung này sinh ra 1 nốt mới, ngược lại null. */
  push(frame: Float32Array, sampleRate: number): number | null {
    const level = rms(frame)
    const onset = this.prevRms > 0 && level > this.prevRms * this.opt.onsetRatio && level > this.opt.minRms * 2
    this.prevRms = level
    if (level < this.opt.minRms) { this.reset(); return null }
    if (onset) { this.armedOnset = true; this.count = 0 }
    const p = detectPitch(frame, sampleRate)
    if (!p || p.clarity < 0.8) { this.count = 0; this.lastMidiFloat = null; return null }
    const mf = freqToMidiFloat(p.freq) - (this.opt.tuneCents ?? 0) / 100
    this.lastMidiFloat = mf + (this.opt.tuneCents ?? 0) / 100
    const midi = Math.round(mf)
    if (Math.abs(mf - midi) > 0.4) return null // lệch quá xa nốt chuẩn
    if (midi === this.candidate) this.count++
    else { this.candidate = midi; this.count = 1 }
    if (this.count < this.opt.stableFrames) return null
    if (midi !== this.current || this.armedOnset) {
      this.current = midi
      this.armedOnset = false
      return midi
    }
    return null
  }

  reset() { this.candidate = -1; this.count = 0; this.current = -1; this.armedOnset = false }
}
