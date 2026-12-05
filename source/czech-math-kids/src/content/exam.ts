// Ôn thi vào gymnázium / trường cấp 3: Jednotná přijímací zkouška (JPZ, CERMAT).
// Đề thi thử ghép từ bài tự sinh của app + câu kiểu đề thi + đọc hiểu đoạn văn. Chấm theo điểm /50 như đề thật.
import type { Bi, Exercise, Grade, Lesson, Level } from '../types'
import { bankLesson, type Item } from './bank'
import { LESSONS } from './curriculum'
import { shuffle } from '../engine/util'
import { exKey } from '../engine/recent'

export type ExamId = '8' | '6' | '4'
export type ExamSubject = 'math' | 'czech'

type ExamInfo = {
  id: ExamId; icon: string; short: string; title: Bi; from: Bi; grades: Grade[]
  dates: string[] // 2 termíny řádné (ISO)
  mathGrades: Grade[]; czechGrades: Grade[]
}
// Termíny 2027: sdělení MŠMT č. j. MSMT-525/2026-13
export const EXAMS: ExamInfo[] = [
  { id: '8', icon: '🎒', short: '8leté gymnázium', title: { cs: 'Osmileté gymnázium', vi: 'Gymnázium 8 năm' }, from: { cs: 'z 5. třídy', vi: 'thi khi học lớp 5' }, grades: [4, 5],
    dates: ['2027-04-14', '2027-04-15'], mathGrades: [4, 5], czechGrades: [3, 4, 5] },
  { id: '6', icon: '📘', short: '6leté gymnázium', title: { cs: 'Šestileté gymnázium', vi: 'Gymnázium 6 năm' }, from: { cs: 'ze 7. třídy', vi: 'thi khi học lớp 7' }, grades: [6, 7],
    dates: ['2027-04-14', '2027-04-15'], mathGrades: [5, 6, 7], czechGrades: [5, 6, 7] },
  { id: '4', icon: '🎓', short: 'Střední škola (4leté)', title: { cs: 'Čtyřleté obory (SŠ s maturitou)', vi: 'Cấp 3 (gymnázium 4 năm, trường có thi tú tài)' }, from: { cs: 'z 9. třídy', vi: 'thi khi học lớp 9' }, grades: [8, 9],
    dates: ['2027-04-12', '2027-04-13'], mathGrades: [6, 7, 8, 9], czechGrades: [6, 7, 8, 9] },
]
export const SUBSTITUTE_DATES = ['2027-04-29', '2027-04-30']
export const examFor = (g: Grade) => EXAMS.find((e) => e.grades.includes(g))
export const examById = (id: ExamId) => EXAMS.find((e) => e.id === id)!
export const EXAM_FORMAT: Record<ExamSubject, { min: number; points: number; cs: string; vi: string; icon: string }> = {
  math: { min: 70, points: 50, cs: 'Matematika', vi: 'Toán', icon: '🧮' },
  czech: { min: 60, points: 50, cs: 'Český jazyk a literatura', vi: 'Tiếng Séc và văn học', icon: '📖' },
}

// ---------------- Câu kiểu đề thi (toán) ----------------
const RVP = 'Jednotná přijímací zkouška – typ úloh CERMAT'
const mk = (id: string, title: Bi, items: Item[]) => bankLesson({ id, grade: 5, icon: '🎯', title, rvp: RVP, theory: [], terms: [], parentTip: '' }, items)

