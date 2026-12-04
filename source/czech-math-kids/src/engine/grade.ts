// Thang điểm 5 của trường Séc (1 = tốt nhất, 5 = kém nhất).
// Ngưỡng % phổ biến ở trường tiểu học Séc; mỗi trường có thể khác đôi chút.
export const ZNAMKY = [
  { z: 1, min: 90, cs: 'výborně', vi: 'Xuất sắc' },
  { z: 2, min: 75, cs: 'chvalitebně', vi: 'Giỏi' },
  { z: 3, min: 50, cs: 'dobře', vi: 'Khá' },
  { z: 4, min: 30, cs: 'dostatečně', vi: 'Trung bình' },
  { z: 5, min: 0, cs: 'nedostatečně', vi: 'Chưa đạt' },
] as const

// Điểm có dấu trừ (1-, 2-, 3-): nửa dưới của mỗi bậc. Bậc số (z) giữ nguyên để báo cáo/thống kê không đổi.
export const MINUS_BELOW: Record<number, number> = { 1: 95, 2: 82, 3: 63 }

export const znamka = (correct: number, total: number) => {
  const pct = total ? Math.round((correct / total) * 100) : 0
  const g = ZNAMKY.find((x) => pct >= x.min)!
  const minus = g.z in MINUS_BELOW && pct < MINUS_BELOW[g.z]
  return { pct, ...g, minus, label: `${g.z}${minus ? '-' : ''}` }
}

// Bảng điểm đầy đủ để hiển thị: 1, 1-, 2, 2-, 3, 3-, 4, 5
export const GRADE_TABLE = ZNAMKY.flatMap((g, k) => {
  const top = k === 0 ? 100 : ZNAMKY[k - 1].min - 1
  if (!(g.z in MINUS_BELOW)) return [{ label: String(g.z), cs: g.cs, vi: g.vi, from: g.min, to: top }]
  const m = MINUS_BELOW[g.z]
  return [
    { label: String(g.z), cs: g.cs, vi: g.vi, from: m, to: top },
    { label: `${g.z}-`, cs: `${g.cs} s mínusem`, vi: `${g.vi} (trừ)`, from: g.min, to: m - 1 },
  ]
})

// Số câu theo thời gian làm bài
export const TEST_LENGTHS = [
  { min: 15, n: 10 },
  { min: 30, n: 20 },
  { min: 60, n: 30 },
]
