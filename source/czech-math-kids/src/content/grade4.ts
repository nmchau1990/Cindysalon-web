import type { Lesson, Exercise } from '../types'
import { int, pick, fmt } from '../engine/util'

const round: Lesson = {
  id: 'g4-round',
  grade: 4,
  icon: '🎯',
  title: { cs: 'Zaokrouhlování', vi: 'Làm tròn số' },
  rvp: 'RVP ZV – Číslo a početní operace (zaokrouhluje, provádí odhady), đầu ra cuối lớp 5',
  theory: [
    { cs: 'Podíváme se na číslici hned za místem, kam zaokrouhlujeme.', vi: 'Nhìn chữ số ngay sau hàng cần làm tròn.' },
    { cs: '0, 1, 2, 3, 4 → zaokrouhlíme dolů. 5, 6, 7, 8, 9 → nahoru.', vi: '0–4 → làm tròn xuống. 5–9 → làm tròn lên.' },
    { cs: 'Píšeme znak ≐ (přibližně): 4 386 ≐ 4 400.', vi: 'Ở Séc dùng dấu ≐ (xấp xỉ): 4 386 ≐ 4 400.' },
  ],
  examples: [{ cs: '273 na desítky ≐ 270, 275 na desítky ≐ 280', vi: '273 làm tròn đến chục ≐ 270, 275 ≐ 280' }],
  terms: [
    { cs: 'zaokrouhli na desítky / stovky / tisíce', vi: 'làm tròn đến hàng chục / trăm / nghìn' },
    { cs: '≐ (přibližně se rovná)', vi: 'xấp xỉ bằng' },
    { cs: 'odhad', vi: 'ước lượng' },
  ],
  parentTip: 'Dùng ví dụ tiền: giá 287 Kč thì „khoảng 300 Kč“. Nhấn mạnh số 5 luôn làm tròn LÊN.',
  gen(level, rnd): Exercise {
    const [place, cs, vi, lo, hi] = level === 'easy' ? [10, 'desítky', 'hàng chục', 101, 989]
      : level === 'medium' ? [100, 'stovky', 'hàng trăm', 1001, 9899] : pick(rnd, [[1000, 'tisíce', 'hàng nghìn', 10001, 98999], [100, 'stovky', 'hàng trăm', 10001, 98999]] as const)
    let n = int(rnd, lo, hi)
    if (rnd() < 0.3) n = Math.floor(n / place) * place + place / 2 // hay hỏi đúng số 5
    if (n % place === 0) n += 1
    const r = Math.floor(n / place + 0.5) * place
    const d = Math.floor((n % place) / (place / 10))
    return {
      kind: 'input', skill: `g4-round-${place}`,
      prompt: { cs: `Zaokrouhli ${fmt(n)} na ${cs}.`, vi: `Làm tròn ${fmt(n)} đến ${vi}.` },
      fields: [{ answer: String(r) }],
      hint: { cs: `Podívej se na číslici za místem ${cs}.`, vi: `Nhìn chữ số đứng sau ${vi}.` },
      explain: {
        cs: `Rozhoduje číslice ${d} → ${d >= 5 ? 'nahoru' : 'dolů'}: ${fmt(n)} ≐ ${fmt(r)}`,
        vi: `Chữ số quyết định là ${d} → làm tròn ${d >= 5 ? 'lên' : 'xuống'}: ${fmt(n)} ≐ ${fmt(r)}`,
      },
    }
  },
}

