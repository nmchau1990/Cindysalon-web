// B2 – nâng cao: phân từ, điều kiện quá khứ, cấu tạo từ, câu ghép và từ nối, văn phong trang trọng,
// thành ngữ, luật lao động, báo chí – chính trị – EU, môi trường – khoa học, kinh tế – tài chính
import { adultLesson } from './engine'

const participles = adultLesson({
  id: 'czb2-participles', cefr: 'B2', icon: '🧩', title: { cs: 'Přídavná jména slovesná', vi: 'Tính từ gốc động từ (phân từ)' },
  theory: [
    { cs: 'pracovat → pracující · prodávat → prodávající · kouřit → kouřící', vi: 'Phân từ chủ động hiện tại: gốc động từ chưa hoàn thành + -ící / -ající. Nghĩa „đang làm…“: pracující matka = người mẹ đang đi làm.' },
    { cs: 'napsat → napsaný · opravit → opravený · zavřít → zavřený', vi: 'Phân từ bị động: -aný / -ený / -tý, biến cách như tính từ cứng: opravené auto = xe đã được sửa.' },
    { cs: 'uplynout → uplynulý · zemřít → zemřelý · zestárnout → zestárlý', vi: 'Phân từ quá khứ chủ động: -lý. Hay gặp: uplynulý rok = năm vừa qua, zemřelý = người đã mất.' },
    { cs: 'lidé čekající na autobus = lidé, kteří čekají na autobus', vi: 'Cụm phân từ thay cho mệnh đề „který…“ – văn viết, báo chí, văn bản cơ quan dùng rất nhiều.' },
    { cs: 'Zboží zakoupené v akci nelze vrátit.', vi: 'Phân từ bị động đứng sau danh từ khi có thêm bổ ngữ: zboží (zakoupené v akci) = hàng (được mua khi khuyến mãi).' },
  ],
  phrases: [
    { cs: 'Žadatelé splňující podmínky budou pozváni k pohovoru.', vi: 'Những người nộp đơn đáp ứng điều kiện sẽ được mời phỏng vấn.' },
    { cs: 'Vyplněný formulář odevzdejte na přepážce.', vi: 'Nộp mẫu đơn đã điền tại quầy.' },
    { cs: 'V uplynulém roce se tržby zvýšily.', vi: 'Trong năm vừa qua doanh thu đã tăng.' },
    { cs: 'Děkujeme všem zúčastněným.', vi: 'Cảm ơn tất cả những người đã tham gia.' },
  ],
  remember: { cs: '-ící / -ající = který dělá · -ný / -tý = který byl udělán', vi: 'pracující = đang làm · opravený = đã được sửa' },
  tip: 'Khi đọc văn bản dài, thấy đuôi -ící / -ající hãy thử đổi thành „který…“ – câu sẽ dễ hiểu ngay.',
}, `
# words
pracující | người lao động, đang làm việc
kupující | người mua
prodávající | người bán
cestující | hành khách
začínající | mới bắt đầu
rostoucí | đang tăng
klesající | đang giảm
následující | tiếp theo, sau đây
stávající | hiện có, hiện hành
platný | còn hiệu lực
neplatný | hết hiệu lực
vyplněný | đã điền
podepsaný | đã ký
zaměstnaný | có việc làm
nezaměstnaný | thất nghiệp
uplynulý | vừa qua
zúčastněný | người tham gia
zesnulý | người quá cố
zakázaný | bị cấm
uvedený | được nêu
dotčený | có liên quan, bị ảnh hưởng
požadovaný | được yêu cầu
osvědčený | đã được kiểm chứng
# easy
Lidé, kteří cestují vlakem = ___ | Những người đi tàu = ___ | cestující | cestovaní; cestovatelé | cestující = hành khách.
Člověk, který kupuje = ___ | Người mua = ___ | kupující | kupovaný; koupený | -ující = người làm việc đó.
Formulář, který je vyplněn = ___ formulář | Mẫu đơn đã điền | vyplněný | vyplňující; vyplňovaný | -ný = đã được làm.
Ceny ___ (rostou). | Giá ___ (đang tăng). | rostoucí | rostlé; rostené | rostoucí ceny.
Pas už ___, musíte si zažádat o nový. | Hộ chiếu đã hết hạn. | není platný | je platný; je podepsaný | není platný = hết hiệu lực.
„V uplynulém roce“ znamená… | Nghĩa là… | v minulém roce | v příštím roce; každý rok | uplynulý = vừa qua.
___ studenti dostanou slevu. (začínat) | Học viên mới bắt đầu được giảm giá. | Začínající | Začatí; Začínaní | začínající.
Podepsaná smlouva je… | Hợp đồng đã ký là… | smlouva, kterou někdo podepsal | smlouva, která podepisuje; smlouva bez podpisu | podepsaný = đã được ký.
Kouření je zde ___. | Hút thuốc ở đây bị cấm. | zakázané | zakazující; zakázající | zakázané.
# medium
Lidé ___ na autobus stáli v dešti. | Những người đang đợi xe buýt đứng trong mưa. | čekající | čekaní; čekalí | čekat → čekající.
Zboží ___ v akci nelze vrátit. | Hàng mua trong đợt khuyến mãi không được trả lại. | zakoupené | zakupující; zakoupivší | bị động: zakoupené.
Uchazeči ___ podmínky budou pozváni. | Ứng viên đáp ứng điều kiện sẽ được mời. | splňující | splněné; splňovaní | chủ động: splňující.
V ___ odstavci najdete podrobnosti. | Chi tiết ở đoạn sau đây. | následujícím | následovaném; následujícího | v + cách 6: následujícím.
Faktura ___ ve smlouvě musí být zaplacena. | Hóa đơn được nêu trong hợp đồng phải trả. | uvedená | uvádějící; uvedla | uvedená faktura.
Cena ropy je ___ , proto zlevňuje benzín. | Giá dầu đang giảm nên xăng rẻ đi. | klesající | klesaná; klesnutá | klesat → klesající.
Pomoc pro občany ___ povodní. | Hỗ trợ người dân bị ảnh hưởng bởi lũ. | dotčené | dotýkající; dotčení se | dotčený = bị ảnh hưởng.
___ pravidla zůstávají v platnosti. | Các quy định hiện hành vẫn giữ hiệu lực. | Stávající | Stávané; Stálé se | stávající = hiện có.
Přineste ___ dokumenty do pátku. | Mang các giấy tờ được yêu cầu trước thứ Sáu. | požadované | požadující; požadovavší | požadované dokumenty.
# hard
„Lidé pracující v noci mají příplatek.“ = | Câu tương đương: | Lidé, kteří pracují v noci, mají příplatek. | Lidé, které pracují v noci, mají příplatek.; Lidé, kterým pracuje noc, mají příplatek. | pracující = kteří pracují.
Vyberte správně. | Chọn câu đúng. | Opravené auto stojí před domem. | Opravující auto stojí před domem.; Opravené auto stojící před domem. | auto đã được sửa → opravené.
„Výrobek osvědčený generacemi“ znamená… | Nghĩa là… | výrobek, který se dlouho osvědčuje | nový výrobek; výrobek bez záruky | osvědčený = đã được kiểm chứng.
Vyberte správně. | Chọn câu đúng. | Studentům zúčastněným na soutěži děkujeme. | Studentům zúčastňujícím na soutěži děkujeme.; Studenti zúčastněných na soutěži děkujeme. | zúčastněný + cách 3 số nhiều -ým.
„Rodina zesnulého“ je… | Đây là… | rodina člověka, který zemřel | rodina, která se stěhuje; rodina nemocného | zesnulý = người đã mất.
Vyberte správně. | Chọn câu đúng. | Neplatný doklad je nutné vyměnit. | Neplatící doklad je nutné vyměnit.; Neplacený doklad je nutné vyměnit. | neplatný = hết hiệu lực (neplatící = không trả tiền).
„Nezaměstnaný“ je člověk, který… | Người này… | nemá práci | má dvě práce; pracuje z domu | nezaměstnaný.
Vyberte správně. | Chọn câu đúng. | Rostoucí nájmy trápí mladé rodiny. | Rostlé nájmy trápí mladé rodiny.; Rostoucími nájmy trápí mladé rodiny. | chủ ngữ cách 1: rostoucí nájmy.
# listen
Cestující do Brna, nastupte prosím na třetí nástupiště. | Kam mají jít cestující do Brna? | Hành khách đi Brno ra đâu? | na třetí nástupiště | na první nástupiště; do pokladny | třetí nástupiště. | Hành khách đi Brno xin lên sân ga số ba.
Žadatelé splňující podmínky budou do pátku pozváni na pohovor. | Kdo bude pozván na pohovor? | Ai được mời phỏng vấn? | ti, kdo splňují podmínky | všichni žadatelé; nikdo | splňující podmínky. | Những người nộp đơn đáp ứng điều kiện sẽ được mời phỏng vấn trước thứ Sáu.
Vyplněný formulář odevzdejte prosím v okénku číslo pět. | Kam odevzdat formulář? | Nộp mẫu đơn ở đâu? | v okénku číslo pět | v okénku číslo dvě; poštou | okénko 5. | Mẫu đơn đã điền xin nộp ở ô cửa số năm.
V uplynulém roce vzrostl počet zákazníků o deset procent. | O kolik vzrostl počet zákazníků? | Số khách tăng bao nhiêu? | o deset procent | o dvě procenta; o polovinu | deset procent. | Năm vừa qua số khách tăng mười phần trăm.
Zboží zakoupené ve výprodeji nelze vrátit ani vyměnit. | Co platí pro zboží z výprodeje? | Hàng mua lúc xả hàng thì sao? | nelze ho vrátit | lze ho vrátit do 14 dnů; je zdarma | nelze vrátit. | Hàng mua khi xả hàng không được trả lại hay đổi.
# table: Přídavná jména slovesná
Typ | Jak vzniká | Příklad | Význam
činné přítomné | -oucí / -ící / -ající | pracující, kupující | který (něco) dělá
činné minulé | -lý | uplynulý, zesnulý | který se stal / zemřel
trpné | -ný / -tý | podepsaný, umytý | který byl (něčím) udělán
# table: Přepis do vedlejší věty
Příčestí | Vedlejší věta
lidé čekající na vlak | lidé, kteří čekají na vlak
smlouva podepsaná ředitelem | smlouva, kterou podepsal ředitel
občané dotčení povodní | občané, kterých se povodeň dotkla
# dialog: Na úřadě práce
Úřednice: Jste v současné době zaměstnaný? | Hiện anh có việc làm không?
Muž: Ne, od března jsem nezaměstnaný. | Không, từ tháng Ba tôi thất nghiệp.
Úřednice: Přinesl jste požadované doklady? | Anh mang đủ giấy tờ được yêu cầu chưa?
Muž: Ano, tady je vyplněný formulář a potvrzení od posledního zaměstnavatele. | Có, đây là mẫu đơn đã điền và giấy xác nhận của chủ cũ.
Úřednice: Děkuji. Uchazeči splňující podmínky mají nárok na podporu. | Cảm ơn. Người đáp ứng điều kiện được hưởng trợ cấp.
# read: Oznámení dopravce
Vážení cestující, z důvodu probíhající rekonstrukce trati jsou následující spoje nahrazeny autobusovou dopravou. Jízdenky zakoupené před 1. březnem zůstávají platné. Cestující s kočárky a osoby se sníženou pohyblivostí prosíme, aby využili zastávku umístěnou před hlavní budovou nádraží.
# readvi
Kính gửi quý hành khách, do việc sửa chữa đường ray đang diễn ra, các chuyến sau đây được thay bằng xe buýt. Vé mua trước ngày 1 tháng 3 vẫn còn hiệu lực. Hành khách có xe đẩy trẻ em và người đi lại khó khăn xin dùng điểm dừng đặt trước tòa nhà chính của nhà ga.
# rq
Proč jsou spoje nahrazeny autobusy? | Vì sao thay bằng xe buýt? | kvůli rekonstrukci trati | kvůli stávce; kvůli sněhu | probíhající rekonstrukce.
Platí jízdenky koupené před 1. březnem? | Vé mua trước 1/3 còn dùng được không? | ano, zůstávají platné | ne, jsou neplatné; jen s doplatkem | zůstávají platné.
Kde mají nastupovat cestující s kočárky? | Người có xe đẩy lên xe ở đâu? | před hlavní budovou nádraží | na třetím nástupišti; na autobusovém nádraží | zastávka před hlavní budovou.
`)

