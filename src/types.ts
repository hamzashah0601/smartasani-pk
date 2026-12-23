export type ProductCategory = 
  | 'kitchen-gadgets'
  | 'home-decor'
  | 'smart-home'
  | 'storage-organizers'
  | 'appliances'
  | 'lighting'
  | 'bathroom'
  | 'office-gadgets'
  | 'deals';

export interface ProductVariant {
  id: string;
  name: string; // e.g. "Mint Green", "Warm White 30cm"
  sku: string;
  priceModifier?: number;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  categoryName: string;
  shortDescription: string;
  description: string;
  price: number;
  compareAtPrice: number;
  cogs: number; // Cost of Goods Sold / Supplier Cost
  sku: string;
  images: string[];
  stock: number;
  lowStockThreshold: number;
  variants: ProductVariant[];
  rating: number;
  reviewCount: number;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isPublished: boolean;
  supplierLink?: string;
  supplierName?: string;
  weightGrams?: number;
  dimensions?: string;
  specifications: Record<string, string>;
  features: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CategoryItem {
  id: string;
  slug: ProductCategory;
  name: string;
  description: string;
  image: string;
  productCount: number;
  displayOrder: number;
  isPublished: boolean;
  iconName?: string;
}

export interface CartItem {
  productId: string;
  product: Product;
  variantId?: string;
  variantName?: string;
  unitPrice: number;
  quantity: number;
}

export type OrderStatus = 
  | 'Pending Confirmation'
  | 'Confirmed'
  | 'Processing'
  | 'Packed'
  | 'Dispatched'
  | 'Delivered'
  | 'Cancelled'
  | 'Failed Delivery'
  | 'Returned'
  | 'Refund Pending'
  | 'Refunded';

export type PaymentMethod = 'Cash on Delivery' | 'Bank Transfer (IBFT)' | 'Online Card';
export type PaymentStatus = 'Pending COD Collection' | 'Paid' | 'Remitted' | 'Refunded';
export type FulfilmentStatus = 'Unfulfilled' | 'Assigned to Supplier' | 'Packed' | 'Handed to Courier' | 'Delivered';

export interface OrderTimelineEvent {
  timestamp: string;
  status: OrderStatus;
  note: string;
  actor: string;
}

export interface OrderCustomer {
  fullName: string;
  phone: string;
  email?: string;
  province: string;
  city: string;
  area: string;
  address: string;
  postalCode?: string;
  deliveryNotes?: string;
}

export interface Order {
  id: string; // SA-XXXXX
  orderNumber: string;
  customer: OrderCustomer;
  items: CartItem[];
  subtotal: number;
  discountAmount: number;
  discountCode?: string;
  shippingCharges: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  fulfilmentStatus: FulfilmentStatus;
  courierName?: 'TCS Express' | 'Leopards Courier' | 'Call Courier' | 'M&P Express' | 'Trax';
  trackingNumber?: string;
  estimatedDeliveryDate?: string;
  cogsTotal: number;
  supplierCost: number;
  internalNotes: string;
  timeline: OrderTimelineEvent[];
  createdAt: string;
  updatedAt: string;
}

export interface DiscountCode {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number; // e.g. 10 for 10% or 300 for Rs. 300
  minOrderValue: number;
  freeShipping?: boolean;
  isActive: boolean;
  usageCount: number;
  maxUsageLimit?: number;
  validUntil?: string;
  categoryRestriction?: ProductCategory;
}

export interface ExpenseRecord {
  id: string;
  title: string;
  category: 'packaging' | 'advertising' | 'courier_flyers' | 'software' | 'warehouse' | 'other';
  amount: number;
  date: string;
  notes?: string;
}

export interface CODReconciliationRecord {
  id: string;
  courierName: string;
  batchNumber: string;
  totalCollected: number;
  courierFee: number;
  netRemitted: number;
  status: 'Pending Remittance' | 'Reconciled' | 'Disputed';
  date: string;
  orderIds: string[];
}

export interface ReturnRequest {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  productName: string;
  reason: string;
  proofImages?: string[];
  status: 'Pending Review' | 'Approved - Return Label Issued' | 'Item Received' | 'Replacement Dispatched' | 'Refund Completed' | 'Rejected';
  refundAmount?: number;
  createdAt: string;
  adminNotes?: string;
}

export type StaffRole = 'Owner' | 'Administrator' | 'Order Manager' | 'Product Manager' | 'Customer Support' | 'Analyst';

export interface AdminUser {
  id: string;
  fullName: string;
  email: string;
  role: StaffRole;
  isActive: boolean;
  lastLogin?: string;
}

export interface ReviewItem {
  id: string;
  productId: string;
  productName: string;
  customerName: string;
  rating: number; // 1-5
  comment: string;
  date: string;
  isVerifiedPurchase: boolean;
  city: string;
}

export interface StoreSettings {
  storeName: string;
  tagline: string;
  primaryPhone: string;
  supportEmail: string;
  instagramHandle?: string;
  storeAddress?: string;
  freeShippingThreshold: number;
  standardShippingFee: number;
  isCodEnabled: boolean;
  isOnlineCardEnabled: boolean;
  announcementText: string;
  replacementPolicyDays: number;
}
