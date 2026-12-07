import { GRADES, type Grade, type Lesson, type Subject, type Topic } from '../types'
import { UPPER } from './upper'
import { grade1 } from './grade1'
import { grade2 } from './grade2'
import { grade3 } from './grade3'
import { grade4 } from './grade4'
import { czech } from './czech'
import { czech2 } from './czech2'
import { prvouka } from './prvouka'
import { priroda, vlast } from './science'
import { english } from './english'
import { grade1b } from './grade1b'
import { grade2b } from './grade2b'
import { grade3b } from './grade3b'
import { grade4b } from './grade4b'
import { grade5b } from './grade5b'
import { grade5 } from './grade5'
import { BANKED } from './bank'
import { EXTRA } from './bank-extra'
import { pick, shuffle } from '../engine/util'
import { ALL_ADULT_LESSONS as ADULT_LESSONS, adultById } from './adult'

// Bài tự sinh (Toán, Tiếng Séc…) có câu bổ sung → thỉnh thoảng ra câu bổ sung thay câu tự sinh
const withExtra = (l: Lesson): Lesson => {
  const x = EXTRA[l.id]
  if (!x || BANKED.has(l.id)) return l
  const lv = (level: string) => x[level === 'easy' ? 0 : level === 'medium' ? 1 : 2]
  return {
    ...l,
    gen(level, rnd) {
      const items = lv(level).length ? lv(level) : [...x[0], ...x[1], ...x[2]]
      if (!items.length || rnd() >= Math.min(0.5, items.length / (items.length + 30))) return l.gen(level, rnd)
      const [q, qv, a, wrong, ev] = pick(rnd, items)
      return {
        kind: 'choice', skill: `${l.id}-extra`, choices: shuffle(rnd, [a, ...wrong]), answer: a, prompt: { cs: q, vi: qv },
        hint: { cs: 'Přečti zadání ještě jednou pozorně.', vi: 'Đọc lại đề thật kỹ.' }, explain: { cs: `Správně: ${a}.`, vi: ev },
      }
    },
  }
}

export const LESSONS: Lesson[] = ([...grade1, ...grade1b, ...grade2, ...grade2b, ...grade3, ...grade3b, ...grade4, ...grade4b, ...grade5, ...grade5b, ...czech, ...czech2, ...prvouka, ...priroda, ...vlast, ...english, ...UPPER] as Lesson[]).map(withExtra)
export const lessonById = (id: string): Lesson | undefined => LESSONS.find((l) => l.id === id) ?? adultById(id)

// Môn học: hiện có Toán, các môn khác thêm sau (chỉ cần thêm nội dung, không sửa giao diện)
export const SUBJECTS: { id: Subject; icon: string; cs: string; vi: string }[] = [
  { id: 'math', icon: '🧮', cs: 'Matematika', vi: 'Toán' },
  { id: 'czech', icon: '📖', cs: 'Český jazyk', vi: 'Tiếng Séc' },
  { id: 'prvouka', icon: '🌳', cs: 'Prvouka', vi: 'Tự nhiên – Xã hội' },
  { id: 'priroda', icon: '🔬', cs: 'Přírodověda', vi: 'Khoa học' },
  { id: 'vlast', icon: '🏰', cs: 'Vlastivěda', vi: 'Lịch sử – Địa lý' },
  { id: 'english', icon: '🇬🇧', cs: 'Angličtina', vi: 'Tiếng Anh' },
  { id: 'nemcina', icon: '🇩🇪', cs: 'Němčina', vi: 'Tiếng Đức' },
  { id: 'dejepis', icon: '🏛️', cs: 'Dějepis', vi: 'Lịch sử' },
  { id: 'zemepis', icon: '🌍', cs: 'Zeměpis', vi: 'Địa lý' },
  { id: 'prirodopis', icon: '🦋', cs: 'Přírodopis', vi: 'Sinh học' },
  { id: 'fyzika', icon: '⚡', cs: 'Fyzika', vi: 'Vật lý' },
  { id: 'chemie', icon: '⚗️', cs: 'Chemie', vi: 'Hóa học' },
  { id: 'obcanka', icon: '⚖️', cs: 'Výchova k občanství', vi: 'Giáo dục công dân' },
  { id: 'adult', icon: '🌍', cs: 'Jazyky pro dospělé', vi: 'Ngoại ngữ người lớn' },
]

