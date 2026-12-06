import type { T } from '../i18n'

export interface NoteItem {
  midi: number
  /** số phách: 1 = nốt đen, 2 = nốt trắng, 4 = nốt tròn, 0.5 = móc đơn */
  beats: number
  hand?: 'R' | 'L'
  finger?: number
  /** nếu có: phải bấm cả hợp âm này cùng lúc (midi = nốt gốc để hiển thị) */
  chord?: number[]
  /** tên hợp âm hiển thị, ví dụ "C", "Am" */
  label?: string
  /** ghi bằng dấu giáng (B♭ thay vì A♯) */
  flat?: boolean
}

export interface InfoStep {
  kind: 'info'
  title: T
  body: T
  highlight?: number[]
  demo?: NoteItem[]
  staff?: NoteItem[]
  clef?: 'treble' | 'bass'
}

/** Nhạc đệm: tên hợp âm + số phách, ví dụ "C:4 F:4 G:4 C:4" */
export type ChordTrack = { name: string; beats: number }[]

export interface PlayStep {
  kind: 'play'
  title: T
  hint?: T
  notes: NoteItem[]
  anyOctave?: boolean
  hideKeys?: boolean
  showStaff?: boolean
  clef?: 'treble' | 'bass'
  bpm?: number
  tempoOnly?: boolean
  /** số phách mỗi ô nhịp (gõ nhịp nhấn phách 1) */
  meter?: 2 | 3 | 4
  /** nhạc đệm khi chơi Theo nhịp */
  backing?: ChordTrack
  /** chia đoạn để luyện từng phần: chỉ số nốt bắt đầu mỗi đoạn (sau đoạn 0) */
  sections?: number[]
}

export interface QuizQuestion {
  prompt: T
  /** hiện 1–2 nốt trên khuông */
  staff?: NoteItem[]
  clef?: 'treble' | 'bass'
  /** nghe: app phát các nốt này */
  listen?: number[]
  /** tô sáng phím trên đàn minh hoạ */
  keys?: number[]
  /** số = tên nốt (hiện theo cách gọi tên nốt đang chọn: C D E… / Đô Rê Mi… / C D E… H) */
  options: (string | T | number)[]
  answer: number
  explain?: T
}
export interface QuizStep {
  kind: 'quiz'
  title: T
  questions: QuizQuestion[]
  /** số câu hỏi rút ngẫu nhiên mỗi lượt (mặc định tất cả) */
  pick?: number
}

export type Step = InfoStep | PlayStep | QuizStep

export interface Lesson {
  id: string
  title: T
  summary: T
  icon: string
  steps: Step[]
}

export interface Course {
  id: string
  title: T
  summary: T
  icon: string
  color: string
  lessons: Lesson[]
}

export type SongCategory = 'beginner' | 'children' | 'classical' | 'christmas' | 'folk' | 'czech'
export interface Song {
  id: string
  title: T
  composer: T
  difficulty: 1 | 2 | 3 | 4 | 5
  minutes: number
  category: SongCategory
  /** nhóm phụ (một bài có thể ở nhiều nhóm) */
  tags?: SongCategory[]
  right: PlayStep
  left?: PlayStep
}
