// Tiếng Đức cho người lớn: danh sách bài theo trình độ (bổ sung theo 12 lĩnh vực Rahmencurriculum Integrationskurs)
import { DE_A1 } from './a1'
import { DE_A2 } from './a2'
import { DE_B1 } from './b1'
import { DE_B2 } from './b2'
import { DE_EXTRA } from './extra'

export const DE = { A1: DE_A1, A2: [...DE_A2, ...DE_EXTRA.A2], B1: [...DE_B1, ...DE_EXTRA.B1], B2: DE_B2 }
