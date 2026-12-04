// Phần "sách giáo khoa" của từng bài: ví dụ giải từng bước, ô ghi nhớ,
// và hướng dẫn tiếng Việt để bố mẹ không biết tiếng Séc vẫn dạy được.
import type { Bi, Visual } from '../types'

export type Worked = { task: Bi; visual?: Visual; steps: Bi[] }
export type Teach = {
  remember: Bi // ô "Zapamatuj si!"
  worked: Worked[]
  plan: { time: string; vi: string }[] // kế hoạch dạy cho mẹ
  phrases: Bi[] // câu tiếng Séc mẹ nói với con
  mistakes: string[] // lỗi hay gặp (tiếng Việt)
}

// Câu dùng chung cho mọi bài
export const COMMON_PHRASES: Bi[] = [
  { cs: 'Přečti mi zadání.', vi: 'Con đọc đề cho mẹ nghe.' },
  { cs: 'Co máme vypočítat?', vi: 'Mình phải tính cái gì?' },
  { cs: 'Ukaž mi, jak jsi to počítal.', vi: 'Chỉ mẹ xem con tính thế nào. (với bé gái: počítala)' },
  { cs: 'Zkus to ještě jednou.', vi: 'Con thử lại lần nữa nhé.' },
  { cs: 'Výborně! Máš to správně.', vi: 'Giỏi lắm! Con làm đúng rồi.' },
  { cs: 'Nevadí, opravíme to spolu.', vi: 'Không sao, mình cùng sửa nhé.' },
  { cs: 'Jak to vysvětlila paní učitelka?', vi: 'Cô giáo giảng bài này thế nào?' },
]

