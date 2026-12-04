// Přírodověda lớp 4 – câu bổ sung
import { parseItems } from './parse'

export const PR4_ECO = parseItems(`
# easy
Kde žije liška? | Cáo sống ở đâu? | v lese v noře | v rybníce; na stromě v hnízdě | Hang trong rừng.
Kde žije ježek? | Nhím sống ở đâu? | v zahradách a lesích | v moři; na poušti | Vườn, rừng.
Kde žije štika? | Cá chó sống ở đâu? | v řekách a rybnících | v lese; na louce | Sông, ao.
Kde žije datel? | Chim gõ kiến sống ở đâu? | v lese na stromech | v rybníce; pod zemí | Trên cây trong rừng.
Kde žije skřivan? | Chim sơn ca sống ở đâu? | na polích | v jeskyni; v řece | Cánh đồng.
Kde žije čáp? | Cò sống/kiếm ăn ở đâu? | u vody a na loukách | v hlubokém lese; v horách na sněhu | Gần nước, đồng cỏ.
Kde žije kachna divoká? | Vịt trời sống ở đâu? | u rybníků a řek | na poušti; v lese na stromech | Ao, sông.
Kde roste leknín? | Hoa súng mọc ở đâu? | na hladině rybníka | na louce; v lese | Mặt ao.
Kde roste rákos? | Sậy mọc ở đâu? | na březích rybníků | na střechách; na poli s pšenicí | Bờ ao.
Kde roste kopretina? | Cúc trắng mọc ở đâu? | na louce | v rybníce; v jeskyni | Đồng cỏ.
Kde rostou houby nejčastěji? | Nấm mọc nhiều ở đâu? | v lese | na poušti; v moři | Trong rừng.
Kde žije veverka? | Sóc sống ở đâu? | v lese a parcích | v rybníce; pod zemí | Rừng, công viên.
Co je ekosystém les? | Hệ sinh thái rừng là gì? | společenstvo rostlin a zvířat v lese | jeden strom; jen houby | Cộng đồng sinh vật trong rừng.
Kdo jsou ptáci, kteří zpívají v lese? | Chim nào hót trong rừng? | drozd, kos, pěnkava | kapr; žába | Chim hót.
# medium
Jaká jsou patra lesa? | Các tầng rừng gồm? | mechové, bylinné, keřové, stromové | horní a dolní jen; žádná | 4 tầng.
Které patro lesa je nejníž? | Tầng thấp nhất của rừng? | mechové | stromové; keřové | Tầng rêu.
Které patro lesa je nejvýš? | Tầng cao nhất? | stromové | mechové; bylinné | Tầng cây gỗ.
Co je býložravec? | Động vật ăn cỏ là gì? | zvíře, které jí rostliny | zvíře, které jí maso; houba | Ăn thực vật.
Co je masožravec? | Động vật ăn thịt là gì? | zvíře, které jí jiná zvířata | zvíře jedící trávu; rostlina | Ăn động vật khác.
Co je všežravec? | Động vật ăn tạp là gì? | zvíře, které jí rostliny i maso | jen trávu; jen maso | Ăn cả hai.
Je zajíc býložravec, nebo masožravec? | Thỏ rừng ăn cỏ hay ăn thịt? | býložravec | masožravec; všežravec | Ăn cỏ.
Je vlk býložravec, nebo masožravec? | Sói ăn cỏ hay ăn thịt? | masožravec | býložravec; nežere nic | Ăn thịt.
Je medvěd býložravec, nebo všežravec? | Gấu là? | všežravec | býložravec; nejí nic | Ăn tạp.
Doplň řetězec: žalud → sojka → ? | Chuỗi: quả sồi → chim giẻ cùi → ? | jestřáb | kapr; srnka | Diều hâu ăn giẻ cùi.
Doplň řetězec: řasy → ? → štika | Chuỗi: tảo → ? → cá chó | malá ryba | srnka; liška | Cá nhỏ.
Doplň řetězec: tráva → kobylka → ? | Chuỗi: cỏ → châu chấu → ? | žába | kráva; veverka | Ếch.
Doplň řetězec: semena → myš → ? | Chuỗi: hạt → chuột → ? | sova | srnka; kapr | Cú.
Kdo je v potravním řetězci první? | Ai đứng đầu chuỗi thức ăn? | rostliny | dravci; houby vždy | Thực vật (sinh vật sản xuất).
Co je dravec? | Thú săn mồi là gì? | zvíře, které loví jiná zvířata | rostlina; mládě | Săn con khác.
Který pták je dravec? | Chim nào săn mồi? | káně | vrabec; holub | Diều (káně).
Které zvíře žije na louce a hrabe chodbičky? | Con nào ở đồng cỏ đào hang? | krtek | kapr; vlaštovka | Chuột chũi.
Proč jsou v lese důležité houby a žížaly? | Vì sao nấm và giun quan trọng trong rừng? | rozkládají zbytky a tvoří půdu | jedí stromy; nemají význam | Phân hủy, tạo đất.
Který hmyz žije v mraveništi? | Côn trùng nào sống trong tổ? | mravenec | včela samotářka; motýl | Kiến.
Kdo staví hráze na řece? | Con nào đắp đập trên sông? | bobr | vydra; kapr | Hải ly.
# hard
Proč mravenci pomáhají lesu? | Vì sao kiến có ích cho rừng? | uklízejí odpad a rozšiřují semena | kácí stromy; jedí kořeny | Dọn rác, phát tán hạt.
Proč se nesmí rušit zvířata v hnízdech? | Vì sao không quấy tổ chim? | rodiče mohou mláďata opustit | hnízdo spadne vždy; nic | Bố mẹ có thể bỏ con.
Co je přirozený rozklad? | Phân hủy tự nhiên là gì? | rozpad mrtvých rostlin a zvířat na živiny | hoření; zmrznutí | Thành chất dinh dưỡng.
Co se stane, když z lesa zmizí všichni dravci? | Nếu thú săn mồi biến mất? | přemnoží se jiná zvířata | les bude zdravější vždy; nic | Con mồi sinh sôi quá mức.
Co je hmyzožravec? | Động vật ăn côn trùng? | zvíře, které jí hmyz – např. ježek | kráva; zajíc | Ăn côn trùng.
Které zvíře u nás žije ve vodě i na souši a dýchá plícemi? | Con nào sống cả dưới nước và trên cạn? | skokan (žába) | kapr; vrabec | Ếch (lưỡng cư).
Proč mají ryby žábry? | Vì sao cá có mang? | dýchají kyslík z vody | aby plavaly rychleji; na jídlo | Thở oxy trong nước.
Co je rybník za ekosystém? | Ao là hệ sinh thái gì? | vodní, uměle vytvořený člověkem | přírodní moře; poušť | Hệ sinh thái nước nhân tạo.
Proč se rybníky na podzim vypouštějí? | Vì sao tháo cạn ao mùa thu? | loví se z nich kapři | aby se čistila voda vždy; kvůli bruslení | Đánh bắt cá chép.
Co je výlov rybníka? | „Výlov“ là gì? | sklizeň ryb z vypuštěného rybníka | koupání; stavba hráze | Thu hoạch cá.
Jak se jmenuje největší rybník v Česku? | Ao lớn nhất Séc? | Rožmberk | Bezdrev; Máchovo jezero | Rožmberk.
Kdo postavil mnoho jihočeských rybníků? | Ai xây nhiều ao Nam Bohemia? | Jakub Krčín a Štěpánek Netolický | Karel IV.; Masaryk | Krčín, Netolický.
`)

