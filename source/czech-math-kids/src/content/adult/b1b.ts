// B1 – bài bổ sung: bị động, động từ đi với giới từ, số đếm biến cách, lời nói gián tiếp,
// động từ chuyển động có tiền tố, y tế – an sinh xã hội, pháp luật – người tiêu dùng, nghề nghiệp – xin việc
import { adultLesson } from './engine'

const passive = adultLesson({
  id: 'czb1-passive', cefr: 'B1', icon: '🏗️', title: { cs: 'Trpný rod a příčestí', vi: 'Câu bị động và phân từ' },
  theory: [
    { cs: 'Obchod je otevřen / otevřený. Dopis byl odeslán.', vi: 'Bị động: být + phân từ bị động (-n/-t): otevřen, odeslán, zavřen, prodán. Hay gặp trên biển báo, văn bản chính thức.' },
    { cs: 'otevřít → otevřen · prodat → prodán · postavit → postaven · zaplatit → zaplacen', vi: 'Cách tạo từ động từ (thường hoàn thành): -án (-ána, -áno), -en (-ena, -eno), -t (umyt).' },
    { cs: 'Most byl postaven ve 14. století. Žádost bude vyřízena do 30 dnů.', vi: 'Quá khứ: byl + phân từ; tương lai: bude + phân từ.' },
    { cs: 'Tady se nekouří. Obchod se otvírá v osm.', vi: 'Bị động với „se“ (phổ biến trong nói): ở đây không hút thuốc; cửa hàng mở lúc 8 giờ.' },
    { cs: 'zakázáno, povoleno, vyprodáno, obsazeno, zavřeno', vi: 'Dạng giống trung trên biển báo: cấm, cho phép, hết vé, có người, đóng cửa.' },
  ],
  phrases: [
    { cs: 'Vaše žádost byla schválena.', vi: 'Đơn của bạn đã được chấp thuận.' },
    { cs: 'Salon je dnes z technických důvodů zavřen.', vi: 'Hôm nay tiệm đóng cửa vì lý do kỹ thuật.' },
    { cs: 'Faktura musí být zaplacena do 14 dnů.', vi: 'Hóa đơn phải được thanh toán trong 14 ngày.' },
    { cs: 'Tady se platí jen kartou.', vi: 'Ở đây chỉ trả bằng thẻ.' },
  ],
  remember: { cs: 'je / byl / bude + otevřen, prodán, zaplacen', vi: 'Biển báo: zakázáno, obsazeno, vyprodáno, zavřeno' },
  tip: 'Khi đọc thư từ cơ quan, gạch chân các phân từ (schválena, zamítnuta, zastaveno) – chúng cho biết kết quả hồ sơ.',
}, `
# words
otevřeno | đang mở cửa
zavřeno | đóng cửa
obsazeno | có người, đã kín chỗ
vyprodáno | hết vé, bán hết
zakázáno | bị cấm
povoleno | được phép
schválen | được chấp thuận
zamítnut | bị từ chối
doručen | đã được gửi tới
zaplacen | đã được thanh toán
postaven | được xây dựng
založen | được thành lập
vyroben | được sản xuất
přeložen | được dịch
opraven | được sửa chữa
odeslán | đã được gửi đi
přijat | được nhận, được tiếp nhận
zrušen | bị hủy
poškozen | bị hư hỏng
vyřízen | được giải quyết
uzavřeno | đã đóng, đã kết thúc
schváleno | đã được duyệt
# easy
Obchod je ___. 🟢 | Cửa hàng ___. | otevřený | zavřený; vyprodaný | otevřený = mở.
Na dveřích toalety: ___ | Trên cửa nhà vệ sinh: có người | Obsazeno | Vyprodáno; Povoleno | obsazeno.
Lístky na koncert už nejsou: ___ | Hết vé: ___ | Vyprodáno | Obsazeno; Otevřeno | vyprodáno.
„Kouření zakázáno“ znamená… | Câu này nghĩa là… | cấm hút thuốc | được hút thuốc; khu hút thuốc | zakázáno = cấm.
Žádost byla ___. Dostal jsem pobyt. | Đơn ___. Tôi được cư trú. | schválena | zamítnuta; zrušena | schválena = chấp thuận.
Žádost byla ___. Musím se odvolat. | Đơn ___. Tôi phải kháng nghị. | zamítnuta | schválena; zaplacena | zamítnuta = bị từ chối.
Faktura je ___. Peníze přišly. | Hóa đơn ___. Tiền đã về. | zaplacena | zrušena; poškozena | zaplacena.
Let byl ___ kvůli bouři. | Chuyến bay ___ vì bão. | zrušen | zaplacen; postaven | zrušen = hủy.
Auto je ___, můžete si ho vyzvednout. | Xe ___, anh có thể lấy xe. | opravené | rozbité; zakázané | opraveno = đã sửa.
Balík byl ___ včera. | Bưu kiện ___ hôm qua. | doručen | vyroben; zamítnut | doručen = đã giao.
# medium
Karlův most byl ___ ve 14. století. (postavit) | Cầu Karl ___ vào thế kỷ 14. | postaven | postavil; postavený je | byl + postaven.
Univerzita byla ___ v roce 1348. (založit) | Đại học ___ năm 1348. | založena | založen; založila | univerzita – cái → -a.
Dopis bude ___ zítra. (odeslat) | Thư ___ ngày mai. | odeslán | odeslal; odešle | bude + odeslán.
Ta auta jsou ___ v Česku. (vyrobit) | Những xe đó ___ ở Séc. | vyrobena | vyroben; vyrobil | số nhiều trung → -a.
Kniha byla ___ do vietnamštiny. (přeložit) | Sách ___ sang tiếng Việt. | přeložena | přeložil; přeložen | kniha – cái.
Tady ___ nekouří. | Ở đây không hút thuốc. | se | si; je | bị động với se.
Obchod ___ otvírá v osm. | Cửa hàng mở lúc 8. | se | je; si | otvírat se.
Byt byl ___ vodou. (poškodit) | Căn hộ bị nước làm hư. | poškozen | poškodil; poškozený je | byl + poškozen.
Váš požadavek byl ___. (vyřídit) | Yêu cầu của bạn đã ___. | vyřízen | vyřídil; vyřizuje | vyřízen.
Byl jsem ___ na vysokou školu. (přijmout) | Tôi ___ vào đại học. | přijat | přijal; přijatý jsem byl | přijat = được nhận.
# hard
Vyberte správně. | Chọn đúng. | Řízení bylo zastaveno. | Řízení byl zastaven.; Řízení bylo zastavila. | řízení – trung → bylo zastaveno.
Vyberte správně. | Chọn đúng. | Smlouvy musí být podepsány oběma stranami. | Smlouvy musí být podepsané oběma strany.; Smlouvy musí být podepsal oběma. | podepsány (số nhiều).
„Rozhodnutí nabylo právní moci.“ znamená… | Câu này nghĩa là… | quyết định đã có hiệu lực pháp lý | quyết định bị hủy; quyết định đang xem xét | nabýt právní moci.
„Zboží bylo poškozeno při přepravě.“ Co uděláte? | Bạn làm gì? | khiếu nại, báo cho người bán | trả thêm tiền; không làm gì | poškozeno = hư hỏng.
„Přístup povolen pouze zaměstnancům.“ znamená… | Câu này nghĩa là… | chỉ nhân viên được vào | ai cũng được vào; nhân viên bị cấm vào | povolen pouze.
„Parkoviště je zpoplatněno.“ znamená… | Câu này nghĩa là… | bãi đỗ xe phải trả phí | đỗ miễn phí; bãi đã đầy | zpoplatněno = có thu phí.
# listen
Vaše žádost o trvalý pobyt byla schválena. Kartu si vyzvedněte za dva týdny. | Jak dopadla žádost? | Kết quả hồ sơ? | byla schválena | byla zamítnuta; nebyla podána | schválena. | Đơn xin thường trú của anh đã được duyệt. Hai tuần nữa đến lấy thẻ.
Obchod bude z důvodu inventury v pondělí zavřen. | Proč bude obchod zavřen? | Tại sao đóng cửa? | kvůli inventuře | kvůli svátku; kvůli nemoci | inventura = kiểm kê. | Thứ Hai cửa hàng đóng cửa để kiểm kê.
Let do Prahy byl zrušen, cestující budou převezeni autobusem. | Jak se cestující dostanou do Prahy? | Hành khách đi Praha bằng gì? | autobusem | vlakem; jiným letadlem | převezeni autobusem. | Chuyến bay đi Praha bị hủy, hành khách sẽ được đưa đi bằng xe buýt.
Kostel byl postaven ve čtrnáctém století. | Kdy byl kostel postaven? | Nhà thờ xây khi nào? | ve 14. století | ve 4. století; v 19. století | čtrnáctém. | Nhà thờ được xây vào thế kỷ mười bốn.
Na tomhle parkovišti se platí od osmi do osmnácti. | Kdy se platí? | Trả phí khi nào? | 8–18 hodin | celý den; jen v noci | od osmi do osmnácti. | Bãi đỗ xe này thu phí từ tám giờ đến mười tám giờ.
# table: Příčestí trpné
Infinitiv | muž | žena | střední / mn. č.
otevřít | otevřen | otevřena | otevřeno
prodat | prodán | prodána | prodáno
postavit | postaven | postavena | postaveno
zaplatit | zaplacen | zaplacena | zaplaceno
přijmout | přijat | přijata | přijato
zamítnout | zamítnut | zamítnuta | zamítnuto
# table: Trpný rod v čase
Čas | Příklad
přítomnost | Obchod je otevřen.
minulost | Most byl postaven v roce 1357.
budoucnost | Žádost bude vyřízena do 30 dnů.
se-pasivum | Tady se mluví česky. Obchod se zavírá v šest.
# dialog: Na reklamačním oddělení
Zákaznice: Dobrý den, přišla jsem se zeptat na reklamaci. Číslo 7781. | Chào anh, tôi đến hỏi về khiếu nại số 7781.
Technik: Moment… Ano, telefon byl opraven, byl vyměněn displej. | Chờ chút… Vâng, điện thoại đã sửa xong, đã thay màn hình.
Zákaznice: Musím něco platit? | Tôi có phải trả gì không?
Technik: Ne, oprava byla provedena v rámci záruky. | Không, sửa trong thời gian bảo hành.
Zákaznice: Výborně, děkuju. | Tuyệt, cảm ơn.
# read: Z historie města
Město Český Krumlov bylo založeno ve 13. století. Zámek byl mnohokrát přestavěn, dnes je druhým největším zámkem v Česku. V roce 1992 bylo historické centrum zapsáno na seznam UNESCO. Každý rok je město navštíveno statisíci turistů.
# readvi
Thành phố Český Krumlov được thành lập vào thế kỷ 13. Lâu đài được xây lại nhiều lần, ngày nay là lâu đài lớn thứ hai ở Séc. Năm 1992 khu trung tâm lịch sử được ghi vào danh sách UNESCO. Mỗi năm thành phố đón hàng trăm nghìn du khách.
# rq
Kdy bylo město založeno? | Thành phố được lập khi nào? | ve 13. století | v roce 1992; v 19. století | ve 13. století.
Kdy bylo centrum zapsáno do UNESCO? | Năm nào vào UNESCO? | 1992 | 1993; 2002 | v roce 1992.
Jaký je zámek? | Lâu đài thế nào? | druhý největší v Česku | nejmenší v Česku; nový | druhým největším.
`)

