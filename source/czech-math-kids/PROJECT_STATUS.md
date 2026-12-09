# CZECH MATH KIDS – PROJECT_STATUS

Cập nhật: 07/12/2026 · Project ID: EDU-001 (thuộc MASTER AI)

## Trạng thái: Giai đoạn 1 (MVP) – ĐANG CHẠY THẬT

Địa chỉ: https://cindysalon.at/hoc/ (thư mục /hoc trong repo nmchau1990/Cindysalon-web, GitHub Pages; Google được phép tìm thấy theo ý sếp)

### Bản 3.4.7 (09/12/2026) – Bảng bài học người lớn có tiếng Việt
- Mọi bảng trong bài người lớn (Séc, Đức, Anh) có nghĩa tiếng Việt nhỏ dưới tiêu đề, tiêu đề cột và từng ô (~2 080 ô). Dữ liệu: src/content/adult/table-vi.ts (key = văn bản gốc), hàm tvi(). Hiển thị ở tab Học của bài và Sổ tay ngữ pháp. Test: mọi tiêu đề bảng phải có nghĩa tiếng Việt. Khi thêm bảng mới phải thêm bản dịch vào table-vi.ts.

### Bản 3.4.4 (07/12/2026) – Dùng thử đầy đủ 10 ngày
- Cột cmk_families.trial_until (mặc định now() + 10 ngày cho gia đình mới; 07/12 đặt lại cho mọi gia đình hiện có → hết hạn 17/12/2026). Trong thời gian dùng thử mở hết: ôn thi, lớp 6–9, ngoại ngữ người lớn B1–B2 + thi thử, AI chấm, tối đa 5 bé.
- Máy chủ: hàm cmk_in_trial; cmk_attempts_guard, cmk_students_guard, cmk_ai_take cho qua khi đang dùng thử. Đã thử (rollback): hết hạn → locked_upper/limit_students/locked_exam; đang dùng thử → cho phép.
- App: entitlements() mở hết khi trialDaysLeft > 0; màn chọn bé có khung 🎁 song ngữ „còn N ngày (đến dd.mm)“. Hết hạn thì tự về quyền sếp đã duyệt (allow_*). Gia hạn: 3.4.5 – 🛡️ Quản trị → mở gia đình → khung 🎁 Dùng thử: +7 / +10 / +30 ngày (cộng từ hạn hiện tại hoặc từ hôm nay) hoặc ⏹ Kết thúc ngay (hàm cmk_admin_set_trial, chỉ admin; cmk_admin_overview trả thêm trial_until; danh sách gia đình có nhãn „🎁 Dùng thử còn N ngày“).

### Bản 3.4.3 (06/12/2026) – Thi nói A1–B2 theo dạng đề thật
- Phần thi nói (OralExam) mở rộng cho mọi đề thi thử A1–B2 (Séc, Anh, Đức; reálie không có), dùng đề 3 phần dạng đề thật ở src/content/adult/examSpeak.ts: Đức theo Goethe/ÖSD (A1 vorstellen · Fragen · Bitten; A2 Fragen zur Person · erzählen · planen; B1 planen · präsentieren · Fragen; B2 Vortrag · Diskussion · Fragen), Anh theo Cambridge, Séc lấy từ kho Mluvení. Mỗi phần có tên phần, gợi ý từ khóa, đồng hồ gợi ý, bài mẫu. Vẫn 1 lượt AI, lưu adoral:<đề>.
- Thêm nút „🗣️ Chỉ thi nói“ trên từng đề (mở OralExam không kèm phần đọc–nghe), hiện điểm nói tốt nhất.
- „Học từ mức“ A1–B2 trên thẻ thử thách (store/course.ts getStartLv): bài hôm nay, từ mới, danh sách bài bắt đầu từ mức đã chọn; bài kiểm tra trình độ tự đặt mức.
- Từ mới có cột dạng từ (g): số nhiều, Perfekt, biến thể Áo… hiện trên thẻ; test chặn từ Đức thiếu ví dụ/số nhiều.

### Bản 3.4.2 (06/12/2026) – Thi thử A2 / B1 có phần thi nói
- Sau khi nộp đề thi thử A2 hoặc B1 (Séc, Anh, Đức) hiện „🗣️ Phần 2: Thi nói“: 3 câu (2 câu hỏi giám khảo + 1 tình huống, lấy ngẫu nhiên từ SPEAK_TASKS cùng trình độ), trả lời bằng micro hoặc gõ, AI chấm cả 3 câu trong 1 lượt (Edge Function cmk-ai-grade kind 'speak', task_id oral-<đề>). Kết quả: 2 ô điểm (đọc–nghe–ngữ pháp / nói), ĐẬU cả đề khi phần 1 ≥ ngưỡng và phần nói ≥ 60 %; xem lỗi, bài sửa, trả lời mẫu.
- Lượt lưu cmk_attempts lesson_id adoral:<đề> (điểm /100). Cần đăng nhập gia đình + quyền allow_ai (dùng lại cmk_ai_take, 5 lượt/người/ngày). Code: OralExam trong src/screens/Produce.tsx, TestRun có prop after.

### Bản 3.4.1 (06/12/2026) – Phần „Ngữ pháp & cách dùng“ dễ hiểu hơn
- Mỗi ý: câu ví dụ (🔊) → „= bản dịch tiếng Việt“ → ô 💡 quy tắc (src/components/TheoryList.tsx). Bản dịch cho 680 câu Séc/Anh/Đức ở src/content/adult/theoryTr.ts; ý bổ sung hằng ngày ghi trường tr trong daily/t-*.ts (test theoryTr.test.ts bắt buộc có; 2 scheduled task lý thuyết đã cập nhật).
- Ô „📖 Từ khó trong bài“ (bấm mở): giải thích bằng lời thường các thuật ngữ có trong bài (cách 1–7, tân ngữ, giống, thể hoàn thành, Akkusativ/Dativ…). Sổ tay ngữ pháp cũng hiện bản dịch.

