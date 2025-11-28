import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, Star, Plus } from 'lucide-react';
import Navigation from '@/components/Navigation';
import { useNavigate } from 'react-router-dom';
import ProductReviews from '@/components/ProductReviews';
import Reviews from '@/components/Reviews';
import { useToast } from '@/hooks/use-toast';

interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  metal_type: string;
  price_per_gram: number;
  weight_grams: number;
  image_url?: string;
  is_featured: boolean;
}

interface Review {
  rating: number;
  comment: string;
  product_id: string;
}

const Earrings = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { toast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [filter, setFilter] = useState<'all' | 'gold' | 'silver'>('all');
  const [likedProducts, setLikedProducts] = useState<Set<string>>(new Set());
  const [reviews, setReviews] = useState<{ [key: string]: Review[] }>({});
  const [isAdmin, setIsAdmin] = useState(false);
  const [pricingSettings, setPricingSettings] = useState<any[]>([]);

  useEffect(() => {
    fetchProducts();
    fetchPricingSettings();
    if (user) {
      fetchLikedProducts();
      checkAdminStatus();
    }
    fetchReviews();

    // Real-time subscription for pricing settings updates
    const pricingSubscription = supabase
      .channel('earrings_pricing_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'pricing_settings',
        },
        (payload) => {
          console.log('🚀 Pricing settings updated in earrings:', payload);

          if (payload.eventType === 'INSERT') {
            setPricingSettings((prev) => [...prev, payload.new]);
          } else if (payload.eventType === 'UPDATE') {
            setPricingSettings((prev) =>
              prev.map((setting) => (setting.id === payload.new.id ? payload.new : setting))
            );

            if (payload.new?.setting_name?.includes('_rate_per_gram')) {
              updateProductPrices(payload.new.setting_name, payload.new.setting_value);

              const metalType = payload.new.setting_name.replace('_rate_per_gram', '');
              toast({
                title: '💰 Metal Rates Updated!',
                description: `${metalType.charAt(0).toUpperCase() + metalType.slice(1)} rate updated to ₹${payload.new.setting_value}/gram - Earring prices automatically updated!`,
                duration: 6000,
              });
            }
          } else if (payload.eventType === 'DELETE') {
            setPricingSettings((prev) => prev.filter((setting) => setting.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    return () => {
      pricingSubscription.unsubscribe();
    };
  }, [user]);

  const checkAdminStatus = async () => {
    if (!user) return;
    
    try {
      const { data } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .eq('role', 'admin')
        .single();
      
      setIsAdmin(!!data);
    } catch (error) {
      console.error('Error checking admin status:', error);
      setIsAdmin(false);
    }
  };

  const getPricingSetting = (settingName: string): number => {
    const direct = pricingSettings.find((s) => s.setting_name === settingName)?.setting_value;
    if (direct != null) return Number(direct);
    if (settingName === 'regular_discount_rate') {
      const legacy = pricingSettings.find((s) => s.setting_name === 'regular_discount')?.setting_value;
      if (legacy != null) return Number(legacy);
    }
    if (settingName === 'special_discount_rate') {
      const legacy = pricingSettings.find((s) => s.setting_name === 'special_discount')?.setting_value;
      if (legacy != null) return Number(legacy);
    }
    return 0;
  };

  const fetchPricingSettings = async () => {
    try {
      const { data } = await supabase.from('pricing_settings').select('*');
      if (data) setPricingSettings(data);
    } catch (error) {
      console.error('Error fetching pricing settings:', error);
    }
  };

  const updateProductPrices = async (settingName: string, newRate: number) => {
    if (!settingName.includes('_rate_per_gram')) return;

    const metalType = settingName.replace('_rate_per_gram', '') as 'gold' | 'silver';

    try {
      const { error } = await supabase
        .from('products')
        .update({ price_per_gram: newRate })
        .eq('category', 'earrings')
        .eq('metal_type', metalType);

      if (!error) {
        setProducts((prev) =>
          prev.map((product) =>
            product.metal_type === metalType ? { ...product, price_per_gram: newRate } : product
          )
        );
      }
    } catch (error) {
      console.error('Error updating product prices:', error);
    }
  };

  const addEarringCollection = async () => {
    if (!user || !isAdmin) {
      toast({
        title: "Access Denied",
        description: "You must be logged in as an admin to add earring collections",
        variant: "destructive",
      });
      return;
    }
    
    // Sample earring collection - 5 gold + 5 silver
    const earringCollection = [
      // Gold Earrings
      {
        name: "Delicate Gold Drop Earrings",
        description: "Stunning gold drop earrings with pearl accents, perfect for special occasions",
        category: "earrings" as const,
        metal_type: "gold" as const,
        weight_grams: 3.8,
        image_url: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400",
        is_featured: true
      },
      {
        name: "Gold Stud Earrings",
        description: "Classic gold stud earrings with brilliant cut diamonds and secure back closure",
        category: "earrings" as const,
        metal_type: "gold" as const,
        weight_grams: 2.4,
        image_url: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=400",
        is_featured: true
      },
      {
        name: "Gold Chandelier Earrings",
        description: "Elaborate gold chandelier earrings with intricate design and traditional motifs",
        category: "earrings" as const,
        metal_type: "gold" as const,
        weight_grams: 6.7,
        image_url: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400",
        is_featured: false
      },
      {
        name: "Gold Hoop Earrings",
        description: "Medium-sized gold hoop earrings with polished finish and comfortable fit",
        category: "earrings" as const,
        metal_type: "gold" as const,
        weight_grams: 4.2,
        image_url: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=400",
        is_featured: true
      },
      {
        name: "Gold Dangle Earrings",
        description: "Elegant gold dangle earrings with gemstone accents and graceful movement",
        category: "earrings" as const,
        metal_type: "gold" as const,
        weight_grams: 5.1,
        image_url: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400",
        is_featured: false
      },
      
      // Silver Earrings
      {
        name: "Silver Hoop Earrings",
        description: "Classic silver hoop earrings with twisted design and secure clasp closure",
        category: "earrings" as const,
        metal_type: "silver" as const,
        weight_grams: 4.1,
        image_url: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=400",
        is_featured: false
      },
      {
        name: "Silver Crystal Stud Earrings",
        description: "Sparkling silver stud earrings with high-quality crystal stones and hypoallergenic posts",
        category: "earrings" as const,
        metal_type: "silver" as const,
        weight_grams: 2.7,
        image_url: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=400",
        is_featured: true
      },
      {
        name: "Silver Drop Earrings",
        description: "Elegant silver drop earrings with teardrop design and smooth finish",
        category: "earrings" as const,
        metal_type: "silver" as const,
        weight_grams: 3.5,
        image_url: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400",
        is_featured: true
      },
      {
        name: "Silver Vintage Earrings",
        description: "Antique-inspired silver earrings with filigree work and vintage charm",
        category: "earrings" as const,
        metal_type: "silver" as const,
        weight_grams: 4.8,
        image_url: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400",
        is_featured: false
      },
      {
        name: "Silver Threader Earrings",
        description: "Modern silver threader earrings with minimalist design and contemporary appeal",
        category: "earrings" as const,
        metal_type: "silver" as const,
        weight_grams: 1.9,
        image_url: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400",
        is_featured: true
      }
    ];

    try {
      // Get current metal rates from pricing_settings for consistency
      const { data: pricing } = await supabase
        .from('pricing_settings')
        .select('*')
        .in('setting_name', ['gold_rate_per_gram', 'silver_rate_per_gram']);

      if (!pricing || pricing.length === 0) {
        toast({
          title: 'Error',
          description: 'Please set metal rates first in the Admin panel',
          variant: 'destructive',
        });
        return;
      }

      const goldRateSetting = pricing.find((s) => s.setting_name === 'gold_rate_per_gram');
      const silverRateSetting = pricing.find((s) => s.setting_name === 'silver_rate_per_gram');

      if (!goldRateSetting || !silverRateSetting) {
        toast({
          title: 'Error',
          description: 'Both gold and silver rates are required',
          variant: 'destructive',
        });
        return;
      }

      // Prepare products with current rates
      const productsToInsert = earringCollection.map((product) => ({
        ...product,
        price_per_gram:
          product.metal_type === 'gold' ? goldRateSetting.setting_value : silverRateSetting.setting_value,
      }));

      const { error } = await supabase
        .from('products')
        .insert(productsToInsert);
      
      if (error) throw error;
      
      toast({
        title: "🎉 Earring Collection Added!",
        description: `Successfully added ${earringCollection.length} earrings (5 gold + 5 silver) to your collection`,
        duration: 6000,
      });
      
      await fetchProducts();
    } catch (error: any) {
      console.error('Error adding earring collection:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to add earring collection",
        variant: "destructive",
      });
    }
  };

  const fetchProducts = async () => {
    const { data } = await supabase
      .from('products')
      .select('*')
      .eq('category', 'earrings')
      .order('is_featured', { ascending: false })
      .order('name');
    
    if (data) {
      setProducts(data);
    }
  };

  const fetchLikedProducts = async () => {
    if (!user) return;
    
    const { data } = await supabase
      .from('likes')
      .select('product_id')
      .eq('user_id', user.id);
    
    if (data) {
      setLikedProducts(new Set(data.map(like => like.product_id)));
    }
  };

  const fetchReviews = async () => {
    const { data } = await supabase
      .from('reviews')
      .select('rating, comment, product_id')
      .order('created_at', { ascending: false });
    
    if (data) {
      const reviewsByProduct = data.reduce((acc, review) => {
        if (!acc[review.product_id]) {
          acc[review.product_id] = [];
        }
        acc[review.product_id].push(review);
        return acc;
      }, {} as { [key: string]: Review[] });
      
      setReviews(reviewsByProduct);
    }
  };

  const toggleLike = async (productId: string) => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to add favorites",
        variant: "destructive",
      });
      return;
    }

    const isLiked = likedProducts.has(productId);
    
    if (isLiked) {
      const { error } = await supabase
        .from('likes')
        .delete()
        .eq('user_id', user.id)
        .eq('product_id', productId);
      
      if (!error) {
        setLikedProducts(prev => {
          const newSet = new Set(prev);
          newSet.delete(productId);
          return newSet;
        });
        toast({
          title: "Removed from Favorites",
          description: "Item removed from your favorites",
        });
      }
    } else {
      const { error } = await supabase
        .from('likes')
        .insert({
          user_id: user.id,
          product_id: productId
        });
      
      if (!error) {
        setLikedProducts(prev => new Set([...prev, productId]));
        toast({
          title: "Added to Favorites",
          description: "Item added to your favorites",
        });
      }
    }
  };

  // Removed cart button per request; cart actions available in Product Detail

  const filteredProducts = (() => {
    let result = [];
    
    if (filter === 'all') {
      // Show exactly 5 gold and 5 silver products only (total 10)
      const goldProducts = products.filter(p => p.metal_type === 'gold').slice(0, 5);
      const silverProducts = products.filter(p => p.metal_type === 'silver').slice(0, 5);
      result = [...goldProducts, ...silverProducts];
    } else {
      // Show only the selected metal type (limit to 5)
      result = products.filter(p => p.metal_type === filter).slice(0, 5);
    }
    
    return result;
  })();

  const getAverageRating = (productId: string) => {
    const productReviews = reviews[productId] || [];
    if (productReviews.length === 0) return 0;
    const sum = productReviews.reduce((acc, review) => acc + review.rating, 0);
    return sum / productReviews.length;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container mx-auto px-4 pt-24 pb-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-playfair font-bold text-foreground mb-4 section-title">
            Earrings Collection
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto section-subtitle">
            Beautiful earrings to complement your style in gold and silver
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-8">
          <div className="flex gap-4">
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              onClick={() => setFilter('all')}
              aria-pressed={filter === 'all'}
              className={`${theme === 'gold' ? 'luxury-button' : 'luxury-button-silver'} ${
                filter === 'all'
                  ? theme === 'gold'
                    ? 'ring-2 ring-amber-500/70 shadow-lg scale-[1.02]'
                    : 'ring-2 ring-slate-500/60 shadow-lg scale-[1.02]'
                  : ''
              }`}
            >
              All Earrings
            </Button>
            <Button
              variant={filter === 'gold' ? 'default' : 'outline'}
              onClick={() => setFilter('gold')}
              aria-pressed={filter === 'gold'}
              className={`${theme === 'gold' ? 'luxury-button' : 'luxury-button-silver'} ${
                filter === 'gold'
                  ? theme === 'gold'
                    ? 'ring-2 ring-amber-500/70 shadow-lg scale-[1.02]'
                    : 'ring-2 ring-slate-500/60 shadow-lg scale-[1.02]'
                  : ''
              }`}
            >
              Gold Earrings
            </Button>
            <Button
              variant={filter === 'silver' ? 'default' : 'outline'}
              onClick={() => setFilter('silver')}
              aria-pressed={filter === 'silver'}
              className={`${theme === 'gold' ? 'luxury-button' : 'luxury-button-silver'} ${
                filter === 'silver'
                  ? theme === 'gold'
                    ? 'ring-2 ring-amber-500/70 shadow-lg scale-[1.02]'
                    : 'ring-2 ring-slate-500/60 shadow-lg scale-[1.02]'
                  : ''
              }`}
            >
              Silver Earrings
            </Button>
          </div>
          
          {/* Admin Add Collection Button */}
          {isAdmin && products.length === 0 && (
            <Button
              onClick={addEarringCollection}
              className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Earring Collection (5 Gold + 5 Silver)
            </Button>
          )}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const averageRating = getAverageRating(product.id);
            const reviewCount = reviews[product.id]?.length || 0;
            
            return (
              <Card 
                key={product.id} 
                className="jewelry-card-enhanced group cursor-pointer"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <CardContent className="p-6">
                  <div className="relative mb-4">
                    <div className="product-image-container aspect-square flex items-center justify-center">
                      {product.image_url ? (
                        <img 
                          src={product.image_url} 
                          alt={product.name}
                          className="w-full h-full object-cover rounded-lg"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.nextElementSibling?.classList.remove('hidden');
                          }}
                        />
                      ) : (
                        <div className={`${theme === 'gold' ? 'text-gold-text' : 'text-slate-600'} text-4xl`}>👂</div>
                      )}
                    </div>
                    
                    {/* Floating Action Buttons */}
                    <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-100 group-hover:opacity-100 transition-all duration-500 z-20">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleLike(product.id);
                        }}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 ${
                          likedProducts.has(product.id) 
                            ? 'text-red-500 bg-white/90 hover:bg-red-50' 
                            : theme === 'gold' 
                              ? 'text-amber-600 bg-white/90 hover:bg-amber-50' 
                              : 'text-slate-600 bg-white/90 hover:bg-slate-50'
                        } shadow-lg border border-white/20 cursor-pointer`}
                        title="Add to Favorites"
                      >
                        <Heart className={`h-4 w-4 ${likedProducts.has(product.id) ? 'fill-current' : ''}`} />
                      </button>
                      {/* Cart button removed; only like button remains */}
                    </div>
                  </div>
                  
                  <div className="space-y-2 product-text-visible">
                    <h3 className={`font-semibold text-visible ${theme === 'gold' ? 'text-gold-text' : 'text-slate-800'}`}>{product.name}</h3>
                    <div className={`pt-2 border-t text-visible ${theme === 'gold' ? 'border-gold/20' : 'border-slate-200'}`}>
                      <div className="flex items-center justify-between mt-2">
                        <span className={`font-medium text-visible ${theme === 'gold' ? 'text-gold-text/70' : 'text-slate-600'}`}>Price</span>
                        <span className={`text-lg font-bold text-visible ${theme === 'gold' ? 'text-gold-text' : 'text-slate-800'}`}>
                          ₹{(product.price_per_gram * product.weight_grams).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className={theme === 'gold' ? 'text-gold-text/70' : 'text-slate-500'}>No earrings found for the selected filter.</p>
            {isAdmin && products.length === 0 && (
              <div className="mt-6">
                <Button
                  onClick={addEarringCollection}
                  className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2 mx-auto"
                >
                  <Plus className="h-4 w-4" />
                  Add Earring Collection (5 Gold + 5 Silver)
                </Button>
                <p className={`text-sm mt-2 ${theme === 'gold' ? 'text-gold-text/60' : 'text-slate-400'}`}>
                  Add a sample earring collection to get started
                </p>
              </div>
            )}
          </div>
        )}

        {/* Reviews Section - always show global reviews */}
        <div className="mt-12">
          <Reviews />
        </div>
      </div>
    </div>
  );
};

export default Earrings;