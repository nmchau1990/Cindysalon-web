// Tiếng Anh người lớn – B1 (Intermediate): hiện tại hoàn thành, câu điều kiện, bị động, động từ khuyết thiếu, email
import { adultLesson } from '../engine'

const perfect = adultLesson({
  id: 'enb1-perfect', cefr: 'B1', lang: 'en', icon: '✅', title: { cs: 'Present perfect – experience and results', vi: 'Thì hiện tại hoàn thành – kinh nghiệm và kết quả' },
  theory: [
    { cs: 'I have (I’ve) lived here for ten years. · She has (she’s) finished.', vi: 'have/has + quá khứ phân từ (V3). Dùng cho việc bắt đầu trong quá khứ và còn liên quan đến hiện tại.' },
    { cs: 'Have you ever been to London? – No, I’ve never been there.', vi: 'Kinh nghiệm trong đời (không nói lúc nào): ever (từng), never (chưa bao giờ). „been to“ = đã từng đến (và về rồi).' },
    { cs: 'I’ve just finished. · Have you done it yet? · I’ve already paid.', vi: 'just = vừa mới, already = đã rồi (khẳng định), yet = chưa (cuối câu hỏi/phủ định).' },
    { cs: 'for ten years · since 2015', vi: 'for + khoảng thời gian; since + mốc thời gian (since Monday, since I was a child).' },
    { cs: 'I’ve lost my keys. ≠ I lost my keys yesterday.', vi: 'Có mốc thời gian quá khứ cụ thể (yesterday, in 2020, ago) → BẮT BUỘC dùng quá khứ đơn.' },
  ],
  phrases: [
    { cs: 'I’ve worked as a nail designer for eight years.', vi: 'Tôi làm thợ móng được tám năm rồi.' },
    { cs: 'Have you ever tried Vietnamese food?', vi: 'Bạn đã bao giờ ăn món Việt chưa?' },
    { cs: 'I haven’t had time yet.', vi: 'Tôi chưa có thời gian.' },
    { cs: 'We’ve just opened a new salon.', vi: 'Chúng tôi vừa mở tiệm mới.' },
  ],
  remember: { cs: 'have/has + V3 · for + khoảng · since + mốc', vi: 'Có yesterday / ago / in 2020 → quá khứ đơn, không dùng hiện tại hoàn thành.' },
  tip: 'Học V3 theo nhóm: be–was–been, do–did–done, go–went–gone, see–saw–seen, write–wrote–written.',
  mistakes: ['„I live here since 2015“ → đúng: „I’ve lived here since 2015“.', '„I’ve seen him yesterday“ → đúng: „I saw him yesterday“.', '„since ten years“ → đúng: „for ten years“.'],
}, `
# words
ever | đã từng
never | chưa bao giờ
just | vừa mới
already | đã … rồi
yet | chưa / đã … chưa
since | từ khi
for (a time) | trong khoảng (thời gian)
been | (V3 của be) đã ở / đã đến
gone | (V3 của go) đã đi (chưa về)
done | (V3 của do) đã làm
seen | (V3 của see) đã thấy
written | (V3 của write) đã viết
experience | kinh nghiệm | 🧭
recently | gần đây
so far | cho đến nay
lose | làm mất
find | tìm thấy | 🔍
improve | cải thiện | 📈
achieve | đạt được | 🏅
manage | quản lý / xoay xở được

# easy
I ___ lived here for ten years. | Tôi đã sống ở đây mười năm. | have | has; am | I → have + V3.
She ___ finished her work. | Cô ấy đã làm xong việc. | has | have; is | she → has + V3.
I’ve ___ been to London. | Tôi chưa bao giờ đến London. | never | ever; yet | never = chưa bao giờ.
Have you ___ eaten sushi? | Bạn từng ăn sushi chưa? | ever | never; yet | Have you ever …?
I’ve known her ___ 2015. | Tôi quen cô ấy từ 2015. | since | for; from | since + mốc.
We’ve been married ___ twelve years. | Chúng tôi cưới nhau được 12 năm. | for | since; ago | for + khoảng.
I’ve ___ finished. Look! | Tôi vừa làm xong. Xem này! | just | yet; ever | just = vừa mới.
Have you paid ___ ? | Bạn đã trả tiền chưa? | yet | already; just | yet cuối câu hỏi.
He has ___ (see) this film three times. | Anh ấy đã xem phim này ba lần. | seen | saw; seeing | see → seen.
I’ve ___ (write) the e-mail. | Tôi đã viết email. | written | wrote; writed | write → written.

# medium
I ___ my keys. I can’t find them. | Tôi làm mất chìa khóa, không tìm thấy. | ’ve lost | lost yesterday; ’m losing | Kết quả hiện tại → hiện tại hoàn thành.
I ___ my keys yesterday. | Hôm qua tôi làm mất chìa khóa. | lost | ’ve lost; have lose | yesterday → quá khứ đơn.
She’s ___ to Vietnam. She’s there now. | Cô ấy đã về Việt Nam (đang ở đó). | gone | been; went | gone = đã đi, chưa về.
She’s ___ to Vietnam twice. | Cô ấy đã đến Việt Nam hai lần. | been | gone; went | been = đã từng đến.
I haven’t done it ___ . | Tôi chưa làm việc đó. | yet | already; just | Phủ định + yet.
How long ___ you worked here? | Bạn làm ở đây bao lâu rồi? | have | did; are | How long have you …?
I’ve ___ paid, so you don’t have to. | Tôi trả rồi, bạn không cần trả. | already | yet; ever | already = rồi.
My English has ___ a lot this year. | Tiếng Anh của tôi tiến bộ nhiều năm nay. | improved | improve; improving | has + V3.
They ___ (not / be) here since Monday. | Họ không ở đây từ thứ Hai. | haven’t been | weren’t; didn’t be | have not + been.
It’s the best cake I’ve ___ eaten. | Bánh ngon nhất tôi từng ăn. | ever | never; yet | the best … I’ve ever …

# hard
Choose the correct sentence. | Chọn câu đúng. | I’ve lived in Austria since 2018. | I live in Austria since 2018.; I lived in Austria since 2018. | since + hiện tại hoàn thành.
Choose the correct sentence. | Chọn câu đúng. | We met in 2010. | We have met in 2010.; We’ve met in 2010 ago. | in 2010 → quá khứ đơn.
Choose the correct sentence. | Chọn câu đúng. | Have you ever worked in a hotel? | Did you ever worked in a hotel?; Have you ever work in a hotel? | Have + ever + V3.
Choose the correct sentence. | Chọn câu đúng. | He hasn’t called me back yet. | He didn’t call me back yet already.; He hasn’t called me back already. | yet trong phủ định.
“How long have you been a hairdresser?” – | „Bạn làm thợ tóc bao lâu rồi?“ | For fifteen years. | Since fifteen years.; Fifteen years ago. | for + khoảng.
Choose the correct question. | Chọn câu hỏi đúng. | Has the client arrived yet? | Did the client arrived yet?; Has the client arrive yet? | Has + V3.
Choose the correct sentence. | Chọn câu đúng. | I’ve had this car for five years. | I have this car for five years.; I’ve had this car since five years. | for + khoảng.
Which sentence is about experience? | Câu nào nói về kinh nghiệm? | I’ve tried yoga before. | I tried yoga last Monday.; I’m trying yoga now. | Hiện tại hoàn thành không mốc thời gian.
Choose the correct sentence. | Chọn câu đúng. | So far we have had 30 new clients this month. | So far we had 30 new clients this month ago.; So far we have 30 new clients had. | so far + hiện tại hoàn thành.
V3 of “do” is … | V3 của „do“ là … | done | did; doed | do – did – done.

# listen
I’ve worked in this salon for six years. | How long has the person worked there? | Làm ở đây bao lâu? | six years | since six o’clock; sixteen years | for six years. | Tôi làm ở tiệm này sáu năm rồi.
Have you ever been to Salzburg? – Yes, twice. | How many times has the person been to Salzburg? | Đã đến Salzburg mấy lần? | twice | never; once | Yes, twice. | Bạn đến Salzburg bao giờ chưa? – Rồi, hai lần.
Sorry, I haven’t finished your nails yet. | Are the nails ready? | Móng làm xong chưa? | not yet | yes; just finished | haven’t … yet. | Xin lỗi, tôi chưa làm xong móng cho chị.
We’ve just moved to a new flat. | What have they done? | Họ vừa làm gì? | moved to a new flat | bought a house; opened a salon | just moved. | Chúng tôi vừa chuyển sang căn hộ mới.
She’s gone to the bank. She’ll be back in ten minutes. | Where is she? | Cô ấy ở đâu? | at the bank | at home; on holiday | gone to the bank. | Cô ấy ra ngân hàng rồi, 10 phút nữa về.
I’ve never driven on the left. | Has the person driven on the left? | Người này đã lái xe bên trái chưa? | no, never | yes, often; yes, once | never driven. | Tôi chưa bao giờ lái xe bên trái.

# table: Quá khứ đơn và hiện tại hoàn thành
| Quá khứ đơn | Hiện tại hoàn thành
Khi nào | thời điểm cụ thể đã qua | không nói lúc nào / còn tới nay
Từ đi kèm | yesterday, ago, in 2020, last week | ever, never, just, already, yet, for, since
Ví dụ | I visited Paris in 2019. | I’ve visited Paris twice.
Dạng | V2 (went, saw) | have/has + V3 (gone, seen)

# dialog: Phỏng vấn xin việc
Manager: How long have you worked as a hairdresser? | Chị làm thợ tóc bao lâu rồi?
Lan: For twelve years. I’ve worked in three salons. | Mười hai năm. Tôi đã làm ở ba tiệm.
Manager: Have you ever managed a team? | Chị đã từng quản lý nhóm chưa?
Lan: Yes, I have. Since 2020 I’ve had my own salon with four employees. | Rồi. Từ 2020 tôi có tiệm riêng với bốn nhân viên.
Manager: Impressive. Have you done any colour courses? | Ấn tượng. Chị đã học khóa nhuộm nào chưa?
Lan: Yes, I finished a balayage course last year. | Rồi, năm ngoái tôi học xong khóa balayage.

# read: A salon review
I’ve been a client of Cindy Salon since it opened. I’ve tried almost everything – haircuts, colours and gel nails – and I’ve never been disappointed. Last month I had a balayage and I’ve received many compliments since then. The staff have always been friendly. I haven’t found a better salon in the area yet.
# readvi
Tôi là khách của Cindy Salon từ khi tiệm mở. Tôi đã thử gần như mọi thứ – cắt, nhuộm, móng gel – và chưa bao giờ thất vọng. Tháng trước tôi làm balayage và từ đó tôi nhận được nhiều lời khen. Nhân viên luôn thân thiện. Tôi vẫn chưa tìm được tiệm nào tốt hơn trong vùng.
# rq
How long has the writer been a client? | Người viết là khách bao lâu rồi? | since the salon opened | since last month; for one year | „since it opened“.
When did she have a balayage? | Chị ấy làm balayage khi nào? | last month | last year; yesterday | „Last month I had a balayage“.
Has she ever been disappointed? | Chị ấy đã từng thất vọng chưa? | No, never. | Yes, once.; Yes, last month. | „I’ve never been disappointed“.
What does she say about other salons? | Chị ấy nói gì về các tiệm khác? | She hasn’t found a better one. | They are cheaper.; She works in one. | „I haven’t found a better salon“.
`)

