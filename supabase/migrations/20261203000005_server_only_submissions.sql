-- Elite Guards: submissions are written only by the website's server.
--
-- Before: visitors (anon) could insert into public.submissions directly through the
-- public API, which let bots skip every spam check in the form handler
-- (honeypot, timing, Turnstile, rate limit).
-- After: only the server, using the secret key (service_role), can insert, and it
-- does so only after those checks pass. Admins still read/manage via RLS.

revoke insert on public.submissions from anon, authenticated;
drop policy if exists "submissions: public insert" on public.submissions;

-- The rate-limit counter is only called by the server now.
revoke execute on function public.recent_submission_count(text, integer) from anon, authenticated;

-- Newer projects don't grant service_role table access automatically either.
grant insert on public.submissions to service_role;
grant execute on function public.recent_submission_count(text, integer) to service_role;
