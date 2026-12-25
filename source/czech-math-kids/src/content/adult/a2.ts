// A2 – Mức thi trú dài hạn (trvalý pobyt): cách 4, cách 6, quá khứ, tương lai, động từ khuyết thiếu,
// bác sĩ, cơ quan, thuê nhà, công việc, trường học của con
import { adultLesson } from './engine'

const akuz = adultLesson({
  id: 'cza2-akuz', cefr: 'A2', icon: '🎯', title: { cs: 'Akuzativ – koho? co?', vi: 'Cách 4 – tân ngữ (ai? cái gì?)' },
  theory: [
    { cs: 'Vidím kávu, polévku, ženu.', vi: 'Danh từ giống cái đuôi -a đổi thành -u khi làm tân ngữ: káva → kávu, žena → ženu. Đuôi -e/-ice: thường giữ nguyên (ulice → ulici đổi -e → -i).' },
    { cs: 'Mám bratra, syna, pana Nováka.', vi: 'Giống đực CHỈ NGƯỜI/VẬT SỐNG: thêm -a: bratr → bratra, pes → psa. Giống đực đồ vật: giữ nguyên: mám telefon, kupuju chleba.' },
    { cs: 'Mám auto, pivo, kolo.', vi: 'Giống trung (-o, -e, -í): giữ nguyên.' },
    { cs: 'Koho hledáte? – Hledám paní Novákovou.', vi: 'Tính từ đi kèm cũng đổi: nová kniha → novou knihu, paní Nováková → paní Novákovou.' },
    { cs: 'mít, vidět, potřebovat, hledat, kupovat, znát, platit + 4. pád', vi: 'Các động từ hay đi với cách 4. Giới từ na (đến/cho), pro (cho), za (với giá/sau) cũng dùng cách 4: Čekám na autobus. Dárek pro syna.' },
  ],
  phrases: [
    { cs: 'Hledám práci a byt.', vi: 'Tôi đang tìm việc và căn hộ.' },
    { cs: 'Potřebuji potvrzení pro zaměstnavatele.', vi: 'Tôi cần giấy xác nhận cho chủ lao động.' },
    { cs: 'Čekám na paní doktorku.', vi: 'Tôi đang đợi bà bác sĩ.' },
    { cs: 'Mám rád českou kuchyni.', vi: 'Tôi thích món ăn Séc.' },
  ],
  remember: { cs: '-a → -u · bratr → bratra · telefon → telefon', vi: 'Giống cái -a → -u. Giống đực chỉ người/con vật → thêm -a. Đồ vật giống đực, giống trung → giữ nguyên.' },
  tip: 'Cách 4 xuất hiện trong gần như mọi câu. Mỗi ngày nói 5 câu „Mám…, Potřebuji…, Hledám…, Kupuji…“ với đồ vật quanh mình.',
  mistakes: ['„Mám sestra“ → đúng „Mám sestru“.', '„Vidím pes“ → đúng „Vidím psa“ (con vật = sống).'],
}, `
# words
hledat | tìm |  | nedok. · hledám · dok. najít
potřebovat | cần |  | nedok. · potřebuju/potřebuji
vidět | nhìn thấy | 👀 | nedok. · vidím · dok. uvidět
slyšet | nghe thấy | 👂 | nedok. · slyším · dok. uslyšet
mít rád | thích (nam nói) |  | nedok. · mám rád
mít ráda | thích (nữ nói) |  | nedok. · mám ráda
čekat na | đợi (ai/cái gì) |  | nedok. · čekám · dok. počkat
dárek | quà | 🎁 | m. · cách 2 dárku · dárky
práce | công việc | 💼 | ž. · práce · cách 2 sn. prací
lékař | bác sĩ | 🩺 | m. · cách 2 lékaře · lékaři · nữ: lékařka
zubař | nha sĩ | 🦷 | m. · cách 2 zubaře · zubaři · nữ: zubařka
pes | con chó | 🐕 | m. · cách 2 psa · psi
kočka | con mèo | 🐈 | ž. · kočky · cách 2 sn. koček
počítač | máy tính | 💻 | m. · cách 2 počítače · počítače
telefon | điện thoại | 📱 | m. · cách 2 telefonu · telefony
kniha | sách | 📕 | ž. · knihy · cách 2 sn. knih
noviny | báo | 📰 | chỉ số nhiều (ž.) · cách 2 novin
peníze | tiền | 💶 | chỉ số nhiều (m.) · cách 2 peněz
potvrzení | giấy xác nhận |  | s. · potvrzení
smlouva | hợp đồng | 📄 | ž. · smlouvy · cách 2 sn. smluv
kamarád | bạn (nam) |  | m. · cách 2 kamaráda · kamarádi
kamarádka | bạn (nữ) |  | ž. · kamarádky · cách 2 sn. kamarádek
pozvat | mời |  | dok. · pozvu · nedok. zvát
navštívit | thăm |  | dok. · navštívím · nedok. navštěvovat
# easy
Mám ___. (sestra) | Tôi có ___. (chị gái) | sestru | sestra; sestry | -a → -u.
Piju ___. (voda) | Tôi uống ___. | vodu | voda; vody | voda → vodu.
Hledám ___. (práce) | Tôi tìm ___. | práci | práce; prácu | práce (-e) → práci.
Kupuji ___. (chleba) | Tôi mua ___. | chleba | chlebu; chlebem | Đồ vật giống đực giữ nguyên.
Mám ___. (auto) | Tôi có ___. | auto | auta; autu | Giống trung giữ nguyên.
Vidím ___. (pes) | Tôi thấy ___. (con chó) | psa | pes; psem | Con vật giống đực: pes → psa.
Mám ___. (bratr) | Tôi có ___. | bratra | bratr; bratrem | Người giống đực: -a.
Čtu ___. (kniha) | Tôi đọc ___. | knihu | kniha; knihy | kniha → knihu.
Mám nový ___. (telefon) | Tôi có ___ mới. | telefon | telefona; telefonu | Đồ vật: giữ nguyên.
Čekám ___ autobus. | Tôi đợi xe buýt. | na | pro; v | čekat na + cách 4.
# medium
Mám ___ kamarádku. (nová) | Tôi có bạn gái ___. | novou | nová; nové | Tính từ giống cái: -á → -ou.
Hledám ___. (paní Nováková) | Tôi tìm ___. | paní Novákovou | paní Nováková; paní Novákové | -ová → -ovou.
Hledám ___. (pan Novák) | Tôi tìm ___. | pana Nováka | pan Novák; panu Novákovi | pan → pana, Novák → Nováka.
Kupuji dárek pro ___. (syn) | Tôi mua quà cho ___. | syna | syn; synovi | pro + cách 4.
Znáte ___? (můj manžel) | Anh/chị biết ___ không? | mého manžela | můj manžel; mému manželovi | můj → mého.
Mám ráda ___. (česká kuchyně) | Tôi thích ___. | českou kuchyni | česká kuchyně; české kuchyni | -á → -ou, -e → -i.
Potřebuji ___. (potvrzení) | Tôi cần ___. | potvrzení | potvrzením; potvrzeníu | Giống trung -í giữ nguyên.
Pozvu ___ na kávu. (kamarád) | Tôi mời ___ đi cà phê. | kamaráda | kamarád; kamarádovi | Người: -a.
Mám ___ kočku. (černá) | Tôi có con mèo ___. | černou | černá; černé | -á → -ou.
Platím ___. (nájem) | Tôi trả ___. | nájem | nájmu; nájmem | Đồ vật: giữ nguyên.
# hard
Vyberte správnou větu. | Chọn câu đúng. | Mám rád svou práci. | Mám rád moje práce.; Mám rád svá práce. | práce → práci/svou práci.
Vyberte správnou větu. | Chọn câu đúng. | Navštívím babičku v nemocnici. | Navštívím babička v nemocnici.; Navštívím babičky v nemocnici. | babička → babičku.
Na koho čekáte? – ___ | Anh/chị đợi ai? – ___ | Na pana doktora. | Pan doktor.; Na pan doktor. | na + pana doktora.
Co potřebujete? – ___ | Anh/chị cần gì? – ___ | Novou smlouvu. | Nová smlouva.; Nové smlouvě. | smlouva → novou smlouvu.
Která věta je špatně? | Câu nào SAI? | Vidím můj kamarád. | Vidím mého kamaráda.; Vidím svou kamarádku. | kamarád → kamaráda.
Za kolik je ten byt? – Za ___ korun. | Căn hộ giá bao nhiêu? – ___ | dvanáct tisíc | dvanácti tisíci; dvanáct tisícům | za + số.
# listen
Hledám paní Dvořákovou, má tady kancelář? | Koho hledá? | Người này tìm ai? | paní Dvořákovou | pana Dvořáka; paní doktorku | -ovou = paní Dvořáková. | Tôi tìm bà Dvořáková, bà ấy có văn phòng ở đây không?
Na nádraží čekám na sestru, přijede vlakem z Prahy. | Na koho čeká? | Đợi ai? | na sestru | na bratra; na manžela | na sestru. | Tôi đợi chị gái ở nhà ga, chị ấy đi tàu từ Praha về.
Potřebuji potvrzení o zaměstnání pro cizineckou policii. | Co potřebuje? | Cần gì? | potvrzení o zaměstnání | výpis z účtu; nájemní smlouvu | potvrzení o zaměstnání = xác nhận việc làm. | Tôi cần giấy xác nhận việc làm cho cảnh sát ngoại kiều.
Mám rád českou kuchyni, hlavně svíčkovou. | Co má rád? | Thích gì? | českou kuchyni | vietnamskou kuchyni; italskou kuchyni | česká kuchyně. | Tôi thích món ăn Séc, nhất là svíčková.
Synovi kupuju k narozeninám nové kolo. | Co kupuje synovi? | Mua gì cho con trai? | kolo | počítač; telefon | nové kolo = xe đạp mới. | Tôi mua cho con trai chiếc xe đạp mới nhân sinh nhật.
`)

