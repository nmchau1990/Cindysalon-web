import { parseItems } from '../more/parse'

export default {
  'cz1-letters': parseItems(`
# easy
Kolik písmen má slovo „les“? | Từ „les“ (rừng) có mấy chữ cái? | 3 | 2; 4 | l – e – s là 3 chữ cái.
Které písmeno je ve slově „kos“ uprostřed? | Chữ cái nào ở giữa từ „kos“ (chim sáo)? | o | k; s | k – o – s, chữ ở giữa là o.
# medium
Které slovo začíná stejnou slabikou jako „lopata“? | Từ nào bắt đầu bằng cùng âm tiết với „lopata“ (cái xẻng)? | loďka | lavice; kopec | lo-pa-ta và loď-ka đều bắt đầu bằng lo.
# hard
Ve slově „les“ vyměníme první písmeno za P. Jaké slovo vznikne? | Đổi chữ cái đầu của „les“ thành P. Được từ gì? | pes | lev; ples | P thay cho L: p – e – s = pes (con chó).
`),
  'p1-school': parseItems(`
# easy
Co si dáme do penálu? | Con để gì vào hộp bút? | tužky a pastelky | talíř a lžíci; bačkory | Hộp bút để đựng bút chì, bút màu.
# medium
Co uděláš, když nevíš odpověď na otázku paní učitelky? | Con làm gì khi không biết câu trả lời cô hỏi? | řeknu, že nevím, nebo se zeptám | začnu křičet na spolužáka; odejdu ze třídy | Không biết thì nói thật hoặc hỏi lại, không sao cả.
# hard
Hodina začala v 9 hodin a trvá 45 minut. Přestávka po ní trvá 10 minut. V kolik začne další hodina? | Tiết học bắt đầu lúc 9 giờ, dài 45 phút, nghỉ 10 phút. Mấy giờ tiết sau bắt đầu? | v 9 hodin 55 minut | v 9 hodin 45 minut; v 10 hodin | 9:00 + 45 phút = 9:45, thêm 10 phút = 9:55.
`),
  'g1-shapes': parseItems(`
# easy
Jaký tvar má obvykle kolo u auta? | Bánh xe ô tô thường có hình gì? | kruh | čtverec; trojúhelník | Bánh xe tròn để lăn được.
# medium
Obdélník rozstřihneme rovně z rohu do protějšího rohu. Jaké tvary vzniknou? | Cắt thẳng hình chữ nhật từ góc này sang góc đối diện. Được những hình gì? | dva trojúhelníky | dva čtverce; dva kruhy | Cắt theo đường chéo được 2 hình tam giác.
# hard
Tomáš má 10 dřívek. Postaví z nich jeden čtverec, na každou stranu dá jedno dřívko. Kolik dřívek mu zbude? | Tomáš có 10 que, xếp 1 hình vuông, mỗi cạnh 1 que. Còn thừa mấy que? | 6 | 4; 7 | Hình vuông có 4 cạnh: 10 − 4 = 6.
`),
  'cz2-vety': parseItems(`
# easy
Jaká je to věta? „Na stole leží červené jablko.“ | Đây là loại câu gì? „Trên bàn có quả táo đỏ.“ | oznamovací | tázací; rozkazovací | Câu kể lại một điều, cuối câu có dấu chấm.
Jaké znaménko patří na konec? „Jak se jmenuješ ☐“ | Cuối câu đặt dấu gì? „Bạn tên là gì ☐“ | otazník (?) | tečka (.); vykřičník (!) | Đây là câu hỏi nên cuối câu có dấu hỏi.
# medium
Která z těchto vět je tázací? | Câu nào trong các câu sau là câu hỏi? | Půjdeme spolu ven? | Půjdeme spolu ven.; Pojďme spolu ven! | Câu hỏi kết thúc bằng dấu hỏi.
# hard
Změň větu „Tomáš zavřel dveře.“ na tázací. | Đổi câu „Tomáš đã đóng cửa.“ thành câu hỏi. | Zavřel Tomáš dveře? | Tomáši, zavři dveře!; Kéž by Tomáš zavřel dveře! | Câu hỏi đảo động từ lên trước và có dấu hỏi.
`),
  'g2-clock': parseItems(`
# easy
Film začal v 5 hodin a trval jednu hodinu. V kolik skončil? | Phim bắt đầu lúc 5 giờ, dài 1 tiếng. Mấy giờ kết thúc? | v 6 hodin | v 4 hodiny; v 7 hodin | 5 + 1 = 6 giờ.
# medium
Pohádka začala v 5 hodin a trvala hodinu a půl. V kolik skončila? | Phim hoạt hình bắt đầu lúc 5 giờ, dài 1 tiếng rưỡi. Mấy giờ kết thúc? | v půl sedmé | v půl šesté; v 7 hodin | 5:00 + 1:30 = 6:30, tiếng Séc nói „půl sedmé“.
# hard
Autobus jede ve tři čtvrtě na osm. Na zastávce jsme ve čtvrt na osm. Kolik minut čekáme? | Xe buýt chạy lúc 7:45. Mình ra trạm lúc 7:15. Phải chờ bao nhiêu phút? | 30 minut | 15 minut; 45 minut | Từ 7:15 đến 7:45 là 30 phút.
`),
  'g2-units': parseItems(`
# easy
Co je těžší: 1 kg peří, nebo 2 kg jablek? | Cái nào nặng hơn: 1 kg lông vũ hay 2 kg táo? | 2 kg jablek | 1 kg peří; obojí váží stejně | 2 kg nặng hơn 1 kg, dù là gì đi nữa.
# medium
7 m 20 cm = ? cm | 7 m 20 cm = ? cm | 720 | 72; 7 200 | 7 m = 700 cm, cộng 20 cm = 720 cm.
# hard
V kbelíku je 8 litrů vody. Do konve se vejdou 2 litry. Kolik plných konví naplníme z kbelíku? | Xô có 8 lít nước, bình tưới chứa 2 lít. Đổ đầy được mấy bình? | 4 | 6; 10 | 8 : 2 = 4 bình.
`),
  'cz3-pairs': parseItems(`
# easy
Doplň: pla_ (plazi) | Điền chữ cuối: pla_ (loài bò sát) – thử: plazi | z | s; c | plazi nghe rõ Z → plaz.
Doplň: pá_ (pávi) | Điền chữ cuối: pá_ (con công) – thử: pávi | v | f; b | pávi nghe rõ V → páv.
# medium
Doplň: Dědeček má bílý vou_. (vousy) | Điền chữ: Ông có bộ râu trắng. – thử: vousy | s | z; c | vousy nghe rõ S → vous.
# hard
Ve kterém slově píšeme na konci Z, i když slyšíme S? | Từ nào cuối viết Z dù nghe như S? | mráz | les; nos | mrazy → mráz, nhưng lesy → les, nosy → nos.
`),
  'cz3-druhy': parseItems(`
# easy
Jaký slovní druh je „šplhá“? | „šplhá“ (leo trèo) là từ loại gì? | sloveso | podstatné jméno; přídavné jméno | Chỉ hành động → động từ.
# medium
Které slovo ve větě „Žlutý míček skáče.“ je podstatné jméno? | Trong câu „Quả bóng vàng nảy lên.“ từ nào là danh từ? | míček | žlutý; skáče | míček (quả bóng) là tên đồ vật → danh từ.
# hard
Kolik přídavných jmen je ve větě „Velký černý kocour spí na měkkém polštáři.“? | Câu „Con mèo đực đen to ngủ trên chiếc gối mềm.“ có mấy tính từ? | 3 | 2; 4 | velký, černý, měkkém là 3 tính từ.
`),
  'cz3-vyjm-b': parseItems(`
# easy
Doplň: Na talíři zůstal zb_tek polévky. | Điền: Trên đĩa còn sót lại chút súp. | y | i; í | zbytek họ hàng với zbýt (còn lại) → y.
# medium
Doplň: Na poličce stojí b_lý hrnek. | Điền: Trên kệ có cái cốc màu trắng. | í | ý; y | bílý (màu trắng) không phải từ được liệt kê → í.
# hard
Doplň: Za týden nám přib_lo hodně práce. | Điền: Sau một tuần, việc của chúng ta nhiều thêm. | y | i; í | přibylo họ hàng với být (thêm vào) → y.
`),
  'v4-neighbors': parseItems(`
# easy
Ve kterém sousedním státě leží přístavní město Gdaňsk? | Thành phố cảng Gdańsk nằm ở nước láng giềng nào? | v Polsku | v Německu; v Rakousku | Gdańsk nằm bên biển Baltic, ở Ba Lan.
Ve kterém sousedním státě leží město Štýrský Hradec (Graz)? | Thành phố Graz nằm ở nước láng giềng nào? | v Rakousku | v Německu; na Slovensku | Graz là thành phố lớn thứ hai của Áo.
# medium
Jak se jmenuje nejvyšší hora Slovenska? | Núi cao nhất Slovakia tên là gì? | Gerlachovský štít | Sněžka; Kriváň | Gerlachovský štít ở dãy Tatra cao 2 655 m.
# hard
Jak se jmenuje nejvyšší hora Německa? | Núi cao nhất nước Đức tên là gì? | Zugspitze | Großglockner; Sněžka | Zugspitze ở dãy Alps, cao 2 962 m. Großglockner là núi cao nhất nước Áo.
`),
  'v4-state': parseItems(`
# easy
Jakou barvu má dolní pruh české vlajky? | Sọc dưới của quốc kỳ Séc màu gì? | červenou | bílou; modrou | Sọc trên trắng, sọc dưới đỏ, hình nêm xanh.
# medium
Ve kterém městě zasedá Poslanecká sněmovna? | Hạ viện họp ở thành phố nào? | v Praze | v Brně; v Olomouci | Hạ viện họp ở Praha, khu Malá Strana.
# hard
Na kolik let jsou voleni senátoři? | Thượng nghị sĩ được bầu với nhiệm kỳ mấy năm? | na 6 let | na 4 roky; na 5 let | Nhiệm kỳ thượng nghị sĩ là 6 năm.
`),
  'cz4-slovesa': parseItems(`
# easy
V jakém čase je sloveso „tancovala“? | Động từ „tancovala“ (đã nhảy múa) ở thì nào? | v minulém | v přítomném; v budoucím | Đuôi -la → thì quá khứ.
# medium
Urči osobu a číslo: „běháme“ | Xác định ngôi và số: „běháme“ (chúng ta chạy) | 1. osoba, číslo množné | 1. osoba, číslo jednotné; 3. osoba, číslo množné | my běháme → ngôi 1, số nhiều.
# hard
Které sloveso je ve 2. osobě čísla množného v čase budoucím? | Động từ nào ở ngôi 2 số nhiều, thì tương lai? | budete malovat | budeme malovat; malovali jste | vy budete malovat → ngôi 2, số nhiều, tương lai.
`),
  'cz5-pady': parseItems(`
# easy
V jakém pádě je „k babičce“? Napiš číslo 1–7. | „k babičce“ (đến chỗ bà) ở cách mấy? Viết số 1–7. | 3 | 2; 6 | ke komu? čemu? → cách 3.
V jakém pádě je „před školou“? Napiš číslo 1–7. | „před školou“ (trước trường) ở cách mấy? Viết số 1–7. | 7 | 4; 6 | před kým? čím? → cách 7.
# medium
V jakém pádě je slovo „sousedovi“ ve větě „Půjčili jsme žebřík sousedovi.“? | Từ „sousedovi“ trong câu „Chúng tôi cho hàng xóm mượn thang.“ ở cách mấy? | 3 | 6; 2 | půjčili jsme komu? → cách 3.
# hard
V jakém pádě je slovo „psem“ ve větě „Šli jsme na procházku se psem.“? | Từ „psem“ trong câu „Chúng tôi đi dạo với con chó.“ ở cách mấy? | 7 | 1; 4 | s kým? → cách 7.
`),
  'v5-hist1': parseItems(`
# easy
Jak se podle pověsti jmenoval bratr praotce Čecha, který odešel dál na východ? | Theo truyền thuyết, người anh em của tổ phụ Čech đi tiếp về phía đông tên là gì? | Lech | Krok; Bivoj | Lech được coi là tổ phụ người Ba Lan.
# medium
Ve kterém století žil mistr Jan Hus? | Jan Hus sống vào thế kỷ nào? | ve 14. a 15. století | ve 12. století; v 17. století | Jan Hus sinh khoảng 1370, bị thiêu năm 1415.
# hard
Který husitský vojevůdce vedl husity po smrti Jana Žižky? | Ai chỉ huy quân Hussite sau khi Jan Žižka mất? | Prokop Holý | Jiří z Poděbrad; Jan Hus | Prokop Holý chỉ huy đến trận Lipany 1434.
`),
  'v5-hist2': parseItems(`
# easy
Ve kterém roce bylo v Praze založeno Národní muzeum? | Bảo tàng Quốc gia ở Praha được thành lập năm nào? | 1818 | 1918; 1781 | Bảo tàng Quốc gia lập năm 1818, thời kỳ phục hưng dân tộc.
# medium
Ve kterém roce začala 2. světová válka? | Chiến tranh thế giới thứ hai bắt đầu năm nào? | 1939 | 1914; 1945 | Chiến tranh bắt đầu ngày 1. 9. 1939.
# hard
Ve kterém městě založil Tomáš Baťa svou slavnou obuvnickou firmu? | Tomáš Baťa thành lập hãng giày nổi tiếng ở thành phố nào? | ve Zlíně | v Brně; v Plzni | Hãng Baťa ra đời ở Zlín năm 1894.
`),
  'd6-pravek': parseItems(`
# easy
Jak se nazývá období, kdy lidé vyráběli nástroje hlavně z kamene? | Thời kỳ con người làm công cụ chủ yếu bằng đá gọi là gì? | doba kamenná | doba železná; doba bronzová | Thời đồ đá là giai đoạn dài nhất thời tiền sử.
# medium
Které zvíře si člověk ochočil jako první? | Con vật nào được con người thuần hóa đầu tiên? | psa | koně; kočku | Chó được thuần hóa từ chó sói từ rất sớm.
Co pěstovali první zemědělci v mladší době kamenné? | Những người nông dân đầu tiên thời đồ đá mới trồng gì? | obilí, například pšenici a ječmen | brambory a kukuřici; rajčata | Khoai tây, ngô, cà chua đến từ châu Mỹ rất lâu sau.
# hard
Jak se nazývá doba, kdy lidé už znali zemědělství, ale ještě neznali kovy? | Thời kỳ con người đã biết trồng trọt nhưng chưa biết kim loại gọi là gì? | neolit (mladší doba kamenná) | paleolit (starší doba kamenná); doba bronzová | Thời đồ đá mới có nông nghiệp nhưng chưa có kim loại.
`),
  'o6-symboly': parseItems(`
# easy
Kolik vodorovných pruhů má česká vlajka? | Quốc kỳ Séc có mấy sọc ngang? | 2 | 3; 1 | Sọc trắng ở trên, sọc đỏ ở dưới, bên trái là hình nêm xanh.
# medium
Které datum je Den české státnosti? | Ngày Nhà nước Séc là ngày nào? | 28. září | 28. října; 6. července | 28. 9. là ngày thánh Václav.
# hard
Který z těchto symbolů NENÍ státním symbolem ČR? | Cái nào KHÔNG phải biểu tượng quốc gia của Séc? | lípa | státní pečeť; standarta prezidenta | Cây đoạn là cây quốc gia nhưng không thuộc các biểu tượng quốc gia trong Hiến pháp.
`),
  'en6-present': parseItems(`
# easy
Look! The children ___ in the garden. | Nhìn kìa! Bọn trẻ ___ trong vườn. | are playing | play; plays | Look! → đang xảy ra → present continuous.
# medium
My sister ___ her teeth twice a day. | Chị tôi ___ răng hai lần mỗi ngày. | brushes | brush; is brushing | twice a day là thói quen, she → thêm -es.
# hard
Tom usually ___ to work by bus, but today he ___ his bike. | Tom thường ___ đi làm bằng xe buýt, nhưng hôm nay anh ấy ___ xe đạp. | goes / is riding | is going / rides; go / ride | usually → present simple, today → present continuous.
`),
  'cz7-lit': parseItems(`
# easy
Autor, který píše básně, se nazývá… | Tác giả viết thơ gọi là… | básník | prozaik; dramatik | Prozaik viết văn xuôi, dramatik viết kịch.
Skupina veršů v básni oddělená mezerou je… | Nhóm câu thơ được tách bằng khoảng trống gọi là… | sloka | rým; verš | Một khổ thơ gồm nhiều câu thơ.
# medium
Hlavní postava příběhu se nazývá… | Nhân vật chính của câu chuyện gọi là… | hlavní hrdina | autor; čtenář | Tác giả viết truyện, độc giả đọc truyện.
# hard
Rozhovor dvou nebo více postav v divadelní hře je… | Lời đối đáp giữa hai hay nhiều nhân vật trong kịch gọi là… | dialog | monolog; prolog | Monolog là một người nói, prolog là phần mở đầu.
`),
  'd7-morava': parseItems(`
# easy
Jak se jmenoval bratr Cyrila, který s ním přišel na Velkou Moravu? | Người anh em đi cùng Cyril đến Đại Moravia tên là gì? | Metoděj | Svatopluk; Rastislav | Hai anh em Cyril và Metoděj đến năm 863.
# medium
Kde nechal kníže Bořivoj postavit první křesťanský kostel v Čechách? | Công tước Bořivoj cho xây nhà thờ Kitô giáo đầu tiên ở Bohemia ở đâu? | na Levém Hradci | na Vyšehradě; v Mikulčicích | Nhà thờ thánh Kliment ở Levý Hradec.
# hard
Který přemyslovský kníže nechal roku 995 vyvraždit Slavníkovce v Libici? | Công tước Přemysl nào cho tiêu diệt dòng họ Slavník ở Libice năm 995? | Boleslav II. | Boleslav I.; Václav | Năm 995 quân của Boleslav II. tàn sát dòng Slavník.
`),
  'o7-penize': parseItems(`
# easy
Co je bezhotovostní platba? | Thanh toán không dùng tiền mặt là gì? | platba kartou nebo převodem z účtu | platba mincemi; platba bankovkami | Không dùng tiền giấy hay tiền xu.
# medium
Bunda stojí 1 200 Kč a je zlevněná o 15 %. Kolik korun ušetříš? | Áo khoác giá 1 200 Kč, giảm 15 %. Tiết kiệm được bao nhiêu? | 180 Kč | 120 Kč; 150 Kč | 1 200 · 0,15 = 180 Kč.
# hard
Půjčíš si 5 000 Kč a vrátíš 12 splátek po 450 Kč. Kolik korun zaplatíš navíc? | Vay 5 000 Kč, trả 12 lần mỗi lần 450 Kč. Trả thêm bao nhiêu? | 400 Kč | 450 Kč; 5 400 Kč | 12 · 450 = 5 400, 5 400 − 5 000 = 400 Kč.
`),
  'o8-pravo': parseItems(`
# easy
Jak se nazývá nejvyšší zákon České republiky? | Luật cao nhất của Cộng hòa Séc gọi là gì? | Ústava | občanský zákoník; trestní zákoník | Mọi luật khác phải phù hợp với Hiến pháp.
Kdo u soudu obhajuje obžalovaného? | Ai bào chữa cho bị cáo tại tòa? | obhájce (advokát) | státní zástupce; soudce | Công tố viên buộc tội, thẩm phán xét xử.
Kdo v obci dohlíží na veřejný pořádek vedle Policie ČR? | Ngoài cảnh sát quốc gia, ai giữ trật tự công cộng ở thành phố? | obecní (městská) policie | hasiči; záchranná služba | Thành phố có cảnh sát đô thị (městská policie).
Jaké je jednotné číslo tísňového volání v celé Evropské unii? | Số điện thoại khẩn cấp chung cho toàn EU là số nào? | 112 | 158; 155 | 158 là cảnh sát, 155 là cấp cứu, 112 dùng được khắp EU.
# medium
Kdo podává k soudu obžalobu v trestní věci? | Ai đưa cáo trạng ra tòa trong vụ án hình sự? | státní zástupce | obhájce; svědek | Viện công tố (státní zástupce) là bên buộc tội.
Co je reklamace? | „reklamace“ là gì? | uplatnění práva z vadného zboží u prodejce | vrácení nepoškozeného zboží bez udání důvodu; žádost o slevu před nákupem | Hàng bị lỗi thì khiếu nại người bán để sửa, đổi hoặc trả lại.
Co upravuje občanský zákoník? | Bộ luật dân sự quy định về điều gì? | vztahy mezi lidmi, například smlouvy, rodinu a majetek | trestné činy a tresty; státní svátky | Tội phạm và hình phạt nằm trong bộ luật hình sự.
# hard
Do kolika dnů můžeš bez udání důvodu odstoupit od smlouvy o koupi zboží přes internet? | Mua hàng online, trong bao nhiêu ngày có thể hủy hợp đồng mà không cần lý do? | do 14 dnů | do 3 dnů; do 2 let | 14 ngày là thời hạn hủy, 2 năm là thời hạn khiếu nại hàng lỗi.
Jak dlouhá je u nového zboží zákonná lhůta pro reklamaci vad? | Hàng mới mua có thời hạn khiếu nại lỗi theo luật là bao lâu? | 24 měsíců | 6 měsíců; 14 dní | Người mua có 2 năm để khiếu nại hàng lỗi.
Sousedé se nedohodnou, komu patří pruh pozemku. Kdo spor nakonec rozhodne? | Hai hàng xóm tranh chấp dải đất, không thỏa thuận được. Ai phân xử cuối cùng? | soud | policie; starosta | Tranh chấp dân sự do tòa án quyết định.
`),
  'o9-prace': parseItems(`
# easy
Peníze, které dostává zaměstnanec za práci, se nazývají… | Tiền người lao động nhận được khi làm việc gọi là… | mzda (plat) | dotace; dividenda | Mzda ở doanh nghiệp, plat ở cơ quan nhà nước.
Kdo je zaměstnavatel? | Người sử dụng lao động là ai? | ten, kdo dává práci a platí mzdu | ten, kdo pracuje za mzdu; úředník finančního úřadu | Người làm công ăn lương là zaměstnanec.
Kdo je nezaměstnaný? | Người thất nghiệp là ai? | člověk, který chce pracovat, ale nemá práci | důchodce; student na brigádě | Người thất nghiệp có thể đăng ký ở úřad práce.
Doklad, že jsi v obchodě zaplatil, je… | Giấy chứng nhận con đã trả tiền ở cửa hàng là… | účtenka | smlouva; vysvědčení | Giữ hóa đơn để đổi hoặc khiếu nại hàng.
# medium
Jakou daň platí zaměstnanec ze své mzdy? | Người lao động đóng thuế gì từ tiền lương? | daň z příjmů fyzických osob | daň z nemovitých věcí; silniční daň | Thuế thu nhập cá nhân bị trừ thẳng vào lương.
Kam se podává daňové přiznání? | Tờ khai thuế nộp ở đâu? | na finanční úřad | na úřad práce; na policii | Cơ quan thuế (finanční úřad) nhận tờ khai.
Jak se nazývají částky, které se strhávají ze mzdy na zdravotní a sociální pojištění? | Các khoản bị trừ từ lương để đóng bảo hiểm y tế và xã hội gọi là gì? | odvody | prémie; dotace | Hrubá mzda trừ thuế và odvody còn čistá mzda.
Co je brigáda? | „brigáda“ là gì? | krátkodobá nebo příležitostná práce | trvalý pracovní poměr; státní svátek | Học sinh hay làm brigáda vào kỳ nghỉ hè.
# hard
Zboží stojí bez DPH 1 000 Kč. Kolik stojí s DPH 21 %? | Hàng giá 1 000 Kč chưa VAT. Giá có VAT 21 % là bao nhiêu? | 1 210 Kč | 1 021 Kč; 1 200 Kč | 1 000 · 1,21 = 1 210 Kč.
Pracovní poměr na dobu určitou znamená, že… | Hợp đồng lao động có thời hạn nghĩa là… | smlouva platí jen do sjednaného data | smlouva platí navždy; pracuje se jen o víkendech | Hết thời hạn thì hợp đồng chấm dứt, trừ khi gia hạn.
`),
  'ex4-math': parseItems(`
# easy
Kolik jsou dvě pětiny z 350? | Hai phần năm của 350 là bao nhiêu? | 140 | 70; 175 | 350 : 5 = 70, 70 · 2 = 140.
# medium
Řešte rovnici: 3(x − 4) = x + 6 | Giải phương trình: 3(x − 4) = x + 6 | x = 9 | x = 3; x = 5 | 3x − 12 = x + 6, 2x = 18, x = 9.
Cena zboží 800 Kč byla zvýšena o 15 %. Kolik stojí nyní? | Hàng giá 800 Kč được tăng 15 %. Giá mới là bao nhiêu? | 920 Kč | 815 Kč; 935 Kč | 800 · 1,15 = 920 Kč.
# hard
Dva dělníci udělají práci společně za 6 dní. První by ji sám udělal za 10 dní. Za kolik dní by ji udělal sám druhý? | Hai thợ cùng làm xong việc trong 6 ngày. Thợ thứ nhất làm một mình mất 10 ngày. Thợ thứ hai làm một mình mất mấy ngày? | 15 | 4; 16 | 1/6 − 1/10 = 2/30 = 1/15, nên 15 ngày.
`),
  'ex8-math': parseItems(`
# easy
Zahrada má tvar obdélníku 12 m × 8 m. Kolik metrů pletiva potřebujeme na oplocení celé zahrady? | Khu vườn hình chữ nhật 12 m × 8 m. Cần bao nhiêu mét lưới để rào quanh? | 40 m | 96 m; 20 m | Chu vi 2 · (12 + 8) = 40 m.
# medium
Plná krabice jablek váží 18 kg, prázdná krabice 2 kg. Kolik kilogramů jablek je ve 3 takových krabicích? | Thùng táo đầy nặng 18 kg, thùng rỗng 2 kg. 3 thùng như vậy có bao nhiêu kg táo? | 48 | 54; 50 | Mỗi thùng có 18 − 2 = 16 kg táo, 16 · 3 = 48 kg.
# hard
Petr, Ota a Ivan mají dohromady 60 kuliček. Petr má dvakrát víc než Ota a Ivan o 4 víc než Ota. Kolik kuliček má Ota? | Petr, Ota và Ivan có tất cả 60 viên bi. Petr gấp đôi Ota, Ivan hơn Ota 4 viên. Ota có bao nhiêu viên? | 14 | 15; 12 | Ota x: 2x + x + x + 4 = 60, 4x = 56, x = 14.
`),
  'ex6-math': parseItems(`
# easy
Kolik jsou tři čtvrtiny z 96? | Ba phần tư của 96 là bao nhiêu? | 72 | 64; 24 | 96 : 4 = 24, 24 · 3 = 72.
# medium
Auto ujede 240 km za 3 hodiny. Za kolik hodin ujede stejnou rychlostí 400 km? | Ô tô đi 240 km trong 3 giờ. Với cùng vận tốc, đi 400 km mất mấy giờ? | 5 | 4; 6 | Vận tốc 240 : 3 = 80 km/h, 400 : 80 = 5 giờ.
# hard
Počet chlapců a dívek ve třídě je v poměru 3 : 4. Dívek je o 4 víc než chlapců. Kolik žáků je ve třídě? | Tỉ lệ nam và nữ trong lớp là 3 : 4. Nữ nhiều hơn nam 4 em. Lớp có bao nhiêu học sinh? | 28 | 21; 32 | 1 phần = 4 em, 7 phần = 28 học sinh.
`),
}
