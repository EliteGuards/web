-- EliteGuard Security: LOCAL DEVELOPMENT seed data.
-- Runs on `supabase db reset` / first `supabase start`. Never run against production.
--
-- Image paths starting with "/" point at placeholder files in /public/seed.
-- Real uploads store a path inside the Supabase Storage bucket instead.

-- ---------------------------------------------------------------------------
-- Local dev admin: admin@example.com / password123   (LOCAL ONLY)
-- ---------------------------------------------------------------------------
do $$
declare
  v_user_id uuid := '00000000-0000-4000-8000-000000000001';
begin
  insert into auth.users (
    instance_id, id, aud, role, email, encrypted_password,
    email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
    created_at, updated_at, confirmation_token, email_change,
    email_change_token_new, recovery_token
  ) values (
    '00000000-0000-0000-0000-000000000000', v_user_id, 'authenticated', 'authenticated',
    'admin@example.com', crypt('password123', gen_salt('bf')),
    now(), '{"provider":"email","providers":["email"]}', '{}',
    now(), now(), '', '', '', ''
  ) on conflict (id) do nothing;

  insert into auth.identities (
    id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at
  ) values (
    gen_random_uuid(), v_user_id, v_user_id::text,
    jsonb_build_object('sub', v_user_id::text, 'email', 'admin@example.com', 'email_verified', true),
    'email', now(), now(), now()
  ) on conflict do nothing;

  insert into public.admins (user_id) values (v_user_id) on conflict do nothing;
end $$;

-- ---------------------------------------------------------------------------
-- Blog posts
-- ---------------------------------------------------------------------------
insert into public.posts (title, slug, excerpt, content_json, content_html, cover_image, cover_image_alt, status, published_at, seo_title, seo_description)
values
(
  'Five Signs Your Business Has Outgrown Its Current Security',
  'signs-your-business-has-outgrown-its-security',
  'Growth brings new risks. Here are five practical signs that the security arrangements you set up years ago may no longer be enough.',
  '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"Security plans tend to be written once and then forgotten. Meanwhile the business grows: more staff, more stock, more visitors and more sites. Here are five signs it is time for a review."}]},{"type":"heading","attrs":{"level":2},"content":[{"type":"text","text":"1. You no longer know who is in the building"}]},{"type":"paragraph","content":[{"type":"text","text":"If visitors, contractors and couriers come and go without being logged, you have lost one of the most basic controls."}]},{"type":"heading","attrs":{"level":2},"content":[{"type":"text","text":"2. Incidents are rising, even small ones"}]},{"type":"paragraph","content":[{"type":"text","text":"A steady rise in minor thefts or damage is often an early warning that someone is testing your defences."}]},{"type":"heading","attrs":{"level":2},"content":[{"type":"text","text":"3. Your cameras record but nobody watches"}]},{"type":"paragraph","content":[{"type":"text","text":"Recorded footage helps after the fact. Monitored cameras with a response plan help stop incidents as they happen."}]},{"type":"heading","attrs":{"level":2},"content":[{"type":"text","text":"4. You have added sites or longer hours"}]},{"type":"paragraph","content":[{"type":"text","text":"New locations and extended opening times create gaps that an old plan never considered."}]},{"type":"heading","attrs":{"level":2},"content":[{"type":"text","text":"5. Staff have raised concerns"}]},{"type":"paragraph","content":[{"type":"text","text":"Your team sees problems first. If they feel unsafe arriving early or leaving late, take it seriously."}]}]}',
  '<p>Security plans tend to be written once and then forgotten. Meanwhile the business grows: more staff, more stock, more visitors and more sites. Here are five signs it is time for a review.</p><h2>1. You no longer know who is in the building</h2><p>If visitors, contractors and couriers come and go without being logged, you have lost one of the most basic controls.</p><h2>2. Incidents are rising, even small ones</h2><p>A steady rise in minor thefts or damage is often an early warning that someone is testing your defences.</p><h2>3. Your cameras record but nobody watches</h2><p>Recorded footage helps after the fact. Monitored cameras with a response plan help stop incidents as they happen.</p><h2>4. You have added sites or longer hours</h2><p>New locations and extended opening times create gaps that an old plan never considered.</p><h2>5. Staff have raised concerns</h2><p>Your team sees problems first. If they feel unsafe arriving early or leaving late, take it seriously.</p>',
  '/seed/blog-1.svg', 'Security officer checking a visitor badge at an office reception',
  'published', now() - interval '3 days',
  'Five Signs Your Business Has Outgrown Its Security',
  'Five practical signs that your existing security arrangements may no longer match the size and risks of your business.'
),
(
  'Planning Security for a Large Event: A Checklist for Organisers',
  'event-security-checklist-for-organisers',
  'From the first site visit to the final debrief, a step-by-step checklist to help organisers plan security that keeps guests safe and happy.',
  '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"The best event security is planned weeks before the doors open. Use this checklist as a starting point."}]},{"type":"heading","attrs":{"level":2},"content":[{"type":"text","text":"Before the event"}]},{"type":"bulletList","content":[{"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Walk the venue with your security provider"}]}]},{"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Agree entry points, exits and emergency routes"}]}]},{"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Estimate crowd size and peak arrival times"}]}]}]},{"type":"heading","attrs":{"level":2},"content":[{"type":"text","text":"On the day"}]},{"type":"bulletList","content":[{"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Brief every officer and steward together"}]}]},{"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Keep one radio channel for security and one for operations"}]}]}]},{"type":"heading","attrs":{"level":2},"content":[{"type":"text","text":"Afterwards"}]},{"type":"paragraph","content":[{"type":"text","text":"Hold a short debrief and record what to change next time."}]}]}',
  '<p>The best event security is planned weeks before the doors open. Use this checklist as a starting point.</p><h2>Before the event</h2><ul><li><p>Walk the venue with your security provider</p></li><li><p>Agree entry points, exits and emergency routes</p></li><li><p>Estimate crowd size and peak arrival times</p></li></ul><h2>On the day</h2><ul><li><p>Brief every officer and steward together</p></li><li><p>Keep one radio channel for security and one for operations</p></li></ul><h2>Afterwards</h2><p>Hold a short debrief and record what to change next time.</p>',
  '/seed/blog-2.svg', 'Security team positioned at the entrance of an outdoor event',
  'published', now() - interval '10 days',
  null, null
),
(
  'Monitored CCTV vs. Recorded CCTV: What Is the Difference?',
  'monitored-vs-recorded-cctv',
  'Both use cameras, but only one can stop an incident while it is happening. We explain the difference and how to choose.',
  '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"Many businesses have cameras, but far fewer have someone watching them. That is the key difference between recorded and monitored CCTV."}]},{"type":"heading","attrs":{"level":2},"content":[{"type":"text","text":"Recorded CCTV"}]},{"type":"paragraph","content":[{"type":"text","text":"Footage is stored and reviewed after something happens. It is useful for evidence but does not prevent loss."}]},{"type":"heading","attrs":{"level":2},"content":[{"type":"text","text":"Monitored CCTV"}]},{"type":"paragraph","content":[{"type":"text","text":"Trained operators watch live feeds or respond to alerts, and can warn intruders, dispatch a patrol or call the police straight away."}]},{"type":"heading","attrs":{"level":2},"content":[{"type":"text","text":"Which do you need?"}]},{"type":"paragraph","content":[{"type":"text","text":"If your site is unattended at night or holds valuable stock, monitoring usually pays for itself quickly."}]}]}',
  '<p>Many businesses have cameras, but far fewer have someone watching them. That is the key difference between recorded and monitored CCTV.</p><h2>Recorded CCTV</h2><p>Footage is stored and reviewed after something happens. It is useful for evidence but does not prevent loss.</p><h2>Monitored CCTV</h2><p>Trained operators watch live feeds or respond to alerts, and can warn intruders, dispatch a patrol or call the police straight away.</p><h2>Which do you need?</h2><p>If your site is unattended at night or holds valuable stock, monitoring usually pays for itself quickly.</p>',
  '/seed/blog-3.svg', 'Operator watching several CCTV screens in a monitoring room',
  'published', now() - interval '21 days',
  null, null
),
(
  'Draft: How We Train Our Officers',
  'how-we-train-our-officers',
  'A look inside our training programme. (Draft, not visible on the public site.)',
  '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"This post is a draft and should only appear in the admin panel."}]}]}',
  '<p>This post is a draft and should only appear in the admin panel.</p>',
  null, null,
  'draft', null,
  null, null
)
on conflict (slug) do nothing;

