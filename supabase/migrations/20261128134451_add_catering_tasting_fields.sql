alter table public.event_bookings
  add column if not exists has_tasting_requested boolean not null default false,
  add column if not exists tasting_notes text;
