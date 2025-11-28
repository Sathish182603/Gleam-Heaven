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