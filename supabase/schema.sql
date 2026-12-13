-- ════════════════════════════════════════════════════════════════════
--  PharmaLab — esquema base
--  Portal profesional B2B con verificación de acreditación.
--  Ejecutar en el SQL editor de Supabase.
-- ════════════════════════════════════════════════════════════════════

create extension if not exists "pgcrypto";

-- ── Enums ───────────────────────────────────────────────────────────
create type perfil_profesional as enum (
  'dermatologo', 'medico', 'cosmiatra', 'farmacia', 'laboratorio'
);

create type estado_certificacion as enum (
  'pendiente', 'en_revision', 'verificado', 'rechazado', 'vencido'
);

create type estado_pedido as enum (
  'borrador', 'recibido', 'en_elaboracion', 'control_calidad', 'despachado', 'entregado', 'cancelado'
);

create type rol_usuario as enum ('profesional', 'direccion_tecnica', 'admin');

-- ── Cuentas profesionales ───────────────────────────────────────────
create table public.profesionales (
  id                uuid primary key references auth.users (id) on delete cascade,
  rol               rol_usuario not null default 'profesional',
  nombre            text not null,
  apellido          text not null,
  perfil            perfil_profesional not null,
  matricula         text not null,
  jurisdiccion      text not null,
  especialidad      text,
  institucion       text,
  cuit              text,
  telefono          text,
  email             text not null,
  estado_cert       estado_certificacion not null default 'pendiente',
  cert_vence        date,
  lista_precios     text not null default 'catalogo',
  descuento         int  not null default 0 check (descuento between 0 and 60),
  condicion_pago    text not null default 'contado',
  limite_cta_cte    numeric(12,2) not null default 0,
  creado            timestamptz not null default now(),
  actualizado       timestamptz not null default now()
);

create index on public.profesionales (estado_cert);
create index on public.profesionales (perfil);

-- ── Documentación de acreditación ───────────────────────────────────
-- El archivo vive en el bucket privado 'certificados'; acá guardamos
-- el path y el resultado de la verificación.
create table public.certificados (
  id                uuid primary key default gen_random_uuid(),
  profesional_id    uuid not null references public.profesionales (id) on delete cascade,
  tipo              text not null,              -- matrícula, título, habilitación ANMAT…
  storage_path      text not null,
  nombre_archivo    text not null,
  bytes             bigint not null,
  estado            estado_certificacion not null default 'en_revision',
  vence             date,
  revisado_por      uuid references public.profesionales (id),
  revisado_en       timestamptz,
  nota_interna      text,
  creado            timestamptz not null default now()
);

create index on public.certificados (profesional_id);
create index on public.certificados (estado);

-- Controles individuales de la verificación (registro oficial, vigencia…)
create table public.verificaciones (
  id                uuid primary key default gen_random_uuid(),
  certificado_id    uuid not null references public.certificados (id) on delete cascade,
  fuente            text not null,
  resultado         text not null,
  ok                boolean not null,
  creado            timestamptz not null default now()
);

-- ── Catálogo ────────────────────────────────────────────────────────
create table public.lineas (
  slug        text primary key,
  nombre      text not null,
  sumario     text not null,
  descripcion text not null,
  publico     text not null,
  orden       int  not null default 0
);

create table public.productos (
  sku           text primary key,
  slug          text not null unique,
  nombre        text not null,
  linea_slug    text not null references public.lineas (slug),
  presentacion  text not null,
  formato       text not null,
  activos       text[] not null default '{}',
  descripcion   text not null,
  uso           text not null,
  precio        numeric(12,2) not null,
  minimo        int not null default 1,
  stock         text not null default 'disponible',
  receta        boolean not null default false,
  destacado     boolean not null default false,
  activo        boolean not null default true
);

create index on public.productos (linea_slug);

-- ── Vademécum ───────────────────────────────────────────────────────
create table public.activos_vademecum (
  slug              text primary key,
  nombre            text not null,
  sinonimos         text[] not null default '{}',
  grupo             text not null,
  cas               text,
  concentracion     text not null,
  vehiculos         text[] not null default '{}',
  accion            text not null,
  indicaciones      text[] not null default '{}',
  tecnica           text not null,
  conservacion      text not null,
  incompatibilidades text not null,
  receta            boolean not null default false,
  destacado         boolean not null default false
);

create index on public.activos_vademecum (grupo);

-- ── Pedidos ─────────────────────────────────────────────────────────
create table public.pedidos (
  id              text primary key,
  profesional_id  uuid not null references public.profesionales (id),
  estado          estado_pedido not null default 'borrador',
  paciente        text,                         -- iniciales, no identificable
  entrega         text not null,
  observaciones   text,
  lote            text,
  subtotal        numeric(12,2) not null default 0,
  total           numeric(12,2) not null default 0,
  receta_path     text,                         -- prescripción adjunta
  creado          timestamptz not null default now(),
  actualizado     timestamptz not null default now()
);

create index on public.pedidos (profesional_id);
create index on public.pedidos (estado);

create table public.pedido_items (
  id          uuid primary key default gen_random_uuid(),
  pedido_id   text not null references public.pedidos (id) on delete cascade,
  sku         text not null references public.productos (sku),
  nombre      text not null,
  detalle     text,
  cantidad    int not null check (cantidad > 0),
  unitario    numeric(12,2) not null
);

