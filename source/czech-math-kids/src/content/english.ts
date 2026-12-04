// Tiếng Anh lớp 3–5 (theo RVP: ngoại ngữ thứ nhất từ lớp 3)
import type { Exercise, Level } from '../types'
import { vocabLesson, type Word } from './bank'
import { int, pick, shuffle } from '../engine/util'

const RVP = 'RVP ZV – Cizí jazyk, đầu ra cuối lớp 5 (úroveň A1); từ vựng tùy bộ sách'
const base = { subject: 'english' as const, rvp: RVP }
const sentence = (id: string, _level: Level, rnd: () => number, items: [string, string, string[], string][]): Exercise => {
  const [s, a, wrong, vi] = pick(rnd, items)
  return {
    kind: 'choice', skill: `${id}-sentence`, choices: shuffle(rnd, [a, ...wrong]), answer: a,
    prompt: { cs: `Doplň: ${s}`, vi: `Điền từ: ${s} (${vi})` },
    hint: { cs: 'Přečti si celou větu.', vi: 'Đọc cả câu.' },
    explain: { cs: s.replace('___', a), vi: `${s.replace('___', a)} – ${vi}` },
    speak: { text: s.replace('___', '...').replace(/\(.*?\)/g, ''), lang: 'en' },
  }
}

// ===== Lớp 3 =====
const COLORS: Word[] = [['red', 'červená', 'màu đỏ', '🔴'], ['blue', 'modrá', 'xanh dương', '🔵'], ['green', 'zelená', 'xanh lá', '🟢'], ['yellow', 'žlutá', 'màu vàng', '🟡'], ['orange', 'oranžová', 'màu cam', '🟠'], ['purple', 'fialová', 'màu tím', '🟣'], ['black', 'černá', 'màu đen', '⚫'], ['white', 'bílá', 'màu trắng', '⚪'], ['brown', 'hnědá', 'màu nâu', '🟤'], ['pink', 'růžová', 'màu hồng', '🩷'], ['grey', 'šedá', 'màu xám', '🩶'], ['gold', 'zlatá', 'màu vàng kim', '🥇'], ['silver', 'stříbrná', 'màu bạc', '🥈'], ['light blue', 'světle modrá', 'xanh nhạt', '🩵']]
const colors = vocabLesson({ ...base, id: 'en3-colours', grade: 3, icon: '🎨',
  title: { cs: 'Colours – barvy', vi: 'Màu sắc' },
  theory: [{ cs: 'Barvy anglicky: red, blue, green, yellow…', vi: 'Tên màu tiếng Anh – bấm 🔊 ở bảng từ để nghe giọng Anh.' }, { cs: 'Otázka: What colour is it? – It is red.', vi: 'Hỏi: Nó màu gì? – Nó màu đỏ.' }],
  terms: [{ cs: 'What colour is it?', vi: 'Nó màu gì?' }, { cs: 'It is blue.', vi: 'Nó màu xanh.' }],
  remember: { cs: 'What colour is it? – It is …', vi: 'Hỏi và trả lời về màu' },
  phrases: [{ cs: 'Řekni to anglicky.', vi: 'Nói bằng tiếng Anh nhé.' }],
  mistakes: ['Người Anh viết „colour“, người Mỹ viết „color“ – trường Séc thường dạy kiểu Anh.'],
  parentTip: 'Chỉ đồ vật trong nhà và hỏi „What colour is it?“. Bố mẹ không cần phát âm hay – bấm 🔊 để con nghe giọng chuẩn.',
}, COLORS)