-- ---------------------------------------------------------------------------
-- Gallery
-- ---------------------------------------------------------------------------
insert into public.gallery_items (image_path, alt, caption, category, width, height, sort_order) values
  ('/seed/gallery-1.svg', 'Officer on duty at a corporate reception desk', 'Front-of-house security', 'corporate', 1200, 900, 1),
  ('/seed/gallery-2.svg', 'Patrol vehicle parked outside a residential estate gate', 'Mobile patrol, night shift', 'patrol', 1200, 900, 2),
  ('/seed/gallery-3.svg', 'Security team briefing before an event', 'Pre-event briefing', 'events', 1200, 900, 3),
  ('/seed/gallery-4.svg', 'CCTV camera mounted on a building corner', 'CCTV installation', 'cctv', 1200, 900, 4),
  ('/seed/gallery-5.svg', 'K9 handler walking with a patrol dog', 'K9 patrol unit', 'k9', 1200, 900, 5),
  ('/seed/gallery-6.svg', 'Officers in uniform standing in formation during training', 'Officer training day', 'training', 1200, 900, 6),
  ('/seed/gallery-7.svg', 'Close protection officer opening a car door', 'Executive protection', 'corporate', 1200, 900, 7),
  ('/seed/gallery-8.svg', 'Event entry point with bag checks in progress', 'Entry screening', 'events', 1200, 900, 8),
  ('/seed/gallery-9.svg', 'Control room operator using radio', 'Control room', 'cctv', 1200, 900, 9);

-- ---------------------------------------------------------------------------
-- Sample submissions
-- ---------------------------------------------------------------------------
insert into public.submissions (type, name, email, phone, company, service, location, guards_count, start_date, duration, message, status) values
  ('service_request', 'Jane Sample', 'jane@example.com', '+1 555 010 0101', 'Sample Holdings', 'manned-guarding', '45 Example Road, Your City', 4, current_date + 14, '12 months', 'We need day and night cover for our new office building.', 'new'),
  ('service_request', 'Sam Tester', 'sam@example.com', '+1 555 010 0102', null, 'event-security', 'City Arena', 20, current_date + 30, '1 day', 'Concert with roughly 3,000 guests.', 'read'),
  ('contact', 'Alex Example', 'alex@example.com', null, null, null, null, null, null, null, 'Do you cover estates outside the city?', 'handled');
