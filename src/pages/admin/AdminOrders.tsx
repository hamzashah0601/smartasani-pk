import React, { useState } from 'react';
import {
  Search,
  Filter,
  Eye,
  Printer,
  Truck,
  CheckCircle,
  XCircle,
  Download,
  Calendar,
  X,
  FileText
} from 'lucide-react';
import { Order, OrderStatus } from '../../types';
import { formatPKR } from '../../utils/ecommerce';
import { BrandLogo } from '../../components/BrandLogo';

interface AdminOrdersProps {
  orders: Order[];
  onUpdateOrderStatus: (
    orderId: string,
    newStatus: OrderStatus,
    note: string,
    actor: string,
    courierName?: Order['courierName'],
    trackingNumber?: string
  ) => void;
  selectedOrderForModal?: Order | null;
  onCloseOrderModal: () => void;
  onOpenOrderModal: (order: Order) => void;
}

export const AdminOrders: React.FC<AdminOrdersProps> = ({
  orders,
  onUpdateOrderStatus,
  selectedOrderForModal,
  onCloseOrderModal,
  onOpenOrderModal
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isInvoiceView, setIsInvoiceView] = useState(false);

  // Status edit state inside modal
  const [newStatus, setNewStatus] = useState<OrderStatus>('Processing');
  const [courierName, setCourierName] = useState<Order['courierName']>('TCS Express');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [statusNote, setStatusNote] = useState('');

  const filteredOrders = orders.filter((o) => {
    if (statusFilter !== 'all' && o.orderStatus !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchNum = o.orderNumber.toLowerCase().includes(q);
      const matchName = o.customer.fullName.toLowerCase().includes(q);
      const matchPhone = o.customer.phone.includes(q);
      const matchCity = o.customer.city.toLowerCase().includes(q);
      return matchNum || matchName || matchPhone || matchCity;
    }
    return true;
  });

  const handleOpenModal = (order: Order) => {
    onOpenOrderModal(order);
    setNewStatus(order.orderStatus);
    setCourierName(order.courierName || 'TCS Express');
    setTrackingNumber(order.trackingNumber || '');
    setStatusNote('');
    setIsInvoiceView(false);
  };

  const handleSaveStatus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrderForModal) return;

    onUpdateOrderStatus(
      selectedOrderForModal.id,
      newStatus,
      statusNote || `Status updated to ${newStatus}`,
      'Admin Staff',
      courierName,
      trackingNumber
    );
    onCloseOrderModal();
  };

  const handleExportCSV = () => {
    const headers = [
      'Order Number',
      'Customer',
      'Phone',
      'City',
      'Province',
      'Items',
      'Subtotal',
      'Discount',
      'Shipping',
      'Total',
      'Payment Method',
      'Status',
      'Courier',
      'Tracking Number',
      'Date'
    ];
    const rows = orders.map((o) => [
      o.orderNumber,
      `"${o.customer.fullName.replace(/"/g, '""')}"`,
      `"${o.customer.phone}"`,
      `"${o.customer.city}"`,
      `"${o.customer.province}"`,
      `"${o.items.map((i) => `${i.quantity}x ${i.product.name}`).join('; ')}"`,
      o.subtotal,
      o.discountAmount,
      o.shippingCharges,
      o.total,
      o.paymentMethod,
      o.orderStatus,
      o.courierName || '',
      o.trackingNumber || '',
      o.createdAt
    ]);
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'SmartAsani_Orders.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-200/80 shadow-2xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#063D31]">
            Pakistani Order Fulfilment
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Process Cash on Delivery parcels, generate tracking IDs, and manage customer shipments.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Orders CSV</span>
        </button>
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search order #, customer, phone, city..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-[#FF4B20]"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-3.5 h-3.5 text-gray-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg font-bold text-gray-700 focus:outline-none focus:border-[#FF4B20] cursor-pointer"
          >
            <option value="all">All Statuses ({orders.length})</option>
            <option value="Pending Confirmation">Pending Confirmation</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Processing">Processing</option>
            <option value="Packed">Packed</option>
            <option value="Dispatched">Dispatched</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
            <option value="Returned">Returned</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-gray-50 text-gray-500 uppercase tracking-wider text-[10px] border-b">
              <tr>
                <th className="py-3 px-4">Order #</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Destination</th>
                <th className="py-3 px-4">Items</th>
                <th className="py-3 px-4">Payable</th>
                <th className="py-3 px-4">Courier & Tracking</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-gray-500">
                    <FileText className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                    <p className="font-bold text-gray-700">No orders found</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {orders.length === 0
                        ? 'Admin panel is clean and ready. New customer orders will appear here automatically.'
                        : 'No orders match your filter criteria.'}
                    </p>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-3 px-4 font-mono font-black text-[#063D31]">
                      {o.orderNumber}
                    </td>
                    <td className="py-3 px-4 text-gray-500 whitespace-nowrap">
                      {new Date(o.createdAt).toLocaleDateString('en-PK', {
                        day: 'numeric',
                        month: 'short'
                      })}
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-bold text-gray-900 block">{o.customer.fullName}</span>
                      <span className="text-[10px] font-mono text-gray-400">{o.customer.phone}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-gray-800 font-semibold">{o.customer.city}</span>
                      <span className="text-[10px] text-gray-400 block">{o.customer.province}</span>
                    </td>
                    <td className="py-3 px-4 text-gray-600 max-w-[200px] truncate">
                      {o.items.map((i) => `${i.quantity}x ${i.product.name}`).join(', ')}
                    </td>
                    <td className="py-3 px-4 font-black text-[#063D31]">
                      {formatPKR(o.total)}
                    </td>
                    <td className="py-3 px-4">
                      {o.courierName ? (
                        <div>
                          <span className="font-bold text-gray-800 text-[11px] block">{o.courierName}</span>
                          <span className="font-mono text-[10px] text-[#FF4B20]">
                            {o.trackingNumber || 'Pending ID'}
                          </span>
                        </div>
                      ) : (
                        <span className="text-gray-400 italic text-[11px]">Unassigned</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                          o.orderStatus === 'Delivered'
                            ? 'bg-emerald-100 text-[#075C43]'
                            : o.orderStatus === 'Dispatched'
                            ? 'bg-blue-100 text-blue-800'
                            : o.orderStatus === 'Cancelled'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {o.orderStatus}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => handleOpenModal(o)}
                        className="px-3 py-1 bg-white border border-gray-200 hover:border-[#FF4B20] text-gray-700 hover:text-[#FF4B20] rounded-lg font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Details</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ORDER DETAILS & INVOICE MODAL */}
      {selectedOrderForModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[92vh] overflow-y-auto shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between border-b pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                  Order Management
                </span>
                <h2 className="text-lg font-black font-mono text-[#063D31]">
                  {selectedOrderForModal.orderNumber}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsInvoiceView(!isInvoiceView)}
                  className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-lg flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{isInvoiceView ? 'Back to Editor' : 'Printable Invoice'}</span>
                </button>
                <button onClick={onCloseOrderModal} className="text-gray-400 hover:text-gray-700">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* INVOICE / PACKING SLIP VIEW */}
            {isInvoiceView ? (
              <div className="p-6 bg-white border border-gray-200 rounded-2xl space-y-6 text-xs text-gray-800">
                <div className="flex justify-between items-start border-b pb-4">
                  <div>
                    <BrandLogo variant="invoice" className="mb-1" />
                    <p className="text-[11px] text-gray-500">Farooka, Sahiwal, Sargodha, Pakistan • +92 321 7460122 • hamzashah0601@gmail.com</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-base font-black text-[#063D31] block">
                      INVOICE #{selectedOrderForModal.orderNumber}
                    </span>
                    <span className="text-gray-500 text-[11px]">
                      Date: {new Date(selectedOrderForModal.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl">
                  <div>
                    <span className="font-bold block text-gray-500 uppercase text-[10px]">
                      Customer & Shipping Details
                    </span>
                    <strong className="block text-gray-900">{selectedOrderForModal.customer.fullName}</strong>
                    <p className="font-mono">{selectedOrderForModal.customer.phone}</p>
                    <p>{selectedOrderForModal.customer.address}</p>
                    <p>{selectedOrderForModal.customer.city}, {selectedOrderForModal.customer.province}</p>
                  </div>
                  <div>
                    <span className="font-bold block text-gray-500 uppercase text-[10px]">
                      Payment & Courier
                    </span>
                    <p><strong>Method:</strong> {selectedOrderForModal.paymentMethod}</p>
                    <p><strong>Courier:</strong> {selectedOrderForModal.courierName || 'Unassigned'}</p>
                    <p><strong>Tracking:</strong> {selectedOrderForModal.trackingNumber || 'Pending'}</p>
                  </div>
                </div>

                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b text-gray-500 text-[10px] uppercase">
                      <th className="py-2">Item Description</th>
                      <th className="py-2">Qty</th>
                      <th className="py-2">Rate</th>
                      <th className="py-2 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {selectedOrderForModal.items.map((it, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5">
                          <span className="font-bold">{it.product.name}</span>
                          {it.variantName && (
                            <span className="block text-[10px] text-gray-500">{it.variantName}</span>
                          )}
                        </td>
                        <td className="py-2.5">{it.quantity}</td>
                        <td className="py-2.5">{formatPKR(it.unitPrice)}</td>
                        <td className="py-2.5 text-right font-bold">
                          {formatPKR(it.unitPrice * it.quantity)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="pt-3 border-t space-y-1 text-right">
                  <div>Subtotal: <strong>{formatPKR(selectedOrderForModal.subtotal)}</strong></div>
                  <div>Shipping Charges: <strong>{formatPKR(selectedOrderForModal.shippingCharges)}</strong></div>
                  <div className="text-base font-black text-[#063D31] pt-1 border-t">
                    COD Total Due: <span className="text-[#FF4B20]">{formatPKR(selectedOrderForModal.total)}</span>
                  </div>
                </div>

                <div className="text-center pt-4 border-t text-[11px] text-gray-500">
                  Thank you for shopping with SmartAsani.pk! Free 7-Day Replacement Support: +92 321 7460122 (hamzashah0601@gmail.com).
                </div>
              </div>
            ) : (
              /* STANDARD EDIT VIEW */
              <div className="space-y-6">
                {/* Customer Details Box */}
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 text-xs space-y-2">
                  <div className="flex justify-between font-bold text-gray-800">
                    <span>{selectedOrderForModal.customer.fullName}</span>
                    <span className="font-mono text-[#075C43]">{selectedOrderForModal.customer.phone}</span>
                  </div>
                  <p className="text-gray-600">
                    {selectedOrderForModal.customer.address}, {selectedOrderForModal.customer.city},{' '}
                    {selectedOrderForModal.customer.province}
                  </p>
                  {selectedOrderForModal.customer.deliveryNotes && (
                    <div className="p-2 bg-amber-50 text-amber-800 rounded text-[11px] font-medium">
                      Note: {selectedOrderForModal.customer.deliveryNotes}
                    </div>
                  )}
                </div>

                {/* Items in this order */}
                <div className="space-y-2 text-xs">
                  <h4 className="font-bold text-gray-700">Order Items:</h4>
                  {selectedOrderForModal.items.map((it, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-2.5 bg-white border rounded-xl"
                    >
                      <div className="flex items-center gap-2.5">
                        <img
                          src={it.product.images[0] || '/images/product_garlic_chopper_1793262566927.jpg'}
                          alt={it.product.name}
                          className="w-10 h-10 object-contain rounded border p-0.5"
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
                  <div className="flex justify-between items-center pt-2 font-black text-sm text-[#063D31]">
                    <span>Total Order Amount:</span>
                    <span className="text-base text-[#FF4B20]">{formatPKR(selectedOrderForModal.total)}</span>
                  </div>
                </div>

                {/* Update Status Form */}
                <form onSubmit={handleSaveStatus} className="p-4 bg-[#FFF8EF] rounded-2xl border border-[#F5E8D8] space-y-4 text-xs">
                  <h4 className="font-black text-[#063D31] text-sm">Update Order & Dispatch Info</h4>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold text-gray-700 block mb-1">Order Status</label>
                      <select
                        value={newStatus}
                        onChange={(e) => setNewStatus(e.target.value as any)}
                        className="w-full px-3 py-2 bg-white border rounded-xl font-bold focus:outline-none focus:border-[#FF4B20]"
                      >
                        <option value="Pending Confirmation">Pending Confirmation</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Processing">Processing</option>
                        <option value="Packed">Packed</option>
                        <option value="Dispatched">Dispatched</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                        <option value="Returned">Returned</option>
                      </select>
                    </div>

                    <div>
                      <label className="font-bold text-gray-700 block mb-1">Courier Partner</label>
                      <select
                        value={courierName}
                        onChange={(e) => setCourierName(e.target.value as any)}
                        className="w-full px-3 py-2 bg-white border rounded-xl font-bold focus:outline-none focus:border-[#FF4B20]"
                      >
                        <option value="TCS Express">TCS Express</option>
                        <option value="Leopards Courier">Leopards Courier</option>
                        <option value="Call Courier">Call Courier</option>
                        <option value="M&P Express">M&P Express</option>
                        <option value="Trax">Trax Logistics</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="font-bold text-gray-700 block mb-1">
                      Courier Tracking Number / Consignment #
                    </label>
                    <input
                      type="text"
                      value={trackingNumber}
                      onChange={(e) => setTrackingNumber(e.target.value)}
                      placeholder="e.g. TCS-98124991"
                      className="w-full px-3 py-2 bg-white border rounded-xl font-mono focus:outline-none focus:border-[#FF4B20]"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-gray-700 block mb-1">Audit Note</label>
                    <input
                      type="text"
                      value={statusNote}
                      onChange={(e) => setStatusNote(e.target.value)}
                      placeholder="e.g. Handed over to courier pickup rider"
                      className="w-full px-3 py-2 bg-white border rounded-xl focus:outline-none focus:border-[#FF4B20]"
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={onCloseOrderModal}
                      className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2 bg-[#FF4B20] hover:bg-[#e03d15] text-white font-extrabold rounded-xl shadow-xs"
                    >
                      Update Order
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