### Bản 3.4.0 (06/12/2026) – Đối chiếu chương trình hội nhập Đức/Áo/Anh + bổ sung kho từ, câu hỏi
- Đối chiếu: Đức BAMF Integrationskurs (600 UE A1–B1 + 100 UE Orientierungskurs, 12 Handlungsfelder), Áo ÖIF Rahmencurricula A1–B2 (Werte- und Orientierungswissen), Anh Adult ESOL Entry 1–Level 1 + Life in the UK. Bản đầu thiếu: cơ quan/đơn từ, con cái–trường học, ngân hàng–bảo hiểm–hợp đồng, tìm việc–học nghề, điện thoại–internet–tin tức, kiến thức xã hội.
- Thêm 6 bài mỗi thứ tiếng: de/extra.ts (dea2-behoerden, dea2-kinder, deb1-bank, deb1-arbeitssuche, deb1-medien, deb1-orientierung), en/extra.ts (ena2-council, ena2-school, enb1-money, enb1-jobs, enb1-digital, enb1-uklife). Mỗi thứ tiếng giờ 28 bài (A1 6, A2 8, B1 9, B2 5).
- Kho từ: w-en-2026-12-06.ts, w-de-2026-12-06.ts (≈250 từ/thứ tiếng, theo Cambridge A2/B1 và Goethe-Wortliste) → EN 690 từ, DE 716 từ (đích dài hạn ≈ Goethe A1 650 / A2 1.300 / B1 2.400). Định dạng gọn: daily/_parse.ts `words(\`từ | nghĩa | emoji\`)`.
- Câu hỏi bổ sung hằng ngày cho mọi thứ tiếng: daily/q-YYYY-MM-DD.ts → { 'mã-bài': '# easy …' } nối vào ENRICH (enrich.ts). Đợt đầu: 7 câu × 24 bài A1–A2 Anh/Đức (gồm mẫu câu lớp học – Handlungsfeld „Unterricht“).
- Kiểm thử: 848 test đạt, e2e 0 lỗi.

### Bản 3.3.0 (06/12/2026) – Tiếng Anh + tiếng Đức cho người lớn (A1–B2)
- Cùng engine và giao diện phần tiếng Séc, không làm hệ thống riêng. Trang người lớn có 3 nút chọn thứ tiếng 🇨🇿 Séc · 🇬🇧 Anh · 🇩🇪 Đức (nhớ theo hồ sơ, localStorage cmk-course-<sid>). Một hồ sơ người lớn học được cả 3 thứ tiếng.
- Nội dung (giải thích tiếng Việt, ví dụ gắn với tiệm và khách Áo): tiếng Anh 22 bài (A1 6, A2 6, B1 5, B2 5) – src/content/adult/en/; tiếng Đức 22 bài – src/content/adult/de/ (có cách nói kiểu Áo: Grüß Gott, Jänner, e-card, aufsperren…). Mỗi bài ≥ 100 câu, bảng ngữ pháp, hội thoại, bài đọc, 6 câu nghe có dịch. Mã bài: ena1-…/enb2-…, dea1-…/deb2-….
- Thi thử mỗi thứ tiếng: A1 25 câu (miễn phí), A2 30, B1 35, B2 40 câu (adexam:en-a1…, adexam:de-b2). Kho từ mới hằng ngày ~440 từ/thứ tiếng, sổ từ chung (từ Anh/Đức lưu tiền tố en:/de: trong cmk_words); hỗ trợ file từ bổ sung daily/w-en-YYYY-MM-DD.ts, w-de-….
- Viết 12 đề + nói 16 câu mỗi thứ tiếng (w-en-…, s-de-…), ôn lỗi sai / trình độ / sổ ngữ pháp / phát âm / nói với AI chạy theo thứ tiếng đang chọn (giọng đọc và micro en-GB / de-DE).
- Khóa giống tiếng Séc: bài A1–A2 + thi thử A1 miễn phí; B1–B2, thi thử A2–B2, viết/nói B1–B2 theo allow_adult. Migration cmk_adult_guard_en_de đã chạy (kiểm tra rollback 13 trường hợp đúng).
- AI chấm: Edge Function cmk-ai-grade v5 nhận thêm `lang` ('en'/'de'), tiếng Séc giữ nguyên.
- Kiểm thử: 836 test đạt (lang.test.ts mới), e2e /home/claude/scripts/e2e_lang.py: mọi bài Anh/Đức mở đủ tab, kiểm tra, 7 công cụ, từ mới, 4 đề thi thử → 0 lỗi trang.

### Bản 3.0.1 – 3.1.4 (05/12/2026) – hoàn thiện phần người lớn
- Trang chào: giới thiệu thêm phần ôn thi tiếng Séc cho bố mẹ (A1–B2, thường trú A2, quốc tịch B1 + reálie, AI chấm).
- Bài kiểm tra/thi thử người lớn: ẩn tiếng Việt tới khi nộp bài (context HideVi trong ui.tsx). Luyện tập: ẩn tiếng Việt khi đang làm, hiện sau khi trả lời (ForceVi + HideVi theo phase).
- Bài nghe: dòng `# listen` có 7 cột (thêm bản dịch bài nghe); Exercise có transcript/answerVi.
- Ô đáp án kiểu British Council (src/components/AnswerReview.tsx): ❓ câu hỏi + dịch, câu đã điền đáp án ✔/✘ + dịch, 🎧 bài nghe + dịch, nghĩa đáp án/đáp án đã chọn, quy tắc ngữ pháp liên quan (không gắn quy tắc cho câu nghe/đọc hiểu).
- Loa im: trình duyệt trong Messenger/Zalo/Facebook → banner hướng dẫn mở bằng Chrome/Safari; báo khi máy không phát tiếng (src/engine/speech.ts).
- Thanh thử thách hằng ngày cho người lớn (src/screens/AdultPlan.tsx): từ mới + ôn tập + bài hôm nay.
- Bài học A2 miễn phí cho mọi gia đình (FREE_LEVELS A1, A2); thi thử A2–B2 vẫn khóa (guard máy chủ cmk_guard_a2_free).
- Bố cục trang người lớn: ô chọn A1–B2 trên cùng (bấm thì cuộn tới danh sách bài) → thử thách hôm nay → từ mới → công cụ → bài học → thi thử.

