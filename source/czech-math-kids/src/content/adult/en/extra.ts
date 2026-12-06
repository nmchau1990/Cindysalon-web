// Tiếng Anh – các chủ đề đời sống của khung UK Adult ESOL / Skills for Life và Life in the UK mà bản đầu còn thiếu:
// cơ quan – bác sĩ gia đình (GP), con cái – trường học, ngân hàng – hóa đơn, tìm việc – học thêm, điện thoại – internet, Life in the UK.
import { adultLesson } from '../engine'

const council = adultLesson({
  id: 'ena2-council', cefr: 'A2', lang: 'en', icon: '🏛️', title: { cs: 'Forms, the council and registering with a GP', vi: 'Điền đơn, cơ quan địa phương, đăng ký bác sĩ gia đình' },
  theory: [
    { cs: 'Please fill in this form. · Sign here, please.', vi: 'Hai câu nghe nhiều nhất ở cơ quan: fill in (điền), sign (ký). Anh-Mỹ hay nói fill out.' },
    { cs: 'first name · surname · date of birth · nationality · marital status', vi: 'Các ô trong mẫu đơn: tên, họ, ngày sinh, quốc tịch, tình trạng hôn nhân (single / married / divorced).' },
    { cs: 'BLOCK CAPITALS · Delete as appropriate · N/A', vi: 'Viết chữ in hoa; gạch phần không đúng; N/A = không áp dụng.' },
    { cs: 'I’d like to register with a GP. · I’ve moved, so I need to change my address.', vi: 'Ở Anh muốn khám bệnh phải đăng ký với một GP (bác sĩ gia đình) gần nhà. Council = chính quyền địa phương (thu Council Tax, rác, trường học).' },
    { cs: 'Date: 03/05/1988 (UK) = 3 May 1988 · 05/03/1988 (US)', vi: 'Ở Anh viết ngày/tháng/năm như Việt Nam; ở Mỹ viết tháng/ngày/năm – dễ nhầm!' },
  ],
  phrases: [
    { cs: 'I’d like to register with this surgery, please.', vi: 'Tôi muốn đăng ký khám ở phòng khám này.' },
    { cs: 'What documents do I need to bring?', vi: 'Tôi cần mang giấy tờ gì?' },
    { cs: 'Could you help me fill in this form?', vi: 'Bạn giúp tôi điền đơn được không?' },
    { cs: 'My residence permit expires in March.', vi: 'Thẻ cư trú của tôi hết hạn vào tháng Ba.' },
  ],
  remember: { cs: 'fill in · sign · send off · bring', vi: 'Điền – ký – gửi đi – mang theo.' },
  tip: 'Chụp sẵn hộ chiếu, thẻ cư trú, hóa đơn có địa chỉ (proof of address) trong điện thoại – cơ quan Anh hay hỏi giấy này.',
  mistakes: ['„I fill the form“ → đúng: „I fill in the form“.', 'Viết ngày sinh kiểu Mỹ trong đơn Anh → dùng dd/mm/yyyy.'],
}, `
# words
form | mẫu đơn | 📝
fill in | điền (đơn)
sign | ký tên | ✍️
signature | chữ ký
surname (form) | họ (trong đơn)
date of birth | ngày sinh
nationality | quốc tịch
marital status | tình trạng hôn nhân
divorced | đã ly hôn
address | địa chỉ | 🏠
postcode | mã bưu chính
proof of address | giấy tờ chứng minh địa chỉ
council | chính quyền địa phương | 🏛️
GP | bác sĩ gia đình | 🩺
surgery | phòng khám (Anh-Anh)
register | đăng ký
residence permit | thẻ cư trú | 🪪
valid | còn hiệu lực
expire | hết hạn
appointment letter | thư hẹn

# easy
Please fill ___ this form. | Vui lòng điền mẫu đơn này. | in | on; at | fill in.
Please ___ here. | Vui lòng ký ở đây. | sign | signature; signing | sign = ký.
Write your ___ : 03/05/1988. | Ghi ngày sinh của bạn. | date of birth | birthday place; nationality | date of birth.
I’m not married any more, I’m ___ . | Tôi không còn kết hôn, tôi đã ly hôn. | divorced | single married; valid | divorced.
My passport is not ___ . It expired. | Hộ chiếu không còn hiệu lực. | valid | divorced; signed | valid = còn hiệu lực.
I want to see a doctor, so I ___ with a GP. | Tôi muốn khám nên đăng ký với GP. | register | sign; fill | register with.
In the UK a doctor’s office is often called a ___ . | Ở Anh phòng khám thường gọi là … | surgery | hospital; council | surgery.
The ___ collects the rubbish. | Chính quyền địa phương thu gom rác. | council | surgery; GP | council.
Write your ___ : LN1 2AB. | Ghi mã bưu chính. | postcode | address number; signature | postcode.
What is your ___ ? – Vietnamese. | Quốc tịch của bạn? | nationality | marital status; surname | nationality.

# medium
My residence permit ___ in March. | Thẻ cư trú hết hạn tháng Ba. | expires | expired in future; expire | it → expires.
Please write in ___ capitals. | Vui lòng viết chữ in hoa. | block | big letter; capital in | BLOCK CAPITALS.
I need a ___ of address, for example a bank statement. | Tôi cần giấy chứng minh địa chỉ, ví dụ sao kê ngân hàng. | proof | prove; paper | proof of address.
I’ve moved, so I need to ___ my address. | Tôi chuyển nhà nên cần đổi địa chỉ. | change | changing; changed | need to + V.
Have you ___ in the form yet? | Bạn điền đơn chưa? | filled | fill; filling | Have you + V3.
“N/A” on a form means … | „N/A“ trong đơn nghĩa là … | not applicable | no answer yes; new address | not applicable = không áp dụng.
Your appointment ___ will arrive by post. | Thư hẹn sẽ gửi qua bưu điện. | letter | form; signature | appointment letter.
What documents ___ I need to bring? | Tôi cần mang giấy tờ gì? | do | am; does | Câu hỏi: do + I.
The receptionist asked me to ___ a seat. | Lễ tân mời tôi ngồi. | take | make; sit | take a seat.
Can you help me ___ this form? | Bạn giúp tôi điền đơn được không? | with | for; on | help someone with something.

# hard
Choose the correct sentence. | Chọn câu đúng. | I’ve registered with a GP near my house. | I’ve registered at a GP near of my house.; I registered by a GP near my house since. | register with a GP.
Choose the correct question. | Chọn câu hỏi đúng. | Could you tell me which documents I need? | Could you tell me which documents do I need?; Could you tell me which documents need I? | Câu hỏi gián tiếp: không đảo.
“Delete as appropriate” means … | „Delete as appropriate“ nghĩa là … | cross out the options that are not true | delete the whole form; write nothing | Gạch phần không đúng.
In the UK, 04/07/2026 is … | Ở Anh 04/07/2026 là … | 4 July 2026 | 7 April 2026; 4 June 2026 | Anh: ngày/tháng/năm.
Choose the correct sentence. | Chọn câu đúng. | The form must be signed and returned by Friday. | The form must signed and returned by Friday.; The form must be sign and return by Friday. | Bị động: must be + V3.
Your permit has expired. What should you do? | Thẻ cư trú đã hết hạn, nên làm gì? | Contact the Home Office immediately. | Do nothing.; Throw away your passport. | Liên hệ cơ quan di trú ngay.
Choose the polite sentence. | Chọn câu lịch sự. | Sorry, could you explain what this part means? | What is this? Explain!; I don’t understand, you do it. | Lịch sự xin giải thích.
Choose the correct sentence. | Chọn câu đúng. | I lost my passport, so I need a new one. | I lost my passport, so I need new.; I lost my passport, so I need a new it. | a new one.
The council pays for … | Chính quyền địa phương chi cho … | rubbish collection and local services | your salary; the national army | Dịch vụ địa phương.
Choose the correct sentence. | Chọn câu đúng. | You need to bring two forms of ID. | You need bring two forms of ID.; You need to bring two form of ID. | need to + V; two forms.

# listen
Please take a ticket and wait in the waiting area. | What should you do first? | Trước tiên làm gì? | take a ticket | go to the desk; sign a form | take a ticket. | Vui lòng lấy số và chờ ở khu chờ.
To register, bring your passport and a proof of address. | What do you need to register? | Đăng ký cần gì? | passport and proof of address | only a passport; birth certificate | passport + proof of address. | Để đăng ký, mang hộ chiếu và giấy chứng minh địa chỉ.
Please sign at the bottom on the right. | Where should you sign? | Ký ở đâu? | bottom right | top left; bottom left | bottom on the right. | Vui lòng ký ở góc dưới bên phải.
Your residence permit expires in two months. | When does it expire? | Khi nào hết hạn? | in two months | in two weeks; today | in two months. | Thẻ cư trú của bạn hết hạn sau hai tháng.
Ticket number forty-two to desk three, please. | Which number is called? | Số nào được gọi? | 42 | 24; 32 | forty-two. | Số 42 mời đến quầy 3.
The surgery will send you a letter with your appointment. | How will you get the appointment? | Nhận lịch hẹn thế nào? | by letter | by phone; at the desk now | send you a letter. | Phòng khám sẽ gửi thư báo lịch hẹn.

# table: Mẫu đơn (form)
Field | Nghĩa | Example
First name | tên | Lan
Surname / Last name | họ | Nguyen
Date of birth | ngày sinh | 03/05/1988
Nationality | quốc tịch | Vietnamese
Marital status | tình trạng hôn nhân | married
Signature | chữ ký | ✍️

# dialog: Đăng ký bác sĩ gia đình
Receptionist: Good morning, how can I help? | Chào buổi sáng, tôi giúp gì được?
Lan: I’ve just moved here and I’d like to register with the surgery. | Tôi mới chuyển đến và muốn đăng ký khám ở đây.
Receptionist: Of course. Please fill in this form. Have you got proof of address? | Vâng. Vui lòng điền đơn này. Chị có giấy chứng minh địa chỉ không?
Lan: Yes, here’s my tenancy agreement. | Có, đây là hợp đồng thuê nhà.
Receptionist: Lovely. We’ll send you a letter with your NHS number. | Tốt. Chúng tôi sẽ gửi thư báo số NHS cho chị.

# read: Registering with a GP
Everyone living in England can register with a GP surgery. Registration is free and you do not need proof of immigration status. Most surgeries ask for proof of address, such as a utility bill or a tenancy agreement. After you register, you can book appointments by phone or online. In an emergency you should call 999.
# readvi
Mọi người sống ở Anh đều có thể đăng ký với một phòng khám GP. Đăng ký miễn phí và không cần chứng minh tình trạng cư trú. Đa số phòng khám hỏi giấy chứng minh địa chỉ, như hóa đơn điện nước hoặc hợp đồng thuê nhà. Sau khi đăng ký, có thể đặt lịch qua điện thoại hoặc online. Khi khẩn cấp hãy gọi 999.
# rq
How much does registration cost? | Đăng ký tốn bao nhiêu? | nothing | £20; £50 | „Registration is free“.
What do most surgeries ask for? | Đa số phòng khám hỏi gì? | proof of address | a work contract; a driving licence | „proof of address“.
How can you book appointments? | Đặt lịch bằng cách nào? | by phone or online | only in person; by letter | „by phone or online“.
What number do you call in an emergency? | Khẩn cấp gọi số nào? | 999 | 112 only; 111 for police | „call 999“.
`)

