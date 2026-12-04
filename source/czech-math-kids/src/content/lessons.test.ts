// Kiểm chứng đáp án: sinh 400 bài mỗi mức cho mỗi bài học, tính lại độc lập và so sánh.
import { describe, it, expect } from 'vitest'
import { LESSONS, OUTLINE } from './curriculum'
import { seeded, same } from '../engine/util'
import type { Level } from '../types'

const evalExpr = (s: string) => {
  const js = s.replace(/(\d)\u00a0(?=\d)/g, '$1').replace(/·/g, '*').replace(/:/g, '/').replace(/−/g, '-')
  if (!/^[\d\s+\-*/()]+$/.test(js)) throw new Error('bad expr ' + s)
  return Function(`return (${js})`)() as number
}

const levels: Level[] = ['easy', 'medium', 'hard']

describe('bài tập sinh ra có đáp án đúng', () => {
  for (const lesson of LESSONS)
    for (const level of levels)
      it(`${lesson.id} – ${level}`, () => {
        const rnd = seeded(lesson.id.length * 97 + level.length)
        for (let i = 0; i < 400; i++) {
          const ex = lesson.gen(level, rnd)
          expect(ex.prompt.cs.length).toBeGreaterThan(0)
          expect(ex.prompt.vi.length).toBeGreaterThan(0)
          expect(ex.explain.vi.length).toBeGreaterThan(0)
          const text = ex.prompt.cs
          const v0 = ex.visual

          if (ex.kind === 'choice') {
            expect(ex.choices).toContain(ex.answer)
            expect(new Set(ex.choices).size).toBe(ex.choices!.length)
            const m = text.match(/: ([\d\s+−·/]+) ☐ ([\d\s+−·/]+)$/) ?? null
            if (m) {
              const [l, r] = [evalExpr(m[1]), evalExpr(m[2])]
              expect(ex.answer).toBe(l < r ? '<' : l > r ? '>' : '=')
            }
            if (v0?.type === 'clock') expect(ex.answer).toBe(`${v0.h}:${String(v0.m).padStart(2, '0')}`)
            continue
          }
          if (ex.kind === 'match') {
            const vals = ex.pairs!.map((p) => p[1])
            expect(new Set(vals).size).toBe(vals.length)
            for (const [q, a] of ex.pairs!) expect(evalExpr(q)).toBe(Number(a))
            continue
          }

          const ans = ex.fields!.map((f) => f.answer)
          for (const a of ans) expect(a).toMatch(/^-?\d+([/,]\d+)?$/)
          const decm = text.match(/^([\d,]+) ([+−]) ([\d,]+) = \?$/)
          if (decm) {
            const f = (x: string) => Number(x.replace(',', '.'))
            const want = decm[2] === '+' ? f(decm[1]) + f(decm[3]) : f(decm[1]) - f(decm[3])
            expect(f(ans[0])).toBeCloseTo(want, 6)
          }

          // phép tính thuần: "a op b = ?", "Vypočítej: expr", "Kolik je dohromady? a + b = ?"
          const pure = text.match(/^(?:\D*[?:] )?([\d\s+−·:()]+) = \?$/)
          if (pure && ex.fields!.length === 1 && !ex.visual?.type.startsWith('fr')) {
            expect(evalExpr(pure[1])).toBe(Number(ans[0]))
          }
          const calc = text.match(/^Vypočítej: (.+)$/)
          if (calc) expect(evalExpr(calc[1])).toBe(Number(ans[0]))

          // số còn thiếu ☐
          const miss = text.match(/^Dopl[ňn][^:]*: (.+) = (\d+)$/)
          if (miss) expect(evalExpr(miss[1].replace('☐', ans[0]))).toBe(Number(miss[2]))

          // chia có dư
          if (ex.fields!.length === 2 && /div/.test(ex.skill)) {
            const [q, r] = ans.map(Number)
            const m = text.match(/(\d+)\D+?(\d+)/)!
            const n = Number(m[1]), d = Number(m[2])
            expect(q * d + r).toBe(n)
            expect(r).toBeLessThan(d)
            expect(r).toBeGreaterThan(0)
          }

          const v = ex.visual
          if (v?.type === 'coins') expect(v.values.reduce((s, x) => s + x, 0)).toBe(Number(ans[0]))
          if (v?.type === 'column') expect(v.op === '+' ? v.a + v.b : v.op === '·' ? v.a * v.b : v.a - v.b).toBe(Number(ans[0]))
          if (v?.type === 'fraction') expect(ans[0]).toBe(`${v.num}/${v.den}`)
          if (v?.type === 'rect') {
            const want = text.includes('obvod') ? 2 * (v.a + v.b) : v.a * v.b
            expect(Number(ans[0])).toBe(want)
          }
          if (v?.type === 'objects' && text.includes('dohromady'))
            expect(v.groups[0] + v.groups[1]).toBe(Number(ans[0]))

          // bài toán có lời văn: kiểm qua phần giải thích (vế cuối = đáp án)
          const last = ex.explain.cs.match(/= (\d+)(?:[ \u00a0][a-zA-Zčě²]+)?\.?$/)
          if (last && ex.fields!.length === 1 && !v && !pure && !calc && !miss) expect(last[1]).toBe(ans[0])
          // giới hạn phạm vi theo lớp
          if (lesson.grade === 1) expect(Number(ans[0])).toBeLessThanOrEqual(20)
          if (['g3-times', 'g3-divrem', 'g3-col1000'].includes(lesson.id)) expect(Number(ans[0])).toBeLessThanOrEqual(999)
        }
      })
})