const M8: Item[] = [
  ['Vypočítejte v litrech čtyři pětiny z 8 hektolitrů.', 'Tính bằng lít bốn phần năm của 8 hectolit.', '640 l', ['160 l', '6 400 l', '64 l'], '8 hl = 800 l; 800 : 5 · 4 = 640 l.'],
  ['Petr má o 12 kuliček víc než Jana. Dohromady mají 50 kuliček. Kolik má Jana?', 'Petr có nhiều hơn Jana 12 viên bi. Cả hai có 50 viên. Jana có bao nhiêu?', '19', ['31', '25', '38'], '(50 − 12) : 2 = 19.'],
  ['Kolik minut je 2 h 15 min + 1 h 50 min?', '2 giờ 15 phút + 1 giờ 50 phút bằng bao nhiêu phút?', '245', ['205', '365', '225'], '4 h 5 min = 245 min.'],
  ['Čtverec má obvod 36 cm. Jaký má obsah?', 'Hình vuông có chu vi 36 cm. Diện tích bằng bao nhiêu?', '81 cm²', ['36 cm²', '144 cm²', '9 cm²'], 'Cạnh 36 : 4 = 9 cm, diện tích 9 · 9 = 81 cm².'],
  ['Které číslo chybí? 3, 7, 15, 31, ?', 'Số nào còn thiếu? 3, 7, 15, 31, ?', '63', ['47', '62', '55'], 'Mỗi số = số trước · 2 + 1: 31 · 2 + 1 = 63.'],
  ['Lístek do kina stojí 120 Kč, dítě platí polovinu. Kolik zaplatí 2 dospělí a 3 děti?', 'Vé xem phim 120 Kč, trẻ em trả nửa giá. 2 người lớn và 3 trẻ em trả bao nhiêu?', '420 Kč', ['600 Kč', '360 Kč', '480 Kč'], '2 · 120 + 3 · 60 = 240 + 180 = 420 Kč.'],
  ['Obdélník má strany 8 cm a 5 cm. Kolik čtverců 1 cm × 1 cm se do něj vejde?', 'Hình chữ nhật cạnh 8 cm và 5 cm chứa được bao nhiêu ô vuông 1 cm × 1 cm?', '40', ['26', '13', '80'], '8 · 5 = 40.'],
  ['Vlak odjel v 9:45 a jel 2 h 30 min. Kdy přijel?', 'Tàu khởi hành lúc 9:45, chạy 2 giờ 30 phút. Tàu đến lúc mấy giờ?', '12:15', ['11:15', '12:45', '11:75'], '9:45 + 2:30 = 12:15.'],
  ['Kolikrát je 3 000 větší než 30?', '3 000 lớn gấp bao nhiêu lần 30?', '100krát', ['10krát', '1000krát', '2 970krát'], '3 000 : 30 = 100.'],
  ['Na stole je 5 krabic po 12 tužkách. Rozdáme je rovným dílem 6 dětem. Kolik dostane každé?', 'Có 5 hộp, mỗi hộp 12 bút chì. Chia đều cho 6 bạn. Mỗi bạn được mấy cây?', '10', ['12', '6', '8'], '5 · 12 = 60, 60 : 6 = 10.'],
  ['Pyramida má v 1. patře 1 kostku, ve 2. patře 3, ve 3. patře 5… Kolik kostek je v 6. patře?', 'Kim tự tháp: tầng 1 có 1 khối, tầng 2 có 3, tầng 3 có 5… Tầng 6 có bao nhiêu khối?', '11', ['12', '13', '36'], 'Mỗi tầng thêm 2: 1, 3, 5, 7, 9, 11.'],
  ['Kolik je třetina z poloviny čísla 120?', 'Một phần ba của một nửa số 120 là bao nhiêu?', '20', ['40', '60', '30'], '120 : 2 = 60, 60 : 3 = 20.'],
]
const M6: Item[] = [
  ['Vypočítejte, kolik je 25 % z 3,6 kg (v gramech).', 'Tính 25 % của 3,6 kg (bằng gam).', '900 g', ['90 g', '9 g', '1 440 g'], '3,6 kg = 3 600 g; 3 600 : 4 = 900 g.'],
  ['Jaký je největší společný dělitel čísel 48 a 72?', 'ƯCLN của 48 và 72 là?', '24', ['12', '8', '144'], 'D(48, 72) = 24.'],
  ['Úhel α = 37° 45′. Jaký je k němu vedlejší úhel?', 'Góc α = 37° 45′. Góc kề bù của nó là?', '142° 15′', ['142° 55′', '52° 15′', '143° 15′'], '180° − 37° 45′ = 142° 15′.'],
  ['Kvádr má rozměry 2 dm, 3 dm a 5 dm. Kolik litrů vody se do něj vejde?', 'Hình hộp kích thước 2 dm, 3 dm, 5 dm chứa được bao nhiêu lít nước?', '30 l', ['10 l', '300 l', '62 l'], '2 · 3 · 5 = 30 dm³ = 30 l.'],
  ['Cena 800 Kč se snížila o 15 %. Jaká je nová cena?', 'Giá 800 Kč giảm 15 %. Giá mới là?', '680 Kč', ['785 Kč', '120 Kč', '650 Kč'], '800 · 0,85 = 680 Kč.'],
  ['Vypočítejte: 2/3 + 3/4', 'Tính: 2/3 + 3/4', '17/12', ['5/7', '5/12', '6/12'], '8/12 + 9/12 = 17/12.'],
  ['Mapa má měřítko 1 : 25 000. Na mapě je vzdálenost 6 cm. Kolik je to ve skutečnosti?', 'Bản đồ tỉ lệ 1 : 25 000, khoảng cách trên bản đồ 6 cm. Ngoài thực tế là?', '1,5 km', ['15 km', '150 m', '4,2 km'], '6 · 25 000 = 150 000 cm = 1,5 km.'],
  ['Tři dělníci postaví plot za 8 hodin. Za kolik hodin ho postaví 4 dělníci?', '3 người dựng hàng rào mất 8 giờ. 4 người mất mấy giờ?', '6 h', ['10 h', '32 h', '5 h'], '3 · 8 = 24; 24 : 4 = 6 giờ.'],
  ['Kolik je (−3) · (−4) − 15?', '(−3) · (−4) − 15 bằng bao nhiêu?', '−3', ['27', '3', '−27'], '12 − 15 = −3.'],
  ['Rozdělte 84 Kč v poměru 3 : 4.', 'Chia 84 Kč theo tỉ số 3 : 4.', '36 Kč a 48 Kč', ['42 Kč a 42 Kč', '21 Kč a 63 Kč', '30 Kč a 54 Kč'], '84 : 7 = 12; 36 và 48.'],
  ['Trojúhelník má úhly v poměru 1 : 2 : 3. Jak velký je největší úhel?', 'Ba góc tam giác tỉ lệ 1 : 2 : 3. Góc lớn nhất bằng?', '90°', ['60°', '120°', '30°'], '180 : 6 = 30; 3 · 30 = 90°.'],
  ['Kolik hran má krychle?', 'Hình lập phương có bao nhiêu cạnh?', '12', ['8', '6', '24'], '12 cạnh (8 đỉnh, 6 mặt).'],
]
const M4: Item[] = [
  ['Řešte rovnici: 3(x − 2) = x + 8', 'Giải phương trình: 3(x − 2) = x + 8', 'x = 7', ['x = 5', 'x = 3', 'x = −7'], '3x − 6 = x + 8 → 2x = 14 → x = 7.'],
  ['Zjednodušte: (a + 3)² − a²', 'Rút gọn: (a + 3)² − a²', '6a + 9', ['9', '6a', 'a + 9'], 'a² + 6a + 9 − a² = 6a + 9.'],
  ['Přepona pravoúhlého trojúhelníku má 13 cm, odvěsna 5 cm. Jaký je obsah trojúhelníku?', 'Tam giác vuông có cạnh huyền 13 cm, một cạnh góc vuông 5 cm. Diện tích?', '30 cm²', ['65 cm²', '60 cm²', '32,5 cm²'], 'Cạnh kia = 12 cm; 5 · 12 : 2 = 30 cm².'],
  ['Zboží zdražilo o 20 % a pak zlevnilo o 20 %. Jak se změnila původní cena?', 'Hàng tăng giá 20 % rồi giảm 20 %. So với giá ban đầu thì sao?', 'klesla o 4 %', ['nezměnila se', 'stoupla o 4 %', 'klesla o 20 %'], '1,2 · 0,8 = 0,96 → giảm 4 %.'],
  ['Válec má poloměr 3 cm a výšku 10 cm. Jaký je jeho objem (π ≐ 3,14)?', 'Hình trụ bán kính 3 cm, cao 10 cm. Thể tích (π ≐ 3,14)?', '282,6 cm³', ['94,2 cm³', '188,4 cm³', '28,26 cm³'], '3,14 · 9 · 10 = 282,6 cm³.'],
  ['Vyřešte soustavu: x + y = 10, x − y = 4. Kolik je x · y?', 'Giải hệ x + y = 10, x − y = 4. Tính x · y.', '21', ['24', '40', '16'], 'x = 7, y = 3 → 21.'],
  ['Auto jede 90 km/h. Kolik metrů ujede za 1 minutu?', 'Ô tô chạy 90 km/h. 1 phút đi được bao nhiêu mét?', '1 500 m', ['900 m', '150 m', '5 400 m'], '90 000 m : 60 = 1 500 m.'],
  ['Kolik je √(16 + 9) · 2²?', '√(16 + 9) · 2² bằng bao nhiêu?', '20', ['28', '10', '100'], '√25 · 4 = 5 · 4 = 20.'],
  ['Průměr čísel 4, 7, x, 9 je 7. Jaké je x?', 'Trung bình cộng của 4, 7, x, 9 là 7. Tìm x.', '8', ['7', '6', '10'], '4 · 7 = 28; 28 − 20 = 8.'],
  ['Funkce y = 2x − 6 protíná osu x v bodě…', 'Đồ thị y = 2x − 6 cắt trục x tại điểm…', '[3; 0]', ['[0; −6]', '[−3; 0]', '[6; 0]'], '2x − 6 = 0 → x = 3.'],
  ['Kolikrát se zvětší objem krychle, když zdvojnásobíme hranu?', 'Nếu cạnh hình lập phương gấp đôi, thể tích tăng mấy lần?', '8krát', ['2krát', '4krát', '6krát'], '2³ = 8.'],
  ['Kolik procent je 18 z 72?', '18 là bao nhiêu phần trăm của 72?', '25 %', ['18 %', '40 %', '4 %'], '18 : 72 = 0,25 = 25 %.'],
]

