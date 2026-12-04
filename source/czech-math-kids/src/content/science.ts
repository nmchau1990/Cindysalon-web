// Přírodověda (Khoa học) và Vlastivěda (Lịch sử – Địa lý Séc) lớp 4–5
import { bankLesson, type Item } from './bank'

const RVP = 'RVP ZV – Člověk a jeho svět, đầu ra cuối lớp 5; thứ tự bài tùy bộ sách'
const pr = { subject: 'priroda' as const, rvp: RVP }
const vl = { subject: 'vlast' as const, rvp: RVP }

// ======================= PŘÍRODOVĚDA =======================
const eco = bankLesson({ ...pr, id: 'pr4-eco', grade: 4, icon: '🌲',
  title: { cs: 'Společenstva: les, louka, rybník', vi: 'Quần xã: rừng, đồng cỏ, ao hồ' },
  theory: [
    { cs: 'Společenstvo jsou rostliny a živočichové, kteří žijí na jednom místě.', vi: 'Quần xã là thực vật và động vật cùng sống ở một nơi.' },
    { cs: 'Potravní řetězec: tráva → zajíc → liška.', vi: 'Chuỗi thức ăn: cỏ → thỏ → cáo.' },
    { cs: 'Savci kojí mláďata, ptáci snášejí vejce, ryby žijí ve vodě, obojživelníci ve vodě i na souši.', vi: 'Thú cho con bú, chim đẻ trứng, cá sống dưới nước, lưỡng cư sống cả dưới nước và trên cạn.' },
  ],
  terms: [{ cs: 'společenstvo', vi: 'quần xã' }, { cs: 'potravní řetězec', vi: 'chuỗi thức ăn' }, { cs: 'savec, pták, ryba, plaz, obojživelník', vi: 'thú, chim, cá, bò sát, lưỡng cư' }],
  remember: { cs: 'savec · pták · ryba · plaz · obojživelník', vi: 'thú · chim · cá · bò sát · lưỡng cư' },
  phrases: [{ cs: 'Kde to zvíře žije?', vi: 'Con vật này sống ở đâu?' }],
  mistakes: ['Nghĩ dơi (netopýr) là chim – dơi là thú.', 'Nghĩ ếch là bò sát – ếch là lưỡng cư.'],
  parentTip: 'Đi dạo rừng hoặc ao gần nhà, đếm xem con nhận ra bao nhiêu loài.',
}, [
  ['Kde žije kapr?', 'Cá chép sống ở đâu?', 'v rybníku', ['v lese', 'na louce'], 'Trong ao (rybník).'],
  ['Kde žije veverka?', 'Sóc sống ở đâu?', 'v lese', ['v rybníku', 'na poli pod zemí'], 'Trong rừng.'],
  ['Kde roste pampeliška?', 'Hoa bồ công anh mọc ở đâu?', 'na louce', ['v rybníku', 'v jeskyni'], 'Trên đồng cỏ (louka).'],
  ['Doplň potravní řetězec: tráva → zajíc → ?', 'Điền chuỗi thức ăn: cỏ → thỏ → ?', 'liška', ['kráva', 'ovce'], 'Cáo (liška) ăn thỏ.'],
  ['Žába je…', 'Con ếch là…', 'obojživelník', ['plaz', 'savec'], 'Lưỡng cư (obojživelník).'],
  ['Ještěrka je…', 'Thằn lằn là…', 'plaz', ['obojživelník', 'ryba'], 'Bò sát (plaz).'],
  ['Netopýr je…', 'Con dơi là…', 'savec', ['pták', 'hmyz'], 'Thú (savec) – dơi cho con bú.'],
  ['Který jehličnatý strom na zimu shazuje jehličí?', 'Cây lá kim nào rụng lá vào mùa đông?', 'modřín', ['smrk', 'jedle'], 'Cây thông rụng lá (modřín).'],
  ['Co jsou houby?', 'Nấm thuộc nhóm nào?', 'samostatná říše – nejsou rostliny ani živočichové', ['druh rostlin', 'druh živočichů'], 'Nấm là một giới riêng, không phải thực vật cũng không phải động vật.'],
])

const plants4 = bankLesson({ ...pr, id: 'pr4-plants', grade: 4, icon: '🍄',
  title: { cs: 'Rostliny a houby', vi: 'Thực vật và nấm' },
  theory: [
    { cs: 'Zelené rostliny si vyrábějí živiny ze světla, vody a oxidu uhličitého. Uvolňují kyslík.', vi: 'Cây xanh tự tạo chất dinh dưỡng từ ánh sáng, nước và khí CO₂, rồi thải ra khí oxy (quang hợp).' },
    { cs: 'Houba má klobouk a třeň. Některé houby jsou jedovaté!', vi: 'Nấm có mũ (klobouk) và thân (třeň). Một số nấm rất độc!' },
    { cs: 'Neznámé houby nikdy nesbíráme a nejíme.', vi: 'Không bao giờ hái hay ăn nấm không biết rõ.' },
  ],
  terms: [{ cs: 'fotosyntéza', vi: 'quang hợp' }, { cs: 'kyslík, oxid uhličitý', vi: 'oxy, khí CO₂' }, { cs: 'klobouk, třeň', vi: 'mũ nấm, thân nấm' }, { cs: 'jedovatý', vi: 'độc' }],
  remember: { cs: 'světlo + voda + oxid uhličitý → živiny + kyslík', vi: 'ánh sáng + nước + CO₂ → chất dinh dưỡng + oxy' },
  phrases: [{ cs: 'Tuhle houbu neznáme – nesbíráme ji.', vi: 'Nấm này mình không biết – không hái.' }],
  mistakes: ['Hái nấm theo kinh nghiệm ở Việt Nam – nấm độc ở châu Âu rất giống nấm ăn được.'],
  parentTip: 'Người Séc rất thích hái nấm. Dặn con: chỉ hái khi có người lớn sành nấm đi cùng.',
}, [
  ['Jaký plyn rostliny uvolňují do vzduchu?', 'Cây thải ra khí gì?', 'kyslík', ['kouř', 'páru z výfuku'], 'Khí oxy (kyslík).'],
  ['Co potřebuje zelená rostlina, aby si vyrobila živiny?', 'Cây xanh cần gì để tự tạo chất dinh dưỡng?', 'světlo', ['tmu', 'mráz'], 'Ánh sáng.'],
  ['Jak se jmenuje horní část houby?', 'Phần trên của cây nấm gọi là gì?', 'klobouk', ['kořen', 'list'], 'Mũ nấm (klobouk).'],
  ['Která houba je smrtelně jedovatá?', 'Loại nấm nào cực độc?', 'muchomůrka zelená', ['hřib smrkový', 'bedla vysoká'], 'Nấm độc tán xanh (muchomůrka zelená) – có thể gây tử vong.'],
  ['Jak se jmenuje výroba živin v listech pomocí světla?', 'Quá trình tạo chất dinh dưỡng trong lá nhờ ánh sáng gọi là gì?', 'fotosyntéza', ['trávení', 'kvašení'], 'Quang hợp (fotosyntéza).'],
  ['Která část rostliny nese listy a květy?', 'Phần nào của cây mang lá và hoa?', 'stonek', ['kořen', 'semeno'], 'Thân cây (stonek).'],
  ['Co uděláme s houbou, kterou neznáme?', 'Gặp nấm không biết thì làm gì?', 'nesbíráme ji', ['ochutnáme ji', 'dáme ji do polévky'], 'Không hái.'],
  ['Jaký plyn rostliny ze vzduchu přijímají?', 'Cây hấp thụ khí gì từ không khí?', 'oxid uhličitý', ['kyslík', 'dusík z hnojiva'], 'Khí CO₂ (oxid uhličitý).'],
  ['Proč jsou listy zelené?', 'Vì sao lá cây màu xanh?', 'obsahují zelené barvivo chlorofyl', ['jsou natřené barvou', 'odráží se v nich tráva'], 'Vì có chất diệp lục (chlorofyl).'],
])

