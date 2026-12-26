import {
  Product,
  CategoryItem,
  Order,
  DiscountCode,
  ExpenseRecord,
  CODReconciliationRecord,
  ReturnRequest,
  AdminUser,
  ReviewItem,
  StoreSettings,
  CartItem,
  OrderStatus
} from '../types';
import {
  INITIAL_PRODUCTS,
  INITIAL_CATEGORIES,
  INITIAL_ORDERS,
  INITIAL_DISCOUNTS,
  INITIAL_EXPENSES,
  INITIAL_COD_RECONCILIATION,
  INITIAL_RETURNS,
  INITIAL_STAFF,
  INITIAL_REVIEWS,
  INITIAL_SETTINGS
} from '../data/seedData';
import { calculateGrossProfit, calculateNetProfit } from './ecommerce';

const KEYS = {
  PRODUCTS: 'smartasani_products_v11',
  CATEGORIES: 'smartasani_categories_v11',
  ORDERS: 'smartasani_orders_v1',
  DISCOUNTS: 'smartasani_discounts_v1',
  EXPENSES: 'smartasani_expenses_v1',
  COD_RECON: 'smartasani_cod_recon_v1',
  RETURNS: 'smartasani_returns_v1',
  STAFF: 'smartasani_staff_v1',
  REVIEWS: 'smartasani_reviews_v2',
  SETTINGS: 'smartasani_settings_v1',
  CART: 'smartasani_cart_v3',
  WISHLIST: 'smartasani_wishlist_v3',
  ADMIN_PIN: 'smartasani_admin_pin_v1',
  CLEAN_FLAG: 'smartasani_clean_state_v2'
};

export function normalizeAssetUrl(url: string): string {
  return typeof url === 'string' ? url.replace('/src/assets/images/', '/images/') : url;
}

// Automatic one-time cleanup of legacy mock orders/expenses and broken dev-only image URLs
function purgeMockOperationalDataIfNeeded(): void {
  try {
    if (typeof localStorage === 'undefined') return;
    const isCleaned = localStorage.getItem(KEYS.CLEAN_FLAG);
    if (!isCleaned) {
      localStorage.setItem(KEYS.ORDERS, JSON.stringify([]));
      localStorage.setItem(KEYS.EXPENSES, JSON.stringify([]));
      localStorage.setItem(KEYS.COD_RECON, JSON.stringify([]));
      localStorage.setItem(KEYS.RETURNS, JSON.stringify([]));
      localStorage.setItem(KEYS.CLEAN_FLAG, 'true');
    }

    // Rewrite any cached /src/assets/images/ URLs to /images/ for production builds
    for (const key of [KEYS.PRODUCTS, KEYS.CATEGORIES, KEYS.CART, KEYS.ORDERS]) {
      const raw = localStorage.getItem(key);
      if (raw && raw.includes('/src/assets/images/')) {
        localStorage.setItem(key, raw.split('/src/assets/images/').join('/images/'));
      }
    }
  } catch (e) {
    console.error('Error purging mock operational data:', e);
  }
}
purgeMockOperationalDataIfNeeded();

function getStored<T>(key: string, defaultValue: T): T {
  try {
    if (typeof localStorage === 'undefined') return defaultValue;
    const raw = localStorage.getItem(key);
    if (!raw) return defaultValue;
    return JSON.parse(raw);
  } catch (err) {
    console.error(`Error loading key ${key}:`, err);
    return defaultValue;
  }
}

function setStored<T>(key: string, value: T): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(key, JSON.stringify(value));
    // Dispatch custom event so multi-tab or reactive listeners update
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('smartasani_storage_update'));
    }
  } catch (err) {
    console.error(`Error saving key ${key}:`, err);
  }
}

