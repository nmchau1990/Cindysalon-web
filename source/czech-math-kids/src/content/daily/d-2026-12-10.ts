import { parseItems } from '../more/parse'

export default {
  'g1-shapes': parseItems(`
# easy
Kolik rohů mají dohromady obdélník a kruh? | Hình chữ nhật và hình tròn có tổng cộng mấy góc? | 4 | 5; 3 | 4 + 0 = 4 (hình tròn không có góc).
Kolik stran mají dohromady dva čtverce? | Hai hình vuông có tổng cộng mấy cạnh? | 8 | 6; 10 | 4 + 4 = 8.
# medium
Kolik trojúhelníků má dohromady 9 stran? | Mấy hình tam giác thì có tổng cộng 9 cạnh? | 3 | 2; 4 | Mỗi hình tam giác có 3 cạnh: 3 + 3 + 3 = 9 → 3 hình.
O kolik víc rohů mají dva čtverce než jeden trojúhelník? | Hai hình vuông có nhiều hơn một hình tam giác mấy góc? | o 5 | o 4; o 6 | 4 + 4 = 8, 8 − 3 = 5.
# hard
Kolik rohů mají dohromady tři čtverce a jeden trojúhelník? | Ba hình vuông và một hình tam giác có tổng cộng mấy góc? | 15 | 14; 16 | 4 + 4 + 4 + 3 = 15.
Kolik stran mají dohromady dva trojúhelníky a dva čtverce? | Hai hình tam giác và hai hình vuông có tổng cộng mấy cạnh? | 14 | 12; 16 | 3 + 3 + 4 + 4 = 14.
`),
  'cz1-letters': parseItems(`
# easy
Kolik slabik má slovo „táta“? | Từ „táta“ (bố) có mấy âm tiết? | 2 | 1; 3 | tá-ta → 2 âm tiết.
Jakým písmenem začíná slovo „mrkev“? | Từ „mrkev“ (cà rốt) bắt đầu bằng chữ gì? | M | R; K | m-r-k-e-v → chữ đầu là M.
# medium
Jakým písmenem končí slovo „pes“? | Từ „pes“ (con chó) kết thúc bằng chữ gì? | S | P; E | p-e-s → chữ cuối là S.
# hard
Kolik slabik má slovo „pastelka“? | Từ „pastelka“ (bút chì màu) có mấy âm tiết? | 3 | 2; 4 | pas-tel-ka → 3 âm tiết.
`),
  'cz2-vety': parseItems(`
# easy
Jaká je to věta? „Kočka pije mléko.“ | Đây là loại câu gì? „Con mèo uống sữa.“ | oznamovací | tázací; rozkazovací | Câu kể lại một việc, kết thúc bằng dấu chấm → câu trần thuật (oznamovací).
Jaké znaménko patří na konec? „Kde bydlíš ☐“ | Cuối câu „Bạn sống ở đâu ☐“ cần dấu gì? | ? | .; ! | Câu hỏi (tázací) kết thúc bằng dấu hỏi.
# medium
Jaká je to věta? „Přines mi vodu!“ | Đây là loại câu gì? „Mang nước cho tôi!“ | rozkazovací | přací; oznamovací | Câu ra lệnh, yêu cầu → câu mệnh lệnh (rozkazovací).
# hard
Jaká je to věta? „Kéž by dnes sněžilo!“ | Đây là loại câu gì? „Ước gì hôm nay có tuyết!“ | přací | rozkazovací; tázací | Câu bày tỏ mong ước, thường bắt đầu bằng „Kéž“ → câu cầu mong (přací).
`),
  'cz2-names': parseItems(`
# easy
Které slovo je jméno koně? | Từ nào là tên một con ngựa? | Ferda | kůň; hříbě | Ferda là tên riêng nên viết hoa, còn kůň (ngựa) và hříbě (ngựa con) là danh từ chung.
# medium
Ve které větě je jméno psa napsané správně? | Câu nào viết đúng tên con chó? | Náš pes se jmenuje Rex. | Náš pes se jmenuje rex.; Náš Pes se jmenuje rex. | Tên riêng Rex viết hoa, còn pes (con chó) là danh từ chung viết thường.
# hard
Ve které větě jsou obě velká písmena správně? | Câu nào viết hoa đúng cả hai chỗ? | Petr jel do Plzně. | petr jel do Plzně.; Petr jel do plzně. | Đầu câu và tên người Petr viết hoa, tên thành phố Plzeň cũng viết hoa.
`),
  'cz2-yi': parseItems(`
# easy
Doplň: r_bník | Điền i hay y: r_bník (cái ao) | y | i; í | Sau phụ âm cứng R viết y.
# medium
Doplň: Děti si č_stily zuby. | Điền i hay y: Bọn trẻ đánh răng. | i | y; ý | Sau phụ âm mềm Č viết i.
# hard
Doplň: Tatínek ř_dil auto opatrně. | Điền i/í hay y/ý: Bố lái xe cẩn thận. | í | ý; y | Sau phụ âm mềm Ř viết i/í → řídil.
`),
  'cz3-pairs': parseItems(`
# easy
Doplň: obla_ (oblaka) | Điền chữ cuối: obla_ (đám mây) – thử: oblaka | k | g; h | oblaka nghe rõ K → oblak.
Doplň: me_ (medu) | Điền chữ cuối: me_ (mật ong) – thử: medu | d | t; ť | medu nghe rõ D → med.
# medium
Doplň: dě_ (dědové) | Điền chữ cuối: dě_ (ông) – thử: dědové | d | t; ď | dědové nghe rõ D → děd.
# hard
Doplň: lo_ (lodě) | Điền chữ cuối: lo_ (con thuyền) – thử: lodě | ď | ť; d | lodě nghe rõ Ď (dě = ďe) → loď.
`),
  'cz3-druhy': parseItems(`
# easy
Jaký slovní druh je „jablko“? | „jablko“ (quả táo) là từ loại gì? | podstatné jméno | sloveso; přídavné jméno | Hỏi kdo? co? → co? jablko → danh từ.
# medium
Jaký slovní druh je „smutný“? | „smutný“ (buồn) là từ loại gì? | přídavné jméno | podstatné jméno; sloveso | Hỏi jaký? → smutný → tính từ.
# hard
Které slovo ve větě „Babička peče sladký koláč.“ je sloveso? | Trong câu „Bà nướng bánh ngọt.“ từ nào là động từ? | peče | sladký; koláč | Hỏi co dělá? → peče (nướng) → động từ.
`),
  'cz3-vyjm-b': parseItems(`
# easy
Doplň: Teta b_dlí v Brně. | Điền i hay y: Dì sống ở Brno. | y | i; í | bydlet là từ liệt kê sau B → y.
# medium
Doplň: Na louce skákala zelená kob_lka. | Điền i hay y: Trên đồng cỏ có con châu chấu xanh nhảy. | y | i; í | kobylka là từ liệt kê sau B → y.
# hard
Doplň: Nad komínem stoupal b_lý kouř. | Điền i/í hay y/ý: Trên ống khói bốc lên khói trắng. | í | ý; y | bílý (trắng) không thuộc từ liệt kê sau B → í.
`),
  'v4-geo': parseItems(`
# easy
Na které řece leží Český Krumlov? | Český Krumlov nằm bên sông nào? | Vltava | Labe; Morava | Český Krumlov nằm bên sông Vltava ở Nam Bohemia.
Ve kterém pohoří leží Praděd? | Núi Praděd nằm trong dãy núi nào? | Hrubý Jeseník | Krkonoše; Šumava | Praděd (1491 m) là đỉnh cao nhất dãy Hrubý Jeseník.
# medium
Která řeka je nejdelší na území Česka? | Sông nào dài nhất trên lãnh thổ Séc? | Vltava | Labe; Morava | Vltava dài khoảng 430 km, toàn bộ chảy trong nước Séc.
# hard
Nejvyšší hora Krušných hor je… | Đỉnh cao nhất dãy Krušné hory là… | Klínovec | Sněžka; Lysá hora | Klínovec (1244 m) là đỉnh cao nhất Krušné hory.
`),
  'cz4-stavba': parseItems(`
# easy
Jaká je předpona ve slově „vyletět“? | Tiền tố trong từ „vyletět“ (bay ra) là gì? | vy | v; let | vy- + letět → tiền tố vy.
# medium
Jaká je přípona ve slově „kuchař“? | Hậu tố trong từ „kuchař“ (đầu bếp) là gì? | ař | kuch; r | kuch-ař → hậu tố -ař, giống pekař, rybář.
# hard
Které slovo NENÍ příbuzné se slovem „hrad“? | Từ nào KHÔNG cùng họ với từ „hrad“ (lâu đài)? | hrách | hradní; hradby | hrách (đậu Hà Lan) chỉ giống âm, không cùng gốc hrad.
`),
  'v4-neighbors': parseItems(`
# easy
Které z těchto měst leží v Polsku? | Thành phố nào sau đây nằm ở Ba Lan? | Krakov | Vídeň; Drážďany | Krakov ở Ba Lan, Vídeň ở Áo, Drážďany ở Đức.
# medium
Na které řece leží Vídeň? | Thủ đô Vienna (Vídeň) nằm bên sông nào? | Dunaj | Vltava; Inn | Vídeň nằm bên sông Danube (Dunaj).
# hard
Které z těchto měst NELEŽÍ v Německu? | Thành phố nào KHÔNG nằm ở Đức? | Linec | Mnichov; Drážďany | Linec (Linz) thuộc Áo, Mnichov và Drážďany thuộc Đức.
`),
  'cz5-pady': parseItems(`
# easy
V jakém pádě je „na stole“? Napiš číslo 1–7. | „na stole“ (trên bàn) ở cách mấy? | 6 | 4; 7 | na + o kom? o čem? (kde?) → cách 6.
Ptáme se „koho? co?“. Který je to pád? | Hỏi „koho? co?“ (ai? cái gì? – bổ ngữ) là cách mấy? | 4 | 1; 2 | Câu hỏi koho? co? là cách 4.
# medium
V jakém pádě je „vedle školy“? Napiš číslo 1–7. | „vedle školy“ (cạnh trường) ở cách mấy? | 2 | 6; 3 | vedle + koho? čeho? → cách 2.
# hard
V jakém pádě je slovo „dědečkovi“ ve větě „Poslal jsem dopis dědečkovi.“? | Từ „dědečkovi“ trong câu „Tôi gửi thư cho ông.“ ở cách mấy? | 3 | 6; 2 | Gửi cho komu? → dědečkovi → cách 3.
`),
  'cz5-shoda': parseItems(`
# easy
Doplň: Kocouři mňoukal_ pod oknem. | Điền i / y / a: Những con mèo đực kêu dưới cửa sổ. | i | y; a | kocouři – giống đực động vật → i.
# medium
Doplň: Mosty se třásl_ ve větru. | Điền i / y / a: Những cây cầu rung trong gió. | y | i; a | mosty – giống đực bất động vật → y.
# hard
Doplň: Ovce a kozy se pásl_ na louce. | Điền i / y / a: Cừu và dê gặm cỏ trên đồng. | y | i; a | ovce và kozy đều giống cái → y.
`),
  'en5-grammar': parseItems(`
# easy
Doplň: My grandma ___ seventy years old. | Điền: Bà tôi 70 tuổi. | is | are; am | Chủ ngữ số ít (my grandma = she) → is.
# medium
Doplň: Our teacher ___ got a red car. | Điền: Cô giáo chúng tôi có một chiếc xe màu đỏ. | has | have; is | Ngôi thứ ba số ít (she/he) → has got.
# hard
Doplň: Are you and Tom brothers? Yes, we ___. | Điền: Bạn và Tom là anh em à? Vâng, chúng tôi là. | are | is; am | Trả lời ngắn với we → Yes, we are.
`),
  'o6-symboly': parseItems(`
# easy
Kolik barev má česká vlajka? | Quốc kỳ Séc có mấy màu? | 3 | 2; 4 | Trắng, đỏ và xanh lam → 3 màu.
Jakou barvu má klín na české vlajce? | Hình tam giác (klín) trên quốc kỳ Séc màu gì? | modrou | červenou; bílou | Klín bên trái lá cờ màu xanh lam.
Jak se jmenuje státní svátek 1. května? | Ngày lễ 1/5 ở Séc tên là gì? | Svátek práce | Den vítězství; Den české státnosti | 1/5 là Ngày Quốc tế Lao động (Svátek práce).
# medium
Kdo složil hudbu české hymny? | Ai sáng tác nhạc quốc ca Séc? | František Škroup | Bedřich Smetana; Antonín Dvořák | Nhạc bài „Kde domov můj“ do František Škroup sáng tác.
Kdo napsal text české hymny? | Ai viết lời quốc ca Séc? | Josef Kajetán Tyl | Karel Hynek Mácha; Božena Němcová | Lời bài „Kde domov můj“ do Josef Kajetán Tyl viết.
Den obnovy samostatného českého státu je… | Ngày khôi phục nhà nước Séc độc lập là… | 1. ledna | 28. října; 17. listopadu | Ngày 1/1/1993 Cộng hòa Séc ra đời → lễ 1. ledna.
# hard
Ze které divadelní hry pochází píseň Kde domov můj? | Bài „Kde domov můj“ có nguồn gốc từ vở kịch nào? | Fidlovačka | Prodaná nevěsta; Strakonický dudák | Bài hát xuất hiện lần đầu trong vở Fidlovačka (1834) của J. K. Tyl.
Jaké zvíře je ve znaku Čech? | Con vật nào có trên huy hiệu vùng Čechy? | dvouocasý lev | orlice; medvěd | Huy hiệu Čechy là sư tử bạc hai đuôi trên nền đỏ.
Kolik polí má velký státní znak České republiky? | Đại quốc huy Séc chia làm mấy ô? | 4 | 3; 2 | Khiên chia 4 ô: 2 ô Čechy, 1 ô Morava, 1 ô Slezsko.
Jaké zvíře je ve znaku Slezska? | Con vật nào có trên huy hiệu vùng Slezsko? | černá orlice | stříbrný lev; zelený drak | Slezsko có đại bàng đen trên nền vàng.
`),
  'd7-morava': parseItems(`
# easy
Jak se podle pověsti jmenoval oráč, kterého si vzala kněžna Libuše? | Theo truyền thuyết, người nông dân cày ruộng mà nữ công tước Libuše lấy làm chồng tên là gì? | Přemysl | Krok; Čech | Theo truyền thuyết, Libuše lấy Přemysl Oráč – tổ tiên dòng họ Přemyslovci.
Ve kterém století existovala Velká Morava? | Đại Moravia tồn tại vào thế kỷ nào? | v 9. století | v 12. století; v 5. století | Đại Moravia tồn tại khoảng năm 830 đến đầu thế kỷ 10.
Odkud přišli Cyril a Metoděj na Velkou Moravu? | Cyril và Metoděj đến Đại Moravia từ đâu? | z Byzantské říše | z Franské říše; z Říma | Hai anh em được hoàng đế Byzantine phái đến theo lời mời của Rastislav.
# medium
Kdo byla babička svatého Václava? | Bà nội của thánh Václav là ai? | Ludmila | Drahomíra; Libuše | Thánh Ludmila là bà nội và người dạy dỗ Václav.
Kdo byla matka svatého Václava? | Mẹ của thánh Václav là ai? | Drahomíra | Ludmila; Libuše | Mẹ Václav là Drahomíra.
Kde byl zavražděn svatý Václav? | Thánh Václav bị sát hại ở đâu? | ve Staré Boleslavi | v Praze; na Vyšehradě | Václav bị giết ở Stará Boleslav, sau đó được chôn ở Praha.
Které místo bylo jedním z hlavních center Velké Moravy? | Nơi nào là một trung tâm chính của Đại Moravia? | Mikulčice | Vyšehrad; Budeč | Mikulčice ở Nam Moravia là thành lũy lớn của Đại Moravia, Vyšehrad và Budeč ở Čechy.
# hard
Za vlády kterého knížete dosáhla Velká Morava největšího rozsahu? | Đại Moravia rộng lớn nhất dưới thời công tước nào? | Svatopluk | Rastislav; Mojmír I. | Dưới thời Svatopluk I. (870–894) Đại Moravia rộng nhất.
Kdo byl prvním pokřtěným přemyslovským knížetem? | Công tước Přemyslovci đầu tiên chịu phép rửa tội là ai? | Bořivoj | Václav; Boleslav | Bořivoj I. được rửa tội, theo truyền thống bởi Metoděj.
Jak se jmenoval první známý vládce Velké Moravy? | Người cai trị đầu tiên được biết của Đại Moravia tên là gì? | Mojmír I. | Svatopluk; Rastislav | Mojmír I. là vị công tước đầu tiên, sau đó là Rastislav và Svatopluk.
`),
  'ch8-smesi': parseItems(`
# easy
Která z těchto látek je směs? | Chất nào sau đây là hỗn hợp? | minerální voda | destilovaná voda; kyslík | Nước khoáng có hòa tan nhiều chất → hỗn hợp. Nước cất và oxy là chất tinh khiết.
Jak se nazývá oddělování pevné látky od kapaliny přes filtrační papír? | Tách chất rắn khỏi chất lỏng qua giấy lọc gọi là gì? | filtrace | destilace; krystalizace | Lọc (filtrace): chất rắn giữ lại trên giấy lọc.
Piktogram s lebkou a zkříženými hnáty označuje látku… | Biểu tượng đầu lâu xương chéo cảnh báo chất… | toxickou | hořlavou; žíravou | Đầu lâu xương chéo = chất độc (toxická).
# medium
Mlha je směs… | Sương mù là hỗn hợp của… | kapaliny v plynu | pevné látky v plynu; plynu v kapalině | Sương mù là các giọt nước nhỏ (lỏng) trong không khí (khí).
Pěna je směs… | Bọt là hỗn hợp của… | plynu v kapalině | kapaliny v plynu; pevné látky v kapalině | Bọt là bóng khí nằm trong chất lỏng.
Směs, ve které rozlišíme složky pouhým okem, je… | Hỗn hợp mà mắt thường thấy được các thành phần là… | různorodá | stejnorodá; chemicky čistá látka | Hỗn hợp không đồng nhất (různorodá), ví dụ cát trong nước.
Jak se nazývá oddělování složek podle rozdílné teploty varu? | Tách các chất dựa trên nhiệt độ sôi khác nhau gọi là gì? | destilace | filtrace; usazování | Chưng cất (destilace) tách chất theo nhiệt độ sôi.
# hard
Jak se nazývá roztok, ve kterém se za dané teploty už další látka nerozpustí? | Dung dịch mà ở nhiệt độ đó không hòa tan thêm được chất nữa gọi là gì? | nasycený | nenasycený; zředěný | Dung dịch bão hòa (nasycený).
Ve 200 g roztoku je rozpuštěno 30 g soli. Jaký je hmotnostní zlomek soli? | Trong 200 g dung dịch có 30 g muối. Nồng độ phần trăm khối lượng của muối là bao nhiêu? | 15 % | 30 %; 13 % | 30 : 200 = 0,15 = 15 %.
Kolik gramů cukru je ve 250 g osmiprocentního roztoku? | 250 g dung dịch đường 8 % chứa bao nhiêu gam đường? | 20 g | 8 g; 25 g | 250 · 0,08 = 20 g.
`),
  'ch9-organika': parseItems(`
# easy
Kolik atomů uhlíku má molekula ethanu? | Phân tử etan có mấy nguyên tử cacbon? | 2 | 1; 3 | Ethan C₂H₆ có 2 nguyên tử C.
Butan má vzorec… | Công thức của butan là… | C₄H₁₀ | C₃H₈; C₄H₈ | Ankan có 4 C: C₄H₁₀. C₃H₈ là propan.
Ze které suroviny se vyrábí většina plastů? | Phần lớn chất dẻo được sản xuất từ nguyên liệu nào? | z ropy | z vápence; ze dřeva | Đa số nhựa làm từ dầu mỏ (ropa).
# medium
Jak se nazývají uhlovodíky, které mají mezi atomy uhlíku jen jednoduché vazby? | Hydrocacbon chỉ có liên kết đơn giữa các nguyên tử C gọi là gì? | alkany | alkeny; alkyny | Ankan (alkany) chỉ có liên kết đơn.
Ethen (ethylen) má mezi atomy uhlíku… | Eten (etylen) giữa hai nguyên tử C có… | dvojnou vazbu | trojnou vazbu; jen jednoduchou vazbu | Ethen CH₂=CH₂ có một liên kết đôi.
Ethyn (acetylen) se používá hlavně při… | Etin (axetilen) dùng chủ yếu để… | svařování a řezání kovů | výrobě cukru; hašení požárů | Ngọn lửa axetilen rất nóng nên dùng để hàn và cắt kim loại.
Benzen patří mezi… | Benzen thuộc nhóm… | aromatické uhlovodíky | alkany; alkoholy | Benzen là hydrocacbon thơm (areny).
# hard
Kolik atomů vodíku má alkan s 5 atomy uhlíku? | Ankan có 5 nguyên tử C thì có bao nhiêu nguyên tử H? | 12 | 10; 14 | Công thức CₙH₂ₙ₊₂: 2 · 5 + 2 = 12 → C₅H₁₂ (pentan).
Kolik molekul kyslíku spotřebuje dokonalé hoření jedné molekuly methanu? | Đốt cháy hoàn toàn một phân tử metan cần bao nhiêu phân tử oxy? | 2 | 1; 4 | CH₄ + 2 O₂ → CO₂ + 2 H₂O.
Při nedokonalém hoření uhlovodíků vzniká jedovatý… | Khi hydrocacbon cháy không hoàn toàn sẽ sinh ra khí độc… | oxid uhelnatý | oxid uhličitý; dusík | Thiếu oxy sinh ra CO (oxid uhelnatý) – rất độc.
`),
  'ex8-math': parseItems(`
# easy
Ve třídě je 28 žáků. Dívek je o 4 víc než chlapců. Kolik je ve třídě chlapců? | Lớp có 28 học sinh. Số bạn gái nhiều hơn bạn trai 4 bạn. Lớp có bao nhiêu bạn trai? | 12 | 14; 16 | (28 − 4) : 2 = 12 bạn trai, 16 bạn gái.
# medium
Obdélník má obsah 48 cm² a šířku 6 cm. Jaký je jeho obvod? | Hình chữ nhật có diện tích 48 cm² và chiều rộng 6 cm. Chu vi là bao nhiêu? | 28 cm | 24 cm; 48 cm | Chiều dài 48 : 6 = 8 cm, chu vi 2 · (8 + 6) = 28 cm.
# hard
Tři sešity a dvě pravítka stojí 84 Kč. Pravítko je o 3 Kč levnější než sešit. Kolik stojí jeden sešit? | 3 quyển vở và 2 cây thước giá 84 Kč. Thước rẻ hơn vở 3 Kč. Một quyển vở giá bao nhiêu? | 18 Kč | 16 Kč; 20 Kč | 3s + 2(s − 3) = 84 → 5s = 90 → s = 18 Kč.
`),
  'ex6-math': parseItems(`
# easy
Kolik je 15 % z 260? | 15 % của 260 là bao nhiêu? | 39 | 26; 45 | 260 · 0,15 = 39.
# medium
Pět strojů vyrobí zakázku za 12 dní. Za kolik dní ji vyrobí 6 stejných strojů? | 5 máy làm xong đơn hàng trong 12 ngày. 6 máy như vậy làm xong trong mấy ngày? | 10 dní | 14 dní; 11 dní | Tỉ lệ nghịch: 5 · 12 = 60, 60 : 6 = 10 ngày.
# hard
Mapa má měřítko 1 : 50 000. Skutečná vzdálenost je 3,5 km. Kolik centimetrů je to na mapě? | Bản đồ tỉ lệ 1 : 50 000. Khoảng cách thực 3,5 km. Trên bản đồ là bao nhiêu cm? | 7 cm | 70 cm; 0,7 cm | 3,5 km = 350 000 cm, 350 000 : 50 000 = 7 cm.
`),
  'ex4-math': parseItems(`
# easy
Řešte rovnici: 7x + 3 = 4x + 18 | Giải phương trình: 7x + 3 = 4x + 18 | x = 5 | x = 3; x = 7 | 3x = 15 → x = 5.
# medium
Pravoúhlý trojúhelník má odvěsny 8 cm a 15 cm. Jak dlouhá je přepona? | Tam giác vuông có hai cạnh góc vuông 8 cm và 15 cm. Cạnh huyền dài bao nhiêu? | 17 cm | 23 cm; 13 cm | √(64 + 225) = √289 = 17 cm.
Cena 1 200 Kč se zvýšila o 15 %. Jaká je nová cena? | Giá 1 200 Kč tăng 15 %. Giá mới là bao nhiêu? | 1 380 Kč | 1 215 Kč; 1 350 Kč | 1 200 · 1,15 = 1 380 Kč.
# hard
Součet dvou čísel je 54 a jedno je o 12 větší než druhé. Jaký je jejich součin? | Tổng hai số là 54, số này lớn hơn số kia 12. Tích của chúng là bao nhiêu? | 693 | 702; 648 | x + (x + 12) = 54 → x = 21, số kia 33, 21 · 33 = 693.
`),
}
