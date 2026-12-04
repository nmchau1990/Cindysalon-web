// Přírodověda lớp 5 – câu bổ sung
import { parseItems } from './parse'

export const PR5_BODY = parseItems(`
# easy
Kde je srdce? | Tim ở đâu? | v hrudníku | v hlavě; v noze | Trong lồng ngực.
Kde jsou plíce? | Phổi ở đâu? | v hrudníku | v břiše dole; v hlavě | Trong lồng ngực.
Kde je žaludek? | Dạ dày ở đâu? | v břiše | v hlavě; v krku | Trong bụng.
Co dělají zuby? | Răng làm gì? | rozkousávají potravu | dýchají; vidí | Nghiền thức ăn.
Co dělá nos při dýchání? | Mũi làm gì khi thở? | ohřívá a čistí vzduch | vyrábí krev; vidí | Làm ấm, lọc khí.
Co je kůže? | Da là gì? | obal, který chrání tělo | kost; sval srdce | Lớp bảo vệ cơ thể.
Čím vnímáme bolest a teplo? | Cảm nhận đau, nóng bằng gì? | kůží a nervy | vlasy; nehty | Da và dây thần kinh.
Kolik smyslů má člověk? | Người có mấy giác quan? | 5 | 3; 10 | Năm giác quan.
Proč pijeme vodu? | Vì sao uống nước? | tělo je z velké části z vody | voda dává bílkoviny; zbytečné | Cơ thể chủ yếu là nước.
Co je krev? | Máu là gì? | červená tekutina proudící v cévách | voda z řeky; pot | Chất lỏng đỏ trong mạch.
# medium
Kudy jde potrava? | Thức ăn đi theo đường nào? | ústa – jícen – žaludek – střeva | ústa – plíce – srdce; nos – mozek | Miệng → thực quản → dạ dày → ruột.
Co dělají slinné žlázy? | Tuyến nước bọt làm gì? | tvoří sliny, které začínají trávit | dělají krev; dýchají | Tiết nước bọt.
Co dělá tlusté střevo? | Ruột già làm gì? | odsává vodu ze zbytků potravy | pumpuje krev; vyrábí sliny | Hút nước.
Co dělají játra? | Gan làm gì? | čistí krev a pomáhají trávení | dýchají; vidí | Lọc máu, hỗ trợ tiêu hóa.
Co dělají ledviny? | Thận làm gì? | čistí krev a tvoří moč | pumpují krev; tvoří sliny | Lọc máu, tạo nước tiểu.
Jak se jmenují cévy, které vedou krev ze srdce? | Mạch dẫn máu từ tim đi? | tepny | žíly; vlásečnice jen | Động mạch.
Jak se jmenují cévy, které vedou krev do srdce? | Mạch đưa máu về tim? | žíly | tepny; nervy | Tĩnh mạch.
Jak se jmenují nejtenčí cévy? | Mạch nhỏ nhất? | vlásečnice | tepny; průdušnice | Mao mạch.
Co je průdušnice? | Khí quản là gì? | trubice, kterou jde vzduch do plic | trubice na jídlo; céva | Ống dẫn khí.
Co je jícen? | Thực quản là gì? | trubice z úst do žaludku | trubice do plic; část srdce | Ống từ miệng xuống dạ dày.
Co dělají červené krvinky? | Hồng cầu làm gì? | přenášejí kyslík | bojují s nemocí; srážejí krev | Mang oxy.
Co dělají bílé krvinky? | Bạch cầu làm gì? | bojují s choroboplodnými zárodky | přenášejí kyslík; barví krev | Chống vi trùng.
Co dělají krevní destičky? | Tiểu cầu làm gì? | pomáhají srážet krev při poranění | přenášejí cukr; tvoří kosti | Giúp đông máu.
Kolik litrů krve má dospělý člověk? | Người lớn có bao nhiêu lít máu? | asi 5 litrů | 1 litr; 20 litrů | Khoảng 5 lít.
Co ovládá mozek? | Não điều khiển gì? | pohyb, myšlení, smysly | jen dýchání; nic | Mọi hoạt động.
Co vede signály z mozku do těla? | Cái gì dẫn tín hiệu từ não? | nervy a mícha | cévy; kosti | Dây thần kinh, tủy sống.
Kde je mícha? | Tủy sống ở đâu? | v páteři | v lebce; v žaludku | Trong cột sống.
# hard
Co je reflex? | Phản xạ là gì? | rychlá automatická reakce těla | dlouhé přemýšlení; nemoc | Phản ứng tự động.
Příklad reflexu je… | Ví dụ phản xạ là… | rychlé odtažení ruky od horkého | čtení knihy; počítání | Rụt tay khỏi vật nóng.
Kolik komor má lidské srdce? | Tim người có mấy ngăn? | 4 | 2; 6 | 2 tâm nhĩ, 2 tâm thất.
Kolik plic má člověk? | Người có mấy lá phổi? | 2 – pravou a levou | 1; 4 | Hai lá.
Co je bránice? | Cơ hoành là gì? | sval pod plícemi, který pomáhá dýchat | kost v hlavě; část oka | Cơ giúp thở.
Proč se nám po jídle chce spát? | Vì sao ăn xong buồn ngủ? | krev proudí víc k trávicím orgánům | mozek se zmenší; zuby se unaví | Máu dồn về tiêu hóa.
Co je puberta? | Tuổi dậy thì là gì? | období, kdy se dítě mění v dospělého | stáří; nemoc | Giai đoạn chuyển thành người lớn.
Jak dlouho trvá těhotenství člověka? | Mang thai ở người bao lâu? | asi 9 měsíců | 3 měsíce; 2 roky | Khoảng 9 tháng.
Co je pupeční šňůra? | Dây rốn là gì? | spojuje dítě v bříšku s maminkou | sval na noze; nerv | Nối thai nhi với mẹ.
Proč máme různou barvu kůže? | Vì sao màu da khác nhau? | různé množství barviva melaninu | podle jídla; podle oblečení | Lượng sắc tố melanin.
Proč je škodlivé kouření? | Vì sao hút thuốc có hại? | ničí plíce a srdce | posiluje svaly; nic | Hại phổi, tim.
Proč je alkohol pro děti nebezpečný? | Vì sao rượu nguy hiểm với trẻ? | poškozuje mozek a játra | dává sílu; je to jen voda | Hại não, gan.
Které vitaminy si tělo vyrobí na slunci? | Vitamin nào cơ thể tạo khi ra nắng? | vitamin D | vitamin C; vitamin B12 | Vitamin D.
`)