const condPast = adultLesson({
  id: 'czb2-condpast', cefr: 'B2', icon: '🔮', title: { cs: 'Podmínkové věty a kondicionál minulý', vi: 'Câu điều kiện và điều kiện quá khứ' },
  theory: [
    { cs: 'Kdybych měl čas, šel bych s vámi.', vi: 'Điều kiện hiện tại (không có thật bây giờ): kdyby + quá khứ, … + bych + quá khứ. Kdybych, kdybys, kdyby, kdybychom, kdybyste, kdyby.' },
    { cs: 'Byl bych přišel, kdybych o tom byl věděl.', vi: 'Điều kiện quá khứ (đã không xảy ra): byl bych + quá khứ. Văn nói hiện nay thường bỏ „byl“: Přišel bych, kdybych o tom věděl.' },
    { cs: 'Kdybys mi býval zavolal, pomohl bych ti.', vi: 'Dạng với „býval“ nhấn mạnh quá khứ: kdybys býval zavolal = giá mà bạn đã gọi.' },
    { cs: 'Jestli / Když bude pršet, zůstaneme doma.', vi: 'Điều kiện có thật (có thể xảy ra): jestli / když / pokud + thì thường, KHÔNG dùng kdyby.' },
    { cs: 'Kéž by to vyšlo! · Bylo by lepší, kdyby…', vi: 'Mong ước: kéž by…; nhận xét: bylo by dobré / lepší, kdyby…' },
  ],
  phrases: [
    { cs: 'Kdybych to byl věděl dřív, nepodepsal bych to.', vi: 'Giá mà tôi biết sớm hơn thì tôi đã không ký.' },
    { cs: 'Bylo by lepší, kdybyste přišli o hodinu dřív.', vi: 'Sẽ tốt hơn nếu các anh chị đến sớm một tiếng.' },
    { cs: 'Pokud budete mít dotazy, ozvěte se.', vi: 'Nếu có câu hỏi, xin hãy liên hệ.' },
    { cs: 'Na vašem místě bych to reklamoval.', vi: 'Ở vị trí của anh, tôi sẽ khiếu nại.' },
  ],
  remember: { cs: 'kdybych + -l … bych + -l · byl bych + -l = minulost', vi: 'jestli/pokud = có thể xảy ra · kdyby = giả định' },
  tip: 'Đừng nói „Jestli bych měl čas…“. Có „bych“ thì đi với „kdyby“: Kdybych měl čas…',
}, `
# words
kdyby | nếu như (giả định)
jestli | nếu (có thể xảy ra)
pokud | nếu, trong trường hợp
kéž by | giá mà, ước gì
jinak | nếu không thì
na vašem místě | ở vị trí của anh/chị
litovat | hối tiếc
předpokládat | giả định
podmínka | điều kiện
v případě, že | trong trường hợp mà
pro případ | phòng khi
dopadnout | kết thúc, có kết quả
promeškat | lỡ, bỏ lỡ
stihnout | kịp
zabránit | ngăn chặn
riziko | rủi ro
důsledek | hậu quả
náhoda | sự tình cờ
přání | mong ước
výčitka | lời trách
lhůta | thời hạn
upozornit | lưu ý, cảnh báo
# easy
Kdybych ___ peníze, koupil bych dům. | Nếu tôi có tiền, tôi sẽ mua nhà. | měl | mám; budu mít | kdybych + quá khứ.
___ bude hezky, pojedeme na výlet. | Nếu trời đẹp, chúng ta sẽ đi chơi. | Jestli | Kdyby; Kdybych | có thể xảy ra → jestli.
Kdybys mi zavolal, ___ bych ti. | Nếu bạn gọi, tôi đã giúp. | pomohl | pomůžu; pomáhám | bych + pomohl.
„Kéž by už bylo léto!“ znamená… | Câu này thể hiện… | přání | výčitku; otázku | kéž by = ước gì.
Na vašem místě ___ to reklamoval. | Ở vị trí anh, tôi sẽ khiếu nại. | bych | bych byl; jsem | na vašem místě bych…
Kdybychom ___ dřív, stihli bychom vlak. | Nếu đi sớm hơn, ta đã kịp tàu. | vyšli | vyjdeme; vycházíme | kdybychom + vyšli.
Pokud ___ dotazy, napište nám. | Nếu có câu hỏi, hãy viết cho chúng tôi. | máte | byste měli; měli byste | pokud + thì thường.
Vezmi si deštník, ___ zmokneš. | Mang ô đi, nếu không sẽ bị ướt. | jinak | kdyby; pokud | jinak = nếu không.
„Promeškal jsem lhůtu“ znamená… | Nghĩa là… | nestihl jsem termín | dodal jsem včas; zrušil jsem smlouvu | promeškat = bỏ lỡ.
# medium
Kdybych to byl ___ , nepodepsal bych to. (vědět) | Giá mà tôi biết… | věděl | vím; věděla bych | byl bych / kdybych byl + věděl.
Kdyby ___ pršelo, hráli bychom venku. (ne) | Nếu trời không mưa… | nepršelo | nebude pršet; neprší | kdyby + nepršelo.
Bylo by lepší, ___ jste přišli dřív. | Sẽ tốt hơn nếu các bạn đến sớm. | kdybyste | kdyby; jestli | vy → kdybyste.
___ by se něco stalo, volejte 112. | Nếu có chuyện gì xảy ra, gọi 112. | Kdyby | Jestli; Pokud | kdyby se něco stalo.
Kdybys býval přišel, ___ bys ho. (potkat) | Nếu bạn đã đến, bạn đã gặp anh ấy. | potkal | potkáš; potkáváš | bys + potkal.
Vzal jsem si klíče pro ___ , že nikdo nebude doma. | Tôi mang chìa khóa phòng khi không ai ở nhà. | případ | případě; připad | pro případ, že.
Kdyby ses učil, ___ bys zkoušku. | Nếu bạn học, bạn đã đỗ. | udělal | uděláš; dělá | udělal bys.
Lituju, že jsem ___ nepřišel. (na schůzku) | Tôi tiếc vì đã không đến cuộc họp. | na schůzku | na schůzce; schůzku | přijít na + cách 4.
Jak by to ___ , kdyby nás nikdo neupozornil? | Chuyện sẽ ra sao nếu không ai báo trước? | dopadlo | dopadne; dopadá | jak by to dopadlo.
# hard
Vyberte správně. | Chọn câu đúng. | Kdybych měl víc času, studoval bych medicínu. | Jestli bych měl víc času, studoval bych medicínu.; Kdybych mám víc času, studoval bych medicínu. | kdybych + měl.
Vyberte správně. | Chọn câu đúng. | Kdyby nám to řekli, byli bychom připraveni. | Kdyby nám to řekli, budeme připraveni.; Když by nám to řekli, jsme připraveni. | kdyby … byli bychom.
Která věta vyjadřuje lítost nad minulostí? | Câu nào tiếc nuối quá khứ? | Kdybych to byl věděl, nešel bych tam. | Jestli to budu vědět, nepůjdu tam.; Když to vím, nejdu tam. | điều kiện quá khứ.
Vyberte správně. | Chọn câu đúng. | Kdybyste potřebovali pomoc, zavolejte mi. | Kdybyste potřebujete pomoc, zavolejte mi.; Kdyby jste potřebovali pomoc, zavolejte mi. | kdybyste (viết liền).
„Kdybych byl tebou“ česky lépe: | Cách nói tự nhiên hơn: | Na tvém místě bych… | Kdybych byl ty…; Být ty bych… | na tvém místě bych.
Vyberte správně. | Chọn câu đúng. | Pokud nezaplatíte do pátku, bude vám účtováno penále. | Kdyby nezaplatíte do pátku, bude vám účtováno penále.; Pokud byste nezaplatíte do pátku, bude penále. | pokud + thì thường.
„Kéž bys tu byl!“ znamená, že mluvčí… | Người nói… | chce, aby tu ten člověk byl | se zlobí; ptá se, kde je | kéž by = ước gì.
Vyberte správně. | Chọn câu đúng. | Nebýt tvé pomoci, nezvládl bych to. | Nebyl tvé pomoci, nezvládl bych to.; Nebýt tvou pomocí, nezvládl bych to. | nebýt + cách 2 = nếu không có.
# listen
Kdybych věděl, že přijdeš, upekl bych dort. | Proč není dort? | Vì sao không có bánh? | mluvčí nevěděl, že host přijde | dort snědly děti; obchod byl zavřený | kdybych věděl. | Nếu biết bạn đến, tôi đã nướng bánh.
Pokud do pátku nezaplatíte, budeme vám účtovat penále. | Co se stane po pátku bez platby? | Sau thứ Sáu không trả thì sao? | zaplatíte penále | dostanete slevu; nic | penále = tiền phạt. | Nếu đến thứ Sáu không trả, chúng tôi sẽ tính tiền phạt.
Na tvém místě bych tu práci vzal, plat je dobrý. | Co radí mluvčí? | Người nói khuyên gì? | vzít tu práci | odmítnout tu práci; studovat | na tvém místě bych vzal. | Ở vị trí của bạn, tôi sẽ nhận việc đó, lương tốt.
Kdyby nás soused neupozornil, voda by zatopila celý byt. | Kdo pomohl? | Ai đã giúp? | soused | hasiči; majitel | soused upozornil. | Nếu hàng xóm không báo, nước đã ngập cả căn hộ.
Bylo by lepší, kdybyste přišli o hodinu dřív, kvůli frontám. | Proč přijít dřív? | Vì sao đến sớm? | kvůli frontám | kvůli dopravě; kvůli počasí | fronta = hàng người xếp hàng. | Sẽ tốt hơn nếu các anh chị đến sớm một tiếng vì phải xếp hàng.
# table: Podmínkové věty
Typ | Spojka | Příklad
reálná | jestli / když / pokud | Když bude hezky, půjdeme ven.
hypotetická | kdyby | Kdyby bylo hezky, šli bychom ven.
minulá | kdyby + (byl) | Kdyby bylo (bývalo) hezky, byli bychom šli ven.
přání | kéž by | Kéž by bylo hezky!
# table: kdyby + osoba
Osoba | Spojka | Příklad
já | kdybych | kdybych mohl
ty | kdybys | kdybys chtěl
on, ona | kdyby | kdyby přišla
my | kdybychom | kdybychom věděli
vy | kdybyste | kdybyste zavolali
oni | kdyby | kdyby to řekli
# dialog: Zmeškaná lhůta
Klientka: Dostala jsem dopis, že jsem promeškala lhůtu pro podání daňového přiznání. | Tôi nhận thư báo đã lỡ hạn nộp tờ khai thuế.
Účetní: To je škoda. Kdybyste mi ty doklady byla poslala v březnu, stihli bychom to. | Tiếc quá. Giá chị gửi giấy tờ hồi tháng Ba thì đã kịp.
Klientka: Co teď můžu udělat? | Giờ tôi làm gì được?
Účetní: Na vašem místě bych to podala co nejdřív. Čím dřív, tím menší pokuta. | Ở vị trí chị, tôi sẽ nộp càng sớm càng tốt. Càng sớm, phạt càng ít.
Klientka: Kéž bych to byla věděla dřív! | Giá mà tôi biết sớm hơn!
# read: Kdyby…
Kdyby se Lan před deseti lety nerozhodla přestěhovat do Česka, nikdy by si neotevřela vlastní salon. Začátky byly těžké: kdyby jí tehdy nepomohla sousedka s úřady, asi by to vzdala. Dnes říká, že by nic neměnila. Jen kdyby se byla začala učit česky dřív, ušetřila by si mnoho starostí.
# readvi
Nếu mười năm trước Lan không quyết định sang Séc thì chị đã không bao giờ mở được tiệm riêng. Thời gian đầu rất khó: nếu khi ấy chị hàng xóm không giúp chị lo giấy tờ thì có lẽ chị đã bỏ cuộc. Giờ chị nói chị sẽ không thay đổi gì. Chỉ là nếu chị học tiếng Séc sớm hơn thì đã đỡ được nhiều lo lắng.
# rq
Co by se stalo, kdyby se Lan nepřestěhovala? | Nếu Lan không sang Séc thì sao? | neotevřela by si salon | otevřela by salon ve Vietnamu; studovala by | nikdy by si neotevřela.
Kdo jí pomohl na začátku? | Ai giúp chị lúc đầu? | sousedka | manžel; úřednice | sousedka s úřady.
Čeho Lan lituje? | Lan tiếc điều gì? | že se nezačala učit česky dřív | že otevřela salon; že se přestěhovala | kdyby se byla začala učit dřív.
`)

