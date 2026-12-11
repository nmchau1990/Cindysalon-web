import { parseItems } from '../more/parse'

export default {
  'g1-shapes': parseItems(`
# easy
Kolik rohů mají dohromady obdélník a trojúhelník? | Hình chữ nhật và hình tam giác có tổng cộng mấy góc? | 7 | 6; 8 | 4 + 3 = 7.
Kolik stran mají dohromady obdélník a trojúhelník? | Hình chữ nhật và hình tam giác có tổng cộng mấy cạnh? | 7 | 6; 8 | 4 + 3 = 7.
# medium
Kolik obdélníků má dohromady 12 rohů? | Mấy hình chữ nhật thì có tổng cộng 12 góc? | 3 | 2; 4 | Mỗi hình chữ nhật có 4 góc: 4 + 4 + 4 = 12 → 3 hình.
O kolik víc stran mají dva čtverce než dva trojúhelníky? | Hai hình vuông có nhiều hơn hai hình tam giác mấy cạnh? | o 2 | o 1; o 3 | 4 + 4 = 8, 3 + 3 = 6, 8 − 6 = 2.
# hard
Kolik rohů mají dohromady dva čtverce, jeden trojúhelník a dva kruhy? | Hai hình vuông, một hình tam giác và hai hình tròn có tổng cộng mấy góc? | 11 | 9; 13 | 4 + 4 + 3 + 0 + 0 = 11 (hình tròn không có góc).
Kolik stran mají dohromady tři obdélníky a jeden trojúhelník? | Ba hình chữ nhật và một hình tam giác có tổng cộng mấy cạnh? | 15 | 14; 16 | 4 + 4 + 4 + 3 = 15.
`),
  'cz1-letters': parseItems(`
# easy
Kolik slabik má slovo „lampa“? | Từ „lampa“ (cái đèn) có mấy âm tiết? | 2 | 1; 3 | lam-pa → 2 âm tiết.
# medium
Jakým písmenem začíná slovo „sluníčko“? | Từ „sluníčko“ (mặt trời nhỏ) bắt đầu bằng chữ gì? | S | L; Z | s-l-u-n-í-č-k-o → chữ đầu là S.
Jakým písmenem končí slovo „vlak“? | Từ „vlak“ (tàu hỏa) kết thúc bằng chữ gì? | K | V; L | v-l-a-k → chữ cuối là K.
# hard
Kolik slabik má slovo „kukuřice“? | Từ „kukuřice“ (ngô) có mấy âm tiết? | 4 | 3; 5 | ku-ku-ři-ce → 4 âm tiết.
`),
  'cz2-vety': parseItems(`
# easy
Jaká je to věta? „Na zahradě kvetou růže.“ | Đây là loại câu gì? „Trong vườn hoa hồng đang nở.“ | oznamovací | tázací; přací | Câu kể lại sự việc, kết thúc bằng dấu chấm → câu trần thuật (oznamovací).
Jaké znaménko patří na konec? „Kam jdeš ☐“ | Cuối câu „Bạn đi đâu ☐“ cần dấu gì? | ? | .; ! | Câu hỏi bắt đầu bằng „Kam“ → dấu hỏi.
# medium
Jaká je to věta? „Umyj si ruce!“ | Đây là loại câu gì? „Rửa tay đi!“ | rozkazovací | přací; tázací | Câu ra lệnh, yêu cầu → câu mệnh lệnh (rozkazovací).
# hard
Jaká je to věta? „Ať se brzy uzdravíš!“ | Đây là loại câu gì? „Chúc bạn mau khỏi bệnh!“ | přací | rozkazovací; oznamovací | Câu bày tỏ lời chúc, mong ước (bắt đầu bằng „Ať“) → câu cầu mong (přací).
`),
  'cz2-names': parseItems(`
# easy
Které slovo je jméno dívky? | Từ nào là tên một bạn gái? | Jana | holka; sestra | Jana là tên riêng nên viết hoa, holka (cô bé) và sestra (chị/em gái) là danh từ chung.
# medium
Jak napíšeme na začátku slova „ostrava“ uprostřed věty? | Từ „ostrava“ (thành phố Ostrava) ở giữa câu viết hoa hay thường? | velké písmeno | malé písmeno | Ostrava là tên thành phố → tên riêng, luôn viết hoa.
# hard
Ve které větě je jméno řeky napsané správně? | Câu nào viết đúng tên con sông? | Přes Prahu teče Vltava. | Přes Prahu teče vltava.; Přes prahu teče Vltava. | Vltava (sông) và Praha (thành phố) đều là tên riêng → viết hoa.
`),
  'cz2-yi': parseItems(`
# easy
Doplň: š_roký | Điền i hay y: š_roký (rộng) | i | y; ý | Sau phụ âm mềm Š viết i.
# medium
Doplň: kr_sa | Điền i hay y: kr_sa (con chuột cống) | y | i; í | Sau phụ âm cứng R viết y.
# hard
Doplň: Na stole ležel č_stý ubrus. | Điền i hay y: Trên bàn có tấm khăn trải sạch sẽ. | i | y; ý | Sau phụ âm mềm Č viết i → čistý.
`),
  'cz3-druhy': parseItems(`
# easy
Jaký slovní druh je „tráva“? | „tráva“ (cỏ) là từ loại gì? | podstatné jméno | sloveso; přídavné jméno | Tên sự vật → danh từ.
Jaký slovní druh je „plave“? | „plave“ (bơi) là từ loại gì? | sloveso | podstatné jméno; přídavné jméno | Chỉ hoạt động → động từ.
# medium
Které slovo ve větě „Žlutý míč leží pod stolem.“ je přídavné jméno? | Trong câu „Quả bóng vàng nằm dưới gầm bàn.“ từ nào là tính từ? | žlutý | míč; leží | žlutý (màu vàng) trả lời câu hỏi jaký? → tính từ.
# hard
Které z těchto slov je sloveso: zahrada, kope, zelený? | Từ nào là động từ: zahrada, kope, zelený? | kope | zahrada; zelený | kope (đá) chỉ hoạt động → động từ. zahrada là danh từ, zelený là tính từ.
`),
  'cz3-pairs': parseItems(`
# easy
Doplň: hři_ (hřiby) | Điền chữ cuối: hři_ (nấm) – thử: hřiby | b | p; v | hřiby nghe rõ B → hřib.
# medium
Doplň: dra_ (draka) | Điền chữ cuối: dra_ (con rồng, con diều) – thử: draka | k | g; h | draka nghe rõ K → drak.
# hard
Doplň: chu_ (chuti) | Điền chữ cuối: chu_ (vị, khẩu vị) – thử: chuti | ť | ď; d | chuti nghe rõ T mềm → chuť.
`),
  'cz3-vyjm-b': parseItems(`
# easy
Doplň: Kob_la se pásla na louce. | Điền i hay y: Con ngựa cái gặm cỏ trên đồng. | y | i; í | kobyla là từ được liệt kê sau B → y.
# medium
Doplň: Dědeček sbírá b_linky na čaj. | Điền i hay y: Ông nhặt thảo mộc để pha trà. | y | i; í | bylinky họ hàng với từ liệt kê bylina → y.
# hard
Doplň: Ob_vatelé města slavili výročí. | Điền i hay y: Người dân thành phố kỷ niệm ngày lễ. | y | i; í | obyvatelé họ hàng với bydlet, obývat → y.
`),
  'v4-state': parseItems(`
# easy
Kolik barev má česká vlajka? | Quốc kỳ Séc có mấy màu? | 3 | 2; 4 | Trắng, đỏ và xanh dương → 3 màu.
# medium
Ve kterém městě sídlí Ústavní soud? | Tòa án Hiến pháp đặt ở thành phố nào? | v Brně | v Praze; v Ostravě | Tòa án Hiến pháp (cũng như Tòa án Tối cao) đặt tại Brno.
Kolik let musí být nejméně kandidátovi na prezidenta? | Ứng cử viên tổng thống phải ít nhất bao nhiêu tuổi? | 40 | 35; 30 | Theo Hiến pháp, tổng thống phải đủ 40 tuổi.
# hard
Od kolika let může být člověk zvolen poslancem? | Từ bao nhiêu tuổi một người có thể được bầu làm hạ nghị sĩ? | od 21 let | od 18 let; od 40 let | Đi bầu từ 18 tuổi, làm hạ nghị sĩ từ 21 tuổi, thượng nghị sĩ và tổng thống từ 40 tuổi.
`),
  'cz4-rod': parseItems(`
# easy
Jaký rod má podstatné jméno „pero“? | Danh từ „pero“ (bút) thuộc giống gì? | střední | mužský; ženský | to pero → giống trung.
# medium
Jaké číslo má slovo „okna“? | Từ „okna“ (những cửa sổ) ở số ít hay số nhiều? | množné | jednotné | okno → okna: nhiều cửa sổ → số nhiều.
# hard
Jaký rod má podstatné jméno „kámen“? | Danh từ „kámen“ (hòn đá) thuộc giống gì? | mužský | ženský; střední | ten kámen → giống đực.
`),
  'cz4-stavba': parseItems(`
# easy
Jaká je předpona ve slově „ukousnout“? | Tiền tố trong từ „ukousnout“ (cắn một miếng) là gì? | u | uk; kous | u (tiền tố) + kous (gốc) + nout.
# medium
Jaký je společný kořen slov: vlak, vlakový, vlakvedoucí? | Gốc chung của các từ: vlak, vlakový, vlakvedoucí là gì? | vlak | vla; vlako | Phần chung là „vlak“ (tàu hỏa).
# hard
Které slovo NENÍ příbuzné se slovem „sůl“? | Từ nào KHÔNG cùng họ với „sůl“ (muối)? | sova | solnička; solit | solnička (lọ muối), solit (rắc muối) cùng gốc sůl/sol; sova (con cú) thì không.
`),
  'cz5-pady': parseItems(`
# easy
V jakém pádě je „k mostu“? Napiš číslo 1–7. | „k mostu“ (đến cây cầu) ở cách mấy? | 3 | 2; 4 | k + komu? čemu? → cách 3.
# medium
V jakém pádě je „s kamarádkou“? Napiš číslo 1–7. | „s kamarádkou“ (với bạn gái) ở cách mấy? | 7 | 3; 6 | s + kým? čím? → cách 7.
V jakém pádě je „o babičce“? Napiš číslo 1–7. | „o babičce“ (về bà) ở cách mấy? | 6 | 3; 4 | o + kom? čem? → cách 6.
# hard
V jakém pádě je slovo „sestře“ ve větě „Koupil jsem dárek sestře.“? | Trong câu „Tôi mua quà cho chị gái.“ từ „sestře“ ở cách mấy? | 3 | 6; 2 | Koupil jsem dárek komu? → sestře → cách 3 (không có giới từ o/v/na nên không phải cách 6).
`),
  'cz5-shoda': parseItems(`
# easy
Doplň: Kamarádi na nás čekal_ před školou. | Điền i / y / a: Các bạn đợi chúng tôi trước cổng trường. | i | y; a | kamarádi – giống đực động vật/người → i.
# medium
Doplň: Okna byl_ otevřená. | Điền i / y / a: Các cửa sổ đã mở. | a | y; i | okna – giống trung số nhiều → a.
# hard
Doplň: Kočky a psi spal_ na koberci. | Điền i / y / a: Mèo và chó ngủ trên thảm. | i | y; a | Có psi (giống đực động vật) trong chủ ngữ → luôn i.
`),
  'en5-grammar': parseItems(`
# easy
Doplň: My friends ___ at the park. | Điền: My friends ___ at the park. (Các bạn tôi đang ở công viên.) | are | is; am | friends (số nhiều) → are.
# medium
Doplň: ___ he got a sister? | Điền: ___ he got a sister? (Cậu ấy có chị/em gái không?) | Has | Have; Is | he → Has he got…?
# hard
Doplň: Have we got any milk? Yes, we ___. | Điền: Have we got any milk? Yes, we ___. (Nhà mình còn sữa không? Còn.) | have | has; are | Câu hỏi Have we got…? → trả lời ngắn Yes, we have.
`),
  'en6-present': parseItems(`
# easy
My dad ___ coffee every morning. | Bố tôi uống cà phê mỗi sáng. | drinks | is drinking; drink | every morning (thói quen) → hiện tại đơn, he → drinks.
Listen! The baby ___. | Nghe kìa! Em bé đang khóc. | is crying | cries; cry | Listen! → đang xảy ra → tiếp diễn.
They ___ live in Brno. | Họ không sống ở Brno. | don't | doesn't; aren't | they → don't.
# medium
___ you play the piano? | Bạn có chơi đàn piano không? | Do | Does; Are | you → Do you…?
Be quiet! I ___ my homework. | Trật tự nào! Tôi đang làm bài tập. | am doing | do; does | Be quiet! → đang làm lúc nói → tiếp diễn.
Water ___ at 100 °C. | Nước sôi ở 100 °C. | boils | is boiling; boil | Sự thật luôn đúng → hiện tại đơn.
My brother ___ like vegetables. | Anh trai tôi không thích rau. | doesn't | don't; isn't | my brother = he → doesn't.
# hard
Why ___ you wearing a coat? It's warm. | Sao bạn lại mặc áo khoác? Trời ấm mà. | are | do; does | wearing (-ing) → tiếp diễn, cần are.
I ___ you are right. | Tôi nghĩ bạn đúng. | think | am thinking; thinks | think (cho rằng) là động từ trạng thái → không dùng tiếp diễn.
This soup ___ delicious. | Món súp này có vị rất ngon. | tastes | is tasting; taste | taste (có vị) là động từ trạng thái; soup = it → tastes.
`),
  'cz7-shoda': parseItems(`
# easy
Doplň: Lodě kotvil_ v přístavu. | Điền: Những con tàu neo đậu ở cảng. | y | i; a | loď – giống cái → kotvily.
Doplň: Telata se pásl_ na louce. | Điền: Những con bê gặm cỏ trên đồng. | a | y; i | tele – giống trung → pásla.
Doplň: Učitelé vysvětloval_ látku. | Điền: Các thầy giáo giảng bài. | i | y; a | učitelé – giống đực động vật → vysvětlovali.
# medium
Doplň: Lidé čekal_ na nádraží. | Điền: Mọi người chờ ở nhà ga. | i | y; a | lidé – giống đực động vật → čekali.
Doplň: Husy a kachny plaval_ na rybníce. | Điền: Ngỗng và vịt bơi trên ao. | y | i; a | Hai chủ ngữ đều giống cái → plavaly.
Doplň: Stoly a židle stál_ v řadě. | Điền: Bàn và ghế xếp thành hàng. | y | i; a | Giống đực bất động vật + giống cái → y.
Doplň: Rodiče odjel_ na hory. | Điền: Bố mẹ đã lên núi. | i | y; a | rodiče – giống đực động vật → odjeli.
# hard
Doplň: Psi a koťata si hrál_ na dvoře. | Điền: Chó và mèo con chơi ngoài sân. | i | y; a | Có chủ ngữ giống đực động vật (psi) → luôn i.
Doplň: Auta a kola stál_ před domem. | Điền: Ô tô và xe đạp đứng trước nhà. | a | y; i | Cả hai đều giống trung → a.
Doplň: Kuřata a slepice zobal_ zrní. | Điền: Gà con và gà mái mổ thóc. | y | a; i | Giống trung + giống cái (không có giống đực động vật) → y.
`),
  'en8-perfect': parseItems(`
# easy
They ___ visited London twice. | Họ đã đến London hai lần. | have | has; are | they → have.
I have ___ my keys. | Tôi bị mất chìa khóa rồi. | lost | lose; losed | lose → lost (động từ bất quy tắc).
He ___ never seen the sea. | Anh ấy chưa bao giờ nhìn thấy biển. | has | have; is | he → has.
# medium
I have ___ been to Spain, but I want to go there. | Tôi chưa từng đến Tây Ban Nha nhưng tôi muốn đến đó. | never | yet; ago | chưa bao giờ → never.
She has lived here ___ ten years. | Cô ấy đã sống ở đây được mười năm. | for | since; ago | Một khoảng thời gian → for.
We have known each other ___ we were children. | Chúng tôi quen nhau từ khi còn nhỏ. | since | for; ago | Mốc thời gian bắt đầu → since.
___ she ever eaten sushi? | Cô ấy đã bao giờ ăn sushi chưa? | Has | Have; Did | she → Has… ever…?
# hard
I ___ to Paris last summer. | Mùa hè năm ngoái tôi đã đi Paris. | went | have gone; have been | last summer (thời điểm cụ thể đã qua) → quá khứ đơn.
Where is Tom? He ___ to the shop. | Tom đâu rồi? Cậu ấy đã đi ra cửa hàng. | has gone | has been; have gone | has gone = đã đi và chưa về; has been = đã đi và đã quay về.
How long ___ you had this phone? | Bạn đã có chiếc điện thoại này bao lâu rồi? | have | did; are | How long + hiện tại hoàn thành: How long have you had…?
`),
  'de9-perfekt': parseItems(`
# easy
Ich habe Kaffee ___. (trinken) | Tôi đã uống cà phê. | getrunken | getrinkt; trinkte | trinken → getrunken (bất quy tắc).
Wir haben im Garten ___. (arbeiten) | Chúng tôi đã làm việc trong vườn. | gearbeitet | gearbeitt; arbeitet | arbeiten → gearbeitet (thêm -et vì gốc tận cùng bằng t).
Er ___ einen Film gesehen. | Anh ấy đã xem một bộ phim. | hat | ist; habe | sehen đi với haben, er → hat.
# medium
Sie ___ nach Hause gekommen. (ona) | Cô ấy đã về nhà. | ist | hat; sind | kommen (di chuyển) → sein, sie (cô ấy) → ist.
Ich bin früh ___. (aufstehen) | Tôi đã dậy sớm. | aufgestanden | aufgestehen; geaufstanden | Động từ tách: auf + ge + standen.
Hast du das Fenster ___? (öffnen) | Bạn đã mở cửa sổ chưa? | geöffnet | geöffnen; öffnet | öffnen → geöffnet.
Wir haben ein Geschenk ___. (kaufen) | Chúng tôi đã mua một món quà. | gekauft | gekaufen; kaufte | kaufen (có quy tắc) → gekauft.
# hard
Ich habe das Wort nicht ___. (verstehen) | Tôi đã không hiểu từ đó. | verstanden | geverstanden; verstehte | Tiền tố ver- không thêm ge-: verstehen → verstanden.
Er ___ den ganzen Tag zu Hause geblieben. | Anh ấy đã ở nhà cả ngày. | ist | hat; habe | bleiben đi với sein → ist geblieben.
Wann ___ du gestern eingeschlafen? | Hôm qua bạn ngủ thiếp đi lúc mấy giờ? | bist | hast; ist | einschlafen (thay đổi trạng thái) → sein, du → bist.
`),
  'ex8-math': parseItems(`
# easy
Do prázdného autobusu nastoupilo na první zastávce 17 lidí. Na druhé zastávce 9 lidí nastoupilo a 5 vystoupilo. Kolik lidí jelo dál? | Xe buýt trống. Trạm 1 có 17 người lên. Trạm 2 có 9 người lên và 5 người xuống. Còn bao nhiêu người trên xe? | 21 | 31; 26 | 17 + 9 − 5 = 21.
# medium
Čtverec má stejný obvod jako obdélník se stranami 12 cm a 4 cm. O kolik cm² je obsah čtverce větší než obsah obdélníku? | Hình vuông có chu vi bằng hình chữ nhật cạnh 12 cm và 4 cm. Diện tích hình vuông lớn hơn diện tích hình chữ nhật bao nhiêu cm²? | o 16 cm² | o 8 cm²; o 32 cm² | Chu vi 2 · (12 + 4) = 32 cm, cạnh vuông 8 cm, diện tích 64 cm². Hình chữ nhật 48 cm². 64 − 48 = 16.
Eva je o 3 roky starší než Hana. Před dvěma lety jim bylo dohromady 19 let. Kolik let je teď Haně? | Eva lớn hơn Hana 3 tuổi. Hai năm trước tổng tuổi hai bạn là 19. Hiện nay Hana bao nhiêu tuổi? | 10 | 8; 11 | Hiện nay tổng tuổi 19 + 2 + 2 = 23. Hana = (23 − 3) : 2 = 10.
# hard
Sešit stojí třikrát víc než tužka. Za 2 sešity a 5 tužek zaplatíme 77 Kč. Kolik stojí jeden sešit? | Vở đắt gấp 3 lần bút chì. 2 quyển vở và 5 bút chì giá 77 Kč. Một quyển vở giá bao nhiêu? | 21 Kč | 7 Kč; 14 Kč | 2 vở = 6 bút chì, tổng 11 bút chì = 77 Kč → bút chì 7 Kč, vở 21 Kč.
`),
  'ex6-math': parseItems(`
# easy
Kolik je 35 % z 240? | 35 % của 240 là bao nhiêu? | 84 | 72; 96 | 240 · 0,35 = 84.
# medium
Mapa má měřítko 1 : 20 000. Kolik centimetrů na mapě odpovídá skutečné vzdálenosti 1,6 km? | Bản đồ tỉ lệ 1 : 20 000. Khoảng cách thực 1,6 km ứng với bao nhiêu cm trên bản đồ? | 8 cm | 0,8 cm; 80 cm | 1,6 km = 160 000 cm, 160 000 : 20 000 = 8 cm.
# hard
Kniha po zdražení o 25 % stojí 300 Kč. O kolik korun zdražila? | Sau khi tăng giá 25 %, quyển sách giá 300 Kč. Sách đã tăng bao nhiêu Kč? | o 60 Kč | o 75 Kč; o 50 Kč | Giá cũ 300 : 1,25 = 240 Kč, tăng 300 − 240 = 60 Kč (không phải 25 % của 300).
`),
  'ex4-math': parseItems(`
# easy
Řešte rovnici: 6x − 4 = 3x + 11 | Giải phương trình: 6x − 4 = 3x + 11 | x = 5 | x = 3; x = 7 | 6x − 3x = 11 + 4 → 3x = 15 → x = 5.
# medium
Pravoúhlý trojúhelník má přeponu 17 cm a jednu odvěsnu 8 cm. Jaký je jeho obsah? | Tam giác vuông có cạnh huyền 17 cm, một cạnh góc vuông 8 cm. Diện tích là bao nhiêu? | 60 cm² | 68 cm²; 120 cm² | Cạnh còn lại √(17² − 8²) = √225 = 15 cm, diện tích 8 · 15 : 2 = 60 cm².
# hard
Ve třídě je 30 žáků. Na výlet jelo 80 % chlapců a 60 % dívek, celkem 21 žáků. Kolik dívek je ve třídě? | Lớp có 30 học sinh. 80 % bạn trai và 60 % bạn gái đi dã ngoại, tổng 21 bạn. Lớp có bao nhiêu bạn gái? | 15 | 12; 18 | Gọi số trai c: 0,8c + 0,6(30 − c) = 21 → 0,2c = 3 → c = 15, gái 30 − 15 = 15.
`),
}
