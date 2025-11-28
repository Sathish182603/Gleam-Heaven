-- Allow admins to delete custom design requests
-- RLS must be enabled on table (already enabled in previous migration)

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'public' 
      AND tablename = 'custom_design_requests' 
      AND policyname = 'Admins can delete design requests'
  ) THEN
    CREATE POLICY "Admins can delete design requests" ON custom_design_requests
      FOR DELETE
      USING (
        EXISTS (
          SELECT 1 FROM user_roles 
          WHERE user_id = auth.uid() AND role = 'admin'
        )
      );
  END IF;
END $$;

-- Optional: allow users to delete their own requests (comment out if not desired)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'public' 
      AND tablename = 'custom_design_requests' 
      AND policyname = 'Users can delete their own design requests'
  ) THEN
    CREATE POLICY "Users can delete their own design requests" ON custom_design_requests
      FOR DELETE
      USING (auth.uid() = user_id);
  END IF;
END $$;
