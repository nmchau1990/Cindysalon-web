// Tiếng Anh người lớn – A1 (Beginner). Định dạng khối chữ giống phần tiếng Séc (xem ../engine.ts).
import { adultLesson } from '../engine'

const hello = adultLesson({
  id: 'ena1-hello', cefr: 'A1', lang: 'en', icon: '👋', title: { cs: 'Hello! – Greetings and “to be”', vi: 'Chào hỏi, giới thiệu và động từ „to be“' },
  theory: [
    { cs: 'I am (I’m) · you are (you’re) · he/she/it is (he’s)', vi: '„To be“ = là / ở. Đi với I → am, he/she/it → is, you/we/they → are. Nói tự nhiên thì rút gọn: I’m, she’s, they’re.' },
    { cs: 'I’m not · she isn’t · they aren’t', vi: 'Phủ định: thêm „not“ sau am/is/are. Rút gọn: isn’t, aren’t (nhưng I’m not, không nói „I amn’t“).' },
    { cs: 'Are you from Vietnam? – Yes, I am. / No, I’m not.', vi: 'Câu hỏi: đảo am/is/are lên đầu. Trả lời ngắn: Yes, I am. (không rút gọn ở câu trả lời khẳng định ngắn).' },
    { cs: 'What’s your name? – My name’s Lan.', vi: 'Hỏi tên. What’s = What is. Có thể trả lời ngắn: I’m Lan.' },
    { cs: 'Where are you from? – I’m from Vietnam. I’m Vietnamese.', vi: '„from“ + tên nước (Vietnam, Austria). Quốc tịch: Vietnamese, Austrian, Czech, German – viết hoa chữ đầu.' },
    { cs: 'Hello / Hi · Good morning · Goodbye / Bye', vi: '„Hi“ thân mật, „Hello“ dùng được mọi lúc. Good morning (đến trưa), Good afternoon, Good evening (chào khi gặp). „Good night“ chỉ dùng khi chia tay buổi tối / đi ngủ.' },
  ],
  phrases: [
    { cs: 'Hello, my name is Lan. Nice to meet you.', vi: 'Xin chào, tôi tên là Lan. Rất vui được gặp bạn.' },
    { cs: 'I’m from Vietnam, but I live in the Czech Republic.', vi: 'Tôi đến từ Việt Nam nhưng tôi sống ở Séc.' },
    { cs: 'Sorry, I don’t understand. Can you repeat that, please?', vi: 'Xin lỗi, tôi không hiểu. Bạn nhắc lại được không?' },
    { cs: 'How are you? – I’m fine, thanks. And you?', vi: 'Bạn khỏe không? – Tôi khỏe, cảm ơn. Còn bạn?' },
    { cs: 'Can you speak slowly, please?', vi: 'Bạn nói chậm được không?' },
  ],
  remember: { cs: 'I am · you are · he / she / it is · we / they are', vi: 'Thuộc lòng bảng này – gần như câu tiếng Anh nào ở A1 cũng cần.' },
  tip: 'Tự giới thiệu to 3 lần mỗi ngày: tên, quê, nơi sống, nghề. Bấm 🔊 nghe rồi nói theo đúng nhịp.',
  mistakes: ['Bỏ động từ „to be“: „I Vietnamese“ → đúng: „I am Vietnamese“.', 'Viết thường quốc tịch: „vietnamese“ → đúng: „Vietnamese“.', 'Nói „Good night“ khi mới gặp buổi tối → đúng: „Good evening“.'],
}, `
# words
hello | xin chào | 👋
goodbye | tạm biệt | 🚪
good morning | chào buổi sáng | 🌅
good evening | chào buổi tối (khi gặp) | 🌆
good night | chúc ngủ ngon | 🌙
please | làm ơn | 🙏
thank you | cảm ơn
sorry | xin lỗi
yes | vâng / có | ✅
no | không | ❌
name | tên
surname | họ
man | đàn ông | 👨
woman | phụ nữ | 👩
friend | bạn bè | 🤝
country | đất nước | 🗺️
Vietnamese | người Việt / tiếng Việt | 🇻🇳
Austrian | người Áo | 🇦🇹
nice to meet you | rất vui được gặp bạn
how are you | bạn khỏe không

# easy
I ___ from Vietnam. | Tôi đến từ Việt Nam. | am | is; are | I đi với „am“.
She ___ my friend. | Cô ấy là bạn tôi. | is | am; are | he/she/it → is.
They ___ Austrian. | Họ là người Áo. | are | is; am | we/you/they → are.
What ___ your name? | Bạn tên gì? | is | are; am | What is = What’s.
___ morning! | Chào buổi sáng! | Good | Nice; Fine | Good morning.
My ___ is Lan. | Tên tôi là Lan. | name | surname; country | name = tên.
Nice to ___ you. | Rất vui được gặp bạn. | meet | see; know | Câu cố định: Nice to meet you.
I’m fine, ___ . | Tôi khỏe, cảm ơn. | thanks | sorry; please | thanks = cảm ơn (thân mật).
We ___ from Hanoi. | Chúng tôi đến từ Hà Nội. | are | is; am | we → are.
It ___ a nice day. | Hôm nay là một ngày đẹp. | is | are; am | it → is.

# medium
___ you from Austria? | Bạn đến từ Áo à? | Are | Is; Do | Câu hỏi với „to be“: đảo Are lên đầu.
Are you Czech? – No, I ___ . | Bạn là người Séc à? – Không. | ’m not | don’t; isn’t | Trả lời ngắn phủ định: No, I’m not.
He ___ a teacher. He’s a hairdresser. | Anh ấy không phải giáo viên, anh ấy là thợ làm tóc. | isn’t | aren’t; not | he → isn’t.
Is she Vietnamese? – Yes, she ___ . | Cô ấy người Việt à? – Vâng. | is | ’s; does | Trả lời ngắn khẳng định không rút gọn: Yes, she is.
Where ___ they from? | Họ đến từ đâu? | are | is; do | they → are.
I’m from Vietnam. I’m ___ . | Tôi đến từ Việt Nam. Tôi là người Việt. | Vietnamese | Vietnam; vietnamese | Quốc tịch viết hoa: Vietnamese.
This is Tom. ___ is my colleague. | Đây là Tom. Anh ấy là đồng nghiệp của tôi. | He | She; It | Tom là nam → He.
Hi, Anna! How ___ you? | Chào Anna! Bạn khỏe không? | are | is; do | How are you?
We ___ not at home. | Chúng tôi không ở nhà. | are | is; am | we are not = we aren’t.
___ name is Peter. | Tên anh ấy là Peter. | His | He; Her | Tính từ sở hữu: his (của anh ấy), her (của cô ấy).

# hard
Choose the correct sentence. | Chọn câu đúng. | She isn’t at work today. | She not is at work today.; She aren’t at work today. | Phủ định: is + not → isn’t.
Choose the correct question. | Chọn câu hỏi đúng. | Where are you from? | Where you are from?; Where do you from? | Từ để hỏi + are + chủ ngữ.
It’s 9 p.m. You meet a client. You say: | 9 giờ tối, bạn gặp khách. Bạn nói: | Good evening! | Good night!; Good morning! | Gặp buổi tối: Good evening. Good night chỉ khi chia tay.
A friend says “Thank you!”. You answer: | Bạn bè nói „Cảm ơn!“. Bạn đáp: | You’re welcome. | Thank you.; Sorry. | You’re welcome = Không có gì.
“Nice to meet you.” – Answer: | „Rất vui được gặp bạn.“ – Đáp: | Nice to meet you, too. | Yes, I am.; I’m fine. | Đáp lại: Nice to meet you, too.
You didn’t understand. You say: | Bạn không hiểu. Bạn nói: | Sorry, can you repeat that? | Sorry, I am understand.; Yes, I understand. | Xin nhắc lại lịch sự.
Lan and I ___ friends. | Lan và tôi là bạn. | are | am; is | Lan and I = we → are.
My sister ___ 25 years old. | Chị tôi 25 tuổi. | is | has; have | Tuổi trong tiếng Anh dùng „to be“, không dùng „have“.
I ___ 40. | Tôi 40 tuổi. | ’m | have; ’ve | I’m 40 (years old).
Choose the polite question. | Chọn câu hỏi lịch sự. | Could you speak slowly, please? | Speak slowly!; You speak slowly? | Could you … please? = lịch sự.

# listen
Hi, I’m Anna. I’m from Austria. | Where is Anna from? | Anna đến từ đâu? | Austria | Australia; Vietnam | „I’m from Austria“ = Áo. | Chào, tôi là Anna. Tôi đến từ Áo.
My name is Minh. I’m a hairdresser. | What is Minh’s job? | Minh làm nghề gì? | hairdresser | teacher; doctor | hairdresser = thợ làm tóc. | Tên tôi là Minh. Tôi là thợ làm tóc.
Good evening. Nice to meet you. | When does the person speak? | Người này nói lúc nào? | in the evening | in the morning; at night before bed | Good evening = buổi tối khi gặp. | Chào buổi tối. Rất vui được gặp bạn.
This is my friend Peter. He’s Czech. | What nationality is Peter? | Peter quốc tịch gì? | Czech | Austrian; German | He’s Czech = người Séc. | Đây là bạn tôi, Peter. Anh ấy là người Séc.
I’m not from Vienna. I’m from Linz. | Where is the person from? | Người này đến từ đâu? | Linz | Vienna; Prague | „not from Vienna“ → từ Linz. | Tôi không đến từ Vienna. Tôi đến từ Linz.
How are you? – I’m fine, thanks. | Is the person OK? | Người này có khỏe không? | yes | no; we don’t know | I’m fine = tôi khỏe. | Bạn khỏe không? – Tôi khỏe, cảm ơn.

# table: Động từ „to be“
Ngôi | Khẳng định | Phủ định | Câu hỏi
I | I am (I’m) | I’m not | Am I?
you | you are (you’re) | you aren’t | Are you?
he / she / it | he is (he’s) | he isn’t | Is he?
we / they | we are (we’re) | we aren’t | Are we?

# dialog: Gặp khách mới ở tiệm
Anna: Hello! I’m Anna. | Xin chào! Tôi là Anna.
Lan: Hi, Anna. My name is Lan. Nice to meet you. | Chào Anna. Tôi tên là Lan. Rất vui được gặp chị.
Anna: Nice to meet you, too. Where are you from? | Tôi cũng rất vui. Chị đến từ đâu?
Lan: I’m from Vietnam. And you? | Tôi đến từ Việt Nam. Còn chị?
Anna: I’m from Austria, from Linz. | Tôi đến từ Áo, từ Linz.

# read: My new colleague
Hello, my name is Tom. I’m 32 years old and I’m from England. I’m a hairdresser. My colleague is Lan. She’s from Vietnam and she’s very nice. We are at work every day.
# readvi
Xin chào, tôi tên là Tom. Tôi 32 tuổi và đến từ Anh. Tôi là thợ làm tóc. Đồng nghiệp của tôi là Lan. Cô ấy đến từ Việt Nam và rất dễ mến. Chúng tôi đi làm mỗi ngày.
# rq
Where is Tom from? | Tom đến từ đâu? | England | Vietnam; Austria | „I’m from England“.
How old is Tom? | Tom bao nhiêu tuổi? | 32 | 23; 42 | „I’m 32 years old“.
Who is Lan? | Lan là ai? | Tom’s colleague | Tom’s sister; Tom’s teacher | „My colleague is Lan“.
What is Tom’s job? | Tom làm nghề gì? | hairdresser | teacher; doctor | „I’m a hairdresser“.
`)