const matter = bankLesson({ ...pr, id: 'pr4-matter', grade: 4, icon: '🧪',
  title: { cs: 'Látky a jejich vlastnosti', vi: 'Các chất và tính chất' },
  theory: [
    { cs: 'Látky jsou pevné, kapalné a plynné.', vi: 'Chất có 3 trạng thái: rắn, lỏng, khí.' },
    { cs: 'Teplotu měříme teploměrem ve stupních Celsia (°C). Hmotnost vážíme v kilogramech.', vi: 'Đo nhiệt độ bằng nhiệt kế (°C). Đo khối lượng bằng ki-lô-gam.' },
    { cs: 'Magnet přitahuje železo. Cukr a sůl se ve vodě rozpustí, písek ne.', vi: 'Nam châm hút sắt. Đường và muối tan trong nước, cát thì không.' },
  ],
  terms: [{ cs: 'pevná, kapalná, plynná látka', vi: 'chất rắn, lỏng, khí' }, { cs: 'teploměr', vi: 'nhiệt kế' }, { cs: 'rozpustit se', vi: 'hòa tan' }, { cs: 'magnet', vi: 'nam châm' }],
  remember: { cs: 'pevná – kapalná – plynná', vi: 'rắn – lỏng – khí' },
  phrases: [{ cs: 'Rozpustí se to ve vodě?', vi: 'Cái này có tan trong nước không?' }],
  mistakes: ['Nghĩ nam châm hút mọi kim loại – nhôm và đồng không bị hút.'],
  parentTip: 'Thí nghiệm ở bếp: hòa đường, muối, cát vào nước; thử nam châm với thìa, đồng xu.',
}, [
  ['Kámen je látka…', 'Hòn đá là chất…', 'pevná', ['kapalná', 'plynná'], 'Chất rắn.'],
  ['Voda při pokojové teplotě je…', 'Nước ở nhiệt độ phòng là…', 'kapalná', ['pevná', 'plynná'], 'Chất lỏng.'],
  ['Vzduch je látka…', 'Không khí là chất…', 'plynná', ['pevná', 'kapalná'], 'Chất khí.'],
  ['Čím měříme teplotu?', 'Đo nhiệt độ bằng gì?', 'teploměrem', ['metrem', 'váhou'], 'Nhiệt kế (teploměr).'],
  ['Co magnet přitahuje?', 'Nam châm hút cái gì?', 'železný hřebík', ['dřevěnou kostku', 'skleněnou kuličku'], 'Đinh sắt.'],
  ['Co se ve vodě rozpustí?', 'Chất nào tan trong nước?', 'cukr', ['písek', 'kamínek'], 'Đường.'],
  ['V čem měříme hmotnost?', 'Khối lượng đo bằng đơn vị nào?', 'v kilogramech', ['v metrech', 've stupních'], 'Ki-lô-gam (kg).'],
  ['Co se stane s ledem v teple?', 'Băng gặp nóng thì sao?', 'roztaje', ['ztvrdne', 'zezelená'], 'Tan chảy (roztaje).'],
  ['Který kov magnet NEPŘITAHUJE?', 'Kim loại nào nam châm KHÔNG hút?', 'hliník', ['železo', 'ocel'], 'Nhôm (hliník).'],
])

const weather = bankLesson({ ...pr, id: 'pr4-weather', grade: 4, icon: '🌦️',
  title: { cs: 'Počasí', vi: 'Thời tiết' },
  theory: [
    { cs: 'Počasí tvoří teplota, srážky, vítr a oblačnost.', vi: 'Thời tiết gồm nhiệt độ, lượng mưa (srážky), gió và mây.' },
    { cs: 'Srážky: déšť, sníh, kroupy.', vi: 'Giáng thủy: mưa, tuyết, mưa đá.' },
    { cs: 'Duha vzniká, když slunce svítí do kapek deště.', vi: 'Cầu vồng xuất hiện khi mặt trời chiếu vào giọt mưa.' },
  ],
  terms: [{ cs: 'srážky', vi: 'giáng thủy (mưa, tuyết…)' }, { cs: 'kroupy', vi: 'mưa đá' }, { cs: 'předpověď počasí', vi: 'dự báo thời tiết' }],
  remember: { cs: 'teplota · srážky · vítr · oblačnost', vi: 'nhiệt độ · mưa tuyết · gió · mây' },
  phrases: [{ cs: 'Jaká bude zítra předpověď?', vi: 'Dự báo ngày mai thế nào?' }],
  mistakes: ['Nhầm sương mù (mlha) là giáng thủy.'],
  parentTip: 'Xem dự báo thời tiết tiếng Séc cùng con mỗi tối 1 phút.',
}, [
  ['Co patří mezi srážky?', 'Cái nào là giáng thủy?', 'sníh', ['vítr', 'duha'], 'Tuyết.'],
  ['Čím měříme teplotu vzduchu?', 'Đo nhiệt độ không khí bằng gì?', 'teploměrem', ['kompasem', 'pravítkem'], 'Nhiệt kế.'],
  ['Kdy je v Česku obvykle nejtepleji?', 'Ở Séc thường nóng nhất vào khi nào?', 'v létě', ['v zimě', 'na podzim'], 'Mùa hè.'],
  ['Kroupy jsou…', 'Kroupy là…', 'kousky ledu padající z mraků', ['silný vítr', 'mlha'], 'Mưa đá.'],
  ['Kdy vzniká duha?', 'Cầu vồng xuất hiện khi nào?', 'když slunce svítí do kapek deště', ['v noci', 'když sněží'], 'Khi mặt trời chiếu vào giọt mưa.'],
  ['Vítr je…', 'Gió là…', 'proudění vzduchu', ['padající voda', 'světlo'], 'Không khí chuyển động.'],
  ['Co ukazuje předpověď počasí?', 'Dự báo thời tiết cho biết gì?', 'jaké bude počasí', ['co je v televizi', 'kolik je hodin'], 'Thời tiết sắp tới.'],
  ['Mlha je…', 'Sương mù là…', 'mrak u země', ['druh větru', 'led na silnici'], 'Đám mây sát mặt đất.'],
  ['Při jaké teplotě začíná místo deště padat sníh?', 'Dưới nhiệt độ nào thì có tuyết thay vì mưa?', 'kolem 0 °C a níž', ['nad 20 °C', 'jen při 100 °C'], 'Khoảng 0 °C trở xuống.'],
])

