// Prvouka (Tự nhiên – Xã hội) lớp 1–3
import { bankLesson, type Item } from './bank'

const RVP = 'RVP ZV – Člověk a jeho svět, đầu ra cuối lớp 3; thứ tự bài tùy bộ sách'
const base = { subject: 'prvouka' as const, rvp: RVP }

// ===== Lớp 1 =====
const family = bankLesson({ ...base, id: 'p1-family', grade: 1, icon: '👨‍👩‍👧',
  title: { cs: 'Rodina a domov', vi: 'Gia đình và ngôi nhà' },
  theory: [
    { cs: 'Rodinu tvoří rodiče a děti: máma, táta, sestra, bratr.', vi: 'Gia đình gồm bố mẹ và các con: máma (mẹ), táta (bố), sestra (chị/em gái), bratr (anh/em trai).' },
    { cs: 'Prarodiče jsou babička a dědeček.', vi: 'Ông bà là babička (bà) và dědeček (ông).' },
    { cs: 'Doma máme kuchyň, koupelnu, ložnici a obývací pokoj.', vi: 'Trong nhà có bếp (kuchyň), phòng tắm (koupelna), phòng ngủ (ložnice) và phòng khách (obývací pokoj).' },
  ],
  terms: [{ cs: 'rodina', vi: 'gia đình' }, { cs: 'rodiče', vi: 'bố mẹ' }, { cs: 'prarodiče', vi: 'ông bà' }, { cs: 'teta, strýc', vi: 'cô/dì, chú/bác' }],
  remember: { cs: 'máma, táta, sestra, bratr, babička, dědeček', vi: 'mẹ, bố, chị/em gái, anh/em trai, bà, ông' },
  phrases: [{ cs: 'Kdo patří do tvé rodiny?', vi: 'Nhà con có những ai?' }, { cs: 'Kde vaříme?', vi: 'Mình nấu ăn ở đâu?' }],
  mistakes: ['Tiếng Séc không phân biệt anh/em như tiếng Việt: bratr = anh hoặc em trai.'],
  parentTip: 'Vẽ cây gia đình cùng con và ghi tên tiếng Séc: máma, táta, babička…',
}, [
  ['Kdo je maminka tvé maminky?', 'Mẹ của mẹ con là ai?', 'babička', ['teta', 'sestra'], 'Mẹ của mẹ là bà (babička).'],
  ['Tatínek tvého tatínka je…', 'Bố của bố con là…', 'dědeček', ['strýc', 'bratr'], 'Bố của bố là ông (dědeček).'],
  ['Kde vaříme jídlo?', 'Mình nấu ăn ở đâu?', 'v kuchyni', ['v koupelně', 'v ložnici'], 'Nấu ăn ở bếp (v kuchyni).'],
  ['Kde se myjeme?', 'Mình tắm rửa ở đâu?', 'v koupelně', ['v kuchyni', 'v obývacím pokoji'], 'Tắm rửa ở phòng tắm (v koupelně).'],
  ['Kde spíme?', 'Mình ngủ ở đâu?', 'v ložnici', ['v kuchyni', 'v garáži'], 'Ngủ ở phòng ngủ (v ložnici).'],
  ['Sestra maminky je tvoje…', 'Chị/em gái của mẹ là … của con', 'teta', ['babička', 'sestřenice'], 'Chị/em gái của mẹ là dì (teta).'],
  ['Bratr tatínka je tvůj…', 'Anh/em trai của bố là … của con', 'strýc', ['dědeček', 'bratr'], 'Anh/em trai của bố là chú/bác (strýc).'],
  ['Syn tvých rodičů, který není ty, je tvůj…', 'Con trai khác của bố mẹ con là…', 'bratr', ['strýc', 'bratranec'], 'Đó là anh/em trai (bratr).'],
  ['Dcera tvé tety je tvoje…', 'Con gái của dì/cô con là…', 'sestřenice', ['sestra', 'babička'], 'Con gái của cô/dì là chị/em họ (sestřenice).'],
])

