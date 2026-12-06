import { describe, expect, it } from 'vitest'
import { schedule, starsFor, TempoSession, topMistakes, WaitSession } from './scoring'
import { seq } from '../content/beginner'
import { COURSES } from '../content/courses'
import { SONGS } from '../content/songs'
import { CHORD_TONES } from '../audio/backing'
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

describe('hợp âm', () => {
  const C = { midi: 60, beats: 2, chord: [60, 64, 67] }
  it('chờ: bấm đủ 3 nốt (mọi quãng tám) trong 1,2 giây → đúng', () => {
    const s = new WaitSession([C, C])
    expect(s.push(60, 0)).toBe('partial')
    expect(s.push(76, 100)).toBe('partial') // E5 cũng được
    expect(s.push(55, 200)).toBe('correct') // G3
    expect(s.push(60, 1000)).toBe('partial')
    expect(s.push(64, 3000)).toBe('partial') // C đã quá hạn
    expect(s.push(67, 3100)).toBe('partial')
    expect(s.push(60, 3200)).toBe('correct')
    expect(s.result().accuracy).toBe(100)
  })
  it('chờ: nốt ngoài hợp âm → sai; micro báo cả hợp âm → đúng', () => {
    const s = new WaitSession([C])
    expect(s.push(62, 0)).toBe('wrong')
    expect(s.pushChord()).toBe('correct')
    expect(s.result().wrong).toBe(1)
  })
  it('theo nhịp: hợp âm tính giờ theo nốt đầu tiên', () => {
    const s = new TempoSession([C, { midi: 62, beats: 1 }], 60)
    expect(s.push(60, 20).partial).toBe(true)
    expect(s.push(64, 60).partial).toBe(true)
    const r = s.push(67, 90)
    expect(r.hit).toBe('perfect')
    expect(r.offset).toBe(20)
    expect(s.pushChord([0, 4, 7], 2000).hit).toBeNull()
  })
  it('theo nhịp: micro báo hợp âm', () => {
    const s = new TempoSession([C], 60)
    expect(s.pushChord([7, 0, 4], 100).hit).toBe('perfect')
    expect(s.result().accuracy).toBe(100)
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

describe('nội dung', () => {
  const steps = [...COURSES.flatMap(c => c.lessons.flatMap(l => l.steps)), ...SONGS.flatMap(s => [s.right, ...(s.left ? [s.left] : [])])]
  it('id bài không trùng, mỗi bài có bước luyện, đủ tiếng Việt + Séc', () => {
    const ids = new Set<string>()
    for (const c of COURSES) for (const l of c.lessons) {
      expect(ids.has(l.id), l.id).toBe(false)
      ids.add(l.id)
      expect(l.steps.some(s => s.kind !== 'info')).toBe(true)
      for (const k of ['vi', 'cs'] as const) { expect(l.title[k].length).toBeGreaterThan(0); for (const s of l.steps) expect(s.title[k].length, l.id).toBeGreaterThan(0) }
    }
  })
  it('nốt nằm trong 88 phím; hợp âm hợp lệ', () => {
    for (const s of steps) if (s.kind === 'play') s.notes.forEach(n => {
      expect(n.midi).toBeGreaterThanOrEqual(LOWEST); expect(n.midi).toBeLessThanOrEqual(HIGHEST); expect(n.beats).toBeGreaterThan(0)
      if (n.chord) { expect(n.chord.length).toBeGreaterThanOrEqual(3); expect(n.chord).toContain(n.midi) }
    })
  })
  it('nhạc đệm dài đúng bằng giai điệu, tên hợp âm có trong bảng', () => {
    for (const s of steps) if (s.kind === 'play' && s.backing) {
      const a = s.notes.reduce((x, n) => x + n.beats, 0), b = s.backing.reduce((x, c) => x + c.beats, 0)
      expect(b, s.title.vi).toBeCloseTo(a, 5)
      s.backing.forEach(c => expect(c.name === '-' || c.name in CHORD_TONES, c.name).toBe(true))
    }
  })
  it('bài hát: tổng phách chia hết cho nhịp (cho phép 1 phách đảo)', () => {
    for (const s of SONGS) {
      const total = s.right.notes.reduce((x, n) => x + n.beats, 0)
      const m = s.right.meter ?? 4
      expect([0, 1].includes(Math.round(total * 4) / 4 % m), `${s.id} ${total}`).toBe(true)
    }
  })
  it('chia đoạn tăng dần và trong phạm vi', () => {
    for (const s of steps) if (s.kind === 'play' && s.sections) {
      let prev = 0
      for (const i of s.sections) { expect(i).toBeGreaterThan(prev); expect(i).toBeLessThan(s.notes.length); prev = i }
    }
  })
  it('câu đố có đáp án hợp lệ', () => {
    for (const s of steps) if (s.kind === 'quiz') for (const q of s.questions) { expect(q.answer).toBeGreaterThanOrEqual(0); expect(q.answer).toBeLessThan(q.options.length) }
  })
})
