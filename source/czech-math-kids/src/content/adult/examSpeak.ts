// Phần THI NÓI của đề thi thử người lớn (Séc · Anh · Đức), mô phỏng phần Sprechen / Speaking / Ústní část của đề thật:
//   Đức theo Goethe-Zertifikat / ÖSD (A1 Teil 1–3, A2 Teil 1–3, B1 Teil 1–3, B2 Teil 1–2 + câu hỏi giám khảo),
//   Anh theo Cambridge A2 Key / B1 Preliminary / B2 First, Séc theo ngân hàng câu nói có sẵn (Mluvení).
// Một lần thi = 3 phần, mỗi phần chọn ngẫu nhiên 1 đề trong kho. AI chấm cả bài trong 1 lượt.
import type { Bi } from '../../types'
import type { Cefr, CourseId } from './index'
import { PRODUCE } from './produceAll'

export type SpeakPrompt = { q: Bi; hints?: string[]; model: Bi }
export type SpeakPart = { title: Bi; sec: number; pool: SpeakPrompt[] }
export type ExamSpeakItem = { title: Bi; sec: number } & SpeakPrompt

const P = (q: [string, string], model: [string, string], hints?: string[]): SpeakPrompt => ({ q: { cs: q[0], vi: q[1] }, model: { cs: model[0], vi: model[1] }, hints })

