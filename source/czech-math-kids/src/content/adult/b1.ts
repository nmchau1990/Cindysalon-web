// B1 – Mức thi quốc tịch: các cách, thể động từ, câu điều kiện, câu ghép, thư chính thức,
// kinh doanh – thuế, xã hội. Bài reálie nằm ở realie.ts.
import { adultLesson } from './engine'

const cases = adultLesson({
  id: 'czb1-cases', cefr: 'B1', icon: '🧩', title: { cs: 'Pády: genitiv, dativ, instrumentál', vi: 'Cách 2, 3, 7 và bảng 7 cách' },
  theory: [
    { cs: '1. kdo, co · 2. koho, čeho · 3. komu, čemu · 4. koho, co · 5. oslovení · 6. o kom, o čem · 7. kým, čím', vi: '7 cách và câu hỏi của chúng. Nhận ra cách nhờ giới từ và động từ đứng trước.' },
    { cs: '2. pád: bez, do, z, od, u, kromě, vedle, během · Nemám čas.', vi: 'Cách 2: sau giới từ bez (không có), do (vào/đến), z (từ), od (từ ai), u (ở gần/ở nhà ai)… và sau phủ định/số lượng: hodně lidí, pět korun.' },
    { cs: '3. pád: k, proti, kvůli, díky · Pomáhám mámě.', vi: 'Cách 3: k (đến chỗ ai), kvůli (vì), díky (nhờ), proti (chống); động từ: pomáhat, dát, poslat, volat, věřit + komu.' },
    { cs: '7. pád: s, za, před, pod, nad, mezi · Jedu s manželem.', vi: 'Cách 7: s (với), před (trước), za (sau), pod (dưới), nad (trên), mezi (giữa); phương tiện: autem, vlakem; nghề: Je kadeřnicí.' },
    { cs: 'žena: ženy (2.), ženě (3.), ženu (4.), ženou (7.)', vi: 'Giống cái -a: 2. -y, 3./6. -e/ě, 4. -u, 7. -ou.' },
    { cs: 'pan: pana (2.), panovi (3.), pana (4.), panem (7.)', vi: 'Giống đực chỉ người: 2. -a, 3./6. -ovi, 7. -em.' },
  ],
  phrases: [
    { cs: 'Bez povolení k pobytu nemůžete pracovat.', vi: 'Không có giấy phép cư trú thì không được làm việc.' },
    { cs: 'Kvůli nemoci jsem nepřišel.', vi: 'Vì bệnh nên tôi không đến.' },
    { cs: 'Zavolám panu řediteli.', vi: 'Tôi sẽ gọi cho ông giám đốc.' },
    { cs: 'Mluvila jsem s paní učitelkou.', vi: 'Tôi đã nói chuyện với cô giáo.' },
  ],
  remember: { cs: 'bez/do/z/u + 2 · k/kvůli + 3 · s/před/za + 7', vi: 'Giới từ quyết định cách. Học giới từ kèm ví dụ.' },
  tip: 'Học theo cụm cố định thay vì học bảng: „bez cukru, do práce, z Vietnamu, u lékaře, k lékaři, s manželem, před domem“.',
  mistakes: ['„Jdu k lékař“ → đúng „Jdu k lékaři“.', '„Kvůli nemoc“ → đúng „Kvůli nemoci“.'],
}, `
# words
bez | không có (+ cách 2)
kromě | ngoài, trừ (+ 2)
během | trong suốt (+ 2)
podle | theo (+ 2)
kvůli | vì, do (+ 3)
díky | nhờ (+ 3)
proti | chống lại (+ 3)
vedle | bên cạnh (+ 2)
u | ở chỗ, ở gần (+ 2)
k | đến chỗ (+ 3)
naproti | đối diện (+ 3)
mezi | giữa (+ 7)
pod | dưới (+ 7)
nad | trên (+ 7)
před | trước (+ 7)
za | sau, phía sau (+ 7)
pomáhat | giúp (+ 3)
věřit | tin (+ 3)
patřit | thuộc về (+ 3)
bát se | sợ (+ 2)
zúčastnit se | tham gia (+ 2)
starat se o | chăm lo cho (+ 4)
souhlasit s | đồng ý với (+ 7)
seznámit se s | làm quen với (+ 7)
rozumět | hiểu (+ 3)
# easy
Kávu piju bez ___. (cukr) | Tôi uống cà phê không ___. | cukru | cukr; cukrem | bez + 2.
Jedu do ___. (Praha) | Tôi đi Praha. | Prahy | Praha; Praze | do + 2.
Jsem z ___. (Vietnam) | Tôi đến từ Việt Nam. | Vietnamu | Vietnam; Vietnamem | z + 2.
Jdu k ___. (lékař) | Tôi đi đến bác sĩ. | lékaři | lékař; lékařem | k + 3.
Jedu s ___. (manžel) | Tôi đi cùng chồng. | manželem | manžel; manželovi | s + 7.
Auto stojí před ___. (dům) | Xe đậu trước nhà. | domem | dům; domu | před + 7.
Byl jsem u ___. (zubař) | Tôi đã ở chỗ nha sĩ. | zubaře | zubař; zubařem | u + 2.
Pomáhám ___. (máma) | Tôi giúp mẹ. | mámě | máma; mámu | pomáhat + 3.
Kvůli ___ nepřišel. (nemoc) | Vì ___ anh ấy không đến. | nemoci | nemoc; nemocí | kvůli + 3.
Mluvím s ___. (učitelka) | Tôi nói chuyện với cô giáo. | učitelkou | učitelka; učitelce | s + 7: -ou.
# medium
Zavolám ___. (pan ředitel) | Tôi gọi cho ông giám đốc. | panu řediteli | pan ředitel; pana ředitele | volat + 3.
Mám strach ze ___. (zkouška) | Tôi sợ kỳ thi. | zkoušky | zkouška; zkouškou | z/ze + cách 2.
Bojím se ___. (pes) | Tôi sợ chó. | psa | pes; psem | bát se + 2: psa.
Zúčastnil jsem se ___. (kurz) | Tôi đã tham gia khóa học. | kurzu | kurz; kurzem | zúčastnit se + 2.
Souhlasím s ___. (vy) | Tôi đồng ý với anh/chị. | vámi | vás; vám | s + 7: vámi.
Ta taška patří ___. (moje žena) | Cái túi đó là của vợ tôi. | mé ženě | moje žena; mou ženu | patřit + 3.
Podle ___ musíte přijít osobně. (zákon) | Theo luật, phải đến trực tiếp. | zákona | zákon; zákonem | podle + 2.
Díky ___ jsem našel práci. (kamarád) | Nhờ bạn mà tôi tìm được việc. | kamarádovi | kamarád; kamarádem | díky + 3.
Loni se stal ___. (ředitel) | Năm ngoái anh ấy trở thành giám đốc. | ředitelem | ředitel; řediteli | stát se + cách 7.
Bydlíme mezi ___ a školou. (nádraží) | Chúng tôi sống giữa nhà ga và trường. | nádražím | nádraží; nádraží do | mezi + 7.
# hard
Vyberte správnou větu. | Chọn câu đúng. | Během dovolené jsme byli u moře. | Během dovolená jsme byli u moře.; Během dovolenou jsme byli u moře. | během + 2: dovolené.
Vyberte správnou větu. | Chọn câu đúng. | Kromě češtiny mluví i německy. | Kromě čeština mluví i německy.; Kromě češtinou mluví i německy. | kromě + 2.
Vyberte správnou větu. | Chọn câu đúng. | Starám se o nemocnou babičku. | Starám se o nemocná babička.; Starám se o nemocné babičce. | starat se o + 4.
Ve kterém pádu je „dětem“? „Dal jsem dětem dárky.“ | „dětem“ ở cách mấy? | 3. pád | 4. pád; 7. pád | Dát komu → cách 3.
Ve kterém pádu je „autem“? „Jedu autem.“ | „autem“ ở cách mấy? | 7. pád | 3. pád; 2. pád | Čím? → cách 7.
Doplňte: Bydlím naproti ___. (pošta) | Tôi ở đối diện bưu điện. | poště | pošty; poštou | naproti + 3.
# listen
Kvůli sněhu přijel autobus o půl hodiny později. | Proč přijel autobus později? | Tại sao xe buýt đến muộn? | kvůli sněhu | kvůli nehodě; kvůli stávce | sníh = tuyết. | Vì tuyết, xe buýt đến muộn nửa tiếng.
Bez potvrzení od zaměstnavatele vám žádost nepřijmeme. | Co potřebuje? | Cần gì? | potvrzení od zaměstnavatele | potvrzení od lékaře; nájemní smlouvu | bez potvrzení = thiếu xác nhận. | Không có xác nhận của chủ lao động, chúng tôi không nhận đơn.
Díky kurzu češtiny jsem udělala zkoušku napoprvé. | Co jí pomohlo? | Điều gì đã giúp cô ấy? | kurz češtiny | kamarádka; internet | díky kurzu. | Nhờ khóa tiếng Séc, tôi thi đỗ ngay lần đầu.
Klíče jsou pod rohožkou před dveřmi. | Kde jsou klíče? | Chìa khóa ở đâu? | pod rohožkou | na stole; za dveřmi | pod rohožkou = dưới thảm chùi chân. | Chìa khóa để dưới tấm thảm chùi chân trước cửa.
Mluvil jsem s panem Novákem o smlouvě. | S kým mluvil? | Đã nói chuyện với ai? | s panem Novákem | s paní Novákovou; s ředitelem | s panem Novákem. | Tôi đã nói chuyện với ông Novák về hợp đồng.
`)

