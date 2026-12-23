import React, { useState } from 'react';
import {
  DollarSign,
  ShoppingBag,
  Clock,
  Users,
  Package,
  TrendingUp,
  AlertTriangle,
  ArrowUpRight,
  Eye,
  Calendar,
  CheckCircle,
  Truck
} from 'lucide-react';
import { Order, Product } from '../../types';
import { formatPKR } from '../../utils/ecommerce';

interface AdminDashboardProps {
  analytics: {
    totalSales: number;
    todaySales: number;
    totalOrders: number;
    pendingOrders: number;
    totalCustomers: number;
    totalProducts: number;
    grossProfit: number;
    netProfit: number;
    averageOrderValue: number;
    lowStockCount: number;
    lowStockProducts: Product[];
    statusCounts: Record<string, number>;
    recentOrders: Order[];
  };
  onViewOrder: (order: Order) => void;
  onNavigateModule: (module: any) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  analytics,
  onViewOrder,
  onNavigateModule
}) => {
  const [dateFilter, setDateFilter] = useState('Last 30 Days');

  const kpis = [
    {
      label: "Total Sales",
      value: formatPKR(analytics.totalSales),
      subtitle: `${analytics.totalOrders} total completed orders`,
      icon: DollarSign,
      color: "bg-emerald-50 text-emerald-700 border-emerald-200"
    },
    {
      label: "Today's Sales",
      value: formatPKR(analytics.todaySales),
      subtitle: "Live sales today",
      icon: TrendingUp,
      color: "bg-orange-50 text-[#FF4B20] border-orange-200"
    },
    {
      label: "Gross Profit",
      value: formatPKR(analytics.grossProfit),
      subtitle: "Net Revenue − COGS",
      icon: TrendingUp,
      color: "bg-emerald-50 text-[#075C43] border-emerald-200"
    },
    {
      label: "Net Profit",
      value: formatPKR(analytics.netProfit),
      subtitle: "After expenses & shipping",
      icon: DollarSign,
      color: "bg-teal-50 text-teal-800 border-teal-200"
    },
    {
      label: "Pending Orders",
      value: analytics.pendingOrders.toString(),
      subtitle: "Requires confirmation / dispatch",
      icon: Clock,
      color: "bg-amber-50 text-amber-700 border-amber-200",
      actionText: "View Orders",
      onAction: () => onNavigateModule('orders')
    },
    {
      label: "Average Order Value",
      value: formatPKR(analytics.averageOrderValue),
      subtitle: "Per customer basket",
      icon: ShoppingBag,
      color: "bg-blue-50 text-blue-700 border-blue-200"
    },
    {
      label: "Total Customers",
      value: analytics.totalCustomers.toString(),
      subtitle: "Unique Pakistani buyers",
      icon: Users,
      color: "bg-purple-50 text-purple-700 border-purple-200"
    },
    {
      label: "Low-Stock Alerts",
      value: analytics.lowStockCount.toString(),
      subtitle: "Items below safe threshold",
      icon: AlertTriangle,
      color: analytics.lowStockCount > 0 ? "bg-red-50 text-red-600 border-red-200" : "bg-gray-50 text-gray-600 border-gray-200",
      actionText: "Check Stock",
      onAction: () => onNavigateModule('inventory')
    }
  ];

  return (
    <div className="space-y-6">
      {/* Top Header & Date Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-200/80 shadow-2xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#063D31]">
            Executive Store Overview
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Real-time financial metrics, inventory indicators, and Pakistani order fulfilment status.
          </p>
        </div>

        {/* Date Filter Dropdown */}
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-400" />
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-gray-800 focus:outline-none focus:border-[#FF4B20] cursor-pointer"
          >
            <option>Today</option>
            <option>Yesterday</option>
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>This Month</option>
            <option>Last Month</option>
          </select>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div
              key={idx}
              className={`p-4 sm:p-5 rounded-2xl bg-white border border-gray-200/90 shadow-2xs flex flex-col justify-between transition-all hover:shadow-xs`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-600">{kpi.label}</span>
                <div className={`p-2 rounded-xl border ${kpi.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <div className="text-xl sm:text-2xl font-black text-[#063D31] tracking-tight">
                  {kpi.value}
                </div>
                <p className="text-[11px] text-gray-400 mt-0.5 leading-snug">{kpi.subtitle}</p>
              </div>
              {kpi.actionText && (
                <button
                  onClick={kpi.onAction}
                  className="mt-3 pt-2 border-t border-gray-100 text-[11px] font-bold text-[#FF4B20] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>{kpi.actionText}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Charts & Status Breakdown Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Order Status Distribution */}
        <div className="lg:col-span-5 bg-white p-5 sm:p-6 rounded-2xl border border-gray-200/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b pb-3">
            <h3 className="text-sm font-extrabold text-[#063D31]">
              Order Status Distribution
            </h3>
            <span className="text-xs font-semibold text-gray-400">
              {analytics.totalOrders} Total Orders
            </span>
          </div>

          <div className="space-y-3">
            {Object.entries(analytics.statusCounts).map(([status, count]) => {
              const percentage =
                analytics.totalOrders > 0
                  ? Math.round((count / analytics.totalOrders) * 100)
                  : 0;

              let barColor = 'bg-blue-500';
              if (status === 'Delivered') barColor = 'bg-[#075C43]';
              if (status === 'Pending') barColor = 'bg-amber-500';
              if (status === 'Shipped') barColor = 'bg-[#FF4B20]';
              if (status === 'Cancelled') barColor = 'bg-red-400';

              return (
                <div key={status} className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-gray-700">{status}</span>
                    <span className="text-[#063D31]">
                      {count} ({percentage}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${barColor} rounded-full transition-all duration-500`}
                      style={{ width: `${Math.max(4, percentage)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-3 bg-[#FFF8EF] rounded-xl border border-[#F5E8D8] text-[11px] text-gray-600 space-y-1">
            <span className="font-bold text-[#063D31] block">COD Cash Collection Note</span>
            <p>
              Delivered COD orders have payments remitted directly to your bank account via courier weekly batches.
            </p>
          </div>
        </div>

        {/* Right: Low Stock Alert Warning Box */}
        <div className="lg:col-span-7 bg-white p-5 sm:p-6 rounded-2xl border border-gray-200/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b pb-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <h3 className="text-sm font-extrabold text-[#063D31]">
                Stock Attention List
              </h3>
            </div>
            <button
              onClick={() => onNavigateModule('products')}
              className="text-xs font-bold text-[#FF4B20] hover:underline cursor-pointer"
            >
              Manage Catalog
            </button>
          </div>

          {analytics.lowStockProducts.length === 0 ? (
            <div className="p-8 text-center text-xs text-gray-500">
              <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
              All products are adequately stocked above their safety thresholds.
            </div>
          ) : (
            <div className="space-y-2">
              {analytics.lowStockProducts.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between p-3 bg-red-50/50 rounded-xl border border-red-100 text-xs"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={p.images[0] || '/images/product_garlic_chopper_1793262566927.jpg'}
                      alt={p.name}
                      className="w-10 h-10 object-contain rounded bg-white p-0.5 border"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900 line-clamp-1">{p.name}</h4>
                      <p className="text-[10px] text-gray-500 font-mono">SKU: {p.sku}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-black text-red-600 bg-red-100 px-2 py-0.5 rounded">
                      {p.stock} units left
                    </span>
                    <span className="text-[10px] text-gray-400 block mt-0.5">
                      Threshold: {p.lowStockThreshold}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-2xs overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-extrabold text-[#063D31]">Recent Customer Orders</h3>
            <p className="text-xs text-gray-400">Latest orders submitted across Pakistan.</p>
          </div>
          <button
            onClick={() => onNavigateModule('orders')}
            className="text-xs font-bold text-[#FF4B20] hover:underline cursor-pointer"
          >
            View All Orders →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-gray-50 text-gray-500 uppercase tracking-wider text-[10px] border-b">
              <tr>
                <th className="py-3 px-4">Order #</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">City</th>
                <th className="py-3 px-4">Items Summary</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Payment</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium">
              {analytics.recentOrders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-gray-500">
                    <p className="font-bold text-gray-700">No recent orders yet</p>
                    <p className="text-xs text-gray-400 mt-0.5">Admin operational data has been cleared for a clean live start.</p>
                  </td>
                </tr>
              ) : (
                analytics.recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-[#063D31]">
                      {order.orderNumber}
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-bold text-gray-900 block">{order.customer.fullName}</span>
                      <span className="text-[10px] text-gray-400 font-mono">{order.customer.phone}</span>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{order.customer.city}</td>
                    <td className="py-3 px-4 text-gray-600 max-w-[200px] truncate">
                      {order.items.map((it) => `${it.quantity}x ${it.product.name}`).join(', ')}
                    </td>
                    <td className="py-3 px-4 font-black text-[#063D31]">
                      {formatPKR(order.total)}
                    </td>
                    <td className="py-3 px-4">
                      <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">
                        {order.paymentMethod}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          order.orderStatus === 'Delivered'
                            ? 'bg-emerald-100 text-[#075C43]'
                            : order.orderStatus === 'Dispatched'
                            ? 'bg-blue-100 text-blue-800'
                            : order.orderStatus === 'Cancelled'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {order.orderStatus}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => onViewOrder(order)}
                        className="px-2.5 py-1 bg-white border border-gray-200 hover:border-[#FF4B20] text-gray-700 hover:text-[#FF4B20] rounded-lg font-bold flex items-center gap-1 ml-auto cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
