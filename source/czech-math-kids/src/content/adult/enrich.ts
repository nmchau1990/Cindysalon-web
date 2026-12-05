// Phần học thêm (bảng, hội thoại, bài đọc) gộp theo mã bài
import { ENRICH_A1 } from './enrich-a1'
import { ENRICH_A2 } from './enrich-a2'
import { ENRICH_B1 } from './enrich-b1'

export const ENRICH: Record<string, string> = { ...ENRICH_A1, ...ENRICH_A2, ...ENRICH_B1 }