const aspect = adultLesson({
  id: 'czb1-aspect', cefr: 'B1', icon: '🔁', title: { cs: 'Vid: dělat × udělat', vi: 'Thể động từ: chưa hoàn thành × hoàn thành' },
  theory: [
    { cs: 'psát (nedokonavé) × napsat (dokonavé)', vi: 'Hầu hết động từ Séc có 2 dạng: chưa hoàn thành (quá trình, lặp lại) và hoàn thành (kết quả, một lần, xong).' },
    { cs: 'Celý den jsem psal dopis. × Napsal jsem dopis.', vi: 'Cả ngày tôi viết thư (quá trình) × Tôi đã viết xong thư (kết quả).' },
    { cs: 'Každý den kupuju chleba. × Zítra koupím chleba.', vi: 'Lặp lại → chưa hoàn thành. Hoàn thành ở hiện tại = nghĩa tương lai: koupím = tôi sẽ mua.' },
    { cs: 'dělat/udělat, platit/zaplatit, číst/přečíst, volat/zavolat, kupovat/koupit, dávat/dát, brát/vzít', vi: 'Các cặp hay dùng. Hoàn thành thường có tiền tố (u-, za-, při-, na-) hoặc dạng ngắn hơn.' },
    { cs: 'Budu platit × Zaplatím', vi: 'Tương lai: budu + chưa hoàn thành, hoặc động từ hoàn thành chia hiện tại. Không bao giờ „budu zaplatit“.' },
  ],
  phrases: [
    { cs: 'Už jste zaplatil fakturu?', vi: 'Anh đã thanh toán hóa đơn chưa?' },
    { cs: 'Daně platím každý rok v březnu.', vi: 'Tôi đóng thuế mỗi năm vào tháng 3.' },
    { cs: 'Pošlu vám to e-mailem.', vi: 'Tôi sẽ gửi cho anh/chị qua email.' },
    { cs: 'Když jsem vařila, zazvonil telefon.', vi: 'Khi tôi đang nấu thì điện thoại reo.' },
  ],
  remember: { cs: 'quá trình/lặp lại → dělat · kết quả/một lần → udělat', vi: 'Hoàn thành ở hiện tại = tương lai: udělám = tôi sẽ làm xong.' },
  tip: 'Khi học động từ mới, luôn học theo cặp (platit – zaplatit). Tự hỏi: mình nói về quá trình hay kết quả?',
  mistakes: ['„Budu napsat“ → đúng „napíšu“.', '„Každý den koupím chleba“ → đúng „Každý den kupuju chleba“.'],
}, `
# words
dělat – udělat | làm – làm xong
psát – napsat | viết – viết xong
číst – přečíst | đọc – đọc xong
platit – zaplatit | trả – trả xong
kupovat – koupit | mua – mua xong
volat – zavolat | gọi – gọi (một lần)
posílat – poslat | gửi – gửi (một lần)
dávat – dát | đưa – đưa (một lần)
brát – vzít | lấy – lấy (một lần)
vracet – vrátit | trả lại – trả lại xong
učit se – naučit se | học – học được
vařit – uvařit | nấu – nấu xong
pít – vypít | uống – uống hết
jíst – sníst | ăn – ăn hết
otvírat – otevřít | mở – mở ra
zavírat – zavřít | đóng – đóng lại
vstávat – vstát | dậy – dậy (một lần)
říkat – říct | nói – nói (một lần)
ptát se – zeptat se | hỏi – hỏi (một lần)
podepisovat – podepsat | ký – ký xong
vyplňovat – vyplnit | điền – điền xong
zapomínat – zapomenout | quên – quên mất
prodávat – prodat | bán – bán xong
končit – skončit | kết thúc – kết thúc hẳn
# easy
Každé ráno ___ kávu. | Sáng nào tôi cũng ___ cà phê. | piju | vypiju; vypil | Lặp lại → chưa hoàn thành.
Zítra vám ___. (zavolat/volat) | Mai tôi sẽ gọi cho anh/chị. | zavolám | volám; budu zavolat | Một lần, tương lai → zavolám.
Celý večer jsem ___ knihu. | Cả buổi tối tôi ___ sách. | četl | přečetl; přečtu | Quá trình → četl.
Už jsem ___ celou knihu. | Tôi đã đọc ___ cả cuốn sách. | přečetl | četl; čtu | Kết quả → přečetl.
Fakturu jsem už ___. | Hóa đơn tôi đã ___. | zaplatil | platil; budu platit | Kết quả → zaplatil.
Nájem ___ každý měsíc. | Tiền nhà tôi ___ mỗi tháng. | platím | zaplatím; zaplatil | Lặp lại → platím.
Hned to ___. (udělat/dělat) | Tôi sẽ làm ngay. | udělám | dělám; dělal | Một lần, ngay → udělám.
Dopis ___ zítra. (poslat) | Mai tôi sẽ gửi thư. | pošlu | posílám; budu poslat | poslat → pošlu.
Česky ___ už tři roky. | Tôi ___ tiếng Séc đã 3 năm. | se učím | se naučím; se naučil | Quá trình kéo dài → učím se.
Za rok jsem se ___ česky. | Trong một năm tôi đã ___ tiếng Séc. | naučil | učil; učím | Kết quả → naučil.
# medium
Formulář ___ a podepište. | Hãy ___ đơn và ký. | vyplňte | vyplňujte; vyplňujete | Mệnh lệnh một lần → vyplňte.
Kdo ___ všechny knedlíky? | Ai đã ___ hết bánh hấp? | snědl | jedl; jí | Hết → snědl.
Když jsem ___, zazvonil telefon. | Khi tôi đang nấu, điện thoại reo. | vařila | uvařila; uvařím | Đang diễn ra → vařila.
Až ___ večeři, zavolám ti. | Khi tôi nấu xong bữa tối, tôi sẽ gọi bạn. | uvařím | vařím; budu vařit | Xong rồi mới gọi → uvařím.
Obchod ___ v osm a ___ v osm večer. | Cửa hàng mở lúc 8 và đóng lúc 8 tối. | otvírá … zavírá | otevře … zavře; otevřel … zavřel | Lặp lại hằng ngày.
Okno je otevřené. Můžete ho ___? | Cửa sổ đang mở. Anh/chị ___ lại được không? | zavřít | zavírat; zavřel | Một lần → zavřít.
Často se ___ na cestu. | Tôi hay ___ đường. | ptám | zeptám; zeptal | Lặp lại.
Můžu se na něco ___? | Tôi ___ một chút được không? | zeptat | ptát; ptám | Một lần → zeptat.
Smlouvu jsem ___ včera. | Hợp đồng tôi đã ___ hôm qua. | podepsal | podepisoval; podepíšu | Kết quả.
___ mi to, prosím. (říct) | Hãy ___ với tôi đi. | Řekněte | Říkejte; Řeknete | Mệnh lệnh một lần.
# hard
Vyberte správnou větu. | Chọn câu đúng. | Zítra koupím nové auto. | Zítra budu koupit nové auto.; Zítra jsem koupil nové auto. | koupím = tương lai.
Vyberte správnou větu. | Chọn câu đúng. | Každou sobotu uklízíme byt. | Každou sobotu uklidíme byt.; Každou sobotu jsme uklidili byt. | Lặp lại → uklízíme.
„Celý den jsem psal e-maily.“ × „Napsal jsem tři e-maily.“ Druhá věta zdůrazňuje… | Câu thứ hai nhấn mạnh… | kết quả (đã viết xong 3 email) | quá trình viết; thói quen | Hoàn thành = kết quả.
Úředník: „Formulář vyplňujte hůlkovým písmem.“ Je to… | Đây là… | hướng dẫn chung (cách điền) | yêu cầu đã xong; câu hỏi | Mệnh lệnh chưa hoàn thành = hướng dẫn cách làm.
Doplňte: Než ___ smlouvu, přečtěte si ji. | Trước khi ___ hợp đồng, hãy đọc nó. | podepíšete | podepisujete; podepsali | Một lần trong tương lai.
Doplňte: Peníze vám ___ do konce týdne. | Chúng tôi sẽ ___ tiền trước cuối tuần. | vrátíme | vracíme; budeme vrátit | Một lần → vrátíme.
# listen
Celé dopoledne jsem vyplňoval daňové přiznání a odpoledne jsem ho odeslal. | Co udělal odpoledne? | Buổi chiều đã làm gì? | odeslal přiznání | vyplňoval přiznání; zaplatil daň | odeslal = đã gửi đi. | Cả buổi sáng tôi điền tờ khai thuế, buổi chiều thì gửi đi.
Každý měsíc posílám rodičům peníze do Vietnamu. | Jak často posílá peníze? | Gửi tiền bao lâu một lần? | každý měsíc | jednou za rok; každý týden | každý měsíc. | Tháng nào tôi cũng gửi tiền về cho bố mẹ ở Việt Nam.
Až dostanu výplatu, zaplatím fakturu za elektřinu. | Kdy zaplatí fakturu? | Khi nào trả hóa đơn? | po výplatě | hned teď; minulý měsíc | až dostanu výplatu. | Khi nhận lương, tôi sẽ trả hóa đơn tiền điện.
Když jsem čekala na autobus, potkala jsem sousedku. | Co dělala, když potkala sousedku? | Đang làm gì thì gặp hàng xóm? | čekala na autobus | nakupovala; vařila | čekala = đang đợi. | Khi đang đợi xe buýt, tôi gặp chị hàng xóm.
Hned vám to pošlu e-mailem. | Jak to pošle? | Gửi bằng cách nào? | e-mailem | poštou; SMS | e-mailem. | Tôi gửi email cho anh/chị ngay.
`)

