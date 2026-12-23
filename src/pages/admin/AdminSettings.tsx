import React, { useState } from 'react';
import { Settings, Save, CheckCircle, Shield, KeyRound, Trash2, Instagram, ExternalLink } from 'lucide-react';
import { StoreSettings } from '../../types';
import { formatPKR } from '../../utils/ecommerce';
import { StorageService } from '../../utils/storage';
import { normalizeInstagramHandle, createInstagramProfileUrl } from '../../utils/notifications';

interface AdminSettingsProps {
  settings: StoreSettings;
  onUpdateSettings: (settings: Partial<StoreSettings>) => void;
  onResetDefaults: () => void;
}

export const AdminSettings: React.FC<AdminSettingsProps> = ({
  settings,
  onUpdateSettings,
  onResetDefaults
}) => {
  const [storeName, setStoreName] = useState(settings.storeName);
  const [tagline, setTagline] = useState(settings.tagline);
  const [phone, setPhone] = useState(settings.primaryPhone);
  const [email, setEmail] = useState(settings.supportEmail);
  const [instagramHandle, setInstagramHandle] = useState(settings.instagramHandle || 'smartasani.pk');
  const [address, setAddress] = useState(settings.storeAddress || 'Farooka, Sahiwal, Sargodha, Pakistan');
  const [freeShippingThreshold, setFreeShippingThreshold] = useState(settings.freeShippingThreshold);
  const [standardShippingFee, setStandardShippingFee] = useState(settings.standardShippingFee);
  const [isCodEnabled, setIsCodEnabled] = useState(settings.isCodEnabled);
  const [replacementDays, setReplacementDays] = useState(settings.replacementPolicyDays);
  const [adminPin, setAdminPin] = useState(() => StorageService.getAdminPin());
  const [savedNotice, setSavedNotice] = useState(false);

  const normalizedIg = normalizeInstagramHandle(instagramHandle);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInstagramHandle(normalizedIg);
    onUpdateSettings({
      storeName,
      tagline,
      primaryPhone: phone,
      supportEmail: email,
      instagramHandle: normalizedIg,
      storeAddress: address,
      freeShippingThreshold: Number(freeShippingThreshold),
      standardShippingFee: Number(standardShippingFee),
      isCodEnabled,
      replacementPolicyDays: Number(replacementDays)
    });
    if (adminPin.trim()) {
      StorageService.setAdminPin(adminPin.trim());
    }
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleClearOperationalData = () => {
    if (window.confirm('Are you sure you want to clear all mock/live orders, expenses, COD batches, and returns? Product catalog will remain safe.')) {
      StorageService.clearOperationalData();
      alert('All operational data cleared successfully. Store admin is now completely clean.');
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-200/80 shadow-2xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#063D31]">
            Store Brand & Business Configuration
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Set shipping thresholds, COD limits, customer support contacts, and return terms.
          </p>
        </div>

        {savedNotice && (
          <div className="flex items-center gap-1.5 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1.5 rounded-xl">
            <CheckCircle className="w-4 h-4 text-[#075C43]" />
            <span>Settings Saved!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200/80 shadow-2xs space-y-6 text-xs">
        <div className="space-y-4">
          <h3 className="text-sm font-black text-[#063D31] border-b pb-2">Store Profile</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="font-bold text-gray-700 block mb-1">Store Name</label>
              <input
                type="text"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full px-3.5 py-2.5 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
              />
            </div>
            <div>
              <label className="font-bold text-gray-700 block mb-1">Tagline</label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full px-3.5 py-2.5 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="font-bold text-gray-700 block mb-1">Helpline Phone</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 border rounded-xl font-mono focus:outline-none focus:border-[#FF4B20]"
              />
            </div>
            <div>
              <label className="font-bold text-gray-700 block mb-1">Customer Support Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
              />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-gradient-to-r from-purple-50 via-pink-50 to-orange-50 border border-pink-200/80 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label className="font-bold text-gray-800 flex items-center gap-1.5">
                <Instagram className="w-4 h-4 text-[#E1306C]" />
                <span>Connected Instagram Account (Username or Profile URL)</span>
              </label>
              <a
                href={createInstagramProfileUrl(normalizedIg)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-bold text-[#E1306C] hover:underline flex items-center gap-1"
              >
                <span>Open @{normalizedIg}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="relative flex items-center">
              <span className="absolute left-3.5 text-gray-400 font-bold">@</span>
              <input
                type="text"
                value={instagramHandle}
                onChange={(e) => setInstagramHandle(e.target.value)}
                placeholder="your_instagram_username"
                className="w-full pl-8 pr-3.5 py-2.5 bg-white border border-pink-200 rounded-xl font-mono focus:outline-none focus:border-[#E1306C]"
              />
            </div>
            <p className="text-[10px] text-gray-600">
              All Header, Footer, Checkout, Policy links and the floating chat button automatically connect to this Instagram account.
            </p>
          </div>

          <div>
            <label className="font-bold text-gray-700 block mb-1">Store / Fulfillment Warehouse Address</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="e.g. Farooka, Sahiwal, Sargodha, Pakistan"
              className="w-full px-3.5 py-2.5 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
            />
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t">
          <h3 className="text-sm font-black text-[#063D31] border-b pb-2">
            Pakistan Shipping & Payment Rules
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="font-bold text-gray-700 block mb-1">
                Free Shipping Threshold (PKR)
              </label>
              <input
                type="number"
                value={freeShippingThreshold}
                onChange={(e) => setFreeShippingThreshold(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
              />
              <span className="text-[10px] text-gray-400 mt-1 block">
                Orders equal or above this amount automatically receive Free Delivery.
              </span>
            </div>

            <div>
              <label className="font-bold text-gray-700 block mb-1">
                Standard Flat Shipping Charge (PKR)
              </label>
              <input
                type="number"
                value={standardShippingFee}
                onChange={(e) => setStandardShippingFee(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
              />
              <span className="text-[10px] text-gray-400 mt-1 block">
                Standard courier fee across Pakistan for orders under threshold.
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="font-bold text-gray-700 block mb-1">Replacement Policy Days</label>
              <input
                type="number"
                value={replacementDays}
                onChange={(e) => setReplacementDays(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
              />
            </div>

            <div className="flex items-center pt-5">
              <label className="flex items-center gap-2 cursor-pointer font-bold text-gray-800">
                <input
                  type="checkbox"
                  checked={isCodEnabled}
                  onChange={(e) => setIsCodEnabled(e.target.checked)}
                  className="w-4 h-4 text-[#FF4B20]"
                />
                <span>Enable Cash on Delivery (COD) Checkout</span>
              </label>
            </div>
          </div>
        </div>

        {/* Security & Access Protection for Owner */}
        <div className="space-y-4 pt-4 border-t">
          <div className="flex items-center gap-2 border-b pb-2">
            <KeyRound className="w-4 h-4 text-[#FF4B20]" />
            <h3 className="text-sm font-black text-[#063D31]">Admin Portal Security & Owner Password</h3>
          </div>
          <p className="text-gray-500 text-xs">
            Only the store owner (Hamza Shah) can access this admin panel. Change your secret master password below:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="font-bold text-gray-700 block mb-1">Owner Master Password</label>
              <input
                type="text"
                value={adminPin}
                onChange={(e) => setAdminPin(e.target.value)}
                placeholder="Syedhamza90123$"
                className="w-full px-3.5 py-2.5 border rounded-xl font-mono focus:outline-none focus:border-[#FF4B20]"
              />
              <span className="text-[10px] text-gray-400 mt-1 block">
                Required whenever accessing the Admin Portal.
              </span>
            </div>
            <div className="flex flex-col justify-end">
              <button
                type="button"
                onClick={handleClearOperationalData}
                className="px-4 py-2.5 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer w-fit"
              >
                <Trash2 className="w-4 h-4 text-red-500" />
                <span>Clear All Orders & Operational Data</span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center pt-6 border-t">
          <button
            type="button"
            onClick={onResetDefaults}
            className="text-xs text-red-600 font-bold hover:underline cursor-pointer"
          >
            Reset Database to Clean Defaults
          </button>

          <button
            type="submit"
            className="px-6 py-3 bg-[#FF4B20] hover:bg-[#e03d15] text-white font-extrabold text-xs sm:text-sm rounded-xl flex items-center gap-2 shadow-xs cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Store Settings</span>
          </button>
        </div>
      </form>
    </div>
  );
};