export const TEXTBOOK: Record<string, Teach> = {
  'g1-add10': {
    remember: { cs: 'Sčítání: věci přidáváme (+).\nOdčítání: věci ubíráme (−).', vi: 'Cộng: thêm vào (+).\nTrừ: bớt đi (−).' },
    worked: [
      {
        task: { cs: '3 + 2 = ?', vi: '3 + 2 = ?' },
        visual: { type: 'objects', emoji: '🍎', groups: [3, 2] },
        steps: [
          { cs: 'Na stole jsou 3 jablka.', vi: 'Trên bàn có 3 quả táo.' },
          { cs: 'Přidáme 2 jablka.', vi: 'Thêm 2 quả táo.' },
          { cs: 'Spočítáme všechna: 1, 2, 3, 4, 5.', vi: 'Đếm tất cả: 1, 2, 3, 4, 5.' },
          { cs: '3 + 2 = 5', vi: '3 + 2 = 5' },
        ],
      },
      {
        task: { cs: '7 − 4 = ?', vi: '7 − 4 = ?' },
        visual: { type: 'objects', emoji: '🎈', groups: [7] },
        steps: [
          { cs: 'Máme 7 balonků.', vi: 'Có 7 quả bóng bay.' },
          { cs: '4 balonky uletí.', vi: '4 quả bay mất.' },
          { cs: 'Zbydou 3 balonky.', vi: 'Còn lại 3 quả.' },
          { cs: '7 − 4 = 3', vi: '7 − 4 = 3' },
        ],
      },
    ],
    plan: [
      { time: '2 phút', vi: 'Khởi động: đếm từ 1 đến 10 bằng tiếng Séc cùng con (bấm 🔊 ở câu đếm bên dưới).' },
      { time: '5 phút', vi: 'Lấy 10 đồ vật thật (kẹo, bút). Mẹ đặt 3 cái, thêm 2 cái, hỏi con „Kolik je to dohromady?“ (Tất cả bao nhiêu?).' },
      { time: '5 phút', vi: 'Xem 2 ví dụ ở tab Lý thuyết, bấm 🔊 cho con nghe từng bước.' },
      { time: '10 phút', vi: 'Cho con làm Cvičení 1 ở tab Luyện tập. Mẹ chỉ nhắc, không làm hộ.' },
      { time: '5 phút', vi: 'Con giỏi thì chơi Trò chơi mức Dễ để lấy sao.' },
    ],
    phrases: [
      { cs: 'jedna, dvě, tři, čtyři, pět, šest, sedm, osm, devět, deset', vi: 'một, hai, ba, bốn, năm, sáu, bảy, tám, chín, mười' },
      { cs: 'Kolik je to dohromady?', vi: 'Tất cả là bao nhiêu?' },
      { cs: 'Kolik zbylo?', vi: 'Còn lại bao nhiêu?' },
      { cs: 'Tři plus dva je pět.', vi: 'Ba cộng hai bằng năm.' },
    ],
    mistakes: [
      'Con đếm lại từ 1 thay vì đếm tiếp. Dạy con „đếm tiếp“: giữ số lớn trong đầu, đếm thêm số nhỏ.',
      'Nhầm dấu + và −. Hỏi con: „Mình thêm vào hay bớt đi?“',
    ],
  },
  'g1-compare20': {
    remember: { cs: 'Špička znaku ukazuje na menší číslo.\n3 < 8     8 > 3', vi: 'Đầu nhọn của dấu chỉ vào số nhỏ hơn.\n3 < 8     8 > 3' },
    worked: [
      {
        task: { cs: '5 ☐ 8', vi: '5 ☐ 8' },
        visual: { type: 'objects', emoji: '🍬', groups: [5, 8] },
        steps: [
          { cs: 'Vlevo je 5 bonbonů, vpravo je 8 bonbonů.', vi: 'Bên trái có 5 cái kẹo, bên phải có 8 cái kẹo.' },
          { cs: '8 je víc než 5.', vi: '8 nhiều hơn 5.' },
          { cs: 'Špička znaku ukazuje na menší číslo 5.', vi: 'Đầu nhọn của dấu chỉ vào số nhỏ hơn là 5.' },
          { cs: '5 < 8', vi: '5 < 8' },
        ],
      },
      {
        task: { cs: '14 ☐ 11', vi: '14 ☐ 11' },
        steps: [
          { cs: 'Obě čísla mají 1 desítku.', vi: 'Cả hai số đều có 1 chục.' },
          { cs: 'Porovnáme jednotky: 4 a 1.', vi: 'So sánh hàng đơn vị: 4 và 1.' },
          { cs: '4 je víc než 1, proto 14 > 11.', vi: '4 lớn hơn 1, nên 14 > 11.' },
        ],
      },
    ],
    plan: [
      { time: '3 phút', vi: 'Hai nắm kẹo khác nhau. Hỏi „Kde je víc?“ (Bên nào nhiều hơn?).' },
      { time: '5 phút', vi: 'Vẽ dấu > < như miệng cá sấu, luôn há về phía nhiều kẹo hơn.' },
      { time: '5 phút', vi: 'Xem ví dụ ở tab Lý thuyết, bấm 🔊 cho con nghe.' },
      { time: '10 phút', vi: 'Con làm Cvičení 1 và 2.' },
    ],
    phrases: [
      { cs: 'Kde je víc?', vi: 'Bên nào nhiều hơn?' },
      { cs: 'Kde je méně?', vi: 'Bên nào ít hơn?' },
      { cs: 'Osm je větší než pět.', vi: 'Tám lớn hơn năm.' },
      { cs: 'Pět je menší než osm.', vi: 'Năm nhỏ hơn tám.' },
    ],
    mistakes: ['Viết ngược dấu. Nhắc: đầu nhọn luôn chỉ vào số nhỏ.', 'Số có 2 chữ số: con chỉ nhìn chữ số cuối. Dạy so sánh hàng chục trước.'],
  },
  'g1-money': {
    remember: { cs: 'Peníze sčítáme od největší mince.', vi: 'Đếm tiền bắt đầu từ đồng xu lớn nhất.' },
    worked: [
      {
        task: { cs: 'Kolik je to korun?', vi: 'Tất cả là bao nhiêu korun?' },
        visual: { type: 'coins', values: [10, 5, 2] },
        steps: [
          { cs: 'Začneme desetikorunou: 10 Kč.', vi: 'Bắt đầu với đồng 10 Kč.' },
          { cs: 'Přidáme 5 Kč: 10 + 5 = 15 Kč.', vi: 'Thêm 5 Kč: 10 + 5 = 15 Kč.' },
          { cs: 'Přidáme 2 Kč: 15 + 2 = 17 Kč.', vi: 'Thêm 2 Kč: 15 + 2 = 17 Kč.' },
          { cs: 'Celkem je to 17 Kč.', vi: 'Tổng cộng là 17 Kč.' },
        ],
      },
      {
        task: { cs: 'Mám 20 Kč. Rohlík stojí 3 Kč a jogurt 12 Kč. Kolik mi zbyde?', vi: 'Con có 20 Kč. Bánh mì giá 3 Kč, sữa chua 12 Kč. Con còn lại bao nhiêu?' },
        steps: [
          { cs: 'Nejdřív sečteme ceny: 3 + 12 = 15 Kč.', vi: 'Trước hết cộng giá tiền: 3 + 12 = 15 Kč.' },
          { cs: 'Od 20 Kč odečteme 15 Kč: 20 − 15 = 5 Kč.', vi: 'Lấy 20 Kč trừ 15 Kč: 20 − 15 = 5 Kč.' },
          { cs: 'Zbyde mi 5 Kč.', vi: 'Con còn lại 5 Kč.' },
        ],
      },
    ],
    plan: [
      { time: '3 phút', vi: 'Bày xu thật 1, 2, 5, 10, 20 Kč. Cho con gọi tên từng đồng bằng tiếng Séc.' },
      { time: '7 phút', vi: 'Chơi „đi chợ“: mẹ bán, con mua. Mẹ hỏi „Kolik to stojí?“ và „Kolik ti zbyde?“.' },
      { time: '5 phút', vi: 'Xem ví dụ ở tab Lý thuyết.' },
      { time: '10 phút', vi: 'Con làm Cvičení 1–2.' },
    ],
    phrases: [
      { cs: 'Kolik to stojí?', vi: 'Cái này giá bao nhiêu?' },
      { cs: 'Kolik zaplatíš?', vi: 'Con phải trả bao nhiêu?' },
      { cs: 'Kolik ti zbyde?', vi: 'Con còn lại bao nhiêu?' },
      { cs: 'Deset korun, dvacet korun.', vi: 'Mười korun, hai mươi korun.' },
    ],
    mistakes: ['Con đếm số đồng xu thay vì cộng giá trị. Nhắc: „đồng này là 5, không phải 1“.'],
  },
  'g3-times': {
    remember: { cs: 'Činitele můžeme vyměnit: 4 · 6 = 6 · 4.', vi: 'Đổi chỗ thừa số, tích không đổi: 4 · 6 = 6 · 4.' },
    worked: [
      {
        task: { cs: '4 · 3 = ?', vi: '4 · 3 = ?' },
        visual: { type: 'objects', emoji: '⭐', groups: [3, 3, 3, 3] },
        steps: [
          { cs: '4 · 3 znamená 4 skupiny po 3.', vi: '4 · 3 nghĩa là 4 nhóm, mỗi nhóm 3.' },
          { cs: '3 + 3 + 3 + 3 = 12', vi: '3 + 3 + 3 + 3 = 12' },
          { cs: '4 · 3 = 12', vi: '4 · 3 = 12' },
        ],
      },
      {
        task: { cs: '☐ · 6 = 42', vi: '☐ · 6 = 42' },
        steps: [
          { cs: 'Hledáme číslo, které krát 6 dá 42.', vi: 'Tìm số nhân với 6 được 42.' },
          { cs: 'Řada šesti: 6, 12, 18, 24, 30, 36, 42.', vi: 'Đếm cách 6: 6, 12, 18, 24, 30, 36, 42.' },
          { cs: '42 je sedmé číslo, takže 7 · 6 = 42.', vi: '42 là số thứ bảy, vậy 7 · 6 = 42.' },
        ],
      },
    ],
    plan: [
      { time: '3 phút', vi: 'Đếm cách quãng bằng tiếng Séc: 2, 4, 6… rồi 5, 10, 15… (bấm 🔊).' },
      { time: '5 phút', vi: 'Xếp đồ vật thành nhóm, hỏi „Kolik skupin? Kolik v každé?“ (Mấy nhóm? Mỗi nhóm mấy cái?).' },
      { time: '10 phút', vi: 'Mỗi ngày học thuộc 1 bảng. Thứ tự: · 2, · 5, · 10, · 3, · 4, rồi · 6, · 7, · 8, · 9.' },
      { time: '10 phút', vi: 'Con làm Cvičení 1–3. Chơi Trò chơi để luyện nhanh.' },
    ],
    phrases: [
      { cs: 'Kolik je šest krát sedm?', vi: 'Sáu nhân bảy bằng bao nhiêu?' },
      { cs: 'Řekni mi řadu pětek.', vi: 'Con đọc bảng nhân 5 cho mẹ nghe.' },
      { cs: 'Kolik skupin? Kolik v každé skupině?', vi: 'Mấy nhóm? Mỗi nhóm mấy cái?' },
    ],
    mistakes: ['Nhầm 6 · 8 và 7 · 8 (48 và 56). Cho con đọc to nhiều lần.', 'Ở Séc phép nhân viết dấu chấm „·“, không phải „×“. Mẹ viết giống cô giáo để con khỏi rối.'],
  },
  'g3-divrem': {
    remember: { cs: 'Zbytek je vždy menší než dělitel.', vi: 'Số dư luôn nhỏ hơn số chia.' },
    worked: [
      {
        task: { cs: '14 : 4 = ?', vi: '14 : 4 = ?' },
        visual: { type: 'objects', emoji: '🍪', groups: [4, 4, 4, 2] },
        steps: [
          { cs: 'Rozdělíme 14 sušenek do skupin po 4.', vi: 'Chia 14 cái bánh thành các nhóm 4 cái.' },
          { cs: 'Vzniknou 3 celé skupiny: 3 · 4 = 12.', vi: 'Được 3 nhóm đủ: 3 · 4 = 12.' },
          { cs: 'Zbydou 2 sušenky: 14 − 12 = 2.', vi: 'Thừa 2 cái: 14 − 12 = 2.' },
          { cs: '14 : 4 = 3, zbytek 2.', vi: '14 : 4 = 3, dư 2.' },
        ],
      },
      {
        task: { cs: '38 : 5 = ?', vi: '38 : 5 = ?' },
        steps: [
          { cs: 'Největší násobek 5, který není větší než 38, je 35.', vi: 'Số lớn nhất trong bảng 5 mà không vượt quá 38 là 35.' },
          { cs: '35 = 7 · 5, takže podíl je 7.', vi: '35 = 7 · 5, vậy thương là 7.' },
          { cs: '38 − 35 = 3, zbytek je 3.', vi: '38 − 35 = 3, số dư là 3.' },
          { cs: 'Zkouška: 7 · 5 + 3 = 38.', vi: 'Thử lại: 7 · 5 + 3 = 38.' },
        ],
      },
    ],
    plan: [
      { time: '5 phút', vi: 'Chia kẹo thật cho mấy con thú bông. Kẹo thừa là „zbytek“ (số dư).' },
      { time: '5 phút', vi: 'Xem 2 ví dụ ở tab Lý thuyết.' },
      { time: '15 phút', vi: 'Con làm Cvičení 1–3. Nhắc con luôn „thử lại“ (zkouška).' },
    ],
    phrases: [
      { cs: 'Kolik dostane každý?', vi: 'Mỗi bạn được mấy cái?' },
      { cs: 'Kolik zbyde?', vi: 'Còn thừa mấy cái?' },
      { cs: 'Udělej zkoušku.', vi: 'Con thử lại xem.' },
    ],
    mistakes: ['Số dư lớn hơn số chia (ví dụ 17 : 5 = 2 dư 7). Nhắc: dư phải nhỏ hơn 5.', 'Quên viết số dư.'],
  },
  'g3-col1000': {
    remember: { cs: 'Píšeme řád pod řád.\nPočítáme od jednotek (zprava).', vi: 'Viết thẳng hàng: đơn vị dưới đơn vị, chục dưới chục, trăm dưới trăm.\nTính từ hàng đơn vị (bên phải).' },
    worked: [
      {
        task: { cs: '356 + 278 = ?', vi: '356 + 278 = ?' },
        visual: { type: 'column', a: 356, b: 278, op: '+' },
        steps: [
          { cs: 'Jednotky: 6 + 8 = 14. Píšu 4, 1 si pamatuji.', vi: 'Hàng đơn vị: 6 + 8 = 14. Viết 4, nhớ 1.' },
          { cs: 'Desítky: 5 + 7 + 1 = 13. Píšu 3, 1 si pamatuji.', vi: 'Hàng chục: 5 + 7 + 1 = 13. Viết 3, nhớ 1.' },
          { cs: 'Stovky: 3 + 2 + 1 = 6. Píšu 6.', vi: 'Hàng trăm: 3 + 2 + 1 = 6. Viết 6.' },
          { cs: '356 + 278 = 634', vi: '356 + 278 = 634' },
        ],
      },
      {
        task: { cs: '532 − 278 = ?', vi: '532 − 278 = ?' },
        visual: { type: 'column', a: 532, b: 278, op: '−' },
        steps: [
          { cs: 'Jednotky: 8 a kolik je 12? 4. Píšu 4, 1 si pamatuji.', vi: 'Hàng đơn vị: 8 thêm mấy thành 12? 4. Viết 4, nhớ 1.' },
          { cs: 'Desítky: 7 + 1 = 8. 8 a kolik je 13? 5. Píšu 5, 1 si pamatuji.', vi: 'Hàng chục: 7 + 1 = 8. 8 thêm mấy thành 13? 5. Viết 5, nhớ 1.' },
          { cs: 'Stovky: 2 + 1 = 3. 3 a kolik je 5? 2. Píšu 2.', vi: 'Hàng trăm: 2 + 1 = 3. 3 thêm mấy thành 5? 2. Viết 2.' },
          { cs: '532 − 278 = 254. Zkouška: 254 + 278 = 532.', vi: '532 − 278 = 254. Thử lại: 254 + 278 = 532.' },
        ],
      },
    ],
    plan: [
      { time: '3 phút', vi: 'Mở vở của con xem cô dạy trừ theo cách nào. Ở Séc thường là „đếm thêm“ như ví dụ 2, khác cách „mượn“ ở Việt Nam.' },
      { time: '7 phút', vi: 'Xem 2 ví dụ, bấm 🔊 từng bước để con nghe câu cô giáo hay nói: „píšu 4, 1 si pamatuji“.' },
      { time: '15 phút', vi: 'Con làm Cvičení 1–3 ra giấy kẻ ô, rồi nhập kết quả vào app.' },
    ],
    phrases: [
      { cs: 'Začni od jednotek.', vi: 'Bắt đầu từ hàng đơn vị.' },
      { cs: 'Píšu čtyři, jedna si pamatuji.', vi: 'Viết bốn, nhớ một.' },
      { cs: 'Osm a kolik je dvanáct?', vi: 'Tám thêm mấy thành mười hai?' },
      { cs: 'Udělej zkoušku.', vi: 'Con thử lại xem.' },
    ],
    mistakes: ['Quên cộng số nhớ.', 'Viết lệch cột. Cho con dùng giấy kẻ ô vuông.', 'Mẹ dạy kiểu „mượn“ trong khi cô dạy kiểu „đếm thêm“ làm con rối. Hãy theo cách của cô.'],
  },
  'g5-order': {
    remember: { cs: '1. závorky\n2. násobení a dělení\n3. sčítání a odčítání', vi: '1. trong ngoặc\n2. nhân và chia\n3. cộng và trừ' },
    worked: [
      {
        task: { cs: '5 + 3 · 4 = ?', vi: '5 + 3 · 4 = ?' },
        steps: [
          { cs: 'Ve výrazu je sčítání i násobení.', vi: 'Biểu thức có cả phép cộng và phép nhân.' },
          { cs: 'Nejdřív násobíme: 3 · 4 = 12.', vi: 'Nhân trước: 3 · 4 = 12.' },
          { cs: 'Potom sčítáme: 5 + 12 = 17.', vi: 'Sau đó cộng: 5 + 12 = 17.' },
        ],
      },
      {
        task: { cs: '(18 − 6) : 3 + 2 · 5 = ?', vi: '(18 − 6) : 3 + 2 · 5 = ?' },
        steps: [
          { cs: 'Závorka: 18 − 6 = 12.', vi: 'Trong ngoặc: 18 − 6 = 12.' },
          { cs: 'Dělení a násobení: 12 : 3 = 4 a 2 · 5 = 10.', vi: 'Chia và nhân: 12 : 3 = 4 và 2 · 5 = 10.' },
          { cs: 'Sčítání: 4 + 10 = 14.', vi: 'Cộng: 4 + 10 = 14.' },
        ],
      },
    ],
    plan: [
      { time: '5 phút', vi: 'Hỏi con: 5 + 3 · 4 bằng bao nhiêu? Nhiều bé trả lời 32 (sai). Dùng đó để giải thích quy tắc.' },
      { time: '5 phút', vi: 'Viết quy tắc 3 bước lên giấy dán bàn học.' },
      { time: '15 phút', vi: 'Con làm Cvičení 1–3, gạch chân phép nhân/chia trước khi tính.' },
    ],
    phrases: [
      { cs: 'Co počítáme jako první?', vi: 'Mình tính cái gì trước?' },
      { cs: 'Nejdřív závorky.', vi: 'Ngoặc trước.' },
      { cs: 'Násobení má přednost před sčítáním.', vi: 'Nhân được ưu tiên trước cộng.' },
    ],
    mistakes: ['Tính từ trái sang phải, quên nhân chia trước.', 'Tính đúng nhưng chép sai số giữa các bước. Bảo con viết từng bước ra.'],
  },
  'g5-fractions': {
    remember: { cs: 'Čitatel (nahoře) = kolik dílů vezmeme.\nJmenovatel (dole) = na kolik dílů celek rozdělíme.', vi: 'Tử số (trên) = lấy bao nhiêu phần.\nMẫu số (dưới) = chia cái bánh thành bao nhiêu phần.' },
    worked: [
      {
        task: { cs: 'Kolik je 3/4 z 20?', vi: '3/4 của 20 là bao nhiêu?' },
        visual: { type: 'fraction', num: 3, den: 4 },
        steps: [
          { cs: 'Celek 20 rozdělíme na 4 stejné díly: 20 : 4 = 5.', vi: 'Chia 20 thành 4 phần bằng nhau: 20 : 4 = 5.' },
          { cs: 'Vezmeme 3 díly: 3 · 5 = 15.', vi: 'Lấy 3 phần: 3 · 5 = 15.' },
          { cs: '3/4 z 20 je 15.', vi: '3/4 của 20 là 15.' },
        ],
      },
      {
        task: { cs: '2/7 + 3/7 = ?', vi: '2/7 + 3/7 = ?' },
        visual: { type: 'fraction', num: 5, den: 7 },
        steps: [
          { cs: 'Jmenovatelé jsou stejní (7).', vi: 'Hai phân số cùng mẫu số (7).' },
          { cs: 'Sečteme čitatele: 2 + 3 = 5.', vi: 'Cộng tử số: 2 + 3 = 5.' },
          { cs: 'Jmenovatel opíšeme: 5/7.', vi: 'Giữ nguyên mẫu số: 5/7.' },
        ],
      },
    ],
    plan: [
      { time: '5 phút', vi: 'Cắt bánh/pizza hoặc gấp giấy thành 4 phần bằng nhau, tô 3 phần → 3/4.' },
      { time: '5 phút', vi: 'Xem ví dụ, bấm 🔊 để nghe cách đọc phân số tiếng Séc (tři čtvrtiny = ba phần tư).' },
      { time: '15 phút', vi: 'Con làm Cvičení 1–3.' },
    ],
    phrases: [
      { cs: 'jedna polovina, jedna třetina, jedna čtvrtina', vi: 'một phần hai, một phần ba, một phần tư' },
      { cs: 'tři čtvrtiny', vi: 'ba phần tư' },
      { cs: 'Na kolik dílů je to rozdělené?', vi: 'Hình được chia thành mấy phần?' },
      { cs: 'Kolik dílů je vybarvených?', vi: 'Mấy phần được tô màu?' },
    ],
    mistakes: ['Cộng cả mẫu số: 2/7 + 3/7 = 5/14 (sai). Nhắc: cùng mẫu thì giữ nguyên mẫu.', 'Các phần không bằng nhau thì không phải phân số đúng.'],
  },
  'g5-area': {
    remember: { cs: 'Obvod = čára kolem (cm).\nObsah = plocha uvnitř (cm²).', vi: 'Chu vi = đường bao quanh (cm).\nDiện tích = phần mặt bên trong (cm²).' },
    worked: [
      {
        task: { cs: 'Obdélník 6 cm × 4 cm: obvod a obsah?', vi: 'Hình chữ nhật 6 cm × 4 cm: chu vi và diện tích?' },
        visual: { type: 'rect', a: 6, b: 4, unit: 'cm' },
        steps: [
          { cs: 'Obvod: 6 + 4 + 6 + 4 = 20 cm.', vi: 'Chu vi: 6 + 4 + 6 + 4 = 20 cm.' },
          { cs: 'Vzorcem: o = 2 · (6 + 4) = 20 cm.', vi: 'Theo công thức: o = 2 · (6 + 4) = 20 cm.' },
          { cs: 'Obsah: S = 6 · 4 = 24 cm².', vi: 'Diện tích: S = 6 · 4 = 24 cm².' },
        ],
      },
      {
        task: { cs: 'Čtverec se stranou 5 cm: obvod a obsah?', vi: 'Hình vuông cạnh 5 cm: chu vi và diện tích?' },
        visual: { type: 'rect', a: 5, b: 5, unit: 'cm' },
        steps: [
          { cs: 'Obvod: o = 4 · 5 = 20 cm.', vi: 'Chu vi: o = 4 · 5 = 20 cm.' },
          { cs: 'Obsah: S = 5 · 5 = 25 cm².', vi: 'Diện tích: S = 5 · 5 = 25 cm².' },
          { cs: 'Pozor: obvod a obsah mají jiné jednotky.', vi: 'Chú ý: chu vi và diện tích có đơn vị khác nhau.' },
        ],
      },
    ],
    plan: [
      { time: '5 phút', vi: 'Đo mép bàn bằng thước: đi một vòng quanh mép = chu vi („hàng rào“).' },
      { time: '5 phút', vi: 'Lấy giấy kẻ ô, vẽ hình chữ nhật, đếm ô bên trong = diện tích („cỏ bên trong“).' },
      { time: '15 phút', vi: 'Con làm Cvičení 1–3, nhớ ghi đơn vị.' },
    ],
    phrases: [
      { cs: 'Jaký je obvod?', vi: 'Chu vi là bao nhiêu?' },
      { cs: 'Jaký je obsah?', vi: 'Diện tích là bao nhiêu?' },
      { cs: 'Nezapomeň jednotky.', vi: 'Đừng quên ghi đơn vị.' },
    ],
    mistakes: ['Nhầm chu vi và diện tích.', 'Ghi cm cho diện tích (phải là cm²).', 'Chu vi chỉ cộng 2 cạnh, quên nhân 2.'],
  },
}