const numbers = adultLesson({
  id: 'ena1-numbers', cefr: 'A1', lang: 'en', icon: '🔢', title: { cs: 'Numbers, time and days', vi: 'Số đếm, giờ giấc, ngày trong tuần' },
  theory: [
    { cs: 'one, two, three … ten, eleven, twelve, thirteen … twenty', vi: '13–19 tận cùng -teen (thirteen, fifteen). Chục: twenty, thirty, forty (không có u), fifty.' },
    { cs: 'thirteen ≠ thirty · fifteen ≠ fifty', vi: 'Dễ nghe nhầm! -teen nhấn ở cuối (thir-TEEN), -ty nhấn ở đầu (THIR-ty).' },
    { cs: 'What time is it? – It’s ten o’clock. / It’s half past three.', vi: 'Giờ đúng: o’clock. Rưỡi: half past. 15 phút: quarter past (quá), quarter to (kém).' },
    { cs: 'at 9 o’clock · on Monday · in the morning', vi: 'Giới từ thời gian: at + giờ, on + thứ/ngày, in + buổi (in the morning/afternoon/evening), nhưng at night.' },
    { cs: 'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday', vi: 'Thứ trong tuần luôn viết hoa. Cuối tuần: the weekend.' },
    { cs: 'My phone number is 0 7 3 2 … (oh seven three two)', vi: 'Đọc số điện thoại từng chữ số; số 0 thường đọc là „oh“.' },
  ],
  phrases: [
    { cs: 'What time is it, please?', vi: 'Làm ơn cho hỏi mấy giờ rồi?' },
    { cs: 'The salon is open from Monday to Saturday.', vi: 'Tiệm mở cửa từ thứ Hai đến thứ Bảy.' },
    { cs: 'Your appointment is on Friday at half past two.', vi: 'Lịch hẹn của chị vào thứ Sáu lúc hai giờ rưỡi.' },
    { cs: 'How much is it? – It’s thirty-five euros.', vi: 'Bao nhiêu tiền? – 35 euro.' },
    { cs: 'What’s your phone number?', vi: 'Số điện thoại của bạn là gì?' },
  ],
  remember: { cs: 'at 3 o’clock · on Monday · in the morning · at night', vi: 'at + giờ, on + ngày, in + buổi.' },
  tip: 'Luyện nghe số: bật 🔊 câu nghe nhiều lần, đặc biệt cặp 13/30, 15/50, 18/80.',
  mistakes: ['„in Monday“ → đúng: „on Monday“.', '„fourty“ → đúng: „forty“.', '„It’s 3 hours“ khi nói giờ → đúng: „It’s 3 o’clock“.'],
}, `
# words
one | một | 1️⃣
two | hai | 2️⃣
three | ba | 3️⃣
twelve | mười hai
fifteen | mười lăm
fifty | năm mươi
forty | bốn mươi
hundred | trăm | 💯
clock | đồng hồ | 🕐
hour | giờ (60 phút) | ⏳
minute | phút
Monday | thứ Hai
Wednesday | thứ Tư
Friday | thứ Sáu
Sunday | Chủ nhật
weekend | cuối tuần | 🏖️
today | hôm nay | 📅
tomorrow | ngày mai
half past | rưỡi (giờ)
quarter to | kém mười lăm

# easy
It’s three ___ . | Bây giờ là ba giờ đúng. | o’clock | hours; time | Giờ đúng: o’clock.
I work ___ Monday to Friday. | Tôi làm từ thứ Hai đến thứ Sáu. | from | at; in | from … to … = từ … đến …
See you ___ Monday! | Hẹn gặp thứ Hai! | on | in; at | on + thứ.
The meeting is ___ 10 o’clock. | Cuộc họp lúc 10 giờ. | at | on; in | at + giờ.
I get up early ___ the morning. | Tôi dậy sớm vào buổi sáng. | in | on; at | in the morning.
5 + 5 = ___ | 5 + 5 = ? | ten | twelve; eleven | ten = 10.
20 = ___ | 20 = ? | twenty | twelve; two | twenty = 20.
The day after Monday is ___ . | Ngày sau thứ Hai là? | Tuesday | Thursday; Sunday | Monday → Tuesday.
Saturday and Sunday are the ___ . | Thứ Bảy và Chủ nhật là ? | weekend | week; month | weekend = cuối tuần.
There are sixty ___ in an hour. | Một giờ có 60 ? | minutes | hours; days | 60 minutes = 1 hour.

# medium
3:30 = It’s ___ . | 3:30 = ? | half past three | half three past; three half | Rưỡi: half past + giờ.
2:15 = It’s ___ . | 2:15 = ? | quarter past two | quarter to two; two quarter | quá 15 phút: quarter past.
6:45 = It’s ___ . | 6:45 = ? | quarter to seven | quarter past six; half past six | kém 15: quarter to + giờ sau.
I sleep ___ night. | Tôi ngủ vào ban đêm. | at | in; on | Ngoại lệ: at night.
40 = ___ | 40 = ? | forty | fourty; fourteen | forty không có u.
15 = ___ | 15 = ? | fifteen | fifty; five | -teen = 13–19.
What time ___ it? | Mấy giờ rồi? | is | are; does | What time is it?
The shop opens ___ 8 a.m. | Cửa hàng mở lúc 8 giờ sáng. | at | in; on | at + giờ.
My birthday is ___ May. | Sinh nhật tôi vào tháng Năm. | in | on; at | in + tháng.
Today is Friday, so tomorrow is ___ . | Hôm nay thứ Sáu nên mai là? | Saturday | Thursday; Sunday | Friday → Saturday.

# hard
The haircut is €35. You say: | Cắt tóc 35 €. Bạn nói: | It’s thirty-five euros. | It’s thirteen-five euros.; It’s fifty-three euros. | 35 = thirty-five, có gạch nối.
Choose the correct sentence. | Chọn câu đúng. | The salon is closed on Sunday. | The salon is closed in Sunday.; The salon is closed at Sunday. | on + thứ.
9:50 = It’s ___ . | 9:50 = ? | ten to ten | ten past nine; ten to nine | kém 10 phút → ten to + giờ sau.
How do you say 0 in a phone number? | Số 0 trong số điện thoại đọc là? | oh | zero zero; null | Thường đọc „oh“.
Choose the correct question. | Chọn câu hỏi đúng. | What time does the salon open? | What time the salon opens?; What time is the salon open at? | Câu hỏi thì hiện tại đơn: does + V.
Your appointment is ___ Friday ___ 2 p.m. | Lịch hẹn vào thứ Sáu lúc 2 giờ chiều. | on / at | at / on; in / at | on + thứ, at + giờ.
p.m. means … | „p.m.“ nghĩa là … | after 12 noon | before 12 noon; at night only | a.m. = sáng, p.m. = sau 12 giờ trưa.
13 or 30? “thir-TEEN” is … | „thir-TEEN“ là … | 13 | 30; 3 | Nhấn cuối = -teen = 13.
The day before Wednesday is ___ . | Ngày trước thứ Tư là? | Tuesday | Thursday; Monday | Tuesday → Wednesday.
I’m free ___ the weekend. | Tôi rảnh vào cuối tuần. | at | in; to | Anh-Anh: at the weekend (Anh-Mỹ: on the weekend).

# listen
The salon opens at nine o’clock. | When does the salon open? | Tiệm mở cửa lúc mấy giờ? | 9:00 | 5:00; 10:00 | nine = 9. | Tiệm mở cửa lúc chín giờ.
It’s half past four. | What time is it? | Mấy giờ rồi? | 4:30 | 3:30; 4:15 | half past four = 4:30. | Bây giờ là bốn giờ rưỡi.
Your appointment is on Thursday. | What day is the appointment? | Lịch hẹn vào thứ mấy? | Thursday | Tuesday; Friday | Thursday = thứ Năm. | Lịch hẹn của bạn vào thứ Năm.
That’s fifteen euros, please. | How much is it? | Bao nhiêu tiền? | €15 | €50; €5 | fifteen = 15 (không phải fifty). | Của bạn mười lăm euro.
My number is oh seven three two, five seven eight. | What is the number? | Số điện thoại là? | 0732 578 | 0723 587; 0732 587 | Nghe từng chữ số. | Số của tôi là 0732 578.
We are closed on Sunday. | When is the shop closed? | Cửa hàng đóng cửa khi nào? | Sunday | Saturday; Monday | closed on Sunday. | Chúng tôi đóng cửa vào Chủ nhật.

# table: Nói giờ trong tiếng Anh
Giờ | Cách nói | Nghĩa
7:00 | seven o’clock | bảy giờ đúng
7:15 | quarter past seven | bảy giờ mười lăm
7:30 | half past seven | bảy giờ rưỡi
7:45 | quarter to eight | tám giờ kém mười lăm
7:10 | ten past seven | bảy giờ mười

# dialog: Đặt lịch qua điện thoại
Client: Hello, I’d like an appointment, please. | Xin chào, tôi muốn đặt lịch.
Lan: Of course. Is Friday OK? | Vâng. Thứ Sáu được không ạ?
Client: Yes, Friday is fine. What time? | Thứ Sáu được. Mấy giờ?
Lan: At half past two. | Lúc hai giờ rưỡi.
Client: Great. How much is a haircut? | Tuyệt. Cắt tóc bao nhiêu tiền?
Lan: It’s thirty euros. | 30 euro ạ.

# read: Opening hours
Cindy Salon is open from Monday to Friday from 9 a.m. to 6 p.m. On Saturday it is open from 8 a.m. to 12 noon. On Sunday the salon is closed. Please book your appointment by phone.
# readvi
Cindy Salon mở cửa từ thứ Hai đến thứ Sáu, từ 9 giờ sáng đến 6 giờ chiều. Thứ Bảy mở từ 8 giờ sáng đến 12 giờ trưa. Chủ nhật tiệm đóng cửa. Vui lòng đặt lịch qua điện thoại.
# rq
When is the salon closed? | Khi nào tiệm đóng cửa? | on Sunday | on Saturday; on Monday | „On Sunday the salon is closed.“
What time does it close on Wednesday? | Thứ Tư mấy giờ đóng cửa? | 6 p.m. | 12 noon; 8 a.m. | Thứ Hai – thứ Sáu đến 6 p.m.
What time does it open on Saturday? | Thứ Bảy mấy giờ mở cửa? | 8 a.m. | 9 a.m.; 12 noon | „On Saturday … from 8 a.m.“
How can you book? | Đặt lịch bằng cách nào? | by phone | online only; by letter | „book … by phone“.
`)

