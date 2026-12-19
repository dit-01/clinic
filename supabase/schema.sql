create extension if not exists "pgcrypto";

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  service text not null,
  date date not null,
  time time not null,
  address text not null,
  comment text,
  status text not null default 'new' check (status in ('new', 'confirmed', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.schedule_blocks (
  id uuid primary key default gen_random_uuid(),
  date date not null,
  time time not null,
  reason text,
  created_at timestamptz not null default now(),
  unique (date, time)
);

create table if not exists public.site_settings (
  key text primary key,
  value text not null default '',
  updated_at timestamptz not null default now()
);

create unique index if not exists bookings_date_time_active
  on public.bookings (date, time)
  where status <> 'cancelled';

alter table public.bookings enable row level security;
alter table public.schedule_blocks enable row level security;
alter table public.site_settings enable row level security;

create policy "Public can insert bookings"
  on public.bookings for insert to anon
  with check (true);

create policy "Admins manage bookings"
  on public.bookings for all to authenticated
  using (true) with check (true);

create policy "Public read settings"
  on public.site_settings for select to anon, authenticated
  using (true);

create policy "Admins manage settings"
  on public.site_settings for all to authenticated
  using (true) with check (true);

create policy "Public read schedule"
  on public.schedule_blocks for select to anon, authenticated
  using (true);

create policy "Admins manage schedule"
  on public.schedule_blocks for all to authenticated
  using (true) with check (true);
