// A2 – bài bổ sung theo sylabus NPI ČR (kurz k zkoušce A2 pro trvalý pobyt):
// số nhiều, cách 2, cách 7 + kde/kam, số thứ tự – ngày tháng – cách 5, mệnh lệnh – dịch vụ,
// cách 2 số nhiều – mua sắm, so sánh – du lịch, cách 3 – trường học, đại từ – cơ quan, ngày lễ – lời chúc
import { adultLesson } from './engine'

const plural = adultLesson({
  id: 'cza2-plural', cefr: 'A2', icon: '🍎', title: { cs: 'Množné číslo – jídlo a vaření', vi: 'Số nhiều – ăn uống, nấu nướng' },
  theory: [
    { cs: 'rohlík → rohlíky · jablko → jablka · banán → banány', vi: 'Số nhiều cách 1 và cách 4 (vật): đực vật -y/-e, cái -y/-e, trung -a/-e/-í.' },
    { cs: 'žena → ženy · ulice → ulice · místnost → místnosti', vi: 'Giống cái: -a → -y; -e giữ -e; phụ âm → -i.' },
    { cs: 'auto → auta · moře → moře · nádraží → nádraží', vi: 'Giống trung: -o → -a; -e, -í giữ nguyên.' },
    { cs: 'nové rohlíky · nové ženy · nová auta', vi: 'Tính từ số nhiều (vật): -é cho đực/cái, -á cho trung.' },
    { cs: 'Ty brambory jsou dobré. Kupuju vejce a rajčata.', vi: 'Cách 4 số nhiều = cách 1 số nhiều (với đồ vật).' },
  ],
  phrases: [
    { cs: 'Kupuju dva rohlíky a tři jogurty.', vi: 'Tôi mua 2 bánh mì que và 3 hộp sữa chua.' },
    { cs: 'Ty jahody jsou sladké.', vi: 'Dâu này ngọt.' },
    { cs: 'Vaříme polévku z brambor a mrkve.', vi: 'Chúng tôi nấu súp khoai tây và cà rốt.' },
    { cs: 'V jídelně mají každý den dvě jídla.', vi: 'Căng tin mỗi ngày có hai món.' },
  ],
  remember: { cs: 'rohlíky · ženy · auta · rajčata', vi: 'Đực/cái thường -y/-e/-i · trung -a' },
  tip: 'Viết danh sách đi chợ bằng tiếng Séc, luôn với số lượng: 2 rohlíky, 3 jablka, 1 kilo brambor.',
}, `
# words
rohlíky | bánh mì que (nhiều) |  | số nhiều của rohlík (m.) · cách 2 sn. rohlíků
brambory | khoai tây |  | số nhiều của brambora (ž.) · cách 2 sn. brambor
rajčata | cà chua | 🍅 | số nhiều của rajče (s.) · cách 2 sn. rajčat
okurky | dưa chuột | 🥒 | số nhiều của okurka (ž.) · cách 2 sn. okurek
cibule | hành tây | 🧅 | ž. · cibule · cách 2 sn. cibulí
mrkev | cà rốt | 🥕 | ž. · cách 2 mrkve · mrkve
jablka | những quả táo |  | số nhiều của jablko (s.) · cách 2 sn. jablek
hrušky | lê | 🍐 | số nhiều của hruška (ž.) · cách 2 sn. hrušek
jahody | dâu tây | 🍓 | số nhiều của jahoda (ž.) · cách 2 sn. jahod
vejce | trứng (nhiều) |  | s. · số ít vejce · cách 2 sn. vajec
těstoviny | mì ống | 🍝 | chỉ số nhiều (ž.) · cách 2 těstovin
knedlíky | bánh hấp Séc |  | số nhiều của knedlík (m.) · cách 2 sn. knedlíků
houby | nấm | 🍄 | số nhiều của houba (ž.) · cách 2 sn. hub
ořechy | các loại hạt | 🥜 | số nhiều của ořech (m.) · cách 2 sn. ořechů
koření | gia vị |  | s. · cách 2 koření (thường chỉ số ít)
olej | dầu ăn |  | m. · cách 2 oleje · oleje
mouka | bột mì |  | ž. · cách 2 mouky (thường chỉ số ít)
nůž | con dao | 🔪 | m. · cách 2 nože · nože
hrnec | nồi | 🍲 | m. · cách 2 hrnce · hrnce
pánev | chảo | 🍳 | ž. · cách 2 pánve · pánve
talíř | đĩa |  | m. · cách 2 talíře · talíře
lžíce | thìa | 🥄 | ž. · lžíce · cách 2 sn. lžic
vidlička | dĩa (nĩa) |  | ž. · vidličky · cách 2 sn. vidliček
recept | công thức nấu ăn |  | m. · cách 2 receptu · recepty
# easy
jeden rohlík → dva ___ | một bánh → hai ___ | rohlíky | rohlíka; rohlíků | đực vật → -y.
jedno jablko → dvě ___ | một quả táo → hai ___ | jablka | jablky; jablek | trung -o → -a.
jedna hruška → tři ___ | một quả lê → ba ___ | hrušky | hruška; hrušek | cái -a → -y.
jedno rajče → čtyři ___ | một quả cà chua → bốn ___ | rajčata | rajče; rajčat | rajče → rajčata (ngoại lệ).
jedno vejce → dvě ___ | một quả trứng → hai ___ | vejce | vejcí; vejci | vejce giữ nguyên.
Polévku jíme ___. | Ăn súp bằng ___. | lžící | nožem; vidličkou | lžíce = thìa.
Maso krájíme ___. | Cắt thịt bằng ___. | nožem | lžící; hrncem | nůž = dao.
Polévku vaříme v ___. | Nấu súp trong ___. | hrnci | talíři; vidličce | hrnec = nồi.
Vejce smažíme na ___. | Rán trứng trên ___. | pánvi | talíři; lžíci | pánev = chảo.
Na těsto potřebujeme ___. | Làm bột bánh cần ___. | mouku | houby; okurky | mouka = bột mì.
# medium
Ty ___ jsou sladké. (jahoda) | Mấy quả dâu ___ ngọt. | jahody | jahoda; jahod | -a → -y.
Kupuju ___ rohlíky. (čerstvý) | Tôi mua bánh mì ___. | čerstvé | čerstvý; čerstvá | đực vật số nhiều → -é.
Kupuju ___ jablka. (červený) | Tôi mua táo ___. | červená | červené; červený | trung số nhiều → -á.
Ty ___ jsou drahé. (houba) | Nấm ___ đắt. | houby | houba; hub | -a → -y.
V lednici jsou ___. (okurka) | Trong tủ lạnh có ___. | okurky | okurka; okurek | -a → -y.
Ty knedlíky ___ dobré. | Bánh hấp ___ ngon. | jsou | je; jsme | Số nhiều → jsou.
Na stole jsou dva ___. (talíř) | Trên bàn có hai ___. | talíře | talíry; talířů | đực mềm -ř → -e.
Potřebujeme nové ___. (lžíce) | Cần thìa mới. | lžíce | lžíci; lžic | cái -e giữ nguyên.
Děti jedí rády ___. (těstoviny) | Bọn trẻ thích ăn ___. | těstoviny | těstovinu; těstovin | luôn số nhiều.
Do salátu dáme rajčata, okurky a ___. (cibule) | Salad cho cà chua, dưa chuột và ___. | cibuli | cibulí; cibuly | Cách 4 số ít cibule → cibuli (một củ).
# hard
Vyberte správně. | Chọn đúng. | Ty nové hrnce jsou drahé. | Ty nový hrnce je drahý.; To nové hrnce jsou drahá. | hrnce – đực vật số nhiều.
Vyberte správně. | Chọn đúng. | Mám ráda česká jídla. | Mám ráda české jídla.; Mám ráda český jídlo. | jídla – trung số nhiều → česká.
Recept: „Brambory oloupejte a uvařte doměkka.“ Co máte udělat? | Công thức bảo gì? | gọt khoai rồi luộc mềm | rán khoai; cắt khoai sống vào salad | oloupat = gọt.
„Osolte a opepřete podle chuti.“ znamená… | Câu này nghĩa là… | nêm muối và tiêu tùy khẩu vị | thêm đường; không nêm | osolit, opepřit.
Které slovo je vždy jen v množném čísle? | Từ nào chỉ có số nhiều? | těstoviny | rohlík; jablko | těstoviny.
„Jídelna nabízí dvě hlavní jídla a polévku.“ Kolik je hlavních jídel? | Có mấy món chính? | dvě | jedno; tři | dvě hlavní jídla.
# listen
Do košíku dej brambory, cibuli, mrkev a dvě rajčata. | Kolik rajčat? | Mấy quả cà chua? | dvě | tři; žádné | dvě rajčata. | Cho vào giỏ khoai tây, hành, cà rốt và hai quả cà chua.
Ty jahody jsou z naší zahrady, jsou úplně sladké. | Odkud jsou jahody? | Dâu từ đâu? | ze zahrady | z obchodu; z trhu | z naší zahrady. | Dâu này từ vườn nhà mình, ngọt lắm.
Na oběd budou knedlíky s masem a zelím. | Co bude na oběd? | Trưa ăn gì? | knedlíky s masem a zelím | těstoviny; polévka | knedlíky. | Bữa trưa có knedlík với thịt và bắp cải.
Potřebujeme nové talíře, staré jsou rozbité. | Proč potřebují nové talíře? | Tại sao cần đĩa mới? | staré jsou rozbité | jsou levné; mají návštěvu | rozbité = vỡ. | Chúng ta cần đĩa mới, đĩa cũ bị vỡ rồi.
V jídelně mají dnes dvě jídla: řízek a rizoto. | Kolik jídel mají? | Có mấy món? | dvě | jedno; tři | dvě jídla. | Hôm nay nhà ăn có hai món: thịt tẩm bột chiên và cơm risotto.
# table: Množné číslo – 1. a 4. pád
Rod | jednotné | množné
mužský neživý | rohlík, talíř | rohlíky, talíře
ženský -a | hruška, žena | hrušky, ženy
ženský -e | lžíce, ulice | lžíce, ulice
ženský souhláska | místnost | místnosti
střední -o | jablko, auto | jablka, auta
střední -e / -í | moře, nádraží | moře, nádraží
# table: Přídavné jméno – množné číslo (věci)
Rod | Příklad
mužský neživý | ty nové talíře
ženský | ty nové lžíce
střední | ta nová auta
# dialog: Vaříme spolu
Ivana: Co budeme vařit? | Mình nấu gì?
Hanh: Smažené závitky. Potřebujeme rýžové papíry, maso a zeleninu. | Nem rán. Cần bánh đa nem, thịt và rau.
Ivana: Jakou zeleninu? | Rau gì?
Hanh: Mrkev, cibuli a houby. A taky nudle. | Cà rốt, hành và nấm. Và cả miến.
Ivana: Mám nakrájet mrkev? | Tôi thái cà rốt nhé?
Hanh: Ano, nakrájej ji na tenké nudličky. | Vâng, thái thành sợi mỏng.
# read: Jídelní lístek – školní jídelna
Pondělí: polévka hovězí s nudlemi; 1. kuřecí řízek, bramborová kaše; 2. těstoviny se sýrem. Úterý: polévka zeleninová; 1. guláš, knedlíky; 2. rizoto se zeleninou. Středa: polévka čočková; 1. ryba, brambory; 2. palačinky s ovocem.
# readvi
Thứ Hai: súp bò với mì; 1. gà tẩm bột rán, khoai nghiền; 2. mì ống phô mai. Thứ Ba: súp rau; 1. thịt hầm goulash, bánh hấp; 2. cơm risotto rau. Thứ Tư: súp đậu lăng; 1. cá, khoai; 2. bánh kếp hoa quả.
# rq
Kdy je ryba? | Ngày nào có cá? | ve středu | v pondělí; v úterý | středa – ryba.
Co je v úterý bez masa? | Thứ Ba món nào không có thịt? | rizoto se zeleninou | guláš; řízek | rizoto se zeleninou.
Jaká polévka je v pondělí? | Thứ Hai súp gì? | hovězí s nudlemi | zeleninová; čočková | hovězí.
`)

