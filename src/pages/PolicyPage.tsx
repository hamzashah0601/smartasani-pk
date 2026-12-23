import React from 'react';
import { ArrowLeft, ShieldCheck, Truck, RotateCcw, HelpCircle, CheckCircle } from 'lucide-react';
import { createInstagramDmUrl, normalizeInstagramHandle } from '../utils/notifications';

interface PolicyPageProps {
  policyKey: string;
  onBackToHome: () => void;
  instagramHandle?: string;
}

export const PolicyPage: React.FC<PolicyPageProps> = ({ policyKey, onBackToHome, instagramHandle }) => {
  const igHandle = normalizeInstagramHandle(instagramHandle);
  const igDmUrl = createInstagramDmUrl(igHandle);
  const getPolicyContent = () => {
    switch (policyKey) {
      case 'shipping':
        return {
          title: 'Shipping & Delivery Policy (Pakistan)',
          subtitle: 'Reliable Cash on Delivery across all provinces & territories',
          content: (
            <div className="space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
              <p>
                At <strong>SmartAsani.pk</strong>, we pride ourselves on rapid, transparent delivery across Pakistan. We work closely with tier-1 logistics partners including <strong>TCS Express</strong>, <strong>Leopards Courier</strong>, and <strong>Call Courier</strong>.
              </p>
              <h3 className="text-base font-bold text-[#063D31] pt-2">Delivery Timelines</h3>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><strong>Major Hubs (Lahore, Karachi, Islamabad, Rawalpindi):</strong> 2 to 3 business days.</li>
                <li><strong>Other Cities (Faisalabad, Multan, Peshawar, Sialkot, Gujranwala, Hyderabad, Quetta):</strong> 3 to 4 business days.</li>
                <li><strong>Remote & Rural Destinations:</strong> 4 to 5 business days.</li>
              </ul>
              <h3 className="text-base font-bold text-[#063D31] pt-2">Shipping Charges</h3>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><strong>100% FREE Delivery:</strong> All products across Pakistan come with completely free shipping, with NO minimum order required!</li>
                <li><strong>Cash on Delivery (COD) Fee:</strong> Rs. 0 — Absolutely no hidden or additional handling fees.</li>
              </ul>
              <h3 className="text-base font-bold text-[#063D31] pt-2">Order Verification</h3>
              <p>
                To avoid fraudulent spam orders, our operations team confirms order addresses via SMS, phone call, or Instagram DM prior to dispatching from our fulfillment hub in Sargodha.
              </p>
            </div>
          )
        };
      case 'replacement':
        return {
          title: '7-Day Replacement Policy',
          subtitle: 'Zero-hassle guarantee for defective, damaged, or incorrect parcels',
          content: (
            <div className="space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
              <p>
                We stand 100% behind the quality and functionality of every gadget sold on SmartAsani.pk. If you receive an item that is damaged in transit, defective, or different from described, you are covered under our <strong>7-Day Replacement Policy</strong>.
              </p>
              <h3 className="text-base font-bold text-[#063D31] pt-2">Eligibility Criteria</h3>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Claim must be submitted within 7 days of package delivery date.</li>
                <li>Item must include original packaging, cables, charging accessories, and user manual.</li>
                <li>A short video or photo demonstrating the defect sent to our Instagram DM (<a href={igDmUrl} target="_blank" rel="noopener noreferrer" className="text-[#E1306C] font-bold underline">@{igHandle}</a> / <a href="mailto:hamzashah0601@gmail.com" className="text-[#075C43] underline">hamzashah0601@gmail.com</a>).</li>
              </ul>
              <h3 className="text-base font-bold text-[#063D31] pt-2">Resolution Process</h3>
              <p>
                Once approved by our support team, our courier rider will visit your address to deliver the brand new replacement unit and collect the defective unit at the same time. You do not have to pay extra shipping fees for genuine warranty replacements.
              </p>
            </div>
          )
        };
      case 'about':
        return {
          title: 'About SmartAsani.pk',
          subtitle: 'Smart Gadgets for Easy Life in Pakistan',
          content: (
            <div className="space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
              <p>
                Founded with a mission to bring innovative, time-saving, and affordable smart home & kitchen solutions to Pakistani families, <strong>SmartAsani.pk</strong> is your go-to store for modern living.
              </p>
              <p>
                Traditional Pakistani kitchens and homes deserve modern efficiency. We carefully select, inspect, and test gadgets before listing them on our platform, ensuring they withstand everyday usage and work seamlessly with local voltage and cookware.
              </p>
              <h3 className="text-base font-bold text-[#063D31] pt-2">Our Core Commitments</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                  <h4 className="font-bold text-[#063D31] text-xs">Quality Checked</h4>
                  <p className="text-[11px] text-gray-600 mt-1">Every motor, battery, and blade is tested before shipping.</p>
                </div>
                <div className="p-3 bg-orange-50 rounded-xl border border-orange-100">
                  <h4 className="font-bold text-[#FF4B20] text-xs">Fair Pricing</h4>
                  <p className="text-[11px] text-gray-600 mt-1">Direct sourcing ensures the best PKR value without middlemen markups.</p>
                </div>
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                  <h4 className="font-bold text-[#063D31] text-xs">Customer First</h4>
                  <p className="text-[11px] text-gray-600 mt-1">Fast Instagram DM support for tracking, replacements, and queries.</p>
                </div>
              </div>
            </div>
          )
        };
      case 'payment':
        return {
          title: 'Payment Policy — 100% Cash on Delivery (COD)',
          subtitle: 'Zero advance payment, zero bank transfer hassle. Pay at your doorstep.',
          content: (
            <div className="space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
              <p>
                To provide maximum trust, security, and peace of mind to our Pakistani customers, <strong>SmartAsani.pk</strong> operates exclusively on <strong>Cash on Delivery (COD)</strong>.
              </p>
              <h3 className="text-base font-bold text-[#063D31] pt-2">Why 100% Cash on Delivery?</h3>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><strong>No Online Payment Gateway Required:</strong> You never have to share credit/debit card numbers or passwords online.</li>
                <li><strong>No Bank Account or Transfer (IBFT) Required:</strong> You do not need to visit a bank app or send payment screenshots.</li>
                <li><strong>Inspect Before You Pay:</strong> Simply hand over the exact cash amount to the TCS, Leopards, or Call Courier delivery rider when they hand you your parcel.</li>
                <li><strong>Rs. 0 Extra Charges:</strong> We do not charge any COD fee or handling surcharge. You only pay the exact item price shown on your invoice with 100% Free Shipping.</li>
              </ul>
            </div>
          )
        };
      case 'faq':
        return {
          title: 'Frequently Asked Questions (FAQ)',
          subtitle: 'Answers to the most common questions from our Pakistani customers',
          content: (
            <div className="space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
              <div className="space-y-1">
                <h4 className="font-bold text-[#063D31]">Q: Can I pay through Bank Account / Raast or Credit Card?</h4>
                <p className="text-gray-600">A: No, online payment and bank transfer systems are disabled. All orders on SmartAsani.pk are strictly processed via Cash on Delivery (COD) for your convenience and safety.</p>
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-[#063D31]">Q: Is shipping really free across all cities in Pakistan?</h4>
                <p className="text-gray-600">A: Yes! Every single product in our catalog comes with unconditional 100% Free Delivery with zero minimum spend required.</p>
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-[#063D31]">Q: How can I track my order?</h4>
                <p className="text-gray-600">A: You can track your order using the order number (e.g. SA-XXXXX) from our Track Order page or directly message our Instagram support at <a href={igDmUrl} target="_blank" rel="noopener noreferrer" className="text-[#E1306C] font-semibold underline">@{igHandle}</a>.</p>
              </div>
            </div>
          )
        };
      case 'privacy':
      default:
        return {
          title: 'Privacy Policy & Terms',
          subtitle: 'How we protect your personal information',
          content: (
            <div className="space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
              <p>
                SmartAsani.pk respects your privacy. We only collect the minimal personal information necessary to deliver your orders (Full Name, Delivery Address, Phone Number for courier riders).
              </p>
              <p>
                We never sell, trade, or rent your personal contact information to third parties or marketing networks. All stored records are protected with industry-standard encryption and strict role-based access.
              </p>
            </div>
          )
        };
    }
  };

  const { title, subtitle, content } = getPolicyContent();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 space-y-6">
      <button
        onClick={onBackToHome}
        className="text-xs font-bold text-gray-600 hover:text-[#063D31] flex items-center gap-1.5 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Storefront</span>
      </button>

      <div className="bg-white rounded-3xl border border-gray-200/80 p-6 sm:p-10 shadow-xs space-y-6">
        <div className="border-b border-gray-100 pb-4">
          <h1 className="text-2xl sm:text-3xl font-black text-[#063D31]">{title}</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">{subtitle}</p>
        </div>

        {content}

        <div className="pt-6 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <span>Last updated: October 2026</span>
          <span>SmartAsani.pk Customer Care</span>
        </div>
      </div>
    </div>
  );
};
