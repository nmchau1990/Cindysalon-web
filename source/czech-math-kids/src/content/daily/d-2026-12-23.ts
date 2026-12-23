import { parseItems } from '../more/parse'

export default {
  'p1-family': parseItems(`
# easy
Proč doma zhasínáme světlo, když odcházíme z pokoje? | Vì sao tắt đèn khi rời khỏi phòng? | abychom šetřili elektřinou | aby se lampa nerozbila; aby bylo v pokoji teplo | Tắt đèn khi không dùng giúp tiết kiệm điện.
Co uděláš, když se ti doma rozlije mléko na zem? | Nếu con làm đổ sữa ra sàn nhà, con làm gì? | utřu ho hadrem | nechám ho tam; přikryju ho kobercem | Lau sạch ngay để không ai bị trượt ngã.
# medium
V rodině jsou rodiče a tři děti. Kolik talířů dáme na stůl k obědu? | Gia đình có bố mẹ và ba đứa con. Cần bày mấy cái đĩa cho bữa trưa? | 5 | 4; 3 | Bố mẹ là 2 người, thêm 3 con → 2 + 3 = 5.
# hard
Babička je maminka tvého tatínka. Kým je pro ni tvůj tatínek? | Bà là mẹ của bố con. Vậy bố con là gì của bà? | syn | vnuk; bratr | Bố là con trai (syn) của bà.
`),
  'p1-school': parseItems(`
# easy
Čím smažeme tabuli? | Ta lau bảng bằng gì? | houbou nebo hadrem | gumou na tužku; pravítkem | Bảng lau bằng miếng bọt biển hoặc khăn ẩm.
# medium
Kde ve škole cvičíme v hodině tělocviku? | Ở trường, giờ thể dục ta tập ở đâu? | v tělocvičně | v jídelně; v šatně | Phòng thể dục gọi là tělocvična.
# hard
Ve třídě sedí 8 dívek a 9 chlapců. Kolik žáků je ve třídě? | Lớp có 8 bạn gái và 9 bạn trai. Lớp có bao nhiêu học sinh? | 17 | 16; 18 | 8 + 9 = 17.
`),
  'g1-shapes': parseItems(`
# easy
Kolik barevných světel má semafor pro auta? | Đèn giao thông cho ô tô có mấy đèn màu? | 3 | 2; 4 | Đỏ, cam (vàng) và xanh → 3 đèn.
# medium
Dva stejné čtverce položíme těsně vedle sebe. Jaký tvar vznikne? | Đặt hai hình vuông bằng nhau sát cạnh nhau. Ta được hình gì? | obdélník | trojúhelník; kruh | Hai hình vuông ghép lại thành hình chữ nhật.
# hard
Máme 1 čtverec a 2 trojúhelníky. Kolik mají dohromady rohů? | Có 1 hình vuông và 2 hình tam giác. Tổng cộng có mấy góc? | 10 | 9; 8 | Hình vuông 4 góc, mỗi tam giác 3 góc → 4 + 3 + 3 = 10.
`),
  'cz2-yi': parseItems(`
# easy
Doplň: k_tka (květina) | Điền i hay y: k_tka (bông hoa) | y | i; í | Sau phụ âm cứng K viết y → kytka.
Doplň: ž_vot | Điền i hay y: ž_vot (sự sống) | i | y; ý | Sau phụ âm mềm Ž viết i → život.
# medium
Doplň: c_tron | Điền i hay y: c_tron (quả chanh) | i | y; ý | Sau phụ âm mềm C viết i → citron.
# hard
Ve které řadě jsou všechna slova napsána správně? | Dãy nào viết đúng tất cả các từ? | chyba, čistý, hrnky | chiba, čistý, hrnky; chyba, čystý, hrnki | CH, K là phụ âm cứng → y; Č là phụ âm mềm → i.
`),
  'cz2-vety': parseItems(`
# easy
Jaký druh věty je: Venku už sněží. | Đây là loại câu gì: Venku už sněží. (Ngoài trời đã có tuyết.) | oznamovací | rozkazovací; přací | Câu kể lại một sự việc, kết thúc bằng dấu chấm.
# medium
Jaký druh věty je: Proč je obloha modrá? | Đây là loại câu gì: Proč je obloha modrá? (Vì sao bầu trời màu xanh?) | tázací | oznamovací; rozkazovací | Câu hỏi, kết thúc bằng dấu chấm hỏi.
# hard
Jaký druh věty je: Kéž by zítra svítilo slunce! | Đây là loại câu gì: Kéž by zítra svítilo slunce! (Ước gì mai trời nắng!) | přací | tázací; oznamovací | Câu bày tỏ mong ước, thường bắt đầu bằng „Kéž“.
`),
  'g2-units': parseItems(`
# easy
Taška s jablky váží 3 kg a taška s hruškami 5 kg. Kolik kilogramů váží obě tašky dohromady? | Túi táo nặng 3 kg, túi lê nặng 5 kg. Cả hai túi nặng bao nhiêu kg? | 8 kg | 2 kg; 15 kg | 3 + 5 = 8 kg.
# medium
V hrnci jsou 3 litry vody. Maminka přilije ještě 4 litry. Kolik litrů vody je v hrnci? | Nồi có 3 lít nước. Mẹ đổ thêm 4 lít. Nồi có bao nhiêu lít nước? | 7 l | 1 l; 12 l | 3 + 4 = 7 lít.
# hard
Lavice je dlouhá 2 m. Kolik centimetrů to je? | Bàn học dài 2 m. Đó là bao nhiêu cm? | 200 cm | 20 cm; 2 000 cm | 1 m = 100 cm, nên 2 m = 200 cm.
`),
  'cz3-vyjm-lz': parseItems(`
# easy
Doplň: l_ko (kůra lípy) | Điền í hay ý: l_ko (vỏ cây đoạn) | ý | í; i | lýko là từ được liệt kê sau L → viết ý.
# medium
Doplň: s_korka (pták) | Điền í hay ý: s_korka (chim sẻ ngô) | ý | í; i | sýkora, sýkorka là từ được liệt kê sau S.
Doplň: p_sk (ret) | Điền i hay y: p_sk (môi) | y | i; ý | pysk là từ được liệt kê sau P.
# hard
Doplň: z_vat (když jsme ospalí) | Điền í hay ý: z_vat (ngáp khi buồn ngủ) | í | ý; y | zívat không thuộc từ được liệt kê, nên viết í (khác với nazývat).
`),
  'cz3-druhy': parseItems(`
# easy
Jaký slovní druh je slovo „stůl“? | Từ „stůl“ (cái bàn) thuộc từ loại gì? | podstatné jméno | sloveso; přídavné jméno | Tên đồ vật là danh từ.
# medium
Jaký slovní druh je slovo „zelený“? | Từ „zelený“ (màu xanh lá) thuộc từ loại gì? | přídavné jméno | sloveso; číslovka | Từ chỉ tính chất, màu sắc là tính từ.
# hard
Které slovo je číslovka? | Từ nào là số từ? | pátý | pátek; pěkný | pátý (thứ năm) chỉ thứ tự → số từ. pátek là danh từ.
`),
  'cz3-pairs': parseItems(`
# easy
Doplň: hro_ (hroby) | Điền b hay p: hro_ (ngôi mộ) – thử: hroby | b | p; v | hroby nghe rõ B → hrob.
# medium
Doplň: pru_ (pruty) | Điền d hay t: pru_ (cành roi) – thử: pruty | t | d; ť | pruty nghe rõ T → prut.
# hard
Doplň: zpě_ (zpěvy) | Điền v hay f: zpě_ (tiếng hát) – thử: zpěvy | v | f; w | zpěvy nghe rõ V → zpěv.
`),
  'cz4-stavba': parseItems(`
# easy
Jaká je předpona ve slově „přepsat“? | Tiền tố trong từ „přepsat“ (viết lại) là gì? | pře- | při-; pro- | pře- + psát → přepsat.
# medium
Jaký je společný kořen slov: sport, sportovní, sportovec? | Gốc chung của các từ sport, sportovní, sportovec là gì? | sport | sportov; spor | Cả ba từ đều có gốc sport.
Jaká je přípona ve slově „malíř“? | Hậu tố trong từ „malíř“ (họa sĩ) là gì? | -íř | -ř; mal- | mal- (gốc, từ malovat) + -íř (hậu tố chỉ người).
# hard
Které slovo NENÍ příbuzné se slovem „voda“: vodník, vodopád, vodítko? | Từ nào KHÔNG cùng họ với „voda“ (nước): vodník, vodopád, vodítko? | vodítko | vodník; vodopád | vodítko (dây dắt chó) có gốc từ vodit (dẫn), không phải từ voda.
`),
  'v4-state': parseItems(`
# easy
Jak se jmenuje horní komora Parlamentu ČR? | Viện trên của Quốc hội Séc tên là gì? | Senát | Poslanecká sněmovna; vláda | Quốc hội gồm Hạ viện (Sněmovna) và Thượng viện (Senát).
# medium
Z čeho se skládá česká vlajka? | Quốc kỳ Séc gồm những phần nào? | ze dvou pruhů a jednoho klínu | ze tří svislých pruhů; z jednoho pruhu a dvou klínů | Sọc trắng, sọc đỏ và hình nêm xanh.
# hard
Kolik let musí mít nejméně občan ČR, aby mohl být zvolen prezidentem? | Công dân Séc phải ít nhất bao nhiêu tuổi để được bầu làm tổng thống? | 40 let | 18 let; 35 let | Ứng viên tổng thống phải từ 40 tuổi.
`),
  'cz4-slovesa': parseItems(`
# easy
V jakém čase je sloveso „zpívala“? | Động từ „zpívala“ ở thì nào? | minulý | přítomný; budoucí | „zpívala“ = đã hát → thì quá khứ.
# medium
Urči osobu a číslo: „nesete“ | Xác định ngôi và số: „nesete“ | 2. osoba, číslo množné | 3. osoba, číslo množné; 1. osoba, číslo jednotné | vy nesete → ngôi 2 số nhiều.
# hard
Které sloveso je v 1. osobě čísla jednotného? | Động từ nào ở ngôi 1 số ít? | kreslím | kreslíš; kreslíme | já kreslím → ngôi 1 số ít.
`),
  'v5-hist2': parseItems(`
# easy
Kdy začala 1. světová válka? | Thế chiến 1 bắt đầu năm nào? | 1914 | 1918; 1939 | Chiến tranh bắt đầu năm 1914, kết thúc năm 1918.
# medium
Kdo se stal prezidentem ČR po Václavu Havlovi? | Ai làm tổng thống Séc sau Václav Havel? | Václav Klaus | Miloš Zeman; Edvard Beneš | Václav Klaus làm tổng thống 2003–2013.
Kdo byl prezidentem ČR v letech 2013–2023? | Ai là tổng thống Séc giai đoạn 2013–2023? | Miloš Zeman | Václav Klaus; Petr Pavel | Miloš Zeman là tổng thống đầu tiên do dân bầu trực tiếp.
# hard
Který prezident ČR byl zvolen v roce 2023? | Tổng thống Séc nào được bầu năm 2023? | Petr Pavel | Miloš Zeman; Václav Havel | Petr Pavel nhậm chức tháng 3/2023.
`),
  'v5-hist1': parseItems(`
# easy
Kdo podle pověsti stvořil pražského Golema? | Theo truyền thuyết, ai tạo ra Golem ở Praha? | rabi Löw | Karel IV.; Jan Hus | Rabi Löw nặn Golem từ đất sét.
# medium
Jak se jmenoval první známý slovanský státní útvar na našem území (7. století)? | Nhà nước đầu tiên được biết đến của người Slav trên lãnh thổ Séc (thế kỷ 7) tên là gì? | Sámova říše | Velkomoravská říše; Svatá říše římská | Vương quốc Sámo (thế kỷ 7) có trước Đại Moravia (thế kỷ 9).
# hard
Jak se jmenuje nejstarší známá česká duchovní píseň? | Bài thánh ca tiếng Séc cổ nhất được biết đến là bài nào? | Hospodine, pomiluj ny | Kde domov můj; Ktož jsú boží bojovníci | Bài từ khoảng thế kỷ 10–11. Ktož jsú… là bài ca Hussite, muộn hơn nhiều.
`),
  'v5-map': parseItems(`
# easy
Na mapě s měřítkem 1 : 5 000 odpovídá 1 cm kolika metrům ve skutečnosti? | Trên bản đồ tỉ lệ 1 : 5 000, 1 cm ứng với bao nhiêu mét thực tế? | 50 m | 500 m; 5 m | 5 000 cm = 50 m.
# medium
Na mapě 1 : 20 000 je cesta dlouhá 5 cm. Kolik metrů měří ve skutečnosti? | Trên bản đồ 1 : 20 000, con đường dài 5 cm. Thực tế dài bao nhiêu mét? | 1 000 m | 100 m; 10 000 m | 5 × 20 000 = 100 000 cm = 1 000 m.
# hard
Je mapa s měřítkem 1 : 1 000 000 podrobnější než mapa 1 : 10 000? | Bản đồ tỉ lệ 1 : 1 000 000 có chi tiết hơn bản đồ 1 : 10 000 không? | ne, je méně podrobná | ano, je podrobnější; obě jsou stejně podrobné | Mẫu số càng lớn, bản đồ càng thu nhỏ nhiều → ít chi tiết hơn.
`),
  'pp6-cell': parseItems(`
# easy
Jak se nazývá věda o buňce? | Khoa học nghiên cứu tế bào gọi là gì? | cytologie | ekologie; zoologie | Cytologie = tế bào học.
# medium
Ve kterých buněčných strukturách se tvoří bílkoviny? | Protein được tạo ra ở bào quan nào? | v ribozomech | ve vakuolách; v chloroplastech | Ribozom là nơi tổng hợp protein.
Kdo jako první pozoroval mikroorganismy pod mikroskopem? | Ai là người đầu tiên quan sát vi sinh vật bằng kính hiển vi? | Antoni van Leeuwenhoek | Louis Pasteur; Robert Koch | Leeuwenhoek (thế kỷ 17) tự mài thấu kính và thấy vi khuẩn.
# hard
Proč antibiotika nepomáhají proti chřipce? | Vì sao kháng sinh không chữa được cúm? | chřipku způsobuje virus | chřipku způsobují bakterie; antibiotika působí jen na houby | Kháng sinh diệt vi khuẩn, không tác dụng với virus.
`),
  'f6-latky': parseItems(`
# easy
Proč za chvíli cítíme voňavku v celém pokoji? | Vì sao một lúc sau cả phòng đều ngửi thấy mùi nước hoa? | částice se samovolně rozptylují (difuze) | voňavka se mění v led; vzduch v pokoji se zmenší | Hạt khí tự khuếch tán khắp phòng.
# medium
Jak se nazývá přeměna plynu přímo v pevnou látku (např. jinovatka)? | Khí chuyển thẳng thành chất rắn (ví dụ sương muối) gọi là gì? | desublimace | sublimace; kondenzace | Hơi nước đóng thẳng thành tinh thể băng.
# hard
Proč nenecháváme v zimě na mrazu plnou skleněnou láhev s vodou? | Vì sao mùa đông không để chai thủy tinh đầy nước ngoài trời lạnh? | voda při tuhnutí zvětší objem a láhev praskne | led má menší objem a láhev se zmáčkne; voda na mrazu začne vřít | Nước đóng băng nở ra khoảng 9% thể tích.
`),
  'd6-orient': parseItems(`
# easy
Jak se jmenoval egyptský bůh slunce? | Thần mặt trời của Ai Cập tên là gì? | Ra | Anubis; Zeus | Ra (Re) là thần mặt trời. Zeus là thần Hy Lạp.
# medium
Ve kterém dnešním státě leží většina území staré Mezopotámie? | Phần lớn Lưỡng Hà cổ đại nằm ở quốc gia nào ngày nay? | v Iráku | v Egyptě; v Řecku | Giữa sông Tigris và Euphrates, nay là Iraq.
# hard
Která egyptská pyramida je největší? | Kim tự tháp Ai Cập nào lớn nhất? | Chufuova (Cheopsova) pyramida | Džoserova pyramida; Rachefova pyramida | Kim tự tháp Khufu ở Giza cao khoảng 146 m lúc xây.
`),
  'cz7-clenove': parseItems(`
# easy
Urči přísudek ve větě „Maminka vaří oběd.“ | Xác định vị ngữ trong câu „Maminka vaří oběd.“ | vaří | maminka; oběd | Mẹ làm gì? → vaří (nấu).
Urči podmět ve větě „Dědeček opravuje plot.“ | Xác định chủ ngữ trong câu „Dědeček opravuje plot.“ | dědeček | opravuje; plot | Ai sửa? → ông (dědeček).
Jaký větný člen je „do kina“ ve větě „Jdeme do kina.“? | „do kina“ trong câu „Jdeme do kina.“ là thành phần gì? | příslovečné určení místa | předmět; přívlastek | Hỏi „kam?“ → trạng ngữ nơi chốn.
# medium
Jaký větný člen je „večer“ ve větě „Večer čteme pohádky.“? | „večer“ trong câu „Večer čteme pohádky.“ là thành phần gì? | příslovečné určení času | podmět; předmět | Hỏi „kdy?“ → trạng ngữ thời gian.
Jaký větný člen je „sousedův“ ve větě „Sousedův pes hlasitě štěká.“? | „sousedův“ trong câu „Sousedův pes hlasitě štěká.“ là thành phần gì? | přívlastek shodný | podmět; příslovečné určení | Tính từ sở hữu đứng trước danh từ „pes“ → định ngữ hợp.
Jaký větný člen je „dřevěný“ ve větě „V kuchyni stojí dřevěný stůl.“? | „dřevěný“ trong câu „V kuchyni stojí dřevěný stůl.“ là thành phần gì? | přívlastek shodný | přívlastek neshodný; předmět | Tính từ đứng trước, hợp giống-số-cách với „stůl“ → định ngữ hợp.
Jaký větný člen je „sestře“ ve větě „Poslal jsem dopis sestře.“? | „sestře“ trong câu „Poslal jsem dopis sestře.“ là thành phần gì? | předmět | příslovečné určení; podmět | Gửi cho ai? (cách 3) → tân ngữ.
# hard
Urči podmět ve větě „Na stromě sedí tři vrabci.“ | Xác định chủ ngữ trong câu „Na stromě sedí tři vrabci.“ | vrabci | tři; na stromě | Ai ngồi? → vrabci (chim sẻ). „tři“ là định ngữ, „na stromě“ là trạng ngữ.
Jaký je podmět ve větě „Petr a Jana zpívají.“? | Chủ ngữ trong câu „Petr a Jana zpívají.“ là loại gì? | několikanásobný | nevyjádřený; holý jednoduchý | Có hai chủ thể nối bằng „a“ → chủ ngữ ghép (několikanásobný).
Jaký větný člen je „z kůže“ ve spojení „bunda z kůže“? | „z kůže“ trong „bunda z kůže“ là thành phần gì? | přívlastek neshodný | přívlastek shodný; příslovečné určení místa | Bổ nghĩa cho danh từ, đứng sau, không biến đổi theo → định ngữ không hợp.
`),
  'ch8-slouceniny': parseItems(`
# easy
Jaké oxidační číslo má kyslík v oxidech? | Oxi trong các oxit có số oxi hóa bao nhiêu? | −II | −I; +II | Trong oxit, oxi luôn có số oxi hóa −II.
Kolik atomů vodíku je v molekule methanu CH₄? | Phân tử metan CH₄ có bao nhiêu nguyên tử hiđro? | 4 | 1; 2 | Chỉ số 4 sau H → 4 nguyên tử H.
Jaký je vzorec oxidu siřičitého? | Công thức của lưu huỳnh đioxit (oxid siřičitý) là gì? | SO₂ | SO₃; S₂O | Siřičitý = S có số oxi hóa IV → SO₂.
# medium
Oxid uhličitý vzniká při… | Khí CO₂ được tạo ra khi… | dýchání a hoření | fotosyntéze; tání ledu | Hô hấp và đốt cháy thải CO₂. Quang hợp thì tiêu thụ CO₂.
Jaký je vzorec oxidu dusičitého? | Công thức của nitơ đioxit (oxid dusičitý) là gì? | NO₂ | N₂O; NO₃ | Dusičitý = N có số oxi hóa IV → NO₂.
Kolik atomů obsahuje jedna molekula oxidu uhličitého? | Một phân tử CO₂ có bao nhiêu nguyên tử? | 3 | 2; 4 | 1 nguyên tử C + 2 nguyên tử O = 3.
Jaký je vzorec amoniaku? | Công thức của amoniac là gì? | NH₃ | NH₄; N₃H | Amoniac gồm 1 N và 3 H.
# hard
Jaký je vzorec oxidu hlinitého? | Công thức của nhôm oxit (oxid hlinitý) là gì? | Al₂O₃ | AlO; Al₃O₂ | Al có số oxi hóa III, O là −II → Al₂O₃.
Sloučenina kyslíku s jedním dalším prvkem se nazývá… | Hợp chất của oxi với một nguyên tố khác gọi là… | oxid | kyselina; sůl | Ví dụ CO₂, H₂O, CaO đều là oxit.
Jaké oxidační číslo má síra v oxidu sírovém SO₃? | Lưu huỳnh trong SO₃ có số oxi hóa bao nhiêu? | VI | IV; III | 3 × (−II) = −6, nên S là +VI.
`),
  'ch9-zivina': parseItems(`
# easy
Jak se nazývá mléčný cukr? | Đường sữa gọi là gì? | laktóza | sacharóza; fruktóza | Laktóza có trong sữa.
Ovocný cukr se nazývá… | Đường trái cây gọi là… | fruktóza | laktóza; celulóza | Fruktóza có nhiều trong trái cây và mật ong.
Které potraviny obsahují hodně tuků? | Thực phẩm nào chứa nhiều chất béo? | máslo a sádlo | jablka a hrušky; rýže a brambory | Bơ và mỡ lợn gần như toàn chất béo.
# medium
Hlavní zásobní látkou rostlin je… | Chất dự trữ chính của thực vật là… | škrob | celulóza; chlorofyl | Cây dự trữ tinh bột (ví dụ trong khoai tây). Celulóza tạo thành vách tế bào.
Tuky vznikají spojením glycerolu a… | Chất béo được tạo thành từ glixerol và… | mastných kyselin | aminokyselin; glukózy | Chất béo là este của glixerol và axit béo.
Sacharóza je běžně známá jako… | Saccarozơ thường được biết đến là… | řepný (stolní) cukr | mléčný cukr; hroznový cukr | Đường mía, đường củ cải = sacharóza. Đường sữa là laktóza, đường nho là glukóza.
Nedostatek vitamínu C způsobuje nemoc… | Thiếu vitamin C gây bệnh… | kurděje | křivice; šeroslepost | Kurděje (scorbut). Còi xương do thiếu vitamin D, quáng gà do thiếu vitamin A.
# hard
Který prvek obsahují všechny bílkoviny kromě uhlíku, vodíku a kyslíku? | Ngoài C, H, O, mọi protein đều chứa nguyên tố nào? | dusík | železo; chlor | Axit amin có nhóm amin chứa nitơ.
Nedostatek vitamínu D způsobuje u dětí… | Thiếu vitamin D ở trẻ em gây bệnh… | křivici | kurděje; šeroslepost | Còi xương (křivice) do thiếu vitamin D.
Které vitamíny se rozpouštějí v tucích? | Những vitamin nào tan trong chất béo? | A, D, E, K | B a C; pouze C | A, D, E, K tan trong dầu mỡ; B và C tan trong nước.
`),
  'ex8-math': parseItems(`
# easy
Lukáš má 45 Kč a Ondra o 18 Kč méně. Kolik korun mají dohromady? | Lukáš có 45 Kč, Ondra ít hơn 18 Kč. Hai bạn có tổng cộng bao nhiêu? | 72 Kč | 63 Kč; 108 Kč | Ondra có 45 − 18 = 27 Kč. Tổng 45 + 27 = 72 Kč.
# medium
Kuchař rozdělil 5 kg mouky do sáčků po 250 g. Kolik sáčků naplnil? | Đầu bếp chia 5 kg bột vào các túi 250 g. Được bao nhiêu túi? | 20 | 25; 12 | 5 kg = 5 000 g; 5 000 : 250 = 20.
Zahrada má tvar obdélníku 15 m × 8 m. Kolem ní postavíme plot, jen branka široká 2 m zůstane bez plotu. Kolik metrů plotu potřebujeme? | Vườn hình chữ nhật 15 m × 8 m. Rào xung quanh, chừa cổng rộng 2 m. Cần bao nhiêu mét rào? | 44 m | 46 m; 120 m | Chu vi 2 × (15 + 8) = 46 m, trừ cổng 2 m → 44 m.
# hard
Myslím si číslo. Když ho vynásobím čtyřmi a přičtu 7, dostanu 55. Jaké číslo si myslím? | Nghĩ một số. Nhân 4 rồi cộng 7 được 55. Đó là số nào? | 12 | 11; 16 | Làm ngược: 55 − 7 = 48; 48 : 4 = 12.
`),
  'ex6-math': parseItems(`
# easy
Kolik je 15 % z 240? | 15% của 240 là bao nhiêu? | 36 | 24; 32 | 10% = 24, 5% = 12 → 24 + 12 = 36.
# medium
Tři natěrači natřou plot za 8 hodin. Za kolik hodin ho natřou čtyři natěrači stejným tempem? | 3 thợ sơn xong hàng rào trong 8 giờ. 4 thợ cùng năng suất sơn xong trong mấy giờ? | 6 hodin | 10 hodin; 4 hodiny | Tỉ lệ nghịch: 3 × 8 = 24 giờ công; 24 : 4 = 6 giờ.
# hard
Chlapci a dívky ve třídě jsou v poměru 3 : 4. Dívek je o 4 více než chlapců. Kolik žáků je ve třídě? | Tỉ lệ nam : nữ là 3 : 4. Nữ nhiều hơn nam 4 bạn. Lớp có bao nhiêu học sinh? | 28 | 21; 32 | Chênh 1 phần = 4 bạn. Tổng 7 phần = 7 × 4 = 28.
`),
  'ex4-math': parseItems(`
# easy
Řešte rovnici: 7x − 4 = 3x + 20 | Giải phương trình: 7x − 4 = 3x + 20 | x = 6 | x = 4; x = 8 | 7x − 3x = 20 + 4 → 4x = 24 → x = 6.
# medium
Pravoúhlý trojúhelník má přeponu 13 cm a jednu odvěsnu 5 cm. Jaký je jeho obsah? | Tam giác vuông có cạnh huyền 13 cm, một cạnh góc vuông 5 cm. Diện tích là bao nhiêu? | 30 cm² | 32,5 cm²; 60 cm² | Cạnh còn lại √(169 − 25) = 12 cm. S = 5 × 12 : 2 = 30 cm².
# hard
Kužel má poloměr podstavy 3 cm a výšku 7 cm. Jaký je jeho objem? (π ≐ 3,14) | Hình nón bán kính đáy 3 cm, cao 7 cm. Thể tích là bao nhiêu? (π ≈ 3,14) | 65,94 cm³ | 197,82 cm³; 21,98 cm³ | V = 1/3 · π · r² · v = 1/3 · 3,14 · 9 · 7 = 65,94 cm³.
`),
}
