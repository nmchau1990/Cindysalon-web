import { parseItems } from '../more/parse'

export default {
  'g1-shapes': parseItems(`
# easy
Jaký tvar má obvykle stránka v sešitu? | Trang vở thường có hình gì? | obdélník | kruh; trojúhelník | Trang vở có 4 góc, hai cạnh dài, hai cạnh ngắn → hình chữ nhật.
Jaký tvar mají obvykle dveře? | Cánh cửa ra vào thường có hình gì? | obdélník | kruh; trojúhelník | Cửa có 4 góc, cao hơn rộng → hình chữ nhật.
Který tvar se může kutálet? | Hình nào có thể lăn được? | kruh | čtverec; trojúhelník | Hình tròn không có góc nên lăn được.
# medium
Kolik stran mají dohromady obdélník a dva trojúhelníky? | Một hình chữ nhật và hai hình tam giác có tổng cộng mấy cạnh? | 10 | 9; 11 | 4 + 3 + 3 = 10.
Přeložíme čtvercový ubrousek z rohu do protějšího rohu. Jaký tvar vznikne? | Gấp khăn giấy hình vuông từ góc này sang góc đối diện. Ta được hình gì? | trojúhelník | čtverec; kruh | Gấp chéo hình vuông được hình tam giác.
Eva má 7 dřívek. Postaví z nich jeden trojúhelník, na každou stranu dá jedno dřívko. Kolik dřívek jí zbude? | Eva có 7 que gỗ. Bạn xếp một hình tam giác, mỗi cạnh một que. Còn lại mấy que? | 4 | 3; 5 | Hình tam giác cần 3 que: 7 − 3 = 4.
Kolik stejných dřívek potřebujeme na jeden čtverec, když na každou stranu dáme dvě dřívka? | Xếp một hình vuông, mỗi cạnh hai que gỗ thì cần mấy que? | 8 | 4; 6 | 4 cạnh, mỗi cạnh 2 que: 2 + 2 + 2 + 2 = 8.
# hard
Adam má 10 dřívek. Postaví čtverec a vedle něj trojúhelník, na každou stranu dá jedno dřívko. Kolik dřívek mu zbude? | Adam có 10 que gỗ. Bạn xếp một hình vuông và bên cạnh một hình tam giác, mỗi cạnh một que. Còn lại mấy que? | 3 | 2; 4 | 4 + 3 = 7 que, 10 − 7 = 3.
Čtverec rozstřihneme rovně z rohu do protějšího rohu. Kolik trojúhelníků vznikne? | Cắt thẳng hình vuông từ góc này sang góc đối diện. Được mấy hình tam giác? | 2 | 3; 4 | Một đường cắt chéo chia hình vuông thành 2 hình tam giác.
Který tvar to je? Má víc rohů než trojúhelník a všechny strany má stejně dlouhé. | Đây là hình gì? Nó có nhiều góc hơn hình tam giác và tất cả các cạnh dài bằng nhau. | čtverec | obdélník; kruh | 4 góc và 4 cạnh bằng nhau → hình vuông.
`),
  'g2-units': parseItems(`
# easy
Čím změříme délku stolu? | Ta dùng gì để đo chiều dài cái bàn? | metrem | váhou; teploměrem | Thước mét đo độ dài, cân đo khối lượng, nhiệt kế đo nhiệt độ.
# medium
Provázek měří 60 cm. Ustřihneme z něj 25 cm. Kolik centimetrů zbude? | Sợi dây dài 60 cm. Cắt đi 25 cm. Còn lại bao nhiêu cm? | 35 cm | 45 cm; 85 cm | 60 − 25 = 35.
Pes váží 12 kg a kočka 4 kg. O kolik kilogramů je pes těžší než kočka? | Con chó nặng 12 kg, con mèo nặng 4 kg. Chó nặng hơn mèo mấy kg? | o 8 kg | o 16 kg; o 6 kg | 12 − 4 = 8.
# hard
Petr měří 1 m 28 cm a Jana 1 m 19 cm. O kolik centimetrů je Petr vyšší? | Petr cao 1 m 28 cm, Jana cao 1 m 19 cm. Petr cao hơn bao nhiêu cm? | o 9 cm | o 11 cm; o 19 cm | 128 − 119 = 9.
`),
  'cz2-yi': parseItems(`
# easy
Doplň: j_zda | Điền í hay ý: j_zda (chuyến đi xe) | í | ý; y | Sau phụ âm mềm J viết i/í → jízda.
# medium
Doplň: Vlaštovky odlétají do teplých kraj_n. | Điền i hay y: Chim én bay về những vùng (kraj_n) ấm áp. | i | y; ý | Sau phụ âm mềm J viết i → krajin.
# hard
Ve které dvojici jsou obě slova napsaná správně? | Cặp nào cả hai từ đều viết đúng? | ryba, židle | riba, židle; ryba, žydle | Sau R (cứng) viết y → ryba, sau Ž (mềm) viết i → židle.
`),
  'cz2-vety': parseItems(`
# easy
Jaká je to věta? „Náš pes se jmenuje Rek.“ | Đây là loại câu gì? „Con chó nhà tớ tên là Rek.“ | oznamovací | tázací; rozkazovací | Câu kể, thông báo điều gì đó, cuối câu có dấu chấm → oznamovací.
# medium
Jaké znaménko patří na konec? „Kéž by přestalo pršet ☐“ | Cuối câu „Ước gì trời tạnh mưa ☐“ đặt dấu gì? | ! | ?; . | Câu mong ước (kéž by…) kết thúc bằng dấu chấm than.
# hard
Změň větu „Petr čte knihu.“ na rozkazovací. | Đổi câu „Petr đọc sách.“ thành câu ra lệnh. | Petře, čti knihu! | Čte Petr knihu?; Kéž by Petr četl knihu! | Câu ra lệnh dùng čti! và dấu chấm than. Čte Petr…? là câu hỏi, Kéž by… là câu mong ước.
`),
  'cz3-druhy': parseItems(`
# easy
Jaký slovní druh je „okno“? | „okno“ (cửa sổ) là từ loại gì? | podstatné jméno | sloveso; přídavné jméno | Chỉ đồ vật, trả lời câu hỏi co? → danh từ.
Jaký slovní druh je „nese“? | „nese“ (mang, bê) là từ loại gì? | sloveso | podstatné jméno; přídavné jméno | Chỉ hành động, trả lời câu hỏi co dělá? → động từ.
# medium
Které slovo ve větě „Hodná teta koupila mléko.“ je přídavné jméno? | Trong câu „Cô tốt bụng đã mua sữa.“ từ nào là tính từ? | hodná | teta; koupila | hodná trả lời câu hỏi jaká? → tính từ.
# hard
Kolik podstatných jmen je ve větě „Kočka honí myš po zahradě.“? | Câu „Con mèo đuổi con chuột trong vườn.“ có mấy danh từ? | 3 | 2; 4 | kočka, myš, zahradě là danh từ, honí là động từ, po là giới từ.
`),
  'cz3-vyjm-b': parseItems(`
# easy
Doplň: b_zon | Điền i hay y: b_zon (bò rừng) | i | y; ý | bizon không thuộc nhóm từ được liệt kê sau B → i.
# medium
Doplň: Po oslavě nám zb_ly dva koláče. | Điền i hay y: Sau bữa tiệc còn thừa (zb_ly) hai cái bánh. | y | i; í | zbýt, zbytek họ hàng với být → y: zbyly.
# hard
Doplň: Rytíři dob_li nepřátelský hrad. | Điền i hay y: Các hiệp sĩ đã chiếm được (dob_li) lâu đài của địch. | y | i; í | dobýt (chiếm được) thuộc họ từ být → y: dobyli.
`),
  'cz3-vyjm-lz': parseItems(`
# easy
Doplň: l_ný | Điền í hay ý: l_ný (lười biếng) | í | ý; y | líný không thuộc nhóm từ được liệt kê sau L → í.
# medium
Doplň: ml_nář | Điền i hay y: ml_nář (người xay bột) | y | i; í | mlynář họ hàng với mlýn (từ được liệt kê sau L) → y.
# hard
Doplň: Maminka um_la nádobí. | Điền i hay y: Mẹ đã rửa (um_la) bát đĩa. | y | i; í | umýt họ hàng với mýt (từ được liệt kê sau M) → y: umyla.
`),
  'cz4-stavba': parseItems(`
# easy
Jaká je předpona ve slově „dopsat“? | Tiền tố trong từ „dopsat“ (viết xong) là gì? | do- | dop-; -at | do- + psat → tiền tố do-.
# medium
Jaký je společný kořen slov: květ, květina, květinový? | Gốc chung của các từ: květ, květina, květinový là gì? | květ | květin; ina | Phần chung của cả ba từ là květ.
Jaká je přípona ve slově „houbař“? | Hậu tố trong từ „houbař“ (người hái nấm) là gì? | -ař | houb-; -bař | houb + ař → hậu tố -ař (chỉ người).
# hard
Jaký je kořen slova „předjarní“? | Gốc của từ „předjarní“ (đầu xuân) là gì? | jar | před; ní | před (tiền tố) + jar (gốc, từ jaro) + ní.
`),
  'cz4-rod': parseItems(`
# easy
Jaký rod má podstatné jméno „třída“? | Danh từ „třída“ (lớp học) thuộc giống nào? | ženský | mužský; střední | ta třída → giống cái.
# medium
Doplň: ☐ kolo | Điền ten, ta hay to: ☐ kolo (xe đạp) | to | ten; ta | kolo giống trung → to kolo.
# hard
Které podstatné jméno je rodu mužského? | Danh từ nào là giống đực? | pokoj | tramvaj; pero | ten pokoj (đực), ta tramvaj (cái), to pero (trung).
`),
  'v4-geo': parseItems(`
# easy
Které pohoří je v Česku nejvyšší? | Dãy núi nào cao nhất ở Séc? | Krkonoše | Šumava; Krušné hory | Krkonoše có đỉnh Sněžka 1 603 m, cao nhất nước.
# medium
Která řeka protéká Karlovými Vary? | Con sông nào chảy qua Karlovy Vary? | Ohře | Sázava; Labe | Karlovy Vary nằm bên sông Ohře, ở phía tây nước Séc.
# hard
U kterého města se Vltava vlévá do Labe? | Sông Vltava đổ vào sông Labe ở gần thành phố nào? | u Mělníka | u Děčína; u Kolína | Hai sông gặp nhau ở Mělník, phía bắc Praha.
`),
  'cz5-pady': parseItems(`
# easy
V jakém pádě je „od kamaráda“? Napiš číslo 1–7. | „od kamaráda“ (từ bạn) ở cách mấy? Viết số 1–7. | 2 | 4; 7 | od koho? čeho? → cách 2.
# medium
V jakém pádě je „nad městem“? Napiš číslo 1–7. | „nad městem“ (phía trên thành phố) ở cách mấy? Viết số 1–7. | 7 | 6; 4 | nad kým? čím? → cách 7.
V jakém pádě je slovo „zahradě“ ve větě „Děti si hrají na zahradě.“? | Trong câu „Bọn trẻ chơi trong vườn.“ từ „zahradě“ ở cách mấy? | 6. pád | 3. pád; 4. pád | na kom? na čem? (chỉ nơi chốn) → cách 6.
# hard
V jakém pádě je slovo „jablko“ ve větě „Eva snědla jablko.“? | Trong câu „Eva đã ăn quả táo.“ từ „jablko“ ở cách mấy? | 4. pád | 1. pád; 2. pád | Eva snědla koho? co? → cách 4. Chủ ngữ (cách 1) là Eva.
`),
  'cz5-shoda': parseItems(`
# easy
Doplň: Lvi řval_ v kleci. | Điền đuôi: Những con sư tử gầm (řval_) trong chuồng. | i | y; a | lvi – giống đực động vật → řvali.
# medium
Doplň: Traktory jel_ po poli. | Điền đuôi: Những chiếc máy kéo chạy (jel_) trên đồng. | y | i; a | traktory – giống đực bất động vật → jely.
# hard
Doplň: Pes a kočka ležel_ u kamen. | Điền đuôi: Con chó và con mèo nằm (ležel_) cạnh lò sưởi. | i | y; a | Chủ ngữ ghép có pes (giống đực động vật) → leželi.
`),
  'cz5-vzory': parseItems(`
# easy
Podle jakého vzoru se skloňuje „řeka“? | „řeka“ (sông) biến cách theo mẫu nào? | žena | růže; kost | řeka – giống cái, kết thúc -a → mẫu žena.
# medium
Podle jakého vzoru se skloňuje „jeviště“? | „jeviště“ (sân khấu) biến cách theo mẫu nào? | moře | kuře; město | Giống trung, cách 2 bez jeviště (không thêm -ete) → mẫu moře.
# hard
Podle jakého vzoru se skloňuje „houslista“? | „houslista“ (nghệ sĩ vĩ cầm) biến cách theo mẫu nào? | předseda | žena; pán | Giống đực động vật, kết thúc -a → mẫu předseda.
`),
  'pp6-invert': parseItems(`
# easy
Který živočich má ulitu? | Con vật nào có vỏ xoắn (ulita)? | hlemýžď | žížala; pavouk | Ốc sên hlemýžď mang vỏ xoắn trên lưng.
Který živočich spřádá síť, do které chytá hmyz? | Con vật nào giăng tơ để bắt côn trùng? | křižák | mravenec; hlemýžď | Křižák là một loài nhện giăng lưới tơ.
Kolik ramen má obvykle hvězdice? | Sao biển thường có mấy cánh? | pět | dvě; osm | Phần lớn sao biển có 5 cánh. 8 là số xúc tu của bạch tuộc.
# medium
Ze kterých částí se skládá tělo hmyzu? | Cơ thể côn trùng gồm những phần nào? | hlava, hruď a zadeček | hlavohruď a zadeček; hlava a ocas | Côn trùng có đầu, ngực, bụng. Hlavohruď a zadeček là của nhện.
Nezmar patří mezi… | Thủy tức (nezmar) thuộc nhóm… | žahavce | měkkýše; hmyz | Nezmar có tế bào châm (žahavé buňky) → ngành žahavci, giống sứa.
Který živočich patří mezi ostnokožce? | Con vật nào thuộc ngành da gai (ostnokožci)? | ježovka | rak; chobotnice | Nhím biển (ježovka) và sao biển là động vật da gai. Rak là giáp xác, chobotnice là thân mềm.
Tasemnice žije jako… | Sán dây (tasemnice) sống như… | cizopasník ve střevě | dravec v moři; opylovač květů | Sán dây sống ký sinh trong ruột người và động vật.
# hard
Čím dýchá hmyz? | Côn trùng thở bằng gì? | vzdušnicemi | plícemi; žábrami | Không khí đi vào cơ thể côn trùng qua hệ thống ống khí vzdušnice.
Který hmyz má proměnu nedokonalou (bez kukly)? | Côn trùng nào biến thái không hoàn toàn (không có nhộng)? | kobylka | motýl; včela | Kobylka: trứng → ấu trùng → trưởng thành. Bướm và ong có giai đoạn nhộng.
Hlemýžď je hermafrodit (obojetník). Co to znamená? | Ốc sên là loài lưỡng tính. Điều đó nghĩa là gì? | má samčí i samičí pohlavní orgány | nemá žádné pohlavní orgány; rozmnožuje se jen pučením | Mỗi con ốc sên có cả cơ quan sinh dục đực và cái.
`),
  'f7-tlak': parseItems(`
# easy
Síla 600 N působí na plochu 3 m². Jaký je tlak? | Lực 600 N tác dụng lên diện tích 3 m². Áp suất là bao nhiêu? | 200 Pa | 1 800 Pa; 603 Pa | p = F : S = 600 : 3 = 200 Pa.
Kolik pascalů jsou 3 kPa? | 3 kPa bằng bao nhiêu Pa? | 3 000 Pa | 300 Pa; 30 000 Pa | 1 kPa = 1 000 Pa → 3 · 1 000 = 3 000 Pa.
Ostrý nůž krájí lépe než tupý, protože má… | Dao sắc cắt tốt hơn dao cùn vì nó có… | menší plochu ostří, a proto působí větším tlakem | větší plochu ostří, a proto působí větším tlakem; menší plochu ostří, a proto působí menším tlakem | p = F : S, diện tích càng nhỏ thì áp suất càng lớn.
# medium
Jaký hydrostatický tlak je v hloubce 5 m pod hladinou vody? (ρ = 1 000 kg/m³, g = 10 N/kg) | Áp suất thủy tĩnh ở độ sâu 5 m dưới mặt nước là bao nhiêu? (ρ = 1 000 kg/m³, g = 10 N/kg) | 50 kPa | 5 kPa; 500 kPa | p = h · ρ · g = 5 · 1 000 · 10 = 50 000 Pa = 50 kPa.
Led má menší hustotu než voda. Co udělá kus ledu ve vodě? | Băng có khối lượng riêng nhỏ hơn nước. Cục băng trong nước sẽ thế nào? | plove na hladině | klesne ke dnu; zůstane stát v polovině hloubky | Khối lượng riêng nhỏ hơn nước → nổi trên mặt nước.
Hydraulický lis využívá zákon… | Máy ép thủy lực dựa trên định luật… | Pascalův | Archimédův; Ohmův | Định luật Pascal: áp suất tác dụng lên chất lỏng truyền đều mọi nơi.
Tlak 500 Pa působí na plochu 4 m². Jak velká je tlaková síla? | Áp suất 500 Pa tác dụng lên diện tích 4 m². Áp lực là bao nhiêu? | 2 000 N | 125 N; 504 N | F = p · S = 500 · 4 = 2 000 N.
# hard
Těleso o objemu 2 dm³ je celé ponořené ve vodě. Jak velká vztlaková síla na ně působí? (ρ = 1 000 kg/m³, g = 10 N/kg) | Vật có thể tích 2 dm³ chìm hoàn toàn trong nước. Lực đẩy lên vật là bao nhiêu? (ρ = 1 000 kg/m³, g = 10 N/kg) | 20 N | 2 N; 200 N | F = V · ρ · g = 0,002 · 1 000 · 10 = 20 N.
Písty hydraulického lisu mají plochy 10 cm² a 200 cm². Na malý píst působí síla 50 N. Jaká síla působí na velký píst? | Hai pít-tông của máy ép thủy lực có diện tích 10 cm² và 200 cm². Lực lên pít-tông nhỏ là 50 N. Lực lên pít-tông lớn là bao nhiêu? | 1 000 N | 250 N; 2,5 N | 200 : 10 = 20 lần → 50 · 20 = 1 000 N.
V jaké hloubce je ve vodě hydrostatický tlak 120 kPa? (ρ = 1 000 kg/m³, g = 10 N/kg) | Ở độ sâu nào trong nước áp suất thủy tĩnh là 120 kPa? (ρ = 1 000 kg/m³, g = 10 N/kg) | 12 m | 1,2 m; 120 m | h = p : (ρ · g) = 120 000 : 10 000 = 12 m.
`),
  'cz8-souveti': parseItems(`
# easy
Která spojka je podřadicí? | Liên từ nào là liên từ phụ thuộc? | protože | a; ale | protože mở đầu mệnh đề phụ. a, ale nối các mệnh đề ngang hàng.
Kolik vět má souvětí „Když jsem přišel domů, máma vařila a táta četl.“? | Câu ghép „Khi tớ về nhà, mẹ đang nấu ăn và bố đang đọc.“ có mấy mệnh đề? | 3 | 2; 4 | Ba động từ: přišel jsem, vařila, četl → 3 mệnh đề.
Souvětí souřadné obsahuje… | Câu ghép đẳng lập (souřadné) có… | aspoň dvě hlavní věty | jen jednu hlavní větu; jen vedlejší věty | Souřadné: có ít nhất hai mệnh đề chính. Chỉ một mệnh đề chính + mệnh đề phụ → podřadné.
# medium
Kam patří čárka? „Až přijdeš domů zavolej mi.“ | Dấu phẩy đặt ở đâu? „Khi nào về đến nhà thì gọi cho tớ.“ | za slovo „domů“ | za slovo „až“; čárka tam nepatří | Mệnh đề phụ „Až přijdeš domů“ kết thúc sau domů → phẩy.
Vedlejší věta v „Přeju si, aby přestalo pršet.“ je… | Mệnh đề phụ trong „Tớ mong trời tạnh mưa.“ là… | předmětná | přívlastková; podmětná | Přeju si co? → mệnh đề phụ làm tân ngữ (předmětná).
Kam patří čárka? „Zeptal se mě kolik je hodin.“ | Dấu phẩy đặt ở đâu? „Cậu ấy hỏi tớ mấy giờ rồi.“ | za slovo „mě“ | za slovo „kolik“; čárka tam nepatří | Mệnh đề phụ „kolik je hodin“ phải tách bằng dấu phẩy trước từ kolik.
Vedlejší věta v „Sejdeme se tam, kde jsme se viděli včera.“ je… | Mệnh đề phụ trong „Mình gặp nhau ở chỗ hôm qua đã gặp.“ là… | příslovečná místní | příslovečná časová; předmětná | Sejdeme se kde? → trạng ngữ chỉ nơi chốn.
# hard
Jaký poměr je mezi větami v souvětí „Dlouho se učil, ale test nenapsal.“? | Hai mệnh đề trong câu „Cậu ấy học lâu nhưng không làm được bài kiểm tra.“ có quan hệ gì? | odporovací | slučovací; důsledkový | ale biểu thị sự đối lập → quan hệ odporovací.
Jaký poměr je mezi větami v souvětí „Pršelo, a proto jsme zůstali doma.“? | Hai mệnh đề trong câu „Trời mưa nên chúng tớ ở nhà.“ có quan hệ gì? | důsledkový | příčinný; odporovací | a proto nêu kết quả của mệnh đề trước → důsledkový.
Vedlejší věta v „Je jasné, že vyhrajeme.“ je… | Mệnh đề phụ trong „Rõ ràng là chúng ta sẽ thắng.“ là… | podmětná | předmětná; přívlastková | Kdo? co? je jasné → mệnh đề phụ làm chủ ngữ (podmětná).
`),
  'd9-komunismus': parseItems(`
# easy
Která strana vládla v Československu v letech 1948–1989? | Đảng nào cầm quyền ở Tiệp Khắc trong những năm 1948–1989? | KSČ | Občanské fórum; ODS | KSČ = Komunistická strana Československa. Občanské fórum và ODS ra đời sau.
Kdo byl prvním komunistickým prezidentem Československa? | Ai là tổng thống cộng sản đầu tiên của Tiệp Khắc? | Klement Gottwald | Edvard Beneš; Tomáš Garrigue Masaryk | Gottwald làm tổng thống từ tháng 6/1948, sau khi Beneš từ chức.
Proč se revoluci v listopadu 1989 říká „sametová“? | Vì sao cách mạng tháng 11/1989 được gọi là „nhung“? | protože k předání moci došlo bez války a střelby | protože ji začali dělníci v továrně na samet; protože vojáci nosili sametové uniformy | Quyền lực được chuyển giao một cách hòa bình, êm như nhung.
# medium
Slučování soukromých polí do družstev (JZD) v 50. letech se nazývá… | Việc gộp ruộng đất tư nhân vào hợp tác xã (JZD) trong thập niên 50 gọi là… | kolektivizace | privatizace; restituce | Kolektivizace = tập thể hóa nông nghiệp, nhiều nông dân bị ép buộc.
Politička popravená v roce 1950 po vykonstruovaném procesu byla… | Nữ chính trị gia bị xử tử năm 1950 sau phiên tòa dàn dựng là… | Milada Horáková | Olga Havlová; Alice Masaryková | Milada Horáková bị xử tử ngày 27. 6. 1950.
Období po potlačení pražského jara, kdy se vrátil tvrdý režim, je… | Thời kỳ sau khi Mùa xuân Praha bị dập tắt, chế độ cứng rắn quay lại, gọi là… | normalizace | národní obrození; první republika | Normalizace kéo dài trong thập niên 70 và 80.
Střežená hranice, která po 2. světové válce dělila Evropu na východ a západ, se nazývala… | Đường biên giới canh gác chia châu Âu thành Đông và Tây sau Thế chiến 2 gọi là… | železná opona | Maginotova linie; Hadriánův val | Bức màn sắt ngăn khối cộng sản với phương Tây đến năm 1989.
# hard
Dokument z roku 1977, který kritizoval porušování lidských práv v Československu, je… | Văn kiện năm 1977 phê phán việc vi phạm nhân quyền ở Tiệp Khắc là… | Charta 77 | Dva tisíce slov; Košický vládní program | Charta 77, một trong những người phát ngôn đầu tiên là Václav Havel. Dva tisíce slov ra đời năm 1968.
Kdo byl posledním komunistickým prezidentem Československa? | Ai là tổng thống cộng sản cuối cùng của Tiệp Khắc? | Gustáv Husák | Antonín Novotný; Ludvík Svoboda | Husák từ chức tháng 12/1989, sau đó Václav Havel được bầu.
Kteří politici v roce 1992 dojednali rozdělení Československa? | Những chính trị gia nào thỏa thuận việc chia tách Tiệp Khắc năm 1992? | Václav Klaus a Vladimír Mečiar | Václav Havel a Alexander Dubček; Gustáv Husák a Miloš Jakeš | Klaus (Séc) và Mečiar (Slovakia) thỏa thuận, hai nước tách ra từ 1. 1. 1993.
`),
  'ex8-math': parseItems(`
# easy
Truhlář rozřeže prkno dlouhé 3 m na díly po 25 cm. Kolik dílů získá? | Thợ mộc cưa tấm ván dài 3 m thành các đoạn 25 cm. Được bao nhiêu đoạn? | 12 | 11; 75 | 3 m = 300 cm, 300 : 25 = 12.
# medium
Za 4 stejné pastelky a 3 stejné gumy zaplatíme 100 Kč. Guma stojí 12 Kč. Kolik stojí jedna pastelka? | 4 bút màu giống nhau và 3 cục tẩy giống nhau giá 100 Kč. Một cục tẩy 12 Kč. Một bút màu giá bao nhiêu? | 16 Kč | 22 Kč; 13 Kč | 3 · 12 = 36, 100 − 36 = 64, 64 : 4 = 16 Kč.
# hard
Čtverec o straně 12 cm rozdělíme na 3 shodné obdélníky. Jaký obvod má jeden obdélník? | Chia hình vuông cạnh 12 cm thành 3 hình chữ nhật bằng nhau. Chu vi một hình chữ nhật là bao nhiêu? | 32 cm | 16 cm; 48 cm | Hình chữ nhật có cạnh 12 cm và 12 : 3 = 4 cm → 2 · (12 + 4) = 32 cm.
`),
  'ex6-math': parseItems(`
# easy
Ze 150 žáků školy jezdí 60 žáků autobusem. Kolik je to procent? | Trong 150 học sinh có 60 em đi xe buýt. Đó là bao nhiêu phần trăm? | 40 % | 60 %; 25 % | 60 : 150 = 0,4 = 40 %.
# medium
Auto ujede 240 km za 3 hodiny. Kolik kilometrů ujede stejnou rychlostí za 5 hodin? | Ô tô đi 240 km trong 3 giờ. Với cùng vận tốc, 5 giờ đi được bao nhiêu km? | 400 km | 360 km; 480 km | 240 : 3 = 80 km/h, 80 · 5 = 400 km.
# hard
Obchodník prodal první den 40 % jablek, druhý den polovinu zbytku a zůstalo mu 90 kg. Kolik kilogramů jablek měl na začátku? | Người bán ngày đầu bán 40 % số táo, ngày thứ hai bán nửa số còn lại và còn 90 kg. Ban đầu có bao nhiêu kg táo? | 300 kg | 225 kg; 450 kg | Sau ngày đầu còn 60 %, sau ngày hai còn 30 %. 30 % = 90 kg → 100 % = 300 kg.
`),
  'ex4-math': parseItems(`
# easy
Řešte rovnici: 4x − 9 = x + 12 | Giải phương trình: 4x − 9 = x + 12 | x = 7 | x = 1; x = 4,2 | 3x = 21 → x = 7.
# medium
Kosočtverec má úhlopříčky 12 cm a 16 cm. Jaký je jeho obvod? | Hình thoi có hai đường chéo 12 cm và 16 cm. Chu vi là bao nhiêu? | 40 cm | 56 cm; 80 cm | Nửa đường chéo 6 và 8 → cạnh = √(36 + 64) = 10 cm, chu vi 4 · 10 = 40 cm.
Průměr pěti čísel je 12. Součet čtyř z nich je 45. Jaké je páté číslo? | Trung bình của năm số là 12. Tổng bốn số trong đó là 45. Số thứ năm là bao nhiêu? | 15 | 12; 3 | Tổng năm số 5 · 12 = 60, 60 − 45 = 15.
# hard
První malíř natře plot za 6 hodin, druhý za 4 hodiny. Za jak dlouho ho natřou společně? | Thợ thứ nhất sơn hàng rào hết 6 giờ, thợ thứ hai hết 4 giờ. Cùng làm thì mất bao lâu? | 2 h 24 min | 5 h; 2 h 40 min | Mỗi giờ sơn 1/6 + 1/4 = 5/12 hàng rào → 12/5 h = 2,4 h = 2 h 24 min.
`),
}
