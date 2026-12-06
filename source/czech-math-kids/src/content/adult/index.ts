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
import type { ALang, Cefr } from './engine'
import { CEFRS, langOfId } from './engine'
import { EN } from './en'
import { DE } from './de'
export { CEFRS, type Cefr, type ALang, adultCount, langOfId } from './engine'

export type AdultLessonT = (typeof A1)[number]
// thứ tự bài theo giáo trình (sylabus NPI ČR cho A2; B1 theo độ khó ngữ pháp)
const order = <T extends { id: string }>(all: T[], ids: string[]) => ids.map((id) => { const l = all.find((x) => x.id === id); if (!l) throw new Error(id); return l })
const A1ALL = order([...A1, ...A1B], ['cza1-hello', 'cza1-sounds', 'cza1-numbers', 'cza1-family', 'cza1-adj', 'cza1-time', 'cza1-day', 'cza1-verbs', 'cza1-shop', 'cza1-clothes', 'cza1-weather', 'cza1-home', 'cza1-city', 'cza1-free', 'cza1-forms'])
const A2ALL = order([...A2, ...A2B, ...A2C], ['cza2-akuz', 'cza2-past', 'cza2-plural', 'cza2-future', 'cza2-genitiv', 'cza2-lokal', 'cza2-instr', 'cza2-dates', 'cza2-doctor', 'cza2-modal', 'cza2-services', 'cza2-shopping', 'cza2-travel', 'cza2-work', 'cza2-dativ', 'cza2-school', 'cza2-pronouns', 'cza2-office', 'cza2-housing', 'cza2-holidays'])
const B1ALL = order([...B1, ...B1B], ['czb1-cases', 'czb1-aspect', 'czb1-verbsprep', 'czb1-cond', 'czb1-conj', 'czb1-speech', 'czb1-passive', 'czb1-numerals', 'czb1-motion', 'czb1-letter', 'czb1-career', 'czb1-business', 'czb1-health', 'czb1-law', 'czb1-society'])
export const ADULT: Record<Cefr, AdultLessonT[]> = { A1: A1ALL, A2: A2ALL, B1: [...B1ALL, ...REALIE_LESSONS], B2 }
export const ADULT_LESSONS: AdultLessonT[] = [...A1ALL, ...A2ALL, ...B1ALL, ...REALIE_LESSONS, ...B2]
export const isRealie = (id: string) => id.startsWith('czb1-r-')
export const adultById = (id: string) => ALL_ADULT_LESSONS.find((l) => l.id === id)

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
export const adultFree = (lid: string) => /^(cz|en|de)a[12]-/.test(lid)

