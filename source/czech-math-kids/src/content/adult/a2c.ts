// A2 – bài bổ sung (tiếp): cách 2 số nhiều – mua sắm, so sánh – du lịch, cách 3, đại từ nhân xưng – cơ quan, ngày lễ – lời chúc
import { adultLesson } from './engine'

const shopping = adultLesson({
  id: 'cza2-shopping', cefr: 'A2', icon: '🛍️', title: { cs: 'Nakupování – genitiv množného čísla', vi: 'Mua sắm – cách 2 số nhiều' },
  theory: [
    { cs: 'pět rohlíků, deset korun, šest jablek, hodně lidí', vi: 'Sau số ≥ 5, „hodně, málo, kolik, několik“ dùng cách 2 số nhiều.' },
    { cs: 'rohlík → rohlíků · koruna → korun · jablko → jablek', vi: 'Đuôi: đực -ů; cái -a → bỏ -a (korun, žen); trung -o → bỏ -o (jablek, aut – có thể thêm -e-).' },
    { cs: 'ulice → ulic · místnost → místností · nádraží → nádraží', vi: 'Cái -e → bỏ -e (ulic, lžic); cái phụ âm → -í; trung -í giữ nguyên.' },
    { cs: 'obchod s potravinami, drogerie, lékárna, trh, e-shop', vi: 'Các loại cửa hàng. Mua online: e-shop, doručení (giao hàng), výdejní místo (điểm nhận hàng).' },
    { cs: 'Kolik to stojí? Máte to levnější? Můžu to vyměnit?', vi: 'Mẫu câu mua sắm, đổi trả.' },
  ],
  phrases: [
    { cs: 'Prosím deset rohlíků a pět jogurtů.', vi: 'Cho tôi 10 bánh mì que và 5 hộp sữa chua.' },
    { cs: 'Kolik stojí kilo jablek?', vi: '1 kí táo giá bao nhiêu?' },
    { cs: 'V obchodě bylo hodně lidí.', vi: 'Trong cửa hàng có nhiều người.' },
    { cs: 'Chtěl bych to vyměnit za jinou velikost.', vi: 'Tôi muốn đổi sang cỡ khác.' },
  ],
  remember: { cs: '5+ / hodně / kolik + 2. pád množného čísla', vi: 'rohlíků · korun · jablek · lidí · dětí' },
  tip: 'Đọc hóa đơn siêu thị và tờ khuyến mãi: chỗ nào có số lớn hơn 4 thì chú ý đuôi danh từ.',
}, `
# words
potraviny | thực phẩm, cửa hàng thực phẩm
drogerie | cửa hàng hóa mỹ phẩm | 🧴
trh | chợ
tržnice | chợ (có mái)
e-shop | cửa hàng online | 💻
doručení | giao hàng | 🚚
výdejní místo | điểm nhận hàng
zásilka | bưu kiện, đơn hàng | 📦
nákupní košík | giỏ hàng | 🧺
vozík | xe đẩy | 🛒
pokladna | quầy thanh toán
samoobslužná pokladna | quầy tự thanh toán
účtenka | biên lai
vrátit | trả lại
vyměnit | đổi
záruka | bảo hành
reklamace | khiếu nại hàng lỗi
akce | khuyến mãi
výprodej | xả hàng
zboží | hàng hóa
zákazník | khách hàng
prodavač | người bán hàng
# easy
pět ___ (rohlík) | năm ___ | rohlíků | rohlíky; rohlík | 5+ → -ů.
deset ___ (koruna) | mười ___ | korun | koruny; korunu | cái -a → bỏ -a.
šest ___ (jablko) | sáu ___ | jablek | jablka; jablko | trung -o → jablek.
Kolik ___ tam bylo? (člověk) | Có bao nhiêu người ở đó? | lidí | lidé; člověk | člověk → lidé → lidí.
hodně ___ (dítě) | nhiều ___ | dětí | děti; dítě | děti → dětí.
Mýdlo a šampon koupím v ___. | Xà phòng, dầu gội mua ở ___. | drogerii | lékárně; papírnictví | drogerie.
Ovoce od farmářů koupím na ___. | Hoa quả của nông dân mua ở ___. | trhu | poště; úřadě | trh.
Zboží z internetu: ___ | Hàng mua trên mạng: ___ | e-shop | tržnice; trafika | e-shop.
Balík si vyzvednu na ___. | Tôi nhận bưu kiện ở ___. | výdejním místě | pokladně; vozíku | výdejní místo.
„Výprodej“ znamená… | „Výprodej“ nghĩa là… | xả hàng, bán giảm giá mạnh | hàng mới về; hết hàng | výprodej.
# medium
osm ___ (jogurt) | tám ___ | jogurtů | jogurty; jogurtu | đực → -ů.
pět ___ (lžíce) | năm ___ | lžic | lžíce; lžicí | cái -e → bỏ -e: lžic.
dvacet ___ (žena) | hai mươi ___ | žen | ženy; ženu | ženy → žen.
několik ___ (den) | vài ___ | dní | dny; den | dny → dní/dnů.
málo ___ (peníze) | ít ___ | peněz | peníze; penězi | peníze → peněz.
Kolik stojí kilo ___? (rajče) | 1 kí cà chua giá bao nhiêu? | rajčat | rajčata; rajče | rajčata → rajčat.
V obchodě je hodně ___. (zákazník) | Trong cửa hàng nhiều ___. | zákazníků | zákazníci; zákazník | → -ů.
Chci tu bundu ___ za jinou barvu. | Tôi muốn ___ áo sang màu khác. | vyměnit | vrátit se; prodat | vyměnit za.
Na pračku je ___ dva roky. | Máy giặt bảo hành 2 năm. | záruka | sleva; výprodej | záruka.
Platím na ___ pokladně, není tam fronta. | Tôi trả ở quầy ___, không phải xếp hàng. | samoobslužné | zavřené; prázdné | samoobslužná = tự phục vụ.
# hard
Vyberte správně. | Chọn đúng. | Koupila jsem pět kilo brambor. | Koupila jsem pět kila brambory.; Koupila jsem pět kil bramborů. | pět kilo brambor.
Vyberte správně. | Chọn đúng. | Na kurzu je dvanáct studentů. | Na kurzu je dvanáct studenti.; Na kurzu jsou dvanáct student. | 12 → studentů.
E-shop: „Zboží můžete vrátit do 14 dnů bez udání důvodu.“ znamená… | Câu này nghĩa là… | trả hàng trong 14 ngày không cần lý do | đổi hàng trong 14 tháng; trả hàng chỉ khi hàng lỗi | bez udání důvodu.
„Doprava zdarma nad 1 500 Kč“ – objednáte za 1 200 Kč. Platíte dopravu? | Đơn 1 200 Kč có phải trả phí ship? | ano | ne; jen polovinu | Chỉ miễn phí từ 1 500 Kč.
„Zásilka je připravena k vyzvednutí, úložní doba 7 dní.“ | Bạn phải… | đến lấy hàng trong 7 ngày | đợi 7 ngày nữa; trả tiền trong 7 ngày | úložní doba = thời gian giữ hàng.
Doplňte: V supermarketu je mnoho ___. (regál) | Siêu thị có nhiều kệ hàng. | regálů | regály; regál | mnoho + 2 pl.
# listen
Prosím deset deka šunky a šest rohlíků. | Kolik rohlíků chce? | Muốn mấy bánh mì que? | šest | deset; dva | šest rohlíků. | Cho tôi một lạng giăm bông và sáu cái bánh mì rohlík.
Kilo jablek stojí třicet devět korun. | Kolik stojí kilo jablek? | 1 kí táo giá bao nhiêu? | 39 Kč | 93 Kč; 30 Kč | třicet devět. | Một ký táo giá ba mươi chín korun.
Vaše zásilka bude doručena zítra mezi desátou a dvanáctou. | Kdy přijde zásilka? | Khi nào hàng đến? | zítra 10–12 | dnes 10–12; zítra 12–14 | mezi desátou a dvanáctou. | Bưu kiện của anh sẽ được giao ngày mai từ mười đến mười hai giờ.
Tuhle bundu vám vyměníme jen s účtenkou. | Co je potřeba k výměně? | Đổi hàng cần gì? | účtenka | pas; karta | jen s účtenkou. | Chiếc áo khoác này chỉ đổi được khi có hóa đơn.
V sobotu bylo v obchodním centru strašně moc lidí. | Kolik lidí tam bylo? | Có bao nhiêu người? | hodně | málo; nikdo | strašně moc lidí. | Thứ Bảy trung tâm thương mại đông khủng khiếp.
# table: Genitiv množného čísla
Rod | 1. pád mn. č. | 2. pád mn. č. | Příklad
mužský | rohlíky, studenti | rohlíků, studentů | pět rohlíků
ženský -a | koruny, ženy | korun, žen | deset korun
ženský -e | lžíce, ulice | lžic, ulic | šest lžic
ženský souhl. | místnosti | místností | pět místností
střední -o | jablka, auta | jablek, aut | šest jablek
střední -í | nádraží | nádraží | pět nádraží
nepravidelné | lidé, děti, peníze | lidí, dětí, peněz | hodně lidí
# table: Kolik?
1 | 2–4 | 5 a víc / hodně
jeden jogurt | dva jogurty | pět jogurtů
jedna koruna | dvě koruny | pět korun
jedno jablko | dvě jablka | pět jablek
# dialog: Reklamace v e-shopu (telefon)
Operátorka: Zákaznická linka, dobrý den. | Tổng đài khách hàng, xin chào.
Lien: Dobrý den, objednala jsem pět triček, ale přišla jen tři. | Chào chị, tôi đặt 5 áo phông nhưng chỉ nhận được 3.
Operátorka: Máte číslo objednávky? | Chị có mã đơn hàng không?
Lien: Ano, 4521. | Có, 4521.
Operátorka: Omlouvám se, dva kusy pošleme zítra zdarma. | Xin lỗi, chúng tôi sẽ gửi 2 chiếc còn lại vào ngày mai miễn phí.
Lien: Děkuji. | Cảm ơn.
# read: Obchodní podmínky
Objednávky odesíláme do dvou pracovních dnů. Doprava na výdejní místo stojí 49 Kč, na adresu 99 Kč. Nad 1 500 Kč je doprava zdarma. Zboží můžete vrátit do 14 dnů. Peníze vrátíme převodem na účet do 30 dnů.
# readvi
Đơn hàng được gửi trong vòng 2 ngày làm việc. Giao tới điểm nhận hàng 49 Kč, tới địa chỉ 99 Kč. Trên 1 500 Kč miễn phí giao hàng. Có thể trả hàng trong 14 ngày. Tiền được hoàn bằng chuyển khoản trong 30 ngày.
# rq
Kolik stojí doprava na adresu? | Giao tới địa chỉ giá bao nhiêu? | 99 Kč | 49 Kč; zdarma | na adresu 99 Kč.
Do kdy můžete zboží vrátit? | Trả hàng trong bao lâu? | do 14 dnů | do 30 dnů; do 2 dnů | do 14 dnů.
Jak vrátí peníze? | Hoàn tiền thế nào? | převodem na účet | hotově; poukázkou | převodem.
`)