// ---------------- Đọc hiểu (đoạn văn tự soạn, không trích sách) ----------------
type Passage = { title: string; cs: string; vi: string; qs: Item[] }
const R8: Passage[] = [
  { title: 'Ztracený klíč', cs: 'Tomáš se v pondělí vracel ze školy a zjistil, že nemá klíč od bytu. Prohledal batoh i kapsy bundy, ale klíč nikde. Zazvonil tedy u sousedky paní Novákové, která měla náhradní klíč. Paní Nováková se usmála: „Tohle se ti stává už potřetí, Tomáši.“ Večer pak táta přidělal na klíč červenou kožený přívěsek se zvonečkem. Od té doby Tomáš klíč nikdy neztratil, protože ho vždycky slyšel cinkat.',
    vi: 'Thứ Hai Tomáš đi học về thì phát hiện không có chìa khóa nhà. Cậu lục cặp và túi áo khoác nhưng không thấy. Cậu bấm chuông nhà bà hàng xóm Nováková, người giữ chìa dự phòng. Bà cười: „Đây là lần thứ ba rồi đấy, Tomáš.“ Tối đó bố gắn vào chìa khóa một móc da màu đỏ có chuông nhỏ. Từ đó Tomáš không bao giờ làm mất chìa nữa, vì luôn nghe thấy tiếng leng keng.',
    qs: [
      ['Který den Tomáš ztratil klíč?', 'Tomáš mất chìa khóa vào ngày nào?', 'v pondělí', ['v úterý', 'v neděli'], 'Câu đầu: „v pondělí“.'],
      ['Kolikrát se Tomášovi stalo, že neměl klíč?', 'Tomáš đã quên chìa bao nhiêu lần?', 'třikrát', ['jednou', 'dvakrát'], 'Bà nói „už potřetí“ = lần thứ ba.'],
      ['Proč Tomáš klíč už neztratil?', 'Vì sao Tomáš không mất chìa nữa?', 'slyšel zvoneček', ['nosil ho v ruce', 'klíč měla sousedka'], 'Vì nghe tiếng chuông leng keng.'],
      ['Najděte v textu chybu ve shodě přídavného jména:', 'Tìm lỗi hòa hợp tính từ trong văn bản:', 'červenou kožený přívěsek', ['náhradní klíč', 'kapsy bundy'], 'Đúng phải là „červený kožený přívěsek“ (přívěsek – giống đực).'],
    ] },
  { title: 'Vlaštovky', cs: 'Vlaštovky patří mezi tažné ptáky. Na podzim se shromažďují na elektrických drátech a potom odlétají do Afriky. Cesta je dlouhá několik tisíc kilometrů. Ptáci letí hlavně ve dne a potravu, tedy hmyz, chytají přímo za letu. Na jaře se vracejí a často hnízdí na stejném místě jako minulý rok, například ve stájích nebo pod střechami domů. Hnízdo staví z bláta a stébel trávy.',
    vi: 'Chim én thuộc loài chim di cư. Mùa thu chúng tụ tập trên dây điện rồi bay sang châu Phi. Hành trình dài vài nghìn km. Chim bay chủ yếu ban ngày và bắt côn trùng ngay khi đang bay. Mùa xuân chúng quay về, thường làm tổ đúng chỗ năm trước, như trong chuồng ngựa hay dưới mái nhà. Tổ được làm từ bùn và cọng cỏ.',
    qs: [
      ['Kam vlaštovky na podzim odlétají?', 'Mùa thu chim én bay đi đâu?', 'do Afriky', ['do Asie', 'na sever'], 'Sang châu Phi.'],
      ['Čím se vlaštovky živí?', 'Chim én ăn gì?', 'hmyzem', ['semínky', 'rybami'], 'Côn trùng.'],
      ['Z čeho staví vlaštovka hnízdo?', 'Chim én làm tổ bằng gì?', 'z bláta a trávy', ['z větví', 'z peří'], 'Bùn và cọng cỏ.'],
      ['Které tvrzení podle textu NEPLATÍ?', 'Ý nào KHÔNG đúng theo văn bản?', 'Vlaštovky létají hlavně v noci.', ['Vlaštovky jsou tažní ptáci.', 'Na jaře se vracejí.'], 'Văn bản nói chim bay chủ yếu ban ngày.'],
    ] },
  { title: 'Školní výlet', cs: 'Třída 5. B jela na výlet na hrad Karlštejn. Autobus odjížděl v osm hodin ráno od školy. Paní učitelka připomněla, že každý musí mít svačinu, pití a pevné boty. Cesta trvala hodinu a půl. Na hradě je průvodce provedl sály a vyprávěl o králi Karlu IV., který hrad nechal postavit. Nejvíc se dětem líbila studna, do které museli strážci dříve chodit pro vodu.',
    vi: 'Lớp 5. B đi tham quan lâu đài Karlštejn. Xe buýt khởi hành lúc 8 giờ sáng từ trường. Cô giáo nhắc mỗi bạn phải mang đồ ăn nhẹ, nước uống và giày chắc chắn. Đường đi mất một tiếng rưỡi. Ở lâu đài, hướng dẫn viên dẫn các bạn qua các phòng và kể về vua Karl IV, người cho xây lâu đài. Các bạn thích nhất cái giếng nơi lính gác ngày xưa phải lấy nước.',
    qs: [
      ['V kolik hodin přijeli na Karlštejn?', 'Các bạn đến Karlštejn lúc mấy giờ?', 'v 9:30', ['v 8:00', 'v 9:00'], '8:00 + 1 giờ 30 phút = 9:30.'],
      ['Kdo nechal hrad postavit?', 'Ai cho xây lâu đài?', 'Karel IV.', ['průvodce', 'paní učitelka'], 'Vua Karl IV.'],
      ['Co se dětem líbilo nejvíce?', 'Các bạn thích gì nhất?', 'studna', ['autobus', 'svačina'], 'Cái giếng.'],
      ['Slovo „pevné“ ve spojení „pevné boty“ je slovní druh:', 'Từ „pevné“ trong „pevné boty“ thuộc từ loại:', 'přídavné jméno', ['podstatné jméno', 'sloveso'], 'Tính từ.'],
    ] },
]
const R6: Passage[] = [
  { title: 'Proč listí na podzim mění barvu', cs: 'Zelenou barvu listů způsobuje chlorofyl, který rostlinám pomáhá vyrábět živiny ze světla. Na podzim jsou dny kratší a chladnější, a proto strom chlorofyl přestává vytvářet. Zelená barva postupně mizí a objevují se žluté a oranžové barviva, která byla v listech ukryta celé léto. Červená barva vzniká v některých stromech nově, hlavně za slunečných dnů a chladných nocí.',
    vi: 'Màu xanh của lá là do chất diệp lục giúp cây tạo dinh dưỡng từ ánh sáng. Mùa thu ngày ngắn và lạnh hơn nên cây ngừng tạo diệp lục. Màu xanh mất dần, lộ ra sắc tố vàng và cam vốn ẩn trong lá suốt mùa hè. Màu đỏ ở một số cây được tạo mới, nhất là khi ngày nắng và đêm lạnh.',
    qs: [
      ['Co způsobuje zelenou barvu listů?', 'Điều gì làm lá có màu xanh?', 'chlorofyl', ['voda', 'slunce samo'], 'Diệp lục.'],
      ['Proč strom na podzim přestává tvořit chlorofyl?', 'Vì sao mùa thu cây ngừng tạo diệp lục?', 'dny jsou kratší a chladnější', ['prší', 'listy jsou staré'], 'Ngày ngắn và lạnh hơn.'],
      ['Které barvy byly v listech ukryty celé léto?', 'Những màu nào ẩn trong lá suốt mùa hè?', 'žlutá a oranžová', ['červená', 'modrá'], 'Vàng và cam.'],
      ['V textu je pravopisná chyba ve shodě. Které spojení je chybné?', 'Văn bản có một lỗi hòa hợp. Cụm nào sai?', 'žluté a oranžové barviva', ['chladných nocí', 'slunečných dnů'], '„barvivo“ giống trung số nhiều → „žlutá a oranžová barviva“.'],
    ] },
  { title: 'Kolo pro babičku', cs: 'Babička se v sedmdesáti letech rozhodla, že se znovu naučí jezdit na kole. Vnuk Ondřej jí nejprve nastavil sedátko a vysvětlil, jak fungují přehazovačky. První týden jezdili jen po prázdném parkovišti za domem. Babička několikrát spadla, ale nevzdala se. Za měsíc spolu ujeli dvacet kilometrů podél řeky. „Věk je jen číslo,“ smála se babička, když si v cíli kupovala zmrzlinu.',
    vi: 'Năm 70 tuổi, bà quyết định học lại đi xe đạp. Cháu Ondřej chỉnh yên xe và giải thích cách dùng bộ đề. Tuần đầu họ chỉ đạp trong bãi đỗ xe trống sau nhà. Bà ngã vài lần nhưng không bỏ cuộc. Một tháng sau hai bà cháu đạp 20 km dọc bờ sông. „Tuổi tác chỉ là con số“, bà cười khi mua kem ở đích.',
    qs: [
      ['Kolik let bylo babičce?', 'Bà bao nhiêu tuổi?', '70', ['60', '20'], '70 tuổi.'],
      ['Kde babička nejdřív trénovala?', 'Lúc đầu bà tập ở đâu?', 'na parkovišti', ['u řeky', 'v parku'], 'Bãi đỗ xe.'],
      ['Co znamená věta „Věk je jen číslo“?', 'Câu „Tuổi tác chỉ là con số“ nghĩa là gì?', 'na věku tolik nezáleží', ['babička neumí počítat', 'babička je mladá'], 'Tuổi không quan trọng lắm.'],
      ['Jaký je slovní druh slova „nevzdala“?', 'Từ „nevzdala“ thuộc từ loại gì?', 'sloveso', ['příslovce', 'zájmeno'], 'Động từ.'],
    ] },
  { title: 'Jak se dělá papír', cs: 'Papír se vyrábí hlavně ze dřeva. Kmeny se nejprve rozdrtí a uvaří s vodou a chemikáliemi, takže vznikne kaše z vláken. Ta se rozlije na síto, voda odteče a vlákna se propletou. Vzniklý pás se lisuje a suší na horkých válcích. Dnes se velká část papíru vyrábí ze starého papíru, proto má smysl ho třídit. Jedna tuna recyklovaného papíru ušetří zhruba sedmnáct stromů.',
    vi: 'Giấy chủ yếu làm từ gỗ. Thân cây được nghiền nát và nấu với nước và hóa chất thành bột sợi. Bột được trải lên lưới, nước chảy đi, sợi đan vào nhau. Tấm giấy được ép và sấy trên các trục nóng. Ngày nay phần lớn giấy được làm từ giấy cũ, nên phân loại rác giấy là có ý nghĩa. Một tấn giấy tái chế tiết kiệm khoảng 17 cây.',
    qs: [
      ['Z čeho se papír vyrábí hlavně?', 'Giấy chủ yếu làm từ gì?', 'ze dřeva', ['z bavlny', 'z plastu'], 'Từ gỗ.'],
      ['Co se stane s vodou na sítu?', 'Nước trên lưới thì sao?', 'odteče', ['zmrzne', 'zůstane v papíru'], 'Chảy đi.'],
      ['Kolik stromů ušetří tuna recyklovaného papíru?', 'Một tấn giấy tái chế tiết kiệm bao nhiêu cây?', 'asi 17', ['asi 7', 'asi 70'], 'Khoảng 17.'],
      ['Jaký je hlavní účel textu?', 'Mục đích chính của văn bản là gì?', 'informovat', ['pobavit vtipem', 'prodat výrobek'], 'Cung cấp thông tin.'],
    ] },
]
const R4: Passage[] = [
  { title: 'Spánek dospívajících', cs: 'Odborníci doporučují, aby dospívající spali osm až deset hodin denně. Průzkumy však ukazují, že většina žáků devátých tříd spí v pracovní dny méně než osm hodin. Jednou z příčin je modré světlo z mobilních telefonů, které oddaluje usínání. Nedostatek spánku zhoršuje soustředění i paměť, a tím i výsledky ve škole. Řešením může být odložit telefon alespoň hodinu před spaním a chodit spát každý den ve stejnou dobu.',
    vi: 'Chuyên gia khuyên tuổi mới lớn nên ngủ 8–10 tiếng mỗi ngày. Nhưng khảo sát cho thấy phần lớn học sinh lớp 9 ngủ ít hơn 8 tiếng vào ngày đi học. Một nguyên nhân là ánh sáng xanh từ điện thoại làm khó ngủ. Thiếu ngủ làm giảm tập trung và trí nhớ, kéo theo kết quả học tập. Giải pháp là cất điện thoại ít nhất một giờ trước khi ngủ và đi ngủ cùng giờ mỗi ngày.',
    qs: [
      ['Kolik hodin spánku odborníci doporučují dospívajícím?', 'Chuyên gia khuyên tuổi mới lớn ngủ bao nhiêu tiếng?', '8–10 hodin', ['6–7 hodin', '10–12 hodin'], '8–10 tiếng.'],
      ['Co podle textu oddaluje usínání?', 'Theo văn bản, điều gì làm khó ngủ?', 'modré světlo z mobilů', ['hlad', 'sport'], 'Ánh sáng xanh từ điện thoại.'],
      ['Které tvrzení z textu VYPLÝVÁ?', 'Ý nào SUY RA được từ văn bản?', 'Málo spánku může zhoršit známky.', ['Všichni deváťáci spí 10 hodin.', 'Mobil pomáhá usnout.'], 'Thiếu ngủ làm giảm kết quả học tập.'],
      ['Ve větě „Nedostatek spánku zhoršuje soustředění“ je podmětem:', 'Chủ ngữ của câu „Nedostatek spánku zhoršuje soustředění“ là:', 'nedostatek', ['spánku', 'soustředění'], 'Ai/cái gì làm giảm? – nedostatek.'],
    ] },
  { title: 'Řeka, která změnila město', cs: 'Když v srpnu 2002 zasáhla Českou republiku povodeň, Vltava v Praze stoupla o několik metrů. Voda zaplavila metro, ulice Karlína i pražskou zoo. Po povodni město vybudovalo protipovodňové stěny, které se při hrozícím nebezpečí rychle sestaví podél nábřeží. Mnozí obyvatelé tehdy poprvé pochopili, že řeka není jen kulisou pro fotografie turistů, ale živou silou, kterou je třeba respektovat.',
    vi: 'Tháng 8/2002, khi lũ lớn tràn vào Séc, sông Vltava ở Praha dâng lên vài mét. Nước ngập tàu điện ngầm, các phố ở Karlín và cả vườn thú Praha. Sau trận lũ, thành phố xây hệ thống tường chắn lũ có thể lắp nhanh dọc bờ sông khi có nguy cơ. Nhiều người dân lần đầu hiểu rằng con sông không chỉ là phông nền chụp ảnh của du khách mà là một sức mạnh sống cần được tôn trọng.',
    qs: [
      ['Kdy povodeň zasáhla Prahu?', 'Lũ tràn vào Praha khi nào?', 'v srpnu 2002', ['v srpnu 1997', 'na jaře 2002'], 'Tháng 8/2002.'],
      ['Co město vybudovalo po povodni?', 'Sau lũ thành phố xây gì?', 'protipovodňové stěny', ['nové metro', 'přehradu v centru'], 'Tường chắn lũ.'],
      ['Výraz „kulisa pro fotografie“ je užit…', 'Cụm „phông nền cho ảnh“ được dùng theo nghĩa…', 'obrazně', ['doslovně', 'odborně'], 'Nghĩa bóng.'],
      ['Jaký slohový útvar text nejvíce připomíná?', 'Văn bản giống nhất thể loại nào?', 'publicistický článek', ['pohádka', 'žádost'], 'Bài báo.'],
    ] },
  { title: 'Kdo vymyslel robota', cs: 'Slovo robot, které dnes zná celý svět, pochází z češtiny. Poprvé zaznělo v divadelní hře Karla Čapka R.U.R. z roku 1920. Samotné slovo však vymyslel jeho bratr Josef, malíř a spisovatel. Karel původně chtěl umělé dělníky nazvat „laboři“, ale Josef navrhl slovo odvozené od staročeského „robota“, což znamenalo nucenou práci. Čapkovi roboti se nakonec proti lidem vzbouří – hra tak varuje před zneužitím techniky.',
    vi: 'Từ „robot“ mà cả thế giới biết đến có nguồn gốc tiếng Séc. Nó xuất hiện lần đầu trong vở kịch R.U.R. của Karel Čapek năm 1920. Nhưng người nghĩ ra từ này là anh trai ông, họa sĩ và nhà văn Josef. Karel ban đầu muốn gọi những công nhân nhân tạo là „laboři“, nhưng Josef đề xuất từ bắt nguồn từ tiếng Séc cổ „robota“ – nghĩa là lao động cưỡng bức. Cuối vở kịch, người máy nổi dậy chống loài người – vở kịch cảnh báo về việc lạm dụng công nghệ.',
    qs: [
      ['Kdo vymyslel slovo robot?', 'Ai nghĩ ra từ „robot“?', 'Josef Čapek', ['Karel Čapek', 'neznámý divák'], 'Josef Čapek.'],
      ['Co znamenalo staročeské slovo „robota“?', 'Từ tiếng Séc cổ „robota“ nghĩa là gì?', 'nucená práce', ['stroj', 'divadlo'], 'Lao động cưỡng bức.'],
      ['Před čím hra varuje?', 'Vở kịch cảnh báo điều gì?', 'před zneužitím techniky', ['před divadlem', 'před malířstvím'], 'Lạm dụng công nghệ.'],
      ['V jakém roce hra vznikla?', 'Vở kịch ra đời năm nào?', '1920', ['1918', '1938'], '1920.'],
    ] },
]