const lokal = adultLesson({
  id: 'cza2-lokal', cefr: 'A2', icon: '📍', title: { cs: 'Lokál – kde? o čem?', vi: 'Cách 6 – ở đâu? về cái gì?' },
  theory: [
    { cs: 'v Praze, v Plzni, ve škole, na poště', vi: 'Cách 6 luôn đi sau giới từ: v/ve (trong), na (trên/ở), o (về), po (sau), při (khi).' },
    { cs: 'Praha → v Praze · škola → ve škole · pošta → na poště', vi: 'Giống cái -a: đổi thành -e/-ě: Praha → Praze (h → z), pošta → poště, banka → bance (k → c).' },
    { cs: 'obchod → v obchodě · úřad → na úřadě · byt → v bytě', vi: 'Giống đực, giống trung: thêm -ě/-e hoặc -u: v obchodě, v hotelu, na nádraží, v autě.' },
    { cs: 'na poště, na úřadě, na nádraží, na policii, na koncertě', vi: 'Một số nơi dùng „na“ (không phải „v“): pošta, úřad, nádraží, policie, letiště, koncert, náměstí.' },
    { cs: 'Mluvíme o práci. Přemýšlím o dovolené.', vi: '„o“ + cách 6 = nói/nghĩ VỀ: o práci, o rodině, o dětech.' },
  ],
  phrases: [
    { cs: 'Pracuji v kadeřnictví na náměstí.', vi: 'Tôi làm ở tiệm tóc trên quảng trường.' },
    { cs: 'Byl jsem na úřadě kvůli pobytu.', vi: 'Tôi đã lên cơ quan vì việc cư trú.' },
    { cs: 'Děti jsou ve škole do tří.', vi: 'Các con ở trường đến 3 giờ.' },
    { cs: 'Chtěl bych mluvit o smlouvě.', vi: 'Tôi muốn nói về hợp đồng.' },
  ],
  remember: { cs: 'Praha → v Praze · pošta → na poště', vi: 'v (trong) / na (ở, trên): na poště, na úřadě, na nádraží, na policii' },
  tip: 'Học theo cặp: „Kam jdu?“ (đi đâu – cách 4/2) ↔ „Kde jsem?“ (ở đâu – cách 6): jdu na poštu → jsem na poště; jedu do Prahy → jsem v Praze.',
  mistakes: ['„V pošta“ → đúng „na poště“.', '„V Praha“ → đúng „v Praze“.'],
}, `
# words
v Praze | ở Praha
v Brně | ở Brno
ve škole | ở trường | 🏫
na poště | ở bưu điện | 📮
na úřadě | ở cơ quan | 🏛️
na nádraží | ở nhà ga | 🚉
v nemocnici | ở bệnh viện | 🏥
v obchodě | ở cửa hàng | 🏪
v práci | ở chỗ làm | 💼
doma | ở nhà | 🏠
na policii | ở đồn cảnh sát | 👮
v bance | ở ngân hàng | 🏦
na letišti | ở sân bay | ✈️
v restauraci | ở nhà hàng | 🍽️
v kuchyni | trong bếp | 🍳
na zahradě | trong vườn | 🌳
na náměstí | ở quảng trường
v kině | ở rạp chiếu phim | 🎬
na koncertě | ở buổi hòa nhạc | 🎵
v lékárně | ở hiệu thuốc | 💊
ve městě | trong thành phố | 🏙️
na vesnici | ở làng quê | 🏡
o rodině | về gia đình
o práci | về công việc
# easy
Bydlím ___ Praze. | Tôi sống ___ Praha. | v | na; do | v Praze.
Jsem ___ poště. | Tôi đang ___ bưu điện. | na | v; do | na poště.
Děti jsou ___ škole. | Bọn trẻ ___ trường. | ve | na; do | ve škole.
Pracuji ___ obchodě. | Tôi làm ___ cửa hàng. | v | na; do | v obchodě.
Bydlím v ___. (Plzeň) | Tôi sống ở ___. | Plzni | Plzeň; Plzně | Plzeň → v Plzni.
Bydlím v ___. (Praha) | Tôi sống ở ___. | Praze | Praha; Prahu | Praha → v Praze.
Čekám na ___. (nádraží – kde?) | Tôi đợi ở nhà ga. | nádraží | nádražím; nádražu | nádraží giữ nguyên.
Jsem v ___. (banka) | Tôi ở ngân hàng. | bance | banka; banku | banka → v bance.
Babička je v ___. (nemocnice) | Bà ở bệnh viện. | nemocnici | nemocnice; nemocnicí | nemocnice → v nemocnici.
Večeříme v ___. (restaurace) | Chúng tôi ăn tối ở nhà hàng. | restauraci | restaurace; restauracou | -ce → -ci.
# medium
Mluvíme o ___. (práce) | Chúng tôi nói về ___. | práci | práce; prací | o + cách 6.
Mluvíme o ___. (rodina) | Chúng tôi nói về ___. | rodině | rodina; rodinu | rodina → o rodině.
Byl jsem na ___. (úřad) | Tôi đã ở cơ quan. | úřadě | úřad; úřadem | na úřadě (cũng nói: na úřadu).
Auto je v ___. (garáž) | Ô tô ở trong ga-ra. | garáži | garáž; garáže | garáž → v garáži.
Pracuji v ___. (hotel) | Tôi làm ở khách sạn. | hotelu | hotel; hotelě | hotel → v hotelu.
Sedím v ___. (auto) | Tôi ngồi trong ô tô. | autě | auto; autu | auto → v autě.
Kde jste? – ___ | Anh/chị đang ở đâu? – ___ | Na letišti. | Na letiště.; Do letiště. | na letišti.
Jedu do Brna. → Teď jsem ___. | Tôi đi Brno. → Giờ tôi ___. | v Brně | do Brna; na Brno | Kde? → v Brně.
Jdu na poštu. → Teď jsem ___. | Tôi đi bưu điện. → Giờ tôi ___. | na poště | na poštu; v poště | Kde? → na poště.
Jdu do školy. → Teď jsem ___. | Tôi đi đến trường. → Giờ tôi ___. | ve škole | do školy; na škole v | Kde? → ve škole.
# hard
Vyberte správnou větu. | Chọn câu đúng. | Moje žena pracuje v kadeřnictví na náměstí. | Moje žena pracuje v kadeřnictví na náměstě.; Moje žena pracuje kadeřnictví v náměstí. | na náměstí.
Vyberte správnou větu. | Chọn câu đúng. | Po práci jdu nakoupit. | Po práce jdu nakoupit.; Po prací jdu nakoupit. | po + cách 6: po práci.
Kde jste se narodil? – ___ | Anh sinh ở đâu? – ___ | Ve Vietnamu, v Hanoji. | Do Vietnamu, Hanoj.; Na Vietnamu. | v + Vietnamu, v Hanoji.
„Při práci poslouchám rádio.“ znamená… | Câu này nghĩa là… | Lúc làm việc tôi nghe đài. | Sau giờ làm tôi nghe đài.; Tôi làm việc ở đài. | při = trong khi.
O čem je ten dopis? – ___ | Lá thư nói về gì? – ___ | O prodloužení pobytu. | Prodloužení pobytu na.; Pro prodloužení pobytu. | o + cách 6.
Bydlíme ___ vesnici u Českého Krumlova. | Chúng tôi sống ___ làng gần Český Krumlov. | na | v; do | na vesnici.
# listen
Manžel je teď v práci, vrátí se v šest. | Kde je manžel? | Chồng đang ở đâu? | v práci | doma; na úřadě | v práci = ở chỗ làm. | Chồng tôi giờ đang đi làm, sáu giờ về.
Syn je ve škole a dcera ve školce. | Kde je dcera? | Con gái ở đâu? | ve školce | ve škole; doma | školka = mẫu giáo. | Con trai ở trường, con gái ở mẫu giáo.
Včera jsem byla na poště a pak v lékárně. | Kde byla nakonec? | Cuối cùng cô ấy ở đâu? | v lékárně | na poště; v bance | pak = sau đó. | Hôm qua tôi ra bưu điện rồi đến hiệu thuốc.
Sejdeme se na náměstí u kašny. | Kde se sejdou? | Gặp nhau ở đâu? | na náměstí | na nádraží; v kavárně | u kašny = ở đài phun nước. | Chúng ta gặp nhau ở quảng trường cạnh đài phun nước.
Mluvili jsme o dovolené v Itálii. | O čem mluvili? | Họ nói về gì? | o dovolené | o práci; o škole | dovolená = kỳ nghỉ. | Chúng tôi đã nói chuyện về kỳ nghỉ ở Ý.
`)

const past = adultLesson({
  id: 'cza2-past', cefr: 'A2', icon: '⏪', title: { cs: 'Minulý čas', vi: 'Thì quá khứ' },
  theory: [
    { cs: 'dělat → dělal (on), dělala (ona), dělali (oni)', vi: 'Bỏ -t, thêm -l (nam), -la (nữ), -lo (giống trung), -li (số nhiều).' },
    { cs: 'já jsem dělal/a, ty jsi dělal/a, on dělal, ona dělala', vi: 'Ngôi 1 và 2 thêm „jsem, jsi, jsme, jste“. Ngôi 3 (on, ona, oni) KHÔNG thêm gì.' },
    { cs: 'Včera jsem pracoval. / Pracoval jsem včera.', vi: '„jsem/jsi…“ luôn đứng ở vị trí thứ 2 trong câu.' },
    { cs: 'být → byl · mít → měl · jít → šel · jíst → jedl · moct → mohl · chtít → chtěl', vi: 'Quá khứ bất quy tắc hay dùng – học thuộc.' },
    { cs: 'Nebyl jsem doma. Neměla jsem čas.', vi: 'Phủ định: ne- + động từ: nebyl, neměla, nešel.' },
    { cs: 'Žena: Byla jsem u lékaře. Muž: Byl jsem u lékaře.', vi: 'Nữ luôn dùng đuôi -la! Rất quan trọng khi nói về bản thân.' },
  ],
  phrases: [
    { cs: 'Do Česka jsem přijel v roce 2008.', vi: 'Tôi đến Séc năm 2008.' },
    { cs: 'Včera jsem byla nemocná, nemohla jsem přijít.', vi: 'Hôm qua tôi ốm, không đến được (nữ).' },
    { cs: 'Ve Vietnamu jsem pracoval jako řidič.', vi: 'Ở Việt Nam tôi làm lái xe.' },
    { cs: 'O víkendu jsme byli na výletě.', vi: 'Cuối tuần chúng tôi đi chơi.' },
  ],
  remember: { cs: 'byl jsem / byla jsem · on byl / ona byla', vi: 'Quá khứ = gốc + -l/-la/-li. Ngôi 3 không có „je“.' },
  tip: 'Tối nào cũng nói 3 câu: hôm nay tôi đã làm gì (Ráno jsem…, Odpoledne jsem…, Večer jsem…). Bài thi A2 rất hay hỏi „Co jste dělal/a o víkendu?“.',
  mistakes: ['„On je byl“ → đúng „On byl“.', 'Nữ nói „Já jsem byl“ → đúng „Já jsem byla“.'],
}, `
# words
byl | đã là, đã ở (nam) |  | quá khứ của být · nữ: byla · sn.: byli
byla | đã là, đã ở (nữ) |  | quá khứ của být · nam: byl · sn. (nữ): byly
měl | đã có (nam) |  | quá khứ của mít · nữ: měla · sn.: měli
šel | đã đi bộ (nam) |  | quá khứ của jít · nữ: šla · sn.: šli
jel | đã đi xe (nam) |  | quá khứ của jet · nữ: jela · sn.: jeli
přijel | đã đến (bằng xe) |  | quá khứ của přijet (dok.) · nữ: přijela · nedok. přijíždět
viděl | đã thấy |  | quá khứ của vidět · nữ: viděla
koupil | đã mua |  | quá khứ của koupit (dok.) · nữ: koupila · nedok. kupovat
zaplatil | đã trả tiền |  | quá khứ của zaplatit (dok.) · nữ: zaplatila · nedok. platit
zapomněl | đã quên |  | quá khứ của zapomenout (dok.) · nữ: zapomněla · nedok. zapomínat
ztratil | đã đánh mất |  | quá khứ của ztratit (dok.) · nữ: ztratila · nedok. ztrácet
našel | đã tìm thấy |  | quá khứ của najít (dok.) · nữ: našla · nedok. nacházet
narodil se | đã sinh ra |  | quá khứ của narodit se (dok.) · nữ: narodila se
studoval | đã học (đại học) |  | quá khứ của studovat · nữ: studovala
bydlel | đã sống |  | quá khứ của bydlet · nữ: bydlela
pracoval | đã làm việc |  | quá khứ của pracovat · nữ: pracovala
včera | hôm qua
předevčírem | hôm kia
loni | năm ngoái
minulý týden | tuần trước
před rokem | một năm trước
o víkendu | vào cuối tuần
dovolená | kỳ nghỉ | 🏖️ | ž. · cách 2 dovolené (đuôi như tính từ) · dovolené
výlet | chuyến đi chơi | 🎒 | m. · cách 2 výletu · výlety
# easy
Včera ___ doma. (já – muž, být) | Hôm qua tôi ___ ở nhà. (nam) | jsem byl | jsem byla; byl jsem byl | Nam: byl jsem.
Včera ___ doma. (já – žena, být) | Hôm qua tôi ___ ở nhà. (nữ) | jsem byla | jsem byl; byla je | Nữ: byla jsem.
Petr ___ v práci. (být) | Petr ___ ở chỗ làm. | byl | je byl; jsem byl | Ngôi 3: chỉ „byl“.
Lan ___ v obchodě. (být) | Lan ___ ở cửa hàng. | byla | byl; je byla | Nữ ngôi 3: byla.
Děti ___ ve škole. (být) | Bọn trẻ ___ ở trường. | byly | byl; bylo | Số nhiều: byli/byly.
Včera jsem ___ dopis. (psát – muž) | Hôm qua tôi ___ thư. | psal | psala; píšu | psát → psal.
Včera jsem ___ polévku. (vařit – žena) | Hôm qua tôi ___ súp. (nữ) | vařila | vařil; vařím | Nữ: vařila.
My jsme ___ v Brně. (bydlet) | Chúng tôi ___ ở Brno. | bydleli | bydlel; bydlíme | Số nhiều: -li.
„Včera“ znamená… | „Včera“ nghĩa là… | hôm qua | ngày mai; hôm nay | včera.
„Loni“ znamená… | „Loni“ nghĩa là… | năm ngoái | năm sau; năm nay | loni.
# medium
Ty ___ u lékaře? (být – muž) | Anh ___ ở chỗ bác sĩ à? | jsi byl | jsem byl; byl | Ngôi 2: jsi.
Vy ___ ve Vietnamu? (být – pan) | Ông ___ ở Việt Nam chưa? | jste byl | jsi byl; jsme byl | Lịch sự: jste byl.
Včera jsem ___ do práce. (jít – muž) | Hôm qua tôi ___ đến chỗ làm. | šel | jdel; jdu | jít → šel.
Včera jsem ___ pizzu. (jíst – žena) | Hôm qua tôi ___ pizza. (nữ) | jedla | jedl; jím | jíst → jedla.
Neměl jsem čas. Znamená to: | Câu này nghĩa là: | Tôi đã không có thời gian. | Tôi không muốn đi.; Tôi đã có thời gian. | neměl = không có.
Kdy jste ___ do Česka? – V roce 2010. | Anh đến Séc khi nào? | přijel | přijde; přijedete | přijet → přijel.
Kde jste se ___? – V Hai Phongu. | Anh sinh ra ở đâu? | narodil | narodí; narozený | narodit se → narodil se.
Ztratil jsem klíče, ale potom jsem je ___. | Tôi mất chìa khóa, sau đó tìm ___. | našel | ztratil; hledám | najít → našel.
Žena: „Včera jsem ___ přijít.“ (ne + moct) | Phụ nữ: „Hôm qua tôi ___ đến.“ | nemohla | nemohl; nemůžu | moct → mohla.
Oni ___ na výletě. (být) | Họ ___ đi chơi. | byli | byl; jsou byli | Số nhiều: byli.
# hard
Vyberte správnou větu (žena mluví). | Chọn câu đúng (phụ nữ nói). | Včera jsem byla u zubaře. | Včera byla jsem u zubaře.; Včera jsem byl u zubaře. | jsem ở vị trí 2, đuôi -la.
Vyberte správnou větu. | Chọn câu đúng. | Pracoval jsem tam pět let. | Jsem pracoval tam pět let.; Pracoval tam jsem pět let. | „jsem“ đứng vị trí 2.
Vyberte správnou větu. | Chọn câu đúng. | Můj manžel přijel včera. | Můj manžel je přijel včera.; Můj manžel přijel jsem včera. | Ngôi 3 không có „je“.
Co jste dělala o víkendu? – ___ | Cuối tuần chị làm gì? – ___ | Byla jsem s dětmi v zoo. | Jsem s dětmi v zoo.; Budu s dětmi v zoo. | Câu hỏi quá khứ → trả lời quá khứ.
„Před pěti lety“ znamená… | „Před pěti lety“ nghĩa là… | năm năm trước | sau năm năm; trong năm năm | před + thời gian = … trước.
Muž: „Zapomněl jsem doklady doma.“ Co se stalo? | Chuyện gì xảy ra? | Quên giấy tờ ở nhà. | Mất giấy tờ.; Giấy tờ hết hạn. | zapomenout = quên.
# listen
V roce dva tisíce pět jsem přijel do Prahy a pracoval jsem na tržnici. | Kde pracoval? | Ông ấy đã làm ở đâu? | na tržnici | v restauraci; v továrně | tržnice = chợ. | Năm 2005 tôi sang Praha và làm ở chợ.
Včera jsem byla celý den doma, protože jsem byla nemocná. | Proč byla doma? | Tại sao ở nhà? | byla nemocná | měla dovolenou; čekala na opraváře | nemocná = bị ốm. | Hôm qua tôi ở nhà cả ngày vì bị ốm.
O víkendu jsme jeli s dětmi na hory. | Kam jeli o víkendu? | Cuối tuần đi đâu? | na hory | k moři; do Prahy | hory = núi. | Cuối tuần chúng tôi đưa các con lên núi.
Minulý týden jsem ztratil peněženku, ale někdo ji našel a vrátil. | Co se stalo s peněženkou? | Chuyện gì với cái ví? | někdo ji vrátil | ukradli ji; je pořád ztracená | vrátil = trả lại. | Tuần trước tôi đánh rơi ví, nhưng có người nhặt được và trả lại.
Ve Vietnamu jsem studovala ekonomiku, tady jsem začala jako prodavačka. | Co studovala? | Cô ấy đã học gì? | ekonomiku | medicínu; češtinu | ekonomika = kinh tế. | Ở Việt Nam tôi học kinh tế, ở đây tôi bắt đầu làm nhân viên bán hàng.
`)

