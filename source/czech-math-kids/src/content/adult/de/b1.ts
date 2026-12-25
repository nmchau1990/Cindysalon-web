// Tiếng Đức người lớn – B1 (Mittelstufe): mệnh đề phụ, Präteritum, Konjunktiv II, bị động, thư trang trọng
import { adultLesson } from '../engine'

const nebensatz = adultLesson({
  id: 'deb1-nebensatz', cefr: 'B1', lang: 'de', icon: '🔀', title: { cs: 'Nebensätze – wenn, als, obwohl, damit', vi: 'Mệnh đề phụ – wenn, als, obwohl, damit, um … zu' },
  theory: [
    { cs: 'Wenn ich Zeit habe, lerne ich Deutsch.', vi: '„wenn“ = nếu / mỗi khi (hiện tại, tương lai, lặp lại trong quá khứ). Động từ về cuối; mệnh đề phụ đứng đầu → mệnh đề chính bắt đầu bằng động từ.' },
    { cs: 'Als ich nach Österreich kam, sprach ich kein Deutsch.', vi: '„als“ = khi (MỘT lần trong quá khứ). Mỗi lần lặp lại trong quá khứ vẫn dùng „wenn“.' },
    { cs: 'Obwohl es regnet, gehen wir spazieren.', vi: '„obwohl“ = mặc dù (động từ cuối). Khác „trotzdem“ (dù vậy) – trạng từ, động từ ngay sau.' },
    { cs: 'Ich lerne Deutsch, um besser mit Kunden zu sprechen.', vi: '„um … zu“ + nguyên mẫu = để (cùng chủ ngữ). Khác chủ ngữ → „damit“ + mệnh đề: …, damit meine Kinder es leichter haben.' },
    { cs: 'Ich weiß nicht, ob er kommt. · Können Sie mir sagen, wann der Kurs beginnt?', vi: 'Câu hỏi gián tiếp: ob (liệu) / từ hỏi + động từ cuối.' },
  ],
  phrases: [
    { cs: 'Wenn Sie Fragen haben, rufen Sie mich an.', vi: 'Nếu có câu hỏi, anh/chị cứ gọi cho tôi.' },
    { cs: 'Als ich das erste Mal in Linz war, habe ich mich verlaufen.', vi: 'Lần đầu đến Linz, tôi bị lạc.' },
    { cs: 'Obwohl ich müde bin, mache ich noch einen Termin.', vi: 'Dù mệt tôi vẫn nhận thêm một khách.' },
    { cs: 'Ich spare, um einen zweiten Salon zu eröffnen.', vi: 'Tôi tiết kiệm để mở tiệm thứ hai.' },
  ],
  remember: { cs: 'wenn = mỗi khi / nếu · als = khi (một lần, quá khứ)', vi: 'um … zu = để (cùng người) · damit = để (khác người).' },
  tip: 'Viết 5 câu về đời mình với „Als ich …“ (lúc sang châu Âu, lúc mở tiệm…).',
  mistakes: ['„Wenn ich war Kind“ → đúng: „Als ich ein Kind war“.', '„Obwohl es regnet, wir gehen“ → đúng: „…, gehen wir“.', '„um zu lernen Deutsch“ → đúng: „um Deutsch zu lernen“.'],
}, `
# words
wenn | nếu / mỗi khi | | động từ về cuối câu
als | khi (một lần, quá khứ) | | động từ về cuối câu · một lần trong quá khứ
obwohl | mặc dù | | động từ về cuối câu
trotzdem | dù vậy | | động từ đứng ngay sau
damit | để (khác chủ ngữ) | | động từ về cuối câu
um … zu | để (cùng chủ ngữ) | | zu + động từ nguyên dạng ở cuối câu
ob | liệu có | | động từ về cuối câu
bevor | trước khi | | động từ về cuối câu
nachdem | sau khi | | động từ về cuối câu
während | trong khi | | động từ về cuối câu
sobald | ngay khi | | động từ về cuối câu
falls | trong trường hợp | | động từ về cuối câu
deshalb | vì vậy | | động từ đứng ngay sau
sich verlaufen | bị lạc đường | | er verläuft sich · hat sich verlaufen (động từ phản thân)
die Erfahrung | kinh nghiệm | | die Erfahrungen
sparen | tiết kiệm | 🐷 | er spart · hat gespart
eröffnen | khai trương | | er eröffnet · hat eröffnet (không tách)
selbstständig | tự kinh doanh / độc lập | | cũng viết: selbständig · sich selbstständig machen = ra làm riêng
die Ausbildung | đào tạo nghề | 🎓 | die Ausbildungen · 🇦🇹 học nghề: die Lehre
die Prüfung | kỳ thi | 📝 | die Prüfungen

# easy
___ ich Zeit habe, lese ich. | Khi có thời gian, tôi đọc sách. | Wenn | Als; Ob | Hiện tại / lặp lại → wenn.
___ ich ein Kind war, wohnte ich in Hanoi. | Khi còn nhỏ, tôi sống ở Hà Nội. | Als | Wenn; Ob | Một giai đoạn quá khứ → als.
___ es regnet, gehen wir spazieren. | Dù trời mưa, chúng tôi vẫn đi dạo. | Obwohl | Weil; Wenn | obwohl = mặc dù.
Ich lerne Deutsch, um im Salon besser zu ___ . | Tôi học tiếng Đức để làm việc ở tiệm tốt hơn. | arbeiten | arbeite; gearbeitet | um … zu + nguyên mẫu.
Ich weiß nicht, ___ sie heute kommt. | Tôi không biết cô ấy hôm nay có đến không. | ob | wenn; dass ob | ob = liệu.
Es regnet. ___ gehen wir spazieren. | Trời mưa. Dù vậy chúng tôi vẫn đi dạo. | Trotzdem | Obwohl; Deshalb | trotzdem + động từ ngay sau.
Ich bin krank. ___ bleibe ich zu Hause. | Tôi ốm. Vì vậy tôi ở nhà. | Deshalb | Trotzdem; Obwohl | deshalb = vì vậy.
Wir ___ Geld für ein Haus. | Chúng tôi tiết kiệm tiền mua nhà. | sparen | spart; gespart | wir → sparen.
Sie macht eine ___ als Friseurin. | Cô ấy học nghề thợ tóc. | Ausbildung | Prüfung; Erfahrung | die Ausbildung.
Ich habe zehn Jahre ___ als Friseurin. | Tôi có mười năm kinh nghiệm làm thợ tóc. | Erfahrung | Ausbildung; Prüfung | die Erfahrung.

# medium
Wenn ich Zeit habe, ___ ich Sport. | Khi có thời gian tôi chơi thể thao. | mache | ich mache; mache ich nicht dann | Mệnh đề phụ đứng đầu → động từ chính ngay sau.
Als wir in Wien ___ , regnete es. | Khi chúng tôi đến Vienna, trời mưa. | ankamen | kamen an; ankommen | Động từ tách trong mệnh đề phụ viết liền ở cuối.
Obwohl er müde ___ , arbeitet er weiter. | Dù mệt, anh ấy vẫn làm tiếp. | ist | sein; war ist | obwohl → động từ cuối.
Ich spreche langsam, ___ die Kundin mich versteht. | Tôi nói chậm để khách hiểu. | damit | um; weil | Khác chủ ngữ → damit.
Ich stehe früh auf, ___ den Bus nicht zu verpassen. | Tôi dậy sớm để không lỡ xe buýt. | um | damit; weil | Cùng chủ ngữ → um … zu.
Können Sie mir sagen, wann der Kurs ___ ? | Anh cho tôi biết khóa học bắt đầu khi nào? | beginnt | beginnt er; beginnen | Câu hỏi gián tiếp: động từ cuối.
Bevor ich zur Arbeit gehe, ___ ich Kaffee. | Trước khi đi làm tôi uống cà phê. | trinke | ich trinke; trinken | Động từ chính ngay sau mệnh đề phụ.
___ du Hilfe brauchst, ruf mich an! | Trường hợp bạn cần giúp, gọi tôi nhé! | Falls | Als; Ob | falls = trong trường hợp.
Während ich die Haare föhne, ___ die Kundin. | Trong lúc tôi sấy tóc, khách đọc tạp chí. | liest | lese; lesen | die Kundin → liest.
Sobald die Farbe fertig ist, ___ ich sie aus. | Ngay khi màu ngấm xong, tôi xả. | wasche | wasch; waschen | Động từ chính ngay sau.

# hard
Welcher Satz ist richtig? | Chọn câu đúng. | Als ich 2012 nach Prag kam, konnte ich kein Tschechisch. | Wenn ich 2012 nach Prag kam, konnte ich kein Tschechisch.; Als ich 2012 kam nach Prag, ich konnte kein Tschechisch. | Một lần quá khứ → als; động từ cuối.
Welcher Satz ist richtig? | Chọn câu đúng. | Immer wenn ich in Wien war, habe ich meine Tante besucht. | Immer als ich in Wien war, habe ich meine Tante besucht.; Immer wenn ich war in Wien, ich habe meine Tante besucht. | Lặp lại trong quá khứ → wenn.
Welcher Satz ist richtig? | Chọn câu đúng. | Obwohl der Salon klein ist, hat er viele Kunden. | Obwohl der Salon ist klein, er hat viele Kunden.; Trotzdem der Salon klein ist, hat er viele Kunden. | obwohl + động từ cuối.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich mache einen Kurs, um mein Deutsch zu verbessern. | Ich mache einen Kurs, um zu verbessern mein Deutsch.; Ich mache einen Kurs, damit ich mein Deutsch zu verbessern. | um … zu + nguyên mẫu cuối.
Welcher Satz ist richtig? | Chọn câu đúng. | Wir erklären alles auf Deutsch, damit die Kunden alles verstehen. | Wir erklären alles auf Deutsch, um die Kunden alles verstehen.; Wir erklären alles auf Deutsch, damit verstehen die Kunden alles. | Khác chủ ngữ → damit + động từ cuối.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich weiß nicht, ob der Salon am Montag geöffnet ist. | Ich weiß nicht, ob ist der Salon am Montag geöffnet.; Ich weiß nicht, wenn der Salon am Montag geöffnet ist. | ob + động từ cuối.
Welcher Satz ist richtig? | Chọn câu đúng. | Nachdem ich gegessen hatte, ging ich spazieren. | Nachdem ich esse, ging ich spazieren.; Nachdem ich gegessen hatte, ich ging spazieren. | nachdem + Plusquamperfekt; động từ chính ngay sau.
„Trotzdem“ oder „obwohl“? Es war kalt. ___ sind wir geschwommen. | Trời lạnh. Dù vậy chúng tôi vẫn bơi. | Trotzdem | Obwohl; Wenn | Câu mới + động từ ngay sau → trotzdem.
Welche Frage ist höflich und richtig? | Câu hỏi lịch sự, đúng: | Wissen Sie, wie viel eine Dauerwelle kostet? | Wissen Sie, wie viel kostet eine Dauerwelle?; Wie viel kostet, wissen Sie, eine Dauerwelle? | Câu hỏi gián tiếp: động từ cuối.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich will mich selbstständig machen, sobald ich genug Geld habe. | Ich will mich selbstständig machen, sobald ich habe genug Geld.; Ich will selbstständig machen, sobald ich genug Geld haben. | sobald + động từ cuối.

# listen
Wenn Sie online buchen, bekommen Sie zehn Prozent Rabatt. | Was bekommt man, wenn man online bucht? | Đặt online được gì? | 10 % Rabatt | einen Gratis-Kaffee; nichts | wenn … online buchen. | Nếu đặt online, bạn được giảm 10 %.
Als ich nach Österreich kam, sprach ich kein Wort Deutsch. | Wie war das Deutsch am Anfang? | Lúc đầu tiếng Đức thế nào? | Sie sprach kein Deutsch. | Sie sprach sehr gut.; Sie sprach ein bisschen. | kein Wort Deutsch. | Khi mới sang Áo, tôi không nói được một chữ tiếng Đức.
Obwohl es schneit, kommen alle Kundinnen. | Kommen die Kundinnen? | Khách có đến không? | ja, alle | nein; nur wenige | Obwohl … kommen alle. | Dù tuyết rơi, tất cả khách đều đến.
Ich spare, um mir ein eigenes Auto zu kaufen. | Wofür spart die Person? | Tiết kiệm để làm gì? | für ein Auto | für eine Reise; für eine Wohnung | um … Auto zu kaufen. | Tôi tiết kiệm để mua xe riêng.
Ich weiß nicht, ob ich am Samstag arbeiten muss. | Was weiß die Person nicht? | Người này chưa biết gì? | ob sie am Samstag arbeitet | wann der Salon öffnet; wo sie arbeitet | ob ich am Samstag arbeiten muss. | Tôi không biết thứ Bảy có phải làm không.
Sobald die Farbe eingewirkt hat, waschen wir die Haare. | Wann werden die Haare gewaschen? | Khi nào gội? | wenn die Farbe fertig ist | sofort; morgen | Sobald … eingewirkt. | Ngay khi màu ngấm xong, chúng tôi gội.

# table: Từ nối mệnh đề phụ (động từ cuối)
Từ nối | Nghĩa | Ví dụ
wenn | nếu / mỗi khi | Wenn ich Zeit habe, …
als | khi (một lần, quá khứ) | Als ich jung war, …
obwohl | mặc dù | Obwohl es regnet, …
damit | để (khác chủ ngữ) | …, damit du mich verstehst.
ob | liệu | Ich weiß nicht, ob er kommt.
bevor / nachdem | trước / sau khi | Bevor ich gehe, …

# dialog: Bàn kế hoạch
Minh: Wenn wir in Rohrbach eröffnen, brauchen wir zwei Mitarbeiterinnen. | Nếu mở ở Rohrbach, mình cần hai nhân viên.
Lan: Obwohl das teuer ist, finde ich die Idee gut. | Dù tốn kém, em thấy ý này hay.
Minh: Ich mache einen Deutschkurs, damit ich mit den Behörden sprechen kann. | Anh học tiếng Đức để nói chuyện được với cơ quan.
Lan: Und ich frage Anna, ob sie in Rohrbach arbeiten möchte. | Còn em hỏi Anna xem có muốn làm ở Rohrbach không.
Minh: Gute Idee. Sobald wir eine Antwort haben, rufen wir den Vermieter an. | Ý hay. Có trả lời là mình gọi chủ nhà ngay.

# read: Mein Weg nach Österreich
Als ich 2016 nach Österreich kam, kannte ich niemanden. Obwohl ich in Vietnam als Friseurin gearbeitet hatte, musste ich hier zuerst in einer Küche arbeiten, weil mein Deutsch zu schlecht war. Ich besuchte jeden Abend einen Kurs, um die Sprache zu lernen. Nachdem ich die B1-Prüfung bestanden hatte, fand ich eine Stelle in einem Salon. Heute bin ich selbstständig.
# readvi
Khi tôi sang Áo năm 2016, tôi không quen ai. Dù đã từng làm thợ tóc ở Việt Nam, lúc đầu tôi phải làm trong bếp vì tiếng Đức quá kém. Tối nào tôi cũng đi học để học tiếng. Sau khi đỗ kỳ thi B1, tôi tìm được việc ở một tiệm tóc. Giờ tôi tự kinh doanh.
# rq
Warum arbeitete sie zuerst in einer Küche? | Vì sao lúc đầu cô ấy làm trong bếp? | Ihr Deutsch war zu schlecht. | Sie war Köchin.; Es gab keine Salons. | „weil mein Deutsch zu schlecht war“.
Wann besuchte sie den Kurs? | Cô ấy đi học lúc nào? | jeden Abend | jeden Morgen; am Wochenende | „jeden Abend“.
Was passierte nach der B1-Prüfung? | Sau kỳ thi B1 có gì? | Sie fand eine Stelle im Salon. | Sie ging nach Vietnam.; Sie machte B2. | „fand ich eine Stelle in einem Salon“.
Was ist sie heute? | Giờ cô ấy là gì? | selbstständig | Köchin; Lehrerin | „Heute bin ich selbstständig“.
`)

