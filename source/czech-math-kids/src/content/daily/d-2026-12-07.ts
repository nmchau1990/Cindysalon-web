import { parseItems } from '../more/parse'

export default {
  'g1-shapes': parseItems(`
# easy
Jaký tvar má obvykle tabule ve třídě? | Bảng trong lớp học thường có hình gì? | obdélník | kruh; trojúhelník | Bảng có 2 cạnh dài và 2 cạnh ngắn → hình chữ nhật.
Jaký tvar má obvykle talíř? | Cái đĩa thường có hình gì? | kruh | čtverec; trojúhelník | Đĩa tròn, không có góc.
# medium
Kolik rohů mají dohromady čtverec a obdélník? | Hình vuông và hình chữ nhật có tổng cộng mấy góc? | 8 | 7; 6 | 4 + 4 = 8.
Kolik čtverců má dohromady 8 rohů? | Bao nhiêu hình vuông có tổng cộng 8 góc? | 2 | 4; 3 | Mỗi hình vuông có 4 góc, 4 + 4 = 8.
# hard
Kolik stran mají dohromady čtyři trojúhelníky? | Bốn hình tam giác có tổng cộng mấy cạnh? | 12 | 9; 16 | 3 + 3 + 3 + 3 = 12.
`),
  'cz1-letters': parseItems(`
# easy
Kolik slabik má slovo „kolo“? | Từ „kolo“ (xe đạp) có mấy âm tiết? | 2 | 1; 3 | ko-lo → 2 âm tiết.
Jakým písmenem končí slovo „dům“? | Từ „dům“ (ngôi nhà) kết thúc bằng chữ gì? | M | D; Ů | d-ů-m → chữ cuối là M.
# medium
Kolik slabik má slovo „maminka“? | Từ „maminka“ (mẹ) có mấy âm tiết? | 3 | 2; 4 | ma-min-ka → 3 âm tiết.
Kolik slabik má slovo „hrad“? | Từ „hrad“ (lâu đài) có mấy âm tiết? | 1 | 2; 3 | hrad chỉ có một nguyên âm a → 1 âm tiết.
# hard
Kolik slabik má slovo „pomeranč“? | Từ „pomeranč“ (quả cam) có mấy âm tiết? | 3 | 2; 4 | po-me-ranč → 3 âm tiết.
`),
  'cz2-names': parseItems(`
# easy
Které slovo je jméno hory? | Từ nào là tên một ngọn núi? | Sněžka | kopec; skála | Sněžka là núi cao nhất Séc, tên riêng nên viết hoa.
Které slovo je jméno města? | Từ nào là tên một thành phố? | Olomouc | vesnice; ulice | Olomouc là tên thành phố, viết hoa.
# medium
Které slovo je jméno státu? | Từ nào là tên một quốc gia? | Slovensko | stát; země | Slovensko là tên nước, viết hoa.
Ve které dvojici jsou obě slova vlastní jména? | Cặp nào cả hai từ đều là tên riêng? | Jana, Plzeň | Jana, strom; řeka, Labe | Jana (tên người) và Plzeň (tên thành phố) đều là tên riêng.
# hard
Které slovo NENÍ vlastní jméno? | Từ nào KHÔNG phải tên riêng? | řeka | Ohře; Tomáš | „řeka“ (sông) là danh từ chung, viết thường.
`),
  'cz2-yi': parseItems(`
# easy
Doplň: ch_trý | Điền i hay y: ch_trý (thông minh) | y | i; í | Sau phụ âm cứng CH viết y.
Doplň: ž_dle | Điền i hay y: ž_dle (cái ghế) | i | y; ý | Sau phụ âm mềm Ž viết i.
# medium
Doplň: š_kovný | Điền i hay y: š_kovný (khéo léo) | i | y; ý | Sau phụ âm mềm Š viết i.
Doplň: r_tíř | Điền i hay y: r_tíř (hiệp sĩ) | y | i; í | Sau phụ âm cứng R viết y.
# hard
Doplň: Ř_dič zastavil autobus. | Điền i hay y: Tài xế dừng xe buýt. | i | y; í | Sau phụ âm mềm Ř viết i: řidič.
`),
  'cz3-vyjm-b': parseItems(`
# easy
Doplň: Venku b_lo hezky. | Điền i hay y: Bên ngoài trời đẹp. | y | i; í | bylo từ động từ být (là, ở) → y.
Doplň: ub_tovna | Điền i hay y: ub_tovna (nhà trọ, ký túc) | y | i; í | ubytovna cùng họ với bydlet, byt → y.
# medium
Doplň: Babička b_dlí na vesnici. | Điền i hay y: Bà sống ở làng quê. | y | i; í | bydlí từ bydlet → y.
# hard
Doplň: Mobil je už nab_tý. | Điền i hay y: Điện thoại đã sạc đầy. | i | y; í | nabitý từ nabít (nạp, sạc), họ với bít, không phải být → i.
`),
  'cz3-pairs': parseItems(`
# easy
Doplň: ha_ (hadi) | Điền chữ cuối: ha_ (con rắn) – số nhiều hadi | d | t; ť | Số nhiều hadi nghe rõ d → had.
# medium
Doplň: mra_ (mraky) | Điền chữ cuối: mra_ (đám mây) – số nhiều mraky | k | g; h | Số nhiều mraky nghe rõ k → mrak.
# hard
Doplň: mrke_ (mrkve) | Điền chữ cuối: mrke_ (cà rốt) – cách 2 mrkve | v | f; b | Dạng mrkve nghe rõ v → mrkev.
`),
  'cz3-druhy': parseItems(`
# easy
Jaký slovní druh je „kolo“? | „kolo“ (xe đạp) là từ loại gì? | podstatné jméno | sloveso; přídavné jméno | kolo là tên đồ vật → danh từ.
# medium
Jaký slovní druh je „vaří“? | „vaří“ (nấu) là từ loại gì? | sloveso | podstatné jméno; přídavné jméno | vaří chỉ hành động → động từ.
# hard
Které slovo ve větě „Malý pes štěká.“ je přídavné jméno? | Trong câu „Con chó nhỏ sủa.“ từ nào là tính từ? | Malý | pes; štěká | malý trả lời câu hỏi jaký? → tính từ.
`),
  'cz4-stavba': parseItems(`
# easy
Jaká je předpona ve slově „nalít“? | Tiền tố trong từ „nalít“ (rót vào) là gì? | na | nal; lít | na + lít → tiền tố na-.
Jaký je společný kořen slov: lov, lovec, lovit? | Gốc chung của các từ lov, lovec, lovit là gì? | lov | lo; ov | Cả ba từ đều có gốc lov (săn bắn).
# medium
Které slovo NENÍ příbuzné se slovem „les“? | Từ nào KHÔNG cùng họ với „les“ (rừng)? | lesk | lesník; lesní | lesk (độ bóng) chỉ giống âm, không liên quan đến rừng.
Jaká je přípona ve slově „zubař“? | Hậu tố trong từ „zubař“ (nha sĩ) là gì? | ař | zub; ř | zub (gốc) + ař (hậu tố chỉ nghề).
# hard
Které slovo vzniklo přidáním předpony ke slovu „nést“? | Từ nào được tạo bằng cách thêm tiền tố vào „nést“ (mang)? | donést | nesu; nosič | do + nést = donést.
`),
  'v4-neighbors': parseItems(`
# easy
Jaká je měna Rakouska? | Đồng tiền của Áo là gì? | euro | koruna; zlotý | Áo dùng đồng euro.
Jak se jmenuje hlavní město Bavorska? | Thủ phủ bang Bayern (Đức) là gì? | Mnichov | Drážďany; Linec | Mnichov (München) là thủ phủ Bayern.
# medium
Které pohoří leží na hranici Česka a Polska? | Dãy núi nào nằm ở biên giới Séc – Ba Lan? | Krkonoše | Šumava; Krušné hory | Krkonoše ở phía bắc, giáp Ba Lan.
Které pohoří leží na hranici Česka a Německa na severozápadě? | Dãy núi nào ở biên giới Séc – Đức phía tây bắc? | Krušné hory | Krkonoše; Jeseníky | Krušné hory (Erzgebirge) giáp bang Sachsen.
# hard
Která řeka teče z Česka do Německa? | Sông nào chảy từ Séc sang Đức? | Labe | Vltava; Morava | Labe (Elbe) chảy qua Đức ra Biển Bắc.
`),
  'cz5-shoda': parseItems(`
# easy
Doplň: Ženy pracoval_ na poli. | Điền i / y / a: Những người phụ nữ làm việc ngoài đồng. | y | i; a | ženy – giống cái → y.
Doplň: Koťata si hrál_ s míčem. | Điền i / y / a: Những chú mèo con chơi bóng. | a | y; i | koťata – giống trung → a.
# medium
Doplň: Hrady stál_ na kopcích. | Điền i / y / a: Những lâu đài đứng trên đồi. | y | i; a | hrady – giống đực bất động vật → y.
Doplň: Učitelé opravoval_ písemky. | Điền i / y / a: Các thầy giáo chấm bài kiểm tra. | i | y; a | učitelé – giống đực động vật → i.
# hard
Doplň: Děti si hrál_ na zahradě. | Điền i / y / a: Bọn trẻ chơi trong vườn. | y | i; a | děti ở số nhiều theo giống cái → hrály.
`),
  'en5-grammar': parseItems(`
# easy
Doplň: My mum ___ a doctor. | Điền: Mẹ tôi là bác sĩ. | is | are; am | my mum = she → is.
Doplň: I ___ got blue eyes. | Điền: Tôi có mắt xanh. | have | has; am | I → have got.
# medium
Doplň: My grandparents ___ from Brno. | Điền: Ông bà tôi đến từ Brno. | are | is; am | grandparents = they → are.
Doplň: My cat ___ got a long tail. | Điền: Con mèo của tôi có đuôi dài. | has | have; is | my cat = it → has got.
# hard
Doplň: Have you got a pen? Yes, I ___. | Điền: Bạn có bút không? Có, tôi có. | have | has; am | Câu trả lời ngắn: Yes, I have.
`),
  'z6-zeme': parseItems(`
# easy
Kolik planet má sluneční soustava? | Hệ Mặt Trời có mấy hành tinh? | 8 | 9; 7 | Từ 2006 Pluto không còn là hành tinh → 8.
Která planeta je nejblíže Slunci? | Hành tinh nào gần Mặt Trời nhất? | Merkur | Venuše; Mars | Thứ tự: Merkur, Venuše, Země, Mars…
Jak se jmenuje přirozená družice Země? | Vệ tinh tự nhiên của Trái Đất tên là gì? | Měsíc | Venuše; Polárka | Mặt Trăng (Měsíc) quay quanh Trái Đất.
# medium
Jakou zeměpisnou šířku má severní pól? | Cực Bắc có vĩ độ bao nhiêu? | 90° s. š. | 0°; 66,5° s. š. | Cực Bắc là 90° vĩ Bắc, xích đạo là 0°.
Poledníky spojují… | Các kinh tuyến nối… | severní a jižní pól | rovník a pól; dva obratníky | Mọi kinh tuyến đi từ cực Bắc đến cực Nam.
Jak se nazývá rovnoběžka 23,5° s. š.? | Vĩ tuyến 23,5° Bắc gọi là gì? | obratník Raka | obratník Kozoroha; severní polární kruh | Chí tuyến Bắc = obratník Raka.
Kolik stupňů zeměpisné délky odpovídá 1 hodině časového rozdílu? | 1 giờ chênh lệch tương ứng bao nhiêu độ kinh? | 15° | 10°; 30° | 360° : 24 h = 15° mỗi giờ.
# hard
Kdy je na severní polokouli nejdelší den v roce? | Ở bán cầu Bắc, ngày dài nhất năm là khi nào? | kolem 21. června | kolem 21. prosince; kolem 21. března | Hạ chí khoảng 21. 6.
Praha leží přibližně na 50° s. š. a 14° v. d. Na kterých polokoulích leží? | Praha ở khoảng 50° B và 14° Đ. Praha thuộc bán cầu nào? | severní a východní | jižní a východní; severní a západní | s. š. = Bắc, v. d. = Đông.
Rozdíl mezi zeměpisnou délkou 15° v. d. a 45° v. d. odpovídá časovému rozdílu… | Chênh lệch giữa kinh độ 15° Đ và 45° Đ tương ứng chênh lệch giờ… | 2 hodiny | 3 hodiny; 30 hodin | 45 − 15 = 30°, 30 : 15 = 2 giờ.
`),
  'en7-past': parseItems(`
# easy
My dad ___ a cake last Sunday. | Bố tôi đã làm bánh chủ nhật tuần trước. | made | maked; makes | make → made (bất quy tắc).
We ___ football after school yesterday. | Hôm qua chúng tôi đá bóng sau giờ học. | played | play; plaied | play → played.
She ___ to school by bus yesterday. | Hôm qua cô ấy đi học bằng xe buýt. | went | goed; go | go → went.
# medium
___ they visit London last summer? | Hè năm ngoái họ có đi thăm London không? | Did | Do; Were | Câu hỏi quá khứ đơn: Did + chủ ngữ + động từ nguyên mẫu.
He didn't ___ the film. | Anh ấy đã không thích bộ phim. | like | liked; likes | Sau didn't dùng động từ nguyên mẫu.
I ___ very tired last night. | Tối qua tôi rất mệt. | was | were; am | I → was.
The children ___ in the garden two hours ago. | Hai giờ trước bọn trẻ ở trong vườn. | were | was; are | children (số nhiều) → were.
# hard
What ___ you do last weekend? | Cuối tuần trước bạn đã làm gì? | did | do; were | last weekend → quá khứ: What did you do?
She ___ her phone and couldn't call me. | Cô ấy làm mất điện thoại nên không gọi được cho tôi. | lost | losed; loses | lose → lost (bất quy tắc).
They ___ a lot of photos on holiday. | Họ đã chụp rất nhiều ảnh trong kỳ nghỉ. | took | taked; takes | take → took (bất quy tắc).
`),
  'd8-habsburk': parseItems(`
# easy
Která panovnice vládla v 18. století a měla 16 dětí? | Nữ hoàng nào trị vì thế kỷ 18 và có 16 người con? | Marie Terezie | Eliška Přemyslovna; Marie Antoinetta | Marie Terezie trị vì 1740–1780.
Ve které bitvě roku 1620 prohráli čeští stavové? | Năm 1620 các đẳng cấp Séc thua ở trận nào? | na Bílé hoře | u Lipan; u Slavkova | Trận Bílá hora 8. 11. 1620.
Jak se jmenoval syn Marie Terezie, reformní císař? | Con trai cải cách của Marie Terezie tên là gì? | Josef II. | Karel IV.; Rudolf II. | Josef II. trị vì 1780–1790.
# medium
Kterým rokem skončila třicetiletá válka (vestfálský mír)? | Chiến tranh Ba mươi năm kết thúc năm nào (hòa ước Westfalen)? | 1648 | 1618; 1620 | 1618–1648.
Toleranční patent Josefa II. (1781) povolil… | Sắc lệnh khoan dung của Josef II. (1781) cho phép… | některá nekatolická vyznání | jen katolické náboženství; zrušení všech církví | Cho phép đạo Luther, Calvin và Chính thống giáo.
Jak se nazývá sloh 17. a 18. století, typický pro chrám sv. Mikuláše v Praze? | Phong cách nghệ thuật thế kỷ 17–18, tiêu biểu là nhà thờ Thánh Nicôla ở Praha? | baroko | gotika; románský sloh | Nhà thờ sv. Mikuláš ở Malá Strana là kiệt tác baroko.
Které území ztratila Marie Terezie ve válkách s Pruskem? | Marie Terezie mất vùng đất nào trong chiến tranh với Phổ? | většinu Slezska | Moravu; Tyrolsko | Phần lớn Slezsko thuộc về Phổ.
# hard
Ve kterém městě zemřel J. A. Komenský? | J. A. Komenský mất ở thành phố nào? | Amsterdam | Praha; Vídeň | Ông sống lưu vong, mất năm 1670 ở Amsterdam.
Kolik českých pánů bylo popraveno na Staroměstském náměstí roku 1621? | Năm 1621 có bao nhiêu quý tộc Séc bị hành quyết ở quảng trường Phố Cổ? | 27 | 12; 50 | 27 người, sau trận Bílá hora.
Obnovené zřízení zemské (1627) povolilo jako jediné náboženství… | Hiến chương đất nước đổi mới (1627) chỉ cho phép tôn giáo nào? | katolické | protestantské; husitské | Chỉ Công giáo được phép, người khác phải cải đạo hoặc rời đi.
`),
  'z9-cesko': parseItems(`
# easy
Ve kterém pohoří leží Praděd? | Núi Praděd nằm ở dãy núi nào? | Hrubý Jeseník | Krkonoše; Šumava | Praděd (1491 m) là đỉnh cao nhất Moravia.
Kde pramení Vltava? | Sông Vltava bắt nguồn ở đâu? | na Šumavě | v Krkonoších; v Jeseníkách | Vltava bắt nguồn ở Šumava.
Jaké podnebí má Česká republika? | Cộng hòa Séc có khí hậu gì? | mírné | tropické; polární | Séc nằm trong đới khí hậu ôn hòa.
# medium
Který národní park v ČR je nejstarší? | Vườn quốc gia nào ở Séc lâu đời nhất? | Krkonošský národní park | Národní park Šumava; Národní park Podyjí | KRNAP thành lập năm 1963.
Do kterého moře odtéká voda z Odry? | Nước sông Odra chảy ra biển nào? | Baltské moře | Severní moře; Černé moře | Odra chảy qua Ba Lan ra biển Baltic.
Která řeka protéká Brnem? | Sông nào chảy qua Brno? | Svratka | Ohře; Jizera | Brno có sông Svratka và Svitava.
Jak se jmenuje největší přírodní jezero v ČR? | Hồ tự nhiên lớn nhất Séc tên là gì? | Černé jezero | Lipno; Máchovo jezero | Černé jezero ở Šumava, Lipno và Máchovo jezero là hồ nhân tạo.
# hard
Kde se nachází Pravčická brána, největší skalní brána v Evropě? | Cổng đá Pravčická brána, lớn nhất châu Âu, nằm ở đâu? | v Českém Švýcarsku | v Moravském krasu; v Krkonoších | Nằm trong vườn quốc gia České Švýcarsko.
Propast Macocha leží v… | Vực Macocha nằm ở… | Moravském krasu | Českém ráji; Beskydech | Macocha thuộc vùng karst Moravský kras gần Brno.
Do kterých tří moří odtéká voda z ČR? | Nước từ Séc chảy ra ba biển nào? | Severní, Baltské a Černé moře | Severní, Středozemní a Černé moře; Baltské, Jaderské a Severní moře | Labe → Biển Bắc, Odra → Baltic, Morava → Danube → Biển Đen.
`),
  'ex8-math': parseItems(`
# easy
Jirka přečetl za 4 dny 96 stran, každý den stejně. Kolik stran přečte stejným tempem za 7 dní? | Jirka đọc 96 trang trong 4 ngày, mỗi ngày như nhau. Với tốc độ đó, 7 ngày đọc bao nhiêu trang? | 168 | 172; 144 | 96 : 4 = 24 trang/ngày, 24 · 7 = 168.
# medium
Kolik minut uplyne od 8:50 do 11:25? | Từ 8:50 đến 11:25 là bao nhiêu phút? | 155 | 145; 165 | 8:50 → 11:50 là 180 phút, trừ 25 phút = 155.
# hard
V krabici je 45 červených a modrých kuliček. Červených je dvakrát víc než modrých. O kolik víc je červených než modrých? | Trong hộp có 45 viên bi đỏ và xanh. Bi đỏ gấp đôi bi xanh. Bi đỏ nhiều hơn bi xanh bao nhiêu? | 15 | 30; 10 | Xanh = 45 : 3 = 15, đỏ = 30, chênh 15.
`),
  'ex6-math': parseItems(`
# easy
Kolik je 40 % z 350? | 40 % của 350 là bao nhiêu? | 140 | 120; 160 | 350 · 0,4 = 140.
# medium
Auto spotřebuje 6 l benzínu na 100 km. Kolik litrů spotřebuje na 350 km? | Xe tiêu thụ 6 l xăng cho 100 km. Đi 350 km cần bao nhiêu lít? | 21 l | 18 l; 24 l | 6 · 3,5 = 21 l.
# hard
Dvě čísla jsou v poměru 2 : 5 a jejich rozdíl je 36. Jaké je větší číslo? | Hai số tỉ lệ 2 : 5, hiệu của chúng là 36. Số lớn hơn là bao nhiêu? | 60 | 24; 84 | 5 − 2 = 3 phần = 36 → 1 phần = 12, số lớn = 5 · 12 = 60.
`),
  'ex4-math': parseItems(`
# easy
Řešte rovnici: 4(x + 1) = 2x + 14 | Giải phương trình: 4(x + 1) = 2x + 14 | x = 5 | x = 3; x = 9 | 4x + 4 = 2x + 14 → 2x = 10 → x = 5.
# medium
Obdélník má úhlopříčku 10 cm a jednu stranu 6 cm. Jaký je jeho obsah? | Hình chữ nhật có đường chéo 10 cm và một cạnh 6 cm. Diện tích là bao nhiêu? | 48 cm² | 60 cm²; 24 cm² | Cạnh kia = √(100 − 36) = 8 cm, S = 6 · 8 = 48 cm².
Cena se zvýšila z 250 Kč na 300 Kč. O kolik procent se zvýšila? | Giá tăng từ 250 Kč lên 300 Kč. Tăng bao nhiêu phần trăm? | o 20 % | o 50 %; o 16,7 % | 50 : 250 = 0,2 = 20 %.
# hard
Petr je o 4 roky starší než Eva. Za 6 let budou mít dohromady 40 let. Kolik let je teď Evě? | Petr hơn Eva 4 tuổi. 6 năm nữa tổng tuổi hai người là 40. Hiện nay Eva bao nhiêu tuổi? | 12 | 14; 10 | E + 6 + E + 10 = 40 → 2E = 24 → E = 12.
`),
}
