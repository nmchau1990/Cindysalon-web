// Tiếng Đức – các lĩnh vực của Rahmencurriculum Integrationskurs (BAMF) và Werte- und Orientierungswissen (ÖIF)
// mà bản đầu còn thiếu: Ämter und Behörden, Kinder, Banken und Versicherungen, Arbeitssuche/Weiterbildung, Mediennutzung, Orientierung.
import { adultLesson } from '../engine'

const behoerden = adultLesson({
  id: 'dea2-behoerden', cefr: 'A2', lang: 'de', icon: '🏛️', title: { cs: 'Ämter und Behörden – Formulare, Anmeldung', vi: 'Cơ quan nhà nước – điền đơn, đăng ký cư trú' },
  theory: [
    { cs: 'Ich möchte mich anmelden. · Ich brauche einen Meldezettel.', vi: 'Chuyển nhà phải đăng ký cư trú trong 3 ngày (Áo, Meldeamt / Gemeinde) hoặc 2 tuần (Đức, Bürgeramt). Ở Áo giấy này gọi là Meldezettel, ở Đức là Anmeldung / Meldebescheinigung.' },
    { cs: 'Füllen Sie bitte das Formular aus. · Unterschreiben Sie hier.', vi: 'Hai câu nghe nhiều nhất ở cơ quan: ausfüllen (điền), unterschreiben (ký).' },
    { cs: 'Vorname · Nachname · Geburtsdatum · Staatsangehörigkeit · Familienstand', vi: 'Các ô trong mẫu đơn: tên, họ, ngày sinh, quốc tịch, tình trạng hôn nhân (ledig / verheiratet / geschieden).' },
    { cs: 'Wo bekomme ich …? · Welche Unterlagen brauche ich?', vi: 'Hỏi lấy gì ở đâu và cần giấy tờ gì (Unterlagen = hồ sơ, giấy tờ).' },
    { cs: 'Ziehen Sie bitte eine Nummer. · Sie sind dran.', vi: 'Ở cơ quan thường bốc số chờ; „Sie sind dran“ = đến lượt anh/chị.' },
  ],
  phrases: [
    { cs: 'Guten Tag, ich möchte meinen Wohnsitz anmelden.', vi: 'Xin chào, tôi muốn đăng ký nơi ở.' },
    { cs: 'Welche Unterlagen muss ich mitbringen?', vi: 'Tôi phải mang theo giấy tờ gì?' },
    { cs: 'Können Sie mir bitte beim Formular helfen?', vi: 'Anh/chị giúp tôi điền mẫu đơn được không?' },
    { cs: 'Mein Aufenthaltstitel läuft im März ab.', vi: 'Thẻ cư trú của tôi hết hạn vào tháng Ba.' },
  ],
  remember: { cs: 'ausfüllen · unterschreiben · abgeben · mitbringen', vi: 'Điền – ký – nộp – mang theo: bốn động từ tách quan trọng nhất ở cơ quan.' },
  tip: 'Chụp sẵn hộ chiếu, thẻ cư trú, giấy đăng ký cư trú trong điện thoại; đi cơ quan luôn mang bản gốc.',
  mistakes: ['„Ich fülle das Formular“ → thiếu tiền tố: „Ich fülle das Formular aus“.', 'Viết ngày sinh kiểu Việt 1988/05/03 → ở Đức/Áo: 03.05.1988.'],
}, `
# words
das Amt | cơ quan / phòng (nhà nước) | 🏛️ | die Ämter
die Behörde (Amt) | cơ quan công quyền | | die Behörden
das Formular (Amt) | mẫu đơn | 📝 | die Formulare
ausfüllen (Amt) | điền (đơn) | | er füllt aus · hat ausgefüllt (động từ tách)
unterschreiben | ký tên | ✍️ | er unterschreibt · hat unterschrieben (không tách)
der Meldezettel | giấy đăng ký cư trú (Áo) | | die Meldezettel (giống số ít) · 🇦🇹 chỉ dùng ở Áo
anmelden | đăng ký | | er meldet an · hat angemeldet (động từ tách) · sich anmelden = tự đăng ký
abmelden | hủy đăng ký | | er meldet ab · hat abgemeldet (động từ tách)
der Wohnsitz | nơi cư trú | 🏠 | die Wohnsitze · 🇦🇹 Hauptwohnsitz / Nebenwohnsitz
der Aufenthaltstitel | thẻ / giấy phép cư trú | 🪪 | die Aufenthaltstitel (giống số ít)
der Reisepass (Amt) | hộ chiếu (giấy tờ) | | die Reisepässe
die Geburtsurkunde | giấy khai sinh | | die Geburtsurkunden
die Heiratsurkunde | giấy đăng ký kết hôn | | die Heiratsurkunden
die Unterlagen | hồ sơ, giấy tờ | | thường dùng số nhiều (số ít: die Unterlage)
das Geburtsdatum | ngày sinh | | die Geburtsdaten
die Staatsangehörigkeit | quốc tịch | | die Staatsangehörigkeiten · 🇦🇹 trên đơn hay ghi: die Staatsbürgerschaft
geschieden | đã ly hôn
die Wartenummer | số thứ tự chờ | | die Wartenummern
gültig | còn hiệu lực
ablaufen | hết hạn | | es läuft ab · ist abgelaufen (động từ tách)

# easy
Bitte füllen Sie das Formular ___ . | Vui lòng điền mẫu đơn. | aus | an; ab | ausfüllen → füllen … aus.
Bitte ___ Sie hier. | Vui lòng ký ở đây. | unterschreiben | unterschreibt; unterschrift | Sie + nguyên mẫu.
In Österreich heißt die Bestätigung „___“. | Ở Áo giấy xác nhận cư trú gọi là … | Meldezettel | Reisepass; Führerschein | der Meldezettel.
Wann sind Sie geboren? Schreiben Sie das ___ . | Ghi ngày sinh. | Geburtsdatum | Geburtsurkunde; Datum Geburt | das Geburtsdatum.
Mein Pass ist nicht mehr ___ . | Hộ chiếu của tôi hết hiệu lực. | gültig | geschieden; ledig | gültig = còn hiệu lực.
Bitte ziehen Sie eine ___ . | Vui lòng bốc số. | Wartenummer | Unterschrift; Behörde | die Wartenummer.
Ich bin nicht mehr verheiratet, ich bin ___ . | Tôi không còn kết hôn, tôi đã ly hôn. | geschieden | ledig; gültig | geschieden = ly hôn.
Ich möchte meinen Wohnsitz ___ . | Tôi muốn đăng ký nơi ở. | anmelden | anmelde; angemeldet | möchte + nguyên mẫu.
Welche ___ brauche ich? | Tôi cần giấy tờ gì? | Unterlagen | Unterlage brauche; Wartenummer | die Unterlagen.
Was ist Ihre ___ ? – Vietnamesisch. | Quốc tịch của anh/chị? | Staatsangehörigkeit | Familienstand; Geburtsort | die Staatsangehörigkeit.

# medium
Mein Aufenthaltstitel ___ im März ab. | Thẻ cư trú hết hạn tháng Ba. | läuft | lauft; ablaufen | ablaufen → läuft … ab.
Wenn Sie umziehen, müssen Sie sich ___ . | Khi chuyển nhà phải đăng ký. | anmelden | anmeldet; meldet an | müssen + nguyên mẫu.
Bevor Sie wegziehen, melden Sie sich bitte ___ . | Trước khi chuyển đi, vui lòng hủy đăng ký. | ab | an; aus | abmelden.
Ich habe das Formular schon ___ . | Tôi đã điền mẫu đơn rồi. | ausgefüllt | ausfüllt; geausfüllt | aus-ge-füllt.
Bitte geben Sie das Formular am Schalter ___ . | Vui lòng nộp mẫu đơn ở quầy. | ab | an; aus | abgeben = nộp.
Sie sind ___ . Kommen Sie bitte zu Schalter 4. | Đến lượt anh/chị. Mời đến quầy 4. | dran | an; da dran | Sie sind dran.
Für die Heirat brauchen Sie Ihre ___ . | Để kết hôn cần giấy khai sinh. | Geburtsurkunde | Heiratsurkunde; Wartenummer | die Geburtsurkunde.
Können Sie mir beim Formular ___ ? | Giúp tôi điền đơn được không? | helfen | helfe; hilft | können + nguyên mẫu.
Das Datum schreibt man so: ___ | Ngày tháng viết đúng: | 03.05.1988 | 1988/05/03; 05-03/1988 | Ngày.Tháng.Năm.
Mein Familienstand ist „___“ – ich habe keinen Mann. | Tôi chưa chồng. | ledig | verheiratet; geschieden | ledig = độc thân.

# hard
Welcher Satz ist richtig? | Chọn câu đúng. | Ich habe mich gestern beim Meldeamt angemeldet. | Ich habe mich gestern beim Meldeamt anmeldet.; Ich bin mich gestern beim Meldeamt angemeldet. | sich anmelden → habe mich angemeldet.
Welcher Satz ist richtig? | Chọn câu đúng. | Welche Unterlagen muss ich mitbringen? | Welche Unterlagen muss ich bringen mit?; Welche Unterlagen ich muss mitbringen? | Modalverb + nguyên mẫu cuối.
„Bitte legen Sie eine Kopie bei“ bedeutet: | Câu này nghĩa là: | Eine Kopie mitschicken / dazulegen. | Die Kopie wegwerfen.; Das Original behalten und nichts schicken. | beilegen = gửi kèm.
Ihr Aufenthaltstitel ist abgelaufen. Was sollten Sie tun? | Thẻ cư trú đã hết hạn, nên làm gì? | sofort zur Behörde gehen und verlängern | nichts tun; den Pass wegwerfen | verlängern = gia hạn.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich möchte einen Termin zur Verlängerung meines Visums. | Ich möchte einen Termin für verlängern mein Visum.; Ich möchte einen Termin zur Verlängerung mein Visum. | zur + danh từ + Genitiv.
„Sie sind dran“ bedeutet: | Câu này nghĩa là: | Jetzt sind Sie an der Reihe. | Sie müssen warten.; Sie sind zu spät. | an der Reihe = đến lượt.
Welche Frage ist höflich? | Câu nào lịch sự? | Könnten Sie mir bitte erklären, was hier gemeint ist? | Was ist das? Erklären!; Ich verstehe nichts, Sie machen das. | Könnten Sie … bitte …?
Welcher Satz ist richtig? | Chọn câu đúng. | Der Antrag muss persönlich abgegeben werden. | Der Antrag muss persönlich abgeben werden.; Der Antrag muss persönlich abgegeben worden. | Bị động với Modalverb.
In Deutschland meldet man sich im ___ an. | Ở Đức đăng ký cư trú tại … | Bürgeramt | Finanzamt; Standesamt | Bürgeramt / Einwohnermeldeamt.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich habe meinen Pass verloren und brauche einen neuen. | Ich habe mein Pass verloren und brauche ein neuen.; Ich bin meinen Pass verloren und brauche einen neuen. | der Pass → meinen / einen (Akk.).

# listen
Bitte ziehen Sie eine Nummer und warten Sie im Wartebereich. | Was soll man zuerst tun? | Trước tiên phải làm gì? | eine Nummer ziehen | sofort zum Schalter gehen; ein Formular unterschreiben | Nummer ziehen. | Vui lòng bốc số và chờ ở khu chờ.
Für die Anmeldung brauchen Sie Ihren Pass und den Mietvertrag. | Was braucht man für die Anmeldung? | Đăng ký cần gì? | Pass und Mietvertrag | nur den Pass; Geburtsurkunde und Foto | Pass + Mietvertrag. | Để đăng ký cần hộ chiếu và hợp đồng thuê nhà.
Unterschreiben Sie bitte unten rechts. | Wo soll man unterschreiben? | Ký ở đâu? | unten rechts | oben links; unten links | unten rechts. | Vui lòng ký ở góc dưới bên phải.
Ihr Aufenthaltstitel läuft in zwei Monaten ab. | Wann läuft der Titel ab? | Khi nào hết hạn? | in zwei Monaten | in zwei Wochen; heute | in zwei Monaten. | Thẻ cư trú của anh/chị hết hạn sau hai tháng.
Nummer zweiundvierzig bitte zu Schalter drei. | Welche Nummer ist dran? | Số nào đến lượt? | 42 | 24; 32 | zweiundvierzig = 42. | Số 42 mời đến quầy 3.
Sie müssen sich innerhalb von drei Tagen anmelden. | Bis wann muss man sich anmelden? | Phải đăng ký trong bao lâu? | drei Tage | drei Wochen; einen Monat | innerhalb von drei Tagen. | Anh/chị phải đăng ký trong vòng ba ngày.

# table: Mẫu đơn (Formular)
Feld | Nghĩa | Beispiel
Vorname | tên | Lan
Nachname / Familienname | họ | Nguyen
Geburtsdatum | ngày sinh | 03.05.1988
Geburtsort | nơi sinh | Hai Phong
Staatsangehörigkeit | quốc tịch | vietnamesisch
Familienstand | tình trạng hôn nhân | verheiratet
Unterschrift | chữ ký | ✍️

# dialog: Ở phòng đăng ký cư trú
Beamtin: Grüß Gott, was kann ich für Sie tun? | Xin chào, tôi giúp gì được?
Lan: Ich bin umgezogen und möchte mich anmelden. | Tôi mới chuyển nhà và muốn đăng ký cư trú.
Beamtin: Haben Sie den Meldezettel ausgefüllt? | Chị đã điền Meldezettel chưa?
Lan: Ja, und der Vermieter hat auch unterschrieben. | Rồi, chủ nhà cũng đã ký.
Beamtin: Gut. Ich brauche noch Ihren Reisepass. | Tốt. Tôi cần thêm hộ chiếu của chị.
Lan: Hier, bitte. | Đây ạ.

# read: Informationsblatt Anmeldung
Wer in Österreich eine Wohnung bezieht, muss sich innerhalb von drei Tagen anmelden. Dafür braucht man den ausgefüllten Meldezettel, der auch vom Vermieter unterschrieben sein muss, und einen Reisepass oder Personalausweis. Die Anmeldung ist kostenlos. Wer wegzieht, muss sich wieder abmelden.
# readvi
Ai dọn vào ở một căn hộ tại Áo phải đăng ký trong vòng ba ngày. Cần Meldezettel đã điền, có cả chữ ký của chủ nhà, và hộ chiếu hoặc chứng minh thư. Đăng ký miễn phí. Ai chuyển đi phải hủy đăng ký.
# rq
Bis wann muss man sich anmelden? | Phải đăng ký trong bao lâu? | innerhalb von drei Tagen | innerhalb von drei Wochen; sofort am selben Tag | „innerhalb von drei Tagen“.
Wer muss den Meldezettel auch unterschreiben? | Ai cũng phải ký? | der Vermieter | der Nachbar; der Bürgermeister | „vom Vermieter unterschrieben“.
Was kostet die Anmeldung? | Đăng ký tốn bao nhiêu? | nichts | 20 Euro; 50 Euro | „kostenlos“.
Was muss man beim Wegziehen tun? | Khi chuyển đi phải làm gì? | sich abmelden | nichts; eine Wohnung kaufen | „wieder abmelden“.
`)