const praeteritum = adultLesson({
  id: 'deb1-praeteritum', cefr: 'B1', lang: 'de', icon: '📖', title: { cs: 'Präteritum und Plusquamperfekt', vi: 'Thì quá khứ Präteritum và quá khứ hoàn thành' },
  theory: [
    { cs: 'ich machte · du machtest · er machte · wir machten', vi: 'Präteritum = quá khứ trong văn viết (báo, truyện, thư). Động từ có quy tắc: gốc + -te.' },
    { cs: 'gehen → ging · kommen → kam · sehen → sah · finden → fand', vi: 'Bất quy tắc đổi nguyên âm, ich và er không có đuôi: ich ging, er ging, wir gingen.' },
    { cs: 'war · hatte · konnte · musste · wollte', vi: 'sein, haben và động từ khuyết thiếu dùng Präteritum ngay cả khi NÓI (tự nhiên hơn Perfekt).' },
    { cs: 'Nachdem ich gegessen hatte, ging ich los.', vi: 'Plusquamperfekt = quá khứ của quá khứ: hatte/war + Partizip II. Hay đi với „nachdem“.' },
    { cs: 'Ở Áo và miền Nam Đức', vi: 'Khi nói chuyện, người Áo gần như luôn dùng Perfekt (ich bin gegangen); Präteritum chủ yếu gặp khi đọc. Cần NHẬN RA được Präteritum.' },
  ],
  phrases: [
    { cs: 'Früher war hier ein kleines Geschäft.', vi: 'Trước đây ở đây có một cửa hàng nhỏ.' },
    { cs: 'Ich hatte keine Zeit, deshalb konnte ich nicht kommen.', vi: 'Tôi không có thời gian nên không đến được.' },
    { cs: 'Als Kind wollte ich Ärztin werden.', vi: 'Hồi nhỏ tôi muốn làm bác sĩ.' },
    { cs: 'Nachdem wir den Kredit bekommen hatten, kauften wir die Geräte.', vi: 'Sau khi được duyệt vay, chúng tôi mua thiết bị.' },
  ],
  remember: { cs: 'war · hatte · konnte · musste – dùng cả khi nói', vi: 'Sau „nachdem“: hatte/war + Partizip II.' },
  tip: 'Đọc tin ngắn trên ORF.at (báo Áo) và gạch dưới các động từ Präteritum.',
  mistakes: ['„ich gingte“ → đúng: „ich ging“.', '„er kamt“ → đúng: „er kam“.', '„Nachdem ich esse, …“ → đúng: „Nachdem ich gegessen hatte, …“.'],
}, `
# words
war | đã là / đã ở (sein) |  | sein → ich/er war · du warst · wir/sie waren · Perfekt: ist gewesen
hatte | đã có (haben) |  | haben → ich/er hatte · wir/sie hatten · Perfekt: hat gehabt
ging | đã đi (gehen) |  | gehen → ich/er ging · wir/sie gingen · Perfekt: ist gegangen
kam | đã đến (kommen) |  | kommen → ich/er kam · wir/sie kamen · Perfekt: ist gekommen
sah | đã thấy (sehen) |  | sehen → ich/er sah · wir/sie sahen · Perfekt: hat gesehen
fand | đã tìm thấy (finden) |  | finden → ich/er fand · wir/sie fanden · Perfekt: hat gefunden
konnte | đã có thể (können) |  | können → ich/er konnte · wir/sie konnten (không có Umlaut)
musste | đã phải (müssen) |  | müssen → ich/er musste · wir/sie mussten (không có Umlaut)
wollte | đã muốn (wollen) |  | wollen → ich/er wollte · wir/sie wollten
früher | trước đây |  | trạng từ · cũng là so sánh hơn của früh (sớm hơn)
damals | hồi đó |  | trạng từ · chỉ một thời điểm đã qua
die Kindheit | tuổi thơ |  | thường không có số nhiều
das Dorf | làng | 🏡 | die Dörfer
die Zeitung | báo | 📰 | die Zeitungen
der Bericht | bản tin / báo cáo |  | die Berichte
gründen | thành lập |  | er gründet · hat gegründet
erzählen | kể |  | er erzählt · hat erzählt (không có ge-)
plötzlich | đột nhiên |  | trạng từ / tính từ
endlich | cuối cùng |  | trạng từ · Endlich! = Cuối cùng cũng xong!
das Märchen | truyện cổ tích | 📚 | die Märchen

# easy
Gestern ___ ich krank. | Hôm qua tôi ốm. | war | bin; hatte | sein → war.
Wir ___ keine Zeit. | Chúng tôi không có thời gian. | hatten | hatte; haben gehabt war | haben → hatten.
Ich ___ nicht kommen. | Tôi đã không thể đến. | konnte | kann; könnte | können → konnte.
Er ___ früh aufstehen. | Anh ấy đã phải dậy sớm. | musste | muss; müsste | müssen → musste.
Als Kind ___ ich Ärztin werden. | Hồi nhỏ tôi muốn làm bác sĩ. | wollte | will; wolle | wollen → wollte.
Sie ___ nach Hause. (gehen) | Cô ấy đã về nhà. | ging | gingte; gehte | gehen → ging.
Er ___ um 8 Uhr. (kommen) | Anh ấy đến lúc 8 giờ. | kam | kommte; kamte | kommen → kam.
___ lebten wir in einem Dorf. | Trước đây chúng tôi sống ở làng. | Früher | Später; Morgen | früher = trước đây.
Ich lese jeden Morgen die ___ . | Sáng nào tôi cũng đọc báo. | Zeitung | Märchen; Kindheit | die Zeitung.
Die Großmutter ___ ein Märchen. | Bà kể một câu chuyện cổ tích. | erzählte | erzählt hat; erzählen | erzählen → erzählte.

# medium
Wir ___ (wohnen) zehn Jahre in Prag. | Chúng tôi sống ở Praha mười năm. | wohnten | wohnen; wohnte | wir → wohnten.
Sie ___ (finden) endlich eine Wohnung. | Cuối cùng cô ấy tìm được căn hộ. | fand | findete; fund | finden → fand.
Ich ___ (sehen) ihn gestern im Supermarkt. | Hôm qua tôi gặp anh ấy ở siêu thị. | sah | sehte; sieh | sehen → sah.
Die Firma ___ (gründen) 1990. | Công ty thành lập năm 1990. | wurde gegründet | gründete sich; gegründet | Bị động quá khứ: wurde gegründet.
Nachdem sie gegessen ___ , ging sie spazieren. | Sau khi ăn xong cô ấy đi dạo. | hatte | hat; war | Plusquamperfekt: hatte + gegessen.
Nachdem er angekommen ___ , rief er an. | Sau khi đến nơi anh ấy gọi điện. | war | hatte; ist | ankommen → war angekommen.
Plötzlich ___ das Telefon. | Đột nhiên điện thoại reo. | klingelte | klingelt; klingeln | klingeln → klingelte.
Damals ___ wir sehr wenig Geld. | Hồi đó chúng tôi có rất ít tiền. | hatten | haben; hatte | wir → hatten.
Ihr ___ (sein) sehr müde. | Các bạn đã rất mệt. | wart | wart ihr; waren | ihr → wart.
Du ___ (können) gut kochen! | Bạn đã nấu ăn giỏi! | konntest | konnte; kannst | du → konntest.

# hard
Welcher Satz ist richtig? | Chọn câu đúng. | Als ich jung war, ging ich jeden Tag schwimmen. | Als ich jung war, ich ging jeden Tag schwimmen.; Als ich jung bin, gingte ich jeden Tag schwimmen. | als + Präteritum; động từ chính ngay sau.
Welcher Satz ist richtig? | Chọn câu đúng. | Nachdem wir den Salon renoviert hatten, kamen mehr Kunden. | Nachdem wir den Salon renovieren, kamen mehr Kunden.; Nachdem wir den Salon renoviert haben, kamen mehr Kunden hatten. | nachdem + Plusquamperfekt.
Präteritum von „bringen“ (er): | Präteritum của „bringen“ (er): | brachte | bringte; brang | bringen → brachte.
Präteritum von „denken“ (ich): | Präteritum của „denken“ (ich): | dachte | denkte; dankte | denken → dachte.
Präteritum von „schreiben“ (sie): | Präteritum của „schreiben“ (sie): | schrieb | schreibte; schrob | schreiben → schrieb.
Welcher Satz ist richtig? | Chọn câu đúng. | Wir mussten lange auf den Bus warten. | Wir müssten lange auf den Bus warten gestern.; Wir mussten lange auf den Bus gewartet. | musste + nguyên mẫu cuối.
Was ist natürlicher beim Sprechen in Österreich? | Khi nói ở Áo, câu nào tự nhiên hơn? | Ich bin gestern nach Linz gefahren. | Ich fuhr gestern nach Linz.; Ich fahrte gestern nach Linz. | Khi nói: Perfekt.
Welcher Satz ist richtig? | Chọn câu đúng. | Es war einmal ein König, der drei Töchter hatte. | Es ist einmal ein König gewesen, der drei Töchter hat.; Es war einmal ein König, der hatte drei Töchter hatte. | Mở đầu truyện cổ tích.
Welcher Satz ist richtig? | Chọn câu đúng. | Bevor sie nach Wien zog, hatte sie in Brünn gewohnt. | Bevor sie nach Wien zog, hatte sie in Brünn gewohnen.; Bevor sie zog nach Wien, sie hatte in Brünn gewohnt. | Plusquamperfekt cho việc trước đó.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich wusste nicht, dass du Vietnamesisch sprichst. | Ich wisste nicht, dass du Vietnamesisch sprichst.; Ich wusste nicht, dass du sprichst Vietnamesisch. | wissen → wusste; dass + động từ cuối.

# listen
Früher war hier eine Bäckerei, jetzt ist hier ein Salon. | Was war früher hier? | Trước đây ở đây là gì? | eine Bäckerei | ein Salon; eine Bank | Früher war hier eine Bäckerei. | Trước kia ở đây là tiệm bánh, giờ là tiệm tóc.
Ich konnte gestern nicht kommen, weil ich arbeiten musste. | Warum kam die Person nicht? | Vì sao không đến? | Sie musste arbeiten. | Sie war krank.; Sie hatte keine Lust. | arbeiten musste. | Hôm qua tôi không đến được vì phải làm.
Als Kind wollte ich Lehrerin werden. | Was wollte die Person werden? | Hồi nhỏ muốn làm nghề gì? | Lehrerin | Ärztin; Friseurin | wollte … Lehrerin. | Hồi nhỏ tôi muốn làm giáo viên.
Nachdem wir den Kredit bekommen hatten, kauften wir neue Stühle. | Was kauften sie? | Họ mua gì? | neue Stühle | ein Auto; Haarfarben | kauften wir neue Stühle. | Sau khi được vay, chúng tôi mua ghế mới.
Damals hatten wir kein Auto und fuhren mit dem Fahrrad. | Wie fuhren sie damals? | Hồi đó họ đi bằng gì? | mit dem Fahrrad | mit dem Auto; mit dem Bus | fuhren mit dem Fahrrad. | Hồi đó chúng tôi không có ô tô, đi xe đạp.
Plötzlich ging das Licht aus und wir mussten aufhören. | Was passierte? | Chuyện gì xảy ra? | Das Licht ging aus. | Das Wasser war kalt.; Ein Kunde kam. | das Licht ging aus. | Đột nhiên mất điện và chúng tôi phải dừng.

# table: Präteritum thường gặp
Infinitiv | ich / er | wir / sie
sein | war | waren
haben | hatte | hatten
können | konnte | konnten
müssen | musste | mussten
gehen | ging | gingen
kommen | kam | kamen
machen | machte | machten

# dialog: Kể chuyện ngày xưa
Anna: Wie war es, als du nach Tschechien kamst? | Hồi mới sang Séc thế nào?
Lan: Schwer. Ich konnte die Sprache nicht und hatte keine Freunde. | Khó lắm. Chị không biết tiếng và không có bạn.
Anna: Wo hast du damals gearbeitet? | Hồi đó chị làm ở đâu?
Lan: Zuerst in einem Geschäft. Nachdem ich die Ausbildung gemacht hatte, wechselte ich in einen Salon. | Đầu tiên ở cửa hàng. Sau khi học nghề xong, chị chuyển sang tiệm tóc.
Anna: Und dann hast du deinen eigenen Salon eröffnet! | Rồi chị mở tiệm riêng!

# read: Aus der Lokalzeitung
Im Jahr 2018 eröffnete die Vietnamesin Lan Nguyen in Vyšší Brod einen kleinen Salon. Am Anfang kamen nur wenige Kunden, denn kaum jemand kannte das Geschäft. Nachdem Lan Werbung im Internet gemacht hatte, kamen auch Kundinnen aus Österreich. Heute arbeiten vier Frauen im Salon, und viele Gäste fahren extra aus Rohrbach und Freistadt über die Grenze.
# readvi
Năm 2018 chị Lan Nguyễn người Việt mở một tiệm nhỏ ở Vyšší Brod. Lúc đầu chỉ có ít khách vì hầu như không ai biết tiệm. Sau khi Lan quảng cáo trên mạng, khách từ Áo cũng đến. Ngày nay bốn phụ nữ làm ở tiệm, nhiều khách còn lái xe sang biên giới từ Rohrbach và Freistadt.
# rq
Wann eröffnete Lan den Salon? | Lan mở tiệm khi nào? | 2018 | 2008; 2016 | „Im Jahr 2018 eröffnete …“.
Warum kamen am Anfang wenige Kunden? | Vì sao lúc đầu ít khách? | Kaum jemand kannte den Salon. | Der Salon war teuer.; Er war oft geschlossen. | „kaum jemand kannte das Geschäft“.
Was änderte sich nach der Werbung? | Sau quảng cáo có gì thay đổi? | Kundinnen aus Österreich kamen. | Der Salon schloss.; Lan zog nach Österreich. | „kamen auch Kundinnen aus Österreich“.
Wie viele Frauen arbeiten heute dort? | Giờ có mấy phụ nữ làm ở đó? | vier | drei; fünf | „vier Frauen“.
`)