const wordForm = adultLesson({
  id: 'czb2-wordform', cefr: 'B2', icon: '🧱', title: { cs: 'Tvoření slov', vi: 'Cấu tạo từ: tiền tố, hậu tố' },
  theory: [
    { cs: 'učit → učitel, učitelka · prodávat → prodavač, prodavačka', vi: 'Người làm nghề: -tel, -č, -ník, -ce; nữ thêm -ka / -kyně: učitelka, lékařka, soudkyně.' },
    { cs: 'rozhodnout → rozhodnutí · platit → placení · číst → čtení', vi: 'Danh từ chỉ hành động: -ní / -tí (giống trung): placení = việc thanh toán.' },
    { cs: 'rychlý → rychlost · zdravý → zdraví · ochotný → ochota', vi: 'Danh từ trừu tượng từ tính từ: -ost (rychlost, možnost), -ota, -í.' },
    { cs: 'psát: napsat, přepsat, podepsat, popsat, zapsat, opsat, vypsat', vi: 'Tiền tố đổi nghĩa động từ: na- (xong), pře- (lại), pod- (ký), po- (tả), za- (ghi), o- (chép), vy- (điền, liệt kê).' },
    { cs: 'ne- (nemožný), pře- (přeplněný), před- (předškolní), mezi- (mezinárodní)', vi: 'Tiền tố của tính từ: ne- (không), pře- (quá), před- (trước), mezi- (giữa, quốc tế).' },
  ],
  phrases: [
    { cs: 'Podepište se prosím tady dole.', vi: 'Xin ký tên ở phía dưới.' },
    { cs: 'Popište, co se stalo.', vi: 'Hãy mô tả điều đã xảy ra.' },
    { cs: 'Nedorozumění jsme rychle vyřešili.', vi: 'Chúng tôi đã nhanh chóng giải quyết sự hiểu lầm.' },
    { cs: 'Je to mezinárodní společnost.', vi: 'Đó là công ty quốc tế.' },
  ],
  remember: { cs: '-tel/-ník = kdo · -ní/-tí = činnost · -ost = vlastnost', vi: 'Biết gốc từ + tiền tố/hậu tố → đoán được nghĩa từ mới.' },
  tip: 'Gặp từ dài, hãy tách gốc: ne-po-rozumění → rozumět (hiểu) → nedorozumění = sự hiểu lầm.',
}, `
# words
nedorozumění | sự hiểu lầm
podepsat | ký tên
popsat | mô tả
přepsat | viết lại
zapsat | ghi lại
vypsat | điền, liệt kê ra
opsat | chép lại
rozhodnutí | quyết định
placení | việc thanh toán
ochota | sự sẵn lòng
možnost | khả năng, lựa chọn
spolehlivost | sự đáng tin cậy
zaměstnavatel | chủ lao động
zaměstnanec | người lao động
spotřebitel | người tiêu dùng
soudkyně | nữ thẩm phán
přeplněný | quá tải, chật kín
mezinárodní | quốc tế
předškolní | trước tuổi đi học
nemožný | không thể
bezpečnost | sự an toàn
rozvoj | sự phát triển
odpovědnost | trách nhiệm
# easy
Ten, kdo zaměstnává lidi, je ___ | Người thuê lao động là | zaměstnavatel | zaměstnanec; zaměstnání | -tel = người làm.
Ten, kdo pracuje pro firmu, je ___ | Người làm cho công ty là | zaměstnanec | zaměstnavatel; zaměstnání | -nec.
Žena, která soudí, je ___ | Phụ nữ làm thẩm phán | soudkyně | soudka; soudnice | soudce → soudkyně.
rychlý → ___ | nhanh → tốc độ | rychlost | rychlení; rychlota | -ost.
Ten dopis musíte ___ (dát pod něj jméno). | Phải ký thư đó. | podepsat | popsat; přepsat | pod- + psát.
Autobus byl ___ , nevešli jsme se. | Xe buýt chật kín. | přeplněný | nepřeplněný; mezinárodní | pře- = quá.
Bylo to jen ___ , nikdo nechtěl nikoho urazit. | Chỉ là hiểu lầm. | nedorozumění | rozhodnutí; placení | nedorozumění.
Firma působí ve 20 zemích, je ___ | Công ty ở 20 nước, là | mezinárodní | předškolní; nemožná | mezi- = giữa.
Děti ve věku 3–6 let = ___ děti | Trẻ 3–6 tuổi | předškolní | mezinárodní; přeplněné | před- = trước.
# medium
Prosím, ___ přesně, co se stalo. | Hãy mô tả chính xác. | popište | podepište; přepište | po- + psát = mô tả.
Ten text má chyby, musím ho ___ . | Văn bản sai, tôi phải viết lại. | přepsat | podepsat; zapsat | pře- = lại.
Učitel mi to ___ do žákovské knížky. | Thầy ghi vào sổ liên lạc. | zapsal | popsal; vypsal | za- = ghi vào.
___ fakturou je možné do 14 dnů. | Có thể thanh toán bằng hóa đơn trong 14 ngày. | Placení | Plat; Platba se | placení = việc trả tiền.
Děkujeme za vaši ___ . (ochotný) | Cảm ơn sự sẵn lòng của anh chị. | ochotu | ochotnost; ochotní | za + cách 4: ochotu.
Ochrana ___ je důležitá. (spotřebitel, mn. č.) | Bảo vệ người tiêu dùng rất quan trọng. | spotřebitelů | spotřebitelé; spotřebitelem | cách 2 số nhiều -ů.
Je to ___ , to nejde. (možný) | Không thể được. | nemožné | nemožnost; možnost | ne- + možné.
Firma klade důraz na ___ . (bezpečný) | Công ty chú trọng an toàn. | bezpečnost | bezpečí se; bezpečný | na + cách 4.
Musíte ___ všechny položky ve formuláři. | Phải điền hết các mục. | vyplnit | naplnit; doplnit se | vy- + plnit.
# hard
Co znamená „opsat“ ve škole? | Nghĩa ở trường? | zkopírovat cizí práci | napsat vlastní práci; podepsat test | opsat = chép (bài).
Vyberte správně. | Chọn đúng. | Konečné rozhodnutí udělá ředitel. | Konečné rozhodování udělá ředitel.; Konečné rozhodnut udělá ředitel. | rozhodnutí (danh từ).
Které slovo NEoznačuje osobu? | Từ nào KHÔNG chỉ người? | zaměstnání | zaměstnanec; zaměstnavatel | zaměstnání = việc làm.
„Spolehlivost“ je… | Đây là… | vlastnost člověka, na kterého se dá spolehnout | rychlost práce; druh smlouvy | spolehnout se → spolehlivý → spolehlivost.
Vyberte správně. | Chọn đúng. | Neseme odpovědnost za škody. | Neseme odpovědný za škody.; Neseme odpovídání za škody. | nést odpovědnost.
„Rozvoj firmy“ znamená… | Nghĩa là… | firma roste a zlepšuje se | firma končí; firma se stěhuje | rozvoj = phát triển.
Odvoďte: číst → ___ (činnost) | đọc → việc đọc | čtení | čtečka; čtenář | -ní: čtení.
Vyberte správně. | Chọn đúng. | Tuto větu prosím vypusťte. | Tuto větu prosím vypusťit.; Tuto větu prosím vypouštějte se. | vypustit = bỏ ra.
# listen
Prosím, podepište se tady dole a napište datum. | Kam se má podepsat? | Ký ở đâu? | dole | nahoře; na zadní straně | tady dole. | Xin ký tên ở phía dưới và ghi ngày.
Popište policistovi, jak k nehodě došlo. | Co má člověk udělat? | Phải làm gì? | popsat nehodu | podepsat pokutu; zaplatit | popsat. | Hãy mô tả cho cảnh sát tai nạn đã xảy ra thế nào.
Šlo jen o nedorozumění, faktura už je opravená. | Co se stalo s fakturou? | Hóa đơn thế nào? | byla opravena | byla zrušena; nebyla zaplacena | opravená. | Chỉ là hiểu lầm, hóa đơn đã được sửa.
Naše mezinárodní firma hledá spolehlivého zaměstnance do skladu. | Jakého zaměstnance hledají? | Tìm người thế nào? | spolehlivého | mladého; zkušeného řidiče | spolehlivého. | Công ty quốc tế của chúng tôi tìm nhân viên kho đáng tin cậy.
Placení kartou je u nás bohužel dočasně nemožné. | Jak nelze platit? | Không trả được bằng gì? | kartou | hotově; převodem | placení kartou nemožné. | Rất tiếc, hiện tạm thời không thể thanh toán bằng thẻ.
# table: Předpony u slovesa psát
Sloveso | Význam | Příklad
napsat | dokončit psaní | Napsal jsem dopis.
podepsat | dát podpis | Podepište smlouvu.
popsat | říct, jak něco vypadá | Popište zloděje.
přepsat | napsat znovu | Přepište úkol načisto.
zapsat | zaznamenat | Zapsal jsem si číslo.
vypsat | vyplnit, vybrat z textu | Vypište slovíčka.
# table: Přípony
Přípona | Význam | Příklady
-tel, -ník, -č | kdo něco dělá | učitel, úředník, prodavač
-ka, -kyně | žena | učitelka, soudkyně
-ní, -tí | činnost | placení, rozhodnutí
-ost, -ota | vlastnost | rychlost, ochota
# dialog: Na pojišťovně
Úředník: Popište prosím, jak ke škodě došlo. | Xin mô tả thiệt hại xảy ra thế nào.
Klient: Soused nad námi měl prasklé potrubí a voda nám zatekla do koupelny. | Nhà trên bị vỡ ống, nước chảy vào phòng tắm nhà tôi.
Úředník: Máte fotografie a odhad škody? | Anh có ảnh và ước tính thiệt hại không?
Klient: Ano, tady. A potřebujete i podpis souseda? | Có đây. Có cần chữ ký hàng xóm không?
Úředník: Ano, ať podepíše tento formulář. Rozhodnutí vám pošleme do třiceti dnů. | Có, nhờ anh ấy ký mẫu này. Quyết định sẽ gửi anh trong 30 ngày.
# read: Nové slovo ze starého
Čeština umí z jednoho slova vytvořit mnoho dalších. Z kořene „pis“ vznikají slova jako písař, písmeno, podpis, předpis nebo spisovatel. Kdo zná nejčastější předpony a přípony, často pozná význam neznámého slova, aniž by musel otevřít slovník. To je pro cizince velká výhoda zejména při čtení úředních dopisů.
# readvi
Tiếng Séc có thể tạo nhiều từ mới từ một từ. Từ gốc „pis“ có các từ như písař (người chép), písmeno (chữ cái), podpis (chữ ký), předpis (quy định) hay spisovatel (nhà văn). Ai biết các tiền tố, hậu tố phổ biến thường đoán được nghĩa từ lạ mà không cần mở từ điển. Đây là lợi thế lớn cho người nước ngoài, nhất là khi đọc thư của cơ quan.
# rq
Které slovo vzniklo z kořene „pis“? | Từ nào từ gốc „pis“? | podpis | podpora; pivo | podpis.
Co pomáhá pochopit neznámé slovo? | Cái gì giúp hiểu từ lạ? | znalost předpon a přípon | jen slovník; překladač | předpony a přípony.
Kdy je to pro cizince zvlášť užitečné? | Khi nào đặc biệt có ích? | při čtení úředních dopisů | při vaření; při sportu | úřední dopisy.
`)

const connect = adultLesson({
  id: 'czb2-connect', cefr: 'B2', icon: '🔗', title: { cs: 'Souvětí a spojovací výrazy', vi: 'Câu ghép và từ nối nâng cao' },
  theory: [
    { cs: 'ale · avšak · nicméně · přesto', vi: 'Đối lập: ale (nhưng – nói), avšak / nicméně (tuy nhiên – viết), přesto (dù vậy vẫn).' },
    { cs: 'protože · jelikož · neboť · poněvadž', vi: 'Lý do: protože (nói), jelikož / poněvadž (viết, đứng đầu câu được), neboť (vì – đứng giữa câu, văn viết).' },
    { cs: 'proto · tudíž · a tak · takže', vi: 'Kết quả: proto (vì vậy), tudíž (do đó – trang trọng), takže (nên).' },
    { cs: 'přestože · ačkoli · i když', vi: 'Nhượng bộ: mặc dù… Ačkoli pršelo, šli jsme ven.' },
    { cs: 'zatímco · kdežto · pokud jde o · co se týče', vi: 'So sánh/chủ đề: zatímco (trong khi), kdežto (còn), pokud jde o / co se týče + cách 2/4 (về việc…).' },
  ],
  phrases: [
    { cs: 'Cena je vysoká, nicméně kvalita odpovídá.', vi: 'Giá cao, tuy nhiên chất lượng tương xứng.' },
    { cs: 'Jelikož jste nezaplatili, smlouva se ruší.', vi: 'Vì quý vị chưa thanh toán nên hợp đồng bị hủy.' },
    { cs: 'Co se týče termínu, jsme flexibilní.', vi: 'Về thời hạn thì chúng tôi linh hoạt.' },
    { cs: 'Ačkoli to bylo těžké, zvládli jsme to.', vi: 'Dù khó khăn, chúng tôi đã làm được.' },
  ],
  remember: { cs: 'nicméně = ale · jelikož = protože · tudíž = proto · ačkoli = přestože', vi: 'Văn viết B2: thay ale/protože/proto bằng từ trang trọng hơn.' },
  tip: 'Trong bài viết B2, mỗi đoạn nên có ít nhất 2–3 từ nối khác nhau – giám khảo chấm điểm phần này.',
}, `
# words
avšak | tuy nhiên
nicméně | dù vậy, tuy nhiên
přesto | mặc dù vậy vẫn
jelikož | bởi vì (trang trọng)
neboť | vì (văn viết)
tudíž | do đó
ačkoli | mặc dù
zatímco | trong khi
kdežto | còn, trái lại
pokud jde o | về việc, nói về
co se týče | liên quan đến
mimo jiné | ngoài những điều khác
navíc | hơn nữa
naopak | ngược lại
zkrátka | tóm lại
například | ví dụ
tedy | vậy thì, tức là
jednak … jednak | một mặt… mặt khác
nejen … ale i | không chỉ… mà còn
buď … nebo | hoặc… hoặc
ať už … nebo | dù… hay
čímž | nhờ đó, qua đó
# easy
Pršelo, ___ jsme šli ven. | Trời mưa, dù vậy chúng tôi vẫn ra ngoài. | přesto | protože; tudíž | přesto = dù vậy.
___ pršelo, šli jsme ven. | Mặc dù mưa, chúng tôi vẫn ra ngoài. | Ačkoli | Jelikož; Tudíž | ačkoli = mặc dù.
Byl nemocný, ___ nepřišel. | Anh ấy ốm, do đó không đến. | tudíž | ačkoli; nicméně | tudíž = proto.
Mluví ___ česky, ale i německy. | Nói không chỉ tiếng Séc mà cả tiếng Đức. | nejen | buď; ať už | nejen … ale i.
Zaplatíte ___ kartou, nebo hotově. | Trả hoặc thẻ hoặc tiền mặt. | buď | nejen; jednak | buď … nebo.
Já pracuji, ___ manžel je doma. | Tôi đi làm, còn chồng ở nhà. | kdežto | tudíž; neboť | kdežto = còn.
Nešel jsem tam, ___ jsem neměl čas. | Tôi không đi, vì không có thời gian. | neboť | tudíž; přesto | neboť = vì.
___ jde o cenu, můžeme se dohodnout. | Về giá cả, chúng ta có thể thỏa thuận. | Pokud | Ačkoli; Neboť | pokud jde o.
Byl unavený, ___ dokončil práci. | Anh ấy mệt nhưng vẫn làm xong. | nicméně | tudíž; neboť | nicméně = tuy vậy.
# medium
___ jste nedodali doklady, žádost nebyla přijata. | Vì quý vị không nộp giấy tờ… | Jelikož | Ačkoli; Nicméně | jelikož = protože.
Co se ___ dovolené, domluvíme se později. | Về kỳ nghỉ, ta sẽ bàn sau. | týče | týká; jedná | co se týče.
Byt je malý, ___ je v centru. | Nhà nhỏ, nhưng ở trung tâm. | avšak | tudíž; neboť | avšak = ale.
Já ráda vařím, ___ manžel raději uklízí. | Tôi thích nấu, trong khi chồng thích dọn. | zatímco | tudíž; přesto | zatímco.
Je to drahé, a ___ to nemá záruku. | Đắt, hơn nữa không có bảo hành. | navíc | naopak; tedy | navíc = hơn nữa.
Nebyl to problém, ___ nám to pomohlo. | Không phải vấn đề, ngược lại còn giúp ích. | naopak | navíc; zkrátka | naopak.
Investovali jsme do reklamy, ___ se zvýšily tržby. | Đầu tư quảng cáo, nhờ đó doanh thu tăng. | čímž | který; jestli | čímž = nhờ đó.
___ prší, nebo svítí slunce, chodím pěšky. | Dù mưa hay nắng tôi vẫn đi bộ. | Ať už | Buď; Nejen | ať už … nebo.
Kurz je užitečný ___ pro práci, ___ pro život. | Khóa học có ích vừa cho công việc vừa cho cuộc sống. | jednak – jednak | buď – buď; ani – ale | jednak … jednak.
# hard
Vyberte správně. | Chọn câu đúng. | Přestože byl nemocný, přišel do práce. | Přestože byl nemocný, tudíž přišel do práce.; Protože byl nemocný, přesto přišel do práce. | přestože … (không thêm tudíž).
Vyberte správně. | Chọn câu đúng. | Nepřišel, neboť byl nemocný. | Neboť byl nemocný, nepřišel.; Nepřišel, neboť tudíž byl nemocný. | neboť đứng giữa câu, không mở đầu câu.
Které slovo je nejformálnější? | Từ nào trang trọng nhất? | tudíž | takže; a tak | tudíž.
Vyberte správně. | Chọn câu đúng. | Pokud jde o platbu, zašleme vám fakturu. | Pokud jde o platba, zašleme vám fakturu.; Pokud jde o platbě, zašleme vám fakturu. | o + cách 4: platbu.
„Zkrátka“ používáme, když… | Dùng „zkrátka“ khi… | shrnujeme | dáváme příklad; vyjadřujeme podmínku | zkrátka = tóm lại.
Vyberte správně. | Chọn câu đúng. | Co se týče cen, zůstávají stejné. | Co se týká ceny, zůstávají stejné.; Co se týče ceny, zůstávají stejný. | co se týče + cách 2: cen.
Spojte: Byl dobře připravený. Zkoušku nesložil. | Nối hai câu: | I když byl dobře připravený, zkoušku nesložil. | Protože byl dobře připravený, zkoušku nesložil.; Byl dobře připravený, tudíž zkoušku nesložil. | nhượng bộ.
Vyberte správně. | Chọn đúng. | Firma neprosperuje, tedy musí šetřit. | Firma neprosperuje, ačkoli musí šetřit.; Firma neprosperuje, zatímco musí šetřit. | tedy = vậy thì.
# listen
Ačkoli je cena vyšší, kvalita odpovídá a máte tříletou záruku. | Co je výhodou? | Ưu điểm là gì? | kvalita a záruka | nízká cena; rychlé dodání | kvalita odpovídá. | Dù giá cao hơn, chất lượng tương xứng và có bảo hành ba năm.
Jelikož jste nezaplatili včas, připočítali jsme poplatek. | Proč je tu poplatek? | Vì sao có phí? | kvůli pozdní platbě | kvůli dopravě; kvůli DPH | nezaplatili včas. | Vì anh/chị không trả đúng hạn, chúng tôi đã cộng thêm phí.
Já pracuji ráno, kdežto manželka odpoledne. | Kdy pracuje manželka? | Vợ làm khi nào? | odpoledne | ráno; v noci | kdežto manželka odpoledne. | Tôi làm buổi sáng, còn vợ tôi làm buổi chiều.
Co se týče parkování, je k dispozici garáž pod domem. | Kde se parkuje? | Đỗ xe ở đâu? | v garáži pod domem | na ulici; na náměstí | garáž. | Về chỗ đỗ xe, có gara dưới tòa nhà.
Kurz vám pomůže nejen v práci, ale i při jednání na úřadech. | Kde kurz pomůže? | Khóa học giúp ở đâu? | v práci i na úřadech | jen v práci; jen ve škole | nejen … ale i. | Khóa học giúp anh/chị không chỉ trong công việc mà cả khi làm việc với cơ quan.
# table: Spojovací výrazy podle významu
Význam | Neutrální | Formální
odpor | ale | avšak, nicméně
důvod | protože | jelikož, neboť
důsledek | takže, proto | tudíž
přípustka | i když | ačkoli, přestože
téma | o tom… | pokud jde o, co se týče
# table: Dvojité spojky
Spojka | Příklad
nejen – ale i | Je nejen chytrý, ale i pracovitý.
buď – nebo | Buď přijdeš, nebo zavoláš.
jednak – jednak | Nejdu, jednak nemám čas, jednak nemám peníze.
ať už – nebo | Ať už vyhraješ, nebo prohraješ, jsem na tebe hrdý.
# dialog: Porada
Vedoucí: Tržby za první čtvrtletí vzrostly, nicméně náklady rostou rychleji. | Doanh thu quý 1 tăng, tuy nhiên chi phí tăng nhanh hơn.
Lan: Co se týče nákladů, nejvíc stoupla energie. | Về chi phí, năng lượng tăng nhiều nhất.
Vedoucí: Přesně tak. Jelikož nechceme zdražovat, musíme šetřit jinde. | Đúng vậy. Vì không muốn tăng giá, ta phải tiết kiệm chỗ khác.
Lan: Navrhuju buď změnit dodavatele, nebo omezit otevírací dobu v pondělí. | Tôi đề xuất hoặc đổi nhà cung cấp, hoặc giảm giờ mở cửa thứ Hai.
Vedoucí: Dobrý nápad. Zkrátka připravte do pátku srovnání nabídek. | Ý hay. Tóm lại, chuẩn bị so sánh báo giá trước thứ Sáu.
# read: Práce z domova
Práce z domova má mnoho výhod: zaměstnanci ušetří čas za dojíždění a mohou si lépe rozvrhnout den. Nicméně má i nevýhody. Jednak se lidé cítí osaměle, jednak je těžké oddělit práci od soukromí. Zatímco mladší lidé ji většinou vítají, starší kolegové dávají přednost kanceláři. Zkrátka neexistuje řešení, které by vyhovovalo všem.
# readvi
Làm việc tại nhà có nhiều ưu điểm: nhân viên tiết kiệm thời gian đi lại và sắp xếp ngày tốt hơn. Tuy nhiên cũng có nhược điểm. Một mặt mọi người thấy cô đơn, mặt khác khó tách công việc khỏi đời tư. Trong khi người trẻ phần lớn hoan nghênh, đồng nghiệp lớn tuổi lại thích văn phòng hơn. Tóm lại không có giải pháp nào hợp với tất cả.
# rq
Jaká je výhoda práce z domova? | Ưu điểm? | úspora času za dojíždění | vyšší plat; více kolegů | ušetří čas.
Kdo dává přednost kanceláři? | Ai thích văn phòng hơn? | starší kolegové | mladší lidé; všichni | starší kolegové.
Jaký je závěr textu? | Kết luận? | žádné řešení nevyhovuje všem | práce z domova je nejlepší; kanceláře zaniknou | zkrátka neexistuje řešení.
`)

