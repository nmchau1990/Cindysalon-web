// Vlastivěda lớp 4–5 – câu bổ sung
import { parseItems } from './parse'

export const V4_GEO = parseItems(`
# easy
Které pohoří je na jihu Čech u Rakouska? | Dãy núi phía nam Bohemia giáp Áo? | Šumava | Krkonoše; Beskydy | Šumava.
Které pohoří je na severovýchodě Čech? | Dãy núi đông bắc Bohemia? | Krkonoše | Šumava; Krušné hory | Krkonoše.
Na které řece leží Praha? | Praha nằm bên sông nào? | na Vltavě | na Labi; na Moravě | Vltava.
Na které řece leží Ústí nad Labem? | Ústí nad Labem nằm bên sông nào? | na Labi | na Vltavě; na Odře | Labe.
Na které řece leží Olomouc? | Olomouc nằm bên sông nào? | na Moravě | na Vltavě; na Ohři | Morava.
Která řeka teče Ostravou? | Sông chảy qua Ostrava? | Odra | Vltava; Dyje | Odra.
Je Česko vnitrozemský stát? | Séc có phải nước không giáp biển? | ano | ne; jen v zimě | Có.
Co je nížina? | Đồng bằng là gì? | rovina nízko nad mořem | vysoká hora; jezero | Đất thấp bằng phẳng.
Co je vrchovina? | Vùng đồi cao (vrchovina) là gì? | kopcovitá krajina středně vysoká | rovina u moře; řeka | Vùng đồi trung bình.
Jak se jmenuje vysočina mezi Čechami a Moravou? | Cao nguyên giữa Bohemia và Moravia? | Českomoravská vrchovina | Polabská nížina; Šumava | Vysočina.
Co je rybník Rožmberk? | Rožmberk là gì? | největší rybník v Česku | hora; hrad | Ao lớn nhất.
Kde je Máchovo jezero? | Hồ Mácha ở đâu? | v severních Čechách | na Šumavě; na Moravě | Bắc Bohemia.
# medium
Do kterého moře teče Labe? | Labe đổ ra biển nào? | do Severního moře | do Černého moře; do Baltského moře | Biển Bắc.
Do kterého moře teče Odra? | Odra đổ ra biển nào? | do Baltského moře | do Severního moře; do Černého moře | Biển Baltic.
Do kterého moře nakonec teče Morava? | Morava cuối cùng đổ ra biển nào? | do Černého moře | do Severního moře; do Baltského moře | Biển Đen qua Dunaj.
Co je rozvodí? | Đường phân thủy là gì? | hranice, odkud voda teče do různých moří | soutok řek; most | Chia nước về các biển.
Kde je „střecha Evropy“ v Česku? | „Mái nhà châu Âu“ ở Séc là? | Klepý (Klepáč) u Králík – rozvodí tří moří | Sněžka; Praha | Klepý, ba biển.
Které pohoří tvoří hranici se Saskem? | Dãy núi giáp bang Saxony? | Krušné hory | Beskydy; Bílé Karpaty | Krušné hory.
Které pohoří je na hranici se Slovenskem? | Dãy núi giáp Slovakia? | Bílé Karpaty a Beskydy | Šumava; Krušné hory | Bílé Karpaty, Beskydy.
Kde leží Moravský kras? | Moravský kras ở đâu? | severně od Brna | u Prahy; na Šumavě | Bắc Brno.
Co najdeme v Moravském krasu? | Moravský kras có gì? | jeskyně a propast Macochu | sopky; moře | Hang động, vực Macocha.
Co je Polabí? | Polabí là gì? | úrodná nížina kolem Labe | hory na severu; jezero | Đồng bằng sông Labe.
Kde se pěstuje vinná réva v Česku nejvíc? | Nho trồng nhiều nhất ở Séc ở đâu? | na jižní Moravě | v Krkonoších; na Šumavě | Nam Moravia.
Kde se pěstuje chmel? | Hoa bia trồng ở đâu? | na Žatecku a Rakovnicku | na Šumavě; v Krkonoších | Vùng Žatec.
Jakou řeku přehrazuje Orlík? | Đập Orlík trên sông nào? | Vltavu | Labe; Moravu | Vltava.
Jak se jmenuje soustava přehrad na Vltavě? | Chuỗi đập trên Vltava gọi là? | Vltavská kaskáda | Labská brána; Moravská brána | Vltavská kaskáda.
Co je Moravská brána? | Moravská brána là gì? | sníženina mezi Karpaty a Sudetami | most v Brně; hrad | Khe thấp giữa hai dãy núi.
# hard
Jak vysoká je Sněžka? | Sněžka cao bao nhiêu? | 1 603 m | 1 491 m; 2 603 m | 1 603 m.
Jak vysoký je Praděd? | Praděd cao bao nhiêu? | 1 491 m | 1 603 m; 1 244 m | 1 491 m.
Které místo je v Česku nejníže? | Điểm thấp nhất Séc? | hladina Labe u Hřenska | Praha; Brno | Labe ở Hřensko (~115 m).
Jak dlouhá je Vltava přibližně? | Vltava dài khoảng? | asi 430 km | asi 43 km; asi 4 300 km | Khoảng 430 km.
Kde Vltava pramení? | Vltava bắt nguồn ở đâu? | na Šumavě pod Černou horou | v Krkonoších; v Praze | Šumava.
Kde pramení Morava? | Morava bắt nguồn ở đâu? | pod Králickým Sněžníkem | na Šumavě; v Praze | Králický Sněžník.
Ve kterém pohoří je Klínovec? | Klínovec thuộc dãy núi nào? | v Krušných horách | v Krkonoších; na Šumavě | Krušné hory.
Ve kterém pohoří je Lysá hora? | Lysá hora thuộc dãy núi nào? | v Beskydech | v Jeseníkách; na Šumavě | Beskydy.
Kde je Hranická propast? | Vực Hranice ở đâu? | u Hranic na Moravě | v Praze; v Krkonoších | Gần Hranice.
`)

