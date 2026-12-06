// Tiếng Đức người lớn – B2 (Oberstufe): mệnh đề quan hệ, câu gián tiếp Konjunktiv I, danh từ hóa, bị động nâng cao, tiếng Đức công việc
import { adultLesson } from '../engine'

const relativ = adultLesson({
  id: 'deb2-relativ', cefr: 'B2', lang: 'de', icon: '🔗', title: { cs: 'Relativsätze und Konnektoren', vi: 'Mệnh đề quan hệ và từ nối nâng cao' },
  theory: [
    { cs: 'der Mann, der hier arbeitet · die Frau, die … · das Kind, das …', vi: 'Đại từ quan hệ = giống của danh từ, cách theo vai trò trong mệnh đề phụ. Động từ về cuối, luôn có dấu phẩy.' },
    { cs: 'der Kunde, den ich angerufen habe · dem ich geholfen habe · dessen Auto …', vi: 'Akkusativ: den / die / das. Dativ: dem / der / dem / denen (số nhiều). Sở hữu: dessen (đực, trung), deren (cái, số nhiều).' },
    { cs: 'die Firma, mit der wir arbeiten · der Ort, an dem …', vi: 'Có giới từ: giới từ + đại từ quan hệ (mit der, für den, bei dem). Nơi chốn: wo.' },
    { cs: 'zwar … aber · nicht nur … sondern auch · sowohl … als auch · je … desto', vi: 'Từ nối hai phần: zwar … aber (tuy … nhưng), nicht nur … sondern auch (không chỉ … mà còn), je mehr … desto besser (càng … càng).' },
    { cs: 'deshalb · außerdem · dennoch · stattdessen', vi: 'Trạng từ nối (động từ ngay sau): deshalb (vì vậy), außerdem (ngoài ra), dennoch (tuy vậy), stattdessen (thay vào đó).' },
  ],
  phrases: [
    { cs: 'Die Stylistin, die Ihnen die Haare gefärbt hat, ist im Urlaub.', vi: 'Thợ đã nhuộm tóc cho chị đang nghỉ phép.' },
    { cs: 'Das ist das Shampoo, das ich empfohlen habe.', vi: 'Đây là dầu gội tôi đã giới thiệu.' },
    { cs: 'Der Lieferant, mit dem wir arbeiten, sitzt in München.', vi: 'Nhà cung cấp chúng tôi làm việc cùng ở Munich.' },
    { cs: 'Je früher Sie buchen, desto günstiger ist es.', vi: 'Đặt càng sớm càng rẻ.' },
  ],
  remember: { cs: 'der/die/das + Verb am Ende · Plural Dativ: denen', vi: 'je + so sánh hơn …, desto + so sánh hơn …' },
  tip: 'Khi viết thư B2, nối hai câu ngắn thành một câu có mệnh đề quan hệ – điểm ngữ pháp được chấm cao.',
  mistakes: ['„der Kunde, der ich angerufen habe“ → đúng: „den ich angerufen habe“.', '„die Kunden, die ich geholfen habe“ → đúng: „denen ich geholfen habe“.', '„je mehr, umso mehr ich lerne“ → đúng: „je mehr ich lerne, desto …“.'],
}, `
# words
der Lieferant | nhà cung cấp | 🚚
der Standort | vị trí kinh doanh | 📍
zwar … aber | tuy … nhưng
nicht nur … sondern auch | không chỉ … mà còn
sowohl … als auch | cả … lẫn
weder … noch | không … cũng không
je … desto | càng … càng
außerdem | ngoài ra
dennoch | tuy vậy
stattdessen | thay vào đó
deshalb (B2) | do đó
dessen | của người/vật đó (đực, trung)
deren | của người/vật đó (cái, số nhiều)
empfehlen | giới thiệu / khuyên dùng
die Bewertung | đánh giá | ⭐
günstig | phải chăng / rẻ
der Vorteil | ưu điểm
der Nachteil | nhược điểm
die Zuverlässigkeit | độ tin cậy
die Lieferung | việc giao hàng | 📦

# easy
Der Mann, ___ hier arbeitet, ist mein Bruder. | Người đàn ông làm ở đây là anh tôi. | der | den; die | Chủ ngữ, giống đực → der.
Die Frau, ___ dort steht, ist Kundin. | Người phụ nữ đứng đó là khách. | die | der; das | Chủ ngữ, giống cái → die.
Das Kind, ___ weint, heißt Tom. | Đứa trẻ đang khóc tên Tom. | das | der; die | das Kind → das.
Das ist das Shampoo, ___ ich empfohlen habe. | Đây là dầu gội tôi giới thiệu. | das | den; der | Akkusativ trung → das.
Der Salon ist ___ klein, aber sehr beliebt. | Tiệm tuy nhỏ nhưng rất đông khách. | zwar | nicht nur; je | zwar … aber.
Sie spricht nicht nur Deutsch, ___ auch Englisch. | Cô ấy không chỉ nói tiếng Đức mà cả tiếng Anh. | sondern | aber; und | nicht nur … sondern auch.
Je früher Sie buchen, ___ billiger ist es. | Đặt càng sớm càng rẻ. | desto | je; so | je … desto.
Die Miete ist hoch. ___ ist der Standort super. | Tiền thuê cao. Tuy vậy vị trí rất tốt. | Dennoch | Deshalb; Außerdem | dennoch = tuy vậy.
Ein ___ von Online-Buchung ist, dass es schnell geht. | Ưu điểm của đặt online là nhanh. | Vorteil | Nachteil; Standort | der Vorteil.
Der Salon hat sehr gute ___ im Internet. | Tiệm có đánh giá rất tốt trên mạng. | Bewertungen | Lieferanten; Vorteile Bewertung | die Bewertung → Bewertungen.

# medium
Der Kunde, ___ ich gestern angerufen habe, kommt heute. | Khách tôi gọi hôm qua hôm nay đến. | den | der; dem | Akkusativ đực → den.
Die Kundin, ___ ich geholfen habe, war sehr dankbar. | Vị khách tôi giúp rất biết ơn. | der | die; den | helfen + Dativ, giống cái → der.
Die Kinder, mit ___ ich spiele, sind laut. | Bọn trẻ tôi chơi cùng rất ồn. | denen | den; die | Dativ số nhiều → denen.
Der Lieferant, mit ___ wir arbeiten, ist zuverlässig. | Nhà cung cấp chúng tôi hợp tác rất đáng tin. | dem | den; der | mit + Dativ đực → dem.
Mein Kollege, ___ Frau Tschechin ist, spricht drei Sprachen. | Đồng nghiệp tôi, vợ là người Séc, nói ba thứ tiếng. | dessen | deren; der | Sở hữu, đực → dessen.
Die Kundin, ___ Tochter bei uns arbeitet, … | Vị khách có con gái làm ở chỗ chúng tôi … | deren | dessen; die | Sở hữu, cái → deren.
Das ist der Ort, ___ ich geboren bin. | Đây là nơi tôi sinh ra. | wo | was; den | Nơi chốn → wo.
Wir haben ___ Zeit noch Geld für Urlaub. | Chúng tôi chẳng có thời gian lẫn tiền để đi nghỉ. | weder | sowohl; nicht | weder … noch.
Sie ist ___ freundlich als auch kompetent. | Cô ấy vừa thân thiện vừa giỏi. | sowohl | weder; nicht nur | sowohl … als auch.
Die Lieferung war zu spät. ___ haben wir den Lieferanten gewechselt. | Giao hàng trễ. Vì vậy chúng tôi đổi nhà cung cấp. | Deshalb | Dennoch; Außerdem | deshalb = vì vậy.

# hard
Welcher Satz ist richtig? | Chọn câu đúng. | Die Kollegin, die aus Linz kommt, beginnt am Montag. | Die Kollegin, der aus Linz kommt, beginnt am Montag.; Die Kollegin, die kommt aus Linz, beginnt am Montag. | die + động từ cuối.
Welcher Satz ist richtig? | Chọn câu đúng. | Das ist die Firma, für die ich arbeite. | Das ist die Firma, die ich für arbeite.; Das ist die Firma, für der ich arbeite. | für + Akkusativ: die.
Welcher Satz ist richtig? | Chọn câu đúng. | Die Kunden, denen der Service gefällt, kommen wieder. | Die Kunden, die der Service gefällt, kommen wieder.; Die Kunden, den der Service gefällt, kommen wieder. | gefallen + Dativ Plural → denen.
Welcher Satz ist richtig? | Chọn câu đúng. | Je mehr ich übe, desto besser spreche ich. | Je mehr ich übe, desto ich spreche besser.; Je mehr übe ich, desto besser ich spreche. | je + động từ cuối; desto + động từ ngay sau.
Welcher Satz ist richtig? | Chọn câu đúng. | Statt online zu bestellen, rief sie an. | Statt online bestellen, rief sie an.; Stattdessen online zu bestellen, rief sie an. | statt … zu + nguyên mẫu.
Welcher Satz ist richtig? | Chọn câu đúng. | Zwar ist die Wohnung teuer, aber sie liegt zentral. | Zwar die Wohnung ist teuer, aber sie liegt zentral.; Zwar ist teuer die Wohnung, aber liegt sie zentral. | zwar ở vị trí 1 → động từ ngay sau.
Welcher Satz ist richtig? | Chọn câu đúng. | Alles, was Sie brauchen, finden Sie bei uns. | Alles, das Sie brauchen, finden Sie bei uns was.; Alles, welche Sie brauchen, finden Sie bei uns. | Sau alles/etwas/nichts → was.
„Weder … noch“ bedeutet: | „Weder … noch“ nghĩa là: | nicht das eine und nicht das andere | beides; nur das eine | không cái này cũng không cái kia.
Welcher Satz ist richtig? | Chọn câu đúng. | Die Stadt, in der ich wohne, ist sehr klein. | Die Stadt, in die ich wohne, ist sehr klein.; Die Stadt, wo in der ich wohne, ist sehr klein. | wohnen in + Dativ → in der.
Welcher Satz ist richtig? | Chọn câu đúng. | Außerdem bieten wir jetzt auch Massagen an. | Außerdem wir bieten jetzt auch Massagen an.; Außerdem bieten wir an jetzt auch Massagen. | Trạng từ nối ở vị trí 1 → động từ ngay sau.

# listen
Die Stylistin, die Ihre Farbe gemacht hat, ist diese Woche im Urlaub. | Wer ist im Urlaub? | Ai đang nghỉ phép? | die Stylistin der Farbe | die Kundin; die Rezeptionistin | die Ihre Farbe gemacht hat. | Thợ đã nhuộm cho chị tuần này nghỉ phép.
Zwar hat es stark geschneit, aber keine Kundin hat abgesagt. | Haben Kundinnen abgesagt? | Có khách nào hủy không? | nein | ja, viele; nur eine | keine Kundin hat abgesagt. | Tuy tuyết rơi dày nhưng không khách nào hủy.
Je früher Sie buchen, desto mehr Termine stehen zur Auswahl. | Warum sollte man früh buchen? | Vì sao nên đặt sớm? | mehr Termine zur Wahl | billiger; man bekommt ein Geschenk | desto mehr Termine. | Đặt càng sớm càng có nhiều giờ để chọn.
Unser Lieferant, der in München sitzt, liefert jeden Dienstag. | Wann liefert der Lieferant? | Nhà cung cấp giao khi nào? | jeden Dienstag | jeden Donnerstag; täglich | liefert jeden Dienstag. | Nhà cung cấp ở Munich giao hàng mỗi thứ Ba.
Wir bieten nicht nur Haarschnitte, sondern auch Kosmetik an. | Was bietet der Salon außer Haarschnitten? | Ngoài cắt tóc tiệm còn có gì? | Kosmetik | Massagen; Nägel | sondern auch Kosmetik. | Chúng tôi không chỉ cắt tóc mà còn làm đẹp da.
Die Miete ist hoch, dennoch haben wir uns für diesen Standort entschieden. | Was ist der Nachteil des Standorts? | Nhược điểm của vị trí? | die hohe Miete | der Lärm; die Größe | Die Miete ist hoch. | Tiền thuê cao, tuy vậy chúng tôi vẫn chọn vị trí này.

# table: Đại từ quan hệ
Kasus | maskulin | feminin | neutral | Plural
Nominativ | der | die | das | die
Akkusativ | den | die | das | die
Dativ | dem | der | dem | denen
Genitiv | dessen | deren | dessen | deren

# dialog: Họp chọn nhà cung cấp
Minh: Der Lieferant, mit dem wir jetzt arbeiten, ist zwar günstig, aber oft zu spät. | Nhà cung cấp hiện tại tuy rẻ nhưng hay trễ.
Lan: Es gibt eine Firma in Linz, die am nächsten Tag liefert. | Có công ty ở Linz giao ngay hôm sau.
Minh: Die ist teurer. Dennoch könnte es sich lohnen. | Đắt hơn. Tuy vậy có thể đáng.
Lan: Außerdem bieten sie Schulungen für das Personal an. | Ngoài ra họ còn đào tạo cho nhân viên.
Minh: Je zuverlässiger die Lieferung, desto zufriedener die Kunden. Probieren wir es drei Monate. | Giao hàng càng đáng tin, khách càng hài lòng. Thử ba tháng đi.

# read: Online-Bewertung
Ich war bei Cindy Salon, der letztes Jahr in der Nähe des Stadtplatzes eröffnet hat. Obwohl ich erst am Vortag gebucht hatte, bekam ich einen Termin. Die Stylistin, die mir die Haare geschnitten hat und deren Deutsch ausgezeichnet war, gab mir nützliche Tipps. Zwar ist das Parken schwierig, aber der Bus hält direkt vor der Tür.
# readvi
Tôi đã đến Cindy Salon, tiệm mở năm ngoái gần quảng trường. Dù chỉ đặt trước một ngày, tôi vẫn có lịch. Thợ cắt tóc cho tôi, nói tiếng Đức rất giỏi, cho tôi lời khuyên hữu ích. Tuy khó đỗ xe nhưng xe buýt dừng ngay trước cửa.
# rq
Wann hat der Salon eröffnet? | Tiệm mở khi nào? | letztes Jahr | letzten Monat; vor zehn Jahren | „letztes Jahr … eröffnet“.
Wann hatte die Person gebucht? | Người viết đặt khi nào? | am Vortag | eine Woche vorher; am selben Tag | „erst am Vortag“.
Was war besonders an der Stylistin? | Điểm đặc biệt của thợ? | ihr ausgezeichnetes Deutsch | ihr Alter; ihre Preise | „deren Deutsch ausgezeichnet war“.
Was ist der Nachteil? | Điểm trừ là gì? | Das Parken ist schwierig. | Die Wartezeit ist lang.; Die Preise sind hoch. | „Zwar ist das Parken schwierig“.
`)