const passageLessons = (id: string, ps: Passage[]) => ps.map((p, i) =>
  ({ p, lesson: mk(`${id}-${i}`, { cs: p.title, vi: 'Đọc hiểu' }, p.qs) }))

const POOLS: Record<ExamId, { mBank: Lesson; read: { p: Passage; lesson: Lesson }[] }> = {
  '8': { mBank: mk('ex8-math', { cs: 'Úlohy jako u přijímaček (8letá)', vi: 'Bài kiểu đề thi gymnázium 8 năm' }, M8), read: passageLessons('ex8-read', R8) },
  '6': { mBank: mk('ex6-math', { cs: 'Úlohy jako u přijímaček (6letá)', vi: 'Bài kiểu đề thi gymnázium 6 năm' }, M6), read: passageLessons('ex6-read', R6) },
  '4': { mBank: mk('ex4-math', { cs: 'Úlohy jako u přijímaček (4leté obory)', vi: 'Bài kiểu đề thi vào cấp 3' }, M4), read: passageLessons('ex4-read', R4) },
}
export const EXAM_BANK_SIZE = { M8: M8.length, M6: M6.length, M4: M4.length, R8: R8.length, R6: R6.length, R4: R4.length }

export type ExamQ = { ex: Exercise; lesson: Lesson; points: number }