export const V4_NEIGHBORS = parseItems(`
# easy
Kolik sousedních států má Česko? | Séc có bao nhiêu nước láng giềng? | 4 | 3; 6 | Đức, Ba Lan, Slovakia, Áo.
Který soused je na jihovýchodě? | Láng giềng phía đông nam? | Slovensko | Polsko; Německo | Slovakia.
Jaké je hlavní město Polska? | Thủ đô Ba Lan? | Varšava | Krakov; Vídeň | Warszawa.
Jaké je hlavní město Německa? | Thủ đô Đức? | Berlín | Mnichov; Drážďany | Berlin.
Jaké je hlavní město Rakouska? | Thủ đô Áo? | Vídeň | Linec; Salcburk | Wien.
Jaké je hlavní město Slovenska? | Thủ đô Slovakia? | Bratislava | Košice; Brno | Bratislava.
Jakým jazykem se mluví v Polsku? | Ba Lan nói tiếng gì? | polsky | česky; německy | Tiếng Ba Lan.
Jakým jazykem se mluví v Německu? | Đức nói tiếng gì? | německy | polsky; slovensky | Tiếng Đức.
Které rakouské město je blízko Vyššího Brodu? | Thành phố Áo gần Vyšší Brod? | Linec (Linz) | Vídeň; Innsbruck | Linz.
Jaké sousední země používají euro? | Láng giềng nào dùng euro? | Německo, Rakousko, Slovensko | Polsko; všechny | Đức, Áo, Slovakia.
# medium
Jaká je měna Polska? | Tiền Ba Lan? | zlotý | euro; forint | Złoty.
Jaká je měna Německa? | Tiền Đức? | euro | marka; koruna | Euro.
Kdy přešlo Slovensko na euro? | Slovakia dùng euro từ năm? | 2009 | 1993; 2020 | 2009.
Které německé spolkové země sousedí s Českem? | Bang nào của Đức giáp Séc? | Bavorsko a Sasko | Berlín a Hamburk; Bavorsko a Hesensko | Bayern, Sachsen.
Které rakouské spolkové země sousedí s Českem? | Bang nào của Áo giáp Séc? | Horní a Dolní Rakousy | Tyrolsko; Štýrsko | Oberösterreich, Niederösterreich.
Jak se jmenuje hlavní město Horních Rakous? | Thủ phủ bang Thượng Áo? | Linec (Linz) | Vídeň; Salcburk | Linz.
Které velké saské město je blízko českých hranic? | Thành phố lớn của Saxony gần biên giới? | Drážďany | Mnichov; Berlín | Dresden.
Které velké bavorské město je nejbližší Česku? | Thành phố lớn Bayern gần Séc? | Řezno (Regensburg) | Hamburk; Kolín nad Rýnem | Regensburg.
Které polské město je blízko Ostravy? | Thành phố Ba Lan gần Ostrava? | Katovice | Gdaňsk; Štětín | Katowice.
Jak se jmenuje druhé největší město Slovenska? | Thành phố lớn thứ hai Slovakia? | Košice | Žilina; Nitra | Košice.
Kterou řekou hraničí Slovensko s Maďarskem u Bratislavy? | Sông nào gần Bratislava? | Dunaj | Vltava; Odra | Danube.
Kdo jsou sousedé Rakouska kromě Česka? | Láng giềng khác của Áo? | Německo, Itálie, Švýcarsko, Maďarsko… | Polsko; Francie | Nhiều nước.
Od kdy je Česko v Schengenském prostoru? | Séc vào khu Schengen từ năm? | 2007 | 1993; 2004 | Tháng 12/2007.
Co znamená Schengenský prostor? | Khu Schengen là gì? | cestování bez kontroly na hranicích | společná armáda; jedno město | Đi lại không kiểm tra biên giới.
# hard
Jak dlouhá je hranice Česka přibližně? | Biên giới Séc dài khoảng? | asi 2 300 km | asi 230 km; asi 23 000 km | Khoảng 2 300 km.
Se kterým sousedem máme nejkratší hranici? | Biên giới ngắn nhất với? | se Slovenskem | s Německem; s Polskem | Slovakia (~250 km).
Kdy bylo Slovensko s Českem v jednom státě naposledy? | Lần cuối Séc và Slovakia chung một nước? | do konce roku 1992 | do roku 1945; do 2004 | Đến cuối 1992.
Jak se jmenovala společná měna ČSFR? | Tiền chung của Tiệp Khắc? | československá koruna | euro; zlotý | Koruna Tiệp Khắc.
Které sousední státy jsou v NATO? | Láng giềng nào trong NATO? | Německo, Polsko, Slovensko | jen Rakousko; žádný | Trừ Áo.
Které sousední státy jsou v EU? | Láng giềng nào trong EU? | všechny čtyři | jen Německo; žádný | Cả bốn.
Jak se řekne německy „dobrý den“ v Rakousku? | Ở Áo chào „xin chào“ thế nào? | Grüß Gott | Dzień dobry; Dobrý deň | Grüß Gott.
Jak se řekne polsky „dobrý den“? | Tiếng Ba Lan „xin chào“? | Dzień dobry | Guten Tag; Grüß Gott | Dzień dobry.
`)

