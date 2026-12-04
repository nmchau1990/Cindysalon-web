import { describe, it, expect } from 'vitest'
import { znamka } from './grade'
describe('thang điểm 5 của Séc', () => {
  it('ngưỡng điểm', () => {
    expect(znamka(10, 10).z).toBe(1)
    expect(znamka(9, 10).z).toBe(1)
    expect(znamka(8, 10).z).toBe(2)
    expect(znamka(15, 20).z).toBe(2)
    expect(znamka(7, 10).z).toBe(3)
    expect(znamka(5, 10).z).toBe(3)
    expect(znamka(4, 10).z).toBe(4)
    expect(znamka(3, 10).z).toBe(4)
    expect(znamka(2, 10).z).toBe(5)
    expect(znamka(0, 30).z).toBe(5)
  })
})

describe('điểm có dấu trừ', () => {
  it('1, 1-, 2, 2-, 3, 3-', () => {
    const L = (c: number, t: number) => znamka(c, t).label
    expect(L(20, 20)).toBe('1'); expect(L(19, 20)).toBe('1'); expect(L(18, 20)).toBe('1-')
    expect(L(17, 20)).toBe('2'); expect(L(16, 20)).toBe('2-'); expect(L(15, 20)).toBe('2-')
    expect(L(14, 20)).toBe('3'); expect(L(13, 20)).toBe('3'); expect(L(12, 20)).toBe('3-'); expect(L(10, 20)).toBe('3-')
    expect(L(8, 20)).toBe('4'); expect(L(2, 20)).toBe('5')
    expect(L(9, 10)).toBe('1-'); expect(L(8, 10)).toBe('2-')
  })
  it('bậc số không đổi (báo cáo cũ vẫn đúng)', () => {
    expect(znamka(18, 20).z).toBe(1); expect(znamka(12, 20).z).toBe(3)
  })
})
