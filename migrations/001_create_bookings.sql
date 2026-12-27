create table regions (
  id text primary key,
  name_en text not null,
  name_ar text not null
);

create table tours (
  id text primary key,
  region_id text not null references regions(id),
  title_en text not null,
  title_ar text not null,
  price_baisa integer not null check (price_baisa >= 0),
  daily_capacity integer not null default 12 check (daily_capacity > 0),
  active boolean not null default true
);

create table visitor_sessions (
  token_hash text primary key,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null
);

create table bookings (
  id uuid primary key,
  reference text not null unique,
  owner_hash text not null references visitor_sessions(token_hash),
  request_id uuid not null,
  tour_id text not null references tours(id),
  customer_name text not null check (char_length(customer_name) between 2 and 100),
  customer_email text not null check (char_length(customer_email) <= 150),
  travel_date date not null,
  guests integer not null check (guests between 1 and 12),
  notes text not null default '' check (char_length(notes) <= 500),
  unit_price_baisa integer not null check (unit_price_baisa >= 0),
  total_price_baisa integer not null check (total_price_baisa = unit_price_baisa * guests),
  status text not null default 'saved' check (status in ('saved', 'cancelled')),
  is_demo boolean not null default true,
  version integer not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  cancelled_at timestamptz,
  unique (owner_hash, request_id)
);

create table booking_events (
  id bigint generated always as identity primary key,
  booking_id uuid not null references bookings(id) on delete cascade,
  event_type text not null check (event_type in ('created', 'updated', 'cancelled')),
  created_at timestamptz not null default now()
);

create index bookings_owner_created_idx on bookings(owner_hash, created_at desc);
create index bookings_tour_date_idx on bookings(tour_id, travel_date, status);
create index booking_events_booking_idx on booking_events(booking_id, created_at);

insert into regions (id, name_en, name_ar) values
('wahiba', 'Wahiba Sands', 'رمال وهيبة'),
('damaniyat', 'Damaniyat Islands', 'جزر الديمانيات'),
('salalah', 'Salalah', 'صلالة'),
('combo', 'All three regions', 'المناطق الثلاث');

insert into tours (id, region_id, title_en, title_ar, price_baisa) values
('desert-overnight', 'wahiba', 'A Night Under Desert Stars', 'ليلة تحت نجوم الصحراء', 65000),
('island-snorkel', 'damaniyat', 'Into the Turquoise Blue', 'في أعماق المياه الفيروزية', 45000),
('wadi-darbat', 'salalah', 'The Green Heart of Salalah', 'قلب صلالة الأخضر', 38000),
('dune-adventure', 'wahiba', 'Dune Bashing & Sandboarding', 'قيادة الكثبان والتزلج على الرمال', 32000),
('island-cruise', 'damaniyat', 'Island Escape by Boat', 'رحلة بحرية إلى الجزر', 55000),
('frankincense', 'salalah', 'Salalah’s Frankincense Trail', 'درب اللبان في صلالة', 28000),
('sunrise-walk', 'wahiba', 'Sunrise Among the Dunes', 'شروق الشمس بين الكثبان', 22000),
('island-kayak', 'damaniyat', 'Paddle the Island Coves', 'التجديف بين خلجان الجزر', 48000),
('salalah-coast', 'salalah', 'Mountains to the Arabian Sea', 'من الجبال إلى بحر العرب', 42000),
('grand-oman', 'combo', 'The Grand Oman Journey', 'رحلة عُمان الكبرى', 320000);
