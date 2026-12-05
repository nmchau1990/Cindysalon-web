// České reálie – ôn thi quốc tịch. 7 bài theo 30 chủ đề của Databanka testových úloh z českých reálií (NPI ČR).
// Câu hỏi tự soạn theo các chủ đề đó, không phải câu hỏi thi thật.
import { adultLesson } from './engine'

const RT = 'Ôn thi reálie: bài thi thật có 30 câu, mỗi chủ đề 1 câu, 30 phút. Làm thêm ngân hàng câu chính thức trên cestina-pro-cizince.cz.'

const tradice = adultLesson({
  id: 'czb1-r-tradice', cefr: 'B1', icon: '🎎', title: { cs: 'Reálie: tradice, doprava, zdraví, škola', vi: 'Reálie: phong tục, giao thông, y tế, giáo dục' },
  theory: [
    { cs: 'Zvyky a tradice: Vánoce, Velikonoce, Mikuláš, pálení čarodějnic, dušičky', vi: 'Chủ đề 1 – phong tục: Giáng sinh (24/12, Ježíšek, cá chép), Phục sinh (roi liễu, trứng vẽ), Mikuláš (5/12), đốt phù thủy (30/4), lễ vong hồn (2/11).' },
    { cs: 'Doprava: řidičák, dálniční známka, přilba do 18 let, 0 ‰ alkoholu', vi: 'Chủ đề 2 – giao thông: tem cao tốc điện tử, trẻ dưới 18 đi xe đạp đội mũ, lái xe không được có cồn.' },
    { cs: 'Zdravotní a záchranný systém: 155, 150, 158, 156, 112', vi: 'Chủ đề 3 – cấp cứu: 155 xe cấp cứu, 150 cứu hỏa, 158 cảnh sát, 156 cảnh sát thành phố, 112 số chung.' },
    { cs: 'Vzdělávání: povinná školní docházka 9 let, maturita, veřejné VŠ zdarma', vi: 'Chủ đề 4 – giáo dục: học bắt buộc 9 năm (+ năm cuối mẫu giáo), tú tài sau trung học, đại học công miễn phí khi học bằng tiếng Séc.' },
  ],
  phrases: [
    { cs: 'Na Štědrý den nosí dárky Ježíšek.', vi: 'Đêm 24/12 Ježíšek mang quà.' },
    { cs: 'Povinná školní docházka trvá devět let.', vi: 'Đi học bắt buộc 9 năm.' },
    { cs: 'Číslo záchranné služby je 155.', vi: 'Số cấp cứu là 155.' },
  ],
  remember: { cs: '155 · 150 · 158 · 112', vi: RT },
  tip: 'Học theo bảng ngày lễ và số khẩn cấp; mỗi ngày làm 10 câu reálie.',
}, `
# words
Štědrý den | ngày 24/12
Ježíšek | Chúa Hài Đồng (mang quà)
Mikuláš | thánh Nicôla (5/12)
Velikonoce | lễ Phục sinh
pomlázka | roi liễu Phục sinh
pálení čarodějnic | lễ đốt phù thủy (30/4)
dušičky | lễ vong hồn (2/11)
jmeniny | ngày tên thánh
masopust | lễ hội hóa trang trước Mùa Chay
řidičský průkaz | bằng lái
dálniční známka | tem cao tốc
přilba | mũ bảo hiểm
záchranná služba | dịch vụ cấp cứu
hasiči | lính cứu hỏa
městská policie | cảnh sát thành phố
mateřská škola | trường mẫu giáo
základní škola | trường cơ sở
střední škola | trường trung học
maturita | kỳ thi tú tài
vysoká škola | đại học
školné | học phí
vánoční stromeček | cây thông Noel
# easy
Kdo nosí dárky na Štědrý den? | Ai mang quà đêm 24/12? | Ježíšek | Mikuláš; Santa Claus | Ježíšek.
Kdy je Štědrý den? | Štědrý den là ngày nào? | 24. prosince | 25. prosince; 6. prosince | 24/12.
Co se tradičně jí na Štědrý večer? | Tối 24/12 truyền thống ăn gì? | kapr a bramborový salát | husa a knedlíky; řízek s hranolky | Cá chép, salad khoai.
Kdy chodí Mikuláš? | Mikuláš đến khi nào? | 5. prosince večer | 24. prosince; 31. prosince | 5/12.
Jaké je číslo záchranné služby? | Số xe cấp cứu? | 155 | 150; 158 | 155.
Jaké je číslo hasičů? | Số cứu hỏa? | 150 | 158; 156 | 150.
Jaké je číslo Policie ČR? | Số cảnh sát Séc? | 158 | 155; 150 | 158.
Jednotné evropské číslo tísňového volání je… | Số khẩn cấp chung châu Âu là… | 112 | 911; 100 | 112.
Kdy začíná školní rok? | Năm học bắt đầu khi nào? | 1. září | 1. srpna; 15. září | 1/9.
Kdy jsou hlavní letní prázdniny? | Nghỉ hè chính vào tháng nào? | červenec a srpen | červen a červenec; srpen a září | tháng 7–8.
# medium
Kdy se pálí čarodějnice? | Đốt phù thủy ngày nào? | 30. dubna | 1. května; 31. října | 30/4.
Co dělají kluci o Velikonocích? | Phục sinh con trai làm gì? | chodí s pomlázkou | zdobí stromeček; pouštějí draky | pomlázka.
Kdy je Památka zesnulých (dušičky)? | Lễ vong hồn ngày nào? | 2. listopadu | 1. května; 28. října | 2/11.
Jak dlouho trvá povinná školní docházka? | Học bắt buộc bao nhiêu năm? | 9 let | 12 let; 5 let | 9 năm.
Od kolika let je povinný poslední rok mateřské školy? | Mẫu giáo bắt buộc từ mấy tuổi? | od 5 let | od 3 let; od 6 let | năm cuối từ 5 tuổi.
Jakou zkouškou končí studium na gymnáziu? | Học gymnázium kết thúc bằng kỳ thi gì? | maturitou | přijímačkou; státnicí | maturita.
Do kolika let musí mít cyklista přilbu? | Người đi xe đạp phải đội mũ đến bao nhiêu tuổi? | do 18 let | do 15 let; do 10 let | dưới 18.
Kolik alkoholu smí mít řidič v krvi? | Tài xế được có bao nhiêu cồn trong máu? | 0 ‰ | 0,5 ‰; 0,8 ‰ | 0.
Jaké číslo má městská policie? | Số cảnh sát thành phố? | 156 | 158; 155 | 156.
Kde se platí poplatek za použití dálnice? | Phí cao tốc trả bằng gì? | elektronická dálniční známka | mýtné u každého sjezdu; nic se neplatí | tem điện tử.
# hard
Studium na veřejné vysoké škole v češtině je… | Học đại học công bằng tiếng Séc thì… | bez školného (do určité délky studia) | vždy placené; jen pro cizince zdarma | không mất học phí (trong thời hạn chuẩn).
Kdy jsou povinné zimní pneumatiky (při zimních podmínkách)? | Lốp mùa đông bắt buộc khi nào? | od 1. 11. do 31. 3. | od 1. 10. do 30. 4.; jen v lednu | 1/11–31/3.
Co je „masopust“? | „Masopust“ là gì? | lidová slavnost s maskami před postem | Vánoční trh; svátek práce | lễ hội hóa trang.
Kde se hlásí dítě do 1. třídy? | Ghi danh lớp 1 ở đâu? | u zápisu na základní škole v dubnu | na matrice; na úřadu práce | zápis, tháng 4.
Kdo má nárok na ošetření na pohotovosti? | Ai được khám cấp cứu ngoài giờ? | každý v akutní situaci | jen občané ČR; jen děti | mọi người khi cấp thiết.
Co znamená, že „vjezd do obytné zóny“? | „Khu dân cư (obytná zóna)“ thì… | chodci mohou chodit po celé silnici, max. 20 km/h | lze jet 50 km/h; vjezd zakázán | 20 km/h.
# listen
Na Štědrý den večer rozbalujeme dárky pod stromečkem. | Kdy rozbalují dárky? | Khi nào mở quà? | na Štědrý večer | ráno 25. 12.; o Silvestru | Štědrý den večer. | Tối đêm Giáng sinh chúng tôi mở quà dưới cây thông.
V Česku je povinná školní docházka devět let. | Jak dlouho trvá povinná docházka? | Học bắt buộc bao lâu? | 9 let | 10 let; 8 let | devět let. | Ở Séc, đi học bắt buộc chín năm.
Když hoří, volejte hasiče na číslo sto padesát. | Jaké číslo mají hasiči? | Số cứu hỏa? | 150 | 155; 158 | sto padesát. | Khi có cháy, gọi cứu hỏa số 150.
Třicátého dubna se v celé republice pálí čarodějnice. | Kdy se pálí čarodějnice? | Ngày đốt phù thủy? | 30. dubna | 1. května; 30. června | třicátého dubna. | Ngày ba mươi tháng Tư, khắp cả nước đốt hình phù thủy.
Děti do osmnácti let musí na kole nosit přilbu. | Kdo musí nosit přilbu? | Ai phải đội mũ? | děti do 18 let | všichni; jen řidiči motocyklů | do osmnácti let. | Trẻ dưới mười tám tuổi đi xe đạp phải đội mũ bảo hiểm.
# table: Svátky a tradice
Datum | Tradice
5. 12. | Mikuláš, anděl a čert
24. 12. | Štědrý den – Ježíšek, kapr, stromeček
jaro (pohyblivé) | Velikonoce – pomlázka, kraslice
30. 4. | pálení čarodějnic
2. 11. | Památka zesnulých (dušičky)
# table: Čísla tísňového volání
Číslo | Služba
112 | jednotné evropské číslo
150 | hasiči
155 | záchranná služba
156 | městská policie
158 | Policie ČR
# dialog: Ve škole – zápis
Rodič: Dobrý den, přišli jsme k zápisu do první třídy. | Chào cô, chúng tôi đến ghi danh lớp 1.
Učitelka: Kolik je synovi let? | Cháu bao nhiêu tuổi?
Rodič: Šest. Chodí do školky už tři roky. | Sáu tuổi. Cháu học mẫu giáo đã ba năm.
Učitelka: Výborně. Školní rok začíná prvního září. | Tốt. Năm học bắt đầu 1/9.
# read: Školský systém
V Česku je povinný poslední rok mateřské školy a devět let základní školy. Potom děti pokračují na střední školu – gymnázium, střední odbornou školu s maturitou nebo učiliště s výučním listem. Po maturitě mohou studovat na vysoké škole. Studium na veřejné vysoké škole v češtině je bez školného.
# readvi
Ở Séc bắt buộc năm cuối mẫu giáo và 9 năm trường cơ sở. Sau đó học sinh lên trung học – gymnázium, trung học chuyên nghiệp có tú tài hoặc trường nghề có bằng nghề. Sau tú tài có thể học đại học. Học đại học công bằng tiếng Séc không mất học phí.
# rq
Kolik let trvá základní škola? | Trường cơ sở mấy năm? | devět | pět; dvanáct | devět let.
Co dostane absolvent učiliště? | Học xong trường nghề nhận gì? | výuční list | maturitu; diplom | výuční list.
Co je potřeba pro vysokou školu? | Cần gì để vào đại học? | maturita | výuční list; 9. třída | Po maturitě.
`)

