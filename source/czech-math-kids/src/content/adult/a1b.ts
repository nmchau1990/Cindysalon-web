// A1 – bài bổ sung: tính từ, quần áo – màu sắc, thời tiết, một ngày của tôi (động từ „se“), thời gian rảnh
import { adultLesson } from './engine'

const adj = adultLesson({
  id: 'cza1-adj', cefr: 'A1', icon: '🎨', title: { cs: 'Ten, ta, to – rod a přídavná jména', vi: 'Giống của danh từ và tính từ' },
  theory: [
    { cs: 'ten muž · ta žena · to dítě', vi: 'Danh từ Séc có 3 giống: đực (ten), cái (ta), trung (to). Nhìn đuôi để đoán: phụ âm → thường đực; -a → cái; -o, -e, -í → thường trung.' },
    { cs: 'nový dům · nová kuchyně · nové auto', vi: 'Tính từ đổi đuôi theo giống: -ý (đực), -á (cái), -é (trung). Một số tính từ đuôi -í giữ nguyên: moderní dům, moderní kuchyně.' },
    { cs: 'Ten byt je velký. Ta taška je drahá.', vi: 'Tính từ có thể đứng sau „je“: Căn hộ lớn. Cái túi đắt.' },
    { cs: 'Jaký je? – Je hezký / ošklivý / velký / malý.', vi: 'Hỏi tính chất: Jaký (đực), Jaká (cái), Jaké (trung)?' },
  ],
  phrases: [
    { cs: 'Ten střih je moc hezký.', vi: 'Kiểu tóc này đẹp lắm.' },
    { cs: 'Ta barva je moc tmavá.', vi: 'Màu đó tối quá.' },
    { cs: 'Máte to v jiné velikosti?', vi: 'Có cỡ khác không?' },
  ],
  remember: { cs: 'ten nový · ta nová · to nové', vi: 'Đực -ý · cái -á · trung -é (tính từ -í không đổi)' },
  tip: 'Khi học danh từ mới, học kèm „ten/ta/to“: ten stůl, ta židle, to okno. Sau này đổi đuôi sẽ dễ hơn nhiều.',
  mistakes: ['„Nový auto“ → đúng „nové auto“ (auto là giống trung).', '„Ten kniha“ → đúng „ta kniha“.'],
}, `
# words
nový | mới | | novější · nejnovější
starý | cũ, già | | starší · nejstarší
velký | to, lớn | | větší · největší
malý | nhỏ | | menší · nejmenší
hezký | đẹp | | hezčí · nejhezčí
ošklivý | xấu | | ošklivější · nejošklivější
drahý | đắt | | dražší · nejdražší
levný | rẻ | | levnější · nejlevnější
dobrý | tốt, ngon | | lepší · nejlepší
špatný | tồi, xấu | | horší · nejhorší
dlouhý | dài | | delší · nejdelší
krátký | ngắn | | kratší · nejkratší
teplý | ấm | | teplejší · nejteplejší
studený | lạnh | | studenější · nejstudenější
čistý | sạch | | čistší · nejčistší
špinavý | bẩn | | špinavější · nejšpinavější
rychlý | nhanh | | rychlejší · nejrychlejší
pomalý | chậm | | pomalejší · nejpomalejší
moderní | hiện đại | | modernější · nejmodernější
těžký | nặng, khó | | těžší · nejtěžší
lehký | nhẹ, dễ | | lehčí · nejlehčí
plný | đầy | | plnější · nejplnější
prázdný | trống, rỗng | | prázdnější · nejprázdnější
# easy
___ muž | (người) đàn ông | ten | ta; to | muž – giống đực.
___ žena | (người) phụ nữ | ta | ten; to | žena – giống cái.
___ auto | ô tô | to | ten; ta | auto – giống trung.
___ kniha | quyển sách | ta | ten; to | -a → giống cái.
___ stůl | cái bàn | ten | ta; to | phụ âm → giống đực.
___ okno | cửa sổ | to | ta; ten | -o → giống trung.
nov___ byt | căn hộ mới | ý | á; é | Giống đực → -ý.
nov___ taška | túi mới | á | ý; é | Giống cái → -á.
nov___ kolo | xe đạp mới | é | ý; á | Giống trung → -é.
Opak slova „velký“ je ___. | Trái nghĩa với „velký“ là ___. | malý | starý; drahý | velký ↔ malý.
# medium
Ta polévka je ___. (dobrý) | Món súp ___. | dobrá | dobrý; dobré | polévka – giống cái.
To kafe je ___. (studený) | Cà phê ___. | studené | studený; studená | kafe – giống trung.
Ten film byl ___. (dlouhý) | Bộ phim ___. | dlouhý | dlouhá; dlouhé | film – giống đực.
Máme ___ kuchyni. (moderní) | Chúng tôi có bếp ___. | moderní | moderná; moderný | Tính từ -í không đổi.
___ je ten dům? – Starý. | Ngôi nhà ___? – Cũ. | Jaký | Jaká; Jaké | dům – đực → Jaký.
___ je ta ulice? – Dlouhá. | Con phố ___? – Dài. | Jaká | Jaký; Jaké | ulice – cái → Jaká.
Opak slova „drahý“ je ___. | Trái nghĩa „drahý“ là ___. | levný | těžký; krátký | drahý ↔ levný.
Opak slova „čistý“ je ___. | Trái nghĩa „čistý“ là ___. | špinavý | prázdný; starý | čistý ↔ špinavý.
Ta taška je ___, nemůžu ji nést. | Cái túi ___, tôi không xách nổi. | těžká | lehká; levná | těžký = nặng.
Ten vlak je ___, jede jen 40 km/h. | Tàu ___, chỉ chạy 40 km/h. | pomalý | rychlý; moderní | pomalý = chậm.
# hard
Vyberte správně. | Chọn đúng. | To je nové kadeřnictví. | To je nový kadeřnictví.; To je nová kadeřnictví. | kadeřnictví – trung → nové.
Vyberte správně. | Chọn đúng. | Ta kancelář je malá. | Ten kancelář je malý.; To kancelář je malé. | kancelář – giống cái (ngoại lệ).
Které slovo je ženského rodu? | Từ nào giống cái? | místnost | most; město | Đuôi -ost → giống cái.
Které slovo je středního rodu? | Từ nào giống trung? | nádraží | náměstek; nádrž | -í → thường giống trung.
Pokoj je ___, nikdo v něm není. | Phòng ___, không có ai. | prázdný | plný; špinavý | prázdný = trống.
Je to ___ úkol, udělám ho za minutu. | Bài này ___, một phút là xong. | lehký | těžký; dlouhý | lehký = dễ.
# listen
Ten nový telefon je moc drahý. | Jaký je telefon? | Điện thoại thế nào? | drahý | levný; starý | moc drahý. | Chiếc điện thoại mới đó đắt quá.
Bydlíme v malém, ale moderním bytě. | Jaký je byt? | Căn hộ thế nào? | malý a moderní | velký a starý; malý a starý | malém, ale moderním. | Chúng tôi sống trong căn hộ nhỏ nhưng hiện đại.
Ta polévka je studená, prosím ohřát. | Co je s polévkou? | Súp bị sao? | je studená | je slaná; je drahá | studená = nguội. | Bát súp này nguội rồi, xin hâm nóng lại.
Ten film byl dlouhý a nudný. | Jaký byl film? | Phim thế nào? | dlouhý a nudný | krátký a zábavný; dobrý | dlouhý, nudný. | Bộ phim đó dài và chán.
Auto je čisté, ale kolo je špinavé. | Co je špinavé? | Cái gì bẩn? | kolo | auto; byt | kolo je špinavé. | Ô tô thì sạch nhưng xe đạp thì bẩn.
# table: Rod a přídavné jméno
Rod | ten / ta / to | přídavné jméno | příklad
mužský | ten | -ý | ten nový telefon
ženský | ta | -á | ta nová taška
střední | to | -é | to nové auto
všechny rody | – | -í (měkké) | moderní byt / kuchyně / auto
# table: Jak poznat rod
Konec slova | Rod | Příklad
souhláska | většinou mužský | dům, stůl, telefon
-a | ženský (kromě táta, kolega) | žena, káva, taška
-e / -ost | často ženský | kuchyně, místnost
-o | střední | auto, okno, pivo
-í | často střední | nádraží, náměstí
# dialog: V obchodě s nábytkem
Prodavač: Hledáte něco? | Anh tìm gì ạ?
Duy: Hledám nový stůl do kuchyně. | Tôi tìm bàn mới cho bếp.
Prodavač: Tenhle je moderní a levný. | Cái này hiện đại và rẻ.
Duy: Je moc malý. Máte větší? | Nhỏ quá. Có cái lớn hơn không?
Prodavač: Ano, ten bílý je velký, ale je dražší. | Có, cái màu trắng lớn, nhưng đắt hơn.
Duy: Vezmu si ten bílý. | Tôi lấy cái trắng.
# read: Náš nový byt
Máme nový byt. Je malý, ale moderní a světlý. Kuchyně je nová a obývák je velký. Ložnice je malá, ale tichá. Koupelna je stará, ale čistá. Nájem je drahý, ale byt je blízko školy.
# readvi
Chúng tôi có căn hộ mới. Nhỏ, nhưng hiện đại và sáng sủa. Bếp mới và phòng khách rộng. Phòng ngủ nhỏ nhưng yên tĩnh. Phòng tắm cũ nhưng sạch. Tiền thuê đắt nhưng căn hộ gần trường.
# rq
Jaká je koupelna? | Phòng tắm thế nào? | stará, ale čistá | nová; špinavá | stará, ale čistá.
Jaký je obývák? | Phòng khách thế nào? | velký | malý; tmavý | obývák je velký.
Proč je byt dobrý, i když je drahý? | Vì sao căn hộ tốt dù đắt? | je blízko školy | je velký; je levný | blízko školy.
`)