const school = adultLesson({
  id: 'ena2-school', cefr: 'A2', lang: 'en', icon: '🏫', title: { cs: 'Children: nursery and school', vi: 'Con cái: nhà trẻ, trường học, họp phụ huynh' },
  theory: [
    { cs: 'nursery · primary school (5–11) · secondary school (11–16)', vi: 'Hệ thống Anh: nursery (mẫu giáo), primary school, secondary school; năm học gọi là Year 1, Year 2…' },
    { cs: 'My son is ill, so he won’t be in school today.', vi: 'Báo con nghỉ: gọi đường dây báo vắng (absence line) hoặc nhắn trường trước giờ học.' },
    { cs: 'parents’ evening · school report · homework', vi: 'Buổi gặp giáo viên, phiếu nhận xét học tập, bài tập về nhà.' },
    { cs: 'drop off · pick up', vi: 'Đưa con đến trường: drop off; đón: pick up (cụm động từ).' },
    { cs: 'term · half-term · school holidays', vi: 'Năm học chia thành 3 kỳ (term); giữa kỳ nghỉ một tuần (half-term).' },
  ],
  phrases: [
    { cs: 'I’d like to apply for a school place for my daughter.', vi: 'Tôi muốn xin chỗ học cho con gái.' },
    { cs: 'My son has a temperature and won’t be in today.', vi: 'Con trai tôi bị sốt, hôm nay không đến trường.' },
    { cs: 'How is my daughter doing in maths?', vi: 'Con gái tôi học toán thế nào?' },
    { cs: 'When is the next parents’ evening?', vi: 'Buổi gặp phụ huynh tới khi nào?' },
  ],
  remember: { cs: 'drop off (đưa) · pick up (đón)', vi: 'I drop my son off at 8 and pick him up at 3.' },
  tip: 'Lưu số absence line của trường và mẫu câu báo nghỉ trong điện thoại.',
  mistakes: ['„I pick up him“ → đúng: „I pick him up“.', '„My son is in the class 3“ → ở Anh nói: „My son is in Year 3“.'],
}, `
# words
nursery | nhà trẻ / mẫu giáo | 🧸
primary school | trường tiểu học
secondary school | trường trung học
year (school) | khối lớp (Year 1…)
teacher | giáo viên | 👩‍🏫
homework | bài tập về nhà | 📒
school report | phiếu nhận xét học tập
parents’ evening | buổi gặp phụ huynh
absence | sự vắng mặt
school trip | chuyến dã ngoại của trường | 🚌
break time | giờ ra chơi
subject | môn học
timetable (school) | thời khóa biểu | 🗓️
uniform | đồng phục | 👕
pick up | đón (con)
drop off | đưa (con) đến
term | học kỳ
half-term | kỳ nghỉ giữa học kỳ
packed lunch | cơm hộp mang theo | 🥪
headteacher | hiệu trưởng

# easy
My son is in ___ 3. | Con trai tôi học lớp 3. | Year | Class the; Grade of | Anh: Year 3.
I ___ the children up at three. | Tôi đón các con lúc 3 giờ. | pick | take; bring | pick up.
The children do their ___ after dinner. | Bọn trẻ làm bài tập sau bữa tối. | homework | homeworks; housework | homework (không đếm được).
In the UK many pupils wear a school ___ . | Ở Anh nhiều học sinh mặc đồng phục. | uniform | timetable; report | uniform.
My daughter is four. She goes to ___ . | Con gái 4 tuổi, đi nhà trẻ. | nursery | secondary school; university | nursery.
Maths is my favourite ___ . | Toán là môn tôi thích nhất. | subject | term; year | subject.
At ___ time the children play outside. | Giờ ra chơi bọn trẻ chơi ngoài sân. | break | half; trip | break time.
The ___ is the boss of the school. | Hiệu trưởng là người đứng đầu trường. | headteacher | uniform; nursery | headteacher.
I make a ___ lunch for my son. | Tôi làm cơm hộp cho con. | packed | packet; pack | packed lunch.
At the end of the year we get a school ___ . | Cuối năm nhận phiếu nhận xét. | report | uniform; trip | school report.

# medium
My son is ill, so he ___ be in school today. | Con tôi ốm nên hôm nay không đến trường. | won’t | doesn’t; isn’t | won’t + V.
Please call the school to report an ___ . | Vui lòng gọi trường báo vắng. | absence | absent; ill | absence (danh từ).
I drop my daughter ___ at 8.30. | Tôi đưa con gái đến lúc 8 rưỡi. | off | on; up | drop off.
Next week is ___ , so there is no school. | Tuần sau nghỉ giữa kỳ nên không đi học. | half-term | term; homework | half-term.
How is my son ___ in English? | Con trai tôi học tiếng Anh thế nào? | doing | making; going on | How is he doing?
Please sign the form for the school ___ . | Vui lòng ký giấy cho chuyến dã ngoại. | trip | report; uniform | school trip.
She’s doing very ___ in maths. | Cháu học toán rất tốt. | well | good; best | do well.
Children must go to school from the age of ___ . | Trẻ phải đi học từ … tuổi. | five | three; seven | Ở Anh: 5 tuổi.
The ___ is on the classroom wall. | Thời khóa biểu treo trên tường lớp. | timetable | uniform; headteacher | timetable.
I’d like to apply ___ a school place. | Tôi muốn xin chỗ học. | for | to; at | apply for.

# hard
Choose the correct sentence. | Chọn câu đúng. | I pick my daughter up from school at three. | I pick up my daughter from school at three o’clocks.; I pick my daughter from school up at three. | pick + người + up.
Choose the best message to the school. | Chọn tin nhắn phù hợp gửi trường. | Dear Mrs Brown, my son Minh (Year 3) is ill today and won’t be in. | Minh not coming. Bye.; Hey teacher, no school. | Lịch sự, đủ thông tin.
Choose the correct question. | Chọn câu hỏi đúng. | Could you tell me how my son is doing in maths? | Could you tell me how is my son doing in maths?; Could you tell me how my son does doing? | Gián tiếp: không đảo.
“He’s falling behind in reading” means … | Câu này nghĩa là … | he is weaker than expected in reading | he reads very well; he reads at the back | fall behind = tụt lại.
Choose the correct sentence. | Chọn câu đúng. | If my mother is free, she picks the children up. | If my mother is free, she pick up the children.; If my mother free, she picks the children up. | If + hiện tại; she picks.
Choose the correct sentence. | Chọn câu đúng. | I spoke to the teacher about my son’s homework. | I spoke the teacher about my son homework.; I spoke to the teacher of my son’s homeworks. | speak to someone about something.
Parents’ evening is … | Parents’ evening là … | a meeting between parents and teachers | a party for parents; an evening class for adults | Gặp giáo viên.
Choose the correct sentence. | Chọn câu đúng. | Children have to go to school until they are 16. | Children have go to school until they are 16.; Children has to go to school until they are 16. | have to + V.
“Inset day” means … | „Inset day“ nghĩa là … | a day when teachers train and pupils stay at home | a sports day; an exam day | Ngày giáo viên tập huấn, học sinh nghỉ.
Choose the correct sentence. | Chọn câu đúng. | She’s been at this school since September. | She’s been at this school for September.; She is at this school since September. | since + mốc.

# listen
There’s no school tomorrow – it’s an inset day. | Is there school tomorrow? | Mai có học không? | no | yes; only in the morning | no school tomorrow. | Mai không học – là ngày giáo viên tập huấn.
Please send your child with five pounds for the trip. | How much money? | Bao nhiêu tiền? | £5 | £15; nothing | five pounds. | Vui lòng cho con mang 5 bảng đi dã ngoại.
Parents’ evening is on Tuesday at six. | When is parents’ evening? | Khi nào gặp phụ huynh? | Tuesday 6 p.m. | Thursday 6 p.m.; Tuesday 6 a.m. | Tuesday at six. | Buổi gặp phụ huynh thứ Ba lúc 6 giờ.
Your daughter is making good progress in reading. | How is the daughter in reading? | Con gái đọc thế nào? | getting better | having problems; very bad | good progress. | Con gái chị tiến bộ tốt môn đọc.
The nursery is closed for two weeks in August. | When is the nursery closed? | Nhà trẻ nghỉ khi nào? | two weeks in August | one week in July; never | two weeks in August. | Nhà trẻ nghỉ hai tuần vào tháng Tám.
Your son often forgets his homework. | What’s the problem? | Vấn đề là gì? | he forgets homework | he is often ill; he is late | forgets his homework. | Con trai chị hay quên bài tập.

# table: Trường học ở Anh
Age | School | Note
3–4 | nursery | free hours for many families
4–11 | primary school | Reception, Year 1 – Year 6
11–16 | secondary school | Year 7 – Year 11, GCSE exams
16–18 | sixth form / college | A levels or training

# dialog: Gọi báo con nghỉ
Lan: Hello, this is Lan Nguyen, Minh’s mum from Year 3. | Xin chào, tôi là Lan Nguyễn, mẹ của Minh lớp Year 3.
Office: Good morning, Mrs Nguyen. | Chào chị Nguyễn.
Lan: Minh has a temperature, so he won’t be in today. | Minh bị sốt nên hôm nay không đến trường.
Office: Thanks for letting us know. I hope he feels better soon. | Cảm ơn chị đã báo. Mong cháu mau khỏe.
Lan: Thank you. He’ll probably be back on Thursday. | Cảm ơn. Có lẽ thứ Năm cháu đi học lại.

# read: Letter to parents
Dear Parents, on Friday 14 June Year 3 will visit the zoo. The coach will leave school at 9 a.m. and return at 3 p.m. Please give your child a packed lunch, a drink and a waterproof coat. The trip costs £8. Please return the signed consent form by Wednesday. Thank you, Mrs Brown
# readvi
Kính gửi phụ huynh, thứ Sáu 14/6 lớp Year 3 đi thăm vườn thú. Xe khởi hành từ trường lúc 9 giờ và về lúc 3 giờ chiều. Vui lòng cho con mang cơm hộp, đồ uống và áo khoác chống nước. Chuyến đi giá 8 bảng. Vui lòng gửi lại giấy đồng ý đã ký trước thứ Tư. Cảm ơn, cô Brown
# rq
Where is Year 3 going? | Lớp đi đâu? | to the zoo | to a museum; to the beach | „visit the zoo“.
What time will they return? | Mấy giờ về? | 3 p.m. | 9 a.m.; 5 p.m. | „return at 3 p.m.“.
How much does the trip cost? | Chuyến đi bao nhiêu tiền? | £8 | £18; nothing | „costs £8“.
What must parents return? | Phụ huynh phải gửi lại gì? | the signed consent form | the money only; the coat | „signed consent form“.
`)

