// Prvouka lớp 2 – câu bổ sung
import { parseItems } from './parse'

export const P2_BODY = parseItems(`
# easy
Čím čicháme? | Ngửi bằng gì? | nosem | ušima; prsty | Mũi.
Čím ochutnáváme? | Nếm bằng gì? | jazykem | nosem; očima | Lưỡi.
Čím držíme lžíci? | Cầm thìa bằng gì? | rukou | nohou; hlavou | Tay.
Kolik máme uší? | Có mấy tai? | 2 | 1; 4 | Hai tai.
Kolik máme rukou? | Có mấy tay? | 2 | 3; 1 | Hai tay.
Kolik prstů máme na obou rukou dohromady? | Hai bàn tay có tổng mấy ngón? | 10 | 5; 20 | 10 ngón.
Kolik prstů máme na rukou i nohou dohromady? | Tay và chân có tổng mấy ngón? | 20 | 10; 15 | 20.
Co nám roste na hlavě? | Cái gì mọc trên đầu? | vlasy | nehty; zuby | Tóc.
Co máme na koncích prstů? | Đầu ngón tay có gì? | nehty | vlasy; zuby | Móng.
Kde máme koleno? | Đầu gối ở đâu? | na noze | na ruce; na hlavě | Ở chân.
Kde máme loket? | Khuỷu tay ở đâu? | na ruce | na noze; na zádech | Ở tay.
Čím mrkáme? | Chớp bằng gì? | víčky | ušima; rty | Mí mắt.
Co máme nad očima? | Phía trên mắt là gì? | obočí | bradu; krk | Lông mày.
Jak se jmenuje přední část hlavy nad očima? | Phần trước đầu trên mắt gọi là? | čelo | brada; týl | Trán.
Jak se jmenuje spodní část obličeje? | Phần dưới khuôn mặt gọi là? | brada | čelo; temeno | Cằm.
Čím se usmíváme? | Mình cười bằng gì? | pusou | ušima; loktem | Miệng.
Co dělá oko? | Mắt làm gì? | vidí | slyší; chutná | Nhìn.
Co dělá ucho? | Tai làm gì? | slyší | vidí; voní | Nghe.
Kdy se myjeme celé? | Khi nào tắm cả người? | každý den, třeba večer | jednou za měsíc; nikdy | Mỗi ngày.
Jak často si stříháme nehty? | Bao lâu cắt móng? | když jsou dlouhé | každý den; nikdy | Khi móng dài.
# medium
Který smysl je spojený s okem? | Giác quan của mắt là? | zrak | sluch; čich | Thị giác (zrak).
Který smysl je spojený s uchem? | Giác quan của tai là? | sluch | zrak; hmat | Thính giác (sluch).
Který smysl je spojený s nosem? | Giác quan của mũi là? | čich | chuť; zrak | Khứu giác (čich).
Který smysl je spojený s jazykem? | Giác quan của lưỡi là? | chuť | čich; sluch | Vị giác (chuť).
Který smysl je spojený s kůží? | Giác quan của da là? | hmat | zrak; sluch | Xúc giác (hmat).
Jak chutná citron? | Chanh vị gì? | kysele | sladce; slaně | Chua.
Jak chutná cukr? | Đường vị gì? | sladce | hořce; kysele | Ngọt.
Jak chutnají brambůrky? | Khoai tây chiên vị gì? | slaně | sladce; kysele | Mặn.
Jak chutná káva bez cukru? | Cà phê không đường vị gì? | hořce | sladce; slaně | Đắng.
Kdo nám pomáhá, když špatně vidíme? | Mắt kém thì ai giúp? | oční lékař | zubař; kadeřník | Bác sĩ mắt.
Kdo nám spraví zuby? | Ai chữa răng? | zubař | oční lékař; hasič | Nha sĩ.
Co nosí lidé, kteří špatně vidí? | Người mắt kém đeo gì? | brýle | sluchátka; rukavice | Kính.
Co nosí lidé, kteří špatně slyší? | Người nghe kém đeo gì? | naslouchátko | brýle; hodinky | Máy trợ thính.
Proč nosíme v zimě rukavice? | Vì sao đeo găng mùa đông? | aby nám nemrzly ruce | kvůli barvě; abychom lépe psali | Giữ ấm tay.
Proč pijeme vodu? | Vì sao uống nước? | tělo potřebuje tekutiny | aby nám narostly vlasy; kvůli chuti | Cơ thể cần nước.
Co se stane, když dlouho nespíme? | Thiếu ngủ thì sao? | jsme unavení a nesoustředění | jsme silnější; nic | Mệt mỏi.
Kolik zubů má dospělý člověk? | Người lớn có bao nhiêu răng? | 32 | 20; 50 | 32 chiếc.
Kdy nám začínají padat mléčné zuby? | Răng sữa bắt đầu rụng khi nào? | asi v 6 letech | ve 2 letech; ve 20 letech | Khoảng 6 tuổi.
Co nám roste místo mléčných zubů? | Răng nào mọc thay răng sữa? | stálé zuby | další mléčné; nic | Răng vĩnh viễn.
Která část těla je mezi krkem a pasem? | Phần giữa cổ và eo gọi là? | trup | noha; hlava | Thân (trup).
Jak se jmenuje kloub mezi rukou a předloktím? | Khớp giữa bàn tay và cẳng tay? | zápěstí | kotník; koleno | Cổ tay.
Jak se jmenuje kloub mezi nohou a chodidlem? | Khớp giữa chân và bàn chân? | kotník | zápěstí; loket | Mắt cá chân.
# hard
Kolik kostí má dospělý člověk přibližně? | Người lớn có khoảng bao nhiêu xương? | 206 | 50; 1000 | Khoảng 206.
Co chrání naše srdce a plíce? | Cái gì bảo vệ tim và phổi? | žebra | lebka; pánev | Xương sườn.
Co nám drží tělo vzpřímené? | Cái gì giữ cơ thể thẳng? | páteř | žaludek; vlasy | Cột sống.
Jaký orgán pumpuje krev? | Cơ quan nào bơm máu? | srdce | plíce; žaludek | Tim.
Kam jde jídlo, když ho spolkneme? | Nuốt thức ăn đi đâu? | do žaludku | do plic; do srdce | Dạ dày.
Čím dýcháme? | Thở bằng gì? | plícemi | žaludkem; srdcem | Phổi.
Co řídí celé tělo? | Cái gì điều khiển cơ thể? | mozek | srdce; žaludek | Não.
Kde je mozek? | Não ở đâu? | v hlavě | v břiše; v noze | Trong đầu.
Proč nás bolí, když se udeříme? | Vì sao va vào thấy đau? | nervy pošlou zprávu do mozku | kůže pláče; nic | Dây thần kinh báo về não.
Co dělají svaly? | Cơ làm gì? | hýbou tělem | myslí; trávní jídlo | Giúp cử động.
Kudy proudí krev? | Máu chảy theo đâu? | cévami | kostmi; nervy | Mạch máu.
Proč se potíme? | Vì sao đổ mồ hôi? | tělo se ochlazuje | tělo se zahřívá; je nám zima | Làm mát cơ thể.
Proč máme husí kůži? | Vì sao nổi da gà? | je nám zima nebo se bojíme | máme hlad; jsme ospalí | Lạnh hoặc sợ.
Co je zornice? | Đồng tử là gì? | černý kroužek uprostřed oka | barva vlasů; část ucha | Chấm đen giữa mắt.
Jak se jmenuje barevná část oka? | Phần có màu của mắt gọi là? | duhovka | zornice; řasa | Mống mắt.
Proč si myjeme ruce mýdlem? | Vì sao rửa tay bằng xà phòng? | smyje bakterie a viry | voní; je to hra | Rửa sạch vi khuẩn.
Co je očkování? | Tiêm chủng là gì? | ochrana proti nemoci | lék na bolest; vitamín | Phòng bệnh.
Kdy si dáme ruku před pusu? | Khi nào che miệng? | když kašleme nebo kýcháme | když jíme; když mluvíme | Khi ho, hắt hơi.
Proč je důležitý pohyb? | Vì sao vận động quan trọng? | posiluje svaly a srdce | ničí zuby; nic | Khỏe cơ, tim.
`)

