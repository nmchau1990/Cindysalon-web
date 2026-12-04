// Bài kiểm tra / thi thử đang làm dở: lưu trên máy sau mỗi câu, tải lại trang vẫn làm tiếp (đồng hồ vẫn chạy theo giờ thật).
import type { Exercise } from '../types'

export type SavedTest = {
  sid: string
  lessonId: string // bài đang mở (hoặc bài đầu của đề thi thử)
  qs: { ex: Exercise; lid: string; points?: number }[]
  min: number
  scope: 'lesson' | 'grade'
  diff: string
  exam?: { lessonId: string }
  started: number
  vals: string[][]
}

const KEY = 'cmk-active-test'

export const loadActiveTest = (): SavedTest | null => {
  try {
    const t = JSON.parse(localStorage.getItem(KEY) ?? 'null') as SavedTest | null
    // hết giờ quá 10 phút thì bỏ (không tự nộp một bài đã bỏ dở từ lâu)
    return t && Date.now() - t.started < t.min * 60000 + 600000 ? t : null
  } catch { return null }
}
export const saveActiveTest = (t: SavedTest) => { try { localStorage.setItem(KEY, JSON.stringify(t)) } catch { /* đầy bộ nhớ – bỏ qua */ } }
export const clearActiveTest = () => { try { localStorage.removeItem(KEY) } catch { /* bỏ qua */ } }
