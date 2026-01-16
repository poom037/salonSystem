-- ============================================
-- Salon Reservation System - Database Setup
-- Copy and paste this entire file into Supabase SQL Editor
-- NO DESTRUCTIVE OPERATIONS - Safe to run multiple times
-- ============================================

-- ============================================
-- RESERVATIONS TABLE
-- ============================================

create table if not exists public.reservations (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  service text not null,
  date date not null,
  time time not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table public.reservations enable row level security;

-- Policy: Anyone can view all reservations (for admin panel)
create policy "Anyone can view reservations"
  on public.reservations
  for select
  using (true);

-- Policy: Anyone can create reservations (no login required)
create policy "Anyone can insert reservations"
  on public.reservations
  for insert
  with check (true);

-- Policy: Anyone can update reservations (for admin to approve/reject)
create policy "Anyone can update reservations"
  on public.reservations
  for update
  using (true);

-- ============================================
-- UNIQUE INDEX (Prevent duplicate bookings)
-- ============================================

-- Create unique index to prevent double bookings on same date + time
create unique index if not exists reservations_unique_date_time
  on public.reservations (date, time);

-- ============================================
-- SETUP COMPLETE!
-- ============================================
-- 
-- The system now works without authentication.
-- Anyone can:
--   - Book appointments (provide name, email, phone)
--   - View all reservations in admin panel
--   - Approve/reject reservations
--
-- To test:
--   1. Go to /reservations to book an appointment
--   2. Go to /admin to see all reservations and manage them
--
-- Note: If you get "policy already exists" errors, that's fine - 
-- it means the policies are already set up correctly.
--
-- ============================================
