import { parseItems } from '../more/parse'

export default {
  'g1-shapes': parseItems(`
# easy
Jaký tvar má jedna stěna hrací kostky? | Một mặt của con xúc xắc có hình gì? | čtverec | kruh; trojúhelník | Mặt xúc xắc có 4 cạnh bằng nhau → hình vuông.
Kolik rohů mají dohromady dva čtverce? | Hai hình vuông có tổng cộng mấy góc? | 8 | 6; 4 | 4 + 4 = 8.
# medium
Kolik stran mají dohromady dva obdélníky? | Hai hình chữ nhật có tổng cộng mấy cạnh? | 8 | 6; 10 | 4 + 4 = 8.
O kolik víc stran má obdélník než trojúhelník? | Hình chữ nhật có nhiều hơn hình tam giác mấy cạnh? | o 1 | o 2; o 0 | 4 − 3 = 1.
# hard
Kolik rohů mají dohromady tři trojúhelníky a dva čtverce? | Ba hình tam giác và hai hình vuông có tổng cộng mấy góc? | 17 | 15; 18 | 3 + 3 + 3 + 4 + 4 = 17.
`),
  'cz1-letters': parseItems(`
# easy
Kolik slabik má slovo „mléko“? | Từ „mléko“ (sữa) có mấy âm tiết? | 2 | 1; 3 | mlé-ko → 2 âm tiết.
Jakým písmenem začíná slovo „voda“? | Từ „voda“ (nước) bắt đầu bằng chữ gì? | V | O; D | v-o-d-a → chữ đầu là V.
# medium
Kolik slabik má slovo „kalhoty“? | Từ „kalhoty“ (quần dài) có mấy âm tiết? | 3 | 2; 4 | kal-ho-ty → 3 âm tiết.
Jakým písmenem končí slovo „strom“? | Từ „strom“ (cái cây) kết thúc bằng chữ gì? | M | S; O | s-t-r-o-m → chữ cuối là M.
# hard
Kolik slabik má slovo „zmrzlina“? | Từ „zmrzlina“ (kem) có mấy âm tiết? | 3 | 2; 4 | zmrz-li-na → 3 âm tiết.
`),
  'cz2-names': parseItems(`
# easy
Které slovo je jméno člověka? | Từ nào là tên một người? | Lucie | dívka; teta | Lucie là tên riêng của người, viết hoa.
Které slovo je jméno psa? | Từ nào là tên một con chó? | Punťa | pes; štěně | Punťa là tên riêng của chó, viết hoa.
# medium
Které slovo je jméno pohoří? | Từ nào là tên một dãy núi? | Krkonoše | les; kopec | Krkonoše là tên dãy núi, viết hoa.
Které slovo je jméno rybníka? | Từ nào là tên một cái ao (hồ)? | Rožmberk | rybník; louka | Rožmberk là ao lớn nhất nước Séc, tên riêng nên viết hoa.
# hard
Ve které dvojici je jen jedno vlastní jméno? | Cặp nào chỉ có MỘT tên riêng? | Morava, potok | Morava, Ostrava; potok, rybník | Morava là tên riêng, „potok“ (suối) là danh từ chung.
`),
  'cz2-yi': parseItems(`
# easy
Doplň: k_tice | Điền i hay y: k_tice (bó hoa) | y | i; í | Sau phụ âm cứng K viết y.
Doplň: š_mpanz | Điền i hay y: š_mpanz (tinh tinh) | i | y; ý | Sau phụ âm mềm Š viết i.
# medium
Doplň: h_ena | Điền i hay y: h_ena (linh cẩu) | y | i; í | Sau phụ âm cứng H viết y.
Doplň: c_hla | Điền i hay y: c_hla (viên gạch) | i | y; ý | Sau phụ âm mềm C viết i.
# hard
Doplň: Strýc ch_til v řece velkou rybu. | Điền i hay y: Chú đã bắt (ch_til) được con cá to ở sông. | y | i; í | Sau phụ âm cứng CH viết y.
`),
  'cz3-vyjm-b': parseItems(`
# easy
Doplň: Náš b_t je ve třetím patře. | Điền i hay y: Căn hộ (b_t) của chúng tôi ở tầng ba. | y | i; í | byt (căn hộ) là từ liệt kê sau B → y.
Doplň: Na stole stála b_lá váza. | Điền i/í hay y/ý: Trên bàn có bình hoa màu trắng (b_lá). | í | ý; y | bílý (trắng) không thuộc từ liệt kê → í.
# medium
Doplň: Liška je b_strá a mazaná. | Điền i hay y: Con cáo nhanh nhẹn (b_strá) và ranh mãnh. | y | i; í | bystrý là từ liệt kê sau B → y.
Doplň: Na trhu prodávali léčivé b_liny. | Điền i hay y: Ở chợ bán thảo dược (b_liny). | y | i; í | bylina là từ liệt kê sau B → y.
# hard
Doplň: Kočí práskl b_čem. | Điền i hay y: Người đánh xe quất roi (b_čem). | i | y; í | bič (roi) không thuộc từ liệt kê → i.
`),
  'cz3-pairs': parseItems(`
# easy
Doplň: holu_ (holubi) | Điền chữ cuối: holu_ (chim bồ câu) – thử: holubi | b | p; v | holubi nghe rõ B → holub.
Doplň: hla_ (hladový) | Điền chữ cuối: hla_ (cơn đói) – thử: hladový | d | t; ď | hladový nghe rõ D → hlad.
# medium
Doplň: vů_ (vozy) | Điền chữ cuối: vů_ (xe) – thử: vozy | z | s; ž | vozy nghe rõ Z → vůz.
Doplň: obě_ (obědy) | Điền chữ cuối: obě_ (bữa trưa) – thử: obědy | d | t; ď | obědy nghe rõ D → oběd.
# hard
Doplň: kabá_ (kabáty) | Điền chữ cuối: kabá_ (áo khoác) – thử: kabáty | t | d; ť | kabáty nghe rõ T → kabát.
`),
  'cz4-stavba': parseItems(`
# easy
Jaká je předpona ve slově „zavřít“? | Tiền tố trong từ „zavřít“ (đóng lại) là gì? | za | z; zav | za-vřít: tiền tố za.
Jaký je společný kořen slov: hrad, hradní, hradby? | Gốc chung của các từ hrad, hradní, hradby là gì? | hrad | hra; hradb | Cả ba từ đều có gốc hrad (lâu đài).
# medium
Jaká je přípona ve slově „učitel“? | Hậu tố trong từ „učitel“ (giáo viên) là gì? | itel | tel; el | uč (gốc) + itel (hậu tố chỉ người).
Které slovo NENÍ příbuzné se slovem „škola“? | Từ nào KHÔNG cùng họ với từ „škola“ (trường học)? | kolo | školka; školní | kolo (xe đạp) chỉ giống âm, không có gốc škol.
# hard
Jaká je koncovka ve slově „hrady“? | Đuôi biến cách trong từ „hrady“ là gì? | y | dy; ady | hrad-y: gốc hrad, đuôi y.
`),
  'v4-state': parseItems(`
# easy
Které zvíře je na státním znaku symbolem Čech? | Con vật nào trên quốc huy tượng trưng cho xứ Čechy? | lev | medvěd; vlk | Sư tử bạc hai đuôi trên nền đỏ.
Jakou barvu má klín na české vlajce? | Hình tam giác (klín) trên quốc kỳ Séc màu gì? | modrou | červenou; zelenou | Quốc kỳ: trắng, đỏ và tam giác xanh dương.
# medium
Kolik polí má velký státní znak ČR? | Quốc huy lớn của Séc có mấy ô? | 4 | 2; 3 | 2 ô Čechy, 1 ô Morava, 1 ô Slezsko.
Kdo je vrchním velitelem ozbrojených sil ČR? | Ai là tổng tư lệnh lực lượng vũ trang Séc? | prezident | premiér; ministr vnitra | Theo Hiến pháp, tổng thống là tổng tư lệnh.
# hard
Který symbol na státním znaku patří Slezsku? | Biểu tượng nào trên quốc huy thuộc về Slezsko? | černá orlice | dvouocasý lev; červenobílá orlice | Slezsko: đại bàng đen; Morava: đại bàng ca rô đỏ-trắng.
`),
  'cz5-shoda': parseItems(`
# easy
Doplň: Husy kejhal_ na dvoře. | Điền i / y / a: Đàn ngỗng kêu ở sân. | y | i; a | husy – giống cái → y.
Doplň: Vlci vyl_ v lese. | Điền i / y / a: Bầy sói hú trong rừng. | i | y; a | vlci – giống đực động vật → i.
# medium
Doplň: Kola se točil_ rychle. | Điền i / y / a: Các bánh xe quay nhanh. | a | y; i | kola – giống trung → a.
Doplň: Listy padal_ ze stromů. | Điền i / y / a: Lá rơi từ trên cây. | y | i; a | listy – giống đực bất động vật → y.
# hard
Doplň: Chlapci a dívky zpíval_ ve sboru. | Điền i / y / a: Các cậu bé và các cô bé hát trong dàn hợp xướng. | i | y; a | Có chủ ngữ giống đực động vật (chlapci) → i.
`),
  'cz5-pady': parseItems(`
# easy
V jakém pádě je „bez cukru“? Napiš číslo 1–7. | „bez cukru“ (không đường) ở cách mấy? | 2 | 3; 4 | bez + koho? čeho? → cách 2.
V jakém pádě je „ke kamarádovi“? Napiš číslo 1–7. | „ke kamarádovi“ (đến chỗ bạn) ở cách mấy? | 3 | 6; 2 | ke + komu? čemu? → cách 3.
# medium
V jakém pádě je „o prázdninách“? Napiš číslo 1–7. | „o prázdninách“ (vào kỳ nghỉ hè) ở cách mấy? | 6 | 4; 7 | o + kom? čem? → cách 6.
V jakém pádě je slovo „bratrem“ ve větě „Šel jsem do kina s bratrem.“? | Từ „bratrem“ trong câu „Tôi đi xem phim với anh trai“ ở cách mấy? | 7 | 3; 6 | s kým? → cách 7.
# hard
V jakém pádě je slovo „kamaráda“ ve větě „Čekám na kamaráda.“? | Từ „kamaráda“ trong câu „Tôi đợi bạn“ ở cách mấy? | 4 | 2; 6 | čekat na koho? co? → cách 4.
`),
  'f6-latky': parseItems(`
# easy
Vodní pára je ve skupenství… | Hơi nước ở trạng thái… | plynném | pevném; kapalném | Hơi nước là chất khí.
Změna vody v led se nazývá… | Nước chuyển thành nước đá gọi là… | tuhnutí | tání; vypařování | Lỏng → rắn: đông đặc (tuhnutí).
Které z těchto je těleso? | Cái nào là vật thể (těleso)? | hrnek | voda; železo | Cái cốc là vật thể, nước và sắt là chất.
# medium
Které z těchto je látka? | Cái nào là chất (látka)? | dřevo | stůl; míč | Gỗ là chất; bàn và bóng là vật thể.
Přeměna pevné látky přímo v plyn se nazývá… | Chất rắn chuyển thẳng thành khí gọi là… | sublimace | desublimace; tání | Ví dụ: đá khô, băng phiến → thăng hoa.
Kapaliny mají stálý… | Chất lỏng có cố định… | objem, ale nemají stálý tvar | tvar i objem; tvar, ale nemají stálý objem | Chất lỏng giữ thể tích, nhưng lấy hình dạng của bình chứa.
Ve kterém skupenství probíhá difuze nejrychleji? | Khuếch tán xảy ra nhanh nhất ở trạng thái nào? | v plynném | v pevném; v kapalném | Hạt chất khí chuyển động tự do và nhanh nhất.
# hard
Vypařování na rozdíl od varu probíhá… | Bay hơi khác sôi ở chỗ nó xảy ra… | za každé teploty, jen z povrchu kapaliny | jen při 100 °C; v celém objemu kapaliny | Sôi: ở nhiệt độ sôi, trong toàn khối chất lỏng.
Z čeho se skládají všechny látky? | Mọi chất được cấu tạo từ gì? | z částic (atomů a molekul) | z buněk; z vody | Chất gồm các hạt nhỏ: nguyên tử, phân tử.
Proč se ráno na trávě tvoří rosa? | Vì sao buổi sáng có sương trên cỏ? | vodní pára ze vzduchu kapalní na chladné trávě | led na trávě taje; voda se z trávy vypařuje | Hơi nước gặp lạnh → ngưng tụ thành giọt.
`),
  'z7-svetadily': parseItems(`
# easy
Největší oceán je… | Đại dương lớn nhất là… | Tichý | Atlantský; Indický | Thái Bình Dương.
Nejdelší řeka Afriky je… | Sông dài nhất châu Phi là… | Nil | Kongo; Niger | Sông Nil.
Nejvyšší hora světa je… | Núi cao nhất thế giới là… | Mount Everest | Kilimandžáro; Mont Blanc | Everest, 8 848 m, dãy Himálaj.
# medium
Hlavní město Austrálie je… | Thủ đô của Úc là… | Canberra | Sydney; Melbourne | Canberra (Sydney chỉ là thành phố lớn nhất).
Panamský průplav spojuje… | Kênh đào Panama nối… | Atlantský a Tichý oceán | Atlantský a Indický oceán; Tichý a Severní ledový oceán | Kênh nối Đại Tây Dương và Thái Bình Dương.
Keňa leží v… | Kenya nằm ở… | Africe | Asii; Jižní Americe | Châu Phi.
Nejvyšší hora Jižní Ameriky je… | Núi cao nhất Nam Mỹ là… | Aconcagua | Mount Everest; Kilimandžáro | Aconcagua, dãy Andy.
# hard
Oceán mezi Afrikou a Austrálií je… | Đại dương giữa châu Phi và châu Úc là… | Indický | Tichý; Atlantský | Ấn Độ Dương.
Kterým světadílem NEprochází rovník? | Xích đạo KHÔNG đi qua châu lục nào? | Evropou | Afrikou; Jižní Amerikou | Châu Âu nằm hoàn toàn ở bán cầu Bắc.
Které pohoří tvoří hranici mezi Evropou a Asií? | Dãy núi nào là ranh giới giữa châu Âu và châu Á? | Ural | Alpy; Himálaj | Dãy Ural.
`),
  'f8-teplo': parseItems(`
# easy
Základní jednotka teploty v soustavě SI je… | Đơn vị cơ bản của nhiệt độ trong hệ SI là… | kelvin | joule; watt | Kelvin (K).
Při varu voda teplo… | Khi sôi, nước … nhiệt | přijímá | odevzdává; nemění | Sôi cần nhận nhiệt.
Který z těchto materiálů vede teplo nejhůře? | Vật liệu nào dẫn nhiệt kém nhất? | polystyren | měď; železo | Xốp polystyren là chất cách nhiệt.
# medium
Vedením se teplo šíří hlavně v… | Dẫn nhiệt xảy ra chủ yếu trong… | pevných látkách | ve vakuu; jen v plynech | Các hạt truyền nhiệt cho nhau trong chất rắn.
Kolik stupňů Celsia je přibližně 300 K? | 300 K bằng khoảng bao nhiêu °C? | 27 °C | 300 °C; −27 °C | 300 − 273 = 27 °C.
Proč nás v zimě hřeje oblečení ve více vrstvách? | Vì sao mặc nhiều lớp áo vào mùa đông lại ấm? | vzduch mezi vrstvami je dobrý tepelný izolant | vrstvy samy vyrábějí teplo; látka propouští sluneční záření | Không khí giữa các lớp giữ nhiệt.
Tmavé předměty se na slunci ohřívají… | Vật màu tối dưới nắng nóng lên… | rychleji než světlé | pomaleji než světlé; stejně jako světlé | Màu tối hấp thụ nhiều bức xạ hơn.
# hard
Teplo potřebné k ohřátí tělesa závisí na… | Nhiệt lượng cần để làm nóng vật phụ thuộc vào… | hmotnosti, druhu látky a změně teploty | jen na tvaru tělesa; jen na barvě tělesa | Q = m · c · Δt.
Kolik tepla je potřeba k ohřátí 2 kg vody o 10 °C? (c = 4,2 kJ/(kg·°C)) | Cần bao nhiêu nhiệt để làm nóng 2 kg nước thêm 10 °C? | 84 kJ | 42 kJ; 8,4 kJ | Q = 2 · 4,2 · 10 = 84 kJ.
Proudění (konvekce) probíhá… | Đối lưu xảy ra… | v kapalinách a plynech | jen v pevných látkách; jen ve vakuu | Chất lỏng, khí nóng bốc lên, lạnh chìm xuống.
`),
  'd9-ww': parseItems(`
# easy
Druhá světová válka začala napadením… | Chiến tranh thế giới thứ hai bắt đầu khi… | Polska Německem | Francie Itálií; Československa Sovětským svazem | Đức tấn công Ba Lan ngày 1. 9. 1939.
Kdo stál v čele nacistického Německa? | Ai đứng đầu nước Đức Quốc xã? | Adolf Hitler | Josif Stalin; Winston Churchill | Adolf Hitler.
Za 1. světové války bylo naše území součástí… | Trong Thế chiến I, lãnh thổ Séc thuộc… | Rakouska-Uherska | Německa; Ruska | Đế quốc Áo-Hung.
# medium
Záminkou 1. světové války byl atentát v Sarajevu na… | Cớ gây ra Thế chiến I là vụ ám sát ở Sarajevo nhằm vào… | Františka Ferdinanda | Františka Josefa I.; Viléma II. | Thái tử Áo-Hung Franz Ferdinand, năm 1914.
Prezidentem Československa v době Mnichovské dohody byl… | Tổng thống Tiệp Khắc lúc ký Hiệp ước München là… | Edvard Beneš | T. G. Masaryk; Emil Hácha | Edvard Beneš (từ chức sau München).
Pohraniční území, které ČSR musela roku 1938 odstoupit Německu, se nazývá… | Vùng biên giới Tiệp Khắc phải nhượng cho Đức năm 1938 gọi là… | Sudety | Slezsko; Slovensko | Vùng Sudety.
Které město osvobodila v květnu 1945 americká armáda? | Thành phố nào được quân Mỹ giải phóng tháng 5/1945? | Plzeň | Praha; Brno | Plzeň (Mỹ); Praha, Brno do Hồng quân.
# hard
Státním prezidentem Protektorátu Čechy a Morava byl… | Tổng thống của xứ bảo hộ Bohemia và Moravia là… | Emil Hácha | Edvard Beneš; Klement Gottwald | Emil Hácha (1939–1945).
Která další obec byla vypálena nacisty v roce 1942 kromě Lidic? | Ngoài Lidice, làng nào cũng bị phát xít thiêu hủy năm 1942? | Ležáky | Terezín; Kladno | Ležáky, tháng 6/1942.
Kde sídlila za 2. světové války československá exilová vláda? | Chính phủ lưu vong Tiệp Khắc trong Thế chiến II đặt ở đâu? | v Londýně | v Moskvě; v Paříži | London, do Edvard Beneš lãnh đạo.
`),
  'ex8-math': parseItems(`
# easy
Myslím si číslo. Když ho vynásobím šesti a přičtu 9, dostanu 75. Jaké číslo si myslím? | Nghĩ một số. Nhân với 6 rồi cộng 9 được 75. Số đó là bao nhiêu? | 11 | 14; 12 | 75 − 9 = 66, 66 : 6 = 11.
# medium
Kniha má 240 stran. Eva přečetla první den čtvrtinu knihy a druhý den třetinu zbytku. Kolik stran jí zbývá přečíst? | Sách 240 trang. Ngày 1 Eva đọc 1/4 sách, ngày 2 đọc 1/3 phần còn lại. Còn bao nhiêu trang? | 120 | 100; 140 | 240 : 4 = 60, còn 180; 180 : 3 = 60, còn 180 − 60 = 120.
Za 3 kg jablek a 2 kg hrušek jsme zaplatili 118 Kč. Kilogram hrušek stojí 26 Kč. Kolik stojí kilogram jablek? | 3 kg táo và 2 kg lê giá 118 Kč. 1 kg lê giá 26 Kč. 1 kg táo giá bao nhiêu? | 22 Kč | 30 Kč; 24 Kč | 118 − 2 · 26 = 66, 66 : 3 = 22 Kč.
# hard
Obdélník má délku třikrát větší než šířku a jeho obvod je 48 cm. Jaký je jeho obsah? | Hình chữ nhật có chiều dài gấp 3 chiều rộng, chu vi 48 cm. Diện tích là bao nhiêu? | 108 cm² | 144 cm²; 96 cm² | 2 · (3a + a) = 48 → a = 6, dài 18; S = 6 · 18 = 108 cm².
`),
  'ex6-math': parseItems(`
# easy
Kolik minut jsou tři čtvrtiny ze 2 hodin? | 3/4 của 2 giờ là bao nhiêu phút? | 90 min | 45 min; 80 min | 2 h = 120 min, 120 : 4 · 3 = 90 min.
# medium
Cyklista ujel 18 km za 45 minut. Jakou průměrnou rychlostí jel? | Người đạp xe đi 18 km trong 45 phút. Vận tốc trung bình là bao nhiêu? | 24 km/h | 27 km/h; 40 km/h | 45 min = 0,75 h; 18 : 0,75 = 24 km/h.
# hard
Průměrný věk čtyř sourozenců je 9 let. Když započítáme i maminku, průměrný věk vzroste na 14 let. Kolik let je mamince? | Tuổi trung bình của 4 anh chị em là 9. Tính thêm mẹ thì trung bình là 14. Mẹ bao nhiêu tuổi? | 34 | 23; 36 | 5 · 14 − 4 · 9 = 70 − 36 = 34.
`),
  'ex4-math': parseItems(`
# easy
Řešte rovnici: x/3 + 4 = 10 | Giải phương trình: x/3 + 4 = 10 | x = 18 | x = 2; x = 42 | x/3 = 6 → x = 18.
# medium
Krychle má povrch 150 cm². Jaký je její objem? | Hình lập phương có diện tích toàn phần 150 cm². Thể tích là bao nhiêu? | 125 cm³ | 25 cm³; 150 cm³ | 150 : 6 = 25 = a² → a = 5 cm; V = 5³ = 125 cm³.
# hard
Obdélník má obvod 34 cm a úhlopříčku 13 cm. Jaký je jeho obsah? | Hình chữ nhật có chu vi 34 cm, đường chéo 13 cm. Diện tích là bao nhiêu? | 60 cm² | 120 cm²; 72 cm² | a + b = 17, a² + b² = 169 → 2ab = 289 − 169 = 120 → ab = 60 (cạnh 5 và 12).
`),
}
