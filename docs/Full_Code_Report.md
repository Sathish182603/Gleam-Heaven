# Gleam-Heaven Full Code Report

Generated on: 2025-11-12T18:47:12.994Z\n\nThis report includes the complete frontend code and backend/database artifacts present in the repository.

## Frontend

### eslint.config.js

```javascript
import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["dist"] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
      "@typescript-eslint/no-unused-vars": "off",
    },
  },
);

```

### index.html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Gleam-Heaven</title>
    <meta name="description" content="Discover Gleam-Heaven's exquisite collection of handcrafted Indian jewelry. From gold rings to silver necklaces, each piece celebrates timeless elegance and exceptional craftsmanship." />
    <meta name="author" content="Gleam-Heaven" />

    <meta property="og:title" content="Gleam-Heaven" />
    <meta property="og:description" content="Discover Gleam-Heaven's exquisite collection of handcrafted Indian jewelry. From gold rings to silver necklaces, each piece celebrates timeless elegance and exceptional craftsmanship." />
    <meta property="og:type" content="website" />
    <meta property="og:image" content="" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@lovable_dev" />
    <meta name="twitter:image" content="" />
  </head>

  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

```

### package.json

```json
{
  "name": "vite_react_shadcn_ts",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "build:dev": "vite build --mode development",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "@hookform/resolvers": "^3.10.0",
    "@radix-ui/react-accordion": "^1.2.11",
    "@radix-ui/react-alert-dialog": "^1.1.14",
    "@radix-ui/react-aspect-ratio": "^1.1.7",
    "@radix-ui/react-avatar": "^1.1.10",
    "@radix-ui/react-checkbox": "^1.3.2",
    "@radix-ui/react-collapsible": "^1.1.11",
    "@radix-ui/react-context-menu": "^2.2.15",
    "@radix-ui/react-dialog": "^1.1.14",
    "@radix-ui/react-dropdown-menu": "^2.1.15",
    "@radix-ui/react-hover-card": "^1.1.14",
    "@radix-ui/react-label": "^2.1.7",
    "@radix-ui/react-menubar": "^1.1.15",
    "@radix-ui/react-navigation-menu": "^1.2.13",
    "@radix-ui/react-popover": "^1.1.14",
    "@radix-ui/react-progress": "^1.1.7",
    "@radix-ui/react-radio-group": "^1.3.7",
    "@radix-ui/react-scroll-area": "^1.2.9",
    "@radix-ui/react-select": "^2.2.5",
    "@radix-ui/react-separator": "^1.1.7",
    "@radix-ui/react-slider": "^1.3.5",
    "@radix-ui/react-slot": "^1.2.3",
    "@radix-ui/react-switch": "^1.2.5",
    "@radix-ui/react-tabs": "^1.1.12",
    "@radix-ui/react-toast": "^1.2.14",
    "@radix-ui/react-toggle": "^1.1.9",
    "@radix-ui/react-toggle-group": "^1.1.10",
    "@radix-ui/react-tooltip": "^1.2.7",
    "@supabase/supabase-js": "^2.57.4",
    "@tanstack/react-query": "^5.83.0",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "cmdk": "^1.1.1",
    "date-fns": "^3.6.0",
    "embla-carousel-react": "^8.6.0",
    "input-otp": "^1.4.2",
    "lucide-react": "^0.462.0",
    "next-themes": "^0.3.0",
    "react": "^18.3.1",
    "react-day-picker": "^8.10.1",
    "react-dom": "^18.3.1",
    "react-hook-form": "^7.61.1",
    "react-resizable-panels": "^2.1.9",
    "react-router-dom": "^6.30.1",
    "recharts": "^2.15.4",
    "sonner": "^1.7.4",
    "tailwind-merge": "^2.6.0",
    "tailwindcss-animate": "^1.0.7",
    "vaul": "^0.9.9",
    "zod": "^3.25.76"
  },
  "devDependencies": {
    "@eslint/js": "^9.32.0",
    "@tailwindcss/typography": "^0.5.16",
    "@types/node": "^22.16.5",
    "@types/react": "^18.3.23",
    "@types/react-dom": "^18.3.7",
    "@vitejs/plugin-react-swc": "^3.11.0",
    "autoprefixer": "^10.4.21",
    "eslint": "^9.32.0",
    "eslint-plugin-react-hooks": "^5.2.0",
    "eslint-plugin-react-refresh": "^0.4.20",
    "globals": "^15.15.0",
    "lovable-tagger": "^1.1.9",
    "postcss": "^8.5.6",
    "tailwindcss": "^3.4.17",
    "typescript": "^5.8.3",
    "typescript-eslint": "^8.38.0",
    "vite": "^5.4.19"
  }
}

```

### postcss.config.js

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

```

### src/App.css

```css
#root {
  max-width: 1280px;
  margin: 0 auto;
  padding: 2rem;
  text-align: center;
}

.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.react:hover {
  filter: drop-shadow(0 0 2em #61dafbaa);
}

@keyframes logo-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: no-preference) {
  a:nth-of-type(2) .logo {
    animation: logo-spin infinite 20s linear;
  }
}

.card {
  padding: 2em;
}

.read-the-docs {
  color: #888;
}

```

### src/App.tsx

```ts
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { ThemeProvider } from "@/hooks/useTheme";
import { CartProvider } from "@/hooks/useCart";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Profile from "./pages/Profile";
import Rings from "./pages/Rings";
import Necklaces from "./pages/Necklaces";
import Earrings from "./pages/Earrings";
import Admin from "./pages/Admin";
import AdminSetup from "./pages/AdminSetup";
import AdminManagement from "./pages/AdminManagement";
import Cart from "./pages/Cart";
import OurStory from "./pages/OurStory";
import CustomDesign from "./pages/CustomDesign";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const Layout = () => {
  return (
    <div>
      <Outlet />
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <ThemeProvider>
        <CartProvider>
          <QueryClientProvider client={queryClient}>
            <TooltipProvider>
              <BrowserRouter>
                <Routes>
                  <Route path="/" element={<Layout />}>
                    <Route index element={<Index />} />
                    <Route path="auth" element={<Auth />} />
                    <Route path="profile" element={<Profile />} />
                    <Route path="rings" element={<Rings />} />
                    <Route path="necklaces" element={<Necklaces />} />
                    <Route path="earrings" element={<Earrings />} />
                    <Route path="admin" element={<Admin />} />
                    <Route path="admin-setup" element={<AdminSetup />} />
                    <Route path="admin-management" element={<AdminManagement />} />
                    <Route path="cart" element={<Cart />} />
                    <Route path="our-story" element={<OurStory />} />
                    <Route path="custom-design" element={<CustomDesign />} />
                    <Route path="*" element={<NotFound />} />
                  </Route>
                </Routes>
              </BrowserRouter>
              <Toaster />
              <Sonner />
            </TooltipProvider>
          </QueryClientProvider>
        </CartProvider>
      </ThemeProvider>
    </AuthProvider>
  );
};

export default App;
```

### src/components/About.tsx

```ts
import { Award, Users, Gem, Clock } from "lucide-react";
import { useTheme } from '@/hooks/useTheme';
import { Button } from "@/components/ui/button";
import { useNavigate } from 'react-router-dom';

const features = [
  {
    icon: Gem,
    title: "Premium Quality",
    description: "Only the finest materials and gemstones make their way into our collections.",
  },
  {
    icon: Award,
    title: "Master Craftsmanship",
    description: "Each piece is meticulously crafted by our skilled artisans with decades of experience.",
  },
  {
    icon: Users,
    title: "Personal Service",
    description: "Our dedicated team provides personalized consultation for every customer.",
  },
  {
    icon: Clock,
    title: "Timeless Design",
    description: "Creating pieces that transcend trends and remain beautiful for generations.",
  },
];

const About = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-navy mb-6">
              Our Legacy of
              <span className={`block ${theme === 'gold' ? 'text-amber-600' : 'text-slate-600'}`}>Excellence</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              For over 25 years, Lumière has been creating extraordinary jewelry pieces 
              that celebrate life's most precious moments. Our commitment to exceptional 
              craftsmanship and timeless design has made us a trusted name in luxury jewelry.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Every piece in our collection tells a story of passion, precision, and 
              artistic vision. From engagement rings that symbolize eternal love to 
              statement necklaces that capture individual style, we create jewelry 
              that becomes part of your personal legacy.
            </p>
            <Button 
              className={`px-8 py-3 text-lg font-semibold rounded-lg transition-all duration-300 text-white hover:text-white ${theme === 'gold' ? 'bg-amber-600 hover:bg-amber-700 border-amber-700' : 'bg-slate-600 hover:bg-slate-700 border-slate-700'}`}
              onClick={() => navigate('/our-story')}
            >
              Discover Our Story
            </Button>
          </div>

          {/* Features Grid */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="text-center group">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full group-hover:scale-110 transition-all duration-300 mb-4 ${
                    theme === 'gold' 
                      ? 'bg-amber-100 group-hover:bg-amber-600' 
                      : 'bg-slate-100 group-hover:bg-slate-600'
                  }`}>
                    <feature.icon className={`h-8 w-8 transition-colors duration-300 ${
                      theme === 'gold'
                        ? 'text-amber-600 group-hover:text-white'
                        : 'text-slate-600 group-hover:text-white'
                    }`} />
                  </div>
                  <h3 className="text-lg font-playfair font-semibold text-navy mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 pt-20 border-t border-border">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className={`text-4xl font-playfair font-bold mb-2 ${
                theme === 'gold' ? 'text-amber-600' : 'text-slate-600'
              }`}>25+</div>
              <div className="text-muted-foreground">Years of Excellence</div>
            </div>
            <div>
              <div className={`text-4xl font-playfair font-bold mb-2 ${
                theme === 'gold' ? 'text-amber-600' : 'text-slate-600'
              }`}>10K+</div>
              <div className="text-muted-foreground">Happy Customers</div>
            </div>
            <div>
              <div className={`text-4xl font-playfair font-bold mb-2 ${
                theme === 'gold' ? 'text-amber-600' : 'text-slate-600'
              }`}>500+</div>
              <div className="text-muted-foreground">Unique Designs</div>
            </div>
            <div>
              <div className={`text-4xl font-playfair font-bold mb-2 ${
                theme === 'gold' ? 'text-amber-600' : 'text-slate-600'
              }`}>99%</div>
              <div className="text-muted-foreground">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
```

### src/components/FeaturedProducts.tsx

```ts
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingCart, Eye, Plus } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/hooks/useTheme";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { useState } from "react";

const products = [
  // Gold Collection
  {
    id: "1",
    name: "Classic Gold Ring",
    price: 125000, // ₹1,25,000
    originalPrice: 150000, // ₹1,50,000
    image: "/src/assets/ring-diamond.jpg",
    category: "Rings",
    rating: 5,
    isNew: true,
    metal_type: "gold",
    weight_grams: 8.5,
    price_per_gram: 14700,
  },
  {
    id: "2", 
    name: "Golden Elegance Necklace",
    price: 157500, // ₹1,57,500
    image: "/src/assets/necklace-gold.jpg",
    category: "Necklaces",
    rating: 5,
    isBestseller: true,
    metal_type: "gold",
    weight_grams: 25.0,
    price_per_gram: 6300,
  },
  {
    id: "3",
    name: "Gold Pearl Earrings", 
    price: 74500, // ₹74,500
    image: "/src/assets/earrings-pearl.jpg",
    category: "Earrings",
    rating: 5,
    metal_type: "gold",
    weight_grams: 8.5,
    price_per_gram: 8765,
  },
  {
    id: "4",
    name: "Vintage Gold Band",
    price: 107500, // ₹1,07,500
    image: "/src/assets/ring-diamond.jpg",
    category: "Rings", 
    rating: 5,
    metal_type: "gold",
    weight_grams: 4.8,
    price_per_gram: 22400,
  },
  // Silver Collection
  {
    id: "5",
    name: "Elegant Silver Ring",
    price: 18500, // ₹18,500
    image: "/src/assets/ring-diamond.jpg",
    category: "Rings",
    rating: 5,
    isNew: true,
    metal_type: "silver",
    weight_grams: 6.2,
    price_per_gram: 2980,
  },
  {
    id: "6",
    name: "Silver Chain Necklace",
    price: 22500, // ₹22,500
    image: "/src/assets/necklace-gold.jpg",
    category: "Necklaces",
    rating: 5,
    isBestseller: true,
    metal_type: "silver",
    weight_grams: 18.0,
    price_per_gram: 1250,
  },
  {
    id: "7",
    name: "Silver Pearl Earrings",
    price: 12500, // ₹12,500
    image: "/src/assets/earrings-pearl.jpg",
    category: "Earrings",
    rating: 5,
    metal_type: "silver",
    weight_grams: 4.2,
    price_per_gram: 2980,
  },
  {
    id: "8",
    name: "Classic Silver Band",
    price: 15200, // ₹15,200
    image: "/src/assets/ring-diamond.jpg",
    category: "Rings",
    rating: 5,
    metal_type: "silver",
    weight_grams: 5.1,
    price_per_gram: 2980,
  },
  {
    id: "9",
    name: "Gold Traditional Bracelet",
    price: 89500, // ₹89,500
    image: "/src/assets/necklace-gold.jpg",
    category: "Bracelets",
    rating: 5,
    isLimited: true,
    metal_type: "gold",
    weight_grams: 12.5,
    price_per_gram: 7160,
  },
  {
    id: "10",
    name: "Silver Traditional Bracelet",
    price: 18500, // ₹18,500
    image: "/src/assets/earrings-pearl.jpg",
    category: "Bracelets",
    rating: 5,
    metal_type: "silver",
    weight_grams: 6.2,
    price_per_gram: 2980,
  },
];

const FeaturedProducts = () => {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { theme } = useTheme();
  const [likedProducts, setLikedProducts] = useState<Set<string>>(new Set());

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleLike = async (productId: string) => {
    console.log('Like button clicked for product:', productId);
    
    if (!user) {
      console.log('User not signed in');
      toast({
        title: "Please sign in",
        description: "You need to be signed in to like products.",
        variant: "destructive",
      });
      return;
    }

    try {
      const isLiked = likedProducts.has(productId);
      console.log('Is liked:', isLiked);
      
      if (isLiked) {
        // Remove from likes
        console.log('Removing from likes...');
        const { error } = await supabase
          .from('likes')
          .delete()
          .eq('user_id', user.id)
          .eq('product_id', productId);
        
        if (error) throw error;
        
        setLikedProducts(prev => {
          const newSet = new Set(prev);
          newSet.delete(productId);
          return newSet;
        });
        
        toast({
          title: "Removed from Favorites",
          description: "Product removed from your favorites.",
        });
      } else {
        // Add to likes
        console.log('Adding to likes...');
        const { error } = await supabase
          .from('likes')
          .insert({
            user_id: user.id,
            product_id: productId,
          });
        
        if (error) throw error;
        
        setLikedProducts(prev => new Set(prev).add(productId));
        
        toast({
          title: "Added to Favorites",
          description: "Product added to your favorites.",
        });
      }
    } catch (error) {
      console.error('Error toggling like:', error);
      toast({
        title: "Error",
        description: "Failed to update favorites. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleAddToCart = async (product: any) => {
    console.log('Add to cart button clicked for product:', product);
    
    if (!user) {
      console.log('User not signed in for cart');
      toast({
        title: "Please sign in",
        description: "You need to be signed in to add items to cart.",
        variant: "destructive",
      });
      return;
    }

    try {
      console.log('Adding to cart...');
      await addToCart(product.id, 1);
      console.log('Successfully added to cart');
      toast({
        title: "Added to Cart",
        description: `${product.name} has been added to your cart.`,
      });
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast({
        title: "Error",
        description: "Failed to add item to cart. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <section 
      id="collections" 
      className={`py-20 ${
        theme === 'gold' 
          ? 'bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50' 
          : 'bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50'
      } relative overflow-hidden`}
    >
      {/* Floating Elements */}
      <div className="floating-elements">
        <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-amber-200 to-yellow-300 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-gradient-to-r from-slate-300 to-gray-400 rounded-full opacity-30 animate-bounce"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-gradient-to-r from-orange-200 to-amber-300 rounded-full opacity-25 animate-ping"></div>
        <div className="absolute bottom-40 right-1/3 w-14 h-14 bg-gradient-to-r from-gray-200 to-slate-300 rounded-full opacity-20 animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Enhanced Header */}
        <div className="text-center mb-20">
          <div className="inline-block">
            <h2 className={`text-5xl md:text-7xl font-luxury font-bold mb-6 text-glow ${
              theme === 'gold' 
                ? 'text-gold-text' 
                : 'text-slate-800'
            }`}>
              Gold & Silver Collection
            </h2>
            <div className="flex items-center justify-center space-x-4 mb-6">
              <div className={`w-20 h-0.5 rounded-full ${
                theme === 'gold' 
                  ? 'bg-gradient-to-r from-transparent to-gold' 
                  : 'bg-gradient-to-r from-transparent to-slate-400'
              }`}></div>
              <div className={`w-3 h-3 rounded-full ${
                theme === 'gold' ? 'bg-gold' : 'bg-slate-400'
              }`}></div>
              <div className={`w-20 h-0.5 rounded-full ${
                theme === 'gold' 
                  ? 'bg-gradient-to-l from-transparent to-gold' 
                  : 'bg-gradient-to-l from-transparent to-slate-400'
              }`}></div>
            </div>
          </div>
          <p className={`text-2xl max-w-3xl mx-auto mt-6 font-elegant ${
            theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
          }`}>
            Discover our exquisite collection of gold and silver jewelry, crafted with 
            traditional Indian techniques and modern elegance. Each piece reflects the 
            timeless beauty of precious metals.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card key={product.id} className="creative-card group glass-morphism hover:neon-glow transition-all duration-500">
              <CardContent className="p-0">
                {/* Image Container */}
                <div className="product-image-container relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Shimmer Effect */}
                  <div className="shimmer-effect"></div>
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                    {/* Metal Type Badge */}
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      product.metal_type === 'gold' 
                        ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-amber-900' 
                        : 'bg-gradient-to-r from-slate-500 to-gray-500 text-slate-100'
                    } shadow-lg`}>
                      {product.metal_type === 'gold' ? 'Gold' : 'Silver'}
                    </span>
                    {product.isNew && (
                      <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg">
                        New
                      </span>
                    )}
                    {product.isBestseller && (
                      <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg">
                        Bestseller
                      </span>
                    )}
                    {product.isLimited && (
                      <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg">
                        Limited
                      </span>
                    )}
                  </div>

                  {/* Floating Action Buttons */}
                  <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-100 group-hover:opacity-100 transition-all duration-500 z-20">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleLike(product.id);
                      }}
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 ${
                        likedProducts.has(product.id) 
                          ? 'text-red-500 bg-white/90 hover:bg-red-50' 
                          : theme === 'gold' 
                            ? 'text-amber-600 bg-white/90 hover:bg-amber-50' 
                            : 'text-slate-600 bg-white/90 hover:bg-slate-50'
                      } shadow-lg border border-white/20`}
                      title="Add to Favorites"
                    >
                      <Heart className={`h-4 w-4 ${likedProducts.has(product.id) ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        // Quick view functionality can be added here
                      }}
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 ${
                        theme === 'gold' 
                          ? 'text-amber-600 bg-white/90 hover:bg-amber-50' 
                          : 'text-slate-600 bg-white/90 hover:bg-slate-50'
                      } shadow-lg border border-white/20`}
                      title="Quick View"
                    >
                        <Eye className="h-4 w-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleAddToCart(product);
                      }}
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 ${
                        theme === 'gold' 
                          ? 'text-amber-600 bg-white/90 hover:bg-amber-50' 
                          : 'text-slate-600 bg-white/90 hover:bg-slate-50'
                      } shadow-lg border border-white/20`}
                      title="Add to Cart"
                    >
                        <ShoppingCart className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6 product-text-visible">
                  <div className={`text-sm font-medium mb-2 text-visible ${
                    theme === 'gold' ? 'text-amber-600' : 'text-slate-600'
                  }`}>
                    {product.category}
                  </div>
                  <h3 className={`text-xl font-playfair font-semibold mb-3 text-visible ${
                    theme === 'gold' ? 'text-amber-900' : 'text-slate-900'
                  }`}>
                    {product.name}
                  </h3>
                  
                  {/* Price Section */}
                  <div className="flex items-center justify-between mb-4 text-visible">
                    <div className="flex items-center space-x-2 text-visible">
                      <span className={`text-2xl font-bold text-visible ${
                        theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                      }`}>
                        {formatPrice(product.price)}
                      </span>
                      {product.originalPrice && (
                        <span className={`text-lg line-through text-visible ${
                          theme === 'gold' ? 'text-amber-400' : 'text-slate-400'
                        }`}>
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center text-visible">
                      {[...Array(product.rating)].map((_, i) => (
                        <span key={i} className={`text-sm text-visible ${
                          theme === 'gold' ? 'text-amber-400' : 'text-slate-400'
                        }`}>★</span>
                      ))}
                    </div>
                  </div>

                  {/* Weight and Price per Gram */}
                  <div className={`text-xs mb-4 text-visible ${
                    theme === 'gold' ? 'text-amber-500' : 'text-slate-500'
                  }`}>
                    Weight: {product.weight_grams}g • {formatPrice(product.price_per_gram)}/g
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button 
                      onClick={() => handleAddToCart(product)}
                      className={`flex-1 ${
                        theme === 'gold' 
                          ? 'bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-amber-900 font-semibold' 
                          : 'bg-gradient-to-r from-slate-500 to-gray-500 hover:from-slate-600 hover:to-gray-600 text-slate-100 font-semibold'
                      } transition-all duration-300 transform hover:scale-105 shadow-lg`}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                    <Button 
                      onClick={() => handleLike(product.id)}
                      variant="outline"
                      size="icon"
                      className={`${
                        likedProducts.has(product.id) 
                          ? 'text-red-500 border-red-500 hover:bg-red-50' 
                          : theme === 'gold' 
                            ? 'text-amber-600 border-amber-600 hover:bg-amber-50' 
                            : 'text-slate-600 border-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${likedProducts.has(product.id) ? 'fill-current' : ''}`} />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-16">
          <Button 
            variant="outline" 
            className={`px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
              theme === 'gold' 
                ? 'border-amber-300 text-amber-700 hover:bg-amber-50 hover:border-amber-400' 
                : 'border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400'
            }`}
          >
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
```

### src/components/Footer.tsx

```ts
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";
import { useTheme } from '@/hooks/useTheme';

const Footer = () => {
  const { theme } = useTheme();
  
  return (
  <footer className={`footer-root ${theme === 'gold' ? 'footer-bg-gold' : 'footer-bg-silver'} text-pearl`}>
      {/* Newsletter Section */}
      <div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center max-w-3xl mx-auto">
            <h3 className={`text-3xl font-playfair font-bold mb-4 ${
              theme === 'gold' ? 'footer-heading-metallic' : 'footer-heading-metallic-silver'
            }`}>
              Stay in Touch
            </h3>
            <p className="text-pearl/80 mb-8">
              Be the first to know about our latest collections, exclusive offers, 
              and jewelry care tips.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className={`flex-1 px-4 py-3 rounded-lg bg-navy-light border border-pearl/20 text-pearl placeholder-pearl/60 focus:outline-none focus:ring-2 ${
                  theme === 'gold' ? 'focus:ring-amber-400' : 'focus:ring-slate-400'
                }`}
              />
              <Button className={`${theme === 'gold' ? 'luxury-button' : 'luxury-button-silver'} px-8 py-3`}>
                Contact_Us
              </Button>
            </div>
          </div>
        </div>
        {/* Separator line below newsletter */}
        <div className={`${theme === 'gold' ? 'footer-separator' : 'footer-separator-silver'} w-full`}></div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-10 lg:gap-16 items-start content-start">
          {/* Brand */}
          <div>
            <h3 className={`text-2xl font-playfair font-bold tracking-wide mb-6 ${
              theme === 'gold' ? 'footer-heading-metallic' : 'footer-heading-metallic-silver'
            }`}>Gleam Haven</h3>
            <p className="text-pearl/80 leading-7 mb-8 max-w-md">
              Creating timeless jewelry pieces that celebrate life's most precious moments 
              for over 25 years.
            </p>
            <div className="flex space-x-4 mt-2">
              <Button
                aria-label="Follow on Facebook"
                variant="ghost"
                size="icon"
                className={`group footer-social transition-colors duration-300 border ${
                  theme === 'gold'
                    ? 'border-amber-400/40 hover:border-amber-300/60 hover:bg-amber-600/20'
                    : 'border-slate-300/35 hover:border-slate-200/60 hover:bg-slate-600/20'
                }`}
              >
                <Facebook className={`h-5 w-5 ${
                  theme === 'gold' ? 'text-amber-300 group-hover:text-white' : 'text-slate-300 group-hover:text-white'
                }`} />
              </Button>
              <Button
                aria-label="Follow on Instagram"
                variant="ghost"
                size="icon"
                className={`group footer-social transition-colors duration-300 border ${
                  theme === 'gold'
                    ? 'border-amber-400/40 hover:border-amber-300/60 hover:bg-amber-600/20'
                    : 'border-slate-300/35 hover:border-slate-200/60 hover:bg-slate-600/20'
                }`}
              >
                <Instagram className={`h-5 w-5 ${
                  theme === 'gold' ? 'text-amber-300 group-hover:text-white' : 'text-slate-300 group-hover:text-white'
                }`} />
              </Button>
              <Button
                aria-label="Follow on Twitter"
                variant="ghost"
                size="icon"
                className={`group footer-social transition-colors duration-300 border ${
                  theme === 'gold'
                    ? 'border-amber-400/40 hover:border-amber-300/60 hover:bg-amber-600/20'
                    : 'border-slate-300/35 hover:border-slate-200/60 hover:bg-slate-600/20'
                }`}
              >
                <Twitter className={`h-5 w-5 ${
                  theme === 'gold' ? 'text-amber-300 group-hover:text-white' : 'text-slate-300 group-hover:text-white'
                }`} />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`text-lg font-playfair font-semibold tracking-wide mb-6 ${
              theme === 'gold' ? 'footer-heading-metallic' : 'footer-heading-metallic-silver'
            }`}>Quick Links</h4>
            <ul className="space-y-3 leading-7">
              <li><a href="#home" className={`footer-link ${
                theme === 'gold' ? '' : 'footer-link-silver'
              } text-pearl/80 hover:text-white`}>Home</a></li>
              <li><a href="#collections" className={`footer-link ${
                theme === 'gold' ? '' : 'footer-link-silver'
              } text-pearl/80 hover:text-white`}>Collections</a></li>
              <li><a href="#rings" className={`footer-link ${
                theme === 'gold' ? '' : 'footer-link-silver'
              } text-pearl/80 hover:text-white`}>Rings</a></li>
              <li><a href="#necklaces" className={`footer-link ${
                theme === 'gold' ? '' : 'footer-link-silver'
              } text-pearl/80 hover:text-white`}>Necklaces</a></li>
              <li><a href="#earrings" className={`footer-link ${
                theme === 'gold' ? '' : 'footer-link-silver'
              } text-pearl/80 hover:text-white`}>Earrings</a></li>
              <li><a href="#about" className={`footer-link ${
                theme === 'gold' ? '' : 'footer-link-silver'
              } text-pearl/80 hover:text-white`}>About Us</a></li>
            </ul>
          </div>

          

          {/* Contact Info */}
          <div>
            <h4 className={`text-lg font-playfair font-semibold tracking-wide mb-6 ${
              theme === 'gold' ? 'footer-heading-metallic' : 'footer-heading-metallic-silver'
            }`}>Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className={`h-5 w-5 ${
                  theme === 'gold' ? 'text-amber-400' : 'text-slate-400'
                }`} />
                <span className="text-pearl/80 leading-7">123 Luxury Ave, New York, NY 10001</span>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className={`h-5 w-5 ${
                  theme === 'gold' ? 'text-amber-400' : 'text-slate-400'
                }`} />
                <span className="text-pearl/80 leading-7">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className={`h-5 w-5 ${
                  theme === 'gold' ? 'text-amber-400' : 'text-slate-400'
                }`} />
                <span className="text-pearl/80 leading-7">hello@lumiere.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar with separator above */}
      <div className="w-full">
        <div className={`${theme === 'gold' ? 'footer-separator' : 'footer-separator-silver'} w-full`}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-pearl/60 text-sm">
              © 2024 Gleam Haven. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className={`footer-link ${theme === 'gold' ? '' : 'footer-link-silver'} text-pearl/60 hover:text-white text-sm`}>
                Privacy Policy
              </a>
              <a href="#" className={`footer-link ${theme === 'gold' ? '' : 'footer-link-silver'} text-pearl/60 hover:text-white text-sm`}>
                Terms of Service
              </a>
              <a href="#" className={`footer-link ${theme === 'gold' ? '' : 'footer-link-silver'} text-pearl/60 hover:text-white text-sm`}>
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
```

### src/components/Hero.tsx

```ts
import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight, Star, TrendingUp, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from 'react-router-dom';
import { useTheme } from '@/hooks/useTheme';
import { supabase } from '@/integrations/supabase/client';
import heroImage from "@/assets/hero-jewelry.jpg";

interface MetalRate {
  metal_type: string;
  rate_per_gram: number;
}

const Hero = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [metalRates, setMetalRates] = useState<MetalRate[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Array of jewelry images for carousel - Gold and Silver focus
  const carouselImages = [
    {
      url: "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Sites-Tanishq-product-catalog/default/dwb1e62a11/images/Mia/hi-res/3025HAU.jpg?sw=480&sh=480",
      alt: "Gold Dangle Earrings"
    },
    {
      url: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=400",
      alt: "Gold Hoop Earrings"
    },
    {
      url: "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Sites-Tanishq-product-catalog/default/dwf5e206bc/images/hi-res/513319NHCAA00_1.jpg?sw=480&sh=480",
      alt: "Gold Statement Necklace"
    },
    {
      url: "https://www.zalkari.com/cdn/shop/files/ZLP-1043.jpg?v=1752233386",
      alt: "Silver Minimalist Necklace"
    },
    {
      url: "https://karatcart.com/cdn/shop/files/partnerimages_2Fa167c3f3_33027486_1.jpg?v=1726051772",
      alt: "Silver Hoop Earrings"
    }
  ];

  useEffect(() => {
    fetchMetalRates();
    
    // Auto-advance carousel every 4 seconds
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % carouselImages.length
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [carouselImages.length]);

  const fetchMetalRates = async () => {
    const { data } = await supabase
      .from('metal_rates')
      .select('metal_type, rate_per_gram')
      .order('metal_type');
    
    if (data) {
      setMetalRates(data);
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      (prevIndex + 1) % carouselImages.length
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? carouselImages.length - 1 : prevIndex - 1
    );
  };

  return (
    <section id="home" className="hero-section relative min-h-screen pt-0 flex items-center justify-center overflow-hidden">
      {/* Animated Background Shapes */}
      <div className="floating-shapes">
        <div className="shape"></div>
        <div className="shape"></div>
        <div className="shape"></div>
        <div className="shape"></div>
      </div>

      {/* Background with Enhanced Overlay */}
      <div className="absolute inset-0 z-0">
        <div className={`absolute inset-0 ${
          theme === 'gold' 
            ? 'bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50' 
            : 'bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50'
        }`}></div>
        <div className={`absolute inset-0 ${
          theme === 'gold'
            ? 'bg-gradient-to-br from-gold/10 via-transparent to-gold/5'
            : 'bg-gradient-to-br from-slate-400/10 via-transparent to-slate-400/5'
        }`}></div>
      </div>

      {/* Hero Content */}
      <div className="hero-content max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Carousel */}
          <div className="relative order-2 lg:order-1">
            <div className="relative overflow-hidden">
              {/* Main Carousel Container */}
              <div className="relative w-full h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                {/* Carousel Images */}
                <div 
                  className="flex transition-transform duration-500 ease-in-out h-full"
                  style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
                >
                  {carouselImages.map((image, index) => (
                    <div key={index} className="w-full h-full flex-shrink-0 relative">
                      <img
                        src={image.url}
                        alt={image.alt}
                        className="w-full h-full object-cover"
                        loading={index === 0 ? "eager" : "lazy"}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                      {/* Image Overlay Info */}
                      <div className="absolute bottom-4 left-4 text-white">
                        <p className="text-sm font-elegant opacity-90">{image.alt}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Navigation Arrows */}
                <button
                  onClick={prevImage}
                  className={`absolute left-4 top-1/2 transform -translate-y-1/2 z-10 p-2 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-110 ${
                    theme === 'gold' 
                      ? 'bg-amber-900/80 hover:bg-amber-800/90 text-white' 
                      : 'bg-slate-900/80 hover:bg-slate-800/90 text-white'
                  }`}
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  onClick={nextImage}
                  className={`absolute right-4 top-1/2 transform -translate-y-1/2 z-10 p-2 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-110 ${
                    theme === 'gold' 
                      ? 'bg-amber-900/80 hover:bg-amber-800/90 text-white' 
                      : 'bg-slate-900/80 hover:bg-slate-800/90 text-white'
                  }`}
                >
                  <ChevronRight className="h-6 w-6" />
                </button>

                {/* Carousel Indicators */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {carouselImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentImageIndex
                          ? theme === 'gold'
                            ? 'bg-amber-400 scale-125'
                            : 'bg-slate-300 scale-125'
                          : 'bg-white/50 hover:bg-white/70'
                      }`}
                    />
                  ))}
                </div>

                {/* Live Badge */}
                <div className="absolute top-4 right-4 z-10">
                  <div className={`px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm animate-pulse ${
                    theme === 'gold'
                      ? 'bg-amber-600/90 text-white'
                      : 'bg-slate-600/90 text-white'
                  }`}>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
                      LIVE
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Text Content */}
          <div className="text-center lg:text-left order-1 lg:order-2">
            {/* Trust Badge */}
            <div className="mb-8 flex items-center justify-center lg:justify-start space-x-3">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-5 w-5 animate-pulse ${
                    theme === 'gold' ? 'fill-gold text-gold' : 'fill-slate-400 text-slate-400'
                  }`} style={{animationDelay: `${i * 0.1}s`}} />
                ))}
              </div>
              <span className={`text-lg font-elegant ml-3 ${theme === 'gold' ? 'text-amber-900' : 'text-slate-900'}`}>
                Trusted by 10,000+ Indian families
              </span>
            </div>

            {/* Main Heading with Enhanced Typography */}
            <div className="mb-8">
              <h1 className={`text-4xl md:text-6xl lg:text-7xl font-luxury mb-4 leading-tight ${theme === 'gold' ? 'text-amber-950' : 'text-slate-950'}`}>
                <span className={`block ${theme === 'gold' ? 'text-amber-950' : 'text-slate-950'}`}>Exquisite</span>
                <span className={`block font-great-vibes text-5xl md:text-7xl lg:text-8xl mt-6 ${theme === 'gold' ? 'text-amber-800' : 'text-slate-800'}`}>
                  Indian Jewelry
                </span>
              </h1>
              
              {/* Decorative Line */}
              <div className="flex items-center justify-center lg:justify-start space-x-4 my-6">
                <div className={`w-16 h-0.5 ${
                  theme === 'gold' 
                    ? 'bg-gradient-to-r from-transparent to-gold' 
                    : 'bg-gradient-to-r from-transparent to-slate-400'
                }`}></div>
                <div className={`w-2 h-2 rounded-full ${
                  theme === 'gold' ? 'bg-gold' : 'bg-slate-400'
                }`}></div>
                <div className={`w-16 h-0.5 ${
                  theme === 'gold' 
                    ? 'bg-gradient-to-l from-transparent to-gold' 
                    : 'bg-gradient-to-l from-transparent to-slate-400'
                }`}></div>
              </div>
            </div>

            {/* Enhanced Description */}
            <p className={`text-lg md:text-xl mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-elegant ${theme === 'gold' ? 'text-amber-900' : 'text-slate-900'}`}>
              Discover our handcrafted pieces that celebrate India's rich heritage. 
              Each design tells a story of tradition, elegance, and timeless beauty.
            </p>

            {/* Enhanced Live Rates Display */}
            <div className={`mb-8 creative-card backdrop-blur-md rounded-2xl p-4 max-w-md mx-auto lg:mx-0 ${
              theme === 'gold'
                ? 'bg-amber-50/30 border border-amber-300/20'
                : 'bg-slate-100/30 border border-slate-300/20'
            }`}>
              <div className="flex items-center justify-center lg:justify-start space-x-3 mb-3">
                <TrendingUp className={`h-5 w-5 animate-bounce ${
                  theme === 'gold' ? 'text-amber-600' : 'text-slate-600'
                }`} />
                <span className={`font-luxury text-lg ${theme === 'gold' ? 'text-amber-900' : 'text-slate-900'}`}>Live Metal Rates</span>
                <Sparkles className={`h-4 w-4 animate-pulse ${
                  theme === 'gold' ? 'text-amber-600' : 'text-slate-600'
                }`} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {metalRates.map((rate) => (
                  <div key={rate.metal_type} className="text-center">
                    <div className={`font-elegant text-sm capitalize mb-1 ${theme === 'gold' ? 'text-amber-900' : 'text-slate-900'}`}>{rate.metal_type}</div>
                    <div className={`font-luxury text-lg font-bold ${theme === 'gold' ? 'text-amber-950' : 'text-slate-950'}`}>
                      ₹{rate.rate_per_gram.toLocaleString('en-IN')}/g
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Enhanced Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mb-8">
              <Button 
                className={`creative-button px-8 py-4 text-lg font-luxury rounded-full border-2 transition-all duration-300 ${theme === 'gold' ? 'bg-yellow-600 hover:bg-yellow-700 border-yellow-700 hover:border-yellow-800 text-white hover:text-white' : 'bg-slate-600 hover:bg-slate-700 border-slate-700 hover:border-slate-800 text-white hover:text-white'}`}
                onClick={() => navigate('/rings')}
              >
                Explore Collection
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline" 
                className={`border-2 px-8 py-4 text-lg font-luxury rounded-full backdrop-blur-sm transition-all duration-300 ${theme === 'gold' ? 'border-amber-700 text-amber-900 hover:bg-amber-700 hover:text-white bg-white/80' : 'border-slate-700 text-slate-950 hover:bg-slate-700 hover:text-white bg-white/90 font-bold'}`}
                onClick={() => navigate('/our-story')}
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Our Story
              </Button>
            </div>
          </div>
        </div>

        {/* Enhanced Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12">
          <div className={`creative-card text-center p-4 backdrop-blur-sm ${
            theme === 'gold' ? 'bg-amber-50/20' : 'bg-slate-100/20'
          }`}>
            <div className={`text-3xl md:text-4xl font-luxury font-bold mb-2 text-glow ${theme === 'gold' ? 'text-amber-800' : 'text-slate-800'}`}>25+</div>
            <div className={`font-elegant text-sm ${theme === 'gold' ? 'text-amber-900' : 'text-slate-900'}`}>Years of Excellence</div>
          </div>
          <div className={`creative-card text-center p-4 backdrop-blur-sm ${
            theme === 'gold' ? 'bg-amber-50/20' : 'bg-slate-100/20'
          }`}>
            <div className={`text-3xl md:text-4xl font-luxury font-bold mb-2 text-glow ${theme === 'gold' ? 'text-amber-800' : 'text-slate-800'}`}>500+</div>
            <div className={`font-elegant text-sm ${theme === 'gold' ? 'text-amber-900' : 'text-slate-900'}`}>Unique Designs</div>
          </div>
          <div className={`creative-card text-center p-4 backdrop-blur-sm ${
            theme === 'gold' ? 'bg-amber-50/20' : 'bg-slate-100/20'
          }`}>
            <div className={`text-3xl md:text-4xl font-luxury font-bold mb-2 text-glow ${theme === 'gold' ? 'text-amber-800' : 'text-slate-800'}`}>10K+</div>
            <div className={`font-elegant text-sm ${theme === 'gold' ? 'text-amber-900' : 'text-slate-900'}`}>Happy Customers</div>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className={`w-8 h-12 border-2 rounded-full flex justify-center items-start pt-2 ${theme === 'gold' ? 'border-amber-800' : 'border-slate-800'}`}>
          <div className={`w-1 h-4 rounded-full animate-pulse ${theme === 'gold' ? 'bg-amber-800' : 'bg-slate-800'}`}></div>
        </div>
        <div className={`text-sm font-elegant mt-2 ${theme === 'gold' ? 'text-amber-900' : 'text-slate-900'}`}>Scroll to explore</div>
      </div>
    </section>
  );
};

export default Hero;
```

### src/components/Navigation.tsx

```ts
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Menu, User, LogOut, Settings, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';
import { useCart } from '@/hooks/useCart';
import { supabase } from '@/integrations/supabase/client';

interface MetalRate {
  metal_type: string;
  rate_per_gram: number;
}

const Navigation = () => {
  const { user, signOut } = useAuth();
  const { theme, setTheme } = useTheme();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [metalRates, setMetalRates] = useState<MetalRate[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    fetchMetalRates();
    if (user) {
      checkAdminStatus();
    }
  }, [user]);

  const fetchMetalRates = async () => {
    const { data } = await supabase
      .from('metal_rates')
      .select('metal_type, rate_per_gram')
      .order('metal_type');
    
    if (data) {
      setMetalRates(data);
    }
  };

  const checkAdminStatus = async () => {
    if (!user) return;
    
    const { data } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id)
      .eq('role', 'admin')
      .single();
    
    setIsAdmin(!!data);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const toggleTheme = () => {
    setTheme(theme === 'gold' ? 'silver' : 'gold');
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md transition-all duration-500 ${
      theme === 'gold' 
        ? 'bg-gradient-to-r from-amber-50/95 via-white/95 to-amber-50/95 border-amber-200/60' 
        : 'bg-gradient-to-r from-slate-50/95 via-white/95 to-slate-50/95 border-slate-200/60'
    } border-b shadow-lg`}>
      {/* Decorative top border */}
      <div className={`h-1 w-full ${
        theme === 'gold'
          ? 'bg-gradient-to-r from-transparent via-amber-400 to-transparent'
          : 'bg-gradient-to-r from-transparent via-slate-400 to-transparent'
      } opacity-60`}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Left Side: Logo and Full-Width Navigation */}
          <div className="flex items-center flex-1">
            {/* Enhanced Logo */}
            <Link to="/" className={`group text-2xl font-playfair font-bold transition-all duration-500 hover:scale-105 mr-8 ${
              theme === 'gold' 
                ? 'text-transparent bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 bg-clip-text' 
                : 'text-transparent bg-gradient-to-r from-slate-700 via-slate-800 to-slate-900 bg-clip-text'
            }`}>
              <span className="relative">
                Gleam Haven
                {/* Sparkle effect */}
                <span className={`absolute -top-1 -right-2 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  theme === 'gold' ? 'text-amber-400' : 'text-slate-400'
                }`}>✨</span>
              </span>
            </Link>

            {/* Full-Width Navigation - spans across left side */}
            <div className="hidden lg:flex items-center flex-1">
              <div className={`flex items-center justify-between w-full max-w-3xl px-6 py-3 rounded-full backdrop-blur-sm ${
                theme === 'gold'
                  ? 'bg-gradient-to-r from-amber-100/50 to-yellow-100/50 border border-amber-200/40'
                  : 'bg-gradient-to-r from-slate-100/50 to-gray-100/50 border border-slate-200/40'
              } shadow-md`}>
                {[
                  { to: '/', label: 'Home', icon: '' },
                  { to: '/rings', label: 'Rings', icon: '💍' },
                  { to: '/necklaces', label: 'Necklaces', icon: '📿' },
                  { to: '/earrings', label: 'Earrings', icon: '👂' },
                  { to: '/our-story', label: 'About_Us', icon: '' }
                ].map((item, index) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`group relative px-1 py-0 text-sm font-medium rounded-full transition-all duration-300 hover:scale-105 ${
                      theme === 'gold'
                        ? 'text-amber-800 hover:text-amber-900 hover:bg-amber-200/60'
                        : 'text-slate-800 hover:text-slate-900 hover:bg-slate-200/60'
                    } hover:shadow-sm`}
                  >
                    <span className="flex items-center space-x-2">
                      <span className="text-base group-hover:animate-bounce" style={{ animationDuration: '0.6s' }}>
                        {item.icon}
                      </span>
                      <span className="relative">
                        {item.label}
                        {/* Underline effect */}
                        <span className={`absolute bottom-0 left-0 w-0 h-0.5 ${
                          theme === 'gold' ? 'bg-amber-500' : 'bg-slate-500'
                        } group-hover:w-full transition-all duration-300`}></span>
                      </span>
                    </span>
                  </Link>
                ))}
                
                {/* Design Button - Only for non-admin users */}
                {user && !isAdmin && (
                  <Link
                    to="/custom-design"
                    className={`group relative px-3 py-2 text-sm font-medium rounded-full transition-all duration-300 hover:scale-105 ${
                      theme === 'gold'
                        ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-white hover:from-amber-600 hover:to-yellow-600 shadow-sm'
                        : 'bg-gradient-to-r from-slate-500 to-gray-500 text-white hover:from-slate-600 hover:to-gray-600 shadow-sm'
                    } hover:shadow-md`}
                  >
                    <span className="flex items-center space-x-2">
                      <span className="text-base group-hover:rotate-12 transition-transform duration-300">🎨</span>
                      <span className="relative">
                        Design
                        {/* Sparkle effect */}
                        <span className="absolute -top-1 -right-2 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">✨</span>
                      </span>
                    </span>
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Enhanced Actions */}
          <div className="flex items-center space-x-3">
            {/* Creative Theme Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className={`group relative overflow-hidden px-3 py-2 rounded-full transition-all duration-500 hover:scale-110 ${
                theme === 'gold'
                  ? 'text-amber-700 hover:bg-gradient-to-r hover:from-amber-100 hover:to-yellow-100 hover:shadow-md'
                  : 'text-slate-700 hover:bg-gradient-to-r hover:from-slate-100 hover:to-gray-100 hover:shadow-md'
              }`}
            >
              <span className="flex items-center space-x-1">
                <span className="text-lg group-hover:rotate-180 transition-transform duration-500">
                  {theme === 'gold' ? '🌟' : '💎'}
                </span>
                <span className="text-xs font-medium hidden sm:inline">
                  {theme === 'gold' ? 'Gold' : 'Silver'}
                </span>
              </span>
              
              {/* Magical particles */}
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {[...Array(3)].map((_, i) => (
                  <span
                    key={i}
                    className={`absolute w-1 h-1 rounded-full ${
                      theme === 'gold' ? 'bg-amber-400' : 'bg-slate-400'
                    } animate-ping`}
                    style={{
                      top: `${20 + i * 25}%`,
                      left: `${15 + i * 30}%`,
                      animationDelay: `${i * 200}ms`,
                      animationDuration: '1s'
                    }}
                  ></span>
                ))}
              </div>
            </Button>

            {/* Enhanced Cart */}
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => navigate('/cart')}
              aria-label="Open cart"
              className={`group relative overflow-hidden p-0 rounded-full transition-all duration-300 hover:scale-110 inline-flex items-center justify-center ${
                theme === 'gold'
                  ? 'text-amber-700 hover:bg-gradient-to-r hover:from-emerald-100 hover:to-green-100 hover:shadow-md'
                  : 'text-slate-700 hover:bg-gradient-to-r hover:from-slate-100 hover:to-gray-100 hover:shadow-md'
              }`}
            >
              <span className="relative inline-flex items-center justify-center h-10 w-10">
                <ShoppingBag className="h-5 w-5 group-hover:animate-bounce" style={{ animationDuration: '0.6s' }} />
                {cartCount > 0 && (
                  <span
                    className={`absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1 rounded-full text-[10px] font-bold leading-none ring-2 ring-white/90 shadow ${
                      theme === 'gold'
                        ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white'
                        : 'bg-gradient-to-r from-slate-700 to-gray-700 text-white'
                    }`}
                  >
                    {cartCount}
                  </span>
                )}
              </span>
            </Button>

            {/* Enhanced User Menu */}
            {user ? (
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/profile')}
                  className={`group relative overflow-hidden px-3 py-2 rounded-full transition-all duration-300 hover:scale-105 ${
                    theme === 'gold'
                      ? 'text-amber-700 hover:bg-gradient-to-r hover:from-amber-100 hover:to-yellow-100 hover:shadow-md'
                      : 'text-slate-700 hover:bg-gradient-to-r hover:from-slate-100 hover:to-gray-100 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <User className="h-4 w-4 group-hover:animate-pulse" />
                    <span className="font-medium">Profile</span>
                  </div>
                </Button>
                
                {isAdmin && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate('/admin')}
                    className={`group relative overflow-hidden px-3 py-2 rounded-full transition-all duration-300 hover:scale-105 ${
                      theme === 'gold'
                        ? 'text-amber-700 hover:bg-gradient-to-r hover:from-purple-100 hover:to-indigo-100 hover:shadow-md'
                        : 'text-slate-700 hover:bg-gradient-to-r hover:from-slate-100 hover:to-gray-100 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <Settings className="h-4 w-4 group-hover:rotate-90 transition-transform duration-300" />
                      <span className="font-medium">Admin</span>
                    </div>
                    {/* Admin crown */}
                    <span className="absolute -top-1 -right-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      👑
                    </span>
                  </Button>
                )}
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleSignOut}
                  className={`group relative overflow-hidden px-3 py-2 rounded-full transition-all duration-300 hover:scale-105 ${
                    theme === 'gold'
                      ? 'text-amber-700 hover:bg-gradient-to-r hover:from-red-100 hover:to-pink-100 hover:shadow-md'
                      : 'text-slate-700 hover:bg-gradient-to-r hover:from-slate-100 hover:to-gray-100 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <LogOut className="h-4 w-4 group-hover:animate-pulse" />
                    <span className="font-medium">Sign Out</span>
                  </div>
                </Button>
              </div>
            ) : (
              <Button
                onClick={() => navigate('/auth')}
                className={`group relative overflow-hidden px-4 py-2 rounded-full font-medium transition-all duration-300 hover:scale-105 shadow-md ${
                  theme === 'gold'
                    ? 'bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700'
                    : 'bg-gradient-to-r from-slate-600 to-gray-600 hover:from-slate-700 hover:to-gray-700'
                } text-white hover:shadow-lg`}
              >
                <span className="relative z-10 flex items-center space-x-1">
                  <span>Sign In</span>
                  <span>Sign In</span>
                  <span className="group-hover:scale-110 transition-transform duration-300">→</span>
                </span>
              </Button>
            )}

            {/* Mobile Menu */}
            <Button 
              variant="ghost" 
              size="icon" 
              className={`lg:hidden group relative overflow-hidden p-3 rounded-full transition-all duration-300 hover:scale-110 ${
                theme === 'gold'
                  ? 'text-amber-700 hover:bg-gradient-to-r hover:from-amber-100 hover:to-yellow-100 hover:shadow-md'
                  : 'text-slate-700 hover:bg-gradient-to-r hover:from-slate-100 hover:to-gray-100 hover:shadow-md'
              }`}
            >
              <Menu className="h-5 w-5 group-hover:animate-pulse" />
            </Button>

            {/* Mobile Menu */}
            <Button 
              variant="ghost" 
              size="icon" 
              className={`lg:hidden group relative overflow-hidden p-3 rounded-full transition-all duration-300 hover:scale-110 ${
                theme === 'gold'
                  ? 'text-amber-700 hover:bg-gradient-to-r hover:from-amber-100 hover:to-yellow-100 hover:shadow-md'
                  : 'text-slate-700 hover:bg-gradient-to-r hover:from-slate-100 hover:to-gray-100 hover:shadow-md'
              }`}
            >
              <Menu className="h-5 w-5 group-hover:animate-pulse" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
```

### src/components/PricingDisplay.tsx

```ts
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
    return pricingSettings.find(setting => setting.setting_name === settingName)?.setting_value || 0;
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
            className={`text-3xl md:text-4xl font-luxury metallic-sheen mb-4 ${
              theme === 'gold' ? 'metallic-text-gold' : 'heading-silver-strong'
            }`}
          >
            <Sparkles className="floating-icon inline-block mr-3 h-8 w-8" />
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
                  {getSetting('regular_discount')}%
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
                  {getSetting('special_discount')}%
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
```

### src/components/ProductReviews.tsx

```ts
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, MessageCircle, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Review {
  id: string;
  rating: number;
  comment: string;
  created_at: string;
  user_id: string;
  profiles: {
    display_name: string;
  };
}

interface ProductReviewsProps {
  productId: string;
  productName: string;
}

const ProductReviews = ({ productId, productName }: ProductReviewsProps) => {
  const { user } = useAuth();
  const { theme } = useTheme();
  const { toast } = useToast();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, [productId]);

  const fetchReviews = async () => {
    try {
      // First, get reviews without join to avoid RLS issues
      const { data: reviewsData, error: reviewsError } = await supabase
        .from('reviews')
        .select(`
          id,
          rating,
          comment,
          created_at,
          user_id
        `)
        .eq('product_id', productId)
        .order('created_at', { ascending: false });

      if (reviewsError) {
        console.error('Error fetching reviews:', reviewsError);
        throw reviewsError;
      }

      if (reviewsData && reviewsData.length > 0) {
        // Fetch profile display names separately
        const reviewsWithProfiles = await Promise.all(
          reviewsData.map(async (review) => {
            try {
              const { data: profileData } = await supabase
                .from('profiles')
                .select('display_name')
                .eq('user_id', review.user_id)
                .maybeSingle();
              
              return {
                ...review,
                profiles: {
                  display_name: profileData?.display_name || 'Anonymous User'
                }
              };
            } catch (profileError) {
              console.error('Error fetching profile for review:', profileError);
              return {
                ...review,
                profiles: {
                  display_name: 'Anonymous User'
                }
              };
            }
          })
        );
        
        setReviews(reviewsWithProfiles);
      } else {
        setReviews([]);
      }
    } catch (error) {
      console.error('Error in fetchReviews:', error);
      setReviews([]);
    } finally {
      setLoading(false);
    }
  };

  const deleteReview = async (reviewId: string) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('reviews')
        .delete()
        .eq('id', reviewId)
        .eq('user_id', user.id);

      if (error) throw error;

      setReviews(prev => prev.filter(review => review.id !== reviewId));
      toast({
        title: "Success",
        description: "Review deleted successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete review",
        variant: "destructive",
      });
    }
  };

  const getAverageRating = () => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
    return sum / reviews.length;
  };

  const averageRating = getAverageRating();

  if (loading) {
    return (
      <Card className="mt-8">
        <CardContent className="p-6">
          <div className="text-center text-muted-foreground">Loading reviews...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle className={`flex items-center gap-2 ${theme === 'gold' ? 'text-gold-text' : 'text-slate-800'}`}>
          <MessageCircle className="h-5 w-5" />
          Customer Reviews
          {reviews.length > 0 && (
            <Badge variant="secondary" className="ml-2">
              {reviews.length} review{reviews.length !== 1 ? 's' : ''}
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {reviews.length === 0 ? (
          <div className={`text-center py-8 ${theme === 'gold' ? 'text-gold-text/70' : 'text-slate-500'}`}>
            <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No reviews yet for this product.</p>
            <p className="text-sm mt-2">Be the first to share your experience!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Average Rating */}
            <div className="text-center py-4 border-b border-border">
              <div className="text-3xl font-bold text-gold mb-2">
                {averageRating.toFixed(1)}
              </div>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.round(averageRating) ? 'text-yellow-500 fill-current' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <p className={`text-sm ${theme === 'gold' ? 'text-gold-text/70' : 'text-slate-500'}`}>
                Based on {reviews.length} review{reviews.length !== 1 ? 's' : ''}
              </p>
            </div>

            {/* Individual Reviews */}
            <div className="space-y-4">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className={`p-4 rounded-lg border ${
                    theme === 'gold' ? 'border-gold/20 bg-gold-accent/20' : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`font-semibold ${theme === 'gold' ? 'text-gold-text' : 'text-slate-800'}`}>
                          {review.profiles.display_name}
                        </span>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < review.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className={`text-xs ${theme === 'gold' ? 'text-gold-text/50' : 'text-slate-400'}`}>
                        {new Date(review.created_at).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                    {user && user.id === review.user_id && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => deleteReview(review.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                  <p className={`${theme === 'gold' ? 'text-gold-text/80' : 'text-slate-600'}`}>
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ProductReviews;

```

### src/components/Reviews.tsx

```ts
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent } from './ui/card';
import { Star } from 'lucide-react';

interface Review {
  id: string;
  rating: number;
  comment: string;
  created_at: string;
  profiles: {
    display_name: string;
  };
  products: {
    name: string;
    category: string;
  };
}

const Reviews = () => {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select(`
          id,
          rating,
          comment,
          created_at,
          user_id,
          product_id
        `)
        .order('created_at', { ascending: false })
        .limit(6);
      
      if (error) {
        console.error('Error fetching reviews:', error);
        return;
      }
      
      if (data) {
        // Fetch profiles and products separately with better error handling
        const reviewsWithDetails = await Promise.all(
          data.map(async (review) => {
            try {
              const [profileResult, productResult] = await Promise.all([
                supabase.from('profiles').select('display_name').eq('user_id', review.user_id).maybeSingle(),
                supabase.from('products').select('name, category').eq('id', review.product_id).maybeSingle()
              ]);
              
              return {
                ...review,
                profiles: profileResult.data || { display_name: 'Anonymous User' },
                products: productResult.data || { name: 'Product', category: 'jewelry' }
              };
            } catch (err) {
              console.error('Error fetching review details:', err);
              return {
                ...review,
                profiles: { display_name: 'Anonymous User' },
                products: { name: 'Product', category: 'jewelry' }
              };
            }
          })
        );
        
        setReviews(reviewsWithDetails);
      }
    } catch (error) {
      console.error('Error in fetchReviews:', error);
      setReviews([]);
    }
  };

  if (reviews.length === 0) {
    return null;
  }

  return (
    <section className="py-20 bg-gold-accent/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-gold-text mb-4">
            Customer Reviews
          </h2>
          <p className="text-lg text-gold-text/80 max-w-2xl mx-auto">
            See what our customers are saying about our jewelry
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <Card key={review.id} className="border-gold/20 bg-background/95">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < review.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                
                <p className="text-gold-text/80 mb-4 leading-relaxed">
                  "{review.comment}"
                </p>
                
                <div className="border-t border-gold/20 pt-4">
                  <p className="font-semibold text-gold-text">
                    {review.profiles.display_name}
                  </p>
                  <p className="text-sm text-gold-text/60">
                    {review.products.name} • {review.products.category}
                  </p>
                  <p className="text-xs text-gold-text/50 mt-1">
                    {new Date(review.created_at).toLocaleDateString('en-IN')}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
```

### src/components/ui/accordion.tsx

```ts
import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

const Accordion = AccordionPrimitive.Root;

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item ref={ref} className={cn("border-b", className)} {...props} />
));
AccordionItem.displayName = "AccordionItem";

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180",
        className,
      )}
      {...props}
    >
      {children}
      <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
    {...props}
  >
    <div className={cn("pb-4 pt-0", className)}>{children}</div>
  </AccordionPrimitive.Content>
));

AccordionContent.displayName = AccordionPrimitive.Content.displayName;

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };

```

### src/components/ui/alert-dialog.tsx

```ts
import * as React from "react";
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

const AlertDialog = AlertDialogPrimitive.Root;

const AlertDialogTrigger = AlertDialogPrimitive.Trigger;

const AlertDialogPortal = AlertDialogPrimitive.Portal;

const AlertDialogOverlay = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Overlay
    className={cn(
      "fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className,
    )}
    {...props}
    ref={ref}
  />
));
AlertDialogOverlay.displayName = AlertDialogPrimitive.Overlay.displayName;

const AlertDialogContent = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Content>
>(({ className, ...props }, ref) => (
  <AlertDialogPortal>
    <AlertDialogOverlay />
    <AlertDialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
        className,
      )}
      {...props}
    />
  </AlertDialogPortal>
));
AlertDialogContent.displayName = AlertDialogPrimitive.Content.displayName;

const AlertDialogHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col space-y-2 text-center sm:text-left", className)} {...props} />
);
AlertDialogHeader.displayName = "AlertDialogHeader";

const AlertDialogFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className)} {...props} />
);
AlertDialogFooter.displayName = "AlertDialogFooter";

const AlertDialogTitle = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Title ref={ref} className={cn("text-lg font-semibold", className)} {...props} />
));
AlertDialogTitle.displayName = AlertDialogPrimitive.Title.displayName;

const AlertDialogDescription = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Description ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
));
AlertDialogDescription.displayName = AlertDialogPrimitive.Description.displayName;

const AlertDialogAction = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Action>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Action>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Action ref={ref} className={cn(buttonVariants(), className)} {...props} />
));
AlertDialogAction.displayName = AlertDialogPrimitive.Action.displayName;

const AlertDialogCancel = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Cancel>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Cancel>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Cancel
    ref={ref}
    className={cn(buttonVariants({ variant: "outline" }), "mt-2 sm:mt-0", className)}
    {...props}
  />
));
AlertDialogCancel.displayName = AlertDialogPrimitive.Cancel.displayName;

export {
  AlertDialog,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
};

```

### src/components/ui/alert.tsx

```ts
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const alertVariants = cva(
  "relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground",
  {
    variants: {
      variant: {
        default: "bg-background text-foreground",
        destructive: "border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

const Alert = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof alertVariants>
>(({ className, variant, ...props }, ref) => (
  <div ref={ref} role="alert" className={cn(alertVariants({ variant }), className)} {...props} />
));
Alert.displayName = "Alert";

const AlertTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h5 ref={ref} className={cn("mb-1 font-medium leading-none tracking-tight", className)} {...props} />
  ),
);
AlertTitle.displayName = "AlertTitle";

const AlertDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("text-sm [&_p]:leading-relaxed", className)} {...props} />
  ),
);
AlertDescription.displayName = "AlertDescription";

export { Alert, AlertTitle, AlertDescription };

```

### src/components/ui/aspect-ratio.tsx

```ts
import * as AspectRatioPrimitive from "@radix-ui/react-aspect-ratio";

const AspectRatio = AspectRatioPrimitive.Root;

export { AspectRatio };

```

### src/components/ui/avatar.tsx

```ts
import * as React from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";

import { cn } from "@/lib/utils";

const Avatar = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Root
    ref={ref}
    className={cn("relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full", className)}
    {...props}
  />
));
Avatar.displayName = AvatarPrimitive.Root.displayName;

const AvatarImage = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Image>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Image>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Image ref={ref} className={cn("aspect-square h-full w-full", className)} {...props} />
));
AvatarImage.displayName = AvatarPrimitive.Image.displayName;

const AvatarFallback = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Fallback>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Fallback
    ref={ref}
    className={cn("flex h-full w-full items-center justify-center rounded-full bg-muted", className)}
    {...props}
  />
));
AvatarFallback.displayName = AvatarPrimitive.Fallback.displayName;

export { Avatar, AvatarImage, AvatarFallback };

```

### src/components/ui/badge.tsx

```ts
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };

```

### src/components/ui/breadcrumb.tsx

```ts
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { ChevronRight, MoreHorizontal } from "lucide-react";

import { cn } from "@/lib/utils";

const Breadcrumb = React.forwardRef<
  HTMLElement,
  React.ComponentPropsWithoutRef<"nav"> & {
    separator?: React.ReactNode;
  }
>(({ ...props }, ref) => <nav ref={ref} aria-label="breadcrumb" {...props} />);
Breadcrumb.displayName = "Breadcrumb";

const BreadcrumbList = React.forwardRef<HTMLOListElement, React.ComponentPropsWithoutRef<"ol">>(
  ({ className, ...props }, ref) => (
    <ol
      ref={ref}
      className={cn(
        "flex flex-wrap items-center gap-1.5 break-words text-sm text-muted-foreground sm:gap-2.5",
        className,
      )}
      {...props}
    />
  ),
);
BreadcrumbList.displayName = "BreadcrumbList";

const BreadcrumbItem = React.forwardRef<HTMLLIElement, React.ComponentPropsWithoutRef<"li">>(
  ({ className, ...props }, ref) => (
    <li ref={ref} className={cn("inline-flex items-center gap-1.5", className)} {...props} />
  ),
);
BreadcrumbItem.displayName = "BreadcrumbItem";

const BreadcrumbLink = React.forwardRef<
  HTMLAnchorElement,
  React.ComponentPropsWithoutRef<"a"> & {
    asChild?: boolean;
  }
>(({ asChild, className, ...props }, ref) => {
  const Comp = asChild ? Slot : "a";

  return <Comp ref={ref} className={cn("transition-colors hover:text-foreground", className)} {...props} />;
});
BreadcrumbLink.displayName = "BreadcrumbLink";

const BreadcrumbPage = React.forwardRef<HTMLSpanElement, React.ComponentPropsWithoutRef<"span">>(
  ({ className, ...props }, ref) => (
    <span
      ref={ref}
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn("font-normal text-foreground", className)}
      {...props}
    />
  ),
);
BreadcrumbPage.displayName = "BreadcrumbPage";

const BreadcrumbSeparator = ({ children, className, ...props }: React.ComponentProps<"li">) => (
  <li role="presentation" aria-hidden="true" className={cn("[&>svg]:size-3.5", className)} {...props}>
    {children ?? <ChevronRight />}
  </li>
);
BreadcrumbSeparator.displayName = "BreadcrumbSeparator";

const BreadcrumbEllipsis = ({ className, ...props }: React.ComponentProps<"span">) => (
  <span
    role="presentation"
    aria-hidden="true"
    className={cn("flex h-9 w-9 items-center justify-center", className)}
    {...props}
  >
    <MoreHorizontal className="h-4 w-4" />
    <span className="sr-only">More</span>
  </span>
);
BreadcrumbEllipsis.displayName = "BreadcrumbElipssis";

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
};

```

### src/components/ui/button.tsx

```ts
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };

```

### src/components/ui/calendar.tsx

```ts
import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function Calendar({ className, classNames, showOutsideDays = true, ...props }: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3", className)}
      classNames={{
        months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
        month: "space-y-4",
        caption: "flex justify-center pt-1 relative items-center",
        caption_label: "text-sm font-medium",
        nav: "space-x-1 flex items-center",
        nav_button: cn(
          buttonVariants({ variant: "outline" }),
          "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100",
        ),
        nav_button_previous: "absolute left-1",
        nav_button_next: "absolute right-1",
        table: "w-full border-collapse space-y-1",
        head_row: "flex",
        head_cell: "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
        row: "flex w-full mt-2",
        cell: "h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
        day: cn(buttonVariants({ variant: "ghost" }), "h-9 w-9 p-0 font-normal aria-selected:opacity-100"),
        day_range_end: "day-range-end",
        day_selected:
          "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
        day_today: "bg-accent text-accent-foreground",
        day_outside:
          "day-outside text-muted-foreground opacity-50 aria-selected:bg-accent/50 aria-selected:text-muted-foreground aria-selected:opacity-30",
        day_disabled: "text-muted-foreground opacity-50",
        day_range_middle: "aria-selected:bg-accent aria-selected:text-accent-foreground",
        day_hidden: "invisible",
        ...classNames,
      }}
      components={{
        IconLeft: ({ ..._props }) => <ChevronLeft className="h-4 w-4" />,
        IconRight: ({ ..._props }) => <ChevronRight className="h-4 w-4" />,
      }}
      {...props}
    />
  );
}
Calendar.displayName = "Calendar";

export { Calendar };

```

### src/components/ui/card.tsx

```ts
import * as React from "react";

import { cn } from "@/lib/utils";

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("rounded-lg border bg-card text-card-foreground shadow-sm", className)} {...props} />
));
Card.displayName = "Card";

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />
  ),
);
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3 ref={ref} className={cn("text-2xl font-semibold leading-none tracking-tight", className)} {...props} />
  ),
);
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
  ),
);
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />,
);
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center p-6 pt-0", className)} {...props} />
  ),
);
CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };

```

### src/components/ui/carousel.tsx

```ts
import * as React from "react";
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type CarouselApi = UseEmblaCarouselType[1];
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
type CarouselOptions = UseCarouselParameters[0];
type CarouselPlugin = UseCarouselParameters[1];

type CarouselProps = {
  opts?: CarouselOptions;
  plugins?: CarouselPlugin;
  orientation?: "horizontal" | "vertical";
  setApi?: (api: CarouselApi) => void;
};

type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0];
  api: ReturnType<typeof useEmblaCarousel>[1];
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
} & CarouselProps;

const CarouselContext = React.createContext<CarouselContextProps | null>(null);

function useCarousel() {
  const context = React.useContext(CarouselContext);

  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />");
  }

  return context;
}

const Carousel = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & CarouselProps>(
  ({ orientation = "horizontal", opts, setApi, plugins, className, children, ...props }, ref) => {
    const [carouselRef, api] = useEmblaCarousel(
      {
        ...opts,
        axis: orientation === "horizontal" ? "x" : "y",
      },
      plugins,
    );
    const [canScrollPrev, setCanScrollPrev] = React.useState(false);
    const [canScrollNext, setCanScrollNext] = React.useState(false);

    const onSelect = React.useCallback((api: CarouselApi) => {
      if (!api) {
        return;
      }

      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    }, []);

    const scrollPrev = React.useCallback(() => {
      api?.scrollPrev();
    }, [api]);

    const scrollNext = React.useCallback(() => {
      api?.scrollNext();
    }, [api]);

    const handleKeyDown = React.useCallback(
      (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          scrollPrev();
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          scrollNext();
        }
      },
      [scrollPrev, scrollNext],
    );

    React.useEffect(() => {
      if (!api || !setApi) {
        return;
      }

      setApi(api);
    }, [api, setApi]);

    React.useEffect(() => {
      if (!api) {
        return;
      }

      onSelect(api);
      api.on("reInit", onSelect);
      api.on("select", onSelect);

      return () => {
        api?.off("select", onSelect);
      };
    }, [api, onSelect]);

    return (
      <CarouselContext.Provider
        value={{
          carouselRef,
          api: api,
          opts,
          orientation: orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
          scrollPrev,
          scrollNext,
          canScrollPrev,
          canScrollNext,
        }}
      >
        <div
          ref={ref}
          onKeyDownCapture={handleKeyDown}
          className={cn("relative", className)}
          role="region"
          aria-roledescription="carousel"
          {...props}
        >
          {children}
        </div>
      </CarouselContext.Provider>
    );
  },
);
Carousel.displayName = "Carousel";

const CarouselContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const { carouselRef, orientation } = useCarousel();

    return (
      <div ref={carouselRef} className="overflow-hidden">
        <div
          ref={ref}
          className={cn("flex", orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col", className)}
          {...props}
        />
      </div>
    );
  },
);
CarouselContent.displayName = "CarouselContent";

const CarouselItem = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const { orientation } = useCarousel();

    return (
      <div
        ref={ref}
        role="group"
        aria-roledescription="slide"
        className={cn("min-w-0 shrink-0 grow-0 basis-full", orientation === "horizontal" ? "pl-4" : "pt-4", className)}
        {...props}
      />
    );
  },
);
CarouselItem.displayName = "CarouselItem";

const CarouselPrevious = React.forwardRef<HTMLButtonElement, React.ComponentProps<typeof Button>>(
  ({ className, variant = "outline", size = "icon", ...props }, ref) => {
    const { orientation, scrollPrev, canScrollPrev } = useCarousel();

    return (
      <Button
        ref={ref}
        variant={variant}
        size={size}
        className={cn(
          "absolute h-8 w-8 rounded-full",
          orientation === "horizontal"
            ? "-left-12 top-1/2 -translate-y-1/2"
            : "-top-12 left-1/2 -translate-x-1/2 rotate-90",
          className,
        )}
        disabled={!canScrollPrev}
        onClick={scrollPrev}
        {...props}
      >
        <ArrowLeft className="h-4 w-4" />
        <span className="sr-only">Previous slide</span>
      </Button>
    );
  },
);
CarouselPrevious.displayName = "CarouselPrevious";

const CarouselNext = React.forwardRef<HTMLButtonElement, React.ComponentProps<typeof Button>>(
  ({ className, variant = "outline", size = "icon", ...props }, ref) => {
    const { orientation, scrollNext, canScrollNext } = useCarousel();

    return (
      <Button
        ref={ref}
        variant={variant}
        size={size}
        className={cn(
          "absolute h-8 w-8 rounded-full",
          orientation === "horizontal"
            ? "-right-12 top-1/2 -translate-y-1/2"
            : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
          className,
        )}
        disabled={!canScrollNext}
        onClick={scrollNext}
        {...props}
      >
        <ArrowRight className="h-4 w-4" />
        <span className="sr-only">Next slide</span>
      </Button>
    );
  },
);
CarouselNext.displayName = "CarouselNext";

export { type CarouselApi, Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext };

```

### src/components/ui/chart.tsx

```ts
import * as React from "react";
import * as RechartsPrimitive from "recharts";

import { cn } from "@/lib/utils";

// Format: { THEME_NAME: CSS_SELECTOR }
const THEMES = { light: "", dark: ".dark" } as const;

export type ChartConfig = {
  [k in string]: {
    label?: React.ReactNode;
    icon?: React.ComponentType;
  } & ({ color?: string; theme?: never } | { color?: never; theme: Record<keyof typeof THEMES, string> });
};

type ChartContextProps = {
  config: ChartConfig;
};

const ChartContext = React.createContext<ChartContextProps | null>(null);

function useChart() {
  const context = React.useContext(ChartContext);

  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />");
  }

  return context;
}

const ChartContainer = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    config: ChartConfig;
    children: React.ComponentProps<typeof RechartsPrimitive.ResponsiveContainer>["children"];
  }
>(({ id, className, children, config, ...props }, ref) => {
  const uniqueId = React.useId();
  const chartId = `chart-${id || uniqueId.replace(/:/g, "")}`;

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-chart={chartId}
        ref={ref}
        className={cn(
          "flex aspect-video justify-center text-xs [&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-none [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-sector]:outline-none [&_.recharts-surface]:outline-none",
          className,
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <RechartsPrimitive.ResponsiveContainer>{children}</RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
});
ChartContainer.displayName = "Chart";

const ChartStyle = ({ id, config }: { id: string; config: ChartConfig }) => {
  const colorConfig = Object.entries(config).filter(([_, config]) => config.theme || config.color);

  if (!colorConfig.length) {
    return null;
  }

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: Object.entries(THEMES)
          .map(
            ([theme, prefix]) => `
${prefix} [data-chart=${id}] {
${colorConfig
  .map(([key, itemConfig]) => {
    const color = itemConfig.theme?.[theme as keyof typeof itemConfig.theme] || itemConfig.color;
    return color ? `  --color-${key}: ${color};` : null;
  })
  .join("\n")}
}
`,
          )
          .join("\n"),
      }}
    />
  );
};

const ChartTooltip = RechartsPrimitive.Tooltip;

const ChartTooltipContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<typeof RechartsPrimitive.Tooltip> &
    React.ComponentProps<"div"> & {
      hideLabel?: boolean;
      hideIndicator?: boolean;
      indicator?: "line" | "dot" | "dashed";
      nameKey?: string;
      labelKey?: string;
    }
>(
  (
    {
      active,
      payload,
      className,
      indicator = "dot",
      hideLabel = false,
      hideIndicator = false,
      label,
      labelFormatter,
      labelClassName,
      formatter,
      color,
      nameKey,
      labelKey,
    },
    ref,
  ) => {
    const { config } = useChart();

    const tooltipLabel = React.useMemo(() => {
      if (hideLabel || !payload?.length) {
        return null;
      }

      const [item] = payload;
      const key = `${labelKey || item.dataKey || item.name || "value"}`;
      const itemConfig = getPayloadConfigFromPayload(config, item, key);
      const value =
        !labelKey && typeof label === "string"
          ? config[label as keyof typeof config]?.label || label
          : itemConfig?.label;

      if (labelFormatter) {
        return <div className={cn("font-medium", labelClassName)}>{labelFormatter(value, payload)}</div>;
      }

      if (!value) {
        return null;
      }

      return <div className={cn("font-medium", labelClassName)}>{value}</div>;
    }, [label, labelFormatter, payload, hideLabel, labelClassName, config, labelKey]);

    if (!active || !payload?.length) {
      return null;
    }

    const nestLabel = payload.length === 1 && indicator !== "dot";

    return (
      <div
        ref={ref}
        className={cn(
          "grid min-w-[8rem] items-start gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl",
          className,
        )}
      >
        {!nestLabel ? tooltipLabel : null}
        <div className="grid gap-1.5">
          {payload.map((item, index) => {
            const key = `${nameKey || item.name || item.dataKey || "value"}`;
            const itemConfig = getPayloadConfigFromPayload(config, item, key);
            const indicatorColor = color || item.payload.fill || item.color;

            return (
              <div
                key={item.dataKey}
                className={cn(
                  "flex w-full flex-wrap items-stretch gap-2 [&>svg]:h-2.5 [&>svg]:w-2.5 [&>svg]:text-muted-foreground",
                  indicator === "dot" && "items-center",
                )}
              >
                {formatter && item?.value !== undefined && item.name ? (
                  formatter(item.value, item.name, item, index, item.payload)
                ) : (
                  <>
                    {itemConfig?.icon ? (
                      <itemConfig.icon />
                    ) : (
                      !hideIndicator && (
                        <div
                          className={cn("shrink-0 rounded-[2px] border-[--color-border] bg-[--color-bg]", {
                            "h-2.5 w-2.5": indicator === "dot",
                            "w-1": indicator === "line",
                            "w-0 border-[1.5px] border-dashed bg-transparent": indicator === "dashed",
                            "my-0.5": nestLabel && indicator === "dashed",
                          })}
                          style={
                            {
                              "--color-bg": indicatorColor,
                              "--color-border": indicatorColor,
                            } as React.CSSProperties
                          }
                        />
                      )
                    )}
                    <div
                      className={cn(
                        "flex flex-1 justify-between leading-none",
                        nestLabel ? "items-end" : "items-center",
                      )}
                    >
                      <div className="grid gap-1.5">
                        {nestLabel ? tooltipLabel : null}
                        <span className="text-muted-foreground">{itemConfig?.label || item.name}</span>
                      </div>
                      {item.value && (
                        <span className="font-mono font-medium tabular-nums text-foreground">
                          {item.value.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  },
);
ChartTooltipContent.displayName = "ChartTooltip";

const ChartLegend = RechartsPrimitive.Legend;

const ChartLegendContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> &
    Pick<RechartsPrimitive.LegendProps, "payload" | "verticalAlign"> & {
      hideIcon?: boolean;
      nameKey?: string;
    }
>(({ className, hideIcon = false, payload, verticalAlign = "bottom", nameKey }, ref) => {
  const { config } = useChart();

  if (!payload?.length) {
    return null;
  }

  return (
    <div
      ref={ref}
      className={cn("flex items-center justify-center gap-4", verticalAlign === "top" ? "pb-3" : "pt-3", className)}
    >
      {payload.map((item) => {
        const key = `${nameKey || item.dataKey || "value"}`;
        const itemConfig = getPayloadConfigFromPayload(config, item, key);

        return (
          <div
            key={item.value}
            className={cn("flex items-center gap-1.5 [&>svg]:h-3 [&>svg]:w-3 [&>svg]:text-muted-foreground")}
          >
            {itemConfig?.icon && !hideIcon ? (
              <itemConfig.icon />
            ) : (
              <div
                className="h-2 w-2 shrink-0 rounded-[2px]"
                style={{
                  backgroundColor: item.color,
                }}
              />
            )}
            {itemConfig?.label}
          </div>
        );
      })}
    </div>
  );
});
ChartLegendContent.displayName = "ChartLegend";

// Helper to extract item config from a payload.
function getPayloadConfigFromPayload(config: ChartConfig, payload: unknown, key: string) {
  if (typeof payload !== "object" || payload === null) {
    return undefined;
  }

  const payloadPayload =
    "payload" in payload && typeof payload.payload === "object" && payload.payload !== null
      ? payload.payload
      : undefined;

  let configLabelKey: string = key;

  if (key in payload && typeof payload[key as keyof typeof payload] === "string") {
    configLabelKey = payload[key as keyof typeof payload] as string;
  } else if (
    payloadPayload &&
    key in payloadPayload &&
    typeof payloadPayload[key as keyof typeof payloadPayload] === "string"
  ) {
    configLabelKey = payloadPayload[key as keyof typeof payloadPayload] as string;
  }

  return configLabelKey in config ? config[configLabelKey] : config[key as keyof typeof config];
}

export { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent, ChartStyle };

```

### src/components/ui/checkbox.tsx

```ts
import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
>(({ className, ...props }, ref) => (
  <CheckboxPrimitive.Root
    ref={ref}
    className={cn(
      "peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    {...props}
  >
    <CheckboxPrimitive.Indicator className={cn("flex items-center justify-center text-current")}>
      <Check className="h-4 w-4" />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
));
Checkbox.displayName = CheckboxPrimitive.Root.displayName;

export { Checkbox };

```

### src/components/ui/collapsible.tsx

```ts
import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";

const Collapsible = CollapsiblePrimitive.Root;

const CollapsibleTrigger = CollapsiblePrimitive.CollapsibleTrigger;

const CollapsibleContent = CollapsiblePrimitive.CollapsibleContent;

export { Collapsible, CollapsibleTrigger, CollapsibleContent };

```

### src/components/ui/command.tsx

```ts
import * as React from "react";
import { type DialogProps } from "@radix-ui/react-dialog";
import { Command as CommandPrimitive } from "cmdk";
import { Search } from "lucide-react";

import { cn } from "@/lib/utils";
import { Dialog, DialogContent } from "@/components/ui/dialog";

const Command = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive>
>(({ className, ...props }, ref) => (
  <CommandPrimitive
    ref={ref}
    className={cn(
      "flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground",
      className,
    )}
    {...props}
  />
));
Command.displayName = CommandPrimitive.displayName;

interface CommandDialogProps extends DialogProps {}

const CommandDialog = ({ children, ...props }: CommandDialogProps) => {
  return (
    <Dialog {...props}>
      <DialogContent className="overflow-hidden p-0 shadow-lg">
        <Command className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5">
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  );
};

const CommandInput = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Input>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Input>
>(({ className, ...props }, ref) => (
  <div className="flex items-center border-b px-3" cmdk-input-wrapper="">
    <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
    <CommandPrimitive.Input
      ref={ref}
      className={cn(
        "flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  </div>
));

CommandInput.displayName = CommandPrimitive.Input.displayName;

const CommandList = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.List>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.List
    ref={ref}
    className={cn("max-h-[300px] overflow-y-auto overflow-x-hidden", className)}
    {...props}
  />
));

CommandList.displayName = CommandPrimitive.List.displayName;

const CommandEmpty = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Empty>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Empty>
>((props, ref) => <CommandPrimitive.Empty ref={ref} className="py-6 text-center text-sm" {...props} />);

CommandEmpty.displayName = CommandPrimitive.Empty.displayName;

const CommandGroup = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Group>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Group>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.Group
    ref={ref}
    className={cn(
      "overflow-hidden p-1 text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground",
      className,
    )}
    {...props}
  />
));

CommandGroup.displayName = CommandPrimitive.Group.displayName;

const CommandSeparator = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.Separator ref={ref} className={cn("-mx-1 h-px bg-border", className)} {...props} />
));
CommandSeparator.displayName = CommandPrimitive.Separator.displayName;

const CommandItem = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Item>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled=true]:pointer-events-none data-[selected='true']:bg-accent data-[selected=true]:text-accent-foreground data-[disabled=true]:opacity-50",
      className,
    )}
    {...props}
  />
));

CommandItem.displayName = CommandPrimitive.Item.displayName;

const CommandShortcut = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => {
  return <span className={cn("ml-auto text-xs tracking-widest text-muted-foreground", className)} {...props} />;
};
CommandShortcut.displayName = "CommandShortcut";

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
};

```

### src/components/ui/context-menu.tsx

```ts
import * as React from "react";
import * as ContextMenuPrimitive from "@radix-ui/react-context-menu";
import { Check, ChevronRight, Circle } from "lucide-react";

import { cn } from "@/lib/utils";

const ContextMenu = ContextMenuPrimitive.Root;

const ContextMenuTrigger = ContextMenuPrimitive.Trigger;

const ContextMenuGroup = ContextMenuPrimitive.Group;

const ContextMenuPortal = ContextMenuPrimitive.Portal;

const ContextMenuSub = ContextMenuPrimitive.Sub;

const ContextMenuRadioGroup = ContextMenuPrimitive.RadioGroup;

const ContextMenuSubTrigger = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.SubTrigger> & {
    inset?: boolean;
  }
>(({ className, inset, children, ...props }, ref) => (
  <ContextMenuPrimitive.SubTrigger
    ref={ref}
    className={cn(
      "flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[state=open]:bg-accent data-[state=open]:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
      inset && "pl-8",
      className,
    )}
    {...props}
  >
    {children}
    <ChevronRight className="ml-auto h-4 w-4" />
  </ContextMenuPrimitive.SubTrigger>
));
ContextMenuSubTrigger.displayName = ContextMenuPrimitive.SubTrigger.displayName;

const ContextMenuSubContent = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.SubContent>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitive.SubContent
    ref={ref}
    className={cn(
      "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      className,
    )}
    {...props}
  />
));
ContextMenuSubContent.displayName = ContextMenuPrimitive.SubContent.displayName;

const ContextMenuContent = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Content>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitive.Portal>
    <ContextMenuPrimitive.Content
      ref={ref}
      className={cn(
        "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md animate-in fade-in-80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className,
      )}
      {...props}
    />
  </ContextMenuPrimitive.Portal>
));
ContextMenuContent.displayName = ContextMenuPrimitive.Content.displayName;

const ContextMenuItem = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Item> & {
    inset?: boolean;
  }
>(({ className, inset, ...props }, ref) => (
  <ContextMenuPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground",
      inset && "pl-8",
      className,
    )}
    {...props}
  />
));
ContextMenuItem.displayName = ContextMenuPrimitive.Item.displayName;

const ContextMenuCheckboxItem = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.CheckboxItem>
>(({ className, children, checked, ...props }, ref) => (
  <ContextMenuPrimitive.CheckboxItem
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground",
      className,
    )}
    checked={checked}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <ContextMenuPrimitive.ItemIndicator>
        <Check className="h-4 w-4" />
      </ContextMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </ContextMenuPrimitive.CheckboxItem>
));
ContextMenuCheckboxItem.displayName = ContextMenuPrimitive.CheckboxItem.displayName;

const ContextMenuRadioItem = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.RadioItem>
>(({ className, children, ...props }, ref) => (
  <ContextMenuPrimitive.RadioItem
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground",
      className,
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <ContextMenuPrimitive.ItemIndicator>
        <Circle className="h-2 w-2 fill-current" />
      </ContextMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </ContextMenuPrimitive.RadioItem>
));
ContextMenuRadioItem.displayName = ContextMenuPrimitive.RadioItem.displayName;

const ContextMenuLabel = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Label> & {
    inset?: boolean;
  }
>(({ className, inset, ...props }, ref) => (
  <ContextMenuPrimitive.Label
    ref={ref}
    className={cn("px-2 py-1.5 text-sm font-semibold text-foreground", inset && "pl-8", className)}
    {...props}
  />
));
ContextMenuLabel.displayName = ContextMenuPrimitive.Label.displayName;

const ContextMenuSeparator = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitive.Separator ref={ref} className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />
));
ContextMenuSeparator.displayName = ContextMenuPrimitive.Separator.displayName;

const ContextMenuShortcut = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => {
  return <span className={cn("ml-auto text-xs tracking-widest text-muted-foreground", className)} {...props} />;
};
ContextMenuShortcut.displayName = "ContextMenuShortcut";

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuRadioGroup,
};

```

### src/components/ui/dialog.tsx

```ts
import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";

const Dialog = DialogPrimitive.Root;

const DialogTrigger = DialogPrimitive.Trigger;

const DialogPortal = DialogPrimitive.Portal;

const DialogClose = DialogPrimitive.Close;

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className,
    )}
    {...props}
  />
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
        className,
      )}
      {...props}
    >
      {children}
      <DialogPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity data-[state=open]:bg-accent data-[state=open]:text-muted-foreground hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none">
        <X className="h-4 w-4" />
        <span className="sr-only">Close</span>
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  </DialogPortal>
));
DialogContent.displayName = DialogPrimitive.Content.displayName;

const DialogHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col space-y-1.5 text-center sm:text-left", className)} {...props} />
);
DialogHeader.displayName = "DialogHeader";

const DialogFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className)} {...props} />
);
DialogFooter.displayName = "DialogFooter";

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn("text-lg font-semibold leading-none tracking-tight", className)}
    {...props}
  />
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
));
DialogDescription.displayName = DialogPrimitive.Description.displayName;

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogClose,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
};

```

### src/components/ui/drawer.tsx

```ts
import * as React from "react";
import { Drawer as DrawerPrimitive } from "vaul";

import { cn } from "@/lib/utils";

const Drawer = ({ shouldScaleBackground = true, ...props }: React.ComponentProps<typeof DrawerPrimitive.Root>) => (
  <DrawerPrimitive.Root shouldScaleBackground={shouldScaleBackground} {...props} />
);
Drawer.displayName = "Drawer";

const DrawerTrigger = DrawerPrimitive.Trigger;

const DrawerPortal = DrawerPrimitive.Portal;

const DrawerClose = DrawerPrimitive.Close;

const DrawerOverlay = React.forwardRef<
  React.ElementRef<typeof DrawerPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DrawerPrimitive.Overlay ref={ref} className={cn("fixed inset-0 z-50 bg-black/80", className)} {...props} />
));
DrawerOverlay.displayName = DrawerPrimitive.Overlay.displayName;

const DrawerContent = React.forwardRef<
  React.ElementRef<typeof DrawerPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DrawerPortal>
    <DrawerOverlay />
    <DrawerPrimitive.Content
      ref={ref}
      className={cn(
        "fixed inset-x-0 bottom-0 z-50 mt-24 flex h-auto flex-col rounded-t-[10px] border bg-background",
        className,
      )}
      {...props}
    >
      <div className="mx-auto mt-4 h-2 w-[100px] rounded-full bg-muted" />
      {children}
    </DrawerPrimitive.Content>
  </DrawerPortal>
));
DrawerContent.displayName = "DrawerContent";

const DrawerHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("grid gap-1.5 p-4 text-center sm:text-left", className)} {...props} />
);
DrawerHeader.displayName = "DrawerHeader";

const DrawerFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("mt-auto flex flex-col gap-2 p-4", className)} {...props} />
);
DrawerFooter.displayName = "DrawerFooter";

const DrawerTitle = React.forwardRef<
  React.ElementRef<typeof DrawerPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DrawerPrimitive.Title
    ref={ref}
    className={cn("text-lg font-semibold leading-none tracking-tight", className)}
    {...props}
  />
));
DrawerTitle.displayName = DrawerPrimitive.Title.displayName;

const DrawerDescription = React.forwardRef<
  React.ElementRef<typeof DrawerPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DrawerPrimitive.Description ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
));
DrawerDescription.displayName = DrawerPrimitive.Description.displayName;

export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
};

```

### src/components/ui/dropdown-menu.tsx

```ts
import * as React from "react";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { Check, ChevronRight, Circle } from "lucide-react";

import { cn } from "@/lib/utils";

const DropdownMenu = DropdownMenuPrimitive.Root;

const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;

const DropdownMenuGroup = DropdownMenuPrimitive.Group;

const DropdownMenuPortal = DropdownMenuPrimitive.Portal;

const DropdownMenuSub = DropdownMenuPrimitive.Sub;

const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup;

const DropdownMenuSubTrigger = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubTrigger> & {
    inset?: boolean;
  }
>(({ className, inset, children, ...props }, ref) => (
  <DropdownMenuPrimitive.SubTrigger
    ref={ref}
    className={cn(
      "flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[state=open]:bg-accent focus:bg-accent",
      inset && "pl-8",
      className,
    )}
    {...props}
  >
    {children}
    <ChevronRight className="ml-auto h-4 w-4" />
  </DropdownMenuPrimitive.SubTrigger>
));
DropdownMenuSubTrigger.displayName = DropdownMenuPrimitive.SubTrigger.displayName;

const DropdownMenuSubContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubContent>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.SubContent
    ref={ref}
    className={cn(
      "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      className,
    )}
    {...props}
  />
));
DropdownMenuSubContent.displayName = DropdownMenuPrimitive.SubContent.displayName;

const DropdownMenuContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <DropdownMenuPrimitive.Portal>
    <DropdownMenuPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className,
      )}
      {...props}
    />
  </DropdownMenuPrimitive.Portal>
));
DropdownMenuContent.displayName = DropdownMenuPrimitive.Content.displayName;

const DropdownMenuItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> & {
    inset?: boolean;
  }
>(({ className, inset, ...props }, ref) => (
  <DropdownMenuPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground",
      inset && "pl-8",
      className,
    )}
    {...props}
  />
));
DropdownMenuItem.displayName = DropdownMenuPrimitive.Item.displayName;

const DropdownMenuCheckboxItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.CheckboxItem>
>(({ className, children, checked, ...props }, ref) => (
  <DropdownMenuPrimitive.CheckboxItem
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground",
      className,
    )}
    checked={checked}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <DropdownMenuPrimitive.ItemIndicator>
        <Check className="h-4 w-4" />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </DropdownMenuPrimitive.CheckboxItem>
));
DropdownMenuCheckboxItem.displayName = DropdownMenuPrimitive.CheckboxItem.displayName;

const DropdownMenuRadioItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.RadioItem>
>(({ className, children, ...props }, ref) => (
  <DropdownMenuPrimitive.RadioItem
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground",
      className,
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <DropdownMenuPrimitive.ItemIndicator>
        <Circle className="h-2 w-2 fill-current" />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </DropdownMenuPrimitive.RadioItem>
));
DropdownMenuRadioItem.displayName = DropdownMenuPrimitive.RadioItem.displayName;

const DropdownMenuLabel = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Label> & {
    inset?: boolean;
  }
>(({ className, inset, ...props }, ref) => (
  <DropdownMenuPrimitive.Label
    ref={ref}
    className={cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className)}
    {...props}
  />
));
DropdownMenuLabel.displayName = DropdownMenuPrimitive.Label.displayName;

const DropdownMenuSeparator = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Separator ref={ref} className={cn("-mx-1 my-1 h-px bg-muted", className)} {...props} />
));
DropdownMenuSeparator.displayName = DropdownMenuPrimitive.Separator.displayName;

const DropdownMenuShortcut = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => {
  return <span className={cn("ml-auto text-xs tracking-widest opacity-60", className)} {...props} />;
};
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuRadioGroup,
};

```

### src/components/ui/form.tsx

```ts
import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { Slot } from "@radix-ui/react-slot";
import { Controller, ControllerProps, FieldPath, FieldValues, FormProvider, useFormContext } from "react-hook-form";

import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";

const Form = FormProvider;

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
  name: TName;
};

const FormFieldContext = React.createContext<FormFieldContextValue>({} as FormFieldContextValue);

const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  ...props
}: ControllerProps<TFieldValues, TName>) => {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  );
};

const useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext);
  const itemContext = React.useContext(FormItemContext);
  const { getFieldState, formState } = useFormContext();

  const fieldState = getFieldState(fieldContext.name, formState);

  if (!fieldContext) {
    throw new Error("useFormField should be used within <FormField>");
  }

  const { id } = itemContext;

  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState,
  };
};

type FormItemContextValue = {
  id: string;
};

const FormItemContext = React.createContext<FormItemContextValue>({} as FormItemContextValue);

const FormItem = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const id = React.useId();

    return (
      <FormItemContext.Provider value={{ id }}>
        <div ref={ref} className={cn("space-y-2", className)} {...props} />
      </FormItemContext.Provider>
    );
  },
);
FormItem.displayName = "FormItem";

const FormLabel = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => {
  const { error, formItemId } = useFormField();

  return <Label ref={ref} className={cn(error && "text-destructive", className)} htmlFor={formItemId} {...props} />;
});
FormLabel.displayName = "FormLabel";

const FormControl = React.forwardRef<React.ElementRef<typeof Slot>, React.ComponentPropsWithoutRef<typeof Slot>>(
  ({ ...props }, ref) => {
    const { error, formItemId, formDescriptionId, formMessageId } = useFormField();

    return (
      <Slot
        ref={ref}
        id={formItemId}
        aria-describedby={!error ? `${formDescriptionId}` : `${formDescriptionId} ${formMessageId}`}
        aria-invalid={!!error}
        {...props}
      />
    );
  },
);
FormControl.displayName = "FormControl";

const FormDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => {
    const { formDescriptionId } = useFormField();

    return <p ref={ref} id={formDescriptionId} className={cn("text-sm text-muted-foreground", className)} {...props} />;
  },
);
FormDescription.displayName = "FormDescription";

const FormMessage = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, children, ...props }, ref) => {
    const { error, formMessageId } = useFormField();
    const body = error ? String(error?.message) : children;

    if (!body) {
      return null;
    }

    return (
      <p ref={ref} id={formMessageId} className={cn("text-sm font-medium text-destructive", className)} {...props}>
        {body}
      </p>
    );
  },
);
FormMessage.displayName = "FormMessage";

export { useFormField, Form, FormItem, FormLabel, FormControl, FormDescription, FormMessage, FormField };

```

### src/components/ui/hover-card.tsx

```ts
import * as React from "react";
import * as HoverCardPrimitive from "@radix-ui/react-hover-card";

import { cn } from "@/lib/utils";

const HoverCard = HoverCardPrimitive.Root;

const HoverCardTrigger = HoverCardPrimitive.Trigger;

const HoverCardContent = React.forwardRef<
  React.ElementRef<typeof HoverCardPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof HoverCardPrimitive.Content>
>(({ className, align = "center", sideOffset = 4, ...props }, ref) => (
  <HoverCardPrimitive.Content
    ref={ref}
    align={align}
    sideOffset={sideOffset}
    className={cn(
      "z-50 w-64 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      className,
    )}
    {...props}
  />
));
HoverCardContent.displayName = HoverCardPrimitive.Content.displayName;

export { HoverCard, HoverCardTrigger, HoverCardContent };

```

### src/components/ui/input-otp.tsx

```ts
import * as React from "react";
import { OTPInput, OTPInputContext } from "input-otp";
import { Dot } from "lucide-react";

import { cn } from "@/lib/utils";

const InputOTP = React.forwardRef<React.ElementRef<typeof OTPInput>, React.ComponentPropsWithoutRef<typeof OTPInput>>(
  ({ className, containerClassName, ...props }, ref) => (
    <OTPInput
      ref={ref}
      containerClassName={cn("flex items-center gap-2 has-[:disabled]:opacity-50", containerClassName)}
      className={cn("disabled:cursor-not-allowed", className)}
      {...props}
    />
  ),
);
InputOTP.displayName = "InputOTP";

const InputOTPGroup = React.forwardRef<React.ElementRef<"div">, React.ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn("flex items-center", className)} {...props} />,
);
InputOTPGroup.displayName = "InputOTPGroup";

const InputOTPSlot = React.forwardRef<
  React.ElementRef<"div">,
  React.ComponentPropsWithoutRef<"div"> & { index: number }
>(({ index, className, ...props }, ref) => {
  const inputOTPContext = React.useContext(OTPInputContext);
  const { char, hasFakeCaret, isActive } = inputOTPContext.slots[index];

  return (
    <div
      ref={ref}
      className={cn(
        "relative flex h-10 w-10 items-center justify-center border-y border-r border-input text-sm transition-all first:rounded-l-md first:border-l last:rounded-r-md",
        isActive && "z-10 ring-2 ring-ring ring-offset-background",
        className,
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="animate-caret-blink h-4 w-px bg-foreground duration-1000" />
        </div>
      )}
    </div>
  );
});
InputOTPSlot.displayName = "InputOTPSlot";

const InputOTPSeparator = React.forwardRef<React.ElementRef<"div">, React.ComponentPropsWithoutRef<"div">>(
  ({ ...props }, ref) => (
    <div ref={ref} role="separator" {...props}>
      <Dot />
    </div>
  ),
);
InputOTPSeparator.displayName = "InputOTPSeparator";

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };

```

### src/components/ui/input.tsx

```ts
import * as React from "react";

import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };

```

### src/components/ui/label.tsx

```ts
import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const labelVariants = cva("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70");

const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> & VariantProps<typeof labelVariants>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root ref={ref} className={cn(labelVariants(), className)} {...props} />
));
Label.displayName = LabelPrimitive.Root.displayName;

export { Label };

```

### src/components/ui/menubar.tsx

```ts
import * as React from "react";
import * as MenubarPrimitive from "@radix-ui/react-menubar";
import { Check, ChevronRight, Circle } from "lucide-react";

import { cn } from "@/lib/utils";

const MenubarMenu = MenubarPrimitive.Menu;

const MenubarGroup = MenubarPrimitive.Group;

const MenubarPortal = MenubarPrimitive.Portal;

const MenubarSub = MenubarPrimitive.Sub;

const MenubarRadioGroup = MenubarPrimitive.RadioGroup;

const Menubar = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Root>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.Root
    ref={ref}
    className={cn("flex h-10 items-center space-x-1 rounded-md border bg-background p-1", className)}
    {...props}
  />
));
Menubar.displayName = MenubarPrimitive.Root.displayName;

const MenubarTrigger = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.Trigger
    ref={ref}
    className={cn(
      "flex cursor-default select-none items-center rounded-sm px-3 py-1.5 text-sm font-medium outline-none data-[state=open]:bg-accent data-[state=open]:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
      className,
    )}
    {...props}
  />
));
MenubarTrigger.displayName = MenubarPrimitive.Trigger.displayName;

const MenubarSubTrigger = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.SubTrigger> & {
    inset?: boolean;
  }
>(({ className, inset, children, ...props }, ref) => (
  <MenubarPrimitive.SubTrigger
    ref={ref}
    className={cn(
      "flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[state=open]:bg-accent data-[state=open]:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
      inset && "pl-8",
      className,
    )}
    {...props}
  >
    {children}
    <ChevronRight className="ml-auto h-4 w-4" />
  </MenubarPrimitive.SubTrigger>
));
MenubarSubTrigger.displayName = MenubarPrimitive.SubTrigger.displayName;

const MenubarSubContent = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.SubContent>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.SubContent
    ref={ref}
    className={cn(
      "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      className,
    )}
    {...props}
  />
));
MenubarSubContent.displayName = MenubarPrimitive.SubContent.displayName;

const MenubarContent = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Content>
>(({ className, align = "start", alignOffset = -4, sideOffset = 8, ...props }, ref) => (
  <MenubarPrimitive.Portal>
    <MenubarPrimitive.Content
      ref={ref}
      align={align}
      alignOffset={alignOffset}
      sideOffset={sideOffset}
      className={cn(
        "z-50 min-w-[12rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className,
      )}
      {...props}
    />
  </MenubarPrimitive.Portal>
));
MenubarContent.displayName = MenubarPrimitive.Content.displayName;

const MenubarItem = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Item> & {
    inset?: boolean;
  }
>(({ className, inset, ...props }, ref) => (
  <MenubarPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground",
      inset && "pl-8",
      className,
    )}
    {...props}
  />
));
MenubarItem.displayName = MenubarPrimitive.Item.displayName;

const MenubarCheckboxItem = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.CheckboxItem>
>(({ className, children, checked, ...props }, ref) => (
  <MenubarPrimitive.CheckboxItem
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground",
      className,
    )}
    checked={checked}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <MenubarPrimitive.ItemIndicator>
        <Check className="h-4 w-4" />
      </MenubarPrimitive.ItemIndicator>
    </span>
    {children}
  </MenubarPrimitive.CheckboxItem>
));
MenubarCheckboxItem.displayName = MenubarPrimitive.CheckboxItem.displayName;

const MenubarRadioItem = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.RadioItem>
>(({ className, children, ...props }, ref) => (
  <MenubarPrimitive.RadioItem
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground",
      className,
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <MenubarPrimitive.ItemIndicator>
        <Circle className="h-2 w-2 fill-current" />
      </MenubarPrimitive.ItemIndicator>
    </span>
    {children}
  </MenubarPrimitive.RadioItem>
));
MenubarRadioItem.displayName = MenubarPrimitive.RadioItem.displayName;

const MenubarLabel = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Label> & {
    inset?: boolean;
  }
>(({ className, inset, ...props }, ref) => (
  <MenubarPrimitive.Label
    ref={ref}
    className={cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className)}
    {...props}
  />
));
MenubarLabel.displayName = MenubarPrimitive.Label.displayName;

const MenubarSeparator = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.Separator ref={ref} className={cn("-mx-1 my-1 h-px bg-muted", className)} {...props} />
));
MenubarSeparator.displayName = MenubarPrimitive.Separator.displayName;

const MenubarShortcut = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => {
  return <span className={cn("ml-auto text-xs tracking-widest text-muted-foreground", className)} {...props} />;
};
MenubarShortcut.displayname = "MenubarShortcut";

export {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
  MenubarLabel,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarPortal,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarGroup,
  MenubarSub,
  MenubarShortcut,
};

```

### src/components/ui/navigation-menu.tsx

```ts
import * as React from "react";
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import { cva } from "class-variance-authority";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

const NavigationMenu = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Root>
>(({ className, children, ...props }, ref) => (
  <NavigationMenuPrimitive.Root
    ref={ref}
    className={cn("relative z-10 flex max-w-max flex-1 items-center justify-center", className)}
    {...props}
  >
    {children}
    <NavigationMenuViewport />
  </NavigationMenuPrimitive.Root>
));
NavigationMenu.displayName = NavigationMenuPrimitive.Root.displayName;

const NavigationMenuList = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.List>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.List
    ref={ref}
    className={cn("group flex flex-1 list-none items-center justify-center space-x-1", className)}
    {...props}
  />
));
NavigationMenuList.displayName = NavigationMenuPrimitive.List.displayName;

const NavigationMenuItem = NavigationMenuPrimitive.Item;

const navigationMenuTriggerStyle = cva(
  "group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50",
);

const NavigationMenuTrigger = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <NavigationMenuPrimitive.Trigger
    ref={ref}
    className={cn(navigationMenuTriggerStyle(), "group", className)}
    {...props}
  >
    {children}{" "}
    <ChevronDown
      className="relative top-[1px] ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180"
      aria-hidden="true"
    />
  </NavigationMenuPrimitive.Trigger>
));
NavigationMenuTrigger.displayName = NavigationMenuPrimitive.Trigger.displayName;

const NavigationMenuContent = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Content>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Content
    ref={ref}
    className={cn(
      "left-0 top-0 w-full data-[motion^=from-]:animate-in data-[motion^=to-]:animate-out data-[motion^=from-]:fade-in data-[motion^=to-]:fade-out data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52 md:absolute md:w-auto",
      className,
    )}
    {...props}
  />
));
NavigationMenuContent.displayName = NavigationMenuPrimitive.Content.displayName;

const NavigationMenuLink = NavigationMenuPrimitive.Link;

const NavigationMenuViewport = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Viewport>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Viewport>
>(({ className, ...props }, ref) => (
  <div className={cn("absolute left-0 top-full flex justify-center")}>
    <NavigationMenuPrimitive.Viewport
      className={cn(
        "origin-top-center relative mt-1.5 h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-90 md:w-[var(--radix-navigation-menu-viewport-width)]",
        className,
      )}
      ref={ref}
      {...props}
    />
  </div>
));
NavigationMenuViewport.displayName = NavigationMenuPrimitive.Viewport.displayName;

const NavigationMenuIndicator = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Indicator>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Indicator>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Indicator
    ref={ref}
    className={cn(
      "top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden data-[state=visible]:animate-in data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:fade-in",
      className,
    )}
    {...props}
  >
    <div className="relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-border shadow-md" />
  </NavigationMenuPrimitive.Indicator>
));
NavigationMenuIndicator.displayName = NavigationMenuPrimitive.Indicator.displayName;

export {
  navigationMenuTriggerStyle,
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
};

```

### src/components/ui/pagination.tsx

```ts
import * as React from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";

import { cn } from "@/lib/utils";
import { ButtonProps, buttonVariants } from "@/components/ui/button";

const Pagination = ({ className, ...props }: React.ComponentProps<"nav">) => (
  <nav
    role="navigation"
    aria-label="pagination"
    className={cn("mx-auto flex w-full justify-center", className)}
    {...props}
  />
);
Pagination.displayName = "Pagination";

const PaginationContent = React.forwardRef<HTMLUListElement, React.ComponentProps<"ul">>(
  ({ className, ...props }, ref) => (
    <ul ref={ref} className={cn("flex flex-row items-center gap-1", className)} {...props} />
  ),
);
PaginationContent.displayName = "PaginationContent";

const PaginationItem = React.forwardRef<HTMLLIElement, React.ComponentProps<"li">>(({ className, ...props }, ref) => (
  <li ref={ref} className={cn("", className)} {...props} />
));
PaginationItem.displayName = "PaginationItem";

type PaginationLinkProps = {
  isActive?: boolean;
} & Pick<ButtonProps, "size"> &
  React.ComponentProps<"a">;

const PaginationLink = ({ className, isActive, size = "icon", ...props }: PaginationLinkProps) => (
  <a
    aria-current={isActive ? "page" : undefined}
    className={cn(
      buttonVariants({
        variant: isActive ? "outline" : "ghost",
        size,
      }),
      className,
    )}
    {...props}
  />
);
PaginationLink.displayName = "PaginationLink";

const PaginationPrevious = ({ className, ...props }: React.ComponentProps<typeof PaginationLink>) => (
  <PaginationLink aria-label="Go to previous page" size="default" className={cn("gap-1 pl-2.5", className)} {...props}>
    <ChevronLeft className="h-4 w-4" />
    <span>Previous</span>
  </PaginationLink>
);
PaginationPrevious.displayName = "PaginationPrevious";

const PaginationNext = ({ className, ...props }: React.ComponentProps<typeof PaginationLink>) => (
  <PaginationLink aria-label="Go to next page" size="default" className={cn("gap-1 pr-2.5", className)} {...props}>
    <span>Next</span>
    <ChevronRight className="h-4 w-4" />
  </PaginationLink>
);
PaginationNext.displayName = "PaginationNext";

const PaginationEllipsis = ({ className, ...props }: React.ComponentProps<"span">) => (
  <span aria-hidden className={cn("flex h-9 w-9 items-center justify-center", className)} {...props}>
    <MoreHorizontal className="h-4 w-4" />
    <span className="sr-only">More pages</span>
  </span>
);
PaginationEllipsis.displayName = "PaginationEllipsis";

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
};

```

### src/components/ui/popover.tsx

```ts
import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";

import { cn } from "@/lib/utils";

const Popover = PopoverPrimitive.Root;

const PopoverTrigger = PopoverPrimitive.Trigger;

const PopoverContent = React.forwardRef<
  React.ElementRef<typeof PopoverPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>
>(({ className, align = "center", sideOffset = 4, ...props }, ref) => (
  <PopoverPrimitive.Portal>
    <PopoverPrimitive.Content
      ref={ref}
      align={align}
      sideOffset={sideOffset}
      className={cn(
        "z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className,
      )}
      {...props}
    />
  </PopoverPrimitive.Portal>
));
PopoverContent.displayName = PopoverPrimitive.Content.displayName;

export { Popover, PopoverTrigger, PopoverContent };

```

### src/components/ui/progress.tsx

```ts
import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";

import { cn } from "@/lib/utils";

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>
>(({ className, value, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    className={cn("relative h-4 w-full overflow-hidden rounded-full bg-secondary", className)}
    {...props}
  >
    <ProgressPrimitive.Indicator
      className="h-full w-full flex-1 bg-primary transition-all"
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </ProgressPrimitive.Root>
));
Progress.displayName = ProgressPrimitive.Root.displayName;

export { Progress };

```

### src/components/ui/radio-group.tsx

```ts
import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { Circle } from "lucide-react";

import { cn } from "@/lib/utils";

const RadioGroup = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>
>(({ className, ...props }, ref) => {
  return <RadioGroupPrimitive.Root className={cn("grid gap-2", className)} {...props} ref={ref} />;
});
RadioGroup.displayName = RadioGroupPrimitive.Root.displayName;

const RadioGroupItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>
>(({ className, ...props }, ref) => {
  return (
    <RadioGroupPrimitive.Item
      ref={ref}
      className={cn(
        "aspect-square h-4 w-4 rounded-full border border-primary text-primary ring-offset-background focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
        <Circle className="h-2.5 w-2.5 fill-current text-current" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
});
RadioGroupItem.displayName = RadioGroupPrimitive.Item.displayName;

export { RadioGroup, RadioGroupItem };

```

### src/components/ui/resizable.tsx

```ts
import { GripVertical } from "lucide-react";
import * as ResizablePrimitive from "react-resizable-panels";

import { cn } from "@/lib/utils";

const ResizablePanelGroup = ({ className, ...props }: React.ComponentProps<typeof ResizablePrimitive.PanelGroup>) => (
  <ResizablePrimitive.PanelGroup
    className={cn("flex h-full w-full data-[panel-group-direction=vertical]:flex-col", className)}
    {...props}
  />
);

const ResizablePanel = ResizablePrimitive.Panel;

const ResizableHandle = ({
  withHandle,
  className,
  ...props
}: React.ComponentProps<typeof ResizablePrimitive.PanelResizeHandle> & {
  withHandle?: boolean;
}) => (
  <ResizablePrimitive.PanelResizeHandle
    className={cn(
      "relative flex w-px items-center justify-center bg-border after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 data-[panel-group-direction=vertical]:h-px data-[panel-group-direction=vertical]:w-full data-[panel-group-direction=vertical]:after:left-0 data-[panel-group-direction=vertical]:after:h-1 data-[panel-group-direction=vertical]:after:w-full data-[panel-group-direction=vertical]:after:-translate-y-1/2 data-[panel-group-direction=vertical]:after:translate-x-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-1 [&[data-panel-group-direction=vertical]>div]:rotate-90",
      className,
    )}
    {...props}
  >
    {withHandle && (
      <div className="z-10 flex h-4 w-3 items-center justify-center rounded-sm border bg-border">
        <GripVertical className="h-2.5 w-2.5" />
      </div>
    )}
  </ResizablePrimitive.PanelResizeHandle>
);

export { ResizablePanelGroup, ResizablePanel, ResizableHandle };

```

### src/components/ui/scroll-area.tsx

```ts
import * as React from "react";
import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area";

import { cn } from "@/lib/utils";

const ScrollArea = React.forwardRef<
  React.ElementRef<typeof ScrollAreaPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.Root>
>(({ className, children, ...props }, ref) => (
  <ScrollAreaPrimitive.Root ref={ref} className={cn("relative overflow-hidden", className)} {...props}>
    <ScrollAreaPrimitive.Viewport className="h-full w-full rounded-[inherit]">{children}</ScrollAreaPrimitive.Viewport>
    <ScrollBar />
    <ScrollAreaPrimitive.Corner />
  </ScrollAreaPrimitive.Root>
));
ScrollArea.displayName = ScrollAreaPrimitive.Root.displayName;

const ScrollBar = React.forwardRef<
  React.ElementRef<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>,
  React.ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>
>(({ className, orientation = "vertical", ...props }, ref) => (
  <ScrollAreaPrimitive.ScrollAreaScrollbar
    ref={ref}
    orientation={orientation}
    className={cn(
      "flex touch-none select-none transition-colors",
      orientation === "vertical" && "h-full w-2.5 border-l border-l-transparent p-[1px]",
      orientation === "horizontal" && "h-2.5 flex-col border-t border-t-transparent p-[1px]",
      className,
    )}
    {...props}
  >
    <ScrollAreaPrimitive.ScrollAreaThumb className="relative flex-1 rounded-full bg-border" />
  </ScrollAreaPrimitive.ScrollAreaScrollbar>
));
ScrollBar.displayName = ScrollAreaPrimitive.ScrollAreaScrollbar.displayName;

export { ScrollArea, ScrollBar };

```

### src/components/ui/select.tsx

```ts
import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown, ChevronUp } from "lucide-react";

import { cn } from "@/lib/utils";

const Select = SelectPrimitive.Root;

const SelectGroup = SelectPrimitive.Group;

const SelectValue = SelectPrimitive.Value;

const SelectTrigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Trigger
    ref={ref}
    className={cn(
      "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
      className,
    )}
    {...props}
  >
    {children}
    <SelectPrimitive.Icon asChild>
      <ChevronDown className="h-4 w-4 opacity-50" />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
));
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;

const SelectScrollUpButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollUpButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollUpButton
    ref={ref}
    className={cn("flex cursor-default items-center justify-center py-1", className)}
    {...props}
  >
    <ChevronUp className="h-4 w-4" />
  </SelectPrimitive.ScrollUpButton>
));
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName;

const SelectScrollDownButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollDownButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollDownButton
    ref={ref}
    className={cn("flex cursor-default items-center justify-center py-1", className)}
    {...props}
  >
    <ChevronDown className="h-4 w-4" />
  </SelectPrimitive.ScrollDownButton>
));
SelectScrollDownButton.displayName = SelectPrimitive.ScrollDownButton.displayName;

const SelectContent = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = "popper", ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      className={cn(
        "relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        position === "popper" &&
          "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
        className,
      )}
      position={position}
      {...props}
    >
      <SelectScrollUpButton />
      <SelectPrimitive.Viewport
        className={cn(
          "p-1",
          position === "popper" &&
            "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]",
        )}
      >
        {children}
      </SelectPrimitive.Viewport>
      <SelectScrollDownButton />
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
));
SelectContent.displayName = SelectPrimitive.Content.displayName;

const SelectLabel = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label ref={ref} className={cn("py-1.5 pl-8 pr-2 text-sm font-semibold", className)} {...props} />
));
SelectLabel.displayName = SelectPrimitive.Label.displayName;

const SelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground",
      className,
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <SelectPrimitive.ItemIndicator>
        <Check className="h-4 w-4" />
      </SelectPrimitive.ItemIndicator>
    </span>

    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
));
SelectItem.displayName = SelectPrimitive.Item.displayName;

const SelectSeparator = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator ref={ref} className={cn("-mx-1 my-1 h-px bg-muted", className)} {...props} />
));
SelectSeparator.displayName = SelectPrimitive.Separator.displayName;

export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  SelectScrollUpButton,
  SelectScrollDownButton,
};

```

### src/components/ui/separator.tsx

```ts
import * as React from "react";
import * as SeparatorPrimitive from "@radix-ui/react-separator";

import { cn } from "@/lib/utils";

const Separator = React.forwardRef<
  React.ElementRef<typeof SeparatorPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root>
>(({ className, orientation = "horizontal", decorative = true, ...props }, ref) => (
  <SeparatorPrimitive.Root
    ref={ref}
    decorative={decorative}
    orientation={orientation}
    className={cn("shrink-0 bg-border", orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]", className)}
    {...props}
  />
));
Separator.displayName = SeparatorPrimitive.Root.displayName;

export { Separator };

```

### src/components/ui/sheet.tsx

```ts
import * as SheetPrimitive from "@radix-ui/react-dialog";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/utils";

const Sheet = SheetPrimitive.Root;

const SheetTrigger = SheetPrimitive.Trigger;

const SheetClose = SheetPrimitive.Close;

const SheetPortal = SheetPrimitive.Portal;

const SheetOverlay = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Overlay
    className={cn(
      "fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className,
    )}
    {...props}
    ref={ref}
  />
));
SheetOverlay.displayName = SheetPrimitive.Overlay.displayName;

const sheetVariants = cva(
  "fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
  {
    variants: {
      side: {
        top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
        bottom:
          "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
        left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
        right:
          "inset-y-0 right-0 h-full w-3/4  border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm",
      },
    },
    defaultVariants: {
      side: "right",
    },
  },
);

interface SheetContentProps
  extends React.ComponentPropsWithoutRef<typeof SheetPrimitive.Content>,
    VariantProps<typeof sheetVariants> {}

const SheetContent = React.forwardRef<React.ElementRef<typeof SheetPrimitive.Content>, SheetContentProps>(
  ({ side = "right", className, children, ...props }, ref) => (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content ref={ref} className={cn(sheetVariants({ side }), className)} {...props}>
        {children}
        <SheetPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity data-[state=open]:bg-secondary hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none">
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </SheetPrimitive.Close>
      </SheetPrimitive.Content>
    </SheetPortal>
  ),
);
SheetContent.displayName = SheetPrimitive.Content.displayName;

const SheetHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col space-y-2 text-center sm:text-left", className)} {...props} />
);
SheetHeader.displayName = "SheetHeader";

const SheetFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className)} {...props} />
);
SheetFooter.displayName = "SheetFooter";

const SheetTitle = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Title>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Title ref={ref} className={cn("text-lg font-semibold text-foreground", className)} {...props} />
));
SheetTitle.displayName = SheetPrimitive.Title.displayName;

const SheetDescription = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Description>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Description ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
));
SheetDescription.displayName = SheetPrimitive.Description.displayName;

export {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetOverlay,
  SheetPortal,
  SheetTitle,
  SheetTrigger,
};

```

### src/components/ui/sidebar.tsx

```ts
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { VariantProps, cva } from "class-variance-authority";
import { PanelLeft } from "lucide-react";

import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const SIDEBAR_COOKIE_NAME = "sidebar:state";
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
const SIDEBAR_WIDTH = "16rem";
const SIDEBAR_WIDTH_MOBILE = "18rem";
const SIDEBAR_WIDTH_ICON = "3rem";
const SIDEBAR_KEYBOARD_SHORTCUT = "b";

type SidebarContext = {
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: (open: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
};

const SidebarContext = React.createContext<SidebarContext | null>(null);

function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }

  return context;
}

const SidebarProvider = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    defaultOpen?: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
  }
>(({ defaultOpen = true, open: openProp, onOpenChange: setOpenProp, className, style, children, ...props }, ref) => {
  const isMobile = useIsMobile();
  const [openMobile, setOpenMobile] = React.useState(false);

  // This is the internal state of the sidebar.
  // We use openProp and setOpenProp for control from outside the component.
  const [_open, _setOpen] = React.useState(defaultOpen);
  const open = openProp ?? _open;
  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === "function" ? value(open) : value;
      if (setOpenProp) {
        setOpenProp(openState);
      } else {
        _setOpen(openState);
      }

      // This sets the cookie to keep the sidebar state.
      document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
    },
    [setOpenProp, open],
  );

  // Helper to toggle the sidebar.
  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open);
  }, [isMobile, setOpen, setOpenMobile]);

  // Adds a keyboard shortcut to toggle the sidebar.
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === SIDEBAR_KEYBOARD_SHORTCUT && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        toggleSidebar();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleSidebar]);

  // We add a state so that we can do data-state="expanded" or "collapsed".
  // This makes it easier to style the sidebar with Tailwind classes.
  const state = open ? "expanded" : "collapsed";

  const contextValue = React.useMemo<SidebarContext>(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
    }),
    [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar],
  );

  return (
    <SidebarContext.Provider value={contextValue}>
      <TooltipProvider delayDuration={0}>
        <div
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH,
              "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
              ...style,
            } as React.CSSProperties
          }
          className={cn("group/sidebar-wrapper flex min-h-svh w-full has-[[data-variant=inset]]:bg-sidebar", className)}
          ref={ref}
          {...props}
        >
          {children}
        </div>
      </TooltipProvider>
    </SidebarContext.Provider>
  );
});
SidebarProvider.displayName = "SidebarProvider";

const Sidebar = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    side?: "left" | "right";
    variant?: "sidebar" | "floating" | "inset";
    collapsible?: "offcanvas" | "icon" | "none";
  }
>(({ side = "left", variant = "sidebar", collapsible = "offcanvas", className, children, ...props }, ref) => {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar();

  if (collapsible === "none") {
    return (
      <div
        className={cn("flex h-full w-[--sidebar-width] flex-col bg-sidebar text-sidebar-foreground", className)}
        ref={ref}
        {...props}
      >
        {children}
      </div>
    );
  }

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
        <SheetContent
          data-sidebar="sidebar"
          data-mobile="true"
          className="w-[--sidebar-width] bg-sidebar p-0 text-sidebar-foreground [&>button]:hidden"
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH_MOBILE,
            } as React.CSSProperties
          }
          side={side}
        >
          <div className="flex h-full w-full flex-col">{children}</div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <div
      ref={ref}
      className="group peer hidden text-sidebar-foreground md:block"
      data-state={state}
      data-collapsible={state === "collapsed" ? collapsible : ""}
      data-variant={variant}
      data-side={side}
    >
      {/* This is what handles the sidebar gap on desktop */}
      <div
        className={cn(
          "relative h-svh w-[--sidebar-width] bg-transparent transition-[width] duration-200 ease-linear",
          "group-data-[collapsible=offcanvas]:w-0",
          "group-data-[side=right]:rotate-180",
          variant === "floating" || variant === "inset"
            ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4))]"
            : "group-data-[collapsible=icon]:w-[--sidebar-width-icon]",
        )}
      />
      <div
        className={cn(
          "fixed inset-y-0 z-10 hidden h-svh w-[--sidebar-width] transition-[left,right,width] duration-200 ease-linear md:flex",
          side === "left"
            ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]"
            : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]",
          // Adjust the padding for floating and inset variants.
          variant === "floating" || variant === "inset"
            ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4)_+2px)]"
            : "group-data-[collapsible=icon]:w-[--sidebar-width-icon] group-data-[side=left]:border-r group-data-[side=right]:border-l",
          className,
        )}
        {...props}
      >
        <div
          data-sidebar="sidebar"
          className="flex h-full w-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:border-sidebar-border group-data-[variant=floating]:shadow"
        >
          {children}
        </div>
      </div>
    </div>
  );
});
Sidebar.displayName = "Sidebar";

const SidebarTrigger = React.forwardRef<React.ElementRef<typeof Button>, React.ComponentProps<typeof Button>>(
  ({ className, onClick, ...props }, ref) => {
    const { toggleSidebar } = useSidebar();

    return (
      <Button
        ref={ref}
        data-sidebar="trigger"
        variant="ghost"
        size="icon"
        className={cn("h-7 w-7", className)}
        onClick={(event) => {
          onClick?.(event);
          toggleSidebar();
        }}
        {...props}
      >
        <PanelLeft />
        <span className="sr-only">Toggle Sidebar</span>
      </Button>
    );
  },
);
SidebarTrigger.displayName = "SidebarTrigger";

const SidebarRail = React.forwardRef<HTMLButtonElement, React.ComponentProps<"button">>(
  ({ className, ...props }, ref) => {
    const { toggleSidebar } = useSidebar();

    return (
      <button
        ref={ref}
        data-sidebar="rail"
        aria-label="Toggle Sidebar"
        tabIndex={-1}
        onClick={toggleSidebar}
        title="Toggle Sidebar"
        className={cn(
          "absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] group-data-[side=left]:-right-4 group-data-[side=right]:left-0 hover:after:bg-sidebar-border sm:flex",
          "[[data-side=left]_&]:cursor-w-resize [[data-side=right]_&]:cursor-e-resize",
          "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
          "group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full group-data-[collapsible=offcanvas]:hover:bg-sidebar",
          "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2",
          "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2",
          className,
        )}
        {...props}
      />
    );
  },
);
SidebarRail.displayName = "SidebarRail";

const SidebarInset = React.forwardRef<HTMLDivElement, React.ComponentProps<"main">>(({ className, ...props }, ref) => {
  return (
    <main
      ref={ref}
      className={cn(
        "relative flex min-h-svh flex-1 flex-col bg-background",
        "peer-data-[variant=inset]:min-h-[calc(100svh-theme(spacing.4))] md:peer-data-[variant=inset]:m-2 md:peer-data-[state=collapsed]:peer-data-[variant=inset]:ml-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow",
        className,
      )}
      {...props}
    />
  );
});
SidebarInset.displayName = "SidebarInset";

const SidebarInput = React.forwardRef<React.ElementRef<typeof Input>, React.ComponentProps<typeof Input>>(
  ({ className, ...props }, ref) => {
    return (
      <Input
        ref={ref}
        data-sidebar="input"
        className={cn(
          "h-8 w-full bg-background shadow-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
          className,
        )}
        {...props}
      />
    );
  },
);
SidebarInput.displayName = "SidebarInput";

const SidebarHeader = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(({ className, ...props }, ref) => {
  return <div ref={ref} data-sidebar="header" className={cn("flex flex-col gap-2 p-2", className)} {...props} />;
});
SidebarHeader.displayName = "SidebarHeader";

const SidebarFooter = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(({ className, ...props }, ref) => {
  return <div ref={ref} data-sidebar="footer" className={cn("flex flex-col gap-2 p-2", className)} {...props} />;
});
SidebarFooter.displayName = "SidebarFooter";

const SidebarSeparator = React.forwardRef<React.ElementRef<typeof Separator>, React.ComponentProps<typeof Separator>>(
  ({ className, ...props }, ref) => {
    return (
      <Separator
        ref={ref}
        data-sidebar="separator"
        className={cn("mx-2 w-auto bg-sidebar-border", className)}
        {...props}
      />
    );
  },
);
SidebarSeparator.displayName = "SidebarSeparator";

const SidebarContent = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-sidebar="content"
      className={cn(
        "flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden",
        className,
      )}
      {...props}
    />
  );
});
SidebarContent.displayName = "SidebarContent";

const SidebarGroup = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-sidebar="group"
      className={cn("relative flex w-full min-w-0 flex-col p-2", className)}
      {...props}
    />
  );
});
SidebarGroup.displayName = "SidebarGroup";

const SidebarGroupLabel = React.forwardRef<HTMLDivElement, React.ComponentProps<"div"> & { asChild?: boolean }>(
  ({ className, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "div";

    return (
      <Comp
        ref={ref}
        data-sidebar="group-label"
        className={cn(
          "flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-sidebar-foreground/70 outline-none ring-sidebar-ring transition-[margin,opa] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
          "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0",
          className,
        )}
        {...props}
      />
    );
  },
);
SidebarGroupLabel.displayName = "SidebarGroupLabel";

const SidebarGroupAction = React.forwardRef<HTMLButtonElement, React.ComponentProps<"button"> & { asChild?: boolean }>(
  ({ className, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref}
        data-sidebar="group-action"
        className={cn(
          "absolute right-3 top-3.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground outline-none ring-sidebar-ring transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
          // Increases the hit area of the button on mobile.
          "after:absolute after:-inset-2 after:md:hidden",
          "group-data-[collapsible=icon]:hidden",
          className,
        )}
        {...props}
      />
    );
  },
);
SidebarGroupAction.displayName = "SidebarGroupAction";

const SidebarGroupContent = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-sidebar="group-content" className={cn("w-full text-sm", className)} {...props} />
  ),
);
SidebarGroupContent.displayName = "SidebarGroupContent";

const SidebarMenu = React.forwardRef<HTMLUListElement, React.ComponentProps<"ul">>(({ className, ...props }, ref) => (
  <ul ref={ref} data-sidebar="menu" className={cn("flex w-full min-w-0 flex-col gap-1", className)} {...props} />
));
SidebarMenu.displayName = "SidebarMenu";

const SidebarMenuItem = React.forwardRef<HTMLLIElement, React.ComponentProps<"li">>(({ className, ...props }, ref) => (
  <li ref={ref} data-sidebar="menu-item" className={cn("group/menu-item relative", className)} {...props} />
));
SidebarMenuItem.displayName = "SidebarMenuItem";

const sidebarMenuButtonVariants = cva(
  "peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-none ring-sidebar-ring transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 group-has-[[data-sidebar=menu-action]]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:!size-8 group-data-[collapsible=icon]:!p-2 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        outline:
          "bg-background shadow-[0_0_0_1px_hsl(var(--sidebar-border))] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_hsl(var(--sidebar-accent))]",
      },
      size: {
        default: "h-8 text-sm",
        sm: "h-7 text-xs",
        lg: "h-12 text-sm group-data-[collapsible=icon]:!p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

const SidebarMenuButton = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> & {
    asChild?: boolean;
    isActive?: boolean;
    tooltip?: string | React.ComponentProps<typeof TooltipContent>;
  } & VariantProps<typeof sidebarMenuButtonVariants>
>(({ asChild = false, isActive = false, variant = "default", size = "default", tooltip, className, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  const { isMobile, state } = useSidebar();

  const button = (
    <Comp
      ref={ref}
      data-sidebar="menu-button"
      data-size={size}
      data-active={isActive}
      className={cn(sidebarMenuButtonVariants({ variant, size }), className)}
      {...props}
    />
  );

  if (!tooltip) {
    return button;
  }

  if (typeof tooltip === "string") {
    tooltip = {
      children: tooltip,
    };
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent side="right" align="center" hidden={state !== "collapsed" || isMobile} {...tooltip} />
    </Tooltip>
  );
});
SidebarMenuButton.displayName = "SidebarMenuButton";

const SidebarMenuAction = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> & {
    asChild?: boolean;
    showOnHover?: boolean;
  }
>(({ className, asChild = false, showOnHover = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      ref={ref}
      data-sidebar="menu-action"
      className={cn(
        "absolute right-1 top-1.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground outline-none ring-sidebar-ring transition-transform peer-hover/menu-button:text-sidebar-accent-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
        // Increases the hit area of the button on mobile.
        "after:absolute after:-inset-2 after:md:hidden",
        "peer-data-[size=sm]/menu-button:top-1",
        "peer-data-[size=default]/menu-button:top-1.5",
        "peer-data-[size=lg]/menu-button:top-2.5",
        "group-data-[collapsible=icon]:hidden",
        showOnHover &&
          "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 peer-data-[active=true]/menu-button:text-sidebar-accent-foreground md:opacity-0",
        className,
      )}
      {...props}
    />
  );
});
SidebarMenuAction.displayName = "SidebarMenuAction";

const SidebarMenuBadge = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      data-sidebar="menu-badge"
      className={cn(
        "pointer-events-none absolute right-1 flex h-5 min-w-5 select-none items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums text-sidebar-foreground",
        "peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:text-sidebar-accent-foreground",
        "peer-data-[size=sm]/menu-button:top-1",
        "peer-data-[size=default]/menu-button:top-1.5",
        "peer-data-[size=lg]/menu-button:top-2.5",
        "group-data-[collapsible=icon]:hidden",
        className,
      )}
      {...props}
    />
  ),
);
SidebarMenuBadge.displayName = "SidebarMenuBadge";

const SidebarMenuSkeleton = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    showIcon?: boolean;
  }
>(({ className, showIcon = false, ...props }, ref) => {
  // Random width between 50 to 90%.
  const width = React.useMemo(() => {
    return `${Math.floor(Math.random() * 40) + 50}%`;
  }, []);

  return (
    <div
      ref={ref}
      data-sidebar="menu-skeleton"
      className={cn("flex h-8 items-center gap-2 rounded-md px-2", className)}
      {...props}
    >
      {showIcon && <Skeleton className="size-4 rounded-md" data-sidebar="menu-skeleton-icon" />}
      <Skeleton
        className="h-4 max-w-[--skeleton-width] flex-1"
        data-sidebar="menu-skeleton-text"
        style={
          {
            "--skeleton-width": width,
          } as React.CSSProperties
        }
      />
    </div>
  );
});
SidebarMenuSkeleton.displayName = "SidebarMenuSkeleton";

const SidebarMenuSub = React.forwardRef<HTMLUListElement, React.ComponentProps<"ul">>(
  ({ className, ...props }, ref) => (
    <ul
      ref={ref}
      data-sidebar="menu-sub"
      className={cn(
        "mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-sidebar-border px-2.5 py-0.5",
        "group-data-[collapsible=icon]:hidden",
        className,
      )}
      {...props}
    />
  ),
);
SidebarMenuSub.displayName = "SidebarMenuSub";

const SidebarMenuSubItem = React.forwardRef<HTMLLIElement, React.ComponentProps<"li">>(({ ...props }, ref) => (
  <li ref={ref} {...props} />
));
SidebarMenuSubItem.displayName = "SidebarMenuSubItem";

const SidebarMenuSubButton = React.forwardRef<
  HTMLAnchorElement,
  React.ComponentProps<"a"> & {
    asChild?: boolean;
    size?: "sm" | "md";
    isActive?: boolean;
  }
>(({ asChild = false, size = "md", isActive, className, ...props }, ref) => {
  const Comp = asChild ? Slot : "a";

  return (
    <Comp
      ref={ref}
      data-sidebar="menu-sub-button"
      data-size={size}
      data-active={isActive}
      className={cn(
        "flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-sidebar-foreground outline-none ring-sidebar-ring aria-disabled:pointer-events-none aria-disabled:opacity-50 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-sidebar-accent-foreground",
        "data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground",
        size === "sm" && "text-xs",
        size === "md" && "text-sm",
        "group-data-[collapsible=icon]:hidden",
        className,
      )}
      {...props}
    />
  );
});
SidebarMenuSubButton.displayName = "SidebarMenuSubButton";

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
};

```

### src/components/ui/skeleton.tsx

```ts
import { cn } from "@/lib/utils";

function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("animate-pulse rounded-md bg-muted", className)} {...props} />;
}

export { Skeleton };

```

### src/components/ui/slider.tsx

```ts
import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";

import { cn } from "@/lib/utils";

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SliderPrimitive.Root
    ref={ref}
    className={cn("relative flex w-full touch-none select-none items-center", className)}
    {...props}
  >
    <SliderPrimitive.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-secondary">
      <SliderPrimitive.Range className="absolute h-full bg-primary" />
    </SliderPrimitive.Track>
    <SliderPrimitive.Thumb className="block h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50" />
  </SliderPrimitive.Root>
));
Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };

```

### src/components/ui/sonner.tsx

```ts
import { useTheme } from "next-themes";
import { Toaster as Sonner, toast } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
        },
      }}
      {...props}
    />
  );
};

export { Toaster, toast };

```

### src/components/ui/switch.tsx

```ts
import * as React from "react";
import * as SwitchPrimitives from "@radix-ui/react-switch";

import { cn } from "@/lib/utils";

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitives.Root
    className={cn(
      "peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb
      className={cn(
        "pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0",
      )}
    />
  </SwitchPrimitives.Root>
));
Switch.displayName = SwitchPrimitives.Root.displayName;

export { Switch };

```

### src/components/ui/table.tsx

```ts
import * as React from "react";

import { cn } from "@/lib/utils";

const Table = React.forwardRef<HTMLTableElement, React.HTMLAttributes<HTMLTableElement>>(
  ({ className, ...props }, ref) => (
    <div className="relative w-full overflow-auto">
      <table ref={ref} className={cn("w-full caption-bottom text-sm", className)} {...props} />
    </div>
  ),
);
Table.displayName = "Table";

const TableHeader = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => <thead ref={ref} className={cn("[&_tr]:border-b", className)} {...props} />,
);
TableHeader.displayName = "TableHeader";

const TableBody = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => (
    <tbody ref={ref} className={cn("[&_tr:last-child]:border-0", className)} {...props} />
  ),
);
TableBody.displayName = "TableBody";

const TableFooter = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => (
    <tfoot ref={ref} className={cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className)} {...props} />
  ),
);
TableFooter.displayName = "TableFooter";

const TableRow = React.forwardRef<HTMLTableRowElement, React.HTMLAttributes<HTMLTableRowElement>>(
  ({ className, ...props }, ref) => (
    <tr
      ref={ref}
      className={cn("border-b transition-colors data-[state=selected]:bg-muted hover:bg-muted/50", className)}
      {...props}
    />
  ),
);
TableRow.displayName = "TableRow";

const TableHead = React.forwardRef<HTMLTableCellElement, React.ThHTMLAttributes<HTMLTableCellElement>>(
  ({ className, ...props }, ref) => (
    <th
      ref={ref}
      className={cn(
        "h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0",
        className,
      )}
      {...props}
    />
  ),
);
TableHead.displayName = "TableHead";

const TableCell = React.forwardRef<HTMLTableCellElement, React.TdHTMLAttributes<HTMLTableCellElement>>(
  ({ className, ...props }, ref) => (
    <td ref={ref} className={cn("p-4 align-middle [&:has([role=checkbox])]:pr-0", className)} {...props} />
  ),
);
TableCell.displayName = "TableCell";

const TableCaption = React.forwardRef<HTMLTableCaptionElement, React.HTMLAttributes<HTMLTableCaptionElement>>(
  ({ className, ...props }, ref) => (
    <caption ref={ref} className={cn("mt-4 text-sm text-muted-foreground", className)} {...props} />
  ),
);
TableCaption.displayName = "TableCaption";

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption };

```

### src/components/ui/tabs.tsx

```ts
import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";

import { cn } from "@/lib/utils";

const Tabs = TabsPrimitive.Root;

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground",
      className,
    )}
    {...props}
  />
));
TabsList.displayName = TabsPrimitive.List.displayName;

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
      className,
    )}
    {...props}
  />
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      className,
    )}
    {...props}
  />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsList, TabsTrigger, TabsContent };

```

### src/components/ui/textarea.tsx

```ts
import * as React from "react";

import { cn } from "@/lib/utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Textarea };

```

### src/components/ui/toast.tsx

```ts
import * as React from "react";
import * as ToastPrimitives from "@radix-ui/react-toast";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";

const ToastProvider = ToastPrimitives.Provider;

const ToastViewport = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Viewport>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Viewport>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Viewport
    ref={ref}
    className={cn(
      "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
      className,
    )}
    {...props}
  />
));
ToastViewport.displayName = ToastPrimitives.Viewport.displayName;

const toastVariants = cva(
  "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
  {
    variants: {
      variant: {
        default: "border bg-background text-foreground",
        destructive: "destructive group border-destructive bg-destructive text-destructive-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

const Toast = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root> & VariantProps<typeof toastVariants>
>(({ className, variant, ...props }, ref) => {
  return <ToastPrimitives.Root ref={ref} className={cn(toastVariants({ variant }), className)} {...props} />;
});
Toast.displayName = ToastPrimitives.Root.displayName;

const ToastAction = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Action>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Action>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Action
    ref={ref}
    className={cn(
      "inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors group-[.destructive]:border-muted/40 hover:bg-secondary group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 group-[.destructive]:focus:ring-destructive disabled:pointer-events-none disabled:opacity-50",
      className,
    )}
    {...props}
  />
));
ToastAction.displayName = ToastPrimitives.Action.displayName;

const ToastClose = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Close>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Close>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Close
    ref={ref}
    className={cn(
      "absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity group-hover:opacity-100 group-[.destructive]:text-red-300 hover:text-foreground group-[.destructive]:hover:text-red-50 focus:opacity-100 focus:outline-none focus:ring-2 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600",
      className,
    )}
    toast-close=""
    {...props}
  >
    <X className="h-4 w-4" />
  </ToastPrimitives.Close>
));
ToastClose.displayName = ToastPrimitives.Close.displayName;

const ToastTitle = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Title>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Title>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Title ref={ref} className={cn("text-sm font-semibold", className)} {...props} />
));
ToastTitle.displayName = ToastPrimitives.Title.displayName;

const ToastDescription = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Description>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Description>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Description ref={ref} className={cn("text-sm opacity-90", className)} {...props} />
));
ToastDescription.displayName = ToastPrimitives.Description.displayName;

type ToastProps = React.ComponentPropsWithoutRef<typeof Toast>;

type ToastActionElement = React.ReactElement<typeof ToastAction>;

export {
  type ToastProps,
  type ToastActionElement,
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastAction,
};

```

### src/components/ui/toaster.tsx

```ts
import { useToast } from "@/hooks/use-toast";
import { Toast, ToastClose, ToastDescription, ToastProvider, ToastTitle, ToastViewport } from "@/components/ui/toast";

export function Toaster() {
  const { toasts } = useToast();

  return (
    <ToastProvider>
      {toasts.map(function ({ id, title, description, action, ...props }) {
        return (
          <Toast key={id} {...props}>
            <div className="grid gap-1">
              {title && <ToastTitle>{title}</ToastTitle>}
              {description && <ToastDescription>{description}</ToastDescription>}
            </div>
            {action}
            <ToastClose />
          </Toast>
        );
      })}
      <ToastViewport />
    </ToastProvider>
  );
}

```

### src/components/ui/toggle-group.tsx

```ts
import * as React from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import { type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { toggleVariants } from "@/components/ui/toggle";

const ToggleGroupContext = React.createContext<VariantProps<typeof toggleVariants>>({
  size: "default",
  variant: "default",
});

const ToggleGroup = React.forwardRef<
  React.ElementRef<typeof ToggleGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root> & VariantProps<typeof toggleVariants>
>(({ className, variant, size, children, ...props }, ref) => (
  <ToggleGroupPrimitive.Root ref={ref} className={cn("flex items-center justify-center gap-1", className)} {...props}>
    <ToggleGroupContext.Provider value={{ variant, size }}>{children}</ToggleGroupContext.Provider>
  </ToggleGroupPrimitive.Root>
));

ToggleGroup.displayName = ToggleGroupPrimitive.Root.displayName;

const ToggleGroupItem = React.forwardRef<
  React.ElementRef<typeof ToggleGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Item> & VariantProps<typeof toggleVariants>
>(({ className, children, variant, size, ...props }, ref) => {
  const context = React.useContext(ToggleGroupContext);

  return (
    <ToggleGroupPrimitive.Item
      ref={ref}
      className={cn(
        toggleVariants({
          variant: context.variant || variant,
          size: context.size || size,
        }),
        className,
      )}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  );
});

ToggleGroupItem.displayName = ToggleGroupPrimitive.Item.displayName;

export { ToggleGroup, ToggleGroupItem };

```

### src/components/ui/toggle.tsx

```ts
import * as React from "react";
import * as TogglePrimitive from "@radix-ui/react-toggle";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const toggleVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors hover:bg-muted hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border border-input bg-transparent hover:bg-accent hover:text-accent-foreground",
      },
      size: {
        default: "h-10 px-3",
        sm: "h-9 px-2.5",
        lg: "h-11 px-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

const Toggle = React.forwardRef<
  React.ElementRef<typeof TogglePrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof TogglePrimitive.Root> & VariantProps<typeof toggleVariants>
>(({ className, variant, size, ...props }, ref) => (
  <TogglePrimitive.Root ref={ref} className={cn(toggleVariants({ variant, size, className }))} {...props} />
));

Toggle.displayName = TogglePrimitive.Root.displayName;

export { Toggle, toggleVariants };

```

### src/components/ui/tooltip.tsx

```ts
import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";

import { cn } from "@/lib/utils";

const TooltipProvider = TooltipPrimitive.Provider;

const Tooltip = TooltipPrimitive.Root;

const TooltipTrigger = TooltipPrimitive.Trigger;

const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <TooltipPrimitive.Content
    ref={ref}
    sideOffset={sideOffset}
    className={cn(
      "z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      className,
    )}
    {...props}
  />
));
TooltipContent.displayName = TooltipPrimitive.Content.displayName;

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };

```

### src/components/ui/use-toast.ts

```ts
import { useToast, toast } from "@/hooks/use-toast";

export { useToast, toast };

```

### src/hooks/use-mobile.tsx

```ts
import * as React from "react";

const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined);

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    mql.addEventListener("change", onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return !!isMobile;
}

```

### src/hooks/use-toast.ts

```ts
import * as React from "react";

import type { ToastActionElement, ToastProps } from "@/components/ui/toast";

const TOAST_LIMIT = 1;
const TOAST_REMOVE_DELAY = 1000000;

type ToasterToast = ToastProps & {
  id: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: ToastActionElement;
};

const actionTypes = {
  ADD_TOAST: "ADD_TOAST",
  UPDATE_TOAST: "UPDATE_TOAST",
  DISMISS_TOAST: "DISMISS_TOAST",
  REMOVE_TOAST: "REMOVE_TOAST",
} as const;

let count = 0;

function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER;
  return count.toString();
}

type ActionType = typeof actionTypes;

type Action =
  | {
      type: ActionType["ADD_TOAST"];
      toast: ToasterToast;
    }
  | {
      type: ActionType["UPDATE_TOAST"];
      toast: Partial<ToasterToast>;
    }
  | {
      type: ActionType["DISMISS_TOAST"];
      toastId?: ToasterToast["id"];
    }
  | {
      type: ActionType["REMOVE_TOAST"];
      toastId?: ToasterToast["id"];
    };

interface State {
  toasts: ToasterToast[];
}

const toastTimeouts = new Map<string, ReturnType<typeof setTimeout>>();

const addToRemoveQueue = (toastId: string) => {
  if (toastTimeouts.has(toastId)) {
    return;
  }

  const timeout = setTimeout(() => {
    toastTimeouts.delete(toastId);
    dispatch({
      type: "REMOVE_TOAST",
      toastId: toastId,
    });
  }, TOAST_REMOVE_DELAY);

  toastTimeouts.set(toastId, timeout);
};

export const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "ADD_TOAST":
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT),
      };

    case "UPDATE_TOAST":
      return {
        ...state,
        toasts: state.toasts.map((t) => (t.id === action.toast.id ? { ...t, ...action.toast } : t)),
      };

    case "DISMISS_TOAST": {
      const { toastId } = action;

      // ! Side effects ! - This could be extracted into a dismissToast() action,
      // but I'll keep it here for simplicity
      if (toastId) {
        addToRemoveQueue(toastId);
      } else {
        state.toasts.forEach((toast) => {
          addToRemoveQueue(toast.id);
        });
      }

      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === toastId || toastId === undefined
            ? {
                ...t,
                open: false,
              }
            : t,
        ),
      };
    }
    case "REMOVE_TOAST":
      if (action.toastId === undefined) {
        return {
          ...state,
          toasts: [],
        };
      }
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.toastId),
      };
  }
};

const listeners: Array<(state: State) => void> = [];

let memoryState: State = { toasts: [] };

function dispatch(action: Action) {
  memoryState = reducer(memoryState, action);
  listeners.forEach((listener) => {
    listener(memoryState);
  });
}

type Toast = Omit<ToasterToast, "id">;

function toast({ ...props }: Toast) {
  const id = genId();

  const update = (props: ToasterToast) =>
    dispatch({
      type: "UPDATE_TOAST",
      toast: { ...props, id },
    });
  const dismiss = () => dispatch({ type: "DISMISS_TOAST", toastId: id });

  dispatch({
    type: "ADD_TOAST",
    toast: {
      ...props,
      id,
      open: true,
      onOpenChange: (open) => {
        if (!open) dismiss();
      },
    },
  });

  return {
    id: id,
    dismiss,
    update,
  };
}

function useToast() {
  const [state, setState] = React.useState<State>(memoryState);

  React.useEffect(() => {
    listeners.push(setState);
    return () => {
      const index = listeners.indexOf(setState);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    };
  }, [state]);

  return {
    ...state,
    toast,
    dismiss: (toastId?: string) => dispatch({ type: "DISMISS_TOAST", toastId }),
  };
}

export { useToast, toast };

```

### src/hooks/useAuth.tsx

```ts
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signUp: (email: string, password: string, displayName?: string) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<{ error: any }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        setLoading(false);
      }
    );

    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email: string, password: string, displayName?: string) => {
    // Use the current origin to ensure correct redirect URL
    const redirectUrl = `${window.location.origin}/`;
    console.log('Signup redirect URL:', redirectUrl); // Debug log
    
    // Basic validation before sending to Supabase
    if (!email.trim()) {
      return { error: { message: 'Email is required' } };
    }
    
    if (!password.trim()) {
      return { error: { message: 'Password is required' } };
    }
    
    if (password.length < 6) {
      return { error: { message: 'Password must be at least 6 characters long' } };
    }
    
    // Comprehensive email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return { 
        error: { 
          message: 'Email is not valid. Please enter a valid email address (e.g., user@example.com)' 
        } 
      };
    }
    
    // Check for common invalid email patterns
    if (email.includes('..') || email.startsWith('.') || email.endsWith('.')) {
      return { 
        error: { 
          message: 'Email format is invalid. Please check for consecutive dots or dots at the beginning/end.' 
        } 
      };
    }
    
    const { error } = await supabase.auth.signUp({
      email: email.toLowerCase().trim(), // Normalize email
      password,
      options: {
        emailRedirectTo: redirectUrl,
        data: {
          display_name: displayName || email.split('@')[0]
        }
      }
    });
    
    if (error) {
      console.error('SignUp Error:', error);
      
      // Provide specific error messages for different scenarios
      if (error.message.includes('invalid') || error.message.includes('Invalid')) {
        return { 
          error: { 
            message: 'Email is not valid or not supported. Please use Gmail, Yahoo, Outlook, or other major email providers.' 
          } 
        };
      } else if (error.message.includes('already registered') || error.message.includes('already been registered')) {
        return { 
          error: { 
            message: 'An account with this email already exists. Please sign in instead or use a different email.' 
          } 
        };
      } else if (error.message.includes('Password')) {
        return { 
          error: { 
            message: 'Password is too weak. Please use at least 6 characters with a mix of letters and numbers.' 
          } 
        };
      } else if (error.message.includes('rate limit')) {
        return { 
          error: { 
            message: 'Too many signup attempts. Please wait a few minutes and try again.' 
          } 
        };
      }
    }
    
    return { error };
  };

  const signIn = async (email: string, password: string) => {
    // Basic validation before sending to Supabase
    if (!email.trim()) {
      return { error: { message: 'Email is required' } };
    }
    
    if (!password.trim()) {
      return { error: { message: 'Password is required' } };
    }
    
    const { error } = await supabase.auth.signInWithPassword({
      email: email.toLowerCase().trim(),
      password,
    });
    
    if (error) {
      console.error('SignIn Error:', error);
      
      // Provide specific error messages
      if (error.message.includes('Invalid login credentials')) {
        return { error: { message: 'Incorrect email or password. Please check your credentials and try again.' } };
      } else if (error.message.includes('Email not confirmed')) {
        return { error: { message: 'Please verify your email address by clicking the link sent to your inbox.' } };
      } else if (error.message.includes('Too many requests')) {
        return { error: { message: 'Too many login attempts. Please wait a few minutes and try again.' } };
      } else if (error.message.includes('User not found')) {
        return { error: { message: 'No account found with this email address. Please sign up first.' } };
      }
    }
    
    return { error };
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    return { error };
  };

  const value = {
    user,
    session,
    loading,
    signUp,
    signIn,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
```

### src/hooks/useCart.tsx

```ts
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useToast } from './use-toast';

interface CartItem {
  id: string;
  product_id: string;
  quantity: number;
  products: {
    id: string;
    name: string;
    description: string;
    category: string;
    metal_type: string;
    price_per_gram: number;
    weight_grams: number;
    image_url?: string;
    is_featured: boolean;
  };
}

interface CartContextType {
  cartItems: CartItem[];
  cartCount: number;
  addToCart: (productId: string, quantity?: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  loading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    if (user) {
      fetchCartItems();
    } else {
      setCartItems([]);
    }
  }, [user]);

  const fetchCartItems = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('cart')
        .select(`
          id,
          product_id,
          quantity,
          products (
            id,
            name,
            description,
            category,
            metal_type,
            price_per_gram,
            weight_grams,
            image_url,
            is_featured
          )
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) {
        // If cart table doesn't exist, initialize with empty array
        if (error.code === 'PGRST116' || error.message.includes('relation "cart" does not exist')) {
          console.log('Cart table not found, initializing empty cart');
          setCartItems([]);
          return;
        }
        throw error;
      }
      setCartItems(data || []);
    } catch (error) {
      console.error('Error fetching cart items:', error);
      // Initialize with empty array if there's an error
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId: string, quantity: number = 1) => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to add items to cart",
        variant: "destructive",
      });
      return;
    }

    try {
      // Check if item already exists in cart
      const existingItem = cartItems.find(item => item.product_id === productId);
      
      if (existingItem) {
        // Update quantity
        await updateQuantity(productId, existingItem.quantity + quantity);
      } else {
        // Add new item
        const { error } = await supabase
          .from('cart')
          .insert({
            user_id: user.id,
            product_id: productId,
            quantity
          });

        if (error) {
          // If cart table doesn't exist, show helpful message
          if (error.code === 'PGRST116' || error.message.includes('relation "cart" does not exist')) {
            toast({
              title: "Cart Not Available",
              description: "Please run the cart setup SQL in your Supabase dashboard",
              variant: "destructive",
            });
            return;
          }
          throw error;
        }
        
        toast({
          title: "Added to Cart",
          description: "Item added to your cart successfully",
        });
        
        fetchCartItems();
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast({
        title: "Error",
        description: "Failed to add item to cart. Please check if cart table exists.",
        variant: "destructive",
      });
    }
  };

  const removeFromCart = async (productId: string) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('cart')
        .delete()
        .eq('user_id', user.id)
        .eq('product_id', productId);

      if (error) throw error;
      
      setCartItems(prev => prev.filter(item => item.product_id !== productId));
      
      toast({
        title: "Removed from Cart",
        description: "Item removed from your cart",
      });
    } catch (error) {
      console.error('Error removing from cart:', error);
      toast({
        title: "Error",
        description: "Failed to remove item from cart",
        variant: "destructive",
      });
    }
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    if (!user) return;

    if (quantity <= 0) {
      await removeFromCart(productId);
      return;
    }

    try {
      const { error } = await supabase
        .from('cart')
        .update({ quantity })
        .eq('user_id', user.id)
        .eq('product_id', productId);

      if (error) throw error;
      
      setCartItems(prev => 
        prev.map(item => 
          item.product_id === productId 
            ? { ...item, quantity }
            : item
        )
      );
    } catch (error) {
      console.error('Error updating quantity:', error);
      toast({
        title: "Error",
        description: "Failed to update quantity",
        variant: "destructive",
      });
    }
  };

  const clearCart = async () => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('cart')
        .delete()
        .eq('user_id', user.id);

      if (error) throw error;
      
      setCartItems([]);
      
      toast({
        title: "Cart Cleared",
        description: "All items removed from your cart",
      });
    } catch (error) {
      console.error('Error clearing cart:', error);
      toast({
        title: "Error",
        description: "Failed to clear cart",
        variant: "destructive",
      });
    }
  };

  const value = {
    cartItems,
    cartCount,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    loading,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

```

### src/hooks/useTheme.tsx

```ts
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

type Theme = 'gold' | 'silver';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [theme, setThemeState] = useState<Theme>('gold');

  useEffect(() => {
    // Apply theme to document
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (user) {
      // Fetch user's theme preference from database
      const fetchTheme = async () => {
        try {
          const { data, error } = await supabase
            .from('profiles')
            .select('theme_preference')
            .eq('user_id', user.id)
            .single();
          
          if (error) {
            console.error('Error fetching theme preference:', error);
            return;
          }
          
          if (data?.theme_preference) {
            setThemeState(data.theme_preference as Theme);
          }
        } catch (error) {
          console.error('Theme fetch error:', error);
        }
      };
      fetchTheme();
    }
  }, [user]);

  const setTheme = async (newTheme: Theme) => {
    setThemeState(newTheme);
    
    if (user) {
      try {
        // Update theme preference in database
        const { error } = await supabase
          .from('profiles')
          .update({ theme_preference: newTheme })
          .eq('user_id', user.id);
        
        if (error) {
          console.error('Error updating theme preference:', error);
        }
      } catch (error) {
        console.error('Theme update error:', error);
      }
    }
  };

  const value = {
    theme,
    setTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
```

### src/index.css

```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700;800&family=Dancing+Script:wght@400;500;600;700&family=Cormorant+Garamond:wght@300;400;500;600;700&family=Great+Vibes&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

/* Creative Navigation CSS */
@keyframes shimmer {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

@keyframes floating {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-6px);
  }
}

@keyframes glow-pulse {
  0%, 100% {
    box-shadow: 0 0 5px rgba(245, 158, 11, 0.4);
  }
  50% {
    box-shadow: 0 0 20px rgba(245, 158, 11, 0.8), 0 0 30px rgba(245, 158, 11, 0.6);
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes bounceIn {
  0% {
    opacity: 0;
    transform: scale(0.3);
  }
  50% {
    opacity: 1;
    transform: scale(1.05);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes pulseGlow {
  0%, 100% {
    opacity: 0.8;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.02);
  }
}

.animate-slideIn {
  animation: slideIn 0.4s ease-out;
}

.animate-bounceIn {
  animation: bounceIn 0.6s ease-out;
}

.animate-pulseGlow {
  animation: pulseGlow 2s ease-in-out infinite;
}

/* Animation delay utilities */
.animation-delay-500 {
  animation-delay: 500ms;
}

.animation-delay-1000 {
  animation-delay: 1000ms;
}

.animation-delay-2000 {
  animation-delay: 2000ms;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-shimmer {
  animation: shimmer 3s ease-in-out infinite;
}

.animate-floating {
  animation: floating 3s ease-in-out infinite;
}

.animate-glow-pulse {
  animation: glow-pulse 2s ease-in-out infinite;
}

.animate-fadeIn {
  animation: fadeIn 0.3s ease-out forwards;
}

/* Glass morphism utilities */
.glass-effect {
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

/* Gradient border utilities */
.gradient-border {
  position: relative;
  background: linear-gradient(45deg, transparent, rgba(245, 158, 11, 0.1), transparent);
}

.gradient-border::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(45deg, #f59e0b, #eab308, #f59e0b);
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
}

/* Luxurious Jewelry Design System */

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 240 10% 3.9%;

    --card: 0 0% 100%;
    --card-foreground: 240 10% 3.9%;

    --popover: 0 0% 100%;
    --popover-foreground: 240 10% 3.9%;

    --primary: 43 96% 45%;
    --primary-foreground: 0 0% 100%;

    --secondary: 240 4.8% 95.9%;
    --secondary-foreground: 240 5.9% 10%;

    --muted: 240 4.8% 95.9%;
    --muted-foreground: 240 3.8% 46.1%;

    --accent: 43 96% 56%;
    --accent-foreground: 0 0% 100%;

    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 98%;

    --border: 240 5.9% 90%;
    --input: 240 5.9% 90%;
    --ring: 43 96% 56%;

    --radius: 0.75rem;

    /* Enhanced Luxury Color Palette */
    --gold: 43 96% 45%;
    --gold-light: 45 100% 70%;
    --gold-dark: 43 96% 35%;
    --navy: 240 10% 3.9%;
    --navy-light: 240 5.9% 15%;
    --cream: 45 100% 97%;
    --pearl: 0 0% 98%;

    /* Enhanced Gradients */
    --gradient-gold: linear-gradient(135deg, hsl(43 96% 45%), hsl(45 100% 60%));
    --gradient-luxury: linear-gradient(135deg, hsl(240 10% 3.9%), hsl(240 5.9% 15%));
    --gradient-elegant: linear-gradient(180deg, hsl(0 0% 100%), hsl(240 4.8% 95.9%));

    /* Enhanced Shadows */
    --shadow-luxury: 0 10px 40px -10px hsl(43 96% 45% / 0.4);
    --shadow-elegant: 0 5px 20px -5px hsl(240 10% 3.9% / 0.15);
    --shadow-glow: 0 0 30px hsl(43 96% 45% / 0.5);

    /* Animations */
    --transition-luxury: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    --transition-smooth: all 0.3s ease-out;

    --sidebar-background: 0 0% 98%;
    --sidebar-foreground: 240 5.3% 26.1%;
    --sidebar-primary: 240 5.9% 10%;
    --sidebar-primary-foreground: 0 0% 98%;
    --sidebar-accent: 240 4.8% 95.9%;
    --sidebar-accent-foreground: 240 5.9% 10%;
    --sidebar-border: 220 13% 91%;
    --sidebar-ring: 217.2 91.2% 59.8%;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;

    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;

    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;

    --primary: 210 40% 98%;
    --primary-foreground: 222.2 47.4% 11.2%;

    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;

    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;

    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;

    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;

    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 212.7 26.8% 83.9%;
    --sidebar-background: 240 5.9% 10%;
    --sidebar-foreground: 240 4.8% 95.9%;
    --sidebar-primary: 224.3 76.3% 48%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 240 3.7% 15.9%;
    --sidebar-accent-foreground: 240 4.8% 95.9%;
    --sidebar-border: 240 3.7% 15.9%;
    --sidebar-ring: 217.2 91.2% 59.8%;
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground font-inter;
  }

  h1, h2, h3, h4, h5, h6 {
    @apply font-playfair;
  }

  /* Enhanced Typography */
  .font-dancing {
    font-family: 'Dancing Script', cursive;
  }

  .font-cormorant {
    font-family: 'Cormorant Garamond', serif;
  }

  .font-great-vibes {
    font-family: 'Great Vibes', cursive;
  }

  .font-luxury {
    font-family: 'Playfair Display', serif;
    font-weight: 700;
  }

  .font-elegant {
    font-family: 'Cormorant Garamond', serif;
    font-weight: 500;
  }
}

@layer components {
  /* Creative Navigation Styles - Consolidated */
  /* Metallic theme helpers for gold and silver finishes */
  .metallic-text-gold {
    background: linear-gradient(135deg, #b8860b, #f5c542, #b8860b);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .metallic-text-silver {
    background: linear-gradient(135deg, #94a3b8, #e2e8f0, #94a3b8);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* Darker silver for headings on light backgrounds */
  .metallic-text-silver-dark {
    background: linear-gradient(135deg, #475569, #94a3b8, #64748b);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* Solid high-contrast silver heading for maximum legibility */
  .heading-silver-strong {
    color: #1e293b; /* slate-800 */
    text-shadow: 0 1px 0 rgba(255, 255, 255, 0.3);
  }

  .metallic-sheen {
    position: relative;
    overflow: hidden;
  }

  .metallic-sheen::after {
    content: '';
    position: absolute;
    top: 0;
    left: -120%;
    width: 120%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent);
    animation: sheen-sweep 2.8s ease-in-out infinite;
  }

  @keyframes sheen-sweep {
    0% { left: -120%; }
    60% { left: 120%; }
    100% { left: 120%; }
  }

  .metallic-card-gold {
    background: linear-gradient(135deg, #fff7e6 0%, #fde68a 50%, #fbbf24 100%);
    border: 2px solid rgba(245, 158, 11, 0.35);
    box-shadow: 0 12px 30px rgba(245, 158, 11, 0.2);
  }

  .metallic-card-silver {
    background: linear-gradient(135deg, #ffffff 0%, #f1f5f9 50%, #e2e8f0 100%);
    border: 2px solid rgba(148, 163, 184, 0.35);
    box-shadow: 0 12px 30px rgba(148, 163, 184, 0.2);
  }

  .bg-lux-gold {
    background-image: radial-gradient(circle at 20% 10%, rgba(251, 191, 36, 0.15), transparent 40%),
      radial-gradient(circle at 80% 90%, rgba(234, 179, 8, 0.15), transparent 45%),
      linear-gradient(135deg, #fffaf0, #fff1c7, #ffe59a);
  }

  .bg-lux-silver {
    background-image: radial-gradient(circle at 20% 10%, rgba(148, 163, 184, 0.15), transparent 40%),
      radial-gradient(circle at 80% 90%, rgba(203, 213, 225, 0.15), transparent 45%),
      linear-gradient(135deg, #f8fafc, #eef2f7, #e5ebf3);
  }

  .divider-metallic {
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(245, 158, 11, 0.5), transparent);
  }

  .divider-metallic-silver {
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(148, 163, 184, 0.6), transparent);
  }

  /* Footer enhancements */
  .footer-bg-gold {
    background-image:
      radial-gradient(60% 100% at 20% 0%, rgba(251, 191, 36, 0.08), transparent 60%),
      radial-gradient(40% 80% at 80% 20%, rgba(234, 179, 8, 0.06), transparent 60%),
      linear-gradient(180deg, #0b0d12 0%, #0a0c10 60%, #0a0a0a 100%);
  }

  .footer-bg-silver {
    background-image:
      radial-gradient(60% 100% at 20% 0%, rgba(148, 163, 184, 0.08), transparent 60%),
      radial-gradient(40% 80% at 80% 20%, rgba(203, 213, 225, 0.06), transparent 60%),
      linear-gradient(180deg, #0b0d12 0%, #0a0c10 60%, #0a0a0a 100%);
  }

  .footer-heading-metallic {
    background: linear-gradient(135deg, #facc15, #f59e0b);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent !important;
    color: transparent !important;
  }

  .footer-heading-metallic-silver {
    background: linear-gradient(135deg, #cbd5e1, #94a3b8);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent !important;
    color: transparent !important;
  }

  .footer-separator {
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(245, 158, 11, 0.5), transparent);
  }

  .footer-separator-silver {
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(148, 163, 184, 0.6), transparent);
  }

  .footer-link {
    position: relative;
    padding-bottom: 2px;
  }

  .footer-link::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    height: 2px;
    width: 0;
    transition: width .3s ease;
    background: linear-gradient(90deg, #fbbf24, #f59e0b);
  }

  .footer-link:hover::after { width: 100%; }

  .footer-link-silver::after { background: linear-gradient(90deg, #cbd5e1, #94a3b8); }

  .footer-social {
    border: 1px solid rgba(255,255,255,0.12);
    backdrop-filter: blur(6px);
  }

  /* Themed grid background overlay for sections */
  .grid-overlay {
    position: relative;
  }

  .grid-overlay::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, var(--grid-color, rgba(148,163,184,0.25)) 1px, transparent 1px),
      linear-gradient(to bottom, var(--grid-color, rgba(148,163,184,0.25)) 1px, transparent 1px);
    background-size: 36px 36px;
    opacity: 0.18;
    pointer-events: none;
    z-index: 0;
  }

  /* Stronger variant for clearer visibility on light sections */
  .grid-overlay-strong::before {
    background-size: 24px 24px;
    opacity: 0.34;
  }

  .grid-gold {
    --grid-color: rgba(245, 158, 11, 0.28);
  }

  .grid-silver {
    --grid-color: rgba(100, 116, 139, 0.28);
  }

  /* Force proper contrast inside footer without affecting icons */
  .footer-root p,
  .footer-root span,
  .footer-root a,
  .footer-root li,
  .footer-root small {
    color: rgba(255, 255, 255, 0.9) !important;
  }

  .footer-root a:hover {
    color: #ffffff !important;
  }

  .footer-root input,
  .footer-root input::placeholder {
    color: rgba(255, 255, 255, 0.9) !important;
  }
  
  @keyframes silver-glow-pulse {
    0%, 100% { box-shadow: 0 0 5px rgba(148, 163, 184, 0.3); }
    50% { box-shadow: 0 0 20px rgba(148, 163, 184, 0.6), 0 0 30px rgba(148, 163, 184, 0.4); }
  }
  
  .animate-shimmer {
    animation: shimmer 3s ease-in-out infinite;
  }
  
  .animate-floating {
    animation: floating 3s ease-in-out infinite;
  }
  
  .animate-glow-pulse {
    animation: glow-pulse 2s ease-in-out infinite;
  }
  
  .animate-silver-glow-pulse {
    animation: silver-glow-pulse 2s ease-in-out infinite;
  }
  
  .nav-glass-morphism {
    backdrop-filter: blur(20px);
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
  
  .nav-gradient-gold {
    background: linear-gradient(135deg, 
      rgba(251, 191, 36, 0.95) 0%, 
      rgba(234, 179, 8, 0.95) 50%, 
      rgba(251, 191, 36, 0.95) 100%);
  }
  
  .nav-gradient-silver {
    background: linear-gradient(135deg, 
      rgba(148, 163, 184, 0.95) 0%, 
      rgba(100, 116, 139, 0.95) 50%, 
      rgba(148, 163, 184, 0.95) 100%);
  }
  
  .nav-link-magic {
    position: relative;
    overflow: hidden;
  }
  
  .nav-link-magic::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
    transition: left 0.5s;
  }
  
  .nav-link-magic:hover::before {
    left: 100%;
  }
  
  .theme-toggle-magic {
    position: relative;
    overflow: hidden;
  }
  
  .theme-toggle-magic::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    background: radial-gradient(circle, rgba(251, 191, 36, 0.3) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    transition: width 0.6s, height 0.6s;
  }
  
  .theme-toggle-magic:hover::after {
    width: 200px;
    height: 200px;
  }

  /* Jewelry Hover Effects */
  .jewelry-card {
    @apply relative overflow-hidden rounded-xl bg-card border border-border shadow-lg;
    transition: var(--transition-luxury);
  }

  .jewelry-card:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-luxury);
  }

  .jewelry-card-image {
    @apply aspect-square overflow-hidden;
    transition: var(--transition-smooth);
  }

  .jewelry-card:hover .jewelry-card-image img {
    transform: scale(1.1);
    transition: var(--transition-luxury);
  }

  .gold-shimmer {
    background: var(--gradient-gold);
    background-size: 200% 200%;
    animation: shimmer 3s ease-in-out infinite;
  }

  .luxury-button {
    @apply relative overflow-hidden;
    background: linear-gradient(135deg, #f59e0b, #d97706);
    color: white !important;
    border: 2px solid #f59e0b;
    transition: var(--transition-luxury);
    font-weight: 600;
    letter-spacing: 0.025em;
  }

  .luxury-button:hover {
    background: linear-gradient(135deg, #d97706, #b45309);
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(245, 158, 11, 0.4);
    color: white !important;
  }

  .luxury-button::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
    transition: var(--transition-smooth);
  }

  .luxury-button:hover::before {
    left: 100%;
  }

  .luxury-button > * {
    @apply relative z-10;
    color: white !important;
  }

  /* Silver themed action button */
  .luxury-button-silver {
    @apply relative overflow-hidden;
    background: linear-gradient(135deg, #94a3b8, #cbd5e1);
    color: #0b0d12 !important;
    border: 2px solid #94a3b8;
    transition: var(--transition-luxury);
    font-weight: 600;
    letter-spacing: 0.025em;
  }

  .luxury-button-silver:hover {
    background: linear-gradient(135deg, #64748b, #a8b4c5);
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(148, 163, 184, 0.35);
    color: #0b0d12 !important;
  }

  .luxury-button-silver::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
    transition: var(--transition-smooth);
  }

  .luxury-button-silver:hover::before {
    left: 100%;
  }

  /* Elegant Navigation */
  .nav-link {
    @apply relative;
    transition: var(--transition-smooth);
  }

  .nav-link::after {
    content: '';
    @apply absolute bottom-0 left-0 w-0 h-0.5;
    background: var(--gradient-gold);
    transition: var(--transition-smooth);
  }

  .nav-link:hover::after {
    @apply w-full;
  }
}

@layer utilities {
  .font-playfair {
    font-family: 'Playfair Display', serif;
  }

  .font-inter {
    font-family: 'Inter', sans-serif;
  }

  .text-gold {
    color: hsl(var(--gold));
  }

  .text-navy {
    color: hsl(var(--navy));
  }

  .bg-gold {
    background-color: hsl(var(--gold));
  }

  .bg-navy {
    background-color: hsl(var(--navy));
  }

  .bg-cream {
    background-color: hsl(var(--cream));
  }

  .bg-pearl {
    background-color: hsl(var(--pearl));
  }

  /* Gold Theme - Enhanced Contrast */
  [data-theme="gold"] {
    --gold: 43 85% 55%;
    --gold-light: 45 90% 75%;
    --gold-dark: 43 70% 35%;
    --gold-bg: 45 50% 96%;
    --gold-text: 240 10% 3.9%;
    --gold-accent: 45 80% 88%;
    --gold-gradient: linear-gradient(135deg, hsl(43 85% 55%), hsl(45 90% 65%));
    --gold-shadow: 0 4px 20px hsl(43 85% 55% / 0.25);
  }

  /* Silver Theme - Enhanced Contrast */
  [data-theme="silver"] {
    --gold: 0 0% 60%;
    --gold-light: 0 0% 80%;
    --gold-dark: 0 0% 40%;
    --gold-bg: 0 0% 97%;
    --gold-text: 240 10% 3.9%;
    --gold-accent: 0 0% 92%;
    --gold-gradient: linear-gradient(135deg, hsl(0 0% 60%), hsl(0 0% 75%));
    --gold-shadow: 0 4px 20px hsl(0 0% 60% / 0.25);
  }

  /* Theme-specific classes */
  .bg-gold-bg {
    background-color: hsl(var(--gold-bg));
  }

  .text-gold-text {
    color: hsl(var(--gold-text));
  }

  .bg-gold-accent {
    background-color: hsl(var(--gold-accent));
  }

  .text-gold-dark {
    color: hsl(var(--gold-dark));
  }

  .border-gold {
    border-color: hsl(var(--gold));
  }

  .border-gold\/20 {
    border-color: hsl(var(--gold) / 0.2);
  }

  /* Enhanced Card Styling with Advanced Effects */
  .jewelry-card-enhanced {
    @apply relative rounded-2xl bg-card border shadow-lg;
    transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    background: linear-gradient(145deg, hsl(var(--card)), rgba(255, 255, 255, 0.8));
    border: 2px solid transparent;
    background-clip: padding-box;
    overflow: hidden;
    min-height: 400px;
    position: relative;
  }

  /* Compact variant to override large min-height for small stat cards */
  .achievement-card {
    min-height: 180px !important;
  }

  .jewelry-card-enhanced::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(145deg, rgba(245, 158, 11, 0.1), rgba(217, 119, 6, 0.05));
    border-radius: inherit;
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: 1;
  }

  .jewelry-card-enhanced:hover::before {
    opacity: 1;
  }

  .jewelry-card-enhanced::after {
    content: '';
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    background: linear-gradient(45deg, #f59e0b, #d97706, #f59e0b);
    border-radius: inherit;
    z-index: -1;
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .jewelry-card-enhanced:hover {
    transform: translateY(-10px) scale(1.03);
    box-shadow: 
      0 20px 40px -10px rgba(245, 158, 11, 0.3),
      0 0 0 1px rgba(245, 158, 11, 0.2),
      0 10px 20px rgba(0, 0, 0, 0.1);
  }

  .jewelry-card-enhanced:hover::after {
    opacity: 1;
  }

  /* Card Content Overlay */
  .jewelry-card-enhanced > * {
    position: relative;
    z-index: 2;
  }

  /* Enhanced Image Container */
  .product-image-enhanced {
    position: relative;
    overflow: hidden;
    border-radius: 12px;
    background: linear-gradient(45deg, rgba(245, 158, 11, 0.1), rgba(217, 119, 6, 0.05));
    box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  .product-image-enhanced::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
    transition: left 0.6s ease;
    z-index: 3;
  }

  .jewelry-card-enhanced:hover .product-image-enhanced::before {
    left: 100%;
  }

  .product-image-enhanced img {
    transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .jewelry-card-enhanced:hover .product-image-enhanced img {
    transform: scale(1.08) rotate(1deg);
  }

  /* Enhanced Product Image Container */
  .product-image-container {
    @apply relative rounded-xl overflow-hidden;
    background: hsl(var(--muted));
    box-shadow: inset 0 2px 8px hsl(var(--border));
    border: 1px solid hsl(var(--border));
    min-height: 200px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .product-image-container img {
    transition: transform 0.4s ease;
  }

  .jewelry-card-enhanced:hover .product-image-container img {
    transform: scale(1.05);
  }

  .product-image-container::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, transparent 30%, hsl(var(--gold) / 0.1) 50%, transparent 70%);
    transform: translateX(-100%);
    transition: transform 0.6s ease;
    opacity: 0;
  }

  .jewelry-card-enhanced:hover .product-image-container::after {
    transform: translateX(100%);
    opacity: 1;
  }

  /* Enhanced Floating Action Buttons */
  .floating-action-buttons {
    @apply absolute top-3 right-3 flex flex-col gap-2 opacity-90;
    transition: all 0.3s ease;
    z-index: 50;
  }

  .jewelry-card-enhanced:hover .floating-action-buttons {
    opacity: 1;
    transform: translateY(0);
  }

  .action-button {
    @apply w-10 h-10 rounded-full flex items-center justify-center cursor-pointer;
    background: hsl(var(--background) / 0.95);
    backdrop-filter: blur(10px);
    border: 2px solid hsl(var(--border));
    transition: all 0.2s ease;
    z-index: 51;
    box-shadow: 0 4px 12px hsl(var(--foreground) / 0.1);
  }

  .action-button:hover {
    transform: scale(1.1);
    background: hsl(var(--accent) / 0.1);
    border-color: hsl(var(--accent));
    box-shadow: 0 6px 20px hsl(var(--accent) / 0.3);
  }

  .action-button:active {
    transform: scale(0.95);
  }

  /* Enhanced Price Tag */
  .price-tag {
    @apply relative inline-block px-4 py-2 rounded-lg text-sm font-bold;
    background: hsl(var(--primary));
    color: hsl(var(--primary-foreground));
    box-shadow: 0 4px 12px hsl(var(--primary) / 0.3);
    border: 1px solid hsl(var(--primary) / 0.2);
  }

  .price-tag::before {
    content: '';
    position: absolute;
    top: 50%;
    left: -6px;
    transform: translateY(-50%);
    width: 0;
    height: 0;
    border-top: 6px solid transparent;
    border-bottom: 6px solid transparent;
    border-right: 6px solid hsl(var(--primary));
  }

  .theme-toggle-button {
    @apply relative overflow-hidden rounded-full p-2;
    background: var(--gold-gradient);
    transition: all 0.3s ease;
  }

  .theme-toggle-button:hover {
    transform: scale(1.1);
    box-shadow: var(--gold-shadow);
  }

  .theme-toggle-button::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, hsl(var(--gold-light) / 0.3), transparent);
    transition: left 0.5s ease;
  }

  .theme-toggle-button:hover::before {
    left: 100%;
  }

  .gradient-text {
    background: var(--gold-gradient);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .shimmer-effect {
    position: relative;
    overflow: hidden;
  }

  .shimmer-effect::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, hsl(var(--gold-light) / 0.4), transparent);
    animation: shimmer 2s infinite;
  }

  @keyframes shimmer {
    0% { left: -100%; }
    100% { left: 100%; }
  }

  .floating-elements {
    position: relative;
  }

  .floating-elements::before,
  .floating-elements::after {
    content: '';
    position: absolute;
    width: 20px;
    height: 20px;
    background: var(--gold-gradient);
    border-radius: 50%;
    opacity: 0.1;
    animation: float 6s ease-in-out infinite;
  }

  .floating-elements::before {
    top: 20%;
    left: 10%;
    animation-delay: 0s;
  }

  .floating-elements::after {
    top: 60%;
    right: 15%;
    animation-delay: 3s;
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-20px) rotate(180deg); }
  }

  .glass-morphism {
    background: hsl(var(--background) / 0.8);
    backdrop-filter: blur(10px);
    border: 1px solid hsl(var(--gold) / 0.2);
    box-shadow: 0 8px 32px hsl(var(--gold) / 0.1);
  }

  .neon-glow {
    box-shadow: 
      0 0 5px hsl(var(--gold) / 0.5),
      0 0 10px hsl(var(--gold) / 0.3),
      0 0 15px hsl(var(--gold) / 0.2);
  }

  .neon-glow:hover {
    box-shadow: 
      0 0 10px hsl(var(--gold) / 0.7),
      0 0 20px hsl(var(--gold) / 0.5),
      0 0 30px hsl(var(--gold) / 0.3);
  }
}

/* Advanced Animation Effects */
/* Consolidated float keyframe - removed duplicate below */

@keyframes animate-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

@keyframes spin-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes gradient-shift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.animate-float {
  animation: animate-float 3s ease-in-out infinite;
}

.animate-spin-slow {
  animation: spin-slow 8s linear infinite;
}

.animate-gradient-shift {
  animation: gradient-shift 8s ease-in-out infinite;
}

/* Auth Page Specific Animations */
@keyframes float-up-down {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

@keyframes rotate-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Removed duplicate glow-pulse animation */

/* Jewelry Chain Animations */
@keyframes swing {
  0%, 100% { transform: rotate(-15deg); }
  50% { transform: rotate(15deg); }
}

@keyframes sparkle {
  0%, 100% { 
    transform: scale(0.8) rotate(0deg);
    opacity: 0.6;
  }
  25% { 
    transform: scale(1.2) rotate(90deg);
    opacity: 1;
  }
  50% { 
    transform: scale(0.9) rotate(180deg);
    opacity: 0.8;
  }
  75% { 
    transform: scale(1.1) rotate(270deg);
    opacity: 1;
  }
}

@keyframes chain-float {
  0%, 100% { 
    transform: translateY(0px) rotate(0deg);
  }
  50% { 
    transform: translateY(-10px) rotate(5deg);
  }
}

@keyframes necklace-sway {
  0%, 100% { 
    transform: translateX(0px) rotate(0deg);
  }
  33% { 
    transform: translateX(5px) rotate(2deg);
  }
  66% { 
    transform: translateX(-5px) rotate(-2deg);
  }
}

.animate-float-up-down {
  animation: float-up-down 4s ease-in-out infinite;
}

.animate-rotate-slow {
  animation: rotate-slow 15s linear infinite;
}

/* Removed duplicate .animate-glow-pulse definition - consolidated below */

.animate-swing {
  animation: swing 3s ease-in-out infinite;
  transform-origin: top center;
}

.animate-sparkle {
  animation: sparkle 4s ease-in-out infinite;
}

.animate-chain-float {
  animation: chain-float 5s ease-in-out infinite;
}

.animate-necklace-sway {
  animation: necklace-sway 6s ease-in-out infinite;
}

@keyframes float-enhanced {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(5deg); }
}

@keyframes glow-enhanced {
  0%, 100% { box-shadow: 0 0 20px hsl(var(--gold) / 0.3); }
  50% { box-shadow: 0 0 40px hsl(var(--gold) / 0.6), 0 0 60px hsl(var(--gold) / 0.4); }
}

@keyframes shimmer-enhanced {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

@keyframes pulse-glow {
  0%, 100% { opacity: 0.3; transform: scale(1); }
  50% { opacity: 0.6; transform: scale(1.05); }
}

@keyframes bounce-in {
  0% { transform: scale(0.3) rotate(-10deg); opacity: 0; }
  50% { transform: scale(1.05) rotate(5deg); opacity: 0.8; }
  100% { transform: scale(1) rotate(0deg); opacity: 1; }
}

@keyframes slide-up {
  0% { transform: translateY(30px); opacity: 0; }
  100% { transform: translateY(0); opacity: 1; }
}

/* Enhanced Floating Elements */
.floating-elements-enhanced {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 1;
}

.floating-elements-enhanced > div {
  animation: float-enhanced 6s ease-in-out infinite;
}

.floating-elements-enhanced > div:nth-child(2) {
  animation-delay: -2s;
  animation-duration: 8s;
}

.floating-elements-enhanced > div:nth-child(3) {
  animation-delay: -4s;
  animation-duration: 10s;
}

.floating-elements-enhanced > div:nth-child(4) {
  animation-delay: -6s;
  animation-duration: 7s;
}

/* Enhanced Shimmer Effect */
.shimmer-effect-enhanced {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    90deg,
    transparent,
    hsl(var(--gold-light) / 0.4),
    transparent
  );
  transform: translateX(-100%);
  transition: transform 0.6s;
  z-index: 2;
}

.jewelry-card-enhanced:hover .shimmer-effect-enhanced {
  animation: shimmer-enhanced 1.5s ease-in-out;
}

/* Glass Morphism Enhancement */
.glass-morphism-enhanced {
  background: hsl(var(--background) / 0.1);
  backdrop-filter: blur(20px);
  border: 1px solid hsl(var(--gold) / 0.2);
  box-shadow: 0 8px 32px hsl(var(--gold) / 0.1);
}

.glass-morphism-enhanced:hover {
  background: hsl(var(--background) / 0.15);
  border: 1px solid hsl(var(--gold) / 0.3);
  box-shadow: 0 12px 40px hsl(var(--gold) / 0.15);
}

/* Neon Glow Effect Enhanced */
.neon-glow-enhanced {
  box-shadow: 
    0 0 20px hsl(var(--gold) / 0.3),
    0 0 40px hsl(var(--gold) / 0.2),
    0 0 60px hsl(var(--gold) / 0.1);
  animation: glow-enhanced 2s ease-in-out infinite alternate;
}

/* Enhanced Gradient Text */
.gradient-text-enhanced {
  background: var(--gold-gradient);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-size: 200% 200%;
  animation: gradient-shift 3s ease infinite;
}

/* Interactive Button Enhancements */
.luxury-button-enhanced {
  @apply relative overflow-hidden;
  background: var(--gold-gradient);
  background-size: 200% 200%;
  animation: gradient-shift 2s ease infinite;
  transition: all 0.3s ease;
}

.luxury-button-enhanced::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, hsl(var(--gold-light) / 0.4), transparent);
  transition: left 0.5s;
}

.luxury-button-enhanced:hover::before {
  left: 100%;
}

.luxury-button-enhanced:hover {
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 10px 30px hsl(var(--gold) / 0.4);
}

/* Enhanced Card Hover Effects */
.jewelry-card-enhanced::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, transparent 30%, hsl(var(--gold-light) / 0.1) 50%, transparent 70%);
  opacity: 0;
  transition: opacity 0.3s ease;
  z-index: 1;
}

.jewelry-card-enhanced:hover::after {
  opacity: 1;
}

/* Staggered Animation for Product Grid */
.product-card-enter {
  animation: slide-up 0.6s ease-out forwards;
}

.product-card-enter:nth-child(1) { animation-delay: 0.1s; }
.product-card-enter:nth-child(2) { animation-delay: 0.2s; }
.product-card-enter:nth-child(3) { animation-delay: 0.3s; }
.product-card-enter:nth-child(4) { animation-delay: 0.4s; }
.product-card-enter:nth-child(5) { animation-delay: 0.5s; }
.product-card-enter:nth-child(6) { animation-delay: 0.6s; }

/* Enhanced Badge Styling */
.badge-enhanced {
  @apply px-3 py-1 rounded-full text-xs font-medium;
  background: hsl(var(--background) / 0.9);
  backdrop-filter: blur(10px);
  border: 1px solid hsl(var(--gold) / 0.3);
  box-shadow: 0 4px 15px hsl(var(--gold) / 0.1);
  animation: bounce-in 0.6s ease-out;
}

/* Price Display Enhancement */
.price-enhanced {
  @apply text-2xl font-bold;
  background: var(--gold-gradient);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 2px 4px hsl(var(--gold) / 0.1);
}

/* Enhanced Section Background */
.section-enhanced {
  position: relative;
  overflow: hidden;
}

.section-enhanced::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at 20% 80%, hsl(var(--gold) / 0.1) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, hsl(var(--gold) / 0.05) 0%, transparent 50%);
  z-index: 0;
}

/* Pulse Animation for Interactive Elements */
.pulse-glow {
  animation: pulse-glow 2s ease-in-out infinite;
}

/* Enhanced Hover States */
.hover-lift {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.hover-lift:hover {
  transform: translateY(-4px) scale(1.02);
  box-shadow: 0 20px 40px hsl(var(--gold) / 0.15);
}

/* Enhanced Focus States */
.focus-glow:focus {
  outline: none;
  box-shadow: 0 0 0 3px hsl(var(--gold) / 0.3);
}

/* Enhanced Loading States */
.loading-shimmer {
  background: linear-gradient(90deg, 
    hsl(var(--muted)) 25%, 
    hsl(var(--gold-light) / 0.5) 50%, 
    hsl(var(--muted)) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

/* Enhanced Scroll Animations */
.scroll-reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.6s ease-out;
}

  .scroll-reveal.revealed {
    opacity: 1;
    transform: translateY(0);
  }

  /* Text Visibility Fixes */
  .text-visible {
    position: relative;
    z-index: 10;
    overflow: visible;
  }

  .card-content-visible {
    position: relative;
    z-index: 5;
    overflow: visible;
  }

  .product-text-visible {
    position: relative;
    z-index: 15;
    overflow: visible;
  }

  /* Ensure all text elements are visible */
  h1, h2, h3, h4, h5, h6, p, span, div {
    position: relative;
    z-index: 1;
  }

  /* Fix for product card content */
  .jewelry-card-enhanced .space-y-2 {
    position: relative;
    z-index: 10;
    overflow: visible;
  }

  /* Fix for floating elements that might hide text */
  .floating-elements {
    z-index: 1;
  }

  .floating-elements-enhanced {
    z-index: 1;
  }

  /* Comprehensive Text Visibility Fixes */
  * {
    box-sizing: border-box;
  }

  /* Force text visibility and contrast */
  .text-visible, .text-visible * {
    position: relative !important;
    z-index: 20 !important;
    opacity: 1 !important;
    visibility: visible !important;
    color: hsl(var(--foreground)) !important;
  }

  .product-text-visible, .product-text-visible * {
    position: relative !important;
    z-index: 25 !important;
    opacity: 1 !important;
    visibility: visible !important;
    color: hsl(var(--foreground)) !important;
  }

  /* Enhanced text visibility for all elements */
  h1, h2, h3, h4, h5, h6 {
    position: relative !important;
    z-index: 15 !important;
    opacity: 1 !important;
    visibility: visible !important;
    color: hsl(var(--foreground)) !important;
    font-weight: 600 !important;
  }

  p, span, div, button {
    position: relative !important;
    z-index: 10 !important;
    opacity: 1 !important;
    visibility: visible !important;
    color: hsl(var(--foreground)) !important;
  }

  /* Card content visibility with enhanced contrast */
  .jewelry-card-enhanced .space-y-2,
  .jewelry-card-enhanced .space-y-2 * {
    position: relative !important;
    z-index: 30 !important;
    opacity: 1 !important;
    visibility: visible !important;
    color: hsl(var(--card-foreground)) !important;
  }

  /* Price and text elements with strong contrast */
  .price-tag, .price-tag * {
    position: relative !important;
    z-index: 35 !important;
    opacity: 1 !important;
    visibility: visible !important;
  }

  /* Badge visibility with enhanced contrast */
  .badge, .badge * {
    position: relative !important;
    z-index: 30 !important;
    opacity: 1 !important;
    visibility: visible !important;
  }

  /* Ensure card content has proper background */
  .jewelry-card-enhanced {
    background: hsl(var(--card)) !important;
    color: hsl(var(--card-foreground)) !important;
  }

  .jewelry-card-enhanced * {
    color: inherit !important;
  }

  /* Override theme-specific text colors for better visibility */
  [data-theme="gold"] .text-gold-text {
    color: hsl(240 10% 3.9%) !important;
  }

  [data-theme="gold"] .text-gold-text\/70 {
    color: hsl(240 10% 3.9% / 0.8) !important;
  }

  [data-theme="gold"] .text-gold-text\/80 {
    color: hsl(240 10% 3.9% / 0.9) !important;
  }

  [data-theme="silver"] .text-gold-text {
    color: hsl(240 10% 3.9%) !important;
  }

  /* Enhanced Design Elements */
  .story-section {
    position: relative;
    overflow: hidden;
  }

  .story-section::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 20% 80%, hsl(var(--gold) / 0.05) 0%, transparent 50%),
                radial-gradient(circle at 80% 20%, hsl(var(--gold) / 0.03) 0%, transparent 50%);
    z-index: 0;
  }

  .story-section > * {
    position: relative;
    z-index: 1;
  }

  /* Floating Particles Animation */
  .floating-particles {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    pointer-events: none;
    z-index: 0;
  }

  .particle {
    position: absolute;
    width: 4px;
    height: 4px;
    background: hsl(var(--gold) / 0.3);
    border-radius: 50%;
    animation: float-particle 8s infinite linear;
  }

  .particle:nth-child(1) { left: 10%; animation-delay: 0s; }
  .particle:nth-child(2) { left: 20%; animation-delay: 1s; }
  .particle:nth-child(3) { left: 30%; animation-delay: 2s; }
  .particle:nth-child(4) { left: 40%; animation-delay: 3s; }
  .particle:nth-child(5) { left: 50%; animation-delay: 4s; }
  .particle:nth-child(6) { left: 60%; animation-delay: 5s; }
  .particle:nth-child(7) { left: 70%; animation-delay: 6s; }
  .particle:nth-child(8) { left: 80%; animation-delay: 7s; }
  .particle:nth-child(9) { left: 90%; animation-delay: 8s; }

  @keyframes float-particle {
    0% {
      transform: translateY(100vh) rotate(0deg);
      opacity: 0;
    }
    10% {
      opacity: 1;
    }
    90% {
      opacity: 1;
    }
    100% {
      transform: translateY(-100px) rotate(360deg);
      opacity: 0;
    }
  }

  /* Enhanced Card Animations */
  .story-card {
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    transform: translateY(0);
  }

  .story-card:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 20px 40px hsl(var(--gold) / 0.15);
  }

  /* Gradient Text Effects */
  .gradient-text-story {
    background: linear-gradient(135deg, hsl(var(--gold)), hsl(var(--gold-dark)));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: gradient-shift 3s ease infinite;
  }

  /* Enhanced Native Select Styling */
  select:hover + div svg {
    transform: rotate(180deg);
  }

  select:focus + div svg {
    transform: rotate(180deg);
    color: hsl(var(--gold));
  }

  /* Custom select arrow animation */
  .select-wrapper:hover .select-arrow {
    transform: rotate(180deg) scale(1.1);
  }

  /* Remove default select arrow in different browsers */
  select {
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    background-image: none;
  }

  /* Firefox specific */
  select::-moz-focus-inner {
    border: 0;
  }

  /* IE specific */
  select::-ms-expand {
    display: none;
  }

  /* Enhanced gradient effects for select */
  .gradient-select {
    background: linear-gradient(135deg, hsl(var(--gold-bg)), hsl(var(--gold-accent)));
    position: relative;
    overflow: hidden;
  }

  .gradient-select::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, hsl(var(--gold) / 0.1), transparent);
    transition: left 0.5s ease;
  }

  .gradient-select:hover::before {
    left: 100%;
  }

  .story-button::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
  }

  /* Select Dropdown Fixes */
  [data-radix-select-content] {
    max-height: 20px !important;
    max-width: 30px !important;
    min-width: 10px !important;
    width: auto !important;
    overflow-y: auto !important;
    z-index: 9999 !important;
    position: fixed !important;
    border-radius: 8px !important;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15) !important;
  }

  [data-radix-select-viewport] {
    max-height: 180px !important;
    overflow-y: auto !important;
    padding: 4px !important;
  }

  [data-radix-select-item] {
    padding: 8px 12px !important;
    font-size: 14px !important;
    line-height: 1.4 !important;
    cursor: pointer !important;
    border-radius: 4px !important;
    margin: 1px 0 !important;
  }

  [data-radix-select-item]:hover {
    background-color: hsl(var(--accent)) !important;
  }

  [data-radix-select-item][data-state="checked"] {
    background-color: hsl(var(--primary)) !important;
    color: hsl(var(--primary-foreground)) !important;
  }

  [data-radix-popper-content-wrapper] {
    z-index: 9999 !important;
  }

  /* Additional Select Trigger Styling */
  [data-radix-select-trigger] {
    max-width: 100% !important;
    min-height: 40px !important;
  }

  .story-button::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, hsl(var(--gold-light) / 0.3), transparent);
    transition: left 0.5s ease;
  }

  .story-button:hover::before {
    left: 100%;
  }

  /* Icon Animations */
  .icon-bounce {
    animation: icon-bounce 2s ease-in-out infinite;
  }

  @keyframes icon-bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-5px); }
  }

  /* Enhanced Background Patterns with Better Contrast */
  .pattern-dots {
    background-image: radial-gradient(circle, hsl(var(--muted-foreground) / 0.2) 1px, transparent 1px);
    background-size: 20px 20px;
  }

  .pattern-waves {
    background-image: 
      linear-gradient(45deg, transparent 25%, hsl(var(--muted-foreground) / 0.1) 25%, hsl(var(--muted-foreground) / 0.1) 50%, transparent 50%, transparent 75%, hsl(var(--muted-foreground) / 0.1) 75%),
      linear-gradient(-45deg, transparent 25%, hsl(var(--muted-foreground) / 0.1) 25%, hsl(var(--muted-foreground) / 0.1) 50%, transparent 50%, transparent 75%, hsl(var(--muted-foreground) / 0.1) 75%);
    background-size: 20px 20px;
    background-position: 0 0, 0 10px;
  }

  /* Diagonal Checkered Grid Pattern (Gingham/Diagonal Grid style) */
  .pattern-checkered {
    background-image: 
      linear-gradient(45deg, 
        rgba(255, 255, 255, 0.98) 25%, 
        transparent 25%, 
        transparent 75%, 
        rgba(255, 255, 255, 0.98) 75%,
        rgba(255, 255, 255, 0.98)),
      linear-gradient(-45deg, 
        rgba(255, 255, 255, 0.98) 25%, 
        transparent 25%, 
        transparent 75%, 
        rgba(255, 255, 255, 0.98) 75%,
        rgba(255, 255, 255, 0.98)),
      linear-gradient(45deg, 
        rgba(240, 240, 240, 0.4) 25%, 
        transparent 25%, 
        transparent 75%, 
        rgba(240, 240, 240, 0.4) 75%);
    background-size: 12px 12px;
    background-position: 0 0, 0 6px, 6px -6px;
  }

  /* Pricing Pattern Section - uses pseudo-element for pattern overlay */
  .pricing-pattern-section::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    pointer-events: none;
    z-index: 1;
    opacity: 1;
  }

  /* Theme-specific checkered patterns - Subtle Diagonal Grid with Uniform Squares */
  .pricing-pattern-section[data-theme-pattern="gold"]::before {
    background-image: 
      repeating-linear-gradient(
        45deg,
        transparent 0px,
        transparent 9px,
        rgba(217, 119, 6, 0.12) 9px,
        rgba(217, 119, 6, 0.12) 10px,
        transparent 10px,
        transparent 19px,
        rgba(217, 119, 6, 0.12) 19px,
        rgba(217, 119, 6, 0.12) 20px
      ),
      repeating-linear-gradient(
        -45deg,
        transparent 0px,
        transparent 9px,
        rgba(217, 119, 6, 0.12) 9px,
        rgba(217, 119, 6, 0.12) 10px,
        transparent 10px,
        transparent 19px,
        rgba(217, 119, 6, 0.12) 19px,
        rgba(217, 119, 6, 0.12) 20px
      );
    background-size: 20px 20px;
    opacity: 0.7;
  }

  .pricing-pattern-section[data-theme-pattern="silver"]::before {
    background-image: 
      repeating-linear-gradient(
        45deg,
        transparent 0px,
        transparent 9px,
        rgba(100, 116, 139, 0.12) 9px,
        rgba(100, 116, 139, 0.12) 10px,
        transparent 10px,
        transparent 19px,
        rgba(100, 116, 139, 0.12) 19px,
        rgba(100, 116, 139, 0.12) 20px
      ),
      repeating-linear-gradient(
        -45deg,
        transparent 0px,
        transparent 9px,
        rgba(100, 116, 139, 0.12) 9px,
        rgba(100, 116, 139, 0.12) 10px,
        transparent 10px,
        transparent 19px,
        rgba(100, 116, 139, 0.12) 19px,
        rgba(100, 116, 139, 0.12) 20px
      );
    background-size: 20px 20px;
    opacity: 0.7;
  }

  /* Enhanced Section Backgrounds */
  .section-enhanced {
    position: relative;
    overflow: hidden;
    background: hsl(var(--background));
  }

  .section-enhanced::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 20% 80%, hsl(var(--accent) / 0.05) 0%, transparent 50%),
                radial-gradient(circle at 80% 20%, hsl(var(--accent) / 0.03) 0%, transparent 50%);
    z-index: 0;
  }

  .section-enhanced > * {
    position: relative;
    z-index: 1;
  }

  /* Theme-specific background improvements */
  [data-theme="gold"] {
    --background: 45 50% 98%;
    --card: 0 0% 100%;
    --muted: 45 30% 92%;
    --border: 45 30% 85%;
  }

  [data-theme="silver"] {
    --background: 0 0% 98%;
    --card: 0 0% 100%;
    --muted: 0 0% 92%;
    --border: 0 0% 85%;
  }

  /* Enhanced contrast for light theme components */
  .bg-gold-bg {
    background-color: hsl(45 50% 98%) !important;
  }

  .bg-slate-50 {
    background-color: hsl(0 0% 98%) !important;
  }

  /* Ensure proper text contrast in themed elements */
  [data-theme="gold"] .text-gold-text {
    color: hsl(240 10% 3.9%) !important;
  }

  [data-theme="gold"] .text-slate-800 {
    color: hsl(240 10% 3.9%) !important;
  }

  [data-theme="gold"] .text-slate-600 {
    color: hsl(240 8% 25%) !important;
  }

  [data-theme="silver"] .text-gold-text {
    color: hsl(240 10% 3.9%) !important;
  }

  [data-theme="silver"] .text-slate-800 {
    color: hsl(240 10% 3.9%) !important;
  }

  [data-theme="silver"] .text-slate-600 {
    color: hsl(240 8% 25%) !important;
  }

  /* Creative Home Page Enhancements */
  .hero-section {
    position: relative;
    overflow: hidden;
  }

  .hero-section::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      radial-gradient(circle at 20% 20%, hsl(var(--gold) / 0.1) 0%, transparent 50%),
      radial-gradient(circle at 80% 80%, hsl(var(--gold) / 0.08) 0%, transparent 50%),
      radial-gradient(circle at 40% 60%, hsl(var(--gold) / 0.05) 0%, transparent 50%);
    z-index: 1;
  }

  .hero-content {
    position: relative;
    z-index: 10;
  }

  /* Animated Background Elements */
  .floating-shapes {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    pointer-events: none;
    z-index: 2;
  }

  .shape {
    position: absolute;
    opacity: 0.1;
    animation: float-shape 20s infinite linear;
  }

  .shape:nth-child(1) {
    top: 10%;
    left: 10%;
    width: 60px;
    height: 60px;
    background: hsl(var(--gold));
    border-radius: 50%;
    animation-delay: 0s;
  }

  .shape:nth-child(2) {
    top: 20%;
    right: 15%;
    width: 40px;
    height: 40px;
    background: hsl(var(--gold));
    transform: rotate(45deg);
    animation-delay: 5s;
  }

  .shape:nth-child(3) {
    bottom: 30%;
    left: 20%;
    width: 80px;
    height: 80px;
    background: hsl(var(--gold));
    clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
    animation-delay: 10s;
  }

  .shape:nth-child(4) {
    top: 60%;
    right: 25%;
    width: 50px;
    height: 50px;
    background: hsl(var(--gold));
    border-radius: 20%;
    animation-delay: 15s;
  }

  @keyframes float-shape {
    0%, 100% {
      transform: translateY(0px) rotate(0deg);
      opacity: 0.1;
    }
    50% {
      transform: translateY(-20px) rotate(180deg);
      opacity: 0.3;
    }
  }

  /* Enhanced Text Effects */
  .text-glow {
    text-shadow: 0 0 20px hsl(var(--gold) / 0.5);
  }

  .text-shimmer {
    background: linear-gradient(45deg, hsl(var(--gold)), hsl(var(--gold-light)), hsl(var(--gold)));
    background-size: 200% 200%;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: shimmer-text 3s ease-in-out infinite;
  }

  @keyframes shimmer-text {
    0%, 100% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
  }

  /* Creative Card Designs */
  .creative-card {
    position: relative;
    background: linear-gradient(145deg, hsl(var(--card)), hsl(var(--card) / 0.9));
    border-radius: 24px;
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .creative-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, transparent 30%, hsl(var(--gold) / 0.1) 50%, transparent 70%);
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .creative-card:hover::before {
    opacity: 1;
  }

  .creative-card:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 
      0 20px 40px hsl(var(--gold) / 0.15),
      0 0 0 1px hsl(var(--gold) / 0.1);
  }

  /* Enhanced Button Styles with Advanced Effects */
  .filter-button {
    position: relative;
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 4px 15px rgba(245, 158, 11, 0.2);
    border-radius: 12px;
    font-weight: 600;
    letter-spacing: 0.025em;
    transform: translateY(0);
  }

  .filter-button::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
    transition: left 0.6s ease;
  }

  .filter-button:hover::before {
    left: 100%;
  }

  .filter-button:hover {
    transform: translateY(-3px) scale(1.02);
    box-shadow: 0 8px 25px rgba(245, 158, 11, 0.4);
  }

  .filter-button:active {
    transform: translateY(-1px) scale(0.98);
    transition: all 0.1s ease;
  }

  /* Active Button Glow Effect */
  .filter-button-active {
    background: linear-gradient(135deg, #f59e0b, #d97706);
    color: white;
    box-shadow: 
      0 4px 15px rgba(245, 158, 11, 0.4),
      0 0 20px rgba(245, 158, 11, 0.3),
      inset 0 1px 0 rgba(255, 255, 255, 0.2);
    border: 2px solid #f59e0b;
  }

  .filter-button-active:hover {
    background: linear-gradient(135deg, #d97706, #b45309);
    box-shadow: 
      0 8px 25px rgba(245, 158, 11, 0.5),
      0 0 30px rgba(245, 158, 11, 0.4),
      inset 0 1px 0 rgba(255, 255, 255, 0.3);
  }

  /* Inactive Button Glass Effect */
  .filter-button-inactive {
    background: rgba(255, 255, 255, 0.9);
    color: #d97706;
    border: 2px solid rgba(245, 158, 11, 0.3);
    backdrop-filter: blur(10px);
    box-shadow: 
      0 4px 15px rgba(0, 0, 0, 0.1),
      inset 0 1px 0 rgba(255, 255, 255, 0.8);
  }

  .filter-button-inactive:hover {
    background: rgba(254, 243, 199, 0.9);
    border-color: rgba(245, 158, 11, 0.5);
    color: #b45309;
    box-shadow: 
      0 8px 25px rgba(0, 0, 0, 0.15),
      inset 0 1px 0 rgba(255, 255, 255, 0.9);
  }

  /* Pulse Animation for Active Button */
  .filter-button-pulse {
    animation: pulse-glow 2s ease-in-out infinite;
  }

  @keyframes pulse-glow {
    0%, 100% {
      box-shadow: 
        0 4px 15px rgba(245, 158, 11, 0.4),
        0 0 20px rgba(245, 158, 11, 0.3);
    }
    50% {
      box-shadow: 
        0 4px 15px rgba(245, 158, 11, 0.6),
        0 0 30px rgba(245, 158, 11, 0.5);
    }
  }

  /* Enhanced Typography and Text Effects */
  .section-title {
    position: relative;
    display: inline-block;
    font-weight: 700;
    letter-spacing: -0.025em;
  }

  .section-title::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 3px;
    background: linear-gradient(90deg, #f59e0b, #d97706);
    border-radius: 2px;
  }

  .section-subtitle {
    font-weight: 400;
    line-height: 1.6;
    color: hsl(var(--muted-foreground));
  }

  /* Enhanced Collection Grid */
  .collection-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2rem;
    padding: 2rem 0;
  }

  /* Staggered Animation for Cards */
  .card-animate {
    opacity: 0;
    transform: translateY(30px);
    animation: cardFadeIn 0.6s ease-out forwards;
  }

  .card-animate:nth-child(1) { animation-delay: 0.1s; }
  .card-animate:nth-child(2) { animation-delay: 0.2s; }
  .card-animate:nth-child(3) { animation-delay: 0.3s; }
  .card-animate:nth-child(4) { animation-delay: 0.4s; }
  .card-animate:nth-child(5) { animation-delay: 0.5s; }
  .card-animate:nth-child(6) { animation-delay: 0.6s; }

  @keyframes cardFadeIn {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Enhanced Price Display */
  .price-display {
    background: linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(217, 119, 6, 0.05));
    border: 1px solid rgba(245, 158, 11, 0.2);
    border-radius: 8px;
    padding: 1rem;
    backdrop-filter: blur(10px);
  }

  .price-final {
    background: linear-gradient(135deg, #10b981, #059669);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    font-weight: 700;
    font-size: 1.25rem;
  }

  /* Loading Shimmer Effect */
  .shimmer-loading {
    background: linear-gradient(90deg, 
      rgba(245, 158, 11, 0.1) 25%, 
      rgba(245, 158, 11, 0.3) 50%, 
      rgba(245, 158, 11, 0.1) 75%
    );
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
  }

  @keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }

  /* Luxury Section Styling */
  .luxury-section {
    position: relative;
    background: linear-gradient(135deg, hsl(var(--gold-bg)), hsl(var(--gold-accent)));
  }

  .luxury-section::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      radial-gradient(circle at 30% 20%, hsl(var(--gold) / 0.05) 0%, transparent 50%),
      radial-gradient(circle at 70% 80%, hsl(var(--gold) / 0.03) 0%, transparent 50%);
    z-index: 0;
  }

  .luxury-section > * {
    position: relative;
    z-index: 1;
  }

  /* Pricing Display Section Styles */
  .pricing-section {
    position: relative;
    overflow: hidden;
  }

  .pricing-section::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 20% 80%, hsl(var(--gold) / 0.05) 0%, transparent 50%),
                radial-gradient(circle at 80% 20%, hsl(var(--gold) / 0.03) 0%, transparent 50%);
    z-index: 0;
  }

  .pricing-section > * {
    position: relative;
    z-index: 1;
  }

  /* Enhanced Pricing Card Animations */
  .pricing-card {
    backdrop-filter: blur(10px);
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    position: relative;
    overflow: hidden;
  }

  .pricing-card::before {
    content: '';
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    background: linear-gradient(45deg, transparent, rgba(255,255,255,0.1), transparent);
    border-radius: inherit;
    animation: cardShimmer 3s infinite;
    z-index: -1;
  }

  @keyframes cardShimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }

  .pricing-card:hover {
    transform: translateY(-10px) scale(1.02);
    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
  }

  .pricing-value {
    background: linear-gradient(45deg, currentColor, rgba(255,255,255,0.8));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: valueGlow 2s infinite alternate;
  }

  @keyframes valueGlow {
    0% { filter: brightness(1); }
    100% { filter: brightness(1.3); }
  }

  .floating-icon {
    animation: float 3s ease-in-out infinite;
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }


```

### src/integrations/supabase/client.ts

```ts
// This file is automatically generated. Do not edit it directly.
import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = "https://hbogfdpjlunrxfirftlc.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhib2dmZHBqbHVucnhmaXJmdGxjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc3MzYxOTUsImV4cCI6MjA3MzMxMjE5NX0.CYUcieIY7WfVleq_UVdukxL1MOR_uH7LoCkGUmLIw_A";

// Import the supabase client like this:
// import { supabase } from "@/integrations/supabase/client";

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  }
});
```

### src/integrations/supabase/types.ts

```ts
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      likes: {
        Row: {
          created_at: string
          id: string
          product_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          product_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          product_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "likes_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      metal_rates: {
        Row: {
          created_at: string
          id: string
          metal_type: string
          rate_per_gram: number
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          metal_type: string
          rate_per_gram: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          metal_type?: string
          rate_per_gram?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      products: {
        Row: {
          category: string
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          is_featured: boolean | null
          metal_type: string
          name: string
          price_per_gram: number
          updated_at: string
          weight_grams: number
        }
        Insert: {
          category: string
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          metal_type: string
          name: string
          price_per_gram: number
          updated_at?: string
          weight_grams: number
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          metal_type?: string
          name?: string
          price_per_gram?: number
          updated_at?: string
          weight_grams?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          email: string | null
          id: string
          theme_preference: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          theme_preference?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          theme_preference?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      reviews: {
        Row: {
          comment: string | null
          created_at: string
          id: string
          product_id: string | null
          rating: number
          updated_at: string
          user_id: string
        }
        Insert: {
          comment?: string | null
          created_at?: string
          id?: string
          product_id?: string | null
          rating: number
          updated_at?: string
          user_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          id?: string
          product_id?: string | null
          rating?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      custom_design_requests: {
        Row: {
          id: string
          user_id: string
          design_type: string
          material_preference: string | null
          budget_range: string | null
          description: string
          special_requirements: string | null
          contact_phone: string | null
          preferred_contact_time: string | null
          status: string
          admin_notes: string | null
          estimated_price: number | null
          estimated_completion_date: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          design_type: string
          material_preference?: string | null
          budget_range?: string | null
          description: string
          special_requirements?: string | null
          contact_phone?: string | null
          preferred_contact_time?: string | null
          status?: string
          admin_notes?: string | null
          estimated_price?: number | null
          estimated_completion_date?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          design_type?: string
          material_preference?: string | null
          budget_range?: string | null
          description?: string
          special_requirements?: string | null
          contact_phone?: string | null
          preferred_contact_time?: string | null
          status?: string
          admin_notes?: string | null
          estimated_price?: number | null
          estimated_completion_date?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "custom_design_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "auth.users"
            referencedColumns: ["id"]
          }
        ]
      }
      pricing_settings: {
        Row: {
          id: string
          setting_name: string
          setting_value: number
          setting_type: string
          description: string | null
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          setting_name: string
          setting_value: number
          setting_type: string
          description?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          setting_name?: string
          setting_value?: number
          setting_type?: string
          description?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const

```

### src/lib/utils.ts

```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

```

### src/main.tsx

```ts
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);

```

### src/pages/Admin.tsx

```ts
import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { TrendingUp, TrendingDown, Plus, Edit, Trash2, Package, Upload } from 'lucide-react';

interface MetalRate {
  id: string;
  metal_type: string;
  rate_per_gram: number;
  updated_at: string;
}

interface Product {
  id: string;
  name: string;
  description: string;
  category: 'rings' | 'necklaces' | 'earrings';
  metal_type: 'gold' | 'silver';
  price_per_gram: number;
  weight_grams: number;
  image_url?: string;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

interface PricingSetting {
  id: string;
  setting_name: string;
  setting_value: number;
  setting_type: string;
  description: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

interface CustomDesignRequest {
  id: string;
  user_id: string;
  design_type: string;
  material_preference: string | null;
  budget_range: string | null;
  description: string;
  special_requirements: string | null;
  contact_phone: string | null;
  preferred_contact_time: string | null;
  status: string;
  admin_notes: string | null;
  estimated_price: number | null;
  estimated_completion_date: string | null;
  created_at: string;
  updated_at: string;
  profiles?: {
    display_name: string | null;
    email: string | null;
    avatar_url: string | null;
  } | null;
}

const Admin = () => {
  const { user } = useAuth();
  const { theme } = useTheme();
  const { toast } = useToast();
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [metalRates, setMetalRates] = useState<MetalRate[]>([]);
  const [newRates, setNewRates] = useState({ gold: '', silver: '' });
  const [discountRates, setDiscountRates] = useState({ regular: '', special: '' });
  
  // Product management state
  const [products, setProducts] = useState<Product[]>([]);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [uploading, setUploading] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'rings' | 'necklaces' | 'earrings'>('all');
  
  // Custom Design Requests state
  const [customRequests, setCustomRequests] = useState<CustomDesignRequest[]>([]);
  const [requestStatusFilter, setRequestStatusFilter] = useState<'all' | 'pending' | 'in_review' | 'approved' | 'in_progress' | 'completed' | 'cancelled'>('all');
  const [loadingRequests, setLoadingRequests] = useState(false);
  const [dbHealthStatus, setDbHealthStatus] = useState<'unknown' | 'healthy' | 'needs_migration' | 'permission_error'>('unknown');
  const [requestsError, setRequestsError] = useState<string | null>(null);
  
  // Pricing Settings state
  const [pricingSettings, setPricingSettings] = useState<PricingSetting[]>([]);
  const [editingPricing, setEditingPricing] = useState<PricingSetting | null>(null);
  const [loadingPricing, setLoadingPricing] = useState(false);
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    category: 'rings' as 'rings' | 'necklaces' | 'earrings',
    metal_type: 'gold' as 'gold' | 'silver',
    weight_grams: '',
    image_url: '',
    is_featured: false
  });

  useEffect(() => {
    if (user) {
      checkAdminStatus();
      fetchMetalRates();
      fetchProducts();
      fetchPricingSettings();
      checkDatabaseHealth().then((status) => {
        if (status === 'healthy') {
          fetchCustomRequests();
        }
      });
    }
  }, [user]);

  const checkAdminStatus = async () => {
    if (!user) return;
    
    try {
      const { data, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .eq('role', 'admin')
        .single();
      
      if (error) {
        console.error('Error checking admin status:', error);
        // If there's an error (like table doesn't exist), we can still continue
        // but assume user is not admin
        setIsAdmin(false);
        setLoading(false);
        return;
      }
      
      const isUserAdmin = !!data;
      setIsAdmin(isUserAdmin);
      setLoading(false);
    } catch (error) {
      console.error('Error checking admin status:', error);
      setIsAdmin(false);
      setLoading(false);
    }
  };

  const fetchMetalRates = async () => {
    const { data } = await supabase
      .from('pricing_settings')
      .select('*')
      .in('setting_name', ['gold_rate_per_gram', 'silver_rate_per_gram', 'regular_discount_rate', 'special_discount_rate'])
      .order('setting_name');
    
    if (data) {
      // Convert pricing_settings data to MetalRate format for compatibility
      const metalRatesData = data
        .filter(setting => setting.setting_name.includes('_rate_per_gram'))
        .map(setting => ({
          id: setting.id,
          metal_type: setting.setting_name.replace('_rate_per_gram', ''),
          rate_per_gram: setting.setting_value,
          updated_at: setting.updated_at
        }));
      
      setMetalRates(metalRatesData);
      const goldRate = metalRatesData.find(rate => rate.metal_type === 'gold');
      const silverRate = metalRatesData.find(rate => rate.metal_type === 'silver');
      
      // Load discount rates
      const regularDiscountSetting = data.find(setting => setting.setting_name === 'regular_discount_rate');
      const specialDiscountSetting = data.find(setting => setting.setting_name === 'special_discount_rate');
      
      setNewRates({
        gold: goldRate?.rate_per_gram.toString() || '',
        silver: silverRate?.rate_per_gram.toString() || '',
      });
      
      setDiscountRates({
        regular: regularDiscountSetting?.setting_value.toString() || '',
        special: specialDiscountSetting?.setting_value.toString() || '',
      });
    }
  };

  const fetchProducts = async () => {
    const { data } = await supabase
      .from('products')
      .select('*')
      .in('category', ['rings', 'necklaces', 'earrings'])
      .order('created_at', { ascending: false });
    
    if (data) {
      const typedProducts = data.map(product => ({
        ...product,
        category: product.category as 'rings' | 'necklaces' | 'earrings',
        metal_type: product.metal_type as 'gold' | 'silver'
      }));
      
      setProducts(typedProducts);
    }
  };

  const fetchCustomRequests = async () => {
    setLoadingRequests(true);
    setRequestsError(null);
    try {
      // First, let's try a simple query without joins to see if the table exists
      const { data: testData, error: testError } = await supabase
        .from('custom_design_requests')
        .select('id, user_id, design_type, status, created_at')
        .limit(1);

      if (testError) {
        console.error('Error testing custom_design_requests table:', testError);
        
        // If the table doesn't exist, show a helpful message
        if (testError.code === 'PGRST116' || testError.message.includes('does not exist')) {
          setRequestsError("The custom_design_requests table doesn't exist. Please run the database setup.");
          setDbHealthStatus('needs_migration');
          toast({
            title: "Database Setup Required",
            description: "The custom design requests table hasn't been created yet. Click 'Quick Setup' below for instructions.",
            variant: "destructive"
          });
          setCustomRequests([]);
          return;
        }

        // Handle permission errors
        if (testError.code === 'PGRST301' || testError.message.includes('permission')) {
          setRequestsError("Permission denied. You need admin role to view custom design requests.");
          setDbHealthStatus('permission_error');
          toast({
            title: "Permission Error",
            description: "You don't have permission to view custom design requests. Please check your admin role.",
            variant: "destructive"
          });
          setCustomRequests([]);
          return;
        }

        throw testError;
      }

      // If basic query works, try the full query with joins
      const { data, error } = await supabase
        .from('custom_design_requests')
        .select(`
          *,
          profiles (
            display_name,
            email,
            avatar_url
          )
        `)
        .order('created_at', { ascending: false });
      
      if (error) {
        console.error('Error fetching custom requests with profiles:', error);
        
        // Try without profiles join as fallback
        const { data: fallbackData, error: fallbackError } = await supabase
          .from('custom_design_requests')
          .select('*')
          .order('created_at', { ascending: false });
        
        if (fallbackError) {
          throw fallbackError;
        }
        
        if (fallbackData) {
          console.warn('Using fallback query without profiles join');
          setCustomRequests(fallbackData as unknown as CustomDesignRequest[]);
          toast({
            title: "Partial Data Loaded",
            description: "Custom requests loaded but user profile information is not available.",
            variant: "default"
          });
        }
        return;
      }
      
      if (data) {
        setCustomRequests(data as unknown as CustomDesignRequest[]);
        setDbHealthStatus('healthy');
        setRequestsError(null);
      }
    } catch (err) {
      console.error('Unexpected error fetching custom requests:', err);
      setRequestsError(`Failed to load custom design requests: ${err instanceof Error ? err.message : 'Unknown error'}`);
      toast({
        title: "Error",
        description: `Failed to load custom design requests: ${err instanceof Error ? err.message : 'Unknown error'}`,
        variant: "destructive"
      });
      setCustomRequests([]);
    } finally {
      setLoadingRequests(false);
    }
  };

  const checkDatabaseHealth = async () => {
    try {
      // Test basic table access
      const { error } = await supabase
        .from('custom_design_requests')
        .select('id')
        .limit(1);

      if (error) {
        if (error.code === 'PGRST116' || error.message.includes('does not exist')) {
          setDbHealthStatus('needs_migration');
          return 'needs_migration';
        }
        if (error.code === 'PGRST301' || error.message.includes('permission')) {
          setDbHealthStatus('permission_error');
          return 'permission_error';
        }
        console.error('Database health check failed:', error);
        setDbHealthStatus('needs_migration');
        return 'needs_migration';
      }

      setDbHealthStatus('healthy');
      return 'healthy';
    } catch (err) {
      console.error('Database health check error:', err);
      setDbHealthStatus('needs_migration');
      return 'needs_migration';
    }
  };

  const createCustomRequestsTable = async () => {
    try {
      // Import the setup utilities
      const { getSetupInstructions, testCustomDesignTable } = await import('@/utils/databaseSetup');
      
      // Test if table exists
      const tableTest = await testCustomDesignTable();
      
      if (tableTest.exists) {
        toast({
          title: "✅ Table Already Exists!",
          description: "The custom_design_requests table is already set up. Try refreshing the page.",
        });
        
        // Refresh data
        setTimeout(() => {
          fetchCustomRequests();
        }, 1000);
        
        return;
      }

      // Show setup instructions
      const instructions = getSetupInstructions();
      console.log(instructions);
      
      toast({
        title: "🛠️ Manual Setup Required",
        description: "Check the browser console for detailed SQL setup instructions. Copy and paste the SQL commands in your Supabase dashboard.",
        duration: 15000,
      });

      // Also show a more detailed alert
      alert(`DATABASE SETUP REQUIRED

The custom_design_requests table needs to be created manually.

STEPS:
1. Open browser console (F12) 
2. Copy the SQL commands shown there
3. Go to your Supabase dashboard → SQL Editor
4. Paste and run the SQL commands
5. Refresh this page

Check the console now for the complete SQL script!`);

    } catch (err) {
      console.error('Setup error:', err);
      toast({
        title: "Setup Error", 
        description: "Please check the console for manual setup instructions.",
        variant: "destructive"
      });
    }
  };

  const resetProductForm = () => {
    setProductForm({
      name: '',
      description: '',
      category: 'rings',
      metal_type: 'gold',
      weight_grams: '',
      image_url: '',
      is_featured: false
    });
    setEditingProduct(null);
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid File Type",
        description: "Please select an image file (JPG, PNG, GIF, etc.)",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File Too Large",
        description: "Please select an image smaller than 5MB",
        variant: "destructive",
      });
      return;
    }

    setImageUploading(true);

    try {
      // Create a unique filename
      const fileExt = file.name.split('.').pop();
      const fileName = `product-${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `product-images/${fileName}`;

      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from('product-images')
        .upload(filePath, file);

      if (error) {
        throw error;
      }

      // Get the public URL
      const { data: { publicUrl } } = supabase.storage
        .from('product-images')
        .getPublicUrl(filePath);

      // Update the form with the uploaded image URL
      setProductForm(prev => ({ ...prev, image_url: publicUrl }));

      toast({
        title: "✅ Image Uploaded!",
        description: "Image has been successfully uploaded and added to your product",
        duration: 4000,
      });

    } catch (error: any) {
      console.error('Error uploading image:', error);
      toast({
        title: "Upload Failed",
        description: error.message || "Failed to upload image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setImageUploading(false);
      // Reset the file input
      event.target.value = '';
    }
  };

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user || !isAdmin) {
      toast({
        title: "Access Denied",
        description: "You must be logged in as an admin to add products",
        variant: "destructive",
      });
      return;
    }

    // Validate required fields
    if (!productForm.name.trim() || !productForm.description.trim() || !productForm.weight_grams || parseFloat(productForm.weight_grams) <= 0) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    // Get current metal rate
    const currentRate = metalRates.find(rate => rate.metal_type === productForm.metal_type);
    if (!currentRate) {
      toast({
        title: "Error",
        description: `Current ${productForm.metal_type} rate not found. Please update metal rates first.`,
        variant: "destructive",
      });
      return;
    }

    try {
      const productData = {
        name: productForm.name.trim(),
        description: productForm.description.trim(),
        category: productForm.category,
        metal_type: productForm.metal_type,
        price_per_gram: currentRate.rate_per_gram,
        weight_grams: parseFloat(productForm.weight_grams),
        image_url: productForm.image_url.trim() || null,
        is_featured: productForm.is_featured
      };

      if (editingProduct) {
        const { error } = await supabase
          .from('products')
          .update(productData)
          .eq('id', editingProduct.id);
        
        if (error) throw error;
        
        toast({
          title: "✅ Success!",
          description: `Product "${productData.name}" updated successfully`,
          duration: 5000,
        });
      } else {
        const { error } = await supabase
          .from('products')
          .insert([productData]);
        
        if (error) throw error;
        
        toast({
          title: "🎉 Product Added Successfully!",
          description: `"${productData.name}" has been added to your ${productData.category} collection`,
          duration: 5000,
        });
      }
      
      resetProductForm();
      await fetchProducts();
      
    } catch (error: any) {
      console.error('Error saving product:', error);
      
      toast({
        title: "Error",
        description: error.message || "Failed to save product",
        variant: "destructive",
      });
    }
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      description: product.description,
      category: product.category,
      metal_type: product.metal_type,
      weight_grams: product.weight_grams.toString(),
      image_url: product.image_url || '',
      is_featured: product.is_featured
    });
    
    toast({
      title: "✏️ Edit Mode Activated!",
      description: `Now editing "${product.name}". Update the form above and click "Update Product".`,
      duration: 4000,
    });
    
    setTimeout(() => {
      const productForm = document.querySelector('form');
      if (productForm) {
        productForm.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start',
          inline: 'nearest'
        });
      }
    }, 100);
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!user || !isAdmin) return;
    
    if (!confirm('Are you sure you want to delete this product?')) return;
    
    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', productId);
      
      if (error) throw error;
      
      toast({
        title: "✅ Success!",
        description: "Product deleted successfully",
        duration: 3000,
      });
      
      await fetchProducts();
    } catch (error: any) {
      console.error('Error deleting product:', error);
      toast({
        title: "❌ Error",
        description: "Failed to delete product",
        variant: "destructive",
      });
    }
  };

  const syncExistingProducts = async () => {
    if (!user || !isAdmin) return;
    
    try {
      // Get current metal rates from pricing_settings
      const { data: pricingSettings } = await supabase
        .from('pricing_settings')
        .select('*')
        .in('setting_name', ['gold_rate_per_gram', 'silver_rate_per_gram']);
      
      if (!pricingSettings || pricingSettings.length === 0) {
        toast({
          title: "Error",
          description: "No metal rates found. Please set metal rates first.",
          variant: "destructive",
        });
        return;
      }
      
      const goldSetting = pricingSettings.find(s => s.setting_name === 'gold_rate_per_gram');
      const silverSetting = pricingSettings.find(s => s.setting_name === 'silver_rate_per_gram');
      
      let totalUpdated = 0;
      
      if (goldSetting) {
        const { data: goldProducts } = await supabase
          .from('products')
          .update({ price_per_gram: goldSetting.setting_value })
          .eq('metal_type', 'gold')
          .select('*');
        totalUpdated += goldProducts?.length || 0;
      }
      
      if (silverSetting) {
        const { data: silverProducts } = await supabase
          .from('products')
          .update({ price_per_gram: silverSetting.setting_value })
          .eq('metal_type', 'silver')
          .select('*');
        totalUpdated += silverProducts?.length || 0;
      }
      
      toast({
        title: "🔄 Products Synchronized!",
        description: `Successfully updated ${totalUpdated} existing products with current metal rates.`,
        duration: 6000,
      });
      
      fetchProducts();
    } catch (error) {
      console.error('Error syncing products:', error);
      toast({
        title: "Error",
        description: "Failed to sync existing products",
        variant: "destructive",
      });
    }
  };

  const debugCurrentState = async () => {
    try {
      console.log('=== DEBUGGING CURRENT STATE ===');
      
      // Check pricing settings
      const { data: pricingSettings } = await supabase
        .from('pricing_settings')
        .select('*')
        .in('setting_name', ['gold_rate_per_gram', 'silver_rate_per_gram']);
      console.log('Current pricing settings:', pricingSettings);
      
      // Check products
      const { data: products } = await supabase
        .from('products')
        .select('name, metal_type, price_per_gram, weight_grams')
        .limit(10);
      console.log('Current products (first 10):', products);
      
      toast({
        title: "Debug Info",
        description: "Check console for current state details",
        duration: 3000,
      });
    } catch (error) {
      console.error('Debug error:', error);
    }
  };

  const forceUpdateAllProducts = async () => {
    if (!user || !isAdmin) return;
    
    try {
      console.log('Starting force update of all products...');
      
      // Step 1: Get current metal rates from pricing_settings
      const { data: pricingData, error: fetchError } = await supabase
        .from('pricing_settings')
        .select('setting_name, setting_value')
        .in('setting_name', ['gold_rate_per_gram', 'silver_rate_per_gram']);
      
      if (fetchError) {
        console.error('Error fetching pricing settings:', fetchError);
        throw fetchError;
      }
      
      console.log('Current pricing settings:', pricingData);
      
      if (!pricingData || pricingData.length === 0) {
        toast({
          title: "Error",
          description: "No metal rates found in pricing settings. Please set rates first.",
          variant: "destructive",
        });
        return;
      }
      
      const goldSetting = pricingData.find(s => s.setting_name === 'gold_rate_per_gram');
      const silverSetting = pricingData.find(s => s.setting_name === 'silver_rate_per_gram');
      
      console.log('Gold setting:', goldSetting);
      console.log('Silver setting:', silverSetting);
      
      let totalUpdated = 0;
      
      // Step 2: Get all products first to see current state
      const { data: allProducts, error: productsError } = await supabase
        .from('products')
        .select('id, name, metal_type, price_per_gram');
        
      if (productsError) {
        console.error('Error fetching products:', productsError);
        throw productsError;
      }
      
      console.log('Current products:', allProducts);
      
      // Step 3: Update gold products
      if (goldSetting) {
        const goldProducts = allProducts?.filter(p => p.metal_type === 'gold') || [];
        console.log(`Updating ${goldProducts.length} gold products to rate ${goldSetting.setting_value}`);
        
        const { data: updatedGold, error: goldError } = await supabase
          .from('products')
          .update({ price_per_gram: goldSetting.setting_value })
          .eq('metal_type', 'gold')
          .select('*');
          
        if (goldError) {
          console.error('Error updating gold products:', goldError);
        } else {
          console.log('Updated gold products:', updatedGold);
          totalUpdated += updatedGold?.length || 0;
        }
      }
      
      // Step 4: Update silver products
      if (silverSetting) {
        const silverProducts = allProducts?.filter(p => p.metal_type === 'silver') || [];
        console.log(`Updating ${silverProducts.length} silver products to rate ${silverSetting.setting_value}`);
        
        const { data: updatedSilver, error: silverError } = await supabase
          .from('products')
          .update({ price_per_gram: silverSetting.setting_value })
          .eq('metal_type', 'silver')
          .select('*');
          
        if (silverError) {
          console.error('Error updating silver products:', silverError);
        } else {
          console.log('Updated silver products:', updatedSilver);
          totalUpdated += updatedSilver?.length || 0;
        }
      }
      
      toast({
        title: "🚀 Force Update Complete!",
        description: `Successfully force-updated ${totalUpdated} products. Gold: ₹${goldSetting?.setting_value || 0}/gram, Silver: ₹${silverSetting?.setting_value || 0}/gram`,
        duration: 8000,
      });
      
      // Refresh products display
      fetchProducts();
      
    } catch (error) {
      console.error('Error in force update:', error);
      toast({
        title: "Error",
        description: `Failed to force update products: ${error.message}`,
        variant: "destructive",
      });
    }
  };

  const emergencyFixOldProducts = async () => {
    if (!user || !isAdmin) return;
    
    try {
      console.log('🚨 EMERGENCY FIX: Updating all old products with correct rates...');
      
      // Step 1: Update ALL gold products to ₹5500/gram (current correct rate)
      const { data: goldUpdate, error: goldError } = await supabase
        .from('products')
        .update({ 
          price_per_gram: 5500,  // Correct gold rate
          updated_at: new Date().toISOString()
        })
        .eq('metal_type', 'gold')
        .select('id, name, price_per_gram');
      
      if (goldError) throw goldError;
      
      // Step 2: Update ALL silver products to ₹80/gram (current correct rate)
      const { data: silverUpdate, error: silverError } = await supabase
        .from('products')
        .update({ 
          price_per_gram: 80,  // Correct silver rate
          updated_at: new Date().toISOString()
        })
        .eq('metal_type', 'silver')
        .select('id, name, price_per_gram');
      
      if (silverError) throw silverError;
      
      const totalFixed = (goldUpdate?.length || 0) + (silverUpdate?.length || 0);
      
      console.log(`✅ FIXED ${goldUpdate?.length || 0} gold products to ₹5500/gram`);
      console.log(`✅ FIXED ${silverUpdate?.length || 0} silver products to ₹80/gram`);
      
      toast({
        title: "🚨 EMERGENCY FIX COMPLETE!",
        description: `FIXED ${totalFixed} old products! Gold: ${goldUpdate?.length || 0} products updated to ₹5,500/gram | Silver: ${silverUpdate?.length || 0} products updated to ₹80/gram. Check collections now!`,
        duration: 10000,
      });
      
      // Refresh data
      await fetchProducts();
      
    } catch (error) {
      console.error('💥 Emergency fix failed:', error);
      toast({
        title: "💥 Emergency Fix Failed",
        description: `Error: ${error.message}`,
        variant: "destructive",
      });
    }
  };

  const updateDiscountRates = async () => {
    if (!user || !isAdmin) return;
    
    try {
      console.log('🏷️ Updating discount rates...');
      let updatedSettings = 0;
      
      if (discountRates.regular) {
        const { error: regularError } = await supabase
          .from('pricing_settings')
          .upsert({
            setting_name: 'regular_discount_rate',
            setting_value: parseFloat(discountRates.regular),
            setting_type: 'percentage',
            description: 'Regular discount percentage applied to all products',
            is_active: true,
            updated_at: new Date().toISOString()
          });
          
        if (regularError) throw regularError;
        updatedSettings++;
      }
      
      if (discountRates.special) {
        const { error: specialError } = await supabase
          .from('pricing_settings')
          .upsert({
            setting_name: 'special_discount_rate',
            setting_value: parseFloat(discountRates.special),
            setting_type: 'percentage',
            description: 'Special discount percentage for promotional offers',
            is_active: true,
            updated_at: new Date().toISOString()
          });
          
        if (specialError) throw specialError;
        updatedSettings++;
      }
      
      toast({
        title: "🏷️ Discount Rates Updated!",
        description: `Successfully updated ${updatedSettings} discount settings. Regular: ${discountRates.regular || 0}%, Special: ${discountRates.special || 0}%. Check collections to see discounted prices!`,
        duration: 8000,
      });
      
      // Reset form and refresh data
      setDiscountRates({ regular: '', special: '' });
      await fetchMetalRates();
      
    } catch (error) {
      console.error('❌ Error updating discount rates:', error);
      toast({
        title: "Error",
        description: `Failed to update discount rates: ${error.message}`,
        variant: "destructive",
      });
    }
  };

  const updateRates = async () => {
    if (!user || !isAdmin) return;
    
    try {
      console.log('🚀 Starting rate update process...');
      let updatedCount = 0;
      
      if (newRates.gold) {
        console.log(`Updating gold rate to: ${newRates.gold}`);
        
        // First, update gold rate in pricing_settings
        const { error: goldSettingError } = await supabase
          .from('pricing_settings')
          .update({ 
            setting_value: parseFloat(newRates.gold),
            updated_at: new Date().toISOString()
          })
          .eq('setting_name', 'gold_rate_per_gram');
          
        if (goldSettingError) {
          console.error('Error updating gold setting:', goldSettingError);
          throw goldSettingError;
        }
        
        // Then update ALL existing gold products with new rate
        const { data: goldProducts, error: goldProductsError } = await supabase
          .from('products')
          .update({ 
            price_per_gram: parseFloat(newRates.gold),
            updated_at: new Date().toISOString()
          })
          .eq('metal_type', 'gold')
          .select('id, name, price_per_gram');
          
        if (goldProductsError) {
          console.error('Error updating gold products:', goldProductsError);
          throw goldProductsError;
        }
        
        console.log(`Updated ${goldProducts?.length || 0} gold products:`, goldProducts);
        updatedCount += goldProducts?.length || 0;
      }
      
      if (newRates.silver) {
        console.log(`Updating silver rate to: ${newRates.silver}`);
        
        // First, update silver rate in pricing_settings
        const { error: silverSettingError } = await supabase
          .from('pricing_settings')
          .update({ 
            setting_value: parseFloat(newRates.silver),
            updated_at: new Date().toISOString()
          })
          .eq('setting_name', 'silver_rate_per_gram');
          
        if (silverSettingError) {
          console.error('Error updating silver setting:', silverSettingError);
          throw silverSettingError;
        }
        
        // Then update ALL existing silver products with new rate
        const { data: silverProducts, error: silverProductsError } = await supabase
          .from('products')
          .update({ 
            price_per_gram: parseFloat(newRates.silver),
            updated_at: new Date().toISOString()
          })
          .eq('metal_type', 'silver')
          .select('id, name, price_per_gram');
          
        if (silverProductsError) {
          console.error('Error updating silver products:', silverProductsError);
          throw silverProductsError;
        }
        
        console.log(`Updated ${silverProducts?.length || 0} silver products:`, silverProducts);
        updatedCount += silverProducts?.length || 0;
      }
      
      console.log(`✅ Total products updated: ${updatedCount}`);
      
      toast({
        title: "🎉 Rates Updated Successfully!",
        description: `Metal rates updated! ${updatedCount} existing products automatically updated. Check collections to see new prices.`,
        duration: 8000,
      });
      
      // Reset form and refresh data
      setNewRates({ gold: '', silver: '' });
      await fetchMetalRates();
      await fetchProducts();
      
    } catch (error) {
      console.error('❌ Error updating rates:', error);
      toast({
        title: "Error",
        description: `Failed to update rates: ${error.message || 'Unknown error'}`,
        variant: "destructive",
      });
    }
  };

  // Filter products based on category
  const filteredProducts = categoryFilter === 'all' 
    ? products 
    : products.filter(product => product.category === categoryFilter);

  // Filter custom requests based on status
  const filteredCustomRequests = requestStatusFilter === 'all' 
    ? customRequests 
    : customRequests.filter(request => request.status === requestStatusFilter);

  // Function to update custom request status
  const updateRequestStatus = async (requestId: string, status: string, adminNotes?: string, estimatedPrice?: number, estimatedDate?: string) => {
    try {
      const updates: any = { status };
      if (adminNotes !== undefined) updates.admin_notes = adminNotes;
      if (estimatedPrice !== undefined) updates.estimated_price = estimatedPrice;
      if (estimatedDate !== undefined) updates.estimated_completion_date = estimatedDate;

      const { error } = await supabase
        .from('custom_design_requests')
        .update(updates)
        .eq('id', requestId);

      if (error) {
        console.error('Error updating request status:', error);
        toast({
          title: "Error",
          description: "Failed to update request status",
          variant: "destructive"
        });
        return;
      }

      toast({
        title: "Success",
        description: "Request status updated successfully"
      });

      fetchCustomRequests();
    } catch (err) {
      console.error('Unexpected error updating request:', err);
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive"
      });
    }
  };

  // Pricing Settings Functions
  const fetchPricingSettings = async () => {
    setLoadingPricing(true);
    try {
      const { data, error } = await supabase
        .from('pricing_settings')
        .select('*')
        .order('setting_name');

      if (error) {
        console.error('Error fetching pricing settings:', error);
        toast({
          title: "Error",
          description: "Failed to fetch pricing settings",
          variant: "destructive"
        });
        return;
      }

      setPricingSettings(data || []);
    } catch (err) {
      console.error('Unexpected error fetching pricing settings:', err);
      toast({
        title: "Error",
        description: "Failed to fetch pricing settings",
        variant: "destructive"
      });
    } finally {
      setLoadingPricing(false);
    }
  };

  const updatePricingSetting = async (settingId: string, newValue: number) => {
    try {
      const { error } = await supabase
        .from('pricing_settings')
        .update({ 
          setting_value: newValue,
          updated_at: new Date().toISOString()
        })
        .eq('id', settingId);

      if (error) {
        console.error('Error updating pricing setting:', error);
        toast({
          title: "Error",
          description: "Failed to update pricing setting",
          variant: "destructive"
        });
        return;
      }

      toast({
        title: "Success",
        description: "Pricing setting updated successfully"
      });

      fetchPricingSettings();
      setEditingPricing(null);
    } catch (err) {
      console.error('Unexpected error updating pricing setting:', err);
      toast({
        title: "Error",
        description: "Failed to update pricing setting",
        variant: "destructive"
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gold-bg flex items-center justify-center">
        <div className="text-gold-text">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gold-bg">
        <Navigation />
        <div className="container mx-auto px-4 py-8 flex items-center justify-center">
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-gold-text">Please sign in to access admin panel</p>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gold-bg">
        <Navigation />
        <div className="container mx-auto px-4 py-8 flex items-center justify-center">
          <Card>
            <CardContent className="p-6 text-center">
              <h2 className="text-2xl font-bold text-gold-text mb-4">Access Denied</h2>
              <p className="text-gold-text/70">You don't have permission to access the admin panel.</p>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${
      theme === 'gold' 
        ? 'bg-gradient-to-br from-amber-50 via-white to-yellow-50' 
        : 'bg-gradient-to-br from-slate-50 via-white to-gray-50'
    }`}>
      {/* Content */}
      <div className="relative z-10">
        <Navigation />
        <div className="container mx-auto px-4 pt-24 pb-8">
          <div className="max-w-6xl mx-auto">
            {/* Enhanced Header Card */}
            <Card className={`mb-8 bg-white/80 backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-[1.02] ${
              theme === 'gold'
                ? 'border-2 border-amber-200/50'
                : 'border-2 border-slate-200/50'
            }`}>
              <CardHeader className="relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-32 h-32 rounded-full -mr-16 -mt-16 ${
                  theme === 'gold'
                    ? 'bg-gradient-to-br from-amber-400/20 to-yellow-400/20'
                    : 'bg-gradient-to-br from-slate-400/20 to-gray-400/20'
                }`}></div>
                <div className="relative">
                  <CardTitle className={`font-playfair text-3xl mb-2 flex items-center gap-3 ${
                    theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                  }`}>
                    <div className={`p-3 rounded-xl text-white shadow-lg hover:scale-110 transition-transform duration-300 ${
                      theme === 'gold'
                        ? 'bg-gradient-to-r from-amber-500 to-yellow-500'
                        : 'bg-gradient-to-r from-slate-500 to-gray-500'
                    }`}>
                      👑
                    </div>
                    Admin Dashboard
                  </CardTitle>
                  <CardDescription className={`text-lg ${
                    theme === 'gold' ? 'text-amber-700/80' : 'text-slate-700/80'
                  }`}>
                    Manage your jewelry empire with style and precision
                  </CardDescription>
                </div>
              </CardHeader>
            </Card>

          <Tabs defaultValue="products" className="w-full relative">
            {/* Enhanced Tab List */}
            <TabsList className={`grid w-full grid-cols-4 bg-white/90 backdrop-blur-sm shadow-lg rounded-xl p-1 mb-8 h-14 ${
              theme === 'gold'
                ? 'border-2 border-amber-200/50'
                : 'border-2 border-slate-200/50'
            }`}>
              <TabsTrigger 
                value="products" 
                className={`flex items-center gap-2 transition-all duration-300 rounded-lg font-medium py-2 px-4 h-12 ${
                  theme === 'gold'
                    ? 'data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-500 data-[state=active]:to-yellow-500 data-[state=active]:text-white data-[state=active]:shadow-md hover:bg-amber-100/50'
                    : 'data-[state=active]:bg-gradient-to-r data-[state=active]:from-slate-500 data-[state=active]:to-gray-500 data-[state=active]:text-white data-[state=active]:shadow-md hover:bg-slate-100/50'
                }`}
              >
                <Package className="h-4 w-4" />
                <span className="text-sm">Products</span>
              </TabsTrigger>
              <TabsTrigger 
                value="rates" 
                className={`flex items-center gap-2 transition-all duration-300 rounded-lg font-medium py-2 px-4 h-12 ${
                  theme === 'gold'
                    ? 'data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-500 data-[state=active]:to-yellow-500 data-[state=active]:text-white data-[state=active]:shadow-md hover:bg-amber-100/50'
                    : 'data-[state=active]:bg-gradient-to-r data-[state=active]:from-slate-500 data-[state=active]:to-gray-500 data-[state=active]:text-white data-[state=active]:shadow-md hover:bg-slate-100/50'
                }`}
              >
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm">Metal Rates</span>
              </TabsTrigger>
              <TabsTrigger 
                value="custom-requests" 
                className={`flex items-center gap-2 transition-all duration-300 rounded-lg font-medium py-2 px-4 h-12 ${
                  theme === 'gold'
                    ? 'data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-500 data-[state=active]:to-yellow-500 data-[state=active]:text-white data-[state=active]:shadow-md hover:bg-amber-100/50'
                    : 'data-[state=active]:bg-gradient-to-r data-[state=active]:from-slate-500 data-[state=active]:to-gray-500 data-[state=active]:text-white data-[state=active]:shadow-md hover:bg-slate-100/50'
                }`}
              >
                <span className="text-base">🎨</span>
                <span className="text-sm">Custom Requests</span>
              </TabsTrigger>
              <TabsTrigger 
                value="pricing" 
                className={`flex items-center gap-2 transition-all duration-300 rounded-lg font-medium py-2 px-4 h-12 ${
                  theme === 'gold'
                    ? 'data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-500 data-[state=active]:to-yellow-500 data-[state=active]:text-white data-[state=active]:shadow-md hover:bg-amber-100/50'
                    : 'data-[state=active]:bg-gradient-to-r data-[state=active]:from-slate-500 data-[state=active]:to-gray-500 data-[state=active]:text-white data-[state=active]:shadow-md hover:bg-slate-100/50'
                }`}
              >
                <span className="text-base">💰</span>
                <span className="text-sm">Pricing</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="space-y-6">
              {/* Enhanced Product Form */}
              <Card className={`${
                editingProduct 
                  ? "border-blue-400 shadow-2xl bg-blue-50/30 backdrop-blur-sm hover:shadow-blue-200/50" 
                  : `bg-white/80 backdrop-blur-sm shadow-xl hover:shadow-2xl ${
                      theme === 'gold'
                        ? 'border-2 border-amber-200/50'
                        : 'border-2 border-slate-200/50'
                    }`
              } transition-all duration-500 hover:scale-[1.01] relative overflow-hidden`}>
                {/* Decorative elements */}
                <div className={`absolute top-0 right-0 w-20 h-20 rounded-full -mr-10 -mt-10 ${
                  theme === 'gold'
                    ? 'bg-gradient-to-br from-amber-300/20 to-yellow-300/20'
                    : 'bg-gradient-to-br from-slate-300/20 to-gray-300/20'
                }`}></div>
                <div className={`absolute bottom-0 left-0 w-16 h-16 rounded-full -ml-8 -mb-8 ${
                  theme === 'gold'
                    ? 'bg-gradient-to-tr from-amber-400/15 to-yellow-400/15'
                    : 'bg-gradient-to-tr from-slate-400/15 to-gray-400/15'
                }`}></div>
                <CardHeader className="relative">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-xl text-white shadow-lg transition-all duration-300 hover:scale-110 ${
                      editingProduct 
                        ? 'bg-gradient-to-r from-blue-500 to-indigo-500'
                        : 'bg-gradient-to-r from-amber-500 to-yellow-500'
                    }`}>
                      {editingProduct ? '✏️' : '✨'}
                    </div>
                    <div>
                      <CardTitle className={`text-xl flex items-center gap-2 ${
                        theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                      }`}>
                        {editingProduct ? (
                          <>
                            Edit Product: "{editingProduct.name}"
                          </>
                        ) : (
                          'Add New Product'
                        )}
                      </CardTitle>
                      {editingProduct && (
                        <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full font-medium ml-2 animate-pulse">
                          Edit Mode Active
                        </span>
                      )}
                    </div>
                  </div>
                  <CardDescription className={`mt-3 ${
                    theme === 'gold' ? 'text-amber-700/80' : 'text-slate-700/80'
                  }`}>
                    {editingProduct 
                      ? `Updating details for "${editingProduct.name}" - Make your changes below and click "Update Product"`
                      : 'Create a stunning new piece for your jewelry collection'
                    }
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleProductSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="product-name" className={`${
                          theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                        }`}>
                          Product Name
                        </Label>
                        <Input
                          id="product-name"
                          placeholder="Enter product name"
                          value={productForm.name}
                          onChange={(e) => setProductForm(prev => ({ ...prev, name: e.target.value }))}
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="product-category" className={`${
                          theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                        }`}>
                          Category
                        </Label>
                        <select
                          id="product-category"
                          value={productForm.category}
                          onChange={(e) => setProductForm(prev => ({ ...prev, category: e.target.value as 'rings' | 'necklaces' | 'earrings' }))}
                          className={`w-full px-3 py-2 border rounded-md bg-white focus:outline-none focus:ring-2 ${
                            theme === 'gold'
                              ? 'border-amber-300 text-amber-800 focus:ring-amber-500 focus:border-amber-500'
                              : 'border-slate-300 text-slate-800 focus:ring-slate-500 focus:border-slate-500'
                          }`}
                          required
                        >
                          <option value="rings">Rings</option>
                          <option value="necklaces">Necklaces</option>
                          <option value="earrings">Earrings</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="product-description" className={`${
                        theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                      }`}>
                        Description
                      </Label>
                      <Textarea
                        id="product-description"
                        placeholder="Enter product description"
                        value={productForm.description}
                        onChange={(e) => setProductForm(prev => ({ ...prev, description: e.target.value }))}
                        required
                        rows={3}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="metal-type" className={`${
                          theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                        }`}>
                          Metal Type
                        </Label>
                        <select
                          id="metal-type"
                          value={productForm.metal_type}
                          onChange={(e) => setProductForm(prev => ({ ...prev, metal_type: e.target.value as 'gold' | 'silver' }))}
                          className={`w-full px-3 py-2 border rounded-md bg-white focus:outline-none focus:ring-2 ${
                            theme === 'gold'
                              ? 'border-amber-300 text-amber-800 focus:ring-amber-500 focus:border-amber-500'
                              : 'border-slate-300 text-slate-800 focus:ring-slate-500 focus:border-slate-500'
                          }`}
                          required
                        >
                          <option value="gold">Gold</option>
                          <option value="silver">Silver</option>
                        </select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="weight" className={`${
                          theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                        }`}>
                          Weight (grams)
                        </Label>
                        <Input
                          id="weight"
                          type="number"
                          placeholder="Enter weight"
                          value={productForm.weight_grams}
                          onChange={(e) => setProductForm(prev => ({ ...prev, weight_grams: e.target.value }))}
                          step="0.01"
                          min="0"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <Label className={`text-base font-medium ${
                        theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                      }`}>
                        Product Image
                      </Label>
                      
                      {/* Image Upload Section */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-4">
                          <div className="flex-1">
                            <Label htmlFor="image-upload" className={`text-sm ${
                              theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                            }`}>
                              Upload Image File
                            </Label>
                            <div className="mt-1">
                              <input
                                id="image-upload"
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                                disabled={imageUploading}
                                className={`block w-full text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:cursor-pointer ${
                                  theme === 'gold'
                                    ? 'text-amber-800 file:bg-amber-500 file:text-white hover:file:bg-amber-600'
                                    : 'text-slate-800 file:bg-slate-500 file:text-white hover:file:bg-slate-600'
                                }`}
                              />
                            </div>
                            {imageUploading && (
                              <p className={`text-sm mt-1 flex items-center gap-2 ${
                                theme === 'gold' ? 'text-amber-700/60' : 'text-slate-700/60'
                              }`}>
                                <span className="animate-spin">⏳</span>
                                Uploading image...
                              </p>
                            )}
                          </div>
                        </div>
                        
                        <div className={`flex items-center gap-4 ${
                          theme === 'gold' ? 'text-amber-700/60' : 'text-slate-700/60'
                        }`}>
                          <div className={`flex-1 h-px ${
                            theme === 'gold' ? 'bg-amber-300/20' : 'bg-slate-300/20'
                          }`}></div>
                          <span className="text-sm">OR</span>
                          <div className={`flex-1 h-px ${
                            theme === 'gold' ? 'bg-amber-300/20' : 'bg-slate-300/20'
                          }`}></div>
                        </div>
                        
                        {/* Image URL Section */}
                        <div>
                          <Label htmlFor="image-url" className={`text-sm ${
                            theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                          }`}>
                            Image URL
                          </Label>
                          <Input
                            id="image-url"
                            placeholder="Enter image URL (https://...)"
                            value={productForm.image_url}
                            onChange={(e) => setProductForm(prev => ({ ...prev, image_url: e.target.value }))}
                            className="mt-1"
                          />
                        </div>
                        
                        {/* Image Preview */}
                        {productForm.image_url && (
                          <div className="mt-3">
                            <Label className={`text-sm ${
                              theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                            }`}>Preview:</Label>
                            <div className={`mt-1 border rounded-lg p-3 ${
                              theme === 'gold'
                                ? 'border-amber-300/20 bg-amber-50/50'
                                : 'border-slate-300/20 bg-slate-50/50'
                            }`}>
                              <img 
                                src={productForm.image_url} 
                                alt="Product preview"
                                className="w-32 h-32 object-cover rounded-md mx-auto"
                                onError={(e) => {
                                  e.currentTarget.style.display = 'none';
                                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                                }}
                              />
                              <div className={`hidden text-center text-sm mt-2 ${
                                theme === 'gold' ? 'text-amber-700/60' : 'text-slate-700/60'
                              }`}>
                                Failed to load image
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="is-featured"
                        checked={productForm.is_featured}
                        onChange={(e) => setProductForm(prev => ({ ...prev, is_featured: e.target.checked }))}
                        className="rounded border-gold focus:ring-gold"
                      />
                      <Label htmlFor="is-featured" className={`${
                        theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                      }`}>
                        Featured Product
                      </Label>
                    </div>

                    <div className="flex gap-2">
                      <Button type="submit" className={`${
                        theme === 'gold'
                          ? 'bg-amber-500 hover:bg-amber-600'
                          : 'bg-slate-500 hover:bg-slate-600'
                      } text-white`}>
                        <Plus className="h-4 w-4 mr-2" />
                        {editingProduct ? 'Update Product' : 'Add Product'}
                      </Button>
                      {editingProduct && (
                        <Button 
                          type="button" 
                          variant="outline" 
                          onClick={resetProductForm}
                        >
                          Cancel Edit
                        </Button>
                      )}
                    </div>
                  </form>
                </CardContent>
              </Card>

              {/* Enhanced Products List */}
              <Card className={`bg-white/80 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-500 relative overflow-hidden ${
                theme === 'gold'
                  ? 'border-2 border-amber-200/50'
                  : 'border-2 border-slate-200/50'
              }`}>
                {/* Decorative background pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className={`absolute top-4 left-4 w-8 h-8 border-2 rounded rotate-45 ${
                    theme === 'gold' ? 'border-amber-400' : 'border-slate-400'
                  }`}></div>
                  <div className={`absolute top-12 right-8 w-6 h-6 rounded-full ${
                    theme === 'gold' ? 'bg-amber-300' : 'bg-slate-300'
                  }`}></div>
                  <div className={`absolute bottom-8 left-12 w-4 h-4 ${
                    theme === 'gold' ? 'bg-yellow-400' : 'bg-gray-400'
                  }`}></div>
                  <div className={`absolute bottom-4 right-4 w-10 h-10 border rounded-full ${
                    theme === 'gold' ? 'border-amber-300' : 'border-slate-300'
                  }`}></div>
                </div>
                <CardHeader className="relative">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-xl text-white shadow-lg hover:scale-110 transition-transform duration-300 ${
                        theme === 'gold'
                          ? 'bg-gradient-to-r from-amber-500 to-yellow-500'
                          : 'bg-gradient-to-r from-slate-500 to-gray-500'
                      }`}>
                        📦
                      </div>
                      <div>
                        <CardTitle className={`text-xl ${
                          theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                        }`}>Products ({filteredProducts.length})</CardTitle>
                        <CardDescription className={`${
                          theme === 'gold' ? 'text-amber-700/80' : 'text-slate-700/80'
                        }`}>
                          Manage your exquisite jewelry collection
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Label htmlFor="category-filter" className={`text-sm whitespace-nowrap ${
                        theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                      }`}>
                        Filter by Category:
                      </Label>
                      <select
                        id="category-filter"
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value as 'all' | 'rings' | 'necklaces' | 'earrings')}
                        className={`min-w-[140px] px-3 py-2 border rounded-md bg-white focus:outline-none focus:ring-2 text-sm ${
                          theme === 'gold'
                            ? 'border-amber-300 text-amber-800 focus:ring-amber-500 focus:border-amber-500'
                            : 'border-slate-300 text-slate-800 focus:ring-slate-500 focus:border-slate-500'
                        }`}
                      >
                        <option value="all">📋 All Categories</option>
                        <option value="rings">💍 Rings</option>
                        <option value="necklaces">💿 Necklaces</option>
                        <option value="earrings">👂 Earrings</option>
                      </select>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {products.length === 0 ? (
                    <div className={`text-center py-8 ${
                      theme === 'gold' ? 'text-amber-700/70' : 'text-slate-700/70'
                    }`}>
                      <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No products found. Add your first product above.</p>
                    </div>
                  ) : filteredProducts.length === 0 ? (
                    <div className={`text-center py-8 ${
                      theme === 'gold' ? 'text-amber-700/70' : 'text-slate-700/70'
                    }`}>
                      <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No {categoryFilter} products found.</p>
                      <p className="text-sm mt-2">Try selecting a different category or add new products.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Category info */}
                      <div className={`flex items-center justify-between p-3 rounded-lg ${
                        theme === 'gold'
                          ? 'bg-amber-100/10'
                          : 'bg-slate-100/10'
                      }`}>
                        <span className={`font-medium ${
                          theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                        }`}>
                          {categoryFilter === 'all' 
                            ? `Showing all ${filteredProducts.length} products`
                            : `Showing ${filteredProducts.length} ${categoryFilter} ${filteredProducts.length === 1 ? 'product' : 'products'}`
                          }
                        </span>
                        <span className={`text-sm ${
                          theme === 'gold' ? 'text-amber-700/70' : 'text-slate-700/70'
                        }`}>
                          {categoryFilter === 'all' ? '📋 All Categories' : 
                           categoryFilter === 'rings' ? '💍 Rings' :
                           categoryFilter === 'necklaces' ? '💿 Necklaces' : '👂 Earrings'}
                        </span>
                      </div>
                      
                      {/* Products grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {filteredProducts.map((product) => {
                          const totalPrice = product.price_per_gram * product.weight_grams;
                          return (
                            <Card key={product.id} className="border-gold/20">
                              <CardContent className="p-4">
                                {product.image_url && (
                                  <img 
                                    src={product.image_url} 
                                    alt={product.name}
                                    className="w-full h-32 object-cover rounded-lg mb-3"
                                    onError={(e) => {
                                      e.currentTarget.style.display = 'none';
                                    }}
                                  />
                                )}
                                <div className="space-y-2">
                                  <div className="flex items-start justify-between">
                                    <h3 className="font-semibold text-gold-text">{product.name}</h3>
                                    {product.is_featured && (
                                      <span className="bg-gold text-gold-bg text-xs px-2 py-1 rounded">
                                        Featured
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-sm text-gold-text/70 line-clamp-2">
                                    {product.description}
                                  </p>
                                  <div className="space-y-1 text-sm">
                                    <div className="flex justify-between">
                                      <span className="text-gold-text/70">Category:</span>
                                      <span className="text-gold-text capitalize">{product.category}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gold-text/70">Metal:</span>
                                      <span className="text-gold-text capitalize">{product.metal_type}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gold-text/70">Weight:</span>
                                      <span className="text-gold-text">{product.weight_grams}g</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gold-text/70">Rate:</span>
                                      <span className="text-gold-text">₹{product.price_per_gram}/g</span>
                                    </div>
                                    <div className="flex justify-between font-semibold text-gold-dark">
                                      <span>Total Price:</span>
                                      <span>₹{totalPrice.toLocaleString('en-IN')}</span>
                                    </div>
                                  </div>
                                  <div className="flex gap-2 pt-2">
                                    <Button 
                                      size="sm" 
                                      variant="outline" 
                                      onClick={() => handleEditProduct(product)}
                                      className="flex-1"
                                    >
                                      <Edit className="h-3 w-3 mr-1" />
                                      Edit
                                    </Button>
                                    <Button 
                                      size="sm" 
                                      variant="destructive" 
                                      onClick={() => handleDeleteProduct(product.id)}
                                      className="flex-1"
                                    >
                                      <Trash2 className="h-3 w-3 mr-1" />
                                      Delete
                                    </Button>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="rates" className="space-y-6">
              {/* Enhanced Current Rates Display */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {metalRates.map((rate, index) => (
                  <Card key={rate.id} className="bg-white/80 backdrop-blur-sm border-2 border-amber-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 relative overflow-hidden group">
                    {/* Animated background */}
                    <div className={`absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500 ${
                      rate.metal_type === 'gold' 
                        ? 'bg-gradient-to-br from-yellow-300 to-amber-400'
                        : 'bg-gradient-to-br from-gray-300 to-slate-400'
                    }`}></div>
                                  
                    {/* Floating particles */}
                    <div className="absolute top-2 right-2 w-3 h-3 bg-amber-400/30 rounded-full animate-ping"></div>
                    <div className="absolute bottom-3 left-3 w-2 h-2 bg-yellow-400/40 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                    <CardContent className="p-6 relative">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-xl font-bold text-amber-800 capitalize flex items-center gap-2">
                            <span className="text-2xl">{rate.metal_type === 'gold' ? '🌟' : '💎'}</span>
                            {rate.metal_type} Rate
                          </h3>
                          <p className="text-3xl font-bold text-amber-900 mt-2 group-hover:scale-110 transition-transform duration-300">
                            ₹{rate.rate_per_gram.toLocaleString('en-IN')}/gram
                          </p>
                          <p className="text-sm text-amber-700/70 mt-2">
                            Last updated: {new Date(rate.updated_at).toLocaleString('en-IN')}
                          </p>
                        </div>
                        <div className={`p-4 rounded-2xl shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 ${
                          rate.metal_type === 'gold' 
                            ? 'bg-gradient-to-br from-yellow-400 to-amber-500 text-white' 
                            : 'bg-gradient-to-br from-gray-400 to-slate-500 text-white'
                        }`}>
                          {rate.metal_type === 'gold' ? <TrendingUp className="h-8 w-8" /> : <TrendingDown className="h-8 w-8" />}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Enhanced Update Rates Form */}
              <Card className="bg-white/80 backdrop-blur-sm border-2 border-amber-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-amber-300/20 to-yellow-300/20 rounded-full -mr-12 -mt-12"></div>
                <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-amber-400/15 to-yellow-400/15 rounded-full -ml-10 -mb-10"></div>
                                
                <CardHeader className="relative">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-xl text-white shadow-lg hover:scale-110 transition-transform duration-300">
                      💰
                    </div>
                    <div>
                      <CardTitle className="text-amber-800 text-xl">Update Metal Rates</CardTitle>
                      <CardDescription className="text-amber-700/80">
                        Set the latest gold and silver rates per gram (in Indian Rupees)
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="gold-rate" className={`${
                        theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                      }`}>
                        Gold Rate (₹/gram)
                      </Label>
                      <Input
                        id="gold-rate"
                        type="number"
                        placeholder="Enter gold rate"
                        value={newRates.gold}
                        onChange={(e) => setNewRates(prev => ({ ...prev, gold: e.target.value }))}
                        step="0.01"
                        min="0"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="silver-rate" className={`${
                        theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                      }`}>
                        Silver Rate (₹/gram)
                      </Label>
                      <Input
                        id="silver-rate"
                        type="number"
                        placeholder="Enter silver rate"
                        value={newRates.silver}
                        onChange={(e) => setNewRates(prev => ({ ...prev, silver: e.target.value }))}
                        step="0.01"
                        min="0"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <Button 
                      onClick={updateRates} 
                      className={`w-full text-white ${
                        theme === 'gold'
                          ? 'bg-amber-500 hover:bg-amber-600'
                          : 'bg-slate-500 hover:bg-slate-600'
                      }`}
                      disabled={!newRates.gold && !newRates.silver}
                    >
                      Update Rates
                    </Button>
                    
                    <Button 
                      onClick={syncExistingProducts} 
                      variant="outline"
                      className={`w-full ${
                        theme === 'gold'
                          ? 'border-amber-300 text-amber-700 hover:bg-amber-50'
                          : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      🔄 Sync Existing Products with Current Rates
                    </Button>
                    
                    <Button 
                      onClick={debugCurrentState} 
                      variant="outline"
                      className="w-full bg-blue-50 border-blue-300 text-blue-700 hover:bg-blue-100"
                    >
                      🔍 Debug Current State
                    </Button>
                    
                    <Button 
                      onClick={emergencyFixOldProducts} 
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-lg py-4"
                    >
                      � EMERGENCY FIX: Update Old Products Now!
                    </Button>
                    
                    <Button 
                      onClick={forceUpdateAllProducts} 
                      variant="outline"
                      className="w-full bg-orange-50 border-orange-300 text-orange-700 hover:bg-orange-100"
                    >
                      🚀 Force Update All Products (Advanced Debug)
                    </Button>
                  </div>
                </CardContent>
              </Card>
              
              {/* Discount Rates Card */}
              <Card className="bg-white/80 backdrop-blur-sm border-2 border-green-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-green-300/20 to-emerald-300/20 rounded-full -mr-12 -mt-12"></div>
                <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-green-400/15 to-emerald-400/15 rounded-full -ml-10 -mb-10"></div>
                
                <CardHeader className="relative">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl text-white shadow-lg hover:scale-110 transition-transform duration-300">
                      🏷️
                    </div>
                    <div>
                      <CardTitle className="text-green-800 text-xl">Discount Settings</CardTitle>
                      <CardDescription className="text-green-700/80">
                        Configure regular and special discount rates for all collections
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="regular-discount" className="text-green-800">
                        Regular Discount (%)
                      </Label>
                      <Input
                        id="regular-discount"
                        type="number"
                        placeholder="Enter regular discount percentage"
                        value={discountRates.regular}
                        onChange={(e) => setDiscountRates(prev => ({ ...prev, regular: e.target.value }))}
                        step="0.1"
                        min="0"
                        max="100"
                      />
                      <p className="text-xs text-green-600">Applied to all products as a standard discount</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="special-discount" className="text-green-800">
                        Special Discount (%)
                      </Label>
                      <Input
                        id="special-discount"
                        type="number"
                        placeholder="Enter special discount percentage"
                        value={discountRates.special}
                        onChange={(e) => setDiscountRates(prev => ({ ...prev, special: e.target.value }))}
                        step="0.1"
                        min="0"
                        max="100"
                      />
                      <p className="text-xs text-red-600">Additional promotional discount for special offers</p>
                    </div>
                  </div>
                  
                  <Button 
                    onClick={updateDiscountRates} 
                    className="w-full text-white bg-green-500 hover:bg-green-600"
                    disabled={!discountRates.regular && !discountRates.special}
                  >
                    Update Discount Rates
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Custom Design Requests Tab */}
            <TabsContent value="custom-requests" className="space-y-6">
              <Card className={`bg-white/80 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-500 relative overflow-hidden ${
                theme === 'gold'
                  ? 'border-2 border-amber-200/50'
                  : 'border-2 border-slate-200/50'
              }`}>
                <CardHeader className="relative">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-xl text-white shadow-lg hover:scale-110 transition-transform duration-300 ${
                        theme === 'gold'
                          ? 'bg-gradient-to-r from-amber-500 to-yellow-500'
                          : 'bg-gradient-to-r from-slate-500 to-gray-500'
                      }`}>
                        🎨
                      </div>
                      <div>
                        <CardTitle className={`text-xl ${
                          theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                        }`}>Customer Design Requests ({filteredCustomRequests.length})</CardTitle>
                        <CardDescription className={`${
                          theme === 'gold' ? 'text-amber-700/80' : 'text-slate-700/80'
                        }`}>
                          Manage custom jewelry design requests from customers
                        </CardDescription>
                        {/* Database Status Indicator */}
                        {dbHealthStatus !== 'unknown' && (
                          <div className="mt-2 flex items-center gap-2">
                            {dbHealthStatus === 'healthy' ? (
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                ✅ Database Ready
                              </span>
                            ) : dbHealthStatus === 'needs_migration' ? (
                              <div className="flex items-center gap-2">
                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                  ⚠️ Setup Required
                                </span>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={createCustomRequestsTable}
                                  className="text-xs"
                                >
                                  Quick Setup
                                </Button>
                              </div>
                            ) : (
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                ❌ Permission Error
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Label htmlFor="status-filter" className={`text-sm whitespace-nowrap ${
                        theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                      }`}>
                        Filter by Status:
                      </Label>
                      <select
                        id="status-filter"
                        value={requestStatusFilter}
                        onChange={(e) => setRequestStatusFilter(e.target.value as any)}
                        className={`min-w-[140px] px-3 py-2 border rounded-md bg-white focus:outline-none focus:ring-2 text-sm ${
                          theme === 'gold'
                            ? 'border-amber-300 text-amber-800 focus:ring-amber-500 focus:border-amber-500'
                            : 'border-slate-300 text-slate-800 focus:ring-slate-500 focus:border-slate-500'
                        }`}
                      >
                        <option value="all">📋 All Status</option>
                        <option value="pending">⏰ Pending</option>
                        <option value="in_review">👀 In Review</option>
                        <option value="approved">✅ Approved</option>
                        <option value="in_progress">🔨 In Progress</option>
                        <option value="completed">🎉 Completed</option>
                        <option value="cancelled">❌ Cancelled</option>
                      </select>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {loadingRequests ? (
                    <div className={`text-center py-8 ${
                      theme === 'gold' ? 'text-amber-700/70' : 'text-slate-700/70'
                    }`}>
                      <div className="text-4xl mb-4 animate-spin">⏳</div>
                      <p className="text-lg">Loading custom design requests...</p>
                    </div>
                  ) : requestsError ? (
                    <div className={`text-center py-8 ${
                      theme === 'gold' ? 'text-red-700' : 'text-red-600'
                    }`}>
                      <div className="text-6xl mb-4">⚠️</div>
                      <p className="text-lg mb-4 font-medium">Database Setup Required</p>
                      <div className={`max-w-md mx-auto p-4 rounded-lg border-2 ${
                        theme === 'gold' 
                          ? 'bg-red-50 border-red-200 text-red-800' 
                          : 'bg-red-50 border-red-200 text-red-800'
                      }`}>
                        <p className="text-sm mb-3">{requestsError}</p>
                        <div className="space-y-2">
                          <Button
                            onClick={createCustomRequestsTable}
                            size="sm"
                            className={`w-full ${
                              theme === 'gold'
                                ? 'bg-amber-600 hover:bg-amber-700'
                                : 'bg-slate-600 hover:bg-slate-700'
                            } text-white`}
                          >
                            📋 Show Setup Instructions
                          </Button>
                          <p className="text-xs text-gray-600">
                            This will show you the SQL commands to run in your Supabase dashboard
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : customRequests.length === 0 ? (
                    <div className={`text-center py-8 ${
                      theme === 'gold' ? 'text-amber-700/70' : 'text-slate-700/70'
                    }`}>
                      <div className="text-6xl mb-4">🎨</div>
                      <p className="text-lg mb-2">No custom design requests yet</p>
                      <p className="text-sm">Customer design requests will appear here when submitted</p>
                    </div>
                  ) : filteredCustomRequests.length === 0 ? (
                    <div className={`text-center py-8 ${
                      theme === 'gold' ? 'text-amber-700/70' : 'text-slate-700/70'
                    }`}>
                      <div className="text-6xl mb-4">🔍</div>
                      <p className="text-lg mb-2">No {requestStatusFilter} requests found</p>
                      <p className="text-sm">Try selecting a different status filter</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredCustomRequests.map((request) => (
                        <Card key={request.id} className={`transition-all duration-300 hover:shadow-lg ${
                          theme === 'gold'
                            ? 'bg-gradient-to-r from-amber-50/50 to-yellow-50/50 border-amber-200/60 hover:border-amber-300'
                            : 'bg-gradient-to-r from-slate-50/50 to-gray-50/50 border-slate-200/60 hover:border-slate-300'
                        }`}>
                          <CardHeader className="pb-3">
                            <div className="flex items-start justify-between">
                              <div>
                                <CardTitle className={`text-lg flex items-center gap-2 ${
                                  theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                                }`}>
                                  <span className="text-2xl">
                                    {request.design_type === 'ring' ? '💍' :
                                     request.design_type === 'necklace' ? '📿' :
                                     request.design_type === 'earrings' ? '👂' :
                                     request.design_type === 'bracelet' ? '💫' :
                                     request.design_type === 'pendant' ? '✨' : '🎨'}
                                  </span>
                                  {request.design_type.charAt(0).toUpperCase() + request.design_type.slice(1)} Design Request
                                </CardTitle>
                                <div className="flex items-center gap-4 mt-2 text-sm">
                                  <div className="flex items-center gap-2">
                                    <Avatar className="h-8 w-8">
                                      <AvatarImage 
                                        src={request.profiles?.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(request.profiles?.display_name || request.profiles?.email || 'User')}&backgroundColor=f59e0b`}
                                        alt={request.profiles?.display_name || 'User Avatar'} 
                                      />
                                      <AvatarFallback className={`text-xs ${
                                        theme === 'gold' 
                                          ? 'bg-amber-100 text-amber-800' 
                                          : 'bg-slate-100 text-slate-800'
                                      }`}>
                                        {(request.profiles?.display_name || request.profiles?.email || 'U').charAt(0).toUpperCase()}
                                      </AvatarFallback>
                                    </Avatar>
                                    <span className={`${
                                      theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
                                    }`}>
                                      {request.profiles?.display_name || request.profiles?.email || 'Unknown User'}
                                    </span>
                                  </div>
                                  <span className={`${
                                    theme === 'gold' ? 'text-amber-600' : 'text-slate-600'
                                  }`}>
                                    📅 {new Date(request.created_at).toLocaleDateString()}
                                  </span>
                                </div>
                              </div>
                              <div className="flex flex-col items-end gap-2">
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                  request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                  request.status === 'in_review' ? 'bg-blue-100 text-blue-800' :
                                  request.status === 'approved' ? 'bg-green-100 text-green-800' :
                                  request.status === 'in_progress' ? 'bg-purple-100 text-purple-800' :
                                  request.status === 'completed' ? 'bg-emerald-100 text-emerald-800' :
                                  'bg-red-100 text-red-800'
                                }`}>
                                  {request.status.replace('_', ' ').toUpperCase()}
                                </span>
                                {request.estimated_price && (
                                  <span className={`text-sm font-semibold ${
                                    theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
                                  }`}>
                                    Est: ₹{request.estimated_price.toLocaleString()}
                                  </span>
                                )}
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <Label className={`text-sm font-semibold ${
                                  theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
                                }`}>Description:</Label>
                                <p className={`text-sm mt-1 ${
                                  theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                                }`}>{request.description}</p>
                              </div>
                              <div className="space-y-2">
                                {request.material_preference && (
                                  <div>
                                    <span className={`text-sm font-semibold ${
                                      theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
                                    }`}>Material: </span>
                                    <span className={`text-sm ${
                                      theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                                    }`}>{request.material_preference}</span>
                                  </div>
                                )}
                                {request.budget_range && (
                                  <div>
                                    <span className={`text-sm font-semibold ${
                                      theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
                                    }`}>Budget: </span>
                                    <span className={`text-sm ${
                                      theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                                    }`}>{request.budget_range}</span>
                                  </div>
                                )}
                                {request.contact_phone && (
                                  <div>
                                    <span className={`text-sm font-semibold ${
                                      theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
                                    }`}>Phone: </span>
                                    <span className={`text-sm ${
                                      theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                                    }`}>{request.contact_phone}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                            
                            {/* Enhanced Special Requirements Section */}
                            {request.special_requirements && (
                              <div className={`p-4 rounded-lg border-l-4 ${
                                theme === 'gold' 
                                  ? 'bg-amber-50 border-l-amber-400' 
                                  : 'bg-blue-50 border-l-blue-400'
                              }`}>
                                <Label className={`text-base font-semibold flex items-center gap-2 ${
                                  theme === 'gold' ? 'text-amber-800' : 'text-blue-800'
                                }`}>
                                  📋 Special Requirements
                                </Label>
                                <p className={`text-sm mt-2 font-medium leading-relaxed ${
                                  theme === 'gold' ? 'text-amber-900' : 'text-blue-900'
                                }`}>{request.special_requirements}</p>
                              </div>
                            )}

                            {/* Enhanced Description Section for Reference Photos */}
                            {request.description && (
                              <div className={`p-4 rounded-lg border-l-4 ${
                                theme === 'gold' 
                                  ? 'bg-emerald-50 border-l-emerald-400' 
                                  : 'bg-green-50 border-l-green-400'
                              }`}>
                                <Label className={`text-base font-semibold flex items-center gap-2 ${
                                  theme === 'gold' ? 'text-emerald-800' : 'text-green-800'
                                }`}>
                                  💎 Design Description & Reference Materials
                                </Label>
                                <div className={`text-sm mt-2 font-medium leading-relaxed whitespace-pre-line ${
                                  theme === 'gold' ? 'text-emerald-900' : 'text-green-900'
                                }`}>
                                  {request.description.split('\n\n').map((paragraph, index) => (
                                    <div key={index} className={index > 0 ? 'mt-3' : ''}>
                                      {paragraph.includes('📸 Reference Photos') ? (
                                        <div className={`p-2 rounded ${
                                          theme === 'gold' ? 'bg-amber-100' : 'bg-yellow-100'
                                        }`}>
                                          <span className="font-bold text-orange-700">
                                            {paragraph}
                                          </span>
                                        </div>
                                      ) : (
                                        paragraph
                                      )}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {request.admin_notes && (
                              <div className={`p-3 rounded-lg ${
                                theme === 'gold' ? 'bg-amber-100/50' : 'bg-slate-100/50'
                              }`}>
                                <Label className={`text-sm font-semibold ${
                                  theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
                                }`}>Admin Notes:</Label>
                                <p className={`text-sm mt-1 ${
                                  theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                                }`}>{request.admin_notes}</p>
                              </div>
                            )}

                            <div className="flex flex-wrap gap-2 pt-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateRequestStatus(request.id, 'in_review')}
                                className={`${
                                  theme === 'gold'
                                    ? 'border-blue-400 text-blue-700 hover:bg-blue-50'
                                    : 'border-blue-400 text-blue-700 hover:bg-blue-50'
                                }`}
                                disabled={request.status === 'in_review'}
                              >
                                👀 Review
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateRequestStatus(request.id, 'approved')}
                                className={`${
                                  theme === 'gold'
                                    ? 'border-green-400 text-green-700 hover:bg-green-50'
                                    : 'border-green-400 text-green-700 hover:bg-green-50'
                                }`}
                                disabled={request.status === 'approved' || request.status === 'completed'}
                              >
                                ✅ Approve
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateRequestStatus(request.id, 'completed')}
                                className={`${
                                  theme === 'gold'
                                    ? 'border-emerald-400 text-emerald-700 hover:bg-emerald-50'
                                    : 'border-emerald-400 text-emerald-700 hover:bg-emerald-50'
                                }`}
                                disabled={request.status === 'completed'}
                              >
                                🎉 Complete
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Pricing Settings Tab */}
            <TabsContent value="pricing" className="space-y-6">
              <Card className={`bg-white/80 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-500 relative overflow-hidden ${
                theme === 'gold'
                  ? 'border-2 border-amber-200/50'
                  : 'border-2 border-slate-200/50'
              }`}>
                <CardHeader className="relative">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-xl text-white shadow-lg hover:scale-110 transition-transform duration-300 ${
                      theme === 'gold'
                        ? 'bg-gradient-to-r from-amber-500 to-yellow-500'
                        : 'bg-gradient-to-r from-slate-500 to-gray-500'
                    }`}>
                      💰
                    </div>
                    <div>
                      <CardTitle className={`text-xl ${
                        theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                      }`}>Pricing Settings Management</CardTitle>
                      <CardDescription className={`${
                        theme === 'gold' ? 'text-amber-700/80' : 'text-slate-700/80'
                      }`}>
                        Configure wastage costs, discounts, and other pricing parameters
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {loadingPricing ? (
                    <div className={`text-center py-8 ${
                      theme === 'gold' ? 'text-amber-700/70' : 'text-slate-700/70'
                    }`}>
                      <div className="text-4xl mb-4 animate-spin">⏳</div>
                      <p className="text-lg">Loading pricing settings...</p>
                    </div>
                  ) : pricingSettings.length === 0 ? (
                    <div className={`text-center py-8 ${
                      theme === 'gold' ? 'text-amber-700/70' : 'text-slate-700/70'
                    }`}>
                      <div className="text-6xl mb-4">💰</div>
                      <p className="text-lg mb-2">No pricing settings found</p>
                      <p className="text-sm">Run the pricing settings migration to create default settings</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {/* Wastage Costs Section */}
                      <div>
                        <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${
                          theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                        }`}>
                          ⚖️ Wastage Costs
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {pricingSettings
                            .filter(setting => setting.setting_name.includes('wastage'))
                            .map((setting) => (
                              <Card key={setting.id} className={`p-4 ${
                                theme === 'gold'
                                  ? 'bg-orange-50/50 border-orange-200'
                                  : 'bg-blue-50/50 border-blue-200'
                              }`}>
                                <div className="flex items-center justify-between mb-3">
                                  <div>
                                    <h4 className={`font-medium ${
                                      theme === 'gold' ? 'text-orange-800' : 'text-blue-800'
                                    }`}>
                                      {setting.setting_name.replace('wastage_cost_', '').toUpperCase()} Wastage
                                    </h4>
                                    <p className={`text-sm ${
                                      theme === 'gold' ? 'text-orange-600' : 'text-blue-600'
                                    }`}>
                                      {setting.description}
                                    </p>
                                  </div>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => setEditingPricing(setting)}
                                    className="ml-2"
                                  >
                                    <Edit className="h-3 w-3" />
                                  </Button>
                                </div>
                                {editingPricing?.id === setting.id ? (
                                  <div className="space-y-2">
                                    <Input
                                      type="number"
                                      step="0.1"
                                      min="0"
                                      defaultValue={setting.setting_value}
                                      placeholder="Enter percentage"
                                      onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                          const newValue = parseFloat((e.target as HTMLInputElement).value);
                                          if (!isNaN(newValue)) {
                                            updatePricingSetting(setting.id, newValue);
                                          }
                                        }
                                      }}
                                    />
                                    <div className="flex gap-2">
                                      <Button
                                        size="sm"
                                        onClick={(e) => {
                                          const input = (e.target as HTMLElement).parentElement?.parentElement?.querySelector('input') as HTMLInputElement;
                                          if (input) {
                                            const newValue = parseFloat(input.value);
                                            if (!isNaN(newValue)) {
                                              updatePricingSetting(setting.id, newValue);
                                            }
                                          }
                                        }}
                                      >
                                        Save
                                      </Button>
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => setEditingPricing(null)}
                                      >
                                        Cancel
                                      </Button>
                                    </div>
                                  </div>
                                ) : (
                                  <div className={`text-2xl font-bold ${
                                    theme === 'gold' ? 'text-orange-900' : 'text-blue-900'
                                  }`}>
                                    {setting.setting_value}%
                                  </div>
                                )}
                              </Card>
                            ))}
                        </div>
                      </div>

                      {/* Discounts Section */}
                      <div>
                        <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${
                          theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                        }`}>
                          🎁 Discount Settings
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {pricingSettings
                            .filter(setting => setting.setting_name.includes('discount') && !setting.setting_name.includes('threshold'))
                            .map((setting) => (
                              <Card key={setting.id} className={`p-4 ${
                                theme === 'gold'
                                  ? 'bg-green-50/50 border-green-200'
                                  : 'bg-emerald-50/50 border-emerald-200'
                              }`}>
                                <div className="flex items-center justify-between mb-3">
                                  <div>
                                    <h4 className={`font-medium ${
                                      theme === 'gold' ? 'text-green-800' : 'text-emerald-800'
                                    }`}>
                                      {setting.setting_name.replace('_', ' ').split(' ').map(word => 
                                        word.charAt(0).toUpperCase() + word.slice(1)
                                      ).join(' ')}
                                    </h4>
                                    <p className={`text-sm ${
                                      theme === 'gold' ? 'text-green-600' : 'text-emerald-600'
                                    }`}>
                                      {setting.description}
                                    </p>
                                  </div>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => setEditingPricing(setting)}
                                    className="ml-2"
                                  >
                                    <Edit className="h-3 w-3" />
                                  </Button>
                                </div>
                                {editingPricing?.id === setting.id ? (
                                  <div className="space-y-2">
                                    <Input
                                      type="number"
                                      step="0.1"
                                      min="0"
                                      defaultValue={setting.setting_value}
                                      placeholder="Enter percentage"
                                      onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                          const newValue = parseFloat((e.target as HTMLInputElement).value);
                                          if (!isNaN(newValue)) {
                                            updatePricingSetting(setting.id, newValue);
                                          }
                                        }
                                      }}
                                    />
                                    <div className="flex gap-2">
                                      <Button
                                        size="sm"
                                        onClick={(e) => {
                                          const input = (e.target as HTMLElement).parentElement?.parentElement?.querySelector('input') as HTMLInputElement;
                                          if (input) {
                                            const newValue = parseFloat(input.value);
                                            if (!isNaN(newValue)) {
                                              updatePricingSetting(setting.id, newValue);
                                            }
                                          }
                                        }}
                                      >
                                        Save
                                      </Button>
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => setEditingPricing(null)}
                                      >
                                        Cancel
                                      </Button>
                                    </div>
                                  </div>
                                ) : (
                                  <div className={`text-2xl font-bold ${
                                    theme === 'gold' ? 'text-green-900' : 'text-emerald-900'
                                  }`}>
                                    {setting.setting_value}%
                                  </div>
                                )}
                              </Card>
                            ))}
                        </div>
                      </div>

                      {/* Bulk Discount Threshold */}
                      <div>
                        <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${
                          theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                        }`}>
                          📦 Bulk Order Settings
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {pricingSettings
                            .filter(setting => setting.setting_name.includes('bulk'))
                            .map((setting) => (
                              <Card key={setting.id} className={`p-4 ${
                                theme === 'gold'
                                  ? 'bg-purple-50/50 border-purple-200'
                                  : 'bg-violet-50/50 border-violet-200'
                              }`}>
                                <div className="flex items-center justify-between mb-3">
                                  <div>
                                    <h4 className={`font-medium ${
                                      theme === 'gold' ? 'text-purple-800' : 'text-violet-800'
                                    }`}>
                                      {setting.setting_name.replace('bulk_', '').replace('_', ' ').split(' ').map(word => 
                                        word.charAt(0).toUpperCase() + word.slice(1)
                                      ).join(' ')}
                                    </h4>
                                    <p className={`text-sm ${
                                      theme === 'gold' ? 'text-purple-600' : 'text-violet-600'
                                    }`}>
                                      {setting.description}
                                    </p>
                                  </div>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => setEditingPricing(setting)}
                                    className="ml-2"
                                  >
                                    <Edit className="h-3 w-3" />
                                  </Button>
                                </div>
                                {editingPricing?.id === setting.id ? (
                                  <div className="space-y-2">
                                    <Input
                                      type="number"
                                      step={setting.setting_name.includes('threshold') ? "1000" : "0.1"}
                                      min="0"
                                      defaultValue={setting.setting_value}
                                      placeholder={setting.setting_name.includes('threshold') ? "Enter amount" : "Enter percentage"}
                                      onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                          const newValue = parseFloat((e.target as HTMLInputElement).value);
                                          if (!isNaN(newValue)) {
                                            updatePricingSetting(setting.id, newValue);
                                          }
                                        }
                                      }}
                                    />
                                    <div className="flex gap-2">
                                      <Button
                                        size="sm"
                                        onClick={(e) => {
                                          const input = (e.target as HTMLElement).parentElement?.parentElement?.querySelector('input') as HTMLInputElement;
                                          if (input) {
                                            const newValue = parseFloat(input.value);
                                            if (!isNaN(newValue)) {
                                              updatePricingSetting(setting.id, newValue);
                                            }
                                          }
                                        }}
                                      >
                                        Save
                                      </Button>
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => setEditingPricing(null)}
                                      >
                                        Cancel
                                      </Button>
                                    </div>
                                  </div>
                                ) : (
                                  <div className={`text-2xl font-bold ${
                                    theme === 'gold' ? 'text-purple-900' : 'text-violet-900'
                                  }`}>
                                    {setting.setting_name.includes('threshold') 
                                      ? `₹${setting.setting_value.toLocaleString('en-IN')}`
                                      : `${setting.setting_value}%`
                                    }
                                  </div>
                                )}
                              </Card>
                            ))}
                        </div>
                      </div>

                      {/* Info Section */}
                      <div className={`p-4 rounded-lg ${
                        theme === 'gold' 
                          ? 'bg-amber-100/50 border border-amber-200' 
                          : 'bg-slate-100/50 border border-slate-200'
                      }`}>
                        <h4 className={`font-medium mb-2 flex items-center gap-2 ${
                          theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                        }`}>
                          ℹ️ Information
                        </h4>
                        <ul className={`text-sm space-y-1 ${
                          theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
                        }`}>
                          <li>• Changes to pricing settings will be reflected immediately on the home page</li>
                          <li>• Wastage costs are added to the base metal price during calculations</li>
                          <li>• Discounts are applied to the final calculated price</li>
                          <li>• Bulk discount applies when order value exceeds the threshold amount</li>
                          <li>• All changes are logged with timestamps for audit purposes</li>
                        </ul>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
      </div>
      <Footer />
    </div>
  );
};

export default Admin;
```

### src/pages/AdminManagement.tsx

```ts
import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { UserPlus, Shield, Users, Trash2 } from 'lucide-react';

interface User {
  id: string;
  email: string;
  display_name: string;
  roles: { role: string }[];
}

const AdminManagement = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<User[]>([]);
  const [newAdminEmail, setNewAdminEmail] = useState('');

  useEffect(() => {
    if (user) {
      checkAdminStatus();
    }
  }, [user]);

  useEffect(() => {
    if (isAdmin) {
      fetchUsers();
    }
  }, [isAdmin]);

  const checkAdminStatus = async () => {
    if (!user) return;
    
    const { data } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id)
      .eq('role', 'admin')
      .single();
    
    setIsAdmin(!!data);
    setLoading(false);
  };

  const fetchUsers = async () => {
    try {
      // First get all profiles with error handling
      const { data: profiles, error: profilesError } = await supabase
        .from('profiles')
        .select('user_id, email, display_name');

      if (profilesError) {
        console.error('Error fetching profiles:', profilesError);
        return;
      }
      
      if (!profiles) return;

      // Then get all user roles with error handling
      const { data: userRoles, error: rolesError } = await supabase
        .from('user_roles')
        .select('user_id, role');

      if (rolesError) {
        console.error('Error fetching user roles:', rolesError);
        return;
      }

      // Combine the data
      const formattedUsers = profiles.map(profile => {
        const roles = userRoles?.filter(role => role.user_id === profile.user_id) || [];
        return {
          id: profile.user_id,
          email: profile.email || '',
          display_name: profile.display_name || '',
          roles: roles.map(r => ({ role: r.role }))
        };
      });
      
      setUsers(formattedUsers);
    } catch (error) {
      console.error('Error in fetchUsers:', error);
    }
  };

  const promoteToAdmin = async (userId: string) => {
    try {
      // Use INSERT ... ON CONFLICT to handle duplicates gracefully
      const { error } = await supabase
        .from('user_roles')
        .insert({
          user_id: userId,
          role: 'admin'
        });

      // Check if it's a duplicate key error (user already has admin role)
      if (error && error.code === '23505') {
        toast({
          title: "Info",
          description: "User is already an admin",
          variant: "default",
        });
        return;
      }

      if (error) throw error;

      toast({
        title: "Success",
        description: "User promoted to admin successfully",
      });

      fetchUsers();
    } catch (error) {
      console.error('Error promoting user:', error);
      toast({
        title: "Error",
        description: "Failed to promote user to admin",
        variant: "destructive",
      });
    }
  };

  const removeAdminRole = async (userId: string) => {
    try {
      const { error } = await supabase
        .from('user_roles')
        .delete()
        .eq('user_id', userId)
        .eq('role', 'admin');

      if (error) throw error;

      toast({
        title: "Success",
        description: "Admin role removed successfully",
      });

      fetchUsers();
    } catch (error) {
      console.error('Error removing admin role:', error);
      toast({
        title: "Error",
        description: "Failed to remove admin role",
        variant: "destructive",
      });
    }
  };

  const addAdminByEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminEmail.trim()) return;

    try {
      // Find user by email with better error handling
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('user_id')
        .eq('email', newAdminEmail.trim())
        .maybeSingle();

      if (profileError) {
        console.error('Error finding user profile:', profileError);
        toast({
          title: "Error",
          description: "Failed to search for user profile",
          variant: "destructive",
        });
        return;
      }

      if (!profile) {
        toast({
          title: "Error",
          description: "User with this email not found",
          variant: "destructive",
        });
        return;
      }

      await promoteToAdmin(profile.user_id);
      setNewAdminEmail('');
    } catch (error) {
      console.error('Error finding user:', error);
      toast({
        title: "Error",
        description: "Failed to find user or add admin role",
        variant: "destructive",
      });
    }
  };

  const isUserAdmin = (userRoles: { role: string }[]) => {
    return userRoles.some(r => r.role === 'admin');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gold-bg flex items-center justify-center">
        <div className="text-gold-text">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gold-bg flex items-center justify-center">
        <Card>
          <CardContent className="p-6 text-center">
            <p className="text-gold-text">Please sign in to access admin management</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gold-bg">
        <Navigation />
        <div className="container mx-auto px-4 pt-24 pb-8 flex items-center justify-center">
          <Card>
            <CardContent className="p-6 text-center">
              <h2 className="text-2xl font-bold text-gold-text mb-4">Access Denied</h2>
              <p className="text-gold-text/70">You don't have permission to access admin management.</p>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gold-bg">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="font-playfair text-gold-text flex items-center gap-2">
                <Shield className="h-6 w-6" />
                Admin Management
              </CardTitle>
              <CardDescription>Manage admin users and permissions</CardDescription>
            </CardHeader>
          </Card>

          {/* Add Admin by Email */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-gold-text flex items-center gap-2">
                <UserPlus className="h-5 w-5" />
                Promote User to Admin
              </CardTitle>
              <CardDescription>
                Add admin role to an existing user by their email address
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={addAdminByEmail} className="flex gap-4">
                <div className="flex-1">
                  <Label htmlFor="admin-email" className="text-gold-text">
                    User Email
                  </Label>
                  <Input
                    id="admin-email"
                    type="email"
                    placeholder="Enter user email to make admin"
                    value={newAdminEmail}
                    onChange={(e) => setNewAdminEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="flex items-end">
                  <Button type="submit" className="bg-gold hover:bg-gold/90">
                    <UserPlus className="h-4 w-4 mr-2" />
                    Make Admin
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Users List */}
          <Card>
            <CardHeader>
              <CardTitle className="text-gold-text flex items-center gap-2">
                <Users className="h-5 w-5" />
                All Users ({users.length})
              </CardTitle>
              <CardDescription>
                Manage user roles and permissions
              </CardDescription>
            </CardHeader>
            <CardContent>
              {users.length === 0 ? (
                <div className="text-center py-8 text-gold-text/70">
                  <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No users found.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {users.map((userData) => (
                    <Card key={userData.id} className="border-gold/20">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3">
                              <div>
                                <h3 className="font-semibold text-gold-text">
                                  {userData.display_name || 'No Name'}
                                </h3>
                                <p className="text-sm text-gold-text/70">{userData.email}</p>
                              </div>
                              <div className="flex gap-1">
                                {isUserAdmin(userData.roles) ? (
                                  <Badge variant="default" className="bg-gold text-white">
                                    <Shield className="h-3 w-3 mr-1" />
                                    Admin
                                  </Badge>
                                ) : (
                                  <Badge variant="secondary" className="bg-gold/10 text-gold-text">
                                    User
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex gap-2">
                            {isUserAdmin(userData.roles) ? (
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => removeAdminRole(userData.id)}
                                disabled={userData.id === user?.id} // Prevent self-demotion
                              >
                                <Trash2 className="h-3 w-3 mr-1" />
                                Remove Admin
                              </Button>
                            ) : (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => promoteToAdmin(userData.id)}
                                className="border-gold text-gold-text hover:bg-gold/10"
                              >
                                <Shield className="h-3 w-3 mr-1" />
                                Make Admin
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AdminManagement;
```

### src/pages/AdminNew.tsx

```ts
import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { TrendingUp, TrendingDown, Plus, Edit, Trash2, Package } from 'lucide-react';

interface MetalRate {
  id: string;
  metal_type: string;
  rate_per_gram: number;
  updated_at: string;
}

interface Product {
  id: string;
  name: string;
  description: string;
  category: 'rings' | 'necklaces' | 'earrings';
  metal_type: 'gold' | 'silver';
  price_per_gram: number;
  weight_grams: number;
  image_url?: string;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

const Admin = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [metalRates, setMetalRates] = useState<MetalRate[]>([]);
  const [newRates, setNewRates] = useState({ gold: '', silver: '' });
  
  // Product management state
  const [products, setProducts] = useState<Product[]>([]);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [uploading, setUploading] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'rings' | 'necklaces' | 'earrings'>('all');
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    category: 'rings' as 'rings' | 'necklaces' | 'earrings',
    metal_type: 'gold' as 'gold' | 'silver',
    weight_grams: '',
    image_url: '',
    is_featured: false
  });

  useEffect(() => {
    if (user) {
      checkAdminStatus();
      fetchMetalRates();
      fetchProducts();
    }
  }, [user]);

  const checkAdminStatus = async () => {
    if (!user) return;
    
    try {
      const { data, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .eq('role', 'admin')
        .single();
      
      const isUserAdmin = !!data;
      setIsAdmin(isUserAdmin);
      setLoading(false);
    } catch (error) {
      console.error('Error checking admin status:', error);
      setLoading(false);
    }
  };

  const fetchMetalRates = async () => {
    const { data } = await supabase
      .from('metal_rates')
      .select('*')
      .order('metal_type');
    
    if (data) {
      setMetalRates(data);
      const goldRate = data.find(rate => rate.metal_type === 'gold');
      const silverRate = data.find(rate => rate.metal_type === 'silver');
      
      setNewRates({
        gold: goldRate?.rate_per_gram.toString() || '',
        silver: silverRate?.rate_per_gram.toString() || '',
      });
    }
  };

  const fetchProducts = async () => {
    const { data } = await supabase
      .from('products')
      .select('*')
      .in('category', ['rings', 'necklaces', 'earrings'])
      .order('created_at', { ascending: false });
    
    if (data) {
      const typedProducts = data.map(product => ({
        ...product,
        category: product.category as 'rings' | 'necklaces' | 'earrings',
        metal_type: product.metal_type as 'gold' | 'silver'
      }));
      
      setProducts(typedProducts);
    }
  };

  const resetProductForm = () => {
    setProductForm({
      name: '',
      description: '',
      category: 'rings',
      metal_type: 'gold',
      weight_grams: '',
      image_url: '',
      is_featured: false
    });
    setEditingProduct(null);
  };

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user || !isAdmin) {
      toast({
        title: "Access Denied",
        description: "You must be logged in as an admin to add products",
        variant: "destructive",
      });
      return;
    }

    // Validate required fields
    if (!productForm.name.trim() || !productForm.description.trim() || !productForm.weight_grams || parseFloat(productForm.weight_grams) <= 0) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    // Get current metal rate
    const currentRate = metalRates.find(rate => rate.metal_type === productForm.metal_type);
    if (!currentRate) {
      toast({
        title: "Error",
        description: `Current ${productForm.metal_type} rate not found. Please update metal rates first.`,
        variant: "destructive",
      });
      return;
    }

    try {
      const productData = {
        name: productForm.name.trim(),
        description: productForm.description.trim(),
        category: productForm.category,
        metal_type: productForm.metal_type,
        price_per_gram: currentRate.rate_per_gram,
        weight_grams: parseFloat(productForm.weight_grams),
        image_url: productForm.image_url.trim() || null,
        is_featured: productForm.is_featured
      };

      if (editingProduct) {
        const { error } = await supabase
          .from('products')
          .update(productData)
          .eq('id', editingProduct.id);
        
        if (error) throw error;
        
        toast({
          title: "✅ Success!",
          description: `Product "${productData.name}" updated successfully`,
          duration: 5000,
        });
      } else {
        const { error } = await supabase
          .from('products')
          .insert([productData]);
        
        if (error) throw error;
        
        toast({
          title: "🎉 Product Added Successfully!",
          description: `"${productData.name}" has been added to your ${productData.category} collection`,
          duration: 5000,
        });
      }
      
      resetProductForm();
      await fetchProducts();
      
    } catch (error: any) {
      console.error('Error saving product:', error);
      
      toast({
        title: "Error",
        description: error.message || "Failed to save product",
        variant: "destructive",
      });
    }
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      description: product.description,
      category: product.category,
      metal_type: product.metal_type,
      weight_grams: product.weight_grams.toString(),
      image_url: product.image_url || '',
      is_featured: product.is_featured
    });
    
    toast({
      title: "✏️ Edit Mode Activated!",
      description: `Now editing "${product.name}". Update the form above and click "Update Product".`,
      duration: 4000,
    });
    
    setTimeout(() => {
      const productForm = document.querySelector('form');
      if (productForm) {
        productForm.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start',
          inline: 'nearest'
        });
      }
    }, 100);
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!user || !isAdmin) return;
    
    if (!confirm('Are you sure you want to delete this product?')) return;
    
    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', productId);
      
      if (error) throw error;
      
      toast({
        title: "✅ Success!",
        description: "Product deleted successfully",
        duration: 3000,
      });
      
      await fetchProducts();
    } catch (error: any) {
      console.error('Error deleting product:', error);
      toast({
        title: "❌ Error",
        description: "Failed to delete product",
        variant: "destructive",
      });
    }
  };

  const updateRates = async () => {
    if (!user || !isAdmin) return;
    
    try {
      if (newRates.gold) {
        await supabase
          .from('metal_rates')
          .update({ 
            rate_per_gram: parseFloat(newRates.gold),
            updated_by: user.id 
          })
          .eq('metal_type', 'gold');
      }
      
      if (newRates.silver) {
        await supabase
          .from('metal_rates')
          .update({ 
            rate_per_gram: parseFloat(newRates.silver),
            updated_by: user.id 
          })
          .eq('metal_type', 'silver');
      }
      
      toast({
        title: "Success",
        description: "Metal rates updated successfully",
      });
      
      fetchMetalRates();
      fetchProducts();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update rates",
        variant: "destructive",
      });
    }
  };

  // Filter products based on category
  const filteredProducts = categoryFilter === 'all' 
    ? products 
    : products.filter(product => product.category === categoryFilter);

  if (loading) {
    return (
      <div className="min-h-screen bg-gold-bg flex items-center justify-center">
        <div className="text-gold-text">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gold-bg">
        <Navigation />
        <div className="container mx-auto px-4 py-8 flex items-center justify-center">
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-gold-text">Please sign in to access admin panel</p>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gold-bg">
        <Navigation />
        <div className="container mx-auto px-4 py-8 flex items-center justify-center">
          <Card>
            <CardContent className="p-6 text-center">
              <h2 className="text-2xl font-bold text-gold-text mb-4">Access Denied</h2>
              <p className="text-gold-text/70">You don't have permission to access the admin panel.</p>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gold-bg">
      <Navigation />
      <div className="container mx-auto px-4 pt-24 pb-8">
        <div className="max-w-6xl mx-auto">
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="font-playfair text-gold-text">Admin Dashboard</CardTitle>
              <CardDescription>Manage products and metal rates</CardDescription>
            </CardHeader>
          </Card>

          <Tabs defaultValue="products" className="w-full relative">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="products" className="flex items-center gap-2">
                <Package className="h-4 w-4" />
                Product Management
              </TabsTrigger>
              <TabsTrigger value="rates" className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Metal Rates
              </TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="space-y-6">
              {/* Product Form */}
              <Card className={editingProduct ? "border-blue-300 shadow-lg" : ""}>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-gold-text">
                      {editingProduct ? (
                        <>
                          ✏️ Edit Product: "{editingProduct.name}"
                        </>
                      ) : (
                        'Add New Product'
                      )}
                    </CardTitle>
                    {editingProduct && (
                      <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-medium">
                        Edit Mode
                      </span>
                    )}
                  </div>
                  <CardDescription>
                    {editingProduct 
                      ? `Updating details for "${editingProduct.name}" - Make your changes below and click "Update Product"`
                      : 'Create a new product for your jewelry store'
                    }
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleProductSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="product-name" className="text-gold-text">
                          Product Name
                        </Label>
                        <Input
                          id="product-name"
                          placeholder="Enter product name"
                          value={productForm.name}
                          onChange={(e) => setProductForm(prev => ({ ...prev, name: e.target.value }))}
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="product-category" className="text-gold-text">
                          Category
                        </Label>
                        <select
                          id="product-category"
                          value={productForm.category}
                          onChange={(e) => setProductForm(prev => ({ ...prev, category: e.target.value as 'rings' | 'necklaces' | 'earrings' }))}
                          className="w-full px-3 py-2 border border-gold/20 rounded-md bg-white text-gold-text focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
                          required
                        >
                          <option value="rings">Rings</option>
                          <option value="necklaces">Necklaces</option>
                          <option value="earrings">Earrings</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="product-description" className="text-gold-text">
                        Description
                      </Label>
                      <Textarea
                        id="product-description"
                        placeholder="Enter product description"
                        value={productForm.description}
                        onChange={(e) => setProductForm(prev => ({ ...prev, description: e.target.value }))}
                        required
                        rows={3}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="metal-type" className="text-gold-text">
                          Metal Type
                        </Label>
                        <select
                          id="metal-type"
                          value={productForm.metal_type}
                          onChange={(e) => setProductForm(prev => ({ ...prev, metal_type: e.target.value as 'gold' | 'silver' }))}
                          className="w-full px-3 py-2 border border-gold/20 rounded-md bg-white text-gold-text focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
                          required
                        >
                          <option value="gold">Gold</option>
                          <option value="silver">Silver</option>
                        </select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="weight" className="text-gold-text">
                          Weight (grams)
                        </Label>
                        <Input
                          id="weight"
                          type="number"
                          placeholder="Enter weight"
                          value={productForm.weight_grams}
                          onChange={(e) => setProductForm(prev => ({ ...prev, weight_grams: e.target.value }))}
                          step="0.01"
                          min="0"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="image-url" className="text-gold-text">
                        Image URL (optional)
                      </Label>
                      <Input
                        id="image-url"
                        placeholder="Enter image URL"
                        value={productForm.image_url}
                        onChange={(e) => setProductForm(prev => ({ ...prev, image_url: e.target.value }))}
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="is-featured"
                        checked={productForm.is_featured}
                        onChange={(e) => setProductForm(prev => ({ ...prev, is_featured: e.target.checked }))}
                        className="rounded border-gold focus:ring-gold"
                      />
                      <Label htmlFor="is-featured" className="text-gold-text">
                        Featured Product
                      </Label>
                    </div>

                    <div className="flex gap-2">
                      <Button type="submit" className="bg-gold hover:bg-gold/90">
                        <Plus className="h-4 w-4 mr-2" />
                        {editingProduct ? 'Update Product' : 'Add Product'}
                      </Button>
                      {editingProduct && (
                        <Button 
                          type="button" 
                          variant="outline" 
                          onClick={resetProductForm}
                        >
                          Cancel Edit
                        </Button>
                      )}
                    </div>
                  </form>
                </CardContent>
              </Card>

              {/* Products List */}
              <Card>
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <CardTitle className="text-gold-text">Products ({filteredProducts.length})</CardTitle>
                      <CardDescription>
                        Manage all products in your jewelry store
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Label htmlFor="category-filter" className="text-gold-text text-sm whitespace-nowrap">
                        Filter by Category:
                      </Label>
                      <select
                        id="category-filter"
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value as 'all' | 'rings' | 'necklaces' | 'earrings')}
                        className="min-w-[140px] px-3 py-2 border border-gold/20 rounded-md bg-white text-gold-text focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold text-sm"
                      >
                        <option value="all">📋 All Categories</option>
                        <option value="rings">💍 Rings</option>
                        <option value="necklaces">💿 Necklaces</option>
                        <option value="earrings">👂 Earrings</option>
                      </select>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {products.length === 0 ? (
                    <div className="text-center py-8 text-gold-text/70">
                      <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No products found. Add your first product above.</p>
                    </div>
                  ) : filteredProducts.length === 0 ? (
                    <div className="text-center py-8 text-gold-text/70">
                      <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No {categoryFilter} products found.</p>
                      <p className="text-sm mt-2">Try selecting a different category or add new products.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Category info */}
                      <div className="flex items-center justify-between p-3 bg-gold-accent/10 rounded-lg">
                        <span className="text-gold-text font-medium">
                          {categoryFilter === 'all' 
                            ? `Showing all ${filteredProducts.length} products`
                            : `Showing ${filteredProducts.length} ${categoryFilter} ${filteredProducts.length === 1 ? 'product' : 'products'}`
                          }
                        </span>
                        <span className="text-gold-text/70 text-sm">
                          {categoryFilter === 'all' ? '📋 All Categories' : 
                           categoryFilter === 'rings' ? '💍 Rings' :
                           categoryFilter === 'necklaces' ? '💿 Necklaces' : '👂 Earrings'}
                        </span>
                      </div>
                      
                      {/* Products grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {filteredProducts.map((product) => {
                          const totalPrice = product.price_per_gram * product.weight_grams;
                          return (
                            <Card key={product.id} className="border-gold/20">
                              <CardContent className="p-4">
                                {product.image_url && (
                                  <img 
                                    src={product.image_url} 
                                    alt={product.name}
                                    className="w-full h-32 object-cover rounded-lg mb-3"
                                    onError={(e) => {
                                      e.currentTarget.style.display = 'none';
                                    }}
                                  />
                                )}
                                <div className="space-y-2">
                                  <div className="flex items-start justify-between">
                                    <h3 className="font-semibold text-gold-text">{product.name}</h3>
                                    {product.is_featured && (
                                      <span className="bg-gold text-gold-bg text-xs px-2 py-1 rounded">
                                        Featured
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-sm text-gold-text/70 line-clamp-2">
                                    {product.description}
                                  </p>
                                  <div className="space-y-1 text-sm">
                                    <div className="flex justify-between">
                                      <span className="text-gold-text/70">Category:</span>
                                      <span className="text-gold-text capitalize">{product.category}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gold-text/70">Metal:</span>
                                      <span className="text-gold-text capitalize">{product.metal_type}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gold-text/70">Weight:</span>
                                      <span className="text-gold-text">{product.weight_grams}g</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gold-text/70">Rate:</span>
                                      <span className="text-gold-text">₹{product.price_per_gram}/g</span>
                                    </div>
                                    <div className="flex justify-between font-semibold text-gold-dark">
                                      <span>Total Price:</span>
                                      <span>₹{totalPrice.toLocaleString('en-IN')}</span>
                                    </div>
                                  </div>
                                  <div className="flex gap-2 pt-2">
                                    <Button 
                                      size="sm" 
                                      variant="outline" 
                                      onClick={() => handleEditProduct(product)}
                                      className="flex-1"
                                    >
                                      <Edit className="h-3 w-3 mr-1" />
                                      Edit
                                    </Button>
                                    <Button 
                                      size="sm" 
                                      variant="destructive" 
                                      onClick={() => handleDeleteProduct(product.id)}
                                      className="flex-1"
                                    >
                                      <Trash2 className="h-3 w-3 mr-1" />
                                      Delete
                                    </Button>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="rates" className="space-y-6">
              {/* Current Rates Display */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {metalRates.map((rate) => (
                  <Card key={rate.id} className="border-gold/20">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-gold-text capitalize">
                            {rate.metal_type} Rate
                          </h3>
                          <p className="text-2xl font-bold text-gold-dark">
                            ₹{rate.rate_per_gram.toLocaleString('en-IN')}/gram
                          </p>
                          <p className="text-sm text-gold-text/70">
                            Last updated: {new Date(rate.updated_at).toLocaleString('en-IN')}
                          </p>
                        </div>
                        <div className={`p-3 rounded-full ${
                          rate.metal_type === 'gold' 
                            ? 'bg-yellow-100 text-yellow-600' 
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {rate.metal_type === 'gold' ? <TrendingUp /> : <TrendingDown />}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Update Rates Form */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-gold-text">Update Metal Rates</CardTitle>
                  <CardDescription>
                    Update the current gold and silver rates per gram (in Indian Rupees)
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="gold-rate" className="text-gold-text">
                        Gold Rate (₹/gram)
                      </Label>
                      <Input
                        id="gold-rate"
                        type="number"
                        placeholder="Enter gold rate"
                        value={newRates.gold}
                        onChange={(e) => setNewRates(prev => ({ ...prev, gold: e.target.value }))}
                        step="0.01"
                        min="0"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="silver-rate" className="text-gold-text">
                        Silver Rate (₹/gram)
                      </Label>
                      <Input
                        id="silver-rate"
                        type="number"
                        placeholder="Enter silver rate"
                        value={newRates.silver}
                        onChange={(e) => setNewRates(prev => ({ ...prev, silver: e.target.value }))}
                        step="0.01"
                        min="0"
                      />
                    </div>
                  </div>
                  
                  <Button 
                    onClick={updateRates} 
                    className="w-full bg-gold hover:bg-gold/90"
                    disabled={!newRates.gold && !newRates.silver}
                  >
                    Update Rates
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Admin;
```

### src/pages/AdminSetup.tsx

```ts
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { setupAdminUser, checkIfAdminExists } from '@/utils/adminSetup';
import { Crown, Shield, CheckCircle } from 'lucide-react';

const AdminSetup = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    displayName: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [adminExists, setAdminExists] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    checkAdminExists();
  }, []);

  const checkAdminExists = async () => {
    const { exists, error } = await checkIfAdminExists();
    if (error) {
      console.error('Error checking admin:', error);
    }
    setAdminExists(exists);
    setChecking(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Error",
        description: "Passwords do not match",
        variant: "destructive",
      });
      return;
    }

    if (formData.password.length < 6) {
      toast({
        title: "Error",
        description: "Password must be at least 6 characters",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      const { success, error } = await setupAdminUser(
        formData.email,
        formData.password,
        formData.displayName
      );

      if (success) {
        toast({
          title: "Success",
          description: "Admin user created successfully! You can now sign in.",
        });
        navigate('/auth');
      } else {
        toast({
          title: "Error",
          description: error?.message || "Failed to create admin user",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-gold-bg flex items-center justify-center">
        <div className="text-gold-text">Checking admin status...</div>
      </div>
    );
  }

  if (adminExists) {
    return (
      <div className="min-h-screen bg-gold-bg flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gold-text mb-2">Admin Already Exists</h2>
            <p className="text-gold-text/70 mb-4">
              An admin user has already been set up for this application.
            </p>
            <Button 
              onClick={() => navigate('/auth')}
              className="bg-gold hover:bg-gold/90"
            >
              Go to Sign In
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gold-bg flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center mb-4">
            <Crown className="h-8 w-8 text-gold mr-2" />
            <Shield className="h-8 w-8 text-gold" />
          </div>
          <CardTitle className="text-2xl font-playfair text-gold-text">Admin Setup</CardTitle>
          <CardDescription>
            Create the first admin user for your jewelry store
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="displayName" className="text-gold-text">Display Name</Label>
              <Input
                id="displayName"
                type="text"
                placeholder="Enter your name"
                value={formData.displayName}
                onChange={(e) => setFormData(prev => ({ ...prev, displayName: e.target.value }))}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gold-text">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter admin email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password" className="text-gold-text">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                required
                minLength={6}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-gold-text">Confirm Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                required
                minLength={6}
              />
            </div>
            
            <Button 
              type="submit" 
              className="w-full bg-gold hover:bg-gold/90"
              disabled={loading}
            >
              {loading ? 'Creating Admin...' : 'Create Admin User'}
            </Button>
          </form>
          
          <div className="mt-6 text-sm text-gold-text/70 bg-gold-accent p-4 rounded-lg">
            <p className="font-semibold mb-2">Admin Privileges:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Update gold and silver rates</li>
              <li>Manage product inventory</li>
              <li>View customer data and analytics</li>
              <li>Access admin dashboard</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminSetup;

```

### src/pages/Auth.tsx

```ts
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';
import { useToast } from '@/hooks/use-toast';
import { Crown } from 'lucide-react';

const Auth = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const navigate = useNavigate();
  const { signIn, signUp, user } = useAuth();
  const { theme } = useTheme();
  const { toast } = useToast();

  // Real-time email validation
  const validateEmail = (email: string) => {
    if (!email.trim()) {
      setEmailError('');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setEmailError('❌ Please enter a valid email address');
    } else {
      setEmailError('');
    }
  };

  // Real-time password validation
  const validatePassword = (password: string) => {
    if (!password.trim()) {
      setPasswordError('');
      return;
    }
    if (password.length < 6) {
      setPasswordError('❌ Password must be at least 6 characters long');
    } else if (password.toLowerCase() === 'password' || password === '123456' || password === 'qwerty') {
      setPasswordError('⚠️ Please choose a stronger password');
    } else {
      setPasswordError('');
    }
  };

  // Handle email change with validation
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    validateEmail(value);
  };

  // Handle password change with validation
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPassword(value);
    validatePassword(value);
  };

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    if (!email.trim()) {
      toast({
        title: "❌ Email Required",
        description: "Please enter your email address",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }
    
    if (!password.trim()) {
      toast({
        title: "❌ Password Required",
        description: "Please enter your password",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      toast({
        title: "❌ Invalid Email Format",
        description: "Please enter a valid email address (e.g., user@example.com)",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }
    
    const { error } = await signIn(email.trim(), password);
    
    if (error) {
      toast({
        title: "❌ Sign In Failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "✅ Success",
        description: "Signed in successfully! Welcome back!",
      });
      navigate('/');
    }
    
    setLoading(false);
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    if (!email.trim()) {
      toast({
        title: "❌ Email Required",
        description: "Please enter your email address",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }
    
    if (!password.trim()) {
      toast({
        title: "❌ Password Required",
        description: "Please enter a password",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      toast({
        title: "❌ Email is Not Valid",
        description: "Please enter a valid email address (e.g., user@gmail.com, user@yahoo.com)",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }
    
    if (password.length < 6) {
      toast({
        title: "❌ Password Too Short",
        description: "Password must be at least 6 characters long",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }
    
    if (password.toLowerCase() === 'password' || password === '123456' || password === 'qwerty') {
      toast({
        title: "⚠️ Weak Password",
        description: "Please choose a stronger password. Avoid common passwords like 'password' or '123456'",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }
    
    const { error } = await signUp(email.trim(), password, displayName.trim() || undefined);
    
    if (error) {
      toast({
        title: "❌ Sign Up Failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "✅ Account Created Successfully!",
        description: "Please check your email for verification link. You can now sign in.",
      });
      setEmail('');
      setPassword('');
      setDisplayName('');
    }
    
    setLoading(false);
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 bg-gradient-to-br ${
      theme === 'gold' 
        ? 'from-yellow-50 to-amber-100' 
        : 'from-gray-50 to-slate-100'
    }`}>
      <Card className={`w-full max-w-md shadow-lg border rounded-lg hover:shadow-xl transition-all duration-300 ease-in-out transform hover:scale-[1.02] ${
        theme === 'gold'
          ? 'bg-gradient-to-br from-yellow-50 to-white border-yellow-200'
          : 'bg-gradient-to-br from-white to-gray-50 border-gray-200'
      }`}>
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <div className={`p-3 rounded-full text-white transition-colors duration-300 hover:scale-110 transform ${
              theme === 'gold'
                ? 'bg-yellow-500 hover:bg-yellow-600'
                : 'bg-gray-500 hover:bg-gray-600'
            }`}>
              <Crown className="h-6 w-6" />
            </div>
          </div>
          <div className="space-y-2">
            <CardTitle className={`text-2xl font-bold transition-colors duration-300 ${
              theme === 'gold'
                ? 'text-yellow-700 hover:text-yellow-800'
                : 'text-gray-700 hover:text-gray-800'
            }`}>
              Gleam Haven
            </CardTitle>
            <CardDescription className="text-gray-600">
              Your gateway to exquisite Indian jewelry
            </CardDescription>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6 p-6">
          <Tabs defaultValue="signin" className="w-full">
            <TabsList className={`grid w-full grid-cols-2 transition-colors duration-300 ${
              theme === 'gold'
                ? 'bg-yellow-100 hover:bg-yellow-200'
                : 'bg-gray-100 hover:bg-gray-200'
            }`}>
              <TabsTrigger 
                value="signin" 
                className={`cursor-pointer transition-all duration-300 hover:scale-105 ${
                  theme === 'gold'
                    ? 'hover:bg-yellow-50 hover:text-yellow-700 data-[state=active]:bg-yellow-500 data-[state=active]:text-white'
                    : 'hover:bg-gray-50 hover:text-gray-700 data-[state=active]:bg-gray-500 data-[state=active]:text-white'
                }`}
              >
                Sign In
              </TabsTrigger>
              <TabsTrigger 
                value="signup" 
                className={`cursor-pointer transition-all duration-300 hover:scale-105 ${
                  theme === 'gold'
                    ? 'hover:bg-yellow-50 hover:text-yellow-700 data-[state=active]:bg-yellow-500 data-[state=active]:text-white'
                    : 'hover:bg-gray-50 hover:text-gray-700 data-[state=active]:bg-gray-500 data-[state=active]:text-white'
                }`}
              >
                Sign Up
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="signin" className="mt-6">
              <div className={`p-6 rounded-lg border transition-all duration-300 hover:shadow-md ${
                theme === 'gold'
                  ? 'bg-gradient-to-br from-yellow-50 to-amber-50 border-yellow-200 hover:border-yellow-300'
                  : 'bg-gradient-to-br from-gray-50 to-slate-50 border-gray-200 hover:border-gray-300'
              }`}>
                <h3 className={`text-lg font-semibold mb-4 text-center ${
                  theme === 'gold' ? 'text-yellow-800' : 'text-gray-800'
                }`}>Welcome Back!</h3>
                <form onSubmit={handleSignIn} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="signin-email" className="text-sm font-medium text-gray-700">
                      Email Address
                    </Label>
                    <div className="relative group">
                      <Input
                        id="signin-email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={handleEmailChange}
                        required
                        autoComplete="email"
                        className={`cursor-text transition-all duration-300 hover:shadow-sm ${
                          emailError 
                            ? 'border-red-500 focus:border-red-500' 
                            : theme === 'gold'
                              ? 'border-yellow-300 focus:border-yellow-500 hover:border-yellow-400 group-hover:bg-yellow-50/50'
                              : 'border-gray-300 focus:border-gray-500 hover:border-gray-400 group-hover:bg-gray-50/50'
                        }`}
                      />
                    </div>
                    {emailError && (
                      <div className="flex items-center space-x-2 text-sm text-red-600 bg-red-50 p-2 rounded border border-red-200">
                        <span>⚠️</span>
                        <p>{emailError}</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="signin-password" className="text-sm font-medium text-gray-700">
                      Password
                    </Label>
                    <div className="relative group">
                      <Input
                        id="signin-password"
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={handlePasswordChange}
                        required
                        minLength={6}
                        autoComplete="current-password"
                        className={`cursor-text transition-all duration-300 hover:shadow-sm ${
                          passwordError 
                            ? 'border-red-500 focus:border-red-500' 
                            : theme === 'gold'
                              ? 'border-yellow-300 focus:border-yellow-500 hover:border-yellow-400 group-hover:bg-yellow-50/50'
                              : 'border-gray-300 focus:border-gray-500 hover:border-gray-400 group-hover:bg-gray-50/50'
                        }`}
                      />
                    </div>
                    {passwordError && (
                      <div className="flex items-center space-x-2 text-sm text-red-600 bg-red-50 p-2 rounded border border-red-200">
                        <span>⚠️</span>
                        <p>{passwordError}</p>
                      </div>
                    )}
                  </div>
                  
                  <Button 
                    type="submit" 
                    className={`w-full cursor-pointer text-white transition-all duration-300 hover:shadow-lg hover:scale-[1.02] transform ${
                      theme === 'gold'
                        ? 'bg-yellow-500 hover:bg-yellow-600'
                        : 'bg-gray-500 hover:bg-gray-600'
                    }`}
                    disabled={loading}
                  >
                    {loading ? (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Signing In...</span>
                      </div>
                    ) : (
                      "Sign In"
                    )}
                  </Button>
                </form>
              </div>
            </TabsContent>
            
            <TabsContent value="signup" className="mt-6">
              <div className={`p-6 rounded-lg border transition-all duration-300 hover:shadow-md ${
                theme === 'gold'
                  ? 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200 hover:border-amber-300'
                  : 'bg-gradient-to-br from-slate-50 to-gray-50 border-slate-200 hover:border-slate-300'
              }`}>
                <h3 className={`text-lg font-semibold mb-4 text-center ${
                  theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                }`}>Create Your Account!</h3>
                <form onSubmit={handleSignUp} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="signup-name" className="text-sm font-medium text-gray-700">
                      Display Name <span className="text-gray-500">(Optional)</span>
                    </Label>
                    <div className="relative group">
                      <Input
                        id="signup-name"
                        type="text"
                        placeholder="Enter your name"
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        className={`cursor-text transition-all duration-300 hover:shadow-sm ${
                          theme === 'gold'
                            ? 'border-amber-300 focus:border-amber-500 hover:border-amber-400 group-hover:bg-amber-50/50'
                            : 'border-slate-300 focus:border-slate-500 hover:border-slate-400 group-hover:bg-slate-50/50'
                        }`}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="signup-email" className="text-sm font-medium text-gray-700">
                      Email Address
                    </Label>
                    <div className="relative group">
                      <Input
                        id="signup-email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={handleEmailChange}
                        required
                        autoComplete="email"
                        className={`cursor-text transition-all duration-300 hover:shadow-sm ${
                          emailError 
                            ? 'border-red-500 focus:border-red-500' 
                            : theme === 'gold'
                              ? 'border-amber-300 focus:border-amber-500 hover:border-amber-400 group-hover:bg-amber-50/50'
                              : 'border-slate-300 focus:border-slate-500 hover:border-slate-400 group-hover:bg-slate-50/50'
                        }`}
                      />
                    </div>
                    {emailError && (
                      <div className="flex items-center space-x-2 text-sm text-red-600 bg-red-50 p-2 rounded border border-red-200">
                        <span>⚠️</span>
                        <p>{emailError}</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="signup-password" className="text-sm font-medium text-gray-700">
                      Password
                    </Label>
                    <div className="relative group">
                      <Input
                        id="signup-password"
                        type="password"
                        placeholder="Create a password (min. 6 characters)"
                        value={password}
                        onChange={handlePasswordChange}
                        required
                        minLength={6}
                        autoComplete="new-password"
                        className={`cursor-text transition-all duration-300 hover:shadow-sm ${
                          passwordError 
                            ? 'border-red-500 focus:border-red-500' 
                            : theme === 'gold'
                              ? 'border-amber-300 focus:border-amber-500 hover:border-amber-400 group-hover:bg-amber-50/50'
                              : 'border-slate-300 focus:border-slate-500 hover:border-slate-400 group-hover:bg-slate-50/50'
                        }`}
                      />
                    </div>
                    {passwordError && (
                      <div className="flex items-center space-x-2 text-sm text-red-600 bg-red-50 p-2 rounded border border-red-200">
                        <span>⚠️</span>
                        <p>{passwordError}</p>
                      </div>
                    )}
                  </div>
                  
                  <Button 
                    type="submit" 
                    className={`w-full cursor-pointer text-white transition-all duration-300 hover:shadow-lg hover:scale-[1.02] transform ${
                      theme === 'gold'
                        ? 'bg-amber-500 hover:bg-amber-600'
                        : 'bg-slate-500 hover:bg-slate-600'
                    }`}
                    disabled={loading}
                  >
                    {loading ? (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Creating Account...</span>
                      </div>
                    ) : (
                      "Create Account"
                    )}
                  </Button>
                </form>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default Auth;
```

### src/pages/Cart.tsx

```ts
import { useState } from 'react';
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

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const itemPrice = item.products.price_per_gram * item.products.weight_grams;
      return total + (itemPrice * item.quantity);
    }, 0);
  };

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
                className="bg-gold hover:bg-gold/90"
              >
                Sign In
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
            <div className="grid grid-cols-1 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id} className={`${theme === 'gold' ? 'border-gold/20 bg-background/95' : 'border-slate-200 bg-white'}`}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        {/* Product Image */}
                        <div className={`w-20 h-20 ${theme === 'gold' ? 'bg-gold-accent' : 'bg-slate-100'} rounded-lg flex items-center justify-center flex-shrink-0`}>
                          <div className={`text-2xl ${theme === 'gold' ? 'text-gold-text' : 'text-slate-600'}`}>
                            {item.products.category === 'rings' ? '💍' : 
                             item.products.category === 'necklaces' ? '📿' : '👂'}
                          </div>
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
              {/* Order Summary removed per request */}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;

```

### src/pages/CustomDesign.tsx

```ts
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
        variant: "destructive"
      });
      navigate('/auth');
      return;
    }

    if (!formData.design_type || !formData.description) {
      toast({
        title: "Missing Information",
        description: "Please fill in the required fields (Design Type and Description).",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Prepare special requirements with photo information
      let updatedSpecialRequirements = formData.special_requirements;
      if (uploadedPhotos.length > 0) {
        const photoInfo = `\n\n📸 Reference Photos: ${uploadedPhotos.length} photo(s) uploaded for reference (${uploadedPhotos.map(f => f.name).join(', ')})`;
        updatedSpecialRequirements = (formData.special_requirements + photoInfo).trim();
      }

      const { error } = await supabase
        .from('custom_design_requests')
        .insert([{
          user_id: user.id,
          design_type: formData.design_type,
          material_preference: formData.material_preference,
          budget_range: formData.budget_range,
          description: formData.description,
          special_requirements: updatedSpecialRequirements,
          contact_phone: formData.contact_phone,
          preferred_contact_time: formData.preferred_contact_time,
          status: 'pending'
        }]);

      if (error) throw error;

      toast({
        title: "Design Request Submitted! ✨",
        description: `We'll review your custom design request${uploadedPhotos.length > 0 ? ` and your ${uploadedPhotos.length} reference photo(s)` : ''} and contact you within 24 hours.`,
      });

      // Reset form and photos
      setFormData({
        design_type: '',
        material_preference: '',
        budget_range: '',
        description: '',
        special_requirements: '',
        contact_phone: '',
        preferred_contact_time: ''
      });

      // Clear uploaded photos and revoke URLs
      photoUrls.forEach(url => URL.revokeObjectURL(url));
      setUploadedPhotos([]);
      setPhotoUrls([]);

      // Navigate to profile to see the request
      setTimeout(() => navigate('/profile'), 2000);

    } catch (error) {
      console.error('Error submitting design request:', error);
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your request. Please try again.",
        variant: "destructive"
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
                          <img
                            src={url}
                            alt={`Reference ${index + 1}`}
                            className="w-full h-32 object-cover rounded-lg shadow-md"
                          />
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
```

### src/pages/Earrings.tsx

```ts
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, Star, ShoppingCart, Plus } from 'lucide-react';
import Navigation from '@/components/Navigation';
import ProductReviews from '@/components/ProductReviews';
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
  const { theme } = useTheme();
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [filter, setFilter] = useState<'all' | 'gold' | 'silver'>('all');
  const [likedProducts, setLikedProducts] = useState<Set<string>>(new Set());
  const [reviews, setReviews] = useState<{ [key: string]: Review[] }>({});
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    fetchProducts();
    if (user) {
      fetchLikedProducts();
      checkAdminStatus();
    }
    fetchReviews();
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
      // Get current metal rates
      const { data: metalRates } = await supabase
        .from('metal_rates')
        .select('*');
      
      if (!metalRates || metalRates.length === 0) {
        toast({
          title: "Error",
          description: "Please set metal rates first in the Admin panel",
          variant: "destructive",
        });
        return;
      }
      
      const goldRate = metalRates.find(rate => rate.metal_type === 'gold');
      const silverRate = metalRates.find(rate => rate.metal_type === 'silver');
      
      if (!goldRate || !silverRate) {
        toast({
          title: "Error",
          description: "Both gold and silver rates are required",
          variant: "destructive",
        });
        return;
      }

      // Prepare products with current rates
      const productsToInsert = earringCollection.map(product => ({
        ...product,
        price_per_gram: product.metal_type === 'gold' ? goldRate.rate_per_gram : silverRate.rate_per_gram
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

  const handleAddToCart = async (productId: string) => {
    await addToCart(productId, 1);
  };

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
              className={`filter-button ${
                filter === 'all' 
                  ? 'filter-button-active filter-button-pulse' 
                  : 'filter-button-inactive'
              }`}
            >
              All Earrings
            </Button>
            <Button
              variant={filter === 'gold' ? 'default' : 'outline'}
              onClick={() => setFilter('gold')}
              className={`filter-button ${
                filter === 'gold' 
                  ? 'filter-button-active filter-button-pulse' 
                  : 'filter-button-inactive'
              }`}
            >
              Gold Earrings
            </Button>
            <Button
              variant={filter === 'silver' ? 'default' : 'outline'}
              onClick={() => setFilter('silver')}
              className={`filter-button ${
                filter === 'silver' 
                  ? 'filter-button-active filter-button-pulse' 
                  : 'filter-button-inactive'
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
                className="jewelry-card-enhanced group"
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
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleAddToCart(product.id);
                        }}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 ${
                          theme === 'gold' 
                            ? 'text-amber-600 bg-white/90 hover:bg-amber-50' 
                            : 'text-slate-600 bg-white/90 hover:bg-slate-50'
                        } shadow-lg border border-white/20 cursor-pointer`}
                        title="Add to Cart"
                      >
                        <ShoppingCart className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-2 product-text-visible">
                    <h3 className={`font-semibold text-visible ${theme === 'gold' ? 'text-gold-text' : 'text-slate-800'}`}>{product.name}</h3>
                    <p className={`text-sm text-visible ${theme === 'gold' ? 'text-gold-text/70' : 'text-slate-600'}`}>{product.description}</p>
                    
                    <div className="flex gap-2">
                      <Badge 
                        variant="secondary" 
                        className={`${
                          product.metal_type === 'gold' 
                            ? theme === 'gold' 
                              ? 'bg-gold/20 text-gold-dark' 
                              : 'bg-yellow-100 text-yellow-800'
                            : theme === 'gold'
                              ? 'bg-gold/10 text-gold-text'
                              : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {product.metal_type}
                      </Badge>
                      {product.is_featured && (
                        <Badge variant="default" className={theme === 'gold' ? 'bg-gold text-white' : 'bg-slate-600 text-white'}>
                          Featured
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {averageRating > 0 && (
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className={`text-sm ${theme === 'gold' ? 'text-gold-text' : 'text-slate-600'}`}>
                            {averageRating.toFixed(1)} ({reviewCount})
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <div className={`pt-4 border-t text-visible ${theme === 'gold' ? 'border-gold/20' : 'border-slate-200'}`}>
                      <div className={`text-sm text-visible ${theme === 'gold' ? 'text-gold-text/70' : 'text-slate-500'} mb-2`}>
                        Weight: {product.weight_grams}g
                      </div>
                      <div className="flex items-center justify-between mb-4 text-visible">
                        <div className="price-tag text-visible">
                          ₹{(product.price_per_gram * product.weight_grams).toLocaleString('en-IN')}
                        </div>
                        <div className={`text-xs text-visible ${theme === 'gold' ? 'text-gold-text/50' : 'text-slate-400'}`}>
                          ₹{product.price_per_gram}/gram
                        </div>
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

        {/* Reviews Section */}
        {filteredProducts.length > 0 && (
          <div className="mt-12">
            <ProductReviews 
              productId={filteredProducts[0].id} 
              productName={filteredProducts[0].name}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Earrings;
```

### src/pages/Index.tsx

```ts
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Crown, Sparkles, Star, Diamond } from 'lucide-react';
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import PricingDisplay from "@/components/PricingDisplay";
import Reviews from "@/components/Reviews";
import About from "@/components/About";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen luxury-section">
      <Navigation />
      <Hero />
      <PricingDisplay />
      <Reviews />
      <About />
      <Footer />
    </div>
  );
};

export default Index;
```

### src/pages/Necklaces.tsx

```ts
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, Star, ShoppingCart, Plus } from 'lucide-react';
import Navigation from '@/components/Navigation';
import ProductReviews from '@/components/ProductReviews';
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

const Necklaces = () => {
  const { user } = useAuth();
  const { theme } = useTheme();
  const { addToCart } = useCart();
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
    
    // Set up real-time subscription for pricing settings
    const pricingSubscription = supabase
      .channel('necklaces_pricing_changes')
      .on(
        'postgres_changes',
        { 
          event: '*', 
          schema: 'public', 
          table: 'pricing_settings' 
        },
        (payload) => {
          console.log('🚀 Pricing settings updated in necklaces:', payload);
          
          // Update pricing settings state
          if (payload.eventType === 'INSERT') {
            setPricingSettings(prev => [...prev, payload.new]);
          } else if (payload.eventType === 'UPDATE') {
            setPricingSettings(prev => 
              prev.map(setting => 
                setting.id === payload.new.id ? payload.new : setting
              )
            );
            
            // If metal rate was updated, update product prices
            if (payload.new?.setting_name?.includes('_rate_per_gram')) {
              updateProductPrices(payload.new.setting_name, payload.new.setting_value);
              
              const metalType = payload.new.setting_name.replace('_rate_per_gram', '');
              toast({
                title: "💰 Metal Rates Updated!",
                description: `${metalType.charAt(0).toUpperCase() + metalType.slice(1)} rate updated to ₹${payload.new.setting_value}/gram - Necklace prices automatically updated!`,
                duration: 6000,
              });
            }
          } else if (payload.eventType === 'DELETE') {
            setPricingSettings(prev => 
              prev.filter(setting => setting.id !== payload.old.id)
            );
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

  const fetchPricingSettings = async () => {
    try {
      const { data } = await supabase.from('pricing_settings').select('*');
      if (data) setPricingSettings(data);
    } catch (error) {
      console.error('Error fetching pricing settings:', error);
    }
  };

  const getMetalRate = (metalType: 'gold' | 'silver'): number => {
    const settingName = `${metalType}_rate_per_gram`;
    const setting = pricingSettings.find(s => s.setting_name === settingName);
    return setting?.setting_value || 0;
  };

  const getPricingSetting = (settingName: string): number => {
    const setting = pricingSettings.find(s => s.setting_name === settingName);
    return setting?.setting_value || 0;
  };

  const calculateDiscountedPrice = (originalPrice: number, metalType: 'gold' | 'silver') => {
    const regularDiscount = getPricingSetting('regular_discount_rate');
    const specialDiscount = getPricingSetting('special_discount_rate');
    
    const regularDiscountAmount = (originalPrice * regularDiscount) / 100;
    const specialDiscountAmount = (originalPrice * specialDiscount) / 100;
    const totalDiscountAmount = regularDiscountAmount + specialDiscountAmount;
    
    const finalPrice = originalPrice - totalDiscountAmount;
    
    return {
      originalPrice,
      regularDiscount,
      specialDiscount,
      regularDiscountAmount,
      specialDiscountAmount,
      totalDiscountAmount,
      finalPrice: Math.max(finalPrice, 0) // Ensure price doesn't go negative
    };
  };

  const updateProductPrices = async (settingName: string, newRate: number) => {
    if (!settingName.includes('_rate_per_gram')) return;
    
    const metalType = settingName.replace('_rate_per_gram', '') as 'gold' | 'silver';
    
    try {
      // Update all necklace products of this metal type
      const { error } = await supabase
        .from('products')
        .update({ price_per_gram: newRate })
        .eq('category', 'necklaces')
        .eq('metal_type', metalType);
      
      if (!error) {
        // Update local state
        setProducts(prev => 
          prev.map(product => 
            product.metal_type === metalType 
              ? { ...product, price_per_gram: newRate }
              : product
          )
        );
      }
    } catch (error) {
      console.error('Error updating product prices:', error);
    }
  };

  const addNecklaceCollection = async () => {
    if (!user || !isAdmin) {
      toast({
        title: "Access Denied",
        description: "You must be logged in as an admin to add necklace collections",
        variant: "destructive",
      });
      return;
    }
    
    // Sample necklace collection - 5 gold + 5 silver
    const necklaceCollection = [
      // Gold Necklaces
      {
        name: "Classic Gold Chain Necklace",
        description: "Beautiful 22k gold chain necklace with traditional Indian design patterns and smooth finish",
        category: "necklaces" as const,
        metal_type: "gold" as const,
        weight_grams: 15.2,
        image_url: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400",
        is_featured: false
      },
      {
        name: "Gold Statement Necklace",
        description: "Bold and beautiful gold statement necklace with geometric patterns and modern appeal",
        category: "necklaces" as const,
        metal_type: "gold" as const,
        weight_grams: 25.6,
        image_url: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400",
        is_featured: true
      },
      {
        name: "Gold Choker Necklace",
        description: "Elegant gold choker necklace with intricate craftsmanship and traditional motifs",
        category: "necklaces" as const,
        metal_type: "gold" as const,
        weight_grams: 18.7,
        image_url: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400",
        is_featured: true
      },
      {
        name: "Gold Pendant Necklace",
        description: "Delicate gold pendant necklace with precious stone centerpiece and fine chain",
        category: "necklaces" as const,
        metal_type: "gold" as const,
        weight_grams: 12.3,
        image_url: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400",
        is_featured: false
      },
      {
        name: "Gold Layered Necklace Set",
        description: "Trendy layered gold necklace set with multiple chains and contemporary design",
        category: "necklaces" as const,
        metal_type: "gold" as const,
        weight_grams: 22.8,
        image_url: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400",
        is_featured: true
      },
      
      // Silver Necklaces
      {
        name: "Silver Infinity Necklace",
        description: "Elegant silver necklace with infinity symbol pendant, symbolizing eternal love",
        category: "necklaces" as const,
        metal_type: "silver" as const,
        weight_grams: 8.9,
        image_url: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400",
        is_featured: true
      },
      {
        name: "Silver Chain Necklace",
        description: "Classic sterling silver chain necklace with polished finish and modern appeal",
        category: "necklaces" as const,
        metal_type: "silver" as const,
        weight_grams: 14.5,
        image_url: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400",
        is_featured: false
      },
      {
        name: "Silver Vintage Necklace",
        description: "Antique-inspired silver necklace with intricate filigree work and vintage charm",
        category: "necklaces" as const,
        metal_type: "silver" as const,
        weight_grams: 19.2,
        image_url: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400",
        is_featured: false
      },
      {
        name: "Silver Pearl Necklace",
        description: "Sophisticated silver necklace with cultured pearls and elegant clasp design",
        category: "necklaces" as const,
        metal_type: "silver" as const,
        weight_grams: 16.7,
        image_url: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400",
        is_featured: true
      },
      {
        name: "Silver Minimalist Necklace",
        description: "Simple yet elegant minimalist silver necklace perfect for everyday wear",
        category: "necklaces" as const,
        metal_type: "silver" as const,
        weight_grams: 6.4,
        image_url: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=400",
        is_featured: false
      }
    ];

    try {
      // Get current metal rates from pricing_settings
      const { data: pricingSettings } = await supabase
        .from('pricing_settings')
        .select('*')
        .in('setting_name', ['gold_rate_per_gram', 'silver_rate_per_gram']);
      
      if (!pricingSettings || pricingSettings.length === 0) {
        toast({
          title: "Error",
          description: "Please set metal rates first in the Admin panel",
          variant: "destructive",
        });
        return;
      }
      
      const goldRateSetting = pricingSettings.find(setting => setting.setting_name === 'gold_rate_per_gram');
      const silverRateSetting = pricingSettings.find(setting => setting.setting_name === 'silver_rate_per_gram');
      
      if (!goldRateSetting || !silverRateSetting) {
        toast({
          title: "Error",
          description: "Both gold and silver rates are required",
          variant: "destructive",
        });
        return;
      }

      // Prepare products with current rates
      const productsToInsert = necklaceCollection.map(product => ({
        ...product,
        price_per_gram: product.metal_type === 'gold' ? goldRateSetting.setting_value : silverRateSetting.setting_value
      }));

      const { error } = await supabase
        .from('products')
        .insert(productsToInsert);
      
      if (error) throw error;
      
      toast({
        title: "🎉 Necklace Collection Added!",
        description: `Successfully added ${necklaceCollection.length} necklaces (5 gold + 5 silver) to your collection`,
        duration: 6000,
      });
      
      await fetchProducts();
    } catch (error: any) {
      console.error('Error adding necklace collection:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to add necklace collection",
        variant: "destructive",
      });
    }
  };

  const fetchProducts = async () => {
    const { data } = await supabase
      .from('products')
      .select('*')
      .eq('category', 'necklaces')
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

  const handleAddToCart = async (productId: string) => {
    await addToCart(productId, 1);
  };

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
          <h1 className="text-4xl font-playfair font-bold text-foreground mb-4">
            Necklaces Collection
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Elegant necklaces crafted with precision in gold and silver
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-8">
          <div className="flex gap-4">
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              onClick={() => setFilter('all')}
              className={`${
                filter === 'all' 
                  ? 'bg-amber-600 hover:bg-amber-700 text-white border-amber-600' 
                  : 'bg-white hover:bg-amber-50 text-amber-700 border-amber-300'
              }`}
            >
              All Necklaces
            </Button>
            <Button
              variant={filter === 'gold' ? 'default' : 'outline'}
              onClick={() => setFilter('gold')}
              className={`${
                filter === 'gold' 
                  ? 'bg-amber-600 hover:bg-amber-700 text-white border-amber-600' 
                  : 'bg-white hover:bg-amber-50 text-amber-700 border-amber-300'
              }`}
            >
              Gold Necklaces
            </Button>
            <Button
              variant={filter === 'silver' ? 'default' : 'outline'}
              onClick={() => setFilter('silver')}
              className={`${
                filter === 'silver' 
                  ? 'bg-amber-600 hover:bg-amber-700 text-white border-amber-600' 
                  : 'bg-white hover:bg-amber-50 text-amber-700 border-amber-300'
              }`}
            >
              Silver Necklaces
            </Button>
          </div>
          
          {/* Admin Add Collection Button */}
          {isAdmin && products.length === 0 && (
            <Button
              onClick={addNecklaceCollection}
              className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Necklace Collection (5 Gold + 5 Silver)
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
                className="jewelry-card-enhanced group"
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
                        <div className={`${theme === 'gold' ? 'text-gold-text' : 'text-slate-600'} text-4xl`}>📿</div>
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
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleAddToCart(product.id);
                        }}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 ${
                          theme === 'gold' 
                            ? 'text-amber-600 bg-white/90 hover:bg-amber-50' 
                            : 'text-slate-600 bg-white/90 hover:bg-slate-50'
                        } shadow-lg border border-white/20 cursor-pointer`}
                        title="Add to Cart"
                      >
                        <ShoppingCart className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-2 product-text-visible">
                    <h3 className={`font-semibold text-visible ${theme === 'gold' ? 'text-gold-text' : 'text-slate-800'}`}>{product.name}</h3>
                    <p className={`text-sm text-visible ${theme === 'gold' ? 'text-gold-text/70' : 'text-slate-600'}`}>{product.description}</p>
                    
                    <div className="flex gap-2">
                      <Badge 
                        variant="secondary" 
                        className={`${
                          product.metal_type === 'gold' 
                            ? theme === 'gold' 
                              ? 'bg-gold/20 text-gold-dark' 
                              : 'bg-yellow-100 text-yellow-800'
                            : theme === 'gold'
                              ? 'bg-gold/10 text-gold-text'
                              : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {product.metal_type}
                      </Badge>
                      {product.is_featured && (
                        <Badge variant="default" className={theme === 'gold' ? 'bg-gold text-white' : 'bg-slate-600 text-white'}>
                          Featured
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {averageRating > 0 && (
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className={`text-sm ${theme === 'gold' ? 'text-gold-text' : 'text-slate-600'}`}>
                            {averageRating.toFixed(1)} ({reviewCount})
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <div className={`pt-4 border-t text-visible ${theme === 'gold' ? 'border-gold/20' : 'border-slate-200'}`}>
                      <div className={`text-sm text-visible ${theme === 'gold' ? 'text-gold-text/70' : 'text-slate-500'} mb-2`}>
                        Weight: {product.weight_grams}g • ₹{product.price_per_gram}/gram
                      </div>
                      
                      {(() => {
                        const pricing = calculateDiscountedPrice(product.price_per_gram * product.weight_grams, product.metal_type);
                        const hasDiscounts = pricing.regularDiscount > 0 || pricing.specialDiscount > 0;
                        
                        return (
                          <div className="space-y-2 mb-4 text-visible">
                            {/* Original Price */}
                            {hasDiscounts && (
                              <div className="flex items-center justify-between">
                                <span className={`text-sm ${theme === 'gold' ? 'text-gold-text/60' : 'text-slate-500'}`}>Original Price:</span>
                                <span className={`text-sm line-through ${theme === 'gold' ? 'text-gold-text/60' : 'text-slate-500'}`}>
                                  ₹{pricing.originalPrice.toLocaleString('en-IN')}
                                </span>
                              </div>
                            )}
                            
                            {/* Regular Discount */}
                            {pricing.regularDiscount > 0 && (
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-green-600">Regular Discount ({pricing.regularDiscount}%):</span>
                                <span className="text-sm text-green-600 font-medium">
                                  -₹{pricing.regularDiscountAmount.toLocaleString('en-IN')}
                                </span>
                              </div>
                            )}
                            
                            {/* Special Discount */}
                            {pricing.specialDiscount > 0 && (
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-red-600">Special Discount ({pricing.specialDiscount}%):</span>
                                <span className="text-sm text-red-600 font-medium">
                                  -₹{pricing.specialDiscountAmount.toLocaleString('en-IN')}
                                </span>
                              </div>
                            )}
                            
                            {/* Final Price */}
                            <div className={`flex items-center justify-between pt-2 border-t ${theme === 'gold' ? 'border-gold/20' : 'border-slate-200'}`}>
                              <span className={`font-semibold ${theme === 'gold' ? 'text-gold-text' : 'text-slate-800'}`}>
                                {hasDiscounts ? 'Final Price:' : 'Price:'}
                              </span>
                              <div className="text-right">
                                <div className={`text-lg font-bold ${hasDiscounts ? 'text-green-600' : theme === 'gold' ? 'text-gold-text' : 'text-slate-800'}`}>
                                  ₹{pricing.finalPrice.toLocaleString('en-IN')}
                                </div>
                                {hasDiscounts && (
                                  <div className="text-xs text-green-600">
                                    You save ₹{pricing.totalDiscountAmount.toLocaleString('en-IN')}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className={theme === 'gold' ? 'text-gold-text/70' : 'text-slate-500'}>No necklaces found for the selected filter.</p>
            {isAdmin && products.length === 0 && (
              <div className="mt-6">
                <Button
                  onClick={addNecklaceCollection}
                  className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2 mx-auto"
                >
                  <Plus className="h-4 w-4" />
                  Add Necklace Collection (5 Gold + 5 Silver)
                </Button>
                <p className={`text-sm mt-2 ${theme === 'gold' ? 'text-gold-text/60' : 'text-slate-400'}`}>
                  Add a sample necklace collection to get started
                </p>
              </div>
            )}
          </div>
        )}

        {/* Reviews Section */}
        {filteredProducts.length > 0 && (
          <div className="mt-12">
            <ProductReviews 
              productId={filteredProducts[0].id} 
              productName={filteredProducts[0].name}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Necklaces;
```

### src/pages/NotFound.tsx

```ts
import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-gray-600">Oops! Page not found</p>
        <a href="/" className="text-blue-500 underline hover:text-blue-700">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;

```

### src/pages/OurStory.tsx

```ts
import React, { useState, useEffect } from 'react';
import { useTheme } from '../hooks/useTheme';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Crown, Gem, Sparkles, Star, Heart, Shield, Award, Zap, ChevronLeft, ChevronRight } from 'lucide-react';
import Navigation from '../components/Navigation';

const OurStory: React.FC = () => {
  const { theme } = useTheme();
  const [currentImageIndexes, setCurrentImageIndexes] = useState<{[key: number]: number}>({});

  // Initialize carousel indexes
  useEffect(() => {
    const initialIndexes: {[key: number]: number} = {};
    for (let i = 1; i <= 4; i++) {
      initialIndexes[i] = 0;
    }
    setCurrentImageIndexes(initialIndexes);
  }, []);

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndexes(prev => {
        const newIndexes = { ...prev };
        for (let i = 1; i <= 4; i++) {
          newIndexes[i] = (prev[i] + 1) % 3; // 3 images per section
        }
        return newIndexes;
      });
    }, 4000); // Change every 4 seconds

    return () => clearInterval(interval);
  }, []);

  const storySections = [
    {
      id: 1,
      title: "The Golden Beginning",
      subtitle: "Where Dreams Meet Craftsmanship",
      icon: <Crown className="h-8 w-8" />,
      content: "In the heart of India's jewelry capital, our journey began with a simple yet profound vision: to create jewelry that tells stories. Our master craftsmen, with generations of expertise, started with pure 24-karat gold, handcrafting each piece with the precision of a surgeon and the passion of an artist.",
      images: [
        "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Sites-Tanishq-product-catalog/default/dw275bf2db/images/hi-res/511098FLCAA00_1.jpg?sw=640&sh=640",
        "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&h=400&fit=crop",
        "https://rubans.in/cdn/shop/files/rubans-18k-gold-plated-light-gold-crystal-beaded-cubic-zirconia-statement-necklace-set-necklace-set-1143859916.jpg?v=1755714486"
      ],
      highlights: ["24-Karat Gold", "Handcrafted", "Generational Expertise", "Pure Artistry"]
    },
    {
      id: 2,
      title: "The Silver Renaissance",
      subtitle: "Modern Elegance Meets Timeless Beauty",
      icon: <Gem className="h-8 w-8" />,
      content: "As the world evolved, so did our craft. We embraced the ethereal beauty of sterling silver, creating contemporary designs that speak to the modern soul while maintaining the traditional essence that makes Indian jewelry legendary.",
      images: [
        "https://southpawonline.com/cdn/shop/files/Silver-stacking-ring-set-thin-stackable-925-sterling-silver-dainty-pinky-thumb-knuckle-rings-minimalist-Ring-Pick-1_1598x1598.jpg",
        "https://aadyaa.com/cdn/shop/products/silver_necklace_chain_pendant_infinity_3.jpg?v=1747052997&width=3380",
        "https://neshe.in/cdn/shop/products/ER-1056-antique_silver_metal_drop_leaves_tassel_earring2_1024x.jpg?v=1567834147"
      ],
      highlights: ["Sterling Silver", "Contemporary Design", "Modern Soul", "Traditional Essence"]
    },
    {
      id: 3,
      title: "The Art of Creation",
      subtitle: "Where Every Piece Tells a Story",
      icon: <Sparkles className="h-8 w-8" />,
      content: "Each piece in our collection is born from inspiration - the delicate curve of a lotus petal, the intricate patterns of traditional Indian architecture, or the gentle flow of the Ganges. Our artisans spend weeks perfecting every detail, ensuring that every creation is a masterpiece.",
      images: [
        "https://www.tanishq.co.in/dw/image/v2/BKCK_PRD/on/demandware.static/-/Sites-Tanishq-product-catalog/default/dwf5e206bc/images/hi-res/513319NHCAA00_1.jpg?sw=480&sh=480",
        "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=400&fit=crop"
      ],
      highlights: ["Inspired Design", "Masterpiece Quality", "Weeks of Crafting", "Perfect Details"]
    },
    {
      id: 4,
      title: "The Legacy Continues",
      subtitle: "Passing Down the Art Through Generations",
      icon: <Star className="h-8 w-8" />,
      content: "Today, we continue the legacy of our forefathers while embracing innovation. Our workshops blend traditional techniques with modern technology, creating jewelry that honors the past while celebrating the future. Every piece carries the soul of India and the dreams of tomorrow.",
      images: [
        "https://www.zalkari.com/cdn/shop/files/ZLP-1043.jpg?v=1752233386",
        "https://karatcart.com/cdn/shop/files/partnerimages_2Fa167c3f3_33027486_1.jpg?v=1726051772",
        "https://5.imimg.com/data5/RS/SB/MY-1107937/silver-promise-rings-500x500.jpg"
      ],
      highlights: ["Generational Legacy", "Innovation", "Traditional Techniques", "Modern Technology"]
    }
  ];

  const achievements = [
    { icon: <Award className="h-2 w-2" />, title: "50+ Years", subtitle: "of Excellence" },
    { icon: <Heart className="h-5 w-5" />, title: "1M+", subtitle: "Happy Customers" },
    { icon: <Shield className="h-5 w-5" />, title: "100%", subtitle: "Authentic Gold" },
    { icon: <Zap className="h-5 w-5" />, title: "24/7", subtitle: "Customer Support" }
  ];

  const values = [
    {
      title: "Authenticity",
      description: "Every piece is certified pure gold and silver, with detailed certificates of authenticity.",
      color: "gold"
    },
    {
      title: "Craftsmanship",
      description: "Handcrafted by master artisans with decades of experience in traditional techniques.",
      color: "silver"
    },
    {
      title: "Innovation",
      description: "Blending traditional designs with contemporary aesthetics for modern jewelry lovers.",
      color: "gold"
    },
    {
      title: "Heritage",
      description: "Preserving and celebrating the rich cultural heritage of Indian jewelry making.",
      color: "silver"
    }
  ];

  return (
    <div className={`min-h-screen story-section ${theme === 'gold' ? 'bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 pattern-waves' : 'bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50 pattern-waves'}`}>
      <Navigation />
      {/* Floating Particles */}
      <div className="floating-particles">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="particle"></div>
        ))}
      </div>
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className={`absolute inset-0 ${theme === 'gold' ? 'bg-gradient-to-r from-amber-400/20 to-yellow-400/20' : 'bg-gradient-to-r from-slate-400/20 to-gray-400/20'}`}></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
          <div className="text-center">
            <h1 className={`text-5xl md:text-7xl font-playfair font-bold mb-6 ${theme === 'gold' ? 'text-amber-950' : 'text-slate-950'}`}>
              Our <span className={`gradient-text-story ${theme === 'gold' ? 'text-amber-800' : 'text-slate-800'}`}>Story</span>
            </h1>
            <p className={`text-xl md:text-2xl max-w-3xl mx-auto ${theme === 'gold' ? 'text-amber-900' : 'text-slate-900'}`}>
              A journey of passion, craftsmanship, and timeless beauty that spans generations
            </p>
          </div>
        </div>
      </div>

      {/* Story Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {storySections.map((section, index) => (
          <div key={section.id} className={`mb-20 ${index % 2 === 0 ? '' : 'lg:flex-row-reverse'} lg:flex items-center gap-12`}>
            <div className="lg:w-1/2">
              <Card className={`jewelry-card-enhanced story-card ${theme === 'gold' ? 'bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200' : 'bg-gradient-to-br from-slate-50 to-gray-50 border-slate-200'}`}>
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-3 rounded-full icon-bounce ${theme === 'gold' ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-600'}`}>
                      {section.icon}
                    </div>
                    <div>
                      <h3 className={`text-3xl font-playfair font-bold ${theme === 'gold' ? 'text-amber-950' : 'text-slate-950'}`}>
                        {section.title}
                      </h3>
                      <p className={`text-lg ${theme === 'gold' ? 'text-amber-800' : 'text-slate-800'}`}>
                        {section.subtitle}
                      </p>
                    </div>
                  </div>
                  
                  <p className={`text-lg leading-relaxed mb-6 ${theme === 'gold' ? 'text-amber-950' : 'text-slate-900'}`}>
                    {section.content}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {section.highlights.map((highlight, idx) => (
                      <Badge 
                        key={idx}
                        variant="secondary" 
                        className={`${theme === 'gold' ? 'bg-amber-100 text-amber-800 border-amber-200' : 'bg-slate-100 text-slate-800 border-slate-200'}`}
                      >
                        {highlight}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="lg:w-1/2 mt-8 lg:mt-0">
              <div className="relative rounded-2xl overflow-hidden">
                {/* Simple Carousel Container */}
                <div className="relative h-80">
                  <div 
                    className="flex transition-transform duration-500 ease-in-out h-full"
                    style={{ transform: `translateX(-${currentImageIndexes[section.id] * 100}%)` }}
                  >
                    {section.images.map((image, imgIndex) => (
                      <div key={imgIndex} className="w-full h-full flex-shrink-0">
                        <img 
                          src={image} 
                          alt={`${section.title} - Image ${imgIndex + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  
                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 pointer-events-none ${
                    theme === 'gold' 
                      ? 'bg-gradient-to-t from-amber-900/20 to-transparent' 
                      : 'bg-gradient-to-t from-slate-900/20 to-transparent'
                  }`}></div>
                </div>

                {/* Simple Progress Dots */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {section.images.map((_, imgIndex) => (
                    <button
                      key={imgIndex}
                      onClick={() => setCurrentImageIndexes(prev => ({ ...prev, [section.id]: imgIndex }))}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        currentImageIndexes[section.id] === imgIndex
                          ? theme === 'gold' 
                            ? 'bg-amber-400 scale-110 shadow-lg' 
                            : 'bg-slate-400 scale-110 shadow-lg'
                          : 'bg-white/60 hover:bg-white/80'
                      }`}
                    />
                  ))}
                </div>

                {/* Image Counter */}
                <div className="absolute top-4 right-4">
                  <div className={`px-2 py-1 rounded-md backdrop-blur-sm text-xs font-medium ${
                    theme === 'gold' 
                      ? 'bg-amber-900/60 text-white border border-amber-700/30' 
                      : 'bg-slate-900/60 text-white border border-slate-700/30'
                  }`}>
                    {currentImageIndexes[section.id] + 1}/{section.images.length}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Achievements Section */}
      <div className={`py-20 ${theme === 'gold' ? 'bg-gradient-to-r from-amber-100 to-yellow-100' : 'bg-gradient-to-r from-slate-100 to-gray-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-playfair font-bold mb-4 ${theme === 'gold' ? 'text-amber-950' : 'text-slate-950'}`}>
              Our Achievements
            </h2>
            <p className={`text-xl ${theme === 'gold' ? 'text-amber-900' : 'text-slate-900'}`}>
              Numbers that speak of our commitment to excellence
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index} className={`text-center p-3 md:p-4 jewelry-card-enhanced achievement-card ${theme === 'gold' ? 'bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200' : 'bg-gradient-to-br from-slate-50 to-gray-50 border-slate-200'}`}>
                <CardContent className="p-0">
                  <div className={`inline-flex p-2.5 md:p-3 rounded-full mb-3 ${theme === 'gold' ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-600'}`}>
                    {achievement.icon}
                  </div>
                  <h3 className={`text-xl md:text-2xl font-bold mb-1.5 ${theme === 'gold' ? 'text-amber-950' : 'text-slate-950'}`}>
                    {achievement.title}
                  </h3>
                  <p className={`text-sm md:text-base ${theme === 'gold' ? 'text-amber-800' : 'text-slate-800'}`}>
                    {achievement.subtitle}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-playfair font-bold mb-4 ${theme === 'gold' ? 'text-amber-950' : 'text-slate-950'}`}>
              Our Values
            </h2>
            <p className={`text-xl ${theme === 'gold' ? 'text-amber-900' : 'text-slate-900'}`}>
              The principles that guide every piece we create
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className={`jewelry-card-enhanced ${theme === 'gold' ? 'bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200' : 'bg-gradient-to-br from-slate-50 to-gray-50 border-slate-200'}`}>
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${value.color === 'gold' ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-600'}`}>
                    <Star className="h-8 w-8" />
                  </div>
                  <h3 className={`text-xl font-bold mb-3 ${theme === 'gold' ? 'text-amber-950' : 'text-slate-950'}`}>
                    {value.title}
                  </h3>
                  <p className={`${theme === 'gold' ? 'text-amber-900' : 'text-slate-900'}`}>
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className={`py-20 ${theme === 'gold' ? 'bg-gradient-to-r from-amber-200 to-yellow-200' : 'bg-gradient-to-r from-slate-200 to-gray-200'}`}>
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className={`text-4xl md:text-5xl font-playfair font-bold mb-6 ${theme === 'gold' ? 'text-amber-950' : 'text-slate-950'}`}>
            Be Part of Our Story
          </h2>
          <p className={`text-xl mb-8 ${theme === 'gold' ? 'text-amber-900' : 'text-slate-900'}`}>
            Discover the beauty of authentic Indian jewelry and create your own story with our exquisite collections.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className={`story-button ${theme === 'gold' ? 'bg-amber-600 hover:bg-amber-700 text-white' : 'bg-slate-600 hover:bg-slate-700 text-white'} px-8 py-3 text-lg`}
            >
              Explore Collections
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className={`story-button ${theme === 'gold' ? 'border-amber-600 text-amber-600 hover:bg-amber-50' : 'border-slate-600 text-slate-600 hover:bg-slate-50'} px-8 py-3 text-lg`}
            >
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurStory;
```

### src/pages/Profile.tsx

```ts
import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Heart, Star, Trash2, User, Settings, BookOpen, Crown, LogOut } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

interface LikedProduct {
  id: string;
  name: string;
  category: string;
  metal_type: string;
  price_per_gram: number;
  weight_grams: number;
}

interface UserReview {
  id: string;
  rating: number;
  comment: string;
  created_at: string;
  products: {
    name: string;
  };
}

interface UserCustomDesign {
  id: string;
  design_type: string;
  material_preference: string | null;
  budget_range: string | null;
  description: string;
  special_requirements: string | null;
  contact_phone: string | null;
  preferred_contact_time: string | null;
  status: string;
  admin_notes: string | null;
  estimated_price: number | null;
  estimated_completion_date: string | null;
  created_at: string;
  updated_at: string;
}

const Profile = () => {
  const { user, signOut } = useAuth();
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();
  const [likedProducts, setLikedProducts] = useState<LikedProduct[]>([]);
  const [userReviews, setUserReviews] = useState<UserReview[]>([]);
  const [userCustomDesigns, setUserCustomDesigns] = useState<UserCustomDesign[]>([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '', productId: '' });
  const [products, setProducts] = useState<any[]>([]);
  const [profile, setProfile] = useState({ display_name: '', email: '' });
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (user) {
      fetchProfile();
      fetchLikedProducts();
      fetchUserReviews();
      fetchUserCustomDesigns();
      fetchProducts();
    }
  }, [user]);

  const fetchProfile = async () => {
    if (!user) return;
    
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', user.id)
        .single();
      
      if (error) {
        console.error('Error fetching profile:', error);
        // If profile doesn't exist, create a default one
        if (error.code === 'PGRST116') {
          await supabase
            .from('profiles')
            .insert({
              user_id: user.id,
              email: user.email || '',
              display_name: user.user_metadata?.display_name || user.email?.split('@')[0] || 'User'
            });
        }
        return;
      }
      
      if (data) {
        setProfile({
          display_name: data.display_name || '',
          email: data.email || ''
        });
      }
    } catch (error) {
      console.error('Profile fetch error:', error);
    }
  };

  const fetchLikedProducts = async () => {
    if (!user) return;
    
    const { data } = await supabase
      .from('likes')
      .select(`
        id,
        products (
          id,
          name,
          category,
          metal_type,
          price_per_gram,
          weight_grams
        )
      `)
      .eq('user_id', user.id);
    
    if (data) {
      setLikedProducts(data.map(like => like.products).filter(Boolean));
    }
  };

  const fetchUserReviews = async () => {
    if (!user) return;
    
    const { data } = await supabase
      .from('reviews')
      .select(`
        id,
        rating,
        comment,
        created_at,
        products (name)
      `)
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });
    
    if (data) {
      setUserReviews(data);
    }
  };

  const fetchUserCustomDesigns = async () => {
    if (!user) return;
    
    const { data } = await supabase
      .from('custom_design_requests')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });
    
    if (data) {
      setUserCustomDesigns(data as UserCustomDesign[]);
    }
  };

  const fetchProducts = async () => {
    const { data } = await supabase
      .from('products')
      .select('id, name, category, metal_type')
      .order('name');
    
    if (data) {
      setProducts(data);
    }
  };



  const removeLikedProduct = async (productId: string) => {
    if (!user) return;
    
    const { error } = await supabase
      .from('likes')
      .delete()
      .eq('user_id', user.id)
      .eq('product_id', productId);
    
    if (!error) {
      setLikedProducts(prev => prev.filter(p => p.id !== productId));
      toast({
        title: "Success",
        description: "Product removed from favorites",
      });
    }
  };

  const submitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newReview.productId) return;
    
    const { error } = await supabase
      .from('reviews')
      .insert({
        user_id: user.id,
        product_id: newReview.productId,
        rating: newReview.rating,
        comment: newReview.comment
      });
    
    if (!error) {
      toast({
        title: "Success",
        description: "Review submitted successfully",
      });
      setNewReview({ rating: 5, comment: '', productId: '' });
      fetchUserReviews();
    } else {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const deleteReview = async (reviewId: string) => {
    if (!user) return;
    
    const { error } = await supabase
      .from('reviews')
      .delete()
      .eq('id', reviewId)
      .eq('user_id', user.id);
    
    if (!error) {
      setUserReviews(prev => prev.filter(r => r.id !== reviewId));
      toast({
        title: "Success",
        description: "Review deleted successfully",
      });
    }
  };

  const handleSignOut = async () => {
    await signOut();
    toast({
      title: "Success",
      description: "Signed out successfully",
    });
  };

  if (!user) {
    return <div>Please sign in to view your profile.</div>;
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      

      
      <div className="relative container mx-auto px-4 pt-20 pb-20">
        <div className="max-w-6xl mx-auto">
          {/* Profile Header */}
          <div className="text-center mb-12">
            <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full mb-6 ${
              theme === 'gold' ? 'bg-yellow-500' : 'bg-gray-500'
            }`}>
              <User className="h-12 w-12 text-white" />
            </div>
            <h1 className={`text-4xl font-bold mb-2 ${
              theme === 'gold' ? 'text-yellow-600' : 'text-gray-600'
            }`}>
              Welcome, {profile.display_name || 'User'}
            </h1>
            <p className="text-gray-600 text-lg">Manage your jewelry collection and preferences</p>
          </div>
          
          {/* Profile Settings Card */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl font-bold text-gray-800">
                <div className={`p-2 rounded-lg ${
                  theme === 'gold' ? 'bg-yellow-500' : 'bg-gray-500'
                }`}>
                  <Settings className="h-6 w-6 text-white" />
                </div>
                Profile Settings
              </CardTitle>
              <CardDescription className="text-gray-600 text-base">
                Manage your account and customize your experience
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label className="text-sm font-semibold text-gray-700">Display Name</Label>
                  <Input 
                    value={profile.display_name} 
                    readOnly 
                    className="bg-gray-50 border-gray-200 py-3 cursor-not-allowed" 
                  />
                </div>
                <div className="space-y-3">
                  <Label className="text-sm font-semibold text-gray-700">Email Address</Label>
                  <Input 
                    value={profile.email} 
                    readOnly 
                    className="bg-gray-50 border-gray-200 py-3 cursor-not-allowed" 
                  />
                </div>
              </div>
              
              <div className="space-y-4">
                <Label className="text-sm font-semibold text-gray-700">Theme Preference</Label>
                <div className="flex gap-4">
                  <Button
                    variant={theme === 'gold' ? 'default' : 'outline'}
                    onClick={() => setTheme('gold')}
                    className={`px-6 py-3 rounded-lg font-medium ${
                      theme === 'gold' 
                        ? 'bg-yellow-500 text-white' 
                        : 'border-2 border-yellow-500 text-yellow-600'
                    }`}
                  >
                    <Crown className="h-4 w-4 mr-2" />
                    Gold Theme
                  </Button>
                  <Button
                    variant={theme === 'silver' ? 'default' : 'outline'}
                    onClick={() => setTheme('silver')}
                    className={`px-6 py-3 rounded-lg font-medium ${
                      theme === 'silver' 
                        ? 'bg-gray-500 text-white' 
                        : 'border-2 border-gray-500 text-gray-600'
                    }`}
                  >
                    <Crown className="h-4 w-4 mr-2" />
                    Silver Theme
                  </Button>
                </div>
              </div>
              
              <div className="pt-4 border-t border-gray-200">
                <Button 
                  onClick={handleSignOut} 
                  variant="destructive"
                  className="px-6 py-3 text-white rounded-lg font-medium"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Profile Tabs */}
          <Tabs defaultValue="favorites" className="w-full">
            <TabsList className={`grid w-full grid-cols-4 p-1 rounded-lg ${
              theme === 'gold' ? 'bg-yellow-50' : 'bg-gray-50'
            }`}>
              <TabsTrigger 
                value="favorites" 
                className={`font-medium ${
                  theme === 'gold' 
                    ? 'data-[state=active]:bg-yellow-500 data-[state=active]:text-white hover:bg-yellow-100' 
                    : 'data-[state=active]:bg-gray-500 data-[state=active]:text-white hover:bg-gray-100'
                }`}
              >
                <Heart className="h-4 w-4 mr-2" />
                Favorites
              </TabsTrigger>
              <TabsTrigger 
                value="reviews" 
                className={`font-medium ${
                  theme === 'gold' 
                    ? 'data-[state=active]:bg-yellow-500 data-[state=active]:text-white hover:bg-yellow-100' 
                    : 'data-[state=active]:bg-gray-500 data-[state=active]:text-white hover:bg-gray-100'
                }`}
              >
                <Star className="h-4 w-4 mr-2" />
                My Reviews
              </TabsTrigger>
              <TabsTrigger 
                value="custom-designs" 
                className={`font-medium ${
                  theme === 'gold' 
                    ? 'data-[state=active]:bg-yellow-500 data-[state=active]:text-white hover:bg-yellow-100' 
                    : 'data-[state=active]:bg-gray-500 data-[state=active]:text-white hover:bg-gray-100'
                }`}
              >
                <span className="text-sm mr-2">🎨</span>
                My Designs
              </TabsTrigger>
              <TabsTrigger 
                value="add-review" 
                className={`font-medium ${
                  theme === 'gold' 
                    ? 'data-[state=active]:bg-yellow-500 data-[state=active]:text-white hover:bg-yellow-100' 
                    : 'data-[state=active]:bg-gray-500 data-[state=active]:text-white hover:bg-gray-100'
                }`}
              >
                <BookOpen className="h-4 w-4 mr-2" />
                Add Review
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="favorites" className="mt-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-xl font-bold text-gray-800">
                    <div className={`p-2 rounded-lg ${
                      theme === 'gold' ? 'bg-yellow-500' : 'bg-gray-500'
                    }`}>
                      <Heart className="h-5 w-5 text-white" />
                    </div>
                    Favorite Products
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {likedProducts.length === 0 ? (
                    <div className="text-center py-12">
                      <Heart className="h-16 w-16 mx-auto text-gray-300 mb-4" />
                      <p className="text-gray-500 text-lg">No favorite products yet.</p>
                      <p className="text-gray-400 text-sm mt-2">Start browsing our collection to add favorites!</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {likedProducts.map((product) => (
                        <Card key={product.id}>
                          <CardContent className="p-6">
                            <h3 className="font-bold text-lg text-gray-800 mb-3">{product.name}</h3>
                            <div className="flex items-center gap-2 mb-4">
                              <Badge variant="secondary" className={`font-medium ${
                                theme === 'gold' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-700'
                              }`}>
                                {product.category}
                              </Badge>
                              <Badge variant="outline" className={`font-medium ${
                                theme === 'gold' ? 'border-yellow-300 text-yellow-700' : 'border-gray-300 text-gray-700'
                              }`}>
                                {product.metal_type}
                              </Badge>
                            </div>
                            <p className="text-xl font-bold text-gray-900 mb-4">
                              ₹{(product.price_per_gram * product.weight_grams).toLocaleString('en-IN')}
                            </p>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => removeLikedProduct(product.id)}
                              className="w-full"
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Remove from Favorites
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="reviews">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className={`h-5 w-5 ${
                      theme === 'gold' ? 'text-yellow-500' : 'text-gray-500'
                    }`} />
                    My Reviews
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {userReviews.length === 0 ? (
                    <p className="text-muted-foreground">No reviews yet.</p>
                  ) : (
                    <div className="space-y-4">
                      {userReviews.map((review) => (
                        <Card key={review.id} className={`${
                          theme === 'gold' ? 'border-yellow-200' : 'border-gray-200'
                        }`}>
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="font-semibold">{review.products.name}</h4>
                                <div className="flex items-center gap-1 mt-1">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`h-4 w-4 ${
                                        i < review.rating 
                                          ? (theme === 'gold' ? 'text-yellow-500 fill-current' : 'text-gray-500 fill-current')
                                          : 'text-gray-300'
                                      }`}
                                    />
                                  ))}
                                </div>
                                <p className="text-sm text-muted-foreground mt-2">{review.comment}</p>
                                <p className="text-xs text-muted-foreground mt-2">
                                  {new Date(review.created_at).toLocaleDateString('en-IN')}
                                </p>
                              </div>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => deleteReview(review.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="add-review">
              <Card>
                <CardHeader>
                  <CardTitle>Add New Review</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={submitReview} className="space-y-4">
                    <div>
                      <Label>Product</Label>
                      <select
                        className="w-full border rounded-md p-2"
                        value={newReview.productId}
                        onChange={(e) => setNewReview(prev => ({ ...prev, productId: e.target.value }))}
                        required
                      >
                        <option value="">Select a product</option>
                        {products.map((product) => (
                          <option key={product.id} value={product.id}>
                            {product.name} ({product.category} - {product.metal_type})
                          </option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <Label>Rating</Label>
                      <div className="flex gap-1 mt-2">
                        {[1, 2, 3, 4, 5].map((rating) => (
                          <button
                            key={rating}
                            type="button"
                            onClick={() => setNewReview(prev => ({ ...prev, rating }))}
                            className="p-1"
                          >
                            <Star
                              className={`h-6 w-6 ${
                                rating <= newReview.rating 
                                  ? (theme === 'gold' ? 'text-yellow-500 fill-current' : 'text-gray-500 fill-current')
                                  : 'text-gray-300'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <Label>Comment</Label>
                      <Textarea
                        placeholder="Write your review..."
                        value={newReview.comment}
                        onChange={(e) => setNewReview(prev => ({ ...prev, comment: e.target.value }))}
                        required
                      />
                    </div>
                    
                    <Button type="submit" className={`w-full ${
                      theme === 'gold' 
                        ? 'bg-yellow-500 hover:bg-yellow-600 text-white' 
                        : 'bg-gray-500 hover:bg-gray-600 text-white'
                    }`}>
                      Submit Review
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Custom Designs Tab */}
            <TabsContent value="custom-designs" className="mt-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-xl font-bold text-gray-800">
                    <span className="text-2xl">🎨</span>
                    My Custom Design Requests
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    Track the status of your custom jewelry design requests
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {userCustomDesigns.length === 0 ? (
                    <div className="text-center py-8">
                      <div className="text-6xl mb-4">💎</div>
                      <p className="text-gray-600 mb-4">No custom design requests yet</p>
                      <p className="text-sm text-gray-500 mb-6">Create your own unique jewelry design and let our craftsmen bring it to life!</p>
                      <Button 
                        onClick={() => window.location.href = '/custom-design'}
                        className={`${
                          theme === 'gold' 
                            ? 'bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600 text-white' 
                            : 'bg-gradient-to-r from-gray-500 to-slate-500 hover:from-gray-600 hover:to-slate-600 text-white'
                        } px-6 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-300`}
                      >
                        <span className="mr-2">🎨</span>
                        Create Your Design
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {userCustomDesigns.map((design) => (
                        <Card key={design.id} className={`transition-all duration-300 hover:shadow-lg ${
                          theme === 'gold'
                            ? 'bg-gradient-to-r from-amber-50/50 to-yellow-50/50 border-amber-200/60 hover:border-amber-300'
                            : 'bg-gradient-to-r from-slate-50/50 to-gray-50/50 border-slate-200/60 hover:border-slate-300'
                        }`}>
                          <CardHeader className="pb-3">
                            <div className="flex items-start justify-between">
                              <div>
                                <CardTitle className={`text-lg flex items-center gap-2 ${
                                  theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                                }`}>
                                  <span className="text-2xl">
                                    {design.design_type === 'ring' ? '💍' :
                                     design.design_type === 'necklace' ? '📿' :
                                     design.design_type === 'earrings' ? '👂' :
                                     design.design_type === 'bracelet' ? '💫' :
                                     design.design_type === 'pendant' ? '✨' : '🎨'}
                                  </span>
                                  {design.design_type.charAt(0).toUpperCase() + design.design_type.slice(1)} Design
                                </CardTitle>
                                <div className="flex items-center gap-4 mt-2 text-sm">
                                  <span className={`${
                                    theme === 'gold' ? 'text-amber-600' : 'text-slate-600'
                                  }`}>
                                    📅 Submitted: {new Date(design.created_at).toLocaleDateString()}
                                  </span>
                                  {design.estimated_completion_date && (
                                    <span className={`${
                                      theme === 'gold' ? 'text-amber-600' : 'text-slate-600'
                                    }`}>
                                      🎯 Expected: {new Date(design.estimated_completion_date).toLocaleDateString()}
                                    </span>
                                  )}
                                </div>
                              </div>
                              <div className="flex flex-col items-end gap-2">
                                <Badge className={`${
                                  design.status === 'pending' ? 'bg-yellow-100 text-yellow-800 border-yellow-300' :
                                  design.status === 'in_review' ? 'bg-blue-100 text-blue-800 border-blue-300' :
                                  design.status === 'approved' ? 'bg-green-100 text-green-800 border-green-300' :
                                  design.status === 'in_progress' ? 'bg-purple-100 text-purple-800 border-purple-300' :
                                  design.status === 'completed' ? 'bg-emerald-100 text-emerald-800 border-emerald-300' :
                                  'bg-red-100 text-red-800 border-red-300'
                                } px-3 py-1 font-semibold`}>
                                  {design.status === 'pending' ? '⏰ Pending Review' :
                                   design.status === 'in_review' ? '👀 Under Review' :
                                   design.status === 'approved' ? '✅ Approved' :
                                   design.status === 'in_progress' ? '🔨 In Progress' :
                                   design.status === 'completed' ? '🎉 Completed' :
                                   '❌ Cancelled'}
                                </Badge>
                                {design.estimated_price && (
                                  <span className={`text-sm font-semibold ${
                                    theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
                                  }`}>
                                    💰 Est: ₹{design.estimated_price.toLocaleString()}
                                  </span>
                                )}
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div>
                              <Label className={`text-sm font-semibold ${
                                theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
                              }`}>Your Design Description:</Label>
                              <p className={`text-sm mt-1 p-3 rounded-lg ${
                                theme === 'gold' ? 'bg-amber-50 text-amber-800' : 'bg-slate-50 text-slate-800'
                              }`}>{design.description}</p>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                              {design.material_preference && (
                                <div>
                                  <span className={`font-semibold ${
                                    theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
                                  }`}>Material: </span>
                                  <span className={`${
                                    theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                                  }`}>{design.material_preference}</span>
                                </div>
                              )}
                              {design.budget_range && (
                                <div>
                                  <span className={`font-semibold ${
                                    theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
                                  }`}>Budget: </span>
                                  <span className={`${
                                    theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                                  }`}>{design.budget_range}</span>
                                </div>
                              )}
                              {design.contact_phone && (
                                <div>
                                  <span className={`font-semibold ${
                                    theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
                                  }`}>Phone: </span>
                                  <span className={`${
                                    theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                                  }`}>{design.contact_phone}</span>
                                </div>
                              )}
                              {design.preferred_contact_time && (
                                <div>
                                  <span className={`font-semibold ${
                                    theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
                                  }`}>Contact Time: </span>
                                  <span className={`${
                                    theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                                  }`}>{design.preferred_contact_time}</span>
                                </div>
                              )}
                            </div>

                            {design.special_requirements && (
                              <div>
                                <Label className={`text-sm font-semibold ${
                                  theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
                                }`}>Special Requirements:</Label>
                                <p className={`text-sm mt-1 p-2 rounded ${
                                  theme === 'gold' ? 'bg-amber-50/50 text-amber-800' : 'bg-slate-50/50 text-slate-800'
                                }`}>{design.special_requirements}</p>
                              </div>
                            )}

                            {design.admin_notes && (
                              <div className={`p-3 rounded-lg ${
                                theme === 'gold' ? 'bg-gradient-to-r from-amber-100 to-yellow-100 border border-amber-200' : 'bg-gradient-to-r from-slate-100 to-gray-100 border border-slate-200'
                              }`}>
                                <Label className={`text-sm font-semibold flex items-center gap-2 ${
                                  theme === 'gold' ? 'text-amber-700' : 'text-slate-700'
                                }`}>
                                  💬 Message from our team:
                                </Label>
                                <p className={`text-sm mt-2 ${
                                  theme === 'gold' ? 'text-amber-800' : 'text-slate-800'
                                }`}>{design.admin_notes}</p>
                              </div>
                            )}

                            {design.status === 'pending' && (
                              <div className={`text-center p-4 rounded-lg ${
                                theme === 'gold' ? 'bg-yellow-50 border border-yellow-200' : 'bg-gray-50 border border-gray-200'
                              }`}>
                                <p className={`text-sm ${
                                  theme === 'gold' ? 'text-yellow-800' : 'text-gray-800'
                                }`}>
                                  ⏳ Your design request is being reviewed. We'll contact you within 24 hours!
                                </p>
                              </div>
                            )}

                            {design.status === 'completed' && (
                              <div className="text-center p-4 rounded-lg bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200">
                                <p className="text-sm text-emerald-800">
                                  🎉 Congratulations! Your custom design has been completed. Please contact us to arrange pickup or delivery.
                                </p>
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      ))}
                      
                      <div className="text-center pt-4">
                        <Button 
                          onClick={() => window.location.href = '/custom-design'}
                          variant="outline"
                          className={`${
                            theme === 'gold' 
                              ? 'border-amber-400 text-amber-700 hover:bg-amber-50' 
                              : 'border-slate-400 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span className="mr-2">➕</span>
                          Create Another Design
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

          </Tabs>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Profile;
```

### src/pages/Rings.tsx

```ts
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, Star, ShoppingCart, Plus } from 'lucide-react';
import Navigation from '@/components/Navigation';
import ProductReviews from '@/components/ProductReviews';
import { useToast } from '@/hooks/use-toast';

interface Product {
  id: string;
  name: string;
  description: string;
  category: 'rings' | 'necklaces' | 'earrings';
  metal_type: 'gold' | 'silver';
  price_per_gram: number;
  weight_grams: number;
  image_url?: string;
  is_featured: boolean;
}

interface Review {
  rating: number;
  comment: string;
  product_id: string;
  profiles: {
    display_name: string;
  } | null;
}

const Rings = () => {
  const { user } = useAuth();
  const { theme } = useTheme();
  const { addToCart } = useCart();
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
    
    // Set up real-time subscription for pricing settings
    const pricingSubscription = supabase
      .channel('rings_pricing_changes')
      .on(
        'postgres_changes',
        { 
          event: '*', 
          schema: 'public', 
          table: 'pricing_settings' 
        },
        (payload) => {
          console.log('🚀 Pricing settings updated in rings:', payload);
          
          // Update pricing settings state
          if (payload.eventType === 'INSERT') {
            setPricingSettings(prev => [...prev, payload.new]);
          } else if (payload.eventType === 'UPDATE') {
            setPricingSettings(prev => 
              prev.map(setting => 
                setting.id === payload.new.id ? payload.new : setting
              )
            );
            
            // If metal rate was updated, update product prices
            if (payload.new?.setting_name?.includes('_rate_per_gram')) {
              updateProductPrices(payload.new.setting_name, payload.new.setting_value);
              
              const metalType = payload.new.setting_name.replace('_rate_per_gram', '');
              toast({
                title: "💰 Metal Rates Updated!",
                description: `${metalType.charAt(0).toUpperCase() + metalType.slice(1)} rate updated to ₹${payload.new.setting_value}/gram - Ring prices automatically updated!`,
                duration: 6000,
              });
            }
          } else if (payload.eventType === 'DELETE') {
            setPricingSettings(prev => 
              prev.filter(setting => setting.id !== payload.old.id)
            );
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

  const fetchPricingSettings = async () => {
    try {
      const { data } = await supabase.from('pricing_settings').select('*');
      if (data) setPricingSettings(data);
    } catch (error) {
      console.error('Error fetching pricing settings:', error);
    }
  };

  const getMetalRate = (metalType: 'gold' | 'silver'): number => {
    const settingName = `${metalType}_rate_per_gram`;
    const setting = pricingSettings.find(s => s.setting_name === settingName);
    return setting?.setting_value || 0;
  };

  const getPricingSetting = (settingName: string): number => {
    const setting = pricingSettings.find(s => s.setting_name === settingName);
    return setting?.setting_value || 0;
  };

  const calculateDiscountedPrice = (originalPrice: number, metalType: 'gold' | 'silver') => {
    const regularDiscount = getPricingSetting('regular_discount_rate');
    const specialDiscount = getPricingSetting('special_discount_rate');
    
    const regularDiscountAmount = (originalPrice * regularDiscount) / 100;
    const specialDiscountAmount = (originalPrice * specialDiscount) / 100;
    const totalDiscountAmount = regularDiscountAmount + specialDiscountAmount;
    
    const finalPrice = originalPrice - totalDiscountAmount;
    
    return {
      originalPrice,
      regularDiscount,
      specialDiscount,
      regularDiscountAmount,
      specialDiscountAmount,
      totalDiscountAmount,
      finalPrice: Math.max(finalPrice, 0) // Ensure price doesn't go negative
    };
  };

  const updateProductPrices = async (settingName: string, newRate: number) => {
    if (!settingName.includes('_rate_per_gram')) return;
    
    const metalType = settingName.replace('_rate_per_gram', '') as 'gold' | 'silver';
    
    try {
      // Update all ring products of this metal type
      const { error } = await supabase
        .from('products')
        .update({ price_per_gram: newRate })
        .eq('category', 'rings')
        .eq('metal_type', metalType);
      
      if (!error) {
        // Update local state
        setProducts(prev => 
          prev.map(product => 
            product.metal_type === metalType 
              ? { ...product, price_per_gram: newRate }
              : product
          )
        );
      }
    } catch (error) {
      console.error('Error updating product prices:', error);
    }
  };

  const addRingCollection = async () => {
    if (!user || !isAdmin) {
      toast({
        title: "Access Denied",
        description: "You must be logged in as an admin to add ring collections",
        variant: "destructive",
      });
      return;
    }
    
    // Sample ring collection - 5 gold + 5 silver
    const ringCollection = [
      // Gold Rings
      {
        name: "Royal Gold Diamond Ring",
        description: "Elegant 18k gold ring featuring a brilliant cut diamond centerpiece with intricate detailing and traditional craftsmanship",
        category: "rings" as const,
        metal_type: "gold" as const,
        weight_grams: 4.5,
        image_url: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400",
        is_featured: true
      },
      {
        name: "Vintage Gold Signet Ring",
        description: "Classic men's gold signet ring with engraved family crest design and polished finish",
        category: "rings" as const,
        metal_type: "gold" as const,
        weight_grams: 8.7,
        image_url: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400",
        is_featured: false
      },
      {
        name: "Gold Engagement Ring",
        description: "Stunning gold engagement ring with solitaire setting and brilliant cut diamond",
        category: "rings" as const,
        metal_type: "gold" as const,
        weight_grams: 3.2,
        image_url: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400",
        is_featured: true
      },
      {
        name: "Gold Band Ring",
        description: "Simple yet elegant gold band ring perfect for wedding or everyday wear",
        category: "rings" as const,
        metal_type: "gold" as const,
        weight_grams: 5.1,
        image_url: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400",
        is_featured: false
      },
      {
        name: "Gold Statement Ring",
        description: "Bold and beautiful gold statement ring with geometric patterns and contemporary design",
        category: "rings" as const,
        metal_type: "gold" as const,
        weight_grams: 6.8,
        image_url: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400",
        is_featured: true
      },
      
      // Silver Rings
      {
        name: "Sterling Silver Rose Ring",
        description: "Exquisite sterling silver ring featuring a detailed rose design with oxidized finish",
        category: "rings" as const,
        metal_type: "silver" as const,
        weight_grams: 5.2,
        image_url: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=400",
        is_featured: false
      },
      {
        name: "Antique Silver Band Ring",
        description: "Vintage-inspired silver band ring with intricate floral engravings and aged patina",
        category: "rings" as const,
        metal_type: "silver" as const,
        weight_grams: 6.3,
        image_url: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400",
        is_featured: false
      },
      {
        name: "Silver Celtic Ring",
        description: "Traditional Celtic design silver ring with intricate knotwork and symbolic patterns",
        category: "rings" as const,
        metal_type: "silver" as const,
        weight_grams: 4.9,
        image_url: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400",
        is_featured: true
      },
      {
        name: "Silver Promise Ring",
        description: "Delicate silver promise ring with heart motif and romantic engraving",
        category: "rings" as const,
        metal_type: "silver" as const,
        weight_grams: 3.1,
        image_url: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=400",
        is_featured: false
      },
      {
        name: "Silver Stackable Ring Set",
        description: "Set of three stackable silver rings with different textures and finishes",
        category: "rings" as const,
        metal_type: "silver" as const,
        weight_grams: 7.8,
        image_url: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=400",
        is_featured: true
      }
    ];

    try {
      // Get current metal rates from pricing_settings
      const { data: pricingSettings } = await supabase
        .from('pricing_settings')
        .select('*')
        .in('setting_name', ['gold_rate_per_gram', 'silver_rate_per_gram']);
      
      if (!pricingSettings || pricingSettings.length === 0) {
        toast({
          title: "Error",
          description: "Please set metal rates first in the Admin panel",
          variant: "destructive",
        });
        return;
      }
      
      const goldRateSetting = pricingSettings.find(setting => setting.setting_name === 'gold_rate_per_gram');
      const silverRateSetting = pricingSettings.find(setting => setting.setting_name === 'silver_rate_per_gram');
      
      if (!goldRateSetting || !silverRateSetting) {
        toast({
          title: "Error",
          description: "Both gold and silver rates are required",
          variant: "destructive",
        });
        return;
      }

      // Prepare products with current rates
      const productsToInsert = ringCollection.map(product => ({
        ...product,
        price_per_gram: product.metal_type === 'gold' ? goldRateSetting.setting_value : silverRateSetting.setting_value
      }));

      const { error } = await supabase
        .from('products')
        .insert(productsToInsert);
      
      if (error) throw error;
      
      toast({
        title: "🎉 Ring Collection Added!",
        description: `Successfully added ${ringCollection.length} rings (5 gold + 5 silver) to your collection`,
        duration: 6000,
      });
      
      await fetchProducts();
    } catch (error: any) {
      console.error('Error adding ring collection:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to add ring collection",
        variant: "destructive",
      });
    }
  };

  const fetchProducts = async () => {
    const { data } = await supabase
      .from('products')
      .select('*')
      .eq('category', 'rings')
      .order('is_featured', { ascending: false })
      .order('name');
    
    if (data) {
      // Type assertion to ensure compatibility with our Product interface
      const typedProducts = data.map(product => ({
        ...product,
        category: product.category as 'rings' | 'necklaces' | 'earrings',
        metal_type: product.metal_type as 'gold' | 'silver'
      }));
      setProducts(typedProducts);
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
    const { data, error } = await supabase
      .from('reviews')
      .select(`
        rating,
        comment,
        product_id
      `)
      .order('created_at', { ascending: false });
    
    if (data && !error) {
      const reviewsByProduct = data.reduce((acc, review) => {
        if (!acc[review.product_id]) {
          acc[review.product_id] = [];
        }
        // Create a simplified review object
        const reviewData: Review = {
          rating: review.rating,
          comment: review.comment,
          product_id: review.product_id,
          profiles: { display_name: 'Anonymous' }
        };
        acc[review.product_id].push(reviewData);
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

  const handleAddToCart = async (productId: string) => {
    await addToCart(productId, 1);
  };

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
          <h1 className="text-4xl font-playfair font-bold text-foreground mb-4">
            Rings Collection
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our exquisite collection of handcrafted rings in gold and silver
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-8">
          <div className="flex gap-4">
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              onClick={() => setFilter('all')}
              className={`${
                filter === 'all' 
                  ? 'bg-amber-600 hover:bg-amber-700 text-white border-amber-600' 
                  : 'bg-white hover:bg-amber-50 text-amber-700 border-amber-300'
              }`}
            >
              All Rings
            </Button>
            <Button
              variant={filter === 'gold' ? 'default' : 'outline'}
              onClick={() => setFilter('gold')}
              className={`${
                filter === 'gold' 
                  ? 'bg-amber-600 hover:bg-amber-700 text-white border-amber-600' 
                  : 'bg-white hover:bg-amber-50 text-amber-700 border-amber-300'
              }`}
            >
              Gold Rings
            </Button>
            <Button
              variant={filter === 'silver' ? 'default' : 'outline'}
              onClick={() => setFilter('silver')}
              className={`${
                filter === 'silver' 
                  ? 'bg-amber-600 hover:bg-amber-700 text-white border-amber-600' 
                  : 'bg-white hover:bg-amber-50 text-amber-700 border-amber-300'
              }`}
            >
              Silver Rings
            </Button>
          </div>
          
          {/* Admin Add Collection Button */}
          {isAdmin && products.length === 0 && (
            <Button
              onClick={addRingCollection}
              className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Ring Collection (5 Gold + 5 Silver)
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
                className="jewelry-card-enhanced group"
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
                        <div className={`${theme === 'gold' ? 'text-gold-text' : 'text-slate-600'} text-4xl`}>💍</div>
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
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleAddToCart(product.id);
                        }}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 ${
                          theme === 'gold' 
                            ? 'text-amber-600 bg-white/90 hover:bg-amber-50' 
                            : 'text-slate-600 bg-white/90 hover:bg-slate-50'
                        } shadow-lg border border-white/20 cursor-pointer`}
                        title="Add to Cart"
                      >
                        <ShoppingCart className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className={`font-semibold ${theme === 'gold' ? 'text-gold-text' : 'text-slate-800'}`}>{product.name}</h3>
                    <p className={`text-sm ${theme === 'gold' ? 'text-gold-text/70' : 'text-slate-600'}`}>{product.description}</p>
                    
                    <div className="flex gap-2">
                      <Badge 
                        variant="secondary" 
                        className={`${
                          product.metal_type === 'gold' 
                            ? theme === 'gold' 
                              ? 'bg-gold/20 text-gold-dark' 
                              : 'bg-yellow-100 text-yellow-800'
                            : theme === 'gold'
                              ? 'bg-gold/10 text-gold-text'
                              : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {product.metal_type}
                      </Badge>
                      {product.is_featured && (
                        <Badge variant="default" className={theme === 'gold' ? 'bg-gold text-white' : 'bg-slate-600 text-white'}>
                          Featured
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {averageRating > 0 && (
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className={`text-sm ${theme === 'gold' ? 'text-gold-text' : 'text-slate-600'}`}>
                            {averageRating.toFixed(1)} ({reviewCount})
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <div className={`pt-4 border-t ${theme === 'gold' ? 'border-gold/20' : 'border-slate-200'}`}>
                      <div className={`text-sm ${theme === 'gold' ? 'text-gold-text/70' : 'text-slate-500'} mb-2`}>
                        Weight: {product.weight_grams}g • ₹{product.price_per_gram}/gram
                      </div>
                      
                      {(() => {
                        const pricing = calculateDiscountedPrice(product.price_per_gram * product.weight_grams, product.metal_type);
                        const hasDiscounts = pricing.regularDiscount > 0 || pricing.specialDiscount > 0;
                        
                        return (
                          <div className="space-y-2 mb-4">
                            {/* Original Price */}
                            {hasDiscounts && (
                              <div className="flex items-center justify-between">
                                <span className={`text-sm ${theme === 'gold' ? 'text-gold-text/60' : 'text-slate-500'}`}>Original Price:</span>
                                <span className={`text-sm line-through ${theme === 'gold' ? 'text-gold-text/60' : 'text-slate-500'}`}>
                                  ₹{pricing.originalPrice.toLocaleString('en-IN')}
                                </span>
                              </div>
                            )}
                            
                            {/* Regular Discount */}
                            {pricing.regularDiscount > 0 && (
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-green-600">Regular Discount ({pricing.regularDiscount}%):</span>
                                <span className="text-sm text-green-600 font-medium">
                                  -₹{pricing.regularDiscountAmount.toLocaleString('en-IN')}
                                </span>
                              </div>
                            )}
                            
                            {/* Special Discount */}
                            {pricing.specialDiscount > 0 && (
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-red-600">Special Discount ({pricing.specialDiscount}%):</span>
                                <span className="text-sm text-red-600 font-medium">
                                  -₹{pricing.specialDiscountAmount.toLocaleString('en-IN')}
                                </span>
                              </div>
                            )}
                            
                            {/* Final Price */}
                            <div className={`flex items-center justify-between pt-2 border-t ${theme === 'gold' ? 'border-gold/20' : 'border-slate-200'}`}>
                              <span className={`font-semibold ${theme === 'gold' ? 'text-gold-text' : 'text-slate-800'}`}>
                                {hasDiscounts ? 'Final Price:' : 'Price:'}
                              </span>
                              <div className="text-right">
                                <div className={`text-lg font-bold ${hasDiscounts ? 'text-green-600' : theme === 'gold' ? 'text-gold-text' : 'text-slate-800'}`}>
                                  ₹{pricing.finalPrice.toLocaleString('en-IN')}
                                </div>
                                {hasDiscounts && (
                                  <div className="text-xs text-green-600">
                                    You save ₹{pricing.totalDiscountAmount.toLocaleString('en-IN')}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className={theme === 'gold' ? 'text-gold-text/70' : 'text-slate-500'}>No rings found for the selected filter.</p>
            {isAdmin && products.length === 0 && (
              <div className="mt-6">
                <Button
                  onClick={addRingCollection}
                  className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2 mx-auto"
                >
                  <Plus className="h-4 w-4" />
                  Add Ring Collection (5 Gold + 5 Silver)
                </Button>
                <p className={`text-sm mt-2 ${theme === 'gold' ? 'text-gold-text/60' : 'text-slate-400'}`}>
                  Add a sample ring collection to get started
                </p>
              </div>
            )}
          </div>
        )}

        {/* Reviews Section */}
        {filteredProducts.length > 0 && (
          <div className="mt-12">
            <ProductReviews 
              productId={filteredProducts[0].id} 
              productName={filteredProducts[0].name}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Rings;
```

### src/utils/adminSetup.ts

```ts
import { supabase } from '@/integrations/supabase/client';

export const setupAdminUser = async (email: string, password: string, displayName: string) => {
  try {
    // First, sign up the user
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          display_name: displayName
        }
      }
    });

    if (authError) {
      throw authError;
    }

    if (authData.user) {
      // Wait a moment for the profile to be created by the trigger
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Update the user role to admin
      const { error: roleError } = await supabase
        .from('user_roles')
        .update({ role: 'admin' })
        .eq('user_id', authData.user.id);

      if (roleError) {
        console.error('Error setting admin role:', roleError);
        return { success: false, error: roleError };
      }

      return { success: true, user: authData.user };
    }

    return { success: false, error: new Error('User creation failed') };
  } catch (error) {
    console.error('Admin setup error:', error);
    return { success: false, error };
  }
};

export const checkIfAdminExists = async () => {
  try {
    const { data, error } = await supabase
      .from('user_roles')
      .select('user_id')
      .eq('role', 'admin')
      .limit(1);

    if (error) {
      throw error;
    }

    return { exists: data && data.length > 0, error: null };
  } catch (error) {
    return { exists: false, error };
  }
};

```

### src/utils/databaseSetup.ts

```ts
import { supabase } from '@/integrations/supabase/client';

export const testCustomDesignTable = async () => {
  try {
    console.log('🧪 Testing custom_design_requests table...');
    
    const { data, error } = await supabase
      .from('custom_design_requests')
      .select('id')
      .limit(1);
    
    if (error) {
      if (error.code === 'PGRST116' || error.message.includes('does not exist')) {
        console.log('❌ Table does not exist');
        return { exists: false, error: 'TABLE_NOT_EXISTS' };
      }
      console.log('❌ Permission or other error:', error);
      return { exists: false, error: error.message };
    }
    
    console.log('✅ Table exists and accessible');
    return { exists: true, error: null };
  } catch (error) {
    console.error('Test error:', error);
    return { exists: false, error: 'UNKNOWN_ERROR' };
  }
};

export const getSetupInstructions = () => {
  return `
🛠️  MANUAL DATABASE SETUP REQUIRED

The custom_design_requests table doesn't exist yet. Follow these steps:

📋 STEP 1: Open Supabase Dashboard
1. Go to: https://supabase.com/dashboard
2. Select your project: Gleam-Heaven  
3. Click "SQL Editor" in the left sidebar

📋 STEP 2: Copy and Run This SQL
Copy this ENTIRE SQL block and run it:

----------------------------------------
-- CREATE CUSTOM DESIGN REQUESTS TABLE
CREATE TABLE IF NOT EXISTS public.custom_design_requests (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  design_type text NOT NULL,
  material_preference text,
  budget_range text,
  description text NOT NULL,
  special_requirements text,
  contact_phone text,
  preferred_contact_time text,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'in_review', 'approved', 'in_progress', 'completed', 'cancelled')),
  admin_notes text,
  estimated_price decimal(10,2),
  estimated_completion_date date,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ENABLE SECURITY
ALTER TABLE public.custom_design_requests ENABLE ROW LEVEL SECURITY;

-- DROP EXISTING POLICIES (if they exist)
DROP POLICY IF EXISTS "Users can view own requests" ON public.custom_design_requests;
DROP POLICY IF EXISTS "Users can create requests" ON public.custom_design_requests;
DROP POLICY IF EXISTS "Admins view all" ON public.custom_design_requests;
DROP POLICY IF EXISTS "Admins update all" ON public.custom_design_requests;

-- POLICIES FOR USERS
CREATE POLICY "Users can view own requests" 
ON public.custom_design_requests FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can create requests" 
ON public.custom_design_requests FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- POLICIES FOR ADMINS (requires user_roles table)
CREATE POLICY "Admins view all" 
ON public.custom_design_requests FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_id = auth.uid() AND role = 'admin'
  )
);

CREATE POLICY "Admins update all" 
ON public.custom_design_requests FOR UPDATE 
USING (
  EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_id = auth.uid() AND role = 'admin'
  )
);

-- ADD AVATAR SUPPORT TO PROFILES TABLE
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS avatar_url text;

-- Update RLS policies to allow avatar access
DROP POLICY IF EXISTS "Users can view profile display names" ON public.profiles;
CREATE POLICY "Users can view profile display names" 
ON public.profiles FOR SELECT 
USING (display_name IS NOT NULL OR avatar_url IS NOT NULL);

-- Grant permissions for avatar_url access
GRANT SELECT (display_name, user_id, avatar_url, email) ON public.profiles TO authenticated;
GRANT SELECT (display_name, user_id, avatar_url, email) ON public.profiles TO anon;
----------------------------------------

📋 STEP 3: Verify Setup
1. Click "Run" button in SQL Editor
2. You should see "Success. No rows returned"
3. Go to "Table Editor" and verify "custom_design_requests" table exists
4. Refresh your jewelry website

🎉 After this, customers can submit design requests and admins can view them!
  `;
};
```

### src/vite-env.d.ts

```ts
/// <reference types="vite/client" />

```

### tailwind.config.ts

```ts
import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        // Luxury jewelry colors
        gold: {
          DEFAULT: "hsl(var(--gold))",
          light: "hsl(var(--gold-light))",
          dark: "hsl(var(--gold-dark))",
          accent: "hsl(var(--gold-accent))",
          bg: "hsl(var(--gold-bg))",
          text: "hsl(var(--gold-text))",
        },
        navy: {
          DEFAULT: "hsl(var(--navy))",
          light: "hsl(var(--navy-light))",
        },
        cream: "hsl(var(--cream))",
        pearl: "hsl(var(--pearl))",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

```

### tsconfig.app.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",

    /* Linting */
    "strict": false,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noImplicitAny": false,
    "noFallthroughCasesInSwitch": false,

    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"]
}

```

### tsconfig.json

```json
{
  "files": [],
  "references": [{ "path": "./tsconfig.app.json" }, { "path": "./tsconfig.node.json" }],
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    },
    "noImplicitAny": false,
    "noUnusedParameters": false,
    "skipLibCheck": true,
    "allowJs": true,
    "noUnusedLocals": false,
    "strictNullChecks": false
  }
}

```

### tsconfig.node.json

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2023"],
    "module": "ESNext",
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,

    /* Linting */
    "strict": true,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["vite.config.ts"]
}

```

### vite.config.ts

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));

```

## Backend / Database

### add_discount_rates.sql

```sql
-- Add regular and special discount rates to pricing_settings
INSERT INTO public.pricing_settings (setting_name, setting_value, setting_type, description) VALUES
('regular_discount_rate', 10.0, 'percentage', 'Regular discount percentage applied to all products'),
('special_discount_rate', 5.0, 'percentage', 'Special discount percentage for promotional offers')
ON CONFLICT (setting_name) DO UPDATE SET
setting_value = EXCLUDED.setting_value,
updated_at = timezone('utc'::text, now());
```

### add_metal_rates.sql

```sql
-- Manual insertion of gold and silver rates
-- Run this in your Supabase dashboard SQL editor

INSERT INTO public.pricing_settings (setting_name, setting_value, setting_type, description) VALUES
('gold_rate_per_gram', 5500.0, 'flat_rate', 'Current gold rate per gram in rupees'),
('silver_rate_per_gram', 80.0, 'flat_rate', 'Current silver rate per gram in rupees')
ON CONFLICT (setting_name) DO UPDATE SET
setting_value = EXCLUDED.setting_value,
updated_at = timezone('utc'::text, now());
```

### check_current_rates.sql

```sql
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
```

### fix_old_product_rates_now.sql

```sql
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
```

### MANUAL_AUTH_FIX.sql

```sql
-- MANUAL FIX FOR AUTHENTICATION AND PROFILE ACCESS ISSUES
-- Execute this script in Supabase SQL Editor to fix 406 and 400 errors

-- ===== STEP 1: FIX PROFILES RLS POLICIES =====
-- Drop existing restrictive policies
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON public.profiles;

-- Create new, more permissive policies for profiles
CREATE POLICY "Users can view their own profile" 
ON public.profiles 
FOR SELECT 
USING (auth.uid() = user_id);

-- CRITICAL: This policy allows anyone to read display names for reviews/comments
CREATE POLICY "Anyone can view profile display names for reviews" 
ON public.profiles 
FOR SELECT 
USING (true);

CREATE POLICY "Users can update their own profile" 
ON public.profiles 
FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile" 
ON public.profiles 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- ===== STEP 2: IMPROVE USER CREATION FUNCTION =====
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Insert profile with better error handling and conflict resolution
  INSERT INTO public.profiles (user_id, email, display_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'display_name', split_part(NEW.email, '@', 1), 'User')
  )
  ON CONFLICT (user_id) DO UPDATE SET
    email = EXCLUDED.email,
    display_name = CASE 
      WHEN profiles.display_name IS NULL OR profiles.display_name = '' 
      THEN EXCLUDED.display_name 
      ELSE profiles.display_name 
    END;
  
  -- Insert user role with conflict resolution
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'user')
  ON CONFLICT (user_id, role) DO NOTHING;
  
  RETURN NEW;
END;
$$;

-- ===== STEP 3: ADD PERFORMANCE INDEXES =====
CREATE INDEX IF NOT EXISTS idx_profiles_display_name ON public.profiles(display_name);
CREATE INDEX IF NOT EXISTS idx_profiles_user_id ON public.profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_reviews_user_id ON public.reviews(user_id);
CREATE INDEX IF NOT EXISTS idx_reviews_product_id ON public.reviews(product_id);

-- ===== STEP 4: GRANT PROPER PERMISSIONS =====
-- Allow authenticated users to read profiles
GRANT SELECT ON public.profiles TO authenticated;
GRANT INSERT, UPDATE ON public.profiles TO authenticated;

-- Allow anonymous users to read profile display names (for reviews)
GRANT SELECT (display_name, user_id) ON public.profiles TO anon;

-- ===== STEP 5: FIX AUTH CONFIGURATION =====
-- Update auth configuration to be more permissive
-- Note: This would typically be done in the Supabase dashboard under Authentication settings

-- ===== STEP 6: VERIFICATION QUERIES =====
-- Run these to verify the fixes work:

-- Test profile display name access (should work for all users)
-- SELECT display_name FROM public.profiles LIMIT 5;

-- Test reviews with profile data (should work without 406 errors)
-- SELECT r.id, r.rating, r.comment, p.display_name 
-- FROM public.reviews r 
-- LEFT JOIN public.profiles p ON r.user_id = p.user_id 
-- LIMIT 5;

-- ===== IMPORTANT NOTES =====
/*
1. After running this script, restart your application
2. Clear browser cache and localStorage 
3. Try signing up/in again
4. The 406 errors should be resolved
5. Profile display names should show in reviews/comments
6. If issues persist, check Supabase dashboard Auth settings:
   - Confirm email disabled (for testing)
   - Auto-confirm users enabled (for development)
   - Email redirect URLs properly configured
*/
```

### supabase_cart_setup.sql

```sql
-- Run this SQL in your Supabase SQL Editor to create the cart table

-- Create cart table
CREATE TABLE IF NOT EXISTS public.cart (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, product_id)
);

-- Enable RLS on cart table
ALTER TABLE public.cart ENABLE ROW LEVEL SECURITY;

-- RLS Policies for cart
CREATE POLICY IF NOT EXISTS "Users can view their own cart" 
ON public.cart 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY IF NOT EXISTS "Users can manage their own cart" 
ON public.cart 
FOR ALL 
USING (auth.uid() = user_id);

-- Create function to update cart timestamps if it doesn't exist
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for cart timestamp updates
DROP TRIGGER IF EXISTS update_cart_updated_at ON public.cart;
CREATE TRIGGER update_cart_updated_at
  BEFORE UPDATE ON public.cart
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Fix the reviews table query issue by ensuring proper foreign key relationship
-- First, let's check if the foreign key exists
DO $$
BEGIN
    -- Add foreign key constraint if it doesn't exist
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.table_constraints 
        WHERE constraint_name = 'reviews_user_id_fkey' 
        AND table_name = 'reviews'
    ) THEN
        ALTER TABLE public.reviews 
        ADD CONSTRAINT reviews_user_id_fkey 
        FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
    END IF;
END $$;

-- Ensure the profiles table has the correct foreign key
DO $$
BEGIN
    -- Add foreign key constraint if it doesn't exist
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.table_constraints 
        WHERE constraint_name = 'profiles_user_id_fkey' 
        AND table_name = 'profiles'
    ) THEN
        ALTER TABLE public.profiles 
        ADD CONSTRAINT profiles_user_id_fkey 
        FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
    END IF;
END $$;

-- Grant necessary permissions
GRANT ALL ON public.cart TO authenticated;
GRANT ALL ON public.cart TO service_role;

```

### supabase_simple_cart_setup.sql

```sql
-- Simple Cart Setup for Supabase
-- Run this in your Supabase SQL Editor

-- Create cart table
CREATE TABLE IF NOT EXISTS public.cart (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
  quantity INTEGER DEFAULT 1 CHECK (quantity > 0),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(user_id, product_id)
);

-- Enable RLS
ALTER TABLE public.cart ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view own cart" ON public.cart FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own cart" ON public.cart FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own cart" ON public.cart FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own cart" ON public.cart FOR DELETE USING (auth.uid() = user_id);

-- Grant permissions
GRANT ALL ON public.cart TO authenticated;
GRANT ALL ON public.cart TO service_role;

```

### supabase/config.toml

```toml
project_id = "hbogfdpjlunrxfirftlc"
```

### supabase/migrations/20241214000000_setup_product_images_storage.sql

```sql
-- Create storage bucket for product images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'product-images',
  'product-images',
  true,
  5242880, -- 5MB limit
  ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
) ON CONFLICT (id) DO NOTHING;

-- Set up RLS policies for the storage bucket
CREATE POLICY "Public can view product images" ON storage.objects FOR SELECT USING (bucket_id = 'product-images');

CREATE POLICY "Admins can upload product images" ON storage.objects FOR INSERT 
WITH CHECK (
  bucket_id = 'product-images' 
  AND public.has_role(auth.uid(), 'admin')
);

CREATE POLICY "Admins can update product images" ON storage.objects FOR UPDATE 
USING (
  bucket_id = 'product-images' 
  AND public.has_role(auth.uid(), 'admin')
);

CREATE POLICY "Admins can delete product images" ON storage.objects FOR DELETE 
USING (
  bucket_id = 'product-images' 
  AND public.has_role(auth.uid(), 'admin')
);
```

### supabase/migrations/20250913042700_8880bb2b-cd15-41c0-83ba-5962f59c974f.sql

```sql
-- Create profiles table for user data
CREATE TABLE public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  email TEXT,
  avatar_url TEXT,
  theme_preference TEXT DEFAULT 'gold' CHECK (theme_preference IN ('gold', 'silver')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create user roles table with enum
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.user_roles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role app_role NOT NULL DEFAULT 'user',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, role)
);

-- Create products table
CREATE TABLE public.products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL CHECK (category IN ('rings', 'necklaces', 'earrings')),
  metal_type TEXT NOT NULL CHECK (metal_type IN ('gold', 'silver')),
  price_per_gram DECIMAL(10,2) NOT NULL,
  weight_grams DECIMAL(8,2) NOT NULL,
  image_url TEXT,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create rates table for live gold/silver rates
CREATE TABLE public.metal_rates (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  metal_type TEXT NOT NULL CHECK (metal_type IN ('gold', 'silver')),
  rate_per_gram DECIMAL(10,2) NOT NULL,
  updated_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create reviews table
CREATE TABLE public.reviews (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create likes table
CREATE TABLE public.likes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, product_id)
);

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.metal_rates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.likes ENABLE ROW LEVEL SECURITY;

-- Create security definer function to check user roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- RLS Policies for profiles
CREATE POLICY "Users can view their own profile" 
ON public.profiles 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile" 
ON public.profiles 
FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile" 
ON public.profiles 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- RLS Policies for user_roles
CREATE POLICY "Admins can view all roles" 
ON public.user_roles 
FOR SELECT 
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users can view their own role" 
ON public.user_roles 
FOR SELECT 
USING (auth.uid() = user_id);

-- RLS Policies for products
CREATE POLICY "Products are viewable by everyone" 
ON public.products 
FOR SELECT 
USING (true);

CREATE POLICY "Admins can manage products" 
ON public.products 
FOR ALL 
USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for metal_rates
CREATE POLICY "Metal rates are viewable by everyone" 
ON public.metal_rates 
FOR SELECT 
USING (true);

CREATE POLICY "Admins can update metal rates" 
ON public.metal_rates 
FOR ALL 
USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for reviews
CREATE POLICY "Reviews are viewable by everyone" 
ON public.reviews 
FOR SELECT 
USING (true);

CREATE POLICY "Users can create reviews" 
ON public.reviews 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own reviews" 
ON public.reviews 
FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own reviews" 
ON public.reviews 
FOR DELETE 
USING (auth.uid() = user_id);

-- RLS Policies for likes
CREATE POLICY "Users can view their own likes" 
ON public.likes 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own likes" 
ON public.likes 
FOR ALL 
USING (auth.uid() = user_id);

-- Create function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, email, display_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'display_name', NEW.email)
  );
  
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'user');
  
  RETURN NEW;
END;
$$;

-- Create trigger for new user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_metal_rates_updated_at
  BEFORE UPDATE ON public.metal_rates
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_reviews_updated_at
  BEFORE UPDATE ON public.reviews
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Insert initial metal rates
INSERT INTO public.metal_rates (metal_type, rate_per_gram) VALUES 
('gold', 6500.00),
('silver', 85.00);

-- Insert sample products for rings
INSERT INTO public.products (name, description, category, metal_type, price_per_gram, weight_grams, is_featured) VALUES
-- Gold Rings
('Classic Gold Band', 'Elegant 18k gold wedding band', 'rings', 'gold', 6500.00, 4.5, true),
('Diamond Gold Ring', 'Stunning diamond solitaire in gold setting', 'rings', 'gold', 6500.00, 3.2, true),
('Gold Signet Ring', 'Traditional signet ring in pure gold', 'rings', 'gold', 6500.00, 8.0, false),
('Twisted Gold Band', 'Modern twisted design gold ring', 'rings', 'gold', 6500.00, 5.1, false),
('Gold Cocktail Ring', 'Statement cocktail ring with intricate design', 'rings', 'gold', 6500.00, 6.8, false),
('Vintage Gold Ring', 'Antique inspired gold ring with engravings', 'rings', 'gold', 6500.00, 4.2, false),
('Gold Pinky Ring', 'Delicate pinky ring in 22k gold', 'rings', 'gold', 6500.00, 2.8, false),
('Stackable Gold Rings', 'Set of three stackable gold bands', 'rings', 'gold', 6500.00, 7.5, false),
('Gold Promise Ring', 'Romantic promise ring with heart design', 'rings', 'gold', 6500.00, 3.5, false),
('Gold Eternity Band', 'Continuous diamond eternity band', 'rings', 'gold', 6500.00, 4.8, false),
('Gold Celtic Ring', 'Celtic knot design in yellow gold', 'rings', 'gold', 6500.00, 5.5, false),
('Gold Flower Ring', 'Delicate flower motif gold ring', 'rings', 'gold', 6500.00, 3.8, false),
('Gold Geometry Ring', 'Modern geometric design ring', 'rings', 'gold', 6500.00, 4.0, false),

-- Silver Rings
('Sterling Silver Band', 'Classic sterling silver wedding band', 'rings', 'silver', 85.00, 4.5, false),
('Silver Diamond Ring', 'Elegant diamond ring in silver setting', 'rings', 'silver', 85.00, 3.2, false),
('Silver Signet Ring', 'Traditional signet ring in pure silver', 'rings', 'silver', 85.00, 8.0, false),
('Twisted Silver Band', 'Modern twisted design silver ring', 'rings', 'silver', 85.00, 5.1, false),
('Silver Cocktail Ring', 'Statement cocktail ring in oxidized silver', 'rings', 'silver', 85.00, 6.8, false),
('Vintage Silver Ring', 'Antique inspired silver ring with patterns', 'rings', 'silver', 85.00, 4.2, false),
('Silver Pinky Ring', 'Delicate pinky ring in sterling silver', 'rings', 'silver', 85.00, 2.8, false),
('Stackable Silver Rings', 'Set of three stackable silver bands', 'rings', 'silver', 85.00, 7.5, false),
('Silver Promise Ring', 'Romantic promise ring with engraved hearts', 'rings', 'silver', 85.00, 3.5, false),
('Silver Eternity Band', 'Continuous cubic zirconia eternity band', 'rings', 'silver', 85.00, 4.8, false),
('Silver Celtic Ring', 'Celtic knot design in oxidized silver', 'rings', 'silver', 85.00, 5.5, false),
('Silver Flower Ring', 'Delicate flower motif silver ring', 'rings', 'silver', 85.00, 3.8, false),
('Silver Geometry Ring', 'Modern geometric design in silver', 'rings', 'silver', 85.00, 4.0, false);

-- Insert sample products for necklaces
INSERT INTO public.products (name, description, category, metal_type, price_per_gram, weight_grams, is_featured) VALUES
-- Gold Necklaces
('Gold Chain Necklace', 'Classic 18k gold chain necklace', 'necklaces', 'gold', 6500.00, 15.5, true),
('Gold Pendant Necklace', 'Elegant pendant on gold chain', 'necklaces', 'gold', 6500.00, 12.3, false),
('Gold Choker', 'Modern choker in yellow gold', 'necklaces', 'gold', 6500.00, 8.7, false),
('Gold Locket', 'Traditional heart-shaped gold locket', 'necklaces', 'gold', 6500.00, 10.2, false),
('Gold Statement Necklace', 'Bold statement piece in gold', 'necklaces', 'gold', 6500.00, 25.8, false),
('Gold Tennis Necklace', 'Diamond tennis necklace in gold', 'necklaces', 'gold', 6500.00, 18.5, false),
('Gold Layered Necklace', 'Multi-layer chain necklace set', 'necklaces', 'gold', 6500.00, 22.1, false),
('Gold Pearl Necklace', 'Classic pearl strand with gold clasp', 'necklaces', 'gold', 6500.00, 14.3, false),
('Gold Coin Necklace', 'Ancient coin replica pendant', 'necklaces', 'gold', 6500.00, 16.7, false),
('Gold Bar Necklace', 'Minimalist gold bar pendant', 'necklaces', 'gold', 6500.00, 9.4, false),
('Gold Cross Necklace', 'Religious cross pendant in gold', 'necklaces', 'gold', 6500.00, 11.8, false),
('Gold Infinity Necklace', 'Infinity symbol pendant', 'necklaces', 'gold', 6500.00, 8.2, false),
('Gold Tassel Necklace', 'Bohemian tassel design necklace', 'necklaces', 'gold', 6500.00, 19.6, false),

-- Silver Necklaces
('Silver Chain Necklace', 'Classic sterling silver chain', 'necklaces', 'silver', 85.00, 15.5, false),
('Silver Pendant Necklace', 'Elegant pendant on silver chain', 'necklaces', 'silver', 85.00, 12.3, false),
('Silver Choker', 'Modern choker in sterling silver', 'necklaces', 'silver', 85.00, 8.7, false),
('Silver Locket', 'Traditional heart-shaped silver locket', 'necklaces', 'silver', 85.00, 10.2, false),
('Silver Statement Necklace', 'Bold statement piece in oxidized silver', 'necklaces', 'silver', 85.00, 25.8, false),
('Silver Tennis Necklace', 'Cubic zirconia tennis necklace', 'necklaces', 'silver', 85.00, 18.5, false),
('Silver Layered Necklace', 'Multi-layer chain necklace set', 'necklaces', 'silver', 85.00, 22.1, false),
('Silver Pearl Necklace', 'Classic pearl strand with silver clasp', 'necklaces', 'silver', 85.00, 14.3, false),
('Silver Coin Necklace', 'Vintage coin replica pendant', 'necklaces', 'silver', 85.00, 16.7, false),
('Silver Bar Necklace', 'Minimalist silver bar pendant', 'necklaces', 'silver', 85.00, 9.4, false),
('Silver Cross Necklace', 'Religious cross pendant in silver', 'necklaces', 'silver', 85.00, 11.8, false),
('Silver Infinity Necklace', 'Infinity symbol pendant', 'necklaces', 'silver', 85.00, 8.2, false),
('Silver Tassel Necklace', 'Bohemian tassel design necklace', 'necklaces', 'silver', 85.00, 19.6, false);

-- Insert sample products for earrings
INSERT INTO public.products (name, description, category, metal_type, price_per_gram, weight_grams, is_featured) VALUES
-- Gold Earrings
('Gold Stud Earrings', 'Classic diamond stud earrings in gold', 'earrings', 'gold', 6500.00, 2.8, true),
('Gold Hoop Earrings', 'Medium sized gold hoop earrings', 'earrings', 'gold', 6500.00, 4.2, false),
('Gold Drop Earrings', 'Elegant drop earrings with gemstones', 'earrings', 'gold', 6500.00, 6.5, false),
('Gold Chandelier Earrings', 'Statement chandelier earrings', 'earrings', 'gold', 6500.00, 8.9, false),
('Gold Huggie Earrings', 'Small huggie hoop earrings', 'earrings', 'gold', 6500.00, 3.1, false),
('Gold Pearl Earrings', 'Classic pearl drop earrings', 'earrings', 'gold', 6500.00, 5.7, false),
('Gold Climber Earrings', 'Modern ear climber design', 'earrings', 'gold', 6500.00, 4.8, false),
('Gold Tassel Earrings', 'Bohemian tassel drop earrings', 'earrings', 'gold', 6500.00, 7.3, false),
('Gold Geometric Earrings', 'Modern geometric shaped earrings', 'earrings', 'gold', 6500.00, 5.2, false),
('Gold Flower Earrings', 'Delicate flower motif earrings', 'earrings', 'gold', 6500.00, 3.9, false),
('Gold Dangle Earrings', 'Long dangle earrings with chains', 'earrings', 'gold', 6500.00, 6.8, false),
('Gold Cuff Earrings', 'Ear cuff style earrings', 'earrings', 'gold', 6500.00, 4.5, false),
('Gold Jhumka Earrings', 'Traditional Indian jhumka style', 'earrings', 'gold', 6500.00, 9.2, false),

-- Silver Earrings
('Silver Stud Earrings', 'Classic cubic zirconia stud earrings', 'earrings', 'silver', 85.00, 2.8, false),
('Silver Hoop Earrings', 'Medium sized silver hoop earrings', 'earrings', 'silver', 85.00, 4.2, false),
('Silver Drop Earrings', 'Elegant drop earrings with stones', 'earrings', 'silver', 85.00, 6.5, false),
('Silver Chandelier Earrings', 'Statement chandelier in oxidized silver', 'earrings', 'silver', 85.00, 8.9, false),
('Silver Huggie Earrings', 'Small huggie hoop earrings', 'earrings', 'silver', 85.00, 3.1, false),
('Silver Pearl Earrings', 'Classic pearl drop earrings', 'earrings', 'silver', 85.00, 5.7, false),
('Silver Climber Earrings', 'Modern ear climber design', 'earrings', 'silver', 85.00, 4.8, false),
('Silver Tassel Earrings', 'Bohemian tassel drop earrings', 'earrings', 'silver', 85.00, 7.3, false),
('Silver Geometric Earrings', 'Modern geometric shaped earrings', 'earrings', 'silver', 85.00, 5.2, false),
('Silver Flower Earrings', 'Delicate flower motif earrings', 'earrings', 'silver', 85.00, 3.9, false),
('Silver Dangle Earrings', 'Long dangle earrings with chains', 'earrings', 'silver', 85.00, 6.8, false),
('Silver Cuff Earrings', 'Ear cuff style earrings', 'earrings', 'silver', 85.00, 4.5, false),
('Silver Jhumka Earrings', 'Traditional Indian jhumka style', 'earrings', 'silver', 85.00, 9.2, false);
```

### supabase/migrations/20250913050000_add_cart_functionality.sql

```sql
-- Add cart functionality to the database

-- Create cart table
CREATE TABLE public.cart (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, product_id)
);

-- Enable RLS on cart table
ALTER TABLE public.cart ENABLE ROW LEVEL SECURITY;

-- RLS Policies for cart
CREATE POLICY "Users can view their own cart" 
ON public.cart 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own cart" 
ON public.cart 
FOR ALL 
USING (auth.uid() = user_id);

-- Create function to update cart timestamps
CREATE TRIGGER update_cart_updated_at
  BEFORE UPDATE ON public.cart
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Update theme system with better light colors
-- This will be handled in the CSS file

```

### supabase/migrations/20250915000000_fix_auth_profile_access.sql

```sql
-- Fix authentication and profile access issues
-- This migration addresses 406 errors when accessing profile display names for reviews/comments

-- Update profiles RLS policies to allow reading display names for reviews/comments
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON public.profiles;

-- Create more permissive RLS policies for profiles
CREATE POLICY "Users can view their own profile" 
ON public.profiles 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can view profile display names" 
ON public.profiles 
FOR SELECT 
USING (display_name IS NOT NULL);

CREATE POLICY "Users can update their own profile" 
ON public.profiles 
FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile" 
ON public.profiles 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Ensure the handle_new_user function works correctly
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Insert profile with better error handling
  INSERT INTO public.profiles (user_id, email, display_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'display_name', split_part(NEW.email, '@', 1))
  )
  ON CONFLICT (user_id) DO NOTHING;
  
  -- Insert user role with better error handling
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'user')
  ON CONFLICT (user_id, role) DO NOTHING;
  
  RETURN NEW;
END;
$$;

-- Add index for better query performance
CREATE INDEX IF NOT EXISTS idx_profiles_display_name ON public.profiles(display_name);
CREATE INDEX IF NOT EXISTS idx_profiles_user_id ON public.profiles(user_id);

-- Grant additional permissions for authenticated users
GRANT SELECT (display_name, user_id) ON public.profiles TO authenticated;
GRANT SELECT ON public.profiles TO authenticated;
GRANT INSERT, UPDATE ON public.profiles TO authenticated;

-- Ensure reviews can access profile data through foreign key
GRANT SELECT ON public.profiles TO anon;
```

### supabase/migrations/20250920000000_create_custom_design_requests.sql

```sql
-- Create custom_design_requests table for storing customer jewelry design requests
CREATE TABLE IF NOT EXISTS custom_design_requests (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  design_type text NOT NULL,
  material_preference text,
  budget_range text,
  description text NOT NULL,
  special_requirements text,
  contact_phone text,
  preferred_contact_time text,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'in_review', 'approved', 'in_progress', 'completed', 'cancelled')),
  admin_notes text,
  estimated_price decimal(10,2),
  estimated_completion_date date,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS custom_design_requests_user_id_idx ON custom_design_requests(user_id);
CREATE INDEX IF NOT EXISTS custom_design_requests_status_idx ON custom_design_requests(status);
CREATE INDEX IF NOT EXISTS custom_design_requests_created_at_idx ON custom_design_requests(created_at);

-- Enable RLS (Row Level Security)
ALTER TABLE custom_design_requests ENABLE ROW LEVEL SECURITY;

-- Create policies for custom_design_requests
-- Policy for users to view their own design requests
CREATE POLICY "Users can view their own design requests" ON custom_design_requests
  FOR SELECT 
  USING (auth.uid() = user_id);

-- Policy for users to insert their own design requests
CREATE POLICY "Users can create their own design requests" ON custom_design_requests
  FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

-- Policy for users to update their own design requests (limited fields)
CREATE POLICY "Users can update their own design requests" ON custom_design_requests
  FOR UPDATE 
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id AND 
    -- Users can only update these fields, not admin fields
    (OLD.status = NEW.status OR NEW.status = 'cancelled') AND
    OLD.admin_notes = NEW.admin_notes AND
    OLD.estimated_price = NEW.estimated_price AND
    OLD.estimated_completion_date = NEW.estimated_completion_date);

-- Policy for admins to view all design requests
CREATE POLICY "Admins can view all design requests" ON custom_design_requests
  FOR SELECT 
  USING (
    EXISTS (
      SELECT 1 FROM user_roles 
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

-- Policy for admins to update design requests (all fields)
CREATE POLICY "Admins can update all design requests" ON custom_design_requests
  FOR UPDATE 
  USING (
    EXISTS (
      SELECT 1 FROM user_roles 
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_roles 
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to auto-update updated_at
CREATE TRIGGER update_custom_design_requests_updated_at 
  BEFORE UPDATE ON custom_design_requests 
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();

-- Add some helpful comments
COMMENT ON TABLE custom_design_requests IS 'Stores customer requests for custom jewelry designs';
COMMENT ON COLUMN custom_design_requests.design_type IS 'Type of jewelry: ring, necklace, earrings, etc.';
COMMENT ON COLUMN custom_design_requests.material_preference IS 'Preferred material: gold-24k, silver-925, platinum, etc.';
COMMENT ON COLUMN custom_design_requests.budget_range IS 'Budget range: under-50k, 50k-100k, etc.';
COMMENT ON COLUMN custom_design_requests.status IS 'Request status: pending, in_review, approved, in_progress, completed, cancelled';
```

### supabase/migrations/20250925000000_add_pricing_settings.sql

```sql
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
```

### supabase/migrations/20250925000001_add_metal_rates.sql

```sql
-- Add gold and silver rates to pricing settings
INSERT INTO public.pricing_settings (setting_name, setting_value, setting_type, description) VALUES
('gold_rate_per_gram', 5500.0, 'flat_rate', 'Current gold rate per gram in rupees'),
('silver_rate_per_gram', 80.0, 'flat_rate', 'Current silver rate per gram in rupees')
ON CONFLICT (setting_name) DO UPDATE SET
setting_value = EXCLUDED.setting_value,
updated_at = timezone('utc'::text, now());
```

### update_existing_products_rates.sql

```sql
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
```