export const V4_STATE = parseItems(`
# easy
Jak se jmenuje náš stát oficiálně? | Tên chính thức của nước Séc? | Česká republika | Česko-Slovensko; Království české | Cộng hòa Séc.
Kde je sídlo prezidenta? | Tổng thống làm việc ở đâu? | Pražský hrad | Brno; Lány jen | Lâu đài Praha.
Kdo vede město? | Ai đứng đầu thành phố? | starosta (primátor) | prezident; ředitel | Thị trưởng.
Kdo vede kraj? | Ai đứng đầu vùng (kraj)? | hejtman | starosta; premiér | Hejtman.
Kdo vede vládu? | Ai đứng đầu chính phủ? | předseda vlády | prezident; hejtman | Thủ tướng.
Kdo jsou ministři? | Bộ trưởng là ai? | členové vlády, kteří řídí ministerstva | poslanci; soudci | Thành viên chính phủ.
Co dělají policisté? | Cảnh sát làm gì? | chrání pořádek a bezpečnost | vaří; učí | Giữ trật tự.
Co dělají soudy? | Tòa án làm gì? | rozhodují spory a o vině | dělají zákony; vybírají daně | Xét xử.
Jak se jmenuje hymna ČR? | Quốc ca Séc? | Kde domov můj | Ach, synku; Hej, Slované | Kde domov můj.
Jaké barvy má česká vlajka? | Cờ Séc màu gì? | bílá, červená, modrá | zelená, bílá, červená; černá, žlutá | Trắng, đỏ, xanh.
# medium
Kolik let trvá volební období poslanců? | Nhiệm kỳ nghị sĩ hạ viện? | 4 roky | 2 roky; 6 let | 4 năm.
Na kolik let se volí senátor? | Nhiệm kỳ thượng nghị sĩ? | 6 let | 4 roky; 2 roky | 6 năm.
Kdo jmenuje předsedu vlády? | Ai bổ nhiệm thủ tướng? | prezident | Senát; starosta | Tổng thống.
Kdo podepisuje zákony jako poslední? | Ai ký luật cuối cùng? | prezident | hejtman; soudce | Tổng thống.
Které tři moci jsou ve státě? | Ba nhánh quyền lực? | zákonodárná, výkonná, soudní | vojenská, školní, sportovní; jen jedna | Lập pháp, hành pháp, tư pháp.
Kdo má zákonodárnou moc? | Ai có quyền lập pháp? | Parlament | vláda; soudy | Quốc hội.
Kdo má výkonnou moc? | Ai có quyền hành pháp? | vláda a prezident | Parlament; soudy | Chính phủ, tổng thống.
Kdo má soudní moc? | Ai có quyền tư pháp? | soudy | Parlament; starostové | Tòa án.
Co jsou státní symboly? | Biểu tượng quốc gia gồm? | velký a malý znak, barvy, vlajka, standarta prezidenta, pečeť, hymna | jen vlajka; jen hymna | 7 biểu tượng.
Kolik je státních symbolů ČR? | Séc có mấy biểu tượng quốc gia? | 7 | 3; 10 | 7.
Co je na standartě prezidenta napsáno? | Trên cờ tổng thống ghi gì? | Pravda vítězí | Kde domov můj; Česká republika | Sự thật chiến thắng.
Kdo může volit v Česku? | Ai được bầu cử? | občan od 18 let | každý od 10 let; jen starostové | Công dân từ 18 tuổi.
Co jsou daně? | Thuế là gì? | peníze, které platíme státu na společné věci | pokuta; kapesné | Đóng góp cho nhà nước.
Na co stát používá daně? | Nhà nước dùng thuế để làm gì? | školy, silnice, nemocnice | jen na dárky; nic | Trường, đường, bệnh viện.
# hard
Kdo byl prvním prezidentem ČR? | Tổng thống đầu tiên CH Séc? | Václav Havel | Václav Klaus; T. G. Masaryk | Havel.
Od kterého roku volí prezidenta přímo občané? | Từ năm nào dân bầu trực tiếp tổng thống? | od roku 2013 | od 1918; od 1993 | 2013.
Kolik krajů je v ČR kromě Prahy? | Séc có bao nhiêu kraj ngoài Praha? | 13 | 14; 8 | 13.
Jaké je postavení Prahy? | Praha có vị thế gì? | hlavní město a zároveň kraj | jen obec; část Středočeského kraje vždy | Thủ đô và là vùng.
Co je obec? | Obec là gì? | nejmenší samosprávný celek – vesnice nebo město | kraj; stát | Đơn vị hành chính nhỏ nhất.
Co je zastupitelstvo obce? | Hội đồng xã là gì? | zvolení lidé, kteří rozhodují o obci | policie; soud | Hội đồng được bầu.
Kdy jsou volby do zastupitelstev obcí? | Bầu hội đồng xã mấy năm một lần? | každé 4 roky | každý rok; každých 10 let | 4 năm.
Co je Ústavní soud? | Tòa án Hiến pháp là gì? | soud, který hlídá dodržování Ústavy | soud pro děti; policie | Bảo vệ Hiến pháp.
Kde sídlí Nejvyšší soud? | Tòa án tối cao ở đâu? | v Brně | v Praze; v Olomouci | Brno.
Co je Listina základních práv a svobod? | Hiến chương quyền cơ bản là gì? | součást ústavního pořádku o právech lidí | školní řád; jízdní řád | Văn bản về quyền con người.
`)

