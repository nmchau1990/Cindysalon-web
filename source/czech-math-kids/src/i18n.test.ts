// Mọi câu tiếng Việt bọc bằng tx(...) phải có bản tiếng Séc.
import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync, statSync } from 'fs'
import { join } from 'path'
import { CS } from './i18n-cs'

const files = (d: string): string[] => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? files(join(d, f)) : /\.tsx?$/.test(f) && !f.endsWith('.test.ts') ? [join(d, f)] : []))

describe('bản dịch tiếng Séc', () => {
  it('không thiếu câu nào', () => {
    const missing: string[] = []
    for (const f of files(join(__dirname))) {
      const src = readFileSync(f, 'utf8')
      for (const m of src.matchAll(/\b(?:tx|both)\(\s*('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")/g)) {
        const k = m[1].slice(1, -1).replace(/\\'/g, "'").replace(/\\"/g, '"')
        if (k !== 'chuỗi tiếng Việt' && !(k in CS)) missing.push(`${f}: ${k}`)
      }
    }
    expect(missing).toEqual([])
  })
})
