-- Add reference_photo_urls column to store uploaded photo object paths
ALTER TABLE IF EXISTS custom_design_requests
  ADD COLUMN IF NOT EXISTS reference_photo_urls jsonb DEFAULT '[]'::jsonb;

COMMENT ON COLUMN custom_design_requests.reference_photo_urls IS 'Array of storage object paths (or URLs) for reference photos';