const verbsPrep = adultLesson({
  id: 'czb1-verbsprep', cefr: 'B1', icon: '🔀', title: { cs: 'Slovesa s předložkami a se/si', vi: 'Động từ đi với giới từ, se/si' },
  theory: [
    { cs: 'čekat na + 4 · myslet na + 4 · těšit se na + 4', vi: 'Nhóm „na + cách 4“: đợi, nghĩ đến, mong chờ.' },
    { cs: 'starat se o + 4 · zajímat se o + 4 · požádat o + 4', vi: 'Nhóm „o + cách 4“: chăm lo, quan tâm, xin.' },
    { cs: 'mluvit o + 6 · přemýšlet o + 6 · rozhodnout o + 6', vi: 'Nhóm „o + cách 6“: nói về, suy nghĩ về, quyết định về.' },
    { cs: 'bát se + 2 · zúčastnit se + 2 · všimnout si + 2', vi: 'Cách 2 không giới từ: sợ, tham gia, để ý.' },
    { cs: 'souhlasit s + 7 · seznámit se s + 7 · rozejít se s + 7', vi: 'Nhóm „s + cách 7“: đồng ý với, làm quen với, chia tay với.' },
    { cs: 'vzpomenout si na · stěžovat si na · zvyknout si na', vi: 'Một số động từ đi với „si“: nhớ ra, phàn nàn về, quen với.' },
  ],
  phrases: [
    { cs: 'Těším se na léto.', vi: 'Tôi mong mùa hè.' },
    { cs: 'Zajímám se o českou historii.', vi: 'Tôi quan tâm lịch sử Séc.' },
    { cs: 'Na život v Česku jsem si rychle zvykl.', vi: 'Tôi nhanh chóng quen với cuộc sống ở Séc.' },
    { cs: 'Chci si stěžovat na hluk ze sousedního bytu.', vi: 'Tôi muốn phàn nàn về tiếng ồn từ căn hộ bên cạnh.' },
  ],
  remember: { cs: 'čekat na · starat se o · mluvit o · bát se · souhlasit s', vi: 'Học động từ cùng giới từ và cách – như một cụm từ.' },
  tip: 'Làm thẻ học: một mặt „těšit se ___“, mặt kia „na + 4. pád: na léto“. 10 phút mỗi ngày.',
}, `
# words
těšit se na | mong chờ
zajímat se o | quan tâm đến
starat se o | chăm lo cho
požádat o | xin, đề nghị
myslet na | nghĩ đến
přemýšlet o | suy nghĩ về
bát se | sợ
zúčastnit se | tham gia
všimnout si | để ý thấy
souhlasit s | đồng ý với
seznámit se s | làm quen với
zvyknout si na | quen với
stěžovat si na | phàn nàn về
vzpomenout si na | nhớ ra
spoléhat na | trông cậy vào
záviset na | phụ thuộc vào
rozhodnout se | quyết định
pochybovat o | nghi ngờ về
postarat se o | lo liệu
hádat se s | cãi nhau với
odpovídat na | trả lời (câu hỏi)
zeptat se na | hỏi về
# easy
Těším se ___ prázdniny. | Tôi mong kỳ nghỉ. | na | o; s | těšit se na.
Starám se ___ děti. | Tôi chăm con. | o | na; s | starat se o.
Souhlasím ___ vámi. | Tôi đồng ý với anh/chị. | s | na; o | souhlasit s.
Mluvíme ___ práci. | Chúng tôi nói về công việc. | o | na; s | mluvit o.
Čekám ___ autobus. | Tôi đợi xe buýt. | na | o; s | čekat na.
Bojím se ___. (pes) | Tôi sợ chó. | psa | pes; psovi | bát se + 2.
Zajímám se ___ politiku. | Tôi quan tâm chính trị. | o | na; v | zajímat se o.
Požádal jsem ___ prodloužení. | Tôi đã xin gia hạn. | o | na; za | požádat o.
Seznámil jsem se ___ sousedem. | Tôi làm quen với hàng xóm. | se | na; o | seznámit se s(e).
Na nové místo jsem si rychle ___. | Tôi nhanh quen với nơi mới. | zvykl | stěžoval; bál | zvyknout si.
# medium
Myslím ___ tebe. | Anh nghĩ đến em. | na | o; s | myslet na (nhớ đến).
Přemýšlím ___ nové práci. | Tôi suy nghĩ về công việc mới. | o | na; s | přemýšlet o + 6.
Zúčastnil jsem se ___. (kurz) | Tôi đã tham gia khóa học. | kurzu | kurz; kurzem | zúčastnit se + 2.
Všimla jsem si ___ chyby. (ta) | Tôi để ý thấy lỗi đó. | té | ta; tu | všimnout si + 2.
Stěžuju si ___ hluk. | Tôi phàn nàn về tiếng ồn. | na | o; s | stěžovat si na.
Nemůžu si vzpomenout ___ jeho jméno. | Tôi không nhớ ra tên anh ấy. | na | o; s | vzpomenout si na.
Všechno záleží ___ počasí. | Mọi thứ phụ thuộc thời tiết. | na | o; s | záležet na + 6.
Postarám se ___ to. | Tôi sẽ lo việc đó. | o | na; s | postarat se o.
Pochybuju ___ tom. | Tôi nghi ngờ điều đó. | o | na; s | pochybovat o + 6.
Rozhodl jsem ___ zůstat. | Tôi quyết định ở lại. | se | si; na | rozhodnout se.
# hard
Vyberte správně. | Chọn đúng. | Těším se na vaši odpověď. | Těším se o vaši odpověď.; Těším na vaši odpověď se. | těšit se na + 4.
Vyberte správně. | Chọn đúng. | Zajímám se o studium medicíny. | Zajímám se na studium medicíny.; Zajímám o studium medicíny se. | zajímat se o.
Vyberte správně. | Chọn đúng. | Musím se postarat o nemocnou mámu. | Musím se postarat na nemocnou mámu.; Musím postarat se o nemocná máma. | postarat se o + 4.
Doplňte: Rozešla se ___ přítelem. | Cô ấy chia tay bạn trai. | s | o; na | rozejít se s.
Doplňte: Můžete se spolehnout ___ mě. | Anh/chị có thể trông cậy vào tôi. | na | o; s | spolehnout se na.
Doplňte: Hádají se ___ peníze. | Họ cãi nhau vì tiền. | o | na; s | hádat se o (co).
# listen
Moc se těším na Vánoce, přijede celá rodina. | Na co se těší? | Mong điều gì? | na Vánoce | na dovolenou; na léto | těším se na Vánoce. | Tôi rất mong đến Giáng sinh, cả nhà sẽ về.
Babička se stará o naše děti, když jsme v práci. | Kdo se stará o děti? | Ai trông các con? | babička | sousedka; školka | babička se stará. | Bà trông các con khi chúng tôi đi làm.
Sousedé si stěžovali na hluk z našeho bytu. | Na co si stěžovali? | Phàn nàn về gì? | na hluk | na psa; na odpad | na hluk. | Hàng xóm phàn nàn về tiếng ồn từ căn hộ của chúng tôi.
Zúčastnil jsem se kurzu podnikání na úřadu práce. | Čeho se zúčastnil? | Tham gia gì? | kurzu podnikání | kurzu vaření; schůze | kurzu podnikání. | Tôi đã tham gia khóa học kinh doanh ở phòng lao động.
Souhlasím s vámi, ale musím o tom ještě přemýšlet. | Co ještě musí udělat? | Còn phải làm gì? | přemýšlet o tom | podepsat to; zaplatit | přemýšlet. | Tôi đồng ý với anh, nhưng tôi phải suy nghĩ thêm.
# table: Slovesa s pádem
Sloveso + předložka | Pád | Příklad
čekat na, těšit se na, myslet na | 4. | Čekám na tebe.
starat se o, zajímat se o, požádat o | 4. | Starám se o dítě.
mluvit o, přemýšlet o, pochybovat o | 6. | Mluvíme o práci.
bát se, zúčastnit se, všimnout si | 2. | Bojím se zkoušky.
souhlasit s, seznámit se s | 7. | Souhlasím s vámi.
věřit, pomáhat, rozumět | 3. | Rozumím vám.
# table: se × si
se (sebe) | si (sobě)
mýt se, učit se, těšit se | koupit si, vzít si, dát si
bát se, smát se, zeptat se | zvyknout si, stěžovat si, vzpomenout si
# dialog: Nový soused
Soused: Dobrý den, já jsem nový soused, Martin. | Chào chị, tôi là hàng xóm mới, Martin.
Huong: Těší mě. Já jsem Huong. Už jste si zvykl? | Rất vui. Tôi là Hương. Anh quen chưa?
Soused: Pomalu. Zajímám se o to, kde je tady dobrá školka. | Dần dần. Tôi muốn biết ở đây trường mẫu giáo nào tốt.
Huong: Naše děti chodí do školky na Rybní, jsme s ní spokojení. | Con tôi học mẫu giáo phố Rybní, chúng tôi hài lòng.
Soused: Děkuju. Můžu se na vás obrátit, když budu něco potřebovat? | Cảm ơn. Khi cần gì tôi hỏi chị được không?
Huong: Samozřejmě. | Tất nhiên.
# read: Stížnost na hluk
Vážená správo domu, chtěla bych si stěžovat na hluk z bytu č. 12. Sousedé každý víkend pořádají večírky do tří do rána. Několikrát jsem s nimi mluvila, ale nic se nezměnilo. Prosím vás, abyste se o tuto záležitost postarali. S pozdravem Ha Nguyenová, byt č. 10
# readvi
Kính gửi ban quản lý tòa nhà, tôi muốn phàn nàn về tiếng ồn từ căn hộ số 12. Hàng xóm cuối tuần nào cũng mở tiệc đến 3 giờ sáng. Tôi đã nói chuyện với họ vài lần nhưng không có gì thay đổi. Đề nghị ban quản lý giải quyết việc này. Trân trọng, Hà Nguyễn, căn hộ số 10.
# rq
Na co si stěžuje? | Phàn nàn về gì? | na hluk z večírků | na psa; na odpad na chodbě | hluk.
Kdy jsou večírky? | Tiệc khi nào? | každý víkend | každý den; jednou za rok | každý víkend.
Co už udělala? | Bà ấy đã làm gì? | několikrát mluvila se sousedy | zavolala policii; odstěhovala se | mluvila s nimi.
`)

