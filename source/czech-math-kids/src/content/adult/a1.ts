// A1 – Mới bắt đầu: chào hỏi, số, gia đình, giờ giấc, mua sắm, nhà ở, đường đi, động từ, giấy tờ
import { adultLesson } from './engine'

const hello = adultLesson({
  id: 'cza1-hello', cefr: 'A1', icon: '👋', title: { cs: 'Pozdravy a představení', vi: 'Chào hỏi và giới thiệu bản thân' },
  theory: [
    { cs: 'Dobrý den! – Na shledanou!', vi: 'Chào lịch sự (với người lạ, ở cơ quan, cửa hàng) và chào tạm biệt. Dùng được cả ngày.' },
    { cs: 'Ahoj! – Čau!', vi: 'Chào thân mật (bạn bè, trẻ em, người nhà). Dùng cả khi gặp và khi chia tay.' },
    { cs: 'Jak se jmenujete? – Jmenuji se Lan.', vi: 'Hỏi tên lịch sự („vy“) và trả lời. Với bạn bè: Jak se jmenuješ?' },
    { cs: 'Odkud jste? – Jsem z Vietnamu.', vi: 'Hỏi quê ở đâu. „z“ + tên nước: z Vietnamu, z Česka, z Německa.' },
    { cs: 'Vy / ty', vi: '„Vy“ = ông/bà/anh/chị (lịch sự, người lạ). „Ty“ = bạn/em (thân). Ở cơ quan, cửa hàng luôn dùng „vy“.' },
    { cs: 'Těší mě.', vi: 'Rất vui được làm quen – nói sau khi giới thiệu tên.' },
  ],
  phrases: [
    { cs: 'Dobrý den, jmenuji se Nguyen Van An.', vi: 'Xin chào, tôi tên là Nguyễn Văn An.' },
    { cs: 'Jsem z Vietnamu, bydlím v Česku.', vi: 'Tôi đến từ Việt Nam, tôi sống ở Séc.' },
    { cs: 'Promiňte, nerozumím. Můžete to zopakovat?', vi: 'Xin lỗi, tôi không hiểu. Anh/chị nhắc lại được không?' },
    { cs: 'Mluvte pomalu, prosím.', vi: 'Làm ơn nói chậm thôi.' },
    { cs: 'Jak se máte? – Děkuji, dobře. A vy?', vi: 'Anh/chị khỏe không? – Cảm ơn, khỏe. Còn anh/chị?' },
  ],
  remember: { cs: 'Dobrý den = lịch sự · Ahoj = thân mật', vi: 'Ở cơ quan, cửa hàng, bác sĩ: luôn „Dobrý den“ và „vy“.' },
  tip: 'Học thuộc 5 mẫu câu bên dưới trước, bấm 🔊 nghe và nói to theo 3 lần. Ở bài thi A2, phần nói luôn bắt đầu bằng giới thiệu bản thân.',
  mistakes: ['Nói „Ahoj“ với nhân viên cơ quan – nên dùng „Dobrý den“.', 'Quên „z“: nói „Jsem Vietnam“ – đúng là „Jsem z Vietnamu“.'],
}, `
# words
Dobrý den | xin chào (lịch sự) | 👋
Na shledanou | tạm biệt (lịch sự) | 🚪
Ahoj | chào (thân mật)
Dobré ráno | chào buổi sáng | 🌅
Dobrý večer | chào buổi tối | 🌆
Dobrou noc | chúc ngủ ngon | 🌙
děkuji | cảm ơn | 🙏
prosím | làm ơn / không có gì
promiňte | xin lỗi (lịch sự)
ano | vâng / có | ✅
ne | không | ❌
jméno | tên |  | s. · jména
příjmení | họ |  | s. · příjmení
muž | đàn ông | 👨 | m. · muži
žena | phụ nữ | 👩 | ž. · ženy
paní | bà / cô / chị (gọi lịch sự) |  | ž. · paní (không đổi đuôi)
pan | ông / anh (gọi lịch sự) |  | m. · páni/pánové
Vietnam | Việt Nam | 🇻🇳 | m. · cách 2 Vietnamu
Česko | nước Séc | 🇨🇿 | s. · cách 2 Česka
bydlet | sống, ở |  | nedok. · bydlím
mluvit | nói |  | nedok. · mluvím
rozumět | hiểu |  | nedok. · rozumím · dok. porozumět
dobře | tốt, khỏe | 👍
špatně | tệ, không khỏe | 👎
Těší mě | rất vui được làm quen | 🤝
Jak se máte? | anh/chị khỏe không?
# easy
Ráno řekneme: ___ | Buổi sáng chào: ___ | Dobré ráno! | Dobrou noc!; Na shledanou! | Dobré ráno = chào buổi sáng.
Večer před spaním: ___ | Tối trước khi ngủ: ___ | Dobrou noc! | Dobré ráno!; Dobrý den! | Dobrou noc = chúc ngủ ngon.
Přijdu na úřad a řeknu: ___ | Đến cơ quan, tôi nói: ___ | Dobrý den. | Ahoj.; Čau. | Ở cơ quan dùng lời chào lịch sự.
Odcházím z obchodu: ___ | Rời cửa hàng, tôi nói: ___ | Na shledanou. | Dobré ráno.; Těší mě. | Na shledanou = tạm biệt.
Jak se jmenujete? – ___ | Anh/chị tên gì? – ___ | Jmenuji se Lan. | Jsem z Vietnamu.; Bydlím v Brně. | Câu hỏi về tên.
Odkud jste? – ___ | Anh/chị từ đâu đến? – ___ | Jsem z Vietnamu. | Jmenuji se Hoa.; Je mi 30 let. | Odkud = từ đâu.
Kde bydlíte? – ___ | Anh/chị sống ở đâu? – ___ | Bydlím v Plzni. | Jsem z Vietnamu.; Jmenuji se Minh. | Kde bydlíte = sống ở đâu.
Jak se máte? – ___ | Anh/chị khỏe không? – ___ | Děkuji, dobře. | Jmenuji se Tam.; Na shledanou. | Trả lời về sức khỏe.
Někdo mi pomůže. Řeknu: ___ | Ai đó giúp tôi. Tôi nói: ___ | Děkuji. | Promiňte.; Ne. | Děkuji = cảm ơn.
Nerozumím. Řeknu: ___ | Tôi không hiểu. Tôi nói: ___ | Můžete to zopakovat? | Těší mě.; Dobrou noc. | Nhờ nhắc lại.
# medium
Jak se ___? (vy) | Anh/chị tên là gì? | jmenujete | jmenuješ; jmenuji | Với „vy“: jmenujete.
Jak se ___? (ty) | Bạn tên là gì? (thân) | jmenuješ | jmenujete; jmenuje | Với „ty“: jmenuješ.
Já ___ Thu. | Tôi tên là Thu. | se jmenuji | jsem jmenuji; jmenuješ | Jmenuji se / Já se jmenuji.
Jsem ___ Vietnamu. | Tôi đến từ Việt Nam. | z | v; na | „z“ + nước = đến từ.
Bydlím ___ Praze. | Tôi sống ở Praha. | v | z; do | „v“ + thành phố = ở.
___ jste? – Jsem z Hanoje. | ___? – Tôi từ Hà Nội. | Odkud | Kde; Kdy | Odkud = từ đâu.
Mluvíte česky? – Ano, ___ trochu. | Anh/chị nói tiếng Séc không? – Có, tôi nói ___ một chút. | mluvím | mluvíte; mluví | Ngôi „já“: mluvím.
Rozumíte? – Ne, ___. | Hiểu không? – Không, ___. | nerozumím | nerozumíte; rozumím | Phủ định: ne + động từ viết liền.
Pane Nováku, jak se ___? | Ông Novák, ông khỏe không? | máte | máš; mám | Lịch sự: Jak se máte?
Lan je žena. Řekneme: ___ Lan. | Lan là phụ nữ. Gọi: ___ Lan. | paní | pan; slečno | paní = bà/chị.
# hard
Kterou větu řeknete úřednici? | Câu nào nói với nhân viên cơ quan? | Dobrý den, můžete mi pomoct? | Ahoj, pomoz mi.; Čau, co děláš? | Với người lạ dùng „vy“: můžete.
Která odpověď NEPATŘÍ? „Jak se máte?“ | Câu trả lời nào KHÔNG hợp với „Anh khỏe không?“ | Jsem z Vietnamu. | Děkuji, dobře.; Ujde to. | „Jsem z Vietnamu“ trả lời câu „Odkud jste?“.
Vyberte správnou větu. | Chọn câu đúng. | Jmenuji se Van Hoa. | Jmenuju je Van Hoa.; Jméno já Van Hoa. | Mẫu: Jmenuji se + tên.
„Těší mě“ řeknete, když… | Nói „Těší mě“ khi… | se s někým seznámíte | odcházíte spát; děkujete za jídlo | Khi làm quen với ai đó.
„Mluvte pomalu, prosím.“ znamená: | Câu này nghĩa là: | Làm ơn nói chậm. | Làm ơn nói to.; Làm ơn viết ra. | pomalu = chậm.
Jsem ___ Česku pět let. | Tôi ở Séc năm năm. | v | z; do | v Česku = ở Séc.
Moje ___ je Nguyen. Jméno je Mai. | ___ của tôi là Nguyễn. Tên là Mai. | příjmení | jméno; adresa | Họ = příjmení.
Jste paní Tranová? – Ano, ___. | Chị là bà Trần? – Vâng, ___. | to jsem já | to jste vy; to je on | „Đúng là tôi.“
# listen
Dobrý den, jmenuji se Petr Novák. | Jak se jmenuje muž? | Người đàn ông tên gì? | Petr Novák | Pavel Novák; Petr Dvořák | Tên ở ngay sau „jmenuji se“. | Xin chào, tôi tên là Petr Novák.
Ahoj, já jsem Linh a jsem z Vietnamu. | Odkud je Linh? | Linh từ đâu đến? | z Vietnamu | z Česka; ze Slovenska | „z Vietnamu“. | Chào, mình là Linh và mình đến từ Việt Nam.
Bydlím v Brně, ale pracuju v Praze. | Kde bydlí? | Người này sống ở đâu? | v Brně | v Praze; v Plzni | bydlím = tôi sống. | Tôi sống ở Brno nhưng làm việc ở Praha.
Promiňte, nerozumím. Mluvte pomalu, prosím. | Co chce? | Người này muốn gì? | aby mluvil pomaleji | aby odešel; aby mu pomohl s taškou | Mluvte pomalu = nói chậm. | Xin lỗi, tôi không hiểu. Xin nói chậm thôi.
Dobrý večer, paní Svobodová. Jak se máte? | Kdy se lidé potkali? | Họ gặp nhau lúc nào? | večer | ráno; v poledne | Dobrý večer = buổi tối. | Chào buổi tối bà Svobodová. Bà khỏe không?
`)

