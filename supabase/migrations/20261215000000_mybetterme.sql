begin;

create table public.perfiles (
    id uuid primary key references auth.users (id) on delete cascade,
    nombre text not null default '',
    apellido1 text not null default '',
    apellido2 text,
    correo text not null unique,
    foto_url text
);

create table public.categorias (
    id uuid primary key default gen_random_uuid(),
    nombre text not null unique,
    icono_url text
);

create table public.habitos (
    id uuid primary key default gen_random_uuid(),
    usuario_id uuid not null references public.perfiles (id) on delete cascade,
    nombre text not null,
    descripcion text,
    id_categoria uuid references public.categorias (id) on delete set null,
    frecuencia_tipo text not null check (frecuencia_tipo in ('diaria', 'semanal', 'por_hora')),
    hora time,
    dias_semana text[],
    intervalo integer check (intervalo > 0),
    creado_en timestamptz not null default now(),
    actualizado_en timestamptz not null default now()
);

create table public.registro_habito (
    id uuid primary key default gen_random_uuid(),
    habito_id uuid not null references public.habitos (id) on delete cascade,
    fecha date not null default (now() at time zone 'UTC')::date,
    registrado_en timestamptz not null default now(),
    cumplido boolean not null default true
);

create table public.recordatorio_enviado (
    habito_id uuid not null references public.habitos (id) on delete cascade,
    fecha date not null,
    primary key (habito_id, fecha)
);

create index habitos_usuario_idx on public.habitos (usuario_id);
create index registro_habito_ultima_fecha_idx on public.registro_habito (habito_id, registrado_en desc);

alter table public.perfiles enable row level security;
alter table public.categorias enable row level security;
alter table public.habitos enable row level security;
alter table public.registro_habito enable row level security;
alter table public.recordatorio_enviado enable row level security;

revoke all on public.perfiles, public.categorias, public.habitos,
    public.registro_habito, public.recordatorio_enviado from public, anon, authenticated;

grant usage on schema public to anon, authenticated;
grant select on public.categorias to anon, authenticated;
grant select on public.perfiles to authenticated;
grant update (nombre, apellido1, apellido2) on public.perfiles to authenticated;
grant select, insert, update, delete on public.habitos to authenticated;
grant select, insert on public.registro_habito, public.recordatorio_enviado to authenticated;

create policy perfiles_lectura_propia on public.perfiles
    for select to authenticated using ((select auth.uid()) = id);
create policy perfiles_actualizacion_propia on public.perfiles
    for update to authenticated using ((select auth.uid()) = id)
    with check ((select auth.uid()) = id);

create policy categorias_lectura on public.categorias
    for select to anon, authenticated using (true);

create policy habitos_propios on public.habitos
    for all to authenticated using ((select auth.uid()) = usuario_id)
    with check ((select auth.uid()) = usuario_id);

create policy registros_propios on public.registro_habito
    for all to authenticated using (exists (
        select 1 from public.habitos where id = habito_id and usuario_id = (select auth.uid())
    )) with check (exists (
        select 1 from public.habitos where id = habito_id and usuario_id = (select auth.uid())
    ));

create policy recordatorios_propios on public.recordatorio_enviado
    for all to authenticated using (exists (
        select 1 from public.habitos where id = habito_id and usuario_id = (select auth.uid())
    )) with check (exists (
        select 1 from public.habitos where id = habito_id and usuario_id = (select auth.uid())
    ));

create function public.crear_perfil()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    insert into public.perfiles (id, nombre, apellido1, apellido2, correo)
    values (
        new.id,
        coalesce(new.raw_user_meta_data ->> 'nombre', ''),
        coalesce(new.raw_user_meta_data ->> 'apellido1', ''),
        nullif(new.raw_user_meta_data ->> 'apellido2', ''),
        new.email
    );
    return new;
end;
$$;

revoke all on function public.crear_perfil() from public, anon, authenticated;
create trigger crear_perfil_al_registrarse
    after insert on auth.users for each row
    when (new.email is not null) execute function public.crear_perfil();

insert into public.categorias (nombre) values
    ('Salud'),
    ('Ejercicio'),
    ('Alimentación'),
    ('Estudio'),
    ('Bienestar'),
    ('Otros');

commit;