const stat = adultLesson({
  id: 'czb1-r-stat', cefr: 'B1', icon: '🏛️', title: { cs: 'Reálie: stát, parlament, volby', vi: 'Reálie: nhà nước, quốc hội, bầu cử' },
  theory: [
    { cs: 'Ústava ČR platí od 1. 1. 1993. Součástí je Listina základních práv a svobod.', vi: 'Chủ đề 5 – hệ thống chính trị: Séc là nước cộng hòa dân chủ nghị viện. Hiến pháp có hiệu lực từ 1/1/1993.' },
    { cs: 'Parlament: Poslanecká sněmovna (200 poslanců, 4 roky) a Senát (81 senátorů, 6 let)', vi: 'Chủ đề 6 – lập pháp: Quốc hội 2 viện. Hành pháp: Tổng thống và Chính phủ (thủ tướng do Tổng thống bổ nhiệm, chính phủ chịu trách nhiệm trước Hạ viện).' },
    { cs: 'Prezident: volen přímo na 5 let, nejvýše 2 období po sobě, sídlo Pražský hrad', vi: 'Tổng thống bầu trực tiếp từ 2013, nhiệm kỳ 5 năm.' },
    { cs: 'Soudy, Ústavní soud (Brno), veřejný ochránce práv (Brno)', vi: 'Chủ đề 7 – tư pháp và bảo vệ công dân: Tòa Hiến pháp, Tòa án tối cao, thanh tra quốc hội (ombudsman) đều ở Brno.' },
    { cs: 'Volby: aktivní volební právo od 18 let; tajné hlasování', vi: 'Chủ đề 8 – bầu cử: đi bầu từ 18 tuổi; ứng cử: Hạ viện 21, Thượng viện và Tổng thống 40.' },
  ],
  phrases: [
    { cs: 'Parlament má dvě komory.', vi: 'Quốc hội có hai viện.' },
    { cs: 'Prezident je volen přímo občany.', vi: 'Tổng thống do công dân bầu trực tiếp.' },
    { cs: 'Volit může každý občan od 18 let.', vi: 'Mọi công dân từ 18 tuổi được bầu cử.' },
  ],
  remember: { cs: '200 / 4 roky · 81 / 6 let · prezident 5 let', vi: RT },
  tip: 'Vẽ sơ đồ: Quốc hội (2 viện) – Tổng thống – Chính phủ – Tòa án. Ghi số lượng và nhiệm kỳ cạnh mỗi ô.',
}, `
# words
ústava | hiến pháp
Listina základních práv a svobod | Hiến chương quyền và tự do cơ bản
parlament | quốc hội
Poslanecká sněmovna | Hạ viện
Senát | Thượng viện
poslanec | đại biểu Hạ viện
senátor | thượng nghị sĩ
prezident republiky | tổng thống
vláda | chính phủ
předseda vlády | thủ tướng
ministr | bộ trưởng
zákon | luật
Ústavní soud | Tòa án Hiến pháp
veřejný ochránce práv | thanh tra quốc hội
volby | bầu cử
volební právo | quyền bầu cử
kandidát | ứng cử viên
hlasovat | bỏ phiếu
kraj | vùng
hejtman | chủ tịch vùng
starosta | thị trưởng / trưởng xã
zastupitelstvo | hội đồng nhân dân (địa phương)
# easy
Kolik komor má Parlament ČR? | Quốc hội Séc có mấy viện? | dvě | jednu; tři | Sněmovna + Senát.
Kolik poslanců má Poslanecká sněmovna? | Hạ viện có bao nhiêu đại biểu? | 200 | 81; 150 | 200.
Kolik senátorů má Senát? | Thượng viện có bao nhiêu thượng nghị sĩ? | 81 | 200; 100 | 81.
Od kolika let mohou občané volit? | Công dân được bầu cử từ mấy tuổi? | od 18 let | od 16 let; od 21 let | 18.
Kde sídlí prezident? | Tổng thống làm việc ở đâu? | na Pražském hradě | na Vyšehradě; ve Strakově akademii | Pražský hrad.
Na kolik let se volí prezident? | Tổng thống nhiệm kỳ mấy năm? | na 5 let | na 4 roky; na 6 let | 5.
Jak se volí prezident od roku 2013? | Từ 2013 tổng thống bầu thế nào? | přímo občany | Parlamentem; vládou | trực tiếp.
Kdo stojí v čele obce? | Ai đứng đầu xã/thị trấn? | starosta | hejtman; senátor | starosta.
Kdo stojí v čele kraje? | Ai đứng đầu vùng? | hejtman | starosta; ministr | hejtman.
Jak se jmenuje česká hymna? | Quốc ca Séc tên gì? | Kde domov můj | Má vlast; Ach synku | Kde domov můj.
# medium
Na kolik let se volí poslanci? | Đại biểu Hạ viện nhiệm kỳ mấy năm? | 4 roky | 6 let; 5 let | 4 năm.
Na kolik let se volí senátoři? | Thượng nghị sĩ nhiệm kỳ mấy năm? | 6 let | 4 roky; 2 roky | 6 năm, cứ 2 năm bầu lại 1/3.
Kdo jmenuje předsedu vlády? | Ai bổ nhiệm thủ tướng? | prezident | Senát; Ústavní soud | Tổng thống.
Komu je vláda odpovědná? | Chính phủ chịu trách nhiệm trước ai? | Poslanecké sněmovně | Senátu; prezidentovi jen | Hạ viện (bỏ phiếu tín nhiệm).
Kdo schvaluje zákony? | Ai thông qua luật? | Parlament | vláda sama; prezident sám | Quốc hội.
Kde sídlí Ústavní soud? | Tòa Hiến pháp ở đâu? | v Brně | v Praze; v Olomouci | Brno.
Kdo je „ombudsman“? | „Ombudsman“ là ai? | veřejný ochránce práv | předseda Senátu; ministr vnitra | bảo vệ dân trước cơ quan nhà nước.
Od kolika let může být občan zvolen prezidentem? | Từ bao nhiêu tuổi được bầu làm tổng thống? | od 40 let | od 35 let; od 18 let | 40.
Od kolika let může být občan zvolen poslancem? | Từ bao nhiêu tuổi được bầu vào Hạ viện? | od 21 let | od 18 let; od 40 let | 21.
Kolik krajů má ČR včetně Prahy? | Séc có bao nhiêu vùng kể cả Praha? | 14 | 13; 8 | 13 + Praha.
# hard
Co NEPATŘÍ mezi státní symboly ČR? | Cái gì KHÔNG phải biểu tượng quốc gia? | národní strom lípa | státní pečeť; vlajka prezidenta | 7 biểu tượng: quốc huy lớn/nhỏ, màu, quốc kỳ, cờ tổng thống, ấn, quốc ca.
Jaké heslo je na vlajce prezidenta? | Khẩu hiệu trên cờ tổng thống? | Pravda vítězí | Národ sobě; Bůh žehnej | Sự thật chiến thắng.
Kdo je vrchním velitelem ozbrojených sil? | Ai là tổng tư lệnh lực lượng vũ trang? | prezident | předseda vlády; ministr obrany | Hiến pháp: tổng thống.
Co může prezident udělat se zákonem, se kterým nesouhlasí? | Tổng thống không đồng ý với luật thì có thể làm gì? | vrátit ho Sněmovně (veto) | zrušit ho sám; podat žalobu na vládu | quyền phủ quyết.
Na kolik let se volí obecní zastupitelstvo? | Hội đồng xã nhiệm kỳ mấy năm? | 4 roky | 6 let; 5 let | 4 năm.
Kdo může volit v obecních volbách (kromě občanů ČR)? | Ngoài công dân Séc ai được bầu cử địa phương? | občané EU přihlášení v obci k pobytu | všichni cizinci; nikdo | Công dân EU có đăng ký cư trú ở xã.
# listen
Poslanecká sněmovna má dvě stě poslanců, kteří jsou voleni na čtyři roky. | Na kolik let jsou voleni poslanci? | Nhiệm kỳ đại biểu? | 4 roky | 2 roky; 6 let | čtyři roky. | Hạ viện có hai trăm đại biểu, được bầu với nhiệm kỳ bốn năm.
Senát má osmdesát jedna senátorů. | Kolik senátorů má Senát? | Có bao nhiêu thượng nghị sĩ? | 81 | 18; 200 | osmdesát jedna. | Thượng viện có tám mươi mốt thượng nghị sĩ.
Prezidenta volí občané přímo na pět let. | Kdo volí prezidenta? | Ai bầu tổng thống? | občané | poslanci; senátoři | přímo občané. | Tổng thống do công dân bầu trực tiếp, nhiệm kỳ năm năm.
Ústavní soud sídlí v Brně. | Kde sídlí Ústavní soud? | Tòa Hiến pháp ở đâu? | v Brně | v Praze; v Ostravě | Brno. | Tòa án Hiến pháp đặt trụ sở ở Brno.
Volit mohou občané, kteří dosáhli osmnácti let. | Od kolika let se volí? | Bầu cử từ mấy tuổi? | od 18 | od 15; od 21 | osmnácti. | Công dân đủ mười tám tuổi được đi bầu.
# table: Ústavní orgány
Orgán | Složení | Období
Poslanecká sněmovna | 200 poslanců | 4 roky
Senát | 81 senátorů | 6 let (po 2 letech 1/3)
prezident | 1 | 5 let (přímá volba)
vláda | předseda vlády + ministři | odpovědná Sněmovně
Ústavní soud | 15 soudců | 10 let (Brno)
# table: Kdo může být volen
Funkce | Věk
volič | 18 let
poslanec | 21 let
senátor | 40 let
prezident | 40 let
# dialog: Volby
Eva: Půjdeš v sobotu volit? | Thứ Bảy anh có đi bầu không?
Dung: Já jsem občan teprve rok. Kde se volí? | Tôi mới thành công dân một năm. Bầu ở đâu?
Eva: Ve volební místnosti podle adresy trvalého pobytu. Vezmi si občanku. | Ở phòng bỏ phiếu theo địa chỉ thường trú. Mang chứng minh thư.
Dung: A hlasování je tajné? | Bỏ phiếu kín à?
Eva: Ano, lístek vložíš do obálky za plentou. | Đúng, bỏ phiếu vào phong bì sau tấm rèm.
# read: Jak vzniká zákon
Návrh zákona nejčastěji předkládá vláda. Nejdřív o něm hlasuje Poslanecká sněmovna, potom Senát. Když zákon schválí obě komory, podepíše ho prezident. Prezident může zákon vrátit, ale Sněmovna ho může znovu schválit. Nakonec se zákon vyhlásí ve Sbírce zákonů.
# readvi
Dự luật thường do chính phủ trình. Đầu tiên Hạ viện biểu quyết, sau đó Thượng viện. Khi cả hai viện thông qua, tổng thống ký. Tổng thống có thể trả luật lại, nhưng Hạ viện có thể thông qua lần nữa. Cuối cùng luật được công bố trong Công báo.
# rq
Kdo nejčastěji předkládá návrh zákona? | Ai thường trình dự luật? | vláda | prezident; Senát | vláda.
Kdo hlasuje první? | Ai biểu quyết trước? | Poslanecká sněmovna | Senát; prezident | Sněmovna.
Kde se zákon vyhlašuje? | Luật công bố ở đâu? | ve Sbírce zákonů | v novinách; na Hradě | Sbírka zákonů.
`)