export const PR4_PLANTS = parseItems(`
# easy
Které části má květ? | Hoa gồm các phần nào? | korunní plátky, tyčinky a pestík | kořen a kmen; listy a šišky | Cánh, nhị, nhụy.
Co je pyl? | Phấn hoa là gì? | žlutý prášek v květu | semeno; listové barvivo | Bột vàng trong hoa.
Která část houby je pod zemí? | Phần nấm dưới đất? | podhoubí | klobouk; třeň | Sợi nấm.
Jak se jmenuje noha houby? | Chân nấm gọi là? | třeň | klobouk; lupeny | Cuống nấm.
Je houba rostlina? | Nấm có phải thực vật? | ne | ano; jen jedlá | Không, là giới riêng.
Proč rostliny potřebují světlo? | Vì sao cây cần ánh sáng? | aby si vyrobily potravu | aby viděly; aby spaly | Để tạo thức ăn.
Co je ovoce? | Trái cây là gì? | plody, které jíme sladké | kořeny; listy | Quả ăn ngọt.
Co je zelenina? | Rau là gì? | jedlé části rostlin – kořeny, listy, plody | jen houby; sladké plody stromů | Phần ăn được của cây.
Která rostlina kvete brzy zjara ještě před listy? | Cây nào nở hoa đầu xuân trước khi ra lá? | podběl | slunečnice; jiřina | Cây bạc đầu (podběl).
# medium
Co je fotosyntéza? | Quang hợp là gì? | výroba cukru v listech ze světla, vody a CO₂ | dýchání zvířat; hoření | Tạo đường nhờ ánh sáng.
Co rostlina uvolňuje při fotosyntéze? | Quang hợp thải ra gì? | kyslík | oxid uhličitý; dusík | Oxy.
Co je chlorofyl? | Diệp lục là gì? | zelené barvivo v listech | druh houby; část kořene | Chất màu xanh.
Jak se rostliny rozmnožují? | Cây sinh sản thế nào? | semeny, výhonky, hlízami | jen houbami; nijak | Hạt, chồi, củ.
Jak se rozmnožují jahodníky? | Dâu tây sinh sản thế nào? | i šlahouny | jen šiškami; výtrusy | Bằng thân bò (šlahouny).
Jak se rozmnožují houby? | Nấm sinh sản thế nào? | výtrusy | semeny; hlízami | Bào tử.
Jak se rozmnožují kapradiny? | Dương xỉ sinh sản thế nào? | výtrusy | semeny v šiškách; květy | Bào tử.
Které houby mají bílé lupeny a prsten na třeni a jsou nebezpečné? | Nấm nào có phiến trắng, vòng ở cuống và nguy hiểm? | muchomůrky – jsou nebezpečné | hřib; křemenáč | Nấm amanita có phiến trắng, vòng.
Co dělá včela na květu? | Ong làm gì trên hoa? | sbírá nektar a pyl, opyluje | jí listy; staví hnízdo | Lấy mật, thụ phấn.
Co je nektar? | Mật hoa là gì? | sladká šťáva v květu | pyl; semeno | Nước ngọt trong hoa.
Které rostliny jsou dřeviny? | Cây thân gỗ gồm? | stromy a keře | byliny; mechy | Cây gỗ, bụi.
Co jsou byliny? | Cây thân thảo là gì? | rostliny s měkkým stonkem | stromy; keře | Thân mềm.
Které stromy kvetou jehnědami? | Cây nào ra hoa dạng đuôi sóc? | líska a bříza | jabloň; třešeň | Phỉ, bạch dương.
Co se vyrábí z lnu? | Từ cây lanh làm gì? | látky a olej | papír; sklo | Vải, dầu.
Co se vyrábí z cukrové řepy? | Củ cải đường làm gì? | cukr | mouka; olej | Đường.
Co se vyrábí ze slunečnice? | Hướng dương làm gì? | olej | cukr; mouka | Dầu.
Co se vyrábí z chmele? | Hoa bia (chmel) dùng làm gì? | pivo | chléb; sýr | Bia.
# hard
Proč muchomůrka zelená je tak nebezpečná? | Vì sao nấm Amanita xanh nguy hiểm? | je smrtelně jedovatá a podobá se jedlým | je ošklivá; je hořká | Cực độc, giống nấm ăn được.
Co uděláme, když se někdo otráví houbami? | Ngộ độc nấm thì làm gì? | ihned voláme 155 | počkáme do zítřka; dáme mu mléko | Gọi 155 ngay.
Co je mykorhiza? | Mycorrhiza là gì? | spolupráce hub a kořenů stromů | nemoc listů; druh plodu | Nấm cộng sinh với rễ.
Proč kvete pampeliška jen za slunce? | Vì sao bồ công anh chỉ nở khi có nắng? | květ se otevírá na světle | bojí se včel; je to náhoda | Mở khi có ánh sáng.
Co je jednoletá rostlina? | Cây một năm là gì? | vyroste, vykvete a uhyne za jeden rok | žije 100 let; nikdy nekvete | Sống một năm.
Co je vytrvalá rostlina? | Cây lâu năm là gì? | žije mnoho let | žije jen jedno léto; nemá kořen | Sống nhiều năm.
Co jsou mechy? | Rêu là gì? | drobné rostliny bez květů, které drží vodu | houby; stromy | Cây nhỏ giữ nước.
Proč jsou mechy v lese důležité? | Vì sao rêu quan trọng? | zadržují vodu jako houba | jsou jedlé; vyrábějí dřevo | Giữ nước.
Kterou část brokolice jíme? | Ăn phần nào của bông cải xanh? | květ (poupata) | kořen; semena | Nụ hoa.
Kterou část celeru bulvového jíme? | Ăn phần nào của cần tây củ? | bulvu – zesílený kořen | květ; plod | Củ.
Co je jedovatý plod? | Quả độc là gì? | např. plody rulíku zlomocného | jablko; jahoda | Ví dụ quả cà độc dược.
Proč nejíme bobule, které neznáme? | Vì sao không ăn quả mọng lạ? | mohou být jedovaté | jsou kyselé; jsou malé | Có thể có độc.
`)

