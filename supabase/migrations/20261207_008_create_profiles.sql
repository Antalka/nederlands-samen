begin;
-- Apply only after reviewing in a test Supabase project.
create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 username text not null check (char_length(username) between 1 and 32),
 avatar_url text,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
drop policy if exists profiles_read_own on public.profiles;
create policy profiles_read_own on public.profiles for select to authenticated using (auth.uid() = id);
create or replace function public.sync_ns_profile() returns trigger language plpgsql security definer set search_path = '' as $$
begin
 if coalesce(new.is_anonymous,false) then return new; end if;
 insert into public.profiles(id,username,avatar_url) values(new.id,left(coalesce(nullif(btrim(new.raw_user_meta_data->>'username'),''),nullif(btrim(new.raw_user_meta_data->>'full_name'),''),nullif(split_part(new.email,'@',1),''),'Elev'),32),new.raw_user_meta_data->>'avatar_url')
 on conflict(id) do update set username=excluded.username,avatar_url=excluded.avatar_url,updated_at=now();
 return new;
end; $$;
revoke all on function public.sync_ns_profile() from public, anon, authenticated;
drop trigger if exists ns_sync_profile on auth.users;
create trigger ns_sync_profile after insert or update of raw_user_meta_data,is_anonymous,email on auth.users for each row execute function public.sync_ns_profile();
insert into public.profiles(id,username,avatar_url) select id,left(coalesce(nullif(btrim(raw_user_meta_data->>'username'),''),nullif(btrim(raw_user_meta_data->>'full_name'),''),nullif(split_part(email,'@',1),''),'Elev'),32),raw_user_meta_data->>'avatar_url' from auth.users where not coalesce(is_anonymous,false) on conflict(id) do nothing;
commit;