const pravo = adultLesson({
  id: 'czb1-r-pravo', cefr: 'B1', icon: '⚖️', title: { cs: 'Reálie: právo a rodina', vi: 'Reálie: pháp luật và gia đình' },
  theory: [
    { cs: 'Přestupek × trestný čin; trestní odpovědnost od 15 let', vi: 'Chủ đề 9 – pháp luật cơ bản: vi phạm hành chính (phạt) và tội phạm (tòa án). Chịu trách nhiệm hình sự từ 15 tuổi. Nguyên tắc suy đoán vô tội.' },
    { cs: 'Občanské právo: smlouvy, vlastnictví, dědictví, spotřebitel', vi: 'Chủ đề 10 – dân sự: hợp đồng, sở hữu (sổ địa chính – katastr nemovitostí), thừa kế (công chứng viên), quyền người tiêu dùng.' },
    { cs: 'Rodinné právo: manželství, rozvod, výživné, rodičovská odpovědnost', vi: 'Chủ đề 11 – gia đình: kết hôn (ở ủy ban/nhà thờ), ly hôn (tòa án), tiền cấp dưỡng, trách nhiệm cha mẹ.' },
    { cs: 'Zletilost (plnoletost) od 18 let', vi: 'Thành niên từ 18 tuổi.' },
  ],
  phrases: [
    { cs: 'Manželství se uzavírá na úřadě nebo v kostele.', vi: 'Kết hôn tại ủy ban hoặc nhà thờ.' },
    { cs: 'O rozvodu rozhoduje soud.', vi: 'Tòa án quyết định ly hôn.' },
    { cs: 'Dědictví projednává notář.', vi: 'Công chứng viên giải quyết thừa kế.' },
  ],
  remember: { cs: '15 let – trestní odpovědnost · 18 let – zletilost', vi: RT },
  tip: 'Liên hệ thực tế: hợp đồng thuê nhà, đăng ký kết hôn, giấy khai sinh của con – mỗi việc thuộc cơ quan nào.',
}, `
# words
přestupek | vi phạm hành chính
trestný čin | tội phạm hình sự
trestní odpovědnost | trách nhiệm hình sự
presumpce neviny | suy đoán vô tội
soud | tòa án
soudce | thẩm phán
advokát | luật sư
notář | công chứng viên
vlastnictví | quyền sở hữu
katastr nemovitostí | sổ địa chính
dědictví | thừa kế
závěť | di chúc
manželství | hôn nhân
sňatek | lễ kết hôn
oddací list | giấy đăng ký kết hôn
rozvod | ly hôn
výživné | tiền cấp dưỡng
rodičovská odpovědnost | trách nhiệm cha mẹ
zletilost | thành niên
opatrovník | người giám hộ
matrika | phòng hộ tịch
svědek | nhân chứng
# easy
Od kolika let je člověk zletilý (plnoletý)? | Thành niên từ bao nhiêu tuổi? | od 18 let | od 15 let; od 21 let | 18.
Kdo rozhoduje o rozvodu? | Ai quyết định ly hôn? | soud | matrika; notář | tòa án.
Kde se vydává oddací list? | Giấy kết hôn cấp ở đâu? | na matrice | na úřadu práce; v bance | matrika.
Kdo projednává dědictví? | Ai giải quyết thừa kế? | notář | policista; učitel | notář.
Kde je evidováno vlastnictví domů a pozemků? | Sở hữu nhà đất được ghi ở đâu? | v katastru nemovitostí | na poště; v matrice | katastr.
Krádež je… | Trộm cắp là… | trestný čin | přestupek vždy; smlouva | trestný čin (giá trị đáng kể).
Špatné parkování je… | Đỗ xe sai là… | přestupek | trestný čin; rozvod | přestupek.
Kdo vás zastupuje u soudu? | Ai đại diện bạn tại tòa? | advokát | notář; starosta | advokát.
Peníze, které rodič platí na dítě po rozvodu, jsou… | Tiền cha/mẹ trả cho con sau ly hôn là… | výživné | nájemné; kauce | výživné.
Poslední vůle člověka = ___ | Ý nguyện cuối cùng = ___ | závěť | výpověď; žaloba | závěť = di chúc.
# medium
Od kolika let je člověk trestně odpovědný? | Từ mấy tuổi chịu trách nhiệm hình sự? | od 15 let | od 18 let; od 12 let | 15.
Co znamená „presumpce neviny“? | „Presumpce neviny“ là gì? | Na obviněného se hledí jako na nevinného, dokud soud nerozhodne. | Každý obviněný je vinen.; Policie rozhoduje o vině. | suy đoán vô tội.
Kde lze uzavřít manželství? | Kết hôn ở đâu? | na úřadě (občanský sňatek) nebo v církvi | jen u soudu; jen u notáře | dân sự hoặc tôn giáo.
Od kolika let lze uzavřít manželství (běžně)? | Thường kết hôn từ mấy tuổi? | od 18 let | od 15 let; od 21 let | 18 (16 nếu tòa cho phép – trước 2025).
Kdo má rodičovskou odpovědnost? | Ai có trách nhiệm cha mẹ? | oba rodiče | jen matka; jen otec | cả hai.
Kdo rozhoduje o vině a trestu? | Ai quyết định có tội và hình phạt? | soud | policie; obecní úřad | tòa án.
Kdo řeší přestupky? | Ai giải quyết vi phạm hành chính? | správní orgány (např. obecní úřad), policie | jen Ústavní soud; jen notář | cơ quan hành chính.
Jak se jmenuje soud nejvyššího stupně pro běžné věci? | Tòa án cao nhất cho các vụ việc thường gọi là gì? | Nejvyšší soud | Okresní soud; Krajský úřad | Nejvyšší soud (Brno).
Kdo je opatrovník? | Opatrovník là ai? | osoba, která se stará o práva jiného (např. dítěte) | soudce; advokát vždy | người giám hộ.
Co dělá matrika? | Phòng hộ tịch làm gì? | zapisuje narození, sňatky a úmrtí | vydává řidičáky; vybírá daně | hộ tịch.
# hard
Kde je sídlo Nejvyššího soudu? | Tòa án tối cao ở đâu? | v Brně | v Praze; v Plzni | Brno.
Co je „společné jmění manželů“? | „Společné jmění manželů“ là gì? | majetek, který manželé získali během manželství | jen dědictví; majetek rodičů | tài sản chung.
Co musí obsahovat platná kupní smlouva na nemovitost? | Hợp đồng mua bán nhà phải… | být písemná s podpisy | stačí ústně; jen e-mail | bằng văn bản.
Kdo může sepsat závěť ve formě veřejné listiny? | Ai lập di chúc dạng văn bản công chứng? | notář | policie; matrika | notář.
Kdy může soud svěřit dítě do střídavé péče? | Khi nào tòa cho nuôi con luân phiên? | když je to v zájmu dítěte | vždy na přání otce; nikdy | lợi ích của trẻ.
Co je „exekuce“? | „Exekuce“ là gì? | nucené vymáhání dluhu | druh daně; svatební obřad | cưỡng chế thi hành nợ.
# listen
O rozvodu manželství rozhoduje soud. | Kdo rozhoduje o rozvodu? | Ai quyết định ly hôn? | soud | matrika; notář | soud. | Việc ly hôn do tòa án quyết định.
Trestně odpovědný je člověk od patnácti let. | Od kolika let je trestně odpovědný? | Từ mấy tuổi chịu trách nhiệm hình sự? | od 15 | od 18; od 12 | patnácti. | Một người chịu trách nhiệm hình sự từ mười lăm tuổi.
Dědictví projedná notář, kterého určí soud. | Kdo projedná dědictví? | Ai giải quyết thừa kế? | notář | advokát; starosta | notář. | Thừa kế do công chứng viên được tòa chỉ định giải quyết.
Vlastníka pozemku najdete v katastru nemovitostí. | Kde najdeme vlastníka pozemku? | Chủ đất tra ở đâu? | v katastru nemovitostí | na matrice; na úřadu práce | katastr. | Chủ sở hữu mảnh đất tra ở sổ địa chính.
Rodný list vašeho dítěte vydá matrika. | Kdo vydá rodný list? | Ai cấp giấy khai sinh? | matrika | nemocnice; policie | matrika. | Giấy khai sinh của con anh/chị do phòng hộ tịch cấp.
# table: Kdo co řeší
Věc | Úřad / osoba
narození, sňatek, úmrtí | matrika
dědictví | notář (soudní komisař)
rozvod, výživné | soud
vlastnictví nemovitostí | katastr nemovitostí
přestupek | obecní úřad, policie
# table: Důležitý věk
Věk | Co
15 let | trestní odpovědnost, občanský průkaz povinný
18 let | zletilost, volební právo, sňatek
21 let | volitelnost do Sněmovny
40 let | volitelnost do Senátu a prezidentem
# dialog: Na matrice
Úřednice: Dobrý den, co potřebujete? | Chào anh, anh cần gì?
Hieu: Chceme se s přítelkyní vzít. Jaké doklady potřebujeme? | Tôi và bạn gái muốn kết hôn. Cần giấy tờ gì?
Úřednice: Rodné listy, doklady totožnosti a cizinec potvrzení o osobním stavu. | Giấy khai sinh, giấy tờ tùy thân và với người nước ngoài là xác nhận tình trạng hôn nhân.
Hieu: Musí být doklady přeložené? | Giấy tờ có phải dịch không?
Úřednice: Ano, úředním překladem do češtiny. | Có, dịch thuật công chứng sang tiếng Séc.
# read: Manželství a děti
Manželé mají stejná práva a povinnosti. Rodičovskou odpovědnost mají oba rodiče, i když se rozvedou. Po rozvodu soud rozhodne, u koho bude dítě žít, a určí výživné. Soud vždy sleduje především zájem dítěte.
# readvi
Vợ chồng có quyền và nghĩa vụ ngang nhau. Cả cha và mẹ có trách nhiệm cha mẹ, kể cả khi ly hôn. Sau ly hôn tòa quyết định con sống với ai và định tiền cấp dưỡng. Tòa luôn ưu tiên lợi ích của trẻ.
# rq
Kdo má rodičovskou odpovědnost po rozvodu? | Sau ly hôn ai có trách nhiệm cha mẹ? | oba rodiče | jen matka; nikdo | oba rodiče.
Kdo určí výživné? | Ai định tiền cấp dưỡng? | soud | matrika; rodiče sami vždy | soud.
Co soud sleduje především? | Tòa ưu tiên điều gì? | zájem dítěte | zájem otce; peníze | zájem dítěte.
`)

