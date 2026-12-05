// Tiếng Séc cho người lớn: danh sách bài theo trình độ + đề thi thử
import type { Exercise, Lesson } from '../../types'
import { shuffle } from '../../engine/util'
import { exKey } from '../../engine/recent'
import { A1 } from './a1'
import { A2 } from './a2'
import { B1 } from './b1'
import { A1B } from './a1b'
import { A2B } from './a2b'
import { A2C } from './a2c'
import { B1B } from './b1b'
import { REALIE_LESSONS } from './realie'
import { B2 } from './b2'
import type { Cefr } from './engine'
export { CEFRS, type Cefr, adultCount } from './engine'

export type AdultLessonT = (typeof A1)[number]
// thứ tự bài theo giáo trình (sylabus NPI ČR cho A2; B1 theo độ khó ngữ pháp)
const order = <T extends { id: string }>(all: T[], ids: string[]) => ids.map((id) => { const l = all.find((x) => x.id === id); if (!l) throw new Error(id); return l })
const A1ALL = order([...A1, ...A1B], ['cza1-hello', 'cza1-sounds', 'cza1-numbers', 'cza1-family', 'cza1-adj', 'cza1-time', 'cza1-day', 'cza1-verbs', 'cza1-shop', 'cza1-clothes', 'cza1-weather', 'cza1-home', 'cza1-city', 'cza1-free', 'cza1-forms'])
const A2ALL = order([...A2, ...A2B, ...A2C], ['cza2-akuz', 'cza2-past', 'cza2-plural', 'cza2-future', 'cza2-genitiv', 'cza2-lokal', 'cza2-instr', 'cza2-dates', 'cza2-doctor', 'cza2-modal', 'cza2-services', 'cza2-shopping', 'cza2-travel', 'cza2-work', 'cza2-dativ', 'cza2-school', 'cza2-pronouns', 'cza2-office', 'cza2-housing', 'cza2-holidays'])
const B1ALL = order([...B1, ...B1B], ['czb1-cases', 'czb1-aspect', 'czb1-verbsprep', 'czb1-cond', 'czb1-conj', 'czb1-speech', 'czb1-passive', 'czb1-numerals', 'czb1-motion', 'czb1-letter', 'czb1-career', 'czb1-business', 'czb1-health', 'czb1-law', 'czb1-society'])
export const ADULT: Record<Cefr, AdultLessonT[]> = { A1: A1ALL, A2: A2ALL, B1: [...B1ALL, ...REALIE_LESSONS], B2 }
export const ADULT_LESSONS: AdultLessonT[] = [...A1ALL, ...A2ALL, ...B1ALL, ...REALIE_LESSONS, ...B2]
export const isRealie = (id: string) => id.startsWith('czb1-r-')
export const adultById = (id: string) => ADULT_LESSONS.find((l) => l.id === id)

export const LEVEL_INFO: Record<Cefr, { icon: string; cs: string; vi: string; note: string }> = {
  A1: { icon: '🌱', cs: 'Začátečník', vi: 'Mới bắt đầu', note: 'Chào hỏi, số đếm, gia đình, mua sắm, điền đơn đơn giản.' },
  A2: { icon: '🏠', cs: 'Trvalý pobyt', vi: 'Thi thường trú', note: 'Mức bắt buộc để xin trú dài hạn (trvalý pobyt). Bác sĩ, cơ quan, thuê nhà, công việc, trường của con.' },
  B1: { icon: '🇨🇿', cs: 'Občanství', vi: 'Thi quốc tịch', note: 'Mức bắt buộc để xin quốc tịch Séc + bài thi kiến thức về Séc (reálie). Ngữ pháp nâng cao, viết thư, kinh doanh – thuế.' },
  B2: { icon: '🎓', cs: 'Pokročilý', vi: 'Nâng cao', note: 'Mức cho học đại học, công việc chuyên môn và người muốn nói tiếng Séc thành thạo: phân từ, câu điều kiện quá khứ, văn phong trang trọng, thành ngữ, luật lao động, báo chí – chính trị, môi trường, tài chính.' },
}

