import React, { useState } from 'react';
import { Mail, MapPin, ShieldCheck, Truck, RotateCcw, Send, CheckCircle2, Lock, Instagram } from 'lucide-react';
import { CategoryItem } from '../types';
import { createInstagramProfileUrl, normalizeInstagramHandle } from '../utils/notifications';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  categories: CategoryItem[];
  onSelectCategory: (slug: string) => void;
  onNavigateTracking: () => void;
  onNavigatePolicy: (policyKey: string) => void;
  onNavigateAdmin?: () => void;
  instagramHandle?: string;
  storeAddress?: string;
}

export const Footer: React.FC<FooterProps> = ({
  categories,
  onSelectCategory,
  onNavigateTracking,
  onNavigatePolicy,
  onNavigateAdmin,
  instagramHandle,
  storeAddress = 'Farooka, Sahiwal, Sargodha, Pakistan'
}) => {
  const igHandle = normalizeInstagramHandle(instagramHandle);
  const igProfileUrl = createInstagramProfileUrl(igHandle);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-[#063D31] text-white pt-12 pb-8 border-t border-[#075C43]">
      <div className="max-w-7xl mx-auto px-4">
        {/* Top Newsletter Bar */}
        <div className="bg-[#075C43] rounded-2xl p-6 sm:p-8 mb-12 flex flex-col md:flex-row items-center justify-between gap-6 border border-emerald-800/40 shadow-sm">
          <div className="max-w-md text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Get 10% Off Your First Order
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100/90 mt-1">
              Join 15,000+ Pakistani homes saving time and cooking smarter with SmartAsani.
            </p>
          </div>

          <div className="w-full md:w-auto md:max-w-md">
            {newsletterSubscribed ? (
              <div className="flex items-center gap-2 bg-emerald-900/60 text-emerald-200 px-4 py-3 rounded-xl border border-emerald-500/30 text-xs font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#FF4B20]" />
                <span>Thank you! Use coupon code <strong className="text-white">WELCOME10</strong> at checkout.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="w-full px-4 py-3 bg-white/10 text-white placeholder-emerald-200/60 rounded-xl text-xs focus:outline-none focus:bg-white/20 border border-emerald-600/50"
                />
                <button
                  type="submit"
                  className="px-5 py-3 bg-[#FF4B20] hover:bg-[#e03d15] text-white font-extrabold text-xs rounded-xl flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 4 Main Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <BrandLogo variant="footer" />
            <p className="text-xs text-emerald-100/80 leading-relaxed">
              Smart gadgets for easy life. We source and deliver problem-solving kitchen appliances, home organizers, and smart home essentials across Pakistan with Cash on Delivery.
            </p>
            <div className="space-y-2 text-xs text-emerald-100/90 pt-1">
              <div className="flex items-center gap-2">
                <Instagram className="w-3.5 h-3.5 text-[#FF4B20]" />
                <a
                  href={igProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-pink-200 transition-colors"
                >
                  Instagram: @{igHandle}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#FF4B20]" />
                <a
                  href="mailto:hamzashah0601@gmail.com"
                  className="hover:text-emerald-300 transition-colors"
                >
                  hamzashah0601@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#FF4B20]" />
                <span>{storeAddress}</span>
              </div>
            </div>
          </div>

          {/* Col 2: Shop Categories */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-b border-emerald-800 pb-2">
              Shop Categories
            </h4>
            <ul className="space-y-2 text-xs text-emerald-100/80">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => onSelectCategory(cat.slug)}
                    className="hover:text-[#FF4B20] transition-colors cursor-pointer text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => onSelectCategory('deals')}
                  className="text-[#FF4B20] font-bold hover:underline cursor-pointer"
                >
                  Hot Deals & Bundles
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Customer Care */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-b border-emerald-800 pb-2">
              Customer Support
            </h4>
            <ul className="space-y-2 text-xs text-emerald-100/80">
              <li>
                <button
                  onClick={onNavigateTracking}
                  className="hover:text-[#FF4B20] transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <Truck className="w-3.5 h-3.5 text-[#FF4B20]" />
                  Track Your Order
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigatePolicy('shipping')}
                  className="hover:text-[#FF4B20] transition-colors cursor-pointer text-left"
                >
                  Shipping & Delivery Across Pakistan
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigatePolicy('replacement')}
                  className="hover:text-[#FF4B20] transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#FF4B20]" />
                  7-Day Replacement Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigatePolicy('faq')}
                  className="hover:text-[#FF4B20] transition-colors cursor-pointer text-left"
                >
                  Frequently Asked Questions (FAQ)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigatePolicy('about')}
                  className="hover:text-[#FF4B20] transition-colors cursor-pointer text-left"
                >
                  About SmartAsani.pk
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Trust & Policies */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-b border-emerald-800 pb-2">
              100% Secure Shopping
            </h4>
            <div className="space-y-3 text-xs text-emerald-100/80">
              <div className="flex items-start gap-2.5 bg-black/20 p-2.5 rounded-lg border border-emerald-700/30">
                <ShieldCheck className="w-5 h-5 text-[#FF4B20] shrink-0 mt-0.5" />
                <p className="text-[11px] leading-tight">
                  <strong className="text-white block font-bold mb-0.5">Cash on Delivery</strong>
                  Inspect your parcel at the door before handing over cash to courier.
                </p>
              </div>

              <div className="flex items-start gap-2.5 bg-black/20 p-2.5 rounded-lg border border-emerald-700/30">
                <Truck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-[11px] leading-tight">
                  <strong className="text-white block font-bold mb-0.5">Reliable Couriers</strong>
                  Delivered safely via TCS Express, Leopards, and Call Courier.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-2 text-[11px] text-emerald-200/70">
                <button onClick={() => onNavigatePolicy('privacy')} className="hover:underline">
                  Privacy Policy
                </button>
                <span>•</span>
                <button onClick={() => onNavigatePolicy('terms')} className="hover:underline">
                  Terms of Service
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-emerald-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-200/60">
          <p>© {new Date().getFullYear()} SmartAsani.pk. All rights reserved. Made for Pakistan.</p>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold text-emerald-100">Payment:</span>
              <span className="bg-[#FF4B20]/20 border border-[#FF4B20]/40 px-2.5 py-0.5 rounded text-[11px] font-extrabold text-white">
                100% Cash on Delivery (COD)
              </span>
            </div>
            {onNavigateAdmin && (
              <button
                onClick={onNavigateAdmin}
                className="opacity-30 hover:opacity-90 hover:text-white transition-opacity text-[10px] flex items-center gap-1 cursor-pointer ml-2"
                title="Store Owner Portal"
              >
                <Lock className="w-3 h-3 text-[#FF4B20]" />
                <span>Owner Portal</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