// ---------- Tiếng Đức ----------
const DE: Record<Cefr, SpeakPart[]> = {
  A1: [
    { title: { cs: 'Teil 1 – Sich vorstellen', vi: 'Phần 1 – Giới thiệu bản thân' }, sec: 60, pool: [
      P(['Stellen Sie sich bitte vor.', 'Hãy giới thiệu về bản thân.'],
        ['Ich heiße Lan Nguyen. Ich bin 36 Jahre alt und komme aus Vietnam. Ich wohne in Vyšší Brod. Ich spreche Vietnamesisch und ein bisschen Deutsch. Ich bin Friseurin. Mein Hobby ist Kochen.', 'Tôi tên Lan Nguyễn, 36 tuổi, đến từ Việt Nam, sống ở Vyšší Brod. Tôi nói tiếng Việt và một chút tiếng Đức. Tôi là thợ làm tóc. Sở thích của tôi là nấu ăn.'],
        ['Name', 'Alter', 'Land', 'Wohnort', 'Sprachen', 'Beruf', 'Hobby']),
    ] },
    { title: { cs: 'Teil 2 – Fragen beantworten', vi: 'Phần 2 – Trả lời câu hỏi theo chủ đề' }, sec: 60, pool: [
      P(['Thema „Essen und Trinken“: Was essen Sie zum Frühstück? Was ist Ihr Lieblingsessen?', 'Chủ đề „Ăn uống“: Bữa sáng bạn ăn gì? Món ăn yêu thích của bạn là gì?'],
        ['Zum Frühstück esse ich Brot mit Käse und trinke Kaffee. Mein Lieblingsessen ist Phở, eine Nudelsuppe aus Vietnam.', 'Bữa sáng tôi ăn bánh mì với phô mai và uống cà phê. Món yêu thích của tôi là phở, một món súp mì của Việt Nam.'], ['Frühstück', 'Lieblingsessen']),
      P(['Thema „Freizeit“: Was machen Sie am Wochenende? Treiben Sie Sport?', 'Chủ đề „Thời gian rảnh“: Cuối tuần bạn làm gì? Bạn có chơi thể thao không?'],
        ['Am Samstag arbeite ich im Salon. Am Sonntag gehe ich mit meinen Kindern in den Park. Ich gehe viermal pro Woche ins Fitnessstudio.', 'Thứ Bảy tôi làm ở tiệm. Chủ nhật tôi đưa các con ra công viên. Tôi đi tập gym bốn lần một tuần.'], ['Wochenende', 'Sport']),
      P(['Thema „Wohnen“: Wo wohnen Sie? Wie ist Ihre Wohnung?', 'Chủ đề „Nhà ở“: Bạn sống ở đâu? Căn hộ của bạn thế nào?'],
        ['Ich wohne in einer Wohnung im Zentrum. Sie hat drei Zimmer, eine Küche und ein Bad. Sie ist nicht groß, aber hell.', 'Tôi sống ở một căn hộ ở trung tâm. Có ba phòng, một bếp và một phòng tắm. Không rộng nhưng sáng sủa.'], ['Wohnort', 'Zimmer']),
    ] },
    { title: { cs: 'Teil 3 – Bitten formulieren', vi: 'Phần 3 – Nhờ, đề nghị lịch sự' }, sec: 45, pool: [
      P(['Sie sind im Kurs. Es ist kalt. Bitten Sie: Fenster. – Sie brauchen einen Stift. Bitten Sie: Stift.', 'Bạn đang ở lớp, trời lạnh. Hãy nhờ: cửa sổ. – Bạn cần bút. Hãy nhờ: bút.'],
        ['Können Sie bitte das Fenster zumachen? Mir ist kalt. – Entschuldigung, haben Sie einen Stift für mich?', 'Ông/bà đóng cửa sổ giúp được không? Tôi lạnh. – Xin lỗi, ông/bà có cái bút cho tôi mượn không?'], ['Fenster', 'Stift', 'bitte']),
      P(['Sie sind im Café. Bitten Sie: Kaffee. – Sie möchten bezahlen. Bitten Sie: Rechnung.', 'Bạn ở quán cà phê. Hãy gọi: cà phê. – Bạn muốn trả tiền. Hãy xin: hóa đơn.'],
        ['Einen Kaffee mit Milch, bitte. – Ich möchte bitte bezahlen. Die Rechnung, bitte.', 'Cho tôi một cà phê sữa. – Tôi muốn thanh toán. Cho xin hóa đơn.'], ['Kaffee', 'bezahlen', 'bitte']),
    ] },
  ],
  A2: [
    { title: { cs: 'Teil 1 – Fragen zur Person', vi: 'Phần 1 – Hỏi đáp về bản thân' }, sec: 60, pool: [
      P(['Wie lange wohnen Sie schon hier? Was arbeiten Sie? Wie ist Ihre Familie?', 'Bạn sống ở đây bao lâu rồi? Bạn làm nghề gì? Gia đình bạn thế nào?'],
        ['Ich wohne seit acht Jahren hier. Ich habe einen Friseursalon, die meisten Kunden kommen aus Österreich. Ich bin verheiratet und habe drei Kinder.', 'Tôi sống ở đây tám năm rồi. Tôi có một tiệm tóc, phần lớn khách đến từ Áo. Tôi đã kết hôn và có ba con.'], ['seit', 'Arbeit', 'Familie']),
      P(['Warum lernen Sie Deutsch? Wo haben Sie Deutsch gelernt?', 'Vì sao bạn học tiếng Đức? Bạn đã học tiếng Đức ở đâu?'],
        ['Ich lerne Deutsch, weil meine Kunden aus Österreich kommen. Ich habe zuerst mit einer App gelernt und jetzt mache ich einen Kurs.', 'Tôi học tiếng Đức vì khách của tôi đến từ Áo. Lúc đầu tôi học bằng app, giờ tôi học một khóa.'], ['weil', 'Kurs', 'App']),
    ] },
    { title: { cs: 'Teil 2 – Von sich erzählen', vi: 'Phần 2 – Kể về bản thân theo chủ đề' }, sec: 90, pool: [
      P(['Erzählen Sie von Ihrem letzten Urlaub: Wohin? Mit wem? Was haben Sie gemacht? Wie war das Wetter?', 'Kể về kỳ nghỉ gần nhất: đi đâu, với ai, làm gì, thời tiết thế nào?'],
        ['Im Sommer bin ich mit meiner Familie nach Kroatien gefahren. Wir waren zwei Wochen am Meer. Wir sind viel geschwommen und haben Fisch gegessen. Das Wetter war sehr heiß.', 'Hè rồi tôi cùng gia đình đi Croatia. Chúng tôi ở biển hai tuần, bơi nhiều và ăn cá. Thời tiết rất nóng.'], ['Perfekt: bin gefahren', 'haben gemacht', 'war']),
      P(['Erzählen Sie: Wie kaufen Sie ein? Wo? Wie oft? Was kaufen Sie online?', 'Kể về việc mua sắm: ở đâu, bao lâu một lần, mua gì trên mạng?'],
        ['Ich kaufe meistens im Supermarkt ein, zweimal pro Woche. Obst und Gemüse kaufe ich am Markt. Online bestelle ich Haarfarbe und Kleidung für die Kinder.', 'Tôi thường mua ở siêu thị, mỗi tuần hai lần. Rau quả tôi mua ở chợ. Trên mạng tôi đặt thuốc nhuộm và quần áo cho con.'], ['meistens', 'pro Woche', 'online']),
    ] },
    { title: { cs: 'Teil 3 – Gemeinsam etwas planen', vi: 'Phần 3 – Cùng lên kế hoạch' }, sec: 60, pool: [
      P(['Sie möchten mit einer Freundin am Samstag ins Kino gehen. Schlagen Sie eine Zeit vor, sagen Sie, wann Sie keine Zeit haben, und einigen Sie sich.', 'Bạn muốn rủ bạn gái đi xem phim thứ Bảy. Đề xuất giờ, nói lúc nào bận, rồi thống nhất.'],
        ['Hast du am Samstag Zeit? Wir können ins Kino gehen. Am Vormittag arbeite ich bis zwei Uhr. Wie wäre es um sechs Uhr? Dann treffen wir uns um halb sechs vor dem Kino.', 'Thứ Bảy bạn rảnh không? Mình đi xem phim nhé. Buổi sáng mình làm đến hai giờ. Sáu giờ được không? Vậy năm rưỡi gặp nhau trước rạp.'], ['Wie wäre es …?', 'Ich kann nicht, weil …', 'Treffen wir uns …']),
      P(['Ihre Kollegin hat Geburtstag. Planen Sie zusammen ein Geschenk: Was? Wie viel Geld? Wer kauft es?', 'Đồng nghiệp sắp sinh nhật. Cùng lên kế hoạch quà: tặng gì, bao nhiêu tiền, ai mua?'],
        ['Was schenken wir Anna? Ich schlage einen Gutschein für eine Massage vor. Jeder zahlt zehn Euro. Ich kann den Gutschein am Freitag kaufen.', 'Mình tặng Anna gì? Mình đề nghị phiếu quà tặng mát-xa. Mỗi người góp mười euro. Thứ Sáu mình mua phiếu được.'], ['Ich schlage vor …', 'Jeder zahlt …', 'Ich kann …']),
    ] },
  ],
  B1: [
    { title: { cs: 'Teil 1 – Gemeinsam etwas planen', vi: 'Phần 1 – Cùng lên kế hoạch' }, sec: 90, pool: [
      P(['Eine Kollegin geht in Pension. Planen Sie ein Abschiedsfest: Wann und wo? Essen und Getränke? Geschenk? Wer macht was?', 'Một đồng nghiệp nghỉ hưu. Lên kế hoạch tiệc chia tay: khi nào, ở đâu, ăn uống, quà, ai làm gì?'],
        ['Ich würde vorschlagen, dass wir das Fest am Freitagabend im Salon machen, dann müssen wir nichts mieten. Beim Essen könnten wir Frühlingsrollen machen und Getränke kaufen. Als Geschenk finde ich einen Gutschein gut. Ich kümmere mich um das Essen – kannst du die Einladungen schreiben?', 'Tôi đề nghị tổ chức tối thứ Sáu ở tiệm, khỏi phải thuê chỗ. Đồ ăn có thể làm nem và mua đồ uống. Quà thì tôi thấy phiếu quà tặng hay. Tôi lo đồ ăn – bạn viết thiệp mời được không?'], ['Ich würde vorschlagen …', 'Was hältst du von …?', 'Ich kümmere mich um …']),
      P(['Ein Freund zieht um. Planen Sie die Hilfe: Wann? Auto? Wer hilft noch? Essen danach?', 'Một người bạn chuyển nhà. Lên kế hoạch giúp: khi nào, xe, ai giúp thêm, ăn gì sau đó?'],
        ['Am besten helfen wir am Samstagvormittag, da haben die meisten frei. Wir könnten einen Transporter mieten, das kostet ungefähr 80 Euro. Ich frage noch meinen Bruder. Danach bestellen wir Pizza für alle.', 'Tốt nhất là giúp sáng thứ Bảy vì đa số được nghỉ. Ta có thể thuê xe tải nhỏ, khoảng 80 euro. Tôi hỏi thêm anh trai. Xong việc ta đặt pizza cho mọi người.'], ['am besten', 'Wir könnten …', 'danach']),
    ] },
    { title: { cs: 'Teil 2 – Ein Thema präsentieren', vi: 'Phần 2 – Thuyết trình một chủ đề' }, sec: 180, pool: [
      P(['Präsentieren Sie das Thema „Online einkaufen – ja oder nein?“: 1) Thema vorstellen 2) Ihre Erfahrung 3) Situation in Ihrem Heimatland 4) Vor- und Nachteile, Ihre Meinung 5) Abschluss.', 'Thuyết trình „Mua hàng online – có hay không?“: 1) giới thiệu 2) trải nghiệm của bạn 3) tình hình ở quê 4) ưu nhược điểm, ý kiến 5) kết.'],
        ['Mein Thema ist „Online einkaufen“. Ich selbst bestelle oft Produkte für meinen Salon im Internet, weil es schnell und billiger ist. In Vietnam kaufen inzwischen sehr viele Menschen über Apps ein. Ein Vorteil ist, dass man Zeit spart. Ein Nachteil ist, dass man die Ware nicht anprobieren kann und die kleinen Geschäfte leiden. Meiner Meinung nach ist eine Mischung am besten. Danke für Ihre Aufmerksamkeit.', 'Chủ đề của tôi là mua hàng online. Bản thân tôi hay đặt hàng cho tiệm trên mạng vì nhanh và rẻ hơn. Ở Việt Nam giờ rất nhiều người mua qua app. Ưu điểm là tiết kiệm thời gian. Nhược điểm là không thử được hàng và cửa hàng nhỏ bị ảnh hưởng. Theo tôi kết hợp cả hai là tốt nhất. Cảm ơn đã lắng nghe.'], ['Mein Thema ist …', 'In meinem Heimatland …', 'Ein Vorteil / Nachteil ist …', 'Meiner Meinung nach …']),
      P(['Präsentieren Sie das Thema „Kinder und Handy“: 1) Thema 2) Ihre Erfahrung 3) Heimatland 4) Vor- und Nachteile, Meinung 5) Abschluss.', 'Thuyết trình „Trẻ em và điện thoại“: 1) chủ đề 2) trải nghiệm 3) ở quê 4) ưu nhược, ý kiến 5) kết.'],
        ['Ich spreche heute über Kinder und Handys. Meine drei Kinder möchten natürlich alle ein Handy haben. In Vietnam haben schon viele Grundschüler ein Smartphone. Positiv ist, dass Eltern ihre Kinder erreichen können. Negativ ist, dass Kinder zu viel spielen und weniger schlafen. Ich finde, ein Handy ist ab zwölf Jahren in Ordnung, aber mit klaren Regeln. Vielen Dank.', 'Hôm nay tôi nói về trẻ em và điện thoại. Ba đứa con tôi đứa nào cũng muốn có điện thoại. Ở Việt Nam nhiều học sinh tiểu học đã có smartphone. Mặt tốt là bố mẹ liên lạc được với con. Mặt xấu là trẻ chơi quá nhiều và ngủ ít hơn. Tôi thấy từ 12 tuổi có điện thoại là được, nhưng phải có quy tắc rõ ràng. Cảm ơn.'], ['Ich spreche heute über …', 'Positiv / Negativ ist …', 'Ich finde …']),
    ] },
    { title: { cs: 'Teil 3 – Über das Thema sprechen', vi: 'Phần 3 – Trả lời câu hỏi về bài thuyết trình' }, sec: 60, pool: [
      P(['Die Prüferin fragt: „Welches Argument ist für Sie persönlich am wichtigsten – und warum?“', 'Giám khảo hỏi: „Với cá nhân bạn, lý lẽ nào quan trọng nhất – vì sao?“'],
        ['Für mich ist das wichtigste Argument die Zeit. Als Selbstständige habe ich wenig Freizeit, deshalb ist mir alles wichtig, was mir Zeit spart und mehr Stunden mit meiner Familie bringt.', 'Với tôi lý lẽ quan trọng nhất là thời gian. Là người tự kinh doanh tôi ít thời gian rảnh, nên điều gì giúp tiết kiệm thời gian và cho tôi thêm giờ bên gia đình đều quan trọng.'], ['Für mich ist … am wichtigsten', 'deshalb']),
      P(['Der Prüfer fragt: „Wie wird sich die Situation in zehn Jahren entwickeln, was meinen Sie?“', 'Giám khảo hỏi: „Theo bạn mười năm nữa tình hình sẽ thay đổi thế nào?“'],
        ['Ich glaube, dass die Digitalisierung weiter zunimmt. Trotzdem werden die Menschen den persönlichen Kontakt nicht verlieren wollen, deshalb wird es immer eine Mischung geben.', 'Tôi nghĩ số hóa sẽ còn tăng. Dù vậy người ta sẽ không muốn mất tiếp xúc trực tiếp, nên lúc nào cũng sẽ có sự kết hợp.'], ['Ich glaube, dass …', 'Trotzdem …']),
    ] },
  ],
  B2: [
    { title: { cs: 'Teil 1 – Vortrag halten', vi: 'Phần 1 – Trình bày quan điểm (bài nói dài)' }, sec: 180, pool: [
      P(['Halten Sie einen Vortrag zum Thema „Sollen Geschäfte auch am Sonntag öffnen?“ Nennen Sie Argumente dafür und dagegen und Ihre eigene Meinung.', 'Trình bày chủ đề „Cửa hàng có nên mở Chủ nhật?“: nêu lý lẽ ủng hộ, phản đối và ý kiến của bạn.'],
        ['In meinem Vortrag geht es um die Frage, ob Geschäfte am Sonntag öffnen sollten. Befürworter argumentieren, dass Berufstätige unter der Woche kaum Zeit zum Einkaufen haben und der Handel mehr Umsatz macht. Dagegen spricht, dass Angestellte einen gemeinsamen freien Tag mit der Familie brauchen. In Österreich sind die meisten Geschäfte am Sonntag geschlossen, in Tschechien dagegen geöffnet. Als Selbstständige sehe ich beide Seiten, dennoch halte ich einen Ruhetag für wichtig, weil Erholung langfristig die Arbeitsqualität steigert.', 'Bài nói của tôi về việc cửa hàng có nên mở Chủ nhật. Người ủng hộ cho rằng người đi làm hầu như không có thời gian mua sắm trong tuần và ngành bán lẻ có thêm doanh thu. Phản đối thì cho rằng nhân viên cần một ngày nghỉ chung với gia đình. Ở Áo đa số cửa hàng đóng Chủ nhật, còn ở Séc thì mở. Là người tự kinh doanh tôi hiểu cả hai phía, dù vậy tôi cho rằng một ngày nghỉ là quan trọng vì nghỉ ngơi lâu dài giúp nâng chất lượng công việc.'], ['In meinem Vortrag geht es um …', 'Befürworter argumentieren …', 'Dagegen spricht …', 'dennoch halte ich … für …']),
      P(['Halten Sie einen Vortrag zum Thema „Homeoffice – Zukunft der Arbeit?“ Vor- und Nachteile, Beispiele, Ihre Meinung.', 'Trình bày „Làm việc tại nhà – tương lai của công việc?“: ưu nhược, ví dụ, ý kiến của bạn.'],
        ['Seit der Pandemie arbeiten viele Menschen zumindest teilweise von zu Hause. Ein großer Vorteil ist, dass der Arbeitsweg wegfällt und man Familie und Beruf besser vereinbaren kann. Allerdings fehlt oft der persönliche Kontakt zu Kollegen, und manche Menschen können Arbeit und Freizeit schlecht trennen. In Berufen wie meinem ist Homeoffice natürlich unmöglich. Meiner Ansicht nach ist ein Modell mit zwei oder drei Tagen im Büro der beste Kompromiss.', 'Từ đại dịch, nhiều người làm việc ít nhất một phần tại nhà. Ưu điểm lớn là không phải đi lại và dễ cân bằng gia đình với công việc. Tuy nhiên thường thiếu tiếp xúc trực tiếp với đồng nghiệp, và có người khó tách công việc khỏi thời gian rảnh. Với nghề như của tôi thì tất nhiên không thể làm tại nhà. Theo tôi, mô hình hai hoặc ba ngày ở văn phòng là thỏa hiệp tốt nhất.'], ['Ein großer Vorteil ist …', 'Allerdings …', 'Meiner Ansicht nach …']),
    ] },
    { title: { cs: 'Teil 2 – Diskussion', vi: 'Phần 2 – Thảo luận, phản biện' }, sec: 120, pool: [
      P(['Ihr Gesprächspartner sagt: „Wer in Österreich lebt, muss perfekt Deutsch sprechen, sonst bekommt er keine Arbeit.“ Reagieren Sie, widersprechen Sie höflich und begründen Sie Ihre Position.', 'Người đối thoại nói: „Ai sống ở Áo phải nói tiếng Đức hoàn hảo, nếu không sẽ không có việc.“ Hãy phản hồi, phản bác lịch sự và lập luận.'],
        ['Da muss ich Ihnen teilweise widersprechen. Natürlich sind gute Deutschkenntnisse wichtig, besonders im Kundenkontakt. Aber „perfekt“ ist eine zu hohe Erwartung – viele Fachkräfte arbeiten erfolgreich mit B1 oder B2 und lernen im Beruf weiter. Entscheidend ist meiner Meinung nach die Bereitschaft, sich zu verbessern.', 'Ở điểm này tôi phải phản bác ông một phần. Tất nhiên tiếng Đức tốt là quan trọng, nhất là khi tiếp khách. Nhưng „hoàn hảo“ là kỳ vọng quá cao – nhiều người lao động có tay nghề làm việc tốt với trình độ B1 hay B2 và tiếp tục học trong công việc. Theo tôi điều quyết định là tinh thần chịu cải thiện.'], ['Da muss ich widersprechen …', 'Natürlich …, aber …', 'Entscheidend ist …']),
      P(['Diskutieren Sie: „Sollte Fleisch teurer werden, um das Klima zu schützen?“ Reagieren Sie auf das Gegenargument „Dann können sich arme Familien kein Fleisch mehr leisten.“', 'Thảo luận: „Có nên tăng giá thịt để bảo vệ khí hậu?“ Phản hồi lập luận „Vậy gia đình nghèo không mua nổi thịt nữa.“'],
        ['Das ist ein berechtigter Einwand. Man könnte die zusätzlichen Einnahmen aber nutzen, um Familien mit wenig Geld zu unterstützen. Außerdem müssen wir nicht jeden Tag Fleisch essen – in der vietnamesischen Küche gibt es viele Gerichte mit Gemüse und Tofu. Insgesamt bin ich dafür, wenn der Staat einen sozialen Ausgleich schafft.', 'Đó là phản bác có cơ sở. Nhưng có thể dùng khoản thu thêm để hỗ trợ gia đình ít tiền. Hơn nữa không cần ăn thịt mỗi ngày – ẩm thực Việt có nhiều món rau và đậu phụ. Nhìn chung tôi ủng hộ nếu nhà nước có bù đắp xã hội.'], ['Das ist ein berechtigter Einwand.', 'Man könnte …', 'Insgesamt bin ich dafür, wenn …']),
    ] },
    { title: { cs: 'Teil 3 – Fragen der Prüfer', vi: 'Phần 3 – Trả lời câu hỏi thêm của giám khảo' }, sec: 60, pool: [
      P(['„Welche Rolle spielt die Sprache für die Integration in Ihrem Alltag?“', '„Ngôn ngữ đóng vai trò gì trong việc hội nhập trong cuộc sống hằng ngày của bạn?“'],
        ['Für mich ist die Sprache der Schlüssel. Seit ich besser Deutsch spreche, verstehe ich meine Kundinnen besser, kann Termine selbst ausmachen und fühle mich bei Behörden sicherer.', 'Với tôi ngôn ngữ là chìa khóa. Từ khi nói tiếng Đức tốt hơn, tôi hiểu khách hơn, tự đặt lịch hẹn được và thấy tự tin hơn ở cơ quan nhà nước.'], ['der Schlüssel', 'seit']),
      P(['„Wie stellen Sie sich Ihr Berufsleben in zehn Jahren vor?“', '„Bạn hình dung công việc của mình mười năm nữa thế nào?“'],
        ['In zehn Jahren möchte ich mehrere Salons haben, die auch ohne mich gut laufen. Dafür muss ich jetzt in gute Mitarbeiter und Weiterbildung investieren.', 'Mười năm nữa tôi muốn có nhiều tiệm chạy tốt cả khi không có tôi. Vì vậy bây giờ tôi phải đầu tư vào nhân viên giỏi và đào tạo.'], ['möchte', 'Dafür muss ich …']),
    ] },
  ],
}

