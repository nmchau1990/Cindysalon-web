// Công cụ chung cho nội dung lớp 6–9
import type { Bi, Exercise, Lesson, Level } from '../types'
import { shuffle } from '../engine/util'

export const RVP2 = 'RVP ZV – 2. stupeň, đầu ra cuối lớp 9; thứ tự bài tùy trường và bộ sách'

// số thập phân kiểu Séc (dấu phẩy), không có khoảng trắng – dùng cho đáp án
export const num = (x: number) => String(Math.round(x * 1e6) / 1e6).replace('.', ',')
// số để hiển thị: nhóm nghìn bằng khoảng trắng không ngắt dòng, phần thập phân giữ nguyên
export const nf = (x: number) => {
  const [i, d] = num(x).split(',')
  const g = i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  return d ? `${g},${d}` : g
}
// số âm viết bằng dấu trừ Séc; trong biểu thức đặt trong ngoặc
export const sg = (x: number) => (x < 0 ? `−${-x}` : String(x))
export const par = (x: number) => (x < 0 ? `(−${-x})` : String(x))
export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a))
export const lcm = (a: number, b: number) => (a / gcd(a, b)) * b
// phân số rút gọn → 'a/b' hoặc số nguyên; đáp án âm có dấu '-'
export const frac = (n: number, d: number) => {
  if (d < 0) { n = -n; d = -d }
  const g = gcd(n, d) || 1
  n /= g; d /= g
  return d === 1 ? String(n) : `${n}/${d}`
}
export const ans = (x: number) => (x < 0 ? `-${num(-x)}` : num(x))

export const inp = (answers: (string | number)[], skill: string, prompt: Bi, hint: Bi, explain: Bi, extra: Partial<Exercise> = {}, suffix?: string, labels?: Bi[]): Exercise =>
  ({ kind: 'input', skill, prompt, hint, explain, fields: answers.map((a, i) => ({ answer: typeof a === 'number' ? ans(a) : a, suffix, label: labels?.[i] })), ...extra })

export const choice = (rnd: () => number, answer: string, wrong: string[], skill: string, prompt: Bi, hint: Bi, explain: Bi): Exercise =>
  ({ kind: 'choice', skill, prompt, hint, explain, answer, choices: shuffle(rnd, [answer, ...wrong.filter((w) => w !== answer)]) })

type Meta = Omit<Lesson, 'gen' | 'examples' | 'rvp'> & { examples?: Bi[]; rvp?: string }
export const mathLesson = (meta: Meta, gen: (level: Level, rnd: () => number) => Exercise): Lesson =>
  ({ examples: [], rvp: `${RVP2} (Matematika a její aplikace)`, ...meta, gen })
