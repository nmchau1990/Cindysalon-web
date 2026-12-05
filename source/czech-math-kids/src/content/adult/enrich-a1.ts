// A1 – phần học thêm cho các bài có sẵn: bảng ngữ pháp, hội thoại mẫu, bài đọc
export const ENRICH_A1: Record<string, string> = {
  'cza1-hello': `
# table: Pozdravy – kdy co říct
Situace | Formálně (vy) | Neformálně (ty)
přijdu | Dobrý den! | Ahoj! / Čau!
ráno | Dobré ráno! | Ahoj!
večer | Dobrý večer! | Ahoj!
odcházím | Na shledanou! | Ahoj! / Měj se!
spát | Dobrou noc! | Dobrou!
# table: Představení
Otázka | Odpověď
Jak se jmenujete? | Jmenuji se Lan Nguyenová.
Odkud jste? | Jsem z Vietnamu, z Hanoje.
Kde bydlíte? | Bydlím v Českém Krumlově.
Co děláte? | Jsem kadeřnice.
Jak dlouho jste v Česku? | Jsem tady deset let.
# dialog: Na úřadě
Úřednice: Dobrý den, posaďte se. Jak se jmenujete? | Chào anh, mời ngồi. Anh tên gì?
Minh: Dobrý den. Jmenuji se Nguyen Van Minh. | Chào chị. Tôi tên là Nguyễn Văn Minh.
Úřednice: Odkud jste? | Anh từ đâu đến?
Minh: Jsem z Vietnamu. | Tôi đến từ Việt Nam.
Úřednice: Kde bydlíte? | Anh sống ở đâu?
Minh: Bydlím ve Vyšším Brodě, Rybní 12. | Tôi sống ở Vyšší Brod, phố Rybní số 12.
Úřednice: Děkuji. Na shledanou. | Cảm ơn. Tạm biệt.
# read: Nová sousedka
Dobrý den, jmenuji se Hoa. Jsem z Vietnamu, z Hai Phongu. V Česku bydlím osm let. Bydlím v Plzni s manželem a se dvěma dětmi. Pracuji v obchodě s oblečením. Mluvím vietnamsky, česky a trochu anglicky. Česky se učím každý den.
# readvi
Xin chào, tôi tên là Hoa. Tôi đến từ Việt Nam, từ Hải Phòng. Tôi sống ở Séc tám năm. Tôi sống ở Plzeň với chồng và hai con. Tôi làm ở cửa hàng quần áo. Tôi nói tiếng Việt, tiếng Séc và một chút tiếng Anh. Tôi học tiếng Séc mỗi ngày.
# rq
Odkud je Hoa? | Hoa từ đâu đến? | z Hai Phongu | z Hanoje; z Plzně | „z Hai Phongu“.
Jak dlouho bydlí v Česku? | Hoa sống ở Séc bao lâu? | osm let | dva roky; deset let | „osm let“.
Kde pracuje? | Hoa làm ở đâu? | v obchodě s oblečením | v restauraci; ve škole | „v obchodě s oblečením“.
`,
  'cza1-sounds': `
# table: Česká abeceda – těžká písmena
Písmeno | Jak čteme | Příklad
c | ts | cena, ulice
č | ch (tiếng Việt) | čaj, čas
ch | kh (tiếng Việt) | chléb, chci
ř | r + ž cùng lúc | řeka, tři
š | s uốn lưỡi | škola, šest
ž | gi rung | žena, život
ě | ie (sau d, t, n: đie, tie, nhe) | děti, město
ů / ú | u dài | dům, úřad
y / i | i (y sau phụ âm cứng) | byt, pivo
# table: Dài – ngắn đổi nghĩa
Ngắn | Dài
byt (căn hộ) | být (là, thì)
pas (hộ chiếu) | pás (thắt lưng)
víla (nàng tiên) | vila (biệt thự)
# dialog: Hláskování jména
Úředník: Jak se píše vaše příjmení? | Họ của chị viết thế nào?
Mai: N – G – U – Y – E – N. | N – G – U – Y – E – N.
Úředník: Bez háčku? | Không có dấu háček à?
Mai: Ano, bez háčku. Jméno je Thi Mai. | Vâng, không dấu. Tên là Thị Mai.
Úředník: T – H – I, M – A – I. Děkuji. | T-H-I, M-A-I. Cảm ơn.
# read: Na poště
Na poště je fronta. Paní Nguyenová má doporučený dopis. Úřednice se ptá: „Jak se píše vaše příjmení?“ Paní Nguyenová hláskuje: N, G, U, Y, E, N. Potom ukáže pas a podepíše se.
# readvi
Ở bưu điện có hàng người xếp. Bà Nguyễn có thư bảo đảm. Nhân viên hỏi: „Họ của chị viết thế nào?“ Bà Nguyễn đánh vần: N, G, U, Y, E, N. Sau đó bà đưa hộ chiếu và ký tên.
# rq
Co má paní Nguyenová? | Bà Nguyễn có gì? | doporučený dopis | balík; fakturu | doporučený dopis = thư bảo đảm.
Co udělá potom? | Sau đó bà làm gì? | ukáže pas a podepíše se | zaplatí kartou; odejde domů | ukáže pas a podepíše se.
Co znamená „hláskuje“? | „hláskuje“ nghĩa là gì? | đánh vần | hát; viết tay | hláskovat = đánh vần.
`,
  'cza1-numbers': `
# table: Čísla
0–10 | 11–19 | 20–100 | 100+
nula, jedna, dva, tři, čtyři, pět | jedenáct, dvanáct, třináct, čtrnáct, patnáct | dvacet, třicet, čtyřicet | sto, dvě stě, tři sta
šest, sedm, osm, devět, deset | šestnáct, sedmnáct, osmnáct, devatenáct | padesát, šedesát, sedmdesát | pět set, tisíc, dva tisíce
– | – | osmdesát, devadesát, sto | pět tisíc, milion
# table: Číslo + podstatné jméno
1 | 2, 3, 4 | 5 a víc
jedna koruna | dvě koruny | pět korun
jeden rok | dva roky | pět let
jedno dítě | dvě děti | pět dětí
jeden den | dva dny | pět dní
# dialog: V obchodě
Prodavačka: Dobrý den, co si přejete? | Chào chị, chị cần gì?
Lan: Kolik stojí ten šampon? | Lọ dầu gội kia giá bao nhiêu?
Prodavačka: Sto dvacet devět korun. | 129 curon.
Lan: Vezmu si dva. | Tôi lấy hai lọ.
Prodavačka: To je dvě stě padesát osm korun. Kartou, nebo hotově? | Tổng là 258 Kč. Thẻ hay tiền mặt?
Lan: Kartou, prosím. | Thẻ, cảm ơn.
# read: Ceník kadeřnictví
Dámský střih 450 Kč. Pánský střih 290 Kč. Dětský střih do 10 let 200 Kč. Barvení od 900 Kč. Manikúra 350 Kč. Platit můžete hotově i kartou.
# readvi
Cắt tóc nữ 450 Kč. Cắt tóc nam 290 Kč. Cắt tóc trẻ em dưới 10 tuổi 200 Kč. Nhuộm từ 900 Kč. Làm móng tay 350 Kč. Có thể trả tiền mặt hoặc thẻ.
# rq
Kolik stojí pánský střih? | Cắt tóc nam bao nhiêu? | 290 Kč | 450 Kč; 200 Kč | Pánský = nam.
Kolik zaplatí žena za střih a manikúru? | Phụ nữ cắt tóc + làm móng trả bao nhiêu? | 800 Kč | 740 Kč; 650 Kč | 450 + 350 = 800.
Lze platit kartou? | Trả bằng thẻ được không? | ano | ne; jen nad 1000 Kč | „hotově i kartou“.
`,
  'cza1-family': `
# table: Být (là, ở) a mít (có)
Osoba | být | mít | zápor
já | jsem | mám | nejsem / nemám
ty | jsi | máš | nejsi / nemáš
on, ona, ono | je | má | není / nemá
my | jsme | máme | nejsme / nemáme
vy | jste | máte | nejste / nemáte
oni | jsou | mají | nejsou / nemají
# table: Můj, moje (của tôi)
Rod | můj | tvůj | náš | váš
muž (ten) | můj syn | tvůj syn | náš syn | váš syn
žena (ta) | moje dcera | tvoje dcera | naše dcera | vaše dcera
dítě (to) | moje dítě | tvoje dítě | naše dítě | vaše dítě
# dialog: Fotky rodiny
Petra: To je tvoje rodina? | Đây là gia đình chị à?
Thu: Ano. To je můj manžel a to jsou naše děti. | Vâng. Đây là chồng tôi và đây là các con.
Petra: Kolik je jim let? | Các cháu bao nhiêu tuổi?
Thu: Synovi je deset a dceři šest. | Con trai 10 tuổi, con gái 6 tuổi.
Petra: A kde jsou tvoji rodiče? | Còn bố mẹ chị ở đâu?
Thu: Rodiče bydlí ve Vietnamu, ale v létě přijedou. | Bố mẹ ở Việt Nam, nhưng hè này sẽ sang.
# read: Moje rodina
Jmenuji se Tuan a je mi čtyřicet let. Jsem ženatý. Moje manželka se jmenuje Ha, je kadeřnice. Máme tři děti: dva syny a jednu dceru. Nejstarší syn studuje na střední škole. Bydlíme v Českých Budějovicích. Moje sestra bydlí v Praze, má malý obchod.
# readvi
Tôi tên là Tuấn, 40 tuổi. Tôi đã có vợ. Vợ tôi tên Hà, là thợ làm tóc. Chúng tôi có ba con: hai con trai và một con gái. Con trai lớn nhất học trung học. Chúng tôi sống ở České Budějovice. Em gái tôi sống ở Praha, có một cửa hàng nhỏ.
# rq
Kolik dětí má Tuan? | Tuấn có mấy con? | tři | dvě; jedno | dva syny a jednu dceru.
Co dělá jeho manželka? | Vợ Tuấn làm gì? | je kadeřnice | je prodavačka; studuje | kadeřnice = thợ tóc.
Kde bydlí jeho sestra? | Em gái Tuấn sống ở đâu? | v Praze | v Českých Budějovicích; ve Vietnamu | „bydlí v Praze“.
`,
  'cza1-time': `
# table: Kolik je hodin?
Čas | Řekneme
1:00 | Je jedna (hodina).
2:00, 3:00, 4:00 | Jsou dvě / tři / čtyři (hodiny).
5:00–12:00 | Je pět … dvanáct (hodin).
7:15 | Je čtvrt na osm. / Je sedm patnáct.
7:30 | Je půl osmé. / Je sedm třicet.
7:45 | Je tři čtvrtě na osm. / Je sedm čtyřicet pět.
# table: Kdy? – v + den
pondělí | úterý | středa | čtvrtek | pátek | sobota | neděle
v pondělí | v úterý | ve středu | ve čtvrtek | v pátek | v sobotu | v neděli
# dialog: Objednání k lékaři
Sestra: Ordinace MUDr. Novákové, dobrý den. | Phòng khám bác sĩ Nováková, xin chào.
Hung: Dobrý den, chtěl bych se objednat. | Xin chào, tôi muốn đặt lịch khám.
Sestra: Může to být ve čtvrtek v půl deváté? | Thứ Năm lúc 8 giờ 30 được không?
Hung: Ve čtvrtek pracuji. Můžu v pátek? | Thứ Năm tôi đi làm. Thứ Sáu được không?
Sestra: V pátek v deset. | Thứ Sáu lúc 10 giờ.
Hung: Dobře, děkuji. Na shledanou. | Được, cảm ơn. Chào chị.
# read: Otevírací doba
Městský úřad Vyšší Brod. Úřední hodiny: pondělí a středa 8:00–17:00, úterý a čtvrtek 8:00–12:00, pátek zavřeno. Od 24. 12. do 1. 1. je úřad zavřený.
# readvi
Ủy ban thị trấn Vyšší Brod. Giờ làm việc: thứ Hai và thứ Tư 8–17 giờ, thứ Ba và thứ Năm 8–12 giờ, thứ Sáu nghỉ. Từ 24/12 đến 1/1 cơ quan đóng cửa.
# rq
Kdy je úřad zavřený celý den? | Ngày nào cơ quan đóng cả ngày? | v pátek | ve středu; v pondělí | pátek zavřeno.
Můžete přijít v úterý ve 14:00? | Thứ Ba 14 giờ đến được không? | ne | ano; jen s objednáním | Thứ Ba chỉ đến 12 giờ.
Je úřad otevřený 27. prosince? | 27/12 cơ quan có mở không? | ne | ano; jen dopoledne | 24/12–1/1 đóng.
`,
  'cza1-shop': `
# table: V restauraci
Host | Číšník
Máte volný stůl? | Ano, prosím, tady.
Jídelní lístek, prosím. | Tady je. Co budete pít?
Dám si kuře s rýží. | A k pití?
Malé pivo / minerálku. | Hned to bude.
Zaplatím, prosím. | Dohromady, nebo zvlášť?
# table: Míry a balení
Česky | Tiếng Việt
kilo (kg) | kí lô
deset deka (10 dkg) | 100 gam
litr | lít
balení | gói
kus | cái, chiếc
láhev | chai
# dialog: U pokladny
Pokladní: Dobrý den. Sbíráte body? | Chào chị. Chị có tích điểm không?
Hoa: Ne, děkuji. | Không, cảm ơn.
Pokladní: Tašku? | Lấy túi không?
Hoa: Ano, jednu tašku, prosím. | Có, cho tôi một túi.
Pokladní: Celkem tři sta dvanáct korun. | Tổng cộng 312 Kč.
Hoa: Platím kartou. | Tôi trả bằng thẻ.
Pokladní: Účtenku chcete? | Chị lấy hóa đơn không?
# read: Leták supermarketu
Akce tohoto týdne (platí od pondělí do neděle): kuřecí prsa 1 kg – 159 Kč, jogurt – 12,90 Kč, banány 1 kg – 29,90 Kč. Druhý kus kávy za polovinu! Neplatí pro alkohol.
# readvi
Khuyến mãi tuần này (từ thứ Hai đến Chủ nhật): ức gà 1 kg – 159 Kč, sữa chua – 12,90 Kč, chuối 1 kg – 29,90 Kč. Gói cà phê thứ hai giảm nửa giá! Không áp dụng cho đồ uống có cồn.
# rq
Kolik stojí 1 kg banánů? | 1 kg chuối giá bao nhiêu? | 29,90 Kč | 12,90 Kč; 159 Kč | banány 29,90.
Co je za polovinu? | Cái gì giảm nửa giá? | druhá káva | každý jogurt; pivo | Druhý kus kávy.
Do kdy platí akce? | Khuyến mãi đến khi nào? | do neděle | do pondělí; do konce měsíce | od pondělí do neděle.
`,
  'cza1-home': `
# table: Kde? – v / na + místo
Místnost | Kde?
kuchyně | v kuchyni
koupelna | v koupelně
pokoj | v pokoji
ložnice | v ložnici
balkon | na balkoně
chodba | na chodbě
# table: Typy bytů
Zkratka | Význam
1+kk | 1 pokoj + kuchyňský kout
1+1 | 1 pokoj + samostatná kuchyně
2+kk | 2 pokoje + kuchyňský kout
3+1 | 3 pokoje + kuchyně
RD | rodinný dům (nhà riêng)
# dialog: Prohlídka bytu
Makléř: Tady je obývák s kuchyňským koutem. | Đây là phòng khách có góc bếp.
Lan: Je tu pračka? | Có máy giặt không?
Makléř: Ano, v koupelně. | Có, trong phòng tắm.
Lan: A kolik je nájem? | Tiền thuê bao nhiêu?
Makléř: Jedenáct tisíc plus energie. | 11 nghìn cộng tiền năng lượng.
Lan: Můžu tu mít psa? | Tôi nuôi chó ở đây được không?
Makléř: Musím se zeptat majitele. | Tôi phải hỏi chủ nhà.
# read: Inzerát
Pronajmu byt 2+1 v Kaplici, 60 m², 2. patro, výtah, balkon. Byt je částečně zařízený: kuchyně, pračka, skříně. Nájem 10 500 Kč + energie cca 3 000 Kč. Kauce 2 nájmy. Volný od 1. 3. Tel. 731 222 444.
# readvi
Cho thuê căn hộ 2+1 ở Kaplice, 60 m², tầng 2, có thang máy, ban công. Có một phần nội thất: bếp, máy giặt, tủ. Thuê 10 500 Kč + năng lượng khoảng 3 000 Kč. Cọc 2 tháng tiền thuê. Trống từ 1/3. ĐT 731 222 444.
# rq
Kolik je kauce? | Tiền cọc bao nhiêu? | 21 000 Kč | 10 500 Kč; 3 000 Kč | 2 × 10 500.
Od kdy je byt volný? | Từ khi nào căn hộ trống? | od 1. března | od 1. ledna; hned | 1. 3. = 1. března.
Co v bytě je? | Căn hộ có gì? | pračka a skříně | nic; jen postel | částečně zařízený.
`,
  'cza1-city': `
# table: Kam? × Kde?
Kam jdu/jedu? | Kde jsem?
do Prahy | v Praze
do školy | ve škole
do obchodu | v obchodě
na poštu | na poště
na úřad | na úřadě
na nádraží | na nádraží
k lékaři | u lékaře
# table: Jít × jet
Osoba | jít (pěšky) | jet (autem, vlakem…)
já | jdu | jedu
ty | jdeš | jedeš
on, ona | jde | jede
my | jdeme | jedeme
vy | jdete | jedete
oni | jdou | jedou
# dialog: Na nádraží
Thu: Jednu jízdenku do Českých Budějovic, prosím. | Cho tôi một vé đi České Budějovice.
Pokladní: Jen tam, nebo zpáteční? | Một chiều hay khứ hồi?
Thu: Zpáteční. | Khứ hồi.
Pokladní: Sto šedesát korun. Vlak jede v 8:20 z druhé koleje. | 160 Kč. Tàu chạy lúc 8:20 ở đường ray số 2.
Thu: Musím přestupovat? | Tôi có phải đổi tàu không?
Pokladní: Ne, jede přímo. | Không, tàu đi thẳng.
# read: Cesta k nám
K nám se dostanete takhle: z nádraží jděte rovně až na náměstí. Na náměstí odbočte doleva do ulice Míru. Náš salon je třetí dům vpravo, vedle lékárny. Autem můžete parkovat za domem.
# readvi
Đường đến chỗ chúng tôi: từ ga đi thẳng tới quảng trường. Đến quảng trường rẽ trái vào phố Míru. Tiệm của chúng tôi là ngôi nhà thứ ba bên phải, cạnh hiệu thuốc. Đi ô tô có thể đỗ sau nhà.
# rq
Kam odbočíte na náměstí? | Đến quảng trường rẽ hướng nào? | doleva | doprava; rovně | odbočte doleva.
Co je vedle salonu? | Cạnh tiệm có gì? | lékárna | pošta; nádraží | vedle lékárny.
Kde se dá parkovat? | Đỗ xe ở đâu? | za domem | na náměstí; před lékárnou | za domem = sau nhà.
`,
  'cza1-verbs': `
# table: Tři typy sloves (přítomný čas)
Osoba | -at: dělat | -it/-et: mluvit | -ovat: pracovat
já | dělám | mluvím | pracuju (pracuji)
ty | děláš | mluvíš | pracuješ
on, ona | dělá | mluví | pracuje
my | děláme | mluvíme | pracujeme
vy | děláte | mluvíte | pracujete
oni | dělají | mluví | pracujou (pracují)
# table: Nepravidelná slovesa
Infinitiv | já | ty | on | oni
jít | jdu | jdeš | jde | jdou
jíst | jím | jíš | jí | jedí
pít | piju | piješ | pije | pijou
chtít | chci | chceš | chce | chtějí
moct | můžu | můžeš | může | můžou
psát | píšu | píšeš | píše | píšou
# dialog: Co děláš o víkendu?
Petr: Co děláš o víkendu? | Cuối tuần chị làm gì?
Lan: V sobotu pracuju v salonu do dvou. | Thứ Bảy tôi làm ở tiệm đến 2 giờ.
Petr: A v neděli? | Còn Chủ nhật?
Lan: V neděli vařím a odpočívám. Děti hrají fotbal. | Chủ nhật tôi nấu ăn và nghỉ ngơi. Bọn trẻ chơi bóng.
Petr: Nechceš jít s námi na výlet? | Chị có muốn đi chơi với chúng tôi không?
Lan: Ráda, děkuju! | Rất sẵn lòng, cảm ơn!
# read: Můj den
Vstávám v šest. Snídám chleba a piju kávu. V sedm vezu děti do školy. Pracuju od osmi do čtyř. Odpoledne nakupuju a vařím večeři. Večer se dívám na televizi nebo se učím česky. Spát chodím v jedenáct.
# readvi
Tôi dậy lúc 6 giờ. Tôi ăn sáng bánh mì và uống cà phê. 7 giờ tôi chở con đến trường. Tôi làm việc từ 8 đến 4 giờ. Chiều tôi đi chợ và nấu bữa tối. Buổi tối tôi xem TV hoặc học tiếng Séc. 11 giờ tôi đi ngủ.
# rq
V kolik vstává? | Người này dậy lúc mấy giờ? | v šest | v sedm; v osm | vstávám v šest.
Jak dlouho pracuje? | Làm việc mấy tiếng? | osm hodin | šest hodin; čtyři hodiny | 8–16 = 8 tiếng.
Co dělá večer? | Buổi tối làm gì? | dívá se na televizi nebo se učí česky | vaří večeři; vozí děti | Večer…
`,
  'cza1-forms': `
# table: Formulář – co kam napsat
Kolonka | Příklad
Příjmení | NGUYEN
Jméno | VAN AN
Datum narození | 15. 08. 1985
Místo narození | Hanoj, Vietnam
Státní občanství | vietnamské
Rodinný stav | ženatý
Adresa | Rybní 12, 382 73 Vyšší Brod
Podpis | (ký tên)
# table: Datum česky
Píšeme | Čteme
1. 1. | prvního ledna
15. 8. | patnáctého srpna
24. 12. | dvacátého čtvrtého prosince
1985 | tisíc devět set osmdesát pět
2024 | dva tisíce dvacet čtyři
# dialog: V pojišťovně
Úřednice: Máte vyplněnou přihlášku? | Anh đã điền đơn đăng ký chưa?
An: Ještě ne. Co mám napsat sem? | Chưa. Ô này tôi viết gì?
Úřednice: Sem napište číslo pasu a tady zaměstnavatele. | Ở đây ghi số hộ chiếu, còn đây là nơi làm việc.
An: Pracuju na živnostenský list. | Tôi làm theo giấy phép kinh doanh.
Úřednice: Tak napište „OSVČ“. A dole se podepište. | Vậy ghi „OSVČ“. Rồi ký ở dưới.
# read: Přihláška do kurzu
Přihláška do kurzu češtiny. Vyplňte hůlkovým písmem. Jméno a příjmení, datum narození, telefon a e-mail. Kurz je každé úterý od 17 do 19 hodin. Cena 3 500 Kč za semestr. Přihlášku pošlete do 15. září.
# readvi
Đơn đăng ký khóa học tiếng Séc. Điền chữ in hoa. Họ tên, ngày sinh, điện thoại và email. Khóa học mỗi thứ Ba từ 17 đến 19 giờ. Học phí 3 500 Kč một học kỳ. Gửi đơn trước ngày 15/9.
# rq
Jak máte psát? | Phải viết thế nào? | hůlkovým písmem | rukou psacím písmem; anglicky | hůlkové písmo = in hoa.
Kdy je kurz? | Khóa học vào khi nào? | v úterý 17–19 | v pondělí 17–19; každý den | každé úterý.
Do kdy poslat přihlášku? | Gửi đơn trước ngày nào? | do 15. září | do 15. srpna; do konce září | do 15. září.
`,
}