export const PR4_MATTER = parseItems(`
# easy
Sklo je látka… | Thủy tinh là chất… | pevná | kapalná; plynná | Rắn.
Olej je látka… | Dầu là chất… | kapalná | pevná; plynná | Lỏng.
Pára z hrnce je látka… | Hơi nước là chất… | plynná | pevná; kapalná | Khí.
Čím měříme čas? | Đo thời gian bằng gì? | hodinami | teploměrem; metrem | Đồng hồ.
Čím vážíme? | Cân bằng gì? | váhou | metrem; hodinami | Cái cân.
V čem měříme délku? | Chiều dài đo bằng đơn vị? | v metrech | v litrech; v kilogramech | Mét.
V čem měříme teplotu? | Nhiệt độ đo bằng? | ve stupních Celsia | v litrech; v metrech | Độ C.
Co je těžší: 1 kg peří, nebo 1 kg železa? | 1 kg lông hay 1 kg sắt nặng hơn? | stejně | železo; peří | Như nhau.
Kolik gramů má kilogram? | 1 kg bằng mấy gam? | 1 000 | 100; 10 | 1 000 g.
Kolik mililitrů má litr? | 1 lít bằng mấy ml? | 1 000 | 100; 10 | 1 000 ml.
Kolik centimetrů má metr? | 1 m bằng mấy cm? | 100 | 1 000; 10 | 100 cm.
Kolik metrů má kilometr? | 1 km bằng mấy m? | 1 000 | 100; 10 000 | 1 000 m.
# medium
Co je vlastnost látky? | Tính chất của chất là gì? | např. barva, tvrdost, vůně | jméno výrobce; cena | Màu, độ cứng...
Která látka je průhledná? | Chất nào trong suốt? | sklo | dřevo; železo | Thủy tinh.
Která látka je pružná? | Chất nào đàn hồi? | guma | sklo; kámen | Cao su.
Která látka je křehká? | Chất nào giòn, dễ vỡ? | sklo | guma; vlna | Thủy tinh.
Která látka vede teplo dobře? | Chất nào dẫn nhiệt tốt? | kov | dřevo; vzduch | Kim loại.
Proč má hrnec dřevěné nebo plastové držadlo? | Vì sao quai nồi bằng gỗ/nhựa? | špatně vede teplo, nespálíme se | je lehčí vždy; kvůli barvě | Không dẫn nhiệt.
Co je roztok? | Dung dịch là gì? | směs, ve které se látka rozpustila, např. sladký čaj | písek ve vodě; olej na vodě | Chất tan trong nước.
Co se stane s olejem ve vodě? | Dầu vào nước thì sao? | plave nahoře, nerozpustí se | rozpustí se; klesne ke dnu | Nổi, không tan.
Jak rychleji rozpustíme cukr? | Làm đường tan nhanh hơn? | v teplé vodě a mícháním | ve studené vodě bez míchání; v oleji | Nước ấm, khuấy.
Jak získáme sůl ze slané vody? | Lấy muối từ nước muối? | vodu odpaříme | vodu zmrazíme; přecedíme sítem | Cho bay hơi nước.
Co je hustota? | Khối lượng riêng là gì? | jak těžká je látka v určitém objemu | barva; teplota | Nặng nhẹ theo thể tích.
Proč plave loď ze železa? | Vì sao tàu sắt nổi? | má uvnitř hodně vzduchu | železo je lehké; kvůli barvě | Chứa nhiều không khí.
Co je magnetická látka? | Chất có từ tính? | látka, kterou přitahuje magnet, např. železo | dřevo; plast | Sắt, niken...
Kde má magnet nejsilnější účinek? | Nam châm hút mạnh nhất ở đâu? | na pólech | uprostřed; nikde | Hai cực.
Jak se jmenují póly magnetu? | Hai cực nam châm tên gì? | severní a jižní | horní a dolní; levý a pravý | Bắc và nam.
# hard
Co se stane, když přiblížíme dva stejné póly magnetů? | Hai cực cùng tên lại gần thì sao? | odpuzují se | přitahují se; nic | Đẩy nhau.
Co se stane, když přiblížíme opačné póly? | Hai cực khác tên lại gần? | přitahují se | odpuzují se; zmizí | Hút nhau.
Proč kompas ukazuje sever? | Vì sao la bàn chỉ bắc? | Země je velký magnet | kvůli slunci; náhodou | Trái Đất như nam châm.
Při jaké teplotě vře voda? | Nước sôi ở bao nhiêu độ? | 100 °C | 50 °C; 0 °C | 100 °C.
Co je hoření? | Sự cháy là gì? | rychlá reakce látky s kyslíkem, vzniká teplo a světlo | tání; mrznutí | Phản ứng với oxy.
Co potřebuje oheň k hoření? | Lửa cần gì để cháy? | palivo, kyslík a teplo | jen vodu; jen písek | Nhiên liệu, oxy, nhiệt.
Proč dusíme oheň dekou? | Vì sao dập lửa bằng chăn? | zamezíme přístupu kyslíku | deka je mokrá vždy; ochladí ho | Ngăn oxy.
Proč nehasíme vodou hořící olej? | Vì sao không dập dầu cháy bằng nước? | olej vystříkne a oheň se rozšíří | voda je drahá; nic se nestane | Dầu bắn, lửa lan.
Co je objem? | Thể tích là gì? | kolik místa látka zabírá | hmotnost; teplota | Chiếm bao nhiêu chỗ.
Co je hmotnost? | Khối lượng là gì? | kolik látky těleso obsahuje (v kg) | délka; čas | Lượng chất (kg).
Kolik kilogramů má tuna? | 1 tấn bằng mấy kg? | 1 000 | 100; 10 000 | 1 000 kg.
Kolik litrů má hektolitr? | 1 hectolit bằng mấy lít? | 100 | 10; 1 000 | 100 l.
Kolik minut má hodina a kolik sekund minuta? | 1 giờ mấy phút, 1 phút mấy giây? | 60 a 60 | 100 a 100; 60 a 100 | 60 và 60.
`)

