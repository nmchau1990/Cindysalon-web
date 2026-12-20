import { parseItems } from '../more/parse'

export default {
  'g1-shapes': parseItems(`
# easy
Jaký tvar má obvykle kolečko salámu? | Lát xúc xích salami thường có hình gì? | kruh | čtverec; trojúhelník | Lát salami tròn, không có góc → hình tròn.
Jaký tvar má obvykle obálka na dopis? | Phong bì thư thường có hình gì? | obdélník | kruh; trojúhelník | Phong bì có 4 góc, 2 cạnh dài và 2 cạnh ngắn → hình chữ nhật.
# medium
Kolik rohů mají dohromady čtyři čtverce? | Bốn hình vuông có tất cả mấy góc? | 16 | 12; 20 | 4 + 4 + 4 + 4 = 16.
# hard
Jana má 14 dřívek. Postaví dva čtverce, na každou stranu dá jedno dřívko. Kolik dřívek jí zbude? | Jana có 14 que. Bạn xếp hai hình vuông, mỗi cạnh một que. Còn thừa mấy que? | 6 | 4; 8 | 2 hình vuông cần 4 + 4 = 8 que, 14 − 8 = 6.
`),
  'cz1-letters': parseItems(`
# easy
Kolik slabik má slovo „koloběžka“? | Từ „koloběžka“ (xe trượt scooter) có mấy âm tiết? | 4 | 3; 5 | ko-lo-běž-ka → 4 âm tiết.
# medium
Jakým písmenem začíná slovo „chleba“? | Từ „chleba“ (bánh mì) bắt đầu bằng chữ nào? | CH | C; H | Trong tiếng Séc CH là một chữ cái riêng.
# hard
Které slovo má víc slabik než slovo „máma“, ale méně než slovo „čokoláda“? | Từ nào nhiều âm tiết hơn „máma“ nhưng ít hơn „čokoláda“? | jahoda | pes; televize | máma có 2, čokoláda có 4 → cần từ 3 âm tiết: ja-ho-da.
`),
  'p1-family': parseItems(`
# easy
Kde sušíme vyprané prádlo? | Ta phơi quần áo đã giặt ở đâu? | na sušáku | v troubě; v lednici | Quần áo giặt xong phơi trên giá phơi.
# medium
Kam vyhodíme prázdnou plastovou lahev? | Vứt chai nhựa rỗng vào đâu? | do žlutého kontejneru | do modrého kontejneru; do zeleného kontejneru | Ở Séc: thùng vàng = nhựa, xanh dương = giấy, xanh lá = thủy tinh.
# hard
Dcera tvé sestry je tvoje… | Con gái của chị/em gái con là … của con? | neteř | sestřenice; teta | Con gái của anh chị em ruột là cháu gái – neteř.
`),
  'g2-units': parseItems(`
# easy
2 m 75 cm = ? cm | 2 m 75 cm = ? cm | 275 | 2075; 257 | 2 m = 200 cm, 200 + 75 = 275 cm.
Co je nejdelší: 1 m, 90 cm, nebo 99 cm? | Cái nào dài nhất: 1 m, 90 cm hay 99 cm? | 1 m | 90 cm; 99 cm | 1 m = 100 cm, dài hơn 99 cm và 90 cm.
# medium
Konev má 5 litrů. Kolikrát ji musíme naplnit, abychom na záhon nalili 20 litrů vody? | Bình tưới chứa 5 lít. Phải đổ đầy mấy lần để tưới 20 lít cho luống rau? | 4 | 5; 15 | 20 : 5 = 4 lần.
# hard
Skříň je vysoká 2 m. Na ní stojí krabice vysoká 35 cm. Jak vysoko nad zemí je vršek krabice? | Tủ cao 2 m, trên nóc có hộp cao 35 cm. Đỉnh hộp cách mặt đất bao nhiêu? | 235 cm | 255 cm; 165 cm | 2 m = 200 cm, 200 + 35 = 235 cm.
`),
  'cz2-yi': parseItems(`
# easy
Doplň: š_ška | Điền i hay y: š_ška (quả thông) | i | y; ý | Sau phụ âm mềm Š viết i → šiška.
# medium
Doplň: Pes radostně h_bal ocasem. | Điền: Con chó vui vẻ vẫy (h_bal) đuôi. | ý | í; i | Sau phụ âm cứng H viết y/ý → hýbal.
# hard
Které slovo je napsané s chybou: chytrý, rybník, čysté? | Từ nào viết sai: chytrý, rybník, čysté? | čysté | chytrý; rybník | Sau phụ âm mềm Č phải viết i → čisté.
`),
  'cz2-abc': parseItems(`
# easy
Které písmeno je v abecedě hned před B? | Chữ nào đứng ngay trước B trong bảng chữ cái? | A | C; D | A, B, C …
# medium
Které slovo je podle abecedy první: koza, kočka, kolo? | Từ nào đứng đầu theo thứ tự ABC: koza, kočka, kolo? | kočka | kolo; koza | Hai chữ đầu giống nhau (ko), so chữ thứ ba: Č trước L, L trước Z.
# hard
Které slovo je podle abecedy poslední: šnek, sova, slon? | Từ nào đứng cuối theo thứ tự ABC: šnek, sova, slon? | šnek | sova; slon | Š đứng sau S → šnek ở cuối.
`),
  'cz3-vyjm-b': parseItems(`
# easy
Doplň: Ob_vací pokoj je u nás největší. | Điền: Phòng khách (ob_vací pokoj) nhà ta rộng nhất. | ý | í; y | obývací cùng họ với obývat, bydlit → ý.
Doplň: Kráva a b_k se pásli na louce. | Điền: Bò cái và bò đực (b_k) gặm cỏ trên đồng. | ý | í; i | býk là từ liệt kê sau B → ý.
# medium
Doplň: Liška si v lese našla bezpečný příb_tek. | Điền: Cáo tìm được chỗ trú (příb_tek) an toàn trong rừng. | y | i; í | příbytek là từ liệt kê sau B → y.
# hard
Ve které větě je pravopisná chyba? | Câu nào có lỗi chính tả? | Na louce se pásla kobila. | Babička bydlí v Brně.; Kluci se na hřišti bili. | kobyla là từ liệt kê → y. bili (đánh nhau, từ bít) viết i là đúng.
`),
  'cz3-vyjm-lz': parseItems(`
# easy
Doplň: Na snídani jsme měli chléb se s_rem. | Điền: Bữa sáng ăn bánh mì với pho mát (s_rem). | ý | í; i | sýr là từ liệt kê sau S → ý.
# medium
Doplň: Vlak zastavil a lidé v_stoupili. | Điền: Tàu dừng và mọi người xuống (v_stoupili). | y | i; í | Tiền tố vy- luôn viết y → vystoupili.
# hard
Které slovo NENÍ příbuzné se slovem „mýt“: umyvadlo, mýdlo, míček? | Từ nào KHÔNG cùng họ với „mýt“ (rửa)? | míček | umyvadlo; mýdlo | míček là quả bóng nhỏ, từ míč → viết i.
`),
  'cz3-pairs': parseItems(`
# easy
Doplň: bře_ (břehy) | Điền chữ cuối: bře_ (bờ sông) – thử: břehy | h | ch; k | břehy nghe rõ H → břeh.
# medium
Doplň: Pes ohlodal velkou kos_. (kosti) | Điền chữ cuối: Chó gặm khúc xương (kos_) – thử: kosti | t | d; ť | kosti nghe rõ T → kost.
# hard
Doplň: Tatínek zatloukl do prkna velký hře_. (hřeby) | Điền chữ cuối: Bố đóng cây đinh lớn (hře_) vào tấm ván – thử: hřeby | b | p; v | hřeby nghe rõ B → hřeb.
`),
  'cz4-rod': parseItems(`
# easy
Jaký rod má podstatné jméno „tužka“? | Danh từ „tužka“ (bút chì) thuộc giống gì? | ženský | mužský; střední | ta tužka → giống cái.
# medium
Jaký rod má podstatné jméno „klíč“? | Danh từ „klíč“ (chìa khóa) thuộc giống gì? | mužský | ženský; střední | ten klíč → giống đực.
Jaký rod má podstatné jméno „věc“? | Danh từ „věc“ (đồ vật) thuộc giống gì? | ženský | mužský; střední | ta věc → giống cái (dù tận cùng bằng phụ âm).
# hard
Které podstatné jméno je rodu mužského: tramvaj, pokoj, píseň? | Danh từ nào thuộc giống đực: tramvaj, pokoj, píseň? | pokoj | tramvaj; píseň | ten pokoj – giống đực. ta tramvaj, ta píseň – giống cái.
`),
  'v4-geo': parseItems(`
# easy
Na které řece leží Pardubice? | Thành phố Pardubice nằm bên sông nào? | Labe | Vltava; Morava | Pardubice nằm bên sông Labe.
# medium
Které velké město leží na soutoku Svratky a Svitavy? | Thành phố lớn nào nằm ở nơi hợp lưu sông Svratka và Svitava? | Brno | Olomouc; Ostrava | Brno nằm ở chỗ hai sông Svratka và Svitava gặp nhau.
# hard
Která řeka vzniká v Plzni soutokem Mže a Radbuzy? | Sông nào hình thành ở Plzeň từ chỗ hợp lưu sông Mže và Radbuza? | Berounka | Otava; Sázava | Mže và Radbuza gặp nhau ở Plzeň tạo thành sông Berounka.
`),
  'cz4-stavba': parseItems(`
# easy
Jaká je předpona ve slově „odjet“? | Tiền tố trong từ „odjet“ (đi khỏi) là gì? | od | o; jet | od-jet: tiền tố od, gốc jet.
# medium
Jaký je společný kořen slov: kamarád, kamarádka, kamarádit? | Gốc chung của các từ: kamarád, kamarádka, kamarádit là gì? | kamarád | kamar; kamarádk | Phần chung của cả ba từ là „kamarád“.
# hard
Které slovo NENÍ příbuzné se slovem „led“: lední, ledvina, ledovec? | Từ nào KHÔNG cùng họ với „led“ (băng)? | ledvina | lední; ledovec | ledvina là quả thận, không liên quan đến băng.
`),
  'cz5-pady': parseItems(`
# easy
V jakém pádě je „u babičky“? Napiš číslo 1–7. | „u babičky“ (ở nhà bà) ở cách mấy? Viết số 1–7. | 2 | 3; 6 | u + koho? čeho? → cách 2.
V jakém pádě je „v parku“? Napiš číslo 1–7. | „v parku“ (trong công viên) ở cách mấy? Viết số 1–7. | 6 | 4; 7 | v + kom? čem? (ở đâu?) → cách 6.
# medium
V jakém pádě je slovo „kocour“ ve větě „Na okně spí kocour.“? | Trong câu „Con mèo đực ngủ trên bậu cửa sổ.“ từ „kocour“ ở cách mấy? | 1 | 4; 5 | Kdo spí? → kocour là chủ ngữ → cách 1.
# hard
V jakém pádě je slovo „bratra“ ve větě „Mám rád svého bratra.“? | Trong câu „Tôi yêu anh trai mình.“ từ „bratra“ ở cách mấy? | 4 | 2; 1 | Mám rád koho? co? → cách 4 (danh từ giống đực động vật: cách 4 trùng dạng cách 2).
`),
  'v5-hist2': parseItems(`
# easy
Kdo byl posledním prezidentem Československa? | Ai là tổng thống cuối cùng của Tiệp Khắc? | Václav Havel | Gustáv Husák; Václav Klaus | Václav Havel làm tổng thống Tiệp Khắc 1989–1992, sau đó là tổng thống đầu tiên của Séc.
# medium
Kdo složil hudbu k české hymně Kde domov můj? | Ai sáng tác nhạc cho quốc ca Séc „Kde domov můj“? | František Škroup | Bedřich Smetana; Antonín Dvořák | Nhạc của František Škroup, lời của Josef Kajetán Tyl.
# hard
Jakou měnu zavedla Česká republika v roce 1993? | Năm 1993 Cộng hòa Séc đưa vào sử dụng đồng tiền nào? | korunu českou | euro; korunu československou | Sau khi Tiệp Khắc chia tách, Séc dùng đồng koruna česká (Kč).
`),
  'v5-hist1': parseItems(`
# easy
Který panovník založil v roce 1348 univerzitu v Praze? | Vị vua nào lập trường đại học ở Praha năm 1348? | Karel IV. | Václav IV.; Jiří z Poděbrad | Karel IV. lập Đại học Karlova năm 1348.
# medium
Kdo byl svatý Vojtěch? | Thánh Vojtěch là ai? | druhý pražský biskup | první český král; vůdce husitů | Vojtěch (Adalbert) là giám mục thứ hai của Praha, sống thế kỷ 10.
# hard
Který Přemyslovec se stal roku 1085 prvním českým králem? | Ai trong dòng Přemysl trở thành vị vua Séc đầu tiên năm 1085? | Vratislav II. | Přemysl Otakar I.; Václav I. | Vratislav II. nhận vương miện 1085 (không cha truyền con nối). Přemysl Otakar I. là vua đầu tiên có ngôi cha truyền con nối.
`),
  'z6-mapy': parseItems(`
# easy
Zkratka „S“ na mapě znamená… | Chữ viết tắt „S“ trên bản đồ là… | sever | jih; západ | S = sever (hướng bắc).
Jakou barvou se na mapách obvykle zakreslují řeky a moře? | Trên bản đồ sông và biển thường vẽ màu gì? | modrou | zelenou; hnědou | Nước luôn vẽ màu xanh dương.
Jak se jmenuje přístroj, který ukazuje sever pomocí magnetické střelky? | Dụng cụ chỉ hướng bắc bằng kim nam châm gọi là gì? | kompas | teploměr; barometr | Kim nam châm của la bàn (kompas) chỉ hướng bắc.
# medium
Měřítko 1 : 50 000 znamená, že 1 cm na mapě je ve skutečnosti… | Tỉ lệ 1 : 50 000 nghĩa là 1 cm trên bản đồ bằng ngoài thực tế… | 500 m | 50 m; 5 km | 50 000 cm = 500 m.
Na mapě s měřítkem 1 : 25 000 je vzdálenost 4 cm. Kolik je to ve skutečnosti? | Bản đồ tỉ lệ 1 : 25 000, khoảng cách 4 cm. Thực tế là bao nhiêu? | 1 km | 100 m; 10 km | 4 · 25 000 = 100 000 cm = 1 km.
Které měřítko patří nejpodrobnější mapě? | Tỉ lệ nào thuộc bản đồ chi tiết nhất? | 1 : 10 000 | 1 : 100 000; 1 : 1 000 000 | Số sau dấu hai chấm càng nhỏ → tỉ lệ càng lớn → bản đồ càng chi tiết.
Zeměpisná šířka určuje, jak daleko je místo… | Vĩ độ cho biết một nơi cách … bao xa? | severně nebo jižně od rovníku | východně nebo západně od nultého poledníku; nad hladinou moře | Vĩ độ đo từ xích đạo lên bắc hoặc xuống nam.
# hard
Vrstevnice jsou na mapě hodně blízko u sebe. Co to znamená? | Các đường đồng mức nằm rất sát nhau. Điều đó nghĩa là gì? | svah je prudký | svah je mírný; je tam rovina | Đường đồng mức càng sát → độ cao thay đổi nhanh → dốc đứng.
Jakou zeměpisnou šířku má rovník? | Xích đạo có vĩ độ bao nhiêu? | 0° | 90°; 180° | Xích đạo là vĩ tuyến 0°. Hai cực có vĩ độ 90°.
Na mapě s měřítkem 1 : 200 000 jsou dvě města vzdálená 6,5 cm. Jaká je skutečná vzdálenost? | Bản đồ tỉ lệ 1 : 200 000, hai thành phố cách nhau 6,5 cm. Khoảng cách thực là bao nhiêu? | 13 km | 1,3 km; 130 km | 6,5 · 200 000 = 1 300 000 cm = 13 km.
`),
  'o7-penize': parseItems(`
# easy
Kolik haléřů má jedna koruna? | Một koruna bằng bao nhiêu haléř? | 100 | 10; 1 000 | 1 Kč = 100 haléřů.
Co je úrok u spořicího účtu? | Lãi suất của tài khoản tiết kiệm là gì? | odměna od banky za uložené peníze | poplatek za výběr z bankomatu; pokuta za pozdní platbu | Gửi tiền vào ngân hàng → ngân hàng trả thêm tiền lãi.
Co je příjem v rodinném rozpočtu? | Khoản nào là thu nhập trong ngân sách gia đình? | mzda rodičů | nákup potravin; platba za elektřinu | Thu nhập là tiền vào (lương). Mua đồ ăn, trả tiền điện là chi tiêu.
# medium
Kapesné je 300 Kč měsíčně. Kolik ušetříš za rok, když každý měsíc odložíš třetinu? | Tiền tiêu vặt 300 Kč/tháng. Mỗi tháng để dành một phần ba thì một năm dành được bao nhiêu? | 1 200 Kč | 900 Kč; 3 600 Kč | 300 : 3 = 100 Kč/tháng, 100 · 12 = 1 200 Kč.
Tričko stálo 400 Kč a bylo zlevněno o 25 %. Kolik stojí po slevě? | Áo phông giá 400 Kč, giảm 25 %. Giá sau giảm là bao nhiêu? | 300 Kč | 375 Kč; 100 Kč | 25 % của 400 = 100, 400 − 100 = 300 Kč.
Uložíš do banky 10 000 Kč s roční úrokovou sazbou 3 %. Kolik korun úroku dostaneš za rok (bez daně)? | Gửi 10 000 Kč, lãi suất 3 %/năm. Sau một năm được bao nhiêu tiền lãi (chưa tính thuế)? | 300 Kč | 30 Kč; 3 000 Kč | 3 % của 10 000 = 300 Kč.
Co je hotovost? | Tiền mặt (hotovost) là gì? | bankovky a mince | peníze na účtu; platební karta | Tiền mặt là tiền giấy và tiền xu cầm trong tay.
# hard
Rodina má měsíční příjem 52 000 Kč. Nájem stojí 15 000 Kč, jídlo 14 000 Kč a ostatní výdaje 18 000 Kč. Kolik může měsíčně ušetřit? | Gia đình thu 52 000 Kč/tháng. Thuê nhà 15 000, ăn uống 14 000, chi khác 18 000. Mỗi tháng để dành được bao nhiêu? | 5 000 Kč | 7 000 Kč; 3 000 Kč | Chi: 15 000 + 14 000 + 18 000 = 47 000. 52 000 − 47 000 = 5 000 Kč.
Mobil stojí 6 000 Kč. Na splátky se platí 12 splátek po 560 Kč. O kolik korun zaplatíš na splátky víc? | Điện thoại giá 6 000 Kč. Trả góp 12 kỳ, mỗi kỳ 560 Kč. Trả góp đắt hơn bao nhiêu? | 720 Kč | 560 Kč; 120 Kč | 12 · 560 = 6 720 Kč, 6 720 − 6 000 = 720 Kč.
Co vyjadřuje RPSN u půjčky? | Chỉ số RPSN của khoản vay cho biết điều gì? | celkové roční náklady půjčky v procentech | výši jedné měsíční splátky; počet splátek | RPSN (roční procentní sazba nákladů) gồm lãi và mọi phí → giúp so sánh các khoản vay.
`),
  'f8-proud': parseItems(`
# easy
Jednotka elektrického odporu je… | Đơn vị của điện trở là… | ohm (Ω) | volt (V); ampér (A) | Điện trở đo bằng ohm (Ω).
Která látka dobře vede elektrický proud? | Chất nào dẫn điện tốt? | měď | sklo; plast | Kim loại như đồng dẫn điện tốt. Thủy tinh, nhựa là chất cách điện.
Elektrický proud v kovech je usměrněný pohyb… | Dòng điện trong kim loại là dòng chuyển động có hướng của… | elektronů | protonů; neutronů | Trong kim loại, electron tự do mang dòng điện.
# medium
Spotřebič je připojen na napětí 230 V a prochází jím proud 0,5 A. Jaký má odpor? | Thiết bị dùng điện áp 230 V, dòng 0,5 A. Điện trở là bao nhiêu? | 460 Ω | 115 Ω; 230,5 Ω | R = U : I = 230 : 0,5 = 460 Ω.
Rezistor má odpor 20 Ω a je na napětí 6 V. Jaký proud jím prochází? | Điện trở 20 Ω, điện áp 6 V. Dòng điện là bao nhiêu? | 0,3 A | 3 A; 120 A | I = U : R = 6 : 20 = 0,3 A.
Dva rezistory 10 Ω a 15 Ω jsou zapojeny za sebou. Jaký je celkový odpor? | Hai điện trở 10 Ω và 15 Ω mắc nối tiếp. Điện trở tổng là bao nhiêu? | 25 Ω | 6 Ω; 150 Ω | Nối tiếp: R = R₁ + R₂ = 10 + 15 = 25 Ω.
Jakým přístrojem měříme elektrický odpor? | Đo điện trở bằng dụng cụ nào? | ohmmetrem | ampérmetrem; voltmetrem | Ohmmetr đo điện trở, ampérmetr đo dòng, voltmetr đo điện áp.
# hard
Dva rezistory 6 Ω a 3 Ω jsou zapojeny vedle sebe (paralelně). Jaký je celkový odpor? | Hai điện trở 6 Ω và 3 Ω mắc song song. Điện trở tổng là bao nhiêu? | 2 Ω | 9 Ω; 4,5 Ω | 1/R = 1/6 + 1/3 = 1/2 → R = 2 Ω.
Rychlovarná konvice má příkon 2 000 W a je zapojena do sítě 230 V. Jaký proud jí přibližně prochází? | Ấm siêu tốc công suất 2 000 W, điện áp 230 V. Dòng điện khoảng bao nhiêu? | asi 8,7 A | asi 0,12 A; asi 460 A | I = P : U = 2 000 : 230 ≈ 8,7 A.
Jak se změní proud, když při stejném napětí zdvojnásobíme odpor? | Giữ nguyên điện áp, tăng điện trở gấp đôi thì dòng điện thay đổi thế nào? | zmenší se na polovinu | zvětší se dvakrát; nezmění se | I = U : R → R gấp đôi thì I giảm một nửa.
`),
  'ch9-soli': parseItems(`
# easy
Kuchyňská sůl má chemický vzorec… | Muối ăn có công thức hóa học là… | NaCl | KCl; CaCO₃ | Muối ăn là natri clorua NaCl.
Jaké pH má neutrální roztok? | Dung dịch trung tính có pH bằng bao nhiêu? | 7 | 1; 14 | pH 7 = trung tính, dưới 7 axit, trên 7 bazơ.
Jak se nazývají soli kyseliny sírové? | Muối của axit sunfuric gọi là gì? | sírany | chloridy; uhličitany | H₂SO₄ → sírany (např. CuSO₄).
# medium
Jak se nazývají soli kyseliny chlorovodíkové? | Muối của axit clohiđric gọi là gì? | chloridy | sírany; dusičnany | HCl → chloridy (např. NaCl).
Jakou barvu má fenolftalein v zásaditém roztoku? | Phenolphtalein có màu gì trong dung dịch bazơ? | fialovou | žlutou; zelenou | Phenolphtalein không màu trong axit, chuyển tím hồng trong bazơ.
Doplň: H₂SO₄ + 2 NaOH → Na₂SO₄ + 2 ? | Điền: H₂SO₄ + 2 NaOH → Na₂SO₄ + 2 ? | H₂O | H₂; O₂ | Trung hòa axit và hiđroxit tạo muối và nước.
Vzorec síranu měďnatého je… | Công thức của đồng(II) sunfat là… | CuSO₄ | CuCl₂; CuO | Síran měďnatý CuSO₄. CuCl₂ là chlorid, CuO là oxid.
# hard
Doplň koeficient: 2 HCl + Ca(OH)₂ → CaCl₂ + ? H₂O | Điền hệ số: 2 HCl + Ca(OH)₂ → CaCl₂ + ? H₂O | 2 | 1; 4 | 2 H từ axit + 2 OH từ bazơ → 2 phân tử nước.
Jak správně ředíme koncentrovanou kyselinu sírovou? | Pha loãng axit sunfuric đặc đúng cách là gì? | lijeme kyselinu do vody | lijeme vodu do kyseliny; obě kapaliny rychle slijeme najednou | Đổ axit vào nước từ từ. Đổ nước vào axit sẽ sôi bắn rất nguy hiểm.
Jak se jmenuje sůl, která vznikne reakcí kyseliny dusičné s hydroxidem draselným? | Muối tạo ra khi axit nitric phản ứng với kali hiđroxit tên là gì? | dusičnan draselný | dusitan draselný; chlorid draselný | HNO₃ + KOH → KNO₃ (dusičnan draselný) + H₂O.
`),
  'ex8-math': parseItems(`
# easy
Na výlet jely 3 autobusy po 45 žácích a jeden autobus s 28 žáky. Kolik žáků jelo na výlet? | Đi dã ngoại có 3 xe buýt, mỗi xe 45 học sinh, và 1 xe chở 28 học sinh. Có bao nhiêu học sinh? | 163 | 153; 173 | 3 · 45 = 135, 135 + 28 = 163.
# medium
Kniha stojí o 40 Kč víc než sešit. Za knihu a dva sešity zaplatíme 160 Kč. Kolik stojí kniha? | Cuốn sách đắt hơn quyển vở 40 Kč. Một sách và hai vở giá 160 Kč. Sách giá bao nhiêu? | 80 Kč | 40 Kč; 120 Kč | Vở = x: x + 40 + 2x = 160 → 3x = 120 → x = 40, sách = 80 Kč.
Zahrada tvaru obdélníku má rozměry 18 m a 12 m. Kolem celé zahrady je plot, ve kterém je branka široká 2 m. Kolik metrů pletiva je potřeba na plot? | Vườn hình chữ nhật 18 m × 12 m, rào quanh vườn có cổng rộng 2 m. Cần bao nhiêu mét lưới rào? | 58 m | 60 m; 62 m | Chu vi = 2 · (18 + 12) = 60 m, trừ cổng 2 m → 58 m.
# hard
Do třídy chodí 24 žáků. Polovina z nich má psa, třetina má kočku a 5 žáků má psa i kočku. Kolik žáků nemá ani psa, ani kočku? | Lớp có 24 học sinh. Một nửa nuôi chó, một phần ba nuôi mèo, 5 bạn nuôi cả hai. Bao nhiêu bạn không nuôi con nào? | 9 | 4; 14 | Chó 12, mèo 8, có ít nhất một con: 12 + 8 − 5 = 15. 24 − 15 = 9.
`),
  'ex6-math': parseItems(`
# easy
Boty stály 1 500 Kč. V akci je zlevnili o 18 %. Kolik korun ušetříme? | Đôi giày giá 1 500 Kč, giảm 18 %. Tiết kiệm được bao nhiêu? | 270 Kč | 180 Kč; 1 230 Kč | 18 % của 1 500 = 0,18 · 1 500 = 270 Kč.
# medium
Nádrž tvaru kvádru má dno 2 m × 1,5 m. O kolik centimetrů stoupne hladina, když přilijeme 600 litrů vody? | Bể hình hộp có đáy 2 m × 1,5 m. Đổ thêm 600 lít nước thì mực nước dâng bao nhiêu cm? | 20 cm | 2 cm; 40 cm | 600 l = 0,6 m³, đáy 3 m² → 0,6 : 3 = 0,2 m = 20 cm.
# hard
Obdélník má strany 8 cm a 5 cm. Obě strany prodloužíme o 50 %. Kolikrát se zvětší jeho obsah? | Hình chữ nhật cạnh 8 cm và 5 cm. Kéo dài cả hai cạnh thêm 50 %. Diện tích tăng gấp mấy lần? | 2,25krát | 1,5krát; 2krát | 12 · 7,5 = 90 cm², 90 : 40 = 2,25 (= 1,5 · 1,5).
`),
  'ex4-math': parseItems(`
# easy
Řešte rovnici: 3x + 5 = 2x + 11 | Giải phương trình: 3x + 5 = 2x + 11 | x = 6 | x = 16; x = 3 | 3x − 2x = 11 − 5 → x = 6.
# medium
Kruhový záhon má průměr 4 m. Jaký je jeho obsah? (π ≐ 3,14) | Luống hoa hình tròn đường kính 4 m. Diện tích là bao nhiêu? (π ≐ 3,14) | 12,56 m² | 50,24 m²; 25,12 m² | r = 2 m, S = π · r² = 3,14 · 4 = 12,56 m².
# hard
Pan Novák uložil 20 000 Kč na 2 roky s úrokem 5 % ročně. Úrok se připisuje na konci každého roku a dál se úročí. Kolik bude mít na účtu po dvou letech (bez daně)? | Ông Novák gửi 20 000 Kč trong 2 năm, lãi 5 %/năm, lãi cuối năm được nhập gốc. Sau 2 năm có bao nhiêu (chưa tính thuế)? | 22 050 Kč | 22 000 Kč; 21 000 Kč | Năm 1: 21 000. Năm 2: 21 000 · 1,05 = 22 050 Kč.
`),
}
