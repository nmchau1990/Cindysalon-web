// Hàm kiểm tra một bài người lớn (dùng trong test)
import { expect } from 'vitest'
import { seeded } from '../../engine/util'
import { adultCount } from './engine'
import type { AdultLessonT } from './index'

export const checkLesson = (l: AdultLessonT) => {
  const d = l.data
  expect(adultCount(d), l.id).toBeGreaterThanOrEqual(100)
  expect(d.items.every((x) => x.length > 0), l.id).toBe(true)
  expect(d.listen.length, l.id).toBeGreaterThanOrEqual(5)
  expect(new Set(d.words.map((w) => w[0])).size, l.id + ' từ trùng').toBe(d.words.length)
  expect(new Set(d.words.map((w) => w[1])).size, l.id + ' nghĩa trùng').toBe(d.words.length)
  for (const [q, qv, a, wrong, ev] of [...d.items.flat(), ...d.readings.flatMap((r) => r.qs)]) {
    const tag = `${l.id}: ${q}`
    expect(q && qv && a && ev, tag).toBeTruthy()
    expect(wrong.length, tag).toBeGreaterThanOrEqual(2)
    expect(wrong, tag).not.toContain(a)
    expect(new Set(wrong).size, tag).toBe(wrong.length)
  }
  for (const x of d.listen) {
    const [audio, q, qv, a, wrong, ev, avi] = x
    const tag = `${l.id}: ${audio}`
    expect(audio && q && qv && a && ev && avi, tag).toBeTruthy()
    expect(wrong.length, tag).toBeGreaterThanOrEqual(2)
    expect(wrong, tag).not.toContain(a)
  }
  expect(d.tables.length && d.dialogs.length && d.readings.length, l.id).toBeTruthy()
  for (const t of d.tables) { expect(t.rows.length, t.title).toBeGreaterThanOrEqual(2); for (const r of t.rows) expect(r.length, `${l.id} ${t.title}: ${r.join('|')}`).toBe(t.rows[0].length) }
  for (const g of d.dialogs) for (const ln of g.lines) expect(ln.who && ln.cs && ln.vi, `${l.id} ${g.title}: ${ln.cs}`).toBeTruthy()
  for (const r of d.readings) expect(r.cs && r.vi && r.qs.length >= 2, l.id + r.title).toBeTruthy()
  const rnd = seeded(11)
  for (const lv of ['easy', 'medium', 'hard'] as const)
    for (let i = 0; i < 40; i++) {
      const ex = l.gen(lv, rnd)
      expect(ex.choices, l.id).toContain(ex.answer)
      expect(new Set(ex.choices).size, l.id + ' ' + ex.prompt.cs).toBe(ex.choices!.length)
      expect(ex.choices!.length).toBeGreaterThanOrEqual(3)
      expect(ex.speak?.lang ?? l.lang, l.id).toBe(l.lang)
    }
}