const formal = adultLesson({
  id: 'czb2-formal', cefr: 'B2', icon: '🎩', title: { cs: 'Formální a úřední styl', vi: 'Văn phong trang trọng, hành chính' },
  theory: [
    { cs: 'Vážená paní / Vážený pane · Dobrý den, … · S pozdravem / S úctou', vi: 'Thư trang trọng: mở đầu Vážená paní…, kết bằng S pozdravem (thông dụng) hoặc S úctou (rất trang trọng). Sau lời chào có dấu phẩy, câu tiếp viết chữ thường.' },
    { cs: 'Dovoluji si Vás požádat o… · Obracím se na Vás s žádostí o…', vi: 'Lời đề nghị lịch sự: „Xin phép đề nghị…“, „Tôi xin gửi tới quý vị đề nghị…“. Trong thư, Vy/Vás/Vám thường viết hoa để tỏ lòng kính trọng.' },
    { cs: 'na základě · v souladu s · s ohledem na · v návaznosti na', vi: 'Cụm giới từ hành chính: na základě + 2 (căn cứ vào), v souladu s + 7 (phù hợp với), s ohledem na + 4 (xét đến), v návaznosti na + 4 (tiếp theo).' },
    { cs: 'provést platbu = zaplatit · podat žádost = požádat', vi: 'Văn hành chính thích cụm danh từ: provést kontrolu, podat odvolání, uhradit poplatek (= zaplatit).' },
    { cs: 'Předem děkuji za kladné vyřízení.', vi: 'Câu kết thường gặp: Cảm ơn trước vì đã giải quyết thuận lợi.' },
  ],
  phrases: [
    { cs: 'V návaznosti na náš telefonický rozhovor Vám zasílám požadované dokumenty.', vi: 'Tiếp theo cuộc điện thoại, tôi gửi quý vị các tài liệu được yêu cầu.' },
    { cs: 'Dovoluji si Vás upozornit, že lhůta uplyne 30. června.', vi: 'Xin lưu ý quý vị rằng thời hạn hết vào 30 tháng 6.' },
    { cs: 'Na základě Vaší žádosti Vám sdělujeme…', vi: 'Căn cứ vào đơn của quý vị, chúng tôi xin thông báo…' },
    { cs: 'Předem děkuji za kladné vyřízení mé žádosti.', vi: 'Xin cảm ơn trước vì đã giải quyết thuận lợi đơn của tôi.' },
  ],
  remember: { cs: 'Vážená paní, … S pozdravem · Vás, Vám, Váš velkým V', vi: 'zaplatit → uhradit · požádat → podat žádost · protože → jelikož' },
  tip: 'Giữ sẵn 5–6 câu khuôn mẫu (mở đầu, đề nghị, kết thư). Thi viết B2 chỉ cần thay nội dung.',
}, `
# words
uhradit | thanh toán (trang trọng)
sdělit | thông báo
zaslat | gửi
obdržet | nhận được
vyřídit | giải quyết
odvolání | kháng nghị
příloha | tệp/giấy đính kèm
na základě | căn cứ vào
v souladu s | phù hợp với
s ohledem na | xét đến
v návaznosti na | tiếp theo
dovolit si | xin phép
obrátit se na | liên hệ, gửi tới
neprodleně | ngay lập tức
dotčená osoba | người liên quan
lhůta uplyne | thời hạn hết
kladné vyřízení | giải quyết thuận lợi
s úctou | kính thư
žadatel | người nộp đơn
doložit | nộp bổ sung, chứng minh
předmět | tiêu đề (thư)
jednací číslo | số hồ sơ
# easy
Formální oslovení ženy: | Xưng hô trang trọng với phụ nữ: | Vážená paní | Ahoj paní; Milá paní kolegyně | Vážená paní.
Formální rozloučení v e-mailu: | Kết thư trang trọng: | S pozdravem | Čau; Měj se | S pozdravem.
„Uhradit fakturu“ znamená… | Nghĩa là… | zaplatit fakturu | ztratit fakturu; vystavit fakturu | uhradit = zaplatit.
„Obdržel jsem dopis“ znamená… | Nghĩa là… | dostal jsem dopis | napsal jsem dopis; ztratil jsem dopis | obdržet = dostat.
Dokumenty najdete v ___ . | Tài liệu trong tệp đính kèm. | příloze | předmětu; odvolání | v příloze.
Ve formálním dopise píšeme „Vám“ s ___ V. | Trong thư trang trọng viết „Vám“ với chữ V… | velkým | malým; dvojitým | velké V = tôn trọng.
„Neprodleně“ znamená… | Nghĩa là… | hned, bez zbytečného odkladu | pomalu; příští rok | neprodleně = ngay.
Kdo podává žádost, je ___ | Người nộp đơn là | žadatel | úředník; soudce | žadatel.
„Sdělte nám své číslo“ = | Nghĩa là… | řekněte nám své číslo | zapomeňte své číslo; změňte číslo | sdělit = cho biết.
# medium
___ Vaší žádosti Vám sdělujeme… | Căn cứ vào đơn của quý vị… | Na základě | V souladu; S ohledem | na základě + cách 2.
V souladu ___ zákonem… | Phù hợp với luật… | se | na; o | v souladu s + cách 7.
S ohledem ___ situaci odkládáme termín. | Xét tình hình, chúng tôi hoãn. | na | o; s | s ohledem na + cách 4.
Dovoluji ___ Vás požádat o schůzku. | Xin phép đề nghị gặp. | si | se; mi | dovolit si.
Obracím se ___ Vás s prosbou. | Tôi gửi tới quý vị lời nhờ. | na | k; s | obrátit se na.
Proti rozhodnutí můžete podat ___ do 15 dnů. | Có thể kháng nghị trong 15 ngày. | odvolání | žádost o dovolenou; přílohu | podat odvolání.
Prosíme o ___ chybějících dokladů. | Đề nghị nộp bổ sung giấy tờ thiếu. | doložení | uhrazení; zaslání se | doložit → doložení.
Ve ___ e-mailu uveďte číslo smlouvy. | Ghi số hợp đồng ở tiêu đề email. | předmětu | příloze; podpisu | předmět e-mailu.
Lhůta ___ 30. června. | Thời hạn hết 30/6. | uplyne | uplyneme; uplynula se | lhůta uplyne.
# hard
Která věta je nejformálnější? | Câu nào trang trọng nhất? | Dovoluji si Vás požádat o zaslání faktury. | Pošlete mi fakturu.; Hoď mi tu fakturu mailem. | dovoluji si Vás požádat.
Vyberte správně. | Chọn đúng. | Vážený pane, obracím se na Vás… | Vážený pane! Obracím se na vás…; Vážený pane. Obracím se na Vás… | sau lời chào: dấu phẩy, chữ thường.
„V návaznosti na náš rozhovor“ znamená… | Nghĩa là… | navazuji na náš rozhovor | ruším náš rozhovor; zvu vás na rozhovor | tiếp theo cuộc nói chuyện.
Vyberte správně. | Chọn đúng. | Platbu je nutné provést do konce měsíce. | Platbu je nutné provádět se do konce měsíce.; Platba je nutné provést do konce měsíce. | provést platbu (cách 4).
„Předem děkuji za kladné vyřízení“ píšeme… | Viết khi… | na konci žádosti | na začátku stížnosti; v SMS kamarádovi | câu kết đơn.
Vyberte správně. | Chọn đúng. | Na základě Vašeho dotazu Vám zasíláme ceník. | Na základě Váš dotaz Vám zasíláme ceník.; Na základě Vaším dotazem zasíláme ceník. | na základě + cách 2: Vašeho dotazu.
„Jednací číslo“ najdeme… | Thấy ở… | na úředním dopise | na účtence z obchodu; na jízdence | č. j. = số hồ sơ.
„Dotčené osoby budou informovány.“ = | Nghĩa là… | lidé, kterých se to týká, dostanou informaci | nikdo nebude informován; informace jsou tajné | dotčený = liên quan.
# listen
Na základě Vaší žádosti Vám sdělujeme, že povolení bylo vydáno. | Jak dopadla žádost? | Đơn thế nào? | povolení bylo vydáno | žádost byla zamítnuta; chybí doklady | vydáno. | Căn cứ vào đơn của quý vị, chúng tôi thông báo giấy phép đã được cấp.
Dovoluji si Vás upozornit, že lhůta pro doložení dokladů uplyne 30. června. | Do kdy je nutné doložit doklady? | Hạn nộp bổ sung? | do 30. června | do 13. června; do konce roku | 30. června. | Xin lưu ý quý vị rằng thời hạn nộp bổ sung giấy tờ hết vào ngày 30 tháng 6.
Proti tomuto rozhodnutí můžete podat odvolání do patnácti dnů. | Co lze podat? | Có thể nộp gì? | odvolání | novou žádost; stížnost na úředníka | odvolání do 15 dnů. | Quý vị có thể kháng nghị quyết định này trong vòng mười lăm ngày.
Fakturu prosím uhraďte neprodleně, je již po splatnosti. | Proč platit hned? | Vì sao trả ngay? | faktura je po splatnosti | je sleva; faktura je nová | po splatnosti = quá hạn. | Xin thanh toán hóa đơn ngay, đã quá hạn.
Do předmětu e-mailu uveďte prosím jednací číslo. | Co napsat do předmětu? | Viết gì vào tiêu đề? | jednací číslo | své jméno; datum narození | jednací číslo. | Xin ghi số hồ sơ vào tiêu đề email.
# table: Neutrální × formální
Neutrální | Formální
zaplatit | uhradit
dostat | obdržet
poslat | zaslat
říct | sdělit
protože | jelikož
hned | neprodleně
# table: Stavba formálního dopisu
Část | Příklad
oslovení | Vážená paní, / Vážený pane,
úvod | Obracím se na Vás s žádostí o…
jádro | Na základě… / V souladu s… / S ohledem na…
závěr | Předem děkuji za kladné vyřízení.
rozloučení | S pozdravem / S úctou
# dialog: Telefonát na úřad
Úřednice: Odbor dopravy, dobrý den. | Phòng giao thông, xin chào.
Lan: Dobrý den, obdržela jsem výzvu k doložení dokladů. Jednací číslo je 2451. | Chào chị, tôi nhận được thông báo nộp bổ sung giấy tờ. Số hồ sơ 2451.
Úřednice: Ano, chybí potvrzení o úhradě poplatku. | Vâng, còn thiếu giấy xác nhận đã nộp lệ phí.
Lan: Mohu ho zaslat e-mailem? | Tôi gửi qua email được không?
Úřednice: Ano, do předmětu uveďte jednací číslo. Lhůta uplyne za deset dní. | Được, ghi số hồ sơ vào tiêu đề. Hạn còn mười ngày.
# read: Výzva k doložení
Vážená paní, na základě Vaší žádosti o vydání živnostenského oprávnění Vás tímto vyzýváme k doložení dokladu o bezdlužnosti. Doklad je nutné zaslat nejpozději do 15 dnů ode dne doručení této výzvy. V případě, že doklad nebude doložen ve stanovené lhůtě, bude řízení zastaveno. S pozdravem Ing. Jana Malá, odbor živnostenský.
# readvi
Thưa bà, căn cứ vào đơn xin cấp giấy phép kinh doanh của bà, chúng tôi đề nghị bà nộp bổ sung giấy xác nhận không nợ. Giấy này phải gửi chậm nhất trong 15 ngày kể từ ngày nhận thông báo. Nếu không nộp trong thời hạn quy định, thủ tục sẽ bị đình chỉ. Trân trọng, Ing. Jana Malá, phòng đăng ký kinh doanh.
# rq
Co musí žadatelka doložit? | Phải nộp gì? | doklad o bezdlužnosti | výpis z účtu; nájemní smlouvu | bezdlužnost = không nợ.
Jaká je lhůta? | Thời hạn? | 15 dnů od doručení výzvy | 30 dnů od podání žádosti; do konce roku | 15 dnů.
Co se stane, když doklad nedoloží? | Không nộp thì sao? | řízení bude zastaveno | dostane pokutu; žádost bude schválena | řízení bude zastaveno.
`)