const sounds = adultLesson({
  id: 'cza1-sounds', cefr: 'A1', icon: '🔤', title: { cs: 'Abeceda a výslovnost', vi: 'Bảng chữ cái và phát âm' },
  theory: [
    { cs: 'á é í ó ú ů ý', vi: 'Dấu „čárka“ (´) và „kroužek“ (°) = nguyên âm đọc DÀI gấp đôi. „ů“ đọc như „ú“ dài.' },
    { cs: 'č š ž ř ě ň ť ď', vi: 'Dấu „háček“ (ˇ): č ≈ „ch“ tiếng Việt, š ≈ „s“ uốn lưỡi, ž ≈ „gi“ rung, ň ≈ „nh“, ť ≈ „ti“, ď ≈ „đi“ mềm.' },
    { cs: 'ř – řeka, tři, Dvořák', vi: '„ř“ là âm khó nhất: đầu lưỡi rung như „r“ nhưng đồng thời phát „ž“. Tập chậm: r-ž, r-ž.' },
    { cs: 'ch – chléb, chci, kuchyně', vi: '„ch“ là MỘT chữ cái, đọc như „kh“ tiếng Việt. Trong từ điển đứng sau „h“.' },
    { cs: 'c – cena, ulice', vi: '„c“ đọc như „ts“ (không phải „c/k“ tiếng Việt). „k“ mới là âm „c“ của ta.' },
    { cs: 'ě – děti, věc, město', vi: '„dě, tě, ně“ = „đie, tie, nhe“; „bě, pě, vě“ = „bie, pie, vie“; „mě“ = „mnhe“.' },
    { cs: 'Hláskujte, prosím.', vi: 'Ở cơ quan hay được yêu cầu đánh vần tên. Tập đánh vần họ tên của mình bằng chữ cái Séc.' },
  ],
  phrases: [
    { cs: 'Jak se to píše?', vi: 'Cái đó viết thế nào?' },
    { cs: 'Můžete to hláskovat?', vi: 'Anh/chị đánh vần được không?' },
    { cs: 'Moje příjmení se píše: N – G – U – Y – E – N.', vi: 'Họ của tôi viết là: N-G-U-Y-E-N.' },
    { cs: 'S háčkem, nebo bez háčku?', vi: 'Có dấu háček hay không?' },
  ],
  remember: { cs: 'c = ts · ch = kh · č = ch · ř = r + ž', vi: 'Dấu ´ và ° = đọc dài. Dấu ˇ = đổi âm.' },
  tip: 'Mỗi ngày nghe 🔊 từng từ trong bảng và đọc theo. Ghi âm giọng mình bằng điện thoại để so sánh. Từ có „ř“ tập chậm trước, nhanh sau.',
  mistakes: ['Đọc „c“ thành „k“: „cena“ phải đọc „tse-na“.', 'Bỏ qua độ dài: „byt“ (căn hộ) khác „být“ (là, thì).'],
}, `
# words
řeka | con sông | 🏞️ | ž. · řeky
tři | số ba | 3️⃣
chléb | bánh mì | 🍞 | m. · cách 2 chleba · chleby
cena | giá | 🏷️ | ž. · ceny
ulice | đường phố | 🛣️ | ž. · ulice
děti | trẻ em | 👧 | số nhiều của dítě (s.) · cách 2 dětí
město | thành phố | 🏙️ | s. · města
čaj | trà | 🍵 | m. · čaje
šála | khăn quàng | 🧣 | ž. · šály
žena | phụ nữ, vợ | 👩 | ž. · ženy
kůň | con ngựa | 🐎 | m. · cách 2 koně · koně
dům | ngôi nhà | 🏠 | m. · cách 2 domu · domy
den | ngày | 📅 | m. · cách 2 dne · dny
noc | đêm | 🌙 | ž. · noci
ryba | con cá | 🐟 | ž. · ryby
pivo | bia | 🍺 | s. · piva
voda | nước | 💧 | ž. · vody
káva | cà phê | ☕ | ž. · kávy
mléko | sữa | 🥛 | s. · mléka
čtyři | số bốn | 4️⃣
kuchyně | nhà bếp | 🍳 | ž. · kuchyně
pět | số năm | 5️⃣
byt | căn hộ | 🏢 | m. · byty
být | là, thì, ở |  | nedok. · jsem · quá khứ byl
Dvořák | Dvořák (nhà soạn nhạc) | 🎻
# easy
Kolik písmen má slovo „chléb“? (ch = 1 písmeno) | Từ „chléb“ có mấy chữ cái? (ch tính 1 chữ) | 4 | 5; 6 | ch-l-é-b = 4 chữ cái.
Které písmeno čteme jako vietnamské „kh“? | Chữ nào đọc như „kh“ tiếng Việt? | ch | c; č | ch = kh.
Které písmeno čteme jako „ts“? | Chữ nào đọc như „ts“? | c | č; k | c = ts: cena.
Které písmeno čteme jako vietnamské „ch“? | Chữ nào đọc giống „ch“ tiếng Việt? | č | c; ch | č ≈ ch: čaj.
Ve kterém slově je dlouhá samohláska? | Từ nào có nguyên âm dài? | káva | pivo; ryba | á có dấu ´ → dài.
Jak se jmenuje znaménko ˇ? | Dấu ˇ tên là gì? | háček | čárka; kroužek | háček = dấu móc.
Jak se jmenuje znaménko ´? | Dấu ´ tên là gì? | čárka | háček; tečka | čárka = dấu sắc (đọc dài).
Jak se jmenuje znaménko ° nad ů? | Dấu ° trên ů tên là gì? | kroužek | háček; čárka | kroužek = vòng tròn.
Které písmeno je nejtěžší pro cizince? | Chữ nào khó nhất với người nước ngoài? | ř | a; m | ř.
Doplňte: dě_i (trẻ em) | Điền: dě_i (trẻ em) | t | d; c | děti.
# medium
Jak správně napíšete „bánh mì“ česky? | Viết đúng „bánh mì“ bằng tiếng Séc? | chléb | chleb; hléb | ch + é dài: chléb.
„byt“ a „být“ – co znamená „byt“? | „byt“ và „být“ – „byt“ là gì? | căn hộ | là, thì; con cá | byt (i ngắn) = căn hộ.
Doplňte: ___eka (sông) | Điền: ___eka (sông) | ř | r; ž | řeka.
Doplňte: ká_a (cà phê) | Điền: ká_a (cà phê) | v | w; f | káva.
Které slovo se čte „tse-na“? | Từ nào đọc là „tse-na“? | cena | čena; kena | c = ts.
Jak se čte „ň“ v „kůň“? | „ň“ trong „kůň“ đọc thế nào? | jako vietnamské „nh“ | jako „n“; jako „m“ | ň ≈ nh.
Které slovo má v sobě „ů“? | Từ nào có chữ „ů“? | dům | dum; doom | dům = ngôi nhà.
Kde je chyba? | Lỗi ở đâu? | Praga | Praha; Brno | Tên đúng: Praha.
V abecedě je „ch“… | Trong bảng chữ cái „ch“ đứng… | za „h“ | za „c“; na konci | Thứ tự: … h, ch, i …
Čteme „mě“ jako… | „mě“ đọc như… | mnhe | me; mje | mě = mnhe: město.
# hard
Jak vyslovíme „ě“ ve slově „věc“? | „ě“ trong „věc“ đọc thế nào? | vie | ve; vě jako „e“ | bě/pě/vě = bie/pie/vie.
Které slovo se píše správně? | Từ nào viết đúng? | čtyři | čtiři; štyři | čtyři = bốn.
Úřednice: „Hláskujte, prosím.“ Co máte udělat? | Nhân viên: „Hláskujte, prosím.“ Bạn phải làm gì? | Říct jméno po písmenech. | Napsat podpis.; Mluvit rychleji. | Hláskovat = đánh vần.
Kolik písmen má „Dvořák“? | „Dvořák“ có mấy chữ cái? | 6 | 7; 5 | D-v-o-ř-á-k.
Které slovo začíná na „ch“? | Từ nào bắt đầu bằng „ch“? | chci | cukr; čas | chci = tôi muốn.
Které slovo NEMÁ dlouhou samohlásku? | Từ nào KHÔNG có nguyên âm dài? | ryba | dům; káva | ryba – không có ´ hay °.
Jak napíšete jméno „Hà“ česky bez vietnamských znamének? | Viết tên „Hà“ không dấu tiếng Việt? | Ha | Chá; Há | Giấy tờ Séc viết tên không dấu tiếng Việt.
# listen
řeka | Které slovo slyšíte? | Bạn nghe thấy từ nào? | řeka | reka; žeka | Âm ř. | con sông
chléb | Které slovo slyšíte? | Bạn nghe thấy từ nào? | chléb | klep; slép | ch = kh. | bánh mì
cena | Které slovo slyšíte? | Bạn nghe thấy từ nào? | cena | čena; kena | c = ts. | giá
být | Které slovo slyšíte? | Bạn nghe thấy từ nào? | být | byt; bít | ý dài. | thì, là, ở
děti | Které slovo slyšíte? | Bạn nghe thấy từ nào? | děti | deti; dety | dě = đie. | trẻ em, các con
`)

const numbers = adultLesson({
  id: 'cza1-numbers', cefr: 'A1', icon: '🔢', title: { cs: 'Čísla, ceny a telefon', vi: 'Số đếm, giá tiền, số điện thoại' },
  theory: [
    { cs: 'jedna, dva, tři, čtyři, pět, šest, sedm, osm, devět, deset', vi: 'Số 1–10. Học thuộc trước tiên.' },
    { cs: 'jedenáct, dvanáct, třináct … devatenáct', vi: 'Số 11–19: thêm đuôi „-náct“ (giống „mười…“).' },
    { cs: 'dvacet, třicet, čtyřicet, padesát, šedesát …', vi: 'Số tròn chục: 20, 30, 40 đuôi „-cet“; 50–90 đuôi „-desát“.' },
    { cs: 'dvacet pět = 25 · sto = 100 · tisíc = 1000', vi: 'Đọc như tiếng Việt: hai mươi lăm = dvacet pět.' },
    { cs: '1 koruna, 2–4 koruny, 5 a víc korun', vi: 'Sau số, danh từ đổi đuôi: 1 koruna, 2 koruny, 5 korun. Tương tự: 1 rok, 2 roky, 5 let.' },
    { cs: 'Kolik to stojí? – Stojí to sto dvacet korun.', vi: 'Hỏi giá và trả lời. Kč = koruna česká.' },
  ],
  phrases: [
    { cs: 'Kolik to stojí?', vi: 'Cái này bao nhiêu tiền?' },
    { cs: 'Moje telefonní číslo je 732 578 888.', vi: 'Số điện thoại của tôi là 732 578 888.' },
    { cs: 'Je mi třicet pět let.', vi: 'Tôi 35 tuổi.' },
    { cs: 'Můžu platit kartou?', vi: 'Tôi trả bằng thẻ được không?' },
  ],
  remember: { cs: '1 koruna · 2–4 koruny · 5+ korun', vi: 'Số 2, 3, 4 khác số 5 trở lên – nhớ đuôi danh từ.' },
  tip: 'Đi chợ thì tự đọc thầm giá tiền bằng tiếng Séc. Tập đọc số điện thoại của mình theo nhóm 3 số.',
  mistakes: ['Nói „pět koruny“ – đúng là „pět korun“.', 'Nhầm „dvanáct“ (12) với „dvacet“ (20).'],
}, `
# words
jedna | một | 1️⃣ | m. jeden · ž. jedna · s. jedno
dva | hai | 2️⃣ | m. dva · ž./s. dvě
tři | ba | 3️⃣
čtyři | bốn | 4️⃣
pět | năm | 5️⃣
šest | sáu | 6️⃣
sedm | bảy | 7️⃣
osm | tám | 8️⃣
devět | chín | 9️⃣
deset | mười | 🔟
jedenáct | mười một
dvanáct | mười hai
patnáct | mười lăm
dvacet | hai mươi
třicet | ba mươi
padesát | năm mươi
sto | một trăm | 💯 | s. · 200 dvě stě · 300 tři sta · 500 pět set
tisíc | một nghìn |  | m. · tisíce · 5+ tisíc
koruna | đồng curon | 💰 | ž. · koruny · 5+ korun
cena | giá |  | ž. · ceny
levný | rẻ |  | levnější · nejlevnější
drahý | đắt | 💎 | dražší · nejdražší
platit | trả tiền | 💳 | nedok. · platím · dok. zaplatit
hotově | tiền mặt | 💵
kartou | bằng thẻ | 💳
číslo | số |  | s. · čísla · cách 2 số nhiều čísel
# easy
3 + 4 = ? | 3 + 4 = ? | sedm | šest; osm | sedm = 7.
Jak se řekne 10? | 10 đọc thế nào? | deset | devět; dvacet | deset = 10.
Jak se řekne 12? | 12 đọc thế nào? | dvanáct | dvacet; dva | dvanáct = 12.
Jak se řekne 20? | 20 đọc thế nào? | dvacet | dvanáct; dva | dvacet = 20.
Jak se řekne 100? | 100 đọc thế nào? | sto | tisíc; deset | sto = 100.
Kolik je „pět“? | „pět“ là số mấy? | 5 | 4; 9 | pět = 5.
Kolik je „osm“? | „osm“ là số mấy? | 8 | 7; 6 | osm = 8.
Kolik je „devět“? | „devět“ là số mấy? | 9 | 7; 10 | devět = 9.
Kolik je „padesát“? | „padesát“ là bao nhiêu? | 50 | 15; 5 | padesát = 50.
Kolik ___ stojí? | Cái này bao nhiêu? | to | ten; je | Kolik to stojí?
# medium
2 ___ (koruna) | 2 ___ | koruny | korun; koruna | 2–4 → koruny.
5 ___ (koruna) | 5 ___ | korun | koruny; koruna | 5 trở lên → korun.
1 ___ (koruna) | 1 ___ | koruna | koruny; korun | 1 → koruna.
Je mi 40 ___. | Tôi 40 tuổi. | let | roky; rok | 5+ → let.
Kolik je „sedmnáct“? | „sedmnáct“ là số mấy? | 17 | 70; 7 | -náct = 11–19.
Kolik je „čtyřicet dva“? | „čtyřicet dva“ là bao nhiêu? | 42 | 24; 402 | čtyřicet = 40.
Rohlík stojí 3 Kč, kupuji 5 rohlíků. Kolik platím? | Bánh mì 3 Kč, mua 5 cái. Trả bao nhiêu? | patnáct korun | osm korun; třicet korun | 3 × 5 = 15.
Jak se řekne 1 000? | 1 000 đọc thế nào? | tisíc | sto; milion | tisíc = 1000.
Nemám kartu, platím ___. | Tôi không có thẻ, trả ___. | hotově | kartou; zítra | hotově = tiền mặt.
# hard
Jak přečtete 365? | Đọc số 365 thế nào? | tři sta šedesát pět | tři sto šedesát pět; třista pět šedesát | 300 = tři sta.
Jak přečtete 1 250 Kč? | Đọc 1 250 Kč thế nào? | tisíc dvě stě padesát korun | tisíc dva sto padesát korun; sto dvacet pět korun | 200 = dvě stě.
Kolik je „devadesát devět“? | „devadesát devět“ là bao nhiêu? | 99 | 19; 90 | devadesát = 90.
Tričko stojí 299 Kč. Je to ___. | Áo phông 299 Kč. Nó ___. | levné | drahé; zadarmo | 299 Kč là rẻ.
Platíte 500 Kč, nákup stojí 320 Kč. Kolik dostanete zpátky? | Đưa 500 Kč, hàng giá 320 Kč. Được trả lại bao nhiêu? | sto osmdesát korun | dvě stě korun; sto dvacet korun | 500 − 320 = 180.
Moje telefonní ___ je 777 123 456. | ___ điện thoại của tôi là… | číslo | cena; jméno | telefonní číslo.
„Dvě stě“ je… | „Dvě stě“ là… | 200 | 2 000; 20 | dvě stě = 200.
Kolik je „tisíc pět set“? | „tisíc pět set“ là bao nhiêu? | 1 500 | 1 005; 15 000 | pět set = 500.
# listen
Ten chleba stojí čtyřicet pět korun. | Kolik stojí chleba? | Bánh mì giá bao nhiêu? | 45 Kč | 54 Kč; 40 Kč | čtyřicet pět = 45. | Ổ bánh mì đó giá bốn mươi lăm korun.
Moje číslo je sedm tři dva, pět sedm osm, osm osm osm. | Jaké je číslo? | Số điện thoại là? | 732 578 888 | 732 587 888; 723 578 888 | Đọc từng nhóm. | Số của tôi là 732 578 888.
Je mi třicet osm let. | Kolik je mu let? | Người này bao nhiêu tuổi? | 38 | 28; 83 | třicet osm = 38. | Tôi ba mươi tám tuổi.
To je dohromady dvě stě dvacet korun. | Kolik zaplatí? | Phải trả bao nhiêu? | 220 Kč | 202 Kč; 120 Kč | dvě stě dvacet. | Tổng cộng là hai trăm hai mươi korun.
Autobus číslo patnáct jede za pět minut. | Který autobus jede? | Xe buýt số mấy? | 15 | 5; 50 | patnáct = 15. | Xe buýt số mười lăm năm phút nữa chạy.
`)

