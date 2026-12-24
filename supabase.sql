-- El Timón v2: una copia versionada por usuario autenticado.
create table if not exists public.timon_workspaces (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{"proveedores":[],"pedidos":[]}'::jsonb,
  version bigint not null default 0 check (version >= 0),
  updated_at timestamptz not null default now(),
  constraint valid_timon_data check (
    jsonb_typeof(data) = 'object'
    and data ? 'proveedores' and jsonb_typeof(data->'proveedores') = 'array'
    and data ? 'pedidos' and jsonb_typeof(data->'pedidos') = 'array'
  )
);
alter table public.timon_workspaces enable row level security;
revoke all on public.timon_workspaces from anon, authenticated;
grant select, insert, update on public.timon_workspaces to authenticated;
drop policy if exists timon_read on public.timon_workspaces;
create policy timon_read on public.timon_workspaces for select to authenticated using ((select auth.uid()) = owner_id);
drop policy if exists timon_insert on public.timon_workspaces;
create policy timon_insert on public.timon_workspaces for insert to authenticated with check ((select auth.uid()) = owner_id and version = 0);
drop policy if exists timon_update on public.timon_workspaces;
create policy timon_update on public.timon_workspaces for update to authenticated using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
