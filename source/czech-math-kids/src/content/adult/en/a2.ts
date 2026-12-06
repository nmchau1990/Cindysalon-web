// Tiếng Anh người lớn – A2 (Elementary): quá khứ, tương lai, so sánh, sức khỏe, công việc, đi lại
import { adultLesson } from '../engine'

const past = adultLesson({
  id: 'ena2-past', cefr: 'A2', lang: 'en', icon: '⏪', title: { cs: 'Last weekend – past simple', vi: 'Cuối tuần trước – thì quá khứ đơn' },
  theory: [
    { cs: 'I worked · she cooked · we visited', vi: 'Quá khứ đơn = việc đã xong trong quá khứ. Động từ có quy tắc thêm -ed (work → worked). Tận cùng e chỉ thêm d (live → lived), phụ âm + y → ied (study → studied).' },
    { cs: 'go → went · have → had · buy → bought · see → saw', vi: 'Động từ bất quy tắc phải học thuộc: go/went, have/had, make/made, buy/bought, see/saw, get/got, come/came, take/took.' },
    { cs: 'I didn’t work yesterday. · Did you see the film?', vi: 'Phủ định và câu hỏi: didn’t / Did + động từ NGUYÊN MẪU (không -ed, không dạng bất quy tắc).' },
    { cs: 'I was tired. · They were at home. · Was it good?', vi: '„To be“ quá khứ: I/he/she/it was, you/we/they were. Phủ định wasn’t / weren’t.' },
    { cs: 'yesterday · last week · two days ago · in 2020', vi: 'Mốc quá khứ: yesterday (hôm qua), last week/month/year, … ago (cách đây …), in + năm.' },
  ],
  phrases: [
    { cs: 'Last weekend we went to Vienna.', vi: 'Cuối tuần trước chúng tôi đi Vienna.' },
    { cs: 'I didn’t sleep well last night.', vi: 'Đêm qua tôi ngủ không ngon.' },
    { cs: 'What did you do yesterday?', vi: 'Hôm qua bạn đã làm gì?' },
    { cs: 'I came to the Czech Republic ten years ago.', vi: 'Tôi sang Séc cách đây mười năm.' },
  ],
  remember: { cs: 'Did you go? – I didn’t go. (KHÔNG: did you went)', vi: 'Sau did / didn’t luôn là động từ nguyên mẫu.' },
  tip: 'Mỗi tối viết 3 câu về việc bạn đã làm trong ngày. Học 5 động từ bất quy tắc mỗi ngày.',
  mistakes: ['„Did you went?“ → đúng: „Did you go?“.', '„I goed“ → đúng: „I went“.', '„We was“ → đúng: „We were“.'],
}, `
# words
yesterday | hôm qua
last week | tuần trước
ago | cách đây
went | đã đi (go)
had | đã có / đã ăn (have)
bought | đã mua (buy)
saw | đã thấy / đã xem (see)
made | đã làm ra (make)
came | đã đến (come)
took | đã lấy / đã đưa (take)
visit | thăm | 🧳
holiday | kỳ nghỉ | 🏖️
trip | chuyến đi | 🚆
weekend | ngày cuối tuần
tired | mệt | 😴
born | được sinh ra | 👶
move | chuyển nhà / chuyển đi | 📦
weather | thời tiết | 🌤️
lake | hồ | 🏞️
mountains | núi | ⛰️

# easy
Yesterday I ___ (work) late. | Hôm qua tôi làm muộn. | worked | work; works | có quy tắc: + ed.
We ___ to Vienna last weekend. | Cuối tuần trước chúng tôi đi Vienna. | went | goed; go | go → went.
I ___ a new phone last week. | Tuần trước tôi mua điện thoại mới. | bought | buyed; buy | buy → bought.
She ___ tired yesterday. | Hôm qua cô ấy mệt. | was | were; is | she → was.
They ___ at home last night. | Tối qua họ ở nhà. | were | was; are | they → were.
I came here five years ___ . | Tôi đến đây cách đây 5 năm. | ago | last; before | … ago = cách đây.
We ___ dinner at a restaurant. | Chúng tôi ăn tối ở nhà hàng. | had | haved; have | have → had.
I ___ my parents in July. | Tháng Bảy tôi thăm bố mẹ. | visited | visit; visitted | visit → visited.
___ week I was in Prague. | Tuần trước tôi ở Praha. | Last | Ago; Yesterday | last week.
I was ___ in Vietnam. | Tôi sinh ra ở Việt Nam. | born | birth; borned | be born = được sinh ra.

# medium
I ___ go out yesterday. | Hôm qua tôi không ra ngoài. | didn’t | don’t; wasn’t | Quá khứ phủ định: didn’t + nguyên mẫu.
Did you ___ the film? | Bạn đã xem phim chưa? | see | saw; seen | Did + nguyên mẫu.
Where ___ you go on holiday? | Bạn đi nghỉ ở đâu? | did | do; were | Câu hỏi quá khứ: did.
___ the weather good? | Thời tiết có đẹp không? | Was | Were; Did | the weather = it → was.
She ___ (study) English last year. | Năm ngoái cô ấy học tiếng Anh. | studied | studyed; studies | phụ âm + y → ied.
We ___ (stop) at a café. | Chúng tôi dừng ở quán cà phê. | stopped | stoped; stopt | Nhân đôi phụ âm: stop → stopped.
Did you like it? – Yes, I ___ . | Bạn có thích không? – Có. | did | liked; was | Trả lời ngắn: Yes, I did.
The children ___ very happy. | Bọn trẻ rất vui. | were | was; did | children → were.
He ___ (take) the train to Linz. | Anh ấy đi tàu tới Linz. | took | taked; takes | take → took.
I ___ (make) a cake for her birthday. | Tôi làm bánh cho sinh nhật cô ấy. | made | maked; make | make → made.

# hard
Choose the correct sentence. | Chọn câu đúng. | Did you go to work yesterday? | Did you went to work yesterday?; Do you went to work yesterday? | did + nguyên mẫu.
Choose the correct sentence. | Chọn câu đúng. | We didn’t have time. | We didn’t had time.; We not had time. | didn’t + have.
Choose the correct sentence. | Chọn câu đúng. | I was at the doctor’s last Monday. | I was at the doctor’s on last Monday.; I were at the doctor’s last Monday. | last Monday (không có on).
“When did you come to Austria?” – ___ | „Bạn sang Áo khi nào?“ | In 2015. | For 2015.; Since 2015. | Mốc quá khứ: in + năm.
Choose the correct question. | Chọn câu hỏi đúng. | What did she buy? | What she bought?; What did she bought? | Wh- + did + chủ ngữ + nguyên mẫu.
Past of “think” is … | Quá khứ của „think“ là … | thought | thinked; thank | think → thought.
Past of “get” is … | Quá khứ của „get“ là … | got | getted; gave | get → got.
Choose the correct sentence. | Chọn câu đúng. | They weren’t at the party. | They wasn’t at the party.; They didn’t at the party. | they → weren’t.
How was your weekend? – ___ | Cuối tuần của bạn thế nào? | It was great, thanks. | It is great.; I go to the lake. | Trả lời bằng quá khứ.
I ___ in Hanoi until 2014, then I moved to Prague. | Tôi sống ở Hà Nội đến 2014 rồi chuyển sang Praha. | lived | live; have lived | Việc đã kết thúc → quá khứ đơn.

# listen
Last weekend we went to the lake with the children. | Where did they go? | Họ đã đi đâu? | to the lake | to the mountains; to Vienna | went to the lake. | Cuối tuần trước chúng tôi ra hồ cùng các con.
I didn’t go to work yesterday, I was ill. | Why didn’t the person go to work? | Vì sao người này không đi làm? | was ill | was on holiday; was tired | I was ill = tôi ốm. | Hôm qua tôi không đi làm, tôi bị ốm.
I came to Austria in 2016. | When did the person come? | Người này đến Áo khi nào? | 2016 | 2006; 2015 | twenty sixteen. | Tôi đến Áo năm 2016.
We had pizza and the kids had ice cream. | What did the kids eat? | Bọn trẻ ăn gì? | ice cream | pizza; cake | kids had ice cream. | Chúng tôi ăn pizza còn bọn trẻ ăn kem.
The weather was terrible, it rained all day. | How was the weather? | Thời tiết thế nào? | bad and rainy | sunny; cold but dry | terrible, rained. | Thời tiết rất tệ, mưa cả ngày.
She bought a dress, but she didn’t buy shoes. | What did she buy? | Cô ấy đã mua gì? | a dress | shoes; a dress and shoes | didn’t buy shoes. | Cô ấy mua một chiếc váy nhưng không mua giày.

# table: Động từ bất quy tắc thường gặp
Nguyên mẫu | Quá khứ | Nghĩa
go | went | đi
have | had | có / ăn
buy | bought | mua
see | saw | thấy, xem
make | made | làm ra
come | came | đến
take | took | lấy, đưa
get | got | nhận, được
say | said | nói

# dialog: Thứ Hai ở tiệm
Anna: Hi Lan! How was your weekend? | Chào Lan! Cuối tuần thế nào?
Lan: It was lovely. We went to Lake Lipno. | Rất tuyệt. Nhà em đi hồ Lipno.
Anna: Did you swim? | Có bơi không?
Lan: No, the water was too cold! We had a picnic. | Không, nước lạnh quá! Nhà em đi picnic.
Anna: Sounds nice. I stayed at home and cleaned the flat. | Nghe hay đấy. Chị ở nhà dọn nhà.

# read: My story
I was born in Hai Phong in 1988. I studied economics in Hanoi. In 2012 I moved to Prague and worked in a shop. Three years later I met my husband. In 2018 we opened a nail salon in a small town near the Austrian border. It was hard at first, but now we have many customers.
# readvi
Tôi sinh ra ở Hải Phòng năm 1988. Tôi học kinh tế ở Hà Nội. Năm 2012 tôi chuyển sang Praha và làm ở một cửa hàng. Ba năm sau tôi gặp chồng tôi. Năm 2018 chúng tôi mở tiệm nail ở một thị trấn nhỏ gần biên giới Áo. Lúc đầu rất vất vả nhưng giờ chúng tôi có nhiều khách.
# rq
Where did she study? | Cô ấy học ở đâu? | in Hanoi | in Hai Phong; in Prague | „studied economics in Hanoi“.
When did she meet her husband? | Cô ấy gặp chồng khi nào? | in 2015 | in 2012; in 2018 | 2012 + 3 năm = 2015.
What did they open? | Họ mở gì? | a nail salon | a shop; a restaurant | „opened a nail salon“.
Was it easy at first? | Lúc đầu có dễ không? | No, it was hard. | Yes, very easy.; We don’t know. | „It was hard at first“.
`)

