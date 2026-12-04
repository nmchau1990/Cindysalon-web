// Tiếng Anh lớp 6–9 và tiếng Đức lớp 7–9 (ngoại ngữ thứ hai, phần lớn trường Séc chọn tiếng Đức)
import type { Lesson } from '../types'
import { bankLesson, vocabLesson } from './bank'
import { RVP2 } from './upper-util'

const en = { subject: 'english' as const, rvp: `${RVP2} (Cizí jazyk, úroveň A2 na konci 9. ročníku)`, speakLang: 'en' as const }
const enV = { subject: 'english' as const, rvp: `${RVP2} (Cizí jazyk)` }
const de = { subject: 'nemcina' as const, rvp: `${RVP2} (Další cizí jazyk, úroveň A1)`, speakLang: 'de' as const }
const deV = { subject: 'nemcina' as const, rvp: `${RVP2} (Další cizí jazyk)` }

// ============================ TIẾNG ANH ============================
const present = bankLesson({ ...en, id: 'en6-present', grade: 6, icon: '⏱️',
  title: { cs: 'Present simple × present continuous', vi: 'Hiện tại đơn và hiện tại tiếp diễn' },
  theory: [
    { cs: 'Present simple: co děláme pravidelně. She plays tennis every Sunday. (3. osoba: -s!)', vi: 'Hiện tại đơn: việc làm thường xuyên. She plays tennis every Sunday. (ngôi 3 số ít thêm -s!)' },
    { cs: 'Present continuous: co se děje právě teď. She is playing tennis now.', vi: 'Hiện tại tiếp diễn: việc đang xảy ra lúc này. She is playing tennis now.' },
    { cs: 'Zápor: I don\'t like… / She doesn\'t like… Otázka: Do you…? / Does she…?', vi: 'Phủ định: I don\'t… / She doesn\'t… Câu hỏi: Do you…? / Does she…?' },
  ],
  terms: [{ cs: 'every day, usually, often', vi: 'mỗi ngày, thường, hay' }, { cs: 'now, at the moment', vi: 'bây giờ, lúc này' }, { cs: 'does / doesn\'t', vi: 'trợ động từ ngôi 3 số ít' }],
  remember: { cs: 'every day → plays · now → is playing', vi: 'every day → hiện tại đơn · now → tiếp diễn' },
  phrases: [{ cs: 'Co děláš teď? – What are you doing now?', vi: 'Con đang làm gì? – What are you doing now?' }],
  mistakes: ['Quên -s ở ngôi thứ ba: „he play“ (đúng: he plays).'],
  parentTip: 'Bấm 🔊 để nghe câu bằng giọng Anh. Ngữ pháp giống chương trình tiếng Anh ở Việt Nam.',
}, [
  ['She ___ to school every day.', 'Cô ấy đi học mỗi ngày.', 'goes', ['go', 'is going'], 'every day → hiện tại đơn, ngôi 3 → goes.'],
  ['Look! It ___.', 'Nhìn kìa! Trời đang mưa.', 'is raining', ['rains', 'rain'], 'Look! → đang xảy ra → is raining.'],
  ['I ___ like fish.', 'Tôi không thích cá.', "don't", ["doesn't", "isn't"], "I → don't."],
  ['He ___ football now.', 'Bây giờ anh ấy đang chơi bóng đá.', 'is playing', ['plays', 'play'], 'now → tiếp diễn.'],
  ['___ your brother speak Czech?', 'Anh trai bạn có nói tiếng Séc không?', 'Does', ['Do', 'Is'], 'your brother = he → Does.'],
  ['We usually ___ breakfast at 7.', 'Chúng tôi thường ăn sáng lúc 7 giờ.', 'have', ['are having', 'has'], 'usually → hiện tại đơn, we → have.'],
  ['My mum ___ TV at the moment.', 'Mẹ tôi lúc này đang xem TV.', 'is watching', ['watches', 'watch'], 'at the moment → tiếp diễn.'],
  ["She ___ like cold weather.", 'Cô ấy không thích trời lạnh.', "doesn't", ["don't", "isn't"], "she → doesn't."],
  ['What ___ you doing?', 'Bạn đang làm gì vậy?', 'are', ['do', 'does'], 'Câu hỏi tiếp diễn: What are you doing?'],
])

const clothes = vocabLesson({ ...enV, id: 'en6-clothes', grade: 6, icon: '👕',
  title: { cs: 'Clothes – oblečení', vi: 'Quần áo' },
  theory: [{ cs: 'I\'m wearing a blue T-shirt. = Mám na sobě modré tričko.', vi: 'I\'m wearing… = Tôi đang mặc…' }],
  terms: [{ cs: 'wear', vi: 'mặc, đội, đeo' }, { cs: 'put on / take off', vi: 'mặc vào / cởi ra' }],
  remember: { cs: 'trousers, jeans, shorts – vždy množné číslo', vi: 'trousers, jeans, shorts luôn ở số nhiều' },
  phrases: [{ cs: 'What are you wearing today?', vi: 'Hôm nay con mặc gì?' }],
  mistakes: ['Nói „a trousers“ – đúng là „trousers“ hoặc „a pair of trousers“.'],
  parentTip: 'Buổi sáng khi con thay đồ, hỏi bằng tiếng Anh: „What are you wearing?“',
}, [
  ['T-shirt', 'tričko', 'áo phông', '👕'], ['trousers', 'kalhoty', 'quần dài', '👖'], ['dress', 'šaty', 'váy liền', '👗'], ['shoes', 'boty', 'giày', '👟'],
  ['hat', 'klobouk', 'mũ', '🎩'], ['jacket', 'bunda', 'áo khoác', '🧥'], ['socks', 'ponožky', 'tất', '🧦'], ['scarf', 'šála', 'khăn quàng', '🧣'],
  ['gloves', 'rukavice', 'găng tay', '🧤'], ['skirt', 'sukně', 'chân váy'], ['shorts', 'kraťasy', 'quần đùi', '🩳'], ['sweater', 'svetr', 'áo len'],
])