const konjunktiv = adultLesson({
  id: 'deb1-konjunktiv', cefr: 'B1', lang: 'de', icon: '💭', title: { cs: 'Konjunktiv II – würde, hätte, wäre, könnte', vi: 'Thức giả định Konjunktiv II – lịch sự, ước muốn, khuyên' },
  theory: [
    { cs: 'Ich würde gern nach Italien fahren.', vi: 'würde + nguyên mẫu = sẽ (giả định), dùng cho phần lớn động từ.' },
    { cs: 'hätte · wäre · könnte · müsste · dürfte', vi: 'Với haben, sein và động từ khuyết thiếu dùng dạng riêng: ich hätte, ich wäre, ich könnte.' },
    { cs: 'Wenn ich mehr Zeit hätte, würde ich mehr lesen.', vi: 'Điều kiện không có thật: Wenn + Konjunktiv II …, (dann) würde …' },
    { cs: 'Könnten Sie mir bitte helfen? · Hätten Sie kurz Zeit?', vi: 'Lịch sự nhất: Könnten Sie …? / Würden Sie …? / Hätten Sie …? – rất hay dùng với khách.' },
    { cs: 'Sie sollten mehr schlafen. · An Ihrer Stelle würde ich …', vi: 'Khuyên: Sie sollten … / An Ihrer Stelle würde ich … (Nếu là anh/chị, tôi sẽ …).' },
  ],
  phrases: [
    { cs: 'Könnten Sie bitte etwas langsamer sprechen?', vi: 'Anh/chị nói chậm hơn chút được không?' },
    { cs: 'Ich hätte gern einen Termin am Freitag.', vi: 'Tôi muốn một lịch hẹn vào thứ Sáu.' },
    { cs: 'Wenn ich besser Deutsch könnte, würde ich in Linz arbeiten.', vi: 'Nếu giỏi tiếng Đức hơn, tôi sẽ làm ở Linz.' },
    { cs: 'An Ihrer Stelle würde ich die Haare nicht so bald wieder färben.', vi: 'Nếu là chị, em sẽ không nhuộm lại sớm thế.' },
  ],
  remember: { cs: 'würde + Infinitiv · hätte · wäre · könnte', vi: 'Wenn ich reich wäre, würde ich reisen.' },
  tip: 'Thay mọi „Können Sie …?“ với khách bằng „Könnten Sie …?“ – nghe lịch sự hơn hẳn.',
  mistakes: ['„Wenn ich würde Zeit haben“ → đúng: „Wenn ich Zeit hätte“.', '„Ich würde gern haben“ → tự nhiên hơn: „Ich hätte gern“.', '„Wenn ich reich bin, würde ich …“ → đúng: „Wenn ich reich wäre, …“.'],
}, `
# words
würde | sẽ (giả định) | | Konjunktiv II của werden · ich/er würde, du würdest, wir/sie würden
hätte | sẽ có (giả định) | | Konjunktiv II của haben · ich/er hätte, du hättest, wir/sie hätten
wäre | sẽ là (giả định) | | Konjunktiv II của sein · ich/er wäre, du wärst, wir/sie wären
könnte | có thể (lịch sự / giả định) | | Konjunktiv II của können · ich/er könnte, du könntest, wir/sie könnten
sollte | nên | | của sollen · ich/er sollte, du solltest, wir/sie sollten
der Wunsch | mong ước | | die Wünsche
der Rat | lời khuyên | | thường không có số nhiều · nhiều lời khuyên: die Ratschläge
der Traum | giấc mơ | 💭 | die Träume
an Ihrer Stelle | nếu ở vị trí của anh/chị
höflich | lịch sự
reich | giàu
gewinnen | thắng / trúng | 🏆 | er gewinnt · hat gewonnen
das Lotto | xổ số | 🎰 | thường không có số nhiều · im Lotto gewinnen = trúng xổ số
die Weltreise | chuyến du lịch vòng quanh thế giới | 🌍 | die Weltreisen
leider | tiếc là
eigentlich | thật ra
lieber | thích … hơn | | so sánh của gern: gern · lieber · am liebsten
sich leisten | đủ tiền cho | | er leistet sich · hat sich geleistet · mir (Dativ): Das kann ich mir nicht leisten.
ehrlich gesagt | thành thật mà nói
vorschlagen | đề xuất | | er schlägt vor · hat vorgeschlagen (động từ tách)

# easy
Ich ___ gern nach Italien fahren. | Tôi muốn đi Ý. | würde | werde; wäre | würde + nguyên mẫu.
Wenn ich reich ___ , würde ich reisen. | Nếu giàu, tôi sẽ đi du lịch. | wäre | bin; war | sein → wäre.
Wenn ich Zeit ___ , würde ich kommen. | Nếu có thời gian, tôi sẽ đến. | hätte | habe; hatte | haben → hätte.
___ Sie mir bitte helfen? | Anh/chị giúp tôi được không? | Könnten | Können Sie bitte; Kannst | Lịch sự: Könnten Sie …?
Ich ___ gern einen Kaffee. | Tôi muốn một cà phê. | hätte | habe; würde | Ich hätte gern …
Sie ___ mehr Wasser trinken. | Chị nên uống nhiều nước hơn. | sollten | sollen; sollte Sie | Sie sollten.
Wenn ich im Lotto ___ , würde ich ein Haus kaufen. | Nếu trúng xổ số, tôi sẽ mua nhà. | gewinnen würde | gewinne; gewann | würde + nguyên mẫu ở mệnh đề wenn cũng được.
Mein ___ ist eine Weltreise. | Ước mơ của tôi là đi vòng quanh thế giới. | Traum | Rat; Wunsch Traum | der Traum.
Ich trinke ___ Tee als Kaffee. | Tôi thích trà hơn cà phê. | lieber | gern; mehr gern | lieber = thích hơn.
Das kann ich mir nicht ___ . Es ist zu teuer. | Tôi không đủ tiền mua cái đó. | leisten | kaufen sich; gönnen | sich leisten = đủ tiền.

# medium
Wenn ich mehr Geld ___ , würde ich einen zweiten Salon eröffnen. | Nếu có nhiều tiền hơn, tôi sẽ mở tiệm thứ hai. | hätte | habe; würde | Wenn + hätte.
An Ihrer Stelle ___ ich zum Arzt gehen. | Nếu là anh, tôi sẽ đi khám. | würde | werde; wäre | An Ihrer Stelle würde ich …
___ Sie mir das Salz geben? | Anh đưa giúp tôi lọ muối được không? | Würden | Werden; Wären | Würden Sie … ? lịch sự.
Es ___ schön, wenn du kommen könntest. | Sẽ thật tuyệt nếu bạn đến được. | wäre | ist; war | Es wäre schön, …
Wenn ich besser Deutsch ___ , hätte ich mehr Kunden. | Nếu giỏi tiếng Đức hơn, tôi sẽ có nhiều khách hơn. | könnte | kann; konnte | können → könnte.
Ich ___ vor, dass wir morgen anfangen. | Tôi đề xuất ngày mai bắt đầu. | schlage | schlagen; vorschlage | vorschlagen → schlage … vor.
___ gesagt, gefällt mir die Farbe nicht. | Thành thật mà nói, tôi không thích màu này. | Ehrlich | Eigentlich ehrlich; Höflich | ehrlich gesagt.
Du ___ nicht so viel arbeiten. | Bạn không nên làm nhiều thế. | solltest | sollst; sollte | du → solltest.
Was ___ du an meiner Stelle machen? | Ở vị trí tôi bạn sẽ làm gì? | würdest | wirst; würde | du → würdest.
Ich ___ eigentlich lieber am Montag kommen. | Thật ra tôi muốn đến thứ Hai hơn. | würde | werde; wollte würde | würde lieber + nguyên mẫu.

# hard
Welcher Satz ist richtig? | Chọn câu đúng. | Wenn ich Zeit hätte, würde ich mehr Sport machen. | Wenn ich würde Zeit haben, ich würde mehr Sport machen.; Wenn ich Zeit habe, würde ich mehr Sport gemacht. | Wenn + hätte, würde + nguyên mẫu.
Welche Bitte ist am höflichsten? | Câu nhờ nào lịch sự nhất? | Könnten Sie mir vielleicht kurz helfen? | Hilf mir!; Sie helfen mir jetzt. | Könnten Sie vielleicht …?
Welcher Satz ist richtig? | Chọn câu đúng. | Wenn ich du wäre, würde ich das Angebot annehmen. | Wenn ich du bin, würde ich das Angebot annehmen.; Wenn ich du wäre, ich würde annehmen das Angebot. | wäre; động từ chính ngay sau, nguyên mẫu cuối.
„Wenn ich reich wäre“ bedeutet: | „Wenn ich reich wäre“ nghĩa là: | Ich bin nicht reich. | Ich war reich.; Ich werde reich. | Konjunktiv II = không có thật.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich wünschte, ich könnte besser kochen. | Ich wünschte, ich kann besser kochen.; Ich wünsche, ich könnte kochen besser. | wünschte + Konjunktiv II.
Welcher Satz ist richtig? | Chọn câu đúng. | Hätten Sie am Dienstag Zeit für einen Termin? | Hätten Sie Zeit am Dienstag für ein Termin?; Würden Sie Zeit haben hätten am Dienstag? | Hätten Sie …?
Welcher Ratschlag ist höflich? | Lời khuyên nào lịch sự? | Vielleicht sollten Sie eine Kur machen. | Machen Sie sofort eine Kur!; Sie müssen eine Kur. | Vielleicht sollten Sie …
Welcher Satz ist richtig? | Chọn câu đúng. | Es wäre besser, wenn wir früher anfangen würden. | Es ist besser, wenn wir früher anfangen würden wäre.; Es wäre besser, wenn wir würden früher anfangen. | wenn + động từ cuối.
Konjunktiv II von „müssen“ (ich): | Konjunktiv II của „müssen“ (ich): | müsste | musste; muss | müssen → müsste.
Welcher Satz ist richtig? | Chọn câu đúng. | Ohne dich hätte ich das nicht geschafft. | Ohne dich habe ich das nicht geschafft hätte.; Ohne dich würde ich das nicht geschafft. | Quá khứ giả định: hätte + Partizip II.

# listen
Wenn ich mehr Zeit hätte, würde ich richtig Deutsch lernen. | Warum lernt die Person nicht richtig Deutsch? | Vì sao chưa học bài bản? | keine Zeit | kein Geld; keine Lust | Wenn ich mehr Zeit hätte. | Nếu có thêm thời gian, tôi sẽ học tiếng Đức bài bản.
Könnten Sie mich bitte morgen zurückrufen? | Was möchte die Person? | Người này muốn gì? | einen Rückruf morgen | einen Termin heute; eine Rechnung | morgen zurückrufen. | Mai anh/chị gọi lại cho tôi được không?
An Ihrer Stelle würde ich diese Wohnung nicht nehmen. Sie ist zu laut. | Was rät die Person? | Lời khuyên là gì? | die Wohnung nicht nehmen | die Wohnung nehmen; die Wohnung mieten | würde … nicht nehmen. | Nếu là anh, tôi không lấy căn hộ này. Ồn quá.
Ich hätte gern einen Termin für Strähnen. | Was möchte die Kundin? | Khách muốn gì? | Strähnen | einen Haarschnitt; eine Maniküre | Strähnen = highlight. | Tôi muốn đặt lịch làm highlight.
Es wäre schön, wenn wir uns bald wiedersehen könnten. | Was wünscht sich die Person? | Người này mong gì? | ein baldiges Wiedersehen | eine Reise; mehr Geld | wiedersehen könnten. | Sẽ thật tuyệt nếu sớm gặp lại nhau.
Ehrlich gesagt würde ich lieber am Vormittag kommen. | Wann möchte die Person lieber kommen? | Muốn đến lúc nào? | am Vormittag | am Nachmittag; am Abend | lieber am Vormittag. | Thành thật mà nói tôi muốn đến buổi sáng hơn.

# table: Konjunktiv II
Infinitiv | ich / er | Ví dụ
sein | wäre | Wenn ich reich wäre, …
haben | hätte | Ich hätte gern …
können | könnte | Könnten Sie …?
müssen | müsste | Ich müsste mehr lernen.
werden | würde | Ich würde gern reisen.
sollen | sollte | Sie sollten …

# dialog: Tư vấn khách
Kundin: Ich möchte die Haare wieder blond färben. | Tôi muốn nhuộm lại tóc vàng.
Lan: Ehrlich gesagt würde ich noch zwei Wochen warten. Die Haare sind noch trocken. | Thành thật mà nói, em sẽ chờ thêm hai tuần. Tóc vẫn còn khô.
Kundin: Was würden Sie mir denn empfehlen? | Vậy cô khuyên tôi gì?
Lan: Heute könnten wir eine Pflegekur machen. Das wäre gut für die Haare. | Hôm nay mình có thể làm dưỡng. Như vậy tốt cho tóc.
Kundin: Gut, das machen wir. | Được, làm vậy đi.

# read: Wenn ich könnte …
Viele Mitarbeiterinnen im Salon haben Träume. Anna würde gern eine Weltreise machen, wenn sie genug Geld hätte. Lan wäre glücklich, wenn ihre Eltern näher wohnen würden. Und Minh sagt: „Wenn ich noch einmal 20 wäre, würde ich zuerst Deutsch lernen und dann den Salon eröffnen.“
# readvi
Nhiều nhân viên ở tiệm có ước mơ. Anna muốn đi vòng quanh thế giới nếu có đủ tiền. Lan sẽ hạnh phúc nếu bố mẹ sống gần hơn. Còn Minh nói: „Nếu được 20 tuổi lần nữa, tôi sẽ học tiếng Đức trước rồi mới mở tiệm.“
# rq
Was fehlt Anna für die Weltreise? | Anna thiếu gì để đi vòng quanh thế giới? | Geld | Zeit; ein Reisepartner | „wenn sie genug Geld hätte“.
Was wünscht sich Lan? | Lan mong gì? | dass ihre Eltern näher wohnen | einen neuen Salon; eine Reise | „wenn ihre Eltern näher wohnen würden“.
Was würde Minh anders machen? | Minh sẽ làm khác điều gì? | zuerst Deutsch lernen | keinen Salon eröffnen; nach Vietnam gehen | „zuerst Deutsch lernen“.
Sind die Träume schon Realität? | Ước mơ đã thành hiện thực chưa? | Nein, es sind Wünsche. | Ja, alle.; Nur Annas Traum. | Konjunktiv II = chưa có thật.
`)

