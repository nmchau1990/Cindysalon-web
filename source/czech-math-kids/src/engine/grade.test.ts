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
