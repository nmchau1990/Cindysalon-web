// Tiếng Séc cho người lớn: danh sách bài theo trình độ + đề thi thử
import type { Exercise, Lesson } from '../../types'
import { shuffle } from '../../engine/util'
import { exKey } from '../../engine/recent'
import { A1 } from './a1'
import { A2 } from './a2'
import { B1 } from './b1'
import { REALIE } from './realie'
import type { Cefr } from './engine'
export { CEFRS, type Cefr, adultCount } from './engine'

export type AdultLessonT = (typeof A1)[number]
export const ADULT: Record<Cefr, AdultLessonT[]> = { A1, A2, B1: [...B1, REALIE] }
export const ADULT_LESSONS: AdultLessonT[] = [...A1, ...A2, ...B1, REALIE]
export const adultById = (id: string) => ADULT_LESSONS.find((l) => l.id === id)

export const LEVEL_INFO: Record<Cefr, { icon: string; cs: string; vi: string; note: string }> = {
  A1: { icon: '🌱', cs: 'Začátečník', vi: 'Mới bắt đầu', note: 'Chào hỏi, số đếm, gia đình, mua sắm, điền đơn đơn giản.' },
  A2: { icon: '🏠', cs: 'Trvalý pobyt', vi: 'Thi thường trú', note: 'Mức bắt buộc để xin trú dài hạn (trvalý pobyt). Bác sĩ, cơ quan, thuê nhà, công việc, trường của con.' },
  B1: { icon: '🇨🇿', cs: 'Občanství', vi: 'Thi quốc tịch', note: 'Mức bắt buộc để xin quốc tịch Séc + bài thi kiến thức về Séc (reálie). Ngữ pháp nâng cao, viết thư, kinh doanh – thuế.' },
}

// Mức A1 mở cho mọi người; A2, B1 và thi thử cần chủ app duyệt (quyền „adult“)
export const adultFree = (lid: string) => lid.startsWith('cza1-')

export type AdultExamId = 'a2' | 'b1' | 'realie'
type Q = { ex: Exercise; lesson: Lesson; points?: number }
export const ADULT_EXAMS: { id: AdultExamId; icon: string; title: { cs: string; vi: string }; min: number; pass: number; desc: string }[] = [
  { id: 'a2', icon: '🏠', title: { cs: 'Zkouška A2 nanečisto', vi: 'Thi thử A2 – thường trú' }, min: 40, pass: 60,
    desc: 'Đọc hiểu + ngữ pháp + nghe (30 câu, 40 phút). Bài thi thật còn phần viết và nói – luyện thêm với người thật.' },
  { id: 'b1', icon: '🇨🇿', title: { cs: 'Zkouška B1 nanečisto', vi: 'Thi thử B1 – quốc tịch (tiếng Séc)' }, min: 50, pass: 60,
    desc: 'Đọc hiểu + ngữ pháp + nghe (35 câu, 50 phút). Bài thi thật còn phần viết (60 phút) và nói.' },
  { id: 'realie', icon: '📜', title: { cs: 'Test z českých reálií', vi: 'Thi thử kiến thức về Séc (reálie)' }, min: 30, pass: 60,
    desc: '30 câu, 30 phút, mỗi câu 1 điểm – giống bài thi thật. Đạt khi đúng khoảng 60 % (18/30).' },
]
export const adultExamLessonId = (id: AdultExamId) => `adexam:${id}`

const isListen = (ex: Exercise) => ex.skill.endsWith('-listen')
const isVocab = (ex: Exercise) => ex.skill.endsWith('-vocab')

// lấy n câu khác nhau từ một nhóm bài theo điều kiện, tránh câu đã làm gần đây
const draw = (pool: Lesson[], n: number, ok: (ex: Exercise) => boolean, levels: ('easy' | 'medium' | 'hard')[], avoid: Set<string>, seen: Set<string>): Q[] => {
  const out: Q[] = []
  for (const allowRecent of [false, true]) {
    let guard = 0
    while (out.length < n && guard++ < n * 200) {
      const lesson = pool[Math.floor(Math.random() * pool.length)]
      const ex = lesson.gen(levels[Math.floor(Math.random() * levels.length)], Math.random)
      const key = ex.prompt.cs + '|' + (ex.speak?.text ?? '')
      if (!ok(ex) || seen.has(key) || (!allowRecent && avoid.has(exKey(ex)))) continue
      seen.add(key); out.push({ ex, lesson, points: 1 })
    }
  }
  return out
}

export const buildAdultExam = (id: AdultExamId, avoid: Set<string> = new Set()): Q[] => {
  const seen = new Set<string>()
  if (id === 'realie') return draw([REALIE], 30, (e) => !isVocab(e) && !isListen(e), ['easy', 'medium', 'hard', 'medium'], avoid, seen)
  if (id === 'a2') {
    const read = draw([...A2, ...A2, ...A1], 20, (e) => !isListen(e), ['medium', 'hard'], avoid, seen)
    const hear = draw([...A2, ...A1], 10, isListen, ['medium', 'hard'], avoid, seen)
    return [...shuffle(Math.random, read), ...hear]
  }
  const read = draw([...B1, ...B1, ...A2], 25, (e) => !isListen(e), ['medium', 'hard', 'hard'], avoid, seen)
  const hear = draw([...B1, ...A2], 10, isListen, ['medium', 'hard'], avoid, seen)
  return [...shuffle(Math.random, read), ...hear]
}
