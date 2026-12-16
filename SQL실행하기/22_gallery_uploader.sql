-- ============================================================
-- 안산상록교회 — 갤러리 사진 올리기 전용 권한 (관리자 아님)
-- 20 을 먼저 실행한 뒤, Supabase SQL Editor 에서 이 파일을 실행하세요. 여러 번 실행해도 안전합니다.
--
-- 관리자가 아니어도 지정된 승인 성도는 사진을 "올리기"만 할 수 있습니다.
--   올리기 : 관리자 + 지정된 성도
--   바꾸기·지우기 : 관리자만 (그대로)
-- 이 파일에는 이름·이메일을 적지 마세요 (GitHub 에 공개됩니다).
-- ============================================================

create table if not exists public.gallery_uploaders (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.gallery_uploaders enable row level security;
revoke all on public.gallery_uploaders from anon, authenticated;   -- 표는 함수로만 확인, 직접 못 봄

create or replace function public.can_upload_gallery()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.is_church_admin() or exists (
    select 1
    from public.gallery_uploaders g
    join public.profiles p on p.id = g.user_id
    where g.user_id = auth.uid() and p.approved and not p.suspended
  );
$$;
revoke execute on function public.can_upload_gallery() from public, anon;
grant execute on function public.can_upload_gallery() to authenticated;

drop policy if exists "gallery_admin_insert" on storage.objects;
create policy "gallery_admin_insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'gallery' and public.can_upload_gallery());

drop policy if exists "gp_insert" on public.gallery_photos;
create policy "gp_insert" on public.gallery_photos for insert to authenticated
  with check (public.is_church_admin() or (public.can_upload_gallery() and created_by = auth.uid()));

notify pgrst, 'reload schema';

-- ============================================================
-- 권한 주기 / 빼기 (SQL Editor 에서 이름만 바꿔 실행 — 이 파일에 저장하지 마세요)
--
--   insert into public.gallery_uploaders (user_id)
--     select id from public.profiles where name = '이름' and approved
--     on conflict do nothing;
--   delete from public.gallery_uploaders
--     where user_id in (select id from public.profiles where name = '이름');
--
-- 확인: select p.name, p.approved from public.gallery_uploaders g join public.profiles p on p.id = g.user_id;
-- ============================================================