export const PR4_WEATHER = parseItems(`
# easy
Co nás chrání před deštěm? | Cái gì che mưa? | deštník | slunečník na pláž jen; čepice z papíru | Ô.
Jaké počasí je, když svítí slunce a nejsou mraky? | Nắng không mây gọi là? | jasno | zataženo; mlha | Trời quang.
Jaké počasí je, když je celá obloha v mracích? | Mây kín trời gọi là? | zataženo | jasno; duha | U ám.
Co uslyšíme při bouřce? | Khi giông nghe gì? | hrom | zpěv ptáků vždy; nic | Sấm.
Co uvidíme při bouřce na obloze? | Khi giông thấy gì? | blesk | duhu vždy; hvězdy | Chớp.
Co je mrholení? | Mưa phùn là gì? | slabý déšť z drobných kapek | sněžení; kroupy | Mưa nhỏ.
Co je liják? | Mưa rào lớn? | velmi silný déšť | sníh; mlha | Mưa to.
Co je vánice? | Bão tuyết là gì? | silné sněžení s větrem | letní déšť; mlha | Tuyết và gió.
Kdy vzniká námraza? | Băng bám khi nào? | když mrzne | když je horko; v létě | Khi đóng băng.
Kdo předpovídá počasí? | Ai dự báo thời tiết? | meteorologové | hasiči; lékaři | Nhà khí tượng.
# medium
Co je meteorologická stanice? | Trạm khí tượng là gì? | místo, kde se měří počasí | letiště jen; nádraží | Nơi đo thời tiết.
Co měří barometr? | Khí áp kế đo gì? | tlak vzduchu | teplotu; srážky | Áp suất không khí.
Co měří vlhkoměr? | Ẩm kế đo gì? | vlhkost vzduchu | vítr; tlak | Độ ẩm.
Co ukazuje korouhvička? | Chong chóng gió chỉ gì? | směr větru | teplotu; čas | Hướng gió.
Jak se jmenuje vítr, který vane od severu? | Gió từ hướng bắc gọi là? | severní vítr | jižní vítr; západní vítr | Gió bắc.
Jaké mraky přinášejí bouřku? | Mây nào mang giông? | bouřkové kupy (cumulonimby) | řasy (cirry); žádné | Mây vũ tích.
Jak vypadají řasy (cirry)? | Mây ti trông thế nào? | tenké, vláknité vysoko na obloze | tmavé a nízko; jako mlha | Mảnh, như sợi.
Proč je v zimě zima? | Vì sao mùa đông lạnh? | slunce svítí šikmo a krátce | Země je dál od Slunce; mraky vždy | Nắng xiên, ngày ngắn.
Co je klima (podnebí)? | Khí hậu là gì? | dlouhodobé počasí v určité oblasti | počasí dnes; teplota vody | Thời tiết lâu dài.
Jaké podnebí má Česko? | Khí hậu Séc là? | mírné | tropické; polární | Ôn đới.
Co je tornádo? | Lốc xoáy là gì? | velmi silný otáčivý vítr | lehký vánek; déšť | Gió xoáy mạnh.
Kde v Česku bývá nejvíc sněhu? | Ở Séc tuyết nhiều nhất ở đâu? | na horách | v Praze; v nížinách u Labe | Vùng núi.
Co je sucho? | Hạn hán là gì? | dlouho neprší a chybí voda | velká povodeň; mráz | Lâu không mưa.
Co je povodeň? | Lũ lụt là gì? | řeka se vylije z břehů | dlouhé sucho; vánice | Sông tràn bờ.
# hard
Proč je nad horami častěji déšť? | Vì sao trên núi hay mưa? | vzduch stoupá, ochlazuje se a pára se sráží | hory přitahují mraky magnetem; náhoda | Không khí bốc lên, lạnh, ngưng tụ.
Co je inverze? | Nghịch nhiệt là gì? | nahoře je tepleji než dole a ve městě se drží smog | silná bouřka; ranní rosa | Lớp nóng phía trên giữ khói bụi.
Jak se měří síla větru? | Đo sức gió bằng? | Beaufortovou stupnicí nebo v m/s | v litrech; ve stupních Celsia | Thang Beaufort.
Jak daleko je bouřka, když hrom zazní 3 s po blesku? | Sấm sau chớp 3 giây thì giông cách bao xa? | asi 1 km | 3 km; 100 m | Âm thanh ~340 m/s.
Proč nemáme v bouřce plavat? | Vì sao không bơi khi có giông? | voda vede elektřinu z blesku | voda je studená; ryby koušou | Nước dẫn điện.
Co je skleníkový efekt? | Hiệu ứng nhà kính là gì? | plyny v ovzduší drží teplo u Země | chlad v zimě; pěstování ve skleníku | Khí giữ nhiệt.
Co znamená předpověď „přeháňky“? | Dự báo „mưa rào rải rác“ nghĩa là? | krátký déšť střídaný se sluncem | celodenní déšť; sníh | Mưa ngắn xen nắng.
Proč se letadla vyhýbají bouřkám? | Vì sao máy bay tránh giông? | silné proudy vzduchu a blesky | je tam tma; kvůli duze | Gió mạnh, sét.
Co je ozónová vrstva? | Tầng ôzôn là gì? | vrstva, která chrání před UV zářením | vrstva mraků; vrstva ledu | Lớp chắn tia UV.
Proč se mažeme opalovacím krémem i když je zataženo? | Vì sao bôi kem chống nắng cả khi trời âm u? | UV záření prochází mraky | krém hřeje; kvůli vůni | Tia UV xuyên qua mây.
`)

