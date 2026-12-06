// Chấm điểm thuần (không phụ thuộc giao diện) → test được.
import type { NoteItem } from '../content/types'
import { pc } from '../audio/notes'

export interface Mistake { expected: number; played: number; index: number; kind: 'wrong' | 'missed' | 'early' | 'late' }

export interface StepResult {
  accuracy: number // 0..100
  stars: 0 | 1 | 2 | 3
  correct: number
  wrong: number
  perfect?: number
  good?: number
  missed?: number
  mistakes: Mistake[]
}

export const starsFor = (acc: number): 0 | 1 | 2 | 3 => (acc >= 90 ? 3 : acc >= 75 ? 2 : acc >= 50 ? 1 : 0)
export const matches = (expected: number, played: number, anyOctave = false) =>
  anyOctave ? pc(expected) === pc(played) : expected === played
/** các cao độ (0–11) của hợp âm */
export const chordPcs = (n: NoteItem) => [...new Set((n.chord ?? []).map(pc))]
/** khoảng thời gian tối đa giữa các nốt của 1 hợp âm khi bấm từng phím (màn hình/MIDI) */
export const CHORD_WINDOW_MS = 1200

// ---------- Chế độ Chờ nốt đúng ----------
export class WaitSession {
  index = 0
  wrong = 0
  mistakes: Mistake[] = []
  notes: NoteItem[]
  private anyOctave: boolean
  constructor(notes: NoteItem[], anyOctave = false) { this.notes = notes; this.anyOctave = anyOctave }
  get done() { return this.index >= this.notes.length }
  get expected() { return this.notes[this.index]?.midi }
  private got = new Map<number, number>() // cao độ → thời điểm (cho hợp âm)
  /** trả 'correct' | 'partial' (đúng 1 nốt của hợp âm) | 'wrong' | 'ignored' (đã xong) */
  push(midi: number, t = 0): 'correct' | 'partial' | 'wrong' | 'ignored' {
    if (this.done) return 'ignored'
    const item = this.notes[this.index]
    const exp = item.midi
    if (item.chord) {
      const pcs = chordPcs(item)
      if (pcs.includes(pc(midi))) {
        for (const [k, at] of this.got) if (t - at > CHORD_WINDOW_MS) this.got.delete(k)
        this.got.set(pc(midi), t)
        if (pcs.every(p => this.got.has(p))) { this.got.clear(); this.index++; return 'correct' }
        return 'partial'
      }
      this.got.clear()
      this.wrong++
      this.mistakes.push({ expected: exp, played: midi, index: this.index, kind: 'wrong' })
      return 'wrong'
    }
    if (matches(exp, midi, this.anyOctave)) { this.index++; return 'correct' }
    this.wrong++
    this.mistakes.push({ expected: exp, played: midi, index: this.index, kind: 'wrong' })
    return 'wrong'
  }
  /** micro nhận cả hợp âm đang chờ */
  pushChord(): 'correct' | 'ignored' {
    if (this.done || !this.notes[this.index].chord) return 'ignored'
    this.got.clear(); this.index++; return 'correct'
  }
  result(): StepResult {
    const n = this.notes.length
    // mỗi nốt sai trừ điểm, nhưng sai nhiều lần cùng 1 chỗ không làm âm điểm
    const acc = n === 0 ? 100 : Math.round((100 * n) / (n + this.wrong))
    return { accuracy: acc, stars: starsFor(acc), correct: n, wrong: this.wrong, mistakes: this.mistakes }
  }
}

// ---------- Chế độ Theo nhịp ----------
export const PERFECT_MS = 120
export const GOOD_MS = 260

export interface TimedNote extends NoteItem { at: number /* ms kể từ phách 1 */ }
export function schedule(notes: NoteItem[], bpm: number): TimedNote[] {
  const beat = 60000 / bpm
  let t = 0
  return notes.map(n => { const r = { ...n, at: t }; t += n.beats * beat; return r })
}
export const totalMs = (notes: NoteItem[], bpm: number) => notes.reduce((s, n) => s + n.beats, 0) * (60000 / bpm)