const passiv = adultLesson({
  id: 'deb1-passiv', cefr: 'B1', lang: 'de', icon: '🏭', title: { cs: 'Das Passiv – wird gemacht, wurde gebaut', vi: 'Câu bị động tiếng Đức' },
  theory: [
    { cs: 'Der Salon wird jeden Tag geputzt.', vi: 'Bị động hiện tại: werden (chia) + Partizip II (cuối câu). Dùng khi việc quan trọng hơn người làm.' },
    { cs: 'Das Kloster wurde 1259 gegründet.', vi: 'Bị động quá khứ: wurde/wurden + Partizip II.' },
    { cs: 'Die Haare werden von Anna geschnitten.', vi: 'Người làm: von + Dativ.' },
    { cs: 'Hier darf nicht geraucht werden. · Die Rechnung muss bezahlt werden.', vi: 'Với động từ khuyết thiếu: Modalverb + Partizip II + werden (cuối câu). Rất hay gặp trên biển báo, quy định.' },
    { cs: 'Das Paket ist geliefert worden.', vi: 'Perfekt bị động: ist + Partizip II + worden (không phải geworden).' },
  ],
  phrases: [
    { cs: 'Ihre Nägel werden in 45 Minuten fertig sein.', vi: 'Móng của chị sẽ xong sau 45 phút.' },
    { cs: 'Die Produkte werden in Italien hergestellt.', vi: 'Sản phẩm được sản xuất tại Ý.' },
    { cs: 'Im Gebäude darf nicht geraucht werden.', vi: 'Không được hút thuốc trong tòa nhà.' },
    { cs: 'Die Bestellung wurde gestern verschickt.', vi: 'Đơn hàng đã được gửi đi hôm qua.' },
  ],
  remember: { cs: 'werden + Partizip II · wurde + Partizip II · muss … werden', vi: 'Perfekt bị động: ist … worden.' },
  tip: 'Chụp ảnh biển báo, nhãn sản phẩm bằng tiếng Đức và tìm câu bị động.',
  mistakes: ['„Der Salon ist jeden Tag geputzt“ (trạng thái) ≠ „wird geputzt“ (hành động).', '„ist geliefert geworden“ → đúng: „ist geliefert worden“.', '„Die Rechnung muss werden bezahlt“ → đúng: „muss bezahlt werden“.'],
}, `
# words
werden | được / trở thành |  | er wird · ist geworden (bị động: ist … worden)
herstellen | sản xuất | 🏭 | er stellt her · hat hergestellt · động từ tách
bauen | xây | 🏗️ | er baut · hat gebaut
gründen (Kloster) | thành lập (tổ chức) |  | er gründet · hat gegründet
reparieren | sửa chữa | 🔧 | er repariert · hat repariert
liefern | giao hàng | 📦 | er liefert · hat geliefert
verschicken | gửi đi |  | er verschickt · hat verschickt
erlauben | cho phép |  | er erlaubt · hat erlaubt · jemandem etwas erlauben
verbieten | cấm | 🚫 | er verbietet · hat verboten
übersetzen | dịch |  | er übersetzt · hat übersetzt (không tách)
anbauen | trồng trọt | 🌱 | er baut an · hat angebaut · động từ tách
stehlen | ăn trộm |  | er stiehlt · hat gestohlen
beschädigen | làm hư hại |  | er beschädigt · hat beschädigt
informieren | thông báo |  | er informiert · hat informiert · über + Akkusativ
die Bestellung | đơn đặt hàng |  | die Bestellungen
das Gebäude | tòa nhà |  | die Gebäude
die Vorschrift | quy định |  | die Vorschriften
renovieren | sửa sang |  | er renoviert · hat renoviert
besichtigen | tham quan |  | er besichtigt · hat besichtigt
das Denkmal | di tích | 🏛️ | die Denkmäler

# easy
Der Salon ___ jeden Tag geputzt. | Tiệm được dọn mỗi ngày. | wird | ist; werden | Präsens Passiv: wird + Partizip.
Die Haare ___ gewaschen. | Tóc được gội. | werden | wird; wurde | die Haare (số nhiều) → werden.
Das Kloster ___ 1259 gegründet. | Tu viện được thành lập năm 1259. | wurde | wird; ist | Präteritum Passiv: wurde.
Die Produkte werden in Italien ___ . | Sản phẩm được sản xuất ở Ý. | hergestellt | herstellen; herstellt | Partizip II cuối.
Hier ___ nicht geraucht werden. | Ở đây không được hút thuốc. | darf | wird; ist | Modalverb + Partizip + werden.
Das Auto wird morgen ___ . | Mai xe được sửa. | repariert | reparieren; gerepariert | -ieren: không ge.
Reis wird in Vietnam ___ . | Lúa được trồng ở Việt Nam. | angebaut | anbauen; geanbaut | an-ge-baut.
Mein Fahrrad wurde ___ ! | Xe đạp của tôi bị trộm! | gestohlen | gestehlt; stahl | stehlen → gestohlen.
Die Rechnung muss heute ___ werden. | Hóa đơn phải được thanh toán hôm nay. | bezahlt | bezahlen; gezahlt bezahlt | Partizip trước werden.
Die Bestellung ___ gestern verschickt. | Đơn hàng được gửi hôm qua. | wurde | wird; ist | gestern → wurde.

# medium
Die Haare werden ___ Anna geschnitten. | Tóc được Anna cắt. | von | durch Anna von; mit | von + người làm.
Das Paket ist gestern geliefert ___ . | Bưu kiện đã được giao hôm qua. | worden | geworden; wurde | Perfekt Passiv: worden.
Die Kunden ___ über die neuen Preise informiert. | Khách đã được báo về giá mới. | wurden | wurde; werden worden | die Kunden → wurden.
Der Brief wird ins Deutsche ___ . | Lá thư được dịch sang tiếng Đức. | übersetzt | geübersetzt; übersetzen | über- không tách, không ge.
Das Frühstück ist im Preis ___ . | Bữa sáng đã gồm trong giá. | inbegriffen | inbegreifen; begriffen ist | im Preis inbegriffen.
Die Wohnung ___ renoviert werden. | Căn hộ cần được sửa sang. | muss | wird muss; ist | Modalverb + Partizip + werden.
Das Haus wurde durch den Sturm ___ . | Ngôi nhà bị bão làm hư hại. | beschädigt | beschädigen; gebeschädigt | be- không ge.
Das Kloster kann ___ werden. | Tu viện có thể tham quan được. | besichtigt | besichtigen; gebesichtigt | Partizip + werden.
Rauchen ist hier ___ . | Ở đây cấm hút thuốc. | verboten | verbieten; verbietet | Zustandspassiv: ist verboten.
Wann ___ das Auto repariert? | Khi nào xe được sửa? | wird | ist; werden | Câu hỏi: wird … repariert?

# hard
Welcher Satz ist passiv? | Câu nào là bị động? | Die Haare wurden von Anna gefärbt. | Anna färbte die Haare.; Anna hat die Haare gefärbt. | wurde + Partizip + von.
Aktiv → Passiv: „Man verkauft die Tickets online.“ | Chủ động → bị động: | Die Tickets werden online verkauft. | Die Tickets verkaufen online.; Die Tickets wurden online verkauft von man. | werden + Partizip; bỏ „man“.
Aktiv → Passiv: „Jemand hat mein Handy gestohlen.“ | Chủ động → bị động: | Mein Handy ist gestohlen worden. | Mein Handy hat gestohlen worden.; Mein Handy ist gestohlen geworden. | Perfekt Passiv: ist … worden.
Welcher Satz ist richtig? | Chọn câu đúng. | Die neuen Regeln müssen beachtet werden. | Die neuen Regeln müssen werden beachtet.; Die neuen Regeln müssen beachten werden. | Partizip + werden cuối câu.
Welcher Satz ist richtig? | Chọn câu đúng. | Der Raum wird gerade gereinigt. | Der Raum ist gerade reinigen.; Der Raum wird gerade reinigt. | wird + Partizip II.
Welcher Satz ist richtig? | Chọn câu đúng. | Wo wurde das Foto gemacht? | Wo wurde gemacht das Foto?; Wo ist das Foto gemacht wurde? | W-Frage + wurde + … + Partizip.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich bin 1985 geboren. | Ich wurde 1985 geboren worden.; Ich habe 1985 geboren. | Câu cố định: Ich bin … geboren.
Welcher Satz ist NICHT passiv? | Câu nào KHÔNG phải bị động? | Das Team putzte den Salon. | Der Salon wurde geputzt.; Der Salon wird täglich geputzt. | putzte = chủ động.
Das Schild sagt „Trinkgeld nicht inbegriffen“. Das bedeutet: | Biển ghi vậy nghĩa là: | Das Trinkgeld ist nicht im Preis. | Trinkgeld ist verboten.; Trinkgeld ist gratis. | nicht inbegriffen = không bao gồm.
Welcher Satz ist richtig? | Chọn câu đúng. | Das Paket konnte nicht zugestellt werden. | Das Paket konnte nicht zustellen werden.; Das Paket konnte nicht zugestellt worden. | Modalverb quá khứ + Partizip + werden.

# listen
Ihr Auto wird am Freitag fertig sein. | Wann ist das Auto fertig? | Khi nào xe xong? | Freitag | Donnerstag; heute | am Freitag. | Xe của anh/chị sẽ xong vào thứ Sáu.
Diese Produkte werden in Italien ohne Tierversuche hergestellt. | Wo werden die Produkte hergestellt? | Sản xuất ở đâu? | in Italien | in Frankreich; in Österreich | in Italien hergestellt. | Các sản phẩm này được sản xuất tại Ý, không thử nghiệm trên động vật.
Das Museum wurde 1890 gebaut und letztes Jahr renoviert. | Wann wurde das Museum renoviert? | Bảo tàng được sửa khi nào? | letztes Jahr | 1890; nächstes Jahr | letztes Jahr renoviert. | Bảo tàng xây năm 1890 và được sửa năm ngoái.
Leider ist das Paket noch nicht geliefert worden. | Ist das Paket da? | Bưu kiện đến chưa? | noch nicht | ja; es wurde zurückgeschickt | noch nicht geliefert. | Tiếc là bưu kiện chưa được giao.
Hier kann mit Karte oder bar bezahlt werden. | Wie kann man zahlen? | Trả bằng gì? | mit Karte oder bar | nur mit Karte; nur bar | Karte oder bar. | Ở đây có thể trả bằng thẻ hoặc tiền mặt.
Meine Geldbörse wurde im Bus gestohlen. | Wo wurde die Geldbörse gestohlen? | Ví bị trộm ở đâu? | im Bus | in der Arbeit; im Geschäft | im Bus gestohlen. | Ví của tôi bị trộm trên xe buýt.

# table: Passiv theo thì
Zeit | Form | Ví dụ
Präsens | wird + Partizip II | Das Auto wird repariert.
Präteritum | wurde + Partizip II | Das Auto wurde repariert.
Perfekt | ist + Partizip II + worden | Das Auto ist repariert worden.
mit Modalverb | muss + Partizip II + werden | Das Auto muss repariert werden.
Zustand | ist + Partizip II | Das Auto ist repariert.

# dialog: Gọi điện hỏi xe ở xưởng
Lan: Grüß Gott, ich rufe wegen meines Autos an. Ist es schon repariert worden? | Xin chào, tôi gọi về chiếc xe. Sửa xong chưa?
Mechaniker: Noch nicht. Das Ersatzteil wurde gestern bestellt. | Chưa. Phụ tùng mới được đặt hôm qua.
Lan: Wann wird es geliefert? | Khi nào được giao?
Mechaniker: Morgen früh. Am Nachmittag kann das Auto abgeholt werden. | Sáng mai. Chiều mai có thể lấy xe.
Lan: Kann mit Karte bezahlt werden? | Trả thẻ được không?
Mechaniker: Ja, natürlich. | Được chứ.

# read: Stift Hohenfurth
Das Kloster Vyšší Brod (auf Deutsch: Hohenfurth) wurde 1259 von Wok von Rosenberg gegründet. Es wird jedes Jahr von tausenden Touristen besucht. In der berühmten Bibliothek werden etwa 70.000 Bücher aufbewahrt; einige wurden mit der Hand geschrieben. Führungen werden auf Tschechisch, Deutsch und Englisch angeboten.
# readvi
Tu viện Vyšší Brod (tiếng Đức: Hohenfurth) được Wok von Rosenberg thành lập năm 1259. Mỗi năm có hàng nghìn du khách đến thăm. Thư viện nổi tiếng lưu giữ khoảng 70.000 cuốn sách; một số được viết tay. Có tour hướng dẫn bằng tiếng Séc, Đức và Anh.
# rq
Wer gründete das Kloster? | Ai thành lập tu viện? | Wok von Rosenberg | ein König; die Touristen | „von Wok von Rosenberg gegründet“.
Wie heißt Vyšší Brod auf Deutsch? | Vyšší Brod tiếng Đức gọi là gì? | Hohenfurth | Rosenberg; Krumau | „auf Deutsch: Hohenfurth“.
Wie viele Bücher gibt es? | Có bao nhiêu sách? | etwa 70.000 | etwa 7.000; 1.259 | „etwa 70.000 Bücher“.
In welchen Sprachen gibt es Führungen? | Tour có những ngôn ngữ nào? | Tschechisch, Deutsch, Englisch | nur Deutsch; Tschechisch und Deutsch | „auf Tschechisch, Deutsch und Englisch“.
`)

