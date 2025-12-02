import { useEffect, useMemo, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { ShoppingBag, Plus, Minus, Trash2, ShoppingCart, Heart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Navigation from '@/components/Navigation';

const Cart = () => {
  const { user } = useAuth();
  const { theme } = useTheme();
  const { cartItems, cartCount, updateQuantity, removeFromCart, clearCart, loading } = useCart();
  const { toast } = useToast();
  const [bulkRate, setBulkRate] = useState<number>(0);
  const [bulkThreshold, setBulkThreshold] = useState<number>(0);

  useEffect(() => {
    const fetchPricing = async () => {
      const { data } = await supabase
        .from('pricing_settings')
        .select('setting_name, setting_value')
        .in('setting_name', ['bulk_discount_rate', 'bulk_discount_threshold']);
      const rate = data?.find((d) => d.setting_name === 'bulk_discount_rate')?.setting_value as number | undefined;
      const threshold = data?.find((d) => d.setting_name === 'bulk_discount_threshold')?.setting_value as number | undefined;
      setBulkRate(rate != null ? Number(rate) : 0);
      setBulkThreshold(threshold != null ? Number(threshold) : 0);
    };
    fetchPricing();
  }, []);

  const subtotal = useMemo(() => {
    return cartItems.reduce((total, item) => {
      const itemPrice = item.products.price_per_gram * item.products.weight_grams;
      return total + itemPrice * item.quantity;
    }, 0);
  }, [cartItems]);

  const bulkDiscountAmount = useMemo(() => {
    if (bulkThreshold > 0 && subtotal > bulkThreshold && bulkRate > 0) {
      return (subtotal * bulkRate) / 100;
    }
    return 0;
  }, [subtotal, bulkRate, bulkThreshold]);

  const grandTotal = useMemo(() => {
    return Math.max(subtotal - bulkDiscountAmount, 0);
  }, [subtotal, bulkDiscountAmount]);

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleCheckout = () => {
    toast({
      title: "Checkout",
      description: "Checkout functionality will be implemented soon!",
    });
  };

  if (!user) {
    return (
      <div className={`min-h-screen ${theme === 'gold' ? 'bg-gold-bg' : 'bg-slate-50'}`}>
        <Navigation />
        <div className="container mx-auto px-4 pt-28 pb-8 flex justify-center">
          <Card className="w-full max-w-md">
            <CardContent className="p-6 text-center">
              <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h2 className="text-2xl font-bold mb-2">Sign In Required</h2>
              <p className="text-muted-foreground mb-4">
                Please sign in to view your cart
              </p>
              <Button 
                onClick={() => window.location.href = '/auth'}
                className={`${theme === 'gold' ? 'luxury-button' : 'luxury-button-silver'} h-9 px-4 py-1.5 text-sm`}
              >
                Sign In & Sign Up
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className={`min-h-screen ${theme === 'gold' ? 'bg-gold-bg' : 'bg-slate-50'}`}>
        <Navigation />
        <div className="container mx-auto px-4 py-8 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold mx-auto mb-4"></div>
            <p className={theme === 'gold' ? 'text-gold-text' : 'text-slate-600'}>Loading cart...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${theme === 'gold' ? 'bg-gold-bg' : 'bg-slate-50'}`}>
      <Navigation />
      <div className="container mx-auto px-4 pt-24 pb-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className={`text-4xl font-playfair font-bold ${theme === 'gold' ? 'text-gold-text' : 'text-slate-800'} mb-2`}>
              Shopping Cart
            </h1>
            <p className={`text-lg ${theme === 'gold' ? 'text-gold-text/80' : 'text-slate-600'}`}>
              {cartCount} item{cartCount !== 1 ? 's' : ''} in your cart
            </p>
          </div>

          {cartItems.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <ShoppingBag className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
                <p className="text-muted-foreground mb-6">
                  Add some beautiful jewelry to get started
                </p>
                <div className="flex gap-4 justify-center">
                  <Button 
                    onClick={() => window.location.href = '/rings'}
                    className="bg-gold hover:bg-gold/90"
                  >
                    Browse Rings
                  </Button>
                  <Button 
                    onClick={() => window.location.href = '/necklaces'}
                    variant="outline"
                  >
                    Browse Necklaces
                  </Button>
                  <Button 
                    onClick={() => window.location.href = '/earrings'}
                    variant="outline"
                  >
                    Browse Earrings
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id} className={`${theme === 'gold' ? 'border-gold/20 bg-background/95' : 'border-slate-200 bg-white'}`}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        {/* Product Image */}
                        <div className={`w-20 h-20 ${theme === 'gold' ? 'bg-gold-accent' : 'bg-slate-100'} rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden`}>
                          {item.products.image_url ? (
                            <>
                              <img
                                src={item.products.image_url}
                                alt={item.products.name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  e.currentTarget.style.display = 'none';
                                  const fallback = (e.currentTarget.nextElementSibling as HTMLElement | null);
                                  if (fallback) fallback.classList.remove('hidden');
                                }}
                              />
                              <div className={`hidden text-2xl ${theme === 'gold' ? 'text-gold-text' : 'text-slate-600'}`}>
                                {item.products.category === 'rings' ? '💍' :
                                 item.products.category === 'necklaces' ? '📿' : '👂'}
                              </div>
                            </>
                          ) : (
                            <div className={`text-2xl ${theme === 'gold' ? 'text-gold-text' : 'text-slate-600'}`}>
                              {item.products.category === 'rings' ? '💍' :
                               item.products.category === 'necklaces' ? '📿' : '👂'}
                            </div>
                          )}
                        </div>

                        {/* Product Details */}
                        <div className="flex-1 min-w-0">
                          <h3 className={`font-semibold ${theme === 'gold' ? 'text-gold-text' : 'text-slate-800'} mb-1`}>
                            {item.products.name}
                          </h3>
                          <p className={`text-sm ${theme === 'gold' ? 'text-gold-text/70' : 'text-slate-600'} mb-2`}>
                            {item.products.description}
                          </p>
                          
                          <div className="flex items-center gap-2 mb-2">
                            <Badge 
                              variant="secondary"
                              className={`${
                                item.products.metal_type === 'gold' 
                                  ? theme === 'gold' 
                                    ? 'bg-gold/20 text-gold-dark' 
                                    : 'bg-yellow-100 text-yellow-800'
                                  : theme === 'gold'
                                    ? 'bg-gold/10 text-gold-text'
                                    : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {item.products.metal_type}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {item.products.category}
                            </Badge>
                          </div>

                          <div className={`text-sm ${theme === 'gold' ? 'text-gold-text/70' : 'text-slate-500'}`}>
                            Weight: {item.products.weight_grams}g
                          </div>
                        </div>

                        {/* Quantity and Price */}
                        <div className="text-right">
                          <div className="flex items-center gap-2 mb-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleQuantityChange(item.product_id, item.quantity - 1)}
                              className="h-8 w-8 p-0"
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <Input
                              type="number"
                              value={item.quantity}
                              onChange={(e) => handleQuantityChange(item.product_id, parseInt(e.target.value) || 0)}
                              className="w-16 h-8 text-center"
                              min="1"
                            />
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleQuantityChange(item.product_id, item.quantity + 1)}
                              className="h-8 w-8 p-0"
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                          
                          <div className={`text-lg font-bold ${theme === 'gold' ? 'text-gold-text' : 'text-slate-800'}`}>
                            ₹{((item.products.price_per_gram * item.products.weight_grams) * item.quantity).toLocaleString('en-IN')}
                          </div>
                          
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => removeFromCart(item.product_id)}
                            className="text-red-500 hover:text-red-700 hover:bg-red-50 mt-2"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              {/* Order Summary */}
              <div className="lg:col-span-1">
                <Card className={`${theme === 'gold' ? 'border-gold/20 bg-background/95' : 'border-slate-200 bg-white'}`}>
                  <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                    <CardDescription>Review your total and savings</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Subtotal</span>
                      <span className="font-medium">₹{subtotal.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Bulk Discount</span>
                      <span className={`${bulkDiscountAmount > 0 ? 'text-green-600 font-medium' : 'text-slate-400'}`}>
                        {bulkDiscountAmount > 0 ? `-₹${bulkDiscountAmount.toLocaleString('en-IN')} (${bulkRate}%)` : '—'}
                      </span>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold">Total</span>
                      <span className="text-2xl font-bold">₹{grandTotal.toLocaleString('en-IN')}</span>
                    </div>
                    {bulkThreshold > 0 && subtotal <= bulkThreshold && (
                      <p className="text-xs text-slate-500">
                        Spend more than ₹{bulkThreshold.toLocaleString('en-IN')} to unlock a bulk order discount{bulkRate > 0 ? ` of ${bulkRate}%` : ''}.
                      </p>
                    )}
                    <Button onClick={handleCheckout} className="w-full mt-2">
                      Proceed to Checkout
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;
