import React, { useState } from 'react';
import {
  Heart,
  ShoppingBag,
  Zap,
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
  CheckCircle2,
  ChevronRight,
  Share2,
  Clock,
  Sparkles,
  MessageSquare
} from 'lucide-react';
import { Product, CartItem, ReviewItem } from '../types';
import { formatPKR } from '../utils/ecommerce';
import { ProductCard } from '../components/ProductCard';

// Extra gallery views are derived from the same original product photo
// (marked with #sa-view-N in seedData) using crop/zoom, so the product
// shown is always the exact same item.
const getImageViewStyle = (src?: string): React.CSSProperties => {
  const match = src?.match(/#sa-view-(\d+)$/);
  if (!match) return {};
  switch (match[1]) {
    case '1':
      return { transform: 'scale(1.35)', transformOrigin: 'center center' };
    case '2':
      return { transform: 'scale(1.55)', transformOrigin: '25% 25%' };
    case '3':
      return { transform: 'scale(1.55)', transformOrigin: '75% 75%' };
    case '4':
      return {
        transform: 'scale(1.25)',
        transformOrigin: '50% 20%',
        filter: 'saturate(1.08) contrast(1.03)'
      };
    default:
      return {
        objectFit: 'contain',
        backgroundColor: '#FFF8EF',
        padding: '7%',
        boxSizing: 'border-box'
      };
  }
};

interface ProductDetailPageProps {
  product: Product;
  allProducts: Product[];
  wishlistIds: string[];
  reviews: ReviewItem[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, variantId?: string, quantity?: number) => void;
  onBuyNow: (product: Product, variantId?: string, quantity?: number) => void;
  onSelectProduct: (product: Product) => void;
  onBackToHome: () => void;
  onAddReview: (review: ReviewItem) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  allProducts,
  wishlistIds,
  reviews,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onSelectProduct,
  onBackToHome,
  onAddReview
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    product.variants && product.variants.length > 0 ? product.variants[0].id : undefined
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'features' | 'specs' | 'reviews'>('features');
  const [copiedLink, setCopiedLink] = useState(false);

  // Review form state
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewCity, setNewReviewCity] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const isWishlisted = wishlistIds.includes(product.id);
  const productReviews = reviews.filter((r) => r.productId === product.id);

  const selectedVariant = product.variants?.find((v) => v.id === selectedVariantId);
  const currentPrice = (product.price || 0) + (selectedVariant?.priceModifier || 0);
  const discountPercent =
    product.compareAtPrice > currentPrice
      ? Math.round(((product.compareAtPrice - currentPrice) / product.compareAtPrice) * 100)
      : 0;

  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id && p.category === product.category && p.isPublished)
    .slice(0, 4);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor || !newReviewComment) return;

    const newRev: ReviewItem = {
      id: `rev-${Date.now()}`,
      productId: product.id,
      productName: product.name,
      customerName: newReviewAuthor,
      city: newReviewCity || 'Pakistan',
      rating: newReviewRating,
      comment: newReviewComment,
      date: new Date().toISOString().slice(0, 10),
      isVerifiedPurchase: true
    };
    onAddReview(newRev);
    setReviewSubmitted(true);
    setNewReviewComment('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4 sm:py-8 space-y-8 sm:space-y-12">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs font-medium text-gray-500 overflow-x-auto no-scrollbar">
        <button onClick={onBackToHome} className="hover:text-[#FF4B20] cursor-pointer">
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
        <span className="capitalize hover:text-[#075C43]">{product.categoryName}</span>
        <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
        <span className="text-[#063D31] font-bold truncate max-w-[200px] sm:max-w-md">
          {product.name}
        </span>
      </nav>

      {/* Main PDP Grid: Gallery Left + Details Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* LEFT: Image Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-square w-full rounded-2xl bg-white border border-gray-200 overflow-hidden shadow-xs">
            <img
              src={
                product.images[selectedImageIndex] ||
                product.images[0] ||
                '/images/product_garlic_chopper_1793262566927.jpg'
              }
              alt={product.name}
              style={getImageViewStyle(product.images[selectedImageIndex] || product.images[0])}
              className="w-full h-full aspect-square object-cover object-center"
            />
            {discountPercent > 0 && (
              <span className="absolute top-4 left-4 bg-[#FF4B20] text-white text-xs font-black px-3 py-1 rounded-md uppercase tracking-wider shadow-xs">
                SAVE {discountPercent}%
              </span>
            )}
            <button
              onClick={() => onToggleWishlist(product.id)}
              className={`absolute top-4 right-4 p-2.5 rounded-full shadow-md backdrop-blur-xs transition-colors cursor-pointer ${
                isWishlisted
                  ? 'bg-[#FF4B20] text-white'
                  : 'bg-white/90 text-gray-700 hover:text-[#FF4B20]'
              }`}
              title="Add to wishlist"
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-20 h-20 aspect-square rounded-xl border-2 overflow-hidden bg-white transition-all cursor-pointer shrink-0 ${
                    selectedImageIndex === idx
                      ? 'border-[#FF4B20] shadow-xs'
                      : 'border-gray-200 hover:border-gray-400 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} style={getImageViewStyle(img)} className="w-full h-full aspect-square object-cover object-center" />
                </button>
              ))}
            </div>
          )}

          {/* Social Proof Notice */}
          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200/60 flex items-center gap-3 text-xs text-[#075C43]">
            <Sparkles className="w-4 h-4 text-[#FF4B20] shrink-0" />
            <span className="font-semibold">
              Over <strong>{product.reviewCount * 3 + 45}</strong> Pakistani customers have purchased this item this month.
            </span>
          </div>
        </div>

        {/* RIGHT: Product Information & Purchase Module */}
        <div className="lg:col-span-6 space-y-6">
          {/* Title & Category */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#075C43] bg-emerald-50 px-2.5 py-1 rounded">
                {product.categoryName}
              </span>
              <button
                onClick={handleShare}
                className="text-xs text-gray-500 hover:text-[#063D31] flex items-center gap-1 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{copiedLink ? 'Link Copied!' : 'Share'}</span>
              </button>
            </div>

            <h1 className="text-xl sm:text-3xl font-black text-[#063D31] leading-tight">
              {product.name}
            </h1>

            {/* Rating & Stock */}
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <div className="flex items-center text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'
                    }`}
                  />
                ))}
                <span className="ml-1.5 font-bold text-gray-800">{product.rating.toFixed(1)}</span>
                <span className="text-gray-400 ml-1">({productReviews.length || product.reviewCount} customer reviews)</span>
              </div>
              <span className="text-gray-300">•</span>
              <div className="flex items-center gap-1.5 font-bold text-emerald-700">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>In Stock ({product.stock} units available)</span>
              </div>
            </div>
          </div>

          {/* Pricing Section */}
          <div className="p-4 bg-white rounded-xl border border-gray-200/80 shadow-2xs space-y-1">
            <div className="flex items-baseline gap-3">
              <span className="text-2xl sm:text-3xl font-black text-[#063D31]">
                {formatPKR(currentPrice)}
              </span>
              {product.compareAtPrice > currentPrice && (
                <span className="text-sm sm:text-base text-gray-400 line-through font-medium">
                  {formatPKR(product.compareAtPrice)}
                </span>
              )}
              {discountPercent > 0 && (
                <span className="text-xs font-extrabold text-[#FF4B20] bg-orange-50 px-2 py-0.5 rounded">
                  Save {discountPercent}%
                </span>
              )}
            </div>
            <p className="text-xs font-bold text-[#FF4B20]">
              FREE SHIPPING + CASH ON DELIVERY AVAILABLE
            </p>
          </div>

          {/* Short Description */}
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Product Variants (if any) */}
          {product.variants && product.variants.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#063D31] block">
                Select Option / Color: <span className="font-semibold text-gray-600">{selectedVariant?.name}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariantId(v.id)}
                    className={`px-3.5 py-2 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                      selectedVariantId === v.id
                        ? 'border-[#FF4B20] bg-[#FFF8EF] text-[#FF4B20] shadow-xs'
                        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-400'
                    }`}
                  >
                    {v.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Selector & Action Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-gray-700">Quantity:</span>
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-gray-600 hover:bg-gray-100 font-bold transition-colors cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="px-4 py-2 text-xs font-extrabold text-gray-900 min-w-[36px] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="px-3 py-2 text-gray-600 hover:bg-gray-100 font-bold transition-colors cursor-pointer"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <span className="text-[11px] text-gray-400">Total: {formatPKR(currentPrice * quantity)}</span>
            </div>

            {/* Add to Cart & Buy Now Buttons (Orange & Deep Green matching screenshot) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {/* Orange Add to Cart */}
              <button
                onClick={() => onAddToCart(product, selectedVariantId, quantity)}
                disabled={product.stock <= 0}
                className="w-full py-3.5 px-4 bg-[#FF4B20] hover:bg-[#e03d15] text-white font-extrabold text-sm rounded-xl flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-98 cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Add to Cart</span>
              </button>

              {/* Deep Green Buy Now */}
              <button
                onClick={() => onBuyNow(product, selectedVariantId, quantity)}
                disabled={product.stock <= 0}
                className="w-full py-3.5 px-4 bg-[#075C43] hover:bg-[#063D31] text-white font-extrabold text-sm rounded-xl flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-98 cursor-pointer"
              >
                <Zap className="w-5 h-5" />
                <span>Buy Now (Cash on Delivery)</span>
              </button>
            </div>
          </div>

          {/* Trust Value Propositions */}
          <div className="p-4 bg-gray-50/80 rounded-xl border border-gray-200/60 space-y-2.5 text-xs text-gray-700">
            <div className="flex items-center gap-2.5">
              <Truck className="w-4 h-4 text-[#075C43] shrink-0" />
              <span><strong>100% Free Delivery (2-4 business days)</strong> all over Pakistan via TCS & Leopards</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#FF4B20] shrink-0" />
              <span><strong>Cash on Delivery:</strong> Inspect packet before handing over money</span>
            </div>
            <div className="flex items-center gap-2.5">
              <RotateCcw className="w-4 h-4 text-[#075C43] shrink-0" />
              <span><strong>7-Day Replacement Guarantee:</strong> Zero hassle courier replacement</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs: Features / Specs / Reviews */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-2xs">
        <div className="flex border-b border-gray-200 bg-gray-50">
          <button
            onClick={() => setActiveTab('features')}
            className={`py-3.5 px-6 text-xs sm:text-sm font-bold transition-colors cursor-pointer border-b-2 ${
              activeTab === 'features'
                ? 'border-[#FF4B20] text-[#FF4B20] bg-white'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Key Benefits & Features
          </button>
          <button
            onClick={() => setActiveTab('specs')}
            className={`py-3.5 px-6 text-xs sm:text-sm font-bold transition-colors cursor-pointer border-b-2 ${
              activeTab === 'specs'
                ? 'border-[#FF4B20] text-[#FF4B20] bg-white'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Technical Specifications
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`py-3.5 px-6 text-xs sm:text-sm font-bold transition-colors cursor-pointer border-b-2 flex items-center gap-1.5 ${
              activeTab === 'reviews'
                ? 'border-[#FF4B20] text-[#FF4B20] bg-white'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <span>Customer Reviews</span>
            <span className="bg-emerald-100 text-emerald-800 text-[10px] px-1.5 py-0.5 rounded font-bold">
              {productReviews.length || product.reviewCount}
            </span>
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {activeTab === 'features' && (
            <div className="space-y-4">
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                {product.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
                {product.features?.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-[#075C43] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <tbody>
                  {Object.entries(product.specifications || {}).map(([key, val], idx) => (
                    <tr
                      key={key}
                      className={idx % 2 === 0 ? 'bg-gray-50/80' : 'bg-white'}
                    >
                      <td className="py-2.5 px-4 font-bold text-gray-700 w-1/3 border-b border-gray-100">
                        {key}
                      </td>
                      <td className="py-2.5 px-4 text-gray-600 border-b border-gray-100">
                        {val}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-white">
                    <td className="py-2.5 px-4 font-bold text-gray-700 border-b border-gray-100">
                      SKU Code
                    </td>
                    <td className="py-2.5 px-4 text-gray-600 font-mono border-b border-gray-100">
                      {product.sku}
                    </td>
                  </tr>
                  <tr className="bg-gray-50/80">
                    <td className="py-2.5 px-4 font-bold text-gray-700">Weight & Size</td>
                    <td className="py-2.5 px-4 text-gray-600">
                      {product.weightGrams}g • {product.dimensions || 'Standard'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-8">
              {/* Reviews Summary */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-[#FFF8EF] rounded-xl border border-[#F5E8D8]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-3xl font-black text-[#063D31]">{product.rating.toFixed(1)}</span>
                    <div className="flex text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Based on {productReviews.length || product.reviewCount} verified Pakistani ratings
                  </p>
                </div>
              </div>

              {/* Existing Reviews List */}
              <div className="space-y-4">
                {productReviews.length === 0 ? (
                  <p className="text-xs text-gray-500 italic">No reviews yet for this product. Be the first to review!</p>
                ) : (
                  productReviews.map((rev) => (
                    <div key={rev.id} className="p-4 rounded-xl border border-gray-100 bg-white space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-gray-800">{rev.customerName}</span>
                          <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded font-semibold">
                            Verified Buyer ({rev.city})
                          </span>
                        </div>
                        <span className="text-[11px] text-gray-400">{rev.date}</span>
                      </div>
                      <div className="flex text-amber-500">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-current' : 'text-gray-200'}`}
                          />
                        ))}
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>

              {/* Submit Review Form */}
              <div className="pt-4 border-t border-gray-200">
                <h4 className="text-sm font-bold text-[#063D31] mb-3">Leave a Review</h4>
                {reviewSubmitted ? (
                  <div className="p-3 bg-emerald-50 text-emerald-800 text-xs font-semibold rounded-lg">
                    Thank you! Your verified review has been recorded.
                  </div>
                ) : (
                  <form onSubmit={handleSubmitReview} className="space-y-3 max-w-lg">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-bold text-gray-700 block mb-1">Your Name</label>
                        <input
                          type="text"
                          required
                          value={newReviewAuthor}
                          onChange={(e) => setNewReviewAuthor(e.target.value)}
                          placeholder="e.g. Asad Ali"
                          className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#FF4B20]"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-gray-700 block mb-1">City</label>
                        <input
                          type="text"
                          value={newReviewCity}
                          onChange={(e) => setNewReviewCity(e.target.value)}
                          placeholder="e.g. Lahore"
                          className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#FF4B20]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-700 block mb-1">Rating</label>
                      <select
                        value={newReviewRating}
                        onChange={(e) => setNewReviewRating(Number(e.target.value))}
                        className="px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#FF4B20]"
                      >
                        <option value={5}>⭐⭐⭐⭐⭐ 5 - Excellent</option>
                        <option value={4}>⭐⭐⭐⭐ 4 - Very Good</option>
                        <option value={3}>⭐⭐⭐ 3 - Good</option>
                        <option value={2}>⭐⭐ 2 - Average</option>
                        <option value={1}>⭐ 1 - Poor</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-700 block mb-1">Your Review</label>
                      <textarea
                        required
                        rows={3}
                        value={newReviewComment}
                        onChange={(e) => setNewReviewComment(e.target.value)}
                        placeholder="Tell others how this product solved your kitchen or home problem..."
                        className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#FF4B20]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-[#075C43] hover:bg-[#063D31] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                    >
                      Submit Review
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="space-y-4 pt-4">
          <h2 className="text-lg sm:text-xl font-black text-[#063D31]">
            Customers Also Bought
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {relatedProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                isWishlisted={wishlistIds.includes(p.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={(prod) => onAddToCart(prod)}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
