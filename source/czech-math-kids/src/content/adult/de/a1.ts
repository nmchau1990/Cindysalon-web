// Tiếng Đức người lớn – A1 (Anfänger). Có lưu ý cách nói ở Áo (khách của tiệm phần lớn là người Áo).
import { adultLesson } from '../engine'

const hallo = adultLesson({
  id: 'dea1-hallo', cefr: 'A1', lang: 'de', icon: '👋', title: { cs: 'Hallo! – sich vorstellen, „sein“', vi: 'Chào hỏi, giới thiệu, động từ „sein“' },
  theory: [
    { cs: 'ich bin · du bist · er/sie/es ist · wir sind · ihr seid · sie/Sie sind', vi: '„sein“ = là / ở. Bất quy tắc, phải thuộc lòng. „Sie“ viết hoa = ông/bà/anh/chị (lịch sự).' },
    { cs: 'Guten Tag! · Grüß Gott! · Servus!', vi: 'Guten Tag = chào lịch sự. Ở Áo và Bayern rất hay nói „Grüß Gott“ (lịch sự) và „Servus“ (thân mật, cả chào lẫn tạm biệt).' },
    { cs: 'Wie heißen Sie? – Ich heiße Lan. / Mein Name ist Lan.', vi: 'Hỏi tên lịch sự (Sie). Với bạn bè: Wie heißt du?' },
    { cs: 'Woher kommen Sie? – Ich komme aus Vietnam.', vi: 'aus + tên nước: aus Vietnam, aus Österreich, aus Tschechien. Một số nước có mạo từ: aus der Schweiz, aus der Türkei.' },
    { cs: 'Sie / du', vi: '„Sie“ với khách, người lạ, cơ quan. „du“ với bạn bè, gia đình, trẻ em. Ở tiệm luôn dùng „Sie“ trừ khi khách đề nghị „du“.' },
    { cs: 'Auf Wiedersehen! · Tschüs! · Baba! (Österreich)', vi: 'Tạm biệt: lịch sự „Auf Wiedersehen“, thân mật „Tschüs“; người Áo hay nói „Baba“ hoặc „Pfiat di“.' },
  ],
  phrases: [
    { cs: 'Guten Tag, ich heiße Lan Nguyen.', vi: 'Xin chào, tôi tên là Lan Nguyễn.' },
    { cs: 'Ich komme aus Vietnam und wohne in Tschechien.', vi: 'Tôi đến từ Việt Nam và sống ở Séc.' },
    { cs: 'Entschuldigung, ich verstehe das nicht.', vi: 'Xin lỗi, tôi không hiểu.' },
    { cs: 'Können Sie das bitte wiederholen?', vi: 'Anh/chị nhắc lại được không?' },
    { cs: 'Wie geht es Ihnen? – Danke, gut. Und Ihnen?', vi: 'Anh/chị khỏe không? – Cảm ơn, khỏe. Còn anh/chị?' },
  ],
  remember: { cs: 'ich bin · du bist · er/sie ist · wir sind · Sie sind', vi: 'Với khách luôn dùng „Sie“ (viết hoa).' },
  tip: 'Tập nói 3 câu giới thiệu mỗi sáng. Với khách Áo, thử chào „Grüß Gott“ – khách sẽ rất thích.',
  mistakes: ['„Ich bin aus Vietnam kommen“ → đúng: „Ich komme aus Vietnam“.', 'Dùng „du“ với khách lạ → dùng „Sie“.', 'Viết thường „sie“ khi nói lịch sự → „Sie“ viết hoa.'],
}, `
# words
Guten Tag | xin chào (lịch sự) | 👋
Grüß Gott | xin chào (kiểu Áo) | 🇦🇹
Auf Wiedersehen | tạm biệt (lịch sự) | 🚪
Tschüs | tạm biệt (thân mật)
Guten Morgen | chào buổi sáng | 🌅
Guten Abend | chào buổi tối | 🌆
Gute Nacht | chúc ngủ ngon | 🌙
bitte | làm ơn / không có gì | 🙏
danke | cảm ơn
Entschuldigung | xin lỗi
ja | vâng / có | ✅
nein | không | ❌
der Name | tên | | die Namen
der Vorname | tên gọi | | die Vornamen
der Nachname | họ | | die Nachnamen · 🇦🇹 trên đơn hay ghi: der Familienname / der Zuname
der Mann | người đàn ông | 👨 | die Männer
die Frau | người phụ nữ | 👩 | die Frauen
Österreich | nước Áo
Vietnam | Việt Nam | 🇻🇳
das Land | đất nước | 🗺️ | die Länder

# easy
Ich ___ Lan. | Tôi là Lan. | bin | ist; sind | ich → bin.
Er ___ aus Österreich. | Anh ấy đến từ Áo. | ist | bin; sind | er → ist.
Wir ___ aus Vietnam. | Chúng tôi đến từ Việt Nam. | sind | ist; seid | wir → sind.
Wie ___ Sie? | Ông/bà tên gì? | heißen | heißt; heiße | Sie → heißen.
Ich ___ aus Vietnam. | Tôi đến từ Việt Nam. | komme | kommt; kommen | ich → komme.
Guten ___ ! (sáng) | Chào buổi sáng! | Morgen | Abend; Nacht | Guten Morgen.
___ , ich verstehe nicht. | Xin lỗi, tôi không hiểu. | Entschuldigung | Danke; Bitte | Entschuldigung = xin lỗi.
Danke! – ___ ! | Cảm ơn! – Không có gì! | Bitte | Danke; Ja | Bitte = không có gì.
Du ___ meine Freundin. | Bạn là bạn gái (thân) của tôi. | bist | ist; bin | du → bist.
Mein ___ ist Minh. | Tên tôi là Minh. | Name | Land; Mann | der Name.

# medium
Woher ___ du? | Bạn đến từ đâu? | kommst | kommt; kommen | du → kommst.
___ Sie aus Tschechien? | Ông/bà đến từ Séc à? | Kommen | Kommt; Kommst | Câu hỏi: động từ đứng đầu.
Ihr ___ sehr nett. | Các bạn rất dễ thương. | seid | sind; ist | ihr → seid.
Wie geht es ___ ? (lịch sự) | Ông/bà khỏe không? | Ihnen | dir; Sie | Lịch sự: Wie geht es Ihnen?
Wie geht es ___ ? (thân mật) | Bạn khỏe không? | dir | Ihnen; du | Thân mật: Wie geht es dir?
Das ist Herr Huber. ___ kommt aus Linz. | Đây là ông Huber. Ông ấy đến từ Linz. | Er | Sie; Es | Herr = ông → er.
Das ist Frau Wagner. ___ ist Ärztin. | Đây là bà Wagner. Bà ấy là bác sĩ. | Sie | Er; Es | Frau → sie.
Ich wohne ___ Vyšší Brod. | Tôi sống ở Vyšší Brod. | in | aus; nach | wohnen in + nơi.
Ich komme ___ der Schweiz. | Tôi đến từ Thụy Sĩ. | aus | in; von | aus der Schweiz.
Sprechen Sie ___ ? – Ja, ein bisschen. | Ông nói tiếng Đức không? – Có, chút ít. | Deutsch | Deutschland; deutsch Land | Deutsch = tiếng Đức.

# hard
Welcher Satz ist richtig? | Chọn câu đúng. | Ich komme aus Vietnam. | Ich bin kommen aus Vietnam.; Ich kommen aus Vietnam. | ich + komme.
Welche Frage ist richtig? | Chọn câu hỏi đúng. | Wo wohnen Sie? | Wo Sie wohnen?; Wo wohnt Sie? | W-Frage: từ hỏi + động từ + chủ ngữ.
Ein Kunde kommt um 18 Uhr. Sie sagen: | Khách đến lúc 18 giờ. Bạn nói: | Guten Abend! | Gute Nacht!; Guten Morgen! | Gặp buổi tối: Guten Abend.
Ein Kunde in Österreich sagt „Grüß Gott!“. Sie antworten: | Khách chào kiểu Áo. Bạn đáp: | Grüß Gott! | Tschüs!; Gute Nacht! | Chào lại y như vậy.
Sie verstehen nichts. Sie sagen: | Bạn không hiểu gì. Bạn nói: | Können Sie das bitte wiederholen? | Ich bin nicht verstehen.; Wiederholen du! | Lịch sự xin nhắc lại.
Mit einem Kunden sagen Sie: | Với khách bạn dùng: | Sie | du; ihr | Khách → Sie.
Ich bin Lan. Und wer ___ du? | Tôi là Lan. Còn bạn là ai? | bist | ist; sind | du → bist.
Anna und ich ___ Kolleginnen. | Anna và tôi là đồng nghiệp. | sind | bin; seid | Anna und ich = wir → sind.
Welcher Satz ist richtig? | Chọn câu đúng. | Mein Nachname ist Nguyen. | Mein Nachname bin Nguyen.; Mein Nachname heißt ist Nguyen. | Name + ist.
„Servus“ sagt man … | „Servus“ dùng … | freundlich in Österreich | nur im Büro; nur am Morgen | Servus = chào thân mật kiểu Áo/Bayern.

# listen
Grüß Gott, ich bin Frau Huber. | Wie heißt die Frau? | Người phụ nữ tên gì? | Huber | Hofer; Haas | Ich bin Frau Huber. | Xin chào, tôi là bà Huber.
Ich komme aus Linz, aber ich wohne in Wien. | Wo wohnt die Person? | Người này sống ở đâu? | in Wien | in Linz; in Salzburg | wohne in Wien. | Tôi đến từ Linz nhưng sống ở Vienna.
Das ist mein Mann. Er heißt Minh. | Wie heißt der Mann? | Người chồng tên gì? | Minh | Min; Martin | Er heißt Minh. | Đây là chồng tôi. Anh ấy tên Minh.
Guten Abend! Wie geht es Ihnen? | Wann spricht die Person? | Người này nói lúc nào? | am Abend | am Morgen; in der Nacht | Guten Abend. | Chào buổi tối! Ông/bà khỏe không?
Ich bin nicht aus Deutschland, ich bin aus Österreich. | Woher kommt die Person? | Người này đến từ đâu? | Österreich | Deutschland; die Schweiz | aus Österreich. | Tôi không đến từ Đức, tôi đến từ Áo.
Danke, mir geht es sehr gut. | Wie geht es der Person? | Người này thế nào? | sehr gut | schlecht; nicht so gut | sehr gut = rất khỏe. | Cảm ơn, tôi rất khỏe.

# table: Động từ „sein“
Ngôi | sein | Ví dụ
ich | bin | Ich bin Lan.
du | bist | Du bist nett.
er / sie / es | ist | Sie ist aus Wien.
wir | sind | Wir sind Kollegen.
ihr | seid | Ihr seid hier.
sie / Sie | sind | Sind Sie Frau Huber?

# dialog: Khách mới ở tiệm
Kundin: Grüß Gott! Ich bin Frau Gruber. | Xin chào! Tôi là bà Gruber.
Lan: Grüß Gott, Frau Gruber! Ich heiße Lan. | Chào bà Gruber! Tôi tên Lan.
Kundin: Woher kommen Sie, Lan? | Lan từ đâu đến?
Lan: Ich komme aus Vietnam. Und Sie? | Tôi đến từ Việt Nam. Còn bà?
Kundin: Ich bin aus Rohrbach. | Tôi ở Rohrbach.
Lan: Schön! Bitte nehmen Sie Platz. | Hay quá! Mời bà ngồi.

# read: Neue Kollegin
Hallo! Ich heiße Anna Mayer. Ich bin 29 Jahre alt und komme aus Freistadt in Österreich. Ich bin Friseurin. Meine Chefin heißt Lan. Sie kommt aus Vietnam und ist sehr nett. Wir arbeiten zusammen in Vyšší Brod.
# readvi
Xin chào! Tôi tên Anna Mayer. Tôi 29 tuổi, đến từ Freistadt ở Áo. Tôi là thợ làm tóc. Sếp của tôi tên Lan. Chị ấy đến từ Việt Nam và rất tốt bụng. Chúng tôi làm việc cùng nhau ở Vyšší Brod.
# rq
Woher kommt Anna? | Anna đến từ đâu? | aus Freistadt | aus Vietnam; aus Wien | „komme aus Freistadt“.
Wie alt ist Anna? | Anna bao nhiêu tuổi? | 29 | 19; 39 | „29 Jahre alt“.
Was ist Anna von Beruf? | Anna làm nghề gì? | Friseurin | Ärztin; Lehrerin | „Ich bin Friseurin“.
Wer ist Lan? | Lan là ai? | Annas Chefin | Annas Schwester; Annas Kundin | „Meine Chefin heißt Lan“.
`)