const school = bankLesson({ ...base, id: 'p1-school', grade: 1, icon: '🏫',
  title: { cs: 'Škola', vi: 'Trường học' },
  theory: [
    { cs: 'Do školy nosíme aktovku. V ní máme penál, sešity a učebnice.', vi: 'Đi học mang cặp (aktovka). Trong cặp có hộp bút (penál), vở (sešity) và sách (učebnice).' },
    { cs: 'Ve škole nás učí paní učitelka nebo pan učitel.', vi: 'Ở trường có cô giáo (paní učitelka) hoặc thầy giáo (pan učitel).' },
    { cs: 'Když chceme mluvit, přihlásíme se.', vi: 'Muốn phát biểu thì giơ tay (přihlásit se).' },
  ],
  terms: [{ cs: 'aktovka', vi: 'cặp sách' }, { cs: 'penál', vi: 'hộp bút' }, { cs: 'sešit', vi: 'quyển vở' }, { cs: 'učebnice', vi: 'sách giáo khoa' }, { cs: 'tělocvična', vi: 'phòng thể dục' }, { cs: 'jídelna', vi: 'nhà ăn' }],
  remember: { cs: 'aktovka, penál, sešit, učebnice, tužka, guma, nůžky', vi: 'cặp, hộp bút, vở, sách, bút chì, tẩy, kéo' },
  phrases: [{ cs: 'Máš všechno v aktovce?', vi: 'Con đã cho đủ đồ vào cặp chưa?' }, { cs: 'Co jste dnes dělali ve škole?', vi: 'Hôm nay ở trường con làm gì?' }],
  mistakes: ['Nhầm „guma“ (cục tẩy) với kẹo cao su.'],
  parentTip: 'Tối trước khi đi học, cho con tự soạn cặp và gọi tên từng đồ bằng tiếng Séc.',
}, [
  ['Co nosíme do školy na zádech?', 'Đi học mình đeo gì trên lưng?', 'aktovku', ['kufr', 'košík'], 'Cặp sách (aktovka).'],
  ['Čím stříháme papír?', 'Cắt giấy bằng gì?', 'nůžkami', ['gumou', 'pravítkem'], 'Cắt giấy bằng kéo (nůžky).'],
  ['Čím gumujeme chybu napsanou tužkou?', 'Xóa lỗi viết bút chì bằng gì?', 'gumou', ['pastelkou', 'nůžkami'], 'Xóa bằng tẩy (guma).'],
  ['Kdo nás ve škole učí?', 'Ai dạy mình ở trường?', 'paní učitelka', ['paní kuchařka', 'pan řidič'], 'Cô giáo (paní učitelka).'],
  ['Kde ve škole cvičíme?', 'Ở trường mình tập thể dục ở đâu?', 'v tělocvičně', ['v jídelně', 'v šatně'], 'Phòng thể dục (tělocvična).'],
  ['Kde ve škole obědváme?', 'Ở trường mình ăn trưa ở đâu?', 've školní jídelně', ['v tělocvičně', 'v šatně'], 'Nhà ăn của trường (školní jídelna).'],
  ['Co uděláme, když chceme v hodině něco říct?', 'Muốn nói gì trong giờ học thì làm gì?', 'přihlásíme se', ['zakřičíme', 'odejdeme ze třídy'], 'Giơ tay xin phát biểu (přihlásit se).'],
  ['Kde si ve škole přezouváme boty?', 'Ở trường thay giày ở đâu?', 'v šatně', ['v jídelně', 've třídě u tabule'], 'Ở phòng thay đồ (šatna) – trường Séc có giày đi trong nhà (přezůvky).'],
  ['Jak se jmenují boty, které nosíme ve škole uvnitř?', 'Giày đi trong trường gọi là gì?', 'přezůvky', ['kozačky', 'brusle'], 'Přezůvky = dép/giày đi trong nhà ở trường.'],
])

const seasons = bankLesson({ ...base, id: 'p1-seasons', grade: 1, icon: '🍂',
  title: { cs: 'Roční období', vi: 'Bốn mùa trong năm' },
  theory: [
    { cs: 'Rok má 4 roční období: jaro, léto, podzim, zima.', vi: 'Một năm có 4 mùa: jaro (xuân), léto (hạ), podzim (thu), zima (đông).' },
    { cs: 'Na jaře kvetou květiny, v létě je teplo, na podzim padá listí, v zimě sněží.', vi: 'Mùa xuân hoa nở, mùa hè nóng, mùa thu lá rụng, mùa đông có tuyết.' },
    { cs: 'Vánoce jsou v zimě, Velikonoce na jaře.', vi: 'Giáng sinh vào mùa đông, Phục sinh vào mùa xuân.' },
  ],
  terms: [{ cs: 'jaro', vi: 'mùa xuân' }, { cs: 'léto', vi: 'mùa hè' }, { cs: 'podzim', vi: 'mùa thu' }, { cs: 'zima', vi: 'mùa đông' }, { cs: 'počasí', vi: 'thời tiết' }],
  remember: { cs: 'jaro → léto → podzim → zima', vi: 'xuân → hạ → thu → đông' },
  phrases: [{ cs: 'Jaké je dnes počasí?', vi: 'Hôm nay thời tiết thế nào?' }, { cs: 'Jaké je teď roční období?', vi: 'Bây giờ là mùa gì?' }],
  mistakes: ['Nói „na jaře, v létě, na podzim, v zimě“ – giới từ khác nhau (na/v), cứ học thuộc cả cụm.'],
  parentTip: 'Đi dạo và chỉ cho con dấu hiệu của mùa: hoa, lá rụng, tuyết.',
}, [
  ['Kdy padá sníh?', 'Tuyết rơi vào mùa nào?', 'v zimě', ['v létě', 'na jaře'], 'Mùa đông (v zimě).'],
  ['Kdy padá listí ze stromů?', 'Lá cây rụng vào mùa nào?', 'na podzim', ['na jaře', 'v létě'], 'Mùa thu (na podzim).'],
  ['Kdy jsou letní prázdniny?', 'Nghỉ hè vào mùa nào?', 'v létě', ['v zimě', 'na podzim'], 'Mùa hè (v létě) – tháng 7 và 8.'],
  ['Kolik je ročních období?', 'Một năm có mấy mùa?', '4', ['2', '12'], 'Có 4 mùa.'],
  ['Které období přichází po zimě?', 'Sau mùa đông là mùa gì?', 'jaro', ['podzim', 'léto'], 'Sau đông là xuân (jaro).'],
  ['Kdy kvetou sněženky a první květiny?', 'Hoa giọt tuyết và những bông hoa đầu tiên nở vào mùa nào?', 'na jaře', ['v zimě', 'na podzim'], 'Mùa xuân (na jaře).'],
  ['Kdy jsou Vánoce?', 'Giáng sinh vào mùa nào?', 'v zimě', ['v létě', 'na jaře'], 'Mùa đông – 24. prosince (24 tháng 12).'],
  ['Kdy jsou Velikonoce?', 'Lễ Phục sinh vào mùa nào?', 'na jaře', ['v zimě', 'na podzim'], 'Mùa xuân (na jaře).'],
  ['Které období je po létě?', 'Sau mùa hè là mùa gì?', 'podzim', ['jaro', 'zima'], 'Sau hè là thu (podzim).'],
])