const future = adultLesson({
  id: 'cza2-future', cefr: 'A2', icon: '⏩', title: { cs: 'Budoucí čas', vi: 'Thì tương lai' },
  theory: [
    { cs: 'budu, budeš, bude, budeme, budete, budou + pracovat', vi: 'Động từ chưa hoàn thành: „budu“ + nguyên thể: Budu pracovat = tôi sẽ làm việc.' },
    { cs: 'Zítra budu doma.', vi: '„být“ ở tương lai chỉ dùng „budu, budeš…“: Budu doma = tôi sẽ ở nhà.' },
    { cs: 'koupím, zavolám, napíšu, udělám', vi: 'Động từ HOÀN THÀNH (thường có tiền tố: u-, za-, na-, při-…): chia như hiện tại nhưng nghĩa là tương lai: Zavolám vám zítra = mai tôi sẽ gọi.' },
    { cs: 'půjdu, pojedu, poletím', vi: 'Đi lại: jít → půjdu, jet → pojedu, letět → poletím. KHÔNG nói „budu jít“.' },
    { cs: 'příští týden, za měsíc, v létě, zítra, pozítří', vi: 'Từ chỉ thời gian tương lai: tuần sau, sau một tháng, vào mùa hè, mai, ngày kia.' },
  ],
  phrases: [
    { cs: 'Zítra vám zavolám.', vi: 'Mai tôi sẽ gọi cho anh/chị.' },
    { cs: 'Příští měsíc budu žádat o trvalý pobyt.', vi: 'Tháng sau tôi sẽ nộp đơn xin thường trú.' },
    { cs: 'V létě pojedeme do Vietnamu.', vi: 'Mùa hè chúng tôi sẽ về Việt Nam.' },
    { cs: 'Přijdu v pondělí ráno.', vi: 'Tôi sẽ đến sáng thứ Hai.' },
  ],
  remember: { cs: 'budu dělat · udělám · půjdu · pojedu', vi: 'Không nói „budu jít“, „budu jet“ – nói „půjdu“, „pojedu“.' },
  tip: 'Lập kế hoạch tuần bằng tiếng Séc: „V pondělí budu…, V úterý půjdu…, V pátek zavolám…“. Phần nói A2 hay hỏi về kế hoạch.',
  mistakes: ['„Budu jít“ → đúng „půjdu“.', '„Budu zavolat“ → đúng „zavolám“ (động từ hoàn thành không đi với budu).'],
}, `
# words
zítra | ngày mai
pozítří | ngày kia
příští týden | tuần sau
příští rok | năm sau
za hodinu | sau một tiếng nữa
v létě | vào mùa hè | ☀️
v zimě | vào mùa đông | ❄️
plán | kế hoạch |  | m. · cách 2 plánu · plány
zavolat | gọi điện | 📞 | dok. · zavolám · nedok. volat
napsat | viết (xong) |  | dok. · napíšu · nedok. psát
koupit | mua (xong) |  | dok. · koupím · nedok. kupovat
udělat | làm (xong) |  | dok. · udělám · nedok. dělat
přijít | đến (đi bộ) |  | dok. · přijdu · quá khứ přišel · nedok. přicházet
přijet | đến (bằng xe) |  | dok. · přijedu · quá khứ přijel · nedok. přijíždět
půjdu | tôi sẽ đi (bộ) |  | tương lai của jít · půjdeš, půjde, půjdeme
pojedu | tôi sẽ đi (xe) |  | tương lai của jet · pojedeš, pojede, pojedeme
poletím | tôi sẽ bay | ✈️ | tương lai của letět · poletíš, poletí, poletíme
začít | bắt đầu |  | dok. · začnu · quá khứ začal · nedok. začínat
skončit | kết thúc |  | dok. · skončím · nedok. končit
odjet | rời đi |  | dok. · odjedu · quá khứ odjel · nedok. odjíždět
vrátit se | trở về |  | dok. · vrátím se · nedok. vracet se
objednat se | đặt hẹn |  | dok. · objednám se · nedok. objednávat se
prodloužit | gia hạn |  | dok. · prodloužím · nedok. prodlužovat
# easy
Zítra ___ doma. (já, být) | Mai tôi ___ ở nhà. | budu | jsem; byl | Tương lai: budu.
Ty ___ pracovat v sobotu? | Bạn ___ làm thứ Bảy không? | budeš | budu; bude | ty budeš.
Ona ___ vařit. | Cô ấy ___ nấu ăn. | bude | budou; budeš | ona bude.
My ___ čekat. | Chúng tôi ___ đợi. | budeme | budete; budou | my budeme.
Oni ___ v Praze. | Họ ___ ở Praha. | budou | bude; budeme | oni budou.
Zítra ___ do práce. (jít, já) | Mai tôi ___ đi làm. | půjdu | budu jít; jdu jsem | jít → půjdu.
V létě ___ k moři. (jet, my) | Hè chúng tôi ___ đi biển. | pojedeme | budeme jet; jeli | jet → pojedeme.
„Zítra“ znamená… | „Zítra“ nghĩa là… | ngày mai | hôm qua; hôm nay | zítra.
„Příští týden“ znamená… | „Příští týden“ nghĩa là… | tuần sau | tuần trước; tuần này | příští = tiếp theo.
Zavolám vám ___. | Tôi sẽ gọi anh/chị ___. | zítra | včera; loni | Tương lai + zítra.
# medium
Zítra vám ___. (zavolat) | Mai tôi ___ cho anh/chị. | zavolám | budu zavolat; zavolal | Hoàn thành → zavolám.
Večer ___ dopis. (napsat, já) | Tối tôi ___ thư. | napíšu | budu napsat; napsal | napsat → napíšu.
Kdy ___? (přijít, vy) | Khi nào anh/chị ___? | přijdete | budete přijít; přišel | přijít → přijdete.
Kurz ___ v září. (začít) | Khóa học ___ vào tháng 9. | začne | bude začít; začal | začít → začne.
Do Vietnamu ___ v červenci. (letět, my) | Tháng 7 chúng tôi ___ Việt Nam. | poletíme | budeme letět; letěli | letět → poletíme.
Kdy se ___? (vrátit se, ty) | Khi nào bạn ___? | vrátíš | budeš vrátit; vrátil | vrátit se → vrátíš se.
Příští rok ___ trvalý pobyt. (žádat o, já) | Năm sau tôi ___ thường trú. | budu žádat o | žádal jsem o; požádal jsem o | budu + nguyên thể.
Musím ___ povolení. (prodloužit) | Tôi phải ___ giấy phép. | prodloužit | prodloužím; prodlouží | Sau „musím“ dùng nguyên thể.
Kdy ___ pracovat? (skončit, ty) | Khi nào bạn ___ làm? | skončíš | budeš skončit; skončil | skončit → skončíš.
„Za týden“ znamená… | „Za týden“ nghĩa là… | sau một tuần nữa | tuần trước; cả tuần | za + thời gian.
# hard
Vyberte správnou větu. | Chọn câu đúng. | Zítra půjdu k lékaři. | Zítra budu jít k lékaři.; Zítra jdu jsem k lékaři. | jít → půjdu.
Vyberte správnou větu. | Chọn câu đúng. | Objednám se k zubaři na pondělí. | Budu objednat se k zubaři.; Objednal budu se k zubaři. | objednat se → objednám se.
Co budete dělat o víkendu? – ___ | Cuối tuần anh/chị sẽ làm gì? – ___ | Pojedeme na chatu. | Jeli jsme na chatu.; Jezdíme na chatu každý den. | Hỏi tương lai → trả lời tương lai.
„Budu“ s dokonavým slovesem NELZE. Která věta je špatně? | Câu nào SAI? | Budu koupit chleba. | Koupím chleba.; Budu kupovat chleba. | koupit (hoàn thành) không đi với budu.
Úřednice: „Rozhodnutí vám pošleme poštou.“ | Nhân viên: „Quyết định sẽ được gửi qua bưu điện.“ Bạn hiểu: | Họ sẽ gửi quyết định qua bưu điện. | Bạn phải đến lấy.; Quyết định đã gửi rồi. | pošleme = sẽ gửi.
„Pozítří“ je… | „Pozítří“ là… | ngày kia | hôm kia; ngày mai | pozítří = sau ngày mai.
# listen
Zítra budu celý den v práci, zavolám ti večer. | Kdy zavolá? | Khi nào sẽ gọi? | večer | ráno; v poledne | zavolám ti večer. | Mai tôi đi làm cả ngày, tối tôi gọi cho bạn.
Příští týden pojedeme na úřad prodloužit pobyt. | Proč pojedou na úřad? | Đi cơ quan để làm gì? | prodloužit pobyt | zaplatit daně; vyzvednout pas | prodloužit pobyt = gia hạn cư trú. | Tuần sau chúng tôi lên cơ quan gia hạn cư trú.
Kurz češtiny začne patnáctého září a bude každou středu. | Kdy bude kurz? | Khóa học vào hôm nào? | každou středu | každé pondělí; každý den | každou středu = mỗi thứ Tư. | Khóa tiếng Séc bắt đầu ngày mười lăm tháng Chín, học mỗi thứ Tư.
Až skončím práci, půjdu vyzvednout děti ze školy. | Co udělá po práci? | Sau giờ làm sẽ làm gì? | vyzvedne děti | půjde nakoupit; pojede na úřad | vyzvednout = đón. | Khi làm xong việc, tôi sẽ đi đón các con ở trường.
V červenci poletíme do Vietnamu na tři týdny. | Na jak dlouho poletí? | Đi bao lâu? | na tři týdny | na tři měsíce; na týden | tři týdny = ba tuần. | Tháng Bảy chúng tôi bay về Việt Nam ba tuần.
`)

