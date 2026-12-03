-- EliteGuard Security: core schema

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- updated_at helper
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- admins
-- ---------------------------------------------------------------------------
create table public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

comment on table public.admins is 'Users allowed into /admin. Insert rows manually (see README).';

-- ---------------------------------------------------------------------------
-- posts
-- ---------------------------------------------------------------------------
create table public.posts (
  id              uuid primary key default gen_random_uuid(),
  title           text not null check (char_length(title) between 1 and 200),
  slug            text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  excerpt         text check (char_length(excerpt) <= 500),
  content_json    jsonb,
  content_html    text,
  cover_image     text,
  cover_image_alt text,
  status          text not null default 'draft' check (status in ('draft', 'published')),
  published_at    timestamptz,
  seo_title       text check (char_length(seo_title) <= 70),
  seo_description text check (char_length(seo_description) <= 170),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  constraint published_has_date check (status = 'draft' or published_at is not null)
);

create index posts_status_published_at_idx on public.posts (status, published_at desc);

create trigger posts_set_updated_at
before update on public.posts
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- gallery_items
-- ---------------------------------------------------------------------------
create table public.gallery_items (
  id          uuid primary key default gen_random_uuid(),
  image_path  text not null,
  alt         text not null check (char_length(trim(alt)) > 0),
  caption     text,
  category    text not null default 'general',
  width       integer,
  height      integer,
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now()
);

create index gallery_items_sort_idx on public.gallery_items (sort_order, created_at desc);
create index gallery_items_category_idx on public.gallery_items (category);

-- ---------------------------------------------------------------------------
-- submissions (service requests + contact messages)
-- ---------------------------------------------------------------------------
create table public.submissions (
  id           uuid primary key default gen_random_uuid(),
  type         text not null check (type in ('service_request', 'contact')),
  name         text not null check (char_length(name) between 1 and 120),
  email        text not null check (char_length(email) <= 254),
  phone        text check (char_length(phone) <= 40),
  company      text check (char_length(company) <= 160),
  subject      text check (char_length(subject) <= 200),
  service      text check (char_length(service) <= 80),
  location     text check (char_length(location) <= 300),
  guards_count integer check (guards_count between 1 and 1000),
  start_date   date,
  duration     text check (char_length(duration) <= 80),
  message      text check (char_length(message) <= 5000),
  status       text not null default 'new' check (status in ('new', 'read', 'handled')),
  ip_hash      text,
  created_at   timestamptz not null default now()
);

create index submissions_created_at_idx on public.submissions (created_at desc);
create index submissions_status_idx on public.submissions (status);
create index submissions_type_idx on public.submissions (type);
create index submissions_ip_hash_idx on public.submissions (ip_hash, created_at desc);