const draw = (pool: Lesson[], plan: { level: Level; points: number }[], rnd: () => number, avoid: Set<string>): ExamQ[] => {
  const out: ExamQ[] = []
  const seen = new Set<string>()
  const order = shuffle(rnd, pool)
  let guard = 0
  while (out.length < plan.length && guard++ < plan.length * 50) {
    const lesson = order[(out.length + guard) % order.length]
    const { level, points } = plan[out.length]
    const ex = lesson.gen(level, rnd)
    const key = ex.prompt.cs + JSON.stringify(ex.visual ?? '')
    if (ex.kind === 'match' || seen.has(key)) continue
    if (avoid.has(exKey(ex)) && guard < plan.length * 35) continue
    seen.add(key)
    out.push({ ex, lesson, points })
  }
  return out
}
const repeat = (n: number, level: Level, points: number) => Array.from({ length: n }, () => ({ level, points }))
const bankDraw = (l: Lesson, n: number, points: number, rnd: () => number, avoid: Set<string>): ExamQ[] => {
  const out: ExamQ[] = []
  const seen = new Set<string>()
  let guard = 0
  while (out.length < n && guard++ < 200) {
    const ex = l.gen((['easy', 'medium', 'hard'] as Level[])[Math.floor(rnd() * 3)], rnd)
    if (seen.has(ex.prompt.cs)) continue
    if (avoid.has(exKey(ex)) && guard < 150) continue
    seen.add(ex.prompt.cs)
    out.push({ ex, lesson: l, points })
  }
  return out
}