const traffic = bankLesson({ ...base, id: 'p1-safety', grade: 1, icon: '🚦',
  title: { cs: 'Bezpečná cesta a tísňová čísla', vi: 'An toàn giao thông, số điện thoại khẩn cấp' },
  theory: [
    { cs: 'Silnici přecházíme na přechodu. Podíváme se vlevo, vpravo a znovu vlevo.', vi: 'Qua đường ở vạch kẻ (přechod). Nhìn trái, nhìn phải, rồi nhìn trái lần nữa.' },
    { cs: 'Na červenou stojíme, na zelenou jdeme.', vi: 'Đèn đỏ đứng lại, đèn xanh mới đi.' },
    { cs: 'Tísňová čísla: 150 hasiči, 155 záchranka, 158 policie, 112 pro celou Evropu.', vi: 'Số khẩn cấp ở Séc: 150 cứu hỏa, 155 cấp cứu, 158 cảnh sát, 112 dùng được cả châu Âu.' },
  ],
  terms: [{ cs: 'přechod pro chodce', vi: 'vạch qua đường' }, { cs: 'semafor', vi: 'đèn giao thông' }, { cs: 'záchranka', vi: 'xe cấp cứu' }, { cs: 'hasiči', vi: 'lính cứu hỏa' }, { cs: 'reflexní prvky', vi: 'đồ phản quang' }],
  remember: { cs: '150 hasiči · 155 záchranka · 158 policie · 112', vi: '150 cứu hỏa · 155 cấp cứu · 158 cảnh sát · 112 (châu Âu)' },
  phrases: [{ cs: 'Podívej se vlevo, vpravo a znovu vlevo.', vi: 'Nhìn trái, phải, rồi trái lần nữa.' }, { cs: 'Na jaké číslo zavoláš záchranku?', vi: 'Gọi cấp cứu số mấy?' }],
  mistakes: ['Bố mẹ quen số 113/114/115 của Việt Nam – ở Séc khác: 150, 155, 158, 112.'],
  parentTip: 'Dán 4 số khẩn cấp lên tủ lạnh và tập cho con nói địa chỉ nhà bằng tiếng Séc.',
}, [
  ['Na jakou barvu semaforu smíme přejít silnici?', 'Đèn màu gì thì được qua đường?', 'na zelenou', ['na červenou', 'na oranžovou'], 'Đèn xanh (zelená).'],
  ['Kde přecházíme silnici?', 'Qua đường ở đâu?', 'na přechodu pro chodce', ['mezi zaparkovanými auty', 'v zatáčce'], 'Ở vạch qua đường (přechod pro chodce).'],
  ['Co nosíme na hlavě, když jedeme na kole?', 'Đi xe đạp đội gì trên đầu?', 'přilbu', ['čepici', 'kapuci'], 'Mũ bảo hiểm (přilba).'],
  ['Na jaké číslo voláme záchranku?', 'Gọi cấp cứu số mấy?', '155', ['158', '150'], 'Cấp cứu: 155.'],
  ['Na jaké číslo voláme hasiče?', 'Gọi cứu hỏa số mấy?', '150', ['155', '158'], 'Cứu hỏa: 150.'],
  ['Na jaké číslo voláme policii?', 'Gọi cảnh sát số mấy?', '158', ['150', '155'], 'Cảnh sát: 158.'],
  ['Než přejdeme silnici, podíváme se…', 'Trước khi qua đường mình nhìn…', 'vlevo, vpravo a znovu vlevo', ['jen dopředu', 'jen nahoru'], 'Nhìn trái, phải, rồi trái lần nữa.'],
  ['Co nosíme večer na oblečení, aby nás řidiči viděli?', 'Buổi tối mặc gì để tài xế nhìn thấy mình?', 'reflexní prvky', ['černou bundu', 'sluneční brýle'], 'Đồ phản quang (reflexní prvky).'],
  ['Které tísňové číslo funguje v celé Evropě?', 'Số khẩn cấp nào dùng được ở cả châu Âu?', '112', ['911', '115'], '112 – dùng ở tất cả các nước EU.'],
])