const NUMS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty']
export const EN_NUMS = NUMS
const numbers = vocabLesson({ ...base, id: 'en3-numbers', grade: 3, icon: '🔢',
  title: { cs: 'Numbers 1–20 – čísla', vi: 'Số đếm 1–20' },
  theory: [{ cs: 'Čísla 1–10: one, two, three, four, five, six, seven, eight, nine, ten.', vi: 'Số 1–10 tiếng Anh.' }, { cs: 'Čísla 13–19 končí na -teen: thirteen, fourteen…', vi: 'Số 13–19 có đuôi -teen.' }],
  terms: [{ cs: 'How many?', vi: 'Bao nhiêu?' }, { cs: 'How old are you? – I am nine.', vi: 'Con mấy tuổi? – Con 9 tuổi.' }],
  remember: { cs: '13–19 = …teen', vi: 'Số 13–19 kết thúc bằng -teen' },
  phrases: [{ cs: 'How old are you?', vi: 'Con mấy tuổi?' }],
  mistakes: ['Nhầm „thirteen“ (13) và „thirty“ (30).'],
  parentTip: 'Đếm bậc cầu thang bằng tiếng Anh mỗi ngày.',
}, NUMS.slice(1).map((w, i): Word => [w, String(i + 1), String(i + 1)]), (level, rnd) => {
  if (level === 'easy') {
    const n = int(rnd, 1, 10)
    const opts = shuffle(rnd, [n, ...shuffle(rnd, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter((x) => x !== n)).slice(0, 3)])
    return { kind: 'choice', skill: 'en3-numbers-easy', choices: opts.map((x) => NUMS[x]), answer: NUMS[n],
      prompt: { cs: `Jak se řekne anglicky ${n}?`, vi: `Số ${n} tiếng Anh là gì?` }, hint: { cs: 'one, two, three…', vi: 'Đếm từ one.' },
      explain: { cs: `${n} = ${NUMS[n]}`, vi: `${n} = ${NUMS[n]}` } }
  }
  if (level === 'medium') {
    const n = int(rnd, 11, 20)
    const near = [n - 1, n + 1, n === 20 ? 12 : n + 2].filter((x) => x >= 11 && x <= 20 && x !== n)
    const opts = shuffle(rnd, [n, ...near.slice(0, 2)])
    return { kind: 'choice', skill: 'en3-numbers-teen', choices: opts.map((x) => NUMS[x]), answer: NUMS[n],
      prompt: { cs: `Jak se řekne anglicky ${n}?`, vi: `Số ${n} tiếng Anh là gì?` }, hint: { cs: '13–19 končí na -teen.', vi: '13–19 có đuôi -teen.' },
      explain: { cs: `${n} = ${NUMS[n]}`, vi: `${n} = ${NUMS[n]}` } }
  }
  const a = int(rnd, 1, 10), b = int(rnd, 1, 10)
  const opts = shuffle(rnd, [a + b, ...shuffle(rnd, [a + b - 1, a + b + 1, a + b + 2].filter((x) => x >= 0 && x <= 20)).slice(0, 2)])
  return { kind: 'choice', skill: 'en3-numbers-sum', choices: opts.map((x) => NUMS[x]), answer: NUMS[a + b],
    prompt: { cs: `${NUMS[a]} + ${NUMS[b]} = ?`, vi: `${NUMS[a]} + ${NUMS[b]} = ? (${a} + ${b})` }, hint: { cs: 'Spočítej a řekni anglicky.', vi: 'Tính rồi nói bằng tiếng Anh.' },
    explain: { cs: `${a} + ${b} = ${a + b} = ${NUMS[a + b]}`, vi: `${a} + ${b} = ${a + b} = ${NUMS[a + b]}` }, speak: { text: `${NUMS[a]} plus ${NUMS[b]}`, lang: 'en' } }
})

const ANIMALS: Word[] = [['dog', 'pes', 'con chó', '🐶'], ['cat', 'kočka', 'con mèo', '🐱'], ['fish', 'ryba', 'con cá', '🐟'], ['bird', 'pták', 'con chim', '🐦'], ['horse', 'kůň', 'con ngựa', '🐴'], ['cow', 'kráva', 'con bò', '🐮'], ['pig', 'prase', 'con lợn', '🐷'], ['rabbit', 'králík', 'con thỏ', '🐰'], ['mouse', 'myš', 'con chuột', '🐭'], ['duck', 'kachna', 'con vịt', '🦆'], ['lion', 'lev', 'sư tử', '🦁'], ['elephant', 'slon', 'con voi', '🐘'], ['monkey', 'opice', 'con khỉ', '🐵'], ['sheep', 'ovce', 'con cừu', '🐑'], ['goat', 'koza', 'con dê', '🐐'], ['hen', 'slepice', 'con gà mái', '🐔'], ['frog', 'žába', 'con ếch', '🐸'], ['bear', 'medvěd', 'con gấu', '🐻'], ['tiger', 'tygr', 'con hổ', '🐯'], ['snake', 'had', 'con rắn', '🐍'], ['bee', 'včela', 'con ong', '🐝'], ['fox', 'liška', 'con cáo', '🦊'], ['owl', 'sova', 'con cú', '🦉']]
const animals = vocabLesson({ ...base, id: 'en3-animals', grade: 3, icon: '🐶',
  title: { cs: 'Animals – zvířata', vi: 'Con vật' },
  theory: [{ cs: 'Zvířata anglicky. I have got a dog. = Mám psa.', vi: 'Tên con vật tiếng Anh. I have got a dog. = Con có một con chó.' }],
  terms: [{ cs: 'I like cats.', vi: 'Con thích mèo.' }, { cs: 'It is a dog.', vi: 'Đó là con chó.' }],
  remember: { cs: 'a dog, a cat, a fish, a bird…', vi: 'Trước danh từ số ít thường có „a“' },
  phrases: [{ cs: 'What is it? – It is a cat.', vi: 'Đây là gì? – Đây là con mèo.' }],
  mistakes: ['Số nhiều bất quy tắc: mouse → mice, fish → fish.'],
  parentTip: 'Xem sách tranh con vật, hỏi „What is it?“, con trả lời bằng tiếng Anh.',
}, ANIMALS)

