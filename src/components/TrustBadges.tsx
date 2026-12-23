import React from 'react';
import { Truck, Banknote, RotateCcw, ShieldCheck } from 'lucide-react';

export const TrustBadges: React.FC = () => {
  const badges = [
    {
      icon: Truck,
      title: '100% Free Delivery',
      subtitle: 'All Over Pakistan on ALL Products',
      color: 'bg-emerald-50 text-[#075C43]'
    },
    {
      icon: Banknote,
      title: 'Cash on Delivery',
      subtitle: 'Pay at Your Door Upon Arrival',
      color: 'bg-orange-50 text-[#FF4B20]'
    },
    {
      icon: RotateCcw,
      title: '7-Day Replacement',
      subtitle: 'Hassle-Free Easy Support',
      color: 'bg-emerald-50 text-[#075C43]'
    },
    {
      icon: ShieldCheck,
      title: 'Premium Quality',
      subtitle: '100% Tested & Inspected',
      color: 'bg-orange-50 text-[#FF4B20]'
    }
  ];

  return (
    <section className="bg-[#FFF8EF] border-y border-[#F5E8D8] py-4 sm:py-6 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {badges.map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-3 sm:gap-4 p-2 sm:p-3 rounded-xl hover:bg-gray-50/80 transition-colors"
              >
                <div
                  className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 ${badge.color} shadow-xs`}
                >
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="flex flex-col">
                  <h4 className="text-xs sm:text-sm font-bold text-[#063D31] leading-tight">
                    {badge.title}
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-0.5 leading-snug">
                    {badge.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