const family = adultLesson({
  id: 'cza1-family', cefr: 'A1', icon: '👨‍👩‍👧', title: { cs: 'Rodina a já', vi: 'Gia đình và bản thân (být, mít)' },
  theory: [
    { cs: 'já jsem, ty jsi, on/ona je, my jsme, vy jste, oni jsou', vi: 'Động từ „být“ (là, thì, ở). Dùng nhiều nhất trong tiếng Séc – học thuộc cả bảng.' },
    { cs: 'já mám, ty máš, on má, my máme, vy máte, oni mají', vi: 'Động từ „mít“ (có). Mám dvě děti = tôi có hai con.' },
    { cs: 'Nejsem / nemám', vi: 'Phủ định: thêm „ne“ viết liền: nejsem (tôi không phải), nemám (tôi không có).' },
    { cs: 'můj manžel, moje manželka, moje děti', vi: '„Của tôi“: můj (giống đực), moje/má (giống cái, số nhiều). Manžel = chồng, manželka = vợ.' },
    { cs: 'syn, dcera, bratr, sestra, rodiče', vi: 'Con trai, con gái, anh/em trai, chị/em gái, bố mẹ.' },
    { cs: 'Jsem ženatý / vdaná / svobodný / rozvedený', vi: 'Tình trạng hôn nhân – hay gặp trong đơn từ. Nam đã vợ: ženatý; nữ đã chồng: vdaná; độc thân: svobodný/á.' },
  ],
  phrases: [
    { cs: 'Mám manželku a dvě děti.', vi: 'Tôi có vợ và hai con.' },
    { cs: 'Můj syn chodí do třetí třídy.', vi: 'Con trai tôi học lớp 3.' },
    { cs: 'Moji rodiče bydlí ve Vietnamu.', vi: 'Bố mẹ tôi sống ở Việt Nam.' },
    { cs: 'Jsem prodavač, moje žena je kadeřnice.', vi: 'Tôi là người bán hàng, vợ tôi là thợ làm tóc.' },
  ],
  remember: { cs: 'jsem · jsi · je · jsme · jste · jsou', vi: 'být = là/ở · mít = có. Phủ định: ne- viết liền.' },
  tip: 'Viết 5 câu về gia đình mình (ai, bao nhiêu tuổi, làm gì) và đọc to. Phần nói của bài thi A2 rất hay hỏi về gia đình.',
  mistakes: ['Nói „já je“ – đúng là „já jsem“.', 'Viết tách „ne mám“ – đúng là „nemám“.'],
}, `
# words
rodina | gia đình | 👨‍👩‍👧 | ž. · rodiny
manžel | chồng | 🤵 | m. · manželé
manželka | vợ | 👰 | ž. · manželky
syn | con trai | 👦 | m. · synové
dcera | con gái | 👧 | ž. · dcery
dítě | đứa trẻ, đứa con | 🧒 | s. · số nhiều děti
děti | các con, trẻ em | | số nhiều của dítě · cách 2 dětí
otec | bố | 👨 | m. · cách 2 otce · otcové
matka | mẹ | 👩 | ž. · matky
rodiče | bố mẹ | | chỉ số nhiều · cách 2 rodičů
bratr | anh/em trai | | m. · bratři
sestra | chị/em gái | | ž. · sestry
dědeček | ông | 👴 | m. · cách 2 dědečka · dědečkové
babička | bà | 👵 | ž. · babičky
vnuk | cháu trai (của ông bà) | | m. · vnuci
strýc | chú, bác (nam) | | m. · strýcové
teta | cô, dì, bác gái | | ž. · tety
ženatý | (nam) đã có vợ | 💍
vdaná | (nữ) đã có chồng
svobodný | độc thân
rozvedený | đã ly hôn
starý | già, cũ | 🧓 | starší · nejstarší
mladý | trẻ | | mladší · nejmladší
malý | nhỏ | | menší · nejmenší
velký | lớn | | větší · největší
# easy
Já ___ z Vietnamu. | Tôi ___ từ Việt Nam. | jsem | je; jste | já jsem.
Ona ___ učitelka. | Cô ấy ___ giáo viên. | je | jsem; jsou | ona je.
My ___ v Brně. | Chúng tôi ___ ở Brno. | jsme | jste; jsou | my jsme.
Vy ___ paní Nguyen? | Bà ___ bà Nguyễn? | jste | jsi; je | vy jste.
Oni ___ doma. | Họ ___ ở nhà. | jsou | je; jsme | oni jsou.
Já ___ dvě děti. | Tôi ___ hai con. | mám | má; máte | já mám.
Ty ___ bratra? | Bạn ___ anh em trai không? | máš | mám; mají | ty máš.
Matka mé matky je moje ___. | Mẹ của mẹ tôi là ___ tôi. | babička | teta; sestra | babička = bà.
Syn mého bratra je můj ___. | Con trai anh tôi là ___ tôi. | synovec | syn; vnuk | synovec = cháu (con anh chị em).
Otec a matka = ___ | Bố và mẹ = ___ | rodiče | děti; sourozenci | rodiče.
# medium
Oni ___ tři děti. | Họ ___ ba con. | mají | má; mám | oni mají.
My ___ psa. | Chúng tôi ___ con chó. | máme | mají; máte | my máme.
Já ___ ženatý. (ne) | Tôi ___ có vợ. (không) | nejsem | ne jsem; není | Phủ định viết liền.
Já ___ auto. (ne) | Tôi ___ ô tô. (không) | nemám | ne mám; nemá | nemám.
Petr ___ doma. (ne) | Petr ___ ở nhà. (không) | není | nejsem; ne je | Ngôi 3: není.
Manželka je ___ (můj). | Vợ là ___ (của tôi). | moje | můj; mého | Giống cái: moje.
Tohle je ___ manžel. | Đây là ___ chồng. (của tôi) | můj | moje; mí | Giống đực: můj.
Hoa je žena, má manžela. Je ___. | Hoa có chồng. Hoa ___. | vdaná | ženatý; svobodná | Nữ có chồng: vdaná.
Minh má manželku. Je ___. | Minh có vợ. Minh ___. | ženatý | vdaný; rozvedená | Nam có vợ: ženatý.
Moje sestra je ___ než já. (mladý) | Em gái tôi ___ hơn tôi. | mladší | mladá; nejmladší | So sánh: mladší = trẻ hơn.
# hard
Kolik je vám let? – ___ | Anh/chị bao nhiêu tuổi? – ___ | Je mi 42 let. | Mám 42 let.; Jsem 42 let. | Tiếng Séc nói „Je mi … let“.
Moji rodiče ___ ve Vietnamu. | Bố mẹ tôi ___ ở Việt Nam. | bydlí | bydlím; bydlíš | rodiče = oni → bydlí.
Vyberte správnou větu. | Chọn câu đúng. | Nemáme děti. | Ne máme děti.; Nemáme dítěte. | nemáme viết liền.
Dcera mé sestry je moje ___. | Con gái của chị tôi là ___ tôi. | neteř | dcera; vnučka | neteř = cháu gái.
Rodiče mého manžela jsou moji ___. | Bố mẹ chồng tôi là ___ tôi. | tchán a tchyně | strýc a teta; dědeček a babička | tchán = bố chồng/vợ, tchyně = mẹ chồng/vợ.
Ve formuláři: Rodinný stav – ___ (nemám manžela) | Trong đơn: Tình trạng hôn nhân – ___ (nữ, chưa chồng) | svobodná | vdaná; ženatý | svobodná = độc thân.
Můj syn ___ osm let. | Con trai tôi ___ 8 tuổi. | je mu | má; je | Je mu osm let.
# listen
Mám manželku a dva syny. Starší syn chodí do páté třídy. | Kolik má dětí? | Người này có mấy con? | dvě | tři; jedno | dva syny = hai con trai. | Tôi có vợ và hai con trai. Con lớn học lớp năm.
Moje sestra je doktorka a bydlí v Ostravě. | Kde bydlí sestra? | Chị gái sống ở đâu? | v Ostravě | v Praze; ve Vietnamu | v Ostravě. | Chị gái tôi là bác sĩ và sống ở Ostrava.
Je mi padesát let a jsem rozvedený. | Jaký je jeho rodinný stav? | Tình trạng hôn nhân? | rozvedený | ženatý; svobodný | rozvedený = ly hôn. | Tôi năm mươi tuổi và đã ly hôn.
Babička je stará, je jí osmdesát dva let. | Kolik je babičce let? | Bà bao nhiêu tuổi? | 82 | 28; 72 | osmdesát dva = 82. | Bà đã già, bà tám mươi hai tuổi.
Nemáme děti, ale máme psa. | Co mají? | Họ có gì? | psa | děti; kočku | máme psa = có chó. | Chúng tôi không có con nhưng có một con chó.
`)