const idioms = adultLesson({
  id: 'czb2-idioms', cefr: 'B2', icon: '🎭', title: { cs: 'Idiomy a ustálená spojení', vi: 'Thành ngữ và cụm cố định' },
  theory: [
    { cs: 'mít máslo na hlavě', vi: 'Có lỗi mà đi trách người khác („có bơ trên đầu“).' },
    { cs: 'být v kocovině · mít kliku · mít smůlu', vi: 'Thân mật: bị say xỉn hôm sau · gặp may · gặp xui.' },
    { cs: 'chodit kolem horké kaše · házet flintu do žita', vi: 'Nói vòng vo · bỏ cuộc (ném súng vào ruộng lúa mạch).' },
    { cs: 'mít něco v malíčku · dělat z komára velblouda', vi: 'Rất thạo (trong ngón út) · chuyện bé xé ra to (biến muỗi thành lạc đà).' },
    { cs: 'Kdo jinému jámu kopá, sám do ní padá.', vi: 'Tục ngữ: Gậy ông đập lưng ông (đào hố cho người, mình rơi xuống).' },
  ],
  phrases: [
    { cs: 'Neházej flintu do žita, ještě to zvládneš.', vi: 'Đừng bỏ cuộc, bạn vẫn làm được.' },
    { cs: 'Přestaň chodit kolem horké kaše a řekni to rovnou.', vi: 'Thôi vòng vo, nói thẳng đi.' },
    { cs: 'Měli jsme kliku, ještě zbyla dvě místa.', vi: 'May quá, còn đúng hai chỗ.' },
    { cs: 'Nedělej z komára velblouda.', vi: 'Đừng chuyện bé xé ra to.' },
  ],
  remember: { cs: 'mít kliku × mít smůlu · mít to v malíčku', vi: 'Hiểu thành ngữ để nghe – nói tự nhiên; viết trang trọng thì tránh.' },
  tip: 'Học thành ngữ kèm tình huống: nghe người Séc dùng câu nào thì ghi lại cả câu.',
}, `
# words
mít kliku | gặp may
mít smůlu | gặp xui
mít máslo na hlavě | có lỗi mà trách người
chodit kolem horké kaše | nói vòng vo
házet flintu do žita | bỏ cuộc
mít něco v malíčku | rất thạo việc gì
dělat z komára velblouda | chuyện bé xé ra to
být bez sebe | mất bình tĩnh, rất xúc động
mít toho plné zuby | chán ngấy
jde to jako po másle | trôi chảy, suôn sẻ
dát někomu košem | từ chối ai
mít hlavu v oblacích | đầu óc trên mây
být na tom bledě | tình hình tệ
vzít nohy na ramena | chạy mất
být jedna ruka | rất thân với nhau
lít jako z konve | mưa như trút
hledat jehlu v kupce sena | mò kim đáy bể
mluvit do větru | nói vô ích
mít za lubem | có ý đồ
spadnout z višně | ngơ ngác, chẳng hiểu gì
vařit z vody | làm từ hai bàn tay trắng
přijít na buben | phá sản
# easy
Vyhrál jsem v loterii, měl jsem ___ . | Tôi trúng xổ số, tôi gặp may. | kliku | smůlu; máslo | mít kliku.
Ujel mi vlak, mám ___ . | Lỡ tàu, xui quá. | smůlu | kliku; flintu | mít smůlu.
Venku leje jako z ___ . | Mưa như trút. | konve | kbelíku; nebe | lít jako z konve.
Tu práci má v ___ , dělá ji 20 let. | Thạo việc đó. | malíčku | palci; ruce | mít v malíčku.
Projekt jde jako po ___ . | Dự án suôn sẻ. | másle | mléce; medu | jako po másle.
Mám toho plné ___ ! | Tôi chán ngấy rồi! | zuby | ruce; kapsy | mít plné zuby.
Neházej ___ do žita! | Đừng bỏ cuộc! | flintu | kámen; klobouk | házet flintu do žita.
Ty dvě jsou jedna ___ . | Hai cô ấy rất thân. | ruka | hlava; noha | být jedna ruka.
Zloděj vzal nohy na ___ . | Tên trộm chạy mất. | ramena | záda; hlavu | vzít nohy na ramena.
# medium
„Dělat z komára velblouda“ znamená… | Nghĩa là… | zveličovat malý problém | bát se zvířat; pracovat pomalu | chuyện bé xé to.
Řekni to rovnou a nechoď kolem ___ kaše. | Nói thẳng, đừng vòng vo. | horké | studené; sladké | chodit kolem horké kaše.
„Dala mu košem“ znamená, že… | Nghĩa là… | ho odmítla | mu dala dárek; ho pozvala | dát košem = từ chối.
Hledat tu fakturu je jako hledat ___ v kupce sena. | Mò kim đáy bể. | jehlu | prsten; klíč | jehlu v kupce sena.
Firma přišla na ___ . | Công ty phá sản. | buben | bubeník; buvol | přijít na buben.
Když jsem mu to vysvětloval, mluvil jsem do ___ . | Nói cũng vô ích. | větru | vody; zdi | mluvit do větru.
Když se o tom dozvěděla, byla bez ___ . | Biết chuyện, cô ấy mất bình tĩnh. | sebe | sebou; hlavy | být bez sebe.
Nevím, co má za ___ . | Không biết anh ta có ý đồ gì. | lubem | zády; rohem | mít za lubem.
Firma je na tom ___ , nemá zakázky. | Công ty tình hình tệ. | bledě | zeleně; modře | být na tom bledě.
# hard
Kdo má „máslo na hlavě“? | Ai „có bơ trên đầu“? | ten, kdo sám udělal chybu a kritizuje jiné | ten, kdo rád vaří; ten, kdo je bohatý | có lỗi mà trách người.
„Spadl z višně“ znamená, že… | Nghĩa là… | ničemu nerozumí | spadl ze stromu; je zraněný | spadnout z višně = ngơ ngác.
Které spojení NEnaznačuje neúspěch? | Cụm nào KHÔNG nói thất bại? | jde to jako po másle | přijít na buben; být na tom bledě | jako po másle = suôn sẻ.
„Vařit z vody“ znamená… | Nghĩa là… | dělat něco bez prostředků | vařit polévku; šetřit vodou | làm từ hai bàn tay trắng.
Kdo jinému jámu kopá, ___ . | Gậy ông đập lưng ông. | sám do ní padá | ten ji zasype; ten má kliku | tục ngữ.
Vhodné do formálního dopisu? | Hợp với thư trang trọng? | ne, idiomy jsou spíše hovorové | ano, vždy; jen na konci dopisu | thành ngữ = khẩu ngữ.
„Mít hlavu v oblacích“ = | Nghĩa là… | být nepozorný, snít | být chytrý; létat letadlem | đầu óc trên mây.
Kolega je pořád nespokojený a stěžuje si. Co mu řeknete? | Bạn nói gì? | Nedělej z komára velblouda. | Máš to v malíčku.; Máš kliku. | đừng chuyện bé xé to.
# listen
Měli jsme kliku, na koncert zbyly poslední dva lístky. | Proč měli kliku? | Vì sao may? | sehnali poslední lístky | koncert byl zrušen; vyhráli v loterii | poslední dva lístky. | May quá, còn đúng hai vé cuối cùng cho buổi hòa nhạc.
Přestaň chodit kolem horké kaše a řekni mi, co se stalo. | Co chce mluvčí? | Người nói muốn gì? | aby druhý mluvil rovnou | aby uvařil kaši; aby odešel | nói thẳng. | Thôi vòng vo đi, nói cho tôi biết chuyện gì đã xảy ra.
Celý den lilo jako z konve, tak jsme zůstali doma. | Proč zůstali doma? | Vì sao ở nhà? | silně pršelo | byli nemocní; neměli čas | lít jako z konve. | Cả ngày mưa như trút nên chúng tôi ở nhà.
Ten nový program mám už v malíčku, nauč se ho taky. | Jak umí program? | Biết chương trình thế nào? | velmi dobře | vůbec ne; trochu | v malíčku. | Chương trình mới đó tôi đã thạo rồi, bạn cũng học đi.
Mám toho plné zuby, ten soused zase celou noc vrtal. | Jak se mluvčí cítí? | Người nói cảm thấy? | je naštvaný | je šťastný; je nemocný | plné zuby. | Tôi chán ngấy rồi, ông hàng xóm lại khoan suốt đêm.
# table: Idiomy podle významu
Význam | Idiom
úspěch | jde to jako po másle · mít kliku
neúspěch | přijít na buben · být na tom bledě
vzdát se | házet flintu do žita
přehánět | dělat z komára velblouda
neříct přímo | chodit kolem horké kaše
# table: Přirovnání
Přirovnání | Význam
pije jako duha | uống rất nhiều
spí jako dudek | ngủ say
zdravý jako řípa | rất khỏe
mlčí jako hrob | im như thóc
# dialog: V kanceláři
Petr: Tak co, jak jde ten projekt? | Thế nào, dự án ra sao?
Lan: Jako po másle. Klient je spokojený. | Suôn sẻ lắm. Khách hài lòng.
Petr: Máš kliku. Já mám se svým klientem smůlu, pořád všechno mění. | Chị may thật. Tôi xui với khách, cứ đổi suốt.
Lan: Hlavně neházej flintu do žita. Promluv s ním rovnou. | Đừng bỏ cuộc. Nói thẳng với anh ta.
Petr: Máš pravdu, přestanu chodit kolem horké kaše. | Chị nói đúng, tôi sẽ thôi vòng vo.
# read: Pozor na idiomy
Cizinci často rozumí každému slovu, a přesto nechápou celou větu. Když Čech řekne, že někdo „má máslo na hlavě“, nemyslí tím jídlo. Idiomy dělají řeč živou, ale doslovný překlad nefunguje. Proto je dobré se je učit v kontextu a používat je hlavně v neformálním rozhovoru, ne v úředních dopisech.
# readvi
Người nước ngoài thường hiểu từng từ nhưng không hiểu cả câu. Khi người Séc nói ai đó „có bơ trên đầu“, họ không nói về đồ ăn. Thành ngữ làm lời nói sinh động nhưng dịch từng chữ thì không được. Vì vậy nên học chúng theo ngữ cảnh và chủ yếu dùng trong nói chuyện thân mật, không dùng trong thư gửi cơ quan.
# rq
Proč cizinci někdy nerozumí větě? | Vì sao người nước ngoài không hiểu câu? | kvůli idiomům | kvůli rychlé řeči; kvůli přízvuku | idiom, dịch từng chữ không được.
Jak se mají idiomy učit? | Học thế nào? | v kontextu | ze slovníku slovo po slovu; vůbec ne | v kontextu.
Kde idiomy nepoužívat? | Không dùng ở đâu? | v úředních dopisech | v rozhovoru s kamarády; doma | úřední dopisy.
`)

