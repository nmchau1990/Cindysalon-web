// Prvouka lớp 1 – câu bổ sung (mỗi bài ≥ 100 câu)
import { parseItems } from './parse'

export const P1_FAMILY = parseItems(`
# easy
Kdo je tvoje máma? | Máma là ai? | maminka | babička; teta | Máma = maminka (mẹ).
Kdo je tvůj táta? | Táta là ai? | tatínek | dědeček; strýc | Táta = tatínek (bố).
Kde stojí postel? | Giường đặt ở đâu? | v ložnici | v kuchyni; v koupelně | Phòng ngủ.
Kde je vana nebo sprcha? | Bồn tắm/vòi sen ở đâu? | v koupelně | v ložnici; v obýváku | Phòng tắm.
Kde je lednička? | Tủ lạnh ở đâu? | v kuchyni | v koupelně; na chodbě | Trong bếp.
Kde je sporák? | Bếp nấu ở đâu? | v kuchyni | v ložnici; v koupelně | Trong bếp.
Kde je gauč a televize? | Ghế sofa và TV ở đâu? | v obývacím pokoji | v koupelně; ve sklepě | Phòng khách.
Kde si zouváme boty, když přijdeme domů? | Về nhà cởi giày ở đâu? | v předsíni | v posteli; v kuchyni | Tiền sảnh (předsíň).
Kde je záchod? | Nhà vệ sinh ở đâu? | na toaletě | v kuchyni; v ložnici | Toaleta/záchod.
Kde parkuje auto? | Ô tô đỗ ở đâu? | v garáži | v ložnici; ve vaně | Ga-ra.
Čím si otevřeme dveře od bytu? | Mở cửa nhà bằng gì? | klíčem | lžící; tužkou | Chìa khóa (klíč).
Na čem spíme? | Mình ngủ trên gì? | na posteli | na stole; na sporáku | Giường.
Na čem sedíme u stolu? | Ngồi ở bàn bằng gì? | na židli | na posteli; na lednici | Ghế (židle).
Čím jíme polévku? | Ăn súp bằng gì? | lžící | nožem; vidličkou | Thìa (lžíce).
Čím krájíme chleba? | Cắt bánh mì bằng gì? | nožem | lžící; hřebenem | Dao (nůž).
Čím si češeme vlasy? | Chải tóc bằng gì? | hřebenem | vidličkou; kartáčkem na zuby | Lược (hřeben).
Čím si čistíme zuby? | Đánh răng bằng gì? | kartáčkem | hřebenem; lžící | Bàn chải (kartáček).
Čím se utíráme po koupání? | Lau người sau khi tắm bằng gì? | ručníkem | ubrusem; polštářem | Khăn tắm (ručník).
Do čeho dáváme špinavé prádlo? | Quần áo bẩn bỏ vào đâu? | do pračky nebo koše na prádlo | do ledničky; do trouby | Máy giặt/giỏ đồ bẩn.
Kde se uchovávají potraviny v chladu? | Thức ăn giữ lạnh ở đâu? | v ledničce | v pračce; ve skříni na šaty | Tủ lạnh.
Kam si dáváme oblečení? | Quần áo cất ở đâu? | do skříně | do ledničky; do vany | Tủ quần áo.
Kdo bydlí s tebou doma? | Ai sống cùng con? | moje rodina | cizí lidé; paní učitelka | Gia đình.
Jak se jmenuje dům, kde bydlí hodně rodin? | Nhà có nhiều gia đình ở gọi là? | panelák / bytový dům | chata; stan | Chung cư.
Kde bydlí jedna rodina se zahradou? | Nhà riêng một gia đình có vườn? | v rodinném domě | v paneláku; ve škole | Nhà riêng (rodinný dům).
Kdo je mladší než ty, je tvůj mladší… | Người nhỏ hơn con là em… | sourozenec | dědeček; rodič | Anh chị em (sourozenec).
Komu říkáme „babi“? | Gọi ai là „babi“? | babičce | tetě; sestře | Babi = bà.
Komu říkáme „dědo“? | Gọi ai là „dědo“? | dědečkovi | strýci; tátovi | Děda = ông.
Jak pozdravíme ráno rodiče? | Sáng chào bố mẹ thế nào? | Dobré ráno! | Dobrou noc!; Na shledanou! | Chào buổi sáng.
Co řekneme večer, než jdeme spát? | Tối trước khi ngủ nói gì? | Dobrou noc! | Dobré ráno!; Dobrou chuť! | Chúc ngủ ngon.
Co řekneme před jídlem? | Trước bữa ăn nói gì? | Dobrou chuť! | Dobrou noc!; Ahoj! | Chúc ngon miệng.
Co řekneme, když nám někdo něco dá? | Ai cho mình gì thì nói? | Děkuji. | Prosím tě, jdi.; Nic. | Cảm ơn.
# medium
Kde nejčastěji pereme prádlo? | Giặt quần áo thường ở đâu? | v pračce | v myčce; v troubě | Máy giặt.
Kde myjeme nádobí, když nemáme myčku? | Không có máy rửa bát thì rửa bát ở đâu? | ve dřezu | ve vaně; v pračce | Bồn rửa (dřez).
Ve které místnosti je trouba? | Lò nướng ở phòng nào? | v kuchyni | v koupelně; v předsíni | Trong bếp.
Kde se v domě skladují brambory a staré věci? | Khoai tây, đồ cũ cất ở đâu? | ve sklepě | v ložnici; na balkoně | Tầng hầm (sklep).
Kde je místnost pod střechou? | Phòng dưới mái nhà gọi là? | půda | sklep; garáž | Gác mái (půda).
Jak pomáháš při vaření? | Giúp nấu ăn thế nào? | umyju zeleninu | hraju si s nožem; rozliju mléko | Rửa rau.
Jak pomáháš po jídle? | Sau bữa ăn con giúp gì? | odnesu talíř | odejdu od stolu; schovám se | Mang đĩa đi.
Proč pomáháme doma? | Vì sao giúp việc nhà? | protože jsme rodina a máme se rádi | protože musíme; jen za peníze | Cả nhà cùng làm.
Kdo se stará o domácí zvíře? | Ai chăm thú nuôi? | celá rodina, i děti | nikdo; jen soused | Cả nhà, cả trẻ em.
Co potřebuje pes každý den? | Chó cần gì mỗi ngày? | jídlo, vodu a procházku | jen hračku; nic | Ăn, uống, đi dạo.
Co děláme, když je někdo z rodiny nemocný? | Người nhà ốm thì làm gì? | pomáháme mu a jsme potichu | křičíme; pouštíme hlasitou hudbu | Giúp đỡ, giữ yên lặng.
Co slavíme jednou za rok v den, kdy ses narodil(a)? | Ngày con sinh ra mỗi năm kỷ niệm gì? | narozeniny | Vánoce; Velikonoce | Sinh nhật.
Co slaví člověk v den svého jména? | Ngày trùng tên trong lịch gọi là? | svátek | narozeniny; prázdniny | Svátek (ngày tên).
Kde najdeš, kdo má dnes svátek? | Xem hôm nay ai có svátek ở đâu? | v kalendáři | v lednici; v aktovce | Trong lịch.
Jsi pro babičku její… | Con là gì của bà? | vnouče | teta; strýc | Cháu (vnouče).
Syn je pro rodiče… | Con trai đối với bố mẹ là… | jejich dítě | jejich dědeček; jejich soused | Con của họ.
Maminka maminky a maminka tatínka jsou… | Mẹ của mẹ và mẹ của bố đều là… | babičky | tety; sestřenice | Cả hai là bà.
Tatínkův bratr a maminčin bratr jsou… | Anh em trai của bố và của mẹ đều là… | strýcové | dědečkové; bratranci | Đều là chú/bác/cậu.
Jak oslovíme tetu? | Gọi dì/cô thế nào? | teto | tetou; teta je | Cách gọi: teto!
Co si přineseme, když jdeme na návštěvu? | Đi thăm nhà ai mang gì? | malý dárek nebo květinu | odpadky; nic a křičíme | Quà nhỏ, hoa.
Kdy si dáváme dárky pod stromeček? | Khi nào để quà dưới cây thông? | na Vánoce | na Velikonoce; v létě | Giáng sinh.
Co dělá rodina o víkendu spolu? | Cuối tuần cả nhà làm gì? | jde na výlet nebo si hraje | každý je sám; nikdo nic | Đi chơi, chơi cùng.
Co je byt? | Căn hộ (byt) là gì? | bydlení v domě s více rodinami | auto; zahrada | Nhà trong chung cư.
Kde u domu pěstujeme zeleninu a květiny? | Trồng rau, hoa ở đâu cạnh nhà? | na zahradě | ve sklepě; v garáži | Vườn.
Kde u bytu můžeme stát venku? | Đứng ngoài trời ở căn hộ chỗ nào? | na balkoně | ve sklepě; ve skříni | Ban công.
Čím svítíme v pokoji? | Chiếu sáng phòng bằng gì? | lampou nebo lustrem | hrncem; ručníkem | Đèn.
Na co si v kuchyni dáváme jídlo? | Thức ăn bày ra gì? | na talíř | do vany; na polštář | Đĩa (talíř).
Z čeho pijeme čaj? | Uống trà bằng gì? | z hrnku | z talíře; z hrnce na polévku | Cốc (hrnek).
V čem vaříme polévku? | Nấu súp bằng gì? | v hrnci | v hrnku; ve skleničce | Nồi (hrnec).
Na čem leží hlava, když spíme? | Đầu kê lên gì khi ngủ? | na polštáři | na ručníku; na talíři | Gối (polštář).
Čím se přikrýváme v posteli? | Đắp gì khi ngủ? | peřinou nebo dekou | ubrusem; kobercem | Chăn.
Co leží na podlaze v obýváku? | Cái gì trải trên sàn phòng khách? | koberec | peřina; ubrus | Thảm (koberec).
# hard
Sestra tvého tatínka je tvoje… | Chị/em gái của bố là… | teta | babička; sestřenice | Cô (teta).
Syn tvé tety je tvůj… | Con trai của cô/dì là… | bratranec | bratr; synovec | Anh/em họ (bratranec).
Dcera tvého strýce je tvoje… | Con gái của chú/bác là… | sestřenice | sestra; teta | Chị/em họ (sestřenice).
Tatínek tvé maminky je tvůj… | Bố của mẹ là… | dědeček | strýc; tatínek | Ông ngoại (dědeček).
Babička a dědeček jsou rodiče tvých… | Ông bà là bố mẹ của… | rodičů | sourozenců; bratranců | Của bố mẹ con.
Tvoje maminka je pro babičku… | Mẹ con đối với bà là… | dcera | sestra; teta | Con gái.
Tvůj tatínek je pro dědečka… | Bố con đối với ông là… | syn | bratr; vnuk | Con trai.
Kdo je pro tvou tetu synovec nebo neteř? | Đối với cô/dì, con là… | ty | tvoje babička; tvůj táta | Cháu (synovec/neteř).
Dvě děti narozené ve stejný den stejné mamince jsou… | Hai đứa trẻ cùng mẹ sinh cùng ngày là… | dvojčata | bratranci; sousedi | Sinh đôi (dvojčata).
Rodina, ve které žijí rodiče, děti i prarodiče, je… | Gia đình có bố mẹ, con và ông bà là… | vícegenerační rodina | malá rodina; žádná rodina | Gia đình nhiều thế hệ.
Proč si doma rozdělujeme práci? | Vì sao chia việc nhà? | aby to bylo spravedlivé a rychlejší | aby děti nic nedělaly; aby se nikdo nebavil | Công bằng, nhanh hơn.
Co uděláš, když zazvoní cizí člověk a jsi doma sám/sama? | Ở nhà một mình có người lạ bấm chuông thì làm gì? | neotevřu a zavolám rodičům | otevřu; pustím ho dál | Không mở, gọi bố mẹ.
Co uděláš, když ucítíš doma plyn? | Ngửi thấy mùi gas thì làm gì? | otevřu okno, odejdu a řeknu dospělému | zapálím sirku; rozsvítím | Mở cửa, ra ngoài, báo người lớn.
Proč nesaháme na rozpálený sporák? | Vì sao không sờ bếp đang nóng? | můžeme se spálit | ruka nám zezelená; nic se nestane | Bị bỏng.
Kdo v rodině vydělává peníze? | Ai trong nhà kiếm tiền? | dospělí, kteří chodí do práce | malé děti; domácí zvířata | Người lớn đi làm.
Co je adresa? | Địa chỉ là gì? | ulice, číslo domu a město, kde bydlíme | jméno psa; číslo autobusu | Đường, số nhà, thành phố.
Proč je dobré znát svou adresu? | Vì sao cần biết địa chỉ nhà? | abychom se uměli vrátit nebo přivolat pomoc | aby nás nikdo nenašel; není to důležité | Để về nhà, gọi giúp đỡ.
Co je příjmení? | Họ (příjmení) là gì? | rodinné jméno, např. Novák | křestní jméno; přezdívka | Tên họ gia đình.
Jak se jmenuje žena, když se pan Novák ožení? | Vợ ông Novák thường mang họ gì? | Nováková | Novák; Nováček | Họ nữ thêm -ová.
`)