const FAMILY: Word[] = [['mum', 'máma', 'mẹ', '👩'], ['dad', 'táta', 'bố', '👨'], ['sister', 'sestra', 'chị/em gái', '👧'], ['brother', 'bratr', 'anh/em trai', '👦'], ['grandma', 'babička', 'bà', '👵'], ['grandpa', 'dědeček', 'ông', '👴'], ['baby', 'miminko', 'em bé', '👶'], ['family', 'rodina', 'gia đình', '👨‍👩‍👧'], ['aunt', 'teta', 'cô / dì', '👩‍🦰'], ['uncle', 'strýc', 'chú / bác', '🧔'], ['cousin', 'bratranec / sestřenice', 'anh chị em họ', '🧒'], ['parents', 'rodiče', 'bố mẹ', '👫'], ['son', 'syn', 'con trai'], ['daughter', 'dcera', 'con gái'], ['grandparents', 'prarodiče', 'ông bà'], ['friend', 'kamarád', 'bạn', '🤝'], ['twins', 'dvojčata', 'sinh đôi', '👯']]
const family = vocabLesson({ ...base, id: 'en3-family', grade: 3, icon: '👪',
  title: { cs: 'Family and greetings – rodina a pozdravy', vi: 'Gia đình và lời chào' },
  theory: [{ cs: 'Pozdravy: Hello! Goodbye! Good morning! Thank you. Please.', vi: 'Chào hỏi: Xin chào! Tạm biệt! Chào buổi sáng! Cảm ơn. Làm ơn.' }, { cs: 'This is my mum. = To je moje máma.', vi: 'Đây là mẹ con.' }],
  terms: [{ cs: 'Hello / Goodbye', vi: 'Xin chào / Tạm biệt' }, { cs: 'Thank you / Please', vi: 'Cảm ơn / Làm ơn' }, { cs: 'My name is …', vi: 'Tên con là …' }],
  remember: { cs: 'Hello! My name is … This is my mum.', vi: 'Giới thiệu bản thân và gia đình' },
  phrases: [{ cs: 'What is your name?', vi: 'Tên con là gì?' }],
  mistakes: ['Nói „I am name …“ – đúng phải là „My name is …“.'],
  parentTip: 'Mỗi sáng chào con bằng „Good morning!“ – con sẽ quen tự nhiên.',
}, FAMILY, (level, rnd) => level === 'hard' && rnd() < 0.5 ? sentence('en3-family', level, rnd, [
  ['My ___ is Anna.', 'name', ['am', 'is'], 'Tên con là Anna.'],
  ['___ morning!', 'Good', ['Hello', 'Thank'], 'Chào buổi sáng!'],
  ['Thank ___.', 'you', ['me', 'please'], 'Cảm ơn.'],
  ['This is my ___. He is my dad.', 'dad', ['mum', 'sister'], 'Đây là bố con.'],
]) : null)