### Bản 3.0.0 (05/12/2026) – Trình độ B2 + tính năng kiểu app ngoại ngữ lớn + kiểm thử toàn bộ
- B2 (src/content/adult/b2.ts): 10 bài ≥ 100 câu (phân từ, điều kiện quá khứ, cấu tạo từ, từ nối, văn phong hành chính, thành ngữ, luật lao động, báo chí–chính trị–EU, môi trường–khoa học, kinh tế–tài chính), mỗi bài có bảng, hội thoại, bài đọc. Thi thử B2 40 câu/60 phút (adexam:b2). Viết B2 6 đề, nói B2 12 câu. Khóa theo allow_adult (guard máy chủ thêm czb2-, all:adult:b2, adwrite/adspeak b2).
- Theo Duolingo/Busuu/Babbel: 🩹 Ôn lỗi sai (src/store/mistakes.ts – câu sai trong luyện/kiểm tra/thi thử tự vào sổ, đúng 2 lần liên tiếp thì ra), 🧭 Kiểm tra trình độ thích ứng (6 câu/mức, ≥ 4 đúng thì lên mức; lessonId adplace), 📘 Sổ tay ngữ pháp (mọi quy tắc + bảng, tìm kiếm), 👄 Luyện phát âm (đọc câu mẫu, nhận giọng nói, tô đỏ từ chưa đúng; adpron), 🤖 Thi nói với AI (giám khảo AI hỏi 4 câu theo chủ đề rồi chấm cả buổi; Edge Function mode 'chat', 1 buổi = 1 lượt AI, tối đa 8 lượt hội thoại/40 phút, hàm cmk_ai_turn chỉ service_role), 🏅 Chứng nhận in được khi đạt đề thi thử.
- Trang chủ người lớn: lưới 7 ô (Viết, Nói, Lỗi sai, Trình độ, Ngữ pháp, Phát âm, Nói với AI); 4 tab A1–B2.
- Kiểm thử: script /home/claude/scripts/e2e_full.py (chạy với npx vite, cờ localStorage cmk-e2e-open chỉ có ở bản dev). Đã chạy: 223 bài của bé lớp 1–9 (mở mọi tab, mỗi môn 1 bài kiểm tra nộp bài), 70 bài người lớn (mọi tab, luyện TB, kiểm tra), 5 đề thi thử, từ mới, 64 đề viết/nói, 5 công cụ mới, khu bố mẹ → 0 lỗi trang. Sửa: cảnh báo React trùng key ở màn luyện tập (Card key={i} và hộp „sai rồi“ key={retryN} cùng giá trị).
- Scheduled task từ mới: 15 từ/mức × A1–B2 mỗi đêm.

### Bản 2.9.1 (05/12/2026) – AI chấm là quyền riêng, phải xin mở
- Cột mới cmk_families.allow_ai (mặc định khóa; gia đình của sếp đã mở). Yêu cầu loại 'ai' trong cmk_requests → hiện ở 🛡️ Quản trị („📩 Đang xin: 🤖 AI chấm bài viết/nói“), sếp bật nút „🤖 AI chấm bài viết/nói“ (kèm số lượt 30 ngày qua) rồi Lưu → gia đình nhận popup Đã được duyệt.
- Trong app: chưa mở thì nút „🔒 AI chấm bài (cần mở khóa)“ → thẻ khóa có nút „📩 Gửi yêu cầu mở khóa“. Máy chủ: cmk_ai_take báo locked_ai nếu chưa mở (không phụ thuộc quyền A2–B1).

### Bản 2.9.0 (05/12/2026) – Luyện viết, luyện nói, AI chấm (người lớn)
- Trang người lớn có 2 nút ✍️ Psaní (luyện viết) và 🗣️ Mluvení (luyện nói). Nội dung: src/content/adult/produce.ts – 22 đề viết (A1 6, A2 8, B1 8: có các ý bắt buộc, độ dài, bài mẫu + dịch) và 36 câu nói (12/mức: câu hỏi giám khảo + tình huống, trả lời mẫu 🔊, mẹo). A1 miễn phí, A2–B1 theo quyền allow_adult (guard máy chủ khóa adwrite:/adspeak: mức a2|b1).
- Viết: ô viết lưu nháp trên máy, đếm từ, tick ý đã viết, xem bài mẫu. Nói: nút 🎤 nhận giọng nói tiếng Séc của trình duyệt (cs-CZ), sửa được bằng tay.
- 🤖 AI chấm (chỉ tài khoản gia đình): Edge Function cmk-ai-grade (Supabase) gọi Claude Haiku 4.5 bằng secret ANTHROPIC_API_KEY (sếp tự dán trong Supabase → Edge Functions → Secrets). Trả về điểm /100, đạt ≥ 60, ý đủ/thiếu, lỗi + giải thích tiếng Việt, bài đã sửa, mẹo. Chưa có khóa → app báo „chủ app chưa bật AI chấm“.
- Giới hạn chi phí: hàm cmk_ai_take – 5 lượt/người/ngày, 300 lượt/ngày toàn hệ thống; bảng cmk_ai_uses ghi token mỗi lượt; AI lỗi thì trả lại lượt (cmk_ai_done chỉ service_role gọi được). Đã thử trong giao dịch rollback: lượt 6 bị chặn, người ngoài gia đình bị chặn, người dùng không tự trả lượt được.
- Scheduled task từ mới hằng ngày: 60 từ/ngày (20/mức), dừng khi kho A1 ≥ 900, A2 ≥ 1 800, B1 ≥ 3 500.

### Bản 2.8.1 (05/12/2026) – Thi thử A1
- Đề `adexam:a1` miễn phí: 25 câu (5 từ vựng + 12 ngữ pháp/đọc + 8 nghe) chỉ lấy từ 15 bài A1, 30 phút, đạt ≥ 60 %.
- Cuối danh sách A1 có thẻ „Thi qua A1“ → „Đã qua A1 ✅ 🏅“ khi đạt.
- Supabase: migration `cmk_adult_exam_a1_free` – guard không khóa `adexam:a1`.

### Bản 2.8.0 (05/12/2026) – Từ mới hằng ngày theo mô hình app học ngoại ngữ (người lớn)
- Thẻ „Mục tiêu hôm nay“ trên trang người lớn: chọn 5/10/15/20 từ mới/ngày, thanh tiến độ, chuỗi ngày học 🔥, số từ đã thuộc.
- „📚 Học từ mới“: thẻ lật (từ Séc + hình + 🔊 tự đọc → nghĩa + câu ví dụ có 🔊) → kiểm tra ngay 2 dạng (nghĩa; nghe chọn từ), câu sai quay lại cuối lượt.
- „🔁 Ôn tập“: lịch Leitner – hộp 1–6, ôn lại sau 1, 2, 4, 7, 15, 30 ngày; đúng thì lên hộp, sai về hộp 1. Câu hỏi ôn: nghĩa / Việt→Séc / nghe.
- Kho từ: bảng từ của 57 bài theo thứ tự giáo trình (~1 300 từ) + từ bổ sung hằng ngày src/content/adult/daily/w-YYYY-MM-DD.ts. Câu ví dụ tự tìm trong mẫu câu/hội thoại/bài nghe của bài. A2–B1 chỉ khi gia đình được mở.
- Lý thuyết bổ sung hằng ngày: src/content/adult/daily/t-YYYY-MM-DD.ts ({ 'mã-bài': [{cs, vi}] }), tự nối vào phần „Ngữ pháp & cách dùng“. Ngày 05/12: +3 ý cho cả 15 bài A1.
- Máy chủ: bảng cmk_words (student_id, word, box, due, seen_at, updated_at; RLS theo gia đình; có trong sao lưu cmk_backup_dump). Trên máy lưu localStorage cmk-words-<sid>, đồng bộ khi mở trang người lớn.
- Lượt học từ ghi vào cmk_attempts với lesson_id 'words:new' / 'words:review' (tính chuỗi ngày, hiện trong báo cáo).
- Scheduled task „Czech Kids – tiếng Séc người lớn: từ mới + lý thuyết hằng ngày“ (trig_0128owT5L9Zx5QP75hjoZcDf, 02:43 giờ Praha): mỗi ngày +10 từ A1/A2/B1 có câu ví dụ, +3 ý lý thuyết cho 3 bài ít nhất; ngừng thêm lý thuyết khi mọi bài ≥ 12 ý bổ sung.

