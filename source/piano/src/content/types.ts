import type { T } from '../i18n'

export interface NoteItem {
  midi: number
  /** số phách: 1 = nốt đen, 2 = nốt trắng, 4 = nốt tròn */
  beats: number
  hand?: 'R' | 'L'
  finger?: number
}

export interface InfoStep {
  kind: 'info'
  title: T
  body: T
  /** phím được tô sáng trên đàn minh hoạ */
  highlight?: number[]
  /** nút "Nghe mẫu" phát các nốt này */
  demo?: NoteItem[]
  /** hiện khuông nhạc với các nốt này */
  staff?: NoteItem[]
  clef?: 'treble' | 'bass'
}

export interface PlayStep {
  kind: 'play'
  title: T
  hint?: T
  notes: NoteItem[]
  /** chấp nhận cùng tên nốt ở mọi quãng tám (bài tìm phím) */
  anyOctave?: boolean
  /** ẩn tô sáng phím – phải đọc nốt trên khuông */
  hideKeys?: boolean
  showStaff?: boolean
  clef?: 'treble' | 'bass'
  /** có thì được chơi chế độ Theo nhịp; số phách/phút */
  bpm?: number
  /** bắt buộc chơi theo nhịp (bài học nhịp) */
  tempoOnly?: boolean
}

export type Step = InfoStep | PlayStep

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
  lessons: Lesson[]
}

export interface Song {
  id: string
  title: T
  composer: T
  difficulty: 1 | 2 | 3 | 4 | 5
  minutes: number
  category: 'beginner' | 'classical' | 'folk' | 'children'
  right: PlayStep
  left?: PlayStep
}