const genitiv = adultLesson({
  id: 'cza2-genitiv', cefr: 'A2', icon: '🏢', title: { cs: 'Genitiv – bydlení a realitka', vi: 'Cách 2 – nhà ở, môi giới bất động sản' },
  theory: [
    { cs: 'do, z, od, u, bez, kromě, vedle, blízko + 2. pád', vi: 'Cách 2 sau giới từ: đến, từ, từ (ai), ở gần/ở nhà (ai), không có, ngoài ra, bên cạnh, gần.' },
    { cs: 'byt → do bytu · škola → do školy · nádraží → z nádraží', vi: 'Đuôi: đực vật -u/-a, đực người -a, cái -y/-e, trung -a/-e/-í.' },
    { cs: 'Bydlím blízko centra, vedle parku, u nádraží.', vi: 'Mô tả vị trí nhà – rất hay gặp trong tin cho thuê nhà.' },
    { cs: 'Nemám čas. → Nemám času? NE', vi: 'Lưu ý: „mít“ phủ định vẫn dùng cách 4: Nemám čas, nemám auto.' },
    { cs: 'sklenice vody, kus chleba, kilo masa', vi: 'Số lượng + cách 2: ly nước, miếng bánh mì, kí thịt.' },
  ],
  phrases: [
    { cs: 'Hledám byt blízko školy.', vi: 'Tôi tìm căn hộ gần trường.' },
    { cs: 'Jdu do práce a pak do obchodu.', vi: 'Tôi đi làm rồi đi cửa hàng.' },
    { cs: 'Byt je bez balkonu, ale vedle parku.', vi: 'Căn hộ không có ban công nhưng cạnh công viên.' },
    { cs: 'Jsem u lékaře, zavolám ti potom.', vi: 'Tôi đang ở chỗ bác sĩ, lát gọi lại.' },
  ],
  remember: { cs: 'do / z / u / bez / blízko + 2. pád', vi: 'škola → do školy · byt → z bytu · pan Novák → u pana Nováka' },
  tip: 'Đọc 5 tin cho thuê nhà trên sreality.cz, gạch chân mọi cụm „blízko…, vedle…, bez…“.',
}, `
# words
realitní kancelář | văn phòng bất động sản |  | ž. · cách 2 realitní kanceláře · realitní kanceláře
makléř | môi giới |  | m. · cách 2 makléře · makléři
pronájem | cho thuê |  | m. · cách 2 pronájmu · pronájmy
prodej | bán |  | m. · cách 2 prodeje · prodeje
majitel | chủ sở hữu |  | m. · cách 2 majitele · majitelé
nájemník | người thuê |  | m. · cách 2 nájemníka · nájemníci
centrum | trung tâm |  | s. · cách 2 centra · centra
okraj města | ngoại ô |  | m. · cách 2 okraje města · okraje měst
sídliště | khu chung cư |  | s. · cách 2 sídliště · sídliště
panelák | chung cư bê tông |  | m. · cách 2 paneláku · paneláky
cihlový dům | nhà gạch |  | m. · cách 2 cihlového domu · cihlové domy
přízemí | tầng trệt |  | s. · cách 2 přízemí · přízemí
podkroví | tầng áp mái |  | s. · cách 2 podkroví · podkroví
sklep | tầng hầm, kho |  | m. · cách 2 sklepa/sklepu · sklepy
garáž | ga-ra | 🚗 | ž. · garáže · cách 2 sn. garáží
zahrada | vườn | 🌳 | ž. · zahrady · cách 2 sn. zahrad
výhled | tầm nhìn |  | m. · cách 2 výhledu · výhledy
blízko | gần
daleko od | xa
vedle | bên cạnh
naproti | đối diện
bez | không có
kromě | ngoài, trừ
# easy
Jdu do ___. (škola) | Tôi đến trường. | školy | škola; škole | do + 2: školy.
Jsem z ___. (Vietnam) | Tôi đến từ VN. | Vietnamu | Vietnam; Vietnamem | z + 2.
Bydlím blízko ___. (centrum) | Tôi ở gần trung tâm. | centra | centrum; centru | blízko + 2.
Byt je bez ___. (balkon) | Căn hộ không có ban công. | balkonu | balkon; balkoně | bez + 2.
Jsem u ___. (lékař) | Tôi ở chỗ bác sĩ. | lékaře | lékař; lékařem | u + 2.
Jdu do ___. (obchod) | Tôi đi cửa hàng. | obchodu | obchod; obchodě | do + 2: obchodu.
Vracím se z ___. (práce) | Tôi đi làm về. | práce | práci; prací | z práce.
Dům je vedle ___. (park) | Nhà cạnh công viên. | parku | park; parkem | vedle + 2.
Dáte si sklenici ___? (voda) | Anh dùng một ly nước? | vody | voda; vodu | sklenice + 2.
Koupím kilo ___. (maso) | Tôi mua 1 kí thịt. | masa | maso; masu | kilo + 2.
# medium
Jedu do ___. (Brno) | Tôi đi Brno. | Brna | Brno; Brně | Brno → do Brna.
Jedu do ___. (Plzeň) | Tôi đi Plzeň. | Plzně | Plzeň; Plzni | Plzeň → do Plzně.
Byli jsme u ___. (babička) | Chúng tôi ở nhà bà. | babičky | babička; babičce | u babičky.
Dopis je od ___. (pan Novák) | Thư từ ông Novák. | pana Nováka | pan Novák; panu Novákovi | od + 2.
Kromě ___ mám i psa. (kočka) | Ngoài mèo tôi còn có chó. | kočky | kočka; kočku | kromě + 2.
Byt je v ___. (přízemí) | Căn hộ ở tầng trệt. | přízemí | přízemím; přízemu | v přízemí (cách 6).
Hledáme dům se zahradou, daleko od ___. (dálnice) | Tìm nhà có vườn, xa đường cao tốc. | dálnice | dálnici; dálnicí | od + 2: dálnice.
„Byt v panelovém domě na sídlišti“ je… | … là… | căn hộ chung cư ở khu tập thể | nhà riêng có vườn; căn hộ áp mái trung tâm | panelák, sídliště.
Kousek od ___ je les. (dům) | Cách nhà một đoạn là rừng. | domu | dům; domem | od + 2: domu.
Naproti domu je ___. | Đối diện nhà có ___. | zastávka | daleko; bez | naproti domu = đối diện nhà.
# hard
Vyberte správně. | Chọn đúng. | Bydlíme blízko nádraží, vedle pošty. | Bydlíme blízko nádražím, vedle pošta.; Bydlíme blízko nádraží, vedle poště. | vedle pošty.
Vyberte správně. | Chọn đúng. | Nemám auto, jezdím do práce autobusem. | Nemám auta, jezdím do prácí autobusem.; Nemám auto, jezdím do práci autobusem. | do práce.
Inzerát: „Byt 3+1, 2. NP, sklep, bez výtahu.“ Co byt NEMÁ? | Căn hộ KHÔNG có gì? | výtah | sklep; kuchyň | bez výtahu.
„2. NP“ v inzerátu znamená… | „2. NP“ là… | tầng 2 tính cả tầng trệt (tức tầng 1 ở VN) | tầng hầm; tầng 3 | NP = nadzemní podlaží.
„Provize RK“ je… | „Provize RK“ là… | phí môi giới của văn phòng BĐS | tiền thuê; tiền cọc | RK = realitní kancelář.
„Byt je k nastěhování ihned.“ znamená… | Câu này nghĩa là… | dọn vào ở được ngay | phải sửa trước; đã có người thuê | nastěhovat se.
# listen
Byt je blízko centra, ale bez parkovacího místa. | Co byt nemá? | Căn hộ thiếu gì? | parkovací místo | balkon; výtah | bez parkovacího místa. | Căn hộ gần trung tâm nhưng không có chỗ đỗ xe.
Jedeme do Brna k tchyni, vrátíme se v neděli. | Ke komu jedou? | Đi thăm ai? | k tchyni | k bratrovi; ke kamarádům | tchyně = mẹ chồng/vợ. | Chúng tôi đến Brno thăm mẹ vợ, Chủ nhật về.
Dům stojí vedle školy, naproti je park. | Co je naproti domu? | Đối diện nhà là gì? | park | škola; pošta | naproti je park. | Ngôi nhà nằm cạnh trường, đối diện là công viên.
Makléř říká, že provize je jeden měsíční nájem. | Kolik je provize? | Phí môi giới bao nhiêu? | jeden nájem | dva nájmy; nic | jeden měsíční nájem. | Người môi giới nói phí môi giới bằng một tháng tiền thuê.
Kromě kuchyně je všechno nové. | Co není nové? | Cái gì không mới? | kuchyně | koupelna; okna | kromě kuchyně. | Trừ bếp ra, mọi thứ đều mới.
# table: Genitiv jednotného čísla
Rod | 1. pád | 2. pád
mužský živý | pan Novák, lékař | pana Nováka, lékaře
mužský neživý | byt, obchod, park | bytu, obchodu, parku
ženský -a | škola, pošta | školy, pošty
ženský -e / souhl. | práce, Plzeň | práce, Plzně
střední | centrum, nádraží, Brno | centra, nádraží, Brna
# table: Předložky s 2. pádem
Předložka | Význam | Příklad
do | vào, đến | do školy
z | từ (bên trong) | z práce
od | từ (ai) | od lékaře
u | ở gần, ở nhà ai | u babičky
bez | không có | bez balkonu
blízko / vedle | gần / cạnh | blízko centra
# dialog: Prohlídka u makléře
Makléř: Tenhle byt je v klidné části, blízko parku. | Căn này ở khu yên tĩnh, gần công viên.
Kien: Jak daleko je to do centra? | Đến trung tâm bao xa?
Makléř: Deset minut tramvají. Zastávka je naproti domu. | Mười phút tàu điện. Bến đối diện nhà.
Kien: A škola? | Còn trường học?
Makléř: Základní škola je hned vedle. | Trường cơ sở ngay cạnh.
Kien: Je u bytu sklep? | Căn hộ có kho dưới hầm không?
Makléř: Ano, a parkovat můžete u domu zdarma. | Có, và đỗ xe trước nhà miễn phí.
# read: Inzerát – prodej domu
Prodej rodinného domu 4+1 se zahradou v obci Rožmitál. Dům je blízko lesa, vedle autobusové zastávky. Do Českého Krumlova 15 minut autem. Garáž, sklep, nová střecha. Bez provize. Cena 4 900 000 Kč.
# readvi
Bán nhà riêng 4+1 có vườn ở xã Rožmitál. Nhà gần rừng, cạnh bến xe buýt. Đến Český Krumlov 15 phút ô tô. Có ga-ra, kho hầm, mái mới. Không phí môi giới. Giá 4 900 000 Kč.
# rq
Co je vedle domu? | Cạnh nhà có gì? | autobusová zastávka | les; škola | vedle zastávky.
Jak daleko je Český Krumlov? | Český Krumlov cách bao xa? | 15 minut autem | 15 km pěšky; hodinu vlakem | 15 minut autem.
Musíte platit provizi? | Có phải trả phí môi giới không? | ne | ano, 3 %; jen polovinu | Bez provize.
`)

