// Câu hỏi bổ sung cho các bài kiến thức lớp 1–5, để bài test không lặp lại.
// Mỗi bài: [Dễ, Trung bình, Nâng cao]. Cùng định dạng Item với bank.ts.
import type { Item } from './bank'
import { DAILY } from './daily'
import { P1_FAMILY, P1_SAFETY, P1_SAFETY_2, P1_SCHOOL, P1_SCHOOL_2, P1_SEASONS, P1_SEASONS_2 } from './more/p1'
import { P2_BODY, P2_BODY_2, P2_PLANTS, P2_PLANTS_2 } from './more/p2'
import { P3_CZECHIA, P3_HEALTH, P3_MAP, P3_MORE, P3_MORE2, P3_NATURE } from './more/p3'
import { PR4_ECO, PR4_MATTER, PR4_MORE, PR4_MORE2, PR4_MORE3, PR4_PLANTS, PR4_WEATHER } from './more/pr4'
import { PR5_BODY, PR5_ECOLOGY, PR5_ENERGY, PR5_MORE } from './more/pr5'
import { V4_GEO, V4_NEIGHBORS, V4_STATE, V5_EUROPE, V5_HIST1, V5_HIST2, V5_MAP } from './more/v45'
import { animalsGen, europeGen, krajeGen, monthsGen, planetsGen } from './gen-items'

type X = [Item[], Item[], Item[]]