const future = adultLesson({
  id: 'ena2-future', cefr: 'A2', lang: 'en', icon: '🗓️', title: { cs: 'Plans – going to, will, present continuous', vi: 'Kế hoạch – going to, will, hiện tại tiếp diễn cho tương lai' },
  theory: [
    { cs: 'I’m going to visit my sister in summer.', vi: '„be going to“ + nguyên mẫu = dự định đã quyết từ trước.' },
    { cs: 'I’m meeting Anna on Friday at 7.', vi: 'Hiện tại tiếp diễn (am/is/are + V-ing) cho lịch hẹn cụ thể đã sắp xếp (có giờ, có người).' },
    { cs: 'I’ll call you back. · It will rain tomorrow.', vi: '„will“ + nguyên mẫu: quyết định ngay lúc nói, lời hứa, dự đoán. Phủ định: won’t (= will not).' },
    { cs: 'Shall I open the window? · I’ll help you.', vi: 'Đề nghị giúp: Shall I …? / I’ll …' },
    { cs: 'tomorrow · next week · in two days · soon', vi: 'Mốc tương lai: tomorrow, next week/month/year, in + khoảng thời gian (in two days = hai ngày nữa).' },
  ],
  phrases: [
    { cs: 'What are you doing this weekend?', vi: 'Cuối tuần này bạn làm gì?' },
    { cs: 'We’re going to open a second salon next year.', vi: 'Năm sau chúng tôi định mở tiệm thứ hai.' },
    { cs: 'Don’t worry, I’ll do it.', vi: 'Đừng lo, tôi sẽ làm.' },
    { cs: 'I’m sorry, I won’t be there on time.', vi: 'Xin lỗi, tôi sẽ không đến kịp giờ.' },
  ],
  remember: { cs: 'dự định → going to · lịch hẹn → am/is/are + -ing · quyết định ngay → will', vi: 'Ba cách nói tương lai thường gặp.' },
  tip: 'Viết kế hoạch tuần tới bằng tiếng Anh: On Monday I’m … / Next month I’m going to …',
  mistakes: ['„I will to go“ → đúng: „I will go“.', '„I going to visit“ → thiếu am: „I’m going to visit“.'],
}, `
# words
tomorrow | ngày mai
next year | năm sau
plan | kế hoạch | 📝
summer | mùa hè | ☀️
winter | mùa đông | ❄️
soon | sắp / chẳng bao lâu
appointment | cuộc hẹn | 📅
party | bữa tiệc | 🎉
invite | mời | ✉️
meet | gặp
call | gọi điện | 📞
promise | lời hứa / hứa
rain | mưa | 🌧️
open | mở
learn | học
save money | tiết kiệm tiền | 🐷
course | khóa học | 🎓
probably | có lẽ
decide | quyết định
abroad | ở nước ngoài | ✈️

# easy
I’m going ___ visit my parents. | Tôi định đi thăm bố mẹ. | to | for; at | be going to + V.
It ___ rain tomorrow. | Mai trời sẽ mưa. | will | is; going | will + V.
I ___ call you later. | Lát nữa tôi sẽ gọi cho bạn. | ’ll | ’m; ’d | I’ll = I will.
We’re ___ a party on Saturday. | Thứ Bảy chúng tôi tổ chức tiệc. | having | have; had | Lịch đã sắp xếp: be + V-ing.
See you ___ ! | Hẹn gặp mai! | tomorrow | yesterday; ago | tomorrow = ngày mai.
___ year we’re going to travel abroad. | Năm sau chúng tôi định đi nước ngoài. | Next | Last; Ago | next year.
I ___ be late, I promise. | Tôi sẽ không muộn, tôi hứa. | won’t | don’t; willn’t | won’t = will not.
She is going ___ a course. | Cô ấy định học một khóa. | to start | start; starting | going to + nguyên mẫu.
The new salon will open ___ . | Tiệm mới sẽ sớm khai trương. | soon | ago; yesterday | soon = sắp.
We’re going to ___ money for a car. | Chúng tôi định tiết kiệm mua xe. | save | saving; saved | going to + nguyên mẫu.

# medium
What ___ you doing tonight? | Tối nay bạn làm gì? | are | do; will | Lịch hẹn: What are you doing …?
The phone is ringing. – I ___ answer it. | Điện thoại reo. – Tôi sẽ nghe. | ’ll | ’m going to; ’m | Quyết định ngay lúc nói → will.
___ I carry your bag? | Để tôi xách túi cho bạn nhé? | Shall | Will; Do | Đề nghị giúp: Shall I …?
I’m seeing the doctor ___ Tuesday. | Thứ Ba tôi đi khám. | on | at; in | on + thứ.
We’ll be back ___ two hours. | Hai tiếng nữa chúng tôi về. | in | after; for | in + thời gian = … nữa.
I think it ___ be sunny tomorrow. | Tôi nghĩ mai trời nắng. | will | is going; does | Dự đoán theo ý kiến: I think … will.
Look at those clouds! It’s ___ rain. | Nhìn mây kìa! Sắp mưa rồi. | going to | will to; goes to | Có dấu hiệu rõ → going to.
Are you going to ___ the course? | Bạn có định học khóa đó không? | take | taking; took | going to + nguyên mẫu.
She ___ come to the party, she’s busy. | Cô ấy sẽ không đến tiệc, cô ấy bận. | won’t | doesn’t; isn’t | won’t + V.
He ___ to call me back. He forgot. | Anh ấy hứa gọi lại cho tôi. Anh ấy quên. | promised | promise; promising | Quá khứ: promised.

# hard
Choose the correct sentence. | Chọn câu đúng. | I’m going to learn English next year. | I going to learn English next year.; I’m going learn English next year. | am going to + V.
Choose the correct sentence. | Chọn câu đúng. | I’ll help you with the bags. | I help you with the bags tomorrow will.; I will to help you. | will + nguyên mẫu.
Choose the best answer: “I’m hungry.” – | „Tôi đói.“ – | I’ll make you a sandwich. | I make you a sandwich yesterday.; I’m going to made a sandwich. | Đề nghị ngay → I’ll.
Your appointment is fixed: Friday 3 p.m. You say: | Lịch hẹn đã chốt: thứ Sáu 3 giờ. | I’m having my hair cut on Friday. | I will have my hair cut maybe.; I have cut my hair Friday. | Lịch đã sắp xếp → hiện tại tiếp diễn.
Choose the correct question. | Chọn câu hỏi đúng. | Will you be at home tonight? | Do you will be at home tonight?; Will you are at home tonight? | Will + chủ ngữ + V.
“Will you help me?” – “Of course I ___ .” | „Bạn giúp tôi nhé?“ – „Tất nhiên rồi.“ | will | do; am | Trả lời ngắn: I will.
in two weeks = | in two weeks = | two weeks from now | two weeks ago; for two weeks | in + thời gian = sau … nữa.
Choose the correct sentence. | Chọn câu đúng. | We aren’t going to sell the car. | We don’t going to sell the car.; We aren’t go to sell the car. | Phủ định: aren’t going to.
Choose the correct sentence. | Chọn câu đúng. | What time are you leaving tomorrow? | What time do you leaving tomorrow?; What time you leave tomorrow? | are + V-ing.
“Shall we go for a walk?” means: | „Shall we go for a walk?“ nghĩa là: | a suggestion | a question about the past; an order | Shall we …? = rủ, gợi ý.

# listen
Next month we’re going to visit my parents in Vietnam. | What are they going to do next month? | Tháng sau họ định làm gì? | visit Vietnam | open a salon; start a course | going to visit … Vietnam. | Tháng sau chúng tôi định về thăm bố mẹ ở Việt Nam.
I’m meeting Anna at the café at five. | When is the meeting? | Cuộc gặp lúc mấy giờ? | at five | at nine; at half past five | at five. | Tôi gặp Anna ở quán cà phê lúc năm giờ.
Don’t worry, I’ll pick up the children. | Who will pick up the children? | Ai sẽ đón bọn trẻ? | the speaker | the grandmother; nobody | I’ll pick up. | Đừng lo, anh sẽ đón các con.
It’s going to snow tonight, so drive carefully. | What’s the weather going to be? | Thời tiết sẽ thế nào? | snow | rain; sunny | going to snow. | Tối nay sẽ có tuyết, lái xe cẩn thận nhé.
Sorry, I won’t be at work tomorrow. | Will the person be at work tomorrow? | Mai người này có đi làm không? | no | yes; only in the morning | won’t be. | Xin lỗi, mai tôi sẽ không đi làm.
We’re going to open at eight next week, not at nine. | What time will they open next week? | Tuần sau mấy giờ mở cửa? | at eight | at nine; at ten | open at eight. | Tuần sau chúng tôi mở cửa lúc 8 giờ, không phải 9 giờ.

# table: Ba cách nói tương lai
Dạng | Dùng khi | Ví dụ
be going to + V | dự định đã quyết | I’m going to buy a car.
am/is/are + V-ing | lịch hẹn đã sắp xếp | I’m meeting Tom at 6.
will + V | quyết định ngay, hứa, dự đoán | I’ll call you. / It will be cold.

# dialog: Rủ đi chơi
Tom: What are you doing on Saturday? | Thứ Bảy em làm gì?
Lan: I’m working until twelve. Then I’m free. | Em làm đến 12 giờ. Sau đó rảnh.
Tom: Shall we go to the cinema? | Mình đi xem phim nhé?
Lan: Good idea! I’ll check the times online. | Ý hay! Em sẽ xem giờ chiếu trên mạng.
Tom: Great. I’m going to invite Anna too. | Tuyệt. Anh định rủ cả Anna nữa.

# read: Plans for next year
Next year is going to be busy for Lan and Minh. They are going to open a second salon in Rohrbach. Lan is going to start an English course in January, because many tourists come to the salon. Minh thinks they will need two new employees. In summer they are going to travel to Vietnam for three weeks.
# readvi
Năm sau Lan và Minh sẽ rất bận. Họ định mở tiệm thứ hai ở Rohrbach. Lan định học một khóa tiếng Anh vào tháng Một vì nhiều khách du lịch đến tiệm. Minh nghĩ họ sẽ cần hai nhân viên mới. Mùa hè họ định về Việt Nam ba tuần.
# rq
Where are they going to open a new salon? | Họ định mở tiệm mới ở đâu? | in Rohrbach | in Linz; in Vietnam | „second salon in Rohrbach“.
Why is Lan going to learn English? | Vì sao Lan định học tiếng Anh? | Many tourists come to the salon. | She is going to live in England.; Her children need help. | „because many tourists come“.
How many new employees will they need? | Họ sẽ cần mấy nhân viên mới? | two | three; one | „two new employees“.
How long are they going to stay in Vietnam? | Họ định ở Việt Nam bao lâu? | three weeks | three months; two weeks | „for three weeks“.
`)

