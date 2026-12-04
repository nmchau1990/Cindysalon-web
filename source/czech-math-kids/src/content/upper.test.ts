// Kiểm chứng độc lập cho toán lớp 6–9: thay nghiệm vào đề, tính lại phân số, Pi-ta-go…
import { describe, it, expect } from 'vitest'
import { lessonById } from './curriculum'
import { seeded } from '../engine/util'
import type { Level } from '../types'

const js = (s: string, vars: Record<string, number>) => {
  let e = s.replace(/−/g, '-').replace(/·/g, '*').replace(/:/g, '/').replace(/ /g, '')
  e = e.replace(/(\d)([xy(])/g, '$1*$2').replace(/\)\(/g, ')*(')
  for (const [k, v] of Object.entries(vars)) e = e.replace(new RegExp(k, 'g'), `(${v})`)
  if (!/^[\d\s+\-*/().]+$/.test(e)) throw new Error('bad ' + s)
  return Function(`return (${e})`)() as number
}
const val = (a: string) => {
  const t = a.replace(',', '.')
  if (t.includes('/')) { const [n, d] = t.split('/').map(Number); return n / d }
  return Number(t)
}
const run = (id: string, f: (ex: ReturnType<NonNullable<ReturnType<typeof lessonById>>['gen']>) => void) => {
  const l = lessonById(id)!
  for (const lv of ['easy', 'medium', 'hard'] as Level[]) {
    const rnd = seeded(id.length * 13 + lv.length)
    for (let i = 0; i < 300; i++) f(l.gen(lv, rnd))
  }
}

describe('toán lớp 6–9: kiểm chứng độc lập', () => {
  it('phương trình: thay nghiệm vào hai vế', () => run('g8-eq', (ex) => {
    const [l, r] = ex.prompt.cs.replace('Vyřeš rovnici: ', '').split(' = ')
    const x = val(ex.fields![0].answer)
    expect(js(l, { x })).toBeCloseTo(js(r, { x }), 9)
  }))
  it('hệ phương trình: thay [x; y] vào cả hai phương trình', () => run('g9-sys', (ex) => {
    const [x, y] = ex.fields!.map((f) => val(f.answer))
    for (const e of ex.prompt.cs.replace('Vyřeš soustavu: ', '').split('; ')) {
      const [l, r] = e.split(' = ')
      expect(js(l, { x, y })).toBe(js(r, {}))
    }
  }))
  it('phân số: tính lại bằng số thực', () => run('g7-frac', (ex) => {
    const m = ex.prompt.cs.match(/(\d+)\/(\d+) ([+−·:]) (\d+)\/(\d+) = \?/)
    const a = val(ex.fields![0].answer)
    if (m) {
      const p = +m[1] / +m[2], q = +m[4] / +m[5]
      const want = m[3] === '+' ? p + q : m[3] === '−' ? p - q : m[3] === '·' ? p * q : p / q
      expect(a).toBeCloseTo(want, 9)
    } else {
      const [n, d] = ex.prompt.cs.split(': ')[1].split('/').map(Number)
      expect(a).toBeCloseTo(n / d, 9)
    }
    const s = ex.fields![0].answer
    if (s.includes('/')) { const [n, d] = s.split('/').map(Number); let g = n, h = d; while (h) [g, h] = [h, g % h]; expect(Math.abs(g)).toBe(1) }
  }))
  it('Pi-ta-go: a² + b² = c²', () => run('g8-pyth', (ex) => {
    if (ex.kind !== 'input') return
    const ns = ex.prompt.cs.match(/\d+/g)!.map(Number), a = val(ex.fields![0].answer)
    if (ex.skill.endsWith('hyp')) expect(ns[0] ** 2 + ns[1] ** 2).toBe(a * a)
    else expect(a * a + ns[1] ** 2).toBe(ns[0] ** 2)
  }))
  it('hàm số: y = kx + q', () => run('g9-func', (ex) => {
    if (ex.skill !== 'g9-func-value') return
    const m = ex.prompt.cs.match(/y = (.+)\. Urči y pro x = (.+)\./)!
    expect(val(ex.fields![0].answer)).toBe(js(m[1], { x: val(m[2].replace('−', '-')) }))
  }))
  it('giá trị biểu thức', () => run('g8-expr', (ex) => {
    if (ex.skill !== 'g8-expr-value') return
    const m = ex.prompt.cs.match(/výrazu (.+) pro x = (.+)\./)!
    expect(val(ex.fields![0].answer)).toBe(js(m[1], { x: val(m[2].replace('−', '-')) }))
  }))
  it('mọi đáp án nhập là số hợp lệ, không có NaN', () => {
    for (const id of ['g6-dec', 'g6-units', 'g7-pct', 'g7-ratio', 'g8-circle', 'g8-cyl', 'g9-solids', 'g9-sim', 'g9-trig', 'g9-fin'])
      run(id, (ex) => { for (const f of ex.fields ?? []) expect(Number.isFinite(val(f.answer)), `${id} ${f.answer}`).toBe(true) })
  })
})

import { LESSONS, subjectsFor } from './curriculum'
describe('khung lớp 6–9', () => {
  it('mã bài học không trùng', () => {
    const ids = LESSONS.map((l) => l.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
  it('mỗi lớp 6–9 có đủ các môn chính', () => {
    for (const g of [6, 7, 8, 9] as const) {
      const s = subjectsFor(g).map((x) => x.id)
      for (const need of ['math', 'czech', 'english', 'dejepis', 'zemepis', 'prirodopis', 'fyzika', 'obcanka']) expect(s, `lớp ${g}`).toContain(need)
    }
    for (const g of [8, 9] as const) expect(subjectsFor(g).map((x) => x.id)).toContain('chemie')
    for (const g of [7, 8, 9] as const) expect(subjectsFor(g).map((x) => x.id)).toContain('nemcina')
  })
})

import { buildExam, examPoints, EXAMS } from './exam'
import { skillName as sn } from './curriculum'
describe('thi thử vào gymnázium', () => {
  it('đề đầy đủ luôn đủ 50 điểm, không trùng câu, đáp án nằm trong lựa chọn', () => {
    for (const e of EXAMS) for (const sub of ['math', 'czech'] as const) for (let i = 0; i < 40; i++) {
      const rnd = seeded(i * 7 + e.id.charCodeAt(0) + sub.length)
      const qs = buildExam(e.id, sub, false, rnd)
      expect(examPoints(qs), `${e.id} ${sub}`).toBe(50)
      expect(new Set(qs.map((q) => q.ex.prompt.cs + JSON.stringify(q.ex.visual ?? ''))).size).toBe(qs.length)
      for (const q of qs) {
        if (q.ex.kind === 'choice') { expect(q.ex.choices).toContain(q.ex.answer); expect(new Set(q.ex.choices).size).toBe(q.ex.choices!.length) }
        expect(q.ex.kind).not.toBe('match')
        expect(sn(q.ex.skill), q.ex.skill).not.toBe(q.ex.skill)
      }
      const quick = buildExam(e.id, sub, true, rnd)
      expect(quick.length).toBeGreaterThanOrEqual(8)
    }
  })
})