const kinder = adultLesson({
  id: 'dea2-kinder', cefr: 'A2', lang: 'de', icon: '🏫', title: { cs: 'Kinder: Kindergarten und Schule', vi: 'Con cái: nhà trẻ, trường học, họp phụ huynh' },
  theory: [
    { cs: 'Kindergarten · Volksschule (AT) / Grundschule (DE) · Mittelschule / Gymnasium', vi: 'Áo: Volksschule lớp 1–4, rồi Mittelschule hoặc Gymnasium. Đức: Grundschule lớp 1–4 (Berlin 1–6). Đi học bắt buộc 9 năm.' },
    { cs: 'Mein Sohn ist krank, er kann heute nicht in die Schule kommen.', vi: 'Báo con nghỉ: gọi điện hoặc nhắn cho trường trước giờ học, sau đó viết giấy xin phép (Entschuldigung).' },
    { cs: 'der Elternabend · der Sprechtag · das Zeugnis', vi: 'Elternabend = họp phụ huynh; Sprechtag (Áo) / Elternsprechtag = buổi gặp giáo viên; Zeugnis = học bạ / phiếu điểm.' },
    { cs: 'Noten: 1 = Sehr gut … 5 = Nicht genügend (AT) · 6 = ungenügend (DE)', vi: 'Thang điểm: Áo 1–5, Đức 1–6; 1 là tốt nhất (giống Séc).' },
    { cs: 'Ich hole mein Kind um vier Uhr ab.', vi: 'abholen = đón; bringen = đưa đến.' },
  ],
  phrases: [
    { cs: 'Guten Tag, ich möchte meine Tochter für den Kindergarten anmelden.', vi: 'Xin chào, tôi muốn đăng ký nhà trẻ cho con gái.' },
    { cs: 'Meine Tochter ist heute krank und bleibt zu Hause.', vi: 'Hôm nay con gái tôi ốm, cháu ở nhà.' },
    { cs: 'Wie ist mein Sohn in Mathematik?', vi: 'Con trai tôi học Toán thế nào?' },
    { cs: 'Wann ist der nächste Elternabend?', vi: 'Buổi họp phụ huynh tới là khi nào?' },
  ],
  remember: { cs: 'bringen → hin · abholen → zurück', vi: 'Morgens bringe ich mein Kind, nachmittags hole ich es ab.' },
  tip: 'Lưu số điện thoại trường và mẫu câu báo nghỉ trong điện thoại – sáng ốm là gọi được ngay.',
  mistakes: ['„Ich hole ab mein Kind“ → đúng: „Ich hole mein Kind ab“.', 'Nghĩ điểm 5 là giỏi nhất → ở Áo/Đức điểm 1 là giỏi nhất.'],
}, `
# words
der Kindergarten | nhà trẻ / mẫu giáo | 🧸 | die Kindergärten
die Volksschule | trường tiểu học (Áo) | | die Volksschulen · 🇦🇹 lớp 1–4
die Grundschule | trường tiểu học (Đức) | | die Grundschulen
die Klasse | lớp học | | die Klassen
der Lehrer | thầy giáo | 👨‍🏫 | die Lehrer
die Lehrerin | cô giáo | 👩‍🏫 | die Lehrerinnen
die Hausaufgabe | bài tập về nhà | 📒 | die Hausaufgaben · 🇦🇹 hay nói: die Hausübung
das Zeugnis | học bạ | | die Zeugnisse
die Note | điểm số | | die Noten · 🇦🇹 1 = Sehr gut … 5 = Nicht genügend
der Elternabend | họp phụ huynh | | die Elternabende
die Entschuldigung (Schule) | giấy xin phép nghỉ học | | die Entschuldigungen
der Schulausflug | chuyến dã ngoại của trường | 🚌 | die Schulausflüge
die Pause | giờ ra chơi | | die Pausen
das Fach | môn học | | die Fächer
der Stundenplan | thời khóa biểu | 🗓️ | die Stundenpläne
abholen (Kind) | đón (con) | | er holt ab · hat abgeholt (động từ tách)
der Schulranzen | cặp sách | 🎒 | die Schulranzen · 🇦🇹 die Schultasche
die Ferien | kỳ nghỉ học | | chỉ số nhiều
der Kinderarzt | bác sĩ nhi | | die Kinderärzte
die Nachmittagsbetreuung | trông trẻ buổi chiều | | die Nachmittagsbetreuungen

# easy
Mein Sohn geht in die ___ Klasse. | Con trai tôi học lớp ba. | dritte | drei; dritten | in die dritte Klasse.
Ich ___ mein Kind um vier Uhr ab. | Tôi đón con lúc 4 giờ. | hole | abhole; holt | abholen → hole … ab.
Die Kinder machen ___ . | Bọn trẻ làm bài tập về nhà. | Hausaufgaben | Pause; Ferien | die Hausaufgabe(n).
Im Sommer haben die Kinder ___ . | Mùa hè bọn trẻ được nghỉ. | Ferien | Pause; Noten | die Ferien.
Am Ende des Jahres bekommt man ein ___ . | Cuối năm nhận học bạ. | Zeugnis | Fach; Zimmer | das Zeugnis.
Die Lehrerin lädt zum ___ ein. | Cô giáo mời họp phụ huynh. | Elternabend | Kindergarten; Stundenplan | der Elternabend.
Mein Kind ist drei und geht in den ___ . | Con tôi 3 tuổi, đi nhà trẻ. | Kindergarten | Volksschule; Gymnasium | der Kindergarten.
Mathe ist mein Lieblings___ . | Toán là môn tôi thích nhất. | fach | klasse; note | das Lieblingsfach.
In der ___ essen die Kinder ein Brot. | Giờ ra chơi bọn trẻ ăn bánh mì. | Pause | Ferien; Klasse | die Pause.
Mein Kind hat Fieber. Wir gehen zum ___ . | Con sốt. Chúng tôi đi bác sĩ nhi. | Kinderarzt | Lehrer; Elternabend | der Kinderarzt.

# medium
Mein Sohn ist krank, er ___ heute nicht kommen. | Con trai tôi ốm, hôm nay không đến được. | kann | können; kannst | er → kann.
Ich schreibe der Lehrerin eine ___ . | Tôi viết giấy xin phép cho cô giáo. | Entschuldigung | Zeugnis; Hausaufgabe | die Entschuldigung.
In Österreich ist „1“ die ___ Note. | Ở Áo điểm 1 là … | beste | schlechteste; mittlere | 1 = Sehr gut.
Am Nachmittag ist mein Kind in der ___ . | Buổi chiều con tôi ở lớp trông trẻ. | Nachmittagsbetreuung | Pause; Elternabend | Nachmittagsbetreuung.
Wann ___ der Schulausflug statt? | Chuyến dã ngoại diễn ra khi nào? | findet | stattfindet; finden | stattfinden → findet … statt.
Bitte unterschreiben Sie den ___ für den Ausflug. | Vui lòng ký giấy đồng ý cho chuyến đi. | Zettel | Ranzen; Fach | der Zettel = tờ giấy.
Ich möchte meine Tochter für die Schule ___ . | Tôi muốn đăng ký đi học cho con gái. | anmelden | anmeldet; meldet an | möchte + nguyên mẫu.
Wie ist er in Deutsch? – Er hat eine ___ Note. | Môn Đức cháu thế nào? – Điểm tốt. | gute | gut; guten | eine gute Note.
Der ___ hängt an der Wand. | Thời khóa biểu treo trên tường. | Stundenplan | Schulranzen; Kindergarten | der Stundenplan.
Wir haben am Donnerstag einen ___ mit der Lehrerin. | Thứ Năm chúng tôi có hẹn với cô giáo. | Termin | Zeugnis; Ausflug | einen Termin.

# hard
Welcher Satz ist richtig? | Chọn câu đúng. | Ich bringe meine Tochter um acht in den Kindergarten. | Ich bringe meine Tochter um acht im Kindergarten.; Ich bringe um acht meine Tochter in dem Kindergarten. | Hướng tới → in den (Akk.).
Welcher Satz ist richtig? | Chọn câu đúng. | Meine Tochter war gestern krank, deshalb konnte sie nicht kommen. | Meine Tochter war gestern krank, deshalb sie konnte nicht kommen.; Meine Tochter ist gestern krank, deshalb konnte nicht sie kommen. | deshalb + động từ ngay sau.
„Er ist versetzungsgefährdet“ bedeutet: | Câu này nghĩa là: | Er schafft vielleicht die nächste Klasse nicht. | Er ist der beste Schüler.; Er wechselt die Schule. | có nguy cơ ở lại lớp.
Welche Nachricht an die Lehrerin ist passend? | Tin nhắn nào phù hợp gửi cô giáo? | Sehr geehrte Frau Berger, mein Sohn Minh ist heute krank und kann nicht kommen. | Hey Berger, Minh kommt nicht.; Minh krank. Tschüs. | Lịch sự, đủ thông tin.
Welcher Satz ist richtig? | Chọn câu đúng. | Können Sie mir sagen, wie mein Sohn in Mathematik ist? | Können Sie mir sagen, wie ist mein Sohn in Mathematik?; Können Sie sagen mir, wie mein Sohn in Mathematik ist? | Câu hỏi gián tiếp: động từ cuối.
In Deutschland ist die Note 6 … | Ở Đức điểm 6 là … | ungenügend (schlechteste Note) | sehr gut; befriedigend | Đức: 1–6.
Welcher Satz ist richtig? | Chọn câu đúng. | Wenn ich arbeite, holt meine Mutter die Kinder ab. | Wenn ich arbeite, meine Mutter holt die Kinder ab.; Wenn arbeite ich, holt meine Mutter die Kinder ab. | Mệnh đề phụ đứng đầu → động từ chính ngay sau.
„Die Schulpflicht dauert neun Jahre“ bedeutet: | Câu này nghĩa là: | Kinder müssen neun Jahre zur Schule gehen. | Die Schule kostet neun Jahre Geld.; Die Ferien dauern neun Wochen. | Schulpflicht = nghĩa vụ đi học.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich habe mit der Lehrerin über die Hausaufgaben gesprochen. | Ich habe mit die Lehrerin über die Hausaufgaben gesprochen.; Ich habe mit der Lehrerin über den Hausaufgaben gesprochen. | mit + Dativ; über + Akk.
Was bedeutet „Sprechtag“ in Österreich? | „Sprechtag“ ở Áo là gì? | Eltern sprechen mit den Lehrern. | Die Kinder haben frei.; Es gibt eine Prüfung. | Buổi phụ huynh gặp giáo viên.

# listen
Morgen ist kein Unterricht, die Lehrer haben eine Konferenz. | Gibt es morgen Unterricht? | Mai có học không? | nein | ja; nur am Vormittag | kein Unterricht. | Mai không học, giáo viên họp.
Bitte geben Sie Ihrem Kind für den Ausflug zehn Euro mit. | Wie viel Geld braucht das Kind? | Con cần mang bao nhiêu tiền? | 10 Euro | 20 Euro; nichts | zehn Euro. | Vui lòng cho con mang 10 euro đi dã ngoại.
Der Elternabend ist am Dienstag um achtzehn Uhr. | Wann ist der Elternabend? | Họp phụ huynh khi nào? | Dienstag 18 Uhr | Donnerstag 18 Uhr; Dienstag 8 Uhr | Dienstag, achtzehn Uhr. | Họp phụ huynh thứ Ba lúc 18 giờ.
Ihre Tochter macht gute Fortschritte in Deutsch. | Wie ist die Tochter in Deutsch? | Con gái học tiếng Đức thế nào? | Sie wird besser. | Sie hat Probleme.; Sie ist schlecht. | gute Fortschritte = tiến bộ tốt. | Con gái chị tiến bộ tốt môn tiếng Đức.
Der Kindergarten schließt im August drei Wochen. | Wann ist der Kindergarten zu? | Nhà trẻ đóng cửa khi nào? | im August, drei Wochen | im Juli, zwei Wochen; nie | im August drei Wochen. | Nhà trẻ nghỉ ba tuần vào tháng Tám.
Ihr Sohn hat seine Hausaufgaben oft vergessen. | Was ist das Problem? | Vấn đề là gì? | Er vergisst die Hausaufgaben. | Er ist oft krank.; Er kommt zu spät. | Hausaufgaben vergessen. | Con trai chị hay quên bài tập về nhà.

# table: Hệ thống trường học
Alter | Österreich | Deutschland
3–6 | Kindergarten (letztes Jahr Pflicht) | Kindergarten / Kita
6–10 | Volksschule (1.–4. Klasse) | Grundschule (1.–4. Klasse)
10–14 | Mittelschule oder Gymnasium (AHS) | Haupt-/Real-/Gesamtschule oder Gymnasium
Noten | 1 (Sehr gut) – 5 (Nicht genügend) | 1 (sehr gut) – 6 (ungenügend)

# dialog: Gọi báo con nghỉ học
Lan: Guten Morgen, hier spricht Lan Nguyen, die Mutter von Minh aus der 3b. | Chào buổi sáng, tôi là Lan Nguyễn, mẹ của Minh lớp 3b.
Sekretärin: Guten Morgen, Frau Nguyen. | Chào chị Nguyễn.
Lan: Minh hat Fieber und kann heute nicht kommen. | Minh bị sốt, hôm nay không đi học được.
Sekretärin: Gute Besserung! Bringen Sie bitte eine Entschuldigung mit, wenn er wiederkommt. | Chúc cháu mau khỏe! Khi cháu đi học lại, chị mang giấy xin phép nhé.
Lan: Mache ich. Vielen Dank! | Vâng. Cảm ơn nhiều!

# read: Elternbrief
Liebe Eltern, am Freitag, dem 14. Juni, machen wir einen Ausflug in den Tiergarten Linz. Wir fahren um 8 Uhr mit dem Bus von der Schule ab und sind um 15 Uhr zurück. Bitte geben Sie Ihrem Kind eine Jause, etwas zu trinken und 8 Euro für den Eintritt mit. Bitte unterschreiben Sie den Zettel bis Mittwoch. Mit freundlichen Grüßen, Klassenlehrerin Berger
# readvi
Kính gửi phụ huynh, thứ Sáu ngày 14/6 lớp đi dã ngoại vườn thú Linz. Xe buýt khởi hành từ trường lúc 8 giờ và về lúc 15 giờ. Vui lòng cho con mang đồ ăn nhẹ (Jause – tiếng Áo), đồ uống và 8 euro vé vào. Vui lòng ký giấy trước thứ Tư. Trân trọng, cô chủ nhiệm Berger.
# rq
Wohin geht der Ausflug? | Đi dã ngoại đâu? | in den Tiergarten Linz | ins Museum; an den See | „Tiergarten Linz“.
Wann sind die Kinder zurück? | Khi nào về? | um 15 Uhr | um 8 Uhr; um 18 Uhr | „um 15 Uhr zurück“.
Was ist eine „Jause“ (Österreich)? | „Jause“ là gì? | ein kleines Essen | ein Getränk; eine Fahrkarte | Jause = bữa ăn nhẹ.
Bis wann soll man unterschreiben? | Ký trước khi nào? | bis Mittwoch | bis Freitag; bis Montag | „bis Mittwoch“.
`)