const cond = adultLesson({
  id: 'czb1-cond', cefr: 'B1', icon: '💭', title: { cs: 'Podmiňovací způsob: bych, kdyby, aby', vi: 'Câu điều kiện và mục đích' },
  theory: [
    { cs: 'dělal bych, dělal bys, dělal by, dělali bychom, dělali byste, dělali by', vi: 'Điều kiện = dạng quá khứ (-l) + bych/bys/by/bychom/byste/by. Nghĩa „sẽ…/muốn…“ (lịch sự hoặc giả định).' },
    { cs: 'Chtěl bych se zeptat… · Mohl byste mi pomoct?', vi: 'Dùng để nói lịch sự: Tôi muốn hỏi… / Anh có thể giúp tôi không?' },
    { cs: 'Kdybych měl čas, šel bych na pivo.', vi: 'Nếu… thì: Kdybych / kdybys / kdyby / kdybychom / kdybyste / kdyby + quá khứ… , … by…' },
    { cs: 'Pracuji, abych uživil rodinu.', vi: '„aby“ = để (mục đích): abych, abys, aby, abychom, abyste, aby + quá khứ.' },
    { cs: 'Chci, abys přišel. · Řekl, ať zavolám.', vi: 'Sau „chci, prosím, řekl“ dùng „aby“ hoặc „ať“ khi muốn NGƯỜI KHÁC làm gì.' },
  ],
  phrases: [
    { cs: 'Chtěla bych si objednat termín.', vi: 'Tôi muốn đặt lịch hẹn (nữ).' },
    { cs: 'Kdybych měl víc peněz, koupil bych byt.', vi: 'Nếu có nhiều tiền hơn, tôi sẽ mua căn hộ.' },
    { cs: 'Učím se česky, abych dostal občanství.', vi: 'Tôi học tiếng Séc để có quốc tịch.' },
    { cs: 'Mohla byste mi to vysvětlit?', vi: 'Chị có thể giải thích cho tôi không?' },
  ],
  remember: { cs: 'bych · kdybych · abych', vi: 'bych = sẽ (lịch sự) · kdybych = nếu tôi · abych = để tôi' },
  tip: 'Trong thư gửi cơ quan, dùng „Chtěl/a bych požádat o…“, „Mohl/a byste…“ thay cho „Chci…“, „Dejte mi…“. Bài viết B1 chấm điểm phong cách lịch sự.',
  mistakes: ['„Kdybych mám čas“ → đúng „Kdybych měl čas“.', '„Abych jsem…“ → không có „jsem“ sau abych.'],
}, `
# words
bych | (tôi) sẽ (điều kiện)
kdyby | nếu (giả định)
aby | để, để cho
ať | hãy để (ai đó làm)
kdybych | nếu tôi
abych | để tôi
rád bych | tôi rất muốn
raději | thà, tốt hơn là
přání | mong muốn
možnost | khả năng
výhra | giải thưởng (xổ số) | 🎰
loterie | xổ số
cestovat | du lịch | ✈️
ušetřit | tiết kiệm | 🐷
uživit | nuôi sống
dostat | nhận được
požádat o | xin, đề nghị
doporučit | khuyên, giới thiệu
vysvětlit | giải thích
zkusit | thử
šel by | (anh ấy) sẽ đi
kdybys | nếu bạn
abyste | để anh/chị
# easy
___ bych kávu. (chtít, já – muž) | Tôi muốn cà phê. (lịch sự) | Chtěl | Chci; Chtěla bys | Chtěl bych.
___ byste mi pomoct? (moct, vy – pan) | Ông có thể giúp tôi không? | Mohl | Může; Můžete by | Mohl byste.
Kdybych měl čas, ___ do kina. | Nếu có thời gian, tôi ___ đi xem phim. | šel bych | jdu; půjdu by | Kết quả giả định: šel bych.
Pracuji, ___ uživil rodinu. | Tôi làm việc ___ nuôi gia đình. | abych | kdybych; bych | aby = để.
Kdyby pršelo, ___ doma. (zůstat, my) | Nếu trời mưa, chúng tôi ___ ở nhà. | zůstali bychom | zůstaneme by; zůstat bych | my → -li bychom.
Chtěla ___ se zeptat. (já – žena) | Tôi muốn hỏi. | bych | bys; by | já → bych.
Na tvém místě ___ to nedělal. | Nếu là bạn, tôi ___ làm thế. | bych | bys; by | Lời khuyên.
Prosím vás, ___ jste přišel v pondělí. | Xin ông ___ đến vào thứ Hai. | abyste | kdybyste; byste | prosím, abyste…
„Kdybych“ znamená… | „Kdybych“ nghĩa là… | nếu tôi | để tôi; tôi sẽ | kdybych.
„Abych“ znamená… | „Abych“ nghĩa là… | để tôi | nếu tôi; tôi đã | abych.
# medium
Kdybych vyhrál v loterii, ___ dům. | Nếu trúng số, tôi ___ nhà. | koupil bych | koupím; kupuju by | Giả định.
Kdyby ___ čas, přišla by. (mít, ona) | Nếu cô ấy ___ thời gian, cô ấy đã đến. | měla | má; mít | Sau kdyby → quá khứ.
Šetříme, ___ mohli jet do Vietnamu. | Chúng tôi tiết kiệm ___ có thể về VN. | abychom | kdybychom; bychom | my → abychom.
Zavolal jsem, ___ se omluvil. | Tôi gọi ___ xin lỗi. | abych | kdybych; bych | Mục đích.
Učitelka chce, ___ syn četl každý den. | Cô giáo muốn ___ con đọc mỗi ngày. | aby | kdyby; by | Người khác làm → aby.
Řekl mi, ___ přišel zítra. | Anh ấy bảo tôi ___ đến mai. | ať | kdyby; by | ať = hãy (truyền lời).
Co ___ dělal, kdybys neměl práci? | Bạn ___ làm gì nếu không có việc? | bys | bych; by | ty → bys.
Byli ___ rádi, kdybyste přišli. (my) | Chúng tôi ___ rất vui nếu các bạn đến. | bychom | byste; by | my → bychom.
Doporučil bych vám, ___ si vzal advokáta. | Tôi khuyên ông ___ thuê luật sư. | abyste | kdybyste; byste | vy → abyste.
Kdyby nebyl nemocný, ___ do práce. | Nếu không ốm, anh ấy ___ đi làm. | šel by | půjde; jde by | on → by.
Na vašem místě ___ podal odvolání. | Ở vị trí của anh, tôi ___ kháng nghị. | bych | byste; by se | Lời khuyên: na vašem místě bych…
# hard
Vyberte správnou větu. | Chọn câu đúng. | Kdybych měl víc času, učil bych se víc. | Kdybych mám víc času, učím se víc.; Kdyby jsem měl víc času, učil bych se víc. | kdybych + quá khứ.
Vyberte správnou větu. | Chọn câu đúng. | Přišel jsem, abych vám poděkoval. | Přišel jsem, abych jsem vám poděkoval.; Přišel jsem, aby vám poděkoval jsem. | abych không có „jsem“.
Která věta je nejzdvořilejší (úřad)? | Câu nào lịch sự nhất (cơ quan)? | Chtěl bych požádat o prodloužení lhůty. | Prodlužte mi lhůtu.; Chci delší lhůtu, hned. | bych = lịch sự.
„Kdybych to věděl, přišel bych.“ znamená… | Câu này nghĩa là… | Nếu tôi biết thì tôi đã đến (nhưng tôi không biết). | Tôi biết nên tôi đến.; Tôi sẽ đến khi biết. | Giả định trái thực tế.
Doplňte: Byl bych rád, ___ mi odpověděli do pátku. | Tôi rất mong ___ trả lời tôi trước thứ Sáu. | kdybyste | abych; bychom | Mong người khác làm → kdybyste.
„Ať“ nebo „aby“? Řekněte mu, ___ zavolá. | Hãy bảo anh ấy ___ gọi. | ať | aby by; kdyby | Truyền mệnh lệnh: ať.
# listen
Kdybych měla víc času, chodila bych na kurz češtiny. | Proč nechodí na kurz? | Tại sao không đi học? | nemá čas | nemá peníze; kurz je daleko | Giả định → thực tế không có thời gian. | Nếu có nhiều thời gian hơn, tôi sẽ đi học lớp tiếng Séc.
Chtěl bych se objednat na prohlídku auta na příští týden. | Co chce? | Muốn gì? | objednat se na prohlídku auta | koupit auto; prodat auto | prohlídka = kiểm tra. | Tôi muốn đặt lịch kiểm tra xe vào tuần sau.
Šetříme, abychom mohli koupit vlastní byt. | Proč šetří? | Tiết kiệm để làm gì? | aby koupili byt | aby jeli na dovolenou; aby koupili auto | abychom koupili byt. | Chúng tôi tiết kiệm để mua được căn hộ riêng.
Paní učitelka chce, aby děti nosily přezůvky. | Co mají děti nosit? | Con phải mang gì? | přezůvky | uniformy; svačinu | přezůvky = dép đi trong nhà. | Cô giáo muốn các con mang dép đi trong lớp.
Kdyby nepršelo, šli bychom na procházku. | Proč nešli na procházku? | Tại sao không đi dạo? | protože pršelo | protože byli nemocní; neměli čas | kdyby nepršelo → trời đã mưa. | Nếu trời không mưa, chúng tôi đã đi dạo.
`)

