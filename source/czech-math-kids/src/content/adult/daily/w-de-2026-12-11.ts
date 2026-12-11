// Từ mới tiếng Đức 2026-12-11 – bám Goethe-Wortliste A1/A2/B1, Zertifikat B2 và 12 lĩnh vực Integrationskurs (BAMF/ÖIF)
// Chuẩn mỗi từ: danh từ có mạo từ + số nhiều; động từ có ngôi er + Perfekt; 🇦🇹 = cách nói ở Áo; luôn có câu ví dụ.
import { words } from './_parse'

export default {
  A1: words(`
die Frage | câu hỏi | ❓ | die Fragen · eine Frage stellen = đặt câu hỏi | Darf ich Ihnen eine Frage stellen? | Tôi hỏi ông/bà một câu được không?
die Antwort | câu trả lời | 💬 | die Antworten | Ich warte noch auf eine Antwort vom Amt. | Tôi vẫn đang chờ câu trả lời của cơ quan.
das Wort | từ | 🔤 | die Wörter · die Worte = lời nói | Was bedeutet dieses Wort? | Từ này nghĩa là gì?
der Fehler | lỗi, chỗ sai | ❌ | die Fehler | Entschuldigung, das war mein Fehler. | Xin lỗi, đó là lỗi của tôi.
das Buch | quyển sách | 📖 | die Bücher | Das Buch für den Deutschkurs kostet 25 Euro. | Sách cho khóa tiếng Đức giá 25 euro.
das Glas | cái cốc (thủy tinh); thủy tinh | 🥛 | die Gläser | Möchten Sie ein Glas Wasser? | Ông/bà có muốn một cốc nước không?
die Tasse | tách, chén (uống) | ☕ | die Tassen · 🇦🇹 cốc to có quai: das Häferl | Möchten Sie eine Tasse Kaffee, während Sie warten? | Ông/bà có muốn một tách cà phê trong lúc chờ không?
der Teller | cái đĩa | 🍽️ | die Teller | Vorsicht, der Teller ist heiß! | Cẩn thận, cái đĩa nóng đấy!
der Löffel | cái thìa | 🥄 | die Löffel | Zur Suppe brauche ich einen Löffel. | Ăn canh tôi cần một cái thìa.
die Nase | cái mũi | 👃 | die Nasen · 🇦🇹 sổ mũi: Mir rinnt die Nase. (Đức: Meine Nase läuft.) | Meine Nase ist zu, ich bin erkältet. | Mũi tôi bị nghẹt, tôi bị cảm.
das Ohr | cái tai | 👂 | die Ohren | Soll ich die Haare über den Ohren kürzer schneiden? | Tôi cắt tóc phía trên tai ngắn hơn nhé?
das Gesicht | khuôn mặt | 🙂 | die Gesichter | Diese Creme ist nur für das Gesicht. | Kem này chỉ dùng cho mặt.
der Mantel | áo khoác dài, áo măng tô | 🧥 | die Mäntel | Darf ich Ihren Mantel nehmen? | Để tôi cất áo khoác giúp ông/bà nhé?
bringen | mang đến | 🤲 | er bringt · hat gebracht | Ich bringe Ihnen gleich einen Kaffee. | Tôi mang cà phê cho ông/bà ngay.
mieten | thuê (nhà, xe) | 🏠 | er mietet · hat gemietet | Wir haben die Wohnung für zwei Jahre gemietet. | Chúng tôi đã thuê căn hộ hai năm.
`),
  A2: words(`
die Bestätigung | giấy xác nhận | ✅ | die Bestätigungen | Für das Amt brauche ich eine Bestätigung vom Arbeitgeber. | Để nộp cơ quan, tôi cần giấy xác nhận của chủ lao động.
der Stempel | con dấu | 🔖 | die Stempel | Auf dem Formular fehlt noch ein Stempel. | Trên tờ đơn còn thiếu con dấu.
abheben | rút (tiền) | 🏧 | er hebt ab · hat abgehoben · động từ tách · 🇦🇹 máy rút tiền: der Bankomat | Ich hebe beim Bankomaten 100 Euro ab. | Tôi rút 100 euro ở máy ATM.
der Kassenzettel | phiếu tính tiền (in ở quầy) | 🧾 | die Kassenzettel · 🇦🇹 người Áo nói: der Kassabon (die Kassabons) | Bitte heben Sie den Kassenzettel für den Umtausch auf. | Xin giữ phiếu tính tiền để đổi hàng.
die Rettung | xe cấp cứu, đội cấp cứu | 🚑 | die Rettungen (nghĩa: sự cứu) · 🇦🇹 ở Áo gọi xe cấp cứu là „die Rettung“, số 144 · Đức: der Rettungswagen | Schnell, ruf die Rettung! | Nhanh lên, gọi cấp cứu đi!
der Notarzt | bác sĩ cấp cứu | 🩺 | die Notärzte · nữ: die Notärztin | Der Notarzt war nach zehn Minuten da. | Bác sĩ cấp cứu đến sau mười phút.
die Untersuchung | sự khám (bệnh), kiểm tra | 🔬 | die Untersuchungen | Zur Untersuchung müssen Sie nüchtern kommen. | Đi khám thì ông/bà phải nhịn ăn.
untersuchen | khám, kiểm tra | 🩻 | er untersucht · hat untersucht (không có ge-) | Der Arzt untersucht mein Knie. | Bác sĩ khám đầu gối cho tôi.
der Tropfen | giọt; thuốc nhỏ giọt | 💧 | die Tropfen | Nehmen Sie dreimal täglich zehn Tropfen. | Uống mười giọt, ngày ba lần.
die Tankstelle | cây xăng | ⛽ | die Tankstellen | Die nächste Tankstelle ist zwei Kilometer weit weg. | Cây xăng gần nhất cách đây hai cây số.
putzen | lau chùi, dọn sạch | 🧽 | er putzt · hat geputzt · Zähne putzen = đánh răng | Am Abend putzen wir den ganzen Salon. | Buổi tối chúng tôi lau dọn cả tiệm.
die Wäsche | đồ giặt; quần áo lót | 🧺 | không có số nhiều · Wäsche waschen = giặt đồ | Die Handtücher sind noch in der Wäsche. | Khăn tắm vẫn đang giặt.
die Wimper | lông mi | 👁️ | die Wimpern · thường dùng số nhiều | Möchten Sie die Wimpern färben lassen? | Chị có muốn nhuộm lông mi không?
die Augenbraue | lông mày | 🤨 | die Augenbrauen · thường dùng số nhiều | Soll ich die Augenbrauen zupfen? | Em nhổ lông mày cho chị nhé?
der Ansatz | chân tóc (phần mới mọc) | 🎨 | die Ansätze · den Ansatz nachfärben = nhuộm lại chân tóc | Nach sechs Wochen sieht man den Ansatz wieder. | Sau sáu tuần lại thấy chân tóc.
`),
  B1: words(`
der Urlaubsanspruch | số ngày phép được hưởng | 🏖️ | die Urlaubsansprüche | In Österreich haben Angestellte fünf Wochen Urlaubsanspruch. | Ở Áo người làm công được hưởng năm tuần nghỉ phép.
die Fortbildung | khóa bồi dưỡng nghề | 📚 | die Fortbildungen | Meine Kollegin macht eine Fortbildung für Gelnägel. | Đồng nghiệp tôi học khóa bồi dưỡng làm móng gel.
die Lastschrift | khoản trích nợ tự động (từ tài khoản) | 🏦 | die Lastschriften · 🇦🇹 trên giấy tờ Áo hay gặp: der Einziehungsauftrag | Die Miete wird per Lastschrift abgebucht. | Tiền thuê nhà được trừ tự động từ tài khoản.
die Nachhilfe | việc học kèm, học thêm | ✏️ | không có số nhiều | Meine Tochter bekommt Nachhilfe in Deutsch. | Con gái tôi được kèm thêm môn tiếng Đức.
die Ordination | phòng khám (bác sĩ) | 🏥 | die Ordinationen · 🇦🇹 từ của Áo · Đức: die Praxis | Die Ordination ist am Mittwochnachmittag geschlossen. | Phòng khám đóng cửa chiều thứ Tư.
der Befund | kết quả khám, xét nghiệm | 📋 | die Befunde | Den Befund bekommen Sie in einer Woche. | Một tuần nữa ông/bà nhận kết quả.
die Nebenwirkung | tác dụng phụ | ⚠️ | die Nebenwirkungen | Hat das Medikament Nebenwirkungen? | Thuốc này có tác dụng phụ không?
die Baustelle | công trường, chỗ đang thi công | 🚧 | die Baustellen | Wegen einer Baustelle ist die Straße gesperrt. | Đường bị chặn vì đang thi công.
die Ermäßigung | sự giảm giá (cho đối tượng ưu tiên) | 🏷️ | die Ermäßigungen | Für Schüler gibt es eine Ermäßigung. | Học sinh được giảm giá.
der Schimmel | nấm mốc | 🦠 | không có số nhiều (nghĩa này) | Im Bad ist Schimmel an der Wand. | Trong phòng tắm có mốc trên tường.
die Kopfhaut | da đầu | 💆 | thường không dùng số nhiều | Ihre Kopfhaut ist sehr trocken. | Da đầu của ông/bà rất khô.
die Schuppen | gàu | ❄️ | chỉ số nhiều (nghĩa gàu) · số ít die Schuppe = cái vảy | Dieses Shampoo hilft gegen Schuppen. | Dầu gội này trị gàu.
empfindlich | nhạy cảm (da) | 🌸 | empfindlicher · am empfindlichsten | Für empfindliche Haut nehmen wir eine milde Farbe. | Với da nhạy cảm, chúng tôi dùng thuốc nhuộm dịu nhẹ.
die Nagelhaut | da quanh móng | 💅 | die Nagelhäute · thường dùng số ít | Zuerst schiebe ich die Nagelhaut zurück. | Trước tiên tôi đẩy da quanh móng vào.
die Empfehlung | lời giới thiệu, lời khuyên | 👍 | die Empfehlungen · auf Empfehlung = nhờ người giới thiệu | Die meisten Kundinnen kommen auf Empfehlung. | Phần lớn khách đến nhờ người quen giới thiệu.
`),
  B2: words(`
der Dienstgeber | chủ lao động | 🧑‍💼 | die Dienstgeber · 🇦🇹 từ trên giấy tờ Áo · Đức: der Arbeitgeber | Der Dienstgeber muss mich vor Arbeitsbeginn anmelden. | Chủ lao động phải đăng ký bảo hiểm cho tôi trước ngày bắt đầu làm.
der Dienstnehmer | người làm thuê, nhân viên | 👷 | die Dienstnehmer · nữ: die Dienstnehmerin · 🇦🇹 từ của Áo · Đức: der Arbeitnehmer | Wir haben zwei Dienstnehmerinnen in Teilzeit. | Chúng tôi có hai nhân viên nữ làm bán thời gian.
der Dienstzettel | giấy ghi điều kiện làm việc | 📄 | die Dienstzettel · 🇦🇹 chủ lao động ở Áo phải đưa cho nhân viên | Jeder Dienstnehmer hat Anspruch auf einen Dienstzettel. | Mỗi người làm thuê đều có quyền nhận giấy ghi điều kiện làm việc.
das Weihnachtsgeld | tiền thưởng Giáng sinh (thêm một tháng lương) | 🎄 | không có số nhiều · 🇦🇹 trên giấy tờ: die Weihnachtsremuneration · cùng Urlaubsgeld gọi chung: die Sonderzahlungen | Bekommen Sie auch Weihnachtsgeld? | Anh/chị có được thưởng Giáng sinh không?
die Gewerbeberechtigung | giấy phép hành nghề kinh doanh | 📜 | die Gewerbeberechtigungen · 🇦🇹 có được sau khi đăng ký Gewerbe | Für Fußpflege braucht man eine eigene Gewerbeberechtigung. | Làm chăm sóc chân cần giấy phép hành nghề riêng.
der Kostenvoranschlag | bảng báo giá (trước khi làm) | 🧮 | die Kostenvoranschläge | Der Installateur schickt uns zuerst einen Kostenvoranschlag. | Thợ nước sẽ gửi báo giá cho chúng tôi trước.
die Zahlungsfrist | hạn thanh toán | 📆 | die Zahlungsfristen | Die Zahlungsfrist beträgt vierzehn Tage. | Hạn thanh toán là mười bốn ngày.
die Fälligkeit | ngày đến hạn (trả tiền) | ⏰ | die Fälligkeiten | Bitte zahlen Sie bis zur Fälligkeit am 15. Jänner. | Xin thanh toán trước ngày đến hạn 15 tháng Một.
die Gutschrift | khoản tiền được cộng vào tài khoản; phiếu ghi có | ➕ | die Gutschriften | Die Gutschrift sehen Sie morgen auf Ihrem Konto. | Ngày mai ông/bà sẽ thấy tiền được cộng vào tài khoản.
die Kulanz | sự châm chước (đổi, sửa dù không bắt buộc) | 🤝 | không có số nhiều · aus Kulanz = vì thiện chí | Aus Kulanz machen wir die Nägel kostenlos neu. | Vì thiện chí, chúng tôi làm lại móng miễn phí.
die Zielgruppe | nhóm khách hàng mục tiêu | 🎯 | die Zielgruppen | Unsere Zielgruppe sind berufstätige Frauen aus Oberösterreich. | Khách hàng mục tiêu của chúng tôi là phụ nữ đi làm ở Thượng Áo.
die Kundenbindung | việc giữ chân khách hàng | 🔗 | không có số nhiều | Eine Treuekarte ist gut für die Kundenbindung. | Thẻ khách quen giúp giữ chân khách hàng.
die Preiserhöhung | sự tăng giá | 📈 | die Preiserhöhungen | Ab Jänner gibt es eine kleine Preiserhöhung. | Từ tháng Một sẽ tăng giá nhẹ.
investieren | đầu tư | 💹 | er investiert · hat investiert (không có ge-) · investieren in + Akkusativ | Wir haben in neue Föhne investiert. | Chúng tôi đã đầu tư mua máy sấy tóc mới.
haften | chịu trách nhiệm bồi thường | ⚖️ | er haftet · hat gehaftet · haften für + Akkusativ | Für Garderobe wird nicht gehaftet. | Không chịu trách nhiệm đối với đồ gửi (áo khoác…).
`),
}