const compare = adultLesson({
  id: 'ena2-compare', cefr: 'A2', lang: 'en', icon: '⚖️', title: { cs: 'Comparing – bigger, the best', vi: 'So sánh hơn và so sánh nhất' },
  theory: [
    { cs: 'cheap → cheaper → the cheapest', vi: 'Tính từ ngắn (1 âm tiết): + er / the + est. Dùng „than“ khi so sánh: cheaper than.' },
    { cs: 'big → bigger · nice → nicer · easy → easier', vi: 'Chính tả: nhân đôi phụ âm (big → bigger), tận cùng e thêm r (nice → nicer), y → ier (easy → easier).' },
    { cs: 'expensive → more expensive → the most expensive', vi: 'Tính từ dài (2+ âm tiết, trừ đuôi -y): more / the most.' },
    { cs: 'good → better → the best · bad → worse → the worst', vi: 'Bất quy tắc: good/better/best, bad/worse/worst, far/further/furthest.' },
    { cs: 'as big as · not as expensive as', vi: 'So sánh bằng: as + tính từ + as. Kém hơn: not as … as.' },
  ],
  phrases: [
    { cs: 'This shampoo is better than the old one.', vi: 'Dầu gội này tốt hơn loại cũ.' },
    { cs: 'Vienna is bigger than Linz.', vi: 'Vienna lớn hơn Linz.' },
    { cs: 'It’s the most popular colour this year.', vi: 'Đây là màu được ưa chuộng nhất năm nay.' },
    { cs: 'The short cut isn’t as expensive as the long one.', vi: 'Cắt ngắn không đắt bằng cắt dài.' },
  ],
  remember: { cs: 'ngắn: -er than / the -est · dài: more … than / the most …', vi: 'good → better → the best.' },
  tip: 'So sánh 2 thứ quanh bạn mỗi ngày: My car is older than …',
  mistakes: ['„more cheap“ → đúng: „cheaper“.', '„gooder“ → đúng: „better“.', '„bigger then“ → đúng: „bigger than“.'],
}, `
# words
big | to | 🐘
small | nhỏ | 🐭
cheap | rẻ tiền
expensive | đắt tiền
fast | nhanh | 🏎️
slow | chậm | 🐢
better | tốt hơn
best | tốt nhất | 🏆
worse | tệ hơn
long | dài
short | ngắn
easy | dễ
difficult | khó
beautiful | đẹp
popular | được ưa chuộng
modern | hiện đại
quiet | yên tĩnh | 🤫
noisy | ồn ào | 📢
comfortable | thoải mái / êm | 🛋️
than | hơn (so sánh)

# easy
A car is ___ than a bike. | Ô tô nhanh hơn xe đạp. | faster | fast; fastest | ngắn + er.
Prague is ___ than Linz. | Praha lớn hơn Linz. | bigger | biger; more big | big → bigger.
This is the ___ salon in town. | Đây là tiệm tốt nhất thị trấn. | best | better; goodest | good → the best.
The bus is ___ than the train. | Xe buýt chậm hơn tàu. | slower | slowest; more slow | ngắn + er.
A short cut is ___ than a long one. | Cắt ngắn rẻ hơn cắt dài. | cheaper | cheapest; more cheap | cheap → cheaper.
My English is ___ than last year. | Tiếng Anh của tôi tốt hơn năm ngoái. | better | gooder; best | good → better.
Gold is more ___ than silver. | Vàng đắt hơn bạc. | expensive | expensiver; most expensive | Tính từ dài: more …
Summer is ___ than winter. | Mùa hè nóng hơn mùa đông. | hotter | hoter; more hot | hot → hotter.
Everest is the ___ mountain. | Everest là núi cao nhất. | highest | higher; most high | ngắn → the + est.
A village is ___ than a city. | Làng yên tĩnh hơn thành phố. | quieter | quietest; more quietly | quiet → quieter.

# medium
English is ___ than German for me. | Với tôi tiếng Anh dễ hơn tiếng Đức. | easier | easyer; more easy | y → ier.
This is the ___ expensive dress. | Đây là chiếc váy đắt nhất. | most | more; best | the most + tính từ dài.
My flat is ___ than your house. | Căn hộ của tôi nhỏ hơn nhà bạn. | smaller | more small; smallest | small → smaller.
Today is ___ than yesterday. (bad) | Hôm nay tệ hơn hôm qua. | worse | badder; worst | bad → worse.
The red one is as nice ___ the blue one. | Cái đỏ đẹp bằng cái xanh. | as | than; like | as … as.
Which is the ___ city in Austria? (big) | Thành phố lớn nhất nước Áo? | biggest | bigest; most big | big → the biggest.
This chair is ___ comfortable than that one. | Ghế này êm hơn ghế kia. | more | most; much | dài → more.
It’s the ___ day of my life! (happy) | Ngày hạnh phúc nhất đời tôi! | happiest | happyest; most happy | y → iest.
Linz isn’t as big ___ Vienna. | Linz không lớn bằng Vienna. | as | than; so | not as … as.
Who is the ___ in your family? (old) | Ai lớn tuổi nhất nhà bạn? | oldest | older; most old | the oldest.

# hard
Choose the correct sentence. | Chọn câu đúng. | Your hair is longer than mine. | Your hair is more long than mine.; Your hair is longer that mine. | longer than.
Choose the correct sentence. | Chọn câu đúng. | This is the most beautiful colour. | This is the beautifullest colour.; This is most beautiful colour. | the most + tính từ dài.
Choose the correct sentence. | Chọn câu đúng. | My job is more difficult than yours. | My job is difficulter than yours.; My job is more difficult as yours. | more … than.
The opposite of “better” is … | Trái nghĩa của „better“ là … | worse | badder; worst | better ↔ worse.
Choose the correct sentence. | Chọn câu đúng. | The train is not as fast as the car. | The train is not as faster as the car.; The train is not so fast than the car. | not as + tính từ thường + as.
Choose the correct sentence. | Chọn câu đúng. | It was the worst film I’ve ever seen. | It was the baddest film I’ve ever seen.; It was the worse film I’ve ever seen. | bad → the worst.
This salon is cheaper ___ the one in Linz. | Tiệm này rẻ hơn tiệm ở Linz. | than | then; as | than (hơn) ≠ then (sau đó).
much better = | much better = | a lot better | the best; a little worse | much + so sánh hơn = hơn nhiều.
Which word has no -er form? | Từ nào không thêm -er? | modern | cheap; small | 2 âm tiết không đuôi -y → more modern.
Choose the correct sentence. | Chọn câu đúng. | She’s the youngest person in the team. | She’s the younger person in the team.; She’s youngest person of the team. | the + est + in.

# listen
The blue dress is cheaper than the red one. | Which dress is cheaper? | Váy nào rẻ hơn? | the blue one | the red one; they cost the same | blue cheaper than red. | Váy xanh rẻ hơn váy đỏ.
Linz is smaller than Vienna, but it’s very nice. | Which city is bigger? | Thành phố nào lớn hơn? | Vienna | Linz; both are the same | Linz smaller than Vienna. | Linz nhỏ hơn Vienna nhưng rất đẹp.
This is our most popular treatment. | What is the treatment? | Dịch vụ này thế nào? | the most popular | the cheapest; the newest | most popular. | Đây là dịch vụ được ưa chuộng nhất của chúng tôi.
The train is as fast as the car, and it’s cheaper. | Is the car faster? | Ô tô có nhanh hơn không? | no, they are equally fast | yes, much faster; no, the car is slower | as fast as = nhanh bằng. | Tàu nhanh bằng ô tô mà còn rẻ hơn.
My new flat is bigger, but it’s noisier. | What is the problem with the flat? | Căn hộ mới có vấn đề gì? | it’s noisier | it’s smaller; it’s more expensive | noisier = ồn hơn. | Căn hộ mới rộng hơn nhưng ồn hơn.
Yesterday was bad, but today is even worse. | How is today? | Hôm nay thế nào? | worse than yesterday | better than yesterday; the same | even worse = còn tệ hơn. | Hôm qua đã tệ, nay còn tệ hơn.

# table: So sánh tính từ
Tính từ | So sánh hơn | So sánh nhất
cheap | cheaper | the cheapest
big | bigger | the biggest
easy | easier | the easiest
expensive | more expensive | the most expensive
good | better | the best
bad | worse | the worst

# dialog: Tư vấn khách chọn dịch vụ
Client: What’s the difference between the two manicures? | Hai kiểu làm móng khác nhau thế nào?
Lan: The gel manicure is more expensive, but it lasts longer. | Sơn gel đắt hơn nhưng giữ lâu hơn.
Client: How much longer? | Lâu hơn bao nhiêu?
Lan: About three weeks. The normal one is cheaper but not as strong. | Khoảng ba tuần. Loại thường rẻ hơn nhưng không bền bằng.
Client: Then I’ll take the gel. It’s the best for my holiday. | Vậy tôi chọn gel. Tốt nhất cho kỳ nghỉ của tôi.

# read: Two towns
Vyšší Brod is a small, quiet town in South Bohemia. Rohrbach in Austria is a little bigger and more modern. Rent in Rohrbach is more expensive, but people there earn more money. For Lan, Vyšší Brod is the most beautiful place, because the river and the monastery are lovely.
# readvi
Vyšší Brod là thị trấn nhỏ, yên tĩnh ở Nam Bohemia. Rohrbach ở Áo lớn hơn một chút và hiện đại hơn. Tiền thuê ở Rohrbach đắt hơn nhưng người dân ở đó kiếm được nhiều tiền hơn. Với Lan, Vyšší Brod là nơi đẹp nhất vì dòng sông và tu viện rất đẹp.
# rq
Which town is bigger? | Thị trấn nào lớn hơn? | Rohrbach | Vyšší Brod; they are the same | „Rohrbach … a little bigger“.
Where is rent more expensive? | Tiền thuê ở đâu đắt hơn? | in Rohrbach | in Vyšší Brod; the same in both | „Rent in Rohrbach is more expensive“.
Why does Lan like Vyšší Brod most? | Vì sao Lan thích Vyšší Brod nhất? | the river and the monastery | the shops; the high salaries | „the river and the monastery are lovely“.
How is Vyšší Brod described? | Vyšší Brod được tả thế nào? | small and quiet | big and modern; noisy | „small, quiet town“.
`)