const body5 = bankLesson({ ...pr, id: 'pr5-body', grade: 5, icon: '🫀',
  title: { cs: 'Lidské tělo', vi: 'Cơ thể người' },
  theory: [
    { cs: 'Kostra má asi 206 kostí. Chrání orgány a drží tělo.', vi: 'Bộ xương có khoảng 206 xương, bảo vệ nội tạng và nâng đỡ cơ thể.' },
    { cs: 'Srdce pumpuje krev. Krev roznáší kyslík a živiny.', vi: 'Tim bơm máu. Máu mang oxy và chất dinh dưỡng đi khắp cơ thể.' },
    { cs: 'Plícemi dýcháme. Mozek řídí celé tělo. Trávení začíná v ústech.', vi: 'Thở bằng phổi. Não điều khiển cả cơ thể. Tiêu hóa bắt đầu từ miệng.' },
  ],
  terms: [{ cs: 'kostra', vi: 'bộ xương' }, { cs: 'srdce, plíce, mozek', vi: 'tim, phổi, não' }, { cs: 'žaludek, střeva', vi: 'dạ dày, ruột' }, { cs: 'krev', vi: 'máu' }],
  remember: { cs: 'srdce – krev · plíce – dýchání · mozek – řízení', vi: 'tim – máu · phổi – thở · não – điều khiển' },
  phrases: [{ cs: 'Který orgán pumpuje krev?', vi: 'Cơ quan nào bơm máu?' }],
  mistakes: ['Nghĩ tiêu hóa bắt đầu ở dạ dày – thật ra bắt đầu ở miệng.'],
  parentTip: 'Cho con đặt tay lên ngực nghe tim đập, rồi đếm nhịp sau khi chạy.',
}, [
  ['Který orgán pumpuje krev?', 'Cơ quan nào bơm máu?', 'srdce', ['plíce', 'žaludek'], 'Tim (srdce).'],
  ['Čím dýcháme?', 'Thở bằng cơ quan nào?', 'plícemi', ['srdcem', 'játry'], 'Phổi (plíce).'],
  ['Který orgán řídí celé tělo?', 'Cơ quan nào điều khiển cả cơ thể?', 'mozek', ['žaludek', 'ledviny'], 'Não (mozek).'],
  ['Kolik kostí má dospělý člověk?', 'Người lớn có khoảng bao nhiêu xương?', 'asi 206', ['asi 50', 'asi 1 000'], 'Khoảng 206 xương.'],
  ['Kde začíná trávení?', 'Tiêu hóa bắt đầu ở đâu?', 'v ústech', ['v žaludku', 've střevech'], 'Ở miệng.'],
  ['Co roznáší krev po těle?', 'Máu mang gì đi khắp cơ thể?', 'kyslík a živiny', ['jen vodu', 'vzduch z plic beze změny'], 'Oxy và chất dinh dưỡng.'],
  ['Nejdelší kost v těle je…', 'Xương dài nhất cơ thể là…', 'stehenní kost', ['lebka', 'žebro'], 'Xương đùi (stehenní kost).'],
  ['Co chrání srdce a plíce?', 'Bộ phận nào bảo vệ tim và phổi?', 'hrudník (žebra)', ['lebka', 'pánev'], 'Lồng ngực (các xương sườn).'],
  ['Který orgán čistí krev a tvoří moč?', 'Cơ quan nào lọc máu và tạo nước tiểu?', 'ledviny', ['plíce', 'srdce'], 'Thận (ledviny).'],
])

const space = bankLesson({ ...pr, id: 'pr5-space', grade: 5, icon: '🪐',
  title: { cs: 'Vesmír a Země', vi: 'Vũ trụ và Trái Đất' },
  theory: [
    { cs: 'Slunce je hvězda. Kolem něj obíhá 8 planet.', vi: 'Mặt Trời là một ngôi sao. Có 8 hành tinh quay quanh nó.' },
    { cs: 'Planety: Merkur, Venuše, Země, Mars, Jupiter, Saturn, Uran, Neptun.', vi: 'Thứ tự: Sao Thủy, Sao Kim, Trái Đất, Sao Hỏa, Sao Mộc, Sao Thổ, Sao Thiên Vương, Sao Hải Vương.' },
    { cs: 'Země se otočí kolem osy za 24 hodin (den a noc). Kolem Slunce oběhne za 1 rok.', vi: 'Trái Đất tự quay một vòng mất 24 giờ (ngày và đêm), quay quanh Mặt Trời mất 1 năm.' },
  ],
  terms: [{ cs: 'hvězda', vi: 'ngôi sao' }, { cs: 'planeta', vi: 'hành tinh' }, { cs: 'Měsíc', vi: 'Mặt Trăng' }, { cs: 'sluneční soustava', vi: 'hệ Mặt Trời' }],
  remember: { cs: 'Merkur, Venuše, Země, Mars, Jupiter, Saturn, Uran, Neptun', vi: '8 hành tinh theo thứ tự từ gần Mặt Trời ra xa' },
  phrases: [{ cs: 'Proč je den a noc?', vi: 'Vì sao có ngày và đêm?' }],
  mistakes: ['Nghĩ Mặt Trời quay quanh Trái Đất.', 'Nhầm „Měsíc“ (Mặt Trăng) với „měsíc“ (tháng).'],
  parentTip: 'Buổi tối nhìn Mặt Trăng cùng con, kể tên 8 hành tinh bằng tiếng Séc.',
}, [
  ['Slunce je…', 'Mặt Trời là…', 'hvězda', ['planeta', 'měsíc'], 'Một ngôi sao (hvězda).'],
  ['Na které planetě žijeme?', 'Mình sống trên hành tinh nào?', 'na Zemi', ['na Marsu', 'na Venuši'], 'Trái Đất (Země).'],
  ['Kolik planet má sluneční soustava?', 'Hệ Mặt Trời có mấy hành tinh?', '8', ['9', '12'], '8 hành tinh (Pluto không còn là hành tinh).'],
  ['Která planeta je nejblíže Slunci?', 'Hành tinh gần Mặt Trời nhất?', 'Merkur', ['Mars', 'Neptun'], 'Sao Thủy (Merkur).'],
  ['Největší planeta je…', 'Hành tinh lớn nhất là…', 'Jupiter', ['Země', 'Merkur'], 'Sao Mộc (Jupiter).'],
  ['Za jak dlouho se Země otočí kolem své osy?', 'Trái Đất tự quay một vòng mất bao lâu?', 'za 24 hodin', ['za 1 rok', 'za 1 hodinu'], '24 giờ – tạo ra ngày và đêm.'],
  ['Za jak dlouho oběhne Země kolem Slunce?', 'Trái Đất quay quanh Mặt Trời một vòng mất bao lâu?', 'za 1 rok', ['za 1 den', 'za 1 měsíc'], '1 năm.'],
  ['Měsíc je…', 'Mặt Trăng là…', 'přirozená družice Země', ['hvězda', 'planeta'], 'Vệ tinh tự nhiên của Trái Đất.'],
  ['Která planeta má výrazné prstence?', 'Hành tinh nào có vành đai nổi bật?', 'Saturn', ['Mars', 'Merkur'], 'Sao Thổ (Saturn).'],
])