export const EXTRA: Record<string, X> = {
  'v4-kraje': [[], [], [
    ['Ve kterém kraji je zámek Hluboká?', 'zámek Hluboká nằm ở vùng (kraj) nào?', 'Jihočeský kraj', ['Plzeňský kraj', 'Liberecký kraj'], 'zámek Hluboká: Jihočeský kraj.'],
    ['Ve kterém kraji je hrad Karlštejn?', 'hrad Karlštejn nằm ở vùng (kraj) nào?', 'Středočeský kraj', ['Královéhradecký kraj', 'Jihomoravský kraj'], 'hrad Karlštejn: Středočeský kraj.'],
    ['Ve kterém kraji je zámek Lednice?', 'zámek Lednice nằm ở vùng (kraj) nào?', 'Jihomoravský kraj', ['Moravskoslezský kraj', 'Plzeňský kraj'], 'zámek Lednice: Jihomoravský kraj.'],
    ['Ve kterém kraji je propast Macocha?', 'propast Macocha nằm ở vùng (kraj) nào?', 'Jihomoravský kraj', ['Ústecký kraj', 'Pardubický kraj'], 'propast Macocha: Jihomoravský kraj.'],
    ['Ve kterém kraji je Pravčická brána?', 'Pravčická brána nằm ở vùng (kraj) nào?', 'Ústecký kraj', ['Olomoucký kraj', 'Středočeský kraj'], 'Pravčická brána: Ústecký kraj.'],
    ['Ve kterém kraji je Sněžka?', 'Sněžka nằm ở vùng (kraj) nào?', 'Královéhradecký kraj', ['Plzeňský kraj', 'Liberecký kraj'], 'Sněžka: Královéhradecký kraj.'],
    ['Ve kterém kraji je jezero Lipno?', 'jezero Lipno nằm ở vùng (kraj) nào?', 'Jihočeský kraj', ['Kraj Vysočina', 'Zlínský kraj'], 'jezero Lipno: Jihočeský kraj.'],
    ['Ve kterém kraji je elektrárna Temelín?', 'elektrárna Temelín nằm ở vùng (kraj) nào?', 'Jihočeský kraj', ['Středočeský kraj', 'Ústecký kraj'], 'elektrárna Temelín: Jihočeský kraj.'],
    ['Ve kterém kraji je elektrárna Dukovany?', 'elektrárna Dukovany nằm ở vùng (kraj) nào?', 'Kraj Vysočina', ['Liberecký kraj', 'Jihomoravský kraj'], 'elektrárna Dukovany: Kraj Vysočina.'],
    ['Ve kterém kraji je náměstí v Telči?', 'náměstí v Telči nằm ở vùng (kraj) nào?', 'Kraj Vysočina', ['Zlínský kraj', 'Jihočeský kraj'], 'náměstí v Telči: Kraj Vysočina.'],
    ['Ve kterém kraji je zámek Litomyšl?', 'zámek Litomyšl nằm ở vùng (kraj) nào?', 'Pardubický kraj', ['Karlovarský kraj', 'Královéhradecký kraj'], 'zámek Litomyšl: Pardubický kraj.'],
    ['Ve kterém kraji je Štramberk?', 'Štramberk nằm ở vùng (kraj) nào?', 'Moravskoslezský kraj', ['Kraj Vysočina', 'Zlínský kraj'], 'Štramberk: Moravskoslezský kraj.'],
    ['Ve kterém kraji je hrad Bouzov?', 'hrad Bouzov nằm ở vùng (kraj) nào?', 'Olomoucký kraj', ['Jihočeský kraj', 'Ústecký kraj'], 'hrad Bouzov: Olomoucký kraj.'],
    ['Ve kterém kraji je zámek Konopiště?', 'zámek Konopiště nằm ở vùng (kraj) nào?', 'Středočeský kraj', ['Královéhradecký kraj', 'Jihomoravský kraj'], 'zámek Konopiště: Středočeský kraj.'],
    ['Ve kterém kraji je Mariánské Lázně?', 'Mariánské Lázně nằm ở vùng (kraj) nào?', 'Karlovarský kraj', ['Moravskoslezský kraj', 'Plzeňský kraj'], 'Mariánské Lázně: Karlovarský kraj.'],
    ['Ve kterém kraji je Ještěd?', 'Ještěd nằm ở vùng (kraj) nào?', 'Liberecký kraj', ['Ústecký kraj', 'Kraj Vysočina'], 'Ještěd: Liberecký kraj.'],
    ['Ve kterém kraji je Velehrad?', 'Velehrad nằm ở vùng (kraj) nào?', 'Zlínský kraj', ['Jihomoravský kraj', 'Středočeský kraj'], 'Velehrad: Zlínský kraj.'],
    ['Ve kterém kraji je hrad Pernštejn?', 'hrad Pernštejn nằm ở vùng (kraj) nào?', 'Jihomoravský kraj', ['Plzeňský kraj', 'Liberecký kraj'], 'hrad Pernštejn: Jihomoravský kraj.'],
    ['Ve kterém kraji je Dolní Vítkovice?', 'Dolní Vítkovice nằm ở vùng (kraj) nào?', 'Moravskoslezský kraj', ['Pardubický kraj', 'Olomoucký kraj'], 'Dolní Vítkovice: Moravskoslezský kraj.'],
    ['Ve kterém kraji je hrad Křivoklát?', 'hrad Křivoklát nằm ở vùng (kraj) nào?', 'Středočeský kraj', ['Moravskoslezský kraj', 'Karlovarský kraj'], 'hrad Křivoklát: Středočeský kraj.'],
    ['Ve kterém kraji je Lysá hora?', 'Lysá hora nằm ở vùng (kraj) nào?', 'Moravskoslezský kraj', ['Olomoucký kraj', 'Jihočeský kraj'], 'Lysá hora: Moravskoslezský kraj.'],
    ['Ve kterém kraji je Klínovec?', 'Klínovec nằm ở vùng (kraj) nào?', 'Karlovarský kraj', ['Ústecký kraj', 'Pardubický kraj'], 'Klínovec: Karlovarský kraj.'],
    ['Ve kterém kraji je zámek Český Krumlov?', 'zámek Český Krumlov nằm ở vùng (kraj) nào?', 'Jihočeský kraj', ['Jihomoravský kraj', 'Moravskoslezský kraj'], 'zámek Český Krumlov: Jihočeský kraj.'],
  ]],
  'pr5-space-x': [[
    ['Kolik hodin má den?', 'Một ngày có bao nhiêu giờ?', '24', ['12', '60'], '24 giờ.'],
    ['Kolik dní má rok?', 'Một năm có bao nhiêu ngày?', '365 (přestupný 366)', ['100', '52'], '365 ngày, năm nhuận 366.'],
    ['Kde vychází Slunce?', 'Mặt Trời mọc ở đâu?', 'na východě', ['na západě', 'na severu'], 'Phía đông.'],
    ['Co je Měsíc v úplňku?', 'Trăng tròn (úplněk) là gì?', 'celý Měsíc je osvětlený', ['Měsíc není vidět', 'je vidět jen půlka'], 'Thấy cả mặt trăng sáng.'],
    ['Co je nov?', 'Trăng non (nov) là gì?', 'Měsíc není skoro vidět', ['Měsíc je celý', 'Měsíc je červený'], 'Gần như không thấy trăng.'],
    ['Proč svítí Měsíc?', 'Vì sao Mặt Trăng sáng?', 'odráží světlo Slunce', ['sám hoří', 'svítí jako žárovka'], 'Phản chiếu ánh sáng Mặt Trời.'],
    ['Čím se díváme na hvězdy?', 'Nhìn sao bằng gì?', 'dalekohledem', ['mikroskopem', 'teploměrem'], 'Kính thiên văn (dalekohled).'],
    ['Co je astronaut?', 'Phi hành gia là ai?', 'člověk, který letí do vesmíru', ['hvězdář na Zemi', 'pilot letadla'], 'Người bay vào vũ trụ.'],
  ], [
    ['Jak se jmenuje vrstva vzduchu kolem Země?', 'Lớp không khí bao quanh Trái Đất gọi là?', 'atmosféra', ['litosféra', 'oběžná dráha'], 'Khí quyển (atmosféra).'],
    ['Proč na Zemi může žít člověk?', 'Vì sao con người sống được trên Trái Đất?', 'je tu voda, vzduch a vhodná teplota', ['je nejblíž Slunci', 'je největší planeta'], 'Có nước, không khí, nhiệt độ hợp lý.'],
    ['Co je souhvězdí?', 'Chòm sao là gì?', 'skupina hvězd tvořící obrazec', ['jedna planeta', 'měsíc Jupiteru'], 'Nhóm sao tạo hình.'],
    ['Které souhvězdí připomíná vůz?', 'Chòm sao nào giống cỗ xe?', 'Velký vůz', ['Orion', 'Štír'], 'Velký vůz (Đại Hùng).'],
    ['Co je kometa?', 'Sao chổi là gì?', 'těleso z ledu a prachu s ohonem', ['malá hvězda', 'měsíc Marsu'], 'Khối băng, bụi có đuôi.'],
    ['Co je meteorit?', 'Thiên thạch là gì?', 'kámen z vesmíru, který dopadl na Zemi', ['umělá družice', 'kousek Slunce'], 'Đá từ vũ trụ rơi xuống đất.'],
    ['Jak se nazývá padající „hvězda“?', '„Sao băng“ gọi là gì?', 'meteor', ['planeta', 'kometa Halley'], 'Sao băng là meteor.'],
    ['Co je umělá družice?', 'Vệ tinh nhân tạo là gì?', 'přístroj obíhající Zemi', ['měsíc Země', 'hvězda'], 'Thiết bị con người phóng lên quay quanh Trái Đất.'],
    ['Za jak dlouho oběhne Měsíc Zemi?', 'Mặt Trăng quay quanh Trái Đất mất bao lâu?', 'asi za měsíc', ['za den', 'za rok'], 'Khoảng 27–29 ngày.'],
  ], [
    ['Jak daleko je Měsíc od Země?', 'Mặt Trăng cách Trái Đất bao xa?', 'asi 384 000 km', ['asi 3 840 km', 'asi 150 milionů km'], 'Khoảng 384 000 km.'],
    ['Jak daleko je Slunce od Země?', 'Mặt Trời cách Trái Đất bao xa?', 'asi 150 milionů km', ['asi 384 000 km', 'asi 1 milion km'], 'Khoảng 150 triệu km.'],
    ['Která planeta má největší sopku sluneční soustavy?', 'Hành tinh có núi lửa lớn nhất hệ Mặt Trời?', 'Mars', ['Země', 'Merkur'], 'Olympus Mons trên Sao Hỏa.'],
    ['Která planeta má Velkou rudou skvrnu?', 'Hành tinh có Vết Đỏ Lớn?', 'Jupiter', ['Mars', 'Neptun'], 'Cơn bão khổng lồ trên Sao Mộc.'],
    ['Která planeta se otáčí „vleže“, skoro na boku?', 'Hành tinh nào quay gần như nằm nghiêng?', 'Uran', ['Saturn', 'Země'], 'Trục Sao Thiên Vương nghiêng ~98°.'],
    ['Pluto je dnes…', 'Sao Diêm Vương ngày nay được xếp là…', 'trpasličí planeta', ['9. planeta', 'měsíc Země'], 'Từ 2006 là hành tinh lùn.'],
    ['Kdy přistáli lidé poprvé na Měsíci?', 'Con người lần đầu lên Mặt Trăng năm nào?', '1969', ['1961', '1989'], 'Apollo 11, 1969.'],
    ['Ve kterém roce letěl Jurij Gagarin do vesmíru?', 'Gagarin bay vào vũ trụ năm nào?', '1961', ['1969', '1945'], 'Năm 1961.'],
    ['Co způsobuje příliv a odliv na moři?', 'Thủy triều do đâu?', 'přitažlivost Měsíce', ['vítr', 'ryby'], 'Lực hút của Mặt Trăng.'],
    ['Co je zatmění Slunce?', 'Nhật thực là gì?', 'Měsíc zakryje Slunce', ['Země zakryje Měsíc', 'Slunce zhasne'], 'Mặt Trăng che Mặt Trời.'],
    ['Co je zatmění Měsíce?', 'Nguyệt thực là gì?', 'Měsíc je ve stínu Země', ['Slunce zakryje Měsíc', 'Měsíc zmizí navždy'], 'Mặt Trăng đi vào bóng Trái Đất.'],
    ['Kolik hvězd je ve sluneční soustavě?', 'Hệ Mặt Trời có mấy ngôi sao?', 'jedna – Slunce', ['osm', 'žádná'], 'Chỉ Mặt Trời.'],
  ]],
  // ===== Prvouka lớp 1 =====
  'p1-family': [[
    ['Maminka a tatínek jsou tvoji…', 'Mẹ và bố là … của con', 'rodiče', ['prarodiče', 'sourozenci'], 'Bố mẹ là rodiče.'],
    ['Babička a dědeček jsou tvoji…', 'Bà và ông là … của con', 'prarodiče', ['rodiče', 'sourozenci'], 'Ông bà là prarodiče.'],
    ['Kde odpočíváme a díváme se na televizi?', 'Mình nghỉ ngơi, xem TV ở đâu?', 'v obývacím pokoji', ['v koupelně', 'na záchodě'], 'Phòng khách là obývací pokoj.'],
  ], [
    ['Bratři a sestry jsou…', 'Anh chị em ruột gọi là…', 'sourozenci', ['prarodiče', 'bratranci'], 'Anh chị em ruột là sourozenci.'],
    ['Syn tvého strýce je tvůj…', 'Con trai của chú/bác con là…', 'bratranec', ['bratr', 'strýc'], 'Anh/em họ (trai) là bratranec.'],
    ['Jak pomáháš doma?', 'Con giúp việc nhà thế nào?', 'uklízím si hračky', ['rozhazuji věci', 'nic nedělám'], 'Dọn đồ chơi của mình là giúp việc nhà.'],
  ], [
    ['Maminka tvého tatínka je tvoje…', 'Mẹ của bố con là…', 'babička', ['teta', 'sestřenice'], 'Mẹ của bố cũng là bà (babička).'],
    ['Kdo je pro tvou maminku vnouče?', 'Ai là cháu của mẹ con?', 'tvoje dítě', ['tvůj tatínek', 'tvoje babička'], 'Con của con sẽ là cháu (vnouče) của mẹ con.'],
    ['Manžel tvé tety je tvůj…', 'Chồng của cô/dì con là…', 'strýc', ['dědeček', 'bratranec'], 'Chồng của cô/dì cũng gọi là strýc.'],
  ]],
  'p1-school': [[
    ['Do čeho píšeme?', 'Mình viết vào đâu?', 'do sešitu', ['do penálu', 'do aktovky'], 'Viết vào vở (sešit).'],
    ['Kam si dáváme tužky a pastelky?', 'Bút chì, bút màu để ở đâu?', 'do penálu', ['do svačiny', 'do přezůvek'], 'Hộp bút là penál.'],
    ['Co dělá učitelka na tabuli?', 'Cô giáo làm gì trên bảng?', 'píše', ['vaří', 'spí'], 'Cô viết lên bảng (tabule).'],
  ], [
    ['Co děláme o přestávce?', 'Giờ ra chơi mình làm gì?', 'odpočíváme a svačíme', ['píšeme diktát', 'jdeme domů'], 'Ra chơi (přestávka) là nghỉ và ăn nhẹ.'],
    ['Čím kreslíme barevné obrázky?', 'Vẽ tranh màu bằng gì?', 'pastelkami', ['nůžkami', 'pravítkem'], 'Bút màu là pastelky.'],
    ['Čím rýsujeme rovnou čáru?', 'Kẻ đường thẳng bằng gì?', 'pravítkem', ['gumou', 'lepidlem'], 'Thước kẻ là pravítko.'],
  ], [
    ['Kdo vede celou školu?', 'Ai đứng đầu cả trường?', 'ředitel', ['školník', 'kuchařka'], 'Hiệu trưởng là ředitel/ředitelka.'],
    ['Jak se chováme, když mluví paní učitelka?', 'Khi cô giáo nói, mình làm gì?', 'posloucháme', ['skáčeme jí do řeči', 'běháme po třídě'], 'Mình trật tự lắng nghe.'],
    ['Na konci pololetí dostaneme…', 'Cuối học kỳ mình nhận…', 'vysvědčení', ['svačinu', 'přezůvky'], 'Sổ điểm/giấy khen cuối kỳ là vysvědčení.'],
  ]],
  'p1-seasons': [[
    ['Kdy se koupeme v rybníku?', 'Mùa nào mình tắm ao hồ?', 'v létě', ['v zimě', 'na podzim'], 'Mùa hè (léto) mới tắm được.'],
    ['Kdy stavíme sněhuláka?', 'Mùa nào làm người tuyết?', 'v zimě', ['v létě', 'na jaře'], 'Người tuyết vào mùa đông (zima).'],
    ['Kdy pouštíme draky?', 'Mùa nào thả diều?', 'na podzim', ['v zimě', 'na jaře'], 'Ở Séc thả diều vào mùa thu (podzim).'],
  ], [
    ['Kdy se sklízí jablka?', 'Mùa nào hái táo?', 'na podzim', ['v zimě', 'na jaře'], 'Táo chín vào mùa thu.'],
    ['Kdy se vracejí ptáci z teplých krajin?', 'Chim từ xứ ấm bay về khi nào?', 'na jaře', ['na podzim', 'v zimě'], 'Mùa xuân chim di cư bay về.'],
    ['Které období je nejchladnější?', 'Mùa nào lạnh nhất?', 'zima', ['léto', 'jaro'], 'Mùa đông lạnh nhất.'],
  ], [
    ['Kdy jsou dny nejdelší?', 'Khi nào ngày dài nhất?', 'v létě', ['v zimě', 'na podzim'], 'Mùa hè ngày dài, đêm ngắn.'],
    ['Které zvíře v zimě spí zimním spánkem?', 'Con nào ngủ đông?', 'ježek', ['veverka', 'vrabec'], 'Nhím (ježek) ngủ đông.'],
    ['Které období je mezi jarem a podzimem?', 'Mùa nào giữa xuân và thu?', 'léto', ['zima', 'jaro'], 'Xuân → hè → thu.'],
  ]],
  'p1-safety': [[
    ['Na jakou barvu semaforu stojíme?', 'Đèn màu nào thì đứng lại?', 'na červenou', ['na zelenou', 'na modrou'], 'Đèn đỏ là dừng.'],
    ['Kde chodíme ve městě pěšky?', 'Đi bộ trong phố ở đâu?', 'po chodníku', ['po silnici', 'po kolejích'], 'Đi trên vỉa hè (chodník).'],
    ['Kde je v autě dítě nejbezpečnější?', 'Trẻ ngồi trong ô tô thế nào an toàn?', 'v autosedačce a připoutané', ['na klíně u řidiče', 'bez pásu'], 'Ngồi ghế trẻ em và thắt dây.'],
  ], [
    ['Kudy jde chodec, když vedle silnice není chodník?', 'Không có vỉa hè thì đi bộ ở đâu?', 'po levé straně silnice', ['po pravé straně silnice', 'uprostřed silnice'], 'Ở Séc đi bên trái, ngược chiều xe.'],
    ['Co uděláš, když se míč zakutálí na silnici?', 'Bóng lăn ra đường thì làm gì?', 'zavolám dospělého', ['hned za ním běžím', 'skočím na silnici'], 'Không chạy ra đường, gọi người lớn.'],
    ['Kde si hrajeme?', 'Mình chơi ở đâu?', 'na hřišti', ['na silnici', 'na parkovišti'], 'Chơi ở sân chơi (hřiště).'],
  ], [
    ['Co řekneš, když voláš záchranku?', 'Gọi cấp cứu thì nói gì?', 'kdo volá, co se stalo a kde', ['jen „pomoc“ a zavěsím', 'nic'], 'Nói tên, chuyện gì, ở đâu.'],
    ['Co znamená blikající zelená pro chodce?', 'Đèn xanh nhấp nháy cho người đi bộ nghĩa là gì?', 'už nevstupuj na přechod', ['rychle běž', 'stůj na místě uprostřed'], 'Không bước xuống nữa, ai đang đi thì đi hết.'],
    ['Kdy smí dítě jezdit samo na kole po silnici?', 'Trẻ được tự đạp xe trên đường từ mấy tuổi?', 'od 10 let', ['od 5 let', 'od 3 let'], 'Luật Séc: từ 10 tuổi (nhỏ hơn phải có người lớn).'],
  ]],
  // ===== Prvouka lớp 2 =====
  'p2-body': [[
    ['Čím chodíme?', 'Mình đi bằng gì?', 'nohama', ['ušima', 'rukama'], 'Đi bằng chân (nohy).'],
    ['Čím žvýkáme jídlo?', 'Nhai thức ăn bằng gì?', 'zuby', ['ušima', 'nosem'], 'Nhai bằng răng (zuby).'],
    ['Kolik máme očí?', 'Mình có mấy mắt?', '2', ['1', '3'], 'Hai mắt.'],
  ], [
    ['Co děláme, když kýcháme?', 'Hắt hơi thì làm gì?', 'dáme si ruku nebo kapesník před pusu', ['kýcháme na kamaráda', 'nic'], 'Che miệng bằng khăn/khuỷu tay.'],
    ['Který smysl používáme, když posloucháme hudbu?', 'Nghe nhạc dùng giác quan nào?', 'sluch', ['čich', 'chuť'], 'Thính giác là sluch.'],
    ['Která část těla spojuje hlavu s trupem?', 'Bộ phận nối đầu với thân?', 'krk', ['loket', 'koleno'], 'Cổ là krk.'],
  ], [
    ['Kde je loket?', 'Khuỷu tay ở đâu?', 'na ruce', ['na noze', 'na hlavě'], 'Loket (khuỷu) ở tay; koleno ở chân.'],
    ['Kolik mléčných zubů má malé dítě?', 'Trẻ nhỏ có bao nhiêu răng sữa?', '20', ['32', '10'], 'Răng sữa 20 chiếc, người lớn 32.'],
    ['Který smysl nám řekne, že jsou kamna horká?', 'Giác quan nào báo bếp nóng?', 'hmat', ['zrak', 'sluch'], 'Xúc giác (hmat) cảm nhận nóng lạnh.'],
  ]],
  'p2-animals': [[
    ['Které zvíře mňouká?', 'Con nào kêu meo?', 'kočka', ['pes', 'kráva'], 'Mèo là kočka.'],
    ['Které zvíře štěká?', 'Con nào sủa?', 'pes', ['kočka', 'ovce'], 'Chó là pes.'],
    ['Co nám dává kráva?', 'Bò cho mình gì?', 'mléko', ['vejce', 'med'], 'Bò cho sữa (mléko).'],
  ], [
    ['Mládě kočky je…', 'Con của mèo là…', 'kotě', ['štěně', 'tele'], 'Mèo con là kotě.'],
    ['Mládě slepice je…', 'Con của gà mái là…', 'kuře', ['kůzle', 'hříbě'], 'Gà con là kuře.'],
    ['Co nám dává ovce?', 'Cừu cho mình gì?', 'vlnu', ['med', 'vejce'], 'Cừu cho len (vlna).'],
  ], [
    ['Samec slepice je…', 'Con trống của gà là…', 'kohout', ['kačer', 'beran'], 'Gà trống là kohout.'],
    ['Mládě prasete je…', 'Con của lợn là…', 'sele', ['tele', 'jehně'], 'Lợn con là sele.'],
    ['Které zvíře v lese má parohy?', 'Con nào trong rừng có gạc?', 'jelen', ['liška', 'zajíc'], 'Hươu đực (jelen) có gạc (parohy).'],
  ]],
  'p2-plants': [[
    ['Hruška je…', 'Quả lê là…', 'ovoce', ['zelenina', 'houba'], 'Lê là trái cây (ovoce).'],
    ['Brambora je…', 'Khoai tây là…', 'zelenina', ['ovoce', 'strom'], 'Khoai tây là rau củ (zelenina).'],
    ['Co má strom místo stonku?', 'Cây gỗ có gì thay cho thân thảo?', 'kmen', ['květ', 'kořen'], 'Thân cây gỗ là kmen.'],
  ], [
    ['Na kterém stromě rostou kaštany?', 'Hạt dẻ ngựa mọc trên cây nào?', 'na jírovci', ['na smrku', 'na bříze'], 'Kaštan mọc trên cây jírovec.'],
    ['Který strom má bílou kůru?', 'Cây nào vỏ trắng?', 'bříza', ['dub', 'smrk'], 'Bạch dương (bříza) vỏ trắng.'],
    ['Z čeho vyroste jablko?', 'Quả táo mọc ra từ đâu?', 'z květu', ['z kořene', 'z listu'], 'Hoa thụ phấn thành quả.'],
  ], [
    ['Kterou zeleninu jíme jako kořen?', 'Rau nào ăn phần rễ?', 'mrkev', ['salát', 'okurku'], 'Cà rốt là rễ củ.'],
    ['Kdy listnaté stromy shazují listí?', 'Cây lá rộng rụng lá khi nào?', 'na podzim', ['na jaře', 'v létě'], 'Mùa thu rụng lá.'],
    ['Co dělá kořen?', 'Rễ làm nhiệm vụ gì?', 'drží rostlinu a saje vodu', ['vyrábí květy', 'nese plody'], 'Rễ giữ cây và hút nước.'],
  ]],
  // ===== Prvouka lớp 3 =====
  'p3-czechia': [[
    ['Ve kterém městě je Pražský hrad?', 'Lâu đài Praha ở thành phố nào?', 'v Praze', ['v Brně', 'v Plzni'], 'Ở Praha.'],
    ['Které zvíře je ve státním znaku?', 'Con vật nào trên quốc huy Séc?', 'lev', ['orel', 'medvěd'], 'Sư tử hai đuôi (lev).'],
    ['Jakým jazykem se mluví v Česku?', 'Ở Séc nói tiếng gì?', 'česky', ['německy', 'polsky'], 'Tiếng Séc (čeština).'],
  ], [
    ['Druhé největší město Česka je…', 'Thành phố lớn thứ hai của Séc là…', 'Brno', ['Ostrava', 'Plzeň'], 'Brno.'],
    ['Kolik ocasů má lev ve státním znaku?', 'Sư tử trên quốc huy có mấy đuôi?', '2', ['1', '3'], 'Sư tử hai đuôi.'],
    ['Která řeka teče Prahou?', 'Sông nào chảy qua Praha?', 'Vltava', ['Morava', 'Odra'], 'Sông Vltava.'],
  ], [
    ['Ve kterém městě se vaří pivo Pilsner Urquell?', 'Bia Pilsner Urquell nấu ở đâu?', 'v Plzni', ['v Olomouci', 'v Liberci'], 'Plzeň.'],
    ['Kolik krajů má Česko?', 'Séc có bao nhiêu kraj (vùng)?', '14', ['8', '20'], '13 kraj + Praha = 14.'],
    ['Jak se jmenuje most v Praze, který nechal postavit Karel IV.?', 'Cây cầu ở Praha do Karel IV xây?', 'Karlův most', ['Nuselský most', 'Mánesův most'], 'Cầu Charles (Karlův most).'],
  ]],
  'p3-map': [[
    ['Kde je na mapě jih?', 'Hướng nam ở đâu trên bản đồ?', 'dole', ['nahoře', 'vlevo'], 'Nam ở dưới.'],
    ['Co znamená na mapě zelená barva?', 'Màu xanh lá trên bản đồ là?', 'nížiny a lesy', ['moře', 'hory'], 'Vùng thấp/đồng bằng.'],
    ['Opak východu je…', 'Ngược với đông là…', 'západ', ['sever', 'jih'], 'Tây (západ).'],
  ], [
    ['Kam ukazuje střelka kompasu?', 'Kim la bàn chỉ về đâu?', 'na sever', ['na jih', 'na západ'], 'Kim chỉ bắc.'],
    ['Kde je na mapě západ?', 'Hướng tây ở đâu trên bản đồ?', 'vlevo', ['vpravo', 'nahoře'], 'Tây bên trái, đông bên phải.'],
    ['Zmenšený obraz krajiny je…', 'Hình thu nhỏ của vùng đất là…', 'mapa', ['globus', 'fotka oblohy'], 'Bản đồ (mapa).'],
  ], [
    ['Zmenšený model Země je…', 'Mô hình thu nhỏ của Trái Đất là…', 'globus', ['mapa', 'kompas'], 'Quả địa cầu (globus).'],
    ['Která světová strana je mezi severem a východem?', 'Hướng giữa bắc và đông?', 'severovýchod', ['jihozápad', 'severozápad'], 'Đông bắc.'],
    ['Podle čeho se v lese poznají světové strany bez kompasu?', 'Trong rừng không có la bàn thì dựa vào gì?', 'podle slunce', ['podle ptáků', 'podle hub'], 'Mặt trời (sáng đông, trưa nam, chiều tây).'],
  ]],
  'p3-nature': [[
    ['Co z toho je živé?', 'Cái nào là vật sống?', 'strom', ['voda', 'písek'], 'Cây là sinh vật sống.'],
    ['Co z toho je neživé?', 'Cái nào là vật không sống?', 'vzduch', ['pes', 'tráva'], 'Không khí không sống.'],
    ['Voda v řece je v jakém skupenství?', 'Nước sông ở thể gì?', 'kapalném', ['pevném', 'plynném'], 'Thể lỏng.'],
  ], [
    ['Co se stane s vodou, když ji zahříváme na 100 °C?', 'Đun nước tới 100 °C thì sao?', 'vře a mění se v páru', ['zmrzne', 'zčerná'], 'Nước sôi thành hơi.'],
    ['Co potřebují živé organismy?', 'Sinh vật cần gì?', 'vodu, vzduch a potravu', ['jen kámen', 'jen tmu'], 'Nước, không khí, thức ăn.'],
    ['Odkud se bere voda v řekách?', 'Nước sông từ đâu ra?', 'z pramenů a deště', ['z písku', 'ze slunce'], 'Từ suối nguồn và mưa.'],
  ], [
    ['Jak se nazývá koloběh vody?', 'Vòng tuần hoàn của nước gọi là?', 'oběh vody v přírodě', ['fotosyntéza', 'trávení'], 'Bay hơi → mây → mưa → sông → biển.'],
    ['Co se stane s mokrým prádlem na slunci?', 'Quần áo ướt phơi nắng thì sao?', 'voda se vypaří a prádlo uschne', ['zmrzne', 'zvětší se'], 'Nước bay hơi, đồ khô.'],
    ['Půda vzniká hlavně z…', 'Đất hình thành chủ yếu từ…', 'rozpadlých hornin a zbytků rostlin', ['plastu', 'sněhu'], 'Đá vụn + xác thực vật.'],
  ]],
  'p3-health': [[
    ['Kolikrát denně si čistíme zuby?', 'Đánh răng mấy lần mỗi ngày?', 'dvakrát', ['jednou za týden', 'nikdy'], 'Sáng và tối.'],
    ['Co je zdravější?', 'Cái nào lành mạnh hơn?', 'zelenina', ['bonbony', 'chipsy'], 'Rau tốt hơn kẹo, snack.'],
    ['Co si oblékneme, když prší?', 'Trời mưa mặc gì?', 'pláštěnku', ['plavky', 'tričko bez rukávů'], 'Áo mưa (pláštěnka).'],
  ], [
    ['Co uděláš, když se řízneš do prstu?', 'Bị đứt tay thì làm gì?', 'umyji ránu a dám náplast', ['nic', 'olížu ji psovi'], 'Rửa và dán băng.'],
    ['Kolikrát denně je dobré jíst?', 'Nên ăn mấy bữa mỗi ngày?', 'asi pětkrát po menších porcích', ['jednou velmi hodně', 'jen večer'], 'Khoảng 5 bữa nhỏ.'],
    ['Kdy si myjeme ruce?', 'Khi nào phải rửa tay?', 'po záchodě a před jídlem', ['jen v neděli', 'nikdy'], 'Sau vệ sinh, trước khi ăn.'],
  ], [
    ['Co je očkování?', 'Tiêm chủng là gì?', 'ochrana před nemocí', ['druh sportu', 'jídlo'], 'Giúp cơ thể chống bệnh.'],
    ['Na co je dobré mléko a sýr?', 'Sữa và phô mai tốt cho gì?', 'na kosti a zuby', ['na vlasy', 'na nehty u nohou'], 'Có canxi cho xương, răng.'],
    ['Co uděláš, když tě na internetu píše cizí člověk?', 'Người lạ nhắn tin trên mạng thì làm gì?', 'řeknu to rodičům', ['pošlu mu adresu', 'půjdu se s ním sejít'], 'Báo bố mẹ, không cho thông tin.'],
  ]],
  // ===== Přírodověda lớp 4 =====
  'pr4-eco': [[
    ['Kde žije pstruh?', 'Cá hồi suối sống ở đâu?', 've studené horské řece', ['v poušti', 'na louce'], 'Suối lạnh trên núi.'],
    ['Kde žije krtek?', 'Chuột chũi sống ở đâu?', 'pod zemí', ['na stromě', 've vodě'], 'Dưới đất.'],
    ['Kde hnízdí čáp?', 'Cò làm tổ ở đâu?', 'na komíně nebo vysokém stromě', ['pod vodou', 'v noře'], 'Trên ống khói, cây cao.'],
  ], [
    ['Co jí sova?', 'Cú ăn gì?', 'myši', ['trávu', 'houby'], 'Cú bắt chuột.'],
    ['Které zvíře je býložravec?', 'Con nào ăn cỏ?', 'srnka', ['liška', 'sova'], 'Hoẵng (srnka) ăn cỏ, lá.'],
    ['Které zvíře je masožravec?', 'Con nào ăn thịt?', 'vlk', ['zajíc', 'kráva'], 'Sói ăn thịt.'],
  ], [
    ['Co je společenstvo?', 'Quần xã là gì?', 'rostliny a živočichové žijící spolu na jednom místě', ['jeden druh stromu', 'jen neživá příroda'], 'Nhiều loài sống chung một nơi.'],
    ['Kdo v lese rozkládá spadané listí?', 'Ai phân hủy lá rụng trong rừng?', 'houby, bakterie a žížaly', ['jeleni', 'ptáci'], 'Nấm, vi khuẩn, giun đất.'],
    ['Které zvíře je všežravec?', 'Con nào ăn tạp?', 'divoké prase', ['srnka', 'zajíc'], 'Lợn rừng ăn cả cây lẫn thịt.'],
  ]],
  'pr4-plants': [[
    ['Která část rostliny láká hmyz?', 'Bộ phận nào thu hút côn trùng?', 'květ', ['kořen', 'stonek'], 'Hoa có màu và mật.'],
    ['Která houba je jedlá?', 'Nấm nào ăn được?', 'hřib smrkový', ['muchomůrka zelená', 'muchomůrka červená'], 'Nấm hřib ăn được.'],
    ['Kde se tvoří semena?', 'Hạt hình thành ở đâu?', 'v plodu', ['v kořeni', 'v listu'], 'Trong quả.'],
  ], [
    ['Které rostliny nemají květy a rozmnožují se výtrusy?', 'Cây nào không có hoa, sinh sản bằng bào tử?', 'kapradiny', ['jabloně', 'tulipány'], 'Dương xỉ (kapradiny).'],
    ['Která rostlina je obilnina?', 'Cây nào là ngũ cốc?', 'pšenice', ['mrkev', 'jahoda'], 'Lúa mì (pšenice).'],
    ['Pod kloboukem hřibu najdeme…', 'Dưới mũ nấm hřib có…', 'rourky', ['lupeny', 'kořeny'], 'Hřib có ống (rourky), nấm khác có phiến (lupeny).'],
  ], [
    ['Co je opylení?', 'Thụ phấn là gì?', 'přenesení pylu na bliznu', ['zalévání rostliny', 'opadání listí'], 'Phấn hoa đến nhụy.'],
    ['Které plody roznáší vítr?', 'Quả nào phát tán nhờ gió?', 'chmýří pampelišky', ['jablko', 'třešeň'], 'Bông bồ công anh bay theo gió.'],
    ['Brambory jíme v podobě…', 'Khoai tây mình ăn phần nào?', 'hlíz', ['květů', 'listů'], 'Củ (hlízy) dưới đất.'],
  ]],
  'pr4-matter': [[
    ['Mléko je látka…', 'Sữa là chất…', 'kapalná', ['pevná', 'plynná'], 'Thể lỏng.'],
    ['Dřevo je látka…', 'Gỗ là chất…', 'pevná', ['kapalná', 'plynná'], 'Thể rắn.'],
    ['Čím měříme délku?', 'Đo chiều dài bằng gì?', 'metrem', ['teploměrem', 'váhou'], 'Thước mét.'],
  ], [
    ['V čem měříme objem vody?', 'Đo thể tích nước bằng đơn vị gì?', 'v litrech', ['v metrech', 'v kilogramech'], 'Lít.'],
    ['Co se stane s vodou v mrazáku?', 'Nước trong ngăn đá thì sao?', 'zmrzne', ['vypaří se', 'začne vřít'], 'Đóng băng.'],
    ['Co ve vodě plave?', 'Vật nào nổi trên nước?', 'dřevo', ['kámen', 'železný klíč'], 'Gỗ nhẹ hơn nước.'],
  ], [
    ['Co se ve vodě nerozpustí?', 'Chất nào không tan trong nước?', 'písek', ['sůl', 'cukr'], 'Cát không tan.'],
    ['Jak oddělíme písek od vody?', 'Tách cát khỏi nước bằng cách nào?', 'filtrací', ['mícháním', 'zmrazením'], 'Lọc (filtrace).'],
    ['Látky se při zahřátí obvykle…', 'Khi nóng lên, vật chất thường…', 'roztahují', ['zmenšují', 'mizí'], 'Nở ra khi nóng.'],
  ]],
  'pr4-weather': [[
    ['Co padá z mraků v zimě?', 'Mùa đông từ mây rơi xuống gì?', 'sníh', ['listí', 'písek'], 'Tuyết.'],
    ['Co si vezmeme, když prší?', 'Mưa thì mang gì?', 'deštník', ['slunečník na pláž', 'sáňky'], 'Ô (deštník).'],
    ['Odkud svítí slunce?', 'Mặt trời chiếu từ đâu?', 'z oblohy', ['ze země', 'z řeky'], 'Từ bầu trời.'],
  ], [
    ['Čím měříme rychlost větru?', 'Đo tốc độ gió bằng gì?', 'větroměrem', ['teploměrem', 'srážkoměrem'], 'Phong kế (větroměr).'],
    ['Čím měříme množství srážek?', 'Đo lượng mưa bằng gì?', 'srážkoměrem', ['větroměrem', 'kompasem'], 'Vũ kế (srážkoměr).'],
    ['Jinovatka vzniká, když…', 'Sương muối hình thành khi…', 'vodní pára zmrzne na předmětech', ['svítí slunce', 'fouká horký vítr'], 'Hơi nước đóng băng trên vật.'],
  ], [
    ['Co děláš při bouřce venku?', 'Gặp giông ngoài trời thì làm gì?', 'neschovávám se pod osamělý strom', ['vylezu na kopec', 'držím kovovou tyč'], 'Tránh cây đơn lẻ, chỗ cao.'],
    ['Teplotu vzduchu měříme ve stupních…', 'Nhiệt độ đo bằng độ…', 'Celsia', ['litrech', 'metrech'], 'Độ C.'],
    ['Kdy vzniká rosa?', 'Sương sớm (rosa) có khi nào?', 'ráno po chladné noci', ['v poledne', 'při bouřce'], 'Sáng sớm sau đêm lạnh.'],
  ]],
  // ===== Přírodověda lớp 5 =====
  'pr5-body': [[
    ['Čím jíme a mluvíme?', 'Ăn và nói bằng gì?', 'ústy', ['ušima', 'očima'], 'Miệng (ústa).'],
    ['Co tvoří kostru?', 'Bộ xương gồm gì?', 'kosti', ['svaly', 'vlasy'], 'Xương.'],
    ['Co nám umožňuje hýbat kostmi?', 'Cái gì giúp xương cử động?', 'svaly', ['nehty', 'vlasy'], 'Cơ (svaly).'],
  ], [
    ['Kam jde potrava z jícnu?', 'Thức ăn từ thực quản xuống đâu?', 'do žaludku', ['do plic', 'do srdce'], 'Xuống dạ dày.'],
    ['Který orgán je největší v těle?', 'Cơ quan lớn nhất cơ thể?', 'kůže', ['srdce', 'oko'], 'Da.'],
    ['Kde se vstřebávají živiny?', 'Chất dinh dưỡng hấp thụ ở đâu?', 'v tenkém střevě', ['v plicích', 'v ledvinách'], 'Ruột non.'],
  ], [
    ['Co je páteř?', 'Cột sống là gì?', 'řada obratlů', ['jeden sval', 'část mozku'], 'Chuỗi đốt sống (obratle).'],
    ['Krev se vrací do srdce…', 'Máu trở về tim qua…', 'žilami', ['tepnami', 'nervy'], 'Tĩnh mạch (žíly).'],
    ['Která část oka propouští světlo?', 'Bộ phận nào của mắt cho ánh sáng vào?', 'zornice', ['víčko', 'řasa'], 'Đồng tử (zornice).'],
  ]],
  'pr5-space': [[
    ['Co svítí na obloze ve dne?', 'Ban ngày cái gì chiếu sáng?', 'Slunce', ['Měsíc', 'Polárka'], 'Mặt Trời.'],
    ['Jaký tvar má Země?', 'Trái Đất hình gì?', 'koule', ['kostka', 'placka'], 'Hình cầu (gần tròn).'],
    ['Co obíhá kolem Země?', 'Cái gì quay quanh Trái Đất?', 'Měsíc', ['Slunce', 'Mars'], 'Mặt Trăng.'],
  ], [
    ['Která planeta se nazývá rudá?', 'Hành tinh đỏ là?', 'Mars', ['Venuše', 'Neptun'], 'Sao Hỏa.'],
    ['Proč se střídá den a noc?', 'Vì sao có ngày đêm?', 'Země se otáčí kolem své osy', ['Slunce zhasíná', 'Měsíc zakrývá Slunce'], 'Trái Đất tự quay.'],
    ['Proč se střídají roční období?', 'Vì sao có các mùa?', 'osa Země je nakloněná a Země obíhá Slunce', ['Slunce se vzdaluje', 'mraky'], 'Trục nghiêng + quay quanh Mặt Trời.'],
  ], [
    ['Která planeta je nejdál od Slunce?', 'Hành tinh xa Mặt Trời nhất?', 'Neptun', ['Mars', 'Jupiter'], 'Sao Hải Vương.'],
    ['Která planeta je nejteplejší?', 'Hành tinh nóng nhất?', 'Venuše', ['Merkur', 'Mars'], 'Sao Kim (khí quyển dày giữ nhiệt).'],
    ['Kdo byl první člověk ve vesmíru?', 'Người đầu tiên bay vào vũ trụ?', 'Jurij Gagarin', ['Neil Armstrong', 'Vladimír Remek'], 'Gagarin, năm 1961.'],
  ]],
  'pr5-energy': [[
    ['Do jaké barvy kontejneru patří bílé sklo?', 'Thủy tinh trắng bỏ thùng màu gì?', 'do bílé', ['do modré', 'do žluté'], 'Thùng trắng.'],
    ['Co potřebuje žárovka, aby svítila?', 'Bóng đèn cần gì để sáng?', 'elektrický proud', ['vodu', 'písek'], 'Dòng điện.'],
    ['Co patří do bioodpadu?', 'Cái gì bỏ vào rác hữu cơ?', 'slupky od ovoce', ['plechovka', 'sklenice'], 'Vỏ trái cây.'],
  ], [
    ['Který zdroj energie je obnovitelný?', 'Nguồn năng lượng nào tái tạo?', 'vítr', ['uhlí', 'ropa'], 'Gió.'],
    ['Co je izolant (nevede proud)?', 'Vật cách điện là?', 'guma', ['měď', 'hliník'], 'Cao su.'],
    ['Kam patří vybité baterie?', 'Pin hết bỏ đâu?', 'do sběrného boxu na baterie', ['do koše', 'do řeky'], 'Hộp thu gom pin.'],
  ], [
    ['Co je elektrický obvod?', 'Mạch điện là gì?', 'uzavřená cesta, kterou teče proud', ['druh baterie', 'kus drátu ve vodě'], 'Đường kín cho dòng điện chạy.'],
    ['Co vyrábí vodní elektrárna?', 'Nhà máy thủy điện làm ra gì?', 'elektřinu z proudící vody', ['vodu z elektřiny', 'uhlí'], 'Điện từ dòng nước.'],
    ['Proč nesaháme na zásuvku mokrou rukou?', 'Vì sao không sờ ổ điện bằng tay ướt?', 'voda vede proud a hrozí úraz', ['zásuvka by zrezivěla', 'nic se nestane'], 'Nước dẫn điện, nguy hiểm.'],
  ]],
  'pr5-ecology': [[
    ['Co uděláme s odpadkem v lese?', 'Rác trong rừng thì làm gì?', 'odneseme ho do koše', ['necháme ho tam', 'zahrabeme ho'], 'Mang về bỏ thùng.'],
    ['Co šetří vodu?', 'Việc gì tiết kiệm nước?', 'sprchování místo vany', ['puštěný kohoutek', 'mytí auta každý den'], 'Tắm vòi sen.'],
    ['Co šetří přírodu?', 'Việc gì bảo vệ thiên nhiên?', 'chodit pěšky nebo jezdit na kole', ['jezdit autem na krátké cesty', 'pálit odpad'], 'Đi bộ, đạp xe.'],
  ], [
    ['Kam patří plastová láhev?', 'Chai nhựa bỏ đâu?', 'do žlutého kontejneru', ['do lesa', 'do bioodpadu'], 'Thùng vàng.'],
    ['Co je skleníkový efekt?', 'Hiệu ứng nhà kính là gì?', 'oteplování Země kvůli plynům ve vzduchu', ['pěstování rajčat', 'ochlazení moře'], 'Khí giữ nhiệt làm Trái Đất ấm lên.'],
    ['Co ohrožuje lesy v Česku?', 'Cái gì đe dọa rừng ở Séc?', 'kůrovec a sucho', ['sníh', 'veverky'], 'Bọ vỏ cây và hạn hán.'],
  ], [
    ['Která zvířata jsou v Česku chráněná?', 'Loài nào được bảo vệ ở Séc?', 'rys a vydra', ['potkan a moucha', 'slepice a husa'], 'Linh miêu, rái cá.'],
    ['Co je kompost?', 'Phân ủ (kompost) là gì?', 'hnojivo z rozložených zbytků rostlin', ['druh plastu', 'umělá voda'], 'Rác hữu cơ phân hủy thành phân bón.'],
    ['Proč nevypouštíme oleje do odpadu?', 'Vì sao không đổ dầu xuống cống?', 'znečišťují vodu', ['voní', 'pomáhají rybám'], 'Gây ô nhiễm nước.'],
  ]],
  // ===== Vlastivěda lớp 4–5 =====
  'v4-geo': [[
    ['Které pohoří je na severu Česka?', 'Dãy núi nào ở phía bắc Séc?', 'Krkonoše', ['Šumava', 'Bílé Karpaty'], 'Krkonoše.'],
    ['Největší řeka Moravy je…', 'Sông lớn nhất Moravia là…', 'Morava', ['Vltava', 'Ohře'], 'Sông Morava.'],
    ['Nížina je…', 'Đồng bằng (nížina) là…', 'rovná a nízko položená krajina', ['vysoká hora', 'jezero'], 'Vùng đất thấp, bằng.'],
  ], [
    ['Kde pramení Vltava?', 'Sông Vltava bắt nguồn ở đâu?', 'na Šumavě', ['v Krkonoších', 'v Jeseníkách'], 'Šumava.'],
    ['Které pohoří je na hranici s Německem na severozápadě?', 'Dãy núi giáp Đức phía tây bắc?', 'Krušné hory', ['Beskydy', 'Jeseníky'], 'Krušné hory.'],
    ['Kde pramení Labe?', 'Sông Labe bắt nguồn ở đâu?', 'v Krkonoších', ['na Šumavě', 'v Beskydech'], 'Krkonoše.'],
  ], [
    ['Která nížina je kolem řeky Labe?', 'Đồng bằng quanh sông Labe?', 'Polabská nížina', ['Dyjsko-svratecký úval', 'Hornomoravský úval'], 'Polabí.'],
    ['Nejvyšší hora Moravy je…', 'Núi cao nhất Moravia là…', 'Praděd', ['Lysá hora', 'Radhošť'], 'Praděd 1 491 m.'],
    ['Které pohoří je na východě Česka u Slovenska?', 'Dãy núi phía đông giáp Slovakia?', 'Beskydy', ['Krušné hory', 'Šumava'], 'Beskydy (Karpaty).'],
  ]],
  'v4-neighbors': [[
    ['Se kterým státem sousedí Česko na západě?', 'Séc giáp nước nào phía tây?', 's Německem', ['s Polskem', 'se Slovenskem'], 'Đức.'],
    ['Jakým jazykem se mluví v Rakousku?', 'Áo nói tiếng gì?', 'německy', ['česky', 'polsky'], 'Tiếng Đức.'],
    ['Jakým jazykem se mluví na Slovensku?', 'Slovakia nói tiếng gì?', 'slovensky', ['německy', 'maďarsky'], 'Tiếng Slovak.'],
  ], [
    ['Čím se platí na Slovensku?', 'Ở Slovakia trả bằng tiền gì?', 'eurem', ['korunou', 'zlotým'], 'Euro.'],
    ['Čím se platí v Polsku?', 'Ở Ba Lan trả bằng tiền gì?', 'zlotým', ['eurem', 'korunou'], 'Złoty.'],
    ['Se kterým sousedem jsme tvořili jeden stát?', 'Séc từng chung một nước với ai?', 'se Slovenskem', ['s Rakouskem', 's Polskem'], 'Tiệp Khắc (Československo).'],
  ], [
    ['S kterým sousedem má Česko nejdelší hranici?', 'Séc có biên giới dài nhất với nước nào?', 's Německem', ['se Slovenskem', 's Rakouskem'], 'Đức (khoảng 800 km).'],
    ['Kdy se rozdělilo Československo?', 'Tiệp Khắc tách ra khi nào?', '1. ledna 1993', ['1918', '1989'], '1/1/1993.'],
    ['Která řeka tvoří část hranice s Rakouskem?', 'Sông nào là một đoạn biên giới với Áo?', 'Dyje', ['Ohře', 'Jizera'], 'Sông Dyje.'],
  ]],
  'v4-state': [[
    ['Česká republika je…', 'Cộng hòa Séc là…', 'demokratický stát', ['království', 'část Německa'], 'Nhà nước dân chủ.'],
    ['Co je státní vlajka?', 'Quốc kỳ là gì?', 'jeden ze státních symbolů', ['druh jídla', 'písnička'], 'Biểu tượng quốc gia.'],
    ['Hlavní město ČR je…', 'Thủ đô Séc là…', 'Praha', ['Brno', 'Ostrava'], 'Praha.'],
  ], [
    ['Kdo volí prezidenta?', 'Ai bầu tổng thống?', 'občané v přímé volbě', ['jen vláda', 'starostové'], 'Dân bầu trực tiếp (từ 2013).'],
    ['Na kolik let se volí prezident?', 'Tổng thống nhiệm kỳ mấy năm?', 'na 5 let', ['na 2 roky', 'na 10 let'], '5 năm.'],
    ['Od kolika let smí člověk volit?', 'Từ bao nhiêu tuổi được đi bầu?', 'od 18 let', ['od 15 let', 'od 21 let'], '18 tuổi.'],
  ], [
    ['Co je Ústava?', 'Hiến pháp là gì?', 'nejdůležitější zákon státu', ['školní řád', 'státní hymna'], 'Luật cơ bản nhất.'],
    ['Kolik poslanců má Poslanecká sněmovna?', 'Hạ viện có bao nhiêu nghị sĩ?', '200', ['81', '100'], '200 poslanců.'],
    ['Kolik senátorů má Senát?', 'Thượng viện có bao nhiêu thượng nghị sĩ?', '81', ['200', '14'], '81 senátorů.'],
  ]],
  'v5-hist1': [[
    ['Kdo podle pověsti založil Prahu?', 'Theo truyền thuyết ai lập ra Praha?', 'kněžna Libuše', ['Karel IV.', 'Jan Hus'], 'Libuše tiên tri thành Praha.'],
    ['Kdo napsal Staré pověsti české?', 'Ai viết Truyền thuyết Séc cổ?', 'Alois Jirásek', ['Karel Čapek', 'Jan Hus'], 'Alois Jirásek.'],
    ['Kde je pohřben svatý Václav?', 'Thánh Václav an táng ở đâu?', 'v katedrále sv. Víta v Praze', ['v Brně', 'na Sněžce'], 'Nhà thờ thánh Vít.'],
  ], [
    ['Kdo přinesl na Velkou Moravu písmo – hlaholici?', 'Ai mang chữ Glagolitic đến Đại Moravia?', 'Cyril a Metoděj', ['Karel IV.', 'Libuše'], 'Cyril và Metoděj.'],
    ['Která česká královna byla matkou Karla IV.?', 'Mẹ của Karel IV là ai?', 'Eliška Přemyslovna', ['Marie Terezie', 'Libuše'], 'Eliška Přemyslovna.'],
    ['Který hrad nechal postavit Karel IV. pro korunovační klenoty?', 'Lâu đài Karel IV xây để giữ vương miện?', 'Karlštejn', ['Křivoklát', 'Bouzov'], 'Karlštejn.'],
  ], [
    ['Kdo byli husité?', 'Người Hussite là ai?', 'stoupenci Jana Husa', ['vojáci Karla IV.', 'Slované z Velké Moravy'], 'Những người theo Jan Hus.'],
    ['Kdo vedl husitská vojska?', 'Ai chỉ huy quân Hussite?', 'Jan Žižka', ['Přemysl Otakar II.', 'Karel IV.'], 'Jan Žižka.'],
    ['Kterému králi se říkalo „král železný a zlatý“?', 'Vua nào gọi là “vua sắt và vàng”?', 'Přemysl Otakar II.', ['Václav IV.', 'Jiří z Poděbrad'], 'Přemysl Otakar II.'],
  ]],
  'v5-hist2': [[
    ['Kdo byl prvním prezidentem Československa?', 'Tổng thống đầu tiên của Tiệp Khắc?', 'T. G. Masaryk', ['Václav Havel', 'Karel IV.'], 'Masaryk.'],
    ['Kdy slavíme vznik Československa?', 'Ngày lập Tiệp Khắc là ngày nào?', '28. října', ['1. ledna', '17. listopadu'], '28/10.'],
    ['17. listopadu si připomínáme…', 'Ngày 17/11 kỷ niệm…', 'boj za svobodu a demokracii', ['Vánoce', 'Den matek'], 'Ngày đấu tranh cho tự do (1939, 1989).'],
  ], [
    ['Která panovnice vládla v 18. století?', 'Nữ hoàng nào trị vì thế kỷ 18?', 'Marie Terezie', ['Libuše', 'Eliška Přemyslovna'], 'Marie Terezie.'],
    ['Co zrušil Josef II.?', 'Josef II bãi bỏ gì?', 'nevolnictví', ['školy', 'češtinu'], 'Chế độ nông nô (1781).'],
    ['Kdy začala 2. světová válka?', 'Thế chiến 2 bắt đầu khi nào?', '1939', ['1914', '1968'], '1939.'],
  ], [
    ['Jak se jmenovalo hnutí za obnovu češtiny?', 'Phong trào phục hưng tiếng Séc gọi là?', 'národní obrození', ['husitství', 'baroko'], 'Národní obrození.'],
    ['Kdo napsal první velký slovník češtiny v obrození?', 'Ai viết từ điển Séc lớn thời phục hưng?', 'Josef Jungmann', ['Jan Neruda', 'Josef Lada'], 'Josef Jungmann.'],
    ['Které období v roce 1968 skončilo okupací?', 'Thời kỳ nào năm 1968 kết thúc bởi chiếm đóng?', 'Pražské jaro', ['sametová revoluce', 'národní obrození'], 'Mùa xuân Praha.'],
  ]],
  'v5-europe': [[
    ['Hlavní město Polska je…', 'Thủ đô Ba Lan là…', 'Varšava', ['Krakov', 'Vídeň'], 'Warszawa.'],
    ['Hlavní město Rakouska je…', 'Thủ đô Áo là…', 'Vídeň', ['Salcburk', 'Linec'], 'Wien.'],
    ['Na kterém kontinentu leží Česko?', 'Séc nằm ở châu lục nào?', 'v Evropě', ['v Asii', 'v Africe'], 'Châu Âu.'],
  ], [
    ['Hlavní město Řecka je…', 'Thủ đô Hy Lạp là…', 'Atény', ['Řím', 'Sofie'], 'Athens.'],
    ['Nejvyšší hora Alp je…', 'Núi cao nhất dãy Alps?', 'Mont Blanc', ['Sněžka', 'Etna'], 'Mont Blanc.'],
    ['Která řeka teče přes Vídeň a Budapešť?', 'Sông nào chảy qua Vienna và Budapest?', 'Dunaj', ['Rýn', 'Labe'], 'Sông Danube (Dunaj).'],
  ], [
    ['Ve kterém městě sídlí Evropský parlament?', 'Nghị viện châu Âu đặt ở đâu?', 've Štrasburku', ['v Praze', 'v Madridu'], 'Strasbourg (và Brussels).'],
    ['Který stát je největší v Evropě?', 'Nước lớn nhất châu Âu?', 'Rusko', ['Francie', 'Německo'], 'Nga.'],
    ['Které moře je na severu Evropy?', 'Biển nào phía bắc châu Âu?', 'Severní moře', ['Středozemní moře', 'Černé moře'], 'Biển Bắc.'],
  ]],
  'v5-map': [[
    ['Kde je na mapě východ?', 'Hướng đông trên bản đồ ở đâu?', 'vpravo', ['vlevo', 'dole'], 'Bên phải.'],
    ['Co znamená na mapě modrá čára?', 'Đường màu xanh dương trên bản đồ là?', 'řeka', ['silnice', 'hranice'], 'Sông.'],
    ['Plán města je…', 'Bản đồ thành phố là…', 'mapa s ulicemi', ['globus', 'kompas'], 'Bản đồ có đường phố.'],
  ], [
    ['Co je nadmořská výška?', 'Độ cao so với mực nước biển là?', 'výška nad hladinou moře', ['hloubka řeky', 'délka cesty'], 'Đo từ mặt biển.'],
    ['Měřítko 1 : 10 000 znamená, že 1 cm na mapě je…', 'Tỉ lệ 1 : 10 000 thì 1 cm là…', '100 m', ['10 m', '1 km'], '10 000 cm = 100 m.'],
    ['Na turistické mapě značí čtyři barvy…', 'Bốn màu trên biển chỉ đường đi bộ là…', 'turistické značené cesty', ['kraje', 'řeky'], 'Đỏ, xanh dương, xanh lá, vàng.'],
  ], [
    ['Na mapě 1 : 50 000 jsou dvě obce 4 cm od sebe. Jak daleko jsou?', 'Bản đồ 1:50 000, hai làng cách 4 cm. Thực tế bao xa?', '2 km', ['20 km', '200 m'], '4 × 500 m = 2 km.'],
    ['Jak se jmenuje čára, která spojuje místa se stejnou výškou?', 'Đường nối các điểm cùng độ cao?', 'vrstevnice', ['rovnoběžka', 'poledník'], 'Đường đồng mức.'],
    ['Husté vrstevnice znamenají…', 'Đường đồng mức dày đặc nghĩa là…', 'prudký svah', ['rovinu', 'jezero'], 'Dốc đứng.'],
  ]],
}