export const PR5_ENERGY = parseItems(`
# easy
Do jaké barvy kontejneru patří sklo? | Thủy tinh bỏ thùng màu gì? | do zeleného (a bílého) | do modrého; do žlutého | Xanh lá (trắng).
Co patří do modrého kontejneru? | Thùng xanh dương chứa gì? | papír a karton | plast; sklo | Giấy.
Co patří do žlutého kontejneru? | Thùng vàng chứa gì? | plasty | papír; sklo | Nhựa.
Co patří do hnědého kontejneru? | Thùng nâu chứa gì? | bioodpad | sklo; plast | Rác hữu cơ.
Odkud bereme elektřinu doma? | Điện trong nhà lấy từ đâu? | ze zásuvky | z vodovodu; z okna | Ổ cắm.
Co spotřebovává elektřinu? | Cái gì dùng điện? | lednička | kniha; dřevěná židle | Tủ lạnh.
Jak šetříme vodu? | Tiết kiệm nước thế nào? | zavřeme kohoutek při čištění zubů | necháme téct vodu; koupeme se 3× denně ve vaně | Khóa vòi khi đánh răng.
Co je baterie? | Pin là gì? | zdroj elektřiny pro malé přístroje | druh žárovky; kabel | Nguồn điện nhỏ.
# medium
Které zdroje energie jsou obnovitelné? | Nguồn năng lượng tái tạo? | slunce, vítr, voda, biomasa | uhlí, ropa, plyn; jen uran | Không cạn kiệt.
Které zdroje energie jsou neobnovitelné? | Nguồn không tái tạo? | uhlí, ropa, zemní plyn | slunce; vítr | Sẽ cạn.
Co vyrábí větrná elektrárna? | Nhà máy điện gió làm ra gì? | elektřinu z větru | vítr; vodu | Điện từ gió.
Co vyrábí solární panel? | Tấm pin mặt trời làm ra gì? | elektřinu ze slunce | teplo z větru; vodu | Điện từ ánh nắng.
Co se spaluje v tepelné elektrárně? | Nhà máy nhiệt điện đốt gì? | uhlí nebo plyn | vodu; písek | Than, khí.
Proč škodí spalování uhlí? | Vì sao đốt than có hại? | znečišťuje vzduch a otepluje planetu | ochlazuje Zemi; nic | Ô nhiễm, nóng lên.
Co je jaderná elektrárna? | Nhà máy điện hạt nhân là gì? | vyrábí elektřinu z uranu | z větru; z vody v řece | Từ urani.
Které dvě jaderné elektrárny jsou v Česku? | Hai nhà máy hạt nhân ở Séc? | Temelín a Dukovany | Lipno a Orlík; Mělník a Tušimice | Temelín, Dukovany.
Co je vodivý materiál? | Vật dẫn điện là gì? | materiál, kterým prochází proud – kovy | dřevo; plast | Kim loại.
Co je izolant? | Vật cách điện là gì? | materiál, který nevede proud – plast, guma | měď; železo | Nhựa, cao su.
Proč mají kabely plastový obal? | Vì sao dây điện bọc nhựa? | izoluje a chrání nás před úrazem | kvůli barvě; je levnější kov | Cách điện.
Z čeho je elektrický obvod? | Mạch điện gồm gì? | zdroj, vodiče, spotřebič, vypínač | jen žárovka; voda a sůl | Nguồn, dây, thiết bị, công tắc.
Co dělá vypínač? | Công tắc làm gì? | zapíná a vypíná proud | vyrábí proud; svítí | Bật/tắt dòng điện.
Proč třídíme odpad? | Vì sao phân loại rác? | aby se dal recyklovat | aby byl těžší; kvůli barvám | Để tái chế.
Co je recyklace? | Tái chế là gì? | zpracování odpadu na nové výrobky | spalování všeho; zakopání | Làm sản phẩm mới từ rác.
Co se vyrábí z recyklovaného papíru? | Giấy tái chế làm gì? | nový papír, krabice | sklo; plast | Giấy mới, hộp.
# hard
Kam patří nebezpečný odpad (barvy, léky, baterie)? | Rác nguy hại bỏ đâu? | do sběrného dvora nebo lékárny (léky) | do koše; do řeky | Bãi thu gom, hiệu thuốc.
Kam patří stará elektronika? | Đồ điện tử cũ bỏ đâu? | do sběrného dvora nebo zpět do obchodu | do bioodpadu; do lesa | Bãi thu gom, cửa hàng.
Proč nevyhazujeme baterie do koše? | Vì sao không vứt pin vào thùng rác? | obsahují škodlivé kovy | jsou těžké; jsou drahé | Có kim loại độc.
Jak se jmenuje jednotka elektrické energie na účtu? | Đơn vị điện năng trên hóa đơn? | kilowatthodina (kWh) | litr; metr | kWh.
Co je úsporná žárovka (LED)? | Bóng LED là gì? | svítí a spotřebuje méně elektřiny | hřeje víc; svítí jen ve dne | Tiết kiệm điện.
Proč nenecháváme spotřebiče v pohotovostním režimu? | Vì sao không để thiết bị chế độ chờ? | i tak spotřebovávají elektřinu | rozbijí se hned; je to zakázané | Vẫn tốn điện.
Co je bioplynová stanice? | Trạm biogas là gì? | vyrábí plyn a elektřinu z biologického odpadu | těží uhlí; vyrábí plast | Từ chất thải sinh học.
Co je fosilní palivo? | Nhiên liệu hóa thạch là gì? | palivo vzniklé z dávných organismů – uhlí, ropa | dřevo z lesa dnes; sluneční světlo | Than, dầu.
Proč může být tma ve městě v noci ekologická? | Vì sao giảm đèn đêm thân thiện môi trường? | světelné znečištění ruší zvířata | tma je levnější vždy; kvůli zlodějům | Ánh sáng gây hại động vật.
Kolik let se rozkládá plastová láhev v přírodě? | Chai nhựa phân hủy bao lâu? | stovky let | týden; rok | Hàng trăm năm.
Kolik let se rozkládá skleněná láhev? | Chai thủy tinh phân hủy bao lâu? | tisíce let | měsíc; 10 let | Hàng nghìn năm.
Proč je lepší láhev na vodu opakovaně používat? | Vì sao nên dùng lại chai nước? | vzniká méně odpadu | voda je chladnější; je to móda | Ít rác hơn.
`)