const house = vocabLesson({ ...enV, id: 'en6-house', grade: 6, icon: '🏠',
  title: { cs: 'My house – dům a pokoje', vi: 'Ngôi nhà và các phòng' },
  theory: [{ cs: 'There is a sofa in the living room. There are two beds in my bedroom.', vi: 'There is (có 1 cái) · There are (có nhiều cái).' }],
  terms: [{ cs: 'there is / there are', vi: 'có (số ít / số nhiều)' }, { cs: 'in, on, under, next to', vi: 'trong, trên, dưới, bên cạnh' }],
  remember: { cs: 'There is + 1 · There are + víc', vi: 'There is + một · There are + nhiều' },
  phrases: [{ cs: 'Where is the cat? – It\'s under the table.', vi: 'Con mèo đâu? – Nó ở dưới bàn.' }],
  mistakes: ['„There is two chairs“ – đúng: There are two chairs.'],
  parentTip: 'Dán giấy nhớ tiếng Anh lên đồ đạc trong nhà – con học từ rất nhanh.',
}, [
  ['kitchen', 'kuchyně', 'nhà bếp', '🍳'], ['bathroom', 'koupelna', 'phòng tắm', '🛁'], ['bedroom', 'ložnice', 'phòng ngủ', '🛏️'], ['living room', 'obývací pokoj', 'phòng khách', '🛋️'],
  ['garden', 'zahrada', 'vườn', '🌷'], ['window', 'okno', 'cửa sổ', '🪟'], ['door', 'dveře', 'cửa ra vào', '🚪'], ['stairs', 'schody', 'cầu thang', '🪜'],
  ['fridge', 'lednice', 'tủ lạnh', '🧊'], ['chair', 'židle', 'cái ghế', '🪑'], ['mirror', 'zrcadlo', 'gương', '🪞'], ['toilet', 'záchod', 'nhà vệ sinh', '🚽'],
])

const past = bankLesson({ ...en, id: 'en7-past', grade: 7, icon: '⏪',
  title: { cs: 'Past simple – minulý čas', vi: 'Quá khứ đơn' },
  theory: [
    { cs: 'Pravidelná slovesa: -ed (play → played, visit → visited).', vi: 'Động từ có quy tắc: thêm -ed (play → played).' },
    { cs: 'Nepravidelná slovesa se učíme nazpaměť: go → went, see → saw, have → had.', vi: 'Động từ bất quy tắc phải học thuộc: go → went, see → saw, have → had.' },
    { cs: 'Zápor a otázka s did: I didn\'t go. Did you go?', vi: 'Phủ định và câu hỏi dùng did: I didn\'t go. Did you go?' },
  ],
  terms: [{ cs: 'yesterday, last week, ago', vi: 'hôm qua, tuần trước, cách đây' }, { cs: 'irregular verbs', vi: 'động từ bất quy tắc' }, { cs: 'did / didn\'t', vi: 'trợ động từ quá khứ' }],
  remember: { cs: 'go – went · see – saw · buy – bought · eat – ate', vi: 'Thuộc bảng động từ bất quy tắc' },
  phrases: [{ cs: 'What did you do yesterday?', vi: 'Hôm qua con làm gì?' }],
  mistakes: ['„Did you went?“ – sau did dùng động từ nguyên mẫu: Did you go?'],
  parentTip: 'Mỗi tối hỏi con: „What did you do at school today?“',
}, [
  ['Yesterday I ___ to the cinema.', 'Hôm qua tôi đi xem phim.', 'went', ['go', 'goed'], 'go → went.'],
  ['We ___ our grandma last week.', 'Tuần trước chúng tôi thăm bà.', 'visited', ['visit', 'visitted'], 'visit → visited.'],
  ['She ___ a new bike.', 'Cô ấy đã mua xe đạp mới.', 'bought', ['buyed', 'buys'], 'buy → bought.'],
  ['___ you see the match?', 'Bạn có xem trận đấu không?', 'Did', ['Do', 'Were'], 'Câu hỏi quá khứ: Did…?'],
  ["I didn't ___ my homework.", 'Tôi đã không làm bài tập.', 'do', ['did', 'done'], "Sau didn't dùng nguyên mẫu."],
  ['They ___ pizza for dinner.', 'Họ ăn pizza bữa tối.', 'ate', ['eated', 'eat'], 'eat → ate.'],
  ['He ___ me a letter.', 'Anh ấy viết cho tôi một bức thư.', 'wrote', ['writed', 'written'], 'write → wrote.'],
  ['I ___ my keys yesterday.', 'Hôm qua tôi làm mất chìa khóa.', 'lost', ['losed', 'lose'], 'lose → lost.'],
  ['Where ___ you born?', 'Bạn sinh ra ở đâu?', 'were', ['did', 'was'], 'you → were born.'],
])

const compare = bankLesson({ ...en, id: 'en7-compare', grade: 7, icon: '📏',
  title: { cs: 'Comparatives and superlatives – stupňování', vi: 'So sánh hơn và so sánh nhất' },
  theory: [
    { cs: 'Krátká přídavná jména: tall → taller → the tallest.', vi: 'Tính từ ngắn: tall → taller → the tallest.' },
    { cs: 'Dlouhá: beautiful → more beautiful → the most beautiful.', vi: 'Tính từ dài: beautiful → more beautiful → the most beautiful.' },
    { cs: 'Nepravidelná: good → better → the best, bad → worse → the worst.', vi: 'Bất quy tắc: good → better → the best, bad → worse → the worst.' },
  ],
  terms: [{ cs: 'than', vi: 'hơn (so sánh)' }, { cs: 'the most', vi: 'nhất' }, { cs: 'as … as', vi: 'bằng' }],
  remember: { cs: 'big – bigger – the biggest', vi: 'Tính từ ngắn kết thúc phụ âm – nguyên âm – phụ âm: gấp đôi phụ âm cuối' },
  phrases: [{ cs: 'Who is the tallest in your class?', vi: 'Ai cao nhất lớp con?' }],
  mistakes: ['„more bigger“ – sai, chỉ dùng bigger.'],
  parentTip: 'So sánh các thành viên trong gia đình: Dad is taller than Mum.',
}, [
  ['An elephant is ___ than a dog.', 'Con voi to hơn con chó.', 'bigger', ['more big', 'biggest'], 'big → bigger.'],
  ['Everest is the ___ mountain in the world.', 'Everest là núi cao nhất thế giới.', 'highest', ['higher', 'most high'], 'high → the highest.'],
  ['This book is ___ than that one.', 'Cuốn này thú vị hơn cuốn kia.', 'more interesting', ['interestinger', 'most interesting'], 'Tính từ dài → more interesting.'],
  ['She is the ___ student in our class.', 'Cô ấy là học sinh giỏi nhất lớp.', 'best', ['goodest', 'better'], 'good → the best.'],
  ['Today is ___ than yesterday.', 'Hôm nay lạnh hơn hôm qua.', 'colder', ['more cold', 'coldest'], 'cold → colder.'],
  ['My marks are ___ than last year.', 'Điểm của tôi tệ hơn năm ngoái.', 'worse', ['badder', 'worst'], 'bad → worse.'],
  ['Prague is ___ than Brno.', 'Praha lớn hơn Brno.', 'bigger', ['biger', 'more big'], 'big → bigger (gấp đôi g).'],
  ['This is the ___ day of my life!', 'Đây là ngày hạnh phúc nhất đời tôi!', 'happiest', ['happyest', 'most happy'], 'happy → the happiest (y → i).'],
  ['He is as tall ___ his father.', 'Cậu ấy cao bằng bố.', 'as', ['than', 'like'], 'as … as = bằng.'],
])