const travel = adultLesson({
  id: 'cza2-travel', cefr: 'A2', icon: '🚗', title: { cs: 'Cestování, auto a srovnání', vi: 'Đi lại, ô tô và so sánh' },
  theory: [
    { cs: 'rychlý → rychlejší → nejrychlejší', vi: 'So sánh hơn: -ejší/-ější (rychlejší); nhất: nej- + so sánh hơn (nejrychlejší).' },
    { cs: 'levný → levnější · drahý → dražší · velký → větší · malý → menší · dobrý → lepší · špatný → horší', vi: 'Một số dạng bất quy tắc phải học thuộc.' },
    { cs: 'Vlak je rychlejší než autobus.', vi: 'Hơn: … než … (Tàu nhanh hơn xe buýt).' },
    { cs: 'Jedu autem / vlakem / autobusem / letadlem.', vi: 'Phương tiện: cách 7 không có giới từ.' },
    { cs: 'řidičský průkaz, technický průkaz, zelená karta, dálniční známka', vi: 'Giấy tờ xe khi cảnh sát kiểm tra: bằng lái, giấy đăng ký xe, thẻ bảo hiểm, tem cao tốc (điện tử).' },
  ],
  phrases: [
    { cs: 'Dobrý den, silniční kontrola. Doklady, prosím.', vi: 'Xin chào, kiểm tra giao thông. Xin giấy tờ.' },
    { cs: 'Vlakem je to pomalejší, ale levnější.', vi: 'Đi tàu chậm hơn nhưng rẻ hơn.' },
    { cs: 'Potřebuju přezout pneumatiky na zimní.', vi: 'Tôi cần thay lốp mùa đông.' },
    { cs: 'Kde je nejbližší čerpací stanice?', vi: 'Trạm xăng gần nhất ở đâu?' },
  ],
  remember: { cs: 'lepší · horší · větší · menší · dražší', vi: '… než … = … hơn …; nej- = nhất' },
  tip: 'Khi so sánh hai lựa chọn (tàu hay ô tô, căn hộ này hay kia), nói to bằng mẫu „X je … než Y“.',
}, `
# words
řidič | tài xế | 🧑‍✈️
řidičský průkaz | bằng lái xe | 🪪
technický průkaz | giấy đăng ký xe
dálniční známka | tem đường cao tốc
pojištění auta | bảo hiểm xe
čerpací stanice | trạm xăng | ⛽
benzín | xăng
nafta | dầu diesel
pneumatika | lốp xe
nehoda | tai nạn | 💥
pokuta | tiền phạt
rychlost | tốc độ
dálnice | đường cao tốc | 🛣️
parkoviště | bãi đỗ xe | 🅿️
letadlo | máy bay | ✈️
letiště | sân bay
zavazadlo | hành lý | 🧳
jízdenka | vé xe
letenka | vé máy bay | 🎫
zpoždění | sự chậm trễ
rychlejší | nhanh hơn
levnější | rẻ hơn
lepší | tốt hơn
horší | tệ hơn
# easy
rychlý → ___ | nhanh → nhanh hơn | rychlejší | rychlý víc; rychlenší | -ejší.
levný → ___ | rẻ → rẻ hơn | levnější | levnší; víc levný | -ější.
dobrý → ___ | tốt → tốt hơn | lepší | dobřejší; dobrější | Bất quy tắc: lepší.
špatný → ___ | tệ → tệ hơn | horší | špatnější; horčí | Bất quy tắc: horší.
velký → ___ | lớn → lớn hơn | větší | velkější; víc velký | větší.
malý → ___ | nhỏ → nhỏ hơn | menší | malejší; malší | menší.
drahý → ___ | đắt → đắt hơn | dražší | drahější; drahší | dražší.
Benzín kupuju na ___. | Mua xăng ở ___. | čerpací stanici | parkovišti; letišti | čerpací stanice.
Letadla startují z ___. | Máy bay cất cánh từ ___. | letiště | nádraží; parkoviště | letiště.
Na dálnici potřebuju ___. | Đi cao tốc cần ___. | dálniční známku | letenku; zavazadlo | dálniční známka.
# medium
Vlak je ___ než autobus. (rychlý) | Tàu ___ xe buýt. | rychlejší | rychlý; nejrychlejší | … než … → so sánh hơn.
Letadlo je ___ dopravní prostředek. (rychlý) | Máy bay là phương tiện ___. | nejrychlejší | rychlejší; rychlý | nhất → nej-.
Tohle auto je ___ než moje. (drahý) | Ô tô này ___ của tôi. | dražší | drahější; drahé | dražší.
Je to ___ hotel ve městě. (dobrý) | Đây là khách sạn ___ thành phố. | nejlepší | lepší; nejdobřejší | nej + lepší.
Jedu do Vídně ___. (vlak) | Tôi đi Vienna bằng ___. | vlakem | vlak; ve vlaku | cách 7.
Policista: „Ukažte mi řidičský ___.“ | Cảnh sát: „Cho xem bằng ___.“ | průkaz | pas; průkazem | řidičský průkaz.
Jel jsem moc rychle a dostal jsem ___. | Tôi chạy quá nhanh và bị ___. | pokutu | letenku; nehodu | pokuta = phạt.
Letadlo má dvě hodiny ___. | Máy bay trễ hai tiếng. | zpoždění | rychlost; zavazadlo | zpoždění.
V zimě musím mít zimní ___. | Mùa đông phải có lốp ___. | pneumatiky | známky; letenky | zimní pneumatiky.
Je to ___ cesta, ale je kratší. (špatný) | Đường ___ nhưng ngắn hơn. | horší | špatnější; nejhorší | so sánh: horší.
# hard
Vyberte správně. | Chọn đúng. | Praha je větší než Brno. | Praha je velkější než Brno.; Praha je víc velká jak Brno. | větší než.
Vyberte správně. | Chọn đúng. | Tohle je nejlevnější letenka. | Tohle je nejlevnější než letenka.; Tohle je levnějsí letenka nej. | nejlevnější.
Policie: „Máte u sebe technický průkaz a zelenou kartu?“ Co chtějí? | Cảnh sát muốn gì? | giấy đăng ký xe và thẻ bảo hiểm | bằng lái và hộ chiếu; tiền phạt | technický průkaz + zelená karta.
„Povinnost zimních pneumatik od 1. 11. do 31. 3. při zimních podmínkách“ znamená… | Câu này nghĩa là… | từ 1/11 đến 31/3 khi đường có điều kiện mùa đông phải dùng lốp đông | lốp đông cả năm; lốp đông chỉ tháng 1 | povinnost.
„Max. rychlost v obci 50 km/h“ – jedete 70 km/h. | Bạn chạy 70 km/h trong khu dân cư. | dostanete pokutu | je to v pořádku; musíte jet rychleji | překročení rychlosti.
Při nehodě se zraněním voláte ___. | Tai nạn có người bị thương gọi ___. | 155 a 158 (nebo 112) | jen pojišťovnu; 150 | cấp cứu + cảnh sát.
# listen
Vlakem je to do Prahy pomalejší, ale mnohem levnější než autem. | Proč jede vlakem? | Tại sao đi tàu? | je to levnější | je to rychlejší; nemá řidičák | levnější. | Đi Praha bằng tàu chậm hơn nhưng rẻ hơn nhiều so với đi ô tô.
Silniční kontrola. Váš řidičský průkaz a technický průkaz, prosím. | Co chce policista? | Cảnh sát cần gì? | řidičák a technický průkaz | pas a vízum; pojištění domu | řidičský + technický. | Kiểm tra giao thông. Xin xuất trình bằng lái và giấy đăng ký xe.
Let do Hanoje má zpoždění tři hodiny. | Kolik hodin zpoždění? | Trễ mấy tiếng? | tři | dvě; třináct | tři hodiny. | Chuyến bay đi Hà Nội bị trễ ba tiếng.
Nejbližší čerpací stanice je za dva kilometry. | Jak daleko je benzínka? | Trạm xăng cách bao xa? | 2 km | 12 km; 20 km | dva kilometry. | Trạm xăng gần nhất cách đây hai cây số.
Zimní pneumatiky musíte mít od listopadu do března. | Kdy musí mít zimní pneumatiky? | Khi nào bắt buộc lốp đông? | od listopadu do března | od října do dubna; celý rok | listopad–březen. | Phải dùng lốp mùa đông từ tháng Mười một đến tháng Ba.
# table: Stupňování přídavných jmen
1. stupeň | 2. stupeň | 3. stupeň
rychlý | rychlejší | nejrychlejší
levný | levnější | nejlevnější
dobrý | lepší | nejlepší
špatný | horší | nejhorší
velký | větší | největší
malý | menší | nejmenší
drahý | dražší | nejdražší
dlouhý | delší | nejdelší
# table: Silniční kontrola – doklady
Doklad | Tiếng Việt
řidičský průkaz | bằng lái
technický průkaz (osvědčení o registraci) | đăng ký xe
zelená karta / doklad o pojištění | bảo hiểm trách nhiệm
občanský průkaz / pas / povolení k pobytu | giấy tờ tùy thân
# dialog: Silniční kontrola
Policista: Dobrý den, silniční kontrola. Doklady, prosím. | Chào anh, kiểm tra giao thông. Giấy tờ.
Quan: Dobrý den. Tady je řidičák a technický průkaz. | Chào anh. Đây là bằng lái và đăng ký xe.
Policista: Víte, jak rychle jste jel? | Anh biết anh chạy bao nhanh không?
Quan: Asi šedesát? | Khoảng 60?
Policista: Sedmdesát dva. V obci je maximum padesát. Pokuta je dva tisíce. | 72. Trong khu dân cư tối đa 50. Phạt 2 000.
Quan: Můžu zaplatit kartou? | Tôi trả bằng thẻ được không?
# read: Srovnání cesty do Prahy
Z Českých Budějovic do Prahy můžete jet autem, vlakem nebo autobusem. Autem je to nejrychlejší, asi dvě hodiny, ale benzín a parkování jsou drahé. Autobus jede dvě a čtvrt hodiny a je nejlevnější. Vlak je pomalejší, ale pohodlnější – můžete pracovat nebo spát.
# readvi
Từ České Budějovice đến Praha có thể đi ô tô, tàu hoặc xe buýt. Ô tô nhanh nhất, khoảng 2 tiếng, nhưng xăng và đỗ xe đắt. Xe buýt mất 2 tiếng 15 phút và rẻ nhất. Tàu chậm hơn nhưng thoải mái hơn – có thể làm việc hoặc ngủ.
# rq
Co je nejlevnější? | Cách nào rẻ nhất? | autobus | auto; vlak | autobus je nejlevnější.
Co je nejrychlejší? | Cách nào nhanh nhất? | auto | vlak; autobus | autem nejrychlejší.
Proč je vlak dobrý? | Tàu tốt vì sao? | je pohodlnější | je nejrychlejší; je zdarma | pohodlnější.
`)

