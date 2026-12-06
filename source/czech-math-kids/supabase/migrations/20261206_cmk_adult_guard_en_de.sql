-- 06/12/2026: thêm tiếng Anh (en…) và tiếng Đức (de…) cho người lớn, cùng quy tắc khóa như tiếng Séc:
-- bài A1–A2 và thi thử A1 miễn phí; bài B1–B2, thi thử A2–B2, viết/nói B1–B2 cần allow_adult.
-- Đã chạy trên Supabase 06/12/2026 (sếp duyệt), kiểm tra rollback: 13 trường hợp đúng.
CREATE OR REPLACE FUNCTION public.cmk_attempts_guard()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  if new.lesson_id like 'exam:%' and not exists (
    select 1 from public.cmk_students s join public.cmk_families f on f.id = s.family_id where s.id = new.student_id and f.allow_exam) then
    raise exception 'locked_exam';
  end if;
  if (new.lesson_id ~ '^(cz|en|de)b[12]-'
      or (new.lesson_id like 'adexam:%' and new.lesson_id not in ('adexam:a1', 'adexam:en-a1', 'adexam:de-a1'))
      or new.lesson_id ~ '^all:adult:(b1|b2)'
      or new.lesson_id ~ '^ad(write|speak):[ws]-((en|de)-)?(b1|b2)') and not exists (
    select 1 from public.cmk_students s join public.cmk_families f on f.id = s.family_id where s.id = new.student_id and f.allow_adult) then
    raise exception 'locked_adult';
  end if;
  return new;
end $function$;
