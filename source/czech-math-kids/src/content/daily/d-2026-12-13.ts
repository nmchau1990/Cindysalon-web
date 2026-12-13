import { parseItems } from '../more/parse'

export default {
  'g1-shapes': parseItems(`
# easy
Kolik rohů mají dohromady tři obdélníky? | Ba hình chữ nhật có tổng cộng mấy góc? | 12 | 9; 16 | 4 + 4 + 4 = 12.
Kolik stran mají dohromady dva obdélníky a jeden čtverec? | Hai hình chữ nhật và một hình vuông có tổng cộng mấy cạnh? | 12 | 10; 14 | 4 + 4 + 4 = 12.
# medium
Kolik čtverců má dohromady 16 stran? | Mấy hình vuông thì có tổng cộng 16 cạnh? | 4 | 3; 5 | Mỗi hình vuông 4 cạnh: 4 + 4 + 4 + 4 = 16 → 4 hình.
O kolik víc rohů mají tři čtverce než tři trojúhelníky? | Ba hình vuông có nhiều hơn ba hình tam giác mấy góc? | o 3 | o 1; o 4 | 12 − 9 = 3.
# hard
Kolik stran mají dohromady čtyři trojúhelníky a dva obdélníky? | Bốn hình tam giác và hai hình chữ nhật có tổng cộng mấy cạnh? | 20 | 18; 22 | 3 · 4 = 12, 4 · 2 = 8, 12 + 8 = 20.
`),
  'p1-family': parseItems(`
# easy
Čím si myjeme ruce? | Ta rửa tay bằng gì? | mýdlem | hřebenem; polštářem | Rửa tay bằng xà phòng (mýdlo).
Kam si pověsíme bundu, když přijdeme domů? | Về nhà ta treo áo khoác ở đâu? | na věšák | do lednice; pod postel | Áo khoác treo lên móc (věšák).
# medium
Dcera tvých rodičů, která nejsi ty, je tvoje… | Con gái của bố mẹ em (không phải em) là… | sestra | teta; sestřenice | Đó là chị/em gái (sestra).
Manželka tvého strýce je tvoje… | Vợ của chú/bác em là… | teta | babička; sestřenice | Vợ của chú/bác cũng gọi là teta (cô/thím).
# hard
Maminka tvé babičky je tvoje… | Mẹ của bà em là… | prababička | teta; sestřenice | Mẹ của bà = cụ bà (prababička).
`),
  'g2-units': parseItems(`
# easy
6 m 30 cm = ? cm | 6 m 30 cm = ? cm | 630 | 6300; 63 | 6 m = 600 cm, 600 + 30 = 630 cm.
Kolik centimetrů má půl metru? | Nửa mét bằng bao nhiêu xăng-ti-mét? | 50 | 5; 500 | 1 m = 100 cm, nửa = 50 cm.
# medium
V každé ze 5 lahví jsou 2 litry vody. Kolik litrů je to dohromady? | Mỗi chai trong 5 chai có 2 lít nước. Tổng cộng bao nhiêu lít? | 10 l | 7 l; 12 l | 2 + 2 + 2 + 2 + 2 = 10 lít.
# hard
Maminka měla 10 litrů vody. Nalila 2 litry do konvice a 3 litry do hrnce. Kolik litrů jí zbylo? | Mẹ có 10 lít nước, rót 2 lít vào ấm và 3 lít vào nồi. Còn lại bao nhiêu lít? | 5 l | 6 l; 4 l | 10 − 2 − 3 = 5 lít.
`),
  'cz2-yi': parseItems(`
# easy
Doplň: r_že | Điền i hay ý: r_že (gạo) | ý | í; i | Sau phụ âm cứng R viết y/ý → rýže.
Doplň: ž_t | Điền í hay ý: ž_t (sống) | í | ý; y | Sau phụ âm mềm Ž viết i/í → žít.
# medium
Doplň: Jirka r_je na zahradě záhon. | Điền i hay y: Jirka đang xới luống trong vườn. | y | i; í | Sau phụ âm cứng R viết y → ryje.
`),
  'cz2-vety': parseItems(`
# easy
Jaká je to věta? „Tatínek opravuje kolo.“ | Đây là loại câu gì? „Bố đang sửa xe đạp.“ | oznamovací | tázací; rozkazovací | Câu kể sự việc, kết thúc bằng dấu chấm → câu trần thuật.
# medium
Jaké znaménko patří na konec? „Kdy začíná film ☐“ | Cuối câu đặt dấu gì? „Mấy giờ phim bắt đầu ☐“ | ? | .; ! | Câu hỏi (bắt đầu bằng Kdy) → dấu hỏi.
# hard
Jaká je to věta? „Kéž by dědeček přijel na Vánoce!“ | Đây là loại câu gì? „Ước gì ông đến dịp Giáng sinh!“ | přací | rozkazovací; tázací | Câu bắt đầu bằng Kéž by… thể hiện mong ước → câu cầu chúc (přací).
`),
  'cz3-pairs': parseItems(`
# easy
Doplň: kra_ (krabi) | Điền chữ cuối: kra_ (con cua) – thử: krabi | b | p; v | krabi nghe rõ B → krab.
Doplň: pra_ (prachu) | Điền chữ cuối: pra_ (bụi) – thử: prachu | ch | h; k | prachu nghe rõ CH → prach.
# medium
Doplň: vě_ (věže) | Điền chữ cuối: vě_ (tòa tháp) – thử: věže | ž | š; z | věže nghe rõ Ž → věž.
# hard
Doplň: Na poli stál velký sto_ sena. (stohy) | Điền chữ: Trên cánh đồng có một đống rơm lớn. – thử: stohy | h | ch; k | stohy nghe rõ H → stoh.
`),
  'cz3-druhy': parseItems(`
# easy
Jaký slovní druh je „chodí“? | „chodí“ (đi bộ) là từ loại gì? | sloveso | podstatné jméno; přídavné jméno | Chỉ hoạt động → động từ.
# medium
Které z těchto slov je přídavné jméno: řeka, studená, teče? | Từ nào là tính từ: řeka, studená, teče? | studená | řeka; teče | studená (lạnh) chỉ tính chất → tính từ.
# hard
Které slovo ve větě „Starý dědeček sedí na lavičce.“ je přídavné jméno? | Trong câu „Ông cụ già ngồi trên ghế băng“, từ nào là tính từ? | starý | dědeček; sedí | starý (già) trả lời câu hỏi jaký? → tính từ.
`),
  'cz3-vyjm-b': parseItems(`
# easy
Doplň: b_strost | Điền i hay y: b_strost (sự nhanh nhẹn) | y | i; í | Họ hàng với bystrý (từ được liệt kê sau B) → y.
# medium
Doplň: V sobotu jsme b_li na výletě. | Điền i hay y: Thứ bảy chúng tôi đã đi dã ngoại. | y | i; í | byli từ động từ být (thì, là, ở) → y.
# hard
Doplň: Kovář b_l kladivem do železa. | Điền i hay y: Người thợ rèn đập búa vào sắt. | i | y; í | bil từ động từ bít (đánh, đập) – không phải từ liệt kê → i.
`),
  'cz4-slovesa': parseItems(`
# easy
V jakém čase je sloveso „hrál“? | Động từ „hrál“ ở thì nào? | minulý | přítomný; budoucí | hrál = đã chơi → thì quá khứ.
Urči osobu a číslo: „hrajeme“ | Xác định ngôi và số: „hrajeme“ | 1. osoba, číslo množné | 3. osoba, číslo jednotné; 2. osoba, číslo množné | my hrajeme – ngôi 1 số nhiều.
# medium
V jakém čase je sloveso „poletíme“? | Động từ „poletíme“ ở thì nào? | budoucí | přítomný; minulý | poletíme = chúng ta sẽ bay → thì tương lai.
# hard
Urči osobu a číslo: „spíte“ | Xác định ngôi và số: „spíte“ | 2. osoba, číslo množné | 1. osoba, číslo množné; 3. osoba, číslo jednotné | vy spíte – ngôi 2 số nhiều.
`),
  'cz4-rod': parseItems(`
# easy
Jaký rod má podstatné jméno „hruška“? | Danh từ „hruška“ (quả lê) thuộc giống gì? | ženský | mužský; střední | ta hruška → giống cái.
# medium
Jaký rod má podstatné jméno „nádraží“? | Danh từ „nádraží“ (nhà ga) thuộc giống gì? | střední | mužský; ženský | to nádraží → giống trung.
# hard
Jaký rod má podstatné jméno „čaj“? | Danh từ „čaj“ (trà) thuộc giống gì? | mužský | ženský; střední | ten čaj → giống đực.
`),
  'v4-state': parseItems(`
# easy
Kde sídlí vláda České republiky? | Chính phủ Séc đặt trụ sở ở đâu? | ve Strakově akademii v Praze | na Pražském hradě; v Brně | Chính phủ họp ở Strakova akademie (Praha). Pražský hrad là nơi của Tổng thống.
# medium
Kolik let musí mít nejméně kandidát do Senátu? | Ứng viên Thượng viện phải ít nhất bao nhiêu tuổi? | 40 | 18; 21 | Thượng nghị sĩ từ 40 tuổi, hạ nghị sĩ từ 21 tuổi.
# hard
Na kolik let se volí zastupitelstvo obce? | Hội đồng xã/thành phố được bầu cho mấy năm? | na 4 roky | na 6 let; na 2 roky | Bầu cử hội đồng xã tổ chức 4 năm một lần.
`),
  'cz5-shoda': parseItems(`
# easy
Doplň: Kachny plaval_ po rybníku. | Điền i / y / a: Đàn vịt bơi trên ao. | y | i; a | kachny – giống cái → y.
Doplň: Muži stavěl_ nový dům. | Điền i / y / a: Những người đàn ông xây nhà mới. | i | y; a | muži – giống đực chỉ người → i.
# medium
Doplň: Telefony zvonil_ celé dopoledne. | Điền i / y / a: Điện thoại reo cả buổi sáng. | y | i; a | telefony – giống đực bất động vật → y.
# hard
Doplň: Dědeček a babička seděl_ na lavičce. | Điền i / y / a: Ông và bà ngồi trên ghế băng. | i | y; a | Có chủ ngữ giống đực chỉ người (dědeček) → i.
`),
  'cz5-pady': parseItems(`
# easy
V jakém pádě je „bez vody“? Napiš číslo 1–7. | „bez vody“ (không có nước) ở cách mấy? | 2 | 4; 7 | bez + koho? čeho? → cách 2.
# medium
V jakém pádě je slovo „kamarádce“ ve větě „Napsala jsem dopis kamarádce.“? | Từ „kamarádce“ trong câu „Tôi viết thư cho bạn gái.“ ở cách mấy? | 3 | 6; 2 | Viết thư cho ai? komu? → cách 3.
# hard
V jakém pádě je „mezi stromy“? Napiš číslo 1–7. | „mezi stromy“ (giữa những cái cây) ở cách mấy? | 7 | 4; 1 | Ở đâu? mezi kým? čím? → cách 7 số nhiều.
`),
  'en5-grammar': parseItems(`
# easy
Doplň: My uncle ___ a farmer. | Điền: My uncle ___ a farmer. (Chú tôi là nông dân.) | is | are; am | uncle (số ít) → is.
# medium
Doplň: ___ your grandma got a garden? | Điền: ___ your grandma got a garden? (Bà bạn có vườn không?) | Has | Have; Is | grandma (ngôi 3 số ít) → Has … got.
# hard
Doplň: Are your brothers at home? No, they ___. | Điền: Are your brothers at home? No, they ___. | aren't | isn't; haven't | Hỏi bằng Are → trả lời No, they aren't.
`),
  'pp6-fungi': parseItems(`
# easy
Kterou houbu běžně kupujeme v obchodě? | Loại nấm nào thường mua ở cửa hàng? | žampion | muchomůrka zelená; hřib satan | Nấm mỡ (žampion) được trồng để bán.
Houby se rozmnožují… | Nấm sinh sản bằng… | výtrusy | semeny; cibulkami | Nấm sinh sản bằng bào tử (výtrusy).
Muchomůrka červená je… | Nấm đỏ chấm trắng (muchomůrka červená) là… | jedovatá | jedlá; neškodná | Nấm muchomůrka červená có độc, không được ăn.
Proč nesbíráme houby, které neznáme? | Vì sao không hái nấm mà mình không biết? | mohou být jedovaté | jsou vždy moc malé; rychle zvadnou | Nấm lạ có thể có độc, thậm chí gây chết người.
# medium
Kvasinky se rozmnožují… | Nấm men sinh sản bằng… | pučením | semeny; hlízami | Nấm men nảy chồi (pučení).
Proč houby nemohou provádět fotosyntézu? | Vì sao nấm không quang hợp được? | nemají chlorofyl | nemají kořeny; rostou jen v noci | Nấm không có diệp lục.
Plodnice hřibu se skládá z klobouku a… | Thể quả của nấm hřib gồm mũ và… | třeně | podhoubí; kořene | Thể quả = mũ (klobouk) + thân (třeň).
# hard
Kde vznikají výtrusy u hřibu? | Ở nấm hřib, bào tử hình thành ở đâu? | v rourkách na spodní straně klobouku | v třeni; v podhoubí | Mặt dưới mũ nấm hřib có các ống nhỏ (rourky) chứa bào tử.
Houby, které rozkládají odumřelé listy a dřevo, jsou v přírodě… | Nấm phân hủy lá và gỗ mục, trong tự nhiên đóng vai trò… | rozkladači | producenti; býložravci | Chúng là sinh vật phân giải.
Soužití houby s kořeny stromu se nazývá… | Nấm sống chung với rễ cây gọi là… | mykorhiza | fotosyntéza; parazitismus | Mykorhiza – nấm rễ, cả hai cùng có lợi.
`),
  'pp7-birds': parseItems(`
# easy
Který pták nelétá? | Loài chim nào không bay được? | pštros | vrabec; čáp | Đà điểu (pštros) chạy nhanh nhưng không bay.
Čáp bílý na zimu… | Cò trắng vào mùa đông… | odlétá do Afriky | spí v dutině stromu; zůstává v Česku | Cò là chim di cư, bay sang châu Phi.
Ptáci se rozmnožují tak, že… | Chim sinh sản bằng cách… | kladou vejce | rodí živá mláďata; se dělí | Chim đẻ trứng.
Ptáci nemají zuby, potravu uchopují… | Chim không có răng, chúng lấy thức ăn bằng… | zobákem | drápy na křídlech; jazykem | Chim dùng mỏ (zobák).
# medium
Ptáci mají tělesnou teplotu… | Chim có thân nhiệt… | stálou | proměnlivou podle okolí; stejnou jako plazi | Chim là động vật hằng nhiệt.
Ve kterém orgánu si ptáci ukládají a změkčují potravu? | Chim chứa và làm mềm thức ăn ở cơ quan nào? | ve voleti | v kloace; v průdušnici | Diều (vole) chứa và làm mềm thức ăn.
Ptačí vejce je chráněno… | Trứng chim được bảo vệ bởi… | vápenitou skořápkou | šupinami; srstí | Vỏ trứng bằng đá vôi (canxi cacbonat).
Ptáci dýchají… | Chim thở bằng… | plícemi se vzdušnými vaky | žábrami; kůží | Phổi kèm túi khí giúp thở khi bay.
# hard
Mláďata, která se líhnou holá a slepá a rodiče je krmí v hnízdě, se nazývají… | Chim non nở ra trụi lông, mù và được bố mẹ mớm trong tổ gọi là… | krmivá | nekrmivá; dravá | Ví dụ sáo đen (kos) – chim non krmivá; gà con thì nekrmivá.
Kos a vrabec patří mezi… | Sáo đen và chim sẻ thuộc nhóm… | pěvce | dravce; vrubozobé | Chúng là chim biết hót (pěvci).
`),
  'pp8-mammals': parseItems(`
# easy
Kráva patří mezi… | Bò thuộc nhóm… | sudokopytníky | šelmy; hlodavce | Bò có móng chẵn → guốc chẵn.
Kočka domácí patří mezi… | Mèo nhà thuộc nhóm… | šelmy | hlodavce; sudokopytníky | Mèo là thú ăn thịt (šelma).
Srst savců slouží hlavně k… | Lông mao của thú chủ yếu để… | udržení tělesného tepla | dýchání; létání | Bộ lông giữ ấm cơ thể.
Myš domácí patří mezi… | Chuột nhà thuộc nhóm… | hlodavce | šelmy; hmyzožravce | Chuột là loài gặm nhấm.
# medium
Velryba dýchá… | Cá voi thở bằng… | plícemi | žábrami; kůží | Cá voi là thú, thở bằng phổi.
Zajíc patří mezi… | Thỏ rừng thuộc nhóm… | zajícovce | hlodavce; šelmy | Thỏ không phải gặm nhấm mà là bộ thỏ (zajícovci).
Krtek patří mezi… | Chuột chũi thuộc nhóm… | hmyzožravce | hlodavce; šelmy | Chuột chũi ăn côn trùng, giun → nhóm ăn sâu bọ.
Prase divoké patří mezi… | Lợn rừng thuộc nhóm… | sudokopytníky | lichokopytníky; šelmy | Lợn có móng chẵn → guốc chẵn.
# hard
Savec, který klade vejce, je… | Loài thú đẻ trứng là… | ptakopysk | klokan; netopýr | Thú mỏ vịt đẻ trứng nhưng nuôi con bằng sữa.
Zuby, kterými hlodavci hlodají a které jim celý život dorůstají, jsou… | Răng mà loài gặm nhấm dùng để gặm và mọc suốt đời là… | řezáky | stoličky; špičáky | Răng cửa (řezáky) mọc liên tục.
`),
  'pp9-genetics': parseItems(`
# easy
Pohlavní chromozomy muže jsou… | Nhiễm sắc thể giới tính của nam là… | XY | XX; YY | Nam XY, nữ XX.
Struktura v jádře buňky, která nese geny, je… | Cấu trúc trong nhân tế bào mang gen là… | chromozom | ribozom; vakuola | Gen nằm trên nhiễm sắc thể.
Barva očí nebo krevní skupina je příklad… | Màu mắt hay nhóm máu là ví dụ về… | dědičného znaku | nemoci; mutace | Đó là tính trạng di truyền.
# medium
Kolik chromozomů má lidská pohlavní buňka (vajíčko nebo spermie)? | Tế bào sinh dục người (trứng hoặc tinh trùng) có bao nhiêu nhiễm sắc thể? | 23 | 46; 92 | Tế bào sinh dục có một nửa: 46 : 2 = 23.
Jednovaječná dvojčata mají… | Sinh đôi cùng trứng có… | stejnou genetickou informaci | úplně jinou genetickou informaci; poloviční počet chromozomů | Cùng một trứng tách ra → bộ gen giống nhau.
Který z rodičů určuje pohlaví dítěte? | Ai trong bố mẹ quyết định giới tính của con? | otec | matka; oba stejně | Tinh trùng mang X hoặc Y, trứng luôn mang X → bố quyết định.
Alela, která se projeví i v přítomnosti jiné alely, je… | Alen biểu hiện ngay cả khi có alen khác đi kèm là… | dominantní | recesivní; mutovaná | Alen trội (dominantní) lấn át alen lặn.
# hard
Oba rodiče mají genotyp Aa. Jaká část potomků bude mít genotyp aa? | Bố và mẹ đều có kiểu gen Aa. Tỉ lệ con có kiểu gen aa là bao nhiêu? | 25 % | 50 %; 75 % | Aa × Aa → AA : Aa : aa = 1 : 2 : 1 → aa = 1/4.
Rodiče mají genotypy AA a aa. Jaký genotyp budou mít všichni potomci? | Bố mẹ có kiểu gen AA và aa. Tất cả con có kiểu gen gì? | Aa | AA; aa | Con nhận A từ một bên, a từ bên kia → Aa.
Rodiče mají genotypy Aa a aa. Kolik procent potomků bude mít genotyp aa? | Bố mẹ có kiểu gen Aa và aa. Bao nhiêu phần trăm con có kiểu gen aa? | 50 % | 25 %; 100 % | Aa × aa → Aa : aa = 1 : 1 → 50 %.
`),
  'ex8-math': parseItems(`
# easy
Pekař upekl 6 plechů po 24 rohlících a prodal 130 rohlíků. Kolik rohlíků mu zůstalo? | Thợ làm bánh nướng 6 khay, mỗi khay 24 bánh, đã bán 130 bánh. Còn lại bao nhiêu bánh? | 14 | 16; 24 | 6 · 24 = 144, 144 − 130 = 14.
# medium
Lano dlouhé 36 m rozstříháme na 3 části. Druhá je dvakrát a třetí třikrát delší než první. Jak dlouhá je třetí část? | Sợi dây 36 m cắt thành 3 phần. Phần hai dài gấp đôi, phần ba dài gấp ba phần một. Phần ba dài bao nhiêu? | 18 m | 12 m; 6 m | 1 + 2 + 3 = 6 phần, 36 : 6 = 6 m, phần ba 3 · 6 = 18 m.
# hard
Součet tří po sobě jdoucích přirozených čísel je 87. Jaké je největší z nich? | Tổng ba số tự nhiên liên tiếp là 87. Số lớn nhất là bao nhiêu? | 30 | 29; 31 | Số giữa 87 : 3 = 29 → 28, 29, 30.
`),
  'ex6-math': parseItems(`
# easy
Kolik procent je 45 ze 180? | 45 là bao nhiêu phần trăm của 180? | 25 % | 20 %; 40 % | 45 : 180 = 0,25 = 25 %.
# medium
Šest kuchařů oloupe brambory za 40 minut. Za kolik minut je oloupe 8 stejně rychlých kuchařů? | 6 đầu bếp gọt khoai trong 40 phút. 8 đầu bếp nhanh như nhau gọt trong bao lâu? | 30 minut | 53 minut; 32 minut | Tỉ lệ nghịch: 6 · 40 = 240, 240 : 8 = 30 phút.
Pozemek tvaru obdélníku má rozměry 1,2 km a 450 m. Kolik má hektarů? | Mảnh đất hình chữ nhật 1,2 km × 450 m. Diện tích bao nhiêu hecta? | 54 ha | 5,4 ha; 540 ha | 1 200 · 450 = 540 000 m², 1 ha = 10 000 m² → 54 ha.
# hard
Turista ušel první den 2/5 trasy, druhý den 3/4 zbytku a zbývá mu 6 km. Jak dlouhá je celá trasa? | Khách du lịch ngày đầu đi 2/5 quãng đường, ngày hai đi 3/4 phần còn lại, còn 6 km. Cả quãng đường dài bao nhiêu? | 40 km | 30 km; 48 km | Còn 3/5 → đi 3/4 → còn 1/4 · 3/5 = 3/20. 3/20 = 6 km → cả quãng 40 km.
`),
  'ex4-math': parseItems(`
# easy
Řešte rovnici: 2(x + 5) = 5x − 8 | Giải phương trình: 2(x + 5) = 5x − 8 | x = 6 | x = 4; x = 9 | 2x + 10 = 5x − 8 → 18 = 3x → x = 6.
# medium
Žebřík dlouhý 5 m je opřený o zeď a jeho spodní konec je 1,4 m od zdi. Do jaké výšky dosahuje? | Thang dài 5 m dựa vào tường, chân thang cách tường 1,4 m. Thang chạm tường ở độ cao bao nhiêu? | 4,8 m | 4,6 m; 3,6 m | Pythagoras: √(25 − 1,96) = √23,04 = 4,8 m.
# hard
Kvádr má rozměry 3 cm, 4 cm a 12 cm. Jak dlouhá je jeho tělesová úhlopříčka? | Hình hộp chữ nhật 3 cm × 4 cm × 12 cm. Đường chéo khối dài bao nhiêu? | 13 cm | 12 cm; 15 cm | √(9 + 16 + 144) = √169 = 13 cm.
`),
}
