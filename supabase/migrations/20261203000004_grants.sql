-- Elite Guards: table privileges
--
-- Newer Supabase projects no longer grant anon/authenticated access to new
-- tables automatically. RLS policies (20261113000002_rls.sql) decide WHICH rows
-- each role may touch; these grants only allow the operations those policies
-- cover. Anything without a policy is still blocked by RLS.

-- Visitors (anon): read published posts and the gallery.
-- (Submissions are inserted by the server only; see 20261203000005.)
grant select on public.posts         to anon;
grant select on public.gallery_items to anon;

-- Signed-in users (authenticated): the same, plus admin management.
-- Non-admins are still blocked by the is_admin() checks in the policies.
grant select                         on public.admins        to authenticated;
grant select, insert, update, delete on public.posts         to authenticated;
grant select, insert, update, delete on public.gallery_items to authenticated;
grant select, insert, update, delete on public.submissions   to authenticated;