// Đề thi thử đầy đủ: 50 điểm. quick = bản rút gọn ~20 phút.
export const buildExam = (id: ExamId, subject: ExamSubject, quick: boolean, rnd: () => number = Math.random, avoid: Set<string> = new Set()): ExamQ[] => {
  const e = examById(id)
  const pool = POOLS[id]
  if (subject === 'math') {
    const lessons = LESSONS.filter((l) => (l.subject ?? 'math') === 'math' && e.mathGrades.includes(l.grade))
    if (quick) return [...draw(lessons, [...repeat(5, 'medium', 2), ...repeat(2, 'hard', 3)], rnd, avoid), ...bankDraw(pool.mBank, 1, 4, rnd, avoid)]
    // 13 × 2 b. + 4 × 3 b. + 3 × 4 b. = 50 b.
    return [...draw(lessons, [...repeat(6, 'easy', 2), ...repeat(7, 'medium', 2), ...repeat(4, 'hard', 3)], rnd, avoid), ...bankDraw(pool.mBank, 3, 4, rnd, avoid)]
  }
  const lessons = LESSONS.filter((l) => l.subject === 'czech' && e.czechGrades.includes(l.grade))
  // ưu tiên đoạn văn chưa đọc gần đây
  const fresh = pool.read.filter((r) => ![...avoid].some((k) => k.includes(r.p.title)))
  const from = fresh.length ? fresh : pool.read
  const passage = from[Math.floor(rnd() * from.length)]
  const read: ExamQ[] = passage.p.qs.map((_, i) => {
    const [q, qv, a, wrong, ev] = passage.p.qs[i]
    return {
      lesson: passage.lesson, points: 3,
      ex: { kind: 'choice', skill: `${passage.lesson.id.split('-').slice(0, 2).join('-')}-text`, prompt: { cs: q, vi: qv }, answer: a, choices: shuffle(rnd, [a, ...wrong]),
        visual: { type: 'text', title: passage.p.title, cs: passage.p.cs, vi: passage.p.vi },
        hint: { cs: 'Vrať se do textu.', vi: 'Đọc lại đoạn văn.' }, explain: { cs: `Správně: ${a}.`, vi: ev } },
    }
  })
  if (quick) return [...read, ...draw(lessons, [...repeat(4, 'medium', 2), ...repeat(2, 'hard', 2)], rnd, avoid)]
  // đọc hiểu 4 × 3 b. + 19 × 2 b. = 50 b.
  return [...read, ...draw(lessons, [...repeat(6, 'easy', 2), ...repeat(7, 'medium', 2), ...repeat(6, 'hard', 2)], rnd, avoid)]
}
export const examPoints = (qs: ExamQ[]) => qs.reduce((n, q) => n + q.points, 0)
export const examLessonId = (id: ExamId, subject: ExamSubject, quick: boolean) => `exam:${id}:${subject}${quick ? ':q' : ''}`
export const parseExamId = (lid: string) => {
  const [, id, subject, q] = lid.split(':')
  return { id: id as ExamId, subject: subject as ExamSubject, quick: q === 'q' }
}
// Bài học liên quan để ôn theo từng môn
export const examLessons = (id: ExamId, subject: ExamSubject) => {
  const e = examById(id)
  return LESSONS.filter((l) => subject === 'math' ? (l.subject ?? 'math') === 'math' && e.mathGrades.includes(l.grade) : l.subject === 'czech' && e.czechGrades.includes(l.grade))
}
export const daysUntil = (iso: string, now = Date.now()) => Math.ceil((new Date(iso + 'T08:30:00').getTime() - now) / 86400000)

// Tìm bài theo mã, kể cả bài kiểu đề thi và đoạn văn đọc hiểu (không nằm trong LESSONS)
export const findLesson = (id: string): Lesson | undefined =>
  LESSONS.find((l) => l.id === id) ?? Object.values(POOLS).flatMap((p) => [p.mBank, ...p.read.map((r) => r.lesson)]).find((l) => l.id === id)