const ekonomika = adultLesson({
  id: 'czb1-r-ekonomika', cefr: 'B1', icon: '💰', title: { cs: 'Reálie: peníze, daně, práce, podnikání', vi: 'Reálie: tiền tệ, thuế, việc làm, kinh doanh' },
  theory: [
    { cs: 'Měna: koruna česká (Kč, CZK). Česká národní banka vydává bankovky a mince.', vi: 'Chủ đề 12 – tiền tệ, ngân hàng: Ngân hàng Quốc gia Séc (ČNB) phát hành tiền, quản lý lạm phát.' },
    { cs: 'Daně: daň z příjmu, DPH (základní sazba 21 %), daň z nemovitostí; finanční úřad', vi: 'Chủ đề 13 – thuế: thuế thu nhập (15 %, phần cao hơn 23 %), VAT 21 % (và 12 % giảm), thuế nhà đất.' },
    { cs: 'Sociální zabezpečení: důchody, nemocenská, podpora v nezaměstnanosti', vi: 'Chủ đề 14 – an sinh: ČSSZ trả lương hưu, ốm đau; Úřad práce trả trợ cấp thất nghiệp, trợ cấp gia đình.' },
    { cs: 'Zaměstnání: pracovní smlouva, dovolená min. 4 týdny, DPP max. 300 hodin', vi: 'Chủ đề 15 – việc làm: hợp đồng bằng văn bản, nghỉ phép tối thiểu 4 tuần.' },
    { cs: 'Podnikání: živnostenský list, IČO, s. r. o., obchodní rejstřík', vi: 'Chủ đề 16 – kinh doanh: giấy phép kinh doanh (živnostenský úřad), công ty TNHH (s. r. o.) đăng ký ở sổ đăng ký thương mại.' },
  ],
  phrases: [
    { cs: 'Bankovky a mince vydává Česká národní banka.', vi: 'ČNB phát hành tiền giấy và tiền xu.' },
    { cs: 'Základní sazba DPH je 21 procent.', vi: 'Thuế VAT cơ bản là 21 %.' },
    { cs: 'Živnostenský list vydává živnostenský úřad.', vi: 'Giấy phép kinh doanh do phòng kinh doanh cấp.' },
  ],
  remember: { cs: 'ČNB · DPH 21 % · DPP 300 h · dovolená 4 týdny', vi: RT },
  tip: 'Liên hệ với việc kinh doanh của mình: IČO, thuế, bảo hiểm – nhiều câu reálie hỏi đúng những điều sếp làm hằng ngày.',
}, `
# words
koruna česká | đồng curon Séc
Česká národní banka | Ngân hàng Quốc gia Séc
bankovka | tiền giấy
mince | tiền xu
inflace | lạm phát
daň z příjmu | thuế thu nhập
DPH | thuế giá trị gia tăng
daň z nemovitostí | thuế nhà đất
finanční úřad | cơ quan thuế
sociální zabezpečení | an sinh xã hội
podpora v nezaměstnanosti | trợ cấp thất nghiệp
starobní důchod | lương hưu
pracovní smlouva | hợp đồng lao động
dohoda o provedení práce | thỏa thuận làm việc (DPP)
minimální mzda | lương tối thiểu
odbory | công đoàn
živnostenský list | giấy phép kinh doanh
obchodní rejstřík | sổ đăng ký thương mại
s. r. o. | công ty TNHH
akciová společnost | công ty cổ phần
IČO | mã số doanh nghiệp
daňové přiznání | tờ khai thuế
# easy
Jaká je měna ČR? | Tiền tệ của Séc? | koruna česká | euro; zlotý | Kč, CZK.
Kdo vydává bankovky a mince? | Ai phát hành tiền? | Česká národní banka | vláda; Komerční banka | ČNB.
Co znamená zkratka DPH? | DPH là gì? | daň z přidané hodnoty | daň z příjmu; dálniční poplatek | VAT.
Kde se podává daňové přiznání? | Nộp tờ khai thuế ở đâu? | na finančním úřadě | na matrice; na poště | finanční úřad.
Kdo vyplácí podporu v nezaměstnanosti? | Ai trả trợ cấp thất nghiệp? | úřad práce | finanční úřad; pojišťovna | úřad práce.
Kdo vyplácí starobní důchod? | Ai trả lương hưu? | ČSSZ | úřad práce; banka | Česká správa sociálního zabezpečení.
Kde se vydává živnostenský list? | Giấy phép kinh doanh cấp ở đâu? | na živnostenském úřadě | na úřadu práce; na policii | živnostenský úřad.
Co znamená „s. r. o.“? | „s. r. o.“ là gì? | společnost s ručením omezeným | státní rozpočtová organizace; spolek | công ty TNHH.
Jak dlouhá je minimální dovolená zaměstnance? | Nghỉ phép tối thiểu bao lâu? | 4 týdny | 2 týdny; 6 týdnů | 4 tuần.
Jaký doklad musí mít zaměstnanec? | Người làm thuê phải có giấy gì với chủ? | pracovní smlouvu | živnostenský list; řidičák | hợp đồng lao động.
# medium
Jaká je základní sazba DPH? | Thuế VAT cơ bản là bao nhiêu? | 21 % | 15 %; 10 % | 21 %.
Kolik hodin ročně lze odpracovat na DPP u jednoho zaměstnavatele? | DPP tối đa bao nhiêu giờ/năm? | 300 | 1 000; 100 | 300.
Do kdy se podává daňové přiznání (papírově, bez poradce)? | Hạn nộp tờ khai thuế (giấy)? | do 1. dubna | do 31. ledna; do 30. června | 1/4.
Co je „inflace“? | „Inflace“ là gì? | růst cen | pokles mezd; nová daň | lạm phát.
Kde jsou zapsány obchodní společnosti? | Công ty đăng ký ở đâu? | v obchodním rejstříku | v katastru; v matrice | obchodní rejstřík.
Co je IČO? | IČO là gì? | identifikační číslo osoby (podnikatele) | číslo pasu; číslo účtu | mã số doanh nghiệp.
Kdo zastupuje zaměstnance při jednání se zaměstnavatelem? | Ai đại diện người lao động? | odbory | finanční úřad; soud | công đoàn.
Jak se jmenuje bankovka s portrétem Boženy Němcové? | Tiền giấy có hình Božena Němcová? | 500 Kč | 100 Kč; 2 000 Kč | 500 Kč.
Daň z nemovitostí platí… | Thuế nhà đất do ai trả? | vlastník nemovitosti | nájemník vždy; stát | chủ sở hữu.
Které zboží má sníženou sazbu DPH 12 %? | Hàng nào có VAT giảm 12 %? | například potraviny a léky | auta; elektronika | thực phẩm, thuốc…
# hard
Jaká je sazba daně z příjmu fyzických osob (základní)? | Thuế thu nhập cá nhân cơ bản là bao nhiêu? | 15 % | 21 %; 10 % | 15 % (phần cao hơn: 23 %).
Kolik peněz je potřeba minimálně na založení s. r. o.? | Vốn tối thiểu lập s. r. o.? | 1 Kč | 200 000 Kč; 100 000 Kč | Từ 2014: 1 Kč.
Kdo rozhoduje o úrokových sazbách v ČR? | Ai quyết định lãi suất cơ bản ở Séc? | Česká národní banka | vláda; Parlament | ČNB.
Co je „minimální mzda“? | „Lương tối thiểu“ là gì? | nejnižší mzda, kterou musí zaměstnavatel zaplatit | průměrná mzda; mzda státních úředníků | mức thấp nhất.
Co je „sociální pojištění“ zaměstnance? | Bảo hiểm xã hội gồm… | důchodové, nemocenské pojištění a příspěvek na zaměstnanost | jen zdravotní pojištění; daň z nemovitostí | hưu trí, ốm đau, việc làm.
Kdo může vydat dluhopisy státu? | Ai phát hành trái phiếu chính phủ? | Ministerstvo financí | ČNB nikdy; obec | Bộ Tài chính.
# listen
Bankovky a mince vydává Česká národní banka. | Kdo vydává bankovky? | Ai phát hành tiền giấy? | ČNB | vláda; ministerstvo financí | Česká národní banka. | Tiền giấy và tiền xu do Ngân hàng Quốc gia Séc phát hành.
Základní sazba daně z přidané hodnoty je dvacet jedna procent. | Jaká je základní sazba DPH? | VAT cơ bản bao nhiêu? | 21 % | 12 %; 15 % | dvacet jedna. | Thuế suất cơ bản của thuế giá trị gia tăng là hai mươi mốt phần trăm.
Na dohodu o provedení práce můžete u jednoho zaměstnavatele pracovat nejvýše tři sta hodin ročně. | Kolik hodin? | Tối đa bao nhiêu giờ? | 300 | 30; 3 000 | tři sta. | Theo thỏa thuận DPP, anh/chị được làm cho một chủ tối đa ba trăm giờ mỗi năm.
Živnostenský list vydává živnostenský úřad. | Kdo vydává živnostenský list? | Ai cấp giấy phép kinh doanh? | živnostenský úřad | finanční úřad; ČNB | živnostenský úřad. | Giấy phép kinh doanh do phòng đăng ký kinh doanh cấp.
Každý zaměstnanec má nárok nejméně na čtyři týdny dovolené. | Kolik dovolené minimálně? | Nghỉ phép tối thiểu? | 4 týdny | 3 týdny; 5 týdnů | čtyři týdny. | Mỗi người lao động được nghỉ phép ít nhất bốn tuần.
# table: Daně a odvody
Daň / odvod | Kam
daň z příjmu | finanční úřad
DPH (21 %, 12 %) | finanční úřad
daň z nemovitostí | finanční úřad
sociální pojištění | ČSSZ / OSSZ
zdravotní pojištění | zdravotní pojišťovna
# table: Formy podnikání
Forma | Kde se registruje
OSVČ (živnost) | živnostenský úřad
s. r. o. | obchodní rejstřík (krajský soud)
a. s. | obchodní rejstřík
# dialog: Na živnostenském úřadě
Úřednice: Chcete ohlásit živnost? Jakou? | Anh muốn đăng ký kinh doanh ngành gì?
Khang: Kadeřnictví a prodej kosmetiky. | Làm tóc và bán mỹ phẩm.
Úřednice: Kadeřnictví je řemeslná živnost, potřebujete doklad o vzdělání nebo praxi. | Làm tóc là nghề thủ công, cần bằng cấp hoặc kinh nghiệm.
Khang: Mám výuční list. | Tôi có bằng nghề.
Úřednice: Dobře. Poplatek je tisíc korun. Úřad vás přihlásí i na finanční úřad a ČSSZ. | Được. Lệ phí 1 000 Kč. Cơ quan sẽ đăng ký luôn cho anh với cơ quan thuế và BHXH.
# read: Česká koruna
Česká koruna platí od roku 1993, kdy se rozdělilo Československo. Bankovky a mince vydává Česká národní banka. Na bankovkách jsou významné osobnosti, například Božena Němcová na pětistovce nebo T. G. Masaryk na pětitisícovce. Česko zatím nepřijalo euro.
# readvi
Đồng curon Séc có từ năm 1993, khi Tiệp Khắc chia tách. ČNB phát hành tiền giấy và xu. Trên tiền giấy có các nhân vật nổi tiếng, như Božena Němcová trên tờ 500 hoặc T. G. Masaryk trên tờ 5 000. Séc chưa dùng đồng euro.
# rq
Od kdy platí česká koruna? | Đồng curon Séc có từ khi nào? | od roku 1993 | od roku 1918; od roku 2004 | 1993.
Kdo je na bankovce 5 000 Kč? | Ai trên tờ 5 000 Kč? | T. G. Masaryk | Božena Němcová; Karel IV. | Masaryk.
Používá Česko euro? | Séc có dùng euro không? | ne | ano; jen v Praze | nepřijalo euro.
`)

