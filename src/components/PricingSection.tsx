import React, { useState } from 'react';
import { 
  CreditCard, 
  Check, 
  Sparkles, 
  ArrowLeft, 
  ShieldCheck, 
  HelpCircle,
  Clock
} from 'lucide-react';
import { PRICING_PLANS } from '../data/courseData';
import { PackageId } from '../types';

interface PricingSectionProps {
  onSelectPlan: (planId: PackageId) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan }) => {
  return (
    <section id="pricing-section" className="py-20 bg-slate-900/40 border-t border-slate-800/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold mb-3">
            <CreditCard className="w-3.5 h-3.5" />
            <span>رسوم وخطط السداد</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-4">
            استثمر في مستقبلك المهني بأفضل قيمة
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            خصم التسجيل المبكر متاح حتى 12 سبتمبر 2026 فقط. يتوفر أيضاً خيار التقسيط لتسهيل الاشتراك.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {PRICING_PLANS.map((plan) => {
            const isPopular = plan.isPopular;
            const price = plan.price;
            const originalPrice = plan.originalPrice;
            const hasDiscount = originalPrice > price;
            const discountPercentage = hasDiscount ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

            return (
              <div
                key={plan.id}
                id={`pricing-card-${plan.id}`}
                className={`rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 relative ${
                  isPopular
                    ? 'bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 border-2 border-emerald-500 shadow-2xl shadow-emerald-500/10 lg:-translate-y-2'
                    : 'bg-slate-950/90 border border-slate-800/90 hover:border-slate-700 shadow-xl'
                }`}
              >
                {/* Popular / Early Bird Badge */}
                {plan.badge && (
                  <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 font-black text-xs px-4 py-1 rounded-full shadow-md ${
                    isPopular 
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950' 
                      : 'bg-slate-800 border border-slate-700 text-slate-300'
                  }`}>
                    {plan.badge}
                  </div>
                )}

                <div>
                  <div className="mb-6">
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed min-h-[36px]">
                      {plan.description}
                    </p>
                  </div>

                  {/* Price Block */}
                  <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 mb-6">
                    {hasDiscount && (
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-rose-400 line-through font-mono">
                          {originalPrice.toLocaleString()} {plan.currency}
                        </span>
                        <span className="text-[10px] bg-rose-500/20 text-rose-300 border border-rose-500/30 px-1.5 py-0.5 rounded font-bold">
                          وفر {discountPercentage}%
                        </span>
                      </div>
                    )}

                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl sm:text-4xl font-black text-white font-mono">
                        {price.toLocaleString()}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">
                        {plan.currency}
                      </span>
                    </div>

                    {plan.installmentOption ? (
                      <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] text-teal-300 font-bold flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-teal-400" />
                        <span>{plan.installmentOption}</span>
                      </div>
                    ) : (
                      <span className="text-[11px] text-emerald-400 block mt-1">
                        {plan.deadlineText}
                      </span>
                    )}
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    <span className="text-xs font-bold text-slate-300 block">المميزات المشمولة:</span>
                    <ul className="space-y-2.5">
                      {plan.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-200">
                          <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                            isPopular ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-300'
                          }`}>
                            <Check className="w-3 h-3" />
                          </div>
                          <span className="leading-relaxed">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Plan CTA Button */}
                <div>
                  <button
                    onClick={() => onSelectPlan(plan.id as PackageId)}
                    className={`w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      isPopular
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 shadow-lg shadow-emerald-500/25 hover:scale-[1.02]'
                        : 'bg-slate-900 hover:bg-slate-800 text-slate-100 border border-slate-700 hover:border-slate-600'
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <p className="text-center text-[10px] text-slate-500 mt-2">
                    تأكيد فوري عبر واتساب وإنستاباي / محفظة فودافون كاش
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Guarantee Banner */}
        <div className="mt-12 max-w-4xl mx-auto bg-slate-950 border border-slate-800 rounded-2xl p-4 sm:p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white mb-0.5">ضمان استرداد الأموال بنسبة 100%</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              احضر أول أسبوع (محاضرتين كاملتين) وإذا لم تكن راضياً تماماً عن جودة المنهج وأوراق العمل، يمكنك استرداد المبلغ المدفوع كاملاً فوراً وبدون أي أسئلة.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
