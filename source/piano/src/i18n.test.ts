import { describe, expect, it } from 'vitest'
import { setBilingual, setLang, tr, tr1, V } from './i18n'

describe('song ngữ', () => {
  it('một ngôn ngữ', () => {
    setBilingual(false); setLang('cs')
    expect(tr(V('Tiếp', 'Dále'))).toBe('Dále')
  })
  it('chữ ngắn: "Séc / Việt"; chữ dài: 2 dòng; tham số thay cả hai', () => {
    setLang('cs'); setBilingual(true)
    expect(tr(V('Tiếp', 'Dále'))).toBe('Dále / Tiếp')
    expect(tr(V('Hợp âm là 3 nốt đánh cùng lúc', 'Akord jsou 3 tóny najednou'))).toBe('Akord jsou 3 tóny najednou\nHợp âm là 3 nốt đánh cùng lúc')
    expect(tr(V('{0} ngày', '{0} dní'), 5)).toBe('5 dní / 5 ngày')
    expect(tr1(V('Tiếp', 'Dále'))).toBe('Dále')
    setLang('vi')
    expect(tr(V('Tiếp', 'Dále'))).toBe('Tiếp / Dále')
    expect(tr(V('OK', 'OK'))).toBe('OK')
    setBilingual(false)
  })
})
