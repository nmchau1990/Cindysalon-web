import { expect, test } from 'vitest'
import { ALL_ADULT_LESSONS } from '.'
import { theoryTr } from '../../components/TheoryList'

// mọi câu ví dụ trong phần ngữ pháp có bản dịch (trừ dòng chỉ là chữ cái / âm)
test('theory có bản dịch tiếng Việt', () => {
  const miss = ALL_ADULT_LESSONS.flatMap((l) => l.theory.filter((t) => !theoryTr(t) && /\p{L}{3,}/u.test(t.cs) && !/^[\p{L}ˇ´°]{1,2}( [\p{L}ˇ´°]{1,2})*$/u.test(t.cs)).map((t) => `${l.id}: ${t.cs}`))
  expect(miss.filter((m) => !/Ở Áo và miền Nam Đức/.test(m))).toEqual([])
})