export const P1_SCHOOL = parseItems(`
# easy
Kam chodíme se učit? | Mình đi học ở đâu? | do školy | do obchodu; do kina | Trường học.
Kdo chodí do školy, aby se učil? | Ai đến trường để học? | žáci | hasiči; kuchaři | Học sinh (žáci).
V jaké místnosti se učíme? | Học trong phòng nào? | ve třídě | v kuchyni; v šatně | Lớp học (třída).
Kam ve třídě píše paní učitelka? | Cô giáo viết lên đâu? | na tabuli | na zem; na okno | Bảng.
Na čem sedí žák ve třídě? | Học sinh ngồi trên gì? | na židli v lavici | na tabuli; na stole učitelky | Ghế, bàn học.
Kdy začíná vyučování? | Giờ học bắt đầu lúc nào? | ráno | v noci; o půlnoci | Buổi sáng.
Co nám ohlásí začátek a konec hodiny? | Cái gì báo bắt đầu và hết giờ? | zvonění | siréna; pes | Chuông (zvonění).
Kolik minut má obvykle vyučovací hodina? | Một tiết học thường bao nhiêu phút? | 45 minut | 10 minut; 90 minut | 45 phút.
Co si dáme o přestávce? | Giờ ra chơi ăn gì? | svačinu | večeři; snídani v posteli | Bữa nhẹ (svačina).
Čím píšeme v 1. třídě nejčastěji? | Lớp 1 hay viết bằng gì? | tužkou | fixou na zeď; křídou na zem | Bút chì.
Čím ořezáváme tužku? | Gọt bút chì bằng gì? | ořezávátkem | nůžkami; gumou | Gọt bút chì (ořezávátko).
Čím lepíme papír? | Dán giấy bằng gì? | lepidlem | gumou; pravítkem | Keo (lepidlo).
Do čeho kreslíme? | Mình vẽ vào đâu? | do skicáku | do penálu; do svačiny | Sổ vẽ (skicák).
Čím malujeme vodovkami? | Tô màu nước bằng gì? | štětcem | pravítkem; nůžkami | Cọ (štětec).
Co čteme ve škole? | Đọc gì ở trường? | slabikář a knížky | jídelní lístek; jízdní řád | Sách vần (slabikář).
Jak oslovíme učitelku? | Gọi cô giáo thế nào? | paní učitelko | učitelko!; hej ty | Paní učitelko.
Jak oslovíme učitele? | Gọi thầy giáo thế nào? | pane učiteli | učiteli!; hej | Pane učiteli.
Co řekneme ráno, když přijdeme do třídy? | Sáng vào lớp nói gì? | Dobré ráno! | Dobrou noc!; Nazdar, ty! | Chào buổi sáng.
Kdo ve škole uklízí? | Ai dọn dẹp trường? | paní uklízečka | ředitel; žáci v hodině | Cô lao công.
Kdo vaří obědy ve školní jídelně? | Ai nấu bữa trưa ở căng tin? | kuchařky | učitelky; žáci | Cô nấu bếp.
Kam jdeme po vyučování, když rodiče pracují? | Tan học bố mẹ còn đi làm thì đi đâu? | do družiny | domů sám přes park; do lesa | Lớp bán trú (družina).
Kdo je ve družině s dětmi? | Ai ở cùng trẻ trong družina? | paní vychovatelka | kuchařka; školník | Cô quản lý (vychovatelka).
Kdy máme v létě dlouhé volno? | Mùa hè nghỉ dài gọi là? | letní prázdniny | víkend; přestávka | Nghỉ hè.
Ve kterém měsíci začíná školní rok? | Năm học bắt đầu tháng nào? | v září | v lednu; v červenci | Tháng 9.
Co dostaneme v pololetí a na konci roku? | Giữa và cuối năm nhận gì? | vysvědčení | přezůvky; svačinu | Sổ điểm.
# medium
Jaká je v Česku nejlepší známka? | Điểm tốt nhất ở Séc là? | jednička | pětka; trojka | Điểm 1 là giỏi nhất.
Jaká je nejhorší známka? | Điểm kém nhất là? | pětka | jednička; dvojka | Điểm 5.
Kdo je spolužák? | Bạn cùng lớp là ai? | dítě, které chodí do stejné třídy | paní učitelka; soused z domu | Bạn học cùng lớp.
Co uděláme, když nevíme, co máme dělat? | Không biết làm gì thì sao? | zeptáme se paní učitelky | sedíme a pláčeme; odejdeme domů | Hỏi cô.
Jak se chováme ke spolužákům? | Cư xử với bạn thế nào? | kamarádsky a slušně | strkáme je; posmíváme se jim | Thân thiện, lễ phép.
Co uděláme, když nás někdo ve škole bije nebo šikanuje? | Bị bắt nạt thì làm gì? | řekneme to učitelce a rodičům | mlčíme; bijeme ho taky | Báo cô và bố mẹ.
Co patří do aktovky? | Cái gì để trong cặp? | sešity, učebnice a penál | hračky na hřiště; talíř | Vở, sách, hộp bút.
Co si připravíme večer do školy? | Tối chuẩn bị gì cho đi học? | aktovku na další den | nic; jen hračky | Xếp cặp.
Kde si ve škole odkládáme bundu? | Để áo khoác ở đâu? | v šatně | ve třídě na zemi; v jídelně | Phòng thay đồ.
Kde ve škole najdeme hodně knížek? | Ở trường chỗ nào nhiều sách? | ve školní knihovně | v tělocvičně; v šatně | Thư viện.
Co děláme v tělocviku? | Giờ thể dục làm gì? | cvičíme a hrajeme hry | počítáme příklady; spíme | Tập thể dục.
Co si oblékneme na tělocvik? | Giờ thể dục mặc gì? | cvičební úbor a cvičky | kabát; holínky | Đồ thể thao.
Co děláme v hodině hudební výchovy? | Giờ âm nhạc làm gì? | zpíváme | počítáme; běháme | Hát.
Co děláme ve výtvarné výchově? | Giờ mỹ thuật làm gì? | kreslíme a malujeme | zpíváme; počítáme | Vẽ, tô màu.
Co se učíme v matematice? | Giờ toán học gì? | počítat | psát dopisy; zpívat | Học đếm, tính.
Co se učíme v hodině českého jazyka? | Giờ tiếng Séc học gì? | číst a psát | počítat; cvičit | Đọc và viết.
Jak se ve škole přihlásíme? | Giơ tay phát biểu thế nào? | zvedneme ruku | křičíme; stoupneme si na lavici | Giơ tay.
Proč nosíme ve škole přezůvky? | Vì sao đi dép trong trường? | aby byla škola čistá | protože je zima; kvůli módě | Để trường sạch.
Co dělá školník? | Bác bảo vệ/khuôn viên (školník) làm gì? | stará se o budovu školy | učí matematiku; vaří obědy | Trông coi tòa nhà.
Kdo je ředitel školy? | Hiệu trưởng là ai? | vedoucí celé školy | žák 1. třídy; kuchař | Người đứng đầu trường.
Kdy se ve škole hlásíme? | Khi nào giơ tay? | když chceme odpovědět nebo se zeptat | když se nudíme; když chceme jít domů hned | Muốn trả lời/hỏi.
Co je rozvrh hodin? | Thời khóa biểu là gì? | přehled, kdy máme které předměty | jídelní lístek; seznam spolužáků | Lịch các môn học.
Co je domácí úkol? | Bài tập về nhà là gì? | úloha, kterou uděláme doma | trest; hra na hřišti | Bài làm ở nhà.
# hard
Jak se jmenuje první kniha, ze které se učíme číst? | Sách đầu tiên học đọc tên là? | slabikář | atlas; čítanka pro 5. třídu | Slabikář.
Co je písanka? | Písanka là gì? | sešit na nácvik psaní | kniha pohádek; omalovánka | Vở tập viết.
Kolik je v 1. třídě obvykle vyučovacích hodin denně? | Lớp 1 thường mấy tiết một ngày? | 4 nebo 5 | 10; 1 | 4–5 tiết.
Co uděláme, když přijdeme do školy pozdě? | Đến muộn thì làm gì? | zaklepeme, omluvíme se a sedneme si | proběhneme třídou; neřekneme nic | Gõ cửa, xin lỗi.
Proč se ve třídě nemá křičet? | Vì sao không la hét trong lớp? | ruší to ostatní při učení | je to zakázané jen o přestávce; nic se neděje | Làm phiền người khác.
Co uděláme, když se zraníme o přestávce? | Bị thương giờ ra chơi thì làm gì? | řekneme to dozoru nebo učitelce | schováme se; jdeme sami domů | Báo giáo viên trực.
Kdo je třídní učitel(ka)? | Giáo viên chủ nhiệm là ai? | učitel, který má na starosti naši třídu | ředitel jiné školy; školník | Người phụ trách lớp.
Co je třídní schůzka? | Họp phụ huynh là gì? | setkání učitelů s rodiči | výlet třídy; přestávka | Gặp gỡ thầy cô và bố mẹ.
Kdy jdou do školy děti poprvé? | Trẻ vào lớp 1 khi nào? | obvykle v 6 letech | ve 2 letech; ve 12 letech | Khoảng 6 tuổi.
Jak se jmenuje přijímání dětí do 1. třídy? | Đăng ký vào lớp 1 gọi là? | zápis do 1. třídy | vysvědčení; přijímačky | Zápis.
Kde je napsáno, co se smí a nesmí ve škole? | Nội quy trường ghi ở đâu? | ve školním řádu | v pohádce; v jídelníčku | Nội quy (školní řád).
Proč je dobré mít v aktovce věci v pořádku? | Vì sao cặp nên gọn gàng? | rychle najdeme, co potřebujeme | aby byla těžší; nemá to smysl | Tìm đồ nhanh.
Jak se chováme ve školní jídelně? | Ở căng tin cư xử thế nào? | jíme potichu a uklidíme po sobě tác | házíme jídlem; běháme mezi stoly | Ăn trật tự, dọn khay.
Co dělá žák služba? | Học sinh trực nhật làm gì? | maže tabuli a pomáhá ve třídě | učí ostatní; vaří | Lau bảng, giúp lớp.
Co znamená „omluvenka“? | Giấy xin phép (omluvenka) là gì? | zpráva od rodičů, proč žák chyběl | známka; pozvánka | Bố mẹ viết lý do nghỉ học.
`)

