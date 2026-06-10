-- Fix profiles creation from Supabase Auth users.
-- Run this whole file in Supabase SQL Editor.

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, name, phone, role, city, specialty, avatar)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'phone',
    coalesce(new.raw_user_meta_data->>'role', 'client'),
    new.raw_user_meta_data->>'city',
    new.raw_user_meta_data->>'specialty',
    new.raw_user_meta_data->>'avatar'
  )
  on conflict (id) do update set
    email = excluded.email,
    name = excluded.name,
    phone = excluded.phone,
    role = excluded.role,
    city = excluded.city,
    specialty = excluded.specialty,
    avatar = excluded.avatar,
    updated_at = now();
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- Backfill users that were already created in Authentication before the trigger worked.
insert into public.profiles (id, email, name, phone, role, city, specialty, avatar)
select
  u.id,
  u.email,
  coalesce(u.raw_user_meta_data->>'name', split_part(u.email, '@', 1)),
  u.raw_user_meta_data->>'phone',
  coalesce(u.raw_user_meta_data->>'role', 'client'),
  u.raw_user_meta_data->>'city',
  u.raw_user_meta_data->>'specialty',
  u.raw_user_meta_data->>'avatar'
from auth.users u
on conflict (id) do update set
  email = excluded.email,
  name = excluded.name,
  phone = excluded.phone,
  role = excluded.role,
  city = excluded.city,
  specialty = excluded.specialty,
  avatar = excluded.avatar,
  updated_at = now();