const energy = bankLesson({ ...pr, id: 'pr5-energy', grade: 5, icon: '⚡',
  title: { cs: 'Energie a třídění odpadu', vi: 'Năng lượng và phân loại rác' },
  theory: [
    { cs: 'Obnovitelné zdroje: slunce, vítr, voda. Neobnovitelné: uhlí, ropa, zemní plyn.', vi: 'Nguồn tái tạo: mặt trời, gió, nước. Không tái tạo: than, dầu mỏ, khí đốt.' },
    { cs: 'Elektrický proud vedou kovy, nevede ho plast ani dřevo.', vi: 'Kim loại dẫn điện, nhựa và gỗ không dẫn điện.' },
    { cs: 'Třídíme: plast – žlutá, papír – modrá, sklo – zelená (čiré sklo i bílá) nádoba.', vi: 'Phân loại rác ở Séc: nhựa – thùng vàng, giấy – thùng xanh dương, thủy tinh – thùng xanh lá (thủy tinh trong có thể thùng trắng).' },
  ],
  terms: [{ cs: 'obnovitelný zdroj', vi: 'nguồn tái tạo' }, { cs: 'elektrárna', vi: 'nhà máy điện' }, { cs: 'třídění odpadu', vi: 'phân loại rác' }],
  remember: { cs: 'žlutá – plast · modrá – papír · zelená – sklo', vi: 'vàng – nhựa · xanh dương – giấy · xanh lá – thủy tinh' },
  phrases: [{ cs: 'Kam patří tahle lahev?', vi: 'Cái chai này bỏ vào thùng nào?' }],
  mistakes: ['Bỏ chai nhựa vào thùng giấy.'],
  parentTip: 'Cho con tự phân loại rác ở nhà theo màu thùng của Séc.',
}, [
  ['Do jaké barvy kontejneru patří plast?', 'Nhựa bỏ vào thùng màu gì?', 'do žluté', ['do modré', 'do zelené'], 'Thùng vàng.'],
  ['Do jaké barvy kontejneru patří papír?', 'Giấy bỏ vào thùng màu gì?', 'do modré', ['do žluté', 'do zelené'], 'Thùng xanh dương.'],
  ['Do jaké barvy kontejneru patří barevné sklo?', 'Thủy tinh màu bỏ thùng màu gì?', 'do zelené', ['do modré', 'do žluté'], 'Thùng xanh lá.'],
  ['Který zdroj energie je obnovitelný?', 'Nguồn năng lượng nào tái tạo được?', 'slunce', ['uhlí', 'ropa'], 'Mặt trời.'],
  ['Co dobře vede elektrický proud?', 'Vật nào dẫn điện tốt?', 'měděný drát', ['plastové pravítko', 'dřevěná tyčka'], 'Dây đồng (kim loại).'],
  ['Jak šetříme energii?', 'Tiết kiệm năng lượng bằng cách nào?', 'zhasínáme, když odcházíme z pokoje', ['necháme svítit celý den', 'otevřeme okno a topíme'], 'Tắt đèn khi ra khỏi phòng.'],
  ['V jaderné elektrárně Temelín se vyrábí…', 'Nhà máy hạt nhân Temelín sản xuất gì?', 'elektřina', ['benzín', 'plyn do sporáku'], 'Điện (elektřina) – Temelín ở Nam Bohemia, gần nhà mình.'],
  ['Proč třídíme odpad?', 'Vì sao phân loại rác?', 'aby se mohl znovu využít', ['aby byl těžší', 'aby se rychleji spálil'], 'Để tái chế.'],
  ['Který zdroj energie je neobnovitelný?', 'Nguồn nào KHÔNG tái tạo được?', 'uhlí', ['vítr', 'voda'], 'Than đá (uhlí).'],
])

const ecology = bankLesson({ ...pr, id: 'pr5-ecology', grade: 5, icon: '🌍',
  title: { cs: 'Člověk a ochrana přírody', vi: 'Con người và bảo vệ thiên nhiên' },
  theory: [
    { cs: 'Chráněná území: národní parky (NP) a chráněné krajinné oblasti (CHKO).', vi: 'Khu bảo tồn: vườn quốc gia (NP) và khu bảo vệ cảnh quan (CHKO).' },
    { cs: 'Nejstarší národní park v Česku je Krkonošský národní park (KRNAP).', vi: 'Vườn quốc gia lâu đời nhất ở Séc là Krkonoše (KRNAP).' },
    { cs: 'V Česku jsou 4 národní parky: Krkonoše, Šumava, Podyjí a České Švýcarsko.', vi: 'Séc có 4 vườn quốc gia: Krkonoše, Šumava (gần Vyšší Brod), Podyjí, České Švýcarsko.' },
  ],
  terms: [{ cs: 'národní park', vi: 'vườn quốc gia' }, { cs: 'CHKO', vi: 'khu bảo vệ cảnh quan' }, { cs: 'znečištění', vi: 'ô nhiễm' }, { cs: 'chráněný druh', vi: 'loài được bảo vệ' }],
  remember: { cs: 'NP: Krkonoše, Šumava, Podyjí, České Švýcarsko', vi: '4 vườn quốc gia của Séc' },
  phrases: [{ cs: 'V národním parku netrháme květiny.', vi: 'Trong vườn quốc gia không hái hoa.' }],
  mistakes: ['Nhầm CHKO với vườn quốc gia – CHKO bảo vệ ít nghiêm ngặt hơn.'],
  parentTip: 'Šumava ở ngay gần Vyšší Brod – một chuyến đi bộ cuối tuần là bài học sống động.',
}, [
  ['Co v národním parku nesmíme?', 'Trong vườn quốc gia không được làm gì?', 'trhat chráněné květiny', ['chodit po turistické cestě', 'fotit'], 'Hái hoa được bảo vệ.'],
  ['Co znečišťuje vzduch?', 'Cái gì làm ô nhiễm không khí?', 'výfukové plyny aut', ['stromy', 'déšť'], 'Khí thải ô tô.'],
  ['Který národní park je u nás na jihu Čech?', 'Vườn quốc gia nào ở Nam Bohemia?', 'Šumava', ['Podyjí', 'Krkonoše'], 'Šumava.'],
  ['Nejstarší národní park v Česku je…', 'Vườn quốc gia lâu đời nhất ở Séc là…', 'Krkonošský národní park', ['Národní park Šumava', 'Národní park Podyjí'], 'Krkonoše (thành lập 1963).'],
  ['Kolik národních parků má Česko?', 'Séc có mấy vườn quốc gia?', '4', ['2', '10'], '4 vườn quốc gia: Krkonoše, Šumava, Podyjí, České Švýcarsko.'],
  ['Zkratka CHKO znamená…', 'CHKO là viết tắt của…', 'chráněná krajinná oblast', ['česká hora kopcovitá', 'chata u kostela'], 'Khu bảo vệ cảnh quan.'],
  ['Co pomáhá přírodě?', 'Điều gì giúp thiên nhiên?', 'sázet stromy', ['vyhazovat odpadky do lesa', 'pálit plasty'], 'Trồng cây.'],
  ['Ve kterém národním parku je Sněžka?', 'Núi Sněžka nằm trong vườn quốc gia nào?', 'v Krkonošském národním parku', ['v NP Šumava', 'v NP Podyjí'], 'Krkonoše.'],
  ['Který národní park je na hranici s Rakouskem u Znojma?', 'Vườn quốc gia nào ở biên giới Áo gần Znojmo?', 'Podyjí', ['České Švýcarsko', 'Krkonoše'], 'Podyjí.'],
])