const work = adultLesson({
  id: 'czb2-work', cefr: 'B2', icon: '📑', title: { cs: 'Pracovní právo a kariéra', vi: 'Luật lao động và sự nghiệp' },
  theory: [
    { cs: 'pracovní smlouva · dohoda o provedení práce (DPP) · dohoda o pracovní činnosti (DPČ)', vi: 'Ba hình thức làm thuê chính: hợp đồng lao động; thỏa thuận làm việc DPP (tối đa 300 giờ/năm cho một chủ); DPČ (tối đa trung bình nửa thời gian làm việc tuần).' },
    { cs: 'zkušební doba · výpovědní doba · odstupné', vi: 'Thời gian thử việc (thường tối đa 3 tháng, quản lý 6 tháng), thời gian báo trước khi nghỉ (tối thiểu 2 tháng), trợ cấp thôi việc (khi chủ cho nghỉ vì lý do tổ chức).' },
    { cs: 'dát výpověď · rozvázat pracovní poměr dohodou · okamžité zrušení', vi: 'Cách chấm dứt hợp đồng: nộp đơn nghỉ việc, thỏa thuận chấm dứt, hoặc chấm dứt ngay (chỉ khi vi phạm nghiêm trọng).' },
    { cs: 'dovolená · přesčas · příplatek · hrubá a čistá mzda', vi: 'Nghỉ phép năm (tối thiểu 4 tuần), làm thêm giờ, phụ cấp, lương gộp và lương thực nhận (sau thuế, bảo hiểm).' },
    { cs: 'inspektorát práce', vi: 'Thanh tra lao động: nơi khiếu nại khi chủ không trả lương, không cho nghỉ phép, vi phạm an toàn.' },
  ],
  phrases: [
    { cs: 'Chtěl bych podat výpověď. Výpovědní doba začíná prvním dnem příštího měsíce.', vi: 'Tôi muốn nộp đơn nghỉ việc. Thời gian báo trước bắt đầu từ ngày đầu tháng sau.' },
    { cs: 'Můžeme se dohodnout na ukončení pracovního poměru dohodou?', vi: 'Chúng ta có thể thỏa thuận chấm dứt hợp đồng không?' },
    { cs: 'Kolik činí hrubá mzda a jaké jsou benefity?', vi: 'Lương gộp bao nhiêu và có phúc lợi gì?' },
    { cs: 'Přesčasy mi nebyly proplaceny.', vi: 'Giờ làm thêm của tôi chưa được trả.' },
  ],
  remember: { cs: 'hrubá mzda − daň − pojištění = čistá mzda', vi: 'Hợp đồng lao động phải bằng văn bản; giữ một bản cho mình.' },
  tip: 'Trước khi ký hợp đồng, đọc kỹ: nơi làm việc, loại công việc, ngày bắt đầu, thời gian thử việc, lương.',
}, `
# words
pracovní smlouva | hợp đồng lao động
pracovní poměr | quan hệ lao động
zkušební doba | thời gian thử việc
výpověď | đơn nghỉ việc, sự cho thôi việc
výpovědní doba | thời gian báo trước
odstupné | trợ cấp thôi việc
přesčas | giờ làm thêm
příplatek | phụ cấp
hrubá mzda | lương gộp
čistá mzda | lương thực nhận
benefit | phúc lợi
stravenky | phiếu ăn
pracovní doba | giờ làm việc
dovolená | nghỉ phép
pracovní neschopnost | nghỉ ốm (giấy bác sĩ)
uchazeč | ứng viên
pohovor | phỏng vấn
kvalifikace | trình độ chuyên môn
povýšení | thăng chức
odbory | công đoàn
inspektorát práce | thanh tra lao động
na dobu určitou | có thời hạn
na dobu neurčitou | không thời hạn
# easy
Mzda před zdaněním je ___ mzda. | Lương trước thuế là lương… | hrubá | čistá; malá | hrubá mzda.
Peníze, které dostanu na účet, jsou ___ mzda. | Tiền về tài khoản là… | čistá | hrubá; celková | čistá mzda.
Práce navíc po pracovní době = ___ | Làm thêm ngoài giờ = | přesčas | dovolená; výpověď | přesčas.
Smlouva bez konce je na dobu ___ . | Hợp đồng không thời hạn | neurčitou | určitou; krátkou | na dobu neurčitou.
Na začátku práce je ___ doba. | Đầu tiên là thời gian… | zkušební | výpovědní; pracovní neschopnost | zkušební doba.
Když chci odejít z práce, podám ___ . | Muốn nghỉ thì nộp… | výpověď | přihlášku; dovolenou | podat výpověď.
Za práci v noci dostanu ___ . | Làm đêm được… | příplatek | pokutu; výpověď | příplatek.
Lékař mi napsal pracovní ___ . | Bác sĩ cho giấy nghỉ ốm. | neschopnost | dovolenou; smlouvu | pracovní neschopnost.
Kdo hledá práci a jde na pohovor, je ___ . | Người đi phỏng vấn là | uchazeč | zaměstnavatel; inspektor | uchazeč.
# medium
Výpovědní doba je minimálně ___ měsíce. | Thời gian báo trước tối thiểu… | dva | jeden; šest | 2 měsíce.
Zaměstnanec má nárok minimálně na ___ týdny dovolené ročně. | Nghỉ phép tối thiểu… tuần. | čtyři | dva; šest | 4 týdny.
Když mi zaměstnavatel nezaplatí mzdu, obrátím se na ___ . | Không được trả lương thì liên hệ… | inspektorát práce | finanční úřad; policii pro cizince | inspektorát práce.
Zkušební doba může být nejvýše ___ měsíce (běžný zaměstnanec). | Thử việc tối đa… tháng. | tři | šest; dvanáct | 3 měsíce.
Smlouvu jsme ukončili ___ , oba jsme souhlasili. | Chấm dứt bằng thỏa thuận. | dohodou | výpovědí; soudem | rozvázat dohodou.
Při výpovědi z organizačních důvodů má zaměstnanec nárok na ___ . | Bị cho nghỉ vì lý do tổ chức thì được… | odstupné | pokutu; přesčas | odstupné.
Dohoda o provedení práce je omezena na 300 ___ ročně. | DPP giới hạn 300… mỗi năm. | hodin | dnů; korun | 300 hodin.
Za dobrou práci dostala ___ na vedoucí. | Được thăng chức lên quản lý. | povýšení | výpověď; odstupné | povýšení.
Mezi ___ patří stravenky a příspěvek na penzi. | Trong số phúc lợi có… | benefity | povinnosti; pokuty | benefity.
# hard
Vyberte správně. | Chọn đúng. | Pracovní smlouva musí být uzavřena písemně. | Pracovní smlouva stačí ústně.; Pracovní smlouva musí být uzavřena e-mailem kamaráda. | bằng văn bản.
Kdy může zaměstnavatel zrušit poměr okamžitě? | Khi nào chấm dứt ngay? | při hrubém porušení povinností | když se mu nelíbí; po dovolené | vi phạm nghiêm trọng.
Výpovědní doba začíná… | Thời gian báo trước bắt đầu… | prvním dnem měsíce po doručení výpovědi | v den podpisu; až po roce | ngày đầu tháng sau.
„Smlouva na dobu určitou do 31. 12.“ znamená… | Nghĩa là… | pracovní poměr skončí 31. prosince | začne 31. prosince; nikdy neskončí | kết thúc 31/12.
Vyberte správně. | Chọn đúng. | Přesčasy mi nebyly proplaceny. | Přesčasy mi nebyl proplacen.; Přesčasy mi nebyly proplacené se. | số nhiều: nebyly proplaceny.
Kdo hájí zájmy zaměstnanců? | Ai bảo vệ quyền lợi người lao động? | odbory | majitel firmy; banka | odbory = công đoàn.
Co platí ve zkušební době? | Trong thời gian thử việc? | obě strany mohou ukončit poměr bez udání důvodu | nelze odejít; zaměstnanec nedostává mzdu | không cần lý do.
Vyberte správně. | Chọn đúng. | Chtěla bych se zeptat na výši hrubé mzdy. | Chtěla bych se zeptat na výše hrubá mzda.; Chtěla bych se zeptat o výši hrubou mzdu. | zeptat se na + cách 4.
# listen
Zkušební doba je tři měsíce, smlouva je zatím na dobu určitou do konce roku. | Do kdy je smlouva? | Hợp đồng đến khi nào? | do konce roku | na tři měsíce; na dobu neurčitou | do konce roku. | Thử việc ba tháng, hợp đồng tạm thời có thời hạn đến cuối năm.
Hrubá mzda je čtyřicet tisíc, k tomu stravenky a příspěvek na penzijní spoření. | Jaký benefit firma nabízí? | Phúc lợi gì? | stravenky | služební auto; telefon | stravenky. | Lương gộp bốn mươi nghìn, kèm phiếu ăn và hỗ trợ quỹ hưu trí.
Podal jsem výpověď v březnu, takže končím posledního května. | Kdy končí? | Khi nào nghỉ? | koncem května | koncem března; v dubnu | 2 tháng báo trước: tháng 4–5. | Tôi nộp đơn nghỉ việc vào tháng Ba nên làm đến hết tháng Năm.
Za práci o víkendu vám náleží příplatek deset procent. | Co dostanu za víkend? | Làm cuối tuần được gì? | příplatek | volno navíc; nic | příplatek. | Làm cuối tuần anh/chị được phụ cấp mười phần trăm.
Zaměstnavatel mi tři měsíce neplatí, půjdu na inspektorát práce. | Kam jde mluvčí? | Người nói đi đâu? | na inspektorát práce | na úřad práce; k soudu | inspektorát. | Chủ đã ba tháng không trả lương, tôi sẽ đến thanh tra lao động.
# table: Formy zaměstnání
Forma | Rozsah | Poznámka
pracovní smlouva | plný / zkrácený úvazek | dovolená, nemocenská
DPP | do 300 hodin ročně | u jednoho zaměstnavatele
DPČ | do poloviny týdenní doby | průměrně
# table: Ukončení pracovního poměru
Způsob | Kdo | Lhůta
dohoda | obě strany | podle dohody
výpověď | zaměstnanec nebo zaměstnavatel | min. 2 měsíce
okamžité zrušení | výjimečně | ihned
ve zkušební době | kdokoli | bez důvodu
# dialog: Pracovní pohovor
Personalistka: Proč chcete změnit práci? | Vì sao anh muốn đổi việc?
Minh: Rád bych se dál rozvíjel a hledám pozici s větší odpovědností. | Tôi muốn phát triển thêm và tìm vị trí có trách nhiệm hơn.
Personalistka: Nabízíme smlouvu na dobu neurčitou, zkušební doba tři měsíce. | Chúng tôi có hợp đồng không thời hạn, thử việc ba tháng.
Minh: Jaká je výše hrubé mzdy a jaké benefity nabízíte? | Lương gộp bao nhiêu và có phúc lợi gì?
Personalistka: Čtyřicet dva tisíc, stravenky a pět týdnů dovolené. Kdy můžete nastoupit? | Bốn mươi hai nghìn, phiếu ăn và năm tuần phép. Khi nào anh bắt đầu được?
Minh: Mám dvouměsíční výpovědní dobu, takže od prvního června. | Tôi có hai tháng báo trước, nên từ mùng 1 tháng 6.
# read: Nárok na dovolenou
Každý zaměstnanec v pracovním poměru má nárok na dovolenou v délce nejméně čtyř týdnů v kalendářním roce. Termín dovolené určuje zaměstnavatel, ale měl by přihlédnout k oprávněným zájmům zaměstnance. Za dobu dovolené náleží zaměstnanci náhrada mzdy ve výši průměrného výdělku. Nevyčerpanou dovolenou lze za určitých podmínek převést do dalšího roku.
# readvi
Mỗi người làm theo hợp đồng lao động có quyền nghỉ phép ít nhất bốn tuần trong một năm dương lịch. Thời gian nghỉ do chủ quyết định nhưng nên xét đến nguyện vọng chính đáng của người lao động. Trong thời gian nghỉ phép, người lao động được trả lương bằng mức thu nhập bình quân. Ngày phép chưa dùng hết có thể chuyển sang năm sau theo một số điều kiện.
# rq
Jak dlouhá je minimální dovolená? | Phép tối thiểu bao lâu? | čtyři týdny | dva týdny; šest týdnů | nejméně čtyři týdny.
Kdo určuje termín dovolené? | Ai quyết định thời gian nghỉ? | zaměstnavatel | zaměstnanec sám; odbory | určuje zaměstnavatel.
Kolik dostane zaměstnanec za dovolenou? | Được trả bao nhiêu khi nghỉ phép? | průměrný výdělek | nic; polovinu mzdy | náhrada ve výši průměrného výdělku.
`)