const modal = adultLesson({
  id: 'cza2-modal', cefr: 'A2', icon: '🔑', title: { cs: 'Muset, moct, chtít, smět, umět', vi: 'Phải, có thể, muốn, được phép, biết làm' },
  theory: [
    { cs: 'musím, musíš, musí, musíme, musíte, musí', vi: '„muset“ = phải. Musím jít k lékaři = Tôi phải đi bác sĩ.' },
    { cs: 'můžu (mohu), můžeš, může, můžeme, můžete, můžou (mohou)', vi: '„moct“ = có thể. Lịch sự: Můžete mi pomoct? = Anh/chị giúp tôi được không?' },
    { cs: 'chci, chceš, chce, chceme, chcete, chtějí', vi: '„chtít“ = muốn. Lịch sự hơn: chtěl/a bych.' },
    { cs: 'smím? – Tady se nesmí kouřit.', vi: '„smět“ = được phép. Biển báo hay gặp: Nesmí se… = Cấm…' },
    { cs: 'umím česky, umím vařit, umím řídit', vi: '„umět“ = biết làm (kỹ năng). Khác „moct“ (có điều kiện/được phép).' },
    { cs: 'Nemusíte = không cần · Nesmíte = không được', vi: 'Quan trọng! „Nemusíte čekat“ = anh không cần đợi. „Nesmíte čekat“ = anh không được đợi.' },
  ],
  phrases: [
    { cs: 'Můžu se zeptat?', vi: 'Tôi hỏi một chút được không?' },
    { cs: 'Musím donést potvrzení do konce měsíce.', vi: 'Tôi phải nộp giấy xác nhận trước cuối tháng.' },
    { cs: 'Tady nesmíte parkovat.', vi: 'Anh/chị không được đỗ xe ở đây.' },
    { cs: 'Umíte to vyplnit? Já to neumím.', vi: 'Anh/chị biết điền cái này không? Tôi không biết.' },
  ],
  remember: { cs: 'nemusíte ≠ nesmíte', vi: 'Nemusíte = không cần. Nesmíte = cấm, không được.' },
  tip: 'Khi đọc biển báo, chú ý „Zákaz…“, „Nesmí se…“ (cấm) và „Povinné…“ (bắt buộc). Bài đọc A2 rất hay dùng biển báo.',
  mistakes: ['Nhầm „nemusíte“ (không cần) với „nesmíte“ (không được).', '„Můžu česky“ → đúng „Umím česky“.'],
}, `
# words
muset | phải
moct | có thể
chtít | muốn
smět | được phép (làm gì)
umět | biết làm
zákaz | cấm | 🚫
povinný | bắt buộc
dovoleno | cho phép (trên biển báo)
kouřit | hút thuốc | 🚬
parkovat | đỗ xe | 🅿️
řídit | lái xe | 🚗
plavat | bơi | 🏊
vstup | lối vào
vstup zakázán | cấm vào | ⛔
pomoct | giúp đỡ | 🤝
zeptat se | hỏi
odpovědět | trả lời
donést | mang đến
předložit | xuất trình
doklad | giấy tờ | 🪪
povinnost | nghĩa vụ
právo | quyền
nutně | khẩn, cấp bách
# easy
Jsem nemocný, ___ jít k lékaři. | Tôi ốm, tôi ___ đi bác sĩ. | musím | smím; umím | muset = phải.
___ mi pomoct? (vy) | Anh/chị ___ giúp tôi không? | Můžete | Musíte; Smíte | moct = có thể.
___ česky, ale ne moc dobře. | Tôi ___ tiếng Séc, nhưng không giỏi. | Umím | Můžu; Musím | umět = biết (kỹ năng).
___ kávu. (já, chtít) | Tôi ___ cà phê. | Chci | Chce; Chceš | chtít: chci.
Tady se ___ kouřit. 🚭 | Ở đây ___ hút thuốc. | nesmí | nemusí; neumí | nesmí = cấm.
Můj syn ___ plavat, naučil se to v kurzu. | Con trai tôi ___ bơi, cháu học ở lớp bơi. | umí | smí; musí | umět plavat = biết bơi.
„Zákaz parkování“ znamená… | „Zákaz parkování“ nghĩa là… | cấm đỗ xe | được đỗ xe; bãi đỗ xe | zákaz = cấm.
„Vstup zakázán“ znamená… | „Vstup zakázán“ nghĩa là… | cấm vào | lối vào; vào tự do | ⛔
Děti ___ jít spát v devět. | Bọn trẻ ___ đi ngủ lúc 9 giờ. | musí | umí; chce se | musí = phải.
___ se zeptat? (já) | Tôi ___ hỏi một chút? | Můžu | Musím; Umím | Můžu se zeptat?
# medium
My ___ zaplatit do pátku. | Chúng tôi ___ trả trước thứ Sáu. | musíme | musí; musíte | my musíme.
Oni ___ přijít zítra. (moct) | Họ ___ đến ngày mai. | můžou | může; můžeme | oni můžou/mohou.
Děti ___ jít ven. (chtít) | Bọn trẻ ___ ra ngoài. | chtějí | chce; chceme | oni chtějí.
Termín je volný, ___ čekat. (vy, ne + muset) | Có lịch trống, anh/chị ___ đợi. | nemusíte | nesmíte; neumíte | nemusíte = không cần.
Tady je nemocnice, ___ troubit. (vy, ne + smět) | Đây là bệnh viện, ___ bấm còi. | nesmíte | nemusíte; nemůžete umět | nesmíte = không được.
Bez řidičáku ___ řídit. (ne + smět) | Không có bằng thì ___ lái xe. | nesmíte | nemusíte; neumíte | Không có bằng = không được phép.
___ si vzít ten formulář? (já, smět) | Tôi ___ lấy mẫu đơn này không? | Smím | Musím; Umím | smět = xin phép.
Musíte ___ pas. | Anh/chị phải ___ hộ chiếu. | předložit | předložíte; předložil | Sau „musíte“ → nguyên thể.
„Povinná školní docházka“ znamená… | „Povinná školní docházka“ nghĩa là… | đi học bắt buộc | đi học tự nguyện; học phí | povinný = bắt buộc.
Promiňte, ___ to zopakovat? | Xin lỗi, ___ nhắc lại được không? | můžete | musíte; umíte | Nhờ lịch sự: můžete.
# hard
„Nemusíte nosit originál, stačí kopie.“ znamená… | Câu này nghĩa là… | Không cần bản gốc, bản sao là đủ. | Không được mang bản gốc.; Phải mang cả bản gốc và bản sao. | nemusíte = không cần.
„Psi sem nesmí.“ znamená… | Biển „Psi sem nesmí.“ nghĩa là… | Cấm chó vào | Chó phải vào; Chó không muốn vào | nesmí = không được.
Vyberte správnou větu. | Chọn câu đúng. | Moje dcera umí dobře česky. | Moje dcera může dobře česky.; Moje dcera musí dobře česky. | Ngôn ngữ: umět.
Vyberte správnou větu. | Chọn câu đúng. | Nemůžu přijít, musím pracovat. | Nemusím přijít, můžu pracovat.; Neumím přijít, smím pracovat. | Không đến được vì phải làm.
Lékař: „Tři dny nesmíte sportovat.“ | Bác sĩ: „Ba ngày ___ chơi thể thao.“ | không được | không cần; không biết | nesmíte.
Úřednice: „Musíte to podat osobně.“ | Nhân viên: „Phải nộp trực tiếp.“ Bạn: | phải tự đến nộp | gửi qua mạng được; nhờ người khác nộp | osobně = trực tiếp.
# listen
Musíte přinést kopii pasu a potvrzení o ubytování. | Co musí přinést? | Phải mang gì? | kopii pasu a potvrzení o ubytování | jen pas; fotografii | potvrzení o ubytování = xác nhận chỗ ở. | Anh phải mang bản sao hộ chiếu và giấy xác nhận chỗ ở.
Dneska nemůžu, musím vyzvednout dceru ze školky. | Proč nemůže? | Tại sao không thể? | musí vyzvednout dceru | je nemocná; musí do práce | vyzvednout = đón. | Hôm nay tôi không được, tôi phải đón con gái ở mẫu giáo.
Tady nesmíte parkovat, je to jen pro zásobování. | Smí tam parkovat? | Có được đỗ xe ở đó không? | ne | ano; jen v noci | nesmíte = không được. | Ở đây không được đỗ xe, chỗ này chỉ dành cho xe giao hàng.
Nemusíte se objednávat, přijďte kdykoli dopoledne. | Musí se objednat? | Có phải đặt hẹn không? | ne, nemusí | ano, musí; jen telefonicky | nemusíte = không cần. | Không cần đặt lịch, cứ đến lúc nào buổi sáng cũng được.
Můj manžel umí trochu německy, ale česky neumí. | Jaký jazyk manžel neumí? | Chồng không biết tiếng gì? | češtinu | němčinu; angličtinu | česky neumí. | Chồng tôi biết chút tiếng Đức, nhưng không biết tiếng Séc.
`)

