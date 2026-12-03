-- Elite Guards: cap image uploads at 2 MB per file (was 5 MB).
-- The admin panel compresses every image to about 1 MB before upload (src/lib/upload.ts),
-- so this is a backstop for anything that skips the compression.
update storage.buckets
set file_size_limit = 2097152
where id in ('blog-images', 'gallery');