// ---------- Tiếng Anh ----------
const EN: Record<Cefr, SpeakPart[]> = {
  A1: [
    { title: { cs: 'Part 1 – Introduce yourself', vi: 'Phần 1 – Giới thiệu bản thân' }, sec: 60, pool: [
      P(['Tell me about yourself.', 'Hãy giới thiệu về bản thân.'],
        ['My name is Lan Nguyen. I’m 36 and I’m from Vietnam. I live in Vyšší Brod in the Czech Republic. I’m a hairdresser. I like cooking and walking.', 'Tôi tên Lan Nguyễn, 36 tuổi, đến từ Việt Nam, sống ở Vyšší Brod, Cộng hòa Séc. Tôi là thợ làm tóc. Tôi thích nấu ăn và đi bộ.'], ['name', 'age', 'country', 'home', 'job', 'hobbies']),
    ] },
    { title: { cs: 'Part 2 – Answer questions', vi: 'Phần 2 – Trả lời câu hỏi' }, sec: 60, pool: [
      P(['What do you usually eat for breakfast? What is your favourite food?', 'Bạn thường ăn sáng gì? Món ăn yêu thích của bạn là gì?'],
        ['I usually have bread and coffee for breakfast. My favourite food is pho, a Vietnamese noodle soup.', 'Tôi thường ăn bánh mì và uống cà phê buổi sáng. Món yêu thích của tôi là phở, món súp mì Việt Nam.'], ['usually', 'favourite']),
      P(['What do you do at the weekend? Who do you spend it with?', 'Cuối tuần bạn làm gì? Bạn ở cùng ai?'],
        ['On Saturday I work in the salon. On Sunday I stay at home with my family and we go to the park.', 'Thứ Bảy tôi làm ở tiệm. Chủ nhật tôi ở nhà với gia đình và chúng tôi ra công viên.'], ['on Saturday', 'with my family']),
    ] },
    { title: { cs: 'Part 3 – Ask for things', vi: 'Phần 3 – Nhờ / hỏi xin lịch sự' }, sec: 45, pool: [
      P(['You are in a café. Order a drink and ask for the bill.', 'Bạn ở quán cà phê. Gọi đồ uống và xin hóa đơn.'],
        ['Can I have a cup of tea, please? … Could I have the bill, please?', 'Cho tôi một tách trà. … Cho tôi xin hóa đơn.'], ['Can I have …, please?', 'the bill']),
      P(['You are in a shop. Ask for a smaller size and ask the price.', 'Bạn ở cửa hàng. Hỏi cỡ nhỏ hơn và hỏi giá.'],
        ['Excuse me, have you got this in a smaller size? How much is it?', 'Xin lỗi, cái này có cỡ nhỏ hơn không? Giá bao nhiêu?'], ['smaller size', 'How much …?']),
    ] },
  ],
  A2: [
    { title: { cs: 'Part 1 – Personal questions', vi: 'Phần 1 – Câu hỏi về bản thân' }, sec: 60, pool: [
      P(['How long have you lived here? What do you do? Tell me about your family.', 'Bạn sống ở đây bao lâu? Bạn làm nghề gì? Kể về gia đình bạn.'],
        ['I’ve lived here for eight years. I have my own hair salon and most of my customers are from Austria. I’m married and I’ve got three children.', 'Tôi sống ở đây tám năm rồi. Tôi có tiệm tóc riêng, đa số khách đến từ Áo. Tôi đã có gia đình và ba con.'], ['for … years', 'my own', 'I’ve got']),
      P(['Why are you learning English? How do you practise?', 'Vì sao bạn học tiếng Anh? Bạn luyện tập thế nào?'],
        ['I’m learning English because I want to travel and talk to tourists. I practise every evening with an app and I watch videos in English.', 'Tôi học tiếng Anh vì muốn đi du lịch và nói chuyện với khách du lịch. Tối nào tôi cũng luyện bằng app và xem video tiếng Anh.'], ['because', 'every evening']),
    ] },
    { title: { cs: 'Part 2 – Talk about an experience', vi: 'Phần 2 – Kể một trải nghiệm' }, sec: 90, pool: [
      P(['Tell me about your last holiday: Where did you go? Who with? What did you do? What was the weather like?', 'Kể về kỳ nghỉ gần nhất: đi đâu, với ai, làm gì, thời tiết thế nào?'],
        ['Last summer I went to Croatia with my family. We stayed by the sea for two weeks. We swam a lot and ate fresh fish. The weather was very hot and sunny.', 'Hè năm ngoái tôi đi Croatia với gia đình. Chúng tôi ở biển hai tuần, bơi nhiều và ăn cá tươi. Thời tiết rất nóng và nắng.'], ['went', 'stayed', 'was']),
      P(['Talk about a special day you remember: When was it? What happened? How did you feel?', 'Kể về một ngày đặc biệt bạn nhớ: khi nào, chuyện gì xảy ra, bạn cảm thấy thế nào?'],
        ['The day I opened my salon was very special. It was in 2018. A lot of friends came and we had a small party. I was nervous but very happy.', 'Ngày tôi mở tiệm rất đặc biệt, năm 2018. Nhiều bạn bè đến và chúng tôi làm một bữa tiệc nhỏ. Tôi hồi hộp nhưng rất vui.'], ['It was …', 'I felt / I was …']),
    ] },
    { title: { cs: 'Part 3 – Plan something together', vi: 'Phần 3 – Cùng lên kế hoạch' }, sec: 60, pool: [
      P(['You and a friend want to go to the cinema on Saturday. Suggest a time, say when you are busy and agree.', 'Bạn và bạn mình muốn đi xem phim thứ Bảy. Đề xuất giờ, nói lúc bận và thống nhất.'],
        ['Are you free on Saturday? Shall we go to the cinema? I work until two, so how about six o’clock? Great, let’s meet outside the cinema at half past five.', 'Thứ Bảy bạn rảnh không? Đi xem phim nhé? Mình làm đến hai giờ, vậy sáu giờ thì sao? Tốt, năm rưỡi gặp trước rạp nhé.'], ['Shall we …?', 'How about …?', 'Let’s …']),
      P(['A colleague is leaving. Plan a present together: what, how much, who buys it.', 'Một đồng nghiệp sắp nghỉ việc. Cùng chọn quà: tặng gì, bao nhiêu tiền, ai mua.'],
        ['What shall we get for Anna? Why don’t we buy her a voucher for a spa? Everyone could pay ten euros. I can buy it on Friday.', 'Mình tặng Anna gì nhỉ? Sao không mua phiếu đi spa? Mỗi người góp mười euro. Thứ Sáu mình mua được.'], ['Why don’t we …?', 'could', 'I can …']),
    ] },
  ],
  B1: [
    { title: { cs: 'Part 1 – Personal questions', vi: 'Phần 1 – Câu hỏi về bản thân' }, sec: 60, pool: [
      P(['What do you enjoy most about your job? Is there anything you would like to change?', 'Bạn thích nhất điều gì trong công việc? Có gì bạn muốn thay đổi không?'],
        ['What I enjoy most is seeing happy customers when they look in the mirror. If I could change something, I would work fewer hours on Saturdays.', 'Điều tôi thích nhất là thấy khách vui khi soi gương. Nếu được thay đổi, tôi muốn làm ít giờ hơn vào thứ Bảy.'], ['What I enjoy most is …', 'If I could …, I would …']),
      P(['How has your life changed since you moved abroad?', 'Cuộc sống của bạn thay đổi thế nào từ khi ra nước ngoài?'],
        ['My life has changed a lot. I’ve learned new languages, I’ve started my own business and I’ve become more independent. However, I miss my parents and Vietnamese food.', 'Cuộc sống tôi thay đổi nhiều. Tôi đã học ngôn ngữ mới, mở doanh nghiệp riêng và tự lập hơn. Tuy vậy tôi nhớ bố mẹ và đồ ăn Việt.'], ['has changed', 'I’ve become', 'However']),
    ] },
    { title: { cs: 'Part 2 – Describe a photo', vi: 'Phần 2 – Mô tả một bức ảnh' }, sec: 60, pool: [
      P(['Describe a photo of a busy hair salon: who you can see, what they are doing, where it is, how they feel.', 'Mô tả bức ảnh một tiệm tóc đông khách: thấy ai, họ đang làm gì, ở đâu, cảm xúc thế nào.'],
        ['In this photo I can see a busy hair salon. On the left a hairdresser is cutting a woman’s hair. In the background two customers are waiting and one of them is looking at her phone. It seems to be a Saturday morning, and everyone looks relaxed.', 'Trong ảnh tôi thấy một tiệm tóc đông khách. Bên trái một thợ đang cắt tóc cho một phụ nữ. Phía sau có hai khách đang chờ, một người nhìn điện thoại. Có vẻ là sáng thứ Bảy và mọi người trông thoải mái.'], ['In this photo I can see …', 'On the left / In the background', 'It seems …']),
      P(['Describe a photo of a family having a picnic in a park.', 'Mô tả bức ảnh một gia đình đi dã ngoại trong công viên.'],
        ['This photo shows a family having a picnic in a park. The parents are sitting on a blanket and the children are playing with a ball. There is a lot of food, like sandwiches and fruit. The weather looks sunny and warm, so I think it’s summer.', 'Bức ảnh cho thấy một gia đình dã ngoại trong công viên. Bố mẹ ngồi trên tấm thảm, bọn trẻ chơi bóng. Có nhiều đồ ăn như bánh mì kẹp và hoa quả. Trời có vẻ nắng ấm nên tôi nghĩ là mùa hè.'], ['This photo shows …', 'There is / There are …', 'I think …']),
    ] },
    { title: { cs: 'Part 3 – Discuss a topic', vi: 'Phần 3 – Thảo luận một chủ đề' }, sec: 90, pool: [
      P(['Is it better to shop online or in real shops? Give reasons and examples.', 'Mua sắm online hay ở cửa hàng tốt hơn? Nêu lý do và ví dụ.'],
        ['In my opinion, both have advantages. Online shopping is quicker and often cheaper – I order products for my salon online. On the other hand, in a real shop you can try things on and get advice. So for clothes I prefer real shops.', 'Theo tôi cả hai đều có ưu điểm. Mua online nhanh hơn và thường rẻ hơn – tôi đặt hàng cho tiệm trên mạng. Mặt khác, ở cửa hàng thật có thể thử đồ và được tư vấn. Vì vậy quần áo thì tôi thích mua ở cửa hàng.'], ['In my opinion …', 'On the other hand …', 'So …']),
      P(['Should children learn two foreign languages at primary school? Why or why not?', 'Trẻ em có nên học hai ngoại ngữ ở tiểu học không? Vì sao?'],
        ['I think it’s a good idea because young children learn languages easily. My children speak Vietnamese, Czech and some English. However, it can be stressful if they have too much homework, so lessons should be fun.', 'Tôi nghĩ đó là ý hay vì trẻ nhỏ học ngôn ngữ dễ. Con tôi nói tiếng Việt, tiếng Séc và một ít tiếng Anh. Tuy nhiên có thể gây áp lực nếu bài tập quá nhiều, nên giờ học cần vui.'], ['I think …, because …', 'However …']),
    ] },
  ],
  B2: [
    { title: { cs: 'Part 1 – Long turn', vi: 'Phần 1 – Nói dài về một chủ đề' }, sec: 120, pool: [
      P(['Talk about the advantages and disadvantages of running your own business compared with being an employee.', 'Nói về ưu nhược điểm của việc tự kinh doanh so với làm thuê.'],
        ['Running your own business gives you freedom – you make the decisions and the profit is yours. Having said that, you also carry all the risks, and in my experience you rarely switch off completely. Employees, on the other hand, enjoy a stable income and paid holidays. Personally, I wouldn’t swap, but I would advise anyone to build up savings before starting out.', 'Tự kinh doanh cho bạn tự do – bạn quyết định và lợi nhuận là của bạn. Dù vậy bạn cũng gánh mọi rủi ro, và theo kinh nghiệm của tôi hiếm khi được nghỉ ngơi hoàn toàn. Ngược lại, người làm thuê có thu nhập ổn định và nghỉ phép có lương. Cá nhân tôi sẽ không đổi, nhưng tôi khuyên ai cũng nên có tiền tiết kiệm trước khi bắt đầu.'], ['Having said that …', 'on the other hand', 'Personally, I …']),
      P(['Talk about how technology has changed the way people work.', 'Nói về việc công nghệ đã thay đổi cách mọi người làm việc thế nào.'],
        ['Technology has transformed work in many ways. Online booking, card payments and social media have made small businesses like mine far more efficient. Nevertheless, people are expected to be available all the time, which can lead to stress. I believe we need clear boundaries between work and private life.', 'Công nghệ đã biến đổi công việc theo nhiều cách. Đặt lịch online, thanh toán thẻ và mạng xã hội giúp doanh nghiệp nhỏ như của tôi hiệu quả hơn nhiều. Tuy vậy người ta bị kỳ vọng lúc nào cũng phải liên lạc được, dễ gây căng thẳng. Tôi tin chúng ta cần ranh giới rõ giữa công việc và đời tư.'], ['has transformed', 'Nevertheless', 'I believe …']),
    ] },
    { title: { cs: 'Part 2 – Discussion', vi: 'Phần 2 – Thảo luận, phản biện' }, sec: 120, pool: [
      P(['Your partner says: “Immigrants should only be allowed to stay if they speak the language perfectly.” Respond politely, disagree and support your view.', 'Người đối thoại nói: „Người nhập cư chỉ nên được ở lại nếu nói tiếng bản xứ hoàn hảo.“ Phản hồi lịch sự, phản bác và lập luận.'],
        ['I see your point, but I’m afraid I can’t agree. Language skills are obviously essential, yet “perfect” is an unrealistic standard – many native speakers aren’t perfect either. What matters more is whether people are willing to learn and contribute to society.', 'Tôi hiểu ý anh, nhưng e là tôi không đồng ý. Kỹ năng ngôn ngữ dĩ nhiên rất cần, nhưng „hoàn hảo“ là chuẩn không thực tế – nhiều người bản xứ cũng không hoàn hảo. Điều quan trọng hơn là người ta có chịu học và đóng góp cho xã hội hay không.'], ['I see your point, but …', 'yet', 'What matters more is …']),
      P(['Discuss: “Shops should be closed on Sundays.” React to the argument “People who work all week need Sundays to shop.”', 'Thảo luận: „Cửa hàng nên đóng cửa Chủ nhật.“ Phản hồi lập luận „Người đi làm cả tuần cần Chủ nhật để mua sắm.“'],
        ['That’s a fair point. On the other hand, shop staff also have families and deserve a day off. Longer opening hours on weekdays or online shopping could be a reasonable compromise.', 'Lập luận đó có lý. Mặt khác, nhân viên bán hàng cũng có gia đình và xứng đáng có ngày nghỉ. Mở cửa muộn hơn ngày thường hoặc mua online có thể là thỏa hiệp hợp lý.'], ['That’s a fair point.', 'could be a reasonable compromise']),
    ] },
    { title: { cs: 'Part 3 – Examiner’s questions', vi: 'Phần 3 – Câu hỏi thêm của giám khảo' }, sec: 60, pool: [
      P(['“What role does language play in feeling at home in a new country?”', '„Ngôn ngữ đóng vai trò gì để thấy như ở nhà tại một đất nước mới?“'],
        ['I’d say language is the key. Once you can follow the news and chat with neighbours, you stop feeling like a guest.', 'Tôi cho rằng ngôn ngữ là chìa khóa. Khi theo dõi được tin tức và trò chuyện được với hàng xóm, bạn không còn thấy mình là khách nữa.'], ['I’d say …', 'Once you …']),
      P(['“Where do you see yourself in ten years?”', '„Mười năm nữa bạn thấy mình ở đâu?“'],
        ['Ideally, I’ll have several salons that run smoothly without me, so that I can spend more time with my family.', 'Lý tưởng là tôi có vài tiệm vận hành trơn tru không cần tôi, để tôi dành nhiều thời gian hơn cho gia đình.'], ['Ideally, I’ll …', 'so that']),
    ] },
  ],
}

