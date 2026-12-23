import React, { useState, useEffect } from 'react';
import { StorageService } from './utils/storage';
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
} from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CategoryPage } from './pages/CategoryPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderTrackingPage } from './pages/OrderTrackingPage';
import { PolicyPage } from './pages/PolicyPage';
import { AdminLayout, AdminModule } from './pages/admin/AdminLayout';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminProducts } from './pages/admin/AdminProducts';
import { AdminOrders } from './pages/admin/AdminOrders';
import { AdminCategories } from './pages/admin/AdminCategories';
import { AdminCustomers } from './pages/admin/AdminCustomers';
import { AdminStaff } from './pages/admin/AdminStaff';
import { AdminDiscounts } from './pages/admin/AdminDiscounts';
import { AdminCOD } from './pages/admin/AdminCOD';
import { AdminReturns } from './pages/admin/AdminReturns';
import { AdminSettings } from './pages/admin/AdminSettings';
import { AdminOtherModules } from './pages/admin/AdminOtherModules';
import { AdminAuthGate } from './components/AdminAuthGate';
import { Heart, X, CheckCircle2, ShoppingBag, Instagram } from 'lucide-react';
import { formatPKR } from './utils/ecommerce';
import { createInstagramDmUrl, normalizeInstagramHandle } from './utils/notifications';