const conj = adultLesson({
  id: 'czb1-conj', cefr: 'B1', icon: '🔗', title: { cs: 'Souvětí: že, protože, který, i když', vi: 'Câu ghép và từ nối' },
  theory: [
    { cs: 'a, ale, nebo, ani … ani', vi: 'Nối ngang: và, nhưng, hoặc, không… cũng không.' },
    { cs: 'protože, proto, takže', vi: 'Nguyên nhân – kết quả: protože (vì), proto (vì vậy), takže (nên).' },
    { cs: 'že, jestli (zda), kdy, kde, proč', vi: 'Câu phụ: Vím, že… (biết rằng), Nevím, jestli… (không biết liệu)…' },
    { cs: 'který, která, které', vi: 'Đại từ quan hệ „mà“: Muž, který tam stojí… / Žena, kterou znám… (đổi đuôi theo cách).' },
    { cs: 'i když, přestože, když, až, než, zatímco', vi: 'Mặc dù, mặc dù, khi/nếu, khi (tương lai), trước khi, trong khi.' },
    { cs: 'Myslím, že máte pravdu.', vi: 'Trước „že, který, protože, když…“ LUÔN có dấu phẩy.' },
  ],
  phrases: [
    { cs: 'Nepřišel jsem, protože jsem byl nemocný.', vi: 'Tôi không đến vì bị ốm.' },
    { cs: 'Myslím, že je to dobrý nápad.', vi: 'Tôi nghĩ đó là ý hay.' },
    { cs: 'I když bydlím v Česku dlouho, pořád dělám chyby.', vi: 'Mặc dù sống ở Séc lâu, tôi vẫn mắc lỗi.' },
    { cs: 'To je paní, která mi pomohla s formulářem.', vi: 'Đó là người phụ nữ đã giúp tôi điền đơn.' },
  ],
  remember: { cs: ', že · , protože · , který · , i když', vi: 'Có dấu phẩy trước từ nối câu phụ.' },
  tip: 'Bài viết B1 cần câu dài, có từ nối. Mỗi câu ngắn bạn viết, thử nối bằng „protože, ale, proto, i když“.',
  mistakes: ['Thiếu dấu phẩy trước „že“.', '„Proto“ và „protože“: protože = vì (nguyên nhân), proto = vì vậy (kết quả).'],
}, `
# words
a | và
ale | nhưng
nebo | hoặc
ani … ani | không… cũng không
protože | vì
proto | vì vậy
takže | cho nên
že | rằng
jestli | liệu, nếu
který | mà (người/vật – nam)
která | mà (nữ)
když | khi, nếu
až | khi (tương lai)
než | trước khi, hơn
i když | mặc dù
přestože | mặc dù (trang trọng hơn)
zatímco | trong khi
pokud | nếu, trong trường hợp
tedy | vậy thì
navíc | hơn nữa
nakonec | cuối cùng
nebo … nebo | hoặc… hoặc
jakmile | ngay khi
aniž | mà không
# easy
Nepřišel, ___ byl nemocný. | Anh ấy không đến ___ bị ốm. | protože | proto; ale | protože = vì.
Byl nemocný, ___ nepřišel. | Anh ấy ốm, ___ không đến. | proto | protože; že | proto = vì vậy.
Mám psa ___ kočku. | Tôi có chó ___ mèo. | a | ale; ani | a = và.
Chtěl jsem přijít, ___ neměl jsem čas. | Tôi muốn đến, ___ không có thời gian. | ale | a; protože | ale = nhưng.
Dáte si kávu, ___ čaj? | Anh dùng cà phê ___ trà? | nebo | a; ani | nebo = hoặc.
Myslím, ___ máte pravdu. | Tôi nghĩ ___ anh đúng. | že | protože; který | že = rằng.
Nevím, ___ přijde. | Tôi không biết ___ anh ấy có đến không. | jestli | že; protože | jestli = liệu.
To je muž, ___ tady bydlí. | Đó là người đàn ông ___ sống ở đây. | který | která; které | Nam → který.
To je žena, ___ tady pracuje. | Đó là người phụ nữ ___ làm ở đây. | která | který; které | Nữ → která.
Nepiju ___ kávu, ___ čaj. | Tôi không uống cà phê, cũng không uống trà. | ani … ani | a … a; nebo … nebo | ani … ani.
# medium
To je paní, ___ jsem potkal. | Đó là người phụ nữ ___ tôi đã gặp. | kterou | která; které | Cách 4 → kterou.
To je pán, ___ jsem dal klíče. | Đó là ông ___ tôi đưa chìa khóa. | kterému | který; kterého | Cách 3 → kterému.
To je firma, ve ___ pracuji. | Đó là công ty ___ tôi làm. | které | která; kterou | ve + cách 6 → které.
___ bude hezky, pojedeme na výlet. | ___ trời đẹp, chúng tôi sẽ đi chơi. | Až | Než; Ani | až = khi (tương lai).
___ odejdete, zavřete okno. | ___ đi, hãy đóng cửa sổ. | Než | Až; Protože | než = trước khi.
___ prší, jdeme ven. | ___ trời mưa, chúng tôi vẫn ra ngoài. | I když | Protože; Proto | i když = mặc dù.
Je starší ___ já. | Anh ấy lớn tuổi ___ tôi. | než | jak; že | So sánh: než = hơn.
Já vařím, ___ manžel uklízí. | Tôi nấu ăn, ___ chồng dọn dẹp. | zatímco | protože; než | zatímco = trong khi.
___ nemáte doklady, nemůžeme žádost přijmout. | ___ không có giấy tờ, chúng tôi không thể nhận đơn. | Pokud | Než; Ani | pokud = nếu.
Byl unavený, ___ šel brzo spát. | Anh mệt, ___ đi ngủ sớm. | takže | protože; i když | takže = cho nên.
# hard
Kde chybí čárka? | Câu nào THIẾU dấu phẩy? | Vím že to není lehké. | Vím, že to není lehké.; Jdu domů a vařím. | Trước „že“ có dấu phẩy.
Vyberte správnou větu. | Chọn câu đúng. | Přestože jsem se učil, zkoušku jsem neudělal. | Protože jsem se učil, zkoušku jsem neudělal.; Proto jsem se učil, zkoušku neudělal. | Học nhưng vẫn trượt → přestože.
Spojte: „Bydlím v Česku 15 let. Mluvím česky dobře.“ | Nối hai câu: | Bydlím v Česku 15 let, takže mluvím česky dobře. | Bydlím v Česku 15 let, i když mluvím česky dobře.; Bydlím v Česku 15 let, ale mluvím česky dobře. | Kết quả → takže.
To jsou lidé, s ___ pracuji. | Đó là những người ___ tôi làm cùng. | kterými | kteří; které | s + cách 7 số nhiều → kterými.
Úředník se ptá, ___ máte všechny doklady. | Nhân viên hỏi ___ bạn có đủ giấy tờ không. | zda | že; protože | zda = jestli (trang trọng).
Doplňte: Nevím, ___ úřad otevírá. | Tôi không biết mấy giờ cơ quan mở cửa. | kdy | kde; kdo | kdy = khi nào.
# listen
Na úřad jsem nešel, protože měl zavřeno kvůli svátku. | Proč nešel na úřad? | Tại sao không đến cơ quan? | úřad měl zavřeno | byl nemocný; zapomněl | kvůli svátku = vì ngày lễ. | Tôi không đến cơ quan vì hôm đó đóng cửa nghỉ lễ.
Ta paní, která sedí u okna, je naše nová sousedka. | Kdo je u okna? | Ai ngồi cạnh cửa sổ? | nová sousedka | nová učitelka; nová kolegyně | sousedka = hàng xóm. | Người phụ nữ ngồi cạnh cửa sổ là hàng xóm mới của chúng tôi.
I když je syn malý, mluví česky lépe než my. | Kdo mluví lépe česky? | Ai nói tiếng Séc giỏi hơn? | syn | rodiče; sousedé | lépe než my. | Dù con trai còn nhỏ, cháu nói tiếng Séc giỏi hơn chúng tôi.
Až dostanu odpověď z ministerstva, dám vám vědět. | Kdy dá vědět? | Khi nào sẽ báo? | až dostane odpověď | hned; zítra ráno | až = khi. | Khi nhận được trả lời của Bộ, tôi sẽ báo anh/chị.
Nevím, jestli mám podat žádost osobně, nebo poštou. | Co neví? | Không biết điều gì? | jak podat žádost | kde je úřad; kolik stojí poplatek | osobně nebo poštou. | Tôi không biết nên nộp đơn trực tiếp hay qua bưu điện.
`)

