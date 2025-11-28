-- Update existing products with current metal rates from pricing_settings
-- This script updates all existing products to use the current gold and silver rates

-- Update all gold products with current gold rate
UPDATE public.products 
SET price_per_gram = (
    SELECT setting_value 
    FROM public.pricing_settings 
    WHERE setting_name = 'gold_rate_per_gram'
)
WHERE metal_type = 'gold';

-- Update all silver products with current silver rate  
UPDATE public.products 
SET price_per_gram = (
    SELECT setting_value 
    FROM public.pricing_settings 
    WHERE setting_name = 'silver_rate_per_gram'  
)
WHERE metal_type = 'silver';

-- Verification query to check the updates
SELECT 
    category,
    metal_type,
    COUNT(*) as product_count,
    price_per_gram as current_rate_per_gram
FROM public.products 
GROUP BY category, metal_type, price_per_gram
ORDER BY category, metal_type;