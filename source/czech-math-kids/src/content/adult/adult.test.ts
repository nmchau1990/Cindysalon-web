// Kiểm tra nội dung tiếng Séc cho người lớn: đủ câu, không câu lỗi, đề thi thử đủ số câu
import { describe, expect, it } from 'vitest'
import { ADULT, ADULT_LESSONS, adultCount, buildAdultExam, CEFRS } from './index'
import { seeded } from '../../engine/util'

describe('Tiếng Séc người lớn', () => {
  it('có đủ 3 trình độ, id không trùng, đúng tiền tố', () => {
    for (const c of CEFRS) expect(ADULT[c].length).toBeGreaterThanOrEqual(7)
    const ids = ADULT_LESSONS.map((l) => l.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const l of ADULT_LESSONS) expect(l.id).toMatch(l.cefr === 'A1' ? /^cza1-/ : l.cefr === 'A2' ? /^cza2-/ : /^czb1-/)
  })

  for (const l of ADULT_LESSONS)
    it(`${l.id}: ≥ 100 câu, dữ liệu hợp lệ`, () => {
      const d = l.data
      expect(adultCount(d)).toBeGreaterThanOrEqual(100)
      expect(d.items.every((x) => x.length > 0)).toBe(true)
      expect(d.listen.length).toBeGreaterThanOrEqual(5)
      // từ vựng: không trùng từ Séc, không trùng nghĩa Việt (tránh 2 đáp án đúng)
      expect(new Set(d.words.map((w) => w[0])).size).toBe(d.words.length)
      expect(new Set(d.words.map((w) => w[1])).size).toBe(d.words.length)
      for (const [q, qv, a, wrong, ev] of d.items.flat()) {
        const tag = `${l.id}: ${q}`
        expect(q && qv && a && ev, tag).toBeTruthy()
        expect(wrong.length, tag).toBeGreaterThanOrEqual(2)
        expect(wrong, tag).not.toContain(a)
        expect(new Set(wrong).size, tag).toBe(wrong.length)
      }
      for (const [audio, q, qv, a, wrong, ev] of d.listen) {
        const tag = `${l.id}: ${audio}`
        expect(audio && q && qv && a && ev, tag).toBeTruthy()
        expect(wrong.length, tag).toBeGreaterThanOrEqual(2)
        expect(wrong, tag).not.toContain(a)
      }
      const rnd = seeded(7)
      for (const lv of ['easy', 'medium', 'hard'] as const)
        for (let i = 0; i < 60; i++) {
          const ex = l.gen(lv, rnd)
          expect(ex.choices).toContain(ex.answer)
          expect(new Set(ex.choices).size).toBe(ex.choices!.length)
          expect(ex.choices!.length).toBeGreaterThanOrEqual(3)
        }
    })

  it('đề thi thử đủ câu, không trùng', () => {
    for (const [id, n] of [['a2', 30], ['b1', 35], ['realie', 30]] as const) {
      const qs = buildAdultExam(id)
      expect(qs.length).toBe(n)
      expect(new Set(qs.map((q) => q.ex.prompt.cs + (q.ex.speak?.text ?? ''))).size).toBe(n)
    }
    expect(buildAdultExam('realie').every((q) => !q.ex.skill.endsWith('-vocab') && !q.ex.skill.endsWith('-listen'))).toBe(true)
  })
})