// ===== Lớp 2 =====
const body = bankLesson({ ...base, id: 'p2-body', grade: 2, icon: '🧍',
  title: { cs: 'Lidské tělo a smysly', vi: 'Cơ thể người và các giác quan' },
  theory: [
    { cs: 'Tělo má hlavu, trup, ruce a nohy.', vi: 'Cơ thể gồm đầu (hlava), thân (trup), tay (ruce) và chân (nohy).' },
    { cs: 'Máme 5 smyslů: zrak, sluch, čich, chuť a hmat.', vi: 'Có 5 giác quan: thị giác (zrak), thính giác (sluch), khứu giác (čich), vị giác (chuť), xúc giác (hmat).' },
    { cs: 'Zuby si čistíme ráno a večer.', vi: 'Đánh răng buổi sáng và buổi tối.' },
  ],
  terms: [{ cs: 'oči, uši, nos, jazyk, kůže', vi: 'mắt, tai, mũi, lưỡi, da' }, { cs: 'zrak, sluch, čich, chuť, hmat', vi: '5 giác quan' }],
  remember: { cs: 'oči – zrak · uši – sluch · nos – čich · jazyk – chuť · kůže – hmat', vi: 'mắt – nhìn · tai – nghe · mũi – ngửi · lưỡi – nếm · da – sờ' },
  phrases: [{ cs: 'Čím vidíš?', vi: 'Con nhìn bằng gì?' }, { cs: 'Vyčisti si zuby.', vi: 'Đánh răng đi con.' }],
  mistakes: ['Nhầm „čich“ (ngửi) và „chuť“ (nếm).'],
  parentTip: 'Chơi trò bịt mắt: con đoán đồ vật bằng tay (hmat), bằng mũi (čich).',
}, [
  ['Čím vidíme?', 'Mình nhìn bằng gì?', 'očima', ['ušima', 'nosem'], 'Bằng mắt (oči).'],
  ['Čím slyšíme?', 'Mình nghe bằng gì?', 'ušima', ['očima', 'rukama'], 'Bằng tai (uši).'],
  ['Kolik prstů máme na jedné ruce?', 'Một bàn tay có mấy ngón?', '5', ['4', '10'], '5 ngón.'],
  ['Čím cítíme vůni?', 'Ngửi mùi bằng gì?', 'nosem', ['jazykem', 'ušima'], 'Bằng mũi (nos) – khứu giác (čich).'],
  ['Čím poznáme, že je jídlo sladké?', 'Biết đồ ăn ngọt nhờ gì?', 'jazykem', ['nosem', 'očima'], 'Bằng lưỡi (jazyk) – vị giác (chuť).'],
  ['Kolik smyslů má člověk?', 'Con người có mấy giác quan?', '5', ['3', '7'], '5 giác quan.'],
  ['Kdy si čistíme zuby?', 'Đánh răng khi nào?', 'ráno a večer', ['jen v neděli', 'jednou za měsíc'], 'Sáng và tối.'],
  ['Hmat je smysl, který máme hlavně v…', 'Xúc giác chủ yếu nằm ở…', 'kůži a prstech', ['uších', 'vlasech'], 'Da và đầu ngón tay.'],
  ['Co chrání mozek?', 'Bộ phận nào bảo vệ não?', 'lebka', ['žebra', 'koleno'], 'Hộp sọ (lebka).'],
])

const animals = bankLesson({ ...base, id: 'p2-animals', grade: 2, icon: '🐄',
  title: { cs: 'Zvířata a jejich mláďata', vi: 'Con vật và con non' },
  theory: [
    { cs: 'Domácí zvířata žijí s lidmi: kráva, kůň, koza, ovce, prase, slepice, pes, kočka.', vi: 'Vật nuôi sống cùng con người: bò, ngựa, dê, cừu, lợn, gà, chó, mèo.' },
    { cs: 'Volně žijící zvířata žijí v přírodě: jelen, liška, zajíc, vlk.', vi: 'Động vật hoang dã sống ngoài tự nhiên: hươu, cáo, thỏ rừng, sói.' },
    { cs: 'Mláďata: kráva – tele, kůň – hříbě, koza – kůzle, ovce – jehně, pes – štěně, kočka – kotě.', vi: 'Con non: bò – bê, ngựa – ngựa con, dê – dê con, cừu – cừu con, chó – chó con, mèo – mèo con.' },
  ],
  terms: [{ cs: 'mládě', vi: 'con non' }, { cs: 'domácí zvíře', vi: 'vật nuôi' }, { cs: 'volně žijící', vi: 'hoang dã' }],
  remember: { cs: 'tele, hříbě, kůzle, jehně, štěně, kotě, kuře', vi: 'tên con non – học thuộc theo cặp với con mẹ' },
  phrases: [{ cs: 'Jak se jmenuje mládě krávy?', vi: 'Con của bò gọi là gì?' }],
  mistakes: ['Nhầm „kůzle“ (dê con) và „jehně“ (cừu con).'],
  parentTip: 'Về quê hoặc nông trại (statek) cuối tuần là cách học bài này tốt nhất.',
}, [
  ['Mládě krávy je…', 'Con của bò gọi là…', 'tele', ['hříbě', 'kůzle'], 'Bê (tele).'],
  ['Mládě psa je…', 'Con của chó gọi là…', 'štěně', ['kotě', 'tele'], 'Chó con (štěně).'],
  ['Co nám dává slepice?', 'Gà mái cho mình gì?', 'vejce', ['vlnu', 'med'], 'Trứng (vejce).'],
  ['Mládě koně je…', 'Con của ngựa gọi là…', 'hříbě', ['tele', 'jehně'], 'Ngựa con (hříbě).'],
  ['Co nám dávají včely?', 'Ong cho mình gì?', 'med', ['mléko', 'vlnu'], 'Mật ong (med).'],
  ['Které zvíře žije volně v lese?', 'Con nào sống hoang trong rừng?', 'jelen', ['koza', 'kráva'], 'Hươu (jelen).'],
  ['Mládě kozy je…', 'Con của dê gọi là…', 'kůzle', ['jehně', 'hříbě'], 'Dê con (kůzle).'],
  ['Mládě ovce je…', 'Con của cừu gọi là…', 'jehně', ['kůzle', 'štěně'], 'Cừu con (jehně).'],
  ['Které zvíře je domácí?', 'Con nào là vật nuôi?', 'králík', ['liška', 'vlk'], 'Thỏ nhà (králík).'],
])

