import React from 'react';

export const BRAND_LOGO_SRC = '/assets/aistudio/SmartAsani.pk_E_Commerce_Logo_3ed62a69.png';

type BrandLogoVariant = 'header' | 'footer' | 'admin' | 'auth' | 'invoice';

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BrandLogoVariant, string> = {
  header: 'h-12 sm:h-14',
  footer: 'h-12',
  admin: 'h-9 sm:h-10',
  auth: 'h-16 sm:h-20 mx-auto',
  invoice: 'h-12'
};

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'header', className = '' }) => {
  const img = (
    <div
      className={`aspect-[3/1] overflow-hidden shrink-0 flex items-center justify-center ${VARIANT_CLASSES[variant]} ${className}`}
    >
      <img
        src={BRAND_LOGO_SRC}
        alt="SmartAsani.pk — Smart Gadgets for Easy Life"
        className="w-full h-full object-cover object-[50%_48%] mix-blend-multiply select-none"
        draggable={false}
      />
    </div>
  );

  if (variant === 'footer') {
    return (
      <div className="inline-flex items-center bg-white rounded-xl px-3 py-1.5 shadow-sm border border-white/20">
        {img}
      </div>
    );
  }

  return img;
};
