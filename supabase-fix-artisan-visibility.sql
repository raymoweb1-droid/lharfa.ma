-- Fix artisan visibility for client browsing.
-- Run this whole file in Supabase SQL Editor.

alter table public.artisans add column if not exists user_id uuid references public.profiles(id) on delete set null;
alter table public.artisans add column if not exists image text;
alter table public.artisans add column if not exists updated_at timestamptz not null default now();

create unique index if not exists artisans_user_id_unique
on public.artisans(user_id)
where user_id is not null;

alter table public.artisans enable row level security;

drop policy if exists "artisans_public_read" on public.artisans;
create policy "artisans_public_read" on public.artisans
for select using (true);

drop policy if exists "artisans_insert_authenticated" on public.artisans;
create policy "artisans_insert_authenticated" on public.artisans
for insert to authenticated with check (true);

drop policy if exists "artisans_update_owner_or_admin" on public.artisans;
create policy "artisans_update_owner_or_admin" on public.artisans
for update to authenticated using (user_id = auth.uid() or public.is_admin(auth.uid()))
with check (user_id = auth.uid() or public.is_admin(auth.uid()));

-- Backfill missing artisan rows from profiles.
insert into public.artisans (user_id, name, city, category, spec, bio, status, verified, is_elite, experience_years, image)
select
  p.id,
  coalesce(p.name, split_part(p.email, '@', 1), 'Artisan'),
  coalesce(nullif(p.city, ''), 'marrakech'),
  coalesce(nullif(p.specialty, ''), 'general'),
  coalesce(nullif(p.specialty, ''), 'general'),
  '',
  'active',
  false,
  false,
  1,
  p.avatar
from public.profiles p
where p.role = 'artisan'
on conflict (user_id) do update set
  name = excluded.name,
  city = excluded.city,
  category = excluded.category,
  spec = excluded.spec,
  image = excluded.image,
  updated_at = now();