const numerals = adultLesson({
  id: 'czb1-numerals', cefr: 'B1', icon: '📊', title: { cs: 'Číslovky v pádech, procenta, peníze', vi: 'Số đếm biến cách, phần trăm, tiền bạc' },
  theory: [
    { cs: 'se dvěma dětmi · od pěti do šesti · ve třech hodinách', vi: 'Số đếm cũng đổi cách: 2 → dvou/dvěma; 3 → tří/třem/třemi; 4 → čtyř/čtyřem/čtyřmi; 5+ → pěti.' },
    { cs: 'jeden/jedna/jedno · dva/dvě', vi: '1 và 2 đổi theo giống: jeden muž, jedna žena, jedno dítě; dva muži, dvě ženy, dvě děti.' },
    { cs: 'deset procent · dvacet pět procent · polovina, čtvrtina', vi: 'Phần trăm: procento (1), procenta (2–4), procent (5+). Một nửa, một phần tư.' },
    { cs: 'dvakrát, třikrát · dvojnásobek', vi: 'Số lần: lần, 2 lần, gấp đôi.' },
    { cs: 'úrok, splátka, hypotéka, půjčka', vi: 'Lãi suất, kỳ trả góp, vay mua nhà, khoản vay.' },
  ],
  phrases: [
    { cs: 'Bydlím s manželem a se dvěma dětmi.', vi: 'Tôi sống với chồng và hai con.' },
    { cs: 'Ordinace je otevřená od osmi do dvanácti.', vi: 'Phòng khám mở từ 8 đến 12 giờ.' },
    { cs: 'Cena se zvýšila o deset procent.', vi: 'Giá tăng 10 %.' },
    { cs: 'Hypotéku splácím dvacet let.', vi: 'Tôi trả góp khoản vay nhà 20 năm.' },
  ],
  remember: { cs: 's dvěma · od pěti · ve třech · o deset procent', vi: '1 procento · 2–4 procenta · 5+ procent' },
  tip: 'Đọc các con số trong thư ngân hàng, hóa đơn điện bằng tiếng Séc, nói to cả câu: „Záloha se zvýšila o 300 korun.“',
}, `
# words
procento | phần trăm
polovina | một nửa
třetina | một phần ba
čtvrtina | một phần tư
dvakrát | hai lần
dvojnásobek | gấp đôi
zvýšit o | tăng thêm
snížit o | giảm đi
úrok | lãi suất
splátka | kỳ trả góp
hypotéka | vay mua nhà
půjčka | khoản vay
dluh | nợ
úspory | tiền tiết kiệm
rozpočet | ngân sách
průměr | trung bình
celkem | tổng cộng
zhruba | khoảng chừng
ročně | hằng năm
měsíčně | hằng tháng
výše | mức, số tiền
splatnost | hạn thanh toán
# easy
50 % = ___ | 50 % = ___ | polovina | čtvrtina; třetina | polovina.
25 % = ___ | 25 % = ___ | čtvrtina | polovina; třetina | čtvrtina.
Dvakrát víc = ___ | Gấp đôi = ___ | dvojnásobek | polovina; průměr | dvojnásobek.
10 ___ | 10 phần trăm | procent | procenta; procento | 5+ → procent.
3 ___ | 3 phần trăm | procenta | procent; procento | 2–4 → procenta.
Peníze, které si půjčím od banky = ___ | Tiền vay ngân hàng = ___ | půjčka | úspory; úrok | půjčka.
Peníze, které mám odložené = ___ | Tiền để dành = ___ | úspory | dluh; splátka | úspory.
Půjčka na byt = ___ | Vay mua nhà = ___ | hypotéka | splátka; záloha | hypotéka.
Každý měsíc = ___ | Mỗi tháng = ___ | měsíčně | ročně; denně | měsíčně.
Každý rok = ___ | Mỗi năm = ___ | ročně | měsíčně; týdně | ročně.
# medium
Bydlím se ___ dětmi. (2) | Tôi sống với hai con. | dvěma | dva; dvou | s + 7: dvěma.
Pracuju od ___ do pěti. (8) | Tôi làm từ 8 đến 5 giờ. | osmi | osm; osmou | od + 2: osmi.
Byl jsem tam se ___ kamarády. (3) | Tôi ở đó với ba người bạn. | třemi | tři; třech | s + 7: třemi.
Cena se zvýšila ___ 20 %. | Giá tăng 20 %. | o | na; z | zvýšit o.
Cena se zvýšila ze 100 ___ 120 Kč. | Giá tăng từ 100 lên 120 Kč. | na | o; do | z … na ….
Mám ___ dceru a ___ syny. (1, 2) | Tôi có một con gái và hai con trai. | jednu … dva | jedna … dvě; jeden … dvě | jednu dceru, dva syny.
Mám ___ děti. (2) | Tôi có hai con. | dvě | dva; dvou | děti → dvě.
Úrok je 5 % ___. | Lãi suất 5 % một năm. | ročně | měsíčně; celkem | p. a. = ročně.
Celkem jsme zaplatili ___ 3 000 Kč. | Tổng cộng trả khoảng 3 000 Kč. | zhruba | celkem; dvakrát | zhruba = khoảng.
Jsme na to ve ___. (2) | Chúng tôi làm việc này hai người. | dvou | dva; dvěma | ve dvou = hai người.
# hard
Vyberte správně. | Chọn đúng. | Přijdu mezi třetí a čtvrtou hodinou. | Přijdu mezi tři a čtyři hodiny.; Přijdu mezi třetí a čtvrtá hodina. | mezi + 7.
Vyberte správně. | Chọn đúng. | Nájem se zvýšil o pět set korun. | Nájem se zvýšil na pět set korun víc.; Nájem se zvýšil o pět sto korun. | o + số tiền.
Mzda 30 000 Kč, zvýšení o 10 %. Nová mzda? | Lương 30 000, tăng 10 %. Lương mới? | 33 000 Kč | 31 000 Kč; 40 000 Kč | 30 000 × 1,1.
Bunda za 2 000 Kč, sleva 25 %. Cena? | Áo 2 000 Kč, giảm 25 %. Giá? | 1 500 Kč | 1 750 Kč; 500 Kč | 2 000 − 500.
„RPSN“ u půjčky ukazuje… | „RPSN“ của khoản vay cho biết… | tổng chi phí vay hằng năm (%) | số kỳ trả; tên ngân hàng | RPSN = roční procentní sazba nákladů.
„Splátka je 8 000 Kč měsíčně po dobu 20 let.“ Kolik splátek? | Bao nhiêu kỳ trả? | 240 | 20; 120 | 20 × 12.
# listen
Bydlíme ve čtyřech, s manželem a se dvěma dětmi. | Kolik je jich v bytě? | Nhà có mấy người? | čtyři | dva; tři | ve čtyřech. | Nhà tôi có bốn người: tôi, chồng và hai con.
Od ledna se záloha na elektřinu zvyšuje o tři sta korun. | O kolik se zvyšuje záloha? | Tạm ứng điện tăng bao nhiêu? | o 300 Kč | na 300 Kč; o 3 000 Kč | o tři sta. | Từ tháng Một tiền ứng trước tiền điện tăng thêm ba trăm korun.
Úrok u hypotéky je čtyři celé pět procenta ročně. | Jaký je úrok? | Lãi suất bao nhiêu? | 4,5 % ročně | 4,5 % měsíčně; 45 % ročně | čtyři celé pět. | Lãi suất vay mua nhà là bốn phẩy năm phần trăm một năm.
Ordinace je otevřená od sedmi do půl dvanácté. | Do kdy je ordinace otevřená? | Mở đến mấy giờ? | do 11:30 | do 12:30; do 11:00 | do půl dvanácté. | Phòng khám mở cửa từ bảy giờ đến mười một giờ rưỡi.
Polovina zaměstnanců pracuje z domova. | Kolik zaměstnanců pracuje z domova? | Bao nhiêu nhân viên làm ở nhà? | polovina | čtvrtina; všichni | polovina = 50 %. | Một nửa số nhân viên làm việc tại nhà.
# table: Číslovky v pádech
Pád | 2 | 3 | 4 | 5
1. | dva / dvě | tři | čtyři | pět
2. (od, do, bez) | dvou | tří | čtyř | pěti
3. (k) | dvěma | třem | čtyřem | pěti
6. (v, o) | dvou | třech | čtyřech | pěti
7. (s, mezi) | dvěma | třemi | čtyřmi | pěti
# table: Procenta
Číslo | Tvar
1 % | jedno procento
2–4 % | dvě, tři, čtyři procenta
5 % a víc | pět, deset, dvacet procent
1,5 % | jedna celá pět procenta
# dialog: V bance – hypotéka
Poradkyně: Kolik si chcete půjčit? | Anh muốn vay bao nhiêu?
Thanh: Tři miliony na dvacet let. | Ba triệu, trong 20 năm.
Poradkyně: Úrok je teď 4,6 procenta. Splátka by byla zhruba devatenáct tisíc měsíčně. | Lãi suất hiện 4,6 %. Mỗi tháng trả khoảng 19 nghìn.
Thanh: A kolik musím mít vlastních peněz? | Tôi phải có bao nhiêu tiền tự có?
Poradkyně: Nejméně deset až dvacet procent z ceny bytu. | Ít nhất 10–20 % giá căn hộ.
# read: Rodinný rozpočet
Naše rodina má měsíčně příjmy zhruba 70 000 Kč. Polovinu zaplatíme za bydlení a energie. Asi čtvrtina jde na jídlo. Deset procent si každý měsíc odkládáme na úspory. Zbytek utratíme za oblečení, dopravu a volný čas dětí.
# readvi
Gia đình chúng tôi thu nhập khoảng 70 000 Kč/tháng. Một nửa trả nhà ở và năng lượng. Khoảng một phần tư cho ăn uống. Mỗi tháng để dành 10 %. Phần còn lại tiêu cho quần áo, đi lại và các hoạt động của con.
# rq
Kolik platí za bydlení? | Trả bao nhiêu cho nhà ở? | zhruba 35 000 Kč | 17 500 Kč; 7 000 Kč | polovina z 70 000.
Kolik procent šetří? | Tiết kiệm bao nhiêu %? | 10 % | 25 %; 50 % | deset procent.
Kolik jde na jídlo? | Ăn uống khoảng bao nhiêu? | asi čtvrtina | polovina; deset procent | čtvrtina.
`)

