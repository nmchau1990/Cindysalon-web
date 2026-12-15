-- Web thu phí (tiền tố th_), chạy trên dự án Supabase dùng chung master-ai.
-- Chỉ THÊM bảng/hàm/bucket mới, không đụng bảng của app khác, không thêm trigger vào auth.users.
create table if not exists public.th_profiles (
  id uuid primary key references auth.users on delete cascade,
  email text,
  created_at timestamptz not null default now(),
  paid_until timestamptz,
  is_admin boolean not null default false,
  note text
);
alter table public.th_profiles enable row level security;
revoke all on public.th_profiles from anon;

create or replace function public.th_is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin from public.th_profiles where id = auth.uid()), false)
$$;
create or replace function public.th_is_active() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin or coalesce(paid_until > now(), false) from public.th_profiles where id = auth.uid()), false)
$$;
revoke execute on function public.th_is_admin() from anon;
revoke execute on function public.th_is_active() from anon;

drop policy if exists th_profiles_select on public.th_profiles;
create policy th_profiles_select on public.th_profiles for select to authenticated
  using (id = (select auth.uid()) or public.th_is_admin());
-- khách tự tạo dòng của mình khi đăng ký, nhưng không tự cho mình hạn dùng hay quyền quản trị
drop policy if exists th_profiles_join on public.th_profiles;
create policy th_profiles_join on public.th_profiles for insert to authenticated
  with check (id = (select auth.uid()) and paid_until is null and is_admin = false);
drop policy if exists th_profiles_admin_update on public.th_profiles;
create policy th_profiles_admin_update on public.th_profiles for update to authenticated
  using (public.th_is_admin()) with check (public.th_is_admin());

insert into storage.buckets (id, name, public) values ('th-data', 'th-data', false) on conflict (id) do nothing;
drop policy if exists th_data_read on storage.objects;
create policy th_data_read on storage.objects for select to authenticated
  using (bucket_id = 'th-data' and public.th_is_active());
