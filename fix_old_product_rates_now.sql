-- URGENT: Update all existing products with current metal rates
-- Run this SQL script to immediately fix all old products

-- First, let's see what rates are currently set
SELECT 
    setting_name,
    setting_value,
    description
FROM public.pricing_settings 
WHERE setting_name IN ('gold_rate_per_gram', 'silver_rate_per_gram');

-- Update all gold products with current gold rate
UPDATE public.products 
SET 
    price_per_gram = (
        SELECT setting_value 
        FROM public.pricing_settings 
        WHERE setting_name = 'gold_rate_per_gram'
    ),
    updated_at = NOW()
WHERE metal_type = 'gold';

-- Update all silver products with current silver rate  
UPDATE public.products 
SET 
    price_per_gram = (
        SELECT setting_value 
        FROM public.pricing_settings 
        WHERE setting_name = 'silver_rate_per_gram'  
    ),
    updated_at = NOW()
WHERE metal_type = 'silver';

-- Verify the updates
SELECT 
    category,
    metal_type,
    COUNT(*) as product_count,
    MIN(price_per_gram) as min_rate,
    MAX(price_per_gram) as max_rate,
    AVG(price_per_gram) as avg_rate
FROM public.products 
GROUP BY category, metal_type
ORDER BY category, metal_type;

-- Show a few sample products to verify
SELECT 
    name,
    category,
    metal_type,
    price_per_gram,
    weight_grams,
    (price_per_gram * weight_grams) as total_price,
    updated_at
FROM public.products 
ORDER BY updated_at DESC
LIMIT 10;