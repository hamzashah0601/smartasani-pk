import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag, Truck } from 'lucide-react';
import { CartItem, DiscountCode } from '../types';
import { formatPKR, calculateCartTotals } from '../utils/ecommerce';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  discounts: DiscountCode[];
  appliedDiscount: DiscountCode | null;
  onApplyDiscount: (discount: DiscountCode | null) => void;
  onUpdateQuantity: (productId: string, variantId: string | undefined, newQty: number) => void;
  onRemoveItem: (productId: string, variantId: string | undefined) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  discounts,
  appliedDiscount,
  onApplyDiscount,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  if (!isOpen) return null;

  const FREE_SHIPPING_THRESHOLD = 0;
  const totals = calculateCartTotals(items, appliedDiscount, 0, 0);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    setCouponSuccess('');
    const code = couponInput.trim().toUpperCase();
    if (!code) return;

    const found = discounts.find(d => d.code.toUpperCase() === code && d.isActive);
    if (!found) {
      setCouponError('Invalid or expired coupon code.');
      return;
    }

    if (totals.subtotal < found.minOrderValue) {
      setCouponError(`Min order value of ${formatPKR(found.minOrderValue)} required.`);
      return;
    }

    onApplyDiscount(found);
    setCouponSuccess(`Coupon ${found.code} applied successfully!`);
    setCouponInput('');
  };

  const handleRemoveCoupon = () => {
    onApplyDiscount(null);
    setCouponSuccess('');
    setCouponError('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between bg-white">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#FF4B20]" />
              <h2 className="text-base font-extrabold text-[#063D31]">
                Your Shopping Cart ({totals.itemCount})
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label="Close cart drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Meter */}
          <div className="bg-[#E6F4EA] px-5 py-3 border-b border-[#CEEAD6]">
            <div className="flex items-center gap-2 text-xs font-bold text-[#075C43] mb-1.5">
              <Truck className="w-4 h-4 text-[#075C43]" />
              <span className="text-[#075C43] flex items-center gap-1 font-extrabold">
                🎉 100% FREE Delivery Unlocked on All Products! (فری ڈلیوری)
              </span>
            </div>
            <div className="w-full h-2 bg-emerald-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#075C43] transition-all duration-300 rounded-full w-full"
              />
            </div>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-sm font-bold text-gray-700">Your cart is empty</h3>
                <p className="text-xs text-gray-400 max-w-xs">
                  Discover practical kitchen gadgets and smart home problem solvers to make your life easier.
                </p>
                <button
                  onClick={onClose}
                  className="mt-2 px-5 py-2 bg-[#FF4B20] text-white text-xs font-bold rounded-lg hover:bg-[#e03d15] cursor-pointer"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              items.map((item, idx) => (
                <div
                  key={`${item.productId}-${item.variantId || 'default'}-${idx}`}
                  className="flex gap-3 p-3 bg-white border border-gray-100 rounded-xl hover:border-gray-200 transition-colors"
                >
                  <img
                    src={item.product.images[0] || '/images/product_garlic_chopper_1793262566927.jpg'}
                    alt={item.product.name}
                    className="w-16 h-16 aspect-square object-cover object-center rounded-lg bg-gray-50 shrink-0 border border-gray-100"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-[#202020] truncate">
                        {item.product.name}
                      </h4>
                      {item.variantName && (
                        <p className="text-[11px] text-gray-500 font-medium">{item.variantName}</p>
                      )}
                      <p className="text-xs font-bold text-[#063D31] mt-0.5">
                        {formatPKR(item.unitPrice)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-1 border-t border-gray-50">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-gray-200 rounded-md overflow-hidden bg-gray-50">
                        <button
                          onClick={() =>
                            onUpdateQuantity(item.productId, item.variantId, item.quantity - 1)
                          }
                          className="px-2 py-0.5 text-gray-600 hover:bg-gray-200 text-xs font-bold transition-colors cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 py-0.5 text-xs font-bold text-gray-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            onUpdateQuantity(item.productId, item.variantId, item.quantity + 1)
                          }
                          className="px-2 py-0.5 text-gray-600 hover:bg-gray-200 text-xs font-bold transition-colors cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() => onRemoveItem(item.productId, item.variantId)}
                        className="text-gray-400 hover:text-red-500 p-1 transition-colors cursor-pointer"
                        title="Remove item"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Area */}
          {items.length > 0 && (
            <div className="p-4 sm:p-5 border-t border-gray-100 bg-gray-50/50 space-y-3">
              {/* Promo Code Input */}
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 absolute left-3 top-2.5 text-gray-400" />
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Coupon (e.g. WELCOME10)"
                    className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-[#FF4B20] uppercase font-mono"
                  />
                </div>
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-[#063D31] text-white text-xs font-bold rounded-lg hover:bg-[#075C43] transition-colors cursor-pointer"
                >
                  Apply
                </button>
              </form>

              {couponError && <p className="text-[11px] text-red-500 font-medium">{couponError}</p>}
              {couponSuccess && <p className="text-[11px] text-emerald-600 font-medium">{couponSuccess}</p>}

              {appliedDiscount && (
                <div className="flex items-center justify-between text-xs bg-emerald-50 text-emerald-800 p-2 rounded-lg border border-emerald-200">
                  <span className="font-bold flex items-center gap-1">
                    <Tag className="w-3 h-3 text-emerald-600" />
                    {appliedDiscount.code} applied
                  </span>
                  <button
                    onClick={handleRemoveCoupon}
                    className="text-emerald-700 hover:text-red-600 font-bold underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              )}

              {/* Order breakdown */}
              <div className="space-y-1.5 text-xs text-gray-600 pt-1">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-800">{formatPKR(totals.subtotal)}</span>
                </div>
                {totals.discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-medium">
                    <span>Discount</span>
                    <span>-{formatPKR(totals.discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping Across Pakistan</span>
                  <span className="font-semibold text-gray-800">
                    {totals.shippingCharges === 0 ? (
                      <span className="text-[#075C43] font-bold">FREE</span>
                    ) : (
                      formatPKR(totals.shippingCharges)
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-[#063D31] pt-2 border-t border-gray-200">
                  <span>Total (Cash on Delivery)</span>
                  <span className="text-base text-[#FF4B20]">{formatPKR(totals.total)}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={() => {
                  onClose();
                  onProceedToCheckout();
                }}
                className="w-full py-3 bg-[#FF4B20] hover:bg-[#e03d15] text-white font-extrabold text-sm rounded-xl flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-98 cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onClose}
                className="w-full text-center text-xs text-gray-500 hover:text-[#063D31] font-semibold py-1 cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