const zahlen = adultLesson({
  id: 'dea1-zahlen', cefr: 'A1', lang: 'de', icon: '🔢', title: { cs: 'Zahlen, Uhrzeit, Wochentage', vi: 'Số đếm, giờ giấc, thứ trong tuần' },
  theory: [
    { cs: 'eins, zwei, drei … zehn, elf, zwölf, dreizehn … zwanzig', vi: '13–19: số + zehn (dreizehn). Chú ý: sechzehn, siebzehn (bỏ bớt chữ).' },
    { cs: 'einundzwanzig (21) · fünfunddreißig (35)', vi: 'Số hai chữ số đọc NGƯỢC: đơn vị + und + chục. 35 = fünf-und-dreißig. Viết liền một chữ.' },
    { cs: 'Wie spät ist es? – Es ist drei Uhr. / Es ist halb vier.', vi: 'CẨN THẬN: „halb vier“ = 3:30 (nửa tiếng TRƯỚC 4 giờ), không phải 4:30! Viertel nach drei = 3:15, Viertel vor vier = 3:45.' },
    { cs: 'um 9 Uhr · am Montag · am Morgen · in der Nacht', vi: 'um + giờ, am + thứ / buổi (am Morgen, am Abend), nhưng in der Nacht.' },
    { cs: 'Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag', vi: 'Thứ trong tuần đều là giống đực (der). Cuối tuần: das Wochenende.' },
    { cs: 'Das kostet 35 Euro. · 2,50 € = zwei Euro fünfzig', vi: 'Hỏi giá: Was kostet …? / Wie viel kostet das?' },
  ],
  phrases: [
    { cs: 'Wie spät ist es, bitte?', vi: 'Làm ơn cho hỏi mấy giờ rồi?' },
    { cs: 'Der Salon ist von Montag bis Samstag geöffnet.', vi: 'Tiệm mở từ thứ Hai đến thứ Bảy.' },
    { cs: 'Ihr Termin ist am Freitag um halb drei.', vi: 'Lịch hẹn của chị vào thứ Sáu lúc 2 giờ 30.' },
    { cs: 'Das macht fünfunddreißig Euro, bitte.', vi: 'Tổng cộng 35 euro ạ.' },
    { cs: 'Wie ist Ihre Telefonnummer?', vi: 'Số điện thoại của anh/chị là gì?' },
  ],
  remember: { cs: 'halb vier = 3:30 · um + Uhrzeit · am + Tag', vi: '„halb“ luôn tính tới giờ SAU.' },
  tip: 'Luyện nói số ngược (fünfunddreißig) và giờ „halb“ bằng cách đọc to giờ trên điện thoại mỗi lần xem.',
  mistakes: ['Hiểu „halb vier“ là 4:30 → thật ra là 3:30.', '„dreißigfünf“ → đúng: „fünfunddreißig“.', '„in Montag“ → đúng: „am Montag“.'],
}, `
# words
eins | một | 1️⃣
zwei | hai | 2️⃣
drei | ba | 3️⃣
zwölf | mười hai
sechzehn | mười sáu
zwanzig | hai mươi
dreißig | ba mươi
hundert | một trăm | 💯
die Uhr | đồng hồ / giờ | 🕐 | die Uhren
die Stunde | giờ đồng hồ (60 phút) | ⏳ | die Stunden
die Minute | phút | | die Minuten
der Montag | thứ Hai | | die Montage
der Mittwoch | thứ Tư | | die Mittwoche
der Freitag | thứ Sáu | | die Freitage
der Sonntag | Chủ nhật | | die Sonntage
das Wochenende | cuối tuần | 🏖️ | die Wochenenden
heute | hôm nay | 📅
morgen | ngày mai
halb | rưỡi (tính tới giờ sau)
der Termin | lịch hẹn | 🗓️ | die Termine

# easy
Es ist drei ___ . | Bây giờ là 3 giờ. | Uhr | Stunde; Zeit | drei Uhr.
Ich arbeite ___ Montag bis Freitag. | Tôi làm từ thứ Hai đến thứ Sáu. | von | um; am | von … bis …
Der Termin ist ___ Freitag. | Lịch hẹn vào thứ Sáu. | am | um; im | am + thứ.
Der Salon öffnet ___ 9 Uhr. | Tiệm mở cửa lúc 9 giờ. | um | am; im | um + giờ.
5 + 5 = ___ | 5 + 5 = ? | zehn | zwölf; elf | zehn = 10.
20 = ___ | 20 = ? | zwanzig | zwölf; zweizehn | zwanzig = 20.
Nach Montag kommt ___ . | Sau thứ Hai là? | Dienstag | Donnerstag; Sonntag | Montag → Dienstag.
Samstag und Sonntag sind das ___ . | Thứ Bảy và Chủ nhật là? | Wochenende | Wochentag; Monat | das Wochenende.
Eine Stunde hat sechzig ___ . | Một giờ có 60 ? | Minuten | Stunden; Tage | 60 Minuten.
Heute ist Freitag, ___ ist Samstag. | Hôm nay thứ Sáu, mai là thứ Bảy. | morgen | heute; gestern | morgen = ngày mai.

# medium
3:30 = Es ist ___ . | 3:30 = ? | halb vier | halb drei; drei halb | halb + giờ SAU.
2:15 = Es ist Viertel ___ zwei. | 2:15 = ? | nach | vor; halb | Viertel nach = quá 15.
6:45 = Es ist Viertel ___ sieben. | 6:45 = ? | vor | nach; um | Viertel vor = kém 15.
35 = ___ | 35 = ? | fünfunddreißig | dreißigfünf; fünfdreißig | đơn vị + und + chục.
16 = ___ | 16 = ? | sechzehn | sechszehn; sechzig | sechzehn (bỏ s).
Was ___ das? – 20 Euro. | Cái này bao nhiêu? – 20 €. | kostet | kosten; macht ist | Was kostet das?
Ich schlafe ___ der Nacht. | Tôi ngủ ban đêm. | in | am; um | in der Nacht.
Ich trinke Kaffee ___ Morgen. | Tôi uống cà phê buổi sáng. | am | im; um | am Morgen.
Mein Geburtstag ist ___ Mai. | Sinh nhật tôi vào tháng Năm. | im | am; um | im + tháng.
Wie ___ ist es? | Mấy giờ rồi? | spät | viel; Uhr | Wie spät ist es?

# hard
Der Haarschnitt kostet 35 €. Sie sagen: | Cắt tóc 35 €. Bạn nói: | Das kostet fünfunddreißig Euro. | Das kostet dreißigfünf Euro.; Das kostet fünfzig drei Euro. | 35 = fünfunddreißig.
Welcher Satz ist richtig? | Chọn câu đúng. | Am Sonntag ist der Salon geschlossen. | Im Sonntag ist der Salon geschlossen.; Um Sonntag ist der Salon geschlossen. | am + thứ.
„halb sieben“ ist … | „halb sieben“ là … | 6:30 | 7:30; 6:00 | halb sieben = nửa tiếng trước 7 giờ.
9:50 = Es ist zehn ___ zehn. | 9:50 = ? | vor | nach; halb | kém 10 phút → zehn vor zehn.
Welche Frage ist richtig? | Chọn câu hỏi đúng. | Wann öffnet der Salon? | Wann der Salon öffnet?; Wann öffnen der Salon? | W-Frage + động từ + chủ ngữ.
Ihr Termin ist ___ Freitag ___ 14 Uhr. | Lịch hẹn thứ Sáu lúc 14 giờ. | am / um | um / am; im / um | am + thứ, um + giờ.
2,50 € sagt man: | 2,50 € đọc là: | zwei Euro fünfzig | zwei fünfzig Cent Euro; zwei Komma fünfzig Euro | Tiền: zwei Euro fünfzig.
„Viertel nach acht“ ist … | „Viertel nach acht“ là … | 8:15 | 7:45; 8:45 | nach = quá.
Vor Mittwoch kommt ___ . | Trước thứ Tư là? | Dienstag | Donnerstag; Montag | Dienstag → Mittwoch.
Im Deutschen sagt man 21 so: | 21 nói thế nào? | einundzwanzig | zwanzigeins; einszwanzig | ein + und + zwanzig.

# listen
Der Salon öffnet um neun Uhr. | Wann öffnet der Salon? | Tiệm mở cửa lúc mấy giờ? | 9:00 | 10:00; 19:00 | neun = 9. | Tiệm mở cửa lúc 9 giờ.
Es ist halb fünf. | Wie spät ist es? | Mấy giờ rồi? | 4:30 | 5:30; 5:00 | halb fünf = 4:30! | Bây giờ là 4 giờ 30.
Ihr Termin ist am Donnerstag. | An welchem Tag ist der Termin? | Lịch hẹn ngày nào? | Donnerstag | Dienstag; Freitag | Donnerstag = thứ Năm. | Lịch hẹn của bạn vào thứ Năm.
Das macht dreiundvierzig Euro, bitte. | Wie viel kostet es? | Bao nhiêu tiền? | 43 € | 34 €; 53 € | drei-und-vierzig = 43. | Tổng cộng 43 euro ạ.
Meine Nummer ist null sieben drei zwei, fünf sieben acht. | Wie ist die Nummer? | Số điện thoại là? | 0732 578 | 0723 587; 0732 587 | Nghe từng chữ số. | Số của tôi là 0732 578.
Am Sonntag haben wir geschlossen. | Wann ist geschlossen? | Khi nào đóng cửa? | Sonntag | Samstag; Montag | am Sonntag geschlossen. | Chủ nhật chúng tôi đóng cửa.

# table: Nói giờ trong tiếng Đức
Uhrzeit | Cách nói | Nghĩa
7:00 | sieben Uhr | bảy giờ
7:15 | Viertel nach sieben | bảy giờ mười lăm
7:30 | halb acht | bảy giờ rưỡi (!)
7:45 | Viertel vor acht | tám giờ kém mười lăm
7:10 | zehn nach sieben | bảy giờ mười

# dialog: Đặt lịch qua điện thoại
Kundin: Grüß Gott, ich möchte einen Termin, bitte. | Xin chào, tôi muốn đặt lịch.
Lan: Gern. Geht es am Freitag? | Vâng. Thứ Sáu được không ạ?
Kundin: Ja, Freitag ist gut. Um wie viel Uhr? | Được, thứ Sáu tốt. Mấy giờ?
Lan: Um halb drei. | Lúc 2 giờ rưỡi.
Kundin: Super. Was kostet ein Haarschnitt? | Tuyệt. Cắt tóc bao nhiêu tiền?
Lan: Dreißig Euro. | 30 euro ạ.

# read: Öffnungszeiten
Cindy Salon ist von Montag bis Freitag von 9 bis 18 Uhr geöffnet. Am Samstag ist der Salon von 8 bis 12 Uhr offen. Am Sonntag ist geschlossen. Bitte vereinbaren Sie einen Termin per Telefon.
# readvi
Cindy Salon mở cửa từ thứ Hai đến thứ Sáu, từ 9 đến 18 giờ. Thứ Bảy tiệm mở từ 8 đến 12 giờ. Chủ nhật đóng cửa. Vui lòng đặt lịch qua điện thoại.
# rq
Wann ist der Salon geschlossen? | Khi nào tiệm đóng cửa? | am Sonntag | am Samstag; am Montag | „Am Sonntag ist geschlossen“.
Bis wann ist am Mittwoch offen? | Thứ Tư mở đến mấy giờ? | bis 18 Uhr | bis 12 Uhr; bis 8 Uhr | thứ Hai–thứ Sáu đến 18 giờ.
Wann öffnet der Salon am Samstag? | Thứ Bảy mấy giờ mở? | um 8 Uhr | um 9 Uhr; um 12 Uhr | „von 8 bis 12 Uhr“.
Wie macht man einen Termin? | Đặt lịch thế nào? | per Telefon | nur online; per Brief | „per Telefon“.
`)