export const PR5_ECOLOGY = parseItems(`
# easy
Co je příroda? | Thiên nhiên là gì? | všechno, co nevytvořil člověk | jen město; jen auta | Những gì con người không tạo ra.
Co škodí přírodě? | Cái gì hại thiên nhiên? | odpadky v lese | sázení stromů; krmítko pro ptáky | Rác trong rừng.
Co pomáhá ptákům v zimě? | Cái gì giúp chim mùa đông? | krmítko se semínky | chléb s plísní; nic | Máng hạt.
Co děláme s odpadky na výletě? | Rác khi đi dã ngoại? | odneseme je s sebou | necháme je; spálíme je v lese | Mang về.
Smíme v lese rozdělávat oheň? | Có được đốt lửa trong rừng? | ne, jen na povolených místech | ano všude; jen v létě | Chỉ chỗ cho phép.
Co je národní park? | Vườn quốc gia là gì? | velmi chráněné přírodní území | zábavní park; zoo | Khu bảo tồn nghiêm ngặt.
Kolik národních parků má Česko? | Séc có mấy vườn quốc gia? | 4 | 10; 1 | KRNAP, Šumava, Podyjí, České Švýcarsko.
Jak se chováme v národním parku? | Trong vườn quốc gia cư xử thế nào? | chodíme po cestách a neničíme nic | trháme květiny; křičíme | Đi trên đường mòn.
# medium
Ve kterém národním parku je Pravčická brána? | Pravčická brána ở vườn quốc gia nào? | České Švýcarsko | Šumava; Podyjí | České Švýcarsko.
Který národní park je nejmenší? | Vườn quốc gia nhỏ nhất? | Podyjí | Šumava; Krkonoše | Podyjí.
Který národní park je největší? | Vườn quốc gia lớn nhất? | Šumava | Podyjí; České Švýcarsko | Šumava.
S kterým rakouským parkem sousedí Podyjí? | Podyjí giáp vườn quốc gia nào của Áo? | Thayatal | Bavorský les; Gesäuse | Thayatal.
S kterým německým parkem sousedí Šumava? | Šumava giáp vườn quốc gia nào của Đức? | Bavorský les | Saské Švýcarsko; Thayatal | Bayerischer Wald.
Co je CHKO? | CHKO là gì? | chráněná krajinná oblast | chráněná kuchyňská oblast; chráněné koupaliště | Vùng cảnh quan bảo vệ.
Které CHKO je u nás nejstarší? | CHKO lâu đời nhất? | Český ráj | Šumava; Pálava | Český ráj (1955).
Co znamená, že je druh ohrožený? | Loài bị đe dọa nghĩa là gì? | může vyhynout | je nebezpečný; je ho hodně | Có thể tuyệt chủng.
Které zvíře se v Česku vrátilo do přírody a je chráněné? | Loài nào quay lại tự nhiên Séc và được bảo vệ? | vlk | potkan; holub | Sói.
Co je skládka? | Bãi rác là gì? | místo, kam se ukládá odpad | park; zahrada | Nơi chứa rác.
Co znečišťuje vodu? | Cái gì làm ô nhiễm nước? | chemikálie a odpady z továren | ryby; rákos | Hóa chất.
Co je smog? | Khói bụi (smog) là gì? | znečištěný vzduch nad městem | druh mraku z vody; mlha v lese | Không khí ô nhiễm.
Jak můžeme snížit znečištění vzduchu? | Giảm ô nhiễm không khí thế nào? | jezdit MHD, na kole a chodit pěšky | jezdit autem i na krátké cesty; pálit plasty | Đi xe công cộng, xe đạp.
Proč je kůrovec problém? | Vì sao bọ vỏ cây là vấn đề? | ničí oslabené smrky | jí trávu; pomáhá stromům | Hại cây vân sam.
Proč chráníme mokřady? | Vì sao bảo vệ vùng đất ngập nước? | zadržují vodu a žije tam mnoho druhů | jsou ošklivé; kvůli komárům | Giữ nước, đa dạng sinh học.
# hard
Co je biodiverzita? | Đa dạng sinh học là gì? | rozmanitost rostlin a živočichů | jen počet lidí; druh hnojiva | Sự phong phú loài.
Co je globální oteplování? | Nóng lên toàn cầu là gì? | zvyšování průměrné teploty Země | ochlazování; zima v létě | Trái Đất ấm dần.
Co je uhlíková stopa? | Dấu chân carbon là gì? | množství CO₂, které způsobíme | stopa v blátě; druh tužky | Lượng CO₂ mình tạo ra.
Co je Den Země? | Ngày Trái Đất là? | 22. dubna | 1. června; 5. prosince | 22/4.
Co je červený seznam? | Sách đỏ là gì? | seznam ohrožených druhů | seznam jedlých hub; jízdní řád | Danh sách loài bị đe dọa.
Proč nevypouštíme akvarijní ryby a želvy do přírody? | Vì sao không thả cá cảnh, rùa ra tự nhiên? | mohou škodit původním druhům | uhynou hned vždy; je to zakázáno jen v zimě | Hại loài bản địa.
Co je invazní druh? | Loài xâm lấn là gì? | nepůvodní druh, který se rychle šíří a škodí | chráněný původní druh; domácí zvíře | Loài ngoại lai gây hại.
Který invazní druh rostliny je u nás nebezpečný při dotyku? | Cây xâm lấn nào nguy hiểm khi chạm? | bolševník velkolepý | pampeliška; kopretina | Bolševník (cây độc).
Proč jsou důležité včely pro lidi? | Vì sao ong quan trọng với người? | opylují plodiny | dávají vlnu; čistí vodu | Thụ phấn cây trồng.
Co je ekologické zemědělství? | Nông nghiệp hữu cơ là gì? | pěstování bez umělých hnojiv a postřiků | pěstování v plastu; jen ve skleníku | Không phân bón, thuốc hóa học.
Co je čistírna odpadních vod? | Nhà máy xử lý nước thải là gì? | zařízení, které čistí vodu z kanalizace | koupaliště; vodárna s pitnou vodou | Làm sạch nước thải.
Proč je les důležitý pro vodu? | Vì sao rừng quan trọng cho nước? | zadržuje vodu a brání povodním | vysouší řeky; nic | Giữ nước, chống lũ.
`)

