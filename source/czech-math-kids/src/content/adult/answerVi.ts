// Nghĩa tiếng Việt của đáp án (người lớn): từ trong kho từ, hoặc answerVi của câu hỏi
import type { Exercise } from '../../types'
import { WORD_BANKS } from './words'

let WORD_VI: Map<string, string> | null = null
export const wordVi = (cs: string) => {
  if (!WORD_VI) WORD_VI = new Map(Object.values(WORD_BANKS).flat().map((w) => [w.cs.toLowerCase(), w.vi]))
  return WORD_VI.get(cs.trim().toLowerCase()) ?? ''
}
export const answerVi = (ex: Exercise) => (ex.answerVi && ex.answerVi !== ex.answer ? ex.answerVi : ex.kind === 'choice' && ex.answer ? wordVi(ex.answer) : '')
