import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Upload, Palette, Gem, Star, Send, X, User, Calculator, Minimize2, Maximize2 } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from "@/hooks/use-toast";
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const CustomDesign = () => {
  const { theme } = useTheme();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [userProfile, setUserProfile] = useState<{
    display_name?: string;
    email?: string;
    avatar_url?: string;
  }>({});
  
  const [formData, setFormData] = useState({
    design_type: '',
    material_preference: '',
    budget_range: '',
    description: '',
    special_requirements: '',
    contact_phone: '',
    preferred_contact_time: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedPhotos, setUploadedPhotos] = useState<File[]>([]);
  const [photoUrls, setPhotoUrls] = useState<string[]>([]);
  const STORAGE_BUCKET = 'custom-design-photos';
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  
  // Pricing Calculator State
  const [calculatorData, setCalculatorData] = useState({
    metalType: 'gold' as 'gold' | 'silver',
    weight: 0,
    makingCharges: 15
  });
  const [showCalculator, setShowCalculator] = useState(false);
  const [isCalculatorMinimized, setIsCalculatorMinimized] = useState(false);
  const [pricingSettings, setPricingSettings] = useState<any[]>([]);
  // Metal rates are now stored in pricingSettings, no separate state needed

  // Fetch user profile information
  useEffect(() => {
    const fetchUserProfile = async () => {
      if (!user) return;
      
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('display_name, email, avatar_url')
          .eq('user_id', user.id)
          .single();
        
        if (data) {
          setUserProfile(data);
        } else if (error && error.code === 'PGRST116') {
          // Profile doesn't exist, use auth data
          setUserProfile({
            display_name: user.user_metadata?.display_name || user.email?.split('@')[0] || 'User',
            email: user.email || '',
            avatar_url: user.user_metadata?.avatar_url || ''
          });
        }
      } catch (error) {
        console.error('Error fetching user profile:', error);
      }
    };

    fetchUserProfile();
  }, [user]);

  // Fetch pricing settings and metal rates with real-time updates
  useEffect(() => {
    const fetchPricingData = async () => {
      try {
        const { data: settingsData } = await supabase.from('pricing_settings').select('*');
        if (settingsData) setPricingSettings(settingsData);
      } catch (error) {
        console.error('Error fetching pricing data:', error);
      }
    };

    fetchPricingData();

    // Set up real-time subscription for metal rates (stored in pricing_settings)
    const metalRatesSubscription = supabase
      .channel('metal_rates_changes')
      .on(
        'postgres_changes',
        { 
          event: '*', 
          schema: 'public', 
          table: 'pricing_settings' 
        },
        (payload) => {
          console.log('🚀 Pricing settings updated in real-time:', payload);
          
          // Handle different types of changes for pricing settings
          if (payload.eventType === 'INSERT') {
            setPricingSettings(prev => [...prev, payload.new]);
          } else if (payload.eventType === 'UPDATE') {
            setPricingSettings(prev => 
              prev.map(setting => 
                setting.id === payload.new.id ? payload.new : setting
              )
            );
          } else if (payload.eventType === 'DELETE') {
            setPricingSettings(prev => 
              prev.filter(setting => setting.id !== payload.old.id)
            );
          }

          // Show toast notification for metal rate updates only
          if (payload.eventType === 'UPDATE' && payload.new?.setting_name?.includes('_rate_per_gram')) {
            const metalType = payload.new.setting_name.replace('_rate_per_gram', '');
            toast({
              title: "💰 Metal Rates Updated Automatically!",
              description: `${metalType.charAt(0).toUpperCase() + metalType.slice(1)} rate updated to ₹${payload.new.setting_value}/gram by admin`,
              duration: 6000,
            });
          }
        }
      )
      .subscribe();

    // Cleanup subscription on unmount
    return () => {
      metalRatesSubscription.unsubscribe();
    };
  }, []);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Helper functions for pricing calculator
  const getPricingSetting = (settingName: string): number => {
    const setting = pricingSettings.find(s => s.setting_name === settingName);
    return setting?.setting_value || 0;
  };

  const getMetalRate = (metalType: 'gold' | 'silver'): number => {
    const settingName = `${metalType}_rate_per_gram`;
    const rate = getPricingSetting(settingName);
    console.log(`getMetalRate for ${metalType}: ${rate}`);
    return rate || 0;
  };

  const calculateWastage = (basePrice: number, weight: number, metalType: 'gold' | 'silver'): number => {
    const wastageRate = getPricingSetting(`wastage_rate_${metalType}`);
    return (basePrice * weight * wastageRate) / 100;
  };

  const calculatePriceBreakdown = () => {
    const ratePerGram = getMetalRate(calculatorData.metalType);
    const metalCost = ratePerGram * calculatorData.weight;
    const wastageCost = calculateWastage(ratePerGram, calculatorData.weight, calculatorData.metalType);
    const makingCharges = (metalCost * calculatorData.makingCharges) / 100;
    
    const subtotal = metalCost + wastageCost + makingCharges;
    
    // Dynamic discounts from database settings
    const regularDiscount = getPricingSetting('regular_discount_rate');
    const specialDiscount = getPricingSetting('special_discount_rate');
    
    const regularDiscountAmount = (subtotal * regularDiscount) / 100;
    const specialDiscountAmount = (subtotal * specialDiscount) / 100;
    
    const finalPrice = Math.max(subtotal - regularDiscountAmount - specialDiscountAmount, 0);
    
    return {
      metalCost,
      wastageCost,
      makingCharges,
      subtotal,
      regularDiscountAmount,
      specialDiscountAmount,
      finalPrice,
      regularDiscount,
      specialDiscount,
      totalSavings: regularDiscountAmount + specialDiscountAmount
    };
  };

  const calculateTotalPrice = (): number => {
    return calculatePriceBreakdown().finalPrice;
  };

  const formatPrice = (amount: number): string => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newFiles = Array.from(files).slice(0, 5 - uploadedPhotos.length); // Max 5 photos
      
      // Create preview URLs
      const newUrls = newFiles.map(file => URL.createObjectURL(file));
      
      setUploadedPhotos(prev => [...prev, ...newFiles]);
      setPhotoUrls(prev => [...prev, ...newUrls]);
    }
  };

  const removePhoto = (index: number) => {
    // Revoke the object URL to free memory
    URL.revokeObjectURL(photoUrls[index]);
    
    setUploadedPhotos(prev => prev.filter((_, i) => i !== index));
    setPhotoUrls(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to submit a custom design request.",
        variant: "destructive",
      });
      navigate('/auth');
      return;
    }

    if (!formData.design_type || !formData.description) {
      toast({
        title: "Missing Information",
        description: "Please fill in the required fields (Design Type and Description).",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      let updatedSpecialRequirements = formData.special_requirements;
      let publicUrls: string[] = [];

      if (uploadedPhotos.length > 0) {
        try {
          const uploads = await Promise.all(
            uploadedPhotos.map(async (file) => {
              const safeName = file.name.replace(/[^a-zA-Z0-9_.-]/g, '_');
              const path = `${user!.id}/${Date.now()}_${safeName}`;
              const { error: upErr } = await supabase.storage
                .from(STORAGE_BUCKET)
                .upload(path, file, { upsert: true, cacheControl: '3600' });
              if (upErr) throw upErr;
              const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path);
              return data.publicUrl;
            })
          );
          publicUrls = uploads.filter(Boolean) as string[];
        } catch (uploadErr) {
          console.warn('Photo upload failed or storage bucket missing:', uploadErr);
          toast({
            title: 'Photo upload failed',
            description:
              'Please ensure the Supabase Storage bucket "custom-design-photos" exists and is public. Your request will still be submitted.',
            variant: 'destructive',
          });
        }

        if (publicUrls.length > 0) {
          const urlsBlock = `\n\n📸 Reference Photos (public):\n${publicUrls.join('\n')}`;
          updatedSpecialRequirements = (formData.special_requirements + urlsBlock).trim();
        } else {
          const photoInfo = `\n\n📸 Reference Photos: ${uploadedPhotos.length} photo(s) uploaded for reference (${uploadedPhotos
            .map((f) => f.name)
            .join(', ')})`;
          updatedSpecialRequirements = (formData.special_requirements + photoInfo).trim();
        }
      }

      const payload: any = {
        user_id: user.id,
        design_type: formData.design_type,
        material_preference: formData.material_preference,
        budget_range: formData.budget_range,
        description: formData.description,
        special_requirements: updatedSpecialRequirements,
        contact_phone: formData.contact_phone,
        preferred_contact_time: formData.preferred_contact_time,
        status: 'pending',
      };
      if (publicUrls.length > 0) {
        payload.reference_photo_urls = publicUrls;
      }

      const { error } = await supabase.from('custom_design_requests').insert([payload]);

      if (error) throw error;

      toast({
        title: 'Design Request Submitted! ✨',
        description: `We'll review your custom design request${
          uploadedPhotos.length > 0 ? ` and your ${uploadedPhotos.length} reference photo(s)` : ''
        } and contact you within 24 hours.`,
      });

      setFormData({
        design_type: '',
        material_preference: '',
        budget_range: '',
        description: '',
        special_requirements: '',
        contact_phone: '',
        preferred_contact_time: '',
      });

      photoUrls.forEach((url) => {
        try {
          URL.revokeObjectURL(url);
        } catch {}
      });
      setUploadedPhotos([]);
      setPhotoUrls([]);

      setTimeout(() => navigate('/profile'), 2000);
    } catch (error: any) {
      console.error('Error submitting design request:', error);
      toast({
        title: 'Submission Failed',
        description: error?.message || error?.error_description || 'There was an error submitting your request. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <div className={`relative transition-colors duration-300 ${
        theme === 'gold'
          ? 'bg-gradient-to-r from-amber-200 via-yellow-200 to-amber-300'
          : 'bg-gradient-to-r from-slate-300 via-slate-400 to-slate-300'
      } overflow-hidden`}>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          {theme === 'gold' ? (
            <>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,_black_1px,_transparent_1px)] bg-[length:20px_20px]"></div>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,_black_1px,_transparent_1px)] bg-[length:30px_30px]"></div>
            </>
          ) : (
            <>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,_black_1px,_transparent_1px)] bg-[length:20px_20px]"></div>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,_black_1px,_transparent_1px)] bg-[length:30px_30px]"></div>
            </>
          )}
        </div>
        
        <div className="relative container mx-auto px-4 pt-28 pb-16 md:pt-32">
          {/* Back button removed per request */}
          
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-4 mb-6">
              <Palette className={`w-12 h-12 transition-colors duration-300 ${
                theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
              } animate-pulse`} />
              <h1 className={`text-5xl md:text-6xl font-bold ${
                theme === 'gold'
                  ? 'text-amber-950'
                  : 'heading-silver-strong text-slate-900'
              }`}>
                Design
              </h1>
              <Star className={`w-12 h-12 transition-colors duration-300 ${
                theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
              } animate-bounce`} />
            </div>
            <p className={`text-xl md:text-2xl transition-colors duration-300 ${
              theme === 'gold' ? 'text-amber-900' : 'text-slate-800'
            } leading-relaxed`}>
              Bring your vision to life with our bespoke jewelry design service. 
              Create something uniquely yours with our master craftsmen.
            </p>
            <div className="mt-8 flex justify-center items-center gap-2">
              <Gem className={`w-6 h-6 transition-colors duration-300 ${
                theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
              }`} />
              <span className={`${
                theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
              } font-medium transition-colors duration-300`}>Crafted with Excellence Since 1985</span>
              <Gem className={`w-6 h-6 transition-colors duration-300 ${
                theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
              }`} />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        
        {/* Live Pricing Calculator */}
        <div className="mb-8">
          {showCalculator && (
            <Card className="shadow-lg">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className={`flex items-center gap-2 ${
                  theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                }`}>
                  <Calculator className="w-5 h-5" />
                  Live Pricing Calculator - Auto-Updated Rates
                </CardTitle>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsCalculatorMinimized(!isCalculatorMinimized)}
                  >
                    {isCalculatorMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                  </Button>
                </div>
              </CardHeader>
              {!isCalculatorMinimized && (
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Metal Type (Live Rates)</Label>
                      <select
                        value={calculatorData.metalType}
                        onChange={(e) => setCalculatorData(prev => ({
                          ...prev,
                          metalType: e.target.value as 'gold' | 'silver'
                        }))}
                        className="w-full px-3 py-2 border rounded-md"
                      >
                        <option value="gold">Gold (₹{getMetalRate('gold')}/gram)</option>
                        <option value="silver">Silver (₹{getMetalRate('silver')}/gram)</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label>Weight (grams)</Label>
                      <input
                        type="number"
                        min="0.1"
                        step="0.1"
                        value={calculatorData.weight === 0 ? '' : calculatorData.weight}
                        onChange={(e) => setCalculatorData(prev => ({
                          ...prev,
                          weight: parseFloat(e.target.value) || 0
                        }))}
                        className="w-full px-3 py-2 border rounded-md"
                        placeholder="Enter weight in grams"
                      />
                    </div>
                  </div>
                  
                  {/* Price Breakdown */}
                  {calculatorData.weight > 0 && (
                    <div className={`p-4 rounded-lg ${
                      theme === 'gold' ? 'bg-amber-50' : 'bg-slate-50'
                    } space-y-3`}>
                      <h4 className="font-bold text-lg mb-3">Price Breakdown (Auto-Updated)</h4>
                      
                      {(() => {
                        const breakdown = calculatePriceBreakdown();
                        return (
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Metal Cost ({calculatorData.weight}g × ₹{getMetalRate(calculatorData.metalType)}):</span>
                              <span>{formatPrice(breakdown.metalCost)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>Wastage Cost ({getPricingSetting(`wastage_rate_${calculatorData.metalType}`)}%):</span>
                              <span>{formatPrice(breakdown.wastageCost)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>Making Charges ({calculatorData.makingCharges}%):</span>
                              <span>{formatPrice(breakdown.makingCharges)}</span>
                            </div>
                            <div className="border-t pt-2 flex justify-between font-medium">
                              <span>Subtotal:</span>
                              <span>{formatPrice(breakdown.subtotal)}</span>
                            </div>
                            
                            <div className="flex justify-between text-sm text-green-600">
                              <span>Regular Discount ({breakdown.regularDiscount}%):</span>
                              <span>-{formatPrice(breakdown.regularDiscountAmount)}</span>
                            </div>
                            <div className="flex justify-between text-sm text-red-600">
                              <span>Special Discount ({breakdown.specialDiscount}%):</span>
                              <span>-{formatPrice(breakdown.specialDiscountAmount)}</span>
                            </div>
                            
                            <div className="flex justify-between font-medium text-green-700 bg-green-100 p-2 rounded">
                              <span>Total Savings:</span>
                              <span>-{formatPrice(breakdown.totalSavings)}</span>
                            </div>
                            
                            <div className="border-t-2 pt-3 flex justify-between items-center">
                              <span className="text-xl font-bold">Final Price:</span>
                              <span className={`text-2xl font-bold ${
                                theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
                              }`}>
                                {formatPrice(breakdown.finalPrice)}
                              </span>
                            </div>
                            
                            <div className="text-center text-xs text-blue-600 bg-blue-50 p-2 rounded">
                              🔄 Rates automatically update when admin changes them!
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  )}
                </CardContent>
              )}
            </Card>
          )}
          
          {!showCalculator && (
            <div className="text-center">
              <Button
                type="button"
                onClick={() => setShowCalculator(true)}
                className={`${
                  theme === 'gold'
                    ? 'bg-amber-600 hover:bg-amber-700'
                    : 'bg-slate-600 hover:bg-slate-700'
                } !text-white font-semibold shadow-md shadow-black/10`}
              >
                <Calculator className="w-4 h-4 mr-2" />
                Open Live Pricing Calculator
              </Button>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* User Profile Section */}
          {user && (
            <Card className={`shadow-xl border-0 ${
              theme === 'gold'
                ? 'bg-gradient-to-br from-white to-amber-50'
                : 'bg-gradient-to-br from-white to-slate-50'
            } hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1`}>
              <CardHeader className={`${
                theme === 'gold'
                  ? 'bg-gradient-to-r from-amber-100 to-yellow-100'
                  : 'bg-gradient-to-r from-slate-100 to-gray-100'
              } rounded-t-lg`}>
                <CardTitle className={`flex items-center gap-3 text-2xl ${
                  theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                }`}>
                  <User className={`w-6 h-6 ${
                    theme === 'gold' ? 'text-amber-600' : 'text-slate-600'
                  }`} />
                  Your Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16 border-2 border-amber-200">
                    <AvatarImage 
                      src={userProfile.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(userProfile.display_name || userProfile.email || 'User')}&backgroundColor=f59e0b`} 
                      alt={userProfile.display_name || 'User Avatar'} 
                    />
                    <AvatarFallback className={`text-xl font-bold ${
                      theme === 'gold' 
                        ? 'bg-amber-100 text-amber-800' 
                        : 'bg-slate-100 text-slate-800'
                    }`}>
                      {(userProfile.display_name || userProfile.email || 'U').charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className={`text-xl font-semibold ${
                      theme === 'gold' ? 'text-amber-900' : 'text-slate-900'
                    }`}>
                      {userProfile.display_name || 'Anonymous User'}
                    </h3>
                    <p className={`${
                      theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
                    }`}>
                      {userProfile.email}
                    </p>
                    <Badge className={`mt-2 ${
                      theme === 'gold'
                        ? 'bg-amber-100 text-amber-800 border-amber-300'
                        : 'bg-slate-100 text-slate-800 border-slate-300'
                    }`}>
                      ✨ Valued Customer
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
          
          {/* Design Details - Combined Box */}
          <Card className={`shadow-xl border-0 ${
            theme === 'gold'
              ? 'bg-gradient-to-br from-white to-amber-50'
              : 'bg-gradient-to-br from-white to-slate-50'
          } hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1`}>
            <CardHeader className={`${
              theme === 'gold'
                ? 'bg-gradient-to-r from-amber-100 to-yellow-100'
                : 'bg-gradient-to-r from-slate-100 to-gray-100'
            } rounded-t-lg`}>
              <CardTitle className={`flex items-center gap-3 text-2xl ${
                theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
              }`}>
                <Gem className={`w-6 h-6 ${
                  theme === 'gold' ? 'text-amber-600' : 'text-slate-600'
                }`} />
                Design Details
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-8">
              {/* Top grid: type, material, budget */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Design Type */}
                <div className="space-y-2">
                  <Label htmlFor="design-type" className={`text-lg font-medium ${
                    theme === 'gold' ? 'text-amber-900' : 'text-slate-900'
                  }`}>Design Type *</Label>
                  <select
                    id="design-type"
                    value={formData.design_type}
                    onChange={(e) => handleInputChange('design_type', e.target.value)}
                    className={`w-full px-4 py-3 border-2 ${
                      theme === 'gold'
                        ? 'border-amber-200 focus:ring-amber-400 focus:border-amber-400 text-amber-900'
                        : 'border-slate-200 focus:ring-slate-400 focus:border-slate-400 text-slate-900'
                    } rounded-lg bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 transition-all duration-300 font-medium`}
                    required
                  >
                    <option value="">Choose jewelry type</option>
                    <option value="ring">💍 Ring</option>
                    <option value="necklace">📿 Necklace</option>
                    <option value="earrings">💎 Earrings</option>
                    <option value="bracelet">⚜️ Bracelet</option>
                    <option value="pendant">🔮 Pendant</option>
                    <option value="brooch">✨ Brooch</option>
                    <option value="other">🎨 Other</option>
                  </select>
                </div>
                {/* Material Preference */}
                <div className="space-y-2">
                  <Label htmlFor="material-preference" className={`text-lg font-medium ${
                    theme === 'gold' ? 'text-amber-900' : 'text-slate-900'
                  }`}>Material Preference</Label>
                  <select
                    id="material-preference"
                    value={formData.material_preference}
                    onChange={(e) => handleInputChange('material_preference', e.target.value)}
                    className={`w-full px-4 py-3 border-2 ${
                      theme === 'gold'
                        ? 'border-amber-200 focus:ring-amber-400 focus:border-amber-400 text-amber-900'
                        : 'border-slate-200 focus:ring-slate-400 focus:border-slate-400 text-slate-900'
                    } rounded-lg bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 transition-all duration-300 font-medium`}
                  >
                    <option value="">Select material</option>
                    <option value="gold-24k">✨ 24K Gold (Pure Gold)</option>
                    <option value="gold-22k">🌟 22K Gold (Premium)</option>
                    <option value="gold-18k">💫 18K Gold (Classic)</option>
                    <option value="silver-925">🥈 925 Sterling Silver</option>
                    <option value="platinum">💎 Platinum (Luxury)</option>
                    <option value="mixed">🎨 Mixed Metals</option>
                    <option value="no-preference">🤷 No Preference</option>
                  </select>
                </div>
                {/* Budget Range */}
                <div className="space-y-2">
                  <Label htmlFor="budget-range" className={`text-lg font-medium ${
                    theme === 'gold' ? 'text-amber-900' : 'text-slate-900'
                  }`}>Budget Range</Label>
                  <select
                    id="budget-range"
                    value={formData.budget_range}
                    onChange={(e) => handleInputChange('budget_range', e.target.value)}
                    className={`w-full px-4 py-3 border-2 ${
                      theme === 'gold'
                        ? 'border-amber-200 focus:ring-amber-400 focus:border-amber-400 text-amber-900'
                        : 'border-slate-200 focus:ring-slate-400 focus:border-slate-400 text-slate-900'
                    } rounded-lg bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 transition-all duration-300 font-medium`}
                  >
                    <option value="">Select budget range</option>
                    <option value="under-50k">💰 Under ₹50,000</option>
                    <option value="50k-100k">💎 ₹50,000 - ₹1,00,000</option>
                    <option value="100k-250k">👑 ₹1,00,000 - ₹2,50,000</option>
                    <option value="250k-500k">✨ ₹2,50,000 - ₹5,00,000</option>
                    <option value="above-500k">💫 Above ₹5,00,000</option>
                    <option value="flexible">🤝 Flexible</option>
                  </select>
                </div>
              </div>

              {/* Separator */}
              <div className={`${theme === 'gold' ? 'border-amber-200' : 'border-slate-200'} border-t`}></div>

              {/* Design Description */}
              <div className="space-y-3">
                <Label className={`text-lg font-medium ${
                  theme === 'gold' ? 'text-amber-900' : 'text-slate-900'
                }`}>
                  Design Description *
                </Label>
                <Textarea
                  placeholder="Describe your dream jewelry piece in detail. Include style, inspiration, colors, stones, patterns, or any specific elements you envision..."
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className={`min-h-[120px] border-2 ${
                    theme === 'gold'
                      ? 'border-amber-200 focus:ring-amber-400 focus:border-amber-400 text-amber-900'
                      : 'border-slate-200 focus:ring-slate-400 focus:border-slate-400 text-slate-900'
                  } rounded-lg bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 transition-all duration-300 resize-none`}
                  required
                />
                <div className="space-y-2">
                  <Label className={`${theme === 'gold' ? 'text-amber-800' : 'text-slate-800'} text-sm font-medium`}>
                    ✨ Popular Design Inspirations:
                  </Label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Vintage', 'Modern', 'Traditional', 'Minimalist', 'Bohemian', 
                      'Art Deco', 'Nature-inspired', 'Geometric', 'Classic', 'Statement'
                    ].map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className={`cursor-pointer ${
                          theme === 'gold'
                            ? 'border-amber-300 text-amber-700 hover:bg-amber-100 hover:border-amber-400'
                            : 'border-slate-300 text-slate-700 hover:bg-slate-100 hover:border-slate-400'
                        } transition-all duration-200 px-3 py-1 text-sm font-medium`}
                        onClick={() => {
                          const currentDesc = formData.description;
                          if (!currentDesc.includes(tag)) {
                            handleInputChange('description', currentDesc ? `${currentDesc}, ${tag}` : tag);
                          }
                        }}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Separator */}
              <div className={`${theme === 'gold' ? 'border-amber-200' : 'border-slate-200'} border-t`}></div>

              {/* Reference Photos */}
              <div className="space-y-4">
                <Label className={`text-lg font-medium ${
                  theme === 'gold' ? 'text-amber-900' : 'text-slate-900'
                }`}>
                  📸 Reference Photos (Optional)
                </Label>
                <div className="flex flex-col items-center justify-center">
                  <label htmlFor="photo-upload" className={`cursor-pointer flex flex-col items-center justify-center w-full h-32 border-2 border-dashed ${
                    theme === 'gold'
                      ? 'border-amber-300 hover:border-amber-400 bg-amber-50/50'
                      : 'border-slate-300 hover:border-slate-400 bg-slate-50/50'
                  } rounded-lg transition-colors duration-300`}>
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className={`w-8 h-8 mb-3 ${
                        theme === 'gold' ? 'text-amber-500' : 'text-slate-500'
                      }`} />
                      <p className={`text-sm font-medium ${
                        theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
                      }`}>
                        Click to upload reference photos
                      </p>
                      <p className={`text-xs ${
                        theme === 'gold' ? 'text-amber-500' : 'text-slate-500'
                      }`}>
                        PNG, JPG, JPEG up to 10MB each
                      </p>
                    </div>
                  </label>
                  <input
                    id="photo-upload"
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                    disabled={uploadedPhotos.length >= 5}
                  />
                </div>
                {photoUrls.length > 0 && (
                  <div className="space-y-3 w-full">
                    <Label className={`${theme === 'gold' ? 'text-amber-800' : 'text-slate-800'} text-md font-medium`}>
                      Uploaded Photos ({uploadedPhotos.length}/5):
                    </Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {photoUrls.map((url, index) => (
                        <div key={index} className="relative group">
                          <button type="button" onClick={() => setPreviewUrl(url)} className="block w-full">
                            <img
                              src={url}
                              alt={`Reference ${index + 1}`}
                              className="w-full h-32 object-cover rounded-lg shadow-md"
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => removePhoto(index)}
                            className={`absolute top-2 right-2 p-1 rounded-full ${
                              theme === 'gold'
                                ? 'bg-red-500 hover:bg-red-600'
                                : 'bg-red-600 hover:bg-red-700'
                            } text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200`}
                          >
                            <X className="w-4 h-4" />
                          </button>
                          <div className={`absolute bottom-2 left-2 px-2 py-1 text-xs font-medium ${
                            theme === 'gold'
                              ? 'bg-amber-500 text-white'
                              : 'bg-slate-600 text-white'
                          } rounded`}>
                            {uploadedPhotos[index]?.name.substring(0, 15)}...
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {/* Image Preview Dialog */}
                <Dialog open={!!previewUrl} onOpenChange={(open) => !open && setPreviewUrl(null)}>
                  <DialogContent className="max-w-3xl p-2 bg-transparent border-0 shadow-none">
                    {previewUrl && (
                      <img src={previewUrl} alt="Preview" className="w-full h-auto rounded-lg" />
                    )}
                  </DialogContent>
                </Dialog>
                <div className={`${
                  theme === 'gold' ? 'bg-amber-50 border-amber-200' : 'bg-slate-50 border-slate-200'
                } mt-2 p-4 rounded-lg border`}>
                  <p className={`${theme === 'gold' ? 'text-amber-700' : 'text-slate-700'} text-sm`}>
                    💡 <strong>Tip:</strong> Upload photos of jewelry styles, inspirations, or sketches that represent your vision.
                    This helps our designers understand your preferences better!
                  </p>
                </div>
              </div>

              {/* Separator */}
              <div className={`${theme === 'gold' ? 'border-amber-200' : 'border-slate-200'} border-t`}></div>

              {/* Special Requirements */}
              <div className="space-y-3">
                <Label className={`text-lg font-medium ${
                  theme === 'gold' ? 'text-amber-900' : 'text-slate-900'
                }`}>
                  Special Requirements
                </Label>
                <Textarea
                  placeholder="Any special requirements? Size specifications, allergies, timeline, or specific gemstones..."
                  value={formData.special_requirements}
                  onChange={(e) => handleInputChange('special_requirements', e.target.value)}
                  className={`min-h-[100px] border-2 ${
                    theme === 'gold'
                      ? 'border-amber-200 focus:ring-amber-400 focus:border-amber-400 text-amber-900'
                      : 'border-slate-200 focus:ring-slate-400 focus:border-slate-400 text-slate-900'
                  } rounded-lg bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 transition-all duration-300 resize-none`}
                />
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className={`shadow-xl border-0 ${
            theme === 'gold'
              ? 'bg-gradient-to-br from-white to-teal-50'
              : 'bg-gradient-to-br from-white to-slate-50'
          } hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1`}>
            <CardHeader className={`${
              theme === 'gold'
                ? 'bg-gradient-to-r from-teal-100 to-cyan-100'
                : 'bg-gradient-to-r from-slate-100 to-gray-100'
            } rounded-t-lg`}>
              <CardTitle className={`flex items-center gap-3 text-2xl ${
                theme === 'gold' ? 'text-teal-800' : 'text-slate-800'
              }`}>
                <Send className={`w-6 h-6 ${
                  theme === 'gold' ? 'text-teal-600' : 'text-slate-600'
                }`} />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-3">
                <Label htmlFor="phone" className={`text-lg font-medium ${
                  theme === 'gold' ? 'text-teal-900' : 'text-slate-900'
                }`}>
                  📱 Phone Number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={formData.contact_phone}
                  onChange={(e) => handleInputChange('contact_phone', e.target.value)}
                  className={`border-2 ${
                    theme === 'gold'
                      ? 'border-teal-200 focus:ring-teal-400 focus:border-teal-400 text-teal-900'
                      : 'border-slate-200 focus:ring-slate-400 focus:border-slate-400 text-slate-900'
                  } rounded-lg bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 transition-all duration-300 h-12`}
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="contact-time" className={`text-lg font-medium ${
                  theme === 'gold' ? 'text-teal-900' : 'text-slate-900'
                }`}>
                  ⏰ Preferred Contact Time
                </Label>
                <select
                  id="contact-time"
                  className={`w-full px-4 py-3 border-2 ${
                    theme === 'gold'
                      ? 'border-teal-200 focus:ring-teal-400 focus:border-teal-400 text-teal-900'
                      : 'border-slate-200 focus:ring-slate-400 focus:border-slate-400 text-slate-900'
                  } rounded-lg bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 transition-all duration-300 font-medium`}
                  value={formData.preferred_contact_time}
                  onChange={(e) => handleInputChange('preferred_contact_time', e.target.value)}
                >
                  <option value="">Select preferred time</option>
                  <option value="morning">🌅 Morning (9AM - 12PM)</option>
                  <option value="afternoon">☀️ Afternoon (12PM - 5PM)</option>
                  <option value="evening">🌆 Evening (5PM - 8PM)</option>
                  <option value="anytime">🕐 Anytime</option>
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="text-center space-y-6 pt-8">
            <Button
              type="submit"
              disabled={isSubmitting}
              className={`w-full md:w-auto px-12 py-4 text-lg font-semibold ${
                theme === 'gold'
                  ? 'bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700'
                  : 'bg-gradient-to-r from-slate-600 to-gray-600 hover:from-slate-700 hover:to-gray-700'
              } !text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed rounded-lg`}
            >
              <Send className="w-5 h-5 mr-3 text-white" />
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Submitting Request...
                </>
              ) : (
                <span className="!text-white">Submit Design Request ✨</span>
              )}
            </Button>
            
            <div className={`${
              theme === 'gold'
                ? 'bg-gradient-to-r from-amber-100 to-yellow-100 border-amber-200'
                : 'bg-gradient-to-r from-slate-100 to-gray-100 border-slate-200'
            } p-6 rounded-xl border`}>
              <p className={`${
                theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
              } font-medium flex items-center justify-center gap-2`}>
                <Star className={`w-5 h-5 ${
                  theme === 'gold' ? 'text-amber-600' : 'text-slate-600'
                }`} />
                * Required fields. We'll get back to you within 24 hours with a detailed consultation.
                <Star className={`w-5 h-5 ${
                  theme === 'gold' ? 'text-amber-600' : 'text-slate-600'
                }`} />
              </p>
            </div>
          </div>
        </form>
      </div>

      <Footer />
    </div>
  );
};

export default CustomDesign;