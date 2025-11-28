-- Add regular and special discount rates to pricing_settings
INSERT INTO public.pricing_settings (setting_name, setting_value, setting_type, description) VALUES
('regular_discount_rate', 10.0, 'percentage', 'Regular discount percentage applied to all products'),
('special_discount_rate', 5.0, 'percentage', 'Special discount percentage for promotional offers')
ON CONFLICT (setting_name) DO UPDATE SET
setting_value = EXCLUDED.setting_value,
updated_at = timezone('utc'::text, now());