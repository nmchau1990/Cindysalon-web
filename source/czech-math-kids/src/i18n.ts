// Ngôn ngữ giao diện của máy này: 'vi' (mặc định, bố mẹ Việt) hoặc 'cs' (gia đình Séc – không hiện tiếng Việt).
// tx(câu tiếng Việt, ...args) → bản tiếng Séc trong CS khi đang chọn tiếng Séc. {0}, {1}… thay bằng args.
import { setState } from './store/progress'
import { CS } from './i18n-cs'

const KEY = 'cmk-lang'
const read = (): 'vi' | 'cs' => {
  try {
    const v = localStorage.getItem(KEY)
    if (v === 'cs' || v === 'vi') return v
    return 'vi'
  } catch { return 'vi' }
}
const LANG = read()
if (typeof document !== 'undefined') document.documentElement.lang = LANG

export const uiLang = () => LANG
export const isCs = () => LANG === 'cs'
export const tx = (vi: string, ...args: (string | number)[]) => {
  let s = LANG === 'cs' ? CS[vi] ?? vi : vi
  args.forEach((a, i) => { s = s.split(`{${i}}`).join(String(a)) })
  return s
}
// Câu song ngữ cho trẻ: luôn có tiếng Séc (bé đọc được), kèm tiếng Việt khi bật CZ+VI
export const both = (vi: string, ...args: (string | number)[]) => {
  const f = (t: string) => { let r = t; args.forEach((a, i) => { r = r.split(`{${i}}`).join(String(a)) }); return r }
  return { cs: f(CS[vi] ?? vi), vi: f(vi) }
}
// chọn trường song ngữ theo ngôn ngữ giao diện
export const pick = (b: { cs: string; vi: string }) => (LANG === 'cs' ? b.cs : b.vi)

// Đổi ngôn ngữ: lưu trên máy rồi tải lại trang (mọi chữ đổi theo)
export const setLang = (l: 'vi' | 'cs') => {
  try { localStorage.setItem(KEY, l) } catch { /* */ }
  setState((x) => ({ ...x, showVi: l === 'vi' }))
  setTimeout(() => location.reload(), 50)
}
