// Kiểm tra cách chấm ô nhập: nhiều cách ghi đúng đều được tính.
import { describe, it, expect } from 'vitest'
import { fieldOk, same, seeded } from './util'
import { lessonById } from '../content/curriculum'

describe('chấm đáp án', () => {
  it('số thập phân: 2,50 = 2,5 = 2.5', () => {
    expect(same('2,50', '2,5')).toBe(true)
    expect(same('2.5', '2,5')).toBe(true)
    expect(same('25', '2,5')).toBe(false)
  })
  it('gõ kèm đơn vị hoặc dấu chấm thứ tự', () => {
    expect(fieldOk({ answer: '300', suffix: 'cm' }, '300 cm')).toBe(true)
    expect(fieldOk({ answer: '3' }, '3.')).toBe(true)
    expect(fieldOk({ answer: '300', suffix: 'cm' }, '30 cm')).toBe(false)
  })
  it('phân số bằng nhau chỉ khi bài cho phép', () => {
    expect(fieldOk({ answer: '2/4', equiv: true }, '1/2')).toBe(true)
    expect(fieldOk({ answer: '2/4', equiv: true }, '0,5')).toBe(true)
    expect(fieldOk({ answer: '2/4', equiv: true }, '2/3')).toBe(false)
    expect(fieldOk({ answer: '6/7' }, '24/28')).toBe(false) // bài rút gọn: phải ra tối giản
  })
  it('Rozlož číslo: 3/1/9 và 300/10/9 đều đúng', () => {
    const L = lessonById('g3-num1000')!
    const rnd = seeded(1)
    for (let i = 0; i < 50; i++) {
      const ex = L.gen('easy', rnd)
      const n = Number(ex.prompt.cs.match(/\d+/)![0])
      const digits = [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10]
      const places = [digits[0] * 100, digits[1] * 10, digits[2]]
      expect(ex.fields!.every((f, j) => fieldOk(f, String(digits[j])))).toBe(true)
      expect(ex.fields!.every((f, j) => fieldOk(f, String(places[j])))).toBe(true)
      expect(ex.fields!.every((f, j) => fieldOk(f, String(digits[j] + 1)))).toBe(false)
    }
  })
})

describe('đề kiểm tra không lặp', () => {
  it('đề thi thử thứ hai tránh câu của đề đầu (kho đủ lớn)', async () => {
    const { buildExam } = await import('../content/exam')
    const { exKey } = await import('./recent')
    const a = buildExam('8', 'math', false, seeded(5))
    const avoid = new Set(a.map((q) => exKey(q.ex)))
    const b = buildExam('8', 'math', false, seeded(6), avoid)
    const overlap = b.filter((q) => avoid.has(exKey(q.ex))).length
    expect(b.reduce((n, q) => n + q.points, 0)).toBe(50)
    expect(overlap).toBeLessThanOrEqual(1)
    expect(new Set(b.map((q) => exKey(q.ex))).size).toBe(b.length)
  })
})

describe('làm tiếp bài thi sau khi tải lại trang', () => {
  it('mọi câu trong đề thi thử đều tìm lại được bài gốc', async () => {
    const { buildExam, findLesson } = await import('../content/exam')
    for (const id of ['8', '6', '4'] as const)
      for (const sub of ['math', 'czech'] as const) {
        const qs = buildExam(id, sub, false, seeded(3))
        expect(qs.every((q) => findLesson(q.lesson.id) === q.lesson)).toBe(true)
      }
  })
})
