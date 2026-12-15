-- Web thu phí: hồ sơ khách + quyền đọc kho dữ liệu khóa
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  email text,
  created_at timestamptz not null default now(),
  paid_until timestamptz,
  is_admin boolean not null default false,
  note text
);
alter table public.profiles enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false)
$$;
create or replace function public.is_active() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin or paid_until > now() from public.profiles where id = auth.uid()), false)
$$;

drop policy if exists "own row" on public.profiles;
create policy "own row" on public.profiles for select to authenticated using (id = auth.uid() or public.is_admin());
drop policy if exists "admin update" on public.profiles;
create policy "admin update" on public.profiles for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- khách không tự sửa được hạn/quyền: chỉ admin update (policy trên); chặn đổi is_admin qua API trừ admin
revoke update on public.profiles from anon;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email) on conflict do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

insert into storage.buckets (id, name, public) values ('data', 'data', false) on conflict (id) do nothing;
drop policy if exists "paid read data" on storage.objects;
create policy "paid read data" on storage.objects for select to authenticated
  using (bucket_id = 'data' and public.is_active());
