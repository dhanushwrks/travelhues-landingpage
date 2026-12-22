-- Waitlist and contact messages from travelhues.in. The website may add a row
-- and nothing else: nobody can read, change or delete them with the public key.
create table if not exists public.site_signups (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'tester' check (kind in ('tester', 'contact')),
  name text not null default '' check (length(name) <= 80),
  email text not null check (length(email) <= 200 and email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'),
  message text not null default '' check (length(message) <= 2000),
  created_at timestamptz not null default now()
);
-- No unique email: refusing a repeat would tell a stranger who is on the list.

alter table public.site_signups enable row level security;
revoke all on table public.site_signups from anon, authenticated;
grant insert (kind, name, email, message) on table public.site_signups to anon;
drop policy if exists site_signups_add on public.site_signups;
create policy site_signups_add on public.site_signups for insert to anon with check (true);

notify pgrst, 'reload schema';