const indirekt = adultLesson({
  id: 'deb2-indirekt', cefr: 'B2', lang: 'de', icon: '🗨️', title: { cs: 'Indirekte Rede – Konjunktiv I', vi: 'Câu tường thuật – Konjunktiv I' },
  theory: [
    { cs: 'Er sagt, er sei krank. · Sie sagt, sie habe keine Zeit.', vi: 'Konjunktiv I dùng trong tin tức, văn bản chính thức để thuật lại lời người khác: gốc + -e (er habe, er komme). „sein“: er sei, sie seien.' },
    { cs: 'Sie sagen, sie hätten keine Zeit.', vi: 'Nếu Konjunktiv I trùng với hiện tại (sie haben) → dùng Konjunktiv II (sie hätten).' },
    { cs: 'Er sagt, dass er morgen kommt.', vi: 'Khi NÓI hằng ngày, người ta thường dùng „dass“ + hiện tại bình thường – hoàn toàn đúng.' },
    { cs: 'Sie sagte, sie habe den Termin vergessen.', vi: 'Quá khứ: habe/sei + Partizip II.' },
    { cs: 'Er fragt, ob ich Zeit habe. · Sie bat mich, sie zurückzurufen.', vi: 'Câu hỏi gián tiếp: ob / từ hỏi. Yêu cầu: bitten / sagen + zu + nguyên mẫu.' },
  ],
  phrases: [
    { cs: 'Frau Huber hat angerufen. Sie sagt, sie komme zehn Minuten später.', vi: 'Bà Huber gọi, nói sẽ đến muộn 10 phút.' },
    { cs: 'Der Chef fragt, ob du am Samstag arbeiten kannst.', vi: 'Sếp hỏi bạn có làm thứ Bảy được không.' },
    { cs: 'Sie hat mich gebeten, sie morgen zurückzurufen.', vi: 'Cô ấy nhờ tôi mai gọi lại.' },
    { cs: 'Laut Zeitung sei der Winter besonders kalt gewesen.', vi: 'Theo báo, mùa đông vừa qua đặc biệt lạnh.' },
  ],
  remember: { cs: 'er sei · er habe · er komme · er könne', vi: 'Nói hằng ngày: „Er sagt, dass er kommt“ cũng đúng.' },
  tip: 'Nghe tin trên ORF và để ý „sei“, „habe“ – đó là lời người khác được thuật lại.',
  mistakes: ['„Er sagt, er ist krank“ trong văn viết trang trọng → „er sei krank“.', '„Sie fragt, ob habe ich Zeit“ → đúng: „ob ich Zeit habe“.'],
}, `
# words
sagen | nói
behaupten | khẳng định
erklären | giải thích / tuyên bố
berichten | tường thuật
fragen | hỏi
bitten | nhờ / đề nghị
erwähnen | nhắc đến
versprechen | hứa
zugeben | thừa nhận
bestreiten | phủ nhận
laut | theo (nguồn tin)
die Nachricht (Medien) | tin tức | 📰
der Sprecher | người phát ngôn
die Aussage | lời khai / phát biểu
angeblich | nghe nói / được cho là
mitteilen | thông báo
die Meinung | ý kiến
der Vermieter | chủ nhà cho thuê | 🏠
sich erkundigen | hỏi thăm / tìm hiểu
ausrichten | nhắn lại

# easy
Er sagt, er ___ krank. | Anh ấy nói anh ấy ốm. | sei | ist sei; wäre ist | sein → er sei.
Sie sagt, sie ___ keine Zeit. | Cô ấy nói cô ấy không có thời gian. | habe | hat habe; haben | haben → sie habe.
Der Chef fragt, ___ du Zeit hast. | Sếp hỏi bạn có rảnh không. | ob | dass; wenn | ob = liệu.
Sie bat mich, sie ___ . | Cô ấy nhờ tôi gọi lại. | zurückzurufen | zurückrufen; zu zurückrufen | zurück-zu-rufen.
Er sagt, ___ er morgen kommt. | Anh ấy nói mai anh ấy đến. | dass | ob; wenn | dass + hiện tại khi nói.
___ Zeitung wird es morgen regnen. | Theo báo, mai trời mưa. | Laut | Von; Nach dem | laut + Dativ / Genitiv.
Können Sie ihr etwas ___ ? | Anh nhắn lại cho cô ấy được không? | ausrichten | richten aus; ausgerichtet | ausrichten = nhắn lại.
Er hat ___ , dass er den Fehler gemacht hat. | Anh ấy thừa nhận đã mắc lỗi. | zugegeben | bestritten; versprochen | zugeben = thừa nhận.
Sie hat ___ , pünktlich zu sein. | Cô ấy đã hứa đến đúng giờ. | versprochen | zugegeben; gebeten | versprechen = hứa.
___ ist das Restaurant sehr gut. | Nghe nói nhà hàng rất ngon. | Angeblich | Laut; Leider | angeblich = nghe nói.

# medium
Sie sagt, sie ___ morgen. (kommen) | Cô ấy nói mai cô ấy đến. | komme | kommt komme; käme kommt | kommen → sie komme.
Er sagte, er ___ den Termin vergessen. | Anh ấy nói đã quên lịch hẹn. | habe | hat gehabt; hätte gehabt | Quá khứ: habe + Partizip.
Sie sagte, sie ___ gestern in Wien gewesen. | Cô ấy nói hôm qua đã ở Vienna. | sei | habe; ist | sein → sei gewesen.
Die Kunden sagen, sie ___ zufrieden. | Khách nói họ hài lòng. | seien | sind seien; sei | Plural: sie seien.
Die Mitarbeiter sagen, sie ___ zu viel Arbeit. | Nhân viên nói họ quá nhiều việc. | hätten | haben; habe | „haben“ trùng hiện tại → hätten.
Er fragte, wann der Salon ___ . | Anh ấy hỏi tiệm mở cửa khi nào. | öffne | öffnet er; öffnen | Konjunktiv I: er öffne.
Der Sprecher ___ , die Preise würden steigen. | Người phát ngôn tuyên bố giá sẽ tăng. | erklärte | erklärt hatte sich; erkläre | erklären = tuyên bố.
Sie ___ , das Geld genommen zu haben. | Cô ấy phủ nhận đã lấy tiền. | bestreitet | bestreiten; gibt zu | bestreiten = phủ nhận.
Ich habe mich ___ den Preisen erkundigt. | Tôi đã hỏi thăm về giá. | nach | über; von | sich erkundigen nach.
Der Vermieter teilte ___ , die Heizung werde repariert. | Chủ nhà thông báo lò sưởi sẽ được sửa. | mit | an; aus | mitteilen.

# hard
Welcher Satz ist richtig? | Chọn câu đúng. | Sie sagte, sie habe keine Zeit gehabt. | Sie sagte, sie hat keine Zeit gehabt habe.; Sie sagte, sie habe keine Zeit haben. | habe + Partizip II.
Welcher Satz ist richtig? | Chọn câu đúng. | Er fragt, ob der Termin noch frei sei. | Er fragt, ob ist der Termin noch frei.; Er fragt, ob der Termin sei noch frei. | ob + động từ cuối.
Welcher Satz ist richtig? | Chọn câu đúng. | Die Ärztin hat mir geraten, mehr zu schlafen. | Die Ärztin hat mir geraten, mehr schlafen.; Die Ärztin hat mir geraten, dass mehr zu schlafen. | raten + zu + nguyên mẫu.
„Ich bin müde.“ → Indirekt: | Chuyển sang gián tiếp: | Sie sagt, sie sei müde. | Sie sagt, ich bin müde.; Sie sagt, sie seien müde. | ich bin → sie sei.
„Wir haben das nicht gewusst.“ → Indirekt: | Chuyển sang gián tiếp: | Sie sagen, sie hätten das nicht gewusst. | Sie sagen, sie haben das nicht gewusst hätten.; Sie sagen, wir hätten das nicht gewusst. | haben → hätten (tránh trùng).
„Kommen Sie bitte um 9!“ → Indirekt: | Chuyển sang gián tiếp: | Er bat mich, um 9 zu kommen. | Er bat mich, ich komme um 9.; Er bat mich, dass um 9 kommen. | bitten + zu + nguyên mẫu.
In der Zeitung steht: „Der Bürgermeister sei zurückgetreten.“ Was bedeutet „sei“? | „sei“ ở đây cho biết: | Die Zeitung berichtet, was andere sagen. | Es ist sicher wahr.; Es ist ein Befehl. | Konjunktiv I = thuật lại, nhà báo không khẳng định.
Welcher Satz ist richtig? | Chọn câu đúng. | Er behauptet, er könne kein Deutsch. | Er behauptet, er kann kein Deutsch könne.; Er behauptet, er könnte kein Deutsch können. | können → er könne.
Welcher Satz ist richtig? | Chọn câu đúng. | Sie wollte wissen, wie viel eine Dauerwelle koste. | Sie wollte wissen, wie viel kostet eine Dauerwelle.; Sie wollte wissen, wie viel koste eine Dauerwelle. | Câu hỏi gián tiếp: động từ cuối.
Welcher Satz ist richtig? | Chọn câu đúng. | Laut dem Vermieter wird die Heizung morgen repariert. | Laut der Vermieter wird die Heizung morgen repariert.; Laut den Vermieter wird die Heizung morgen repariert. | laut + Dativ: dem Vermieter.

# listen
Frau Huber hat angerufen. Sie sagt, sie komme zehn Minuten später. | Was hat Frau Huber gesagt? | Bà Huber nói gì? | Sie kommt später. | Sie sagt ab.; Sie ist krank. | sie komme … später. | Bà Huber gọi, nói sẽ đến muộn 10 phút.
Der Chef fragt, ob du am Samstag arbeiten kannst. | Was will der Chef wissen? | Sếp muốn biết gì? | ob sie am Samstag arbeitet | wo sie arbeitet; wann sie aufhört | ob … Samstag. | Sếp hỏi bạn thứ Bảy làm được không.
Der Vermieter hat uns gebeten, nach zehn Uhr nicht mehr zu waschen. | Was soll man nicht tun? | Không được làm gì? | nach 22 Uhr waschen | vor 10 Uhr waschen; die Maschine kaufen | nicht mehr zu waschen. | Chủ nhà nhờ chúng tôi không giặt sau 10 giờ tối.
Sie hat zugegeben, dass sie den Termin vergessen hatte. | Was hat sie zugegeben? | Cô ấy thừa nhận gì? | den Termin vergessen | zu spät gekommen; den Gutschein verloren | zugegeben … vergessen. | Cô ấy thừa nhận đã quên lịch hẹn.
Der Lieferant hat versprochen, die Ware bis Freitag zu liefern. | Bis wann kommt die Ware? | Hàng đến trước khi nào? | bis Freitag | am Montag; nächsten Monat | bis Freitag. | Nhà cung cấp hứa giao hàng trước thứ Sáu.
Laut Wetterbericht soll es am Wochenende schneien. | Was sagt der Wetterbericht? | Dự báo thời tiết nói gì? | Schnee am Wochenende | Regen am Montag; Sonne | schneien = tuyết. | Theo dự báo, cuối tuần sẽ có tuyết.

# table: Konjunktiv I
Infinitiv | er / sie (Konj. I) | sie (Plural)
sein | sei | seien
haben | habe | hätten (Konj. II)
können | könne | könnten (Konj. II)
kommen | komme | kämen / würden kommen
werden | werde | würden

# dialog: Nhắn lại cuộc gọi
Anna: Hat jemand angerufen, während ich weg war? | Lúc chị vắng có ai gọi không?
Lan: Ja, Herr Gruber. Er wollte wissen, ob du seine Rechnung schon hast. | Có, ông Gruber. Ông muốn biết chị có hóa đơn của ông chưa.
Anna: Was hast du ihm gesagt? | Em nói gì?
Lan: Dass du sie heute schickst. Er hat auch gesagt, er wolle den Termin verschieben. | Rằng chị gửi hôm nay. Ông cũng nói muốn dời lịch.
Anna: Hat er gesagt, wann? | Ông có nói khi nào không?
Lan: Er fragt, ob Donnerstag möglich sei. | Ông hỏi thứ Năm có được không.

# read: Aus der Teambesprechung
In der Besprechung am Montag teilte die Chefin mit, der Salon werde ab März auch sonntags geöffnet sein. Mehrere Mitarbeiterinnen fragten, ob sie dafür mehr Geld bekämen. Die Chefin erklärte, die Sonntagsstunden würden mit 50 Prozent Zuschlag bezahlt. Anna sagte, sie könne wegen ihrer Kinder sonntags nicht arbeiten. Die Chefin versprach, niemand müsse mehr als zwei Sonntage im Monat arbeiten.
# readvi
Trong buổi họp thứ Hai, quản lý thông báo từ tháng Ba tiệm sẽ mở cả Chủ nhật. Nhiều nhân viên hỏi có được thêm tiền không. Quản lý giải thích giờ làm Chủ nhật được trả thêm 50 %. Anna nói không thể làm Chủ nhật vì các con. Quản lý hứa không ai phải làm quá hai Chủ nhật mỗi tháng.
# rq
Was wurde mitgeteilt? | Thông báo gì? | Sonntagsöffnung ab März | höhere Preise; ein neuer Salon | „ab März auch sonntags“.
Was fragten die Mitarbeiterinnen? | Nhân viên hỏi gì? | nach mehr Geld | nach Urlaub; nach Uniformen | „ob sie dafür mehr Geld bekämen“.
Warum kann Anna sonntags nicht? | Vì sao Anna không làm Chủ nhật? | wegen ihrer Kinder | wegen der Schule; sie wohnt weit weg | „wegen ihrer Kinder“.
Was versprach die Chefin? | Quản lý hứa gì? | max. zwei Sonntage pro Monat | keine Sonntagsarbeit; doppelten Lohn | „nicht mehr als zwei Sonntage“.
`)