export const PR4_MORE = {
  eco: parseItems(`
# easy
Které zvíře žije v lese a má ostny? | Con nào trong rừng có gai? | ježek | srnka; liška | Nhím.
Které zvíře žije v rybníce a kváká? | Con nào sống ở ao và kêu ộp ộp? | žába | kapr; kachna divoká jen | Ếch.
Které zvíře si staví hnízdo z větviček na stromě? | Con nào làm tổ bằng cành trên cây? | straka | kapr; krtek | Chim ác là.
Kde žije sýkora? | Chim sẻ ngô sống ở đâu? | v lesích a zahradách | v moři; pod zemí | Rừng, vườn.
Které stromy rostou v lužním lese u řek? | Cây nào mọc ở rừng ven sông? | vrby a olše | smrky na skalách; kaktusy | Liễu, trăn.
Která rostlina roste na skalách a zídkách? | Cây nào mọc trên đá? | mech a lišejníky | leknín; rákos | Rêu, địa y.
Kde žije pstruh potoční? | Cá hồi suối sống ở đâu? | v horských potocích | v teplém rybníce; v moři | Suối núi.
Které zvíře žije na poli a dělá hromádky hlíny? | Con nào ở cánh đồng đùn đất? | krtek | zajíc; bažant | Chuột chũi.
Který pták hnízdí na zemi v poli? | Chim nào làm tổ dưới đất ngoài đồng? | koroptev | čáp; vlaštovka | Gà gô.
Které zvíře je v lese aktivní hlavně v noci? | Con nào hoạt động ban đêm? | sova | veverka; datel | Cú.
# medium
Proč má zajíc dlouhé uši? | Vì sao thỏ rừng tai dài? | dobře slyší nebezpečí | aby lépe viděl; kvůli zimě | Nghe tốt.
Proč má datel silný zobák? | Vì sao chim gõ kiến mỏ khỏe? | tluče do kůry a hledá hmyz | aby zpíval; aby plaval | Gõ vỏ cây tìm sâu.
Proč je veverka užitečná lesu? | Vì sao sóc có ích cho rừng? | zahrabe semena a ta vyrostou | jí kůru; ničí hnízda | Vùi hạt, hạt nảy mầm.
Kdo na rybníce loví ryby a má dlouhý krk? | Con nào cổ dài bắt cá ở ao? | volavka | vrabec; sýkora | Diệc.
Které zvíře je obojživelník? | Con nào là lưỡng cư? | čolek | ještěrka; užovka | Sa giông.
Které zvíře je plaz? | Con nào là bò sát? | užovka | žába; mlok | Rắn nước.
Který had je u nás jedovatý? | Rắn độc ở Séc là? | zmije obecná | užovka obojková; slepýš | Rắn lục.
Je slepýš had? | Slepýš có phải rắn không? | ne, je to beznohá ještěrka | ano, jedovatý; ano, vodní | Thằn lằn không chân.
Co dělá rybářský orel (orlovec) nebo ledňáček? | Chim bói cá làm gì? | loví ryby | jí žaludy; staví hráze | Bắt cá.
Co je biotop? | Sinh cảnh là gì? | místo, kde určité organismy žijí | druh jídla; zvířecí hra | Nơi sống.
# hard
Co je potravní pyramida? | Tháp sinh thái là gì? | dole hodně rostlin, nahoře málo dravců | dole dravci, nahoře rostliny; vše stejně | Đáy nhiều thực vật, đỉnh ít thú săn.
Proč je dravců v lese méně než býložravců? | Vì sao thú săn ít hơn thú ăn cỏ? | potřebují hodně kořisti | jsou menší; nemají mláďata | Cần nhiều con mồi.
Co je symbióza? | Cộng sinh là gì? | soužití dvou organismů ku prospěchu obou | boj o potravu; lov | Hai loài cùng có lợi.
Co je lišejník? | Địa y là gì? | soužití houby a řasy | druh mechu; kámen | Nấm + tảo.
Co znamená, že lišejníky ukazují čistotu vzduchu? | Địa y cho biết gì về không khí? | ve špinavém vzduchu nerostou | rostou jen ve smogu; nic | Không mọc khi ô nhiễm.
Proč jsou staré duté stromy důležité? | Vì sao cây già rỗng quan trọng? | žijí v nich sovy, netopýři a hmyz | jsou nebezpečné vždy; nic | Nơi ở cho động vật.
`),
  plants: parseItems(`
# easy
Která část jabloně je jablko? | Quả táo là bộ phận nào của cây? | plod | květ; kořen | Quả.
Kde má rostlina semena? | Hạt nằm ở đâu? | v plodech | v kořenech; v listech | Trong quả.
Co potřebuje semínko, aby vyklíčilo? | Hạt cần gì để nảy mầm? | vodu, teplo a vzduch | tmu a sucho; mráz | Nước, ấm, không khí.
Jakou barvu má list v létě? | Lá mùa hè màu gì? | zelenou | modrou; bílou | Xanh.
Kdy listy žloutnou? | Lá vàng khi nào? | na podzim | na jaře; v létě | Mùa thu.
Která houba má hnědý klobouk, rourky a břichatý třeň? | Nấm mũ nâu, có ống và chân phình? | hřib smrkový | muchomůrka červená; muchomůrka zelená | Nấm hřib.
Co roste v lese po dešti? | Sau mưa trong rừng mọc gì? | houby | kaktusy; banány | Nấm.
Jak sbíráme houby správně? | Hái nấm đúng cách? | vykroutíme nebo uřízneme a podhoubí zakryjeme | vytrháme i s hlínou a rozházíme; kopeme | Xoay/cắt, giữ sợi nấm.
# medium
Které ovoce má pecku? | Quả nào có hạch? | třešně a švestky | jahody; banány | Anh đào, mận.
Které ovoce má jádřinec? | Quả nào có lõi hạt? | jablko a hruška | třešeň; meruňka | Táo, lê.
Co je bobule? | Quả mọng là gì? | dužnatý plod s více semeny, např. rybíz | ořech; šiška | Như lý chua, nho.
Které stromy mají jehlice po dvou? | Cây lá kim mọc cặp đôi? | borovice | smrk; jedle | Thông.
Jak poznáme jedli od smrku? | Phân biệt linh sam với vân sam? | jedle má šišky vzpřímené | jedle nemá jehlice; smrk je listnatý | Nón linh sam dựng đứng.
Které obilí má dlouhé osiny? | Ngũ cốc có râu dài? | ječmen | oves; kukuřice | Lúa mạch.
Z čeho se dělá kukuřičná mouka a popcorn? | Bột ngô, bỏng ngô từ gì? | z kukuřice | z pšenice; z brambor | Ngô.
Které okrasné rostliny máme doma v květináči? | Cây cảnh trong chậu? | fíkus, kaktus, muškát | smrk; pšenice | Cây cảnh.
Jak pečujeme o pokojové rostliny? | Chăm cây trong nhà thế nào? | zaléváme a dáme ke světlu | necháme ve tmě; zaléváme mlékem | Tưới, đặt chỗ sáng.
Co je skleník? | Nhà kính là gì? | stavba ze skla, kde rostliny rostou v teple | sklep; garáž | Nhà kính trồng cây.
# hard
Co je hnojivo? | Phân bón là gì? | látka, která dodává rostlinám živiny | jed na hmyz; voda | Cung cấp dinh dưỡng.
Proč se střídají plodiny na poli? | Vì sao luân canh? | půda se tolik nevyčerpá | kvůli barvám; je to zákon | Đất không bị kiệt.
Co je semenáč? | Cây con từ hạt? | mladá rostlina vypěstovaná ze semene | starý strom; řízek | Cây non mọc từ hạt.
Co je řízek? | Cành giâm là gì? | kousek stonku, ze kterého vyroste nová rostlina | druh jídla; semeno | Cành để giâm.
Co je roubování? | Ghép cây là gì? | spojení dvou rostlin, aby rostly jako jedna | sázení semen; zalévání | Nối hai cây.
Proč mají kaktusy trny místo listů? | Vì sao xương rồng có gai thay lá? | méně se jimi vypařuje voda | aby kvetly; kvůli větru | Giảm mất nước.
Proč mají vodní rostliny dutý stonek? | Vì sao cây thủy sinh thân rỗng? | vede vzduch a pomáhá plavat | je těžší; kvůli rybám | Dẫn khí, nổi.
`),
  matter: parseItems(`
# easy
Je led těžší, nebo lehčí než voda? | Băng nặng hay nhẹ hơn nước? | lehčí – plave | těžší – klesá; stejně | Nhẹ hơn, nổi.
Co se stane s máslem na slunci? | Bơ ngoài nắng thì sao? | roztaje | ztvrdne; zmrzne | Tan.
Co se stane s kapkou vody na rozpálené plotně? | Giọt nước trên bếp nóng? | rychle se vypaří | zmrzne; zvětší se | Bay hơi nhanh.
Co uvidíme, když dýcháme v mrazu? | Thở trong trời lạnh thấy gì? | obláček páry | duhu; nic | Hơi thở ngưng tụ.
Jaké skupenství má zmrzlina v mrazáku? | Kem trong ngăn đá ở thể gì? | pevné | kapalné; plynné | Rắn.
Jaké skupenství má zmrzlina, když roztaje? | Kem tan ở thể gì? | kapalné | pevné; plynné | Lỏng.
Co je pevná látka? | Chất rắn là gì? | má stálý tvar | teče; rozplyne se | Có hình dạng cố định.
Co je kapalina? | Chất lỏng là gì? | teče a má tvar nádoby | má stálý tvar; nejde vidět vždy | Chảy, theo hình bình.
# medium
Co je plyn? | Chất khí là gì? | vyplní celý prostor | má stálý tvar; je vždy barevný | Chiếm hết không gian.
Proč se balonek s heliem vznáší? | Vì sao bóng heli bay lên? | helium je lehčí než vzduch | je kouzelný; kvůli barvě | Heli nhẹ hơn không khí.
Proč se nafukovací míček ve studenu zmenší? | Vì sao bóng hơi để lạnh bị xẹp? | vzduch se chladem smrští | vzduch uteče vždy; míček zmrzne | Không khí co lại.
Proč se koleje mezi sebou nedotýkají? | Vì sao ray có khe hở? | v létě se teplem roztáhnou | šetří se železo; kvůli zvuku | Giãn nở khi nóng.
Co je teplotní roztažnost? | Sự nở vì nhiệt là gì? | látky se teplem zvětšují | látky se teplem zmenšují; nic | Nóng thì nở.
Které kovy známe? | Kim loại gồm? | železo, měď, hliník, zlato | dřevo, sklo; papír, guma | Sắt, đồng, nhôm, vàng.
Co je slitina? | Hợp kim là gì? | směs kovů, např. bronz | čistý kov; plast | Như đồng thiếc.
Z čeho je bronz? | Đồng thiếc làm từ? | z mědi a cínu | ze železa a dřeva; ze zlata a skla | Đồng và thiếc.
Co je rez? | Gỉ sét là gì? | koroze železa vlivem vody a vzduchu | druh barvy; plíseň | Sắt bị ăn mòn.
Jak ochráníme železo před rzí? | Chống gỉ cho sắt thế nào? | natřeme ho barvou | namočíme ho do vody; necháme venku | Sơn phủ.
# hard
Které skupenství má nejvíc volné částice? | Thể nào hạt chuyển động tự do nhất? | plynné | pevné; kapalné | Thể khí.
Co je sublimace? | Thăng hoa là gì? | změna pevné látky přímo v plyn | tání; mrznutí | Rắn → khí.
Při jaké teplotě mrzne slaná voda? | Nước muối đóng băng thế nào? | pod 0 °C | přesně 0 °C; nad 0 °C | Thấp hơn 0 °C.
Proč se zavařenina dělá v horku? | Vì sao làm mứt ở nhiệt độ cao? | teplo ničí mikroby | aby byla sladší; kvůli barvě | Diệt vi khuẩn.
Co je filtrace? | Lọc là gì? | oddělení pevných částic od kapaliny přes filtr | míchání; vaření | Tách chất rắn.
Co je usazování? | Lắng là gì? | těžší částice klesnou ke dnu | rozpuštění; vypaření | Hạt nặng chìm xuống.
`),
  weather: parseItems(`
# easy
Co přináší déšť? | Cái gì mang mưa? | mraky | slunce; měsíc | Mây.
Kdy si bereme sluneční brýle? | Đeo kính râm khi nào? | když je ostré slunce | v noci; v mlze | Nắng gắt.
Je v létě obvykle tepleji, nebo chladněji než v zimě? | Mùa hè nóng hay lạnh hơn mùa đông? | tepleji | chladněji; stejně | Nóng hơn.
Co je teplota 30 °C? | 30 °C là? | horko | mráz; zima | Nóng.
Co je teplota −10 °C? | −10 °C là? | mráz | horko; teplo | Băng giá.
Kde zjistíme předpověď počasí? | Xem dự báo ở đâu? | v televizi, rádiu, na internetu | v jídelníčku; v knize pohádek | TV, đài, mạng.
Jak se jmenuje silný vítr s deštěm? | Gió mạnh kèm mưa gọi là? | bouře | vánek; mrholení | Bão.
Jak se jmenuje slabý příjemný vítr? | Gió nhẹ dễ chịu gọi là? | vánek | vichřice; orkán | Gió nhẹ.
# medium
Co je vichřice? | Vichřice là gì? | velmi silný vítr, který láme stromy | slabý vánek; mlha | Gió rất mạnh.
Co dělat při vichřici? | Khi có gió mạnh làm gì? | zůstat uvnitř a nechodit do lesa | jít do lesa; lézt na stromy | Ở trong nhà.
Jak vzniká sníh? | Tuyết hình thành thế nào? | vodní pára v mracích zmrzne na krystalky | z kroupy roztaje; z mlhy na zemi | Hơi nước đóng thành tinh thể.
Proč je led na silnici nebezpečný? | Vì sao băng trên đường nguy hiểm? | je kluzký | je teplý; je barevný | Trơn trượt.
Co je ledovka? | Ledovka là gì? | tenká vrstva ledu na zemi po mrznoucím dešti | sníh na horách; rampouch | Mưa đóng băng trên mặt đường.
Co je mrznoucí déšť? | Mưa đóng băng là gì? | déšť, který zmrzne při dopadu | sníh v létě; teplý déšť | Mưa đông lại khi chạm đất.
Kdy hrozí úpal? | Khi nào dễ say nắng? | v horku na přímém slunci | v mrazu; v noci | Nắng nóng trực tiếp.
Co dělat v horku? | Trời nóng làm gì? | pít, být ve stínu a nosit pokrývku hlavy | sportovat v poledne; nepít | Uống nước, bóng râm.
Co je meteorologický radar? | Radar thời tiết dùng để? | sleduje srážky a bouřky | měří rychlost aut; hledá letadla jen | Theo dõi mưa, giông.
Co ukazují družicové snímky počasí? | Ảnh vệ tinh thời tiết cho thấy? | oblačnost nad krajinou | ryby v moři; auta | Mây.
# hard
Co je atmosféra? | Khí quyển là gì? | vzdušný obal Země | vodní obal; pevná kůra | Lớp không khí bao quanh.
Co je hydrosféra? | Thủy quyển là gì? | vodní obal Země | vzduch; hory | Lớp nước.
Co je tlaková výše? | Áp cao là gì? | oblast vysokého tlaku, obvykle hezké počasí | oblast bouřek vždy; hory | Thường thời tiết đẹp.
Co je tlaková níže? | Áp thấp là gì? | oblast nízkého tlaku, často déšť | vždy slunečno; poušť | Thường mưa.
Co je fronta v meteorologii? | Frông thời tiết là gì? | rozhraní teplého a studeného vzduchu | čára na silnici; řada mraků jen v noci | Ranh giới khối khí nóng–lạnh.
Proč se v horách může rychle změnit počasí? | Vì sao thời tiết trên núi đổi nhanh? | vzduch stoupá a rychle se tvoří mraky | hory jsou blízko Slunci; kvůli turistům | Không khí bốc lên tạo mây nhanh.
Jak dlouho trvá obvykle letní bouřka? | Giông mùa hè thường kéo dài? | desítky minut až pár hodin | týden; měsíc | Vài chục phút – vài giờ.
`),
}

