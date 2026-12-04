// Phần SGK + hướng dẫn cho mẹ: Toán lớp 2, 4 và môn Tiếng Séc.
import type { Teach } from './textbook'

export const TEXTBOOK2: Record<string, Teach> = {
  'g2-add100': {
    remember: { cs: 'Přes desítku: nejdřív doplním do celé desítky.', vi: 'Cộng/trừ qua chục: làm tròn đến số chục trước.' },
    worked: [
      { task: { cs: '47 + 8 = ?', vi: '47 + 8 = ?' }, steps: [
        { cs: 'Doplníme do 50: 47 + 3 = 50.', vi: 'Làm tròn đến 50: 47 + 3 = 50.' },
        { cs: 'Zbývá přičíst 5: 50 + 5 = 55.', vi: 'Còn phải cộng 5: 50 + 5 = 55.' },
        { cs: '47 + 8 = 55', vi: '47 + 8 = 55' }] },
      { task: { cs: '63 − 7 = ?', vi: '63 − 7 = ?' }, steps: [
        { cs: 'Nejdřív odečteme 3: 63 − 3 = 60.', vi: 'Trừ 3 trước: 63 − 3 = 60.' },
        { cs: 'Zbývá odečíst 4: 60 − 4 = 56.', vi: 'Còn phải trừ 4: 60 − 4 = 56.' },
        { cs: '63 − 7 = 56', vi: '63 − 7 = 56' }] },
    ],
    plan: [
      { time: '5 phút', vi: 'Dùng 10 que tính bó thành 1 chục. Cho con xếp số 47 = 4 bó + 7 que.' },
      { time: '5 phút', vi: 'Xem 2 ví dụ, bấm 🔊 từng bước.' },
      { time: '15 phút', vi: 'Con làm phần Bài tập (Cvičení 1–3).' },
    ],
    phrases: [
      { cs: 'Kolik je to desítek a kolik jednotek?', vi: 'Có mấy chục và mấy đơn vị?' },
      { cs: 'Doplň do celé desítky.', vi: 'Làm tròn đến số chục.' },
      { cs: 'Čtyřicet sedm plus osm je padesát pět.', vi: 'Bốn mươi bảy cộng tám bằng năm mươi lăm.' },
    ],
    mistakes: ['Quên nhớ sang hàng chục: 47 + 8 = 45.', 'Trừ ngược đơn vị: 63 − 7 → lấy 7 − 3.'],
  },
  'g2-times25': {
    remember: { cs: 'Násobení = opakované sčítání.\nDělení = opak násobení.', vi: 'Nhân = cộng lặp lại.\nChia = ngược lại của nhân.' },
    worked: [
      { task: { cs: '3 · 4 = ?', vi: '3 · 4 = ?' }, visual: { type: 'objects', emoji: '🍓', groups: [4, 4, 4] }, steps: [
        { cs: '3 · 4 znamená 3 skupiny po 4.', vi: '3 · 4 nghĩa là 3 nhóm, mỗi nhóm 4.' },
        { cs: '4 + 4 + 4 = 12', vi: '4 + 4 + 4 = 12' },
        { cs: '3 · 4 = 12', vi: '3 · 4 = 12' }] },
      { task: { cs: '15 : 5 = ?', vi: '15 : 5 = ?' }, visual: { type: 'objects', emoji: '⚽', groups: [5, 5, 5] }, steps: [
        { cs: '15 míčů rozdělíme do skupin po 5.', vi: 'Chia 15 quả bóng thành các nhóm 5 quả.' },
        { cs: 'Vzniknou 3 skupiny.', vi: 'Được 3 nhóm.' },
        { cs: '15 : 5 = 3, protože 3 · 5 = 15.', vi: '15 : 5 = 3, vì 3 · 5 = 15.' }] },
    ],
    plan: [
      { time: '5 phút', vi: 'Đếm cách quãng bằng tiếng Séc cùng con (bấm 🔊 ở dưới).' },
      { time: '5 phút', vi: 'Xếp đồ vật thành nhóm bằng nhau, hỏi „Kolik skupin?“ (Mấy nhóm?).' },
      { time: '15 phút', vi: 'Con làm Bài tập, rồi chơi Trò chơi để thuộc nhanh.' },
    ],
    phrases: [
      { cs: 'dva, čtyři, šest, osm, deset', vi: 'hai, bốn, sáu, tám, mười (đếm cách 2)' },
      { cs: 'pět, deset, patnáct, dvacet, dvacet pět', vi: 'năm, mười, mười lăm, hai mươi, hai mươi lăm (đếm cách 5)' },
      { cs: 'Kolik je tři krát čtyři?', vi: 'Ba nhân bốn bằng bao nhiêu?' },
      { cs: 'Rozděl to spravedlivě.', vi: 'Chia đều ra nhé.' },
    ],
    mistakes: ['Nhầm nhân với cộng: 3 · 4 = 7.', 'Ở Séc nhân viết „·“, chia viết „:“.'],
  },
  'g2-clock': {
    remember: { cs: '„Půl“ a „čtvrt na“ říkáme podle hodiny, která PŘIJDE.\n7:30 = půl osmé', vi: '„Půl“ và „čtvrt na“ nói theo giờ SẮP TỚI.\n7:30 = „půl osmé“ (không phải 8:30!)' },
    worked: [
      { task: { cs: 'Kolik je hodin?', vi: 'Mấy giờ?' }, visual: { type: 'clock', h: 3, m: 0 }, steps: [
        { cs: 'Velká ručička je na 12 → celá hodina.', vi: 'Kim dài chỉ số 12 → giờ đúng.' },
        { cs: 'Malá ručička je na 3.', vi: 'Kim ngắn chỉ số 3.' },
        { cs: 'Jsou tři hodiny (3:00).', vi: '3 giờ đúng – „jsou tři hodiny“.' }] },
      { task: { cs: 'Kolik je hodin?', vi: 'Mấy giờ?' }, visual: { type: 'clock', h: 7, m: 30 }, steps: [
        { cs: 'Velká ručička je na 6 → půl.', vi: 'Kim dài chỉ số 6 → rưỡi.' },
        { cs: 'Malá ručička je mezi 7 a 8.', vi: 'Kim ngắn nằm giữa 7 và 8.' },
        { cs: 'Je půl osmé (7:30).', vi: '7 giờ 30 – tiếng Séc nói „půl osmé“ (nửa đường tới 8 giờ).' }] },
      { task: { cs: 'Kolik je hodin?', vi: 'Mấy giờ?' }, visual: { type: 'clock', h: 7, m: 15 }, steps: [
        { cs: 'Velká ručička je na 3 → čtvrt.', vi: 'Kim dài chỉ số 3 → 15 phút („čtvrt“ = một phần tư).' },
        { cs: 'Je čtvrt na osm (7:15).', vi: '7 giờ 15 – nói „čtvrt na osm“.' }] },
    ],
    plan: [
      { time: '5 phút', vi: 'Dùng đồng hồ kim thật. Bố mẹ học trước 3 cách nói ở ô vàng – đây là chỗ người Việt hay nhầm nhất.' },
      { time: '5 phút', vi: 'Xem 3 ví dụ, bấm 🔊 để nghe cách nói giờ.' },
      { time: '15 phút', vi: 'Con làm Bài tập. Cả ngày hỏi con „Kolik je hodin?“ khi nhìn đồng hồ.' },
    ],
    phrases: [
      { cs: 'Kolik je hodin?', vi: 'Mấy giờ rồi?' },
      { cs: 'Jsou tři hodiny.', vi: '3 giờ.' },
      { cs: 'Je půl osmé.', vi: '7 giờ 30.' },
      { cs: 'Je čtvrt na osm.', vi: '7 giờ 15.' },
      { cs: 'Jsou tři čtvrtě na osm.', vi: '7 giờ 45.' },
    ],
    mistakes: ['Hiểu „půl osmé“ là 8:30 – đúng phải là 7:30.', 'Nhầm kim giờ và kim phút.'],
  },
  'g4-round': {
    remember: { cs: '0–4 dolů, 5–9 nahoru.\nZnak ≐ = přibližně', vi: '0–4 làm tròn xuống, 5–9 làm tròn lên.\nDấu ≐ nghĩa là xấp xỉ.' },
    worked: [
      { task: { cs: 'Zaokrouhli 4 386 na stovky.', vi: 'Làm tròn 4 386 đến hàng trăm.' }, steps: [
        { cs: 'Hned za stovkami je číslice 8.', vi: 'Ngay sau hàng trăm là chữ số 8.' },
        { cs: '8 patří k 5–9 → zaokrouhlíme nahoru.', vi: '8 thuộc 5–9 → làm tròn lên.' },
        { cs: '4 386 ≐ 4 400', vi: '4 386 ≐ 4 400' }] },
      { task: { cs: 'Zaokrouhli 275 na desítky.', vi: 'Làm tròn 275 đến hàng chục.' }, steps: [
        { cs: 'Za desítkami je číslice 5.', vi: 'Sau hàng chục là chữ số 5.' },
        { cs: '5 → nahoru.', vi: '5 → làm tròn lên.' },
        { cs: '275 ≐ 280', vi: '275 ≐ 280' }] },
    ],
    plan: [
      { time: '5 phút', vi: 'Hỏi con giá đồ trong siêu thị „khoảng bao nhiêu tiền?“.' },
      { time: '5 phút', vi: 'Xem ví dụ, nhấn mạnh: chỉ nhìn MỘT chữ số ngay sau hàng cần làm tròn.' },
      { time: '15 phút', vi: 'Con làm Bài tập.' },
    ],
    phrases: [
      { cs: 'Zaokrouhli na stovky.', vi: 'Làm tròn đến hàng trăm.' },
      { cs: 'Nahoru, nebo dolů?', vi: 'Làm tròn lên hay xuống?' },
      { cs: 'Je to přibližně čtyři tisíce čtyři sta.', vi: 'Khoảng bốn nghìn bốn trăm.' },
    ],
    mistakes: ['Nhìn sai chữ số (nhìn chữ số cuối thay vì chữ số ngay sau hàng làm tròn).', 'Số 5 làm tròn xuống – sai, 5 luôn làm tròn lên.'],
  },
  'g4-mul': {
    remember: { cs: 'Násobíme zprava doleva.\nCo si pamatuji, přičtu v dalším řádu.', vi: 'Nhân từ phải sang trái.\nSố nhớ thì cộng vào hàng tiếp theo.' },
    worked: [
      { task: { cs: '346 · 7 = ?', vi: '346 · 7 = ?' }, visual: { type: 'column', a: 346, b: 7, op: '·' }, steps: [
        { cs: '7 · 6 = 42, píšu 2, 4 si pamatuji.', vi: '7 · 6 = 42, viết 2, nhớ 4.' },
        { cs: '7 · 4 = 28, 28 + 4 = 32, píšu 2, 3 si pamatuji.', vi: '7 · 4 = 28, 28 + 4 = 32, viết 2, nhớ 3.' },
        { cs: '7 · 3 = 21, 21 + 3 = 24, píšu 24.', vi: '7 · 3 = 21, 21 + 3 = 24, viết 24.' },
        { cs: '346 · 7 = 2422', vi: '346 · 7 = 2422' }] },
      { task: { cs: '34 · 26 = ?', vi: '34 · 26 = ?' }, visual: { type: 'column', a: 34, b: 26, op: '·' }, steps: [
        { cs: 'První řádek: 34 · 6 = 204.', vi: 'Dòng 1: 34 · 6 = 204.' },
        { cs: 'Druhý řádek (posunutý): 34 · 20 = 680.', vi: 'Dòng 2 (lùi sang trái 1 cột): 34 · 20 = 680.' },
        { cs: 'Sečteme: 204 + 680 = 884.', vi: 'Cộng lại: 204 + 680 = 884.' }] },
    ],
    plan: [
      { time: '5 phút', vi: 'Ôn nhanh bảng cửu chương (con phải thuộc trước).' },
      { time: '10 phút', vi: 'Xem ví dụ, cho con chép lại trên giấy kẻ ô.' },
      { time: '15 phút', vi: 'Con làm Bài tập trên giấy rồi nhập kết quả.' },
    ],
    phrases: [
      { cs: 'Píšu dvě, čtyři si pamatuji.', vi: 'Viết hai, nhớ bốn.' },
      { cs: 'Kolik si pamatuješ?', vi: 'Con đang nhớ mấy?' },
      { cs: 'Udělej odhad.', vi: 'Ước lượng thử xem.' },
    ],
    mistakes: ['Quên cộng số nhớ.', 'Nhân 2 chữ số: quên lùi dòng thứ hai sang trái.'],
  },
  'g4-div': {
    remember: { cs: 'Dělíme zleva.\nZkouška: podíl · dělitel + zbytek = dělenec', vi: 'Chia từ trái sang phải.\nThử lại: thương · số chia + số dư = số bị chia.' },
    worked: [
      { task: { cs: '864 : 4 = ?', vi: '864 : 4 = ?' }, steps: [
        { cs: '8 : 4 = 2, píšu 2.', vi: '8 : 4 = 2, viết 2.' },
        { cs: '6 : 4 = 1, zbytek 2. Připíšu 4 → 24.', vi: '6 : 4 = 1, dư 2. Hạ 4 xuống → 24.' },
        { cs: '24 : 4 = 6, píšu 6.', vi: '24 : 4 = 6, viết 6.' },
        { cs: '864 : 4 = 216. Zkouška: 216 · 4 = 864.', vi: '864 : 4 = 216. Thử lại: 216 · 4 = 864.' }] },
      { task: { cs: '157 : 3 = ?', vi: '157 : 3 = ?' }, steps: [
        { cs: '15 : 3 = 5, píšu 5.', vi: '15 : 3 = 5, viết 5.' },
        { cs: '7 : 3 = 2, zbytek 1.', vi: '7 : 3 = 2, dư 1.' },
        { cs: 'Výsledek: 52, zbytek 1.', vi: 'Kết quả: 52, dư 1.' },
        { cs: 'Zkouška: 52 · 3 + 1 = 157.', vi: 'Thử lại: 52 · 3 + 1 = 157.' }] },
    ],
    plan: [
      { time: '5 phút', vi: 'Xem vở của con: cách viết phép chia ở Séc khác Việt Nam. Làm theo cách cô dạy.' },
      { time: '10 phút', vi: 'Xem 2 ví dụ, bấm 🔊 từng bước.' },
      { time: '15 phút', vi: 'Con làm Bài tập, luôn „thử lại“.' },
    ],
    phrases: [
      { cs: 'Kolikrát se čtyřka vejde do osmi?', vi: '8 chứa được mấy lần 4?' },
      { cs: 'Připiš další číslici.', vi: 'Hạ chữ số tiếp theo xuống.' },
      { cs: 'Udělej zkoušku.', vi: 'Thử lại xem.' },
    ],
    mistakes: ['Quên hạ chữ số tiếp theo.', 'Số dư lớn hơn số chia.'],
  },
  'cz1-letters': {
    remember: { cs: 'Slova tleskáme po slabikách.\nKaždá slabika má samohlásku.', vi: 'Vỗ tay theo từng âm tiết.\nMỗi âm tiết có một nguyên âm.' },
    worked: [
      { task: { cs: 'Jakým písmenem začíná „ryba“?', vi: '„ryba“ (con cá) bắt đầu bằng chữ gì?' }, visual: { type: 'emoji', char: '🐟' }, steps: [
        { cs: 'Řekneme pomalu: r-y-b-a.', vi: 'Đọc chậm: r-y-b-a.' },
        { cs: 'První hláska je R.', vi: 'Âm đầu tiên là R.' },
        { cs: 'Ryba začíná písmenem R.', vi: 'Ryba bắt đầu bằng chữ R.' }] },
      { task: { cs: 'Kolik slabik má „čokoláda“?', vi: '„čokoláda“ có mấy âm tiết?' }, visual: { type: 'emoji', char: '🍫' }, steps: [
        { cs: 'Vytleskáme: čo-ko-lá-da.', vi: 'Vỗ tay: čo-ko-lá-da.' },
        { cs: 'Tleskli jsme čtyřikrát.', vi: 'Vỗ được 4 cái.' },
        { cs: 'Čokoláda má 4 slabiky.', vi: 'Čokoláda có 4 âm tiết.' }] },
    ],
    plan: [
      { time: '5 phút', vi: 'Bấm 🔊 cho con nghe từng từ, con nhắc lại và vỗ tay theo âm tiết.' },
      { time: '5 phút', vi: 'Xem 2 ví dụ ở tab Lý thuyết.' },
      { time: '10 phút', vi: 'Con làm Bài tập. Bố mẹ đọc từ tiếng Séc (có ghi sẵn trong phần tiếng Việt) cho con nghe.' },
    ],
    phrases: [
      { cs: 'Vytleskej to slovo.', vi: 'Con vỗ tay theo từ đó.' },
      { cs: 'Jaké je první písmeno?', vi: 'Chữ cái đầu tiên là gì?' },
      { cs: 'Přečti mi to slovo.', vi: 'Đọc từ này cho mẹ nghe.' },
    ],
    mistakes: ['Đếm chữ cái thay vì âm tiết.', '„au“, „ou“ là MỘT âm (nguyên âm đôi), không tách ra.'],
  },
  'cz2-yi': {
    remember: { cs: 'Tvrdé: h, ch, k, r, d, t, n → y\nMěkké: ž, š, č, ř, c, j, ď, ť, ň → i', vi: 'Cứng: h, ch, k, r, d, t, n → viết y\nMềm: ž, š, č, ř, c, j, ď, ť, ň → viết i' },
    worked: [
      { task: { cs: 'Doplň: k_tara', vi: 'Điền: k_tara (đàn ghi-ta)' }, steps: [
        { cs: 'Před mezerou je K.', vi: 'Trước chỗ trống là K.' },
        { cs: 'K je tvrdá souhláska.', vi: 'K là phụ âm cứng.' },
        { cs: 'Píšeme tvrdé y: kytara.', vi: 'Viết y cứng: kytara.' }] },
      { task: { cs: 'Doplň: č_slo', vi: 'Điền: č_slo (con số)' }, steps: [
        { cs: 'Před mezerou je Č.', vi: 'Trước chỗ trống là Č.' },
        { cs: 'Č je měkká souhláska.', vi: 'Č là phụ âm mềm.' },
        { cs: 'Píšeme měkké í: číslo.', vi: 'Viết í mềm: číslo.' }] },
    ],
    plan: [
      { time: '5 phút', vi: 'Bấm 🔊 ô vàng, cùng con đọc 2 dãy phụ âm như bài vè.' },
      { time: '5 phút', vi: 'Xem ví dụ.' },
      { time: '15 phút', vi: 'Con làm Bài tập. Sai thì hỏi lại „Je to tvrdá, nebo měkká?“.' },
    ],
    phrases: [
      { cs: 'Tvrdé souhlásky: h, ch, k, r, d, t, n.', vi: 'Phụ âm cứng: h, ch, k, r, d, t, n.' },
      { cs: 'Měkké souhlásky: ž, š, č, ř, c, j, ď, ť, ň.', vi: 'Phụ âm mềm: ž, š, č, ř, c, j, ď, ť, ň.' },
      { cs: 'Je to tvrdá, nebo měkká souhláska?', vi: 'Đây là phụ âm cứng hay mềm?' },
    ],
    mistakes: ['Viết theo âm nghe được – y và i đọc giống nhau, phải dùng quy tắc.', 'Quên „ch“ là MỘT chữ cái trong tiếng Séc (phụ âm cứng).'],
  },
  'cz3-vyjm-b': {
    remember: { cs: 'by, být, bydlit, obyvatel, byt, příbytek, nábytek, dobytek, bystrý, bylina, kobyla, býk, Přibyslav', vi: 'Các từ này (và từ cùng họ) viết y sau B. Còn lại sau B viết i.' },
    worked: [
      { task: { cs: 'Doplň: b_lina', vi: 'Điền: b_lina (cây thảo dược)' }, steps: [
        { cs: 'Je „bylina“ vyjmenované slovo po B? Ano.', vi: '„bylina“ có trong danh sách không? Có.' },
        { cs: 'Píšeme y: bylina.', vi: 'Viết y: bylina.' }] },
      { task: { cs: 'Doplň: b_lý', vi: 'Điền: b_lý (màu trắng)' }, steps: [
        { cs: 'Je „bílý“ vyjmenované slovo? Ne.', vi: '„bílý“ có trong danh sách không? Không.' },
        { cs: 'Není ani příbuzné s vyjmenovaným slovem.', vi: 'Cũng không cùng họ với từ nào trong danh sách.' },
        { cs: 'Píšeme í: bílý.', vi: 'Viết í: bílý.' }] },
    ],
    plan: [
      { time: '5 phút', vi: 'Bấm 🔊 ô vàng, đọc danh sách cùng con 3 lần.' },
      { time: '5 phút', vi: 'Xem ví dụ.' },
      { time: '15 phút', vi: 'Con làm Bài tập. Mỗi tối đọc lại danh sách 1 lần.' },
    ],
    phrases: [
      { cs: 'Řekni mi vyjmenovaná slova po B.', vi: 'Con đọc các từ liệt kê sau B cho mẹ nghe.' },
      { cs: 'Je to vyjmenované slovo?', vi: 'Từ này có trong danh sách không?' },
      { cs: 'Najdi slovo příbuzné.', vi: 'Tìm từ cùng họ.' },
    ],
    mistakes: ['Nhầm „být“ (thì, là – viết y) với „bít“ (đánh – viết i): nghĩa khác nên chính tả khác.', 'Quên từ cùng họ cũng viết y (bydliště, bývalý).'],
  },
  'cz4-druhy': {
    remember: { cs: '1 podst. jm., 2 příd. jm., 3 zájmena, 4 číslovky, 5 slovesa, 6 příslovce, 7 předložky, 8 spojky, 9 částice, 10 citoslovce', vi: '1 danh từ, 2 tính từ, 3 đại từ, 4 số từ, 5 động từ, 6 trạng từ, 7 giới từ, 8 liên từ, 9 tiểu từ, 10 thán từ' },
    worked: [
      { task: { cs: 'Pes rychle běží.', vi: 'Pes rychle běží. (Con chó chạy nhanh.)' }, steps: [
        { cs: 'Pes – kdo? → 1 podstatné jméno.', vi: 'Pes (con chó) – ai/cái gì? → 1 danh từ.' },
        { cs: 'rychle – jak? → 6 příslovce.', vi: 'rychle (nhanh) – như thế nào? → 6 trạng từ.' },
        { cs: 'běží – co dělá? → 5 sloveso.', vi: 'běží (chạy) – làm gì? → 5 động từ.' }] },
      { task: { cs: 'velký strom', vi: 'velký strom (cái cây to)' }, steps: [
        { cs: 'velký – jaký? → 2 přídavné jméno.', vi: 'velký (to) – như thế nào? → 2 tính từ.' },
        { cs: 'strom – co? → 1 podstatné jméno.', vi: 'strom (cây) – cái gì? → 1 danh từ.' }] },
    ],
    plan: [
      { time: '5 phút', vi: 'Bấm 🔊 ô vàng, học thuộc thứ tự 10 từ loại.' },
      { time: '5 phút', vi: 'Xem ví dụ: dùng câu hỏi để đoán từ loại.' },
      { time: '15 phút', vi: 'Con làm Bài tập.' },
    ],
    phrases: [
      { cs: 'Kdo? Co?', vi: 'Ai? Cái gì? (danh từ)' },
      { cs: 'Jaký? Jaká? Jaké?', vi: 'Như thế nào? (tính từ)' },
      { cs: 'Co dělá?', vi: 'Làm gì? (động từ)' },
      { cs: 'Jak? Kde? Kdy?', vi: 'Thế nào? Ở đâu? Khi nào? (trạng từ)' },
    ],
    mistakes: ['Nhầm tính từ (rychlý – nhanh nhẹn) với trạng từ (rychle – một cách nhanh).', 'Nhầm số thứ tự các từ loại.'],
  },
  'cz5-pady': {
    remember: { cs: '1. kdo, co · 2. koho, čeho · 3. komu, čemu · 4. koho, co · 5. oslovujeme · 6. o kom, o čem · 7. s kým, s čím', vi: '7 câu hỏi của 7 cách – học thuộc theo thứ tự.' },
    worked: [
      { task: { cs: 'Jdu k babičce.', vi: 'Jdu k babičce. (Con đến nhà bà.)' }, steps: [
        { cs: 'Slovo „babičce“ má předložku k.', vi: 'Từ „babičce“ đi với giới từ k (đến).' },
        { cs: 'Ptáme se: ke komu? → komu? čemu?', vi: 'Hỏi: đến ai? → komu? čemu?' },
        { cs: 'To je 3. pád.', vi: 'Đó là cách 3.' }] },
      { task: { cs: 'Hraju si s tátou.', vi: 'Hraju si s tátou. (Con chơi với bố.)' }, steps: [
        { cs: 'Ptáme se: s kým? s čím?', vi: 'Hỏi: với ai? → s kým? s čím?' },
        { cs: 'To je 7. pád.', vi: 'Đó là cách 7.' }] },
    ],
    plan: [
      { time: '5 phút', vi: 'Bấm 🔊 ô vàng, đọc 7 câu hỏi cùng con.' },
      { time: '5 phút', vi: 'Xem ví dụ: tìm giới từ trước, rồi đặt câu hỏi.' },
      { time: '15 phút', vi: 'Con làm Bài tập.' },
    ],
    phrases: [
      { cs: 'Kdo, co – koho, čeho – komu, čemu – koho, co – oslovujeme – o kom, o čem – s kým, s čím.', vi: 'Thứ tự 7 câu hỏi (đọc như bài vè).' },
      { cs: 'Na jakou otázku odpovídá?', vi: 'Từ này trả lời câu hỏi nào?' },
      { cs: 'Který je to pád?', vi: 'Đây là cách mấy?' },
    ],
    mistakes: ['Nhầm cách 1 và cách 4 (đều hỏi „co?“): cách 1 là chủ ngữ, cách 4 là đối tượng (vidím co?).', 'Quên giới từ khi đặt câu hỏi.'],
  },
}
