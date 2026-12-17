import { parseItems } from '../more/parse'

export default {
  'g1-shapes': parseItems(`
# easy
Jaký tvar má obvykle celá pizza? | Cả chiếc pizza thường có hình gì? | kruh | čtverec; trojúhelník | Pizza tròn, không có góc → hình tròn.
Který tvar nemá žádnou rovnou stranu? | Hình nào không có cạnh thẳng nào? | kruh | obdélník; trojúhelník | Hình tròn chỉ có đường cong.
# medium
Kolik kratších stran má obdélník? | Hình chữ nhật có mấy cạnh ngắn? | 2 | 1; 4 | Hình chữ nhật có 2 cạnh dài và 2 cạnh ngắn.
Dva stejné čtverce přiložíme těsně k sobě celou stranou. Jaký tvar vznikne? | Ghép sát hai hình vuông bằng nhau theo cả một cạnh. Ta được hình gì? | obdélník | kruh; trojúhelník | Hai hình vuông cạnh nhau tạo thành hình chữ nhật.
# hard
Ela má 12 dřívek. Na každou stranu dá jedno dřívko a každý trojúhelník stojí zvlášť. Kolik trojúhelníků postaví? | Ela có 12 que gỗ. Mỗi cạnh một que, các hình tam giác xếp riêng nhau. Bạn xếp được mấy hình tam giác? | 4 | 3; 6 | Mỗi hình cần 3 que: 3 + 3 + 3 + 3 = 12 → 4 hình.
`),
  'g1-days': parseItems(`
# easy
Který den je hned po středě? | Ngày nào ngay sau thứ Tư? | čtvrtek | úterý; pátek | středa (thứ Tư) → čtvrtek (thứ Năm).
Který den je mezi pátkem a nedělí? | Ngày nào nằm giữa thứ Sáu và Chủ nhật? | sobota | čtvrtek; pondělí | pátek, sobota, neděle.
# medium
Zítra bude středa. Jaký den je dnes? | Ngày mai là thứ Tư. Hôm nay là thứ mấy? | úterý | pondělí; čtvrtek | Trước thứ Tư là thứ Ba → úterý.
# hard
Včera bylo pondělí. Jaký den bude zítra? | Hôm qua là thứ Hai. Ngày mai là thứ mấy? | středa | úterý; čtvrtek | Hôm qua thứ Hai → hôm nay thứ Ba → ngày mai thứ Tư.
Dnes je středa. Za kolik dní bude sobota? | Hôm nay là thứ Tư. Còn mấy ngày nữa đến thứ Bảy? | 3 | 2; 4 | čtvrtek (1), pátek (2), sobota (3).
`),
  'cz2-abc': parseItems(`
# easy
Které písmeno je v abecedě hned před CH? | Chữ cái nào đứng ngay trước CH? | H | C; I | Bảng chữ cái Séc: G, H, CH, I → trước CH là H.
Které písmeno je v abecedě hned po V? | Chữ cái nào đứng ngay sau V? | W | X; U | Thứ tự là U, V, W, X → sau V là W.
# medium
Které slovo patří v abecedě mezi slova „jablko“ a „moře“: hora, koza, sova? | Từ nào đứng giữa „jablko“ và „moře“ theo thứ tự chữ cái: hora, koza, sova? | koza | hora; sova | J – K – M: koza đứng giữa. hora đứng trước jablko, sova đứng sau moře.
# hard
Které slovo je podle abecedy první: mrak, malina, motýl? | Từ nào đứng đầu theo thứ tự chữ cái: mrak, malina, motýl? | malina | motýl; mrak | Cùng chữ M nên so chữ thứ hai: A, O, R → malina.
Které slovo je podle abecedy poslední: pero, pila, park? | Từ nào đứng cuối theo thứ tự chữ cái: pero, pila, park? | pila | pero; park | Cùng chữ P nên so chữ thứ hai: A, E, I → pila đứng cuối.
`),
  'cz2-names': parseItems(`
# easy
Které slovo je jméno papouška? | Từ nào là tên của một chú vẹt? | Žofka | papoušek; ptáček | Žofka là tên riêng → viết hoa. papoušek (con vẹt), ptáček (chim nhỏ) là danh từ chung.
Které slovo je jméno planety? | Từ nào là tên một hành tinh? | Mars | planeta; hvězda | Mars là tên riêng → viết hoa.
# medium
Ve které větě je jméno hradu napsané správně? | Câu nào viết đúng tên lâu đài? | Byli jsme na Karlštejně. | Byli jsme na karlštejně.; byli jsme na Karlštejně. | Karlštejn là tên lâu đài → viết hoa, chữ đầu câu cũng viết hoa.
Kolik vlastních jmen je ve větě „Tomáš a Klára bydlí v Liberci.“? | Câu „Tomáš và Klára sống ở Liberec.“ có mấy tên riêng? | 3 | 2; 1 | Tomáš, Klára và Liberec là tên riêng.
# hard
Kolik slov musíme napsat s velkým písmenem? „náš soused karel jede do brna.“ | Phải viết hoa mấy từ? „bác hàng xóm karel đi brno.“ | 3 | 2; 4 | Náš (đầu câu), Karel (tên người), Brna (tên thành phố).
`),
  'cz3-pairs': parseItems(`
# easy
Doplň: čá_ (čápi) | Điền chữ cuối: čá_ (con cò) – thử: čápi | p | b; f | čápi nghe rõ P → čáp.
Doplň: závo_ (závody) | Điền chữ cuối: závo_ (cuộc đua) – thử: závody | d | t; ď | závody nghe rõ D → závod.
# medium
Doplň: jeřá_ (jeřábi) | Điền chữ cuối: jeřá_ (con sếu) – thử: jeřábi | b | p; v | jeřábi nghe rõ B → jeřáb.
# hard
Doplň: Na zahradě zraje červený rybí_. (rybízu) | Điền chữ cuối: Trong vườn quả lý chua đỏ (rybí_) đang chín. – thử: rybízu | z | s; ž | rybízu nghe rõ Z → rybíz.
`),
  'cz3-vyjm-b': parseItems(`
# easy
Doplň: b_da (chudoba) | Điền í hay ý: b_da (sự nghèo khổ) | í | ý; y | bída không thuộc nhóm từ được liệt kê sau B → í.
# medium
Doplň: Princ slíb_l princezně růži. | Điền i hay y: Hoàng tử đã hứa (slíb_l) tặng công chúa bông hồng. | i | y; ý | slíbit không họ hàng với từ nào được liệt kê sau B → i: slíbil.
# hard
Které slovo je příbuzné se slovem „být“: bič, bytost, biskup? | Từ nào họ hàng với „být“ (tồn tại): bič, bytost, biskup? | bytost | bič; biskup | bytost (sinh linh) bắt nguồn từ být → viết y.
`),
  'cz3-druhy': parseItems(`
# easy
Jaký slovní druh je „letadlo“? | „letadlo“ (máy bay) là từ loại gì? | podstatné jméno | sloveso; přídavné jméno | Chỉ đồ vật, trả lời câu hỏi co? → danh từ.
# medium
Které slovo ve větě „Naše sestra maluje obraz.“ je sloveso? | Trong câu „Chị chúng tớ vẽ tranh.“ từ nào là động từ? | maluje | sestra; obraz | maluje trả lời câu hỏi co dělá? → động từ.
# hard
Kolik přídavných jmen je ve větě „Malá holčička má nové červené boty.“? | Câu „Cô bé nhỏ có đôi giày đỏ mới.“ có mấy tính từ? | 3 | 2; 4 | malá, nové, červené là tính từ.
`),
  'v4-state': parseItems(`
# easy
Kde je na české vlajce modrý klín? | Hình nêm xanh nằm ở đâu trên quốc kỳ Séc? | u žerdi | na volném konci vlajky; v dolním pruhu | Hình nêm xanh bắt đầu từ phía cán cờ (žerď) và hướng vào giữa.
# medium
Který symbol na státním znaku patří Moravě? | Biểu tượng nào trên quốc huy là của vùng Morava? | červeno-stříbrně šachovaná orlice | stříbrný lev; černá orlice | Sư tử là của Čechy, đại bàng đen là của Slezsko.
Kdo napsal slova písně „Kde domov můj“? | Ai viết lời bài hát „Kde domov můj“? | Josef Kajetán Tyl | František Škroup; Bedřich Smetana | Tyl viết lời, František Škroup viết nhạc.
# hard
Který den slavíme Den české státnosti (svátek svatého Václava)? | Ngày Nhà nước Séc (lễ Thánh Václav) là ngày nào? | 28. září | 28. října; 17. listopadu | 28/9 là lễ Thánh Václav. 28/10 là ngày thành lập Tiệp Khắc.
`),
  'cz4-slovesa': parseItems(`
# easy
V jakém čase je sloveso „vařím“? | Động từ „vařím“ ở thì nào? | přítomný | minulý; budoucí | vařím = tôi đang nấu → thì hiện tại.
# medium
Které sloveso je ve 2. osobě čísla jednotného: nesu, neseš, nesou? | Động từ nào ở ngôi 2 số ít: nesu, neseš, nesou? | neseš | nesu; nesou | ty neseš – ngôi 2 số ít. já nesu là ngôi 1, oni nesou là ngôi 3 số nhiều.
# hard
Převeď do budoucího času větu „Eva kreslí dům.“ | Chuyển câu „Eva vẽ ngôi nhà.“ sang thì tương lai. | Eva bude kreslit dům. | Eva kreslila dům.; Eva by kreslila dům. | Tương lai: bude + nguyên mẫu. kreslila là quá khứ, by kreslila là câu giả định.
`),
  'v4-neighbors': parseItems(`
# easy
Ve kterém sousedním státě leží město Salcburk? | Thành phố Salzburg nằm ở nước láng giềng nào? | v Rakousku | v Polsku; na Slovensku | Salzburg là thành phố của Áo, quê hương của Mozart.
# medium
Na které řece leží Varšava? | Warszawa nằm bên sông nào? | na Visle | na Odře; na Labi | Sông Wisła (Visla) là sông dài nhất Ba Lan.
# hard
Které pohoří leží na hranici Česka a Slovenska? | Dãy núi nào nằm trên biên giới Séc và Slovakia? | Bílé Karpaty | Šumava; Krušné hory | Šumava và Krušné hory ở phía biên giới với Đức.
`),
  'v5-hist2': parseItems(`
# easy
Které dva národy vytvořily v roce 1918 společný stát Československo? | Hai dân tộc nào lập nên nhà nước chung Tiệp Khắc năm 1918? | Češi a Slováci | Češi a Poláci; Slováci a Maďaři | Tên nước ghép từ tên hai dân tộc Séc và Slovakia.
# medium
Kterou obec vypálili nacisté 10. června 1942? | Phát xít đã đốt làng nào ngày 10/6/1942? | Lidice | Hodslavice; Husinec | Làng Lidice bị hủy diệt để trả thù vụ ám sát Heydrich.
Kdo byl druhým prezidentem Československa? | Ai là tổng thống thứ hai của Tiệp Khắc? | Edvard Beneš | Klement Gottwald; Václav Havel | Beneš kế nhiệm T. G. Masaryk năm 1935.
# hard
Na koho spáchali českoslovenští parašutisté v roce 1942 v Praze atentát? | Lính dù Tiệp Khắc ám sát ai ở Praha năm 1942? | na Reinharda Heydricha | na Adolfa Hitlera; na Emila Háchu | Gabčík và Kubiš thực hiện vụ ám sát Heydrich (Operace Anthropoid).
`),
  'en5-grammar': parseItems(`
# easy
Doplň: My shoes ___ new. | Điền: My shoes ___ new. (Giày của tớ mới.) | are | is; am | shoes là số nhiều → are.
# medium
Doplň: Tom and Ben ___ got a new computer. | Điền: Tom and Ben ___ got a new computer. (Tom và Ben có máy tính mới.) | have | has; are | Tom and Ben = they → have got.
# hard
Doplň: Is your brother tall? No, he ___. | Điền: Is your brother tall? No, he ___. (Anh cậu có cao không? Không.) | isn't | hasn't; aren't | Câu hỏi bắt đầu bằng Is → trả lời No, he isn't.
`),
  'v5-map': parseItems(`
# easy
Kde je na mapě obvykle západ? | Trên bản đồ, hướng tây thường ở đâu? | vlevo | vpravo; dole | Bắc ở trên, nam ở dưới, tây bên trái, đông bên phải.
# medium
Na mapě 1 : 100 000 měří cesta 7 cm. Kolik kilometrů měří ve skutečnosti? | Trên bản đồ 1 : 100 000 con đường dài 7 cm. Thực tế dài bao nhiêu km? | 7 km | 70 km; 0,7 km | 1 cm = 100 000 cm = 1 km → 7 cm = 7 km.
# hard
Jaké měřítko má mapa, na které 2 cm znamenají ve skutečnosti 1 km? | Bản đồ có 2 cm ứng với 1 km ngoài thực tế thì tỉ lệ là bao nhiêu? | 1 : 50 000 | 1 : 100 000; 1 : 20 000 | 1 km = 100 000 cm, 100 000 : 2 = 50 000 → 1 : 50 000.
`),
  'z6-sfery': parseItems(`
# easy
Který plyn tvoří největší část vzduchu? | Khí nào chiếm phần lớn nhất trong không khí? | dusík | kyslík; oxid uhličitý | Nitơ khoảng 78 %, oxy khoảng 21 %.
Vodní obal Země je… | Lớp nước của Trái Đất là… | hydrosféra | atmosféra; litosféra | hydro- = nước. Atmosféra là lớp khí, litosféra là lớp vỏ đá.
Podnebný pás kolem rovníku je… | Đới khí hậu quanh xích đạo là… | tropický | mírný; polární | Vùng xích đạo nóng quanh năm → đới nhiệt đới.
# medium
Spodní vrstva atmosféry, ve které vzniká počasí, je… | Tầng thấp nhất của khí quyển, nơi hình thành thời tiết, là… | troposféra | stratosféra; termosféra | Mây, mưa, gió chủ yếu hình thành ở tầng đối lưu.
Před škodlivým ultrafialovým zářením nás chrání hlavně… | Lớp nào chủ yếu bảo vệ ta khỏi tia cực tím có hại? | ozonová vrstva | zemská kůra; vrstva smogu | Tầng ozon nằm trong tầng bình lưu và hấp thụ phần lớn tia UV.
Teplota vzduchu v troposféře s rostoucí nadmořskou výškou obvykle… | Trong tầng đối lưu, càng lên cao nhiệt độ không khí thường… | klesá | stoupá; zůstává stejná | Trung bình giảm khoảng 6,5 °C mỗi km nên trên núi lạnh hơn.
Druhý největší oceán je… | Đại dương lớn thứ hai là… | Atlantský oceán | Indický oceán; Severní ledový oceán | Thái Bình Dương lớn nhất, sau đó là Đại Tây Dương.
# hard
Příliv a odliv způsobuje hlavně… | Thủy triều chủ yếu do đâu gây ra? | přitažlivost Měsíce | zemětřesení pod mořem; střídání ročních období | Lực hấp dẫn của Mặt Trăng (và một phần Mặt Trời) làm nước biển dâng và rút.
Tlak vzduchu měříme… | Áp suất không khí đo bằng… | barometrem | vlhkoměrem; anemometrem | Vlhkoměr đo độ ẩm, anemometr đo tốc độ gió.
Teplý mořský proud, který přináší teplo k břehům západní Evropy, je… | Dòng biển nóng mang hơi ấm đến bờ Tây Âu là… | Golfský proud | Labradorský proud; Humboldtův proud | Dòng Gulf Stream chảy từ vịnh Mexico. Labradorský và Humboldtův là dòng biển lạnh.
`),
  'o7-prava': parseItems(`
# easy
Ubližování přes internet nebo mobil se nazývá… | Bắt nạt qua internet hoặc điện thoại gọi là… | kyberšikana | tolerance; solidarita | Kyberšikana = bắt nạt trên mạng.
Skupina lidí, která se jazykem nebo kulturou liší od většiny obyvatel státu, je… | Nhóm người có ngôn ngữ hoặc văn hóa khác với đa số dân trong nước là… | národnostní menšina | politická strana; státní úřad | Ví dụ: người Việt là một dân tộc thiểu số ở Séc.
Co je správné udělat, když vidíš šikanu spolužáka? | Nên làm gì khi thấy bạn cùng lớp bị bắt nạt? | říct to dospělému, kterému důvěřuji | natočit video a poslat ho ostatním; dělat, že nic nevidím | Báo cho thầy cô hoặc bố mẹ không phải là mách lẻo mà là giúp bạn.
# medium
Ve kterém roce přijala OSN Všeobecnou deklaraci lidských práv? | Liên Hợp Quốc thông qua Tuyên ngôn Quốc tế Nhân quyền năm nào? | 1948 | 1918; 1968 | Ngày 10/12/1948, sau Thế chiến 2.
Zjednodušená představa, že všichni lidé z jedné skupiny jsou stejní, je… | Suy nghĩ đơn giản hóa rằng mọi người trong một nhóm đều giống nhau là… | stereotyp | tolerance; demokracie | Stereotyp = định kiến rập khuôn, dễ dẫn đến phân biệt đối xử.
Názor, že lidé jedné „rasy“ jsou lepší než ostatní, je… | Quan điểm cho rằng người thuộc một „chủng tộc“ tốt hơn người khác là… | rasismus | humanismus; pacifismus | Rasismus = phân biệt chủng tộc, trái với nhân quyền.
Kdo v Česku pomáhá lidem, když s nimi úřad jedná nesprávně? | Ở Séc ai giúp người dân khi cơ quan nhà nước đối xử không đúng? | veřejný ochránce práv (ombudsman) | guvernér České národní banky; předseda Senátu | Ombudsman xem xét khiếu nại về cơ quan nhà nước.
# hard
Ve kterém městě sídlí český veřejný ochránce práv (ombudsman)? | Ombudsman của Séc có trụ sở ở thành phố nào? | v Brně | v Praze; v Ostravě | Brno cũng là nơi đặt Tòa án Hiến pháp.
Evropský soud pro lidská práva sídlí ve městě… | Tòa án Nhân quyền châu Âu đặt tại thành phố… | Štrasburk | Lucemburk; Ženeva | Štrasburk (Pháp). Ở Lucemburk là Tòa án Công lý của EU.
Ve kterém roce přijala OSN Úmluvu o právech dítěte? | Liên Hợp Quốc thông qua Công ước về Quyền trẻ em năm nào? | 1989 | 1948; 2004 | Ngày 20/11/1989. Năm 1948 là Tuyên ngôn Quốc tế Nhân quyền.
`),
  'de8-verben': parseItems(`
# easy
Ich ___ in Prag. (wohnen) | Tôi sống ở Praha. | wohne | wohnst; wohnt | ich → đuôi -e: wohne.
Meine Schwester ___ gern Tee. (trinken) | Chị tôi thích uống trà. | trinkt | trinke; trinkst | meine Schwester = sie (ngôi 3 số ít) → đuôi -t: trinkt.
Wir ___ ins Kino. (gehen) | Chúng tôi đi xem phim. | gehen | geht; gehe | wir → đuôi -en: gehen.
# medium
Du ___ sehr viel. (arbeiten) | Bạn làm việc rất nhiều. | arbeitest | arbeitst; arbeitet | Gốc tận cùng bằng t nên thêm e: du arbeitest.
Meine Eltern ___ in Brünn. (arbeiten) | Bố mẹ tôi làm việc ở Brno. | arbeiten | arbeitet; arbeitest | meine Eltern = sie (số nhiều) → đuôi -en: arbeiten.
Wann ___ der Film? (beginnen) | Khi nào phim bắt đầu? | beginnt | beginnen; beginnst | der Film = er → đuôi -t: beginnt.
Er ___ ein Buch. (lesen) | Anh ấy đọc một quyển sách. | liest | lest; lese | lesen đổi e → ie: er liest.
# hard
Anna ___ gut Deutsch. (sprechen) | Anna nói tiếng Đức giỏi. | spricht | sprecht; sprichst | sprechen đổi e → i: sie spricht.
Mein Bruder ___ am Sonntag lange. (schlafen) | Chủ nhật anh tôi ngủ lâu. | schläft | schlaft; schläfst | schlafen đổi a → ä: er schläft.
Am Samstag ___ wir unsere Oma. (besuchen) | Thứ Bảy chúng tôi thăm bà. | besuchen | besucht; besuche | Động từ đứng thứ 2, chủ ngữ là wir → besuchen.
`),
  'pp9-rocks': parseItems(`
# easy
Čedič je hornina… | Đá bazan (čedič) là loại đá… | vyvřelá | usazená; přeměněná | Bazan hình thành khi dung nham nguội và đông đặc.
Sklo se vyrábí hlavně z písku, který obsahuje nerost… | Thủy tinh được làm chủ yếu từ cát chứa khoáng vật… | křemen | halit; mastek | Cát thủy tinh gồm chủ yếu là thạch anh (křemen, SiO₂).
Horniny jsou složené hlavně z… | Đá được cấu tạo chủ yếu từ… | nerostů | kovů; kapek vody | Đá (hornina) là hỗn hợp của một hay nhiều khoáng vật (nerost).
# medium
Rula je hornina… | Đá gneiss (rula) là loại đá… | přeměněná | vyvřelá; usazená | Rula hình thành khi đá khác chịu áp suất và nhiệt độ cao.
Jakou tvrdost má křemen v Mohsově stupnici? | Thạch anh có độ cứng mấy trên thang Mohs? | 7 | 3; 10 | Křemen 7, kalcit 3, diamant 10.
Který nerost šumí po pokapání zředěnou kyselinou chlorovodíkovou? | Khoáng vật nào sủi bọt khi nhỏ axit clohiđric loãng? | kalcit | křemen; mastek | Kalcit (CaCO₃) phản ứng với axit và giải phóng khí CO₂.
Fialová odrůda křemene je… | Loại thạch anh màu tím là… | ametyst | růženín; záhněda | Růženín màu hồng, záhněda màu nâu khói.
# hard
Žula se skládá hlavně z… | Đá granit gồm chủ yếu là… | křemene, živce a slídy | kalcitu, halitu a sádrovce; tuhy, mastku a diamantu | Granit gồm thạch anh, fenspat và mica.
Vyvřelá hornina, která utuhla hluboko pod zemským povrchem, je… | Đá magma đông đặc sâu dưới mặt đất là… | hlubinná | výlevná; usazená | Hlubinná: žula. Výlevná (đông đặc trên mặt đất): čedič.
Diamant i tuha jsou tvořeny stejným prvkem. Kterým? | Kim cương và than chì đều cấu tạo từ cùng một nguyên tố. Nguyên tố nào? | uhlíkem | křemíkem; vápníkem | Cả hai là cacbon, khác nhau ở cách sắp xếp nguyên tử.
`),
  'ex8-math': parseItems(`
# easy
V sáčku je 36 bonbonů. Čtvrtina je citronových, třetina malinových a zbytek jahodových. Kolik je jahodových bonbonů? | Túi có 36 viên kẹo. Một phần tư vị chanh, một phần ba vị mâm xôi, còn lại vị dâu. Có bao nhiêu viên vị dâu? | 15 | 21; 18 | 36 : 4 = 9, 36 : 3 = 12, 36 − 9 − 12 = 15.
# medium
Šest stejných plných lahví váží 9 kg. Kolik kilogramů váží 10 takových lahví? | 6 chai đầy giống nhau nặng 9 kg. 10 chai như vậy nặng bao nhiêu kg? | 15 kg | 13 kg; 16 kg | Một chai 9 : 6 = 1,5 kg, 10 · 1,5 = 15 kg.
# hard
Velkou krychli slepíme z 27 stejných malých krychliček a celý její povrch natřeme červeně. Kolik malých krychliček nemá natřenou žádnou stěnu? | Ghép hình lập phương lớn từ 27 hình lập phương nhỏ bằng nhau rồi sơn đỏ toàn bộ mặt ngoài. Có mấy hình nhỏ không bị sơn mặt nào? | 1 | 3; 6 | Hình lớn là 3 × 3 × 3, chỉ hình nhỏ ở chính giữa không bị sơn.
`),
  'ex6-math': parseItems(`
# easy
Vlak jede stálou rychlostí 90 km/h. Za kolik minut ujede 30 km? | Tàu chạy đều 90 km/h. Đi 30 km hết bao nhiêu phút? | 20 minut | 30 minut; 27 minut | 30 : 90 = 1/3 giờ = 20 phút.
# medium
Rovnoramenný trojúhelník má při hlavním vrcholu úhel 40°. Jak velký je každý úhel při základně? | Tam giác cân có góc ở đỉnh là 40°. Mỗi góc ở đáy bằng bao nhiêu? | 70° | 140°; 50° | (180° − 40°) : 2 = 70°.
Krychle má povrch 96 cm². Jaký je její objem? | Hình lập phương có diện tích toàn phần 96 cm². Thể tích là bao nhiêu? | 64 cm³ | 16 cm³; 96 cm³ | 96 : 6 = 16 cm² → cạnh 4 cm, 4 · 4 · 4 = 64 cm³.
# hard
Ve 300 g vody rozpustíme 100 g cukru. Kolik procent hmotnosti roztoku tvoří cukr? | Hòa tan 100 g đường trong 300 g nước. Đường chiếm bao nhiêu phần trăm khối lượng dung dịch? | 25 % | 30 %; 20 % | Dung dịch nặng 400 g, 100 : 400 = 25 %.
`),
  'ex4-math': parseItems(`
# easy
Hodíme jednou běžnou hrací kostkou. Jaká je pravděpodobnost, že padne číslo větší než 4? | Tung một lần con xúc xắc thường. Xác suất ra số lớn hơn 4 là bao nhiêu? | 1/3 | 1/2; 2/3 | Có 2 kết quả thuận lợi (5 và 6) trong 6 → 2/6 = 1/3.
# medium
Vyřešte soustavu: 2x + y = 11, x − y = 1. Kolik je x + y? | Giải hệ: 2x + y = 11, x − y = 1. Tính x + y. | 7 | 5; 12 | Cộng hai phương trình: 3x = 12 → x = 4, y = 3, x + y = 7.
# hard
Autobus vyjel z města rychlostí 60 km/h. O 30 minut později vyjelo ze stejného místa za ním auto rychlostí 90 km/h. Za jak dlouho od svého výjezdu auto autobus dohoní? | Xe buýt rời thành phố với vận tốc 60 km/h. 30 phút sau, ô tô xuất phát cùng chỗ đuổi theo với vận tốc 90 km/h. Sau bao lâu kể từ lúc ô tô xuất phát thì đuổi kịp? | 1 h | 1 h 30 min; 45 min | Xe buýt đi trước 30 km, mỗi giờ ô tô rút ngắn 90 − 60 = 30 km → 30 : 30 = 1 h.
`),
}