const letter = adultLesson({
  id: 'czb1-letter', cefr: 'B1', icon: '✉️', title: { cs: 'Úřední dopis a e-mail', vi: 'Viết thư, email chính thức' },
  theory: [
    { cs: 'Vážená paní, / Vážený pane, / Vážení,', vi: 'Mở đầu trang trọng. Biết tên: Vážená paní Nováková, / Vážený pane Nováku, (cách 5 – gọi). Không biết: Dobrý den, hoặc Vážená paní, vážený pane,' },
    { cs: 'Obracím se na Vás s žádostí o …', vi: 'Tôi xin gửi đến Quý vị đề nghị về… – câu mở thân bài kinh điển.' },
    { cs: 'Chtěl/a bych požádat o … / informovat o … / reklamovat …', vi: 'Mục đích: xin…, thông báo…, khiếu nại (hàng lỗi)…' },
    { cs: 'Předem děkuji za odpověď. · S pozdravem', vi: 'Kết thư: Cảm ơn trước vì sự trả lời. · Trân trọng (S pozdravem), rồi họ tên.' },
    { cs: 'Vy, Vás, Vám (s velkým V)', vi: 'Trong thư gửi một người cụ thể, viết hoa „Vy/Vás/Vám“ để tỏ lịch sự.' },
    { cs: 'Ahoj Petře, … Měj se!', vi: 'Thư thân mật cho bạn bè: Ahoj / Milý Petře, … Měj se, Pa (tạm biệt).' },
  ],
  phrases: [
    { cs: 'Vážená paní, obracím se na Vás s prosbou o informaci.', vi: 'Thưa bà, tôi xin hỏi một thông tin.' },
    { cs: 'Dne 3. 5. jsem si u Vás koupil pračku, která nefunguje.', vi: 'Ngày 3/5 tôi mua của Quý công ty một máy giặt bị hỏng.' },
    { cs: 'Prosím o vrácení peněz nebo výměnu zboží.', vi: 'Xin hoàn tiền hoặc đổi hàng.' },
    { cs: 'V příloze posílám kopii účtenky.', vi: 'Đính kèm tôi gửi bản sao hóa đơn.' },
  ],
  remember: { cs: 'Vážená paní / Vážený pane … S pozdravem', vi: 'Trang trọng: Vážená/Vážený + chào; kết: S pozdravem + tên.' },
  tip: 'Bài viết B1 có 2 phần: thư/email ngắn và bài dài hơn (~120 từ). Học thuộc khung thư bên dưới và chỉ thay nội dung.',
  mistakes: ['„Vážený pan Novák“ → khi gọi dùng cách 5: „Vážený pane Nováku“.', 'Kết thư bằng „Ahoj“ khi viết cho cơ quan.'],
}, `
# words
Vážená paní | Thưa bà (mở thư)
Vážený pane | Thưa ông (mở thư)
S pozdravem | Trân trọng (kết thư)
Předem děkuji | Cảm ơn trước
žádost | đơn đề nghị
prosba | lời nhờ
stížnost | đơn khiếu nại
reklamace | khiếu nại hàng lỗi
příloha | tệp đính kèm | 📎
odesílatel | người gửi
adresát | người nhận
předmět | tiêu đề (email)
datum | ngày tháng
podpis | chữ ký
odpověď | thư trả lời
informovat | thông báo
omluvit se | xin lỗi
potvrdit | xác nhận
zrušit | hủy
změnit | thay đổi
S úctou | Kính thư (rất trang trọng)
Milá | Thân gửi (thân mật, cho nữ)
vyřízení | việc giải quyết (hồ sơ)
termín | lịch hẹn, hạn
# easy
Úřední dopis začíná: | Thư chính thức mở đầu: | Vážená paní, | Ahoj Jano,; Čau, | Trang trọng.
Úřední dopis končí: | Thư chính thức kết thúc: | S pozdravem | Měj se; Pa pa | S pozdravem.
Dopis kamarádovi začíná: | Thư cho bạn mở đầu: | Ahoj Petře, | Vážený pane Petře,; Vážená firmo, | Thân mật.
Dopis kamarádovi končí: | Thư cho bạn kết thúc: | Měj se hezky! | S úctou ředitel; Předem děkuji za vyřízení. | Thân mật.
„Předmět“ v e-mailu je… | „Předmět“ trong email là… | tiêu đề | tệp đính kèm; người gửi | předmět.
„Příloha“ je… | „Příloha“ là… | tệp đính kèm | tiêu đề; chữ ký | příloha.
Chci si stěžovat. Píšu ___. | Tôi muốn khiếu nại. Tôi viết ___. | stížnost | pozvánku; přání | stížnost.
Zboží je vadné. Píšu ___. | Hàng bị lỗi. Tôi viết ___. | reklamaci | žádost o práci; omluvenku | reklamace.
Chci zrušit termín. Napíšu: | Tôi muốn hủy lịch hẹn. Viết: | Prosím o zrušení termínu. | Prosím o termín.; Děkuji za termín. | zrušení = hủy.
V dopise píšeme „Vás“ s velkým V, když… | Viết hoa „Vás“ khi… | viết cho một người cụ thể (lịch sự) | viết cho bạn thân; viết cho trẻ em | Lịch sự.
# medium
Doplňte: Vážený pane ___, (Novák) | Thưa ông Novák, | Nováku | Novák; Nováka | Cách 5: Nováku.
Doplňte: Vážená paní ___, (Svobodová) | Thưa bà Svobodová, | Svobodová | Svobodové; Svobodovou | -ová giữ nguyên ở cách 5.
Obracím se na Vás s ___ o prodloužení termínu. | Tôi xin gửi ___ gia hạn. | žádostí | žádost; žádosti | s + 7: žádostí.
V příloze ___ kopii smlouvy. | Đính kèm tôi gửi bản sao hợp đồng. | posílám | posílá; pošlete | já posílám.
Prosím o ___ přijetí mé žádosti. | Xin xác nhận đã nhận đơn của tôi. | potvrzení | potvrdit; potvrzený | prosím o + danh từ.
___ děkuji za odpověď. | Cảm ơn trước vì sự trả lời. | Předem | Potom; Nakonec | Předem = trước.
Píšu Vám, ___ jsem nemohl přijít na schůzku. | Tôi viết vì đã không thể đến cuộc họp. | protože | proto; ale | protože.
Omlouvám se za ___. | Tôi xin lỗi vì sự chậm trễ. | zpoždění | zpozdit; pozdě | za + 4: zpoždění.
Chtěla bych Vás ___ o změně adresy. | Tôi muốn thông báo về việc đổi địa chỉ. | informovat | informace; informovala | Sau „chtěla bych“ → nguyên thể.
Kterou větu NENAPÍŠETE úřadu? | Câu nào KHÔNG viết cho cơ quan? | Dejte mi to hned, jo? | Prosím o sdělení, jaké doklady mám doložit.; Děkuji za vyřízení. | Không lịch sự.
# hard
Seřaďte části úředního dopisu. | Thứ tự đúng các phần thư: | oslovení – důvod dopisu – žádost – poděkování – pozdrav – podpis | pozdrav – podpis – oslovení – žádost; žádost – podpis – oslovení – poděkování | Khung chuẩn.
Reklamace: co MUSÍTE uvést? | Khiếu nại: phải ghi gì? | kdy jste zboží koupil a co je vadné | jakou máte rád barvu; kolik vyděláváte | Ngày mua + lỗi.
„Žádám o přezkoumání rozhodnutí.“ znamená… | Câu này nghĩa là… | Tôi đề nghị xem xét lại quyết định. | Tôi chấp nhận quyết định.; Tôi muốn hủy đơn. | přezkoumat = xem xét lại.
„Sdělte mi prosím, do kdy musím doložit doklady.“ – co chce pisatel? | Người viết muốn gì? | biết hạn chót bổ sung giấy tờ | gửi giấy tờ ngay; hủy hồ sơ | sdělit = cho biết.
Vyberte nejlepší začátek e-mailu škole (neznáte jméno). | Mở đầu email cho trường (không biết tên): | Dobrý den, | Ahoj škole,; Vážený pane škola, | Không biết tên → Dobrý den.
Doplňte: Těším se na Vaši ___. | Tôi mong thư trả lời của Quý vị. | odpověď | odpovědět; odpovědi | těšit se na + 4.
# listen
Píšu reklamaci, protože bunda, kterou jsem koupila před týdnem, má roztržený zip. | Co je s bundou? | Áo khoác bị gì? | má roztržený zip | je malá; má špatnou barvu | zip = khóa kéo. | Tôi viết thư khiếu nại vì chiếc áo khoác mua tuần trước bị rách khóa kéo.
V příloze vám posílám potvrzení o příjmu za poslední tři měsíce. | Co posílá? | Gửi gì? | potvrzení o příjmu | výpis z rejstříku trestů; nájemní smlouvu | příjem = thu nhập. | Tôi gửi kèm giấy xác nhận thu nhập ba tháng gần nhất.
Chtěl bych změnit termín schůzky z úterý na čtvrtek. | Na kdy chce schůzku? | Muốn đổi sang hôm nào? | na čtvrtek | na úterý; na pátek | z úterý na čtvrtek. | Tôi muốn đổi lịch họp từ thứ Ba sang thứ Năm.
Vážený pane řediteli, obracím se na Vás s prosbou o uvolnění syna z výuky. | Komu píše? | Viết cho ai? | řediteli školy | třídní učitelce; lékaři | pane řediteli. | Kính gửi thầy hiệu trưởng, tôi xin phép cho con trai nghỉ học.
Předem děkuji za vyřízení a jsem s pozdravem Lan Nguyenová. | Jak se jmenuje pisatelka? | Người viết tên gì? | Lan Nguyenová | Lan Nguyen; Anna Nováková | Nguyenová. | Xin cảm ơn trước vì đã giải quyết, trân trọng, Lan Nguyenová.
`)