const time = adultLesson({
  id: 'cza1-time', cefr: 'A1', icon: '🕐', title: { cs: 'Čas, dny a měsíce', vi: 'Giờ giấc, thứ, tháng' },
  theory: [
    { cs: 'Kolik je hodin? – Je jedna. Jsou dvě. Je pět.', vi: 'Hỏi giờ. 1 giờ: je jedna; 2–4 giờ: jsou dvě/tři/čtyři; 5+: je pět, je šest…' },
    { cs: 'V kolik hodin? – V osm. V půl deváté.', vi: '„Lúc mấy giờ?“ – v + giờ. „půl deváté“ = 8 giờ 30 (nửa của giờ thứ 9!). Ở cơ quan hay nói kiểu số: v osm třicet.' },
    { cs: 'pondělí, úterý, středa, čtvrtek, pátek, sobota, neděle', vi: 'Thứ Hai → Chủ nhật. „v pondělí“ = vào thứ Hai, „ve středu“, „v sobotu“.' },
    { cs: 'leden, únor, březen, duben, květen, červen …', vi: 'Tháng 1–6. Tiếp: červenec, srpen, září, říjen, listopad, prosinec (7–12).' },
    { cs: 'dnes, zítra, včera, ráno, odpoledne, večer', vi: 'Hôm nay, ngày mai, hôm qua, buổi sáng, buổi chiều, buổi tối.' },
    { cs: 'Otevírací doba: Po–Pá 8:00–17:00', vi: 'Giờ mở cửa: Po = thứ Hai, Út, St, Čt, Pá, So, Ne. Bài thi hay hỏi đọc biển giờ mở cửa.' },
  ],
  phrases: [
    { cs: 'Kdy máte otevřeno?', vi: 'Khi nào anh/chị mở cửa?' },
    { cs: 'Můžu přijít v pondělí v deset?', vi: 'Tôi đến vào thứ Hai lúc 10 giờ được không?' },
    { cs: 'Narodil jsem se dvacátého května.', vi: 'Tôi sinh ngày 20 tháng 5.' },
    { cs: 'V sobotu a v neděli je zavřeno.', vi: 'Thứ Bảy và Chủ nhật đóng cửa.' },
  ],
  remember: { cs: 'půl deváté = 8:30', vi: '„půl“ + giờ SAU: půl třetí = 2:30, půl osmé = 7:30.' },
  tip: 'Đặt điện thoại sang tiếng Séc 1 tuần để quen tên thứ, tháng. Khi xem lịch, đọc to ngày bằng tiếng Séc.',
  mistakes: ['Hiểu „půl osmé“ là 8:30 – thực ra là 7:30.', 'Nhầm „červen“ (tháng 6) và „červenec“ (tháng 7).'],
}, `
# words
pondělí | thứ Hai | | s. · v pondělí
úterý | thứ Ba | | s. · v úterý
středa | thứ Tư | | ž. · středy · ve středu
čtvrtek | thứ Năm | | m. · cách 2 čtvrtka · čtvrtky · ve čtvrtek
pátek | thứ Sáu | | m. · cách 2 pátku · pátky · v pátek
sobota | thứ Bảy | | ž. · soboty · v sobotu
neděle | Chủ nhật | | ž. · neděle · v neděli
leden | tháng 1 | ❄️ | m. · cách 2 ledna · v lednu
únor | tháng 2 | | m. · cách 2 února · v únoru
březen | tháng 3 | | m. · cách 2 března · v březnu
duben | tháng 4 | | m. · cách 2 dubna · v dubnu
květen | tháng 5 | 🌸 | m. · cách 2 května · v květnu
červen | tháng 6 | | m. · cách 2 června · v červnu
červenec | tháng 7 | ☀️ | m. · cách 2 července · v červenci
srpen | tháng 8 | | m. · cách 2 srpna · v srpnu
září | tháng 9 | 🍂 | s. · v září
říjen | tháng 10 | | m. · cách 2 října · v říjnu
listopad | tháng 11 | | m. · cách 2 listopadu · v listopadu
prosinec | tháng 12 | 🎄 | m. · cách 2 prosince · v prosinci
dnes | hôm nay
zítra | ngày mai
včera | hôm qua
ráno | buổi sáng | 🌅 | s. · rána
odpoledne | buổi chiều | | s. · odpoledne
večer | buổi tối | 🌆 | m. · cách 2 večera · večery
týden | tuần | | m. · cách 2 týdne · týdny
hodina | giờ, tiếng | ⏰ | ž. · hodiny
otevřeno | mở cửa | 🟢
zavřeno | đóng cửa | 🔴
# easy
Den po pondělí je ___. | Sau thứ Hai là ___. | úterý | středa; neděle | pondělí → úterý.
Den před pátkem je ___. | Trước thứ Sáu là ___. | čtvrtek | sobota; středa | čtvrtek → pátek.
Víkend = sobota a ___. | Cuối tuần = thứ Bảy và ___. | neděle | pondělí; pátek | víkend.
První měsíc v roce je ___. | Tháng đầu năm là ___. | leden | únor; prosinec | leden = tháng 1.
Vánoce jsou v ___. | Lễ Giáng sinh vào tháng ___. | prosinci | listopadu; lednu | prosinec = tháng 12.
Kolik dní má týden? | Một tuần có mấy ngày? | sedm | pět; deset | 7 ngày.
Je 7:00. Je ___. | Bây giờ 7:00. Là buổi ___. | ráno | večer; noc | 7 giờ sáng = ráno.
Je 19:00. Je ___. | 19:00 là buổi ___. | večer | ráno; poledne | 19 giờ = tối.
Dnes je středa. Zítra je ___. | Hôm nay thứ Tư. Ngày mai là ___. | čtvrtek | úterý; pátek | středa → čtvrtek.
Dnes je středa. Včera bylo ___. | Hôm nay thứ Tư. Hôm qua là ___. | úterý | čtvrtek; pondělí | středa ← úterý.
# medium
Kolik je hodin? (3:00) | Mấy giờ? (3:00) | Jsou tři. | Je tři.; Jsou tři hodina. | 2–4 giờ: jsou.
Kolik je hodin? (5:00) | Mấy giờ? (5:00) | Je pět. | Jsou pět.; Je pátá. | 5+: je pět.
Kolik je hodin? (1:00) | Mấy giờ? (1:00) | Je jedna. | Jsou jedna.; Je jeden. | Je jedna (hodina).
„Půl deváté“ je… | „Půl deváté“ là… | 8:30 | 9:30; 9:00 | půl deváté = 8:30.
„Půl třetí“ je… | „Půl třetí“ là… | 2:30 | 3:30; 3:00 | půl třetí = 2:30.
Přijdu ___ pondělí. | Tôi đến ___ thứ Hai. | v | ve; na | v pondělí.
Přijdu ___ středu. | Tôi đến ___ thứ Tư. | ve | v; na | Vào thứ mấy dùng v + cách 4: v pondělí, v sobotu. Nhưng „v“ đứng trước từ bắt đầu bằng v/f hoặc cụm phụ âm khó đọc (st-, čt-) thì thêm „e“ → ve středu, ve čtvrtek.
Sedmý měsíc je ___. | Tháng thứ 7 là ___. | červenec | červen; srpen | červenec = 7.
Šestý měsíc je ___. | Tháng thứ 6 là ___. | červen | červenec; květen | červen = 6.
„Po–Pá“ znamená… | „Po–Pá“ nghĩa là… | pondělí až pátek | pondělí a pátek; pouze pátek | Po = pondělí, Pá = pátek.
# hard
Úřad: Po, St 8–17, Út, Čt 8–12, Pá zavřeno. Kdy můžete přijít odpoledne? | Cơ quan: T2, T4 8–17; T3, T5 8–12; T6 đóng. Đến buổi chiều được ngày nào? | v pondělí a ve středu | v úterý a ve čtvrtek; v pátek | Chỉ T2, T4 mở tới 17 giờ.
Obchod: So 9–12, Ne zavřeno. V neděli je ___. | Cửa hàng: CN đóng. Chủ nhật ___. | zavřeno | otevřeno; půl dne | Ne zavřeno.
Schůzka je „v půl osmé večer“. To je… | Cuộc hẹn „půl osmé večer“ là… | 19:30 | 20:30; 8:30 | půl osmé = 7:30 → tối 19:30.
Datum 1. 5. – jaký je to měsíc? | Ngày 1. 5. là tháng nào? | květen | leden; duben | Séc viết ngày trước, tháng sau.
Narozeniny: 12. 10. To je 12. ___. | Sinh nhật 12. 10. Là ngày 12 tháng ___. | října | listopadu; září | říjen → 12. října.
„Za týden“ znamená… | „Za týden“ nghĩa là… | sau một tuần nữa | một tuần trước; mỗi tuần | za + thời gian = sau … nữa.
„Před hodinou“ znamená… | „Před hodinou“ nghĩa là… | một tiếng trước | sau một tiếng; mỗi giờ | před = trước.
# listen
Pošta má otevřeno od osmi do šesti, v sobotu jen do dvanácti. | Do kolika je pošta otevřená v sobotu? | Thứ Bảy bưu điện mở đến mấy giờ? | do 12:00 | do 18:00; do 8:00 | „v sobotu jen do dvanácti“. | Bưu điện mở cửa từ tám giờ đến sáu giờ, thứ Bảy chỉ đến mười hai giờ.
Sejdeme se zítra v půl třetí. | Kdy se sejdou? | Khi nào họ gặp nhau? | zítra ve 14:30 | dnes ve 14:30; zítra v 15:30 | půl třetí = 2:30. | Mai chúng ta gặp nhau lúc hai rưỡi.
Lékař ordinuje v úterý a ve čtvrtek odpoledne. | Kdy ordinuje lékař? | Bác sĩ khám khi nào? | úterý a čtvrtek odpoledne | pondělí a středa; každé ráno | ordinuje = khám bệnh. | Bác sĩ khám vào chiều thứ Ba và thứ Năm.
Narodila jsem se třetího března. | Kdy se narodila? | Cô ấy sinh khi nào? | 3. března | 3. května; 13. března | třetího března. | Tôi sinh ngày mùng ba tháng Ba.
Vlak odjíždí v devět hodin patnáct minut. | Kdy jede vlak? | Tàu chạy lúc mấy giờ? | 9:15 | 9:50; 15:09 | devět patnáct. | Tàu khởi hành lúc chín giờ mười lăm phút.
`)

