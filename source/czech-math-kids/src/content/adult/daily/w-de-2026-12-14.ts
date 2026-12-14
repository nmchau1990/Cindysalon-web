// Từ mới tiếng Đức 2026-12-14 – bám Goethe-Wortliste A1/A2/B1, Zertifikat B2 và 12 lĩnh vực Integrationskurs (BAMF/ÖIF)
// Chuẩn mỗi từ: danh từ có mạo từ + số nhiều; động từ có ngôi er + Perfekt; 🇦🇹 = cách nói ở Áo; luôn có câu ví dụ.
import { words } from './_parse'

export default {
  A1: words(`
die Brille | kính mắt | 👓 | die Brillen | Ohne Brille kann ich das Formular nicht lesen. | Không có kính, tôi không đọc được tờ đơn.
die Sahne | kem sữa, kem tươi | 🍰 | không có số nhiều · 🇦🇹 das Obers, kem đánh bông: das Schlagobers | Möchten Sie den Kaffee mit Sahne oder mit Milch? | Ông/bà muốn cà phê với kem sữa hay với sữa?
die Geschwister | anh chị em ruột | 👫 | chỉ số nhiều | Ich habe zwei Geschwister, einen Bruder und eine Schwester. | Tôi có hai anh chị em, một anh (em) trai và một chị (em) gái.
der Hund | con chó | 🐕 | die Hunde | Hunde dürfen leider nicht in den Salon. | Tiếc là chó không được vào tiệm.
die Katze | con mèo | 🐈 | die Katzen | Unsere Katze schläft den ganzen Tag. | Con mèo nhà chúng tôi ngủ cả ngày.
das Foto | bức ảnh | 📷 | die Fotos · ein Foto machen = chụp ảnh | Darf ich ein Foto von Ihrer Frisur machen? | Tôi chụp ảnh kiểu tóc của chị được không?
die Sprache | ngôn ngữ, tiếng | 🗣️ | die Sprachen | Ich spreche drei Sprachen: Vietnamesisch, Tschechisch und Deutsch. | Tôi nói được ba thứ tiếng: tiếng Việt, tiếng Séc và tiếng Đức.
der Markt | chợ | 🧺 | die Märkte · 🇦🇹 am Markt (Đức: auf dem Markt) | Am Samstag kaufe ich Gemüse am Markt. | Thứ Bảy tôi mua rau ở chợ.
das Kino | rạp chiếu phim | 🎬 | die Kinos · ins Kino gehen = đi xem phim | Am Sonntag gehen wir mit den Kindern ins Kino. | Chủ nhật chúng tôi đưa các con đi xem phim.
die Zahnbürste | bàn chải đánh răng | 🪥 | die Zahnbürsten | Ich brauche eine neue Zahnbürste. | Tôi cần một cái bàn chải đánh răng mới.
der Gast | khách (khách mời, khách quán) | 🧑‍🤝‍🧑 | die Gäste | Heute Abend haben wir Gäste aus Wien. | Tối nay nhà chúng tôi có khách từ Viên.
das Telefon | điện thoại | ☎️ | die Telefone · am Telefon = đang nghe điện thoại, qua điện thoại | Ich bin gerade am Telefon, einen Moment bitte. | Tôi đang nghe điện thoại, xin chờ một chút.
mitkommen | đi cùng | 🚶 | er kommt mit · ist mitgekommen · động từ tách | Kommst du heute Abend mit ins Kino? | Tối nay bạn đi xem phim cùng không?
schwimmen | bơi | 🏊 | er schwimmt · ist geschwommen (Đức cũng nói: hat geschwommen) | Im Sommer schwimmen wir oft im See. | Mùa hè chúng tôi hay bơi ở hồ.
regnen | mưa | 🌧️ | es regnet · hat geregnet · chỉ dùng với „es“ | Es regnet, nehmen Sie doch einen Schirm mit! | Trời đang mưa, ông/bà mang theo ô đi!
`),
  A2: words(`
die Notaufnahme | phòng cấp cứu (bệnh viện) | 🚑 | die Notaufnahmen · 🇦🇹 cũng nói: die Notfallambulanz | Mit dem gebrochenen Arm fahren Sie sofort in die Notaufnahme. | Gãy tay thì ông/bà đến phòng cấp cứu ngay.
die Schultasche | cặp sách (đi học) | 🎒 | die Schultaschen · 🇦🇹 dùng từ này · Đức hay nói: der Schulranzen | Hast du deine Schultasche für morgen schon gepackt? | Con đã soạn cặp sách cho ngày mai chưa?
der Hort | nơi giữ trẻ sau giờ học | 🏫 | die Horte · 🇦🇹 cũng nói: die Nachmittagsbetreuung | Nach der Schule geht meine Tochter in den Hort. | Tan học, con gái tôi đến chỗ giữ trẻ buổi chiều.
die Mülltonne | thùng rác (lớn, ngoài nhà) | 🗑️ | die Mülltonnen · 🇦🇹 der Mistkübel (rác: der Mist) | Die Mülltonnen werden am Dienstag geleert. | Thùng rác được đổ vào thứ Ba.
das Treppenhaus | cầu thang chung (trong tòa nhà) | 🏢 | die Treppenhäuser · 🇦🇹 das Stiegenhaus (cầu thang: die Stiege) | Bitte keine Schuhe im Treppenhaus abstellen. | Xin đừng để giày ở cầu thang chung.
der Briefkasten | hộp thư | 📬 | die Briefkästen | Ihr Name muss auf dem Briefkasten stehen. | Tên của ông/bà phải ghi trên hộp thư.
das Wechselgeld | tiền thối lại | 🪙 | không có số nhiều | Entschuldigung, ich habe zu wenig Wechselgeld bekommen. | Xin lỗi, tôi được thối lại thiếu tiền.
der Einkaufswagen | xe đẩy (siêu thị) | 🛒 | die Einkaufswagen · 🇦🇹 số nhiều hay nói: die Einkaufswägen | Für den Einkaufswagen brauchen Sie eine Münze. | Muốn lấy xe đẩy, ông/bà cần một đồng xu.
die Drogerie | cửa hàng hóa mỹ phẩm (dm, Bipa) | 🧴 | die Drogerien | Haarfarbe für zu Hause gibt es in jeder Drogerie. | Thuốc nhuộm tóc dùng tại nhà có bán ở mọi cửa hàng hóa mỹ phẩm.
das Shampoo | dầu gội | 🧴 | die Shampoos | Dieses Shampoo ist gut für trockenes Haar. | Dầu gội này tốt cho tóc khô.
die Heizkosten | tiền sưởi | 🔥 | chỉ số nhiều | Im Winter sind die Heizkosten sehr hoch. | Mùa đông tiền sưởi rất cao.
reklamieren | khiếu nại (hàng lỗi, dịch vụ) | 📣 | er reklamiert · hat reklamiert | Ich möchte diesen Föhn reklamieren, er funktioniert nicht. | Tôi muốn khiếu nại cái máy sấy này, nó không chạy.
impfen | tiêm phòng | 💉 | er impft · hat geimpft · sich impfen lassen = đi tiêm phòng | Unser Sohn wird nächste Woche gegen Masern geimpft. | Tuần sau con trai chúng tôi được tiêm phòng sởi.
verschreiben | kê đơn (thuốc) | 📝 | er verschreibt · hat verschrieben · sich verschreiben = viết nhầm | Der Arzt hat mir Tabletten gegen die Schmerzen verschrieben. | Bác sĩ đã kê cho tôi thuốc giảm đau.
abbiegen | rẽ | ↪️ | er biegt ab · ist abgebogen · động từ tách | Bei der Ampel biegen Sie links ab. | Đến đèn giao thông thì ông/bà rẽ trái.
`),
  B1: words(`
das Kinderbetreuungsgeld | tiền trợ cấp chăm con nhỏ (Áo) | 👶 | không có số nhiều · 🇦🇹 từ Áo · Đức: das Elterngeld | Das Kinderbetreuungsgeld beantragt man bei der Gesundheitskasse. | Tiền trợ cấp chăm con nhỏ được xin ở quỹ bảo hiểm y tế.
der Zeitausgleich | nghỉ bù (cho giờ làm thêm) | ⏱️ | thường không dùng số nhiều · 🇦🇹 từ Áo · Đức: der Freizeitausgleich | Für die Überstunden nehme ich am Freitag Zeitausgleich. | Thứ Sáu tôi nghỉ bù cho số giờ làm thêm.
der Betriebsrat | hội đồng đại diện người lao động (trong công ty) | 🤝 | die Betriebsräte | Bei Problemen mit dem Chef hilft Ihnen der Betriebsrat. | Khi có vấn đề với sếp, hội đồng đại diện người lao động sẽ giúp anh/chị.
die Unfallversicherung | bảo hiểm tai nạn | 🦺 | die Unfallversicherungen | Die Unfallversicherung zahlt auch bei Unfällen auf dem Arbeitsweg. | Bảo hiểm tai nạn trả cả khi bị tai nạn trên đường đi làm.
das Anschreiben | thư xin việc (kèm hồ sơ) | ✉️ | die Anschreiben · cũng nói: das Bewerbungsschreiben · 🇦🇹 hay dùng: das Motivationsschreiben | Schicken Sie Lebenslauf und Anschreiben bitte per E-Mail. | Xin gửi sơ yếu lý lịch và thư xin việc qua email.
die Schularbeit | bài kiểm tra viết trên lớp | 📝 | die Schularbeiten · 🇦🇹 từ Áo · Đức: die Klassenarbeit | Morgen hat mein Sohn eine Schularbeit in Mathematik. | Mai con trai tôi có bài kiểm tra viết môn toán.
die Untermiete | việc thuê lại (phòng, nhà từ người thuê chính) | 🏠 | không có số nhiều · zur Untermiete wohnen · người thuê lại: der Untermieter | Mein Sohn wohnt in Linz zur Untermiete. | Con trai tôi ở thuê lại một phòng tại Linz.
das Altpapier | giấy vụn (để tái chế) | 📰 | không có số nhiều | Zeitungen und Kartons gehören ins Altpapier. | Báo và thùng các tông bỏ vào thùng giấy tái chế.
das Pfand | tiền cọc (chai, lon) | ♻️ | die Pfänder · 🇦🇹 từ 2025 có tiền cọc cho chai nhựa và lon | Auf Plastikflaschen gibt es in Österreich 25 Cent Pfand. | Ở Áo chai nhựa có tiền cọc 25 xu.
das Pickerl | tem dán; giấy kiểm định xe hằng năm | 🚗 | die Pickerl (cũng: Pickerln) · 🇦🇹 từ Áo · Đức: der Aufkleber, kiểm định xe: der TÜV | Mein Auto braucht im März ein neues Pickerl. | Tháng Ba xe của tôi phải đi kiểm định lại.
der Streik | cuộc đình công | ✊ | die Streiks · streiken = đình công | Wegen eines Streiks fallen heute viele Züge aus. | Hôm nay nhiều chuyến tàu bị hủy vì đình công.
der Mutterschutz | thời gian nghỉ thai sản bắt buộc | 🤰 | không có số nhiều · 🇦🇹 tiền nhận trong thời gian này: das Wochengeld | In Österreich beginnt der Mutterschutz acht Wochen vor der Geburt. | Ở Áo thời gian nghỉ thai sản bắt đầu tám tuần trước khi sinh.
der Wahlarzt | bác sĩ tư (không ký hợp đồng với bảo hiểm) | 🩺 | die Wahlärzte · 🇦🇹 từ Áo · ngược lại: der Kassenarzt | Beim Wahlarzt zahlen Sie zuerst selbst. | Ở bác sĩ tư, ông/bà phải tự trả tiền trước.
versichern | bảo hiểm (cho cái gì); cam đoan | 🛡️ | er versichert · hat versichert · sich versichern = mua bảo hiểm cho mình | Ist Ihr Geschäft gegen Feuer versichert? | Cửa hàng của ông/bà có bảo hiểm cháy không?
nachfragen | hỏi lại, hỏi thêm | ❓ | er fragt nach · hat nachgefragt · động từ tách | Wenn Sie etwas nicht verstehen, fragen Sie bitte nach. | Nếu không hiểu điều gì, xin ông/bà cứ hỏi lại.
`),
  B2: words(`
die Lohnverrechnung | việc tính lương (cho nhân viên) | 🧮 | die Lohnverrechnungen · 🇦🇹 từ Áo · Đức: die Lohnabrechnung | Die Lohnverrechnung für unsere Mitarbeiterinnen macht die Steuerberaterin. | Việc tính lương cho nhân viên của chúng tôi do bà tư vấn thuế làm.
das Zahlungsziel | thời hạn thanh toán (trên hóa đơn) | 📅 | die Zahlungsziele | Das Zahlungsziel auf der Rechnung beträgt 30 Tage. | Thời hạn thanh toán trên hóa đơn là 30 ngày.
das Skonto | chiết khấu khi trả tiền sớm | 💶 | die Skontos (cũng: die Skonti) · 🇦🇹 hay nói: der Skonto | Bei Zahlung innerhalb von zehn Tagen gibt es zwei Prozent Skonto. | Nếu trả trong vòng mười ngày sẽ được chiết khấu hai phần trăm.
der Allergietest | thử dị ứng; xét nghiệm dị ứng | 🧪 | die Allergietests | Vor der ersten Färbung machen wir einen Allergietest. | Trước lần nhuộm đầu tiên, chúng tôi thử dị ứng.
die Gelnägel | móng gel | 💅 | số nhiều · số ít: der Gelnagel | Die Gelnägel halten ungefähr drei bis vier Wochen. | Móng gel giữ được khoảng ba đến bốn tuần.
der Haarausfall | chứng rụng tóc | 🧑‍🦲 | không có số nhiều | Bei starkem Haarausfall sollten Sie zum Hautarzt gehen. | Nếu rụng tóc nhiều, ông/bà nên đi khám bác sĩ da liễu.
die Herausforderung | thách thức | 🧗 | die Herausforderungen | Ein eigenes Geschäft ist eine große Herausforderung. | Có cửa hàng riêng là một thách thức lớn.
die Verantwortung | trách nhiệm | 🫡 | thường không dùng số nhiều · die Verantwortung für + Akk tragen | Als Chefin trage ich die Verantwortung für das Team. | Là chủ, tôi chịu trách nhiệm về cả nhóm.
der Zusammenhang | mối liên hệ; ngữ cảnh | 🔗 | die Zusammenhänge · in diesem Zusammenhang = trong bối cảnh này | Gibt es einen Zusammenhang zwischen Stress und Haarausfall? | Căng thẳng và rụng tóc có liên quan với nhau không?
das Vorurteil | định kiến | 🙈 | die Vorurteile · Vorurteile gegenüber + Dativ | Wir sollten keine Vorurteile gegenüber neuen Nachbarn haben. | Chúng ta không nên có định kiến với hàng xóm mới.
die Ursache | nguyên nhân | 🔍 | die Ursachen | Die Ursache des Wasserschadens ist noch unklar. | Nguyên nhân của vụ hư hại do nước vẫn chưa rõ.
die Erwartung | sự kỳ vọng, sự mong đợi | 🎯 | die Erwartungen | Das Ergebnis hat meine Erwartungen übertroffen. | Kết quả đã vượt quá mong đợi của tôi.
das Dienstzeugnis | giấy nhận xét công việc (khi nghỉ việc) | 📄 | die Dienstzeugnisse · 🇦🇹 từ Áo · Đức: das Arbeitszeugnis | Am Ende des Dienstverhältnisses haben Sie Anspruch auf ein Dienstzeugnis. | Khi kết thúc quan hệ lao động, anh/chị có quyền được cấp giấy nhận xét công việc.
kalkulieren | tính toán (giá, chi phí) | 🧮 | er kalkuliert · hat kalkuliert | Wir müssen die Preise für das neue Jahr neu kalkulieren. | Chúng ta phải tính lại giá cho năm mới.
abrechnen | quyết toán, tính tiền | 🧾 | er rechnet ab · hat abgerechnet · động từ tách · 🇦🇹 két tiền: die Kassa (Đức: die Kasse) | Am Abend rechnet die Chefin die Kassa ab. | Buổi tối bà chủ quyết toán két tiền.
`),
}
