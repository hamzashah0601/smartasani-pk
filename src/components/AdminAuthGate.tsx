import React, { useState } from 'react';
import { Lock, ShieldAlert, ArrowLeft, KeyRound, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { StorageService } from '../utils/storage';
import { BrandLogo } from './BrandLogo';

interface AdminAuthGateProps {
  onAuthenticated: () => void;
  onExit: () => void;
}

export const AdminAuthGate: React.FC<AdminAuthGateProps> = ({ onAuthenticated, onExit }) => {
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!pin.trim()) {
      setError('Please enter your admin PIN or passcode.');
      return;
    }

    setIsVerifying(true);

    setTimeout(() => {
      const isValid = StorageService.validateAdminPin(pin);
      if (isValid) {
        sessionStorage.setItem('smartasani_admin_authenticated', 'true');
        onAuthenticated();
      } else {
        setError('Incorrect security passcode. Only the store owner (Hamza Shah) can access this portal.');
        setIsVerifying(false);
      }
    }, 250);
  };

  return (
    <div className="min-h-screen bg-[#063D31] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6 border border-emerald-900/20">
        {/* Brand Shield Header */}
        <div className="text-center space-y-3">
          <BrandLogo variant="auth" />

          <div className="inline-flex items-center justify-center gap-1.5 text-[11px] font-bold text-[#075C43] bg-emerald-50 border border-emerald-200/70 px-3 py-1 rounded-full">
            <Lock className="w-3.5 h-3.5 text-[#FF4B20]" />
            <span>Admin Portal</span>
          </div>

          <div className="space-y-1">
            <h2 className="text-base font-black text-gray-900">
              Restricted Store Owner Access
            </h2>
            <p className="text-xs text-gray-500 leading-relaxed">
              This administrative area is private and restricted. Customers cannot view orders or financials.
            </p>
          </div>
        </div>

        {/* Security Alert Badge */}
        <div className="bg-emerald-50 border border-emerald-200/80 rounded-xl p-3 flex items-start gap-2.5 text-xs text-[#063D31]">
          <ShieldCheck className="w-4 h-4 text-[#075C43] shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block">Authorized User: Hamza Shah</span>
            <span className="text-gray-600 text-[11px]">Primary Email: hamzashah0601@gmail.com</span>
          </div>
        </div>

        {/* Password Form */}
        <form onSubmit={handleUnlock} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Enter Owner Master Password
            </label>
            <div className="relative">
              <input
                type={showPin ? 'text' : 'password'}
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter master password"
                autoFocus
                className="w-full pl-10 pr-12 py-3 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FF4B20] focus:bg-white font-mono tracking-wider transition-colors"
              />
              <KeyRound className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
              <button
                type="button"
                onClick={() => setShowPin(!showPin)}
                className="absolute right-3.5 top-3.5 text-gray-400 hover:text-gray-700 cursor-pointer"
                aria-label="Toggle password visibility"
              >
                {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-[11px] text-gray-400 mt-1">
              Encrypted access protected for Hamza Shah.
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl text-xs flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-red-500 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isVerifying}
            className="w-full py-3.5 bg-[#FF4B20] hover:bg-[#e03d15] text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-md transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60"
          >
            <Lock className="w-4 h-4" />
            <span>{isVerifying ? 'Verifying Credentials...' : 'Unlock Admin Dashboard'}</span>
          </button>
        </form>

        {/* Back to storefront link */}
        <div className="text-center pt-2 border-t border-gray-100">
          <button
            type="button"
            onClick={onExit}
            className="text-xs font-bold text-gray-500 hover:text-[#063D31] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Customer Storefront</span>
          </button>
        </div>
      </div>
    </div>
  );
};
