// Nhạc đệm hợp âm khi chơi Theo nhịp (giống Simply Piano): nốt trầm phách 1 + hợp âm nhẹ.
import type { ChordTrack } from '../content/types'
import { playTone } from './engine'

/** hợp âm → các nốt (quãng tám 3, dưới tay phải) */
export const CHORD_TONES: Record<string, number[]> = {
  C: [48, 52, 55], D: [50, 54, 57], E: [52, 56, 59], F: [53, 57, 60], G: [43, 47, 50], A: [45, 49, 52],
  Am: [45, 48, 52], Dm: [50, 53, 57], Em: [52, 55, 59], G7: [43, 47, 53], D7: [50, 54, 60],
}

export interface BackingEvent { at: number; midis: number[]; dur: number; strong: boolean }
/** lịch đệm (đơn vị phách): bass phách đầu, hợp âm các phách sau */
export function backingEvents(tr: ChordTrack, meter = 4): BackingEvent[] {
  const out: BackingEvent[] = []
  let beat = 0
  for (const c of tr) {
    const tones = CHORD_TONES[c.name]
    if (tones) {
      for (let b = 0; b < c.beats; b++) {
        const pos = beat + b
        const strong = Math.round(pos) % meter === 0 || b === 0
        out.push({ at: pos, midis: strong ? [tones[0] - 12, ...tones] : tones.slice(1), dur: 0.9, strong })
      }
    }
    beat += c.beats
  }
  return out
}
export function playBacking(e: BackingEvent, beatSec: number) {
  e.midis.forEach((m, i) => playTone(m, Math.min(1.2, beatSec * e.dur), e.strong && i === 0 ? 0.32 : 0.16, true))
}
