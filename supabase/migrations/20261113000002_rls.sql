-- EliteGuard Security: row level security

-- ---------------------------------------------------------------------------
-- is_admin(): true when the current auth user has a row in public.admins.
-- security definer so it can read admins regardless of the caller's RLS.
-- ---------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admins where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

alter table public.admins        enable row level security;
alter table public.posts         enable row level security;
alter table public.gallery_items enable row level security;
alter table public.submissions   enable row level security;

-- ---------------------------------------------------------------------------
-- admins: a user may see their own row (used for the admin check).
-- No insert/update/delete policies: rows are managed with the service role
-- or SQL editor only.
-- ---------------------------------------------------------------------------
create policy "admins: read own row"
  on public.admins for select
  to authenticated
  using (user_id = (select auth.uid()));

-- ---------------------------------------------------------------------------
-- posts
-- ---------------------------------------------------------------------------
create policy "posts: public reads published"
  on public.posts for select
  to anon, authenticated
  using (status = 'published' and published_at <= now());

create policy "posts: admins read all"
  on public.posts for select
  to authenticated
  using ((select public.is_admin()));

create policy "posts: admins insert"
  on public.posts for insert
  to authenticated
  with check ((select public.is_admin()));

create policy "posts: admins update"
  on public.posts for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

create policy "posts: admins delete"
  on public.posts for delete
  to authenticated
  using ((select public.is_admin()));

-- ---------------------------------------------------------------------------
-- gallery_items
-- ---------------------------------------------------------------------------
create policy "gallery: public read"
  on public.gallery_items for select
  to anon, authenticated
  using (true);

create policy "gallery: admins insert"
  on public.gallery_items for insert
  to authenticated
  with check ((select public.is_admin()));

create policy "gallery: admins update"
  on public.gallery_items for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

create policy "gallery: admins delete"
  on public.gallery_items for delete
  to authenticated
  using ((select public.is_admin()));

-- ---------------------------------------------------------------------------
-- submissions: anyone may insert a new submission; only admins can read/manage.
-- ---------------------------------------------------------------------------
create policy "submissions: public insert"
  on public.submissions for insert
  to anon, authenticated
  with check (status = 'new');

create policy "submissions: admins read"
  on public.submissions for select
  to authenticated
  using ((select public.is_admin()));

create policy "submissions: admins update"
  on public.submissions for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

create policy "submissions: admins delete"
  on public.submissions for delete
  to authenticated
  using ((select public.is_admin()));

-- ---------------------------------------------------------------------------
-- Rate limiting helper: count recent submissions for an ip hash.
-- security definer because anon cannot select from submissions.
-- Only returns a count, never row data.
-- ---------------------------------------------------------------------------
create or replace function public.recent_submission_count(p_ip_hash text, p_window_minutes integer default 10)
returns integer
language sql
stable
security definer
set search_path = ''
as $$
  select count(*)::integer
  from public.submissions
  where ip_hash = p_ip_hash
    and created_at > now() - make_interval(mins => least(greatest(p_window_minutes, 1), 1440));
$$;

revoke all on function public.recent_submission_count(text, integer) from public;
grant execute on function public.recent_submission_count(text, integer) to anon, authenticated;
