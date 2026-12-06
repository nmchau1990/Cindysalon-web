// Đề viết / nói theo thứ tiếng (Séc · Anh · Đức)
import type { CourseId } from './index'
import { SPEAK_TASKS, WRITE_TASKS, type SpeakTask, type WriteTask } from './produce'
import { EN_SPEAK, EN_WRITE } from './en/produce'
import { DE_SPEAK, DE_WRITE } from './de/produce'

export const PRODUCE: Record<CourseId, { write: WriteTask[]; speak: SpeakTask[] }> = {
  cs: { write: WRITE_TASKS, speak: SPEAK_TASKS },
  en: { write: EN_WRITE, speak: EN_SPEAK },
  de: { write: DE_WRITE, speak: DE_SPEAK },
}
export const ALL_WRITE = [...WRITE_TASKS, ...EN_WRITE, ...DE_WRITE]
export const ALL_SPEAK = [...SPEAK_TASKS, ...EN_SPEAK, ...DE_SPEAK]