create index on public.pedido_items (pedido_id);

-- Historial de estados, para la línea de tiempo del portal
create table public.pedido_eventos (
  id          uuid primary key default gen_random_uuid(),
  pedido_id   text not null references public.pedidos (id) on delete cascade,
  estado      estado_pedido not null,
  nota        text,
  por         uuid references public.profesionales (id),
  creado      timestamptz not null default now()
);

-- ════════════════════════════════════════════════════════════════════
--  Row Level Security
-- ════════════════════════════════════════════════════════════════════

alter table public.profesionales   enable row level security;
alter table public.certificados    enable row level security;
alter table public.verificaciones  enable row level security;
alter table public.pedidos         enable row level security;
alter table public.pedido_items    enable row level security;
alter table public.pedido_eventos  enable row level security;
alter table public.productos       enable row level security;
alter table public.lineas          enable row level security;
alter table public.activos_vademecum enable row level security;

-- Helpers
create or replace function public.es_staff()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profesionales
    where id = auth.uid() and rol in ('direccion_tecnica', 'admin')
  );
$$;

create or replace function public.esta_verificado()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profesionales
    where id = auth.uid() and estado_cert = 'verificado'
  );
$$;

-- Catálogo y vademécum: lectura pública (el sitio los indexa).
create policy "catalogo publico" on public.productos for select using (activo);
create policy "lineas publicas"  on public.lineas    for select using (true);
create policy "vademecum publico" on public.activos_vademecum for select using (true);

-- Perfil propio; la dirección técnica ve todos.
create policy "ve su perfil" on public.profesionales
  for select using (id = auth.uid() or public.es_staff());

create policy "edita su perfil" on public.profesionales
  for update using (id = auth.uid())
  with check (
    id = auth.uid()
    -- el profesional no puede auto-asignarse estado, rol, lista ni descuento
    and rol = (select rol from public.profesionales where id = auth.uid())
    and estado_cert = (select estado_cert from public.profesionales where id = auth.uid())
    and descuento = (select descuento from public.profesionales where id = auth.uid())
  );

create policy "staff administra perfiles" on public.profesionales
  for all using (public.es_staff()) with check (public.es_staff());

-- Certificados: carga el propio profesional, resuelve la dirección técnica.
create policy "ve sus certificados" on public.certificados
  for select using (profesional_id = auth.uid() or public.es_staff());

create policy "carga sus certificados" on public.certificados
  for insert with check (profesional_id = auth.uid());

create policy "staff resuelve certificados" on public.certificados
  for update using (public.es_staff()) with check (public.es_staff());

create policy "ve verificaciones" on public.verificaciones
  for select using (
    public.es_staff()
    or exists (
      select 1 from public.certificados c
      where c.id = certificado_id and c.profesional_id = auth.uid()
    )
  );

create policy "staff registra verificaciones" on public.verificaciones
  for insert with check (public.es_staff());

-- Pedidos: solo cuentas verificadas pueden crear.
create policy "ve sus pedidos" on public.pedidos
  for select using (profesional_id = auth.uid() or public.es_staff());

create policy "crea pedidos si esta verificado" on public.pedidos
  for insert with check (profesional_id = auth.uid() and public.esta_verificado());

create policy "edita su borrador" on public.pedidos
  for update using (profesional_id = auth.uid() and estado = 'borrador');

create policy "staff administra pedidos" on public.pedidos
  for all using (public.es_staff()) with check (public.es_staff());

create policy "ve items de sus pedidos" on public.pedido_items
  for select using (
    public.es_staff()
    or exists (select 1 from public.pedidos p where p.id = pedido_id and p.profesional_id = auth.uid())
  );

create policy "edita items de su borrador" on public.pedido_items
  for all using (
    exists (
      select 1 from public.pedidos p
      where p.id = pedido_id and p.profesional_id = auth.uid() and p.estado = 'borrador'
    )
  ) with check (
    exists (
      select 1 from public.pedidos p
      where p.id = pedido_id and p.profesional_id = auth.uid() and p.estado = 'borrador'
    )
  );

create policy "ve eventos de sus pedidos" on public.pedido_eventos
  for select using (
    public.es_staff()
    or exists (select 1 from public.pedidos p where p.id = pedido_id and p.profesional_id = auth.uid())
  );

create policy "staff registra eventos" on public.pedido_eventos
  for insert with check (public.es_staff());

-- El bucket privado de certificados y sus policies están en supabase/storage.sql

-- ── Alta automática del perfil al registrarse ───────────────────────
create or replace function public.alta_profesional()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profesionales (id, nombre, apellido, perfil, matricula, jurisdiccion, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'nombre', ''),
    coalesce(new.raw_user_meta_data ->> 'apellido', ''),
    coalesce((new.raw_user_meta_data ->> 'perfil')::perfil_profesional, 'medico'),
    coalesce(new.raw_user_meta_data ->> 'matricula', ''),
    coalesce(new.raw_user_meta_data ->> 'jurisdiccion', ''),
    new.email
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.alta_profesional();
