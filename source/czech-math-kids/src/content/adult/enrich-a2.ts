// A2 – phần học thêm cho các bài có sẵn
export const ENRICH_A2: Record<string, string> = {
  'cza2-akuz': `
# table: Akuzativ jednotného čísla (koho? co?)
Rod | 1. pád | 4. pád | Pravidlo
mužský živý | bratr, pan Novák | bratra, pana Nováka | + a
mužský neživý | telefon, chleba | telefon, chleba | beze změny
ženský -a | káva, sestra | kávu, sestru | -a → -u
ženský -e | práce, ulice | práci, ulici | -e → -i
ženský souhláska | místnost | místnost | beze změny
střední | auto, pivo, potvrzení | auto, pivo, potvrzení | beze změny
# table: Přídavné jméno v akuzativu
Rod | 1. pád | 4. pád
mužský živý | nový kolega | nového kolegu
mužský neživý | nový telefon | nový telefon
ženský | nová smlouva | novou smlouvu
střední | nové auto | nové auto
# dialog: V salonu
Zákaznice: Dobrý den, mám objednávku na pátou. | Chào chị, tôi có lịch hẹn lúc 5 giờ.
Kadeřnice: Ano. Co si přejete? | Vâng. Chị muốn làm gì?
Zákaznice: Chci krátký střih a novou barvu. | Tôi muốn cắt ngắn và nhuộm màu mới.
Kadeřnice: Jakou barvu chcete? | Chị muốn màu gì?
Zákaznice: Tmavě hnědou. Máte katalog? | Nâu sẫm. Có bảng màu không?
Kadeřnice: Ano, tady je. Dáte si kávu, nebo čaj? | Có, đây ạ. Chị dùng cà phê hay trà?
# read: Hledáme kolegu
Kadeřnictví v Linci hledá novou kadeřnici nebo nového kadeřníka. Nabízíme dobrou mzdu, příjemný kolektiv a moderní salon. Potřebujete výuční list a dva roky praxe. Životopis pošlete na e-mail salon@example.at.
# readvi
Tiệm tóc ở Linz tìm thợ tóc nữ hoặc nam mới. Chúng tôi trả lương tốt, đồng nghiệp dễ chịu và tiệm hiện đại. Bạn cần bằng nghề và hai năm kinh nghiệm. Gửi CV qua email salon@example.at.
# rq
Koho hledá kadeřnictví? | Tiệm tóc tìm ai? | kadeřnici nebo kadeřníka | recepční; kosmetičku | novou kadeřnici nebo nového kadeřníka.
Kolik let praxe je potřeba? | Cần bao nhiêu năm kinh nghiệm? | dva roky | rok; pět let | dva roky praxe.
Jak poslat životopis? | Gửi CV thế nào? | e-mailem | poštou; osobně | na e-mail.
`,
  'cza2-lokal': `
# table: Lokál jednotného čísla (kde? o kom? o čem?)
Rod | 1. pád | 6. pád
mužský neživý | obchod, hotel, byt | v obchodě, v hotelu, v bytě
mužský živý | bratr, pan Novák | o bratrovi, o panu Novákovi
ženský -a | Praha, škola, banka | v Praze, ve škole, v bance
ženský -e | ulice, nemocnice | v ulici, v nemocnici
střední | auto, město, nádraží | v autě, ve městě, na nádraží
# table: Střídání souhlásek před -e
Změna | Příklad
k → c | banka → v bance, Amerika → v Americe
h → z | Praha → v Praze
r → ř | sestra → o sestře
g → z | Olga → o Olze
ch → š | střecha → na střeše
# dialog: Kde pracuješ?
Jana: Kde teď pracuješ? | Giờ bạn làm ở đâu?
Long: V restauraci na náměstí. A ty? | Ở nhà hàng trên quảng trường. Còn bạn?
Jana: Já jsem v nemocnici, na interně. | Tôi làm ở bệnh viện, khoa nội.
Long: Bydlíš pořád v Kaplici? | Bạn vẫn sống ở Kaplice à?
Jana: Ne, teď bydlím v Českém Krumlově, v novém bytě. | Không, giờ tôi ở Český Krumlov, căn hộ mới.
# read: Dopis z dovolené
Ahoj Petro, jsme na dovolené v Chorvatsku. Bydlíme v malém hotelu u moře. Ráno jsme na pláži, odpoledne ve městě. Děti jsou celý den ve vodě. Večer sedíme v restauraci na náměstí. Mějte se hezky, Lan.
# readvi
Chào Petra, chúng tôi đang nghỉ ở Croatia. Chúng tôi ở một khách sạn nhỏ gần biển. Buổi sáng ra bãi biển, chiều vào thành phố. Bọn trẻ ở dưới nước cả ngày. Tối chúng tôi ngồi ở nhà hàng trên quảng trường. Chúc mọi người vui, Lan.
# rq
Kde bydlí na dovolené? | Họ ở đâu trong kỳ nghỉ? | v malém hotelu u moře | v kempu; u kamarádů | v malém hotelu.
Kde jsou odpoledne? | Buổi chiều họ ở đâu? | ve městě | na pláži; v hotelu | odpoledne ve městě.
Kde jsou děti celý den? | Bọn trẻ ở đâu cả ngày? | ve vodě | ve škole; v restauraci | ve vodě.
`,
  'cza2-past': `
# table: Minulý čas – dělat
Osoba | muž | žena
já | dělal jsem | dělala jsem
ty | dělal jsi | dělala jsi
on / ona | dělal | dělala
my | dělali jsme | dělaly jsme (jen ženy)
vy (zdvořile) | dělal jste | dělala jste
oni | dělali | dělaly (jen ženy)
# table: Nepravidelné tvary
Infinitiv | minulý čas (on) | Infinitiv | minulý čas (on)
být | byl | jít | šel
mít | měl | jet | jel
jíst | jedl | moct | mohl
chtít | chtěl | vzít | vzal
říct | řekl | přijít | přišel
# dialog: Co jsi dělala o víkendu?
Eva: Co jsi dělala o víkendu? | Cuối tuần chị làm gì?
Mai: V sobotu jsem pracovala a v neděli jsme byli na výletě. | Thứ Bảy tôi làm việc, Chủ nhật cả nhà đi chơi.
Eva: Kde jste byli? | Đi đâu vậy?
Mai: Na Lipně. Děti jezdily na kole a manžel rybařil. | Ở hồ Lipno. Bọn trẻ đạp xe, chồng tôi câu cá.
Eva: A počasí? | Thời tiết thế nào?
Mai: Bylo krásně, ale večer pršelo. | Đẹp lắm, nhưng tối thì mưa.
# read: Můj příběh
Do Česka jsem přijel v roce 2004. Nejdřív jsem prodával na tržnici v Chebu. Potom jsem se oženil a s manželkou jsme otevřeli malý obchod. V roce 2015 jsme se přestěhovali do Prahy. Tam jsem si udělal řidičák a začal jsem se učit česky v kurzu.
# readvi
Tôi đến Séc năm 2004. Đầu tiên tôi bán hàng ở chợ Cheb. Sau đó tôi lấy vợ và hai vợ chồng mở một cửa hàng nhỏ. Năm 2015 chúng tôi chuyển đến Praha. Ở đó tôi học bằng lái xe và bắt đầu học tiếng Séc ở lớp.
# rq
Kde nejdřív prodával? | Đầu tiên ông ấy bán hàng ở đâu? | na tržnici v Chebu | v Praze; v supermarketu | na tržnici v Chebu.
Kdy se přestěhovali do Prahy? | Chuyển đến Praha năm nào? | v roce 2015 | v roce 2004; v roce 2010 | 2015.
Co udělal v Praze? | Ở Praha ông làm gì? | udělal si řidičák a začal kurz češtiny | otevřel restauraci; studoval medicínu | řidičák + kurz.
`,
  'cza2-future': `
# table: Budoucí čas
Typ | Tvoření | Příklad
být | budu, budeš, bude… | Zítra budu doma.
nedokonavé sloveso | budu + infinitiv | Budu pracovat celý den.
dokonavé sloveso | tvar přítomného času | Zavolám vám. Koupím to.
pohyb | pů-/po- + tvar | půjdu, pojedu, poletím, ponesu
# table: Budu (là sẽ)
já budu | ty budeš | on bude | my budeme | vy budete | oni budou
Budu čekat. | Budeš pracovat? | Bude pršet. | Budeme doma. | Budete platit? | Budou spát.
# dialog: Plány na léto
Pavel: Kam pojedete v létě? | Hè này các bạn đi đâu?
Nam: Poletíme do Vietnamu na tři týdny. | Chúng tôi bay về Việt Nam ba tuần.
Pavel: A kdo se bude starat o salon? | Thế ai trông tiệm?
Nam: Sestra. Bude tam pracovat s kolegyní. | Em gái tôi. Nó sẽ làm cùng đồng nghiệp.
Pavel: Kdy se vrátíte? | Khi nào về?
Nam: Vrátíme se patnáctého srpna, děti půjdou do školy v září. | Ngày 15/8 về, tháng 9 các con đi học.
# read: Pozvánka
Milí rodiče, v pátek 12. června bude školní slavnost. Začneme v 16 hodin na školním hřišti. Děti budou zpívat a tančit. Potom bude grilování. Prosíme, přineste něco malého na stůl. Těšíme se na vás! Třídní učitelka.
# readvi
Kính gửi phụ huynh, thứ Sáu 12/6 trường tổ chức lễ hội. Bắt đầu lúc 16 giờ ở sân trường. Các con sẽ hát và nhảy. Sau đó có tiệc nướng. Xin mang theo chút đồ ăn nhẹ. Rất mong gặp quý vị! Giáo viên chủ nhiệm.
# rq
Kdy začne slavnost? | Lễ hội bắt đầu lúc mấy giờ? | v 16 hodin | v 12 hodin; v 18 hodin | v 16 hodin.
Kde bude slavnost? | Lễ hội ở đâu? | na školním hřišti | ve třídě; v parku | na školním hřišti.
Co mají rodiče přinést? | Phụ huynh mang gì? | něco malého na stůl | dárek pro učitelku; peníze | něco malého na stůl.
`,
  'cza2-modal': `
# table: Způsobová slovesa
Osoba | muset | moct | chtít | smět | umět
já | musím | můžu | chci | smím | umím
ty | musíš | můžeš | chceš | smíš | umíš
on, ona | musí | může | chce | smí | umí
my | musíme | můžeme | chceme | smíme | umíme
vy | musíte | můžete | chcete | smíte | umíte
oni | musí | můžou | chtějí | smějí | umějí
# table: Pozor na zápor!
Věta | Význam
Nemusíte čekat. | Không cần đợi.
Nesmíte čekat. | Không được đợi.
Nemůžu přijít. | Tôi không thể đến.
Neumím plavat. | Tôi không biết bơi.
# dialog: V autoškole
Učitel: Umíte už řídit? | Anh đã biết lái xe chưa?
Duc: Trochu. Ve Vietnamu jsem jezdil na motorce. | Một chút. Ở Việt Nam tôi đi xe máy.
Učitel: Tady musíte mít české řidičské oprávnění. | Ở đây anh phải có bằng lái Séc.
Duc: Můžu dělat zkoušku v angličtině? | Tôi thi bằng tiếng Anh được không?
Učitel: Test musíte udělat česky, ale můžete mít tlumočníka. | Phải thi tiếng Séc, nhưng có thể có phiên dịch.
# read: Pravidla v bazénu
Do bazénu musíte jít přes sprchu. Děti do 10 let smějí do bazénu jen s dospělým. V bazénu se nesmí jíst ani pít. Nemusíte mít čepici. Skákat do vody můžete jen ve velkém bazénu.
# readvi
Phải tắm qua vòi sen trước khi xuống bể. Trẻ dưới 10 tuổi chỉ được xuống bể cùng người lớn. Không được ăn uống trong bể. Không bắt buộc đội mũ bơi. Chỉ được nhảy xuống nước ở bể lớn.
# rq
Smí dítě (8 let) do bazénu samo? | Trẻ 8 tuổi được tự xuống bể không? | ne | ano; jen ráno | jen s dospělým.
Musíte mít čepici? | Có phải đội mũ bơi không? | ne | ano; jen děti | Nemusíte mít čepici.
Kde se smí skákat? | Được nhảy ở đâu? | ve velkém bazénu | všude; nikde | jen ve velkém bazénu.
`,
  'cza2-doctor': `
# table: Co vás bolí?
Česky | Tiếng Việt
Bolí mě hlava. | Tôi đau đầu.
Bolí mě v krku. | Tôi đau họng.
Bolí mě záda. | Tôi đau lưng.
Mám horečku. | Tôi bị sốt.
Je mi špatně. | Tôi buồn nôn / thấy mệt.
Točí se mi hlava. | Tôi chóng mặt.
# table: Lékaři
Kdo | Kdy k němu jít
praktický lékař | běžná nemoc, neschopenka, žádanka
pediatr (dětský lékař) | nemocné dítě, očkování
zubař | bolí zub, prohlídka 1× ročně (děti 2×)
gynekolog | těhotenství, prohlídka
pohotovost | v noci, o víkendu
# dialog: U praktického lékaře
Lékař: Co vás trápí? | Anh bị sao?
Tam: Od včera mám horečku a kašel. | Từ hôm qua tôi bị sốt và ho.
Lékař: Kolik jste měl stupňů? | Anh sốt bao nhiêu độ?
Tam: Večer třicet osm a půl. | Tối qua 38,5 độ.
Lékař: Otevřete ústa… Máte angínu. Napíšu vám antibiotika a neschopenku na pět dní. | Há miệng… Anh bị viêm họng. Tôi kê kháng sinh và giấy nghỉ ốm 5 ngày.
Tam: Děkuji. Kdy mám přijít na kontrolu? | Cảm ơn. Khi nào tôi tái khám?
Lékař: V pondělí ráno. | Sáng thứ Hai.
# read: Příbalový leták
Paralen 500 mg. Dospělí a děti od 15 let: 1–2 tablety, nejvíce 4× denně. Mezi dávkami musí být nejméně 4 hodiny. Děti od 6 do 15 let: 1 tableta. Neužívejte déle než 3 dny bez porady s lékařem.
# readvi
Paralen 500 mg. Người lớn và trẻ từ 15 tuổi: 1–2 viên, tối đa 4 lần/ngày. Giữa các lần uống cách nhau ít nhất 4 tiếng. Trẻ 6–15 tuổi: 1 viên. Không dùng quá 3 ngày khi chưa hỏi bác sĩ.
# rq
Kolikrát denně nejvíc? | Tối đa mấy lần mỗi ngày? | 4× | 2×; 6× | nejvíce 4× denně.
Kolik tablet dítě 10 let? | Trẻ 10 tuổi uống mấy viên? | 1 | 2; 0 | 6–15 let: 1 tableta.
Jak dlouho bez lékaře? | Tự dùng tối đa bao lâu? | 3 dny | týden; 1 den | ne déle než 3 dny.
`,
  'cza2-office': `
# table: Kam s čím?
Potřebuji… | Úřad
prodloužit pobyt, změnit adresu (cizinec) | Ministerstvo vnitra – OAMP
živnostenský list | živnostenský úřad
daně | finanční úřad
podporu v nezaměstnanosti, příspěvky | úřad práce
rodný list, oddací list | matrika
ověřit kopii, výpis z rejstříku trestů | Czech POINT
# table: Slova z úředních dopisů
Slovo | Význam
výzva | giấy yêu cầu
lhůta | thời hạn
doložit | bổ sung (giấy tờ)
rozhodnutí | quyết định
správní poplatek | lệ phí hành chính
právní moc | hiệu lực pháp lý
# dialog: Na OAMP
Úřednice: Dobrý den, s čím přicházíte? | Chào anh, anh đến việc gì?
Viet: Chci podat žádost o prodloužení dlouhodobého pobytu. | Tôi muốn nộp đơn gia hạn cư trú dài hạn.
Úřednice: Máte formulář, pas, fotografii a doklad o ubytování? | Anh có mẫu đơn, hộ chiếu, ảnh và giấy xác nhận chỗ ở chưa?
Viet: Ano. A tady je potvrzení o příjmu. | Có. Và đây là xác nhận thu nhập.
Úřednice: Výborně. Zaplatíte poplatek a přijdete na biometrii. | Tốt. Anh trả lệ phí và đến chụp sinh trắc.
# read: Výzva
Vážený pane, ve vašem řízení chybí doklad o zdravotním pojištění. Doložte ho prosím do 15 dnů ode dne doručení této výzvy. Pokud doklad nedoložíte, řízení bude zastaveno.
# readvi
Kính gửi ông, hồ sơ của ông thiếu giấy tờ bảo hiểm y tế. Đề nghị bổ sung trong vòng 15 ngày kể từ ngày nhận thư này. Nếu không bổ sung, hồ sơ sẽ bị đình chỉ.
# rq
Co chybí? | Thiếu giấy tờ gì? | doklad o zdravotním pojištění | pas; nájemní smlouva | doklad o zdravotním pojištění.
Jaká je lhůta? | Thời hạn bao lâu? | 15 dnů od doručení | 30 dnů; do konce roku | 15 dnů.
Co se stane, když ho nedoložíte? | Không bổ sung thì sao? | řízení bude zastaveno | dostanete pokutu; nic | zastaveno = đình chỉ.
`,
  'cza2-housing': `
# table: Nájemní smlouva – důležité body
Pojem | Význam
nájemné | tiền thuê hằng tháng
zálohy na služby | tạm ứng nước, sưởi, rác…
jistota (kauce) | tiền cọc, tối đa 3 tháng thuê
doba nájmu | thời hạn thuê (určitá / neurčitá)
výpovědní lhůta | thời hạn báo trước (thường 3 tháng)
předávací protokol | biên bản bàn giao, chỉ số đồng hồ
# dialog: Volám majiteli
Lan: Dobrý den, pane Dvořák, tady Lan z bytu ve třetím patře. | Chào ông Dvořák, tôi là Lan ở tầng ba.
Majitel: Dobrý den. Co se děje? | Chào chị. Có chuyện gì vậy?
Lan: Nefunguje topení a v bytě je zima. | Sưởi hỏng và trong nhà lạnh.
Majitel: Pošlu technika zítra dopoledne. Budete doma? | Mai tôi cử thợ buổi sáng. Chị có nhà không?
Lan: Ano, budu doma do dvanácti. | Có, tôi ở nhà đến 12 giờ.
# read: Oznámení pro nájemníky
Vážení nájemníci, v úterý 8. 10. od 8 do 14 hodin nepoteče teplá voda kvůli opravě kotle. Prosíme, nenechávejte kola na chodbě. Odpad třiďte – kontejnery jsou za domem. Děkujeme, správa domu.
# readvi
Kính gửi các hộ thuê, thứ Ba 8/10 từ 8 đến 14 giờ sẽ không có nước nóng do sửa nồi hơi. Xin đừng để xe đạp ở hành lang. Hãy phân loại rác – thùng rác ở sau nhà. Cảm ơn, ban quản lý.
# rq
Proč nepoteče teplá voda? | Tại sao không có nước nóng? | kvůli opravě kotle | kvůli zimě; kvůli úklidu | oprava kotle.
Jak dlouho nebude teplá voda? | Mất nước nóng mấy tiếng? | šest hodin | celý den; dvě hodiny | 8–14 = 6 tiếng.
Kde jsou kontejnery? | Thùng rác ở đâu? | za domem | na chodbě; před školou | za domem.
`,
  'cza2-work': `
# table: Typy pracovního vztahu
Typ | Co to je
pracovní smlouva (HPP) | hợp đồng lao động chính thức
DPP | tối đa 300 giờ/năm ở một chủ
DPČ | tối đa nửa thời gian làm việc/tuần
živnost (OSVČ) | tự kinh doanh có giấy phép
# table: Výplatní páska
Položka | Význam
hrubá mzda | lương gộp
sociální pojištění | bảo hiểm xã hội
zdravotní pojištění | bảo hiểm y tế
záloha na daň | tạm ứng thuế
čistá mzda | lương thực nhận
# dialog: Pracovní pohovor
Personalistka: Proč chcete pracovat u nás? | Tại sao anh muốn làm ở đây?
Hai: Mám zkušenosti z kuchyně a líbí se mi vaše restaurace. | Tôi có kinh nghiệm bếp và thích nhà hàng của chị.
Personalistka: Můžete pracovat o víkendu? | Anh làm cuối tuần được không?
Hai: Ano, ale v neděli jen dopoledne. | Được, nhưng Chủ nhật chỉ buổi sáng.
Personalistka: Kdy můžete nastoupit? | Khi nào anh bắt đầu được?
Hai: Od prvního března. | Từ 1/3.
# read: Inzerát
Hledáme pomocného kuchaře do hotelu na Lipně. HPP, směny 2× 12 hodin, mzda 30 000 Kč hrubého, ubytování zdarma. Požadujeme základní češtinu nebo němčinu. Nástup duben. Kontakt: 777 000 111.
# readvi
Tìm phụ bếp cho khách sạn ở Lipno. Hợp đồng chính thức, ca 2× 12 tiếng, lương 30 000 Kč gộp, chỗ ở miễn phí. Yêu cầu tiếng Séc hoặc tiếng Đức cơ bản. Bắt đầu tháng 4. Liên hệ: 777 000 111.
# rq
Co hotel nabízí zdarma? | Khách sạn cho miễn phí gì? | ubytování | jídlo; auto | ubytování zdarma.
Jaký jazyk je potřeba? | Cần ngôn ngữ gì? | čeština nebo němčina | angličtina; vietnamština | základní češtinu nebo němčinu.
Kdy je nástup? | Khi nào bắt đầu làm? | v dubnu | v březnu; ihned | Nástup duben.
`,
  'cza2-school': `
# table: Česká škola
Typ školy | Věk
jesle | 0–3 roky
mateřská škola (školka) | 3–6 let (poslední rok povinný)
základní škola: 1. stupeň | 1.–5. třída
základní škola: 2. stupeň | 6.–9. třída
střední škola, gymnázium | 15–19 let (maturita)
vysoká škola | od 19 let
# table: Známky
Známka | Slovo | Tiếng Việt
1 | výborný | xuất sắc
2 | chvalitebný | giỏi
3 | dobrý | khá
4 | dostatečný | trung bình (đạt)
5 | nedostatečný | kém (không đạt)
# dialog: Třídní schůzky
Učitelka: Dobrý den, vy jste maminka Anh? | Chào chị, chị là mẹ của Anh phải không?
Thao: Ano. Jak se jí daří? | Vâng. Cháu học thế nào ạ?
Učitelka: Matematiku má výbornou, ale v češtině dělá chyby. | Toán rất tốt, nhưng tiếng Séc còn sai nhiều.
Thao: Co můžeme dělat doma? | Ở nhà chúng tôi làm được gì?
Učitelka: Čtěte spolu každý den deset minut. | Mỗi ngày đọc cùng cháu 10 phút.
Thao: Dobře, děkuji za radu. | Vâng, cảm ơn cô.
# read: Zpráva z Bakalářů
Vážení rodiče, ve středu 4. 12. odpadá odpolední vyučování. Děti končí v 11:40, družina funguje normálně do 16:30. V pátek bude písemka z matematiky. Prosím o kontrolu domácích úkolů. Mgr. Svobodová.
# readvi
Kính gửi phụ huynh, thứ Tư 4/12 nghỉ học buổi chiều. Các con tan lúc 11:40, lớp trông trẻ hoạt động bình thường đến 16:30. Thứ Sáu có bài kiểm tra toán. Xin kiểm tra bài tập về nhà. Cô Svobodová.
# rq
V kolik děti končí ve středu? | Thứ Tư các con tan lúc mấy giờ? | v 11:40 | v 16:30; v 13:00 | 11:40.
Do kolika je družina? | Lớp trông trẻ đến mấy giờ? | do 16:30 | do 11:40; do 15:00 | do 16:30.
Kdy bude písemka? | Khi nào kiểm tra? | v pátek | ve středu; v pondělí | v pátek.
`,
}
