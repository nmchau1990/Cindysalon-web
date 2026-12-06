// Từ mới tiếng Đức 2026-12-06 – bám Goethe-Wortliste A1/A2/B1 và 12 lĩnh vực của Integrationskurs (BAMF/ÖIF)
// Chuẩn mỗi từ: danh từ có mạo từ + số nhiều; động từ có ngôi er + Perfekt; 🇦🇹 = cách nói ở Áo; luôn có câu ví dụ.
import { words } from './_parse'

export default {
  A1: words(`
der Apfel | quả táo | 🍎 | die Äpfel | Ich esse jeden Tag einen Apfel. | Mỗi ngày tôi ăn một quả táo.
die Banane | quả chuối | 🍌 | die Bananen | Die Bananen sind heute im Angebot. | Hôm nay chuối đang khuyến mãi.
das Brot | bánh mì | 🍞 | die Brote | Wir kaufen ein Brot beim Bäcker. | Chúng tôi mua một ổ bánh mì ở tiệm bánh.
das Brötchen | bánh mì nhỏ | 🥖 | die Brötchen · 🇦🇹 die Semmel, die Semmeln | Zum Frühstück esse ich zwei Brötchen. | Bữa sáng tôi ăn hai cái bánh mì nhỏ.
die Butter | bơ | 🧈 | không có số nhiều | Ist noch Butter im Kühlschrank? | Trong tủ lạnh còn bơ không?
der Käse | phô mai | 🧀 | die Käse (loại) | Ich möchte 200 Gramm Käse, bitte. | Cho tôi 200 gram phô mai.
das Ei | quả trứng | 🥚 | die Eier | Ich brauche sechs Eier für den Kuchen. | Tôi cần sáu quả trứng để làm bánh.
die Milch | sữa | 🥛 | không có số nhiều | Trinkst du Kaffee mit Milch? | Bạn uống cà phê với sữa không?
das Wasser | nước | 💧 | die Wasser (loại) | Ein Glas Wasser, bitte. | Cho tôi một ly nước.
der Saft | nước ép | 🧃 | die Säfte | Die Kinder trinken gern Apfelsaft. | Bọn trẻ thích uống nước táo.
der Tee | trà | 🍵 | die Tees | Am Abend trinke ich einen Tee. | Buổi tối tôi uống một tách trà.
der Kaffee | cà phê | ☕ | die Kaffees | Möchten Sie einen Kaffee? | Ông/bà muốn một ly cà phê không?
der Reis | gạo, cơm | 🍚 | không có số nhiều | Wir essen fast jeden Tag Reis. | Chúng tôi ăn cơm gần như mỗi ngày.
das Hähnchen | thịt gà | 🍗 | die Hähnchen · 🇦🇹 das Hendl | Heute gibt es Hähnchen mit Reis. | Hôm nay có gà với cơm.
der Fisch | cá | 🐟 | die Fische | Isst du gern Fisch? | Bạn có thích ăn cá không?
die Kartoffel | khoai tây | 🥔 | die Kartoffeln · 🇦🇹 der Erdapfel, die Erdäpfel | Die Kartoffeln kosten zwei Euro. | Khoai tây giá hai euro.
die Tomate | cà chua | 🍅 | die Tomaten · 🇦🇹 der Paradeiser | Ich mache einen Salat mit Tomaten. | Tôi làm món salad cà chua.
die Zwiebel | hành tây | 🧅 | die Zwiebeln | Schneid bitte die Zwiebel. | Thái giúp củ hành nhé.
der Zucker | đường | 🍬 | không có số nhiều | Nehmen Sie Zucker? | Ông/bà có dùng đường không?
das Salz | muối | 🧂 | không có số nhiều | Die Suppe braucht noch Salz. | Món súp cần thêm muối.
das Frühstück | bữa sáng | 🍳 | die Frühstücke | Das Frühstück ist um sieben Uhr. | Bữa sáng lúc bảy giờ.
das Mittagessen | bữa trưa | 🍲 | die Mittagessen | Was gibt es zum Mittagessen? | Trưa nay ăn gì?
das Abendessen | bữa tối | 🍽️ | die Abendessen · 🇦🇹 auch das Nachtmahl | Wir essen um sechs Abendessen. | Chúng tôi ăn tối lúc sáu giờ.
die Küche | nhà bếp | 🍳 | die Küchen | Die Küche ist klein, aber modern. | Nhà bếp nhỏ nhưng hiện đại.
das Badezimmer | phòng tắm | 🛁 | die Badezimmer · kurz: das Bad | Das Badezimmer hat ein Fenster. | Phòng tắm có cửa sổ.
das Schlafzimmer | phòng ngủ | 🛏️ | die Schlafzimmer | Die Wohnung hat zwei Schlafzimmer. | Căn hộ có hai phòng ngủ.
das Wohnzimmer | phòng khách | 🛋️ | die Wohnzimmer | Am Abend sitzen wir im Wohnzimmer. | Buổi tối chúng tôi ngồi ở phòng khách.
das Fenster | cửa sổ | 🪟 | die Fenster | Mach bitte das Fenster zu. | Đóng cửa sổ giúp nhé.
die Tür | cửa ra vào | 🚪 | die Türen | Die Tür ist offen. | Cửa đang mở.
der Tisch | cái bàn | 🍽️ | die Tische | Das Essen steht auf dem Tisch. | Đồ ăn ở trên bàn.
der Stuhl | cái ghế | 🪑 | die Stühle · 🇦🇹 der Sessel = ghế | Nehmen Sie bitte einen Stuhl. | Mời ông/bà lấy ghế ngồi.
das Bett | giường | 🛏️ | die Betten | Das Kind ist schon im Bett. | Đứa bé đã lên giường rồi.
der Boden | sàn nhà | 🧹 | die Böden | Die Tasche liegt auf dem Boden. | Cái túi nằm trên sàn.
die Wand | bức tường | 🧱 | die Wände | An der Wand hängt ein Bild. | Trên tường treo một bức tranh.
der Schlüssel | chìa khóa | 🔑 | die Schlüssel | Ich finde meinen Schlüssel nicht. | Tôi không tìm thấy chìa khóa.
die Tasche | túi | 👜 | die Taschen · 🇦🇹 das Sackerl = túi nilon | Meine Tasche ist im Auto. | Túi của tôi ở trong xe.
der Schuh | chiếc giày | 👟 | die Schuhe | Die Schuhe sind zu klein. | Đôi giày quá nhỏ.
die Jacke | áo khoác | 🧥 | die Jacken | Nimm eine Jacke mit, es ist kalt. | Mang áo khoác theo, trời lạnh đấy.
das Hemd | áo sơ mi | 👔 | die Hemden | Er trägt ein weißes Hemd. | Anh ấy mặc áo sơ mi trắng.
die Hose | quần dài | 👖 | die Hosen | Die Hose passt gut. | Cái quần vừa lắm.
das Kleid | váy liền | 👗 | die Kleider | Das Kleid kostet 49 Euro. | Cái váy giá 49 euro.
die Mütze | mũ len | 🧢 | die Mützen · 🇦🇹 die Haube | Im Winter trage ich eine Mütze. | Mùa đông tôi đội mũ len.
rot | màu đỏ | 🟥 |  | Das Auto ist rot. | Chiếc xe màu đỏ.
blau | màu xanh dương | 🟦 |  | Der Himmel ist blau. | Bầu trời màu xanh.
grün | màu xanh lá | 🟩 |  | Die Ampel ist grün. | Đèn giao thông xanh.
gelb | màu vàng | 🟨 |  | Die Post in Österreich ist gelb. | Bưu điện ở Áo màu vàng.
schwarz | màu đen | ⬛ |  | Ich trinke den Kaffee schwarz. | Tôi uống cà phê đen.
weiß | màu trắng | ⬜ |  | Im Winter ist alles weiß. | Mùa đông mọi thứ đều trắng.
groß | to, cao | 🐘 | größer · am größten | Mein Sohn ist schon groß. | Con trai tôi đã lớn rồi.
klein | nhỏ | 🐭 | kleiner · am kleinsten | Die Wohnung ist zu klein. | Căn hộ quá nhỏ.
neu | mới | ✨ | neuer · am neuesten | Ich habe ein neues Handy. | Tôi có điện thoại mới.
alt | cũ, già | 👴 | älter · am ältesten | Wie alt bist du? | Bạn bao nhiêu tuổi?
heiß | nóng | 🔥 | heißer · am heißesten | Vorsicht, der Tee ist heiß! | Cẩn thận, trà nóng đấy!
kalt | lạnh | 🥶 | kälter · am kältesten | Heute ist es sehr kalt. | Hôm nay trời rất lạnh.
müde | mệt, buồn ngủ | 😩 | müder · am müdesten | Nach der Arbeit bin ich müde. | Sau giờ làm tôi mệt.
Hunger haben | đói | 😋 | ich habe Hunger · hat Hunger gehabt | Hast du Hunger? | Bạn đói không?
Durst haben | khát | 🥤 | ich habe Durst · hat Durst gehabt | Die Kinder haben Durst. | Bọn trẻ khát nước.
der Montag | thứ Hai | 📅 | die Montage · am Montag | Am Montag ist der Salon zu. | Thứ Hai tiệm đóng cửa.
der Dienstag | thứ Ba | 📅 | die Dienstage · am Dienstag | Am Dienstag habe ich einen Termin. | Thứ Ba tôi có hẹn.
der Mittwoch | thứ Tư | 📅 | die Mittwoche · am Mittwoch | Am Mittwoch arbeite ich bis sechs. | Thứ Tư tôi làm đến sáu giờ.
der Donnerstag | thứ Năm | 📅 | die Donnerstage · am Donnerstag | Am Donnerstag gehe ich zum Kurs. | Thứ Năm tôi đi học.
der Freitag | thứ Sáu | 📅 | die Freitage · am Freitag | Am Freitag ist viel los. | Thứ Sáu rất đông.
der Samstag | thứ Bảy | 📅 | die Samstage · am Samstag | Am Samstag kaufen wir ein. | Thứ Bảy chúng tôi đi chợ.
der Sonntag | Chủ nhật | 📅 | die Sonntage · am Sonntag | Am Sonntag sind die Geschäfte zu. | Chủ nhật các cửa hàng đóng cửa.
der Morgen | buổi sáng | 🌅 | die Morgen · am Morgen | Am Morgen trinke ich Kaffee. | Buổi sáng tôi uống cà phê.
der Nachmittag | buổi chiều | 🌤️ | die Nachmittage · am Nachmittag | Am Nachmittag hole ich die Kinder ab. | Buổi chiều tôi đón các con.
der Abend | buổi tối | 🌆 | die Abende · am Abend | Am Abend sehe ich fern. | Buổi tối tôi xem TV.
die Nacht | ban đêm | 🌙 | die Nächte · in der Nacht | Gute Nacht! | Chúc ngủ ngon!
heute | hôm nay | 📍 |  | Heute ist Sonntag. | Hôm nay là Chủ nhật.
morgen | ngày mai | ➡️ |  | Bis morgen! | Hẹn mai gặp!
gestern | hôm qua | ⬅️ |  | Gestern war ich krank. | Hôm qua tôi bị ốm.
die Woche | tuần | 🗓️ | die Wochen | Ich arbeite fünf Tage pro Woche. | Tôi làm năm ngày mỗi tuần.
der Monat | tháng | 🗓️ | die Monate | Die Miete zahle ich jeden Monat. | Tiền nhà tôi trả hằng tháng.
das Jahr | năm | 🗓️ | die Jahre | Ich wohne seit drei Jahren hier. | Tôi sống ở đây đã ba năm.
der Frühling | mùa xuân | 🌸 | die Frühlinge · im Frühling | Im Frühling ist es warm. | Mùa xuân trời ấm.
der Sommer | mùa hè | ☀️ | die Sommer · im Sommer | Im Sommer fahren wir nach Vietnam. | Mùa hè chúng tôi về Việt Nam.
der Herbst | mùa thu | 🍂 | die Herbste · im Herbst | Im Herbst regnet es oft. | Mùa thu hay mưa.
der Winter | mùa đông | ❄️ | die Winter · im Winter | Im Winter schneit es. | Mùa đông có tuyết.
das Wetter | thời tiết | 🌦️ | không có số nhiều | Wie ist das Wetter heute? | Hôm nay thời tiết thế nào?
der Regen | mưa | 🌧️ | không có số nhiều · es regnet | Bei Regen bleiben wir zu Hause. | Trời mưa thì chúng tôi ở nhà.
der Schnee | tuyết | 🌨️ | không có số nhiều · es schneit | Die Kinder spielen im Schnee. | Bọn trẻ chơi trong tuyết.
die Sonne | mặt trời | ☀️ | die Sonnen · die Sonne scheint | Heute scheint die Sonne. | Hôm nay trời nắng.
der Bus | xe buýt | 🚌 | die Busse | Der Bus kommt um acht. | Xe buýt đến lúc tám giờ.
der Zug | tàu hỏa | 🚆 | die Züge | Der Zug nach Linz hat Verspätung. | Tàu đi Linz bị trễ.
das Auto | ô tô | 🚗 | die Autos | Ich fahre mit dem Auto zur Arbeit. | Tôi lái ô tô đi làm.
das Fahrrad | xe đạp | 🚲 | die Fahrräder · 🇦🇹 auch das Radl | Mein Sohn fährt mit dem Fahrrad. | Con trai tôi đi xe đạp.
der Bahnhof | nhà ga | 🚉 | die Bahnhöfe | Wo ist der Bahnhof? | Nhà ga ở đâu?
die Straße | đường phố | 🛣️ | die Straßen | Ich wohne in der Hauptstraße. | Tôi sống ở phố Hauptstraße.
das Geschäft | cửa hàng | 🏪 | die Geschäfte | Das Geschäft öffnet um neun. | Cửa hàng mở lúc chín giờ.
der Supermarkt | siêu thị | 🛒 | die Supermärkte | Ich gehe in den Supermarkt. | Tôi đi siêu thị.
die Apotheke | hiệu thuốc | 💊 | die Apotheken | Die Apotheke ist neben der Bank. | Hiệu thuốc ở cạnh ngân hàng.
die Post | bưu điện | 📮 | không có số nhiều | Ich bringe das Paket zur Post. | Tôi mang gói hàng ra bưu điện.
der Park | công viên | 🌳 | die Parks | Die Kinder spielen im Park. | Bọn trẻ chơi ở công viên.
das Krankenhaus | bệnh viện | 🏥 | die Krankenhäuser · 🇦🇹 auch das Spital | Sie liegt im Krankenhaus. | Cô ấy đang nằm viện.
die Schule | trường học | 🏫 | die Schulen | Die Schule beginnt um acht. | Trường học bắt đầu lúc tám giờ.
der Freund | bạn (nam); bạn trai | 🧑 | die Freunde · die Freundin, die Freundinnen | Das ist mein Freund Minh. | Đây là bạn tôi, Minh.
der Vorname | tên | 🪪 | die Vornamen | Wie ist Ihr Vorname? | Tên của ông/bà là gì?
der Familienname | họ | 🪪 | die Familiennamen · auch der Nachname | Mein Familienname ist Nguyen. | Họ của tôi là Nguyễn.
das Alter | tuổi | 🎂 | không có số nhiều | Alter: 36 Jahre. | Tuổi: 36.
die Telefonnummer | số điện thoại | ☎️ | die Telefonnummern | Wie ist Ihre Telefonnummer? | Số điện thoại của ông/bà là gì?
öffnen | mở | 🔓 | er öffnet · hat geöffnet · 🇦🇹 aufsperren = mở khóa | Wann öffnet der Salon? | Tiệm mở cửa lúc mấy giờ?
schließen | đóng | 🔒 | er schließt · hat geschlossen · 🇦🇹 zusperren = khóa cửa | Wir schließen um 18 Uhr. | Chúng tôi đóng cửa lúc 18 giờ.
kaufen | mua | 🛍️ | er kauft · hat gekauft | Ich kaufe Brot und Milch. | Tôi mua bánh mì và sữa.
bezahlen | trả tiền | 💳 | er bezahlt · hat bezahlt | Kann ich mit Karte bezahlen? | Tôi trả bằng thẻ được không?
essen | ăn | 🍴 | er isst · hat gegessen | Was isst du gern? | Bạn thích ăn gì?
trinken | uống | 🥤 | er trinkt · hat getrunken | Ich trinke keinen Alkohol. | Tôi không uống rượu bia.
schlafen | ngủ | 😴 | er schläft · hat geschlafen | Das Baby schläft schon. | Em bé ngủ rồi.
arbeiten | làm việc | 💼 | er arbeitet · hat gearbeitet | Ich arbeite in einem Friseursalon. | Tôi làm ở một tiệm tóc.
wohnen | sống, ở | 🏠 | er wohnt · hat gewohnt | Wir wohnen in Vyšší Brod. | Chúng tôi sống ở Vyšší Brod.
sprechen | nói | 🗣️ | er spricht · hat gesprochen | Sprechen Sie Deutsch? | Ông/bà nói tiếng Đức không?
lesen | đọc | 📖 | er liest · hat gelesen | Ich lese die Zeitung. | Tôi đọc báo.
schreiben | viết | ✍️ | er schreibt · hat geschrieben | Schreiben Sie bitte Ihren Namen. | Xin viết tên của ông/bà.
hören | nghe | 👂 | er hört · hat gehört | Hören Sie den Dialog. | Hãy nghe đoạn hội thoại.
lernen | học | 📚 | er lernt · hat gelernt | Ich lerne seit einem Jahr Deutsch. | Tôi học tiếng Đức được một năm.
billig | rẻ | 💰 | billiger · am billigsten | Das T-Shirt ist billig. | Cái áo phông này rẻ.
teuer | đắt | 💎 | teurer · am teuersten | Die Wohnung ist zu teuer. | Căn hộ quá đắt.
der Kurs | khóa học | 🎓 | die Kurse | Der Deutschkurs beginnt im Jänner. | Khóa tiếng Đức bắt đầu tháng Giêng.
die Hausaufgabe | bài tập về nhà | 📒 | die Hausaufgaben · 🇦🇹 auch die Hausübung | Hast du die Hausaufgaben gemacht? | Con làm bài tập về nhà chưa?
wiederholen | nhắc lại, ôn lại | 🔁 | er wiederholt · hat wiederholt | Können Sie das bitte wiederholen? | Ông/bà nhắc lại được không?
buchstabieren | đánh vần | 🔤 | er buchstabiert · hat buchstabiert | Können Sie Ihren Namen buchstabieren? | Ông/bà đánh vần tên được không?
`),
  A2: words(`
der Termin | cuộc hẹn | 📅 | die Termine | Ich habe um zehn einen Termin beim Arzt. | Mười giờ tôi có hẹn bác sĩ.
der Kassenbon | biên lai | 🧾 | die Kassenbons · 🇦🇹 die Rechnung, der Kassazettel | Bitte bewahren Sie den Kassenbon auf. | Vui lòng giữ lại biên lai.
das Angebot | hàng khuyến mãi; lời đề nghị | 🏷️ | die Angebote | Der Käse ist diese Woche im Angebot. | Tuần này phô mai khuyến mãi.
die Größe | cỡ, kích thước | 📏 | die Größen | Haben Sie das in Größe 38? | Có cỡ 38 không?
die Umkleidekabine | phòng thử đồ | 🚪 | die Umkleidekabinen | Die Umkleidekabinen sind hinten links. | Phòng thử đồ ở phía sau bên trái.
umtauschen | đổi hàng | 🔄 | er tauscht um · hat umgetauscht | Kann ich die Hose umtauschen? | Tôi đổi cái quần được không?
die Schlange | hàng người xếp; con rắn | 🐍 | die Schlangen · Schlange stehen | An der Kasse ist eine lange Schlange. | Ở quầy tính tiền có hàng dài.
der Nachbar | hàng xóm (nam) | 🏘️ | die Nachbarn · die Nachbarin | Unsere Nachbarn sind sehr nett. | Hàng xóm của chúng tôi rất tốt.
der Vermieter | chủ nhà cho thuê | 🔑 | die Vermieter · die Vermieterin | Der Vermieter repariert die Heizung. | Chủ nhà sửa máy sưởi.
die Miete | tiền thuê nhà | 💶 | die Mieten | Die Miete beträgt 650 Euro. | Tiền thuê là 650 euro.
die Wohnung | căn hộ | 🏢 | die Wohnungen | Wir suchen eine größere Wohnung. | Chúng tôi tìm căn hộ rộng hơn.
die Heizung | hệ thống sưởi | ♨️ | die Heizungen | Die Heizung funktioniert nicht. | Máy sưởi không chạy.
die Waschmaschine | máy giặt | 🧺 | die Waschmaschinen | Die Waschmaschine ist im Keller. | Máy giặt ở dưới tầng hầm.
der Kühlschrank | tủ lạnh | 🧊 | die Kühlschränke | Stell die Milch in den Kühlschrank. | Cất sữa vào tủ lạnh.
der Herd | bếp nấu | 🍳 | die Herde | Der Herd ist noch heiß. | Bếp vẫn còn nóng.
die Möbel | đồ nội thất | 🛋️ | chỉ số nhiều · das Möbelstück | Die Wohnung ist ohne Möbel. | Căn hộ không có đồ nội thất.
der Müll | rác | 🗑️ | không có số nhiều · 🇦🇹 auch der Mist | Bring bitte den Müll raus. | Mang rác ra ngoài giúp nhé.
die Mülltrennung | phân loại rác | ♻️ | không có số nhiều | In Österreich ist Mülltrennung Pflicht. | Ở Áo bắt buộc phân loại rác.
die Kopfschmerzen | đau đầu | 🤕 | chỉ số nhiều | Ich habe starke Kopfschmerzen. | Tôi bị đau đầu nặng.
der Husten | ho | 😷 | không có số nhiều | Seit Montag habe ich Husten. | Từ thứ Hai tôi bị ho.
die Erkältung | cảm lạnh | 🤧 | die Erkältungen | Ich habe eine Erkältung. | Tôi bị cảm lạnh.
das Fieber | sốt | 🌡️ | không có số nhiều | Das Kind hat 39 Grad Fieber. | Đứa bé sốt 39 độ.
das Medikament | thuốc | 💊 | die Medikamente | Nehmen Sie das Medikament nach dem Essen. | Uống thuốc sau khi ăn.
das Rezept | đơn thuốc; công thức nấu ăn | 📋 | die Rezepte | Für dieses Medikament brauchen Sie ein Rezept. | Thuốc này cần có đơn.
der Zahnarzt | nha sĩ | 🦷 | die Zahnärzte · die Zahnärztin | Ich muss zum Zahnarzt. | Tôi phải đi nha sĩ.
der Krankenwagen | xe cứu thương | 🚑 | die Krankenwagen · 🇦🇹 die Rettung (144) | Rufen Sie bitte einen Krankenwagen! | Xin gọi xe cứu thương!
die Krankmeldung | giấy báo ốm | 📄 | die Krankmeldungen · 🇦🇹 die Krankenstandsbestätigung | Ich schicke dem Chef die Krankmeldung. | Tôi gửi giấy báo ốm cho sếp.
die Reise | chuyến đi | 🧳 | die Reisen | Gute Reise! | Chúc chuyến đi tốt đẹp!
der Fahrkartenschalter | quầy bán vé | 🎫 | die Fahrkartenschalter · 🇦🇹 der Ticketschalter | Am Fahrkartenschalter ist niemand. | Ở quầy bán vé không có ai.
das Gleis | đường ray, sân ga | 🚉 | die Gleise | Der Zug fährt von Gleis 3 ab. | Tàu chạy từ đường ray số 3.
die Verspätung | sự chậm trễ | ⏳ | die Verspätungen | Der Bus hat zehn Minuten Verspätung. | Xe buýt trễ mười phút.
die Rückfahrkarte | vé khứ hồi | 🎟️ | die Rückfahrkarten | Eine Rückfahrkarte nach Linz, bitte. | Cho một vé khứ hồi đi Linz.
der Fahrplan | lịch chạy tàu xe | 🗓️ | die Fahrpläne | Laut Fahrplan kommt der Zug um 9.12 Uhr. | Theo lịch tàu đến lúc 9 giờ 12.
das Gepäck | hành lý | 🧳 | không có số nhiều | Wie viel Gepäck haben Sie? | Ông/bà có bao nhiêu hành lý?
der Reisepass | hộ chiếu | 🛂 | die Reisepässe | Mein Reisepass ist abgelaufen. | Hộ chiếu của tôi đã hết hạn.
der Kunde | khách hàng (nam) | 🙋 | die Kunden · die Kundin, die Kundinnen | Die Kundin möchte Strähnchen. | Khách nữ muốn nhuộm highlight.
der Kollege | đồng nghiệp (nam) | 👥 | die Kollegen · die Kollegin | Meine Kollegin ist heute krank. | Đồng nghiệp của tôi hôm nay bị ốm.
der Chef | sếp (nam) | 👔 | die Chefs · die Chefin | Die Chefin macht den Dienstplan. | Bà chủ làm lịch trực.
die Schicht | ca làm việc | ⏰ | die Schichten | Meine Schicht beginnt um sechs. | Ca của tôi bắt đầu lúc sáu giờ.
die Überstunde | giờ làm thêm | ⏱️ | die Überstunden | Diese Woche habe ich fünf Überstunden gemacht. | Tuần này tôi làm thêm năm giờ.
der Urlaub | kỳ nghỉ phép | 🏖️ | die Urlaube · Urlaub machen | Im August mache ich zwei Wochen Urlaub. | Tháng Tám tôi nghỉ phép hai tuần.
das Wochenende | cuối tuần | 🎈 | die Wochenenden · am Wochenende | Schönes Wochenende! | Cuối tuần vui vẻ!
der Geburtstag | sinh nhật | 🎂 | die Geburtstage | Alles Gute zum Geburtstag! | Chúc mừng sinh nhật!
die Hochzeit | đám cưới | 💍 | die Hochzeiten | Wir sind zu einer Hochzeit eingeladen. | Chúng tôi được mời dự đám cưới.
die Einladung | lời mời, thiệp mời | 💌 | die Einladungen | Danke für die Einladung! | Cảm ơn vì lời mời!
feiern | ăn mừng, tổ chức tiệc | 🎉 | er feiert · hat gefeiert | Wir feiern am Samstag Geburtstag. | Thứ Bảy chúng tôi tổ chức sinh nhật.
ausleihen | mượn, cho mượn | 🤝 | er leiht aus · hat ausgeliehen | Kann ich dein Fahrrad ausleihen? | Tôi mượn xe đạp của bạn được không?
vergessen | quên | 🤦 | er vergisst · hat vergessen | Ich habe meinen Schlüssel vergessen. | Tôi quên chìa khóa.
sich erinnern an | nhớ lại | 💭 | er erinnert sich · hat sich erinnert | Erinnerst du dich an unseren Urlaub? | Bạn còn nhớ kỳ nghỉ của chúng ta không?
entscheiden | quyết định | ⚖️ | er entscheidet · hat entschieden | Das musst du selbst entscheiden. | Việc đó bạn phải tự quyết định.
erklären | giải thích | 💬 | er erklärt · hat erklärt | Können Sie mir das erklären? | Ông/bà giải thích cho tôi được không?
reparieren | sửa chữa | 🔧 | er repariert · hat repariert | Der Techniker repariert die Heizung. | Thợ sửa máy sưởi.
liefern | giao hàng | 📦 | er liefert · hat geliefert | Das Sofa wird am Freitag geliefert. | Ghế sofa được giao vào thứ Sáu.
bestellen | đặt hàng, gọi món | 🛒 | er bestellt · hat bestellt | Ich habe die Farbe online bestellt. | Tôi đã đặt thuốc nhuộm trên mạng.
sich beschweren | phàn nàn | 😠 | er beschwert sich · hat sich beschwert | Der Gast beschwert sich über das Essen. | Khách phàn nàn về đồ ăn.
empfehlen | giới thiệu, gợi ý | 👍 | er empfiehlt · hat empfohlen | Können Sie mir einen Arzt empfehlen? | Ông/bà giới thiệu cho tôi một bác sĩ được không?
schon | đã ... rồi | ✔️ |  | Hast du schon gegessen? | Bạn ăn rồi chưa?
noch nicht | chưa | ✖️ |  | Ich habe noch nicht gegessen. | Tôi chưa ăn.
der Elternabend | buổi họp phụ huynh | 👨‍👩‍👧 | die Elternabende | Der Elternabend ist am Dienstag. | Buổi họp phụ huynh vào thứ Ba.
das Zeugnis | học bạ; giấy chứng nhận | 📜 | die Zeugnisse | Im Februar gibt es das Zeugnis. | Tháng Hai có học bạ.
`),
  B1: words(`
die Unterkunft | chỗ ở | 🏨 | die Unterkünfte | Wir suchen eine günstige Unterkunft. | Chúng tôi tìm chỗ ở giá rẻ.
die Kaution | tiền đặt cọc | 💶 | die Kautionen | Die Kaution beträgt drei Monatsmieten. | Tiền cọc bằng ba tháng tiền nhà.
der Mietvertrag | hợp đồng thuê nhà | 📃 | die Mietverträge | Lesen Sie den Mietvertrag genau. | Hãy đọc kỹ hợp đồng thuê nhà.
die Nebenkosten | phí dịch vụ (điện, nước, sưởi) | 💡 | chỉ số nhiều · 🇦🇹 die Betriebskosten | Die Nebenkosten sind im Winter höher. | Mùa đông phí dịch vụ cao hơn.
die Meldebestätigung | giấy xác nhận đăng ký cư trú | 🪪 | die Meldebestätigungen · 🇦🇹 der Meldezettel | Für das Konto brauche ich eine Meldebestätigung. | Để mở tài khoản tôi cần giấy đăng ký cư trú.
die Aufenthaltserlaubnis | giấy phép cư trú | 🛂 | die Aufenthaltserlaubnisse · 🇦🇹 der Aufenthaltstitel | Meine Aufenthaltserlaubnis läuft im März ab. | Giấy phép cư trú của tôi hết hạn tháng Ba.
die Steuererklärung | tờ khai thuế | 🧾 | die Steuererklärungen · 🇦🇹 die Arbeitnehmerveranlagung | Die Steuererklärung mache ich online. | Tôi làm tờ khai thuế trên mạng.
das Einkommen | thu nhập | 💰 | die Einkommen | Mein Einkommen ist im Sommer höher. | Mùa hè thu nhập của tôi cao hơn.
die Ausgabe | khoản chi | 📉 | die Ausgaben | Wir müssen unsere Ausgaben senken. | Chúng ta phải giảm chi tiêu.
selbstständig | tự làm chủ | 🧑‍💼 |  | Seit 2018 bin ich selbstständig. | Từ năm 2018 tôi tự kinh doanh.
der Kundendienst | dịch vụ khách hàng | ☎️ | không có số nhiều | Rufen Sie den Kundendienst an. | Hãy gọi bộ phận chăm sóc khách hàng.
die Beschwerde | lời phàn nàn, khiếu nại | 📢 | die Beschwerden | Ich möchte eine Beschwerde einreichen. | Tôi muốn nộp đơn khiếu nại.
die Garantie | bảo hành | 🛡️ | die Garantien | Der Föhn hat zwei Jahre Garantie. | Máy sấy tóc bảo hành hai năm.
kaputt | hỏng | 💥 |  | Der Föhn ist schon wieder kaputt. | Máy sấy lại hỏng rồi.
der Ersatz | sự thay thế, đồ thay thế | 🔁 | không có số nhiều | Wir schicken Ihnen kostenlos Ersatz. | Chúng tôi gửi hàng thay thế miễn phí.
zuverlässig | đáng tin cậy | 🤝 | zuverlässiger · am zuverlässigsten | Sie ist eine zuverlässige Mitarbeiterin. | Cô ấy là nhân viên đáng tin cậy.
bequem | tiện, thoải mái | 🛋️ | bequemer · am bequemsten | Die Schuhe sind sehr bequem. | Đôi giày rất thoải mái.
die Umwelt | môi trường | 🌍 | không có số nhiều | Wir müssen die Umwelt schützen. | Chúng ta phải bảo vệ môi trường.
die Verschmutzung | sự ô nhiễm | 🏭 | die Verschmutzungen | Die Verschmutzung der Luft ist gefährlich. | Ô nhiễm không khí rất nguy hiểm.
die öffentlichen Verkehrsmittel | giao thông công cộng | 🚋 | chỉ số nhiều · 🇦🇹 die Öffis | Ich fahre mit den öffentlichen Verkehrsmitteln. | Tôi đi bằng phương tiện công cộng.
pendeln | đi làm xa hằng ngày | 🚗 | er pendelt · ist gependelt | Viele Tschechen pendeln nach Österreich. | Nhiều người Séc đi làm qua Áo hằng ngày.
der Stau | tắc đường | 🚦 | die Staus | Auf der Autobahn ist ein langer Stau. | Trên cao tốc tắc đường dài.
die Gemeinde | xã, cộng đồng địa phương | 🏘️ | die Gemeinden | Das Formular bekommen Sie auf der Gemeinde. | Mẫu đơn lấy ở ủy ban xã.
das Ehrenamt | công việc tình nguyện | 🙌 | die Ehrenämter | Sie arbeitet im Ehrenamt beim Roten Kreuz. | Cô ấy làm tình nguyện ở Hội Chữ thập đỏ.
die Fähigkeit | khả năng, kỹ năng | 🧠 | die Fähigkeiten | Welche Fähigkeiten haben Sie? | Ông/bà có những kỹ năng gì?
das Selbstvertrauen | sự tự tin | 💪 | không có số nhiều | Mit Deutsch habe ich mehr Selbstvertrauen. | Biết tiếng Đức tôi tự tin hơn.
verbessern | cải thiện | 📈 | er verbessert · hat verbessert | Ich möchte mein Deutsch verbessern. | Tôi muốn cải thiện tiếng Đức.
erreichen | đạt được; liên lạc được | 🎯 | er erreicht · hat erreicht | Ich habe mein Ziel erreicht. | Tôi đã đạt mục tiêu.
sich leisten | đủ tiền (mua) | 💸 | er leistet sich · hat sich geleistet | Ein neues Auto können wir uns nicht leisten. | Chúng tôi không đủ tiền mua xe mới.
vermeiden | tránh | 🚫 | er vermeidet · hat vermieden | Ich vermeide Fehler im Brief. | Tôi tránh lỗi trong thư.
vorschlagen | đề nghị | 💡 | er schlägt vor · hat vorgeschlagen | Ich schlage vor, dass wir früher anfangen. | Tôi đề nghị chúng ta bắt đầu sớm hơn.
erwähnen | nhắc đến | 🗨️ | er erwähnt · hat erwähnt | Sie hat das Problem nicht erwähnt. | Cô ấy không nhắc đến vấn đề đó.
ersetzen | thay thế | 🔄 | er ersetzt · hat ersetzt | Die Versicherung ersetzt den Schaden. | Bảo hiểm bồi thường thiệt hại.
obwohl | mặc dù (động từ cuối câu) | ↔️ |  | Obwohl es regnet, gehen wir spazieren. | Mặc dù trời mưa, chúng tôi vẫn đi dạo.
trotzdem | tuy vậy (đảo động từ) | ↩️ |  | Es regnet. Trotzdem gehen wir spazieren. | Trời mưa. Dù vậy chúng tôi vẫn đi dạo.
statt | thay vì | 🔀 | + Genitiv, nói: + Dativ | Statt Kaffee trinke ich Tee. | Thay vì cà phê tôi uống trà.
die Anerkennung | sự công nhận (bằng cấp) | ✅ | die Anerkennungen | Die Anerkennung meines Diploms dauert drei Monate. | Việc công nhận bằng của tôi mất ba tháng.
die Weiterbildung | đào tạo nâng cao | 🎓 | die Weiterbildungen | Das AMS bezahlt die Weiterbildung. | AMS trả tiền khóa đào tạo nâng cao.
das Vorstellungsgespräch | buổi phỏng vấn | 🤝 | die Vorstellungsgespräche | Morgen habe ich ein Vorstellungsgespräch. | Mai tôi có buổi phỏng vấn.
die Krankenversicherung | bảo hiểm y tế | 🩺 | die Krankenversicherungen · 🇦🇹 die ÖGK, die e-card | Jeder braucht eine Krankenversicherung. | Ai cũng cần bảo hiểm y tế.
`),
  B2: words(`
verhandeln | đàm phán | 🤝 | er verhandelt · hat verhandelt | Wir verhandeln mit dem Lieferanten über den Preis. | Chúng tôi đàm phán giá với nhà cung cấp.
der Umsatz | doanh thu | 📈 | die Umsätze | Der Umsatz ist im Dezember am höchsten. | Doanh thu cao nhất vào tháng Mười Hai.
der Gewinn | lợi nhuận | 💹 | die Gewinne | Nach Abzug der Kosten bleibt wenig Gewinn. | Trừ chi phí xong lợi nhuận còn ít.
die Gewinnspanne | biên lợi nhuận | 📊 | die Gewinnspannen | Bei Nageldesign ist die Gewinnspanne höher. | Làm móng có biên lợi nhuận cao hơn.
die Rechnung | hóa đơn | 🧾 | die Rechnungen | Bitte begleichen Sie die Rechnung innerhalb von 14 Tagen. | Vui lòng thanh toán hóa đơn trong 14 ngày.
die Frist | thời hạn, hạn chót | ⏰ | die Fristen | Die Frist endet am 31. März. | Thời hạn kết thúc ngày 31 tháng Ba.
der Auftraggeber | bên đặt hàng, khách giao việc | 🏢 | die Auftraggeber | Der Auftraggeber verlangt eine Rechnung. | Bên đặt hàng yêu cầu hóa đơn.
auslagern | thuê ngoài | 📤 | er lagert aus · hat ausgelagert | Die Buchhaltung haben wir ausgelagert. | Chúng tôi thuê ngoài phần kế toán.
machbar | khả thi | ✅ |  | Ist das bis Freitag machbar? | Đến thứ Sáu có làm kịp không?
nachhaltig | bền vững | ♻️ | nachhaltiger · am nachhaltigsten | Wir verwenden nachhaltige Produkte. | Chúng tôi dùng sản phẩm bền vững.
wettbewerbsfähig | có sức cạnh tranh | 🏁 |  | Unsere Preise sind wettbewerbsfähig. | Giá của chúng tôi có sức cạnh tranh.
einheitlich | đồng nhất, thống nhất | 🟰 |  | Alle Mitarbeiter tragen einheitliche Kleidung. | Mọi nhân viên mặc đồng phục.
entscheidend | then chốt | 🔑 |  | Der Standort ist entscheidend für den Erfolg. | Vị trí là yếu tố then chốt để thành công.
erheblich | đáng kể | ⬆️ |  | Die Kosten sind erheblich gestiegen. | Chi phí đã tăng đáng kể.
befristet | có thời hạn (hợp đồng) | ⌛ | ↔ unbefristet | Der Vertrag ist auf ein Jahr befristet. | Hợp đồng có thời hạn một năm.
die Kündigung | sự chấm dứt hợp đồng | ✂️ | die Kündigungen | Die Kündigung muss schriftlich erfolgen. | Việc chấm dứt hợp đồng phải bằng văn bản.
das Mitarbeitergespräch | buổi trao đổi đánh giá nhân viên | 🗣️ | die Mitarbeitergespräche | Im Mitarbeitergespräch sprechen wir über Ziele. | Trong buổi đánh giá chúng tôi bàn về mục tiêu.
die Beförderung | sự thăng chức | 🎖️ | die Beförderungen | Nach zwei Jahren bekam sie eine Beförderung. | Sau hai năm cô ấy được thăng chức.
die Arbeitsbelastung | khối lượng công việc | 🏋️ | die Arbeitsbelastungen | Vor Weihnachten ist die Arbeitsbelastung hoch. | Trước Giáng sinh khối lượng công việc lớn.
das Burnout | kiệt sức vì công việc | 🔋 | die Burnouts | Zu viele Überstunden können zu einem Burnout führen. | Làm thêm quá nhiều có thể dẫn tới kiệt sức.
berücksichtigen | tính đến, xem xét | 🧮 | er berücksichtigt · hat berücksichtigt | Wir haben Ihre Wünsche berücksichtigt. | Chúng tôi đã tính đến mong muốn của ông/bà.
durchführen | thực hiện | ⚙️ | er führt durch · hat durchgeführt | Die Kontrolle wird jährlich durchgeführt. | Việc kiểm tra được thực hiện hằng năm.
verschieben | hoãn lại, dời | ⏩ | er verschiebt · hat verschoben | Können wir den Termin verschieben? | Chúng ta dời lịch hẹn được không?
sich etwas einfallen lassen | nghĩ ra (cách) | 💡 | er lässt sich einfallen · hat sich einfallen lassen | Wir müssen uns etwas einfallen lassen. | Chúng ta phải nghĩ ra cách gì đó.
prüfen | kiểm tra, xem xét | 🔍 | er prüft · hat geprüft | Bitte prüfen Sie die Rechnung. | Vui lòng kiểm tra hóa đơn.
hinweisen auf | lưu ý, chỉ ra | 👉 | er weist hin · hat hingewiesen | Ich möchte auf einen Fehler hinweisen. | Tôi muốn lưu ý một lỗi.
dennoch | dù vậy (trang trọng) | ↩️ |  | Die Lage ist schwierig, dennoch sind wir optimistisch. | Tình hình khó khăn, dù vậy chúng tôi vẫn lạc quan.
während | trong khi (đối lập; trong lúc) | ⏸️ | Konjunktion: động từ cuối câu | Sie arbeitet, während er die Kinder abholt. | Cô ấy làm việc trong khi anh ấy đón con.
außerdem | hơn nữa | ➕ |  | Der Salon ist modern, außerdem liegt er zentral. | Tiệm hiện đại, hơn nữa lại ở trung tâm.
die Voraussetzung | điều kiện tiên quyết | 📌 | die Voraussetzungen | Deutsch B1 ist Voraussetzung für die Staatsbürgerschaft. | Tiếng Đức B1 là điều kiện để nhập quốc tịch.
`),
}
