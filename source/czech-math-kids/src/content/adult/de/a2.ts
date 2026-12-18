// Tiếng Đức người lớn – A2 (Grundstufe): Perfekt, Dativ, động từ tách, bác sĩ, công việc, đi lại
import { adultLesson } from '../engine'

const perfekt = adultLesson({
  id: 'dea2-perfekt', cefr: 'A2', lang: 'de', icon: '⏪', title: { cs: 'Das Perfekt – Was hast du gemacht?', vi: 'Thì Perfekt – kể chuyện đã qua' },
  theory: [
    { cs: 'Ich habe gearbeitet. · Wir haben gekocht.', vi: 'Perfekt = cách nói quá khứ thông dụng nhất khi NÓI. haben/sein (vị trí 2) + Partizip II (CUỐI câu).' },
    { cs: 'machen → gemacht · kaufen → gekauft', vi: 'Động từ có quy tắc: ge- + gốc + -t.' },
    { cs: 'gehen → gegangen · essen → gegessen · sehen → gesehen', vi: 'Bất quy tắc: ge- + … + -en, nhiều khi đổi nguyên âm: trinken → getrunken, schreiben → geschrieben. Phải học thuộc.' },
    { cs: 'Ich bin nach Wien gefahren. · Er ist um 6 Uhr aufgestanden.', vi: 'Dùng „sein“ với động từ di chuyển / đổi trạng thái: gehen, fahren, kommen, fliegen, aufstehen, bleiben, passieren.' },
    { cs: 'einkaufen → eingekauft · bezahlen → bezahlt', vi: 'Động từ tách: ge chen giữa (eingekauft). Có tiền tố không tách (be-, ver-, er-) hoặc đuôi -ieren: không có ge (bezahlt, telefoniert).' },
  ],
  phrases: [
    { cs: 'Am Wochenende sind wir nach Wien gefahren.', vi: 'Cuối tuần chúng tôi đi Vienna.' },
    { cs: 'Gestern habe ich nicht gut geschlafen.', vi: 'Hôm qua tôi ngủ không ngon.' },
    { cs: 'Was hast du gestern gemacht?', vi: 'Hôm qua bạn làm gì?' },
    { cs: 'Ich bin vor zehn Jahren nach Tschechien gekommen.', vi: 'Tôi sang Séc cách đây mười năm.' },
  ],
  remember: { cs: 'haben/sein (Position 2) … Partizip II (Ende)', vi: 'Di chuyển → sein: Ich bin gefahren. Còn lại → haben: Ich habe gegessen.' },
  tip: 'Mỗi tối nói 3 câu Perfekt về ngày hôm nay. Học Partizip II theo cặp: gehen – gegangen.',
  mistakes: ['„Ich habe nach Wien gefahren“ → đúng: „Ich bin nach Wien gefahren“.', '„Ich habe gegesst“ → đúng: „gegessen“.', '„Ich habe gekauft ein Kleid“ → Partizip cuối câu: „Ich habe ein Kleid gekauft“.'],
}, `
# words
gestern | hôm qua
letzte Woche | tuần trước
vor (zwei Jahren) | cách đây (hai năm)
gemacht | đã làm |  | machen · hat gemacht
gegessen | đã ăn |  | essen · hat gegessen
gekauft | đã mua |  | kaufen · hat gekauft
gesehen | đã xem / đã thấy |  | sehen · hat gesehen
gefahren | đã đi (xe) |  | fahren · ist gefahren (đi bằng xe) · hat gefahren (lái xe, chở)
gekommen | đã đến |  | kommen · ist gekommen
getrunken | đã uống |  | trinken · hat getrunken
besuchen | thăm | 🧳 | er besucht · hat besucht
der Urlaub | kỳ nghỉ | 🏖️ | die Urlaube · Urlaub machen = đi nghỉ
der Ausflug | chuyến dã ngoại | 🚆 | die Ausflüge
müde | mệt | 😴
geboren | được sinh ra | 👶 | Ich bin 1990 geboren. (người còn sống dùng „bin“)
umziehen | chuyển nhà | 📦 | er zieht um · ist umgezogen · động từ tách · 🇦🇹 cũng nói: übersiedeln
das Wetter | thời tiết | 🌤️ | không có số nhiều
der See | hồ | 🏞️ | die Seen · (die See = biển)
die Berge | núi non | ⛰️ | số ít: der Berg
passieren | xảy ra |  | es passiert · ist passiert

# easy
Ich ___ gestern lange gearbeitet. | Hôm qua tôi làm việc lâu. | habe | bin; hat | arbeiten → haben.
Wir ___ nach Wien gefahren. | Chúng tôi đã đi Vienna. | sind | haben; hat | fahren (di chuyển) → sein.
Ich habe ein neues Handy ___ . | Tôi đã mua điện thoại mới. | gekauft | gekaufen; kauft | kaufen → gekauft.
Was hast du gestern ___ ? | Hôm qua bạn làm gì? | gemacht | machen; gemachen | machen → gemacht.
Wir haben Pizza ___ . | Chúng tôi đã ăn pizza. | gegessen | gegesst; geesst | essen → gegessen.
Er ist um 6 Uhr ___ . | Anh ấy đã dậy lúc 6 giờ. | aufgestanden | geaufstanden; aufstehen | aufstehen → aufgestanden.
Ich bin vor fünf Jahren nach Österreich ___ . | Tôi đến Áo cách đây 5 năm. | gekommen | gekommt; kommen | kommen → gekommen.
Hast du den Film ___ ? | Bạn đã xem phim chưa? | gesehen | gesieht; sehen | sehen → gesehen.
Ich bin in Vietnam ___ . | Tôi sinh ra ở Việt Nam. | geboren | gebären; gebort | Ich bin … geboren.
Sie hat einen Kaffee ___ . | Cô ấy đã uống một cà phê. | getrunken | getrinkt; getrankt | trinken → getrunken.

# medium
Ich ___ im Supermarkt eingekauft. | Tôi đã mua sắm ở siêu thị. | habe | bin; hat | einkaufen → haben.
Wann ___ du nach Hause gekommen? | Bạn về nhà lúc nào? | bist | hast; ist | kommen → sein.
Ich habe die Rechnung ___ . | Tôi đã trả hóa đơn. | bezahlt | gebezahlt; bezahlen | be- không có ge.
Wir haben mit dem Chef ___ . | Chúng tôi đã gọi điện với sếp. | telefoniert | getelefoniert; telefonieren | -ieren không có ge.
Was ist ___ ? | Chuyện gì đã xảy ra? | passiert | gepassiert; passieren | passieren: sein, không ge.
Sie ___ zwei Wochen in Italien geblieben. | Cô ấy đã ở Ý hai tuần. | ist | hat; sind | bleiben → sein.
Ich habe einen Brief ___ . | Tôi đã viết một lá thư. | geschrieben | geschreibt; schreiben | schreiben → geschrieben.
Gestern ___ ich sehr müde. | Hôm qua tôi rất mệt. | war | habe; bin | sein quá khứ thường dùng Präteritum: war.
Wir ___ letzte Woche keine Zeit. | Tuần trước chúng tôi không có thời gian. | hatten | haben gehabt; hatte | haben quá khứ: hatten.
Wir sind 2015 nach Prag ___ . | Năm 2015 chúng tôi chuyển đến Praha. | umgezogen | geumzogen; umziehen | umziehen → umgezogen, dùng sein.

# hard
Welcher Satz ist richtig? | Chọn câu đúng. | Ich bin gestern nach Linz gefahren. | Ich habe gestern nach Linz gefahren.; Ich bin gestern nach Linz fahren. | fahren → sein + gefahren.
Welcher Satz ist richtig? | Chọn câu đúng. | Wir haben am Abend Pho gekocht. | Wir haben gekocht am Abend Pho.; Wir sind am Abend Pho gekocht. | Partizip cuối câu; kochen → haben.
Welcher Satz ist richtig? | Chọn câu đúng. | Sie hat den Termin vergessen. | Sie hat den Termin gevergessen.; Sie ist den Termin vergessen. | ver- không có ge.
Welche Frage ist richtig? | Chọn câu hỏi đúng. | Was hast du am Wochenende gemacht? | Was du hast am Wochenende gemacht?; Was hast du gemacht am Wochenende machen? | W-Frage + haben + … + Partizip.
„Wann bist du nach Österreich gekommen?“ – | „Bạn sang Áo khi nào?“ | Vor acht Jahren. | Seit acht Jahren nach.; In acht Jahren. | vor + thời gian = cách đây.
Partizip II von „bringen“: | Partizip II của „bringen“: | gebracht | gebringt; gebrungen | bringen → gebracht.
Partizip II von „anrufen“: | Partizip II của „anrufen“: | angerufen | geanruft; angeruft | an-ge-rufen.
Welcher Satz ist richtig? | Chọn câu đúng. | Die Kinder sind im See geschwommen. | Die Kinder haben im See geschwimmt.; Die Kinder sind im See geschwimmt. | schwimmen → geschwommen.
„Wie war dein Wochenende?“ – | „Cuối tuần của bạn thế nào?“ | Es war super, danke. | Es ist super gewesen werden.; Ich gehe an den See. | war = Präteritum của sein.
Welcher Satz ist richtig? | Chọn câu đúng. | Bis 2014 habe ich in Hanoi gewohnt. | Bis 2014 bin ich in Hanoi gewohnt.; Bis 2014 habe ich in Hanoi wohnen. | wohnen → haben + gewohnt.

# listen
Am Wochenende sind wir mit den Kindern an den See gefahren. | Wohin sind sie gefahren? | Họ đã đi đâu? | an den See | in die Berge; nach Wien | an den See. | Cuối tuần chúng tôi đưa các con ra hồ.
Ich bin gestern nicht zur Arbeit gegangen, ich war krank. | Warum war die Person nicht bei der Arbeit? | Vì sao không đi làm? | krank | im Urlaub; müde | ich war krank. | Hôm qua tôi không đi làm, tôi bị ốm.
Ich bin 2016 nach Österreich gekommen. | Wann ist die Person gekommen? | Người này đến khi nào? | 2016 | 2006; 2015 | zweitausendsechzehn. | Tôi đến Áo năm 2016.
Wir haben Schnitzel gegessen und die Kinder Eis. | Was haben die Kinder gegessen? | Bọn trẻ ăn gì? | Eis | Schnitzel; Kuchen | die Kinder Eis. | Chúng tôi ăn Schnitzel còn bọn trẻ ăn kem.
Das Wetter war schrecklich, es hat den ganzen Tag geregnet. | Wie war das Wetter? | Thời tiết thế nào? | schlecht, es hat geregnet | sonnig; kalt, aber trocken | geregnet = mưa. | Thời tiết rất tệ, mưa cả ngày.
Sie hat ein Kleid gekauft, aber keine Schuhe. | Was hat sie gekauft? | Cô ấy mua gì? | ein Kleid | Schuhe; ein Kleid und Schuhe | keine Schuhe. | Cô ấy mua một chiếc váy nhưng không mua giày.

# table: Partizip II thường gặp
Infinitiv | Perfekt | Nghĩa
machen | hat gemacht | làm
essen | hat gegessen | ăn
trinken | hat getrunken | uống
sehen | hat gesehen | xem
fahren | ist gefahren | đi (xe)
gehen | ist gegangen | đi (bộ)
kommen | ist gekommen | đến
einkaufen | hat eingekauft | mua sắm
bezahlen | hat bezahlt | trả tiền

# dialog: Thứ Hai ở tiệm
Anna: Hallo Lan! Wie war dein Wochenende? | Chào Lan! Cuối tuần thế nào?
Lan: Sehr schön. Wir sind zum Lipno-Stausee gefahren. | Rất đẹp. Nhà em đi hồ Lipno.
Anna: Seid ihr geschwommen? | Có bơi không?
Lan: Nein, das Wasser war zu kalt! Wir haben ein Picknick gemacht. | Không, nước lạnh quá! Nhà em đi picnic.
Anna: Schön. Ich bin zu Hause geblieben und habe geputzt. | Hay đấy. Chị ở nhà dọn dẹp.

# read: Meine Geschichte
Ich bin 1988 in Hai Phong geboren. Ich habe in Hanoi Wirtschaft studiert. 2012 bin ich nach Prag gezogen und habe in einem Geschäft gearbeitet. Drei Jahre später habe ich meinen Mann kennengelernt. 2018 haben wir ein Nagelstudio in einer kleinen Stadt an der österreichischen Grenze eröffnet. Am Anfang war es schwer, aber jetzt haben wir viele Kunden.
# readvi
Tôi sinh năm 1988 ở Hải Phòng. Tôi học kinh tế ở Hà Nội. Năm 2012 tôi chuyển sang Praha và làm ở một cửa hàng. Ba năm sau tôi quen chồng tôi. Năm 2018 chúng tôi mở tiệm nail ở một thị trấn nhỏ gần biên giới Áo. Lúc đầu rất khó, nhưng giờ chúng tôi có nhiều khách.
# rq
Wo hat sie studiert? | Cô ấy học ở đâu? | in Hanoi | in Hai Phong; in Prag | „in Hanoi Wirtschaft studiert“.
Wann hat sie ihren Mann kennengelernt? | Cô ấy quen chồng khi nào? | 2015 | 2012; 2018 | 2012 + 3 = 2015.
Was haben sie eröffnet? | Họ mở gì? | ein Nagelstudio | ein Geschäft; ein Restaurant | „ein Nagelstudio … eröffnet“.
War es am Anfang leicht? | Lúc đầu có dễ không? | Nein, es war schwer. | Ja, sehr leicht.; Das steht nicht im Text. | „Am Anfang war es schwer“.
`)