const doctor = adultLesson({
  id: 'cza2-doctor', cefr: 'A2', icon: '🩺', title: { cs: 'U lékaře a v lékárně', vi: 'Ở bác sĩ và hiệu thuốc' },
  theory: [
    { cs: 'Bolí mě hlava / zub / břicho / v krku.', vi: '„Bolí mě…“ = tôi bị đau… (bộ phận ở cách 1). Đau họng: „Bolí mě v krku“.' },
    { cs: 'Mám horečku / kašel / rýmu / průjem.', vi: 'Triệu chứng với „mám“: sốt, ho, sổ mũi, tiêu chảy.' },
    { cs: 'praktický lékař, zubař, gynekolog, pediatr', vi: 'Bác sĩ đa khoa (khám đầu tiên, viết giấy giới thiệu), nha sĩ, phụ khoa, bác sĩ nhi.' },
    { cs: 'Kartička pojišťovny, recept, neschopenka', vi: 'Thẻ bảo hiểm (luôn mang theo), đơn thuốc (eRecept – mã gửi qua SMS), giấy nghỉ ốm (eNeschopenka).' },
    { cs: 'Užívejte třikrát denně po jídle.', vi: 'Cách dùng thuốc: 3 lần/ngày sau ăn. „nalačno“ = lúc đói, „před spaním“ = trước khi ngủ.' },
    { cs: 'Pohotovost · záchranka 155 · tísňová linka 112', vi: 'Cấp cứu ngoài giờ (pohotovost), xe cấp cứu 155, số khẩn cấp chung 112.' },
  ],
  phrases: [
    { cs: 'Chtěl bych se objednat k lékaři.', vi: 'Tôi muốn đặt hẹn khám bác sĩ.' },
    { cs: 'Od včera mám vysokou horečku a bolí mě v krku.', vi: 'Từ hôm qua tôi sốt cao và đau họng.' },
    { cs: 'Jsem alergický na penicilin.', vi: 'Tôi bị dị ứng penicillin.' },
    { cs: 'Potřebuji neschopenku do práce.', vi: 'Tôi cần giấy nghỉ ốm cho chỗ làm.' },
  ],
  remember: { cs: 'Bolí mě … · Mám horečku · 155 / 112', vi: 'Luôn mang thẻ bảo hiểm. Khẩn cấp: 155 (cấp cứu), 112 (chung).' },
  tip: 'Lưu trong điện thoại: tên bác sĩ đa khoa, số bảo hiểm, các thuốc đang dùng – bằng tiếng Séc. Tập mô tả triệu chứng: Co vás bolí? Od kdy?',
  mistakes: ['„Já bolím hlava“ → đúng „Bolí mě hlava“.', 'Gọi 158 (cảnh sát) khi cần xe cấp cứu – xe cấp cứu là 155.'],
}, `
# words
hlava | đầu | 🤕
zub | răng | 🦷
břicho | bụng
záda | lưng
krk | cổ, họng
ruka | tay | ✋
noha | chân | 🦵
oko | mắt | 👁️
ucho | tai | 👂
horečka | sốt | 🌡️
kašel | ho
rýma | sổ mũi | 🤧
průjem | tiêu chảy
zvracet | nôn
alergie | dị ứng
lék | thuốc | 💊
recept | đơn thuốc | 📝
tablety | viên thuốc
kapky | thuốc nhỏ giọt | 💧
očkování | tiêm chủng | 💉
pojišťovna | công ty bảo hiểm y tế
kartička pojištěnce | thẻ bảo hiểm y tế | 💳
neschopenka | giấy nghỉ ốm
pohotovost | phòng cấp cứu ngoài giờ | 🚑
čekárna | phòng chờ
# easy
Bolí ___ hlava. | Tôi ___ đau đầu. | mě | já; mi | Bolí mě hlava.
Mám 39 °C. Mám ___. | Tôi 39 độ. Tôi bị ___. | horečku | kašel; rýmu | horečka = sốt.
Bolí mě zub. Jdu k ___. | Đau răng. Tôi đi ___. | zubaři | gynekologovi; kadeřníkovi | zubař = nha sĩ.
Léky kupuji v ___. | Thuốc mua ở ___. | lékárně | čekárně; pojišťovně | lékárna.
Záchranka má číslo ___. | Xe cấp cứu số ___. | 155 | 150; 158 | 155 = záchranná služba.
Hasiči mají číslo ___. | Cứu hỏa số ___. | 150 | 155; 156 | 150 = hasiči.
Policie má číslo ___. | Cảnh sát số ___. | 158 | 155; 150 | 158 = policie.
Evropské tísňové číslo je ___. | Số khẩn cấp châu Âu là ___. | 112 | 911; 115 | 112.
U lékaře čekám v ___. | Ở phòng khám tôi đợi trong ___. | čekárně | lékárně; kuchyni | čekárna = phòng chờ.
K lékaři musím nosit ___. | Đi bác sĩ phải mang ___. | kartičku pojištěnce | jízdenku; kauci | thẻ bảo hiểm.
# medium
Bolí mě ___. (krk – uvnitř) | Tôi đau ___. (họng) | v krku | krk; na krku | Đau họng: bolí mě v krku.
Bolí mě ___. (oči) | Tôi đau ___. | oči | očích; okem | Số nhiều: bolí mě oči.
„Užívejte 3× denně po jídle.“ znamená… | Cách dùng thuốc là… | 3 lần/ngày sau ăn | 3 lần/ngày trước ăn; mỗi 3 ngày | po jídle = sau ăn.
„Nalačno“ znamená… | „Nalačno“ nghĩa là… | khi bụng đói | sau bữa ăn; trước khi ngủ | nalačno = lúc đói.
Jsem nemocný a nemůžu do práce. Potřebuji ___. | Tôi ốm, không đi làm được. Cần ___. | neschopenku | recept; očkování | neschopenka = giấy nghỉ ốm.
V noci a o víkendu jdu na ___. | Ban đêm và cuối tuần tôi đi ___. | pohotovost | poštu; úřad | pohotovost = cấp cứu ngoài giờ.
Jsem ___ na penicilin. | Tôi ___ penicillin. | alergický | nemocný; zdravý | alergický na = dị ứng với.
Na kašel je ___. | Thuốc ho là ___. | sirup | kapky do očí; náplast | sirup = siro.
Lékař mi napsal ___. | Bác sĩ viết cho tôi ___. | recept | účet; neschopenku na auto | recept = đơn thuốc.
„Praktický lékař“ je… | „Praktický lékař“ là… | bác sĩ đa khoa | bác sĩ phẫu thuật; dược sĩ | Khám đầu tiên ở praktický lékař.
# hard
Sestra: „Máte eRecept?“ – ___ | Y tá: „Có đơn thuốc điện tử không?“ – ___ | Ano, mám kód v SMS. | Ano, mám horečku.; Ne, bolí mě zub. | eRecept = mã trong SMS.
Příbalový leták: „Nepodávejte dětem do 12 let.“ | Tờ hướng dẫn: „Không dùng cho trẻ dưới 12 tuổi.“ Con 8 tuổi: | nesmí ten lék užívat | smí, jen polovinu; musí užívat ráno | nepodávejte = đừng cho dùng.
„Doplatek“ v lékárně je… | „Doplatek“ ở hiệu thuốc là… | tiền bù chênh lệch (phần không được bảo hiểm trả) | phí khám; tiền phạt | doplatek = trả thêm.
Lékař: „Potřebujete vyšetření u specialisty, dám vám žádanku.“ | Bác sĩ: „Tôi sẽ đưa giấy…“ Žádanka je… | giấy giới thiệu đi khám chuyên khoa | đơn thuốc; giấy nghỉ ốm | žádanka = giấy chuyển viện/giới thiệu.
Dítě má 40 °C a nereaguje. Co uděláte? | Con sốt 40 độ, không phản ứng. Làm gì? | Zavolám 155. | Počkám do pondělí.; Napíšu e-mail lékaři. | Khẩn cấp: 155.
„Pojištěnec VZP“ znamená… | „Pojištěnec VZP“ là… | người được bảo hiểm ở VZP | nhân viên VZP; bác sĩ VZP | VZP = Všeobecná zdravotní pojišťovna.
# listen
Dobrý den, od pondělí mám kašel a teplotu třicet osm. | Od kdy je nemocný? | Ốm từ khi nào? | od pondělí | od neděle; od včera | od pondělí = từ thứ Hai. | Chào bác sĩ, từ thứ Hai tôi bị ho và sốt ba mươi tám độ.
Berte tyto tablety dvakrát denně, ráno a večer, vždy po jídle. | Kolikrát denně? | Mấy lần mỗi ngày? | dvakrát | třikrát; jednou | dvakrát = hai lần. | Uống thuốc này ngày hai lần, sáng và tối, luôn sau khi ăn.
Paní doktorka ordinuje dnes jen do dvanácti, odpoledne je tu pohotovost. | Do kolika ordinuje doktorka? | Bác sĩ khám đến mấy giờ? | do 12:00 | do 15:00; do 18:00 | do dvanácti. | Hôm nay bác sĩ chỉ khám đến mười hai giờ, buổi chiều có phòng cấp cứu.
Syna bolí ucho a má rýmu, potřebuji ho objednat k pediatrovi. | Co syna bolí? | Con trai đau gì? | ucho | zub; břicho | ucho = tai. | Con trai tôi đau tai và sổ mũi, tôi cần đặt lịch bác sĩ nhi.
Na tenhle lék potřebujete recept, bez receptu vám ho nemůžu dát. | Co potřebuje? | Cần gì để mua thuốc? | recept | pojišťovnu; občanku | recept = đơn thuốc. | Thuốc này cần đơn bác sĩ, không có đơn tôi không bán được.
`)

