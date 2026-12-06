import { parseItems } from '../more/parse'

export default {
  'g1-shapes': parseItems(`
# easy
Který tvar nemá žádný roh? | Hình nào không có góc nào? | kruh | čtverec; trojúhelník | Hình tròn không có góc.
Jaký tvar má mince? | Đồng xu có hình gì? | kruh | čtverec; obdélník | Đồng xu tròn.
Který tvar má nejméně rohů: trojúhelník, čtverec, nebo obdélník? | Hình nào có ít góc nhất: tam giác, vuông hay chữ nhật? | trojúhelník | čtverec; obdélník | Tam giác có 3 góc, hai hình kia có 4.
# medium
Kolik rohů mají dohromady dva trojúhelníky? | Hai hình tam giác có tổng cộng mấy góc? | 6 | 5; 8 | 3 + 3 = 6.
Kolik stran mají dohromady čtverec a obdélník? | Hình vuông và hình chữ nhật có tổng cộng mấy cạnh? | 8 | 7; 6 | 4 + 4 = 8.
Kolik rohů mají dohromady dva kruhy? | Hai hình tròn có tổng cộng mấy góc? | 0 | 2; 4 | Hình tròn không có góc, 0 + 0 = 0.
# hard
Kolik stran mají dohromady tři trojúhelníky a jeden čtverec? | Ba hình tam giác và một hình vuông có tổng cộng mấy cạnh? | 13 | 12; 14 | 3 + 3 + 3 + 4 = 13.
Kolik rohů mají dohromady tři trojúhelníky? | Ba hình tam giác có tổng cộng mấy góc? | 9 | 6; 12 | 3 + 3 + 3 = 9.
Kolik trojúhelníků má dohromady 12 rohů? | Bao nhiêu hình tam giác có tổng cộng 12 góc? | 4 | 3; 6 | 12 : 3 = 4.
O kolik víc rohů má čtverec než trojúhelník? | Hình vuông có nhiều hơn hình tam giác mấy góc? | 1 | 2; 7 | 4 − 3 = 1.
`),
  'cz2-vety': parseItems(`
# easy
Jaká je to věta? „Maminka vaří oběd.“ | Đây là kiểu câu gì? „Mẹ nấu bữa trưa.“ | oznamovací | tázací; rozkazovací | Câu kể, cuối câu có dấu chấm.
Jaká je to věta? „Umíš plavat?“ | Đây là kiểu câu gì? „Bạn biết bơi không?“ | tázací | oznamovací; přací | Câu hỏi, cuối câu có dấu ?.
Jaká je to věta? „Sedni si!“ | Đây là kiểu câu gì? „Ngồi xuống!“ | rozkazovací | přací; tázací | „Sedni“ là thể mệnh lệnh → câu rozkazovací.
# medium
Jaké znaménko patří na konec? „Kolik je hodin ☐“ | Cuối câu đặt dấu gì? „Mấy giờ rồi ☐“ | ? | .; ! | Đây là câu hỏi nên đặt dấu ?.
Jaké znaménko patří na konec? „Dědeček čte noviny ☐“ | Cuối câu đặt dấu gì? „Ông đọc báo ☐“ | . | ?; , | Câu kể kết thúc bằng dấu chấm.
Jaká je to věta? „Kéž by už byly prázdniny!“ | Đây là kiểu câu gì? „Ước gì đã đến kỳ nghỉ hè!“ | přací | rozkazovací; tázací | „Kéž by“ diễn tả mong ước → câu přací.
Jaké znaménko patří na konec? „Podej mi tu knihu ☐“ | Cuối câu đặt dấu gì? „Đưa cho tôi cuốn sách đó ☐“ | ! | ?; , | Câu mệnh lệnh kết thúc bằng dấu !.
# hard
Která věta je tázací? | Câu nào là câu hỏi? | Přijdeš zítra? | Přijď zítra!; Kéž bys přišel zítra! | Câu hỏi có dấu ? ở cuối.
Která věta je přací? | Câu nào là câu cầu chúc? | Kéž by nepršelo! | Neprší.; Prší? | „Kéž by“ → câu přací.
Která věta je oznamovací? | Câu nào là câu kể? | Naše třída jede do zoo. | Jede naše třída do zoo?; Jeďte do zoo! | Câu kể thông báo một điều, cuối câu có dấu chấm.
`),
  'cz3-vyjm-b': parseItems(`
# easy
Doplň: ob_čej | Điền i hay y: ob_čej (phong tục) | y | i; í | obyčej là từ trong danh sách vyjmenovaná slova sau B → y.
Doplň: Bydlíme v novém b_tě. | Điền i hay y: Chúng tôi sống trong căn hộ mới. | y | i; ý | byt (căn hộ) là từ vyjmenované → y.
Doplň: b_linkový čaj | Điền i hay y: trà thảo mộc | y | i; í | bylinkový cùng họ với bylina → y.
# medium
Doplň: Z dortu nezb_l ani kousek. | Điền i hay y: Bánh không còn lại miếng nào. | y | i; í | nezbyl từ zbýt, cùng họ với být → y.
Doplň: b_strozraký | Điền i hay y: b_strozraký (mắt tinh) | y | i; í | bystrozraký cùng họ với bystrý → y.
Doplň: Přib_slav | Điền i hay y: Přib_slav (tên thành phố) | y | i; í | Přibyslav là từ trong danh sách vyjmenovaná slova sau B → y.
# hard
Doplň: b_cykl | Điền i hay y: b_cykl (xe đạp) | i | y; ý | bicykl là từ ngoại lai, không phải vyjmenované → i.
Doplň: Kluci se na hřišti b_li. | Điền i hay y: Các cậu bé đánh nhau trên sân. | i | y; í | bili = đánh nhau (từ bít) → i.
Doplň: Kluci b_li celé odpoledne na hřišti. | Điền i hay y: Các cậu bé đã ở sân chơi cả buổi chiều. | y | i; í | byli = đã ở (từ být) → y.
Které slovo je napsané správně? | Từ nào viết đúng chính tả? | kobyla | kobila; bistrý | kobyla và bystrý đều là vyjmenovaná slova → y.
`),
  'cz4-stavba': parseItems(`
# easy
Jaká je předpona ve slově „přinést“? | Tiền tố trong từ „přinést“ (mang đến) là gì? | při | p; nést | při- + nést.
Jaká je předpona ve slově „odnést“? | Tiền tố trong từ „odnést“ (mang đi) là gì? | od | o; nést | od- + nést.
Jaký je společný kořen slov: zub, zubní, zubař? | Gốc chung của các từ zub, zubní, zubař là gì? | zub | zu; ař | Phần giống nhau của các từ là zub.
# medium
Jaký je společný kořen slov: čaj, čajový, čajovna? | Gốc chung của các từ čaj, čajový, čajovna là gì? | čaj | ča; ovna | Phần giống nhau là čaj.
Jaká je přípona ve slově „rybář“? | Hậu tố trong từ „rybář“ (người đánh cá) là gì? | ář | ryb; r | ryb (gốc) + ář (hậu tố).
Které slovo nepatří mezi příbuzná slova: pták, ptačí, ptáček, pátek? | Từ nào không cùng họ: pták, ptačí, ptáček, pátek? | pátek | ptačí; ptáček | pátek (thứ Sáu) không liên quan đến pták (chim).
# hard
Jaká je koncovka ve slově „ženy“? | Đuôi biến cách trong từ „ženy“ là gì? | y | žen; ž | žen là gốc, y là đuôi biến cách.
Jaká je předpona ve slově „podzemní“? | Tiền tố trong từ „podzemní“ (dưới đất) là gì? | pod | po; zem | pod- + zem (gốc) + ní.
Které slovo má předponu vy-? | Từ nào có tiền tố vy-? | vyprávět | vydra; vysoký | vy- + právět, còn vydra (rái cá) và vysoký (cao) không có tiền tố.
Jaký je kořen slova „kamenný“? | Gốc của từ „kamenný“ (bằng đá) là gì? | kamen | kam; enný | kamen (gốc) + ný.
`),
  'en5-grammar': parseItems(`
# easy
Doplň: We ___ got a big garden. | Điền: Chúng tôi có một khu vườn lớn. | have | has; are | Chủ ngữ we → have got.
Doplň: The cats ___ black. | Điền: Những con mèo màu đen. | are | is; am | Chủ ngữ số nhiều → are.
Doplň: Hello, I ___ Lucy. | Điền: Xin chào, tôi là Lucy. | am | is; are | Chủ ngữ I → am.
# medium
Doplň: My sister ___ got long hair. | Điền: Chị tôi có tóc dài. | has | have; is | Chủ ngữ ngôi 3 số ít → has got.
Doplň: ___ your dad a teacher? | Điền: Bố bạn là giáo viên à? | Is | Are; Has | Chủ ngữ ngôi 3 số ít, động từ to be → Is.
Doplň: We ___ not at school today. | Điền: Hôm nay chúng tôi không ở trường. | are | is; am | Chủ ngữ we → are not.
Doplň: He hasn't ___ a phone. | Điền: Cậu ấy không có điện thoại. | got | get; have | Phủ định: hasn't got.
# hard
Doplň: ___ your friends got a dog? | Điền: Các bạn của bạn có chó không? | Have | Has; Are | Chủ ngữ số nhiều → Have … got?
Doplň: Is she your teacher? Yes, she ___. | Điền câu trả lời ngắn: Cô ấy là giáo viên của bạn à? Vâng, đúng vậy. | is | has; does | Trả lời ngắn với to be: Yes, she is.
Doplň: Has he got a bike? No, he ___. | Điền câu trả lời ngắn: Cậu ấy có xe đạp không? Không. | hasn't | isn't; haven't | Câu hỏi has got → No, he hasn't.
`),
  'pp6-cell': parseItems(`
# easy
Co mají všechny buňky na povrchu? | Mọi tế bào đều có gì ở bề mặt? | cytoplazmatickou membránu | chloroplasty; vakuolu | Màng tế bào bao quanh mọi tế bào.
Fotosyntéza probíhá v… | Quang hợp diễn ra trong… | chloroplastech | mitochondriích; jádře | Lục lạp (chloroplast) chứa chất diệp lục.
Kvasinky jsou… | Nấm men là… | houby | bakterie; viry | Nấm men là nấm đơn bào.
# medium
Bakterie nemají… | Vi khuẩn không có… | jádro | buněčnou membránu; cytoplazmu | Vi khuẩn không có nhân thật, chất di truyền nằm trong tế bào chất.
Mitochondrie v buňce slouží k… | Ti thể trong tế bào dùng để… | uvolňování energie | fotosyntéze; ukládání dědičné informace | Ti thể là nơi hô hấp tế bào, giải phóng năng lượng.
Velká vakuola je typická pro buňku… | Không bào lớn là đặc trưng của tế bào… | rostlinnou | živočišnou; bakteriální | Tế bào thực vật có không bào lớn chứa dịch.
Proti virovým onemocněním se chráníme hlavně… | Phòng bệnh do virus chủ yếu bằng… | očkováním | antibiotiky; kvasinkami | Vắc-xin giúp phòng bệnh do virus, kháng sinh không tác dụng lên virus.
# hard
Které onemocnění způsobují bakterie? | Bệnh nào do vi khuẩn gây ra? | tuberkulóza | chřipka; spalničky | Lao do vi khuẩn, cúm và sởi do virus.
Bakterie se rozmnožují… | Vi khuẩn sinh sản bằng… | dělením | pučením; semeny | Vi khuẩn sinh sản bằng cách phân đôi.
Sinice se od ostatních bakterií liší tím, že… | Vi khuẩn lam khác các vi khuẩn khác ở chỗ… | provádějí fotosyntézu | mají jádro; jsou mnohobuněčné rostliny | Vi khuẩn lam có thể quang hợp.
`),
  'd7-lucemburk': parseItems(`
# easy
Karel IV. byl synem… | Karel IV. là con trai của… | Jana Lucemburského | Václava IV.; Přemysla Otakara II. | Cha của Karel IV. là vua Jan Lucemburský.
Karlův most nahradil starší… | Cầu Karl thay thế cây cầu cũ nào? | Juditin most | Nuselský most; Negrelliho viadukt | Cầu Judita bị lũ cuốn năm 1342.
Posledním Přemyslovcem na českém trůnu byl… | Vị vua cuối cùng của dòng Přemysl là… | Václav III. | Václav II.; Přemysl Otakar I. | Václav III. bị ám sát năm 1306.
# medium
Jan Lucemburský padl v bitvě u… | Jan Lucemburský tử trận trong trận… | Kresčaku | Moravského pole; Lipan | Trận Crécy (Kresčak) năm 1346.
Přemysl Otakar II. zahynul v bitvě na… | Přemysl Otakar II. tử trận trong trận… | Moravském poli | Bílé hoře; u Kresčaku | Trận Moravské pole năm 1278.
Karel IV. založil v Praze… | Karel IV. lập ra khu nào ở Praha? | Nové Město | Malou Stranu; Pražský hrad | Nové Město pražské được lập năm 1348.
Husité dostali jméno podle… | Phái Hussite được đặt tên theo… | Jana Husa | Jana Žižky; Karla IV. | Theo tên nhà cải cách Jan Hus.
# hard
Bitva u Lipan proběhla roku… | Trận Lipany diễn ra năm… | 1434 | 1415; 1420 | Năm 1434 phái husité cấp tiến bị đánh bại ở Lipany.
Karel IV. byl korunován římským císařem roku… | Karel IV. đăng quang hoàng đế La Mã năm… | 1355 | 1348; 1378 | Năm 1355 tại Roma.
Václav II. nechal razit… | Václav II. cho đúc… | pražské groše | zlaté koruny; tolary | Đồng groš Praha được đúc từ năm 1300.
`),
  'pp8-organs': parseItems(`
# easy
Kolik komor má lidské srdce? | Tim người có mấy tâm thất? | 2 | 4; 1 | Tim có 2 tâm nhĩ và 2 tâm thất.
Kde začíná trávení? | Tiêu hóa bắt đầu ở đâu? | v ústech | v žaludku; v tlustém střevě | Thức ăn được nhai và trộn nước bọt trong miệng.
Vzduch do plic vede… | Không khí vào phổi qua… | průdušnice | jícen; močovod | Khí quản dẫn không khí xuống phổi.
# medium
Krevní destičky slouží k… | Tiểu cầu dùng để… | srážení krve | přenosu kyslíku; obraně proti bakteriím | Tiểu cầu giúp đông máu.
Cévy, které vedou krev do srdce, jsou… | Mạch dẫn máu về tim là… | žíly | tepny; vlásečnice | Tĩnh mạch đưa máu về tim.
Žluč vytváří… | Mật được tạo ra bởi… | játra | slinivka břišní; žaludek | Gan sản xuất mật.
Hlavní dýchací sval je… | Cơ hô hấp chính là… | bránice | srdce; biceps | Cơ hoành co giãn giúp thở.
# hard
Které cévy vedou okysličenou krev z plic do srdce? | Mạch nào dẫn máu giàu oxy từ phổi về tim? | plicní žíly | plicní tepny; horní dutá žíla | Tĩnh mạch phổi mang máu giàu oxy về tâm nhĩ trái.
Ve kterém orgánu pomáhá trávit bílkoviny kyselina chlorovodíková? | Axit clohydric giúp tiêu hóa protein ở cơ quan nào? | v žaludku | v jícnu; v tlustém střevě | Dạ dày tiết axit HCl và pepsin.
Ve které části trávicí soustavy se vstřebává hlavně voda? | Nước được hấp thụ chủ yếu ở phần nào của ống tiêu hóa? | v tlustém střevě | v jícnu; v žaludku | Ruột già hấp thụ nước.
`),
  'f9-svetlo': parseItems(`
# easy
Co je zdrojem světla? | Cái gì là nguồn sáng? | Slunce | Měsíc; zrcadlo | Mặt Trời tự phát sáng, Mặt Trăng chỉ phản chiếu.
Rovinné zrcadlo vytváří obraz… | Gương phẳng tạo ảnh… | stejně velký | zvětšený; zmenšený | Ảnh qua gương phẳng bằng vật.
Spojka je čočka, která je uprostřed… | Thấu kính hội tụ ở giữa… | silnější než na okrajích | tenčí než na okrajích; stejně silná jako na okrajích | Thấu kính hội tụ dày ở giữa.
# medium
Krátkozrakost se koriguje… | Cận thị được điều chỉnh bằng… | rozptylkou | spojkou; rovinným zrcadlem | Cận thị đeo kính phân kỳ.
Úhel odrazu je 25°. Jaký je úhel dopadu? | Góc phản xạ 25°. Góc tới là bao nhiêu? | 25° | 65°; 50° | Góc tới bằng góc phản xạ.
Světlo přechází ze vzduchu do vody. Lomí se… | Ánh sáng đi từ không khí vào nước thì khúc xạ… | ke kolmici | od kolmice; vůbec ne | Vào môi trường chiết quang hơn → lệch về phía pháp tuyến.
Zatmění Měsíce nastane, když je… | Nguyệt thực xảy ra khi… | Země mezi Sluncem a Měsícem | Měsíc mezi Sluncem a Zemí; Slunce mezi Zemí a Měsícem | Bóng Trái Đất che Mặt Trăng.
# hard
Světlo ze Slunce letí k Zemi asi… | Ánh sáng từ Mặt Trời đến Trái Đất mất khoảng… | 8 minut | 8 sekund; 8 hodin | 150 triệu km : 300 000 km/s ≈ 500 s ≈ 8 phút.
Spojka má ohniskovou vzdálenost 0,5 m. Jaká je její optická mohutnost? | Thấu kính hội tụ tiêu cự 0,5 m. Độ tụ bằng bao nhiêu? | 2 D | 0,5 D; 5 D | φ = 1 : f = 1 : 0,5 = 2 D.
Jaká je ohnisková vzdálenost čočky s optickou mohutností 4 D? | Thấu kính có độ tụ 4 D thì tiêu cự bao nhiêu? | 25 cm | 4 cm; 40 cm | f = 1 : 4 = 0,25 m = 25 cm.
`),
  'ex8-math': parseItems(`
# easy
Sešit stojí 18 Kč a pero o 7 Kč víc. Kolik zaplatíme za 3 sešity a 2 pera? | Vở giá 18 Kč, bút đắt hơn 7 Kč. Mua 3 vở và 2 bút hết bao nhiêu? | 104 Kč | 93 Kč; 118 Kč; 79 Kč | Bút 25 Kč, 3 · 18 + 2 · 25 = 54 + 50 = 104 Kč.
# hard
Zahrada tvaru obdélníku má rozměry 24 m a 15 m. Po jejím obvodu stojí sloupky plotu vždy po 3 m, i v rozích. Kolik je sloupků? | Vườn hình chữ nhật 24 m × 15 m. Cột hàng rào đặt cách nhau 3 m quanh vườn, kể cả ở góc. Có bao nhiêu cột? | 26 | 25; 27; 30 | Chu vi 2 · (24 + 15) = 78 m, đường khép kín nên số cột = 78 : 3 = 26.
`),
  'ex6-math': parseItems(`
# easy
Jaké číslo je o 30 % větší než 60? | Số nào lớn hơn 60 là 30 %? | 78 | 18; 80; 90 | 30 % của 60 là 18, 60 + 18 = 78.
# hard
Obdélník má strany v poměru 3 : 5 a obvod 64 cm. Jaký je jeho obsah? | Hình chữ nhật có các cạnh tỉ lệ 3 : 5, chu vi 64 cm. Diện tích là bao nhiêu? | 240 cm² | 192 cm²; 256 cm²; 60 cm² | Nửa chu vi 32 cm, 32 : 8 = 4, cạnh 12 cm và 20 cm, 12 · 20 = 240 cm².
`),
  'ex4-math': parseItems(`
# easy
Kolik je 15 % z 240? | 15 % của 240 là bao nhiêu? | 36 | 24; 30; 40 | 240 · 0,15 = 36.
Řešte rovnici: 5x − 7 = 2x + 8 | Giải phương trình: 5x − 7 = 2x + 8 | x = 5 | x = 1; x = −5; x = 3 | 5x − 2x = 8 + 7, 3x = 15, x = 5.
# medium
Kužel má poloměr podstavy 3 cm a výšku 4 cm. Jak dlouhá je jeho strana (površka)? | Hình nón bán kính đáy 3 cm, chiều cao 4 cm. Đường sinh dài bao nhiêu? | 5 cm | 7 cm; 12 cm; 25 cm | Pythagoras: √(3² + 4²) = √25 = 5 cm.
Kolo stojí po slevě 25 % 9 000 Kč. Kolik stálo před slevou? | Xe đạp sau khi giảm 25 % giá 9 000 Kč. Giá trước khi giảm là bao nhiêu? | 12 000 Kč | 11 250 Kč; 6 750 Kč; 12 500 Kč | 9 000 Kč là 75 %, 9 000 : 0,75 = 12 000 Kč.
# hard
Obvod kruhu je 31,4 cm. Jaký je jeho obsah? (π ≐ 3,14) | Chu vi hình tròn 31,4 cm. Diện tích bằng bao nhiêu? (π ≐ 3,14) | 78,5 cm² | 31,4 cm²; 15,7 cm²; 314 cm² | r = 31,4 : (2 · 3,14) = 5 cm, S = 3,14 · 5² = 78,5 cm².
Součet tří po sobě jdoucích lichých čísel je 75. Jaké je největší z nich? | Tổng ba số lẻ liên tiếp là 75. Số lớn nhất là bao nhiêu? | 27 | 23; 25; 29 | Số giữa 75 : 3 = 25, ba số 23, 25, 27.
`),
}