const money = adultLesson({
  id: 'enb1-money', cefr: 'B1', lang: 'en', icon: '🏦', title: { cs: 'Banks, bills and insurance', vi: 'Ngân hàng, hóa đơn, bảo hiểm, hợp đồng' },
  theory: [
    { cs: 'open an account · transfer money · a direct debit · a standing order', vi: 'Mở tài khoản, chuyển tiền; direct debit = công ty tự trừ tiền (điện, nước); standing order = bạn đặt chuyển khoản cố định (tiền nhà).' },
    { cs: 'sort code · account number · IBAN', vi: 'Ở Anh tài khoản có sort code (6 số) + account number (8 số); chuyển quốc tế dùng IBAN.' },
    { cs: 'home insurance · car insurance · contents insurance', vi: 'Bảo hiểm nhà, xe, đồ đạc trong nhà. Ở Anh lái xe bắt buộc có bảo hiểm.' },
    { cs: 'cancel a contract · notice period · the small print', vi: 'Hủy hợp đồng; thời hạn báo trước; điều khoản chữ nhỏ – phải đọc trước khi ký.' },
    { cs: 'My card has been stolen – please block it.', vi: 'Mất thẻ: gọi ngân hàng khóa thẻ ngay (block / cancel the card).' },
  ],
  phrases: [
    { cs: 'I’d like to open a current account.', vi: 'Tôi muốn mở tài khoản thanh toán.' },
    { cs: 'I’ve lost my bank card. Could you block it, please?', vi: 'Tôi mất thẻ ngân hàng. Khóa thẻ giúp tôi.' },
    { cs: 'I’d like to cancel my phone contract.', vi: 'Tôi muốn hủy hợp đồng điện thoại.' },
    { cs: 'Are there any monthly fees?', vi: 'Có phí hằng tháng không?' },
  ],
  remember: { cs: 'direct debit (họ tự trừ) · standing order (mình đặt chuyển)', vi: 'Hai cách trả tiền định kỳ phổ biến ở Anh.' },
  tip: 'Trước khi ký hợp đồng (điện thoại, gym, bảo hiểm), tìm dòng „notice period“ và „minimum term“.',
  mistakes: ['„I want to close the contract“ → tự nhiên hơn: „cancel the contract“.', '„How much is the interest of the loan?“ → đúng: „the interest rate on the loan“.'],
}, `
# words
current account | tài khoản thanh toán | 🏦
savings account | tài khoản tiết kiệm
transfer (money) | chuyển khoản | 💸
direct debit | trích nợ tự động
standing order | lệnh chuyển định kỳ
sort code | mã chi nhánh ngân hàng (Anh)
balance | số dư
statement | sao kê
overdraft | thấu chi
loan | khoản vay
interest rate | lãi suất | 📈
instalment | khoản trả góp
bill (payment) | hóa đơn phải trả | 🧾
insurance (policy) | hợp đồng bảo hiểm | 🛡️
claim | yêu cầu bồi thường
damage | thiệt hại
contract | hợp đồng | 📃
cancel | hủy
notice period | thời hạn báo trước
small print | điều khoản chữ nhỏ

# easy
I’d like to ___ an account. | Tôi muốn mở tài khoản. | open | make; do | open an account.
I ___ the money yesterday. | Hôm qua tôi đã chuyển tiền. | transferred | transfered; transfer | transfer → transferred.
What’s my ___ ? | Số dư của tôi bao nhiêu? | balance | statement; loan | balance = số dư.
My card was stolen. Please ___ it. | Thẻ bị trộm. Vui lòng khóa thẻ. | block | open; transfer | block the card.
I pay the electricity ___ by direct debit. | Tôi trả hóa đơn điện bằng trích nợ tự động. | bill | balance; loan | bill.
I want to ___ my gym contract. | Tôi muốn hủy hợp đồng phòng gym. | cancel | close up; stop up | cancel.
We took out a ___ to buy a car. | Chúng tôi vay tiền mua xe. | loan | balance; bill | loan.
The bank sends me a ___ every month. | Ngân hàng gửi sao kê mỗi tháng. | statement | balance; claim | statement.
Read the small ___ before you sign. | Đọc kỹ điều khoản chữ nhỏ trước khi ký. | print | letters; text | small print.
My car ___ costs £600 a year. | Bảo hiểm xe tốn 600 bảng/năm. | insurance | interest; instalment | insurance.

# medium
The ___ period is one month. | Thời hạn báo trước là một tháng. | notice | cancel; small | notice period.
The interest ___ is 5 %. | Lãi suất 5 %. | rate | price; money | interest rate.
I pay the rent by standing ___ . | Tôi trả tiền nhà bằng lệnh chuyển định kỳ. | order | debit; transfer | standing order.
After the flood we made an insurance ___ . | Sau lũ chúng tôi làm hồ sơ bồi thường bảo hiểm. | claim | bill; balance | make a claim.
I pay back the loan in monthly ___ . | Tôi trả nợ theo kỳ hằng tháng. | instalments | interests; balances | instalments.
Please give me your sort code and account ___ . | Cho tôi mã chi nhánh và số tài khoản. | number | code number; name | account number.
My account is overdrawn – I have an ___ . | Tài khoản bị âm – tôi đang thấu chi. | overdraft | overload; overpay | overdraft.
Are there any monthly ___ ? | Có phí hằng tháng không? | fees | prices; payments of | fees.
I’d like to put money into my ___ account. | Tôi muốn gửi tiền vào tài khoản tiết kiệm. | savings | saving; save | savings account.
I have ___ the contract, so it ends in May. | Tôi đã hủy hợp đồng nên nó kết thúc tháng Năm. | cancelled | cancel; cancelling | have + V3.

# hard
Choose the correct sentence. | Chọn câu đúng. | I am writing to cancel my contract with effect from 31 March. | I write for cancel my contract from 31 March.; I am writing to cancelling my contract on 31 March. | Mẫu thư hủy hợp đồng.
An e-mail asks for your PIN and password. What do you do? | Email hỏi PIN và mật khẩu. Bạn làm gì? | Don’t reply and tell the bank. | Reply quickly.; Send only the PIN. | Lừa đảo (phishing).
“The contract renews automatically” means … | Câu này nghĩa là … | it continues if you don’t cancel | it ends immediately; you get it free | Tự gia hạn.
Choose the correct sentence. | Chọn câu đúng. | The insurance company has paid for the damage. | The insurance company has paid the damages for it.; The insurance company have pay for the damage. | has paid for.
Choose the correct question. | Chọn câu hỏi đúng. | Could you explain how much the interest rate is? | Could you explain how much is the interest rate?; Could you explain me how much the interest is rate? | Gián tiếp + explain (không có me).
What is a direct debit? | Direct debit là gì? | the company takes the money from your account regularly | you pay cash every month; a type of loan | Công ty tự trừ tiền.
Choose the correct sentence. | Chọn câu đúng. | If you miss a payment, you may have to pay a fee. | If you will miss a payment, you may have to pay a fee.; If you miss a payment, you may have pay a fee. | Loại 1; have to + V.
Choose the correct sentence. | Chọn câu đúng. | I had my card blocked immediately. | I had blocked my card immediately by the bank.; I had my card block immediately. | have something done.
“There are no hidden charges” means … | Câu này nghĩa là … | you only pay the price you see | it is very expensive; you pay later | không phí ẩn.
Choose the correct sentence. | Chọn câu đúng. | Before signing a contract, you should read it carefully. | Before sign a contract, you should read it carefully.; Before signing a contract, you should to read it carefully. | before + V-ing; should + V.

# listen
The current account costs four pounds fifty a month. | How much is the account? | Tài khoản tốn bao nhiêu? | £4.50 a month | £4.50 a year; £45 a month | four pounds fifty a month. | Tài khoản thanh toán phí 4,50 bảng mỗi tháng.
Your card is now blocked. The new card will arrive in five days. | When will the new card arrive? | Khi nào có thẻ mới? | in five days | tomorrow; in a month | in five days. | Thẻ đã bị khóa. Thẻ mới sẽ đến sau năm ngày.
The notice period is thirty days. | How long is the notice period? | Thời hạn báo trước bao lâu? | 30 days | 13 days; 3 months | thirty days. | Thời hạn báo trước là 30 ngày.
Your contents insurance will pay for the stolen laptop. | What will the insurance pay for? | Bảo hiểm trả cho gì? | the stolen laptop | the broken car; the rent | stolen laptop. | Bảo hiểm đồ đạc sẽ trả cho chiếc laptop bị trộm.
Never give your PIN to anyone on the phone. | What should you never do? | Không bao giờ làm gì? | give your PIN on the phone | call the bank; use your card | never give your PIN. | Đừng bao giờ đưa mã PIN cho ai qua điện thoại.
The loan is for five years and the monthly instalment is two hundred pounds. | How much is the instalment? | Khoản trả góp bao nhiêu? | £200 | £500; £2,000 | two hundred pounds. | Khoản vay 5 năm, mỗi tháng trả 200 bảng.

# table: Ngân hàng và hợp đồng
Expression | Nghĩa | Example
open an account | mở tài khoản | I opened a current account.
transfer money | chuyển khoản | I transferred £200.
block a card | khóa thẻ | Please block my card.
sign a contract | ký hợp đồng | I signed a 2-year contract.
cancel a contract | hủy hợp đồng | I’d like to cancel it.

# dialog: Ở ngân hàng
Lan: Good morning. I’d like to open a business account for my salon. | Chào anh. Tôi muốn mở tài khoản kinh doanh cho tiệm.
Adviser: Certainly. Have you got proof of address and ID with you? | Vâng. Chị có mang giấy chứng minh địa chỉ và giấy tờ tùy thân không?
Lan: Yes. Are there any monthly fees? | Có. Có phí hằng tháng không?
Adviser: Six pounds a month, including card payments. | 6 bảng mỗi tháng, gồm cả thanh toán thẻ.
Lan: Can I also set up a standing order for the rent? | Tôi lập lệnh chuyển định kỳ tiền thuê được không?
Adviser: Of course, we can do that now. | Tất nhiên, làm luôn bây giờ.

# read: Cancellation letter
Dear Sir or Madam, I am writing to cancel my mobile phone contract, customer number 458221, with effect from 31 March. Please confirm the cancellation in writing and stop the direct debit after the end of the contract. Yours faithfully, Lan Nguyen
# readvi
Kính gửi quý công ty, tôi viết thư này để hủy hợp đồng điện thoại di động, mã khách hàng 458221, có hiệu lực từ 31/3. Vui lòng xác nhận việc hủy bằng văn bản và ngừng trích nợ tự động sau khi hợp đồng kết thúc. Trân trọng, Lan Nguyễn
# rq
What is Lan cancelling? | Lan hủy gì? | her mobile phone contract | her insurance; her bank account | „mobile phone contract“.
From what date? | Từ ngày nào? | 31 March | immediately; 1 May | „with effect from 31 March“.
What does she want? | Chị ấy muốn gì? | written confirmation | money back; a new phone | „confirm … in writing“.
Why does she end with “Yours faithfully”? | Vì sao kết bằng „Yours faithfully“? | She doesn’t know the reader’s name. | It is informal.; She is angry. | Không biết tên → faithfully.
`)