const speech = adultLesson({
  id: 'czb1-speech', cefr: 'B1', icon: '🗨️', title: { cs: 'Nepřímá řeč a otázky v souvětí', vi: 'Lời nói gián tiếp, câu hỏi gián tiếp' },
  theory: [
    { cs: 'Řekl: „Přijdu zítra.“ → Řekl, že přijde zítra.', vi: 'Kể lại lời người khác: dùng „že“, đổi ngôi. Thì giữ nguyên như câu gốc (khác tiếng Anh).' },
    { cs: 'Ptal se: „Máte čas?“ → Ptal se, jestli (zda) mám čas.', vi: 'Câu hỏi có/không → „jestli“ hoặc „zda“ (trang trọng).' },
    { cs: 'Ptal se: „Kde bydlíte?“ → Ptal se, kde bydlím.', vi: 'Câu hỏi có từ để hỏi → giữ từ để hỏi.' },
    { cs: 'Řekla: „Zavolejte mi.“ → Řekla, ať jí zavolám / abych jí zavolal.', vi: 'Mệnh lệnh → „ať“ hoặc „aby“.' },
    { cs: 'Nevím, kdy přijde. Zeptejte se, kolik to stojí.', vi: 'Câu hỏi lồng trong câu khác: không đảo trật tự, có dấu phẩy.' },
  ],
  phrases: [
    { cs: 'Paní doktorka říkala, že mám brát léky ještě týden.', vi: 'Bác sĩ nói tôi còn phải uống thuốc thêm một tuần.' },
    { cs: 'Úředník se ptal, jestli mám pojištění.', vi: 'Nhân viên hỏi tôi có bảo hiểm không.' },
    { cs: 'Můžete mi říct, kde je podatelna?', vi: 'Anh/chị cho tôi biết phòng nhận hồ sơ ở đâu?' },
    { cs: 'Šéf řekl, ať přijdu zítra dřív.', vi: 'Sếp bảo tôi mai đến sớm hơn.' },
  ],
  remember: { cs: '…, že … · …, jestli … · …, ať / aby …', vi: 'Thì không đổi; ngôi đổi theo người kể.' },
  tip: 'Phần nghe của bài thi thường hỏi „Co řekl…?“. Tập kể lại tin nhắn thoại hay cuộc gọi bằng „řekl, že…“.',
}, `
# words
říct | nói (một lần)
říkat | nói (nhiều lần)
ptát se | hỏi
zeptat se | hỏi (một lần)
odpovědět | trả lời
vysvětlit | giải thích
oznámit | thông báo
slíbit | hứa
tvrdit | khẳng định
upozornit | lưu ý, cảnh báo
požádat | đề nghị, nhờ
vzkaz | lời nhắn
zpráva | tin, tin nhắn
že | rằng
jestli | liệu
zda | liệu (trang trọng)
ať | hãy (truyền lệnh)
prý | nghe nói
údajně | được cho là
podle něj | theo anh ấy
mluvčí | người phát ngôn
tvrzení | lời khẳng định
# easy
Řekl: „Jsem nemocný.“ → Řekl, ___ je nemocný. | Anh ấy nói rằng anh ấy ốm. | že | jestli; ať | že.
Ptala se: „Máš čas?“ → Ptala se, ___ mám čas. | Cô ấy hỏi tôi có thời gian không. | jestli | že; ať | jestli.
Ptal se: „Kde bydlíš?“ → Ptal se, ___ bydlím. | Anh ấy hỏi tôi sống ở đâu. | kde | že; jestli | giữ „kde“.
Řekla: „Zavolej mi.“ → Řekla, ___ jí zavolám. | Cô ấy bảo tôi gọi cho cô ấy. | ať | že; jestli | mệnh lệnh → ať.
Nevím, ___ přijde. (kdy) | Tôi không biết khi nào anh ấy đến. | kdy | že; ať | kdy.
„Prý bude pršet.“ znamená… | Câu này nghĩa là… | nghe nói trời sẽ mưa | chắc chắn mưa; trời đang mưa | prý = nghe nói.
„Vzkaz“ je… | „Vzkaz“ là… | lời nhắn | thư bảo đảm; hợp đồng | vzkaz.
„Slíbil, že přijde.“ znamená… | Câu này nghĩa là… | anh ấy hứa sẽ đến | anh ấy đã đến; anh ấy không đến | slíbit = hứa.
Úředník ___, že chybí jeden doklad. | Nhân viên lưu ý rằng thiếu một giấy tờ. | upozornil | slíbil; zeptal se | upozornit.
Můžete mi ___, kde je pošta? | Anh/chị cho tôi biết bưu điện ở đâu? | říct | ptát; zeptat | říct.
# medium
Lékař řekl: „Musíte odpočívat.“ → Lékař řekl, že ___ odpočívat. | Bác sĩ nói rằng tôi phải nghỉ. | musím | musíte; musel | đổi ngôi: musím.
Ptal se: „Budete platit kartou?“ → Ptal se, jestli ___ platit kartou. | Anh ấy hỏi tôi có trả bằng thẻ không. | budu | budete; bude | đổi ngôi.
Šéf řekl: „Přijďte v osm.“ → Šéf řekl, ať ___ v osm. | Sếp bảo tôi đến lúc 8 giờ. | přijdu | přijďte; přijdete | ať + přijdu.
Ptala se: „Kolik to stojí?“ → Ptala se, ___ to stojí. | Cô ấy hỏi giá bao nhiêu. | kolik | jestli; že | giữ „kolik“.
Zeptejte se, ___ úřad otevírá. (v kolik) | Hãy hỏi cơ quan mở cửa lúc mấy giờ. | v kolik | že; jestli v | v kolik.
Řekl mi, že ___ už zaplatil. (on) | Anh ấy nói với tôi rằng anh ấy đã trả. | to | ho; mu | to.
Nevím, ___ to stihnu. | Tôi không biết liệu có kịp không. | jestli | že; ať | jestli.
Úřednice se ptala, ___ jsem ženatý. (trang trọng) | Nhân viên hỏi tôi đã có vợ chưa. | zda | že; ať | zda = jestli.
„Údajně byl na místě nehody.“ znamená… | Câu này nghĩa là… | được cho là anh ta có mặt tại tai nạn | chắc chắn có mặt; không có mặt | údajně = được cho là.
Paní učitelka vzkazuje, ___ syn přinese podpis. | Cô giáo nhắn con mang chữ ký đến. | ať | že by; jestli | vzkazovat, ať + tương lai/hiện tại.
# hard
Vyberte správně. | Chọn đúng. | Ptal se mě, kdy přijdu. | Ptal se mě, kdy přijdu já?; Ptal se mě, že kdy přijdu. | Không đảo, không „že“.
Vyberte správně. | Chọn đúng. | Řekla, že je unavená. | Řekla, že byla unavená teď.; Řekla, jestli je unavená. | Thì giữ nguyên.
Přímá řeč: Petr: „Zítra nemůžu.“ Nepřímá: | Câu gián tiếp đúng: | Petr řekl, že zítra nemůže. | Petr řekl, že zítra nemůžu.; Petr řekl, jestli zítra nemůže. | đổi ngôi: nemůže.
Přímá řeč: Lékařka: „Berte to dvakrát denně.“ | Bác sĩ: „Uống 2 lần/ngày.“ Kể lại: | Lékařka řekla, ať to beru dvakrát denně. | Lékařka řekla, že berte to dvakrát denně.; Lékařka se ptala, jestli to beru. | ať + beru.
Doplňte: Nevím, ___ mám ten formulář vyplnit. (jak) | Tôi không biết điền mẫu đơn thế nào. | jak | že; ať | jak.
„Podle mluvčího policie nikdo nebyl zraněn.“ znamená… | Câu này nghĩa là… | theo người phát ngôn cảnh sát, không ai bị thương | cảnh sát bị thương; người phát ngôn bị thương | podle + 2.
# listen
Volala paní z banky, že kartu si můžete vyzvednout zítra. | Co vzkazuje banka? | Ngân hàng nhắn gì? | kartu si může vyzvednout zítra | karta je zablokovaná; má zaplatit poplatek | vyzvednout zítra. | Chị ở ngân hàng gọi báo mai anh có thể đến lấy thẻ.
Syn říkal, že dnes přijde později, má trénink. | Proč přijde syn později? | Vì sao con về muộn? | má trénink | je nemocný; jde ke kamarádovi | trénink. | Con trai nói hôm nay về muộn vì có buổi tập.
Úředník se ptal, jestli máte doklad o ubytování. | Na co se ptal úředník? | Nhân viên hỏi gì? | jestli má doklad o ubytování | kde pracuje; kolik vydělává | doklad o ubytování. | Cán bộ hỏi anh có giấy xác nhận chỗ ở không.
Paní doktorka říkala, ať přijdete na kontrolu za týden. | Kdy má přijít na kontrolu? | Khi nào tái khám? | za týden | zítra; za měsíc | za týden. | Bác sĩ dặn một tuần nữa đến tái khám.
Prý budou od září zdražovat jízdné. | Co se prý stane od září? | Nghe nói từ tháng 9 có gì? | podraží jízdné | zlevní jízdné; zruší autobusy | zdražovat = tăng giá. | Nghe nói từ tháng Chín vé tàu xe sẽ tăng giá.
# table: Přímá → nepřímá řeč
Přímá řeč | Nepřímá řeč
Řekl: „Jsem unavený.“ | Řekl, že je unavený.
Ptala se: „Máte čas?“ | Ptala se, jestli (zda) mám čas.
Ptal se: „Kde bydlíte?“ | Ptal se, kde bydlím.
Řekla: „Zavolejte mi.“ | Řekla, ať jí zavolám. / Řekla, abych jí zavolal.
# table: Uvozovací slovesa
Sloveso | Význam
říct / říkat | nói
zeptat se / ptát se | hỏi
odpovědět | trả lời
slíbit | hứa
upozornit | lưu ý, cảnh báo
vzkázat | nhắn lại
# dialog: Vzkaz pro kolegu
Recepční: Volal pan Horák. | Ông Horák đã gọi.
Linh: Co chtěl? | Ông ấy muốn gì?
Recepční: Ptal se, jestli můžete přesunout termín na čtvrtek. | Ông ấy hỏi chị có thể dời lịch sang thứ Năm không.
Linh: A říkal v kolik? | Có nói mấy giờ không?
Recepční: Říkal, že mu to vyhovuje kdykoli odpoledne. A ať mu zavoláte zpátky. | Ông ấy nói buổi chiều lúc nào cũng được. Và nhờ chị gọi lại.
# read: Zpráva z porady
Na poradě šéf oznámil, že od března budeme pracovat na nový systém směn. Řekl, že každý dostane rozpis do konce února. Kolegyně se ptala, jestli bude možné měnit směny mezi sebou. Šéf odpověděl, že ano, ale jen s jeho souhlasem.
# readvi
Trong cuộc họp, sếp thông báo từ tháng 3 sẽ làm theo hệ thống ca mới. Sếp nói mỗi người sẽ nhận lịch trước cuối tháng 2. Một đồng nghiệp hỏi liệu có thể đổi ca cho nhau không. Sếp trả lời là có, nhưng phải được sếp đồng ý.
# rq
Co šéf oznámil? | Sếp thông báo gì? | nový systém směn od března | zvýšení mezd; dovolenou v březnu | nový systém směn.
Do kdy dostanou rozpis? | Khi nào nhận lịch? | do konce února | do března; hned | do konce února.
Lze měnit směny? | Có được đổi ca không? | ano, se souhlasem šéfa | ne; ano, bez omezení | jen s jeho souhlasem.
`)

