// Từ mới tiếng Đức 2026-12-15 – bám Goethe-Wortliste A1/A2/B1, Zertifikat B2 và 12 lĩnh vực Integrationskurs (BAMF/ÖIF)
// Chuẩn mỗi từ: danh từ có mạo từ + số nhiều; động từ có ngôi er + Perfekt; 🇦🇹 = cách nói ở Áo; luôn có câu ví dụ.
import { words } from './_parse'

export default {
  A1: words(`
das Restaurant | nhà hàng | 🍽️ | die Restaurants · 🇦🇹 quán ăn kiểu Áo: das Gasthaus | Am Samstag essen wir im Restaurant. | Thứ Bảy chúng tôi ăn ở nhà hàng.
das Mädchen | cô bé, bé gái | 👧 | die Mädchen · luôn là „das“ | Das Mädchen möchte kurze Haare. | Cô bé muốn để tóc ngắn.
der Junge | cậu bé, bé trai | 👦 | die Jungen · den Jungen (khi là người bị tác động) · 🇦🇹 der Bub, die Buben | Der Junge ist sieben Jahre alt. | Cậu bé bảy tuổi.
die Blume | bông hoa | 🌸 | die Blumen | Die Kundin bringt uns Blumen mit. | Chị khách mang hoa đến cho chúng tôi.
das Bild | bức tranh, tấm hình | 🖼️ | die Bilder | An der Wand hängt ein schönes Bild. | Trên tường treo một bức tranh đẹp.
der Computer | máy tính | 💻 | die Computer | Der Termin steht im Computer. | Lịch hẹn có trong máy tính.
die Zeit | thời gian | ⏳ | die Zeiten · Zeit haben = có thời gian, rảnh | Haben Sie morgen Zeit? | Ngày mai ông/bà có thời gian không?
der Herr | ông, quý ông | 🤵 | die Herren · Herrn Huber (sau bei, mit, für…) | Herr Huber kommt heute um drei Uhr. | Ông Huber đến lúc ba giờ hôm nay.
rauchen | hút thuốc | 🚬 | er raucht · hat geraucht | Hier dürfen Sie leider nicht rauchen. | Tiếc là ông/bà không được hút thuốc ở đây.
tanzen | nhảy, khiêu vũ | 💃 | er tanzt · hat getanzt | Meine Tochter tanzt sehr gern. | Con gái tôi rất thích nhảy.
abfahren | khởi hành (tàu, xe) | 🚆 | er fährt ab · ist abgefahren · động từ tách | Der Zug nach Linz fährt um acht Uhr ab. | Tàu đi Linz khởi hành lúc tám giờ.
schnell | nhanh | 🏃 | schneller · am schnellsten | Mit dem Auto geht es schneller. | Đi ô tô thì nhanh hơn.
langsam | chậm | 🐢 | langsamer · am langsamsten | Bitte sprechen Sie langsam. | Xin ông/bà nói chậm.
richtig | đúng | ✅ | ngược lại: falsch | Ist die Adresse so richtig? | Địa chỉ như vậy có đúng không?
falsch | sai, nhầm | ❌ | ngược lại: richtig | Die Telefonnummer ist leider falsch. | Tiếc là số điện thoại bị sai.
`),
  A2: words(`
der Spielplatz | sân chơi trẻ em | 🛝 | die Spielplätze | Die Kinder spielen am Nachmittag auf dem Spielplatz. | Buổi chiều bọn trẻ chơi ở sân chơi.
der Kinderwagen | xe đẩy trẻ em | 👶 | die Kinderwagen · 🇦🇹 số nhiều hay nói: die Kinderwägen | Sie können den Kinderwagen hier abstellen. | Chị có thể để xe đẩy ở đây.
die Windel | tã, bỉm | 🧷 | die Windeln | Wir brauchen noch Windeln und Milch. | Chúng tôi còn cần tã và sữa.
der Stock | tầng (trong tòa nhà) | 🏢 | die Stockwerke (hoặc sau số: drei Stock) · im ersten Stock = ở tầng một, trên tầng trệt | Die Ordination ist im zweiten Stock. | Phòng khám ở tầng hai, trên tầng trệt.
das Regal | cái kệ, giá để đồ | 🗄️ | die Regale | Die Shampoos stehen oben im Regal. | Dầu gội để ở phía trên kệ.
das Kissen | cái gối | 🛏️ | die Kissen · 🇦🇹 der Polster, die Pölster | Im Hotel gab es nur ein Kissen. | Ở khách sạn chỉ có một cái gối.
der Anschluss | chuyến nối tiếp; đường kết nối (điện thoại, mạng) | 🔗 | die Anschlüsse | In Linz haben Sie Anschluss nach Wien. | Ở Linz ông/bà có chuyến nối đi Viên.
das Fundbüro | phòng đồ thất lạc | 🧤 | die Fundbüros · 🇦🇹 cũng nói: das Fundamt | Fragen Sie wegen der Tasche im Fundbüro. | Ông/bà hỏi về cái túi ở phòng đồ thất lạc nhé.
der Bart | râu | 🧔 | die Bärte | Soll ich Ihnen auch den Bart schneiden? | Tôi cắt cả râu cho ông nhé?
rasieren | cạo (râu, lông) | 🪒 | er rasiert · hat rasiert · sich rasieren = tự cạo râu | Mein Mann rasiert sich jeden Morgen. | Sáng nào chồng tôi cũng cạo râu.
der Finger | ngón tay | ☝️ | die Finger | Ich habe mich in den Finger geschnitten. | Tôi bị đứt ngón tay.
das Knie | đầu gối | 🦵 | die Knie | Mein Knie tut beim Gehen weh. | Đầu gối tôi đau khi đi lại.
die Haut | da | 🧴 | die Häute, thường chỉ dùng số ít | Die Creme ist gut für trockene Haut. | Kem này tốt cho da khô.
einschalten | bật (máy, đèn) | 💡 | er schaltet ein · hat eingeschaltet · động từ tách · 🇦🇹 hay nói: aufdrehen · ngược lại: ausschalten | Können Sie bitte das Licht einschalten? | Anh/chị bật đèn giúp tôi được không?
sich ausruhen | nghỉ ngơi | 🛋️ | er ruht sich aus · hat sich ausgeruht · động từ tách, phản thân | Nach der Arbeit ruhe ich mich aus. | Sau giờ làm tôi nghỉ ngơi.
`),
  B1: words(`
die Rezeptgebühr | phí mỗi hộp thuốc kê đơn (Áo) | 💊 | die Rezeptgebühren · 🇦🇹 từ Áo · Đức: die Zuzahlung | In der Apotheke zahle ich nur die Rezeptgebühr. | Ở hiệu thuốc tôi chỉ trả phí thuốc kê đơn.
die Tagesmutter | người trông trẻ tại nhà mình | 👩‍🍼 | die Tagesmütter | Meine Tochter geht dreimal pro Woche zur Tagesmutter. | Con gái tôi đến nhà người trông trẻ ba lần mỗi tuần.
die Zusage | lời nhận lời, sự đồng ý (được nhận việc) | 👍 | die Zusagen · ngược lại: die Absage | Gestern habe ich die Zusage für die Stelle bekommen. | Hôm qua tôi nhận được tin được nhận vào làm.
die Absage | lời từ chối; sự hủy | 👎 | die Absagen · ngược lại: die Zusage | Nach dem Vorstellungsgespräch bekam er leider eine Absage. | Tiếc là sau buổi phỏng vấn anh ấy bị từ chối.
die Panne | sự cố hỏng xe, hỏng máy giữa chừng | 🚗 | die Pannen · eine Panne haben | Wir hatten auf der Autobahn eine Panne. | Chúng tôi bị hỏng xe trên đường cao tốc.
der Reifen | lốp xe | 🛞 | die Reifen · der Winterreifen = lốp mùa đông | Im November lasse ich die Reifen wechseln. | Tháng Mười một tôi cho thay lốp.
der Kindersitz | ghế trẻ em (trên xe) | 💺 | die Kindersitze | Kleine Kinder müssen im Auto im Kindersitz sitzen. | Trẻ nhỏ đi ô tô phải ngồi ghế trẻ em.
der Zeuge | nhân chứng (nam) | 👀 | die Zeugen · den, dem Zeugen (thêm -n) · nữ: die Zeugin, die Zeuginnen | Die Polizei sucht Zeugen für den Unfall. | Cảnh sát tìm nhân chứng của vụ tai nạn.
die Anzeige | đơn trình báo (công an); mẩu quảng cáo | 🚓 | die Anzeigen · Anzeige erstatten = trình báo | Nach dem Diebstahl haben wir Anzeige erstattet. | Sau vụ trộm, chúng tôi đã trình báo cảnh sát.
die Stromrechnung | hóa đơn tiền điện | ⚡ | die Stromrechnungen | Die Stromrechnung ist höher als im letzten Jahr. | Hóa đơn tiền điện cao hơn năm ngoái.
der Zähler | đồng hồ đo (điện, nước, gas) | 📟 | die Zähler · den Zähler ablesen = đọc chỉ số đồng hồ | Der Zähler wird einmal im Jahr abgelesen. | Đồng hồ được đọc chỉ số mỗi năm một lần.
die Ernährung | chế độ ăn uống, dinh dưỡng | 🥗 | không có số nhiều | Eine gesunde Ernährung ist auch für die Haare wichtig. | Ăn uống lành mạnh cũng quan trọng cho tóc.
sich lohnen | đáng, bõ công | 💰 | es lohnt sich · hat sich gelohnt | Der Deutschkurs hat sich wirklich gelohnt. | Khóa học tiếng Đức thật sự đáng công.
verzichten auf | từ bỏ, không dùng đến (cái gì) | 🙅 | er verzichtet · hat verzichtet · auf + Akkusativ (vật bị tác động) | Im Moment verzichten wir auf ein zweites Auto. | Hiện giờ chúng tôi không mua xe thứ hai.
überzeugen | thuyết phục | 🗣️ | er überzeugt · hat überzeugt · không tách · überzeugt sein von + Dativ = tin chắc vào | Ihr Angebot hat mich überzeugt. | Lời chào giá của ông/bà đã thuyết phục được tôi.
`),
  B2: words(`
die Filiale | chi nhánh | 🏪 | die Filialen | Wir eröffnen im Frühjahr eine zweite Filiale. | Mùa xuân chúng tôi mở chi nhánh thứ hai.
das Sortiment | các mặt hàng đang bán | 🧴 | die Sortimente | Wir haben neue Pflegeprodukte im Sortiment. | Chúng tôi có sản phẩm chăm sóc mới trong danh mục hàng.
das Eigenkapital | vốn tự có | 🏦 | thường không dùng số nhiều · ngược lại: das Fremdkapital | Ohne Eigenkapital gibt die Bank keinen Kredit. | Không có vốn tự có, ngân hàng không cho vay.
die Bürgschaft | sự bảo lãnh (nợ) | 🖋️ | die Bürgschaften · người bảo lãnh: der Bürge | Für den Kredit verlangt die Bank eine Bürgschaft. | Với khoản vay này, ngân hàng đòi có bảo lãnh.
die Ablöse | tiền sang nhượng (nội thất khi thuê lại nhà, tiệm) | 🔑 | die Ablösen · 🇦🇹 rất hay gặp trong tin cho thuê | Der Vormieter verlangt eine Ablöse für die Küche. | Người thuê trước đòi tiền sang nhượng cho bộ bếp.
die Stornogebühr | phí hủy (lịch, đặt chỗ) | 🚫 | die Stornogebühren · động từ: stornieren · 🇦🇹 tính tiền: verrechnen (Đức: berechnen) | Bei kurzfristiger Absage verrechnen wir eine Stornogebühr. | Nếu hủy sát giờ, chúng tôi tính phí hủy.
die Auslastung | mức độ kín lịch, kín chỗ; công suất sử dụng | 📊 | thường không dùng số nhiều | Im Jänner ist die Auslastung im Salon niedrig. | Tháng Giêng tiệm ít kín lịch.
die Fachkraft | người lao động có tay nghề | 👩‍🔧 | die Fachkräfte | Gute Fachkräfte sind in dieser Branche schwer zu finden. | Trong ngành này khó tìm được người có tay nghề giỏi.
die Bilanz | bảng cân đối kế toán; sự tổng kết | 📑 | die Bilanzen · Bilanz ziehen = tổng kết, nhìn lại | Die Bilanz für das letzte Jahr ist positiv. | Bảng cân đối của năm ngoái khả quan.
einstellen | tuyển (nhân viên); điều chỉnh (máy); ngừng | 🤝 | er stellt ein · hat eingestellt · động từ tách | Wir möchten eine zweite Kosmetikerin einstellen. | Chúng tôi muốn tuyển thêm một thợ làm đẹp.
entlassen | cho thôi việc, đuổi việc | 📤 | er entlässt · hat entlassen · 🇦🇹 theo luật Áo: đuổi ngay vì lỗi nặng; cho nghỉ bình thường có báo trước: kündigen | Er wurde wegen Diebstahls fristlos entlassen. | Anh ta bị đuổi việc ngay lập tức vì ăn cắp.
einarbeiten | hướng dẫn (nhân viên mới) làm quen việc | 🧑‍🏫 | er arbeitet ein · hat eingearbeitet · động từ tách · sich einarbeiten = tự làm quen việc | Wer arbeitet die neue Kollegin ein? | Ai hướng dẫn việc cho chị đồng nghiệp mới?
einschätzen | đánh giá, ước lượng | 🤔 | er schätzt ein · hat eingeschätzt · động từ tách | Wie schätzen Sie die Kosten für den Umbau ein? | Ông/bà ước lượng chi phí sửa sang thế nào?
voraussichtlich | dự kiến | 🗓️ | không có so sánh hơn | Der Umbau dauert voraussichtlich zwei Wochen. | Việc sửa sang dự kiến kéo dài hai tuần.
vorübergehend | tạm thời | ⏸️ | không có so sánh hơn · ngược lại: dauerhaft | Der Salon ist wegen Umbaus vorübergehend geschlossen. | Tiệm tạm thời đóng cửa vì sửa sang.
`),
}
