-- Add pricing settings table for wastage costs and discounts
CREATE TABLE IF NOT EXISTS public.pricing_settings (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    setting_name VARCHAR(50) NOT NULL UNIQUE,
    setting_value DECIMAL(10,4) NOT NULL,
    setting_type VARCHAR(20) NOT NULL CHECK (setting_type IN ('percentage', 'flat_rate')),
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Insert default settings
INSERT INTO public.pricing_settings (setting_name, setting_value, setting_type, description) VALUES
('wastage_cost_gold', 8.0, 'percentage', 'Gold wastage cost percentage per gram'),
('wastage_cost_silver', 6.0, 'percentage', 'Silver wastage cost percentage per gram'),
('regular_discount', 5.0, 'percentage', 'Regular customer discount percentage'),
('special_discount', 15.0, 'percentage', 'Special promotional discount percentage'),
('bulk_discount_threshold', 50000.0, 'flat_rate', 'Minimum order value for bulk discount'),
('bulk_discount_rate', 20.0, 'percentage', 'Bulk order discount percentage');

-- Enable RLS
ALTER TABLE public.pricing_settings ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Allow public read access to pricing settings" ON public.pricing_settings
    FOR SELECT USING (true);

CREATE POLICY "Allow authenticated users to read pricing settings" ON public.pricing_settings
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Only admins can modify pricing settings" ON public.pricing_settings
    FOR ALL TO authenticated USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE profiles.id = auth.uid() 
            AND profiles.is_admin = true
        )
    );

-- Create function to update timestamp
CREATE OR REPLACE FUNCTION update_pricing_settings_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger
CREATE TRIGGER update_pricing_settings_updated_at
    BEFORE UPDATE ON public.pricing_settings
    FOR EACH ROW
    EXECUTE PROCEDURE update_pricing_settings_updated_at();