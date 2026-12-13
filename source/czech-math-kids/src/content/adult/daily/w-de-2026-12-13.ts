// Từ mới tiếng Đức 2026-12-13 – bám Goethe-Wortliste A1/A2/B1, Zertifikat B2 và 12 lĩnh vực Integrationskurs (BAMF/ÖIF)
// Chuẩn mỗi từ: danh từ có mạo từ + số nhiều; động từ có ngôi er + Perfekt; 🇦🇹 = cách nói ở Áo; luôn có câu ví dụ.
import { words } from './_parse'

export default {
  A1: words(`
die Dusche | vòi sen; buồng tắm vòi sen | 🚿 | die Duschen · duschen = tắm vòi sen | Die Dusche in unserer Wohnung ist leider kaputt. | Vòi sen trong căn hộ của chúng tôi tiếc là bị hỏng.
die Tüte | cái túi (ni lông, giấy) | 🛍️ | die Tüten · 🇦🇹 das Sackerl | Brauchen Sie eine Tüte? | Ông/bà có cần túi không?
der Koffer | va li | 🧳 | die Koffer | Mein Koffer ist zu schwer. | Va li của tôi nặng quá.
die U-Bahn | tàu điện ngầm | 🚇 | die U-Bahnen | In Wien fahre ich immer mit der U-Bahn. | Ở Viên tôi luôn đi tàu điện ngầm.
das Paket | bưu kiện, gói hàng | 📦 | die Pakete · 🇦🇹 gói nhỏ: das Packerl | Ist ein Paket für mich gekommen? | Có bưu kiện nào gửi cho tôi không?
der Kugelschreiber | bút bi | 🖊️ | die Kugelschreiber · nói ngắn: der Kuli | Haben Sie einen Kugelschreiber für mich? | Ông/bà có cây bút bi cho tôi mượn không?
das Papier | giấy | 📄 | không có số nhiều (nghĩa giấy) · die Papiere = giấy tờ tùy thân | Der Drucker hat kein Papier mehr. | Máy in hết giấy rồi.
die Nummer | số (điện thoại, nhà, phòng) | 🔢 | die Nummern | Wie ist Ihre Nummer, bitte? | Xin cho biết số điện thoại của ông/bà?
Weihnachten | lễ Giáng sinh | 🎄 | thường không có mạo từ · 🇦🇹 zu Weihnachten (miền Nam Đức: an Weihnachten) | Frohe Weihnachten und danke für Ihren Besuch! | Chúc Giáng sinh vui vẻ và cảm ơn ông/bà đã ghé tiệm!
das Bier | bia | 🍺 | die Biere · 🇦🇹 gọi bia: ein Krügerl (0,5 l), ein Seidl (0,3 l) | Ich trinke kein Bier, nur Wasser. | Tôi không uống bia, chỉ uống nước.
der Vormittag | buổi sáng (trước trưa) | 🌤️ | die Vormittage · am Vormittag = vormittags | Am Vormittag habe ich noch einen Termin frei. | Buổi sáng tôi vẫn còn một lịch hẹn trống.
ankommen | đến nơi | 🛬 | er kommt an · ist angekommen · động từ tách | Wann kommt der Zug in Linz an? | Mấy giờ tàu đến Linz?
einsteigen | lên (xe, tàu) | 🚌 | er steigt ein · ist eingestiegen · động từ tách | Bitte schnell einsteigen, der Bus fährt gleich! | Xin lên xe nhanh, xe buýt sắp chạy!
aussteigen | xuống (xe, tàu) | 🚏 | er steigt aus · ist ausgestiegen · động từ tách | Wir steigen an der nächsten Haltestelle aus. | Chúng ta xuống ở bến tiếp theo.
schicken | gửi | 📨 | er schickt · hat geschickt | Ich schicke Ihnen den Termin per SMS. | Tôi gửi lịch hẹn cho ông/bà qua tin nhắn.
`),
  A2: words(`
die Bankkarte | thẻ ngân hàng | 💳 | die Bankkarten · 🇦🇹 die Bankomatkarte, máy ATM: der Bankomat | Kann ich mit Bankkarte zahlen? | Tôi trả bằng thẻ ngân hàng được không?
die Versichertenkarte | thẻ bảo hiểm y tế | 🪪 | die Versichertenkarten · 🇦🇹 die e-card | Bitte vergessen Sie Ihre Versichertenkarte nicht. | Xin đừng quên thẻ bảo hiểm y tế của ông/bà.
der Umzug | việc chuyển nhà | 📦 | die Umzüge · 🇦🇹 cũng nói: die Übersiedlung | Für den Umzug brauchen wir einen Transporter. | Để chuyển nhà chúng tôi cần một xe tải nhỏ.
der Urlaubstag | ngày nghỉ phép | 🏖️ | die Urlaubstage | Ich habe dieses Jahr noch fünf Urlaubstage. | Năm nay tôi còn năm ngày nghỉ phép.
das Ladegerät | cục sạc | 🔌 | die Ladegeräte | Ich habe mein Ladegerät zu Hause vergessen. | Tôi để quên cục sạc ở nhà.
der Bahnsteig | sân ga, thềm ga | 🚉 | die Bahnsteige | Der Zug nach Wien fährt von Bahnsteig drei ab. | Tàu đi Viên khởi hành từ sân ga số ba.
die Arbeitszeit | giờ làm việc | ⏰ | die Arbeitszeiten | Meine Arbeitszeit ist von neun bis sechs. | Giờ làm việc của tôi từ chín đến sáu giờ.
das Sonderangebot | hàng khuyến mại | 🏷️ | die Sonderangebote · 🇦🇹 hay nói: die Aktion (in Aktion = đang giảm giá) | Dieses Shampoo ist diese Woche im Sonderangebot. | Tuần này dầu gội này đang khuyến mại.
einzahlen | nộp tiền (vào tài khoản) | 🏦 | er zahlt ein · hat eingezahlt · động từ tách | Ich möchte 500 Euro auf mein Konto einzahlen. | Tôi muốn nộp 500 euro vào tài khoản.
leihen | cho mượn; mượn | 🤝 | er leiht · hat geliehen · jemandem etwas leihen = cho mượn · sich etwas leihen = mượn · cũng nói: borgen (rất hay dùng ở Áo) | Kannst du mir bitte deinen Föhn leihen? | Bạn cho tôi mượn máy sấy tóc được không?
zurückgeben | trả lại | ↩️ | er gibt zurück · hat zurückgegeben · động từ tách | Ich gebe dir das Geld morgen zurück. | Mai tôi trả lại tiền cho bạn.
krankschreiben | cho nghỉ ốm (bác sĩ viết giấy) | 🤒 | er schreibt krank · hat krankgeschrieben · động từ tách · 🇦🇹 hay nói: im Krankenstand sein | Der Arzt hat mich für drei Tage krankgeschrieben. | Bác sĩ cho tôi nghỉ ốm ba ngày.
kämmen | chải (tóc) | 🪮 | er kämmt · hat gekämmt · sich kämmen = tự chải tóc | Vor dem Schneiden kämme ich die nassen Haare. | Trước khi cắt, tôi chải phần tóc ướt.
die Bürste | bàn chải; lược chải tròn | 💇 | die Bürsten · lược tóc: die Haarbürste | Mit der runden Bürste föhne ich die Haare glatt. | Tôi sấy tóc thẳng bằng lược tròn.
die Locke | lọn tóc xoăn | 〰️ | die Locken · Locken haben = tóc xoăn | Die Kundin möchte große, weiche Locken. | Khách muốn những lọn xoăn to, mềm.
`),
  B1: words(`
der Hauptwohnsitz | nơi cư trú chính | 🏠 | die Hauptwohnsitze · 🇦🇹 đăng ký bằng Meldezettel | Mein Hauptwohnsitz ist in Tschechien, nicht in Österreich. | Nơi cư trú chính của tôi ở Séc, không phải ở Áo.
die Karenz | thời gian nghỉ chăm con nhỏ | 👶 | die Karenzen · 🇦🇹 từ của Áo (Đức: die Elternzeit) · in Karenz sein | Meine Kollegin ist bis Juni in Karenz. | Đồng nghiệp của tôi nghỉ chăm con đến tháng Sáu.
die Hausratversicherung | bảo hiểm đồ đạc trong nhà | 🛋️ | die Hausratversicherungen · 🇦🇹 die Haushaltsversicherung | Zahlt die Hausratversicherung auch bei einem Wasserschaden? | Bảo hiểm đồ đạc có trả cả khi bị hư hại do nước không?
die Laufzeit | thời hạn (hợp đồng, khoản vay) | 📆 | die Laufzeiten | Der Handyvertrag hat eine Laufzeit von zwei Jahren. | Hợp đồng điện thoại có thời hạn hai năm.
die Schulden | món nợ, tiền nợ | 💸 | chỉ số nhiều (nghĩa tiền nợ) · số ít die Schuld = lỗi | Wir wollen zuerst unsere Schulden bezahlen. | Chúng tôi muốn trả nợ trước đã.
der Zinssatz | lãi suất | 📈 | die Zinssätze | Wie hoch ist der Zinssatz für diesen Kredit? | Lãi suất của khoản vay này là bao nhiêu?
die Umschulung | đào tạo chuyển nghề | 🔄 | die Umschulungen · sich umschulen lassen | Nach der Umschulung arbeitet sie als Kosmetikerin. | Sau khóa chuyển nghề, cô ấy làm chuyên viên thẩm mỹ.
das Inserat | tin rao, tin đăng | 📰 | die Inserate · 🇦🇹 rất hay dùng (Đức hay nói: die Anzeige) | Ich habe die Wohnung über ein Inserat gefunden. | Tôi tìm được căn hộ qua một tin rao.
das Arbeitsmarktservice | cơ quan dịch vụ việc làm (Áo) | 🏢 | không có số nhiều · 🇦🇹 viết tắt: das AMS (giống trung) · Đức: die Agentur für Arbeit | Melden Sie sich beim Arbeitsmarktservice arbeitslos. | Hãy đăng ký thất nghiệp tại cơ quan việc làm AMS.
die Nachtruhe | giờ yên tĩnh ban đêm | 🌙 | không có số nhiều | Laut Hausordnung gilt die Nachtruhe ab 22 Uhr. | Theo nội quy nhà, giờ yên tĩnh ban đêm bắt đầu từ 22 giờ.
der Lärm | tiếng ồn | 🔊 | không có số nhiều | Der Lärm von der Baustelle stört die Kunden. | Tiếng ồn từ công trường làm phiền khách.
der Mangel | lỗi, khuyết tật (nhà, hàng); sự thiếu | ⚠️ | die Mängel · der Mangel an + Dativ = sự thiếu… | Bitte melden Sie alle Mängel in der Wohnung schriftlich. | Xin báo bằng văn bản mọi hư hỏng trong căn hộ.
die Gehaltsvorstellung | mức lương mong muốn | 💶 | die Gehaltsvorstellungen | Was ist Ihre Gehaltsvorstellung? | Mức lương mong muốn của anh/chị là bao nhiêu?
abschließen | ký kết (hợp đồng, bảo hiểm); khóa cửa | 🔐 | er schließt ab · hat abgeschlossen · động từ tách | Wir haben eine Haftpflichtversicherung für den Salon abgeschlossen. | Chúng tôi đã ký bảo hiểm trách nhiệm cho tiệm.
nachweisen | chứng minh (bằng giấy tờ) | 📑 | er weist nach · hat nachgewiesen · động từ tách | Sie müssen Ihr Einkommen mit Lohnzetteln nachweisen. | Ông/bà phải chứng minh thu nhập bằng phiếu lương.
`),
  B2: words(`
die Einkommensteuer | thuế thu nhập cá nhân | 🧾 | thường không dùng số nhiều | Wie viel Einkommensteuer muss ich dieses Jahr zahlen? | Năm nay tôi phải đóng bao nhiêu thuế thu nhập?
die Inventur | việc kiểm kê hàng | 📋 | die Inventuren | Am Jahresende machen wir Inventur. | Cuối năm chúng tôi kiểm kê hàng.
der Großhandel | ngành bán buôn; nơi bán sỉ | 🏬 | không có số nhiều · người bán sỉ: der Großhändler | Die Farben kaufen wir günstig im Großhandel. | Chúng tôi mua thuốc nhuộm giá rẻ ở chỗ bán sỉ.
der Widerruf | việc hủy (trong thời hạn luật cho phép) | ↩️ | die Widerrufe · das Widerrufsrecht = quyền hủy (mua online: 14 ngày) | Den Widerruf müssen Sie innerhalb von 14 Tagen erklären. | Ông/bà phải tuyên bố hủy trong vòng 14 ngày.
der Rücktritt | việc rút khỏi (hợp đồng); việc từ chức | 🚪 | die Rücktritte · der Rücktritt vom Vertrag | Ein Rücktritt vom Vertrag ist nur schriftlich möglich. | Chỉ có thể rút khỏi hợp đồng bằng văn bản.
die Vertragsstrafe | tiền phạt vi phạm hợp đồng | ⚖️ | die Vertragsstrafen · 🇦🇹 cũng gọi: die Konventionalstrafe | Bei Verspätung droht eine Vertragsstrafe. | Nếu chậm trễ sẽ có nguy cơ bị phạt hợp đồng.
die Desinfektion | việc khử trùng | 🧴 | die Desinfektionen · desinfizieren = khử trùng | Nach jeder Kundin folgt die Desinfektion der Werkzeuge. | Sau mỗi khách đều phải khử trùng dụng cụ.
die Unverträglichkeit | sự không dung nạp (thức ăn, hóa chất) | 🤧 | die Unverträglichkeiten | Haben Sie eine Unverträglichkeit gegen bestimmte Haarfarben? | Chị có bị không dung nạp (kích ứng) loại thuốc nhuộm nào không?
die Aufbewahrungspflicht | nghĩa vụ lưu giữ (sổ sách, chứng từ) | 🗄️ | die Aufbewahrungspflichten · 🇦🇹 sổ sách kinh doanh: 7 năm | Für Rechnungen gilt in Österreich eine Aufbewahrungspflicht von sieben Jahren. | Ở Áo hóa đơn phải lưu giữ bảy năm.
die Insolvenz | tình trạng mất khả năng thanh toán, phá sản | 📉 | die Insolvenzen · cũng nói: der Konkurs · nói thường: pleite sein | Der Lieferant hat Insolvenz angemeldet. | Nhà cung cấp đã nộp đơn phá sản.
die Liquidität | khả năng thanh toán (tiền mặt sẵn có) | 💧 | không có số nhiều | Im Jänner ist die Liquidität oft knapp. | Tháng Giêng tiền mặt thường eo hẹp.
die Fixkosten | chi phí cố định | 🏠 | chỉ số nhiều | Miete und Strom gehören zu den Fixkosten. | Tiền thuê và tiền điện thuộc chi phí cố định.
der Nebenjob | việc làm thêm | 🧑‍💼 | die Nebenjobs | Am Wochenende hat sie einen Nebenjob im Café. | Cuối tuần cô ấy làm thêm ở quán cà phê.
die Lehrabschlussprüfung | kỳ thi tốt nghiệp học nghề | 🎓 | die Lehrabschlussprüfungen · 🇦🇹 viết tắt: die LAP · Đức: die Gesellenprüfung | Nach drei Jahren Lehre macht er die Lehrabschlussprüfung. | Sau ba năm học nghề, cậu ấy thi tốt nghiệp nghề.
die Hygienevorschrift | quy định vệ sinh | 🧼 | die Hygienevorschriften (thường dùng số nhiều) | Im Nagelstudio gelten strenge Hygienevorschriften. | Ở tiệm nail có quy định vệ sinh nghiêm ngặt.
`),
}