export const P1_SCHOOL_2 = parseItems(`
# easy
Čím měříme a rýsujeme čáry? | Đo và kẻ đường thẳng bằng gì? | pravítkem | štětcem; lepidlem | Thước kẻ.
Kam si zapisujeme, co máme za úkol? | Ghi bài tập về nhà vào đâu? | do notýsku nebo žákovské knížky | na lavici; na ruku | Sổ liên lạc.
Co je žákovská knížka? | Sổ liên lạc là gì? | sešit, kam se píší známky a zprávy rodičům | kniha pohádek; slabikář | Ghi điểm và tin nhắn.
Čím se maže tabule? | Xóa bảng bằng gì? | houbou | gumou na tužku; pravítkem | Miếng bọt biển.
Čím se píše na tabuli? | Viết lên bảng bằng gì? | křídou nebo fixou | pastelkou; perem | Phấn hoặc bút dạ.
Kam ve třídě dáváme odpadky? | Rác trong lớp bỏ đâu? | do koše | pod lavici; z okna | Thùng rác.
Co děláme, když zazvoní na hodinu? | Chuông vào học thì làm gì? | sedneme si na místo | běžíme ven; jíme svačinu | Về chỗ ngồi.
Čím si krájíme papír na tvary? | Cắt giấy thành hình bằng gì? | nůžkami | pravítkem; lepidlem | Kéo.
# medium
Proč si před jídlem ve škole myjeme ruce? | Vì sao rửa tay trước khi ăn ở trường? | abychom neonemocněli | abychom měli mokré ruce; kvůli známce | Để không bị bệnh.
Jak se chováme, když mluví spolužák? | Bạn đang nói thì mình làm gì? | posloucháme ho | skáčeme mu do řeči; smějeme se | Lắng nghe.
Co uděláme, když spolužák zapomene pastelky? | Bạn quên bút màu thì làm gì? | půjčíme mu je | vysmějeme se mu; schováme své | Cho mượn.
Co uděláme, když něco najdeme ve třídě? | Nhặt được đồ trong lớp thì làm gì? | dáme to paní učitelce | necháme si to; vyhodíme to | Đưa cho cô.
Co je školní výlet? | Chuyến dã ngoại của trường là gì? | cesta třídy za poznáním | domácí úkol; zkouška | Lớp đi tham quan.
Kdy chodíme do školy? | Mình đi học những ngày nào? | od pondělí do pátku | v sobotu a v neděli; jen v neděli | Thứ Hai – thứ Sáu.
Jak dlouho trvá velká přestávka? | Giờ ra chơi dài thường bao lâu? | asi 15–20 minut | 2 hodiny; 1 minutu | Khoảng 15–20 phút.
Kdo chrání děti při cestě do školy u přechodu? | Ai giúp trẻ qua đường gần trường? | dopravní policista nebo „školní hlídka“ | kuchařka; ředitel jiné školy | Cảnh sát/người trực.
# hard
Co je čtenářský deník? | Nhật ký đọc sách là gì? | sešit, kam píšeme o přečtených knihách | seznam známek; kalendář | Ghi về sách đã đọc.
Jak se jmenují podzimní prázdniny kolem 28. října? | Kỳ nghỉ thu quanh 28/10 gọi là? | podzimní prázdniny | jarní prázdniny; letní prázdniny | Nghỉ thu.
Kdy jsou vánoční prázdniny? | Nghỉ Giáng sinh khi nào? | na konci prosince a začátku ledna | v červenci; v září | Cuối 12 – đầu 1.
Co je pololetí? | Học kỳ (pololetí) là gì? | polovina školního roku | jedna hodina; jeden týden | Nửa năm học.
Kdy končí školní rok? | Năm học kết thúc khi nào? | na konci června | v prosinci; v září | Cuối tháng 6.
Proč se ve škole učíme? | Vì sao mình đi học? | abychom věděli a uměli víc | protože se to musí jen; abychom se nudili | Để hiểu biết hơn.
Co je zvonek ve škole? | Chuông trường dùng để? | oznamuje začátek a konec hodiny | budí ráno doma; volá hasiče | Báo vào/ra tiết.
Co uděláš, když tě bolí břicho ve škole? | Đau bụng ở trường thì làm gì? | řeknu to paní učitelce | odejdu sám domů; nic | Báo cô.
`)