// ===== Lớp 4 =====
const FOOD: Word[] = [['apple', 'jablko', 'quả táo', '🍎'], ['banana', 'banán', 'quả chuối', '🍌'], ['bread', 'chléb', 'bánh mì', '🍞'], ['milk', 'mléko', 'sữa', '🥛'], ['egg', 'vejce', 'quả trứng', '🥚'], ['cheese', 'sýr', 'phô mai', '🧀'], ['cake', 'dort', 'bánh ngọt', '🎂'], ['water', 'voda', 'nước', '💧'], ['carrot', 'mrkev', 'cà rốt', '🥕'], ['ice cream', 'zmrzlina', 'kem', '🍦'], ['pizza', 'pizza', 'bánh pizza', '🍕'], ['tea', 'čaj', 'trà', '🍵'], ['orange', 'pomeranč', 'quả cam', '🍊'], ['tomato', 'rajče', 'cà chua', '🍅'], ['potato', 'brambora', 'khoai tây', '🥔'], ['soup', 'polévka', 'súp, canh', '🍲'], ['juice', 'džus', 'nước ép', '🧃'], ['chicken', 'kuře', 'thịt gà', '🍗'], ['fish', 'ryba', 'cá', '🐟'], ['rice', 'rýže', 'cơm, gạo', '🍚'], ['sandwich', 'sendvič', 'bánh mì kẹp', '🥪'], ['strawberry', 'jahoda', 'dâu tây', '🍓']]
const food = vocabLesson({ ...base, id: 'en4-food', grade: 4, icon: '🍎',
  title: { cs: 'Food – jídlo', vi: 'Đồ ăn, thức uống' },
  theory: [{ cs: 'I like apples. I don’t like carrots.', vi: 'Con thích táo. Con không thích cà rốt.' }, { cs: 'Can I have some milk, please?', vi: 'Cho con xin chút sữa được không ạ?' }],
  terms: [{ cs: 'I like … / I don’t like …', vi: 'Con thích … / Con không thích …' }, { cs: 'breakfast, lunch, dinner', vi: 'bữa sáng, trưa, tối' }],
  remember: { cs: 'I like … · I don’t like …', vi: 'Nói về món mình thích' },
  phrases: [{ cs: 'What do you like?', vi: 'Con thích món gì?' }],
  mistakes: ['Quên „s“ số nhiều: I like apple → I like apples.'],
  parentTip: 'Trong bữa ăn, hỏi con tên món bằng tiếng Anh.',
}, FOOD, (level, rnd) => level === 'hard' && rnd() < 0.5 ? sentence('en4-food', level, rnd, [
  ['I ___ like carrots.', 'don’t', ['isn’t', 'not'], 'Con không thích cà rốt.'],
  ['Can I have some milk, ___?', 'please', ['thank', 'sorry'], 'Cho con xin chút sữa ạ.'],
  ['I like ___. (🍎🍎)', 'apples', ['apple', 'an apples'], 'Con thích táo.'],
]) : null)

const SCHOOL: Word[] = [['pen', 'pero', 'bút mực', '🖊️'], ['pencil', 'tužka', 'bút chì', '✏️'], ['book', 'kniha', 'quyển sách', '📖'], ['school bag', 'aktovka', 'cặp sách', '🎒'], ['ruler', 'pravítko', 'thước kẻ', '📏'], ['scissors', 'nůžky', 'cái kéo', '✂️'], ['chair', 'židle', 'cái ghế', '🪑'], ['computer', 'počítač', 'máy tính', '💻'], ['clock', 'hodiny', 'đồng hồ', '🕒'], ['teacher', 'učitel / učitelka', 'thầy/cô giáo', '🧑‍🏫'], ['desk', 'lavice', 'bàn học'], ['rubber', 'guma', 'cục tẩy', '🧽'], ['crayon', 'pastelka', 'bút màu', '🖍️'], ['notebook', 'sešit', 'quyển vở', '📓'], ['board', 'tabule', 'cái bảng'], ['classroom', 'třída', 'lớp học', '🏫'], ['glue', 'lepidlo', 'keo dán', '🧴'], ['pencil case', 'penál', 'hộp bút'], ['map', 'mapa', 'bản đồ', '🗺️'], ['lesson', 'hodina', 'tiết học', '📚']]
const school = vocabLesson({ ...base, id: 'en4-school', grade: 4, icon: '🎒',
  title: { cs: 'School – škola', vi: 'Đồ dùng học tập' },
  theory: [{ cs: 'I have got a pen. = Mám pero.', vi: 'Con có một cây bút.' }, { cs: 'Open your book. Close your book.', vi: 'Mở sách ra. Gấp sách lại.' }],
  terms: [{ cs: 'Open / Close your book.', vi: 'Mở / Gấp sách.' }, { cs: 'Sit down. Stand up.', vi: 'Ngồi xuống. Đứng lên.' }],
  remember: { cs: 'pen, pencil, book, ruler, school bag', vi: 'bút, bút chì, sách, thước, cặp' },
  phrases: [{ cs: 'What is in your school bag?', vi: 'Trong cặp con có gì?' }],
  mistakes: ['„Scissors“ luôn ở số nhiều: these scissors.'],
  parentTip: 'Khi con soạn cặp, đố con gọi tên từng đồ bằng tiếng Anh.',
}, SCHOOL)