const cond = adultLesson({
  id: 'enb1-cond', cefr: 'B1', lang: 'en', icon: '🔀', title: { cs: 'If … – first and second conditional', vi: 'Câu điều kiện loại 1 và loại 2' },
  theory: [
    { cs: 'If it rains, we’ll stay at home.', vi: 'Loại 1 (có thể xảy ra): If + hiện tại đơn, will + V. KHÔNG dùng will sau if.' },
    { cs: 'If I had more money, I would open a second salon.', vi: 'Loại 2 (không có thật / khó xảy ra ở hiện tại): If + quá khứ đơn, would + V.' },
    { cs: 'If I were you, I would take the job.', vi: 'Lời khuyên: If I were you … (với „to be“ dùng were cho mọi ngôi trong văn chuẩn).' },
    { cs: 'unless = if … not · as soon as · when', vi: 'unless = trừ khi (= if not). when / as soon as + hiện tại đơn cho tương lai: I’ll call you when I arrive.' },
    { cs: 'What would you do if you won the lottery?', vi: 'Câu hỏi tình huống giả định – hay gặp trong phần thi nói B1.' },
  ],
  phrases: [
    { cs: 'If you book online, you’ll get a 10 % discount.', vi: 'Nếu đặt online, bạn được giảm 10 %.' },
    { cs: 'I’ll call you as soon as your car is ready.', vi: 'Tôi sẽ gọi bạn ngay khi xe xong.' },
    { cs: 'If I were you, I wouldn’t colour it again so soon.', vi: 'Nếu là chị, em sẽ không nhuộm lại sớm thế.' },
    { cs: 'If I spoke better German, I would work in Linz.', vi: 'Nếu tôi nói tiếng Đức giỏi hơn, tôi sẽ làm ở Linz.' },
  ],
  remember: { cs: 'Loại 1: If + present, will · Loại 2: If + past, would', vi: 'Không bao giờ: „If it will rain“.' },
  tip: 'Trả lời to 3 câu: What would you do if you had a free year / lived in London / were the boss?',
  mistakes: ['„If it will rain“ → đúng: „If it rains“.', '„If I would have money“ → đúng: „If I had money“.', '„If I was you“ → trong văn chuẩn: „If I were you“.'],
}, `
# words
if | nếu
unless | trừ khi
discount | giảm giá | 🏷️
win | thắng / trúng | 🏆
lottery | xổ số | 🎰
offer | đề nghị / ưu đãi
miss | lỡ / nhớ
hurry | vội vàng | 🏃
afford | đủ tiền mua
earn | kiếm (tiền)
decision | quyết định
advice | lời khuyên
own | của riêng / sở hữu
rich | giàu
condition | điều kiện
possible | có thể
imagine | tưởng tượng | 💭
retire | nghỉ hưu
travel the world | đi vòng quanh thế giới | 🌍
risk | rủi ro

# easy
If it ___ , we’ll stay at home. | Nếu trời mưa, chúng tôi ở nhà. | rains | will rain; rained | Loại 1: if + hiện tại.
If you hurry, you ___ catch the bus. | Nếu nhanh lên bạn sẽ kịp xe buýt. | will | would; are | Loại 1: will + V.
If I ___ rich, I’d travel the world. | Nếu tôi giàu, tôi sẽ đi khắp thế giới. | were | am; will be | Loại 2: if + were.
If I had time, I ___ learn Spanish. | Nếu có thời gian, tôi sẽ học tiếng Tây Ban Nha. | would | will; am | Loại 2: would + V.
If I ___ you, I’d say yes. | Nếu tôi là bạn, tôi sẽ đồng ý. | were | am; be | If I were you.
I’ll call you when I ___ home. | Về đến nhà tôi sẽ gọi. | get | will get; got | when + hiện tại.
You won’t pass ___ you study. | Bạn sẽ không đỗ trừ khi bạn học. | unless | if; when | unless = trừ khi.
If you book now, you get a 10 % ___ . | Đặt ngay được giảm 10 %. | discount | lottery; risk | discount = giảm giá.
If I won the ___ , I’d buy a house. | Nếu trúng xổ số tôi sẽ mua nhà. | lottery | discount; decision | lottery = xổ số.
I can’t ___ a new car. It’s too expensive. | Tôi không đủ tiền mua xe mới. | afford | earn; offer | afford = đủ khả năng mua.

# medium
If she ___ the train, she’ll be late. | Nếu lỡ tàu, cô ấy sẽ muộn. | misses | will miss; missed | Loại 1.
What would you do if you ___ a million euros? | Bạn sẽ làm gì nếu có một triệu euro? | had | have; would have | Loại 2: if + quá khứ.
If we had a bigger salon, we ___ more staff. | Nếu tiệm rộng hơn, chúng tôi sẽ thuê thêm người. | would need | will need; needed | Loại 2: would + V.
I ___ do that if I were you. | Nếu là bạn tôi sẽ không làm thế. | wouldn’t | won’t; don’t | wouldn’t = would not.
Unless you ___ , I’ll go alone. | Nếu bạn không đến, tôi sẽ đi một mình. | come | don’t come; will come | unless đã mang nghĩa phủ định.
As soon as the colour ___ ready, I’ll wash it. | Màu ngấm xong là tôi gội ngay. | is | will be; would be | as soon as + hiện tại.
If you heat ice, it ___ . | Nếu đun băng, nó tan. | melts | will melted; would melt | Sự thật hiển nhiên: if + hiện tại, hiện tại (loại 0).
If I ___ in Vienna, I would visit museums every week. | Nếu sống ở Vienna, tôi sẽ đi bảo tàng mỗi tuần. | lived | live; would live | Loại 2.
She would buy it if it ___ cheaper. | Cô ấy sẽ mua nếu nó rẻ hơn. | were | is; will be | Loại 2.
If you don’t understand, ___ me. | Nếu không hiểu thì hỏi tôi. | ask | asked; would ask | if + hiện tại, mệnh lệnh.

# hard
Choose the correct sentence. | Chọn câu đúng. | If I see Anna, I’ll tell her. | If I will see Anna, I’ll tell her.; If I see Anna, I tell her tomorrow will. | Không dùng will sau if.
Choose the correct sentence. | Chọn câu đúng. | If I had a car, I would drive to work. | If I would have a car, I would drive to work.; If I have a car, I would drive to work. | Loại 2: if + quá khứ đơn.
Which is a real possibility? | Câu nào là khả năng có thật? | If the client comes early, I’ll start earlier. | If I were the president, I’d change the law.; If I had wings, I’d fly. | Loại 1 = có thể xảy ra.
Which is imaginary? | Câu nào là giả định không có thật? | If I lived on the moon, I’d be lonely. | If it rains, I’ll take an umbrella.; If you call, I’ll answer. | Loại 2 = không có thật.
Choose the best advice. | Chọn lời khuyên phù hợp. | If I were you, I’d talk to your boss. | If I am you, I talk to your boss.; If I was you, I will talk to your boss. | If I were you, I’d …
Choose the correct sentence. | Chọn câu đúng. | I won’t go unless you come with me. | I won’t go unless you don’t come with me.; I don’t go unless you will come with me. | unless + khẳng định.
Choose the correct sentence. | Chọn câu đúng. | We’ll start the meeting when everybody arrives. | We’ll start the meeting when everybody will arrive.; We start the meeting when everybody would arrive. | when + hiện tại.
“If I were rich” means: | „If I were rich“ nghĩa là: | I’m not rich. | I was rich in the past.; I will be rich. | Loại 2 = trái thực tế hiện tại.
Choose the correct question. | Chọn câu hỏi đúng. | What would you do if you lost your job? | What will you do if you would lose your job?; What would you do if you lose your job would? | would … if + quá khứ.
Complete: If you mix red and yellow, you ___ orange. | Trộn đỏ và vàng được cam. | get | would got; got | Loại 0: sự thật.

# listen
If you book online, you’ll get ten per cent off. | What happens if you book online? | Đặt online được gì? | a 10 % discount | a free coffee; nothing | ten per cent off. | Nếu đặt online, bạn được giảm 10 %.
If I had more time, I’d learn German properly. | Why doesn’t the person learn German well? | Vì sao chưa học tiếng Đức bài bản? | no time | no money; no teacher | If I had more time. | Nếu có thêm thời gian, tôi sẽ học tiếng Đức bài bản.
I’ll call you as soon as the car is ready. | When will they call? | Khi nào họ gọi? | when the car is ready | tomorrow morning; in an hour | as soon as the car is ready. | Xe xong là tôi gọi ngay.
If I were you, I wouldn’t buy that flat. It’s too noisy. | What is the advice? | Lời khuyên là gì? | not to buy the flat | to buy the flat; to rent the flat | wouldn’t buy. | Nếu là bạn, tôi không mua căn đó. Ồn quá.
Unless it snows, we’ll drive to Linz. | When won’t they drive? | Khi nào họ không lái xe? | if it snows | if it rains; on Sunday | unless it snows. | Trừ khi có tuyết, chúng tôi sẽ lái xe đến Linz.
If we don’t hurry, we’ll miss the train. | What will happen if they don’t hurry? | Nếu không nhanh thì sao? | miss the train | catch the train; arrive early | we’ll miss the train. | Không nhanh lên là lỡ tàu.

# table: Câu điều kiện
Loại | Mệnh đề if | Mệnh đề chính | Ví dụ
0 – sự thật | hiện tại đơn | hiện tại đơn | If you heat ice, it melts.
1 – có thể xảy ra | hiện tại đơn | will + V | If it rains, I’ll stay home.
2 – giả định hiện tại | quá khứ đơn | would + V | If I had time, I’d travel.

# dialog: Bàn kế hoạch kinh doanh
Minh: If we open in Rohrbach, we’ll need two more people. | Nếu mở ở Rohrbach, mình cần thêm hai người.
Lan: And if we didn’t find anyone? | Nếu không tìm được ai thì sao?
Minh: Then I would work there myself at first. | Thì lúc đầu anh tự làm ở đó.
Lan: If I were you, I’d ask Anna. She lives near Rohrbach. | Nếu là anh, em sẽ hỏi Anna. Cô ấy sống gần Rohrbach.
Minh: Good idea. I’ll call her when I get home. | Ý hay. Về nhà anh gọi cô ấy.

# read: Special offer
Spring offer at Cindy Salon! If you book a haircut and colour before 30 April, you’ll get a free hair treatment. If you bring a friend, you’ll both get 15 % off. Unless you cancel 24 hours before your appointment, we will charge €10. If you have any questions, just call us.
# readvi
Ưu đãi mùa xuân tại Cindy Salon! Nếu bạn đặt cắt và nhuộm trước 30/4, bạn được tặng một lần dưỡng tóc. Nếu dẫn bạn bè đến, cả hai được giảm 15 %. Nếu không hủy trước 24 giờ, chúng tôi sẽ tính phí 10 €. Có câu hỏi gì, cứ gọi cho chúng tôi.
# rq
What do you get if you book before 30 April? | Đặt trước 30/4 được gì? | a free hair treatment | 15 % off; a free haircut | „free hair treatment“.
What happens if you bring a friend? | Dẫn bạn đến thì sao? | You both get 15 % off. | Your friend gets a free haircut.; You pay €10. | „both get 15 % off“.
When do you have to pay €10? | Khi nào phải trả 10 €? | if you cancel too late | if you bring a friend; if you book online | „Unless you cancel 24 hours before“.
What should you do if you have questions? | Có câu hỏi thì làm gì? | call the salon | send a letter; come in person | „just call us“.
`)

