-- Monsters 2027 app: logins, approvals, rosters and headshots.
-- Paste this whole file into Supabase > SQL Editor > New query, then Run.
-- Safe to run again: it only creates what is missing and replaces functions and policies.
--
-- Access rule: only Registration is public. Everyone else signs up, starts as Pending,
-- and sees nothing until a board admin approves them.
-- Roles: parent < coach < board. Each role sees everything below it.

-- 1. Members -----------------------------------------------------------------
do $$ begin
  create type public.member_status as enum ('pending','approved','denied');
exception when duplicate_object then null; end $$;
do $$ begin
  create type public.member_role as enum ('parent','coach','board');
exception when duplicate_object then null; end $$;

create table if not exists public.profiles (
  id          uuid primary key references auth.users on delete cascade,
  email       text not null,
  full_name   text,
  phone       text,
  athletes    text,                       -- what the parent typed at sign up, to help the board approve
  status      public.member_status not null default 'pending',
  role        public.member_role   not null default 'parent',
  created_at  timestamptz not null default now(),
  reviewed_by uuid references auth.users on delete set null,
  reviewed_at timestamptz
);

-- Emails on this list are approved as board automatically when they sign up.
-- Add the first admins here (see setup steps), then approve everyone else in the app.
create table if not exists public.admin_emails (email text primary key);

-- 2. Helpers -----------------------------------------------------------------
-- 0 = not approved, 1 = parent, 2 = coach, 3 = board
create or replace function public.my_rank() returns int
language sql stable security definer set search_path = public as $$
  select coalesce((
    select case when p.status = 'approved'
                then case p.role when 'parent' then 1 when 'coach' then 2 when 'board' then 3 end
                else 0 end
    from public.profiles p where p.id = auth.uid()), 0);
$$;

-- New sign ups get a Pending profile (or board, if their email is on admin_emails).
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare is_admin boolean;
begin
  select exists(select 1 from public.admin_emails a where lower(a.email) = lower(new.email)) into is_admin;
  insert into public.profiles (id, email, full_name, phone, athletes, status, role)
  values (new.id, new.email,
          new.raw_user_meta_data->>'full_name',
          new.raw_user_meta_data->>'phone',
          new.raw_user_meta_data->>'athletes',
          case when is_admin then 'approved'::public.member_status else 'pending'::public.member_status end,
          case when is_admin then 'board'::public.member_role else 'parent'::public.member_role end)
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Board approves, denies or changes a role. Board can't change their own account,
-- so nobody locks themselves out by accident.
create or replace function public.review_member(target uuid, new_status public.member_status, new_role public.member_role)
returns void language plpgsql security definer set search_path = public as $$
begin
  if public.my_rank() < 3 then raise exception 'Only board members can approve accounts'; end if;
  if target = auth.uid() then raise exception 'You can''t change your own account'; end if;
  update public.profiles
     set status = new_status, role = new_role, reviewed_by = auth.uid(), reviewed_at = now()
   where id = target;
end $$;

-- 3. Rosters -----------------------------------------------------------------
create table if not exists public.athletes (
  id            uuid primary key default gen_random_uuid(),
  season        int  not null default 2026,
  division      text not null check (division in ('Senior','Junior','Peewee','Cheer')),
  jersey        text,
  first_name    text not null,
  last_name     text not null,
  grade         text,
  headshot_path text,                     -- path in the private "headshots" bucket
  created_at    timestamptz not null default now()
);
create index if not exists athletes_div on public.athletes (season, division);

-- Which parent accounts belong to which athletes (set by the board in the Admin screen).
create table if not exists public.athlete_guardians (
  athlete_id uuid references public.athletes on delete cascade,
  user_id    uuid references public.profiles on delete cascade,
  primary key (athlete_id, user_id)
);