const plants = bankLesson({ ...base, id: 'p2-plants', grade: 2, icon: '🌳',
  title: { cs: 'Rostliny, ovoce a zelenina', vi: 'Cây cối, trái cây và rau' },
  theory: [
    { cs: 'Rostlina má kořen, stonek, listy, květ a plod.', vi: 'Cây có rễ (kořen), thân (stonek), lá (listy), hoa (květ), quả (plod).' },
    { cs: 'Rostlina potřebuje vodu, světlo a vzduch.', vi: 'Cây cần nước, ánh sáng và không khí.' },
    { cs: 'Stromy jsou listnaté (dub, lípa) a jehličnaté (smrk, borovice).', vi: 'Cây gỗ có loại lá rộng (sồi, đoạn) và loại lá kim (vân sam, thông).' },
  ],
  terms: [{ cs: 'kořen, stonek, list, květ, plod', vi: 'rễ, thân, lá, hoa, quả' }, { cs: 'ovoce', vi: 'trái cây' }, { cs: 'zelenina', vi: 'rau củ' }, { cs: 'listnatý, jehličnatý', vi: 'lá rộng, lá kim' }],
  remember: { cs: 'kořen – stonek – list – květ – plod', vi: 'rễ – thân – lá – hoa – quả' },
  phrases: [{ cs: 'Je to ovoce, nebo zelenina?', vi: 'Đây là trái cây hay rau?' }],
  mistakes: ['Nhầm cây lá kim và cây lá rộng.'],
  parentTip: 'Đi siêu thị: cho con phân loại ovoce (trái cây) và zelenina (rau).',
}, [
  ['Která část rostliny je v zemi?', 'Bộ phận nào của cây nằm dưới đất?', 'kořen', ['květ', 'list'], 'Rễ (kořen).'],
  ['Jablko je…', 'Quả táo là…', 'ovoce', ['zelenina', 'houba'], 'Trái cây (ovoce).'],
  ['Mrkev je…', 'Cà rốt là…', 'zelenina', ['ovoce', 'obilí'], 'Rau củ (zelenina).'],
  ['Co potřebuje rostlina k životu?', 'Cây cần gì để sống?', 'vodu, světlo a vzduch', ['jen tmu', 'jen sníh'], 'Nước, ánh sáng và không khí.'],
  ['Který strom je jehličnatý?', 'Cây nào là cây lá kim?', 'smrk', ['dub', 'lípa'], 'Vân sam (smrk).'],
  ['Který strom je listnatý?', 'Cây nào là cây lá rộng?', 'dub', ['smrk', 'borovice'], 'Cây sồi (dub).'],
  ['Na kterém stromě rostou žaludy?', 'Quả sồi (žalud) mọc trên cây nào?', 'na dubu', ['na lípě', 'na smrku'], 'Cây sồi (dub).'],
  ['Z čeho vyroste nová rostlina?', 'Cây mới mọc lên từ gì?', 'ze semene', ['z kamene', 'z listu, který spadl'], 'Từ hạt (semeno).'],
  ['Šiška roste na…', 'Quả thông (šiška) mọc trên…', 'jehličnatém stromě', ['jabloni', 'keři maliny'], 'Cây lá kim.'],
])

