// Câu hỏi bổ sung hằng ngày: mỗi ngày một file d-YYYY-MM-DD.ts (export default { 'mã-bài': parseItems(`...`) }).
// File mới được Vite tự nạp, không cần sửa chỗ khác.
import type { X } from '../more/parse'

const mods = import.meta.glob('./d-*.ts', { eager: true }) as Record<string, { default: Record<string, X> }>
export const DAILY: Record<string, X> = {}
for (const m of Object.values(mods))
  for (const [id, x] of Object.entries(m.default)) {
    const c = (DAILY[id] ??= [[], [], []])
    c[0].push(...x[0]); c[1].push(...x[1]); c[2].push(...x[2])
  }
