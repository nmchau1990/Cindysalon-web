import type { Grade, Lesson, Subject, Topic } from '../types'
import { grade1 } from './grade1'
import { grade2 } from './grade2'
import { grade3 } from './grade3'
import { grade4 } from './grade4'
import { czech } from './czech'
import { czech2 } from './czech2'
import { grade1b } from './grade1b'
import { grade2b } from './grade2b'
import { grade3b } from './grade3b'
import { grade4b } from './grade4b'
import { grade5b } from './grade5b'
import { grade5 } from './grade5'

export const LESSONS: Lesson[] = [...grade1, ...grade1b, ...grade2, ...grade2b, ...grade3, ...grade3b, ...grade4, ...grade4b, ...grade5, ...grade5b, ...czech, ...czech2]
export const lessonById = (id: string) => LESSONS.find((l) => l.id === id)

// Môn học: hiện có Toán, các môn khác thêm sau (chỉ cần thêm nội dung, không sửa giao diện)
export const SUBJECTS = [
  { id: 'math' as Subject, icon: '🧮', cs: 'Matematika', vi: 'Toán', ready: true },
  { id: 'czech' as Subject, icon: '📖', cs: 'Český jazyk', vi: 'Tiếng Séc', ready: true },
  { id: 'prvouka' as string, icon: '🌳', cs: 'Prvouka / Přírodověda', vi: 'Tự nhiên – Xã hội', ready: false },
  { id: 'english' as string, icon: '🇬🇧', cs: 'Angličtina', vi: 'Tiếng Anh', ready: false },
]

// Thứ tự bài theo lớp (khung RVP ZV; RVP chỉ quy định đầu ra cuối lớp 3 và cuối lớp 5,
// thứ tự cụ thể từng tháng do trường và bộ sách quyết định).
const ORDER: Record<Subject, Record<Grade, string[]>> = {
  math: {
    1: ['g1-count20', 'g1-compare20', 'g1-add10', 'g1-add20', 'g1-word', 'g1-money', 'g1-shapes', 'g1-days'],
    2: ['g2-num100', 'g2-add100', 'g2-times25', 'g2-clock', 'g2-units', 'g2-segment', 'g2-word'],
    3: ['g3-num1000', 'g3-col1000', 'g3-times', 'g3-div', 'g3-divrem', 'g3-units', 'g3-perimeter', 'g3-word'],
    4: ['g4-million', 'g4-round', 'g4-mul', 'g4-div', 'g4-fractions', 'g4-units', 'g4-geometry', 'g4-word'],
    5: ['g5-big', 'g5-written', 'g5-order', 'g5-fractions', 'g5-decimals', 'g5-negative', 'g5-units', 'g5-area', 'g5-logic'],
  },
  czech: {
    1: ['cz1-letters', 'cz1-read', 'cz1-capitals'],
    2: ['cz2-abc', 'cz2-yi', 'cz2-vety', 'cz2-names'],
    3: ['cz3-vyjm-b', 'cz3-vyjm-lz', 'cz3-pairs', 'cz3-druhy'],
    4: ['cz4-druhy', 'cz4-stavba', 'cz4-slovesa', 'cz4-rod'],
    5: ['cz5-pady', 'cz5-vzory', 'cz5-shoda', 'cz5-rec'],
  },
}
const toTopics = (ids: string[]): Topic[] => ids.map((id) => ({ title: lessonById(id)!.title, lessonId: id }))
export const OUTLINE: Record<Subject, Record<Grade, Topic[]>> = {
  math: { 1: toTopics(ORDER.math[1]), 2: toTopics(ORDER.math[2]), 3: toTopics(ORDER.math[3]), 4: toTopics(ORDER.math[4]), 5: toTopics(ORDER.math[5]) },
  czech: { 1: toTopics(ORDER.czech[1]), 2: toTopics(ORDER.czech[2]), 3: toTopics(ORDER.czech[3]), 4: toTopics(ORDER.czech[4]), 5: toTopics(ORDER.czech[5]) },
}

// Tên kỹ năng tiếng Việt cho báo cáo: tên riêng nếu có, nếu không lấy tên bài học
import { SKILL_VI } from '../store/progress'
const SKILL_LESSON: Record<string, string> = {}
for (const l of LESSONS)
  for (const lv of ['easy', 'medium', 'hard'] as const)
    for (let i = 0; i < 25; i++) {
      const sk = l.gen(lv, Math.random).skill
      SKILL_LESSON[sk] ??= l.title.vi
    }
const prefix = (sk: string) => sk.split('-').slice(0, 2).join('-')
const SKILL_PREFIX: Record<string, string> = {}
for (const [sk, t] of Object.entries(SKILL_LESSON)) SKILL_PREFIX[prefix(sk)] ??= t
export const skillName = (sk: string) => SKILL_VI[sk] ?? SKILL_LESSON[sk] ?? SKILL_PREFIX[prefix(sk)] ?? sk