const brief = adultLesson({
  id: 'deb1-brief', cefr: 'B1', lang: 'de', icon: '📧', title: { cs: 'Formelle E-Mails und Beschwerden', vi: 'Email trang trọng, khiếu nại, chăm sóc khách hàng' },
  theory: [
    { cs: 'Sehr geehrte Frau Huber, … Mit freundlichen Grüßen', vi: 'Thư trang trọng: Sehr geehrte Frau … / Sehr geehrter Herr … ; không biết tên: Sehr geehrte Damen und Herren. Kết: Mit freundlichen Grüßen (không có dấu phẩy sau).' },
    { cs: 'Liebe Anna, … Liebe Grüße / Viele Grüße', vi: 'Thư thân mật: Liebe/Lieber …, kết: Liebe Grüße. Ở Áo thư gửi khách quen hay dùng „Liebe Grüße“.' },
    { cs: 'Ich schreibe Ihnen, weil … · Hiermit möchte ich mich beschweren über …', vi: 'Nêu mục đích: Ich schreibe Ihnen, weil … / Ich möchte mich über … beschweren (khiếu nại về …).' },
    { cs: 'Ich wäre Ihnen dankbar, wenn Sie … könnten.', vi: 'Đề nghị rất lịch sự: Ich wäre Ihnen dankbar, wenn … (Tôi rất biết ơn nếu …).' },
    { cs: 'Wir entschuldigen uns für die Unannehmlichkeiten.', vi: 'Xin lỗi khách trang trọng. Ich freue mich auf Ihre Antwort = Mong nhận được trả lời.' },
  ],
  phrases: [
    { cs: 'Vielen Dank für Ihre E-Mail.', vi: 'Cảm ơn email của anh/chị.' },
    { cs: 'Hiermit bestätige ich Ihren Termin am 5. Mai um 10 Uhr.', vi: 'Tôi xin xác nhận lịch hẹn của chị ngày 5/5 lúc 10 giờ.' },
    { cs: 'Im Anhang finden Sie die Rechnung.', vi: 'Hóa đơn ở file đính kèm.' },
    { cs: 'Wir entschuldigen uns für die Verspätung.', vi: 'Chúng tôi xin lỗi vì sự chậm trễ.' },
    { cs: 'Ich freue mich auf Ihre Antwort.', vi: 'Mong sớm nhận được hồi âm.' },
  ],
  remember: { cs: 'Sehr geehrte/r … – Mit freundlichen Grüßen', vi: 'Trong thư, Sie / Ihnen / Ihr luôn viết hoa.' },
  tip: 'Lưu sẵn 5 mẫu email tiếng Đức: xác nhận lịch, nhắc lịch, xin lỗi, báo giá, cảm ơn.',
  mistakes: ['„Sehr geehrte Herr Huber“ → đúng: „Sehr geehrter Herr Huber“.', '„Mit freundlichen Grüßen,“ – không đặt dấu phẩy sau.', '„Hallo Herr Direktor“ trong thư cơ quan → dùng „Sehr geehrter …“.'],
}, `
# words
sich beschweren | khiếu nại | | er beschwert sich · hat sich beschwert · sich bei jemandem über + Akkusativ beschweren
die Beschwerde | lời khiếu nại | | die Beschwerden
die Rückerstattung | sự hoàn tiền | 💶 | die Rückerstattungen
die Rechnung (Firma) | hóa đơn (công ty) | 🧾 | die Rechnungen
der Anhang | file đính kèm | 📎 | die Anhänge · im Anhang = trong file đính kèm
bestätigen | xác nhận | | er bestätigt · hat bestätigt
die Anfrage | yêu cầu / câu hỏi | | die Anfragen
sich entschuldigen | xin lỗi | | er entschuldigt sich · hat sich entschuldigt · sich bei jemandem für + Akkusativ entschuldigen
die Unannehmlichkeit | sự phiền toái | | die Unannehmlichkeiten
dankbar | biết ơn
antworten (Brief) | hồi âm | | er antwortet · hat geantwortet · jemandem / auf + Akkusativ antworten
verfügbar | còn trống / có sẵn
leider (Brief) | rất tiếc (trong thư)
Grüße | lời chào cuối thư | | chỉ số nhiều (số ít: der Gruß) · Mit freundlichen Grüßen
zufrieden | hài lòng | 😊
enttäuscht | thất vọng | 😞
der Gutschein | phiếu quà tặng | 🎁 | die Gutscheine
das Personal | nhân viên | | không có số nhiều
die Rückmeldung | phản hồi | | die Rückmeldungen
das Angebot | đề nghị / báo giá | | die Angebote

# easy
Sehr geehrte ___ und Herren, | Kính gửi quý ông bà, | Damen | Frauen; Dame | Sehr geehrte Damen und Herren.
Mit freundlichen ___ | Trân trọng | Grüßen | Gruß; Grüße | Mit freundlichen Grüßen.
Im ___ finden Sie die Rechnung. | Hóa đơn ở file đính kèm. | Anhang | Angebot; Anfrage | der Anhang.
Ich möchte mich ___ den Service beschweren. | Tôi muốn khiếu nại về dịch vụ. | über | von; für | sich beschweren über.
Ich möchte eine ___ . Das Gerät ist kaputt. | Tôi muốn được hoàn tiền, máy hỏng. | Rückerstattung | Rechnung; Gutschein Geld | die Rückerstattung.
Vielen Dank für Ihre ___ . | Cảm ơn email của anh/chị. | E-Mail | Mail schreiben; Grüße | Dank für + Akk.
___ ist der Artikel nicht mehr verfügbar. | Rất tiếc mặt hàng không còn nữa. | Leider | Gern; Zum Glück | leider = rất tiếc.
Sind Sie am Montag um 15 Uhr ___ ? | Thứ Hai 15 giờ anh/chị có rảnh không? | verfügbar | dankbar; zufrieden | verfügbar = trống.
Wir freuen uns über Ihre ___ . | Chúng tôi trân trọng phản hồi của quý khách. | Rückmeldung | Beschwerde Rückmeldung; Anhang | die Rückmeldung.
Liebe ___ , Lan | Thân mến, Lan | Grüße | Grüßen; Gruß | Liebe Grüße.

# medium
Sehr ___ Herr Berger, | Kính gửi ông Berger, | geehrter | geehrte; geehrten | Herr → geehrter.
Sehr ___ Frau Wagner, | Kính gửi bà Wagner, | geehrte | geehrter; geehrten | Frau → geehrte.
Ich ___ Ihnen dankbar, wenn Sie mir eine Preisliste schicken könnten. | Tôi rất cảm ơn nếu ông gửi bảng giá. | wäre | bin; würde | Ich wäre Ihnen dankbar, wenn …
Wir entschuldigen ___ für die Verspätung. | Chúng tôi xin lỗi vì sự chậm trễ. | uns | sich; wir | sich entschuldigen → wir … uns.
Hiermit ___ ich Ihre Buchung. | Tôi xin xác nhận đặt chỗ của anh/chị. | bestätige | bestätigen; bestätigt | ich → bestätige.
Ich war mit dem Ergebnis sehr ___ . | Tôi rất hài lòng với kết quả. | zufrieden | enttäuscht; zufriedene | zufrieden mit.
Ich bin von dem Service ___ . Niemand hat mir geholfen. | Tôi thất vọng với dịch vụ. | enttäuscht | zufrieden; enttäuschend | enttäuscht von.
Als Dankeschön schicken wir Ihnen einen ___ über 20 Euro. | Để cảm ơn, chúng tôi gửi phiếu 20 €. | Gutschein | Rückerstattung; Rechnung | der Gutschein.
Ich freue mich ___ Ihre Antwort. | Mong nhận được hồi âm. | auf | über; für | sich freuen auf (sự việc sắp tới).
Bitte ___ Sie mir bis Freitag. | Vui lòng trả lời trước thứ Sáu. | antworten | antworte; geantwortet | Bitte + Sie + động từ.

# hard
Welcher Anfang passt zu einer formellen Beschwerde? | Mở đầu thư khiếu nại trang trọng: | Hiermit möchte ich mich über meine Bestellung beschweren. | Hey, eure Bestellung war schlecht!; Ich schreibe dir, weil Problem. | Mở đầu trang trọng.
Welcher Schluss passt zu einer formellen E-Mail? | Kết thư trang trọng: | Ich freue mich auf Ihre Antwort. Mit freundlichen Grüßen | Tschüs, bis bald!; Schreib schnell zurück. | Kết chuẩn.
Welcher Satz ist richtig? | Chọn câu đúng. | Es tut uns leid, dass Sie nicht zufrieden waren. | Es tut uns leid, dass Sie waren nicht zufrieden.; Es tut uns Leid, dass Sie nicht zufrieden sind gewesen. | dass + động từ cuối.
Welche Bitte ist höflich? | Đề nghị nào lịch sự? | Könnten Sie mir bitte mitteilen, wann Sie Zeit haben? | Sag mir, wann du Zeit hast.; Sie müssen heute antworten. | Könnten Sie … bitte …?
Welcher Satz ist richtig? | Chọn câu đúng. | Zögern Sie nicht, uns zu kontaktieren. | Zögern Sie nicht uns kontaktieren zu.; Nicht zögern Sie, uns zu kontaktieren. | Câu cố định trong thư thương mại.
Eine Kundin beschwert sich, dass die Farbe verblasst ist. Die beste Antwort: | Khách phàn nàn màu tóc phai. Trả lời tốt nhất: | Das tut uns leid. Wir bieten Ihnen gern eine kostenlose Korrektur an. | Das ist Ihre Schuld.; Farben verblassen immer. | Xin lỗi + giải pháp.
Welcher Satz ist richtig? | Chọn câu đúng. | Im Anhang sende ich Ihnen die Rechnung für März. | Im Anhang sende ich Sie die Rechnung für März.; Im Anhang ich sende Ihnen die Rechnung für März. | senden + Dativ Ihnen; vị trí 2.
Welche Grußformel ist informell? | Lời chào nào thân mật? | Liebe Grüße, Anna | Mit freundlichen Grüßen; Hochachtungsvoll | Liebe Grüße = thân mật.
Welcher Satz ist richtig? | Chọn câu đúng. | Wir bedanken uns für Ihr Vertrauen. | Wir bedanken uns über Ihr Vertrauen.; Wir bedanken sich für Ihr Vertrauen. | sich bedanken für; wir → uns.
„Leider ist der Termin nicht mehr verfügbar“ bedeutet: | Câu này nghĩa là: | Der Termin ist schon vergeben. | Der Termin ist gratis.; Der Termin ist morgen. | nicht verfügbar = đã có người đặt.

# listen
Ich rufe an, um Ihren Termin am Montag um zehn zu bestätigen. | Warum ruft der Salon an? | Tiệm gọi để làm gì? | um einen Termin zu bestätigen | um einen Termin abzusagen; um etwas zu verkaufen | bestätigen. | Tôi gọi để xác nhận lịch hẹn thứ Hai lúc 10 giờ.
Leider ist der Föhn, den Sie bestellt haben, nicht mehr lieferbar. | Was ist das Problem? | Có vấn đề gì? | Das Produkt ist nicht lieferbar. | Das Produkt ist kaputt.; Der Preis ist anders. | nicht mehr lieferbar = hết hàng. | Rất tiếc máy sấy chị đặt không còn hàng.
Es tut uns sehr leid. Sie bekommen das ganze Geld zurück. | Was bekommt die Kundin? | Khách được gì? | das ganze Geld | einen Gutschein; ein neues Produkt | das ganze Geld zurück. | Chúng tôi rất xin lỗi. Chị được hoàn toàn bộ tiền.
Ich war enttäuscht, weil ich vierzig Minuten warten musste. | Warum war die Kundin enttäuscht? | Vì sao khách thất vọng? | lange Wartezeit | der Preis; die Farbe | vierzig Minuten warten. | Tôi thất vọng vì phải chờ 40 phút.
Bitte schicken Sie mir die Rechnung per E-Mail. | Wie möchte der Kunde die Rechnung? | Khách muốn nhận hóa đơn thế nào? | per E-Mail | per Post; persönlich | per E-Mail. | Vui lòng gửi hóa đơn qua email.
Als Entschuldigung bekommen Sie einen Gutschein für den nächsten Besuch. | Was bekommt die Kundin? | Khách nhận được gì? | einen Gutschein | Geld zurück; ein Produkt | einen Gutschein. | Để xin lỗi, chị nhận phiếu cho lần sau.

# table: Thư trang trọng và thân mật
Teil | formell | informell
Anrede | Sehr geehrte Frau Huber, | Liebe Anna,
Zweck | Ich schreibe Ihnen, weil … | Ich wollte dir kurz schreiben, …
Bitte | Ich wäre Ihnen dankbar, wenn … | Kannst du …?
Schluss | Ich freue mich auf Ihre Antwort. | Bis bald!
Gruß | Mit freundlichen Grüßen | Liebe Grüße

# dialog: Khách phàn nàn qua điện thoại
Kundin: Grüß Gott, ich war am Montag bei Ihnen und zwei Nägel sind schon abgebrochen. | Xin chào, thứ Hai tôi làm móng ở chỗ cô mà đã gãy hai cái.
Lan: Das tut mir sehr leid. Entschuldigen Sie bitte die Unannehmlichkeiten. | Tôi rất tiếc. Xin lỗi chị vì sự phiền toái.
Kundin: Ich bin schon etwas enttäuscht. | Tôi khá thất vọng.
Lan: Das verstehe ich. Könnten Sie morgen vorbeikommen? Wir reparieren sie kostenlos. | Tôi hiểu. Mai chị ghé được không? Chúng tôi sửa miễn phí.
Kundin: Morgen um vier würde passen. | Mai 4 giờ được.
Lan: Perfekt. Ich schicke Ihnen eine Bestätigung per SMS. | Tuyệt. Tôi gửi tin nhắn xác nhận cho chị.

# read: Antwort auf eine Beschwerde
Sehr geehrte Frau Wagner, vielen Dank für Ihre E-Mail vom 12. März. Es tut uns sehr leid, dass Sie mit Ihrem Haarschnitt nicht zufrieden waren. Gern bieten wir Ihnen eine kostenlose Korrektur bei unserer Chef-Stylistin an. Alternativ erstatten wir Ihnen den vollen Betrag zurück. Zögern Sie nicht, uns zu kontaktieren. Mit freundlichen Grüßen Lan Nguyen, Cindy Salon
# readvi
Kính gửi chị Wagner, cảm ơn email ngày 12/3 của chị. Chúng tôi rất tiếc chị chưa hài lòng với kiểu tóc. Chúng tôi xin được sửa miễn phí với thợ chính. Hoặc chúng tôi hoàn lại toàn bộ tiền. Xin đừng ngần ngại liên hệ. Trân trọng, Lan Nguyễn, Cindy Salon
# rq
Warum hat Frau Wagner geschrieben? | Vì sao chị Wagner viết thư? | Sie war mit dem Haarschnitt unzufrieden. | Sie wollte einen Termin.; Sie hat einen Gutschein verloren. | „nicht zufrieden“.
Was ist das erste Angebot? | Đề xuất thứ nhất? | eine kostenlose Korrektur | ein Gutschein; ein Rabatt | „kostenlose Korrektur“.
Was ist die Alternative? | Phương án khác? | das ganze Geld zurück | ein Termin nächstes Jahr; ein Geschenk | „den vollen Betrag zurück“.
Warum beginnt der Brief mit „Sehr geehrte“? | Vì sao mở đầu bằng „Sehr geehrte“? | Er ist formell. | Er ist informell.; Lan ist wütend. | Thư trang trọng.
`)

export const DE_B1 = [nebensatz, praeteritum, konjunktiv, passiv, brief]