const instr = adultLesson({
  id: 'cza2-instr', cefr: 'A2', icon: '🛋️', title: { cs: 'Instrumentál, kde × kam – nábytek', vi: 'Cách 7, „ở đâu“ × „đi đâu“ – đồ đạc trong nhà' },
  theory: [
    { cs: 's (kým, čím) · před · za · pod · nad · mezi + 7. pád', vi: 'Cách 7 sau: với, trước, sau, dưới, trên, giữa.' },
    { cs: 'pan → s panem · žena → se ženou · auto → autem', vi: 'Đuôi cách 7: đực -em, cái -ou, trung -em (-ím với -í).' },
    { cs: 'Kde je? – na stole / ve skříni. Kam to dám? – na stůl / do skříně.', vi: '„Kde“ (ở đâu – đứng yên) dùng cách 6; „kam“ (đến đâu – chuyển động) dùng cách 4 (na) hoặc 2 (do).' },
    { cs: 'Lampa visí nad stolem. Kočka spí pod postelí.', vi: 'Vị trí đồ vật – hay ra trong bài nghe: „Kde je…?“.' },
  ],
  phrases: [
    { cs: 'Klíče jsou na stole, dej je prosím do šuplíku.', vi: 'Chìa khóa ở trên bàn, cất vào ngăn kéo giúp nhé.' },
    { cs: 'Mezi oknem a dveřmi bude skříň.', vi: 'Giữa cửa sổ và cửa ra vào sẽ đặt tủ.' },
    { cs: 'Půjdu s manželem do obchodu s nábytkem.', vi: 'Tôi sẽ đi cửa hàng nội thất với chồng.' },
  ],
  remember: { cs: 'Kde? na stole · Kam? na stůl', vi: 's/před/za/pod/nad/mezi + cách 7: -em (đực, trung) / -ou (cái)' },
  tip: 'Dọn nhà thì nói to: „Dám to na stůl. Teď je to na stole.“ – luyện cặp kam/kde.',
  mistakes: ['„Dám to na stole“ → đúng „Dám to na stůl“ (có chuyển động).'],
}, `
# words
nábytek | đồ nội thất | 🛋️
stůl | cái bàn
židle | cái ghế | 🪑
gauč | ghế sofa | 🛋️
křeslo | ghế bành
postel | giường | 🛏️
skříň | tủ
police | giá, kệ
šuplík | ngăn kéo
koberec | thảm
zrcadlo | gương | 🪞
obraz | bức tranh | 🖼️
lampa | đèn
záclona | rèm mỏng
polštář | gối
deka | chăn
myčka | máy rửa bát
sporák | bếp nấu
trouba | lò nướng
mikrovlnka | lò vi sóng
pod | dưới
nad | trên (cao hơn)
před | trước
za | sau
mezi | giữa
# easy
Jdu do kina s ___. (manžel) | Tôi đi xem phim với ___. | manželem | manžel; manželovi | s + 7: -em.
Jdu do kina se ___. (sestra) | Tôi đi xem phim với chị gái. | sestrou | sestra; sestře | s + 7: -ou.
Jedu do práce ___. (auto) | Tôi đi làm bằng ô tô. | autem | auto; autě | phương tiện: cách 7.
Kočka spí pod ___. (postel) | Mèo ngủ dưới giường. | postelí | postel; posteli | pod + 7.
Lampa visí nad ___. (stůl) | Đèn treo trên bàn. | stolem | stůl; stolu | nad + 7.
Auto stojí před ___. (dům) | Ô tô đỗ trước nhà. | domem | dům; domu | před + 7.
Kde jsou klíče? – Na ___. | Chìa khóa ở đâu? – Trên bàn. | stole | stůl; stolem | Kde? → cách 6.
Kam dáš talíře? – Do ___. | Để đĩa vào đâu? – Vào máy rửa bát. | myčky | myčka; myčce | Kam? do + 2.
Na zemi leží ___. | Trên sàn trải ___. | koberec | záclona; trouba | koberec = thảm.
Pizzu pečeme v ___. | Nướng pizza trong ___. | troubě | myčce; skříni | trouba = lò nướng.
# medium
Kam dáš knihu? – Na ___. (police) | Để sách đâu? – Lên kệ. | polici | polici je; police | Kam? na + 4: polici.
Kde je kniha? – Na ___. (police) | Sách ở đâu? – Trên kệ. | polici | polici je; policí | Kde? na + 6: polici.
Kam dáš boty? – Pod ___. (lavice) | Để giày đâu? – Dưới ghế dài. | lavici | lavicí; lavice | Kam? pod + 4.
Kde visí obraz? – Nad ___. (gauč) | Tranh treo ở đâu? – Trên sofa. | gaučem | gauč; gauči | Kde? nad + 7.
Skříň stojí mezi ___ a dveřmi. (okno) | Tủ đứng giữa cửa sổ và cửa ra vào. | oknem | okno; okně | mezi + 7.
Mluvil jsem s ___. (pan majitel) | Tôi đã nói với ông chủ nhà. | panem majitelem | pan majitel; panu majiteli | s + 7.
Za ___ je zahrada. (dům) | Sau nhà là vườn. | domem | dům; domu | za + 7 (kde).
Dej boty pod ___. (postel – kam) | Để giày xuống gầm giường. | postel | postelí; posteli | Kam? pod + 4.
Kafe s ___, prosím. (mléko) | Cà phê với sữa. | mlékem | mléko; mléku | s + 7: mlékem.
Jedu ___. (tramvaj) | Tôi đi tàu điện. | tramvají | tramvaj; tramvaji | cái phụ âm → -í.
# hard
Vyberte správně. | Chọn đúng. | Dej to na stůl, prosím. | Dej to na stole, prosím.; Dej to na stolem, prosím. | Kam → na stůl.
Vyberte správně. | Chọn đúng. | Telefon leží na stole. | Telefon leží na stůl.; Telefon leží na stolem. | Kde → na stole.
Vyberte správně. | Chọn đúng. | Bydlím s rodiči a se sestrou. | Bydlím s rodiče a se sestra.; Bydlím s rodičů a sestrou. | s rodiči (cách 7 số nhiều).
„Mezi kuchyní a obývákem nejsou dveře.“ znamená… | Câu này nghĩa là… | giữa bếp và phòng khách không có cửa | bếp xa phòng khách; không có bếp | mezi + 7.
Sestavujete skříň: „Police vložte nad šuplíky.“ Kam patří police? | Lắp tủ: kệ đặt ở đâu? | nad šuplíky | pod šuplíky; vedle skříně | nad = phía trên.
Doplňte: Před ___ je zahrádka. (okna) | Trước cửa sổ có vườn nhỏ. | okny | okna; oknech | před + 7 số nhiều: okny.
# listen
Klíče jsou v šuplíku pod zrcadlem. | Kde jsou klíče? | Chìa khóa ở đâu? | v šuplíku pod zrcadlem | na stole; v kabátě | v šuplíku. | Chìa khóa ở trong ngăn kéo dưới gương.
Gauč dáme ke zdi a křeslo k oknu. | Kam dají křeslo? | Ghế bành đặt đâu? | k oknu | ke zdi; doprostřed | křeslo k oknu. | Ghế sofa kê sát tường, ghế bành đặt cạnh cửa sổ.
Do práce jezdím vlakem, domů s kolegou autem. | Jak jezdí domů? | Về nhà bằng gì? | autem s kolegou | vlakem; autobusem | domů s kolegou autem. | Tôi đi làm bằng tàu, về nhà đi ô tô với đồng nghiệp.
Pes spí pod stolem v kuchyni. | Kde spí pes? | Chó ngủ đâu? | pod stolem | na gauči; na balkoně | pod stolem. | Con chó ngủ dưới gầm bàn trong bếp.
Talíře dej do myčky a hrnce nech ve dřezu. | Kam dát talíře? | Đĩa để đâu? | do myčky | do dřezu; do skříně | do myčky. | Cho đĩa vào máy rửa bát, còn nồi để trong bồn rửa.
# table: Instrumentál jednotného čísla
Rod | 1. pád | 7. pád
mužský | manžel, stůl | (s) manželem, stolem
ženský -a | sestra, žena | (se) sestrou, ženou
ženský -e / souhl. | židle, postel | židlí, postelí
střední | auto, nádraží | autem, nádražím
# table: Kde? × Kam?
Kde? (6. / 7. pád) | Kam? (4. / 2. pád)
na stole | na stůl
ve skříni | do skříně
pod postelí | pod postel
nad gaučem | nad gauč
v kuchyni | do kuchyně
# dialog: Stěhujeme nábytek
Manželka: Kam dáme gauč? | Mình kê sofa ở đâu?
Manžel: Ke zdi, naproti televizi. | Sát tường, đối diện TV.
Manželka: A stůl? | Còn cái bàn?
Manžel: Doprostřed, pod lampu. | Ở giữa, dưới đèn.
Manželka: Ten obraz pověsíme nad gauč. | Bức tranh treo trên sofa nhé.
Manžel: Dobře. Kde je kladivo? | Được. Búa đâu rồi?
Manželka: V krabici pod oknem. | Trong hộp dưới cửa sổ.
# read: Popis pokoje
Můj pokoj je malý, ale útulný. U okna stojí psací stůl se židlí. Nad stolem visí police s knihami. Postel je vedle dveří, pod postelí mám krabice s oblečením. Na zemi leží modrý koberec a v rohu stojí lampa.
# readvi
Phòng tôi nhỏ nhưng ấm cúng. Cạnh cửa sổ có bàn học với ghế. Trên bàn treo kệ sách. Giường cạnh cửa, dưới gầm giường có hộp đựng quần áo. Trên sàn trải thảm xanh, trong góc có đèn.
# rq
Co visí nad stolem? | Cái gì treo trên bàn? | police s knihami | lampa; obraz | police s knihami.
Co je pod postelí? | Dưới giường có gì? | krabice s oblečením | koberec; boty | krabice.
Kde stojí lampa? | Đèn ở đâu? | v rohu | u okna; nad postelí | v rohu.
`)