const business = adultLesson({
  id: 'czb1-business', cefr: 'B1', icon: '🧾', title: { cs: 'Podnikání a daně', vi: 'Kinh doanh và thuế' },
  theory: [
    { cs: 'živnostenský list, IČO, OSVČ', vi: 'Giấy phép kinh doanh; IČO = mã số doanh nghiệp (8 số); OSVČ = cá nhân tự kinh doanh.' },
    { cs: 'daňové přiznání – do 1. dubna (elektronicky do 2. května)', vi: 'Tờ khai thuế thu nhập hằng năm: hạn thường là 1/4, nộp điện tử được đến đầu tháng 5. Nếu có kế toán/tư vấn thuế: 1/7.' },
    { cs: 'zálohy na sociální a zdravotní pojištění, paušální daň', vi: 'OSVČ đóng tạm ứng bảo hiểm xã hội và y tế mỗi tháng. „Paušální daň“ = khoản thuế + bảo hiểm cố định hằng tháng (một khoản gộp).' },
    { cs: 'finanční úřad, ČSSZ (OSSZ), zdravotní pojišťovna', vi: 'Cơ quan thuế; Bảo hiểm xã hội (văn phòng huyện là OSSZ); công ty bảo hiểm y tế (VZP, OZP…).' },
    { cs: 'DPH, faktura, účtenka, účetní', vi: 'DPH = thuế giá trị gia tăng (VAT); hóa đơn; biên lai; kế toán.' },
    { cs: 'živnostenská kontrola, ČOI, pokuta', vi: 'Thanh tra kinh doanh, Thanh tra thương mại (ČOI), tiền phạt.' },
  ],
  phrases: [
    { cs: 'Mám živnost od roku 2015, obor kadeřnictví.', vi: 'Tôi có giấy phép kinh doanh từ 2015, ngành làm tóc.' },
    { cs: 'Daňové přiznání mi dělá účetní.', vi: 'Kế toán làm tờ khai thuế cho tôi.' },
    { cs: 'Jsem v paušálním režimu.', vi: 'Tôi đóng theo chế độ thuế khoán (paušál).' },
    { cs: 'Můžete mi vystavit fakturu?', vi: 'Anh/chị xuất hóa đơn cho tôi được không?' },
  ],
  remember: { cs: 'IČO · DPH · daňové přiznání · zálohy', vi: 'OSVČ: thuế (finanční úřad) + bảo hiểm xã hội (OSSZ) + bảo hiểm y tế (pojišťovna).' },
  tip: 'Lưu riêng một thư mục: giấy phép kinh doanh, thông báo của finanční úřad, OSSZ, pojišťovna. Chú ý mọi thư có chữ „výzva“ hoặc „platební výměr“.',
  mistakes: ['Nghĩ có kế toán thì không phải biết gì – chủ vẫn chịu trách nhiệm trước pháp luật.'],
}, `
# words
podnikatel | người kinh doanh
živnost | nghề kinh doanh
živnostenský list | giấy phép kinh doanh
IČO | mã số doanh nghiệp
DIČ | mã số thuế
DPH | thuế VAT
daň | thuế | 💰
daň z příjmu | thuế thu nhập
daňové přiznání | tờ khai thuế
finanční úřad | cơ quan thuế
účetní | kế toán | 🧮
faktura | hóa đơn | 🧾
účtenka | biên lai
příjem | thu nhập
výdaj | chi phí
zisk | lợi nhuận | 📈
ztráta | lỗ | 📉
sociální pojištění | bảo hiểm xã hội
zdravotní pojištění | bảo hiểm y tế
záloha | tiền tạm ứng
pokuta | tiền phạt
provozovna | cơ sở kinh doanh | 🏪
nájem provozovny | tiền thuê cơ sở
zákazník | khách hàng
tržba | doanh thu
# easy
Daně řeší ___. | Thuế do ___ quản lý. | finanční úřad | úřad práce; pošta | finanční úřad.
Kdo mi pomáhá s daněmi? | Ai giúp tôi về thuế? | účetní | instalatér; lékař | účetní = kế toán.
Firma má osmimístné číslo ___. | Doanh nghiệp có mã 8 số là ___. | IČO | PSČ; DPH | IČO.
Doklad o prodeji pro firmu = ___. | Chứng từ bán hàng cho công ty = ___. | faktura | recept; omluvenka | faktura.
Peníze, které firma vydělá, jsou ___. | Tiền doanh nghiệp kiếm được là ___. | příjmy | výdaje; ztráty | příjem = thu nhập.
Nájem a materiál jsou ___. | Tiền thuê và vật liệu là ___. | výdaje | příjmy; zisk | výdaj = chi phí.
Příjmy − výdaje = ___ | Thu − chi = ___ | zisk | daň; tržba | zisk = lợi nhuận.
Za porušení zákona dostanete ___. | Vi phạm luật bị ___. | pokutu | fakturu; slevu | pokuta.
„DPH“ je… | „DPH“ là… | thuế giá trị gia tăng | thuế thu nhập; bảo hiểm | daň z přidané hodnoty.
Místo, kde podnikám (salon), je ___. | Nơi kinh doanh (tiệm) là ___. | provozovna | pobočka banky; podatelna | provozovna.
# medium
Daňové přiznání se podává ___. | Tờ khai thuế nộp ___. | jednou za rok | každý měsíc; jednou za 5 let | Hằng năm.
OSVČ platí sociální pojištění na ___. | OSVČ đóng BHXH ở ___. | OSSZ (správa sociálního zabezpečení) | finanční úřad; pojišťovně VZP | ČSSZ/OSSZ.
OSVČ platí zdravotní pojištění ___. | OSVČ đóng bảo hiểm y tế cho ___. | své zdravotní pojišťovně | finančnímu úřadu; obci | pojišťovna.
„Paušální daň“ znamená… | „Paušální daň“ là… | một khoản cố định hằng tháng gồm thuế và bảo hiểm | thuế theo doanh thu từng ngày; không phải đóng thuế | paušál.
„Plátce DPH“ je firma, která… | „Plátce DPH“ là doanh nghiệp… | phải tính và nộp VAT | được miễn mọi thuế; chỉ bán cho nước ngoài | plátce = người nộp.
Živnostenský list vydává ___. | Giấy phép kinh doanh do ___ cấp. | živnostenský úřad | finanční úřad; policie | živnostenský úřad.
„Zálohy“ na pojištění jsou… | „Zálohy“ bảo hiểm là… | khoản đóng trước hằng tháng | tiền phạt; tiền hoàn lại | záloha = tạm ứng.
„Přehled o příjmech a výdajích“ podáváte ___. | „Bản kê thu chi“ nộp cho ___. | OSSZ a zdravotní pojišťovně | bance; škole | Sau khi nộp tờ khai thuế.
„Daňový nedoplatek“ je… | „Daňový nedoplatek“ là… | tiền thuế còn nợ | tiền thuế được hoàn; thuế đã trả đủ | nedoplatek = nợ.
„Přeplatek“ je… | „Přeplatek“ là… | số tiền đóng thừa (được hoàn) | số tiền nợ; tiền phạt | přeplatek.
# hard
Dopis z finančního úřadu: „Výzva k podání daňového přiznání“ – co máte udělat? | Thư cơ quan thuế: phải làm gì? | Podat daňové přiznání v uvedené lhůtě. | Nic, je to jen informace.; Zavřít provozovnu. | výzva = yêu cầu.
„Platební výměr“ je… | „Platební výměr“ là… | quyết định số tiền phải nộp | giấy phép; hóa đơn của khách | výměr = quyết định định mức.
„Datová schránka“ je pro podnikatele… | „Datová schránka“ với doanh nghiệp/OSVČ là… | hộp thư điện tử chính thức với cơ quan nhà nước | email cá nhân; hộp thư bưu điện | Thư trong đó coi như đã nhận.
Kontrola z ČOI chce vidět ___. | Thanh tra thương mại muốn xem ___. | ceník a doklady o prodeji | rodný list; vysvědčení | ČOI kiểm tra giá, hóa đơn.
„Uplatnit výdaje paušálem“ znamená… | Câu này nghĩa là… | khai chi phí theo tỷ lệ % thu nhập (không cần hóa đơn) | không khai chi phí; nộp thuế cố định | výdajový paušál ≠ paušální daň.
„Přerušit živnost“ znamená… | „Přerušit živnost“ là… | tạm ngừng kinh doanh | đóng cửa vĩnh viễn; mở chi nhánh | přerušit = tạm dừng.
# listen
Daňové přiznání za minulý rok musíte podat do prvního dubna, elektronicky o měsíc později. | Do kdy podá přiznání na papíře? | Nộp tờ khai bằng giấy đến khi nào? | do 1. dubna | do 1. května; do 1. března | do prvního dubna. | Tờ khai thuế năm trước phải nộp trước ngày một tháng Tư, nộp điện tử thì muộn hơn một tháng.
Od ledna jsem v paušálním režimu, takže platím jednu částku měsíčně. | Kolik plateb měsíčně? | Mỗi tháng trả mấy khoản? | jednu | tři; žádnou | jednu částku. | Từ tháng Một tôi đóng thuế khoán nên mỗi tháng chỉ trả một khoản.
Zákaznice chtěla fakturu na firmu, tak jsem jí ji vystavila. | Co chtěla zákaznice? | Khách muốn gì? | fakturu | slevu; účtenku v hotovosti | faktura na firmu. | Khách muốn hóa đơn đứng tên công ty nên tôi đã xuất cho chị ấy.
Na provozovně musí být vidět jméno podnikatele a IČO. | Co musí být vidět na provozovně? | Ở cơ sở phải ghi gì? | jméno a IČO | jen otevírací doba; ceník a fotky | jméno a IČO. | Tại cơ sở kinh doanh phải ghi rõ tên chủ và mã số IČO.
Finanční úřad mi vrátil přeplatek tři tisíce korun. | Co mu úřad vrátil? | Cơ quan thuế trả lại gì? | přeplatek | pokutu; fakturu | přeplatek = tiền đóng thừa. | Cục thuế trả lại cho tôi ba nghìn korun nộp thừa.
`)