const BODY: Word[] = [['head', 'hlava', 'cái đầu', '🙂'], ['eye', 'oko', 'mắt', '👁️'], ['ear', 'ucho', 'tai', '👂'], ['nose', 'nos', 'mũi', '👃'], ['mouth', 'pusa', 'miệng', '👄'], ['hand', 'ruka', 'bàn tay', '✋'], ['foot', 'chodidlo', 'bàn chân', '🦶'], ['leg', 'noha', 'cái chân', '🦵'], ['arm', 'paže', 'cánh tay', '💪'], ['hair', 'vlasy', 'tóc', '💇'], ['face', 'obličej', 'khuôn mặt', '😀'], ['teeth', 'zuby', 'răng', '🦷'], ['finger', 'prst', 'ngón tay', '☝️'], ['knee', 'koleno', 'đầu gối'], ['shoulder', 'rameno', 'vai'], ['neck', 'krk', 'cổ', '🧣'], ['back', 'záda', 'lưng', '🧍'], ['tummy', 'bříško', 'bụng', '🤰'], ['toe', 'prst na noze', 'ngón chân'], ['tongue', 'jazyk', 'cái lưỡi', '👅']]
const body = vocabLesson({ ...base, id: 'en4-body', grade: 4, icon: '🙂',
  title: { cs: 'My body – tělo', vi: 'Các bộ phận cơ thể' },
  theory: [{ cs: 'Touch your nose! = Dotkni se nosu!', vi: 'Chạm vào mũi!' }, { cs: 'one foot – two feet, one tooth – two teeth', vi: 'Số nhiều bất quy tắc: foot → feet, tooth → teeth.' }],
  terms: [{ cs: 'Touch your …', vi: 'Chạm vào …' }, { cs: 'I have got two eyes.', vi: 'Con có hai mắt.' }],
  remember: { cs: 'head, shoulders, knees and toes', vi: 'đầu, vai, gối và ngón chân – câu hát nổi tiếng' },
  phrases: [{ cs: 'Touch your head!', vi: 'Chạm vào đầu!' }],
  mistakes: ['Tiếng Séc „noha“ có thể là cả chân (leg) và bàn chân – tiếng Anh tách: leg và foot.'],
  parentTip: 'Chơi „Touch your …!“ – mẹ nói, con chạm vào đúng chỗ.',
}, BODY)

const VERBS: Word[] = [['run', 'běhat', 'chạy', '🏃'], ['swim', 'plavat', 'bơi', '🏊'], ['jump', 'skákat', 'nhảy', '🤸'], ['sing', 'zpívat', 'hát', '🎤'], ['read', 'číst', 'đọc', '📖'], ['write', 'psát', 'viết', '✍️'], ['dance', 'tančit', 'múa, nhảy', '💃'], ['ride a bike', 'jezdit na kole', 'đi xe đạp', '🚲'], ['play football', 'hrát fotbal', 'đá bóng', '⚽'], ['walk', 'chodit', 'đi bộ', '🚶'], ['eat', 'jíst', 'ăn', '🍽️'], ['drink', 'pít', 'uống', '🥤'], ['sleep', 'spát', 'ngủ', '😴'], ['draw', 'kreslit', 'vẽ', '🖍️'], ['cook', 'vařit', 'nấu ăn', '🍳'], ['climb', 'lézt', 'leo trèo', '🧗'], ['fly', 'létat', 'bay', '✈️'], ['play the piano', 'hrát na klavír', 'chơi đàn piano', '🎹'], ['listen', 'poslouchat', 'nghe', '👂']]
const verbs = vocabLesson({ ...base, id: 'en4-verbs', grade: 4, icon: '🏃',
  title: { cs: 'I can… – slovesa', vi: 'Con có thể… (động từ)' },
  theory: [{ cs: 'I can swim. = Umím plavat. I can’t sing. = Neumím zpívat.', vi: 'Con biết bơi. Con không biết hát.' }, { cs: 'Can you dance? – Yes, I can. / No, I can’t.', vi: 'Con biết nhảy không? – Có. / Không.' }],
  terms: [{ cs: 'I can … / I can’t …', vi: 'Con biết … / Con không biết …' }, { cs: 'Can you …?', vi: 'Con có biết … không?' }],
  remember: { cs: 'I can + sloveso', vi: 'I can + động từ (không thêm to)' },
  phrases: [{ cs: 'Can you swim?', vi: 'Con biết bơi không?' }],
  mistakes: ['Nói „I can to swim“ – sau can không có „to“.'],
  parentTip: 'Hỏi con „Can you …?“ với các hoạt động hằng ngày.',
}, VERBS, (level, rnd) => level === 'hard' && rnd() < 0.5 ? sentence('en4-verbs', level, rnd, [
  ['I ___ swim.', 'can', ['am', 'is'], 'Con biết bơi.'],
  ['Can you dance? – Yes, I ___.', 'can', ['am', 'do'], 'Có, con biết.'],
  ['She can ___ a bike.', 'ride', ['rides', 'to ride'], 'Bạn ấy biết đi xe đạp.'],
]) : null)

