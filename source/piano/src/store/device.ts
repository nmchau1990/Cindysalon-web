// Cài đặt theo MÁY (không theo bé): máy này dùng đàn gì, ngưỡng micro, độ lệch tông của đàn nhà.
import { useSyncExternalStore } from 'react'
import { setMicThreshold, setTuning } from '../audio/engine'

export type InputKind = 'mic' | 'midi' | 'screen'
export interface Device { input: InputKind | null; threshold: number | null; tuneCents: number; setupAt: string | null }
const KEY = 'pno-device'
const fresh: Device = { input: null, threshold: null, tuneCents: 0, setupAt: null }
let dev: Device = (() => { try { return { ...fresh, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') } } catch { return fresh } })()
const subs = new Set<() => void>()
export const getDevice = () => dev
export function setDevice(p: Partial<Device>) {
  dev = { ...dev, ...p }
  try { localStorage.setItem(KEY, JSON.stringify(dev)) } catch { /* */ }
  applyDevice()
  subs.forEach(f => f())
}
export function applyDevice() {
  if (dev.threshold != null) setMicThreshold(dev.threshold)
  setTuning(dev.tuneCents)
}
export const useDevice = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => dev, () => dev)

/** từ tiếng ồn phòng (RMS) → ngưỡng: gấp 3 lần tiếng ồn, trong khoảng 0,004–0,04 */
export const thresholdFromNoise = (noise: number) => Math.max(0.004, Math.min(0.04, noise * 3))
/** từ các cao độ thô quanh Đô giữa → độ lệch (cent), lấy trung vị cho chắc */
export function centsFromSamples(samples: number[], target = 60): number | null {
  const near = samples.filter(m => Math.abs(m - target) < 0.8).map(m => (m - target) * 100).sort((a, b) => a - b)
  if (near.length < 5) return null
  return Math.round(near[Math.floor(near.length / 2)])
}