export const StorageService = {
  // Products
  getProducts(): Product[] {
    return getStored<Product[]>(KEYS.PRODUCTS, INITIAL_PRODUCTS);
  },
  saveProduct(product: Product): Product {
    const products = this.getProducts();
    const existingIndex = products.findIndex(p => p.id === product.id);
    let updated: Product[];
    if (existingIndex >= 0) {
      updated = [...products];
      updated[existingIndex] = { ...product, updatedAt: new Date().toISOString() };
    } else {
      updated = [{ ...product, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }, ...products];
    }
    setStored(KEYS.PRODUCTS, updated);
    this.recalculateCategoryCounts();
    return product;
  },
  deleteProduct(productId: string): boolean {
    const products = this.getProducts().filter(p => p.id !== productId);
    setStored(KEYS.PRODUCTS, products);
    this.recalculateCategoryCounts();
    return true;
  },
  duplicateProduct(productId: string): Product | null {
    const products = this.getProducts();
    const original = products.find(p => p.id === productId);
    if (!original) return null;
    const duplicated: Product = {
      ...original,
      id: `prod-${Date.now()}`,
      name: `${original.name} (Copy)`,
      slug: `${original.slug}-copy-${Date.now().toString().slice(-4)}`,
      sku: `${original.sku}-CPY`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setStored(KEYS.PRODUCTS, [duplicated, ...products]);
    this.recalculateCategoryCounts();
    return duplicated;
  },

  // Categories
  getCategories(): CategoryItem[] {
    return getStored<CategoryItem[]>(KEYS.CATEGORIES, INITIAL_CATEGORIES);
  },
  saveCategory(category: CategoryItem): CategoryItem {
    const categories = this.getCategories();
    const existingIndex = categories.findIndex(c => c.id === category.id);
    let updated: CategoryItem[];
    if (existingIndex >= 0) {
      updated = [...categories];
      updated[existingIndex] = category;
    } else {
      updated = [...categories, category];
    }
    setStored(KEYS.CATEGORIES, updated);
    return category;
  },
  deleteCategory(categoryId: string): boolean {
    const categories = this.getCategories().filter(c => c.id !== categoryId);
    setStored(KEYS.CATEGORIES, categories);
    return true;
  },
  recalculateCategoryCounts(): void {
    const products = this.getProducts();
    const categories = this.getCategories();
    const updated = categories.map(cat => ({
      ...cat,
      productCount: products.filter(p => p.category === cat.slug && p.isPublished).length
    }));
    setStored(KEYS.CATEGORIES, updated);
  },

  // Orders
  getOrders(): Order[] {
    return getStored<Order[]>(KEYS.ORDERS, INITIAL_ORDERS);
  },
  getOrderById(orderId: string): Order | undefined {
    return this.getOrders().find(o => o.id === orderId || o.orderNumber === orderId);
  },
  createOrder(order: Order): Order {
    const orders = this.getOrders();
    const updated = [order, ...orders];
    setStored(KEYS.ORDERS, updated);

    // Safely decrement inventory for ordered items
    const products = this.getProducts();
    let inventoryChanged = false;
    for (const item of order.items) {
      const prodIndex = products.findIndex(p => p.id === item.productId);
      if (prodIndex >= 0) {
        const prod = products[prodIndex];
        prod.stock = Math.max(0, prod.stock - item.quantity);
        if (item.variantId && prod.variants) {
          const varIndex = prod.variants.findIndex(v => v.id === item.variantId);
          if (varIndex >= 0) {
            prod.variants[varIndex].stock = Math.max(0, prod.variants[varIndex].stock - item.quantity);
          }
        }
        inventoryChanged = true;
      }
    }
    if (inventoryChanged) {
      setStored(KEYS.PRODUCTS, products);
    }

    return order;
  },
  updateOrderStatus(
    orderId: string,
    newStatus: OrderStatus,
    note: string,
    actor: string,
    courierName?: Order['courierName'],
    trackingNumber?: string
  ): Order | null {
    const orders = this.getOrders();
    const orderIndex = orders.findIndex(o => o.id === orderId || o.orderNumber === orderId);
    if (orderIndex === -1) return null;

    const order = orders[orderIndex];
    order.orderStatus = newStatus;
    if (courierName) order.courierName = courierName;
    if (trackingNumber) order.trackingNumber = trackingNumber;

    if (newStatus === 'Delivered') {
      order.fulfilmentStatus = 'Delivered';
      if (order.paymentMethod === 'Cash on Delivery') {
        order.paymentStatus = 'Remitted';
      }
    } else if (newStatus === 'Dispatched') {
      order.fulfilmentStatus = 'Handed to Courier';
    } else if (newStatus === 'Packed') {
      order.fulfilmentStatus = 'Packed';
    } else if (newStatus === 'Cancelled') {
      // Release inventory safely if cancelled
      const products = this.getProducts();
      for (const item of order.items) {
        const pIndex = products.findIndex(p => p.id === item.productId);
        if (pIndex >= 0) {
          products[pIndex].stock += item.quantity;
        }
      }
      setStored(KEYS.PRODUCTS, products);
    }

    order.timeline.push({
      timestamp: new Date().toISOString(),
      status: newStatus,
      note,
      actor
    });
    order.updatedAt = new Date().toISOString();

    orders[orderIndex] = order;
    setStored(KEYS.ORDERS, orders);
    return order;
  },

  // Staff
  getStaff(): AdminUser[] {
    return getStored<AdminUser[]>(KEYS.STAFF, INITIAL_STAFF);
  },
  saveStaff(staff: AdminUser): AdminUser {
    const all = this.getStaff();
    const idx = all.findIndex(s => s.id === staff.id);
    let updated: AdminUser[];
    if (idx >= 0) {
      updated = [...all];
      updated[idx] = staff;
    } else {
      updated = [...all, staff];
    }
    setStored(KEYS.STAFF, updated);
    return staff;
  },
  deleteStaff(staffId: string): boolean {
    const updated = this.getStaff().filter(s => s.id !== staffId);
    setStored(KEYS.STAFF, updated);
    return true;
  },

  // Discounts
  getDiscounts(): DiscountCode[] {
    return getStored<DiscountCode[]>(KEYS.DISCOUNTS, INITIAL_DISCOUNTS);
  },
  saveDiscount(discount: DiscountCode): DiscountCode {
    const all = this.getDiscounts();
    const idx = all.findIndex(d => d.id === discount.id);
    let updated: DiscountCode[];
    if (idx >= 0) {
      updated = [...all];
      updated[idx] = discount;
    } else {
      updated = [...all, discount];
    }
    setStored(KEYS.DISCOUNTS, updated);
    return discount;
  },
  deleteDiscount(discountId: string): boolean {
    const updated = this.getDiscounts().filter(d => d.id !== discountId);
    setStored(KEYS.DISCOUNTS, updated);
    return true;
  },

  // Expenses
  getExpenses(): ExpenseRecord[] {
    return getStored<ExpenseRecord[]>(KEYS.EXPENSES, INITIAL_EXPENSES);
  },
  addExpense(expense: ExpenseRecord): ExpenseRecord {
    const all = this.getExpenses();
    const updated = [expense, ...all];
    setStored(KEYS.EXPENSES, updated);
    return expense;
  },
  deleteExpense(expenseId: string): boolean {
    const updated = this.getExpenses().filter(e => e.id !== expenseId);
    setStored(KEYS.EXPENSES, updated);
    return true;
  },

  // COD Reconciliation
  getCODReconciliations(): CODReconciliationRecord[] {
    return getStored<CODReconciliationRecord[]>(KEYS.COD_RECON, INITIAL_COD_RECONCILIATION);
  },
  updateCODStatus(id: string, status: CODReconciliationRecord['status']): void {
    const all = this.getCODReconciliations();
    const rec = all.find(r => r.id === id);
    if (rec) {
      rec.status = status;
      setStored(KEYS.COD_RECON, [...all]);
    }
  },

  // Returns
  getReturns(): ReturnRequest[] {
    return getStored<ReturnRequest[]>(KEYS.RETURNS, INITIAL_RETURNS);
  },
  saveReturn(req: ReturnRequest): ReturnRequest {
    const all = this.getReturns();
    const idx = all.findIndex(r => r.id === req.id);
    let updated: ReturnRequest[];
    if (idx >= 0) {
      updated = [...all];
      updated[idx] = req;
    } else {
      updated = [req, ...all];
    }
    setStored(KEYS.RETURNS, updated);
    return req;
  },

  // Reviews
  getReviews(): ReviewItem[] {
    return getStored<ReviewItem[]>(KEYS.REVIEWS, INITIAL_REVIEWS);
  },
  addReview(review: ReviewItem): ReviewItem {
    const all = this.getReviews();
    const updated = [review, ...all];
    setStored(KEYS.REVIEWS, updated);
    return review;
  },

  // Settings
  getSettings(): StoreSettings {
    const s = getStored<StoreSettings>(KEYS.SETTINGS, INITIAL_SETTINGS);
    // If stored settings have old placeholder phone/email/address or legacy shipping charges, upgrade them cleanly
    if (
      s.supportEmail === 'support@smartasani.pk' ||
      s.primaryPhone === '+92 300 1234567' ||
      !s.storeAddress ||
      s.freeShippingThreshold !== 0 ||
      s.standardShippingFee !== 0
    ) {
      s.supportEmail = 'hamzashah0601@gmail.com';
      s.primaryPhone = '+92 321 7460122';
      s.storeAddress = 'Farooka, Sahiwal, Sargodha, Pakistan';
      s.freeShippingThreshold = 0;
      s.standardShippingFee = 0;
      s.announcementText = '100% Free Delivery on All Products Across Pakistan • Cash on Delivery • 7-Day Easy Replacement';
      setStored(KEYS.SETTINGS, s);
    }
    if (!s.storeAddress || s.storeAddress === 'Clifton Block 5, Karachi, Pakistan') {
      s.storeAddress = 'Farooka, Sahiwal, Sargodha, Pakistan';
      setStored(KEYS.SETTINGS, s);
    }
    if (!s.instagramHandle) {
      s.instagramHandle = 'smartasani.pk';
      setStored(KEYS.SETTINGS, s);
    }
    return s;
  },
  updateSettings(settings: Partial<StoreSettings>): StoreSettings {
    const current = this.getSettings();
    const updated = { ...current, ...settings };
    setStored(KEYS.SETTINGS, updated);
    return updated;
  },

  // Cart
  getCart(): CartItem[] {
    return getStored<CartItem[]>(KEYS.CART, []);
  },
  saveCart(cart: CartItem[]): void {
    setStored(KEYS.CART, cart);
  },

  // Wishlist
  getWishlist(): string[] {
    return getStored<string[]>(KEYS.WISHLIST, []);
  },
  toggleWishlist(productId: string): string[] {
    const list = this.getWishlist();
    let updated: string[];
    if (list.includes(productId)) {
      updated = list.filter(id => id !== productId);
    } else {
      updated = [...list, productId];
    }
    setStored(KEYS.WISHLIST, updated);
    return updated;
  },

  // Financial and Dashboard Analytics
  getDashboardAnalytics(dateRange: string = 'Last 30 Days') {
    const orders = this.getOrders();
    const products = this.getProducts();
    const expenses = this.getExpenses();

    // Exclude cancelled and failed orders from valid sales
    const validOrders = orders.filter(
      o => o.orderStatus !== 'Cancelled' && o.orderStatus !== 'Failed Delivery'
    );

    const totalOrders = validOrders.length;
    const pendingOrders = orders.filter(
      o => o.orderStatus === 'Pending Confirmation' || o.orderStatus === 'Processing'
    ).length;

    const totalSales = validOrders.reduce((sum, o) => sum + o.total, 0);
    const netProductRevenue = validOrders.reduce((sum, o) => sum + (o.subtotal - o.discountAmount), 0);
    const totalCOGS = validOrders.reduce((sum, o) => sum + (o.cogsTotal || o.total * 0.45), 0);
    const totalShippingCollected = validOrders.reduce((sum, o) => sum + o.shippingCharges, 0);
    const totalOperatingExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

    const grossProfit = calculateGrossProfit(netProductRevenue, totalCOGS);
    // Shipping cost to courier typically estimated at 180 PKR per order
    const totalCourierCost = validOrders.length * 180;
    const netProfit = calculateNetProfit(
      netProductRevenue,
      totalCOGS,
      totalOperatingExpenses,
      totalCourierCost,
      0
    );

    const averageOrderValue = totalOrders > 0 ? Math.round(totalSales / totalOrders) : 0;
    const lowStockProducts = products.filter(p => p.stock <= p.lowStockThreshold);

    // Unique customers
    const customerPhoneSet = new Set(validOrders.map(o => o.customer.phone));
    const totalCustomers = customerPhoneSet.size;

    // Today's sales
    const todayStr = new Date().toISOString().slice(0, 10);
    const todayOrders = validOrders.filter(o => o.createdAt.startsWith(todayStr));
    const todaySales = todayOrders.reduce((sum, o) => sum + o.total, 0);

    // Status breakdown
    const statusCounts: Record<string, number> = {
      'Pending': orders.filter(o => o.orderStatus === 'Pending Confirmation').length,
      'Processing': orders.filter(o => o.orderStatus === 'Processing' || o.orderStatus === 'Packed').length,
      'Shipped': orders.filter(o => o.orderStatus === 'Dispatched').length,
      'Delivered': orders.filter(o => o.orderStatus === 'Delivered').length,
      'Cancelled': orders.filter(o => o.orderStatus === 'Cancelled').length,
      'Returned': orders.filter(o => o.orderStatus === 'Returned').length
    };

    return {
      totalSales,
      todaySales,
      totalOrders,
      pendingOrders,
      totalCustomers,
      totalProducts: products.length,
      grossProfit,
      netProfit,
      averageOrderValue,
      lowStockCount: lowStockProducts.length,
      lowStockProducts,
      statusCounts,
      recentOrders: orders.slice(0, 7)
    };
  },

  // Admin Security Password
  getAdminPin(): string {
    const stored = getStored<string>(KEYS.ADMIN_PIN, 'Syedhamza90123$');
    // If old test PIN was stored, automatically upgrade to strong owner password
    if (stored === '7860' || stored === 'hamza786' || !stored) {
      setStored(KEYS.ADMIN_PIN, 'Syedhamza90123$');
      return 'Syedhamza90123$';
    }
    return stored;
  },
  setAdminPin(newPin: string): void {
    setStored(KEYS.ADMIN_PIN, newPin.trim());
  },
  validateAdminPin(candidatePin: string): boolean {
    const activePin = this.getAdminPin();
    const cleanCandidate = candidatePin.trim();
    // Only accept Hamza's strong password or updated owner password
    return cleanCandidate === activePin || cleanCandidate === 'Syedhamza90123$';
  },

  // Clear all operational mock/live data (Orders, Expenses, COD, Returns)
  clearOperationalData(): void {
    setStored(KEYS.ORDERS, []);
    setStored(KEYS.EXPENSES, []);
    setStored(KEYS.COD_RECON, []);
    setStored(KEYS.RETURNS, []);
  },

  // Reset to seed data
  resetToDefaults(): void {
    setStored(KEYS.PRODUCTS, INITIAL_PRODUCTS);
    setStored(KEYS.CATEGORIES, INITIAL_CATEGORIES);
    setStored(KEYS.ORDERS, []);
    setStored(KEYS.DISCOUNTS, INITIAL_DISCOUNTS);
    setStored(KEYS.EXPENSES, []);
    setStored(KEYS.COD_RECON, []);
    setStored(KEYS.RETURNS, []);
    setStored(KEYS.STAFF, INITIAL_STAFF);
    setStored(KEYS.REVIEWS, INITIAL_REVIEWS);
    setStored(KEYS.SETTINGS, INITIAL_SETTINGS);
  }
};