const dativ = adultLesson({
  id: 'dea2-dativ', cefr: 'A2', lang: 'de', icon: '🎁', title: { cs: 'Der Dativ – mit wem? wem?', vi: 'Cách 3 (Dativ) – cho ai, với ai, ở đâu' },
  theory: [
    { cs: 'der → dem · die → der · das → dem · die (Pl.) → den + -n', vi: 'Dativ = tân ngữ gián tiếp (cho ai), sau một số giới từ. Mạo từ: dem / der / dem / den (số nhiều thêm -n: den Kindern).' },
    { cs: 'mit · nach · bei · von · zu · aus · seit · ab', vi: 'Các giới từ LUÔN đi với Dativ. Mẹo nhớ: „mit-nach-bei-von-zu-aus-seit“.' },
    { cs: 'Ich gebe dem Kunden einen Kaffee.', vi: 'Động từ 2 tân ngữ: geben, schenken, zeigen – người nhận ở Dativ, vật ở Akkusativ.' },
    { cs: 'mir · dir · ihm · ihr · uns · euch · Ihnen', vi: 'Đại từ Dativ. Hay dùng: Wie geht es Ihnen? Das gefällt mir. Kann ich Ihnen helfen?' },
    { cs: 'zum Arzt (= zu dem) · zur Schule (= zu der) · beim Friseur (= bei dem)', vi: 'Rút gọn: zu + dem = zum, zu + der = zur, bei + dem = beim, von + dem = vom.' },
  ],
  phrases: [
    { cs: 'Kann ich Ihnen helfen?', vi: 'Tôi giúp gì được anh/chị?' },
    { cs: 'Die Frisur gefällt mir sehr gut.', vi: 'Tôi rất thích kiểu tóc này.' },
    { cs: 'Ich fahre mit dem Bus zur Arbeit.', vi: 'Tôi đi xe buýt đi làm.' },
    { cs: 'Ich wohne seit drei Jahren in Österreich.', vi: 'Tôi sống ở Áo được ba năm.' },
  ],
  remember: { cs: 'mit dem Auto · mit der Bahn · mit dem Kind · mit den Kindern', vi: 'Giới từ Dativ: mit, nach, bei, von, zu, aus, seit.' },
  tip: 'Học thuộc cụm hay dùng thay vì quy tắc: zum Arzt, zur Arbeit, beim Friseur, mit dem Bus, nach Hause.',
  mistakes: ['„mit der Bus“ → đúng: „mit dem Bus“.', '„Das gefällt ich“ → đúng: „Das gefällt mir“.', '„Ich helfe dich“ → đúng: „Ich helfe dir“.'],
}, `
# words
mit | với / bằng | | luôn + Dativ · mit dem Auto, mit der Kundin
bei | ở chỗ / tại | | luôn + Dativ · bei dem = beim (beim Arzt)
von | từ / của | | luôn + Dativ · von dem = vom
zu | đến (chỗ ai, nơi nào) | | luôn + Dativ · zu dem = zum, zu der = zur
seit | từ (đến nay) | | luôn + Dativ · seit einem Jahr
nach Hause | về nhà | 🏠
zu Hause | ở nhà
geben | đưa / cho | | er gibt · hat gegeben · jemandem (Dativ) etwas (Akk) geben
schenken | tặng | 🎁 | er schenkt · hat geschenkt · jemandem etwas schenken
zeigen | chỉ / cho xem | | er zeigt · hat gezeigt · jemandem etwas zeigen
helfen | giúp đỡ | | er hilft · hat geholfen · + Dativ: Ich helfe dir.
gefallen | làm (ai) thích | | es gefällt · hat gefallen · + Dativ: Das gefällt mir.
gehören | thuộc về | | es gehört · hat gehört · + Dativ: Das gehört mir.
danken | cảm ơn (ai) | | er dankt · hat gedankt · + Dativ: Ich danke Ihnen.
antworten | trả lời (ai) | | er antwortet · hat geantwortet · + Dativ: Er antwortet mir.
das Geschenk | món quà | | die Geschenke
der Nachbar | hàng xóm | | die Nachbarn · den/dem Nachbarn (thêm -n cả ở số ít)
der Kunde | khách hàng (nam) | | die Kunden · den/dem Kunden (thêm -n cả ở số ít)
die Kundin | khách hàng (nữ) | | die Kundinnen
der Friseur | thợ cắt tóc / tiệm tóc | 💇 | die Friseure · nữ: die Friseurin · cũng viết: Frisör

# easy
Ich fahre mit ___ Bus. | Tôi đi xe buýt. | dem | der; den | der Bus → mit dem.
Ich fahre mit ___ Straßenbahn. | Tôi đi tàu điện. | der | die; dem | die → der (Dativ).
Ich gehe ___ Arzt. | Tôi đi khám bác sĩ. | zum | zur; zu die | zu + dem = zum.
Die Kinder gehen ___ Schule. | Bọn trẻ đi học. | zur | zum; zu das | zu + der = zur.
Ich gehe ___ Hause. | Tôi về nhà. | nach | zu; bei | nach Hause = về nhà.
Ich bin ___ Hause. | Tôi ở nhà. | zu | nach; bei | zu Hause = ở nhà.
Das Kleid gefällt ___ . | Tôi thích chiếc váy. | mir | mich; ich | gefallen + Dativ.
Kann ich ___ helfen? (ông/bà) | Tôi giúp ông/bà được không? | Ihnen | Sie; Ihr | helfen + Dativ.
Ich wohne ___ zwei Jahren hier. | Tôi sống ở đây hai năm rồi. | seit | vor; für | seit = từ … đến nay.
Lan ist ___ Friseur. | Lan đang ở tiệm tóc. | beim | zum; mit dem | bei + dem = beim.

# medium
Ich gebe ___ Kundin einen Tee. | Tôi đưa khách nữ một tách trà. | der | die; dem | die Kundin → der.
Ich zeige ___ Kunden die Farben. | Tôi cho khách nam xem các màu. | dem | den; der | der Kunde → dem Kunden.
Wir spielen mit ___ Kindern. | Chúng tôi chơi với bọn trẻ. | den | die; dem | Plural → den + -n.
Das Auto gehört ___ . (anh ấy) | Chiếc xe là của anh ấy. | ihm | ihn; er | er → ihm.
Ich danke ___ ! (bạn) | Cảm ơn bạn! | dir | dich; du | danken + Dativ.
Sie kommt ___ Vietnam. | Cô ấy đến từ Việt Nam. | aus | von; nach | aus + nước.
Ich komme gerade ___ Arzt. | Tôi vừa đi khám về. | vom | von der; aus dem | von + dem = vom.
Wie geht es ___ ? (cô ấy) | Cô ấy khỏe không? | ihr | sie; ihm | sie → ihr (Dativ).
Ich schenke ___ Mutter Blumen. | Tôi tặng mẹ hoa. | meiner | meine; meinem | die Mutter → meiner.
Bitte antworten Sie ___ bis Freitag. (chúng tôi) | Vui lòng trả lời chúng tôi trước thứ Sáu. | uns | wir; unser | antworten + Dativ.

# hard
Welcher Satz ist richtig? | Chọn câu đúng. | Ich fahre mit dem Auto zur Arbeit. | Ich fahre mit das Auto zur Arbeit.; Ich fahre mit den Auto zum Arbeit. | das → dem; die Arbeit → zur.
Welcher Satz ist richtig? | Chọn câu đúng. | Die Farbe gefällt der Kundin nicht. | Die Farbe gefällt die Kundin nicht.; Die Farbe gefällt den Kundin nicht. | gefallen + Dativ: der Kundin.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich helfe meinem Sohn bei den Hausaufgaben. | Ich helfe meinen Sohn bei die Hausaufgaben.; Ich helfe mein Sohn bei den Hausaufgaben. | helfen + Dativ; bei + Dativ.
Welcher Satz ist richtig? | Chọn câu đúng. | Seit einem Jahr lerne ich Deutsch. | Seit ein Jahr lerne ich Deutsch.; Seit einem Jahr ich lerne Deutsch. | seit + Dativ; động từ vị trí 2.
„Wem gehört die Tasche?“ – | „Cái túi này của ai?“ | Sie gehört mir. | Sie gehört mich.; Sie gehört ich. | gehören + Dativ.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich gebe dir das Geld morgen. | Ich gebe dich das Geld morgen.; Ich gebe du das Geld morgen. | Người nhận → Dativ dir.
Welcher Satz ist richtig? | Chọn câu đúng. | Nach der Arbeit gehe ich einkaufen. | Nach die Arbeit gehe ich einkaufen.; Nach der Arbeit ich gehe einkaufen. | nach + Dativ; vị trí 2.
Welcher Satz ist richtig? | Chọn câu đúng. | Wir fahren zu unseren Freunden. | Wir fahren zu unsere Freunde.; Wir fahren zu unseren Freunde. | Plural Dativ: -en + -n.
„Wie gefällt Ihnen die Frisur?“ bedeutet: | Câu này hỏi: | Ob die Kundin die Frisur mag. | Wo die Kundin wohnt.; Wie viel die Frisur kostet. | gefallen = thích.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich war gestern bei meiner Freundin. | Ich war gestern bei meine Freundin.; Ich war gestern zu meiner Freundin. | bei + Dativ = ở nhà ai.

# listen
Ich fahre jeden Tag mit dem Fahrrad zur Arbeit. | Wie fährt die Person zur Arbeit? | Đi làm bằng gì? | mit dem Fahrrad | mit dem Bus; mit dem Auto | Fahrrad = xe đạp. | Hằng ngày tôi đi xe đạp đi làm.
Die neue Farbe gefällt mir sehr gut, danke! | Mag die Kundin die Farbe? | Khách có thích màu không? | ja, sehr | nein; ein bisschen | gefällt mir sehr gut. | Tôi rất thích màu mới, cảm ơn!
Ich wohne seit sechs Jahren in Freistadt. | Wie lange wohnt die Person in Freistadt? | Sống ở Freistadt bao lâu? | sechs Jahre | sechzehn Jahre; seit sechs Uhr | seit sechs Jahren. | Tôi sống ở Freistadt sáu năm rồi.
Morgen muss ich mit meinem Sohn zum Zahnarzt. | Wohin geht die Person morgen? | Mai người này đi đâu? | zum Zahnarzt | zur Schule; zum Friseur | zum Zahnarzt = nha sĩ. | Mai tôi phải đưa con trai đi nha sĩ.
Ich habe meiner Mutter ein Handy geschenkt. | Wer hat ein Handy bekommen? | Ai được tặng điện thoại? | die Mutter | der Sohn; die Schwester | meiner Mutter. | Tôi tặng mẹ một chiếc điện thoại.
Kann ich Ihnen einen Kaffee bringen? | Was bietet die Person an? | Người này mời gì? | einen Kaffee | einen Tee; Wasser | einen Kaffee. | Tôi mang cho ông/bà ly cà phê nhé?

# table: Mạo từ ở Dativ
Giống | Nominativ | Dativ | Ví dụ
der | der / ein | dem / einem | mit dem Bus
die | die / eine | der / einer | mit der Bahn
das | das / ein | dem / einem | mit dem Auto
Plural | die | den (+n) | mit den Kindern

# dialog: Ở tiệm làm tóc
Lan: Grüß Gott, Frau Wagner! Wie geht es Ihnen? | Chào bà Wagner! Bà khỏe không?
Kundin: Danke, gut. Und Ihnen? | Cảm ơn, khỏe. Còn cô?
Lan: Auch gut. Darf ich Ihnen die neuen Farben zeigen? | Tôi cũng khỏe. Tôi cho bà xem các màu mới nhé?
Kundin: Gern. Die rote Farbe gefällt mir. | Được. Tôi thích màu đỏ.
Lan: Sie steht Ihnen bestimmt sehr gut. | Chắc chắn màu này rất hợp với bà.

# read: Neu in der Stadt
Familie Tran wohnt seit einem Monat in Rohrbach. Herr Tran fährt jeden Morgen mit dem Auto nach Linz zur Arbeit. Frau Tran bringt die Kinder mit dem Bus zur Schule. Die Nachbarn helfen ihnen sehr: Sie haben der Familie die Stadt gezeigt und den Kindern alte Fahrräder geschenkt.
# readvi
Gia đình Trần sống ở Rohrbach được một tháng. Anh Trần sáng nào cũng lái xe đi làm ở Linz. Chị Trần đưa con đi học bằng xe buýt. Hàng xóm giúp họ rất nhiều: họ dẫn gia đình đi xem thị trấn và tặng bọn trẻ những chiếc xe đạp cũ.
# rq
Seit wann wohnt die Familie in Rohrbach? | Gia đình sống ở Rohrbach từ bao giờ? | seit einem Monat | seit einem Jahr; seit einer Woche | „seit einem Monat“.
Wie fährt Herr Tran zur Arbeit? | Anh Trần đi làm bằng gì? | mit dem Auto | mit dem Bus; mit dem Zug | „mit dem Auto nach Linz“.
Wer hilft der Familie? | Ai giúp gia đình? | die Nachbarn | die Lehrer; die Kollegen | „Die Nachbarn helfen ihnen“.
Was haben die Kinder bekommen? | Bọn trẻ được tặng gì? | alte Fahrräder | neue Schulsachen; ein Auto | „alte Fahrräder geschenkt“.
`)