// Mức A1 mở cho mọi người; A2, B1 và thi thử cần chủ app duyệt (quyền „adult“)
// Mức học miễn phí cho mọi gia đình (05/12/2026: mở thêm A2 để học; thi thử A2–B2 vẫn cần chủ app mở)
export const FREE_LEVELS: Cefr[] = ['A1', 'A2']
export const levelFree = (c: Cefr) => FREE_LEVELS.includes(c)
export const adultFree = (lid: string) => /^cza[12]-/.test(lid)

export type AdultExamId = 'a1' | 'a2' | 'b1' | 'b2' | 'realie'
type Q = { ex: Exercise; lesson: Lesson; points?: number }
export const ADULT_EXAMS: { id: AdultExamId; icon: string; title: { cs: string; vi: string }; min: number; pass: number; desc: string; free?: boolean }[] = [
  { id: 'a1', icon: '🌱', title: { cs: 'Zkouška A1 nanečisto', vi: 'Thi thử A1 – kiểm tra đã qua A1 chưa' }, min: 30, pass: 60, free: true,
    desc: 'Từ vựng + ngữ pháp + đọc + nghe (25 câu, 30 phút) lấy từ cả 15 bài A1. Đạt ≥ 60 % là đã nắm A1, có thể chuyển sang A2.' },
  { id: 'a2', icon: '🏠', title: { cs: 'Zkouška A2 nanečisto', vi: 'Thi thử A2 – thường trú' }, min: 40, pass: 60,
    desc: 'Đọc hiểu + ngữ pháp + nghe (30 câu, 40 phút). Bài thi thật còn phần viết và nói – luyện thêm với người thật.' },
  { id: 'b1', icon: '🇨🇿', title: { cs: 'Zkouška B1 nanečisto', vi: 'Thi thử B1 – quốc tịch (tiếng Séc)' }, min: 50, pass: 60,
    desc: 'Đọc hiểu + ngữ pháp + nghe (35 câu, 50 phút). Bài thi thật còn phần viết (60 phút) và nói.' },
  { id: 'b2', icon: '🎓', title: { cs: 'Zkouška B2 nanečisto', vi: 'Thi thử B2 – nâng cao' }, min: 60, pass: 60,
    desc: 'Đọc hiểu + ngữ pháp + từ vựng + nghe (40 câu, 60 phút) lấy chủ yếu từ 10 bài B2, có câu B1 khó. Bài thi B2 thật còn phần viết và nói – luyện ở ✍️ Psaní và 🗣️ Mluvení.' },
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
  if (id === 'realie') {
    // như đề thật: câu rải đều các chủ đề (7 bài × 4–5 câu)
    const per = [5, 4, 4, 5, 4, 5, 3]
    return REALIE_LESSONS.flatMap((l, i) => draw([l], per[i], (e) => !isVocab(e) && !isListen(e) && !e.skill.endsWith('-read'), ['easy', 'medium', 'hard', 'medium'], avoid, seen))
  }
  if (id === 'a1') {
    const words = draw(A1ALL, 5, isVocab, ['easy', 'medium'], avoid, seen)
    const read = draw(A1ALL, 12, (e) => !isListen(e) && !isVocab(e), ['easy', 'medium', 'hard'], avoid, seen)
    const hear = draw(A1ALL, 8, isListen, ['easy', 'medium'], avoid, seen)
    return [...shuffle(Math.random, [...words, ...read]), ...hear]
  }
  if (id === 'a2') {
    const read = draw([...A2ALL, ...A2ALL, ...A1ALL], 20, (e) => !isListen(e), ['medium', 'hard'], avoid, seen)
    const hear = draw([...A2ALL, ...A1ALL], 10, isListen, ['medium', 'hard'], avoid, seen)
    return [...shuffle(Math.random, read), ...hear]
  }
  if (id === 'b2') {
    const read = draw([...B2, ...B2, ...B2, ...B1ALL], 30, (e) => !isListen(e), ['medium', 'hard', 'hard'], avoid, seen)
    const hear = draw([...B2, ...B2, ...B1ALL], 10, isListen, ['medium', 'hard'], avoid, seen)
    return [...shuffle(Math.random, read), ...hear]
  }
  const read = draw([...B1ALL, ...B1ALL, ...A2ALL], 25, (e) => !isListen(e), ['medium', 'hard', 'hard'], avoid, seen)
  const hear = draw([...B1ALL, ...A2ALL], 10, isListen, ['medium', 'hard'], avoid, seen)
  return [...shuffle(Math.random, read), ...hear]
}