const zemepis = adultLesson({
  id: 'czb1-r-zemepis', cefr: 'B1', icon: '🗺️', title: { cs: 'Reálie: zeměpis a příroda', vi: 'Reálie: địa lý và thiên nhiên' },
  theory: [
    { cs: 'Poloha: střední Evropa; sousedé Německo, Polsko, Slovensko, Rakousko', vi: 'Chủ đề 17 – vị trí, diện tích (~78 900 km²), dân số (~10,9 triệu), núi sông: Sněžka 1 603 m, Vltava ~430 km, Labe chảy ra Biển Bắc.' },
    { cs: 'Příroda: 4 národní parky – Krkonoše, Šumava, Podyjí, České Švýcarsko', vi: 'Chủ đề 18 & 20 – thiên nhiên, bảo vệ môi trường: vườn quốc gia, khu bảo tồn (CHKO), phân loại rác.' },
    { cs: 'Regiony: 14 krajů; historické země Čechy, Morava, Slezsko', vi: 'Chủ đề 19 – vùng miền: Praha, Brno (lớn thứ 2), Ostrava, Plzeň; di sản UNESCO.' },
    { cs: 'Mezinárodní souvislosti: EU (2004), NATO (1999), Schengen (2007), OSN, V4', vi: 'Chủ đề 21–23 – xã hội, kinh tế, quan hệ quốc tế.' },
  ],
  phrases: [
    { cs: 'Nejvyšší horou ČR je Sněžka.', vi: 'Núi cao nhất Séc là Sněžka.' },
    { cs: 'Česko sousedí se čtyřmi státy.', vi: 'Séc giáp bốn nước.' },
    { cs: 'Český Krumlov je památka UNESCO.', vi: 'Český Krumlov là di sản UNESCO.' },
  ],
  remember: { cs: 'Sněžka 1 603 m · Vltava · Labe → Severní moře', vi: RT },
  tip: 'Mở bản đồ Séc, chỉ và đọc to tên 14 vùng, các sông và vườn quốc gia.',
}, `
# words
střední Evropa | Trung Âu
sousední stát | nước láng giềng
rozloha | diện tích
počet obyvatel | dân số
hora | núi
pohoří | dãy núi
řeka | sông
rybník | ao hồ nhân tạo (nuôi cá)
přehrada | hồ đập
národní park | vườn quốc gia
chráněná krajinná oblast (CHKO) | khu bảo tồn cảnh quan
Čechy | xứ Bohemia
Morava | xứ Moravia
Slezsko | xứ Silesia
kraj | vùng
památka UNESCO | di sản UNESCO
lázně | khu suối khoáng
uhlí | than đá
Evropská unie | Liên minh châu Âu
NATO | khối NATO
OSN | Liên Hợp Quốc
Visegrádská skupina | nhóm Visegrád (V4)
# easy
Se kterým státem ČR NESOUSEDÍ? | Séc KHÔNG giáp nước nào? | s Maďarskem | s Polskem; s Rakouskem | Láng giềng: DE, PL, SK, AT.
Nejvyšší hora ČR je… | Núi cao nhất Séc là… | Sněžka | Říp; Praděd | 1 603 m.
Nejdelší řeka ČR je… | Sông dài nhất Séc là… | Vltava | Labe; Morava | ~430 km.
Hlavní město ČR je… | Thủ đô Séc là… | Praha | Brno; Ostrava | Praha.
Druhé největší město ČR je… | Thành phố lớn thứ hai là… | Brno | Ostrava; Plzeň | Brno.
Ve kterém pohoří je Sněžka? | Sněžka ở dãy núi nào? | v Krkonoších | na Šumavě; v Beskydech | Krkonoše.
Kolik národních parků má ČR? | Séc có mấy vườn quốc gia? | 4 | 2; 10 | 4.
Kdy vstoupila ČR do EU? | Séc vào EU khi nào? | 2004 | 1999; 1993 | 1/5/2004.
Kdy vstoupila ČR do NATO? | Séc vào NATO khi nào? | 1999 | 2004; 1989 | 12/3/1999.
Které město je známé pivem Pilsner Urquell? | Thành phố của bia Pilsner Urquell? | Plzeň | Brno; Zlín | Plzeň.
# medium
Do kterého moře teče Labe? | Sông Labe chảy ra biển nào? | do Severního moře | do Černého moře; do Baltského moře | Biển Bắc.
Do kterého moře nakonec teče Morava? | Sông Morava chảy ra biển nào? | do Černého moře | do Severního moře; do Jaderského moře | qua sông Danube.
Který národní park je na hranici s Rakouskem a Německem? | Vườn quốc gia giáp Áo và Đức? | Šumava | Krkonoše; Podyjí | Šumava.
Který národní park je nejstarší (1963)? | Vườn quốc gia lâu đời nhất? | Krkonošský národní park | Šumava; České Švýcarsko | Krkonoše.
Jaká je přibližná rozloha ČR? | Diện tích Séc khoảng? | 79 000 km² | 30 000 km²; 330 000 km² | ~78 900 km².
Kolik obyvatel má zhruba ČR? | Dân số Séc khoảng? | 10,9 milionu | 5 milionů; 20 milionů | ~10,9 triệu.
Které jihočeské město je na seznamu UNESCO? | Thành phố Nam Bohemia nào là di sản UNESCO? | Český Krumlov | Tábor; Písek | Český Krumlov (và làng Holašovice).
Jak se jmenují tři historické země ČR? | Ba xứ lịch sử của Séc? | Čechy, Morava, Slezsko | Čechy, Slovensko, Morava; Praha, Brno, Ostrava | Bohemia, Moravia, Silesia.
Ve kterém kraji leží České Budějovice? | České Budějovice thuộc vùng nào? | v Jihočeském kraji | v Plzeňském; v kraji Vysočina | Jihočeský.
Které lázně jsou nejznámější? | Khu suối khoáng nổi tiếng nhất? | Karlovy Vary | Kladno; Kolín | Karlovy Vary.
# hard
Kde je nejnižší místo ČR? | Điểm thấp nhất Séc ở đâu? | u Hřenska (Labe) | v Praze; na Moravě u Brna | ~115 m.
Která přehrada je největší v ČR? | Hồ đập lớn nhất Séc? | Lipno | Orlík; Slapy | Lipno (diện tích).
Které státy tvoří Visegrádskou skupinu (V4)? | Nhóm Visegrád (V4) gồm? | ČR, Slovensko, Polsko, Maďarsko | ČR, Německo, Rakousko, Polsko; ČR a Slovensko | V4.
Kdy vstoupila ČR do schengenského prostoru? | Séc vào Schengen khi nào? | 2007 | 2004; 1999 | 21/12/2007.
Která památka v Brně je na seznamu UNESCO? | Di sản UNESCO ở Brno? | vila Tugendhat | Špilberk; katedrála | vila Tugendhat.
Ve kterém kraji leží Olomouc? | Olomouc thuộc vùng nào? | v Olomouckém | ve Zlínském; v Moravskoslezském | Olomoucký.
# listen
Česká republika sousedí s Německem, Polskem, Slovenskem a Rakouskem. | Kolik sousedů má ČR? | Séc có mấy nước láng giềng? | čtyři | tři; pět | 4. | Cộng hòa Séc giáp Đức, Ba Lan, Slovakia và Áo.
Sněžka v Krkonoších měří tisíc šest set tři metry. | Jak vysoká je Sněžka? | Sněžka cao bao nhiêu? | 1 603 m | 1 306 m; 1 630 m | tisíc šest set tři. | Núi Sněžka ở dãy Krkonoše cao một nghìn sáu trăm lẻ ba mét.
Labe odvádí vodu z Čech do Severního moře. | Kam teče Labe? | Labe chảy ra đâu? | do Severního moře | do Černého moře; do Středozemního moře | Severního. | Sông Labe đưa nước từ Séc ra Biển Bắc.
Historické centrum Českého Krumlova je zapsáno na seznamu UNESCO. | Co je na seznamu UNESCO? | Cái gì là di sản UNESCO? | centrum Českého Krumlova | zámek Hluboká; Lipno | Český Krumlov. | Trung tâm lịch sử Český Krumlov nằm trong danh sách UNESCO.
Česko je od roku dva tisíce čtyři členem Evropské unie. | Od kdy je Česko v EU? | Từ khi nào trong EU? | od 2004 | od 1999; od 2007 | dva tisíce čtyři. | Séc là thành viên Liên minh châu Âu từ năm 2004.
# table: Česko v číslech
Údaj | Hodnota
rozloha | asi 78 900 km²
obyvatelé | asi 10,9 milionu
nejvyšší hora | Sněžka 1 603 m (Krkonoše)
nejdelší řeka | Vltava (asi 430 km)
nejnižší místo | Hřensko, asi 115 m
národní parky | Krkonoše, Šumava, Podyjí, České Švýcarsko
# table: Mezinárodní organizace
Organizace | Od
OSN | od 1993 (jako ČR)
NATO | 12. 3. 1999
Evropská unie | 1. 5. 2004
schengenský prostor | 21. 12. 2007
# dialog: Výlet
Petr: Kam pojedete o prázdninách? | Hè này các bạn đi đâu?
Tien: Na Šumavu, chceme vidět Boubínský prales a Lipno. | Lên Šumava, muốn xem rừng nguyên sinh Boubín và hồ Lipno.
Petr: A byli jste už v Krkonoších? | Đã lên Krkonoše chưa?
Tien: Ano, loni jsme vylezli na Sněžku. | Rồi, năm ngoái chúng tôi leo Sněžka.
Petr: Tak příště jeďte do Českého Švýcarska na Pravčickou bránu. | Lần sau đi České Švýcarsko xem cổng đá Pravčická.
# read: Česká krajina
Česko leží ve střední Evropě a nemá moře. Na hranicích jsou pohoří – Krkonoše, Šumava, Krušné hory nebo Beskydy. Hlavní řeky jsou Vltava, Labe, Morava a Odra. V jižních Čechách je mnoho rybníků, kde se chovají kapři. Nejcennější přírodu chrání čtyři národní parky.
# readvi
Séc nằm ở Trung Âu và không giáp biển. Trên biên giới có các dãy núi – Krkonoše, Šumava, Krušné hory hay Beskydy. Các sông chính: Vltava, Labe, Morava và Odra. Ở Nam Bohemia có nhiều ao nuôi cá chép. Bốn vườn quốc gia bảo vệ thiên nhiên quý nhất.
# rq
Má Česko moře? | Séc có biển không? | ne | ano; jen jezero | nemá moře.
Kde je hodně rybníků? | Ở đâu có nhiều ao? | v jižních Čechách | na Moravě; v Praze | jižní Čechy.
Co se v rybnících chová? | Ao nuôi gì? | kapři | lososi; žraloci | kapr.
`)

