import { parseItems } from '../more/parse'

export default {
  'p1-family': parseItems(`
# easy
Čím zaléváme květiny na okně? | Con tưới hoa trên bậu cửa sổ bằng gì? | konvičkou | lžící; hřebenem | Tưới hoa dùng bình tưới nhỏ.
Kde si doma nejčastěji hrajeme s hračkami? | Ở nhà con thường chơi đồ chơi ở đâu? | v dětském pokoji | ve sklepě; ve sprše | Phòng của trẻ em là nơi chơi đồ chơi.
# medium
Maminka věší vyprané prádlo. Jak jí můžeš pomoct? | Mẹ đang phơi quần áo. Con giúp mẹ thế nào? | podávám jí kolíčky | schovám jí koš; zhasnu světlo | Đưa kẹp phơi đồ cho mẹ là giúp mẹ.
# hard
V rodině jsou rodiče, dvě děti a dědeček. Každý sní 2 knedlíky. Kolik knedlíků musí maminka uvařit? | Nhà có bố mẹ, 2 con và ông. Mỗi người ăn 2 bánh knedlík. Mẹ cần nấu bao nhiêu cái? | 10 | 8; 12 | 2 + 2 + 1 = 5 người, 5 × 2 = 10.
`),
  'p1-seasons': parseItems(`
# easy
Co dělají lidé na jaře na zahradě? | Mùa xuân người ta làm gì trong vườn? | sázejí a sejí semínka | sbírají kaštany; stavějí sněhuláka | Mùa xuân là lúc gieo hạt và trồng cây.
# medium
Jak říkáme proměnlivému počasí v dubnu, kdy se střídá slunce, déšť i sníh? | Thời tiết thay đổi liên tục vào tháng 4 gọi là gì? | aprílové počasí | tropické počasí; polární noc | Tháng 4 (duben) thời tiết hay đổi – gọi là aprílové počasí.
# hard
Letní prázdniny začínají 1. července a končí 31. srpna. Kolik celých měsíců trvají? | Nghỉ hè từ 1 tháng 7 đến 31 tháng 8. Kéo dài mấy tháng tròn? | 2 | 1; 3 | Tháng 7 (červenec) và tháng 8 (srpen) là 2 tháng.
`),
  'p1-safety': parseItems(`
# easy
V čem musí sedět malé dítě, když jede autem? | Trẻ nhỏ đi ô tô phải ngồi trong gì? | v dětské autosedačce | na klíně u maminky; na polštáři bez pásu | Trẻ nhỏ phải ngồi ghế an toàn dành cho trẻ em.
# medium
Na nástupiště přijíždí vlak. Kde počkáme? | Tàu đang vào sân ga. Con đứng chờ ở đâu? | za bezpečnostní čárou | na samém kraji nástupiště; dole u kolejí | Đứng sau vạch an toàn, xa mép sân ga.
# hard
Je tma a jedeš na kole. Jaká světla musí kolo mít? | Trời tối, con đạp xe. Xe phải có đèn gì? | vpředu bílé a vzadu červené | vpředu červené a vzadu bílé; jen modré blikající | Đèn trước màu trắng, đèn sau màu đỏ.
`),
  'cz2-yi': parseItems(`
# easy
Doplň: Paní učitelka ř_ká: Dobré ráno. | Điền: Paní učitelka ř_ká: Dobré ráno. | í | ý; y | Sau Ř (phụ âm mềm) viết i/í: říká.
Doplň: Babička umí š_t šaty. | Điền: Babička umí š_t šaty (bà biết may váy). | í | ý; y | Sau Š (phụ âm mềm) viết i/í: šít.
# medium
Doplň: Na plotě sedí tři vrabc_. | Điền: Trên hàng rào có ba con chim sẻ (vrabc_). | i | y; ý | Sau C (phụ âm mềm) viết i: vrabci.
# hard
Které slovo je napsané s chybou: šikmý, cizí, žyvý? | Từ nào viết sai: šikmý, cizí, žyvý? | žyvý | šikmý; cizí | Sau Ž phải viết i: živý.
`),
  'cz2-abc': parseItems(`
# easy
Které písmeno je v abecedě hned po N? | Chữ nào đứng ngay sau N trong bảng chữ cái? | O | P; M | … M, N, O, P …
# medium
Které slovo je podle abecedy první: tráva, sůl, šála? | Theo bảng chữ cái từ nào đứng đầu: tráva, sůl, šála? | sůl | šála; tráva | Thứ tự S, Š, T nên sůl đứng đầu.
# hard
Seřaď podle abecedy slova hora, chata, cibule. Které slovo bude poslední? | Xếp hora, chata, cibule theo bảng chữ cái. Từ nào đứng cuối? | chata | hora; cibule | Trong tiếng Séc CH đứng sau H: cibule, hora, chata.
`),
  'cz2-names': parseItems(`
# easy
Ve které větě je jméno dívky napsané správně? | Câu nào viết đúng tên bé gái? | Moje sestra se jmenuje Lucie. | Moje sestra se jmenuje lucie.; moje Sestra se jmenuje Lucie. | Đầu câu và tên riêng viết hoa: Moje, Lucie.
# medium
Které z těchto slov NENÍ vlastní jméno: Brno, Vltava, pondělí? | Từ nào KHÔNG phải tên riêng: Brno, Vltava, pondělí? | pondělí | Brno; Vltava | Tên ngày trong tuần viết thường: pondělí (thứ hai).
# hard
Kolik slov musíme napsat s velkým písmenem? „v neděli jel strýc tomáš do prahy.“ | Phải viết hoa mấy từ trong câu này? | 3 | 2; 4 | V (đầu câu), Tomáš (tên người), Prahy (tên thành phố).
`),
  'cz3-vyjm-lz': parseItems(`
# easy
Doplň: Včela sbírá na květech p_l. | Điền: Con ong lấy phấn hoa (p_l) trên hoa. | y | i; ý | Pyl là từ thuộc nhóm vyjmenovaná slova sau P.
Doplň: S_sel si vyhrabal na poli noru. | Điền: Con sóc đất (s_sel) đào hang trên cánh đồng. | y | i; ý | Sysel là vyjmenované slovo sau S.
# medium
Doplň: Venku je s_chravé podzimní počasí. | Điền: Ngoài trời thời tiết thu ẩm lạnh (s_chravé). | y | i; ý | Sychravý là vyjmenované slovo sau S.
# hard
Ve které větě je chyba? | Câu nào có lỗi chính tả? | Malý kluk tiše vzlikal. | Sýkora sedí na větvi.; Pampeliška má bílé chmýří. | Phải viết vzlykal – vzlykat là vyjmenované slovo sau L.
`),
  'cz3-pairs': parseItems(`
# easy
Doplň: Na moři jsme se opalovali na plá_. (pláže) | Điền: Bọn mình tắm nắng trên bãi biển (plá_). | ž | š; z | Pláže → nghe rõ Ž, nên viết pláž.
# medium
Doplň: Na rybníku plula malá lo_ka. (loď) | Điền: Trên ao có chiếc thuyền nhỏ (lo_ka). | ď | ť; t | Từ gốc loď nên viết loďka.
# hard
Ve kterém slově píšeme na konci D, i když slyšíme T? | Từ nào cuối viết D dù nghe như T? | hlad | plot; kabát | Hladový → hlad. Ploty, kabáty → viết T.
`),
  'cz3-druhy': parseItems(`
# easy
Jaký slovní druh je „pije“? | „pije“ (uống) là từ loại gì? | sloveso | podstatné jméno; přídavné jméno | Pije chỉ hành động nên là động từ.
# medium
Které slovo ve větě „Teplé mléko stojí na stole.“ je přídavné jméno? | Trong câu, từ nào là tính từ? | Teplé | mléko; stojí | Teplé trả lời câu hỏi jaké? nên là tính từ.
# hard
Kolik sloves je ve větě „Petr vstal, umyl se a šel do školy.“? | Câu này có mấy động từ? | 3 | 2; 4 | vstal, umyl se, šel – 3 động từ.
`),
  'v4-state': parseItems(`
# easy
Kolik ocasů má lev na českém státním znaku? | Sư tử trên quốc huy Séc có mấy cái đuôi? | dva | jeden; tři | Sư tử Bohemia có hai đuôi (dvouocasý lev).
# medium
Jak vypadá moravská orlice na státním znaku? | Đại bàng Moravia trên quốc huy trông thế nào? | červeno-bíle šachovaná | černá se zlatou korunou; celá zlatá | Đại bàng Moravia kẻ ô đỏ trắng, đại bàng đen là của Slezsko.
17. listopadu slavíme… | Ngày 17 tháng 11 chúng ta kỷ niệm… | Den boje za svobodu a demokracii | Den vzniku samostatného Československa; Den české státnosti | 17/11 nhớ sinh viên 1939 và Cách mạng Nhung 1989.
# hard
Prezident se volí na 5 let a nesmí být zvolen víc než dvakrát za sebou. Kolik let nejdéle může být ve funkci bez přestávky? | Tổng thống nhiệm kỳ 5 năm, tối đa 2 nhiệm kỳ liên tiếp. Tối đa bao nhiêu năm liền? | 10 let | 5 let; 15 let | 2 × 5 = 10 năm.
`),
  'cz4-stavba': parseItems(`
# easy
Které slovo má stejný kořen jako „chléb“? | Từ nào cùng gốc với „chléb“ (bánh mì)? | chlebový | chlapec; chladný | Chléb – chleb-ový, cùng gốc chleb.
# medium
Které slovo vzniklo přidáním přípony ke slovu „učit“? | Từ nào được tạo bằng cách thêm hậu tố vào „učit“? | učitel | naučit; učí | -tel là hậu tố, na- là tiền tố, učí chỉ là dạng chia động từ.
# hard
Ve kterém slově je předpona, kořen i přípona? | Từ nào có đủ tiền tố, gốc từ và hậu tố? | podnožka | noha; nožka | pod-nož-ka: tiền tố pod-, gốc nož, hậu tố -ka.
`),
  'cz4-rod': parseItems(`
# easy
Jaký rod má podstatné jméno „tramvaj“? | Danh từ „tramvaj“ (tàu điện) giống gì? | ženský | mužský; střední | Ta tramvaj – giống cái.
# medium
Jaký rod a číslo má slovo „ruce“? | Từ „ruce“ (đôi tay) giống gì và số gì? | ženský rod, množné číslo | mužský rod, množné číslo; ženský rod, jednotné číslo | Ta ruka – giống cái, ruce là số nhiều.
# hard
Ve které řadě jsou všechna podstatná jména rodu ženského? | Dãy nào toàn danh từ giống cái? | myš, píseň, kost | myš, stroj, kost; píseň, moře, kost | Ta myš, ta píseň, ta kost. Stroj giống đực, moře giống trung.
`),
  'v5-map': parseItems(`
# easy
Jakou barvou se na turistické mapě kreslí lesy? | Trên bản đồ du lịch rừng được tô màu gì? | zelenou | modrou; hnědou | Rừng màu xanh lá, nước màu xanh dương.
Kde je na mapě obvykle jih? | Trên bản đồ hướng nam thường ở đâu? | dole | nahoře; vpravo | Bắc ở trên nên nam ở dưới.
# medium
Na mapě 1 : 250 000 je vzdálenost dvou měst 4 cm. Kolik km je to ve skutečnosti? | Bản đồ 1 : 250 000, hai thành phố cách 4 cm. Thực tế bao nhiêu km? | 10 km | 1 km; 100 km | 1 cm = 2,5 km, 4 × 2,5 = 10 km.
# hard
Na mapě 1 : 50 000 měří cesta do vesnice 3 cm a z vesnice k hradu dalších 5 cm. Kolik km ujdeme celkem? | Bản đồ 1 : 50 000, đường tới làng 3 cm, từ làng tới lâu đài thêm 5 cm. Tổng đi bao nhiêu km? | 4 km | 8 km; 40 km | 3 + 5 = 8 cm, 1 cm = 0,5 km, 8 × 0,5 = 4 km.
`),
  'cz5-shoda': parseItems(`
# easy
Doplň: Hvězdy svítil_ na nebi. | Điền: Những ngôi sao tỏa sáng trên trời. | y | i; a | Hvězdy giống cái → đuôi -y.
# medium
Doplň: Králíci skákal_ po trávě. | Điền: Những chú thỏ nhảy trên cỏ. | i | y; a | Králíci giống đực động vật → đuôi -i.
# hard
Doplň: Učitelky a žáci odjel_ na výlet. | Điền: Các cô giáo và học sinh đi dã ngoại. | i | y; a | Có chủ ngữ giống đực động vật (žáci) → đuôi -i.
`),
  'en5-grammar': parseItems(`
# easy
Doplň: My name ___ Anna. | Điền: My name ___ Anna. | is | are; am | My name = it → is.
# medium
Doplň: ___ your sister twelve? | Điền: ___ your sister twelve? | Is | Are; Has | Your sister = she → Is.
# hard
Doplň: My parents ___ got a dog, but they have got two cats. | Điền: My parents ___ got a dog, but they have got two cats. | haven't | hasn't; aren't | They → have got, phủ định là haven't got.
`),
  'cz6-vzory': parseItems(`
# easy
Podle jakého vzoru se skloňuje „dům“? | „dům“ (ngôi nhà) biến cách theo mẫu nào? | hrad | stroj; pán | Bez domu – đồ vật giống đực, mẫu hrad.
Podle jakého vzoru se skloňuje „voda“? | „voda“ (nước) theo mẫu nào? | žena | růže; kost | Tận cùng -a, giống cái → mẫu žena.
# medium
Podle jakého vzoru se skloňuje „lékař“? | „lékař“ (bác sĩ) theo mẫu nào? | muž | pán; předseda | Người, bez lékaře (đuôi -e) → mẫu muž.
# hard
Podle jakého vzoru se skloňuje „kuchyně“? | „kuchyně“ (nhà bếp) theo mẫu nào? | růže | píseň; žena | Giống cái, tận cùng -ě → mẫu růže.
`),
  'f6-magnet': parseItems(`
# easy
Jednotka elektrického proudu je… | Đơn vị cường độ dòng điện là… | ampér | volt; watt | Dòng điện đo bằng ampe (A).
# medium
Která látka je elektrický izolant? | Chất nào là chất cách điện? | plast | měď; hliník | Nhựa không dẫn điện, đồng và nhôm dẫn điện.
# hard
V obvodu se zdrojem a žárovkou nahradíme kousek drátu železným hřebíkem. Co se stane? | Thay một đoạn dây trong mạch bằng cái đinh sắt. Điều gì xảy ra? | žárovka svítí, protože železo vede proud | žárovka zhasne, protože železo je izolant; žárovka praskne | Sắt là kim loại, dẫn điện nên mạch vẫn kín.
`),
  'z6-mapy': parseItems(`
# easy
Jakou zeměpisnou délku má nultý poledník? | Kinh tuyến gốc có kinh độ bao nhiêu? | 0° | 90°; 180° | Kinh tuyến gốc qua Greenwich là 0°.
# medium
Na mapě s měřítkem 1 : 10 000 je vzdálenost 5 cm. Kolik metrů je to ve skutečnosti? | Bản đồ 1 : 10 000, khoảng cách 5 cm. Thực tế bao nhiêu mét? | 500 m | 50 m; 5 km | 1 cm = 100 m, 5 × 100 = 500 m.
# hard
Bod A má nadmořskou výšku 450 m, bod B 1 250 m. Jaký je mezi nimi výškový rozdíl? | Điểm A cao 450 m, điểm B cao 1 250 m. Chênh lệch độ cao là bao nhiêu? | 800 m | 1 700 m; 750 m | 1 250 − 450 = 800 m.
`),
  'cz7-slovesa': parseItems(`
# easy
Jaký čas má sloveso „jdu“? | Động từ „jdu“ (tôi đi) ở thì nào? | přítomný | minulý; budoucí | Jdu – hành động đang diễn ra, thì hiện tại.
Jaký vid má sloveso „skočit“? | „skočit“ (nhảy một cái) thuộc thể nào? | dokonavý | nedokonavý; trpný | Hành động xong trọn vẹn → hoàn thành.
# medium
V jakém způsobu je „hráli bychom“ ve větě „Kdybys přišel, hráli bychom si.“? | „hráli bychom“ ở thức nào? | podmiňovací | oznamovací; rozkazovací | Có bychom → thức điều kiện.
# hard
Převeď do rodu trpného: „Hasiči uhasili požár.“ | Chuyển sang dạng bị động: „Lính cứu hỏa đã dập tắt đám cháy.“ | Požár byl uhašen hasiči. | Požár uhasil hasiče.; Hasiči byli uhašeni požárem. | Tân ngữ požár thành chủ ngữ, động từ byl uhašen.
`),
  'pp7-birds': parseItems(`
# easy
Který tažný pták staví hnízdo z bláta, často ve chlévech a stájích? | Loài chim di cư nào làm tổ bằng bùn, hay trong chuồng gia súc? | vlaštovka obecná | kos černý; strakapoud velký | Chim én làm tổ bằng bùn trong chuồng trại.
# medium
Který pták je největší žijící pták na světě? | Loài chim nào lớn nhất thế giới hiện nay? | pštros dvouprstý | emu hnědý; kondor andský | Đà điểu châu Phi là chim lớn nhất, không bay được.
# hard
Kolik oddílů má srdce ptáků? | Tim chim có mấy ngăn? | čtyři | dvě; tři | Tim chim có 2 tâm nhĩ và 2 tâm thất như thú.
`),
  'f7-pohyb': parseItems(`
# easy
Auto jede rychlostí 50 km/h. Kolik km ujede za 4 h? | Ô tô chạy 50 km/h. Trong 4 giờ đi được bao nhiêu km? | 200 km | 54 km; 12,5 km | s = v · t = 50 · 4 = 200 km.
# medium
Kolik km/h je 25 m/s? | 25 m/s bằng bao nhiêu km/h? | 90 km/h | 250 km/h; 9 km/h | Nhân 3,6: 25 · 3,6 = 90 km/h.
# hard
Vlak jel 2 h rychlostí 90 km/h a potom 1 h rychlostí 60 km/h. Jaká byla jeho průměrná rychlost? | Tàu chạy 2 giờ với 90 km/h rồi 1 giờ với 60 km/h. Vận tốc trung bình? | 80 km/h | 75 km/h; 150 km/h | Quãng đường 180 + 60 = 240 km, chia 3 h = 80 km/h.
`),
  'cz8-slova': parseItems(`
# easy
Antonymum ke slovu „teplý“ je… | Từ trái nghĩa với „teplý“ (ấm) là… | studený | horký; vlažný | Ấm ↔ lạnh.
Které slovo je přejaté z němčiny? | Từ nào mượn từ tiếng Đức? | šunka | víkend; pizza | Šunka từ Schinken (Đức), víkend từ tiếng Anh, pizza từ tiếng Ý.
Antonymum ke slovu „rychlý“ je… | Từ trái nghĩa với „rychlý“ (nhanh) là… | pomalý | hbitý; svižný | Nhanh ↔ chậm.
Které slovo pochází z italštiny? | Từ nào có nguồn gốc tiếng Ý? | špagety | knedlík; víkend | Špagety từ tiếng Ý, knedlík từ tiếng Đức, víkend từ tiếng Anh.
# medium
Synonymum ke slovu „smutný“ je… | Từ đồng nghĩa với „smutný“ (buồn) là… | zarmoucený | veselý; unavený | Zarmoucený cũng nghĩa là buồn rầu.
Co znamená přejaté slovo „hobby“? | Từ mượn „hobby“ nghĩa là gì? | koníček | povinná práce; domácí zvíře | Hobby = sở thích, tiếng Séc là koníček.
Slovo „zmrzlina“ vzniklo… | Từ „zmrzlina“ (kem) được tạo ra bằng… | odvozením | skládáním; zkracováním | zmrzl- + hậu tố -ina → phái sinh.
# hard
Které slovo vzniklo skládáním (ze dvou slovních základů)? | Từ nào được tạo bằng cách ghép hai gốc từ? | dalekohled | hlídač; ČEDOK | daleko + hled = dalekohled. Hlídač là phái sinh, ČEDOK là từ viết tắt.
Co znamená přejaté slovo „prioritní“? | Từ mượn „prioritní“ nghĩa là gì? | přednostní | podřadný; dočasný | Prioritní = được ưu tiên.
Která dvojice slov jsou synonyma? | Cặp từ nào đồng nghĩa? | začátek – počátek | začátek – konec; začátek – zátka | Začátek và počátek đều nghĩa là sự bắt đầu.
`),
  'cz9-jazyk': parseItems(`
# easy
Spisovná podoba slova „dobrej“ je… | Dạng chuẩn của „dobrej“ là… | dobrý | dobréj; dobřej | -ej là khẩu ngữ, chuẩn là -ý: dobrý.
Který jazyk je východoslovanský? | Ngôn ngữ nào thuộc nhóm Đông Slav? | ukrajinština | polština; slovinština | Đông Slav: Nga, Ukraina, Belarus.
Spisovná podoba slova „mlíko“ je… | Dạng chuẩn của „mlíko“ (sữa) là… | mléko | mlýko; mlíčko | Í thay é là khẩu ngữ, chuẩn là mléko.
Slovenština je jazyk… | Tiếng Slovakia là ngôn ngữ… | západoslovanský | východoslovanský; jihoslovanský | Séc, Slovakia, Ba Lan là Tây Slav.
# medium
Útvar češtiny, kterým se mluví jen v určité oblasti (např. na Hané), je… | Dạng tiếng Séc chỉ dùng ở một vùng (ví dụ vùng Haná) là… | nářečí | spisovná čeština; slang | Nářečí là phương ngữ địa phương.
Obecná čeština je… | Obecná čeština là… | nespisovný útvar běžně užívaný hlavně v Čechách | úřední jazyk zákonů; nářečí jedné vesnice | Dạng nói thông dụng không chuẩn, phổ biến ở vùng Čechy.
Které slovo je ve spisovné podobě: brejle, brýle, brýlé? | Từ nào là dạng chuẩn: brejle, brýle, brýlé? | brýle | brejle; brýlé | Ej thay ý là khẩu ngữ, chuẩn là brýle (kính).
# hard
Slova „matika“ a „šprtat“ patří do… | Từ „matika“ và „šprtat“ thuộc… | slangu | nářečí; spisovné češtiny | Tiếng lóng học sinh (školní slang).
Do které jazykové rodiny patří slovanské jazyky? | Các ngôn ngữ Slav thuộc ngữ hệ nào? | indoevropské | ugrofinské; semitské | Slav là một nhánh của ngữ hệ Ấn-Âu.
Který jazyk NENÍ slovanský? | Ngôn ngữ nào KHÔNG thuộc nhóm Slav? | maďarština | slovinština; běloruština | Tiếng Hungary thuộc ngữ hệ Ural (ugrofinské).
`),
  'ex8-math': parseItems(`
# easy
Míša měla 150 Kč. Koupila si 2 sešity po 24 Kč a pastelky za 65 Kč. Kolik korun jí zbylo? | Míša có 150 Kč, mua 2 vở giá 24 Kč và bút màu 65 Kč. Còn lại bao nhiêu? | 37 Kč | 61 Kč; 85 Kč | 2 · 24 = 48, 150 − 48 − 65 = 37.
# medium
Obdélník má šířku 7 cm a délku o 5 cm větší. Jaký je jeho obvod? | Hình chữ nhật rộng 7 cm, dài hơn rộng 5 cm. Chu vi là bao nhiêu? | 38 cm | 24 cm; 84 cm | Dài 12 cm, chu vi 2 · (7 + 12) = 38 cm.
Na výlet jede 38 dětí. Na každou lavičku ve vlaku se vejdou 4 děti. Kolik nejméně laviček potřebují, aby všechny seděly? | 38 em đi dã ngoại, mỗi ghế tàu ngồi 4 em. Cần ít nhất bao nhiêu ghế? | 10 | 9; 11 | 38 : 4 = 9 dư 2, cần thêm 1 ghế → 10.
# hard
Součet dvou čísel je 100. Jedno číslo je o 24 větší než druhé. Jaké je větší číslo? | Tổng hai số là 100, số này lớn hơn số kia 24. Số lớn là bao nhiêu? | 62 | 38; 76 | (100 + 24) : 2 = 62.
`),
  'ex6-math': parseItems(`
# easy
Kolik je 20 % z 350? | 20 % của 350 là bao nhiêu? | 70 | 35; 17,5 | 350 : 5 = 70.
# medium
Pět stejných sešitů stojí 85 Kč. Kolik zaplatíme za 8 takových sešitů? | 5 vở giá 85 Kč. 8 vở giá bao nhiêu? | 136 Kč | 120 Kč; 153 Kč | 1 vở 17 Kč, 8 · 17 = 136.
# hard
Úhly trojúhelníku jsou v poměru 1 : 3 : 5. Jak velký je největší úhel? | Ba góc tam giác tỉ lệ 1 : 3 : 5. Góc lớn nhất bao nhiêu độ? | 100° | 60°; 90° | 180 : 9 = 20, 5 · 20 = 100°.
`),
  'ex4-math': parseItems(`
# easy
Řešte rovnici: 5x + 4 = 2x + 19 | Giải phương trình: 5x + 4 = 2x + 19 | x = 5 | x = 3; x = 7 | 3x = 15 → x = 5.
# medium
Pravoúhlý trojúhelník má odvěsny 6 cm a 8 cm. Jaký je jeho obvod? | Tam giác vuông có hai cạnh góc vuông 6 cm và 8 cm. Chu vi là bao nhiêu? | 24 cm | 14 cm; 48 cm | Cạnh huyền √(36 + 64) = 10, chu vi 6 + 8 + 10 = 24 cm.
# hard
Cenu kola nejprve snížili o 10 % a potom ještě o 10 % z nové ceny. Na kolik procent původní ceny klesla? | Giá xe đạp giảm 10 %, rồi giảm tiếp 10 % giá mới. Giá còn bao nhiêu % giá gốc? | 81 % | 80 %; 90 % | 0,9 · 0,9 = 0,81 → 81 %.
`),
}