const nomen = adultLesson({
  id: 'deb2-nomen', cefr: 'B2', lang: 'de', icon: '🧩', title: { cs: 'Nominalisierung und Nomen-Verb-Verbindungen', vi: 'Danh từ hóa và cụm danh từ – động từ cố định' },
  theory: [
    { cs: 'bezahlen → die Bezahlung · ankommen → die Ankunft · entscheiden → die Entscheidung', vi: 'Văn bản trang trọng (thư, thông báo) thích danh từ: -ung, -heit, -keit, hoặc nguyên mẫu viết hoa (das Rauchen).' },
    { cs: 'Weil es regnete, … → Wegen des Regens …', vi: 'Biến mệnh đề thành cụm danh từ: weil → wegen + Genitiv; obwohl → trotz + Genitiv; wenn → bei; bevor → vor; nachdem → nach.' },
    { cs: 'eine Entscheidung treffen · Rücksicht nehmen · in Frage kommen', vi: 'Cụm danh từ – động từ cố định: eine Entscheidung treffen (đưa ra quyết định), einen Antrag stellen (nộp đơn), zur Verfügung stehen (sẵn có), in Kraft treten (có hiệu lực).' },
    { cs: 'während der Öffnungszeiten · innerhalb einer Woche · aufgrund der Nachfrage', vi: 'Giới từ + Genitiv hay gặp trong văn bản: während, innerhalb, außerhalb, aufgrund, trotz, wegen.' },
    { cs: 'Kenntnis nehmen · Bescheid geben · Bezug nehmen auf', vi: 'Trong thư công việc: Bescheid geben (báo cho biết), Bezug nehmen auf (liên quan đến …).' },
  ],
  phrases: [
    { cs: 'Wegen der hohen Nachfrage bitten wir um Terminvereinbarung.', vi: 'Do nhu cầu cao, xin quý khách đặt lịch trước.' },
    { cs: 'Bitte geben Sie uns bis Freitag Bescheid.', vi: 'Vui lòng báo cho chúng tôi trước thứ Sáu.' },
    { cs: 'Wir stehen Ihnen jederzeit zur Verfügung.', vi: 'Chúng tôi luôn sẵn sàng hỗ trợ.' },
    { cs: 'Nach reiflicher Überlegung haben wir eine Entscheidung getroffen.', vi: 'Sau khi cân nhắc kỹ, chúng tôi đã quyết định.' },
  ],
  remember: { cs: 'weil → wegen · obwohl → trotz · bevor → vor · wenn → bei', vi: 'wegen / trotz / während + Genitiv (văn viết).' },
  tip: 'Đọc thông báo của cơ quan Áo (Magistrat, Finanzamt) – gần như câu nào cũng có danh từ hóa.',
  mistakes: ['„eine Entscheidung machen“ → đúng: „eine Entscheidung treffen“.', '„wegen dem Regen“ (văn nói) – văn viết: „wegen des Regens“.', '„trotz es regnet“ → đúng: „trotz des Regens“ hoặc „obwohl es regnet“.'],
}, `
# words
die Entscheidung | quyết định
die Bezahlung | việc thanh toán
die Ankunft | sự đến nơi
die Abfahrt | sự khởi hành
die Anmeldung | việc đăng ký | 📝
die Nachfrage | nhu cầu
der Antrag | đơn xin / đề nghị
Bescheid geben | báo cho biết
zur Verfügung stehen | sẵn có / sẵn sàng
eine Entscheidung treffen | đưa ra quyết định
in Kraft treten | có hiệu lực
Rücksicht nehmen | quan tâm / nể nang
in Frage kommen | được xem xét
wegen | do / vì (+ Genitiv)
trotz | mặc dù (+ Genitiv)
während (Genitiv) | trong suốt (+ Genitiv)
innerhalb | trong vòng
aufgrund | dựa trên / do
die Öffnungszeiten | giờ mở cửa | 🕘
die Kündigung | việc chấm dứt hợp đồng

# easy
Wir müssen eine Entscheidung ___ . | Chúng ta phải đưa ra quyết định. | treffen | machen; tun | eine Entscheidung treffen.
Bitte geben Sie uns ___ . | Vui lòng báo cho chúng tôi biết. | Bescheid | Antwort Bescheid; Nachricht geben | Bescheid geben.
___ des Regens blieben wir zu Hause. | Vì mưa chúng tôi ở nhà. | Wegen | Trotz; Während | wegen = do.
___ des Regens gingen wir spazieren. | Mặc dù mưa chúng tôi vẫn đi dạo. | Trotz | Wegen; Bei | trotz = mặc dù.
Das neue Gesetz tritt am 1. Januar in ___ . | Luật mới có hiệu lực từ 1/1. | Kraft | Wirkung; Geltung tritt | in Kraft treten.
Die ___ ist nur online möglich. | Việc đăng ký chỉ có thể online. | Anmeldung | Abfahrt; Ankunft | die Anmeldung.
Die ___ des Zuges ist um 8 Uhr. | Tàu khởi hành lúc 8 giờ. | Abfahrt | Ankunft; Anmeldung | die Abfahrt.
Ich habe einen ___ auf Wohnbeihilfe gestellt. | Tôi đã nộp đơn xin trợ cấp nhà ở. | Antrag | Bescheid; Kündigung | einen Antrag stellen.
Wir stehen Ihnen gern zur ___ . | Chúng tôi sẵn sàng phục vụ. | Verfügung | Hilfe; Seite stehen | zur Verfügung stehen.
Bitte zahlen Sie ___ einer Woche. | Vui lòng thanh toán trong vòng một tuần. | innerhalb | während; trotz | innerhalb + Genitiv.

# medium
Weil die Nachfrage groß ist → ___ der großen Nachfrage | Biến thành cụm danh từ: | Wegen | Trotz; Bei | weil → wegen.
Obwohl er krank war → ___ seiner Krankheit | Biến thành cụm danh từ: | Trotz | Wegen; Nach | obwohl → trotz.
Bevor wir abfahren → ___ der Abfahrt | Biến thành cụm danh từ: | Vor | Nach; Bei | bevor → vor.
Nachdem sie angekommen war → ___ ihrer Ankunft | Biến thành cụm danh từ: | Nach | Vor; Bei | nachdem → nach.
Wenn es regnet → ___ Regen | Biến thành cụm danh từ: | Bei | Wegen; Trotz | wenn → bei.
Bitte nehmen Sie ___ auf die Nachbarn. | Xin hãy để ý đến hàng xóm. | Rücksicht | Bescheid; Kenntnis | Rücksicht nehmen auf.
Diese Wohnung kommt für uns nicht in ___ . | Căn hộ này không nằm trong lựa chọn của chúng tôi. | Frage | Betracht kommen; Wahl | in Frage kommen.
___ der Öffnungszeiten ist das Telefon besetzt. | Trong giờ mở cửa điện thoại luôn bận. | Während | Wegen; Innerhalb von | während + Genitiv.
___ der hohen Kosten mussten wir die Preise erhöhen. | Do chi phí cao chúng tôi phải tăng giá. | Aufgrund | Trotz; Während | aufgrund = do.
Die ___ des Mietvertrags muss schriftlich erfolgen. | Việc chấm dứt hợp đồng thuê phải bằng văn bản. | Kündigung | Anmeldung; Bezahlung | die Kündigung.

# hard
Welcher Satz ist richtig? | Chọn câu đúng. | Wegen des schlechten Wetters wurde das Fest abgesagt. | Wegen das schlechte Wetter wurde das Fest abgesagt.; Wegen dem schlechten Wetter wurde abgesagt das Fest. | wegen + Genitiv (văn viết).
Welcher Satz ist richtig? | Chọn câu đúng. | Trotz der hohen Miete ist der Standort ideal. | Trotz die hohe Miete ist der Standort ideal.; Trotz der hohen Miete der Standort ist ideal. | trotz + Genitiv; động từ vị trí 2.
Nominalisierung: „Wir bitten Sie, pünktlich zu zahlen.“ | Danh từ hóa: | Wir bitten um pünktliche Bezahlung. | Wir bitten um pünktlich zahlen.; Wir bitten um die Pünktlichkeit Zahlung. | zahlen → die Bezahlung.
Welche Verbindung ist richtig? | Cụm nào đúng? | eine Frage stellen | eine Frage machen; eine Frage geben | eine Frage stellen.
Welche Verbindung ist richtig? | Cụm nào đúng? | Kritik üben | Kritik machen; Kritik treffen | Kritik üben = phê bình.
Welcher Satz ist richtig? | Chọn câu đúng. | Bei Fragen stehen wir Ihnen gern zur Verfügung. | Bei Fragen stehen wir Sie gern zur Verfügung.; Bei Fragen stehen wir Ihnen gern zu Verfügung. | Dativ Ihnen; zur Verfügung.
Welcher Satz ist richtig? | Chọn câu đúng. | Innerhalb der nächsten zwei Wochen erhalten Sie eine Antwort. | Innerhalb die nächsten zwei Wochen erhalten Sie eine Antwort.; Innerhalb der nächsten zwei Wochen Sie erhalten eine Antwort. | innerhalb + Genitiv; vị trí 2.
„Nehmen Sie Bezug auf unser Gespräch“ bedeutet: | Câu này nghĩa là: | Beziehen Sie sich auf das Gespräch. | Vergessen Sie das Gespräch.; Beenden Sie das Gespräch. | Bezug nehmen auf = đề cập đến.
Welcher Satz ist richtig? | Chọn câu đúng. | Das Rauchen ist im ganzen Gebäude verboten. | Rauchen ist im ganzen Gebäude verboten werden.; Das rauchen ist im ganzen Gebäude verboten. | Nguyên mẫu danh từ hóa viết hoa: das Rauchen.
Welcher Satz ist richtig? | Chọn câu đúng. | Nach Eingang der Zahlung wird die Ware verschickt. | Nach dem Eingang die Zahlung wird die Ware verschickt.; Nach Eingang der Zahlung die Ware wird verschickt. | Văn bản thương mại: nach Eingang + Genitiv.

# listen
Wegen der hohen Nachfrage bitten wir um vorherige Terminvereinbarung. | Warum soll man einen Termin vereinbaren? | Vì sao phải đặt lịch? | weil viele Kunden kommen | weil der Salon schließt; weil es billiger ist | hohe Nachfrage. | Do nhu cầu cao, xin đặt lịch trước.
Bitte geben Sie uns bis Freitag Bescheid, ob Sie kommen. | Bis wann soll man Bescheid geben? | Báo trước khi nào? | bis Freitag | bis Montag; heute | bis Freitag. | Vui lòng báo trước thứ Sáu là có đến không.
Die neue Regelung tritt am ersten März in Kraft. | Ab wann gilt die Regelung? | Quy định có hiệu lực khi nào? | ab 1. März | ab 1. Mai; sofort | in Kraft = có hiệu lực. | Quy định mới có hiệu lực từ 1/3.
Trotz der Baustelle bleibt unser Salon geöffnet. | Ist der Salon geöffnet? | Tiệm có mở cửa không? | ja | nein; nur vormittags | bleibt … geöffnet. | Dù có công trình, tiệm vẫn mở cửa.
Nach reiflicher Überlegung haben wir eine Entscheidung getroffen. | Was ist passiert? | Chuyện gì đã xảy ra? | Sie haben entschieden. | Sie haben gekündigt.; Sie haben gefragt. | Entscheidung getroffen. | Sau khi cân nhắc kỹ, chúng tôi đã quyết định.
Die Zahlung muss innerhalb von vierzehn Tagen erfolgen. | Wie lange hat man Zeit zum Zahlen? | Có bao lâu để thanh toán? | 14 Tage | 4 Tage; 40 Tage | vierzehn Tagen. | Phải thanh toán trong vòng 14 ngày.

# table: Từ mệnh đề sang cụm danh từ
Nebensatz | Nominalstil | Ví dụ
weil … | wegen + Gen. | wegen des Regens
obwohl … | trotz + Gen. | trotz der Kälte
wenn … | bei + Dat. | bei Regen
bevor … | vor + Dat. | vor der Abfahrt
nachdem … | nach + Dat. | nach der Ankunft
während … | während + Gen. | während der Arbeit

# dialog: Gọi đến cơ quan Áo
Lan: Grüß Gott, ich möchte einen Antrag auf Betriebsanlagengenehmigung stellen. | Xin chào, tôi muốn nộp đơn xin giấy phép cơ sở kinh doanh.
Beamtin: Gern. Haben Sie die Unterlagen schon zur Verfügung? | Vâng. Chị đã có sẵn giấy tờ chưa?
Lan: Fast alle. Wegen eines Fehlers im Plan fehlt noch eine Unterschrift. | Gần đủ. Do lỗi trong bản vẽ nên còn thiếu một chữ ký.
Beamtin: Kein Problem. Geben Sie uns Bescheid, sobald alles da ist. | Không sao. Có đủ thì báo chúng tôi.
Lan: Wie lange dauert die Bearbeitung? | Xử lý mất bao lâu?
Beamtin: Innerhalb von sechs Wochen erhalten Sie eine Entscheidung. | Trong vòng sáu tuần chị nhận được quyết định.

# read: Kundeninformation
Liebe Kundinnen und Kunden! Aufgrund der stark gestiegenen Energiekosten sehen wir uns leider gezwungen, unsere Preise ab 1. Februar anzupassen. Trotz dieser Erhöhung bleiben unsere Preise unter dem regionalen Durchschnitt. Während der Umbauarbeiten im Jänner ist der Salon nur vormittags geöffnet. Bei Fragen stehen wir Ihnen gern zur Verfügung.
# readvi
Kính gửi quý khách! Do chi phí năng lượng tăng mạnh, chúng tôi buộc phải điều chỉnh giá từ 1/2. Dù tăng, giá của chúng tôi vẫn thấp hơn mức trung bình trong vùng. Trong thời gian sửa chữa vào tháng Một, tiệm chỉ mở buổi sáng. Có câu hỏi gì, chúng tôi luôn sẵn lòng hỗ trợ.
# rq
Warum steigen die Preise? | Vì sao giá tăng? | wegen höherer Energiekosten | wegen neuer Mitarbeiter; wegen der Miete | „Aufgrund der … Energiekosten“.
Ab wann gelten die neuen Preise? | Giá mới áp dụng từ khi nào? | ab 1. Februar | ab 1. Jänner; sofort | „ab 1. Februar“.
Was bedeutet „Jänner“? | „Jänner“ (tiếng Áo) là? | Januar | Juni; Juli | Người Áo nói Jänner thay cho Januar.
Wann ist im Jänner geöffnet? | Tháng Một mở cửa lúc nào? | nur vormittags | nur nachmittags; gar nicht | „nur vormittags geöffnet“.
`)

