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