const family = adultLesson({
  id: 'ena1-family', cefr: 'A1', lang: 'en', icon: '👨‍👩‍👧', title: { cs: 'My family – have got, my / your', vi: 'Gia đình – „have / has got“, tính từ sở hữu' },
  theory: [
    { cs: 'I have got (I’ve got) two children. · She has got (she’s got) a son.', vi: '„Có“ (sở hữu): have got / has got (Anh-Anh). Cũng nói được: I have two children. He/she/it → has.' },
    { cs: 'I haven’t got a car. · Have you got any brothers?', vi: 'Phủ định: haven’t / hasn’t got. Câu hỏi: Have you got …? – Yes, I have. / No, I haven’t.' },
    { cs: 'my · your · his · her · our · their', vi: 'Tính từ sở hữu đứng trước danh từ: my son (con trai tôi), her husband (chồng cô ấy), their children (con họ).' },
    { cs: 'Lan’s husband · my parents’ house', vi: '„’s“ = của: Lan’s husband = chồng của Lan. Số nhiều có s rồi thì chỉ thêm ’: my parents’ house.' },
    { cs: 'one child – two children · one man – two men', vi: 'Số nhiều bất quy tắc: child → children, man → men, woman → women, person → people.' },
  ],
  phrases: [
    { cs: 'I’ve got three children: two sons and a daughter.', vi: 'Tôi có ba con: hai con trai và một con gái.' },
    { cs: 'My wife works in a salon.', vi: 'Vợ tôi làm ở tiệm làm tóc.' },
    { cs: 'My parents live with us.', vi: 'Bố mẹ tôi sống cùng chúng tôi.' },
    { cs: 'How old is your daughter? – She’s eight.', vi: 'Con gái bạn mấy tuổi? – Cháu tám tuổi.' },
  ],
  remember: { cs: 'I / you / we / they have got · he / she / it has got', vi: 'Ngôi thứ ba số ít dùng has.' },
  tip: 'Vẽ cây gia đình của bạn và nói to: This is my mother. Her name is …',
  mistakes: ['„She have got“ → đúng: „She has got“.', 'Nhầm his/her: với phụ nữ dùng „her“: „Anna and her husband“.', '„childs“ → đúng: „children“.'],
}, `
# words
mother | mẹ | 👩
father | bố | 👨
parents | bố mẹ
son | con trai | 👦
daughter | con gái | 👧
children | các con / trẻ em
brother | anh / em trai
sister | chị / em gái
husband | chồng
wife | vợ
grandmother | bà | 👵
grandfather | ông | 👴
baby | em bé | 👶
married | đã kết hôn | 💍
single | độc thân
family | gia đình | 👨‍👩‍👧
young | trẻ
old | già / cũ
uncle | chú / bác / cậu
aunt | cô / dì / bác gái

# easy
I ___ got two sons. | Tôi có hai con trai. | have | has; am | I → have got.
She ___ got a daughter. | Cô ấy có một con gái. | has | have; is | she → has got.
This is ___ husband, Minh. | Đây là chồng tôi, Minh. | my | I; me | my = của tôi.
My father’s mother is my ___ . | Mẹ của bố tôi là ? | grandmother | aunt; sister | grandmother = bà.
My mother’s brother is my ___ . | Anh/em trai của mẹ tôi là ? | uncle | aunt; cousin | uncle = cậu.
Anna has got a husband. She is ___ . | Anna có chồng. Cô ấy … | married | single; young | married = đã kết hôn.
one child – two ___ | một đứa trẻ – hai đứa trẻ | children | childs; childrens | Số nhiều bất quy tắc.
They love ___ children. | Họ yêu con của họ. | their | they; them | their = của họ.
He is my mother’s husband. He is my ___ . | Ông ấy là chồng của mẹ tôi. | father | brother; son | father = bố.
My sister ___ 20 years old. | Em gái tôi 20 tuổi. | is | has; have | Tuổi dùng „to be“.

# medium
___ you got any brothers? | Bạn có anh/em trai không? | Have | Has; Do | Câu hỏi: Have you got …?
Has she got a car? – No, she ___ . | Cô ấy có xe không? – Không. | hasn’t | haven’t; isn’t | she → hasn’t.
Peter and ___ wife live in Vienna. | Peter và vợ anh ấy sống ở Vienna. | his | her; their | Peter là nam → his.
Anna and ___ son are here. | Anna và con trai chị ấy ở đây. | her | his; she | Anna là nữ → her.
This is ___ car. (Lan) | Đây là xe của Lan. | Lan’s | Lans; Lan | ’s = của.
We ___ got a dog. | Chúng tôi không có chó. | haven’t | hasn’t; don’t | we → haven’t got.
one woman – two ___ | một phụ nữ – hai phụ nữ | women | womans; womens | woman → women.
How old ___ your children? | Các con bạn mấy tuổi? | are | is; have | children (số nhiều) → are.
My brother’s son is my ___ . | Con trai của anh tôi là ? | nephew | niece; cousin | nephew = cháu trai; niece = cháu gái.
___ is your daughter’s name? | Con gái bạn tên gì? | What | Who; How | What is … name?

# hard
Choose the correct sentence. | Chọn câu đúng. | My husband has got a brother. | My husband have got a brother.; My husband has a got brother. | he → has got + danh từ.
Choose the correct sentence. | Chọn câu đúng. | They’ve got three children. | They’s got three children.; They have three childs. | they’ve = they have.
The house of my parents = my ___ house | Nhà của bố mẹ tôi | parents’ | parent’s; parents’s | Số nhiều tận cùng s → chỉ thêm ’.
“Have you got children?” – Answer: | „Bạn có con không?“ – Trả lời: | Yes, I have. | Yes, I’ve.; Yes, I got. | Trả lời ngắn: Yes, I have.
Mr and Mrs Novak and ___ children | ông bà Novak và các con của họ | their | there; they’re | their = của họ; there = ở đó.
My aunt’s children are my ___ . | Con của cô/dì tôi là ? | cousins | nephews; uncles | cousin = anh chị em họ.
I am ___ . I haven’t got a husband or wife. | Tôi … Tôi không có vợ/chồng. | single | married; old | single = độc thân.
Who is “grandson”? | „grandson“ là ai? | your son’s or daughter’s son | your brother’s son; your father’s brother | grandson = cháu nội/ngoại trai.
Our ___ are very old. They are 80 and 82. | Ông bà chúng tôi đã già, 80 và 82 tuổi. | grandparents | grandchildren; parents-in-law | grandparents = ông bà.
Choose the correct question. | Chọn câu hỏi đúng. | Has your wife got a job? | Have your wife got a job?; Your wife has got a job? | your wife = she → Has.

# listen
I’ve got two children, a son and a daughter. | How many children has the person got? | Người này có mấy con? | two | three; one | two = 2. | Tôi có hai con, một trai một gái.
My daughter is eight and my son is five. | How old is the son? | Con trai mấy tuổi? | five | eight; nine | son is five. | Con gái tôi tám tuổi, con trai năm tuổi.
My wife is Vietnamese. She’s a nail designer. | What is the wife’s job? | Vợ làm nghề gì? | nail designer | hairdresser; teacher | nail designer = thợ làm móng. | Vợ tôi là người Việt. Cô ấy làm móng.
I’m not married. I’m single. | Is the person married? | Người này đã kết hôn chưa? | no | yes; we don’t know | I’m single = độc thân. | Tôi chưa kết hôn. Tôi độc thân.
My parents live in Hanoi. | Where do the parents live? | Bố mẹ sống ở đâu? | in Hanoi | in Vienna; with the speaker | live in Hanoi. | Bố mẹ tôi sống ở Hà Nội.
Has your husband got a brother? – No, he hasn’t. | Has the husband got a brother? | Người chồng có anh/em trai không? | no | yes; two | No, he hasn’t. | Chồng bạn có anh em trai không? – Không.

# table: Tính từ sở hữu
Đại từ | Sở hữu | Ví dụ
I | my | my son – con trai tôi
you | your | your wife – vợ bạn
he | his | his car – xe anh ấy
she | her | her husband – chồng cô ấy
we | our | our house – nhà chúng tôi
they | their | their children – con họ

# dialog: Nói chuyện với khách về gia đình
Client: Have you got children, Lan? | Lan có con chưa?
Lan: Yes, I have. I’ve got three. | Có ạ, em có ba đứa.
Client: Oh, how old are they? | Ồ, các cháu mấy tuổi?
Lan: My son is twelve and my daughters are eight and six. | Con trai em 12, hai con gái 8 và 6 tuổi.
Client: That’s a big family! | Gia đình đông quá!

# read: Minh’s family
Minh is 38. He lives in Vyšší Brod with his wife Lan and their three children. His parents live with them, too. Minh’s sister lives in Spain. She has got a salon there. Minh’s children go to a Czech school.
# readvi
Minh 38 tuổi. Anh sống ở Vyšší Brod với vợ là Lan và ba đứa con. Bố mẹ anh cũng sống cùng. Chị gái của Minh sống ở Tây Ban Nha, chị có một tiệm làm tóc ở đó. Các con của Minh học trường Séc.
# rq
How many people live in Minh’s house? | Nhà Minh có mấy người? | seven | five; six | Minh, Lan, 3 con, bố mẹ = 7.
Where does Minh’s sister live? | Chị gái Minh sống ở đâu? | in Spain | in Vietnam; in Vyšší Brod | „lives in Spain“.
What has his sister got? | Chị gái anh ấy có gì? | a salon | three children; a school | „She has got a salon there“.
Who is Lan? | Lan là ai? | Minh’s wife | Minh’s sister; Minh’s mother | „his wife Lan“.
`)

