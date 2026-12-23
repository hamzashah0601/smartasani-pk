import { CartItem, DiscountCode } from '../types';

/**
 * Format currency in Pakistani Rupees (PKR)
 * Example: 1399 -> "Rs. 1,399"
 */
export function formatPKR(amount: number): string {
  const rounded = Math.round(amount || 0);
  return `Rs. ${rounded.toLocaleString('en-PK')}`;
}

/**
 * Gross Profit = Net Product Revenue − Cost of Goods Sold (COGS)
 */
export function calculateGrossProfit(netProductRevenue: number, cogs: number): number {
  return (netProductRevenue || 0) - (cogs || 0);
}

/**
 * Net Profit = Net Product Revenue − Cost of Goods Sold − Operating Expenses − Shipping Costs − Payment Fees
 */
export function calculateNetProfit(
  netProductRevenue: number,
  cogs: number,
  operatingExpenses: number = 0,
  shippingCosts: number = 0,
  paymentFees: number = 0
): number {
  return (
    (netProductRevenue || 0) -
    (cogs || 0) -
    (operatingExpenses || 0) -
    (shippingCosts || 0) -
    (paymentFees || 0)
  );
}

/**
 * Validates Pakistani mobile phone numbers
 * Valid formats: 03001234567, 0300-1234567, +923001234567, 923001234567
 */
export function validatePakistaniPhone(phone: string): { isValid: boolean; formatted: string } {
  if (!phone) return { isValid: false, formatted: '' };
  const cleaned = phone.replace(/[\s-]/g, '');
  
  // Format starting with +92 or 92
  let normalized = cleaned;
  if (normalized.startsWith('+92')) {
    normalized = '0' + normalized.slice(3);
  } else if (normalized.startsWith('92') && normalized.length === 12) {
    normalized = '0' + normalized.slice(2);
  }

  // Must match 03XXXXXXXXX (11 digits, starting with 03)
  const regex = /^03[0-9]{9}$/;
  const isValid = regex.test(normalized);

  // Presentable display format: 03XX-XXXXXXX
  const formatted = isValid
    ? `${normalized.slice(0, 4)}-${normalized.slice(4)}`
    : phone;

  return { isValid, formatted };
}

/**
 * Generate a unique Pakistani order number e.g. SA-84920
 */
export function generateOrderNumber(): string {
  const randomPart = Math.floor(10000 + Math.random() * 90000);
  return `SA-${randomPart}`;
}

/**
 * Validate discount voucher code against cart subtotal
 */
export function validateDiscount(
  discount: DiscountCode | undefined | null,
  cartSubtotal: number
): { isValid: boolean; discountAmount: number; message: string; freeShipping: boolean } {
  if (!discount) {
    return { isValid: false, discountAmount: 0, message: 'Invalid coupon code', freeShipping: false };
  }

  if (!discount.isActive) {
    return { isValid: false, discountAmount: 0, message: 'Coupon code is no longer active', freeShipping: false };
  }

  if (discount.maxUsageLimit && discount.usageCount >= discount.maxUsageLimit) {
    return { isValid: false, discountAmount: 0, message: 'Coupon code usage limit has been reached', freeShipping: false };
  }

  if (discount.validUntil && new Date(discount.validUntil).getTime() < Date.now()) {
    return { isValid: false, discountAmount: 0, message: 'Coupon code has expired', freeShipping: false };
  }

  if (cartSubtotal < discount.minOrderValue) {
    return {
      isValid: false,
      discountAmount: 0,
      message: `Minimum order value of ${formatPKR(discount.minOrderValue)} required for this coupon`,
      freeShipping: false
    };
  }

  let discountAmount = 0;
  if (discount.type === 'percentage') {
    discountAmount = Math.round((cartSubtotal * discount.value) / 100);
  } else {
    discountAmount = Math.min(discount.value, cartSubtotal);
  }

  return {
    isValid: true,
    discountAmount,
    message: discount.freeShipping
      ? 'Free Shipping Coupon Applied!'
      : `Discount of ${formatPKR(discountAmount)} applied!`,
    freeShipping: Boolean(discount.freeShipping)
  };
}

/**
 * Calculate cart subtotal, discount, shipping, and grand total
 */
export function calculateCartTotals(
  items: CartItem[],
  discount?: DiscountCode | null,
  freeShippingThreshold: number = 0,
  flatShippingRate: number = 0
): {
  subtotal: number;
  discountAmount: number;
  shippingCharges: number;
  total: number;
  cogsTotal: number;
  itemCount: number;
} {
  const subtotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const cogsTotal = items.reduce((acc, item) => acc + (item.product.cogs || item.unitPrice * 0.5) * item.quantity, 0);
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  let discountAmount = 0;
  let isFreeShippingFromCoupon = false;

  if (discount) {
    const result = validateDiscount(discount, subtotal);
    if (result.isValid) {
      discountAmount = result.discountAmount;
      if (result.freeShipping) {
        isFreeShippingFromCoupon = true;
      }
    }
  }

  let shippingCharges = 0;
  if (items.length > 0) {
    if (isFreeShippingFromCoupon || freeShippingThreshold === 0 || subtotal >= freeShippingThreshold) {
      shippingCharges = 0;
    } else {
      shippingCharges = flatShippingRate;
    }
  }

  const total = Math.max(0, subtotal - discountAmount + shippingCharges);

  return {
    subtotal,
    discountAmount,
    shippingCharges,
    total,
    cogsTotal,
    itemCount
  };
}