const jobs = vocabLesson({ ...enV, id: 'en7-jobs', grade: 7, icon: '👩‍⚕️',
  title: { cs: 'Jobs – povolání', vi: 'Nghề nghiệp' },
  theory: [{ cs: 'What do you want to be? – I want to be a doctor.', vi: 'Con muốn làm nghề gì? – I want to be a doctor.' }],
  terms: [{ cs: 'a / an + povolání', vi: 'trước nghề nghiệp có a / an' }, { cs: 'work in / at', vi: 'làm việc ở' }],
  remember: { cs: 'She is a doctor. He is an engineer.', vi: 'an trước nguyên âm: an engineer.' },
  phrases: [{ cs: 'What does your mum do?', vi: 'Mẹ con làm nghề gì?' }],
  mistakes: ['„She is doctor“ thiếu a.'],
  parentTip: 'Hỏi con bằng tiếng Anh về nghề của bố mẹ: hairdresser, nail technician…',
}, [
  ['doctor', 'lékař', 'bác sĩ', '👨‍⚕️'], ['teacher', 'učitel', 'giáo viên', '👩‍🏫'], ['cook', 'kuchař', 'đầu bếp', '👨‍🍳'], ['hairdresser', 'kadeřník', 'thợ cắt tóc', '💇'],
  ['police officer', 'policista', 'cảnh sát', '👮'], ['firefighter', 'hasič', 'lính cứu hỏa', '🧑‍🚒'], ['farmer', 'zemědělec', 'nông dân', '🧑‍🌾'], ['shop assistant', 'prodavač', 'nhân viên bán hàng', '🛍️'],
  ['engineer', 'inženýr', 'kỹ sư', '👷'], ['pilot', 'pilot', 'phi công', '🧑‍✈️'], ['nurse', 'zdravotní sestra', 'y tá', '🩺'], ['scientist', 'vědec', 'nhà khoa học', '🔬'],
])

const perfect = bankLesson({ ...en, id: 'en8-perfect', grade: 8, icon: '✅',
  title: { cs: 'Present perfect', vi: 'Hiện tại hoàn thành' },
  theory: [
    { cs: 'have/has + 3. tvar slovesa: I have seen, she has eaten.', vi: 'have/has + quá khứ phân từ: I have seen, she has eaten.' },
    { cs: 'Používáme se slovy ever, never, already, yet, just.', vi: 'Dùng với ever, never, already, yet, just.' },
    { cs: 'S určitým časem v minulosti (yesterday) používáme past simple!', vi: 'Có thời gian cụ thể trong quá khứ (yesterday) thì dùng quá khứ đơn!' },
  ],
  terms: [{ cs: 'ever, never', vi: 'đã từng, chưa bao giờ' }, { cs: 'already, yet, just', vi: 'đã rồi, chưa, vừa mới' }, { cs: 'past participle', vi: 'quá khứ phân từ (cột 3)' }],
  remember: { cs: 'go – went – gone · see – saw – seen', vi: 'Cột 3 bảng động từ bất quy tắc' },
  phrases: [{ cs: 'Have you ever been to London?', vi: 'Con đã bao giờ đến London chưa?' }],
  mistakes: ['„I have seen him yesterday“ – sai, phải là „I saw him yesterday“.'],
  parentTip: 'Thì này không có trong tiếng Séc và tiếng Việt – con cần nhiều ví dụ.',
}, [
  ['I have ___ this film.', 'Tôi đã xem phim này rồi.', 'seen', ['saw', 'see'], 'have + seen.'],
  ['She ___ finished her homework.', 'Cô ấy đã làm xong bài tập.', 'has', ['have', 'is'], 'she → has.'],
  ['Have you ever ___ to Italy?', 'Bạn đã từng đến Ý chưa?', 'been', ['went', 'go'], 'Have you ever been…?'],
  ["I haven't eaten ___.", 'Tôi vẫn chưa ăn.', 'yet', ['already', 'ever'], 'Phủ định + yet.'],
  ['He has ___ left.', 'Anh ấy vừa mới đi.', 'just', ['yet', 'ever'], 'just = vừa mới.'],
  ['I ___ him yesterday.', 'Hôm qua tôi gặp anh ấy.', 'saw', ['have seen', 'seen'], 'yesterday → quá khứ đơn.'],
  ['We have ___ in Prague for five years.', 'Chúng tôi sống ở Praha được 5 năm rồi.', 'lived', ['live', 'living'], 'have + lived.'],
  ['They have ___ a new car.', 'Họ đã mua xe mới.', 'bought', ['buyed', 'buy'], 'buy – bought – bought.'],
  ['I have known her ___ 2020.', 'Tôi quen cô ấy từ năm 2020.', 'since', ['for', 'from'], 'since + mốc thời gian.'],
])

const future = bankLesson({ ...en, id: 'en8-future', grade: 8, icon: '🔮',
  title: { cs: 'Future: will × going to', vi: 'Tương lai: will và be going to' },
  theory: [
    { cs: 'going to = plán, úmysl: I\'m going to visit Vietnam this summer.', vi: 'going to = kế hoạch đã định: I\'m going to visit Vietnam this summer.' },
    { cs: 'will = předpověď, rozhodnutí teď: I think it will rain. I\'ll help you!', vi: 'will = dự đoán, quyết định ngay lúc nói: I think it will rain. I\'ll help you!' },
    { cs: 'Zápor: won\'t = will not.', vi: 'Phủ định: won\'t = will not.' },
  ],
  terms: [{ cs: 'will, won\'t', vi: 'sẽ, sẽ không' }, { cs: 'be going to', vi: 'dự định sẽ' }, { cs: 'tomorrow, next year', vi: 'ngày mai, năm sau' }],
  remember: { cs: 'plán → going to · předpověď → will', vi: 'kế hoạch → going to · dự đoán → will' },
  phrases: [{ cs: 'What are you going to do at the weekend?', vi: 'Cuối tuần con định làm gì?' }],
  mistakes: ['„I will to go“ – sai, sau will dùng nguyên mẫu không to.'],
  parentTip: 'Hỏi con về kế hoạch kỳ nghỉ bằng „going to“.',
}, [
  ["I think it ___ rain tomorrow.", 'Tôi nghĩ mai trời sẽ mưa.', 'will', ['is going', 'goes'], 'Dự đoán → will.'],
  ["We ___ going to visit our cousins.", 'Chúng tôi định thăm anh chị em họ.', 'are', ['will', 'is'], 'we are going to…'],
  ["I'm hungry. – I ___ make you a sandwich.", 'Mình đói. – Mình sẽ làm bánh mì cho cậu.', "'ll", ["'m going", 'am'], 'Quyết định ngay lúc nói → will.'],
  ["She ___ come to the party, she's ill.", 'Cô ấy sẽ không đến bữa tiệc, cô ấy ốm.', "won't", ["willn't", "doesn't"], "won't = will not."],
  ['Look at those clouds! It ___ rain.', 'Nhìn đám mây kìa! Trời sắp mưa.', 'is going to', ['will', 'rains'], 'Có dấu hiệu rõ ràng → going to.'],
  ['___ you help me, please?', 'Bạn giúp mình được không?', 'Will', ['Are', 'Do'], 'Lời đề nghị: Will you…?'],
  ['He is going ___ study medicine.', 'Cậu ấy định học y.', 'to', ['for', 'at'], 'going to + động từ.'],
  ['In 2050 people ___ live on Mars.', 'Năm 2050 con người sẽ sống trên sao Hỏa.', 'will', ['are', 'going'], 'Dự đoán xa → will.'],
  ['What ___ you going to do?', 'Bạn định làm gì?', 'are', ['will', 'do'], 'What are you going to do?'],
])

