-- Run once in the Supabase SQL Editor. Repeat safely. No demo credentials.
create table if not exists public.chic_store (
 id smallint primary key check(id=1),
 version bigint not null default 1 check(version>0),
 data jsonb not null check(jsonb_typeof(data)='object'),
 updated_at timestamptz not null default now()
);
alter table public.chic_store enable row level security;
revoke all on public.chic_store from anon, authenticated;
grant select, insert, update, delete on public.chic_store to service_role;
-- Single-row versioned catalog: primary-key index is sufficient for this access pattern.
create or replace function public.chic_touch() returns trigger language plpgsql set search_path = '' as $$ begin new.updated_at=now(); return new; end $$;
drop trigger if exists chic_touch on public.chic_store;
create trigger chic_touch before update on public.chic_store for each row execute function public.chic_touch();
revoke all on function public.chic_touch() from public;
-- Fixed-window abuse limits, no raw IPs or customer details stored here.
create table if not exists public.chic_rate_limit(key text primary key, window_start bigint not null, hits int not null, updated_at timestamptz not null default now());
alter table public.chic_rate_limit add column if not exists updated_at timestamptz not null default now();
alter table public.chic_rate_limit enable row level security;
revoke all on public.chic_rate_limit from anon,authenticated;
grant all on public.chic_rate_limit to service_role;
create or replace function public.chic_rate_hit(p_key text,p_window bigint,p_limit int) returns boolean
language plpgsql security definer set search_path='' as $$
declare v_hits int;
begin
 insert into public.chic_rate_limit as r(key,window_start,hits) values(p_key,p_window,1)
 on conflict(key) do update set window_start=excluded.window_start,hits=case when r.window_start=excluded.window_start then r.hits+1 else 1 end,updated_at=now() returning hits into v_hits;
 return v_hits<=p_limit;
end $$;
revoke all on function public.chic_rate_hit(text,bigint,int) from public,anon,authenticated;
grant execute on function public.chic_rate_hit(text,bigint,int) to service_role;
create or replace function public.chic_rate_cleanup() returns void language sql security definer set search_path='' as $$
 delete from public.chic_rate_limit where updated_at < now()-interval '2 days';
$$;
revoke all on function public.chic_rate_cleanup() from public,anon,authenticated;
grant execute on function public.chic_rate_cleanup() to service_role;
