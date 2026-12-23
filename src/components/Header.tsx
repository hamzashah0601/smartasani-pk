import React, { useState } from 'react';
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
  Truck,
  RotateCcw,
  Headphones,
  MapPin,
  Sparkles,
  LayoutDashboard,
  Instagram
} from 'lucide-react';
import { CategoryItem, CartItem } from '../types';
import { formatPKR } from '../utils/ecommerce';
import { createInstagramProfileUrl, createInstagramDmUrl, normalizeInstagramHandle } from '../utils/notifications';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  categories: CategoryItem[];
  cartItems: CartItem[];
  wishlistIds: string[];
  activeCategory?: string;
  onSelectCategory: (categorySlug: string) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onNavigateHome: () => void;
  onNavigateTracking: () => void;
  onNavigateAdmin?: () => void;
  onSearch: (query: string) => void;
  searchQuery: string;
  instagramHandle?: string;
}

export const Header: React.FC<HeaderProps> = ({
  categories,
  cartItems,
  wishlistIds,
  activeCategory,
  onSelectCategory,
  onOpenCart,
  onOpenWishlist,
  onNavigateHome,
  onNavigateTracking,
  onNavigateAdmin,
  onSearch,
  searchQuery,
  instagramHandle
}) => {
  const igHandle = normalizeInstagramHandle(instagramHandle);
  const igProfileUrl = createInstagramProfileUrl(igHandle);
  const igDmUrl = createInstagramDmUrl(igHandle);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);
  const [searchInput, setSearchInput] = useState(searchQuery);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchInput);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-xs">
      {/* 1. Announcement bar - Slim deep-green strip (#075C43) */}
      <div className="bg-[#075C43] text-white text-xs py-2 px-4 border-b border-[#063D31]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 text-xs font-medium overflow-x-auto no-scrollbar">
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <Truck className="w-3.5 h-3.5 text-[#FF4B20]" />
              100% Free Delivery on All Products
            </span>
            <span className="hidden sm:inline opacity-40">|</span>
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FF4B20]" />
              Cash on Delivery Available
            </span>
            <span className="hidden md:inline opacity-40">|</span>
            <span className="hidden md:flex items-center gap-1.5 whitespace-nowrap">
              <RotateCcw className="w-3.5 h-3.5 text-[#FF4B20]" />
              7-Day Easy Replacement
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs ml-auto">
            <a
              href={igProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 text-white/95 hover:text-pink-200 font-medium transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-[#FF4B20]" />
              <span>@{igHandle}</span>
            </a>
            <span className="hidden sm:inline opacity-40">|</span>
            <button
              onClick={onNavigateTracking}
              className="flex items-center gap-1 text-white/90 hover:text-white font-medium hover:underline cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-[#FF4B20]" />
              Track Order
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Header: Logo, Search, Account, Wishlist, Cart */}
      <div className="border-b border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-3 sm:py-4 flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            onClick={onNavigateHome}
            className="flex items-center text-left shrink-0 cursor-pointer group focus:outline-none"
            aria-label="SmartAsani.pk Home"
          >
            <BrandLogo variant="header" className="group-hover:opacity-95 transition-opacity" />
          </button>

          {/* Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex flex-1 max-w-xl mx-4 items-center relative"
          >
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search kitchen gadgets, home decor, smart home..."
              className="w-full pl-4 pr-24 py-2.5 text-sm bg-[#F3F4F3] border border-gray-200 rounded-full focus:outline-none focus:border-[#FF4B20] focus:bg-white transition-all text-[#202020]"
            />
            <button
              type="submit"
              className="absolute right-1 px-4 py-1.5 bg-[#FF4B20] hover:bg-[#e03d15] text-white text-xs font-bold rounded-full transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              Search
            </button>
          </form>

          {/* Action icons: Wishlist, Cart, Account */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            {/* Wishlist */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2 text-gray-700 hover:text-[#FF4B20] hover:bg-gray-50 rounded-full transition-colors cursor-pointer"
              title="Wishlist"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistIds.length > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-[#FF4B20] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlistIds.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="flex items-center gap-2.5 bg-[#FFF8EF] border border-[#F5E8D8] hover:border-[#FF4B20] px-3.5 py-1.5 rounded-full transition-all group cursor-pointer"
              aria-label="Shopping Cart"
            >
              <div className="relative">
                <ShoppingCart className="w-5 h-5 text-[#075C43] group-hover:text-[#FF4B20] transition-colors" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-4 h-4 px-1 bg-[#FF4B20] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
              <div className="hidden lg:flex flex-col text-left leading-tight">
                <span className="text-[10px] text-gray-500 font-medium">Cart</span>
                <span className="text-xs font-bold text-[#063D31]">{formatPKR(cartSubtotal)}</span>
              </div>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-[#063D31] cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile search bar */}
        <div className="md:hidden px-4 pb-3">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search gadgets, decor, kitchen..."
              className="w-full pl-3 pr-20 py-2 text-xs bg-[#F3F4F3] border border-gray-200 rounded-full focus:outline-none focus:border-[#FF4B20]"
            />
            <button
              type="submit"
              className="absolute right-1 px-3 py-1 bg-[#FF4B20] text-white text-[11px] font-bold rounded-full cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      {/* 3. Navigation Bar: Green All Categories Dropdown + Category links */}
      <div className="hidden md:block bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1 min-w-0 flex-1">
            {/* All Categories Dropdown */}
            <div className="relative shrink-0">
              <button
                onClick={() => setCategoriesDropdownOpen(!categoriesDropdownOpen)}
                className="flex items-center gap-2 bg-[#075C43] hover:bg-[#063D31] text-white px-4 py-3 text-xs font-bold uppercase tracking-wider rounded-t-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <Menu className="w-4 h-4 shrink-0" />
                <span>All Categories</span>
                <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform ${categoriesDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {categoriesDropdownOpen && (
                <div
                  className="absolute left-0 top-full w-64 bg-white border border-gray-200 rounded-b-lg shadow-xl py-2 z-50"
                  onMouseLeave={() => setCategoriesDropdownOpen(false)}
                >
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        onSelectCategory(cat.slug);
                        setCategoriesDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs font-semibold text-gray-700 hover:bg-[#FFF8EF] hover:text-[#FF4B20] flex items-center justify-between transition-colors cursor-pointer"
                    >
                      <span>{cat.name}</span>
                      <span className="text-[11px] text-gray-400 font-normal">({cat.productCount})</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Category Links */}
            <nav className="flex items-center gap-0.5 ml-2 overflow-x-auto no-scrollbar py-1 min-w-0 flex-1">
              <button
                onClick={() => onSelectCategory('all')}
                className={`px-2.5 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-md ${
                  !activeCategory || activeCategory === 'all'
                    ? 'text-[#FF4B20] bg-[#FFF8EF]'
                    : 'text-gray-700 hover:text-[#FF4B20] hover:bg-gray-50'
                }`}
              >
                All Products
              </button>
              {categories.slice(0, 6).map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.slug)}
                  className={`px-2.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-md ${
                    activeCategory === cat.slug
                      ? 'text-[#FF4B20] bg-[#FFF8EF] font-bold'
                      : 'text-gray-700 hover:text-[#FF4B20] hover:bg-gray-50'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
              <button
                onClick={() => onSelectCategory('deals')}
                className="px-2.5 py-2 text-xs font-bold text-[#FF4B20] hover:bg-[#FFF8EF] rounded-md transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#FF4B20] shrink-0" />
                Deals & Bundles
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-gray-500 shrink-0">
            <span className="text-[11px] bg-[#075C43]/10 text-[#075C43] px-2.5 py-1 rounded font-bold whitespace-nowrap">
              🚚 Same Day Dispatch
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 px-4 py-3 space-y-2 animate-in slide-in-from-top duration-200">
          <div className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-1">Categories</div>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              onClick={() => {
                onSelectCategory('all');
                setMobileMenuOpen(false);
              }}
              className="text-left px-3 py-2 text-xs font-semibold bg-[#FFF8EF] text-[#FF4B20] rounded"
            >
              All Products
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  onSelectCategory(cat.slug);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-3 py-2 text-xs font-medium rounded ${
                  activeCategory === cat.slug
                    ? 'bg-[#075C43] text-white font-bold'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-gray-100 flex flex-col gap-2">
            <a
              href={igDmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-left py-2 px-3 text-xs font-semibold text-white bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] rounded flex items-center gap-2"
            >
              <Instagram className="w-4 h-4" />
              Instagram Support: @{igHandle}
            </a>
            <button
              onClick={() => {
                onNavigateTracking();
                setMobileMenuOpen(false);
              }}
              className="w-full text-left py-2 px-3 text-xs font-semibold text-[#075C43] bg-emerald-50 rounded flex items-center gap-2"
            >
              <MapPin className="w-4 h-4 text-[#FF4B20]" />
              Track Your Order
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
