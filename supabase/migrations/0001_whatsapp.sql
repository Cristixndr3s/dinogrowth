-- Asistente de WhatsApp de Dinogrowth.
-- Todas las tablas con RLS y sin políticas: solo el servidor (clave secreta / service_role) las lee y escribe.

create table if not exists public.chats (
  telefono       text primary key,
  nombre         text,
  atiende        text not null default 'bot' check (atiende in ('bot', 'humano')),
  pausado_hasta  timestamptz,
  creado         timestamptz not null default now(),
  actualizado    timestamptz not null default now()
);

create table if not exists public.mensajes (
  id        bigint generated always as identity primary key,
  telefono  text not null references public.chats (telefono) on delete cascade,
  rol       text not null check (rol in ('cliente', 'bot', 'humano')),
  texto     text not null,
  wa_id     text unique,               -- id de Meta: evita procesar dos veces el mismo mensaje
  creado    timestamptz not null default now()
);
create index if not exists mensajes_chat_idx on public.mensajes (telefono, creado desc);

create table if not exists public.leads (
  id         bigint generated always as identity primary key,
  telefono   text not null references public.chats (telefono) on delete cascade,
  nombre     text,
  negocio    text,
  necesidad  text,
  ciudad     text,
  urgencia   text,
  resumen    text,
  estado     text not null default 'nuevo' check (estado in ('nuevo', 'contactado', 'propuesta', 'ganado', 'perdido')),
  creado     timestamptz not null default now()
);
create index if not exists leads_estado_idx on public.leads (estado, creado desc);

-- Lo que el dueño puede cambiar desde el panel sin publicar código.
create table if not exists public.ajustes_bot (
  clave        text primary key,
  valor        text not null default '',
  descripcion  text,
  actualizado  timestamptz not null default now()
);

insert into public.ajustes_bot (clave, valor, descripcion) values
  ('horario', '', 'Horario de atención humana. Ej: lunes a viernes de 8 a.m. a 6 p.m.'),
  ('promociones', '', 'Promociones o novedades vigentes que el asistente puede mencionar (sin precios).'),
  ('reglas_extra', '', 'Indicaciones adicionales para el asistente, en español normal.'),
  ('activo', 'si', 'Escribe "no" para apagar el asistente: nadie recibe respuestas automáticas.')
on conflict (clave) do nothing;

alter table public.chats       enable row level security;
alter table public.mensajes    enable row level security;
alter table public.leads       enable row level security;
alter table public.ajustes_bot enable row level security;

revoke all on public.chats, public.mensajes, public.leads, public.ajustes_bot from anon, authenticated;
grant select, insert, update, delete on public.chats, public.mensajes, public.leads, public.ajustes_bot to service_role;
