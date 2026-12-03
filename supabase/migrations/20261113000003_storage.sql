-- EliteGuard Security: storage buckets + policies
-- Both buckets are public-read (files are served by URL); only admins can write.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('blog-images', 'blog-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif']),
  ('gallery',     'gallery',     true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do nothing;

create policy "storage: public read site buckets"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id in ('blog-images', 'gallery'));

create policy "storage: admins upload"
  on storage.objects for insert
  to authenticated
  with check (bucket_id in ('blog-images', 'gallery') and (select public.is_admin()));

create policy "storage: admins update"
  on storage.objects for update
  to authenticated
  using (bucket_id in ('blog-images', 'gallery') and (select public.is_admin()))
  with check (bucket_id in ('blog-images', 'gallery') and (select public.is_admin()));

create policy "storage: admins delete"
  on storage.objects for delete
  to authenticated
  using (bucket_id in ('blog-images', 'gallery') and (select public.is_admin()));