const bank = adultLesson({
  id: 'deb1-bank', cefr: 'B1', lang: 'de', icon: '🏦', title: { cs: 'Banken und Versicherungen', vi: 'Ngân hàng, bảo hiểm, hợp đồng' },
  theory: [
    { cs: 'ein Konto eröffnen · Geld überweisen · der Dauerauftrag', vi: 'Mở tài khoản, chuyển khoản, lệnh chuyển tiền định kỳ (trả tiền nhà hằng tháng). IBAN = số tài khoản quốc tế.' },
    { cs: 'die Haftpflichtversicherung · die Haushaltsversicherung · die Kfz-Versicherung', vi: 'Bảo hiểm trách nhiệm dân sự (gây thiệt hại cho người khác), bảo hiểm đồ đạc trong nhà, bảo hiểm xe.' },
    { cs: 'einen Vertrag abschließen / kündigen · die Kündigungsfrist', vi: 'Ký / chấm dứt hợp đồng; thời hạn báo trước khi hủy (thường 1–3 tháng). Kündigung luôn nên gửi bằng văn bản.' },
    { cs: 'Die Karte ist gesperrt. · Ich möchte meine Karte sperren lassen.', vi: 'Mất thẻ: gọi ngay số khóa thẻ (Áo: Sperrhotline; Đức: 116 116).' },
    { cs: 'Ich hätte gern einen Kredit über 10.000 Euro.', vi: 'Vay tiền: der Kredit, die Zinsen (lãi), die Rate (khoản trả góp).' },
  ],
  phrases: [
    { cs: 'Ich möchte ein Girokonto eröffnen.', vi: 'Tôi muốn mở tài khoản thanh toán.' },
    { cs: 'Ich habe meine Bankomatkarte verloren. Bitte sperren Sie sie.', vi: 'Tôi mất thẻ ngân hàng. Vui lòng khóa thẻ.' },
    { cs: 'Ich möchte meinen Handyvertrag kündigen.', vi: 'Tôi muốn hủy hợp đồng điện thoại.' },
    { cs: 'Wie hoch sind die Gebühren für das Konto?', vi: 'Phí tài khoản bao nhiêu?' },
  ],
  remember: { cs: 'Konto eröffnen · Geld überweisen · Vertrag kündigen · Karte sperren', vi: 'Bốn cụm quan trọng nhất ở ngân hàng.' },
  tip: 'Đọc kỹ „Kündigungsfrist“ trước khi ký bất kỳ hợp đồng nào (điện thoại, phòng gym, bảo hiểm).',
  mistakes: ['„ein Konto öffnen“ → tự nhiên hơn: „ein Konto eröffnen“.', '„Ich kündige“ qua điện thoại thường không đủ → gửi thư / email có chữ ký.'],
}, `
# words
das Konto | tài khoản | 🏦 | die Konten
das Girokonto | tài khoản thanh toán | | die Girokonten
eröffnen (Konto) | mở (tài khoản) | | er eröffnet · hat eröffnet (không tách)
überweisen | chuyển khoản | 💸 | er überweist · hat überwiesen (không tách)
die Überweisung | lệnh chuyển khoản | | die Überweisungen
der Dauerauftrag | chuyển khoản định kỳ | | die Daueraufträge
die Bankomatkarte | thẻ ATM (Áo) | 💳 | die Bankomatkarten · 🇦🇹 Áo: Bankomatkarte · Đức: die Girocard
sperren | khóa (thẻ) | | er sperrt · hat gesperrt
die Gebühr (Bank) | phí ngân hàng | | die Gebühren
der Kontostand | số dư tài khoản | | die Kontostände
der Kredit | khoản vay | | die Kredite
die Zinsen | tiền lãi | 📈 | thường dùng số nhiều · số ít: der Zins
die Rate | khoản trả góp | | die Raten
die Versicherung | bảo hiểm | 🛡️ | die Versicherungen
die Haftpflichtversicherung | bảo hiểm trách nhiệm | | die Haftpflichtversicherungen
der Schaden | thiệt hại | | die Schäden
der Vertrag (Bank) | hợp đồng (dịch vụ) | | die Verträge
kündigen | chấm dứt / hủy hợp đồng | | er kündigt · hat gekündigt
die Kündigungsfrist | thời hạn báo hủy | | die Kündigungsfristen
das Kleingedruckte | chữ nhỏ (điều khoản) | | không có số nhiều · im Kleingedruckten

# easy
Ich möchte ein Konto ___ . | Tôi muốn mở tài khoản. | eröffnen | eröffnet; geöffnet | möchte + nguyên mẫu.
Ich ___ das Geld morgen. | Mai tôi chuyển khoản. | überweise | überweist; überweisen | ich → überweise.
Ich habe meine Karte verloren. Bitte ___ Sie sie! | Tôi mất thẻ. Vui lòng khóa thẻ! | sperren | sperrt; gesperrt | Bitte + Sie + nguyên mẫu.
Wie hoch ist mein ___ ? | Số dư của tôi bao nhiêu? | Kontostand | Kredit; Schaden | der Kontostand.
Für das Auto brauche ich eine ___ . | Ô tô cần bảo hiểm. | Versicherung | Überweisung; Gebühr | die Versicherung.
Die Bank verlangt 5 Euro ___ pro Monat. | Ngân hàng thu phí 5 €/tháng. | Gebühr | Zinsen; Rate | die Gebühr.
Ich zahle die Miete mit einem ___ . | Tôi trả tiền nhà bằng chuyển khoản định kỳ. | Dauerauftrag | Kredit; Vertrag | der Dauerauftrag.
Für das Haus nehmen wir einen ___ auf. | Chúng tôi vay tiền mua nhà. | Kredit | Konto; Schaden | einen Kredit aufnehmen.
Ich möchte meinen Vertrag ___ . | Tôi muốn hủy hợp đồng. | kündigen | gekündigt; kündigt | möchte + nguyên mẫu.
Jeden Monat zahle ich eine ___ von 300 Euro. | Mỗi tháng tôi trả góp 300 €. | Rate | Zinsen; Gebühr | die Rate.

# medium
Die ___ beträgt drei Monate. | Thời hạn báo hủy là ba tháng. | Kündigungsfrist | Gebühr; Rate | die Kündigungsfrist.
Lesen Sie auch das ___ ! | Đọc cả phần chữ nhỏ nữa! | Kleingedruckte | Kleindruck; Großgedruckte | das Kleingedruckte.
Ich habe 200 Euro auf Ihr Konto ___ . | Tôi đã chuyển 200 € vào tài khoản của anh. | überwiesen | überweist; geüberweist | über- không có ge.
Wer zahlt den ___ ? Die Versicherung? | Ai trả tiền thiệt hại? Bảo hiểm à? | Schaden | Kredit; Zins | der Schaden.
Ich möchte meine Karte sperren ___ . | Tôi muốn yêu cầu khóa thẻ. | lassen | machen; gelassen | etwas machen lassen = nhờ làm.
Für den Kredit zahlen wir 4 % ___ . | Khoản vay chịu lãi 4 %. | Zinsen | Gebühren Zins; Raten | die Zinsen.
Die ___ zahlt, wenn ich etwas kaputt mache. | Bảo hiểm trách nhiệm trả khi tôi làm hỏng đồ của người khác. | Haftpflichtversicherung | Kfz-Versicherung; Haushaltsversicherung | Haftpflicht = trách nhiệm.
Bitte geben Sie Ihre ___ an: AT61 1904 … | Vui lòng ghi số tài khoản. | IBAN | PIN; TAN | IBAN = số tài khoản quốc tế.
Geben Sie nie Ihren ___ am Telefon weiter! | Đừng bao giờ nói mã PIN qua điện thoại! | PIN | IBAN; Namen | Bảo mật: PIN.
Ich habe einen neuen Handyvertrag ___ . | Tôi đã ký hợp đồng điện thoại mới. | abgeschlossen | abschließen; geschlossen ab | abschließen → abgeschlossen.

# hard
Welcher Satz ist richtig? | Chọn câu đúng. | Hiermit kündige ich meinen Vertrag fristgerecht zum 31. März. | Hiermit ich kündige meinen Vertrag zum 31. März.; Hiermit kündige ich mein Vertrag fristgerecht am 31. März. | Mẫu câu thư hủy hợp đồng.
Welcher Satz ist richtig? | Chọn câu đúng. | Können Sie mir erklären, wie hoch die Zinsen sind? | Können Sie mir erklären, wie hoch sind die Zinsen?; Können Sie erklären mir, wie hoch die Zinsen sind? | Câu hỏi gián tiếp: động từ cuối.
Eine E-Mail fragt nach Ihrem PIN und Passwort. Was tun Sie? | Email hỏi mã PIN và mật khẩu. Bạn làm gì? | Nicht antworten und die Bank informieren. | Sofort antworten.; Den PIN schicken, aber nicht das Passwort. | Lừa đảo (Phishing).
„Der Vertrag verlängert sich automatisch um ein Jahr“ bedeutet: | Câu này nghĩa là: | Wenn man nicht kündigt, läuft er ein weiteres Jahr. | Der Vertrag endet sofort.; Man bekommt ein Jahr gratis. | Tự gia hạn.
Welcher Satz ist richtig? | Chọn câu đúng. | Die Versicherung hat den Schaden bezahlt. | Die Versicherung hat den Schaden gebezahlt.; Die Versicherung ist den Schaden bezahlt. | be- không ge; haben.
Welcher Satz ist richtig? | Chọn câu đúng. | Wenn Sie die Rate nicht pünktlich zahlen, entstehen zusätzliche Kosten. | Wenn Sie die Rate nicht pünktlich zahlen, zusätzliche Kosten entstehen.; Wenn zahlen Sie die Rate nicht pünktlich, entstehen zusätzliche Kosten. | Động từ chính ngay sau mệnh đề phụ.
Was ist ein Dauerauftrag? | Dauerauftrag là gì? | eine Überweisung, die jeden Monat automatisch läuft | eine einmalige Barzahlung; ein Kredit | Chuyển khoản định kỳ tự động.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich lasse meine Karte sofort sperren. | Ich lasse meine Karte sofort gesperrt.; Ich lasse sofort sperren meine Karte. | lassen + nguyên mẫu cuối.
„Kosten fallen keine an“ bedeutet: | Câu này nghĩa là: | Es kostet nichts. | Es kostet sehr viel.; Die Kosten fallen später an. | anfallen = phát sinh.
Welcher Satz ist richtig? | Chọn câu đúng. | Bevor man einen Vertrag unterschreibt, sollte man ihn genau lesen. | Bevor man unterschreibt einen Vertrag, sollte man ihn genau lesen.; Bevor man einen Vertrag unterschreibt, man sollte ihn genau lesen. | bevor + động từ cuối.

# listen
Für das Girokonto zahlen Sie vier Euro fünfzig im Monat. | Was kostet das Konto? | Tài khoản tốn bao nhiêu? | 4,50 € pro Monat | 4,50 € pro Jahr; 45 € pro Monat | vier Euro fünfzig im Monat. | Tài khoản thanh toán phí 4,50 € mỗi tháng.
Ihre Karte ist jetzt gesperrt. Die neue Karte kommt in einer Woche. | Wann kommt die neue Karte? | Khi nào có thẻ mới? | in einer Woche | morgen; in einem Monat | in einer Woche. | Thẻ của chị đã bị khóa. Thẻ mới sẽ đến sau một tuần.
Die Kündigungsfrist beträgt drei Monate zum Monatsende. | Wie lang ist die Frist? | Thời hạn báo hủy bao lâu? | drei Monate | drei Wochen; ein Jahr | drei Monate. | Thời hạn báo hủy là ba tháng, tính đến cuối tháng.
Die Haftpflichtversicherung zahlt den Schaden an Ihrem Nachbarn. | Wer bekommt das Geld? | Ai nhận tiền? | der Nachbar | Sie selbst; die Bank | Schaden an Ihrem Nachbarn. | Bảo hiểm trách nhiệm trả thiệt hại cho hàng xóm của anh.
Geben Sie Ihren PIN niemals am Telefon weiter. | Was soll man nie tun? | Không bao giờ được làm gì? | den PIN am Telefon sagen | die Bank anrufen; Geld überweisen | niemals … weiter. | Đừng bao giờ nói mã PIN qua điện thoại.
Der Kredit läuft fünf Jahre, die Rate ist zweihundert Euro. | Wie hoch ist die Rate? | Khoản trả góp bao nhiêu? | 200 € | 500 €; 2.000 € | zweihundert. | Khoản vay 5 năm, mỗi kỳ trả 200 euro.

# table: Ngân hàng và hợp đồng
Ausdruck | Nghĩa | Beispiel
ein Konto eröffnen | mở tài khoản | Ich eröffne ein Girokonto.
Geld überweisen | chuyển khoản | Ich überweise die Miete.
eine Karte sperren | khóa thẻ | Bitte sperren Sie die Karte.
einen Vertrag abschließen | ký hợp đồng | Ich schließe einen Vertrag ab.
einen Vertrag kündigen | hủy hợp đồng | Ich kündige zum 31. März.

# dialog: Ở ngân hàng
Lan: Grüß Gott, ich möchte ein Geschäftskonto für meinen Salon eröffnen. | Xin chào, tôi muốn mở tài khoản kinh doanh cho tiệm.
Berater: Gern. Haben Sie Ihren Gewerbeschein und Ausweis dabei? | Vâng. Chị có mang giấy phép kinh doanh và giấy tờ tùy thân không?
Lan: Ja. Wie hoch sind die Kontogebühren? | Có. Phí tài khoản bao nhiêu?
Berater: Neun Euro im Monat, inklusive Kartenzahlungen. | 9 € mỗi tháng, gồm cả thanh toán thẻ.
Lan: Kann ich auch einen Dauerauftrag für die Miete einrichten? | Tôi lập chuyển khoản định kỳ tiền thuê được không?
Berater: Natürlich, das machen wir gleich. | Tất nhiên, làm luôn bây giờ.

# read: Kündigungsschreiben
Sehr geehrte Damen und Herren, hiermit kündige ich meinen Handyvertrag mit der Kundennummer 458221 fristgerecht zum 31. März. Bitte bestätigen Sie mir die Kündigung schriftlich. Die Abbuchungen von meinem Konto stoppen Sie bitte nach dem Vertragsende. Mit freundlichen Grüßen Lan Nguyen
# readvi
Kính gửi quý công ty, tôi xin chấm dứt hợp đồng điện thoại mã khách hàng 458221, đúng hạn, kể từ 31/3. Vui lòng xác nhận việc hủy bằng văn bản. Sau khi hết hợp đồng, xin ngừng trừ tiền từ tài khoản của tôi. Trân trọng, Lan Nguyễn
# rq
Welchen Vertrag kündigt Lan? | Lan hủy hợp đồng gì? | den Handyvertrag | die Versicherung; das Konto | „Handyvertrag“.
Zu welchem Datum? | Từ ngày nào? | zum 31. März | sofort; zum 1. Mai | „zum 31. März“.
Was möchte Lan bekommen? | Lan muốn nhận gì? | eine schriftliche Bestätigung | Geld zurück; ein neues Handy | „schriftlich bestätigen“.
Was bedeutet „Abbuchung“? | „Abbuchung“ nghĩa là? | Geld wird vom Konto abgezogen | Geld kommt auf das Konto; ein Buch | Abbuchung = trừ tiền.
`)