const dativ = adultLesson({
  id: 'cza2-dativ', cefr: 'A2', icon: '🎁', title: { cs: 'Dativ – komu? čemu?', vi: 'Cách 3 – cho ai? đến chỗ ai?' },
  theory: [
    { cs: 'dát, poslat, koupit, volat, pomáhat, psát, říct + komu', vi: 'Động từ „cho ai/gọi ai/giúp ai“ dùng cách 3: Volám mámě. Pomáhám synovi.' },
    { cs: 'k, kvůli, díky, proti + 3. pád', vi: 'Giới từ cách 3: k lékaři (đến chỗ bác sĩ), kvůli nemoci (vì bệnh), díky vám (nhờ anh/chị).' },
    { cs: 'pan → panu / Novákovi · žena → ženě · dítě → dítěti', vi: 'Đuôi: đực người -ovi (hoặc -u), cái -e/-ě/-i, trung -u/-i.' },
    { cs: 'Je mi zima. Líbí se mi to. Chutná mi to.', vi: 'Cảm giác/thích dùng cách 3 của đại từ: mi/mně (tôi), ti (bạn), mu (anh ấy), jí (cô ấy).' },
    { cs: 'Jak se ti daří? – Daří se mi dobře.', vi: 'Hỏi thăm: „Dạo này thế nào?“ – „Ổn.“' },
  ],
  phrases: [
    { cs: 'Zavolám paní učitelce a omluvím syna.', vi: 'Tôi sẽ gọi cô giáo và xin phép cho con trai nghỉ.' },
    { cs: 'Kup tatínkovi dárek k narozeninám.', vi: 'Mua quà sinh nhật cho bố đi.' },
    { cs: 'Ten střih se mi moc líbí.', vi: 'Tôi rất thích kiểu cắt này.' },
    { cs: 'Jdu k doktorovi kvůli bolesti zad.', vi: 'Tôi đi bác sĩ vì đau lưng.' },
  ],
  remember: { cs: 'komu? → mámě, synovi, dítěti, mi/ti/mu/jí', vi: 'k + chỗ của người: k lékaři, k babičce' },
  tip: 'Câu „Líbí se mi…“ và „Chutná mi…“ cực hay dùng. Tập nói 5 điều bạn thích ở Séc.',
  mistakes: ['„Já líbím to“ → đúng „Líbí se mi to“.', '„Jdu k lékař“ → đúng „Jdu k lékaři“.'],
}, `
# words
dát | đưa, cho
poslat | gửi
pomáhat | giúp
volat | gọi điện
radit | khuyên
věřit | tin
děkovat | cảm ơn
líbit se | thích (vẻ ngoài)
chutnat | ngon (với ai)
dařit se | ổn, suôn sẻ
patřit | thuộc về
k / ke | đến chỗ
kvůli | vì
díky | nhờ
proti | chống, đối diện
mi / mně | cho tôi
ti | cho bạn
mu | cho anh ấy
jí | cho cô ấy
nám | cho chúng tôi
vám | cho anh/chị (lịch sự)
jim | cho họ
# easy
Volám ___. (máma) | Tôi gọi cho mẹ. | mámě | máma; mámu | máma → mámě.
Pomáhám ___. (syn) | Tôi giúp con trai. | synovi | syn; syna | đực người → -ovi.
Jdu k ___. (lékař) | Tôi đến bác sĩ. | lékaři | lékař; lékařem | k + 3.
Jedu k ___. (babička) | Tôi đến nhà bà. | babičce | babička; babičku | babička → babičce.
Děkuju ___. (vy) | Cảm ơn anh/chị. | vám | vás; vy | děkovat + 3.
Líbí se ___ to. (já) | Tôi thích cái đó. | mi | mě; já | líbit se + 3.
Chutná ___ to? (ty) | Bạn thấy ngon không? | ti | tě; ty | chutnat + 3.
Je ___ zima. (já) | Tôi lạnh. | mi | mě; já | Je mi zima.
Dám ___ dárek. (on) | Tôi tặng anh ấy quà. | mu | ho; on | on → mu.
Napíšu ___ e-mail. (ona) | Tôi viết email cho cô ấy. | jí | ji; ona | ona → jí.
# medium
Zavolám paní ___. (učitelka) | Tôi gọi cô giáo. | učitelce | učitelka; učitelku | -ka → -ce.
Pošlu peníze ___. (rodiče) | Tôi gửi tiền cho bố mẹ. | rodičům | rodiče; rodičů | số nhiều cách 3 → -ům.
Kvůli ___ jsme nepřišli. (déšť) | Vì mưa chúng tôi không đến. | dešti | déšť; deště | kvůli + 3.
Díky ___ jsem našel práci. (kamarád) | Nhờ bạn mà tôi tìm được việc. | kamarádovi | kamarád; kamaráda | díky + 3.
Jak se ___ daří? (vy) | Anh/chị dạo này thế nào? | vám | vás; vy | dařit se + 3.
Ten dort ___ moc chutnal. (my) | Bánh ngon lắm (với chúng tôi). | nám | nás; my | my → nám.
Komu patří ten telefon? – ___. (pan Novák) | Điện thoại của ai? – Của ông Novák. | Panu Novákovi | Pan Novák; Pana Nováka | patřit + 3.
Radím ___, ať jde k lékaři. (sestra) | Tôi khuyên chị gái nên đi bác sĩ. | sestře | sestra; sestru | sestra → sestře.
Ukážu ___ cestu. (oni) | Tôi chỉ đường cho họ. | jim | je; oni | oni → jim.
Nevěřím ___. (to) | Tôi không tin điều đó. | tomu | to; toho | věřit + 3.
# hard
Vyberte správně. | Chọn đúng. | Zítra půjdu k zubaři. | Zítra půjdu k zubař.; Zítra půjdu u zubaře. | k + zubaři.
Vyberte správně. | Chọn đúng. | Ta barva se mi nelíbí. | Ta barva nelíbím.; Já se nelíbí ta barva. | Líbí se mi / nelíbí se mi.
Vyberte správně. | Chọn đúng. | Koupila jsem dětem nové boty. | Koupila jsem děti nové boty.; Koupila jsem dětí nové boty. | děti → dětem (cách 3).
Paní učitelka: „Řekněte synovi, ať si přinese pastelky.“ Co máte udělat? | Bạn phải làm gì? | nhắc con mang bút màu | mua bút màu cho cô; gọi cho cô | říct synovi.
„Je mi líto.“ znamená… | „Je mi líto.“ nghĩa là… | Tôi rất tiếc. | Tôi lạnh.; Tôi vui. | líto = tiếc.
Doplňte: Proti ___ je lékárna. (nemocnice) | Đối diện bệnh viện là hiệu thuốc. | nemocnici | nemocnice; nemocnicí | proti + 3.
# listen
Zavolej prosím babičce, má dneska narozeniny. | Komu má zavolat? | Gọi cho ai? | babičce | dědovi; mámě | babičce. | Gọi điện cho bà nhé, hôm nay bà sinh nhật.
Díky sousedce jsme našli dobrou školku. | Kdo jim pomohl? | Ai đã giúp? | sousedka | učitelka; sestra | díky sousedce. | Nhờ chị hàng xóm mà chúng tôi tìm được trường mẫu giáo tốt.
Ten nový salon se mi moc líbí, je moderní. | Co se jí líbí? | Chị ấy thích gì? | nový salon | nový byt; nové auto | salon se mi líbí. | Tôi rất thích tiệm mới đó, rất hiện đại.
Kvůli nemoci jsem tři dny nebyl v práci. | Proč nebyl v práci? | Tại sao không đi làm? | kvůli nemoci | kvůli dovolené; kvůli dětem | nemoc = bệnh. | Vì bị ốm, tôi nghỉ làm ba ngày.
Synovi jsme koupili k narozeninám kolo. | Co dostal syn? | Con trai được gì? | kolo | telefon; boty | kolo. | Chúng tôi mua cho con trai xe đạp nhân sinh nhật.
# table: Dativ jednotného čísla
Rod | 1. pád | 3. pád
mužský živý | syn, pan Novák | synovi, panu Novákovi
mužský neživý | dům, obchod | domu, obchodu
ženský -a | máma, učitelka | mámě, učitelce
ženský -e / souhl. | nemocnice, kancelář | nemocnici, kanceláři
střední | město, dítě | městu, dítěti
# table: Osobní zájmena ve 3. pádu
já | ty | on | ona | my | vy | oni
mi / mně | ti / tobě | mu / jemu | jí | nám | vám | jim
# dialog: Dárek pro kolegyni
Hana: Jana má v pátek narozeniny. Co jí koupíme? | Thứ Sáu sinh nhật Jana. Mua gì cho cô ấy?
Lan: Líbí se jí květiny a čokoláda. | Cô ấy thích hoa và sô-cô-la.
Hana: A co poukaz do našeho salonu? | Hay phiếu quà tặng của tiệm mình?
Lan: To je dobrý nápad! Určitě jí to udělá radost. | Ý hay đấy! Chắc chắn cô ấy sẽ vui.
Hana: Napíšu kolegům, ať přispějí. | Tôi nhắn đồng nghiệp góp tiền.
# read: Poděkování
Milá paní učitelko, chtěli bychom Vám poděkovat za celý školní rok. Díky Vám se naše dcera naučila dobře číst a psát česky. Moc se jí ve škole líbilo. Přejeme Vám krásné prázdniny. Rodina Nguyenových
# readvi
Kính gửi cô giáo, chúng tôi muốn cảm ơn cô vì cả năm học. Nhờ cô mà con gái chúng tôi học đọc và viết tiếng Séc giỏi. Cháu rất thích đi học. Chúc cô kỳ nghỉ vui vẻ. Gia đình Nguyễn
# rq
Komu rodina děkuje? | Gia đình cảm ơn ai? | paní učitelce | ředitelce; lékařce | paní učitelko.
Co se dcera naučila? | Con gái học được gì? | číst a psát česky | plavat; hrát na klavír | číst a psát.
Líbilo se dceři ve škole? | Con gái có thích trường không? | ano, moc | ne; trochu | moc se jí líbilo.
`)