const shop = adultLesson({
  id: 'cza1-shop', cefr: 'A1', icon: '🛒', title: { cs: 'Nakupování a jídlo', vi: 'Mua sắm và ăn uống' },
  theory: [
    { cs: 'Chtěl/a bych … / Dám si …', vi: 'Gọi món, mua hàng lịch sự: „Chtěl bych“ (nam) / „Chtěla bych“ (nữ) = tôi muốn. Trong quán: „Dám si kávu“ = cho tôi cà phê.' },
    { cs: 'kilo, deset deka, litr, kus, balení', vi: 'Đơn vị: 1 kilo, „deka“ = 10 gam (deset deka = 100 g), litr, kus (cái, chiếc), balení (gói).' },
    { cs: 'Prosím si chleba a dvě rohlíky… → dva rohlíky', vi: 'Danh từ đổi đuôi khi là tân ngữ (cách 4): káva → kávu, voda → vodu. Sẽ học kỹ ở A2.' },
    { cs: 'Zaplatím. / Účet, prosím.', vi: 'Trong nhà hàng: „Zaplatím“ hoặc „Účet, prosím“ = tính tiền. „Dohromady, nebo zvlášť?“ = trả chung hay riêng?' },
    { cs: 'Potřebujete tašku? – Ne, děkuji.', vi: 'Thu ngân hay hỏi có cần túi không. „Účtenku?“ = có lấy hóa đơn không?' },
  ],
  phrases: [
    { cs: 'Dobrý den, prosím si deset deka šunky.', vi: 'Xin chào, cho tôi 100 gam giăm bông.' },
    { cs: 'Kde najdu mléko?', vi: 'Sữa ở đâu ạ?' },
    { cs: 'Dám si polévku a minerálku.', vi: 'Cho tôi bát súp và nước khoáng.' },
    { cs: 'Zaplatím kartou, prosím.', vi: 'Tôi trả bằng thẻ.' },
  ],
  remember: { cs: 'deset deka = 100 g', vi: 'Chtěl bych (nam) · Chtěla bych (nữ) = tôi muốn (lịch sự)' },
  tip: 'Khi đi siêu thị, đọc nhãn hàng bằng tiếng Séc và nói thầm tên món. Bài đọc A2 hay có tờ rơi khuyến mãi (akce, sleva).',
  mistakes: ['Nam nói „Chtěla bych“ – nam dùng „Chtěl bych“.', 'Hiểu „deka“ là kilo – thực ra 1 deka = 10 g.'],
}, `
# words
chleba | bánh mì (ổ) | 🍞 | m. · cách 2 chleba · chleby
rohlík | bánh mì que | 🥖 | m. · rohlíky
mléko | sữa | 🥛 | s. · không số nhiều
máslo | bơ | 🧈 | s. · másla
sýr | pho mát | 🧀 | m. · sýry
šunka | giăm bông | 🥓 | ž. · šunky · cách 2 sn. šunek
vejce | trứng | 🥚 | s. · vejce · cách 2 sn. vajec
maso | thịt | 🥩 | s. · masa
kuře | gà | 🍗 | s. · cách 2 kuřete · kuřata
ryba | cá | 🐟 | ž. · ryby
rýže | gạo, cơm | 🍚 | ž. · không số nhiều
zelenina | rau | 🥦 | ž. · không số nhiều
ovoce | hoa quả | 🍎 | s. · không số nhiều
jablko | táo | 🍏 | s. · jablka · cách 2 sn. jablek
brambory | khoai tây | 🥔 | số nhiều · số ít brambora (ž.) / brambor (m.)
cukr | đường | | m. · cách 2 cukru
sůl | muối | 🧂 | ž. · cách 2 soli
polévka | súp, canh | 🍲 | ž. · polévky · cách 2 sn. polévek
voda | nước | 💧 | ž. · vody
pivo | bia | 🍺 | s. · piva
účet | hóa đơn tính tiền | 🧾 | m. · cách 2 účtu · účty
taška | túi | 🛍️ | ž. · tašky · cách 2 sn. tašek
sleva | giảm giá | 🏷️ | ž. · slevy
obchod | cửa hàng | 🏪 | m. · obchody
pokladna | quầy thu ngân | | ž. · pokladny · cách 2 sn. pokladen
# easy
Chci pít. Dám si ___. | Tôi muốn uống. Cho tôi ___. | vodu | chleba; sýr | voda → vodu (uống).
Na snídani jím ___. | Bữa sáng tôi ăn ___. | rohlík s máslem | pivo; polévku z ledničky | Bữa sáng: bánh mì với bơ.
Jablko je ___. | Táo là ___. | ovoce | zelenina; maso | ovoce = hoa quả.
Brambory jsou ___. | Khoai tây là ___. | zelenina | ovoce; maso | zelenina = rau.
V restauraci chci platit: „___, prosím.“ | Ở nhà hàng muốn trả tiền: „___, prosím.“ | Účet | Taška; Sleva | Účet = hóa đơn.
Kde platíme v obchodě? | Ở cửa hàng trả tiền ở đâu? | u pokladny | v kuchyni; na poště | pokladna = quầy thu ngân.
Muž: „___ bych kávu.“ | Đàn ông: „Tôi ___ cà phê.“ | Chtěl | Chtěla; Chce | Nam: Chtěl bych.
Žena: „___ bych čaj.“ | Phụ nữ: „Tôi ___ trà.“ | Chtěla | Chtěl; Chtěli | Nữ: Chtěla bych.
Kuře je ___. | Gà là ___. | maso | ovoce; pečivo | kuře = thịt gà.
„Sleva 30 %“ znamená, že zboží je ___. | „Sleva 30 %“ nghĩa là hàng ___. | levnější | dražší; zadarmo | sleva = giảm giá.
# medium
Prosím si deset ___ sýra. | Cho tôi 10 ___ pho mát (100 g). | deka | kila; litry | deset deka = 100 g.
Prosím si dva ___ mléka. | Cho tôi hai ___ sữa. | litry | litr; litrů | 2 → litry.
Prosím si pět ___. (rohlík) | Cho tôi năm ___. | rohlíků | rohlíky; rohlík | 5+ → rohlíků.
Dám si ___. (polévka) | Cho tôi ___. (súp) | polévku | polévka; polévky | Cách 4: -a → -u.
Dám si ___. (káva) | Cho tôi ___. (cà phê) | kávu | káva; kávy | káva → kávu.
Dám si ___. (pivo) | Cho tôi ___. (bia) | pivo | piva; pivu | Giống trung -o giữ nguyên.
Pokladní: „Potřebujete tašku?“ – ___ | Thu ngân: „Cần túi không?“ – ___ | Ne, děkuji, mám svoji. | Ano, jsem z Vietnamu.; Platím zítra. | Câu trả lời hợp lý.
Číšník: „Dohromady, nebo zvlášť?“ znamená: | Phục vụ: „Dohromady, nebo zvlášť?“ nghĩa là: | trả chung hay riêng | ăn ở đây hay mang về; nóng hay lạnh | dohromady = chung, zvlášť = riêng.
„Kus“ znamená… | „Kus“ nghĩa là… | cái, chiếc | kilo; gói | 3 kusy = 3 cái.
Chci jídlo s sebou. Znamená to… | „Jídlo s sebou“ là… | mang về | ăn tại chỗ; giao tận nhà | s sebou = mang đi.
# hard
Leták: „Máslo 250 g – 39,90 Kč, akce do neděle.“ Do kdy je akce? | Tờ rơi: khuyến mãi bơ đến khi nào? | do neděle | od neděle; jen v neděli | do neděle = đến Chủ nhật.
Na obalu: „Spotřebujte do 10. 6.“ znamená… | Trên bao bì: „Spotřebujte do 10. 6.“ là… | dùng trước ngày 10/6 | sản xuất ngày 10/6; giảm giá đến 10/6 | spotřebujte do = hạn dùng.
„Minimální trvanlivost do…“ znamená… | „Minimální trvanlivost do…“ là… | tốt nhất trước ngày | ngày sản xuất; giá tối thiểu | trvanlivost = hạn bảo quản.
Vyberte správnou větu do restaurace. | Chọn câu đúng ở nhà hàng. | Mohl bych dostat jídelní lístek? | Dej mi jídlo.; Chci účet hned teď ty. | jídelní lístek = thực đơn.
„Bez lepku“ znamená… | „Bez lepku“ nghĩa là… | không chứa gluten | không đường; không thịt | lepek = gluten.
„Vratná záloha na lahev 3 Kč“ znamená… | „Vratná záloha na lahev 3 Kč“ là… | trả vỏ chai được hoàn 3 Kč | chai giá 3 Kč; giảm 3 Kč | záloha = tiền cọc vỏ.
# listen
Dobrý den, prosím si dvacet deka salámu a jeden chleba. | Kolik salámu chce? | Mua bao nhiêu xúc xích? | 200 g | 20 g; 2 kg | dvacet deka = 200 g. | Chào anh/chị, cho tôi hai lạng xúc xích và một ổ bánh mì.
Dám si kuřecí polévku a jako hlavní jídlo smažený sýr. | Co si dá jako hlavní jídlo? | Món chính là gì? | smažený sýr | kuřecí polévku; rybu | hlavní jídlo = món chính. | Tôi gọi súp gà, món chính là phô mai chiên.
Mléko je v akci, stojí jen devatenáct korun. | Kolik stojí mléko? | Sữa giá bao nhiêu? | 19 Kč | 90 Kč; 9 Kč | devatenáct = 19. | Sữa đang khuyến mãi, chỉ mười chín korun.
Zaplatím kartou, hotovost u sebe nemám. | Jak zaplatí? | Trả bằng gì? | kartou | hotově; zítra | kartou = bằng thẻ. | Tôi trả bằng thẻ, tôi không mang tiền mặt.
Prosím vás, kde najdu rýži? – Ve třetí uličce vlevo. | Kde je rýže? | Gạo ở đâu? | ve třetí uličce vlevo | u pokladny; ve druhé uličce vpravo | třetí = thứ ba, vlevo = bên trái. | Xin hỏi, gạo ở đâu ạ? – Dãy thứ ba bên trái.
`)