const passivPlus = adultLesson({
  id: 'deb2-passiv', cefr: 'B2', lang: 'de', icon: '⚙️', title: { cs: 'Passiv für Fortgeschrittene und Passiv-Ersatz', vi: 'Bị động nâng cao và các cách thay thế bị động' },
  theory: [
    { cs: 'Der Antrag muss bis Montag eingereicht werden.', vi: 'Bị động với động từ khuyết thiếu (ôn lại): Partizip II + werden ở cuối.' },
    { cs: 'Der Salon ist geöffnet. ≠ Der Salon wird geöffnet.', vi: 'Zustandspassiv (sein + Partizip) = trạng thái đã có; Vorgangspassiv (werden + Partizip) = hành động đang diễn ra.' },
    { cs: 'Das lässt sich leicht reparieren. · Das ist leicht zu reparieren.', vi: 'Thay bị động: sich lassen + nguyên mẫu; sein + zu + nguyên mẫu (= có thể / phải được làm).' },
    { cs: 'Die Formulare sind bis Freitag abzugeben.', vi: '„sein + zu“ trong quy định = phải: Die Gebühr ist sofort zu bezahlen (phí phải trả ngay).' },
    { cs: 'waschbar · lesbar · machbar', vi: 'Tính từ -bar = có thể được làm: waschbar (giặt được), machbar (khả thi).' },
  ],
  phrases: [
    { cs: 'Das Problem lässt sich schnell lösen.', vi: 'Vấn đề này giải quyết nhanh được.' },
    { cs: 'Die Rechnung ist innerhalb von 14 Tagen zu bezahlen.', vi: 'Hóa đơn phải thanh toán trong 14 ngày.' },
    { cs: 'Der Termin kann leider nicht verschoben werden.', vi: 'Tiếc là lịch hẹn không thể dời.' },
    { cs: 'Ist das machbar?', vi: 'Việc đó có khả thi không?' },
  ],
  remember: { cs: 'sich lassen + Infinitiv · sein + zu + Infinitiv · -bar', vi: 'Das ist zu machen = Das kann/muss gemacht werden.' },
  tip: 'Khi đọc hợp đồng, thông báo bằng tiếng Đức, gạch chân „ist … zu“ – thường là nghĩa vụ của bạn.',
  mistakes: ['„Das lässt sich reparieren werden“ → đúng: „Das lässt sich reparieren“.', '„Der Brief ist zu schreiben worden“ → đúng: „ist zu schreiben“ hoặc „muss geschrieben werden“.'],
}, `
# words
einreichen | nộp (hồ sơ)
abgeben | nộp / giao
ausfüllen | điền (mẫu đơn) | 📝
die Gebühr | lệ phí | 💶
das Formular | mẫu đơn
die Frist | thời hạn | ⏳
lösen | giải quyết
sich lassen | có thể được
machbar | khả thi
waschbar | giặt được
erreichbar | liên lạc được / đến được
vermeiden | tránh
genehmigen | phê duyệt | ✅
ablehnen | từ chối
prüfen | kiểm tra
beachten | lưu ý / tuân thủ
die Vorschrift (B2) | quy định (pháp lý)
die Behörde | cơ quan nhà nước | 🏛️
die Unterschrift | chữ ký | ✍️
der Nachweis | giấy chứng minh

# easy
Der Antrag muss bis Montag ___ werden. | Đơn phải được nộp trước thứ Hai. | eingereicht | einreichen; reichte ein | Partizip + werden.
Das Problem ___ sich leicht lösen. | Vấn đề có thể giải quyết dễ dàng. | lässt | lasst; ist | sich lassen + nguyên mẫu.
Die Gebühr ist sofort zu ___ . | Lệ phí phải trả ngay. | bezahlen | bezahlt; bezahlen werden | sein + zu + nguyên mẫu.
Die Jacke ist ___ . Man kann sie waschen. | Áo khoác giặt được. | waschbar | machbar; lesbar | -bar = có thể.
Ist das bis Freitag ___ ? | Việc đó có kịp trước thứ Sáu không? | machbar | waschbar; erreichbar | machbar = khả thi.
Bitte füllen Sie das ___ aus. | Vui lòng điền mẫu đơn. | Formular | Gebühr; Frist | das Formular.
Die ___ endet am 31. März. | Thời hạn kết thúc ngày 31/3. | Frist | Gebühr; Behörde | die Frist.
Der Antrag wurde leider ___ . | Đơn đã bị từ chối. | abgelehnt | ablehnt; geablehnt | ab-ge-lehnt.
Der Antrag wurde ___ . 👍 | Đơn đã được duyệt. | genehmigt | gegenehmigt; genehmigen | ge- ở đầu là gốc, không thêm ge.
Hier fehlt noch Ihre ___ . | Còn thiếu chữ ký của anh/chị. | Unterschrift | Formular; Gebühr | die Unterschrift.

# medium
Der Salon ___ geöffnet. (trạng thái: đang mở) | Tiệm đang mở cửa. | ist | wird; wurde | Zustand → sein.
Der Salon ___ um 9 Uhr geöffnet. (hành động mở) | Tiệm được mở lúc 9 giờ. | wird | ist; hat | Vorgang → werden.
Die Formulare sind bis Freitag ___ . | Mẫu đơn phải nộp trước thứ Sáu. | abzugeben | abgegeben; zu abgeben | ab-zu-geben.
Das ___ sich nicht vermeiden. | Điều đó không tránh được. | lässt | ist; wird | sich lassen.
Sie ist telefonisch nicht ___ . | Không liên lạc được với cô ấy qua điện thoại. | erreichbar | erreicht; machbar | erreichbar = liên lạc được.
Die Unterlagen müssen von der Behörde ___ werden. | Giấy tờ phải được cơ quan kiểm tra. | geprüft | prüfen; prüft | Partizip + werden.
Diese Vorschriften sind unbedingt zu ___ . | Các quy định này nhất định phải tuân thủ. | beachten | beachtet; beachtend | sein + zu + nguyên mẫu.
Der Termin kann leider nicht ___ werden. | Lịch không thể dời. | verschoben | verschieben; geschoben ver | verschieben → verschoben.
Ein ___ über das Einkommen ist beizulegen. | Phải đính kèm giấy chứng minh thu nhập. | Nachweis | Formular; Antrag Nachweis | der Nachweis.
Das Gerät ___ sich einfach bedienen. | Máy dễ sử dụng. | lässt | ist; wird | sich lassen + nguyên mẫu.

# hard
Welcher Satz ist richtig? | Chọn câu đúng. | Das Formular ist vollständig auszufüllen. | Das Formular ist vollständig auszufüllt.; Das Formular ist vollständig zu ausfüllen. | aus-zu-füllen.
Welcher Satz bedeutet dasselbe wie „Das kann man leicht reparieren“? | Câu nào cùng nghĩa? | Das lässt sich leicht reparieren. | Das lässt leicht reparieren.; Das ist leicht repariert worden. | sich lassen = có thể được.
„Die Miete ist am Monatsanfang zu zahlen“ bedeutet: | Câu này nghĩa là: | Die Miete muss am Monatsanfang bezahlt werden. | Die Miete ist schon bezahlt.; Man kann die Miete zahlen, wenn man will. | sein + zu = phải.
Welcher Satz ist richtig? | Chọn câu đúng. | Die Rechnung hätte schon letzte Woche bezahlt werden müssen. | Die Rechnung hätte schon letzte Woche bezahlt müssen werden.; Die Rechnung hat schon letzte Woche bezahlt werden gemusst. | Konj. II quá khứ + Passiv + Modalverb.
Welcher Satz ist richtig? | Chọn câu đúng. | Die Tür ist abgeschlossen, du kannst nicht rein. | Die Tür wird abgeschlossen, du kannst nicht rein.; Die Tür ist abschließen, du kannst nicht rein. | Trạng thái → ist abgeschlossen.
Welcher Satz ist richtig? | Chọn câu đúng. | Diese Aufgabe ist nicht in einem Tag zu schaffen. | Diese Aufgabe ist nicht in einem Tag geschafft zu.; Diese Aufgabe lässt nicht in einem Tag schaffen. | sein + zu + nguyên mẫu.
Welches Wort passt? „Der Text ist kaum ___.“ (đọc được) | Từ nào đúng? | lesbar | lesend; gelesen bar | -bar = có thể đọc.
Welcher Satz ist richtig? | Chọn câu đúng. | Der Antrag muss von beiden Partnern unterschrieben werden. | Der Antrag muss von beide Partner unterschrieben werden.; Der Antrag muss von beiden Partnern unterschreiben werden. | von + Dativ Plural; Partizip.
„Es wird gebeten, nicht zu rauchen“ ist … | Câu này là … | ein höfliches Verbot | eine Einladung; eine Frage | Bị động không chủ ngữ = cấm lịch sự.
Welcher Satz ist richtig? | Chọn câu đúng. | Bei der Behörde wird nur mit Termin gearbeitet. | Bei der Behörde ist nur mit Termin gearbeitet worden wird.; Bei der Behörde wird nur mit Termin arbeiten. | Bị động không chủ ngữ: wird gearbeitet.

# listen
Der Antrag muss bis Ende März bei der Behörde eingereicht werden. | Bis wann muss der Antrag eingereicht werden? | Nộp đơn trước khi nào? | bis Ende März | bis Anfang März; bis Ende Mai | bis Ende März. | Đơn phải nộp cho cơ quan trước cuối tháng Ba.
Das Problem lässt sich leider nicht so schnell lösen. | Kann man das Problem schnell lösen? | Có giải quyết nhanh được không? | nein | ja; schon gelöst | lässt sich nicht … lösen. | Tiếc là vấn đề không giải quyết nhanh được.
Die Gebühr ist bei Abgabe des Formulars zu bezahlen. | Wann zahlt man die Gebühr? | Khi nào trả phí? | bei Abgabe des Formulars | nach der Genehmigung; nie | ist … zu bezahlen. | Lệ phí phải trả khi nộp mẫu đơn.
Ihr Antrag wurde genehmigt. Die Bestätigung kommt per Post. | Wie kommt die Bestätigung? | Giấy xác nhận đến bằng gì? | per Post | per E-Mail; persönlich | per Post. | Đơn của anh/chị đã được duyệt. Giấy xác nhận gửi qua bưu điện.
Der Salon ist ab heute wieder geöffnet. | Ist der Salon offen? | Tiệm có mở không? | ja, ab heute | nein; ab morgen | ist … geöffnet. | Từ hôm nay tiệm mở cửa trở lại.
Hier fehlt noch die Unterschrift Ihres Mannes. | Was fehlt? | Còn thiếu gì? | die Unterschrift des Mannes | ein Foto; die Gebühr | Unterschrift Ihres Mannes. | Còn thiếu chữ ký của chồng chị.

# table: Cách diễn đạt bị động
Form | Bedeutung | Beispiel
werden + Partizip II | hành động | Die Tür wird geschlossen.
sein + Partizip II | trạng thái | Die Tür ist geschlossen.
sich lassen + Inf. | có thể được | Das lässt sich lösen.
sein + zu + Inf. | phải / có thể | Das ist bis Freitag zu erledigen.
Adjektiv + -bar | có thể | waschbar, machbar

# dialog: Ở Gewerbeamt (phòng đăng ký kinh doanh, Áo)
Lan: Ich möchte ein Gewerbe anmelden. Welche Unterlagen sind mitzubringen? | Tôi muốn đăng ký kinh doanh. Cần mang theo giấy tờ gì?
Beamter: Der Reisepass, ein Meldezettel und der Nachweis Ihrer Qualifikation sind vorzulegen. | Cần xuất trình hộ chiếu, giấy đăng ký cư trú và chứng nhận tay nghề.
Lan: Lässt sich das auch online erledigen? | Có làm online được không?
Beamter: Ja, mit Handy-Signatur ist das möglich. | Có, nếu có chữ ký số trên điện thoại.
Lan: Und bis wann ist die Gebühr zu bezahlen? | Lệ phí phải trả trước khi nào?
Beamter: Innerhalb von zwei Wochen nach der Anmeldung. | Trong vòng hai tuần sau khi đăng ký.

# read: Hausordnung
In der gesamten Wohnanlage ist das Rauchen untersagt. Müll ist zu trennen und in die dafür vorgesehenen Behälter zu werfen. Zwischen 22 und 6 Uhr ist Ruhe zu halten. Fahrräder dürfen nicht im Stiegenhaus abgestellt werden. Schäden sind der Hausverwaltung umgehend zu melden.
# readvi
Toàn khu nhà cấm hút thuốc. Rác phải phân loại và bỏ vào thùng quy định. Từ 22 giờ đến 6 giờ phải giữ yên tĩnh. Không được để xe đạp ở cầu thang. Hư hỏng phải báo ngay cho ban quản lý.
# rq
Was ist mit dem Müll zu tun? | Rác phải làm thế nào? | trennen | verbrennen; auf die Straße stellen | „Müll ist zu trennen“.
Wann ist Ruhe zu halten? | Khi nào phải giữ yên tĩnh? | von 22 bis 6 Uhr | von 20 bis 8 Uhr; nur am Sonntag | „Zwischen 22 und 6 Uhr“.
Wo darf man Fahrräder nicht abstellen? | Không được để xe đạp ở đâu? | im Stiegenhaus | im Hof; im Keller | Stiegenhaus (Áo) = cầu thang.
Wem sind Schäden zu melden? | Hư hỏng báo cho ai? | der Hausverwaltung | der Polizei; den Nachbarn | „der Hausverwaltung … zu melden“.
`)

