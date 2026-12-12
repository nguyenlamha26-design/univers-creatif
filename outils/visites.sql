-- Compteur de visites de l'Univers créatif (à lancer une fois dans Supabase › SQL Editor).
-- Aucun cookie, aucune donnée personnelle : on garde seulement le nom du site et la date.
-- Le public peut ajouter une visite (nom du site seulement) et lire des totaux, rien d'autre.

create table if not exists public.visites (
  id bigint generated always as identity primary key,
  site text not null check (site ~ '^[a-z0-9-]{1,40}$'),
  jour date not null default (now() at time zone 'America/Toronto')::date,
  le timestamptz not null default now()
);
create index if not exists visites_site_jour on public.visites (site, jour);

alter table public.visites enable row level security;
revoke all on public.visites from anon, authenticated;
grant insert (site) on public.visites to anon, authenticated;
drop policy if exists "compter une visite" on public.visites;
create policy "compter une visite" on public.visites for insert to anon, authenticated with check (true);

-- Visites par site et par jour, sur les N derniers jours (heure du Québec)
create or replace function public.visites_par_jour(nb_jours int default 30)
returns table (site text, jour date, visites bigint)
language sql stable security definer set search_path = public as $$
  select v.site, v.jour, count(*)
  from public.visites v
  where v.jour > (now() at time zone 'America/Toronto')::date - least(greatest(nb_jours, 1), 400)
  group by v.site, v.jour
  order by v.jour, v.site;
$$;

-- Total par site depuis le début du comptage
create or replace function public.visites_totales()
returns table (site text, visites bigint, depuis date)
language sql stable security definer set search_path = public as $$
  select v.site, count(*), min(v.jour) from public.visites v group by v.site;
$$;

revoke all on function public.visites_par_jour(int), public.visites_totales() from public;
grant execute on function public.visites_par_jour(int), public.visites_totales() to anon, authenticated;
