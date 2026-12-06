import { describe, expect, it } from 'vitest'
import { bestTriad, chordPresent, chroma, ChordWatcher } from './chord'
import { midiToFreq, parseNote } from './notes'

const SR = 48000
function pianoNotes(midis: number[], n = 8192, amp = 0.25, offset = 0): Float32Array {
  const b = new Float32Array(n)
  let s = 11
  for (let i = 0; i < n; i++) {
    const t = (i + offset) / SR
    let v = 0
    for (const m of midis) {
      const f = midiToFreq(m)
      for (let h = 1; h <= 6; h++) v += Math.sin(2 * Math.PI * f * h * Math.sqrt(1 + 0.0004 * h * h) * t + m) / (h * 1.3)
    }
    b[i] = amp * v / midis.length + 0.01 * (((s = (s * 16807) % 2147483647) / 2147483647) - 0.5)
  }
  return b
}
const N = (s: string) => s.split(' ').map(parseNote)
const PC = { C: [0, 4, 7], F: [5, 9, 0], G: [7, 11, 2], Am: [9, 0, 4], Dm: [2, 5, 9], Em: [4, 7, 11], G7: [7, 11, 2] }

describe('chroma chord detection', () => {
  const cases: [string, string, keyof typeof PC][] = [
    ['C4 E4 G4', 'C', 'C'], ['E4 G4 C5', 'C (đảo 1)', 'C'], ['C3 E4 G4', 'C trầm', 'C'],
    ['F3 A3 C4', 'F', 'F'], ['C4 F4 A4', 'F (đảo 2)', 'F'], ['G3 B3 D4', 'G', 'G'], ['B3 D4 G4', 'G (đảo 1)', 'G'],
    ['A3 C4 E4', 'Am', 'Am'], ['D4 F4 A4', 'Dm', 'Dm'], ['E4 G4 B4', 'Em', 'Em'],
  ]
  for (const [notes, label, want] of cases) {
    it(`nhận ${label}: ${notes}`, () => {
      const ch = chroma(pianoNotes(N(notes)), SR)
      expect(chordPresent(ch, PC[want])).toBe(true)
      // không nhầm sang hợp âm khác
      for (const [k, v] of Object.entries(PC)) if (k !== want && k !== 'G7' && !(want === 'G' && k === 'G7')) {
        const overlap = v.filter(p => PC[want].includes(p)).length
        if (overlap < 3) expect(chordPresent(ch, v), `${notes} ≠ ${k}`).toBe(false)
      }
    })
  }
  it('1 nốt đơn không bị tính là hợp âm', () => {
    for (const n of ['C4', 'G4', 'E4', 'A3']) {
      const ch = chroma(pianoNotes(N(n)), SR)
      expect(chordPresent(ch, PC.C)).toBe(false)
      expect(chordPresent(ch, PC.Am)).toBe(false)
    }
  })
  it('thiếu 1 nốt của hợp âm → chưa đạt', () => {
    expect(chordPresent(chroma(pianoNotes(N('C4 E4')), SR), PC.C)).toBe(false)
    expect(chordPresent(chroma(pianoNotes(N('G3 D4')), SR), PC.G)).toBe(false)
  })
  it('đoán đúng tên hợp âm', () => {
    expect(bestTriad(chroma(pianoNotes(N('A3 C4 E4')), SR)).chord).toEqual({ root: 9, quality: 'min' })
    expect(bestTriad(chroma(pianoNotes(N('G3 B3 D4')), SR)).chord).toEqual({ root: 7, quality: 'maj' })
  })
  it('ChordWatcher báo 1 lần mỗi cú bấm', () => {
    const w = new ChordWatcher()
    w.setTarget(PC.C)
    const frames = [0, 1, 2, 3].map(k => pianoNotes(N('C4 E4 G4'), 4096, 0.25, k * 2048))
    const out = frames.map((f, i) => w.push(f, SR, i === 0 ? 0.1 : 0.09, 0.01))
    expect(out.filter(Boolean).length).toBe(1)
  })
})
