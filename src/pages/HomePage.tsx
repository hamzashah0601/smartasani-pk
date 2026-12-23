import React, { useState } from 'react';
import {
  ArrowRight,
  Sparkles,
  ShoppingBag,
  CheckCircle,
  HelpCircle,
  ChevronDown,
  Layers,
  UtensilsCrossed,
  Home,
  Cpu,
  Zap,
  Sun
} from 'lucide-react';
import { Product, CategoryItem } from '../types';
import { ProductCard } from '../components/ProductCard';
import { TrustBadges } from '../components/TrustBadges';

interface HomePageProps {
  products: Product[];
  categories: CategoryItem[];
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onSelectCategory: (categorySlug: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  products,
  categories,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
  onSelectCategory
}) => {
  const [activeTrendingTab, setActiveTrendingTab] = useState('all');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Filter trending products by selected tab
  const trendingProducts = products.filter((p) => {
    if (!p.isPublished) return false;
    if (activeTrendingTab === 'all') return true;
    return p.category === activeTrendingTab;
  });

  const bestSellerProducts = products.filter((p) => p.isPublished && p.isBestSeller).slice(0, 5);

  const faqs = [
    {
      q: 'How does Cash on Delivery (COD) work?',
      a: 'We deliver all over Pakistan via TCS Express and Leopards Courier. You simply pay the exact order amount in cash to the delivery rider once your parcel arrives at your doorstep.'
    },
    {
      q: 'What is your 7-Day Replacement Policy?',
      a: 'If any product arrives damaged, defective, or different from described, send us a DM on Instagram within 7 days. We provide a hassle-free replacement with courier pickup from your home.'
    },
    {
      q: 'How long does shipping take in Pakistan?',
      a: 'Major cities (Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad) receive deliveries in 2 to 3 working days. Other cities and rural areas take 3 to 5 business days.'
    },
    {
      q: 'Are your kitchen gadgets compatible with Pakistani 220V power?',
      a: 'Yes! All electric products are either USB rechargeable or configured for standard Pakistani 220V AC household outlets, completely safe and tested.'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-12 pb-12">
      {/* SECTION A: Promotional Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 pt-4 sm:pt-6">
        <div className="relative bg-gradient-to-r from-[#FFF8EF] via-[#F5E8D8] to-[#FFF8EF] rounded-2xl sm:rounded-3xl border border-[#F5E8D8] overflow-hidden shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[420px] sm:min-h-[480px]">
            {/* Left Content Column */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-14 space-y-4 sm:space-y-6 z-10">
              <div className="inline-flex items-center gap-2 bg-[#FF4B20] text-white text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>UP TO 50% OFF • MEGA SALE</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#063D31] leading-[1.1] tracking-tight">
                Smart Kitchen, <br />
                <span className="text-[#FF4B20]">Happier Home</span>
              </h1>

              <p className="text-sm sm:text-base text-gray-700 max-w-lg leading-relaxed font-medium">
                Premium Kitchen Gadgets & Stylish Home Essentials for a Smarter, Easier Lifestyle in Pakistan.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
                <button
                  onClick={() => onSelectCategory('all')}
                  className="px-6 sm:px-8 py-3.5 bg-[#FF4B20] hover:bg-[#e03d15] text-white text-sm sm:text-base font-extrabold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onSelectCategory('kitchen-gadgets')}
                  className="px-5 sm:px-6 py-3.5 bg-[#075C43] hover:bg-[#063D31] text-white text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer"
                >
                  Explore Kitchen
                </button>
              </div>

              {/* Quick Trust Highlights */}
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#075C43]">
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-[#FF4B20]" />
                  Cash on Delivery
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-[#FF4B20]" />
                  Free 7-Day Replacement
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-[#FF4B20]" />
                  Verified Reviews
                </span>
              </div>
            </div>

            {/* Right Product Composition Column */}
            <div className="lg:col-span-5 relative h-64 sm:h-80 lg:h-full min-h-[300px] lg:min-h-[480px] overflow-hidden flex items-center justify-center p-4">
              <img
                src="/images/hero_smart_kitchen_1793262564487.jpg"
                alt="Smart Kitchen Gadgets Pakistan"
                className="w-full h-full object-cover rounded-xl lg:rounded-none shadow-sm"
              />
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-xs px-3.5 py-2 rounded-xl shadow-md border border-gray-100 flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-[#063D31]">12,400+ Delivered</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: Trust Badges */}
      <TrustBadges />

      {/* SECTION C: Circular Category Navigation */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg sm:text-xl font-extrabold text-[#063D31]">
            Popular Categories
          </h2>
          <button
            onClick={() => onSelectCategory('all')}
            className="text-xs font-bold text-[#FF4B20] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto pb-3 pt-1 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.slug)}
              className="group flex flex-col items-center text-center shrink-0 w-20 sm:w-24 cursor-pointer focus:outline-none"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full p-1 bg-white border-2 border-gray-200 group-hover:border-[#FF4B20] shadow-2xs group-hover:shadow-md transition-all duration-200 flex items-center justify-center overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://placehold.co/100x100/f5e8d8/063d31?text=' + encodeURIComponent(cat.name[0]);
                  }}
                />
              </div>
              <span className="text-xs font-bold text-gray-700 group-hover:text-[#FF4B20] transition-colors mt-2 leading-tight">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* SECTION D: Two Promotional Category Banners */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Banner 1: Kitchen Gadgets */}
          <div className="relative rounded-2xl overflow-hidden bg-[#075C43] text-white p-6 sm:p-8 flex flex-col justify-between min-h-[220px] shadow-xs group">
            <img
              src="/images/banner_kitchen_gadgets_1793262565087.jpg"
              alt="Kitchen Gadgets"
              className="absolute inset-0 w-full h-full object-cover opacity-25 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="relative z-10 space-y-2 max-w-xs">
              <span className="bg-[#FF4B20] text-white text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded shadow-xs">
                Chef's Favorite
              </span>
              <h3 className="text-xl sm:text-2xl font-black leading-tight text-white">
                Make Cooking Easier & Faster
              </h3>
              <p className="text-xs text-emerald-100/90">
                Choppers, slicers, and automatic peelers designed to cut meal prep time in half.
              </p>
            </div>
            <div className="relative z-10 pt-4">
              <button
                onClick={() => onSelectCategory('kitchen-gadgets')}
                className="px-5 py-2.5 bg-[#FF4B20] hover:bg-[#e03d15] text-white text-xs font-bold rounded-xl shadow-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Shop Kitchen</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Banner 2: Home Decor & Organization */}
          <div className="relative rounded-2xl overflow-hidden bg-[#063D31] text-white p-6 sm:p-8 flex flex-col justify-between min-h-[220px] shadow-xs group">
            <img
              src="/images/banner_home_decor_1793262567058.jpg"
              alt="Home Decor"
              className="absolute inset-0 w-full h-full object-cover opacity-25 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="relative z-10 space-y-2 max-w-xs">
              <span className="bg-emerald-600 text-white text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded shadow-xs">
                Aesthetic Living
              </span>
              <h3 className="text-xl sm:text-2xl font-black leading-tight text-white">
                Stylish Home Decor, Beautiful Spaces
              </h3>
              <p className="text-xs text-emerald-100/90">
                Wireless ambient lighting, magnetic organizers, and clean smart accessories.
              </p>
            </div>
            <div className="relative z-10 pt-4">
              <button
                onClick={() => onSelectCategory('home-decor')}
                className="px-5 py-2.5 bg-white text-[#063D31] hover:bg-[#FFF8EF] text-xs font-bold rounded-xl shadow-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Shop Home Decor</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#063D31]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION E: Trending Products with Category Filter */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#063D31]">
              Trending Products
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Hand-picked problem-solving gadgets loved by Pakistani families.
            </p>
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            {[
              { id: 'all', label: 'All' },
              { id: 'kitchen-gadgets', label: 'Kitchen' },
              { id: 'smart-home', label: 'Smart Home' },
              { id: 'storage-organizers', label: 'Organizers' },
              { id: 'appliances', label: 'Appliances' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTrendingTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  activeTrendingTab === tab.id
                    ? 'bg-[#FF4B20] text-white shadow-xs'
                    : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid: 5 columns on desktop, 3 on tablet, 2 on mobile */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
          {trendingProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      </section>

      {/* SECTION F: Wide Promotional Banner */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#063D31] text-white p-6 sm:p-10 lg:p-12 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
            <div className="lg:col-span-7 space-y-3 sm:space-y-4 z-10">
              <span className="bg-[#FF4B20] text-white text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full">
                LIMITED STOCK OFFER
              </span>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black leading-tight">
                Upgrade Your Home With Smart Gadgets
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100 font-medium tracking-wide">
                Practical • Modern • Affordable
              </p>
              <div className="pt-2">
                <button
                  onClick={() => onSelectCategory('deals')}
                  className="px-6 py-3 bg-[#FF4B20] hover:bg-[#e03d15] text-white text-xs sm:text-sm font-extrabold rounded-xl shadow-sm inline-flex items-center gap-2 transition-transform active:scale-95 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Shop All Deals</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 h-48 sm:h-64 lg:h-72 rounded-xl overflow-hidden shadow-sm">
              <img
                src="/images/hero_smart_kitchen_1793262564487.jpg"
                alt="Upgrade Your Home"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION G: Shop by Category Grid Cards with Live Product Count */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#063D31]">
              Shop by Category
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Explore our complete range of tested gadgets.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {categories.slice(0, 6).map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.slug)}
              className="group bg-white rounded-xl border border-gray-200/80 hover:border-[#FF4B20] p-3 text-left transition-all hover:shadow-md flex flex-col justify-between cursor-pointer"
            >
              <div className="aspect-square w-full rounded-lg overflow-hidden bg-gray-50 mb-3">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div>
                <h4 className="text-xs font-bold text-gray-800 group-hover:text-[#FF4B20] transition-colors line-clamp-1">
                  {cat.name}
                </h4>
                <p className="text-[11px] text-gray-400 mt-0.5">
                  {cat.productCount} {cat.productCount === 1 ? 'Product' : 'Products'}
                </p>
              </div>
              <span className="text-[11px] font-bold text-[#075C43] group-hover:text-[#FF4B20] mt-2 inline-flex items-center gap-0.5">
                View Category →
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* SECTION H: Best Sellers */}
      {bestSellerProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[#063D31] flex items-center gap-2">
                <span>🔥 Best Sellers in Pakistan</span>
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Our most frequently ordered kitchen & household tools.
              </p>
            </div>
            <button
              onClick={() => onSelectCategory('all')}
              className="text-xs font-bold text-[#FF4B20] hover:underline cursor-pointer"
            >
              View All
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
            {bestSellerProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        </section>
      )}

      {/* SECTION I: Why Choose SmartAsani.pk */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-2xl border border-gray-200/80 p-6 sm:p-10 shadow-2xs">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="text-xl sm:text-2xl font-black text-[#063D31]">
              Why Pakistani Homes Trust SmartAsani.pk
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              We eliminate online shopping stress with reliable quality and fair guarantees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 rounded-xl bg-[#FFF8EF] border border-[#F5E8D8] space-y-2">
              <div className="w-10 h-10 rounded-lg bg-[#FF4B20] text-white flex items-center justify-center font-bold">
                1
              </div>
              <h3 className="text-sm font-bold text-[#063D31]">Real Product Inspections</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Every gadget is physically unboxed, motor tested, and checked before dispatch from our warehouse so you never receive dead items.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-100 space-y-2">
              <div className="w-10 h-10 rounded-lg bg-[#075C43] text-white flex items-center justify-center font-bold">
                2
              </div>
              <h3 className="text-sm font-bold text-[#063D31]">Genuine 7-Day Replacement</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                If something isn't right, we don't make excuses. Send us a DM on Instagram and our courier picks up the parcel for free replacement.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-orange-50/60 border border-orange-100 space-y-2">
              <div className="w-10 h-10 rounded-lg bg-[#FF4B20] text-white flex items-center justify-center font-bold">
                3
              </div>
              <h3 className="text-sm font-bold text-[#063D31]">Transparent Cash on Delivery</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Pay only what is printed on your receipt. Zero hidden transaction fees, zero deceptive claims.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION J: Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-6">
          <h2 className="text-xl sm:text-2xl font-black text-[#063D31]">
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Everything you need to know about ordering, delivery, and payments.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-bold text-xs sm:text-sm text-[#063D31] hover:text-[#FF4B20] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[#FF4B20] shrink-0" />
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-400 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-[#FF4B20]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-gray-600 border-t border-gray-50 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