const travel = vocabLesson({ ...enV, id: 'en8-travel', grade: 8, icon: '✈️',
  title: { cs: 'Travelling – cestování', vi: 'Du lịch' },
  theory: [{ cs: 'I go to school by bus. We travelled to Vietnam by plane.', vi: 'by bus, by plane = bằng xe buýt, bằng máy bay. Nhưng: on foot = đi bộ.' }],
  terms: [{ cs: 'by car, by train, on foot', vi: 'bằng ô tô, tàu hỏa, đi bộ' }, { cs: 'book a ticket', vi: 'đặt vé' }],
  remember: { cs: 'by + dopravní prostředek, ale on foot', vi: 'by + phương tiện, riêng đi bộ là on foot' },
  phrases: [{ cs: 'How do you get to school?', vi: 'Con đến trường bằng gì?' }],
  mistakes: ['„by foot“ – đúng là „on foot“.'],
  parentTip: 'Trước chuyến về Việt Nam, cho con đọc biển báo sân bay bằng tiếng Anh.',
}, [
  ['airport', 'letiště', 'sân bay', '🛫'], ['ticket', 'jízdenka / letenka', 'vé', '🎫'], ['suitcase', 'kufr', 'va li', '🧳'], ['passport', 'cestovní pas', 'hộ chiếu', '🛂'],
  ['train station', 'nádraží', 'ga tàu', '🚉'], ['map', 'mapa', 'bản đồ', '🗺️'], ['hotel', 'hotel', 'khách sạn', '🏨'], ['beach', 'pláž', 'bãi biển', '🏖️'],
  ['mountains', 'hory', 'núi', '⛰️'], ['plane', 'letadlo', 'máy bay', '✈️'], ['luggage', 'zavazadla', 'hành lý'], ['border', 'hranice', 'biên giới'],
])

const cond = bankLesson({ ...en, id: 'en9-cond', grade: 9, icon: '🔀',
  title: { cs: 'First conditional – podmínka', vi: 'Câu điều kiện loại 1' },
  theory: [
    { cs: 'If + present simple, will + sloveso: If it rains, I will stay at home.', vi: 'If + hiện tại đơn, will + động từ: If it rains, I will stay at home.' },
    { cs: 'V části s „if“ NEPOUŽÍVÁME will!', vi: 'Trong mệnh đề có „if“ KHÔNG dùng will!' },
    { cs: 'unless = if not: Unless you hurry, you\'ll be late.', vi: 'unless = nếu không: Unless you hurry, you\'ll be late.' },
  ],
  terms: [{ cs: 'if, unless', vi: 'nếu, nếu không' }, { cs: 'condition', vi: 'điều kiện' }, { cs: 'when', vi: 'khi' }],
  remember: { cs: 'If it rains (ne will rain), I will…', vi: 'If + hiện tại, … will …' },
  phrases: [{ cs: 'What will you do if you pass the exam?', vi: 'Nếu đỗ kỳ thi con sẽ làm gì?' }],
  mistakes: ['„If it will rain“ – sai.'],
  parentTip: 'Câu điều kiện thường có trong bài thi tiếng Anh cuối cấp.',
}, [
  ['If it ___ tomorrow, we will stay at home.', 'Nếu mai trời mưa, chúng tôi sẽ ở nhà.', 'rains', ['will rain', 'rained'], 'Sau if dùng hiện tại đơn.'],
  ['If you study, you ___ pass the test.', 'Nếu bạn học, bạn sẽ đỗ.', 'will', ['would', 'are'], 'Mệnh đề chính → will.'],
  ['If she ___ late, we will go without her.', 'Nếu cô ấy đến muộn, chúng ta sẽ đi trước.', 'is', ['will be', 'be'], 'if + is.'],
  ["___ you hurry, you'll miss the bus.", 'Nếu bạn không nhanh lên, bạn sẽ lỡ xe buýt.', 'Unless', ['If', 'When'], 'unless = if not.'],
  ['What will you do if you ___ the lottery?', 'Bạn sẽ làm gì nếu trúng xổ số?', 'win', ['will win', 'won'], 'if + hiện tại đơn.'],
  ["If I see him, I ___ tell him.", 'Nếu gặp anh ấy, tôi sẽ nói với anh ấy.', "'ll", ["'m", "'d"], 'will → \'ll.'],
  ['If we ___ the bus, we will be late.', 'Nếu lỡ xe buýt, chúng ta sẽ muộn.', 'miss', ['will miss', 'missed'], 'if + hiện tại đơn.'],
  ["You'll be cold if you ___ wear a jacket.", 'Bạn sẽ lạnh nếu không mặc áo khoác.', "don't", ["won't", "didn't"], "if you don't…"],
  ['If water ___ 100 °C, it boils.', 'Nếu nước đạt 100 °C, nó sôi.', 'reaches', ['will reach', 'reach'], 'Sự thật hiển nhiên: if + hiện tại.'],
])

