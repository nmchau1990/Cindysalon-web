// Thang điểm 5 của trường Séc (1 = tốt nhất, 5 = kém nhất).
// Ngưỡng % phổ biến ở trường tiểu học Séc; mỗi trường có thể khác đôi chút.
export const ZNAMKY = [
  { z: 1, min: 90, cs: 'výborně', vi: 'Xuất sắc' },
  { z: 2, min: 75, cs: 'chvalitebně', vi: 'Giỏi' },
  { z: 3, min: 50, cs: 'dobře', vi: 'Khá' },
  { z: 4, min: 30, cs: 'dostatečně', vi: 'Trung bình' },
  { z: 5, min: 0, cs: 'nedostatečně', vi: 'Chưa đạt' },
] as const

export const znamka = (correct: number, total: number) => {
  const pct = total ? Math.round((correct / total) * 100) : 0
  return { pct, ...ZNAMKY.find((x) => pct >= x.min)! }
}

// Số câu theo thời gian làm bài
export const TEST_LENGTHS = [
  { min: 15, n: 10 },
  { min: 30, n: 20 },
  { min: 60, n: 30 },
]
