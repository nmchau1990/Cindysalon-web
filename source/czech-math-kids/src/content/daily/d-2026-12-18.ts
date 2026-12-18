import { parseItems } from '../more/parse'

export default {
  'g1-shapes': parseItems(`
# easy
Jaký tvar má obvykle obrazovka televize? | Màn hình tivi thường có hình gì? | obdélník | kruh; trojúhelník | Màn hình có 4 góc, 2 cạnh dài và 2 cạnh ngắn → hình chữ nhật.
Jaký tvar má obvykle ručník? | Chiếc khăn tắm thường có hình gì? | obdélník | kruh; trojúhelník | Khăn tắm có 2 cạnh dài, 2 cạnh ngắn → hình chữ nhật.
# medium
Obdélník rozstřihneme napůl a vzniknou dva stejné čtverce. Kolik rohů mají oba čtverce dohromady? | Cắt đôi một hình chữ nhật được hai hình vuông bằng nhau. Hai hình vuông có tất cả mấy góc? | 8 | 4; 6 | Mỗi hình vuông có 4 góc: 4 + 4 = 8.
# hard
Lucka nakreslila 2 trojúhelníky. Kolik rohů ještě musí nakreslit, aby jich bylo celkem 10? | Lucka vẽ 2 hình tam giác. Bạn cần vẽ thêm mấy góc nữa để có tất cả 10 góc? | 4 | 3; 6 | 2 tam giác có 3 + 3 = 6 góc, 10 − 6 = 4.
`),
  'p1-family': parseItems(`
# easy
Čím zametáme podlahu? | Ta quét nhà bằng gì? | koštětem | vidličkou; hřebenem | Chổi (koště) dùng để quét nhà.
# medium
Doma se rozbila sklenice. Co uděláš? | Ở nhà một chiếc cốc thủy tinh bị vỡ. Con làm gì? | zavolám dospělého a střepy neberu do ruky | střepy rychle seberu holýma rukama; střepy schovám pod koberec | Mảnh vỡ rất sắc → gọi người lớn, không cầm bằng tay không.
# hard
V rodině je maminka, tatínek, dvě děti a babička. Kolik lidí je v rodině? | Gia đình có mẹ, bố, hai con và bà. Gia đình có mấy người? | 5 | 4; 6 | 1 + 1 + 2 + 1 = 5 người.
`),
  'p1-school': parseItems(`
# easy
Co si vezmeme na hodinu výtvarné výchovy? | Giờ mỹ thuật ta mang theo gì? | vodovky a štětec | fotbalový míč; plavky | Giờ mỹ thuật vẽ tranh → màu nước và bút lông.
# medium
Kolik dní v týdnu chodíme obvykle do školy? | Một tuần ta thường đi học mấy ngày? | 5 | 7; 2 | Từ thứ Hai đến thứ Sáu là 5 ngày, thứ Bảy và Chủ nhật nghỉ.
# hard
Vyučování začíná v 8 hodin a první hodina trvá 45 minut. V kolik skončí první hodina? | Giờ học bắt đầu lúc 8 giờ, tiết đầu dài 45 phút. Tiết đầu kết thúc lúc mấy giờ? | v 8:45 | v 9:00; v 8:30 | 8 giờ + 45 phút = 8 giờ 45.
`),
  'cz2-yi': parseItems(`
# easy
Doplň: ř_jen | Điền í hay ý: ř_jen (tháng Mười) | í | ý; y | Sau phụ âm mềm Ř viết i/í → říjen.
Doplň: d_m (z komína) | Điền í hay ý: d_m (khói từ ống khói) | ý | í; i | Sau phụ âm cứng D viết y/ý → dým.
# medium
Doplň: Na poli rostlo vysoké ž_to. | Điền i hay y: Trên cánh đồng lúa mạch đen (ž_to) mọc cao. | i | y; ý | Sau phụ âm mềm Ž viết i → žito.
# hard
Doplň: Ve sklepě stály dva velké sud_. | Điền i hay y: Trong hầm có hai cái thùng gỗ to (sud_). | y | i; í | sud kết thúc bằng phụ âm cứng D → số nhiều sudy.
`),
  'cz2-vety': parseItems(`
# easy
Jaká je to věta? „Kde máš boty?“ | Đây là loại câu gì? „Giày của con đâu?“ | tázací | oznamovací; rozkazovací | Câu hỏi, cuối câu có dấu ? → câu nghi vấn (tázací).
# medium
Jaké znaménko patří na konec? „Kéž by táta brzy přijel ☐“ | Cuối câu đặt dấu gì? „Ước gì bố sớm về ☐“ | ! | ?; . | Câu bày tỏ mong ước (přací) kết thúc bằng dấu !.
# hard
Která věta vyjadřuje přání? | Câu nào bày tỏ mong ước? | Ať se ti zítra vydaří test! | Zítra píšeme test.; Napiš zítra ten test! | „Ať se ti vydaří…“ là lời chúc, mong ước → câu přací.
`),
  'g2-units': parseItems(`
# easy
Jedna láhev má 1 litr. Kolik litrů je v 6 takových lahvích? | Một chai chứa 1 lít. 6 chai như vậy chứa bao nhiêu lít? | 6 l | 7 l; 5 l | 6 · 1 l = 6 l.
# medium
Stuha měří 1 m. Maminka z ní odstřihne 35 cm. Kolik centimetrů stuhy zbude? | Dải ruy băng dài 1 m. Mẹ cắt đi 35 cm. Còn lại bao nhiêu cm? | 65 cm | 75 cm; 35 cm | 1 m = 100 cm, 100 − 35 = 65 cm.
# hard
Nákup váží 9 kg. Jsou v něm 2 balíky mouky po 1 kg a brambory. Kolik kilogramů váží brambory? | Đồ đi chợ nặng 9 kg, gồm 2 gói bột mỗi gói 1 kg và khoai tây. Khoai tây nặng bao nhiêu kg? | 7 kg | 8 kg; 11 kg | Bột: 2 · 1 = 2 kg, khoai: 9 − 2 = 7 kg.
`),
  'cz3-vyjm-lz': parseItems(`
# easy
Doplň: v_r (sova) | Điền í hay ý: v_r (cú mèo lớn) | ý | í; i | výr là từ được liệt kê sau V → ý.
Doplň: p_šný | Điền i hay y: p_šný (kiêu ngạo) | y | i; í | pyšný họ hàng với pýcha (từ được liệt kê sau P) → y.
# medium
Doplň: Babička m_je okna. | Điền i hay y: Bà lau (m_je) cửa sổ. | y | i; í | mýt, myje là từ được liệt kê sau M → y.
# hard
Doplň: Na chlebu se objevila pl_seň. | Điền í hay ý: Trên bánh mì xuất hiện nấm mốc (pl_seň). | í | ý; y | plíseň không thuộc nhóm từ được liệt kê sau L → í.
`),
  'cz3-pairs': parseItems(`
# easy
Doplň: su_ (sudy) | Điền chữ cuối: su_ (thùng gỗ) – thử: sudy | d | t; ď | sudy nghe rõ D → sud.
# medium
Doplň: kre_ (krve) | Điền chữ cuối: kre_ (máu) – thử: krve | v | f; b | krve nghe rõ V → krev.
# hard
Doplň: Na větvi zpíval droz_. (drozdi) | Điền chữ cuối: Trên cành chim hét (droz_) hót – thử: drozdi | d | t; ď | drozdi nghe rõ D → drozd.
`),
  'cz3-vyjm-b': parseItems(`
# easy
Doplň: přeb_tek | Điền i hay y: přeb_tek (phần thừa) | y | i; í | přebytek họ hàng với být (từ được liệt kê sau B) → y.
# medium
Doplň: Na stěně visel ob_čejný obraz. | Điền i hay y: Trên tường treo một bức tranh bình thường (ob_čejný). | y | i; í | obyčejný họ hàng với obyčej (từ được liệt kê sau B) → y.
# hard
Doplň: Rytíř zab_l draka. | Điền i hay y: Hiệp sĩ đã giết (zab_l) con rồng. | i | y; í | zabít (giết) từ bít (đánh), không phải být (thì, là) → i: zabil.
`),
  'cz4-stavba': parseItems(`
# easy
Jaká je předpona ve slově „vyhrát“? | Tiền tố trong từ „vyhrát“ (thắng) là gì? | vy- | hr-; -át | vy + hrát → tiền tố vy-.
Jaký je společný kořen slov: strom, stromek, stromový? | Gốc từ chung của strom, stromek, stromový là gì? | strom | str; stromov | Cả ba từ đều chứa strom (cái cây).
# medium
Které slovo NENÍ příbuzné se slovem „mléko“? | Từ nào KHÔNG cùng họ với „mléko“ (sữa)? | mlýn | mlékař; mléčný | mlýn (cối xay) không liên quan đến sữa.
# hard
Které slovo má stejný kořen jako sloveso „hrát“? | Từ nào có cùng gốc với động từ „hrát“ (chơi)? | hračka | hrách; hrad | hra, hrát, hračka cùng gốc hr(a). hrách (đậu Hà Lan), hrad (lâu đài) khác nghĩa.
`),
  'cz4-rod': parseItems(`
# easy
Jaký rod má podstatné jméno „lev“? | Danh từ „lev“ (sư tử) thuộc giống gì? | mužský | ženský; střední | ten lev → giống đực.
# medium
Jaký rod má podstatné jméno „rádio“? | Danh từ „rádio“ (đài radio) thuộc giống gì? | střední | mužský; ženský | to rádio → giống trung.
# hard
Jaký rod má podstatné jméno „dlaň“? | Danh từ „dlaň“ (lòng bàn tay) thuộc giống gì? | ženský | mužský; střední | ta dlaň → giống cái (như píseň, báseň).
`),
  'v4-geo': parseItems(`
# easy
Na které řece leží Hradec Králové? | Thành phố Hradec Králové nằm bên sông nào? | na Labi | na Vltavě; na Moravě | Hradec Králové nằm bên sông Labe.
# medium
Která oblast na jihu Čech je známá velkými rybníky? | Vùng nào ở phía nam Čechy nổi tiếng với nhiều ao hồ lớn? | Třeboňsko | Polabí; Krkonoše | Třeboňsko có nhiều ao nuôi cá, trong đó có ao Rožmberk.
# hard
Do které řeky se vlévá Dyje? | Sông Dyje đổ vào sông nào? | do Moravy | do Labe; do Odry | Dyje đổ vào sông Morava ở biên giới với Áo và Slovakia.
`),
  'cz5-shoda': parseItems(`
# easy
Doplň: Žáci psal_ diktát. | Điền đuôi: Các học sinh nam viết (psal_) chính tả. | i | y; a | žáci – giống đực chỉ người → psali.
Doplň: Lavice stál_ u okna. | Điền đuôi: Những chiếc bàn học đặt (stál_) cạnh cửa sổ. | y | i; a | lavice – giống cái → stály.
# medium
Doplň: Kuřata zobal_ zrní. | Điền đuôi: Những chú gà con mổ (zobal_) thóc. | a | y; i | kuřata – giống trung số nhiều → zobala.
# hard
Doplň: Psi a kočky běhal_ po dvoře. | Điền đuôi: Những con chó và mèo chạy (běhal_) quanh sân. | i | y; a | Có chủ ngữ giống đực động vật (psi) → luôn viết i: běhali.
`),
  'cz5-pady': parseItems(`
# easy
V jakém pádě je „bez peněz“? Napiš číslo 1–7. | „bez peněz“ (không có tiền) ở cách mấy? Viết số 1–7. | 2 | 4; 6 | bez koho? čeho? → cách 2.
# medium
V jakém pádě je slovo „učitelce“ ve větě „Děkujeme paní učitelce.“? | Từ „učitelce“ trong câu „Chúng em cảm ơn cô giáo.“ ở cách mấy? | 3 | 6; 2 | děkujeme komu? → cách 3.
# hard
V jakém pádě je slovo „autobusem“ ve větě „Do školy jezdím autobusem.“? | Từ „autobusem“ trong câu „Tôi đi học bằng xe buýt.“ ở cách mấy? | 7 | 3; 6 | jezdím kým? čím? → cách 7.
`),
  'v5-hist1': parseItems(`
# easy
Jak se jmenoval kůň, který podle pověsti skočil s Horymírem z Vyšehradu? | Theo truyền thuyết, con ngựa cùng Horymír nhảy từ Vyšehrad tên là gì? | Šemík | Bivoj; Krok | Ngựa Šemík cứu chủ Horymír bằng cú nhảy từ tường thành Vyšehrad.
# medium
Jak se podle pověsti jmenuje boj dívek proti mužům po smrti Libuše? | Theo truyền thuyết, cuộc chiến của các cô gái chống lại đàn ông sau khi Libuše mất gọi là gì? | Dívčí válka | Třicetiletá válka; husitské války | Dívčí válka (Cuộc chiến của các thiếu nữ) do Vlasta lãnh đạo.
# hard
Ve kterém roce byla bitva u Lipan, která ukončila husitské války? | Trận Lipany kết thúc chiến tranh Hussite diễn ra năm nào? | 1434 | 1415; 1419 | Bitva u Lipan năm 1434. Năm 1415 Hus bị thiêu, năm 1419 là vụ ném qua cửa sổ.
`),
  'f6-magnet': parseItems(`
# easy
Jak se jmenují dva póly magnetu? | Hai cực của nam châm gọi là gì? | severní a jižní | kladný a záporný; horní a dolní | Nam châm có cực bắc (S) và cực nam (J).
Který materiál dobře vede elektrický proud? | Vật liệu nào dẫn điện tốt? | měď | plast; guma | Đồng là kim loại dẫn điện tốt. Nhựa và cao su là chất cách điện.
Čím měříme elektrický proud? | Đo cường độ dòng điện bằng dụng cụ gì? | ampérmetrem | voltmetrem; teploměrem | Ampe kế đo dòng điện, vôn kế đo hiệu điện thế.
# medium
Opačné magnetické póly se… | Hai cực từ khác tên thì… | přitahují | odpuzují; vůbec nepůsobí | Khác tên hút nhau, cùng tên đẩy nhau.
Jednotka elektrického napětí je… | Đơn vị của hiệu điện thế là… | volt | ampér; kilogram | Hiệu điện thế đo bằng vôn (V).
Kolik pólů má každý magnet? | Mỗi nam châm có mấy cực? | 2 | 1; 4 | Mọi nam châm đều có 2 cực: bắc và nam.
Dvě žárovky jsou zapojené za sebou (sériově). Jedna praskne. Co udělá druhá? | Hai bóng đèn mắc nối tiếp. Một bóng bị cháy. Bóng còn lại thế nào? | zhasne | svítí dál stejně; svítí silněji | Mạch nối tiếp bị hở → không còn dòng điện → bóng kia tắt.
# hard
Dvě žárovky jsou zapojené vedle sebe (paralelně). Jedna praskne. Co udělá druhá? | Hai bóng đèn mắc song song. Một bóng bị cháy. Bóng còn lại thế nào? | svítí dál | zhasne; začne blikat | Mạch song song: mỗi bóng có nhánh riêng nên bóng kia vẫn sáng.
Tyčový magnet rozlomíme na dvě části. Co platí? | Bẻ đôi một thanh nam châm. Điều nào đúng? | každá část má severní i jižní pól | jedna část má jen severní pól; obě části přestanou být magnety | Mỗi mảnh vẫn là một nam châm có đủ hai cực.
Proč kompas nepoužíváme těsně vedle silného magnetu? | Tại sao không dùng la bàn ngay cạnh nam châm mạnh? | magnet vychýlí magnetku a kompas ukáže špatný směr | magnet kompas nabije elektřinou; kompas přestane být vodotěsný | Kim la bàn là nam châm nhỏ, bị nam châm mạnh hút lệch.
`),
  'pp7-plants': parseItems(`
# easy
Která část rostliny ji upevňuje v půdě? | Bộ phận nào giữ cây chắc trong đất? | kořen | květ; list | Rễ giữ cây trong đất và hút nước.
Jak se nazývá stonek s listy? | Thân cùng với lá gọi chung là gì? | prýt | kořen; plod | Prýt = thân + lá (và chồi).
Jaký plyn rostlina při fotosyntéze přijímá? | Khi quang hợp cây hấp thụ khí gì? | oxid uhličitý | kyslík; dusík | Cây lấy CO₂ và thải ra O₂.
# medium
Kudy hlavně vstupují a vystupují plyny z listu? | Khí ra vào lá chủ yếu qua đâu? | průduchy | kořenové vlásky; prašníky | Khí khổng (průduchy) ở mặt lá cho khí đi qua.
Jak se jmenuje rozšířená spodní část pestíku? | Phần dưới phình to của nhụy hoa gọi là gì? | semeník | blizna; čnělka | Nhụy gồm đầu nhụy (blizna), vòi nhụy (čnělka) và bầu nhụy (semeník).
Z čeho po oplození vzniká semeno? | Sau thụ tinh, hạt được tạo thành từ gì? | z vajíčka | z prašníku; z korunního plátku | Noãn (vajíčko) phát triển thành hạt, bầu nhụy thành quả.
Která rostlina je nahosemenná? | Cây nào thuộc ngành hạt trần? | borovice | jabloň; tulipán | Thông có hạt nằm trên vảy nón, không được bọc trong quả.
# hard
Jak se nazývá splynutí samčí a samičí pohlavní buňky u rostlin? | Sự kết hợp tế bào sinh dục đực và cái ở thực vật gọi là gì? | oplození | opylení; klíčení | Thụ phấn (opylení) là chuyển phấn, thụ tinh (oplození) là kết hợp tế bào.
Co rostlina potřebuje k fotosyntéze kromě vody a oxidu uhličitého? | Ngoài nước và CO₂, cây cần gì để quang hợp? | světlo | tmu; dusík | Quang hợp cần ánh sáng và diệp lục.
Jak se nazývá odpařování vody z listů rostliny? | Sự thoát hơi nước qua lá gọi là gì? | transpirace | fotosyntéza; opylení | Thoát hơi nước (transpirace) chủ yếu qua khí khổng.
`),
  'ch8-kyseliny': parseItems(`
# easy
Roztok s pH 7 je… | Dung dịch có pH 7 là… | neutrální | kyselý; zásaditý | pH 7 là trung tính, dưới 7 axit, trên 7 bazơ.
Vzorec kyseliny chlorovodíkové je… | Công thức axit clohiđric là… | HCl | NaCl; H₂SO₄ | HCl. NaCl là muối ăn.
Jakou barvu má univerzální indikátorový papírek v silně kyselém roztoku? | Giấy chỉ thị vạn năng trong dung dịch axit mạnh có màu gì? | červenou | modrou; zelenou | Axit mạnh → đỏ, trung tính → xanh lục, bazơ mạnh → xanh tím.
# medium
Vzorec hydroxidu vápenatého je… | Công thức canxi hiđroxit là… | Ca(OH)₂ | CaOH; CaO | Ca hóa trị II → cần 2 nhóm OH: Ca(OH)₂. CaO là vôi sống.
Při reakci kyseliny s hydroxidem vzniká sůl a… | Axit phản ứng với bazơ tạo ra muối và… | voda | kyslík; vodík | Ví dụ HCl + NaOH → NaCl + H₂O.
Jak se nazývá reakce kyseliny s hydroxidem? | Phản ứng giữa axit và bazơ gọi là gì? | neutralizace | oxidace; destilace | Phản ứng trung hòa (neutralizace).
Který roztok je nejvíce kyselý? | Dung dịch nào có tính axit mạnh nhất? | roztok s pH 1 | roztok s pH 5; roztok s pH 9 | pH càng nhỏ thì càng axit.
# hard
Který plyn vzniká při reakci zinku se zředěnou kyselinou chlorovodíkovou? | Kẽm phản ứng với axit clohiđric loãng tạo ra khí gì? | vodík | kyslík; chlor | Zn + 2 HCl → ZnCl₂ + H₂.
Vzorec kyseliny dusičné je… | Công thức axit nitric là… | HNO₃ | HNO₂; NH₃ | HNO₃. HNO₂ là axit nitrơ, NH₃ là amoniac.
Jak se lidově nazývá hydroxid sodný? | Natri hiđroxit (NaOH) thường được gọi là gì? | louh sodný | jedlá soda; kuchyňská sůl | NaOH = louh sodný (xút ăn da). Jedlá soda là NaHCO₃, muối ăn là NaCl.
`),
  'f9-elmag': parseItems(`
# easy
Co je hlavní částí elektromagnetu? | Bộ phận chính của nam châm điện là gì? | cívka s železným jádrem | dřevěná deska; skleněná trubice | Ống dây có lõi sắt, khi có dòng điện thì thành nam châm.
Která elektrárna využívá energii proudící vody? | Nhà máy điện nào dùng năng lượng dòng nước? | vodní elektrárna | jaderná elektrárna; větrná elektrárna | Nước làm quay tua-bin của nhà máy thủy điện.
Které zařízení pohání ventilátor nebo elektrickou vrtačku? | Thiết bị nào làm quay quạt hoặc máy khoan điện? | elektromotor | solární panel; teploměr | Động cơ điện biến điện năng thành chuyển động.
# medium
Transformátor má 100 závitů na primární cívce a 1 000 závitů na sekundární. Primární napětí je 23 V. Jaké je sekundární napětí? | Máy biến áp có 100 vòng cuộn sơ cấp và 1 000 vòng cuộn thứ cấp. Hiệu điện thế sơ cấp là 23 V. Hiệu điện thế thứ cấp là bao nhiêu? | 230 V | 2,3 V; 23 V | U₂ = U₁ · N₂ : N₁ = 23 · 1 000 : 100 = 230 V.
Proč se elektřina přenáší dálkovým vedením při velmi vysokém napětí? | Tại sao điện được truyền tải đi xa ở hiệu điện thế rất cao? | aby byly ve vedení menší ztráty | aby byl ve vedení větší proud; aby byla výroba elektřiny levnější | Điện áp cao → dòng nhỏ → dây ít nóng, hao phí ít.
Co se stane s elektromagnetem, když vypneme proud? | Nam châm điện sẽ thế nào khi ngắt dòng điện? | přestane přitahovat železo | začne přitahovat silněji; stane se z něj trvalý magnet | Không có dòng điện thì lõi sắt gần như mất từ tính.
Ve které elektrárně se teplo získává štěpením jader uranu? | Nhà máy điện nào lấy nhiệt từ phân hạch hạt nhân urani? | v jaderné | ve vodní; ve větrné | Ví dụ Temelín, Dukovany.
# hard
Transformátor snižuje napětí z 230 V na 11,5 V. Primární cívka má 2 000 závitů. Kolik závitů má sekundární cívka? | Máy biến áp hạ từ 230 V xuống 11,5 V. Cuộn sơ cấp có 2 000 vòng. Cuộn thứ cấp có bao nhiêu vòng? | 100 | 400; 40 000 | N₂ = 2 000 · 11,5 : 230 = 100.
Magnetem pohybujeme v cívce a vzniká proud. Co indukovaný proud zvětší? | Di chuyển nam châm trong ống dây tạo ra dòng điện. Điều gì làm dòng cảm ứng lớn hơn? | rychlejší pohyb magnetu | pomalejší pohyb magnetu; nechat magnet v klidu | Từ trường thay đổi càng nhanh thì dòng cảm ứng càng lớn. Nam châm đứng yên → không có dòng.
Jak se nazývá pravidlo pro určení směru magnetických indukčních čar kolem vodiče s proudem? | Quy tắc xác định chiều đường sức từ quanh dây dẫn có dòng điện gọi là gì? | Ampérovo pravidlo pravé ruky | Ohmův zákon; Archimédův zákon | Nắm tay phải, ngón cái theo chiều dòng điện, các ngón còn lại chỉ chiều đường sức.
`),
  'ex8-math': parseItems(`
# easy
Do prázdného autobusu nastoupilo na první zastávce 14 lidí. Na druhé zastávce 9 lidí vystoupilo a 6 nastoupilo. Kolik lidí je teď v autobuse? | Xe buýt rỗng, bến đầu có 14 người lên. Bến thứ hai 9 người xuống và 6 người lên. Trên xe giờ có bao nhiêu người? | 11 | 29; 17 | 14 − 9 + 6 = 11.
# medium
Obdélník má obvod 30 cm a jedna jeho strana měří 9 cm. Jaký je jeho obsah? | Hình chữ nhật có chu vi 30 cm, một cạnh dài 9 cm. Diện tích là bao nhiêu? | 54 cm² | 270 cm²; 45 cm² | Nửa chu vi 15 cm → cạnh kia 15 − 9 = 6 cm, 9 · 6 = 54 cm².
Jana je o 3 roky starší než Petr. Dohromady mají 21 let. Kolik let je Petrovi? | Jana lớn hơn Petr 3 tuổi. Tổng tuổi hai bạn là 21. Petr bao nhiêu tuổi? | 9 | 12; 18 | (21 − 3) : 2 = 9. Jana 12 tuổi.
# hard
Myslím si číslo. Zvětším ho o 15, výsledek vydělím 4 a dostanu 9. Jaké číslo si myslím? | Nghĩ một số. Cộng thêm 15, chia kết quả cho 4 được 9. Số đã nghĩ là bao nhiêu? | 21 | 51; 24 | Làm ngược: 9 · 4 = 36, 36 − 15 = 21.
`),
  'ex6-math': parseItems(`
# easy
Bunda stála 1 200 Kč. Její cena se snížila o 25 %. Kolik stojí nyní? | Áo khoác giá 1 200 Kč, được giảm 25 %. Giá mới là bao nhiêu? | 900 Kč | 300 Kč; 1 175 Kč | 25 % của 1 200 là 300 → 1 200 − 300 = 900 Kč.
# medium
Poměr počtu chlapců a dívek ve třídě je 3 : 4. Dívek je 16. Kolik žáků je ve třídě celkem? | Tỉ số nam và nữ trong lớp là 3 : 4. Có 16 bạn nữ. Lớp có tất cả bao nhiêu học sinh? | 28 | 12; 21 | Một phần = 16 : 4 = 4, nam 3 · 4 = 12, tổng 12 + 16 = 28.
# hard
Na mapě s měřítkem 1 : 50 000 je vzdálenost dvou obcí 7 cm. Jaká je skutečná vzdálenost? | Trên bản đồ tỉ lệ 1 : 50 000, hai làng cách nhau 7 cm. Khoảng cách thực là bao nhiêu? | 3,5 km | 35 km; 0,35 km | 7 · 50 000 = 350 000 cm = 3,5 km.
`),
  'ex4-math': parseItems(`
# easy
Dívky tvoří 45 % všech žáků školy. Chlapců je o 30 více než dívek. Kolik žáků má škola? | Nữ chiếm 45 % học sinh toàn trường. Số nam nhiều hơn số nữ 30 bạn. Trường có bao nhiêu học sinh? | 300 | 270; 330 | Nam 55 %, chênh lệch 10 % = 30 → 100 % = 300.
# medium
Válec má poloměr podstavy 3 cm a výšku 10 cm. Jaký je jeho objem? Počítejte s π ≈ 3,14. | Hình trụ có bán kính đáy 3 cm, chiều cao 10 cm. Thể tích bằng bao nhiêu? Lấy π ≈ 3,14. | 282,6 cm³ | 94,2 cm³; 188,4 cm³ | V = π · r² · v = 3,14 · 9 · 10 = 282,6 cm³.
# hard
Pravoúhlý trojúhelník má odvěsny 9 cm a 12 cm. Jak dlouhá je jeho výška na přeponu? | Tam giác vuông có hai cạnh góc vuông 9 cm và 12 cm. Đường cao ứng với cạnh huyền dài bao nhiêu? | 7,2 cm | 7,5 cm; 6 cm | Cạnh huyền √(81 + 144) = 15 cm. Đường cao = 9 · 12 : 15 = 7,2 cm.
`),
}