export default function App() {
  // Storefront & Admin Navigation State
  const [currentView, setCurrentView] = useState<
    'home' | 'category' | 'product-detail' | 'checkout' | 'tracking' | 'policy' | 'admin'
  >('home');
  const [adminModule, setAdminModule] = useState<AdminModule>('dashboard');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('smartasani_admin_authenticated') === 'true';
  });

  // Active selections
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string>('all');
  const [trackingOrderId, setTrackingOrderId] = useState<string>('');
  const [activePolicyKey, setActivePolicyKey] = useState<string>('shipping');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Cart & Wishlist state
  const [cartItems, setCartItems] = useState<CartItem[]>(() => StorageService.getCart());
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => StorageService.getWishlist());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistModalOpen, setIsWishlistModalOpen] = useState(false);
  const [appliedDiscount, setAppliedDiscount] = useState<DiscountCode | null>(null);

  // Persistent Entities
  const [products, setProducts] = useState<Product[]>(() => StorageService.getProducts());
  const [categories, setCategories] = useState<CategoryItem[]>(() => StorageService.getCategories());
  const [orders, setOrders] = useState<Order[]>(() => StorageService.getOrders());
  const [discounts, setDiscounts] = useState<DiscountCode[]>(() => StorageService.getDiscounts());
  const [expenses, setExpenses] = useState<ExpenseRecord[]>(() => StorageService.getExpenses());
  const [codRecon, setCodRecon] = useState<CODReconciliationRecord[]>(() =>
    StorageService.getCODReconciliations()
  );
  const [returns, setReturns] = useState<ReturnRequest[]>(() => StorageService.getReturns());
  const [staff, setStaff] = useState<AdminUser[]>(() => StorageService.getStaff());
  const [reviews, setReviews] = useState<ReviewItem[]>(() => StorageService.getReviews());
  const [settings, setSettings] = useState<StoreSettings>(() => StorageService.getSettings());

  // Admin selected order modal
  const [adminSelectedOrder, setAdminSelectedOrder] = useState<Order | null>(null);

  // Toast feedback state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Check URL query parameters & secret keyboard shortcut for owner admin access
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === '1' || window.location.pathname.startsWith('/admin')) {
      setCurrentView('admin');
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      // Secret owner shortcut: Ctrl + Shift + A or Cmd + Shift + A
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        setCurrentView('admin');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Listen for storage events (e.g. cross-tab updates)
  useEffect(() => {
    const handleStorageChange = () => {
      setProducts(StorageService.getProducts());
      setCategories(StorageService.getCategories());
      setOrders(StorageService.getOrders());
      setDiscounts(StorageService.getDiscounts());
      setExpenses(StorageService.getExpenses());
      setCodRecon(StorageService.getCODReconciliations());
      setReturns(StorageService.getReturns());
      setStaff(StorageService.getStaff());
      setReviews(StorageService.getReviews());
      setSettings(StorageService.getSettings());
    };
    window.addEventListener('smartasani_storage_update', handleStorageChange);
    return () => window.removeEventListener('smartasani_storage_update', handleStorageChange);
  }, []);

  // Sync cart to storage
  useEffect(() => {
    StorageService.saveCart(cartItems);
  }, [cartItems]);

  // Wishlist handler
  const handleToggleWishlist = (productId: string) => {
    const updated = StorageService.toggleWishlist(productId);
    setWishlistIds(updated);
    const prod = products.find((p) => p.id === productId);
    if (updated.includes(productId)) {
      showToast(`Added "${prod?.name || 'Product'}" to your Wishlist ❤️`);
    } else {
      showToast(`Removed from Wishlist`);
    }
  };

  // Cart operations
  const handleAddToCart = (product: Product, variantId?: string, quantity: number = 1) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (i) => i.productId === product.id && i.variantId === variantId
      );
      if (existingIdx >= 0) {
        const copy = [...prev];
        copy[existingIdx].quantity += quantity;
        return copy;
      } else {
        const variant = product.variants?.find((v) => v.id === variantId);
        const unitPrice = product.price + (variant?.priceModifier || 0);
        return [
          ...prev,
          {
            productId: product.id,
            product,
            variantId,
            variantName: variant?.name,
            unitPrice,
            quantity
          }
        ];
      }
    });
    showToast(`Added ${quantity}x "${product.name}" to cart! 🛒`);
    setIsCartOpen(true);
  };

  const handleBuyNow = (product: Product, variantId?: string, quantity: number = 1) => {
    handleAddToCart(product, variantId, quantity);
    setIsCartOpen(false);
    setCurrentView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateCartQuantity = (
    productId: string,
    variantId: string | undefined,
    newQty: number
  ) => {
    if (newQty <= 0) {
      handleRemoveCartItem(productId, variantId);
      return;
    }
    setCartItems((prev) =>
      prev.map((i) => {
        if (i.productId === productId && i.variantId === variantId) {
          return { ...i, quantity: newQty };
        }
        return i;
      })
    );
  };

  const handleRemoveCartItem = (productId: string, variantId: string | undefined) => {
    setCartItems((prev) =>
      prev.filter((i) => !(i.productId === productId && i.variantId === variantId))
    );
  };

  // Order created callback
  const handleOrderSuccess = (newOrder: Order) => {
    StorageService.createOrder(newOrder);
    setOrders(StorageService.getOrders());
    setProducts(StorageService.getProducts()); // updated inventory
    setCartItems([]); // clear cart
    setAppliedDiscount(null);
    showToast(`Order #${newOrder.orderNumber} successfully placed! 🎉`);
  };

  // Navigation handlers
  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (slug: string) => {
    setSelectedCategorySlug(slug);
    setSearchQuery('');
    setCurrentView('category');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setSelectedCategorySlug('all');
    setCurrentView('category');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateTracking = (orderId?: string) => {
    if (orderId) setTrackingOrderId(orderId);
    setCurrentView('tracking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigatePolicy = (key: string) => {
    setActivePolicyKey(key);
    setCurrentView('policy');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = () => {
    setCurrentView('home');
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Admin handlers
  const handleSaveProduct = (p: Product) => {
    StorageService.saveProduct(p);
    setProducts(StorageService.getProducts());
    setCategories(StorageService.getCategories());
    showToast(`Product "${p.name}" updated successfully!`);
  };

  const handleDeleteProduct = (id: string) => {
    StorageService.deleteProduct(id);
    setProducts(StorageService.getProducts());
    setCategories(StorageService.getCategories());
    showToast(`Product deleted.`);
  };

  const handleDuplicateProduct = (id: string) => {
    const dup = StorageService.duplicateProduct(id);
    if (dup) {
      setProducts(StorageService.getProducts());
      setCategories(StorageService.getCategories());
      showToast(`Product duplicated as "${dup.name}".`);
    }
  };

  const handleSaveCategory = (cat: CategoryItem) => {
    StorageService.saveCategory(cat);
    setCategories(StorageService.getCategories());
    showToast(`Category "${cat.name}" saved!`);
  };

  const handleDeleteCategory = (id: string) => {
    StorageService.deleteCategory(id);
    setCategories(StorageService.getCategories());
    showToast(`Category removed.`);
  };

  const handleUpdateOrderStatus = (
    orderId: string,
    newStatus: OrderStatus,
    note: string,
    actor: string,
    courierName?: Order['courierName'],
    trackingNumber?: string
  ) => {
    StorageService.updateOrderStatus(orderId, newStatus, note, actor, courierName, trackingNumber);
    setOrders(StorageService.getOrders());
    setProducts(StorageService.getProducts());
    showToast(`Order status updated to ${newStatus}.`);
  };

  const handleSaveStaff = (u: AdminUser) => {
    StorageService.saveStaff(u);
    setStaff(StorageService.getStaff());
    showToast(`Staff member saved.`);
  };

  const handleDeleteStaff = (id: string) => {
    StorageService.deleteStaff(id);
    setStaff(StorageService.getStaff());
    showToast(`Staff user removed.`);
  };

  const handleSaveDiscount = (d: DiscountCode) => {
    StorageService.saveDiscount(d);
    setDiscounts(StorageService.getDiscounts());
    showToast(`Coupon ${d.code} saved.`);
  };

  const handleDeleteDiscount = (id: string) => {
    StorageService.deleteDiscount(id);
    setDiscounts(StorageService.getDiscounts());
    showToast(`Coupon deleted.`);
  };

  const handleAddExpense = (e: ExpenseRecord) => {
    StorageService.addExpense(e);
    setExpenses(StorageService.getExpenses());
    showToast(`Expense recorded.`);
  };

  const handleDeleteExpense = (id: string) => {
    StorageService.deleteExpense(id);
    setExpenses(StorageService.getExpenses());
    showToast(`Expense deleted.`);
  };

  const handleUpdateCODStatus = (id: string, st: CODReconciliationRecord['status']) => {
    StorageService.updateCODStatus(id, st);
    setCodRecon(StorageService.getCODReconciliations());
    showToast(`COD batch marked as ${st}.`);
  };

  const handleSaveReturn = (r: ReturnRequest) => {
    StorageService.saveReturn(r);
    setReturns(StorageService.getReturns());
    showToast(`Return claim updated.`);
  };

  const handleUpdateSettings = (s: Partial<StoreSettings>) => {
    const updated = StorageService.updateSettings(s);
    setSettings(updated);
    showToast(`Store settings updated!`);
  };

  const handleResetDefaults = () => {
    if (window.confirm('Reset all store database to clean defaults? This will restore initial products & orders.')) {
      StorageService.resetToDefaults();
      setProducts(StorageService.getProducts());
      setCategories(StorageService.getCategories());
      setOrders(StorageService.getOrders());
      setDiscounts(StorageService.getDiscounts());
      setExpenses(StorageService.getExpenses());
      setCodRecon(StorageService.getCODReconciliations());
      setReturns(StorageService.getReturns());
      setStaff(StorageService.getStaff());
      setReviews(StorageService.getReviews());
      setSettings(StorageService.getSettings());
      showToast('Database reset to defaults.');
    }
  };

  const handleAddReview = (newRev: ReviewItem) => {
    StorageService.addReview(newRev);
    setReviews(StorageService.getReviews());
    showToast('Thank you! Your verified review has been published.');
  };

  // Analytics for Admin Dashboard
  const analytics = StorageService.getDashboardAnalytics();

  // Wishlist products
  const wishlistedProducts = products.filter((p) => wishlistIds.includes(p.id));

  // RENDER ADMIN APPLICATION (Restricted to Store Owner)
  if (currentView === 'admin') {
    if (!isAdminAuthenticated) {
      return (
        <AdminAuthGate
          onAuthenticated={() => {
            setIsAdminAuthenticated(true);
            showToast('Welcome back, Hamza Shah! Admin access unlocked.');
          }}
          onExit={handleNavigateHome}
        />
      );
    }

    const currentUser = staff[0] || {
      id: 'staff-1',
      fullName: 'Hamza Shah',
      email: 'hamzashah0601@gmail.com',
      role: 'Owner',
      isActive: true
    };

    return (
      <AdminLayout
        currentModule={adminModule}
        onSelectModule={setAdminModule}
        onExitAdmin={handleNavigateHome}
        currentUser={currentUser}
        pendingOrdersCount={analytics.pendingOrders}
        lowStockCount={analytics.lowStockCount}
      >
        {adminModule === 'dashboard' && (
          <AdminDashboard
            analytics={analytics}
            onViewOrder={(order) => {
              setAdminSelectedOrder(order);
              setAdminModule('orders');
            }}
            onNavigateModule={setAdminModule}
          />
        )}

        {adminModule === 'orders' && (
          <AdminOrders
            orders={orders}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            selectedOrderForModal={adminSelectedOrder}
            onCloseOrderModal={() => setAdminSelectedOrder(null)}
            onOpenOrderModal={(o) => setAdminSelectedOrder(o)}
          />
        )}

        {adminModule === 'products' && (
          <AdminProducts
            products={products}
            categories={categories}
            onSaveProduct={handleSaveProduct}
            onDeleteProduct={handleDeleteProduct}
            onDuplicateProduct={handleDuplicateProduct}
          />
        )}

        {adminModule === 'categories' && (
          <AdminCategories
            categories={categories}
            onSaveCategory={handleSaveCategory}
            onDeleteCategory={handleDeleteCategory}
          />
        )}

        {adminModule === 'customers' && <AdminCustomers orders={orders} />}

        {adminModule === 'staff' && (
          <AdminStaff
            staffList={staff}
            onSaveStaff={handleSaveStaff}
            onDeleteStaff={handleDeleteStaff}
          />
        )}

        {adminModule === 'discounts' && (
          <AdminDiscounts
            discounts={discounts}
            onSaveDiscount={handleSaveDiscount}
            onDeleteDiscount={handleDeleteDiscount}
          />
        )}

        {adminModule === 'cod' && (
          <AdminCOD
            reconciliations={codRecon}
            onUpdateStatus={handleUpdateCODStatus}
          />
        )}

        {adminModule === 'returns' && (
          <AdminReturns returns={returns} onSaveReturn={handleSaveReturn} />
        )}

        {adminModule === 'settings' && (
          <AdminSettings
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            onResetDefaults={handleResetDefaults}
          />
        )}

        {[
          'inventory',
          'suppliers',
          'shipping',
          'payments',
          'marketing',
          'analytics',
          'reviews',
          'content'
        ].includes(adminModule) && (
          <AdminOtherModules
            module={adminModule as any}
            products={products}
            expenses={expenses}
            reviews={reviews}
            settings={settings}
            onSaveProduct={handleSaveProduct}
            onAddExpense={handleAddExpense}
            onDeleteExpense={handleDeleteExpense}
            onUpdateSettings={handleUpdateSettings}
          />
        )}
      </AdminLayout>
    );
  }

  // RENDER CUSTOMER STOREFRONT
  return (
    <div className="min-h-screen w-full max-w-full flex flex-col bg-[#FFF8EF] overflow-x-clip m-0 p-0">
      {/* Toast Feedback */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#063D31] text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-bold border border-emerald-600/40 animate-in slide-in-from-bottom duration-200">
          <CheckCircle2 className="w-4 h-4 text-[#FF4B20]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Header (Public Shopper Navigation) */}
      <Header
        categories={categories}
        cartItems={cartItems}
        wishlistIds={wishlistIds}
        activeCategory={selectedCategorySlug}
        onSelectCategory={handleSelectCategory}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistModalOpen(true)}
        onNavigateHome={handleNavigateHome}
        onNavigateTracking={() => handleNavigateTracking()}
        onSearch={handleSearch}
        searchQuery={searchQuery}
        instagramHandle={settings.instagramHandle}
      />

      {/* Slideout Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        discounts={discounts}
        appliedDiscount={appliedDiscount}
        onApplyDiscount={setAppliedDiscount}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setCurrentView('checkout');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Wishlist Modal */}
      {isWishlistModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-[#FF4B20] fill-current" />
                <h3 className="text-base font-black text-[#063D31]">
                  Your Wishlist ({wishlistedProducts.length})
                </h3>
              </div>
              <button
                onClick={() => setIsWishlistModalOpen(false)}
                className="text-gray-400 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {wishlistedProducts.length === 0 ? (
              <div className="py-8 text-center text-xs text-gray-500">
                You haven't saved any items yet. Click the heart icon on any product card!
              </div>
            ) : (
              <div className="space-y-3">
                {wishlistedProducts.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-xl text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="w-12 h-12 object-contain rounded bg-white p-1 border"
                      />
                      <div>
                        <h4 className="font-bold text-gray-900">{p.name}</h4>
                        <span className="text-[#063D31] font-black">{formatPKR(p.price)}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          handleAddToCart(p);
                          setIsWishlistModalOpen(false);
                        }}
                        className="px-3 py-1.5 bg-[#FF4B20] hover:bg-[#e03d15] text-white font-bold rounded-lg flex items-center gap-1 cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                      <button
                        onClick={() => handleToggleWishlist(p.id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Storefront Body View */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomePage
            products={products}
            categories={categories}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={(p) => handleAddToCart(p)}
            onSelectProduct={handleSelectProduct}
            onSelectCategory={handleSelectCategory}
          />
        )}

        {currentView === 'product-detail' && selectedProduct && (
          <ProductDetailPage
            product={selectedProduct}
            allProducts={products}
            wishlistIds={wishlistIds}
            reviews={reviews}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onSelectProduct={handleSelectProduct}
            onBackToHome={handleNavigateHome}
            onAddReview={handleAddReview}
          />
        )}

        {currentView === 'category' && (
          <CategoryPage
            categorySlug={selectedCategorySlug}
            categories={categories}
            products={products}
            wishlistIds={wishlistIds}
            searchQuery={searchQuery}
            onSelectCategory={handleSelectCategory}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={(p) => handleAddToCart(p)}
            onSelectProduct={handleSelectProduct}
            onBackToHome={handleNavigateHome}
          />
        )}

        {currentView === 'checkout' && (
          <CheckoutPage
            items={cartItems}
            appliedDiscount={appliedDiscount}
            onOrderSuccess={handleOrderSuccess}
            onBackToCart={() => setIsCartOpen(true)}
            onNavigateHome={handleNavigateHome}
            onNavigateTracking={handleNavigateTracking}
            instagramHandle={settings.instagramHandle}
          />
        )}

        {currentView === 'tracking' && (
          <OrderTrackingPage
            orders={orders}
            initialOrderId={trackingOrderId}
            onBackToHome={handleNavigateHome}
          />
        )}

        {currentView === 'policy' && (
          <PolicyPage
            policyKey={activePolicyKey}
            onBackToHome={handleNavigateHome}
            instagramHandle={settings.instagramHandle}
          />
        )}
      </main>

      {/* Global Storefront Footer */}
      <Footer
        categories={categories}
        onSelectCategory={handleSelectCategory}
        onNavigateTracking={() => handleNavigateTracking()}
        onNavigatePolicy={handleNavigatePolicy}
        onNavigateAdmin={() => setCurrentView('admin')}
        instagramHandle={settings.instagramHandle}
        storeAddress={settings.storeAddress}
      />

      {/* Direct Instagram DM Quick Support Widget */}
      <aside aria-label="Instagram Support" className="fixed bottom-6 right-6 z-40 flex items-center gap-2 group">
        <a
          href={createInstagramDmUrl(settings.instagramHandle)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] hover:brightness-110 text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 font-bold text-xs"
          title={`DM us on Instagram: @${normalizeInstagramHandle(settings.instagramHandle)}`}
        >
          <Instagram className="w-5 h-5" />
          <span className="hidden sm:inline">Instagram Help</span>
        </a>
      </aside>
    </div>
  );
}