export const V5_HIST1 = parseItems(`
# easy
Jak se jmenují nejstarší lidé, kteří žili v jeskyních? | Người cổ sống trong hang gọi là? | pravěcí lidé | rytíři; mniši | Người tiền sử.
Kdo byli Keltové? | Người Celt là ai? | kmen, který žil u nás před Slovany | první čeští králové; Římané | Bộ tộc cổ.
Podle kterého kmene se jmenují Čechy (Bohemia)? | Tên Bohemia đặt theo bộ tộc nào? | podle Bójů (Keltů) | podle Slovanů; podle Římanů | Người Boii.
Kdo byl praotec Čech? | Praotec Čech là ai? | podle pověsti vůdce, který přivedl Čechy | první prezident; král | Thủ lĩnh trong truyền thuyết.
Kdo byl Přemysl Oráč? | Přemysl Oráč là ai? | podle pověsti manžel Libuše a zakladatel rodu | básník; prezident | Chồng Libuše.
Kdo byl Bivoj? | Bivoj là ai? | silák z pověsti, který přinesl kance | král; svatý | Chàng lực sĩ.
Co je Říp? | Říp là gì? | hora, kam podle pověsti přišel praotec Čech | řeka; hrad | Núi trong truyền thuyết.
Kdo byla Libuše? | Libuše là ai? | kněžna z pověsti, která věštila slávu Prahy | královna Anglie; svatá | Công chúa tiên tri.
Kdo byl svatý Václav? | Thánh Václav là ai? | český kníže a patron | král z Rakouska; básník | Công tước, thánh bảo trợ.
Kdo zabil svatého Václava? | Ai giết thánh Václav? | jeho bratr Boleslav | jeho matka; král z Francie | Em trai Boleslav.
# medium
Kdy byl zavražděn svatý Václav? | Thánh Václav bị sát hại năm nào? | 935 (nebo 929) | 1348; 1415 | 935 (hoặc 929).
Ve kterém městě byl Václav zavražděn? | Václav bị giết ở đâu? | ve Staré Boleslavi | v Praze; v Brně | Stará Boleslav.
Kdo byla svatá Ludmila? | Thánh Ludmila là ai? | babička svatého Václava | jeho sestra; královna Libuše | Bà của Václav.
Jak se jmenovala první říše Slovanů u nás? | Nhà nước Slav đầu tiên? | Velká Morava | Svatá říše římská; Habsburská monarchie | Đại Moravia.
Kdo byl Sámo? | Sámo là ai? | kupec, který vedl první slovanský svaz | král Přemyslovců; svatý | Thương nhân lập liên minh Slav.
Kdo pozval Cyrila a Metoděje? | Ai mời Cyril và Metoděj? | kníže Rostislav | Karel IV.; Přemysl Oráč | Rostislav.
Jaké písmo vytvořil Cyril? | Cyril tạo ra chữ viết nào? | hlaholici | latinku; azbuku přímo | Glagolitic.
Kdo byl prvním českým králem s dědičným titulem? | Vua Séc đầu tiên được cha truyền con nối? | Přemysl Otakar I. | Karel IV.; Václav II. | Přemysl Otakar I. (1198/1212).
Co je Zlatá bula sicilská? | Kim sắc lệnh Sicily là gì? | listina z roku 1212 potvrzující dědičný královský titul | kniha pohádek; zlatá mince | Văn kiện 1212.
Kdy vymřeli Přemyslovci po meči? | Dòng Přemysl tuyệt tự nam năm? | 1306 | 1212; 1415 | 1306 (Václav III.).
Kdo byl posledním Přemyslovcem? | Vua cuối dòng Přemysl? | Václav III. | Přemysl Otakar II.; Karel IV. | Václav III.
Kdo byl otcem Karla IV.? | Cha của Karel IV? | Jan Lucemburský | Přemysl Otakar II.; Václav IV. | Jan Lucemburský.
Kdo založil Nové Město pražské? | Ai lập Tân Thị Praha? | Karel IV. | Václav IV.; Jiří z Poděbrad | Karel IV, 1348.
Kdo byl Jan Hus? | Jan Hus là ai? | kazatel a reformátor upálený v Kostnici | král; malíř | Nhà cải cách bị thiêu.
Kde byl upálen Jan Hus? | Jan Hus bị thiêu ở đâu? | v Kostnici | v Praze; v Táboře | Konstanz.
Kdo byl Jan Žižka? | Jan Žižka là ai? | husitský vojevůdce | král; básník | Tướng Hussite.
Jaké město založili husité? | Người Hussite lập thành phố nào? | Tábor | Brno; Plzeň | Tábor.
Kdo byl „husitský král“? | Ai là „vua Hussite“? | Jiří z Poděbrad | Karel IV.; Rudolf II. | Jiří z Poděbrad.
# hard
Co chtěl Jiří z Poděbrad vytvořit pro mír v Evropě? | Jiří z Poděbrad muốn lập gì vì hòa bình? | mírový svaz panovníků | velkou armádu; novou církev | Liên minh hòa bình.
Kdo byl Přemysl Otakar II.? | Přemysl Otakar II là ai? | král železný a zlatý | první prezident; husita | „Vua sắt và vàng“.
Ve které bitvě padl Přemysl Otakar II.? | Přemysl Otakar II tử trận ở trận nào? | na Moravském poli (1278) | na Bílé hoře; u Slavkova | Moravské pole 1278.
Kdo byl Václav II.? | Václav II là ai? | král, za kterého se razily pražské groše | husita; prezident | Vua đúc đồng groš Praha.
Kde se těžilo stříbro na pražské groše? | Bạc đúc groš khai thác ở đâu? | v Kutné Hoře | v Praze; v Plzni | Kutná Hora.
Kdy byla založena univerzita v Praze? | Đại học Praha thành lập năm? | 1348 | 1415; 1918 | 1348.
Kdy byl založen Karlův most? | Cầu Charles khởi công năm? | 1357 | 1918; 1212 | 1357.
Kdo byl Václav IV.? | Václav IV là ai? | syn Karla IV. a český král | syn Jana Husa; prezident | Con trai Karel IV.
Ve kterém roce byl upálen Jan Hus? | Jan Hus bị thiêu năm nào? | 1415 | 1348; 1620 | 1415.
Co byla pražská defenestrace roku 1419? | Vụ ném qua cửa sổ 1419 là gì? | husité vyhodili konšely z oken radnice | korunovace krále; stavba mostu | Mở đầu chiến tranh Hussite.
`)