const motion = adultLesson({
  id: 'czb1-motion', cefr: 'B1', icon: '🚶', title: { cs: 'Slovesa pohybu s předponami', vi: 'Động từ chuyển động có tiền tố' },
  theory: [
    { cs: 'jít/chodit (pěšky) · jet/jezdit (dopravním prostředkem) · nést/nosit · vést/vodit · vézt/vozit', vi: 'Động từ chuyển động có cặp: một lần, một hướng (jít, jet, nést) và thói quen, nhiều lần (chodit, jezdit, nosit).' },
    { cs: 'při-, od-, v-, vy-, pře-, ob-, za-, do-', vi: 'Tiền tố cho hướng: přijít (đến), odejít (rời đi), vejít (đi vào), vyjít (đi ra), přejít (băng qua), obejít (đi vòng), zajít (ghé vào), dojít (đi tới nơi / hết).' },
    { cs: 'přijet, odjet, vjet, vyjet, přejet, objet', vi: 'Với xe: přijet (đến), odjet (khởi hành), vjet (chạy vào), vyjet (chạy ra), přejet (chạy qua / cán qua), objet (chạy vòng).' },
    { cs: 'Přinesu, odnesu, donesu · přivezu, odvezu', vi: 'Mang đến, mang đi, mang tới · chở đến, chở đi.' },
    { cs: 'Došlo mléko. Došlo mi to.', vi: 'Thành ngữ: „došlo“ = đã hết (sữa); „došlo mi to“ = tôi đã hiểu ra.' },
  ],
  phrases: [
    { cs: 'Vlak přijede v deset a odjede v deset deset.', vi: 'Tàu đến lúc 10 giờ và chạy lúc 10:10.' },
    { cs: 'Zajdu do obchodu a hned přijdu.', vi: 'Tôi ghé cửa hàng rồi về ngay.' },
    { cs: 'Odvezu děti do školy a vyzvednu je ve čtyři.', vi: 'Tôi chở con đến trường và đón lúc 4 giờ.' },
    { cs: 'Přejděte ulici na přechodu.', vi: 'Hãy băng qua đường ở vạch dành cho người đi bộ.' },
  ],
  remember: { cs: 'přijít · odejít · vejít · vyjít · přejít · zajít', vi: 'jít/jet = một lần · chodit/jezdit = thói quen' },
  tip: 'Vẽ sơ đồ ngôi nhà và đặt các tiền tố: vejít (vào), vyjít (ra), přijít (đến), odejít (đi khỏi). Nhìn hình dễ nhớ hơn.',
}, `
# words
přijít | đến (đi bộ)
odejít | rời đi
vejít | đi vào
vyjít | đi ra
přejít | băng qua
obejít | đi vòng qua
zajít | ghé vào
dojít | đi tới; hết
přijet | đến (bằng xe)
odjet | khởi hành
vyjet | chạy ra, xuất phát
přejet | chạy qua; cán qua
přinést | mang đến
odnést | mang đi
přivézt | chở đến
odvézt | chở đi
vyzvednout | đón, lấy
chodit | đi (thói quen)
jezdit | đi xe (thói quen)
nosit | mang (thói quen)
přechod | vạch qua đường
nástupiště | sân ga
# easy
Do místnosti ___. | Tôi đi vào phòng. | vejdu | vyjdu; odejdu | vejít = vào.
Z domu ___. | Tôi đi ra khỏi nhà. | vyjdu | vejdu; přijdu | vyjít = ra.
Ulici ___ na přechodu. | Tôi băng qua đường ở vạch. | přejdu | obejdu; zajdu | přejít.
Host ___ v sedm. | Khách đến lúc 7 giờ. | přijde | odejde; vyjde | přijít = đến.
Musím už ___, je pozdě. | Tôi phải đi rồi, muộn rồi. | odejít | přijít; vejít | odejít = rời đi.
Vlak ___ v 10:15. | Tàu chạy lúc 10:15. | odjede | přijede; vjede | odjet = khởi hành.
Babička ___ zítra vlakem. | Bà ngày mai đến bằng tàu. | přijede | odejde; vyjde | přijet.
Do práce ___ každý den autem. | Ngày nào tôi cũng đi làm bằng ô tô. | jezdím | jedu; přijedu | thói quen → jezdím.
Dnes ___ do práce pěšky. | Hôm nay tôi đi bộ đi làm. | jdu | chodím; jezdím | một lần → jdu.
Mléko ___, musím koupit nové. | Sữa ___, phải mua mới. | došlo | přišlo; odešlo | dojít = hết.
# medium
Cestou domů ___ do lékárny. | Trên đường về tôi ghé hiệu thuốc. | zajdu | přejdu; vyjdu | zajít = ghé.
Ráno ___ děti do školy. (autem) | Sáng tôi chở con đến trường. | odvezu | odnesu; odejdu | odvézt = chở đi.
___ mi prosím ty dokumenty. | Mang cho tôi các tài liệu đó. | Přineste | Odneste; Přijeďte | přinést = mang đến.
Kamion ___ na dálnici. | Xe tải chạy vào đường cao tốc. | vjel | vyjel; odešel | vjet = chạy vào.
Překážku ___ zleva. | Vòng qua chướng ngại từ bên trái. | objeďte | přejeďte; vjeďte | objet = đi vòng.
Děti ___ do školy pěšky. (pravidelně) | Bọn trẻ đi bộ đến trường (thường xuyên). | chodí | jdou; přijdou | thói quen → chodí.
Vždycky ___ deštník. | Tôi luôn mang ô. | nosím | nesu; přinesu | thói quen → nosím.
Kdy ___ na nádraží? (my, dojet) | Khi nào chúng ta đến ga? | dojedeme | dojdeme; odjedeme | dojet = đến nơi (xe).
Auto ___ kočku. | Ô tô cán con mèo. | přejelo | přešlo; objelo | přejet = cán qua.
Ve čtyři ___ syna z družiny. | Lúc 4 giờ tôi đón con ở lớp trông trẻ. | vyzvednu | odvezu; odnesu | vyzvednout = đón.
# hard
Vyberte správně. | Chọn đúng. | Každé ráno chodím na procházku se psem. | Každé ráno jdu na procházku se psem pořád.; Každé ráno přijdu na procházku se psem. | thói quen → chodím.
Vyberte správně. | Chọn đúng. | Zítra pojedu do Brna vlakem. | Zítra jezdím do Brna vlakem.; Zítra budu jet do Brna vlakem. | tương lai một lần: pojedu.
„Došlo mi to až doma.“ znamená… | Câu này nghĩa là… | về đến nhà tôi mới hiểu ra | về nhà thì hết đồ; tôi đi bộ về nhà | došlo mi to = hiểu ra.
„Vlak přijede na 3. kolej s 10minutovým zpožděním.“ | Tàu… | đến đường ray 3, trễ 10 phút | chạy từ ray 10; đến sớm 3 phút | přijede = đến.
„Výjezd z garáží – neparkovat!“ znamená… | Biển này nghĩa là… | lối ra ga-ra, cấm đỗ | lối vào ga-ra, được đỗ; bãi đỗ miễn phí | výjezd = lối xe ra.
Doplňte: Než ___, zamkni dveře. (odejít, ty) | Trước khi đi, khóa cửa. | odejdeš | přijdeš; vejdeš | odejít.
# listen
Vlak do Českých Budějovic odjede z druhé koleje v šestnáct dvacet. | Odkud vlak odjede? | Tàu chạy từ đâu? | z druhé koleje | ze třetí koleje; z první koleje | druhé koleje. | Tàu đi České Budějovice khởi hành từ đường ray số hai lúc mười sáu giờ hai mươi.
Zajdu ještě na poštu a pak přijdu domů. | Kam ještě zajde? | Ghé đâu trước? | na poštu | do banky; do obchodu | na poštu. | Tôi ghé bưu điện rồi về nhà.
Děti chodí do školy pěšky, ale v zimě je vozím autem. | Jak se děti dostanou do školy v zimě? | Mùa đông con đến trường bằng gì? | autem | pěšky; autobusem | v zimě je vozím autem. | Các con đi bộ đến trường, nhưng mùa đông tôi chở bằng ô tô.
Přineste si s sebou pas a dvě fotografie. | Co si má přinést? | Mang theo gì? | pas a dvě fotky | jen pas; jednu fotku | pas a dvě fotografie. | Mang theo hộ chiếu và hai ảnh.
Při výjezdu z parkoviště zaplaťte u automatu. | Kde zaplatí? | Trả tiền ở đâu? | u automatu | u pokladny v obchodě; online předem | u automatu. | Khi ra khỏi bãi đỗ xe, trả tiền ở máy tự động.
# table: Předpony a směr
Předpona | Význam | jít | jet
při- | đến | přijít | přijet
od- | rời đi | odejít | odjet
v- | vào | vejít | vjet
vy- | ra | vyjít | vyjet
pře- | băng qua | přejít | přejet
ob- | đi vòng | obejít | objet
za- | ghé, rẽ vào | zajít | zajet
do- | tới nơi | dojít | dojet
# table: Jednou × opakovaně
Jednou, teď | Opakovaně, obvykle
jít | chodit
jet | jezdit
nést | nosit
vézt | vozit
letět | létat
# dialog: Na nádraží
Hlášení: Vlak z Prahy přijede na druhou kolej s pětiminutovým zpožděním. | Thông báo: Tàu từ Praha đến đường ray 2 trễ 5 phút.
Tung: Ještě stihneme zajít na kávu? | Mình còn kịp ghé uống cà phê không?
Mai: Ano, ale musíme být zpátky za deset minut. | Kịp, nhưng 10 phút nữa phải quay lại.
Tung: Kudy se vyjde na nástupiště? | Lối ra sân ga ở đâu?
Mai: Podchodem, pak doprava nahoru. | Qua đường hầm, rồi lên bên phải.
# read: Jak k nám
Přijedete-li autem, vyjeďte z dálnice D3 na exitu 136. Na kruhovém objezdu odbočte na Kaplici. Po dvou kilometrech vjedete do obce. Parkovat můžete před salonem. Autobusem dojedete na zastávku Náměstí, odtud k nám dojdete pěšky za dvě minuty.
# readvi
Nếu đi ô tô, ra khỏi cao tốc D3 ở lối 136. Đến vòng xuyến rẽ hướng Kaplice. Sau 2 km bạn vào xã. Có thể đỗ trước tiệm. Đi xe buýt thì xuống bến Náměstí, từ đó đi bộ 2 phút là tới.
# rq
Kde vyjet z dálnice? | Ra cao tốc ở đâu? | na exitu 136 | na exitu 163; v Kaplici | exit 136.
Kde parkovat? | Đỗ xe ở đâu? | před salonem | na náměstí; za kostelem | před salonem.
Jak dlouho jít od zastávky? | Từ bến đi bộ bao lâu? | dvě minuty | deset minut; půl hodiny | za dvě minuty.
`)

