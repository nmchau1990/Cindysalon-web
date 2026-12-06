// Thứ tiếng người lớn đang học (Séc / Anh / Đức) – nhớ theo từng hồ sơ, trên máy này
import { useSyncExternalStore } from 'react'
import type { CourseId } from '../content/adult'

const KEY = (sid: string) => `cmk-course-${sid}`
let ver = 0
const subs = new Set<() => void>()
export const useCourseVer = () => useSyncExternalStore((cb) => (subs.add(cb), () => subs.delete(cb)), () => ver)
export const getCourseId = (sid: string): CourseId => {
  try { const v = localStorage.getItem(KEY(sid)); return v === 'en' || v === 'de' ? v : 'cs' } catch { return 'cs' }
}
export const setCourseId = (sid: string, c: CourseId) => {
  try { localStorage.setItem(KEY(sid), c) } catch { /* bỏ qua */ }
  ver++; subs.forEach((f) => f())
}

// Mức bắt đầu của người học (đã học A1 ở nơi khác thì chọn A2/B1…): thử thách hôm nay và từ mới bắt đầu từ mức này.
// Đặt bằng nút „Học từ mức“ trên thẻ thử thách hoặc nút „Học mức …“ sau bài kiểm tra trình độ. Nhớ theo hồ sơ + thứ tiếng, trên máy này.
const LV = ['A1', 'A2', 'B1', 'B2'] as const
type Lv = (typeof LV)[number]
const SKEY = (sid: string, c: CourseId) => `cmk-start-${sid}-${c}`
export const getStartLv = (sid: string, c: CourseId): Lv => {
  try { const v = localStorage.getItem(SKEY(sid, c)); return (LV as readonly string[]).includes(v ?? '') ? (v as Lv) : 'A1' } catch { return 'A1' }
}
export const setStartLv = (sid: string, c: CourseId, lv: Lv) => {
  try { localStorage.setItem(SKEY(sid, c), lv) } catch { /* bỏ qua */ }
  ver++; subs.forEach((f) => f())
}