const jobs = adultLesson({
  id: 'enb1-jobs', cefr: 'B1', lang: 'en', icon: '🔎', title: { cs: 'Looking for work and further training', vi: 'Tìm việc, hồ sơ xin việc, học nghề – học thêm' },
  theory: [
    { cs: 'job advert · application · CV · cover letter · interview', vi: 'Tin tuyển dụng → hồ sơ (CV + thư xin việc) → phỏng vấn. Anh-Mỹ gọi CV là résumé.' },
    { cs: 'Jobcentre Plus · Universal Credit', vi: 'Ở Anh: Jobcentre Plus giúp tìm việc; Universal Credit là trợ cấp cho người thu nhập thấp/thất nghiệp.' },
    { cs: 'full-time · part-time · permanent · temporary · probation period', vi: 'Toàn / bán thời gian; hợp đồng lâu dài / tạm thời; thời gian thử việc.' },
    { cs: 'I’m applying for the position of … · I have experience in …', vi: 'apply for (nộp đơn cho), experience in (kinh nghiệm về).' },
    { cs: 'qualification · recognition of qualifications · training course', vi: 'Bằng cấp; công nhận bằng nước ngoài (ở Anh qua ENIC); khóa đào tạo.' },
  ],
  phrases: [
    { cs: 'I’m interested in the position of hairdresser.', vi: 'Tôi quan tâm vị trí thợ làm tóc.' },
    { cs: 'I have ten years’ experience.', vi: 'Tôi có mười năm kinh nghiệm.' },
    { cs: 'Is the job permanent or temporary?', vi: 'Công việc dài hạn hay tạm thời?' },
    { cs: 'When would I be able to start?', vi: 'Khi nào tôi có thể bắt đầu?' },
  ],
  remember: { cs: 'apply for a job · be interested in · have experience in', vi: 'Ba cụm giới từ hay sai nhất trong thư xin việc.' },
  tip: 'CV ở Anh thường KHÔNG có ảnh, tuổi hay tình trạng hôn nhân – khác với Đức/Áo.',
  mistakes: ['„I apply to the job“ → đúng: „I’m applying for the job“.', '„I have 10 years experiences“ → đúng: „ten years’ experience“.'],
}, `
# words
job advert | tin tuyển dụng | 📰
vacancy | vị trí còn trống
application | đơn xin việc | 📄
apply for | nộp đơn xin
CV | sơ yếu lý lịch
cover letter | thư xin việc
interview | phỏng vấn | 🤝
experience (work) | kinh nghiệm làm việc
full-time | toàn thời gian
part-time | bán thời gian
permanent | lâu dài
temporary | tạm thời
probation period | thời gian thử việc
salary (job) | mức lương năm
wage | tiền công (theo giờ/tuần)
employer | người sử dụng lao động
employee | người lao động
training course | khóa đào tạo | 🎓
qualification | bằng cấp / trình độ
unemployed | thất nghiệp

# easy
I’m ___ for a job as a receptionist. | Tôi nộp đơn vị trí lễ tân. | applying | apply; applied for | be applying for.
Please send your ___ and a cover letter. | Vui lòng gửi CV và thư xin việc. | CV | interview; salary | CV.
I work 20 hours a week. It’s a ___ job. | 20 giờ/tuần, việc bán thời gian. | part-time | full-time; permanent | part-time.
I haven’t got a job. I’m ___ . | Tôi không có việc. Tôi thất nghiệp. | unemployed | employed; employer | unemployed.
I’ve got an ___ tomorrow at 10. | Mai 10 giờ tôi có phỏng vấn. | interview | application; advert | interview.
The job is only for six months. It’s ___ . | Việc chỉ 6 tháng. Tạm thời. | temporary | permanent; full-time | temporary.
The first three months are the ___ period. | Ba tháng đầu là thử việc. | probation | trial job; test | probation period.
I have ten years’ ___ . | Tôi có mười năm kinh nghiệm. | experience | experiences; experiment | experience (không đếm được).
The ___ pays the workers. | Người sử dụng lao động trả lương. | employer | employee; unemployed | employer.
There’s a ___ for a hairdresser in Linz. | Có vị trí trống thợ tóc ở Linz. | vacancy | vacation; vacant | vacancy.

# medium
I’m interested ___ the position. | Tôi quan tâm vị trí này. | in | for; on | interested in.
I have experience ___ colouring hair. | Tôi có kinh nghiệm nhuộm tóc. | in | of; at | experience in.
The ___ is £25,000 a year. | Lương 25.000 bảng/năm. | salary | wage hour; price | salary (năm).
The ___ is £12 an hour. | Tiền công 12 bảng/giờ. | wage | salary yearly; fee | wage (giờ).
My qualification from Vietnam needs to be ___ . | Bằng của tôi từ Việt Nam cần được công nhận. | recognised | recognise; recognising | needs to be + V3.
The Jobcentre paid for a ___ course. | Jobcentre trả tiền khóa đào tạo. | training | trained; train | training course.
I sent my application ___ e-mail. | Tôi gửi hồ sơ qua email. | by | with; on | by e-mail.
Is the job permanent ___ temporary? | Việc lâu dài hay tạm thời? | or | and; but | or.
I’m looking ___ a new job. | Tôi đang tìm việc mới. | for | after; at | look for.
They offered me the job, but I ___ it down. | Họ mời tôi làm nhưng tôi từ chối. | turned | took; gave | turn down = từ chối.

# hard
Choose the correct sentence. | Chọn câu đúng. | I am writing to apply for the position of hairdresser advertised on your website. | I write to apply to the position of hairdresser on your website advertise.; I am writing for applying the position of hairdresser. | Mẫu câu mở đầu thư xin việc.
Choose a good question for an interview. | Chọn câu hỏi phù hợp khi phỏng vấn. | What does a typical day look like here? | How much holiday do I get right now?; Why is your company so small? | Hỏi về công việc, lịch sự.
“The position is available immediately” means … | Câu này nghĩa là … | you can start now | the job is already taken; the job ended | available immediately.
Choose the correct sentence. | Chọn câu đúng. | I’ve been working as a hairdresser since 2014. | I am working as a hairdresser since 2014.; I’ve been work as a hairdresser since 2014. | Hiện tại hoàn thành tiếp diễn + since.
Choose the correct sentence. | Chọn câu đúng. | I would like to do a course in beauty therapy. | I would like do a course in beauty therapy.; I would like to make a course in beauty therapy. | would like to + V; do a course.
A CV in the UK usually … | CV ở Anh thường … | has no photo or age | must have a photo; is a long essay | Không ảnh, không tuổi.
Choose the correct sentence. | Chọn câu đúng. | I look forward to hearing from you. | I look forward to hear from you.; I’m looking forward hear from you. | look forward to + V-ing.
“Part-time, 25 hours a week, 12-month contract” – what is true? | Điều nào đúng? | The contract ends after a year. | You work 40 hours.; The job is permanent. | 12-month = tạm thời 1 năm.
Choose the correct sentence. | Chọn câu đúng. | If I got the job, I would move to London. | If I would get the job, I would move to London.; If I get the job, I would moved to London. | Loại 2.
Choose the correct sentence. | Chọn câu đúng. | I was offered the job after the second interview. | I offered the job after the second interview.; I was offer the job after the second interview. | Bị động: was offered.

# listen
We’re looking for a part-time stylist, twenty hours a week. | How many hours a week? | Bao nhiêu giờ/tuần? | 20 | 40; 12 | twenty hours. | Chúng tôi tìm thợ tạo kiểu bán thời gian, 20 giờ/tuần.
Please send your CV and cover letter by e-mail. | What should you send? | Phải gửi gì? | CV and cover letter | only a photo; certificates by post | CV + cover letter. | Vui lòng gửi CV và thư xin việc qua email.
The probation period is three months. | How long is probation? | Thử việc bao lâu? | three months | one month; one year | three months. | Thời gian thử việc ba tháng.
The Jobcentre will pay for your English course. | Who pays for the course? | Ai trả tiền khóa học? | the Jobcentre | the employer; you | Jobcentre will pay. | Jobcentre sẽ trả tiền khóa tiếng Anh.
Your qualification has to be recognised first. | What must happen first? | Trước tiên phải làm gì? | recognition of the qualification | an exam; an English test | recognised first. | Bằng của bạn phải được công nhận trước.
We’d like to invite you for an interview on Monday at ten. | When is the interview? | Phỏng vấn khi nào? | Monday 10 a.m. | Tuesday 10 a.m.; Monday 12 | Monday at ten. | Chúng tôi mời bạn phỏng vấn thứ Hai lúc 10 giờ.

# table: Từ vựng tin tuyển dụng
Term | Nghĩa
full-time / part-time | toàn / bán thời gian
permanent / temporary | lâu dài / tạm thời
probation period | thử việc
salary / wage | lương năm / tiền công theo giờ
start immediately | bắt đầu ngay
references | người giới thiệu (xác nhận)

# dialog: Phỏng vấn
Manager: Tell me about your experience. | Kể về kinh nghiệm của chị.
Lan: I’ve worked as a hairdresser for twelve years, six of them in my own salon. | Tôi làm thợ tóc 12 năm, 6 năm ở tiệm riêng.
Manager: Why are you interested in this job? | Vì sao chị quan tâm việc này?
Lan: I’d like to work in a bigger team and do more training. | Tôi muốn làm trong nhóm lớn hơn và học thêm.
Manager: When would you be able to start? | Khi nào chị có thể bắt đầu?
Lan: From the first of March. | Từ ngày 1/3.

# read: Job advert
Style Studio, Manchester, is looking for an experienced hairdresser to start immediately. Full-time, permanent contract. You need a recognised qualification and at least three years’ experience. We offer a competitive salary, free training and a friendly team. Apply with your CV to jobs@stylestudio.co.uk.
# readvi
Style Studio ở Manchester tuyển thợ làm tóc có kinh nghiệm, bắt đầu ngay. Toàn thời gian, hợp đồng lâu dài. Cần bằng được công nhận và ít nhất ba năm kinh nghiệm. Chúng tôi trả lương cạnh tranh, đào tạo miễn phí và đội ngũ thân thiện. Gửi CV tới jobs@stylestudio.co.uk.
# rq
Is the job temporary? | Việc có tạm thời không? | No, permanent. | Yes, six months.; Yes, one year. | „permanent contract“.
How much experience do you need? | Cần bao nhiêu kinh nghiệm? | at least three years | one year; none | „at least three years“.
What do they offer? | Họ có gì? | salary, free training, friendly team | a flat; a car | „competitive salary, free training“.
How do you apply? | Nộp đơn thế nào? | by e-mail with a CV | in person; by post | „Apply with your CV to …“.
`)