const health = adultLesson({
  id: 'czb1-health', cefr: 'B1', icon: '🏥', title: { cs: 'Zdravotnictví a sociální systém', vi: 'Y tế và an sinh xã hội' },
  theory: [
    { cs: 'veřejné zdravotní pojištění × komerční pojištění cizinců', vi: 'Bảo hiểm y tế công (người làm thuê, OSVČ, thường trú) và bảo hiểm thương mại cho người nước ngoài (một số diện cư trú).' },
    { cs: 'nemocenská, mateřská, rodičovský příspěvek, důchod', vi: 'Trợ cấp ốm đau, thai sản, trợ cấp nuôi con, lương hưu – do ČSSZ chi trả (OSVČ chỉ hưởng ốm đau nếu tự đóng bảo hiểm ốm đau).' },
    { cs: 'praktický lékař → specialista → nemocnice', vi: 'Hệ thống: bác sĩ đa khoa (registrovat se) → chuyên khoa (thường cần žádanka) → bệnh viện.' },
    { cs: 'regulační poplatek na pohotovosti, doplatek za léky', vi: 'Phí cấp cứu ngoài giờ (90 Kč), tiền bù thuốc ở hiệu thuốc.' },
    { cs: 'preventivní prohlídka každé 2 roky', vi: 'Khám định kỳ ở bác sĩ đa khoa mỗi 2 năm; nha sĩ người lớn 1 lần/năm, trẻ em 2 lần/năm (bảo hiểm trả).' },
  ],
  phrases: [
    { cs: 'Chtěl bych se zaregistrovat jako nový pacient.', vi: 'Tôi muốn đăng ký làm bệnh nhân mới.' },
    { cs: 'Jsem pojištěný u VZP.', vi: 'Tôi có bảo hiểm ở VZP.' },
    { cs: 'Potřebuji žádanku na vyšetření ke kardiologovi.', vi: 'Tôi cần giấy giới thiệu khám tim mạch.' },
    { cs: 'Kolik se doplácí za tento lék?', vi: 'Thuốc này phải bù bao nhiêu tiền?' },
  ],
  remember: { cs: 'praktik → žádanka → specialista', vi: 'Thẻ bảo hiểm luôn mang theo. Khám định kỳ 2 năm/lần.' },
  tip: 'Lưu số bảo hiểm (číslo pojištěnce), tên bác sĩ đa khoa và danh sách thuốc đang dùng trong điện thoại.',
}, `
# words
zdravotní pojištění | bảo hiểm y tế
pojišťovna | công ty bảo hiểm
pojištěnec | người được bảo hiểm
praktický lékař | bác sĩ đa khoa
specialista | bác sĩ chuyên khoa
žádanka | giấy giới thiệu
vyšetření | khám, xét nghiệm
operace | phẫu thuật
hospitalizace | nằm viện
rehabilitace | phục hồi chức năng
pohotovost | cấp cứu ngoài giờ
záchranná služba | cấp cứu 155
nemocenská | trợ cấp ốm đau
mateřská | trợ cấp thai sản
rodičovský příspěvek | trợ cấp nuôi con
důchod | lương hưu
invalidní důchod | lương hưu tàn tật
sociální dávky | trợ cấp xã hội
očkování | tiêm chủng
těhotenství | thai kỳ
porod | sinh con
lékařská zpráva | báo cáo y tế
# easy
Nejdřív jdu k ___. | Đầu tiên tôi đến ___. | praktickému lékaři | chirurgovi; zubaři vždy | praktický lékař.
Ke specialistovi potřebuji ___. | Đi chuyên khoa cần ___. | žádanku | recept; pas | žádanka.
Když jsem nemocný a nepracuju, dostávám ___. | Khi ốm nghỉ làm, tôi nhận ___. | nemocenskou | důchod; mateřskou | nemocenská.
Po porodu matka dostává ___. | Sau sinh mẹ nhận ___. | mateřskou | nemocenskou; podporu v nezaměstnanosti | mateřská.
Starší lidé dostávají ___. | Người già nhận ___. | důchod | mzdu; kauci | důchod.
V noci je otevřená ___. | Ban đêm mở cửa ___. | pohotovost | ordinace praktika; matrika | pohotovost.
Dítě musí mít povinné ___. | Trẻ phải ___ bắt buộc. | očkování | operace; rehabilitace | očkování.
Po úrazu chodím na ___. | Sau tai nạn tôi đi ___. | rehabilitaci | porod; očkování | rehabilitace.
Kdo platí zdravotní pojištění zaměstnance? | Ai đóng BHYT cho người làm thuê? | zaměstnavatel i zaměstnanec | jen stát; nikdo | cả hai.
Nemocnice mě přijala. Jsem ___. | Bệnh viện nhận tôi nằm viện. Tôi ___. | hospitalizován | propuštěn; očkován | hospitalizace.
# medium
Zaměstnanec dostane nemocenskou od ___ dne nemoci. | Người làm thuê nhận trợ cấp ốm từ ngày thứ ___. | 15. (prvních 14 dní platí zaměstnavatel náhradu) | 1.; 30. | Ngày 1–14: chủ trả náhrada mzdy; từ ngày 15: ČSSZ.
Preventivní prohlídka u praktika je ___. | Khám định kỳ ở bác sĩ đa khoa là ___. | jednou za 2 roky | každý měsíc; jednou za 10 let | 2 năm/lần.
Na pohotovosti se platí poplatek ___. | Ở cấp cứu ngoài giờ trả phí ___. | 90 Kč | 30 Kč; nic | 90 Kč (nếu không nhập viện).
„Doplatek“ za lék znamená… | „Doplatek“ là… | phần tiền thuốc bảo hiểm không trả | tiền phạt; phí khám | doplatek.
„Lékařská zpráva“ je… | „Lékařská zpráva“ là… | báo cáo y tế | đơn thuốc; hóa đơn | zpráva.
Rodičovský příspěvek dostává rodič, který ___. | Trợ cấp nuôi con dành cho cha/mẹ ___. | pečuje o malé dítě | pracuje na plný úvazek; je v důchodu | pečuje o dítě.
Číslo pojištěnce najdete na ___. | Số bảo hiểm tìm ở ___. | kartičce pojištěnce | rodném listu; pasu | kartička.
Změnit praktického lékaře můžete ___. | Đổi bác sĩ đa khoa được ___. | jednou za 3 měsíce | nikdy; jen jednou za život | 3 tháng một lần.
Na operaci čekám v ___. | Chờ phẫu thuật trong ___. | pořadníku | čekárně vždy; lékárně | pořadník = danh sách chờ.
Komerční pojištění cizinců se týká ___. | Bảo hiểm thương mại cho người nước ngoài áp dụng cho ___. | některých cizinců bez veřejného pojištění | všech občanů ČR; dětí ve škole | komerční.
# hard
„Výměnný list“ (žádanka) lékař vystaví, když… | „Výměnný list“ bác sĩ cấp khi… | gửi bạn đến bác sĩ chuyên khoa | cho bạn nghỉ ốm; kê đơn thuốc | výměnný list.
„Pracovní neschopnost“ (eNeschopenka) posílá lékař ___. | Giấy nghỉ ốm điện tử bác sĩ gửi ___. | elektronicky ČSSZ a zaměstnavateli | poštou pacientovi; na úřad práce | eNeschopenka.
„Hospitalizace je hrazena z veřejného zdravotního pojištění.“ znamená… | Câu này nghĩa là… | nằm viện do bảo hiểm y tế công chi trả | phải tự trả; miễn phí cho người nước ngoài | hrazena = được chi trả.
OSVČ má nárok na nemocenskou, jen když… | OSVČ được hưởng trợ cấp ốm khi… | si dobrovolně platí nemocenské pojištění | má živnost; je starší 50 let | dobrovolné.
„Lázeňská léčba“ je… | „Lázeňská léčba“ là… | điều trị tại khu nghỉ dưỡng suối khoáng | cấp cứu; khám định kỳ | lázně = spa.
Kdo vyplácí starobní důchod? | Ai trả lương hưu? | Česká správa sociálního zabezpečení | zdravotní pojišťovna; úřad práce | ČSSZ.
# listen
Bez žádanky od praktického lékaře vás kardiolog nevyšetří. | Co potřebuje ke kardiologovi? | Cần gì để khám tim? | žádanku | recept; pojištění navíc | žádanku. | Không có giấy giới thiệu của bác sĩ đa khoa, bác sĩ tim mạch sẽ không khám.
Za první dva týdny nemoci vám platí náhradu zaměstnavatel, potom ČSSZ. | Kdo platí od třetího týdne? | Từ tuần thứ ba ai trả? | ČSSZ | zaměstnavatel; pojišťovna | potom ČSSZ. | Hai tuần ốm đầu tiên do chủ lao động trả, sau đó là ČSSZ (bảo hiểm xã hội).
Preventivní prohlídku máte jednou za dva roky zdarma. | Jak často je prohlídka zdarma? | Khám miễn phí bao lâu một lần? | jednou za dva roky | každý rok; každý měsíc | za dva roky. | Khám dự phòng miễn phí hai năm một lần.
Na operaci kolena je čekací doba asi čtyři měsíce. | Jak dlouho se čeká na operaci? | Chờ mổ bao lâu? | asi 4 měsíce | 4 týdny; rok | čtyři měsíce. | Mổ đầu gối phải chờ khoảng bốn tháng.
Mateřská se vyplácí obvykle dvacet osm týdnů. | Jak dlouho se vyplácí mateřská? | Trợ cấp thai sản bao lâu? | 28 týdnů | 28 dní; 2 roky | dvacet osm týdnů. | Trợ cấp thai sản thường được trả trong hai mươi tám tuần.
# table: Kdo co platí
Situace | Kdo platí
nemoc zaměstnance (1.–14. den) | zaměstnavatel (náhrada mzdy)
nemoc zaměstnance od 15. dne | ČSSZ (nemocenská)
mateřství | ČSSZ (peněžitá pomoc v mateřství)
péče o malé dítě | úřad práce (rodičovský příspěvek)
důchod | ČSSZ
# table: Cesta pacienta
Krok | Kde
1. registrace | u praktického lékaře
2. vyšetření, žádanka | praktický lékař
3. specialista | odborná ambulance
4. operace, hospitalizace | nemocnice
5. léky | lékárna (recept, doplatek)
# dialog: Registrace u lékaře
Binh: Dobrý den, berete nové pacienty? Přestěhoval jsem se a hledám praktického lékaře. | Chào chị, phòng khám có nhận bệnh nhân mới không? Tôi mới chuyển đến và đang tìm bác sĩ đa khoa.
Sestra: Ano, máme volnou kapacitu. Jakou máte pojišťovnu? | Chúng tôi còn chỗ. Anh bảo hiểm ở đâu?
Binh: VZP. Tady je kartička. | VZP. Đây là thẻ.
Sestra: Vyplňte registrační formulář a přineste zprávu od předchozího lékaře. | Anh điền mẫu đăng ký và mang báo cáo từ bác sĩ cũ.
# read: Informace pojišťovny
Pojištěnci VZP mají nárok na preventivní prohlídku u praktického lékaře jednou za dva roky a u zubaře jednou ročně (děti dvakrát). Pojišťovna také přispívá na očkování, plavání dětí nebo brýle. Příspěvek získáte, když předložíte účet a vyplníte žádost na webu.
# readvi
Người có bảo hiểm VZP được khám định kỳ ở bác sĩ đa khoa 2 năm/lần và nha sĩ 1 lần/năm (trẻ em 2 lần). Công ty bảo hiểm cũng hỗ trợ tiền tiêm chủng, học bơi cho trẻ hoặc kính mắt. Để nhận hỗ trợ, nộp hóa đơn và điền đơn trên web.
# rq
Jak často jde dospělý k zubaři na prohlídku? | Người lớn khám răng định kỳ bao lâu một lần? | jednou ročně | jednou za dva roky; každý měsíc | jednou ročně.
Na co pojišťovna přispívá? | Bảo hiểm hỗ trợ gì? | očkování, plavání, brýle | nájem; jídlo; dovolená | ba khoản.
Co je potřeba k příspěvku? | Cần gì để nhận hỗ trợ? | účet a žádost | jen kartička; lékařská zpráva | účet + žádost.
`)

