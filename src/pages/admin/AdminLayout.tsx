import React, { useState } from 'react';
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Layers,
  Users,
  UserCheck,
  Boxes,
  Truck,
  Tag,
  CreditCard,
  Banknote,
  RotateCcw,
  Megaphone,
  BarChart3,
  Star,
  FileText,
  Settings,
  ExternalLink,
  Menu,
  X,
  Bell,
  Search,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { AdminUser } from '../../types';
import { BrandLogo } from '../../components/BrandLogo';

export type AdminModule =
  | 'dashboard'
  | 'orders'
  | 'products'
  | 'categories'
  | 'customers'
  | 'staff'
  | 'inventory'
  | 'suppliers'
  | 'discounts'
  | 'shipping'
  | 'payments'
  | 'cod'
  | 'returns'
  | 'marketing'
  | 'analytics'
  | 'reviews'
  | 'content'
  | 'settings';

interface AdminLayoutProps {
  currentModule: AdminModule;
  onSelectModule: (module: AdminModule) => void;
  onExitAdmin: () => void;
  currentUser: AdminUser;
  pendingOrdersCount: number;
  lowStockCount: number;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  currentModule,
  onSelectModule,
  onExitAdmin,
  currentUser,
  pendingOrdersCount,
  lowStockCount,
  children
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems: { id: AdminModule; label: string; icon: any; badge?: number }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders', label: 'Orders', icon: ShoppingBag, badge: pendingOrdersCount },
    { id: 'products', label: 'Products', icon: Package, badge: lowStockCount > 0 ? lowStockCount : undefined },
    { id: 'categories', label: 'Categories', icon: Layers },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'staff', label: 'Users & Staff', icon: UserCheck },
    { id: 'inventory', label: 'Inventory', icon: Boxes },
    { id: 'suppliers', label: 'Suppliers', icon: Truck },
    { id: 'discounts', label: 'Discounts & Offers', icon: Tag },
    { id: 'shipping', label: 'Shipping & Couriers', icon: Truck },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'cod', label: 'COD Reconciliation', icon: Banknote },
    { id: 'returns', label: 'Returns & Refunds', icon: RotateCcw },
    { id: 'marketing', label: 'Marketing', icon: Megaphone },
    { id: 'analytics', label: 'Analytics & Profit', icon: BarChart3 },
    { id: 'reviews', label: 'Reviews', icon: Star },
    { id: 'content', label: 'Content CMS', icon: FileText },
    { id: 'settings', label: 'Store Settings', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-[#F3F4F3] flex flex-col">
      {/* Admin Top Bar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30 px-4 py-2.5 flex items-center justify-between shadow-2xs">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-1.5 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 cursor-pointer"
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="flex items-center gap-2">
            <BrandLogo variant="admin" />
            <span className="text-[10px] font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded uppercase tracking-wide">
              Admin
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onExitAdmin}
            className="text-xs font-bold text-[#075C43] hover:text-[#FF4B20] bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">View Storefront</span>
          </button>

          <div className="flex items-center gap-2 pl-2 border-l border-gray-200">
            <div className="w-7 h-7 rounded-full bg-[#075C43] text-white flex items-center justify-center text-xs font-bold">
              {currentUser.fullName[0]}
            </div>
            <div className="hidden md:flex flex-col text-left text-xs leading-tight">
              <span className="font-bold text-gray-800">{currentUser.fullName}</span>
              <span className="text-[10px] text-gray-400 font-semibold">{currentUser.role}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Workspace with Dark Navy/Green Sidebar */}
      <div className="flex-1 flex overflow-hidden">
        {/* Dark Sidebar */}
        <aside
          className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-[#063D31] text-white flex flex-col justify-between transition-transform duration-200 ease-in-out ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          } shadow-xl lg:shadow-none`}
        >
          {/* Module Navigation */}
          <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1 no-scrollbar">
            <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-emerald-400/80">
              Navigation Menu
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentModule === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelectModule(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#FF4B20] text-white shadow-xs'
                      : 'text-emerald-100/80 hover:bg-[#075C43] hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span
                      className={`text-[10px] font-extrabold px-1.5 py-0.2 rounded-full ${
                        isActive
                          ? 'bg-white text-[#FF4B20]'
                          : 'bg-[#FF4B20] text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Bottom user / exit bar */}
          <div className="p-3 border-t border-[#075C43] bg-[#053228]">
            <button
              onClick={onExitAdmin}
              className="w-full py-2 px-3 bg-[#075C43] hover:bg-black/30 rounded-lg text-xs font-bold text-white flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 text-[#FF4B20]" />
              <span>Back to Store</span>
            </button>
          </div>
        </aside>

        {/* Backdrop for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Right Content Workspace */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