const MONTHS = ['leden', 'únor', 'březen', 'duben', 'květen', 'červen', 'červenec', 'srpen', 'září', 'říjen', 'listopad', 'prosinec']
const monthItems: Item[] = [
  ['Kolik měsíců má rok?', 'Một năm có mấy tháng?', '12', ['10', '7'], '12 tháng.'],
  ['Který měsíc je v roce první?', 'Tháng đầu tiên trong năm là?', 'leden', ['prosinec', 'září'], 'Tháng 1 = leden.'],
  ['Ve kterém měsíci jsou Vánoce?', 'Giáng sinh vào tháng nào?', 'prosinec', ['leden', 'listopad'], 'Tháng 12 = prosinec.'],
  ['Který měsíc následuje po červnu?', 'Sau tháng červen (6) là tháng nào?', 'červenec', ['srpen', 'květen'], 'Tháng 7 = červenec (dễ nhầm với červen = tháng 6).'],
  ['Ve kterém měsíci začíná škola?', 'Năm học bắt đầu tháng nào?', 'září', ['srpen', 'říjen'], 'Tháng 9 = září.'],
  ['Který měsíc je nejkratší?', 'Tháng nào ngắn nhất?', 'únor', ['leden', 'duben'], 'Tháng 2 = únor (28 hoặc 29 ngày).'],
  ['Který měsíc je čtvrtý?', 'Tháng thứ tư là?', 'duben', ['březen', 'květen'], 'Tháng 4 = duben.'],
  ['Který měsíc je před listopadem?', 'Trước listopad (11) là tháng nào?', 'říjen', ['prosinec', 'září'], 'Tháng 10 = říjen.'],
  ['Kolik dní má týden?', 'Một tuần có mấy ngày?', '7', ['5', '10'], '7 ngày.'],
]
const months = bankLesson({ ...base, id: 'p2-months', grade: 2, icon: '🗓️',
  title: { cs: 'Měsíce v roce', vi: 'Các tháng trong năm' },
  theory: [
    { cs: `Rok má 12 měsíců: ${MONTHS.join(', ')}.`, vi: 'Tên 12 tháng tiếng Séc không đánh số như tiếng Việt – phải học thuộc tên (bấm 🔊).' },
    { cs: 'Červen je 6. měsíc, červenec je 7. měsíc.', vi: 'Červen = tháng 6, červenec = tháng 7 – rất dễ nhầm.' },
  ],
  terms: MONTHS.map((m, i) => ({ cs: m, vi: `tháng ${i + 1}` })),
  remember: { cs: MONTHS.join(', '), vi: 'tháng 1 → tháng 12' },
  phrases: [{ cs: 'Kdy máš narozeniny?', vi: 'Sinh nhật con tháng nào?' }],
  mistakes: ['Nhầm červen (6) và červenec (7).'],
  parentTip: 'Hỏi con sinh nhật cả nhà rơi vào tháng nào bằng tiếng Séc.',
}, monthItems)

// ===== Lớp 3 =====
const czechia = bankLesson({ ...base, id: 'p3-czechia', grade: 3, icon: '🇨🇿',
  title: { cs: 'Naše vlast – Česká republika', vi: 'Nước Cộng hòa Séc' },
  theory: [
    { cs: 'Hlavní město České republiky je Praha.', vi: 'Thủ đô là Praha.' },
    { cs: 'Česko tvoří Čechy, Morava a Slezsko.', vi: 'Nước Séc gồm 3 vùng lịch sử: Čechy (Bohemia), Morava (Moravia) và Slezsko (Silesia).' },
    { cs: 'Státní symboly: vlajka, státní znak, hymna „Kde domov můj“.', vi: 'Biểu tượng quốc gia: lá cờ, quốc huy, quốc ca „Kde domov můj“ (Quê hương tôi ở đâu).' },
  ],
  terms: [{ cs: 'vlast', vi: 'tổ quốc' }, { cs: 'hlavní město', vi: 'thủ đô' }, { cs: 'hymna', vi: 'quốc ca' }, { cs: 'koruna česká', vi: 'đồng korun Séc' }],
  remember: { cs: 'Praha · Čechy, Morava, Slezsko · Kde domov můj', vi: 'Thủ đô · 3 vùng · quốc ca' },
  phrases: [{ cs: 'Jak se jmenuje hlavní město?', vi: 'Thủ đô tên là gì?' }],
  mistakes: ['Nhầm Slezsko (Silesia – một vùng của Séc) với Slovensko (nước Slovakia).'],
  parentTip: 'Xem lá cờ Séc và nghe quốc ca cùng con.',
}, [
  ['Hlavní město České republiky je…', 'Thủ đô của Séc là…', 'Praha', ['Brno', 'Ostrava'], 'Praha.'],
  ['Jakou měnu používáme v Česku?', 'Ở Séc dùng tiền gì?', 'korunu českou', ['euro', 'dolar'], 'Đồng korun Séc (Kč).'],
  ['Jaké barvy má česká vlajka?', 'Cờ Séc có những màu gì?', 'bílou, červenou a modrou', ['zelenou a žlutou', 'černou a zlatou'], 'Trắng, đỏ và xanh dương.'],
  ['Česko tvoří Čechy, Morava a…', 'Séc gồm Čechy, Morava và…', 'Slezsko', ['Slovensko', 'Bavorsko'], 'Slezsko (vùng Silesia).'],
  ['Jak se jmenuje česká hymna?', 'Quốc ca Séc tên là gì?', 'Kde domov můj', ['Holka modrooká', 'Ach synku, synku'], '„Kde domov můj“.'],
  ['Nejvyšší hora Česka je…', 'Núi cao nhất Séc là…', 'Sněžka', ['Říp', 'Petřín'], 'Sněžka (1 603 m) ở dãy Krkonoše.'],
  ['Na kterou horu podle pověsti přišel praotec Čech?', 'Theo truyền thuyết, ông tổ Čech dừng chân ở núi nào?', 'Říp', ['Sněžka', 'Blaník'], 'Núi Říp.'],
  ['Nejdelší řeka na území Česka je…', 'Sông dài nhất trên lãnh thổ Séc là…', 'Vltava', ['Morava', 'Ohře'], 'Sông Vltava (khoảng 430 km).'],
  ['Kdo stojí v čele České republiky?', 'Ai đứng đầu nước Séc?', 'prezident', ['král', 'starosta'], 'Tổng thống (prezident).'],
])

