import { parseItems } from '../more/parse'

export default {
  'g1-shapes': parseItems(`
# easy
Kolik čtverců má dohromady 8 stran? | Mấy hình vuông thì có tổng cộng 8 cạnh? | 2 | 3; 4 | Mỗi hình vuông có 4 cạnh: 4 + 4 = 8 → 2 hình.
Kolik rohů mají dohromady obdélník a dva trojúhelníky? | Một hình chữ nhật và hai hình tam giác có tổng cộng mấy góc? | 10 | 8; 9 | 4 + 3 + 3 = 10.
# medium
Kolik trojúhelníků má dohromady 12 stran? | Mấy hình tam giác thì có tổng cộng 12 cạnh? | 4 | 3; 6 | Mỗi hình tam giác có 3 cạnh: 3 + 3 + 3 + 3 = 12 → 4 hình.
Kolik rohů mají dohromady dva kruhy a dva trojúhelníky? | Hai hình tròn và hai hình tam giác có tổng cộng mấy góc? | 6 | 4; 8 | Hình tròn không có góc, 2 hình tam giác: 3 + 3 = 6.
# hard
Petr má 5 čtverců a 2 trojúhelníky. Kolik stran mají dohromady? | Petr có 5 hình vuông và 2 hình tam giác. Tổng cộng có mấy cạnh? | 26 | 24; 28 | 5 hình vuông: 5 · 4 = 20, 2 hình tam giác: 6 → 20 + 6 = 26.
O kolik víc stran mají čtyři čtverce než čtyři trojúhelníky? | Bốn hình vuông có nhiều hơn bốn hình tam giác mấy cạnh? | o 4 | o 1; o 12 | 4 hình vuông: 16 cạnh, 4 hình tam giác: 12 cạnh, 16 − 12 = 4.
`),
  'cz1-letters': parseItems(`
# easy
Jakým písmenem začíná slovo „pes“? | Từ „pes“ (con chó) bắt đầu bằng chữ gì? | P | S; B | p-e-s → chữ đầu là P.
Kolik slabik má slovo „žirafa“? | Từ „žirafa“ (hươu cao cổ) có mấy âm tiết? | 3 | 2; 4 | ži-ra-fa → 3 âm tiết.
# medium
Kolik slabik má slovo „okurka“? | Từ „okurka“ (dưa chuột) có mấy âm tiết? | 3 | 2; 4 | o-kur-ka → 3 âm tiết.
# hard
Jaké písmeno píšeme na konci slova „hrad“? | Cuối từ „hrad“ (lâu đài) viết chữ gì? | d | t; a | Đọc nghe như T, nhưng thử: hrady → viết D.
`),
  'cz2-yi': parseItems(`
# easy
Doplň: ř_zek | Điền í hay ý: ř_zek (món thịt tẩm bột chiên) | í | ý; y | Sau phụ âm mềm Ř viết i/í → řízek.
Doplň: d_ně | Điền í hay ý: d_ně (quả bí ngô) | ý | í; i | Sau phụ âm cứng D viết y/ý → dýně.
# medium
Doplň: Na stole ležely tři hrušk_. | Điền i hay y: Trên bàn có ba quả lê (hrušk_). | y | i; í | Sau phụ âm cứng K viết y → hrušky.
# hard
Ve kterém slově je chyba? | Từ nào viết sai? | čytanka | chytrý; žirafa | Sau phụ âm mềm Č phải viết i → čítanka.
`),
  'cz2-vety': parseItems(`
# easy
Jaká je to věta? „Zavři okno!“ | Đây là loại câu gì? „Đóng cửa sổ lại!“ | rozkazovací | tázací; oznamovací | Câu ra lệnh, yêu cầu ai đó làm gì → rozkazovací.
# medium
Jaké znaménko patří na konec? „Proč pláčeš ☐“ | Cuối câu „Sao em khóc ☐“ đặt dấu gì? | ? | .; ! | Đây là câu hỏi → dấu chấm hỏi.
# hard
Jaká je to věta? „Kéž bych dostal kolo!“ | Đây là loại câu gì? „Ước gì tớ được tặng xe đạp!“ | přací | rozkazovací; tázací | Câu bày tỏ mong ước (kéž bych…) → přací.
`),
  'cz2-names': parseItems(`
# easy
Které slovo je jméno ulice? | Từ nào là tên một con phố? | Husova | ulice; chodník | Husova (phố Husova) là tên riêng → viết hoa. ulice, chodník là danh từ chung.
# medium
Která věta o výletě je napsaná správně? | Câu nào viết đúng? | Jedeme do Plzně. | Jedeme do plzně.; jedeme do Plzně. | Đầu câu viết hoa, tên thành phố Plzeň cũng viết hoa.
# hard
Které slovo je jméno vesnice? | Từ nào là tên một ngôi làng? | Lhota | vesnice; pole | Lhota là tên riêng của làng → viết hoa. vesnice, pole là danh từ chung.
`),
  'cz3-druhy': parseItems(`
# easy
Jaký slovní druh je „pes“? | „pes“ (con chó) là từ loại gì? | podstatné jméno | sloveso; přídavné jméno | Chỉ con vật, trả lời câu hỏi kdo? co? → danh từ.
Jaký slovní druh je „skáče“? | „skáče“ (nhảy) là từ loại gì? | sloveso | podstatné jméno; přídavné jméno | Chỉ hành động, trả lời câu hỏi co dělá? → động từ.
# medium
Které slovo ve větě „Malý kocour spí na gauči.“ je přídavné jméno? | Trong câu „Con mèo đực nhỏ ngủ trên ghế sofa.“ từ nào là tính từ? | malý | kocour; spí | malý trả lời câu hỏi jaký? → tính từ.
# hard
Které slovo ve větě „Rychlý vlak přijel na nádraží.“ je sloveso? | Trong câu „Tàu nhanh đã đến ga.“ từ nào là động từ? | přijel | rychlý; vlak | přijel chỉ hành động (co udělal?) → động từ.
`),
  'cz3-vyjm-b': parseItems(`
# easy
Doplň: náb_tek | Điền i hay y: náb_tek (đồ đạc, nội thất) | y | i; í | nábytek là từ trong nhóm từ được liệt kê sau B → y.
# medium
Doplň: Na pastvě se pásla stará kob_la. | Điền i hay y: Trên đồng cỏ có con ngựa cái già (kob_la). | y | i; í | kobyla là từ được liệt kê sau B → y.
# hard
Doplň: Orel ob_vá vysoké skály. | Điền i hay y: Đại bàng sống (ob_vá) trên vách đá cao. | ý | í; i | obývá họ hàng với obyvatel, bydlet (từ được liệt kê sau B) → ý.
`),
  'cz3-pairs': parseItems(`
# easy
Doplň: hla_ (hlasy) | Điền chữ cuối: hla_ (giọng nói) – thử: hlasy | s | z; š | hlasy nghe rõ S → hlas.
# medium
Doplň: chlé_ (chleba) | Điền chữ cuối: chlé_ (bánh mì) – thử: chleba | b | p; v | chleba nghe rõ B → chléb.
# hard
Doplň: Na stromě seděl malý pta_. (ptáček) | Điền chữ cuối: pta_ (con chim) – thử: ptáček | k | g; h | ptáček nghe rõ K → pták.
`),
  'v4-neighbors': parseItems(`
# easy
Která velká řeka teče přes Vídeň? | Con sông lớn nào chảy qua Viên? | Dunaj | Vltava; Labe | Viên (Vídeň), thủ đô Áo, nằm bên sông Dunaj (Danube).
Která česká řeka teče dál do Německa? | Con sông nào của Séc chảy tiếp sang Đức? | Labe | Morava; Sázava | Labe (Elbe) chảy từ Séc sang Đức rồi ra Biển Bắc.
# medium
Ve kterém sousedním státě leží město Vratislav? | Thành phố Vratislav (Wrocław) thuộc nước láng giềng nào? | v Polsku | v Německu; na Slovensku | Vratislav (Wrocław) là thành phố lớn ở tây nam Ba Lan.
# hard
Které moře omývá břehy Polska? | Biển nào bao quanh bờ biển Ba Lan? | Baltské moře | Severní moře; Jaderské moře | Phía bắc Ba Lan giáp biển Baltic (Baltské moře).
`),
  'v4-state': parseItems(`
# easy
Kolik senátorů má Senát ČR? | Thượng viện Séc có bao nhiêu thượng nghị sĩ? | 81 | 200; 100 | Senát có 81 thượng nghị sĩ, Poslanecká sněmovna có 200 nghị sĩ.
# medium
Ve kterém městě zasedá Parlament ČR? | Quốc hội Séc họp ở thành phố nào? | v Praze | v Brně; v Olomouci | Quốc hội và Thượng viện ở Praha. Ở Brno là Tòa án Hiến pháp.
# hard
Ze kterých dvou komor se skládá Parlament ČR? | Quốc hội Séc gồm hai viện nào? | Poslanecká sněmovna a Senát | vláda a Senát; Ústavní soud a vláda | Quốc hội = Hạ viện (Poslanecká sněmovna) + Thượng viện (Senát).
`),
  'cz4-slovesa': parseItems(`
# easy
Ve které větě je sloveso v minulém čase? | Câu nào có động từ ở thì quá khứ? | Včera jsme hráli fotbal. | Zítra budeme hrát fotbal.; Teď hrajeme fotbal. | hráli jsme = đã chơi (hôm qua) → quá khứ.
# medium
Urči osobu, číslo a čas: „budeš plavat“ | Xác định ngôi, số và thì: „budeš plavat“ | 2. osoba, číslo jednotné, čas budoucí | 2. osoba, číslo množné, čas budoucí; 3. osoba, číslo jednotné, čas přítomný | ty budeš plavat – ngôi 2 số ít, thì tương lai.
# hard
Které sloveso je ve 3. osobě čísla množného v čase minulém? | Động từ nào ở ngôi 3 số nhiều, thì quá khứ? | psali | píšou; psal jsi | oni psali – ngôi 3 số nhiều, quá khứ. píšou là hiện tại, psal jsi là ngôi 2 số ít.
`),
  'en5-grammar': parseItems(`
# easy
Doplň: Our teacher ___ very nice. | Điền: Our teacher ___ very nice. (Cô giáo chúng tớ rất tốt.) | is | are; am | Chủ ngữ ngôi 3 số ít (our teacher) → is.
Doplň: We ___ got a new car. | Điền: We ___ got a new car. (Nhà tớ có ô tô mới.) | have | has; are | Với we dùng have got.
# medium
Doplň: ___ your sister got a phone? | Điền: ___ your sister got a phone? (Chị em có điện thoại không?) | Has | Have; Is | your sister = ngôi 3 số ít → Has … got?
# hard
Doplň: Have they got a dog? Yes, they ___. | Điền: Have they got a dog? Yes, they ___. | have | has; are | Câu trả lời ngắn với they: Yes, they have.
`),
  'cz5-vzory': parseItems(`
# easy
Podle jakého vzoru se skloňuje „les“? | „les“ (rừng) biến cách theo mẫu nào? | hrad | stroj; pán | les – giống đực bất động vật, kết thúc phụ âm cứng → mẫu hrad.
# medium
Podle jakého vzoru se skloňuje „noc“? | „noc“ (đêm) biến cách theo mẫu nào? | kost | píseň; růže | noc – giống cái, 2. pád bez noci → mẫu kost.
# hard
Podle jakého vzoru se skloňuje „správce“? | „správce“ (người quản lý) biến cách theo mẫu nào? | soudce | muž; hrdina | Giống đực động vật, kết thúc -e → mẫu soudce.
`),
  'v5-map': parseItems(`
# easy
Jakou barvou se na mapě obvykle značí nížiny? | Trên bản đồ, vùng đồng bằng thấp thường tô màu gì? | zelenou | hnědou; modrou | Đồng bằng màu xanh lá, núi cao màu nâu, nước màu xanh dương.
# medium
Na mapě 1 : 200 000 jsou dvě města 3 cm od sebe. Jak daleko jsou ve skutečnosti? | Trên bản đồ 1 : 200 000 hai thành phố cách nhau 3 cm. Thực tế cách bao xa? | 6 km | 60 km; 0,6 km | 1 cm = 2 km → 3 · 2 = 6 km.
# hard
Skutečná vzdálenost je 7,5 km. Kolik cm to je na mapě 1 : 50 000? | Khoảng cách thực là 7,5 km. Trên bản đồ 1 : 50 000 là bao nhiêu cm? | 15 cm | 7,5 cm; 1,5 cm | 1 cm = 0,5 km → 7,5 : 0,5 = 15 cm.
`),
  'cz6-pridavna': parseItems(`
# easy
Jaký druh přídavného jména je „matčin“? | „matčin“ (của mẹ) là loại tính từ nào? | přivlastňovací | tvrdé; měkké | matčin chỉ sự sở hữu (čí?) → tính từ sở hữu.
2. stupeň slova „malý“ je… | So sánh hơn của „malý“ (nhỏ) là… | menší | malejší; nejmenší | malý – menší – nejmenší (bất quy tắc).
Jaký druh zájmena je „můj“? | „můj“ (của tôi) là loại đại từ nào? | přivlastňovací | osobní; ukazovací | můj chỉ sở hữu → đại từ sở hữu.
# medium
Jaké je přídavné jméno „cizí“? | Tính từ „cizí“ (lạ, của người khác) thuộc loại nào? | měkké | tvrdé; přivlastňovací | Kết thúc -í → tính từ mềm.
3. stupeň slova „dobrý“ je… | So sánh nhất của „dobrý“ (tốt) là… | nejlepší | nejdobřejší; lepší | dobrý – lepší – nejlepší (bất quy tắc).
Jaký druh zájmena je „tento“? | „tento“ (này) là loại đại từ nào? | ukazovací | tázací; vztažné | tento dùng để chỉ trỏ → đại từ chỉ định.
Doplň: Půjdeš se __? (já, 7. pád) | Điền: Bạn đi cùng __ không? (já, cách 7) | mnou | mě; mi | Cách 7 của já là mnou → se mnou.
# hard
Jaký druh zájmena je „čí“ ve větě „Čí je to kniha?“ | Trong câu „Čí je to kniha?“ từ „čí“ là loại đại từ nào? | tázací | přivlastňovací; vztažné | čí đứng đầu câu hỏi → đại từ nghi vấn.
Doplň: Šli jsme k __. (on, 3. pád) | Điền: Chúng tôi đi đến chỗ __. (on, cách 3) | němu | jemu; mu | Sau giới từ k dùng dạng có n- → k němu.
Ve které větě je přídavné jméno ve 2. stupni? | Câu nào có tính từ ở dạng so sánh hơn? | Petr je vyšší než Jan. | Petr je nejvyšší ve třídě.; Petr je vysoký. | vyšší = cao hơn → bậc 2. nejvyšší là bậc 3.
`),
  'en7-compare': parseItems(`
# easy
A mouse is ___ than a cat. | Điền: A mouse is ___ than a cat. (Chuột nhỏ hơn mèo.) | smaller | small; smallest | Tính từ ngắn + -er + than → smaller.
Who is the ___ person in your family? | Điền: Who is the ___ person in your family? (Ai lớn tuổi nhất nhà?) | oldest | older; most old | the + tính từ ngắn + -est → the oldest.
My bag is ___ than yours. | Điền: My bag is ___ than yours. (Túi tớ nặng hơn của cậu.) | heavier | heavyer; more heavy | heavy kết thúc -y → đổi thành -ier: heavier.
# medium
This film is ___ than the book. | Điền: This film is ___ than the book. (Phim hay hơn sách.) | more interesting | interestinger; most interesting | Tính từ dài → more + tính từ + than.
The Nile is the ___ river in Africa. | Điền: The Nile is the ___ river in Africa. (Sông Nin dài nhất châu Phi.) | longest | longer; most long | the + long + -est → the longest.
Your English is ___ than mine. | Điền: Your English is ___ than mine. (Tiếng Anh của cậu tốt hơn của tớ.) | better | gooder; best | good – better – best (bất quy tắc).
This is the ___ test of the year. | Điền: This is the ___ test of the year. (Đây là bài kiểm tra tệ nhất năm.) | worst | baddest; worse | bad – worse – worst, sau the dùng so sánh nhất.
# hard
My room is not as big ___ my brother's room. | Điền: My room is not as big ___ my brother's room. | as | than; like | Cấu trúc so sánh ngang: (not) as … as.
Tom is ___ boy in our class. | Điền: Tom is ___ boy in our class. (Tom là bạn cao nhất lớp.) | the tallest | taller; the most tall | So sánh nhất cần the + tall + -est.
Which sentence is correct? | Câu nào đúng? | She is more beautiful than her sister. | She is beautifuller than her sister.; She is more beautifuler than her sister. | beautiful là tính từ dài → more beautiful than.
`),
  'f8-energie': parseItems(`
# easy
Jaká je jednotka energie? | Đơn vị của năng lượng là gì? | joule (J) | watt (W); newton (N) | Năng lượng và công đều đo bằng joule. W là công suất, N là lực.
Jakou energii má kámen ležící na střeše? | Hòn đá nằm trên mái nhà có dạng năng lượng gì? | polohovou | pohybovou; jadernou | Vật ở trên cao có thế năng (năng lượng vị trí).
Motor vykoná práci 1 200 J za 4 s. Jaký je výkon? | Động cơ thực hiện công 1 200 J trong 4 s. Công suất là bao nhiêu? | 300 W | 4 800 W; 1 204 W | P = W : t = 1 200 : 4 = 300 W.
# medium
Jeřáb zvedne břemeno o hmotnosti 200 kg do výšky 5 m. Jakou práci vykoná? (g = 10 N/kg) | Cần cẩu nâng vật 200 kg lên cao 5 m. Công thực hiện là bao nhiêu? (g = 10 N/kg) | 10 000 J | 1 000 J; 100 000 J | F = 200 · 10 = 2 000 N, W = F · s = 2 000 · 5 = 10 000 J.
Žárovka má příkon 60 W. Kolik energie spotřebuje za 10 s? | Bóng đèn công suất 60 W. Trong 10 s tiêu thụ bao nhiêu năng lượng? | 600 J | 6 J; 70 J | E = P · t = 60 · 10 = 600 J.
Jak se mění energie míče, který padá dolů? | Năng lượng của quả bóng đang rơi biến đổi thế nào? | polohová se mění na pohybovou | pohybová se mění na polohovou; energie zaniká | Khi rơi, độ cao giảm (thế năng giảm), tốc độ tăng (động năng tăng).
Kolik wattů je 2,5 kW? | 2,5 kW bằng bao nhiêu W? | 2 500 W | 250 W; 25 000 W | 1 kW = 1 000 W → 2,5 · 1 000 = 2 500 W.
# hard
Motor o výkonu 2 kW pracoval 30 s. Jakou práci vykonal? | Động cơ công suất 2 kW chạy 30 s. Công thực hiện là bao nhiêu? | 60 000 J | 6 000 J; 60 J | W = P · t = 2 000 · 30 = 60 000 J.
Stroj dostal 500 J energie a vykonal užitečnou práci 400 J. Jaká je jeho účinnost? | Máy nhận 500 J năng lượng và thực hiện công có ích 400 J. Hiệu suất là bao nhiêu? | 80 % | 125 %; 20 % | η = 400 : 500 = 0,8 = 80 %.
Chlapec o hmotnosti 50 kg vyběhl do výšky 6 m za 10 s. Jaký byl jeho výkon? (g = 10 N/kg) | Cậu bé nặng 50 kg chạy lên độ cao 6 m trong 10 s. Công suất là bao nhiêu? (g = 10 N/kg) | 300 W | 3 000 W; 30 W | W = 500 N · 6 m = 3 000 J, P = 3 000 : 10 = 300 W.
`),
  'en9-cond': parseItems(`
# easy
If it ___ sunny, we will go to the beach. | Điền: If it ___ sunny, we will go to the beach. | is | will be; was | Mệnh đề if ở câu điều kiện loại 1 dùng hiện tại đơn → is.
If you eat too much, you ___ feel sick. | Điền: If you eat too much, you ___ feel sick. | will | would; are | Mệnh đề chính dùng will + động từ nguyên mẫu.
I will call you if I ___ time. | Điền: I will call you if I ___ time. | have | will have; had | Sau if dùng hiện tại đơn, không dùng will → have.
# medium
If he ___ the bus, he will be late. | Điền: If he ___ the bus, he will be late. | misses | will miss; miss | he = ngôi 3 số ít, hiện tại đơn → misses.
We won't go out if it ___. | Điền: We won't go out if it ___. | rains | will rain; rain | Sau if dùng hiện tại đơn, it → rains.
If you don't hurry, you ___ the train. | Điền: If you don't hurry, you ___ the train. | will miss | miss; missed | Mệnh đề chính: will + động từ → will miss.
She ___ angry if you don't tell her the truth. | Điền: She ___ angry if you don't tell her the truth. | will be | is; would be | Kết quả trong tương lai → will be.
# hard
Which sentence is correct? | Câu nào đúng? | If I see Anna, I will tell her. | If I will see Anna, I tell her.; If I will see Anna, I will tell her. | if + hiện tại đơn, mệnh đề chính will + động từ.
Co znamená „unless“ ve větě „I will go unless it rains.“? | „unless“ trong câu „I will go unless it rains.“ nghĩa là gì? | pokud ne | protože; i když | unless = if not: Tớ sẽ đi nếu trời không mưa.
If they ___ soon, we will start without them. (not come) | Điền: If they ___ soon, we will start without them. (not come) | don't come | won't come; didn't come | Sau if dùng hiện tại đơn phủ định → don't come.
`),
  'ex8-math': parseItems(`
# easy
Vstupenka do kina stojí 120 Kč pro dospělého a 70 Kč pro dítě. Kolik zaplatí rodina se dvěma dospělými a třemi dětmi? | Vé xem phim 120 Kč cho người lớn, 70 Kč cho trẻ em. Gia đình 2 người lớn và 3 trẻ em trả bao nhiêu? | 450 Kč | 380 Kč; 400 Kč | 2 · 120 = 240, 3 · 70 = 210, 240 + 210 = 450 Kč.
# medium
Obdélník má obvod 36 cm. Jedna jeho strana je dvakrát delší než druhá. Jaký má obsah? | Hình chữ nhật có chu vi 36 cm. Một cạnh dài gấp đôi cạnh kia. Diện tích là bao nhiêu? | 72 cm² | 36 cm²; 81 cm² | a + 2a = 18 → a = 6, cạnh kia 12 → S = 6 · 12 = 72 cm².
# hard
Tři kamarádi mají dohromady 96 kuliček. Petr má dvakrát víc než Jan a Karel o 12 víc než Jan. Kolik kuliček má Jan? | Ba bạn có tổng 96 viên bi. Petr gấp đôi Jan, Karel hơn Jan 12 viên. Jan có bao nhiêu viên? | 21 | 24; 32 | x + 2x + (x + 12) = 96 → 4x = 84 → x = 21.
`),
  'ex6-math': parseItems(`
# easy
Kolik je 40 % z 85? | 40 % của 85 là bao nhiêu? | 34 | 45; 32 | 85 · 0,4 = 34.
# medium
Poměr chlapců a dívek ve třídě je 3 : 4. Dívek je 16. Kolik je ve třídě žáků celkem? | Tỉ lệ nam : nữ trong lớp là 3 : 4. Có 16 bạn nữ. Cả lớp có bao nhiêu học sinh? | 28 | 21; 32 | 1 phần = 16 : 4 = 4, nam = 12, tổng 12 + 16 = 28.
Pět dělníků postaví zeď za 12 dní. Za kolik dní ji postaví šest dělníků stejným tempem? | 5 công nhân xây bức tường trong 12 ngày. 6 công nhân làm cùng tốc độ thì mất mấy ngày? | 10 dní | 14 dní; 11 dní | Tỉ lệ nghịch: 5 · 12 = 60 ngày công, 60 : 6 = 10 ngày.
# hard
Cyklista jel 2 hodiny rychlostí 18 km/h a potom 1 hodinu rychlostí 24 km/h. Jaká byla jeho průměrná rychlost? | Người đi xe đạp đi 2 giờ với 18 km/h, rồi 1 giờ với 24 km/h. Vận tốc trung bình là bao nhiêu? | 20 km/h | 21 km/h; 19 km/h | Quãng đường 36 + 24 = 60 km trong 3 giờ → 60 : 3 = 20 km/h.
`),
  'ex4-math': parseItems(`
# easy
Řešte rovnici: 5(x − 1) = 3x + 9 | Giải phương trình: 5(x − 1) = 3x + 9 | x = 7 | x = 5; x = 2 | 5x − 5 = 3x + 9 → 2x = 14 → x = 7.
# medium
Válec má poloměr podstavy 5 cm a výšku 8 cm. Jaký je jeho objem? (π ≐ 3,14) | Hình trụ có bán kính đáy 5 cm, cao 8 cm. Thể tích là bao nhiêu? (π ≐ 3,14) | 628 cm³ | 1 256 cm³; 251,2 cm³ | V = π · r² · v = 3,14 · 25 · 8 = 628 cm³.
# hard
V pokladničce je 20 mincí, pouze pětikoruny a dvoukoruny, celkem 70 Kč. Kolik je tam pětikorun? | Trong ống heo có 20 đồng xu, chỉ loại 5 Kč và 2 Kč, tổng 70 Kč. Có bao nhiêu đồng 5 Kč? | 10 | 8; 12 | 5x + 2(20 − x) = 70 → 3x = 30 → x = 10.
`),
}