const home = adultLesson({
  id: 'cza1-home', cefr: 'A1', icon: '🏠', title: { cs: 'Bydlení', vi: 'Nhà ở và đồ vật' },
  theory: [
    { cs: 'Bydlím v bytě 2+kk v Plzni.', vi: '„2+kk“ = 2 phòng + bếp liền phòng khách (kuchyňský kout). „3+1“ = 3 phòng + 1 bếp riêng.' },
    { cs: 'pokoj, kuchyně, koupelna, záchod, předsíň, balkon', vi: 'Các phòng: phòng, bếp, phòng tắm, nhà vệ sinh, hành lang lối vào, ban công.' },
    { cs: 'V kuchyni je lednička. Na stole je váza.', vi: '„v“ = trong (v kuchyni), „na“ = trên (na stole). Sau v/na danh từ đổi đuôi (cách 6) – học kỹ ở A2.' },
    { cs: 'Je tam … / Není tam …', vi: '„Có … ở đó“ / „Không có … ở đó“.' },
    { cs: 'nájem, podnájem, majitel', vi: 'Tiền thuê nhà, thuê lại (ở nhờ), chủ nhà.' },
  ],
  phrases: [
    { cs: 'Bydlím v pronajatém bytě ve třetím patře.', vi: 'Tôi ở căn hộ thuê, tầng 3.' },
    { cs: 'Nefunguje mi topení.', vi: 'Hệ thống sưởi nhà tôi bị hỏng.' },
    { cs: 'Byt má dva pokoje, kuchyň a koupelnu.', vi: 'Căn hộ có hai phòng, bếp và phòng tắm.' },
    { cs: 'Kolik je nájem?', vi: 'Tiền thuê bao nhiêu?' },
  ],
  remember: { cs: 'v kuchyni · na stole · v pokoji · na balkoně', vi: '2+kk = 2 phòng + góc bếp · 3+1 = 3 phòng + bếp riêng' },
  tip: 'Đi quanh nhà, chỉ vào đồ vật và nói tên bằng tiếng Séc. Dán giấy ghi tên đồ vật lên tủ lạnh, cửa, bàn…',
  mistakes: ['Nghĩ „2+kk“ là 2 phòng + 2 bếp – thực ra „kk“ = kuchyňský kout (góc bếp).'],
}, `
# words
byt | căn hộ | 🏢 | m. · cách 2 bytu · byty
dům | ngôi nhà | 🏠 | m. · cách 2 domu · domy
pokoj | phòng | 🚪 | m. · cách 2 pokoje · pokoje
kuchyně | nhà bếp | 🍳 | ž. · kuchyně · cách 2 sn. kuchyní
koupelna | phòng tắm | 🛁 | ž. · koupelny
záchod | nhà vệ sinh | 🚽 | m. · cách 2 záchodu · záchody
ložnice | phòng ngủ | 🛏️ | ž. · ložnice
obývák | phòng khách | 🛋️ | m. · cách 2 obýváku · obýváky
balkon | ban công | | m. · cách 2 balkonu · balkony
patro | tầng | | s. · patra
výtah | thang máy | 🛗 | m. · cách 2 výtahu · výtahy
schody | cầu thang | 🪜 | số nhiều · cách 2 schodů
klíč | chìa khóa | 🔑 | m. · cách 2 klíče · klíče
okno | cửa sổ | 🪟 | s. · okna · cách 2 sn. oken
dveře | cửa ra vào | 🚪 | chỉ số nhiều (ž.) · cách 2 dveří
stůl | cái bàn | | m. · cách 2 stolu · stoly
židle | cái ghế | 🪑 | ž. · židle · cách 2 sn. židlí
postel | giường | 🛏️ | ž. · postele
skříň | tủ quần áo | | ž. · skříně
lednička | tủ lạnh | 🧊 | ž. · ledničky
pračka | máy giặt | 🧺 | ž. · pračky
topení | sưởi | ♨️ | s. · không số nhiều
lampa | đèn | 💡 | ž. · lampy
nájem | tiền thuê nhà | 🧾 | m. · cách 2 nájmu
soused | hàng xóm | | m. · sousedé · cũng nói: sousedka (nữ)
# easy
Spím v ___. | Tôi ngủ trong ___. | ložnici | kuchyni; koupelně | ložnice = phòng ngủ.
Vařím v ___. | Tôi nấu ăn trong ___. | kuchyni | koupelně; předsíni | kuchyně = bếp.
Sprchuji se v ___. | Tôi tắm trong ___. | koupelně | kuchyni; obýváku | koupelna = phòng tắm.
Mléko je v ___. | Sữa ở trong ___. | ledničce | pračce; skříni | lednička = tủ lạnh.
Oblečení je ve ___. | Quần áo ở trong ___. | skříni | ledničce; pračce | skříň = tủ.
Otevřu dveře ___. | Tôi mở cửa bằng ___. | klíčem | lampou; židlí | klíč = chìa khóa.
Sedím na ___. | Tôi ngồi trên ___. | židli | stole; okně | židle = ghế.
Peru prádlo v ___. | Tôi giặt đồ bằng ___. | pračce | ledničce; posteli | pračka = máy giặt.
Člověk, který bydlí vedle, je ___. | Người ở bên cạnh là ___. | soused | majitel; prodavač | soused = hàng xóm.
Do pátého patra jedu ___. | Lên tầng 5 tôi đi ___. | výtahem | oknem; skříní | výtah = thang máy.
# medium
Byt „3+1“ má ___. | Căn „3+1“ có ___. | 3 pokoje a kuchyň | 3 kuchyně a 1 pokoj; 4 koupelny | 3 phòng + 1 bếp riêng.
Byt „2+kk“ má ___. | Căn „2+kk“ có ___. | 2 pokoje a kuchyňský kout | 2 kuchyně; 2 koupelny a kuchyň | kk = kuchyňský kout.
Kniha je ___ stole. | Quyển sách ở ___ bàn. | na | v; do | na = trên.
Lampa je ___ pokoji. | Đèn ở ___ phòng. | v | na; z | v = trong.
Je zima, nefunguje ___. | Trời lạnh, ___ hỏng. | topení | lednička; okno | topení = sưởi.
Bydlím ve druhém ___. | Tôi ở tầng ___ hai. | patře | pokoji; domě | ve druhém patře.
Každý měsíc platím majiteli ___. | Mỗi tháng tôi trả chủ nhà ___. | nájem | slevu; účet za kávu | nájem = tiền thuê.
V bytě ___ pračka. (není) | Trong nhà ___ máy giặt. | není | nejsou; nemá | Není = không có.
„Majitel bytu“ je… | „Majitel bytu“ là… | chủ căn hộ | người thuê; hàng xóm | majitel = chủ sở hữu.
Kde je obývák? – ___ | Phòng khách ở đâu? – ___ | Hned vedle kuchyně. | Ve skříni.; Na balkoně pod postelí. | vedle = bên cạnh.
# hard
Inzerát: „Pronájem 2+1, 55 m², 14 000 Kč + energie.“ Kolik pokojů má byt? | Tin: cho thuê 2+1. Căn hộ có mấy phòng? | dva pokoje a kuchyň | jeden pokoj; tři pokoje | 2+1.
Inzerát: „… 14 000 Kč + energie“ – co platíte navíc? | „… 14 000 Kč + energie“ – trả thêm gì? | elektřinu, plyn, vodu | nic; jen internet | energie = điện, ga, nước.
„Byt je zařízený“ znamená… | „Byt je zařízený“ nghĩa là… | có sẵn đồ đạc | không có đồ; mới xây | zařízený = có nội thất.
„Kauce“ je… | „Kauce“ là… | tiền đặt cọc | tiền điện; phí môi giới | kauce = đặt cọc.
Napíšete majiteli: „Dobrý den, ___ nám kohoutek v koupelně.“ | Viết cho chủ nhà: vòi nước phòng tắm bị chảy. | kape | spí; vaří | kape = nhỏ giọt.
„Domovní řád“ je… | „Domovní řád“ là… | nội quy tòa nhà | hợp đồng thuê; sổ hộ khẩu | řád = quy định.
# listen
Byt je ve čtvrtém patře, ale je tam výtah. | Ve kterém patře je byt? | Căn hộ ở tầng mấy? | ve čtvrtém | ve třetím; v pátém | čtvrté = thứ tư. | Căn hộ ở tầng bốn nhưng có thang máy.
Nájem je dvanáct tisíc a energie asi tři tisíce měsíčně. | Kolik je nájem? | Tiền thuê bao nhiêu? | 12 000 Kč | 3 000 Kč; 15 000 Kč | nájem dvanáct tisíc. | Tiền thuê mười hai nghìn, điện nước khoảng ba nghìn mỗi tháng.
V koupelně nefunguje sprcha, můžete poslat opraváře? | Co nefunguje? | Cái gì hỏng? | sprcha | topení; lednička | sprcha = vòi sen. | Vòi sen trong phòng tắm bị hỏng, anh có thể gửi thợ đến không?
Klíče jsou u sousedky v prvním patře. | Kde jsou klíče? | Chìa khóa ở đâu? | u sousedky | pod rohožkou; v poštovní schránce | u sousedky = ở chỗ chị hàng xóm. | Chìa khóa để ở nhà bà hàng xóm tầng một.
Hledáme byt dva plus jedna blízko školy. | Jaký byt hledají? | Tìm căn hộ loại nào? | 2+1 | 1+1; 3+kk | dva plus jedna. | Chúng tôi tìm căn hộ hai phòng cộng bếp gần trường học.
`)

const city = adultLesson({
  id: 'cza1-city', cefr: 'A1', icon: '🚋', title: { cs: 'Město a doprava', vi: 'Thành phố, hỏi đường, phương tiện' },
  theory: [
    { cs: 'Kde je pošta? – Rovně, pak doleva.', vi: 'Hỏi đường: rovně (thẳng), doleva (rẽ trái), doprava (rẽ phải), vlevo/vpravo (ở bên trái/phải).' },
    { cs: 'Jedu autobusem / tramvají / vlakem / autem.', vi: 'Đi bằng phương tiện: dùng cách 7 (đuôi -em, -í): autobusem, tramvají, metrem.' },
    { cs: 'Jdu pěšky.', vi: '„Jdu“ = đi bộ (hoặc đi nói chung). „Jedu“ = đi bằng xe. Rất hay nhầm!' },
    { cs: 'Jedu do Prahy / na poštu.', vi: 'Đi ĐẾN: do + tên thành phố/tòa nhà (do Prahy, do školy), na + nơi chốn kiểu „trên“ (na poštu, na úřad, na nádraží).' },
    { cs: 'jízdenka, zastávka, přestoupit', vi: 'Vé, bến dừng, đổi xe. Vé phải dập/mua trước khi lên xe ở nhiều thành phố.' },
  ],
  phrases: [
    { cs: 'Promiňte, jak se dostanu na nádraží?', vi: 'Xin lỗi, đi tới nhà ga thế nào?' },
    { cs: 'Je to daleko? – Ne, je to blízko, asi pět minut pěšky.', vi: 'Có xa không? – Không, gần thôi, đi bộ chừng 5 phút.' },
    { cs: 'Jednu jízdenku do Českých Budějovic, prosím.', vi: 'Cho tôi một vé đi České Budějovice.' },
    { cs: 'Kde mám přestoupit?', vi: 'Tôi phải đổi xe ở đâu?' },
  ],
  remember: { cs: 'jdu = đi bộ · jedu = đi xe', vi: 'do Prahy, do školy · na poštu, na úřad, na nádraží' },
  tip: 'Lần tới đi xe buýt, nghe thông báo bến (Příští zastávka…) và đọc theo. Học thuộc tên các nơi hay đến: pošta, úřad, nemocnice, nádraží.',
  mistakes: ['Nói „Jdu autem“ – đúng: „Jedu autem“.', 'Nói „Jedu na Prahu“ – đúng: „Jedu do Prahy“.'],
}, `
# words
ulice | đường phố | 🛣️ | ž. · ulice · cách 2 sn. ulic
náměstí | quảng trường | | s. · náměstí
pošta | bưu điện | 📮 | ž. · pošty
nádraží | nhà ga | 🚉 | s. · nádraží
nemocnice | bệnh viện | 🏥 | ž. · nemocnice · cách 2 sn. nemocnic
lékárna | hiệu thuốc | 💊 | ž. · lékárny · cách 2 sn. lékáren
banka | ngân hàng | 🏦 | ž. · banky · cách 2 sn. bank
úřad | cơ quan nhà nước | 🏛️ | m. · cách 2 úřadu · úřady
škola | trường học | 🏫 | ž. · školy
autobus | xe buýt | 🚌 | m. · cách 2 autobusu · autobusy
tramvaj | tàu điện | 🚋 | ž. · tramvaje
vlak | tàu hỏa | 🚆 | m. · cách 2 vlaku · vlaky
metro | tàu điện ngầm | 🚇 | s. · metra
auto | ô tô | 🚗 | s. · auta · cách 2 sn. aut
kolo | xe đạp | 🚲 | s. · kola
jízdenka | vé xe | 🎫 | ž. · jízdenky · cách 2 sn. jízdenek
zastávka | bến xe | 🚏 | ž. · zastávky · cách 2 sn. zastávek
rovně | đi thẳng | ⬆️
doleva | rẽ trái | ⬅️
doprava | rẽ phải | ➡️
daleko | xa
blízko | gần
pěšky | đi bộ | 🚶
přestoupit | đổi xe | | dok. · přestoupím · nedok. přestupovat
semafor | đèn giao thông | 🚦 | m. · cách 2 semaforu · semafory
# easy
Léky kupuji v ___. | Tôi mua thuốc ở ___. | lékárně | bance; poště | lékárna = hiệu thuốc.
Dopis posílám na ___. | Tôi gửi thư ở ___. | poště | nádraží; lékárně | pošta = bưu điện.
Vlak jede z ___. | Tàu chạy từ ___. | nádraží | pošty; banky | nádraží = ga.
Na autobus čekám na ___. | Tôi đợi xe buýt ở ___. | zastávce | poště; náměstí v bance | zastávka = bến.
Do autobusu potřebuji ___. | Lên xe buýt tôi cần ___. | jízdenku | klíč; účet | jízdenka = vé.
→ znamená ___. | → nghĩa là ___. | doprava | doleva; rovně | doprava = sang phải.
← znamená ___. | ← nghĩa là ___. | doleva | doprava; zpátky | doleva = sang trái.
Nemám auto, jdu ___. | Tôi không có xe, đi ___. | pěšky | autem; vlakem | pěšky = đi bộ.
Kde je nemocnice? – Je to ___, jen 200 metrů. | Bệnh viện ở đâu? – ___, chỉ 200 mét. | blízko | daleko; vpravo dole | blízko = gần.
Na červenou na semaforu ___. | Đèn đỏ thì ___. | stojíme | jdeme; běžíme | Đèn đỏ phải dừng.
# medium
Já ___ autem. | Tôi đi ___ ô tô. | jedu | jdu; jde | Đi xe: jedu.
Já ___ pěšky. | Tôi đi bộ. | jdu | jedu; jedeš | Đi bộ: jdu.
Jedu ___. (tramvaj) | Tôi đi ___. (tàu điện) | tramvají | tramvaj; tramvaje | Cách 7: tramvají.
Jedu ___. (vlak) | Tôi đi ___. (tàu) | vlakem | vlak; vlaku | Cách 7: -em.
Jedu ___ Prahy. | Tôi đi ___ Praha. | do | na; v | do + thành phố.
Jdu ___ poštu. | Tôi đi ___ bưu điện. | na | do; v | na poštu.
Jdu ___ školy. | Tôi đi ___ trường. | do | na; k | do školy.
Jdu ___ úřad. | Tôi đi ___ cơ quan. | na | do; v | na úřad.
V metru musím ___ na lince B. | Trong metro tôi phải ___ sang tuyến B. | přestoupit | zaplatit; zavřít | přestoupit = đổi tàu.
„Příští zastávka“ znamená… | „Příští zastávka“ nghĩa là… | bến tiếp theo | bến cuối; bến trước | příští = tiếp theo.
# hard
„Konečná zastávka, prosíme, vystupte.“ Co máte udělat? | Bạn phải làm gì? | vystoupit z autobusu | koupit jízdenku; přestoupit na metro | konečná = bến cuối, vystoupit = xuống xe.
„Jízdenku si označte ve žlutém strojku.“ Co máte udělat? | Bạn phải làm gì với vé? | dập vé ở máy vàng | mua vé ở máy vàng; đưa vé cho tài xế | označit = dập (đánh dấu) vé.
Jak se zeptáte na cestu? | Hỏi đường thế nào? | Promiňte, jak se dostanu k nemocnici? | Kde je moje nemocnice ty?; Nemocnice jde? | Mẫu câu hỏi đường lịch sự.
„Jděte rovně a na druhé křižovatce doprava.“ | „Đi thẳng, đến ngã tư thứ hai thì…“ | rẽ phải ở ngã tư thứ hai | rẽ trái ở ngã tư đầu; quay lại | křižovatka = ngã tư.
„Vlak má zpoždění 20 minut.“ znamená… | Câu này nghĩa là… | tàu bị chậm 20 phút | tàu đến sớm 20 phút; tàu bị hủy | zpoždění = trễ.
„Jízdenka platí 90 minut.“ znamená… | Câu này nghĩa là… | vé có giá trị 90 phút | vé giá 90 Kč; tàu chạy 90 phút | platí = có hiệu lực.
# listen
Pošta je hned za rohem, vedle banky. | Kde je pošta? | Bưu điện ở đâu? | vedle banky | vedle lékárny; naproti škole | vedle banky = cạnh ngân hàng. | Bưu điện ngay sau góc phố, cạnh ngân hàng.
Do nemocnice jeďte tramvají číslo devět, je to šest zastávek. | Čím pojede do nemocnice? | Đi bệnh viện bằng gì? | tramvají číslo 9 | autobusem číslo 6; metrem | tramvají devět. | Đến bệnh viện đi tàu điện số chín, sáu bến.
Vlak do Brna má zpoždění patnáct minut. | Kolik minut má vlak zpoždění? | Tàu trễ bao nhiêu phút? | 15 | 50; 5 | patnáct = 15. | Tàu đi Brno bị trễ mười lăm phút.
Jděte rovně a u semaforu doleva. | Kam má jít u semaforu? | Đến đèn giao thông thì đi đâu? | doleva | doprava; rovně | doleva = rẽ trái. | Đi thẳng, đến đèn giao thông thì rẽ trái.
Na lince C musíte přestoupit na Florenci. | Kde musí přestoupit? | Đổi tàu ở đâu? | na Florenci | na Můstku; na nádraží Holešovice | přestoupit na Florenci. | Ở tuyến C anh phải đổi tàu ở ga Florenc.
`)