const office = adultLesson({
  id: 'cza2-office', cefr: 'A2', icon: '🏛️', title: { cs: 'Na úřadě, na poště a v bance', vi: 'Ở cơ quan, bưu điện, ngân hàng' },
  theory: [
    { cs: 'Ministerstvo vnitra (MV) – Odbor azylové a migrační politiky (OAMP)', vi: 'Cơ quan cấp phép cư trú cho người nước ngoài (người Việt hay gọi „MOI“). Cizinecká policie: đăng ký nơi ở, kiểm tra.' },
    { cs: 'prodloužit pobyt, trvalý pobyt, povolení k pobytu, biometrická karta', vi: 'Gia hạn cư trú, thường trú, giấy phép cư trú, thẻ sinh trắc.' },
    { cs: 'Kde je podatelna? · Mám pořadové číslo 42.', vi: 'Phòng nhận hồ sơ (podatelna). Ở cơ quan, bưu điện thường lấy số thứ tự (pořadové číslo).' },
    { cs: 'Doporučený dopis · balík · výpis z účtu', vi: 'Thư bảo đảm (cơ quan hay gửi – phải ký nhận), bưu kiện, sao kê tài khoản.' },
    { cs: 'Výzva · rozhodnutí · lhůta · správní poplatek', vi: 'Giấy mời/yêu cầu · Quyết định · Thời hạn · Lệ phí hành chính. Đọc kỹ „lhůta“ – quá hạn có thể bị phạt.' },
    { cs: 'Datová schránka · Portál občana', vi: 'Hộp thư dữ liệu điện tử (công ty bắt buộc có) và cổng dịch vụ công trực tuyến.' },
  ],
  phrases: [
    { cs: 'Dobrý den, přišel jsem si podat žádost o prodloužení pobytu.', vi: 'Xin chào, tôi đến nộp đơn gia hạn cư trú.' },
    { cs: 'Na poště jsem si vyzvedl doporučený dopis.', vi: 'Tôi đã nhận thư bảo đảm ở bưu điện.' },
    { cs: 'Chtěla bych si založit účet.', vi: 'Tôi muốn mở tài khoản (nữ).' },
    { cs: 'Jaké doklady mám přinést?', vi: 'Tôi phải mang những giấy tờ gì?' },
  ],
  remember: { cs: 'lhůta = thời hạn · rozhodnutí = quyết định', vi: 'Thư bảo đảm từ cơ quan: đọc ngay, ghi lại ngày hết hạn (lhůta).' },
  tip: 'Lưu ảnh tất cả giấy tờ quan trọng. Khi nhận thư từ OAMP, tìm 3 từ: „lhůta“ (hạn), „doložit“ (bổ sung), „rozhodnutí“ (quyết định).',
  mistakes: ['Bỏ qua phiếu báo thư (oznámení o uložení zásilky) – thư cơ quan chỉ giữ ở bưu điện 10 ngày.'],
}, `
# words
úřad | cơ quan | 🏛️
úředník | nhân viên cơ quan (nam)
úřednice | nhân viên cơ quan (nữ)
žádost | đơn xin | 📝
podat žádost | nộp đơn
pobyt | cư trú
trvalý pobyt | thường trú
prodloužit | gia hạn
lhůta | thời hạn | ⏳
rozhodnutí | quyết định
výzva | giấy yêu cầu
poplatek | lệ phí | 💰
kolek | tem lệ phí
doporučený dopis | thư bảo đảm | ✉️
balík | bưu kiện | 📦
vyzvednout | nhận, lấy về
podatelna | phòng nhận hồ sơ
pořadové číslo | số thứ tự | 🎫
účet | tài khoản (ngân hàng)
výpis z účtu | sao kê tài khoản
převod | chuyển khoản | 💸
pobočka | chi nhánh
občanský průkaz | chứng minh thư | 🪪
doklad | giấy tờ
kopie | bản sao | 📄
# easy
Cizinci prodlužují pobyt na ___. | Người nước ngoài gia hạn cư trú ở ___. | Ministerstvu vnitra (OAMP) | finančním úřadě; poště | OAMP thuộc Bộ Nội vụ.
Balík si vyzvednu na ___. | Tôi nhận bưu kiện ở ___. | poště | úřadě práce; bance | pošta.
Peníze ukládám v ___. | Tôi gửi tiền ở ___. | bance | lékárně; podatelně | banka.
„Lhůta“ znamená… | „Lhůta“ nghĩa là… | thời hạn | lệ phí; quyết định | lhůta.
„Poplatek“ znamená… | „Poplatek“ nghĩa là… | lệ phí | quà; giảm giá | poplatek.
„Rozhodnutí“ znamená… | „Rozhodnutí“ nghĩa là… | quyết định | đơn xin; con dấu | rozhodnutí.
Na úřadě si vezmu ___ číslo. | Ở cơ quan tôi lấy ___. | pořadové | telefonní; popisné | Số thứ tự.
Chci poslat peníze. Udělám ___. | Tôi muốn gửi tiền. Tôi làm ___. | převod | výpis; balík | převod = chuyển khoản.
„Kopie“ je… | „Kopie“ là… | bản sao | bản gốc; chữ ký | kopie.
Žádost podávám na ___. | Nộp đơn ở ___. | podatelně | čekárně; pokladně v obchodě | podatelna.
# medium
Dostal jsem „Výzvu k doložení dokladů“. Co mám udělat? | Nhận „Výzva k doložení…“. Phải làm gì? | Donést chybějící doklady. | Zaplatit pokutu.; Nic, je to reklama. | doložit = bổ sung giấy tờ.
„Oznámení o uložení zásilky“ znamená… | Phiếu này nghĩa là… | có thư đang giữ ở bưu điện, phải đến lấy | thư đã bị trả lại; bưu kiện bị mất | uložení = lưu giữ.
Úřední dopis je uložen na poště ___ dní. | Thư của cơ quan được giữ ở bưu điện ___ ngày. | 10 | 30; 2 | 10 ngày – sau đó coi như bạn đã nhận, thời hạn bắt đầu tính.
„Doporučeně“ znamená… | „Doporučeně“ nghĩa là… | gửi bảo đảm (có ký nhận) | gửi nhanh; gửi miễn phí | doporučený dopis.
Pro hypotéku banka chce ___. | Để vay mua nhà, ngân hàng cần ___. | výpis z účtu a potvrzení o příjmu | jen pas; rodný list dětí | výpis + xác nhận thu nhập.
„Číslo účtu“ v Česku má tvar… | Số tài khoản ở Séc có dạng… | 123456789/0800 | +420 123 456; CZ-123 | số/mã ngân hàng.
„Správní poplatek 2 500 Kč“ – co to je? | „Správní poplatek 2 500 Kč“ là gì? | lệ phí hành chính phải trả | tiền phạt; tiền hoàn lại | správní poplatek.
„Ověřená kopie“ je… | „Ověřená kopie“ là… | bản sao có chứng thực | bản sao màu; bản gốc | ověřená = chứng thực (Czech POINT, bưu điện).
Kde si nechám ověřit kopii? | Chứng thực bản sao ở đâu? | na Czech POINTu nebo u notáře | v lékárně; v bance na pokladně | Czech POINT có ở bưu điện, ủy ban.
„Úřední hodiny“ znamená… | „Úřední hodiny“ nghĩa là… | giờ làm việc với dân | giờ nghỉ trưa; giờ làm của bác sĩ | úřední hodiny.
# hard
„Lhůta pro podání žádosti je nejpozději 90 dní před koncem platnosti.“ | Thời hạn nộp đơn là… | chậm nhất 90 ngày trước khi hết hạn | sau khi hết hạn 90 ngày; đúng 90 ngày | nejpozději = chậm nhất.
Úřednice: „Rozhodnutí nabude právní moci za 15 dní.“ | Ý nghĩa? | Quyết định có hiệu lực pháp lý sau 15 ngày | Phải nộp lại sau 15 ngày; Quyết định bị hủy | právní moc = hiệu lực.
„Odvolání“ proti rozhodnutí je… | „Odvolání“ là… | kháng nghị (khiếu nại) quyết định | gia hạn; nộp lệ phí | odvolat se = kháng nghị.
Banka: „Kartu vám zablokujeme.“ Kdy to říká? | Khi nào ngân hàng nói câu này? | Když jste kartu ztratil. | Když jste dostal výplatu.; Když jste si založil účet. | zablokovat = khóa thẻ.
„Plná moc“ je… | „Plná moc“ là… | giấy ủy quyền | quyền lực tuyệt đối; giấy phép lái xe | plná moc = ủy quyền.
„Hlášení změny adresy“ musí cizinec udělat… | Báo thay đổi địa chỉ, người nước ngoài phải làm… | v zákonné lhůtě (do 30 dnů) | jen jednou za 5 let; nikdy | Phải báo trong hạn luật định.
# listen
Na podání žádosti si musíte vzít pořadové číslo u vchodu. | Co si musí vzít? | Phải lấy gì? | pořadové číslo | formulář; kolek | pořadové číslo. | Để nộp đơn, anh phải lấy số thứ tự ở cửa vào.
Váš dopis je uložený na poště do patnáctého. | Do kdy si musí dopis vyzvednout? | Lấy thư trước ngày nào? | do 15. | do 5.; do 25. | do patnáctého. | Thư của anh được giữ ở bưu điện đến ngày mười lăm.
Správní poplatek můžete zaplatit kartou přímo tady u přepážky. | Jak může zaplatit? | Trả lệ phí thế nào? | kartou u přepážky | jen hotově; převodem z banky | kartou = thẻ. | Lệ phí hành chính có thể trả bằng thẻ ngay tại quầy này.
Chcete převod okamžitý, nebo standardní? Okamžitý je zdarma. | Kolik stojí okamžitý převod? | Chuyển khoản tức thì giá bao nhiêu? | nic | 10 Kč; 50 Kč | zdarma = miễn phí. | Anh muốn chuyển khoản nhanh hay thường? Chuyển nhanh miễn phí.
Úřad má úřední hodiny v pondělí a ve středu od osmi do sedmnácti. | Kdy jsou úřední hodiny? | Giờ làm việc khi nào? | pondělí a středa | úterý a čtvrtek; každý den | pondělí, středa. | Cơ quan làm việc thứ Hai và thứ Tư từ tám giờ đến mười bảy giờ.
`)