const passive = adultLesson({
  id: 'enb1-passive', cefr: 'B1', lang: 'en', icon: '🏭', title: { cs: 'The passive – is made, was built', vi: 'Câu bị động' },
  theory: [
    { cs: 'English is spoken all over the world.', vi: 'Bị động: be + V3. Dùng khi quan trọng là việc / vật, không phải ai làm.' },
    { cs: 'The salon was opened in 2018.', vi: 'Quá khứ: was/were + V3. Hiện tại: am/is/are + V3.' },
    { cs: 'The castle was built by the Rosenbergs.', vi: 'Muốn nói ai làm: thêm „by + người“.' },
    { cs: 'Your car will be repaired tomorrow. · It has been sold.', vi: 'Tương lai: will be + V3. Hiện tại hoàn thành: has/have been + V3.' },
    { cs: 'Payment must be made in cash.', vi: 'Với động từ khuyết thiếu: must/can/should + be + V3 (hay gặp trong thông báo, quy định).' },
  ],
  phrases: [
    { cs: 'Your nails will be ready in 45 minutes.', vi: 'Móng của chị sẽ xong trong 45 phút.' },
    { cs: 'The products are made in Italy.', vi: 'Sản phẩm được sản xuất ở Ý.' },
    { cs: 'Smoking is not allowed in the building.', vi: 'Không được hút thuốc trong tòa nhà.' },
    { cs: 'I was born in Vietnam and raised in Prague.', vi: 'Tôi sinh ra ở Việt Nam và lớn lên ở Praha.' },
  ],
  remember: { cs: 'be + V3 (+ by …)', vi: 'is made · was built · will be done · has been sold · must be paid' },
  tip: 'Đọc nhãn sản phẩm, biển báo bằng tiếng Anh – rất nhiều câu bị động.',
  mistakes: ['„The salon opened by Lan“ → đúng: „The salon was opened by Lan“.', '„It is make in China“ → đúng: „It is made in China“.'],
}, `
# words
make | làm / chế tạo
build | xây dựng | 🏗️
invent | phát minh | 💡
produce | sản xuất | 🏭
sell | bán
repair | sửa chữa | 🔧
deliver | giao hàng | 📦
allow | cho phép
ban | cấm
found | thành lập
translate | dịch
grow | trồng / lớn lên | 🌱
steal | ăn trộm
damage | làm hư hại
inform | thông báo
include | bao gồm
require | yêu cầu
send | gửi | ✉️
pay | thanh toán
order | đơn hàng / đặt hàng

# easy
English is ___ in many countries. | Tiếng Anh được nói ở nhiều nước. | spoken | speak; spoke | is + V3.
This shampoo is ___ in France. | Dầu gội này sản xuất ở Pháp. | made | make; making | is made.
The salon ___ opened in 2018. | Tiệm được mở năm 2018. | was | is; were | Quá khứ: was + V3.
The products are ___ by post. | Sản phẩm được gửi qua bưu điện. | sent | send; sended | send → sent.
Smoking is not ___ here. | Ở đây không được hút thuốc. | allowed | allow; allowing | is not allowed.
Rice is ___ in Vietnam. | Gạo được trồng ở Việt Nam. | grown | grew; grow | grow → grown.
The car will be ___ tomorrow. | Mai xe sẽ được sửa. | repaired | repair; repairing | will be + V3.
My bike was ___ ! | Xe đạp của tôi bị trộm! | stolen | stole; steal | steal → stolen.
The bill must be ___ today. | Hóa đơn phải được thanh toán hôm nay. | paid | pay; payed | pay → paid.
The castle ___ built in the 13th century. | Lâu đài được xây vào thế kỷ 13. | was | is; has | was built.

# medium
The telephone was ___ by Bell. | Điện thoại được Bell phát minh. | invented | invent; inventing | was + V3.
These towels ___ washed every day. | Khăn này được giặt mỗi ngày. | are | is; were be | towels số nhiều → are.
The letter ___ translated into German. | Lá thư đã được dịch sang tiếng Đức. | has been | has; was be | has been + V3.
Breakfast is ___ in the price. | Bữa sáng bao gồm trong giá. | included | include; including | is included.
The parcel will ___ delivered on Monday. | Bưu kiện sẽ được giao thứ Hai. | be | is; been | will be + V3.
Was the house ___ by the storm? | Ngôi nhà có bị bão làm hư không? | damaged | damage; damaging | was + V3.
The company was ___ in 1990. | Công ty được thành lập năm 1990. | founded | found; finding | found → founded (thành lập).
Customers ___ informed about the new prices. | Khách đã được báo về giá mới. | were | was; are been | customers → were.
Hamlet was written ___ Shakespeare. | Hamlet do Shakespeare viết. | by | from; of | by + người làm.
A passport is ___ for this trip. | Chuyến đi này cần hộ chiếu. | required | require; requiring | is required.

# hard
Choose the passive sentence. | Chọn câu bị động. | The hair was cut by Anna. | Anna cut the hair.; Anna was cutting the hair. | was + V3 + by.
Active → passive: “They sell tickets online.” | Chủ động → bị động: | Tickets are sold online. | Tickets sell online.; Tickets were sold online by they. | are + V3.
Active → passive: “Someone stole my phone.” | Chủ động → bị động: | My phone was stolen. | My phone stole.; My phone is stolen by someone yesterday. | was + V3; bỏ „by someone“.
Choose the correct sentence. | Chọn câu đúng. | The new rules must be followed. | The new rules must follow.; The new rules must been followed. | must be + V3.
Choose the correct sentence. | Chọn câu đúng. | The room is being cleaned at the moment. | The room is cleaning at the moment.; The room is been cleaned at the moment. | Bị động tiếp diễn: is being + V3.
Choose the correct sentence. | Chọn câu đúng. | Your order has been sent. | Your order has sent.; Your order has been send. | has been + V3.
Choose the correct question. | Chọn câu hỏi đúng. | Where was the photo taken? | Where was taken the photo?; Where did the photo taken? | was + chủ ngữ + V3.
Choose the correct sentence. | Chọn câu đúng. | I was born in 1985. | I born in 1985.; I am born in 1985. | be born → was born.
Which sentence is NOT passive? | Câu nào KHÔNG phải bị động? | The staff cleaned the salon. | The salon was cleaned.; The salon is cleaned daily. | cleaned (chủ động).
The notice says “Tips are not included.” This means: | Biển ghi „Tips are not included“: | The price has no tip in it. | Tips are forbidden.; The tip is free. | not included = không bao gồm.

# listen
Your car will be ready on Friday. | When will the car be ready? | Khi nào xe xong? | Friday | Thursday; today | will be ready on Friday. | Xe của bạn sẽ xong vào thứ Sáu.
These products are made in Italy without animal testing. | Where are the products made? | Sản phẩm làm ở đâu? | Italy | France; Austria | made in Italy. | Các sản phẩm này được làm tại Ý, không thử nghiệm trên động vật.
The museum was built in 1890 and was renovated last year. | When was the museum renovated? | Bảo tàng được tu sửa khi nào? | last year | in 1890; next year | renovated last year. | Bảo tàng được xây năm 1890 và được tu sửa năm ngoái.
Sorry, the parcel hasn’t been delivered yet. | Has the parcel arrived? | Bưu kiện đến chưa? | not yet | yes; it was returned | hasn’t been delivered. | Xin lỗi, bưu kiện chưa được giao.
Payment can be made by card or in cash. | How can you pay? | Thanh toán bằng gì? | card or cash | only card; only cash | by card or in cash. | Có thể thanh toán bằng thẻ hoặc tiền mặt.
My wallet was stolen on the bus. | Where was the wallet stolen? | Ví bị trộm ở đâu? | on the bus | at work; in the shop | stolen on the bus. | Ví của tôi bị trộm trên xe buýt.

# table: Câu bị động theo thì
Thì | Cấu trúc | Ví dụ
Hiện tại đơn | am/is/are + V3 | It is made in Italy.
Quá khứ đơn | was/were + V3 | It was built in 1990.
Hiện tại hoàn thành | has/have been + V3 | It has been sold.
Tương lai | will be + V3 | It will be delivered.
Khuyết thiếu | must/can + be + V3 | It must be paid.

# dialog: Gọi điện hỏi xe ở xưởng
Lan: Hello, I’m calling about my car. Has it been repaired yet? | Chào anh, tôi gọi về chiếc xe. Sửa xong chưa?
Mechanic: Not yet. The new part was ordered yesterday. | Chưa. Phụ tùng mới được đặt hôm qua.
Lan: When will it be delivered? | Khi nào được giao?
Mechanic: Tomorrow morning. Your car will be ready in the afternoon. | Sáng mai. Chiều mai xe chị xong.
Lan: Can I pay by card? | Tôi trả thẻ được không?
Mechanic: Yes, cards are accepted. | Được, chúng tôi nhận thẻ.

# read: Vyšší Brod Monastery
Vyšší Brod Monastery was founded in 1259 by Vok of Rosenberg. It is visited by thousands of tourists every year. The famous library contains about 70,000 books, and some of them were written by hand. In 2018 the monastery was named a national cultural monument. Guided tours are offered in Czech, German and English.
# readvi
Tu viện Vyšší Brod được Vok xứ Rosenberg thành lập năm 1259. Mỗi năm hàng nghìn du khách đến thăm. Thư viện nổi tiếng có khoảng 70.000 cuốn sách, một số được viết tay. Năm 2018 tu viện được công nhận là di tích văn hóa quốc gia. Có các tour hướng dẫn bằng tiếng Séc, Đức và Anh.
# rq
Who founded the monastery? | Ai thành lập tu viện? | Vok of Rosenberg | a king of Bohemia; tourists | „founded … by Vok of Rosenberg“.
How many books are in the library? | Thư viện có bao nhiêu sách? | about 70,000 | about 7,000; about 1,259 | „about 70,000 books“.
What happened in 2018? | Năm 2018 có sự kiện gì? | It was named a national cultural monument. | It was founded.; It was closed. | „In 2018 … named a national cultural monument“.
In which languages are tours offered? | Tour có những ngôn ngữ nào? | Czech, German and English | only Czech; Czech and German | „in Czech, German and English“.
`)