const daily = adultLesson({
  id: 'ena1-daily', cefr: 'A1', lang: 'en', icon: '⏰', title: { cs: 'My day – present simple', vi: 'Một ngày của tôi – thì hiện tại đơn' },
  theory: [
    { cs: 'I work · she works · he watches · it goes', vi: 'Hiện tại đơn = thói quen, việc lặp lại. He/she/it thêm -s (works), sau -ch/-sh/-o thêm -es (watches, goes), phụ âm + y → -ies (studies).' },
    { cs: 'I don’t work on Sunday. · She doesn’t drive.', vi: 'Phủ định: don’t + động từ nguyên mẫu; he/she/it → doesn’t + nguyên mẫu (không thêm -s nữa).' },
    { cs: 'Do you work here? – Yes, I do. · Does she cook? – No, she doesn’t.', vi: 'Câu hỏi: Do/Does + chủ ngữ + nguyên mẫu. Does đã „mang“ -s nên động từ không thêm -s.' },
    { cs: 'always · usually · often · sometimes · never', vi: 'Trạng từ tần suất đứng trước động từ thường (I always get up at 6) nhưng sau „to be“ (She is never late).' },
    { cs: 'get up · have breakfast · go to work · come home · go to bed', vi: 'Cụm từ hằng ngày: have breakfast/lunch/dinner (ăn sáng/trưa/tối), go to work, go to bed.' },
  ],
  phrases: [
    { cs: 'I usually get up at six o’clock.', vi: 'Tôi thường dậy lúc 6 giờ.' },
    { cs: 'I start work at nine and finish at six.', vi: 'Tôi bắt đầu làm lúc 9 giờ và xong lúc 6 giờ.' },
    { cs: 'My husband takes the children to school.', vi: 'Chồng tôi đưa các con đi học.' },
    { cs: 'In the evening we cook dinner and watch TV.', vi: 'Buổi tối chúng tôi nấu cơm và xem TV.' },
  ],
  remember: { cs: 'He works. · He doesn’t work. · Does he work?', vi: '-s chỉ xuất hiện MỘT lần: hoặc ở động từ, hoặc ở does.' },
  tip: 'Kể to 5 câu về ngày của bạn, rồi kể lại về chồng/vợ (đổi sang he/she, nhớ -s).',
  mistakes: ['„She work“ → đúng: „She works“.', '„Does she works?“ → đúng: „Does she work?“.', '„I always am late“ → đúng: „I am always late“.'],
}, `
# words
get up | thức dậy | ⏰
breakfast | bữa sáng | 🥐
lunch | bữa trưa | 🍜
dinner | bữa tối | 🍽️
work | làm việc / công việc | 💼
start | bắt đầu
finish | kết thúc
cook | nấu ăn | 🍳
watch TV | xem tivi | 📺
go to bed | đi ngủ | 🛏️
shower | tắm vòi sen | 🚿
always | luôn luôn
usually | thường thường
sometimes | thỉnh thoảng
never | không bao giờ
early | sớm
late | muộn
every day | mỗi ngày
drive | lái xe | 🚗
take | mang / đưa

# easy
I ___ up at 6. | Tôi dậy lúc 6 giờ. | get | gets; getting | I → get.
She ___ in a salon. | Cô ấy làm ở tiệm làm tóc. | works | work; working | she → works.
He ___ TV in the evening. | Anh ấy xem tivi buổi tối. | watches | watchs; watch | -ch → -es.
We ___ dinner at 7. | Chúng tôi ăn tối lúc 7 giờ. | have | has; having | we → have.
I ___ work on Sunday. | Tôi không làm vào Chủ nhật. | don’t | doesn’t; not | I → don’t.
My son ___ to school by bus. | Con trai tôi đi học bằng xe buýt. | goes | go; gos | go → goes.
I ___ get up late. I always get up early. | Tôi không bao giờ dậy muộn. | never | always; usually | never = không bao giờ.
In the morning I have ___ . | Buổi sáng tôi ăn … | breakfast | dinner; lunch | breakfast = bữa sáng.
At night I go to ___ . | Buổi đêm tôi đi ngủ. | bed | home; work | go to bed.
They ___ in Linz. | Họ sống ở Linz. | live | lives; living | they → live.

# medium
___ you work on Saturday? | Bạn có làm thứ Bảy không? | Do | Does; Are | you → Do.
___ your wife drive? | Vợ bạn có lái xe không? | Does | Do; Is | your wife = she → Does.
She doesn’t ___ meat. | Cô ấy không ăn thịt. | eat | eats; eating | Sau doesn’t: nguyên mẫu.
Does he work here? – Yes, he ___ . | Anh ấy làm ở đây à? – Vâng. | does | do; is | Trả lời ngắn: Yes, he does.
My daughter ___ English at school. | Con gái tôi học tiếng Anh ở trường. | studies | studys; study | phụ âm + y → ies.
I am ___ tired after work. | Tôi luôn mệt sau giờ làm. | always | never always; always am | Trạng từ tần suất đứng SAU „to be“.
She ___ coffee in the morning. | Buổi sáng cô ấy uống cà phê. | drinks | drink; drinking | she → drinks.
What time ___ the shop close? | Cửa hàng đóng cửa lúc mấy giờ? | does | do; is | the shop = it → does.
My husband ___ the children to school. | Chồng tôi đưa các con đi học. | takes | take; taking | he → takes.
We ___ watch TV. We don’t have a TV. | Chúng tôi không xem tivi. | don’t | doesn’t; aren’t | we → don’t.

# hard
Choose the correct sentence. | Chọn câu đúng. | She usually finishes work at 6. | She finishes usually work at 6.; She usually finish work at 6. | Trạng từ trước động từ; she → finishes.
Choose the correct question. | Chọn câu hỏi đúng. | Where does your sister live? | Where does your sister lives?; Where your sister lives? | Does + nguyên mẫu.
Choose the correct sentence. | Chọn câu đúng. | He doesn’t like coffee. | He don’t like coffee.; He doesn’t likes coffee. | he → doesn’t + nguyên mẫu.
How often do you cook? – ___ | Bạn nấu ăn thường xuyên không? | Every day. | At six.; In the kitchen. | How often = bao lâu một lần.
Choose the correct sentence. | Chọn câu đúng. | I’m never late. | I never am late.; I’m late never. | never sau „to be“.
My children ___ TV, they play outside. | Các con tôi không xem tivi, chúng chơi ngoài trời. | don’t watch | doesn’t watch; not watch | children = they → don’t.
“Does Lan speak German?” – “No, she ___ .” | „Lan nói tiếng Đức không?“ – „Không.“ | doesn’t | don’t; isn’t | she → doesn’t.
Choose the right verb form: he (fix) | Chọn dạng đúng: he (fix) | fixes | fixs; fix | -x → -es.
I go to work ___ car. | Tôi đi làm bằng ô tô. | by | with; in | by car / by bus / by train.
She ___ at home in the morning. | Buổi sáng cô ấy không có ở nhà. | isn’t | doesn’t; don’t | „ở nhà“ dùng „to be“: She isn’t at home.

# listen
I get up at half past six and have breakfast. | What time does the person get up? | Người này dậy lúc mấy giờ? | 6:30 | 6:00; 7:30 | half past six = 6:30. | Tôi dậy lúc 6 rưỡi và ăn sáng.
My husband drives the children to school. | Who takes the children to school? | Ai đưa con đi học? | the husband | the wife; the grandmother | My husband drives … | Chồng tôi lái xe đưa các con đến trường.
I don’t work on Monday. | When doesn’t the person work? | Người này không làm vào ngày nào? | Monday | Sunday; Friday | don’t work on Monday. | Tôi không làm vào thứ Hai.
She never drinks coffee, she drinks tea. | What does she drink? | Cô ấy uống gì? | tea | coffee; water | never coffee → tea. | Cô ấy không bao giờ uống cà phê, cô ấy uống trà.
We usually have dinner at seven. | When do they have dinner? | Họ ăn tối lúc mấy giờ? | at seven | at six; at eleven | usually … at seven. | Chúng tôi thường ăn tối lúc 7 giờ.
After work I sometimes go to the gym. | What does the person sometimes do? | Thỉnh thoảng người này làm gì? | goes to the gym | goes to bed; cooks dinner | sometimes go to the gym. | Sau giờ làm tôi thỉnh thoảng đi tập gym.

# table: Thì hiện tại đơn
| Khẳng định | Phủ định | Câu hỏi
I / you / we / they | I work | I don’t work | Do you work?
he / she / it | she works | she doesn’t work | Does she work?
Trả lời ngắn | Yes, I do. / Yes, she does. | No, I don’t. / No, she doesn’t. | –

# dialog: Hỏi về một ngày làm việc
Tom: What time do you start work? | Mấy giờ chị bắt đầu làm?
Lan: I usually start at nine. | Tôi thường bắt đầu lúc chín giờ.
Tom: And when do you finish? | Còn mấy giờ xong?
Lan: At six. On Saturday I finish at twelve. | Sáu giờ. Thứ Bảy tôi xong lúc mười hai giờ.
Tom: Do you work on Sunday? | Chủ nhật chị có làm không?
Lan: No, I don’t. Sunday is for my family. | Không. Chủ nhật dành cho gia đình.

# read: Lan’s day
Lan gets up at six. She makes breakfast for her children and her husband takes them to school. Lan starts work at nine. She has lunch at one, usually a sandwich. She finishes at six and cooks dinner. She never watches TV – she reads in bed.
# readvi
Lan dậy lúc sáu giờ. Cô làm bữa sáng cho các con và chồng cô đưa chúng đi học. Lan bắt đầu làm lúc chín giờ. Cô ăn trưa lúc một giờ, thường là một chiếc bánh mì kẹp. Cô xong việc lúc sáu giờ và nấu bữa tối. Cô không bao giờ xem tivi – cô đọc sách trên giường.
# rq
Who takes the children to school? | Ai đưa con đi học? | Lan’s husband | Lan; the grandmother | „her husband takes them to school“.
What does Lan usually have for lunch? | Lan thường ăn trưa món gì? | a sandwich | soup; nothing | „usually a sandwich“.
What does Lan do in bed? | Lan làm gì trên giường? | She reads. | She watches TV.; She works. | „she reads in bed“.
When does Lan finish work? | Lan xong việc lúc mấy giờ? | at six | at one; at nine | „She finishes at six“.
`)

