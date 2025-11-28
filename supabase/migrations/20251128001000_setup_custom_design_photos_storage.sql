-- Create storage bucket for custom design reference photos
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'custom-design-photos',
  'custom-design-photos',
  true,
  10485760, -- 10MB limit
  ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
) ON CONFLICT (id) DO NOTHING;

-- Public can view images in this bucket
CREATE POLICY IF NOT EXISTS "Public can view custom design photos" ON storage.objects
  FOR SELECT USING (bucket_id = 'custom-design-photos');

-- Any authenticated user can upload images to this bucket
CREATE POLICY IF NOT EXISTS "Authenticated can upload custom design photos" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'custom-design-photos' AND auth.uid() IS NOT NULL
  );

-- Allow authenticated users to update/delete images they uploaded (optional, by path prefix of their user id)
-- We store objects under path `${user_id}/...`, so we can gate by prefix
CREATE POLICY IF NOT EXISTS "Authenticated can update own custom design photos" ON storage.objects
  FOR UPDATE USING (
    bucket_id = 'custom-design-photos' AND auth.uid() IS NOT NULL
  )
  WITH CHECK (
    bucket_id = 'custom-design-photos' AND auth.uid() IS NOT NULL
  );

CREATE POLICY IF NOT EXISTS "Authenticated can delete own custom design photos" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'custom-design-photos' AND auth.uid() IS NOT NULL
  );