const dejiny = adultLesson({
  id: 'czb1-r-dejiny', cefr: 'B1', icon: '📜', title: { cs: 'Reálie: dějiny', vi: 'Reálie: lịch sử' },
  theory: [
    { cs: 'Středověk: Velká Morava, Cyril a Metoděj (863), sv. Václav, Přemyslovci, Karel IV., Jan Hus', vi: 'Chủ đề 24 – Trung cổ: Đại Moravia, hai thánh truyền giáo, vua Karel IV (Đại học 1348), Jan Hus bị thiêu 1415.' },
    { cs: 'Novověk: Bílá hora (1620), Habsburkové, Marie Terezie, Josef II., národní obrození', vi: 'Chủ đề 25 – Cận đại: thua trận Bílá hora, nhà Habsburg, giáo dục bắt buộc (1774), bỏ nông nô (1781), phục hưng dân tộc.' },
    { cs: '1918–1948: vznik Československa, T. G. Masaryk, Mnichov 1938, okupace 1939, 1945', vi: 'Chủ đề 26: Tiệp Khắc ra đời 28/10/1918; Hiệp ước München; bị chiếm đóng 15/3/1939; kết thúc chiến tranh 8/5/1945.' },
    { cs: '1948–1989: komunismus, 1968, Jan Palach, Charta 77, sametová revoluce', vi: 'Chủ đề 27: cộng sản nắm quyền 2/1948; quân Khối Warszawa vào 21/8/1968; Cách mạng Nhung 17/11/1989.' },
    { cs: 'Od 1989: Václav Havel, vznik ČR 1. 1. 1993, NATO 1999, EU 2004', vi: 'Chủ đề 28: Séc độc lập 1/1/1993, vào NATO và EU.' },
  ],
  phrases: [
    { cs: 'Československo vzniklo 28. října 1918.', vi: 'Tiệp Khắc ra đời ngày 28/10/1918.' },
    { cs: 'Prvním prezidentem byl T. G. Masaryk.', vi: 'Tổng thống đầu tiên là T. G. Masaryk.' },
    { cs: 'Sametová revoluce začala 17. listopadu 1989.', vi: 'Cách mạng Nhung bắt đầu 17/11/1989.' },
  ],
  remember: { cs: '863 · 1348 · 1415 · 1620 · 1918 · 1948 · 1968 · 1989 · 1993', vi: RT },
  tip: 'Làm dải thời gian (timeline) với 10 mốc năm ở trên, dán ở nơi hay nhìn thấy.',
}, `
# words
středověk | thời Trung cổ
novověk | thời cận đại
panovník | vua, quân chủ
dynastie | triều đại
Přemyslovci | triều Přemysl
Lucemburkové | triều Luxembourg
Habsburkové | triều Habsburg
husité | phong trào Hussite
národní obrození | phục hưng dân tộc
první republika | Đệ nhất Cộng hòa
okupace | chiếm đóng
protektorát | xứ bảo hộ
osvobození | giải phóng
komunismus | chủ nghĩa cộng sản
normalizace | thời „bình thường hóa“
disident | người bất đồng chính kiến
sametová revoluce | Cách mạng Nhung
rozdělení Československa | chia tách Tiệp Khắc
Velká Morava | Đại Moravia
legenda | truyền thuyết
císař | hoàng đế
revoluce | cách mạng
# easy
Kdy vzniklo Československo? | Tiệp Khắc ra đời khi nào? | 28. 10. 1918 | 1. 1. 1993; 8. 5. 1945 | 28/10/1918.
Kdy vznikla Česká republika? | Cộng hòa Séc ra đời khi nào? | 1. 1. 1993 | 17. 11. 1989; 28. 10. 1918 | 1/1/1993.
Kdo byl první prezident Československa? | Tổng thống đầu tiên của Tiệp Khắc? | T. G. Masaryk | Václav Havel; Edvard Beneš | Masaryk.
Kdo byl první prezident ČR? | Tổng thống đầu tiên của CH Séc? | Václav Havel | Václav Klaus; T. G. Masaryk | Havel.
Kdy byla sametová revoluce? | Cách mạng Nhung năm nào? | 1989 | 1968; 1948 | 17/11/1989.
Kdo založil univerzitu v Praze (1348)? | Ai lập đại học ở Praha năm 1348? | Karel IV. | Marie Terezie; Václav Havel | Karel IV.
Kdo byl upálen v Kostnici v roce 1415? | Ai bị thiêu ở Konstanz năm 1415? | Jan Hus | Jan Žižka; Jan Palach | Jan Hus.
Kdy skončila 2. světová válka v Evropě? | Thế chiến II ở châu Âu kết thúc khi nào? | 8. 5. 1945 | 28. 10. 1918; 15. 3. 1939 | 8/5/1945.
Kdo podle pověsti přivedl Čechy na horu Říp? | Theo truyền thuyết ai dẫn người Séc đến núi Říp? | praotec Čech | Karel IV.; svatý Václav | praotec Čech.
Která byla první česká dynastie? | Triều đại Séc đầu tiên? | Přemyslovci | Habsburkové; Lucemburkové | Přemyslovci.
# medium
Kdy přišli Cyril a Metoděj na Velkou Moravu? | Cyril và Methodius đến Đại Moravia năm nào? | 863 | 1348; 935 | 863.
Kdy byla bitva na Bílé hoře? | Trận Bílá hora năm nào? | 1620 | 1415; 1918 | 1620.
Kdo zavedl povinnou školní docházku (1774)? | Ai lập giáo dục bắt buộc năm 1774? | Marie Terezie | Josef II.; Karel IV. | Maria Theresa.
Kdo zrušil nevolnictví (1781)? | Ai bãi bỏ nông nô năm 1781? | Josef II. | Marie Terezie; Rudolf II. | Joseph II.
Co znamená „Mnichovská dohoda“ (1938)? | Hiệp ước München 1938 là gì? | ČSR musela odstoupit pohraničí Německu | vstup do NATO; konec války | mất vùng biên.
Kdy začala nacistická okupace (protektorát)? | Đức chiếm đóng bắt đầu khi nào? | 15. 3. 1939 | 1. 9. 1939; 28. 10. 1918 | 15/3/1939.
Kdy převzali moc komunisté? | Cộng sản nắm quyền năm nào? | v únoru 1948 | v květnu 1945; v srpnu 1968 | 2/1948.
Co se stalo 21. srpna 1968? | Ngày 21/8/1968 có chuyện gì? | vpád vojsk Varšavské smlouvy | sametová revoluce; vznik ČSR | quân Khối Warszawa tiến vào.
Kdo se upálil v lednu 1969 na protest proti okupaci? | Ai tự thiêu tháng 1/1969? | Jan Palach | Jan Hus; Jan Masaryk | Jan Palach.
Proč je 17. listopad státním svátkem? | Vì sao 17/11 là ngày lễ? | 1939 – uzavření vysokých škol; 1989 – sametová revoluce | vznik ČR; konec války | hai sự kiện.
# hard
Co byla „Charta 77“? | „Hiến chương 77“ là gì? | prohlášení disidentů za lidská práva | mírová smlouva; ústava ČSSR | tuyên bố nhân quyền.
Které hnutí v 19. století obnovilo češtinu? | Phong trào nào thế kỷ 19 phục hưng tiếng Séc? | národní obrození | reformace; husitství | phục hưng dân tộc.
Kdo byl svatý Václav? | Thánh Václav là ai? | český kníže, patron české země | první prezident; malíř | công tước, thánh bảo trợ.
Kdo vedl husitská vojska? | Ai chỉ huy quân Hussite? | Jan Žižka | Jan Hus; Karel IV. | Jan Žižka.
Co bylo „období normalizace“? | Thời „bình thường hóa“ là gì? | období po roce 1968, návrat tvrdého komunistického režimu | období po roce 1989; doba Karla IV. | sau 1968.
Kdo byl prezidentem během 2. světové války v exilu? | Ai là tổng thống lưu vong trong Thế chiến II? | Edvard Beneš | T. G. Masaryk; Klement Gottwald | Beneš.
# listen
Československá republika vznikla osmadvacátého října devatenáct set osmnáct. | Kdy vzniklo Československo? | Tiệp Khắc ra đời khi nào? | 28. 10. 1918 | 28. 10. 1938; 18. 10. 1928 | osmadvacátého října 1918. | Cộng hòa Tiệp Khắc ra đời ngày 28 tháng 10 năm 1918.
V roce tisíc šest set dvacet prohráli čeští stavové bitvu na Bílé hoře. | Kdy byla bitva na Bílé hoře? | Trận Bílá hora năm nào? | 1620 | 1260; 1602 | šest set dvacet. | Năm 1620, các đẳng cấp Séc thua trận ở Bílá hora (Núi Trắng).
V lednu devatenáct set šedesát devět se na Václavském náměstí upálil Jan Palach. | Kdo se upálil? | Ai tự thiêu? | Jan Palach | Jan Hus; Václav Havel | Jan Palach. | Tháng 1 năm 1969, Jan Palach tự thiêu ở quảng trường Venceslas.
Karel Čtvrtý založil v roce tisíc tři sta čtyřicet osm univerzitu. | Kdy byla založena univerzita? | Đại học lập năm nào? | 1348 | 1438; 1384 | tři sta čtyřicet osm. | Năm 1348, vua Karel IV thành lập trường đại học.
Prvního ledna devatenáct set devadesát tři se Československo rozdělilo. | Co se stalo v roce 1993? | Năm 1993 xảy ra gì? | rozdělení Československa | vstup do EU; sametová revoluce | rozdělilo. | Ngày 1 tháng 1 năm 1993, Tiệp Khắc chia tách.
# table: Důležitá data
Rok | Událost
863 | příchod Cyrila a Metoděje
1348 | založení Univerzity Karlovy
1415 | upálení Jana Husa
1620 | bitva na Bílé hoře
1918 | vznik Československa (28. 10.)
1938 / 1939 | Mnichovská dohoda / okupace (15. 3.)
1945 | konec 2. světové války (8. 5.)
1948 | komunistický převrat (únor)
1968 | invaze vojsk Varšavské smlouvy (21. 8.)
1989 | sametová revoluce (17. 11.)
1993 | vznik České republiky (1. 1.)
# table: Prezidenti
Období | Prezident
1918–1935 | T. G. Masaryk
1935–1948 | Edvard Beneš
1989–1992 (ČSFR), 1993–2003 (ČR) | Václav Havel
# dialog: Na Václavském náměstí
Turista: Proč je tady tolik svíček? | Sao ở đây nhiều nến thế?
Průvodkyně: Tady je pamětní místo Jana Palacha a Jana Zajíce. | Đây là nơi tưởng niệm Jan Palach và Jan Zajíc.
Turista: A co se tu stalo v roce 1989? | Năm 1989 ở đây xảy ra gì?
Průvodkyně: Statisíce lidí tu demonstrovaly během sametové revoluce. | Hàng trăm nghìn người biểu tình ở đây trong Cách mạng Nhung.
# read: Karel IV.
Karel IV. byl český král a římský císař ze 14. století. V Praze založil v roce 1348 univerzitu, Nové Město a začal stavět Karlův most. Nechal postavit hrad Karlštejn, kde byly uloženy korunovační klenoty. Dodnes je považován za jednoho z nejvýznamnějších českých panovníků.
# readvi
Karel IV là vua Bohemia và hoàng đế La Mã thế kỷ 14. Năm 1348 ông lập đại học ở Praha, xây Tân Thành và khởi công cầu Karl. Ông cho xây lâu đài Karlštejn để cất giữ vương miện. Đến nay ông được coi là một trong những vị vua quan trọng nhất của Séc.
# rq
Ve kterém století vládl Karel IV.? | Karel IV trị vì thế kỷ nào? | ve 14. století | v 15. století; v 10. století | 14. století.
Co nechal postavit pro korunovační klenoty? | Xây gì để giữ vương miện? | Karlštejn | Pražský hrad; Vyšehrad | Karlštejn.
Co začal stavět v Praze? | Ông khởi công gì ở Praha? | Karlův most | Národní divadlo; Tančící dům | Karlův most.
`)

