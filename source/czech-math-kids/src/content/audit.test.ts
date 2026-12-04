// Rà toàn bộ ngân hàng câu hỏi: chữ lỗi (undefined/NaN), đáp án không có trong lựa chọn, lựa chọn trùng,
// cùng một câu mà hai đáp án khác nhau (câu mơ hồ).
import { it, expect } from 'vitest'
import { LESSONS } from './curriculum'
import { seeded, norm } from '../engine/util'
import type { Exercise, Level } from '../types'

const levels: Level[] = ['easy', 'medium', 'hard']
const issues: Record<string, Set<string>> = {}
const add = (k: string, msg: string) => ((issues[k] ??= new Set()).add(msg))
const texts = (ex: Exercise) => [ex.prompt.cs, ex.prompt.vi, ex.hint.cs, ex.hint.vi, ex.explain.cs, ex.explain.vi, ...(ex.choices ?? []), ...(ex.fields ?? []).flatMap((f) => [f.answer, f.label?.cs ?? '', f.label?.vi ?? '', f.suffix ?? '']), ...(ex.pairs ?? []).flat()]

it('audit', () => {
  for (const L of LESSONS)
    for (const lv of levels) {
      const rnd = seeded(L.id.length * 31 + lv.length * 7 + 5)
      const seen = new Map<string, string>()
      for (let i = 0; i < 600; i++) {
        const ex = L.gen(lv, rnd)
        const id = `${L.id}/${lv}/${ex.skill}`
        for (const t of texts(ex)) {
          if (/undefined|NaN|Infinity|\[object|null/.test(t)) add('broken-text', `${id}: ${t}`)
          if (/\d\.\d{4,}|\d{5,}e|0000000\d/.test(t)) add('float-artifact', `${id}: ${t}`)
        }
        if (!ex.prompt.cs.trim() || !ex.prompt.vi.trim()) add('empty-prompt', id)
        if (!ex.explain.cs.trim() || !ex.explain.vi.trim()) add('empty-explain', id)
        const vis = JSON.stringify(ex.visual ?? '')
        let key = '', ans = ''
        if (ex.kind === 'choice') {
          const ch = ex.choices ?? []
          if (ch.length < 2) add('choice-few', `${id}: ${ex.prompt.cs}`)
          if (!ch.includes(ex.answer!)) add('choice-noanswer', `${id}: ${ex.prompt.cs} → ${ex.answer} ∉ ${ch.join(' | ')}`)
          const n = ch.map((c) => c.trim())
          if (new Set(n).size !== n.length) add('choice-dup', `${id}: ${ex.prompt.cs} [${ch.join(' | ')}]`)
          key = ex.prompt.cs + vis + [...ch].sort().join('|'); ans = ex.answer!
        } else if (ex.kind === 'input') {
          const fs = ex.fields ?? []
          if (!fs.length) add('input-nofields', id)
          for (const f of fs) {
            if (!f.answer.trim()) add('input-empty', `${id}: ${ex.prompt.cs}`)
            if (/^-?\d+\.\d+$/.test(f.answer)) add('dot-decimal', `${id}: ${ex.prompt.cs} → ${f.answer}`)
          }
          if (fs.length > 1 && fs.some((f) => !f.label) && new Set(fs.map((f) => f.answer)).size > 1) add('multi-field-nolabel', `${id}: ${ex.prompt.cs} → ${fs.map((f) => f.answer).join(' / ')}`)
          key = ex.prompt.cs + vis + fs.map((f) => f.label?.cs ?? '').join('|'); ans = fs.map((f) => norm(f.answer)).join('|')
        } else if (ex.kind === 'match') {
          const p = ex.pairs ?? []
          if (new Set(p.map((x) => norm(x[0]))).size !== p.length || new Set(p.map((x) => norm(x[1]))).size !== p.length) add('match-dup', `${id}: ${JSON.stringify(p)}`)
          continue
        }
        const prev = seen.get(key)
        if (prev !== undefined && prev !== ans) add('same-question-diff-answer', `${id}: ${ex.prompt.cs} ${vis.slice(0, 60)} → ${prev} vs ${ans}`)
        else seen.set(key, ans)
      }
    }
  expect(Object.fromEntries(Object.entries(issues).map(([k, v]) => [k, [...v].slice(0, 5)]))).toEqual({})
})