const familie = adultLesson({
  id: 'dea1-familie', cefr: 'A1', lang: 'de', icon: '👨‍👩‍👧', title: { cs: 'Familie – haben, der/die/das, mein/dein', vi: 'Gia đình – „haben“, mạo từ der/die/das, sở hữu mein/dein' },
  theory: [
    { cs: 'der Vater · die Mutter · das Kind · die Kinder (Plural)', vi: 'Danh từ tiếng Đức có 3 giống: der (đực), die (cái), das (trung). Số nhiều luôn là die. Học danh từ phải học kèm mạo từ! Danh từ luôn viết hoa.' },
    { cs: 'ich habe · du hast · er/sie hat · wir haben · Sie haben', vi: '„haben“ = có. Ich habe zwei Kinder.' },
    { cs: 'ein Sohn · eine Tochter · ein Kind · kein Auto', vi: 'Mạo từ không xác định: ein (der/das), eine (die). Phủ định danh từ: kein / keine.' },
    { cs: 'mein Mann · meine Frau · mein Kind · meine Kinder', vi: 'Sở hữu: mein/dein/sein/ihr/unser + đuôi giống như ein: mein (der/das), meine (die, số nhiều).' },
    { cs: 'sein Bruder (của anh ấy) · ihr Bruder (của cô ấy)', vi: 'sein = của anh ấy; ihr = của cô ấy / của họ; Ihr (viết hoa) = của ông/bà.' },
  ],
  phrases: [
    { cs: 'Ich habe drei Kinder: einen Sohn und zwei Töchter.', vi: 'Tôi có ba con: một trai, hai gái.' },
    { cs: 'Meine Frau arbeitet im Salon.', vi: 'Vợ tôi làm ở tiệm.' },
    { cs: 'Meine Eltern wohnen bei uns.', vi: 'Bố mẹ tôi sống cùng chúng tôi.' },
    { cs: 'Wie alt ist Ihre Tochter? – Sie ist acht.', vi: 'Con gái chị mấy tuổi? – Cháu tám tuổi.' },
  ],
  remember: { cs: 'der → ein / mein · die → eine / meine · das → ein / mein', vi: 'Số nhiều: die → meine / keine.' },
  tip: 'Viết danh từ bằng 3 màu: xanh = der, đỏ = die, xanh lá = das. Mắt sẽ nhớ giống của từ.',
  mistakes: ['„Ich habe zwei Kind“ → đúng: „zwei Kinder“.', '„mein Frau“ → đúng: „meine Frau“.', '„Ich habe nicht Auto“ → đúng: „Ich habe kein Auto“.'],
}, `
# words
die Mutter | mẹ | 👩 | die Mütter
der Vater | bố | 👨 | die Väter
die Eltern | bố mẹ | | chỉ số nhiều
der Sohn | con trai | 👦 | die Söhne
die Tochter | con gái | 👧 | die Töchter
das Kind | đứa trẻ / con | | die Kinder
der Bruder | anh / em trai | | die Brüder
die Schwester | chị / em gái | | die Schwestern
der Mann | chồng / người đàn ông | | die Männer · mein Mann = chồng tôi
die Frau | vợ / người phụ nữ | | die Frauen · meine Frau = vợ tôi
die Großmutter (Oma) | bà | 👵 | die Großmütter · die Omas
der Großvater (Opa) | ông | 👴 | die Großväter · die Opas
das Baby | em bé | 👶 | die Babys
verheiratet | đã kết hôn | 💍
ledig | độc thân
die Familie | gia đình | 👨‍👩‍👧 | die Familien
jung | trẻ | | jünger · am jüngsten
alt | già / cũ | | älter · am ältesten
der Onkel | chú / bác / cậu | | die Onkel
die Tante | cô / dì | | die Tanten

# easy
Ich ___ zwei Kinder. | Tôi có hai con. | habe | hat; haben | ich → habe.
Sie ___ eine Tochter. (cô ấy) | Cô ấy có một con gái. | hat | habe; haben | sie → hat.
Das ist ___ Mann, Minh. | Đây là chồng tôi, Minh. | mein | meine; meinen | der Mann → mein.
Das ist ___ Frau, Lan. | Đây là vợ tôi, Lan. | meine | mein; meiner | die Frau → meine.
___ Kind ist acht. | Đứa trẻ tám tuổi. | Das | Der; Die | das Kind.
___ Mutter heißt Hoa. | Mẹ tên là Hoa. | Die | Der; Das | die Mutter.
___ Vater ist 60. | Bố 60 tuổi. | Der | Die; Das | der Vater.
Die Mutter von meinem Vater ist meine ___ . | Mẹ của bố tôi là ? | Großmutter | Tante; Schwester | Großmutter = bà.
Anna hat einen Mann. Sie ist ___ . | Anna có chồng. Cô ấy … | verheiratet | ledig; jung | verheiratet = đã kết hôn.
ein Kind – zwei ___ | một đứa trẻ – hai đứa trẻ | Kinder | Kinds; Kinden | das Kind → die Kinder.

# medium
___ du Geschwister? | Bạn có anh chị em không? | Hast | Hat; Habt | du → hast.
Ich habe ___ Auto. | Tôi không có ô tô. | kein | nicht; keine | das Auto → kein.
Ich habe ___ Zeit. | Tôi không có thời gian. | keine | kein; nicht | die Zeit → keine.
Peter und ___ Frau wohnen in Wien. | Peter và vợ anh ấy sống ở Vienna. | seine | ihre; seiner | của anh ấy + die Frau → seine.
Anna und ___ Mann kommen heute. | Anna và chồng chị ấy hôm nay đến. | ihr | sein; ihre | của cô ấy + der Mann → ihr.
Wie alt ist ___ Sohn, Frau Huber? | Con trai bà bao nhiêu tuổi, bà Huber? | Ihr | dein; ihre | lịch sự → Ihr.
Wir ___ einen Hund. | Chúng tôi có một con chó. | haben | hat; habt | wir → haben.
Der Bruder von meiner Mutter ist mein ___ . | Anh trai của mẹ tôi là ? | Onkel | Tante; Vater | Onkel = cậu.
Das sind ___ Kinder. | Đây là các con tôi. | meine | mein; meinen | số nhiều → meine.
Er ist nicht verheiratet. Er ist ___ . | Anh ấy chưa kết hôn. Anh ấy … | ledig | alt; Kind | ledig = độc thân.

# hard
Welcher Satz ist richtig? | Chọn câu đúng. | Mein Mann hat einen Bruder. | Mein Mann hat ein Bruder.; Meine Mann hat einen Bruder. | der Bruder → einen (Akkusativ).
Welcher Satz ist richtig? | Chọn câu đúng. | Wir haben keine Kinder. | Wir haben nicht Kinder.; Wir haben kein Kinder. | số nhiều → keine.
Der Artikel von „Mädchen“ ist … | Giống của „Mädchen“: | das | die; der | -chen luôn là das.
Welcher Satz ist richtig? | Chọn câu đúng. | Meine Eltern wohnen in Hanoi. | Mein Eltern wohnen in Hanoi.; Meine Eltern wohnt in Hanoi. | Eltern số nhiều → meine, wohnen.
„Haben Sie Kinder?“ – Antwort: | „Anh/chị có con không?“ | Ja, ich habe zwei. | Ja, ich bin zwei.; Ja, ich hat zwei. | ich habe.
Der Plural von „die Tochter“: | Số nhiều của Tochter: | die Töchter | die Tochters; die Tochtern | Tochter → Töchter.
Der Plural von „der Sohn“: | Số nhiều của Sohn: | die Söhne | die Sohns; die Sohnen | Sohn → Söhne.
Lan ist die Frau von Minh. Minh ist ___ Mann. | Minh là chồng của Lan. | ihr | sein; ihre | của cô ấy (Lan) + der Mann → ihr.
Die Kinder von meiner Tante sind meine ___ . | Con của cô/dì tôi là? | Cousins | Neffen; Onkel | Cousin/Cousine = anh chị em họ.
Welche Frage ist richtig? | Chọn câu hỏi đúng. | Hat Ihre Frau eine Arbeit? | Haben Ihre Frau eine Arbeit?; Ihre Frau hat eine Arbeit hat? | Ihre Frau = sie → hat.

# listen
Ich habe zwei Kinder, einen Sohn und eine Tochter. | Wie viele Kinder hat die Person? | Người này có mấy con? | zwei | drei; eins | zwei Kinder. | Tôi có hai con, một trai một gái.
Meine Tochter ist acht und mein Sohn ist fünf. | Wie alt ist der Sohn? | Con trai mấy tuổi? | fünf | acht; neun | Sohn ist fünf. | Con gái tôi tám tuổi, con trai năm tuổi.
Meine Frau ist Vietnamesin. Sie ist Nageldesignerin. | Was ist die Frau von Beruf? | Vợ làm nghề gì? | Nageldesignerin | Friseurin; Lehrerin | Nageldesignerin = thợ làm móng. | Vợ tôi là người Việt. Cô ấy làm móng.
Ich bin nicht verheiratet, ich bin ledig. | Ist die Person verheiratet? | Người này đã kết hôn chưa? | nein | ja; geschieden | ledig = độc thân. | Tôi chưa kết hôn, tôi độc thân.
Meine Eltern wohnen in Hanoi. | Wo wohnen die Eltern? | Bố mẹ sống ở đâu? | in Hanoi | in Wien; bei der Person | wohnen in Hanoi. | Bố mẹ tôi sống ở Hà Nội.
Wir haben keinen Hund, aber eine Katze. | Welches Tier hat die Familie? | Gia đình nuôi con gì? | eine Katze | einen Hund; keine Tiere | keinen Hund, aber eine Katze. | Nhà tôi không nuôi chó mà nuôi một con mèo.

# table: Mạo từ và sở hữu (Nominativ)
Giống | xác định | không xác định | phủ định | của tôi
der (đực) | der Sohn | ein Sohn | kein Sohn | mein Sohn
die (cái) | die Tochter | eine Tochter | keine Tochter | meine Tochter
das (trung) | das Kind | ein Kind | kein Kind | mein Kind
die (số nhiều) | die Kinder | – Kinder | keine Kinder | meine Kinder

# dialog: Khách hỏi về gia đình
Kundin: Haben Sie Kinder, Lan? | Lan có con chưa?
Lan: Ja, ich habe drei. | Có ạ, em có ba đứa.
Kundin: Oh, wie alt sind sie? | Ồ, các cháu mấy tuổi?
Lan: Mein Sohn ist zwölf und meine Töchter sind acht und sechs. | Con trai 12, hai con gái 8 và 6 tuổi.
Kundin: Eine große Familie! | Gia đình đông quá!

# read: Minhs Familie
Minh ist 38 Jahre alt. Er wohnt in Vyšší Brod mit seiner Frau Lan und den drei Kindern. Seine Eltern wohnen auch bei ihnen. Minhs Schwester wohnt in Spanien. Sie hat dort einen Salon. Die Kinder gehen in eine tschechische Schule.
# readvi
Minh 38 tuổi. Anh sống ở Vyšší Brod với vợ là Lan và ba con. Bố mẹ anh cũng sống cùng. Chị gái Minh sống ở Tây Ban Nha, chị có một tiệm làm tóc ở đó. Các con học trường Séc.
# rq
Wie viele Personen wohnen bei Minh? | Nhà Minh có mấy người? | sieben | fünf; sechs | Minh, Lan, 3 con, bố mẹ = 7.
Wo wohnt Minhs Schwester? | Chị gái Minh sống ở đâu? | in Spanien | in Vietnam; in Österreich | „wohnt in Spanien“.
Was hat die Schwester? | Chị gái có gì? | einen Salon | drei Kinder; eine Schule | „Sie hat dort einen Salon“.
Wer ist Lan? | Lan là ai? | Minhs Frau | Minhs Schwester; Minhs Mutter | „seiner Frau Lan“.
`)