export const P1_SEASONS = parseItems(`
# easy
Které období je teď, když je venku sníh a mráz? | Có tuyết và băng giá là mùa nào? | zima | léto; jaro | Mùa đông.
Které období je nejteplejší? | Mùa nào nóng nhất? | léto | zima; podzim | Mùa hè.
Kdy rostou houby v lese nejčastěji? | Nấm mọc nhiều nhất mùa nào? | na podzim | v zimě; na jaře v březnu | Mùa thu.
Kdy jezdíme na sáňkách? | Mùa nào trượt xe trượt tuyết? | v zimě | v létě; na podzim | Mùa đông.
Kdy jezdíme k moři? | Mùa nào đi biển? | v létě | v zimě; na podzim | Mùa hè.
Kdy kvetou stromy? | Cây ra hoa mùa nào? | na jaře | v zimě; na podzim | Mùa xuân.
Kdy sbíráme kaštany? | Nhặt hạt dẻ mùa nào? | na podzim | na jaře; v létě | Mùa thu.
Kdy nosíme čepici, šálu a rukavice? | Đội mũ, quàng khăn, đeo găng khi nào? | v zimě | v létě; na jaře v květnu | Mùa đông.
Kdy nosíme kraťasy a tričko? | Mặc quần short, áo phông khi nào? | v létě | v zimě; na podzim v listopadu | Mùa hè.
Co padá na podzim ze stromů? | Mùa thu cái gì rơi từ cây? | listí | sníh; květy | Lá.
Jakou barvu má listí na podzim? | Lá mùa thu màu gì? | žlutou, oranžovou a hnědou | modrou; fialovou | Vàng, cam, nâu.
Co roste na jaře na stromech? | Mùa xuân trên cây mọc gì? | nové listy a květy | šišky ze sněhu; rampouchy | Lá non và hoa.
Co je rampouch? | Rampouch là gì? | visící kus ledu | květina; pták | Cột băng treo.
Kdy jíme zmrzlinu nejčastěji? | Ăn kem nhiều nhất mùa nào? | v létě | v zimě; na podzim | Mùa hè.
Kdy bývá venku mlha a plískanice? | Sương mù, mưa lạnh nhiều mùa nào? | na podzim | v létě; na jaře v květnu | Mùa thu.
Kolik měsíců má jedno roční období? | Một mùa có mấy tháng? | asi tři | jeden; šest | Khoảng 3 tháng.
Co děláme v zimě venku? | Mùa đông chơi gì ngoài trời? | bobujeme a bruslíme | koupeme se v rybníce; sbíráme jahody | Trượt tuyết, trượt băng.
Co děláme v létě u vody? | Mùa hè làm gì bên nước? | koupeme se | bruslíme; stavíme sněhuláka | Bơi lội.
# medium
Které období je po podzimu? | Sau mùa thu là mùa nào? | zima | jaro; léto | Thu → đông.
Které období je před létem? | Trước mùa hè là mùa nào? | jaro | podzim; zima | Xuân → hè.
Které období je před zimou? | Trước mùa đông là mùa nào? | podzim | jaro; léto | Thu → đông.
Ve kterém období je leden? | Tháng 1 thuộc mùa nào? | v zimě | v létě; na jaře | Mùa đông.
Ve kterém období je červenec? | Tháng 7 thuộc mùa nào? | v létě | v zimě; na podzim | Mùa hè.
Ve kterém období je říjen? | Tháng 10 thuộc mùa nào? | na podzim | na jaře; v létě | Mùa thu.
Ve kterém období je duben? | Tháng 4 thuộc mùa nào? | na jaře | na podzim; v zimě | Mùa xuân.
Kdy odlétají vlaštovky do teplých krajin? | Chim én bay về xứ ấm khi nào? | na podzim | na jaře; v létě v červnu | Mùa thu.
Kdy se ptáci vracejí a stavějí hnízda? | Chim về làm tổ khi nào? | na jaře | na podzim; v zimě | Mùa xuân.
Kdy se rodí mláďata zvířat nejčastěji? | Thú con sinh nhiều nhất mùa nào? | na jaře | na podzim; v zimě | Mùa xuân.
Kdy krmíme ptáčky v krmítku? | Cho chim ăn ở máng mùa nào? | v zimě | v létě; na jaře v květnu | Mùa đông.
Kdy sklízíme obilí na polích? | Gặt lúa mì khi nào? | v létě | v zimě; na jaře | Mùa hè.
Kdy pouštíme draky? | Thả diều mùa nào? | na podzim | v létě; v zimě | Mùa thu, nhiều gió.
Kdy slavíme Velikonoce? | Lễ Phục Sinh vào mùa nào? | na jaře | na podzim; v létě | Mùa xuân.
Kdy přichází Mikuláš? | Ông Mikuláš đến khi nào? | 5. prosince večer | v létě; na jaře | Tối 5/12.
Kdy jsou Vánoce? | Giáng sinh ngày nào? | 24.–26. prosince | 1. ledna; 31. října | 24–26/12.
Co je Silvestr? | Silvestr là ngày gì? | poslední den roku, 31. prosince | první den roku; Velikonoce | 31/12.
Kdy slavíme Nový rok? | Năm mới ngày nào? | 1. ledna | 31. prosince; 1. května | 1/1.
Kdy taje sníh? | Tuyết tan khi nào? | na jaře | na podzim; v létě v srpnu | Mùa xuân.
Co dělají medvědi v zimě? | Gấu làm gì mùa đông? | spí zimním spánkem | stavějí hnízda; odlétají | Ngủ đông.
Co si dělá veverka na zimu? | Sóc chuẩn bị gì cho mùa đông? | zásoby ořechů | hnízdo z ledu; nic | Trữ hạt.
Kdy jsou dny nejkratší? | Ngày ngắn nhất mùa nào? | v zimě | v létě; na jaře | Mùa đông.
# hard
Kdy začíná astronomické jaro? | Mùa xuân thiên văn bắt đầu khi nào? | kolem 20. března | 1. ledna; 1. září | Khoảng 20/3.
Kdy začíná astronomické léto? | Mùa hè thiên văn bắt đầu khi nào? | kolem 21. června | 1. května; 1. srpna | Khoảng 21/6.
Kdy začíná astronomický podzim? | Mùa thu thiên văn bắt đầu khi nào? | kolem 22. září | 1. října; 31. října | Khoảng 22/9.
Kdy začíná astronomická zima? | Mùa đông thiên văn bắt đầu khi nào? | kolem 21. prosince | 1. listopadu; 1. ledna | Khoảng 21/12.
Proč se střídají roční období? | Vì sao có bốn mùa? | Země obíhá kolem Slunce a je nakloněná | Slunce se zmenšuje; kvůli mrakům | Trái Đất nghiêng và quay quanh Mặt Trời.
Které zvíře spí zimním spánkem? | Con nào ngủ đông? | jezevec | srnka; vrabec | Lửng (jezevec).
Který pták u nás zůstává i v zimě? | Chim nào ở lại cả mùa đông? | sýkorka | vlaštovka; čáp | Chim sẻ ngô (sýkorka).
Který pták na zimu odlétá? | Chim nào bay đi mùa đông? | čáp | sýkorka; vrabec | Cò.
Co je slunovrat? | Hạ chí/đông chí là gì? | den nejdelší nebo nejkratší v roce | den bez slunce; první den školy | Ngày dài/ngắn nhất.
Co je jinovatka? | Sương muối là gì? | námraza z vodní páry na větvích | sníh na jaře; rosa v létě | Hơi nước đóng băng trên cành.
Kterou květinu najdeme jako první na jaře? | Hoa nào nở đầu tiên mùa xuân? | sněženku | slunečnici; růži | Hoa tuyết điểm (sněženka).
Co jsou „ledoví muži“? | „Ledoví muži“ là gì? | chladné dny v polovině května | sněhuláci; zimní sporty | Mấy ngày lạnh giữa tháng 5.
Kdy se v Česku stěhují hodiny na letní čas? | Đổi sang giờ mùa hè khi nào? | na konci března | na Vánoce; v srpnu | Cuối tháng 3.
Jaký svátek je 1. listopadu a 2. listopadu? | Ngày 1–2/11 là gì? | Dušičky – vzpomínka na zemřelé | Velikonoce; Den dětí | Ngày tưởng nhớ người đã khuất.
Kdy je Den dětí? | Ngày thiếu nhi khi nào? | 1. června | 1. září; 24. prosince | 1/6.
Kdy je Den matek? | Ngày của mẹ ở Séc khi nào? | druhou neděli v květnu | 8. března; 1. ledna | Chủ nhật thứ hai tháng 5.
Co je pranostika? | Pranostika là gì? | lidové rčení o počasí | druh mraku; předpověď v televizi | Câu tục ngữ về thời tiết.
`)

