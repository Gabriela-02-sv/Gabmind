-- GABMIND · esquema de Supabase (todas las tablas con RLS por dueño)

create table if not exists public.infografias (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  titulo text not null,
  etiqueta text,
  tipo text not null default 'infografia' check (tipo in ('infografia','resumen','flashcards')),
  html text not null,
  creado_en timestamptz not null default now()
);
create index if not exists infografias_user_idx on public.infografias(user_id, creado_en desc);

create table if not exists public.archivos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  nombre text not null,
  etiqueta text,
  ruta text not null,
  tipo text,
  tamano bigint,
  creado_en timestamptz not null default now()
);
create index if not exists archivos_user_idx on public.archivos(user_id, creado_en desc);

create table if not exists public.datos (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  k text not null,
  v jsonb,
  actualizado_en timestamptz not null default now(),
  primary key (user_id, k)
);

alter table public.infografias enable row level security;
alter table public.archivos enable row level security;
alter table public.datos enable row level security;

do $$
declare t text;
begin
  foreach t in array array['infografias','archivos','datos'] loop
    execute format('drop policy if exists "dueno_select" on public.%I', t);
    execute format('drop policy if exists "dueno_insert" on public.%I', t);
    execute format('drop policy if exists "dueno_update" on public.%I', t);
    execute format('drop policy if exists "dueno_delete" on public.%I', t);
    execute format('create policy "dueno_select" on public.%I for select to authenticated using ((select auth.uid()) = user_id)', t);
    execute format('create policy "dueno_insert" on public.%I for insert to authenticated with check ((select auth.uid()) = user_id)', t);
    execute format('create policy "dueno_update" on public.%I for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id)', t);
    execute format('create policy "dueno_delete" on public.%I for delete to authenticated using ((select auth.uid()) = user_id)', t);
  end loop;
end $$;

revoke all on public.infografias, public.archivos, public.datos from anon;

-- Storage: bucket privado, 50 MB por archivo, cada usuaria solo en su carpeta (user_id/...)
insert into storage.buckets (id, name, public, file_size_limit)
values ('archivos', 'archivos', false, 52428800)
on conflict (id) do update set public = false, file_size_limit = 52428800;

drop policy if exists "archivos_dueno_select" on storage.objects;
drop policy if exists "archivos_dueno_insert" on storage.objects;
drop policy if exists "archivos_dueno_update" on storage.objects;
drop policy if exists "archivos_dueno_delete" on storage.objects;
create policy "archivos_dueno_select" on storage.objects for select to authenticated
  using (bucket_id = 'archivos' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "archivos_dueno_insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'archivos' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "archivos_dueno_update" on storage.objects for update to authenticated
  using (bucket_id = 'archivos' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "archivos_dueno_delete" on storage.objects for delete to authenticated
  using (bucket_id = 'archivos' and (storage.foldername(name))[1] = (select auth.uid())::text);

-- Función liviana para el "latido" semanal (evita la pausa por inactividad). No devuelve datos.
create or replace function public.latido() returns text language sql security invoker set search_path = '' as $$ select 'ok'::text $$;
revoke all on function public.latido() from public;
grant execute on function public.latido() to anon, authenticated;

-- ============================================================
-- Avisos al celular y la tablet (Web Push) · 2026-12-15
-- Cada dispositivo guarda su suscripción (solo la dueña la ve).
-- Cuando cambia la fila 'avisos' de public.datos, un trigger manda
-- los avisos nuevos a la Edge Function "push" (supabase/functions/push).
-- Las claves VAPID y el token viven en Vault (gm_vapid_pub, gm_vapid_priv,
-- gm_push_token); nunca en el repositorio. No se usa service_role.
-- ============================================================
create extension if not exists pg_net with schema extensions;
create table if not exists public.push_subs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  endpoint text not null unique,
  sub jsonb not null,
  dispositivo text,
  creado_en timestamptz not null default now()
);
alter table public.push_subs enable row level security;
create policy "push_subs ver propias" on public.push_subs for select to authenticated using (user_id = (select auth.uid()));
create policy "push_subs crear propias" on public.push_subs for insert to authenticated with check (user_id = (select auth.uid()));
create policy "push_subs editar propias" on public.push_subs for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "push_subs borrar propias" on public.push_subs for delete to authenticated using (user_id = (select auth.uid()));
-- función gm_priv.avisar_push() + trigger datos_avisos_push: ver migración "avisos_push" en el proyecto.

-- Avisos del juego de los perritos · 2026-12-19
-- Tabla public.perritos_subs (RLS: cada quien lo suyo), funciones gm_priv.perritos_enviar(), gm_priv.perritos_aviso() y
-- public.perritos_prueba(), y la tarea de pg_cron 'perritos-avisos' (cada 30 min): ver migración "perritos_avisos" en el proyecto.
-- Para apagarlos del todo: select cron.unschedule('perritos-avisos');