// Bài mới (toán lớp 2, 4; tiếng Séc) nằm ở file riêng cho gọn
import { TEXTBOOK2 } from './textbook2'
import type { Lesson } from '../types'
import { seeded } from '../engine/util'
Object.assign(TEXTBOOK, TEXTBOOK2)

const DEFAULT_PLAN = [
  { time: '5 phút', vi: 'Đọc phần Lý thuyết cùng con, bấm 🔊 để con nghe tiếng Séc, mẹ đọc dòng tiếng Việt để hiểu.' },
  { time: '5 phút', vi: 'Xem 2 ví dụ giải mẫu, bấm „Bước tiếp theo“ từng bước.' },
  { time: '15 phút', vi: 'Con làm tab Bài tập (Cvičení 1–3). Sai thì app báo, con tự sửa.' },
  { time: '15–30 phút', vi: 'Khi con làm tốt: cho làm Kiểm tra 15 phút để xem điểm (1–5).' },
]

// Ví dụ giải mẫu tự tạo từ chính bộ sinh câu hỏi → đáp án luôn khớp và đã được kiểm tra tự động
const autoWorked = (l: Lesson): Worked[] =>
  (['easy', 'medium'] as const).map((lv, k) => {
    const rnd = seeded(l.id.length * 31 + k * 7 + 3)
    let ex = l.gen(lv, rnd)
    for (let i = 0; ex.kind === 'match' && i < 20; i++) ex = l.gen(lv, rnd)
    const ans = ex.kind === 'choice' ? ex.answer! : (ex.fields ?? []).map((f) => `${f.label ? f.label.cs + ' ' : ''}${f.answer}${f.suffix ? ' ' + f.suffix : ''}`).join(', ')
    return {
      task: ex.prompt, visual: ex.visual,
      steps: [
        { cs: `💡 ${ex.hint.cs}`, vi: ex.hint.vi },
        ex.explain,
        { cs: `Odpověď: ${ans}`, vi: `Đáp án: ${ans}` },
      ],
    }
  })

export const getTeach = (l: Lesson): Teach => {
  const t = TEXTBOOK[l.id]
  if (t) return t
  return {
    remember: l.remember ?? l.theory[0],
    worked: autoWorked(l),
    plan: DEFAULT_PLAN,
    phrases: l.phrases ?? [],
    mistakes: l.mistakes ?? [],
  }
}