-- Parents (or the board) save a new headshot for an athlete after uploading it.
create or replace function public.set_headshot(athlete uuid, path text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not (public.my_rank() >= 3 or (public.my_rank() >= 1 and exists(
      select 1 from public.athlete_guardians g where g.athlete_id = athlete and g.user_id = auth.uid()))) then
    raise exception 'Not allowed';
  end if;
  if path not like athlete::text || '/%' then raise exception 'Bad path'; end if;
  update public.athletes set headshot_path = path where id = athlete;
end $$;

-- 4. Locked content (chat links and anything else that shouldn't sit in public code) ---
create table if not exists public.content (
  key      text primary key,
  data     jsonb not null,
  min_rank int not null default 1          -- 1 parent, 2 coach, 3 board
);

-- 5. Row level security -------------------------------------------------------
alter table public.profiles          enable row level security;
alter table public.admin_emails      enable row level security;
alter table public.athletes          enable row level security;
alter table public.athlete_guardians enable row level security;
alter table public.content           enable row level security;

drop policy if exists "own or board reads profiles" on public.profiles;
create policy "own or board reads profiles" on public.profiles for select
  using (id = auth.uid() or public.my_rank() >= 3);
-- No insert/update/delete policies: profiles change only through the trigger and review_member().

drop policy if exists "board reads admin list" on public.admin_emails;
create policy "board reads admin list" on public.admin_emails for select using (public.my_rank() >= 3);

drop policy if exists "approved read athletes" on public.athletes;
create policy "approved read athletes" on public.athletes for select using (public.my_rank() >= 1);
drop policy if exists "board writes athletes" on public.athletes;
create policy "board writes athletes" on public.athletes for all
  using (public.my_rank() >= 3) with check (public.my_rank() >= 3);

drop policy if exists "own or board reads links" on public.athlete_guardians;
create policy "own or board reads links" on public.athlete_guardians for select
  using ((user_id = auth.uid() and public.my_rank() >= 1) or public.my_rank() >= 3);
drop policy if exists "board writes links" on public.athlete_guardians;
create policy "board writes links" on public.athlete_guardians for all
  using (public.my_rank() >= 3) with check (public.my_rank() >= 3);

drop policy if exists "rank reads content" on public.content;
create policy "rank reads content" on public.content for select
  using (public.my_rank() >= 1 and public.my_rank() >= min_rank);
drop policy if exists "board writes content" on public.content;
create policy "board writes content" on public.content for all
  using (public.my_rank() >= 3) with check (public.my_rank() >= 3);

-- Table and function access for logged-in users (new projects may not grant this automatically)
grant usage on schema public to anon, authenticated;
grant select on public.profiles, public.admin_emails, public.athletes, public.athlete_guardians, public.content to authenticated;
grant insert, update, delete on public.athletes, public.athlete_guardians, public.content to authenticated;
grant execute on function public.my_rank() to authenticated;
grant execute on function public.review_member(uuid, public.member_status, public.member_role) to authenticated;
grant execute on function public.set_headshot(uuid, text) to authenticated;

revoke all on function public.review_member(uuid, public.member_status, public.member_role) from anon;
revoke all on function public.set_headshot(uuid, text) from anon;

-- 6. Private headshot storage -------------------------------------------------
-- Files live at headshots/<athlete id>/<file>. Nothing is public; the app asks for
-- short-lived signed links, which only approved accounts can get.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('headshots', 'headshots', false, 10485760, array['image/jpeg','image/png','image/webp','image/heic','image/heif'])
on conflict (id) do update set public = false;

drop policy if exists "approved view headshots" on storage.objects;
create policy "approved view headshots" on storage.objects for select
  using (bucket_id = 'headshots' and public.my_rank() >= 1);

drop policy if exists "guardian or board uploads headshots" on storage.objects;
create policy "guardian or board uploads headshots" on storage.objects for insert
  with check (bucket_id = 'headshots' and (public.my_rank() >= 3 or (public.my_rank() >= 1 and exists(
    select 1 from public.athlete_guardians g
    where g.user_id = auth.uid() and g.athlete_id::text = (storage.foldername(name))[1]))));

drop policy if exists "guardian or board replaces headshots" on storage.objects;
create policy "guardian or board replaces headshots" on storage.objects for update
  using (bucket_id = 'headshots' and (public.my_rank() >= 3 or (public.my_rank() >= 1 and exists(
    select 1 from public.athlete_guardians g
    where g.user_id = auth.uid() and g.athlete_id::text = (storage.foldername(name))[1]))));

drop policy if exists "board deletes headshots" on storage.objects;
create policy "board deletes headshots" on storage.objects for delete
  using (bucket_id = 'headshots' and public.my_rank() >= 3);
