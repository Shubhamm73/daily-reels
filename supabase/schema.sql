-- Sutras accounts: one row of synced reading data per signed-in person.
-- Run once in the Supabase SQL editor (docs/ACCOUNTS.md, step 4). Safe to run again.
create table if not exists public.sutras_state (
  user_id    uuid primary key default auth.uid() references auth.users on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint sutras_state_size check (pg_column_size(data) < 2000000)
);

alter table public.sutras_state enable row level security;

drop policy if exists "own row: read"   on public.sutras_state;
drop policy if exists "own row: add"    on public.sutras_state;
drop policy if exists "own row: change" on public.sutras_state;
drop policy if exists "own row: delete" on public.sutras_state;

create policy "own row: read"   on public.sutras_state for select to authenticated using ((select auth.uid()) = user_id);
create policy "own row: add"    on public.sutras_state for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "own row: change" on public.sutras_state for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own row: delete" on public.sutras_state for delete to authenticated using ((select auth.uid()) = user_id);

revoke all on public.sutras_state from anon;
grant select, insert, update, delete on public.sutras_state to authenticated;
