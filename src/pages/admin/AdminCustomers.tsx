import React, { useState } from 'react';
import { Users, Search, Phone, MapPin, ShoppingBag } from 'lucide-react';
import { Order } from '../../types';
import { formatPKR } from '../../utils/ecommerce';

interface AdminCustomersProps {
  orders: Order[];
}

export const AdminCustomers: React.FC<AdminCustomersProps> = ({ orders }) => {
  const [search, setSearch] = useState('');

  // Group orders by customer phone number
  const customerMap = new Map<
    string,
    {
      fullName: string;
      phone: string;
      city: string;
      province: string;
      address: string;
      orderCount: number;
      totalSpent: number;
      lastOrderDate: string;
    }
  >();

  orders.forEach((o) => {
    const key = o.customer.phone.replace(/[\s-]/g, '');
    const existing = customerMap.get(key);
    if (existing) {
      existing.orderCount += 1;
      existing.totalSpent += o.total;
      if (new Date(o.createdAt) > new Date(existing.lastOrderDate)) {
        existing.lastOrderDate = o.createdAt;
      }
    } else {
      customerMap.set(key, {
        fullName: o.customer.fullName,
        phone: o.customer.phone,
        city: o.customer.city,
        province: o.customer.province,
        address: o.customer.address,
        orderCount: 1,
        totalSpent: o.total,
        lastOrderDate: o.createdAt
      });
    }
  });

  const customerList = Array.from(customerMap.values()).filter((c) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return c.fullName.toLowerCase().includes(q) || c.phone.includes(q) || c.city.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-200/80 shadow-2xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#063D31]">
            Pakistani Customer Directory
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Profiles, verified contact details, delivery addresses, and customer lifetime value.
          </p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl border border-gray-200">
        <div className="relative max-w-sm">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customer name, phone, city..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-[#FF4B20]"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-2xs overflow-hidden">
        <table className="w-full text-xs text-left">
          <thead className="bg-gray-50 text-gray-500 uppercase tracking-wider text-[10px] border-b">
            <tr>
              <th className="py-3 px-4">Customer Name</th>
              <th className="py-3 px-4">Phone Number</th>
              <th className="py-3 px-4">City & Province</th>
              <th className="py-3 px-4">Primary Address</th>
              <th className="py-3 px-4">Orders Placed</th>
              <th className="py-3 px-4">Total Spending</th>
              <th className="py-3 px-4">Last Order</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 font-medium">
            {customerList.map((c, idx) => (
              <tr key={idx} className="hover:bg-gray-50/70">
                <td className="py-3 px-4 font-bold text-gray-900">{c.fullName}</td>
                <td className="py-3 px-4 font-mono font-semibold text-[#075C43]">{c.phone}</td>
                <td className="py-3 px-4 text-gray-700">{c.city}, {c.province}</td>
                <td className="py-3 px-4 text-gray-500 max-w-[200px] truncate">{c.address}</td>
                <td className="py-3 px-4">
                  <span className="bg-gray-100 text-gray-800 text-[11px] font-bold px-2 py-0.5 rounded">
                    {c.orderCount} {c.orderCount === 1 ? 'Order' : 'Orders'}
                  </span>
                </td>
                <td className="py-3 px-4 font-black text-[#063D31]">
                  {formatPKR(c.totalSpent)}
                </td>
                <td className="py-3 px-4 text-gray-400 text-[11px]">
                  {new Date(c.lastOrderDate).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
