import { describe, expect, it } from 'vitest'
import { schedule, starsFor, TempoSession, topMistakes, WaitSession } from './scoring'
import { seq, BEGINNER, SONGS } from '../content/beginner'
import { HIGHEST, LOWEST } from '../audio/notes'

describe('WaitSession', () => {
  it('đánh đúng hết → 100%, 3 sao', () => {
    const s = new WaitSession(seq('C4 D4 E4'))
    expect(s.push(60)).toBe('correct')
    expect(s.push(62)).toBe('correct')
    expect(s.push(64)).toBe('correct')
    expect(s.done).toBe(true)
    expect(s.result()).toMatchObject({ accuracy: 100, stars: 3, wrong: 0 })
  })
  it('1 nốt sai trên 3 → 75%, 2 sao, ghi lỗi', () => {
    const s = new WaitSession(seq('C4 D4 E4'))
    s.push(60); s.push(65); s.push(62); s.push(64)
    const r = s.result()
    expect(r.accuracy).toBe(75)
    expect(r.stars).toBe(2)
    expect(r.mistakes).toEqual([{ expected: 62, played: 65, index: 1, kind: 'wrong' }])
  })
  it('anyOctave: C ở quãng nào cũng đúng', () => {
    const s = new WaitSession(seq('C4 C4'), true)
    expect(s.push(36)).toBe('correct')
    expect(s.push(84)).toBe('correct')
  })
  it('đã xong thì bỏ qua', () => {
    const s = new WaitSession(seq('C4'))
    s.push(60)
    expect(s.push(60)).toBe('ignored')
  })
})

describe('TempoSession', () => {
  const notes = seq('C4:1 D4:1 E4:2')
  it('lịch thời gian theo bpm', () => {
    expect(schedule(notes, 60).map(n => n.at)).toEqual([0, 1000, 2000])
  })
  it('đúng giờ → perfect; lệch 200ms → good; không đánh → missed', () => {
    const s = new TempoSession(notes, 60)
    expect(s.push(60, 30).hit).toBe('perfect')
    expect(s.push(62, 1200).hit).toBe('good')
    const r = s.result()
    expect(r).toMatchObject({ perfect: 1, good: 1, missed: 1 })
    expect(r.accuracy).toBe(Math.round(100 * (1 + 0.75) / 3))
    expect(r.mistakes.some(m => m.kind === 'late')).toBe(true)
    expect(r.mistakes.some(m => m.kind === 'missed' && m.expected === 64)).toBe(true)
  })
  it('sai nốt hoặc quá xa → wrong, bị trừ điểm', () => {
    const s = new TempoSession(notes, 60)
    expect(s.push(61, 0).hit).toBeNull()
    expect(s.push(60, 600).hit).toBeNull() // quá cửa sổ 260ms
    s.push(60, 0); s.push(62, 1000); s.push(64, 2000)
    expect(s.result().accuracy).toBe(94)
  })
  it('cùng nốt lặp lại khớp đúng thứ tự', () => {
    const s = new TempoSession(seq('C4 C4 C4'), 120)
    expect(s.push(60, 0).index).toBe(0)
    expect(s.push(60, 510).index).toBe(1)
    expect(s.push(60, 1000).index).toBe(2)
    expect(s.result().accuracy).toBe(100)
  })
  it('missedBefore đếm nốt đã trôi qua', () => {
    const s = new TempoSession(notes, 60)
    expect(s.missedBefore(1100)).toBe(1)
    expect(s.missedBefore(2300)).toBe(3)
  })
})

describe('tiện ích', () => {
  it('sao theo %', () => {
    expect([95, 90, 80, 75, 60, 50, 49].map(starsFor)).toEqual([3, 3, 2, 2, 1, 1, 0])
  })
  it('nốt hay sai nhất', () => {
    expect(topMistakes([{ expected: 62, played: 60, index: 0, kind: 'wrong' }, { expected: 62, played: 64, index: 0, kind: 'wrong' }, { expected: 67, played: -1, index: 1, kind: 'missed' }])).toEqual([62, 67])
  })
})

describe('nội dung khóa học', () => {
  it('mỗi bài có id riêng, có bước chơi, nốt nằm trong 88 phím, đủ 4 ngôn ngữ', () => {
    const ids = new Set<string>()
    for (const l of BEGINNER.lessons) {
      expect(ids.has(l.id)).toBe(false)
      ids.add(l.id)
      expect(l.steps.some(s => s.kind === 'play')).toBe(true)
      for (const s of l.steps) {
        for (const k of ['vi', 'en', 'de', 'cs'] as const) expect(s.title[k].length).toBeGreaterThan(0)
        if (s.kind === 'play') {
          expect(s.notes.length).toBeGreaterThan(0)
          s.notes.forEach(n => { expect(n.midi).toBeGreaterThanOrEqual(LOWEST); expect(n.midi).toBeLessThanOrEqual(HIGHEST); expect(n.beats).toBeGreaterThan(0) })
          if (s.tempoOnly) expect(s.bpm).toBeGreaterThan(0)
        }
      }
    }
  })
  it('bài hát: tổng phách hợp lý (bội của nửa phách)', () => {
    for (const s of SONGS) {
      const total = s.right.notes.reduce((a, n) => a + n.beats, 0)
      expect(total * 2).toBe(Math.round(total * 2))
      expect(s.right.bpm).toBeGreaterThan(0)
    }
  })
})
