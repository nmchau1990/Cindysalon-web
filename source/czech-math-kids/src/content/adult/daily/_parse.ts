// Đọc danh sách từ dạng văn bản, mỗi dòng:
//   từ | nghĩa tiếng Việt | emoji | dạng từ (số nhiều, quá khứ, biến thể Áo…) | câu ví dụ | dịch câu ví dụ
// Cột từ 3 trở đi có thể bỏ trống.
import type { DailyWord } from './index'
export const words = (text: string): DailyWord[] =>
  text.trim().split('\n').map((l) => l.split('|').map((s) => s.trim())).filter((p) => p[0] && p[1])
    .map(([cs, vi, e, g, exCs, exVi]) => ({
      cs, vi,
      ...(e ? { e } : {}),
      ...(g ? { g } : {}),
      ...(exCs ? { ex: { cs: exCs, vi: exVi ?? '' } } : {}),
    }))