### Bản 2.7.0 (05/12/2026) – Tiếng Séc người lớn: đủ chương trình A1–B1
- Bám khung chính thức: sylabus khóa chuẩn bị thi A2 của NPI ČR (17 khối chủ đề + ngữ pháp) và 30 chủ đề của Databanka testových úloh z českých reálií.
- 57 bài (~6 000 câu): A1 15 bài, A2 20 bài (thêm: số nhiều, cách 2, cách 7 + kde/kam, số thứ tự – ngày tháng – cách 5, mệnh lệnh – dịch vụ, cách 2 số nhiều – mua sắm, so sánh – đi lại, cách 3, đại từ – cơ quan, ngày lễ – lời chúc), B1 15 bài (thêm: bị động, động từ + giới từ, số đếm biến cách, lời nói gián tiếp, động từ chuyển động, y tế – an sinh, pháp luật – người tiêu dùng, CV – phỏng vấn) + 7 bài reálie theo 30 chủ đề (thay bài reálie cũ czb1-realie).
- Mỗi bài có thêm: bảng ngữ pháp (111 bảng), hội thoại mẫu có 🔊 từng câu và cả đoạn (57), bài đọc có bản dịch + câu hỏi tự chấm (57). Câu đọc hiểu cũng vào bài luyện, kiểm tra và đề thi thử.
- Đề thi thử reálie lấy câu rải đều 7 bài (giống đề thật 1 câu/chủ đề).
- File: src/content/adult/ a1b.ts, a2b.ts, a2c.ts, b1b.ts, realie.ts (7 bài), enrich-a1/a2/b1.ts (phần học thêm cho 28 bài cũ), engine.ts (định dạng # table / # dialog / # read / # readvi / # rq). Test adult.test.ts kiểm tra ≥ 100 câu/bài, bảng đủ cột, hội thoại, bài đọc.

### Bản 2.6.0 (05/12/2026) – Tiếng Séc cho người lớn (A1–B1)
- Màn hình chọn người học có khối „🇨🇿 Tiếng Séc cho người lớn“: thêm hồ sơ người lớn (bố, mẹ, ông bà; tối đa 4/gia đình, KHÔNG tính vào số bé). Trên máy chủ: grade = 0, trigger cmk_students_guard (limit_adults, adult_profile).
- 3 trình độ, 28 bài, ~3 000 câu: A1 (10 bài, miễn phí), A2 – thi thường trú (10 bài: cách 4, cách 6, quá khứ, tương lai, muset/moct…, bác sĩ, cơ quan/OAMP, thuê nhà, công việc, trường của con), B1 – thi quốc tịch (7 bài ngữ pháp/viết thư/kinh doanh–thuế/xã hội + bài České reálie ~95 câu).
- Mỗi bài: Học (ngữ pháp Séc–Việt, ghi nhớ, mẫu câu 🔊, bảng từ 🔊, mẹo, lỗi hay gặp) · Luyện (Dễ/TB/Khó, có câu nghe 🎧 tự đọc) · Kiểm tra (10 câu/10 phút, 20 câu/20 phút). Bài đạt ≥ 75 % được ✅.
- Thi thử: A2 (30 câu/40 phút), B1 (35 câu/50 phút), Reálie (30 câu/30 phút), báo Đạt/Chưa đạt theo 60 %. Mã lượt: adexam:a2 / adexam:b1 / adexam:realie.
- Khóa: A2, B1, thi thử cần quyền mới allow_adult (cột cmk_families.allow_adult, yêu cầu kind 'adult', chặn trên máy chủ ở cmk_attempts_guard với cza2-/czb1-/adexam:). Quản trị có nút bật/tắt + số người lớn. Gia đình của sếp đã mở.
- Nội dung: src/content/adult/ (engine.ts, a1.ts, a2.ts, b1.ts, realie.ts, index.ts, adult.test.ts – mỗi bài ≥ 100 câu, không trùng nghĩa, đề thi đủ câu). Giao diện: src/screens/Adult.tsx. Khu người lớn ẩn khi giao diện tiếng Séc.
- Chưa có: phần viết và nói (cần người chấm); câu bổ sung hằng ngày cho người lớn.

### Bản 2.5 (04/12/2026) – chuẩn bị thu phí
- Quên mật khẩu: nút „Quên mật khẩu?“ gửi email đặt lại – ĐÃ CHẠY từ 04/12/2026 (SMTP Gmail cindysalonbeauty@gmail.com, mật khẩu ứng dụng Google; smtp.gmail.com:465; Supabase giới hạn 30 thư/giờ; mẫu thư song ngữ); sếp đặt mật khẩu tạm trong Quản trị → 🔑 Mật khẩu; phụ huynh tự đổi mật khẩu trong Cài đặt.
- Nút ⚑ Báo sai ở Bài tập, Trò chơi và sau khi nộp bài kiểm tra → Quản trị → Báo lỗi (đánh dấu Đã sửa / Câu đúng). Dùng thử không tài khoản: mở email gửi chủ app.
- GDPR: trang Chính sách quyền riêng tư (Séc + Việt), đồng ý khi tạo tài khoản, tự xóa tài khoản (xóa gia đình, bé, điểm; báo lỗi giữ ẩn danh). Tên pháp nhân vận hành chưa ghi – chờ sếp quyết định.
- Thu phí QR Platba: cấu hình trong src/config.ts (PAYMENT: IBAN, giá) – đang tắt vì chưa có số tài khoản và giá. Mỗi gia đình có variabilní symbol (hiện trong Quản trị) để đối chiếu tiền.
- Sao lưu: workflow n8n „Czech Kids – weekly backup“ (ID SNkTeg6EHEDTC1PU), Chủ nhật 3:00 giờ Praha: hàm cmk_backup_dump → file JSON → email tới cindysalonbeauty@gmail.com, xóa email sao lưu > 90 ngày trong hộp thư gửi. Đã chạy thử thành công.
- File „Czech Kids - kontrola uloh.xlsx“: 3 064 câu hỏi cho giáo viên Séc rà soát.
- 2.5.1: đồng hồ bài kiểm tra ghim cuối màn hình, đỏ khi còn < 5 phút.
- 2.5.2: rà toàn bộ ngân hàng câu hỏi (≈3 600 câu). Chấm ô nhập nhận nhiều cách ghi đúng (Rozlož číslo 3/1/9 hoặc 300/10/9; 2,50 = 2,5; gõ kèm đơn vị; phân số bằng nhau ở lớp 4–5). Sửa ngữ pháp số đếm Séc và vài câu khó hiểu. Thanh giờ đổi màu xanh → vàng → cam → đỏ. Đề kiểm tra/thi thử tránh câu đã ra gần đây (lưu 400 câu/bé trên máy). Test tự động audit.test.ts chặn câu lỗi/mơ hồ.
- 2.5.3: Báo cáo bố mẹ – „📚 Đánh giá từng môn“ (xếp loại Giỏi/Khá/Trung bình/Cần ôn theo tỉ lệ đúng 20 lượt gần nhất, điểm kiểm tra TB, số chủ đề vững, xu hướng, bài nên ôn) và „📊 Lịch sử bài kiểm tra“ (biểu đồ % đúng theo thời gian, lọc theo môn, tiến bộ từng bài 4→3→2, danh sách đầy đủ có thời gian làm; thi thử có biểu đồ điểm /50).
- Nút „🎯 Přijímačky nanečisto“ chuyển lên đầu trang chủ của bé, gọn 1 dòng, hiện cho mọi lớp (lớp 1–3 ghi „lớp 4–9“; vào được đề gym. 8 năm). Trước đây chỉ hiện từ lớp 4 và nằm dưới huy hiệu nên khó thấy. Khóa 🔒 nếu gia đình chưa được mở.
- 2.5.4: Ôn thi tách thành khu riêng: bấm 🎯 → màn hình chọn hệ (8 năm – thi lớp 5 · 6 năm – thi lớp 7 · 4 năm/cấp 3 – thi lớp 9), mỗi hệ có ngày thi, số ngày còn lại, nhãn „Hợp với lớp của bé“, số lần đã thi thử; vào hệ rồi mới thi thử/ôn bài, có nút „← Chọn hệ khác“.
- 2.5.5: Mã PIN bố mẹ dùng chung cả gia đình trên mọi máy (bảng cmk_family_pins, chỉ lưu bcrypt, không đọc trực tiếp được; hàm cmk_family_pin_set / cmk_set_family_pin / cmk_check_family_pin, đã thử: gia đình khác bị chặn). Máy đã có PIN cũ thì lần đầu nhập sẽ tự đưa lên làm PIN chung. Mất mạng thì dùng PIN đã nhớ trên máy. Chế độ dùng thử vẫn PIN riêng từng máy.
- 2.5.6: Bài kiểm tra / thi thử đang làm được lưu trên máy sau mỗi câu (khóa cmk-active-test). Tải lại trang hoặc mở lại app → vào thẳng bài đó, giữ đáp án, đồng hồ tính theo giờ thật; hết giờ trong lúc tắt app thì tự nộp; quá giờ hơn 10 phút thì bỏ. Thoát bằng nút quay lại trong app = bỏ bài như cũ.
- 2.5.7 (kiểm tra tổng 04/12): 702 test tự động; e2e Playwright toàn bộ 223 bài × mọi tab trên iPhone + 9 lớp trên iPad (luyện tập, kiểm tra + tải lại + nộp, ôn thi 3 hệ × 2 môn, báo cáo, cài đặt, GDPR, báo sai, chế độ dùng thử bị khóa đúng, quản trị); 23 kiểm tra quyền trên máy chủ (rollback). Sửa: hộp Chính sách tự mở lại sau khi tải trang; tạo PIN bố mẹ khi mất mạng; Quản trị hiện „Đang tải…“ mãi khi lỗi mạng; thu hồi quyền gọi trực tiếp 2 hàm trigger. Script: /home/claude/scripts/e2e_all.py, e2e_local.py, e2e_admin.py.
- 2.5.8: Nút „🚪 Đăng xuất“ ngay màn hình chọn bé (bấm 2 lần để xác nhận). Sửa thông báo khi đặt lại mật khẩu trùng mật khẩu cũ: trước báo nhầm „quá yếu“, giờ báo „phải khác mật khẩu cũ“ (Supabase không cho dùng lại mật khẩu cũ).
- 2.5.9: Sửa tiêu đề „Báo cáo học tập“ bị nút Quản trị/Cài đặt đè lên trên điện thoại (nút xuống dòng riêng). Bỏ dòng cũ „Số liệu lưu trên thiết bị này… giai đoạn 2“ – tài khoản gia đình giờ ghi „đồng bộ trên mọi máy“, dùng thử ghi „chỉ lưu trên máy này“.
- 2.5.10: Nút „🚪 Đăng xuất“ đưa lên góc phải trên cùng màn hình chọn bé (bấm lần 2 trong 5 giây để xác nhận); nút ở cuối trang vẫn giữ.
- 2.5.11: Lỗi „permission denied for function cmk_admin_overview“: do đăng xuất ở máy này đã đăng xuất luôn mọi máy khác (Supabase mặc định), máy kia vẫn hiện dữ liệu cũ nên gọi máy chủ không có quyền. Sửa: đăng xuất chỉ máy đang dùng (scope local); máy nào hết phiên thì tự về màn hình đăng nhập kèm thông báo „Phiên đăng nhập… đã hết“ (mất mạng thì vẫn giữ dữ liệu cũ); lỗi quyền hiện câu dễ hiểu.
- 2.5.17–2.5.18 (04/12 tối): Kế hoạch ngày = Toán + Tiếng Séc + 1 môn khác xoay vòng theo ngày (cả tuần đủ môn của lớp). Prvouka lớp 2–3 và Přírodověda lớp 4 đạt ≥ 100 câu/bài (src/content/more/p2.ts, p3.ts, pr4.ts, pr5.ts). Câu bổ sung hằng ngày: file src/content/daily/d-YYYY-MM-DD.ts (tự nạp bằng import.meta.glob; áp cho cả bài tự sinh Toán/Tiếng Séc qua withExtra trong curriculum.ts). Công cụ chọn bài ít câu: TARGETS=1 npx vitest run src/tools/targets.test.ts → /tmp/targets.json. Scheduled task „Czech Kids – bổ sung câu hỏi hằng ngày“ (trig_01AGsxZKYNiVLswuVtt1FMet, 01:37 giờ Praha): mỗi ngày +10 câu/lớp 1–9 + 10 câu ôn thi (ex8/ex6/ex4-math), chạy test, build, đẩy lên hoc/.
- 2.5.14–2.5.16 (04/12 tối): Thanh % theo ngày = „Dnešní plán“: app tự chọn (bé không đổi được) bài tiếp theo chưa vững của Toán + Tiếng Séc (chọn theo kết quả trước hôm nay). Mỗi bài 50 % luyện tập (10 câu đúng mức Trung bình/Khó, mức Dễ không tính) + 50 % bài kiểm tra thật „Bài này“ (có giờ, ≥ 10 câu, mức Trung bình trở lên, ≥ 75 %; chỉ 2 lần đầu trong ngày được tính). Bài khác, trò chơi không cộng %. Code: src/engine/daily.ts (+ test). Mức kiểm tra 🏆 Học sinh giỏi (level 'expert', đã thêm vào ràng buộc cmk_attempts_level_check trên Supabase): toàn câu Khó + ~40 % câu thử thách (bài kiểu đề thi gymnázium cho Toán lớp 4–9 nếu gia đình được mở Ôn thi, còn lại câu Khó lớp trên). Ngân hàng câu: mục tiêu ≥ 100 câu/bài. Đã đạt: tháng, thứ, con vật, châu Âu, hành tinh (sinh từ bảng dữ liệu, src/content/gen-items.ts), 12 bài từ vựng Anh lớp 3–5 (thêm từ + dạng điền chữ thiếu), 4 bài Prvouka lớp 1 (src/content/more/p1.ts, định dạng dòng „câu | dịch | đáp án | sai1; sai2 | giải thích“). Còn ~135 bài dưới 100 câu (Prvouka lớp 2–3, Přírodověda, Vlastivěda, môn lớp 6–9, vài bài tiếng Séc/Toán tự sinh) – làm tiếp theo đợt.
- 2.5.13: Chọn ngôn ngữ giao diện Čeština / Tiếng Việt (màn hình chào, màn chọn bé, Cài đặt). Chế độ Séc: mọi chữ tiếng Việt được dịch hoặc ẩn, tab „Mẹ dạy con“ ẩn, ngày tháng theo kiểu Séc; xóa tài khoản nhận XOA hoặc SMAZAT. Từ điển ở src/i18n-cs.ts (test kiểm tra đủ khóa). Bài test không còn trùng câu: thiếu câu ở độ khó đã chọn thì lấy sang độ khó khác trước khi dùng lại câu cũ. Thêm 9 câu cho mỗi bài Prvouka/Přírodověda/Vlastivěda lớp 1–5 (src/content/bank-extra.ts, 9 → 18 câu/bài). Còn lại: các môn lớp 6–9 vẫn 9 câu/bài.
- 2.5.12: Điểm bài kiểm tra có dấu trừ: 1 (≥95 %), 1- (90–94), 2 (82–89), 2- (75–81), 3 (63–74), 3- (50–62), 4 (30–49), 5 (<30). Bậc số lưu trong máy chủ giữ nguyên 1–5 (thống kê không đổi); nhãn có dấu trừ tính từ số câu đúng nên bài cũ cũng hiện đúng. Hiện ở kết quả bài, bảng thang điểm, lịch sử bài kiểm tra.

### Bản 2.4 (04/12/2026) – báo đã duyệt, giữ màn hình sáng
- Sếp bấm Lưu quyền → app của gia đình đó hiện popup „🎉 Đã được duyệt“ + nút Tải lại trang. App chỉ kiểm tra (30 giây/lần, khi đang mở trên màn hình) lúc gia đình có yêu cầu chờ duyệt; mở app lần sau cũng hiện thông báo nếu đã được duyệt. Chi phí: gói Supabase miễn phí, không giới hạn số lần gọi; mỗi lần ~1 KB.
- Màn hình không tự tối khi đang dùng app (Screen Wake Lock); tắt được trong Cài đặt.

### Bản 2.3 (04/12/2026) – khóa tính năng, sếp duyệt (chuẩn bị thu phí)
- Mặc định mỗi tài khoản gia đình: 1 bé, lớp 1–5; KHÓA lớp 6–9 và phần ôn thi gymnázium. Dùng thử không tài khoản: 1 bé, lớp 1–5, không ôn thi.
- Khóa nằm trên máy chủ Supabase (không lách được bằng cách sửa app): giới hạn số bé khi thêm, chặn đặt lớp 6–9, chặn lưu kết quả thi thử, phụ huynh không tự sửa được quyền; mỗi tài khoản chỉ tự tạo được 1 gia đình. Đã kiểm tra 15 trường hợp trong giao dịch thử (rollback).
- Phụ huynh bấm „Gửi yêu cầu mở khóa“ trong app hoặc liên hệ chủ app: cindysalonbeauty@gmail.com, +420 732 578 888 (file src/config.ts).
- Màn hình 🛡️ Quản trị: hiện gia đình đang chờ duyệt lên đầu, sếp chỉnh số bé tối đa, bật/tắt Ôn thi và Lớp 6–9, bấm Lưu.
- Gia đình của sếp: 5 bé, mở hết. Bé cũ vượt giới hạn vẫn giữ dữ liệu nhưng bị khóa cho tới khi được duyệt.
- Giới hạn: nội dung bài học nằm trong app (tải về máy), nên khóa ở giao diện + máy chủ đủ cho gia đình bình thường; nếu thu phí lớn nên chuyển nội dung trả phí lên máy chủ.

### Bản 2.2 (04/12/2026) – module ôn thi vào gymnázium / cấp 3 (Přijímačky)
- Nút 🎯 „Přijímačky nanečisto“ trên trang chủ (từ lớp 4). Ba loại kỳ thi: gymnázium 8 năm (thi lớp 5), 6 năm (thi lớp 7), cấp 3 / 4 năm (thi lớp 9).
- Lịch thi 2027 theo MŠMT (MSMT-525/2026-13): gym. 8/6 năm 14. và 15. 4. 2027; 4 năm 12. và 13. 4. 2027; thi bù 29.–30. 4. 2027. Đếm ngược số ngày.
- Thi thử đầy đủ như đề CERMAT: Toán 70 phút / 50 điểm (20 câu: 13 × 2 b. + 4 × 3 b. + 3 câu kiểu đề thi × 4 b.), Tiếng Séc 60 phút / 50 điểm (đọc hiểu 1 đoạn văn 4 × 3 b. + 19 × 2 b.). Luyện nhanh 20 phút.
- 36 bài toán kiểu đề thi + 9 đoạn văn đọc hiểu tự soạn (có bản dịch tiếng Việt cho bố mẹ). Kết quả lưu điểm /50, hiện trong báo cáo bố mẹ.
- Không phải đề thật; khuyến khích làm thêm đề cũ trên prijimacky.cermat.cz. 695 test đạt.

### Bản 2.1 (04/12/2026) – lớp 6–9 (cấp 2, 2. stupeň)
- Hồ sơ bé chọn được lớp 1–9 (Supabase: ràng buộc lớp nâng lên 1–9).
- 124 bài mới cho lớp 6–9, 13 môn: Toán 27 bài (bài tự sinh, bám dạng thi vào cấp 3: phương trình, hệ, Pi-ta-go, phần trăm, hình khối…), Tiếng Séc 16, Tiếng Anh 12, Tiếng Đức 9 (lớp 7–9, giọng đọc Đức), Sinh học 12, Vật lý 12, Hóa học 8 (lớp 8–9), Lịch sử 9, Địa lý 12, Giáo dục công dân 7.
- Toán: hỗ trợ đáp án số âm (nút − trên bàn phím), phân số tối giản, số thập phân.
- Kiểm chứng độc lập: thay nghiệm vào phương trình/hệ, tính lại phân số, Pi-ta-go, hàm số. 694 test đạt.
- Lưu ý: chương trình cấp 2 theo khung RVP ZV chung cả nước (đầu ra cuối lớp 9); thứ tự bài từng lớp tùy trường. Chương trình RVP sửa đổi bắt buộc với trường cơ sở muộn nhất từ 9/2028 – sẽ cập nhật khi áp dụng.

### Bản 2.0 (04/12/2026) – địa chỉ mới, chọn độ khó bài kiểm tra
- Địa chỉ mới: https://cindysalon.at/hoc/ (link cũ /math tự chuyển sang). Tên app: Czech Kids. Dữ liệu và tài khoản giữ nguyên.
- Bài kiểm tra: chọn độ khó Dễ / Trung bình / Khó / Trộn ngay đầu màn hình; báo cáo bố mẹ ghi độ khó từng bài.
- Việc sếp cần làm: Supabase → Authentication → URL Configuration → đổi Site URL thành https://cindysalon.at/hoc/.

### Bản 1.9 (04/12/2026) – đủ các môn
- Prvouka lớp 1–3: 12 bài (gia đình, trường, mùa, an toàn 150/155/158/112, cơ thể, động vật, cây, tháng, Séc, bản đồ, thiên nhiên, sức khỏe).
- Přírodověda lớp 4–5: 8 bài. Vlastivěda lớp 4–5: 8 bài (14 kraj, địa lý, láng giềng, nhà nước, lịch sử, châu Âu, bản đồ).
- Angličtina lớp 3–5: 12 bài, giọng đọc tiếng Anh (en-GB), bảng từ vựng trong tab Lý thuyết.
- Trang chủ chỉ hiện môn có bài cho đúng lớp của bé. 313 test đạt.

### Bản 1.8 (04/12/2026) – chữ to hơn cho trẻ em (cỡ gốc 19px).

### Bản 1.7 (04/12/2026) – tài khoản gốc (quản trị)
- Tài khoản gốc: cindysalonbeauty@gmail.com (bảng cmk_admins). Quyền CHỈ XEM mọi gia đình; đã kiểm tra: không sửa/xoá được dữ liệu gia đình khác, người thường không gọi được cmk_admin_overview.
- Màn hình 🛡️ Quản trị (trong Dành cho bố mẹ): tổng số gia đình/học sinh/lượt học, tìm kiếm, xem báo cáo từng bé.
- Màn hình đăng ký có ghi rõ người quản lý app xem được số liệu học tập.

### Bản 1.6 (04/12/2026) – Giai đoạn 2: tài khoản gia đình
- Supabase project master-ai (dùng chung, bảng tiền tố cmk_: families, members, students, attempts). RLS: mỗi gia đình chỉ đọc/ghi dữ liệu của mình; đã kiểm tra bằng 2 gia đình giả (B không thấy A, không thấy bảng MASTER AI).
- Phụ huynh: email + mật khẩu. Tạo gia đình hoặc tham gia bằng mã mời 6 ký tự. Bé: chọn tên + PIN 4 số (lưu mã hoá bcrypt, kiểm tra trên máy chủ).
- Đồng bộ điểm giữa các máy; mất mạng thì xếp hàng chờ gửi. Chế độ „Dùng thử“ không cần tài khoản vẫn giữ; dữ liệu dùng thử chuyển lên tài khoản được.
- Việc sếp cần làm trên Supabase: tắt „Confirm email“ (email mặc định của Supabase chỉ gửi được cho thành viên tổ chức) và đặt Site URL = https://cindysalon.at/hoc/.
- Chưa có: quên mật khẩu qua email (cần dịch vụ gửi email riêng), xoá tài khoản tự phục vụ.

### Bản 1.5 (04/12/2026) – đủ chương trình
- 59 bài: Toán 40 bài (lớp 1: 8, lớp 2: 7, lớp 3: 8, lớp 4: 8, lớp 5: 9), Tiếng Séc 19 bài (lớp 1: 3, lớp 2–5: mỗi lớp 4). Không còn chủ đề khóa.
- Bài mới có ví dụ giải mẫu tự sinh từ bộ câu hỏi (luôn khớp đáp án) + kế hoạch dạy mặc định cho mẹ.
- Hình mới: hình học, thước kẻ, lưới ô vuông. Phím dấu phẩy cho số thập phân. Đáp án dài hiển thị theo hàng.
- Ngữ pháp số nhiều tiếng Séc trong đề (1 jablko / 2 jablka / 5 jablek). Giọng đọc thêm đơn vị kg, g, l, ml, mm, dm, t, h, min, °C, số thập phân.
- 192/192 test đạt (đáp án, chính tả y/i, từ liệt kê, câu Séc, thang điểm, giọng đọc).
- Còn thiếu: môn Tự nhiên – Xã hội (Prvouka/Přírodověda/Vlastivěda), Tiếng Anh; giai đoạn 2 (đăng nhập, đồng bộ dữ liệu).

### Bản 1.4 (04/12/2026)
- Toán lớp 2 (cộng trừ đến 100, nhân chia 2–5, đồng hồ kiểu Séc) và lớp 4 (làm tròn, nhân, chia đặt tính).
- Môn Tiếng Séc lớp 1–5: chữ cái/âm tiết, y/i sau phụ âm cứng-mềm, vyjmenovaná slova po B, 10 từ loại, 7 cách.
- Mỗi bài: Výklad · Cvičení (sửa được, có trò chơi) · Test (15/30/60 phút, không sửa, nộp → điểm 1–5 theo thang Séc: ≥90 % = 1, ≥75 % = 2, ≥50 % = 3, ≥30 % = 4) · Mẹ dạy con.
- Hồ sơ bé chọn lớp 1–5; trang chủ chuyển môn; báo cáo bố mẹ có điểm các bài kiểm tra.
- Giọng đọc: chỉ giọng Séc, chọn giọng + Thử giọng trong Cài đặt; số phiên bản hiện ở màn hình chọn bé.
- 74/74 test đạt.
- Còn thiếu: các chủ đề có 🔒 (đang soạn), môn Prvouka/Přírodověda/Vlastivěda, Tiếng Anh.

### Cập nhật 04/12/2026 (1.2–1.3)
- Mỗi bài có 4 tab: Výklad (lý thuyết + ô Zapamatuj si + ví dụ giải từng bước có hình), Procvič si (trang bài tập Cvičení 1–3, chấm cả trang), Mẹ dạy con (tiếng Việt: kế hoạch buổi học, câu tiếng Séc nói với con có 🔊, lỗi hay gặp, từ vựng), Hra a test.
- Giọng đọc: chọn đúng giọng cs-CZ, đọc ký hiệu toán/phân số/đơn vị bằng chữ Séc đúng ngữ pháp, sửa lỗi Safari; máy thiếu giọng Séc thì hiện hướng dẫn cài (Zuzana).
- 35/35 test đạt, gồm kiểm tra mọi phép tính trong ví dụ giải mẫu.

### Đã làm
- 3 hồ sơ học sinh (lớp 1, 3, 5), đổi tên, hình đại diện, lớp trong Cài đặt.
- Khung chương trình theo RVP ZV cho 3 lớp (8–9 chủ đề/lớp).
- 9 bài học mẫu song ngữ Séc – Việt, mỗi bài có lý thuyết, ví dụ, thuật ngữ, hướng dẫn cho bố mẹ:
  - Lớp 1: Cộng trừ trong phạm vi 10 · So sánh số đến 20 · Tiền korun
  - Lớp 3: Bảng cửu chương · Chia có dư · Đặt tính cộng trừ đến 1000
  - Lớp 5: Thứ tự phép tính · Phân số · Chu vi và diện tích
- Bài tập tự sinh không lặp: 3 mức (dễ / trung bình / nâng cao) + bài kiểm tra 10 câu.
- Dạng bài: điền số, trắc nghiệm, so sánh, nối phép tính, đặt tính, toán có lời văn, chia có dư (2 ô).
- Gợi ý trước khi cho đáp án; sai lần 1 được thử lại; tự tăng/giảm độ khó; lời nhắn không gây áp lực.
- Sao, 6 huy hiệu, nhiệm vụ hằng ngày (15 câu đúng), chuỗi ngày học.
- Đọc đề bằng giọng tiếng Séc; bật/tắt tiếng Việt (nút CZ/CZ+VI).
- Khu bố mẹ có mã PIN: điểm, số lượt, thời gian, chủ đề vững/yếu, lỗi hay gặp, biểu đồ 7 ngày & 4 tuần.
- Bàn phím số trên màn hình, giao diện iPhone + iPad, icon + manifest PWA.

### Kiểm tra
- 29/29 bài test tự động đạt: 10.800 câu hỏi được tính lại độc lập, đáp án đúng 100%.
- Chạy thử trên trình duyệt cỡ iPhone (390px) và iPad (1024px): không lỗi.

### Giới hạn hiện tại
- Dữ liệu lưu trên từng máy (iPad của bé và iPhone của bố không dùng chung).
- Chưa có đăng nhập, AI Tutor, chụp ảnh bài tập (giai đoạn 2–4).
- Cài lên màn hình chính đúng chuẩn PWA cần tên miền riêng (Vercel, giai đoạn 5).
- Nội dung chương trình: RVP ZV chỉ quy định đầu ra cuối lớp 3 và cuối lớp 5; thứ tự bài cần đối chiếu bộ sách của trường.

## Nơi lưu
- App chạy: thư mục `/hoc` trong repo GitHub nmchau1990/Cindysalon-web (GitHub Pages → cindysalon.at/hoc; /math tự chuyển sang /hoc).
- Mã nguồn: `source/czech-math-kids/` trong cùng repo. Mỗi lần sửa app, cập nhật cả hai.

## Kiến trúc
- Frontend: React + TypeScript + Tailwind, build bằng Vite (nhẹ, chạy ở mọi nơi).
- Backend (giai đoạn 2–3): Supabase – Auth, PostgreSQL có RLS, Edge Functions giữ Claude API key phía server.
- Hosting (giai đoạn 5): Vercel + tên miền.

## Cấu trúc thư mục
```
src/
  types.ts              kiểu dữ liệu song ngữ
  content/              nội dung học (thêm môn mới = thêm file ở đây)
    curriculum.ts       khung chủ đề RVP + danh sách môn
    grade1.ts grade3.ts grade5.ts
    lessons.test.ts     kiểm chứng đáp án
  engine/util.ts        sinh số, chấm điểm (chấp nhận 0,5 / 0.5, 3 / 4)
  store/progress.ts     lưu tiến độ (sẽ nối Supabase)
  components/ui.tsx     chữ song ngữ, hình minh hoạ, bàn phím số
  screens/              chọn bé, trang chủ, bài học, làm bài, bố mẹ, cài đặt
public/                 icon, manifest PWA
```

## Việc tiếp theo (giai đoạn 2) – cần bố mẹ
1. Cho biết tên bộ sách toán của từng bé (ví dụ Fraus, Hejný, Prodos, SPN, Didaktis).
2. Tạo tài khoản GitHub (miễn phí) để lưu mã nguồn lâu dài.
3. Duyệt dùng Supabase (đã có tài khoản kết nối) – gói miễn phí đủ cho gia đình.