const clothes = adultLesson({
  id: 'cza1-clothes', cefr: 'A1', icon: '👕', title: { cs: 'Oblečení a barvy', vi: 'Quần áo và màu sắc' },
  theory: [
    { cs: 'Mám na sobě modré tričko a černé kalhoty.', vi: '„Mít na sobě“ = đang mặc. Màu là tính từ, đổi đuôi theo giống: modrý svetr, modrá bunda, modré tričko.' },
    { cs: 'Jakou máte velikost? – S, M, L, XL / 38, 40', vi: 'Cỡ quần áo. Giày: Jakou máte velikost bot? – 42.' },
    { cs: 'Můžu si to vyzkoušet? – Kabinky jsou vzadu.', vi: 'Thử đồ: vyzkoušet. Phòng thử: kabinka.' },
    { cs: 'Je mi to malé / velké. Sedí mi to.', vi: 'Nó chật/rộng với tôi. Nó vừa với tôi.' },
  ],
  phrases: [
    { cs: 'Hledám zimní bundu pro syna.', vi: 'Tôi tìm áo khoác mùa đông cho con trai.' },
    { cs: 'Máte to v jiné barvě?', vi: 'Có màu khác không?' },
    { cs: 'Je mi to trochu malé, máte větší?', vi: 'Hơi chật, có cỡ lớn hơn không?' },
    { cs: 'Můžu to vrátit, když to nebude sedět?', vi: 'Nếu không vừa tôi trả lại được không?' },
  ],
  remember: { cs: 'Mám na sobě… · Můžu si to vyzkoušet?', vi: 'Màu đổi đuôi: černý svetr / černá bunda / černé tričko' },
  tip: 'Buổi sáng khi mặc đồ, nói thầm: „Dnes mám na sobě…“. Rất nhanh nhớ từ.',
}, `
# words
tričko | áo phông | 👕 | s. · trička · cách 2 sn. triček
košile | áo sơ mi | 👔 | ž. · košile
svetr | áo len | 🧶 | m. · svetry
bunda | áo khoác | 🧥 | ž. · bundy
kabát | áo măng tô | | m. · kabáty
kalhoty | quần dài | 👖 | ž. · chỉ có số nhiều · cách 2 kalhot
sukně | chân váy | | ž. · sukně
šaty | váy liền | 👗 | m. · chỉ có số nhiều · cách 2 šatů
boty | giày | 👟 | ž. số nhiều · số ít bota
ponožky | tất | 🧦 | ž. số nhiều · số ít ponožka
čepice | mũ len | | ž. · čepice
rukavice | găng tay | 🧤 | ž. · rukavice
šála | khăn quàng | 🧣 | ž. · šály
deštník | ô (dù) | ☂️ | m. · deštníky
černý | màu đen | ⚫ | tính từ · černá · černé
bílý | màu trắng | ⚪ | tính từ · bílá · bílé
červený | màu đỏ | 🔴 | tính từ · červená · červené
modrý | xanh dương | 🔵 | tính từ · modrá · modré
zelený | xanh lá | 🟢 | tính từ · zelená · zelené
žlutý | màu vàng | 🟡 | tính từ · žlutá · žluté
hnědý | màu nâu | 🟤 | tính từ · hnědá · hnědé
šedý | màu xám | | tính từ · šedá · šedé
růžový | màu hồng | | tính từ · růžová · růžové
velikost | cỡ | | ž. · velikosti
vyzkoušet | thử (đồ) | | dok. · vyzkouším · nedok. zkoušet
# easy
Na nohy si dáme ___. | Đi vào chân là ___. | boty | rukavice; čepice | boty = giày.
Na ruce v zimě nosíme ___. | Mùa đông đeo vào tay ___. | rukavice | ponožky; šálu | rukavice.
Když prší, potřebuju ___. | Trời mưa tôi cần ___. | deštník | sukni; tričko | deštník.
Na hlavu v zimě: ___. | Đội đầu mùa đông: ___. | čepice | košile; kalhoty | čepice.
Barva nebe je ___. | Màu bầu trời là ___. | modrá | zelená; hnědá | nebe je modré.
Barva trávy je ___. | Màu cỏ là ___. | zelená | červená; bílá | tráva je zelená.
Barva sněhu je ___. | Màu tuyết là ___. | bílá | černá; žlutá | sníh je bílý.
Jahody jsou ___. | Dâu tây màu ___. | červené | modré; šedé | červené.
„Velikost M“ je ___. | „Cỡ M“ là ___. | střední | malá; velmi velká | S malá, M střední, L velká.
Šaty nosí většinou ___. | Váy liền thường ai mặc? | ženy | muži; jen děti | šaty.
# medium
Mám ___ tričko. (bílý) | Tôi có áo phông ___. | bílé | bílý; bílá | tričko – trung → bílé.
Mám ___ bundu. (černý) | Tôi có áo khoác ___. | černou | černý; černá | Cách 4 giống cái → -ou.
Mám ___ svetr. (zelený) | Tôi có áo len ___. | zelený | zelenou; zelené | svetr – đực vật → giữ.
Můžu si to ___? | Tôi thử được không? | vyzkoušet | vyprat; vyhodit | vyzkoušet = thử.
Kalhoty jsou mi ___, potřebuju větší. | Quần ___, cần cỡ lớn hơn. | malé | velké; drahé | malé = chật.
Ty boty mi ___. Beru je. | Đôi giày này ___. Tôi lấy. | sedí | prší; leží | sedět = vừa.
Jakou máte ___ bot? – 39. | Anh/chị cỡ giày ___? – 39. | velikost | barvu; cenu | velikost bot.
V zimě nosím ___ a šálu. | Mùa đông tôi mặc ___ và khăn. | kabát | plavky; sandály | kabát = áo măng tô.
Muž do práce v kanceláři nosí ___. | Đàn ông đi làm văn phòng mặc ___. | košili | plavky; šaty | košile.
Bílá + černá = ___ | Trắng + đen = ___ | šedá | hnědá; růžová | šedá = xám.
# hard
Vyberte správně. | Chọn đúng. | Mám na sobě modré kalhoty. | Mám na sobě modrý kalhoty.; Mám na sobě modrá kalhoty. | kalhoty – số nhiều → modré.
Vyberte správně. | Chọn đúng. | Hledám červenou sukni. | Hledám červená sukně.; Hledám červený sukni. | sukně → sukni, -á → -ou.
„Výprodej – sleva 50 %“: tričko stálo 400 Kč. Kolik stojí teď? | Giảm 50 %: áo 400 Kč giờ còn bao nhiêu? | 200 Kč | 350 Kč; 50 Kč | 400 / 2.
Prodavačka: „Kabinky jsou vzadu vpravo.“ Co tam uděláte? | Ở đó bạn làm gì? | vyzkouším si oblečení | zaplatím; vrátím zboží | kabinka = phòng thử.
„Zboží lze vrátit do 30 dnů s účtenkou.“ znamená… | Câu này nghĩa là… | trả hàng trong 30 ngày, cần hóa đơn | giảm giá 30 %; đổi miễn phí không cần hóa đơn | vrátit = trả lại.
Které slovo je vždy v množném čísle? | Từ nào luôn ở số nhiều? | kalhoty | sukně; bunda | kalhoty (cái quần) luôn số nhiều.
# listen
Hledám zimní bundu pro syna, velikost sto čtyřicet. | Co hledá? | Tìm gì? | zimní bundu | zimní boty; čepici | bundu = áo khoác. | Tôi tìm áo khoác mùa đông cho con trai, cỡ 140.
Ty černé boty mi jsou malé, máte čtyřicet dva? | Jakou velikost chce? | Muốn cỡ mấy? | 42 | 40; 24 | čtyřicet dva. | Đôi giày đen này hơi chật, có cỡ 42 không?
Ta červená sukně je ve slevě, stojí jen tři sta korun. | Kolik stojí sukně? | Váy giá bao nhiêu? | 300 Kč | 30 Kč; 3 000 Kč | tři sta. | Chiếc váy đỏ đó đang giảm giá, chỉ ba trăm korun.
Dneska mám na sobě bílou košili a modré kalhoty. | Jakou barvu má košile? | Áo sơ mi màu gì? | bílou | modrou; černou | bílou košili. | Hôm nay tôi mặc áo sơ mi trắng và quần xanh.
Venku prší, nezapomeň si deštník. | Co si nemá zapomenout? | Không được quên gì? | deštník | rukavice; klíče | deštník = ô. | Ngoài trời đang mưa, đừng quên ô nhé.
# table: Barvy podle rodu
mužský (ten svetr) | ženský (ta bunda) | střední (to tričko) | množné (ty boty)
černý | černá | černé | černé
bílý | bílá | bílé | bílé
modrý | modrá | modré | modré
červený | červená | červené | červené
# dialog: V obchodě s oblečením
Prodavačka: Můžu vám pomoct? | Tôi giúp gì được ạ?
Linh: Hledám svetr pro manžela, velikost L. | Tôi tìm áo len cho chồng, cỡ L.
Prodavačka: Máme modrý a šedý. | Có màu xanh và màu xám.
Linh: Ten šedý je hezký. Kolik stojí? | Cái xám đẹp. Giá bao nhiêu?
Prodavačka: Šest set devadesát. Dnes je sleva dvacet procent. | 690. Hôm nay giảm 20 %.
Linh: Výborně, beru ho. Můžu ho vrátit, když nebude sedět? | Tuyệt, tôi lấy. Không vừa thì trả được không?
Prodavačka: Ano, do třiceti dnů s účtenkou. | Được, trong 30 ngày, kèm hóa đơn.
# read: Co si vzít na hory
Na hory si vezměte teplé oblečení. Potřebujete zimní bundu, svetr, čepici, rukavice a šálu. Nezapomeňte pevné boty a teplé ponožky. Na večer v hotelu stačí tričko a pohodlné kalhoty. Když prší, hodí se pláštěnka.
# readvi
Lên núi hãy mang đồ ấm. Bạn cần áo khoác mùa đông, áo len, mũ, găng tay và khăn quàng. Đừng quên giày chắc chắn và tất ấm. Buổi tối ở khách sạn chỉ cần áo phông và quần thoải mái. Khi mưa thì nên có áo mưa.
# rq
Co si vzít na nohy? | Mang gì cho chân? | pevné boty a teplé ponožky | sandály; jen ponožky | pevné boty a teplé ponožky.
Co stačí večer v hotelu? | Tối ở khách sạn cần gì? | tričko a pohodlné kalhoty | zimní bunda; šaty | tričko a kalhoty.
Co se hodí, když prší? | Khi mưa nên có gì? | pláštěnka | čepice; šála | pláštěnka = áo mưa.
`)