const arbeitssuche = adultLesson({
  id: 'deb1-arbeitssuche', cefr: 'B1', lang: 'de', icon: '🔎', title: { cs: 'Arbeitssuche und Weiterbildung', vi: 'Tìm việc, hồ sơ xin việc, học nghề – học thêm' },
  theory: [
    { cs: 'die Stellenanzeige · die Bewerbung · der Lebenslauf · das Vorstellungsgespräch', vi: 'Tin tuyển dụng → hồ sơ (thư + sơ yếu lý lịch) → phỏng vấn.' },
    { cs: 'AMS (Österreich) · Agentur für Arbeit / Jobcenter (Deutschland)', vi: 'Cơ quan việc làm: ở Áo là AMS, ở Đức là Agentur für Arbeit (hoặc Jobcenter). Họ giúp tìm việc và tài trợ khóa học.' },
    { cs: 'Vollzeit · Teilzeit · befristet · unbefristet · Probezeit', vi: 'Toàn thời gian / bán thời gian; hợp đồng có thời hạn / không thời hạn; thời gian thử việc.' },
    { cs: 'Ich interessiere mich für die Stelle als … · Ich verfüge über …', vi: 'Câu mẫu trong thư xin việc: sich interessieren für (quan tâm), verfügen über (có, sở hữu – kinh nghiệm, kỹ năng).' },
    { cs: 'die Weiterbildung · die Anerkennung · der Abschluss', vi: 'Học thêm, công nhận bằng cấp nước ngoài (Anerkennung), bằng tốt nghiệp. Áo/Đức có thủ tục công nhận bằng nghề.' },
  ],
  phrases: [
    { cs: 'Ich interessiere mich für die Stelle als Friseurin.', vi: 'Tôi quan tâm vị trí thợ làm tóc.' },
    { cs: 'Ich habe zehn Jahre Berufserfahrung.', vi: 'Tôi có mười năm kinh nghiệm.' },
    { cs: 'Ist die Stelle befristet oder unbefristet?', vi: 'Vị trí này hợp đồng có thời hạn hay không thời hạn?' },
    { cs: 'Wann könnte ich anfangen?', vi: 'Khi nào tôi có thể bắt đầu?' },
  ],
  remember: { cs: 'sich bewerben um / als · sich interessieren für', vi: 'Ich bewerbe mich um die Stelle als Friseurin.' },
  tip: 'Lebenslauf ở Đức/Áo thường có ảnh, viết dạng bảng, mới nhất ở trên; chỉ 1–2 trang.',
  mistakes: ['„Ich bewerbe für die Stelle“ → đúng: „Ich bewerbe mich um die Stelle“.', '„Ich interessiere mich an …“ → đúng: „für …“.'],
}, `
# words
die Stellenanzeige | tin tuyển dụng | 📰
die Stelle | vị trí công việc
die Bewerbung | hồ sơ / thư xin việc | 📄
sich bewerben | nộp đơn xin việc
der Lebenslauf | sơ yếu lý lịch
das Vorstellungsgespräch | phỏng vấn xin việc | 🤝
die Berufserfahrung | kinh nghiệm làm việc
Vollzeit | toàn thời gian
Teilzeit | bán thời gian
befristet | có thời hạn
unbefristet | không thời hạn
die Probezeit | thời gian thử việc
das Gehalt (Bewerbung) | mức lương
der Arbeitgeber | người sử dụng lao động
der Arbeitnehmer | người lao động
die Weiterbildung | học thêm / bồi dưỡng | 🎓
die Anerkennung | sự công nhận (bằng cấp)
der Abschluss | bằng tốt nghiệp
die Qualifikation | trình độ chuyên môn
arbeitslos | thất nghiệp

# easy
Ich lese die ___ in der Zeitung. | Tôi đọc tin tuyển dụng trên báo. | Stellenanzeigen | Lebensläufe; Abschlüsse | die Stellenanzeige.
Ich ___ mich um die Stelle. | Tôi nộp đơn xin vị trí này. | bewerbe | bewirbt; bewerben | ich bewerbe mich.
Zur Bewerbung gehört ein ___ . | Hồ sơ gồm sơ yếu lý lịch. | Lebenslauf | Vertrag; Zeugnis Lauf | der Lebenslauf.
Ich arbeite 20 Stunden pro Woche, also ___ . | 20 giờ/tuần, tức là bán thời gian. | Teilzeit | Vollzeit; Probezeit | Teilzeit.
Ich habe keine Arbeit, ich bin ___ . | Tôi không có việc, tôi thất nghiệp. | arbeitslos | befristet; selbstständig | arbeitslos.
Morgen habe ich ein ___ . | Mai tôi có buổi phỏng vấn. | Vorstellungsgespräch | Elternabend; Kündigung | das Vorstellungsgespräch.
Ich habe zehn Jahre ___ . | Tôi có mười năm kinh nghiệm. | Berufserfahrung | Ausbildung Erfahrung; Probezeit | die Berufserfahrung.
Der Vertrag ist ___ , er endet im Dezember. | Hợp đồng có thời hạn, kết thúc tháng 12. | befristet | unbefristet; arbeitslos | befristet.
Die ersten drei Monate sind ___ . | Ba tháng đầu là thử việc. | Probezeit | Teilzeit; Freizeit | die Probezeit.
In Österreich hilft das ___ bei der Jobsuche. | Ở Áo, AMS giúp tìm việc. | AMS | ÖBB; ORF | AMS = Arbeitsmarktservice.

# medium
Ich interessiere mich ___ die Stelle als Friseurin. | Tôi quan tâm vị trí thợ tóc. | für | an; um | sich interessieren für.
Ich bewerbe mich ___ die Stelle. | Tôi nộp đơn cho vị trí. | um | für; an | sich bewerben um.
Ich ___ über gute Deutschkenntnisse. | Tôi có vốn tiếng Đức tốt. | verfüge | habe; verfügt | verfügen über.
Mein Abschluss aus Vietnam muss ___ werden. | Bằng của tôi từ Việt Nam phải được công nhận. | anerkannt | anerkennt; erkennt an | Bị động: anerkannt werden.
Das AMS bezahlt eine ___ für mich. | AMS trả tiền khóa học thêm cho tôi. | Weiterbildung | Bewerbung; Probezeit | die Weiterbildung.
Wie hoch ist das ___ ? | Lương bao nhiêu? | Gehalt | Geld Gehalt; Lohnung | das Gehalt.
Ich suche eine ___ Stelle, ohne Enddatum. | Tôi tìm việc không thời hạn. | unbefristete | unbefristet; befristete | eine unbefristete Stelle.
Der ___ zahlt die Sozialversicherung. | Người sử dụng lao động đóng bảo hiểm xã hội. | Arbeitgeber | Arbeitnehmer; Kunde | der Arbeitgeber.
Ich habe meine Bewerbung per E-Mail ___ . | Tôi đã gửi hồ sơ qua email. | geschickt | schicken; geschicken | schicken → geschickt.
Welche ___ haben Sie? | Anh/chị có trình độ chuyên môn gì? | Qualifikationen | Stellen; Probezeiten | die Qualifikation.

# hard
Welcher Satz ist richtig? | Chọn câu đúng. | Hiermit bewerbe ich mich um die ausgeschriebene Stelle als Friseurin. | Hiermit ich bewerbe mich für die Stelle als Friseurin.; Hiermit bewerbe ich um die Stelle als Friseurin. | sich bewerben um; động từ vị trí 2.
Welche Frage passt im Vorstellungsgespräch? | Câu hỏi phù hợp khi phỏng vấn: | Wie sieht ein typischer Arbeitstag bei Ihnen aus? | Wie viel Urlaub bekomme ich sofort?; Warum ist Ihre Firma so klein? | Hỏi về công việc, lịch sự.
„Die Stelle ist ab sofort zu besetzen“ bedeutet: | Câu này nghĩa là: | Man kann sofort anfangen. | Die Stelle ist schon vergeben.; Die Stelle gibt es nicht mehr. | ab sofort = ngay lập tức.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich habe mich beim AMS arbeitslos gemeldet. | Ich habe mich beim AMS arbeitslos meldet.; Ich bin beim AMS arbeitslos gemeldet mich. | sich melden → habe mich gemeldet.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich würde gern eine Weiterbildung im Bereich Kosmetik machen. | Ich würde gern machen eine Weiterbildung im Bereich Kosmetik.; Ich werde gern eine Weiterbildung machen würde. | würde + nguyên mẫu cuối.
„Wir bieten ein attraktives Gehalt und flexible Arbeitszeiten“ ist … | Câu này là … | ein Angebot des Arbeitgebers | eine Frage des Bewerbers; eine Kündigung | Arbeitgeber mô tả quyền lợi.
Welcher Satz ist richtig? | Chọn câu đúng. | Seit ich in Österreich lebe, arbeite ich als Friseurin. | Seit ich lebe in Österreich, ich arbeite als Friseurin.; Seit ich in Österreich lebe, ich arbeite als Friseurin. | seit + động từ cuối; động từ chính ngay sau.
Ein Lebenslauf in Österreich ist meistens … | Sơ yếu lý lịch ở Áo thường … | tabellarisch, mit dem Neuesten oben | ein langer Aufsatz ohne Daten; nur ein Foto | Dạng bảng, mới nhất trên đầu.
Welcher Satz ist richtig? | Chọn câu đúng. | Über eine Einladung zu einem Vorstellungsgespräch würde ich mich sehr freuen. | Über eine Einladung zu einem Vorstellungsgespräch ich würde mich sehr freuen.; Für eine Einladung zu Vorstellungsgespräch würde ich mich freuen sehr. | Câu kết thư xin việc chuẩn.
„Teilzeit, 25 Wochenstunden, befristet auf ein Jahr“ – was stimmt? | Điều nào đúng? | Der Vertrag endet nach einem Jahr. | Man arbeitet 40 Stunden.; Der Vertrag ist unbefristet. | befristet auf ein Jahr.

# listen
Wir suchen ab sofort eine Friseurin in Teilzeit, zwanzig Stunden pro Woche. | Wie viele Stunden pro Woche? | Bao nhiêu giờ/tuần? | 20 | 40; 12 | zwanzig Stunden. | Chúng tôi tuyển ngay thợ tóc bán thời gian, 20 giờ/tuần.
Bitte schicken Sie Ihren Lebenslauf und ein Foto per E-Mail. | Was soll man schicken? | Phải gửi gì? | Lebenslauf und Foto | nur ein Foto; Zeugnisse per Post | Lebenslauf + Foto. | Vui lòng gửi sơ yếu lý lịch và ảnh qua email.
Die Probezeit dauert einen Monat. | Wie lange ist die Probezeit? | Thử việc bao lâu? | einen Monat | drei Monate; ein Jahr | einen Monat. | Thời gian thử việc là một tháng.
Das AMS übernimmt die Kosten für den Deutschkurs. | Wer zahlt den Kurs? | Ai trả tiền khóa học? | das AMS | der Arbeitgeber; man selbst | AMS übernimmt. | AMS trả chi phí khóa tiếng Đức.
Ihr Abschluss aus Vietnam muss zuerst anerkannt werden. | Was muss zuerst passieren? | Trước tiên phải làm gì? | Der Abschluss wird anerkannt. | Man macht eine Prüfung.; Man lernt Englisch. | anerkannt werden. | Bằng của chị từ Việt Nam phải được công nhận trước.
Wir laden Sie am Montag um zehn Uhr zum Vorstellungsgespräch ein. | Wann ist das Gespräch? | Phỏng vấn khi nào? | Montag 10 Uhr | Dienstag 10 Uhr; Montag 12 Uhr | Montag zehn Uhr. | Chúng tôi mời chị phỏng vấn thứ Hai lúc 10 giờ.

# table: Từ vựng tin tuyển dụng
Begriff | Nghĩa
Vollzeit / Teilzeit | toàn / bán thời gian
befristet / unbefristet | có / không thời hạn
Probezeit | thử việc
ab sofort | bắt đầu ngay
Kollektivvertrag (AT) / Tarifvertrag (DE) | thỏa ước lương ngành
Bruttogehalt / Nettogehalt | lương trước / sau thuế

# dialog: Phỏng vấn xin việc
Chefin: Erzählen Sie etwas über Ihre Berufserfahrung. | Chị kể về kinh nghiệm làm việc.
Lan: Ich arbeite seit zwölf Jahren als Friseurin, davon sechs Jahre selbstständig. | Tôi làm thợ tóc 12 năm, trong đó 6 năm tự kinh doanh.
Chefin: Warum interessieren Sie sich für die Stelle bei uns? | Vì sao chị quan tâm vị trí ở chỗ chúng tôi?
Lan: Ich möchte mich in Linz weiterbilden und mit einem großen Team arbeiten. | Tôi muốn học thêm ở Linz và làm việc với nhóm lớn.
Chefin: Ab wann könnten Sie anfangen? | Khi nào chị có thể bắt đầu?
Lan: Ab dem ersten März. | Từ ngày 1/3.

# read: Stellenanzeige
Salon Haarmonie in Linz sucht ab sofort eine Friseurin (m/w/d) in Vollzeit, unbefristet. Sie haben eine abgeschlossene Ausbildung und mindestens drei Jahre Berufserfahrung. Wir bieten ein gutes Gehalt über dem Kollektivvertrag, ein nettes Team und Weiterbildungen. Bewerbung mit Lebenslauf an jobs@haarmonie.at.
# readvi
Salon Haarmonie ở Linz tuyển ngay thợ làm tóc toàn thời gian, hợp đồng không thời hạn. Yêu cầu đã học xong nghề và ít nhất ba năm kinh nghiệm. Chúng tôi trả lương tốt hơn mức thỏa ước ngành, đội ngũ thân thiện và có khóa học thêm. Gửi hồ sơ kèm sơ yếu lý lịch tới jobs@haarmonie.at.
# rq
Ist die Stelle befristet? | Vị trí có thời hạn không? | Nein, unbefristet. | Ja, ein Jahr.; Ja, sechs Monate. | „unbefristet“.
Wie viel Erfahrung braucht man? | Cần bao nhiêu kinh nghiệm? | mindestens drei Jahre | ein Jahr; keine | „mindestens drei Jahre“.
Was bietet der Salon? | Salon có gì? | gutes Gehalt, Team, Weiterbildungen | eine Wohnung; ein Auto | „gutes Gehalt … Weiterbildungen“.
Wie soll man sich bewerben? | Nộp hồ sơ thế nào? | per E-Mail | persönlich; per Post | „an jobs@haarmonie.at“.
`)