const map3 = bankLesson({ ...base, id: 'p3-map', grade: 3, icon: '🧭',
  title: { cs: 'Orientace v krajině a mapa', vi: 'Định hướng và bản đồ' },
  theory: [
    { cs: 'Světové strany: sever, jih, východ, západ.', vi: 'Bốn hướng: bắc (sever), nam (jih), đông (východ), tây (západ).' },
    { cs: 'Slunce vychází na východě a zapadá na západě.', vi: 'Mặt trời mọc ở đông, lặn ở tây.' },
    { cs: 'Na mapě je sever nahoře. Modrá barva = voda.', vi: 'Trên bản đồ, hướng bắc ở phía trên. Màu xanh dương = sông, hồ.' },
  ],
  terms: [{ cs: 'sever, jih, východ, západ', vi: 'bắc, nam, đông, tây' }, { cs: 'kompas (buzola)', vi: 'la bàn' }, { cs: 'mapa', vi: 'bản đồ' }],
  remember: { cs: 'S – J – V – Z', vi: 'Bắc – Nam – Đông – Tây' },
  phrases: [{ cs: 'Kde vychází slunce?', vi: 'Mặt trời mọc ở đâu?' }],
  mistakes: ['Nhầm „východ“ (đông) và „západ“ (tây).'],
  parentTip: 'Buổi sáng chỉ cho con hướng mặt trời mọc: đó là východ.',
}, [
  ['Kde vychází slunce?', 'Mặt trời mọc ở hướng nào?', 'na východě', ['na západě', 'na severu'], 'Hướng đông (východ).'],
  ['Kde zapadá slunce?', 'Mặt trời lặn ở hướng nào?', 'na západě', ['na východě', 'na jihu'], 'Hướng tây (západ).'],
  ['Kolik je hlavních světových stran?', 'Có mấy hướng chính?', '4', ['2', '8'], '4 hướng.'],
  ['Kde je na mapě sever?', 'Trên bản đồ hướng bắc ở đâu?', 'nahoře', ['dole', 'vlevo'], 'Phía trên.'],
  ['Čím určujeme světové strany?', 'Dùng gì để xác định hướng?', 'kompasem', ['teploměrem', 'pravítkem'], 'La bàn (kompas, buzola).'],
  ['Co znamená na mapě modrá barva?', 'Màu xanh dương trên bản đồ nghĩa là gì?', 'vodu – řeky a rybníky', ['lesy', 'silnice'], 'Nước: sông, hồ, ao.'],
  ['Opak severu je…', 'Ngược với bắc là…', 'jih', ['východ', 'západ'], 'Nam (jih).'],
  ['Co na mapě vysvětluje značky?', 'Phần nào trên bản đồ giải thích các ký hiệu?', 'legenda', ['měřítko', 'nadpis'], 'Chú giải (legenda).'],
  ['V poledne je slunce na…', 'Buổi trưa mặt trời ở hướng…', 'jihu', ['severu', 'západě'], 'Hướng nam (ở Séc).'],
])

const nature3 = bankLesson({ ...base, id: 'p3-nature', grade: 3, icon: '💧',
  title: { cs: 'Živá a neživá příroda, voda', vi: 'Tự nhiên sống và không sống, nước' },
  theory: [
    { cs: 'Živá příroda: rostliny, houby, zvířata, lidé – rostou, dýchají, rozmnožují se.', vi: 'Tự nhiên sống: cây, nấm, động vật, con người – lớn lên, thở, sinh sản.' },
    { cs: 'Neživá příroda: voda, vzduch, kameny, půda, slunce.', vi: 'Tự nhiên không sống: nước, không khí, đá, đất, mặt trời.' },
    { cs: 'Voda může být pevná (led), kapalná (voda) a plynná (pára).', vi: 'Nước có 3 trạng thái: rắn (băng), lỏng (nước), khí (hơi nước).' },
  ],
  terms: [{ cs: 'živá příroda', vi: 'tự nhiên sống' }, { cs: 'neživá příroda', vi: 'tự nhiên không sống' }, { cs: 'led, pára', vi: 'băng, hơi nước' }],
  remember: { cs: 'led → voda → pára', vi: 'băng (0 °C) → nước → hơi (100 °C)' },
  phrases: [{ cs: 'Je to živé, nebo neživé?', vi: 'Cái này sống hay không sống?' }],
  mistakes: ['Nghĩ nấm (houba) là cây – nấm là một nhóm riêng, nhưng vẫn thuộc tự nhiên sống.'],
  parentTip: 'Làm thí nghiệm: cho nước vào ngăn đá, rồi đun sôi nước để con thấy 3 trạng thái.',
}, [
  ['Co patří do neživé přírody?', 'Cái nào thuộc tự nhiên không sống?', 'kámen', ['strom', 'pes'], 'Hòn đá (kámen).'],
  ['Co patří do živé přírody?', 'Cái nào thuộc tự nhiên sống?', 'houba', ['kámen', 'voda'], 'Nấm (houba).'],
  ['Led je voda v jakém skupenství?', 'Băng là nước ở trạng thái nào?', 'pevném', ['kapalném', 'plynném'], 'Thể rắn (pevné).'],
  ['Při jaké teplotě voda zamrzá?', 'Nước đóng băng ở nhiệt độ nào?', '0 °C', ['10 °C', '100 °C'], '0 °C.'],
  ['Při jaké teplotě voda vře?', 'Nước sôi ở nhiệt độ nào?', '100 °C', ['50 °C', '0 °C'], '100 °C.'],
  ['Pára je voda v jakém skupenství?', 'Hơi nước là nước ở trạng thái nào?', 'plynném', ['pevném', 'kapalném'], 'Thể khí (plynné).'],
  ['Co potřebuje každý živý tvor?', 'Mọi sinh vật đều cần gì?', 'vodu', ['plast', 'elektřinu'], 'Nước.'],
  ['Kde se tvoří déšť?', 'Mưa hình thành ở đâu?', 'v mracích', ['v zemi', 'v moři pod vodou'], 'Trong mây.'],
  ['Kterým plynem ze vzduchu dýcháme?', 'Mình thở khí gì trong không khí?', 'kyslíkem', ['kouřem', 'párou'], 'Khí oxy (kyslík).'],
])