export const P1_SAFETY = parseItems(`
# easy
Na jakou barvu semaforu auta jedou? | Ô tô chạy khi đèn màu gì? | na zelenou | na červenou; na modrou | Xanh.
Co znamená oranžová na semaforu? | Đèn vàng/cam nghĩa là gì? | pozor, bude se měnit | jeď rychle; stůj navždy | Chú ý, sắp đổi đèn.
Co je přechod pro chodce? | Vạch qua đường là gì? | bílé pruhy přes silnici | parkoviště; chodník | Vạch trắng (zebra).
Kde si nesmíme hrát? | Không được chơi ở đâu? | na silnici | na hřišti; na zahradě | Trên đường.
Co si dáme na kolo, aby nás bylo vidět? | Gắn gì lên xe đạp để dễ thấy? | světla a odrazky | balonky; mašle | Đèn, phản quang.
Co dělá auto na silnici? | Ô tô chạy ở đâu? | jezdí po silnici | po chodníku; po trávě v parku | Trên đường.
Kdo řídí dopravu na křižovatce, když nefunguje semafor? | Đèn hỏng thì ai điều khiển giao thông? | policista | hasič; listonoš | Cảnh sát.
Co uděláme v autě hned, jak si sedneme? | Ngồi vào ô tô làm gì ngay? | zapneme si pás | otevřeme okno; stoupneme si | Thắt dây an toàn.
Kde smí dítě v autě sedět? | Trẻ ngồi đâu trong ô tô? | vzadu v dětské sedačce | vpředu na klíně; v kufru | Ghế sau, ghế trẻ em.
Co na sebe dáme při jízdě na kolečkových bruslích? | Đi giày patin mang gì? | přilbu a chrániče | sluchátka; nic | Mũ bảo hiểm, đồ bảo hộ.
Smí se vstoupit na přechod, když svítí červený panáček? | Đèn người đi bộ đỏ có được đi không? | ne | ano; jen když spěchám | Không.
Jakým číslem zavoláme záchranku? | Gọi cấp cứu số mấy? | 155 | 150; 158 | 155.
Jakým číslem zavoláme hasiče? | Gọi cứu hỏa số mấy? | 150 | 155; 158 | 150.
Jakým číslem zavoláme policii? | Gọi cảnh sát số mấy? | 158 | 150; 155 | 158.
Smíme si hrát se sirkami? | Có được nghịch diêm không? | ne | ano; jen v pokoji | Không.
Co uděláme, když se ztratíme v obchodě? | Bị lạc trong cửa hàng thì làm gì? | zůstaneme na místě a požádáme prodavače | odejdeme ven; schováme se | Đứng yên, nhờ nhân viên.
Smíš jít s cizím člověkem, který ti nabízí bonbon? | Người lạ cho kẹo rủ đi thì sao? | ne | ano; jen když je hodný | Không đi.
Kdo může pomoci, když se ztratíme? | Bị lạc ai giúp được? | policista nebo prodavač | jakýkoli cizí pán v autě; nikdo | Cảnh sát, nhân viên.
# medium
Na které straně chodníku chodíme? | Đi bên nào của vỉa hè? | co nejdál od silnice | u okraje silnice; uprostřed silnice | Xa lòng đường.
Proč se díváme vlevo, vpravo a znovu vlevo? | Vì sao nhìn trái, phải, rồi trái? | auto nejbližší k nám jede zleva | kvůli cvičení krku; je to hra | Xe gần nhất đến từ bên trái.
Kde je bezpečné přecházet, když není přechod? | Không có vạch thì qua đường ở đâu? | na přehledném místě, kde dobře vidíme | mezi zaparkovanými auty; v zatáčce | Chỗ nhìn rõ.
Proč nepřebíháme silnici? | Vì sao không chạy vụt qua đường? | řidič nemusí stihnout zastavit | je to pomalé; protože prší | Xe không kịp dừng.
Co uděláme, když přijíždí auto s modrým majákem a sirénou? | Xe có còi, đèn xanh đến thì làm gì? | uhneme a počkáme | běžíme za ním; zastavíme ho | Tránh đường, đợi.
Co nosíme za tmy, aby nás řidiči viděli? | Trời tối mặc gì để tài xế thấy? | reflexní vestu nebo pásky | černé oblečení; sluneční brýle | Áo/dây phản quang.
Kde smí jezdit dítě na koloběžce? | Trẻ đi xe trượt (koloběžka) ở đâu? | na chodníku pomalu nebo na hřišti | po silnici mezi auty; po dálnici | Vỉa hè, sân chơi.
Proč se nehrajeme u kolejí? | Vì sao không chơi gần đường ray? | vlak nemůže rychle zastavit | koleje jsou špinavé; je tam zima | Tàu không dừng kịp.
Co uděláme, když u silnice spadne hračka? | Đồ chơi rơi gần đường thì làm gì? | požádáme dospělého o pomoc | skočíme pro ni; kopneme ji dál | Nhờ người lớn.
Co uděláme, když nás v parku osloví cizí člověk? | Người lạ bắt chuyện ở công viên? | nejdeme s ním a řekneme to rodičům | jdeme s ním; dáme mu adresu | Không đi theo, báo bố mẹ.
Co neříkáme cizím lidem do telefonu? | Không nói gì với người lạ qua điện thoại? | adresu a že jsme doma sami | dobrý den; na shledanou | Địa chỉ, ở nhà một mình.
Co uděláme, když něco hoří? | Thấy cháy thì làm gì? | utečeme ven a zavoláme dospělého nebo 150 | schováme se pod postel; hasíme oheň vodou na elektřinu | Ra ngoài, gọi 150.
Co nesmíme strkat do zásuvky? | Không được nhét gì vào ổ điện? | žádné předměty | jen nabíječku; jen ruce | Không gì cả.
Proč nesaháme na léky bez dospělého? | Vì sao không tự lấy thuốc? | mohou nám ublížit | jsou drahé; jsou ošklivé | Có thể gây hại.
Co uděláme se psem, kterého neznáme? | Gặp chó lạ thì làm gì? | nesaháme na něj | hladíme ho; taháme ho za ocas | Không sờ.
Kde se smíme koupat? | Được bơi ở đâu? | jen tam, kde je to dovoleno a s dospělým | v řece sami; v neznámé vodě | Chỗ cho phép, có người lớn.
Na co dáváme pozor v zimě na rybníce? | Mùa đông ở ao cần chú ý gì? | led může prasknout | led je vždy pevný; nic | Băng có thể vỡ.
Na které číslo voláme, když nevíme, které tísňové číslo použít? | Không biết gọi số nào thì gọi? | 112 | 100; 123 | 112.
# hard
Co řekneme operátorovi, když voláme 155? | Gọi 155 nói gì? | co se stalo, kde jsme a své jméno | jen „pomoc“ a zavěsíme; vtip | Chuyện gì, ở đâu, tên.
Proč nezavěšujeme hned, když voláme záchranku? | Vì sao không cúp máy ngay khi gọi cấp cứu? | operátor se může ptát a radit | je to drahé; musíme poslouchat hudbu | Nghe hướng dẫn.
Smí se volat na tísňové linky z legrace? | Có được gọi số khẩn cấp để đùa không? | ne, blokujeme pomoc jiným | ano; jen o víkendu | Không.
Od kolika let smí dítě jet na kole po silnici bez dospělého? | Bao nhiêu tuổi được tự đạp xe trên đường? | od 10 let | od 6 let; od 3 let | 10 tuổi.
Do kolika let musí cyklista nosit přilbu? | Đến bao nhiêu tuổi đi xe đạp bắt buộc đội mũ? | do 18 let | do 6 let; do 10 let | Dưới 18 tuổi.
Co znamená dopravní značka s červeným kruhem a bílým pruhem uprostřed? | Biển tròn đỏ có vạch trắng giữa nghĩa là? | zákaz vjezdu | parkoviště; přechod | Cấm đi vào.
Jakou barvu mají výstražné značky (trojúhelník s červeným okrajem)? | Biển cảnh báo (tam giác viền đỏ)? | upozorňují na nebezpečí | povolují parkování; ukazují cestu do školy | Báo nguy hiểm.
Co znamená modrá kulatá značka s chodcem? | Biển tròn xanh có hình người đi bộ? | stezka pro chodce | zákaz chodců; parkoviště | Đường dành cho người đi bộ.
Co uděláme, když vidíme zraněného člověka? | Thấy người bị thương thì làm gì? | zavoláme dospělého nebo 155 | utečeme; vyfotíme ho | Gọi người lớn hoặc 155.
Co je evakuace? | Sơ tán là gì? | rychlé a spořádané opuštění budovy | hra na schovávanou; přestávka | Rời tòa nhà trật tự.
Jak odcházíme ze školy při požárním poplachu? | Khi báo cháy ở trường ra ngoài thế nào? | v klidu, za učitelem, bez věcí | běžíme pro aktovku; jedeme výtahem | Bình tĩnh, theo cô, không lấy đồ.
Proč při požáru nejezdíme výtahem? | Vì sao khi cháy không đi thang máy? | může se zastavit a uvěznit nás | je pomalý; je zakázaný jen dětem | Có thể kẹt.
Co uděláme, když je v místnosti kouř? | Phòng có khói thì làm gì? | jdeme nízko u země k východu | stoupneme si na židli; otevřeme skříň | Cúi thấp đi ra.
Co uděláme, když nás kousne klíště? | Bị bọ ve cắn thì làm gì? | řekneme dospělému, aby ho vytáhl | necháme ho tam; utrhneme ho zuby | Báo người lớn gỡ ra.
Co je bezpečné heslo? | Mật khẩu an toàn là gì? | tajné heslo, které neřekneme nikomu kromě rodičů | naše jméno; 1234 | Giữ bí mật.
Co uděláme, když nám na internetu někdo napíše něco ošklivého? | Bị nhắn tin xấu trên mạng thì làm gì? | řekneme to rodičům | odpovíme stejně; nic | Báo bố mẹ.
`)