const termine = adultLesson({
  id: 'dea2-termine', cefr: 'A2', lang: 'de', icon: '📅', title: { cs: 'Termine – trennbare Verben, Modalverben', vi: 'Hẹn giờ – động từ tách, động từ khuyết thiếu' },
  theory: [
    { cs: 'Ich rufe Sie morgen an. · Wann fängt der Kurs an?', vi: 'Động từ tách (anrufen, anfangen, abholen, absagen, mitbringen): tiền tố về cuối câu.' },
    { cs: 'können · müssen · wollen · dürfen · sollen · möchten', vi: 'Động từ khuyết thiếu ở vị trí 2, động từ chính (nguyên mẫu) ở CUỐI: Ich kann morgen nicht kommen.' },
    { cs: 'ich kann · du kannst · er kann · wir können', vi: 'ich và er/sie giống nhau, không có đuôi: ich muss, er muss; ich will, er will.' },
    { cs: 'Ich muss den Termin absagen / verschieben.', vi: 'absagen = hủy hẹn; verschieben = dời lịch; vereinbaren = hẹn, thỏa thuận.' },
    { cs: 'Hätten Sie am Montag Zeit? · Passt Ihnen 10 Uhr?', vi: 'Hỏi giờ lịch sự: Passt Ihnen …? (… có tiện cho anh/chị không?)' },
  ],
  phrases: [
    { cs: 'Ich möchte einen Termin vereinbaren.', vi: 'Tôi muốn đặt một lịch hẹn.' },
    { cs: 'Leider muss ich meinen Termin absagen.', vi: 'Tiếc là tôi phải hủy lịch hẹn.' },
    { cs: 'Können wir den Termin auf Donnerstag verschieben?', vi: 'Chúng ta dời lịch sang thứ Năm được không?' },
    { cs: 'Passt Ihnen Freitag um 10 Uhr?', vi: 'Thứ Sáu lúc 10 giờ có tiện không ạ?' },
    { cs: 'Ich rufe Sie morgen zurück.', vi: 'Mai tôi gọi lại cho anh/chị.' },
  ],
  remember: { cs: 'Modalverb (Position 2) … Infinitiv (Ende)', vi: 'Ich muss morgen früh aufstehen.' },
  tip: 'Học thuộc 5 câu gọi điện đặt / hủy / dời lịch – khách Áo gọi đến tiệm hằng ngày.',
  mistakes: ['„Ich anrufe dich“ → đúng: „Ich rufe dich an“.', '„Ich kann nicht kommen morgen“ → đúng: „Ich kann morgen nicht kommen“.', '„er kannt“ → đúng: „er kann“.'],
}, `
# words
der Termin | lịch hẹn | | die Termine
vereinbaren | hẹn / thỏa thuận | | er vereinbart · hat vereinbart · einen Termin vereinbaren = đặt lịch hẹn
absagen | hủy (hẹn) | | er sagt ab · hat abgesagt · động từ tách
verschieben | dời lịch | | er verschiebt · hat verschoben · auf + ngày mới: auf Montag verschieben
anrufen | gọi điện | 📞 | er ruft an · hat angerufen · động từ tách
zurückrufen | gọi lại | | er ruft zurück · hat zurückgerufen · động từ tách
abholen | đón | 🚗 | er holt ab · hat abgeholt · động từ tách
mitbringen | mang theo | | er bringt mit · hat mitgebracht · động từ tách
können | có thể | | er kann · hat gekonnt · quá khứ hay dùng: konnte
müssen | phải | | er muss · hat gemusst · quá khứ hay dùng: musste
wollen | muốn | | er will · hat gewollt · quá khứ hay dùng: wollte
dürfen | được phép | | er darf · hat gedurft · quá khứ hay dùng: durfte
sollen | nên / được bảo phải | | er soll · hat gesollt · quá khứ hay dùng: sollte
pünktlich | đúng giờ | ⏱️
die Verspätung | sự đến muộn | | die Verspätungen
frei | trống / rảnh
besetzt | bận / có người
der Kalender | lịch | 📆 | die Kalender
die Nachricht | tin nhắn | 💬 | die Nachrichten
passen | phù hợp / tiện | | er passt · hat gepasst · es passt mir = tiện cho tôi

# easy
Ich ___ Sie morgen an. | Mai tôi gọi cho ông/bà. | rufe | rufen; anrufe | anrufen → rufe … an.
Ich ___ morgen nicht kommen. | Mai tôi không đến được. | kann | kannst; können | ich → kann.
Du ___ pünktlich sein. | Bạn phải đúng giờ. | musst | muss; müssen | du → musst.
Hier ___ man nicht rauchen. | Ở đây không được hút thuốc. | darf | darfst; dürfen | man → darf.
Wir ___ einen Termin vereinbaren. | Chúng tôi muốn đặt lịch. | möchten | möchte; möchtest | wir → möchten.
Ich hole die Kinder ___ . | Tôi đón các con. | ab | an; mit | abholen → hole … ab.
Ich muss den Termin ___ . | Tôi phải hủy lịch. | absagen | abgesagt; sage ab | Modalverb + nguyên mẫu cuối.
Der Termin ist am Montag um 9 ___ . | Lịch hẹn thứ Hai lúc 9 giờ. | Uhr | Stunde; Zeit | um 9 Uhr.
Ist dieser Platz ___ ? | Chỗ này còn trống không? | frei | besetzt Platz; voll | frei = trống.
Bitte bringen Sie Ihre Karte ___ . | Vui lòng mang theo thẻ. | mit | an; ab | mitbringen.

# medium
Wann ___ der Kurs an? | Khóa học bắt đầu khi nào? | fängt | anfängt; fangt | anfangen → fängt … an.
Er ___ heute länger arbeiten. | Hôm nay anh ấy phải làm lâu hơn. | muss | musst; müssen | er → muss.
___ ich hier parken? | Tôi đỗ xe ở đây được không? | Darf | Muss; Soll | Darf ich …? = xin phép.
Können wir den Termin ___ Donnerstag verschieben? | Dời lịch sang thứ Năm được không? | auf | an; zu | verschieben auf + ngày.
Der Arzt sagt, ich ___ mehr Wasser trinken. | Bác sĩ bảo tôi nên uống nhiều nước hơn. | soll | darf; will | sollen = được khuyên/bảo phải.
Mein Sohn ___ Friseur werden. | Con trai tôi muốn làm thợ tóc. | will | wollt; willst | er → will.
___ Ihnen 15 Uhr? | 15 giờ có tiện không ạ? | Passt | Geht es; Kann | Passt Ihnen …?
Tut mir leid, die Leitung ist ___ . | Xin lỗi, máy bận. | besetzt | frei; kaputt frei | besetzt = bận.
Ich rufe Sie gleich ___ . | Tôi gọi lại ngay. | zurück | an zurück; wieder | zurückrufen.
Entschuldigung für die ___ ! | Xin lỗi vì đến muộn! | Verspätung | Termin; Nachricht | die Verspätung.

# hard
Welcher Satz ist richtig? | Chọn câu đúng. | Ich kann am Montag leider nicht kommen. | Ich kann leider nicht kommen am Montag.; Ich kann am Montag leider nicht komme. | Nguyên mẫu cuối câu.
Welcher Satz ist richtig? | Chọn câu đúng. | Morgen holt mein Mann die Kinder ab. | Morgen mein Mann holt die Kinder ab.; Morgen abholt mein Mann die Kinder. | vị trí 2 + tiền tố cuối.
Welcher Satz ist richtig? | Chọn câu đúng. | Sie müssen den Termin 24 Stunden vorher absagen. | Sie müssen absagen den Termin 24 Stunden vorher.; Sie muss den Termin 24 Stunden vorher absagen. | Sie (lịch sự) → müssen; nguyên mẫu cuối.
Welche Frage ist höflich? | Câu nào lịch sự? | Könnten Sie mich bitte zurückrufen? | Ruf zurück!; Sie rufen zurück jetzt. | Könnten Sie … bitte?
„Sie dürfen hier nicht parken“ bedeutet: | Câu này nghĩa là: | Parken ist verboten. | Parken ist nicht nötig.; Sie müssen parken. | nicht dürfen = cấm.
„Sie müssen nicht kommen“ bedeutet: | Câu này nghĩa là: | Kommen ist nicht nötig. | Kommen ist verboten.; Sie sollen sofort kommen. | nicht müssen = không cần.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich habe den Termin abgesagt. | Ich habe den Termin abgesagen.; Ich habe den Termin geabsagt. | ab-ge-sagt.
Ein Kunde ruft an, aber Sie haben keine Zeit. Sie sagen: | Khách gọi mà bạn đang bận. Bạn nói: | Kann ich Sie in zehn Minuten zurückrufen? | Keine Zeit, tschüs!; Rufen Sie nie wieder an. | Lịch sự hẹn gọi lại.
Welcher Satz ist richtig? | Chọn câu đúng. | Wir wollen im Sommer nach Vietnam fliegen. | Wir wollen fliegen im Sommer nach Vietnam.; Wir wollt im Sommer nach Vietnam fliegen. | wir wollen; nguyên mẫu cuối.
Welcher Satz ist richtig? | Chọn câu đúng. | Darf ich Ihnen eine Nachricht schreiben? | Darf ich Sie eine Nachricht schreiben?; Darf ich Ihnen eine Nachricht schreibe? | schreiben + Dativ Ihnen.

# listen
Leider muss ich meinen Termin am Freitag absagen. | Was möchte die Kundin? | Khách muốn gì? | den Termin absagen | einen neuen Termin; den Termin verschieben | absagen = hủy. | Tiếc là tôi phải hủy lịch hẹn thứ Sáu.
Können wir den Termin auf Mittwoch verschieben? | Auf welchen Tag? | Dời sang ngày nào? | Mittwoch | Montag; Donnerstag | auf Mittwoch. | Chúng ta dời lịch sang thứ Tư được không?
Passt Ihnen Dienstag um halb elf? | Wann ist der Termin? | Lịch hẹn khi nào? | Dienstag 10:30 | Dienstag 11:30; Donnerstag 10:30 | halb elf = 10:30. | Thứ Ba lúc 10 giờ 30 có tiện không ạ?
Mein Mann holt die Kinder um vier ab. | Wer holt die Kinder ab? | Ai đón con? | der Mann | die Oma; die Frau | Mein Mann holt … ab. | Chồng tôi đón các con lúc bốn giờ.
Sie dürfen hier leider nicht parken. | Was ist das Problem? | Có vấn đề gì? | Parken ist hier verboten | der Parkplatz kostet viel; der Parkplatz ist voll | nicht dürfen = cấm. | Tiếc là ông/bà không được đỗ xe ở đây.
Ich rufe Sie in einer Stunde zurück. | Wann ruft die Person zurück? | Khi nào gọi lại? | in einer Stunde | morgen; in zehn Minuten | in einer Stunde. | Một tiếng nữa tôi gọi lại.

# table: Động từ khuyết thiếu
Ngôi | können | müssen | dürfen | wollen
ich | kann | muss | darf | will
du | kannst | musst | darfst | willst
er / sie | kann | muss | darf | will
wir / Sie | können | müssen | dürfen | wollen

# dialog: Khách gọi dời lịch
Kundin: Grüß Gott, hier Huber. Ich habe morgen um zehn einen Termin. | Xin chào, tôi là Huber. Mai 10 giờ tôi có hẹn.
Lan: Ja, Frau Huber. Was kann ich für Sie tun? | Vâng, bà Huber. Tôi giúp gì được ạ?
Kundin: Ich kann leider nicht kommen. Können wir den Termin verschieben? | Tiếc là tôi không đến được. Dời lịch được không?
Lan: Natürlich. Passt Ihnen Donnerstag um 14 Uhr? | Dạ được. Thứ Năm 14 giờ có tiện không ạ?
Kundin: Ja, das passt. Vielen Dank! | Được, tiện. Cảm ơn nhiều!
Lan: Gern. Bis Donnerstag! | Không có gì. Hẹn thứ Năm!

# read: Hinweis im Salon
Liebe Kundinnen und Kunden! Bitte kommen Sie pünktlich zu Ihrem Termin. Wenn Sie nicht kommen können, sagen Sie bitte mindestens 24 Stunden vorher ab. Sie können uns anrufen oder eine Nachricht schicken. Bei Verspätung von mehr als 15 Minuten müssen wir den Termin leider verschieben. Danke für Ihr Verständnis!
# readvi
Kính gửi quý khách! Vui lòng đến đúng giờ hẹn. Nếu không đến được, vui lòng hủy trước ít nhất 24 giờ. Quý khách có thể gọi điện hoặc nhắn tin. Nếu muộn quá 15 phút, chúng tôi rất tiếc phải dời lịch. Cảm ơn quý khách đã thông cảm!
# rq
Wann soll man absagen? | Phải hủy trước bao lâu? | mindestens 24 Stunden vorher | eine Stunde vorher; am selben Tag | „mindestens 24 Stunden vorher“.
Wie kann man absagen? | Hủy bằng cách nào? | anrufen oder eine Nachricht schicken | nur per Brief; nur persönlich | „anrufen oder eine Nachricht schicken“.
Was passiert bei 20 Minuten Verspätung? | Muộn 20 phút thì sao? | Der Termin wird verschoben. | Man zahlt das Doppelte.; Nichts. | „mehr als 15 Minuten … verschieben“.
Für wen ist der Text? | Thông báo dành cho ai? | für die Kunden | für die Mitarbeiter; für die Chefin | „Liebe Kundinnen und Kunden“.
`)

