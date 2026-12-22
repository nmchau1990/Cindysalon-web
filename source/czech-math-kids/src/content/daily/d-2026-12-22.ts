import { parseItems } from '../more/parse'

export default {
  'g1-days': parseItems(`
# easy
Babička přijede v pátek. Dnes je středa. Za kolik dní babička přijede? | Bà sẽ đến vào thứ Sáu. Hôm nay là thứ Tư. Mấy ngày nữa bà đến? | 2 | 1; 3 | Thứ Tư → thứ Năm (1) → thứ Sáu (2).
# medium
Tomáš chodí na plavání v úterý a ve čtvrtek. Kolikrát půjde na plavání za 2 týdny? | Tomáš đi bơi vào thứ Ba và thứ Năm. Trong 2 tuần bạn đi bơi mấy lần? | 4 | 2; 6 | Mỗi tuần 2 lần, 2 tuần → 2 + 2 = 4 lần.
Ve které dva dny v týdnu se obvykle nechodí do školy? | Hai ngày nào trong tuần thường không đi học? | sobota a neděle | pátek a sobota; neděle a pondělí | Cuối tuần là thứ Bảy và Chủ nhật.
# hard
Eva bude mít narozeniny za 10 dní. Dnes je pondělí. Který den v týdnu bude mít narozeniny? | 10 ngày nữa là sinh nhật Eva. Hôm nay là thứ Hai. Sinh nhật rơi vào thứ mấy? | čtvrtek | středa; pátek | 7 ngày sau vẫn là thứ Hai, thêm 3 ngày → thứ Năm.
`),
  'p1-safety': parseItems(`
# easy
Co si vezmeme na sebe, když jdeme v zimě za tmy podél silnice? | Mùa đông đi bộ ven đường lúc trời tối, ta nên mặc gì? | reflexní vestu nebo pásek | černou bundu; sluneční brýle | Đồ phản quang giúp tài xế nhìn thấy mình từ xa.
# medium
Kudy jdeme, když u silnice není chodník? | Nếu đường không có vỉa hè, ta đi ở đâu? | po levém kraji silnice, proti autům | po pravém kraji, zády k autům; prostředkem silnice | Đi bên trái, ngược chiều xe để nhìn thấy xe đang tới.
# hard
Kamarád tě volá z druhé strany silnice. Co uděláš? | Bạn gọi em từ bên kia đường. Em làm gì? | zastavím se, rozhlédnu se a přejdu, až nic nejede | hned k němu přeběhnu; zavolám na něj, ať přeběhne ke mně | Không chạy vội qua đường. Dừng lại, nhìn trái – phải – trái rồi mới đi.
`),
  'cz1-letters': parseItems(`
# easy
Kolik slabik má slovo „motýlek“? | Từ „motýlek“ có mấy âm tiết? | 3 | 2; 4 | mo-tý-lek → 3 âm tiết.
# medium
Které slovo začíná písmenem Ž? | Từ nào bắt đầu bằng chữ Ž? | žába | šála; čáp | žá-ba bắt đầu bằng Ž.
# hard
Kterým písmenem končí slovo „slon“? | Từ „slon“ kết thúc bằng chữ nào? | n | s; o | s-l-o-n → chữ cuối là n.
`),
  'g2-units': parseItems(`
# easy
Do konvice se vejdou 2 l vody. Kolik litrů se vejde do 4 takových konvic? | Một ấm chứa được 2 l nước. 4 ấm như vậy chứa được mấy lít? | 8 l | 6 l; 2 l | 2 + 2 + 2 + 2 = 8 l.
# medium
Pytel brambor váží 10 kg. Babička z něj vzala 3 kg. Kolik kilogramů v pytli zbylo? | Bao khoai tây nặng 10 kg. Bà lấy ra 3 kg. Trong bao còn mấy kg? | 7 kg | 13 kg; 6 kg | 10 − 3 = 7 kg.
Lavička je dlouhá 2 m. Kolik je to centimetrů? | Ghế băng dài 2 m. Bằng bao nhiêu cm? | 200 cm | 20 cm; 2 000 cm | 1 m = 100 cm, 2 m = 200 cm.
# hard
Stuha měří 1 m. Tereza z ní ustřihla 3 kousky po 20 cm. Kolik centimetrů stuhy zbylo? | Dải ruy băng dài 1 m. Tereza cắt 3 đoạn, mỗi đoạn 20 cm. Còn lại bao nhiêu cm? | 40 cm | 60 cm; 80 cm | 1 m = 100 cm, 3 × 20 = 60 cm, 100 − 60 = 40 cm.
`),
  'cz2-abc': parseItems(`
# easy
Které písmeno je v abecedě hned před písmenem M? | Chữ nào đứng ngay trước chữ M trong bảng chữ cái? | L | N; K | … K, L, M, N …
# medium
Seřaď podle abecedy slova ryba, auto, kolo. Které slovo bude uprostřed? | Xếp theo bảng chữ cái: ryba, auto, kolo. Từ nào đứng giữa? | kolo | ryba; auto | a (auto) → k (kolo) → r (ryba).
# hard
Které jméno je podle abecedy první: Šárka, Sára, Simona? | Tên nào đứng đầu theo bảng chữ cái: Šárka, Sára, Simona? | Sára | Simona; Šárka | S đứng trước Š. Sára và Simona: a đứng trước i.
`),
  'cz2-names': parseItems(`
# easy
Které z těchto slov je vlastní jméno: pes, Alík, bouda? | Từ nào là tên riêng: pes, Alík, bouda? | Alík | pes; bouda | Alík là tên con chó → tên riêng, viết hoa.
# medium
Ve které větě je všechno napsáno správně? | Câu nào viết đúng hoàn toàn? | Bydlíme v Ostravě. | Bydlíme v ostravě.; bydlíme v Ostravě. | Đầu câu viết hoa, tên thành phố Ostrava viết hoa.
# hard
Které z těchto slov je jméno hory: Sněžka, Vltava, Karlštejn? | Từ nào là tên núi: Sněžka, Vltava, Karlštejn? | Sněžka | Vltava; Karlštejn | Sněžka là núi, Vltava là sông, Karlštejn là lâu đài.
`),
  'cz3-pairs': parseItems(`
# easy
Doplň: dů_ (duby) | Điền: dů_ (duby) | b | p | Đổi sang số nhiều: duby → nghe rõ b.
# medium
Doplň: vla_ (vlaky) | Điền: vla_ (vlaky) | k | g | Số nhiều vlaky → nghe rõ k.
Doplň: hrá_ (hráze) | Điền: hrá_ (hráze) | z | s | hráze → nghe rõ z.
# hard
Doplň: Na stole ležel ostrý nů_. (nože) | Điền: Trên bàn có con dao sắc. (nože) | ž | š | nože → nghe rõ ž, nên viết nůž.
`),
  'cz3-druhy': parseItems(`
# easy
Jaký slovní druh je „modrý“? | „modrý“ là từ loại gì? | přídavné jméno | sloveso; podstatné jméno | modrý chỉ màu sắc, đặc điểm → tính từ.
# medium
Které slovo ve větě „Bílá labuť plave na rybníku.“ je sloveso? | Từ nào trong câu „Bílá labuť plave na rybníku.“ là động từ? | plave | labuť; bílá | plave chỉ hành động → động từ.
# hard
Kolik podstatných jmen je ve větě „Kočka a pes spí v kuchyni.“? | Câu „Kočka a pes spí v kuchyni.“ có mấy danh từ? | 3 | 2; 4 | kočka, pes, kuchyni → 3 danh từ.
`),
  'cz3-vyjm-b': parseItems(`
# easy
Doplň: Naše b_dliště je v Plzni. | Điền: Nơi ở của chúng tôi ở Plzeň. | y | i | bydliště là từ cùng họ với bydlet → y.
# medium
Doplň: Na louce rostou léčivé b_liny. | Điền: Trên đồng cỏ mọc cây thuốc. | y | i | bylina nằm trong nhóm từ vyjmenovaná sau B → y.
# hard
Doplň: Ob_vatelé Krumlova slavili svátek růže. | Điền: Cư dân Krumlov mừng lễ hội hoa hồng. | y | i | obyvatel cùng họ với bydlet → y.
`),
  'v4-geo': parseItems(`
# easy
Ve kterém pohoří leží Sněžka, nejvyšší hora Česka? | Sněžka, núi cao nhất Séc, thuộc dãy núi nào? | v Krkonoších | na Šumavě; v Jeseníkách | Sněžka (1 603 m) nằm ở Krkonoše.
# medium
Na soutoku Labe a Vltavy leží město… | Thị trấn nằm ở nơi hợp lưu Labe và Vltava là… | Mělník | Plzeň; Jihlava | Vltava đổ vào Labe tại Mělník.
Ve kterém pohoří pramení Vltava? | Sông Vltava bắt nguồn từ dãy núi nào? | na Šumavě | v Krkonoších; v Beskydech | Vltava bắt nguồn ở Šumava.
# hard
Do kterého moře odtéká voda z řeky Moravy? | Nước sông Morava cuối cùng chảy ra biển nào? | do Černého moře | do Severního moře; do Baltského moře | Morava đổ vào Dunaj, Dunaj chảy ra Biển Đen.
`),
  'cz4-rod': parseItems(`
# easy
Jaký rod má podstatné jméno „meruňka“? | Danh từ „meruňka“ thuộc giống gì? | ženský | mužský; střední | ta meruňka → giống cái.
# medium
Které podstatné jméno je v množném čísle: kniha, stromy, okno? | Danh từ nào ở số nhiều: kniha, stromy, okno? | stromy | okno; kniha | stromy = nhiều cây → số nhiều.
# hard
Jaký rod a číslo má podstatné jméno „kuřata“? | Danh từ „kuřata“ thuộc giống và số nào? | střední rod, množné číslo | ženský rod, jednotné číslo; mužský rod, množné číslo | to kuře → giống trung, kuřata là số nhiều.
`),
  'cz4-stavba': parseItems(`
# easy
Které slovo je příbuzné se slovem „voda“: vodník, vozík, vojsko? | Từ nào cùng họ với „voda“: vodník, vozík, vojsko? | vodník | vozík; vojsko | vodník có gốc vod- giống voda.
# medium
Jaká je předpona ve slově „přeskočit“? | Tiền tố trong từ „přeskočit“ là gì? | pře | při; skoč | pře + skoč + it.
# hard
Které slovo začíná předponou vy-: vyskočit, vysoký, vydra? | Từ nào có tiền tố vy-: vyskočit, vysoký, vydra? | vyskočit | vysoký; vydra | vy + skočit. Trong vysoký và vydra, vy không phải tiền tố.
`),
  'cz5-vzory': parseItems(`
# easy
Podle jakého vzoru se skloňuje „lékař“? | „lékař“ biến cách theo mẫu nào? | muž | pán; stroj | Giống đực động vật, kết thúc bằng phụ âm mềm ř → muž.
# medium
Podle jakého vzoru se skloňuje „vrbice“? | „vrbice“ biến cách theo mẫu nào? | růže | žena; píseň | Giống cái, kết thúc bằng -e → růže.
# hard
Podle jakého vzoru se skloňuje „prase“? | „prase“ biến cách theo mẫu nào? | kuře | moře; město | prase – prasete, giống kuře – kuřete.
Podle jakého vzoru se skloňuje „obránce“? | „obránce“ biến cách theo mẫu nào? | soudce | muž; předseda | Giống đực động vật, kết thúc bằng -ce → soudce.
`),
  'en5-grammar': parseItems(`
# easy
Doplň: We ___ in the classroom. | Điền: Chúng tôi đang ở trong lớp. | are | is; am | we đi với are.
# medium
Doplň: ___ your uncle got a red car? | Điền: Chú bạn có ô tô đỏ không? | Has | Have; Is | your uncle = he → Has … got?
# hard
Doplň: I ___ got a dog, but I have got a cat. | Điền: Tôi không có chó nhưng có mèo. | haven't | hasn't; am not | I đi với have → phủ định haven't got.
`),
  'cz5-shoda': parseItems(`
# easy
Doplň: Holky zpíval_ ve sboru. | Điền: Các bạn gái hát trong dàn hợp xướng. | y | i | holky là giống cái → -y.
# medium
Doplň: Kuřata pobíhal_ po dvoře. | Điền: Đàn gà con chạy quanh sân. | a | y; i | kuřata là giống trung số nhiều → -a.
# hard
Doplň: Chlapci a děvčata soutěžil_ v běhu. | Điền: Các bạn trai và bạn gái thi chạy. | i | y; a | Có giống đực động vật (chlapci) → -i.
`),
  'cz6-lit': parseItems(`
# easy
Nejslavnějším autorem bajek ze starého Řecka byl… | Tác giả truyện ngụ ngôn nổi tiếng nhất Hy Lạp cổ đại là… | Ezop | Homér; Alois Jirásek | Ezop (Aesop) là tác giả ngụ ngôn Hy Lạp cổ.
Které zvíře v bajkách nejčastěji představuje lstivost? | Trong truyện ngụ ngôn, con vật nào thường tượng trưng cho sự xảo quyệt? | liška | ovce; osel | Con cáo thường đại diện cho sự ranh mãnh.
Jak obvykle začíná pohádka? | Truyện cổ tích thường bắt đầu thế nào? | Byl jednou jeden… | Vážený pane řediteli…; Dnes v ranních zprávách… | Mở đầu quen thuộc: „Ngày xửa ngày xưa…“.
# medium
Podle pověsti se praotec Čech zastavil na hoře… | Theo truyền thuyết, tổ phụ Čech dừng chân trên ngọn núi… | Říp | Blaník; Sněžka | Từ núi Říp, ông Čech nhìn thấy vùng đất mới.
Podle pověsti v hoře Blaník spí… | Theo truyền thuyết, trong núi Blaník có… đang ngủ | blaničtí rytíři | vodníci; skřítci | Các hiệp sĩ Blaník sẽ thức dậy cứu đất nước khi nguy nan.
Kdo napsal knihu „Staré pověsti české“? | Ai viết cuốn „Staré pověsti české“? | Alois Jirásek | Karel Jaromír Erben; Božena Němcová | Alois Jirásek xuất bản năm 1894.
Čím obvykle končí bajka? | Truyện ngụ ngôn thường kết thúc bằng gì? | ponaučením | svatbou; hádankou | Ngụ ngôn kết bằng bài học đạo đức.
# hard
Čím se pověst liší od pohádky? | Truyền thuyết khác truyện cổ tích ở điểm nào? | váže se ke skutečnému místu nebo osobě | vždy má šťastný konec; vystupují v ní jen zvířata | Truyền thuyết gắn với địa danh, nhân vật hay sự kiện có thật.
Věrným společníkem rytíře Bruncvíka byl… | Bạn đồng hành trung thành của hiệp sĩ Bruncvík là… | lev | kůň; orel | Bruncvík cứu con sư tử, nó theo ông suốt đời. Tượng ông có sư tử ở cầu Karlův most.
Podle pověsti si kněžna Libuše vzala za muže… | Theo truyền thuyết, công nương Libuše lấy ai làm chồng? | Přemysla Oráče | Horymíra; Bivoje | Libuše chọn Přemysl Oráč, khởi đầu dòng họ Přemyslovci.
`),
  'cz7-slovesa': parseItems(`
# easy
Jaký vid má sloveso „napsat“? | Động từ „napsat“ thuộc thể nào? | dokonavý | nedokonavý; obouvidový | napsat = viết xong → thể hoàn thành.
V jakém způsobu je „Čti!“? | „Čti!“ ở thức nào? | rozkazovací | oznamovací; podmiňovací | Câu ra lệnh → thức mệnh lệnh.
Jaký čas má „zítra pojedeme“? | „zítra pojedeme“ ở thì nào? | budoucí | minulý; přítomný | zítra pojedeme = ngày mai chúng ta sẽ đi → tương lai.
# medium
Jaký čas má „psali jsme“? | „psali jsme“ ở thì nào? | minulý | přítomný; budoucí | psali jsme = chúng tôi đã viết → quá khứ.
Které sloveso je nedokonavé? | Động từ nào ở thể chưa hoàn thành? | skákat | skočit; vyskočit | skákat chỉ hành động lặp lại, chưa kết thúc.
V jaké osobě a čísle je sloveso „čteme“? | Động từ „čteme“ ở ngôi và số nào? | 1. osoba, množné číslo | 3. osoba, jednotné číslo; 2. osoba, množné číslo | my čteme → ngôi 1 số nhiều.
Který je nedokonavý protějšek slovesa „koupit“? | Cặp thể chưa hoàn thành của „koupit“ là? | kupovat | nakoupit; zakoupit | koupit (hoàn thành) – kupovat (chưa hoàn thành).
# hard
Ve které větě je sloveso v rodě trpném? | Câu nào có động từ ở dạng bị động? | Dům byl postaven loni. | Postavili jsme dům.; Dům stojí u lesa. | být + příčestí trpné (postaven) → bị động.
V jakém způsobu je „šel bych“ ve větě „Kdybych měl čas, šel bych ven.“? | „šel bych“ trong câu „Kdybych měl čas, šel bych ven.“ ở thức nào? | podmiňovací | oznamovací; rozkazovací | bych + động từ → thức điều kiện.
Převeď do rodu činného: „Dopis byl napsán Petrem.“ | Chuyển sang dạng chủ động: „Dopis byl napsán Petrem.“ | Petr napsal dopis. | Petr byl napsán dopisem.; Dopis napsal se. | Người làm (Petr) thành chủ ngữ, giữ thể hoàn thành napsal.
`),
  'en8-future': parseItems(`
# easy
The phone is ringing. I ___ answer it. | Điện thoại đang reo. Tôi sẽ nghe máy. | will | am; going | Quyết định ngay lúc nói → will.
Don't worry, I ___ help you with your homework. | Đừng lo, mình sẽ giúp bạn làm bài. | will | am; going | Hứa hẹn, quyết định lúc nói → will.
They ___ going to play football after school. | Họ định chơi bóng đá sau giờ học. | are | is; will | they + are going to.
# medium
She ___ going to buy a new dress. | Cô ấy định mua váy mới. | is | are; will | she + is going to.
Maybe one day people ___ live on Mars. | Có lẽ một ngày con người sẽ sống trên sao Hỏa. | will | are; going | Dự đoán không chắc chắn → will.
___ it be cold tomorrow? | Ngày mai trời có lạnh không? | Will | Is; Going | Câu hỏi dự đoán: Will it be …?
I have bought some flour. I ___ bake a cake. | Mình đã mua bột. Mình định nướng bánh. | am going to | will to; going | Kế hoạch đã chuẩn bị trước → am going to.
# hard
Which sentence about the holidays is correct? | Câu nào về kỳ nghỉ là đúng? | We are going to travel to Spain. | We are going travel to Spain.; We will to travel to Spain. | going to + động từ, will + động từ không có to.
Which sentence means the same as „She will not come.“? | Câu nào cùng nghĩa với „She will not come.“? | She won't come. | She don't come.; She isn't come. | will not = won't.
Look! The baby ___ fall off the chair! | Nhìn kìa! Em bé sắp ngã khỏi ghế! | is going to | will be; goes | Có dấu hiệu rõ ràng ngay lúc này → is going to.
`),
  'ch9-redox': parseItems(`
# easy
Kovy dobře vedou… | Kim loại dẫn tốt… | elektrický proud a teplo | jen světlo; jen zvuk | Kim loại dẫn điện và dẫn nhiệt tốt.
Který kov na vlhkém vzduchu rezaví? | Kim loại nào bị gỉ trong không khí ẩm? | železo | zlato; platina | Sắt bị gỉ (rez), vàng và bạch kim không gỉ.
Hoření je reakce látky s… | Sự cháy là phản ứng của chất với… | kyslíkem | dusíkem; heliem | Cháy là phản ứng với oxy, tỏa nhiệt và ánh sáng.
# medium
Písek nebo deka hasí oheň hlavně tím, že zamezí přístupu… | Cát hoặc chăn dập lửa chủ yếu vì ngăn… | kyslíku | dusíku; vodíku | Không có oxy thì không cháy được.
Ze které slitiny mědi a cínu se odlévají zvony? | Chuông được đúc từ hợp kim nào của đồng và thiếc? | bronz | mosaz; ocel | Bronz = Cu + Sn. Mosaz = Cu + Zn, ocel = Fe + C.
Jak chráníme železné předměty před korozí? | Bảo vệ đồ sắt khỏi gỉ bằng cách nào? | natřeme je barvou nebo pozinkujeme | ponoříme je do slané vody; skladujeme je ve vlhku | Sơn hoặc mạ kẽm ngăn sắt tiếp xúc với nước và oxy.
Hliník se vyrábí z rudy, která se nazývá… | Nhôm được sản xuất từ quặng gọi là… | bauxit | hematit; magnetit | Bauxit là quặng nhôm. Hematit và magnetit là quặng sắt.
# hard
Při oxidaci látka elektrony… | Khi bị oxi hóa, chất… electron | odevzdává | přijímá; nemění | Oxi hóa là mất electron, khử là nhận electron.
Při redukci látka elektrony… | Khi bị khử, chất… electron | přijímá | odevzdává; nemění | Khử là nhận electron.
Ve vysoké peci se oxidy železa redukují hlavně pomocí… | Trong lò cao, oxit sắt bị khử chủ yếu nhờ… | koksu | písku; vody | Than cốc (uhlík) tạo CO, khử oxit sắt thành sắt.
`),
  'ex8-math': parseItems(`
# easy
Na parkovišti stojí auta a motorky, celkem 20 vozidel. Mají dohromady 64 kol. Kolik je na parkovišti aut? | Bãi đỗ có ô tô và xe máy, tổng 20 xe, 64 bánh. Có mấy ô tô? | 12 | 8; 16 | Nếu cả 20 là xe máy: 40 bánh. Thừa 24 bánh, mỗi ô tô thêm 2 → 12 ô tô.
# medium
Jana zaplatila za 3 sešity a 2 tužky 66 Kč. Sešit je o 7 Kč dražší než tužka. Kolik stojí jeden sešit? | Jana trả 66 Kč cho 3 vở và 2 bút chì. Vở đắt hơn bút 7 Kč. Một quyển vở giá bao nhiêu? | 16 Kč | 9 Kč; 14 Kč | 5 bút + 21 = 66 → bút 9 Kč, vở 9 + 7 = 16 Kč.
# hard
Obdélník má obvod 36 cm a jedna jeho strana je dvakrát delší než druhá. Jaký má obsah? | Hình chữ nhật chu vi 36 cm, một cạnh dài gấp đôi cạnh kia. Diện tích? | 72 cm² | 36 cm²; 81 cm² | 2 × (a + 2a) = 36 → a = 6, cạnh kia 12. S = 6 × 12 = 72 cm².
`),
  'ex6-math': parseItems(`
# easy
Průměr pěti čísel je 12. Po přidání šestého čísla je průměr 13. Jaké číslo jsme přidali? | Trung bình 5 số là 12. Thêm số thứ 6 thì trung bình là 13. Số thêm vào là? | 18 | 13; 14 | 6 × 13 − 5 × 12 = 78 − 60 = 18.
# medium
První čerpadlo napustí nádrž samo za 6 hodin, druhé samo za 3 hodiny. Za kolik hodin ji napustí obě společně? | Máy bơm 1 bơm đầy bể trong 6 giờ, máy 2 trong 3 giờ. Cả hai cùng bơm mất mấy giờ? | 2 h | 4,5 h; 3 h | Mỗi giờ: 1/6 + 1/3 = 1/2 bể → 2 giờ.
# hard
Cenu zboží nejprve zvýšili o 25 % a potom snížili o 20 %. Jaká je konečná cena ve srovnání s původní? | Giá tăng 25 % rồi giảm 20 %. Giá cuối so với ban đầu thế nào? | stejná jako původní | o 5 % vyšší; o 5 % nižší | 1,25 × 0,8 = 1 → bằng giá ban đầu.
`),
  'ex4-math': parseItems(`
# easy
Ve škole je 240 žáků, 15 % z nich dojíždí autobusem. Kolik žáků dojíždí? | Trường có 240 học sinh, 15 % đi xe buýt. Bao nhiêu em đi xe buýt? | 36 | 24; 32 | 240 × 0,15 = 36.
# medium
Řešte rovnici 3(x − 2) = x + 8. Kolik je x? | Giải phương trình 3(x − 2) = x + 8. x bằng? | 7 | 5; 3 | 3x − 6 = x + 8 → 2x = 14 → x = 7.
Pravoúhlý trojúhelník má odvěsny 9 cm a 12 cm. Jaký má obvod? | Tam giác vuông có hai cạnh góc vuông 9 cm và 12 cm. Chu vi? | 36 cm | 21 cm; 54 cm | Cạnh huyền √(81 + 144) = 15. Chu vi 9 + 12 + 15 = 36 cm.
# hard
Hrnek tvaru válce má vnitřní poloměr dna 3 cm a výšku 10 cm. Kolik cm³ vody se do něj vejde? (π ≈ 3,14) | Cốc hình trụ bán kính đáy trong 3 cm, cao 10 cm. Chứa được bao nhiêu cm³ nước? (π ≈ 3,14) | 282,6 cm³ | 94,2 cm³; 188,4 cm³ | V = π · r² · v = 3,14 · 9 · 10 = 282,6 cm³.
`),
}