const health3 = bankLesson({ ...base, id: 'p3-health', grade: 3, icon: '🍎',
  title: { cs: 'Zdraví a bezpečí', vi: 'Sức khỏe và an toàn' },
  theory: [
    { cs: 'Zdravě jíme: ovoce, zeleninu, pijeme vodu. Sladkosti jen trochu.', vi: 'Ăn uống lành mạnh: trái cây, rau, uống nước. Đồ ngọt ăn ít thôi.' },
    { cs: 'Děti potřebují spát asi 10 hodin.', vi: 'Trẻ em cần ngủ khoảng 10 tiếng.' },
    { cs: 'S cizími lidmi nikam nechodíme. Tísňové číslo 112.', vi: 'Không đi theo người lạ. Số khẩn cấp 112.' },
  ],
  terms: [{ cs: 'zdravá výživa', vi: 'dinh dưỡng lành mạnh' }, { cs: 'pohyb', vi: 'vận động' }, { cs: 'cizí člověk', vi: 'người lạ' }],
  remember: { cs: 'Ovoce, zelenina, voda, pohyb, spánek', vi: 'Trái cây, rau, nước, vận động, ngủ đủ' },
  phrases: [{ cs: 'Umyj si ruce.', vi: 'Rửa tay đi con.' }, { cs: 'S cizími lidmi nikam nechoď.', vi: 'Không đi đâu với người lạ.' }],
  mistakes: ['Nghĩ nước ngọt có ga là đồ uống tốt – nên uống nước lọc.'],
  parentTip: 'Tập cho con thuộc số điện thoại của bố mẹ và địa chỉ nhà.',
}, [
  ['Co je zdravá svačina?', 'Bữa phụ nào lành mạnh?', 'jablko', ['bonbony', 'chipsy'], 'Quả táo.'],
  ['Co si umyjeme před jídlem?', 'Trước khi ăn rửa gì?', 'ruce', ['boty', 'vlasy'], 'Rửa tay.'],
  ['Co je nejlepší pít při žízni?', 'Khát nên uống gì tốt nhất?', 'vodu', ['kolu', 'kávu'], 'Nước lọc.'],
  ['Kolik hodin by mělo dítě spát?', 'Trẻ em nên ngủ bao nhiêu tiếng?', 'asi 10 hodin', ['asi 3 hodiny', 'asi 20 hodin'], 'Khoảng 10 tiếng.'],
  ['Cizí člověk tě zve do auta. Co uděláš?', 'Người lạ rủ con lên xe. Con làm gì?', 'odmítnu a jdu za dospělým, kterého znám', ['nastoupím', 'půjdu s ním'], 'Từ chối và tìm người lớn quen biết.'],
  ['Jaké číslo je tísňové volání v celé EU?', 'Số khẩn cấp chung toàn EU là?', '112', ['911', '113'], '112.'],
  ['Co dělá tělu dobře?', 'Điều gì tốt cho cơ thể?', 'pohyb a sport', ['celý den u mobilu', 'ponocování'], 'Vận động và thể thao.'],
  ['Kdo nám pomáhá, když jsme nemocní?', 'Ai giúp mình khi bị ốm?', 'lékař', ['kuchař', 'zedník'], 'Bác sĩ (lékař).'],
  ['Co uděláš, když najdeš na zemi léky?', 'Thấy thuốc rơi dưới đất con làm gì?', 'nesahám a řeknu dospělému', ['ochutnám je', 'schovám si je'], 'Không chạm vào và báo người lớn.'],
])

export const prvouka = [family, school, seasons, traffic, body, animals, plants, months, czechia, map3, nature3, health3]
