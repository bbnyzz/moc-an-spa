create table if not exists public.spa_state (id integer primary key check (id=1), revision bigint not null default 0, payload jsonb not null);
alter table public.spa_state enable row level security;
revoke all on public.spa_state from anon, authenticated;
grant select, insert, update on public.spa_state to service_role;