const arzt = adultLesson({
  id: 'dea2-arzt', cefr: 'A2', lang: 'de', icon: '🩺', title: { cs: 'Beim Arzt – Körper, Beschwerden, Ratschläge', vi: 'Đi khám bệnh – cơ thể, triệu chứng, lời khuyên' },
  theory: [
    { cs: 'Ich habe Kopfschmerzen / Fieber / Husten.', vi: 'Kể bệnh: Ich habe + triệu chứng. Đau ở đâu: Mein Rücken tut weh. / Mir tut der Bauch weh.' },
    { cs: 'Mir ist schlecht. · Mir ist schwindlig.', vi: 'Cảm giác cơ thể dùng Dativ: Mir ist kalt (tôi lạnh), mir ist schlecht (buồn nôn).' },
    { cs: 'Sie sollten viel trinken. · Sie sollten im Bett bleiben.', vi: 'Lời khuyên lịch sự: Sie sollten + nguyên mẫu (cuối câu).' },
    { cs: 'Nehmen Sie die Tabletten dreimal täglich.', vi: 'Mệnh lệnh lịch sự: động từ + Sie: Nehmen Sie …, Bleiben Sie …' },
    { cs: 'die e-card (Österreich) · die Versichertenkarte · das Rezept', vi: 'Ở Áo thẻ bảo hiểm gọi là „e-card“. Rezept = đơn thuốc. Krankmeldung / Krankenstand (Áo) = giấy nghỉ ốm.' },
  ],
  phrases: [
    { cs: 'Ich möchte einen Termin beim Arzt.', vi: 'Tôi muốn đặt lịch khám bác sĩ.' },
    { cs: 'Ich habe seit Montag Halsschmerzen.', vi: 'Tôi đau họng từ thứ Hai.' },
    { cs: 'Brauche ich ein Rezept?', vi: 'Tôi có cần đơn thuốc không?' },
    { cs: 'Ich bin allergisch gegen Penicillin.', vi: 'Tôi dị ứng penicillin.' },
    { cs: 'Ich brauche eine Krankmeldung für die Arbeit.', vi: 'Tôi cần giấy nghỉ ốm cho chỗ làm.' },
  ],
  remember: { cs: 'Ich habe …schmerzen · Mein … tut weh · Mir ist …', vi: 'Sie sollten … + nguyên mẫu cuối câu.' },
  tip: 'Ghi sẵn bằng tiếng Đức: thuốc đang uống, dị ứng, bệnh mãn tính – đưa cho bác sĩ đọc.',
  mistakes: ['„Ich bin Kopfschmerzen“ → đúng: „Ich habe Kopfschmerzen“.', '„Ich bin schlecht“ (= tôi là người xấu!) → đúng: „Mir ist schlecht“.', '„Mein Rücken tut wehen“ → đúng: „tut weh“.'],
}, `
# words
der Arzt | bác sĩ (nam) | 👨‍⚕️ | die Ärzte
die Ärztin | bác sĩ (nữ) | 👩‍⚕️ | die Ärztinnen
der Kopf | đầu | | die Köpfe
der Hals | cổ họng / cổ | | die Hälse
der Bauch | bụng | | die Bäuche
der Rücken | lưng | | die Rücken
das Fieber | sốt | 🌡️ | không có số nhiều
der Husten | ho | | không có số nhiều
der Schnupfen | sổ mũi | 🤧 | thường không dùng số nhiều
die Schmerzen | cơn đau | | số nhiều của der Schmerz
die Tablette | viên thuốc | 💊 | die Tabletten
das Rezept | đơn thuốc | 📄 | die Rezepte
die Apotheke (Arzt) | hiệu thuốc (khi đi khám) | | die Apotheken
krank | ốm | | kränker · am kränksten
gesund | khỏe mạnh | 💪 | gesünder · am gesündesten
das Krankenhaus | bệnh viện | 🏥 | die Krankenhäuser · 🇦🇹 das Spital, die Spitäler
der Notruf | gọi cấp cứu | 🚑 | die Notrufe · 🇦🇹 144 (Rettung), 112 (cả châu Âu)
die e-card | thẻ bảo hiểm (Áo) | 💳 | die e-cards · 🇩🇪 die Gesundheitskarte
die Krankmeldung | giấy nghỉ ốm | | die Krankmeldungen
die Praxis | phòng khám | | die Praxen · 🇦🇹 die Ordination, die Ordinationen

# easy
Ich habe ___ . Mein Kopf tut weh. | Tôi đau đầu. | Kopfschmerzen | Bauchschmerzen; Husten | Kopf + Schmerzen.
Ich habe 39 Grad. Ich habe ___ . | Tôi 39 độ. Tôi sốt. | Fieber | Husten; Schnupfen | das Fieber.
Mein Rücken tut ___ . | Lưng tôi đau. | weh | wehen; Schmerzen | tut weh.
Ich bin ___ . Ich kann nicht arbeiten. | Tôi ốm, không đi làm được. | krank | gesund; müde gesund | krank = ốm.
Für das Medikament brauche ich ein ___ . | Tôi cần đơn để mua thuốc. | Rezept | Fieber; Termin | das Rezept.
Sie ___ viel Wasser trinken. | Bạn nên uống nhiều nước. | sollten | sollen Sie; solltet | Sie sollten.
___ Sie die Tabletten nach dem Essen! | Uống thuốc sau bữa ăn! | Nehmen | Nimm; Nehmt | Mệnh lệnh lịch sự.
Im Notfall rufen Sie den ___ ! | Khi khẩn cấp gọi cấp cứu! | Notruf | Arzt Notfall; Termin | der Notruf (144 ở Áo, 112 châu Âu).
In Österreich zeigt man beim Arzt die ___ . | Ở Áo đi khám xuất trình … | e-card | Rezept; Tablette | e-card = thẻ bảo hiểm Áo.
Ich bin allergisch ___ Nüsse. | Tôi dị ứng các loại hạt. | gegen | für; mit | allergisch gegen.

# medium
Mir ist ___ . Ich muss mich übergeben. | Tôi buồn nôn. | schlecht | schlechte; krank mir | Mir ist schlecht.
Mir ___ der Bauch weh. | Tôi đau bụng. | tut | ist; hat | Mir tut … weh.
Ich habe ___ drei Tagen Husten. | Tôi ho ba ngày nay. | seit | vor; für | seit + Dativ.
Bleiben Sie zwei Tage im ___ ! | Nằm nghỉ hai ngày! | Bett | Haus Bett; Schlaf | im Bett bleiben.
Nehmen Sie die Tabletten dreimal ___ . | Uống ba lần mỗi ngày. | täglich | Tag; tags | dreimal täglich.
Sie sollten nicht so viel ___ . (hút thuốc) | Bạn không nên hút thuốc nhiều. | rauchen | raucht; geraucht | sollten + nguyên mẫu.
Ich brauche eine ___ für meinen Chef. | Tôi cần giấy nghỉ ốm cho sếp. | Krankmeldung | Rezept; e-card | die Krankmeldung.
Was fehlt ___ ? (ông/bà) | Ông/bà bị sao? | Ihnen | Sie; Ihr | Was fehlt Ihnen? = bị sao.
Die ___ ist heute geschlossen. | Phòng khám hôm nay đóng cửa. | Praxis | Arzt; Krankenhaus Praxis | die Praxis.
Mein Hals tut weh. Ich habe ___ . | Tôi đau họng. | Halsschmerzen | Halsweh tut; Rückenschmerzen | Hals + Schmerzen.

# hard
Welcher Satz ist richtig? | Chọn câu đúng. | Sie sollten zum Arzt gehen. | Sie sollten gehen zum Arzt.; Sie sollen zum Arzt gegangen. | sollten + nguyên mẫu cuối.
„Mir ist schwindlig“ bedeutet: | Câu này nghĩa là: | Ich fühle mich, als ob sich alles dreht. | Ich habe Hunger.; Ich bin sehr glücklich. | schwindlig = chóng mặt.
Welcher Satz ist richtig? | Chọn câu đúng. | Seit gestern habe ich Fieber. | Seit gestern ich habe Fieber.; Seit gestern bin ich Fieber. | vị trí 2; haben Fieber.
Welcher Satz ist richtig? | Chọn câu đúng. | Mir tun die Füße weh. | Mir tut die Füße weh.; Ich tue die Füße weh. | Füße số nhiều → tun.
Die Ärztin fragt: „Seit wann haben Sie das?“ – | Bác sĩ hỏi bị từ khi nào: | Seit einer Woche. | Vor einer Woche Schmerzen.; In einer Woche. | seit + Dativ.
Welcher Satz ist richtig? | Chọn câu đúng. | Darf ich mit diesen Tabletten Auto fahren? | Darf ich mit diese Tabletten Auto fahren?; Darf ich Auto fahren mit diesen Tabletten nehmen? | mit + Dativ Plural: diesen.
„Sie müssen nüchtern kommen“ bedeutet: | Câu này nghĩa là: | Sie dürfen vorher nichts essen. | Sie müssen schnell kommen.; Sie müssen vorher viel essen. | nüchtern = nhịn ăn.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich habe mir den Arm gebrochen. | Ich habe mich den Arm gebrochen.; Ich bin mir den Arm gebrochen. | sich (Dativ) + bộ phận.
Welche Aussage ist ein Ratschlag? | Câu nào là lời khuyên? | Sie sollten mehr schlafen. | Sie dürfen hier nicht rauchen.; Sie müssen 20 Euro zahlen. | sollten = khuyên.
Welcher Satz ist richtig? | Chọn câu đúng. | Wie oft muss ich die Tropfen nehmen? | Wie oft muss ich nehmen die Tropfen?; Wie oft ich muss die Tropfen nehmen? | W-Frage + Modalverb + … + nguyên mẫu.

# listen
Ich habe seit Sonntag Halsschmerzen und Fieber. | Seit wann ist die Person krank? | Ốm từ khi nào? | seit Sonntag | seit Montag; seit einer Woche | seit Sonntag. | Tôi đau họng và sốt từ Chủ nhật.
Nehmen Sie eine Tablette dreimal täglich nach dem Essen. | Wie oft nimmt man die Tablette? | Uống mấy lần? | dreimal täglich | zweimal täglich; einmal täglich | dreimal täglich. | Uống một viên, ba lần mỗi ngày sau bữa ăn.
Sie müssen nicht wiederkommen, wenn es besser wird. | Muss der Patient wiederkommen? | Có phải quay lại không? | nur wenn es nicht besser wird | ja, morgen; ja, in einer Woche | müssen nicht = không cần. | Không cần quay lại nếu thấy đỡ.
Mit diesen Tabletten dürfen Sie nicht Auto fahren. | Was darf man nicht? | Không được làm gì? | Auto fahren | essen; schlafen | nicht Auto fahren. | Uống thuốc này không được lái xe.
Mir tut der Rücken weh, weil ich den ganzen Tag stehe. | Warum tut der Rücken weh? | Vì sao đau lưng? | den ganzen Tag stehen | den ganzen Tag sitzen; Sport | weil ich … stehe. | Tôi đau lưng vì đứng cả ngày.
Bitte bringen Sie nächstes Mal Ihre e-card mit. | Was soll der Patient mitbringen? | Phải mang gì? | die e-card | das Rezept; die Tabletten | e-card. | Lần sau vui lòng mang theo e-card.

# table: Nói về bệnh
Mẫu câu | Dùng khi | Ví dụ
Ich habe + Beschwerde | triệu chứng | Ich habe Husten.
Mein/Meine … tut weh | đau một chỗ | Mein Kopf tut weh.
Mir tut/tun … weh | đau (cách 3) | Mir tun die Füße weh.
Mir ist + Adjektiv | cảm giác | Mir ist schlecht.
Sie sollten … | lời khuyên | Sie sollten im Bett bleiben.

# dialog: Ở phòng khám
Ärztin: Guten Morgen. Was fehlt Ihnen? | Chào chị. Chị bị sao?
Lan: Ich habe starken Husten und Kopfschmerzen. | Tôi ho nhiều và đau đầu.
Ärztin: Seit wann haben Sie den Husten? | Chị ho từ khi nào?
Lan: Seit vier Tagen. | Bốn ngày rồi.
Ärztin: Sie sollten viel Tee trinken und im Bett bleiben. Ich schreibe Ihnen einen Hustensaft auf. | Chị nên uống nhiều trà và nằm nghỉ. Tôi kê siro ho cho chị.
Lan: Brauche ich eine Krankmeldung? | Tôi có cần giấy nghỉ ốm không?
Ärztin: Ja, für drei Tage. Mit Fieber dürfen Sie nicht arbeiten. | Có, ba ngày. Đang sốt thì không được đi làm.

# read: Nachricht an die Kollegin
Liebe Anna, es tut mir leid, aber ich kann heute nicht arbeiten. Ich habe hohes Fieber und mein Hals tut sehr weh. Die Ärztin sagt, ich muss bis Freitag im Bett bleiben. Du musst meine Kundinnen nicht anrufen – ich habe ihnen schon geschrieben. Kannst du am Donnerstag den Salon aufsperren? Danke! Lan
# readvi
Anna thân mến, xin lỗi nhưng hôm nay em không đi làm được. Em sốt cao và họng rất đau. Bác sĩ bảo em phải nằm nghỉ đến thứ Sáu. Chị không cần gọi cho khách của em – em đã nhắn cho họ rồi. Thứ Năm chị mở cửa tiệm giúp em được không? Cảm ơn chị! Lan
# rq
Warum kann Lan nicht arbeiten? | Vì sao Lan không đi làm? | Sie ist krank. | Sie hat Urlaub.; Ihr Kind ist krank. | sốt cao, đau họng.
Bis wann muss Lan im Bett bleiben? | Lan phải nằm nghỉ đến khi nào? | bis Freitag | bis Donnerstag; einen Tag | „bis Freitag“.
Muss Anna die Kundinnen anrufen? | Anna có phải gọi khách không? | Nein. | Ja.; Nur am Donnerstag. | „Du musst … nicht anrufen“.
Was bedeutet „aufsperren“ (Österreich)? | „aufsperren“ (tiếng Áo) nghĩa là? | aufschließen, öffnen | zumachen; putzen | aufsperren = mở khóa, mở cửa.
`)

