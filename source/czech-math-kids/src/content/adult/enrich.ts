// Phần học thêm (bảng, hội thoại, bài đọc) gộp theo mã bài
// + câu hỏi bổ sung hằng ngày: daily/q-YYYY-MM-DD.ts → export default { 'mã-bài': `# easy\n...` } (mọi thứ tiếng)
import { ENRICH_A1 } from './enrich-a1'
import { ENRICH_A2 } from './enrich-a2'
import { ENRICH_B1 } from './enrich-b1'

export const ENRICH: Record<string, string> = { ...ENRICH_A1, ...ENRICH_A2, ...ENRICH_B1 }

const qmods = import.meta.glob('./daily/q-*.ts', { eager: true }) as Record<string, { default: Record<string, string> }>
for (const k of Object.keys(qmods).sort())
  for (const [id, text] of Object.entries(qmods[k].default)) ENRICH[id] = (ENRICH[id] ?? '') + '\n' + text