export const PR4_MORE2 = {
  eco: parseItems(`
# medium
Kdo žije v korunách stromů a jí semena ze šišek? | Con nào sống trên ngọn cây, ăn hạt thông? | veverka a křivka | kapr; krtek | Sóc, chim mỏ chéo.
Které zvíře přezimuje zahrabané v bahně rybníka? | Con nào ngủ đông trong bùn ao? | žába | kapr nikdy; čáp | Ếch.
Kdo z rybníka odlétá na zimu na jih? | Con nào ở ao bay về phương nam mùa đông? | čáp a vlaštovka | kapr; žába | Cò, én.
Proč jsou netopýři užiteční? | Vì sao dơi có ích? | loví komáry a noční hmyz | jedí ovoce na zahradě; nic | Ăn muỗi.
Kde přes den spí netopýři? | Dơi ngủ ngày ở đâu? | v jeskyních, na půdách, ve stromech | v rybníce; na louce | Hang, gác mái.
`),
  plants: parseItems(`
# medium
Které léčivé rostliny známe? | Cây thuốc nào mình biết? | heřmánek, máta, šalvěj | muchomůrka; bolševník | Cúc La Mã, bạc hà.
Na co se pije heřmánkový čaj? | Trà cúc La Mã uống để? | na bolest bříška a záněty | na sílu svalů; na růst vlasů | Đau bụng, viêm.
Na co je lipový čaj? | Trà hoa đoạn để? | při nachlazení | na zuby; na zrak | Khi cảm lạnh.
Proč pšenice potřebuje sluníčko? | Vì sao lúa mì cần nắng? | aby dozrála a zezlátla | aby zmodrala; nepotřebuje | Chín vàng.
Kterou část pšenice semeleme na mouku? | Xay phần nào của lúa mì? | zrno | stéblo; kořen | Hạt.
Co se dělá ze žita? | Lúa mạch đen làm gì? | žitný chléb | pivo; cukr | Bánh mì đen.
Co se dělá z ječmene? | Lúa mạch làm gì? | slad na pivo a kroupy | cukr; olej | Mạch nha, lúa mạch xay.
Co je řepka? | Cải dầu là gì? | olejnina s žlutými květy | druh obilí; strom | Cây lấy dầu.
`),
  matter: parseItems(`
# medium
Jak se jmenuje přístroj, kterým měříme objem kapaliny ve škole? | Dụng cụ đo thể tích chất lỏng? | odměrný válec | teploměr; váha | Ống đong.
Kolik mililitrů je v čajové lžičce přibližně? | Thìa cà phê khoảng bao nhiêu ml? | asi 5 ml | 50 ml; 500 ml | Khoảng 5 ml.
Kolik je půl litru v mililitrech? | Nửa lít là mấy ml? | 500 ml | 50 ml; 5 000 ml | 500 ml.
Kolik je čtvrt kilogramu v gramech? | 1/4 kg là mấy gam? | 250 g | 25 g; 400 g | 250 g.
Kolik je 1,5 m v centimetrech? | 1,5 m là mấy cm? | 150 cm | 15 cm; 1 500 cm | 150 cm.
Kolik je 2 km v metrech? | 2 km là mấy m? | 2 000 m | 200 m; 20 000 m | 2 000 m.
Kolik je 3 000 g v kilogramech? | 3 000 g là mấy kg? | 3 kg | 30 kg; 0,3 kg | 3 kg.
Kolik minut je čtvrt hodiny? | 1/4 giờ là mấy phút? | 15 minut | 25 minut; 45 minut | 15 phút.
Kolik minut je tři čtvrtě hodiny? | 3/4 giờ là mấy phút? | 45 minut | 30 minut; 75 minut | 45 phút.
`),
  weather: parseItems(`
# medium
Ve kterém měsíci bývá u nás nejtepleji? | Tháng nào nóng nhất ở Séc? | v červenci | v lednu; v říjnu | Tháng 7.
Ve kterém měsíci bývá u nás nejchladněji? | Tháng nào lạnh nhất? | v lednu | v červenci; v září | Tháng 1.
Proč na horách leží sníh déle než v nížinách? | Vì sao tuyết trên núi lâu tan hơn? | je tam chladněji | je tam víc lidí; kvůli lesům jen | Lạnh hơn.
Co je sněhová pokrývka? | Lớp tuyết phủ là gì? | vrstva sněhu na zemi | sníh ve vzduchu; led na řece | Tuyết trên mặt đất.
Co je lavina? | Tuyết lở là gì? | sesuv velkého množství sněhu z hory | silný déšť; vítr | Tuyết trượt từ núi.
Kde v Česku hrozí laviny? | Ở Séc tuyết lở có thể ở đâu? | v Krkonoších | v Praze; u Lipna na pláži | Krkonoše.
Co ukazuje symbol sluníčka s mráčkem? | Biểu tượng mặt trời và mây? | polojasno | déšť; sněžení | Nửa nắng nửa mây.
Co ukazuje symbol mraku s kapkami? | Biểu tượng mây có giọt? | déšť | slunce; vítr | Mưa.
Co ukazuje symbol mraku s bleskem? | Biểu tượng mây có tia chớp? | bouřku | mlhu; sníh | Giông.
`),
}