const shop = adultLesson({
  id: 'ena1-shop', cefr: 'A1', lang: 'en', icon: '🛒', title: { cs: 'Shopping and food – can, would like, some / any', vi: 'Mua sắm, đồ ăn – can, would like, some / any' },
  theory: [
    { cs: 'I’d like a coffee, please. · Would you like some tea?', vi: '„I’d like“ (= I would like) là cách xin/đặt món lịch sự, tốt hơn „I want“. Mời: Would you like …?' },
    { cs: 'Can I have the bill, please? · Can I pay by card?', vi: 'Can I …? = Tôi có thể …? Dùng khi xin, hỏi phép ở cửa hàng, nhà hàng.' },
    { cs: 'How much is it? · How much are they?', vi: 'Hỏi giá: How much is + số ít; How much are + số nhiều.' },
    { cs: 'some milk · some apples · any bread? · not any eggs', vi: 'some trong câu khẳng định, any trong câu hỏi và phủ định. Danh từ không đếm được (milk, bread, water) không có số nhiều.' },
    { cs: 'a bottle of water · a kilo of apples · a packet of rice', vi: 'Đơn vị: a bottle of (chai), a kilo of, a packet of (gói), a piece of (miếng), a cup of (tách).' },
  ],
  phrases: [
    { cs: 'Excuse me, where is the bread?', vi: 'Xin lỗi, bánh mì ở đâu ạ?' },
    { cs: 'I’d like a kilo of tomatoes, please.', vi: 'Cho tôi một ký cà chua.' },
    { cs: 'Can I pay by card?', vi: 'Tôi trả bằng thẻ được không?' },
    { cs: 'That’s all, thank you.', vi: 'Vậy thôi, cảm ơn.' },
    { cs: 'Would you like a bag?', vi: 'Bạn có cần túi không?' },
  ],
  remember: { cs: 'some → khẳng định · any → câu hỏi / phủ định', vi: 'I’ve got some eggs. / Have you got any eggs? / I haven’t got any eggs.' },
  tip: 'Lần tới đi siêu thị, nhẩm bằng tiếng Anh tên 10 món bạn mua.',
  mistakes: ['„I want a coffee“ với người phục vụ nghe hơi cộc → „I’d like a coffee, please“.', '„breads, waters“ → không đếm được, không thêm -s.', '„How much it costs?“ → đúng: „How much does it cost?“ hoặc „How much is it?“.'],
}, `
# words
bread | bánh mì | 🍞
milk | sữa | 🥛
egg | trứng | 🥚
apple | táo | 🍎
water | nước | 💧
meat | thịt | 🥩
fish | cá | 🐟
rice | gạo / cơm | 🍚
vegetables | rau củ | 🥦
cheese | phô mai | 🧀
bottle | chai | 🍾
price | giá
cheap | rẻ
expensive | đắt | 💰
pay | trả tiền | 💳
cash | tiền mặt | 💵
bill | hóa đơn (nhà hàng) | 🧾
bag | túi | 🛍️
supermarket | siêu thị | 🏪
menu | thực đơn | 📋

# easy
I’d ___ a coffee, please. | Cho tôi một ly cà phê. | like | want; love | I’d like = tôi muốn (lịch sự).
How ___ is it? | Bao nhiêu tiền? | much | many; price | How much = bao nhiêu (tiền).
Can I pay ___ card? | Tôi trả bằng thẻ được không? | by | with; on | pay by card.
A ___ of water, please. | Cho một chai nước. | bottle | kilo; piece | a bottle of water.
I need some ___ for the cake. | Tôi cần trứng để làm bánh. | eggs | egg; an eggs | some + danh từ số nhiều.
It’s only €1. It’s ___ . | Chỉ 1 €. Rẻ. | cheap | expensive; big | cheap = rẻ.
It’s €500! It’s very ___ . | 500 €! Rất đắt. | expensive | cheap; small | expensive = đắt.
Can I have the ___ , please? | Cho tôi hóa đơn. | bill | menu; bag | bill = hóa đơn tính tiền.
I don’t eat ___ . I’m vegetarian. | Tôi không ăn thịt, tôi ăn chay. | meat | vegetables; rice | vegetarian = ăn chay.
Would you like ___ tea? | Bạn có muốn uống trà không? | some | any; a | Lời mời dùng some.

# medium
Have you got ___ milk? | Bạn có sữa không? | any | some; a | Câu hỏi thường dùng any.
We haven’t got ___ bread. | Nhà mình hết bánh mì. | any | some; a | Phủ định dùng any.
How much ___ the apples? | Táo bao nhiêu tiền? | are | is; does | apples số nhiều → are.
I’d like two ___ of rice. | Cho tôi hai gói gạo. | packets | packet; packs of | two packets of.
___ I help you? | Tôi giúp gì được ạ? | Can | Do; Am | Can I help you?
Would you like a bag? – No, ___ . | Bạn cần túi không? – Không, cảm ơn. | thank you | please; sorry | No, thank you.
I’d like ___ water, please. | Cho tôi ít nước. | some | a; many | water không đếm được → some water.
Do you pay by card or in ___ ? | Bạn trả thẻ hay tiền mặt? | cash | money; coins | in cash = tiền mặt.
Excuse me, where ___ the eggs? | Xin lỗi, trứng ở đâu? | are | is; do | eggs số nhiều → are.
A ___ of cake, please. | Cho một miếng bánh. | piece | bottle; kilo | a piece of cake.

# hard
Choose the polite sentence in a café. | Chọn câu lịch sự trong quán cà phê. | Could I have a tea, please? | Give me tea.; I want tea now. | Could I have … please? rất lịch sự.
Choose the correct sentence. | Chọn câu đúng. | How much does it cost? | How much it costs?; How much is it cost? | Câu hỏi: does + nguyên mẫu.
Choose the correct sentence. | Chọn câu đúng. | There isn’t any milk in the fridge. | There isn’t some milk in the fridge.; There aren’t any milk in the fridge. | milk số ít, phủ định → isn’t any.
Choose the correct sentence. | Chọn câu đúng. | I’d like some information, please. | I’d like an information, please.; I’d like some informations, please. | information không đếm được.
The shop assistant asks: “Anything else?” You answer: | Nhân viên hỏi „Còn gì nữa không?“ Bạn đáp: | No, that’s all, thanks. | Yes, that’s all.; No, anything. | That’s all = vậy thôi.
“Can I have the bill?” means: | „Can I have the bill?“ nghĩa là: | You want to pay. | You want the menu.; You want a bag. | bill = hóa đơn.
How ___ apples do you want? | Bạn muốn mấy quả táo? | many | much; lot | many + danh từ đếm được.
How ___ water do you drink? | Bạn uống bao nhiêu nước? | much | many; lot | much + không đếm được.
Choose the correct sentence. | Chọn câu đúng. | Would you like something to drink? | Do you like something to drink now?; Would you something drink? | Would you like … = mời.
€2.50 = | 2,50 € đọc là | two euros fifty | two fifty euro cents; two point fifty euros | Tiền: two euros fifty.

# listen
I’d like a kilo of apples and some bananas. | What does the customer buy? | Khách mua gì? | apples and bananas | apples and tomatoes; only bananas | apples + bananas. | Cho tôi một ký táo và ít chuối.
That’s twelve euros fifty. | How much is it? | Bao nhiêu tiền? | €12.50 | €20.50; €12.15 | twelve euros fifty. | Của bạn 12 euro 50.
Sorry, we haven’t got any fish today. | What is there today? | Hôm nay có cá không? | no fish | fresh fish; a lot of fish | haven’t got any fish. | Xin lỗi, hôm nay chúng tôi hết cá.
Can I pay by card? – Yes, of course. | How does the customer pay? | Khách trả bằng gì? | by card | in cash; by phone | pay by card. | Tôi trả bằng thẻ được không? – Tất nhiên.
A coffee with milk and a piece of cake, please. | What does the person order? | Người này gọi gì? | coffee and cake | tea and cake; coffee and a sandwich | coffee with milk + cake. | Cho một cà phê sữa và một miếng bánh.
Would you like a bag? – No, thanks, I’ve got one. | Does the customer take a bag? | Khách có lấy túi không? | no | yes; two bags | No, thanks. | Bạn cần túi không? – Không, cảm ơn, tôi có rồi.

# table: some / any – much / many
| Đếm được (apples) | Không đếm được (milk)
Khẳng định | some apples | some milk
Câu hỏi | any apples? | any milk?
Phủ định | not any apples | not any milk
Bao nhiêu? | How many apples? | How much milk?

# dialog: Trong quán cà phê
Waiter: Hello, what would you like? | Xin chào, quý khách dùng gì?
Lan: I’d like a cappuccino, please. | Cho tôi một cappuccino.
Waiter: Anything to eat? | Có dùng đồ ăn không ạ?
Lan: Yes, a piece of apple cake. How much is it? | Có, một miếng bánh táo. Bao nhiêu tiền?
Waiter: That’s seven euros, please. | Tổng cộng 7 euro.
Lan: Can I pay by card? | Tôi trả thẻ được không?

# read: Shopping list
Hi Minh, please buy some bread, a bottle of milk, ten eggs and a kilo of tomatoes. We haven’t got any rice, so buy a big packet. Don’t buy meat – I’ve got some chicken. Thanks! Lan
# readvi
Chào Minh, anh mua giúp em bánh mì, một chai sữa, mười quả trứng và một ký cà chua. Nhà mình hết gạo nên mua một gói to. Đừng mua thịt – em có thịt gà rồi. Cảm ơn anh! Lan
# rq
How many eggs does Minh buy? | Minh mua mấy quả trứng? | ten | twelve; six | „ten eggs“.
Why does Minh buy rice? | Vì sao Minh mua gạo? | They haven’t got any. | It’s cheap.; Lan doesn’t like bread. | „We haven’t got any rice“.
What mustn’t Minh buy? | Minh không nên mua gì? | meat | milk; tomatoes | „Don’t buy meat“.
What size of rice packet? | Gói gạo cỡ nào? | big | small; two small packets | „a big packet“.
`)