const dates = adultLesson({
  id: 'cza2-dates', cefr: 'A2', icon: '📅', title: { cs: 'Řadové číslovky, datum, oslovení', vi: 'Số thứ tự, ngày tháng, cách gọi (cách 5)' },
  theory: [
    { cs: 'první, druhý, třetí, čtvrtý, pátý, šestý, sedmý, osmý, devátý, desátý', vi: 'Số thứ tự 1–10 (như tính từ): thứ nhất, thứ hai… Viết số + dấu chấm: 1., 2., 3.' },
    { cs: 'Kolikátého je dnes? – Dnes je pátého prosince.', vi: 'Hỏi ngày: „Hôm nay ngày bao nhiêu?“ Trả lời bằng số thứ tự cách 2 + tháng cách 2: pátého prosince.' },
    { cs: 'Narodil jsem se dvacátého prvního května 1985.', vi: 'Ngày sinh: số thứ tự cách 2. 21. 5. = dvacátého prvního května.' },
    { cs: 'Pane doktore! Paní doktorko! Pane Nováku!', vi: 'Gọi trực tiếp (cách 5): pan → pane, doktor → doktore, Novák → Nováku; nữ -a → -o (doktorko), -ová giữ nguyên.' },
    { cs: 'leden → ledna · únor → února · březen → března', vi: 'Tháng ở cách 2: ledna, února, března, dubna, května, června, července, srpna, září, října, listopadu, prosince.' },
  ],
  phrases: [
    { cs: 'Kolikátého je dnes? – Dnes je dvanáctého března.', vi: 'Hôm nay ngày mấy? – Hôm nay 12/3.' },
    { cs: 'Paní doktorko, bolí mě záda.', vi: 'Thưa bác sĩ, tôi đau lưng.' },
    { cs: 'Moje dcera chodí do třetí třídy.', vi: 'Con gái tôi học lớp 3.' },
    { cs: 'Bydlím ve čtvrtém patře.', vi: 'Tôi ở tầng 4.' },
  ],
  remember: { cs: '5. 12. = pátého prosince', vi: 'Pane doktore! · Paní doktorko! · Pane Nováku!' },
  tip: 'Tập đọc ngày sinh của cả nhà bằng tiếng Séc – ở cơ quan, bác sĩ luôn hỏi „Datum narození?“.',
  mistakes: ['„Dnes je pět prosinec“ → đúng „Dnes je pátého prosince“.', 'Gọi „Pan doktor!“ → đúng „Pane doktore!“.'],
}, `
# words
první | thứ nhất
druhý | thứ hai
třetí | thứ ba
čtvrtý | thứ tư
pátý | thứ năm
šestý | thứ sáu
sedmý | thứ bảy
osmý | thứ tám
devátý | thứ chín
desátý | thứ mười
dvacátý | thứ hai mươi
třicátý | thứ ba mươi
datum | ngày tháng | 📅
narozeniny | sinh nhật | 🎂
svátek | ngày lễ, ngày tên thánh
termín | ngày hẹn, hạn
kolikátého | ngày bao nhiêu
patro | tầng
třída | lớp
pořadí | thứ tự
pane doktore | thưa bác sĩ (nam)
paní doktorko | thưa bác sĩ (nữ)
# easy
1. = ___ | 1. = ___ | první | jeden; jednička | první.
2. = ___ | 2. = ___ | druhý | dva; dvojí | druhý.
3. = ___ | 3. = ___ | třetí | tři; třetný | třetí.
5. = ___ | 5. = ___ | pátý | pět; pětý | pátý.
Syn chodí do ___ třídy. (2.) | Con trai học lớp 2. | druhé | dva; druhý | do druhé třídy.
Bydlím ve ___ patře. (3.) | Tôi ở tầng 3. | třetím | tři; třetí | ve třetím patře.
Oslovení lékaře (muž): ___ | Gọi bác sĩ (nam): ___ | Pane doktore! | Pan doktor!; Pana doktora! | Cách 5.
Oslovení lékařky: ___ | Gọi bác sĩ (nữ): ___ | Paní doktorko! | Paní doktorka!; Paní doktorku! | Cách 5: -a → -o.
Kolikátého je dnes? (1. 5.) | Hôm nay ngày mấy? (1/5) | prvního května | první května; jeden květen | Cách 2.
Vánoce: 24. ___ | Giáng sinh: 24. ___ | prosince | prosinec; prosinci | 24. prosince.
# medium
Narodila jsem se ___ ledna. (3.) | Tôi sinh ngày 3/1. | třetího | třetí; tři | Cách 2: třetího.
Dnes je ___ září. (10.) | Hôm nay 10/9. | desátého | desátý; deset | Cách 2: desátého.
Termín je ___ října. (21.) | Hẹn ngày 21/10. | dvacátého prvního | dvacet jedna; dvacátý první | Cách 2.
___ Nováku, máte chvilku? | Ông Novák, ông có rảnh không? | Pane | Pan; Pana | Cách 5: Pane.
Paní ___, kde je čekárna? (sestra) | Chị y tá, phòng chờ ở đâu? | sestro | sestra; sestru | Cách 5: -a → -o.
Paní ___, dobrý den! (Nováková) | Chào bà Nováková! | Nováková | Novákovo; Novákovou | -ová giữ nguyên.
To je moje ___ dítě. (2.) | Đây là đứa con thứ hai của tôi. | druhé | druhý; druhá | dítě – trung → druhé.
Dcera je ___ v pořadí. (1.) | Con gái đứng đầu. | první | prvá; jedna | první.
Kolikátého máte narozeniny? – ___ | Sinh nhật bạn ngày mấy? – ___ | Patnáctého srpna. | Patnáct srpen.; V srpnu patnáct. | Cách 2.
Datum 8. 3. čteme ___. | 8/3 đọc là ___. | osmého března | osm března; osmý březen | osmého března.
# hard
Vyberte správně. | Chọn đúng. | Narodil jsem se šestého července 1980. | Narodil jsem se šest července 1980.; Narodil jsem se šestý červenec 1980. | šestého července.
Vyberte správně. | Chọn đúng. | Pane řediteli, mohu vás poprosit? | Pan ředitel, mohu vás poprosit?; Pane ředitel, mohu vás poprosit? | ředitel → řediteli (cách 5).
„Platnost do 31. 12. 2027“ – čteme… | Đọc thế nào? | do třicátého prvního prosince | do třicet jedna prosinec; do třicátý první prosince | Cách 2.
„Ve 2. pololetí“ znamená… | „Ve 2. pololetí“ nghĩa là… | trong học kỳ 2 | sau 2 tháng; vào thứ Ba | pololetí = học kỳ.
„Každé první úterý v měsíci“ znamená… | Câu này nghĩa là… | thứ Ba đầu tiên mỗi tháng | mỗi thứ Ba; ngày 1 hằng tháng | první úterý.
Oslovte paní učitelku Svobodovou: | Gọi cô giáo Svobodová: | Paní učitelko! | Paní učitelka!; Paní učitelku! | Cách 5: učitelko.
# listen
Termín u zubaře máte dvanáctého listopadu v devět. | Kdy je termín? | Hẹn ngày nào? | 12. 11. v 9:00 | 12. 10. v 9:00; 2. 11. v 9:00 | dvanáctého listopadu. | Lịch khám nha sĩ của anh là ngày mười hai tháng Mười một lúc chín giờ.
Bydlíme ve čtvrtém patře, výtah nejezdí. | Ve kterém patře bydlí? | Ở tầng mấy? | ve čtvrtém | ve třetím; v pátém | čtvrté. | Chúng tôi ở tầng bốn, thang máy không chạy.
Narodila se dvacátého třetího února. | Kdy se narodila? | Sinh ngày nào? | 23. 2. | 23. 12.; 3. 2. | dvacátého třetího února. | Cô ấy sinh ngày hai mươi ba tháng Hai.
Paní doktorko, můj syn má od rána horečku. | S kým mluví? | Nói với ai? | s lékařkou | s učitelkou; se sestrou ve škole | paní doktorko. | Thưa bác sĩ, con trai tôi sốt từ sáng.
Zápis do první třídy je sedmého a osmého dubna. | Kdy je zápis? | Ghi danh khi nào? | 7. a 8. dubna | 7. a 8. května; 17. dubna | sedmého a osmého dubna. | Đăng ký vào lớp một là ngày bảy và tám tháng Tư.
# table: Datum – jak říct
Napsáno | Řekneme
1. 1. | prvního ledna
2. 2. | druhého února
3. 3. | třetího března
15. 6. | patnáctého června
21. 10. | dvacátého prvního října
31. 12. | třicátého prvního prosince
# table: Oslovení (5. pád)
1. pád | 5. pád
pan Novák | pane Nováku!
pan doktor | pane doktore!
paní doktorka | paní doktorko!
paní Nováková | paní Nováková!
Petr / Jana | Petře! / Jano!
# dialog: Objednání na úřad
Úřednice: Na kdy byste chtěl termín? | Anh muốn hẹn ngày nào?
Son: Co nejdřív, prosím. | Sớm nhất có thể.
Úřednice: Mám volno osmnáctého ledna v devět. | Còn trống 18/1 lúc 9 giờ.
Son: Osmnáctého je pátek? | Ngày 18 là thứ Sáu à?
Úřednice: Ne, čtvrtek. | Không, thứ Năm.
Son: Dobře, beru ho. Děkuji, paní úřednice. | Được, tôi lấy. Cảm ơn chị.
# read: Školní kalendář
Podzimní prázdniny: 29. a 30. října. Vánoční prázdniny: od 23. prosince do 2. ledna. Vysvědčení za 1. pololetí: 29. ledna. Jarní prázdniny v našem okrese: od 9. do 13. března. Velikonoční prázdniny: 2. dubna.
# readvi
Nghỉ thu: 29 và 30/10. Nghỉ Giáng sinh: từ 23/12 đến 2/1. Phát học bạ học kỳ 1: 29/1. Nghỉ xuân ở huyện ta: từ 9 đến 13/3. Nghỉ Phục sinh: 2/4.
# rq
Kdy budou vysvědčení? | Khi nào phát học bạ? | 29. ledna | 2. ledna; 13. března | 29. ledna.
Jak dlouhé jsou jarní prázdniny? | Nghỉ xuân mấy ngày? | pět dní | dva dny; deset dní | 9.–13. března = 5 ngày.
Kdy začínají vánoční prázdniny? | Nghỉ Giáng sinh bắt đầu khi nào? | 23. prosince | 24. prosince; 2. ledna | od 23. prosince.
`)

