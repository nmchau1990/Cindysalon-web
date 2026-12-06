import { describe, expect, it } from 'vitest'
import { centsFromSamples, thresholdFromNoise } from './device'
import { NoteDetector } from '../audio/pitch'
import { midiToFreq } from '../audio/notes'

describe('cài đặt đàn', () => {
  it('ngưỡng micro theo tiếng ồn phòng', () => {
    expect(thresholdFromNoise(0)).toBe(0.004)
    expect(thresholdFromNoise(0.005)).toBeCloseTo(0.015)
    expect(thresholdFromNoise(1)).toBe(0.04)
  })
  it('đo độ lệch tông bằng trung vị, bỏ nốt khác', () => {
    expect(centsFromSamples([60.45, 60.44, 60.46, 60.45, 62.4, 60.47, 55])).toBe(45)
    expect(centsFromSamples([60.1, 60.2])).toBeNull()
  })
  it('đàn lệch +45 cent: chưa bù thì không nhận, bù rồi thì nhận đúng', () => {
    const SR = 44100
    const f = midiToFreq(64) * Math.pow(2, 45 / 1200)
    const frames = Array.from({ length: 6 }, (_, k) => { const b = new Float32Array(2048); for (let i = 0; i < 2048; i++) { const t = (i + k * 1024) / SR; let v = 0; for (let h = 1; h <= 5; h++) v += Math.sin(2 * Math.PI * f * h * t) / h; b[i] = 0.3 * v } return b })
    const raw = new NoteDetector()
    expect(frames.map(fr => raw.push(fr, SR)).filter(x => x !== null)).toEqual([])
    const tuned = new NoteDetector()
    tuned.setTuning(45)
    expect(frames.map(fr => tuned.push(fr, SR)).filter(x => x !== null)).toEqual([64])
  })
})
