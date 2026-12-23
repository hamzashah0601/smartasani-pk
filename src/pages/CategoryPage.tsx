import React, { useState, useMemo } from 'react';
import { ChevronRight, Filter, SlidersHorizontal, X, ArrowUpDown } from 'lucide-react';
import { Product, CategoryItem } from '../types';
import { ProductCard } from '../components/ProductCard';
import { formatPKR } from '../utils/ecommerce';

interface CategoryPageProps {
  categorySlug: string;
  categories: CategoryItem[];
  products: Product[];
  wishlistIds: string[];
  searchQuery?: string;
  onSelectCategory: (slug: string) => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onBackToHome: () => void;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({
  categorySlug,
  categories,
  products,
  wishlistIds,
  searchQuery,
  onSelectCategory,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
  onBackToHome
}) => {
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'popularity' | 'newest'>('featured');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number>(6000);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const currentCategory = categories.find((c) => c.slug === categorySlug);
  const categoryTitle = searchQuery
    ? `Search Results for "${searchQuery}"`
    : currentCategory?.name || (categorySlug === 'all' ? 'All Products' : 'Products');

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (!p.isPublished) return false;
      // Category filter
      if (categorySlug && categorySlug !== 'all') {
        if (categorySlug === 'deals') {
          if (p.compareAtPrice <= p.price) return false;
        } else if (p.category !== categorySlug) {
          return false;
        }
      }
      // Search query filter
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(q);
        const matchesDesc = p.shortDescription.toLowerCase().includes(q);
        const matchesCat = p.categoryName.toLowerCase().includes(q);
        if (!matchesName && !matchesDesc && !matchesCat) return false;
      }
      // In stock filter
      if (inStockOnly && p.stock <= 0) return false;
      // Price filter
      if (p.price > maxPrice) return false;

      return true;
    });
  }, [products, categorySlug, searchQuery, inStockOnly, maxPrice]);

  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    if (sortBy === 'price-asc') {
      return list.sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return list.sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'popularity') {
      return list.sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount);
    }
    if (sortBy === 'newest') {
      return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    // 'featured'
    return list;
  }, [filteredProducts, sortBy]);

  const handleResetFilters = () => {
    setInStockOnly(false);
    setMaxPrice(6000);
    setSortBy('featured');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4 sm:py-8 space-y-6">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs font-medium text-gray-500">
        <button onClick={onBackToHome} className="hover:text-[#FF4B20] cursor-pointer">
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
        <span className="text-[#063D31] font-bold">{categoryTitle}</span>
      </nav>

      {/* Header & Description */}
      <div className="bg-[#FFF8EF] p-5 sm:p-6 rounded-2xl border border-[#F5E8D8] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#063D31]">{categoryTitle}</h1>
          <p className="text-xs text-gray-600 mt-1">
            {currentCategory?.description ||
              'Explore innovative household gadgets with Cash on Delivery and 7-day replacement across Pakistan.'}
          </p>
        </div>
        <div className="text-xs font-bold bg-white text-[#075C43] px-3.5 py-2 rounded-xl border border-gray-200 shrink-0">
          Showing {sortedProducts.length} {sortedProducts.length === 1 ? 'Product' : 'Products'}
        </div>
      </div>

      {/* Main Grid: Sidebar Filters on Left + Products on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Desktop Sidebar Filters */}
        <div className="hidden lg:block bg-white p-5 rounded-2xl border border-gray-200/80 shadow-2xs space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h3 className="text-sm font-extrabold text-[#063D31] flex items-center gap-1.5">
              <Filter className="w-4 h-4 text-[#FF4B20]" />
              Filter Catalog
            </h3>
            <button
              onClick={handleResetFilters}
              className="text-[11px] font-bold text-gray-400 hover:text-[#FF4B20] cursor-pointer"
            >
              Reset All
            </button>
          </div>

          {/* Categories Nav in Sidebar */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider">
              Categories
            </h4>
            <div className="space-y-1">
              <button
                onClick={() => onSelectCategory('all')}
                className={`w-full text-left text-xs py-1.5 px-2 rounded-lg font-medium transition-colors cursor-pointer ${
                  categorySlug === 'all' || !categorySlug
                    ? 'bg-[#FFF8EF] text-[#FF4B20] font-bold'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                All Products ({products.filter((p) => p.isPublished).length})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.slug)}
                  className={`w-full text-left text-xs py-1.5 px-2 rounded-lg font-medium transition-colors cursor-pointer ${
                    categorySlug === cat.slug
                      ? 'bg-[#FFF8EF] text-[#FF4B20] font-bold'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {cat.name} ({cat.productCount})
                </button>
              ))}
            </div>
          </div>

          {/* Price Filter */}
          <div className="space-y-3 pt-3 border-t border-gray-100">
            <div className="flex items-center justify-between text-xs font-bold text-gray-800">
              <span>Max Price</span>
              <span className="text-[#075C43] font-mono">{formatPKR(maxPrice)}</span>
            </div>
            <input
              type="range"
              min={700}
              max={6000}
              step={100}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#FF4B20] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400">
              <span>Rs. 700</span>
              <span>Rs. 6,000</span>
            </div>
          </div>

          {/* Availability Filter */}
          <div className="pt-3 border-t border-gray-100">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-gray-700">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="w-4 h-4 rounded text-[#FF4B20] focus:ring-[#FF4B20] cursor-pointer"
              />
              <span>In Stock Only</span>
            </label>
          </div>
        </div>

        {/* Right Section: Sort Bar + Product Grid */}
        <div className="lg:col-span-3 space-y-4">
          {/* Sorting & Filter toggle on Mobile */}
          <div className="bg-white p-3 sm:p-4 rounded-xl border border-gray-200/80 flex items-center justify-between gap-3">
            <button
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="lg:hidden px-3 py-1.5 bg-gray-100 text-gray-800 text-xs font-bold rounded-lg flex items-center gap-1.5"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            <div className="flex items-center gap-2 ml-auto text-xs">
              <span className="text-gray-500 font-medium hidden sm:inline">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-bold text-gray-800 focus:outline-none focus:border-[#FF4B20] cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="popularity">Popularity (Best Rated)</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>
          </div>

          {/* Mobile Filter Drawer */}
          {mobileFilterOpen && (
            <div className="lg:hidden bg-white p-4 rounded-xl border border-gray-200 space-y-4">
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-xs font-bold text-gray-800">Filter Products</span>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="text-gray-400 hover:text-gray-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  Max Price: {formatPKR(maxPrice)}
                </label>
                <input
                  type="range"
                  min={700}
                  max={6000}
                  step={100}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#FF4B20]"
                />
              </div>

              <label className="flex items-center gap-2 text-xs font-bold text-gray-700">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="w-4 h-4 text-[#FF4B20]"
                />
                <span>In Stock Only</span>
              </label>

              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full py-2 bg-[#FF4B20] text-white text-xs font-bold rounded-lg"
              >
                Apply Filters
              </button>
            </div>
          )}

          {/* Product Cards Grid */}
          {sortedProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center space-y-3">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 mx-auto">
                <Filter className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-gray-800">No products match your criteria</h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto">
                Try adjusting your price filter or selecting another category to see available items.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-2 px-5 py-2 bg-[#FF4B20] text-white text-xs font-bold rounded-lg hover:bg-[#e03d15] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
              {sortedProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  isWishlisted={wishlistIds.includes(p.id)}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={onAddToCart}
                  onSelectProduct={onSelectProduct}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