export const P2_PLANTS = parseItems(`
# easy
Jaké barvy jsou listy stromů v létě? | Lá cây mùa hè màu gì? | zelené | modré; černé | Xanh lá.
Která část rostliny je barevná a voní? | Bộ phận nào có màu và thơm? | květ | kořen; stonek | Hoa.
Co roste na jabloni? | Cây táo mọc gì? | jablka | hrušky; švestky | Táo.
Co roste na hrušni? | Cây lê mọc gì? | hrušky | jablka; třešně | Lê.
Co roste na třešni? | Cây anh đào mọc gì? | třešně | jablka; ořechy | Anh đào.
Co roste na švestce? | Cây mận mọc gì? | švestky | hrušky; kaštany | Mận.
Na kterém keři rostou maliny? | Mâm xôi mọc trên gì? | na maliníku | na smrku; na dubu | Bụi mâm xôi.
Na kterém keři roste rybíz? | Lý chua mọc trên gì? | na rybízu | na jabloni; na borovici | Bụi lý chua.
Kterou zeleninu dáváme do salátu? | Rau nào cho vào salad? | okurku | jahodu; švestku | Dưa chuột.
Rajče je… | Cà chua là… | zelenina | květina; strom | Rau quả (zelenina).
Jahoda je… | Dâu tây là… | ovoce | zelenina; strom | Trái cây.
Cibule je… | Hành tây là… | zelenina | ovoce; houba | Rau.
Švestka je… | Mận là… | ovoce | zelenina; obilí | Trái cây.
Co má růže na stonku? | Thân hoa hồng có gì? | trny | šišky; jehličí | Gai.
Co má smrk místo listů? | Cây vân sam có gì thay lá? | jehličí | květy; plody | Lá kim.
Kde rostou rostliny na zahradě? | Cây trong vườn mọc ở đâu? | v zemi | ve vzduchu; ve vodě v kbelíku | Trong đất.
Čím zaléváme květiny? | Tưới hoa bằng gì? | konví | hrncem na polévku; lžící | Bình tưới.
Co potřebují rostliny, aby nevyschly? | Cây cần gì để không héo? | vodu | písek; plast | Nước.
Která květina je žlutá a sleduje slunce? | Hoa vàng hướng theo mặt trời? | slunečnice | sněženka; fialka | Hướng dương.
Která květina kvete časně zjara bíle? | Hoa trắng nở đầu xuân? | sněženka | slunečnice; růže | Hoa tuyết điểm.
# medium
Který strom je jehličnatý? | Cây nào lá kim? | borovice | bříza; lípa | Thông (borovice).
Který strom je listnatý? | Cây nào lá rộng? | lípa | smrk; jedle | Đoạn (lípa).
Který jehličnatý strom shazuje na zimu jehličí? | Cây lá kim nào rụng lá mùa đông? | modřín | smrk; borovice | Thông rụng lá (modřín).
Na kterém stromě rostou šišky? | Quả thông mọc trên cây nào? | na smrku | na jabloni; na lípě | Vân sam.
Který strom je národním stromem Česka? | Cây quốc gia Séc là? | lípa | dub; smrk | Cây đoạn (lípa).
Co jsou bylinky? | Thảo mộc là gì? | rostliny na čaj a koření | stromy; houby | Cây dùng pha trà, gia vị.
Která bylinka voní a pije se jako čaj? | Thảo mộc nào pha trà thơm? | máta | tráva; bodlák | Bạc hà.
Která rostlina pálí, když se jí dotkneme? | Cây nào chạm vào bị rát? | kopřiva | pampeliška; sedmikráska | Cây tầm ma.
Která rostlina má malé bílé kvítky s žlutým středem na trávníku? | Hoa nhỏ trắng giữa vàng trên bãi cỏ? | sedmikráska | pampeliška; tulipán | Cúc dại.
Která květina má žluté květy a potom chmýří? | Hoa vàng rồi thành bông bay? | pampeliška | sedmikráska; růže | Bồ công anh.
Co je ovocný sad? | Vườn cây ăn quả là gì? | místo, kde rostou ovocné stromy | les se smrky; louka | Vườn trồng cây ăn quả.
Kde roste hodně stromů pohromadě? | Nhiều cây mọc cùng nhau gọi là? | v lese | na louce; na poli | Rừng.
Co roste na poli? | Trên cánh đồng trồng gì? | obilí, brambory, řepka | smrky; houby | Ngũ cốc, khoai, cải dầu.
Z čeho se peče chléb? | Bánh mì làm từ gì? | z mouky z obilí | z brambor; z jablek | Bột ngũ cốc.
Která rostlina kvete na poli žlutě na jaře? | Cây nào nở vàng trên đồng mùa xuân? | řepka | pšenice; brambory | Cải dầu.
Co je ořech? | Hạt óc chó là gì? | plod stromu se skořápkou | zelenina; houba | Quả có vỏ cứng.
Na kterém stromě rostou vlašské ořechy? | Óc chó mọc trên cây nào? | na ořešáku | na smrku; na bříze | Cây óc chó.
Na kterém stromě rostou lískové oříšky? | Hạt phỉ mọc trên cây nào? | na lísce | na dubu; na lípě | Cây phỉ (líska).
Které ovoce roste v zemi? | Quả nào mọc gần đất? | jahody | jablka; třešně | Dâu tây (cây thấp).
Co děláme se semínky? | Hạt giống để làm gì? | zasejeme je | vyhodíme je; nic | Gieo trồng.
Jak se jmenuje mladá rostlinka ze semínka? | Cây non từ hạt gọi là? | klíček | kmen; plod | Mầm (klíček).
Kterou zeleninu jíme jako list? | Rau nào ăn lá? | salát | mrkev; brambory | Xà lách.
# hard
Které části má rostlina? | Cây gồm những bộ phận nào? | kořen, stonek, list, květ, plod | jen kořen a list; křídla a nohy | 5 bộ phận.
Proč kořen roste dolů? | Vì sao rễ mọc xuống? | hledá vodu a drží rostlinu | utíká před sluncem; chce být tma | Tìm nước, giữ cây.
Co dělá list? | Lá làm gì? | vyrábí rostlině živiny ze světla | drží rostlinu v zemi; nese semena | Tạo chất dinh dưỡng.
Co dělá stonek? | Thân làm gì? | vede vodu a nese listy a květy | vyrábí semena; saje vodu ze země | Dẫn nước, mang lá hoa.
Proč mají květy barvy a vůni? | Vì sao hoa có màu và hương? | lákají hmyz k opylení | aby je lidé trhali; chrání se před deštěm | Thu hút côn trùng.
Kdo opyluje květy? | Ai thụ phấn cho hoa? | včely, čmeláci a motýli | ryby; krtci | Ong, bướm.
Co je plod? | Quả là gì? | část rostliny se semeny | kořen; list | Phần chứa hạt.
Jak poznáme stáří stromu? | Biết tuổi cây bằng cách nào? | podle letokruhů na pařezu | podle počtu listů; podle barvy | Vòng gỗ.
Kolik let žijí velké duby? | Cây sồi lớn sống bao lâu? | i stovky let | jen 1 rok; 10 dní | Hàng trăm năm.
Co je les smíšený? | Rừng hỗn giao là gì? | les s listnatými i jehličnatými stromy | jen smrky; jen keře | Có cả lá rộng và lá kim.
Proč stromy potřebujeme? | Vì sao cần cây xanh? | dávají kyslík, dřevo a stín | ničí vzduch; nepotřebujeme | Oxy, gỗ, bóng mát.
Proč nesmíme trhat chráněné rostliny? | Vì sao không hái cây được bảo vệ? | jsou vzácné a mohly by zmizet | jsou ošklivé; voní | Hiếm, có thể biến mất.
Která rostlina je jedovatá? | Cây nào độc? | konvalinka | jahodník; salát | Linh lan (độc).
Co je jmelí? | Tầm gửi là gì? | rostlina rostoucí na větvích stromů | druh houby; strom | Cây sống trên cành cây khác.
Z čeho se vyrábí papír? | Giấy làm từ gì? | ze dřeva | z plastu; z kamene | Gỗ.
Která zelenina roste pod zemí? | Rau nào mọc dưới đất? | brambory | rajčata; papriky | Khoai tây.
Co je obilí? | Ngũ cốc gồm? | pšenice, žito, ječmen, oves | jablka a hrušky; brambory | Lúa mì, lúa mạch...
Které obilí se používá na ovesné vločky? | Yến mạch cán làm từ? | oves | žito; rýže | Yến mạch.
Kde roste rýže? | Lúa gạo mọc ở đâu? | na zatopených polích v teplých krajích | v lese u nás; na poušti | Ruộng ngập nước nơi ấm.
`)

