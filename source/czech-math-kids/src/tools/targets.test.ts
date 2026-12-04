// Công cụ cho đợt bổ sung câu hằng ngày: TARGETS=1 npx vitest run src/tools/targets.test.ts
// → ghi /tmp/targets.json: mỗi lớp các bài ít câu nhất (mã bài, môn, tên, số câu khác nhau, vài câu mẫu).
import { it } from 'vitest'
import { writeFileSync } from 'fs'
import { LESSONS } from '../content/curriculum'
import { findLesson } from '../content/exam'

it.runIf(process.env.TARGETS === '1')('targets', () => {
  const count = (id: string) => {
    const l = findLesson(id)!
    const s = new Set<string>(), samples: string[] = []
    for (let i = 0; i < 3000; i++) {
      const e = l.gen((['easy', 'medium', 'hard'] as const)[i % 3], Math.random)
      const k = e.prompt.cs + JSON.stringify(e.visual ?? '') + (e.answer ?? '')
      if (!s.has(k) && samples.length < 400) samples.push(e.prompt.cs)
      s.add(k)
    }
    return { n: s.size, samples }
  }
  const out: Record<string, unknown> = {}
  for (let g = 1; g <= 9; g++)
    out[`grade${g}`] = LESSONS.filter((l) => l.grade === g)
      .map((l) => ({ id: l.id, subject: l.subject ?? 'math', title: l.title.cs, ...count(l.id) }))
      .sort((a, b) => a.n - b.n)
  out.exam = ['ex8-math', 'ex6-math', 'ex4-math'].map((id) => ({ id, ...count(id) }))
  writeFileSync('/tmp/targets.json', JSON.stringify(out, null, 1))
}, 600000)
