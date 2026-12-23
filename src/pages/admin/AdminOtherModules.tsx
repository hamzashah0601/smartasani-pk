import React, { useState } from 'react';
import {
  Boxes,
  Truck,
  Plus,
  Trash2,
  DollarSign,
  Star,
  FileText,
  Megaphone,
  CreditCard,
  TrendingUp,
  Save,
  CheckCircle2
} from 'lucide-react';
import { Product, ExpenseRecord, ReviewItem, StoreSettings } from '../../types';
import { formatPKR } from '../../utils/ecommerce';

interface AdminOtherModulesProps {
  module:
    | 'inventory'
    | 'suppliers'
    | 'shipping'
    | 'payments'
    | 'marketing'
    | 'analytics'
    | 'reviews'
    | 'content';
  products: Product[];
  expenses: ExpenseRecord[];
  reviews: ReviewItem[];
  settings: StoreSettings;
  onSaveProduct: (p: Product) => void;
  onAddExpense: (e: ExpenseRecord) => void;
  onDeleteExpense: (id: string) => void;
  onUpdateSettings: (s: Partial<StoreSettings>) => void;
}

export const AdminOtherModules: React.FC<AdminOtherModulesProps> = ({
  module,
  products,
  expenses,
  reviews,
  settings,
  onSaveProduct,
  onAddExpense,
  onDeleteExpense,
  onUpdateSettings
}) => {
  // Expense Form state
  const [expenseTitle, setExpenseTitle] = useState('');
  const [expenseAmount, setExpenseAmount] = useState(1000);
  const [expenseCategory, setExpenseCategory] = useState<ExpenseRecord['category']>('packaging');

  // Content CMS state
  const [announcementText, setAnnouncementText] = useState(settings.announcementText);
  const [cmsSaved, setCmsSaved] = useState(false);

  const handleCreateExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expenseTitle) return;
    onAddExpense({
      id: `exp-${Date.now()}`,
      title: expenseTitle,
      category: expenseCategory,
      amount: Number(expenseAmount),
      date: new Date().toISOString().slice(0, 10)
    });
    setExpenseTitle('');
    setExpenseAmount(1000);
  };

  const handleSaveCMS = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings({ announcementText });
    setCmsSaved(true);
    setTimeout(() => setCmsSaved(false), 2500);
  };

  // 1. INVENTORY MODULE
  if (module === 'inventory') {
    return (
      <div className="space-y-6">
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs">
          <h1 className="text-xl sm:text-2xl font-black text-[#063D31]">Inventory & Stock Control</h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Real-time shelf counts, warehouse adjustments, and re-order thresholds.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs overflow-hidden">
          <table className="w-full text-xs text-left">
            <thead className="bg-gray-50 text-gray-500 uppercase tracking-wider text-[10px] border-b">
              <tr>
                <th className="py-3 px-4">Product Name</th>
                <th className="py-3 px-4">SKU</th>
                <th className="py-3 px-4">Supplier</th>
                <th className="py-3 px-4">Current Stock</th>
                <th className="py-3 px-4">Alert Threshold</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Quick Adjust</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50/70">
                  <td className="py-3 px-4 font-bold text-gray-900">{p.name}</td>
                  <td className="py-3 px-4 font-mono text-gray-600">{p.sku}</td>
                  <td className="py-3 px-4 text-gray-600">{p.supplierName || 'Lahore Central Hub'}</td>
                  <td className="py-3 px-4 font-black text-sm text-[#063D31]">{p.stock} units</td>
                  <td className="py-3 px-4 text-gray-500">{p.lowStockThreshold} units</td>
                  <td className="py-3 px-4">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        p.stock <= p.lowStockThreshold
                          ? 'bg-red-100 text-red-700'
                          : 'bg-emerald-100 text-[#075C43]'
                      }`}
                    >
                      {p.stock <= p.lowStockThreshold ? 'Low Stock' : 'Optimal'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="inline-flex items-center gap-1 border border-gray-200 rounded-lg p-0.5 bg-gray-50">
                      <button
                        onClick={() => onSaveProduct({ ...p, stock: Math.max(0, p.stock - 5) })}
                        className="px-2 py-0.5 text-xs font-bold hover:bg-gray-200 rounded cursor-pointer"
                        title="Deduct 5"
                      >
                        -5
                      </button>
                      <button
                        onClick={() => onSaveProduct({ ...p, stock: p.stock + 10 })}
                        className="px-2 py-0.5 text-xs font-bold hover:bg-emerald-100 text-[#075C43] rounded cursor-pointer"
                        title="Add 10"
                      >
                        +10
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // 2. SUPPLIERS MODULE
  if (module === 'suppliers') {
    const suppliers = [
      { name: 'SmartKitchen Wholesale', city: 'Lahore (Shah Alam Market)', phone: '0300-8429182', category: 'Kitchen Gadgets', leadTime: '24 Hours' },
      { name: 'Karachi Lighting Hub', city: 'Karachi (Saddar Electronics)', phone: '0321-9988112', category: 'Smart Home & LED', leadTime: '48 Hours' },
      { name: 'GadgetMart Rawalpindi', city: 'Rawalpindi (College Road)', phone: '0333-5129988', category: 'Small Appliances & Tape', leadTime: '24 Hours' },
      { name: 'HomeStyle Wholesale', city: 'Lahore (Urdu Bazaar)', phone: '0312-4455667', category: 'Storage & Organizers', leadTime: '24 Hours' }
    ];

    return (
      <div className="space-y-6">
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs">
          <h1 className="text-xl sm:text-2xl font-black text-[#063D31]">Wholesale Suppliers & Dropship Partners</h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Local Pakistani sourcing contacts, dispatch turnaround times, and wholesale terms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {suppliers.map((s, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-extrabold text-[#063D31] text-sm">{s.name}</h3>
                  <p className="text-xs text-gray-500">{s.city}</p>
                </div>
                <span className="bg-emerald-50 text-[#075C43] text-[10px] font-bold px-2 py-0.5 rounded">
                  {s.leadTime}
                </span>
              </div>
              <div className="pt-2 text-xs space-y-1 text-gray-600 border-t">
                <p><strong>Contact:</strong> <span className="font-mono text-[#075C43] font-bold">{s.phone}</span></p>
                <p><strong>Category:</strong> {s.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 3. SHIPPING & COURIERS MODULE
  if (module === 'shipping') {
    const couriers = [
      { name: 'TCS Express', type: 'Primary Partner', coverage: 'All Pakistan', speed: '2-3 Days', codRemittance: 'Weekly Tuesday', status: 'Active' },
      { name: 'Leopards Courier', type: 'Secondary Partner', coverage: 'All Pakistan', speed: '2-4 Days', codRemittance: 'Weekly Friday', status: 'Active' },
      { name: 'Call Courier', type: 'Regional Punjab/KPK', coverage: 'Major Cities', speed: '2-3 Days', codRemittance: 'Weekly Wednesday', status: 'Active' },
      { name: 'Trax Logistics', type: 'Specialized COD', coverage: 'Karachi & Coastal', speed: '3-4 Days', codRemittance: 'Weekly Thursday', status: 'Standby' }
    ];

    return (
      <div className="space-y-6">
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs">
          <h1 className="text-xl sm:text-2xl font-black text-[#063D31]">Courier Partners & Logistics Integration</h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Configure partner service levels, COD cash cycles, and shipping fee schedules.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {couriers.map((c, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs space-y-3">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Truck className="w-5 h-5 text-[#FF4B20]" />
                  <h3 className="font-extrabold text-[#063D31] text-sm">{c.name}</h3>
                </div>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">
                  {c.status}
                </span>
              </div>
              <div className="text-xs text-gray-600 space-y-1">
                <p><strong>Coverage:</strong> {c.coverage}</p>
                <p><strong>Delivery Speed:</strong> {c.speed}</p>
                <p><strong>COD Remittance Cycle:</strong> {c.codRemittance}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 4. PAYMENTS MODULE
  if (module === 'payments') {
    return (
      <div className="space-y-6">
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs">
          <h1 className="text-xl sm:text-2xl font-black text-[#063D31]">Payment Gateway Settings</h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Configure Cash on Delivery and online Pakistani payment gateways.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border-2 border-[#075C43] shadow-xs space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="font-extrabold text-sm text-[#063D31]">Cash on Delivery (COD)</h3>
              <span className="bg-emerald-100 text-[#075C43] text-[10px] font-bold px-2 py-0.5 rounded">
                Active & Default
              </span>
            </div>
            <p className="text-xs text-gray-600">
              Primary payment method for Pakistan. Customer pays cash upon receiving parcel.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-3 opacity-80">
            <div className="flex justify-between items-center">
              <h3 className="font-extrabold text-sm text-gray-800">Online Cards (PayMob / Safepay / JazzCash)</h3>
              <span className="bg-gray-100 text-gray-500 text-[10px] font-bold px-2 py-0.5 rounded">
                Requires Merchant API Key
              </span>
            </div>
            <p className="text-xs text-gray-500">
              As required by the master prompt, online credit/debit card processing remains disabled until genuine merchant credentials are authenticated.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 5. MARKETING & CONTENT CMS MODULE
  if (module === 'marketing' || module === 'content') {
    return (
      <div className="space-y-6 max-w-4xl">
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs">
          <h1 className="text-xl sm:text-2xl font-black text-[#063D31]">
            Content Management & Promotional Banners
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Update announcement text, hero headlines, and campaign copy in real time.
          </p>
        </div>

        <form onSubmit={handleSaveCMS} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs space-y-4 text-xs">
          <div>
            <label className="font-bold text-gray-700 block mb-1">
              Top Announcement Bar Strip Text
            </label>
            <input
              type="text"
              value={announcementText}
              onChange={(e) => setAnnouncementText(e.target.value)}
              className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
            />
          </div>

          <div className="flex justify-between items-center pt-2">
            {cmsSaved && (
              <span className="text-emerald-700 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Changes Published Live to Storefront!
              </span>
            )}
            <button
              type="submit"
              className="ml-auto px-5 py-2.5 bg-[#FF4B20] hover:bg-[#e03d15] text-white font-extrabold rounded-xl shadow-xs cursor-pointer"
            >
              Publish Updates
            </button>
          </div>
        </form>
      </div>
    );
  }

  // 6. ANALYTICS & PROFIT REPORTING MODULE
  if (module === 'analytics') {
    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

    return (
      <div className="space-y-6">
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs">
          <h1 className="text-xl sm:text-2xl font-black text-[#063D31]">Financial Profit & Loss Ledger</h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Gross Profit = Net Revenue − COGS. Net Profit = Gross Profit − Recorded Operating Expenses − Shipping Costs.
          </p>
        </div>

        {/* Add Expense Form */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs space-y-3">
          <h3 className="text-xs font-black uppercase text-[#063D31]">Record Operating Expense</h3>
          <form onSubmit={handleCreateExpense} className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
            <input
              type="text"
              required
              value={expenseTitle}
              onChange={(e) => setExpenseTitle(e.target.value)}
              placeholder="Expense title (e.g. Courier flyers, Ads)"
              className="px-3 py-2 border rounded-xl"
            />
            <input
              type="number"
              required
              value={expenseAmount}
              onChange={(e) => setExpenseAmount(Number(e.target.value))}
              placeholder="Amount (PKR)"
              className="px-3 py-2 border rounded-xl"
            />
            <select
              value={expenseCategory}
              onChange={(e) => setExpenseCategory(e.target.value as any)}
              className="px-3 py-2 border rounded-xl"
            >
              <option value="packaging">Packaging & Flyers</option>
              <option value="advertising">Facebook / IG Ads</option>
              <option value="courier_flyers">Courier Barcode Labels</option>
              <option value="software">Software & Hosting</option>
              <option value="other">Other Supplies</option>
            </select>
            <button
              type="submit"
              className="py-2 bg-[#075C43] hover:bg-[#063D31] text-white font-bold rounded-xl cursor-pointer"
            >
              Add Expense
            </button>
          </form>
        </div>

        {/* Expense List */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs overflow-hidden">
          <div className="p-4 border-b flex justify-between items-center text-xs">
            <h3 className="font-bold text-gray-700">Recorded Expenses ({expenses.length})</h3>
            <span className="font-black text-red-600">Total: {formatPKR(totalExpenses)}</span>
          </div>
          <table className="w-full text-xs text-left">
            <thead className="bg-gray-50 text-gray-500 uppercase tracking-wider text-[10px] border-b">
              <tr>
                <th className="py-2.5 px-4">Expense Title</th>
                <th className="py-2.5 px-4">Category</th>
                <th className="py-2.5 px-4">Date</th>
                <th className="py-2.5 px-4">Amount</th>
                <th className="py-2.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium">
              {expenses.map((e) => (
                <tr key={e.id}>
                  <td className="py-2.5 px-4 font-bold text-gray-800">{e.title}</td>
                  <td className="py-2.5 px-4 capitalize text-gray-600">{e.category}</td>
                  <td className="py-2.5 px-4 text-gray-400">{e.date}</td>
                  <td className="py-2.5 px-4 font-bold text-red-600">-{formatPKR(e.amount)}</td>
                  <td className="py-2.5 px-4 text-right">
                    <button
                      onClick={() => onDeleteExpense(e.id)}
                      className="text-gray-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // 7. REVIEWS MODULE
  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-2xs">
        <h1 className="text-xl sm:text-2xl font-black text-[#063D31]">Customer Feedback & Reviews</h1>
        <p className="text-xs text-gray-500 mt-0.5">
          Genuine verified ratings from Pakistani buyers.
        </p>
      </div>

      <div className="space-y-3">
        {reviews.map((r) => (
          <div key={r.id} className="bg-white p-4 rounded-xl border border-gray-200 shadow-2xs space-y-1.5 text-xs">
            <div className="flex justify-between items-center">
              <span className="font-bold text-gray-900">{r.customerName} ({r.city})</span>
              <span className="text-gray-400 text-[11px]">{r.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#063D31]">{r.productName}</span>
              <span className="text-amber-500 font-bold">⭐ {r.rating}/5</span>
            </div>
            <p className="text-gray-600 leading-relaxed">{r.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
