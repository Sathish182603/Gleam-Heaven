-- Check current products and their rates
SELECT 
    name,
    category,
    metal_type,
    price_per_gram,
    weight_grams,
    (price_per_gram * weight_grams) as total_price
FROM public.products 
ORDER BY category, metal_type, name;

-- Check current pricing settings
SELECT 
    setting_name,
    setting_value,
    description
FROM public.pricing_settings 
WHERE setting_name IN ('gold_rate_per_gram', 'silver_rate_per_gram');