const law = adultLesson({
  id: 'czb1-law', cefr: 'B1', icon: '⚖️', title: { cs: 'Právo, smlouvy a spotřebitel', vi: 'Pháp luật, hợp đồng và người tiêu dùng' },
  theory: [
    { cs: 'smlouva, podpis, výpověď, plná moc, ověřený podpis', vi: 'Hợp đồng: đọc kỹ trước khi ký; „výpověď“ = chấm dứt; „plná moc“ = ủy quyền; ký có chứng thực ở Czech POINT/công chứng.' },
    { cs: 'přestupek × trestný čin', vi: 'Vi phạm hành chính (phạt tiền, vd. đỗ sai chỗ) và tội phạm hình sự (tòa án xử).' },
    { cs: 'reklamace – záruka 24 měsíců, vyřízení do 30 dnů', vi: 'Quyền người tiêu dùng: bảo hành hàng mới 24 tháng; khiếu nại phải giải quyết trong 30 ngày.' },
    { cs: 'odstoupení od smlouvy do 14 dnů (nákup přes internet)', vi: 'Mua online có quyền hủy hợp đồng trong 14 ngày không cần lý do.' },
    { cs: 'ČOI, Policie ČR, soud, advokát, notář', vi: 'Thanh tra thương mại, cảnh sát, tòa án, luật sư, công chứng viên.' },
  ],
  phrases: [
    { cs: 'Než to podepíšu, chci si smlouvu přečíst.', vi: 'Trước khi ký, tôi muốn đọc hợp đồng.' },
    { cs: 'Chci uplatnit reklamaci.', vi: 'Tôi muốn khiếu nại hàng lỗi.' },
    { cs: 'Odstupuji od smlouvy v zákonné lhůtě 14 dnů.', vi: 'Tôi hủy hợp đồng trong thời hạn luật định 14 ngày.' },
    { cs: 'Potřebuji poradit s právníkem.', vi: 'Tôi cần hỏi ý kiến luật sư.' },
  ],
  remember: { cs: 'záruka 24 měsíců · reklamace do 30 dnů · e-shop 14 dnů', vi: 'Không bao giờ ký giấy tờ mình chưa hiểu.' },
  tip: 'Khi nhận hợp đồng (thuê nhà, điện, điện thoại), chụp lại và tra các từ: výpovědní lhůta, smluvní pokuta, automatické prodloužení.',
}, `
# words
smlouva | hợp đồng
smluvní strana | bên hợp đồng
podpis | chữ ký
výpověď | chấm dứt hợp đồng
smluvní pokuta | tiền phạt hợp đồng
plná moc | giấy ủy quyền
notář | công chứng viên
advokát | luật sư
soud | tòa án
žaloba | đơn kiện
přestupek | vi phạm hành chính
trestný čin | tội phạm hình sự
pokuta | tiền phạt
spotřebitel | người tiêu dùng
reklamace | khiếu nại hàng lỗi
záruka | bảo hành
odstoupit od smlouvy | hủy hợp đồng
oběť | nạn nhân
svědek | nhân chứng
dědictví | thừa kế
manželství | hôn nhân
rozvod | ly hôn
# easy
Před podpisem si ___ přečtu. | Trước khi ký tôi đọc ___. | smlouvu | pokutu; žalobu | smlouva.
Kdo ověřuje dokumenty? | Ai chứng thực giấy tờ? | notář | svědek; spotřebitel | notář.
Kdo mi poradí s právem? | Ai tư vấn pháp luật? | advokát | prodavač; účetní | advokát.
Kde se řeší spory? | Tranh chấp giải quyết ở đâu? | u soudu | na poště; v bance | soud.
Parkování na zakázaném místě je ___. | Đỗ xe sai chỗ là ___. | přestupek | trestný čin; smlouva | přestupek.
Krádež auta je ___. | Trộm ô tô là ___. | trestný čin | přestupek; reklamace | trestný čin.
Záruka na nové zboží je ___. | Bảo hành hàng mới là ___. | 24 měsíců | 6 měsíců; 5 let | 24 tháng.
Kupující v obchodě je ___. | Người mua trong cửa hàng là ___. | spotřebitel | svědek; notář | spotřebitel.
Konec manželství u soudu = ___ | Kết thúc hôn nhân tại tòa = ___ | rozvod | dědictví; výpověď | rozvod.
Člověk, který viděl nehodu, je ___. | Người chứng kiến tai nạn là ___. | svědek | oběť; advokát | svědek.
# medium
Reklamace musí být vyřízena do ___ dnů. | Khiếu nại phải giải quyết trong ___ ngày. | 30 | 14; 60 | 30 ngày.
Od nákupu přes internet můžete odstoupit do ___ dnů. | Mua online được hủy trong ___ ngày. | 14 | 30; 3 | 14 ngày.
„Smluvní pokuta“ je… | „Smluvní pokuta“ là… | tiền phạt theo hợp đồng | phí công chứng; tiền cọc | smluvní pokuta.
„Automatické prodloužení smlouvy“ znamená… | Câu này nghĩa là… | hợp đồng tự gia hạn nếu không hủy | hợp đồng hết hạn tự động; hợp đồng miễn phí | prodloužení.
Za kontrolu obchodů zodpovídá ___. | Cơ quan kiểm tra cửa hàng là ___. | Česká obchodní inspekce (ČOI) | matrika; úřad práce | ČOI.
Když mi někdo ukradne peněženku, volám ___. | Bị trộm ví, tôi gọi ___. | policii (158) | hasiče; zubaře | policie.
„Dědictví“ dostanete po ___. | Thừa kế nhận được sau khi ___. | smrti příbuzného | svatbě; rozvodu | dědictví.
„Ověřený podpis“ udělám na ___. | Chứng thực chữ ký làm ở ___. | Czech POINTu / u notáře | v lékárně; v obchodě | ověření.
„Výpovědní lhůta 2 měsíce“ znamená… | Câu này nghĩa là… | phải báo trước 2 tháng khi chấm dứt | được nghỉ 2 tháng; hợp đồng dài 2 tháng | výpovědní lhůta.
Kdo podává žalobu? | Ai nộp đơn kiện? | žalobce | svědek; notář | žalobce = nguyên đơn.
# hard
Koupil jste telefon před 18 měsíci, přestal fungovat. Máte nárok na reklamaci? | Mua điện thoại 18 tháng trước, nay hỏng. Có quyền khiếu nại? | ano, záruka je 24 měsíců | ne, záruka je 12 měsíců; jen s pojištěním | 24 tháng.
Prodávající: „Na zlevněné zboží reklamace neplatí.“ Je to pravda? | Người bán nói hàng giảm giá không được khiếu nại. Đúng không? | ne, záruka platí, jen ne na vadu, kvůli které byla sleva | ano, nikdy; ano, jen do 3 dnů | Hàng giảm giá vẫn bảo hành (trừ lỗi đã báo khi giảm).
„Nepodepisujte prázdné listy papíru.“ Proč? | Tại sao đừng ký giấy trắng? | někdo tam může dopsat cokoli | papír je drahý; podpis vybledne | Nguy cơ bị lợi dụng.
„Přestupek byl vyřízen příkazem na místě.“ znamená… | Câu này nghĩa là… | vi phạm được xử phạt tại chỗ | phải ra tòa; được miễn phạt | příkaz na místě.
„Smlouva na dobu neurčitou“ znamená… | Câu này nghĩa là… | hợp đồng không thời hạn | hợp đồng 1 năm; hợp đồng thử việc | neurčitá.
„Zákonný zástupce“ dítěte je… | „Zákonný zástupce“ của trẻ là… | cha mẹ (hoặc người giám hộ) | giáo viên; luật sư | rodiče.
# listen
Reklamaci vyřídíme do třiceti dnů, o výsledku vás budeme informovat SMS. | Jak se dozví výsledek? | Biết kết quả bằng cách nào? | SMS | e-mailem; dopisem | SMS. | Khiếu nại sẽ được giải quyết trong ba mươi ngày, kết quả báo qua SMS.
Od smlouvy můžete odstoupit do čtrnácti dnů bez udání důvodu. | Musí uvést důvod? | Có phải nêu lý do không? | ne | ano; jen písemně | bez udání důvodu. | Có thể rút khỏi hợp đồng trong mười bốn ngày mà không cần nêu lý do.
Za parkování na místě pro invalidy dostal pokutu dva tisíce. | Proč dostal pokutu? | Vì sao bị phạt? | parkoval na místě pro invalidy | jel rychle; neměl známku | místo pro invalidy. | Đỗ xe vào chỗ dành cho người khuyết tật, anh ấy bị phạt hai nghìn.
Smlouva se automaticky prodlužuje o rok, pokud ji nevypovíte. | Co se stane, když smlouvu nevypoví? | Không hủy thì sao? | prodlouží se o rok | skončí; zdraží se | prodlužuje o rok. | Hợp đồng tự động gia hạn thêm một năm nếu anh không báo chấm dứt.
Ověřit podpis můžete na poště na Czech POINTu. | Kde ověří podpis? | Chứng thực chữ ký ở đâu? | na poště (Czech POINT) | v bance; na policii | Czech POINT. | Có thể chứng thực chữ ký ở bưu điện, tại điểm Czech POINT.
# table: Práva spotřebitele
Situace | Pravidlo
nové zboží | záruka 24 měsíců
reklamace | vyřízení do 30 dnů
nákup online | odstoupení do 14 dnů bez důvodu
zlevněné zboží | záruka platí (kromě vady, kvůli které je sleva)
spor s obchodníkem | ČOI, mimosoudní řešení sporů
# table: Přestupek × trestný čin
Přestupek | Trestný čin
špatné parkování | krádež
rušení nočního klidu | podvod
jízda bez jízdenky | ublížení na zdraví
pokuta na místě / správní orgán | rozhoduje soud
# dialog: Reklamace bot
Zákaznice: Dobrý den, tyhle boty se po třech měsících rozlepily. | Chào anh, đôi giày này sau 3 tháng bị bung keo.
Prodavač: Máte doklad o koupi? | Chị có chứng từ mua hàng không?
Zákaznice: Ano, tady je účtenka. | Có, đây là hóa đơn.
Prodavač: Sepíšu reklamační protokol. Výsledek budete mít do třiceti dnů. | Tôi lập biên bản. Trong 30 ngày có kết quả.
Zákaznice: A když reklamaci zamítnete? | Nếu anh từ chối thì sao?
Prodavač: Můžete se obrátit na Českou obchodní inspekci. | Chị có thể khiếu nại lên Thanh tra thương mại.
# read: Pozor na podvody
Policie varuje před falešnými telefonáty. Podvodníci se vydávají za pracovníky banky a tvrdí, že je váš účet v ohrožení. Žádají, abyste peníze převedli na „bezpečný účet“. Banka vás nikdy nebude žádat o PIN nebo převod peněz po telefonu. Hovor ukončete a zavolejte do banky sami.
# readvi
Cảnh sát cảnh báo các cuộc gọi giả mạo. Kẻ lừa đảo giả làm nhân viên ngân hàng, nói rằng tài khoản của bạn gặp nguy hiểm. Họ yêu cầu chuyển tiền sang „tài khoản an toàn“. Ngân hàng không bao giờ hỏi mã PIN hay yêu cầu chuyển tiền qua điện thoại. Hãy cúp máy và tự gọi cho ngân hàng.
# rq
Za koho se podvodníci vydávají? | Kẻ lừa đảo giả làm ai? | za pracovníky banky | za policisty; za lékaře | pracovníky banky.
Co chtějí? | Họ muốn gì? | převést peníze na jiný účet | adresu; fotku pasu | převod peněz.
Co máte udělat? | Bạn nên làm gì? | ukončit hovor a zavolat bance sám | dát jim PIN; poslat polovinu | ukončete hovor.
`)