const arbeit = adultLesson({
  id: 'dea2-arbeit', cefr: 'A2', lang: 'de', icon: '💇', title: { cs: 'Arbeit im Salon – weil, dass, Kundenservice', vi: 'Làm việc ở tiệm – „weil“, „dass“, phục vụ khách' },
  theory: [
    { cs: 'Ich lerne Deutsch, weil viele Kunden aus Österreich kommen.', vi: '„weil“ (vì) mở mệnh đề phụ: động từ chia chạy về CUỐI mệnh đề.' },
    { cs: 'Ich glaube, dass die Farbe gut passt.', vi: '„dass“ (rằng) cũng đẩy động từ về cuối: …, dass sie morgen kommt.' },
    { cs: 'Ich bin müde, denn ich habe viel gearbeitet.', vi: '„denn“ (vì) KHÔNG đổi trật tự – nghĩa giống weil nhưng động từ giữ vị trí 2.' },
    { cs: 'Was darf ich Ihnen anbieten? · Wie hätten Sie es gern?', vi: 'Câu phục vụ khách lịch sự: Was darf ich …? / Wie hätten Sie es gern? (Chị muốn làm thế nào ạ?)' },
    { cs: 'waschen, schneiden, föhnen, färben, Strähnen', vi: 'Từ chuyên môn ở tiệm tóc: gội, cắt, sấy, nhuộm, highlight (Strähnen).' },
  ],
  phrases: [
    { cs: 'Nehmen Sie bitte Platz. Ich bin gleich bei Ihnen.', vi: 'Mời chị ngồi. Em phục vụ chị ngay.' },
    { cs: 'Wie hätten Sie es heute gern?', vi: 'Hôm nay chị muốn làm thế nào ạ?' },
    { cs: 'Ist das Wasser angenehm?', vi: 'Nước có dễ chịu không ạ?' },
    { cs: 'Nur die Spitzen schneiden, bitte.', vi: 'Chỉ cắt phần ngọn thôi.' },
    { cs: 'Möchten Sie gleich den nächsten Termin ausmachen?', vi: 'Chị có muốn hẹn lịch lần sau luôn không?' },
  ],
  remember: { cs: 'weil / dass … Verb am Ende', vi: '…, weil ich keine Zeit habe.' },
  tip: 'Học thuộc 10 câu phục vụ khách bằng tiếng Đức và dùng mỗi ngày với khách Áo.',
  mistakes: ['„…, weil ich habe keine Zeit“ → đúng: „…, weil ich keine Zeit habe“.', '„Ich denke, dass sie kommt morgen“ → đúng: „… dass sie morgen kommt“.'],
}, `
# words
der Beruf | nghề nghiệp | | die Berufe
der Kunde (Arbeit) | khách hàng (ở chỗ làm) | | die Kunden · nữ: die Kundin, die Kundinnen
der Kollege | đồng nghiệp | 🤝 | die Kollegen · nữ: die Kollegin, die Kolleginnen
der Chef | sếp | 👔 | die Chefs · nữ: die Chefin, die Chefinnen
das Gehalt | lương | 💶 | die Gehälter
der Haarschnitt | kiểu / lần cắt tóc | 💇 | die Haarschnitte
färben | nhuộm | 🎨 | er färbt · hat gefärbt
waschen | gội / giặt | 🧴 | er wäscht · hat gewaschen
föhnen | sấy tóc | | er föhnt · hat geföhnt
die Nägel | móng tay | 💅 | số nhiều của der Nagel
die Massage | mát-xa | 💆 | die Massagen
das Handtuch | khăn tắm | 🧺 | die Handtücher
der Spiegel | gương | 🪞 | die Spiegel
viel zu tun | rất bận
die Spitzen | phần ngọn tóc | | số nhiều của die Spitze
die Strähnen | highlight / sợi nhuộm | | số nhiều của die Strähne
weil | vì (động từ cuối)
dass | rằng
das Trinkgeld | tiền boa | 💰 | die Trinkgelder
angenehm | dễ chịu | | angenehmer · am angenehmsten

# easy
Nehmen Sie bitte ___ . | Mời ngồi. | Platz | Stuhl; Sitz | Platz nehmen.
Ich ___ gerade die Haare. (gội) | Tôi đang gội đầu. | wasche | waschst; waschen | ich → wasche.
Die Kundin möchte die Haare ___ . | Khách muốn nhuộm tóc. | färben | gefärbt; färbt | möchte + nguyên mẫu.
Schauen Sie in den ___ ! | Chị soi gương xem! | Spiegel | Handtuch; Kamm | der Spiegel.
Hier ist ein ___ für die Haare. | Đây là khăn lau tóc. | Handtuch | Spiegel; Föhn | das Handtuch.
Die Kundin hat mir 5 Euro ___ gegeben. | Khách boa tôi 5 €. | Trinkgeld | Gehalt; Rechnung | das Trinkgeld.
Heute habe ich ___ zu tun. | Hôm nay tôi rất bận. | viel | viele; sehr | viel zu tun.
Mein ___ heißt Herr Berger. | Sếp tôi là ông Berger. | Chef | Kunde; Kollege Chef | der Chef.
Nur die ___ schneiden, bitte. | Chỉ cắt ngọn thôi. | Spitzen | Nägel; Strähnen | die Spitzen.
Ist das Wasser ___ ? | Nước có dễ chịu không? | angenehm | angenehme; Angenehm sein | angenehm = dễ chịu.

# medium
Ich lerne Deutsch, weil ich in Österreich ___ . | Tôi học tiếng Đức vì làm việc ở Áo. | arbeite | arbeiten; arbeitet | weil → động từ cuối, ich arbeite.
Ich glaube, dass die Farbe Ihnen gut ___ . | Tôi nghĩ màu này hợp với chị. | steht | stehen; gestanden | dass → động từ cuối.
Sie kommt nicht, weil sie krank ___ . | Cô ấy không đến vì bị ốm. | ist | sein; war ist | weil … ist.
Ich bin müde, ___ ich habe viel gearbeitet. | Tôi mệt vì đã làm nhiều. | denn | weil; dass | denn + trật tự bình thường.
Wie hätten Sie es heute ___ ? | Hôm nay chị muốn làm thế nào? | gern | gut; bitte | Wie hätten Sie es gern?
Was darf ich Ihnen ___ ? | Tôi mời chị dùng gì ạ? | anbieten | bieten an; angeboten | darf + nguyên mẫu cuối.
Ich bin gleich bei ___ . | Tôi đến với chị ngay. | Ihnen | Sie; Ihr | bei + Dativ.
Möchten Sie den nächsten Termin ___ ? | Chị muốn hẹn lần sau không? | ausmachen | machen aus; ausgemacht | möchten + nguyên mẫu (động từ tách liền).
Meine Kollegin ___ heute frei. | Đồng nghiệp tôi hôm nay nghỉ. | hat | ist; macht | frei haben = nghỉ.
Er sagt, dass er morgen später ___ . | Anh ấy nói mai đến muộn hơn. | kommt | kommen; kommt er | dass → động từ cuối.

# hard
Welcher Satz ist richtig? | Chọn câu đúng. | Ich komme heute später, weil mein Auto kaputt ist. | Ich komme heute später, weil mein Auto ist kaputt.; Ich komme heute später, weil ist mein Auto kaputt. | weil → động từ cuối.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich hoffe, dass Ihnen die Frisur gefällt. | Ich hoffe, dass die Frisur gefällt Ihnen.; Ich hoffe, dass gefällt Ihnen die Frisur. | dass → động từ cuối.
Welcher Satz ist richtig? | Chọn câu đúng. | Sie lernt Englisch, denn viele Touristen kommen in den Salon. | Sie lernt Englisch, denn viele Touristen in den Salon kommen.; Sie lernt Englisch, weil viele Touristen kommen in den Salon. | denn: trật tự bình thường.
Eine Kundin kommt zu früh. Sie sagen: | Khách đến sớm. Bạn nói: | Nehmen Sie bitte Platz, ich bin gleich bei Ihnen. | Sie sind zu früh, gehen Sie!; Warten Sie draußen. | Lịch sự mời ngồi.
Welcher Satz ist richtig? | Chọn câu đúng. | Weil es regnet, bleiben wir zu Hause. | Weil es regnet, wir bleiben zu Hause.; Weil regnet es, bleiben wir zu Hause. | Mệnh đề phụ đứng đầu → động từ chính ngay sau dấu phẩy.
„Wie hätten Sie es gern?“ bedeutet: | Câu này hỏi: | Was die Kundin möchte. | Wie viel es kostet.; Wann die Kundin kommt. | hỏi mong muốn của khách.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich weiß nicht, ob sie heute kommt. | Ich weiß nicht, ob kommt sie heute.; Ich weiß nicht, dass ob sie heute kommt. | ob (liệu) → động từ cuối.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich arbeite gern im Salon, weil ich jeden Tag neue Leute kennenlerne. | …, weil ich lerne jeden Tag neue Leute kennen.; …, weil kennenlerne ich jeden Tag neue Leute. | Động từ tách trong mệnh đề phụ viết liền ở cuối.
„Ich habe heute frei“ bedeutet: | Câu này nghĩa là: | Ich muss heute nicht arbeiten. | Ich habe heute kein Geld.; Der Eintritt ist heute frei. | frei haben = được nghỉ.
Welcher Satz ist höflich? | Câu nào lịch sự? | Darf ich Ihnen die Jacke abnehmen? | Gib mir die Jacke!; Jacke weg. | Darf ich …?

# listen
Lan schneidet gerade einer Kundin die Haare. | Was macht Lan? | Lan đang làm gì? | Sie schneidet Haare. | Sie macht Nägel.; Sie telefoniert. | schneidet … die Haare. | Lan đang cắt tóc cho khách.
Nehmen Sie bitte Platz. Möchten Sie einen Kaffee oder ein Wasser? | Was bietet man an? | Mời khách dùng gì? | Kaffee oder Wasser | Tee oder Saft; nur Wasser | Kaffee oder Wasser. | Mời chị ngồi. Chị dùng cà phê hay nước ạ?
Ich komme heute nicht, weil mein Sohn krank ist. | Warum kommt die Person nicht? | Vì sao không đến? | Der Sohn ist krank. | Sie ist krank.; Das Auto ist kaputt. | weil mein Sohn krank ist. | Hôm nay tôi không đến vì con trai tôi ốm.
Nur die Spitzen, bitte, und dann föhnen. | Was möchte die Kundin? | Khách muốn gì? | Spitzen schneiden und föhnen | färben; kurz schneiden | Spitzen + föhnen. | Chỉ cắt ngọn rồi sấy thôi.
Ich glaube, dass die blonde Farbe Ihnen besser steht. | Welche Farbe empfiehlt die Friseurin? | Thợ gợi ý màu nào? | blond | rot; schwarz | blonde Farbe … besser. | Tôi nghĩ màu vàng hợp với chị hơn.
Heute haben wir sehr viel zu tun. Können Sie morgen um zehn kommen? | Wann kann die Kundin kommen? | Khách đến được khi nào? | morgen um zehn | heute um zehn; morgen um zwei | morgen um zehn. | Hôm nay rất bận. Mai 10 giờ chị đến được không?

# table: Hauptsatz – Nebensatz
Từ nối | Trật tự | Ví dụ
denn | động từ vị trí 2 | …, denn ich habe keine Zeit.
weil | động từ cuối | …, weil ich keine Zeit habe.
dass | động từ cuối | …, dass sie morgen kommt.
ob | động từ cuối | …, ob er heute arbeitet.

# dialog: Khách vào tiệm
Kundin: Grüß Gott, ich habe um zwei einen Termin. Mein Name ist Huber. | Xin chào, tôi có hẹn lúc 2 giờ, tên Huber.
Lan: Grüß Gott, Frau Huber. Nehmen Sie bitte Platz. Anna ist gleich fertig. | Chào bà Huber. Mời bà ngồi. Anna sắp xong.
Kundin: Kein Problem. | Không sao.
Lan: Darf ich Ihnen etwas zu trinken anbieten? | Tôi mời bà uống gì nhé?
Kundin: Ein Glas Wasser, bitte. | Cho tôi cốc nước.
Lan: Gern. Wie hätten Sie es heute gern? | Vâng. Hôm nay bà muốn làm thế nào ạ?

# read: Ein Samstag im Salon
Am Samstagvormittag ist Cindy Salon voll. Lan schneidet einem Herrn die Haare. Anna färbt einer Kundin die Haare und zwei Frauen warten an der Rezeption. Minh telefoniert – eine Touristin fragt, ob sie heute eine Maniküre bekommen kann. Normalerweise ist es samstags ruhiger, aber heute gibt es eine Hochzeit in der Stadt.
# readvi
Sáng thứ Bảy, Cindy Salon kín khách. Lan đang cắt tóc cho một quý ông. Anna đang nhuộm tóc cho khách và hai phụ nữ chờ ở quầy lễ tân. Minh đang nghe điện thoại – một du khách hỏi hôm nay có làm móng được không. Thường thứ Bảy vắng hơn, nhưng hôm nay trong thị trấn có đám cưới.
# rq
Was macht Anna? | Anna đang làm gì? | Sie färbt Haare. | Sie schneidet Haare.; Sie telefoniert. | „Anna färbt“.
Wie viele Frauen warten? | Mấy phụ nữ đang chờ? | zwei | drei; eine | „zwei Frauen warten“.
Was möchte die Touristin? | Du khách muốn gì? | eine Maniküre | einen Haarschnitt; eine Massage | „eine Maniküre“.
Warum ist heute so viel los? | Vì sao hôm nay đông? | Es gibt eine Hochzeit. | Es ist Feiertag.; Die Preise sind niedriger. | „heute gibt es eine Hochzeit“.
`)