export type Hit = 'perfect' | 'good'
export class TempoSession {
  timed: TimedNote[]
  hits: (Hit | null)[]
  offsets: (number | null)[]
  wrong = 0
  mistakes: Mistake[] = []
  notes: NoteItem[]
  bpm: number
  private anyOctave: boolean
  constructor(notes: NoteItem[], bpm: number, anyOctave = false) {
    this.notes = notes; this.bpm = bpm; this.anyOctave = anyOctave
    this.timed = schedule(notes, bpm)
    this.hits = notes.map(() => null)
    this.offsets = notes.map(() => null)
  }
  private partial = new Map<number, { pcs: Set<number>; first: number }>()
  private fits(i: number, midi: number) {
    const n = this.timed[i]
    return n.chord ? chordPcs(n).includes(pc(midi)) : matches(n.midi, midi, this.anyOctave)
  }
  /** t = ms kể từ phách 1 (đã trừ độ trễ micro). partial = đúng 1 nốt của hợp âm, chờ đủ */
  push(midi: number, t: number): { index: number; hit: Hit | null; offset: number; partial?: boolean } {
    // tìm nốt chưa đánh gần nhất trong cửa sổ GOOD
    let best = -1, bestD = Infinity
    for (let i = 0; i < this.timed.length; i++) {
      if (this.hits[i]) continue
      const d = t - this.timed[i].at
      const win = this.timed[i].chord ? GOOD_MS + 150 : GOOD_MS
      if (Math.abs(d) <= win && Math.abs(d) < Math.abs(bestD) && this.fits(i, midi)) { best = i; bestD = d }
    }
    if (best >= 0 && this.timed[best].chord) {
      const pcs = chordPcs(this.timed[best])
      const p = this.partial.get(best) ?? { pcs: new Set<number>(), first: bestD }
      p.pcs.add(pc(midi))
      this.partial.set(best, p)
      if (!pcs.every(x => p.pcs.has(x))) return { index: best, hit: null, offset: 0, partial: true }
      bestD = p.first
    }
    if (best >= 0) {
      const hit: Hit = Math.abs(bestD) <= PERFECT_MS ? 'perfect' : 'good'
      this.hits[best] = hit
      this.offsets[best] = Math.round(bestD)
      if (hit === 'good') this.mistakes.push({ expected: this.timed[best].midi, played: midi, index: best, kind: bestD < 0 ? 'early' : 'late' })
      return { index: best, hit, offset: Math.round(bestD) }
    }
    this.wrong++
    const near = this.nearestIndex(t)
    this.mistakes.push({ expected: this.timed[near]?.midi ?? -1, played: midi, index: near, kind: 'wrong' })
    return { index: near, hit: null, offset: 0 }
  }
  /** micro nhận đủ hợp âm (pcs) tại thời điểm t */
  pushChord(pcs: number[], t: number): { index: number; hit: Hit | null; offset: number } {
    for (let i = 0; i < this.timed.length; i++) {
      const n = this.timed[i]
      if (this.hits[i] || !n.chord) continue
      const d = t - n.at
      const want = chordPcs(n)
      if (Math.abs(d) <= GOOD_MS + 150 && want.length === pcs.length && want.every(x => pcs.includes(x))) {
        const hit: Hit = Math.abs(d) <= PERFECT_MS + 60 ? 'perfect' : 'good'
        this.hits[i] = hit
        this.offsets[i] = Math.round(d)
        return { index: i, hit, offset: Math.round(d) }
      }
    }
    return { index: -1, hit: null, offset: 0 }
  }
  nearestIndex(t: number) {
    let best = 0, bestD = Infinity
    this.timed.forEach((n, i) => { const d = Math.abs(t - n.at); if (d < bestD) { bestD = d; best = i } })
    return best
  }
  /** nốt đã quá cửa sổ mà chưa đánh = bỏ lỡ */
  missedBefore(t: number) {
    return this.timed.filter((n, i) => !this.hits[i] && t - n.at > GOOD_MS).length
  }
  result(): StepResult {
    const n = this.timed.length
    const perfect = this.hits.filter(h => h === 'perfect').length
    const good = this.hits.filter(h => h === 'good').length
    const missed = n - perfect - good
    this.timed.forEach((tn, i) => { if (!this.hits[i]) this.mistakes.push({ expected: tn.midi, played: -1, index: i, kind: 'missed' }) })
    const raw = (perfect + 0.75 * good) / Math.max(1, n)
    const penalty = Math.min(0.3, this.wrong * 0.03) // mỗi nốt thừa/sai trừ 3%, tối đa 30%
    const acc = Math.max(0, Math.round(100 * (raw - penalty)))
    return { accuracy: acc, stars: starsFor(acc), correct: perfect + good, wrong: this.wrong, perfect, good, missed, mistakes: this.mistakes }
  }
}

/** Nốt hay sai nhất (để gợi ý ôn & cho thầy AI sau này) */
export function topMistakes(ms: Mistake[], k = 3): number[] {
  const c = new Map<number, number>()
  ms.forEach(m => { if (m.expected >= 0) c.set(m.expected, (c.get(m.expected) ?? 0) + 1) })
  return [...c.entries()].sort((a, b) => b[1] - a[1]).slice(0, k).map(e => e[0])
}