const housing = adultLesson({
  id: 'cza2-housing', cefr: 'A2', icon: '🔑', title: { cs: 'Nájem a bydlení', vi: 'Thuê nhà và chi phí' },
  theory: [
    { cs: 'nájemní smlouva, nájemník, pronajímatel', vi: 'Hợp đồng thuê, người thuê, người cho thuê (chủ nhà).' },
    { cs: 'nájemné + zálohy na služby (voda, teplo, odpad)', vi: 'Tiền thuê + tiền tạm ứng dịch vụ. Cuối năm có „vyúčtování“ (quyết toán) – trả thêm hoặc được hoàn.' },
    { cs: 'kauce = jistota', vi: 'Tiền đặt cọc, tối đa 3 tháng tiền thuê. Trả lại khi dọn đi nếu không hư hỏng.' },
    { cs: 'výpověď, výpovědní lhůta 3 měsíce', vi: 'Chấm dứt hợp đồng; thời hạn báo trước thường 3 tháng.' },
    { cs: 'potvrzení o ubytování', vi: 'Giấy xác nhận chỗ ở – cần cho hồ sơ cư trú, chủ nhà ký (có thể cần công chứng chữ ký).' },
    { cs: 'Nefunguje… / Teče… / Je rozbitý…', vi: 'Báo hỏng hóc: Nefunguje topení (sưởi hỏng), Teče voda (nước rò), Rozbité okno (cửa sổ vỡ).' },
  ],
  phrases: [
    { cs: 'Kolik se platí za energie?', vi: 'Tiền năng lượng (điện, ga) trả bao nhiêu?' },
    { cs: 'Potřebuji od vás potvrzení o ubytování.', vi: 'Tôi cần anh/chị ký giấy xác nhận chỗ ở.' },
    { cs: 'V koupelně teče voda, můžete poslat instalatéra?', vi: 'Phòng tắm bị rò nước, anh/chị cử thợ nước được không?' },
    { cs: 'Chci dát výpověď z nájmu.', vi: 'Tôi muốn chấm dứt hợp đồng thuê.' },
  ],
  remember: { cs: 'nájemné + zálohy · kauce · výpověď', vi: 'Hợp đồng thuê: đọc kỹ tiền cọc, thời hạn báo trước, ai trả sửa chữa.' },
  tip: 'Trước khi ký hợp đồng thuê, chụp ảnh tình trạng căn hộ và ghi chỉ số đồng hồ (elektroměr, vodoměr, plynoměr) có ngày.',
  mistakes: ['Không đọc „vyúčtování“ – có thể phải trả thêm vài nghìn Kč.'],
}, `
# words
nájemné | tiền thuê nhà
nájemník | người thuê
pronajímatel | chủ cho thuê
nájemní smlouva | hợp đồng thuê | 📄
kauce | tiền cọc | 💰
záloha | tiền tạm ứng
vyúčtování | quyết toán
energie | năng lượng (điện, ga) | ⚡
elektřina | điện | 🔌
plyn | ga | 🔥
voda | nước | 💧
odpad | rác | 🗑️
výpověď | chấm dứt hợp đồng
stěhovat se | chuyển nhà | 📦
zařízený | có đồ đạc
nezařízený | không có đồ đạc
podlaha | sàn nhà
stěna | tường
kohoutek | vòi nước | 🚰
instalatér | thợ nước | 🔧
elektrikář | thợ điện
rozbitý | bị hỏng, vỡ
plíseň | nấm mốc
realitní kancelář | công ty bất động sản | 🏢
# easy
Každý měsíc platím ___. | Mỗi tháng tôi trả ___. | nájemné | kauci; výpověď | nájemné = tiền thuê.
Kdo pronajímá byt? | Ai cho thuê nhà? | pronajímatel | nájemník; instalatér | pronajímatel.
Kdo v bytě bydlí a platí? | Ai ở và trả tiền? | nájemník | pronajímatel; soused | nájemník.
Teče kohoutek. Volám ___. | Vòi nước chảy. Gọi ___. | instalatéra | elektrikáře; zubaře | instalatér = thợ nước.
Nesvítí světlo. Volám ___. | Đèn không sáng. Gọi ___. | elektrikáře | instalatéra; kadeřníka | elektrikář.
Byt s nábytkem je ___. | Căn hộ có đồ đạc là ___. | zařízený | nezařízený; prázdný | zařízený.
Odpad dáváme do ___. | Rác bỏ vào ___. | popelnice | ledničky; pračky | popelnice = thùng rác.
Plast patří do ___ kontejneru. | Nhựa bỏ vào thùng màu ___. | žlutého | modrého; zeleného | Séc: nhựa = vàng, giấy = xanh dương, thủy tinh = xanh lá.
Papír patří do ___ kontejneru. | Giấy bỏ vào thùng ___. | modrého | žlutého; hnědého | Giấy = xanh dương.
Sklo patří do ___ kontejneru. | Thủy tinh bỏ vào thùng ___. | zeleného (bílého) | žlutého; modrého | Thủy tinh = xanh lá / trắng.
# medium
„Kauce“ se vrací… | Tiền cọc được trả lại… | khi dọn đi, nếu không hư hỏng | mỗi tháng; không bao giờ | kauce.
„Nájemné 12 000 Kč + zálohy 3 000 Kč“. Kolik platím měsíčně? | Mỗi tháng trả bao nhiêu? | 15 000 Kč | 12 000 Kč; 9 000 Kč | 12 000 + 3 000.
„Vyúčtování“ přijde… | „Vyúčtování“ đến… | một lần/năm | mỗi tuần; khi ký hợp đồng | vyúčtování = quyết toán hằng năm.
„Výpovědní lhůta je 3 měsíce.“ znamená… | Câu này nghĩa là… | phải báo trước 3 tháng | được ở miễn phí 3 tháng; hợp đồng 3 tháng | výpovědní lhůta.
V rohu je černá ___. Musím větrat. | Ở góc tường có ___ đen. Phải thông gió. | plíseň | podlaha; kohoutek | plíseň = nấm mốc.
Pro pobyt potřebuji ___ o ubytování. | Hồ sơ cư trú cần giấy ___ chỗ ở. | potvrzení | výpověď; vyúčtování | potvrzení o ubytování.
Hledám byt přes ___. | Tôi tìm nhà qua ___. | realitní kancelář | pojišťovnu; lékárnu | realitka.
„Provize realitní kanceláře“ je… | „Provize…“ là… | phí môi giới | tiền thuê; tiền điện | provize = hoa hồng.
Zítra se ___ do nového bytu. | Mai tôi ___ đến căn hộ mới. | stěhuji | bydlím; prodlužuji | stěhovat se = chuyển nhà.
„Nájem na dobu určitou“ je… | „Nájem na dobu určitou“ là… | thuê có thời hạn | thuê vô thời hạn; thuê theo ngày | určitá = xác định.
# hard
Smlouva: „Drobné opravy do 1 000 Kč hradí nájemník.“ | Ai trả sửa nhỏ dưới 1 000 Kč? | người thuê | chủ nhà; công ty bảo hiểm | hradí = chi trả.
Smlouva: „Domácí zvířata pouze se souhlasem pronajímatele.“ | Nuôi thú cưng được không? | chỉ khi chủ nhà đồng ý | cấm hoàn toàn; tự do | souhlas = đồng ý.
„Noční klid od 22 do 6 hodin“ znamená… | Câu này nghĩa là… | giữ yên lặng từ 22 giờ đến 6 giờ | khóa cửa lúc 22 giờ; tắt sưởi ban đêm | noční klid.
Napište správně majiteli: | Viết đúng cho chủ nhà: | Dobrý den, v kuchyni nefunguje sporák. Můžete prosím poslat opraváře? | Ahoj, sporák je kaput, dělej něco.; Sporák nefunguje, zaplaťte mi. | Lịch sự, rõ ràng.
„Předávací protokol“ je… | „Předávací protokol“ là… | biên bản bàn giao nhà | hợp đồng mua; hóa đơn điện | předat = bàn giao.
„Stav měřidel“ zapíšeme při… | Ghi chỉ số đồng hồ khi… | khi chuyển vào và chuyển đi | mỗi ngày; không cần | měřidla = đồng hồ điện, nước, ga.
# listen
Nájem je třináct tisíc, k tomu zálohy na vodu a teplo dva a půl tisíce. | Kolik jsou zálohy? | Tiền tạm ứng bao nhiêu? | 2 500 Kč | 13 000 Kč; 15 500 Kč | dva a půl tisíce. | Tiền thuê mười ba nghìn, cộng tiền ứng trước nước và sưởi hai nghìn rưỡi.
Kauci vám vrátím, až se odstěhujete a byt bude v pořádku. | Kdy vrátí kauci? | Khi nào trả cọc? | po odstěhování | hned; za rok | až se odstěhujete. | Tiền đặt cọc tôi sẽ trả lại khi anh chuyển đi và căn hộ không hư hỏng.
V kuchyni kape kohoutek a v koupelně je plíseň. | Co je v koupelně? | Phòng tắm có gì? | plíseň | kape kohoutek; rozbité okno | plíseň. | Vòi nước bếp bị nhỏ giọt, trong phòng tắm bị mốc.
Výpověď musíte podat písemně, lhůta jsou tři měsíce. | Jak se podává výpověď? | Chấm dứt hợp đồng bằng cách nào? | písemně | telefonicky; ústně u souseda | písemně = bằng văn bản. | Báo chấm dứt hợp đồng phải làm bằng văn bản, thời hạn ba tháng.
Plasty dávejte do žlutého kontejneru za domem. | Kam patří plasty? | Nhựa bỏ đâu? | do žlutého kontejneru | do modrého; do koše v bytě | žlutý = vàng. | Rác nhựa bỏ vào thùng màu vàng sau nhà.
`)

const work = adultLesson({
  id: 'cza2-work', cefr: 'A2', icon: '💼', title: { cs: 'Práce a zaměstnání', vi: 'Công việc và việc làm' },
  theory: [
    { cs: 'zaměstnanec × OSVČ (živnostník)', vi: 'Người làm thuê (có hợp đồng lao động) và người tự kinh doanh (có giấy phép kinh doanh – živnostenský list). Nhiều người Việt là OSVČ.' },
    { cs: 'pracovní smlouva, DPP, DPČ', vi: 'Hợp đồng lao động; DPP = thỏa thuận làm việc (tối đa 300 giờ/năm/chủ); DPČ = thỏa thuận hoạt động (tối đa nửa tuần làm).' },
    { cs: 'hrubá mzda × čistá mzda', vi: 'Lương gộp (trước thuế) và lương thực nhận (sau khi trừ thuế, bảo hiểm).' },
    { cs: 'dovolená, přesčas, směna, zkušební doba', vi: 'Nghỉ phép (tối thiểu 4 tuần/năm), làm thêm giờ, ca làm, thời gian thử việc.' },
    { cs: 'Úřad práce · Životopis · Pohovor', vi: 'Văn phòng việc làm (thất nghiệp, trợ cấp) · Sơ yếu lý lịch (CV) · Phỏng vấn.' },
  ],
  phrases: [
    { cs: 'Hledám práci na plný úvazek.', vi: 'Tôi tìm việc toàn thời gian.' },
    { cs: 'Jaká je mzda a pracovní doba?', vi: 'Lương và giờ làm thế nào?' },
    { cs: 'Mám živnostenský list na kadeřnictví.', vi: 'Tôi có giấy phép kinh doanh nghề làm tóc.' },
    { cs: 'Chtěl bych si vzít dovolenou v srpnu.', vi: 'Tôi muốn nghỉ phép vào tháng 8.' },
  ],
  remember: { cs: 'hrubá mzda − daně a pojištění = čistá mzda', vi: 'OSVČ = tự kinh doanh · zaměstnanec = làm thuê' },
  tip: 'Viết bằng tiếng Séc 5 câu về công việc của mình: làm gì, ở đâu, từ mấy giờ, thích gì. Câu hỏi về công việc gần như chắc chắn có trong phần nói.',
  mistakes: ['Nhầm „hrubá mzda“ (gộp) với „čistá“ (thực nhận).'],
}, `
# words
práce | công việc | 💼
zaměstnání | việc làm
zaměstnanec | người làm thuê
zaměstnavatel | chủ lao động
OSVČ | người tự kinh doanh
živnostenský list | giấy phép kinh doanh | 📜
smlouva | hợp đồng
mzda | tiền lương | 💵
výplata | ngày/tiền trả lương
hrubá mzda | lương gộp
čistá mzda | lương thực nhận
úvazek | mức thời gian làm (toàn/bán thời gian)
směna | ca làm
přesčas | làm thêm giờ
dovolená | nghỉ phép | 🏖️
zkušební doba | thử việc
pohovor | phỏng vấn | 🤝
životopis | sơ yếu lý lịch | 📄
kolega | đồng nghiệp
šéf | sếp
nezaměstnaný | thất nghiệp
úřad práce | văn phòng việc làm
výpověď | thôi việc
podnikat | kinh doanh
# easy
Člověk, který pracuje pro firmu, je ___. | Người làm cho công ty là ___. | zaměstnanec | zaměstnavatel; zákazník | zaměstnanec.
Firma, která dává práci, je ___. | Công ty cho việc làm là ___. | zaměstnavatel | zaměstnanec; úřad práce | zaměstnavatel.
Peníze za práci = ___. | Tiền công = ___. | mzda | nájem; kauce | mzda.
Na pohovor potřebuji ___. | Đi phỏng vấn cần ___. | životopis | recept; jízdenku | životopis = CV.
Kdo nemá práci, je ___. | Người không có việc là ___. | nezaměstnaný | zaměstnaný; podnikatel | nezaměstnaný.
V létě mám dva týdny ___. | Hè tôi có hai tuần ___. | dovolenou | směnu; výpověď | dovolená = nghỉ phép.
Pracuji od 6 do 14. Mám ranní ___. | Làm 6–14 giờ. Tôi làm ca ___. | směnu | dovolenou; mzdu | ranní směna = ca sáng.
Pracuji 2 hodiny navíc. Dělám ___. | Làm thêm 2 tiếng. Tôi làm ___. | přesčas | dovolenou; úvazek | přesčas.
Člověk, se kterým pracuji, je můj ___. | Người làm cùng tôi là ___ của tôi. | kolega | šéf; zákazník | kolega = đồng nghiệp.
Mám vlastní obchod, ___. | Tôi có cửa hàng riêng, tôi ___. | podnikám | jsem nezaměstnaný; studuji | podnikat.
# medium
„Plný úvazek“ znamená… | „Plný úvazek“ nghĩa là… | làm toàn thời gian (~40 giờ/tuần) | bán thời gian; làm tự do | plný = đầy đủ.
„Poloviční úvazek“ znamená… | „Poloviční úvazek“ nghĩa là… | làm nửa thời gian | làm 2 việc; làm ca đêm | poloviční = một nửa.
Kolik dostanu na účet? To je ___ mzda. | Số tiền vào tài khoản là lương ___. | čistá | hrubá; minimální | čistá = thực nhận.
„Zkušební doba 3 měsíce“ znamená… | „Zkušební doba 3 měsíce“ là… | 3 tháng thử việc | nghỉ 3 tháng; lương sau 3 tháng | zkušební doba.
Kde dostanu podporu v nezaměstnanosti? | Trợ cấp thất nghiệp nhận ở đâu? | na úřadu práce | na finančním úřadě; v bance | Úřad práce.
Pro živnost potřebuji ___. | Để kinh doanh cần ___. | živnostenský list | pracovní smlouvu; neschopenku | živnostenský list.
Živnostenský list vydává ___. | Giấy phép kinh doanh do ___ cấp. | živnostenský úřad | úřad práce; policie | živnostenský úřad.
„DPP“ je… | „DPP“ là… | thỏa thuận làm việc (tối đa 300 giờ/năm) | hợp đồng vô thời hạn; bảo hiểm | dohoda o provedení práce.
Šéf: „Výplata je vždy 15. v měsíci.“ | Lương trả khi nào? | ngày 15 hằng tháng | 15 ngày một lần; vào thứ Sáu | výplata = lương.
Dala jsem ___. Končím v práci. | Tôi đã ___. Tôi nghỉ việc. | výpověď | dovolenou; přesčas | dát výpověď = xin nghỉ việc.
# hard
Inzerát: „Hledáme prodavačku, HPP, ranní/odpolední směny, nástup ihned.“ HPP je… | „HPP“ là… | việc chính thức toàn thời gian (hlavní pracovní poměr) | làm theo giờ; thực tập | HPP = hlavní pracovní poměr.
Inzerát: „… nástup ihned“ znamená… | „Nástup ihned“ là… | bắt đầu làm ngay | phỏng vấn ngay; trả lương ngay | nástup = bắt đầu làm.
OSVČ si musí platit ___. | OSVČ phải tự đóng ___. | zdravotní a sociální pojištění | jen nájem; nic | Bảo hiểm y tế và xã hội.
Na pohovoru se zeptáte: | Ở buổi phỏng vấn bạn hỏi: | Jaká je pracovní doba a kdy začíná směna? | Kolik je vám let?; Proč jste tak drahý? | Câu hỏi phù hợp.
„Pracovní neschopnost“ znamená… | „Pracovní neschopnost“ là… | nghỉ ốm (không làm việc được) | không có kinh nghiệm; bị đuổi việc | neschopnost = không có khả năng.
„Mzdu vyplácíme převodem na účet.“ znamená… | Câu này nghĩa là… | lương trả bằng chuyển khoản | lương trả tiền mặt; không trả lương | převod = chuyển khoản.
# listen
Hledáme kuchaře na plný úvazek, mzda třicet dva tisíc hrubého. | Jaká je mzda? | Lương bao nhiêu? | 32 000 Kč hrubého | 32 000 Kč čistého; 23 000 Kč hrubého | třicet dva tisíc hrubého. | Chúng tôi tuyển đầu bếp toàn thời gian, lương ba mươi hai nghìn trước thuế.
Pracuji na dvě směny, jeden týden ranní, druhý odpolední. | Jak pracuje? | Làm thế nào? | na dvě směny | jen v noci; jen o víkendu | dvě směny = hai ca. | Tôi làm hai ca, một tuần ca sáng, tuần sau ca chiều.
Zkušební doba je tři měsíce, potom smlouva na dobu neurčitou. | Jak dlouhá je zkušební doba? | Thử việc bao lâu? | tři měsíce | tři týdny; rok | tři měsíce. | Thử việc ba tháng, sau đó là hợp đồng không thời hạn.
Mám živnost, dělám nehty a řasy. | Co dělá? | Người này làm gì? | nehty a řasy | vlasy a masáže; účetnictví | nehty = móng, řasy = mi. | Tôi có giấy phép kinh doanh, làm móng và nối mi.
V srpnu mám čtrnáct dní dovolenou, pojedeme do Chorvatska. | Kolik dní dovolené má? | Nghỉ phép bao nhiêu ngày? | čtrnáct | čtyři; čtyřicet | čtrnáct = 14. | Tháng Tám tôi được nghỉ phép mười bốn ngày, chúng tôi đi Croatia.
`)