const passive = bankLesson({ ...en, id: 'en9-passive', grade: 9, icon: '🏗️',
  title: { cs: 'Passive voice – trpný rod', vi: 'Câu bị động' },
  theory: [
    { cs: 'be + 3. tvar slovesa: The house is built. The house was built in 1990.', vi: 'be + quá khứ phân từ: The house is built. The house was built in 1990.' },
    { cs: 'Kdo to udělal, vyjádříme pomocí „by“: Hamlet was written by Shakespeare.', vi: 'Người thực hiện dùng „by“: Hamlet was written by Shakespeare.' },
    { cs: 'Přítomný čas: is/are + 3. tvar, minulý: was/were + 3. tvar.', vi: 'Hiện tại: is/are + V3, quá khứ: was/were + V3.' },
  ],
  terms: [{ cs: 'passive / active', vi: 'bị động / chủ động' }, { cs: 'by', vi: 'bởi' }, { cs: 'made in', vi: 'sản xuất tại' }],
  remember: { cs: 'was/were + built, made, written', vi: 'was/were + V3' },
  phrases: [{ cs: 'Where was it made?', vi: 'Cái này được sản xuất ở đâu?' }],
  mistakes: ['Dùng V2 thay vì V3: „was wrote“ (đúng: was written).'],
  parentTip: 'Đọc nhãn mác „Made in Vietnam“ cùng con – đó là câu bị động.',
}, [
  ['This phone ___ made in China.', 'Điện thoại này được sản xuất ở Trung Quốc.', 'was', ['were', 'did'], 'phone (số ít) → was made.'],
  ['English ___ spoken all over the world.', 'Tiếng Anh được nói khắp thế giới.', 'is', ['are', 'was'], 'Sự thật hiện tại, số ít → is spoken.'],
  ['Harry Potter was written ___ J. K. Rowling.', 'Harry Potter do J. K. Rowling viết.', 'by', ['from', 'of'], 'by + người thực hiện.'],
  ['The windows ___ cleaned yesterday.', 'Các cửa sổ được lau hôm qua.', 'were', ['was', 'are'], 'windows (số nhiều), yesterday → were.'],
  ['Charles Bridge was ___ in the 14th century.', 'Cầu Charles được xây vào thế kỷ 14.', 'built', ['build', 'builded'], 'build – built – built.'],
  ['The letter was ___ by my grandma.', 'Lá thư do bà tôi viết.', 'written', ['wrote', 'write'], 'write – wrote – written.'],
  ['Many cars ___ produced in Mladá Boleslav.', 'Nhiều ô tô được sản xuất ở Mladá Boleslav.', 'are', ['is', 'be'], 'cars (số nhiều), hiện tại → are produced.'],
  ['Active: Tom broke the vase. Passive: The vase ___ by Tom.', 'Chuyển bị động: Tom làm vỡ bình hoa.', 'was broken', ['broke', 'is broke'], 'The vase was broken by Tom.'],
  ['The Olympic Games ___ held every four years.', 'Thế vận hội được tổ chức 4 năm một lần.', 'are', ['is', 'were'], 'Thường xuyên, số nhiều → are held.'],
])

const env = vocabLesson({ ...enV, id: 'en9-env', grade: 9, icon: '♻️',
  title: { cs: 'Environment – životní prostředí', vi: 'Môi trường' },
  theory: [{ cs: 'We should recycle plastic and save energy.', vi: 'Chúng ta nên tái chế nhựa và tiết kiệm năng lượng.' }],
  terms: [{ cs: 'should / shouldn\'t', vi: 'nên / không nên' }, { cs: 'reduce, reuse, recycle', vi: 'giảm, tái sử dụng, tái chế' }],
  remember: { cs: 'reduce · reuse · recycle', vi: '3R: giảm thiểu · tái sử dụng · tái chế' },
  phrases: [{ cs: 'What can we do to help the planet?', vi: 'Chúng ta có thể làm gì để bảo vệ Trái Đất?' }],
  mistakes: ['Nhầm „environment“ (môi trường) với „environmental“ (thuộc môi trường).'],
  parentTip: 'Ở Séc phân loại rác theo màu thùng – hỏi con bằng tiếng Anh thùng nào đựng gì.',
}, [
  ['pollution', 'znečištění', 'ô nhiễm', '🏭'], ['recycle', 'recyklovat', 'tái chế', '♻️'], ['rubbish', 'odpadky', 'rác', '🗑️'], ['forest', 'les', 'rừng', '🌲'],
  ['climate change', 'změna klimatu', 'biến đổi khí hậu', '🌡️'], ['energy', 'energie', 'năng lượng', '⚡'], ['plastic', 'plast', 'nhựa', '🥤'], ['solar panel', 'solární panel', 'tấm pin mặt trời', '☀️'],
  ['flood', 'povodeň', 'lũ lụt', '🌊'], ['endangered animals', 'ohrožená zvířata', 'động vật có nguy cơ tuyệt chủng', '🐼'], ['save', 'šetřit / zachránit', 'tiết kiệm / cứu'], ['waste', 'odpad / plýtvat', 'chất thải / lãng phí'],
])

// ============================ TIẾNG ĐỨC ============================
const deHello = vocabLesson({ ...deV, id: 'de7-hallo', grade: 7, icon: '👋',
  title: { cs: 'Begrüßung – pozdravy a představení', vi: 'Chào hỏi và giới thiệu bản thân' },
  theory: [
    { cs: 'Ich heiße Anna. Ich bin 12 Jahre alt. Ich wohne in Prag.', vi: 'Ich heiße Anna (Tôi tên Anna). Ich bin 12 Jahre alt (Tôi 12 tuổi). Ich wohne in Prag (Tôi sống ở Praha).' },
    { cs: 'Wie heißt du? – Jak se jmenuješ? Wie alt bist du? – Kolik ti je?', vi: 'Wie heißt du? – Bạn tên gì? Wie alt bist du? – Bạn bao nhiêu tuổi?' },
    { cs: 'Podstatná jména píšeme v němčině s velkým písmenem.', vi: 'Tiếng Đức viết hoa mọi danh từ.' },
  ],
  terms: [{ cs: 'ich, du, er, sie', vi: 'tôi, bạn, anh ấy, cô ấy' }, { cs: 'heißen, wohnen', vi: 'tên là, sống ở' }],
  remember: { cs: 'Ich heiße… · Ich bin… Jahre alt · Ich wohne in…', vi: '3 câu giới thiệu bản thân' },
  phrases: [{ cs: 'Wie heißt du?', vi: 'Bạn tên gì?' }],
  mistakes: ['Đọc „ei“ là „e-i“ – đúng là „ai“ (heißen = „hai-xen“).'],
  parentTip: 'Ở Áo và miền nam nước Đức người ta chào „Grüß Gott!“ – con tập chào khi đi chơi bên Áo.',
}, [
  ['Hallo', 'ahoj', 'xin chào (thân mật)', '👋'], ['Guten Morgen', 'dobré ráno', 'chào buổi sáng', '🌅'], ['Guten Tag', 'dobrý den', 'chào (ban ngày)', '☀️'], ['Guten Abend', 'dobrý večer', 'chào buổi tối', '🌙'],
  ['Tschüss', 'ahoj (na rozloučenou)', 'tạm biệt (thân mật)', '🙋'], ['Auf Wiedersehen', 'na shledanou', 'tạm biệt (lịch sự)', '🤝'], ['danke', 'děkuji', 'cảm ơn', '🙏'], ['bitte', 'prosím', 'làm ơn / không có gì'],
  ['ja', 'ano', 'vâng, có', '✅'], ['nein', 'ne', 'không', '❌'], ['Entschuldigung', 'promiňte', 'xin lỗi'], ['Grüß Gott', 'dobrý den (v Rakousku a Bavorsku)', 'xin chào (ở Áo, miền nam Đức)', '🇦🇹'],
], undefined, 'de')