const alltag = adultLesson({
  id: 'dea1-alltag', cefr: 'A1', lang: 'de', icon: '⏰', title: { cs: 'Mein Alltag – Verben im Präsens', vi: 'Một ngày của tôi – chia động từ thì hiện tại' },
  theory: [
    { cs: 'ich arbeite · du arbeitest · er arbeitet · wir arbeiten · ihr arbeitet · sie arbeiten', vi: 'Gốc động từ + đuôi: -e, -st, -t, -en, -t, -en. Gốc tận cùng -t/-d thêm e (du arbeitest).' },
    { cs: 'Ich stehe um 6 Uhr auf. · Ich kaufe ein.', vi: 'Động từ tách (aufstehen, einkaufen, anfangen): tiền tố đứng CUỐI câu.' },
    { cs: 'Um 6 Uhr stehe ich auf.', vi: 'Quy tắc vàng: động từ chia luôn ở VỊ TRÍ 2. Nếu câu bắt đầu bằng thời gian, chủ ngữ đứng sau động từ.' },
    { cs: 'du fährst · er isst · sie liest · er nimmt', vi: 'Một số động từ đổi nguyên âm với du/er/sie: fahren → fährt, essen → isst, lesen → liest, nehmen → nimmt.' },
    { cs: 'immer · oft · manchmal · nie', vi: 'Tần suất: immer (luôn), oft (thường), manchmal (thỉnh thoảng), nie (không bao giờ).' },
  ],
  phrases: [
    { cs: 'Ich stehe um sechs Uhr auf.', vi: 'Tôi dậy lúc 6 giờ.' },
    { cs: 'Um neun Uhr fange ich an zu arbeiten.', vi: 'Tôi bắt đầu làm việc lúc 9 giờ.' },
    { cs: 'Mein Mann bringt die Kinder zur Schule.', vi: 'Chồng tôi đưa các con đi học.' },
    { cs: 'Am Abend kochen wir und sehen fern.', vi: 'Buổi tối chúng tôi nấu ăn và xem tivi.' },
  ],
  remember: { cs: 'Verb = Position 2 · Präfix = Ende', vi: 'Morgen fange ich um 8 Uhr an.' },
  tip: 'Kể to ngày của bạn, mỗi câu bắt đầu bằng giờ: Um 6 Uhr … Um 7 Uhr … để luyện đảo động từ.',
  mistakes: ['„Um 6 Uhr ich stehe auf“ → đúng: „Um 6 Uhr stehe ich auf“.', '„Ich aufstehe“ → đúng: „Ich stehe auf“.', '„Er fahrt“ → đúng: „Er fährt“.'],
}, `
# words
aufstehen | thức dậy | ⏰ | er steht auf · ist aufgestanden · động từ tách
frühstücken | ăn sáng | 🥐 | er frühstückt · hat gefrühstückt
das Mittagessen | bữa trưa | 🍜 | die Mittagessen
das Abendessen | bữa tối | 🍽️ | die Abendessen
arbeiten | làm việc | 💼 | er arbeitet · hat gearbeitet
anfangen | bắt đầu |  | er fängt an · hat angefangen · động từ tách
aufhören | kết thúc / dừng |  | er hört auf · hat aufgehört · động từ tách
kochen | nấu ăn | 🍳 | er kocht · hat gekocht
fernsehen | xem tivi | 📺 | er sieht fern · hat ferngesehen · động từ tách
schlafen | ngủ | 🛏️ | er schläft · hat geschlafen
duschen | tắm vòi sen | 🚿 | er duscht · hat geduscht
immer | luôn luôn
oft | thường
manchmal | thỉnh thoảng
nie | không bao giờ
früh | sớm
spät | muộn
jeden Tag | mỗi ngày
fahren | đi (bằng xe) / lái | 🚗 | er fährt · ist gefahren
einkaufen | đi mua sắm | 🛒 | er kauft ein · hat eingekauft · động từ tách

# easy
Ich ___ in einem Salon. | Tôi làm ở một tiệm. | arbeite | arbeitet; arbeiten | ich → -e.
Sie ___ sehr gut. (cô ấy) | Cô ấy nấu rất ngon. | kocht | kochen; koche | sie → -t.
Wir ___ um 7 Uhr. (ăn sáng) | Chúng tôi ăn sáng lúc 7 giờ. | frühstücken | frühstückt; frühstücke | wir → -en.
Ich stehe um 6 Uhr ___ . | Tôi dậy lúc 6 giờ. | auf | an; ein | aufstehen → stehe … auf.
Am Samstag kaufe ich ___ . | Thứ Bảy tôi đi mua sắm. | ein | an; auf | einkaufen → kaufe … ein.
Ich trinke ___ Kaffee. Ich mag Tee. | Tôi không bao giờ uống cà phê. | nie | immer; oft | nie = không bao giờ.
Am Abend ___ ich fern. | Buổi tối tôi xem tivi. | sehe | siehst; sehen | ich sehe … fern.
Du ___ sehr schnell. (nói) | Bạn nói nhanh quá. | sprichst | sprecht; sprechen | sprechen → du sprichst.
Wir ___ in Linz. | Chúng tôi sống ở Linz. | wohnen | wohnt; wohne | wir → wohnen.
Ich ___ jeden Tag. (tắm) | Tôi tắm mỗi ngày. | dusche | duscht; duschen | ich → dusche.

# medium
Um 9 Uhr ___ ich an. | Lúc 9 giờ tôi bắt đầu. | fange | fängt; anfange | Động từ vị trí 2; tiền tố cuối.
Er ___ mit dem Bus. | Anh ấy đi xe buýt. | fährt | fahrt; fahren | fahren → er fährt.
Sie ___ ein Buch. (cô ấy đọc) | Cô ấy đọc sách. | liest | lest; lesen | lesen → sie liest.
Du ___ das Auto. (lấy) | Bạn lấy xe ô tô. | nimmst | nehmst; nehmt | nehmen → du nimmst.
Mein Mann ___ die Kinder zur Schule. | Chồng tôi đưa con đi học. | bringt | bringen; bringst | er → bringt.
Du ___ sehr viel. (làm việc) | Bạn làm việc nhiều quá. | arbeitest | arbeitst; arbeiten | gốc -t → du arbeitest.
Am Sonntag ___ wir lange. | Chủ nhật chúng tôi ngủ dậy muộn. | schlafen | schläft; schlaft | wir → schlafen.
Er ___ gern Pho. (ăn) | Anh ấy thích ăn phở. | isst | esst; essen | essen → er isst.
Wann hörst du heute ___ ? | Hôm nay mấy giờ bạn nghỉ? | auf | an; ein | aufhören → hörst … auf.
Ihr ___ zu viel! (uống) | Các bạn uống nhiều quá! | trinkt | trinken; trinkst | ihr → -t.

# hard
Welcher Satz ist richtig? | Chọn câu đúng. | Um 6 Uhr stehe ich auf. | Um 6 Uhr ich stehe auf.; Um 6 Uhr aufstehe ich. | Động từ vị trí 2, tiền tố cuối.
Welcher Satz ist richtig? | Chọn câu đúng. | Am Abend sieht er fern. | Am Abend er sieht fern.; Am Abend fernsieht er. | sehen → er sieht; vị trí 2.
Welcher Satz ist richtig? | Chọn câu đúng. | Meine Tochter liest jeden Abend. | Meine Tochter lest jeden Abend.; Meine Tochter lesen jeden Abend. | lesen → sie liest.
Welche Frage ist richtig? | Chọn câu hỏi đúng. | Wann fängt die Arbeit an? | Wann anfängt die Arbeit?; Wann die Arbeit fängt an? | W-Frage + động từ + chủ ngữ + tiền tố.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich arbeite nicht am Sonntag. | Ich nicht arbeite am Sonntag.; Ich arbeite kein am Sonntag. | nicht phủ định động từ.
„Wie oft kochst du?“ – Antwort: | „Bạn nấu ăn thường xuyên không?“ | Jeden Tag. | Um sechs.; In der Küche. | Wie oft = bao lâu một lần.
Welcher Satz ist richtig? | Chọn câu đúng. | Mein Mann fährt das Auto. | Mein Mann fahrt das Auto.; Mein Mann fahren das Auto. | er fährt.
Die richtige Form: du (warten) | du + warten: | wartest | wartst; warten | gốc -t → du wartest.
Welcher Satz ist richtig? | Chọn câu đúng. | Heute kaufe ich im Supermarkt ein. | Heute ich kaufe im Supermarkt ein.; Heute einkaufe ich im Supermarkt. | vị trí 2 + tiền tố cuối.
Welcher Satz ist richtig? | Chọn câu đúng. | Sie ist am Morgen nicht zu Hause. | Sie nicht ist am Morgen zu Hause.; Sie ist am Morgen kein zu Hause. | „ở nhà“: zu Hause; phủ định nicht.

# listen
Ich stehe um halb sieben auf und frühstücke. | Wann steht die Person auf? | Người này dậy lúc mấy giờ? | 6:30 | 7:30; 7:00 | halb sieben = 6:30. | Tôi dậy lúc 6 giờ 30 và ăn sáng.
Mein Mann fährt die Kinder zur Schule. | Wer bringt die Kinder zur Schule? | Ai đưa con đi học? | der Mann | die Frau; die Oma | Mein Mann fährt … | Chồng tôi lái xe đưa các con đến trường.
Am Montag arbeite ich nicht. | Wann arbeitet die Person nicht? | Người này không làm ngày nào? | Montag | Sonntag; Freitag | Am Montag … nicht. | Thứ Hai tôi không làm.
Sie trinkt nie Kaffee, sie trinkt Tee. | Was trinkt sie? | Cô ấy uống gì? | Tee | Kaffee; Wasser | nie Kaffee → Tee. | Cô ấy không bao giờ uống cà phê, cô ấy uống trà.
Wir essen meistens um sieben zu Abend. | Wann essen sie zu Abend? | Họ ăn tối lúc mấy giờ? | um sieben | um sechs; um elf | um sieben. | Chúng tôi thường ăn tối lúc 7 giờ.
Nach der Arbeit gehe ich manchmal ins Fitnessstudio. | Was macht die Person manchmal? | Thỉnh thoảng người này làm gì? | geht ins Fitnessstudio | geht schlafen; kocht | manchmal … Fitnessstudio. | Sau giờ làm thỉnh thoảng tôi đi tập gym.

# table: Chia động từ thì hiện tại
Ngôi | wohnen | arbeiten | fahren
ich | wohne | arbeite | fahre
du | wohnst | arbeitest | fährst
er / sie / es | wohnt | arbeitet | fährt
wir / sie / Sie | wohnen | arbeiten | fahren
ihr | wohnt | arbeitet | fahrt

# dialog: Hỏi về giờ làm
Anna: Wann fängst du morgens an? | Sáng chị bắt đầu lúc mấy giờ?
Lan: Ich fange meistens um neun an. | Chị thường bắt đầu lúc 9 giờ.
Anna: Und wann hörst du auf? | Còn mấy giờ nghỉ?
Lan: Um sechs. Am Samstag höre ich um zwölf auf. | 6 giờ. Thứ Bảy chị nghỉ lúc 12 giờ.
Anna: Arbeitest du am Sonntag? | Chủ nhật chị có làm không?
Lan: Nein, der Sonntag ist für die Familie. | Không, Chủ nhật dành cho gia đình.

# read: Lans Tag
Lan steht um sechs Uhr auf. Sie macht das Frühstück für die Kinder und ihr Mann bringt sie zur Schule. Um neun Uhr fängt Lan im Salon an. Zu Mittag isst sie meistens ein Sandwich. Um sechs hört sie auf und kocht das Abendessen. Sie sieht nie fern – sie liest im Bett.
# readvi
Lan dậy lúc 6 giờ. Cô làm bữa sáng cho các con và chồng cô đưa chúng đi học. 9 giờ Lan bắt đầu làm ở tiệm. Bữa trưa cô thường ăn bánh mì kẹp. 6 giờ cô nghỉ và nấu bữa tối. Cô không bao giờ xem tivi – cô đọc sách trên giường.
# rq
Wer bringt die Kinder zur Schule? | Ai đưa con đi học? | Lans Mann | Lan; die Oma | „ihr Mann bringt sie zur Schule“.
Was isst Lan meistens zu Mittag? | Lan thường ăn trưa gì? | ein Sandwich | eine Suppe; nichts | „meistens ein Sandwich“.
Was macht Lan im Bett? | Lan làm gì trên giường? | Sie liest. | Sie sieht fern.; Sie arbeitet. | „sie liest im Bett“.
Wann hört Lan auf? | Lan nghỉ lúc mấy giờ? | um sechs | um neun; um eins | „Um sechs hört sie auf“.
`)