const modals = adultLesson({
  id: 'enb1-modals', cefr: 'B1', lang: 'en', icon: '🤔', title: { cs: 'Modal verbs – may, might, could, used to', vi: 'Động từ khuyết thiếu – khả năng, xin phép, thói quen cũ' },
  theory: [
    { cs: 'It might rain. · She may be late. · It could be true.', vi: 'Khả năng (không chắc): might / may / could + V (khoảng 50 %).' },
    { cs: 'He must be tired. · That can’t be right.', vi: 'Suy luận chắc chắn: must be = chắc hẳn; can’t be = không thể nào.' },
    { cs: 'Could I leave a bit earlier? · May I come in?', vi: 'Xin phép lịch sự: Could I …? / May I …? (trang trọng hơn Can I …?).' },
    { cs: 'I used to live in Hanoi. · Did you use to smoke?', vi: '„used to“ + V = thói quen/tình trạng trong quá khứ, nay không còn. Câu hỏi/phủ định: use to (không có d).' },
    { cs: 'I’m used to working late.', vi: 'Khác: be used to + V-ing = đã quen với việc gì.' },
  ],
  phrases: [
    { cs: 'Could you call me back later, please?', vi: 'Bạn gọi lại cho tôi sau được không?' },
    { cs: 'I might be a few minutes late.', vi: 'Có thể tôi đến muộn vài phút.' },
    { cs: 'I used to work in a factory before I became a hairdresser.', vi: 'Trước khi làm thợ tóc tôi từng làm ở nhà máy.' },
    { cs: 'You must be Mrs Huber. Welcome!', vi: 'Chắc bà là bà Huber. Chào mừng bà!' },
  ],
  remember: { cs: 'might/may/could = có thể · must = chắc hẳn · can’t = không thể nào', vi: 'used to + V = trước kia hay … (nay không còn).' },
  tip: 'Kể 5 câu „I used to …, but now I …“ về cuộc sống trước và sau khi sang châu Âu.',
  mistakes: ['„It might to rain“ → đúng: „It might rain“.', '„Did you used to …?“ → đúng: „Did you use to …?“.', '„I used to working“ ≠ „I’m used to working“.'],
}, `
# words
might | có thể (không chắc)
may | có lẽ / được phép
could | có thể / có thể … được không
probably | có lẽ là
certainly | chắc chắn
perhaps | có lẽ
used to | từng (thói quen cũ)
be used to | quen với
permission | sự cho phép
polite | lịch sự
factory | nhà máy | 🏭
smoke | hút thuốc | 🚬
earlier | sớm hơn
borrow | mượn
lend | cho mượn
possibly | có thể là
sure | chắc chắn (về)
guess | đoán
explain | giải thích
leave | rời đi / để lại

# easy
Take an umbrella. It ___ rain. | Mang ô đi, có thể trời mưa. | might | must to; is | might + V.
___ I borrow your pen? | Tôi mượn bút được không? | Could | Must; Would to | Could I …? xin phép.
I ___ to live in Hanoi. | Tôi từng sống ở Hà Nội. | used | use; using | used to + V.
She ___ be at home. The lights are on. | Chắc cô ấy ở nhà, đèn sáng. | must | can’t; mustn’t | must be = chắc hẳn.
That ___ be true! It’s impossible. | Không thể nào! | can’t | must; might | can’t be = không thể nào.
May I ___ in? | Tôi vào được không? | come | to come; coming | May I + V.
I’m not ___ . Maybe Tuesday. | Tôi không chắc. Có thể thứ Ba. | sure | sured; surely | not sure.
Can you ___ me €10? | Bạn cho tôi mượn 10 € được không? | lend | borrow; give back | lend = cho mượn.
I ___ smoke, but I stopped. | Tôi từng hút thuốc nhưng đã bỏ. | used to | use to; am used to | used to = trước kia.
Could you speak more slowly, ___ ? | Bạn nói chậm hơn được không? | please | sorry; thanks | please lịch sự.

# medium
Did you ___ to work in a factory? | Trước đây bạn từng làm ở nhà máy à? | use | used; using | Did + use to.
I didn’t ___ to like coffee. | Trước đây tôi không thích cà phê. | use | used; uses | didn’t use to.
She’s been working 12 hours. She ___ be tired. | Cô ấy làm 12 tiếng rồi, chắc mệt lắm. | must | can’t; might not | Suy luận chắc chắn.
He ___ come to the party – he isn’t sure. | Anh ấy có thể đến tiệc – anh ấy chưa chắc. | may | must; can’t | may = có thể.
I’m used to ___ early. | Tôi quen dậy sớm rồi. | getting up | get up; got up | be used to + V-ing.
___ you tell me the way to the station? | Bạn chỉ giúp đường ra ga được không? | Could | Must; Should | Could you …? lịch sự.
It ___ be Tom on the phone – he’s in hospital. | Không thể là Tom gọi – anh ấy đang ở viện. | can’t | mustn’t; must | can’t = không thể.
We ___ go to Italy this summer, but we haven’t decided. | Hè này chúng tôi có thể đi Ý, chưa quyết. | might | must; will | might = có thể.
There ___ to be a cinema here. | Ở đây từng có rạp chiếu phim. | used | use; was used | There used to be …
I’m not used to ___ on the left. | Tôi chưa quen lái xe bên trái. | driving | drive; drove | be used to + V-ing.

# hard
Choose the correct sentence. | Chọn câu đúng. | She might not come today. | She might doesn’t come today.; She mights not come today. | might not + V.
Choose the correct sentence. | Chọn câu đúng. | When I was a child, I used to play football. | When I was a child, I was used to play football.; When I was a child, I use to played football. | used to + V.
Which is the most polite? | Câu nào lịch sự nhất? | Could I possibly leave at four today? | I leave at four today.; Can I go at four? Yes? | Could I possibly …?
“He must be rich” means: | „He must be rich“ nghĩa là: | I’m almost sure he is rich. | He has to become rich.; It’s an order. | must be = suy luận.
Choose the correct sentence. | Chọn câu đúng. | After ten years, I’m used to the cold winters. | After ten years, I used to the cold winters.; After ten years, I’m use to the cold winters. | be used to + danh từ.
Choose the correct sentence. | Chọn câu đúng. | It could be a problem with the dryer. | It could is a problem with the dryer.; It could to be a problem with the dryer. | could + V nguyên mẫu.
A client looks exactly like her photo. You say: | Khách giống hệt ảnh. Bạn nói: | You must be Mrs Novak. | You can’t be Mrs Novak.; You might not Mrs Novak. | must be.
Choose the correct question. | Chọn câu hỏi đúng. | Did they use to live here? | Did they used to live here?; Used they live here did? | Did + use to.
“Can I …?” is informal. A more formal choice is … | Thay „Can I“ bằng dạng trang trọng hơn: | May I …? | Must I …?; Will I …? | May I = trang trọng.
The keys aren’t in my bag. I ___ have left them at work. | Chìa khóa không có trong túi. Có lẽ tôi để quên ở chỗ làm. | might | can’t; mustn’t | might have + V3 = có lẽ đã.

# listen
I used to work in a clothes shop before I opened my salon. | What did the person do before? | Trước đây người này làm gì? | worked in a clothes shop | worked in a factory; was a student | used to work in a clothes shop. | Trước khi mở tiệm, tôi từng làm ở cửa hàng quần áo.
I might be late, the roads are icy. | Why might the person be late? | Vì sao có thể muộn? | icy roads | no car; a meeting | the roads are icy. | Tôi có thể đến muộn, đường đóng băng.
Could I change my appointment to Thursday? | What does the client want? | Khách muốn gì? | to move the appointment | to cancel; to book a new service | change … to Thursday. | Tôi đổi lịch sang thứ Năm được không?
That can’t be the right address. There’s no salon here. | What does the speaker think? | Người nói nghĩ gì? | the address is wrong | the salon is closed; it’s the right place | can’t be right. | Đây không thể là đúng địa chỉ. Ở đây đâu có tiệm.
After eight years in Austria, I’m used to speaking German every day. | What is the person used to? | Người này đã quen với gì? | speaking German daily | the cold weather; driving a lot | used to speaking German. | Sau tám năm ở Áo, tôi đã quen nói tiếng Đức hằng ngày.
You must be very proud of your daughter. | What does the speaker think? | Người nói nghĩ gì? | the listener is proud | the daughter is proud; the listener must work more | must be = chắc hẳn. | Chắc chị rất tự hào về con gái.

# table: Động từ khuyết thiếu chỉ mức chắc chắn
Mức độ | Từ | Ví dụ
gần như chắc có | must | She must be at work.
có thể | may / might / could | She might be at work.
gần như chắc không | can’t | She can’t be at work – it’s Sunday.
thói quen cũ | used to | I used to work there.

# dialog: Xin nghỉ sớm
Lan: Excuse me, Mr Berger. Could I leave an hour earlier today? | Thưa anh Berger, hôm nay em xin về sớm một tiếng được không?
Boss: Hmm, we might be busy this afternoon. Why? | Hmm, chiều nay có thể bận. Sao vậy?
Lan: My son has a school concert. I used to miss them all because of work. | Con trai em có buổi hòa nhạc ở trường. Trước giờ em toàn lỡ vì đi làm.
Boss: Of course you can go. That must be important for him. | Tất nhiên được. Chắc chuyện đó quan trọng với cháu.
Lan: Thank you so much! | Cảm ơn anh nhiều!

# read: Then and now
Twenty years ago, Rohrbach used to be a quiet farming town. There didn’t use to be many shops and people used to drive to Linz for everything. Now there are supermarkets, cafés and three hair salons. Some people say it might become too busy, but most residents are used to the changes and like them.
# readvi
Hai mươi năm trước Rohrbach từng là thị trấn nông nghiệp yên tĩnh. Trước kia không có nhiều cửa hàng và người dân hay lái xe đi Linz mua mọi thứ. Giờ có siêu thị, quán cà phê và ba tiệm làm tóc. Một số người nói thị trấn có thể trở nên quá đông đúc, nhưng phần lớn cư dân đã quen với thay đổi và thích chúng.
# rq
What was Rohrbach like twenty years ago? | Rohrbach 20 năm trước thế nào? | a quiet farming town | a busy city; a ski resort | „used to be a quiet farming town“.
Where did people use to go shopping? | Trước kia người ta đi mua sắm ở đâu? | in Linz | in Rohrbach; in Prague | „drive to Linz for everything“.
How many hair salons are there now? | Giờ có mấy tiệm làm tóc? | three | two; none | „three hair salons“.
How do most residents feel about the changes? | Đa số cư dân thấy thay đổi thế nào? | They like them. | They hate them.; They don’t know about them. | „are used to the changes and like them“.
`)