export const V5_HIST2 = parseItems(`
# easy
Kdo napsal Orbis pictus? | Ai viết „Orbis pictus“? | Jan Amos Komenský | Karel Čapek; Jan Hus | Komenský.
Jak se jmenoval rod, který vládl u nás od roku 1526? | Dòng họ trị vì từ 1526? | Habsburkové | Přemyslovci; Lucemburkové | Habsburg.
Kdo byla Marie Terezie? | Maria Theresia là ai? | panovnice, která zavedla povinnou školu | první prezidentka; svatá | Nữ hoàng, bắt buộc đi học.
Ve kterém roce zavedla Marie Terezie povinnou školní docházku? | Năm nào bắt buộc đi học? | 1774 | 1918; 1348 | 1774.
Kdo byl T. G. Masaryk? | T. G. Masaryk là ai? | první prezident Československa | král; skladatel | Tổng thống đầu tiên.
Kdy vzniklo Československo? | Tiệp Khắc ra đời? | 28. října 1918 | 1. ledna 1993; 1945 | 28/10/1918.
Kdo byl Václav Havel? | Václav Havel là ai? | spisovatel a prezident | král; malíř | Nhà văn, tổng thống.
Kdy byla sametová revoluce? | Cách mạng Nhung năm? | 1989 | 1968; 1918 | 1989.
Kdy vznikla samostatná Česká republika? | CH Séc ra đời? | 1. ledna 1993 | 28. října 1918; 17. listopadu 1989 | 1/1/1993.
Kdy vstoupila ČR do EU? | Séc vào EU năm? | 2004 | 1993; 2010 | 2004.
# medium
Co se stalo v bitvě na Bílé hoře? | Trận Bílá hora (1620)? | čeští stavové prohráli s Habsburky | Češi vyhráli nad Švédy; skončila 2. světová válka | Phe Séc thua.
Kdy byla bitva na Bílé hoře? | Trận Bílá hora năm? | 1620 | 1415; 1866 | 1620.
Co se stalo na Staroměstském náměstí v roce 1621? | Năm 1621 ở Quảng trường Phố Cổ? | poprava 27 českých pánů | korunovace; postavení orloje | Hành quyết 27 quý tộc.
Kam musel odejít Komenský? | Komenský phải lưu vong ở đâu? | do exilu – nakonec do Nizozemska | do Ameriky; do Afriky | Hà Lan.
Co je národní obrození? | Phục hưng dân tộc là gì? | snaha obnovit češtinu a českou kulturu | válka; stavba hradů | Phục hưng tiếng, văn hóa Séc.
Kdo napsal pětidílný Slovník česko-německý (1834–1839)? | Ai viết bộ từ điển Séc–Đức 5 tập (1834–1839)? | Josef Jungmann | Karel Havlíček Borovský; Jan Neruda | Jungmann.
Kdy bylo otevřeno Národní divadlo definitivně? | Nhà hát Quốc gia mở cửa chính thức năm? | 1883 | 1918; 1781 | 1883 (lần đầu 1881, cháy).
Co je Mnichovská dohoda? | Hiệp ước Munich là gì? | v roce 1938 musela ČSR odstoupit pohraničí Německu | mír po válce; obchodní smlouva | Mất vùng biên giới 1938.
Kdy začala okupace Československa Němci? | Đức chiếm Tiệp Khắc ngày? | 15. března 1939 | 1. září 1939; 1945 | 15/3/1939.
Co se stalo 17. listopadu 1939? | 17/11/1939 xảy ra gì? | nacisté zavřeli české vysoké školy | konec války; vznik ČR | Phát xít đóng cửa đại học.
Kdo osvobodil většinu Československa v roce 1945? | Ai giải phóng phần lớn Tiệp Khắc 1945? | Rudá armáda; západ Čech Američané | Francouzi; nikdo | Hồng quân; Mỹ giải phóng Plzeň.
Které město osvobodila americká armáda? | Quân Mỹ giải phóng thành phố nào? | Plzeň | Brno; Ostravu | Plzeň.
Kdy převzali moc komunisté? | Cộng sản lên nắm quyền năm? | v únoru 1948 | 1918; 1989 | Tháng 2/1948.
Co bylo Pražské jaro? | Mùa xuân Praha là gì? | snaha o svobodnější socialismus v roce 1968 | revoluce 1989; festival | Cải cách 1968.
Kdo byl Jan Palach? | Jan Palach là ai? | student, který se na protest upálil v roce 1969 | prezident; král | Sinh viên tự thiêu phản đối.
# hard
Co se stalo 21. srpna 1968? | 21/8/1968 xảy ra gì? | vpád vojsk Varšavské smlouvy | vznik Československa; sametová revoluce | Quân Hiệp ước Warszawa tiến vào.
Kdo byl Alexander Dubček? | Alexander Dubček là ai? | představitel Pražského jara | první prezident; král | Lãnh đạo Mùa xuân Praha.
Co je Charta 77? | Hiến chương 77 là gì? | prohlášení za lidská práva proti komunistické moci | zákon o škole; mírová smlouva | Tuyên bố nhân quyền.
Kdo se stal prezidentem v prosinci 1989? | Ai thành tổng thống tháng 12/1989? | Václav Havel | Gustáv Husák; Václav Klaus | Havel.
Kdy vstoupila ČR do NATO? | Séc vào NATO năm? | 1999 | 2004; 1993 | 1999.
Kdo vládl v době zrušení nevolnictví? | Ai bãi bỏ chế độ nông nô? | Josef II. (1781) | Marie Terezie 1620; Karel IV. | Josef II.
Kdy bylo zrušeno nevolnictví? | Năm bãi bỏ nông nô? | 1781 | 1848; 1918 | 1781.
Kdy byla zrušena robota? | Năm bãi bỏ lao dịch (robota)? | 1848 | 1781; 1918 | 1848.
Jak se jmenovala válka 1618–1648? | Cuộc chiến 1618–1648? | třicetiletá válka | stoletá válka; 1. světová válka | Chiến tranh Ba mươi năm.
Kdy skončila 1. světová válka? | Thế chiến 1 kết thúc năm? | 1918 | 1914; 1945 | 1918.
`)