const media = adultLesson({
  id: 'czb2-media', cefr: 'B2', icon: '📰', title: { cs: 'Média, politika a Evropská unie', vi: 'Báo chí, chính trị và Liên minh châu Âu' },
  theory: [
    { cs: 'Parlament = Poslanecká sněmovna (200 poslanců, 4 roky) + Senát (81 senátorů, 6 let)', vi: 'Quốc hội Séc có hai viện: Hạ viện 200 đại biểu, nhiệm kỳ 4 năm; Thượng viện 81 thượng nghị sĩ, nhiệm kỳ 6 năm (cứ 2 năm bầu lại một phần ba).' },
    { cs: 'prezident – přímá volba na 5 let · vláda – premiér a ministři', vi: 'Tổng thống do dân bầu trực tiếp, nhiệm kỳ 5 năm. Chính phủ gồm thủ tướng và các bộ trưởng, chịu trách nhiệm trước Hạ viện.' },
    { cs: 'Česko je členem EU od roku 2004 a NATO od roku 1999.', vi: 'Séc vào Liên minh châu Âu năm 2004, vào NATO năm 1999. Tiền tệ vẫn là koruna, không phải euro.' },
    { cs: 'podle zdrojů · údajně · prý · dle informací deníku…', vi: 'Báo chí: „theo nguồn tin“, „được cho là“, „nghe nói“ – thông tin chưa được xác nhận.' },
    { cs: 'koalice × opozice · volby · hlasovat · volební účast', vi: 'Liên minh cầm quyền × phe đối lập; bầu cử; bỏ phiếu; tỉ lệ đi bầu.' },
  ],
  phrases: [
    { cs: 'Podle posledního průzkumu by volby vyhrála opozice.', vi: 'Theo khảo sát mới nhất, phe đối lập sẽ thắng bầu cử.' },
    { cs: 'Zpráva zatím nebyla oficiálně potvrzena.', vi: 'Tin này chưa được xác nhận chính thức.' },
    { cs: 'Zákon musí schválit obě komory parlamentu.', vi: 'Luật phải được cả hai viện thông qua.' },
    { cs: 'Občané EU mohou volit v komunálních volbách.', vi: 'Công dân EU được bầu cử cấp địa phương.' },
  ],
  remember: { cs: 'Sněmovna 200 / 4 roky · Senát 81 / 6 let · prezident 5 let', vi: 'EU 2004 · NATO 1999 · měna koruna' },
  tip: 'Đọc báo Séc mỗi ngày 1 tin ngắn (ví dụ trang tin của Đài phát thanh Séc), gạch chân động từ và từ nối.',
}, `
# words
poslanec | đại biểu Hạ viện
senátor | thượng nghị sĩ
Poslanecká sněmovna | Hạ viện
vláda | chính phủ
premiér | thủ tướng
ministr | bộ trưởng
koalice | liên minh cầm quyền
opozice | phe đối lập
volby | bầu cử
hlasovat | bỏ phiếu
volební účast | tỉ lệ đi bầu
kandidát | ứng cử viên
průzkum veřejného mínění | thăm dò dư luận
zpravodajství | tin tức thời sự
novinář | nhà báo
zdroj | nguồn tin
údajně | được cho là
dezinformace | tin giả
zákon | luật
schválit | thông qua
Evropská unie | Liên minh châu Âu
členský stát | quốc gia thành viên
referendum | trưng cầu dân ý
# easy
Kolik poslanců má Poslanecká sněmovna? | Hạ viện có bao nhiêu đại biểu? | 200 | 81; 150 | 200 poslanců.
Kolik senátorů má Senát? | Thượng viện có bao nhiêu thành viên? | 81 | 200; 100 | 81 senátorů.
Na kolik let je volen prezident? | Tổng thống nhiệm kỳ mấy năm? | 5 | 4; 6 | 5 let.
Od kterého roku je Česko v EU? | Séc vào EU năm nào? | 2004 | 1993; 1999 | 2004.
Jakou měnu má Česko? | Tiền tệ của Séc? | korunu | euro; zlotý | koruna.
Strany, které vládnou, tvoří ___ . | Các đảng cầm quyền tạo thành… | koalici | opozici; senát | koalice.
Strany, které nevládnou, jsou v ___ . | Các đảng không cầm quyền ở phe… | opozici | koalici; vládě | opozice.
Kdo píše do novin? | Ai viết báo? | novinář | poslanec; soudce | novinář.
Nepravdivé informace šířené záměrně = ___ | Tin sai cố ý lan truyền = | dezinformace | zpravodajství; průzkum | dezinformace.
# medium
Senátoři jsou voleni na ___ let. | Thượng nghị sĩ nhiệm kỳ… năm. | šest | čtyři; pět | 6 let.
Poslanci jsou voleni na ___ roky. | Đại biểu Hạ viện nhiệm kỳ… năm. | čtyři | šest; pět | 4 roky.
Od kterého roku je Česko členem NATO? | Séc vào NATO năm nào? | 1999 | 2004; 1989 | 1999.
„Ministr údajně rezignuje.“ znamená, že… | Nghĩa là… | informace není potvrzená | ministr už rezignoval; je to oficiální | údajně = chưa xác nhận.
Vládu vede ___ . | Chính phủ do… đứng đầu. | premiér | prezident; předseda Senátu | premiér.
Zákon musí ___ obě komory parlamentu. | Luật phải được hai viện… | schválit | zrušit; podepsat se | schválit.
Kolik lidí přišlo k volbám = volební ___ | Số người đi bầu = | účast | výsledek; kampaň | volební účast.
Prezident je v Česku volen ___ . | Tổng thống được bầu… | přímo občany | parlamentem; vládou | přímá volba.
Podle ___ veřejného mínění vede opozice. | Theo thăm dò dư luận… | průzkumu | průzkum; průzkumem | podle + cách 2.
# hard
Vyberte správně. | Chọn đúng. | Senát se obnovuje každé dva roky z jedné třetiny. | Senát se volí celý každé čtyři roky.; Senát jmenuje prezident. | 1/3 mỗi 2 năm.
Které tvrzení je pravdivé? | Câu nào đúng? | Vláda odpovídá Poslanecké sněmovně. | Vláda odpovídá Senátu.; Vláda odpovídá krajům. | vláda odpovídá sněmovně.
Jak správně ověřit zprávu? | Kiểm chứng tin thế nào? | porovnat více důvěryhodných zdrojů | věřit sociálním sítím; sdílet ji dál | nhiều nguồn tin.
Vyberte správně. | Chọn đúng. | Zpráva zatím nebyla potvrzena. | Zpráva zatím nebyl potvrzen.; Zprávu zatím nebyla potvrzena. | zpráva (giống cái) – nebyla potvrzena.
„Referendum“ je… | Đây là… | hlasování občanů o konkrétní otázce | volba prezidenta; schůze vlády | trưng cầu dân ý.
Kdo jmenuje premiéra? | Ai bổ nhiệm thủ tướng? | prezident | Senát; občané v referendu | prezident jmenuje.
Vyberte správně. | Chọn đúng. | Hlasovalo pro to sto poslanců. | Hlasovali pro to sto poslanci.; Hlasovalo pro to sto poslancům. | sto + cách 2 số nhiều, động từ trung tính.
Které slovo je nejbližší „podle zdrojů“? | Gần nghĩa nhất? | údajně | určitě; oficiálně | údajně.
# listen
Podle průzkumu by se voleb zúčastnilo šedesát procent voličů. | Jaká by byla volební účast? | Tỉ lệ đi bầu? | šedesát procent | šestnáct procent; devadesát procent | 60 %. | Theo khảo sát, sáu mươi phần trăm cử tri sẽ đi bầu.
Sněmovna schválila zákon, nyní ho projedná Senát. | Kdo bude zákon projednávat? | Ai sẽ thảo luận tiếp? | Senát | vláda; prezident | Senát. | Hạ viện đã thông qua luật, giờ Thượng viện sẽ thảo luận.
Ministr financí údajně zvažuje rezignaci, oficiálně to ale nepotvrdil. | Je rezignace potvrzená? | Đã xác nhận chưa? | ne | ano; ano, včera | údajně, nepotvrdil. | Bộ trưởng Tài chính được cho là đang cân nhắc từ chức, nhưng chưa xác nhận chính thức.
Občané Evropské unie mohou v Česku volit v komunálních volbách. | Kde mohou občané EU volit? | Công dân EU bầu ở đâu? | v komunálních volbách | ve volbách do Senátu; ve volbě prezidenta | komunální volby. | Công dân EU có thể bầu cử địa phương ở Séc.
Dezinformace se šíří hlavně na sociálních sítích, proto ověřujte zdroje. | Co doporučuje mluvčí? | Lời khuyên? | ověřovat zdroje | nečíst zprávy; sdílet vše | ověřovat zdroje. | Tin giả lan truyền chủ yếu trên mạng xã hội, vì vậy hãy kiểm chứng nguồn tin.
# table: Ústavní orgány ČR
Orgán | Počet / funkční období | Jak vzniká
Poslanecká sněmovna | 200 poslanců / 4 roky | volby
Senát | 81 senátorů / 6 let | volby, 1/3 každé 2 roky
prezident | 1 / 5 let | přímá volba
vláda | premiér + ministři | jmenuje prezident
# table: Jazyk zpráv
Výraz | Význam
údajně, prý | chưa được xác nhận
podle zdrojů | theo nguồn tin
oficiálně potvrdil | đã xác nhận chính thức
odmítl komentovat | từ chối bình luận
# dialog: Debata o volbách
Petr: Půjdeš k volbám? | Anh có đi bầu không?
Minh: Ještě nemám občanství, takže nemůžu. Ale sleduju zpravodajství. | Tôi chưa có quốc tịch nên không bầu được. Nhưng tôi theo dõi tin tức.
Petr: Podle průzkumu má opozice náskok. | Theo thăm dò, phe đối lập đang dẫn trước.
Minh: Průzkumy ale nejsou výsledky. Rozhodne volební účast. | Nhưng thăm dò chưa phải kết quả. Tỉ lệ đi bầu mới quyết định.
Petr: To máš pravdu. A až budeš mít občanství, budeš moct kandidovat. | Đúng vậy. Khi có quốc tịch, anh còn được ứng cử nữa.
# read: Jak číst zprávy
Ne každá zpráva na internetu je pravdivá. Novináři by měli informace ověřovat alespoň ze dvou nezávislých zdrojů. Pokud článek používá slova jako „údajně“ nebo „prý“, jde o informaci, která zatím nebyla potvrzena. Čtenář by si měl všímat, kdo zprávu napsal, kdy byla zveřejněna a zda ji přinášejí i další seriózní média.
# readvi
Không phải tin nào trên mạng cũng đúng. Nhà báo nên kiểm chứng thông tin từ ít nhất hai nguồn độc lập. Nếu bài viết dùng các từ „được cho là“ hay „nghe nói“, đó là thông tin chưa được xác nhận. Người đọc nên chú ý ai viết tin, đăng khi nào và các báo uy tín khác có đưa tin không.
# rq
Z kolika zdrojů by se měla zpráva ověřit? | Kiểm chứng từ mấy nguồn? | alespoň ze dvou | z jednoho; z deseti | alespoň ze dvou.
Co znamená slovo „údajně“ ve zprávě? | „údajně“ nghĩa là? | informace není potvrzená | informace je oficiální; zpráva je stará | chưa xác nhận.
Čeho si má čtenář všímat? | Người đọc nên chú ý gì? | autora, data a dalších médií | jen titulku; počtu fotografií | ai viết, khi nào, báo khác.
`)

const environment = adultLesson({
  id: 'czb2-environment', cefr: 'B2', icon: '🌍', title: { cs: 'Životní prostředí, věda a technologie', vi: 'Môi trường, khoa học và công nghệ' },
  theory: [
    { cs: 'třídit odpad: papír (modrá), plast (žlutá), sklo (zelená/bílá), bioodpad (hnědá)', vi: 'Phân loại rác ở Séc theo màu thùng: giấy – xanh dương, nhựa – vàng, thủy tinh – xanh lá/trắng, rác hữu cơ – nâu.' },
    { cs: 'klimatická změna · skleníkové plyny · obnovitelné zdroje', vi: 'Biến đổi khí hậu, khí nhà kính, năng lượng tái tạo (mặt trời, gió, nước).' },
    { cs: 'Je třeba, aby… · Bylo by vhodné… · Domnívám se, že…', vi: 'Nêu quan điểm B2: cần phải…, sẽ là phù hợp nếu…, tôi cho rằng…' },
    { cs: 'umělá inteligence · výzkum · objev · vynález', vi: 'Khoa học – công nghệ: trí tuệ nhân tạo, nghiên cứu, phát hiện, phát minh.' },
    { cs: 'na jedné straně … na druhé straně · výhoda × nevýhoda', vi: 'Cấu trúc bài luận nêu hai mặt: một mặt… mặt khác; ưu điểm và nhược điểm.' },
  ],
  phrases: [
    { cs: 'Domnívám se, že bychom měli víc využívat veřejnou dopravu.', vi: 'Tôi cho rằng chúng ta nên dùng phương tiện công cộng nhiều hơn.' },
    { cs: 'Na jedné straně technologie šetří čas, na druhé straně nás činí závislými.', vi: 'Một mặt công nghệ tiết kiệm thời gian, mặt khác khiến ta phụ thuộc.' },
    { cs: 'Plastové lahve patří do žlutého kontejneru.', vi: 'Chai nhựa bỏ vào thùng màu vàng.' },
    { cs: 'Je třeba, aby každý začal u sebe.', vi: 'Cần mỗi người bắt đầu từ chính mình.' },
  ],
  remember: { cs: 'žlutá = plast · modrá = papír · zelená = sklo · hnědá = bio', vi: 'Domnívám se, že… · Je třeba, aby… · Na jedné straně…' },
  tip: 'Bài luận B2: mở bài nêu vấn đề – 2 đoạn ưu/nhược – kết luận có ý kiến riêng.',
}, `
# words
životní prostředí | môi trường
klimatická změna | biến đổi khí hậu
skleníkový plyn | khí nhà kính
znečištění | ô nhiễm
třídit odpad | phân loại rác
recyklace | tái chế
obnovitelné zdroje | năng lượng tái tạo
sucho | hạn hán
povodeň | lũ lụt
emise | khí thải
udržitelný | bền vững
spotřeba | sự tiêu thụ
úspora energie | tiết kiệm năng lượng
umělá inteligence | trí tuệ nhân tạo
výzkum | nghiên cứu
objev | phát hiện
vynález | phát minh
vědec | nhà khoa học
závislost | sự phụ thuộc
ochrana přírody | bảo vệ thiên nhiên
domnívat se | cho rằng
důsledek změn | hậu quả của các thay đổi
uhlíková stopa | dấu chân carbon
# easy
Plastové lahve dáváme do ___ kontejneru. | Chai nhựa bỏ thùng… | žlutého | modrého; hnědého | plast = žlutá.
Noviny a karton patří do ___ kontejneru. | Báo, bìa giấy vào thùng… | modrého | žlutého; zeleného | papír = modrá.
Sklo dáváme do ___ kontejneru. | Thủy tinh vào thùng… | zeleného | modrého; žlutého | sklo = zelená (bílá).
Slunce a vítr jsou ___ zdroje. | Mặt trời và gió là nguồn… | obnovitelné | fosilní; jaderné | obnovitelné.
Když dlouho neprší, je ___ . | Lâu không mưa là… | sucho | povodeň; mlha | sucho.
Když řeka zaplaví město, je to ___ . | Sông tràn ngập thành phố là… | povodeň | sucho; vichřice | povodeň.
Kdo dělá výzkum, je ___ . | Người làm nghiên cứu là… | vědec | soudce; zedník | vědec.
Telefon a internet jsou ___ . | Điện thoại và internet là… | vynálezy | objevy přírody; nemoci | vynález.
Opětovné použití materiálu = ___ | Tái sử dụng vật liệu = | recyklace | spotřeba; emise | recyklace.
# medium
___ se, že bychom měli šetřit vodou. | Tôi cho rằng nên tiết kiệm nước. | Domnívám | Domnívá; Domnívat | domnívám se.
Je třeba, ___ každý třídil odpad. | Cần mỗi người phân loại rác. | aby | že; kdyby | je třeba, aby.
Na jedné straně je auto pohodlné, na ___ straně znečišťuje ovzduší. | Một mặt… mặt khác… | druhé | jiné; další | na druhé straně.
Bioodpad patří do ___ popelnice. | Rác hữu cơ vào thùng… | hnědé | žluté; modré | bio = hnědá.
Snižování ___ je cílem EU. | Giảm khí thải là mục tiêu của EU. | emisí | emise; emisemi | snižování + cách 2.
Firma investuje do ___ energie. | Công ty đầu tư tiết kiệm năng lượng. | úspory | úspora; úsporou | do + cách 2.
Umělá inteligence může pomoci v ___ . | AI có thể giúp trong y học. | medicíně | medicína; medicínu | v + cách 6.
Ta firma se chová ___ , šetří přírodu. | Công ty hành xử bền vững. | udržitelně | udržitelný; udržet | trạng từ -ě.
Každý člověk má svou uhlíkovou ___ . | Mỗi người có dấu chân carbon. | stopu | stopa; stopou | mít + cách 4.
# hard
Vyberte nejvhodnější úvod argumentační eseje. | Mở bài nghị luận phù hợp nhất? | V posledních letech se stále častěji mluví o změně klimatu. | Ahoj, píšu o klimatu.; Klima je dobrý. | mở bài nêu vấn đề.
Vyberte správně. | Chọn đúng. | Je nutné, aby vláda podporovala obnovitelné zdroje. | Je nutné, že vláda podporovala obnovitelné zdroje.; Je nutné, aby vláda podporuje obnovitelné zdroje. | aby + quá khứ: podporovala.
Které tvrzení je argument PROTI elektromobilům? | Lý lẽ CHỐNG xe điện? | výroba baterií zatěžuje přírodu | nevypouštějí výfukové plyny; jsou tiché | sản xuất pin.
„Závislost na technologiích“ znamená… | Nghĩa là… | lidé bez technologií těžko fungují | technologie jsou levné; nikdo je nepoužívá | phụ thuộc.
Vyberte správně. | Chọn đúng. | Vědci objevili nový druh brouka. | Vědci vynalezli nový druh brouka.; Vědci objevily nový druh brouka. | objevit (phát hiện) – vědci → objevili.
Která věta vyjadřuje názor? | Câu nào nêu ý kiến? | Domnívám se, že recyklace nestačí. | Recyklace začala v 70. letech.; Sklo je zelené. | domnívám se = ý kiến.
Vyberte správně. | Chọn đúng. | Důsledkem sucha jsou nižší výnosy. | Důsledek sucha jsou nižší výnosy.; Důsledkem suchem jsou nižší výnosy. | cách 7 + cách 2.
Vhodný závěr eseje: | Kết luận phù hợp: | Celkově lze říci, že ochrana přírody je odpovědností nás všech. | Tak to je všechno, čau.; Nevím, co si myslet. | celkově lze říci.
# listen
Plasty patří do žlutého kontejneru, papír do modrého a sklo do zeleného. | Kam patří papír? | Giấy bỏ đâu? | do modrého | do žlutého; do zeleného | papír – modrý. | Rác nhựa vào thùng vàng, giấy vào thùng xanh dương, thủy tinh vào thùng xanh lá.
Kvůli dlouhému suchu letos klesla úroda brambor o třetinu. | Proč klesla úroda? | Vì sao mất mùa? | kvůli suchu | kvůli povodni; kvůli mrazu | sucho. | Vì hạn hán kéo dài, năm nay sản lượng khoai tây giảm một phần ba.
Domnívám se, že bychom měli víc jezdit vlakem a méně létat. | Co navrhuje mluvčí? | Người nói đề xuất gì? | víc jezdit vlakem | víc létat; jezdit autem | vlakem. | Tôi cho rằng chúng ta nên đi tàu nhiều hơn và bay ít hơn.
Vědci vyvinuli novou baterii, která se nabije za deset minut. | Jak rychle se baterie nabije? | Sạc mất bao lâu? | za deset minut | za hodinu; za den | deset minut. | Các nhà khoa học đã phát triển loại pin mới sạc đầy trong mười phút.
Na jedné straně umělá inteligence šetří čas, na druhé straně může ohrozit některá pracovní místa. | Jaká je nevýhoda AI? | Nhược điểm của AI? | může ohrozit pracovní místa | je drahá; je pomalá | ohrozit pracovní místa. | Một mặt AI tiết kiệm thời gian, mặt khác có thể đe dọa một số việc làm.
# table: Třídění odpadu
Barva | Druh odpadu | Příklad
žlutá | plasty | lahve, kelímky, fólie
modrá | papír | noviny, krabice
zelená / bílá | sklo | lahve, sklenice
hnědá | bioodpad | slupky, tráva
# table: Argumentace
Funkce | Výraz
názor | Domnívám se, že… / Podle mého názoru…
požadavek | Je třeba, aby… / Bylo by vhodné…
kontrast | Na jedné straně…, na druhé straně…
závěr | Celkově lze říci, že…
# dialog: Spor o auto
Manžel: Proč bychom měli prodat auto? Je to pohodlné. | Sao phải bán xe? Tiện mà.
Manželka: Na jedné straně ano, na druhé straně ho používáme jen o víkendu a stojí hodně peněz. | Một mặt đúng, mặt khác ta chỉ dùng cuối tuần mà tốn nhiều tiền.
Manžel: A jak pojedeme na nákup? | Thế đi chợ bằng gì?
Manželka: Autobus jezdí každých deset minut. Domnívám se, že bychom ušetřili i přírodu. | Xe buýt 10 phút một chuyến. Em cho rằng còn đỡ hại thiên nhiên.
Manžel: Tak dobře, zkusíme to měsíc bez auta. | Thôi được, thử một tháng không xe.
# read: Sucho v české krajině
V posledních letech trpí Česko častým suchem. Podle hydrologů za to může nejen nedostatek srážek, ale i způsob hospodaření s krajinou: velká pole a zpevněné plochy neudrží vodu. Odborníci proto doporučují obnovovat mokřady, sázet stromy a zachytávat dešťovou vodu. Každá domácnost může přispět například sběrem vody na zalévání zahrady.
# readvi
Những năm gần đây Séc thường xuyên bị hạn hán. Theo các nhà thủy văn, nguyên nhân không chỉ là thiếu mưa mà còn do cách sử dụng đất: cánh đồng lớn và bề mặt bê tông không giữ được nước. Vì vậy chuyên gia khuyên khôi phục vùng đất ngập nước, trồng cây và hứng nước mưa. Mỗi gia đình có thể góp phần, ví dụ hứng nước để tưới vườn.
# rq
Co kromě nedostatku srážek způsobuje sucho? | Ngoài thiếu mưa còn do đâu? | způsob hospodaření s krajinou | turisté; vysoké hory | cách sử dụng đất.
Co doporučují odborníci? | Chuyên gia khuyên gì? | obnovovat mokřady a sázet stromy | stavět víc silnic; kácet lesy | mokřady, stromy.
Jak může pomoci domácnost? | Gia đình giúp thế nào? | sbírat dešťovou vodu | víc zalévat z vodovodu; koupit bazén | sběr vody.
`)