const health = adultLesson({
  id: 'ena2-health', cefr: 'A2', lang: 'en', icon: '🩺', title: { cs: 'At the doctor’s – should, must, have to', vi: 'Đi khám bệnh – should, must, have to' },
  theory: [
    { cs: 'I’ve got a headache / a cold / a temperature.', vi: 'Kể triệu chứng: I’ve got a + bệnh (headache, cold, cough, temperature = sốt). Hoặc: My back hurts. (lưng tôi đau)' },
    { cs: 'You should drink a lot of water.', vi: '„should“ + nguyên mẫu = nên (lời khuyên). Không nên: shouldn’t.' },
    { cs: 'You must take this medicine twice a day.', vi: '„must“ = phải (bắt buộc, quy định). „mustn’t“ = KHÔNG ĐƯỢC.' },
    { cs: 'I have to work tomorrow. · You don’t have to come.', vi: '„have to“ = phải (do hoàn cảnh). „don’t have to“ = KHÔNG CẦN (khác hẳn mustn’t!).' },
    { cs: 'What’s the matter? · How long have you had it?', vi: 'Bác sĩ hay hỏi: What’s the matter? (Bị sao?), Since when …? (Từ khi nào?).' },
  ],
  phrases: [
    { cs: 'I’d like to make an appointment with the doctor.', vi: 'Tôi muốn đặt lịch khám bác sĩ.' },
    { cs: 'I’ve had a sore throat since Monday.', vi: 'Tôi đau họng từ thứ Hai.' },
    { cs: 'Do I need a prescription?', vi: 'Tôi có cần đơn thuốc không?' },
    { cs: 'You should stay in bed for two days.', vi: 'Bạn nên nằm nghỉ hai ngày.' },
    { cs: 'I’m allergic to penicillin.', vi: 'Tôi bị dị ứng penicillin.' },
  ],
  remember: { cs: 'mustn’t = cấm · don’t have to = không cần', vi: 'You mustn’t smoke here. ≠ You don’t have to pay today.' },
  tip: 'Học thuộc 5 câu kể bệnh trước khi đi khám; ghi tên thuốc đang dùng và dị ứng ra giấy.',
  mistakes: ['„You should to rest“ → đúng: „You should rest“.', '„I have headache“ → đúng: „I’ve got a headache“ hoặc „I have a headache“.', 'Nhầm mustn’t với don’t have to.'],
}, `
# words
doctor | bác sĩ | 👩‍⚕️
headache | đau đầu | 🤕
cold | cảm lạnh | 🤧
cough | ho
temperature | sốt / nhiệt độ | 🌡️
sore throat | đau họng
stomach ache | đau bụng
back | lưng
hurt | đau / làm đau
medicine | thuốc | 💊
prescription | đơn thuốc | 📄
pharmacy (chemist’s) | hiệu thuốc (Anh-Anh: chemist’s)
allergic | dị ứng
rest | nghỉ ngơi | 🛌
appointment card | thẻ hẹn khám
ill | ốm
healthy | khỏe mạnh | 💪
hospital | bệnh viện | 🏥
emergency | cấp cứu | 🚑
insurance card | thẻ bảo hiểm | 💳

# easy
I’ve got a ___ . My head hurts. | Tôi đau đầu. | headache | stomach ache; cough | headache = đau đầu.
You ___ drink more water. | Bạn nên uống thêm nước. | should | must to; have | should + V.
I need a ___ for this medicine. | Tôi cần đơn để mua thuốc này. | prescription | appointment; temperature | prescription = đơn thuốc.
My ___ hurts. I can’t sit. | Lưng tôi đau, không ngồi được. | back | head; throat | back = lưng.
I’ve got a ___ . 39 °C! | Tôi sốt, 39 °C! | temperature | cold; cough | temperature = sốt.
I’m ___ . I can’t go to work. | Tôi ốm, không đi làm được. | ill | healthy; fine | ill = ốm.
Call 112 in an ___ ! | Gọi 112 khi cấp cứu! | emergency | appointment; pharmacy | emergency = cấp cứu.
You ___ stay in bed. | Bạn nên nằm nghỉ. | should | shoulds; are | should + V.
Buy the medicine at the ___ . | Mua thuốc ở hiệu thuốc. | pharmacy | hospital; doctor | pharmacy = hiệu thuốc.
I’m ___ to nuts. | Tôi dị ứng các loại hạt. | allergic | ill; healthy | allergic to = dị ứng với.

# medium
You ___ smoke in the hospital. | Không được hút thuốc trong bệnh viện. | mustn’t | don’t have to; shouldn’t to | mustn’t = cấm.
You ___ pay now, you can pay next week. | Bạn không cần trả bây giờ, tuần sau trả cũng được. | don’t have to | mustn’t; haven’t | don’t have to = không cần.
I ___ work tomorrow, so I can’t come. | Mai tôi phải làm nên không đến được. | have to | must to; should to | have to + V.
What’s the ___ ? – I feel sick. | Bạn bị sao? – Tôi buồn nôn. | matter | problem with; wrong thing | What’s the matter?
Take the tablets ___ a day. | Uống thuốc hai lần mỗi ngày. | twice | two; double | twice = hai lần.
You shouldn’t ___ so much coffee. | Bạn không nên uống nhiều cà phê thế. | drink | drinking; to drink | shouldn’t + V.
I’ve had a cough ___ Monday. | Tôi ho từ thứ Hai. | since | for; from ago | since + mốc thời gian.
She ___ to take the medicine every day. | Cô ấy phải uống thuốc mỗi ngày. | has | have; must | she → has to.
Do I ___ to come back? | Tôi có phải quay lại không? | have | must; should | Câu hỏi: Do I have to …?
My throat is ___ . | Tôi đau họng. | sore | hurt; ache | sore throat.

# hard
Choose the correct sentence. | Chọn câu đúng. | You should see a doctor. | You should to see a doctor.; You should seeing a doctor. | should + nguyên mẫu.
“You don’t have to come” means: | „You don’t have to come“ nghĩa là: | It isn’t necessary to come. | You can’t come.; You must come. | không cần, không bắt buộc.
“You mustn’t eat before the test” means: | „You mustn’t eat before the test“: | Eating is not allowed. | You can eat if you want.; You must eat. | mustn’t = cấm.
Choose the correct sentence. | Chọn câu đúng. | I’ve had a temperature for three days. | I have a temperature since three days.; I’ve had a temperature since three days. | for + khoảng thời gian.
The doctor asks: “How long have you felt like this?” You answer: | Bác sĩ hỏi đã bị bao lâu. | For about a week. | Since a week.; In a week. | for + khoảng thời gian.
Choose the correct question. | Chọn câu hỏi đúng. | Does she have to stay in hospital? | Does she has to stay in hospital?; Has she to stay in hospital? | Does + have to.
Which is advice? | Câu nào là lời khuyên? | You should rest. | You must pay here.; You mustn’t park here. | should = khuyên.
Choose the correct sentence. | Chọn câu đúng. | My eyes hurt. | My eyes hurts.; My eyes are hurt me. | eyes số nhiều → hurt.
At the reception they want your … | Ở quầy lễ tân họ cần … của bạn | insurance card | prescription; temperature | Khám bệnh cần thẻ bảo hiểm.
Choose the correct sentence. | Chọn câu đúng. | You shouldn’t carry heavy things. | You don’t should carry heavy things.; You shouldn’t to carry heavy things. | shouldn’t + V.

# listen
I’ve had a sore throat and a temperature since Sunday. | Since when has the person been ill? | Người này ốm từ khi nào? | since Sunday | since Monday; for a week | since Sunday. | Tôi bị đau họng và sốt từ Chủ nhật.
Take one tablet three times a day after meals. | How often should you take the tablet? | Uống thuốc mấy lần? | three times a day | twice a day; once a day | three times a day. | Uống một viên, ba lần mỗi ngày sau bữa ăn.
You don’t have to come back if you feel better. | Do you have to come back? | Có phải quay lại không? | only if you don’t feel better | yes, tomorrow; yes, in a week | don’t have to = không cần. | Bạn không cần quay lại nếu thấy khỏe hơn.
You mustn’t drive after taking this medicine. | What mustn’t you do? | Không được làm gì? | drive | eat; sleep | mustn’t drive. | Uống thuốc này xong không được lái xe.
My back hurts because I stand all day at work. | Why does the back hurt? | Vì sao đau lưng? | standing all day | sitting all day; a sports injury | stand all day. | Tôi đau lưng vì đứng cả ngày ở chỗ làm.
Please bring your insurance card next time. | What must the patient bring? | Bệnh nhân phải mang gì? | insurance card | prescription; medicine | insurance card. | Lần sau vui lòng mang thẻ bảo hiểm.

# table: must / have to / should
Dạng | Nghĩa | Ví dụ
must | phải (quy định, tự thấy cần) | You must wear a mask.
mustn’t | cấm, không được | You mustn’t smoke.
have to | phải (do hoàn cảnh) | I have to work on Saturday.
don’t have to | không cần | You don’t have to pay now.
should | nên | You should rest.

# dialog: Ở phòng khám
Doctor: Good morning. What’s the matter? | Chào chị. Chị bị sao?
Lan: I’ve got a bad cough and a headache. | Tôi ho nhiều và đau đầu.
Doctor: How long have you had the cough? | Chị ho bao lâu rồi?
Lan: For four days. | Bốn ngày rồi.
Doctor: You should rest and drink hot tea. Take this syrup twice a day. | Chị nên nghỉ và uống trà nóng. Uống siro này hai lần mỗi ngày.
Lan: Do I have to stay at home? | Tôi có phải ở nhà không?
Doctor: Yes, for two days. You mustn’t go to work with a temperature. | Có, hai ngày. Đang sốt thì không được đi làm.

# read: Message to a colleague
Hi Anna, I’m sorry, but I can’t come to work today. I’ve got a high temperature and my throat really hurts. The doctor says I have to stay in bed until Friday. You don’t have to call my customers – I’ve already sent them a message. Could you open the salon on Thursday? Thanks a lot, Lan
# readvi
Chào Anna, xin lỗi nhưng hôm nay em không đi làm được. Em sốt cao và họng rất đau. Bác sĩ bảo em phải nằm nghỉ đến thứ Sáu. Chị không cần gọi cho khách của em – em đã nhắn tin cho họ rồi. Thứ Năm chị mở tiệm giúp em được không? Cảm ơn chị nhiều, Lan
# rq
Why can’t Lan come to work? | Vì sao Lan không đi làm được? | She is ill. | She is on holiday.; Her child is ill. | sốt cao, đau họng.
Until when must Lan stay in bed? | Lan phải nằm nghỉ đến khi nào? | until Friday | until Thursday; for one day | „until Friday“.
Does Anna have to call Lan’s customers? | Anna có phải gọi khách của Lan không? | No, she doesn’t. | Yes, she does.; Only on Thursday. | „You don’t have to call my customers“.
What does Lan ask Anna to do? | Lan nhờ Anna làm gì? | open the salon on Thursday | visit her; buy medicine | „open the salon on Thursday“.
`)