const weather = adultLesson({
  id: 'cza1-weather', cefr: 'A1', icon: '🌦️', title: { cs: 'Počasí a roční období', vi: 'Thời tiết và các mùa' },
  theory: [
    { cs: 'Jaké je dnes počasí? – Je hezky / ošklivo / teplo / zima.', vi: 'Hỏi thời tiết. Trả lời bằng trạng từ (-o, -y): hezky, ošklivo, teplo, horko, chladno, zima (lạnh).' },
    { cs: 'Prší. Sněží. Fouká vítr. Svítí slunce.', vi: 'Hiện tượng thời tiết dùng động từ: mưa, tuyết rơi, gió thổi, nắng.' },
    { cs: 'jaro, léto, podzim, zima · na jaře, v létě, na podzim, v zimě', vi: '4 mùa và cách nói „vào mùa…“.' },
    { cs: 'Je pět stupňů. Je minus deset.', vi: 'Nhiệt độ: Je … stupňů (độ). Dưới 0: minus.' },
  ],
  phrases: [
    { cs: 'Zítra má pršet.', vi: 'Ngày mai trời sẽ mưa (theo dự báo).' },
    { cs: 'Je mi zima.', vi: 'Tôi thấy lạnh.' },
    { cs: 'V létě je tady horko, v zimě často sněží.', vi: 'Mùa hè ở đây nóng, mùa đông hay có tuyết.' },
  ],
  remember: { cs: 'Je teplo / zima · Prší · Sněží', vi: 'na jaře · v létě · na podzim · v zimě' },
  tip: 'Mỗi sáng xem dự báo thời tiết bằng tiếng Séc (ứng dụng ČHMÚ, iRozhlas) và nói 1 câu về thời tiết hôm nay.',
}, `
# words
počasí | thời tiết | 🌤️ | s. · không số nhiều
slunce | mặt trời | ☀️ | s. · cách 2 slunce
déšť | mưa | 🌧️ | m. · cách 2 deště · deště
sníh | tuyết | ❄️ | m. · cách 2 sněhu
vítr | gió | 💨 | m. · cách 2 větru · větry
mrak | mây | ☁️ | m. · mraky
bouřka | dông bão | ⛈️ | ž. · bouřky · cách 2 sn. bouřek
mlha | sương mù | 🌫️ | ž. · mlhy
led | băng | 🧊 | m. · cách 2 ledu · ledy
teplo | ấm | | s. · cách 2 tepla · không số nhiều
horko | nóng | | s. · cách 2 horka
chladno | se lạnh, mát
zima | lạnh / mùa đông | | ž. · zimy
jaro | mùa xuân | 🌸 | s. · jara
léto | mùa hè | 🏖️ | s. · léta
podzim | mùa thu | 🍂 | m. · cách 2 podzimu · podzimy
stupeň | độ (nhiệt) | | m. · cách 2 stupně · stupně
předpověď | dự báo | | ž. · předpovědi
pršet | mưa (động từ) | | nedok. · prší (chỉ ngôi 3)
sněžit | tuyết rơi | | nedok. · sněží (chỉ ngôi 3)
foukat | thổi | | nedok. · fouká (vítr) · dok. fouknout
svítit | chiếu sáng | | nedok. · svítím
deštník | cái ô | | m. · deštníky
# easy
Venku padá voda z nebe. ___. | Nước rơi từ trời xuống. ___. | Prší. | Sněží.; Fouká. | pršet = mưa.
Venku padá sníh. ___. | Tuyết rơi. ___. | Sněží. | Prší.; Svítí. | sněžit.
Je 35 °C. Je ___. | 35 độ. Trời ___. | horko | zima; chladno | horko = nóng.
Je −5 °C. Je ___. | −5 độ. Trời ___. | zima | horko; teplo | zima = lạnh.
Vánoce jsou ___. | Giáng sinh vào ___. | v zimě | v létě; na jaře | Tháng 12 = mùa đông.
Červenec a srpen jsou ___. | Tháng 7, 8 là ___. | v létě | na podzim; v zimě | léto.
Září, říjen, listopad = ___ | Tháng 9, 10, 11 = ___ | podzim | jaro; léto | podzim.
Březen, duben, květen = ___ | Tháng 3, 4, 5 = ___ | jaro | zima; podzim | jaro.
Když prší, beru si ___. | Trời mưa tôi lấy ___. | deštník | čepici; brýle | deštník.
Na nebi jsou ___, bude pršet. | Trên trời có ___, sắp mưa. | mraky | slunce; hvězdy | mraky = mây.
# medium
Jaké je dnes ___? | Hôm nay ___ thế nào? | počasí | podzim; slunce | počasí.
___ mi zima. | Tôi thấy lạnh. | Je | Jsem; Mám | Je mi zima (không nói „jsem zima“).
Zítra má ___. (pršet) | Mai trời sẽ ___. | pršet | prší; pršelo | má + nguyên thể = theo dự báo.
Včera ___. (sněžit) | Hôm qua ___. | sněžilo | sněží; bude sněžit | Quá khứ: sněžilo.
Zítra ___ teplo. (být) | Mai trời ___ ấm. | bude | je; bylo | Tương lai: bude.
Fouká silný ___. | Gió thổi mạnh. | vítr | déšť; led | vítr = gió.
Listí padá ___. | Lá rụng vào ___. | na podzim | na jaře; v létě | na podzim = mùa thu.
Na silnici je ___, jezděte opatrně. | Trên đường có ___, lái cẩn thận. | led | slunce; teplo | led = băng.
Ráno je ___, není nic vidět. | Sáng có ___, không thấy gì. | mlha | horko; vítr | mlha = sương mù.
„Předpověď počasí“ je… | „Předpověď počasí“ là… | dự báo thời tiết | nhiệt độ; khí hậu | předpověď.
# hard
Vyberte správně. | Chọn đúng. | V zimě je u nás zima a často sněží. | V zimě jsem zima a často sněžím.; V zimu je zima. | v zimě; je zima; sněží.
Vyberte správně. | Chọn đúng. | Na jaře je teplo. | V jaro je teplo.; Na jaro je teplo. | na jaře.
„Hrozí bouřky a silný vítr.“ Co uděláte? | Cảnh báo dông và gió mạnh. Bạn làm gì? | zůstanu doma, schovám věci z balkonu | půjdu se koupat; pověsím prádlo ven | hrozí = có nguy cơ.
„Odpoledne se vyjasní.“ znamená… | Câu này nghĩa là… | chiều trời quang | chiều mưa; chiều có tuyết | vyjasnit se = quang đãng.
„Teploty klesnou pod nulu.“ znamená… | Câu này nghĩa là… | nhiệt độ xuống dưới 0 | nhiệt độ lên 30; trời nóng hơn | klesnout = giảm.
Ve kterém měsíci je v Česku nejtepleji? | Tháng nào ở Séc nóng nhất? | v červenci | v lednu; v říjnu | Thường tháng 7.
# listen
Zítra bude slunečno, teploty kolem dvaceti pěti stupňů. | Jaká bude teplota? | Nhiệt độ bao nhiêu? | kolem 25 °C | kolem 15 °C; kolem 5 °C | dvaceti pěti. | Ngày mai trời nắng, nhiệt độ khoảng hai mươi lăm độ.
Odpoledne bude pršet, vezměte si deštník. | Kdy bude pršet? | Khi nào mưa? | odpoledne | ráno; v noci | odpoledne. | Buổi chiều sẽ mưa, hãy mang theo ô.
V noci bude mrznout, na silnicích může být led. | Co může být na silnicích? | Trên đường có thể có gì? | led | mlha; sníh a voda | led = băng. | Đêm nay sẽ có băng giá, đường có thể đóng băng.
Na horách napadlo dvacet centimetrů sněhu. | Kolik sněhu napadlo? | Tuyết rơi bao nhiêu? | 20 cm | 2 cm; 12 cm | dvacet centimetrů. | Trên núi tuyết rơi dày hai mươi phân.
Je mi zima, zavři prosím okno. | Proč chce zavřít okno? | Tại sao muốn đóng cửa sổ? | je mu zima | prší; je hluk | je mi zima. | Tôi lạnh, đóng giúp cửa sổ với.
# table: Počasí – jak to říct
Jev | Přítomnost | Minulost | Budoucnost
déšť | prší | pršelo | bude pršet
sníh | sněží | sněžilo | bude sněžit
slunce | svítí slunce | svítilo slunce | bude svítit slunce
teplota | je teplo | bylo teplo | bude teplo
# table: Roční období
Období | Kdy? | Měsíce
jaro | na jaře | březen, duben, květen
léto | v létě | červen, červenec, srpen
podzim | na podzim | září, říjen, listopad
zima | v zimě | prosinec, leden, únor
# dialog: Jaké bude počasí?
Manžel: Jaké má být zítra počasí? | Mai thời tiết thế nào?
Manželka: Ráno mlha, odpoledne slunečno, dvacet stupňů. | Sáng sương mù, chiều nắng, 20 độ.
Manžel: Tak pojedeme k jezeru? | Vậy mình đi hồ nhé?
Manželka: Dobře, ale večer má být bouřka. | Được, nhưng tối có dông.
Manžel: Vrátíme se do šesti. | Mình về trước 6 giờ.
# read: Předpověď počasí
Zítra bude v jižních Čechách polojasno. Ráno místy mlhy. Odpoledne teploty 18 až 22 °C. Večer na horách přeháňky. V neděli se ochladí, teploty kolem 12 °C a bude foukat silný vítr.
# readvi
Ngày mai ở Nam Bohemia trời ít mây. Sáng có sương mù vài nơi. Chiều nhiệt độ 18–22 °C. Tối trên núi có mưa rào. Chủ nhật trời lạnh hơn, khoảng 12 °C, gió mạnh.
# rq
Jaké bude ráno? | Buổi sáng thế nào? | místy mlhy | bouřky; sníh | místy mlhy.
Jaká bude teplota odpoledne? | Chiều bao nhiêu độ? | 18–22 °C | 12 °C; 30 °C | 18 až 22.
Co bude v neděli? | Chủ nhật thế nào? | ochladí se a bude foukat vítr | bude horko; bude sněžit | ochladí se.
`)

