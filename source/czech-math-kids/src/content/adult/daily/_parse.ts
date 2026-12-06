// Đọc danh sách từ dạng văn bản: mỗi dòng „từ | nghĩa tiếng Việt | emoji?“
import type { DailyWord } from './index'
export const words = (text: string): DailyWord[] =>
  text.trim().split('\n').map((l) => l.split('|').map((s) => s.trim())).filter((p) => p[0] && p[1])
    .map(([cs, vi, e]) => (e ? { cs, vi, e } : { cs, vi }))