// ===== Lớp 5 =====
const DAYS_EN: Word[] = [['Monday', 'pondělí', 'thứ Hai'], ['Tuesday', 'úterý', 'thứ Ba'], ['Wednesday', 'středa', 'thứ Tư'], ['Thursday', 'čtvrtek', 'thứ Năm'], ['Friday', 'pátek', 'thứ Sáu'], ['Saturday', 'sobota', 'thứ Bảy'], ['Sunday', 'neděle', 'Chủ nhật'],
  ['January', 'leden', 'tháng 1'], ['February', 'únor', 'tháng 2'], ['March', 'březen', 'tháng 3'], ['April', 'duben', 'tháng 4'], ['May', 'květen', 'tháng 5'], ['June', 'červen', 'tháng 6'], ['July', 'červenec', 'tháng 7'], ['August', 'srpen', 'tháng 8'], ['September', 'září', 'tháng 9'], ['October', 'říjen', 'tháng 10'], ['November', 'listopad', 'tháng 11'], ['December', 'prosinec', 'tháng 12']]
const days = vocabLesson({ ...base, id: 'en5-days', grade: 5, icon: '📅',
  title: { cs: 'Days and months – dny a měsíce', vi: 'Thứ trong tuần và tháng' },
  theory: [{ cs: 'Dny a měsíce píšeme anglicky s velkým písmenem: Monday, January.', vi: 'Tiếng Anh viết hoa tên thứ và tháng: Monday, January (tiếng Séc thì viết thường).' }, { cs: 'on Monday, in January', vi: 'Thứ dùng „on“, tháng dùng „in“.' }],
  terms: [{ cs: 'on Monday', vi: 'vào thứ Hai' }, { cs: 'in July', vi: 'vào tháng 7' }, { cs: 'When is your birthday?', vi: 'Sinh nhật con khi nào?' }],
  remember: { cs: 'on + den · in + měsíc', vi: 'on + thứ · in + tháng' },
  phrases: [{ cs: 'What day is it today?', vi: 'Hôm nay thứ mấy?' }],
  mistakes: ['Viết thường „monday“ – tiếng Anh phải viết hoa.'],
  parentTip: 'Mỗi sáng hỏi „What day is it today?“.',
}, DAYS_EN, (level, rnd) => level === 'hard' && rnd() < 0.5 ? sentence('en5-days', level, rnd, [
  ['I go swimming ___ Monday.', 'on', ['in', 'at'], 'Con đi bơi vào thứ Hai.'],
  ['My birthday is ___ July.', 'in', ['on', 'at'], 'Sinh nhật con vào tháng 7.'],
  ['The day after Friday is ___.', 'Saturday', ['Thursday', 'Sunday'], 'Sau thứ Sáu là thứ Bảy.'],
]) : null)

