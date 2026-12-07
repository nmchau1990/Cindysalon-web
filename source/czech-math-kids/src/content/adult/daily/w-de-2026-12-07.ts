// Từ mới tiếng Đức 2026-12-07 – bám Goethe-Wortliste A1/A2/B1, Zertifikat B2 và 12 lĩnh vực Integrationskurs (BAMF/ÖIF)
// Chuẩn mỗi từ: danh từ có mạo từ + số nhiều; động từ có ngôi er + Perfekt; 🇦🇹 = cách nói ở Áo; luôn có câu ví dụ.
import { words } from './_parse'

export default {
  A1: words(`
die Adresse | địa chỉ | 🏠 | die Adressen | Wie ist Ihre Adresse, bitte? | Xin cho biết địa chỉ của ông/bà?
der Ausweis | giấy tờ tùy thân | 🪪 | die Ausweise | Haben Sie einen Ausweis dabei? | Ông/bà có mang giấy tờ tùy thân không?
die Arbeit | công việc, chỗ làm | 💼 | die Arbeiten | Ich gehe um acht Uhr zur Arbeit. | Tôi đi làm lúc tám giờ.
die Ampel | đèn giao thông | 🚦 | die Ampeln | Die Ampel ist rot, wir warten. | Đèn đỏ, chúng ta chờ.
der Ausgang | lối ra | 🚪 | die Ausgänge | Wo ist der Ausgang, bitte? | Làm ơn cho hỏi lối ra ở đâu?
der Eingang | lối vào | 🚪 | die Eingänge | Der Eingang ist neben der Apotheke. | Lối vào ở cạnh hiệu thuốc.
die Straßenbahn | tàu điện (trong phố) | 🚋 | die Straßenbahnen · 🇦🇹 ở Wien hay gọi: die Bim | Ich fahre mit der Straßenbahn zur Arbeit. | Tôi đi tàu điện đến chỗ làm.
die Hand | bàn tay | ✋ | die Hände | Waschen Sie sich bitte die Hände. | Ông/bà vui lòng rửa tay.
der Zahn | cái răng | 🦷 | die Zähne | Mein Zahn tut weh. | Răng tôi bị đau.
das Haar | sợi tóc, tóc | 💇 | die Haare (thường dùng số nhiều) | Sie hat lange, schwarze Haare. | Cô ấy có mái tóc dài, đen.
die Kasse | quầy thu ngân | 💶 | die Kassen · 🇦🇹 die Kassa | Bitte zahlen Sie an der Kasse. | Vui lòng thanh toán ở quầy thu ngân.
der Aufzug | thang máy | 🛗 | die Aufzüge · 🇦🇹 thường nói: der Lift | Der Aufzug ist leider kaputt. | Tiếc là thang máy bị hỏng.
verstehen | hiểu | 💡 | er versteht · hat verstanden | Entschuldigung, das habe ich nicht verstanden. | Xin lỗi, tôi không hiểu câu đó.
warten | chờ, đợi | ⏳ | er wartet · hat gewartet · warten auf + Akk | Bitte warten Sie hier einen Moment. | Vui lòng chờ ở đây một lát.
suchen | tìm | 🔍 | er sucht · hat gesucht | Wir suchen eine Wohnung in Linz. | Chúng tôi đang tìm một căn hộ ở Linz.
`),
  A2: words(`
die Bescheinigung | giấy chứng nhận | 📄 | die Bescheinigungen | Ich brauche eine Bescheinigung vom Arbeitgeber. | Tôi cần giấy chứng nhận của chủ lao động.
die Sprechstunde | giờ khám, giờ tiếp khách | 🕘 | die Sprechstunden · 🇦🇹 bác sĩ: die Ordinationszeiten | Die Sprechstunde ist von acht bis zwölf Uhr. | Giờ khám từ tám đến mười hai giờ.
der Schalter | quầy giao dịch | 🏦 | die Schalter | Bitte gehen Sie zu Schalter drei. | Mời ông/bà đến quầy số ba.
die Quittung | giấy biên nhận | 🧾 | die Quittungen | Kann ich bitte eine Quittung bekommen? | Cho tôi xin giấy biên nhận được không?
die Firma | công ty | 🏢 | die Firmen | Mein Mann arbeitet bei einer kleinen Firma. | Chồng tôi làm cho một công ty nhỏ.
der Lohn | tiền công | 💶 | die Löhne | Der Lohn kommt am Monatsende. | Tiền công được trả vào cuối tháng.
der Hausmeister | người trông coi tòa nhà | 🧰 | die Hausmeister | Die Heizung ist kaputt, ich rufe den Hausmeister an. | Lò sưởi hỏng, tôi gọi người trông coi tòa nhà.
der Balkon | ban công | 🌿 | die Balkone · cũng: die Balkons | Die Wohnung hat einen kleinen Balkon. | Căn hộ có một ban công nhỏ.
das Pflaster | băng dán cá nhân | 🩹 | die Pflaster | Ich habe mich geschnitten. Hast du ein Pflaster? | Tôi bị đứt tay. Bạn có băng dán không?
der Rabatt | sự giảm giá | 🏷️ | die Rabatte | Stammkunden bekommen zehn Prozent Rabatt. | Khách quen được giảm mười phần trăm.
der Brief | lá thư | ✉️ | die Briefe | Ich habe einen Brief vom Amt bekommen. | Tôi nhận được một lá thư của cơ quan nhà nước.
die E-Mail | thư điện tử | 📧 | die E-Mails · 🇦🇹 cũng nói: das E-Mail | Schicken Sie mir bitte eine E-Mail. | Ông/bà vui lòng gửi cho tôi một email.
der Führerschein | bằng lái xe | 🚗 | die Führerscheine | Ich mache gerade den Führerschein. | Tôi đang học lấy bằng lái xe.
tanken | đổ xăng | ⛽ | er tankt · hat getankt | Vor der Fahrt muss ich noch tanken. | Trước khi đi tôi còn phải đổ xăng.
schneiden | cắt | ✂️ | er schneidet · hat geschnitten | Soll ich die Haare kürzer schneiden? | Tôi cắt tóc ngắn hơn nhé?
`),
  B1: words(`
die Sozialversicherung | bảo hiểm xã hội | 🛡️ | die Sozialversicherungen | Der Arbeitgeber meldet Sie bei der Sozialversicherung an. | Chủ lao động đăng ký bảo hiểm xã hội cho bạn.
die Lohnabrechnung | phiếu lương | 🧾 | die Lohnabrechnungen | Prüfen Sie jeden Monat Ihre Lohnabrechnung. | Hãy kiểm tra phiếu lương mỗi tháng.
der Tarifvertrag | thỏa ước lao động tập thể | 📜 | die Tarifverträge · 🇦🇹 der Kollektivvertrag (KV) | Der Tarifvertrag regelt Lohn und Urlaub. | Thỏa ước tập thể quy định lương và ngày nghỉ.
die Krankenkasse | quỹ bảo hiểm y tế (cơ quan) | 🏥 | die Krankenkassen · 🇦🇹 nay là ÖGK (Österreichische Gesundheitskasse) | Die Krankenkasse bezahlt die Behandlung. | Quỹ bảo hiểm y tế trả tiền điều trị.
der Hausarzt | bác sĩ gia đình | 🩺 | die Hausärzte · 🇦🇹 cũng: der praktische Arzt | Bei Fieber gehe ich zuerst zum Hausarzt. | Khi bị sốt, tôi đến bác sĩ gia đình trước.
der Facharzt | bác sĩ chuyên khoa | 👨‍⚕️ | die Fachärzte · nữ: die Fachärztin | Der Hausarzt überweist mich zum Facharzt. | Bác sĩ gia đình chuyển tôi đến bác sĩ chuyên khoa.
die Nachbarschaft | khu hàng xóm | 🏘️ | die Nachbarschaften | In unserer Nachbarschaft wohnen viele Familien. | Khu chúng tôi có nhiều gia đình sinh sống.
die Hausordnung | nội quy tòa nhà | 📋 | die Hausordnungen | Laut Hausordnung ist ab 22 Uhr Ruhe. | Theo nội quy tòa nhà, từ 22 giờ phải giữ yên lặng.
die Reklamation | khiếu nại hàng lỗi | 📦 | die Reklamationen | Für eine Reklamation brauchen Sie den Kassenbon. | Muốn khiếu nại hàng lỗi, bạn cần hóa đơn mua hàng.
die Sendung | chương trình phát sóng; bưu phẩm | 📺 | die Sendungen | Die Sendung beginnt um acht Uhr. | Chương trình bắt đầu lúc tám giờ.
das Zertifikat | chứng chỉ | 📜 | die Zertifikate | Nach dem Kurs bekommen Sie ein Zertifikat. | Sau khóa học, bạn nhận được chứng chỉ.
das Praktikum | đợt thực tập | 🧑‍🎓 | die Praktika | Meine Tochter macht ein Praktikum im Salon. | Con gái tôi đang thực tập ở tiệm.
verlängern | gia hạn | 🔄 | er verlängert · hat verlängert | Ich muss meinen Aufenthaltstitel verlängern. | Tôi phải gia hạn giấy phép cư trú.
sich kümmern um | chăm lo, lo liệu | 🤲 | er kümmert sich um + Akk · hat sich gekümmert | Wer kümmert sich heute um die Kinder? | Hôm nay ai trông bọn trẻ?
sich gewöhnen an | quen với | 🔁 | er gewöhnt sich an + Akk · hat sich gewöhnt | Ich habe mich an das Wetter gewöhnt. | Tôi đã quen với thời tiết.
`),
  B2: words(`
der Gewerbeschein | giấy phép kinh doanh | 📄 | die Gewerbescheine · 🇦🇹 chính thức: die Gewerbeberechtigung | Für einen Friseursalon brauchen Sie einen Gewerbeschein. | Để mở tiệm tóc, bạn cần giấy phép kinh doanh.
die Buchhaltung | sổ sách kế toán | 📊 | die Buchhaltungen (hiếm) | Die Buchhaltung macht unser Steuerberater. | Sổ sách kế toán do người tư vấn thuế của chúng tôi làm.
der Steuerberater | người tư vấn thuế | 🧮 | die Steuerberater · nữ: die Steuerberaterin | Der Steuerberater erledigt unsere Steuererklärung. | Người tư vấn thuế lo tờ khai thuế cho chúng tôi.
die Umsatzsteuer | thuế giá trị gia tăng | 💶 | die Umsatzsteuern (hiếm) · đời thường: die Mehrwertsteuer | In Österreich beträgt die Umsatzsteuer meist 20 Prozent. | Ở Áo, thuế giá trị gia tăng thường là 20 phần trăm.
die Registrierkasse | máy tính tiền (có đăng ký) | 🧾 | die Registrierkassen | Ab einem bestimmten Umsatz ist eine Registrierkasse Pflicht. | Từ một mức doanh thu nhất định thì bắt buộc có máy tính tiền.
der Beleg | chứng từ | 🧾 | die Belege | In Österreich muss jeder Kunde einen Beleg bekommen. | Ở Áo, mọi khách hàng đều phải được nhận chứng từ.
die Kalkulation | sự tính giá thành | 🧮 | die Kalkulationen | Eine genaue Kalkulation schützt vor Verlusten. | Tính giá kỹ giúp tránh thua lỗ.
der Stammkunde | khách quen | 🤝 | die Stammkunden · nữ: die Stammkundin | Die meisten Stammkunden kommen aus Oberösterreich. | Phần lớn khách quen đến từ Thượng Áo.
der Wettbewerb | sự cạnh tranh | 🏁 | die Wettbewerbe | Der Wettbewerb unter Nagelstudios ist groß. | Cạnh tranh giữa các tiệm nail rất lớn.
die Haftung | trách nhiệm pháp lý | ⚖️ | thường không có số nhiều | Für Garderobe wird keine Haftung übernommen. | Không chịu trách nhiệm về quần áo, đồ gửi.
die Einwilligung | sự đồng ý (chính thức) | ✍️ | die Einwilligungen | Für Fotos brauchen wir Ihre schriftliche Einwilligung. | Để chụp ảnh, chúng tôi cần ông/bà đồng ý bằng văn bản.
die Gewährleistung | bảo hành theo luật | 🛠️ | die Gewährleistungen (hiếm) | Die Gewährleistung beträgt in Österreich zwei Jahre. | Ở Áo, bảo hành theo luật là hai năm.
die Förderung | tiền hỗ trợ (nhà nước) | 💶 | die Förderungen | Für manche Kurse gibt es eine Förderung. | Một số khóa học có tiền hỗ trợ.
beantragen | nộp đơn xin | 📝 | er beantragt · hat beantragt | Die Förderung können Sie online beantragen. | Bạn có thể xin tiền hỗ trợ qua mạng.
sich spezialisieren auf | chuyên về | 🎯 | er spezialisiert sich auf + Akk · hat sich spezialisiert | Wir haben uns auf Gelnägel spezialisiert. | Chúng tôi chuyên làm móng gel.
`),
}