// ======================= VLASTIVĚDA =======================
const KRAJE: [string, string][] = [
  ['Jihočeský', 'České Budějovice'], ['Jihomoravský', 'Brno'], ['Moravskoslezský', 'Ostrava'], ['Plzeňský', 'Plzeň'],
  ['Ústecký', 'Ústí nad Labem'], ['Liberecký', 'Liberec'], ['Královéhradecký', 'Hradec Králové'], ['Pardubický', 'Pardubice'],
  ['Vysočina', 'Jihlava'], ['Olomoucký', 'Olomouc'], ['Zlínský', 'Zlín'], ['Karlovarský', 'Karlovy Vary'],
]
export const CZ_KRAJE = KRAJE
const krajItems: Item[] = [
  ['Kolik krajů má Česká republika (včetně Prahy)?', 'Séc có bao nhiêu vùng (kraj), tính cả Praha?', '14', ['8', '20'], '14 vùng: 13 vùng + thủ đô Praha.'],
  ['Ve kterém kraji leží Vyšší Brod?', 'Vyšší Brod thuộc vùng nào?', 'v Jihočeském', ['v Plzeňském', 've Zlínském'], 'Vùng Nam Bohemia (Jihočeský kraj).'],
  ...KRAJE.map(([k, c], i): Item => {
    const wrong = [KRAJE[(i + 3) % KRAJE.length][1], KRAJE[(i + 7) % KRAJE.length][1]]
    return [k === 'Vysočina' ? 'Krajské město kraje Vysočina je…' : `Krajské město ${k}ého kraje je…`.replace('ýého', 'ého'), `Thủ phủ vùng ${k} là…`, c, wrong, `${k}: ${c}.`]
  }),
]
const kraje = bankLesson({ ...vl, id: 'v4-kraje', grade: 4, icon: '🗺️',
  title: { cs: 'Kraje a krajská města', vi: 'Các vùng (kraj) và thủ phủ' },
  theory: [
    { cs: 'Česko má 14 krajů – 13 krajů a hlavní město Praha.', vi: 'Séc có 14 vùng: 13 vùng và thủ đô Praha.' },
    { cs: 'Žijeme v Jihočeském kraji, krajské město jsou České Budějovice.', vi: 'Mình sống ở vùng Nam Bohemia, thủ phủ là České Budějovice.' },
    { cs: 'Úřad Středočeského kraje sídlí v Praze.', vi: 'Trụ sở vùng Trung Bohemia đặt tại Praha.' },
  ],
  terms: [{ cs: 'kraj', vi: 'vùng (tương đương tỉnh)' }, { cs: 'krajské město', vi: 'thủ phủ vùng' }, { cs: 'obec', vi: 'xã, thị trấn' }],
  remember: { cs: 'Jihočeský kraj – České Budějovice', vi: 'Vùng của nhà mình – thủ phủ České Budějovice' },
  phrases: [{ cs: 'Ve kterém kraji bydlíme?', vi: 'Mình sống ở vùng nào?' }],
  mistakes: ['Nghĩ Brno là thủ đô – Brno là thành phố lớn thứ hai, thủ phủ vùng Nam Moravia.'],
  parentTip: 'Mở bản đồ các vùng (kraje) của Séc, đánh dấu những nơi gia đình đã đi.',
}, krajItems)

const geo4 = bankLesson({ ...vl, id: 'v4-geo', grade: 4, icon: '🏔️',
  title: { cs: 'Povrch a vodstvo Česka', vi: 'Địa hình và sông hồ của Séc' },
  theory: [
    { cs: 'Česko je vnitrozemský stát – nemá moře.', vi: 'Séc không giáp biển.' },
    { cs: 'Pohoří: Krkonoše (Sněžka 1 603 m), Šumava, Jeseníky, Beskydy, Krušné hory.', vi: 'Các dãy núi: Krkonoše (đỉnh Sněžka 1 603 m), Šumava, Jeseníky, Beskydy, Krušné hory.' },
    { cs: 'Vltava se vlévá do Labe u Mělníka. Labe teče do Severního moře.', vi: 'Sông Vltava đổ vào sông Labe ở Mělník. Sông Labe chảy ra Biển Bắc.' },
  ],
  terms: [{ cs: 'pohoří', vi: 'dãy núi' }, { cs: 'řeka, rybník, přehrada', vi: 'sông, ao, hồ đập' }, { cs: 'vnitrozemský stát', vi: 'nước không giáp biển' }],
  remember: { cs: 'Sněžka · Vltava → Labe → Severní moře · Lipno', vi: 'Núi cao nhất · đường đi của sông · hồ lớn nhất' },
  phrases: [{ cs: 'Kam teče Vltava?', vi: 'Sông Vltava chảy về đâu?' }],
  mistakes: ['Nghĩ sông Vltava chảy ra biển trực tiếp – nó đổ vào sông Labe.'],
  parentTip: 'Hồ Lipno và sông Vltava ở ngay Vyšší Brod – cho con xem nơi sông bắt đầu chảy về Praha.',
}, [
  ['Má Česko moře?', 'Séc có biển không?', 'ne, je to vnitrozemský stát', ['ano, Baltské moře', 'ano, Jaderské moře'], 'Không, Séc không giáp biển.'],
  ['Nejvyšší hora Česka je…', 'Núi cao nhất Séc là…', 'Sněžka', ['Lysá hora', 'Plechý'], 'Sněžka (1 603 m).'],
  ['Ve kterém pohoří je Sněžka?', 'Sněžka thuộc dãy núi nào?', 'v Krkonoších', ['na Šumavě', 'v Beskydech'], 'Krkonoše.'],
  ['Do které řeky se vlévá Vltava?', 'Sông Vltava đổ vào sông nào?', 'do Labe', ['do Moravy', 'do Dunaje'], 'Sông Labe (ở Mělník).'],
  ['Kam teče Labe?', 'Sông Labe chảy ra đâu?', 'do Severního moře', ['do Černého moře', 'do Středozemního moře'], 'Biển Bắc.'],
  ['Které pohoří je na jihozápadě Česka?', 'Dãy núi nào ở phía tây nam Séc?', 'Šumava', ['Krkonoše', 'Jeseníky'], 'Šumava.'],
  ['Největší vodní nádrž v Česku podle rozlohy je…', 'Hồ chứa lớn nhất Séc theo diện tích là…', 'Lipno', ['Orlík', 'Slapy'], 'Lipno (gần Vyšší Brod).'],
  ['Největší rybník v Česku je…', 'Ao (rybník) lớn nhất Séc là…', 'Rožmberk', ['Máchovo jezero', 'Lipno'], 'Rožmberk (ở Třeboň).'],
  ['Kam teče řeka Morava?', 'Sông Morava chảy vào đâu?', 'do Dunaje', ['do Labe', 'do Vltavy'], 'Sông Danube (Dunaj) → Biển Đen.'],
])

