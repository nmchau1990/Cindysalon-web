// Nội dung bài học + ca khó. Mọi con số trong đây đã tính lại bằng engine.js
(function(G){
const tbl=(h,r)=>`<div class="tw"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${r.map(q=>`<tr>${q.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;
const L=[
// ================= TOURNAMENT =================
{id:'mt1',g:'mtt',t:'Chip trong giải không phải là tiền',s:'ICM và vì sao call khó hơn đẩy',b:`
<p>Cash game: 1 chip = 1 chip. Tournament: chip thắng thêm luôn đáng giá <b>ít hơn</b> chip mất đi. Mô hình ICM đổi stack của cả bàn ra tiền thưởng thật.</p>
<p>Ví dụ: còn 4 người, stack bằng nhau, giải 50/30/20. Mỗi người có 25% quỹ. Thắng all-in, bạn lên 38,3% (thêm 13,3). Thua thì về 0 (mất 25). Muốn call hoà vốn bạn cần <b>65,2%</b> equity, không phải 50%.</p>
<p>Phần chênh 15,2% đó gọi là <b>risk premium</b>. Nó là con số quan trọng nhất ở bubble và bàn chung kết.</p>
<h4>Dùng ở bàn thế nào</h4><ul><li>Người <b>đẩy</b> có hai đường thắng: đối thủ bỏ, hoặc thắng showdown. Người <b>call</b> chỉ có một. ICM phạt người call nặng hơn.</li><li>Hai stack to đụng nhau: risk premium cao nhất. Đụng stack bé: gần như chip EV.</li><li>Còn xa tiền thưởng thì chơi gần chip EV, đừng tự siết quá sớm.</li></ul>`,
e:'Nói “tôi hiểu ICM” nhưng vẫn call AQ, 99 ở bubble vì “bài này quá đẹp để bỏ”.',
q:[{q:'Còn 4 người, stack bằng nhau, giải 50/30/20. Cần bao nhiêu equity để call all-in?',a:['50%','Khoảng 57%','Khoảng 65%','Khoảng 75%'],c:2,w:'Mất 25 để thắng thêm 13,3: 25 / (25 + 13,3) = 65,2%.'},{q:'ICM thiệt nhất cho ai?',a:['Người đẩy trước','Người phải call','Người ngồi BB dù không vào pot','Ai cũng như nhau'],c:1,w:'Người call không có fold equity nên phải gánh trọn risk premium.'}],d:'m-icm'},
{id:'mt2',g:'mtt',t:'Push/fold dưới 12bb',s:'Đẩy rộng hơn bạn nghĩ, nhất là khi có ante',b:`
<p>Khi pot đã có sẵn 2,5bb (blind + ante), ăn blind với stack 10bb là tăng 25% stack. Vì thế range đẩy chuẩn khá rộng.</p>
${tbl(['Vị trí, 10bb, ante','Đẩy','BB call'],[['8 người, UTG','16,6%','15,4%'],['LJ (còn 5 người sau)','23,3%','22,4%'],['CO (còn 3 người sau)','33,5%','31,0%'],['BTN (còn 2 người sau)','43,6%','37,3%']])}
<p>Đấu SB với BB không ante: 10bb đẩy 58%, call 37%. Còn 5bb: đẩy 72%, call 62%.</p>
<h4>Quy tắc nhớ nhanh</h4><ul><li>Ax và đôi luôn lên giá khi stack ngắn: chúng thắng được cả khi bị call.</li><li>Bài đồng chất nối (T9s, 98s) đẩy tốt hơn Q7o vì ít bị dominate khi có người call.</li><li>8–12bb ở CO/BTN: vẫn có thể min-raise với một phần range, nhưng đẩy là lựa chọn an toàn và gần tối ưu.</li></ul>
<p class="note">Số trên tính theo chip EV, bỏ qua khả năng hai người cùng call.</p>`,
e:'Để stack tụt từ 10bb xuống 5bb trong lúc chờ bài. Ở 5bb, BB call rất rộng và bạn mất hết fold equity.',
q:[{q:'BTN 10bb, có ante, mọi người bỏ. Range đẩy cân bằng vào khoảng?',a:['20%','30%','44%','65%'],c:2,w:'43,6% theo tính toán: gồm hầu hết Ax, Kx khá, mọi đôi, bài nối đồng chất.'},{q:'Bài nào đẩy tốt hơn từ CO 10bb?',a:['Q7o','A5o','J6o','K3o'],c:1,w:'A5o có át, thắng showdown được khi bị call và chặn bớt AA, AK, AQ của đối thủ.'}],d:'m-push'},
{id:'mt3',g:'mtt',t:'3-bet all-in (resteal) 15–25bb',s:'Vũ khí chính của stack trung bình',b:`
<p>Ở 15–25bb, bạn không đủ sâu để 3-bet nhỏ rồi bỏ. Đẩy thẳng ép người mở phải bỏ phần lớn range.</p>
<p>BTN mở min-raise 2bb, bạn ở BB với 20bb. Theo tính toán đẩy-hoặc-bỏ, đẩy khoảng <b>31%</b> bài là có lãi, vì BTN chỉ call được khoảng 58% range mở của mình. Vài con số:</p>
${tbl(['Bài','Lãi khi đẩy so với bỏ'],[['66','+3,5bb'],['A5s','+1,8bb'],['JTs','+0,8bb'],['K9o','−0,3bb'],['Q7o','−1,2bb']])}
<p>Nhưng nếu người mở ngồi LJ và bạn ở BTN: range đẩy co lại còn khoảng 11%. Lúc này A5s <b>lỗ</b>, 66 và AJo chỉ vừa đủ.</p>
<h4>Chọn mục tiêu</h4><ul><li>Người mở rộng ở CO/BTN, stack 20–40bb: tốt nhất.</li><li>Người mở có 10–12bb: họ đã cam kết, đừng đẩy bài yếu.</li><li>Từ BB, call cũng rất rẻ. Đẩy bài có blocker hoặc khó chơi postflop, call bài dễ chơi.</li></ul>`,
e:'Dùng cùng một range đẩy cho mọi vị trí mở. Vị trí của người mở quan trọng hơn bài của bạn.',
q:[{q:'LJ mở, bạn ở BTN 20bb có A5s. Đẩy?',a:['Có, có blocker át','Không, range mở của LJ quá chặt'],c:1,w:'Đẩy A5s ở đây lỗ khoảng 0,3bb. Blocker không bù được việc LJ call quá thường xuyên với bài tốt.'},{q:'BTN mở rộng, bạn BB 20bb có 66. Đẩy lãi khoảng?',a:['Hoà vốn','+1bb','+3,5bb','Âm'],c:2,w:'Đôi nhỏ được lợi lớn từ fold equity và vẫn khoảng 50% khi gặp hai lá cao.'}],d:'m-reshove'},
{id:'mt4',g:'mtt',t:'Thủ Big Blind trong giải',s:'Có ante thì phải thủ rất rộng',b:`
<p>BTN mở 2,1bb. Bạn thêm 1,1bb để tranh pot 5,7bb: chỉ cần <b>19,3%</b> equity thô. Ở cash game, đối thủ mở 2,5bb và không có ante, bạn cần 27,3%.</p>
<p>Vì vậy trong giải, BB gặp BTN chơi khoảng 55–70% số bài. Gặp UTG vẫn giữ mọi đôi và gần hết bài đồng chất, nhưng bỏ bài khác chất rời.</p>
<h4>Vì sao không chơi 100%</h4><ul><li>Bạn ngồi ngoài vị trí nên chỉ thực hiện được một phần equity. K8o, Q6o mất nhiều hơn T8s.</li><li>Đối thủ mở 3bb thay vì 2,1bb: cắt ngay phần đáy, nhất là bài khác chất.</li><li>Có ICM: bớt call bài yếu khi người mở có stack to hơn bạn.</li></ul>
<h4>Sau flop</h4><p>Gặp c-bet nhỏ 25–33% pot, bạn chỉ cần 17–20% equity. Đừng bỏ gutshot có backdoor, đôi đáy, hai lá cao có backdoor thùng.</p>`,
e:'Bỏ BB quá nhiều trước min-raise. Mỗi vòng mất 2bb blind và ante, bỏ dư là chảy máu đều.',
q:[{q:'Đối thủ mở 2,1bb, có ante 1bb. BB cần bao nhiêu equity thô để call?',a:['Khoảng 19%','Khoảng 27%','Khoảng 33%','Khoảng 40%'],c:0,w:'1,1 / (4,6 + 1,1) = 19,3%.'},{q:'Bài nào nên bỏ đầu tiên khi đối thủ mở to hơn?',a:['T7s','Q6o','65s','K4s'],c:1,w:'Bài khác chất, rời nhau thực hiện equity kém nhất khi ngoài vị trí.'}],d:'m-bb'},
{id:'mt5',g:'mtt',t:'Bubble: ai được quyền bắt nạt',s:'Stack to tấn công stack vừa, không phải stack bé',b:`
<p>Ở bubble, người sợ nhất là <b>stack trung bình</b>: họ có nhiều thứ để mất, và còn có người ngắn hơn sắp chết trước.</p>
<h4>Nếu bạn là chip leader</h4><ul><li>Mở rất rộng vào các stack trung bình ngồi sau.</li><li>Tránh stack 3–6bb: họ sắp phải đẩy bất cứ gì, bạn không có fold equity.</li><li>Tránh chiến với stack to thứ hai. Đó là người duy nhất làm bạn đau.</li></ul>
<h4>Nếu bạn là stack trung bình</h4><ul><li>Vẫn <b>đẩy trước</b> khi được bỏ tới lượt, nhưng call rất chặt.</li><li>Đếm xem có bao nhiêu người ngắn hơn bạn và khi nào blind tới họ.</li></ul>
<h4>Nếu bạn là stack ngắn nhất</h4><p>Risk premium của bạn thấp nhất vì chẳng còn nhiều để mất. Đẩy gần như chip EV, đừng để bị ăn mòn đến 2bb.</p>`,
e:'Chip leader đi đánh stack bé, stack trung bình thì được để yên. Làm ngược lại mới đúng.',
q:[{q:'Bubble. Bạn là chip leader ở CO. Mở rộng nhất khi phía sau là?',a:['Ba stack 4bb','Ba stack 25bb','Một stack to bằng bạn','Không quan trọng'],c:1,w:'Stack 25bb có nhiều thứ để mất và không thể call rộng.'},{q:'Ai có risk premium thấp nhất ở bubble?',a:['Chip leader khi đụng stack to nhì','Stack trung bình','Stack ngắn nhất','Bằng nhau'],c:2,w:'Stack ngắn nhất còn rất ít giá trị ICM để mất.'}],d:'m-icm'},
{id:'mt6',g:'mtt',t:'Bàn chung kết: bảng risk premium',s:'Bỏ AQ, thậm chí AK, có khi là đúng',b:`
<p>Bàn 9 người, stack 60/45/38/30/25/20/15/10/5bb, giải 25/18/13,5/10,5/8,5/7/6/5,2/4,5%. Equity cần có để call all-in (chưa tính tiền chết):</p>
${tbl(['Bạn','Gặp 60bb','Gặp 25bb','Gặp 10bb'],[['60bb','–','55,6%','52,0%'],['45bb','69,5%','57,4%','52,6%'],['25bb','66,2%','–','54,0%'],['10bb','60,8%','59,5%','–'],['5bb','56,3%','55,6%','54,0%']])}
<p>45bb gặp 60bb cần tới <b>69,5%</b>. Giả sử chip leader ở SB đẩy cả stack. AQo có 62,7% trước 50% bài đầu: chip EV là lãi lớn, ICM là <b>lỗ</b>.</p>
<h4>Hệ quả</h4><ul><li>Hai stack to nên tránh nhau, đánh pot nhỏ.</li><li>Chip leader ép được stack nhì cực rộng khi SB đấu BB.</li><li>Một bậc giải nhảy tiền lớn thì chờ người khác chết là một nước đi, không phải nhát.</li></ul>`,
e:'Đánh bàn chung kết như giữa giải. Đây là chỗ một quyết định đáng giá cả tháng.',
q:[{q:'Bạn 45bb (nhì bàn), leader 60bb đẩy từ SB, bạn BB có AQo. Theo ICM?',a:['Call, bài quá mạnh','Bỏ'],c:1,w:'Cần khoảng 68–70% equity. AQo chỉ có khoảng 63% trước một range rộng.'},{q:'Cùng bàn đó, bạn 45bb gặp người 10bb đẩy. Cần thêm bao nhiêu so với 50%?',a:['2,6%','10%','19,5%','Không thêm'],c:0,w:'Thua cũng còn 35bb nên risk premium chỉ 2,6%.'}],d:'m-icm'},
{id:'mt7',g:'mtt',t:'Satellite: AA cũng có lúc phải bỏ',s:'Giải vé là thế giới riêng',b:`
<p>Satellite 4 vé, còn 5 người stack bằng nhau. Bạn đang có sẵn 80% một vé. Thắng thì lên 100%, thua về 0. Cần khoảng <b>80%</b> equity để call (ngồi BB đã bỏ blind thì khoảng 75%).</p>
<ul><li>QQ trước <b>hai lá bất kỳ</b> có 79,9%: bỏ.</li><li>QQ trước 50% bài đầu có 74,3%: bỏ xa.</li><li>AA trước 50% bài đầu có 85%: call được, lãi mỏng.</li></ul>
<p>Nếu bạn đã đủ stack để ngồi chờ có vé, risk premium còn cao hơn nữa. Khi đó <b>bỏ cả AA</b> là đúng.</p>
<h4>Cách chơi</h4><ul><li>Đẩy trước rất rộng vào người không dám call. Gần như không bao giờ call.</li><li>Đủ chip an toàn rồi thì ngồi im, mở bài chỉ để giữ stack.</li></ul>`,
e:'Tiếp tục tích chip khi đã đủ vé. Nhiều chip hơn không cho bạn hai vé.',
q:[{q:'5 người, 4 vé, stack bằng nhau, bạn chưa bỏ blind. Đối thủ đẩy bất kỳ hai lá, bạn có QQ?',a:['Call','Bỏ'],c:1,w:'79,9% vẫn dưới mức 80% cần có. Và thực tế không ai đẩy đủ 100% bài.'}],d:'m-icm'},
{id:'mt8',g:'mtt',t:'PKO: tính tiền thưởng thành chip',s:'Bounty làm range call rộng ra bao nhiêu',b:`
<p>PKO buy-in 10: 5 vào quỹ giải, 5 thành bounty. Loại một người bạn nhận ngay một nửa bounty, tức 2,5. Đầu giải, 5 tiền quỹ = 1 stack khởi điểm. Vậy bounty nhận ngay ≈ <b>nửa stack khởi điểm</b>.</p>
<p>Ví dụ: stack khởi điểm 10.000, blind 500/1.000, ante 1.000. SB đẩy 10.000, bạn ở BB che được họ, thêm 9.000 để tranh pot 12.000.</p>
<ul><li>Không bounty: 9 / 21 = <b>42,9%</b>.</li><li>Cộng bounty 5.000: 9 / 26 = <b>34,6%</b>.</li></ul>
<h4>Điều chỉnh</h4><ul><li>Chỉ có bounty khi bạn <b>che stack</b> đối thủ. Không che thì chơi như giải thường, thậm chí chặt hơn vì họ call bạn rộng hơn.</li><li>Che stack: call và isolate rộng, đẩy ít bluff vì fold equity giảm.</li><li>Càng về cuối, stack trung bình tăng nên mỗi bounty gốc đổi ra ít chip hơn so với pot. Bounty của người đã loại nhiều người thì vẫn to.</li></ul>`,
e:'Đuổi bounty khi không che stack, hoặc bỏ quá nhiều khi che được.',
q:[{q:'Khi nào bounty giúp bạn call rộng hơn?',a:['Luôn luôn','Khi bạn có nhiều chip hơn đối thủ','Khi đối thủ có nhiều chip hơn bạn'],c:1,w:'Chỉ khi che stack bạn mới loại được đối thủ.'},{q:'Trong ví dụ trên, bounty giảm equity cần có từ 42,9% xuống?',a:['40%','34,6%','25%','20%'],c:1,w:'9.000 / (12.000 + 9.000 + 5.000) = 34,6%.'}],d:'math'},
{id:'mt9',g:'mtt',t:'C-bet ở 20–40bb',s:'Cỡ nhỏ, và khi nào phải check',b:`
<p>UTG mở, BB call. Range của bạn mạnh, nhưng không phải trên mọi flop. Equity cả range (UTG đấu BB) trong app này:</p>
${tbl(['Flop','UTG có','Hai đôi trở lên: UTG / BB'],[['A♠K♦4♣','62%','9,7% / 2,6%'],['A♠8♦3♣','57,5%','5,3% / 5,1%'],['K♠7♦2♣','56%','3,0% / 3,9%'],['T♠9♠8♦','52%','8,1% / 11,9%'],['6♠5♦4♠','48%','2,8% / 8,2%']])}
<ul><li><b>A cao, K cao, khô:</b> cược 25–33% với gần như cả range.</li><li><b>Thấp và nối:</b> BB có nhiều bài khủng hơn. Check nhiều, cược thì cược to với bài thật và draw mạnh.</li><li><b>Stack 20bb:</b> SPR khoảng 3,5. Top pair đủ để vào hết tiền, đừng lên kế hoạch ba street kiểu 100bb.</li></ul>`,
e:'C-bet tự động AK trên 6-5-4 vì “mình là người raise”.',
q:[{q:'UTG mở, BB call, flop 6♠5♦4♠. Bạn có AKo?',a:['C-bet 33% như thường','Check phần lớn'],c:1,w:'BB có equity cao hơn và gần gấp ba số bài từ hai đôi trở lên.'},{q:'Flop nào hợp nhất để cược nhỏ cả range?',a:['T♠9♠8♦','A♠K♦4♣','7♥6♥5♣'],c:1,w:'UTG có 62% equity và gần bốn lần số bài mạnh.'}],d:'c-range'},
{id:'mt10',g:'mtt',t:'Đánh theo giai đoạn giải',s:'Khung quyết định cho cả giải',b:`
${tbl(['Giai đoạn','Việc chính','Tránh'],[['Đầu giải, 80bb+','Chơi gần như cash. Kiếm người yếu, vào pot có vị trí','Đốt stack bằng bluff lớn vào người hay call'],['Giữa, 25–50bb, có ante','Cướp blind, thủ BB, 3-bet có vị trí','Chờ bài đẹp'],['Gần tiền','Tính ICM, ép stack vừa','Call mỏng'],['Vào tiền xong','Nhiều người đẩy bừa: call rộng hơn chút','Thả lỏng vì “đã có lãi”'],['Bàn chung kết','Bảng risk premium, chờ người chết trước','Đụng độ stack to'],['Heads-up','Hết ICM: về chip EV thuần','Quá chặt vì quán tính']])}
<h4>Đăng ký muộn</h4><p>Vào ở 20–25bb vẫn ổn nếu push/fold và resteal của bạn chắc. Đổi lại bạn mất giai đoạn stack sâu, nơi người yếu tặng chip nhiều nhất.</p>`,
e:'Một phong cách cho cả giải. Người giỏi đổi số theo stack và theo tiền thưởng.',
q:[{q:'Tới heads-up, ICM còn ảnh hưởng không?',a:['Còn rất mạnh','Không, chip EV thuần'],c:1,w:'Giải nhì đã chắc. Phần còn lại tỷ lệ thẳng theo chip.'}],d:'m-rfi'},
{id:'mt11',g:'mtt',t:'Vốn và tâm lý cho giải đấu',s:'Biến động lớn hơn bạn nghĩ',b:`
<ul><li>Giải đông người: giữ <b>100–200 buy-in</b>. Giải nhỏ dưới 100 người: khoảng 50–100.</li><li>Chuỗi 50–100 giải không vào sâu là bình thường, kể cả với người thắng lâu dài.</li><li>Đo bằng chất lượng quyết định và số giải, đừng đo bằng tuần này ăn hay thua.</li></ul>
<h4>Quy trình một buổi</h4><ol><li>10 phút luyện push/fold và ICM trong app trước khi chơi.</li><li>Đặt trước số giải và giờ nghỉ. Hết là nghỉ.</li><li>Ghi lại 3 ván khó nhất, xem lại hôm sau khi đầu lạnh.</li></ol>
<p>Chỉ chơi bằng tiền riêng cho poker, mất hết cũng không ảnh hưởng gia đình và công việc. Nếu thấy mình chơi để gỡ hoặc không dừng được theo giờ đã đặt, dừng hẳn một thời gian.</p>`,
e:'Lên giải to hơn để gỡ sau chuỗi thua.',
q:[{q:'100 giải chưa vào bàn chung kết nào. Kết luận?',a:['Chắc chắn đang chơi tệ','Mẫu quá nhỏ, xem lại quyết định chứ không xem kết quả'],c:1,w:'Với giải đông người, 100 giải gần như chưa nói lên gì.'}],d:'m-push'},
{id:'mt12',n:'2026-12-22',g:'mtt',t:'Level thấp: đầu giải, stack sâu',s:'Kiếm chip từ lỗi của người khác, đừng tự đốt stack',b:`
<p>Đầu giải ai cũng có 60–150bb, blind còn nhỏ. Ăn blind chẳng được bao nhiêu. Chip đến từ những pot lớn mà đối thủ trả tiền cho bài yếu hơn.</p>
<h4>Nên làm</h4><ul><li><b>Mở ít hơn lúc sau.</b> UTG 8 người chỉ khoảng 11–15% số bài. Lên BTN mới mở rộng, khoảng 43–50%.</li><li><b>Vào pot có vị trí</b> với đôi nhỏ và bài nối cùng chất. Trúng sám 1 trên 8,5 lần, nhưng còn 100bb nên một lần trúng có thể ăn cả stack.</li><li><b>Cược to khi có bài thật.</b> Người yếu ở level thấp theo quá nhiều và ít để ý cỡ cược.</li></ul>
<h4>Nên tránh</h4><ul><li>Dồn 100bb với một đôi. Khi một người thụ động muốn vào hết tiền, một đôi thường đã thua.</li><li>Bluff lớn vào người không biết bỏ bài.</li></ul>
<p>Gấp đôi stack ở đầu giải không có nghĩa là gấp đôi giá trị. Ví dụ bàn 9 người, stack bằng nhau, giải 50/30/20: gấp đôi chip chỉ tăng giá trị lên <b>1,8 lần</b>. Hết chip thì mất trọn.</p>`,
e:'Đánh level đầu như sắp hết giờ: call 3-bet bừa, bluff ba street, rồi về sớm.',
q:[{q:'Đầu giải, 100bb. Cách kiếm chip tốt nhất?',a:['Cướp blind liên tục','Pot lớn có vị trí, cược to khi bài mạnh','All-in với mọi cặp A, K'],c:1,w:'Blind quá nhỏ so với stack. Chip nằm ở lỗi sau flop của người khác.'},{q:'Bạn có top pair, 100bb. Người thụ động raise flop rồi all-in turn?',a:['Theo, top pair là mạnh','Thường nên bỏ'],c:1,w:'Người thụ động dồn 100bb gần như luôn có hai đôi trở lên.'}],d:'m-early'},
{id:'mt13',n:'2026-12-22',g:'mtt',t:'Level cao: 15–40bb, có ante',s:'Mỗi vòng mất 10% stack, phải tự đi kiếm',b:`
<p>Có ante thì mỗi ván đã có sẵn <b>2,5bb</b> trong pot. Với 25bb, cứ mỗi vòng bàn bạn mất 2,5bb, tức <b>10% stack</b>, dù không chơi ván nào.</p>
<h4>Ba nguồn chip chính</h4><ul><li><b>Cướp blind.</b> Raise 2,1bb để ăn 2,5bb: chỉ cần họ bỏ <b>46%</b> số lần là đã hoà, chưa tính những lần bị theo mà vẫn thắng.</li><li><b>3-bet all-in</b> khi có 15–25bb, nhắm vào người mở rộng ở CO và BTN.</li><li><b>Thủ Big Blind.</b> Gặp raise 2,1bb chỉ cần 19% equity để theo.</li></ul>
<h4>Theo stack của bạn</h4>
${tbl(['Stack','Cách chơi'],[['30–40bb','Mở nhỏ 2–2,2bb, còn chơi được flop và turn'],['15–25bb','Mở nhỏ hoặc 3-bet all-in. Ít call ngoài vị trí'],['8–14bb','Đẩy hoặc bỏ là chính'],['Dưới 8bb','Đẩy sớm, đừng chờ. Dưới 5bb gần như không ai bỏ nữa']])}
<p>Nhìn stack của <b>người phía sau</b> trước khi mở. Có người 12–20bb ngồi sau thì họ dễ đẩy lại, bớt mở bài yếu.</p>`,
e:'Ngồi chờ AA, KK. Bài đẹp tới thì chỉ còn 7bb, gấp đôi xong vẫn là stack ngắn.',
q:[{q:'Bạn 25bb, bàn 8 người có ante. Mỗi vòng không chơi ván nào mất khoảng?',a:['2% stack','5% stack','10% stack'],c:2,w:'0,5 + 1 + 1 = 2,5bb trên 25bb.'},{q:'Raise 2,1bb để cướp 2,5bb. Đối thủ phải bỏ bao nhiêu để hoà?',a:['46%','60%','75%'],c:0,w:'2,1 / (2,1 + 2,5) = 45,7%.'}],d:'m-rfi'},
{id:'mt14',n:'2026-12-22',g:'mtt',t:'ITM: vừa vào tiền xong',s:'Bàn đổi tính ngay lập tức',b:`
<p>ITM là đã vào vùng có thưởng. Vừa qua bubble, mấy người ngắn chip chờ mãi giờ <b>all-in rất rộng</b>. Mấy bậc thưởng đầu lại gần bằng nhau, nên bị loại không còn đắt như lúc bubble.</p>
<p>Ví dụ còn 8 người, bốn bậc cuối thưởng bằng nhau. Stack bằng nhau, cần <b>56,6%</b> để call all-in. Lúc bubble còn 6 người 5 giải thì cần tới <b>66%</b>.</p>
<h4>Nên làm</h4><ul><li><b>Call rộng hơn</b> trước người ngắn chip đẩy. BTN 8bb đẩy, bạn ở BB có 22bb: call được khoảng 35% số bài, gồm cả A7o, KTo, 55.</li><li><b>Ngắn chip thì đẩy ngay</b>, mục tiêu là gấp đôi chứ không phải nhích thêm một bậc.</li><li><b>Stack to</b> thì cướp blind của người vẫn còn chơi co.</li></ul>
<h4>Khi nào siết lại</h4><p>Khi sắp tới bậc thưởng nhảy lớn, hoặc sắp vào bàn chung kết. Lúc đó risk premium tăng trở lại. Luôn xem bảng giải thưởng: bậc kế tiếp hơn bao nhiêu, còn mấy người nữa.</p>`,
e:'Thở phào vì đã có tiền rồi chơi bừa, hoặc ngược lại, tiếp tục co như lúc bubble.',
q:[{q:'Vừa vào tiền, mấy bậc đầu thưởng bằng nhau. So với bubble, bạn call all-in?',a:['Chặt hơn','Rộng hơn','Y như cũ'],c:1,w:'Bị loại không còn mất thêm nhiều, và người ngắn chip đẩy rộng hơn.'},{q:'Còn 6bb, vừa vào tiền, ở BTN có A2o, mọi người bỏ?',a:['Đẩy','Bỏ, chờ lên bậc'],c:0,w:'Đẩy lãi. Chờ thêm chỉ mất blind, bậc kế thưởng gần như không hơn.'}],d:'m-itm'},
{id:'mt15',n:'2026-12-22',g:'mtt',t:'Heads-up: chỉ còn hai người',s:'Hết ICM, chơi rộng gấp đôi',b:`
<p>Giải nhì đã chắc nên từ đây <b>1 chip = 1 chip</b>. Nút BTN cũng là SB: hành động trước ở preflop, sau ở flop trở đi.</p>
${tbl(['Stack (có ante 1bb)','SB đẩy','BB call'],[['15bb','64%','42%'],['12bb','70%','50%'],['10bb','74%','57%'],['8bb','77%','67%'],['5bb','86%','96%']])}
<ul><li>Với 10bb, <b>Q4o ở SB vẫn đẩy lãi</b> khoảng 0,5bb. Ở BB, <b>K5o call lãi</b> khoảng 1,3bb.</li><li>Trên 15bb: ở SB raise nhỏ hoặc limp với phần lớn số bài, đừng chỉ đẩy.</li><li>Sau flop, đôi giữa đã là bài khá. Át cao nhiều khi đủ để theo một cú cược.</li></ul>
<h4>Đọc đối thủ nhanh</h4><p>Họ bỏ BB quá nhiều thì raise gần hết. Họ all-in liên tục thì đừng cố bluff, chờ A cao, K khá, đôi bất kỳ rồi theo.</p>`,
e:'Vẫn chơi chặt như bàn 8 người. Heads-up mà bỏ 60% số bài ở SB là thua dần.',
q:[{q:'Heads-up 10bb có ante, bạn ở SB có Q4o?',a:['Bỏ','Đẩy'],c:1,w:'Lãi khoảng 0,5bb so với bỏ. SB đẩy tới 74% số bài.'},{q:'Heads-up còn tính ICM không?',a:['Có, rất nặng','Không'],c:1,w:'Giải nhì đã chắc, phần chênh lệch chia thẳng theo chip.'}],d:'m-hu'},
{id:'mt16',n:'2026-12-22',g:'mtt',t:'Mystery bounty',s:'Mỗi phong bì đáng bao nhiêu bb, và range đổi thế nào',b:`
<p>Loại một người, bạn rút phong bì có số tiền bí mật. Thường chỉ rút được <b>từ một level nhất định hoặc khi đã vào tiền</b>. Trước lúc đó chơi như giải thường, nhưng nhiều chip càng quý: phải <b>nhiều chip hơn đối thủ</b> mới loại được họ.</p>
<h4>Đổi bounty ra bb</h4>
<p>Không biết phong bì có gì nên dùng <b>số trung bình</b>: tiền bounty còn lại chia số bounty còn lại. Rồi:</p>
<p><b>bounty ÷ buy-in × stack khởi điểm ÷ big blind</b></p>
<p>Ví dụ buy-in 100, stack khởi điểm 30.000, bounty trung bình còn 60, blind 1.000/2.000: 60 ÷ 100 × 30.000 = 18.000 chip, tức <b>9bb</b>. Coi như trong pot có thêm 9bb.</p>
<h4>Range đổi ra sao</h4>
<p>BTN 12bb đẩy, bạn 22bb ở BB, bounty 8bb. Mức cần để theo giảm từ 43% xuống <b>33%</b>, số bài theo được tăng từ 29% lên <b>86%</b>.</p>
${tbl(['18bb, bounty 5bb','Không bounty','Bạn nhiều chip hơn','Bạn ít chip hơn'],[['BTN đẩy','34%','45%','27%'],['SB đẩy','57–60%','73%','47%']])}
<ul><li><b>Nhiều chip hơn:</b> đẩy và theo rộng hẳn ra.</li><li><b>Ít chip hơn:</b> bạn không có bounty để ăn, còn họ theo rất rộng. Đẩy ít bluff, chọn bài thắng được khi bị theo.</li><li>Phong bì to nhất đã có người rút thì trung bình tụt mạnh. Tính lại và chơi gần bình thường.</li></ul>`,
e:'Chơi theo phong bì to nhất thay vì số trung bình, hoặc theo rộng khi mình ít chip hơn nên chẳng có bounty nào để ăn.',
q:[{q:'Buy-in 50, stack khởi điểm 20.000, bounty trung bình 25, big blind 1.000. Bounty đáng mấy bb?',a:['5bb','10bb','20bb','25bb'],c:1,w:'25 ÷ 50 × 20.000 = 10.000 chip, chia 1.000 là 10bb.'},{q:'Đối thủ nhiều chip hơn bạn. Bounty có giúp bạn call rộng hơn không?',a:['Có, cộng thẳng vào pot','Không, bạn không loại được họ'],c:1,w:'Thắng ván này họ vẫn còn chip nên bạn không rút phong bì. Chỉ call rộng hơn nếu họ đẩy rộng hơn.'}],d:'m-mys'},
// ================= CASH =================
{id:'ca1',g:'cash',t:'Preflop 100bb: chơi ít hơn, 3-bet nhiều hơn',s:'Khung 6-max có rake',b:`
${tbl(['Vị trí','Mở'],[['UTG','17–22%'],['HJ','20–25%'],['CO','28–35%'],['BTN','44–51%'],['SB (chỉ raise)','39–51%']])}
<h4>Ba nguyên tắc</h4><ul><li><b>Rake giết call mỏng.</b> Cash online thu phần trăm ở mọi pot thấy flop. Bài “tạm call được” thường là bài lỗ.</li><li><b>SB: 3-bet hoặc bỏ.</b> Call ở SB vừa mất vị trí, vừa mời BB vào, vừa trả rake.</li><li><b>3-bet theo người mở.</b> Gặp BTN: 3-bet rộng, cả A5s, KTs. Gặp UTG: chủ yếu QQ+, AK và ít bluff Axs.</li></ul>
<p>Vì sao chọn A5s, A4s để bluff: chặn AA và AK của đối thủ, vẫn có đường thùng và sảnh khi bị call.</p>`,
e:'Cold-call quá nhiều ở CO, HJ, SB. Đa số người chơi 5 năm vẫn chảy máu ở đây.',
q:[{q:'SB, BTN mở 2,5bb, bạn có A9s. Chiến lược đơn giản nhất?',a:['Call','3-bet hoặc bỏ'],c:1,w:'Call ở SB chịu thiệt vị trí, rake và bị BB squeeze.'},{q:'Vì sao A5s bluff 3-bet tốt hơn A9o?',a:['Có blocker át và chơi được sau flop','Vì đồng chất nên thắng 70%','Vì A9o quá mạnh'],c:0,w:'Cùng blocker, nhưng A5s có đường thùng, sảnh và ít bị dominate kiểu “trúng át mà thua kicker”.'}],d:'c-vs'},
{id:'ca2',g:'cash',t:'Toán cược: 4 con số phải thuộc',s:'Alpha, MDF, pot odds, tỷ lệ bluff',b:`
${tbl(['Cỡ cược','Cần đối thủ bỏ (alpha)','MDF','Người call cần','Bluff ở river'],[['33%','25%','75%','20%','20%'],['50%','33%','67%','25%','25%'],['75%','43%','57%','30%','30%'],['100%','50%','50%','33%','33%'],['150%','60%','40%','37,5%','37,5%'],['200%','67%','33%','40%','40%']])}
<ul><li><b>Alpha = cược / (pot + cược).</b> Bluff tay không, cần đối thủ bỏ chừng này là hoà.</li><li><b>MDF = 1 − alpha.</b> Phần range tối thiểu nên giữ để đối thủ không bluff bừa có lãi.</li><li><b>Pot odds = cược / (pot + 2 × cược).</b> Equity cần để call.</li><li><b>Tỷ lệ bluff ở river</b> bằng đúng pot odds bạn cho đối thủ.</li></ul>
<p>MDF là để tự vệ trước người giỏi. Trước người <b>không bluff đủ</b>, bỏ nhiều hơn MDF là đúng.</p>`,
e:'Dùng MDF làm cớ để call ở river trước người chưa từng bluff.',
q:[{q:'Đối thủ cược 75% pot ở river. Bạn cần bao nhiêu equity?',a:['25%','30%','43%','57%'],c:1,w:'0,75 / (1 + 1,5) = 30%.'},{q:'Bạn cược cỡ pot ở river. Cứ 2 value thì nên có mấy bluff?',a:['0','1','2','3'],c:1,w:'Bluff chiếm 33% range: 1 bluff trên 2 value.'}],d:'math'},
{id:'ca3',g:'cash',t:'Lợi thế range và lợi thế nut',s:'Quyết định cỡ cược từ trước khi nhìn bài mình',b:`
<p>Hai câu hỏi trước mỗi flop: <b>range ai có equity cao hơn?</b> và <b>ai có nhiều bài khủng hơn?</b></p>
${tbl(['Tình trạng','Nên làm'],[['Hơn cả hai (A♠K♦4♣, người mở UTG)','Cược thường xuyên, chọn được cả cỡ to'],['Hơn equity, nut ngang nhau (K♠7♦2♣)','Cược nhỏ 25–33%, tần suất cao'],['Equity ngang, đối thủ nhiều nut (6♠5♦4♠)','Check nhiều, cược thì phân cực'],['Đối thủ hơn cả hai','Check, giữ pot nhỏ']])}
<p><b>Cỡ to cần nut.</b> Overbet khi đối thủ gần như không thể có bài khủng. Ví dụ bạn 3-bet, flop A-K-x: đối thủ đã 4-bet AA, KK, AK nên range họ bị chặn trần.</p>
<p>Turn đổi mọi thứ. Lá Q, K, A thường giúp người mở. Lá nối giữa thường giúp BB.</p>`,
e:'Chọn cỡ cược theo sức mạnh bài mình. Đối thủ để ý sẽ đọc được ngay.',
q:[{q:'Overbet hợp nhất khi?',a:['Range đối thủ bị chặn trần còn bạn có nut','Bạn có top pair trên board ướt','Đối thủ là người call mọi thứ còn bạn đang bluff'],c:0,w:'Bạn có bài khủng mà họ không thể có: họ luôn cầm bluff-catcher.'}],d:'c-range'},
{id:'ca4',g:'cash',t:'SPR và cỡ cược hình học',s:'Lên kế hoạch cả ván ngay từ flop',b:`
<p>SPR = stack còn lại / pot. Muốn vào hết tiền ở river với cược đều nhau, dùng cỡ hình học:</p>
${tbl(['Pot','SPR','3 street','2 street'],[['Single raised, 100bb','17,7','116% pot','–'],['3-bet pot (22,5bb)','4,0','54% pot','99% pot'],['Giải 40bb, pot 5,7','6,6','71% pot','139% pot']])}
<ul><li><b>SPR dưới 4:</b> top pair kicker tốt thường đủ để vào hết.</li><li><b>SPR 4–8:</b> hai đôi, sám, draw rất mạnh.</li><li><b>SPR trên 13:</b> một đôi là bài đánh pot vừa. Muốn vào hết phải có nut hoặc gần nut.</li></ul>
<p>Trong single raised pot 100bb, ba street cược cỡ 1/2 pot không vào hết tiền được. Có sám mà muốn ăn trọn stack thì phải có overbet hoặc raise ở đâu đó.</p>`,
e:'Cược nhỏ ở flop, turn với bài khủng rồi tới river mới thấy còn 60bb chưa vào.',
q:[{q:'3-bet pot 22,5bb, còn 89bb, muốn all-in river sau 3 cược đều. Cỡ mỗi street?',a:['33%','54%','75%','100%'],c:1,w:'((22,5 + 178) / 22,5)^(1/3) = 2,07 → (2,07 − 1) / 2 = 54%.'}],d:'math'},
{id:'ca5',g:'cash',t:'3-bet pot: bên raise và bên call',s:'Pot to, sai lầm đắt gấp ba',b:`
<h4>Bạn là người 3-bet</h4><ul><li>A cao, K cao khô: cược nhỏ 25–33% gần như cả range.</li><li>Board giữa nối 8-7-6, 9-8-7: đối thủ có 99–77, 98s, 87s còn bạn thì ít. Check nhiều.</li><li>Có AK trên board K72: kế hoạch ba street, không slowplay.</li></ul>
<h4>Bạn là người call 3-bet</h4><ul><li>Đôi nhỏ cần tiền sâu. BTN có 44, BB 3-bet 11bb: bạn thêm 8,5bb. Trúng sám 11,8%, tức 1 trên 8,5 lần. Mỗi lần trúng phải ăn trung bình <b>khoảng 50bb</b> ở sau mới hoà. Không phải lúc nào cũng được.</li><li>Trước cược 1/3 pot, chỉ cần 20% equity. Đừng bỏ hai lá cao có backdoor.</li><li>Gặp 3-bet của người chặt: bỏ AJo, KQo không phải là yếu.</li></ul>`,
e:'Call 3-bet với đôi nhỏ và AJo ngoài vị trí, rồi bỏ ở flop hai phần ba số lần.',
q:[{q:'Set mining: bạn trúng sám ở flop khoảng?',a:['1 trên 4','1 trên 8,5','1 trên 12','1 trên 15'],c:1,w:'11,8%, khoảng 1 trên 8,5 lần.'}],d:'c-3bp'},
{id:'ca6',g:'cash',t:'River: chọn bluff và bluff-catcher',s:'Blocker quyết định, không phải cảm giác',b:`
<h4>Chọn bài để bluff</h4><ul><li>Không có showdown value: bài thua cả khi check.</li><li><b>Chặn</b> bài đối thủ sẽ call: cầm A♠ khi board có ba lá bích.</li><li><b>Không chặn</b> bài đối thủ sẽ bỏ: draw thùng hụt là bluff tệ, vì nó chiếm chính những lá mà đối thủ hụt và sẽ bỏ.</li></ul>
<h4>Chọn bài để call</h4><ul><li>Mọi bluff-catcher đều chỉ thắng bluff, nên K7 và K9 trên board K đôi khi như nhau. Khác nhau ở blocker.</li><li>Tốt: chặn value (sám, hai đôi). Xấu: cầm đúng lá của draw hụt, vì bạn làm đối thủ còn ít bluff.</li></ul>
<h4>Trước khi blocker, hỏi câu này</h4><p>Draw nào đã hụt? Có đủ bluff không? Nếu mọi draw đều về, blocker không cứu được cú call.</p>
<p>Mục luyện “River GTO” chấm từng quyết định bằng solver, kèm EV mất tính theo % pot.</p>`,
e:'Call river vì “mình ở top range”. Đỉnh range không có nghĩa là đủ equity.',
q:[{q:'Board hai cơ, river không về cơ. Bluff-catcher nào call tốt hơn?',a:['Có một lá cơ','Không có lá cơ nào'],c:1,w:'Không giữ cơ thì đối thủ còn nhiều tổ hợp thùng hụt để bluff hơn.'},{q:'Bluff river tốt nhất là bài?',a:['Đôi giữa','Tay không, chặn bài call, không chặn bài bỏ','Draw thùng hụt bất kỳ'],c:1,w:'Đôi giữa có showdown value. Draw thùng hụt thường chặn chính bài đối thủ sẽ bỏ.'}],d:'c-river'},
{id:'ca7',g:'cash',t:'Cược ăn mỏng và cỡ nhỏ ở river',s:'Nơi người chơi khá bỏ rơi nhiều tiền nhất',b:`
<p>Trong vị trí, cược value khi bị call bạn thắng <b>trên 50%</b> số lần. Ngoài vị trí cần dễ hơn một chút hay khó hơn tuỳ đối thủ có hay cược khi bạn check.</p>
<ul><li>Top pair kicker vừa, turn hai bên check: river gần như luôn đáng một cược 33–50%.</li><li>Đối thủ thụ động, hay call: cược to hơn với value, bỏ hẳn bluff.</li><li>Đối thủ hay raise bluff river: cược mỏng ít lại. Đối thủ không bao giờ raise bluff: cược mỏng thoải mái rồi bỏ khi bị raise.</li></ul>
<h4>Cách tự kiểm tra</h4><p>Liệt kê 5 bài yếu hơn sẽ call. Kể không ra thì check.</p>`,
e:'Check lại “cho chắc” khi rõ ràng đang tốt nhất. Mỗi 100 ván bỏ vài bb là mất cả winrate.',
q:[{q:'Có vị trí, đối thủ check river. Cược value khi?',a:['Chắc chắn thắng','Bị call thì thắng trên 50%','Bất cứ khi nào có đôi'],c:1,w:'Trên 50% khi bị call là có lãi so với check, nếu đối thủ không raise bluff.'}],d:'c-river'},
{id:'ca8',g:'cash',t:'Khai thác từng kiểu người',s:'GTO là điểm xuất phát, tiền nằm ở chỗ lệch',b:`
${tbl(['Kiểu','Dấu hiệu','Cách ăn tiền'],[['Call mọi thứ','VPIP 40+, ít raise','Value to và mỏng. Không bluff river'],['Siêu chặt','VPIP dưới 15','Cướp blind liên tục. Bị raise là bỏ'],['Reg an toàn','Bỏ river nhiều khi gặp cược to','Bluff overbet khi họ bị chặn trần'],['Điên','3-bet trên 15%, cược liên tục','Call rộng hơn, để họ tự bluff, ít raise'],['Người thua gỡ','Vừa mất pot to, vào mọi ván','Isolate có vị trí, chỉ value']])}
<p><b>Sự thật chung ở mức cược thấp và vừa:</b> raise ở turn, river gần như luôn là bài thật. Overpair gặp raise river thì bỏ.</p>
<p>Cần khoảng 30 ván mới tin VPIP, vài trăm ván mới tin số 3-bet, hàng nghìn ván mới tin số ở river.</p>`,
e:'Bluff người không biết bỏ, rồi trách họ chơi dở.',
q:[{q:'Người siêu chặt raise bạn ở river, bạn có AA trên board 9-8-4-2-Q?',a:['Call, MDF bảo phải giữ','Bỏ'],c:1,w:'MDF chỉ dùng trước người có bluff. Người này raise river gần như toàn từ hai đôi trở lên.'}],d:'c-river'},
{id:'ca9',g:'cash',t:'Check-raise và thủ ở BB',s:'Nửa số tiền bạn mất ngồi ở ghế này',b:`
<ul><li>Gặp c-bet 33%: giữ tới 75% range theo MDF, thực tế khoảng 65–70% vì bạn ngoài vị trí.</li><li><b>Check-raise</b> khoảng 10–15%: sám, hai đôi, top pair mạnh trên board thấp, cùng draw có thêm đường.</li><li>Draw tốt nhất để check-raise: sảnh hai đầu, gutshot kèm backdoor thùng, combo draw. Draw thùng nut thì trộn: call cũng tốt.</li></ul>
<p>Ví dụ flop 8♥7♣2♥ gặp overpair, 8x và sám: T♥9♥ có <b>56%</b> equity, T♠9♠ có 36%. Cả hai raise được, nhưng T♥9♥ mừng khi bị all-in, còn T♠9♠ sống bằng fold equity.</p>
<h4>Turn</h4><p>Đã raise flop thì phải có kế hoạch bắn tiếp ở lá tốt. Raise một lần rồi bỏ cuộc là tặng tiền.</p>`,
e:'Chỉ check-raise khi có bài khủng. Đối thủ giỏi sẽ bỏ hết và bạn không ăn được gì.',
q:[{q:'T♥9♥ trên 8♥7♣2♥ gặp overpair, 8x, sám. Equity khoảng?',a:['30%','40%','56%','70%'],c:2,w:'Combo draw 15 outs: nhỉnh hơn cả range value của đối thủ.'}],d:'eq'},
{id:'ca10',g:'cash',t:'Winrate, biến động và vốn',s:'Bao nhiêu ván mới biết mình giỏi',b:`
<p>6-max có độ lệch chuẩn khoảng 95bb/100 ván. Với winrate thật <b>5bb/100</b>, rất tốt:</p>
<ul><li>Sau 50.000 ván, vẫn có <b>12%</b> khả năng đang lỗ.</li><li>Sau 100.000 ván, còn khoảng 5%.</li></ul>
<h4>Quy tắc vốn</h4><ul><li>30–50 buy-in cho mức đang chơi. Còn 25 buy-in thì xuống mức.</li><li>Thử mức cao hơn bằng 3–5 buy-in, thua hết thì quay về, không gỡ.</li><li>Dừng buổi sau 3 buy-in hoặc khi nhận ra mình đang call vì bực.</li></ul>
<h4>Chọn bàn</h4><p>Ngồi bên trái người chơi yếu và người hay raise. Một ghế tốt đáng giá hơn mọi chiến thuật river.</p>
<p>Tách hẳn vốn poker khỏi tiền tiệm và tiền nhà.</p>`,
e:'Đánh giá bản thân sau 5.000 ván, tốt hay xấu đều sai.',
q:[{q:'Người thắng thật 5bb/100, sau 50.000 ván có thể đang lỗ không?',a:['Không thể','Có, khoảng 12%','Có, khoảng 45%'],c:1,w:'Kỳ vọng +2.500bb, độ lệch chuẩn khoảng 2.124bb: 12% rơi dưới 0.'}],d:'c-rfi'},
{id:'ca11',n:'2026-12-28',g:'cash',t:'Pot 3 người trở lên',s:'Bớt bluff, cược bài thật, một đôi mất giá nhanh',b:`
<p>Bạn raise, hai ba người cùng theo. Lúc này đừng chơi như pot hai người. Có hai thứ thay đổi.</p>
<h4>1. Bluff khó thành công hơn hẳn</h4>
<p>Muốn ăn pot ngay, <b>tất cả</b> phải bỏ bài. Bảng dưới là tỷ lệ mỗi người phải bỏ để cú bluff tay không vừa đủ hoà:</p>
${tbl(['Cỡ cược','1 đối thủ','2 đối thủ','3 đối thủ'],[['33% pot','25%','50%','63%'],['50% pot','33%','58%','69%'],['100% pot','50%','71%','79%']])}
<p>Ví dụ mỗi người bỏ 45% số lần. Gặp một người, bluff nửa pot có lãi. Gặp hai người, cả hai cùng bỏ chỉ còn 45% × 45% = <b>20%</b>, thành lỗ.</p>
<h4>2. Một đôi mất giá</h4>
<p>Equity (phần trăm thắng) khi mỗi đối thủ cầm khoảng 17% số bài, loại bài hay call trước flop:</p>
${tbl(['Bài của bạn','1 đối thủ','2 đối thủ','3 đối thủ'],[['AA trên J♥8♠5♦','81%','66%','54%'],['K♠J♦ trên K♥8♠5♦','79%','63%','50%'],['AA trên J♥T♥8♦','67%','47%','34%']])}
<h4>Nên làm</h4><ul><li><b>Trượt flop thì check</b> là chính. Muốn cược khi chưa có đôi, hãy có draw mạnh, tốt nhất là chờ thùng lớn nhất.</li><li><b>Có bài thật thì cược</b>, vì nhiều người có thể trả tiền. Board ướt (dễ ra thùng, sảnh) thì cược to hơn.</li><li><b>Có người cược, người khác raise:</b> top pair thường nên bỏ.</li></ul>`,
e:'Cược flop theo thói quen với AK trượt khi có ba người theo. Khoảng 8–9 trên 10 lần, ít nhất một người đã có đôi hoặc hơn.',
q:[{q:'Bạn bluff tay không nửa pot vào hai người. Mỗi người phải bỏ khoảng bao nhiêu để hoà?',a:['33%','45%','58%','75%'],c:2,w:'Cần cả hai cùng bỏ 33% số lần. 58% × 58% ≈ 33%.'},{q:'Bạn có AA, flop J♥T♥8♦, ba người theo. Equity khoảng?',a:['34%','54%','67%','81%'],c:0,w:'Board này dễ ra sảnh, thùng, hai đôi. AA chỉ còn thắng khoảng một phần ba số lần.'}],d:'math'},
];
// ================= CA KHÓ =================
const S=[
{g:'mtt',t:'AQo ở bàn chung kết',h:'As Qd',b:'',x:'9 người. Bạn 45bb ở BB, nhì bàn. Chip leader 60bb ở SB đẩy cả stack. Còn người 5bb và 10bb.',a:['Call','Bỏ'],c:1,w:'Bạn cần khoảng 68% equity vì ICM. AQo trước range rộng 50% chỉ có 62,7%. Nếu tính chip thuần, call lãi lớn. Tính tiền giải, call lỗ khoảng 0,5% quỹ thưởng.'},
{g:'mtt',t:'K9s, 12bb ở CO',h:'Ks 9s',b:'',x:'Giữa giải, có ante, mọi người bỏ tới bạn. BTN, SB, BB đều 12bb.',a:['Đẩy','Bỏ'],c:0,w:'Đẩy lãi khoảng 0,3bb so với bỏ. Range đẩy cân bằng ở đây khoảng 32%: có K9s, A5o và cả QTo (vừa đủ).'},
{g:'mtt',t:'K8o khi có người sắp chết',h:'Kd 8c',b:'',x:'Còn 6 người ở bàn chung kết. Bạn 7bb ở BTN. HJ và CO vừa bỏ, SB và BB có 30bb và 35bb. Có một người chỉ còn 2bb.',a:['Đẩy','Bỏ'],c:1,w:'Chip thuần thì đẩy lãi 0,9bb. Tính ICM thì thành lỗ nhẹ vì người 2bb sắp chết trước bạn. Range đẩy co từ 48% xuống khoảng 27%. A2o vẫn đẩy được, K8o thì không.'},
{g:'mtt',t:'A5s ở BB, 20bb',h:'Ah 5h',b:'',x:'BTN mở 2bb, hay mở rộng. SB bỏ. Bạn ở BB, 20bb, giữa giải.',a:['Đẩy all-in','Bỏ'],c:0,w:'Đẩy lãi khoảng 1,8bb so với bỏ: chặn AA, AK, AQ và BTN phải bỏ hơn 40% range mở. Call cũng chơi được, nhưng bỏ là sai.'},
{g:'mtt',t:'QQ trong satellite',h:'Qs Qh',b:'',x:'Satellite 4 vé, còn 5 người, stack bằng nhau 12bb. CO đẩy, bạn ở BTN, chưa bỏ đồng nào.',a:['Call','Bỏ'],c:1,w:'Bạn cần khoảng 80% equity. QQ trước hai lá bất kỳ cũng chỉ 79,9%, trước range thật còn thấp hơn. Chỉ AA mới nghĩ tới call.'},
{g:'mtt',t:'AKo trên flop thấp',h:'As Kd',b:'6s 5d 4s',x:'40bb. Bạn mở UTG, BB call. BB check.',a:['C-bet 33%','Check'],c:1,w:'Trên flop này BB có equity cao hơn cả range của bạn và nhiều hai đôi, sám, sảnh hơn gần ba lần. AK vẫn còn 6 outs và giá trị át cao, check để lấy lá miễn phí.'},
{g:'mtt',t:'PKO: K9o che stack',h:'Kc 9d',b:'',x:'Đầu PKO. Stack khởi điểm 10.000, blind 500/1.000, ante 1.000. SB đẩy 10.000 với khoảng 45% bài. Bạn 25.000 ở BB.',a:['Call','Bỏ'],c:0,w:'K9o có 48,2% trước range đó. Không bounty cần 42,9%, có bounty chỉ cần 34,6%. Call lãi rõ.'},
{g:'mtt',t:'Bạn là chip leader, SB đấu BB',h:'7d 2c',b:'',x:'Bàn chung kết 9 người. Bạn 60bb ở SB, người nhì bàn 45bb ở BB, còn người 5bb và 10bb. Đối thủ hiểu ICM.',a:['Bỏ, bài quá xấu','Gây sức ép'],c:1,w:'Theo mô hình đẩy-hoặc-bỏ, BB chỉ được call khoảng 3% bài nên bạn đẩy bài nào cũng lãi. Thực tế dùng raise nhỏ cho rẻ. Gặp người không hiểu ICM và call rộng thì đừng làm vậy.'},
{g:'cash',t:'KJo ở BB gặp UTG',h:'Kh Jc',b:'',x:'100bb. UTG chơi chặt mở 2,5bb, mọi người bỏ, bạn ở BB.',a:['Call','3-bet','Bỏ'],c:2,w:'KJo bị dominate bởi AK, KQ, AJ, KK, JJ của UTG và chơi ngoài vị trí. Gặp BTN thì call, gặp UTG thì bỏ.'},
{g:'cash',t:'Bluff-catch river, chọn lá nào',h:'Ks Tc',b:'Kd 8h 5h 2c 3s',x:'BTN bắn ba street, river cỡ pot. Bạn có top pair. BTN là reg tốt, có bluff.',a:['Call','Bỏ'],c:0,w:'Cần 33% equity. Draw cơ và 76, 97 đều hụt nên BTN có nhiều bluff. Bạn không cầm lá cơ nào, đúng loại bluff-catcher tốt. Có K♥T♥ thì call kém hơn vì chặn bluff của họ.'},
{g:'cash',t:'44 gặp 3-bet',h:'4d 4c',b:'',x:'100bb. Bạn mở BTN 2,5bb. BB là người chặt, 3-bet lên 11bb. Sau flop họ chơi thẳng, hay bỏ khi board xấu.',a:['Call bắt sám','Bỏ'],c:1,w:'Bạn trả 8,5bb, trúng sám 1 trên 8,5 lần và cần ăn trung bình khoảng 50bb mỗi lần trúng. Người hay bỏ khi board xấu không trả đủ. Gặp người dính bài thì call.'},
{g:'cash',t:'AA gặp raise river',h:'Ad Ah',b:'Qc 8s 4d 9h 2s',x:'100bb. Bạn cược ba street có vị trí. River cược 60% pot, BB thụ động raise gấp ba.',a:['Call','Bỏ','All-in'],c:1,w:'Người thụ động raise river gần như không có bluff. Họ có Q9, 98, sám, JT. Pot odds đẹp cũng vô nghĩa khi equity gần 0.'},
{g:'cash',t:'T♥9♥ gặp c-bet',h:'Th 9h',b:'8h 7c 2h',x:'BTN mở, bạn call ở BB. BTN c-bet 33% pot.',a:['Bỏ','Chỉ call được','Check-raise'],c:2,w:'Combo draw có 56% equity ngay cả trước overpair, 8x và sám. Check-raise thắng ngay khi họ bỏ và không ngại all-in. Call không sai lớn, nhưng raise xây pot với bài rất mạnh.'},
{g:'cash',t:'Ăn mỏng ở river',h:'Ac Jd',b:'Js 7d 3c 5h 2s',x:'BTN đấu BB. Bạn cược flop, BB call. Turn hai bên check. River BB check. BB hay call.',a:['Check lại','Cược khoảng 50%'],c:1,w:'Nhiều bài yếu hơn sẽ call: Jx kicker thấp, 7x, 88–TT. BB check hai lần nên ít bài khủng. Check lại là bỏ tiền.'},
{g:'cash',t:'AK trong 3-bet pot',h:'As Kc',b:'Kh 7d 2s',x:'Bạn 3-bet ở SB, BTN call. Pot 22,5bb, còn 89bb. Bạn hành động trước.',a:['Check để bẫy','Cược, định đi hết ba street'],c:1,w:'SPR 4: top pair kicker nhất đủ để vào hết. Cược nhỏ giữ KQ, KJ, 99, TT rồi tăng dần. Bẫy làm mất một street value.'},
{g:'cash',t:'Bluff người hay call',h:'Qs Js',b:'Ts 8d 3s 4h 4c',x:'Bạn bắn flop, turn. Đối thủ VPIP 48%, đã call hết. River draw hụt, bạn có Q cao.',a:['Bắn nốt river','Check bỏ'],c:1,w:'Người này không bỏ đôi. Bluff cỡ pot cần họ bỏ 50%. Cất viên đạn này cho reg biết bỏ bài.'},
{n:'2026-12-22',g:'mtt',t:'Level thấp: AK gặp người thụ động',h:'As Kd',b:'Kh 9s 5s 2d',x:'Level 2, ai cũng 100bb. Bạn raise, BB theo. Flop bạn cược, BB raise, bạn theo. Turn BB all-in 85bb vào pot 26bb. Cả buổi người này hầu như chỉ theo, chưa raise lần nào.',a:['Theo','Bỏ'],c:1,w:'Theo cần khoảng 43% equity. Trước sám, hai đôi và vài draw mạnh, AK chỉ còn khoảng 25%. Cộng thêm cả KQ, KJ cũng chỉ khoảng 38%. Một đôi không đáng 100bb ở level 2.'},
{n:'2026-12-22',g:'mtt',t:'Level thấp: 55 ở BTN',h:'5h 5c',b:'',x:'Level 1, cả bàn 150bb. UTG hay dính bài raise 2,5bb, mọi người bỏ tới bạn ở BTN.',a:['Theo','Bỏ','All-in'],c:0,w:'Bạn trúng sám 1 trên 8,5 lần, chỉ tốn 2,5bb và có vị trí. UTG hay dính bài thì một lần trúng ăn dư mức cần. Còn 20bb mà call kiểu này thì lỗ.'},
{n:'2026-12-22',g:'mtt',t:'Level cao: QTo ở CO',h:'Qs Td',b:'',x:'Có ante. Bạn 20bb ở CO, mọi người bỏ. Ba người phía sau chơi chặt, mỗi người khoảng 30bb.',a:['Bỏ','Limp','Raise 2bb'],c:2,w:'Pot đã có 2,5bb. Raise 2bb chỉ cần họ bỏ 44% là hoà. Người chặt bỏ nhiều hơn thế. Ngồi chờ thì mỗi vòng mất hơn 10% stack.'},
{n:'2026-12-22',g:'mtt',t:'Bubble: AQs trước chip leader',h:'Ah Qh',b:'',x:'Còn 6 người, 5 giải (40/25/16/11/8%). BTN 35bb đẩy, hay ép bàn. Bạn 20bb ở BB. Có một người chỉ còn 3bb.',a:['Theo','Bỏ'],c:1,w:'Bạn cần tới 69% equity vì người 3bb sắp bị loại trước. AQs trước hai lá bất kỳ cũng chỉ khoảng 66%. Theo lỗ khoảng 0,8% quỹ thưởng.'},
{n:'2026-12-22',g:'mtt',t:'ITM: A7o ở BB',h:'Ac 7d',b:'',x:'Vừa vào tiền, còn 8 người, bốn bậc cuối thưởng bằng nhau. BTN 8bb đẩy, SB bỏ. Bạn 22bb ở BB.',a:['Bỏ','Theo'],c:1,w:'Cần 42% equity, A7o có khoảng 51% trước range đẩy 44% của BTN. Thua vẫn còn 14bb. Lúc bubble thì phải chặt hơn nhiều.'},
{n:'2026-12-22',g:'mtt',t:'Heads-up: K5o ở BB',h:'Kc 5d',b:'',x:'Chỉ còn hai người, mỗi bên 10bb, có ante. SB đẩy hết.',a:['Bỏ, K5 quá yếu','Theo'],c:1,w:'Cần 42%, K5o có khoảng 49% trước range đẩy 74%. Bỏ ở đây mất khoảng 1,3bb. Heads-up thì K bất kỳ đã là bài khá.'},
{n:'2026-12-22',g:'mtt',t:'Mystery: K7o, bạn nhiều chip hơn',h:'Kd 7c',b:'',x:'Mystery bounty, đã được rút phong bì. Bounty trung bình đáng 8bb. BTN 12bb đẩy, SB bỏ. Bạn 20bb ở BB.',a:['Theo','Bỏ'],c:0,w:'Có bounty nên chỉ cần khoảng 33% equity thay vì 43%. K7o có khoảng 41% ngay cả khi BTN chỉ đẩy 40% bài mạnh nhất. Giải thường thì đây là bài bỏ.'},
{n:'2026-12-22',g:'mtt',t:'Mystery: bạn ít chip hơn',h:'8h 6c',b:'',x:'Mystery bounty, bounty trung bình đáng 5bb. Bạn 18bb ở BTN, SB và BB đều 28bb. Mọi người bỏ tới bạn.',a:['Đẩy all-in','Bỏ'],c:1,w:'SB và BB nhiều chip hơn nên họ theo rộng để ăn bounty của bạn, còn bạn không ăn được của họ. Range đẩy co lại còn khoảng 27%, 86o nằm ngoài xa.'},
{n:'2026-12-28',g:'mtt',t:'Squeeze: AJo ở SB, 20bb',h:'Ah Jc',b:'',x:'Giữa giải, còn xa tiền thưởng, có ante. Cả bàn 20bb. CO raise 2bb và hay mở rộng, BTN chỉ theo. Tới lượt bạn ở SB, sau bạn còn BB.',a:['Bỏ','Đẩy all-in'],c:1,w:'Đây là squeeze: đẩy khi đã có một người raise và một người theo. Pot có sẵn 6,5bb, bằng một phần ba stack của bạn. BTN chỉ theo nên ít khi có bài rất mạnh. Tính thử với đối thủ theo vừa phải và theo rộng, đẩy đều lãi hơn 1,5bb so với bỏ. Nếu CO chỉ raise bài rất mạnh thì bỏ.'},
{n:'2026-12-28',g:'mtt',t:'Chờ thùng, bị all-in ở flop',h:'Ah 5h',b:'Qh 8h 3c',x:'Giữa giải, còn xa tiền thưởng, có ante. Bạn 16bb ở BTN raise 2bb, BB theo, pot 5,5bb. Bạn cược 1,8bb, BB all-in. Bạn phải bỏ thêm 12,2bb, tức là hết stack.',a:['Theo','Bỏ'],c:0,w:'Bạn bỏ 12,2bb, pot sau khi theo là 33,5bb, nên cần 36% equity. Nếu BB có Q, 8 hoặc draw, bạn có khoảng 47%. Nếu họ chỉ làm vậy với đôi Q trở lên, bạn vẫn có 42%. Theo lãi khoảng 2–3,5bb. Chỉ nên bỏ khi chắc họ có hai đôi hoặc sám, lúc đó bạn còn 32%.'},
{n:'2026-12-28',g:'cash',t:'Top pair kẹp giữa hai người',h:'Kd Jc',b:'Ks 9s 6h',x:'100bb. CO raise 2,5bb, BTN theo, bạn theo ở BB. Pot 8bb. Flop bạn check, CO cược 5,5bb, BTN raise lên 18bb. Tới lượt bạn, sau bạn CO vẫn còn được theo hoặc raise.',a:['Theo 18bb','All-in','Bỏ'],c:2,w:'Theo cần 36% equity. Gặp cả hai người, KJ chỉ có khoảng 20%. CO có bỏ thì bạn cũng chỉ có khoảng 35–40% trước BTN, mà còn hai vòng cược nữa và bạn phải đi trước. BTN raise khi có hai người còn bài thường là sám, hai đôi hoặc draw mạnh.'},
];
// ================= GIAI ĐOẠN GIẢI =================
const ST=[
{id:'early',t:'Level thấp',s:'Đầu giải, 60–150bb',m:'Giữ stack, kiếm chip từ người chơi yếu.',y:['Vào pot có vị trí','Cược to khi bài mạnh','Chơi đôi nhỏ, bài nối cùng chất khi rẻ'],x:['Dồn 100bb với một đôi','Bluff người không biết bỏ'],L:['mt12','mt10'],D:['m-early'],S:[16,17]},
{id:'mid',t:'Level cao',s:'Có ante, 15–40bb',m:'Mỗi vòng mất khoảng 10% stack, phải chủ động kiếm.',y:['Cướp blind từ CO, BTN','3-bet all-in khi có 15–25bb','Thủ Big Blind rộng'],x:['Ngồi chờ bài đẹp','Để stack tụt dưới 8bb mới đẩy'],L:['mt13','mt2','mt3','mt4','mt9'],D:['m-rfi','m-push','m-reshove','m-bb'],S:[18,1,3,5,24,25]},
{id:'bubble',t:'Bubble',s:'Sắp vào tiền',m:'Bị loại lúc này đắt nhất. Đẩy được, call thì phải chặt.',y:['Có nhiều chip: ép người stack vừa','Đẩy trước thay vì call','Để ý ai ngắn chip hơn bạn'],x:['Call mỏng vì bài đẹp','Đụng người nhiều chip hơn'],L:['mt1','mt5','mt7'],D:['m-bub'],S:[19,4]},
{id:'itm',t:'ITM',s:'Vừa vào tiền',m:'Người ngắn chip đẩy rất rộng, bạn call rộng hơn.',y:['Call rộng hơn trước stack ngắn','Ngắn chip thì đẩy để gấp đôi','Xem bậc thưởng kế tiếp cách bao xa'],x:['Chơi bừa vì đã có tiền','Tiếp tục co như lúc bubble'],L:['mt14'],D:['m-itm'],S:[20]},
{id:'final',t:'Bàn chung kết',s:'Mỗi bậc nhảy tiền lớn',m:'Stack to tránh nhau, chờ người ngắn chip bị loại trước.',y:['Xem risk premium trước khi call','Ép người đang sợ mất bậc','Đánh pot nhỏ với stack to'],x:['Call all-in vì “bài quá đẹp”','Bỏ quên stack của người khác'],L:['mt6'],D:['m-ft'],S:[0,2,7]},
{id:'hu',t:'Heads-up',s:'Còn hai người',m:'Hết ICM. Chơi rộng gấp đôi, liên tục gây sức ép.',y:['Raise phần lớn số bài ở SB','Call rộng hơn khi còn dưới 12bb','Đổi cách chơi theo đối thủ'],x:['Chơi chặt như bàn 8 người'],L:['mt15'],D:['m-hu'],S:[21]}];
G.LESSONS=L;G.SPOTS=S;G.STAGES=ST;if(typeof module!=='undefined')module.exports={L,S};
})(typeof self!=='undefined'?self:globalThis);