const digital = adultLesson({
  id: 'enb1-digital', cefr: 'B1', lang: 'en', icon: '📱', title: { cs: 'Phones, the internet and the news', vi: 'Điện thoại, internet, mạng xã hội, tin tức' },
  theory: [
    { cs: 'contract · pay-as-you-go · data allowance', vi: 'Hợp đồng hoặc trả trước (pay-as-you-go); dung lượng dữ liệu (data allowance).' },
    { cs: 'download · upload · post · share · log in', vi: 'Động từ internet. Log in (động từ) – login (danh từ).' },
    { cs: 'In my opinion … · On the one hand … on the other hand …', vi: 'Nêu ý kiến – dạng bài viết/nói B1 về mạng xã hội.' },
    { cs: 'the news · a news website · fake news', vi: 'Tin tức (news là số ít: The news is …); tin giả.' },
    { cs: 'scam · phishing · strong password', vi: 'Lừa đảo, email giả mạo, mật khẩu mạnh – chủ đề an toàn mạng.' },
  ],
  phrases: [
    { cs: 'My internet hasn’t worked since yesterday.', vi: 'Mạng nhà tôi không chạy từ hôm qua.' },
    { cs: 'How much data is included in the plan?', vi: 'Gói cước gồm bao nhiêu dữ liệu?' },
    { cs: 'I post a photo of the salon on Instagram every day.', vi: 'Mỗi ngày tôi đăng ảnh tiệm lên Instagram.' },
    { cs: 'In my opinion, children spend too much time online.', vi: 'Theo tôi trẻ em lên mạng quá nhiều.' },
  ],
  remember: { cs: 'The news is … (số ít)', vi: 'news không có số nhiều dù có chữ s.' },
  tip: 'Đổi ngôn ngữ điện thoại sang tiếng Anh một tuần để học từ công nghệ.',
  mistakes: ['„The news are bad“ → đúng: „The news is bad“.', '„I login to the app“ → động từ: „I log in to the app“.'],
}, `
# words
mobile phone | điện thoại di động | 📱
contract (phone) | hợp đồng điện thoại
pay-as-you-go | trả trước
data allowance | dung lượng dữ liệu
Wi-Fi | mạng không dây | 📶
download | tải xuống | ⬇️
upload | tải lên | ⬆️
post (online) | đăng bài
share | chia sẻ
log in | đăng nhập
password (online) | mật khẩu | 🔑
privacy | quyền riêng tư
the news | tin tức | 📰
channel | kênh
social media | mạng xã hội
screen | màn hình | 🖥️
battery | pin | 🔋
charge | sạc (pin)
advert (online) | quảng cáo
scam | trò lừa đảo

# easy
My ___ is flat. I need to charge my phone. | Pin hết rồi. Tôi phải sạc. | battery | screen; channel | battery.
Is there ___ here? | Ở đây có Wi-Fi không? | Wi-Fi | battery; channel | Wi-Fi.
What’s the ___ for the Wi-Fi? | Mật khẩu Wi-Fi là gì? | password | privacy; screen | password.
I ___ the app yesterday. | Hôm qua tôi tải ứng dụng. | downloaded | download; downloading | Quá khứ.
I ___ a photo on Instagram every day. | Mỗi ngày tôi đăng một ảnh lên Instagram. | post | posts; posting | I → post.
I watch the ___ every evening. | Tôi xem tin tức mỗi tối. | news | newses; new | the news.
I don’t want a contract. I use ___ . | Tôi không muốn hợp đồng, tôi dùng trả trước. | pay-as-you-go | pay-for-go; go-and-pay | pay-as-you-go.
Please ___ in with your e-mail. | Vui lòng đăng nhập bằng email. | log | login; logged | log in.
There are too many ___ on this website. | Trang này quá nhiều quảng cáo. | adverts | screens; batteries | adverts.
Be careful, this e-mail is a ___ . | Cẩn thận, email này là lừa đảo. | scam | channel; share | scam.

# medium
I’ve already ___ the photos. | Tôi đã tải ảnh lên rồi. | uploaded | upload; uploading | have + V3.
I’ve used all my ___ allowance. The internet is slow. | Tôi dùng hết dữ liệu, mạng chậm. | data | date; dates | data allowance.
In my ___ , phones are dangerous for young children. | Theo tôi điện thoại nguy hiểm cho trẻ nhỏ. | opinion | mind of; thinking | In my opinion.
The news ___ very bad today. | Tin tức hôm nay rất xấu. | is | are; were | news + is.
On the one hand it’s useful; on the ___ hand it’s addictive. | Một mặt hữu ích, mặt khác gây nghiện. | other | another; second | on the other hand.
Don’t share fake ___ ! Check the source first. | Đừng chia sẻ tin giả! | news | newses; new | fake news.
My internet hasn’t worked ___ yesterday. | Mạng không chạy từ hôm qua. | since | for; from ago | since.
How much data is ___ in the plan? | Gói gồm bao nhiêu dữ liệu? | included | include; including | is included.
I’m worried about my ___ on social media. | Tôi lo về quyền riêng tư trên mạng xã hội. | privacy | private; privates | privacy.
I ___ the link with you yesterday. | Hôm qua tôi đã chia sẻ link cho bạn. | shared | share; sharing | Quá khứ.

# hard
Choose the correct sentence. | Chọn câu đúng. | I think children under ten shouldn’t have their own smartphone. | I think children under ten shouldn’t to have their own smartphone.; I think that children under ten don’t should have own smartphone. | shouldn’t + V.
Choose the correct sentence. | Chọn câu đúng. | The news is on at six o’clock. | The news are on at six o’clock.; The new is on at six o’clock. | news số ít.
Which sentence is a counter-argument? | Câu nào là luận điểm phản đối? | On the other hand, many people spend too much time online. | The internet is very useful.; You can find information quickly. | on the other hand.
“The video went viral” means … | Câu này nghĩa là … | a very large number of people shared it | it had a virus; nobody watched it | viral = lan truyền.
Choose the correct sentence. | Chọn câu đúng. | Before you share something, you should check if it’s true. | Before you share something, you should to check if it’s true.; Before sharing something, you should checking if true. | should + V.
Someone calls and asks for your password. You say: | Có người gọi hỏi mật khẩu. Bạn nói: | No, I never give my password to anyone. | Sure, it’s 1234.; I’ll send it by text. | Không bao giờ đưa mật khẩu.
Choose the correct sentence. | Chọn câu đúng. | If the Wi-Fi doesn’t work, I restart the router. | If the Wi-Fi won’t work, I restarted the router.; If the Wi-Fi doesn’t work, I restarts the router. | Loại 0.
“The contract has a minimum term of 24 months” means … | Câu này nghĩa là … | you can cancel only after two years | it ends after 24 days; you get 24 GB | minimum term = thời hạn tối thiểu.
Choose the correct sentence. | Chọn câu đúng. | Phishing e-mails are used to steal passwords. | Phishing e-mails are use to steal passwords.; Phishing e-mails used to stealing passwords. | Bị động: are used to + V.
Choose a good answer: “How do you get the news?” | Câu trả lời phù hợp: | I usually read the BBC News app. | I’ve got a phone.; News is bad. | Trả lời đúng câu hỏi.

# listen
The plan costs twelve pounds a month with twenty gigabytes. | How much data is included? | Bao nhiêu dữ liệu? | 20 GB | 12 GB; 2 GB | twenty gigabytes. | Gói cước 12 bảng/tháng, 20 GB.
The Wi-Fi password is on the card at reception. | Where is the password? | Mật khẩu ở đâu? | at reception | on the door; in the phone | at reception. | Mật khẩu Wi-Fi ghi trên thẻ ở quầy lễ tân.
My son can only play on his phone for one hour a day. | How long can the son play? | Con được chơi bao lâu? | one hour a day | two hours; as long as he likes | one hour. | Con trai tôi chỉ được chơi điện thoại một tiếng mỗi ngày.
Please download the bill from your online account. | Where can you get the bill? | Lấy hóa đơn ở đâu? | online account | by post; in the shop | online account. | Vui lòng tải hóa đơn từ tài khoản online.
Our internet hasn’t worked since last night. | Since when is there no internet? | Mất mạng từ khi nào? | since last night | since this morning; for a week | since last night. | Mạng nhà tôi không chạy từ tối qua.
That story is fake, please don’t share it. | What shouldn’t you do? | Không nên làm gì? | share the story | read the news; charge the phone | don’t share it. | Tin đó giả, xin đừng chia sẻ.

# table: Động từ internet
Verb | Past | Example
download | downloaded | I downloaded the app.
upload | uploaded | She uploaded the photos.
post | posted | We posted a video.
share | shared | He shared the link.
log in | logged in | I logged in with my e-mail.

# dialog: Gọi tổng đài nhà mạng
Lan: Hello, my broadband hasn’t worked since yesterday. | Xin chào, mạng nhà tôi không chạy từ hôm qua.
Agent: Have you tried restarting the router? | Chị đã thử khởi động lại router chưa?
Lan: Yes, twice. The light is flashing red. | Rồi, hai lần. Đèn nháy đỏ.
Agent: Then we’ll send an engineer tomorrow. Is ten o’clock OK? | Vậy mai chúng tôi cử kỹ thuật viên. 10 giờ được không?
Lan: Yes, that’s fine. | Được.

# read: Letter to the editor: phones for children?
Many parents wonder when their child should have a mobile phone. On the one hand, a phone means children can contact their parents if something happens. On the other hand, they often spend too much time on games and social media. In my opinion, a simple phone without internet is enough for primary school children. From about twelve, parents can discuss a smartphone with clear rules.
# readvi
Nhiều phụ huynh băn khoăn khi nào con nên có điện thoại. Một mặt, có điện thoại trẻ liên lạc được với bố mẹ khi có chuyện. Mặt khác, trẻ hay dành quá nhiều thời gian cho game và mạng xã hội. Theo tôi, học sinh tiểu học chỉ cần điện thoại đơn giản không có internet. Từ khoảng 12 tuổi, bố mẹ có thể bàn đến smartphone với quy tắc rõ ràng.
# rq
What is one advantage of a phone? | Một ưu điểm của điện thoại? | children can contact their parents | they play more; it is cheap | „can contact their parents“.
What is one disadvantage? | Một nhược điểm? | too much time on games | too expensive; too heavy | „too much time on games“.
What does the writer suggest for primary children? | Tác giả khuyên gì cho trẻ tiểu học? | a simple phone without internet | a smartphone; no phone at all | „simple phone without internet“.
From what age a smartphone? | Từ mấy tuổi có smartphone? | about twelve, with rules | six; eighteen | „From about twelve“.
`)