const neighbors = bankLesson({ ...vl, id: 'v4-neighbors', grade: 4, icon: '🤝',
  title: { cs: 'Sousední státy', vi: 'Các nước láng giềng' },
  theory: [
    { cs: 'Česko sousedí s Německem, Polskem, Slovenskem a Rakouskem.', vi: 'Séc giáp Đức, Ba Lan, Slovakia và Áo.' },
    { cs: 'Na jihu je Rakousko, na severu Polsko, na západě Německo, na východě Slovensko.', vi: 'Phía nam: Áo · bắc: Ba Lan · tây: Đức · đông: Slovakia.' },
    { cs: 'Česko je členem Evropské unie od roku 2004.', vi: 'Séc là thành viên EU từ năm 2004.' },
  ],
  terms: [{ cs: 'Německo, Polsko, Slovensko, Rakousko', vi: 'Đức, Ba Lan, Slovakia, Áo' }, { cs: 'hranice', vi: 'biên giới' }, { cs: 'Evropská unie', vi: 'Liên minh châu Âu' }],
  remember: { cs: 'S – Polsko · J – Rakousko · Z – Německo · V – Slovensko', vi: 'Bắc – Ba Lan · Nam – Áo · Tây – Đức · Đông – Slovakia' },
  phrases: [{ cs: 'Se kterým státem sousedíme na jihu?', vi: 'Phía nam mình giáp nước nào?' }],
  mistakes: ['Nhầm Slovensko (Slovakia) với Slovinsko (Slovenia).'],
  parentTip: 'Tiệm của nhà mình ở sát biên giới Áo – kể cho con nghe khách hàng đến từ Rakousko.',
}, [
  ['Se kterým státem sousedí Česko na jihu?', 'Phía nam Séc giáp nước nào?', 's Rakouskem', ['s Polskem', 's Německem'], 'Áo (Rakousko).'],
  ['Se kterým státem sousedí Česko na severu?', 'Phía bắc Séc giáp nước nào?', 's Polskem', ['s Rakouskem', 'se Slovenskem'], 'Ba Lan (Polsko).'],
  ['Hlavní město Rakouska je…', 'Thủ đô của Áo là…', 'Vídeň', ['Bratislava', 'Berlín'], 'Viên (Vídeň).'],
  ['Se kterým státem sousedí Česko na východě?', 'Phía đông Séc giáp nước nào?', 'se Slovenskem', ['s Německem', 's Maďarskem'], 'Slovakia (Slovensko).'],
  ['Hlavní město Slovenska je…', 'Thủ đô của Slovakia là…', 'Bratislava', ['Vídeň', 'Varšava'], 'Bratislava.'],
  ['Hlavní město Německa je…', 'Thủ đô của Đức là…', 'Berlín', ['Mnichov', 'Vídeň'], 'Berlin (Berlín).'],
  ['S kolika státy sousedí Česko?', 'Séc giáp mấy nước?', 'se čtyřmi', ['se dvěma', 's šesti'], '4 nước.'],
  ['Hlavní město Polska je…', 'Thủ đô của Ba Lan là…', 'Varšava', ['Krakov', 'Bratislava'], 'Warszawa (Varšava).'],
  ['Od kterého roku je Česko v Evropské unii?', 'Séc gia nhập EU năm nào?', '2004', ['1993', '2015'], 'Năm 2004.'],
])

const state = bankLesson({ ...vl, id: 'v4-state', grade: 4, icon: '🏛️',
  title: { cs: 'Stát a jeho symboly', vi: 'Nhà nước và biểu tượng quốc gia' },
  theory: [
    { cs: 'V čele státu je prezident. Sídlí na Pražském hradě.', vi: 'Đứng đầu nhà nước là tổng thống, làm việc tại Lâu đài Praha.' },
    { cs: 'Zákony schvaluje Parlament: Poslanecká sněmovna a Senát.', vi: 'Luật do Quốc hội thông qua, gồm Hạ viện (Poslanecká sněmovna) và Thượng viện (Senát).' },
    { cs: 'Vládu vede předseda vlády (premiér).', vi: 'Chính phủ do thủ tướng (premiér) đứng đầu.' },
  ],
  terms: [{ cs: 'prezident', vi: 'tổng thống' }, { cs: 'vláda, premiér', vi: 'chính phủ, thủ tướng' }, { cs: 'parlament', vi: 'quốc hội' }, { cs: 'zákon', vi: 'luật' }, { cs: 'státní svátek', vi: 'ngày lễ quốc gia' }],
  remember: { cs: 'prezident · vláda · parlament (sněmovna + senát)', vi: 'tổng thống · chính phủ · quốc hội (2 viện)' },
  phrases: [{ cs: 'Kde sídlí prezident?', vi: 'Tổng thống làm việc ở đâu?' }],
  mistakes: ['Nhầm „prezident“ và „premiér“ (thủ tướng).'],
  parentTip: 'Ngày 28/10 là quốc khánh Séc – kể cho con nghe ý nghĩa ngày nghỉ này.',
}, [
  ['Kdo stojí v čele České republiky?', 'Ai là nguyên thủ nước Séc?', 'prezident', ['král', 'starosta'], 'Tổng thống (prezident).'],
  ['Kde sídlí prezident?', 'Tổng thống làm việc ở đâu?', 'na Pražském hradě', ['na Karlštejně', 'v Brně'], 'Lâu đài Praha (Pražský hrad).'],
  ['Kdo vede vládu?', 'Ai đứng đầu chính phủ?', 'předseda vlády (premiér)', ['prezident', 'hejtman'], 'Thủ tướng.'],
  ['Kdo schvaluje zákony?', 'Ai thông qua luật?', 'Parlament', ['policie', 'soud'], 'Quốc hội (Parlament).'],
  ['Parlament má Poslaneckou sněmovnu a…', 'Quốc hội gồm Hạ viện và…', 'Senát', ['vládu', 'krajský úřad'], 'Thượng viện (Senát).'],
  ['28. října slavíme…', 'Ngày 28/10 kỷ niệm…', 'vznik Československa v roce 1918', ['Vánoce', 'Den matek'], 'Ngày thành lập Tiệp Khắc năm 1918.'],
  ['Kdo vede kraj?', 'Ai đứng đầu một vùng (kraj)?', 'hejtman', ['prezident', 'starosta'], 'Chủ tịch vùng (hejtman).'],
  ['Kdo vede obec nebo město?', 'Ai đứng đầu xã/thành phố?', 'starosta', ['hejtman', 'premiér'], 'Thị trưởng (starosta).'],
  ['1. ledna slavíme Den obnovy samostatného českého státu. Co se stalo 1. 1. 1993?', 'Ngày 1/1/1993 xảy ra sự kiện gì?', 'vznikla Česká republika', ['vzniklo Rakousko-Uhersko', 'Česko vstoupilo do EU'], 'Cộng hòa Séc ra đời (tách khỏi Tiệp Khắc).'],
])

