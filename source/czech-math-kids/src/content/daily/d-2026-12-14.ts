import { parseItems } from '../more/parse'

export default {
  'g1-shapes': parseItems(`
# easy
Kolik stran mají dohromady tři trojúhelníky? | Ba hình tam giác có tổng cộng mấy cạnh? | 9 | 6; 12 | 3 + 3 + 3 = 9.
Kolik rohů mají dohromady čtverec a dva kruhy? | Một hình vuông và hai hình tròn có tổng cộng mấy góc? | 4 | 2; 6 | Hình vuông có 4 góc, hình tròn không có góc nào → 4.
# medium
Kolik obdélníků má dohromady 8 stran? | Mấy hình chữ nhật thì có tổng cộng 8 cạnh? | 2 | 3; 4 | Mỗi hình chữ nhật có 4 cạnh: 4 + 4 = 8 → 2 hình.
O kolik méně stran mají tři trojúhelníky než tři čtverce? | Ba hình tam giác có ít hơn ba hình vuông mấy cạnh? | o 3 | o 1; o 6 | 3 hình vuông: 12 cạnh, 3 hình tam giác: 9 cạnh, 12 − 9 = 3.
# hard
Kolik rohů mají dohromady tři obdélníky, dva trojúhelníky a jeden kruh? | Ba hình chữ nhật, hai hình tam giác và một hình tròn có tổng cộng mấy góc? | 18 | 16; 20 | 4 + 4 + 4 = 12, 3 + 3 = 6, hình tròn 0 góc → 12 + 6 = 18.
`),
  'p1-safety': parseItems(`
# easy
Kde stojíme, když u přechodu čekáme na zelenou? | Khi chờ đèn xanh ở vạch qua đường, ta đứng ở đâu? | na chodníku u kraje | na silnici; uprostřed přechodu | Chờ trên vỉa hè, sát mép đường, không bước xuống lòng đường.
Co uděláme, když babička doma omdlí a jsme s ní sami? | Nếu bà bị ngất ở nhà và chỉ có em với bà, em làm gì? | zavoláme 155 | půjdeme si hrát ven; pustíme si pohádku | Gọi ngay cấp cứu 155 (hoặc 112) và làm theo hướng dẫn.
# medium
Jaký tvar mají dopravní značky, které něco zakazují? | Biển báo cấm có hình dạng thế nào? | kulatý s červeným okrajem | trojúhelník s modrým okrajem; čtverec se zeleným okrajem | Biển cấm hình tròn, viền đỏ.
Proč nepouštíme draka u elektrických drátů? | Vì sao không thả diều gần dây điện? | může nás zasáhnout elektrický proud | drak se tam ušpiní; dráty jsou moc nízko | Diều vướng dây điện có thể làm ta bị điện giật.
# hard
Kdo má přednost na přechodu bez semaforu, když přijíždí tramvaj? | Ở vạch qua đường không có đèn, khi tàu điện đang tới thì ai được đi trước? | tramvaj | chodec; ten, kdo je rychlejší | Tàu điện không dừng nhanh được, người đi bộ phải chờ tàu điện đi qua.
`),
  'cz2-abc': parseItems(`
# easy
Které písmeno je v abecedě hned po M? | Chữ cái nào đứng ngay sau M trong bảng chữ cái? | N | O; L | ... L, M, N, O ... → sau M là N.
Které písmeno je v abecedě hned před D? | Chữ cái nào đứng ngay trước D? | Č | C; E | Bảng chữ cái Séc: C, Č, D → trước D là Č.
# medium
Které slovo je podle abecedy první: čáp, cesta, dům? | Từ nào đứng đầu theo thứ tự chữ cái: čáp, cesta, dům? | cesta | čáp; dům | C đứng trước Č, Č đứng trước D → cesta.
# hard
Které slovo je podle abecedy poslední: chata, hruška, dům? | Từ nào đứng cuối theo thứ tự chữ cái: chata, hruška, dům? | chata | hruška; dům | Trong tiếng Séc CH đứng sau H: dům, hruška, chata.
`),
  'cz2-names': parseItems(`
# easy
Které slovo je jméno křečka? | Từ nào là tên của một chú chuột hamster? | Pepík | křeček; zvířátko | Pepík là tên riêng nên viết hoa, křeček (chuột hamster) là danh từ chung.
# medium
Ve které větě je jméno hory napsané správně? | Câu nào viết đúng tên ngọn núi? | Na Sněžce leží sníh. | Na sněžce leží sníh.; Na Sněžce Leží sníh. | Sněžka là tên núi → viết hoa, các từ khác viết thường.
# hard
Ve které větě je jméno i příjmení napsané správně? | Câu nào viết đúng cả tên và họ? | Jmenuji se Pavel Novák. | Jmenuji se pavel Novák.; Jmenuji se Pavel novák. | Cả tên (Pavel) và họ (Novák) đều viết hoa.
`),
  'g2-units': parseItems(`
# easy
Kilogram mouky a kilogram cukru. Kolik kilogramů je to dohromady? | Một ki-lô-gam bột và một ki-lô-gam đường. Tổng cộng mấy ki-lô-gam? | 2 kg | 1 kg; 3 kg | 1 kg + 1 kg = 2 kg.
# medium
3 m 5 cm = ? cm | 3 m 5 cm = ? cm | 305 | 350; 35 | 3 m = 300 cm, 300 + 5 = 305 cm.
# hard
Tatínek koupil 3 pytle po 5 kg a jeden pytel 4 kg. Kolik kilogramů je to dohromady? | Bố mua 3 bao, mỗi bao 5 kg, và một bao 4 kg. Tổng cộng bao nhiêu ki-lô-gam? | 19 kg | 12 kg; 20 kg | 5 + 5 + 5 = 15, 15 + 4 = 19 kg.
`),
  'cz3-pairs': parseItems(`
# easy
Doplň: ro_ (rohy) | Điền chữ cuối: ro_ (cái sừng) – số nhiều rohy | h | ch; k | Số nhiều rohy nghe rõ h → roh.
Doplň: sli_ (slibu) | Điền chữ cuối: sli_ (lời hứa) – cách 2 slibu | b | p; v | Dạng slibu nghe rõ b → slib.
# medium
Doplň: chla_ (chladný) | Điền chữ cuối: chla_ (cái lạnh) – thử: chladný | d | t; ť | chladný nghe rõ d → chlad.
# hard
Doplň: Na náměstí byla velká pou_. (pouti) | Điền chữ cuối: Trên quảng trường có hội chợ lớn. – thử: pouti | ť | ď; t | Dạng pouti nghe rõ ť (ti) → pouť.
`),
  'cz3-druhy': parseItems(`
# easy
Jaký slovní druh je „pekař“? | „pekař“ (thợ làm bánh) là từ loại gì? | podstatné jméno | sloveso; přídavné jméno | Chỉ người, hỏi kdo? → danh từ.
# medium
Které slovo ve větě „Bílý sníh pokryl celou zahradu.“ je sloveso? | Trong câu „Tuyết trắng phủ kín cả khu vườn.“ từ nào là động từ? | pokryl | sníh; bílý | pokryl (phủ) trả lời co udělal? → động từ.
# hard
Které z těchto slov je přídavné jméno: zima, mrzne, mrazivý? | Từ nào là tính từ: zima, mrzne, mrazivý? | mrazivý | zima; mrzne | mrazivý trả lời jaký? → tính từ. zima là danh từ, mrzne là động từ.
`),
  'cz3-vyjm-b': parseItems(`
# easy
Doplň: b_dlení | Điền i hay y: b_dlení (nhà ở) | y | i; í | bydlení cùng họ với bydlit → y.
# medium
Doplň: Na pastvě se pásl b_k s kravami. | Điền í, ý hay i: Con bò đực gặm cỏ cùng đàn bò cái. | ý | í; i | býk (bò đực) là từ được liệt kê sau B → ý.
# hard
Doplň: Hodiny na věži b_ly poledne. | Điền i hay y: Đồng hồ trên tháp điểm giờ trưa. | i | y; ý | Ở đây là bít (đánh, điểm chuông), không phải být (thì, là) → bily.
`),
  'cz4-stavba': parseItems(`
# easy
Jaká je předpona ve slově „pomalovat“? | Tiền tố trong từ „pomalovat“ (vẽ kín) là gì? | po | pom; malovat | po- + malovat.
Jaká je přípona ve slově „zahradník“? | Hậu tố trong từ „zahradník“ (người làm vườn) là gì? | ník | zahrad; ík | zahrad-ník: gốc zahrad, hậu tố ník.
# medium
Jaký je společný kořen slov: lék, lékař, lékárna? | Gốc chung của các từ lék, lékař, lékárna là gì? | lék | lékař; ár | lék-ař, lék-árna → gốc lék.
# hard
Které slovo NENÍ příbuzné se slovem „sýr“? | Từ nào KHÔNG cùng họ với „sýr“ (phô mai)? | sírový | sýrový; sýrárna | sírový đến từ síra (lưu huỳnh), viết í chứ không phải ý.
`),
  'cz4-rod': parseItems(`
# easy
Jaký rod má podstatné jméno „myš“? | Danh từ „myš“ thuộc giống gì? | ženský | mužský; střední | ta myš → giống cái.
# medium
Doplň: ☐ báseň | Điền ten / ta / to: ☐ báseň | ta | ten; to | ta báseň → giống cái (dù kết thúc bằng phụ âm).
# hard
Jaký rod má podstatné jméno „kolega“? | Danh từ „kolega“ (đồng nghiệp nam) thuộc giống gì? | mužský | ženský; střední | ten kolega → giống đực, dù kết thúc bằng -a.
`),
  'v4-geo': parseItems(`
# easy
Na které řece leží České Budějovice? | České Budějovice nằm bên sông nào? | Vltava | Labe; Morava | České Budějovice nằm ở nơi sông Malše chảy vào sông Vltava.
# medium
Ve kterém pohoří pramení Odra? | Sông Odra bắt nguồn từ dãy núi nào? | Oderské vrchy | Krkonoše; Šumava | Odra bắt nguồn ở Oderské vrchy (miền Morava).
# hard
Která řeka tvoří hranici Česka se Slovenskem i s Rakouskem? | Sông nào tạo thành biên giới của Séc với cả Slovakia lẫn Áo? | Morava | Vltava; Ohře | Ở phía nam Morava, sông Morava chảy dọc biên giới với Slovakia và Áo.
`),
  'v5-map': parseItems(`
# easy
Vesnice A leží na mapě přímo nad vesnicí B. Kterým směrem jdeme z B do A? | Trên bản đồ làng A nằm ngay phía trên làng B. Từ B đến A ta đi hướng nào? | na sever | na jih; na východ | Phía trên bản đồ là hướng bắc.
# medium
Na mapě 1 : 50 000 je vzdálenost 8 cm. Kolik je to ve skutečnosti? | Trên bản đồ 1:50 000 khoảng cách là 8 cm. Thực tế là bao nhiêu? | 4 km | 40 km; 400 m | 1 cm = 500 m, 8 · 500 m = 4 000 m = 4 km.
Skutečná vzdálenost 3 km. Kolik cm na mapě 1 : 50 000? | 3 km trên bản đồ 1:50 000 là mấy cm? | 6 cm | 3 cm; 60 cm | 1 cm = 500 m, 3 000 : 500 = 6 cm.
# hard
Na mapě 1 : 25 000 je cesta dlouhá 12 cm. Kolik kilometrů je to ve skutečnosti? | Trên bản đồ 1:25 000 con đường dài 12 cm. Thực tế dài mấy ki-lô-mét? | 3 km | 30 km; 0,3 km | 1 cm = 250 m, 12 · 250 = 3 000 m = 3 km.
`),
  'cz5-pady': parseItems(`
# easy
V jakém pádě je „k řece“? Napiš číslo 1–7. | „k řece“ (đến bờ sông) ở cách mấy? | 3 | 2; 4 | k + komu? čemu? → cách 3.
# medium
V jakém pádě je slovo „tetu“ ve větě „V neděli navštívíme tetu.“? | Trong câu „Chủ nhật chúng ta đến thăm dì.“ từ „tetu“ ở cách mấy? | 4 | 3; 1 | Navštívíme koho? co? → tetu → cách 4.
# hard
V jakém pádě je slovo „nádražím“ ve větě „Sešli jsme se před nádražím.“? | Trong câu „Chúng tôi gặp nhau trước nhà ga.“ từ „nádražím“ ở cách mấy? | 7 | 6; 3 | před + kým? čím? → cách 7.
`),
  'cz5-shoda': parseItems(`
# easy
Doplň: Krávy se pásl_ na pastvě. | Điền i / y / a: Những con bò cái gặm cỏ trên bãi. | y | i; a | krávy – giống cái → y.
# medium
Doplň: Rohlíky voněl_ celou kuchyní. | Điền i / y / a: Bánh mì thơm khắp bếp. | y | i; a | rohlíky – giống đực bất động vật → y.
# hard
Doplň: Knihy a sešity ležel_ na stole. | Điền i / y / a: Sách và vở nằm trên bàn. | y | i; a | Giống cái + giống đực bất động vật (không có giống đực động vật) → y.
`),
  'd6-antika': parseItems(`
# easy
Které řecké město bylo hlavním soupeřem Athén? | Thành bang Hy Lạp nào là đối thủ chính của Athens? | Sparta | Řím; Kartágo | Athens và Sparta là hai thành bang mạnh nhất, thường đối đầu nhau.
Jak se jmenoval nejvyšší bůh starých Řeků? | Vị thần tối cao của người Hy Lạp cổ là ai? | Zeus | Jupiter; Poseidon | Zeus ngự trên đỉnh Olympos. Jupiter là tên gọi của người La Mã.
Jakým jazykem mluvili staří Římané? | Người La Mã cổ nói tiếng gì? | latinou | řečtinou; aramejštinou | Tiếng của người La Mã là tiếng Latinh.
# medium
Ve kterém roce se podle tradice konaly první olympijské hry? | Theo truyền thống, Thế vận hội đầu tiên diễn ra năm nào? | 776 př. n. l. | 753 př. n. l.; 476 n. l. | Năm 776 TCN ở Olympia. 753 TCN là năm lập thành Rome theo truyền thuyết.
Který makedonský král dobyl Perskou říši? | Vị vua Macedonia nào chinh phục Đế quốc Ba Tư? | Alexandr Veliký | Gaius Julius Caesar; Perikles | Alexandros Đại đế (thế kỷ 4 TCN) chinh phục Ba Tư.
Jak se jmenovalo hlavní náměstí a centrum veřejného života ve starém Římě? | Quảng trường chính, trung tâm đời sống công cộng của La Mã cổ tên là gì? | Forum Romanum | Akropolis; Koloseum | Forum Romanum là quảng trường trung tâm của Rome. Akropolis ở Athens, Colosseum là đấu trường.
Jak se jmenoval první římský císař? | Hoàng đế La Mã đầu tiên là ai? | Augustus | Nero; Konstantin Veliký | Octavianus nhận danh hiệu Augustus năm 27 TCN, trở thành hoàng đế đầu tiên.
# hard
Ve kterém roce byl zavražděn Gaius Julius Caesar? | Julius Caesar bị ám sát năm nào? | 44 př. n. l. | 476 n. l.; 753 př. n. l. | Caesar bị ám sát ngày 15. 3. năm 44 TCN.
U kterého místa porazili Řekové Peršany na souši roku 490 př. n. l.? | Năm 490 TCN người Hy Lạp đánh bại quân Ba Tư trên bộ ở đâu? | u Marathónu | u Thermopyl; u Kann | Trận Marathon năm 490 TCN. Thermopylae là năm 480 TCN, Cannae là trận của La Mã.
Který římský císař povolil křesťanství Milánským ediktem roku 313? | Hoàng đế La Mã nào cho phép đạo Kitô bằng Sắc lệnh Milano năm 313? | Konstantin Veliký | Nero; Augustus | Constantinus Đại đế ban Sắc lệnh Milano năm 313.
`),
  'f7-sila': parseItems(`
# easy
Jakou gravitační silou je přitahováno těleso o hmotnosti 2 kg? (g ≐ 10 N/kg) | Vật 2 kg bị Trái Đất hút với lực bao nhiêu? (g ≐ 10 N/kg) | 20 N | 2 N; 200 N | F = m · g = 2 · 10 = 20 N.
Kterým směrem působí gravitační síla Země? | Trọng lực của Trái Đất hướng về phía nào? | svisle dolů | vodorovně; svisle nahoru | Trọng lực luôn hướng thẳng đứng xuống dưới (về tâm Trái Đất).
Jak se nazývá síla, která brzdí pohyb těles, která se po sobě posouvají? | Lực cản chuyển động khi hai vật trượt lên nhau gọi là gì? | třecí síla | gravitační síla; vztlaková síla | Đó là lực ma sát (tření).
# medium
Těleso je přitahováno k Zemi silou 600 N. Jaká je jeho hmotnost? (g ≐ 10 N/kg) | Một vật bị Trái Đất hút với lực 600 N. Khối lượng của nó là bao nhiêu? (g ≐ 10 N/kg) | 60 kg | 6 kg; 600 kg | m = F : g = 600 : 10 = 60 kg.
Na páce: 40 N na rameni 1 m. Jaká síla na rameni 4 m ji vyrovná? | Đòn bẩy: lực 40 N ở cánh tay đòn 1 m. Lực nào ở cánh tay đòn 4 m cân bằng được? | 10 N | 160 N; 40 N | 40 · 1 = F · 4 → F = 10 N.
Kolik newtonů ukáže siloměr, na kterém visí závaží o hmotnosti 300 g? (g ≐ 10 N/kg) | Lực kế treo quả nặng 300 g chỉ bao nhiêu niutơn? (g ≐ 10 N/kg) | 3 N | 30 N; 0,3 N | 300 g = 0,3 kg, F = 0,3 · 10 = 3 N.
Výslednice dvou sil 50 N a 20 N opačného směru je… | Hợp lực của hai lực 50 N và 20 N ngược chiều là… | 30 N | 70 N; 0 N | Ngược chiều thì trừ: 50 − 20 = 30 N, theo chiều lực lớn hơn.
# hard
Na Měsíci je g ≐ 1,6 N/kg. Jakou gravitační silou je tam přitahován kosmonaut o hmotnosti 80 kg? | Trên Mặt Trăng g ≐ 1,6 N/kg. Phi hành gia 80 kg bị hút với lực bao nhiêu? | 128 N | 800 N; 50 N | F = 80 · 1,6 = 128 N.
Na páce visí na rameni 30 cm břemeno 200 N. Jakou silou musíme působit na rameni 1,2 m? | Đòn bẩy: vật nặng 200 N treo ở cánh tay đòn 30 cm. Cần lực bao nhiêu ở cánh tay đòn 1,2 m? | 50 N | 800 N; 60 N | 200 · 0,3 = F · 1,2 → 60 = 1,2 · F → F = 50 N.
Na těleso působí síla 30 N doprava a síly 10 N a 15 N doleva. Jaká je výslednice? | Một vật chịu lực 30 N sang phải, 10 N và 15 N sang trái. Hợp lực là bao nhiêu? | 5 N doprava | 55 N doleva; 5 N doleva | Sang trái: 10 + 15 = 25 N. 30 − 25 = 5 N, hướng sang phải.
`),
  'z8-sousede': parseItems(`
# easy
Jakou měnou platí v Německu? | Ở Đức người ta trả tiền bằng đồng tiền nào? | euro | zlotý; koruna | Đức dùng đồng euro.
Které moře omývá Polsko na severu? | Biển nào ở phía bắc Ba Lan? | Baltské moře | Severní moře; Jaderské moře | Ba Lan giáp biển Baltic.
Která řeka protéká Vídní i Bratislavou? | Sông nào chảy qua cả Vienna và Bratislava? | Dunaj | Labe; Visla | Sông Danube (Dunaj) chảy qua cả hai thủ đô.
# medium
Hlavní město Bavorska je… | Thủ phủ của bang Bavaria là… | Mnichov | Drážďany; Vídeň | München (Mnichov) là thủ phủ Bavaria. Dresden là thủ phủ Sachsen.
Druhé největší město Slovenska je… | Thành phố lớn thứ hai của Slovakia là… | Košice | Žilina; Nitra | Lớn nhất là Bratislava, thứ hai là Košice ở miền đông.
Kdy se Československo rozdělilo na Česko a Slovensko? | Tiệp Khắc tách thành Séc và Slovakia khi nào? | 1. 1. 1993 | 17. 11. 1989; 1. 5. 2004 | Hai nước độc lập từ ngày 1. 1. 1993.
Která řeka protéká Varšavou? | Sông nào chảy qua Warszawa? | Visla | Odra; Dunaj | Warszawa nằm bên sông Vistula (Visla).
# hard
Nejvyšší hora Německa je… | Ngọn núi cao nhất nước Đức là… | Zugspitze | Grossglockner; Brocken | Zugspitze (2 962 m) ở dãy Alps. Grossglockner là đỉnh cao nhất nước Áo.
Kolik spolkových zemí má Německo? | Nước Đức có bao nhiêu bang? | 16 | 9; 14 | Đức có 16 bang. Áo có 9 bang.
Které město je hlavním městem Dolního Rakouska? | Thủ phủ của bang Hạ Áo là thành phố nào? | Sankt Pölten | Linec; Salcburk | Thủ phủ Hạ Áo là Sankt Pölten. Linz là thủ phủ Thượng Áo.
`),
  'o9-eu': parseItems(`
# easy
Jakou měnou platí většina států EU? | Phần lớn các nước EU dùng đồng tiền nào? | euro | koruna; dolar | Đồng euro được dùng ở phần lớn các nước EU (Séc vẫn dùng koruna).
Ve kterém městě sídlí Evropská komise? | Ủy ban châu Âu đặt trụ sở ở thành phố nào? | Brusel | Ženeva; Vídeň | Ủy ban châu Âu đặt tại Brussels (Bỉ).
Která organizace OSN pomáhá dětem na celém světě? | Tổ chức nào của Liên Hợp Quốc giúp đỡ trẻ em khắp thế giới? | UNICEF | NATO; OECD | UNICEF là Quỹ Nhi đồng Liên Hợp Quốc.
# medium
Ve kterém roce vstoupila ČR do schengenského prostoru? | Séc gia nhập khu vực Schengen năm nào? | 2007 | 2004; 1999 | Séc vào Schengen ngày 21. 12. 2007 (vào EU năm 2004, NATO năm 1999).
Která organizace OSN vede seznam světového kulturního a přírodního dědictví? | Tổ chức nào của LHQ quản lý danh sách Di sản thế giới? | UNESCO | UNICEF; WHO | UNESCO lập danh sách Di sản thế giới.
Kolik stálých členů má Rada bezpečnosti OSN? | Hội đồng Bảo an LHQ có bao nhiêu thành viên thường trực? | 5 | 15; 10 | 5 thành viên thường trực: Mỹ, Nga, Trung Quốc, Anh, Pháp.
Jak se jmenuje skupina států Česko, Slovensko, Polsko a Maďarsko? | Nhóm 4 nước Séc, Slovakia, Ba Lan và Hungary gọi là gì? | Visegrádská skupina | Benelux; Schengenský prostor | Nhóm Visegrád (V4) thành lập năm 1991.
# hard
Ve kterém roce byla podepsána Maastrichtská smlouva, která založila Evropskou unii? | Hiệp ước Maastricht lập nên Liên minh châu Âu được ký năm nào? | 1992 | 2004; 1957 | Ký năm 1992, có hiệu lực năm 1993. 1957 là Hiệp ước Roma.
Ve kterém městě sídlí Soudní dvůr Evropské unie? | Tòa án Công lý của EU đặt ở thành phố nào? | Lucemburk | Haag; Štrasburk | Tòa án EU ở Luxembourg. The Hague là Tòa án Quốc tế của LHQ, Strasbourg là Tòa án Nhân quyền châu Âu.
Ve kterém roce ČR poprvé předsedala Radě EU? | Séc lần đầu giữ chức Chủ tịch Hội đồng EU năm nào? | 2009 | 2004; 2022 | Lần đầu nửa đầu năm 2009, lần thứ hai nửa sau năm 2022.
`),
  'ex8-math': parseItems(`
# easy
Ve skladu jsou 3 krabice po 25 vajíčkách a 4 krabice po 10 vajíčkách. Rozbilo se 7 vajíček. Kolik vajíček zůstalo celých? | Trong kho có 3 hộp, mỗi hộp 25 quả trứng và 4 hộp, mỗi hộp 10 quả. Vỡ mất 7 quả. Còn bao nhiêu quả nguyên? | 108 | 98; 115 | 3 · 25 = 75, 4 · 10 = 40, 75 + 40 = 115, 115 − 7 = 108.
# medium
Obdélník má délku 12 cm a obvod 40 cm. O kolik cm² je jeho obsah větší než obsah čtverce o straně 8 cm? | Hình chữ nhật dài 12 cm, chu vi 40 cm. Diện tích của nó lớn hơn diện tích hình vuông cạnh 8 cm bao nhiêu cm²? | 32 cm² | 16 cm²; 96 cm² | Chiều rộng = 40 : 2 − 12 = 8 cm. 12 · 8 = 96, 8 · 8 = 64, 96 − 64 = 32 cm².
# hard
Adam má třikrát víc známek než Bára. Když Adam dá Báře 12 známek, budou mít oba stejně. Kolik známek má Adam? | Adam có số tem gấp 3 lần Bára. Nếu Adam cho Bára 12 con tem thì hai bạn bằng nhau. Adam có bao nhiêu tem? | 36 | 24; 48 | Bára x, Adam 3x. 3x − 12 = x + 12 → 2x = 24 → x = 12, Adam = 36.
`),
  'ex6-math': parseItems(`
# easy
Kolik je 12 % z 450? | 12 % của 450 là bao nhiêu? | 54 | 45; 60 | 450 · 0,12 = 54.
# medium
Auto jede stálou rychlostí 72 km/h. Kolik kilometrů ujede za 25 minut? | Ô tô chạy đều 72 km/h. Trong 25 phút đi được bao nhiêu km? | 30 km | 18 km; 28,8 km | 72 km/h = 1,2 km/phút, 1,2 · 25 = 30 km.
# hard
Bundu zlevnili o 30 % a potom ještě o 10 % z nové ceny. Teď stojí 1 260 Kč. Kolik stála původně? | Áo khoác giảm 30 %, sau đó giảm tiếp 10 % giá mới. Giờ giá 1 260 Kč. Giá ban đầu là bao nhiêu? | 2 000 Kč | 1 800 Kč; 2 100 Kč | x · 0,7 · 0,9 = 0,63x = 1 260 → x = 2 000 Kč.
`),
  'ex4-math': parseItems(`
# easy
Řešte rovnici: 3(x + 4) = 5x − 2 | Giải phương trình: 3(x + 4) = 5x − 2 | x = 7 | x = 5; x = 9 | 3x + 12 = 5x − 2 → 14 = 2x → x = 7.
# medium
Pravoúhlý trojúhelník má odvěsny 20 cm a 21 cm. Jak dlouhá je přepona? | Tam giác vuông có hai cạnh góc vuông 20 cm và 21 cm. Cạnh huyền dài bao nhiêu? | 29 cm | 41 cm; 30 cm | 20² + 21² = 400 + 441 = 841, √841 = 29 cm.
Kvádr má rozměry 4 cm, 5 cm a 6 cm. Jaký je jeho povrch? | Hình hộp chữ nhật kích thước 4 cm, 5 cm, 6 cm. Diện tích toàn phần là bao nhiêu? | 148 cm² | 120 cm²; 74 cm² | S = 2 · (4 · 5 + 4 · 6 + 5 · 6) = 2 · 74 = 148 cm².
# hard
V konvici je 6 litrů nápoje, ve kterém tvoří sirup 20 %. Přilijeme 4 litry vody. Kolik procent nápoje teď tvoří sirup? | Bình có 6 lít nước uống, trong đó siro chiếm 20 %. Đổ thêm 4 lít nước. Giờ siro chiếm bao nhiêu phần trăm? | 12 % | 8 %; 16 % | Siro: 6 · 0,2 = 1,2 l. Tổng 10 l → 1,2 : 10 = 12 %.
`),
}