export const P2_BODY_2 = parseItems(`
# easy
Kolik nohou má člověk? | Người có mấy chân? | 2 | 4; 3 | Hai chân.
Čím kopeme do míče? | Đá bóng bằng gì? | nohou | rukou; hlavou vždy | Chân.
Čím tleskáme? | Vỗ tay bằng gì? | dlaněmi | koleny; lokty | Lòng bàn tay.
Jak se jmenuje vnitřní strana ruky? | Mặt trong bàn tay gọi là? | dlaň | pata; čelo | Lòng bàn tay (dlaň).
Jak se jmenuje zadní část chodidla? | Phần sau bàn chân gọi là? | pata | dlaň; brada | Gót chân (pata).
Co máme kolem očí, aby do nich nepadal prach? | Cái gì quanh mắt ngăn bụi? | řasy | vousy; nehty | Lông mi.
Kde máme rty? | Môi ở đâu? | na puse | na uších; na nose | Ở miệng.
Kde máme tváře? | Má ở đâu? | na obličeji vedle nosu | na zádech; na nohou | Hai bên mũi.
Čím se díváme na knížku? | Nhìn sách bằng gì? | očima | ušima; nosem | Mắt.
Co uslyšíme ušima? | Tai nghe được gì? | hudbu | barvu; vůni | Âm nhạc.
Co ucítíme nosem? | Mũi ngửi được gì? | vůni květin | barvu květin; zvuk | Mùi hương.
# medium
Který prst je nejtlustší? | Ngón nào to nhất? | palec | malíček; prostředníček | Ngón cái (palec).
Který prst je nejmenší? | Ngón nào nhỏ nhất? | malíček | palec; ukazováček | Ngón út.
Kterým prstem ukazujeme? | Chỉ bằng ngón nào? | ukazováčkem | malíčkem; palcem | Ngón trỏ.
Který prst je uprostřed? | Ngón ở giữa là? | prostředníček | prsteníček; palec | Ngón giữa.
Na který prst se nosí prsten? | Nhẫn đeo ngón nào? | prsteníček | palec; malíček | Ngón áp út.
Proč nosíme ve tmě světlo na kole – který smysl řidiče potřebuje? | Đèn xe đạp giúp giác quan nào của tài xế? | zrak | čich; chuť | Thị giác.
Který smysl nás varuje, že se něco pálí? | Giác quan nào báo có gì đang cháy? | čich | chuť; hmat | Khứu giác.
Co nám pomáhá udržet rovnováhu? | Cái gì giúp giữ thăng bằng? | vnitřní ucho | nos; vlasy | Tai trong.
Proč máme dvě oči? | Vì sao có hai mắt? | lépe odhadneme vzdálenost | abychom viděli dvakrát víc barev; kvůli kráse | Ước lượng khoảng cách.
Co nevidomým pomáhá číst? | Người mù đọc bằng gì? | Braillovo písmo – hmatem | velké písmo; sluchátka | Chữ nổi.
Co nevidomým pomáhá chodit? | Người mù đi lại nhờ gì? | bílá hůl nebo vodicí pes | brýle; kolo | Gậy trắng, chó dẫn đường.
# hard
Co je kostra? | Bộ xương là gì? | všechny kosti těla dohromady | jeden sval; kůže | Tất cả xương.
Která kost chrání mozek? | Xương nào bảo vệ não? | lebka | žebro; páteř | Hộp sọ.
Co spojuje kosti a umožňuje pohyb? | Cái gì nối xương để cử động? | klouby | nehty; vlasy | Khớp.
Co jsou šlachy? | Gân là gì? | pevné provazce, které spojují svaly s kostmi | cévy; nervy v oku | Nối cơ với xương.
Jaký sval pracuje bez přestání celý život? | Cơ nào làm việc suốt đời không nghỉ? | srdce | biceps; jazyk | Tim.
Kolikrát přibližně za minutu tluče srdce dítěte v klidu? | Tim trẻ đập khoảng bao nhiêu lần/phút khi nghỉ? | 80–100krát | 5krát; 500krát | 80–100 lần.
Co je tep? | Mạch là gì? | počet úderů srdce za minutu | počet nádechů za den; teplota | Nhịp tim mỗi phút.
Kde si nahmatáme tep? | Bắt mạch ở đâu? | na zápěstí nebo na krku | na nose; na koleni | Cổ tay, cổ.
Proč se nám po běhu zrychlí dech? | Vì sao chạy xong thở nhanh? | svaly potřebují víc kyslíku | plíce se zmenšily; je nám zima | Cơ cần thêm oxy.
`)