const unterwegs = adultLesson({
  id: 'dea2-unterwegs', cefr: 'A2', lang: 'de', icon: '🚆', title: { cs: 'Unterwegs – Verkehr, Hotel, Wechselpräpositionen', vi: 'Đi lại – phương tiện, khách sạn, giới từ hai cách' },
  theory: [
    { cs: 'mit dem Zug · mit dem Bus · mit dem Auto · zu Fuß', vi: 'Phương tiện: mit + Dativ. Đi bộ: zu Fuß.' },
    { cs: 'Wohin? → in die Stadt (Akk.) · Wo? → in der Stadt (Dat.)', vi: 'Giới từ hai cách (in, an, auf, neben, hinter, vor, über, unter, zwischen): hỏi „wohin?“ (hướng tới) → Akkusativ; hỏi „wo?“ (ở đâu) → Dativ.' },
    { cs: 'nach Wien · nach Hause · in die Schweiz · zum Bahnhof', vi: 'Đi đến: nach + thành phố/nước không mạo từ; in + nước có mạo từ; zu + người/địa điểm.' },
    { cs: 'eine einfache Fahrkarte · hin und zurück', vi: 'Vé một chiều: einfach; khứ hồi: hin und zurück. Ở Áo vé tàu: ÖBB, vé xe buýt nội vùng: OÖVV (Thượng Áo).' },
    { cs: 'Ich habe ein Doppelzimmer für zwei Nächte reserviert.', vi: 'Khách sạn: Einzelzimmer (phòng đơn), Doppelzimmer (phòng đôi), mit Frühstück, einchecken / auschecken.' },
  ],
  phrases: [
    { cs: 'Entschuldigung, wie komme ich zum Bahnhof?', vi: 'Xin lỗi, đến nhà ga đi thế nào ạ?' },
    { cs: 'Einmal nach Wien, hin und zurück, bitte.', vi: 'Cho một vé đi Vienna, khứ hồi.' },
    { cs: 'Von welchem Gleis fährt der Zug?', vi: 'Tàu chạy từ đường ray số mấy?' },
    { cs: 'Ist das Frühstück inklusive?', vi: 'Có bao gồm bữa sáng không?' },
    { cs: 'Bis wann muss ich auschecken?', vi: 'Trả phòng trước mấy giờ?' },
  ],
  remember: { cs: 'Wohin? → Akkusativ · Wo? → Dativ', vi: 'Ich lege das Buch auf den Tisch. – Das Buch liegt auf dem Tisch.' },
  tip: 'Trước chuyến đi, tập nói 5 câu ở nhà ga và khách sạn với 🔊; tải app ÖBB để quen chữ.',
  mistakes: ['„mit Bus“ → đúng: „mit dem Bus“.', '„Ich fahre in Wien“ → đúng: „Ich fahre nach Wien“.', '„Ich gehe in der Stadt“ (đi vào) → đúng: „in die Stadt“.'],
}, `
# words
der Zug | tàu hỏa | 🚆 | die Züge
die Haltestelle | trạm dừng | 🚏 | die Haltestellen
das Gleis | đường ray / sân ga | | die Gleise
die Fahrkarte | vé | 🎫 | die Fahrkarten
einfach | một chiều / đơn giản
hin und zurück | khứ hồi
der Fahrplan | lịch chạy | 🗓️ | die Fahrpläne
die Verspätung (Zug) | tàu trễ | | die Verspätungen
der Flughafen | sân bay | 🛫 | die Flughäfen
der Flug | chuyến bay | | die Flüge
das Gepäck | hành lý | 🧳 | không có số nhiều
der Reisepass | hộ chiếu | 🛂 | die Reisepässe
das Hotel | khách sạn | 🏨 | die Hotels
das Doppelzimmer | phòng đôi | | die Doppelzimmer
der Schlüssel | chìa khóa | 🔑 | die Schlüssel
die Karte (Stadt) | bản đồ | 🗺️ | die Karten · bản đồ thành phố: der Stadtplan
die Kreuzung | ngã tư | | die Kreuzungen
die Ecke | góc phố | | die Ecken
umsteigen | đổi tàu / xe | | er steigt um · ist umgestiegen (động từ tách)
weit | xa

# easy
Ich fahre mit dem ___ zur Arbeit. 🚌 | Tôi đi xe buýt đi làm. | Bus | Zug Bus; Fuß | mit dem Bus.
Ich gehe zu ___ . | Tôi đi bộ. | Fuß | Füße; Fußen | zu Fuß.
Eine Fahrkarte nach Linz, hin und ___ . | Vé đi Linz khứ hồi. | zurück | weg; her | hin und zurück.
Der Zug fährt von ___ 3. | Tàu chạy từ đường ray 3. | Gleis | Bahnhof; Fahrkarte | das Gleis.
Ihren ___ , bitte. 🛂 | Cho xem hộ chiếu. | Reisepass | Schlüssel; Fahrplan | der Reisepass.
Hier ist Ihr ___ . 🔑 | Chìa khóa của chị đây. | Schlüssel | Pass; Gepäck | der Schlüssel.
Der Zug hat 20 Minuten ___ . | Tàu trễ 20 phút. | Verspätung | spät; Fahrplan | die Verspätung.
Ich fahre ___ Wien. | Tôi đi Vienna. | nach | in; zu | nach + thành phố.
Ist es ___ ? – Nein, nur fünf Minuten. | Có xa không? | weit | lang; groß | weit = xa.
In Linz müssen Sie ___ . | Ở Linz phải đổi tàu. | umsteigen | steigen um; umgestiegen | müssen + nguyên mẫu.

# medium
Wie ___ ich zum Bahnhof? | Đến nhà ga thế nào? | komme | gehe ich; fahre zu | Wie komme ich zu …?
Ich fahre in ___ Stadt. (vào) | Tôi đi vào thành phố. | die | der; den | Wohin → Akkusativ: die.
Ich bin in ___ Stadt. (ở) | Tôi đang ở trong thành phố. | der | die; den | Wo → Dativ: der.
Ich lege den Schlüssel auf ___ Tisch. | Tôi đặt chìa khóa lên bàn. | den | dem; der | Wohin → Akk.: den Tisch.
Der Schlüssel liegt auf ___ Tisch. | Chìa khóa nằm trên bàn. | dem | den; der | Wo → Dat.: dem Tisch.
Ich hätte gern ein Doppelzimmer für zwei ___ . | Tôi muốn phòng đôi hai đêm. | Nächte | Nacht; Nächten | die Nacht → die Nächte.
Ist das Frühstück ___ ? | Có bao gồm bữa sáng không? | inklusive | inkludiert ist; mit | inklusive = bao gồm.
Wir fahren in ___ Schweiz. | Chúng tôi đi Thụy Sĩ. | die | der; nach | Nước có mạo từ: in die Schweiz.
Die Haltestelle ist an der ___ . | Trạm dừng ở góc phố. | Ecke | Kreuzung Ecke; Gleis | an der Ecke.
Wann ___ der Zug in Salzburg an? | Mấy giờ tàu đến Salzburg? | kommt | ankommt; kommen | ankommen → kommt … an.

# hard
Welcher Satz ist richtig? | Chọn câu đúng. | Wir sind mit dem Zug nach Wien gefahren. | Wir sind mit den Zug nach Wien gefahren.; Wir haben mit dem Zug in Wien gefahren. | mit + Dativ; nach Wien; fahren → sein.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich stelle das Auto in die Garage. | Ich stelle das Auto in der Garage.; Ich stelle das Auto in den Garage. | stellen (hướng) → Akk.: in die Garage.
Welcher Satz ist richtig? | Chọn câu đúng. | Das Auto steht in der Garage. | Das Auto steht in die Garage.; Das Auto steht im die Garage. | stehen (vị trí) → Dativ.
Welche Frage ist höflich? | Câu hỏi nào lịch sự? | Könnten Sie mir sagen, wo der Bahnhof ist? | Wo ist Bahnhof?; Sagen Sie Bahnhof! | Câu hỏi gián tiếp: động từ cuối.
Welcher Satz ist richtig? | Chọn câu đúng. | Wie lange dauert die Fahrt nach Linz? | Wie lange dauert die Fahrt in Linz?; Wie lang dauert nach Linz die Fahrt dauern? | dauern = kéo dài.
Die Rezeption sagt: „Das Zimmer ist noch nicht fertig.“ Das bedeutet: | Lễ tân nói phòng chưa xong, nghĩa là: | Sie müssen noch warten. | Sie können sofort ins Zimmer.; Das Hotel ist geschlossen. | noch nicht fertig = chưa sẵn sàng.
Welcher Satz ist richtig? | Chọn câu đúng. | Wir sind um 6 Uhr am Flughafen angekommen. | Wir haben um 6 Uhr am Flughafen angekommen.; Wir sind um 6 Uhr zum Flughafen angekommt. | ankommen → sein + angekommen.
Ein Zimmer mit zwei Einzelbetten heißt … | Phòng có hai giường đơn gọi là … | Zweibettzimmer | Doppelbettzimmer; Einzelzimmer | Zweibettzimmer = hai giường riêng.
„Ist dieser Platz noch frei?“ – Antwort: | Đáp: | Ja, bitte setzen Sie sich. | Ja, ich bin frei.; Nein, das ist kein Platz. | frei = trống.
Welcher Satz ist richtig? | Chọn câu đúng. | Der Zug um 8:15 fällt leider aus. | Der Zug um 8:15 ausfällt leider.; Der Zug um 8:15 fällt leider ab. | ausfallen = bị hủy chuyến.

# listen
Der nächste Zug nach Linz fährt um zehn Uhr fünfzehn von Gleis vier. | Von welchem Gleis? | Từ đường ray số mấy? | vier | fünf; vierzehn | Gleis vier. | Chuyến tàu tới đi Linz lúc 10:15 từ đường ray 4.
Gehen Sie geradeaus und an der Kreuzung rechts. | Wo geht man rechts? | Rẽ phải ở đâu? | an der Kreuzung | an der Bank; an der Haltestelle | an der Kreuzung rechts. | Đi thẳng, đến ngã tư thì rẽ phải.
Hin und zurück kostet zweiundzwanzig Euro. | Wie viel kostet die Fahrkarte? | Vé bao nhiêu? | 22 € | 12 €; 20 € | zweiundzwanzig. | Vé khứ hồi giá 22 euro.
Das Frühstück ist inklusive, von sieben bis zehn Uhr. | Wann gibt es Frühstück? | Bữa sáng khi nào? | 7 bis 10 Uhr | 7 bis 11 Uhr; 8 bis 10 Uhr | von sieben bis zehn. | Đã gồm bữa sáng, từ 7 đến 10 giờ.
Der Bus nach Rohrbach hat leider zwanzig Minuten Verspätung. | Was ist das Problem? | Có vấn đề gì? | Der Bus ist zu spät. | Der Bus fällt aus.; Der Bus ist voll. | Verspätung = trễ. | Tiếc là xe buýt đi Rohrbach trễ 20 phút.
Mit dem Auto dauert es vierzig Minuten, mit dem Bus zwei Stunden. | Wie lange dauert es mit dem Bus? | Đi xe buýt mất bao lâu? | zwei Stunden | vierzig Minuten; eine Stunde | mit dem Bus zwei Stunden. | Đi ô tô 40 phút, xe buýt 2 tiếng.

# table: Wo? – Wohin?
Câu hỏi | Cách | Động từ | Ví dụ
Wo? (ở đâu) | Dativ | sein, liegen, stehen, hängen | Das Buch liegt auf dem Tisch.
Wohin? (tới đâu) | Akkusativ | gehen, legen, stellen, hängen | Ich lege das Buch auf den Tisch.
Wo? | Dativ | wohnen, arbeiten | Ich arbeite in der Stadt.
Wohin? | Akkusativ | fahren, gehen | Ich fahre in die Stadt.

# dialog: Ở quầy vé ÖBB
Lan: Guten Tag. Einmal nach Wien, hin und zurück, bitte. | Chào anh. Một vé đi Vienna, khứ hồi.
Mitarbeiter: Erste oder zweite Klasse? | Hạng nhất hay hạng hai?
Lan: Zweite Klasse. Was kostet das? | Hạng hai. Bao nhiêu tiền?
Mitarbeiter: Achtundfünfzig Euro. Der Zug fährt um 9:40 von Gleis 2. | 58 euro. Tàu chạy lúc 9:40 từ đường ray 2.
Lan: Muss ich umsteigen? | Tôi có phải đổi tàu không?
Mitarbeiter: Nein, der Zug fährt direkt. | Không, tàu đi thẳng.

# read: E-Mail vom Hotel
Sehr geehrte Frau Nguyen, vielen Dank für Ihre Buchung. Sie haben ein Doppelzimmer für zwei Nächte vom 14. bis 16. Juni. Check-in ist ab 15 Uhr, Check-out bis 11 Uhr. Das Frühstück ist inklusive. Das Hotel liegt fünf Minuten zu Fuß vom Bahnhof. Hinter dem Hotel gibt es kostenlose Parkplätze. Mit freundlichen Grüßen, Hotel Donau
# readvi
Kính gửi chị Nguyễn, cảm ơn chị đã đặt phòng. Chị có một phòng đôi hai đêm, từ 14 đến 16/6. Nhận phòng từ 15 giờ, trả phòng trước 11 giờ. Đã bao gồm bữa sáng. Khách sạn cách nhà ga năm phút đi bộ. Phía sau khách sạn có chỗ đỗ xe miễn phí. Trân trọng, Khách sạn Donau
# rq
Wie viele Nächte bleibt Frau Nguyen? | Chị Nguyễn ở mấy đêm? | zwei | drei; eine | „für zwei Nächte“.
Ab wann kann sie einchecken? | Nhận phòng từ mấy giờ? | ab 15 Uhr | ab 11 Uhr; ab 9 Uhr | „Check-in ist ab 15 Uhr“.
Wie weit ist das Hotel vom Bahnhof? | Khách sạn cách ga bao xa? | fünf Minuten zu Fuß | fünf Minuten mit dem Auto; fünfzehn Minuten | „fünf Minuten zu Fuß“.
Wo kann man parken? | Đỗ xe ở đâu? | hinter dem Hotel | am Bahnhof; vor dem Hotel | „Hinter dem Hotel“.
`)

export const DE_A2 = [perfekt, dativ, termine, arzt, arbeit, unterwegs]