const email = adultLesson({
  id: 'enb1-email', cefr: 'B1', lang: 'en', icon: '📧', title: { cs: 'E-mails, complaints and customer service', vi: 'Viết email, khiếu nại và chăm sóc khách hàng' },
  theory: [
    { cs: 'Dear Mr Smith, … Yours sincerely, / Dear Sir or Madam, … Yours faithfully,', vi: 'Thư trang trọng: biết tên → Yours sincerely; không biết tên → Yours faithfully. Thân mật: Hi Anna, … Best wishes / Love.' },
    { cs: 'I am writing to complain about … / to ask about … / to confirm …', vi: 'Câu mở đầu nêu mục đích: I am writing to + V.' },
    { cs: 'I would be grateful if you could … · Could you please …?', vi: 'Đề nghị lịch sự: I would be grateful if you could send … (Tôi rất cảm ơn nếu …).' },
    { cs: 'I apologise for the inconvenience. · We are sorry to hear that …', vi: 'Xin lỗi khách trang trọng: apologise for + danh từ / V-ing.' },
    { cs: 'I look forward to hearing from you.', vi: 'Câu kết trang trọng: look forward to + V-ing (to là giới từ!).' },
  ],
  phrases: [
    { cs: 'Thank you for your e-mail.', vi: 'Cảm ơn email của anh/chị.' },
    { cs: 'I am writing to confirm your appointment on 5 May at 10 a.m.', vi: 'Tôi viết để xác nhận lịch hẹn của anh/chị ngày 5/5 lúc 10 giờ.' },
    { cs: 'Please find the invoice attached.', vi: 'Hóa đơn được đính kèm.' },
    { cs: 'We apologise for the delay.', vi: 'Chúng tôi xin lỗi vì sự chậm trễ.' },
    { cs: 'I look forward to hearing from you.', vi: 'Mong sớm nhận được phản hồi.' },
  ],
  remember: { cs: 'look forward to + V-ing · apologise for + V-ing', vi: 'KHÔNG: look forward to hear.' },
  tip: 'Lưu sẵn 5 mẫu email (xác nhận lịch, xin lỗi, báo giá, nhắc lịch, cảm ơn) trong điện thoại.',
  mistakes: ['„I look forward to hear from you“ → đúng: „… to hearing from you“.', 'Dùng „Hi“ trong thư gửi cơ quan → dùng „Dear Sir or Madam“.', '„I apologise for be late“ → đúng: „I apologise for being late“.'],
}, `
# words
complain | khiếu nại / phàn nàn
complaint | đơn khiếu nại
refund | hoàn tiền | 💶
invoice | hóa đơn (công ty) | 🧾
attached | đính kèm | 📎
confirm | xác nhận
request | yêu cầu (trang trọng)
apologise | xin lỗi (trang trọng)
inconvenience | sự bất tiện
delay (n.) | sự chậm trễ (danh từ)
grateful | biết ơn
reply | trả lời
available | có sẵn / rảnh
unfortunately | rất tiếc
regards | lời chào (cuối thư)
satisfied | hài lòng | 😊
disappointed | thất vọng | 😞
voucher | phiếu quà tặng | 🎁
staff | nhân viên
feedback | phản hồi

# easy
Dear Sir or Madam, … Yours ___ , | Thư không biết tên người nhận kết thúc: | faithfully | sincerely; lovely | Không biết tên → faithfully.
I am writing to ___ about the service. | Tôi viết để khiếu nại về dịch vụ. | complain | complaint; complaining | to + V.
Please find the invoice ___ . | Hóa đơn đính kèm. | attached | attach; attaching | find … attached.
We ___ for the inconvenience. | Chúng tôi xin lỗi vì sự bất tiện. | apologise | sorry; excuse | apologise for.
I would like a ___ . The product was broken. | Tôi muốn được hoàn tiền, sản phẩm bị hỏng. | refund | voucher; invoice | refund = hoàn tiền.
Thank you for your ___ . | Cảm ơn email của bạn. | e-mail | write; replying | Thank you for + danh từ.
___ , the item is out of stock. | Rất tiếc, hàng đã hết. | Unfortunately | Fortunately; Luckily | unfortunately = rất tiếc.
Are you ___ on Monday at 3? | Thứ Hai lúc 3 giờ bạn rảnh không? | available | grateful; possible | available = rảnh.
We value your ___ . | Chúng tôi trân trọng phản hồi của bạn. | feedback | complain; staff | feedback = phản hồi.
Best ___ , Lan | Trân trọng, Lan | regards | regard; wishing | Best regards.

# medium
I look forward to ___ from you. | Mong nhận được hồi âm. | hearing | hear; heard | look forward to + V-ing.
I would be grateful if you ___ send me a price list. | Tôi rất cảm ơn nếu anh gửi bảng giá. | could | can; will | I would be grateful if you could …
We apologise for ___ late. | Chúng tôi xin lỗi vì đến muộn. | being | be; been | apologise for + V-ing.
I am writing to ___ your booking. | Tôi viết để xác nhận đặt chỗ. | confirm | confirmation; confirming | to + V.
Dear Mr Baker, … Yours ___ , | Thư gửi ông Baker kết thúc: | sincerely | faithfully; truly love | Biết tên → sincerely.
I was very ___ with the result. It was perfect. | Tôi rất hài lòng với kết quả. | satisfied | disappointed; satisfying | satisfied with.
I am ___ with the service. Nobody helped me. | Tôi thất vọng với dịch vụ. | disappointed | satisfied; disappointing | disappointed with.
As a thank you, we are sending you a ___ for €20. | Để cảm ơn, chúng tôi gửi phiếu 20 €. | voucher | refund; complaint | voucher = phiếu quà tặng.
Could you please ___ to this e-mail by Friday? | Vui lòng trả lời email trước thứ Sáu. | reply | answer to; replying | reply to.
I am writing ___ behalf of my company. | Tôi viết thay mặt công ty. | on | in; for | on behalf of = thay mặt.

# hard
Choose the best opening of a formal complaint. | Chọn câu mở đầu thư khiếu nại trang trọng. | I am writing to complain about my recent order. | Hey, your order was bad!; I write you because problem. | I am writing to complain about …
Choose the best ending of a formal e-mail. | Chọn câu kết thư trang trọng. | I look forward to hearing from you. | See you, bye!; Write me back fast. | Câu kết chuẩn.
Choose the correct sentence. | Chọn câu đúng. | We are sorry to hear that you were not satisfied. | We are sorry for hear that you not satisfied.; We sorry to hear you weren’t satisfy. | sorry to hear that …
Choose the polite request. | Chọn yêu cầu lịch sự. | Could you please let me know your availability? | Tell me when you are free.; You must answer today. | Could you please …?
Choose the correct sentence. | Chọn câu đúng. | Please do not hesitate to contact us. | Please not hesitate contacting us.; Please don’t to hesitate to contact us. | Câu cố định: do not hesitate to contact us.
A client complains that her colour faded. The best reply: | Khách phàn nàn màu tóc phai. Trả lời tốt nhất: | We apologise and would like to offer you a free correction. | It’s your fault.; Colours always fade, sorry. | Xin lỗi + đề xuất giải pháp.
Choose the correct sentence. | Chọn câu đúng. | I would appreciate it if you could call me back. | I would appreciate if you can call me back.; I appreciate you could call me back. | appreciate it if you could …
Choose the correct sentence. | Chọn câu đúng. | Please find attached the invoice for March. | Please find attach the invoice for March.; Please found attached the invoice for March. | Please find attached …
Which phrase is informal? | Cụm nào là thân mật? | Cheers, Tom | Yours sincerely; Kind regards | Cheers = thân mật.
“Unfortunately, the item is not available.” means: | „Unfortunately, the item is not available“: | Sorry, we don’t have it. | We have a lot of it.; It is free. | not available = không có sẵn.

# listen
I’m calling to confirm your appointment on Monday at ten. | Why is the salon calling? | Tiệm gọi để làm gì? | to confirm an appointment | to cancel an appointment; to sell a product | confirm your appointment. | Tôi gọi để xác nhận lịch hẹn thứ Hai lúc 10 giờ.
Unfortunately, the dryer you ordered is out of stock. | What is the problem? | Có vấn đề gì? | the product isn’t available | the product is broken; the price changed | out of stock = hết hàng. | Rất tiếc, máy sấy bạn đặt đã hết hàng.
We’re very sorry. We’ll give you a full refund. | What will the customer get? | Khách sẽ được gì? | all the money back | a voucher; a new product | full refund. | Chúng tôi rất xin lỗi. Chúng tôi sẽ hoàn tiền toàn bộ.
I was disappointed because I waited forty minutes. | Why was the client disappointed? | Vì sao khách thất vọng? | the long wait | the price; the colour | waited forty minutes. | Tôi thất vọng vì phải chờ 40 phút.
Please send me the invoice by e-mail. | How does the client want the invoice? | Khách muốn nhận hóa đơn thế nào? | by e-mail | by post; in person | by e-mail. | Vui lòng gửi hóa đơn qua email cho tôi.
As an apology, here’s a voucher for your next visit. | What does the client get? | Khách nhận được gì? | a voucher | a refund; a free product | voucher for your next visit. | Để xin lỗi, đây là phiếu cho lần ghé sau.

# table: Email trang trọng và thân mật
Phần | Trang trọng | Thân mật
Mở đầu | Dear Mr Smith, / Dear Sir or Madam, | Hi Anna,
Mục đích | I am writing to … | Just a quick note to …
Đề nghị | I would be grateful if you could … | Can you …?
Kết | I look forward to hearing from you. | Speak soon!
Ký tên | Yours sincerely / Kind regards | Best wishes / Cheers

# dialog: Khách phàn nàn qua điện thoại
Client: Hello, I had my nails done on Monday and two have already broken. | Chào, tôi làm móng hôm thứ Hai mà đã gãy hai cái.
Lan: I’m very sorry to hear that. We apologise for the inconvenience. | Tôi rất tiếc. Xin lỗi chị vì sự bất tiện.
Client: I’m quite disappointed. | Tôi khá thất vọng.
Lan: Of course. Could you come in tomorrow? We’ll repair them free of charge. | Dạ. Mai chị ghé được không? Chúng tôi sửa miễn phí.
Client: Tomorrow at four would be fine. | Mai 4 giờ được.
Lan: Perfect. I’ll send you a confirmation by text. | Tuyệt. Tôi sẽ nhắn tin xác nhận cho chị.

# read: Reply to a complaint
Dear Ms Wagner, thank you for your e-mail of 12 March. We are very sorry to hear that you were not satisfied with your haircut. We would like to offer you a free correction with our senior stylist at a time that suits you. Alternatively, we can give you a full refund. Please do not hesitate to contact us. Yours sincerely, Lan Nguyen, Cindy Salon
# readvi
Kính gửi chị Wagner, cảm ơn email ngày 12/3 của chị. Chúng tôi rất tiếc khi biết chị không hài lòng với kiểu tóc. Chúng tôi xin được sửa miễn phí với thợ chính vào thời gian phù hợp với chị. Hoặc chúng tôi có thể hoàn tiền toàn bộ. Xin đừng ngần ngại liên hệ. Trân trọng, Lan Nguyễn, Cindy Salon
# rq
Why did Ms Wagner write? | Vì sao chị Wagner viết thư? | She wasn’t happy with her haircut. | She wanted to book.; She lost a voucher. | „not satisfied with your haircut“.
What is the first offer? | Đề xuất thứ nhất là gì? | a free correction | a voucher; a discount on products | „free correction“.
What is the alternative? | Phương án thay thế là gì? | a full refund | a new appointment next year; a gift | „full refund“.
Why does the letter end with “Yours sincerely”? | Vì sao kết thư bằng „Yours sincerely“? | The name of the reader is known. | It is informal.; The writer is angry. | Biết tên → sincerely.
`)

export const EN_B1 = [perfect, cond, passive, modals, email]
