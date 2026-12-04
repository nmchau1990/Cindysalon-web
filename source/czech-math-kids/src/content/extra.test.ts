import { describe, expect, it } from 'vitest'
import { EXTRA } from './bank-extra'
import { findLesson } from './exam'

describe('bank extras', () => {
  it('mỗi bài bổ sung tồn tại, đáp án nằm trong lựa chọn, không trùng câu', () => {
    for (const [id, lv] of Object.entries(EXTRA)) {
      const lesson = findLesson(id)
      expect(lesson, id).toBeTruthy()
      const seen = new Set<string>()
      for (let i = 0; i < 400; i++) seen.add(lesson!.gen(['easy', 'medium', 'hard'][i % 3] as never, Math.random).prompt.cs)
      for (const items of lv) for (const [q, , a, wrong] of items) {
        expect(wrong.includes(a), q).toBe(false)
        expect(new Set(wrong).size, q).toBe(wrong.length)
      }
      expect(seen.size, id).toBeGreaterThanOrEqual(17)
    }
  })
})