const medien = adultLesson({
  id: 'deb1-medien', cefr: 'B1', lang: 'de', icon: '📱', title: { cs: 'Mediennutzung – Handy, Internet, Nachrichten', vi: 'Điện thoại, internet, mạng xã hội, tin tức' },
  theory: [
    { cs: 'der Handyvertrag · die Wertkarte (AT) / Prepaid-Karte · das Datenvolumen', vi: 'Hợp đồng điện thoại hoặc SIM trả trước (Áo gọi Wertkarte); dung lượng dữ liệu.' },
    { cs: 'herunterladen · hochladen · posten · teilen · sich einloggen', vi: 'Động từ internet: tải xuống, tải lên, đăng bài, chia sẻ, đăng nhập.' },
    { cs: 'Ich finde, dass … · Meiner Meinung nach … · Einerseits … andererseits …', vi: 'Nêu ý kiến về mạng xã hội – dạng bài viết và nói B1.' },
    { cs: 'die Nachrichten · die Zeitung · der Sender · ORF (AT) / ARD, ZDF (DE)', vi: 'Kênh tin tức công cộng: ORF ở Áo; ARD, ZDF ở Đức.' },
    { cs: 'Datenschutz · Passwort · Fake News', vi: 'Bảo vệ dữ liệu cá nhân, mật khẩu, tin giả – chủ đề hay ra trong đề B1.' },
  ],
  phrases: [
    { cs: 'Mein Internet funktioniert seit gestern nicht.', vi: 'Internet nhà tôi không chạy từ hôm qua.' },
    { cs: 'Wie viel Datenvolumen ist im Tarif enthalten?', vi: 'Gói cước có bao nhiêu dữ liệu?' },
    { cs: 'Ich poste jeden Tag ein Foto vom Salon auf Instagram.', vi: 'Mỗi ngày tôi đăng một ảnh tiệm lên Instagram.' },
    { cs: 'Meiner Meinung nach verbringen Kinder zu viel Zeit am Handy.', vi: 'Theo tôi trẻ em dùng điện thoại quá nhiều.' },
  ],
  remember: { cs: 'herunterladen → lädt … herunter · hat heruntergeladen', vi: 'Động từ tách dài vẫn theo quy tắc: tiền tố cuối câu.' },
  tip: 'Đổi ngôn ngữ điện thoại sang tiếng Đức một tuần – học được rất nhiều từ công nghệ.',
  mistakes: ['„Ich habe die App gedownloadet“ – văn nói thì được, văn viết: „heruntergeladen“.', '„Ich finde, dass es ist gut“ → đúng: „dass es gut ist“.'],
}, `
# words
das Handy | điện thoại di động | 📱
der Handyvertrag | hợp đồng điện thoại
die Wertkarte | SIM trả trước (Áo)
das Datenvolumen | dung lượng dữ liệu
das WLAN | Wi-Fi | 📶
herunterladen | tải xuống | ⬇️
hochladen | tải lên | ⬆️
posten | đăng bài
teilen | chia sẻ
sich einloggen | đăng nhập
das Passwort | mật khẩu | 🔑
der Datenschutz | bảo vệ dữ liệu
die Nachrichten | tin tức | 📰
der Sender | kênh (truyền hình)
die sozialen Medien | mạng xã hội
der Bildschirm | màn hình | 🖥️
der Akku | pin | 🔋
aufladen | sạc (pin)
die Werbung | quảng cáo
die Falschmeldung | tin giả

# easy
Mein ___ ist leer. Ich muss das Handy aufladen. | Pin hết rồi. Tôi phải sạc. | Akku | Bildschirm; Sender | der Akku.
Gibt es hier ___ ? | Ở đây có Wi-Fi không? | WLAN | Akku; Passwort | das WLAN.
Wie ist das ___ für das WLAN? | Mật khẩu Wi-Fi là gì? | Passwort | Datenschutz; Handy | das Passwort.
Ich lade die App ___ . | Tôi tải ứng dụng về. | herunter | hoch; auf | herunterladen.
Ich ___ ein Foto auf Instagram. | Tôi đăng một ảnh lên Instagram. | poste | poste es; postet | ich → poste.
Am Abend sehe ich die ___ im Fernsehen. | Buổi tối tôi xem tin tức trên TV. | Nachrichten | Werbung; Akku | die Nachrichten.
In Österreich ist der ORF ein öffentlicher ___ . | ORF là đài công cộng ở Áo. | Sender | Handy; Datenschutz | der Sender.
Ich möchte keinen Vertrag, ich nehme eine ___ . | Không cần hợp đồng, tôi lấy SIM trả trước. | Wertkarte | Bankomatkarte; Speisekarte | die Wertkarte.
Bitte ___ Sie sich mit Ihrem Namen ein. | Vui lòng đăng nhập bằng tên của anh/chị. | loggen | einloggen; logge | sich einloggen → loggen … ein.
Im Internet gibt es viel ___ . | Trên mạng có nhiều quảng cáo. | Werbung | Nachrichten Werbung; Sender | die Werbung.

# medium
Ich habe die Fotos schon ___ . | Tôi đã tải ảnh lên rồi. | hochgeladen | hochladen; geuploadet hoch | hoch-ge-laden.
Mein Datenvolumen ist ___ . Das Internet ist langsam. | Hết dữ liệu rồi, mạng chậm. | aufgebraucht | aufbrauchen; verbraucht auf | aufbrauchen → aufgebraucht.
Meiner Meinung ___ ist das Handy für Kinder gefährlich. | Theo tôi điện thoại nguy hiểm cho trẻ. | nach | zu; von | meiner Meinung nach.
Ich finde, dass soziale Medien zu viel Zeit ___ . | Tôi thấy mạng xã hội tốn quá nhiều thời gian. | kosten | kostet; kosten sie | dass → động từ cuối.
___ ist das Internet praktisch, andererseits macht es süchtig. | Một mặt mạng tiện, mặt khác gây nghiện. | Einerseits | Erstens; Obwohl | einerseits … andererseits.
Teilen Sie keine ___ ! Prüfen Sie zuerst die Quelle. | Đừng chia sẻ tin giả! Kiểm tra nguồn trước. | Falschmeldungen | Nachrichten echte; Passwörter | die Falschmeldung.
Mein Internet funktioniert ___ gestern nicht. | Mạng không chạy từ hôm qua. | seit | vor; ab | seit + thời điểm.
Wie viel Datenvolumen ist im Tarif ___ ? | Gói cước có bao nhiêu dữ liệu? | enthalten | enthält; inklusive enthalten | ist … enthalten.
Der ___ ist bei der App sehr wichtig. | Bảo vệ dữ liệu rất quan trọng với ứng dụng. | Datenschutz | Datenvolumen; Akku | der Datenschutz.
Ich habe dir den Link ___ . | Tôi đã chia sẻ đường link cho bạn. | geteilt | teilt; geteilen | teilen → geteilt.

# hard
Welcher Satz ist richtig? | Chọn câu đúng. | Ich finde, dass Kinder unter zehn kein eigenes Handy haben sollten. | Ich finde, dass Kinder unter zehn sollten kein eigenes Handy haben.; Ich finde, Kinder unter zehn dass kein Handy haben sollten. | dass → Modalverb cuối.
Welcher Satz ist richtig? | Chọn câu đúng. | Ich habe mir gestern eine neue App heruntergeladen. | Ich habe mir gestern eine neue App heruntergeladet.; Ich habe mir gestern eine neue App geherunterladen. | herunter-ge-laden.
Welche Aussage ist ein Gegenargument? | Câu nào là luận điểm phản đối? | Andererseits verbringen viele Menschen zu viel Zeit online. | Das Internet ist sehr praktisch.; Man kann schnell Informationen finden. | andererseits = mặt khác.
„Die Nachricht ging viral“ bedeutet: | Câu này nghĩa là: | Sehr viele Menschen haben sie geteilt. | Sie war gefährlich wie ein Virus.; Niemand hat sie gelesen. | viral = lan truyền rộng.
Welcher Satz ist richtig? | Chọn câu đúng. | Bevor man etwas teilt, sollte man prüfen, ob es stimmt. | Bevor man teilt etwas, sollte man prüfen, ob es stimmt.; Bevor man etwas teilt, man sollte prüfen, ob es stimmt. | bevor + động từ cuối.
Ein Mitarbeiter fragt nach Ihrem Passwort am Telefon. Sie sagen: | Có người gọi hỏi mật khẩu. Bạn nói: | Nein, mein Passwort gebe ich nicht weiter. | Gern, es ist 1234.; Ich schicke es per SMS. | Không bao giờ đưa mật khẩu.
Welcher Satz ist richtig? | Chọn câu đúng. | Der Salon wirbt auf Facebook mit Fotos von Frisuren. | Der Salon werbt auf Facebook mit Fotos von Frisuren.; Der Salon wirbt auf Facebook mit Fotos von Frisur. | werben → wirbt.
Welcher Satz ist richtig? | Chọn câu đúng. | Wenn das WLAN nicht funktioniert, starte ich den Router neu. | Wenn das WLAN nicht funktioniert, ich starte den Router neu.; Wenn funktioniert das WLAN nicht, starte ich den Router neu. | Mệnh đề phụ trước → động từ chính ngay sau.
„Der Vertrag hat eine Mindestlaufzeit von 24 Monaten“ bedeutet: | Câu này nghĩa là: | Man kann frühestens nach zwei Jahren kündigen. | Der Vertrag endet nach 24 Tagen.; Man bekommt 24 GB. | Mindestlaufzeit = thời hạn tối thiểu.
Welche Antwort passt? „Wie informierst du dich über Nachrichten?“ | Câu trả lời phù hợp: | Meistens lese ich die Nachrichten auf der ORF-App. | Ich habe ein Handy.; Nachrichten sind schlecht. | Trả lời đúng câu hỏi.

# listen
Der Tarif kostet zwölf Euro im Monat mit zwanzig Gigabyte. | Wie viel Datenvolumen gibt es? | Bao nhiêu dữ liệu? | 20 GB | 12 GB; 2 GB | zwanzig Gigabyte. | Gói cước 12 € mỗi tháng, 20 GB.
Das WLAN-Passwort steht auf dem Zettel an der Rezeption. | Wo steht das Passwort? | Mật khẩu ở đâu? | an der Rezeption | auf der Tür; im Handy | Zettel an der Rezeption. | Mật khẩu Wi-Fi ghi trên tờ giấy ở quầy lễ tân.
Mein Sohn darf nur eine Stunde am Tag am Handy spielen. | Wie lange darf der Sohn spielen? | Con trai được chơi bao lâu? | eine Stunde am Tag | zwei Stunden; unbegrenzt | eine Stunde. | Con trai tôi chỉ được chơi điện thoại một tiếng mỗi ngày.
Bitte laden Sie die Rechnung im Kundenportal herunter. | Wo bekommt man die Rechnung? | Lấy hóa đơn ở đâu? | im Kundenportal | per Post; im Geschäft | im Kundenportal. | Vui lòng tải hóa đơn trong cổng khách hàng.
Seit gestern Abend funktioniert unser Internet nicht mehr. | Seit wann gibt es kein Internet? | Mất mạng từ khi nào? | seit gestern Abend | seit heute Morgen; seit einer Woche | seit gestern Abend. | Từ tối qua mạng nhà chúng tôi không chạy.
Die Nachricht ist falsch, teilen Sie sie bitte nicht. | Was soll man nicht tun? | Không nên làm gì? | die Nachricht teilen | die Nachricht lesen; das Handy laden | nicht teilen. | Tin đó sai, xin đừng chia sẻ.

# table: Động từ internet
Infinitiv | Präsens (er) | Perfekt
herunterladen | lädt herunter | hat heruntergeladen
hochladen | lädt hoch | hat hochgeladen
posten | postet | hat gepostet
teilen | teilt | hat geteilt
sich einloggen | loggt sich ein | hat sich eingeloggt

# dialog: Gọi tổng đài nhà mạng
Lan: Grüß Gott, mein Internet funktioniert seit gestern nicht. | Xin chào, mạng nhà tôi không chạy từ hôm qua.
Mitarbeiter: Haben Sie den Router schon neu gestartet? | Chị đã khởi động lại router chưa?
Lan: Ja, zweimal. Das Licht blinkt rot. | Rồi, hai lần. Đèn nháy đỏ.
Mitarbeiter: Dann schicken wir morgen einen Techniker. Passt Ihnen zehn Uhr? | Vậy mai chúng tôi cử kỹ thuật viên. 10 giờ có tiện không?
Lan: Ja, das passt. | Được, tiện.

# read: Leserbrief: Handy für Kinder?
Viele Eltern fragen sich, ab wann ihr Kind ein eigenes Handy haben sollte. Einerseits können Kinder mit dem Handy ihre Eltern erreichen, wenn etwas passiert. Andererseits verbringen sie oft zu viel Zeit mit Spielen und sozialen Medien. Meiner Meinung nach reicht für Volksschulkinder ein einfaches Handy ohne Internet. Ab zwölf Jahren kann man über ein Smartphone mit klaren Regeln sprechen.
# readvi
Nhiều phụ huynh băn khoăn khi nào con nên có điện thoại riêng. Một mặt, trẻ có thể liên lạc bố mẹ khi có chuyện. Mặt khác, trẻ thường dành quá nhiều thời gian chơi game và mạng xã hội. Theo tôi, học sinh tiểu học chỉ cần điện thoại đơn giản không có internet. Từ 12 tuổi có thể bàn đến smartphone với quy tắc rõ ràng.
# rq
Was ist ein Vorteil des Handys? | Một ưu điểm của điện thoại? | Kinder können die Eltern erreichen. | Kinder spielen mehr.; Es ist billig. | „ihre Eltern erreichen“.
Was ist ein Nachteil? | Một nhược điểm? | zu viel Zeit mit Spielen | zu teuer; zu schwer | „zu viel Zeit mit Spielen“.
Was empfiehlt der Autor für Volksschulkinder? | Tác giả khuyên gì cho học sinh tiểu học? | ein einfaches Handy ohne Internet | ein Smartphone; gar kein Handy | „einfaches Handy ohne Internet“.
Ab wann ein Smartphone? | Từ bao nhiêu tuổi có smartphone? | ab zwölf Jahren, mit Regeln | ab sechs Jahren; ab 18 | „Ab zwölf Jahren“.
`)