const day = adultLesson({
  id: 'cza1-day', cefr: 'A1', icon: '⏰', title: { cs: 'Můj den – slovesa se „se“', vi: 'Một ngày của tôi – động từ có „se“' },
  theory: [
    { cs: 'vstávat, mýt se, oblékat se, snídat, odpočívat', vi: 'Hoạt động hằng ngày. Nhiều động từ đi với „se“ (tự làm cho mình): mýt se (tắm rửa), oblékat se (mặc đồ), učit se (học).' },
    { cs: 'Myju se. → Já se myju. · Ráno se myju.', vi: '„se“ đứng ở vị trí thứ 2 trong câu: Ráno se myju. Ne: „Ráno myju se“.' },
    { cs: 'se × si: Myju se. × Myju si ruce.', vi: '„se“ = chính mình; „si“ = cho mình (có tân ngữ): Tôi rửa tay (cho mình) → myju si ruce. Dám si kávu.' },
    { cs: 'obvykle, vždycky, často, někdy, nikdy', vi: 'Tần suất: thường, luôn, hay, đôi khi, không bao giờ (nikdy + phủ định: Nikdy nesnídám).' },
  ],
  phrases: [
    { cs: 'Vstávám v šest a hned se sprchuju.', vi: 'Tôi dậy lúc 6 giờ và tắm ngay.' },
    { cs: 'V poledne mám pauzu na oběd.', vi: 'Trưa tôi nghỉ ăn trưa.' },
    { cs: 'Večer se dívám na televizi a odpočívám.', vi: 'Tối tôi xem TV và nghỉ ngơi.' },
    { cs: 'Nikdy nesnídám, jen piju kávu.', vi: 'Tôi không bao giờ ăn sáng, chỉ uống cà phê.' },
  ],
  remember: { cs: 'Ráno se myju. · Myju si ruce.', vi: '„se/si“ đứng thứ 2 trong câu. Nikdy + động từ phủ định.' },
  tip: 'Kể lại một ngày của mình (8–10 câu) và ghi âm. Đây là câu hỏi rất hay gặp trong phần nói của bài thi.',
  mistakes: ['„Já myju“ khi muốn nói „tôi tắm rửa“ → phải có „se“: „Já se myju“.', '„Nikdy snídám“ → đúng „Nikdy nesnídám“.'],
}, `
# words
vstávat | thức dậy | ⏰ | nedok. · vstávám · dok. vstát (vstanu)
mýt se | tắm rửa | | nedok. · myju se/myji se · dok. umýt se
sprchovat se | tắm vòi sen | 🚿 | nedok. · sprchuju se/sprchuji se · dok. osprchovat se
čistit si zuby | đánh răng | 🪥 | nedok. · čistím si · dok. vyčistit si
oblékat se | mặc quần áo | | nedok. · oblékám se · dok. obléknout se (obléknu se)
snídat | ăn sáng | 🥐 | nedok. · snídám · dok. nasnídat se
obědvat | ăn trưa | | nedok. · obědvám · dok. naobědvat se
večeřet | ăn tối | | nedok. · večeřím · dok. navečeřet se
odpočívat | nghỉ ngơi | 🛋️ | nedok. · odpočívám · dok. odpočinout si
dívat se | xem | 📺 | nedok. · dívám se · dok. podívat se
učit se | học | 📚 | nedok. · učím se · dok. naučit se
chodit spát | đi ngủ | 😴 | nedok. · chodím spát (thường xuyên) · một lần: jít spát
vařit | nấu ăn | | nedok. · vařím · dok. uvařit
uklízet | dọn dẹp | 🧹 | nedok. · uklízím · dok. uklidit
nakupovat | mua sắm | 🛒 | nedok. · nakupuju/nakupuji · dok. nakoupit
obvykle | thường thường
vždycky | luôn luôn
často | hay, thường xuyên
někdy | đôi khi
nikdy | không bao giờ
pauza | giờ nghỉ | | ž. · pauzy
ráno | buổi sáng | | s. · rána · cách 2 rána
# easy
Ráno ___ v šest. | Sáng tôi ___ lúc 6 giờ. | vstávám | spím; večeřím | vstávat = dậy.
Ráno ___ kávu a rohlík. | Sáng tôi ___ cà phê và bánh mì. | snídám | večeřím; obědvám | snídat.
Večer ___ spát v jedenáct. | Tối tôi ___ lúc 11 giờ. | chodím | vstávám; snídám | chodit spát = đi ngủ.
Po jídle si čistím ___. | Sau khi ăn tôi đánh ___. | zuby | ruce; vlasy | čistit si zuby.
Večer se ___ na televizi. | Tối tôi ___ TV. | dívám | myju; učím | dívat se na.
V sobotu ___ byt. | Thứ Bảy tôi ___ nhà. | uklízím | snídám; vstávám | uklízet.
„Nikdy“ znamená… | „Nikdy“ nghĩa là… | không bao giờ | luôn luôn; đôi khi | nikdy.
„Vždycky“ znamená… | „Vždycky“ nghĩa là… | luôn luôn | không bao giờ; hôm qua | vždycky.
Učím ___ česky. | Tôi học tiếng Séc. | se | si; sebe | učit se.
Dám ___ čaj. | Cho tôi trà. | si | se; mi | dát si = gọi món cho mình.
# medium
Ráno ___ myju studenou vodou. | Sáng tôi tắm nước lạnh. | se | si; mě | mýt se.
Myju ___ ruce. | Tôi rửa tay. | si | se; mi | Có tân ngữ (ruce) → si.
Děti se ___ do školy. (oblékat) | Bọn trẻ ___ đi học. | oblékají | obléká; oblékám | oni → oblékají.
Nikdy ___. (snídat) | Tôi không bao giờ ___. | nesnídám | snídám; nesnídat | nikdy + phủ định.
Kdy obvykle ___? (vy, obědvat) | Anh/chị thường ăn trưa lúc nào? | obědváte | obědvám; obědvají | vy → -áte.
Vyberte správné pořadí. | Chọn thứ tự đúng. | Večer se dívám na film. | Večer dívám se na film.; Se večer dívám na film. | se ở vị trí 2.
Po práci ___ hodinu. (odpočívat, já) | Sau giờ làm tôi ___ một tiếng. | odpočívám | odpočívá; odpočívat | já → -ám.
Moje dcera se ___ každý den hodinu. (učit) | Con gái tôi ___ mỗi ngày một tiếng. | učí | učím; učit | ona → učí.
V kolik ___? (ty, chodit spát) | Bạn đi ngủ lúc mấy giờ? | chodíš spát | chodím spát; chodí spát | ty → chodíš.
„Někdy vařím, někdy jíme v restauraci.“ znamená… | Câu này nghĩa là… | đôi khi nấu, đôi khi ăn nhà hàng | luôn nấu ăn; không bao giờ nấu | někdy = đôi khi.
# hard
Vyberte správně. | Chọn đúng. | Ráno se sprchuju a pak si čistím zuby. | Ráno sprchuju se a pak čistím se zuby.; Ráno se sprchuju a pak se čistím zuby. | se sprchovat, čistit si zuby.
Vyberte správně. | Chọn đúng. | Manžel se nikdy nedívá na zprávy. | Manžel se nikdy dívá na zprávy.; Manžel nikdy se nedívá na zprávy. | nikdy + nedívá; se vị trí 2.
Doplňte: Před spaním ___ čtu knihu. | Trước khi ngủ tôi ___ đọc sách. | vždycky | nikdy nečtu; nikdo | vždycky čtu.
„Pracuju na směny, takže vstávám různě.“ znamená… | Câu này nghĩa là… | làm theo ca nên giờ dậy không cố định | luôn dậy sớm; không đi làm | různě = khác nhau.
Doplňte: Obleč ___, je zima! | Mặc đồ vào, lạnh đấy! | se | si; tě | obléct se.
Doplňte: Vezmi ___ deštník. | Mang ô theo (cho mình). | si | se; ho | vzít si.
# listen
Vstávám ve čtvrt na šest, protože začínám pracovat v sedm. | V kolik vstává? | Dậy lúc mấy giờ? | 5:15 | 6:15; 5:45 | čtvrt na šest = 5:15. | Tôi dậy lúc năm giờ mười lăm vì bảy giờ bắt đầu làm.
Obvykle obědvám v práci, ale v pátek jdeme s kolegy do restaurace. | Kde obědvá v pátek? | Thứ Sáu ăn trưa ở đâu? | v restauraci | v práci; doma | v pátek do restaurace. | Thường tôi ăn trưa ở chỗ làm, nhưng thứ Sáu đi nhà hàng với đồng nghiệp.
Večer se sprchuju, dívám se na zprávy a v jedenáct jdu spát. | V kolik jde spát? | Đi ngủ lúc mấy giờ? | v 11 | v 10; ve 12 | v jedenáct. | Buổi tối tôi tắm, xem thời sự và mười một giờ đi ngủ.
Nikdy nesnídám, jen si dám kafe. | Co ráno dělá? | Buổi sáng làm gì? | pije jen kafe | snídá rohlík; nic nepije | jen si dám kafe. | Tôi không bao giờ ăn sáng, chỉ uống cà phê.
V sobotu uklízím a v neděli odpočíváme. | Co dělá v sobotu? | Thứ Bảy làm gì? | uklízí | odpočívá; pracuje | v sobotu uklízím. | Thứ Bảy tôi dọn dẹp, Chủ nhật chúng tôi nghỉ ngơi.
# table: se / si
Sloveso se se | Sloveso se si
mýt se (tắm rửa) | mýt si ruce (rửa tay)
oblékat se (mặc đồ) | obléct si bundu (mặc áo khoác)
učit se (học) | dát si kávu (gọi cà phê)
dívat se (xem) | vzít si (lấy cho mình)
těšit se (mong chờ) | koupit si (mua cho mình)
# table: Jak často?
Slovo | Význam | Příklad
vždycky | luôn | Vždycky snídám.
obvykle | thường | Obvykle vstávám v šest.
často | hay | Často vařím.
někdy | đôi khi | Někdy jdu do kina.
nikdy | không bao giờ | Nikdy nekouřím.
# dialog: Jak vypadá tvůj den?
Martina: Jak vypadá tvůj den? | Một ngày của bạn thế nào?
Thuy: Vstávám v šest, připravím dětem svačinu a v sedm odvezu děti do školy. | 6 giờ dậy, chuẩn bị đồ ăn cho con, 7 giờ chở con đi học.
Martina: A pak? | Rồi sao?
Thuy: Od osmi do čtyř pracuju v salonu. | Từ 8 đến 4 giờ làm ở tiệm.
Martina: Máš čas odpočívat? | Bạn có thời gian nghỉ không?
Thuy: Jen večer. Dívám se na seriál a učím se česky. | Chỉ buổi tối. Xem phim bộ và học tiếng Séc.
# read: Den kuchaře
Pan Long je kuchař. Vstává v devět, protože restaurace otvírá v jedenáct. Nejdřív se osprchuje a nasnídá. V deset je v práci. Vaří do tří, potom má dvě hodiny pauzu. Večer pracuje do deseti. Domů přijde v jedenáct a hned jde spát.
# readvi
Anh Long là đầu bếp. Anh dậy lúc 9 giờ vì nhà hàng mở cửa 11 giờ. Đầu tiên anh tắm rồi ăn sáng. 10 giờ anh có mặt ở chỗ làm. Nấu đến 3 giờ, sau đó nghỉ 2 tiếng. Tối làm đến 10 giờ. 11 giờ về nhà và đi ngủ luôn.
# rq
Proč vstává v devět? | Tại sao dậy lúc 9 giờ? | restaurace otvírá v jedenáct | nemá práci; je nemocný | otvírá v jedenáct.
Jak dlouhou má pauzu? | Nghỉ bao lâu? | dvě hodiny | hodinu; tři hodiny | dvě hodiny pauzu.
V kolik přijde domů? | Về nhà lúc mấy giờ? | v jedenáct | v deset; ve tři | domů v jedenáct.
`)