const einkaufen = adultLesson({
  id: 'dea1-einkaufen', cefr: 'A1', lang: 'de', icon: '🛒', title: { cs: 'Einkaufen – Akkusativ, möchten', vi: 'Mua sắm, đồ ăn – cách 4 (Akkusativ), „möchten“' },
  theory: [
    { cs: 'Ich möchte einen Kaffee, bitte.', vi: '„Ich möchte“ = tôi muốn (lịch sự) – dùng khi gọi món, mua hàng. Lịch sự hơn „Ich will“.' },
    { cs: 'der Kaffee → Ich nehme einen Kaffee.', vi: 'Akkusativ (tân ngữ): CHỈ giống đực đổi: der → den, ein → einen, kein → keinen. die / das giữ nguyên.' },
    { cs: 'Was kostet das? · Wie viel kosten die Äpfel?', vi: 'Hỏi giá: Was kostet + số ít? / Was kosten + số nhiều?' },
    { cs: 'ein Kilo Äpfel · eine Flasche Wasser · ein Stück Kuchen', vi: 'Đơn vị không cần „von“: ein Kilo Tomaten, eine Packung Reis, ein Liter Milch.' },
    { cs: 'Kann ich mit Karte zahlen? · Bar, bitte.', vi: 'Trả tiền: mit Karte (thẻ), bar (tiền mặt). Ở Áo nhiều chỗ nhỏ chỉ nhận tiền mặt.' },
  ],
  phrases: [
    { cs: 'Entschuldigung, wo finde ich das Brot?', vi: 'Xin lỗi, bánh mì ở đâu ạ?' },
    { cs: 'Ich hätte gern ein Kilo Tomaten.', vi: 'Cho tôi một ký cà chua.' },
    { cs: 'Kann ich mit Karte zahlen?', vi: 'Tôi trả bằng thẻ được không?' },
    { cs: 'Das ist alles, danke.', vi: 'Vậy thôi, cảm ơn.' },
    { cs: 'Brauchen Sie eine Tasche?', vi: 'Anh/chị có cần túi không?' },
  ],
  remember: { cs: 'Akkusativ: der → den / einen / keinen', vi: 'Ich kaufe den Apfel, die Banane, das Brot.' },
  tip: 'Viết danh sách đi chợ bằng tiếng Đức có kèm mạo từ, rồi nói to: Ich kaufe einen …, eine …, ein …',
  mistakes: ['„Ich möchte ein Kaffee“ → đúng: „einen Kaffee“.', '„Was kostet die Äpfel?“ → đúng: „Was kosten die Äpfel?“.', '„ein Kilo von Äpfel“ → đúng: „ein Kilo Äpfel“.'],
}, `
# words
das Brot | bánh mì | 🍞 | die Brote
die Milch | sữa | 🥛 | không có số nhiều
das Ei | trứng | 🥚 | die Eier
der Apfel | quả táo | 🍎 | die Äpfel
das Wasser | nước | 💧 | thường không dùng số nhiều
das Fleisch | thịt | 🥩 | không có số nhiều
der Fisch | cá | 🐟 | die Fische
der Reis | gạo / cơm | 🍚 | thường không dùng số nhiều
das Gemüse | rau củ | 🥦 | thường không dùng số nhiều
der Käse | phô mai | 🧀 | die Käse
die Flasche | cái chai | 🍾 | die Flaschen
der Preis | giá |  | die Preise
billig | rẻ
teuer | đắt | 💰
zahlen | trả tiền | 💳 | er zahlt · hat gezahlt
bar | tiền mặt | 💵
die Rechnung | hóa đơn | 🧾 | die Rechnungen · ở quán gọi tính tiền: Zahlen, bitte!
die Tasche | túi | 🛍️ | die Taschen · 🇦🇹 túi nilon, túi giấy: das Sackerl
der Supermarkt | siêu thị | 🏪 | die Supermärkte
die Speisekarte | thực đơn | 📋 | die Speisekarten

# easy
Ich ___ einen Kaffee, bitte. | Cho tôi một cà phê. | möchte | möchtest; möchten | ich → möchte.
Was ___ das? | Cái này bao nhiêu tiền? | kostet | kosten; kostest | das → kostet.
Kann ich mit ___ zahlen? | Tôi trả thẻ được không? | Karte | Geld; Tasche | mit Karte.
Eine ___ Wasser, bitte. | Cho một chai nước. | Flasche | Kilo; Stück | eine Flasche Wasser.
Das kostet nur 1 Euro. Das ist ___ . | Chỉ 1 euro. Rẻ. | billig | teuer; groß | billig = rẻ.
500 Euro? Das ist sehr ___ ! | 500 €? Đắt quá! | teuer | billig; klein | teuer = đắt.
Die ___ , bitte! (nhà hàng) | Tính tiền! | Rechnung | Speisekarte; Tasche | die Rechnung.
Ich esse kein ___ . Ich bin Vegetarierin. | Tôi không ăn thịt, tôi ăn chay. | Fleisch | Gemüse; Reis | Fleisch = thịt.
Ich kaufe ___ Brot. | Tôi mua một ổ bánh mì. | ein | einen; eine | das Brot → ein.
Ich kaufe ___ Banane. | Tôi mua một quả chuối. | eine | einen; ein | die Banane → eine.

# medium
Ich kaufe ___ Apfel. | Tôi mua một quả táo. | einen | ein; eine | der Apfel → Akkusativ einen.
Ich nehme ___ Käse. (xác định) | Tôi lấy phô mai đó. | den | der; dem | der → den (Akkusativ).
Wir haben ___ Reis mehr. | Nhà hết gạo rồi. | keinen | kein; keine | der Reis → keinen.
Was ___ die Tomaten? | Cà chua bao nhiêu tiền? | kosten | kostet; kostest | số nhiều → kosten.
Ich hätte ___ zwei Brötchen. | Cho tôi hai ổ bánh mì nhỏ. | gern | gut; bitte gern | Ich hätte gern = tôi muốn (lịch sự).
Brauchen Sie eine ___ ? – Nein, danke. | Cần túi không? – Không, cảm ơn. | Tasche | Rechnung; Flasche | die Tasche.
Ich zahle ___ . (tiền mặt) | Tôi trả tiền mặt. | bar | Karte; Geld | bar zahlen.
Ein ___ Kuchen, bitte. | Cho một miếng bánh. | Stück | Flasche; Kilo | ein Stück Kuchen.
___ du Milch? | Bạn có muốn sữa không? | Möchtest | Möchte; Möchten | du → möchtest.
Haben Sie ___ Fisch? | Có cá không? | frischen | frischer; frisch den | Tính từ + giống đực Akkusativ: -en (frischen Fisch).

# hard
Was ist im Café höflich? | Chọn câu lịch sự trong quán cà phê. | Ich hätte gern einen Tee, bitte. | Gib mir Tee!; Ich will Tee jetzt. | Ich hätte gern … bitte.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich möchte einen Salat. | Ich möchte ein Salat.; Ich möchte einer Salat. | der Salat → einen.
Welcher Satz ist richtig? | Chọn câu đúng. | Wir haben keine Milch. | Wir haben keinen Milch.; Wir haben nicht Milch. | die Milch → keine.
Welcher Satz ist richtig? | Chọn câu đúng. | Ein Kilo Kartoffeln, bitte. | Ein Kilo von Kartoffeln, bitte.; Ein Kilo der Kartoffeln, bitte. | Không dùng von.
Die Verkäuferin fragt „Sonst noch etwas?“ Sie antworten: | „Còn gì nữa không?“ | Nein, das ist alles. | Ja, das ist alles.; Nein, etwas. | Das ist alles = vậy thôi.
„Zahlen, bitte!“ bedeutet: | „Zahlen, bitte!“ nghĩa là: | Sie möchten bezahlen. | Sie möchten bestellen.; Sie möchten Zahlen lernen. | Muốn tính tiền.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich nehme den Kuchen und das Wasser. | Ich nehme der Kuchen und das Wasser.; Ich nehme den Kuchen und den Wasser. | der → den; das giữ nguyên.
Welche Frage ist richtig? | Chọn câu hỏi đúng. | Wie viel kostet ein Haarschnitt? | Wie viel kosten ein Haarschnitt?; Wie viele kostet ein Haarschnitt? | số ít → kostet.
Welcher Satz ist richtig? | Chọn câu đúng. | Möchten Sie etwas trinken? | Möchten Sie etwas zu trinken möchten?; Möchte Sie etwas trinken? | Sie → möchten.
2,99 € liest man: | 2,99 € đọc là: | zwei Euro neunundneunzig | zwei neunzigneun Euro; zwei Komma neun neun | Tiền: zwei Euro neunundneunzig.

# listen
Ich hätte gern ein Kilo Äpfel und drei Bananen. | Was kauft die Kundin? | Khách mua gì? | Äpfel und Bananen | Äpfel und Tomaten; nur Bananen | Äpfel + Bananen. | Cho tôi một ký táo và ba quả chuối.
Das macht zwölf Euro fünfzig. | Wie viel kostet es? | Bao nhiêu tiền? | 12,50 € | 20,50 €; 12,15 € | zwölf Euro fünfzig. | Của chị 12 euro 50.
Tut mir leid, wir haben heute keinen Fisch. | Gibt es heute Fisch? | Hôm nay có cá không? | nein | ja, frischen; nur am Abend | keinen Fisch. | Xin lỗi, hôm nay chúng tôi không có cá.
Kann ich mit Karte zahlen? – Ja, natürlich. | Wie zahlt der Kunde? | Khách trả bằng gì? | mit Karte | bar; mit dem Handy | mit Karte. | Tôi trả thẻ được không? – Tất nhiên.
Einen Kaffee mit Milch und ein Stück Apfelstrudel, bitte. | Was bestellt die Person? | Người này gọi gì? | Kaffee und Apfelstrudel | Tee und Kuchen; Kaffee und Brot | Kaffee + Apfelstrudel. | Cho một cà phê sữa và một miếng bánh táo cuộn.
Brauchen Sie eine Tasche? – Nein, danke, ich habe eine. | Nimmt die Kundin eine Tasche? | Khách có lấy túi không? | nein | ja; zwei | Nein, danke. | Chị có cần túi không? – Không, cảm ơn, tôi có rồi.

# table: Akkusativ (tân ngữ)
Giống | Nominativ | Akkusativ | Ví dụ
der | der / ein / kein | den / einen / keinen | Ich kaufe einen Apfel.
die | die / eine / keine | die / eine / keine | Ich kaufe eine Banane.
das | das / ein / kein | das / ein / kein | Ich kaufe ein Brot.
Plural | die / – / keine | die / – / keine | Ich kaufe Eier.

# dialog: Trong quán cà phê ở Áo
Kellner: Grüß Gott, was darf’s sein? | Xin chào, quý khách dùng gì?
Lan: Ich hätte gern eine Melange, bitte. | Cho tôi một ly Melange.
Kellner: Möchten Sie auch etwas essen? | Quý khách dùng đồ ăn không?
Lan: Ja, ein Stück Sachertorte. Was kostet das? | Có, một miếng Sachertorte. Bao nhiêu tiền?
Kellner: Zusammen acht Euro zwanzig. | Tổng cộng 8 euro 20.
Lan: Kann ich mit Karte zahlen? | Tôi trả thẻ được không?

# read: Einkaufszettel
Hallo Minh, bitte kauf Brot, einen Liter Milch, zehn Eier und ein Kilo Tomaten. Wir haben keinen Reis mehr, also kauf bitte eine große Packung. Kauf kein Fleisch – ich habe noch Hähnchen. Danke! Lan
# readvi
Chào Minh, anh mua giúp em bánh mì, một lít sữa, mười quả trứng và một ký cà chua. Nhà hết gạo rồi nên mua một gói to. Đừng mua thịt – em còn thịt gà. Cảm ơn anh! Lan
# rq
Wie viele Eier kauft Minh? | Minh mua mấy quả trứng? | zehn | zwölf; sechs | „zehn Eier“.
Warum kauft Minh Reis? | Vì sao Minh mua gạo? | Sie haben keinen Reis mehr. | Reis ist billig.; Lan mag kein Brot. | „keinen Reis mehr“.
Was soll Minh nicht kaufen? | Minh không nên mua gì? | Fleisch | Milch; Tomaten | „Kauf kein Fleisch“.
Wie groß soll die Packung Reis sein? | Gói gạo cỡ nào? | groß | klein; zwei kleine | „eine große Packung“.
`)