// Thứ tự bài theo lớp (khung RVP ZV; RVP chỉ quy định đầu ra cuối lớp 3 và cuối lớp 5,
// thứ tự cụ thể từng tháng do trường và bộ sách quyết định).
// Lớp 6–9: thứ tự = thứ tự bài trong các file nội dung (upper*.ts)
const ORDER: Partial<Record<Subject, Partial<Record<Grade, string[]>>>> = {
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
  prvouka: {
    1: ['p1-family', 'p1-school', 'p1-seasons', 'p1-safety'],
    2: ['p2-body', 'p2-animals', 'p2-plants', 'p2-months'],
    3: ['p3-czechia', 'p3-map', 'p3-nature', 'p3-health'],
    4: [], 5: [],
  },
  priroda: { 1: [], 2: [], 3: [], 4: ['pr4-eco', 'pr4-plants', 'pr4-matter', 'pr4-weather'], 5: ['pr5-body', 'pr5-space', 'pr5-energy', 'pr5-ecology'] },
  vlast: { 1: [], 2: [], 3: [], 4: ['v4-kraje', 'v4-geo', 'v4-neighbors', 'v4-state'], 5: ['v5-hist1', 'v5-hist2', 'v5-europe', 'v5-map'] },
  english: {
    1: [], 2: [],
    3: ['en3-colours', 'en3-numbers', 'en3-animals', 'en3-family'],
    4: ['en4-food', 'en4-school', 'en4-body', 'en4-verbs'],
    5: ['en5-days', 'en5-time', 'en5-grammar', 'en5-town'],
  },
}
const toTopics = (ids: string[]): Topic[] => ids.map((id) => ({ title: lessonById(id)!.title, lessonId: id }))
const ids = (sub: Subject, g: Grade) =>
  g <= 5 ? ORDER[sub]?.[g] ?? [] : LESSONS.filter((l) => l.grade === g && (l.subject ?? 'math') === sub).map((l) => l.id)
export const OUTLINE = Object.fromEntries(
  SUBJECTS.map((s) => [s.id, Object.fromEntries(GRADES.map((g) => [g, toTopics(ids(s.id, g))]))]),
) as Record<Subject, Record<Grade, Topic[]>>
// Môn có bài cho lớp này (trang chủ chỉ hiện những môn này)
export const subjectsFor = (g: Grade) => SUBJECTS.filter((s) => OUTLINE[s.id][g].length > 0)

// Tên kỹ năng tiếng Việt cho báo cáo: tên riêng nếu có, nếu không lấy tên bài học
import { SKILL_VI } from '../store/progress'
const SKILL_LESSON: Record<string, string> = {}
const SKILL_LESSON_CS: Record<string, string> = {}
for (const l of [...LESSONS, ...ADULT_LESSONS])
  for (const lv of ['easy', 'medium', 'hard'] as const)
    for (let i = 0; i < 25; i++) {
      const sk = l.gen(lv, Math.random).skill
      SKILL_LESSON[sk] ??= l.title.vi
      SKILL_LESSON_CS[sk] ??= l.title.cs
    }
// câu bổ sung (withExtra) có skill '<mã-bài>-extra' – hiếm khi lấy mẫu trúng, nên ghi tên sẵn
for (const l of LESSONS) { SKILL_LESSON[`${l.id}-extra`] ??= l.title.vi; SKILL_LESSON_CS[`${l.id}-extra`] ??= l.title.cs }
const PREFIX_CS: Record<string, string> = {}
const prefix = (sk: string) => sk.split('-').slice(0, 2).join('-')
const SKILL_PREFIX: Record<string, string> = {}
for (const [sk, t] of Object.entries(SKILL_LESSON)) SKILL_PREFIX[prefix(sk)] ??= t
for (const [sk, t] of Object.entries(SKILL_LESSON_CS)) PREFIX_CS[prefix(sk)] ??= t
// tên kỹ năng tiếng Séc (theo tên bài) cho giao diện tiếng Séc
export const skillNameCs = (sk: string) => SKILL_LESSON_CS[sk] ?? PREFIX_CS[prefix(sk)] ?? sk
export const skillName = (sk: string) => SKILL_VI[sk] ?? SKILL_LESSON[sk] ?? SKILL_PREFIX[prefix(sk)] ?? sk