const kultura = adultLesson({
  id: 'czb1-r-kultura', cefr: 'B1', icon: '🎭', title: { cs: 'Reálie: osobnosti a umění', vi: 'Reálie: nhân vật nổi tiếng và nghệ thuật' },
  theory: [
    { cs: 'Hudba: Smetana (Má vlast, Prodaná nevěsta), Dvořák (Z Nového světa, Rusalka), Janáček', vi: 'Chủ đề 29–30: nhà soạn nhạc nổi tiếng.' },
    { cs: 'Literatura: Němcová (Babička), Hašek (Švejk), Čapek (R.U.R. – robot), Kafka, Seifert (Nobelova cena)', vi: 'Văn học: Jaroslav Seifert đoạt Nobel văn học 1984.' },
    { cs: 'Výtvarné umění a film: Mucha, Lada; Forman, Menzel, Svěrák (Oscar)', vi: 'Hội họa, điện ảnh: ba đạo diễn Séc đoạt Oscar.' },
    { cs: 'Věda a sport: Mendel (genetika), Heyrovský (Nobelova cena), Zátopek, Čáslavská, Jágr', vi: 'Khoa học, thể thao.' },
    { cs: 'Stavby: Pražský hrad, Karlův most, Národní divadlo („Národ sobě“), Karlštejn', vi: 'Công trình: Nhà hát Quốc gia xây bằng tiền quyên góp của dân – „Národ sobě“.' },
  ],
  phrases: [
    { cs: 'Slovo „robot“ pochází z díla Karla Čapka.', vi: 'Từ „robot“ xuất phát từ tác phẩm của Karel Čapek.' },
    { cs: 'Bedřich Smetana složil cyklus Má vlast.', vi: 'Bedřich Smetana sáng tác chùm giao hưởng Má vlast.' },
    { cs: 'Miloš Forman získal dva Oscary.', vi: 'Miloš Forman đoạt hai giải Oscar.' },
  ],
  remember: { cs: 'Smetana · Dvořák · Němcová · Čapek · Forman · Mucha', vi: RT },
  tip: 'Nghe bản „Vltava“ của Smetana và „Giao hưởng Thế giới mới“ của Dvořák – nhớ tên tác giả qua âm nhạc.',
}, `
# words
skladatel | nhà soạn nhạc
spisovatel | nhà văn
básník | nhà thơ
malíř | họa sĩ
režisér | đạo diễn
herec | diễn viên
sochař | nhà điêu khắc
vědec | nhà khoa học
sportovec | vận động viên
opera | opera
symfonie | giao hưởng
román | tiểu thuyết
pohádka | truyện cổ tích
divadlo | nhà hát
secese | phong cách Art Nouveau
Nobelova cena | giải Nobel
Oscar | giải Oscar
olympijský vítěz | nhà vô địch Olympic
památka | di tích
hrad | lâu đài (cổ, phòng thủ)
zámek | lâu đài (dinh thự)
dirigent | nhạc trưởng
architekt | kiến trúc sư
# easy
Kdo složil cyklus „Má vlast“ (Vltava)? | Ai sáng tác „Má vlast“? | Bedřich Smetana | Antonín Dvořák; Leoš Janáček | Smetana.
Kdo složil symfonii „Z Nového světa“? | Ai sáng tác „Từ Thế giới mới“? | Antonín Dvořák | Bedřich Smetana; Bohuslav Martinů | Dvořák.
Kdo napsal „Babičku“? | Ai viết „Babička“? | Božena Němcová | Karel Čapek; Alois Jirásek | Němcová.
Kdo napsal „Osudy dobrého vojáka Švejka“? | Ai viết „Người lính tốt Švejk“? | Jaroslav Hašek | Franz Kafka; Karel Čapek | Hašek.
Které slovo dal světu Karel Čapek? | Čapek cho thế giới từ nào? | robot | dolar; pistole | robot.
Který malíř je známý secesními plakáty? | Họa sĩ nổi tiếng với áp phích Art Nouveau? | Alfons Mucha | Josef Lada; Emil Filla | Mucha.
Který režisér získal Oscara za „Přelet nad kukaččím hnízdem“? | Ai đoạt Oscar với „Bay trên tổ chim cúc cu“? | Miloš Forman | Jiří Menzel; Jan Svěrák | Forman.
Jaký nápis je nad oponou Národního divadla? | Dòng chữ trên rèm Nhà hát Quốc gia? | Národ sobě | Pravda vítězí; Kde domov můj | Národ sobě.
Kde sídlí prezident – největší hradní komplex? | Quần thể lâu đài lớn nơi tổng thống làm việc? | Pražský hrad | Karlštejn; Hluboká | Pražský hrad.
Kdo je nazýván „učitel národů“? | Ai là „người thầy của các dân tộc“? | Jan Amos Komenský | Jan Hus; T. G. Masaryk | Komenský.
# medium
Kdo dostal Nobelovu cenu za literaturu (1984)? | Ai đoạt Nobel văn học 1984? | Jaroslav Seifert | Karel Čapek; Václav Havel | Seifert.
Kdo je zakladatel genetiky (pokusy s hrachem v Brně)? | Ai là cha đẻ di truyền học (thí nghiệm đậu Hà Lan ở Brno)? | Gregor Johann Mendel | Jan Evangelista Purkyně; Jaroslav Heyrovský | Mendel.
Kdo dostal Nobelovu cenu za chemii (polarografie)? | Ai đoạt Nobel hóa học (cực phổ)? | Jaroslav Heyrovský | Otto Wichterle; Gregor Mendel | Heyrovský (1959).
Kdo vynalezl měkké kontaktní čočky? | Ai phát minh kính áp tròng mềm? | Otto Wichterle | Jaroslav Heyrovský; Prokop Diviš | Wichterle.
Který český běžec vyhrál 3 zlaté medaile na olympiádě 1952? | Vận động viên chạy nào giành 3 HCV Olympic 1952? | Emil Zátopek | Jaromír Jágr; Roman Šebrle | Zátopek.
Která gymnastka je slavná olympijská vítězka? | Vận động viên thể dục dụng cụ vô địch Olympic nổi tiếng? | Věra Čáslavská | Martina Navrátilová; Kateřina Neumannová | Čáslavská.
Kdo složil operu „Rusalka“? | Ai sáng tác opera „Rusalka“? | Antonín Dvořák | Bedřich Smetana; Leoš Janáček | Dvořák.
Kdo složil operu „Prodaná nevěsta“? | Ai sáng tác „Cô dâu bị bán“? | Bedřich Smetana | Antonín Dvořák; Josef Suk | Smetana.
Kdo ilustroval Švejka a české Vánoce? | Ai vẽ minh họa Švejk và Giáng sinh Séc? | Josef Lada | Alfons Mucha; Josef Čapek | Lada.
Který spisovatel z Prahy psal německy („Proměna“)? | Nhà văn Praha nào viết tiếng Đức („Hóa thân“)? | Franz Kafka | Karel Čapek; Jan Neruda | Kafka.
# hard
Který film Jiřího Menzela získal Oscara? | Phim nào của Menzel đoạt Oscar? | Ostře sledované vlaky | Kolja; Amadeus | 1967.
Za jaký film získal Oscara Jan Svěrák? | Jan Svěrák đoạt Oscar với phim nào? | Kolja | Obecná škola; Vratné lahve | Kolja (1997).
Která stavba v Praze je v gotickém slohu? | Công trình nào ở Praha theo phong cách Gothic? | katedrála sv. Víta | Tančící dům; Národní muzeum | Gothic.
Kde je slavná vila v Brně (UNESCO), dílo architekta Miese van der Rohe? | Biệt thự nổi tiếng ở Brno của Mies van der Rohe? | vila Tugendhat | vila Müller; Bertramka | Tugendhat.
Který hokejista je legendou NHL? | Cầu thủ khúc côn cầu huyền thoại NHL? | Jaromír Jágr | Emil Zátopek; Tomáš Rosický | Jágr.
# listen
Bedřich Smetana složil cyklus symfonických básní Má vlast, jehož součástí je Vltava. | Co složil Smetana? | Smetana sáng tác gì? | Má vlast | Z Nového světa; Rusalka | Má vlast. | Bedřich Smetana sáng tác tổ khúc giao hưởng Má vlast (Tổ quốc tôi), trong đó có bản Vltava.
Slovo robot poprvé použil Karel Čapek ve hře R.U.R. | Kde se poprvé objevilo slovo robot? | Từ robot xuất hiện lần đầu ở đâu? | ve hře R.U.R. | v románu Babička; ve filmu Amadeus | R.U.R. | Từ „robot“ lần đầu được Karel Čapek dùng trong vở kịch R.U.R.
Národní divadlo bylo postaveno ze sbírek lidí, proto nápis Národ sobě. | Proč je tam nápis Národ sobě? | Vì sao có dòng chữ Národ sobě? | postavili ho lidé ze sbírek | postavil ho císař; je to reklama | sbírky = quyên góp. | Nhà hát Quốc gia được xây bằng tiền quyên góp của dân, nên có dòng chữ „Národ sobě“ (Dân tộc cho chính mình).
Alfons Mucha je známý plakáty pro herečku Sarah Bernhardt. | Čím je Mucha známý? | Mucha nổi tiếng vì gì? | plakáty | sochami; filmy | plakáty. | Alfons Mucha nổi tiếng với các áp phích cho nữ diễn viên Sarah Bernhardt.
Emil Zátopek vyhrál v Helsinkách tři zlaté olympijské medaile. | Kolik zlatých medailí? | Bao nhiêu HCV? | tři | dvě; pět | tři. | Emil Zátopek giành ba huy chương vàng Olympic ở Helsinki.
# table: Osobnosti
Obor | Osobnost | Dílo / úspěch
hudba | Bedřich Smetana | Má vlast, Prodaná nevěsta
hudba | Antonín Dvořák | Z Nového světa, Rusalka
literatura | Božena Němcová | Babička
literatura | Karel Čapek | R.U.R. (robot)
literatura | Jaroslav Seifert | Nobelova cena 1984
malířství | Alfons Mucha | secesní plakáty
film | Miloš Forman | Oscar (Přelet nad kukaččím hnízdem, Amadeus)
věda | Gregor Mendel | genetika
sport | Emil Zátopek | 3× zlato 1952
# table: Památky
Památka | Kde
Pražský hrad, katedrála sv. Víta | Praha
Karlův most | Praha
Karlštejn | Střední Čechy
Český Krumlov | Jižní Čechy
vila Tugendhat | Brno
# dialog: V Národním divadle
Lan: Co dnes hrají? | Hôm nay diễn gì?
Jana: Prodanou nevěstu od Smetany. | Vở „Cô dâu bị bán“ của Smetana.
Lan: Je to opera? | Đó là opera à?
Jana: Ano, komická opera. A podívej se nad oponu – „Národ sobě“. | Đúng, opera hài. Nhìn lên trên rèm – „Národ sobě“.
Lan: Co to znamená? | Nghĩa là gì?
Jana: Že divadlo postavili lidé ze sbírek, pro sebe. | Là nhà hát do dân quyên góp xây, cho chính mình.
# read: Karel Čapek
Karel Čapek (1890–1938) byl spisovatel, novinář a dramatik. Ve hře R.U.R. použil slovo „robot“, které vymyslel jeho bratr, malíř Josef Čapek. Psal také pohádky, cestopisy a romány. Byl přítelem prezidenta Masaryka a jeho rozhovory s ním vyšly jako kniha.
# readvi
Karel Čapek (1890–1938) là nhà văn, nhà báo và nhà viết kịch. Trong vở R.U.R. ông dùng từ „robot“, do anh trai – họa sĩ Josef Čapek – nghĩ ra. Ông còn viết truyện cổ tích, du ký và tiểu thuyết. Ông là bạn của Tổng thống Masaryk và các cuộc trò chuyện với Masaryk được in thành sách.
# rq
Kdo vymyslel slovo robot? | Ai nghĩ ra từ robot? | Josef Čapek | Karel Čapek sám; T. G. Masaryk | bratr Josef.
Čím byl Josef Čapek? | Josef Čapek làm nghề gì? | malíř | lékař; prezident | malíř.
S kým se Karel Čapek přátelil? | Karel Čapek là bạn của ai? | s T. G. Masarykem | s Karlem IV.; s Václavem Havlem | Masaryk.
`)

export const REALIE_LESSONS = [tradice, stat, pravo, ekonomika, zemepis, dejiny, kultura]
