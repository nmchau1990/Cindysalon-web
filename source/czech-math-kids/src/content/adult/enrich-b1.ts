// B1 – phần học thêm cho các bài có sẵn
export const ENRICH_B1: Record<string, string> = {
  'czb1-cases': `
# table: Sedm pádů – otázky a předložky
Pád | Otázka | Předložky / slovesa
1. | kdo? co? | podmět: To je pan Novák.
2. | koho? čeho? | bez, do, z, od, u, kromě, během, podle, vedle
3. | komu? čemu? | k, kvůli, díky, proti, naproti; dát, pomáhat, volat
4. | koho? co? | pro, na (kam), za (cena); mít, vidět, potřebovat
5. | oslovení | Pane Nováku! Paní Nováková!
6. | o kom? o čem? | o, v, na (kde), po, při
7. | kým? čím? | s, před, za (kde), pod, nad, mezi; jet autem
# table: Vzory – jednotné číslo
Pád | pán (muž živý) | hrad (muž neživý) | žena | město
1. | pán | hrad | žena | město
2. | pána | hradu | ženy | města
3. | pánovi | hradu | ženě | městu
4. | pána | hrad | ženu | město
6. | pánovi | hradě / hradu | ženě | městě
7. | pánem | hradem | ženou | městem
# dialog: Na poště
Úřednice: Komu je ten balík? | Bưu kiện này gửi cho ai?
Kim: Mému bratrovi do Vietnamu. | Cho em trai tôi ở Việt Nam.
Úřednice: Co je uvnitř? | Bên trong có gì?
Kim: Oblečení pro děti a pár knih. | Quần áo trẻ em và vài quyển sách.
Úřednice: Pošlete ho letecky, nebo po zemi? | Gửi máy bay hay đường bộ?
Kim: Letecky, s pojištěním. | Máy bay, có bảo hiểm.
# read: Stěhování
Minulý měsíc jsme se stěhovali z Prahy do Brna. Kvůli práci manžela jsme museli najít byt blízko centra. Díky kamarádce jsme našli hezký byt vedle parku. Bez pomoci sousedů bychom to nezvládli. Teď bydlíme mezi školou a nádražím.
# readvi
Tháng trước chúng tôi chuyển từ Praha đến Brno. Vì công việc của chồng nên phải tìm nhà gần trung tâm. Nhờ một người bạn mà chúng tôi tìm được căn hộ đẹp cạnh công viên. Không có hàng xóm giúp thì chúng tôi không làm nổi. Giờ chúng tôi sống giữa trường học và nhà ga.
# rq
Proč se stěhovali? | Tại sao họ chuyển nhà? | kvůli práci manžela | kvůli škole dětí; kvůli nemoci | kvůli práci manžela.
Kdo jim pomohl najít byt? | Ai giúp tìm nhà? | kamarádka | realitní kancelář; manžel | díky kamarádce.
Kde je byt? | Căn hộ ở đâu? | vedle parku | u nádraží v centru; za městem | vedle parku.
`,
  'czb1-aspect': `
# table: Vidové páry
Nedokonavé (proces, opakování) | Dokonavé (výsledek, jednou)
dělat | udělat
psát | napsat
platit | zaplatit
kupovat | koupit
dávat | dát
brát | vzít
říkat | říct
vracet | vrátit
# table: Čas a vid
Čas | Nedokonavé | Dokonavé
minulost | Psal jsem dopis. (đang viết) | Napsal jsem dopis. (đã viết xong)
přítomnost | Píšu dopis. | – (không có)
budoucnost | Budu psát dopis. | Napíšu dopis.
# dialog: Daňové přiznání
Účetní: Už jste zaplatil zálohy na pojištění? | Anh đã đóng tạm ứng bảo hiểm chưa?
Son: Platím každý měsíc, ale za prosinec jsem zapomněl. | Tôi đóng hằng tháng, nhưng tháng 12 thì quên.
Účetní: Zaplaťte to co nejdřív. Pošlu vám číslo účtu. | Đóng sớm nhất có thể. Tôi gửi anh số tài khoản.
Son: Dobře, zaplatím to dnes. | Vâng, hôm nay tôi đóng.
Účetní: A přiznání podám do konce března. | Còn tờ khai tôi nộp trước cuối tháng 3.
# read: Den v salonu
Ráno jsem otevřela salon a uvařila kávu. Celé dopoledne jsem stříhala zákaznice. V poledne jsem rychle snědla polévku. Odpoledne jsem dělala nehty a mezitím zvonil telefon. Večer jsem spočítala tržbu a zavřela salon.
# readvi
Sáng tôi mở tiệm và pha cà phê. Cả buổi sáng tôi cắt tóc cho khách. Trưa tôi ăn vội bát súp. Chiều tôi làm móng, trong lúc đó điện thoại cứ reo. Tối tôi tính doanh thu và đóng tiệm.
# rq
Co dělala celé dopoledne? | Cả buổi sáng làm gì? | stříhala zákaznice | dělala nehty; počítala tržbu | stříhala (quá trình).
Co snědla v poledne? | Trưa ăn gì? | polévku | řízek; nic | snědla polévku.
Co udělala večer? | Tối làm gì? | spočítala tržbu a zavřela salon | uvařila kávu; volala zákaznicím | spočítala + zavřela.
`,
  'czb1-cond': `
# table: Podmiňovací způsob
Osoba | bych | kdyby | aby
já | dělal/a bych | kdybych dělal/a | abych dělal/a
ty | dělal/a bys | kdybys dělal/a | abys dělal/a
on, ona | dělal/a by | kdyby dělal/a | aby dělal/a
my | dělali bychom | kdybychom dělali | abychom dělali
vy | dělali byste | kdybyste dělali | abyste dělali
oni | dělali by | kdyby dělali | aby dělali
# table: Zdvořilé fráze
Méně zdvořile | Zdvořile
Chci… | Chtěl/a bych…
Můžete…? | Mohl/a byste…?
Dejte mi… | Prosil/a bych…
Musíte… | Bylo by dobré, kdybyste…
# dialog: Plány
Klára: Co bys dělal, kdybys vyhrál milion? | Nếu trúng một triệu anh sẽ làm gì?
Quang: Koupil bych byt a otevřel druhý salon. | Tôi sẽ mua căn hộ và mở tiệm thứ hai.
Klára: A nechtěl bys cestovat? | Không muốn đi du lịch à?
Quang: Chtěl, ale nejdřív bych splatil hypotéku. | Có, nhưng trước hết tôi sẽ trả hết khoản vay.
Klára: To je rozumné. | Thế là hợp lý.
# read: E-mail sousedovi
Dobrý den, pane Horáku, chtěla bych Vás poprosit o malou laskavost. Příští týden budeme ve Vietnamu. Mohl byste nám zalévat květiny? Kdybyste měl čas, mohl byste také vybírat poštu. Byla bych Vám moc vděčná. Lan
# readvi
Chào ông Horák, tôi muốn nhờ ông một việc nhỏ. Tuần sau chúng tôi về Việt Nam. Ông có thể tưới hoa giúp chúng tôi không? Nếu ông có thời gian, ông lấy thư giúp luôn được không? Tôi rất biết ơn ông. Lan
# rq
Proč Lan píše? | Tại sao Lan viết thư? | chce poprosit o laskavost | chce si stěžovat; zve souseda na večeři | poprosit o laskavost.
Co má soused dělat? | Hàng xóm phải làm gì? | zalévat květiny a vybírat poštu | venčit psa; uklízet byt | květiny + pošta.
Kde bude Lan? | Lan sẽ ở đâu? | ve Vietnamu | v nemocnici; v Praze | ve Vietnamu.
`,
  'czb1-conj': `
# table: Spojky
Význam | Spojky | Příklad
a, ale | a, ale, nebo, ani | Mám čas, ale nemám peníze.
příčina | protože, jelikož | Nepřišel, protože byl nemocný.
následek | proto, takže | Byl nemocný, proto nepřišel.
přípustka | i když, přestože | I když prší, jdeme ven.
čas | když, až, než, zatímco | Až přijdeš, zavolej.
podmínka | když, jestli, pokud | Pokud budete mít čas, přijďte.
účel | aby | Šetříme, abychom koupili byt.
# table: Který – v pádech
Pád | muž | žena | střední
1. | který | která | které
2. | kterého | které | kterého
3. | kterému | které | kterému
4. | kterého / který | kterou | které
7. | kterým | kterou | kterým
# dialog: Proč jsi nepřišel?
Lenka: Proč jsi včera nepřišel na schůzi? | Hôm qua sao anh không đến họp?
Bao: Protože jsem musel vyzvednout syna, který byl nemocný. | Vì tôi phải đón con trai bị ốm.
Lenka: Škoda, že jsi nezavolal. | Tiếc là anh không gọi báo.
Bao: Máš pravdu. Až bude další schůze, určitě přijdu. | Chị nói đúng. Lần họp sau chắc chắn tôi đến.
# read: Proč se učím česky
Česky se učím, protože chci dostat občanství. I když bydlím v Česku patnáct let, pořád dělám chyby. Moje děti, které chodí do české školy, mluví lépe než já. Proto chodím do kurzu, kde se učíme gramatiku i konverzaci. Až udělám zkoušku, budu mít radost.
# readvi
Tôi học tiếng Séc vì muốn có quốc tịch. Mặc dù sống ở Séc 15 năm, tôi vẫn mắc lỗi. Các con tôi học trường Séc nên nói giỏi hơn tôi. Vì vậy tôi đi học lớp, nơi chúng tôi học cả ngữ pháp lẫn hội thoại. Khi thi đậu, tôi sẽ rất vui.
# rq
Proč se učí česky? | Tại sao học tiếng Séc? | chce dostat občanství | kvůli práci; kvůli dětem | chce dostat občanství.
Kdo mluví lépe česky? | Ai nói tiếng Séc giỏi hơn? | jeho děti | jeho manželka; on | děti mluví lépe.
Co se učí v kurzu? | Lớp học gì? | gramatiku i konverzaci | jen gramatiku; jen psaní | gramatiku i konverzaci.
`,
  'czb1-letter': `
# table: Struktura úředního dopisu
Část | Příklad
odesílatel, datum | Lan Nguyenová, Rybní 12, Vyšší Brod, 5. 12. 2026
předmět | Žádost o prodloužení lhůty
oslovení | Vážená paní, / Vážený pane,
úvod | Obracím se na Vás s žádostí o…
hlavní část | Dne 1. 12. jsem obdržela výzvu…
závěr | Předem děkuji za vyřízení.
pozdrav, podpis | S pozdravem Lan Nguyenová
# table: Formální × neformální
Formální | Neformální
Vážený pane Nováku, | Ahoj Petře,
Obracím se na Vás… | Píšu ti, protože…
Mohl byste mi prosím sdělit…? | Napiš mi…
S pozdravem | Měj se / Pa
# dialog: Reklamace v obchodě
Zákazník: Dobrý den, chci reklamovat tuto pračku. | Chào chị, tôi muốn khiếu nại máy giặt này.
Prodavačka: Co s ní je? | Nó bị sao ạ?
Zákazník: Neždímá a teče z ní voda. Koupil jsem ji před dvěma měsíci. | Không vắt và bị rò nước. Tôi mua cách đây hai tháng.
Prodavačka: Máte účtenku? | Anh có hóa đơn không?
Zákazník: Ano, tady. | Có, đây.
Prodavačka: Sepíšeme reklamační protokol. Vyřídíme ji do třiceti dnů. | Chúng tôi lập biên bản khiếu nại. Sẽ giải quyết trong 30 ngày.
# read: Odpověď z úřadu
Vážená paní Nguyenová, děkujeme za Vaši žádost ze dne 2. 12. Lhůtu pro doložení dokladů prodlužujeme do 31. 12. Doklady můžete zaslat poštou nebo do datové schránky. S pozdravem Ing. Petr Malý, oddělení pobytu.
# readvi
Kính gửi bà Nguyễn, cảm ơn đơn của bà ngày 2/12. Chúng tôi gia hạn thời hạn bổ sung giấy tờ đến 31/12. Bà có thể gửi giấy tờ qua bưu điện hoặc hộp thư dữ liệu. Trân trọng, Ing. Petr Malý, phòng cư trú.
# rq
Do kdy je nová lhůta? | Hạn mới đến khi nào? | do 31. 12. | do 2. 12.; do konce ledna | prodlužujeme do 31. 12.
Jak může doklady poslat? | Gửi giấy tờ bằng cách nào? | poštou nebo do datové schránky | jen osobně; e-mailem | poštou nebo datovou schránkou.
Kdo dopis píše? | Ai viết thư? | úředník z oddělení pobytu | její účetní; soused | Ing. Petr Malý.
`,
  'czb1-business': `
# table: Kalendář OSVČ
Termín | Co
každý měsíc | zálohy: zdravotní do 8., sociální a paušální daň do 20. dne následujícího měsíce
do 1. 4. (papír), do 2. 5. (elektronicky) | daňové přiznání
do 1. 7. | přiznání přes daňového poradce
po podání přiznání | přehledy pro OSSZ a zdravotní pojišťovnu
změna adresy, oboru | oznámit živnostenskému úřadu
# table: Doklady
Doklad | Kdy
faktura | prodej firmě / OSVČ
účtenka (paragon) | prodej zákazníkovi
dobropis | oprava faktury, vrácení peněz
výpis z účtu | přehled plateb v bance
# dialog: Na finančním úřadě
Úřednice: Dobrý den, s čím vám můžu pomoct? | Chào anh, tôi giúp được gì?
Phong: Dostal jsem platební výměr a nerozumím mu. | Tôi nhận được quyết định nộp thuế mà không hiểu.
Úřednice: Máte nedoplatek dva tisíce korun. | Anh còn nợ thuế 2 000 Kč.
Phong: Do kdy to musím zaplatit? | Tôi phải trả trước khi nào?
Úřednice: Do patnácti dnů. Variabilní symbol je vaše DIČ bez CZ. | Trong 15 ngày. Mã thanh toán là mã số thuế của anh, bỏ chữ CZ.
# read: Paušální daň
Paušální daň je jedna platba měsíčně, ve které je daň z příjmu, sociální a zdravotní pojištění. Mohou ji platit OSVČ s příjmy do určité hranice, které nejsou plátci DPH. Výhodou je, že nemusí podávat daňové přiznání ani přehledy. Do paušálního režimu se musí přihlásit do 10. ledna.
# readvi
Thuế khoán là một khoản trả mỗi tháng, gồm thuế thu nhập, bảo hiểm xã hội và y tế. OSVČ có thu nhập dưới một mức nhất định và không phải người nộp VAT có thể dùng. Ưu điểm là không phải nộp tờ khai thuế và bản kê. Phải đăng ký chế độ khoán trước ngày 10/1.
# rq
Co obsahuje paušální daň? | Thuế khoán gồm những gì? | daň z příjmu a obě pojištění | jen DPH; jen zdravotní pojištění | daň + sociální + zdravotní.
Jaká je výhoda? | Ưu điểm là gì? | nemusí podávat přiznání ani přehledy | je zdarma; nemusí platit nic | nemusí podávat.
Do kdy se přihlásit? | Đăng ký trước ngày nào? | do 10. ledna | do 1. dubna; kdykoli | do 10. ledna.
`,
  'czb1-society': `
# table: Jak vyjádřit názor
Funkce | Fráze
názor | Podle mě… / Myslím si, že… / Jsem přesvědčen/a, že…
souhlas | Souhlasím. / Máte pravdu. / To je pravda.
nesouhlas | Nesouhlasím. / To si nemyslím. / Podle mě to tak není.
srovnání | Na jedné straně…, na druhé straně…
příklad | Například… / Třeba…
závěr | Celkově… / Proto si myslím, že…
# dialog: Město, nebo vesnice?
Moderátor: Kde se podle vás žije lépe – ve městě, nebo na vesnici? | Theo bạn sống ở đâu tốt hơn – thành phố hay làng quê?
Hien: Podle mě na vesnici. Je tam klid a čistý vzduch. | Theo tôi là làng quê. Ở đó yên tĩnh, không khí sạch.
Moderátor: A nevýhody? | Còn nhược điểm?
Hien: Na druhé straně je tam méně práce a horší doprava. | Mặt khác ít việc làm hơn và giao thông kém hơn.
Moderátor: Takže? | Vậy thì sao?
Hien: Celkově bych radši bydlela na vesnici blízko města. | Nhìn chung tôi muốn sống ở làng gần thành phố.
# read: Názor čtenáře
Myslím si, že děti tráví na mobilu příliš mnoho času. Na jedné straně se na internetu mohou hodně naučit, na druhé straně málo sportují a málo spí. Proto u nás doma platí pravidlo: mobil jen hodinu denně a ne před spaním. Jiří, Tábor
# readvi
Tôi nghĩ trẻ em dành quá nhiều thời gian cho điện thoại. Một mặt trên mạng các em học được nhiều, mặt khác các em ít vận động và ngủ ít. Vì vậy nhà tôi có quy tắc: điện thoại chỉ một tiếng mỗi ngày và không dùng trước khi ngủ. Jiří, Tábor
# rq
Jaký má Jiří názor? | Jiří có ý kiến gì? | děti tráví na mobilu moc času | mobily jsou jen dobré; děti hodně sportují | příliš mnoho času.
Jaké je pravidlo u nich doma? | Quy tắc trong nhà là gì? | mobil hodinu denně, ne před spaním | žádný mobil; mobil jen o víkendu | hodinu denně.
Co je podle něj výhoda internetu? | Ưu điểm của internet theo ông? | děti se mohou hodně naučit | děti více spí; děti víc sportují | mohou se naučit.
`,
}