const finance = adultLesson({
  id: 'czb2-finance', cefr: 'B2', icon: '💹', title: { cs: 'Ekonomika, finance a podnikání', vi: 'Kinh tế, tài chính và kinh doanh' },
  theory: [
    { cs: 'inflace · úroková sazba · hypotéka · úvěr · splátka', vi: 'Lạm phát, lãi suất, vay mua nhà, khoản vay, khoản trả góp. Hỏi ngân hàng: Jaká je úroková sazba a RPSN? (RPSN = chi phí vay thực tế cả năm).' },
    { cs: 'OSVČ · živnostenský list · daňové přiznání · paušální daň', vi: 'Người kinh doanh tự do (OSVČ), giấy phép kinh doanh, tờ khai thuế, thuế khoán (một khoản cố định hằng tháng gồm thuế + bảo hiểm cho người đủ điều kiện).' },
    { cs: 'plátce DPH · faktura · daňový doklad · IČO, DIČ', vi: 'Người nộp thuế GTGT, hóa đơn, chứng từ thuế, mã số doanh nghiệp (IČO) và mã số thuế (DIČ).' },
    { cs: 'příjmy − výdaje = zisk / ztráta', vi: 'Thu − chi = lãi / lỗ. Výdajový paušál: chi phí khoán tính theo phần trăm thu nhập thay vì giữ hóa đơn.' },
    { cs: 'investovat · akcie · podílové fondy · riziko a výnos', vi: 'Đầu tư: cổ phiếu, quỹ đầu tư; lợi nhuận cao thường đi kèm rủi ro cao.' },
  ],
  phrases: [
    { cs: 'Chtěla bych si sjednat schůzku ohledně hypotéky.', vi: 'Tôi muốn hẹn gặp về khoản vay mua nhà.' },
    { cs: 'Jaká je měsíční splátka a celková částka?', vi: 'Trả góp mỗi tháng bao nhiêu và tổng số tiền là bao nhiêu?' },
    { cs: 'Daňové přiznání za mě podává účetní.', vi: 'Kế toán nộp tờ khai thuế thay tôi.' },
    { cs: 'Kvůli inflaci jsme museli zvýšit ceny.', vi: 'Vì lạm phát chúng tôi phải tăng giá.' },
  ],
  remember: { cs: 'příjmy − výdaje = zisk · RPSN = skutečná cena úvěru', vi: 'Luôn hỏi RPSN và tổng số tiền phải trả, không chỉ lãi suất.' },
  tip: 'Giữ một bảng thu – chi hằng tháng của tiệm: nhìn vào là biết lãi lỗ và chuẩn bị tờ khai thuế dễ hơn.',
}, `
# words
inflace | lạm phát
úroková sazba | lãi suất
hypotéka | vay mua nhà
úvěr | khoản vay
splátka | khoản trả góp
zástava | tài sản thế chấp
příjmy | thu nhập, khoản thu
výdaje | khoản chi
zisk | lợi nhuận
ztráta | thua lỗ
daňové přiznání | tờ khai thuế
plátce DPH | người nộp thuế GTGT
paušální daň | thuế khoán
účetnictví | sổ sách kế toán
investice | khoản đầu tư
akcie | cổ phiếu
výnos | lợi suất
dluh | khoản nợ
exekuce | cưỡng chế thi hành án
rozpočet | ngân sách
tržba | doanh thu
dodavatel | nhà cung cấp
odběratel | khách mua (doanh nghiệp)
# easy
Když ceny rostou, je to ___ . | Giá tăng là… | inflace | ztráta; výnos | inflace.
Úvěr na koupi bytu = ___ | Vay mua nhà = | hypotéka | splátka; exekuce | hypotéka.
Každý měsíc platím bance ___ . | Mỗi tháng trả ngân hàng… | splátku | zisk; tržbu | splátka.
Příjmy jsou vyšší než výdaje = ___ | Thu > chi = | zisk | ztráta; dluh | zisk.
Výdaje jsou vyšší než příjmy = ___ | Chi > thu = | ztráta | zisk; výnos | ztráta.
Kdo mi prodává zboží pro firmu, je ___ . | Người bán hàng cho công ty là… | dodavatel | odběratel; plátce | dodavatel.
Kolik peněz salon dnes vydělal = ___ | Tiền tiệm thu hôm nay = | tržba | dluh; splátka | tržba.
Plán příjmů a výdajů = ___ | Kế hoạch thu chi = | rozpočet | výnos; úvěr | rozpočet.
Kdo nesplácí dluhy, může mít ___ . | Không trả nợ có thể bị… | exekuci | zisk; hypotéku | exekuce.
# medium
Jaká je ___ sazba? | Lãi suất bao nhiêu? | úroková | úroková se; úroky | úroková sazba.
Daňové přiznání za mě ___ účetní. | Kế toán nộp tờ khai thay tôi. | podává | podávám; podává se | účetní podává.
Kvůli ___ jsme museli zvýšit ceny. | Vì lạm phát… | inflaci | inflace; inflací | kvůli + cách 3.
Banka chce jako ___ náš byt. | Ngân hàng muốn lấy căn hộ làm… | zástavu | zástava; zástavou | jako + cách 4.
Investice do akcií má vyšší výnos, ale i vyšší ___ . | Đầu tư cổ phiếu lợi suất cao nhưng rủi ro cũng cao. | riziko | zisk; úrok | riziko.
OSVČ s nízkými příjmy může platit ___ daň. | Người kinh doanh thu nhập thấp có thể đóng thuế… | paušální | hypoteční; dědickou | paušální daň.
Firma s vysokým obratem musí být ___ DPH. | Công ty doanh thu cao phải là người nộp… | plátcem | plátce; plátci | být + cách 7.
Nezapomeňte na fakturu napsat ___ a DIČ. | Ghi IČO và DIČ lên hóa đơn. | IČO | PSČ; SPZ | IČO.
Celková částka úvěru je vyjádřena v ___ . | Chi phí vay thực tế thể hiện bằng… | RPSN | DPH; IČO | RPSN.
# hard
Co je nejdůležitější porovnat u dvou úvěrů? | So sánh hai khoản vay cần xem gì nhất? | RPSN a celkovou částku | jen barvu karty; jen jméno banky | RPSN.
Vyberte správně. | Chọn đúng. | Tržby za první čtvrtletí vzrostly o pět procent. | Tržby za první čtvrtletí vzrostl o pět procent.; Tržba za první čtvrtletí vzrostly o pět procent. | tržby (số nhiều) – vzrostly.
„Výdajový paušál“ znamená, že… | Nghĩa là… | výdaje se počítají procentem z příjmů | nemusím platit daně; banka platí výdaje | chi phí khoán.
Vyberte správně. | Chọn đúng. | Musíme snížit náklady, jinak skončíme ve ztrátě. | Musíme snížit náklady, jinak skončíme ve ztrátu.; Musíme snižovat náklady, jinak skončíme v ztrátě. | ve ztrátě (cách 6).
Co znamená „odběratel“? | „odběratel“ là? | firma nebo člověk, který zboží kupuje | firma, která zboží dodává; banka | khách mua.
Která investice je obecně nejméně riziková? | Đầu tư nào thường ít rủi ro nhất? | spořicí účet | akcie jedné malé firmy; kryptoměny | tài khoản tiết kiệm.
Vyberte správně. | Chọn đúng. | Daňové přiznání je nutné podat do termínu. | Daňové přiznání je nutná podat do termínu.; Daňové přiznání nutné podávat se do termínu. | je nutné + inf.
Firma má víc dluhů než majetku. Je… | Công ty nợ nhiều hơn tài sản. Là… | předlužená | zisková; plátcem DPH | předlužená = nợ quá mức.
# listen
Úroková sazba je čtyři celé dva procenta, RPSN je čtyři celé pět. | Jaké je RPSN? | RPSN bao nhiêu? | 4,5 % | 4,2 %; 5,4 % | čtyři celé pět. | Lãi suất bốn phẩy hai phần trăm, RPSN bốn phẩy năm.
Měsíční splátka hypotéky bude osmnáct tisíc korun na třicet let. | Na jak dlouho je hypotéka? | Vay bao lâu? | na třicet let | na třináct let; na dvacet let | třicet let. | Mỗi tháng trả góp vay mua nhà mười tám nghìn korun trong ba mươi năm.
Tržby salonu vzrostly, ale kvůli dražší energii klesl zisk. | Proč klesl zisk? | Vì sao lãi giảm? | kvůli dražší energii | kvůli nižším tržbám; kvůli dani | energie. | Doanh thu của tiệm tăng, nhưng vì năng lượng đắt hơn nên lợi nhuận giảm.
Daňové přiznání za vás může podat účetní, pak máte delší lhůtu. | Jaká je výhoda účetní? | Lợi ích khi có kế toán? | delší lhůta | nižší daň; žádné papíry | delší lhůta. | Kế toán có thể nộp tờ khai thuế thay bạn, khi đó bạn có hạn dài hơn.
Na faktuře chybí DIČ odběratele, prosím opravte ji. | Co chybí na faktuře? | Hóa đơn thiếu gì? | DIČ odběratele | datum; podpis dodavatele | DIČ. | Hóa đơn thiếu mã số thuế DIČ của bên mua, xin sửa lại.
# table: Základní pojmy
Pojem | Význam
příjmy − výdaje | zisk / ztráta
RPSN | skutečná roční cena úvěru
DPH | daň z přidané hodnoty
IČO / DIČ | identifikační / daňové číslo
OSVČ | osoba samostatně výdělečně činná
# table: Úvěry
Druh | Účel
hypotéka | bydlení, se zástavou nemovitosti
spotřebitelský úvěr | nákup věcí, bez zástavy
kontokorent | přečerpání účtu
leasing | pronájem auta nebo stroje s možností koupě
# dialog: V bance
Poradkyně: Dobrý den, o jakou hypotéku máte zájem? | Chào chị, chị quan tâm khoản vay mua nhà thế nào?
Lan: Potřebujeme tři miliony na byt, splatnost třicet let. | Chúng tôi cần ba triệu mua căn hộ, trả trong ba mươi năm.
Poradkyně: Při fixaci na pět let vychází úroková sazba 4,2 %, měsíční splátka zhruba patnáct tisíc. | Cố định lãi 5 năm thì lãi suất 4,2 %, trả mỗi tháng khoảng mười lăm nghìn.
Lan: A jaké je RPSN a celková částka, kterou zaplatíme? | Còn RPSN và tổng số tiền phải trả?
Poradkyně: RPSN je 4,5 %. Celkovou částku vám připravím v nabídce. | RPSN là 4,5 %. Tổng số tiền tôi sẽ ghi trong bản chào.
# read: Podnikání na živnostenský list
Kdo chce v Česku podnikat jako OSVČ, potřebuje živnostenské oprávnění. Podnikatel si musí vést evidenci příjmů a výdajů, platit zálohy na sociální a zdravotní pojištění a jednou ročně podat daňové přiznání. Mnoho drobných podnikatelů využívá paušální daň, kdy platí jednu měsíční částku a nemusí podávat přiznání. Pro podnikatele s vyššími příjmy se však paušální režim nemusí vyplatit.
# readvi
Ai muốn kinh doanh tự do ở Séc cần có giấy phép kinh doanh. Người kinh doanh phải ghi chép thu chi, đóng tạm ứng bảo hiểm xã hội và y tế, và mỗi năm nộp một lần tờ khai thuế. Nhiều người kinh doanh nhỏ dùng thuế khoán: đóng một khoản cố định mỗi tháng và không phải nộp tờ khai. Tuy nhiên với người thu nhập cao hơn, chế độ khoán có thể không có lợi.
# rq
Co potřebuje OSVČ? | Người kinh doanh tự do cần gì? | živnostenské oprávnění | hypotéku; pracovní smlouvu | giấy phép kinh doanh.
Jak často se podává daňové přiznání? | Bao lâu nộp tờ khai một lần? | jednou ročně | každý měsíc; jednou za pět let | jednou ročně.
Co je výhodou paušální daně? | Lợi ích của thuế khoán? | jedna měsíční platba a žádné přiznání | žádné platby; vyšší důchod zdarma | một khoản cố định, không tờ khai.
`)

export const B2 = [participles, condPast, wordForm, connect, formal, idioms, work, media, environment, finance]