const pronouns = adultLesson({
  id: 'cza2-pronouns', cefr: 'A2', icon: '🧑‍💼', title: { cs: 'Osobní zájmena – na úřadech', vi: 'Đại từ nhân xưng – ở cơ quan' },
  theory: [
    { cs: 'já – mě – mi – mnou · ty – tě – ti – tebou', vi: 'Đại từ đổi theo cách. Ví dụ „tôi“: Vidí mě (cách 4), Dá mi (cách 3), Jde se mnou (cách 7).' },
    { cs: 'on – ho / jeho – mu / jemu – ním · ona – ji – jí – ní', vi: 'Sau giới từ dùng dạng có n-: pro něj, s ním, o ní, k nim.' },
    { cs: 'Vás / Vám (zdvořile)', vi: 'Ở cơ quan: Můžu vám pomoct? Zavoláme vám. Čekáme na vás.' },
    { cs: 'úřad práce, matrika, sociální odbor, ČSSZ, policie', vi: 'Cơ quan: văn phòng việc làm, hộ tịch, phòng xã hội, bảo hiểm xã hội, cảnh sát.' },
  ],
  phrases: [
    { cs: 'Můžete mi to vysvětlit?', vi: 'Anh/chị giải thích cho tôi được không?' },
    { cs: 'Pošleme vám to poštou.', vi: 'Chúng tôi sẽ gửi cho anh/chị qua bưu điện.' },
    { cs: 'Můj manžel tu není, můžu to podepsat za něj?', vi: 'Chồng tôi không ở đây, tôi ký thay được không?' },
    { cs: 'Přijdu s ní zítra.', vi: 'Mai tôi đến cùng cô ấy.' },
  ],
  remember: { cs: 'mě · mi · mnou · ho · mu · ní · nim', vi: 'Sau giới từ: pro něj, s ním, o ní, k nim' },
  tip: 'Học thuộc bảng đại từ – không có mẹo nào khác. Mỗi ngày đọc to một hàng của bảng.',
}, `
# words
úřad práce | văn phòng việc làm
matrika | phòng hộ tịch
sociální odbor | phòng xã hội
ČSSZ | cơ quan BHXH
příspěvek | trợ cấp
podpora | hỗ trợ, trợ cấp
dávka | khoản trợ cấp
přídavek na dítě | trợ cấp con nhỏ
rodičovský příspěvek | trợ cấp nuôi con
mateřská | trợ cấp thai sản
důchod | lương hưu
žadatel | người nộp đơn
úředník | nhân viên cơ quan
přepážka | quầy giao dịch
plná moc | giấy ủy quyền
mě | tôi (cách 4)
mi | cho tôi (cách 3)
mnou | với tôi (cách 7)
ho | anh ấy (cách 4)
ji | cô ấy (cách 4)
je | họ (cách 4)
nás | chúng tôi (cách 4)
# easy
Vidíš ___? (já) | Bạn thấy tôi không? | mě | mi; mnou | cách 4: mě.
Dej ___ to. (já) | Đưa nó cho tôi. | mi | mě; mnou | cách 3: mi.
Pojď se ___. (já) | Đi với tôi. | mnou | mě; mi | s + 7: mnou.
Znáš ___? (on) | Bạn biết anh ấy không? | ho | mu; on | cách 4: ho.
Znáš ___? (ona) | Bạn biết cô ấy không? | ji | jí; ona | cách 4: ji.
Zavolám ___. (vy) | Tôi sẽ gọi anh/chị. | vám | vás; vy | volat + 3: vám.
Čekám na ___. (vy) | Tôi đợi anh/chị. | vás | vám; vy | na + 4: vás.
Mluvím s ___. (on) | Tôi nói với anh ấy. | ním | ho; mu | s + 7: ním.
Mateřskou dostává ___. | Trợ cấp thai sản dành cho ___. | matka po porodu | důchodce; student | mateřská.
Rodný list vydává ___. | Giấy khai sinh do ___ cấp. | matrika | úřad práce; policie | matrika.
# medium
Ten dárek je pro ___. (on) | Quà này cho anh ấy. | něj | ho; mu | sau giới từ: pro něj.
Mluvili jsme o ___. (ona) | Chúng tôi nói về cô ấy. | ní | ji; jí | o + 6: ní.
Jdu k ___. (oni) | Tôi đến chỗ họ. | nim | jim; je | k + 3 sau giới từ: nim.
Pomůžete ___? (my) | Anh/chị giúp chúng tôi nhé? | nám | nás; my | pomoct + 3.
Můžete ___ to vysvětlit? (já) | Giải thích cho tôi được không? | mi | mě; mnou | vysvětlit komu → mi.
Úřednice ___ dala formulář. (my) | Nhân viên đưa chúng tôi mẫu đơn. | nám | nás; námi | dát komu.
Pošleme ___ rozhodnutí. (vy) | Chúng tôi sẽ gửi quyết định cho anh/chị. | vám | vás; vámi | poslat komu.
Manžel tu není, podepíšu to za ___. | Chồng tôi không có ở đây, tôi ký thay ___. | něj | ho; mu | za + 4 sau giới từ: něj.
Přídavek na dítě vyřizuje ___. | Trợ cấp con nhỏ do ___ giải quyết. | úřad práce | matrika; finanční úřad | Úřad práce ČR.
Starobní důchod vyplácí ___. | Lương hưu do ___ chi trả. | ČSSZ | úřad práce; banka sama | ČSSZ.
# hard
Vyberte správně. | Chọn đúng. | Můžete mi zavolat zítra? | Můžete mě zavolat zítra?; Můžete mnou zavolat zítra? | zavolat komu → mi.
Vyberte správně. | Chọn đúng. | Přišla jsem s ním. | Přišla jsem s ho.; Přišla jsem s mu. | s + ním.
Vyberte správně. | Chọn đúng. | Čekáme na ně už hodinu. | Čekáme na jim už hodinu.; Čekáme na oni už hodinu. | na + ně (họ, cách 4 sau giới từ).
„Plná moc“ potřebujete, když… | Cần giấy ủy quyền khi… | người khác làm thủ tục thay bạn | bạn tự đến; bạn mất hộ chiếu | plná moc = ủy quyền.
„Žádost podává zákonný zástupce dítěte.“ Kdo podá žádost za dítě? | Ai nộp đơn thay trẻ? | rodič nebo opatrovník | učitel; samo dítě | zákonný zástupce.
Úředník: „Dostavte se k nám osobně.“ znamená… | Câu này nghĩa là… | hãy đến trực tiếp | gửi qua email; gọi điện | dostavit se = có mặt.
# listen
Paní úřednice mi řekla, že mi pošlou rozhodnutí poštou. | Jak dostane rozhodnutí? | Nhận quyết định bằng cách nào? | poštou | e-mailem; osobně | poštou. | Chị cán bộ nói với tôi là quyết định sẽ được gửi qua bưu điện.
Manžel je nemocný, přišla jsem místo něj s plnou mocí. | Proč přišla místo manžela? | Tại sao đến thay chồng? | manžel je nemocný | manžel je v práci; manžel nemá čas | je nemocný. | Chồng tôi bị ốm, tôi đến thay anh ấy với giấy ủy quyền.
Na úřadu práce mi poradili, kde hledat kurz. | Kde jí poradili? | Ai khuyên cô ấy? | na úřadu práce | na matrice; na policii | úřad práce. | Ở phòng lao động người ta chỉ cho tôi chỗ tìm khóa học.
S ní jsem mluvil včera, s ním zítra. | S kým bude mluvit zítra? | Mai nói với ai? | s ním | s ní; s nimi | s ním zítra. | Với cô ấy tôi nói hôm qua, với anh ấy thì ngày mai.
Rodný list dítěte si vyzvedněte na matrice za dva týdny. | Kde si vyzvedne rodný list? | Lấy giấy khai sinh ở đâu? | na matrice | v porodnici; na úřadu práce | matrika. | Giấy khai sinh của bé lấy ở phòng hộ tịch sau hai tuần.
# table: Osobní zájmena v pádech
Pád | já | ty | on | ona | my | vy | oni
1. | já | ty | on | ona | my | vy | oni
2. | mě | tě | ho (něj) | jí (ní) | nás | vás | jich (nich)
3. | mi (mně) | ti (tobě) | mu (němu) | jí (ní) | nám | vám | jim (nim)
4. | mě | tě | ho (něj) | ji (ni) | nás | vás | je (ně)
6. | o mně | o tobě | o něm | o ní | o nás | o vás | o nich
7. | mnou | tebou | jím (ním) | jí (ní) | námi | vámi | jimi (nimi)
# table: Kam s žádostí?
Žádost | Úřad
podpora v nezaměstnanosti, přídavek na dítě | úřad práce
rodný list, oddací list, úmrtní list | matrika
důchod, nemocenská (zaměstnanci) | ČSSZ / OSSZ
občanský průkaz, pas (občané ČR) | obecní úřad (ORP)
# dialog: Na úřadu práce
Úřednice: Dobrý den, jak vám můžu pomoct? | Chào chị, tôi giúp được gì?
Nga: Dobrý den. Chci požádat o přídavek na dítě. | Chào chị. Tôi muốn xin trợ cấp con nhỏ.
Úřednice: Máte s sebou rodný list dítěte a potvrzení o příjmech? | Chị có mang giấy khai sinh của con và xác nhận thu nhập không?
Nga: Rodný list ano, potvrzení mi zaměstnavatel ještě nedal. | Giấy khai sinh có, xác nhận thì chủ chưa đưa.
Úřednice: Donesete nám ho do patnácti dnů. Žádost vám přijmu už teď. | Chị mang đến trong 15 ngày. Tôi nhận đơn ngay bây giờ.
# read: Informace pro žadatele
Žádost o dávku podáte osobně, poštou nebo přes Portál MPSV. Pokud za vás jedná jiná osoba, potřebuje plnou moc. O žádosti rozhodneme do 30 dnů. Rozhodnutí vám pošleme do datové schránky nebo poštou.
# readvi
Đơn xin trợ cấp có thể nộp trực tiếp, qua bưu điện hoặc qua Cổng MPSV. Nếu người khác làm thay bạn, người đó cần giấy ủy quyền. Chúng tôi quyết định trong 30 ngày. Quyết định sẽ gửi vào hộp thư dữ liệu hoặc qua bưu điện.
# rq
Jak můžete podat žádost? | Nộp đơn bằng cách nào? | osobně, poštou nebo online | jen osobně; jen e-mailem | 3 cách.
Co potřebuje jiná osoba? | Người khác cần gì? | plnou moc | pas žadatele; výpis z účtu | plná moc.
Do kdy úřad rozhodne? | Cơ quan quyết định trong bao lâu? | do 30 dnů | do 15 dnů; do roka | do 30 dnů.
`)

