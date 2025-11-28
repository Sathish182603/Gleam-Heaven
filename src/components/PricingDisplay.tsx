import { useState, useEffect } from 'react';
import { useTheme } from '@/hooks/useTheme';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Percent, Zap, Gift, Sparkles, Info, Package } from 'lucide-react';

interface PricingSetting {
  id: string;
  setting_name: string;
  setting_value: number;
  setting_type: string;
  description: string;
  is_active: boolean;
}

const PricingDisplay = () => {
  const { theme } = useTheme();
  const [pricingSettings, setPricingSettings] = useState<PricingSetting[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPricingData();

    // Subscribe to real-time pricing settings updates
    const channel = supabase
      .channel('pricing_display_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'pricing_settings' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setPricingSettings((prev) => [...prev, payload.new as any]);
          } else if (payload.eventType === 'UPDATE') {
            setPricingSettings((prev) =>
              prev.map((s) => (s.id === (payload.new as any).id ? (payload.new as any) : s))
            );
          } else if (payload.eventType === 'DELETE') {
            setPricingSettings((prev) => prev.filter((s) => s.id !== (payload.old as any).id));
          }
        }
      )
      .subscribe();

    return () => {
      channel.unsubscribe();
    };
  }, []);

  const fetchPricingData = async () => {
    try {
      // Fetch pricing settings
      const { data: pricingData } = await supabase
        .from('pricing_settings')
        .select('*')
        .eq('is_active', true)
        .order('setting_name');

      if (pricingData) setPricingSettings(pricingData);
    } catch (error) {
      console.error('Error fetching pricing data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSetting = (settingName: string) => {
    const direct = pricingSettings.find((s) => s.setting_name === settingName)?.setting_value;
    if (direct != null) return Number(direct);
    // Fallback for older keys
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

  const getSettingDescription = (settingName: string) => {
    return pricingSettings.find(setting => setting.setting_name === settingName)?.description || '';
  };

  if (loading) {
    return (
      <div className={`animate-pulse p-8 rounded-2xl ${
        theme === 'gold' 
          ? 'bg-gradient-to-br from-amber-50 to-yellow-50' 
          : 'bg-gradient-to-br from-slate-50 to-gray-50'
      }`}>
        <div className="h-6 w-32 bg-gray-300 rounded mb-4"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-24 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <section
      data-theme-pattern={theme}
      className={`pricing-section pricing-pattern-section px-4 pt-16 pb-10 relative overflow-hidden ${
        theme === 'gold' 
          ? 'bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50' 
          : 'bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50'
      } mt-2 sm:mt-4 md:mt-6 lg:mt-8 xl:mt-10 mb-16 sm:mb-20 lg:mb-24`}
    >
      {/* Floating Particles */}
      <div className="floating-particles z-[2]">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="particle"></div>
        ))}
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2
            className={`text-3xl md:text-4xl font-luxury mb-4 ${
              theme === 'gold' ? 'text-amber-950' : 'text-slate-900'
            }`}
          >
            <Sparkles className={`floating-icon inline-block mr-3 h-8 w-8 ${
              theme === 'gold' ? 'text-amber-950' : 'text-slate-900'
            }`} />
            Current Pricing & Offers
          </h2>
          <p
            className={`text-lg font-elegant ${
              theme === 'gold' ? 'text-amber-800' : 'text-slate-700'
            }`}
          >
            Transparent pricing with live rates and exclusive discounts
          </p>
        </div>

        {/* Wastage Costs Section */}
        <div className="mb-12">
          <h3
            className={`text-xl font-luxury mb-6 flex items-center ${
              theme === 'gold' ? 'text-amber-900' : 'text-slate-900'
            }`}
          >
            <Info className="floating-icon mr-2 h-6 w-6" />
            Wastage Costs
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8">
            <Card
              className={`creative-card metallic-card-gold backdrop-blur-sm border-2 shadow-lg transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 ease-out`}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className={`text-lg font-luxury ${
                      theme === 'gold' ? 'text-amber-900' : 'text-amber-800'
                    }`}>
                      Gold Wastage
                    </h4>
                    <p className={`text-sm font-elegant ${
                      theme === 'gold' ? 'text-amber-800' : 'text-amber-700'
                    }`}>
                      {getSettingDescription('wastage_cost_gold')}
                    </p>
                  </div>
                  <div className={`text-2xl font-luxury font-bold ${
                    theme === 'gold' ? 'text-amber-900' : 'text-amber-800'
                  }`}>
                    {getSetting('wastage_cost_gold')}%
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card
              className={`creative-card metallic-card-silver backdrop-blur-sm border-2 shadow-lg transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 ease-out`}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className={`text-lg font-luxury ${
                      theme === 'gold' ? 'text-slate-900' : 'text-slate-800'
                    }`}>
                      Silver Wastage
                    </h4>
                    <p className={`text-sm font-elegant ${
                      theme === 'gold' ? 'text-slate-800' : 'text-slate-700'
                    }`}>
                      {getSettingDescription('wastage_cost_silver')}
                    </p>
                  </div>
                  <div className={`text-2xl font-luxury font-bold ${
                    theme === 'gold' ? 'text-slate-900' : 'text-slate-800'
                  }`}>
                    {getSetting('wastage_cost_silver')}%
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className={`${theme === 'gold' ? 'divider-metallic' : 'divider-metallic-silver'} mt-10`}></div>
        </div>

        {/* Discounts Section */}
        <div>
          <h3
            className={`text-xl font-luxury mb-6 flex items-center ${
              theme === 'gold' ? 'text-amber-900' : 'text-slate-900'
            }`}
          >
            <Gift className="floating-icon mr-2 h-6 w-6" />
            Current Offers & Discounts
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <Card
              className={`creative-card ${
                theme === 'gold' ? 'metallic-card-gold' : 'metallic-card-silver'
              } backdrop-blur-sm border-2 shadow-lg transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 ease-out`}
            >
              <CardContent className="p-6 text-center">
                <Percent className={`floating-icon h-8 w-8 mx-auto mb-3 ${
                  theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
                }`} />
                <h4 className={`text-lg font-luxury ${
                  theme === 'gold' ? 'text-amber-900' : 'text-slate-900'
                }`}>
                  Regular Discount
                </h4>
                <div className={`text-3xl font-luxury font-bold my-2 ${
                  theme === 'gold' ? 'text-amber-900' : 'text-slate-900'
                }`}>
                  {getSetting('regular_discount_rate')}%
                </div>
                <p className={`text-sm font-elegant ${
                  theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
                }`}>
                  On all regular purchases
                </p>
              </CardContent>
            </Card>

            <Card
              className={`creative-card ${
                theme === 'gold' ? 'metallic-card-gold' : 'metallic-card-silver'
              } backdrop-blur-sm border-2 shadow-lg transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 ease-out`}
            >
              <CardContent className="p-6 text-center">
                <Zap className={`floating-icon h-8 w-8 mx-auto mb-3 ${
                  theme === 'gold' ? 'text-yellow-700' : 'text-gray-700'
                }`} />
                <h4 className={`text-lg font-luxury ${
                  theme === 'gold' ? 'text-yellow-900' : 'text-gray-900'
                }`}>
                  Special Offer
                </h4>
                <div className={`text-3xl font-luxury font-bold my-2 ${
                  theme === 'gold' ? 'text-yellow-900' : 'text-gray-900'
                }`}>
                  {getSetting('special_discount_rate')}%
                </div>
                <Badge variant="destructive" className="animate-pulse">
                  Limited Time
                </Badge>
              </CardContent>
            </Card>

            <Card
              className={`creative-card ${
                theme === 'gold' ? 'metallic-card-gold' : 'metallic-card-silver'
              } backdrop-blur-sm border-2 shadow-lg transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 ease-out`}
            >
              <CardContent className="p-6 text-center">
                <Package className={`floating-icon h-8 w-8 mx-auto mb-3 ${
                  theme === 'gold' ? 'text-orange-700' : 'text-zinc-700'
                }`} />
                <h4 className={`text-lg font-luxury ${
                  theme === 'gold' ? 'text-orange-900' : 'text-zinc-900'
                }`}>
                  Bulk Order
                </h4>
                <div className={`text-3xl font-luxury font-bold my-2 ${
                  theme === 'gold' ? 'text-orange-900' : 'text-zinc-900'
                }`}>
                  {getSetting('bulk_discount_rate')}%
                </div>
                <p className={`text-sm font-elegant ${
                  theme === 'gold' ? 'text-orange-700' : 'text-zinc-700'
                }`}>
                  Orders above ₹{getSetting('bulk_discount_threshold').toLocaleString('en-IN')}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

          {/* Footer Note */}
          <div className="text-center mt-12">
            <p className={`text-sm font-elegant italic ${
              theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
            }`}>
              * All prices are updated in real-time. Discounts are applicable as per terms and conditions.
            </p>
          </div>
        </div>
      </section>
  );
};

export default PricingDisplay;