const school = adultLesson({
  id: 'cza2-school', cefr: 'A2', icon: '🎒', title: { cs: 'Škola dětí', vi: 'Trường học của con' },
  theory: [
    { cs: 'mateřská škola (školka), základní škola (ZŠ), střední škola', vi: 'Mẫu giáo (năm cuối bắt buộc, từ 5 tuổi), trường cơ sở lớp 1–9 (bắt buộc), trung học.' },
    { cs: 'třídní učitelka, ředitel, družina', vi: 'Giáo viên chủ nhiệm, hiệu trưởng, lớp trông trẻ sau giờ học (družina).' },
    { cs: 'třídní schůzky, žákovská knížka, Bakaláři / EduPage', vi: 'Họp phụ huynh, sổ liên lạc; ứng dụng trường hay dùng: Bakaláři, EduPage, Škola Online.' },
    { cs: 'omluvenka – omluvit dítě', vi: 'Giấy xin phép nghỉ học. Phụ huynh phải xin phép cho con (thường trong 3 ngày).' },
    { cs: 'známky 1–5, vysvědčení', vi: 'Điểm 1 (giỏi nhất) đến 5 (kém). Học bạ (vysvědčení) phát cuối tháng 1 và 30/6.' },
    { cs: 'zápis do 1. třídy – v dubnu', vi: 'Ghi danh vào lớp 1: tháng 4. Vào mẫu giáo: tháng 5.' },
  ],
  phrases: [
    { cs: 'Dobrý den, omlouvám syna, je nemocný.', vi: 'Xin chào, tôi xin phép cho con trai nghỉ, cháu bị ốm.' },
    { cs: 'Jak se mé dceři daří ve škole?', vi: 'Con gái tôi học hành ở trường thế nào?' },
    { cs: 'Můžu si promluvit s třídní učitelkou?', vi: 'Tôi nói chuyện với cô chủ nhiệm được không?' },
    { cs: 'Vyzvednu ho v družině ve čtyři.', vi: 'Tôi đón cháu ở lớp trông trẻ lúc 4 giờ.' },
  ],
  remember: { cs: 'omluvenka · třídní schůzky · známka 1 = výborně', vi: 'Điểm 1 là tốt nhất, 5 là kém nhất (ngược với Việt Nam).' },
  tip: 'Cài app trường của con (Bakaláři/EduPage) và đọc tin nhắn của cô giáo mỗi ngày – đây là bài đọc thực tế rất tốt. Học thêm ở mục Czech Kids của các con.',
  mistakes: ['Nghĩ điểm 5 là giỏi – ở Séc 5 là kém nhất.'],
}, `
# words
školka | mẫu giáo | 🧸
základní škola | trường cơ sở | 🏫
třída | lớp
třídní učitelka | cô chủ nhiệm | 👩‍🏫
ředitel | hiệu trưởng
žák | học sinh
družina | lớp trông trẻ sau giờ học
úkol | bài tập về nhà | 📝
rozvrh | thời khóa biểu | 📅
známka | điểm số
vysvědčení | học bạ, phiếu điểm | 📜
omluvenka | giấy xin nghỉ học
třídní schůzky | họp phụ huynh
prázdniny | kỳ nghỉ hè/lễ | 🏖️
přestávka | giờ ra chơi
oběd | bữa trưa | 🍲
jídelna | căng tin
penál | hộp bút | ✏️
sešit | vở | 📓
učebnice | sách giáo khoa | 📚
zápis | ghi danh
výlet | chuyến dã ngoại | 🚌
kroužek | câu lạc bộ ngoại khóa | ⚽
tělocvik | giờ thể dục
# easy
Dítě 4 roky chodí do ___. | Trẻ 4 tuổi đi ___. | školky | základní školy; družiny | školka = mẫu giáo.
Nejlepší známka v Česku je ___. | Điểm tốt nhất ở Séc là ___. | 1 | 5; 10 | 1 = výborný.
Nejhorší známka je ___. | Điểm kém nhất là ___. | 5 | 1; 0 | 5 = nedostatečný.
Úkoly dítě dělá ___. | Bài tập làm ở ___. | doma | ve školce; na úřadě | úkol = bài về nhà.
Obědy jsou v ___. | Ăn trưa ở ___. | jídelně | tělocvičně; družině na hřišti | jídelna = căng tin.
Po vyučování je dítě v ___. | Sau giờ học, con ở ___. | družině | ředitelně; jídelně v noci | družina.
Školní rok začíná ___. | Năm học bắt đầu ___. | 1. září | 1. ledna; 1. června | 1. 9.
Letní prázdniny jsou v ___. | Nghỉ hè vào ___. | červenci a srpnu | červnu a září; prosinci | Tháng 7 và 8.
Píšu do ___. | Tôi viết vào ___. | sešitu | penálu; rozvrhu | sešit = vở.
Dítě je nemocné. Napíšu ___. | Con ốm. Tôi viết ___. | omluvenku | vysvědčení; úkol | omluvenka.
# medium
„Třídní schůzky“ jsou… | „Třídní schůzky“ là… | họp phụ huynh | giờ ra chơi; lễ khai giảng | schůzky = buổi họp.
Vysvědčení děti dostávají ___. | Học bạ phát ___. | v lednu a v červnu | každý měsíc; jen jednou za 9 let | Cuối kỳ 1 và cuối năm.
Zápis do 1. třídy je obvykle v ___. | Ghi danh lớp 1 thường vào tháng ___. | dubnu | září; prosinci | Tháng 4.
Do školy chodí povinně děti ___. | Đi học bắt buộc ___. | 9 let (1.–9. třída) | 5 let; 12 let | Bắt buộc 9 năm.
Poslední rok ve školce je ___. | Năm cuối mẫu giáo là ___. | povinný | zakázaný; placený navíc | Bắt buộc từ 5 tuổi.
Paní učitelka píše: „Zítra si děti přinesou cvičky na tělocvik.“ Co dítě potřebuje? | Con cần mang gì? | sportovní obuv | sešit; peníze na výlet | cvičky = giày thể thao trong nhà.
„Kroužek“ je… | „Kroužek“ là… | hoạt động ngoại khóa | lớp học chính; vòng tròn trên giấy | kroužek = CLB.
Paní učitelka: „Váš syn zapomíná úkoly.“ Co to znamená? | Cô giáo nói gì? | Con hay quên bài tập về nhà. | Con làm bài rất tốt.; Con hay đi muộn. | zapomínat = hay quên.
„Ředitelské volno“ znamená… | „Ředitelské volno“ là… | ngày nghỉ do hiệu trưởng cho | ngày họp phụ huynh; ngày thi | volno = nghỉ.
„Pozdní příchod“ je… | „Pozdní příchod“ là… | đi học muộn | về sớm; nghỉ ốm | pozdní = muộn.
# hard
Napište omluvenku správně: | Viết giấy xin nghỉ đúng: | Omlouvám syna Minha z vyučování 3.–4. 3. z důvodu nemoci. | Syn Minh nebyl škola, nemocný.; Minh omlouvá paní učitelku. | Mẫu: Omlouvám + tên + từ ngày… + lý do.
„Dítě má poznámku za vyrušování.“ znamená… | Câu này nghĩa là… | con bị ghi nhận xét vì làm ồn trong lớp | con được khen; con bị ốm | poznámka = nhận xét (thường là phê bình).
„Pochvala třídní učitelky“ znamená… | „Pochvala“ là… | lời khen của cô chủ nhiệm | lời phê bình; điểm kém | pochvala = khen.
„Doučování“ je… | „Doučování“ là… | dạy kèm | thi lại; nghỉ học | doučování.
„Opravná zkouška“ je… | „Opravná zkouška“ là… | thi lại | kiểm tra giữa kỳ; thi vào lớp 1 | opravná = sửa lại.
„Asistent pedagoga“ je… | „Asistent pedagoga“ là… | trợ giảng (hỗ trợ học sinh trong lớp) | hiệu phó; phụ huynh | asistent.
# listen
Třídní schůzky budou ve čtvrtek v pět hodin ve třídě 3.B. | Kdy budou schůzky? | Họp phụ huynh khi nào? | ve čtvrtek v 17:00 | ve středu v 17:00; ve čtvrtek v 15:00 | čtvrtek, pět hodin. | Họp phụ huynh vào thứ Năm lúc năm giờ ở lớp 3.B.
Zítra jedeme na výlet, děti potřebují svačinu a pláštěnku. | Co děti potřebují? | Con cần mang gì? | svačinu a pláštěnku | peníze a sešit; jen učebnici | svačina = đồ ăn nhẹ, pláštěnka = áo mưa. | Mai đi dã ngoại, các con cần mang đồ ăn nhẹ và áo mưa.
Váš syn dnes dostal jedničku z matematiky. | Jakou známku dostal? | Con được điểm mấy? | 1 | 5; 3 | jednička = điểm 1. | Hôm nay con trai anh chị được điểm một môn toán.
Družina je otevřená do půl páté. | Do kolika je družina? | Lớp trông trẻ đến mấy giờ? | do 16:30 | do 15:30; do 17:30 | půl páté = 4:30. | Lớp sinh hoạt sau giờ học mở cửa đến bốn rưỡi.
Omluvenku prosím pošlete přes Bakaláře do tří dnů. | Jak poslat omluvenku? | Gửi giấy xin nghỉ thế nào? | přes Bakaláře | poštou; přes ředitele osobně | přes aplikaci Bakaláři. | Giấy xin phép nghỉ học vui lòng gửi qua Bakaláři trong ba ngày.
`)

export const A2 = [akuz, lokal, past, future, modal, doctor, office, housing, work, school]