const services = adultLesson({
  id: 'cza2-services', cefr: 'A2', icon: '✂️', title: { cs: 'Služby a rozkazovací způsob', vi: 'Dịch vụ và câu mệnh lệnh' },
  theory: [
    { cs: 'Posaďte se. Počkejte chvilku. Podepište tady.', vi: 'Mệnh lệnh lịch sự (vy) – nghe rất nhiều ở cơ quan, bác sĩ, tiệm: ngồi xuống, đợi chút, ký đây.' },
    { cs: 'dělat → dělej / dělejte · psát → piš / pište · jít → jdi / jděte', vi: 'Cách tạo: bỏ đuôi ngôi „oni“ ở hiện tại: dělají → dělej(te), píšou → piš(te), mluví → mluv(te).' },
    { cs: 'Nekuřte! Nezapomeňte doklady!', vi: 'Mệnh lệnh phủ định: ne- + (thường thể chưa hoàn thành): Đừng hút thuốc! Đừng quên giấy tờ!' },
    { cs: 'kadeřnictví, opravna, čistírna, autoservis, krejčovství', vi: 'Dịch vụ: tiệm tóc, tiệm sửa, giặt khô, sửa ô tô, tiệm may.' },
    { cs: 'Chtěla bych se objednat na střih. Kdy to bude hotové?', vi: 'Đặt lịch, hỏi khi nào xong – mẫu câu dịch vụ.' },
  ],
  phrases: [
    { cs: 'Posaďte se, prosím, hned to bude.', vi: 'Mời ngồi, xong ngay.' },
    { cs: 'Zkraťte to jen trochu, prosím.', vi: 'Cắt ngắn một chút thôi.' },
    { cs: 'Kdy si můžu vyzvednout boty z opravy?', vi: 'Khi nào tôi lấy giày sửa được?' },
    { cs: 'Nezapomeňte si účtenku.', vi: 'Đừng quên hóa đơn.' },
  ],
  remember: { cs: 'Počkejte! Podepište! Nezapomeňte!', vi: 'Lịch sự (vy): -te · thân (ty): không -te' },
  tip: 'Ở tiệm, tự nói mệnh lệnh lịch sự với khách bằng tiếng Séc: „Posaďte se. Zakloňte hlavu. Zavřete oči.“',
}, `
# words
kadeřnictví | tiệm tóc | 💇
manikúra | làm móng tay | 💅
pedikúra | làm móng chân
kosmetika | thẩm mỹ, chăm sóc da
masáž | mát-xa
střih | kiểu cắt
barvení | nhuộm
melír | nhuộm highlight
foukaná | sấy tạo kiểu
opravna | tiệm sửa chữa | 🔧
čistírna | tiệm giặt khô
autoservis | gara sửa ô tô | 🚗
krejčí | thợ may | 🧵
objednat se | đặt lịch hẹn
termín | lịch hẹn
hotový | xong
vyzvednout | lấy về, nhận
zkrátit | làm ngắn lại
posadit se | ngồi xuống
počkat | đợi
podepsat | ký
zaplatit | trả tiền
spokojený | hài lòng | 😊
# easy
Mám dlouhé vlasy. Jdu do ___. | Tóc tôi dài. Tôi đi ___. | kadeřnictví | čistírny; autoservisu | kadeřnictví.
Auto nejede. Jedu do ___. | Ô tô hỏng. Tôi đến ___. | autoservisu | kadeřnictví; čistírny | autoservis.
Kabát je špinavý. Dám ho do ___. | Áo măng tô bẩn. Tôi mang đến ___. | čistírny | opravny bot; pekárny | čistírna.
Kalhoty jsou dlouhé. Jdu ke ___. | Quần dài quá. Tôi đến ___. | krejčímu | zubaři; holiči aut | krejčí = thợ may.
„Posaďte se.“ znamená… | „Posaďte se.“ nghĩa là… | mời ngồi | đứng lên; đi ra | posadit se.
„Počkejte chvilku.“ znamená… | Câu này nghĩa là… | đợi một chút | đi nhanh lên; gọi lại sau | počkat.
„Podepište tady.“ znamená… | Câu này nghĩa là… | ký ở đây | viết ở đây; đọc ở đây | podepsat.
Nehty dělá ___. | Làm móng là ___. | manikúra | masáž; foukaná | manikúra.
Chci si ___ termín. | Tôi muốn ___ lịch hẹn. | objednat | zaplatit; podepsat | objednat termín.
Zákazník je ___. Všechno je v pořádku. | Khách ___. Mọi thứ ổn. | spokojený | hotový; nemocný | spokojený = hài lòng.
# medium
psát → (ty) ___! | viết → (bạn) ___! | Piš | Píšeš; Psát | psát → piš.
psát → (vy) ___! | viết → (anh/chị) ___! | Pište | Píšete; Pišete | vy → pište.
čekat → (vy) ___! | đợi → (anh/chị) ___! | Čekejte | Čekáte; Čekat | čekají → čekej(te).
jít → (vy) ___! | đi → (anh/chị) ___! | Jděte | Jdete; Jíte | jít → jdi / jděte.
mluvit → (vy) pomalu! | nói chậm! | Mluvte | Mluvíte; Mluvit | mluví → mluv(te).
zapomenout → (vy, zápor) doklady! | Đừng quên giấy tờ! | Nezapomeňte | Nezapomenete; Nezapomenout | Nezapomeňte!
kouřit → (vy, zápor)! | Đừng hút thuốc! | Nekuřte | Nekouříte; Nekouřit | kouří → kuř(te).
Kdy to bude ___? | Khi nào xong? | hotové | hotový čas; hotovost | hotové = xong.
Kdy si můžu boty ___? | Khi nào tôi lấy giày được? | vyzvednout | vyzvedněte; vyzvedl | Sau „můžu“ → nguyên thể.
___ to jen trochu, prosím. (zkrátit, vy) | Cắt ngắn một chút thôi. | Zkraťte | Zkrátíte; Zkrátit | zkrátit → zkraťte.
# hard
Vyberte správnou zdvořilou větu. | Chọn câu lịch sự đúng. | Počkejte prosím v čekárně. | Čekej v čekárně!; Počkáte v čekárně? hned! | vy → počkejte prosím.
Vyberte správně. | Chọn đúng. | Nezapomeňte si deštník! | Nezapomeňte se deštník!; Nezapomenout si deštník! | zapomenout si něco.
Ceník: „Střih + foukaná 550 Kč, barvení od 900 Kč, dětský střih 250 Kč.“ Kolik zaplatí žena za střih s foukanou a barvení? | Phụ nữ cắt + sấy + nhuộm trả tối thiểu? | 1 450 Kč | 900 Kč; 1 150 Kč | 550 + 900.
„Zakázku vyzvedněte do 30 dnů, jinak bude zlikvidována.“ znamená… | Câu này nghĩa là… | lấy đồ trong 30 ngày, nếu không sẽ bị hủy | sửa miễn phí 30 ngày; trả tiền trong 30 ngày | zlikvidovat = hủy bỏ.
Autoservis: „Výměna pneumatik bez objednání jen do 10 hodin.“ | Thay lốp không hẹn trước thì… | chỉ trước 10 giờ | sau 10 giờ; không được | bez objednání = không hẹn.
Kadeřnice zákaznici: „Zakloňte hlavu.“ Co má zákaznice udělat? | Khách phải làm gì? | ngả đầu ra sau | cúi đầu; quay đầu sang trái | zaklonit = ngả ra sau.
# listen
Posaďte se, prosím. Kolega přijde za pět minut. | Za jak dlouho přijde kolega? | Bao lâu đồng nghiệp đến? | za 5 minut | za 15 minut; hned | za pět minut. | Mời anh/chị ngồi. Đồng nghiệp tôi năm phút nữa đến.
Kabát bude z čistírny hotový ve čtvrtek odpoledne. | Kdy bude kabát hotový? | Khi nào áo xong? | ve čtvrtek odpoledne | ve středu ráno; v pátek | čtvrtek odpoledne. | Áo khoác giặt khô xong vào chiều thứ Năm.
Nezapomeňte si vzít účtenku, bez ní boty nevydáme. | Co musí mít? | Phải có gì? | účtenku | pas; peníze předem | bez účtenky nevydáme. | Đừng quên lấy phiếu, không có phiếu chúng tôi không trả giày.
Chtěla bych se objednat na manikúru a pedikúru na sobotu. | Na co se objednává? | Đặt lịch làm gì? | manikúru a pedikúru | střih a barvení; masáž | manikúru a pedikúru. | Tôi muốn đặt lịch làm móng tay và móng chân vào thứ Bảy.
Vyměníme olej a zkontrolujeme brzdy, bude to stát asi tři tisíce. | Kolik to bude stát? | Bao nhiêu tiền? | asi 3 000 Kč | asi 300 Kč; asi 13 000 Kč | tři tisíce. | Chúng tôi sẽ thay dầu và kiểm tra phanh, giá khoảng ba nghìn.
# table: Rozkazovací způsob
Infinitiv | oni (přítomný) | ty! | vy!
dělat | dělají | dělej | dělejte
čekat | čekají | čekej | čekejte
psát | píšou | piš | pište
mluvit | mluví | mluv | mluvte
jít | jdou | jdi | jděte
přijít | přijdou | přijď | přijďte
podepsat | podepíšou | podepiš | podepište
# table: Ve službách – užitečné věty
Zákazník | Služba
Chtěla bych se objednat. | Na kdy? Na jakou službu?
Kolik to bude stát? | Asi pět set korun.
Kdy to bude hotové? | Zítra odpoledne.
Můžu platit kartou? | Ano, samozřejmě.
# dialog: V kadeřnictví
Kadeřnice: Dobrý den, posaďte se. Co to bude? | Chào chị, mời ngồi. Chị làm gì ạ?
Zákaznice: Jen zkrátit konečky a foukanou. | Chỉ tỉa ngọn và sấy tạo kiểu.
Kadeřnice: Nejdřív vám umyju vlasy. Zakloňte hlavu. | Trước hết tôi gội đầu. Chị ngả đầu ra sau.
Zákaznice: Voda je trochu horká. | Nước hơi nóng.
Kadeřnice: Promiňte, už je to lepší? | Xin lỗi, giờ ổn hơn chưa?
Zákaznice: Ano, děkuju. | Vâng, cảm ơn.
# read: Ceník a podmínky salonu
Objednávejte se telefonicky nebo online. Pokud nemůžete přijít, zrušte termín nejpozději 24 hodin předem. Při zpoždění více než 15 minut můžeme termín zkrátit. Platit můžete hotově nebo kartou. Dárkové poukazy platí 6 měsíců.
# readvi
Đặt lịch qua điện thoại hoặc trực tuyến. Nếu không đến được, hãy hủy lịch chậm nhất 24 giờ trước. Đến trễ hơn 15 phút có thể bị rút ngắn thời gian làm. Có thể trả tiền mặt hoặc thẻ. Phiếu quà tặng có hạn 6 tháng.
# rq
Kdy nejpozději zrušit termín? | Hủy lịch chậm nhất khi nào? | 24 hodin předem | hodinu předem; týden předem | 24 hodin předem.
Co se stane při zpoždění 20 minut? | Trễ 20 phút thì sao? | termín může být kratší | musíte zaplatit dvakrát; nic | zkrátit termín.
Jak dlouho platí poukaz? | Phiếu quà tặng hạn bao lâu? | 6 měsíců | rok; měsíc | 6 měsíců.
`)

export const A2B = [plural, genitiv, instr, dates, services]
