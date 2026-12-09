import { describe, expect, it } from 'vitest'
import { ADULT, CEFRS } from '.'
import { tvi } from './table-vi'

const VI = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i
describe('bảng bài người lớn có tiếng Việt', () => {
  it('mọi tiêu đề bảng có nghĩa tiếng Việt', () => {
    const miss: string[] = []
    for (const c of CEFRS) for (const l of ADULT[c]) for (const t of l.data.tables) if (!VI.test(t.title) && !tvi(t.title)) miss.push(t.title)
    expect(miss).toEqual([])
  })
})