// ---------- Tiếng Séc: dựng từ kho câu nói có sẵn (Mluvení) ----------
const fromBank = (lv: Cefr): SpeakPart[] => {
  const all = PRODUCE.cs.speak
  const pick = (kind: 'q' | 'sit', l: Cefr) => all.filter((t) => t.kind === kind && t.level === l).map((t) => ({ q: t.q, model: t.model }))
  const lower: Cefr = lv === 'A1' ? 'A1' : lv === 'A2' ? 'A1' : lv === 'B1' ? 'A2' : 'B1'
  return [
    { title: { cs: '1. část – Otázky o vás', vi: 'Phần 1 – Câu hỏi về bản thân' }, sec: 45, pool: pick('q', lower) },
    { title: { cs: '2. část – Odpovězte na otázku', vi: 'Phần 2 – Trả lời câu hỏi' }, sec: 60, pool: pick('q', lv) },
    { title: { cs: '3. část – Situace', vi: 'Phần 3 – Tình huống' }, sec: 60, pool: pick('sit', lv) },
  ]
}
const CS: Record<Cefr, SpeakPart[]> = { A1: fromBank('A1'), A2: fromBank('A2'), B1: fromBank('B1'), B2: fromBank('B2') }

export const EXAM_SPEAK: Record<CourseId, Record<Cefr, SpeakPart[]>> = { cs: CS, en: EN, de: DE }

// mã đề (a1 · en-b1 · de-b2 …) → trình độ; reálie không có phần nói
export const examLevel = (id: string): Cefr | null => { const m = /(?:^|-)(a1|a2|b1|b2)$/.exec(id); return m ? (m[1].toUpperCase() as Cefr) : null }

// một lần thi nói: mỗi phần chọn ngẫu nhiên 1 đề
export const buildSpeakExam = (c: CourseId, lv: Cefr, rnd: () => number = Math.random): ExamSpeakItem[] =>
  EXAM_SPEAK[c][lv].filter((p) => p.pool.length).map((p) => ({ title: p.title, sec: p.sec, ...p.pool[Math.floor(rnd() * p.pool.length)] }))