const hist1 = bankLesson({ ...vl, id: 'v5-hist1', grade: 5, icon: '🏰',
  title: { cs: 'Pověsti a starší dějiny', vi: 'Truyền thuyết và lịch sử cổ' },
  theory: [
    { cs: 'Podle pověsti přivedl praotec Čech svůj lid na horu Říp. Kněžna Libuše věštila slávu Prahy.', vi: 'Truyền thuyết: ông tổ Čech đưa dân đến núi Říp. Nữ công tước Libuše tiên đoán Praha sẽ huy hoàng.' },
    { cs: 'Roku 863 přišli na Velkou Moravu věrozvěsti Cyril a Metoděj.', vi: 'Năm 863, hai thánh Cyril và Methodius đến Đại Moravia truyền đạo và chữ viết.' },
    { cs: 'Karel IV. založil roku 1348 univerzitu v Praze. Mistr Jan Hus byl upálen roku 1415.', vi: 'Vua Karel IV lập Đại học Praha năm 1348. Jan Hus bị thiêu năm 1415.' },
  ],
  terms: [{ cs: 'pověst', vi: 'truyền thuyết' }, { cs: 'kníže, král', vi: 'công tước, vua' }, { cs: 'Přemyslovci', vi: 'triều đại Přemysl' }, { cs: 'Lucemburkové', vi: 'triều đại Luxembourg' }],
  remember: { cs: '863 Cyril a Metoděj · 1348 univerzita · 1415 Jan Hus', vi: '3 mốc năm quan trọng' },
  phrases: [{ cs: 'Kdo byl Karel IV.?', vi: 'Karel IV là ai?' }],
  mistakes: ['Lẫn truyền thuyết (Čech, Libuše) với sự kiện lịch sử có thật.'],
  parentTip: 'Đi Praha xem cầu Karel và Lâu đài – kể chuyện Karel IV cho con nghe.',
}, [
  ['Kdo podle pověsti přivedl Čechy na horu Říp?', 'Theo truyền thuyết, ai đưa dân Séc đến núi Říp?', 'praotec Čech', ['Karel IV.', 'svatý Václav'], 'Ông tổ Čech.'],
  ['Která kněžna podle pověsti věštila slávu Prahy?', 'Nữ công tước nào tiên đoán Praha huy hoàng?', 'Libuše', ['Ludmila', 'Marie Terezie'], 'Libuše.'],
  ['Kdo je patron české země?', 'Thánh bảo hộ của đất Séc là ai?', 'svatý Václav', ['svatý Mikuláš', 'Jan Hus'], 'Thánh Václav (Wenceslas).'],
  ['Kdo nechal postavit Karlův most?', 'Ai cho xây cầu Karel?', 'Karel IV.', ['Jan Hus', 'Marie Terezie'], 'Vua Karel IV.'],
  ['Kdy přišli na Velkou Moravu Cyril a Metoděj?', 'Cyril và Methodius đến Đại Moravia năm nào?', '863', ['1348', '1918'], 'Năm 863.'],
  ['Kdy byla založena univerzita v Praze?', 'Đại học Praha thành lập năm nào?', '1348', ['863', '1774'], 'Năm 1348 – một trong những đại học cổ nhất Trung Âu.'],
  ['Kdy byl upálen mistr Jan Hus?', 'Jan Hus bị thiêu năm nào?', '1415', ['1348', '1620'], 'Năm 1415 ở Konstanz (Kostnice).'],
  ['Kdo založil podle pověsti rod Přemyslovců?', 'Theo truyền thuyết, ai lập ra dòng họ Přemysl?', 'Přemysl Oráč', ['praotec Čech', 'Karel IV.'], 'Přemysl Oráč (Přemysl người cày ruộng), chồng của Libuše.'],
  ['Kterému panovníkovi se říká „Otec vlasti“?', 'Vị vua nào được gọi là „Cha của Tổ quốc“?', 'Karel IV.', ['Václav IV.', 'Rudolf II.'], 'Karel IV.'],
])

const hist2 = bankLesson({ ...vl, id: 'v5-hist2', grade: 5, icon: '📜',
  title: { cs: 'Novější dějiny', vi: 'Lịch sử cận – hiện đại' },
  theory: [
    { cs: 'Jan Amos Komenský je „učitel národů“. Marie Terezie zavedla povinnou školní docházku (1774).', vi: 'Komenský là „người thầy của các dân tộc“. Nữ hoàng Maria Theresia đưa ra giáo dục bắt buộc (1774).' },
    { cs: 'Roku 1918 vzniklo Československo. Prvním prezidentem byl T. G. Masaryk.', vi: 'Năm 1918 Tiệp Khắc ra đời, tổng thống đầu tiên là T. G. Masaryk.' },
    { cs: 'Sametová revoluce 1989. Česká republika vznikla 1. 1. 1993, prvním prezidentem byl Václav Havel.', vi: 'Cách mạng Nhung 1989. Cộng hòa Séc ra đời 1/1/1993, tổng thống đầu tiên là Václav Havel.' },
  ],
  terms: [{ cs: 'Československo', vi: 'Tiệp Khắc' }, { cs: 'sametová revoluce', vi: 'Cách mạng Nhung' }, { cs: 'okupace', vi: 'sự chiếm đóng' }],
  remember: { cs: '1774 · 1918 · 1989 · 1993', vi: 'giáo dục bắt buộc · Tiệp Khắc · Cách mạng Nhung · Cộng hòa Séc' },
  phrases: [{ cs: 'Kdo byl první prezident?', vi: 'Tổng thống đầu tiên là ai?' }],
  mistakes: ['Nhầm năm thành lập Tiệp Khắc (1918) và Cộng hòa Séc (1993).'],
  parentTip: 'Ngày 17/11 (Cách mạng Nhung) và 28/10 là ngày nghỉ – hỏi con vì sao được nghỉ.',
}, [
  ['Kdo je „učitel národů“?', 'Ai được gọi là „người thầy của các dân tộc“?', 'Jan Amos Komenský', ['Karel IV.', 'Jan Hus'], 'Jan Amos Komenský.'],
  ['V kterém roce vzniklo Československo?', 'Tiệp Khắc ra đời năm nào?', '1918', ['1993', '1848'], 'Năm 1918.'],
  ['Kdo byl prvním prezidentem Československa?', 'Tổng thống đầu tiên của Tiệp Khắc?', 'Tomáš Garrigue Masaryk', ['Václav Havel', 'Edvard Beneš'], 'T. G. Masaryk.'],
  ['Kdy vznikla Česká republika?', 'Cộng hòa Séc ra đời khi nào?', '1. ledna 1993', ['28. října 1918', '17. listopadu 1989'], 'Ngày 1/1/1993.'],
  ['Kdo byl prvním prezidentem České republiky?', 'Tổng thống đầu tiên của Cộng hòa Séc?', 'Václav Havel', ['T. G. Masaryk', 'Václav Klaus'], 'Václav Havel.'],
  ['Ve kterém roce byla sametová revoluce?', 'Cách mạng Nhung năm nào?', '1989', ['1968', '1945'], 'Năm 1989.'],
  ['Kdo zavedl povinnou školní docházku?', 'Ai đưa ra giáo dục bắt buộc?', 'Marie Terezie', ['Karel IV.', 'Komenský'], 'Nữ hoàng Maria Theresia.'],
  ['Kdy skončila 2. světová válka v Evropě?', 'Chiến tranh thế giới thứ 2 ở châu Âu kết thúc năm nào?', '1945', ['1918', '1968'], 'Năm 1945 (8. května = ngày 8/5).'],
  ['Které vojsko obsadilo Československo v srpnu 1968?', 'Tháng 8/1968 quân đội nào chiếm đóng Tiệp Khắc?', 'vojska Varšavské smlouvy vedená SSSR', ['vojska USA', 'rakouská armáda'], 'Quân đội khối Hiệp ước Warszawa do Liên Xô dẫn đầu.'],
])

