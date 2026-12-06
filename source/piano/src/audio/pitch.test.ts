import { describe, expect, it } from 'vitest'
import { detectPitch, NoteDetector } from './pitch'
import { midiToFreq, noteName, parseNote, freqToMidiFloat } from './notes'

const SR = 44100
const N = 2048

/** Tín hiệu giống piano: hoạ âm giảm dần + hơi lệch (inharmonic) + nhiễu */
function pianoLike(freq: number, n = N, offset = 0, amp = 0.3, noise = 0.01, seed = 1): Float32Array {
  const b = new Float32Array(n)
  let s = seed
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647) - 0.5
  for (let i = 0; i < n; i++) {
    const t = (i + offset) / SR
    let v = 0
    for (let h = 1; h <= 6; h++) {
      const fh = freq * h * Math.sqrt(1 + 0.0004 * h * h)
      v += Math.sin(2 * Math.PI * fh * t) / (h * 1.3)
    }
    b[i] = amp * v + noise * rnd()
  }
  return b
}

describe('notes', () => {
  it('parse / name', () => {
    expect(parseNote('C4')).toBe(60)
    expect(parseNote('A0')).toBe(21)
    expect(parseNote('C8')).toBe(108)
    expect(parseNote('F#3')).toBe(54)
    expect(parseNote('Bb2')).toBe(46)
    expect(noteName(60, 'letter', true)).toBe('C4')
    expect(noteName(71, 'german')).toBe('H')
    expect(noteName(67, 'solfege')).toBe('Sol')
    expect(Math.round(midiToFreq(69))).toBe(440)
  })
})

describe('YIN pitch detection', () => {
  // mọi nốt từ B1 tới C7 – vùng dùng cho bài học
  for (let midi = 35; midi <= 96; midi++) {
    it(`nhận đúng ${noteName(midi, 'letter', true)}`, () => {
      const r = detectPitch(pianoLike(midiToFreq(midi)), SR)
      expect(r).not.toBeNull()
      expect(Math.round(freqToMidiFloat(r!.freq))).toBe(midi)
    })
  }
  it('im lặng / nhiễu trắng → không có cao độ', () => {
    const silence = new Float32Array(N)
    expect(detectPitch(silence, SR)).toBeNull()
    const noise = new Float32Array(N)
    let s = 7
    for (let i = 0; i < N; i++) noise[i] = ((s = (s * 16807) % 2147483647) / 2147483647) - 0.5
    const r = detectPitch(noise, SR)
    expect(r === null || r.clarity < 0.8).toBe(true)
  })
  it('đàn lệch tông nhẹ (+30 cent) vẫn nhận đúng nốt', () => {
    const f = midiToFreq(64) * Math.pow(2, 30 / 1200)
    const r = detectPitch(pianoLike(f), SR)!
    expect(Math.round(freqToMidiFloat(r.freq))).toBe(64)
  })
})

describe('NoteDetector', () => {
  const frames = (midi: number, count: number, amp = 0.3, start = 0) =>
    Array.from({ length: count }, (_, k) => pianoLike(midiToFreq(midi), N, (start + k) * 1024, amp, 0.01, k + 3))
  const run = (d: NoteDetector, fs: Float32Array[]) => fs.map(f => d.push(f, SR)).filter((x): x is number => x !== null)

  it('chuỗi C D E → báo 3 nốt, mỗi nốt 1 lần', () => {
    const d = new NoteDetector()
    const out = run(d, [...frames(60, 6), ...frames(62, 6), ...frames(64, 6)])
    expect(out).toEqual([60, 62, 64])
  })
  it('nhấn lại cùng nốt sau khoảng lặng → báo 2 lần', () => {
    const d = new NoteDetector()
    const out = run(d, [...frames(60, 5), new Float32Array(N), new Float32Array(N), ...frames(60, 5)])
    expect(out).toEqual([60, 60])
  })
  it('nhấn lại cùng nốt khi tiếng cũ còn vang (âm lượng tăng vọt) → báo 2 lần', () => {
    const d = new NoteDetector()
    const out = run(d, [...frames(67, 5, 0.3), ...frames(67, 3, 0.06), ...frames(67, 5, 0.4)])
    expect(out).toEqual([67, 67])
  })
  it('tiếng nhỏ dưới ngưỡng → bỏ qua', () => {
    const d = new NoteDetector()
    expect(run(d, frames(60, 6, 0.004))).toEqual([])
  })
})
