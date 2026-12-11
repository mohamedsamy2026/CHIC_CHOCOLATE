-- Public product images; private conversation attachments.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('chic-media','chic-media',true,2097152,array['image/webp']),
       ('chic-chat','chic-chat',false,1048576,array['image/webp'])
on conflict (id) do update set public=excluded.public,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;
-- No browser write/read policies for private chat; writes are authorized by Next.js server.