const mul: Lesson = {
  id: 'g4-mul',
  grade: 4,
  icon: '🧮',
  title: { cs: 'Písemné násobení', vi: 'Nhân đặt tính' },
  rvp: 'RVP ZV – Číslo a početní operace (písemné početní operace), đầu ra cuối lớp 5',
  theory: [
    { cs: 'Násobíme postupně jednotky, desítky, stovky – zprava doleva.', vi: 'Nhân lần lượt hàng đơn vị, chục, trăm – từ phải sang trái.' },
    { cs: 'Co přesahuje 9, si pamatujeme a přičteme v dalším řádu.', vi: 'Phần vượt quá 9 thì nhớ, cộng vào hàng tiếp theo.' },
    { cs: 'Dvojciferným číslem násobíme ve dvou řádcích; druhý řádek posuneme o jedno místo doleva.', vi: 'Nhân với số có 2 chữ số: viết 2 dòng tích riêng, dòng thứ hai lùi sang trái một cột, rồi cộng lại.' },
  ],
  examples: [{ cs: '346 · 7 = 2 422', vi: '346 · 7 = 2 422' }],
  terms: [
    { cs: 'písemné násobení', vi: 'nhân đặt tính' },
    { cs: 'činitel, součin', vi: 'thừa số, tích' },
    { cs: 'dílčí součin', vi: 'tích riêng' },
  ],
  parentTip: 'Kiểm tra bằng ước lượng: 346 · 7 ≈ 350 · 7 = 2 450, nên kết quả phải gần 2 450.',
  gen(level, rnd): Exercise {
    const [a, b] = level === 'easy' ? [int(rnd, 12, 99), int(rnd, 3, 9)] : level === 'medium' ? [int(rnd, 102, 999), int(rnd, 3, 9)] : [int(rnd, 12, 99), int(rnd, 12, 99)]
    return {
      kind: 'input', skill: `g4-mul-${level}`, visual: { type: 'column', a, b, op: '·' },
      prompt: { cs: 'Vynásob písemně.', vi: 'Đặt tính rồi nhân.' },
      fields: [{ answer: String(a * b) }],
      hint: { cs: 'Začni jednotkami a nezapomeň, co si pamatuješ.', vi: 'Bắt đầu từ hàng đơn vị, nhớ cộng phần đã nhớ.' },
      explain: b >= 10
        ? { cs: `${a} · ${b % 10} = ${a * (b % 10)}, ${a} · ${Math.floor(b / 10)}0 = ${a * Math.floor(b / 10) * 10}, ${a * (b % 10)} + ${a * Math.floor(b / 10) * 10} = ${a * b}`, vi: `${a} · ${b % 10} = ${a * (b % 10)}, ${a} · ${Math.floor(b / 10)}0 = ${a * Math.floor(b / 10) * 10}, cộng lại: ${a * b}` }
        : { cs: `${a} · ${b} = ${a * b}`, vi: `${a} · ${b} = ${a * b}` },
    }
  },
}

const div: Lesson = {
  id: 'g4-div',
  grade: 4,
  icon: '➗',
  title: { cs: 'Písemné dělení jednociferným dělitelem', vi: 'Chia đặt tính cho số có một chữ số' },
  rvp: 'RVP ZV – Číslo a početní operace (písemné početní operace), đầu ra cuối lớp 5',
  theory: [
    { cs: 'Dělíme zleva: nejdřív stovky, pak desítky, pak jednotky.', vi: 'Chia từ trái sang phải: hàng trăm, rồi chục, rồi đơn vị.' },
    { cs: 'Zbytek z každého kroku připíšeme k další číslici.', vi: 'Số dư mỗi bước viết ghép với chữ số tiếp theo.' },
    { cs: 'Zkouška: podíl · dělitel + zbytek = dělenec.', vi: 'Thử lại: thương · số chia + số dư = số bị chia.' },
  ],
  examples: [{ cs: '864 : 4 = 216', vi: '864 : 4 = 216' }],
  terms: [
    { cs: 'dělenec, dělitel, podíl, zbytek', vi: 'số bị chia, số chia, thương, số dư' },
    { cs: 'zkouška', vi: 'thử lại' },
  ],
  parentTip: 'Cách viết phép chia ở Séc khác Việt Nam (không kẻ khung chữ L). Xem vở của con và viết theo đúng cách cô dạy.',
  gen(level, rnd): Exercise {
    const d = int(rnd, 2, 9)
    if (level !== 'hard') {
      const q = level === 'easy' ? int(rnd, 11, Math.floor(99 / d)) : int(rnd, Math.ceil(100 / d), Math.floor(999 / d))
      const n = q * d
      return {
        kind: 'input', skill: `g4-div-${level}`,
        prompt: { cs: `${n} : ${d} = ?`, vi: `${n} : ${d} = ?` },
        fields: [{ answer: String(q) }],
        hint: { cs: 'Dělíme zleva, číslici po číslici.', vi: 'Chia từ trái sang, từng chữ số.' },
        explain: { cs: `${n} : ${d} = ${q}. Zkouška: ${q} · ${d} = ${n}.`, vi: `${n} : ${d} = ${q}. Thử lại: ${q} · ${d} = ${n}.` },
      }
    }
    const q = int(rnd, Math.ceil(100 / d), Math.floor(990 / d)), r = int(rnd, 1, d - 1), n = q * d + r
    return {
      kind: 'input', skill: 'g4-div-rem',
      prompt: { cs: `${n} : ${d} = ?`, vi: `${n} : ${d} = ?` },
      fields: [{ label: { cs: 'podíl', vi: 'thương' }, answer: String(q) }, { label: { cs: 'zbytek', vi: 'số dư' }, answer: String(r) }],
      hint: { cs: 'Zbytek musí být menší než dělitel.', vi: 'Số dư phải nhỏ hơn số chia.' },
      explain: { cs: `${n} : ${d} = ${q} (zb. ${r}). Zkouška: ${q} · ${d} + ${r} = ${n}.`, vi: `${n} : ${d} = ${q} (dư ${r}). Thử lại: ${q} · ${d} + ${r} = ${n}.` },
    }
  },
}

export const grade4 = [round, mul, div]