const deFamily = vocabLesson({ ...deV, id: 'de7-familie', grade: 7, icon: '👨‍👩‍👧',
  title: { cs: 'Familie und Zahlen – rodina a čísla', vi: 'Gia đình và số đếm' },
  theory: [
    { cs: 'der Vater, die Mutter, das Kind – členy der (mužský), die (ženský), das (střední).', vi: 'Mạo từ: der (giống đực), die (giống cái), das (giống trung) – học danh từ luôn kèm mạo từ.' },
    { cs: 'Das ist mein Bruder. Das ist meine Schwester.', vi: 'Das ist mein Bruder (đây là anh/em trai tôi). Das ist meine Schwester (chị/em gái).' },
    { cs: 'Čísla: eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn.', vi: 'Số: eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn.' },
  ],
  terms: [{ cs: 'der, die, das', vi: 'mạo từ đực, cái, trung' }, { cs: 'mein / meine', vi: 'của tôi' }],
  remember: { cs: 'der Vater · die Mutter · das Kind', vi: 'Luôn học danh từ kèm der/die/das' },
  phrases: [{ cs: 'Hast du Geschwister?', vi: 'Bạn có anh chị em không?' }],
  mistakes: ['Học từ không kèm mạo từ → sau này không biến cách được.'],
  parentTip: 'Đếm đồ bằng tiếng Đức khi đi chợ cùng con.',
}, [
  ['der Vater', 'otec', 'bố', '👨'], ['die Mutter', 'matka', 'mẹ', '👩'], ['der Bruder', 'bratr', 'anh/em trai', '👦'], ['die Schwester', 'sestra', 'chị/em gái', '👧'],
  ['die Oma', 'babička', 'bà', '👵'], ['der Opa', 'dědeček', 'ông', '👴'], ['das Kind', 'dítě', 'đứa trẻ', '🧒'], ['eins', 'jedna', 'một', '1️⃣'],
  ['zwei', 'dva', 'hai', '2️⃣'], ['drei', 'tři', 'ba', '3️⃣'], ['zehn', 'deset', 'mười', '🔟'], ['zwölf', 'dvanáct', 'mười hai'],
], undefined, 'de')

const deSein = bankLesson({ ...de, id: 'de7-sein', grade: 7, icon: '🧩',
  title: { cs: 'Slovesa sein a haben', vi: 'Động từ sein (là) và haben (có)' },
  theory: [
    { cs: 'sein (být): ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind.', vi: 'sein (là): ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind.' },
    { cs: 'haben (mít): ich habe, du hast, er hat, wir haben, ihr habt, sie haben.', vi: 'haben (có): ich habe, du hast, er hat, wir haben, ihr habt, sie haben.' },
    { cs: 'Sie (s velkým S) = vykání.', vi: 'Sie (viết hoa S) = ngôi lịch sự (ông, bà, quý vị).' },
  ],
  terms: [{ cs: 'sein, haben', vi: 'là, có' }, { cs: 'Sie (vykání)', vi: 'ngôi lịch sự' }],
  remember: { cs: 'ich bin · du bist · er ist · ich habe · du hast · er hat', vi: 'Thuộc lòng như bài hát' },
  phrases: [{ cs: 'Ich habe einen Hund.', vi: 'Tôi có một con chó.' }],
  mistakes: ['„Ich ist“ – đúng là „ich bin“.'],
  parentTip: 'Bấm 🔊 để nghe giọng Đức (cần có giọng tiếng Đức trên máy).',
}, [
  ['Ich ___ Anna.', 'Tôi là Anna.', 'bin', ['bist', 'ist'], 'ich bin.'],
  ['Du ___ mein Freund.', 'Bạn là bạn của tôi.', 'bist', ['bin', 'sind'], 'du bist.'],
  ['Er ___ zwölf Jahre alt.', 'Cậu ấy 12 tuổi.', 'ist', ['sind', 'bist'], 'er ist.'],
  ['Ich ___ eine Katze.', 'Tôi có một con mèo.', 'habe', ['hat', 'hast'], 'ich habe.'],
  ['Wir ___ Schüler.', 'Chúng tôi là học sinh.', 'sind', ['seid', 'ist'], 'wir sind.'],
  ['Hast du einen Bruder? – Ja, ich ___ einen Bruder.', 'Bạn có anh trai không? – Có, tôi có một anh trai.', 'habe', ['hast', 'haben'], 'ich habe.'],
  ['Sie ___ eine Schwester. (ona)', 'Cô ấy có một chị gái.', 'hat', ['habt', 'habe'], 'sie (cô ấy) hat.'],
  ['Ihr ___ sehr nett.', 'Các bạn rất dễ thương.', 'seid', ['sind', 'seit'], 'ihr seid.'],
  ['Woher ___ Sie? – Ich komme aus Vietnam.', 'Ông/bà từ đâu đến? – Tôi đến từ Việt Nam.', 'kommen', ['kommt', 'komme'], 'Sie (lịch sự) kommen.'],
])

const deFood = vocabLesson({ ...deV, id: 'de8-essen', grade: 8, icon: '🥨',
  title: { cs: 'Essen und Trinken – jídlo a pití', vi: 'Đồ ăn và thức uống' },
  theory: [{ cs: 'Ich esse gern Pizza. Ich trinke gern Tee. Was isst du gern?', vi: 'Ich esse gern… = tôi thích ăn… · Ich trinke gern… = tôi thích uống…' }],
  terms: [{ cs: 'essen, trinken', vi: 'ăn, uống' }, { cs: 'gern', vi: 'thích (làm gì)' }],
  remember: { cs: 'Ich esse gern…', vi: 'gern đứng sau động từ' },
  phrases: [{ cs: 'Ich möchte bitte ein Wasser.', vi: 'Cho tôi một chai nước.' }],
  mistakes: ['„Ich esse Pizza gern“ – vẫn đúng nhưng hay hơn: „Ich esse gern Pizza“.'],
  parentTip: 'Đi siêu thị bên Áo, cho con đọc tên hàng bằng tiếng Đức.',
}, [
  ['das Brot', 'chléb', 'bánh mì', '🍞'], ['der Apfel', 'jablko', 'quả táo', '🍎'], ['die Milch', 'mléko', 'sữa', '🥛'], ['das Wasser', 'voda', 'nước', '💧'],
  ['der Käse', 'sýr', 'phô mai', '🧀'], ['das Fleisch', 'maso', 'thịt', '🥩'], ['der Fisch', 'ryba', 'cá', '🐟'], ['der Reis', 'rýže', 'gạo, cơm', '🍚'],
  ['die Suppe', 'polévka', 'canh, súp', '🍲'], ['der Kuchen', 'koláč', 'bánh ngọt', '🍰'], ['das Ei', 'vejce', 'quả trứng', '🥚'], ['der Saft', 'džus', 'nước ép', '🧃'],
], undefined, 'de')