const beruf = adultLesson({
  id: 'deb2-beruf', cefr: 'B2', lang: 'de', icon: '💼', title: { cs: 'Beruf und Selbstständigkeit – Besprechung, Verhandlung', vi: 'Tiếng Đức công việc – họp, đàm phán, tự kinh doanh' },
  theory: [
    { cs: 'Ich möchte mit … beginnen. · Kommen wir zum nächsten Punkt. · Zusammenfassend lässt sich sagen …', vi: 'Dẫn dắt cuộc họp / thuyết trình: mở đầu, chuyển ý, tóm tắt.' },
    { cs: 'Da haben Sie recht, aber … · Da bin ich anderer Meinung.', vi: 'Phản đối lịch sự: thừa nhận ý người kia trước rồi mới „aber“.' },
    { cs: 'Wären Sie bereit, … ? · Was halten Sie davon, wenn …?', vi: 'Đàm phán mềm mỏng bằng Konjunktiv II: Wären Sie bereit, den Preis zu senken?' },
    { cs: 'unter der Bedingung, dass … · vorausgesetzt, dass …', vi: 'Điều kiện: vorausgesetzt, dass … (miễn là), unter der Bedingung, dass …' },
    { cs: 'der Umsatz · der Gewinn · die Steuer · die Sozialversicherung (SVS)', vi: 'Từ vựng tự kinh doanh ở Áo: Umsatz (doanh thu), Gewinn (lãi), Einkommensteuer, SVS (bảo hiểm xã hội cho người tự kinh doanh), WKO (Phòng Thương mại).' },
  ],
  phrases: [
    { cs: 'Danke, dass Sie alle gekommen sind. Fangen wir an.', vi: 'Cảm ơn mọi người đã đến. Chúng ta bắt đầu.' },
    { cs: 'Könnten Sie das bitte genauer erklären?', vi: 'Anh có thể giải thích rõ hơn không?' },
    { cs: 'Wir könnten Ihnen 5 % Rabatt anbieten, vorausgesetzt, dass Sie monatlich bestellen.', vi: 'Chúng tôi có thể giảm 5 %, miễn là anh đặt hàng hằng tháng.' },
    { cs: 'Das liegt leider außerhalb unseres Budgets.', vi: 'Tiếc là điều đó vượt ngân sách của chúng tôi.' },
    { cs: 'Halten wir das bitte schriftlich fest.', vi: 'Hãy ghi lại điều này bằng văn bản.' },
  ],
  remember: { cs: 'Da haben Sie recht, aber … · vorausgesetzt, dass … · Zusammenfassend …', vi: 'Ba cụm „vàng“ cho họp và đàm phán.' },
  tip: 'Trước cuộc họp viết sẵn 3 câu mở đầu, 2 câu phản đối lịch sự và 1 câu chốt bằng tiếng Đức.',
  mistakes: ['„Ich bin einverstanden mit Ihnen“ → tự nhiên hơn: „Ich bin mit Ihnen einverstanden“ / „Da stimme ich Ihnen zu“.', '„Wir müssen über den Preis diskutieren über“ → „Wir müssen über den Preis sprechen“.', 'Nói thẳng „Nein!“ → „Das wird leider nicht möglich sein“.'],
}, `
# words
die Tagesordnung | chương trình họp | 📋
die Besprechung | cuộc họp
verhandeln | đàm phán | 🤝
der Vertrag | hợp đồng | 📃
die Frist (Projekt) | hạn chót dự án | ⏰
das Budget | ngân sách
der Gewinn | lợi nhuận | 📈
der Verlust | thua lỗ | 📉
der Umsatz | doanh thu
der Vorschlag | đề xuất
der Kompromiss | thỏa hiệp
zustimmen | đồng ý
widersprechen | phản đối
erläutern | giải thích chi tiết
zusammenfassen | tóm tắt
langfristig | dài hạn
die Bedingungen | điều khoản / điều kiện
das Angebot (Preis) | báo giá
die Investition | khoản đầu tư | 💼
die Steuer | thuế

# easy
Kommen wir zum ersten Punkt der ___ . | Sang mục đầu tiên trong chương trình họp. | Tagesordnung | Besprechung Ordnung; Budget | die Tagesordnung.
Da ___ ich Ihnen völlig zu. | Tôi hoàn toàn đồng ý với anh. | stimme | bin; gebe | zustimmen → stimme … zu.
Bitte unterschreiben Sie den ___ . | Vui lòng ký hợp đồng. | Vertrag | Vorschlag; Umsatz | der Vertrag.
Wir haben letztes Jahr 20.000 € ___ gemacht. | Năm ngoái lãi 20.000 €. | Gewinn | Verlust; Budget | Gewinn machen.
Können Sie uns ein ___ für 100 Flaschen schicken? | Gửi báo giá 100 chai được không? | Angebot | Vertrag; Gewinn | das Angebot.
Unser ___ ist begrenzt. | Ngân sách có hạn. | Budget | Gewinn; Umsatz | das Budget.
Beide Seiten haben nachgegeben. Das war ein ___ . | Hai bên nhượng bộ. Đó là thỏa hiệp. | Kompromiss | Vertrag; Vorschlag Kompromiss | der Kompromiss.
Könnten Sie das genauer ___ ? | Anh giải thích rõ hơn được không? | erläutern | zusammenfassen; widersprechen | erläutern = giải thích chi tiết.
___ lässt sich sagen, dass wir mehr Personal brauchen. | Tóm lại, chúng ta cần thêm nhân viên. | Zusammenfassend | Zusammen; Schließlich zusammen | Zusammenfassend lässt sich sagen …
Als Selbstständige zahle ich ___ und Sozialversicherung. | Là người tự kinh doanh, tôi đóng thuế và bảo hiểm xã hội. | Steuern | Gewinn; Umsatz | die Steuer → Steuern.

# medium
Da haben Sie ___ , aber der Preis ist zu hoch. | Anh nói đúng, nhưng giá quá cao. | recht | richtig; Wahrheit | recht haben.
Das liegt leider ___ unseres Budgets. | Tiếc là vượt ngân sách của chúng tôi. | außerhalb | innerhalb; trotz | außerhalb + Genitiv.
Wir geben Rabatt, ___ , dass Sie im Voraus zahlen. | Chúng tôi giảm giá, miễn là anh trả trước. | vorausgesetzt | unter; obwohl | vorausgesetzt, dass …
Kommen wir ___ nächsten Punkt. | Sang mục tiếp theo. | zum | zu dem nächsten zum; auf den | zu + dem = zum.
___ Sie bereit, den Preis zu senken? | Anh có sẵn lòng giảm giá không? | Wären | Sind Sie; Würden | Wären Sie bereit …? (lịch sự).
Was halten Sie ___ , wenn wir einen Vertrag über zwei Jahre machen? | Anh nghĩ sao nếu ký hợp đồng hai năm? | davon | darüber; dafür | Was halten Sie davon …?
Unser ___ ist dieses Jahr um 15 % gestiegen. | Doanh thu năm nay tăng 15 %. | Umsatz | Verlust; Budget | der Umsatz.
Ich muss Ihnen leider ___ . | Tiếc là tôi phải phản đối ý anh. | widersprechen | zustimmen; verhandeln | widersprechen + Dativ.
Halten wir das bitte schriftlich ___ . | Hãy ghi lại bằng văn bản. | fest | auf; an | festhalten = ghi lại.
Wir suchen eine ___ Partnerschaft. | Chúng tôi tìm quan hệ đối tác dài hạn. | langfristige | langfristig; langfristigen | die Partnerschaft → eine langfristige.

# hard
Welche Antwort ist am diplomatischsten? | Câu đáp ngoại giao nhất: | Ich verstehe Ihren Standpunkt, allerdings sind in unserem Preis Schulungen enthalten. | Ihre Idee ist Unsinn.; Nein. Der Preis bleibt. | Thừa nhận + allerdings.
Welcher Satz ist richtig? | Chọn câu đúng. | Wir haben ausführlich über den Vorschlag gesprochen. | Wir haben ausführlich den Vorschlag über gesprochen.; Wir haben ausführlich über dem Vorschlag gesprochen. | sprechen über + Akkusativ.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich schlage vor, die Entscheidung zu vertagen. | Ich schlage vor, die Entscheidung vertagen.; Ich vorschlage, die Entscheidung zu vertagen. | vorschlagen + zu + nguyên mẫu.
Ein Lieferant bietet 3 % Rabatt. Sie möchten 5 %. Sie sagen: | NCC giảm 3 %, bạn muốn 5 %: | Wären 5 % möglich, wenn wir einen Zweijahresvertrag unterschreiben? | 3 % ist ein Witz.; 5 % oder tschüs! | Đề xuất có điều kiện, lịch sự.
Welcher Satz ist richtig? | Chọn câu đúng. | Der Vertrag wird unter der Bedingung unterzeichnet, dass der Preis fix bleibt. | Der Vertrag wird unter der Bedingung unterzeichnet, dass der Preis bleibt fix.; Der Vertrag unterzeichnet unter Bedingung, dass Preis fix. | dass + động từ cuối.
„Wir sind auf einer Wellenlänge“ bedeutet: | Thành ngữ này nghĩa là: | Wir verstehen uns gut. | Wir hören Radio.; Wir arbeiten im selben Büro. | auf einer Wellenlänge = hợp ý.
Welcher Satz ist richtig? | Chọn câu đúng. | Es wäre sinnvoll, das Budget zu überprüfen. | Es wäre sinnvoll, das Budget überprüfen.; Es wäre sinnvoll, dass Budget zu überprüfen. | Es wäre sinnvoll, … zu + nguyên mẫu.
Welcher Satz ist richtig? | Chọn câu đúng. | Könnten wir einen Folgetermin vereinbaren? | Könnten wir einen Folgetermin vereinbart?; Könnten wir vereinbaren einen Folgetermin? | Modalverb + nguyên mẫu cuối.
Welcher Satz fasst gut zusammen? | Câu tóm tắt tốt nhất: | Zusammenfassend haben wir uns auf Preis und Liefertermin geeinigt. | Am Ende fertig.; Summe: Preis okay. | Zusammenfassend …
Was ist die WKO in Österreich? | WKO ở Áo là gì? | die Wirtschaftskammer | das Finanzamt; die Krankenkasse | WKO = Wirtschaftskammer Österreich (Phòng Thương mại).

# listen
Zusammenfassend haben wir uns auf den Preis geeinigt, aber noch nicht auf die Liefertermine. | Was ist noch offen? | Điều gì chưa thống nhất? | die Liefertermine | der Preis; die Vertragsdauer | noch nicht auf die Liefertermine. | Tóm lại đã thống nhất giá nhưng chưa thống nhất ngày giao.
Wir liefern kostenlos, vorausgesetzt, dass Sie mindestens zwanzig Kartons bestellen. | Was ist die Bedingung? | Điều kiện là gì? | mindestens 20 Kartons | Barzahlung; ein Zweijahresvertrag | vorausgesetzt … zwanzig Kartons. | Chúng tôi giao miễn phí nếu anh đặt ít nhất 20 thùng.
Da haben Sie recht, aber unser Budget für dieses Jahr steht fest. | Warum kann man nicht zustimmen? | Vì sao không đồng ý được? | Das Budget ist fix. | Das Produkt gefällt nicht.; Die Frist ist vorbei. | Budget … steht fest. | Anh nói đúng, nhưng ngân sách năm nay đã cố định.
Unser Umsatz ist um zwölf Prozent gestiegen, der Gewinn ist leicht gesunken. | Was ist mit dem Gewinn passiert? | Lợi nhuận thế nào? | Er ist leicht gesunken. | Er ist um 12 % gestiegen.; Er ist gleich geblieben. | Gewinn … gesunken. | Doanh thu tăng 12 %, lợi nhuận giảm nhẹ.
Könnten Sie uns bis Donnerstag ein schriftliches Angebot schicken? | Was braucht man bis Donnerstag? | Cần gì trước thứ Năm? | ein schriftliches Angebot | einen Vertrag; die Lieferung | Angebot bis Donnerstag. | Anh gửi báo giá bằng văn bản trước thứ Năm được không?
Kommen wir zum nächsten Punkt: Werbung für den neuen Salon. | Was ist das nächste Thema? | Chủ đề tiếp theo? | Werbung für den neuen Salon | Schulung; Preise | nächster Punkt: Werbung. | Sang mục tiếp: quảng cáo cho tiệm mới.

# table: Cụm từ trong cuộc họp
Zweck | Redemittel
Beginn | Fangen wir an. / Ziel der heutigen Besprechung ist …
Meinung | Meiner Meinung nach … / Ich würde vorschlagen …
höflicher Widerspruch | Da haben Sie recht, aber … / Da bin ich anderer Meinung.
Bedingung | vorausgesetzt, dass … / unter der Bedingung, dass …
Zusammenfassung | Zusammenfassend … / Wir halten fest, dass …

# dialog: Đàm phán với nhà cung cấp
Lieferant: Unser Preis für die neue Farbserie liegt bei 12 € pro Tube. | Giá dòng màu mới là 12 € một tuýp.
Minh: Die Qualität ist zweifellos gut, aber das liegt über unserem Budget. | Chất lượng chắc chắn tốt, nhưng vượt ngân sách của chúng tôi.
Lieferant: An welche Menge denken Sie? | Anh dự định số lượng bao nhiêu?
Minh: Etwa 200 Tuben im Jahr. Wären Sie bereit, auf 10 € zu gehen? | Khoảng 200 tuýp một năm. Anh có sẵn lòng xuống 10 € không?
Lieferant: 10,50 € wären möglich, vorausgesetzt, dass Sie einen Jahresvertrag unterschreiben. | 10,50 € được, miễn là anh ký hợp đồng một năm.
Minh: Das klingt fair. Halten wir das schriftlich fest. | Nghe hợp lý. Hãy ghi lại bằng văn bản.

# read: Protokoll
Anwesend: Lan, Minh, Anna. Ziel der Besprechung war die Entscheidung über einen zweiten Salon in Rohrbach. Minh stellte das Budget vor: Die Investition würde rund 40.000 € betragen. Anna widersprach beim Zeitpunkt und schlug vor, bis zum Frühjahr zu warten. Nach längerer Diskussion wurde ein Kompromiss gefunden: Der Salon wird im März eröffnet, vorausgesetzt, dass die Bank den Kredit bis Jänner genehmigt. Nächste Besprechung: 15. Dezember.
# readvi
Có mặt: Lan, Minh, Anna. Mục đích họp là quyết định mở tiệm thứ hai ở Rohrbach. Minh trình bày ngân sách: vốn đầu tư khoảng 40.000 €. Anna không đồng ý thời điểm và đề nghị đợi đến mùa xuân. Sau thảo luận dài, đạt được thỏa hiệp: tiệm khai trương tháng Ba, miễn là ngân hàng duyệt khoản vay trước tháng Một. Họp lần sau: 15/12.
# rq
Was war das Ziel der Besprechung? | Mục đích họp? | Entscheidung über einen zweiten Salon | Anna einstellen; Preise ändern | „Entscheidung über einen zweiten Salon“.
Wie hoch wäre die Investition? | Vốn đầu tư bao nhiêu? | rund 40.000 € | rund 14.000 €; rund 4.000 € | „rund 40.000 €“.
Womit war Anna nicht einverstanden? | Anna không đồng ý điều gì? | mit dem Zeitpunkt | mit dem Standort; mit dem Budget | „widersprach beim Zeitpunkt“.
Was ist die Bedingung für März? | Điều kiện mở tháng Ba? | Die Bank genehmigt den Kredit bis Jänner. | Anna stimmt zu.; Ein neuer Lieferant wird gefunden. | „vorausgesetzt, dass die Bank …“.
`)

export const DE_B2 = [relativ, indirekt, nomen, passivPlus, beruf]