const uklife = adultLesson({
  id: 'enb1-uklife', cefr: 'B1', lang: 'en', icon: '🇬🇧', title: { cs: 'Life in the UK – government, rights and values', vi: 'Kiến thức xã hội Anh – nhà nước, quyền và giá trị (Life in the UK)' },
  theory: [
    { cs: 'The UK = England, Scotland, Wales and Northern Ireland', vi: 'Vương quốc Anh gồm 4 xứ: Anh, Scotland, xứ Wales, Bắc Ireland. Thủ đô: London.' },
    { cs: 'a constitutional monarchy · Parliament: House of Commons and House of Lords', vi: 'Quân chủ lập hiến – nhà vua là nguyên thủ, chính phủ do Thủ tướng đứng đầu; quốc hội gồm Hạ viện và Thượng viện.' },
    { cs: 'democracy · the rule of law · individual liberty · tolerance', vi: 'Các giá trị cơ bản được nhấn mạnh trong bài thi Life in the UK: dân chủ, pháp quyền, tự do cá nhân, khoan dung.' },
    { cs: 'You can vote in general elections from 18.', vi: 'Bầu cử quốc hội ở Anh từ 18 tuổi (Scotland và Wales cho bầu cử địa phương từ 16).' },
    { cs: 'The Life in the UK test: 24 questions, pass mark 75 %.', vi: 'Bài thi bắt buộc khi xin định cư lâu dài hoặc quốc tịch: 24 câu, cần đúng 18 câu (75 %).' },
  ],
  phrases: [
    { cs: 'In the UK, men and women have equal rights.', vi: 'Ở Anh nam và nữ có quyền ngang nhau.' },
    { cs: 'Everyone is equal before the law.', vi: 'Mọi người bình đẳng trước pháp luật.' },
    { cs: 'You must not discriminate against people because of their religion.', vi: 'Không được phân biệt đối xử vì tôn giáo.' },
    { cs: 'In an emergency, call 999.', vi: 'Khi khẩn cấp gọi 999.' },
  ],
  remember: { cs: 'UK = 4 nations · capital London · vote from 18 · 999', vi: 'Kiến thức nền cho bài thi Life in the UK.' },
  tip: 'Sách chính thức „Life in the UK: A Guide for New Residents“ là nguồn ra đề duy nhất – nên đọc kèm bài này.',
  mistakes: ['Nhầm England = UK → England chỉ là một trong bốn xứ.', 'Nghĩ nhà vua làm luật → luật do Parliament thông qua.'],
}, `
# words
government | chính phủ
Parliament | quốc hội
Prime Minister | thủ tướng
monarch | quốc vương | 👑
election | cuộc bầu cử | 🗳️
vote | bỏ phiếu
law | luật pháp
the rule of law | pháp quyền
rights | các quyền
responsibilities | trách nhiệm
equality | sự bình đẳng
freedom of speech | tự do ngôn luận
religion | tôn giáo
court | tòa án | ⚖️
police | cảnh sát | 👮
citizenship | quốc tịch
settlement | định cư lâu dài
volunteer | tình nguyện viên
bank holiday | ngày nghỉ lễ ngân hàng | 🎉
tolerance | sự khoan dung

# easy
The capital of the UK is ___ . | Thủ đô Vương quốc Anh là … | London | Manchester; Edinburgh | London.
The UK has four ___ . | Vương quốc Anh có bốn xứ. | nations | states; capitals | four nations.
The head of the government is the Prime ___ . | Người đứng đầu chính phủ là Thủ tướng. | Minister | President; King | Prime Minister.
In a democracy, people ___ in elections. | Trong nền dân chủ người dân bỏ phiếu. | vote | pay; work | vote.
In an emergency, call ___ . | Khẩn cấp gọi … | 999 | 112 only; 111 police | 999.
Men and women have equal ___ . | Nam nữ có quyền ngang nhau. | rights | wrongs; jobs only | rights.
The ___ decides if someone is guilty. | Tòa án quyết định ai có tội. | court | police; Parliament | court.
A day off for everyone in May is a bank ___ . | Ngày nghỉ chung tháng Năm là bank holiday. | holiday | day off; free | bank holiday.
People who help without pay are ___ . | Người giúp không công là tình nguyện viên. | volunteers | employees; ministers | volunteers.
Everyone is equal before the ___ . | Mọi người bình đẳng trước pháp luật. | law | court room; police | before the law.

# medium
In the UK, you can vote in general elections from the age of ___ . | Ở Anh bầu cử quốc hội từ … tuổi. | 18 | 16; 21 | 18.
The UK Parliament has the House of Commons and the House of ___ . | Quốc hội Anh gồm Hạ viện và … | Lords | Kings; Senate | House of Lords.
The UK is a constitutional ___ . | Anh là nước quân chủ lập hiến. | monarchy | republic; dictatorship | constitutional monarchy.
You need to pass the Life in the UK test for ___ or citizenship. | Cần đậu bài thi để định cư hoặc nhập tịch. | settlement | holiday; school | settlement.
Freedom of ___ means you can say what you think. | Tự do ngôn luận. | speech | religion; movement | freedom of speech.
Accepting people with different beliefs is called ___ . | Chấp nhận người khác niềm tin gọi là khoan dung. | tolerance | equality only; election | tolerance.
The ___ of law means everyone must follow the law. | Pháp quyền nghĩa là ai cũng phải tuân thủ luật. | rule | role; ruler | the rule of law.
Paying taxes is one of our ___ . | Đóng thuế là một trách nhiệm. | responsibilities | rights; holidays | responsibilities.
The pass mark of the Life in the UK test is ___ . | Điểm đậu bài thi Life in the UK là … | 75 % | 50 %; 60 % | 75 % (18/24).
It is illegal to ___ against someone because of their religion. | Phân biệt đối xử vì tôn giáo là phạm pháp. | discriminate | discuss; distribute | discriminate against.

# hard
Which statement about the UK is true? | Điều nào đúng về Vương quốc Anh? | It is made up of England, Scotland, Wales and Northern Ireland. | It is the same as England.; It has sixteen federal states. | 4 nations.
Which is a fundamental value of British life? | Đâu là giá trị nền tảng? | the rule of law | always agreeing with the government; having one religion | Democracy, rule of law, liberty, tolerance.
Who makes the laws in the UK? | Ai làm luật ở Anh? | Parliament | the monarch alone; the police | Parliament.
Choose the correct sentence. | Chọn câu đúng. | Everyone has the right to practise their religion. | Everyone have the right to practise their religion.; Everyone has right practise their religion. | everyone + has; the right to + V.
How many questions does the Life in the UK test have? | Bài thi có bao nhiêu câu? | 24 | 30; 50 | 24 câu, 45 phút.
Choose the correct sentence. | Chọn câu đúng. | Members of Parliament are elected every five years at the latest. | Members of Parliament elect every five years.; Members of Parliament are elect every five years. | Bị động: are elected.
What is domestic violence in the UK? | Bạo lực gia đình ở Anh là gì? | a serious crime | a private family matter; allowed if no injury | Tội nghiêm trọng.
Choose the correct sentence. | Chọn câu đúng. | If you live in the UK, you have to obey its laws. | If you live in the UK, you have obey its laws.; If you will live in the UK, you must to obey its laws. | have to + V.
“Jury service” means … | „Jury service“ nghĩa là … | ordinary citizens help decide court cases | working as a police officer; volunteering at school | Bồi thẩm đoàn.
Which number is for non-emergency police? | Số cảnh sát không khẩn cấp? | 101 | 999; 111 | 101 (111 = tư vấn y tế).

# listen
The UK is made up of four nations. | How many nations? | Mấy xứ? | four | three; five | four nations. | Vương quốc Anh gồm bốn xứ.
You can vote in general elections when you are eighteen. | From what age can you vote? | Bầu cử từ mấy tuổi? | 18 | 16; 21 | eighteen. | Bầu cử quốc hội khi đủ 18 tuổi.
The test has twenty-four questions and you need eighteen right. | How many correct answers do you need? | Cần đúng bao nhiêu câu? | 18 | 24; 12 | eighteen. | Bài thi 24 câu, cần đúng 18 câu.
For medical advice that is not an emergency, call one-one-one. | What is 111 for? | Số 111 dùng làm gì? | non-urgent medical advice | police emergencies; fire | 111 medical. | Tư vấn y tế không khẩn cấp gọi 111.
Christmas Day and Boxing Day are bank holidays. | What are Christmas Day and Boxing Day? | Hai ngày này là gì? | bank holidays | working days; school days | bank holidays. | Lễ Giáng sinh và ngày 26/12 là ngày nghỉ lễ.
Many people volunteer at charity shops. | Where do many people volunteer? | Nhiều người làm tình nguyện ở đâu? | charity shops | banks; Parliament | charity shops. | Nhiều người làm tình nguyện ở cửa hàng từ thiện.

# table: Vương quốc Anh – thông tin cơ bản
Topic | Fact
Nations | England, Scotland, Wales, Northern Ireland
Capital | London
Government | constitutional monarchy, Prime Minister
Parliament | House of Commons + House of Lords
Voting age | 18 (general elections)
Emergency | 999 · non-emergency police 101 · NHS advice 111

# dialog: Ôn thi Life in the UK
Anna: Are you ready for the Life in the UK test? | Chị sẵn sàng thi Life in the UK chưa?
Lan: Almost. I keep mixing up the House of Commons and the House of Lords. | Gần rồi. Chị cứ nhầm Hạ viện với Thượng viện.
Anna: The Commons is elected; the Lords isn’t. | Hạ viện do dân bầu, Thượng viện thì không.
Lan: Thanks! And I need eighteen out of twenty-four, right? | Cảm ơn! Và chị cần đúng 18/24 phải không?
Anna: Exactly. You’ll be fine. | Đúng rồi. Chị sẽ ổn thôi.

# read: British values
People from many backgrounds live together in the UK. Shared values make this possible: democracy, the rule of law, individual liberty and tolerance of those with different faiths and beliefs. Everyone has rights, such as freedom of speech, but also responsibilities, such as obeying the law, paying taxes and treating others fairly. Discrimination because of gender, race, religion or sexuality is against the law.
# readvi
Người từ nhiều nguồn gốc cùng sống ở Anh. Điều đó có được nhờ các giá trị chung: dân chủ, pháp quyền, tự do cá nhân và khoan dung với người khác đức tin. Ai cũng có quyền, như tự do ngôn luận, nhưng cũng có trách nhiệm như tuân thủ pháp luật, đóng thuế và đối xử công bằng với người khác. Phân biệt đối xử vì giới tính, chủng tộc, tôn giáo hay xu hướng tính dục là phạm pháp.
# rq
What makes living together possible? | Điều gì giúp chung sống? | shared values | one language only; one religion | „Shared values“.
Which value is mentioned? | Giá trị nào được nêu? | tolerance | wealth; obedience to the King | „tolerance“.
Name one responsibility. | Nêu một trách nhiệm. | paying taxes | voting for one party; going to church | „paying taxes“.
What is against the law? | Điều gì là phạm pháp? | discrimination | free speech; volunteering | „Discrimination … is against the law“.
`)

export const EN_EXTRA = { A2: [council, school], B1: [money, jobs, digital, uklife] }
