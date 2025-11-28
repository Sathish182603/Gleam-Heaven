import { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useTheme } from '@/hooks/useTheme';
import { useCart } from '@/hooks/useCart';
import Navigation from '@/components/Navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Star } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  metal_type: 'gold' | 'silver';
  price_per_gram: number;
  weight_grams: number;
  image_url?: string;
  is_featured: boolean;
}

interface Review {
  rating: number;
  comment: string;
}

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [pricingSettings, setPricingSettings] = useState<any[]>([]);

  useEffect(() => {
    const run = async () => {
      if (!id) return;
      setLoading(true);
      const { data: p } = await supabase.from('products').select('*').eq('id', id).maybeSingle();
      setProduct(p as Product | null);

      const { data: settings } = await supabase.from('pricing_settings').select('*');
      setPricingSettings(settings || []);

      const { data: r } = await supabase
        .from('reviews')
        .select('rating, comment')
        .eq('product_id', id)
        .order('created_at', { ascending: false })
        .limit(6);
      setReviews(r || []);
      setLoading(false);
    };
    run();
  }, [id]);

  const avgRating = useMemo(() => {
    if (!reviews.length) return 0;
    return reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  }, [reviews]);

  const finalPrice = useMemo(() => {
    if (!product) return 0;
    return product.price_per_gram * product.weight_grams;
  }, [product]);

  const getSetting = (name: string) => {
    const direct = pricingSettings.find((s) => s.setting_name === name)?.setting_value;
    if (direct != null) return Number(direct);
    if (name === 'regular_discount_rate') {
      const legacy = pricingSettings.find((s) => s.setting_name === 'regular_discount')?.setting_value;
      if (legacy != null) return Number(legacy);
    }
    if (name === 'special_discount_rate') {
      const legacy = pricingSettings.find((s) => s.setting_name === 'special_discount')?.setting_value;
      if (legacy != null) return Number(legacy);
    }
    return 0;
  };

  const discounted = useMemo(() => {
    if (!product) return null;
    const original = finalPrice;
    const regular = getSetting('regular_discount_rate');
    const special = getSetting('special_discount_rate');
    const regularAmt = (original * regular) / 100;
    const specialAmt = (original * special) / 100;
    const totalDiscount = regularAmt + specialAmt;
    const final = Math.max(original - totalDiscount, 0);
    return { original, regular, special, regularAmt, specialAmt, totalDiscount, final };
  }, [product, finalPrice, pricingSettings]);

  const placeOrder = async () => {
    if (!product) return;
    await addToCart(product.id, 1);
    navigate('/cart');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 pt-28 pb-12">
          <div className="animate-pulse grid md:grid-cols-2 gap-8">
            <div className="h-[420px] rounded-2xl bg-muted" />
            <div className="space-y-4">
              <div className="h-8 w-1/2 bg-muted rounded" />
              <div className="h-4 w-2/3 bg-muted rounded" />
              <div className="h-4 w-1/3 bg-muted rounded" />
              <div className="h-12 w-1/2 bg-muted rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 pt-28 pb-12">
          <Card className="p-10 text-center">
            <p className="text-lg">Product not found.</p>
          </Card>
        </div>
      </div>
    );
  }

  const isGold = theme === 'gold';

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container mx-auto px-4 pt-28 pb-16">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card
            className={`overflow-hidden jewelry-card-enhanced ${
              isGold
                ? 'bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200'
                : 'bg-gradient-to-br from-slate-50 to-gray-50 border-slate-200'
            }`}
          >
            <CardContent className="p-0">
              <div className="product-image-container h-full min-h-[420px]">
                {product.image_url ? (
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                ) : (
                  <div className={`${isGold ? 'text-gold-text' : 'text-slate-600'} text-6xl flex items-center justify-center h-full`}>💍</div>
                )}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Badge
                variant="secondary"
                className={
                  product.metal_type === 'gold'
                    ? isGold
                      ? 'bg-gold/20 text-gold-dark badge-enhanced'
                      : 'bg-yellow-100 text-yellow-800 badge-enhanced'
                    : isGold
                      ? 'bg-gold/10 text-gold-text badge-enhanced'
                      : 'bg-slate-100 text-slate-600 badge-enhanced'
                }
              >
                {product.metal_type}
              </Badge>
              {product.is_featured && (
                <Badge variant="default" className={`${isGold ? 'bg-gold text-white' : 'bg-slate-600 text-white'} badge-enhanced`}>
                  Featured
                </Badge>
              )}
              {avgRating > 0 && (
                <div className="flex items-center gap-1 ml-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < Math.round(avgRating) ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} />
                  ))}
                  <span className="text-sm text-slate-500">{avgRating.toFixed(1)}</span>
                </div>
              )}
            </div>

            <h1
              className={`text-3xl md:text-4xl font-playfair font-bold ${
                isGold ? 'metallic-text-gold' : 'heading-silver-strong'
              }`}
            >
              {product.name}
            </h1>
            <p className={`text-base leading-relaxed ${isGold ? 'text-gold-text/80' : 'text-slate-600'}`}>{product.description}</p>

            <Card className="hover-lift glass-morphism-enhanced group">
              <CardContent className="p-6 space-y-4 transition-all duration-300">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">Weight</span>
                  <span className="font-medium">{product.weight_grams} g</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">Rate</span>
                  <span className="font-medium">₹{product.price_per_gram}/gram</span>
                </div>
                {discounted && (
                  <div className="space-y-2 pt-3 border-t border-slate-200">
                    <div className="flex items-center justify-between transition-transform duration-300 group-hover:translate-x-1">
                      <span className="text-sm text-slate-500">Original Price</span>
                      <span className="text-sm line-through text-slate-500">₹{discounted.original.toLocaleString('en-IN')}</span>
                    </div>
                    {discounted.regular > 0 && (
                      <div className="flex items-center justify-between transition-transform duration-300 group-hover:translate-x-1">
                        <span className="text-sm text-green-600">Regular Discount ({discounted.regular}%)</span>
                        <span className="text-sm text-green-600 font-medium">-₹{discounted.regularAmt.toLocaleString('en-IN')}</span>
                      </div>
                    )}
                    {discounted.special > 0 && (
                      <div className="flex items-center justify-between transition-transform duration-300 group-hover:translate-x-1">
                        <span className="text-sm text-red-600">Special Discount ({discounted.special}%)</span>
                        <span className="text-sm text-red-600 font-medium">-₹{discounted.specialAmt.toLocaleString('en-IN')}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                      <span className="text-lg font-semibold">Final Price</span>
                      <span
                        className={`text-2xl font-bold ${
                          discounted.totalDiscount > 0
                            ? 'text-green-600'
                            : isGold
                              ? 'price-enhanced'
                              : 'text-slate-900'
                        }`}
                      >
                        ₹{discounted.final.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      Prices include current offers. Bulk order discount applies automatically in cart when your total exceeds ₹200,000.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="flex flex-wrap gap-3">
              <Button
                onClick={() => addToCart(product.id, 1)}
                className={`${
                  isGold ? 'bg-amber-600 hover:bg-amber-700 !text-white' : 'bg-slate-700 hover:bg-slate-800 !text-white'
                } flex items-center gap-2 hover-lift focus-glow active:scale-95`}
              >
                <ShoppingCart className="h-4 w-4 text-white" /> Add to Cart
              </Button>
              <Button
                onClick={placeOrder}
                className={`${
                  isGold ? 'luxury-button text-white' : 'luxury-button-silver text-slate-900 font-semibold'
                } hover-lift focus-glow active:scale-95`}
              >
                Place Order Now
              </Button>
            </div>

            {reviews.length > 0 && (
              <div className="pt-4">
                <h3 className="font-semibold mb-3">What buyers say</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {reviews.map((r, idx) => (
                    <Card key={idx} className="border-slate-200 hover-lift">
                      <CardContent className="p-4 transition-colors duration-300">
                        <div className="flex items-center gap-1 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`h-4 w-4 ${i < r.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} />
                          ))}
                        </div>
                        <p className="text-sm text-slate-600">"{r.comment}"</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