export type AdultExamId = string // a1 a2 b1 b2 realie (Séc) · en-a1 … · de-a1 …
export type Q = { ex: Exercise; lesson: Lesson; points?: number }
export type ExamDef = { id: AdultExamId; icon: string; title: { cs: string; vi: string }; min: number; pass: number; desc: string; free?: boolean }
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
export const draw = (pool: Lesson[], n: number, ok: (ex: Exercise) => boolean, levels: ('easy' | 'medium' | 'hard')[], avoid: Set<string>, seen: Set<string>): Q[] => {
  const out: Q[] = []
  for (const allowRecent of [false, true]) {
    let guard = 0
    while (out.length < n && guard++ < n * 200) {
      const lesson = pool[Math.floor(Math.random() * pool.length)]
      const ex = lesson.gen(levels[Math.floor(Math.random() * levels.length)], Math.random)
      const key = ex.prompt.cs + '|' + (ex.speak?.text ?? '') + '|' + (ex.answer ?? '')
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

// ================= Nhiều thứ tiếng: Séc · Anh · Đức (cùng engine, cùng giao diện) =================
export type CourseId = ALang
type Labels = { hello: string; plan: string; exam: string; write: string; speak: string; mistakes: string; level: string; grammar: string; pron: string; chat: string; remember: string; noMistakes: string; myMistakes: string; placement: string; grammarBook: string; great: [string, string, string]; writeHere: string; answer: string; startLv: string; yourLv: (c: string) => string; pronTip: string; search: string; modelNote: string }
export type Course = { id: CourseId; lang: ALang; rec: string; flag: string; vi: string; native: string; levels: Record<Cefr, AdultLessonT[]>; info: typeof LEVEL_INFO; exams: ExamDef[]; build: (id: AdultExamId, avoid?: Set<string>) => Q[]; t: Labels }

const CS_T: Labels = { hello: 'Ahoj', plan: 'Dnešní plán', exam: 'Zkouška nanečisto', write: 'Psaní', speak: 'Mluvení', mistakes: 'Chyby', level: 'Úroveň', grammar: 'Gramatika', pron: 'Výslovnost', chat: 'Rozhovor', remember: 'Zapamatujte si', noMistakes: 'Žádné chyby!', myMistakes: 'Moje chyby', placement: 'Rozřazovací test', grammarBook: 'Přehled gramatiky', great: ['Výborně!', 'Skoro!', 'Ještě jednou'], writeHere: 'Pište česky…', answer: 'Odpověď…', startLv: 'Začínáme od A1', yourLv: (c) => `Vaše úroveň: ${c}`, pronTip: 'ř, ch, nguyên âm dài – ngắn', search: 'Tìm: cách 4, kdyby, minulý čas, předložky…', modelNote: 'Bài mẫu viết theo ngôi nữ; nam đổi: byla → byl, ráda → rád, chtěla bych → chtěl bych.' }

// đề thi thử chung cho tiếng Anh / tiếng Đức: A1 miễn phí, A2–B2 cần chủ app mở
const examDefs = (c: 'en' | 'de'): ExamDef[] => {
  const n = c === 'en' ? 'tiếng Anh' : 'tiếng Đức'
  const T = c === 'en' ? ['Mock exam', 'A1 test'] : ['Probeprüfung', 'Test A1']
  return [
    { id: `${c}-a1`, icon: '🌱', title: { cs: `${T[1]}`, vi: `Thi thử A1 ${n} – kiểm tra đã qua A1 chưa` }, min: 30, pass: 60, free: true, desc: 'Từ vựng + ngữ pháp + đọc + nghe (25 câu, 30 phút) lấy từ các bài A1. Đạt ≥ 60 % là đã nắm A1.' },
    { id: `${c}-a2`, icon: '🏠', title: { cs: `${T[0]} A2`, vi: `Thi thử A2 ${n}` }, min: 40, pass: 60, desc: c === 'en' ? 'Đọc + ngữ pháp + nghe (30 câu, 40 phút), dạng giống Cambridge A2 Key.' : 'Đọc + ngữ pháp + nghe (30 câu, 40 phút), dạng giống Goethe/ÖSD A2.' },
    { id: `${c}-b1`, icon: '🎒', title: { cs: `${T[0]} B1`, vi: `Thi thử B1 ${n}` }, min: 50, pass: 60, desc: c === 'en' ? 'Đọc + ngữ pháp + nghe (35 câu, 50 phút), dạng giống Cambridge B1 Preliminary. Phần viết và nói luyện ở ✍️ và 🗣️.' : 'Đọc + ngữ pháp + nghe (35 câu, 50 phút), dạng giống Goethe/ÖSD B1 (mức thường cần cho định cư, quốc tịch ở Đức/Áo). Viết và nói luyện ở ✍️ và 🗣️.' },
    { id: `${c}-b2`, icon: '🎓', title: { cs: `${T[0]} B2`, vi: `Thi thử B2 ${n}` }, min: 60, pass: 60, desc: c === 'en' ? 'Đọc + ngữ pháp + từ vựng + nghe (40 câu, 60 phút), dạng giống Cambridge B2 First / IELTS 5.5–6.5.' : 'Đọc + ngữ pháp + từ vựng + nghe (40 câu, 60 phút), dạng giống Goethe B2.' },
  ]
}
const buildCourseExam = (L: Record<Cefr, AdultLessonT[]>) => (id: AdultExamId, avoid: Set<string> = new Set()): Q[] => {
  const seen = new Set<string>()
  const lv = id.slice(3)
  if (lv === 'a1') {
    const words = draw(L.A1, 5, isVocab, ['easy', 'medium'], avoid, seen)
    const read = draw(L.A1, 12, (e) => !isListen(e) && !isVocab(e), ['easy', 'medium', 'hard'], avoid, seen)
    const hear = draw(L.A1, 8, isListen, ['easy', 'medium'], avoid, seen)
    return [...shuffle(Math.random, [...words, ...read]), ...hear]
  }
  const [main, prev, nr, nh] = lv === 'a2' ? [L.A2, L.A1, 20, 10] as const : lv === 'b1' ? [L.B1, L.A2, 25, 10] as const : [L.B2, L.B1, 30, 10] as const
  const read = draw([...main, ...main, ...main, ...prev], nr, (e) => !isListen(e), ['medium', 'hard', 'hard'], avoid, seen)
  const hear = draw([...main, ...main, ...prev], nh, isListen, ['medium', 'hard'], avoid, seen)
  return [...shuffle(Math.random, read), ...hear]
}

export const COURSES: Record<CourseId, Course> = {
  cs: { id: 'cs', lang: 'cs', rec: 'cs-CZ', flag: '🇨🇿', vi: 'tiếng Séc', native: 'Čeština', levels: ADULT, info: LEVEL_INFO, exams: ADULT_EXAMS, build: (id, avoid) => buildAdultExam(id, avoid), t: CS_T },
  en: {
    id: 'en', lang: 'en', rec: 'en-GB', flag: '🇬🇧', vi: 'tiếng Anh', native: 'English', levels: EN, exams: examDefs('en'), build: buildCourseExam(EN),
    info: {
      A1: { icon: '🌱', cs: 'Beginner', vi: 'Mới bắt đầu', note: 'Chào hỏi, số, gia đình, giờ giấc, mua sắm – đủ để giao tiếp đơn giản khi đi du lịch, nói chuyện với khách.' },
      A2: { icon: '🏠', cs: 'Elementary', vi: 'Sơ cấp', note: 'Quá khứ, tương lai, so sánh, công việc, sức khỏe, đi lại. Tương đương Cambridge A2 Key.' },
      B1: { icon: '🎒', cs: 'Intermediate', vi: 'Trung cấp', note: 'Hiện tại hoàn thành, câu điều kiện, bị động, email công việc, phục vụ khách. Tương đương Cambridge B1 Preliminary / IELTS 4.0–5.0.' },
      B2: { icon: '🎓', cs: 'Upper-intermediate', vi: 'Trung cao cấp', note: 'Câu điều kiện hỗn hợp, lời nói gián tiếp, cụm động từ, viết luận, họp – đàm phán. Tương đương Cambridge B2 First / IELTS 5.5–6.5.' },
    },
    t: { hello: 'Hello', plan: "Today's plan", exam: 'Mock exams', write: 'Writing', speak: 'Speaking', mistakes: 'Mistakes', level: 'Level', grammar: 'Grammar', pron: 'Pronunciation', chat: 'Conversation', remember: 'Remember', noMistakes: 'No mistakes!', myMistakes: 'My mistakes', placement: 'Placement test', grammarBook: 'Grammar reference', great: ['Excellent!', 'Almost!', 'Try again'], writeHere: 'Write in English…', answer: 'Your answer…', startLv: "Let's start at A1", yourLv: (c) => `Your level: ${c}`, pronTip: 'th, w – v, âm cuối -s / -ed, trọng âm', search: 'Tìm: present perfect, if, passive, thì quá khứ…', modelNote: '' },
  },
  de: {
    id: 'de', lang: 'de', rec: 'de-DE', flag: '🇩🇪', vi: 'tiếng Đức', native: 'Deutsch', levels: DE, exams: examDefs('de'), build: buildCourseExam(DE),
    info: {
      A1: { icon: '🌱', cs: 'Anfänger', vi: 'Mới bắt đầu', note: 'Chào hỏi, số, gia đình, giờ hẹn, mua sắm, giống der/die/das. Tương đương Goethe A1 (thi đoàn tụ gia đình).' },
      A2: { icon: '🏠', cs: 'Grundstufe', vi: 'Sơ cấp', note: 'Thì Perfekt, Dativ, động từ tách, bác sĩ, công việc, nhà ở. Tương đương Goethe/ÖSD A2.' },
      B1: { icon: '🎒', cs: 'Mittelstufe', vi: 'Trung cấp', note: 'Mệnh đề phụ (weil, dass, wenn), Präteritum, Konjunktiv II, thư trang trọng. Mức thường được yêu cầu khi xin định cư lâu dài hoặc quốc tịch ở Đức, Áo.' },
      B2: { icon: '🎓', cs: 'Oberstufe', vi: 'Trung cao cấp', note: 'Bị động, mệnh đề quan hệ, Konjunktiv I, danh từ hóa, văn phong công việc. Tương đương Goethe B2.' },
    },
    t: { hello: 'Hallo', plan: 'Tagesplan', exam: 'Probeprüfungen', write: 'Schreiben', speak: 'Sprechen', mistakes: 'Fehler', level: 'Niveau', grammar: 'Grammatik', pron: 'Aussprache', chat: 'Gespräch', remember: 'Merke', noMistakes: 'Keine Fehler!', myMistakes: 'Meine Fehler', placement: 'Einstufungstest', grammarBook: 'Grammatikübersicht', great: ['Super!', 'Fast!', 'Noch einmal'], writeHere: 'Schreib auf Deutsch…', answer: 'Deine Antwort…', startLv: 'Wir beginnen mit A1', yourLv: (c) => `Dein Niveau: ${c}`, pronTip: 'ü, ö, ä, ch, r cuối, s đầu = „z“, nguyên âm dài – ngắn', search: 'Tìm: Dativ, Perfekt, weil, der/die/das…', modelNote: '' },
  },
}
export const COURSE_IDS: CourseId[] = ['cs', 'en', 'de']
export const courseOf = (lessonOrSkillId: string): Course => COURSES[langOfId(lessonOrSkillId)]
export const ALL_ADULT_LESSONS: AdultLessonT[] = [...ADULT_LESSONS, ...CEFRS.flatMap((c) => EN[c]), ...CEFRS.flatMap((c) => DE[c])]
export const ALL_EXAMS: ExamDef[] = COURSE_IDS.flatMap((c) => COURSES[c].exams)
// lượt học không gắn bài (từ mới, viết, nói, kiểm tra trình độ…) thuộc thứ tiếng nào
export const courseOfAttempt = (lessonId: string): CourseId => {
  const m = lessonId.match(/^(?:adexam|words:(?:new|review)|adplace|adpron|adchat):(en|de)\b/) ?? lessonId.match(/^ad(?:write|speak):[ws]-(en|de)-/)
  return m ? (m[1] as CourseId) : langOfId(lessonId)
}
