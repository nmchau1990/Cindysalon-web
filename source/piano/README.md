# Klavi – app học piano cho trẻ em (Project EDU-002, MASTER AI) – v1.0

Chạy tại https://cindysalon.at/piano/ (thư mục `/piano` của repo này, GitHub Pages).

- Stack: Vite + React + TypeScript + Tailwind (PWA). Không dùng Next.js vì website là trang tĩnh trên GitHub Pages.
- Âm thanh: Web Audio API; nhận cao độ YIN tự viết (`src/audio/pitch.ts`), Web MIDI, tiếng đàn tổng hợp.
- Dữ liệu: Supabase project master-ai, bảng `pno_students` (mỗi bé 1 dòng, tối đa 8), `pno_lesson_progress`, `pno_sessions`, `pno_practice_days`, `pno_ai_uses` (RLS theo tài khoản). Thầy AI: Edge Function `pno-ai-coach`.
- Ngôn ngữ: chỉ tiếng Việt + tiếng Séc.
- Nội dung: tự soạn, giai điệu thuộc phạm vi công cộng (`src/content/beginner.ts`).

Lệnh: `npm install` · `npm test` · `npm run build` (ghi thẳng vào `../../piano`).
