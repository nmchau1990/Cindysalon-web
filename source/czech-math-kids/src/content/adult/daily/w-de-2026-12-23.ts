// Từ mới tiếng Đức 2026-12-23 – bám Goethe-Wortliste A1/A2/B1, Zertifikat B2 và 12 lĩnh vực Integrationskurs (BAMF/ÖIF)
// Chuẩn mỗi từ: danh từ có mạo từ + số nhiều; động từ có ngôi er + Perfekt; 🇦🇹 = cách nói ở Áo; luôn có câu ví dụ.
import { words } from './_parse'

export default {
  A1: words(`
das Theater | nhà hát | 🎭 | die Theater · ins Theater gehen = đi xem kịch | Am Samstag gehen wir ins Theater. | Thứ Bảy chúng tôi đi xem kịch.
das Schwimmbad | bể bơi | 🏊 | die Schwimmbäder · das Hallenbad = bể bơi trong nhà | Im Sommer gehen die Kinder oft ins Schwimmbad. | Mùa hè bọn trẻ hay đi bể bơi.
die Insel | hòn đảo | 🏝️ | die Inseln | Phu Quoc ist eine schöne Insel in Vietnam. | Phú Quốc là một hòn đảo đẹp ở Việt Nam.
die Nudeln | mì, nui | 🍝 | số ít: die Nudel · thường dùng số nhiều | Heute kochen wir Nudeln mit Gemüse. | Hôm nay chúng tôi nấu mì với rau.
die Torte | bánh kem, bánh ga-tô | 🎂 | die Torten | Zum Geburtstag kaufe ich eine Torte. | Nhân dịp sinh nhật tôi mua một chiếc bánh kem.
der Film | bộ phim | 🎬 | die Filme | Der Film beginnt um acht Uhr. | Bộ phim bắt đầu lúc tám giờ.
die Sekunde | giây | ⏱️ | die Sekunden | Warten Sie bitte eine Sekunde! | Xin anh chị chờ một giây!
übermorgen | ngày kia | 📅 | trạng từ · vorgestern = hôm kia | Übermorgen habe ich frei. | Ngày kia tôi được nghỉ.
die Badewanne | bồn tắm | 🛁 | die Badewannen | Die Wohnung hat eine Dusche, aber keine Badewanne. | Căn hộ có vòi sen nhưng không có bồn tắm.
der Enkel | cháu (của ông bà, trai) | 👦 | die Enkel · nữ: die Enkelin, die Enkelinnen | Meine Mutter hat drei Enkel. | Mẹ tôi có ba đứa cháu.
der Partner | bạn đời; đối tác | 🤝 | die Partner · nữ: die Partnerin, die Partnerinnen | Mein Partner arbeitet auch im Salon. | Bạn đời của tôi cũng làm ở tiệm.
der Erwachsene | người lớn | 🧑 | die Erwachsenen · ein Erwachsener (đổi đuôi như tính từ) | Der Eintritt kostet für Erwachsene zehn Euro. | Vé vào cửa cho người lớn giá mười euro.
die Vorwahl | mã vùng (điện thoại) | ☎️ | die Vorwahlen | Die Vorwahl von Österreich ist plus 43. | Mã vùng của Áo là +43.
die Münze | đồng xu | 🪙 | die Münzen | Für den Einkaufswagen brauche ich eine Münze. | Tôi cần một đồng xu cho xe đẩy hàng.
der Bäcker | thợ làm bánh mì; tiệm bánh mì | 🥖 | die Bäcker · nữ: die Bäckerin · beim Bäcker = ở tiệm bánh mì | Ich kaufe jeden Morgen Semmeln beim Bäcker. | Sáng nào tôi cũng mua bánh mì tròn ở tiệm bánh.
`),
  A2: words(`
der Notausgang | lối thoát hiểm | 🚪 | die Notausgänge | Der Notausgang muss immer frei bleiben. | Lối thoát hiểm phải luôn để trống.
der Polizist | cảnh sát (người) | 👮 | die Polizisten · nữ: die Polizistin · den/dem Polizisten (thêm -en) | Der Polizist wollte meinen Führerschein sehen. | Viên cảnh sát muốn xem bằng lái của tôi.
der Brand | đám cháy | 🔥 | die Brände · 🇦🇹 cứu hỏa: 122 · 112 gọi được khắp EU | Bei einem Brand rufen Sie sofort die Feuerwehr. | Khi có cháy, hãy gọi cứu hỏa ngay.
die Ware | hàng hóa | 📦 | die Waren | Die neue Ware kommt am Montag. | Hàng mới sẽ đến vào thứ Hai.
das Kleingeld | tiền lẻ | 🪙 | không có số nhiều | Haben Sie Kleingeld? Ich habe nur einen Fünfzigeuroschein. | Anh chị có tiền lẻ không? Tôi chỉ có tờ năm mươi euro.
der Pensionist | người về hưu | 👴 | die Pensionisten · nữ: die Pensionistin · 🇦🇹 từ ở Áo · 🇩🇪 der Rentner | Viele Pensionisten kommen am Vormittag zu uns. | Nhiều người về hưu đến tiệm chúng tôi vào buổi sáng.
die Schwiegermutter | mẹ chồng, mẹ vợ | 👵 | die Schwiegermütter | Meine Schwiegermutter wohnt bei uns. | Mẹ chồng tôi sống cùng chúng tôi.
der Anrufbeantworter | máy trả lời tự động | 📞 | die Anrufbeantworter · hộp thư điện thoại di động 🇦🇹 hay gọi: die Mobilbox | Bitte sprechen Sie auf den Anrufbeantworter. | Xin anh chị để lại lời nhắn vào máy trả lời.
die Konditorei | tiệm bánh ngọt | 🍰 | die Konditoreien | In dieser Konditorei gibt es sehr gute Sachertorte. | Tiệm bánh ngọt này có bánh Sacher rất ngon.
wehtun | đau | 🤕 | es tut weh · hat wehgetan (động từ tách) · người bị đau ở Dativ: mir tut … weh | Mir tut der Rücken weh. | Tôi bị đau lưng.
bestehen | thi đỗ, vượt qua | 🎉 | er besteht · hat bestanden · bestehen aus + Dativ = gồm có | Meine Tochter hat die Prüfung bestanden. | Con gái tôi đã thi đỗ.
durchfallen | thi trượt | 😞 | er fällt durch · ist durchgefallen (động từ tách) | Er ist bei der Führerscheinprüfung durchgefallen. | Anh ấy thi bằng lái bị trượt.
der Absender | người gửi | ✉️ | die Absender · ngược nghĩa: der Empfänger | Schreiben Sie bitte den Absender auf das Paket. | Xin anh chị ghi người gửi lên bưu kiện.
der Empfänger | người nhận | 📬 | die Empfänger | Der Empfänger war leider nicht zu Hause. | Tiếc là người nhận không có ở nhà.
der Neffe | cháu trai (con của anh chị em) | 👦 | die Neffen · den/dem Neffen (thêm -n) · nữ: die Nichte, die Nichten | Mein Neffe macht eine Lehre als Friseur. | Cháu trai tôi đang học nghề thợ tóc.
`),
  B1: words(`
die Sonderzahlung | khoản lương thưởng thêm (lương tháng 13, 14) | 💰 | die Sonderzahlungen · 🇦🇹 thường 2 lần/năm: das Urlaubsgeld và das Weihnachtsgeld | Vor Weihnachten bekomme ich eine Sonderzahlung. | Trước Giáng sinh tôi được nhận một khoản lương thưởng thêm.
die Haarfarbe | màu tóc; thuốc nhuộm tóc | 🎨 | die Haarfarben | Welche Haarfarbe wünschen Sie sich? | Chị muốn màu tóc nào?
der Ausschlag | phát ban, mẩn ngứa | 🔴 | die Ausschläge | Nach dem Färben hatte die Kundin einen Ausschlag am Hals. | Sau khi nhuộm, bà khách bị phát ban ở cổ.
der Dolmetscher | phiên dịch viên (dịch nói) | 🗣️ | die Dolmetscher · nữ: die Dolmetscherin · dịch văn bản: der Übersetzer | Beim Arzt hat mir ein Dolmetscher geholfen. | Ở chỗ bác sĩ, một phiên dịch viên đã giúp tôi.
beglaubigen | chứng thực, công chứng | 🖋️ | er beglaubigt · hat beglaubigt (không tách) · eine beglaubigte Kopie = bản sao công chứng | Ich lasse die Geburtsurkunde beim Notar beglaubigen. | Tôi mang giấy khai sinh đến công chứng viên để chứng thực.
das Ansuchen | đơn xin (gửi cơ quan) | 📝 | die Ansuchen · ein Ansuchen stellen = nộp đơn · 🇦🇹 từ ở Áo · 🇩🇪 der Antrag | Das Ansuchen können Sie auch online stellen. | Anh chị cũng có thể nộp đơn qua mạng.
der Unterhalt | tiền cấp dưỡng; chi phí sinh hoạt | 💶 | không có số nhiều · Unterhalt zahlen = trả tiền cấp dưỡng | Der Vater zahlt jeden Monat Unterhalt für das Kind. | Người bố trả tiền cấp dưỡng cho con hằng tháng.
der Selbstbehalt | phần tự trả (bảo hiểm) | 💸 | die Selbstbehalte · 🇦🇹 hay dùng · 🇩🇪 thường nói: die Selbstbeteiligung | Bei der Autoversicherung habe ich 300 Euro Selbstbehalt. | Với bảo hiểm ô tô, tôi tự chịu 300 euro.
der Kassenarzt | bác sĩ khám bằng bảo hiểm (e-card) | 👨‍⚕️ | die Kassenärzte · nữ: die Kassenärztin · ngược lại: der Wahlarzt (tự trả trước) | Ich suche einen Kassenarzt in der Nähe. | Tôi tìm một bác sĩ khám bằng bảo hiểm ở gần đây.
die Physiotherapie | vật lý trị liệu | 💆 | thường không có số nhiều | Nach dem Unfall brauche ich Physiotherapie für das Knie. | Sau tai nạn, tôi cần vật lý trị liệu cho đầu gối.
die Reha | phục hồi chức năng | 🏥 | die Rehas · viết đầy đủ: die Rehabilitation · auf Reha sein | Nach der Operation war mein Vater drei Wochen auf Reha. | Sau ca mổ, bố tôi đi phục hồi chức năng ba tuần.
pflegen | chăm sóc, dưỡng | 🧴 | er pflegt · hat gepflegt · die Pflege = sự chăm sóc | Dieses Öl pflegt trockene Haare. | Loại dầu này dưỡng tóc khô.
die Spülung | dầu xả | 🫧 | die Spülungen | Nach dem Shampoo kommt die Spülung. | Sau dầu gội là đến dầu xả.
die Gleitzeit | giờ làm linh hoạt | ⏰ | không có số nhiều | In meiner Firma haben wir Gleitzeit. | Ở công ty tôi có giờ làm linh hoạt.
die Wimpern | lông mi | 👁️ | số ít: die Wimper · thường dùng số nhiều | Wir färben auch Wimpern und Augenbrauen. | Chúng tôi cũng nhuộm lông mi và lông mày.
`),
  B2: words(`
die Verhandlung | cuộc thương lượng; phiên tòa | 🤝 | die Verhandlungen · verhandeln über + Akkusativ | Die Verhandlung über die neue Miete dauert noch. | Cuộc thương lượng về tiền thuê mới vẫn đang kéo dài.
beeinflussen | ảnh hưởng, tác động | 🧲 | er beeinflusst · hat beeinflusst (không tách) · + Akkusativ, không dùng „auf“ | Das Wetter beeinflusst die Zahl der Kunden. | Thời tiết ảnh hưởng đến số lượng khách.
sich befassen | làm việc với, xử lý (một vấn đề) | 📚 | er befasst sich · hat sich befasst · mit + Dativ | Ich befasse mich gerade mit dem Steuerrecht. | Tôi đang tìm hiểu kỹ về luật thuế.
die Kompetenz | năng lực | 🧠 | die Kompetenzen · soziale Kompetenz = kỹ năng giao tiếp, ứng xử | Soziale Kompetenz ist im Kundenkontakt sehr wichtig. | Kỹ năng ứng xử rất quan trọng khi tiếp khách.
die Gewerbeanmeldung | đăng ký kinh doanh | 📋 | die Gewerbeanmeldungen · ein Gewerbe anmelden | Die Gewerbeanmeldung ist in Österreich auch online möglich. | Ở Áo cũng có thể đăng ký kinh doanh qua mạng.
die Vorauszahlung | khoản trả trước; tạm nộp thuế | 💶 | die Vorauszahlungen | Das Finanzamt verlangt jedes Quartal eine Vorauszahlung. | Sở thuế yêu cầu tạm nộp thuế mỗi quý.
der Steuerbescheid | giấy quyết định thuế | 📄 | die Steuerbescheide · 🇦🇹 khiếu nại: Beschwerde einbringen · 🇩🇪 Einspruch einlegen | Der Steuerbescheid ist heute mit der Post gekommen. | Hôm nay giấy quyết định thuế đã đến qua bưu điện.
die Betriebsausgaben | chi phí kinh doanh (được trừ thuế) | 🧾 | thường dùng số nhiều · số ít: die Betriebsausgabe | Shampoo und Farben sind für uns Betriebsausgaben. | Dầu gội và thuốc nhuộm là chi phí kinh doanh của chúng tôi.
absetzen | khấu trừ (thuế); đặt xuống | ➖ | er setzt ab · hat abgesetzt (động từ tách) · von der Steuer absetzen | Die Miete für den Salon kann ich von der Steuer absetzen. | Tiền thuê tiệm tôi có thể trừ vào thuế.
die Pacht | thuê kinh doanh (cả cơ sở) | 🏬 | die Pachten · der Pachtvertrag · ≠ die Miete (chỉ thuê mặt bằng) | Wir haben das Café in Pacht übernommen. | Chúng tôi đã thuê lại quán cà phê để kinh doanh.
die Reichweite | phạm vi, lượt tiếp cận | 📶 | die Reichweiten | Unsere Instagram-Seite hat eine große Reichweite. | Trang Instagram của chúng tôi có lượt tiếp cận lớn.
die Teuerung | lạm phát, giá cả leo thang | 📈 | die Teuerungen · 🇦🇹 rất hay dùng · 🇩🇪 thường nói: die Inflation | Wegen der Teuerung mussten wir die Preise erhöhen. | Vì giá cả leo thang, chúng tôi phải tăng giá.
die Wertschätzung | sự trân trọng, coi trọng | 💐 | thường không có số nhiều | Mitarbeiter brauchen Wertschätzung, nicht nur Geld. | Nhân viên cần được trân trọng, không chỉ cần tiền.
delegieren | giao việc (cho người khác) | 👉 | er delegiert · hat delegiert | Als Chefin muss ich lernen, Aufgaben zu delegieren. | Là bà chủ, tôi phải học cách giao việc.
die Kaufkraft | sức mua | 🛍️ | không có số nhiều | Die Kaufkraft in Österreich ist höher als in Tschechien. | Sức mua ở Áo cao hơn ở Séc.
`),
}