// Câu sinh từ bảng dữ liệu, gộp vào câu viết tay
const GEN: Record<string, () => X> = { 'p2-months': monthsGen, 'p2-animals': animalsGen, 'v5-europe': europeGen, 'v4-kraje': krajeGen, 'pr5-space': planetsGen }
for (const [id, g] of Object.entries(GEN)) {
  const add = g()
  const cur = EXTRA[id] ?? [[], [], []]
  const x = EXTRA[id + '-x']; if (x) { cur[0].push(...x[0]); cur[1].push(...x[1]); cur[2].push(...x[2]); delete EXTRA[id + '-x'] }
  EXTRA[id] = [[...cur[0], ...add[0]], [...cur[1], ...add[1]], [...cur[2], ...add[2]]]
}

// Câu viết thêm theo từng đợt (thư mục more/)
const MORE: Record<string, X[]> = {
  'p1-family': [P1_FAMILY], 'p1-school': [P1_SCHOOL, P1_SCHOOL_2], 'p1-seasons': [P1_SEASONS, P1_SEASONS_2], 'p1-safety': [P1_SAFETY, P1_SAFETY_2],
  'p2-body': [P2_BODY, P2_BODY_2], 'p2-plants': [P2_PLANTS, P2_PLANTS_2], 'p3-czechia': [P3_CZECHIA, P3_MORE.czechia, P3_MORE2.czechia], 'p3-map': [P3_MAP, P3_MORE.map, P3_MORE2.map], 'p3-nature': [P3_NATURE, P3_MORE.nature, P3_MORE2.nature], 'p3-health': [P3_HEALTH, P3_MORE.health, P3_MORE2.health],
  'pr4-eco': [PR4_ECO, PR4_MORE.eco, PR4_MORE2.eco, PR4_MORE3.eco], 'pr4-plants': [PR4_PLANTS, PR4_MORE.plants, PR4_MORE2.plants, PR4_MORE3.plants], 'pr4-matter': [PR4_MATTER, PR4_MORE.matter, PR4_MORE2.matter, PR4_MORE3.matter], 'pr4-weather': [PR4_WEATHER, PR4_MORE.weather, PR4_MORE2.weather, PR4_MORE3.weather],
  'pr5-body': [PR5_BODY, PR5_MORE.body], 'pr5-energy': [PR5_ENERGY, PR5_MORE.energy], 'pr5-ecology': [PR5_ECOLOGY, PR5_MORE.ecology], 'pr5-space': [PR5_MORE.space],
  'v4-geo': [V4_GEO], 'v4-neighbors': [V4_NEIGHBORS], 'v4-state': [V4_STATE], 'v5-hist1': [V5_HIST1], 'v5-hist2': [V5_HIST2], 'v5-map': [V5_MAP], 'v5-europe': [V5_EUROPE],
}
for (const [id, list] of Object.entries(MORE)) {
  const cur = EXTRA[id] ?? [[], [], []]
  for (const x of list) { cur[0].push(...x[0]); cur[1].push(...x[1]); cur[2].push(...x[2]) }
  EXTRA[id] = cur
}

// Câu bổ sung hằng ngày (thư mục daily/)
for (const [id, x] of Object.entries(DAILY)) {
  const cur = EXTRA[id] ?? [[], [], []]
  cur[0].push(...x[0]); cur[1].push(...x[1]); cur[2].push(...x[2])
  EXTRA[id] = cur
}