const verbs = adultLesson({
  id: 'cza1-verbs', cefr: 'A1', icon: '🏃', title: { cs: 'Slovesa v přítomném čase', vi: 'Động từ thì hiện tại' },
  theory: [
    { cs: 'dělat: dělám, děláš, dělá, děláme, děláte, dělají', vi: 'Nhóm 1 (-at): đuôi -ám, -áš, -á, -áme, -áte, -ají. Vd: dělat (làm), znát (biết), čekat (đợi).' },
    { cs: 'mluvit: mluvím, mluvíš, mluví, mluvíme, mluvíte, mluví', vi: 'Nhóm 2 (-it/-et): đuôi -ím, -íš, -í, -íme, -íte, -í. Vd: mluvit (nói), bydlet (sống), rozumět (hiểu).' },
    { cs: 'pracovat: pracuji/pracuju, pracuješ, pracuje …', vi: 'Nhóm 3 (-ovat): bỏ -ovat thêm -uju/-uji, -uješ, -uje, -ujeme, -ujete, -ují. Vd: pracovat (làm việc), kupovat (mua).' },
    { cs: 'jíst: jím, jíš, jí · pít: piju, piješ, pije', vi: 'Một số động từ bất quy tắc phải học riêng: jíst (ăn), pít (uống), chtít (muốn: chci, chceš, chce), jít (đi: jdu, jdeš, jde).' },
    { cs: 'Nepracuji v sobotu.', vi: 'Phủ định: ne- + động từ, viết liền: nepracuji, nemluvím, nechci.' },
    { cs: 'Co děláte? – Pracuji jako kadeřník.', vi: 'Hỏi nghề: Co děláte? / Jaké je vaše povolání? – Pracuji jako … / Jsem …' },
  ],
  phrases: [
    { cs: 'Pracuji v obchodě od pondělí do pátku.', vi: 'Tôi làm ở cửa hàng từ thứ Hai đến thứ Sáu.' },
    { cs: 'Mluvím vietnamsky a trochu česky.', vi: 'Tôi nói tiếng Việt và một chút tiếng Séc.' },
    { cs: 'Večer vařím a dívám se na televizi.', vi: 'Buổi tối tôi nấu ăn và xem TV.' },
    { cs: 'Nechci kávu, piju čaj.', vi: 'Tôi không muốn cà phê, tôi uống trà.' },
  ],
  remember: { cs: '-ám · -ím · -uju', vi: 'Nhìn đuôi động từ: -at → -ám, -it/-et → -ím, -ovat → -uju' },
  tip: 'Chọn 10 động từ mình dùng mỗi ngày (làm việc, nấu, mua, đi…) và tập chia đủ 6 ngôi. Viết nhật ký 3 câu/ngày: hôm nay tôi làm gì.',
  mistakes: ['Nói „já pracovat“ – phải chia: „já pracuji“.', 'Quên chia ngôi „oni“: „oni dělá“ → đúng „oni dělají“.'],
}, `
# words
dělat | làm | | nedok. · dělám · dok. udělat
pracovat | làm việc | 💼 | nedok. · pracuju/pracuji
bydlet | sống, ở | 🏠 | nedok. · bydlím
mluvit | nói | 🗣️ | nedok. · mluvím · dok. promluvit
rozumět | hiểu | | nedok. · rozumím · dok. porozumět
znát | biết (người, nơi) | | nedok. · znám
vědět | biết (thông tin) | | nedok. · vím, víš, ví · oni vědí
čekat | đợi | ⏳ | nedok. · čekám · dok. počkat
kupovat | mua | 🛒 | nedok. · kupuju/kupuji · dok. koupit
platit | trả tiền | 💳 | nedok. · platím · dok. zaplatit
vařit | nấu ăn | 🍳 | nedok. · vařím · dok. uvařit
jíst | ăn | 🍽️ | nedok. · jím, jíš · oni jedí · dok. sníst
pít | uống | 🥤 | nedok. · piju/piji · dok. vypít
spát | ngủ | 😴 | nedok. · spím · dok. vyspat se
chtít | muốn | | nedok. · chci, chceš · oni chtějí
moct | có thể | | nedok. · můžu/mohu · oni můžou/mohou
jít | đi (bộ) | 🚶 | nedok. · jdu · quá khứ šel
jet | đi (xe) | 🚗 | nedok. · jedu · quá khứ jel
číst | đọc | 📖 | nedok. · čtu · dok. přečíst
psát | viết | ✍️ | nedok. · píšu/píši · dok. napsat
učit se | học | 📚 | nedok. · učím se · dok. naučit se
hledat | tìm | 🔍 | nedok. · hledám · dok. najít (tìm thấy)
potřebovat | cần | | nedok. · potřebuju/potřebuji
otevřít | mở | | dok. · otevřu · nedok. otevírat/otvírat
zavřít | đóng | | dok. · zavřu · nedok. zavírat
# easy
Já ___ v obchodě. (pracovat) | Tôi ___ ở cửa hàng. | pracuji | pracuje; pracovat | Ngôi „já“: pracuji/pracuju.
Ty ___ česky? (mluvit) | Bạn ___ tiếng Séc không? | mluvíš | mluvím; mluví | ty → -íš.
Ona ___ v Plzni. (bydlet) | Cô ấy ___ ở Plzeň. | bydlí | bydlím; bydlíte | ona → -í.
My ___ na autobus. (čekat) | Chúng tôi ___ xe buýt. | čekáme | čekají; čekám | my → -áme.
Vy ___ kávu? (chtít) | Anh/chị ___ cà phê không? | chcete | chceš; chci | vy chcete.
Já ___ čaj. (pít) | Tôi ___ trà. | piju | pije; piješ | já piju.
Večer ___ večeři. (vařit, já) | Buổi tối tôi ___ bữa tối. | vařím | vaří; vaříš | já vařím.
Já ___ knihu. (číst) | Tôi ___ sách. | čtu | čte; čteš | číst: čtu, čteš, čte.
Já ___ dopis. (psát) | Tôi ___ thư. | píšu | píše; psát | psát: píšu.
Já ___, kde je pošta. (ne + vědět) | Tôi ___ bưu điện ở đâu. | nevím | nevíme; neví | vědět: vím → nevím.
# medium
Oni ___ v restauraci. (pracovat) | Họ ___ ở nhà hàng. | pracují | pracuje; pracujeme | oni → -ují.
Děti ___ do školy. (jít) | Bọn trẻ ___ đến trường. | jdou | jde; jdeme | jít: jdou.
My ___ do Brna. (jet) | Chúng tôi ___ Brno. | jedeme | jdeme; jedou | jet: jedeme.
Co ___? (vy, dělat) | Anh/chị ___ gì? | děláte | děláš; dělají | vy → -áte.
Já ___ česky. (učit se) | Tôi ___ tiếng Séc. | učím se | učí se; učit se | já se učím / učím se.
Promiňte, ___ vám. (ne + rozumět) | Xin lỗi, tôi ___ anh/chị. | nerozumím | nerozumíte; nerozumí | já → nerozumím.
Já ___ pana Nováka. (znát) | Tôi ___ ông Novák. | znám | vím; zná | znát người → znám.
Já ___, kolik je hodin. (vědět) | Tôi ___ mấy giờ rồi. | vím | znám; ví | vědět thông tin → vím.
___ mi pomoct? (vy, moct) | Anh/chị ___ giúp tôi không? | Můžete | Můžeš; Můžu | moct: můžete.
Já ___ nový telefon. (potřebovat) | Tôi ___ điện thoại mới. | potřebuji | potřebuje; potřebují | -ovat → -uji.
# hard
Vyberte správnou větu. | Chọn câu đúng. | Moje děti chodí do školy. | Moje děti chodím do školy.; Moje děti chodit do školy. | děti = oni → chodí.
Vyberte správnou větu. | Chọn câu đúng. | Nepracujeme v neděli. | Ne pracujeme v neděli.; Nepracovat v neděli. | Phủ định viết liền + chia động từ.
„Znám“ nebo „vím“? Já ___, kde bydlí. | Tôi ___ anh ấy sống ở đâu. | vím | znám; zná | vědět + câu (kde, kdy, že…).
Oni ___ v Česku deset let. (žít) | Họ ___ ở Séc mười năm. | žijí | žije; žijeme | žít: žiju, žije, žijí.
Kde ___ hledat práci? (já, moct) | Tôi ___ tìm việc ở đâu? | můžu | může; můžeme | moct: můžu/mohu.
# listen
Pracuji v nehtovém studiu v Českém Krumlově. | Kde pracuje? | Người này làm ở đâu? | v nehtovém studiu | v restauraci; v obchodě s ovocem | nehtové studio = tiệm nail. | Tôi làm ở tiệm nail ở Český Krumlov.
Moje žena mluví česky lépe než já. | Kdo mluví lépe česky? | Ai nói tiếng Séc giỏi hơn? | jeho žena | on; jejich syn | lépe než já = giỏi hơn tôi. | Vợ tôi nói tiếng Séc giỏi hơn tôi.
Ráno piju kávu a jím rohlík s máslem. | Co pije ráno? | Buổi sáng uống gì? | kávu | čaj; mléko | piju kávu. | Buổi sáng tôi uống cà phê và ăn bánh mì phết bơ.
V sobotu nepracujeme, jedeme k moři. | Co dělají v sobotu? | Thứ Bảy họ làm gì? | jedou k moři | pracují; jsou doma | jedeme k moři = đi biển. | Thứ Bảy chúng tôi không làm, chúng tôi đi biển.
Učím se česky každý den půl hodiny. | Jak dlouho se učí? | Học bao lâu mỗi ngày? | půl hodiny | hodinu; dvě hodiny | půl hodiny = nửa tiếng. | Tôi học tiếng Séc mỗi ngày nửa tiếng.
`)

