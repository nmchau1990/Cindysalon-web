import { describe, it, expect } from 'vitest'
import { toSpoken, fractionCs } from './speech'

describe('đọc ký hiệu toán bằng tiếng Séc', () => {
  it('phép tính', () => {
    expect(toSpoken('6 · 7 = ?')).toBe('6 krát 7 je ?')
    expect(toSpoken('48 : 8 = ?')).toBe('48 děleno 8 je ?')
    expect(toSpoken('9 − 4 = ?')).toBe('9 mínus 4 je ?')
    expect(toSpoken('Doplň: ☐ · 5 = 35')).toBe('Doplň: kolik krát 5 je 35')
    expect(toSpoken('Porovnej: 3 + 4 ☐ 9')).toBe('Porovnej: 3 plus 4 kolik 9')
  })
  it('dấu hai chấm sau chữ không đọc thành "děleno"', () => {
    expect(toSpoken('Vypočítej: 5 + 2')).toBe('Vypočítej: 5 plus 2')
  })
  it('phân số', () => {
    expect(fractionCs(1, 2)).toBe('jedna polovina')
    expect(fractionCs(3, 4)).toBe('tři čtvrtiny')
    expect(fractionCs(5, 8)).toBe('5 osmin')
    expect(toSpoken('Kolik je 3/4 z 20?')).toBe('Kolik je tři čtvrtiny z 20?')
  })
  it('làm tròn, chỗ trống', () => {
    expect(toSpoken('275 ≐ 280')).toBe('275 je přibližně 280')
    expect(toSpoken('Doplň: k_tara')).toBe('Doplň: k…tara')
  })
  it('đơn vị mới, số thập phân, độ', () => {
    expect(toSpoken('2,5 kg')).toBe('2 celá 5 kilogramů')
    expect(toSpoken('3 kg = ? g')).toBe('3 kilogramy je kolik gramů')
    expect(toSpoken('Ráno bylo −3 °C.')).toBe('Ráno bylo mínus 3 stupně.')
    expect(toSpoken('2 h = ? min')).toBe('2 hodiny je kolik minut')
    expect(toSpoken('5 dm² = ? cm²')).toBe('5 decimetrů čtverečních je kolik centimetrů čtverečních')
  })
  it('khoảng trắng không ngắt dòng', () => {
    expect(toSpoken('Ráno bylo −5\u00a0°C.')).toBe('Ráno bylo mínus 5 stupňů.')
    expect(toSpoken('Stojí 15\u00a0Kč.')).toBe('Stojí 15 korun.')
  })
  it('đơn vị', () => {
    expect(toSpoken('Lízátko stojí 6 Kč.')).toBe('Lízátko stojí 6 korun.')
    expect(toSpoken('S = 24 cm²')).toBe('S je 24 centimetrů čtverečních')
    expect(toSpoken('ujel 120 km')).toBe('ujel 120 kilometrů')
    expect(toSpoken('6 m × 4 m')).toBe('6 metrů krát 4 metry')
    expect(toSpoken('Máš 2 Kč')).toBe('Máš 2 koruny')
  })
})