export const PR5_MORE = {
  body: parseItems(`
# easy
Co nám dává energii? | Cái gì cho mình năng lượng? | jídlo | voda z kaluže; televize | Thức ăn.
Proč musíme spát? | Vì sao phải ngủ? | tělo a mozek odpočívají | aby rostly nehty; zbytečné | Nghỉ ngơi.
Čím slyšíme? | Nghe bằng gì? | ušima | očima; nosem | Tai.
Kolik let žije člověk průměrně v Česku? | Người Séc sống trung bình bao lâu? | asi 80 let | asi 30 let; asi 150 let | Khoảng 80 năm.
Co roste dítěti, když roste? | Trẻ lớn lên thì cái gì dài ra? | kosti | jen vlasy; nic | Xương.
Kde máme nejvíc kostí? | Nhiều xương nhất ở đâu? | v rukou a nohou (dlaně a chodidla) | v hlavě; v žaludku | Bàn tay, bàn chân.
# medium
Která kost je nejmenší? | Xương nhỏ nhất ở đâu? | třmínek v uchu | stehenní kost; žebro | Xương bàn đạp trong tai.
Kolik obratlů tvoří páteř? | Cột sống có bao nhiêu đốt? | asi 33–34 | 5; 100 | Khoảng 33–34.
Kolik párů žeber máme? | Có bao nhiêu cặp xương sườn? | 12 | 6; 20 | 12 cặp.
Co je kloub? | Khớp là gì? | pohyblivé spojení kostí | sval; céva | Nối xương cử động.
Příklad kloubu je… | Ví dụ khớp là… | koleno | lebka; žebro | Đầu gối.
Co je mozeček? | Tiểu não là gì? | část mozku pro rovnováhu a pohyb | část srdce; kost | Giữ thăng bằng.
Co dělají potní žlázy? | Tuyến mồ hôi làm gì? | vylučují pot a ochlazují tělo | tvoří sliny; dělají krev | Làm mát.
Proč máme řasy a obočí? | Vì sao có lông mi, lông mày? | chrání oči před prachem a potem | kvůli kráse jen; zbytečné | Bảo vệ mắt.
Co je zubní sklovina? | Men răng là gì? | nejtvrdší látka v těle na povrchu zubů | kost v noze; sval | Chất cứng nhất.
Proč si čistíme jazyk? | Vì sao vệ sinh lưỡi? | jsou na něm bakterie | aby byl delší; kvůli chuti zmrzliny | Có vi khuẩn.
Co je trávení? | Tiêu hóa là gì? | rozklad potravy na živiny | dýchání; pohyb | Phân giải thức ăn.
Jak dlouhé jsou střeva dospělého? | Ruột người lớn dài bao nhiêu? | několik metrů (kolem 7–8 m) | 10 cm; 1 km | Vài mét.
Co je dýchání? | Hô hấp là gì? | výměna kyslíku a oxidu uhličitého | trávení jídla; pocení | Trao đổi khí.
Co vydechujeme? | Mình thở ra khí gì? | oxid uhličitý | jen kyslík; dusík jen | CO₂.
# hard
Kolik vzduchu se vejde do plic dospělého? | Phổi người lớn chứa bao nhiêu khí? | několik litrů (asi 5–6 l) | 50 litrů; půl litru | Khoảng 5–6 lít.
Kolik buněk má lidské tělo? | Cơ thể người có bao nhiêu tế bào? | biliony | stovky; tisíce | Hàng chục nghìn tỷ.
Co je buňka? | Tế bào là gì? | nejmenší živá část těla | orgán; kost | Đơn vị sống nhỏ nhất.
Proč se nám zlomená kost zahojí? | Vì sao xương gãy lành lại được? | kost je živá a dorůstá | lékař ji slepí lepidlem; sama se vymění | Xương sống và tái tạo.
Co je sádra na zlomenině? | Bó bột để làm gì? | drží kost v klidu, aby srostla | hřeje; léčí bolest hned | Giữ xương cố định.
Co je rentgen? | Chụp X-quang là gì? | snímek, na kterém je vidět kost | lék; teploměr | Ảnh thấy xương.
Proč máme horečku při nemoci? | Vì sao sốt khi bệnh? | tělo bojuje s choroboplodnými zárodky | tělo se ochlazuje; kvůli jídlu | Cơ thể chống mầm bệnh.
Při jaké teplotě má člověk horečku? | Bao nhiêu độ là sốt? | od 38 °C | od 35 °C; od 42 °C | Từ 38 °C.
Jaká je běžná teplota lidského těla? | Thân nhiệt bình thường? | asi 36,5–37 °C | 30 °C; 40 °C | 36,5–37 °C.
`),
  energy: parseItems(`
# easy
Co svítí ve tmě a potřebuje baterie? | Cái gì sáng trong tối, cần pin? | baterka | svíčka; zrcadlo | Đèn pin.
Co dává světlo i teplo v přírodě? | Cái gì cho ánh sáng và nhiệt? | slunce | měsíc; hvězdy v pohádce | Mặt trời.
Kam patří slupky od brambor? | Vỏ khoai tây bỏ đâu? | do bioodpadu / kompostu | do plastu; do skla | Rác hữu cơ.
Kam patří noviny? | Báo cũ bỏ đâu? | do papíru | do plastu; do skla | Giấy.
Kam patří plastová láhev? | Chai nhựa bỏ đâu? | do plastu | do papíru; do bioodpadu | Nhựa.
Kam patří zavařovací sklenice? | Lọ thủy tinh bỏ đâu? | do skla | do papíru; do bioodpadu | Thủy tinh.
# medium
Proč nesaháme do zásuvky? | Vì sao không thọc tay vào ổ điện? | hrozí úraz elektrickým proudem | je studená; je špinavá | Bị điện giật.
Proč nepoužíváme fén ve vaně? | Vì sao không dùng máy sấy trong bồn tắm? | voda vede proud | fén se namočí a zrezne; kvůli hluku | Điện giật.
Co je spotřebič? | Thiết bị tiêu thụ điện là? | přístroj, který používá elektřinu | zdroj proudu; kabel | Như tủ lạnh, TV.
Co je zdroj elektřiny? | Nguồn điện là? | baterie, zásuvka, elektrárna | žárovka; vypínač | Pin, ổ cắm.
Proč šetříme energií? | Vì sao tiết kiệm năng lượng? | chráníme přírodu a šetříme peníze | aby byla tma; je to zakázané | Bảo vệ môi trường.
Jak šetříme teplo v zimě? | Tiết kiệm nhiệt mùa đông? | větráme krátce a zavíráme okna | necháme okna otevřená; topíme naplno | Mở cửa ngắn.
Jak se dá šetřit vodou na zahradě? | Tiết kiệm nước trong vườn? | zaléváme dešťovou vodou | zaléváme v poledne z hadice; necháme téct | Dùng nước mưa.
Proč je lepší jet vlakem než autem? | Vì sao đi tàu tốt hơn ô tô? | méně znečišťuje vzduch na jednoho člověka | je vždy rychlejší; kvůli barvě | Ít ô nhiễm hơn.
Co vyrábí vodní elektrárna Lipno? | Thủy điện Lipno làm gì? | elektřinu | pitnou vodu; plyn | Điện.
Co je přečerpávací elektrárna Dlouhé stráně? | Dlouhé stráně là gì? | elektrárna v Jeseníkách, která přečerpává vodu | uhelný důl; jaderná elektrárna | Thủy điện tích năng.
# hard
Jak vzniklo uhlí? | Than đá hình thành thế nào? | z pradávných rostlin pod zemí za miliony let | z kamene za rok; ze sněhu | Từ thực vật cổ.
Kde se v Česku těží hnědé uhlí? | Than nâu khai thác ở đâu? | v severních Čechách | na Šumavě; v Praze | Bắc Bohemia.
Proč je jaderná energie málo škodlivá pro vzduch? | Vì sao điện hạt nhân ít hại không khí? | nevypouští CO₂ při výrobě | protože nic nevyrábí; je stará | Không thải CO₂.
Co je problém jaderné energie? | Vấn đề của điện hạt nhân? | radioaktivní odpad | hluk; mnoho kouře | Chất thải phóng xạ.
Proč solární panely nefungují v noci? | Vì sao pin mặt trời không chạy ban đêm? | nesvítí slunce | je zima; jsou zavřené | Không có nắng.
Co je elektromobil? | Ô tô điện là? | auto na elektřinu z baterie | auto na uhlí; kolo | Chạy bằng pin.
Co dělá dynamo na kole? | Đinamô xe đạp làm gì? | vyrábí elektřinu pro světlo z pohybu | brzdí; pumpuje kolo | Tạo điện từ chuyển động.
Proč má zásuvka tři dírky/kolík? | Vì sao ổ cắm có chân nối đất? | ochranný kolík chrání před úrazem | pro krásu; kvůli třem spotřebičům | Tiếp đất an toàn.
`),
  ecology: parseItems(`
# easy
Co je ekologie? | Sinh thái học là gì? | věda o vztazích organismů a prostředí | věda o číslech; sport | Quan hệ sinh vật – môi trường.
Proč chráníme přírodu? | Vì sao bảo vệ thiên nhiên? | je to náš domov a zdroj života | kvůli zábavě jen; nemusíme | Ngôi nhà chung.
Co je odpad? | Rác là gì? | věci, které už nepotřebujeme | jídlo na stole; nové hračky | Đồ không dùng nữa.
Co je černá skládka? | Bãi rác trái phép là gì? | nepovolené vyhozené odpadky v přírodě | povolená sběrna; kontejner | Đổ rác bừa.
Co dělá sběrný dvůr? | Điểm thu gom rác lớn làm gì? | přijímá velký a nebezpečný odpad | prodává jídlo; je to hřiště | Nhận rác cồng kềnh, nguy hại.
# medium
Proč nekrmíme divoká zvířata v lese? | Vì sao không cho thú hoang ăn? | mohou onemocnět a ztratit plachost | jsou sytá vždy; je to drahé | Có thể bệnh, mất cảnh giác.
Proč nesbíráme mláďata zvířat, která najdeme? | Vì sao không nhặt thú con tìm thấy? | rodiče jsou obvykle nablízku | jsou nebezpečná vždy; jsou ošklivá | Bố mẹ thường ở gần.
Co je záchranná stanice pro zvířata? | Trạm cứu hộ động vật làm gì? | léčí zraněná divoká zvířata | prodává psy; je to zoo | Chữa thú hoang bị thương.
Co uděláme se zraněným ptákem? | Gặp chim bị thương thì làm gì? | zavoláme záchrannou stanici | necháme ho na silnici; vezmeme domů a krmíme chlebem | Gọi trạm cứu hộ.
Proč jsou v řekách rybí přechody? | Vì sao có đường cá đi trên sông? | ryby mohou proplout přes jez | aby se lodě otočily; kvůli turistům | Cá vượt đập.
Co je lesní pedagog nebo strážce parku? | Kiểm lâm làm gì? | chrání přírodu a učí lidi | kácí všechny stromy; prodává houby | Bảo vệ, hướng dẫn.
Kdo je hajný? | Người giữ rừng (hajný)? | stará se o les a zvěř | učí matematiku; je to lovec ryb | Chăm rừng.
Proč se v lese nemá chodit mimo cesty v národním parku? | Vì sao không đi ngoài đường mòn ở vườn quốc gia? | rušíme zvířata a ničíme rostliny | cesty jsou kratší vždy; kvůli blátu jen | Tránh làm hại.
Co je výsadba stromů? | Trồng cây gây rừng là gì? | sázení nových stromků | kácení lesa; sběr hub | Trồng cây mới.
Proč je dobrý smíšený les místo smrkového? | Vì sao rừng hỗn giao tốt hơn rừng thuần vân sam? | je odolnější proti suchu a kůrovci | roste rychleji vždy; je hezčí jen | Bền vững hơn.
# hard
Co je skleníkový plyn? | Khí nhà kính là gì? | plyn, který drží teplo v ovzduší – např. CO₂ | kyslík; helium | Như CO₂.
Proč tají ledovce? | Vì sao sông băng tan? | otepluje se klima | moře je slané; kvůli lodím | Khí hậu ấm lên.
Co se stane, když tají ledovce? | Băng tan thì sao? | stoupá hladina moří | moře mizí; nic | Mực nước biển dâng.
Co je udržitelný rozvoj? | Phát triển bền vững là? | žít tak, aby zbylo i pro budoucí generace | spotřebovat všechno hned; nic nedělat | Đủ cho thế hệ sau.
Proč kupujeme místní ovoce a zeleninu? | Vì sao mua rau quả địa phương? | nemusí se vozit zdaleka | jsou vždy levnější; jsou větší | Ít vận chuyển.
Co je fair trade? | Thương mại công bằng là gì? | spravedlivě placené zboží pro pěstitele | sleva v obchodě; druh čokolády jen | Trả công bằng cho người trồng.
Co je ekologická stopa? | Dấu chân sinh thái là gì? | kolik přírody spotřebujeme svým životem | stopa boty; druh zvířete | Lượng tài nguyên mình dùng.
Proč se omezují plastové tašky? | Vì sao hạn chế túi nhựa? | znečišťují přírodu a dlouho se rozkládají | jsou drahé; trhají se | Ô nhiễm, lâu phân hủy.
`),
  space: parseItems(`
# medium
Která planeta je nám nejbližší? | Hành tinh gần Trái Đất nhất? | Venuše | Jupiter; Neptun | Sao Kim (thường gần nhất).
Která planeta má nejvíc měsíců (známých)? | Hành tinh có nhiều mặt trăng nhất (đã biết)? | Saturn | Země; Mars | Sao Thổ.
Co je asteroid? | Tiểu hành tinh là gì? | kamenné těleso obíhající Slunce | hvězda; měsíc Země | Khối đá quay quanh Mặt Trời.
Kde je pás asteroidů? | Vành đai tiểu hành tinh ở đâu? | mezi Marsem a Jupiterem | mezi Zemí a Měsícem; za Neptunem jen | Giữa Sao Hỏa và Sao Mộc.
Jak se jmenuje vesmírná stanice, kde žijí astronauti? | Trạm vũ trụ có phi hành gia ở? | Mezinárodní vesmírná stanice (ISS) | Hubble; Měsíční základna | ISS.
Co je Hubbleův dalekohled? | Kính Hubble là gì? | dalekohled na oběžné dráze | dalekohled v Praze; raketa | Kính thiên văn ngoài không gian.
# hard
Co je světelný rok? | Năm ánh sáng là gì? | vzdálenost, kterou světlo urazí za rok | čas jednoho roku; jas hvězdy | Đơn vị khoảng cách.
Jaká je nejbližší hvězda k Zemi? | Ngôi sao gần Trái Đất nhất? | Slunce | Polárka; Sirius | Mặt Trời.
Jaká hvězda je nejbližší po Slunci? | Ngôi sao gần nhất sau Mặt Trời? | Proxima Centauri | Polárka; Vega | Proxima Centauri.
Proč nemá Měsíc vzduch ani počasí? | Vì sao Mặt Trăng không có khí quyển? | je malý a neudrží atmosféru | je studený; je daleko od Slunce | Quá nhỏ.
Proč na Měsíci zůstávají stopy astronautů? | Vì sao dấu chân trên Mặt Trăng vẫn còn? | není tam vítr ani déšť | jsou z betonu; Měsíc je zmrzlý | Không có gió mưa.
Co je černá díra? | Hố đen là gì? | místo s tak silnou gravitací, že neunikne ani světlo | díra v Zemi; tmavá planeta | Lực hút mạnh, ánh sáng không thoát.
`),
}
