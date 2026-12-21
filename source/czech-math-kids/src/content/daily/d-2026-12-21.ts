import { parseItems } from '../more/parse'

export default {
  'g1-shapes': parseItems(`
# easy
Jaký tvar má obvykle volant v autě? | Vô lăng ô tô thường có hình gì? | kruh | čtverec; trojúhelník | Vô lăng tròn, không có góc → hình tròn.
Jaký tvar má bankovka? | Tờ tiền giấy có hình gì? | obdélník | kruh; trojúhelník | Tờ tiền có 4 góc, 2 cạnh dài và 2 cạnh ngắn → hình chữ nhật.
# medium
Kolik stran má dohromady pět trojúhelníků? | Năm hình tam giác có tất cả mấy cạnh? | 15 | 12; 20 | 3 + 3 + 3 + 3 + 3 = 15.
# hard
David má 15 dřívek. Postaví tři čtverce, každý zvlášť, a na každou stranu dá jedno dřívko. Kolik dřívek mu zbude? | David có 15 que. Bạn xếp ba hình vuông tách rời, mỗi cạnh một que. Còn thừa mấy que? | 3 | 5; 7 | 3 hình vuông cần 4 + 4 + 4 = 12 que, 15 − 12 = 3.
`),
  'p1-school': parseItems(`
# easy
Kde si ve třídě umyjeme ruce? | Ở lớp ta rửa tay ở đâu? | u umyvadla | u tabule; v aktovce | Rửa tay ở bồn rửa (umyvadlo).
# medium
Co řekneme, když nám spolužák půjčí gumu? | Bạn cho mượn cục tẩy thì ta nói gì? | děkuji | dobrou noc; na shledanou | Được giúp đỡ thì nói cảm ơn – děkuji.
# hard
Děti mají dnes čtyři vyučovací hodiny a mezi každými dvěma hodinami je jedna přestávka. Kolik je to přestávek? | Hôm nay có bốn tiết học, giữa hai tiết liền nhau có một giờ ra chơi. Có mấy giờ ra chơi? | 3 | 4; 5 | Tiết 1 – nghỉ – tiết 2 – nghỉ – tiết 3 – nghỉ – tiết 4 → 3 lần nghỉ.
`),
  'p1-seasons': parseItems(`
# easy
Co si oblékneme, když jdeme v zimě sáňkovat? | Mùa đông đi trượt xe trượt tuyết ta mặc gì? | teplou bundu | plavky; kraťasy | Trời lạnh nên mặc áo khoác ấm.
# medium
Jak se chráníme v létě před silným sluncem? | Mùa hè ta tránh nắng gắt bằng cách nào? | nosíme klobouk a jsme ve stínu | nosíme šálu a rukavice; celé poledne ležíme na slunci | Nắng gắt có hại cho da → đội mũ và ở chỗ râm.
# hard
Doplň, co chybí: léto, podzim, ?, jaro. | Điền mùa còn thiếu: hè, thu, ?, xuân. | zima | léto; podzim | Thứ tự các mùa: jaro, léto, podzim, zima rồi lại jaro.
`),
  'cz2-vety': parseItems(`
# easy
Jaká je to věta? „Kdo má nový batoh?“ | Đây là kiểu câu gì? „Ai có ba lô mới?“ | tázací | oznamovací; rozkazovací | Câu hỏi, cuối câu có dấu ?.
Jaká je to věta? „Vlak přijel včas.“ | Đây là kiểu câu gì? „Tàu đến đúng giờ.“ | oznamovací | tázací; přací | Câu kể, cuối câu có dấu chấm.
# medium
Jaké znaménko patří na konec? „Lenko, počkej na mě ☐“ | Cuối câu đặt dấu gì? „Lenka, đợi tớ với ☐“ | ! | ?; , | Câu mệnh lệnh kết thúc bằng dấu !.
# hard
Změň větu „Eva jde spát.“ na tázací. | Đổi câu „Eva đi ngủ.“ thành câu hỏi. | Jde Eva spát? | Evo, jdi spát!; Kéž by Eva šla spát! | Câu hỏi đưa động từ lên đầu và kết thúc bằng dấu ?.
`),
  'cz2-names': parseItems(`
# easy
Které slovo je příjmení? | Từ nào là họ của người? | Novák | soused; učitel | Novák là họ → tên riêng, viết hoa.
# medium
Kolik vlastních jmen je ve větě „Pes Rek a kočka Líza spí.“? | Trong câu „Chó Rek và mèo Líza đang ngủ.“ có mấy tên riêng? | 2 | 1; 4 | Tên riêng: Rek, Líza. (Pes viết hoa vì đứng đầu câu.)
# hard
Kolik slov musíme napsat s velkým písmenem? „teta alena jela z plzně do ostravy.“ | Phải viết hoa mấy từ? „cô alena đi từ plzeň đến ostrava.“ | 4 | 3; 2 | Teta (đầu câu), Alena, Plzně, Ostravy → 4 từ.
`),
  'cz2-yi': parseItems(`
# easy
Doplň: c_tit | Điền i hay y: c_tit (cảm thấy) | í | ý; y | Sau phụ âm mềm C viết í → cítit.
# medium
Doplň: Eva dala mamince k_tku. | Điền: Eva tặng mẹ bông hoa (k_tku). | y | i; í | Sau phụ âm cứng K viết y → kytku.
# hard
Které slovo je napsané s chybou: jídlo, hřyb, kyselý? | Từ nào viết sai: jídlo, hřyb, kyselý? | hřyb | jídlo; kyselý | Sau phụ âm mềm Ř phải viết i → hřib (nấm thông).
`),
  'cz3-druhy': parseItems(`
# easy
Jaký slovní druh je „autobus“? | „autobus“ (xe buýt) là từ loại gì? | podstatné jméno | sloveso; přídavné jméno | Chỉ đồ vật, trả lời câu hỏi co? → danh từ.
Jaký slovní druh je „kouká“? | „kouká“ (nhìn) là từ loại gì? | sloveso | podstatné jméno; přídavné jméno | Chỉ hoạt động (co dělá?) → động từ.
# medium
Které slovo ve větě „Chytrá liška utekla z pasti.“ je přídavné jméno? | Trong câu „Con cáo khôn thoát khỏi bẫy.“ từ nào là tính từ? | Chytrá | liška; utekla | Jaká liška? Chytrá → tính từ.
# hard
Kolik podstatných jmen je ve větě „Tatínek dal bratrovi k narozeninám kolo.“? | Trong câu „Bố tặng em trai xe đạp nhân dịp sinh nhật.“ có mấy danh từ? | 4 | 3; 5 | Danh từ: tatínek, bratrovi, narozeninám, kolo → 4.
`),
  'cz3-vyjm-b': parseItems(`
# easy
Doplň: dob_t (hrad) | Điền: dob_t (chiếm lâu đài) | ý | í; i | dobýt cùng họ với být → ý.
# medium
Doplň: Nová b_tovka má čtyři patra. | Điền: Tòa chung cư (b_tovka) mới có bốn tầng. | y | i; í | bytovka cùng họ với byt → y.
# hard
Které slovo NENÍ příbuzné se slovem „bydlit“: obydlí, bydliště, bidlo? | Từ nào KHÔNG cùng họ với „bydlit“ (sinh sống)? | bidlo | obydlí; bydliště | bidlo là cái sào dài → viết i.
`),
  'cz3-vyjm-lz': parseItems(`
# easy
Doplň: l_žovat | Điền: l_žovat (trượt tuyết) | y | i; í | lyžovat cùng họ với lyže → y.
# medium
Doplň: Kluk měl na hlavě teplou čep_ci. | Điền: Cậu bé đội mũ ấm (čep_ci). | i | y; ý | čepice không phải từ liệt kê sau P → i.
# hard
Které slovo NENÍ příbuzné se slovem „slyšet“: neslyšící, nedoslýchavý, slíva? | Từ nào KHÔNG cùng họ với „slyšet“ (nghe)? | slíva | neslyšící; nedoslýchavý | slíva là quả mận → viết í.
`),
  'v4-neighbors': parseItems(`
# easy
Ve kterém sousedním státě leží město Hamburk? | Thành phố Hamburg (Hamburk) nằm ở nước láng giềng nào? | v Německu | v Polsku; v Rakousku | Hamburg là thành phố cảng lớn ở miền bắc nước Đức.
Ve kterém sousedním státě leží město Žilina? | Thành phố Žilina nằm ở nước láng giềng nào? | na Slovensku | v Polsku; v Německu | Žilina là thành phố ở tây bắc Slovakia.
# medium
Který z těchto sousedů nemá mořské pobřeží: Polsko, Německo, nebo Rakousko? | Nước láng giềng nào không có bờ biển: Ba Lan, Đức hay Áo? | Rakousko | Polsko; Německo | Áo nằm trong đất liền. Ba Lan và Đức giáp biển Baltic.
# hard
Na které řece leží Drážďany? | Thành phố Dresden (Drážďany) nằm bên sông nào? | na Labi | na Dunaji; na Odře | Sông Labe chảy từ Séc sang Đức, qua Dresden.
`),
  'v4-state': parseItems(`
# easy
Jakou barvu má horní pruh české vlajky? | Sọc trên của quốc kỳ Séc màu gì? | bílou | červenou; modrou | Sọc trên trắng, sọc dưới đỏ, tam giác xanh ở bên cán cờ.
# medium
Kdo zastupuje Českou republiku v cizím státě? | Ai đại diện cho Cộng hòa Séc ở nước ngoài? | velvyslanec | hejtman; starosta | Đại sứ (velvyslanec) làm việc ở đại sứ quán.
# hard
Jak velká část Senátu se volí každé dva roky? | Cứ hai năm bầu lại bao nhiêu phần Thượng viện? | třetina | polovina; celý Senát | Nhiệm kỳ 6 năm, cứ 2 năm bầu lại 1/3 → 27 trong 81 thượng nghị sĩ.
`),
  'cz4-slovesa': parseItems(`
# easy
Urči osobu a číslo: „plaveš“ | Xác định ngôi và số: „plaveš“ | 2. osoba, číslo jednotné | 1. osoba, číslo jednotné; 3. osoba, číslo množné | ty plaveš – ngôi 2 số ít.
# medium
Které sloveso je v přítomném čase: běžel, běží, poběží? | Động từ nào ở thì hiện tại: běžel, běží, poběží? | běží | běžel; poběží | běží = đang chạy. běžel – quá khứ, poběží – tương lai.
# hard
Urči osobu, číslo a čas: „zpívali jsme“ | Xác định ngôi, số và thì: „zpívali jsme“ | 1. osoba, číslo množné, čas minulý | 3. osoba, číslo množné, čas minulý; 1. osoba, číslo množné, čas přítomný | my jsme zpívali – ngôi 1 số nhiều, thì quá khứ.
`),
  'cz5-rec': parseItems(`
# easy
Která část je uvozovací věta? Petr řekl: „Mám hlad.“ | Phần nào là câu dẫn? Petr nói: „Tôi đói.“ | Petr řekl | Mám hlad; celý zápis | Câu dẫn cho biết ai nói. Lời nói trực tiếp nằm trong ngoặc kép.
Která část je přímá řeč? Eva zavolala: „Počkej na mě!“ | Phần nào là lời nói trực tiếp? Eva gọi: „Đợi tớ với!“ | Počkej na mě! | Eva zavolala; celý zápis | Lời nói trực tiếp nằm trong ngoặc kép.
Které znaménko píšeme za uvozovací větou, když stojí před přímou řečí? | Câu dẫn đứng trước lời nói trực tiếp thì sau nó đặt dấu gì? | dvojtečku | čárku; středník | Ví dụ: Máma řekla: „Pojď sem.“ → dấu hai chấm.
Které znaménko chybí? Babička řekla ☐ „Oběd je hotový.“ | Thiếu dấu gì? Bà nói ☐ „Bữa trưa xong rồi.“ | dvojtečka | čárka; tečka | Câu dẫn đứng trước → dấu hai chấm.
Kam píšeme v češtině první uvozovky? | Trong tiếng Séc dấu ngoặc kép mở viết ở đâu? | dolů | nahoru; doprostřed řádku | Ngoặc kép kiểu Séc: mở ở dưới, đóng ở trên „ “.
Které znaménko chybí? Pavel zašeptal ☐ „Buď potichu.“ | Thiếu dấu gì? Pavel thì thầm ☐ „Im lặng nào.“ | dvojtečka | čárka; tečka | Câu dẫn đứng trước → dấu hai chấm.
Která část je uvozovací věta? „Kdy přijdeš?“ zeptala se Lenka. | Phần nào là câu dẫn? „Khi nào bạn đến?“ Lenka hỏi. | zeptala se Lenka | Kdy přijdeš?; celý zápis | Câu dẫn cho biết ai hỏi, nằm ngoài ngoặc kép.
# medium
Které znaménko chybí? „Dort je výborný ☐“ pochválila teta. | Thiếu dấu gì? „Bánh ngon tuyệt ☐“ cô khen. | čárka | tečka; dvojtečka | Lời kể đứng trước câu dẫn kết thúc bằng dấu phẩy trong ngoặc.
Které znaménko chybí? Prodavačka se zeptala: „Co si přejete ☐“ | Thiếu dấu gì? Cô bán hàng hỏi: „Quý khách cần gì ☐“ | otazník | tečka; čárka | Lời nói là câu hỏi → dấu hỏi trong ngoặc kép.
Které znaménko chybí? „Půjdeme domů ☐“ řekla maminka. | Thiếu dấu gì? „Chúng ta về nhà ☐“ mẹ nói. | čárka | tečka; dvojtečka | Lời kể đứng trước câu dẫn: thay dấu chấm bằng dấu phẩy.
Které znaménko chybí? „Venku prší ☐“ oznámil Tomáš. | Thiếu dấu gì? „Ngoài trời đang mưa ☐“ Tomáš báo. | čárka | tečka; dvojtečka | Lời kể đứng trước câu dẫn kết thúc bằng dấu phẩy trong ngoặc.
Které znaménko chybí? Trenér se zeptal: „Jste připraveni ☐“ | Thiếu dấu gì? Huấn luyện viên hỏi: „Các em sẵn sàng chưa ☐“ | otazník | tečka; čárka | Lời nói là câu hỏi → dấu hỏi trong ngoặc kép.
Které znaménko chybí? Děda řekl: „Půjdeme na houby ☐“ | Thiếu dấu gì? Ông nói: „Chúng ta sẽ đi hái nấm ☐“ | tečka | čárka; dvojtečka | Lời kể đứng cuối cả câu → dấu chấm trong ngoặc kép.
Které písmeno chybí? „Už jdu,“ ☐ekla Jana. | Thiếu chữ nào? „Tớ đến ngay,“ Jana nói (☐ekla). | malé ř | velké Ř; malé r | Câu dẫn đứng sau lời nói bắt đầu bằng chữ thường.
Jakým písmenem začíná první slovo přímé řeči? | Từ đầu tiên của lời nói trực tiếp bắt đầu bằng chữ gì? | velkým | malým; vždy tiskacím | Lời nói trực tiếp bắt đầu bằng chữ hoa.
# hard
Které znaménko chybí? „Proč se směješ ☐“ divil se Ondra. | Thiếu dấu gì? „Sao cậu cười ☐“ Ondra ngạc nhiên. | otazník | čárka; tečka | Câu hỏi giữ nguyên dấu ?, không đổi thành dấu phẩy.
Převeď na přímou řeč: Iva řekla, že jde domů. | Chuyển sang lời nói trực tiếp: Iva nói rằng bạn ấy đi về nhà. | Iva řekla: „Jdu domů.“ | Iva řekla: „Že jdu domů.“; Iva řekla, „Jdu domů.“ | Bỏ „že“, đổi jde → jdu, thêm dấu hai chấm và ngoặc kép.
Které znaménko chybí? „Kde jsi byl ☐“ zeptal se táta. | Thiếu dấu gì? „Con đã ở đâu ☐“ bố hỏi. | otazník | čárka; tečka | Câu hỏi giữ nguyên dấu ? dù sau đó có câu dẫn.
Který zápis je správný, když je uvozovací věta první? | Cách viết nào đúng khi câu dẫn đứng trước? | Adam slíbil: „Zítra přijdu.“ | Adam slíbil, „Zítra přijdu.“; Adam slíbil: „zítra přijdu.“ | Câu dẫn + dấu hai chấm, lời nói bắt đầu bằng chữ hoa.
Který zápis je správný, když je uvozovací věta druhá? | Cách viết nào đúng khi câu dẫn đứng sau? | „Pomoc!“ křičela Lucie. | „Pomoc!,“ křičela Lucie.; „Pomoc!“ Křičela Lucie. | Sau dấu ! không thêm dấu phẩy, câu dẫn viết thường.
Převeď na přímou řeč: Marek řekl, že má žízeň. | Chuyển sang lời nói trực tiếp: Marek nói rằng cậu ấy khát. | Marek řekl: „Mám žízeň.“ | Marek řekl: „Že mám žízeň.“; Marek řekl, „Mám žízeň.“ | Bỏ „že“, đổi má → mám, thêm dấu hai chấm và ngoặc kép.
Převeď na přímou řeč: Klára se zeptala, kolik je hodin. | Chuyển sang lời nói trực tiếp: Klára hỏi mấy giờ rồi. | Klára se zeptala: „Kolik je hodin?“ | Klára se zeptala: „Kolik je hodin.“; Klára se zeptala, „kolik je hodin?“ | Dấu hai chấm, chữ hoa và dấu hỏi trong ngoặc kép.
`),
  'cz6-pravopis': parseItems(`
# easy
Doplň ú, nebo ů: k_ň | Điền ú hay ů: k_ň (con ngựa) | ů | ú; u | Giữa từ thuần Séc viết ů → kůň.
Doplň ú, nebo ů: _terý | Điền ú hay ů: _terý (thứ Ba) | ú | ů; u | Đầu từ viết ú → úterý.
Doplň mě, nebo mně: _sto | Điền mě hay mně: _sto (thành phố) | mě | mně; mňe | město viết mě.
# medium
Doplň: Lyžař _klouzl z kopce dolů. | Điền s, z hay vz: Người trượt tuyết trượt từ đồi xuống. | s | z; vz | Tiền tố s- chỉ hướng từ trên xuống → sklouzl.
Doplň: Voda v rybníku _mrzla. | Điền s, z hay vz: Nước trong ao đóng băng. | z | s; vz | Tiền tố z- chỉ sự thay đổi trạng thái → zmrzla.
Doplň mě, nebo mně: Zapo_l jsem si klíče. | Điền mě hay mně: Tôi quên chìa khóa (zapo_l). | mně | mě; mňe | zapomněl vì có zapomenout (m + n) → mně.
Doplň ú, nebo ů: troj_helník | Điền ú hay ů: troj_helník (tam giác) | ú | ů; u | Từ ghép troj + úhelník: ú đứng đầu phần thứ hai → trojúhelník.
# hard
Doplň mě, nebo mně: Upří_ se omluvil. | Điền mě hay mně: Anh ấy thành thật (upří_) xin lỗi. | mně | mě; mňe | upřímně từ upřímný (m + n) → mně.
Doplň: Vědci _koumali novou planetu. | Điền s, z hay vz: Các nhà khoa học nghiên cứu hành tinh mới. | z | s; vz | zkoumat luôn viết z.
Doplň mě, nebo mně: Beze _ nikam nepojedou. | Điền mě hay mně: Không có tôi họ sẽ không đi đâu cả. | mě | mně; mňe | beze koho? čeho? → cách 2 của „já“ là mě.
`),
  'de7-sein': parseItems(`
# easy
Das ___ mein Bruder. | Điền sein: Đây là anh trai tôi. | ist | bin; sind | das ist = đây là.
Wir ___ ein großes Haus. | Điền haben: Chúng tôi có một ngôi nhà lớn. | haben | hat; habt | wir haben.
Du ___ ein neues Fahrrad. | Điền haben: Bạn có xe đạp mới. | hast | habe; hat | du hast.
# medium
___ ihr müde? | Điền sein: Các bạn có mệt không? | Seid | Sind; Bist | ihr seid → câu hỏi: Seid ihr …?
Meine Eltern ___ aus Prag. | Điền sein: Bố mẹ tôi đến từ Praha. | sind | ist; seid | Meine Eltern = sie (số nhiều) → sind.
Ihr ___ heute Deutsch. | Điền haben: Hôm nay các bạn có tiết tiếng Đức. | habt | haben; hat | ihr habt.
Lukas ___ Hunger. | Điền: Lukas đói. | hat | ist; habe | Tiếng Đức nói „có cơn đói“: Hunger haben → er hat Hunger.
# hard
Frau Nováková, ___ Sie ein Auto? | Điền haben: Thưa bà Nováková, bà có ô tô không? | haben | hat; hast | Sie (lịch sự) → haben.
Thomas und ich ___ Freunde. | Điền sein: Thomas và tôi là bạn. | sind | ist; seid | Thomas und ich = wir → sind.
Welcher Satz ist richtig? (Je mu třináct let.) | Câu nào đúng? (Cậu ấy 13 tuổi.) | Er ist dreizehn Jahre alt. | Er hat dreizehn Jahre alt.; Er ist dreizehn Jahre alte. | Nói tuổi dùng sein: Er ist … Jahre alt.
`),
  'o8-stat': parseItems(`
# easy
Kolik komor má Parlament České republiky? | Nghị viện Séc có mấy viện? | dvě | jednu; tři | Hạ viện (Poslanecká sněmovna) và Thượng viện (Senát).
Moc výkonnou má především… | Quyền hành pháp chủ yếu thuộc về… | vláda | Parlament; soudy | Nghị viện – lập pháp, chính phủ – hành pháp, tòa án – tư pháp.
Hlavou státu je v České republice… | Nguyên thủ quốc gia của Séc là… | prezident | předseda vlády; předseda Senátu | Tổng thống là nguyên thủ, thủ tướng đứng đầu chính phủ.
# medium
Volební období senátora trvá… | Nhiệm kỳ của thượng nghị sĩ là… | 6 let | 4 roky; 5 let | Thượng nghị sĩ 6 năm, hạ nghị sĩ 4 năm, tổng thống 5 năm.
Poslancem může být zvolen občan od… | Công dân có thể được bầu làm hạ nghị sĩ từ… | 21 let | 18 let; 40 let | 18 tuổi được đi bầu, 21 tuổi được ứng cử Hạ viện, 40 tuổi – Thượng viện và tổng thống.
Proč je státní moc rozdělena na tři složky? | Vì sao quyền lực nhà nước chia làm ba nhánh? | aby se složky navzájem kontrolovaly | aby bylo více úřadů; aby prezident rozhodoval sám | Phân quyền để không ai nắm hết quyền lực.
Který soud chrání dodržování Ústavy? | Tòa án nào bảo vệ việc tuân thủ Hiến pháp? | Ústavní soud | okresní soud; krajský soud | Tòa án Hiến pháp có trụ sở ở Brno.
# hard
Kolik poslanců musí nejméně hlasovat pro ústavní zákon, aby ho Sněmovna schválila? | Cần ít nhất bao nhiêu hạ nghị sĩ bỏ phiếu thuận để Hạ viện thông qua luật hiến pháp? | 120 | 101; 150 | Cần 3/5 tổng số hạ nghị sĩ: 3/5 của 200 = 120.
Kolik poslanců musí nejméně hlasovat pro vyslovení nedůvěry vládě, aby vláda padla? | Cần ít nhất bao nhiêu hạ nghị sĩ bỏ phiếu bất tín nhiệm để chính phủ đổ? | 101 | 81; 120 | Cần quá nửa tổng số hạ nghị sĩ: hơn 100 trong 200 → 101.
Kolikrát za sebou může být tentýž člověk zvolen prezidentem? | Một người có thể được bầu làm tổng thống liên tiếp mấy lần? | nejvýše dvakrát | jen jednou; bez omezení | Hiến pháp: không ai được bầu quá hai lần liên tiếp.
`),
  'f9-jadro': parseItems(`
# easy
Kladný náboj v jádře atomu mají… | Trong hạt nhân, hạt mang điện dương là… | protony | neutrony; elektrony | Proton dương, neutron trung hòa, electron âm (ở lớp vỏ).
Obal atomu tvoří… | Lớp vỏ nguyên tử gồm các… | elektrony | protony; neutrony | Electron chuyển động quanh hạt nhân.
V České republice jsou dvě jaderné elektrárny: Temelín a… | Séc có hai nhà máy điện hạt nhân: Temelín và… | Dukovany | Dětmarovice; Orlík | Dětmarovice là nhiệt điện, Orlík là thủy điện.
# medium
Protonové číslo udává počet… | Số proton (protonové číslo) cho biết số… | protonů v jádře | neutronů v jádře; všech částic v jádře | Tổng proton + neutron là số nucleon (nukleonové číslo).
Atom uhlíku má protonové číslo 6 a nukleonové číslo 14. Kolik má neutronů? | Nguyên tử carbon có số proton 6 và số nucleon 14. Có mấy neutron? | 8 | 6; 20 | Neutron = 14 − 6 = 8.
Záření alfa tvoří… | Tia alpha gồm các… | jádra helia | elektrony; elektromagnetické vlny | Alpha = hạt nhân heli, beta (β⁻) = electron, gamma = sóng điện từ.
Které záření zastaví už list papíru? | Tia nào bị chặn chỉ bằng một tờ giấy? | alfa | beta; gama | Tia alpha đâm xuyên yếu nhất, gamma mạnh nhất.
# hard
Poločas rozpadu látky je 8 dní. Jaká část původních jader zbude po 24 dnech? | Chu kỳ bán rã là 8 ngày. Sau 24 ngày còn lại bao nhiêu phần số hạt nhân ban đầu? | osmina | třetina; čtvrtina | 24 : 8 = 3 chu kỳ → 1/2 · 1/2 · 1/2 = 1/8.
Energie ve Slunci vzniká… | Năng lượng trong Mặt Trời sinh ra do… | slučováním jader vodíku | štěpením jader uranu; hořením uhlíku | Phản ứng nhiệt hạch: hạt nhân hydro kết hợp thành heli.
Izotopy téhož prvku se liší počtem… | Các đồng vị của cùng một nguyên tố khác nhau ở số… | neutronů | protonů; elektronů v neutrálním atomu | Cùng số proton nhưng khác số neutron.
`),
  'ex8-math': parseItems(`
# easy
V knihovně je 5 polic po 36 knihách. Žáci si vypůjčili 47 knih. Kolik knih zůstalo v policích? | Thư viện có 5 giá sách, mỗi giá 36 cuốn. Học sinh mượn 47 cuốn. Còn lại bao nhiêu cuốn trên giá? | 133 | 143; 227 | 5 · 36 = 180, 180 − 47 = 133.
# medium
Z kohoutku nakape za 5 minut 20 ml vody. Kolik mililitrů vody nakape za 1 hodinu a 15 minut? | Vòi nước rỉ 20 ml trong 5 phút. Sau 1 giờ 15 phút rỉ bao nhiêu ml? | 300 ml | 240 ml; 375 ml | 1 h 15 min = 75 phút, 75 : 5 = 15, 15 · 20 = 300 ml.
# hard
Konvice a 2 stejné hrnky váží dohromady 1 400 g. Stejná konvice a 4 takové hrnky váží 2 000 g. Kolik gramů váží konvice? | Một ấm và 2 cốc giống nhau nặng 1 400 g. Cũng ấm đó và 4 cốc như thế nặng 2 000 g. Ấm nặng bao nhiêu gam? | 800 g | 300 g; 600 g | 2 cốc = 2 000 − 1 400 = 600 g, ấm = 1 400 − 600 = 800 g.
`),
  'ex6-math': parseItems(`
# easy
Škola má 320 žáků a 45 % z nich chodí na sportovní kroužek. Kolik žáků to je? | Trường có 320 học sinh, 45 % tham gia câu lạc bộ thể thao. Đó là bao nhiêu học sinh? | 144 | 128; 176 | 45 % của 320 = 0,45 · 320 = 144.
# medium
Auto jelo 1,5 hodiny rychlostí 80 km/h a potom 30 minut rychlostí 60 km/h. Kolik kilometrů ujelo celkem? | Ô tô chạy 1,5 giờ với vận tốc 80 km/h, rồi 30 phút với 60 km/h. Tổng cộng đi bao nhiêu km? | 150 km | 140 km; 180 km | 1,5 · 80 = 120 km, 0,5 · 60 = 30 km, tổng 150 km.
Trojúhelník ABC má vnitřní úhly α = 48° a β = 67°. Jak velký je vnější úhel při vrcholu C? | Tam giác ABC có góc trong α = 48° và β = 67°. Góc ngoài tại đỉnh C bằng bao nhiêu? | 115° | 65°; 132° | γ = 180° − 48° − 67° = 65°, góc ngoài = 180° − 65° = 115° (= α + β).
# hard
Cenu notebooku snížili o 20 %. Zákazník s kartou dostal ještě slevu 5 % z nové ceny a zaplatil 15 200 Kč. Kolik stál notebook původně? | Máy tính xách tay giảm 20 %. Khách có thẻ được giảm thêm 5 % từ giá mới và trả 15 200 Kč. Giá ban đầu là bao nhiêu? | 20 000 Kč | 19 000 Kč; 16 000 Kč | 15 200 : 0,95 = 16 000, 16 000 : 0,8 = 20 000 Kč.
`),
  'ex4-math': parseItems(`
# easy
Řešte rovnici: 8x − 6 = 5x + 12 | Giải phương trình: 8x − 6 = 5x + 12 | x = 6 | x = 2; x = 18 | 8x − 5x = 12 + 6 → 3x = 18 → x = 6.
# medium
V sáčku je 5 červených, 3 modré a 2 bílé kuličky. Vytáhneme náhodně jednu. Jaká je pravděpodobnost, že NEBUDE modrá? | Trong túi có 5 bi đỏ, 3 bi xanh và 2 bi trắng. Rút ngẫu nhiên một viên. Xác suất viên đó KHÔNG phải màu xanh là bao nhiêu? | 7/10 | 3/10; 1/2 | Có 10 viên, không xanh: 5 + 2 = 7 → 7/10.
# hard
Rovnoramenný trojúhelník má základnu 16 cm a ramena dlouhá 17 cm. Jaký je jeho obsah? | Tam giác cân có đáy 16 cm và cạnh bên 17 cm. Diện tích là bao nhiêu? | 120 cm² | 136 cm²; 240 cm² | Chiều cao v = √(17² − 8²) = √225 = 15 cm, S = 16 · 15 : 2 = 120 cm².
`),
}