const free = adultLesson({
  id: 'cza1-free', cefr: 'A1', icon: '⚽', title: { cs: 'Volný čas a koníčky', vi: 'Thời gian rảnh và sở thích' },
  theory: [
    { cs: 'Rád/a vařím. Rád/a čtu. Nerad/a uklízím.', vi: 'Thích làm gì: rád (nam) / ráda (nữ) / rádi (số nhiều) + động từ. Không thích: nerad/a.' },
    { cs: 'Hraju fotbal / tenis / na kytaru / na klavír.', vi: 'Chơi thể thao: hrát + cách 4 (fotbal). Chơi nhạc cụ: hrát na + cách 4 (na kytaru).' },
    { cs: 'Chodím do kina / na koncerty / na procházky.', vi: 'Hay đi: chodit do (vào trong) / na (sự kiện, hoạt động).' },
    { cs: 'Co děláš ve volném čase? – Rád cestuju.', vi: 'Câu hỏi mở đầu chủ đề sở thích – gần như chắc chắn có trong bài thi nói.' },
  ],
  phrases: [
    { cs: 'Ve volném čase rád rybařím.', vi: 'Lúc rảnh tôi thích câu cá.' },
    { cs: 'Moje dcera hraje na klavír.', vi: 'Con gái tôi chơi piano.' },
    { cs: 'O víkendu chodíme na procházky do lesa.', vi: 'Cuối tuần chúng tôi đi dạo trong rừng.' },
    { cs: 'Nemám moc volného času, hodně pracuju.', vi: 'Tôi không có nhiều thời gian rảnh, làm việc nhiều.' },
  ],
  remember: { cs: 'rád (on) · ráda (ona) · rádi (oni) + sloveso', vi: 'hrát fotbal · hrát na kytaru · chodit do kina · na koncert' },
  tip: 'Chuẩn bị 5 câu về sở thích của mình và của con. Dùng rád/ráda đúng giới tính.',
  mistakes: ['Phụ nữ nói „Já rád vařím“ → đúng „Já ráda vařím“.', '„Hraju kytaru“ → đúng „Hraju na kytaru“.'],
}, `
# words
volný čas | thời gian rảnh | | m. · cách 2 volného času
koníček | sở thích | | m. · cách 2 koníčku · koníčky
sport | thể thao | ⚽ | m. · cách 2 sportu · sporty
fotbal | bóng đá | | m. · cách 2 fotbalu
tenis | quần vợt | 🎾 | m. · cách 2 tenisu
plavat | bơi | 🏊 | nedok. · plavu · dok. zaplavat si
běhat | chạy bộ | 🏃 | nedok. · běhám · một lần: běžet
cestovat | đi du lịch | ✈️ | nedok. · cestuju/cestuji
číst | đọc sách | 📖 | nedok. · čtu · dok. přečíst
poslouchat hudbu | nghe nhạc | 🎧 | nedok. · poslouchám · dok. poslechnout si
hrát na kytaru | chơi guitar | 🎸 | nedok. · hraju/hraji · dok. zahrát si
kino | rạp chiếu phim | 🎬 | s. · kina
divadlo | nhà hát | 🎭 | s. · divadla · cách 2 sn. divadel
koncert | buổi hòa nhạc | 🎵 | m. · cách 2 koncertu · koncerty
procházka | đi dạo | | ž. · procházky · cách 2 sn. procházek
rybařit | câu cá | 🎣 | nedok. · rybařím
fotit | chụp ảnh | 📷 | nedok. · fotím · dok. vyfotit
zahrada | khu vườn | 🌻 | ž. · zahrady
výlet | chuyến đi chơi | | m. · cách 2 výletu · výlety
posilovna | phòng gym | 🏋️ | ž. · posilovny · cách 2 sn. posiloven
kreslit | vẽ | 🎨 | nedok. · kreslím · dok. nakreslit
tancovat | nhảy múa | 💃 | nedok. · tancuju/tancuji · dok. zatancovat si
# easy
Muž: „Já ___ vařím.“ (mít rád) | Đàn ông: „Tôi thích nấu ăn.“ | rád | ráda; rádi | Nam → rád.
Žena: „Já ___ čtu.“ (mít rád) | Phụ nữ: „Tôi thích đọc sách.“ | ráda | rád; rádi | Nữ → ráda.
My ___ cestujeme. | Chúng tôi thích du lịch. | rádi | rád; ráda | Số nhiều → rádi.
Hraju ___ kytaru. | Tôi chơi guitar. | na | v; do | hrát na + nhạc cụ.
Večer jdeme ___ kina. | Tối chúng tôi đi rạp phim. | do | na; v | do kina.
Jdu ___ koncert. | Tôi đi nghe hòa nhạc. | na | do; v | na koncert.
Ve vodě ___. | Ở dưới nước tôi ___. | plavu | běhám; kreslím | plavat → plavu.
Rád ___ hudbu, hlavně večer. | Tôi thích ___ nhạc, nhất là buổi tối. | poslouchám | dívám se; hraju | poslouchat hudbu = nghe nhạc.
U řeky ___. Chytil jsem rybu. | Ở bờ sông tôi ___. | rybařím | plavu; tancuju | rybařit = câu cá.
Cvičím v ___. | Tôi tập ở ___. | posilovně | kině; divadle | posilovna = gym.
# medium
Co děláte ve ___ čase? | Lúc rảnh anh/chị làm gì? | volném | volný; volnou | ve volném čase.
Nerad ___. (uklízet) | Tôi không thích ___. | uklízím | uklízet; uklízí | nerad + động từ chia.
Syn hraje ___. | Con trai chơi ___. | fotbal | na fotbal; fotbalu | Thể thao không có „na“.
Dcera hraje ___. | Con gái chơi ___. | na klavír | klavír; na klavíru | Nhạc cụ: na klavír.
O víkendu chodíme ___ procházky. | Cuối tuần chúng tôi đi dạo. | na | do; v | chodit na procházky.
Rádi ___ do přírody. (jezdit) | Chúng tôi thích ___ về thiên nhiên. | jezdíme | jezdí; jezdit | my → jezdíme.
Moje žena ráda ___. (fotit) | Vợ tôi thích ___. | fotí | fotím; fotit | ona → fotí.
Na zahradě ___ zeleninu. (pěstovat, já) | Trong vườn tôi ___ rau. | pěstuju | pěstuje; pěstovat | -ovat → -uju.
Kam jdete v sobotu? – ___ divadla. | Thứ Bảy đi đâu? – ___ nhà hát. | Do | Na; V | do divadla.
Nemám moc ___ času. | Tôi không có nhiều thời gian ___. | volného | volný; volném | nemám + cách 2.
# hard
Vyberte správně. | Chọn đúng. | Můj manžel rád hraje tenis. | Můj manžel ráda hraje tenis.; Můj manžel rád hraje na tenis. | rád + tenis (không na).
Vyberte správně (žena). | Chọn đúng (phụ nữ nói). | Ve volném čase ráda tancuju. | Ve volný čas rád tancuju.; Ve volném čase ráda tancovat. | ráda + tancuju.
„Jsem fanoušek Sparty.“ znamená… | Câu này nghĩa là… | Tôi là cổ động viên Sparta | Tôi chơi cho Sparta; Tôi ghét Sparta | fanoušek = fan.
„Chodím na kurz vaření.“ znamená… | Câu này nghĩa là… | Tôi học lớp nấu ăn | Tôi bán đồ ăn; Tôi đi chợ | kurz vaření.
„Lístky jsou vyprodané.“ znamená… | Câu này nghĩa là… | vé đã bán hết | vé giảm giá; vé miễn phí | vyprodané.
Co NENÍ sport? | Cái nào KHÔNG phải thể thao? | čtení | plavání; běh | čtení = đọc.
# listen
Ve volném čase rád rybařím a v zimě lyžuju. | Co dělá v zimě? | Mùa đông làm gì? | lyžuje | rybaří; plave | lyžovat = trượt tuyết. | Lúc rảnh tôi thích câu cá, mùa đông thì trượt tuyết.
Naše dcera hraje na housle a syn chodí na karate. | Co dělá syn? | Con trai làm gì? | chodí na karate | hraje na housle; hraje fotbal | syn – karate. | Con gái chúng tôi chơi violin, con trai học karate.
V sobotu jdeme do divadla, lístky už mám. | Kam jdou v sobotu? | Thứ Bảy đi đâu? | do divadla | do kina; na koncert | do divadla. | Thứ Bảy chúng tôi đi xem kịch, vé tôi có rồi.
Nemám moc volného času, ale v neděli chodím běhat. | Kdy chodí běhat? | Khi nào chạy bộ? | v neděli | každý den; v sobotu | v neděli. | Tôi không có nhiều thời gian rảnh, nhưng Chủ nhật tôi đi chạy bộ.
Ráda čtu, hlavně detektivky. | Co ráda čte? | Thích đọc gì? | detektivky | časopisy; noviny | detektivky = truyện trinh thám. | Tôi thích đọc sách, nhất là truyện trinh thám.
# table: Mít rád
Osoba | rád (muž) | ráda (žena)
já | mám rád | mám ráda
ty | máš rád | máš ráda
on / ona | má rád | má ráda
my, vy, oni | máme / máte / mají rádi | (jen ženy: rády)
# table: Hrát a chodit
Sloveso | + | Příklad
hrát | sport (4. pád) | hrát fotbal, tenis, šachy
hrát na | nástroj (4. pád) | hrát na kytaru, na klavír
chodit do | místo | do kina, do divadla, do posilovny
chodit na | akce | na koncert, na procházku, na výlet
# dialog: Seznámení na kurzu
Tomáš: Co děláš ve volném čase? | Lúc rảnh bạn làm gì?
Mai: Ráda vařím a chodím na procházky se psem. A ty? | Tôi thích nấu ăn và dắt chó đi dạo. Còn bạn?
Tomáš: Hraju fotbal a o víkendu jezdím na kole. | Tôi đá bóng và cuối tuần đạp xe.
Mai: Moje děti taky rády jezdí na kole. | Các con tôi cũng thích đạp xe.
Tomáš: Tak můžeme jet někdy spolu! | Vậy hôm nào mình đi cùng nhé!
# read: Program na víkend
Kulturní dům Kaplice: pátek 19:00 – koncert skupiny Kabát, vstupné 450 Kč. Sobota 15:00 – pohádka pro děti, vstupné 80 Kč. Neděle 10:00 – farmářský trh na náměstí, vstup zdarma. Lístky v pokladně nebo online.
# readvi
Nhà văn hóa Kaplice: thứ Sáu 19:00 – hòa nhạc ban Kabát, vé 450 Kč. Thứ Bảy 15:00 – kịch cổ tích cho trẻ em, vé 80 Kč. Chủ nhật 10:00 – chợ nông sản ở quảng trường, vào cửa miễn phí. Vé bán ở quầy hoặc trực tuyến.
# rq
Co je pro děti? | Chương trình gì cho trẻ em? | pohádka v sobotu | koncert v pátek; trh v neděli | pohádka pro děti.
Kolik stojí vstup na trh? | Vào chợ mất bao nhiêu? | nic | 80 Kč; 450 Kč | vstup zdarma.
Kdy je koncert? | Hòa nhạc khi nào? | v pátek v 19:00 | v sobotu v 15:00; v neděli v 10:00 | pátek 19:00.
`)

export const A1B = [adj, clothes, weather, day, free]