const holidays = adultLesson({
  id: 'cza2-holidays', cefr: 'A2', icon: '🎄', title: { cs: 'Svátky, tradice a přání', vi: 'Ngày lễ, phong tục và lời chúc' },
  theory: [
    { cs: 'Vánoce, Velikonoce, Silvestr, Nový rok, narozeniny, svátek', vi: 'Các dịp lễ. Người Séc ăn mừng cả „svátek“ – ngày tên thánh theo lịch (vd. Jan – 24. 6.).' },
    { cs: 'Přeju ti / vám všechno nejlepší!', vi: 'Chúc: přát + cách 3 (ai) + cách 4 (điều gì): Přeju vám hodně zdraví.' },
    { cs: 'Veselé Vánoce a šťastný nový rok!', vi: 'Chúc Giáng sinh vui vẻ và năm mới hạnh phúc.' },
    { cs: 'Chtěl/a bych vás pozvat na oslavu.', vi: 'Mời lịch sự với „chtěl/a bych“.' },
    { cs: 'Na zdraví! · Dobrou chuť! · Hodně štěstí!', vi: 'Chạm ly · Chúc ngon miệng · Chúc may mắn.' },
  ],
  phrases: [
    { cs: 'Všechno nejlepší k narozeninám!', vi: 'Chúc mừng sinh nhật!' },
    { cs: 'Přeju vám krásné svátky.', vi: 'Chúc anh/chị những ngày lễ vui vẻ.' },
    { cs: 'U nás slavíme vietnamský Nový rok – Tet.', vi: 'Nhà tôi đón Tết Nguyên đán Việt Nam.' },
    { cs: 'Děkujeme za pozvání, rádi přijdeme.', vi: 'Cảm ơn lời mời, chúng tôi sẽ đến.' },
  ],
  remember: { cs: 'Přeju vám + 4. pád', vi: 'Všechno nejlepší! · Veselé Vánoce! · Na zdraví!' },
  tip: 'Viết lời chúc bằng tiếng Séc cho hàng xóm, khách quen, cô giáo của con dịp Giáng sinh – vừa luyện viết vừa giữ quan hệ.',
}, `
# words
Vánoce | Giáng sinh | 🎄
Štědrý den | đêm 24/12
Velikonoce | lễ Phục sinh | 🐣
Silvestr | đêm giao thừa 31/12 | 🎆
Nový rok | năm mới
narozeniny | sinh nhật | 🎂
svátek | ngày tên thánh / ngày lễ
dárek | quà | 🎁
oslava | buổi tiệc mừng | 🎉
pozvánka | thiệp mời
přání | lời chúc, thiệp chúc
přát | chúc
slavit | ăn mừng
stromeček | cây thông | 🎄
cukroví | bánh quy Giáng sinh | 🍪
kapr | cá chép | 🐟
pomlázka | roi liễu Phục sinh
kraslice | trứng vẽ Phục sinh | 🥚
ohňostroj | pháo hoa | 🎆
Na zdraví! | Chạm ly! (chúc sức khỏe) | 🥂
Hodně štěstí! | Chúc may mắn!
dovolená | kỳ nghỉ
# easy
K narozeninám přejeme: ___ | Sinh nhật chúc: ___ | Všechno nejlepší! | Dobrou noc!; Na shledanou! | Všechno nejlepší.
Na Vánoce přejeme: ___ | Giáng sinh chúc: ___ | Veselé Vánoce! | Dobrou chuť!; Hodně štěstí ve škole! | Veselé Vánoce.
Při přípitku říkáme: ___ | Khi chạm ly nói: ___ | Na zdraví! | Dobrý den!; Pozor! | Na zdraví!
Před jídlem říkáme: ___ | Trước bữa ăn nói: ___ | Dobrou chuť! | Na zdraví!; Veselé Vánoce! | Dobrou chuť.
Silvestr je ___. | Silvestr là ngày ___. | 31. prosince | 1. ledna; 24. prosince | 31/12.
Štědrý den je ___. | Štědrý den là ___. | 24. prosince | 25. prosince; 31. prosince | 24/12.
Na Vánoce zdobíme ___. | Giáng sinh trang trí ___. | stromeček | kraslice; pomlázku | stromeček.
Na Velikonoce malujeme ___. | Phục sinh vẽ ___. | kraslice | stromeček; ohňostroj | kraslice.
O Silvestru o půlnoci je ___. | Giao thừa nửa đêm có ___. | ohňostroj | kapr; pomlázka | ohňostroj.
Na Štědrý večer se tradičně jí ___. | Tối 24/12 truyền thống ăn ___. | kapr | husa; řízek s rýží | kapr + bramborový salát.
# medium
Přeju ___ hodně zdraví. (vy) | Chúc anh/chị nhiều sức khỏe. | vám | vás; vy | přát komu → vám.
Přeju ti ___. (hodně štěstí) | Chúc bạn nhiều may mắn. | hodně štěstí | hodně štěstím; hodné štěstí | přát co.
Chtěli bychom vás ___ na oslavu. | Chúng tôi muốn mời anh/chị đến tiệc. | pozvat | pozvánka; pozváni | pozvat = mời.
Děkujeme za ___. | Cảm ơn lời mời. | pozvání | pozvat; pozvánkou | děkovat za + 4.
Co jsi dostal k ___? (narozeniny) | Sinh nhật bạn được gì? | narozeninám | narozeniny; narozenin | k + 3: narozeninám.
Jan má ___ 24. června. | Jan có ngày tên thánh 24/6. | svátek | narozeniny v; dovolenou | svátek = ngày tên thánh.
Vietnamský Nový rok se jmenuje ___. | Năm mới Việt Nam gọi là ___. | Tet | Silvestr; Velikonoce | Tết.
Na Velikonoce chodí kluci s ___. | Phục sinh con trai đi với ___. | pomlázkou | kaprem; stromečkem | pomlázka.
Na Vánoce pečeme ___. | Giáng sinh nướng ___. | cukroví | kapra; kraslice | cukroví.
Přání k Novému roku: ___ | Chúc năm mới: ___ | Šťastný nový rok! | Veselé Velikonoce!; Dobrou noc! | PF / Šťastný nový rok.
# hard
Vyberte správně. | Chọn đúng. | Přejeme vám krásné Vánoce. | Přejeme vás krásné Vánoce.; Přejeme vám krásných Vánoce. | přát komu + co.
Vyberte správně. | Chọn đúng. | Všechno nejlepší ke svátku! | Všechno nejlepší na svátek!; Všechno nejlepší k svátek! | ke svátku (cách 3).
„PF 2027“ na přání znamená… | „PF 2027“ trên thiệp là… | chúc mừng năm mới 2027 | giảm giá 2027; hạn đến 2027 | PF = pour féliciter.
„Mikuláš“ chodí ___. | Thánh Nicôla đến ___. | 5. prosince večer | 24. prosince; 1. ledna | 5/12.
„Pálení čarodějnic“ je ___. | Lễ đốt phù thủy là ___. | 30. dubna | 1. května; 31. října | 30/4.
Kolega vás pozval na svatbu. Odpovíte zdvořile: | Đồng nghiệp mời đám cưới. Trả lời lịch sự: | Děkujeme za pozvání, rádi přijdeme. | Jo, dobře, uvidíme.; Nemáme čas, ahoj. | Lịch sự.
# listen
V sobotu slavíme dceři narozeniny, přijďte ve tři. | V kolik má přijít? | Mấy giờ đến? | ve tři | ve dvě; v šest | ve tři. | Thứ Bảy chúng tôi tổ chức sinh nhật con gái, mời đến lúc ba giờ.
Na Štědrý den večeříme kapra a bramborový salát. | Co jedí na Štědrý den? | Ăn gì đêm 24/12? | kapra a bramborový salát | řízek a rýži; husu | kapr + salát. | Đêm Giáng sinh chúng tôi ăn tối cá chép và salad khoai tây.
Šťastný nový rok a hodně zdraví! | Co přeje? | Chúc gì? | šťastný nový rok | veselé Vánoce; dobrou chuť | nový rok. | Chúc mừng năm mới, nhiều sức khỏe!
U nás doma slavíme i vietnamský Tet, vaříme bánh chưng. | Co slaví doma? | Nhà đó đón gì? | vietnamský Tet | Halloween; Velikonoce | Tet. | Ở nhà chúng tôi cũng ăn Tết Việt, gói bánh chưng.
O Velikonocích dostávají kluci od holek vajíčka. | Co dostávají kluci? | Con trai nhận được gì? | vajíčka | peníze; cukroví | vajíčka. | Lễ Phục sinh các bạn trai được các bạn gái tặng trứng.
# table: Přání
Příležitost | Přání
narozeniny | Všechno nejlepší k narozeninám!
svátek | Všechno nejlepší ke svátku!
Vánoce | Veselé Vánoce a šťastný nový rok!
Velikonoce | Veselé Velikonoce!
svatba | Hodně štěstí do společného života!
nemoc | Brzy se uzdrav! / Brzy se uzdravte!
# table: Státní svátky a dny volna
Datum | Svátek
1. 1. | Nový rok, Den obnovy samostatného českého státu
Velký pátek, Velikonoční pondělí | Velikonoce
1. 5. | Svátek práce
8. 5. | Den vítězství
5. 7. / 6. 7. | Cyril a Metoděj / Jan Hus
28. 9. | Den české státnosti
28. 10. | Den vzniku Československa
17. 11. | Den boje za svobodu a demokracii
24.–26. 12. | Vánoce
# dialog: Pozvání na oslavu
Petra: Lan, v sobotu slavím čtyřicítku. Chtěla bych tě pozvat. | Lan, thứ Bảy tôi mừng sinh nhật 40. Tôi muốn mời bạn.
Lan: Děkuju! Ráda přijdu. V kolik? | Cảm ơn! Tôi sẽ đến. Mấy giờ?
Petra: V sedm, u nás doma. | Bảy giờ, ở nhà tôi.
Lan: Můžu přinést vietnamské závitky? | Tôi mang nem Việt Nam nhé?
Petra: To by bylo skvělé! | Thế thì tuyệt!
Lan: Tak v sobotu. Už se těším. | Vậy hẹn thứ Bảy. Tôi rất mong.
# read: Jak slavíme Vánoce
V Česku jsou nejdůležitější Štědrý den, 24. prosince. Lidé zdobí stromeček, pečou cukroví a večer jedí kapra s bramborovým salátem. Po večeři rozbalují dárky, které podle tradice nosí Ježíšek. Někteří lidé jdou o půlnoci do kostela na mši.
# readvi
Ở Séc ngày quan trọng nhất là Štědrý den, 24/12. Mọi người trang trí cây thông, nướng bánh quy, tối ăn cá chép với salad khoai tây. Sau bữa tối mở quà – theo truyền thống do Ježíšek mang đến. Một số người nửa đêm đi lễ ở nhà thờ.
# rq
Kdy se rozbalují dárky? | Khi nào mở quà? | po večeři 24. prosince | ráno 25. prosince; o Silvestru | po večeři.
Kdo podle tradice nosí dárky? | Theo truyền thống ai mang quà? | Ježíšek | Mikuláš; Děda Mráz | Ježíšek.
Co lidé pečou? | Mọi người nướng gì? | cukroví | chleba; kapra | cukroví.
`)

export const A2C = [shopping, travel, dativ, pronouns, holidays]
