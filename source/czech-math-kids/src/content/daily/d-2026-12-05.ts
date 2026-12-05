import { parseItems } from '../more/parse'

export default {
  'g1-shapes': parseItems(`
# easy
Kolik stran má čtverec? | Hình vuông có mấy cạnh? | 4 | 3; 5 | Hình vuông có 4 cạnh bằng nhau.
Kolik stran má trojúhelník? | Hình tam giác có mấy cạnh? | 3 | 4; 2 | Tam giác có 3 cạnh.
Jaký tvar má kolo u auta? | Bánh xe ô tô có hình gì? | kruh | čtverec; trojúhelník | Bánh xe có hình tròn.
# medium
Kolik stran má obdélník? | Hình chữ nhật có mấy cạnh? | 4 | 3; 6 | Hình chữ nhật có 4 cạnh.
Kolik stran mají dohromady dva trojúhelníky? | Hai hình tam giác có tổng cộng mấy cạnh? | 6 | 5; 8 | 3 + 3 = 6.
Kolik rohů mají dohromady čtverec a trojúhelník? | Hình vuông và hình tam giác có tổng cộng mấy góc? | 7 | 6; 8 | 4 + 3 = 7.
# hard
Kolik rohů mají dohromady tři čtverce? | Ba hình vuông có tổng cộng mấy góc? | 12 | 9; 7 | 4 + 4 + 4 = 12.
Kolik rohů mají dohromady dva obdélníky a jeden kruh? | Hai hình chữ nhật và một hình tròn có tổng cộng mấy góc? | 8 | 10; 6 | 4 + 4 + 0 = 8, hình tròn không có góc.
Kolik stran mají dohromady dva čtverce a jeden trojúhelník? | Hai hình vuông và một hình tam giác có tổng cộng mấy cạnh? | 11 | 10; 12 | 4 + 4 + 3 = 11.
Kolik rohů mají dohromady kruh a trojúhelník? | Hình tròn và hình tam giác có tổng cộng mấy góc? | 3 | 4; 0 | 0 + 3 = 3.
`),
  'cz2-vety': parseItems(`
# easy
Jaká je to věta? „Kde bydlí tvoje babička?“ | Đây là kiểu câu gì? „Bà của bạn sống ở đâu?“ | tázací | oznamovací; rozkazovací | Câu hỏi, cuối câu có dấu ?.
Jaká je to věta? „Pes spí v boudě.“ | Đây là kiểu câu gì? „Con chó ngủ trong chuồng.“ | oznamovací | tázací; přací | Câu kể, cuối câu có dấu chấm.
# medium
Jaké znaménko patří na konec? „Půjdeš zítra do školy ☐“ | Cuối câu đặt dấu gì? „Mai bạn có đi học không ☐“ | ? | .; ! | Đây là câu hỏi nên đặt dấu ?.
Jaká je to věta? „Kéž by maminka brzy přišla!“ | Đây là kiểu câu gì? „Ước gì mẹ về sớm!“ | přací | rozkazovací; tázací | „Kéž by“ diễn tả mong ước → câu cầu chúc (přací).
# hard
Která věta je rozkazovací? | Câu nào là câu mệnh lệnh? | Umyj si ruce! | Umyl sis ruce?; Kéž by si umyl ruce! | „Umyj“ là thể mệnh lệnh → câu rozkazovací.
`),
  'cz2-names': parseItems(`
# easy
Které slovo píšeme vždy s velkým písmenem? | Từ nào luôn viết hoa chữ cái đầu? | Karel | kluk; strom | Tên riêng của người luôn viết hoa.
Které slovo je jméno řeky? | Từ nào là tên một con sông? | Morava | potok; voda | Morava là tên sông nên viết hoa.
# medium
Které jméno města je napsané správně? | Tên thành phố nào viết đúng? | České Budějovice | české Budějovice; České budějovice | Tên thành phố gồm hai từ đều viết hoa.
Ve kterém slově NEpíšeme velké písmeno? | Từ nào KHÔNG viết hoa? | úterý | Praha; Ema | Tên ngày trong tuần tiếng Séc viết thường.
# hard
Které z těchto slov píšeme s malým písmenem? | Trong các từ này, từ nào viết chữ thường? | prosinec | Vánoce; Brno | Tên tháng viết thường, còn Vánoce (lễ Giáng sinh) và Brno viết hoa.
`),
  'cz3-vyjm-b': parseItems(`
# easy
Doplň: b_dliště | Điền i hay y: b_dliště (nơi ở) | y | i; í | bydliště cùng họ với bydlit → y.
Doplň: zb_tek | Điền i hay y: zb_tek (phần còn lại) | y | i; í | zbytek cùng họ với být → y.
# medium
Doplň: Zb_něk | Điền i hay y: Zb_něk (tên người) | y | i; í | Zbyněk là từ trong danh sách vyjmenovaná slova sau B → y.
# hard
Doplň: Pes b_l celý den venku. | Điền i hay y: Con chó đã ở ngoài cả ngày. | y | i; í | byl = đã ở/đã là (từ být) → y.
Doplň: Tatínek b_l kladivem do hřebíku. | Điền i hay y: Bố đã đóng búa vào cây đinh. | i | y; ý | bil = đã đánh, đập (từ bít) → i.
`),
  'cz3-druhy': parseItems(`
# easy
Jaký slovní druh je „slunce“? | „slunce“ (mặt trời) là từ loại gì? | podstatné jméno | sloveso; přídavné jméno | Tên sự vật → danh từ.
Jaký slovní druh je „kreslí“? | „kreslí“ (vẽ) là từ loại gì? | sloveso | podstatné jméno; přídavné jméno | Chỉ hoạt động → động từ.
# medium
Jaký slovní druh je „teplý“? | „teplý“ (ấm) là từ loại gì? | přídavné jméno | sloveso; podstatné jméno | Trả lời câu hỏi „jaký?“ → tính từ.
Které z těchto slov je sloveso: les, hledá, tichý? | Từ nào là động từ: les, hledá, tichý? | hledá | les; tichý | hledá (tìm) chỉ hoạt động.
# hard
Které z těchto slov je přídavné jméno: hora, vysoká, leze? | Từ nào là tính từ: hora, vysoká, leze? | vysoká | hora; leze | vysoká (cao) trả lời câu hỏi „jaká?“.
`),
  'cz4-stavba': parseItems(`
# easy
Jaká je předpona ve slově „proletět“? | Tiền tố trong từ „proletět“ (bay qua) là gì? | pro | pr; let | pro-let-ět: tiền tố pro, gốc let.
Jaký je společný kořen slov: led, lední, ledový? | Gốc chung của các từ: led, lední, ledový là gì? | led | le; ledo | Phần chung là „led“ (băng).
# medium
Jaká je přípona ve slově „lesník“? | Hậu tố trong từ „lesník“ (người giữ rừng) là gì? | ník | les; sník | les-ník: gốc les, hậu tố ník.
Které slovo je příbuzné se slovem „voda“? | Từ nào cùng họ với „voda“ (nước)? | vodník | vosa; vozík | vodník có gốc „vod“ như voda.
# hard
Které slovo NENÍ příbuzné se slovem „hora“? | Từ nào KHÔNG cùng họ với „hora“ (núi)? | horký | horský; horal | horký nghĩa là nóng, không liên quan đến núi.
Které slovo vzniklo přidáním předpony ke slovu „psát“? | Từ nào được tạo bằng cách thêm tiền tố vào „psát“ (viết)? | napsat | písař; pisatel | na + psát = napsat, hai từ kia thêm hậu tố.
`),
  'cz4-rod': parseItems(`
# easy
Jaký rod má podstatné jméno „slunce“? | Danh từ „slunce“ thuộc giống gì? | střední | mužský; ženský | to slunce → giống trung.
Jaký rod má podstatné jméno „lavice“? | Danh từ „lavice“ thuộc giống gì? | ženský | mužský; střední | ta lavice → giống cái.
# medium
Které podstatné jméno je rodu ženského? | Danh từ nào thuộc giống cái? | kniha | stůl; okno | ta kniha → giống cái.
# hard
Které podstatné jméno je rodu středního? | Danh từ nào thuộc giống trung? | náměstí | ulice; park | to náměstí → giống trung.
`),
  'en5-grammar': parseItems(`
# easy
Doplň: You ___ my best friend. | Điền: You ___ my best friend. | are | is; am | You đi với are.
Doplň: The dog ___ hungry. | Điền: The dog ___ hungry. | is | are; am | Một con chó (ngôi 3 số ít) → is.
# medium
Doplň: Tom ___ got two sisters. | Điền: Tom ___ got two sisters. | has | have; is | Ngôi 3 số ít → has got.
Doplň: ___ they got a garden? | Điền: ___ they got a garden? | Have | Has; Are | Câu hỏi với they → Have they got…?
# hard
Doplň: Anna and I ___ in the same class. | Điền: Anna and I ___ in the same class. | are | is; am | Anna and I = we → are.
`),
  'cz5-shoda': parseItems(`
# easy
Doplň: Kluci běžel_ do školy. | Điền i / y / a: Các cậu bé chạy đến trường. | i | y; a | kluci – giống đực động vật/người → i.
Doplň: Žáby skákal_ do rybníka. | Điền i / y / a: Những con ếch nhảy xuống ao. | y | i; a | žáby – giống cái → y.
# medium
Doplň: Vrabci seděl_ na střeše. | Điền i / y / a: Những con chim sẻ đậu trên mái nhà. | i | y; a | vrabci – giống đực động vật → i.
Doplň: Města byl_ plná lidí. | Điền i / y / a: Các thành phố đầy người. | a | y; i | města – giống trung → a.
# hard
Doplň: Učitelé a žákyně odešl_ ze třídy. | Điền i / y / a: Các thầy giáo và các nữ học sinh rời lớp. | i | y; a | Có chủ ngữ giống đực động vật (učitelé) → i.
`),
  'cz6-vzory': parseItems(`
# easy
Podle jakého vzoru se skloňuje „ulice“? | „ulice“ (đường phố) biến cách theo mẫu nào? | růže | žena; píseň | ta ulice, bez ulice → mẫu růže.
Jaký rod má slovo „město“? | Từ „město“ (thành phố) thuộc giống gì? | střední | mužský; ženský | to město → giống trung.
Podle jakého vzoru se skloňuje „most“? | „most“ (cây cầu) biến cách theo mẫu nào? | hrad | pán; stroj | Giống đực bất động vật, bez mostu → mẫu hrad.
# medium
Podle jakého vzoru se skloňuje „pole“? | „pole“ (cánh đồng) biến cách theo mẫu nào? | moře | město; stavení | to pole, bez pole → mẫu moře.
Podle jakého vzoru se skloňuje „kamarád“? | „kamarád“ (bạn) biến cách theo mẫu nào? | pán | muž; hrad | Giống đực chỉ người, phụ âm cứng → mẫu pán.
Podle jakého vzoru se skloňuje „dlaň“? | „dlaň“ (lòng bàn tay) biến cách theo mẫu nào? | píseň | kost; růže | ta dlaň, bez dlaně → mẫu píseň.
Podle jakého vzoru se skloňuje „jablko“? | „jablko“ (quả táo) biến cách theo mẫu nào? | město | moře; kuře | to jablko, bez jablka → mẫu město.
# hard
Podle jakého vzoru se skloňuje „kolega“? | „kolega“ (đồng nghiệp) biến cách theo mẫu nào? | předseda | pán; žena | Giống đực chỉ người, tận cùng -a → mẫu předseda.
Podle jakého vzoru se skloňuje „průvodce“? | „průvodce“ (hướng dẫn viên) biến cách theo mẫu nào? | soudce | muž; předseda | Giống đực chỉ người, tận cùng -e → mẫu soudce.
Podle jakého vzoru se skloňuje „myš“? | „myš“ (con chuột) biến cách theo mẫu nào? | kost | píseň; růže | ta myš, bez myši → mẫu kost.
`),
  'f7-pohyb': parseItems(`
# easy
Auto jede rychlostí 60 km/h. Kolik km ujede za 2 h? | Ô tô chạy 60 km/h. Trong 2 giờ đi được bao nhiêu km? | 120 km | 30 km; 62 km | s = v · t = 60 · 2 = 120 km.
Cyklista jede rychlostí 20 km/h. Kolik km ujede za 3 h? | Người đi xe đạp chạy 20 km/h. Trong 3 giờ đi được bao nhiêu km? | 60 km | 23 km; 40 km | s = 20 · 3 = 60 km.
Jak se nazývá čára, po které se těleso pohybuje? | Đường mà vật chuyển động theo gọi là gì? | trajektorie | rychlost; síla | Quỹ đạo = trajektorie.
Pohyb, při kterém se rychlost nemění, je… | Chuyển động có vận tốc không đổi là… | rovnoměrný | nerovnoměrný; zrychlený | Vận tốc không đổi → chuyển động đều.
# medium
Běžec uběhl 400 m za 80 s. Jaká byla jeho průměrná rychlost? | Vận động viên chạy 400 m trong 80 s. Vận tốc trung bình? | 5 m/s | 50 m/s; 0,2 m/s | v = 400 : 80 = 5 m/s.
Kolik m/s je 54 km/h? | 54 km/h bằng bao nhiêu m/s? | 15 m/s | 5,4 m/s; 194,4 m/s | Chia cho 3,6: 54 : 3,6 = 15 m/s.
Turista ušel 12 km za 3 h. Jaká byla jeho průměrná rychlost? | Người đi bộ đi 12 km trong 3 giờ. Vận tốc trung bình? | 4 km/h | 3 km/h; 36 km/h | v = 12 : 3 = 4 km/h.
# hard
Vlak jede rychlostí 80 km/h. Kolik km ujede za 45 minut? | Tàu chạy 80 km/h. Trong 45 phút đi được bao nhiêu km? | 60 km | 36 km; 120 km | 45 phút = 0,75 h, 80 · 0,75 = 60 km.
Auto jelo 1 h rychlostí 60 km/h a potom 1 h rychlostí 100 km/h. Jaká byla jeho průměrná rychlost? | Ô tô chạy 1 giờ với 60 km/h rồi 1 giờ với 100 km/h. Vận tốc trung bình? | 80 km/h | 70 km/h; 160 km/h | Tổng 160 km trong 2 giờ: 160 : 2 = 80 km/h.
Za jak dlouho ujede auto 150 km rychlostí 60 km/h? | Ô tô chạy 60 km/h đi 150 km mất bao lâu? | 2 h 30 min | 2 h 50 min; 3 h | t = 150 : 60 = 2,5 h = 2 h 30 min.
`),
  'ch8-prvky': parseItems(`
# easy
Značka vodíku je… | Ký hiệu của hydro là… | H | V; O | Vodík = Hydrogenium → H.
Značka dusíku je… | Ký hiệu của nitơ là… | N | D; Ni | Dusík = Nitrogenium → N.
Prvek se značkou C je… | Nguyên tố có ký hiệu C là… | uhlík | vápník; chlor | C = Carboneum = cacbon.
Prvek se značkou S je… | Nguyên tố có ký hiệu S là… | síra | sodík; křemík | S = Sulphur = lưu huỳnh.
# medium
Prvek se značkou Ag je… | Nguyên tố có ký hiệu Ag là… | stříbro | zlato; hliník | Ag = Argentum = bạc.
Prvek se značkou Ca je… | Nguyên tố có ký hiệu Ca là… | vápník | uhlík; draslík | Ca = Calcium = canxi.
Prvek se značkou K je… | Nguyên tố có ký hiệu K là… | draslík | vápník; kyslík | K = Kalium = kali.
# hard
Kolik protonů má atom uhlíku? | Nguyên tử cacbon có bao nhiêu proton? | 6 | 12; 4 | Số proton của cacbon là 6.
Kladně nabité částice v jádře atomu jsou… | Hạt mang điện dương trong hạt nhân nguyên tử là… | protony | elektrony; neutrony | Proton mang điện dương, neutron không mang điện.
Prvek se značkou Pb je… | Nguyên tố có ký hiệu Pb là… | olovo | platina; fosfor | Pb = Plumbum = chì.
`),
  'en9-passive': parseItems(`
# easy
The house ___ built in 1920. | Ngôi nhà ___ được xây năm 1920. | was | is; were | Quá khứ, chủ ngữ số ít → was built.
The museum ___ visited by many tourists every year. | Bảo tàng ___ được nhiều du khách đến thăm mỗi năm. | is | are; be | Hiện tại, chủ ngữ số ít → is visited.
Bread ___ made from flour. | Bánh mì ___ được làm từ bột mì. | is | are; does | Sự thật chung, số ít → is made.
# medium
These cakes ___ baked by my mum every Sunday. | Những chiếc bánh này ___ được mẹ nướng mỗi Chủ nhật. | are | is; be | Hiện tại, chủ ngữ số nhiều → are baked.
My bike was ___ last night. | Xe đạp của tôi đã bị ___ đêm qua. | stolen | stole; steal | Bị động dùng phân từ 3: stolen.
The new school ___ opened next year. | Trường mới ___ được khai trương vào năm sau. | will be | was; has | Tương lai bị động: will be + opened.
The emails ___ sent yesterday. | Các email ___ được gửi hôm qua. | were | was; are | Quá khứ, số nhiều → were sent.
# hard
Active: People speak Czech in Brno. Passive: Czech ___ in Brno. | Chủ động → bị động: Czech ___ in Brno. | is spoken | is speaking; speaks | Bị động hiện tại: is + spoken.
Active: They have repaired the road. Passive: The road ___ repaired. | Chủ động → bị động: The road ___ repaired. | has been | have been; was been | Hiện tại hoàn thành bị động, số ít → has been repaired.
Active: Somebody cleans the room every day. Passive: The room ___ every day. | Chủ động → bị động: The room ___ every day. | is cleaned | cleans; is cleaning | Bị động hiện tại: is + cleaned.
`),
  'ex8-math': parseItems(`
# easy
Babička upekla 48 koláčů. Třetinu snědla rodina, zbytek rozdělila rovným dílem 4 vnukům. Kolik koláčů dostal každý vnuk? | Bà nướng 48 bánh. Gia đình ăn một phần ba, phần còn lại chia đều cho 4 cháu. Mỗi cháu được mấy bánh? | 8 | 12; 16; 4 | 48 : 3 = 16 đã ăn, còn 32, 32 : 4 = 8.
# medium
Obdélník má obvod 30 cm. Jedna jeho strana měří 9 cm. Jaký je jeho obsah? | Hình chữ nhật chu vi 30 cm, một cạnh 9 cm. Diện tích bằng bao nhiêu? | 54 cm² | 45 cm²; 81 cm²; 270 cm² | Cạnh kia (30 − 18) : 2 = 6 cm, 9 · 6 = 54 cm².
Tři kamarádi mají dohromady 72 Kč. Petr má dvakrát víc než Jirka a Tom má o 12 Kč víc než Jirka. Kolik má Jirka? | Ba bạn có tổng 72 Kč. Petr gấp đôi Jirka, Tom hơn Jirka 12 Kč. Jirka có bao nhiêu? | 15 Kč | 12 Kč; 18 Kč; 20 Kč | J + 2J + J + 12 = 72, 4J = 60, J = 15 Kč.
# hard
Je 7:40. Film začne za 35 minut a trvá 1 h 55 min. V kolik hodin skončí? | Bây giờ là 7:40. Phim bắt đầu sau 35 phút và dài 1 giờ 55 phút. Mấy giờ phim kết thúc? | 10:10 | 9:35; 9:50; 10:20 | 7:40 + 0:35 = 8:15, 8:15 + 1:55 = 10:10.
Na parkovišti stojí auta a motorky, dohromady 20 vozidel a 64 kol. Kolik je tam motorek? | Bãi xe có ô tô và xe máy, tổng 20 xe và 64 bánh. Có bao nhiêu xe máy? | 8 | 6; 10; 12 | Nếu cả 20 là xe máy thì có 40 bánh, thừa 24 bánh, mỗi ô tô thêm 2 → 12 ô tô, 8 xe máy.
`),
  'ex6-math': parseItems(`
# easy
Kolik je 3/5 z čísla 45? | 3/5 của 45 là bao nhiêu? | 27 | 9; 25; 30 | 45 : 5 = 9, 9 · 3 = 27.
Jaký je nejmenší společný násobek čísel 12 a 18? | Bội chung nhỏ nhất của 12 và 18 là? | 36 | 6; 72; 216 | 12 = 2² · 3, 18 = 2 · 3², BCNN = 2² · 3² = 36.
# medium
Kolo o průměru 70 cm se otočilo 100krát. Kolik metrů ujelo? (π ≐ 22/7) | Bánh xe đường kính 70 cm quay 100 vòng. Đi được bao nhiêu mét? (π ≐ 22/7) | 220 m | 70 m; 110 m; 2 200 m | Chu vi 70 · 22/7 = 220 cm, 100 vòng = 22 000 cm = 220 m.
# hard
Ve třídě je 27 žáků. Dívek je o 20 % méně než chlapců. Kolik je ve třídě dívek? | Lớp có 27 học sinh. Số nữ ít hơn số nam 20 %. Lớp có bao nhiêu nữ? | 12 | 11; 13; 15 | Nam = x, nữ = 0,8x, 1,8x = 27, x = 15, nữ = 12.
Bazén naplní jedno čerpadlo za 6 hodin, druhé za 3 hodiny. Za kolik hodin ho naplní obě čerpadla současně? | Một máy bơm đầy bể trong 6 giờ, máy kia trong 3 giờ. Cả hai cùng bơm thì mất mấy giờ? | 2 h | 3 h; 4,5 h; 9 h | Mỗi giờ: 1/6 + 1/3 = 1/2 bể → 2 giờ.
`),
}