const deVerbs = bankLesson({ ...de, id: 'de8-verben', grade: 8, icon: '🔧',
  title: { cs: 'Časování sloves v přítomném čase', vi: 'Chia động từ thì hiện tại' },
  theory: [
    { cs: 'Koncovky: ich -e, du -st, er -t, wir -en, ihr -t, sie -en (spielen: ich spiele, du spielst, er spielt).', vi: 'Đuôi: ich -e, du -st, er -t, wir -en, ihr -t, sie -en.' },
    { cs: 'Některá slovesa mění samohlásku: essen – du isst, er isst; fahren – du fährst.', vi: 'Một số động từ đổi nguyên âm: essen – du isst; fahren – du fährst.' },
    { cs: 'Sloveso je ve větě na 2. místě: Heute spiele ich Fußball.', vi: 'Động từ luôn đứng vị trí thứ 2 trong câu: Heute spiele ich Fußball.' },
  ],
  terms: [{ cs: 'Infinitiv', vi: 'động từ nguyên mẫu' }, { cs: 'Konjugation', vi: 'chia động từ' }],
  remember: { cs: 'ich spiele · du spielst · er spielt · wir spielen', vi: 'e · st · t · en · t · en' },
  phrases: [{ cs: 'Was machst du am Wochenende?', vi: 'Cuối tuần bạn làm gì?' }],
  mistakes: ['Để động từ ở cuối câu như tiếng Séc thường nói.'],
  parentTip: 'Trật tự từ tiếng Đức khác tiếng Séc – nhắc con: động từ ở vị trí số 2.',
}, [
  ['Ich ___ Fußball. (spielen)', 'Tôi chơi bóng đá.', 'spiele', ['spielst', 'spielt'], 'ich -e.'],
  ['Du ___ gut. (singen)', 'Bạn hát hay.', 'singst', ['singe', 'singt'], 'du -st.'],
  ['Er ___ in Wien. (wohnen)', 'Anh ấy sống ở Vienna.', 'wohnt', ['wohnen', 'wohnst'], 'er -t.'],
  ['Wir ___ Deutsch. (lernen)', 'Chúng tôi học tiếng Đức.', 'lernen', ['lernt', 'lerne'], 'wir -en.'],
  ['Du ___ gern Pizza. (essen)', 'Bạn thích ăn pizza.', 'isst', ['esst', 'essen'], 'essen → du isst (đổi e → i).'],
  ['Er ___ mit dem Bus. (fahren)', 'Anh ấy đi xe buýt.', 'fährt', ['fahrt', 'fahren'], 'fahren → er fährt.'],
  ['Heute ___ ich Hausaufgaben. (machen)', 'Hôm nay tôi làm bài tập.', 'mache', ['machst', 'macht'], 'Động từ vị trí 2: Heute mache ich…'],
  ['Ihr ___ Musik. (hören)', 'Các bạn nghe nhạc.', 'hört', ['hören', 'hörst'], 'ihr -t.'],
  ['___ du Tennis? (spielen)', 'Bạn có chơi tennis không?', 'Spielst', ['Spielt', 'Spiele'], 'Câu hỏi có/không: động từ đứng đầu.'],
])

const deTime = vocabLesson({ ...deV, id: 'de8-zeit', grade: 8, icon: '🗓️',
  title: { cs: 'Wochentage und Schule – dny a škola', vi: 'Các ngày trong tuần và trường học' },
  theory: [{ cs: 'Am Montag habe ich Mathe. – V pondělí mám matematiku.', vi: 'Am Montag = vào thứ Hai.' }],
  terms: [{ cs: 'am + den', vi: 'vào ngày…' }, { cs: 'das Fach', vi: 'môn học' }],
  remember: { cs: 'am Montag, am Dienstag…', vi: 'am + thứ' },
  phrases: [{ cs: 'Was hast du am Montag?', vi: 'Thứ Hai bạn học môn gì?' }],
  mistakes: ['„in Montag“ – đúng là „am Montag“.'],
  parentTip: 'Đọc thời khóa biểu của con bằng tiếng Đức cho vui.',
}, [
  ['Montag', 'pondělí', 'thứ Hai'], ['Dienstag', 'úterý', 'thứ Ba'], ['Mittwoch', 'středa', 'thứ Tư'], ['Donnerstag', 'čtvrtek', 'thứ Năm'],
  ['Freitag', 'pátek', 'thứ Sáu'], ['Samstag', 'sobota', 'thứ Bảy'], ['Sonntag', 'neděle', 'Chủ nhật'], ['die Schule', 'škola', 'trường học', '🏫'],
  ['der Lehrer', 'učitel', 'thầy giáo', '👨‍🏫'], ['das Buch', 'kniha', 'quyển sách', '📕'], ['die Hausaufgabe', 'domácí úkol', 'bài tập về nhà', '📝'], ['Mathe', 'matematika', 'môn toán', '🧮'],
], undefined, 'de')

