import React from 'react';
import { Heart, ShoppingBag, Star, Zap } from 'lucide-react';
import { Product } from '../types';
import { formatPKR } from '../utils/ecommerce';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct
}) => {
  const discountPercent =
    product.compareAtPrice > product.price
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : 0;

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleWishlist(product.id);
  };

  return (
    <div
      onClick={() => onSelectProduct(product)}
      className="group relative bg-white rounded-[22px] border border-[#EEE2CB] hover:border-[#C99A2C]/60 shadow-[0_10px_26px_rgba(6,46,37,0.06)] hover:shadow-[0_14px_32px_rgba(6,46,37,0.12)] transition-all duration-200 flex flex-col justify-between overflow-hidden cursor-pointer"
    >
      {/* Top Image Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-gray-50">
        <img
          src={product.images[0] || '/images/product_garlic_chopper_1793262566927.jpg'}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full aspect-square object-cover object-center group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              'https://placehold.co/400x400/f5e8d8/063d31?text=' + encodeURIComponent(product.name);
          }}
        />

        {/* Badges on top left */}
        <div className="absolute top-2 left-2 flex flex-col gap-1 items-start z-10">
          {discountPercent > 0 && (
            <span className="bg-[#C99A2C] text-[#062E25] text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-xs uppercase tracking-wide">
              {discountPercent}% OFF
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-[#0A4A39] text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow-xs uppercase">
              Best Seller
            </span>
          )}
          {product.isNewArrival && (
            <span className="bg-amber-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow-xs uppercase">
              New
            </span>
          )}
        </div>

        {/* Wishlist Button top right */}
        <button
          onClick={handleWishlistClick}
          className={`absolute top-2 right-2 p-1.5 rounded-full backdrop-blur-xs transition-colors z-10 cursor-pointer ${
            isWishlisted
              ? 'bg-[#C99A2C] text-[#062E25]'
              : 'bg-white/80 hover:bg-white text-gray-600 hover:text-[#C99A2C]'
          } shadow-xs`}
          title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-label="Wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Low Stock Warning */}
        {product.stock > 0 && product.stock <= product.lowStockThreshold && (
          <div className="absolute bottom-2 left-2 right-2 bg-amber-500/90 text-white text-[9px] font-bold py-0.5 px-2 rounded text-center backdrop-blur-xs">
            Only {product.stock} left in stock!
          </div>
        )}
      </div>

      {/* Content Details */}
      <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between gap-2.5">
        <div>
          {/* Category */}
          <span className="text-[10px] font-black tracking-wider uppercase text-[#A87C16]">
            {product.categoryName || 'Kitchen Gadgets'}
          </span>

          {/* Product Name */}
          <h3 className="text-xs sm:text-sm font-bold text-[#202020] line-clamp-2 mt-0.5 group-hover:text-[#0A4A39] transition-colors leading-snug">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mt-1 text-[11px] text-gray-500">
            <div className="flex items-center text-[#C99A2C]">
              <Star className="w-3 h-3 fill-current" />
            </div>
            <span className="font-bold text-gray-700">{product.rating.toFixed(1)}</span>
            <span className="text-[10px] text-gray-400">({product.reviewCount})</span>
            <span className="text-emerald-700 font-semibold text-[10px] ml-auto flex items-center gap-0.5">
              <Zap className="w-2.5 h-2.5 fill-current" /> Fast Dispatch
            </span>
          </div>
        </div>

        {/* Price & Add to Cart */}
        <div className="pt-2 border-t border-gray-100 flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <div className="flex items-baseline gap-1.5">
              <span className="text-sm sm:text-base font-extrabold text-[#062E25] tracking-tight">
                {formatPKR(product.price)}
              </span>
              {product.compareAtPrice > product.price && (
                <span className="text-[11px] text-gray-400 line-through">
                  {formatPKR(product.compareAtPrice)}
                </span>
              )}
            </div>
            <span className="text-[9px] text-[#0A4A39] font-bold">Free Shipping • COD</span>
          </div>

          <button
            onClick={handleAddToCartClick}
            disabled={product.stock <= 0}
            className={`px-3.5 py-1.5 rounded-full text-xs font-black flex items-center gap-1.5 transition-all shadow-xs cursor-pointer ${
              product.stock <= 0
                ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                : 'bg-[#062E25] hover:bg-[#0A4A39] text-[#F5D98B] active:scale-95'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">{product.stock <= 0 ? 'Out of Stock' : 'Add'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
