-- =========================================================================
-- BIKE MY TRIP (Chennai) — Supabase Production Schema & RLS Policies
-- Keeps WhatsApp group invite URLs strictly hidden from public queries.
-- =========================================================================

-- 1. Public Rides Catalog (ZERO WhatsApp links here)
create table if not exists public.rides (
  id text primary key,
  code text not null,
  title text not null,
  subtitle text not null,
  date text not null,
  flag_off_time text not null,
  route text not null,
  meeting_point text not null,
  distance_km integer not null,
  duration_label text not null,
  difficulty text not null,
  terrain text not null,
  weather_badge text,
  weather_temp text,
  ride_type text not null check (ride_type in ('FREE', 'PAID')),
  price_inr integer not null default 0,
  fare_breakdown jsonb,
  total_slots integer not null,
  slots_remaining integer not null,
  status text not null check (status in ('OPEN', 'FILLING FAST', 'WAITLIST', 'CLOSED')),
  image text not null,
  highlights text[] default '{}',
  created_at timestamptz default now()
);

alter table public.rides enable row level security;

create policy "Allow public read access to rides catalog"
  on public.rides for select
  using (true);

-- 2. Private WhatsApp Invite Table (LOCKED — Edge Function / Service Role only)
create table if not exists public.ride_private_links (
  ride_id text primary key references public.rides(id) on delete cascade,
  whatsapp_invite_url text not null,
  updated_at timestamptz default now()
);

alter table public.ride_private_links enable row level security;
-- Intentionally NO public SELECT policy. Only the Edge Function
-- `verify-ride-registration` using the SERVICE_ROLE key may read this table.

-- 3. Verified Registrations
create table if not exists public.ride_registrations (
  id uuid primary key default gen_random_uuid(),
  pass_id text unique not null,
  ride_id text not null references public.rides(id),
  user_id uuid references auth.users(id),
  full_name text not null,
  phone text not null,
  bike_model text not null,
  engine_cc integer not null check (engine_cc >= 155 and engine_cc <= 650),
  bike_style text not null,
  blood_group text not null,
  emergency_contact_name text not null,
  emergency_contact_phone text not null,
  rules_accepted boolean not null default false,
  payment_method text,
  utr_number text,
  payment_reference text,
  payment_status text not null default 'FREE_CONFIRMED',
  created_at timestamptz default now()
);

alter table public.ride_registrations enable row level security;

create policy "Users can view their own registrations"
  on public.ride_registrations for select
  using (auth.uid() = user_id);

-- 4. Waitlist Table
create table if not exists public.ride_waitlist (
  id uuid primary key default gen_random_uuid(),
  ride_id text not null references public.rides(id),
  full_name text not null,
  phone text not null,
  bike_model text not null,
  engine_cc integer not null check (engine_cc >= 155 and engine_cc <= 650),
  created_at timestamptz default now()
);

alter table public.ride_waitlist enable row level security;

create policy "Allow public insert to waitlist"
  on public.ride_waitlist for insert
  with check (true);
