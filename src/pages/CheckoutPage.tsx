import React, { useState } from 'react';
import {
  ShieldCheck,
  Truck,
  CheckCircle2,
  Lock,
  ArrowLeft,
  Banknote,
  MapPin,
  ChevronRight,
  Copy,
  Check,
  Mail,
  Send,
  ExternalLink,
  Instagram
} from 'lucide-react';
import { CartItem, DiscountCode, Order, OrderCustomer } from '../types';
import {
  formatPKR,
  calculateCartTotals,
  validatePakistaniPhone,
  generateOrderNumber
} from '../utils/ecommerce';
import {
  sendOrderNotificationToAdmin,
  createAdminOrderMailtoUrl,
  createInstagramDmUrl,
  normalizeInstagramHandle
} from '../utils/notifications';

interface CheckoutPageProps {
  items: CartItem[];
  appliedDiscount: DiscountCode | null;
  onOrderSuccess: (order: Order) => void;
  onBackToCart: () => void;
  onNavigateHome: () => void;
  onNavigateTracking: (orderId?: string) => void;
  instagramHandle?: string;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  items,
  appliedDiscount,
  onOrderSuccess,
  onBackToCart,
  onNavigateHome,
  onNavigateTracking,
  instagramHandle
}) => {
  const igHandle = normalizeInstagramHandle(instagramHandle);
  const igDmUrl = createInstagramDmUrl(igHandle);
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Customer Form state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [province, setProvince] = useState('Sindh');
  const [city, setCity] = useState('Karachi');
  const [area, setArea] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [deliveryNotes, setDeliveryNotes] = useState('');

  const paymentMethod: 'Cash on Delivery' = 'Cash on Delivery';
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [phoneError, setPhoneError] = useState('');
  const [formError, setFormError] = useState('');
  const [copiedOrderId, setCopiedOrderId] = useState(false);

  const FREE_SHIPPING_THRESHOLD = 0;
  const totals = calculateCartTotals(items, appliedDiscount, 0, 0);

  const pakistaniProvinces = [
    'Punjab',
    'Sindh',
    'Islamabad Capital Territory',
    'Khyber Pakhtunkhwa',
    'Balochistan',
    'Azad Jammu & Kashmir',
    'Gilgit-Baltistan'
  ];

  const handlePhoneBlur = () => {
    if (!phone) return;
    const res = validatePakistaniPhone(phone);
    if (!res.isValid) {
      setPhoneError('Please enter a valid Pakistani mobile number (e.g. 0300-1234567)');
    } else {
      setPhoneError('');
      setPhone(res.formatted);
    }
  };

  const handleNextToShipping = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!fullName.trim() || !phone.trim() || !city.trim() || !address.trim()) {
      setFormError('Please fill in all required shipping address fields.');
      return;
    }

    const phoneCheck = validatePakistaniPhone(phone);
    if (!phoneCheck.isValid) {
      setPhoneError('Please enter a valid 11-digit mobile number starting with 03.');
      return;
    }

    setStep(2);
  };

  const handleNextToPayment = () => {
    setStep(3);
  };

  const handlePlaceOrder = () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    const orderNumber = generateOrderNumber();
    const customer: OrderCustomer = {
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      province,
      city: city.trim(),
      area: area.trim(),
      address: address.trim(),
      postalCode: postalCode.trim() || undefined,
      deliveryNotes: deliveryNotes.trim() || undefined
    };

    const newOrder: Order = {
      id: orderNumber,
      orderNumber,
      customer,
      items: [...items],
      subtotal: totals.subtotal,
      discountAmount: totals.discountAmount,
      discountCode: appliedDiscount?.code,
      shippingCharges: totals.shippingCharges,
      total: totals.total,
      paymentMethod,
      paymentStatus: 'Pending COD Collection',
      orderStatus: 'Pending Confirmation',
      fulfilmentStatus: 'Unfulfilled',
      cogsTotal: totals.cogsTotal,
      supplierCost: totals.cogsTotal,
      internalNotes: deliveryNotes ? `Customer note: ${deliveryNotes}` : 'Standard COD order',
      timeline: [
        {
          timestamp: new Date().toISOString(),
          status: 'Pending Confirmation',
          note: 'Order successfully created via SmartAsani checkout.',
          actor: 'Customer'
        }
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // Save order in persistent storage
    onOrderSuccess(newOrder);
    setCompletedOrder(newOrder);
    setIsSubmitting(false);

    // Immediately dispatch email notification to Hamza Shah (hamzashah0601@gmail.com)
    sendOrderNotificationToAdmin(newOrder).catch((err) => {
      console.warn('Order email notification deferred:', err);
    });
  };

  const handleCopyOrderId = () => {
    if (!completedOrder) return;
    navigator.clipboard.writeText(completedOrder.orderNumber);
    setCopiedOrderId(true);
    setTimeout(() => setCopiedOrderId(false), 2000);
  };

  // ORDER CONFIRMATION SCREEN
  if (completedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8 sm:py-16">
        <div className="bg-white rounded-3xl border border-gray-200/80 p-6 sm:p-10 shadow-sm text-center space-y-6">
          <div className="w-16 h-16 bg-emerald-100 text-[#075C43] rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
              Order Confirmed & Received
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-[#063D31]">
              Shukriya, {completedOrder.customer.fullName}!
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto">
              Your order has been placed. Our team will verify and prepare your parcel for courier dispatch.
            </p>
          </div>

          {/* Order ID Box */}
          <div className="bg-[#FFF8EF] p-4 sm:p-5 rounded-2xl border border-[#F5E8D8] max-w-md mx-auto flex items-center justify-between">
            <div className="text-left">
              <span className="text-[11px] font-semibold text-gray-500 block">Order Number</span>
              <span className="text-lg sm:text-xl font-black font-mono text-[#063D31]">
                {completedOrder.orderNumber}
              </span>
            </div>
            <button
              onClick={handleCopyOrderId}
              className="px-3 py-1.5 bg-white border border-gray-200 hover:border-[#FF4B20] text-gray-700 hover:text-[#FF4B20] text-xs font-bold rounded-lg flex items-center gap-1 transition-colors cursor-pointer"
            >
              {copiedOrderId ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedOrderId ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          {/* Receipt Breakdown */}
          <div className="border border-gray-100 rounded-xl p-4 text-left space-y-3 max-w-md mx-auto text-xs">
            <div className="flex justify-between font-bold text-gray-800 border-b pb-2">
              <span>Items Ordered ({completedOrder.items.length})</span>
              <span>{formatPKR(completedOrder.subtotal)}</span>
            </div>
            {completedOrder.items.map((item, idx) => (
              <div key={idx} className="flex justify-between text-gray-600">
                <span className="truncate max-w-[240px]">
                  {item.quantity}x {item.product.name} {item.variantName ? `(${item.variantName})` : ''}
                </span>
                <span className="font-medium">{formatPKR(item.unitPrice * item.quantity)}</span>
              </div>
            ))}
            <div className="pt-2 border-t space-y-1">
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>{completedOrder.shippingCharges === 0 ? 'FREE' : formatPKR(completedOrder.shippingCharges)}</span>
              </div>
              <div className="flex justify-between font-black text-sm text-[#063D31] pt-1 border-t">
                <span>Payable Amount (COD)</span>
                <span className="text-[#FF4B20]">{formatPKR(completedOrder.total)}</span>
              </div>
            </div>
          </div>

          {/* Store Owner Dispatch Status & Alert */}
          <div className="bg-emerald-50 border border-emerald-200/90 rounded-2xl p-4 max-w-md mx-auto text-left space-y-2">
            <div className="flex items-center gap-2 text-emerald-950 font-black text-xs">
              <Mail className="w-4 h-4 text-[#FF4B20]" />
              <span>Order Sent to Store Owner (hamzashah0601@gmail.com)</span>
            </div>
            <p className="text-[11px] text-emerald-800 leading-relaxed">
              Order invoice and delivery address have been dispatched to Hamza Shah's Gmail. You can also message our Instagram page (@{igHandle}) for instant order updates.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={createAdminOrderMailtoUrl(completedOrder)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 bg-[#075C43] hover:bg-[#063D31] text-white text-[11px] font-bold rounded-lg flex items-center gap-1.5 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#FF4B20]" />
                <span>Open in Gmail (Owner Receipt)</span>
              </a>
              <a
                href={igDmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] hover:opacity-90 text-white text-[11px] font-bold rounded-lg flex items-center gap-1.5 transition-opacity"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>DM on Instagram (@{igHandle})</span>
              </a>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onNavigateTracking(completedOrder.orderNumber)}
              className="w-full sm:w-auto px-6 py-3 bg-[#075C43] hover:bg-[#063D31] text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Truck className="w-4 h-4 text-[#FF4B20]" />
              <span>Track Your Order</span>
            </button>

            <button
              onClick={onNavigateHome}
              className="w-full sm:w-auto px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold rounded-xl transition-colors cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-4 sm:py-8 space-y-6">
      {/* Checkout Steps Header */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <button
          onClick={onBackToCart}
          className="text-xs font-bold text-gray-600 hover:text-[#063D31] flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Cart</span>
        </button>

        <div className="flex items-center gap-2 sm:gap-3 text-xs font-bold">
          <span className={`px-2.5 py-1 rounded-full ${step === 1 ? 'bg-[#FF4B20] text-white' : 'bg-gray-100 text-gray-600'}`}>
            1. Information
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
          <span className={`px-2.5 py-1 rounded-full ${step === 2 ? 'bg-[#FF4B20] text-white' : 'bg-gray-100 text-gray-600'}`}>
            2. Shipping
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
          <span className={`px-2.5 py-1 rounded-full ${step === 3 ? 'bg-[#FF4B20] text-white' : 'bg-gray-100 text-gray-600'}`}>
            3. Payment
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: Multi-Step Forms */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-gray-200/80 shadow-2xs space-y-6">
          {/* STEP 1: Customer Information & Delivery Address */}
          {step === 1 && (
            <form onSubmit={handleNextToShipping} className="space-y-4">
              <div>
                <h2 className="text-lg font-black text-[#063D31]">Delivery Address</h2>
                <p className="text-xs text-gray-500">
                  Where should we send your parcel in Pakistan?
                </p>
              </div>

              {formError && (
                <div className="p-3 bg-red-50 text-red-600 text-xs font-semibold rounded-lg">
                  {formError}
                </div>
              )}

              <div className="space-y-3">
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Muhammad Usman"
                    className="w-full px-3.5 py-2.5 text-xs bg-[#F3F4F3]/70 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF4B20] focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      Pakistani Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      onBlur={handlePhoneBlur}
                      placeholder="0300-1234567"
                      className="w-full px-3.5 py-2.5 text-xs bg-[#F3F4F3]/70 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF4B20] focus:bg-white font-mono"
                    />
                    {phoneError && (
                      <p className="text-[11px] text-red-500 mt-1 font-medium">{phoneError}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      Email Address <span className="text-gray-400 font-normal">(Optional for receipt)</span>
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="usman@example.com"
                      className="w-full px-3.5 py-2.5 text-xs bg-[#F3F4F3]/70 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF4B20] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Province</label>
                    <select
                      value={province}
                      onChange={(e) => setProvince(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-[#F3F4F3]/70 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF4B20] focus:bg-white cursor-pointer"
                    >
                      {pakistaniProvinces.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      City <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Lahore / Karachi / Islamabad"
                      className="w-full px-3.5 py-2.5 text-xs bg-[#F3F4F3]/70 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF4B20] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">
                    Area / Town / Sector
                  </label>
                  <input
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder="e.g. DHA Phase 5 / Gulberg / Clifton"
                    className="w-full px-3.5 py-2.5 text-xs bg-[#F3F4F3]/70 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF4B20] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">
                    Complete Street Address <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House number, Street number, Nearest landmark"
                    className="w-full px-3.5 py-2.5 text-xs bg-[#F3F4F3]/70 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF4B20] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-1">
                    Delivery Instructions / Special Notes
                  </label>
                  <input
                    type="text"
                    value={deliveryNotes}
                    onChange={(e) => setDeliveryNotes(e.target.value)}
                    placeholder="e.g. Call before delivery, deliver in afternoon"
                    className="w-full px-3.5 py-2.5 text-xs bg-[#F3F4F3]/70 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF4B20] focus:bg-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#FF4B20] hover:bg-[#e03d15] text-white font-extrabold text-xs sm:text-sm rounded-xl transition-all cursor-pointer shadow-xs mt-4"
              >
                Continue to Shipping Method →
              </button>
            </form>
          )}

          {/* STEP 2: Shipping Method */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="border-b pb-4">
                <h2 className="text-lg font-black text-[#063D31]">Shipping Method</h2>
                <p className="text-xs text-gray-500">
                  Select your preferred delivery carrier service.
                </p>
              </div>

              {/* Delivery Address Summary */}
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 flex justify-between items-center text-xs">
                <div>
                  <span className="text-gray-400 block text-[10px]">Deliver to:</span>
                  <span className="font-bold text-gray-800">
                    {fullName} • {phone}
                  </span>
                  <p className="text-gray-600 truncate max-w-sm">{address}, {city}, {province}</p>
                </div>
                <button
                  onClick={() => setStep(1)}
                  className="text-xs font-bold text-[#FF4B20] hover:underline cursor-pointer"
                >
                  Edit
                </button>
              </div>

              {/* Courier Selection */}
              <div className="p-4 rounded-xl border-2 border-[#FF4B20] bg-[#FFF8EF] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#FF4B20] text-white flex items-center justify-center">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#063D31]">
                      Standard Courier Delivery Across Pakistan
                    </h4>
                    <p className="text-[11px] text-gray-600">
                      Dispatched via TCS Express, Leopards, or Call Courier (2-4 business days)
                    </p>
                  </div>
                </div>
                <span className="text-xs font-black text-[#075C43]">
                  {totals.shippingCharges === 0 ? 'FREE' : formatPKR(totals.shippingCharges)}
                </span>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="w-1/3 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs rounded-xl cursor-pointer"
                >
                  Back
                </button>
                <button
                  onClick={handleNextToPayment}
                  className="w-2/3 py-3 bg-[#FF4B20] hover:bg-[#e03d15] text-white font-extrabold text-xs rounded-xl cursor-pointer"
                >
                  Continue to Payment →
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Payment Method (Cash on Delivery Only) */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="border-b pb-4">
                <h2 className="text-lg font-black text-[#063D31]">Payment Method</h2>
                <p className="text-xs text-gray-500">
                  Pay with complete peace of mind via Cash on Delivery at your doorstep.
                </p>
              </div>

              {/* Payment Option: Cash on Delivery Only */}
              <div className="p-4 sm:p-5 rounded-2xl border-2 border-[#075C43] bg-emerald-50/60 flex items-start gap-3.5 shadow-xs">
                <div className="w-5 h-5 rounded-full border-2 border-[#075C43] flex items-center justify-center mt-0.5 shrink-0 bg-white">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#075C43]" />
                </div>
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2">
                    <Banknote className="w-5 h-5 text-[#FF4B20]" />
                    <h4 className="text-xs sm:text-sm font-extrabold text-[#063D31]">
                      Cash on Delivery (COD) — 100% Guaranteed & Safe
                    </h4>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    No advance online payment or bank transfer required. Simply pay the exact amount of <strong className="text-[#063D31] font-black">{formatPKR(totals.total)}</strong> in cash to the TCS or Leopards courier rider after inspecting your parcel at your doorstep.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-[#075C43] font-semibold">
                    <span className="inline-flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-emerald-200">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#FF4B20]" />
                      Pay After Delivery
                    </span>
                    <span className="inline-flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-emerald-200">
                      <Truck className="w-3.5 h-3.5 text-[#075C43]" />
                      Free Delivery Across Pakistan
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setStep(2)}
                  className="w-1/3 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs rounded-xl cursor-pointer"
                >
                  Back
                </button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={isSubmitting}
                  className="w-2/3 py-3.5 bg-[#FF4B20] hover:bg-[#e03d15] text-white font-black text-xs sm:text-sm rounded-xl flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-98 cursor-pointer"
                >
                  <Lock className="w-4 h-4" />
                  <span>
                    {isSubmitting ? 'Placing Order...' : `Complete COD Order — ${formatPKR(totals.total)}`}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Order Summary */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-gray-200/80 shadow-2xs space-y-4">
          <h3 className="text-sm font-extrabold text-[#063D31] border-b pb-3">
            Order Summary ({totals.itemCount} items)
          </h3>

          <div className="space-y-3 max-h-72 overflow-y-auto pr-1 no-scrollbar">
            {items.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="relative w-12 h-12 aspect-square bg-gray-50 rounded-lg border shrink-0 overflow-hidden">
                  <img
                    src={item.product.images[0] || '/images/product_garlic_chopper_1793262566927.jpg'}
                    alt={item.product.name}
                    className="w-full h-full aspect-square object-cover object-center"
                  />
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#FF4B20] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-gray-800 truncate">{item.product.name}</h4>
                  {item.variantName && (
                    <span className="text-[10px] text-gray-500">{item.variantName}</span>
                  )}
                </div>
                <span className="text-xs font-bold text-gray-800">
                  {formatPKR(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-gray-100 space-y-1.5 text-xs text-gray-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-gray-800">{formatPKR(totals.subtotal)}</span>
            </div>
            {totals.discountAmount > 0 && (
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>Discount ({appliedDiscount?.code})</span>
                <span>-{formatPKR(totals.discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Shipping in Pakistan</span>
              <span className="font-semibold text-gray-800">
                {totals.shippingCharges === 0 ? (
                  <span className="text-[#075C43] font-bold">FREE</span>
                ) : (
                  formatPKR(totals.shippingCharges)
                )}
              </span>
            </div>
            <div className="flex justify-between text-base font-black text-[#063D31] pt-3 border-t border-gray-200">
              <span>Total Payable</span>
              <span className="text-[#FF4B20]">{formatPKR(totals.total)}</span>
            </div>
          </div>

          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200/60 space-y-1.5 text-xs text-[#075C43]">
            <div className="flex items-center gap-1.5 font-bold">
              <ShieldCheck className="w-4 h-4 text-[#FF4B20]" />
              <span>SmartAsani Guarantee</span>
            </div>
            <p className="text-[11px] text-gray-600">
              7-Day easy replacement guarantee for any defective product. Pay cash at your door.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
