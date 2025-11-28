-- Add structured column for reference photo URLs
ALTER TABLE custom_design_requests
  ADD COLUMN IF NOT EXISTS reference_photo_urls jsonb DEFAULT '[]'::jsonb;

COMMENT ON COLUMN custom_design_requests.reference_photo_urls IS 'Array of public image URLs stored in Supabase Storage for admin preview.';