export const P1_SEASONS_2 = parseItems(`
# easy
Kdy nosíme holínky a pláštěnku? | Đi ủng, mặc áo mưa khi nào? | když prší | když je horko a sucho; v noci | Khi trời mưa.
Kdy si mažeme pokožku opalovacím krémem? | Bôi kem chống nắng khi nào? | v létě na slunci | v zimě doma; v noci | Mùa hè ngoài nắng.
Kdy dozrávají třešně a jahody? | Anh đào, dâu chín khi nào? | na začátku léta | v zimě; na konci podzimu | Đầu mùa hè.
Kdy dozrávají jablka a hrušky? | Táo, lê chín khi nào? | na konci léta a na podzim | v zimě; na jaře | Cuối hè, mùa thu.
Kdy zdobíme vánoční stromeček? | Trang trí cây thông khi nào? | v zimě před Vánoci | v létě; na jaře | Trước Giáng sinh.
Kdy barvíme vajíčka? | Tô trứng khi nào? | na Velikonoce | na Vánoce; v létě | Lễ Phục Sinh.
Kdy jsou louky plné květin? | Đồng cỏ đầy hoa khi nào? | na jaře a v létě | v zimě; v listopadu | Xuân và hè.
Kdy hrabeme listí na zahradě? | Cào lá trong vườn khi nào? | na podzim | na jaře; v létě | Mùa thu.
Kdy odhazujeme sníh lopatou? | Xúc tuyết khi nào? | v zimě | v létě; na podzim v září | Mùa đông.
Kdy je venku dlouho světlo i večer? | Khi nào buổi tối vẫn còn sáng lâu? | v létě | v zimě; na podzim | Mùa hè.
Kdy je ráno ještě tma, když jdeme do školy? | Khi nào sáng đi học trời còn tối? | v zimě | v létě; v červnu | Mùa đông.
Co stavíme ze sněhu? | Làm gì từ tuyết? | sněhuláka | hrad z písku; draka | Người tuyết.
# medium
Které období začíná v prosinci? | Mùa nào bắt đầu tháng 12? | zima | jaro; léto | Mùa đông.
Které období začíná v březnu? | Mùa nào bắt đầu tháng 3? | jaro | podzim; léto | Mùa xuân.
Které období začíná v červnu? | Mùa nào bắt đầu tháng 6? | léto | zima; podzim | Mùa hè.
Které období začíná v září? | Mùa nào bắt đầu tháng 9? | podzim | jaro; zima | Mùa thu.
Ve kterém období je listopad? | Tháng 11 thuộc mùa nào? | na podzim | na jaře; v létě | Mùa thu.
Ve kterém období je únor? | Tháng 2 thuộc mùa nào? | v zimě | v létě; na podzim | Mùa đông.
Ve kterém období je květen? | Tháng 5 thuộc mùa nào? | na jaře | v zimě; na podzim | Mùa xuân.
Ve kterém období je srpen? | Tháng 8 thuộc mùa nào? | v létě | v zimě; na jaře | Mùa hè.
Co dělá zemědělec na jaře? | Mùa xuân nông dân làm gì? | seje a sází | sklízí brambory; odhrnuje sníh | Gieo trồng.
Co dělá zemědělec na podzim? | Mùa thu nông dân làm gì? | sklízí úrodu | seje; nic | Thu hoạch.
Které zvíře si na zimu mění barvu srsti na bílou? | Con nào đổi lông trắng mùa đông? | hranostaj | kráva; liška obecná | Chồn ermine (hranostaj).
Co dělají žáby v zimě? | Ếch làm gì mùa đông? | přezimují v bahně | zpívají na sněhu; odlétají | Ngủ đông dưới bùn.
# hard
Proč je v létě tepleji než v zimě? | Vì sao mùa hè nóng hơn mùa đông? | slunce je výš a svítí déle | Země je blíž Slunci; je méně mraků vždy | Mặt trời cao và chiếu lâu hơn.
Kdy je rovnodennost? | Xuân/thu phân là khi nào? | když je den stejně dlouhý jako noc | nejdelší den; nejkratší den | Ngày dài bằng đêm.
Co je vánice? | Vánice là gì? | silné sněžení s větrem | letní bouřka; mlha | Bão tuyết.
Co je jarní tání? | Mùa tan tuyết là gì? | tání sněhu, kdy stoupají řeky | sněžení v květnu; sucho | Tuyết tan, sông dâng.
Proč stromy na zimu shazují listí? | Vì sao cây rụng lá mùa đông? | šetří vodu a přečkají mráz | listy jsou staré od jara; chtějí spát | Tiết kiệm nước, chịu rét.
Kdy začíná letní čas a posunujeme hodiny dopředu? | Khi nào chỉnh đồng hồ nhanh lên (giờ mùa hè)? | v březnu | v říjnu; v lednu | Cuối tháng 3.
Kdy se vracíme k zimnímu času? | Khi nào trở về giờ mùa đông? | na konci října | v březnu; v červenci | Cuối tháng 10.
Kdy slavíme Den učitelů v Česku? | Ngày nhà giáo ở Séc là? | 28. března | 20. listopadu; 1. září | 28/3 (sinh nhật Komenský).
`)

