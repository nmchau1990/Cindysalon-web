import { parseItems } from '../more/parse'

export default {
  'g1-shapes': parseItems(`
# easy
Jaký tvar má obvykle okénko na dvířkách pračky? | Ô kính trên cửa máy giặt thường có hình gì? | kruh | čtverec; trojúhelník | Ô cửa máy giặt tròn, không có góc → hình tròn.
Jaký tvar má dopravní značka Dej přednost v jízdě? | Biển báo „Nhường đường“ có hình gì? | trojúhelník | kruh; čtverec | Biển „Dej přednost v jízdě“ là hình tam giác (đỉnh quay xuống).
# medium
Kolik rohů mají dohromady tři čtverce a jeden kruh? | Ba hình vuông và một hình tròn có tất cả mấy góc? | 12 | 13; 16 | 4 + 4 + 4 = 12, hình tròn không có góc.
# hard
Martin má 9 dřívek. Postaví z nich dva trojúhelníky, na každou stranu dá jedno dřívko. Kolik dřívek mu zbude? | Martin có 9 que. Bạn xếp hai hình tam giác, mỗi cạnh một que. Còn thừa mấy que? | 3 | 2; 6 | 2 tam giác cần 3 + 3 = 6 que, 9 − 6 = 3.
`),
  'p1-seasons': parseItems(`
# easy
Kdy sbíráme v lese borůvky? | Khi nào ta hái việt quất trong rừng? | v létě | v zimě; na jaře | Việt quất chín vào mùa hè.
# medium
Kdy kvetou na zahradě tulipány? | Khi nào hoa tulip nở trong vườn? | na jaře | v zimě; na podzim | Tulip là hoa mùa xuân.
# hard
Proč je v zimě vidět náš dech jako bílý obláček? | Vì sao mùa đông hơi thở của ta thành làn khói trắng? | teplý vlhký dech se na mrazu změní v drobné kapičky | v zimě dýcháme kouř; dech v zimě zmrzne na sníh | Hơi thở ấm và ẩm gặp không khí lạnh ngưng tụ thành giọt nước li ti.
`),
  'p1-safety': parseItems(`
# easy
Co uděláme, když na chodníku leží rozbité sklo? | Trên vỉa hè có mảnh kính vỡ. Con làm gì? | obejdeme ho a řekneme to dospělému | sebereme ho holýma rukama; kopneme do něj | Kính vỡ rất sắc → tránh xa và báo người lớn.
# medium
Co uděláme, když nám začne hořet oblečení? | Nếu quần áo bị bắt lửa, ta làm gì? | zastavíme se, lehneme si a válíme se po zemi | rychle utíkáme pryč; máváme rukama | Chạy làm lửa cháy to hơn. Dừng lại, nằm xuống, lăn để dập lửa.
# hard
Co uděláme, když se v bazénu topí kamarád? | Bạn bị đuối nước trong bể bơi. Con làm gì? | hned hlasitě zavoláme plavčíka nebo dospělého | sami skočíme do vody za ním; počkáme, jestli to zvládne | Trẻ nhỏ tự nhảy xuống cứu rất nguy hiểm → gọi ngay cứu hộ hoặc người lớn.
`),
  'cz2-abc': parseItems(`
# easy
Které písmeno je v abecedě hned po O? | Chữ nào đứng ngay sau O trong bảng chữ cái? | P | N; R | … N, O, P, Q, R …
Které písmeno je v abecedě hned po T? | Chữ nào đứng ngay sau T trong bảng chữ cái? | U | V; S | … S, Š, T, U, V …
# medium
Které slovo je podle abecedy první: ryba, řeka, rak? | Từ nào đứng đầu theo thứ tự ABC: ryba, řeka, rak? | rak | ryba; řeka | R đứng trước Ř. rak (a) trước ryba (y).
# hard
Které slovo je podle abecedy poslední: hrad, chleba, houska? | Từ nào đứng cuối theo thứ tự ABC: hrad, chleba, houska? | chleba | hrad; houska | Trong tiếng Séc CH đứng sau H → chleba đứng cuối.
`),
  'cz2-vety': parseItems(`
# easy
Jaká je to věta? „Dědeček zalévá květiny.“ | Đây là loại câu gì? „Ông đang tưới hoa.“ | oznamovací | tázací; rozkazovací | Câu kể lại một việc, kết thúc bằng dấu chấm → câu kể.
# medium
Jaké znaménko patří na konec? „Kdy pojedeme k babičce ☐“ | Cuối câu dùng dấu gì? „Khi nào mình đến nhà bà ☐“ | ? | !; . | Câu hỏi → dấu hỏi.
# hard
Jaká je to věta? „Kéž by naše kočka měla koťátka!“ | Đây là loại câu gì? „Ước gì mèo nhà mình có mèo con!“ | přací | rozkazovací; tázací | Câu có „kéž by“ thể hiện mong ước → câu cầu chúc.
`),
  'cz2-names': parseItems(`
# easy
Které slovo je jméno chlapce? | Từ nào là tên một bạn trai? | Jakub | míč; strom | Jakub là tên riêng của người → viết hoa.
# medium
Jak napíšeme na začátku slova „šumava“ uprostřed věty? | Giữa câu, chữ đầu của „šumava“ viết thế nào? | velké Š | malé š; obojí je správně | Šumava là tên dãy núi → luôn viết hoa.
# hard
Kolik slov musíme napsat s velkým písmenem? „babička jana bydlí v táboře u lužnice.“ | Phải viết hoa mấy từ? „babička jana bydlí v táboře u lužnice.“ | 4 | 3; 5 | Babička (đầu câu), Jana, Táboře, Lužnice → 4 từ.
`),
  'cz3-druhy': parseItems(`
# easy
Jaký slovní druh je „hruška“? | „hruška“ (quả lê) là từ loại gì? | podstatné jméno | sloveso; přídavné jméno | Tên sự vật → danh từ.
Jaký slovní druh je „staví“? | „staví“ (xây) là từ loại gì? | sloveso | podstatné jméno; přídavné jméno | Chỉ hoạt động → động từ.
# medium
Které slovo ve větě „Pilná včela sbírá sladký nektar.“ je sloveso? | Từ nào trong câu „Con ong chăm chỉ hút mật ngọt.“ là động từ? | sbírá | pilná; nektar | sbírá trả lời câu hỏi „Co dělá?“ → động từ.
# hard
Kolik sloves je ve větě „Kluci běhají, skáčou a křičí.“? | Câu „Các bạn trai chạy, nhảy và la hét.“ có mấy động từ? | 3 | 2; 4 | běhají, skáčou, křičí → 3 động từ.
`),
  'cz3-vyjm-lz': parseItems(`
# easy
Doplň: m_slivec | Điền i hay y: m_slivec (thợ săn) | y | i; í | myslivec cùng họ với myslit (từ sau M) → y.
# medium
Doplň: pl_nout | Điền i hay y: pl_nout (trôi chảy) | y | i; í | plynout là vyjmenované slovo sau L → y.
# hard
Doplň: Pes celou noc v_l na měsíc. | Điền i hay y: Con chó tru suốt đêm với mặt trăng. | y | i; í | vyl từ động từ výt (hú, tru) – từ sau V → y.
`),
  'cz3-pairs': parseItems(`
# easy
Doplň: hřebí_ (hřebíky) | Điền chữ cuối: hřebí_ (cái đinh) – số nhiều hřebíky | k | g; ch | Số nhiều hřebíky nghe rõ k → hřebík.
# medium
Doplň: ple_ (plechy) | Điền chữ cuối: ple_ (tấm tôn) – số nhiều plechy | ch | h; k | Số nhiều plechy nghe rõ ch → plech.
# hard
Doplň: V lese rostl vysoký smr_. (smrky) | Điền chữ cuối: Trong rừng có cây vân sam cao. (số nhiều smrky) | k | g; h | Số nhiều smrky nghe rõ k → smrk.
`),
  'cz4-slovesa': parseItems(`
# easy
Urči osobu a číslo: „kreslíte“ | Xác định ngôi và số: „kreslíte“ | 2. osoba, číslo množné | 1. osoba, číslo množné; 3. osoba, číslo jednotné | vy kreslíte – ngôi 2 số nhiều.
V jakém čase je sloveso „zpívali“? | Động từ „zpívali“ ở thì nào? | minulý | přítomný; budoucí | zpívali = họ đã hát → thì quá khứ.
# medium
Urči osobu, číslo a čas: „poneseme“ | Xác định ngôi, số và thì: „poneseme“ | 1. osoba, číslo množné, čas budoucí | 1. osoba, číslo množné, čas přítomný; 3. osoba, číslo množné, čas budoucí | my poneseme = chúng ta sẽ mang → ngôi 1 số nhiều, tương lai.
# hard
Které sloveso je v 1. osobě čísla množného v čase budoucím: budeme vařit, budete vařit, vařili jsme? | Động từ nào ở ngôi 1 số nhiều, thì tương lai: budeme vařit, budete vařit, vařili jsme? | budeme vařit | budete vařit; vařili jsme | budeme vařit = chúng ta sẽ nấu. budete = ngôi 2, vařili jsme = quá khứ.
`),
  'v4-neighbors': parseItems(`
# easy
Ve kterém sousedním státě leží Mnichov? | Thành phố München nằm ở nước láng giềng nào? | v Německu | v Rakousku; v Polsku | Mnichov (München) là thủ phủ bang Bavaria của Đức.
# medium
Jaké je hlavní město Saska? | Thủ phủ của bang Sachsen (Đức) là gì? | Drážďany | Lipsko; Berlín | Drážďany (Dresden) là thủ phủ bang Sachsen.
# hard
Které pohoří leží na hranici Česka s Německem i s Rakouskem? | Dãy núi nào nằm trên biên giới Séc với cả Đức và Áo? | Šumava | Krkonoše; Jeseníky | Šumava kéo dài dọc biên giới với Bavaria (Đức) và Thượng Áo.
`),
  'v4-state': parseItems(`
# easy
Jak se jmenuje měna České republiky? | Đơn vị tiền tệ của Cộng hòa Séc là gì? | koruna česká | euro; zlotý | Ở Séc trả tiền bằng koruna (Kč).
# medium
Kde zasedá Senát Parlamentu ČR? | Thượng viện Séc họp ở đâu? | ve Valdštejnském paláci | na Pražském hradě; ve Strakově akademii | Thượng viện ở cung điện Valdštejn, Praha. Strakova akademie là trụ sở chính phủ.
# hard
Kolik krajů má Česko včetně hlavního města Prahy? | Séc có bao nhiêu vùng (kraj) tính cả thủ đô Praha? | 14 | 13; 12 | 13 kraj + thủ đô Praha = 14.
`),
  'v5-map': parseItems(`
# easy
Na mapě 1 : 10 000 jsou dvě budovy 5 cm od sebe. Jak daleko jsou ve skutečnosti? | Trên bản đồ tỉ lệ 1 : 10 000 hai tòa nhà cách nhau 5 cm. Thực tế cách nhau bao xa? | 500 m | 50 m; 5 km | 1 cm = 10 000 cm = 100 m, 5 cm = 500 m.
Vesnice A leží na mapě přímo vpravo od vesnice B. Kterým směrem jdeme z B do A? | Trên bản đồ làng A nằm ngay bên phải làng B. Đi từ B đến A theo hướng nào? | na východ | na západ; na sever | Trên bản đồ bên phải là hướng đông.
# medium
Skutečná vzdálenost je 2 km. Kolik cm to je na mapě 1 : 20 000? | Khoảng cách thực là 2 km. Trên bản đồ 1 : 20 000 là bao nhiêu cm? | 10 cm | 1 cm; 20 cm | 2 km = 200 000 cm, 200 000 : 20 000 = 10 cm.
# hard
Na mapě 1 : 25 000 je trasa dlouhá 18 cm. Kolik kilometrů je to ve skutečnosti? | Trên bản đồ 1 : 25 000 tuyến đường dài 18 cm. Thực tế dài bao nhiêu km? | 4,5 km | 45 km; 0,45 km | 18 · 25 000 = 450 000 cm = 4,5 km.
`),
  'cz5-vzory': parseItems(`
# easy
Podle jakého vzoru se skloňuje „kytara“? | „kytara“ (đàn ghi-ta) biến cách theo mẫu nào? | žena | růže; kost | Giống cái, tận cùng -a → mẫu žena.
# medium
Podle jakého vzoru se skloňuje „hřebec“? | „hřebec“ (ngựa đực) biến cách theo mẫu nào? | muž | pán; stroj | Giống đực động vật, tận cùng phụ âm mềm (-ec) → mẫu muž.
# hard
Podle jakého vzoru se skloňuje „obilí“? | „obilí“ (ngũ cốc) biến cách theo mẫu nào? | stavení | moře; město | Giống trung, tận cùng -í → mẫu stavení.
`),
  'en5-grammar': parseItems(`
# easy
Doplň: The sun ___ hot today. | Điền: Hôm nay mặt trời nóng. | is | are; am | the sun = it → is.
# medium
Doplň: My cousins ___ got a pony. | Điền: Các anh chị họ của tôi có một con ngựa nhỏ. | have | has; is | my cousins = they → have got.
# hard
Doplň: Has your cat got kittens? Yes, it ___. | Điền: Mèo của bạn có mèo con không? Có. | has | is; have | Câu hỏi với Has → trả lời ngắn Yes, it has.
`),
  'd6-orient': parseItems(`
# easy
Egyptští faraoni byli pohřbíváni v obrovských stavbách zvaných… | Các pharaoh Ai Cập được chôn trong những công trình khổng lồ gọi là… | pyramidy | zikkuraty; amfiteátry | Kim tự tháp (pyramida) là lăng mộ của pharaoh.
Do kterého moře se vlévá řeka Nil? | Sông Nil đổ ra biển nào? | do Středozemního moře | do Rudého moře; do Černého moře | Nil chảy về phía bắc và đổ ra Địa Trung Hải.
Na jaký materiál psali staří Egypťané nejčastěji? | Người Ai Cập cổ thường viết lên vật liệu gì? | na papyrus | na papír z dřeva; na hliněné tabulky | Giấy papyrus làm từ cây cói ven sông Nil. Bảng đất sét là của Lưỡng Hà.
# medium
Velká sfinga v Gíze má tělo lva a hlavu… | Tượng Nhân sư lớn ở Giza có thân sư tử và đầu… | člověka | sokola; býka | Nhân sư có đầu người (được cho là của pharaoh).
Čím byly zikkuraty v Mezopotámii? | Ziggurat ở Lưỡng Hà là gì? | stupňovitými chrámy | hrobkami faraonů; přístavy na řece | Ziggurat là đền thờ hình bậc thang.
Proč byly každoroční záplavy Nilu pro Egypťany užitečné? | Vì sao lũ hằng năm của sông Nil có ích cho người Ai Cập? | přinášely na pole úrodné bahno | přinášely z hor zlato; chránily zemi před nepřáteli | Lũ để lại lớp phù sa màu mỡ cho đồng ruộng.
Které město v Mezopotámii proslulo visutými zahradami? | Thành phố nào ở Lưỡng Hà nổi tiếng với vườn treo? | Babylon | Théby; Memfis | Vườn treo Babylon là một trong bảy kỳ quan thế giới cổ đại.
# hard
Kdo rozluštil egyptské hieroglyfy pomocí Rosettské desky? | Ai giải mã chữ tượng hình Ai Cập nhờ phiến đá Rosetta? | Jean-François Champollion | Howard Carter; Napoleon Bonaparte | Champollion giải mã chữ tượng hình năm 1822.
Čí hrobku objevil roku 1922 Howard Carter téměř neporušenou? | Năm 1922 Howard Carter tìm thấy lăng mộ gần như nguyên vẹn của ai? | faraona Tutanchamona | faraona Chufua; krále Chammurapiho | Lăng Tutankhamun ở Thung lũng các vị vua.
Jak se jmenuje slavný epos z Mezopotámie o hledání nesmrtelnosti? | Sử thi nổi tiếng của Lưỡng Hà về việc tìm sự bất tử tên là gì? | Epos o Gilgamešovi | Íliada; Odysseia | Gilgamesh là một trong những tác phẩm văn học cổ nhất, viết bằng chữ hình nêm.
`),
  'z7-amerika': parseItems(`
# easy
Nejdelší řekou Afriky je… | Sông dài nhất châu Phi là… | Nil | Kongo; Niger | Sông Nil dài khoảng 6 650 km.
Největší pouští Afriky je… | Sa mạc lớn nhất châu Phi là… | Sahara | Kalahari; Gobi | Sahara ở Bắc Phi. Gobi nằm ở châu Á.
Hlavním městem USA je… | Thủ đô của Hoa Kỳ là… | Washington | New York; Los Angeles | Thủ đô là Washington, D.C., không phải New York.
# medium
Nejvodnatější řekou světa je jihoamerická… | Sông có lưu lượng nước lớn nhất thế giới ở Nam Mỹ là… | Amazonka | Mississippi; Orinoko | Amazon mang nhiều nước nhất thế giới.
Nejvyšší horou Afriky je… | Núi cao nhất châu Phi là… | Kilimandžáro | Mont Blanc; Aconcagua | Kilimanjaro (Tanzania) cao khoảng 5 895 m.
Jakým jazykem se mluví v Brazílii? | Ở Brazil người ta nói tiếng gì? | portugalsky | španělsky; anglicky | Brazil từng là thuộc địa của Bồ Đào Nha.
Nejvyšší horou Jižní Ameriky je… | Núi cao nhất Nam Mỹ là… | Aconcagua | Kilimandžáro; Denali | Aconcagua (Argentina) trong dãy Andes, cao khoảng 6 961 m.
# hard
Které zvíře žije ve volné přírodě jen v Austrálii? | Loài vật nào trong tự nhiên chỉ sống ở Úc? | ptakopysk | žirafa; lama | Thú mỏ vịt chỉ có ở Úc. Hươu cao cổ ở châu Phi, lạc đà không bướu ở Nam Mỹ.
Viktoriiny vodopády leží na řece… | Thác Victoria nằm trên sông… | Zambezi | Nil; Kongo | Thác Victoria trên sông Zambezi, biên giới Zambia và Zimbabwe.
Nejvyšší horou Severní Ameriky je… | Núi cao nhất Bắc Mỹ là… | Denali | Aconcagua; Mont Blanc | Denali ở Alaska, cao khoảng 6 190 m.
`),
  'pp8-nerves': parseItems(`
# easy
Kterým smyslovým orgánem cítíme vůně? | Ta ngửi mùi bằng giác quan nào? | nosem | uchem; kůží | Khứu giác nằm ở mũi.
Jak se jmenuje barevná část oka? | Phần có màu của mắt gọi là gì? | duhovka | sítnice; čočka | Mống mắt (duhovka) quyết định màu mắt.
Který orgán chrání lebka? | Hộp sọ bảo vệ cơ quan nào? | mozek | míchu; srdce | Não nằm trong hộp sọ. Tủy sống nằm trong cột sống.
# medium
Mícha je uložena v… | Tủy sống nằm trong… | páteřním kanálu | lebce; hrudní dutině | Tủy sống chạy trong ống sống của cột sống.
Která část mozku řídí rovnováhu a souhru pohybů? | Phần nào của não điều khiển thăng bằng và phối hợp vận động? | mozeček | prodloužená mícha; hypofýza | Tiểu não (mozeček) phối hợp vận động và giữ thăng bằng.
Zornice je… | Đồng tử (zornice) là… | otvor v duhovce, kterým do oka vstupuje světlo | barevná část oka; vrstva světločivných buněk | Đồng tử là lỗ ở giữa mống mắt, to nhỏ theo ánh sáng.
Dalekozrakost se koriguje brýlemi s čočkou… | Viễn thị được điều chỉnh bằng kính có thấu kính… | spojkou | rozptylkou; plochým sklem | Viễn thị → thấu kính hội tụ (spojka). Cận thị → phân kỳ.
# hard
Světločivné buňky sítnice, které umožňují vidět barvy, se nazývají… | Tế bào cảm quang của võng mạc giúp nhìn màu gọi là… | čípky | tyčinky; neurony | Tế bào nón (čípky) cho màu sắc, tế bào que (tyčinky) cho nhìn trong tối.
Které místo na sítnici nemá žádné světločivné buňky? | Chỗ nào trên võng mạc không có tế bào cảm quang? | slepá skvrna | žlutá skvrna; zornice | Điểm mù là nơi dây thần kinh thị giác rời mắt.
Hlemýžď ve vnitřním uchu slouží k… | Ốc tai trong tai trong có nhiệm vụ… | vnímání zvuku | vnímání rovnováhy; vyrovnávání tlaku v uchu | Ốc tai chứa tế bào thính giác. Thăng bằng do ống bán khuyên, áp suất do vòi nhĩ.
`),
  'de9-akkusativ': parseItems(`
# easy
Ich kaufe ___ Apfel. (neurčitý člen) | Tôi mua một quả táo. (mạo từ không xác định) | einen | ein; eine | der Apfel, cách 4 giống đực → einen.
___ Sonne scheint. | Mặt trời đang chiếu sáng. | Die | Der; Das | die Sonne (giống cái), cách 1 → Die.
Er hat ___ Schwester. (neurčitý člen) | Anh ấy có một chị gái. (mạo từ không xác định) | eine | einen; ein | die Schwester, cách 4 giống cái → eine.
# medium
Wir besuchen ___ Onkel. (určitý člen) | Chúng tôi thăm chú. (mạo từ xác định) | den | der; dem | der Onkel, cách 4 giống đực → den.
Ich lese ___ Buch. (určitý člen) | Tôi đọc cuốn sách. (mạo từ xác định) | das | den; die | das Buch, cách 4 giống trung không đổi → das.
Siehst du ___ Lehrerin? (určitý člen) | Bạn có thấy cô giáo không? (mạo từ xác định) | die | den; der | die Lehrerin, cách 4 giống cái không đổi → die.
Sie hat ___ Zeit. (žádný) | Cô ấy không có thời gian. | keine | keinen; kein | die Zeit (giống cái), cách 4 → keine.
# hard
Ich habe ___ Fahrrad. (žádné) | Tôi không có xe đạp. | kein | keinen; keine | das Fahrrad, cách 4 giống trung → kein.
Für ___ Vater kaufe ich ein Geschenk. (můj) | Tôi mua quà cho bố tôi. | meinen | meinem; mein | für luôn đi với cách 4. der Vater → meinen.
Wir gehen durch ___ Park. (určitý člen) | Chúng tôi đi xuyên qua công viên. | den | dem; der | durch đi với cách 4. der Park → den.
`),
  'ex8-math': parseItems(`
# easy
Kino má 12 řad po 18 sedadlech. Na představení přišlo 150 diváků. Kolik sedadel zůstalo volných? | Rạp có 12 hàng, mỗi hàng 18 ghế. Có 150 khán giả đến xem. Còn bao nhiêu ghế trống? | 66 | 56; 76 | 12 · 18 = 216 ghế, 216 − 150 = 66.
# medium
Kuchař má 5 kg mouky. Na jeden koláč potřebuje 400 g. Kolik celých koláčů upeče? | Đầu bếp có 5 kg bột. Mỗi bánh cần 400 g. Bạn nướng được bao nhiêu chiếc bánh nguyên? | 12 | 13; 10 | 5 kg = 5 000 g. 5 000 : 400 = 12,5 → 12 chiếc bánh nguyên.
# hard
Za 3 hrnky a 2 talíře zaplatíme 190 Kč. Za 1 hrnek a 2 talíře zaplatíme 110 Kč. Kolik stojí jeden hrnek? | 3 cốc và 2 đĩa giá 190 Kč. 1 cốc và 2 đĩa giá 110 Kč. Một cốc giá bao nhiêu? | 40 Kč | 35 Kč; 45 Kč | Chênh lệch là 2 cốc = 190 − 110 = 80 Kč → 1 cốc = 40 Kč.
`),
  'ex6-math': parseItems(`
# easy
Čtyři stejná čerpadla vyčerpají jímku za 9 hodin. Za kolik hodin ji vyčerpá 6 takových čerpadel? | 4 máy bơm giống nhau hút cạn bể trong 9 giờ. 6 máy như vậy cần bao nhiêu giờ? | 6 h | 13,5 h; 7 h | Tỉ lệ nghịch: 4 · 9 = 36, 36 : 6 = 6 giờ.
# medium
Úhly trojúhelníku jsou v poměru 2 : 3 : 4. Jak velký je nejmenší úhel? | Các góc của tam giác tỉ lệ 2 : 3 : 4. Góc nhỏ nhất bằng bao nhiêu? | 40° | 20°; 60° | 180° : 9 = 20°, góc nhỏ nhất 2 · 20° = 40°.
# hard
Kolo stálo 8 000 Kč. Nejprve ho zlevnili o 10 % a potom novou cenu zvýšili o 10 %. Kolik stojí nyní? | Xe đạp giá 8 000 Kč. Đầu tiên giảm 10 %, sau đó giá mới tăng 10 %. Giờ giá bao nhiêu? | 7 920 Kč | 8 000 Kč; 7 800 Kč | 8 000 · 0,9 = 7 200, 7 200 · 1,1 = 7 920 Kč.
`),
  'ex4-math': parseItems(`
# easy
Obdélník má strany 9 cm a 12 cm. Jak dlouhá je jeho úhlopříčka? | Hình chữ nhật có cạnh 9 cm và 12 cm. Đường chéo dài bao nhiêu? | 15 cm | 21 cm; 13 cm | Pythagoras: √(81 + 144) = √225 = 15 cm.
# medium
Řešte rovnici: 3(2x − 1) = 4x + 9 | Giải phương trình: 3(2x − 1) = 4x + 9 | x = 6 | x = 3; x = 5 | 6x − 3 = 4x + 9 → 2x = 12 → x = 6.
Ve třídě je 25 žáků, dívek je o 3 více než chlapců. Kolik procent žáků tvoří dívky? | Lớp có 25 học sinh, số nữ nhiều hơn số nam 3 bạn. Nữ chiếm bao nhiêu phần trăm? | 56 % | 44 %; 14 % | Nam 11, nữ 14. 14 : 25 = 0,56 = 56 %.
# hard
Kužel má poloměr podstavy 6 cm a výšku 8 cm. Jaký je jeho objem? (π ≐ 3,14) | Hình nón có bán kính đáy 6 cm, chiều cao 8 cm. Thể tích bằng bao nhiêu? (π ≐ 3,14) | 301,44 cm³ | 904,32 cm³; 150,72 cm³ | V = 1/3 · π · 6² · 8 = 96π ≐ 301,44 cm³.
`),
}
