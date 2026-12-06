// Kiểm tra nội dung tiếng Séc cho người lớn: đủ câu, không câu lỗi, đề thi thử đủ số câu
import { describe, expect, it } from 'vitest'
import { ADULT, ADULT_LESSONS, adultCount, buildAdultExam, CEFRS } from './index'
import { seeded } from '../../engine/util'
import { WORD_BANK } from './words'
import { DAILY_WORDS, DAILY_THEORY } from './daily'

describe('Tiếng Séc người lớn', () => {
  it('có đủ 3 trình độ, id không trùng, đúng tiền tố', () => {
    for (const c of CEFRS) expect(ADULT[c].length).toBeGreaterThanOrEqual(7)
    const ids = ADULT_LESSONS.map((l) => l.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const l of ADULT_LESSONS) expect(l.id).toMatch(l.cefr === 'A1' ? /^cza1-/ : l.cefr === 'A2' ? /^cza2-/ : l.cefr === 'B1' ? /^czb1-/ : /^czb2-/)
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
      // phần học thêm: bảng đủ cột, hội thoại có người nói, bài đọc có câu hỏi hợp lệ
      for (const t of d.tables) { expect(t.rows.length, t.title).toBeGreaterThanOrEqual(2); for (const r of t.rows) expect(r.length, `${t.title}: ${r.join('|')}`).toBe(t.rows[0].length) }
      for (const g of d.dialogs) for (const ln of g.lines) expect(ln.who && ln.cs && ln.vi, `${g.title}: ${ln.cs}`).toBeTruthy()
      for (const r of d.readings) {
        expect(r.cs && r.vi && r.qs.length >= 2, r.title).toBeTruthy()
        for (const [q, qv, a, wrong, ev] of r.qs) { expect(q && qv && a && ev, q).toBeTruthy(); expect(wrong, q).not.toContain(a); expect(wrong.length, q).toBeGreaterThanOrEqual(2) }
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

  it('mỗi bài có bảng ngữ pháp, hội thoại và bài đọc', () => {
    for (const l of ADULT_LESSONS) {
      expect(l.data.tables.length, l.id).toBeGreaterThanOrEqual(1)
      expect(l.data.dialogs.length, l.id).toBeGreaterThanOrEqual(1)
      expect(l.data.readings.length, l.id).toBeGreaterThanOrEqual(1)
    }
  })

  it('đề thi thử đủ câu, không trùng', () => {
    for (const [id, n] of [['a1', 25], ['a2', 30], ['b1', 35], ['b2', 40], ['realie', 30]] as const) {
      const qs = buildAdultExam(id)
      expect(qs.length).toBe(n)
      expect(new Set(qs.map((q) => q.ex.prompt.cs + (q.ex.speak?.text ?? '') + q.ex.answer)).size).toBe(n)
    }
    expect(buildAdultExam('a1').every((q) => q.lesson.id.startsWith('cza1-'))).toBe(true)
    expect(buildAdultExam('realie').every((q) => !q.ex.skill.endsWith('-vocab') && !q.ex.skill.endsWith('-listen'))).toBe(true)
  })

  it('kho từ mới hằng ngày: không trùng, đủ nghĩa, bài lý thuyết bổ sung có thật', () => {
    expect(WORD_BANK.length).toBeGreaterThan(1000)
    expect(new Set(WORD_BANK.map((w) => w.cs.toLowerCase())).size).toBe(WORD_BANK.length)
    for (const w of WORD_BANK) expect(w.cs && w.vi, w.cs).toBeTruthy()
    for (const ws of Object.values(DAILY_WORDS)) for (const w of ws) { expect(w.cs && w.vi, w.cs).toBeTruthy(); if (w.ex) expect(w.ex.cs && w.ex.vi, w.cs).toBeTruthy() }
    const ids = new Set(ADULT_LESSONS.map((l) => l.id))
    for (const [id, bs] of Object.entries(DAILY_THEORY)) { expect(ids.has(id), id).toBe(true); for (const b of bs) expect(b.cs && b.vi, id).toBeTruthy() }
  })
})

import { WRITE_TASKS, SPEAK_TASKS, countWords } from './produce'
describe('luyện viết / nói', () => {
  it('mã không trùng, bài mẫu đúng độ dài, đủ ý', () => {
    const ids = [...WRITE_TASKS, ...SPEAK_TASKS].map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const t of WRITE_TASKS) {
      const n = countWords(t.model.cs)
      expect(n, t.id + ' ' + n).toBeGreaterThanOrEqual(t.words[0])
      expect(n, t.id + ' ' + n).toBeLessThanOrEqual(t.words[1])
      expect(t.points.length).toBeGreaterThanOrEqual(3)
      expect(t.id.startsWith('w-' + t.level.toLowerCase())).toBe(true)
    }
    for (const t of SPEAK_TASKS) expect(t.id.startsWith('s-' + t.level.toLowerCase())).toBe(true)
    for (const lv of ['A1', 'A2', 'B1', 'B2']) {
      expect(WRITE_TASKS.filter((t) => t.level === lv).length).toBeGreaterThanOrEqual(6)
      expect(SPEAK_TASKS.filter((t) => t.level === lv).length).toBeGreaterThanOrEqual(12)
    }
  })
})

describe('bài nghe có bản dịch', () => {
  it('mỗi câu nghe có dịch tiếng Việt', () => {
    for (const l of ADULT_LESSONS) for (const x of l.data.listen) expect(x[6], l.id + ': ' + x[0]).toBeTruthy()
  })
})