export const V5_MAP = parseItems(`
# easy
Co je mapa? | Bản đồ là gì? | zmenšený obraz krajiny na papíře | fotka nebe; kniha | Hình thu nhỏ.
Co ukazuje šipka severu? | Mũi tên hướng bắc chỉ gì? | kde je sever | kde je moře; kde je škola | Hướng bắc.
Jakou barvou se kreslí vodstvo? | Sông hồ vẽ màu gì? | modrou | hnědou; zelenou | Xanh dương.
Jakou barvou se kreslí nížiny? | Đồng bằng vẽ màu gì? | zelenou | modrou; hnědou | Xanh lá.
Jakou barvou se kreslí vysoké hory? | Núi cao vẽ màu gì? | tmavě hnědou | zelenou; modrou | Nâu đậm.
Co je atlas? | Atlas là gì? | kniha map | slovník; mapa města | Sách bản đồ.
Co je glóbus? | Quả địa cầu là gì? | zmenšený model Země | mapa Evropy; kompas | Mô hình Trái Đất.
Co je turistická mapa? | Bản đồ du lịch là gì? | mapa se značenými cestami | mapa oceánů; plán metra | Có đường mòn.
Co ukazuje plán města? | Bản đồ thành phố cho thấy? | ulice a důležité budovy | hory světa; řeky Evropy | Đường phố.
# medium
Co je fyzická mapa? | Bản đồ tự nhiên? | ukazuje povrch – hory, nížiny, řeky | ukazuje jen státy; ukazuje počasí | Địa hình.
Co je politická mapa? | Bản đồ chính trị? | ukazuje státy a hranice | ukazuje hory; ukazuje lesy | Nước, biên giới.
Co je tematická mapa? | Bản đồ chuyên đề? | mapa jednoho tématu, např. počasí nebo obyvatel | každá mapa; jen plán | Theo một chủ đề.
Co je měřítko 1 : 50 000? | Tỉ lệ 1 : 50 000? | 1 cm na mapě = 500 m | 1 cm = 50 km; 1 cm = 5 m | 500 m.
Co je grafické měřítko? | Thước tỉ lệ vẽ là gì? | úsečka s délkami na mapě | barevná legenda; šipka | Đoạn thẳng có độ dài.
Co jsou rovnoběžky? | Vĩ tuyến là gì? | čáry rovnoběžné s rovníkem | čáry od pólu k pólu; řeky | Song song xích đạo.
Co jsou poledníky? | Kinh tuyến là gì? | čáry spojující severní a jižní pól | čáry rovnoběžné s rovníkem; hranice | Nối hai cực.
Kudy vede nultý poledník? | Kinh tuyến gốc đi qua? | přes Greenwich u Londýna | přes Prahu; přes Paříž | Greenwich.
Co je zeměpisná šířka? | Vĩ độ là gì? | vzdálenost od rovníku ve stupních | výška hory; délka řeky | Cách xích đạo.
Co je zeměpisná délka? | Kinh độ là gì? | vzdálenost od nultého poledníku ve stupních | od rovníku; od moře | Cách kinh tuyến gốc.
Jak se jmenuje bod nejvyšší hory na mapě? | Điểm cao ghi trên bản đồ? | kóta | legenda; azimut | Điểm cao.
Co ukazují vrstevnice blízko u sebe? | Đường đồng mức sát nhau cho biết? | strmý svah | rovinu; vodu | Dốc đứng.
# hard
Na mapě 1 : 50 000 je cesta dlouhá 6 cm. Kolik je to? | 6 cm trên bản đồ 1:50 000? | 3 km | 30 km; 300 m | 6 × 500 m.
Na mapě 1 : 200 000 je vzdálenost 4 cm. Kolik je to? | 4 cm trên bản đồ 1:200 000? | 8 km | 80 km; 800 m | 4 × 2 km.
Skutečná vzdálenost 5 km. Kolik cm na mapě 1 : 100 000? | 5 km trên bản đồ 1:100 000 là mấy cm? | 5 cm | 50 cm; 0,5 cm | 1 cm = 1 km.
Skutečná vzdálenost 1 km. Kolik cm na mapě 1 : 25 000? | 1 km trên bản đồ 1:25 000? | 4 cm | 25 cm; 0,4 cm | 1 cm = 250 m.
Která mapa je podrobnější: 1 : 25 000, nebo 1 : 500 000? | Bản đồ nào chi tiết hơn? | 1 : 25 000 | 1 : 500 000; obě stejně | Mẫu số nhỏ hơn.
Na jaké zeměpisné šířce leží Česko přibližně? | Séc nằm ở vĩ độ khoảng? | 49–51° severní šířky | 10° jižní šířky; 70° severní šířky | Khoảng 49–51° Bắc.
Co je GPS souřadnice? | Tọa độ GPS là gì? | přesná poloha podle šířky a délky | adresa ulice; PSČ | Vị trí theo kinh vĩ độ.
Co je obrys státu? | Đường viền quốc gia là gì? | tvar hranic státu na mapě | barva vlajky; hlavní město | Hình dáng biên giới.
`)

