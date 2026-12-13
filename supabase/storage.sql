-- ════════════════════════════════════════════════════════════════════
--  PharmaLab — bucket privado de certificados de acreditación
--  Correr después de schema.sql.
-- ════════════════════════════════════════════════════════════════════

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'certificados',
  'certificados',
  false,
  10485760,                                     -- 10 MB
  array['application/pdf', 'image/jpeg', 'image/png']
)
on conflict (id) do nothing;

-- Convención de path: {profesional_id}/{uuid}.{ext}
-- La primera carpeta es el id del usuario, y de ahí salen las policies.

create policy "sube su propio certificado"
  on storage.objects for insert
  with check (
    bucket_id = 'certificados'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "lee su certificado o es direccion tecnica"
  on storage.objects for select
  using (
    bucket_id = 'certificados'
    and ((storage.foldername(name))[1] = auth.uid()::text or public.es_staff())
  );

create policy "reemplaza su certificado"
  on storage.objects for update
  using (
    bucket_id = 'certificados'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- Nadie borra documentación de acreditación desde la app: queda como respaldo.
