import React, { useState } from 'react';
import { Plus, Tag, Trash2, X, CheckCircle, Percent } from 'lucide-react';
import { DiscountCode } from '../../types';
import { formatPKR } from '../../utils/ecommerce';

interface AdminDiscountsProps {
  discounts: DiscountCode[];
  onSaveDiscount: (d: DiscountCode) => void;
  onDeleteDiscount: (id: string) => void;
}

export const AdminDiscounts: React.FC<AdminDiscountsProps> = ({
  discounts,
  onSaveDiscount,
  onDeleteDiscount
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [code, setCode] = useState('');
  const [type, setType] = useState<'percentage' | 'fixed'>('percentage');
  const [value, setValue] = useState(10);
  const [minOrderValue, setMinOrderValue] = useState(1500);
  const [freeShipping, setFreeShipping] = useState(false);
  const [maxUsageLimit, setMaxUsageLimit] = useState(500);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const newCode: DiscountCode = {
      id: `disc-${Date.now()}`,
      code: code.trim().toUpperCase(),
      type,
      value: Number(value),
      minOrderValue: Number(minOrderValue),
      freeShipping,
      isActive: true,
      usageCount: 0,
      maxUsageLimit: Number(maxUsageLimit)
    };
    onSaveDiscount(newCode);
    setIsAdding(false);
    setCode('');
  };

  const handleToggleActive = (d: DiscountCode) => {
    onSaveDiscount({ ...d, isActive: !d.isActive });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-200/80 shadow-2xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#063D31]">
            Promotions & Discount Vouchers
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Create coupon codes, percentage sales, and free shipping vouchers for checkout.
          </p>
        </div>

        <button
          onClick={() => setIsAdding(true)}
          className="px-4 py-2 bg-[#FF4B20] hover:bg-[#e03d15] text-white font-extrabold text-xs rounded-xl flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Create Coupon</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {discounts.map((d) => (
          <div
            key={d.id}
            className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-2xs flex flex-col justify-between space-y-3"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-base font-black text-[#063D31] bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                  {d.code}
                </span>
                <button
                  onClick={() => handleToggleActive(d)}
                  className={`text-[10px] font-bold px-2 py-0.5 rounded cursor-pointer ${
                    d.isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {d.isActive ? 'Active' : 'Disabled'}
                </button>
              </div>

              <div className="text-xs space-y-1 text-gray-600 mt-3">
                <p>
                  <strong>Benefit:</strong>{' '}
                  {d.freeShipping ? (
                    <span className="text-[#075C43] font-bold">Free Shipping</span>
                  ) : d.type === 'percentage' ? (
                    <span className="text-[#FF4B20] font-bold">{d.value}% Off Cart</span>
                  ) : (
                    <span className="text-[#FF4B20] font-bold">Rs. {d.value} Flat Off</span>
                  )}
                </p>
                <p>
                  <strong>Min Order:</strong> {formatPKR(d.minOrderValue)}
                </p>
                <p>
                  <strong>Usage Count:</strong> {d.usageCount}{' '}
                  {d.maxUsageLimit ? `/ ${d.maxUsageLimit}` : ''}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => onDeleteDiscount(d.id)}
                className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-gray-100 rounded-lg cursor-pointer"
                title="Delete coupon"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {isAdding && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-black text-[#063D31]">Create Coupon Voucher</h3>
              <button onClick={() => setIsAdding(false)} className="text-gray-400 hover:text-gray-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-gray-700 block mb-1">Coupon Code *</label>
                <input
                  type="text"
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="e.g. SUMMER20"
                  className="w-full px-3 py-2 border rounded-xl font-mono uppercase focus:outline-none focus:border-[#FF4B20]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Discount Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Amount (PKR)</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">Discount Value *</label>
                  <input
                    type="number"
                    required
                    value={value}
                    onChange={(e) => setValue(Number(e.target.value))}
                    className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Min Order Value (PKR)</label>
                  <input
                    type="number"
                    value={minOrderValue}
                    onChange={(e) => setMinOrderValue(Number(e.target.value))}
                    className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">Max Usages Limit</label>
                  <input
                    type="number"
                    value={maxUsageLimit}
                    onChange={(e) => setMaxUsageLimit(Number(e.target.value))}
                    className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 cursor-pointer font-bold text-gray-700 pt-1">
                <input
                  type="checkbox"
                  checked={freeShipping}
                  onChange={(e) => setFreeShipping(e.target.checked)}
                  className="w-4 h-4 text-[#FF4B20]"
                />
                <span>Include Free Shipping with this coupon</span>
              </label>

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#FF4B20] hover:bg-[#e03d15] text-white font-extrabold rounded-xl shadow-xs"
                >
                  Create Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
