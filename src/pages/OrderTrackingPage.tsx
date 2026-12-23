import React, { useState, useEffect } from 'react';
import {
  Search,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  AlertCircle,
  Phone,
  Calendar,
  ExternalLink
} from 'lucide-react';
import { Order, OrderStatus } from '../types';
import { formatPKR } from '../utils/ecommerce';

interface OrderTrackingPageProps {
  orders: Order[];
  initialOrderId?: string;
  onBackToHome: () => void;
}

export const OrderTrackingPage: React.FC<OrderTrackingPageProps> = ({
  orders,
  initialOrderId,
  onBackToHome
}) => {
  const [searchInput, setSearchInput] = useState(initialOrderId || '');
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(null);
  const [searchedAttempted, setSearchedAttempted] = useState(false);

  useEffect(() => {
    if (initialOrderId) {
      handleSearch(initialOrderId);
    }
  }, [initialOrderId]);

  const handleSearch = (idToSearch: string) => {
    setSearchedAttempted(true);
    const cleaned = idToSearch.trim().toUpperCase();
    if (!cleaned) return;

    // Search by orderNumber or phone
    const match = orders.find(
      (o) =>
        o.orderNumber.toUpperCase() === cleaned ||
        o.id.toUpperCase() === cleaned ||
        o.customer.phone.replace(/[\s-]/g, '') === cleaned.replace(/[\s-]/g, '')
    );
    setSearchedOrder(match || null);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(searchInput);
  };

  // 5 Step Timeline stages
  const timelineStages: { key: OrderStatus; label: string; desc: string }[] = [
    { key: 'Pending Confirmation', label: 'Order Placed', desc: 'Received & logged in database' },
    { key: 'Processing', label: 'Processing', desc: 'Quality checked & packaged' },
    { key: 'Dispatched', label: 'Shipped', desc: 'Handed over to courier' },
    { key: 'Delivered', label: 'Out for Delivery / Delivered', desc: 'Rider dispatched to your address' }
  ];

  const getStageIndex = (status: OrderStatus): number => {
    switch (status) {
      case 'Pending Confirmation':
        return 0;
      case 'Confirmed':
      case 'Processing':
      case 'Packed':
        return 1;
      case 'Dispatched':
        return 2;
      case 'Delivered':
        return 3;
      case 'Cancelled':
      case 'Failed Delivery':
      case 'Returned':
      case 'Refunded':
        return -1;
      default:
        return 0;
    }
  };

  const currentStageIndex = searchedOrder ? getStageIndex(searchedOrder.orderStatus) : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 space-y-8">
      {/* Title & Lookup Card */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-[#FF4B20] bg-orange-50 px-3 py-1 rounded-full">
          Live Parcel Tracking Pakistan
        </span>
        <h1 className="text-2xl sm:text-4xl font-black text-[#063D31]">
          Track Your SmartAsani Order
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
          Enter your Order Number (e.g. SA-91482) or registered phone number to check your live courier status.
        </p>
      </div>

      {/* Search Input Box */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-gray-200 shadow-xs max-w-xl mx-auto">
        <form onSubmit={handleFormSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="e.g. SA-91482 or 03001234567"
              className="w-full pl-10 pr-4 py-3 text-xs sm:text-sm bg-[#F3F4F3]/70 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF4B20] focus:bg-white uppercase font-mono"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-[#FF4B20] hover:bg-[#e03d15] text-white text-xs sm:text-sm font-bold rounded-xl transition-colors cursor-pointer"
          >
            Track
          </button>
        </form>

        {/* Demo order quick links */}
        <div className="mt-3 flex items-center justify-center gap-2 text-[11px] text-gray-500">
          <span>Try sample order:</span>
          <button
            type="button"
            onClick={() => {
              setSearchInput('SA-91482');
              handleSearch('SA-91482');
            }}
            className="text-[#075C43] font-bold underline cursor-pointer"
          >
            SA-91482 (Dispatched)
          </button>
          <span>•</span>
          <button
            type="button"
            onClick={() => {
              setSearchInput('SA-91475');
              handleSearch('SA-91475');
            }}
            className="text-[#075C43] font-bold underline cursor-pointer"
          >
            SA-91475 (Delivered)
          </button>
        </div>
      </div>

      {/* Result Card */}
      {searchedOrder ? (
        <div className="bg-white rounded-3xl border border-gray-200/80 p-6 sm:p-10 shadow-xs space-y-8 animate-in fade-in duration-300">
          {/* Header row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-6">
            <div>
              <span className="text-xs font-bold text-gray-400">Order Reference</span>
              <h2 className="text-xl sm:text-2xl font-black font-mono text-[#063D31]">
                {searchedOrder.orderNumber}
              </h2>
              <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" />
                  {new Date(searchedOrder.createdAt).toLocaleDateString('en-PK', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric'
                  })}
                </span>
                <span>•</span>
                <span className="font-semibold text-gray-700">
                  Deliver to: {searchedOrder.customer.city}, {searchedOrder.customer.province}
                </span>
              </div>
            </div>

            {/* Status Pill */}
            <div className="flex flex-col items-start sm:items-end">
              <span className="text-[11px] font-bold text-gray-400 mb-1">Current Status</span>
              <span
                className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold shadow-2xs ${
                  searchedOrder.orderStatus === 'Delivered'
                    ? 'bg-emerald-100 text-[#075C43]'
                    : searchedOrder.orderStatus === 'Dispatched'
                    ? 'bg-blue-100 text-blue-800'
                    : searchedOrder.orderStatus === 'Cancelled'
                    ? 'bg-red-100 text-red-700'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {searchedOrder.orderStatus}
              </span>
            </div>
          </div>

          {/* Courier Dispatch Card (if courier assigned) */}
          {searchedOrder.courierName && (
            <div className="p-4 sm:p-5 bg-[#FFF8EF] rounded-2xl border border-[#F5E8D8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#075C43] text-white flex items-center justify-center">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">
                    Assigned Courier Partner
                  </span>
                  <span className="text-sm font-extrabold text-[#063D31]">
                    {searchedOrder.courierName}
                  </span>
                  {searchedOrder.trackingNumber && (
                    <p className="text-xs font-mono font-bold text-[#FF4B20]">
                      Tracking ID: {searchedOrder.trackingNumber}
                    </p>
                  )}
                </div>
              </div>

              {searchedOrder.estimatedDeliveryDate && (
                <div className="text-left sm:text-right">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">
                    Expected Arrival
                  </span>
                  <span className="text-xs font-bold text-emerald-800">
                    {searchedOrder.estimatedDeliveryDate}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Visual Progress Timeline (5 stages) */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Shipment Progress
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {timelineStages.map((stage, idx) => {
                const isPassed = currentStageIndex >= idx;
                const isCurrent = currentStageIndex === idx;

                return (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border transition-all ${
                      isCurrent
                        ? 'border-[#FF4B20] bg-orange-50/50 shadow-xs'
                        : isPassed
                        ? 'border-emerald-200 bg-emerald-50/40'
                        : 'border-gray-200 bg-gray-50/50 opacity-60'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          isPassed
                            ? 'bg-[#075C43] text-white'
                            : 'bg-gray-200 text-gray-600'
                        }`}
                      >
                        {isPassed ? <CheckCircle2 className="w-3.5 h-3.5" /> : idx + 1}
                      </div>
                      <span className="text-xs font-extrabold text-gray-800">{stage.label}</span>
                    </div>
                    <p className="text-[11px] text-gray-500 leading-snug">{stage.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Detailed Audit Events Log */}
          {searchedOrder.timeline && searchedOrder.timeline.length > 0 && (
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                Status History
              </h3>
              <div className="space-y-2 border-l-2 border-emerald-300 pl-4 ml-2">
                {searchedOrder.timeline.map((event, idx) => (
                  <div key={idx} className="relative text-xs space-y-0.5">
                    <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-[#075C43]" />
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#063D31]">{event.status}</span>
                      <span className="text-[10px] text-gray-400">
                        {new Date(event.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-gray-600 text-[11px]">{event.note}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Items Summary in this Order */}
          <div className="pt-4 border-t border-gray-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
              Items in this Parcel
            </h3>
            <div className="space-y-2">
              {searchedOrder.items.map((it, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-xl text-xs"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={it.product.images[0] || '/images/product_garlic_chopper_1793262566927.jpg'}
                      alt={it.product.name}
                      className="w-10 h-10 object-contain rounded bg-white p-0.5 border"
                    />
                    <div>
                      <span className="font-bold text-gray-800">{it.product.name}</span>
                      {it.variantName && (
                        <p className="text-[10px] text-gray-500">{it.variantName}</p>
                      )}
                    </div>
                  </div>
                  <span className="font-bold text-[#063D31]">
                    {it.quantity} x {formatPKR(it.unitPrice)}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-3 text-xs font-bold text-gray-700">
              <span>Total Payable upon Delivery:</span>
              <span className="text-base font-black text-[#FF4B20]">
                {formatPKR(searchedOrder.total)}
              </span>
            </div>
          </div>
        </div>
      ) : searchedAttempted ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center space-y-3 max-w-md mx-auto">
          <AlertCircle className="w-10 h-10 text-amber-500 mx-auto" />
          <h3 className="text-sm font-bold text-gray-800">Order Not Found</h3>
          <p className="text-xs text-gray-500">
            We couldn't find an order matching "{searchInput}". Please double check your order number or phone number.
          </p>
        </div>
      ) : null}
    </div>
  );
};