const forms = adultLesson({
  id: 'cza1-forms', cefr: 'A1', icon: '📋', title: { cs: 'Formuláře a osobní údaje', vi: 'Điền đơn, thông tin cá nhân' },
  theory: [
    { cs: 'Jméno · Příjmení · Datum narození · Místo narození', vi: 'Tên · Họ · Ngày sinh · Nơi sinh. Người Việt: „Nguyen“ là příjmení, „Van An“ thường ghi là jméno.' },
    { cs: 'Státní příslušnost / Státní občanství: vietnamská', vi: 'Quốc tịch. Viết tính từ giống cái: vietnamská, česká.' },
    { cs: 'Adresa / Bydliště: ulice, číslo popisné, PSČ, obec', vi: 'Địa chỉ: phố, số nhà, mã bưu chính (PSČ: 5 số, vd. 382 73), thành phố/xã.' },
    { cs: 'Pohlaví: muž / žena · Rodinný stav', vi: 'Giới tính · Tình trạng hôn nhân (svobodný/á, ženatý/vdaná, rozvedený/á, vdovec/vdova).' },
    { cs: 'Číslo pasu · Platnost do · Podpis · Datum', vi: 'Số hộ chiếu · Có giá trị đến · Chữ ký · Ngày ký.' },
    { cs: 'Vyplňte hůlkovým písmem.', vi: '„Hůlkové písmo“ = viết CHỮ IN HOA. Hay gặp ở đơn MOI, pojišťovna, bưu điện.' },
  ],
  phrases: [
    { cs: 'Kde mám podepsat?', vi: 'Tôi ký ở đâu?' },
    { cs: 'Nevím, co mám napsat sem.', vi: 'Tôi không biết phải viết gì vào đây.' },
    { cs: 'Narodil jsem se 15. 8. 1985 v Hanoji.', vi: 'Tôi sinh ngày 15/8/1985 tại Hà Nội.' },
    { cs: 'Moje adresa je Rybní 12, Vyšší Brod.', vi: 'Địa chỉ của tôi là Rybní 12, Vyšší Brod.' },
  ],
  remember: { cs: 'Jméno = tên · Příjmení = họ', vi: 'Hůlkové písmo = viết IN HOA · Podpis = chữ ký' },
  tip: 'Viết sẵn một tờ giấy „thông tin của tôi“ bằng tiếng Séc (tên, ngày sinh, địa chỉ, số hộ chiếu, số bảo hiểm) để mang theo khi đi làm giấy tờ.',
  mistakes: ['Ghi họ vào ô „Jméno“. Ô „Příjmení“ mới là họ.', 'Viết ngày kiểu Mỹ 08/15 – Séc viết ngày.tháng.năm: 15. 8. 1985.'],
}, `
# words
jméno | tên | | s. · jména · cách 2 sn. jmen
příjmení | họ | | s. · příjmení (số nhiều giống số ít)
datum narození | ngày sinh | 🎂 | s. · cách 2 data narození · data narození
místo narození | nơi sinh | | s. · místa narození
státní příslušnost | quốc tịch | 🌐 | ž. · cách 2 státní příslušnosti · státní příslušnosti
adresa | địa chỉ | 📬 | ž. · adresy
bydliště | nơi cư trú | | s. · bydliště (số nhiều giống số ít)
PSČ | mã bưu chính | | s. · viết tắt của poštovní směrovací číslo
pohlaví | giới tính | | s. · pohlaví (số nhiều giống số ít)
rodinný stav | tình trạng hôn nhân | | m. · cách 2 rodinného stavu
číslo pasu | số hộ chiếu | 🛂 | s. · čísla pasů
platnost | thời hạn hiệu lực | | ž. · cách 2 platnosti
podpis | chữ ký | ✍️ | m. · cách 2 podpisu · podpisy
formulář | mẫu đơn | 📝 | m. · cách 2 formuláře · formuláře
žádost | đơn xin | | ž. · cách 2 žádosti · žádosti
vyplnit | điền | | dok. · vyplním · nedok. vyplňovat
podepsat | ký tên | | dok. · podepíšu/podepíši · nedok. podepisovat
povolání | nghề nghiệp | | s. · povolání (số nhiều giống số ít)
zaměstnavatel | chủ lao động, nơi làm | | m. · cách 2 zaměstnavatele · zaměstnavatelé
e-mail | thư điện tử | 📧 | m. · cách 2 e-mailu · e-maily
telefon | điện thoại | 📱 | m. · cách 2 telefonu · telefony
občanský průkaz | chứng minh thư | | m. · občanské průkazy
povolení k pobytu | thẻ cư trú | 🪪 | s. · povolení k pobytu (số nhiều giống số ít)
razítko | con dấu | | s. · razítka · cách 2 sn. razítek
# easy
Nguyen Van An: „Nguyen“ je ___. | Nguyễn Văn An: „Nguyen“ là ___. | příjmení | jméno; adresa | příjmení = họ.
Kam napíšete „15. 8. 1985“? | „15. 8. 1985“ ghi vào ô nào? | Datum narození | Místo narození; Adresa | ngày sinh.
Kam napíšete „Hanoj“? | „Hanoj“ ghi vào ô nào? | Místo narození | Příjmení; PSČ | nơi sinh.
Kam napíšete „vietnamská“? | „vietnamská“ ghi vào ô nào? | Státní příslušnost | Pohlaví; Podpis | quốc tịch.
Kam napíšete „382 73“? | „382 73“ ghi vào ô nào? | PSČ | Číslo pasu; Telefon | mã bưu chính.
„Podpis“ znamená… | „Podpis“ nghĩa là… | chữ ký | ngày tháng; con dấu | podpis = chữ ký.
„Pohlaví: M / Ž“ – žena označí ___. | Phụ nữ đánh dấu ___. | Ž | M; obojí | Ž = žena.
„Vyplňte“ znamená… | „Vyplňte“ nghĩa là… | hãy điền | hãy ký; hãy gửi | vyplnit = điền.
„Podepište“ znamená… | „Podepište“ nghĩa là… | hãy ký | hãy điền; hãy đọc | podepsat = ký.
Kde pracujete? = Váš ___ | Anh/chị làm ở đâu? = ___ | zaměstnavatel | podpis; rodinný stav | zaměstnavatel = nơi làm.
# medium
„Vyplňte hůlkovým písmem“ znamená… | Câu này nghĩa là… | viết chữ in hoa | viết tay đẹp; viết bằng bút chì | hůlkové písmo = IN HOA.
Datum 3. 4. 2024 je… | Ngày 3. 4. 2024 là… | 3. dubna 2024 | 4. března 2024; 3. září 2024 | ngày.tháng.năm.
„Platnost do 12. 5. 2030“ znamená… | Câu này nghĩa là… | có hiệu lực đến 12/5/2030 | cấp ngày 12/5/2030; hết hạn 2020 | platnost = hiệu lực.
Rodinný stav – žena, má manžela: ___ | Tình trạng hôn nhân – nữ có chồng: ___ | vdaná | ženatý; svobodná | vdaná.
Rodinný stav – muž, manželka zemřela: ___ | Nam, vợ đã mất: ___ | vdovec | vdova; rozvedený | vdovec = góa vợ.
Povolání: ___ (pracuji v kadeřnictví) | Nghề nghiệp: ___ (làm ở tiệm tóc) | kadeřník | prodavač; řidič | kadeřník = thợ tóc.
Kam napíšete „Rybní 12“? | „Rybní 12“ ghi vào ô nào? | Ulice a číslo | Obec; Podpis | ulice = phố.
„Žádost o …“ je… | „Žádost o …“ là… | đơn xin … | hóa đơn …; vé … | žádost = đơn xin.
„Číslo popisné“ je… | „Číslo popisné“ là… | số nhà | số điện thoại; số hộ chiếu | č. p. = số nhà.
„Doručovací adresa“ je… | „Doručovací adresa“ là… | địa chỉ nhận thư | địa chỉ quê; địa chỉ công ty mẹ | doručovat = giao, gửi tới.
# hard
Úřednice: „Máte s sebou pas?“ – ___ | Nhân viên: „Có mang hộ chiếu không?“ – ___ | Ano, tady je. | Ano, jsem z Vietnamu.; Ne, bydlím tady. | Trả lời đúng ý.
„Nehodící se škrtněte“ znamená… | Câu này nghĩa là… | gạch bỏ cái không phù hợp | điền tất cả; ký vào đây | škrtnout = gạch.
„Kontaktní osoba“ je… | „Kontaktní osoba“ là… | người liên hệ | người ký; nhân viên cơ quan | kontakt = liên hệ.
„Datum a místo vydání“ (v pasu) znamená… | „Datum a místo vydání“ là… | ngày và nơi cấp | ngày và nơi sinh; ngày hết hạn | vydání = cấp.
„Ověřený podpis“ je… | „Ověřený podpis“ là… | chữ ký có công chứng | chữ ký điện tử; chữ ký giả | ověřit = công chứng, xác minh.
„Přílohy“ k žádosti jsou… | „Přílohy“ của đơn là… | giấy tờ đính kèm | lệ phí; chữ ký | příloha = phụ lục, đính kèm.
# listen
Vyplňte prosím jméno, příjmení a datum narození hůlkovým písmem. | Jak má psát? | Phải viết thế nào? | hůlkovým písmem | tužkou; anglicky | IN HOA. | Xin điền tên, họ và ngày sinh bằng chữ in hoa.
Podepište se tady dole a napište dnešní datum. | Kde se má podepsat? | Ký ở đâu? | dole | nahoře; na druhé straně | dole = phía dưới. | Ký tên ở phía dưới và ghi ngày hôm nay.
Vaše povolení k pobytu platí do konce září. | Do kdy platí povolení? | Thẻ cư trú hạn đến khi nào? | do konce září | do začátku září; do konce srpna | konec září = cuối tháng 9. | Giấy phép cư trú của anh có hiệu lực đến cuối tháng Chín.
Potřebuji kopii pasu a fotografii. | Co potřebuje úřednice? | Nhân viên cần gì? | kopii pasu a fotku | jen pas; rodný list | kopie pasu + ảnh. | Tôi cần bản sao hộ chiếu và ảnh.
Bydlím na adrese Masarykova dvacet osm, Brno, PSČ šest nula dva nula nula. | Jaké je PSČ? | Mã bưu chính là? | 602 00 | 620 00; 602 80 | šest nula dva nula nula. | Tôi sống ở địa chỉ Masarykova 28, Brno, mã bưu điện 602 00.
`)

export const A1 = [hello, sounds, numbers, family, time, shop, home, city, verbs, forms]
