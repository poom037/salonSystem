# Serenity Salon Reservation App (Vite + React + Tailwind + Supabase)

A simple, modern salon reservation system built with **Vite + React + TypeScript**, **Tailwind CSS**, and **Supabase** (Database).

Features:
- **No login required** - anyone can book appointments instantly
- Customer information collection (name, email, phone)
- Reservation booking with service, date, and time selection
- Admin panel to view and approve/reject all reservations
- Reservation statuses: `pending`, `approved`, `rejected`
- Duplicate booking prevention (same date + time)

---

## 1. Getting started

### Install dependencies

```bash
npm install
```

### Run dev server

```bash
npm run dev
```

The app will start on `http://localhost:5173` (Vite default).

---

## 2. Supabase configuration

Create a new Supabase project, then copy your **Project URL** and **anon public key**.

Create a `.env` file in the project root:

```bash
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Restart `npm run dev` after adding the `.env` file.

---

## 3. Database schema (SQL)

**Important:** This app works **without authentication**. Run the SQL from `database-setup-no-auth.sql` in the **Supabase SQL Editor**.

Or copy the SQL below:

### `reservations` table (No authentication required)

```sql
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

alter table public.reservations enable row level security;

-- Allow anyone to view, create, and update reservations
create policy "Anyone can view reservations"
  on public.reservations
  for select
  using (true);

create policy "Anyone can insert reservations"
  on public.reservations
  for insert
  with check (true);

create policy "Anyone can update reservations"
  on public.reservations
  for update
  using (true);
```

### Prevent duplicate bookings (same date + time)

```sql
create unique index reservations_unique_date_time
  on public.reservations (date, time);
```

This, together with the client-side check, prevents double bookings on the same slot.

---

## 4. App structure

- `src/lib/supabaseClient.ts` – Supabase client using `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- `src/modules/reservations/ReservationPage.tsx` – Customer reservation booking form (no login required)
- `src/modules/reservations/AdminReservationsPage.tsx` – Admin panel to view and manage all reservations
- `src/components/Layout.tsx` – Shared header, navigation, and page shell

---

## 5. Usage notes

- **No Authentication Required**
  - Anyone can book appointments without creating an account
  - Customers provide their name, email, and phone when booking
  - All reservations are visible in the admin panel

- **Reservations**
  - Customers fill in their contact information (name, email, phone)
  - Select service, date, and time
  - Duplicate slot protection: a unique index on `(date, time)` prevents double bookings
  - Status flow: new reservations are `pending`, admins can approve or reject them

- **Admin Panel**
  - Accessible at `/admin` route (no login required)
  - View all reservations with customer contact information
  - Approve or reject reservations

---

## 6. Styling

Tailwind is configured in `tailwind.config.cjs` and `src/index.css` with a light **salon-inspired** palette:

- `salon.rose`, `salon.blush`, `salon.plum`, `salon.gold`
- Components use a soft glassmorphism card style and responsive layout.

You can freely adjust colors and layout to match your salon brand.