const europe = bankLesson({ ...vl, id: 'v5-europe', grade: 5, icon: '🇪🇺',
  title: { cs: 'Evropa', vi: 'Châu Âu' },
  theory: [
    { cs: 'Evropa je světadíl. Česko leží ve střední Evropě.', vi: 'Châu Âu là một châu lục. Séc nằm ở Trung Âu.' },
    { cs: 'Nejdelší řeka Evropy je Volha.', vi: 'Sông dài nhất châu Âu là sông Volga (Volha).' },
    { cs: 'Mnoho států Evropské unie platí eurem.', vi: 'Nhiều nước EU dùng đồng euro (Séc vẫn dùng korun).' },
  ],
  terms: [{ cs: 'světadíl', vi: 'châu lục' }, { cs: 'hlavní město', vi: 'thủ đô' }, { cs: 'euro', vi: 'đồng euro' }],
  remember: { cs: 'Paříž · Řím · Madrid · Londýn · Vídeň · Berlín', vi: 'Thủ đô Pháp, Ý, Tây Ban Nha, Anh, Áo, Đức' },
  phrases: [{ cs: 'Jaké je hlavní město Francie?', vi: 'Thủ đô của Pháp là gì?' }],
  mistakes: ['Nghĩ Séc dùng euro – Séc dùng korun.'],
  parentTip: 'Kể cho con các nước gia đình đã đến hoặc nơi người thân sống ở châu Âu.',
}, [
  ['Hlavní město Francie je…', 'Thủ đô của Pháp là…', 'Paříž', ['Řím', 'Madrid'], 'Paris (Paříž).'],
  ['Hlavní město Itálie je…', 'Thủ đô của Ý là…', 'Řím', ['Paříž', 'Milán'], 'Roma (Řím).'],
  ['Ve které části Evropy leží Česko?', 'Séc nằm ở phần nào của châu Âu?', 've střední Evropě', ['v severní Evropě', 'v jižní Evropě'], 'Trung Âu.'],
  ['Hlavní město Španělska je…', 'Thủ đô Tây Ban Nha là…', 'Madrid', ['Barcelona', 'Lisabon'], 'Madrid.'],
  ['Hlavní město Velké Británie je…', 'Thủ đô Vương quốc Anh là…', 'Londýn', ['Dublin', 'Edinburgh'], 'London (Londýn).'],
  ['Jakou měnou se platí v Rakousku a v Německu?', 'Áo và Đức dùng tiền gì?', 'eurem', ['korunou', 'zlotým'], 'Euro.'],
  ['Nejdelší řeka Evropy je…', 'Sông dài nhất châu Âu là…', 'Volha', ['Dunaj', 'Labe'], 'Sông Volga (Volha).'],
  ['Které moře je na jihu Evropy?', 'Biển nào ở phía nam châu Âu?', 'Středozemní moře', ['Severní moře', 'Baltské moře'], 'Địa Trung Hải.'],
  ['Hlavní město Maďarska je…', 'Thủ đô Hungary là…', 'Budapešť', ['Bukurešť', 'Bělehrad'], 'Budapest (Budapešť).'],
])

const map5 = bankLesson({ ...vl, id: 'v5-map', grade: 5, icon: '🗺️',
  title: { cs: 'Mapa a měřítko', vi: 'Bản đồ và tỉ lệ' },
  theory: [
    { cs: 'Měřítko 1 : 100 000 znamená, že 1 cm na mapě je 100 000 cm = 1 km ve skutečnosti.', vi: 'Tỉ lệ 1 : 100 000 nghĩa là 1 cm trên bản đồ = 100 000 cm = 1 km ngoài thực tế.' },
    { cs: 'Vrstevnice spojují místa se stejnou nadmořskou výškou.', vi: 'Đường đồng mức nối các điểm có cùng độ cao.' },
    { cs: 'Legenda vysvětluje mapové značky.', vi: 'Chú giải giải thích các ký hiệu trên bản đồ.' },
  ],
  terms: [{ cs: 'měřítko', vi: 'tỉ lệ bản đồ' }, { cs: 'vrstevnice', vi: 'đường đồng mức' }, { cs: 'nadmořská výška', vi: 'độ cao so với mực nước biển' }, { cs: 'legenda', vi: 'chú giải' }],
  remember: { cs: '1 : 100 000 → 1 cm = 1 km', vi: 'tỉ lệ 1 : 100 000 → 1 cm = 1 km' },
  phrases: [{ cs: 'Jak daleko to je podle mapy?', vi: 'Theo bản đồ thì xa bao nhiêu?' }],
  mistakes: ['Quên đổi cm sang km: 100 000 cm = 1 km.'],
  parentTip: 'Dùng bản đồ du lịch (turistická mapa 1 : 50 000) khi đi bộ cuối tuần.',
}, [
  ['Co vysvětluje legenda mapy?', 'Chú giải bản đồ giải thích gì?', 'mapové značky', ['měřítko', 'počasí'], 'Các ký hiệu.'],
  ['Kde je na mapě sever?', 'Trên bản đồ hướng bắc ở đâu?', 'nahoře', ['dole', 'vpravo'], 'Phía trên.'],
  ['Hnědá barva na fyzické mapě znamená…', 'Màu nâu trên bản đồ địa hình nghĩa là…', 'hory a vysoko položená místa', ['moře', 'města'], 'Núi, vùng cao.'],
  ['Měřítko 1 : 100 000 znamená, že 1 cm na mapě je ve skutečnosti…', 'Tỉ lệ 1 : 100 000 thì 1 cm trên bản đồ bằng…', '1 km', ['100 m', '10 km'], '100 000 cm = 1 km.'],
  ['Měřítko 1 : 50 000 znamená, že 1 cm na mapě je ve skutečnosti…', 'Tỉ lệ 1 : 50 000 thì 1 cm trên bản đồ bằng…', '500 m', ['5 km', '50 m'], '50 000 cm = 500 m.'],
  ['Co spojují vrstevnice?', 'Đường đồng mức nối các điểm gì?', 'místa se stejnou nadmořskou výškou', ['všechna města', 'řeky s mořem'], 'Các điểm cùng độ cao.'],
  ['Na mapě 1 : 100 000 jsou dvě města 5 cm od sebe. Jak daleko jsou ve skutečnosti?', 'Bản đồ 1 : 100 000, hai thành phố cách nhau 5 cm. Thực tế cách bao xa?', '5 km', ['50 km', '500 m'], '5 × 1 km = 5 km.'],
  ['Která mapa ukáže víc podrobností?', 'Bản đồ nào chi tiết hơn?', '1 : 10 000', ['1 : 1 000 000', '1 : 500 000'], 'Tỉ lệ 1 : 10 000 (số càng nhỏ càng chi tiết).'],
  ['Nadmořská výška Sněžky je…', 'Độ cao của núi Sněžka là…', '1 603 m', ['603 m', '3 603 m'], '1 603 m.'],
])

export const priroda = [eco, plants4, matter, weather, body5, space, energy, ecology]
export const vlast = [kraje, geo4, neighbors, state, hist1, hist2, europe, map5]