const dePerfekt = bankLesson({ ...de, id: 'de9-perfekt', grade: 9, icon: '⏪',
  title: { cs: 'Perfektum – minulý čas', vi: 'Thì quá khứ hoàn thành Perfekt' },
  theory: [
    { cs: 'haben/sein + příčestí (ge…t / ge…en): Ich habe gespielt. Ich bin gefahren.', vi: 'haben/sein + phân từ II (ge…t / ge…en): Ich habe gespielt. Ich bin gefahren.' },
    { cs: 'Se „sein“ jsou slovesa pohybu: gehen, fahren, kommen, fliegen.', vi: 'Động từ chỉ di chuyển dùng „sein“: gehen, fahren, kommen, fliegen.' },
    { cs: 'Příčestí je na konci věty: Ich habe gestern Pizza gegessen.', vi: 'Phân từ II đứng cuối câu: Ich habe gestern Pizza gegessen.' },
  ],
  terms: [{ cs: 'Partizip II', vi: 'phân từ II' }, { cs: 'gestern', vi: 'hôm qua' }],
  remember: { cs: 'ich habe gemacht · ich bin gegangen', vi: 'di chuyển → sein, còn lại → haben' },
  phrases: [{ cs: 'Was hast du gestern gemacht?', vi: 'Hôm qua bạn làm gì?' }],
  mistakes: ['„Ich habe gefahren“ – đúng là „Ich bin gefahren“.'],
  parentTip: 'Người Đức, Áo nói chuyện hằng ngày chủ yếu dùng Perfekt cho quá khứ.',
}, [
  ['Ich habe Fußball ___. (spielen)', 'Tôi đã chơi bóng đá.', 'gespielt', ['spielt', 'gespielen'], 'spielen → gespielt.'],
  ['Wir ___ nach Wien gefahren.', 'Chúng tôi đã đi Vienna.', 'sind', ['haben', 'hat'], 'fahren (di chuyển) → sein.'],
  ['Er hat ein Buch ___. (lesen)', 'Anh ấy đã đọc một quyển sách.', 'gelesen', ['gelest', 'liest'], 'lesen → gelesen.'],
  ['Ich ___ gestern ins Kino gegangen.', 'Hôm qua tôi đi xem phim.', 'bin', ['habe', 'ist'], 'gehen → ich bin gegangen.'],
  ['Hast du Pizza ___? (essen)', 'Bạn đã ăn pizza chưa?', 'gegessen', ['geesst', 'gegesst'], 'essen → gegessen.'],
  ['Sie ___ Hausaufgaben gemacht. (ona)', 'Cô ấy đã làm bài tập.', 'hat', ['ist', 'habe'], 'machen → haben: sie hat.'],
  ['Wir haben Musik ___. (hören)', 'Chúng tôi đã nghe nhạc.', 'gehört', ['gehören', 'hört'], 'hören → gehört.'],
  ['Mein Vater ___ nach Vietnam geflogen.', 'Bố tôi đã bay về Việt Nam.', 'ist', ['hat', 'sind'], 'fliegen (di chuyển) → ist geflogen.'],
  ['Ich habe einen Brief ___. (schreiben)', 'Tôi đã viết một lá thư.', 'geschrieben', ['geschreibt', 'schrieb'], 'schreiben → geschrieben.'],
])

const deCity = vocabLesson({ ...deV, id: 'de9-stadt', grade: 9, icon: '🏙️',
  title: { cs: 'In der Stadt – ve městě', vi: 'Trong thành phố' },
  theory: [{ cs: 'Wo ist der Bahnhof? – Geradeaus und dann links.', vi: 'Ga tàu ở đâu? – Đi thẳng rồi rẽ trái.' }],
  terms: [{ cs: 'links, rechts, geradeaus', vi: 'trái, phải, thẳng' }, { cs: 'Wo ist…?', vi: '… ở đâu?' }],
  remember: { cs: 'links · rechts · geradeaus', vi: 'trái · phải · thẳng' },
  phrases: [{ cs: 'Entschuldigung, wo ist die Apotheke?', vi: 'Xin lỗi, hiệu thuốc ở đâu?' }],
  mistakes: ['Nhầm „links“ (trái) và „rechts“ (phải).'],
  parentTip: 'Khi đi Linz hay Vienna, để con hỏi đường bằng tiếng Đức.',
}, [
  ['der Bahnhof', 'nádraží', 'ga tàu', '🚉'], ['die Apotheke', 'lékárna', 'hiệu thuốc', '💊'], ['das Krankenhaus', 'nemocnice', 'bệnh viện', '🏥'], ['die Bank', 'banka', 'ngân hàng', '🏦'],
  ['der Supermarkt', 'supermarket', 'siêu thị', '🛒'], ['die Post', 'pošta', 'bưu điện', '📮'], ['das Kino', 'kino', 'rạp chiếu phim', '🎬'], ['die Kirche', 'kostel', 'nhà thờ', '⛪'],
  ['links', 'vlevo', 'bên trái', '⬅️'], ['rechts', 'vpravo', 'bên phải', '➡️'], ['geradeaus', 'rovně', 'đi thẳng', '⬆️'], ['der Friseur', 'kadeřník', 'tiệm cắt tóc', '💇'],
], undefined, 'de')

const deArt = bankLesson({ ...de, id: 'de9-akkusativ', grade: 9, icon: '🎯',
  title: { cs: 'Členy a 4. pád (Akkusativ)', vi: 'Mạo từ và cách 4 (Akkusativ)' },
  theory: [
    { cs: 'V 1. pádě: der, die, das / ein, eine, ein.', vi: 'Cách 1: der, die, das / ein, eine, ein.' },
    { cs: 'Ve 4. pádě se mění jen mužský rod: der → den, ein → einen. Ich habe einen Bruder.', vi: 'Cách 4 chỉ giống đực thay đổi: der → den, ein → einen. Ich habe einen Bruder.' },
    { cs: 'Zápor kein: Ich habe keinen Hund.', vi: 'Phủ định với kein: Ich habe keinen Hund (tôi không có chó).' },
  ],
  terms: [{ cs: 'Nominativ, Akkusativ', vi: 'cách 1, cách 4' }, { cs: 'kein / keine', vi: 'không có' }],
  remember: { cs: 'der → den · ein → einen', vi: 'Chỉ giống đực đổi ở cách 4' },
  phrases: [{ cs: 'Ich brauche einen Stift.', vi: 'Tôi cần một cây bút.' }],
  mistakes: ['„Ich habe ein Bruder“ – đúng là „einen Bruder“.'],
  parentTip: 'Học danh từ kèm mạo từ từ đầu thì phần này rất dễ.',
}, [
  ['___ Hund ist groß.', 'Con chó (đó) to.', 'Der', ['Die', 'Das'], 'der Hund (giống đực).'],
  ['___ Katze schläft.', 'Con mèo đang ngủ.', 'Die', ['Der', 'Das'], 'die Katze (giống cái).'],
  ['___ Haus ist alt.', 'Ngôi nhà cũ.', 'Das', ['Der', 'Die'], 'das Haus (giống trung).'],
  ['Ich habe ___ Bruder.', 'Tôi có một anh trai.', 'einen', ['ein', 'eine'], 'Cách 4 giống đực → einen.'],
  ['Ich sehe ___ Mann.', 'Tôi nhìn thấy người đàn ông.', 'den', ['der', 'dem'], 'Cách 4 giống đực → den.'],
  ['Wir haben ___ Auto.', 'Chúng tôi có một chiếc ô tô.', 'ein', ['einen', 'eine'], 'das Auto – giống trung không đổi.'],
  ['Ich habe ___ Hund. (žádného)', 'Tôi không có con chó nào.', 'keinen', ['kein', 'keine'], 'kein ở cách 4 giống đực → keinen.'],
  ['Sie kauft ___ Tasche.', 'Cô ấy mua một cái túi.', 'eine', ['einen', 'ein'], 'die Tasche – giống cái không đổi.'],
  ['Ich brauche ___ Stift.', 'Tôi cần một cây bút.', 'einen', ['ein', 'eine'], 'der Stift → einen.'],
])

export const langUpper: Lesson[] = [present, clothes, house, past, compare, jobs, perfect, future, travel, cond, passive, env, deHello, deFamily, deSein, deFood, deVerbs, deTime, dePerfekt, deCity, deArt]
