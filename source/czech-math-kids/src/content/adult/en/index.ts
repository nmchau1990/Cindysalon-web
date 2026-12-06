// Tiếng Anh cho người lớn: danh sách bài theo trình độ (+ chủ đề đời sống theo khung UK ESOL / Life in the UK)
import { EN_A1 } from './a1'
import { EN_A2 } from './a2'
import { EN_B1 } from './b1'
import { EN_B2 } from './b2'
import { EN_EXTRA } from './extra'

export const EN = { A1: EN_A1, A2: [...EN_A2, ...EN_EXTRA.A2], B1: [...EN_B1, ...EN_EXTRA.B1], B2: EN_B2 }