const TIME: [string, string, string][] = [['seven o’clock', '7:00', 'bảy giờ đúng'], ['half past seven', '7:30', 'bảy giờ rưỡi'], ['quarter past seven', '7:15', 'bảy giờ mười lăm'], ['quarter to eight', '7:45', 'tám giờ kém mười lăm'], ['three o’clock', '3:00', 'ba giờ'], ['half past two', '2:30', 'hai giờ rưỡi'], ['quarter to ten', '9:45', 'mười giờ kém mười lăm'], ['quarter past five', '5:15', 'năm giờ mười lăm']]
const ROUTINE: Word[] = [['get up', 'vstávat', 'thức dậy', '⏰'], ['have breakfast', 'snídat', 'ăn sáng', '🥣'], ['go to school', 'jít do školy', 'đi học', '🏫'], ['do homework', 'dělat úkoly', 'làm bài tập', '📝'], ['go to bed', 'jít spát', 'đi ngủ', '🛏️'], ['brush my teeth', 'čistit si zuby', 'đánh răng', '🪥'], ['wash my face', 'umýt si obličej', 'rửa mặt', '🧼'], ['get dressed', 'obléknout se', 'mặc quần áo', '👕'], ['have lunch', 'obědvat', 'ăn trưa', '🍲'], ['have dinner', 'večeřet', 'ăn tối', '🍽️'], ['come home', 'přijít domů', 'về nhà', '🏠'], ['watch TV', 'dívat se na televizi', 'xem TV', '📺'], ['take a shower', 'osprchovat se', 'tắm vòi sen', '🚿'], ['play with friends', 'hrát si s kamarády', 'chơi với bạn', '🤝']]
const time = vocabLesson({ ...base, id: 'en5-time', grade: 5, icon: '⏰',
  title: { cs: 'Time and my day – čas a můj den', vi: 'Giờ và một ngày của con' },
  theory: [{ cs: 'What time is it? – It’s seven o’clock.', vi: 'Mấy giờ rồi? – 7 giờ.' }, { cs: 'half past seven = 7:30 (česky „půl osmé“)', vi: '„half past seven“ = 7:30 – tiếng Anh nói theo giờ đã qua, tiếng Séc nói theo giờ sắp tới.' }, { cs: 'I get up at seven o’clock.', vi: 'Con dậy lúc 7 giờ.' }],
  terms: [{ cs: 'o’clock', vi: 'giờ đúng' }, { cs: 'half past', vi: 'rưỡi' }, { cs: 'quarter past / to', vi: 'qua 15 phút / kém 15 phút' }],
  remember: { cs: 'half past seven = 7:30 = půl osmé', vi: 'Cùng là 7:30 nhưng tiếng Anh nói „7 rưỡi“, tiếng Séc nói „nửa của 8“' },
  phrases: [{ cs: 'What time is it?', vi: 'Mấy giờ rồi?' }],
  mistakes: ['Dịch „half past seven“ thành „půl sedmé“ – sai, phải là „půl osmé“.'],
  parentTip: 'Bài này giúp con hiểu luôn cả cách nói giờ tiếng Séc nhờ so sánh với tiếng Anh.',
}, ROUTINE, (level, rnd) => {
  if (level === 'easy') return null
  if (rnd() < 0.6) {
    const [en, d, vi] = pick(rnd, TIME)
    const choices = shuffle(rnd, [d, ...shuffle(rnd, TIME.filter((t) => t[1] !== d)).slice(0, 3).map((t) => t[1])])
    return { kind: 'choice', skill: 'en5-time-clock', choices, answer: d, prompt: { cs: `It’s ${en}. Kolik je hodin?`, vi: `„It’s ${en}“ là mấy giờ?` },
      hint: { cs: 'half past = půl, quarter past = čtvrt po, quarter to = čtvrt do', vi: 'half past = rưỡi, quarter past = qua 15 phút, quarter to = kém 15 phút' },
      explain: { cs: `${en} = ${d}`, vi: `${en} = ${d} (${vi})` }, speak: { text: `It's ${en}`, lang: 'en' } }
  }
  return null
})

const grammar = vocabLesson({ ...base, id: 'en5-grammar', grade: 5, icon: '🧩',
  title: { cs: 'To be, have got', vi: 'Động từ to be và have got' },
  theory: [{ cs: 'I am, you are, he/she/it is, we are, they are', vi: 'Động từ „to be“ (là): I am, you are, he/she/it is, we are, they are.' }, { cs: 'I have got a dog. She has got a cat.', vi: '„have got“ (có): I/you/we/they have got – he/she/it has got.' }],
  terms: [{ cs: 'I am = I’m', vi: 'tôi là' }, { cs: 'he is = he’s', vi: 'anh ấy là' }, { cs: 'have got / has got', vi: 'có' }],
  remember: { cs: 'I am · he/she/it is · we/you/they are', vi: 'am – is – are' },
  phrases: [{ cs: 'How old are you? – I am ten.', vi: 'Con mấy tuổi? – Con 10 tuổi.' }],
  mistakes: ['Nói „She have got“ – đúng là „She has got“.', 'Nói „I is“ – đúng là „I am“.'],
  parentTip: 'Đây là ngữ pháp nền tảng – cho con đọc to các câu mẫu, bấm 🔊 để nghe.',
}, [['am', 'jsem', 'tôi là'], ['is', 'je', 'là (ngôi 3 số ít)'], ['are', 'jsme / jste / jsou', 'là (số nhiều)'], ['has got', 'má', 'có (ngôi 3 số ít)'], ['have got', 'mám / máme', 'có']], (level, rnd) => sentence('en5-grammar', level, rnd, level === 'easy' ? [
  ['I ___ ten years old.', 'am', ['is', 'are'], 'Con 10 tuổi.'],
  ['She ___ my sister.', 'is', ['am', 'are'], 'Bạn ấy là em gái con.'],
  ['They ___ happy.', 'are', ['is', 'am'], 'Họ vui.'],
  ['It ___ a cat.', 'is', ['are', 'am'], 'Đó là con mèo.'],
] : level === 'medium' ? [
  ['We ___ friends.', 'are', ['is', 'am'], 'Chúng con là bạn.'],
  ['He ___ from Prague.', 'is', ['are', 'am'], 'Bạn ấy đến từ Praha.'],
  ['I ___ got a dog.', 'have', ['has', 'is'], 'Con có một con chó.'],
  ['She ___ got a cat.', 'has', ['have', 'are'], 'Bạn ấy có một con mèo.'],
] : [
  ['My parents ___ got a car.', 'have', ['has', 'is'], 'Bố mẹ con có ô tô.'],
  ['___ you got a brother?', 'Have', ['Has', 'Are'], 'Con có anh/em trai không?'],
  ['My brother ___ eleven.', 'is', ['has', 'are'], 'Anh trai con 11 tuổi.'],
  ['___ she got a bike?', 'Has', ['Have', 'Is'], 'Bạn ấy có xe đạp không?'],
]))