const career = adultLesson({
  id: 'czb1-career', cefr: 'B1', icon: '📄', title: { cs: 'Kariéra: životopis a pohovor', vi: 'Nghề nghiệp: CV và phỏng vấn' },
  theory: [
    { cs: 'životopis (CV): osobní údaje, vzdělání, praxe, jazyky, dovednosti', vi: 'CV Séc: thông tin cá nhân, học vấn, kinh nghiệm (mới nhất trước), ngôn ngữ, kỹ năng. Thường có ảnh.' },
    { cs: 'motivační dopis: Proč chci pracovat u vás', vi: 'Thư xin việc: vì sao muốn làm, mình mang lại gì. Văn phong trang trọng (bài B1 cấp độ thư).' },
    { cs: 'Mám zkušenosti s… · Umím… · Jsem spolehlivý/á, pečlivý/á…', vi: 'Mẫu câu giới thiệu kinh nghiệm và phẩm chất.' },
    { cs: 'pohovor: Řekněte nám něco o sobě. Jaké máte silné stránky?', vi: 'Câu hỏi phỏng vấn thường gặp: giới thiệu bản thân, điểm mạnh, vì sao chọn công ty.' },
    { cs: 'nostrifikace, výuční list, maturita, kvalifikace', vi: 'Công nhận bằng nước ngoài, chứng chỉ nghề, bằng tú tài, trình độ chuyên môn.' },
  ],
  phrases: [
    { cs: 'Mám pětiletou praxi v oboru kadeřnictví.', vi: 'Tôi có 5 năm kinh nghiệm ngành tóc.' },
    { cs: 'Ovládám vietnamštinu, češtinu a základy němčiny.', vi: 'Tôi thông thạo tiếng Việt, tiếng Séc và tiếng Đức cơ bản.' },
    { cs: 'Moje silná stránka je komunikace se zákazníky.', vi: 'Điểm mạnh của tôi là giao tiếp với khách hàng.' },
    { cs: 'Na vašem inzerátu mě zaujala možnost dalšího vzdělávání.', vi: 'Trong tin tuyển dụng của quý công ty, tôi quan tâm đến cơ hội đào tạo thêm.' },
  ],
  remember: { cs: 'Mám zkušenosti s + 7 · Ovládám + 4', vi: 'CV: kinh nghiệm mới nhất ghi trước.' },
  tip: 'Viết CV và thư xin việc của chính mình bằng tiếng Séc theo mẫu – vừa luyện thi phần viết B1, vừa dùng được thật.',
}, `
# words
životopis | sơ yếu lý lịch (CV)
motivační dopis | thư xin việc
pohovor | phỏng vấn
uchazeč | ứng viên
pozice | vị trí
praxe | kinh nghiệm thực tế
zkušenosti | kinh nghiệm
vzdělání | học vấn
dovednosti | kỹ năng
silné stránky | điểm mạnh
slabé stránky | điểm yếu
spolehlivý | đáng tin cậy
pečlivý | cẩn thận
samostatný | tự lập
týmový hráč | người làm việc nhóm tốt
výuční list | chứng chỉ nghề
maturita | bằng tú tài
nostrifikace | công nhận văn bằng
reference | thư giới thiệu
nástup | bắt đầu làm
platové ohodnocení | mức lương
benefity | phúc lợi
# easy
Dokument se vzděláním a praxí = ___ | Tài liệu về học vấn, kinh nghiệm = ___ | životopis | faktura; výpověď | životopis.
Dopis, proč chci práci = ___ | Thư nói vì sao muốn làm = ___ | motivační dopis | stížnost; omluvenka | motivační dopis.
Člověk, který hledá práci u firmy = ___ | Người xin việc = ___ | uchazeč | zaměstnavatel; šéf | uchazeč.
Setkání s firmou kvůli práci = ___ | Gặp công ty để xin việc = ___ | pohovor | porada; schůzka rodičů | pohovor.
Doklad o vyučení = ___ | Bằng nghề = ___ | výuční list | maturita; diplom VŠ | výuční list.
Uznání zahraničního diplomu = ___ | Công nhận bằng nước ngoài = ___ | nostrifikace | reklamace; registrace | nostrifikace.
Stravenky, sick days = ___ | Phiếu ăn, ngày nghỉ ốm có lương = ___ | benefity | pokuty; zálohy | benefity.
Kdy můžete začít pracovat? = Kdy je ___? | Khi nào bắt đầu làm? | nástup | pohovor; výpověď | nástup.
Dělám práci dobře a přesně. Jsem ___. | Tôi làm cẩn thận, chính xác. Tôi ___. | pečlivý | líný; nervózní | pečlivý.
Rád pracuju s kolegy. Jsem ___. | Tôi thích làm cùng đồng nghiệp. Tôi là ___. | týmový hráč | samotář; nezaměstnaný | týmový hráč.
# medium
Mám zkušenosti s ___. (prodej) | Tôi có kinh nghiệm bán hàng. | prodejem | prodej; prodeji | s + 7.
Ovládám ___. (německý jazyk) | Tôi thông thạo tiếng Đức. | německý jazyk | německým jazykem; německého jazyka | ovládat + 4.
V CV píšeme praxi od ___. | Trong CV kinh nghiệm viết từ ___. | nejnovější | nejstarší; nejlepší | mới nhất trước.
Na pohovoru: „Řekněte nám něco o ___.“ | „Hãy nói về bản thân.“ | sobě | se; sebou | o + 6: sobě.
Hledáme ___ na pozici recepční. | Chúng tôi tìm ứng viên vị trí lễ tân. | uchazeče | uchazeč; uchazečem | hledat + 4.
Mezi moje silné ___ patří trpělivost. | Điểm mạnh của tôi gồm kiên nhẫn. | stránky | strany; stránek | silné stránky.
Mám ___ praxi v gastronomii. (3 roky) | Tôi có 3 năm kinh nghiệm ẩm thực. | tříletou | tři roky; třiletní | tříletá praxe.
Přikládám ___ od předchozího zaměstnavatele. | Tôi đính kèm thư giới thiệu từ chủ cũ. | reference | rekalmaci; výpověď | reference.
Jaké ___ ohodnocení očekáváte? | Anh/chị mong mức lương thế nào? | platové | silné; pracovní | platové ohodnocení.
Pracuji ___ jako manažerka salonu. (od roku 2019) | Tôi làm quản lý tiệm từ 2019. | od roku 2019 | v roku 2019; za rok 2019 | od roku.
# hard
Vyberte vhodnou větu do motivačního dopisu. | Câu phù hợp cho thư xin việc: | Rád bych se podílel na rozvoji vaší firmy. | Chci hodně peněz a málo práce.; Ahoj, beru tu práci. | Trang trọng, tích cực.
Vyberte správně. | Chọn đúng. | Mám zkušenosti s vedením týmu. | Mám zkušenosti s vedení týmu.; Mám zkušenosti na vedením týmu. | s + vedením.
Otázka „Jaká je vaše slabá stránka?“ – nejlepší odpověď: | Trả lời câu hỏi điểm yếu tốt nhất: | Někdy jsem netrpělivý, ale učím se plánovat. | Nemám žádné.; Jsem líný. | Thành thật + cách khắc phục.
Inzerát: „Požadujeme ŘP sk. B.“ znamená… | „ŘP sk. B“ là… | bằng lái ô tô hạng B | bằng đại học; chứng chỉ B1 | ŘP = řidičský průkaz.
Inzerát: „Nabízíme 5 týdnů dovolené.“ Je to víc než zákonné minimum? | Hơn mức tối thiểu luật định không? | ano, minimum jsou 4 týdny | ne, minimum je 6 týdnů; stejné | 4 tuần là tối thiểu.
„Uchazeči budou kontaktováni do 14 dnů.“ znamená… | Câu này nghĩa là… | ứng viên sẽ được liên hệ trong 14 ngày | phải gọi lại sau 14 ngày; hạn nộp 14 ngày | kontaktováni.
# listen
Hledáme recepční s angličtinou a němčinou, nástup od května. | Od kdy je nástup? | Bắt đầu từ khi nào? | od května | od března; ihned | od května. | Chúng tôi tuyển lễ tân biết tiếng Anh và tiếng Đức, bắt đầu từ tháng Năm.
Na pohovor si přineste životopis a doklad o vzdělání. | Co si má přinést? | Mang theo gì? | životopis a doklad o vzdělání | jen pas; fotografii | CV + bằng cấp. | Đi phỏng vấn mang theo sơ yếu lý lịch và bằng cấp.
Mám osm let praxe jako kuchař, poslední tři roky jako šéfkuchař. | Jak dlouho je šéfkuchař? | Làm bếp trưởng bao lâu? | tři roky | osm let; pět let | poslední tři roky. | Tôi có tám năm kinh nghiệm làm đầu bếp, ba năm gần đây là bếp trưởng.
Mezi benefity patří stravenky a pět týdnů dovolené. | Kolik týdnů dovolené? | Nghỉ phép mấy tuần? | pět | čtyři; šest | pět týdnů. | Phúc lợi gồm phiếu ăn và năm tuần nghỉ phép.
Výsledek výběrového řízení vám oznámíme e-mailem do konce měsíce. | Jak se dozví výsledek? | Biết kết quả bằng gì? | e-mailem | telefonem; dopisem | e-mailem. | Kết quả tuyển chọn sẽ báo cho anh/chị qua email trước cuối tháng.
# table: Struktura životopisu
Část | Co napsat
osobní údaje | jméno, kontakt, (datum narození)
pracovní zkušenosti | od nejnovější: období, firma, pozice, náplň
vzdělání | škola, obor, rok ukončení
jazyky | čeština B1, vietnamština rodilý mluvčí…
dovednosti | ŘP sk. B, MS Office, pokladní systém
# table: Fráze do motivačního dopisu
Část | Fráze
úvod | Reaguji na Váš inzerát na pozici…
zkušenosti | Mám tříletou praxi v…
motivace | Vaše firma mě zaujala, protože…
závěr | Budu rád/a, když mě pozvete na pohovor.
# dialog: Pracovní pohovor
Personalista: Řekněte nám něco o sobě. | Hãy nói về bản thân.
Ngoc: Jmenuju se Ngoc, je mi třicet dva let a osm let pracuju v kosmetice. | Tôi tên Ngọc, 32 tuổi, làm ngành thẩm mỹ 8 năm.
Personalista: Proč chcete pracovat u nás? | Vì sao chị muốn làm ở đây?
Ngoc: Váš salon má skvělé reference a nabízíte školení v nových metodách. | Tiệm có tiếng tốt và có đào tạo phương pháp mới.
Personalista: Jaké jsou vaše silné stránky? | Điểm mạnh của chị là gì?
Ngoc: Jsem pečlivá, spolehlivá a umím jednat se zákazníky. | Tôi cẩn thận, đáng tin cậy và biết giao tiếp với khách.
# read: Inzerát – kosmetička
Salon v Linci hledá kosmetičku nebo nehtovou designérku. Požadujeme výuční list nebo certifikát, praxi min. 2 roky a komunikativní němčinu. Nabízíme HPP, mzdu dle zkušeností, 5 týdnů dovolené a příspěvek na dopravu. Životopis s fotografií posílejte do 31. 3.
# readvi
Tiệm ở Linz tìm chuyên viên chăm sóc da hoặc thợ nail. Yêu cầu bằng nghề hoặc chứng chỉ, kinh nghiệm tối thiểu 2 năm và tiếng Đức giao tiếp. Hợp đồng chính thức, lương theo kinh nghiệm, 5 tuần nghỉ phép và hỗ trợ đi lại. Gửi CV có ảnh trước 31/3.
# rq
Jaký jazyk je potřeba? | Cần ngôn ngữ gì? | němčina | angličtina; čeština | komunikativní němčinu.
Kolik let praxe? | Kinh nghiệm bao nhiêu năm? | alespoň 2 roky | 5 let; žádná | min. 2 roky.
Co salon přispívá? | Tiệm hỗ trợ gì? | na dopravu | na bydlení; na jídlo | příspěvek na dopravu.
`)

export const B1B = [passive, verbsPrep, numerals, speech, motion, health, law, career]