const wohnen = adultLesson({
  id: 'dea1-wohnen', cefr: 'A1', lang: 'de', icon: '🏠', title: { cs: 'Wohnen und Stadt – es gibt, Wegbeschreibung', vi: 'Nhà ở và thị trấn – „es gibt“, hỏi đường' },
  theory: [
    { cs: 'Es gibt ein Sofa. · Es gibt zwei Schlafzimmer.', vi: '„Có“ (tồn tại): es gibt + Akkusativ, dùng cho cả số ít và số nhiều. Es gibt einen Park.' },
    { cs: 'Gibt es hier eine Apotheke? · Es gibt keinen Supermarkt.', vi: 'Câu hỏi: Gibt es …? Phủ định: Es gibt kein/keine/keinen …' },
    { cs: 'Die Bank ist neben der Post. · gegenüber vom Bahnhof', vi: 'Vị trí: neben (bên cạnh), gegenüber (đối diện), zwischen (giữa), in der Nähe (gần). Sau các giới từ này dùng Dativ: der → dem, die → der.' },
    { cs: 'Gehen Sie geradeaus. Dann links / rechts.', vi: 'Chỉ đường: geradeaus (thẳng), links (trái), rechts (phải), die erste Straße rechts (đường thứ nhất bên phải).' },
    { cs: 'die Wohnung · das Haus · der Stock', vi: 'Wohnung = căn hộ. Im ersten Stock = tầng 1 (trên tầng trệt).' },
  ],
  phrases: [
    { cs: 'Die Wohnung hat zwei Zimmer, eine Küche und ein Bad.', vi: 'Căn hộ có hai phòng, một bếp và một phòng tắm.' },
    { cs: 'Entschuldigung, gibt es hier in der Nähe eine Apotheke?', vi: 'Xin lỗi, gần đây có hiệu thuốc không?' },
    { cs: 'Gehen Sie geradeaus und dann die zweite Straße links.', vi: 'Đi thẳng rồi rẽ trái ở đường thứ hai.' },
    { cs: 'Der Salon ist neben der Bäckerei.', vi: 'Tiệm làm tóc nằm cạnh tiệm bánh.' },
  ],
  remember: { cs: 'es gibt + einen / eine / ein', vi: 'Es gibt einen Park, eine Schule und ein Café.' },
  tip: 'Vẽ sơ đồ thị trấn của bạn, đặt tên các nơi bằng tiếng Đức kèm mạo từ.',
  mistakes: ['„Es gibt ein Park“ → đúng: „einen Park“ (Akkusativ).', '„Es sind zwei Zimmer“ để nói „có“ → dùng „Es gibt zwei Zimmer“.'],
}, `
# words
das Haus | ngôi nhà | 🏠 | die Häuser
die Wohnung | căn hộ | 🏢 | die Wohnungen
die Küche | nhà bếp | 🍳 | die Küchen
das Schlafzimmer | phòng ngủ | 🛏️ | die Schlafzimmer
das Bad | phòng tắm | 🛁 | die Bäder
das Wohnzimmer | phòng khách | 🛋️ | die Wohnzimmer
der Tisch | cái bàn |  | die Tische
der Stuhl | cái ghế | 🪑 | die Stühle · 🇦🇹 ghế tựa thường gọi: der Sessel
das Fenster | cửa sổ | 🪟 | die Fenster
die Tür | cửa ra vào | 🚪 | die Türen
der Garten | vườn | 🌳 | die Gärten
die Straße | đường phố |  | die Straßen
die Bank | ngân hàng | 🏦 | die Banken · (die Bänke = những ghế băng dài)
die Apotheke | hiệu thuốc | 💊 | die Apotheken
der Bahnhof | nhà ga | 🚉 | die Bahnhöfe
links | bên trái | ⬅️
rechts | bên phải | ➡️
geradeaus | thẳng
neben | bên cạnh
gegenüber | đối diện

# easy
Im Wohnzimmer gibt es ___ Sofa. | Trong phòng khách có một ghế sofa. | ein | einen; eine | das Sofa → ein.
Ich schlafe im ___ . | Tôi ngủ trong phòng ngủ. | Schlafzimmer | Küche; Garten | das Schlafzimmer.
Ich koche in der ___ . | Tôi nấu ăn trong bếp. | Küche | Bad; Wohnzimmer | die Küche.
Medikamente kaufe ich in der ___ . | Thuốc tôi mua ở hiệu thuốc. | Apotheke | Bank; Bahnhof | die Apotheke.
Gehen Sie ___ ! ➡️ | Rẽ phải! | rechts | links; geradeaus | rechts = phải.
Gehen Sie ___ ! ⬆️ | Đi thẳng! | geradeaus | rechts; links | geradeaus = thẳng.
Die Wohnung hat ein großes ___ . 🪟 | Căn hộ có cửa sổ lớn. | Fenster | Tür; Garten | das Fenster.
Der Zug fährt vom ___ . | Tàu chạy từ nhà ga. | Bahnhof | Apotheke; Garten | der Bahnhof.
Es ___ einen Park. | Có một công viên. | gibt | ist; hat | es gibt.
Ich wohne in einer kleinen ___ . | Tôi sống trong căn hộ nhỏ. | Wohnung | Straße; Tisch | die Wohnung.

# medium
___ es hier eine Bank? | Ở đây có ngân hàng không? | Gibt | Ist; Hat | Gibt es …?
Es gibt ___ Supermarkt. | Không có siêu thị. | keinen | kein; keine | der Supermarkt → keinen.
Es gibt ___ Garten. | Có một khu vườn. | einen | ein; eine | der Garten → einen.
Der Salon ist ___ der Bank. (cạnh) | Tiệm ở cạnh ngân hàng. | neben | gegenüber; zwischen | neben = cạnh.
Die Bäckerei ist ___ vom Bahnhof. | Tiệm bánh đối diện nhà ga. | gegenüber | neben; zwischen | gegenüber = đối diện.
Die Post ist ___ der Bank und dem Café. | Bưu điện ở giữa ngân hàng và quán cà phê. | zwischen | neben; gegenüber | zwischen = giữa.
Nehmen Sie die ___ Straße links. | Rẽ trái ở đường thứ hai. | zweite | zwei; zweiten | die zweite Straße.
Wie viele Zimmer ___ die Wohnung? | Căn hộ có mấy phòng? | hat | gibt; ist | Die Wohnung hat …
Die Wohnung ist im ersten ___ . | Căn hộ ở tầng một. | Stock | Zimmer; Haus | im ersten Stock.
Ist es weit? – Nein, es ist ganz ___ . | Có xa không? – Không, gần lắm. | nah | weit; links | nah = gần.

# hard
Welcher Satz ist richtig? | Chọn câu đúng. | In meiner Straße gibt es einen Supermarkt. | In meiner Straße gibt es ein Supermarkt.; In meiner Straße es gibt einen Supermarkt. | es gibt + einen; động từ vị trí 2.
Welche Frage ist richtig? | Chọn câu hỏi đúng. | Gibt es hier einen Parkplatz? | Ist hier einen Parkplatz?; Es gibt hier einen Parkplatz? | Gibt es …?
Wo ist der Bahnhof? – ___ | Nhà ga ở đâu? – … | Gehen Sie geradeaus und dann rechts. | Ja, es gibt.; Das ist ein Bahnhof. | Trả lời chỉ đường.
Welcher Satz ist richtig? | Chọn câu đúng. | Die Apotheke ist neben der Bank. | Die Apotheke ist neben die Bank.; Die Apotheke ist neben den Bank. | neben + Dativ: die → der.
Welcher Satz ist richtig? | Chọn câu đúng. | Das Café ist gegenüber dem Bahnhof. | Das Café ist gegenüber der Bahnhof.; Das Café ist gegenüber den Bahnhof. | gegenüber + Dativ: der → dem.
Welcher Satz ist richtig? | Chọn câu đúng. | Es gibt zwei Schlafzimmer. | Es sind gibt zwei Schlafzimmer.; Es gibt zwei Schlafzimmers. | Số nhiều Schlafzimmer không đổi.
Welcher Satz ist richtig? | Chọn câu đúng. | Meine Wohnung hat einen Balkon. | Meine Wohnung hat ein Balkon.; Meine Wohnung haben einen Balkon. | der Balkon → einen.
„Erdgeschoss“ ist … | „Erdgeschoss“ là … | der Stock unten | der erste Stock; der Keller | Erdgeschoss = tầng trệt.
Welcher Satz ist richtig? | Chọn câu đúng. | Im Kühlschrank gibt es nichts. | Im Kühlschrank es gibt nichts.; Im Kühlschrank gibt nichts es. | vị trí 2: gibt.
„Ist es weit?“ – Antwort: | „Có xa không?“ | Nein, nur fünf Minuten zu Fuß. | Ja, es gibt.; Nein, links. | zu Fuß = đi bộ.

# listen
Die Wohnung hat zwei Schlafzimmer und eine große Küche. | Wie viele Schlafzimmer gibt es? | Có mấy phòng ngủ? | zwei | drei; eins | zwei Schlafzimmer. | Căn hộ có hai phòng ngủ và một bếp lớn.
Die Apotheke ist neben der Bank. | Wo ist die Apotheke? | Hiệu thuốc ở đâu? | neben der Bank | gegenüber der Bank; in der Bank | neben = cạnh. | Hiệu thuốc ở cạnh ngân hàng.
Gehen Sie geradeaus und bei der Kirche links. | Wo geht man links? | Rẽ trái ở đâu? | bei der Kirche | bei der Bank; beim Bahnhof | bei der Kirche links. | Đi thẳng rồi rẽ trái ở nhà thờ.
Leider gibt es in dieser Straße keinen Supermarkt. | Gibt es einen Supermarkt? | Có siêu thị không? | nein | ja; zwei | keinen Supermarkt. | Tiếc là phố này không có siêu thị.
Unsere Wohnung ist im zweiten Stock. Es gibt keinen Lift. | Gibt es einen Lift? | Có thang máy không? | nein | ja; im zweiten Stock | keinen Lift. | Căn hộ chúng tôi ở tầng hai. Không có thang máy.
Der Salon ist gegenüber vom Bahnhof. | Wo ist der Salon? | Tiệm ở đâu? | gegenüber vom Bahnhof | neben dem Bahnhof; im Bahnhof | gegenüber = đối diện. | Tiệm làm tóc đối diện nhà ga.

# table: Giới từ chỉ vị trí (+ Dativ)
Giới từ | Nghĩa | Ví dụ
in | trong | in der Küche
auf | trên (mặt) | auf dem Tisch
neben | bên cạnh | neben der Bank
gegenüber | đối diện | gegenüber dem Bahnhof
zwischen | giữa | zwischen der Bank und dem Café
unter | dưới | unter dem Bett

# dialog: Hỏi đường
Tourist: Entschuldigung, gibt es hier eine Bank? | Xin lỗi, ở đây có ngân hàng không?
Lan: Ja. Gehen Sie geradeaus und dann rechts. | Có. Đi thẳng rồi rẽ phải.
Tourist: Ist es weit? | Có xa không?
Lan: Nein, nur fünf Minuten. Die Bank ist gegenüber der Kirche. | Không, năm phút thôi. Ngân hàng đối diện nhà thờ.
Tourist: Vielen Dank! | Cảm ơn nhiều!

# read: Wohnung zu vermieten
Schöne Wohnung im Zentrum. Es gibt zwei Schlafzimmer, ein Wohnzimmer, eine Küche und ein Bad. Es gibt keinen Garten, aber einen großen Balkon. Die Wohnung ist im ersten Stock. Neben dem Haus gibt es einen Supermarkt und eine Bushaltestelle. Miete: 650 Euro im Monat.
# readvi
Căn hộ đẹp ở trung tâm. Có hai phòng ngủ, phòng khách, bếp và phòng tắm. Không có vườn nhưng có ban công lớn. Căn hộ ở tầng một. Cạnh nhà có siêu thị và trạm xe buýt. Giá thuê: 650 euro một tháng.
# rq
Wie viele Schlafzimmer gibt es? | Có mấy phòng ngủ? | zwei | eins; drei | „zwei Schlafzimmer“.
Hat die Wohnung einen Garten? | Căn hộ có vườn không? | Nein. | Ja, einen großen.; Ja, einen kleinen. | „keinen Garten“.
Was ist neben dem Haus? | Cạnh nhà có gì? | ein Supermarkt und eine Bushaltestelle | ein Park und eine Bank; eine Schule | „Neben dem Haus …“.
Wie hoch ist die Miete? | Tiền thuê bao nhiêu? | 650 Euro im Monat | 650 Euro pro Woche; 560 Euro im Monat | „650 Euro im Monat“.
`)

export const DE_A1 = [hallo, zahlen, familie, alltag, einkaufen, wohnen]