const work = adultLesson({
  id: 'ena2-work', cefr: 'A2', lang: 'en', icon: '💇', title: { cs: 'At work – present continuous, customer service', vi: 'Ở chỗ làm – thì hiện tại tiếp diễn, phục vụ khách' },
  theory: [
    { cs: 'I’m cutting a client’s hair at the moment.', vi: 'Hiện tại tiếp diễn = việc ĐANG diễn ra: am/is/are + V-ing. Từ hay đi kèm: now, at the moment, today.' },
    { cs: 'make → making · cut → cutting · wash → washing', vi: 'Chính tả -ing: bỏ e câm (make → making), nhân đôi phụ âm (cut → cutting, sit → sitting).' },
    { cs: 'I usually work in Linz, but this week I’m working in Rohrbach.', vi: 'So sánh: hiện tại đơn = thường xuyên; hiện tại tiếp diễn = lúc này / tạm thời.' },
    { cs: 'I know · I like · I want (KHÔNG: I’m knowing)', vi: 'Động từ chỉ trạng thái (know, like, want, need, understand) thường không dùng -ing.' },
    { cs: 'Would you like a coffee while you wait?', vi: 'Câu phục vụ khách lịch sự: Would you like …? Can I …? Please take a seat.' },
  ],
  phrases: [
    { cs: 'Please take a seat. I’ll be with you in five minutes.', vi: 'Mời chị ngồi. Năm phút nữa em phục vụ chị.' },
    { cs: 'How would you like your hair today?', vi: 'Hôm nay chị muốn làm tóc thế nào?' },
    { cs: 'Is the water too hot?', vi: 'Nước có nóng quá không ạ?' },
    { cs: 'Sorry, she’s with a client at the moment.', vi: 'Xin lỗi, cô ấy đang làm cho khách.' },
    { cs: 'Would you like to book your next appointment?', vi: 'Chị có muốn đặt lịch lần sau luôn không?' },
  ],
  remember: { cs: 'Now: I’m working. · Usually: I work.', vi: 'Đang diễn ra → am/is/are + V-ing; thói quen → hiện tại đơn.' },
  tip: 'Học thuộc 5 câu phục vụ khách trong bài và dùng ngay với khách nói tiếng Anh.',
  mistakes: ['„I working now“ → thiếu am: „I’m working now“.', '„I’m wanting a coffee“ → đúng: „I want a coffee“.', '„cuting“ → đúng: „cutting“.'],
}, `
# words
job | công việc / nghề
customer | khách hàng
client | khách (dịch vụ)
colleague | đồng nghiệp | 🤝
boss | sếp | 👔
salary | lương | 💶
haircut | kiểu cắt / lần cắt tóc | 💇
dye | nhuộm | 🎨
wash | gội / rửa | 🧴
dry | sấy khô
nails | móng tay | 💅
massage | mát-xa | 💆
towel | khăn tắm | 🧺
mirror | gương | 🪞
busy | bận
reception | quầy lễ tân | 🛎️
wait | chờ | ⏳
book | đặt (lịch, chỗ) | 📖
cancel | hủy
tip | tiền boa | 💰

# easy
I ___ working at the moment. | Tôi đang làm việc. | am | is; are | I → am + V-ing.
She is ___ a client’s hair. | Cô ấy đang gội đầu cho khách. | washing | wash; washes | is + V-ing.
They ___ waiting at reception. | Họ đang chờ ở quầy lễ tân. | are | is; am | they → are.
Please take a ___ . | Mời ngồi. | seat | chair down; sit | take a seat = mời ngồi.
I’m ___ busy today. | Hôm nay tôi rất bận. | very | much; many | very busy.
Can I ___ an appointment? | Tôi đặt lịch được không? | book | buy; take on | book an appointment.
She ___ in a hotel. She’s a receptionist. | Cô ấy làm ở khách sạn. | works | working; work | Nghề nghiệp (thường xuyên) → hiện tại đơn.
Look at yourself in the ___ . | Chị soi gương xem. | mirror | towel; window | mirror = gương.
The customer gave me a €5 ___ . | Khách boa tôi 5 €. | tip | salary; bill | tip = tiền boa.
Here’s a ___ for your hair. | Khăn để lau tóc đây. | towel | mirror; nail | towel = khăn.

# medium
What ___ you doing? | Bạn đang làm gì? | are | do; is | What are you doing?
He’s ___ (cut) a fringe. | Anh ấy đang cắt mái. | cutting | cuting; cut | nhân đôi t.
I’m ___ (make) coffee for the client. | Tôi đang pha cà phê cho khách. | making | makeing; make | bỏ e câm.
She usually ___ on Mondays, but today she’s free. | Cô ấy thường làm thứ Hai nhưng hôm nay nghỉ. | works | is working; work | thói quen → hiện tại đơn.
This week I ___ in the new salon. | Tuần này tôi làm ở tiệm mới. | am working | work; works | tạm thời → tiếp diễn.
I ___ what you mean. | Tôi hiểu ý bạn. | understand | am understanding; understanding | understand không dùng -ing.
Sorry, Anna ___ a client right now. | Xin lỗi, Anna đang có khách. | is with | with; has with | be with a client = đang phục vụ khách.
Would you ___ some water? | Chị có muốn uống nước không? | like | want to; love to | Would you like …?
I need to ___ my appointment. I’m ill. | Tôi cần hủy lịch. Tôi ốm. | cancel | book; wait | cancel = hủy.
Is the water too hot? – No, it’s ___ . | Nước có nóng quá không? – Không, vừa. | fine | finely; hot fine | It’s fine = ổn.

# hard
Choose the correct sentence. | Chọn câu đúng. | Listen! The phone is ringing. | Listen! The phone rings.; Listen! The phone ringing. | Đang diễn ra → is ringing.
Choose the correct sentence. | Chọn câu đúng. | I want a short haircut. | I’m wanting a short haircut.; I wanting a short haircut. | want không dùng -ing.
Choose the correct question. | Chọn câu hỏi đúng. | Is she drying the client’s hair? | Does she drying the client’s hair?; Is she dry the client’s hair? | Is + chủ ngữ + V-ing.
Choose the polite question to a client. | Chọn câu hỏi lịch sự với khách. | How would you like your hair today? | What you want?; Tell me your hair. | How would you like …?
Choose the correct sentence. | Chọn câu đúng. | We aren’t working on Sunday this week. | We don’t working on Sunday this week.; We not working on Sunday this week. | aren’t + V-ing.
A client is early. You say: | Khách đến sớm. Bạn nói: | Please have a seat, I’ll be with you soon. | Go away, you are early.; Wait outside the salon. | Lịch sự mời ngồi chờ.
Choose the correct sentence. | Chọn câu đúng. | My colleague is sitting at reception. | My colleague is siting at reception.; My colleague sitting at reception. | sit → sitting.
She ___ a lot of money, but she’s happy. | Cô ấy không kiếm nhiều tiền nhưng vui vẻ. | doesn’t earn | isn’t earning now always; not earn | Sự thật chung → hiện tại đơn.
“Are you being served?” in a shop means: | „Are you being served?“ trong cửa hàng nghĩa là: | Is someone helping you already? | Do you want to work here?; Are you a waiter? | Câu nhân viên hay hỏi.
Choose the correct sentence. | Chọn câu đúng. | At the moment I’m learning English. | At the moment I learn English now.; At the moment I’m learn English. | at the moment + tiếp diễn.

# listen
Sorry, Lan is doing a manicure at the moment. | What is Lan doing? | Lan đang làm gì? | a manicure | a haircut; a massage | doing a manicure. | Xin lỗi, Lan đang làm móng cho khách.
Please take a seat. Would you like a coffee or water? | What does the receptionist offer? | Lễ tân mời gì? | coffee or water | tea or juice; only water | coffee or water. | Mời chị ngồi. Chị dùng cà phê hay nước ạ?
I usually work in Linz, but this month I’m working in Freistadt. | Where is the person working this month? | Tháng này người này làm ở đâu? | Freistadt | Linz; Rohrbach | this month … Freistadt. | Tôi thường làm ở Linz nhưng tháng này tôi làm ở Freistadt.
I’d like to cancel my appointment on Friday. | What does the client want? | Khách muốn gì? | to cancel the appointment | to book a new appointment; to pay | cancel = hủy. | Tôi muốn hủy lịch hẹn thứ Sáu.
The water isn’t too hot, is it? – No, it’s perfect. | Is the water OK? | Nước có ổn không? | yes, it’s perfect | no, too hot; no, too cold | it’s perfect. | Nước không nóng quá chứ ạ? – Không, vừa lắm.
We’re very busy today, can you come tomorrow at ten? | When can the client come? | Khách đến được khi nào? | tomorrow at ten | today at ten; tomorrow at two | tomorrow at ten. | Hôm nay chúng tôi rất bận, mai 10 giờ chị đến được không?

# table: Hiện tại đơn và hiện tại tiếp diễn
| Hiện tại đơn | Hiện tại tiếp diễn
Dùng cho | thói quen, sự thật | việc đang diễn ra, tạm thời
Ví dụ | I work in a salon. | I’m working now.
Từ đi kèm | usually, every day | now, at the moment, this week
Câu hỏi | Do you work? | Are you working?

# dialog: Khách vào tiệm
Client: Hello, I’ve got an appointment at two. My name is Huber. | Xin chào, tôi có hẹn lúc 2 giờ, tên Huber.
Lan: Hello, Mrs Huber. Please take a seat. Anna is finishing with a client. | Chào bà Huber. Mời bà ngồi. Anna đang làm xong cho khách.
Client: No problem. | Không sao.
Lan: Would you like something to drink? | Bà có muốn uống gì không?
Client: A glass of water, please. | Cho tôi cốc nước.
Lan: Here you are. Anna is coming now. | Của bà đây. Anna tới ngay ạ.

# read: A busy Saturday
It’s Saturday morning and Cindy Salon is full. Lan is cutting a man’s hair. Anna is colouring a client’s hair and two women are waiting at reception. Minh is answering the phone – a tourist is asking about a manicure. Usually Saturdays are quieter, but today there is a wedding in town.
# readvi
Sáng thứ Bảy, Cindy Salon kín khách. Lan đang cắt tóc cho một người đàn ông. Anna đang nhuộm tóc cho khách và hai phụ nữ đang chờ ở quầy lễ tân. Minh đang nghe điện thoại – một du khách đang hỏi về làm móng. Thường thì thứ Bảy vắng hơn, nhưng hôm nay trong thị trấn có đám cưới.
# rq
What is Anna doing? | Anna đang làm gì? | colouring a client’s hair | cutting a man’s hair; answering the phone | „Anna is colouring“.
How many women are waiting? | Có mấy phụ nữ đang chờ? | two | three; one | „two women are waiting“.
What is the tourist asking about? | Du khách hỏi về gì? | a manicure | a haircut; the price of colouring | „asking about a manicure“.
Why is the salon so busy today? | Vì sao hôm nay tiệm đông? | There is a wedding in town. | It’s a holiday.; The prices are lower. | „there is a wedding in town“.
`)