describe('chấm điểm chấp nhận cách viết khác nhau', () => {
  it('khoảng trắng, dấu chấm/phẩy', () => {
    expect(same(' 12 ', '12')).toBe(true)
    expect(same('3 / 4', '3/4')).toBe(true)
    expect(same('0,5', '0.5')).toBe(true)
    expect(same('1 000', '1000')).toBe(true)
    expect(same('13', '12')).toBe(false)
  })
})

describe('khung chương trình', () => {
  it('mọi bài học đều nằm trong khung chủ đề', () => {
    for (const l of LESSONS) expect(OUTLINE[l.subject ?? 'math'][l.grade].some((t) => t.lessonId === l.id)).toBe(true)
  })
})

import { TEXTBOOK, getTeach } from './textbook'
describe('sách giáo khoa: ví dụ giải từng bước tính đúng', () => {
  it('mỗi bài có đủ phần lý thuyết, ví dụ, hướng dẫn cho mẹ', () => {
    for (const l of LESSONS) {
      const t = getTeach(l)
      expect(t, l.id).toBeTruthy()
      expect(t.worked.length).toBeGreaterThanOrEqual(2)
      expect(t.plan.length).toBeGreaterThanOrEqual(3)
    }
  })
  it('mọi đẳng thức trong các bước đều đúng', () => {
    let n = 0
    for (const [id, t] of Object.entries(TEXTBOOK))
      for (const w of t.worked)
        for (const st of [...w.steps, w.task])
          for (const lang of [st.cs, st.vi].filter((x) => !/zbytek|dư/.test(x)))
            for (const run of lang.match(/[\d\s+−·:()=]*=[\d\s+−·:()=]*/g) ?? []) {
              const parts = run.replace(/^.*\d:\s/, '').replace(/^[\s:]+/, '').split('=').map((p) => p.trim()).filter(Boolean)
              if (parts.length < 2 || parts.some((p) => !/^[\d(].*[\d)]$|^\d$/.test(p))) continue
              const vals = parts.map(evalExpr)
              for (const v of vals) expect(v, `${id}: ${run}`).toBe(vals[0])
              n++
            }
    expect(n).toBeGreaterThan(40)
  })
})

import { timeCs } from './grade2'
import { CZ_YI, CZ_BY, DRUHY, PADY, CZ_PHRASES, CZ_PICTURES } from './czech'
import { skillName } from './curriculum'
describe('nội dung tiếng Séc và đồng hồ', () => {
  it('cách nói giờ kiểu Séc', () => {
    expect(timeCs(7, 30)).toBe('půl osmé')
    expect(timeCs(12, 30)).toBe('půl jedné')
    expect(timeCs(7, 15)).toBe('čtvrt na osm')
    expect(timeCs(12, 15)).toBe('čtvrt na jednu')
    expect(timeCs(7, 45)).toBe('tři čtvrtě na osm')
    expect(timeCs(1, 0)).toBe('jedna hodina')
    expect(timeCs(3, 0)).toBe('tři hodiny')
    expect(timeCs(5, 0)).toBe('pět hodin')
  })
  it('y/i: đáp án khớp quy tắc phụ âm cứng/mềm và khớp từ đầy đủ', () => {
    const HARD = ['h', 'ch', 'k', 'r', 'd', 't', 'n']
    for (const [gap, ans, full] of CZ_YI) {
      expect(gap.replace('_', ans)).toBe(full)
      const i = gap.indexOf('_'); const c = gap.slice(i - 2, i) === 'ch' ? 'ch' : gap[i - 1]
      expect(['y', 'ý'].includes(ans), full).toBe(HARD.includes(c))
    }
    for (const [gap, ans, full] of CZ_BY) expect(gap.replace('_', ans)).toBe(full)
  })
  it('từ loại, cách, hình: dữ liệu không trùng lặp', () => {
    const words = DRUHY.flatMap((d) => d.w)
    expect(new Set(words).size).toBe(words.length)
    expect(PADY.map((p) => p.n)).toEqual([1, 2, 3, 4, 5, 6, 7])
    for (const [, n] of CZ_PHRASES) expect(n).toBeGreaterThanOrEqual(1)
    for (const p of CZ_PICTURES) expect(p[4].split('-').length).toBe(p[3])
  })
  it('mọi kỹ năng đều có tên tiếng Việt trong báo cáo', () => {
    for (const l of LESSONS) for (const lv of levels) for (let i = 0; i < 60; i++) {
      const sk = l.gen(lv, Math.random).skill
      expect(skillName(sk), sk).not.toBe(sk)
    }
  })
})