export const V5_EUROPE = parseItems(`
# medium
Které pohoří je nejvyšší v Evropě (Alpy)? | Dãy núi cao nhất châu Âu? | Alpy | Karpaty; Pyreneje | Alps.
Které pohoří odděluje Španělsko a Francii? | Dãy núi giữa Tây Ban Nha và Pháp? | Pyreneje | Alpy; Karpaty | Pyrenees.
Která řeka teče přes Paříž? | Sông chảy qua Paris? | Seina | Temže; Dunaj | Seine.
Jak se jmenuje největší ostrov Evropy? | Đảo lớn nhất châu Âu? | Velká Británie | Island; Sicílie | Đảo Anh.
Který poloostrov má tvar boty? | Bán đảo hình chiếc ủng? | Apeninský (Itálie) | Pyrenejský; Skandinávský | Ý.
Který poloostrov tvoří Norsko a Švédsko? | Bán đảo của Na Uy, Thụy Điển? | Skandinávský | Balkánský; Apeninský | Scandinavia.
Na kterém poloostrově je Řecko? | Hy Lạp ở bán đảo nào? | Balkánském | Pyrenejském; Skandinávském | Balkan.
Co je Evropská unie? | Liên minh châu Âu là gì? | společenství evropských států | jeden stát; armáda | Cộng đồng các nước.
Kolik států má EU (od roku 2020)? | EU có bao nhiêu nước (từ 2020)? | 27 | 12; 50 | 27.
Kde sídlí většina institucí EU? | Phần lớn cơ quan EU ở đâu? | v Bruselu | v Praze; v Londýně | Brussels.
# hard
Který stát odešel z EU v roce 2020? | Nước nào rời EU năm 2020? | Spojené království | Norsko; Švýcarsko | Anh.
Jak se jmenuje vlajka EU? | Cờ EU trông thế nào? | modrá s 12 žlutými hvězdami | červená s křížem; zelená | Xanh 12 sao vàng.
Jaká je hymna EU? | Quốc ca EU? | Óda na radost | Kde domov můj; Marseillaisa | Ode to Joy.
Kdy je Den Evropy? | Ngày châu Âu? | 9. května | 1. ledna; 28. října | 9/5.
Která sopka je na Sicílii? | Núi lửa ở Sicily? | Etna | Vesuv; Hekla | Etna.
Které moře je mezi Evropou a Afrikou? | Biển giữa châu Âu và châu Phi? | Středozemní | Severní; Baltské | Địa Trung Hải.
Která úžina odděluje Evropu od Afriky u Španělska? | Eo biển giữa Tây Ban Nha và Phi? | Gibraltarský průliv | Bospor; Lamanšský průliv | Gibraltar.
Který průliv odděluje Velkou Británii od Francie? | Eo biển giữa Anh và Pháp? | Lamanšský průliv | Gibraltar; Bospor | Eo biển Manche.
`)