export const P1_SAFETY_2 = parseItems(`
# easy
Kde je nejbezpečnější přejít silnici? | Qua đường chỗ nào an toàn nhất? | na přechodu se semaforem | mezi auty; v zatáčce | Vạch có đèn.
Co uděláme, než vstoupíme na přechod? | Trước khi bước xuống vạch làm gì? | zastavíme se a rozhlédneme | rozběhneme se; zavřeme oči | Dừng lại, nhìn.
Smíme při přecházení koukat do mobilu? | Qua đường có được nhìn điện thoại? | ne | ano; jen chvilku | Không.
Kde čekáme na autobus? | Chờ xe buýt ở đâu? | na zastávce | na silnici; za autobusem | Trạm xe buýt.
Jak vystupujeme z auta? | Xuống ô tô thế nào? | na straně u chodníku | na straně silnice; za jízdy | Phía vỉa hè.
Co uděláme, když na nás štěká pes? | Chó sủa mình thì làm gì? | zůstaneme v klidu a neutíkáme | křičíme a běžíme; hodíme po něm kámen | Bình tĩnh, không chạy.
Kde je bezpečné jezdit na sáňkách? | Trượt tuyết ở đâu an toàn? | na kopci daleko od silnice | na silnici; na zamrzlé řece | Đồi xa đường.
Co nosíme na hlavě při lyžování? | Trượt tuyết đội gì? | přilbu | kšiltovku; nic | Mũ bảo hiểm.
Kdo smí řídit auto? | Ai được lái ô tô? | dospělý s řidičským průkazem | dítě; kdokoli | Người lớn có bằng lái.
Kudy jezdí tramvaj? | Tàu điện chạy ở đâu? | po kolejích | po chodníku; v parku | Trên đường ray.
# medium
Proč nevybíháme zpoza zaparkovaného auta? | Vì sao không chạy ra từ sau ô tô đỗ? | řidič nás nevidí | auto je špinavé; je to pomalé | Tài xế không thấy.
Proč se v autobuse držíme? | Vì sao vịn tay trong xe buýt? | aby nás brzdění neshodilo | kvůli zábavě; abychom se nenudili | Không bị ngã khi phanh.
Co uděláme, když přijede vlak na přejezd a svítí červená? | Đèn đỏ ở chỗ chắn tàu thì làm gì? | počkáme, dokud nezhasne | rychle přeběhneme; podlezeme závoru | Đợi.
Co znamená blikající červené světlo na železničním přejezdu? | Đèn đỏ nhấp nháy ở chỗ chắn tàu nghĩa là? | stůj, jede vlak | jeď rychleji; přejezd je zavřený navždy | Dừng, tàu đang đến.
Proč nelezeme na stromy u elektrických drátů? | Vì sao không trèo cây gần dây điện? | hrozí úraz elektřinou | dráty jsou studené; stromy jsou nízké | Nguy cơ điện giật.
Co uděláme, když najdeme zbraň nebo náboj? | Tìm thấy vũ khí, đạn thì làm gì? | nesaháme a řekneme dospělému | vezmeme si to; hrajeme si s tím | Không chạm, báo người lớn.
Co uděláme, když najdeme injekční stříkačku? | Thấy kim tiêm thì làm gì? | nesaháme a řekneme dospělému | zvedneme ji; vyhodíme ji sami | Không chạm.
Co uděláme, když se v bouřce schováváme venku? | Giông bão ngoài trời thì trú đâu? | ne pod osamělým stromem | pod vysokým stromem; na kopci | Tránh cây đơn độc.
Proč nepijeme vodu z neznámých lahví? | Vì sao không uống từ chai lạ? | může v ní být jed nebo chemie | je teplá; je drahá | Có thể có chất độc.
Proč se nekoupeme sami bez dospělého? | Vì sao không bơi một mình? | můžeme se topit a nikdo nepomůže | voda je mokrá; je to nuda | Có thể đuối nước.
Co uděláme, když se nám v lese ztratí rodiče? | Lạc bố mẹ trong rừng thì làm gì? | zůstaneme na místě a voláme | běžíme hlouběji do lesa; schováme se | Đứng yên, gọi.
Kdy můžeme přejít silnici bez přechodu? | Khi nào được qua đường không có vạch? | když je přechod daleko a nic nejede | vždy; když spěcháme | Khi xa vạch và không có xe.
# hard
Proč je nebezpečné nosit sluchátka, když jdeme po silnici? | Vì sao đeo tai nghe khi đi đường nguy hiểm? | neslyšíme auta | sluchátka spadnou; vybije se baterie | Không nghe thấy xe.
Co je „mrtvý úhel“ u nákladního auta? | „Điểm mù“ của xe tải là gì? | místo, kam řidič nevidí | místo pro náklad; parkoviště | Chỗ tài xế không nhìn thấy.
Proč nesmíme zdržovat na přechodu? | Vì sao không đứng lâu trên vạch qua đường? | auta čekají a může se změnit světlo | je to zakázané jen dospělým; kvůli dešti | Đèn có thể đổi.
Co dělá chodec za tmy mimo obec? | Đi bộ ngoài làng lúc tối thì phải? | nosí reflexní prvky | nosí tmavé oblečení; jde uprostřed silnice | Mang phản quang (bắt buộc).
Jak dlouho trvá autu zabrzdit? | Ô tô cần bao lâu để phanh? | i při malé rychlosti několik metrů | zastaví hned; vůbec nemůže | Vài mét kể cả đi chậm.
Co uděláme při úrazu kamaráda, když jsme sami? | Bạn bị thương khi chỉ có hai đứa? | zavoláme 155 nebo dospělého | odejdeme; počkáme do večera | Gọi 155 hoặc người lớn.
Co je lékárnička? | Hộp sơ cứu là gì? | krabička s obvazy a náplastmi | krabička s bonbony; penál | Băng, gạc, băng dán.
Jak chladíme popáleninu? | Làm mát vết bỏng thế nào? | studenou tekoucí vodou | máslem; zubní pastou | Nước mát chảy.
Co uděláme, když teče krev z nosu? | Chảy máu cam thì làm gì? | předkloníme hlavu a stiskneme nos | zakloníme hlavu dozadu; skáčeme | Cúi đầu về trước, bóp mũi.
Proč neotvíráme dveře, když zvoní neznámý člověk? | Vì sao không mở cửa cho người lạ? | může to být zloděj | je to nezdvořilé; dveře jsou těžké | Có thể là kẻ xấu.
`)
