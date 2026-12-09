import { parseItems } from '../more/parse'

export default {
  'g1-shapes': parseItems(`
# easy
Kolik stran mají dohromady čtverec a trojúhelník? | Hình vuông và hình tam giác có tổng cộng mấy cạnh? | 7 | 6; 8 | 4 + 3 = 7.
Kolik stran mají dohromady tři čtverce? | Ba hình vuông có tổng cộng mấy cạnh? | 12 | 9; 16 | 4 + 4 + 4 = 12.
# medium
Kolik rohů mají dohromady čtyři trojúhelníky? | Bốn hình tam giác có tổng cộng mấy góc? | 12 | 7; 16 | 3 + 3 + 3 + 3 = 12.
Kolik čtverců má dohromady 12 stran? | Mấy hình vuông thì có tổng cộng 12 cạnh? | 3 | 4; 2 | Mỗi hình vuông có 4 cạnh: 4 + 4 + 4 = 12 → 3 hình.
# hard
Kolik rohů mají dohromady dva trojúhelníky, jeden čtverec a jeden kruh? | Hai hình tam giác, một hình vuông và một hình tròn có tổng cộng mấy góc? | 10 | 11; 8 | 3 + 3 + 4 + 0 = 10 (hình tròn không có góc).
O kolik méně rohů mají dva trojúhelníky než dva čtverce? | Hai hình tam giác có ít hơn hai hình vuông mấy góc? | o 2 | o 1; o 4 | 4 + 4 = 8, 3 + 3 = 6, 8 − 6 = 2.
`),
  'cz1-letters': parseItems(`
# easy
Kolik slabik má slovo „máma“? | Từ „máma“ (mẹ) có mấy âm tiết? | 2 | 1; 3 | má-ma → 2 âm tiết.
Jakým písmenem začíná slovo „lev“? | Từ „lev“ (sư tử) bắt đầu bằng chữ gì? | L | E; V | l-e-v → chữ đầu là L.
# medium
Jakým písmenem končí slovo „kočka“? | Từ „kočka“ (con mèo) kết thúc bằng chữ gì? | A | K; Č | k-o-č-k-a → chữ cuối là A.
# hard
Kolik slabik má slovo „kamarád“? | Từ „kamarád“ (bạn bè) có mấy âm tiết? | 3 | 2; 4 | ka-ma-rád → 3 âm tiết.
`),
  'cz2-vety': parseItems(`
# easy
Jaká je to věta? „Dnes je pondělí.“ | Đây là loại câu gì? „Hôm nay là thứ Hai.“ | oznamovací | tázací; rozkazovací | Câu kể lại một sự việc, kết thúc bằng dấu chấm → câu trần thuật (oznamovací).
Jaké znaménko patří na konec? „Kdo to zazvonil ☐“ | Cuối câu đặt dấu gì? „Ai vừa bấm chuông thế ☐“ | ? | .; ! | Câu hỏi bắt đầu bằng „Kdo“ → đặt dấu ?.
# medium
Jaká je to věta? „Vezmi si deštník!“ | Đây là loại câu gì? „Cầm ô theo đi!“ | rozkazovací | přací; oznamovací | Câu ra lệnh, nhắc nhở ai làm gì → câu mệnh lệnh (rozkazovací).
# hard
Jaká je to věta? „Kéž bychom vyhráli zápas!“ | Đây là loại câu gì? „Ước gì chúng ta thắng trận đấu!“ | přací | rozkazovací; tázací | „Kéž by…“ diễn tả mong ước → câu cầu khiến mong muốn (přací).
`),
  'cz2-names': parseItems(`
# easy
Které slovo je jméno kočky? | Từ nào là tên một con mèo? | Mourek | kocour; kotě | Mourek là tên riêng của mèo, viết hoa.
# medium
Které slovo je jméno hradu? | Từ nào là tên một lâu đài? | Karlštejn | hrad; věž | Karlštejn là tên lâu đài nổi tiếng, tên riêng nên viết hoa.
# hard
Ve které větě je vlastní jméno napsané správně? | Câu nào viết đúng tên riêng? | Jedeme k babičce do Plzně. | Jedeme k babičce do plzně.; Jedeme k Babičce do plzně. | Plzeň là tên thành phố → viết hoa. „babička“ không phải tên riêng → viết thường.
`),
  'cz2-yi': parseItems(`
# easy
Doplň: č_stý | Điền i hay y: č_stý (sạch sẽ) | i | y; ý | Sau phụ âm mềm Č viết i.
# medium
Doplň: r_chle | Điền i hay y: r_chle (nhanh) | y | i; í | Sau phụ âm cứng R viết y.
# hard
Doplň: Ř_zek se smaží na pánvi. | Điền: Miếng thịt tẩm bột đang rán trên chảo. | í | ý; y | řízek – sau phụ âm mềm Ř viết í (dài).
`),
  'cz3-druhy': parseItems(`
# easy
Jaký slovní druh je „kočka“? | „kočka“ (con mèo) là từ loại gì? | podstatné jméno | přídavné jméno; sloveso | Hỏi „kdo? co?“ → kočka là danh từ.
Jaký slovní druh je „tančí“? | „tančí“ (nhảy múa) là từ loại gì? | sloveso | podstatné jméno; přídavné jméno | Hỏi „co dělá?“ → tančí là động từ.
# medium
Jaký slovní druh je „hladový“? | „hladový“ (đói) là từ loại gì? | přídavné jméno | sloveso; podstatné jméno | Hỏi „jaký?“ → hladový là tính từ.
Které z těchto slov je podstatné jméno: zpívá, píseň, veselá? | Từ nào là danh từ: zpívá, píseň, veselá? | píseň | zpívá; veselá | píseň (bài hát) trả lời „co?“ → danh từ.
# hard
Které slovo ve větě „Velká loď pluje po moři.“ je sloveso? | Từ nào trong câu „Con tàu lớn đi trên biển.“ là động từ? | pluje | loď; velká | pluje (đi, trôi) trả lời „co dělá?“ → động từ.
`),
  'cz3-vyjm-b': parseItems(`
# easy
Doplň: kob_lka | Điền i hay y: kob_lka (con châu chấu) | y | i; í | kobylka là từ liệt kê sau B → y.
Doplň: pob_t | Điền i hay y: pob_t (thời gian lưu trú) | y | i; í | pobyt là từ họ hàng của bydlet → y.
# medium
Doplň: zb_tečný | Điền i hay y: zb_tečný (thừa, không cần thiết) | y | i; í | zbytečný họ hàng với zbýt (từ být) → y.
Doplň: Včera jsem b_l u babičky. | Điền: Hôm qua tôi đã ở nhà bà. | y | i; í | byl = đã ở (từ být) → y.
# hard
Doplň: Vojáci se b_li statečně. | Điền: Những người lính đã chiến đấu dũng cảm. | i | y; í | bili = đánh nhau (từ bít, bojovat) → i, không phải từ být.
`),
  'cz4-stavba': parseItems(`
# easy
Jaká je předpona ve slově „vynést“? | Tiền tố trong từ „vynést“ (mang ra) là gì? | vy | v; vyn | vy (tiền tố) + nést (gốc).
Jaký je společný kořen slov: zima, zimní, zimák? | Gốc chung của các từ zima, zimní, zimák là gì? | zim | zi; zimn | zim-a, zim-ní, zim-ák → gốc là zim.
# medium
Jaká je přípona ve slově „pekař“? | Hậu tố trong từ „pekař“ (thợ làm bánh) là gì? | ař | kař; ř | pek (gốc) + ař (hậu tố chỉ người làm nghề).
Které slovo NENÍ příbuzné se slovem „ryba“? | Từ nào KHÔNG cùng họ với từ „ryba“ (cá)? | rytíř | rybník; rybář | rybník, rybář có gốc ryb. rytíř (hiệp sĩ) không liên quan.
# hard
Které slovo má předponu pře-? | Từ nào có tiền tố pře-? | přeplavat | plavec; připlavat | pře + plavat = bơi qua. připlavat có tiền tố při-.
`),
  'cz4-rod': parseItems(`
# easy
Jaký rod má podstatné jméno „kniha“? | Danh từ „kniha“ thuộc giống gì? | ženský | mužský; střední | ta kniha → giống cái.
Doplň: ☐ okno | Điền ten / ta / to: ☐ okno | to | ten; ta | to okno → giống trung.
# medium
Jaký rod má podstatné jméno „kůň“? | Danh từ „kůň“ thuộc giống gì? | mužský | ženský; střední | ten kůň → giống đực.
Doplň: ☐ píseň | Điền ten / ta / to: ☐ píseň | ta | ten; to | ta píseň → giống cái (dù kết thúc bằng phụ âm).
# hard
Jaký rod má podstatné jméno „náměstí“? | Danh từ „náměstí“ thuộc giống gì? | střední | ženský; mužský | to náměstí → giống trung.
`),
  'cz5-shoda': parseItems(`
# easy
Doplň: Holubi vrkal_ na střeše. | Điền i / y / a: Những con chim bồ câu gù trên mái nhà. | i | y; a | holubi – giống đực động vật → i.
Doplň: Sešity ležel_ na lavici. | Điền i / y / a: Những quyển vở nằm trên bàn học. | y | i; a | sešity – giống đực bất động vật → y.
# medium
Doplň: Vajíčka se vařil_ v hrnci. | Điền i / y / a: Những quả trứng được luộc trong nồi. | a | y; i | vajíčka – giống trung → a.
Doplň: Myši utíkal_ před kočkou. | Điền i / y / a: Những con chuột chạy trốn con mèo. | y | i; a | myši – giống cái → y.
# hard
Doplň: Maminka a tatínek odjel_ na dovolenou. | Điền i / y / a: Mẹ và bố đã đi nghỉ. | i | y; a | Có chủ ngữ giống đực động vật (tatínek) → i.
`),
  'en5-grammar': parseItems(`
# easy
Doplň: My dog ___ brown. | Điền: Con chó của tôi màu nâu. | is | are; am | my dog = he/it → is.
Doplň: They ___ got a new house. | Điền: Họ có một ngôi nhà mới. | have | has; are | they → have got.
# medium
Doplň: ___ your sister got a bike? | Điền: Chị gái bạn có xe đạp không? | Has | Have; Is | your sister = she → Has … got?
Doplň: We ___ not hungry. | Điền: Chúng tôi không đói. | are | is; am | we → are.
# hard
Doplň: Have they got a cat? No, they ___. | Điền: Họ có mèo không? Không, họ không có. | haven't | hasn't; aren't | Trả lời ngắn với they → No, they haven't.
`),
  'd6-pravek': parseItems(`
# easy
Nejstarší nástroje pravěkých lidí byly z… | Công cụ cổ nhất của người tiền sử làm bằng… | kamene | železa; bronzu | Thời đồ đá là giai đoạn đầu tiên.
V době ledové lovili pravěcí lidé například… | Trong thời kỳ băng hà, người tiền sử săn ví dụ… | mamuty | dinosaury; klokany | Voi ma mút sống cùng thời với người tiền sử ở châu Âu.
Pravěcí lovci a sběrači často přebývali v… | Người săn bắt hái lượm thời tiền sử thường trú ngụ trong… | jeskyních | hradech; zámcích | Hang động che mưa gió và thú dữ.
Nejstarší dějiny bez písemných pramenů poznáváme hlavně díky… | Lịch sử cổ xưa không có chữ viết được biết chủ yếu nhờ… | archeologickým nálezům | kronikám; novinám | Khảo cổ học tìm hiện vật trong lòng đất.
# medium
Období, kdy lidé začali vyrábět předměty ze železa, je… | Thời kỳ con người bắt đầu làm đồ bằng sắt là… | doba železná | doba bronzová; doba kamenná | Thứ tự: đồ đá → đồ đồng → đồ sắt.
Pravěké stavby z obřích kamenů (např. Stonehenge) se nazývají… | Công trình tiền sử bằng đá khổng lồ (vd. Stonehenge) gọi là… | megality | oppida; pyramidy | Megality = công trình cự thạch.
Prvním kovem, který lidé začali ve velkém zpracovávat, byla… | Kim loại đầu tiên con người chế tác rộng rãi là… | měď | železo; hliník | Đồng (měď) có trước, sau đó đồng thau (bronz), rồi sắt.
Lidé starší doby kamenné získávali potravu jako… | Người thời đồ đá cũ kiếm thức ăn bằng cách làm… | lovci a sběrači | zemědělci; řemeslníci | Họ săn thú và hái quả, chưa trồng trọt.
# hard
Germánský kmen, který po Keltech ovládl Čechy kolem přelomu letopočtu, byli… | Bộ tộc German chiếm Bohemia sau người Celt vào khoảng đầu Công nguyên là… | Markomani | Slované; Římané | Người Markoman do vua Marobud dẫn đầu. Người Slav đến muộn hơn (thế kỷ 6).
Keltské zlaté mince nalezené v Čechách se nazývají… | Đồng tiền vàng của người Celt tìm thấy ở Bohemia gọi là… | duhovky | groše; denáry | Người ta tin chúng rơi xuống ở chân cầu vồng (duha).
`),
  'pp7-fish': parseItems(`
# easy
Ryby se ve vodě pohybují pomocí… | Cá di chuyển trong nước nhờ… | ploutví | křídel; nohou | Cá bơi bằng vây.
Tělo ryb kryjí… | Cơ thể cá được phủ bởi… | šupiny | peří; srst | Cá có vảy.
Kapr je… | Cá chép (kapr) là… | ryba | obojživelník; plaz | Kapr là loài cá nuôi nhiều ở ao Séc.
Tělo želvy chrání… | Cơ thể con rùa được bảo vệ bởi… | krunýř | peří; ulita | Rùa có mai cứng (krunýř).
# medium
Užovka obojková je… | Rắn nước cổ khoang (užovka obojková) là… | nejedovatý had | jedovatý had; ještěr | Užovka không có nọc độc, có 2 đốm vàng sau đầu.
Mlok skvrnitý patří mezi… | Kỳ giông đốm (mlok skvrnitý) thuộc nhóm… | obojživelníky | plazy; ryby | Kỳ giông là lưỡng cư, đẻ con dưới nước.
Dospělá žába dýchá… | Ếch trưởng thành thở bằng… | plícemi a kůží | žábrami; šupinami | Nòng nọc thở bằng mang, ếch trưởng thành bằng phổi và da.
# hard
Vznášet se ve vodě pomáhá rybám… | Giúp cá lơ lửng trong nước là… | plovací měchýř | žábry; postranní čára | Bong bóng cá (plovací měchýř) chứa khí để điều chỉnh độ nổi.
Postranní čára slouží rybám k… | Đường bên (postranní čára) giúp cá… | vnímání pohybu a proudění vody | dýchání; trávení | Đây là cơ quan cảm nhận dòng nước và chuyển động.
Ryba, která připlouvá z moře do českých řek klást jikry, je… | Loài cá từ biển bơi ngược vào sông Séc để đẻ trứng là… | losos obecný | kapr obecný; štika obecná | Cá hồi (losos) sống ở biển, đẻ trứng ở sông.
`),
  'z8-evropa': parseItems(`
# easy
Hlavní město Polska je… | Thủ đô của Ba Lan là… | Varšava | Krakov; Gdaňsk | Warszawa (Varšava).
Hlavní město Rakouska je… | Thủ đô của Áo là… | Vídeň | Salcburk; Linec | Wien (Vídeň).
Hlavní město Německa je… | Thủ đô của Đức là… | Berlín | Mnichov; Hamburk | Berlin (Berlín).
# medium
Nejdelší řeka Evropy je… | Sông dài nhất châu Âu là… | Volha | Dunaj; Rýn | Volga dài khoảng 3 500 km, chảy ở Nga.
Skandinávský poloostrov tvoří Norsko a… | Bán đảo Scandinavia gồm Na Uy và… | Švédsko | Finsko; Dánsko | Bán đảo Scandinavia = Na Uy + Thụy Điển.
Nejvyšší hora Slovenska je… | Núi cao nhất Slovakia là… | Gerlachovský štít | Lomnický štít; Kriváň | Gerlachovský štít cao 2 654 m ở dãy Vysoké Tatry.
Ostrovním státem v Evropě je… | Quốc gia đảo ở châu Âu là… | Island | Švýcarsko; Rakousko | Iceland (Island) là đảo, Thụy Sĩ và Áo không giáp biển.
# hard
Průliv mezi Velkou Británií a Francií se jmenuje… | Eo biển giữa Anh và Pháp tên là… | Lamanšský průliv | Gibraltarský průliv; Bospor | Eo biển Manche (La Manche).
Které moře odděluje Itálii od Balkánského poloostrova? | Biển nào ngăn cách Ý với bán đảo Balkan? | Jaderské moře | Baltské moře; Černé moře | Biển Adriatic (Jaderské moře).
Nejmenší stát Evropy je… | Quốc gia nhỏ nhất châu Âu là… | Vatikán | Monako; San Marino | Vatican chỉ khoảng 0,44 km², cũng nhỏ nhất thế giới.
`),
  'pp9-ecology': parseItems(`
# easy
Do zeleného kontejneru patří… | Thùng rác màu xanh lá dành cho… | sklo | papír; plasty | Xanh lá = thủy tinh, xanh dương = giấy, vàng = nhựa.
Organismus, který se živí jinými organismy, je… | Sinh vật ăn sinh vật khác là… | konzument | producent; rozkladač | Sinh vật tiêu thụ (konzument).
Nejvyšší hora ČR, která leží v NP Krkonoše, je… | Núi cao nhất Séc, nằm trong VQG Krkonoše, là… | Sněžka | Praděd; Lysá hora | Sněžka cao 1 603 m.
Potravní řetězec začíná vždy… | Chuỗi thức ăn luôn bắt đầu bằng… | producentem | dravcem; rozkladačem | Sinh vật sản xuất (cây xanh) tự tạo chất dinh dưỡng nhờ quang hợp.
# medium
Národní park Krkonoše leží na hranici s… | Vườn quốc gia Krkonoše nằm ở biên giới với… | Polskem | Německem; Rakouskem | Krkonoše giáp Ba Lan.
Nejmladší národní park ČR (od roku 2022) je… | Vườn quốc gia mới nhất của Séc (từ năm 2022) là… | Křivoklátsko | Podyjí; České Švýcarsko | NP Křivoklátsko thành lập ngày 1. 1. 2022.
Do bílého kontejneru patří… | Thùng rác màu trắng dành cho… | čiré sklo | barevné sklo; papír | Trắng = thủy tinh trong suốt, xanh lá = thủy tinh màu.
Zkratka CHKO znamená… | Viết tắt CHKO nghĩa là… | chráněná krajinná oblast | chráněná kulturní oblast; česká krajinná organizace | CHKO = khu vực cảnh quan được bảo vệ.
# hard
Soužití, ze kterého mají prospěch oba organismy, se nazývá… | Quan hệ cộng sinh mà cả hai sinh vật đều có lợi gọi là… | symbióza | parazitismus; predace | Ví dụ địa y: nấm + tảo cùng có lợi.
Jedinci jednoho druhu žijící na stejném místě tvoří… | Các cá thể cùng loài sống ở cùng một nơi tạo thành… | populaci | ekosystém; biosféru | Quần thể (populace) = cùng loài, cùng nơi.
`),
  'ex8-math': parseItems(`
# easy
Maminka koupila 4 rohlíky po 3 Kč a 2 chleby po 35 Kč. Kolik zaplatila? | Mẹ mua 4 bánh mì nhỏ giá 3 Kč và 2 ổ bánh mì giá 35 Kč. Mẹ trả bao nhiêu? | 82 Kč | 76 Kč; 88 Kč | 4 · 3 + 2 · 35 = 12 + 70 = 82 Kč.
# medium
Čtverec má stejný obvod jako obdélník se stranami 10 cm a 6 cm. Jaký je obsah čtverce? | Hình vuông có chu vi bằng hình chữ nhật cạnh 10 cm và 6 cm. Diện tích hình vuông là bao nhiêu? | 64 cm² | 60 cm²; 32 cm² | Chu vi = 2 · (10 + 6) = 32 cm → cạnh 8 cm → 8 · 8 = 64 cm².
# hard
Tom koupil 5 sešitů a 3 pera a zaplatil 135 Kč. Pero je o 5 Kč dražší než sešit. Kolik stojí jeden sešit? | Tom mua 5 quyển vở và 3 bút, trả 135 Kč. Bút đắt hơn vở 5 Kč. Một quyển vở giá bao nhiêu? | 15 Kč | 16 Kč; 20 Kč | 5s + 3(s + 5) = 135 → 8s = 120 → s = 15 Kč.
`),
  'ex6-math': parseItems(`
# easy
Kolik jsou tři osminy z čísla 64? | 3/8 của 64 là bao nhiêu? | 24 | 16; 40 | 64 : 8 = 8, 8 · 3 = 24.
# medium
Za 4 kg jablek zaplatíme 96 Kč. Kolik zaplatíme za 2,5 kg? | 4 kg táo giá 96 Kč. 2,5 kg giá bao nhiêu? | 60 Kč | 48 Kč; 72 Kč | 1 kg = 24 Kč, 2,5 · 24 = 60 Kč.
Tričko zdražilo o 20 % a nyní stojí 360 Kč. Kolik stálo před zdražením? | Áo thun tăng giá 20 % và giờ giá 360 Kč. Trước đó giá bao nhiêu? | 300 Kč | 288 Kč; 340 Kč | 360 : 1,2 = 300 Kč.
# hard
Dva cyklisté vyjeli současně proti sobě z míst vzdálených 54 km. První jede rychlostí 20 km/h, druhý 16 km/h. Za jak dlouho se potkají? | Hai người đạp xe xuất phát cùng lúc ngược chiều từ hai nơi cách nhau 54 km, vận tốc 20 km/h và 16 km/h. Sau bao lâu họ gặp nhau? | za 1 h 30 min | za 1 h 20 min; za 2 h 15 min | Tổng vận tốc 36 km/h, 54 : 36 = 1,5 h = 1 h 30 min.
`),
  'ex4-math': parseItems(`
# easy
Řešte rovnici: 2(x − 3) = 14 | Giải phương trình: 2(x − 3) = 14 | x = 10 | x = 8,5; x = 4 | 2x − 6 = 14 → 2x = 20 → x = 10.
# medium
Pravoúhlý trojúhelník má odvěsny 9 cm a 12 cm. Jaký je jeho obvod? | Tam giác vuông có hai cạnh góc vuông 9 cm và 12 cm. Chu vi là bao nhiêu? | 36 cm | 21 cm; 54 cm | Cạnh huyền = √(81 + 144) = √225 = 15 cm, chu vi 9 + 12 + 15 = 36 cm.
# hard
Do nádrže o objemu 2 m³ přitéká 12 litrů vody za minutu a zároveň odtéká 4 litry za minutu. Na začátku bylo v nádrži 400 litrů. Za kolik minut bude plná? | Bể 2 m³ có nước chảy vào 12 lít/phút và chảy ra 4 lít/phút. Ban đầu có 400 lít. Sau bao nhiêu phút bể đầy? | za 200 min | za 250 min; za 160 min | 2 m³ = 2 000 l, cần thêm 1 600 l, mỗi phút tăng 12 − 4 = 8 l → 1 600 : 8 = 200 min.
`),
}