export const PR4_MORE3 = {
  eco: parseItems(`
# hard
Proč se v rybníce v létě může nedostávat kyslíku? | Vì sao ao mùa hè có thể thiếu oxy? | teplá voda drží méně kyslíku a řasy se přemnoží | voda je studená; ryby ho vypijí | Nước ấm ít oxy.
Proč kosíme louky? | Vì sao cắt cỏ đồng? | jinak zarostou keři a lesem | aby byly hnědé; kvůli hmyzu jen | Không thì cây bụi mọc lấn.
Co je remízek? | „Remízek“ là gì? | skupina keřů a stromů v polích – úkryt zvířat | velký les; rybník | Lùm cây giữa đồng.
Proč jsou mezi poli důležité meze a remízky? | Vì sao bờ ruộng, lùm cây quan trọng? | žijí tam ptáci, hmyz a zvěř | zabírají místo zbytečně; nic | Nơi sống động vật.
Co je stálý pták? | Chim định cư là gì? | pták, který u nás zůstává celý rok | pták, který odlétá; pták bez křídel | Ở lại cả năm.
Co je tažný pták? | Chim di cư là gì? | pták, který na zimu odlétá | pták v kleci; slepice | Bay đi mùa đông.
`),
  plants: parseItems(`
# hard
Jak se rozšiřují semena javoru? | Hạt phong phát tán thế nào? | větrem – mají křidélka | vodou jen; zvířaty v srsti | Gió, có cánh.
Jak se rozšiřují semena lopuchu? | Hạt ngưu bàng phát tán thế nào? | přichytí se na srst zvířat | větrem; vybuchují | Bám vào lông thú.
Jak se rozšiřují semena třešně? | Hạt anh đào phát tán thế nào? | ptáci sní plod a semeno roznesou | větrem; vodou | Chim ăn quả.
Jak se rozšiřují semena netýkavky? | Hạt bóng nước phát tán thế nào? | plod vystřelí semena | ptáci; voda | Quả bắn hạt.
Co je klíčení? | Nảy mầm là gì? | když ze semene vyroste nová rostlinka | když strom kvete; když list opadá | Hạt mọc mầm.
Proč mají jarní květiny cibulky nebo hlízy? | Vì sao hoa xuân có củ? | mají v nich zásobu živin | aby byly těžší; kvůli zvířatům | Dự trữ dinh dưỡng.
Která jarní květina roste z cibulky? | Hoa xuân nào mọc từ củ? | tulipán | slunečnice; kopretina | Tulip.
Které rostliny jsou masožravé? | Cây ăn thịt là? | rosnatka | pampeliška; jahodník | Cây gọng vó.
Kde u nás roste rosnatka? | Cây gọng vó mọc ở đâu? | na rašeliništích | na poli; v lese pod smrky | Đầm lầy than bùn.
Co je rašeliniště? | Đầm than bùn là gì? | podmáčené místo s mechem rašeliníkem | pole; poušť | Vùng ngập rêu.
Které rostliny kvetou na podzim? | Cây nào nở hoa mùa thu? | ocún jesenní a astry | sněženky; podběl | Nghệ tây thu, cúc tây.
`),
  matter: parseItems(`
# hard
Co je těžší: litr vody, nebo litr oleje? | Một lít nước hay dầu nặng hơn? | litr vody | litr oleje; stejně | Dầu nhẹ hơn nước.
Kolik váží 1 litr vody? | 1 lít nước nặng bao nhiêu? | asi 1 kg | 100 g; 10 kg | Khoảng 1 kg.
Proč se hliník používá na letadla? | Vì sao máy bay dùng nhôm? | je lehký a pevný | je těžký; je levnější než papír | Nhẹ, bền.
Proč jsou elektrické dráty z mědi? | Vì sao dây điện bằng đồng? | měď dobře vede proud | měď je levná vždy; je tvrdá | Dẫn điện tốt.
Proč se zlato nekazí? | Vì sao vàng không gỉ? | nereaguje se vzduchem a vodou | je měkké; je drahé | Không bị ăn mòn.
Co je plast a z čeho se vyrábí? | Nhựa làm từ gì? | umělá látka z ropy | ze dřeva; z písku | Từ dầu mỏ.
Proč škodí plast v moři? | Vì sao nhựa hại biển? | rozpadá se na mikroplasty a zvířata je jedí | rozpustí se hned; nic | Vi nhựa.
Co je přírodní materiál? | Vật liệu tự nhiên là? | dřevo, vlna, kámen | plast; nylon | Gỗ, len, đá.
Co je umělý materiál? | Vật liệu nhân tạo là? | plast, nylon | vlna; dřevo | Nhựa, nylon.
`),
  weather: parseItems(`
# hard
Kolik stupňů je rozdíl mezi −5 °C a +5 °C? | −5 °C và +5 °C chênh mấy độ? | 10 °C | 0 °C; 5 °C | 10 độ.
Ráno bylo −3 °C, odpoledne o 8 °C víc. Kolik bylo odpoledne? | Sáng −3 °C, chiều tăng 8 độ. Chiều bao nhiêu? | 5 °C | 11 °C; −11 °C | −3 + 8 = 5.
Večer bylo 4 °C, v noci kleslo o 6 °C. Kolik bylo v noci? | Tối 4 °C, đêm giảm 6 độ. Đêm bao nhiêu? | −2 °C | 2 °C; 10 °C | 4 − 6 = −2.
Proč teploměr venku věšíme do stínu? | Vì sao treo nhiệt kế ngoài trời trong bóng râm? | slunce by ho ohřálo víc než vzduch | aby ho nikdo neukradl; kvůli dešti | Đo đúng nhiệt độ không khí.
Co je srážkoměr? | Vũ kế là gì? | nádoba, která měří množství deště | větrník; teploměr | Đo lượng mưa.
Jak se udává množství srážek? | Lượng mưa đo bằng đơn vị gì? | v milimetrech | v kilogramech; ve stupních | Milimét.
Proč je na jaře často „aprílové počasí“? | Vì sao tháng 4 thời tiết thất thường? | střídá se teplý a studený vzduch | kvůli Velikonocům; je to náhoda | Khối khí nóng–lạnh xen nhau.
`),
}
