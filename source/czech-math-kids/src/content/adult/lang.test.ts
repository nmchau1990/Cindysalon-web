// Kiểm tra nội dung tiếng Anh / tiếng Đức người lớn (cùng chuẩn với phần tiếng Séc)
import { describe, expect, it } from 'vitest'
import { CEFRS, COURSES } from './index'
import { checkLesson } from './checkLesson'
import { WORD_BANKS } from './words'
import { PRODUCE } from './produceAll'
import { countWords } from './produce'


for (const cid of ['en', 'de'] as const) {
  const co = COURSES[cid]
  describe(`Người lớn – ${co.vi}`, () => {
    it('đủ 4 trình độ, mã bài đúng tiền tố, không trùng', () => {
      const all = CEFRS.flatMap((c) => co.levels[c])
      expect(new Set(all.map((l) => l.id)).size).toBe(all.length)
      for (const c of CEFRS) {
        expect(co.levels[c].length, c).toBeGreaterThanOrEqual(5)
        for (const l of co.levels[c]) { expect(l.id.startsWith(cid + c.toLowerCase() + '-'), l.id).toBe(true); expect(l.cefr).toBe(c); expect(l.lang).toBe(cid) }
      }
    })
    for (const c of CEFRS) for (const l of co.levels[c]) it(`${l.id}: ≥ 100 câu, dữ liệu hợp lệ`, () => checkLesson(l))
    it('đề thi thử đủ câu, không trùng, đúng thứ tiếng', () => {
      for (const [lv, n] of [['a1', 25], ['a2', 30], ['b1', 35], ['b2', 40]] as const) {
        const qs = co.build(`${cid}-${lv}`)
        expect(qs.length, lv).toBe(n)
        expect(new Set(qs.map((q) => q.ex.prompt.cs + (q.ex.speak?.text ?? '') + q.ex.answer)).size, lv).toBe(n)
        expect(qs.every((q) => q.lesson.id.startsWith(cid)), lv).toBe(true)
      }
      expect(co.exams[0].free).toBe(true)
    })
    it('kho từ: không trùng, có nghĩa', () => {
      const b = WORD_BANKS[cid]
      expect(b.length).toBeGreaterThanOrEqual(400)
      expect(new Set(b.map((w) => w.cs.toLowerCase())).size).toBe(b.length)
    })
    it('đề viết / nói: mã đúng, bài mẫu đúng độ dài', () => {
      const { write, speak } = PRODUCE[cid]
      const ids = [...write, ...speak].map((t) => t.id)
      expect(new Set(ids).size).toBe(ids.length)
      for (const t of write) {
        expect(t.id.startsWith(`w-${cid}-${t.level.toLowerCase()}-`), t.id).toBe(true)
        const n = countWords(t.model.cs)
        expect(n, t.id + ' ' + n).toBeGreaterThanOrEqual(t.words[0]); expect(n, t.id + ' ' + n).toBeLessThanOrEqual(t.words[1])
        expect(t.points.length).toBeGreaterThanOrEqual(3)
      }
      for (const t of speak) expect(t.id.startsWith(`s-${cid}-${t.level.toLowerCase()}-`), t.id).toBe(true)
      for (const lv of CEFRS) { expect(write.filter((t) => t.level === lv).length, lv).toBeGreaterThanOrEqual(3); expect(speak.filter((t) => t.level === lv).length, lv).toBeGreaterThanOrEqual(4) }
    })
  })
}

// Chuẩn từ mới tiếng Đức (sếp tự học): mọi từ có câu ví dụ + dịch; danh từ có số nhiều/ghi chú dạng từ
import { DAILY_WORDS_BY } from './daily'
describe('Từ mới tiếng Đức – chuẩn chất lượng', () => {
  it('có ví dụ, danh từ có dạng số nhiều', () => {
    for (const ws of Object.values(DAILY_WORDS_BY.de)) for (const w of ws) {
      expect(w.ex?.cs && w.ex?.vi, w.cs).toBeTruthy()
      if (/^(der|die|das) /.test(w.cs)) expect(w.g, w.cs).toBeTruthy()
    }
  })
})

// Phần thi nói của đề thi thử: đủ 3 phần mỗi mức, mỗi thứ tiếng, có bài mẫu
import { EXAM_SPEAK, buildSpeakExam, examLevel } from './examSpeak'
describe('Thi nói trong đề thi thử', () => {
  it('mỗi thứ tiếng × mức có 3 phần, đề + bài mẫu đầy đủ', () => {
    for (const c of ['cs', 'en', 'de'] as const) for (const lv of CEFRS) {
      const parts = EXAM_SPEAK[c][lv]
      expect(parts.length, c + lv).toBe(3)
      for (const p of parts) { expect(p.pool.length, `${c} ${lv} ${p.title.cs}`).toBeGreaterThan(0); for (const x of p.pool) expect(x.q.cs && x.q.vi && x.model.cs && x.model.vi, x.q.cs).toBeTruthy() }
      expect(buildSpeakExam(c, lv).length).toBe(3)
    }
  })
  it('mã đề → mức (reálie không có phần nói)', () => {
    expect(examLevel('de-b1')).toBe('B1'); expect(examLevel('a2')).toBe('A2'); expect(examLevel('en-a1')).toBe('A1'); expect(examLevel('realie')).toBeNull()
  })
})

// Chuẩn từ mới tiếng Anh: mọi từ có câu ví dụ + dịch (đã bổ sung xong 2026-12-11)
describe('Từ mới tiếng Anh – chuẩn chất lượng', () => {
  it('mọi từ có ví dụ', () => {
    for (const ws of Object.values(DAILY_WORDS_BY.en)) for (const w of ws) expect(w.ex?.cs && w.ex?.vi, w.cs).toBeTruthy()
  })
})
