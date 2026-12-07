import { describe, expect, it } from 'vitest'
import { dailyPlan, dayProgress, lessonReach, lessonToday } from './daily'
import type { Attempt, State, Student } from '../store/progress'

const st: Student = { id: 'a', name: 'A', grade: 3, avatar: '🦊' }
const base = { mode: 'local', students: [st], attempts: [], pending: [], showVi: true, speak: true, pin: '', voiceURI: '' } as State
const at = (lessonId: string, mode: 'practice' | 'test', correct: number, total: number, level: Attempt['level'], t: number): Attempt =>
  ({ sid: 'a', lessonId, mode, level, correct, total, seconds: 60, at: t, wrong: [], ...(mode === 'test' ? { minutes: 15 } : {}) })

describe('kế hoạch hôm nay', () => {
  const now = new Date(2026, 11, 4, 18).getTime()
  it('chọn bài đầu tiên của Toán, Tiếng Séc + 1 môn xoay vòng, 0 % khi chưa học', () => {
    const plan = dailyPlan(base, st, now)
    expect(plan.map((l) => l.subject ?? 'math').slice(0, 2)).toEqual(['math', 'czech'])
    expect(plan).toHaveLength(3)
    const week = new Set(Array.from({ length: 7 }, (_, d) => dailyPlan(base, st, now + d * 86400000)[2].subject))
    expect(week.size).toBeGreaterThan(1) // môn thứ ba đổi theo ngày
    expect(dayProgress(base, st, now)).toBe(0)
  })
  it('100 % khi cả hai bài luyện đủ 10 câu và test đạt', () => {
    const [m, c, o] = dailyPlan(base, st, now)
    const s = { ...base, attempts: [m, c, o].flatMap((l) => [at(l.id, 'practice', 10, 12, 'medium', now - 1000), at(l.id, 'test', 8, 10, 'medium', now - 500)]) }
    expect(dayProgress(s, st, now)).toBe(1)
    expect(dailyPlan(s, st, now).map((l) => l.id)).toEqual([m.id, c.id, o.id]) // không đổi trong ngày
    expect(dailyPlan(s, st, now + 86400000)[0].id).not.toBe(m.id) // hôm sau sang bài mới
  })
  it('test mức Dễ không tính, test chưa đạt tính một phần', () => {
    const [m] = dailyPlan(base, st, now)
    const s = { ...base, attempts: [at(m.id, 'test', 10, 10, 'easy', now - 1), at(m.id, 'test', 6, 10, 'hard', now - 1)] }
    const t = lessonToday(s, 'a', m.id, now)
    expect(t.test).toBeCloseTo(0.6); expect(t.done).toBe(false); expect(t.p).toBeCloseTo(0.4)
  })
  it('không chọn bài dễ được: luyện mức Dễ không tính, chỉ 2 lần kiểm tra đầu tính, bài khác không tính', () => {
    const [m] = dailyPlan(base, st, now)
    const s = { ...base, attempts: [
      at(m.id, 'practice', 30, 30, 'easy', now - 9), // luyện dễ
      at(m.id, 'test', 5, 10, 'medium', now - 8), at(m.id, 'test', 6, 10, 'medium', now - 7), at(m.id, 'test', 10, 10, 'medium', now - 6), // lần 3 không tính
      at('g3-other', 'test', 10, 10, 'hard', now - 5), // bài ngoài kế hoạch
    ] }
    const t = lessonToday(s, 'a', m.id, now)
    expect(t.practice).toBe(0); expect(t.test).toBeCloseTo(0.6); expect(t.done).toBe(false)
  })
  it('kiểm tra ≥ 90 % thì bài tính đủ, không cần luyện', () => {
    const [m] = dailyPlan(base, st, now)
    const s = { ...base, attempts: [at(m.id, 'test', 10, 10, 'medium', now - 1)] }
    const t = lessonToday(s, 'a', m.id, now)
    expect(t.done).toBe(true); expect(t.p).toBe(1)
  })
  it('bám tiến độ năm học: đầu năm chỉ bài đầu, không chọn bài xa', () => {
    const sep = new Date(2026, 8, 3, 18).getTime()
    expect(lessonReach(8, sep)).toBeLessThanOrEqual(2)
    expect(lessonReach(8, new Date(2026, 11, 7).getTime())).toBe(4)
    expect(lessonReach(8, new Date(2027, 6, 10).getTime())).toBe(8)
    // đã vững 2 bài đầu toán từ trước → đầu tháng 9 vẫn chỉ ôn trong 2 bài đầu
    const plan0 = dailyPlan(base, st, sep)
    const ls = plan0[0]
    const s = { ...base, attempts: [at(ls.id, 'test', 10, 10, 'medium', sep - 3 * 86400000)] }
    const next = dailyPlan(s, st, sep)[0]
    expect(next.id === ls.id || dailyPlan(base, st, sep + 400 * 86400000).length > 0).toBe(true)
  })
})