const orientierung = adultLesson({
  id: 'deb1-orientierung', cefr: 'B1', lang: 'de', icon: '🇦🇹', title: { cs: 'Leben in Österreich und Deutschland – Staat und Werte', vi: 'Kiến thức xã hội – nhà nước, quyền và giá trị (Orientierung)' },
  theory: [
    { cs: 'Österreich: 9 Bundesländer · Hauptstadt Wien · Bundespräsident · Nationalrat', vi: 'Áo là nước cộng hòa liên bang dân chủ với 9 bang; thủ đô Vienna; quốc hội gồm Nationalrat và Bundesrat.' },
    { cs: 'Deutschland: 16 Bundesländer · Hauptstadt Berlin · Bundestag · Grundgesetz', vi: 'Đức có 16 bang, thủ đô Berlin; quốc hội Bundestag; hiến pháp gọi là Grundgesetz.' },
    { cs: 'Gleichberechtigung · Meinungsfreiheit · Religionsfreiheit', vi: 'Các giá trị nền tảng: nam nữ bình đẳng, tự do ngôn luận, tự do tôn giáo. Bạo lực trong gia đình bị cấm và bị xử phạt.' },
    { cs: 'Wählen ab 16 (AT) / ab 18 (DE, Bundestag)', vi: 'Ở Áo công dân bầu cử từ 16 tuổi; ở Đức bầu Bundestag từ 18 tuổi.' },
    { cs: 'Nationalfeiertag 26. Oktober (AT) · Tag der Deutschen Einheit 3. Oktober (DE)', vi: 'Quốc khánh Áo 26/10; ngày Thống nhất nước Đức 3/10.' },
  ],
  phrases: [
    { cs: 'In Österreich sind Frauen und Männer gleichberechtigt.', vi: 'Ở Áo phụ nữ và nam giới bình đẳng.' },
    { cs: 'Jeder darf seine Meinung frei sagen.', vi: 'Ai cũng được tự do nói ý kiến của mình.' },
    { cs: 'Kinder haben ein Recht auf Bildung.', vi: 'Trẻ em có quyền được học hành.' },
    { cs: 'Am Sonntag sind die meisten Geschäfte geschlossen.', vi: 'Chủ nhật hầu hết cửa hàng đóng cửa.' },
  ],
  remember: { cs: 'AT: 9 Bundesländer, Wien · DE: 16 Bundesländer, Berlin', vi: 'Hay ra trong bài thi kiến thức Werte- und Orientierungstest (Áo) và Leben in Deutschland (Đức).' },
  tip: 'Đề „Leben in Deutschland“ có ngân hàng 300 câu chung + 10 câu theo bang, công bố công khai trên trang BAMF – nên làm thử.',
  mistakes: ['Nhầm số bang: Áo 9, Đức 16.', 'Nghĩ Chủ nhật mua sắm bình thường – ở Áo/Đức Chủ nhật là ngày nghỉ, cửa hàng đóng.'],
}, `
# words
der Staat | nhà nước
die Demokratie | dân chủ
das Bundesland | bang (liên bang)
die Hauptstadt | thủ đô
die Regierung | chính phủ
das Parlament | quốc hội
die Wahl | cuộc bầu cử | 🗳️
wählen | bầu cử / chọn
das Gesetz | luật
die Verfassung | hiến pháp
das Grundgesetz | hiến pháp Đức
die Gleichberechtigung | bình đẳng giới
die Meinungsfreiheit | tự do ngôn luận
die Religionsfreiheit | tự do tôn giáo
die Pflicht | nghĩa vụ
das Recht | quyền / luật pháp
das Gericht | tòa án | ⚖️
die Polizei | cảnh sát | 👮
der Feiertag | ngày lễ | 🎉
die Neutralität | trung lập (Áo)

# easy
Die Hauptstadt von Österreich ist ___ . | Thủ đô nước Áo là … | Wien | Linz; Salzburg | Wien = Vienna.
Die Hauptstadt von Deutschland ist ___ . | Thủ đô nước Đức là … | Berlin | München; Bonn | Berlin.
Österreich hat neun ___ . | Áo có chín bang. | Bundesländer | Hauptstädte; Regierungen | das Bundesland.
In einer ___ wählen die Bürger das Parlament. | Trong nền dân chủ, công dân bầu quốc hội. | Demokratie | Monarchie; Diktatur | die Demokratie.
Frauen und Männer haben die gleichen ___ . | Nam nữ có quyền như nhau. | Rechte | Pflichten nur; Gerichte | das Recht → die Rechte.
In Österreich darf man ab 16 ___ . | Ở Áo được bầu cử từ 16 tuổi. | wählen | arbeiten Auto; heiraten wählen | wählen = bầu cử.
Bei Gefahr rufe ich die ___ . | Khi nguy hiểm tôi gọi cảnh sát. | Polizei | Regierung; Wahl | die Polizei (133 ở Áo, 110 ở Đức).
Der 26. Oktober ist ein ___ in Österreich. | 26/10 là ngày lễ ở Áo. | Feiertag | Werktag; Wahltag | der Feiertag.
Das deutsche ___ ist das Grundgesetz. | Hiến pháp Đức là Grundgesetz. | Verfassung | Gericht; Parlament | die Verfassung.
Kinder müssen zur Schule gehen. Das ist eine ___ . | Trẻ phải đi học. Đó là nghĩa vụ. | Pflicht | Freiheit; Wahl | die Pflicht.

# medium
Deutschland hat ___ Bundesländer. | Đức có bao nhiêu bang? | 16 | 9; 12 | 16 Bundesländer.
In Österreich heißt das Parlament Nationalrat und ___ . | Quốc hội Áo gồm Nationalrat và … | Bundesrat | Bundestag; Landtag | Nationalrat + Bundesrat.
Das deutsche Parlament heißt ___ . | Quốc hội Đức tên là … | Bundestag | Nationalrat; Reichstag Rat | der Bundestag.
Jeder darf seine Meinung sagen. Das ist die ___ . | Ai cũng được nói ý kiến. Đó là … | Meinungsfreiheit | Religionsfreiheit; Gleichberechtigung | die Meinungsfreiheit.
Jeder darf seine Religion frei wählen. Das ist die ___ . | Ai cũng được chọn tôn giáo. | Religionsfreiheit | Meinungsfreiheit; Neutralität | die Religionsfreiheit.
Österreich ist seit 1955 ___ . | Áo trung lập từ 1955. | neutral | Mitglied der NATO; eine Monarchie | Neutralität 1955.
Österreich ist seit 1995 Mitglied der ___ . | Áo là thành viên EU từ 1995. | EU | NATO; Schweiz | EU 1995.
Gewalt in der Familie ist ___ . | Bạo lực gia đình bị cấm. | verboten | erlaubt; Privatsache | verboten = bị cấm.
Bei einem Streit entscheidet das ___ . | Khi tranh chấp, tòa án phán quyết. | Gericht | Parlament; Polizei | das Gericht.
Am Sonntag sind die meisten Geschäfte ___ . | Chủ nhật đa số cửa hàng đóng cửa. | geschlossen | geöffnet; billig | geschlossen.

# hard
Welche Aussage über Österreich stimmt? | Điều nào đúng về Áo? | Es ist eine demokratische Republik mit neun Bundesländern. | Es ist eine Monarchie mit einem König.; Es hat 16 Bundesländer. | Republik, 9 Bundesländer.
Welche Aussage stimmt? | Điều nào đúng? | In Deutschland und Österreich sind Mann und Frau gleichberechtigt. | Der Mann entscheidet allein über das Geld der Familie.; Frauen dürfen nicht wählen. | Gleichberechtigung.
Was ist in Österreich und Deutschland verboten? | Điều gì bị cấm ở Áo và Đức? | Kinder zu schlagen | eine eigene Meinung zu haben; in eine Kirche zu gehen | Đánh trẻ em bị cấm.
„Gewaltenteilung“ bedeutet: | „Gewaltenteilung“ nghĩa là: | Parlament, Regierung und Gerichte sind getrennt. | Die Polizei macht die Gesetze.; Der Präsident entscheidet alles allein. | Tam quyền phân lập.
Welcher Satz ist richtig? | Chọn câu đúng. | Wer die Staatsbürgerschaft beantragt, muss einen Test über das Land machen. | Wer die Staatsbürgerschaft beantragt, er muss einen Test machen.; Wer beantragt die Staatsbürgerschaft, muss einen Test machen. | wer + động từ cuối.
Was ist der Tag der Deutschen Einheit? | Ngày Thống nhất nước Đức là? | der 3. Oktober | der 26. Oktober; der 1. Mai | 3/10.
Was ist der österreichische Nationalfeiertag? | Quốc khánh Áo là? | der 26. Oktober | der 3. Oktober; der 1. Jänner | 26/10.
Welcher Satz ist richtig? | Chọn câu đúng. | Die Abgeordneten werden alle fünf Jahre gewählt. | Die Abgeordneten werden alle fünf Jahre gewählt worden.; Die Abgeordneten wählen alle fünf Jahre gewählt. | Bị động hiện tại.
Wie heißt der Test für die Einbürgerung in Deutschland? | Bài kiểm tra nhập tịch ở Đức tên gì? | Leben in Deutschland / Einbürgerungstest | Goethe B2; Führerscheinprüfung | Einbürgerungstest.
„Ehrenamt“ bedeutet: | „Ehrenamt“ nghĩa là: | eine freiwillige Arbeit ohne Lohn | ein Amt bei der Polizei; eine bezahlte Stelle | Việc tình nguyện.

# listen
Österreich ist seit 1995 Mitglied der Europäischen Union. | Seit wann ist Österreich in der EU? | Áo vào EU khi nào? | 1995 | 1955; 2005 | neunzehnhundertfünfundneunzig. | Áo là thành viên EU từ 1995.
In Österreich darf man ab sechzehn Jahren wählen. | Ab wann darf man wählen? | Bầu cử từ mấy tuổi? | 16 | 18; 21 | sechzehn. | Ở Áo được bầu cử từ 16 tuổi.
Die Polizei hat in Österreich die Notrufnummer 133. | Welche Nummer hat die Polizei? | Số cảnh sát ở Áo? | 133 | 144; 122 | 133 (144 cấp cứu, 122 cứu hỏa). | Cảnh sát Áo có số khẩn cấp 133.
In Deutschland gibt es sechzehn Bundesländer. | Wie viele Bundesländer hat Deutschland? | Đức có mấy bang? | 16 | 9; 6 | sechzehn. | Đức có 16 bang.
Am ersten Mai ist Feiertag, die Geschäfte sind zu. | Was ist am ersten Mai? | Ngày 1/5 thế nào? | ein Feiertag | ein Arbeitstag; ein Wahltag | Feiertag. | Ngày 1/5 là ngày lễ, cửa hàng đóng cửa.
Der Bundespräsident wird in Österreich direkt vom Volk gewählt. | Wer wählt den Bundespräsidenten? | Ai bầu tổng thống Áo? | das Volk | das Parlament; die Regierung | direkt vom Volk. | Tổng thống Áo do người dân bầu trực tiếp.

# table: Áo và Đức – thông tin cơ bản
Thema | Österreich | Deutschland
Hauptstadt | Wien | Berlin
Bundesländer | 9 | 16
Parlament | Nationalrat + Bundesrat | Bundestag + Bundesrat
Wählen ab | 16 Jahren | 18 Jahren (Bundestag)
Nationalfeiertag | 26. Oktober | 3. Oktober
Notruf Polizei | 133 | 110

# dialog: Nói chuyện về đi bầu cử
Anna: Am Sonntag ist Wahl. Gehst du auch wählen? | Chủ nhật bầu cử. Chị có đi bầu không?
Lan: Ich darf noch nicht, ich bin keine Staatsbürgerin. | Chị chưa được, chị chưa có quốc tịch.
Anna: Ach so. Aber bei der Gemeinderatswahl dürfen EU-Bürger wählen. | À. Nhưng bầu hội đồng xã thì công dân EU được bầu.
Lan: Das wusste ich nicht. Ich habe die tschechische Staatsbürgerschaft nicht. | Chị không biết. Chị không có quốc tịch Séc.
Anna: Dann vielleicht später – mit B1 und dem Test. | Vậy có lẽ sau này – với B1 và bài kiểm tra.

# read: Werte in Österreich
In Österreich leben Menschen aus vielen Ländern zusammen. Grundlage dafür sind gemeinsame Werte: Alle Menschen sind vor dem Gesetz gleich, Frauen und Männer haben dieselben Rechte, und jeder darf seine Meinung und Religion frei wählen. Konflikte werden ohne Gewalt gelöst. Wer hier lebt, hat Rechte, aber auch Pflichten – zum Beispiel Steuern zu zahlen und die Kinder in die Schule zu schicken.
# readvi
Ở Áo, người từ nhiều nước cùng chung sống. Nền tảng là các giá trị chung: mọi người bình đẳng trước pháp luật, nam nữ có quyền như nhau, mỗi người được tự do chọn ý kiến và tôn giáo. Mâu thuẫn được giải quyết không dùng bạo lực. Ai sống ở đây có quyền nhưng cũng có nghĩa vụ – ví dụ đóng thuế và cho con đi học.
# rq
Was ist die Grundlage des Zusammenlebens? | Nền tảng của việc chung sống? | gemeinsame Werte | gleiche Sprache; gleiche Religion | „gemeinsame Werte“.
Wie werden Konflikte gelöst? | Mâu thuẫn được giải quyết thế nào? | ohne Gewalt | mit der Polizei immer; gar nicht | „ohne Gewalt“.
Welche Pflicht wird genannt? | Nghĩa vụ nào được nêu? | Steuern zahlen | wählen gehen; in die Kirche gehen | „Steuern zu zahlen“.
Wer ist vor dem Gesetz gleich? | Ai bình đẳng trước pháp luật? | alle Menschen | nur Staatsbürger; nur Männer | „Alle Menschen“.
`)

export const DE_EXTRA = { A2: [behoerden, kinder], B1: [bank, arbeitssuche, medien, orientierung] }