const PLACES: Word[] = [['school', 'škola', 'trường học', '🏫'], ['hospital', 'nemocnice', 'bệnh viện', '🏥'], ['shop', 'obchod', 'cửa hàng', '🏪'], ['park', 'park', 'công viên', '🌳'], ['station', 'nádraží', 'nhà ga', '🚉'], ['church', 'kostel', 'nhà thờ', '⛪'], ['cinema', 'kino', 'rạp chiếu phim', '🎬'], ['library', 'knihovna', 'thư viện', '📚'], ['bank', 'banka', 'ngân hàng', '🏦'], ['post office', 'pošta', 'bưu điện', '📮'], ['supermarket', 'supermarket', 'siêu thị', '🛒'], ['restaurant', 'restaurace', 'nhà hàng', '🍽️'], ['bus stop', 'zastávka', 'trạm xe buýt', '🚏'], ['museum', 'muzeum', 'bảo tàng', '🏛️'], ['zoo', 'zoo', 'sở thú', '🦁'], ['playground', 'hřiště', 'sân chơi', '🛝'], ['swimming pool', 'bazén', 'bể bơi', '🏊'], ['bakery', 'pekárna', 'tiệm bánh', '🥖'], ['street', 'ulice', 'con đường', '🛣️'], ['bridge', 'most', 'cây cầu', '🌉']]
const town = vocabLesson({ ...base, id: 'en5-town', grade: 5, icon: '🏙️',
  title: { cs: 'My town – město', vi: 'Thành phố của con' },
  theory: [{ cs: 'Where is the station? – Go straight on, turn left.', vi: 'Nhà ga ở đâu? – Đi thẳng, rẽ trái.' }, { cs: 'There is a park in my town.', vi: 'Thành phố con có một công viên.' }],
  terms: [{ cs: 'turn left / turn right', vi: 'rẽ trái / rẽ phải' }, { cs: 'go straight on', vi: 'đi thẳng' }, { cs: 'next to, opposite', vi: 'bên cạnh, đối diện' }],
  remember: { cs: 'left · right · straight on', vi: 'trái · phải · thẳng' },
  phrases: [{ cs: 'Where is the library?', vi: 'Thư viện ở đâu?' }],
  mistakes: ['Nhầm „library“ (thư viện) với „bookshop“ (hiệu sách).'],
  parentTip: 'Khi đi dạo, đố con chỉ đường bằng tiếng Anh: left, right, straight on.',
}, PLACES, (level, rnd) => level === 'hard' && rnd() < 0.5 ? sentence('en5-town', level, rnd, [
  ['Turn ___! (⬅️)', 'left', ['right', 'straight'], 'Rẽ trái!'],
  ['Turn ___! (➡️)', 'right', ['left', 'back'], 'Rẽ phải!'],
  ['Go straight ___.', 'on', ['in', 'at'], 'Đi thẳng.'],
  ['There ___ a park in my town.', 'is', ['are', 'am'], 'Thành phố con có một công viên.'],
]) : null)

export const english = [colors, numbers, animals, family, food, school, body, verbs, days, time, grammar, town]