export const P2_PLANTS_2 = parseItems(`
# easy
Která květina má červené květy a trny? | Hoa đỏ có gai? | růže | tulipán; sedmikráska | Hoa hồng.
Která květina kvete na jaře v zahradách, má tvar kalichu? | Hoa hình chén nở mùa xuân? | tulipán | slunečnice; jiřina | Tulip.
Co roste na lese pod stromy a sbíráme to do košíku? | Dưới tán rừng hái gì cho vào giỏ? | houby | rybíz; brambory | Nấm.
Které lesní ovoce je modré? | Quả rừng màu xanh tím? | borůvky | jahody; maliny | Việt quất.
Které lesní ovoce je červené a malé? | Quả rừng nhỏ màu đỏ? | lesní jahody | borůvky; ořechy | Dâu rừng.
Kde roste tráva? | Cỏ mọc ở đâu? | na louce a trávníku | v moři; na střeše auta | Đồng cỏ.
Co se dá udělat ze dřeva? | Từ gỗ làm được gì? | stůl a židle | sklenice; plechovka | Bàn ghế.
Co se dělá z jablek? | Từ táo làm được gì? | mošt a kompot | chléb; sýr | Nước ép, mứt.
# medium
Kterou zeleninu krájíme a pláčeme u toho? | Thái rau gì hay chảy nước mắt? | cibuli | okurku; salát | Hành.
Která zelenina je oranžová a roste v zemi? | Rau màu cam mọc dưới đất? | mrkev | rajče; paprika | Cà rốt.
Která zelenina je velká a oranžová na podzim? | Quả to màu cam mùa thu? | dýně | okurka; ředkvička | Bí ngô.
Která zelenina je malá, červená a pálí? | Củ nhỏ đỏ hơi cay? | ředkvička | mrkev; brambora | Củ cải đỏ.
Co je hlávka? | „Hlávka“ là gì? | kulatý tvar zelí nebo salátu | kořen mrkve; plod jablka | Bắp (cải, xà lách).
Které stromy jsou ve městech často u silnic? | Cây hay trồng ven đường phố? | lípy a javory | banánovníky; palmy | Đoạn, phong.
Který strom má listy jako dlaň s pěti cípy? | Cây lá như bàn tay năm thùy? | javor | smrk; bříza | Cây phong.
Čí list je na kanadské vlajce? | Lá trên cờ Canada là lá cây gì? | javoru | dubu; lípy | Phong.
Které rostliny rostou ve vodě? | Cây nào mọc dưới nước? | leknín a rákos | smrk; brambory | Súng, sậy.
# hard
Proč se rostlina otáčí ke světlu? | Vì sao cây hướng về ánh sáng? | potřebuje světlo na výrobu živin | bojí se tmy; kvůli větru | Cần ánh sáng.
Co se stane s rostlinou bez vody? | Cây thiếu nước thì sao? | zvadne | víc kvete; zčervená | Héo.
Co se stane s rostlinou ve tmě? | Cây để trong tối thì sao? | zežloutne a slábne | zezelená víc; nic | Vàng úa, yếu.
Proč se na zimu sklízí ovoce? | Vì sao thu hoạch trái cây trước đông? | mráz by ho zničil | v zimě nechutná; kvůli ptákům | Sương giá làm hỏng.
Jak se jmenuje sběr hroznů? | Thu hoạch nho gọi là? | vinobraní | žně; senoseč | Vinobraní.
Jak se jmenuje sklizeň obilí? | Thu hoạch ngũ cốc gọi là? | žně | vinobraní; dožínky hned na jaře | Mùa gặt (žně).
Co je seno? | Cỏ khô là gì? | usušená tráva pro zvířata | čerstvá zelenina; sláma ze dřeva | Cỏ phơi khô.
Co je sláma? | Rơm là gì? | suchá stébla obilí po sklizni | sušená tráva; kůra stromu | Thân lúa khô.
`)