const society = adultLesson({
  id: 'czb1-society', cefr: 'B1', icon: '🌍', title: { cs: 'Společnost, zdraví, příroda', vi: 'Xã hội, sức khỏe, môi trường, truyền thông' },
  theory: [
    { cs: 'Podle mě… / Myslím si, že… / Souhlasím, ale…', vi: 'Nêu ý kiến – phần nói và viết B1 luôn yêu cầu bày tỏ quan điểm.' },
    { cs: 'Na jedné straně … na druhé straně …', vi: 'Một mặt… mặt khác… – so sánh ưu và nhược.' },
    { cs: 'třídit odpad, šetřit energii, veřejná doprava', vi: 'Phân loại rác, tiết kiệm năng lượng, giao thông công cộng – chủ đề môi trường hay ra thi.' },
    { cs: 'zdravý životní styl, prevence, preventivní prohlídka', vi: 'Lối sống lành mạnh, phòng bệnh, khám định kỳ (bảo hiểm trả mỗi 2 năm ở bác sĩ đa khoa).' },
    { cs: 'zprávy, noviny, internet, sociální sítě', vi: 'Tin tức, báo, mạng, mạng xã hội – chủ đề truyền thông.' },
  ],
  phrases: [
    { cs: 'Podle mě je důležité, aby děti mluvily oběma jazyky.', vi: 'Theo tôi, điều quan trọng là con nói được cả hai thứ tiếng.' },
    { cs: 'Na jedné straně je život ve městě pohodlný, na druhé straně je drahý.', vi: 'Một mặt sống ở thành phố tiện lợi, mặt khác lại đắt đỏ.' },
    { cs: 'Doma třídíme plasty, papír i sklo.', vi: 'Ở nhà chúng tôi phân loại nhựa, giấy và thủy tinh.' },
    { cs: 'Zprávy sleduji hlavně na internetu.', vi: 'Tôi chủ yếu xem tin tức trên mạng.' },
  ],
  remember: { cs: 'Podle mě · Na jedné straně … na druhé straně', vi: 'Nêu ý kiến + lý do (protože…) + ví dụ.' },
  tip: 'Chuẩn bị sẵn ý kiến của mình về 5 chủ đề: gia đình, công việc, nhà ở, sức khỏe, môi trường. Mỗi chủ đề 4–5 câu có „podle mě, protože, ale“.',
}, `
# words
názor | ý kiến
souhlasit | đồng ý
nesouhlasit | không đồng ý
výhoda | ưu điểm | 👍
nevýhoda | nhược điểm | 👎
životní prostředí | môi trường | 🌳
třídit odpad | phân loại rác | ♻️
znečištění | ô nhiễm
klima | khí hậu
šetřit | tiết kiệm
veřejná doprava | giao thông công cộng | 🚌
zdraví | sức khỏe | ❤️
nemoc | bệnh
prevence | phòng bệnh
cvičit | tập thể dục | 🏋️
kouření | hút thuốc | 🚭
zprávy | tin tức | 📰
sociální sítě | mạng xã hội | 📱
reklama | quảng cáo
společnost | xã hội
menšina | dân tộc thiểu số, nhóm thiểu số
integrace | hòa nhập
dobrovolník | tình nguyện viên
důchod | lương hưu | 👴
# easy
Jaký je váš ___? | Ý kiến của anh/chị là gì? | názor | zpráva; nemoc | názor = ý kiến.
Myslím, že máte pravdu. ___ s vámi. | Tôi nghĩ anh đúng. Tôi ___ với anh. | Souhlasím | Nesouhlasím; Šetřím | souhlasit.
Plasty, papír a sklo dáváme zvlášť. ___ odpad. | Chúng tôi bỏ riêng nhựa, giấy, thủy tinh. Chúng tôi ___ rác. | Třídíme | Kouříme; Cvičíme | třídit = phân loại.
Jezdím tramvají, ne autem. Používám ___. | Tôi đi tàu điện, không đi ô tô. Tôi dùng ___. | veřejnou dopravu | sociální sítě; reklamu | MHD.
Každý den běhám. Žiju ___. | Mỗi ngày tôi chạy bộ. Tôi sống ___. | zdravě | nezdravě; draze | zdravě.
Facebook a Instagram jsou ___. | Facebook, Instagram là ___. | sociální sítě | noviny; zprávy v rádiu | sociální sítě.
„Výhoda“ je opak slova ___. | „Výhoda“ trái nghĩa với ___. | nevýhoda | názor; zdraví | nevýhoda.
Lidé po 65 letech často pobírají ___. | Người trên 65 tuổi thường nhận ___. | důchod | mzdu; kauci | důchod = lương hưu.
Kdo pracuje bez peněz pro ostatní, je ___. | Người làm không lương vì người khác là ___. | dobrovolník | podnikatel; úředník | dobrovolník.
Kouření škodí ___. | Hút thuốc có hại cho ___. | zdraví | prostředí v práci za to; počasí | škodit zdraví.
# medium
___ mě je město lepší než vesnice. | ___ tôi, thành phố tốt hơn làng quê. | Podle | Proti; Kvůli | Podle mě = theo tôi.
Na jedné straně je to levné, ___ je to daleko. | Một mặt rẻ, ___ lại xa. | na druhé straně | na jedné straně; na konci | Cặp cố định.
Výhodou života ve městě je ___. | Ưu điểm sống ở thành phố là ___. | dobrá doprava | hluk; drahé bydlení | Ưu điểm.
Nevýhodou života ve městě je ___. | Nhược điểm sống ở thành phố là ___. | hluk a znečištění | dobrá doprava; hodně obchodů | Nhược điểm.
„Preventivní prohlídka“ je… | „Preventivní prohlídka“ là… | khám sức khỏe định kỳ | khám cấp cứu; phẫu thuật | prevence.
Proč je dobré, aby děti mluvily oběma jazyky? – ___ | Tại sao con nên nói cả hai thứ tiếng? – ___ | Protože mohou mluvit s rodinou i se spolužáky. | Protože je to zakázané.; Protože nemají školu. | Lập luận hợp lý.
„Integrace cizinců“ znamená… | „Integrace cizinců“ nghĩa là… | sự hòa nhập của người nước ngoài | trục xuất người nước ngoài; du lịch | integrace.
Šetřím energii, ___ zhasínám světlo. | Tôi tiết kiệm điện, ___ tôi tắt đèn. | proto | protože; i když | Kết quả → proto.
„Klimatické změny“ jsou… | „Klimatické změny“ là… | biến đổi khí hậu | thay đổi thời tiết hằng ngày; mùa trong năm | klima.
„Dezinformace“ jsou… | „Dezinformace“ là… | thông tin sai lệch | tin chính thức; quảng cáo hợp pháp | Cẩn thận tin trên mạng xã hội.
# hard
Vyberte nejlepší argument pro veřejnou dopravu. | Chọn lý lẽ tốt nhất ủng hộ giao thông công cộng. | Je levnější a méně znečišťuje ovzduší. | Je v ní vždycky volné místo.; Jezdí jen v noci. | Lý lẽ hợp lý.
Doplňte: Nesouhlasím s ___, že internet je jen špatný. | Tôi không đồng ý với ___ rằng internet chỉ có hại. | názorem | názor; názoru | s + 7: názorem.
„Nemyslím si, že…“ vyjadřuje… | „Nemyslím si, že…“ thể hiện… | không đồng ý | đồng ý hoàn toàn; câu hỏi | Ý kiến phủ định.
Které téma NEPATŘÍ k životnímu prostředí? | Chủ đề nào KHÔNG thuộc môi trường? | daňové přiznání | třídění odpadu; čistota vody | Thuế không liên quan.
Co je „zdravotní gramotnost“? | „Zdravotní gramotnost“ là gì? | khả năng hiểu thông tin về sức khỏe | biết chữ; bằng cấp bác sĩ | gramotnost = khả năng đọc hiểu.
Doplňte: Čím víc lidí jezdí autem, ___ je vzduch horší. | Càng nhiều người đi ô tô, không khí ___ xấu. | tím | tak; proto | Čím … tím = càng… càng.
# listen
Podle mě je největší výhodou malého města klid a příroda. | Co je podle něj výhodou malého města? | Ưu điểm thị trấn nhỏ theo anh ấy? | klid a příroda | dobrá práce; hodně obchodů | klid = yên tĩnh. | Theo tôi, ưu điểm lớn nhất của thị trấn nhỏ là yên tĩnh và thiên nhiên.
Zprávy čtu hlavně na internetu, televizi skoro nesleduji. | Kde čte zprávy? | Đọc tin ở đâu? | na internetu | v novinách; v televizi | hlavně na internetu. | Tôi đọc tin tức chủ yếu trên mạng, gần như không xem tivi.
Doma třídíme odpad, ale bioodpad zatím ne. | Co netřídí? | Không phân loại rác gì? | bioodpad | plasty; papír | bioodpad = rác hữu cơ. | Ở nhà chúng tôi phân loại rác, nhưng rác hữu cơ thì chưa.
Dvakrát týdně chodím plavat a nekouřím. | Kolikrát týdně plave? | Bơi mấy lần một tuần? | dvakrát | jednou; třikrát | dvakrát týdně. | Mỗi tuần tôi đi bơi hai lần và không hút thuốc.
Na jedné straně je život v Česku bezpečný, na druhé straně jsou tu vysoké ceny bydlení. | Co je nevýhodou? | Nhược điểm là gì? | vysoké ceny bydlení | bezpečnost; počasí | vysoké ceny. | Một mặt, sống ở Séc an toàn, mặt khác giá nhà ở rất cao.
`)

export const B1 = [cases, aspect, cond, conj, letter, business, society]
