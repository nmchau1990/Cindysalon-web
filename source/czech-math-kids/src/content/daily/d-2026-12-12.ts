import { parseItems } from '../more/parse'

export default {
  'g1-shapes': parseItems(`
# easy
Kolik stran mají dohromady čtyři čtverce? | Bốn hình vuông có tổng cộng mấy cạnh? | 16 | 12; 20 | 4 + 4 + 4 + 4 = 16.
O kolik méně rohů má trojúhelník než čtverec? | Hình tam giác có ít hơn hình vuông mấy góc? | o 1 | o 2; o 3 | 4 − 3 = 1.
# medium
Kolik trojúhelníků má dohromady 15 stran? | Mấy hình tam giác thì có tổng cộng 15 cạnh? | 5 | 3; 6 | Mỗi tam giác có 3 cạnh: 3 + 3 + 3 + 3 + 3 = 15 → 5 hình.
Kolik rohů mají dohromady dva trojúhelníky a jeden obdélník? | Hai hình tam giác và một hình chữ nhật có tổng cộng mấy góc? | 10 | 9; 11 | 3 + 3 + 4 = 10.
# hard
Kolik rohů mají dohromady pět trojúhelníků a dva kruhy? | Năm hình tam giác và hai hình tròn có tổng cộng mấy góc? | 15 | 17; 13 | 3 · 5 = 15, hình tròn không có góc → 15.
`),
  'cz1-letters': parseItems(`
# easy
Kolik slabik má slovo „pes“? | Từ „pes“ (con chó) có mấy âm tiết? | 1 | 2; 3 | pes → 1 âm tiết.
Jakým písmenem začíná slovo „dům“? | Từ „dům“ (ngôi nhà) bắt đầu bằng chữ gì? | D | B; T | d-ů-m → chữ đầu là D.
# medium
Kolik slabik má slovo „motýl“? | Từ „motýl“ (con bướm) có mấy âm tiết? | 2 | 1; 3 | mo-týl → 2 âm tiết.
Jakým písmenem končí slovo „hrnek“? | Từ „hrnek“ (cái cốc) kết thúc bằng chữ gì? | K | N; E | h-r-n-e-k → chữ cuối là K.
# hard
Kolik slabik má slovo „čokoláda“? | Từ „čokoláda“ (sô-cô-la) có mấy âm tiết? | 4 | 3; 5 | čo-ko-lá-da → 4 âm tiết.
`),
  'cz2-names': parseItems(`
# easy
Které slovo je jméno sousední země Česka? | Từ nào là tên một nước láng giềng của Séc? | Polsko | země; stát | Polsko (Ba Lan) là tên riêng viết hoa, země (đất nước) và stát (quốc gia) là danh từ chung.
# medium
Které slovo je jméno ostrova? | Từ nào là tên một hòn đảo? | Kréta | ostrov; moře | Kréta (đảo Crete) là tên riêng viết hoa, ostrov (đảo), moře (biển) là danh từ chung.
Ve které větě je jméno města napsané správně? | Câu nào viết đúng tên thành phố? | Babička bydlí v Jihlavě. | Babička bydlí v jihlavě.; babička bydlí v Jihlavě. | Jihlava là tên thành phố → viết hoa, chữ đầu câu cũng viết hoa.
# hard
Ve které větě jsou všechna velká písmena správně? | Câu nào viết hoa đúng tất cả các chỗ? | Pan Novák jel do Brna. | pan Novák jel do Brna.; Pan novák jel do Brna. | Đầu câu viết hoa (Pan), họ Novák và thành phố Brno là tên riêng → viết hoa.
`),
  'cz2-yi': parseItems(`
# easy
Doplň: ch_tit | Điền i hay y: ch_tit (bắt, chộp) | y | i; í | Sau phụ âm cứng CH viết y → chytit.
# medium
Doplň: ž_rafa | Điền i hay y: ž_rafa (hươu cao cổ) | i | y; ý | Sau phụ âm mềm Ž viết i → žirafa.
# hard
Doplň: Pejsek honil kočku a k_vl ocasem. | Điền i/í hay y/ý: Chú chó đuổi mèo và vẫy đuôi. | ý | í; i | Sau phụ âm cứng K viết y/ý, ở đây âm dài → kývl.
`),
  'cz2-vety': parseItems(`
# easy
Jaké znaménko patří na konec? „Babička peče koláč ☐“ | Cuối câu „Bà đang nướng bánh ☐“ cần dấu gì? | . | ?; ! | Câu kể lại sự việc → dấu chấm.
# medium
Jaká je to věta? „Kolik je hodin?“ | Đây là loại câu gì? „Mấy giờ rồi?“ | tázací | oznamovací; rozkazovací | Câu hỏi, kết thúc bằng dấu hỏi → câu nghi vấn (tázací).
# hard
Jaká je to věta? „Kéž by nepršelo!“ | Đây là loại câu gì? „Ước gì trời đừng mưa!“ | přací | rozkazovací; tázací | Câu bày tỏ mong ước, bắt đầu bằng „Kéž“ → câu cầu khiến mong ước (přací).
`),
  'cz3-pairs': parseItems(`
# easy
Doplň: zu_ (zuby) | Điền chữ cuối: zu_ (răng) – thử: zuby | b | p; v | zuby nghe rõ B → zub.
Doplň: le_ (ledy) | Điền chữ cuối: le_ (băng, đá) – thử: ledy | d | t; ť | ledy nghe rõ D → led.
# medium
Doplň: sní_ (sněhu) | Điền chữ cuối: sní_ (tuyết) – thử: sněhu | h | ch; k | sněhu nghe rõ H → sníh.
# hard
Doplň: tvaro_ (tvarohu) | Điền chữ cuối: tvaro_ (phô mai tươi) – thử: tvarohu | h | ch; g | tvarohu nghe rõ H → tvaroh.
`),
  'cz3-druhy': parseItems(`
# easy
Jaký slovní druh je „běhat“? | „běhat“ (chạy) là từ loại gì? | sloveso | podstatné jméno; přídavné jméno | běhat chỉ hành động → động từ (sloveso).
# medium
Najdi přídavné jméno ve větě „Na louce roste žlutý květ.“ | Tìm tính từ trong câu „Trên đồng cỏ mọc một bông hoa vàng.“ | žlutý | louce; květ | žlutý (màu vàng) trả lời câu hỏi jaký? → tính từ.
# hard
Které slovo ve větě „Malý pejsek rychle běží domů.“ je podstatné jméno? | Từ nào trong câu „Chú chó nhỏ chạy nhanh về nhà.“ là danh từ? | pejsek | malý; běží | pejsek (chú chó) trả lời câu hỏi kdo? co? → danh từ.
`),
  'cz3-vyjm-b': parseItems(`
# easy
Doplň: b_k (zvíře na pastvě) | Điền i/í hay y/ý: b_k (con bò đực) | ý | í; i | býk là từ trong nhóm từ được liệt kê sau B → ý.
# medium
Doplň: Na zahradě rostou b_linky. | Điền i hay y: Trong vườn có trồng các loại thảo mộc. | y | i; í | bylinky cùng họ với bylina (từ liệt kê) → y.
# hard
Doplň: B_strá řeka tekla údolím. | Điền i hay y: Dòng sông chảy xiết qua thung lũng. | y | i; í | bystrý (nhanh, xiết) là từ liệt kê sau B → y.
`),
  'v4-geo': parseItems(`
# easy
Která hora je nejvyšší v Česku? | Ngọn núi nào cao nhất nước Séc? | Sněžka | Praděd; Lysá hora | Sněžka (1 603 m) trong dãy Krkonoše là đỉnh cao nhất.
Která hora je nejvyšší na Šumavě v Česku? | Đỉnh núi nào cao nhất phần Šumava thuộc Séc? | Plechý | Sněžka; Praděd | Plechý (1 378 m) là đỉnh cao nhất Šumava phía Séc. Sněžka ở Krkonoše, Praděd ở Jeseník.
# medium
Na které řece leží Brno? | Thành phố Brno nằm bên sông nào? | na Svratce | na Vltavě; na Odře | Brno nằm bên sông Svratka (và Svitava).
Do kterého moře odtéká voda z Labe? | Nước sông Labe đổ ra biển nào? | do Severního moře | do Černého moře; do Baltského moře | Sông Labe (Elbe) chảy qua Đức và đổ ra Biển Bắc.
# hard
Která řeka z Česka odtéká přes Dunaj do Černého moře? | Sông nào của Séc chảy qua sông Danube ra Biển Đen? | Morava | Odra; Labe | Morava đổ vào Danube → Biển Đen. Odra ra biển Baltic, Labe ra Biển Bắc.
`),
  'v4-neighbors': parseItems(`
# easy
Ve kterém sousedním státě leží město Drážďany? | Thành phố Dresden (Drážďany) nằm ở nước láng giềng nào? | v Německu | v Polsku; v Rakousku | Dresden là thủ phủ bang Sachsen của Đức.
Ve kterém sousedním státě leží město Krakov? | Thành phố Kraków (Krakov) nằm ở nước láng giềng nào? | v Polsku | na Slovensku; v Německu | Kraków là thành phố lớn ở miền nam Ba Lan.
# medium
Ve kterém sousedním státě leží město Košice? | Thành phố Košice nằm ở nước láng giềng nào? | na Slovensku | v Polsku; v Rakousku | Košice là thành phố lớn thứ hai của Slovakia.
# hard
Která řeka tvoří část hranice mezi Českem a Slovenskem? | Con sông nào tạo thành một phần biên giới Séc – Slovakia? | Morava | Labe; Ohře | Sông Morava chảy dọc một đoạn biên giới với Slovakia (gần Hodonín).
Se kterým sousedem má Česko nejdelší hranici? | Séc có đường biên giới dài nhất với nước láng giềng nào? | s Německem | s Polskem; s Rakouskem | Biên giới với Đức dài khoảng 810 km, dài hơn một chút so với Ba Lan.
`),
  'cz5-pady': parseItems(`
# easy
V jakém pádě je „do lesa“? Napiš číslo 1–7. | „do lesa“ (vào rừng) ở cách mấy? | 2 | 4; 6 | do + koho? čeho? → cách 2.
V jakém pádě je „Maminko!“? Napiš číslo 1–7. | „Maminko!“ (Mẹ ơi!) ở cách mấy? | 5 | 1; 3 | Gọi, xưng hô → cách 5 (vokativ).
# medium
V jakém pádě je „za domem“? Napiš číslo 1–7. | „za domem“ (sau nhà – ở đâu?) ở cách mấy? | 7 | 4; 6 | za + kým? čím? (kde?) → cách 7.
# hard
V jakém pádě je slovo „psa“ ve větě „Vidím na ulici velkého psa.“? | Từ „psa“ trong câu „Tôi thấy một con chó to trên phố.“ ở cách mấy? | 4 | 2; 1 | Vidím koho? co? → psa → cách 4.
`),
  'cz5-shoda': parseItems(`
# easy
Doplň: Holubi poletoval_ nad náměstím. | Điền i hay y: Đàn bồ câu bay lượn trên quảng trường. | i | y; a | holubi – giống đực động vật → i.
# medium
Doplň: Husy se pásl_ u rybníka. | Điền i, y hay a: Đàn ngỗng ăn cỏ bên ao. | y | i; a | husy – giống cái → y.
# hard
Doplň: Kluci a holky běhal_ po hřišti. | Điền i, y hay a: Các bạn trai và bạn gái chạy trên sân chơi. | i | y; a | Có danh từ giống đực động vật (kluci) trong chủ ngữ → i.
`),
  'en5-grammar': parseItems(`
# easy
Doplň: My dog ___ got long ears. | Điền: Con chó của tôi có đôi tai dài. | has | have; is | Ngôi thứ 3 số ít (my dog = it) → has got.
# medium
Doplň: They ___ got a big house. | Điền: Họ có một ngôi nhà lớn. | have | has; are | they → have got.
# hard
Doplň: ___ you twelve? Yes, I am. | Điền: Bạn 12 tuổi à? Đúng vậy. | Are | Is; Have | Tuổi dùng động từ to be, với you → Are.
`),
  'f6-veliciny': parseItems(`
# easy
Kolik metrů je 1 km? | 1 km bằng bao nhiêu mét? | 1000 m | 100 m; 10 000 m | kilo = 1000 → 1 km = 1000 m.
Kolik mililitrů je 1 litr? | 1 lít bằng bao nhiêu mililít? | 1000 ml | 100 ml; 10 ml | mili = một phần nghìn → 1 l = 1000 ml.
Jaká je základní jednotka času? | Đơn vị cơ bản của thời gian là gì? | sekunda | minuta; hodina | Trong hệ SI, đơn vị cơ bản của thời gian là giây (s).
# medium
Kolik cm³ je 1 litr? | 1 lít bằng bao nhiêu cm³? | 1000 cm³ | 100 cm³; 10 cm³ | 1 l = 1 dm³ = 1000 cm³.
Jakou značkou označujeme hustotu? | Khối lượng riêng được ký hiệu bằng chữ gì? | ρ | m; V | Khối lượng riêng ký hiệu ρ (rô), m là khối lượng, V là thể tích.
Kolik kilogramů je 1 tuna? | 1 tấn bằng bao nhiêu kg? | 1000 kg | 100 kg; 10 000 kg | 1 t = 1000 kg.
# hard
Kolik sekund je 1 hodina? | 1 giờ bằng bao nhiêu giây? | 3600 s | 60 s; 360 s | 60 phút · 60 giây = 3600 s.
Těleso má hustotu 2,7 g/cm³ a objem 10 cm³. Jaká je jeho hmotnost? | Vật có khối lượng riêng 2,7 g/cm³, thể tích 10 cm³. Khối lượng là bao nhiêu? | 27 g | 2,7 g; 270 g | m = ρ · V = 2,7 · 10 = 27 g.
Kolik kg/m³ je 0,8 g/cm³? | 0,8 g/cm³ bằng bao nhiêu kg/m³? | 800 kg/m³ | 80 kg/m³; 8 kg/m³ | 1 g/cm³ = 1000 kg/m³ → 0,8 · 1000 = 800 kg/m³.
Těleso má hmotnost 120 g a objem 150 cm³. Bude plavat na vodě? | Vật nặng 120 g, thể tích 150 cm³. Vật có nổi trên nước không? | ano, má menší hustotu než voda | ne, má větší hustotu než voda; ne, protože je těžší než 100 g | ρ = 120 : 150 = 0,8 g/cm³ < 1 g/cm³ (nước) → nổi.
`),
  'z7-asie': parseItems(`
# easy
Hlavní město Číny je… | Thủ đô của Trung Quốc là… | Peking | Šanghaj; Hongkong | Thủ đô Trung Quốc là Bắc Kinh (Peking).
Hlavní město Thajska je… | Thủ đô của Thái Lan là… | Bangkok | Hanoj; Manila | Bangkok là thủ đô Thái Lan, Manila là thủ đô Philippines.
Hlavní město Jižní Koreje je… | Thủ đô của Hàn Quốc là… | Soul | Pchjongjang; Tokio | Seoul (Soul). Pchjongjang là thủ đô Triều Tiên.
# medium
Hlavní město Indie je… | Thủ đô của Ấn Độ là… | Nové Dillí | Bombaj; Kalkata | Thủ đô Ấn Độ là New Delhi (Nové Dillí).
Největší město Vietnamu je… | Thành phố lớn nhất Việt Nam là… | Ho Či Minovo Město | Hanoj; Da Nang | TP. Hồ Chí Minh đông dân nhất, Hà Nội là thủ đô.
Která asijská země je ostrovní stát? | Nước châu Á nào là quốc đảo? | Japonsko | Mongolsko; Laos | Nhật Bản gồm nhiều đảo, Mông Cổ và Lào không giáp biển.
# hard
Hanojí protéká řeka… | Hà Nội nằm bên dòng sông… | Rudá řeka | Mekong; Ganga | Sông Hồng (Rudá řeka) chảy qua Hà Nội, Mekong ở miền Nam.
Které moře omývá pobřeží Vietnamu? | Biển nào bao quanh bờ biển Việt Nam? | Jihočínské moře | Rudé moře; Arabské moře | Bờ biển Việt Nam giáp Biển Đông (Jihočínské moře).
Nejhlubší jezero světa leží v Asii. Jak se jmenuje? | Hồ sâu nhất thế giới nằm ở châu Á. Tên hồ là gì? | Bajkal | Kaspické moře; Balaton | Hồ Baikal (Nga) sâu hơn 1 600 m. Balaton ở Hungary.
Monzuny přinášejí v jižní a jihovýchodní Asii každý rok… | Gió mùa hằng năm mang đến cho Nam Á và Đông Nam Á… | období dešťů | sníh po celé léto; sucho po celý rok | Gió mùa mùa hè mang mưa lớn → mùa mưa.
`),
  'd8-revoluce': parseItems(`
# easy
Kdo napsal knihu Babička? | Ai viết cuốn sách Babička (Bà ngoại)? | Božena Němcová | Karolina Světlá; Magdalena Dobromila Rettigová | Babička (1855) của Božena Němcová.
Kdo složil operu Prodaná nevěsta? | Ai sáng tác vở opera Cô dâu bị bán? | Bedřich Smetana | Antonín Dvořák; Leoš Janáček | Prodaná nevěsta là opera của Bedřich Smetana.
Kdo se roku 1804 stal francouzským císařem? | Năm 1804 ai trở thành hoàng đế Pháp? | Napoleon Bonaparte | Ludvík XVI.; Maxmilián Robespierre | Napoleon tự xưng hoàng đế năm 1804.
# medium
V roce 1815 byl Napoleon definitivně poražen v bitvě u… | Năm 1815 Napoleon thất bại hoàn toàn trong trận… | Waterloo | Slavkova; Lipska | Trận Waterloo (Bỉ) năm 1815 chấm dứt thời Napoleon.
Kdo vydal velký Slovník česko-německý? | Ai biên soạn bộ Từ điển Séc – Đức lớn? | Josef Jungmann | Josef Dobrovský; Karel Havlíček Borovský | Josef Jungmann xuất bản từ điển 5 tập (1834–1839).
Kdo vynalezl lodní šroub? | Ai phát minh chân vịt tàu thủy? | Josef Ressel | Prokop Diviš; James Watt | Josef Ressel (sinh ở Chrudim). Watt cải tiến máy hơi nước, Diviš làm cột thu lôi.
Který rakouský císař vládl od roku 1848 do roku 1916? | Hoàng đế Áo nào trị vì từ 1848 đến 1916? | František Josef I. | Ferdinand V.; Karel I. | František Josef I. trị vì 68 năm.
# hard
Co bylo v českých zemích zrušeno v revolučním roce 1848? | Năm cách mạng 1848, điều gì bị bãi bỏ ở các vùng đất Séc? | robota | povinná školní docházka; monarchie | Năm 1848 bãi bỏ chế độ lao dịch (robota) cho địa chủ.
Kdy bylo poprvé otevřeno Národní divadlo v Praze? | Nhà hát Quốc gia Praha mở cửa lần đầu năm nào? | 1881 | 1848; 1918 | Mở năm 1881, bị cháy, mở lại năm 1883.
První vlak s parní lokomotivou přijel roku 1839 do Brna z… | Năm 1839, chuyến tàu hơi nước đầu tiên đến Brno từ… | Vídně | Prahy; Linze | Tuyến đường sắt phía Bắc Vídeň – Brno (1839).
`),
  'z9-kraje': parseItems(`
# easy
Krajské město Kraje Vysočina je… | Thủ phủ vùng Vysočina là… | Jihlava | Třebíč; Havlíčkův Brod | Thủ phủ vùng Vysočina là Jihlava.
Ve kterém kraji leží zámek Hluboká nad Vltavou? | Lâu đài Hluboká nad Vltavou nằm ở vùng nào? | v Jihočeském kraji | v Plzeňském kraji; v Kraji Vysočina | Hluboká gần České Budějovice, thuộc vùng Nam Bohemia.
Krajské město Ústeckého kraje je… | Thủ phủ vùng Ústí là… | Ústí nad Labem | Teplice; Most | Ústí nad Labem là thủ phủ vùng Ústí.
# medium
Které z těchto měst je krajské? | Thành phố nào sau đây là thủ phủ vùng? | Pardubice | Kolín; Tábor | Pardubice là thủ phủ vùng Pardubice.
Největší kraj ČR rozlohou je… | Vùng lớn nhất Séc về diện tích là… | Středočeský | Jihočeský; Jihomoravský | Vùng Trung Bohemia (~11 000 km²) lớn hơn Nam Bohemia (~10 000 km²).
Hlavní město Praha je zároveň… | Thủ đô Praha đồng thời là… | samostatný kraj | součást Středočeského kraje; součást Jihočeského kraje | Praha là một vùng riêng, dù nằm giữa vùng Trung Bohemia.
# hard
Kutná Hora (památka UNESCO) leží v kraji… | Kutná Hora (di sản UNESCO) nằm ở vùng… | Středočeském | Pardubickém; Kraji Vysočina | Kutná Hora thuộc vùng Trung Bohemia.
Telč (památka UNESCO) leží v kraji… | Telč (di sản UNESCO) nằm ở vùng… | Kraji Vysočina | Jihočeském; Jihomoravském | Telč thuộc vùng Vysočina.
Lednicko-valtický areál leží v kraji… | Quần thể Lednice – Valtice nằm ở vùng… | Jihomoravském | Zlínském; Olomouckém | Lednice – Valtice ở Nam Moravia, gần biên giới Áo.
Které krajské město leží na soutoku Labe a Orlice? | Thủ phủ vùng nào nằm ở nơi hợp lưu sông Labe và Orlice? | Hradec Králové | Pardubice; Kolín | Hradec Králové nằm nơi sông Orlice đổ vào Labe.
`),
  'ex8-math': parseItems(`
# easy
Babička upekla 48 koláčů. Třetinu snědli vnuci a ze zbytku dala polovinu sousedce. Kolik koláčů jí zůstalo? | Bà nướng 48 cái bánh. Các cháu ăn một phần ba, phần còn lại bà cho hàng xóm một nửa. Bà còn bao nhiêu cái? | 16 | 24; 8 | 48 : 3 = 16 bị ăn, còn 32, cho đi một nửa → còn 16.
# medium
Obdélník má obvod 30 cm a jedna jeho strana je o 3 cm delší než druhá. Jaký je obsah obdélníku? | Hình chữ nhật có chu vi 30 cm, một cạnh dài hơn cạnh kia 3 cm. Diện tích là bao nhiêu? | 54 cm² | 45 cm²; 60 cm² | Nửa chu vi 15 cm: cạnh 6 cm và 9 cm, diện tích 6 · 9 = 54 cm².
Vlak vyjel v 8.45 a jel 2 hodiny 35 minut. V kolik hodin přijel do cíle? | Tàu chạy lúc 8.45 và đi 2 giờ 35 phút. Tàu đến nơi lúc mấy giờ? | v 11.20 | v 10.20; v 11.10 | 8.45 + 2 h = 10.45, + 35 phút = 11.20.
# hard
Tři kamarádi mají dohromady 90 Kč. Petr má dvakrát víc než Jan a Ota má o 10 Kč víc než Jan. Kolik korun má Petr? | Ba bạn có tổng 90 Kč. Petr có gấp đôi Jan, Ota nhiều hơn Jan 10 Kč. Petr có bao nhiêu Kč? | 40 Kč | 20 Kč; 30 Kč | Jan = x: x + 2x + x + 10 = 90 → 4x = 80 → x = 20, Petr 40 Kč.
`),
  'ex6-math': parseItems(`
# easy
Kolik jsou tři osminy z 96? | Ba phần tám của 96 là bao nhiêu? | 36 | 32; 48 | 96 : 8 = 12, 12 · 3 = 36.
# medium
Cyklista ujel 36 km za 1,5 hodiny. Jakou jel průměrnou rychlostí? | Người đi xe đạp đi 36 km trong 1,5 giờ. Vận tốc trung bình là bao nhiêu? | 24 km/h | 18 km/h; 54 km/h | v = 36 : 1,5 = 24 km/h.
# hard
Zboží za 500 Kč nejprve zdražili o 20 % a potom zlevnili o 20 %. Kolik stojí nyní? | Món hàng giá 500 Kč tăng giá 20 % rồi giảm giá 20 %. Giá bây giờ là bao nhiêu? | 480 Kč | 500 Kč; 520 Kč | 500 · 1,2 = 600, 600 · 0,8 = 480 Kč (giảm tính trên giá mới).
`),
  'ex4-math': parseItems(`
# easy
Rozložte na součin: x² − 49 | Phân tích thành nhân tử: x² − 49 | (x − 7)(x + 7) | (x − 7)²; (x + 7)² | Hiệu hai bình phương: a² − b² = (a − b)(a + b).
# medium
Válec má poloměr podstavy 3 cm a výšku 10 cm. Jaký je jeho objem? (π ≈ 3,14) | Hình trụ có bán kính đáy 3 cm, chiều cao 10 cm. Thể tích là bao nhiêu? (π ≈ 3,14) | 282,6 cm³ | 94,2 cm³; 188,4 cm³ | V = π · r² · v = 3,14 · 9 · 10 = 282,6 cm³.
# hard
Na dvoře jsou slepice a králíci, dohromady mají 20 hlav a 56 nohou. Kolik je králíků? | Trong sân có gà và thỏ, tổng cộng 20 đầu và 56 chân. Có bao nhiêu con thỏ? | 8 | 12; 6 | Nếu cả 20 con là gà: 40 chân, thừa 16 chân, mỗi thỏ thêm 2 chân → 8 thỏ.
`),
}
