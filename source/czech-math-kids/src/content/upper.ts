// Lớp 6–9 (2. stupeň ZŠ): gom tất cả bài học. Thứ tự trong mảng = thứ tự hiện trên trang chủ.
import type { Lesson } from '../types'
import { math67 } from './upper-math67'
import { math89 } from './upper-math89'
import { czechUpper } from './upper-czech'
import { langUpper } from './upper-lang'
import { sciUpper } from './upper-sci'
import { socUpper } from './upper-soc'

export const UPPER: Lesson[] = [...math67, ...math89, ...czechUpper, ...langUpper, ...sciUpper, ...socUpper]
