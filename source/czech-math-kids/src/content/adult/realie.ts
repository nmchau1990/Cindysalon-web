// České reálie – ôn thi quốc tịch (test 30 câu / 30 phút; tự soạn theo các chủ đề của Databanka NPI ČR).
// Không phải câu hỏi thi thật – khuyến khích luyện thêm Databanka testových úloh trên cestina-pro-cizince.cz.
import { adultLesson } from './engine'

export const REALIE = adultLesson({
  id: 'czb1-realie', cefr: 'B1', icon: '🇨🇿', title: { cs: 'České reálie', vi: 'Kiến thức về Séc (thi quốc tịch)' },
  theory: [
    { cs: 'Občanský základ: ústava, parlament, prezident, práva a povinnosti', vi: 'Phần công dân: Hiến pháp, Quốc hội 2 viện, Tổng thống, quyền và nghĩa vụ, cơ quan nhà nước, giấy tờ.' },
    { cs: 'Zeměpis: kraje, řeky, hory, sousední státy, národní parky', vi: 'Địa lý: 14 vùng, sông, núi, nước láng giềng, vườn quốc gia, di sản UNESCO.' },
    { cs: 'Dějiny a kultura: osobnosti, svátky, tradice', vi: 'Lịch sử – văn hóa: nhân vật, ngày lễ, phong tục, tác phẩm nổi tiếng.' },
    { cs: 'Test: 30 úloh, 30 minut, 1 bod za správnou odpověď', vi: 'Bài thi thật: 30 câu trắc nghiệm A–D, 30 phút, mỗi câu 1 điểm, sai không bị trừ. Cần khoảng 60 % để đạt.' },
  ],
  phrases: [
    { cs: 'Kde domov můj', vi: 'Tên quốc ca Séc.' },
    { cs: 'Poslanecká sněmovna a Senát', vi: 'Hai viện của Quốc hội.' },
    { cs: '28. října 1918 vzniklo Československo.', vi: 'Ngày 28/10/1918 Tiệp Khắc ra đời.' },
    { cs: '1. ledna 1993 vznikla Česká republika.', vi: 'Ngày 1/1/1993 Cộng hòa Séc ra đời.' },
  ],
  remember: { cs: '200 poslanců · 81 senátorů · 14 krajů', vi: 'Bài thi thật lấy câu từ ngân hàng công khai của NPI ČR – ôn ở đây rồi làm thêm bài mẫu trên cestina-pro-cizince.cz.' },
  tip: 'Mỗi ngày làm 1 bài thi thử 30 câu. Câu sai thì đọc giải thích và ghi vào sổ. Học theo chủ đề: ngày lễ, nhà nước, địa lý, lịch sử.',
}, `
# words
ústava | hiến pháp
parlament | quốc hội
Poslanecká sněmovna | Hạ viện
Senát | Thượng viện
poslanec | đại biểu Hạ viện
senátor | thượng nghị sĩ
prezident | tổng thống
vláda | chính phủ
předseda vlády | thủ tướng
ministerstvo | bộ
kraj | vùng (tỉnh)
hejtman | chủ tịch vùng
obec | xã, đô thị
starosta | thị trưởng, trưởng xã
volby | bầu cử | 🗳️
státní svátek | ngày lễ quốc gia | 🎉
hymna | quốc ca | 🎶
vlajka | quốc kỳ | 🇨🇿
státní znak | quốc huy
národní park | vườn quốc gia | 🌲
památka UNESCO | di sản UNESCO
soud | tòa án | ⚖️
veřejný ochránce práv | thanh tra quốc hội (ombudsman)
# easy
Jak se jmenuje česká státní hymna? | Quốc ca Séc tên là gì? | Kde domov můj | Má vlast; Ach synku, synku | Kde domov můj (nhạc F. Škroup, lời J. K. Tyl).
Hlavní město České republiky je… | Thủ đô của Séc là… | Praha | Brno; Ostrava | Praha.
Česká měna je… | Tiền tệ của Séc là… | koruna česká | euro; zlotý | Kč = CZK.
Kdy vznikla Česká republika? | Cộng hòa Séc ra đời khi nào? | 1. 1. 1993 | 28. 10. 1918; 17. 11. 1989 | Sau khi Tiệp Khắc tách đôi.
Kdy vzniklo Československo? | Tiệp Khắc ra đời khi nào? | 28. 10. 1918 | 1. 1. 1993; 8. 5. 1945 | Ngày lễ quốc gia 28/10.
Kdo byl první prezident Československa? | Tổng thống đầu tiên của Tiệp Khắc? | Tomáš Garrigue Masaryk | Václav Havel; Edvard Beneš | T. G. Masaryk.
Kdo byl první prezident České republiky? | Tổng thống đầu tiên của CH Séc? | Václav Havel | Václav Klaus; T. G. Masaryk | Václav Havel (1993–2003).
Se kterým státem NESOUSEDÍ Česká republika? | Séc KHÔNG giáp nước nào? | s Maďarskem | s Polskem; s Rakouskem | Láng giềng: Đức, Ba Lan, Slovakia, Áo.
Nejvyšší hora ČR je… | Núi cao nhất Séc là… | Sněžka | Říp; Praděd | Sněžka 1 603 m, dãy Krkonoše.
Nejdelší řeka v ČR je… | Sông dài nhất Séc là… | Vltava | Labe; Morava | Vltava ~430 km.
Kolik krajů má ČR (včetně Prahy)? | Séc có bao nhiêu vùng (kể cả Praha)? | 14 | 10; 8 | 13 kraje + hlavní město Praha.
Jaké je číslo záchranné služby? | Số xe cấp cứu? | 155 | 150; 158 | 155.
Jaké číslo má policie ČR? | Số cảnh sát Séc? | 158 | 155; 150 | 158.
Jaké číslo mají hasiči? | Số cứu hỏa? | 150 | 158; 156 | 150.
Kdo podle tradice nosí dárky na Štědrý den? | Theo phong tục, ai mang quà đêm Giáng sinh? | Ježíšek | Mikuláš; Santa Claus | Ở Séc là Ježíšek.
Kdy je Štědrý den? | Đêm Giáng sinh (Štědrý den) là ngày nào? | 24. prosince | 25. prosince; 6. prosince | 24/12.
Co se tradičně jí na Štědrý večer? | Tối 24/12 truyền thống ăn gì? | kapr a bramborový salát | husa a knedlíky; řízek s hranolky | Cá chép và salad khoai tây.
Kdy chodí Mikuláš? | Thánh Nicôla đến khi nào? | 5. prosince večer | 24. prosince; 31. prosince | Tối 5/12, cùng thiên thần và quỷ.
Kdy začíná školní rok? | Năm học bắt đầu khi nào? | 1. září | 1. srpna; 15. září | 1/9.
Ve kterém měsíci jsou hlavní letní prázdniny? | Nghỉ hè vào tháng nào? | v červenci a srpnu | v červnu a červenci; v srpnu a září | Tháng 7–8.
Kterou barvu NEMÁ česká vlajka? | Quốc kỳ Séc KHÔNG có màu nào? | zelenou | bílou; červenou | Trắng, đỏ, xanh dương.
Do jakého moře teče Labe? | Sông Labe chảy ra biển nào? | do Severního moře | do Černého moře; do Baltského moře | Labe (Elbe) → Biển Bắc.
Které město je známé pivem Pilsner Urquell? | Thành phố nổi tiếng với bia Pilsner Urquell? | Plzeň | Brno; Olomouc | Plzeň.
Kde se vyrábějí auta Škoda? | Ô tô Škoda sản xuất ở đâu? | v Mladé Boleslavi | v Kolíně; v Liberci | Mladá Boleslav.
Na které hoře podle pověsti stál praotec Čech? | Theo truyền thuyết, tổ phụ Čech đứng trên núi nào? | na Řípu | na Sněžce; na Blaníku | Hora Říp.
Od kolika let mohou občané volit? | Công dân được bầu cử từ bao nhiêu tuổi? | od 18 let | od 16 let; od 21 let | 18 tuổi.
# medium
Kolik poslanců má Poslanecká sněmovna? | Hạ viện có bao nhiêu đại biểu? | 200 | 81; 150 | 200 poslanců.
Kolik senátorů má Senát? | Thượng viện có bao nhiêu thượng nghị sĩ? | 81 | 200; 100 | 81 senátorů.
Na kolik let se volí poslanci? | Đại biểu Hạ viện được bầu mấy năm? | na 4 roky | na 6 let; na 5 let | 4 năm.
Na kolik let se volí senátoři? | Thượng nghị sĩ được bầu mấy năm? | na 6 let | na 4 roky; na 2 roky | 6 năm, cứ 2 năm bầu lại 1/3.
Na kolik let je volen prezident? | Tổng thống được bầu mấy năm? | na 5 let | na 4 roky; na 7 let | 5 năm, tối đa 2 nhiệm kỳ liên tiếp.
Jak je volen prezident ČR (od roku 2013)? | Tổng thống Séc được bầu thế nào (từ 2013)? | přímo občany | parlamentem; vládou | Bầu trực tiếp.
Kdo jmenuje předsedu vlády? | Ai bổ nhiệm thủ tướng? | prezident | Senát; Ústavní soud | Tổng thống bổ nhiệm.
Kdo schvaluje zákony? | Ai thông qua luật? | Parlament | prezident sám; Ústavní soud | Quốc hội (2 viện).
Kde sídlí prezident republiky? | Tổng thống làm việc ở đâu? | na Pražském hradě | na Vyšehradě; v Lánech na úřadě | Pražský hrad.
Ve kterém městě sídlí Ústavní soud? | Tòa án Hiến pháp ở thành phố nào? | v Brně | v Praze; v Olomouci | Brno (cũng là nơi đặt Nejvyšší soud, ombudsman).
Kdo je „ombudsman“? | „Ombudsman“ là ai? | veřejný ochránce práv | předseda Senátu; ministr spravedlnosti | Bảo vệ người dân trước cơ quan nhà nước.
Kdo stojí v čele kraje? | Ai đứng đầu vùng? | hejtman | starosta; primátor | hejtman.
Kdo stojí v čele obce? | Ai đứng đầu xã/thị trấn? | starosta | hejtman; senátor | starosta (thành phố lớn: primátor).
Kdy vstoupila ČR do Evropské unie? | Séc vào EU khi nào? | 1. 5. 2004 | 1. 1. 1993; 12. 3. 1999 | 1/5/2004.
Kdy vstoupila ČR do NATO? | Séc vào NATO khi nào? | 12. 3. 1999 | 1. 5. 2004; 1. 1. 2007 | 12/3/1999.
Kdy je Den vítězství (konec 2. světové války v Evropě)? | Ngày Chiến thắng (kết thúc Thế chiến II ở châu Âu)? | 8. května | 9. května; 28. října | 8/5/1945.
Proč je 17. listopad státní svátek? | Tại sao 17/11 là ngày lễ? | Den boje za svobodu a demokracii (1939 a 1989) | Den vzniku ČR; Den české státnosti | 1939 đóng cửa đại học; 1989 Cách mạng Nhung.
Který svátek je 28. září? | Ngày 28/9 là lễ gì? | Den české státnosti (sv. Václav) | Den Jana Husa; Den vítězství | Thánh Václav, vị thánh bảo trợ.
Který svátek je 6. července? | Ngày 6/7 là lễ gì? | Den upálení mistra Jana Husa | Den slovanských věrozvěstů; Svátek práce | Jan Hus bị thiêu năm 1415.
Který svátek je 5. července? | Ngày 5/7 là lễ gì? | Den slovanských věrozvěstů Cyrila a Metoděje | Den upálení Jana Husa; Den osvobození | Cyril và Metoděj đến Đại Moravia năm 863.
Kdo založil Univerzitu Karlovu v roce 1348? | Ai lập Đại học Karlova năm 1348? | Karel IV. | Václav Havel; Marie Terezie | Vua Karel IV.
Kdo je nazýván „učitel národů“? | Ai được gọi là „người thầy của các dân tộc“? | Jan Amos Komenský | Jan Hus; Karel Čapek | Komenský.
Kdo napsal román „Babička“? | Ai viết tiểu thuyết „Babička“? | Božena Němcová | Karel Čapek; Jaroslav Hašek | Božena Němcová.
Kdo napsal „Osudy dobrého vojáka Švejka“? | Ai viết „Người lính tốt Švejk“? | Jaroslav Hašek | Franz Kafka; Alois Jirásek | Jaroslav Hašek.
Které slovo dal světu Karel Čapek? | Karel Čapek đã cho thế giới từ nào? | robot | dolar; pistole | Từ „robot“ (vở R.U.R., từ do anh trai Josef nghĩ ra).
Kdo složil cyklus „Má vlast“ (Vltava)? | Ai sáng tác „Má vlast“ (bản Vltava)? | Bedřich Smetana | Antonín Dvořák; Leoš Janáček | Smetana.
Kdo složil Symfonii „Z Nového světa“? | Ai sáng tác Giao hưởng „Từ Thế giới mới“? | Antonín Dvořák | Bedřich Smetana; Bohuslav Martinů | Dvořák.
Který český režisér získal Oscara za film „Přelet nad kukaččím hnízdem“? | Đạo diễn Séc nào đoạt Oscar với „Bay trên tổ chim cúc cu“? | Miloš Forman | Jiří Menzel; Jan Svěrák | Miloš Forman.
Které jihočeské město je na seznamu UNESCO? | Thành phố Nam Bohemia nào là di sản UNESCO? | Český Krumlov | Tábor; Písek | Český Krumlov (và làng Holašovice).
Kolik národních parků má ČR? | Séc có bao nhiêu vườn quốc gia? | 4 | 2; 10 | Krkonoše, Šumava, Podyjí, České Švýcarsko.
Který národní park je na hranici s Rakouskem a Německem? | Vườn quốc gia nào ở biên giới Áo và Đức? | Šumava | Krkonoše; České Švýcarsko | Šumava.
Jak dlouhá je záruční doba na nové zboží (spotřebitel)? | Thời hạn bảo hành hàng mới (người tiêu dùng)? | 24 měsíců | 6 měsíců; 12 měsíců | 24 tháng.
Kde se vydává oddací list nebo rodný list? | Giấy đăng ký kết hôn, giấy khai sinh cấp ở đâu? | na matrice | na finančním úřadě; na poště | Matrika (phòng hộ tịch).
Kde si nezaměstnaný požádá o podporu? | Người thất nghiệp xin trợ cấp ở đâu? | na úřadu práce | na matrice; v bance | Úřad práce ČR.
Kde se vydává živnostenský list? | Giấy phép kinh doanh cấp ở đâu? | na živnostenském úřadě | na úřadu práce; na policii | Živnostenský úřad.
Kolik let trvá povinná školní docházka? | Đi học bắt buộc bao nhiêu năm? | 9 let | 12 let; 5 let | 9 năm (+ năm cuối mẫu giáo).
Do kolika let musí mít cyklista na kole přilbu? | Người đi xe đạp phải đội mũ bảo hiểm đến bao nhiêu tuổi? | do 18 let | do 10 let; do 15 let | Dưới 18 tuổi bắt buộc.
Kolik alkoholu smí mít řidič v krvi? | Lái xe được có bao nhiêu cồn trong máu? | 0 ‰ (nic) | 0,5 ‰; 0,8 ‰ | Không được có chút nào.
Co je „DPH“? | „DPH“ là gì? | daň z přidané hodnoty | daň z příjmu; dálniční poplatek | Thuế giá trị gia tăng.
Kdy se slaví Velikonoce s pomlázkou? | Lễ Phục sinh với roi liễu (pomlázka) vào mùa nào? | na jaře | v létě; na podzim | Mùa xuân (tháng 3–4).
# hard
Kdo je vrchním velitelem ozbrojených sil ČR? | Ai là tổng tư lệnh lực lượng vũ trang Séc? | prezident republiky | předseda vlády; ministr obrany | Theo Hiến pháp: tổng thống.
Od kolika let může být občan zvolen prezidentem? | Từ bao nhiêu tuổi được bầu làm tổng thống? | od 40 let | od 18 let; od 35 let | 40 tuổi.
Od kolika let může být občan zvolen do Senátu? | Từ bao nhiêu tuổi được bầu vào Thượng viện? | od 40 let | od 21 let; od 30 let | 40 tuổi.
Od kolika let může být občan zvolen do Poslanecké sněmovny? | Từ bao nhiêu tuổi được bầu vào Hạ viện? | od 21 let | od 18 let; od 40 let | 21 tuổi.
Co patří mezi státní symboly ČR? | Cái gì là biểu tượng quốc gia Séc? | státní pečeť | národní strom lípa; Pražský hrad | 7 biểu tượng: quốc huy lớn, nhỏ, màu quốc gia, quốc kỳ, cờ tổng thống, ấn quốc gia, quốc ca.
Který dokument je součástí ústavního pořádku a chrání lidská práva? | Văn bản nào thuộc trật tự hiến pháp và bảo vệ nhân quyền? | Listina základních práv a svobod | Občanský zákoník; Zákoník práce | Hiến chương các quyền và tự do cơ bản.
Ve kterém roce byla bitva na Bílé hoře? | Trận Bílá hora năm nào? | 1620 | 1415; 1918 | 1620 – thua trận, mất độc lập lâu dài.
Kdo zavedl povinnou školní docházku (1774)? | Ai đưa ra giáo dục bắt buộc (1774)? | Marie Terezie | Karel IV.; Josef II. | Nữ hoàng Maria Theresa.
Kdo zrušil nevolnictví (1781)? | Ai bãi bỏ chế độ nông nô (1781)? | Josef II. | Marie Terezie; Karel IV. | Hoàng đế Joseph II.
Co se stalo 21. srpna 1968? | Ngày 21/8/1968 xảy ra gì? | vpád vojsk Varšavské smlouvy | sametová revoluce; vznik ČR | Quân Khối Warszawa tiến vào Tiệp Khắc.
Kdo se v lednu 1969 upálil na protest proti okupaci? | Ai tự thiêu tháng 1/1969 để phản đối chiếm đóng? | Jan Palach | Jan Hus; Jan Masaryk | Jan Palach.
Co byla „Charta 77“? | „Hiến chương 77“ là gì? | prohlášení disidentů za lidská práva | mírová smlouva; ústava ČSSR | Tuyên bố của những người bất đồng chính kiến.
Co znamená „Mnichovská dohoda“ (1938)? | „Hiệp ước München“ (1938) là gì? | odstoupení pohraničí Německu | vstup do NATO; konec 1. světové války | Mất vùng Sudetenland.
Kdy začala německá okupace (Protektorát Čechy a Morava)? | Đức chiếm đóng (Xứ bảo hộ) bắt đầu khi nào? | 15. 3. 1939 | 1. 9. 1939; 8. 5. 1945 | 15/3/1939.
V jakém roce převzali moc komunisté? | Đảng Cộng sản nắm quyền năm nào? | 1948 | 1945; 1968 | Tháng 2/1948.
Jak se jmenovala první česká panovnická dynastie? | Triều đại đầu tiên của Séc tên là gì? | Přemyslovci | Lucemburkové; Habsburkové | Přemyslovci.
Kdo podle pověsti předpověděla slávu Prahy? | Theo truyền thuyết, ai tiên tri sự vinh quang của Praha? | kněžna Libuše | Božena Němcová; Marie Terezie | Libuše.
Které hnutí v 19. století obnovilo češtinu a českou kulturu? | Phong trào nào thế kỷ 19 phục hưng tiếng Séc? | národní obrození | reformace; normalizace | Thời Phục hưng dân tộc.
Jaký nápis je nad oponou Národního divadla? | Dòng chữ trên rèm Nhà hát Quốc gia? | Národ sobě | Pravda vítězí; Kde domov můj | „Národ sobě“ – dân tộc cho chính mình.
Jaké heslo je na vlajce prezidenta? | Khẩu hiệu trên cờ tổng thống? | Pravda vítězí | Národ sobě; Bůh žehnej | „Sự thật chiến thắng“.
Ve kterém kraji leží Olomouc? | Olomouc thuộc vùng nào? | v Olomouckém kraji | ve Zlínském kraji; v Moravskoslezském kraji | Olomoucký kraj.
Ve kterém kraji leží České Budějovice? | České Budějovice thuộc vùng nào? | v Jihočeském kraji | v Plzeňském kraji; v kraji Vysočina | Jihočeský kraj.
Kde je nejnižší místo ČR? | Điểm thấp nhất Séc ở đâu? | u Hřenska (řeka Labe) | u Brna; na Šumavě | ~115 m n. m.
Do kterého moře nakonec teče řeka Morava? | Sông Morava cuối cùng chảy ra biển nào? | do Černého moře | do Severního moře; do Baltského moře | Morava → Dunaj → Biển Đen.
Kolik obyvatel má zhruba ČR? | Séc có khoảng bao nhiêu dân? | asi 10,9 milionu | asi 5 milionů; asi 20 milionů | ~10,9 triệu.
Jakou rozlohu má zhruba ČR? | Diện tích Séc khoảng bao nhiêu? | asi 79 000 km² | asi 30 000 km²; asi 330 000 km² | ~78 900 km².
Kdy vstoupila ČR do schengenského prostoru? | Séc vào khu vực Schengen khi nào? | 21. 12. 2007 | 1. 5. 2004; 1. 1. 1993 | Cuối năm 2007.
Kolik hodin ročně lze odpracovat na dohodu o provedení práce (u jednoho zaměstnavatele)? | Làm theo DPP tối đa bao nhiêu giờ/năm (một chủ)? | 300 hodin | 1 000 hodin; 100 hodin | 300 giờ.
Kde lze požádat o nový cestovní pas (občan ČR)? | Công dân Séc xin hộ chiếu mới ở đâu? | na obecním úřadě obce s rozšířenou působností | na poště; na matrice v nemocnici | ORP (cơ quan cấp huyện).
Která památka v Brně je na seznamu UNESCO? | Di tích nào ở Brno là di sản UNESCO? | vila Tugendhat | Špilberk; katedrála sv. Petra a Pavla | Vila Tugendhat.
Který malíř je známý secesními plakáty (Sarah Bernhardt)? | Họa sĩ nào nổi tiếng với áp phích phong cách Art Nouveau? | Alfons Mucha | Josef Lada; Emil Filla | Alfons Mucha.
# listen
Česká republika má čtrnáct krajů včetně hlavního města Prahy. | Kolik krajů má ČR? | Séc có bao nhiêu vùng? | 14 | 13; 8 | čtrnáct.
Poslanci se volí na čtyři roky, senátoři na šest let. | Na kolik let se volí senátoři? | Thượng nghị sĩ nhiệm kỳ mấy năm? | na 6 let | na 4 roky; na 5 let | šest let.
Do Evropské unie vstoupila Česká republika prvního května dva tisíce čtyři. | Kdy vstoupila ČR do EU? | Vào EU khi nào? | 1. 5. 2004 | 1. 5. 1999; 1. 1. 2004 | prvního května 2004.
Sněžka je nejvyšší hora Česka, měří tisíc šest set tři metry. | Jak vysoká je Sněžka? | Sněžka cao bao nhiêu? | 1 603 m | 1 306 m; 1 630 m | tisíc šest set tři.
Na Štědrý večer nosí dětem dárky Ježíšek. | Kdo nosí dárky? | Ai mang quà? | Ježíšek | Mikuláš; Děda Mráz | Ježíšek.
`)