const travel = adultLesson({
  id: 'ena2-travel', cefr: 'A2', lang: 'en', icon: '✈️', title: { cs: 'Travelling – transport, hotel, directions', vi: 'Đi lại – phương tiện, khách sạn, hỏi đường' },
  theory: [
    { cs: 'by train · by bus · by car · on foot', vi: 'Đi bằng phương tiện: by + phương tiện (không có a/the). Đi bộ: on foot.' },
    { cs: 'How do I get to the station? · How long does it take?', vi: 'Hỏi đường: How do I get to …? Hỏi mất bao lâu: How long does it take?' },
    { cs: 'A single / return ticket to Linz, please.', vi: 'Vé một chiều: single (Anh-Mỹ: one-way); khứ hồi: return (Anh-Mỹ: round trip).' },
    { cs: 'I’ve booked a double room for two nights.', vi: 'Khách sạn: single room (phòng đơn), double room (giường đôi), twin room (hai giường), check in / check out.' },
    { cs: 'Could you tell me where the bus stop is?', vi: 'Câu hỏi lịch sự gián tiếp: Could you tell me where … IS? (động từ đứng cuối, không đảo).' },
  ],
  phrases: [
    { cs: 'Excuse me, how do I get to the city centre?', vi: 'Xin lỗi, đi vào trung tâm thế nào ạ?' },
    { cs: 'A return ticket to Vienna, please.', vi: 'Cho một vé khứ hồi đi Vienna.' },
    { cs: 'Which platform does the train leave from?', vi: 'Tàu chạy từ sân ga số mấy?' },
    { cs: 'What time is check-out?', vi: 'Mấy giờ phải trả phòng?' },
    { cs: 'Is breakfast included?', vi: 'Có bao gồm bữa sáng không?' },
  ],
  remember: { cs: 'by car / by bus / by train – nhưng: on foot', vi: 'Không nói „by foot“.' },
  tip: 'Trước chuyến đi, tập nói 5 câu ở nhà ga và khách sạn với 🔊.',
  mistakes: ['„with the bus“ → đúng: „by bus“.', '„Could you tell me where is the station?“ → đúng: „… where the station is?“.'],
}, `
# words
train | tàu hỏa | 🚆
bus stop | trạm xe buýt | 🚏
platform | sân ga
ticket | vé | 🎫
single ticket | vé một chiều
return ticket | vé khứ hồi
timetable | lịch chạy tàu xe | 🗓️
delay | sự chậm trễ
airport | sân bay | 🛫
flight | chuyến bay
luggage | hành lý | 🧳
passport | hộ chiếu | 🛂
hotel | khách sạn | 🏨
double room | phòng giường đôi
key | chìa khóa | 🔑
map | bản đồ | 🗺️
crossroads | ngã tư
corner | góc phố
straight on | thẳng phía trước
far | xa

# easy
I go to work ___ bus. | Tôi đi làm bằng xe buýt. | by | with; on | by bus.
A ___ ticket to Linz, please. (hai chiều) | Cho vé khứ hồi đi Linz. | return | single; double | return = khứ hồi.
The train leaves from ___ 3. | Tàu chạy từ sân ga số 3. | platform | station; ticket | platform = sân ga.
Show me your ___ , please. 🛂 | Cho xem hộ chiếu. | passport | ticket; key | passport = hộ chiếu.
I walk to work. I go on ___ . | Tôi đi bộ đi làm. | foot | feet; walk | on foot.
Here is your room ___ . 🔑 | Chìa khóa phòng của bạn. | key | map; card number | key = chìa khóa.
The train has a 20-minute ___ . | Tàu trễ 20 phút. | delay | late; slow | delay = sự chậm trễ.
Is it ___ ? – No, it’s 5 minutes. | Có xa không? – 5 phút thôi. | far | long; big | far = xa.
Turn left at the ___ . | Rẽ trái ở ngã tư. | crossroads | platform; luggage | crossroads = ngã tư.
I’ve got two bags of ___ . | Tôi có hai túi hành lý. | luggage | luggages; passport | luggage không đếm được.

# medium
How do I ___ to the station? | Đi đến nhà ga thế nào? | get | go to; arrive | How do I get to …?
How long does it ___ by car? | Đi ô tô mất bao lâu? | take | need; last for | How long does it take?
I’d like a double room ___ two nights. | Tôi muốn phòng đôi trong hai đêm. | for | in; during | for + số đêm.
What time do we have to check ___ ? | Mấy giờ phải trả phòng? | out | off; away | check out = trả phòng.
Is breakfast ___ ? | Có bao gồm bữa sáng không? | included | including; include | Is … included?
The bus stop is ___ the corner. | Trạm xe buýt ở góc phố. | on | in; at the | on the corner.
Could you tell me where the toilets ___ ? | Bạn chỉ giúp nhà vệ sinh ở đâu? | are | is it; are they | Câu hỏi gián tiếp: không đảo.
The flight to Hanoi is ___ time. | Chuyến bay đi Hà Nội đúng giờ. | on | in; at | on time = đúng giờ.
I missed the bus, so I ___ a taxi. | Tôi lỡ xe buýt nên đi taxi. | took | taken; take | Quá khứ của take.
We arrived ___ Vienna at 10. | Chúng tôi đến Vienna lúc 10 giờ. | in | to; at the | arrive in + thành phố.

# hard
Choose the correct question. | Chọn câu hỏi đúng. | Could you tell me where the station is? | Could you tell me where is the station?; Could you tell me where does the station? | Gián tiếp: where + S + V.
Choose the correct sentence. | Chọn câu đúng. | We travelled to Italy by car. | We travelled to Italy with car.; We travelled to Italy by the car. | by car (không mạo từ).
Choose the correct sentence. | Chọn câu đúng. | How much is a single ticket to Prague? | How many is a single ticket to Prague?; How much costs a single ticket to Prague? | How much is …?
The hotel receptionist says “Here’s your key card.” This means: | Lễ tân đưa thẻ khóa nghĩa là: | You can go to your room. | You must pay now.; The room isn’t ready. | key card = thẻ mở phòng.
Choose the correct sentence. | Chọn câu đúng. | It takes two hours to get to Vienna. | It needs two hours to Vienna go.; It is taking two hours get to Vienna. | It takes + thời gian + to V.
Choose the correct sentence. | Chọn câu đúng. | We arrived at the airport at 6 a.m. | We arrived to the airport at 6 a.m.; We arrived in the airport at 6 a.m. | arrive at + địa điểm nhỏ.
In American English a “return ticket” is a … | Tiếng Anh-Mỹ gọi vé khứ hồi là … | round-trip ticket | twin ticket; back ticket | return = round trip.
Choose the best reply: “Excuse me, is this seat free?” | „Ghế này có ai ngồi không?“ | Yes, please sit down. | Yes, I’m free.; No, it isn’t a seat. | free = trống.
A room with two separate beds is a … | Phòng có hai giường riêng là … | twin room | double room; single room | twin = 2 giường đơn.
Choose the correct sentence. | Chọn câu đúng. | Sorry, the 8:15 train is cancelled. | Sorry, the 8:15 train is cancel.; Sorry, the 8:15 train cancelled is. | is cancelled = bị hủy.

# listen
The next train to Linz leaves from platform four at ten fifteen. | Which platform? | Sân ga số mấy? | four | five; fourteen | platform four. | Chuyến tàu tiếp theo đi Linz chạy từ sân ga 4 lúc 10:15.
Go straight on and turn right at the crossroads. | Where do you turn right? | Rẽ phải ở đâu? | at the crossroads | at the bank; at the bus stop | turn right at the crossroads. | Đi thẳng và rẽ phải ở ngã tư.
A return ticket costs twenty-two euros. | How much is the ticket? | Vé bao nhiêu tiền? | €22 | €12; €20 | twenty-two. | Vé khứ hồi giá 22 euro.
Breakfast is included and it’s from seven to ten. | When is breakfast? | Bữa sáng lúc mấy giờ? | 7 to 10 | 7 to 11; 8 to 10 | seven to ten. | Đã bao gồm bữa sáng, phục vụ từ 7 đến 10 giờ.
Sorry, the bus to Rohrbach is twenty minutes late. | What’s the problem? | Có chuyện gì? | the bus is late | the bus is cancelled; the bus is full | twenty minutes late. | Xin lỗi, xe buýt đi Rohrbach trễ 20 phút.
It takes about forty minutes by car, but two hours by bus. | How long does it take by bus? | Đi xe buýt mất bao lâu? | two hours | forty minutes; one hour | two hours by bus. | Đi ô tô khoảng 40 phút, xe buýt thì 2 tiếng.

# table: Phương tiện và giới từ
Phương tiện | Nói | Ví dụ
xe buýt | by bus | I go by bus.
tàu | by train | We travelled by train.
ô tô | by car | She comes by car.
máy bay | by plane | They flew by plane.
đi bộ | on foot | I go to work on foot.

# dialog: Ở nhà ga
Lan: Good morning. A return ticket to Vienna, please. | Chào anh. Cho một vé khứ hồi đi Vienna.
Clerk: First or second class? | Hạng nhất hay hạng hai?
Lan: Second class. How much is it? | Hạng hai. Bao nhiêu tiền?
Clerk: Fifty-eight euros. The train leaves at 9:40 from platform 2. | 58 euro. Tàu chạy lúc 9:40 ở sân ga 2.
Lan: How long does it take? | Đi mất bao lâu?
Clerk: About two hours. | Khoảng hai tiếng.

# read: Hotel e-mail
Dear Ms Nguyen, thank you for your booking. You have a double room for two nights, from 14 to 16 June. Check-in is from 3 p.m. and check-out is until 11 a.m. Breakfast is included. The hotel is five minutes on foot from the station. Free parking is available behind the hotel. Best regards, Hotel Danube
# readvi
Kính gửi chị Nguyễn, cảm ơn chị đã đặt phòng. Chị có một phòng đôi hai đêm, từ 14 đến 16 tháng Sáu. Nhận phòng từ 3 giờ chiều, trả phòng trước 11 giờ sáng. Đã bao gồm bữa sáng. Khách sạn cách nhà ga năm phút đi bộ. Có chỗ đỗ xe miễn phí phía sau khách sạn. Trân trọng, Khách sạn Danube
# rq
How many nights is the booking? | Đặt bao nhiêu đêm? | two | three; one | „for two nights“.
When can she check in? | Chị ấy nhận phòng từ khi nào? | from 3 p.m. | from 11 a.m.; from 9 a.m. | „Check-in is from 3 p.m.“
How far is the hotel from the station? | Khách sạn cách nhà ga bao xa? | five minutes on foot | five minutes by car; fifteen minutes on foot | „five minutes on foot“.
Where can she park? | Đỗ xe ở đâu? | behind the hotel | at the station; in front of the hotel | „behind the hotel“.
`)

export const EN_A2 = [past, future, compare, health, work, travel]