const home = adultLesson({
  id: 'ena1-home', cefr: 'A1', lang: 'en', icon: '🏠', title: { cs: 'Home and town – there is / there are, prepositions', vi: 'Nhà ở và thị trấn – there is / there are, giới từ nơi chốn' },
  theory: [
    { cs: 'There is a sofa. · There are two bedrooms.', vi: '„Có“ (tồn tại ở đâu đó): There is + số ít, There are + số nhiều.' },
    { cs: 'Is there a park? – Yes, there is. · There aren’t any shops.', vi: 'Câu hỏi: Is there / Are there …? Phủ định: There isn’t / aren’t any.' },
    { cs: 'in · on · under · next to · between · opposite', vi: 'in = trong, on = trên (mặt), under = dưới, next to = bên cạnh, between = giữa, opposite = đối diện.' },
    { cs: 'Go straight on. Turn left. It’s on the right.', vi: 'Chỉ đường: đi thẳng, rẽ trái/phải, ở bên phải/trái.' },
    { cs: 'a flat · a house · upstairs · downstairs', vi: 'flat (Anh-Anh) = apartment (Anh-Mỹ) = căn hộ. upstairs = tầng trên.' },
  ],
  phrases: [
    { cs: 'There are two bedrooms, a kitchen and a bathroom.', vi: 'Có hai phòng ngủ, một bếp và một phòng tắm.' },
    { cs: 'Excuse me, is there a pharmacy near here?', vi: 'Xin lỗi, gần đây có hiệu thuốc không?' },
    { cs: 'Go straight on and turn left at the bank.', vi: 'Đi thẳng rồi rẽ trái ở ngân hàng.' },
    { cs: 'The salon is next to the bakery.', vi: 'Tiệm làm tóc nằm cạnh tiệm bánh.' },
  ],
  remember: { cs: 'There is a … · There are some … · Is there a …? · Are there any …?', vi: 'Số ít → is, số nhiều → are.' },
  tip: 'Đi một vòng trong nhà và nói: There is a … in the kitchen.',
  mistakes: ['„It has a park near here“ → đúng: „There is a park near here“.', '„There is two rooms“ → đúng: „There are two rooms“.'],
}, `
# words
house | ngôi nhà | 🏠
flat | căn hộ | 🏢
kitchen | nhà bếp | 🍳
bedroom | phòng ngủ | 🛏️
bathroom | phòng tắm | 🛁
living room | phòng khách | 🛋️
table | cái bàn
chair | cái ghế | 🪑
window | cửa sổ | 🪟
door | cửa ra vào | 🚪
garden | vườn | 🌳
street | đường phố
bank | ngân hàng | 🏦
pharmacy | hiệu thuốc | 💊
station | nhà ga | 🚉
left | bên trái | ⬅️
right | bên phải | ➡️
near | gần
next to | bên cạnh
opposite | đối diện

# easy
There ___ a sofa in the living room. | Có một ghế sofa trong phòng khách. | is | are; has | số ít → is.
There ___ three chairs. | Có ba cái ghế. | are | is; have | số nhiều → are.
I sleep in the ___ . | Tôi ngủ trong … | bedroom | kitchen; garden | bedroom = phòng ngủ.
I cook in the ___ . | Tôi nấu ăn trong … | kitchen | bathroom; bedroom | kitchen = bếp.
The cat is ___ the table. (dưới) | Con mèo ở dưới bàn. | under | on; in | under = dưới.
The phone is ___ the table. (trên) | Điện thoại ở trên bàn. | on | under; in | on = trên mặt.
The milk is ___ the fridge. | Sữa ở trong tủ lạnh. | in | on; at | in = trong.
I buy medicine at the ___ . | Tôi mua thuốc ở … | pharmacy | bank; station | pharmacy = hiệu thuốc.
Turn ___ ! ➡️ | Rẽ phải! | right | left; straight | right = phải.
Our flat has got a big ___ . 🪟 | Căn hộ có cửa sổ lớn. | window | door; garden | window = cửa sổ.

# medium
___ there a bank near here? | Gần đây có ngân hàng không? | Is | Are; Has | a bank số ít → Is there.
Are there ___ shops in your street? | Phố bạn có cửa hàng nào không? | any | some; a | Câu hỏi: any.
There ___ any parks in the town. | Thị trấn không có công viên nào. | aren’t | isn’t; don’t | số nhiều phủ định → aren’t.
The salon is ___ the bank and the café. | Tiệm ở giữa ngân hàng và quán cà phê. | between | next; opposite | between … and … = giữa.
Go ___ on, then turn left. | Đi thẳng rồi rẽ trái. | straight | right; long | go straight on.
The bakery is ___ the station. (đối diện) | Tiệm bánh đối diện nhà ga. | opposite | between; under | opposite = đối diện.
Is there a lift? – No, there ___ . | Có thang máy không? – Không. | isn’t | aren’t; hasn’t | Trả lời ngắn: No, there isn’t.
My bedroom is ___ . (tầng trên) | Phòng ngủ ở tầng trên. | upstairs | downstairs; outside | upstairs = tầng trên.
How many rooms ___ there? | Có bao nhiêu phòng? | are | is; have | How many + are there.
The pharmacy is ___ to the bank. | Hiệu thuốc cạnh ngân hàng. | next | near; between | next to = bên cạnh.

# hard
Choose the correct sentence. | Chọn câu đúng. | There is a supermarket near my house. | It is a supermarket near my house exists.; There are a supermarket near my house. | „Có“ tồn tại → There is.
Choose the correct sentence. | Chọn câu đúng. | There are some flowers in the garden. | There is some flowers in the garden.; There are any flowers in the garden. | số nhiều khẳng định → there are some.
Choose the correct question. | Chọn câu hỏi đúng. | Is there a parking place? | Has it a parking place?; There is a parking place? | Is there …?
Where is the station? – ___ | Nhà ga ở đâu? – … | Go straight on and turn right. | Yes, there is.; It’s a station. | Trả lời chỉ đường.
A flat in British English is … in American English. | „flat“ (Anh-Anh) là … (Anh-Mỹ) | an apartment | a house; a room | flat = apartment.
You live on the 3rd floor. You say: I live ___ the third floor. | Bạn sống ở tầng 3. | on | in; at | on the … floor.
There isn’t ___ in the fridge. | Trong tủ lạnh không có gì. | anything | something; nothing | Phủ định + anything.
The bathroom is ___ the bedroom and the kitchen. | Phòng tắm ở giữa phòng ngủ và bếp. | between | next; opposite to | between A and B.
Choose the correct sentence. | Chọn câu đúng. | My flat has got two bedrooms. | My flat have got two bedrooms.; My flat is got two bedrooms. | my flat = it → has got.
“Is it far?” – “No, it’s ___ .” | „Xa không?“ – „Không, gần.“ | near | next; opposite | near = gần.

# listen
There are two bedrooms and a big kitchen. | How many bedrooms are there? | Có mấy phòng ngủ? | two | three; one | two bedrooms. | Có hai phòng ngủ và một bếp lớn.
The pharmacy is next to the bank. | Where is the pharmacy? | Hiệu thuốc ở đâu? | next to the bank | opposite the bank; in the bank | next to = cạnh. | Hiệu thuốc ở cạnh ngân hàng.
Go straight on and turn left at the church. | Where do you turn left? | Rẽ trái ở đâu? | at the church | at the bank; at the station | turn left at the church. | Đi thẳng và rẽ trái ở nhà thờ.
Sorry, there isn’t a supermarket in this street. | Is there a supermarket? | Có siêu thị không? | no | yes; two | there isn’t. | Xin lỗi, phố này không có siêu thị.
Our flat is on the second floor. There’s no lift. | Is there a lift? | Có thang máy không? | no | yes; on the second floor | There’s no lift. | Căn hộ chúng tôi ở tầng hai. Không có thang máy.
The salon is opposite the station. | Where is the salon? | Tiệm làm tóc ở đâu? | opposite the station | next to the station; in the station | opposite = đối diện. | Tiệm làm tóc đối diện nhà ga.

# table: Giới từ nơi chốn
Giới từ | Nghĩa | Ví dụ
in | trong | in the kitchen
on | trên (mặt) | on the table
under | dưới | under the bed
next to | bên cạnh | next to the bank
between | giữa | between the bank and the café
opposite | đối diện | opposite the station

# dialog: Hỏi đường
Tourist: Excuse me, is there a bank near here? | Xin lỗi, gần đây có ngân hàng không?
Lan: Yes, there is. Go straight on and turn right. | Có. Đi thẳng rồi rẽ phải.
Tourist: Is it far? | Có xa không?
Lan: No, it’s five minutes. It’s opposite the church. | Không, năm phút thôi. Nó đối diện nhà thờ.
Tourist: Thank you very much! | Cảm ơn nhiều!

# read: Flat for rent
Nice flat in the town centre. There are two bedrooms, a living room, a kitchen and a bathroom. There isn’t a garden, but there is a big balcony. The flat is on the first floor. There is a supermarket and a bus stop next to the house. Rent: €650 a month.
# readvi
Cho thuê căn hộ đẹp ở trung tâm thị trấn. Có hai phòng ngủ, phòng khách, bếp và phòng tắm. Không có vườn nhưng có ban công lớn. Căn hộ ở tầng một. Cạnh nhà có siêu thị và trạm xe buýt. Giá thuê: 650 € một tháng.
# rq
How many bedrooms are there? | Có mấy phòng ngủ? | two | one; three | „two bedrooms“.
Has the flat got a garden? | Căn hộ có vườn không? | No, it hasn’t. | Yes, a big one.; Yes, a small one. | „There isn’t a garden“.
What is next to the house? | Cạnh nhà có gì? | a supermarket and a bus stop | a park and a bank; a school | „next to the house“.
How much is the rent? | Tiền thuê bao nhiêu? | €650 a month | €650 a week; €560 a month | „€650 a month“.
`)

export const EN_A1 = [hello, numbers, family, daily, shop, home]
