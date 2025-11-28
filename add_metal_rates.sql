-- Manual insertion of gold and silver rates
-- Run this in your Supabase dashboard SQL editor

INSERT INTO public.pricing_settings (setting_name, setting_value, setting_type, description) VALUES
('gold_rate_per_gram', 5500.0, 'flat_rate', 'Current gold rate per gram in rupees'),
('silver_rate_per_gram', 80.0, 'flat_rate', 'Current silver rate per gram in rupees')
ON CONFLICT (setting_name) DO UPDATE SET
setting_value = EXCLUDED.setting_value,
updated_at = timezone('utc'::text, now());