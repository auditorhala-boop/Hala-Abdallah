import React, { useState } from 'react';
import { 
  User, 
  Phone, 
  Mail, 
  CheckCircle2, 
  Sparkles, 
  ArrowLeft, 
  ShieldCheck, 
  MessageCircle, 
  IdCard, 
  Clock, 
  Check, 
  Calendar, 
  Copy, 
  ExternalLink,
  CreditCard,
  Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PaymentPlanOption, Lead, PackageId } from '../types';
import { COURSE_INFO } from '../data/courseData';
import { addLead } from '../utils/storage';

interface RegistrationSectionProps {
  selectedPlanId?: PackageId | string;
  selectedPlanOption?: PaymentPlanOption;
  onPlanChange?: (planId: PackageId) => void;
  onLeadAdded: (newLead: Lead) => void;
}

export const RegistrationSection: React.FC<RegistrationSectionProps> = ({
  selectedPlanId,
  selectedPlanOption = 'early_bird_full',
  onLeadAdded
}) => {
  const [formData, setFormData] = useState({
    fullNameArabic: '',
    fullNameEnglish: '',
    nationalId: '',
    phone: '',
    email: '',
    countryCode: '+20',
    currentRole: 'محاسب مالي',
    experienceYears: '1 - 3 سنوات',
    paymentPlanOption: 'early_bird_full' as PaymentPlanOption,
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<Lead | null>(null);
  const [copiedNumber, setCopiedNumber] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Sync when prop changes
  React.useEffect(() => {
    if (selectedPlanId === 'early_bird_installment' || selectedPlanId === 'installment') {
      setFormData(prev => ({ ...prev, paymentPlanOption: 'early_bird_installment' }));
    } else if (selectedPlanId === 'regular_plan' || selectedPlanId === 'regular') {
      setFormData(prev => ({ ...prev, paymentPlanOption: 'regular_full' }));
    } else if (selectedPlanOption) {
      setFormData(prev => ({ ...prev, paymentPlanOption: selectedPlanOption }));
    }
  }, [selectedPlanId, selectedPlanOption]);

  const validateForm = () => {
    const errs: Record<string, string> = {};
    
    // Arabic Name Validation
    if (!formData.fullNameArabic.trim()) {
      errs.fullNameArabic = 'يرجى كتابة الاسم ثلاثي باللغة العربية';
    } else if (formData.fullNameArabic.trim().split(/\s+/).length < 3) {
      errs.fullNameArabic = 'يرجى كتابة الاسم ثلاثياً على الأقل باللغة العربية (لإصدار الشهادة)';
    }

    // English Name Validation
    if (!formData.fullNameEnglish.trim()) {
      errs.fullNameEnglish = 'يرجى كتابة الاسم ثلاثي باللغة الإنجليزية';
    } else if (formData.fullNameEnglish.trim().split(/\s+/).length < 2) {
      errs.fullNameEnglish = 'يرجى كتابة الاسم باللغة الإنجليزية كما ترغب في ظهوره بالشهادة';
    }

    // National ID Validation
    if (!formData.nationalId.trim()) {
      errs.nationalId = 'يرجى إدخال الرقم القومي (أو رقم الهوية / جواز السفر لغير المصريين)';
    } else if (formData.nationalId.trim().length < 6) {
      errs.nationalId = 'رقم الهوية / الرقم القومي غير صحيح';
    }

    // Phone Validation
    if (!formData.phone.trim()) {
      errs.phone = 'يرجى كتابة رقم الهاتف / الواتساب للتواصل';
    } else if (formData.phone.replace(/[^0-9]/g, '').length < 8) {
      errs.phone = 'رقم الهاتف غير صحيح (تأكد من كتابة الأرقام بشكل سليم)';
    }

    // Email Validation
    if (!formData.email.trim()) {
      errs.email = 'يرجى إدخال البريد الإلكتروني لتفعيل حساب قاعة التدريب والشهادة';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'صيغة البريد الإلكتروني غير صحيحة';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const getPlanDetails = (plan: PaymentPlanOption) => {
    switch (plan) {
      case 'early_bird_full':
        return {
          title: 'الحجز المبكر (سداد كامل)',
          price: 6000,
          originalPrice: 7000,
          description: 'وفر 1,000 ج.م عند السداد بالكامل قبل 12 سبتمبر 2026',
          installmentText: 'سداد كامل 6,000 ج.م',
          deposit: 6000
        };
      case 'early_bird_installment':
      case 'installment_plan':
        return {
          title: 'الحجز المبكر (تقسيط 50% - 50%)',
          price: 6000,
          originalPrice: 7000,
          description: 'متاح مع الحجز المبكر: 3,000 ج.م عند الحجز + 3,000 ج.م قبل 10 أكتوبر 2026',
          installmentText: 'قسط أول: 3,000 ج.م | قسط ثانٍ: 3,000 ج.م',
          deposit: 3000
        };
      case 'regular_full':
        return {
          title: 'بعد الحجز المبكر (سداد كامل)',
          price: 7000,
          originalPrice: 7000,
          description: 'السعر الأساسي بعد 12 سبتمبر 2026',
          installmentText: 'سداد كامل 7,000 ج.م',
          deposit: 7000
        };
      case 'regular_installment':
        return {
          title: 'بعد الحجز المبكر (تقسيط 50% - 50%)',
          price: 7000,
          originalPrice: 7000,
          description: 'متاح بعد الحجز المبكر: 3,500 ج.م عند الحجز + 3,500 ج.م قبل 10 أكتوبر 2026',
          installmentText: 'قسط أول: 3,500 ج.م | قسط ثانٍ: 3,500 ج.م',
          deposit: 3500
        };
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    const planInfo = getPlanDetails(formData.paymentPlanOption);

    const newLead = addLead({
      fullName: formData.fullNameArabic.trim(),
      fullNameArabic: formData.fullNameArabic.trim(),
      fullNameEnglish: formData.fullNameEnglish.trim(),
      nationalId: formData.nationalId.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      countryCode: formData.countryCode,
      currentRole: formData.currentRole,
      experienceYears: formData.experienceYears,
      preferredPackage: formData.paymentPlanOption.includes('installment') ? 'installment' : 'early_bird',
      paymentPlanOption: formData.paymentPlanOption,
      preferredPayment: 'other',
      status: 'new',
      paidAmount: 0,
      totalAmount: planInfo.price,
      currency: 'EGP',
      notes: formData.notes ? `ملاحظات: ${formData.notes}` : `تسجيل بكورس المراجعة الخارجية (${planInfo.title})`,
      source: 'استمارة التسجيل الإلكترونية',
      tags: ['كورس المراجعة الخارجية', planInfo.title]
    });

    // Fire celebratory confetti!
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedLead(newLead);
      onLeadAdded(newLead);
    }, 600);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedNumber(true);
    setTimeout(() => setCopiedNumber(false), 2500);
  };

  const resetForm = () => {
    setSubmittedLead(null);
    setFormData({
      fullNameArabic: '',
      fullNameEnglish: '',
      nationalId: '',
      phone: '',
      email: '',
      countryCode: '+20',
      currentRole: 'محاسب مالي',
      experienceYears: '1 - 3 سنوات',
      paymentPlanOption: 'early_bird_full',
      notes: ''
    });
  };

  const currentPlan = getPlanDetails(formData.paymentPlanOption);

  return (
    <section id="register-section" className="py-20 bg-slate-950 relative overflow-hidden">
      
      {/* Background Accent */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[400px] bg-emerald-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>التسجيل في كورس المراجعة الخارجية</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-4">
            استمارة حجز مقعدك وتأكيد الاشتراك
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            السداد على أقساط 50% - 50% متاح مع الحجز المبكر وأيضاً بعد الحجز المبكر. املأ بياناتك للتسجيل، ثم قم بالتواصل عبر الواتس اب لإرسال لينك السداد المناسب لك.
          </p>
        </div>

        {/* Main Content Box: Form OR Success Confirmation Screen */}
        <div className="max-w-3xl mx-auto">
          
          {!submittedLead ? (
            <form 
              onSubmit={handleSubmit}
              className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-xl"
            >
              
              {/* Step 1: Trainee Identification Data */}
              <div className="space-y-5 mb-8">
                <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
                  <span className="w-6 h-6 rounded-full bg-emerald-500 text-slate-950 font-bold text-xs flex items-center justify-center">1</span>
                  <h3 className="text-sm font-bold text-white">بيانات المتدرب لإصدار الشهادة وقائمة الحضور</h3>
                </div>

                {/* Arabic Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-200 mb-1.5">
                    الاسم ثلاثي باللغة العربية <span className="text-rose-400">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="مثال: أحمد محمد عبد الرحمن"
                      value={formData.fullNameArabic}
                      onChange={(e) => {
                        setFormData({ ...formData, fullNameArabic: e.target.value });
                        if (errors.fullNameArabic) setErrors({ ...errors, fullNameArabic: '' });
                      }}
                      className={`w-full bg-slate-950 border rounded-xl pr-10 pl-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-all ${
                        errors.fullNameArabic ? 'border-rose-500 focus:border-rose-400' : 'border-slate-800 focus:border-emerald-500'
                      }`}
                    />
                  </div>
                  {errors.fullNameArabic && <p className="text-[11px] text-rose-400 mt-1">{errors.fullNameArabic}</p>}
                </div>

                {/* English Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-200 mb-1.5">
                    الاسم ثلاثي باللغة الإنجليزية (Full Name in English) <span className="text-rose-400">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      dir="ltr"
                      placeholder="e.g. Ahmed Mohamed Abdelrahman"
                      value={formData.fullNameEnglish}
                      onChange={(e) => {
                        setFormData({ ...formData, fullNameEnglish: e.target.value });
                        if (errors.fullNameEnglish) setErrors({ ...errors, fullNameEnglish: '' });
                      }}
                      className={`w-full bg-slate-950 border rounded-xl pr-10 pl-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 text-left focus:outline-none transition-all ${
                        errors.fullNameEnglish ? 'border-rose-500 focus:border-rose-400' : 'border-slate-800 focus:border-emerald-500'
                      }`}
                    />
                  </div>
                  {errors.fullNameEnglish && <p className="text-[11px] text-rose-400 mt-1">{errors.fullNameEnglish}</p>}
                </div>

                {/* National ID / Passport */}
                <div>
                  <label className="block text-xs font-bold text-slate-200 mb-1.5">
                    الرقم القومي (أو رقم الهوية / جواز السفر لغير المصريين) <span className="text-rose-400">*</span>
                  </label>
                  <div className="relative">
                    <IdCard className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      dir="ltr"
                      placeholder="مثال: 29801010101010 أو رقم الجواز"
                      value={formData.nationalId}
                      onChange={(e) => {
                        setFormData({ ...formData, nationalId: e.target.value });
                        if (errors.nationalId) setErrors({ ...errors, nationalId: '' });
                      }}
                      className={`w-full bg-slate-950 border rounded-xl pr-10 pl-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 text-right focus:outline-none transition-all font-mono ${
                        errors.nationalId ? 'border-rose-500 focus:border-rose-400' : 'border-slate-800 focus:border-emerald-500'
                      }`}
                    />
                  </div>
                  {errors.nationalId && <p className="text-[11px] text-rose-400 mt-1">{errors.nationalId}</p>}
                </div>

                {/* Phone & Country Code */}
                <div>
                  <label className="block text-xs font-bold text-slate-200 mb-1.5">
                    رقم الهاتف / الواتساب للتواصل وتأكيد الحجز <span className="text-rose-400">*</span>
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={formData.countryCode}
                      onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                      className="bg-slate-950 border border-slate-800 text-white rounded-xl px-3 py-3 text-xs font-mono focus:outline-none focus:border-emerald-500"
                    >
                      <option value="+20">🇪🇬 مصر (+20)</option>
                      <option value="+966">🇸🇦 السعودية (+966)</option>
                      <option value="+971">🇦🇪 الإمارات (+971)</option>
                      <option value="+965">🇰🇼 الكويت (+965)</option>
                      <option value="+974">🇶🇦 قطر (+974)</option>
                      <option value="+968">🇴🇲 عمان (+968)</option>
                      <option value="+962">🇯🇴 الأردن (+962)</option>
                      <option value="+218">🇱🇾 ليبيا (+218)</option>
                      <option value="+1">🌐 أخرى (+1)</option>
                    </select>

                    <div className="relative flex-1">
                      <Phone className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        dir="ltr"
                        placeholder="011XXXXXXXX or 010XXXXXXXX"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: '' });
                        }}
                        className={`w-full bg-slate-950 border rounded-xl pr-10 pl-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 text-right focus:outline-none transition-all font-mono ${
                          errors.phone ? 'border-rose-500 focus:border-rose-400' : 'border-slate-800 focus:border-emerald-500'
                        }`}
                      />
                    </div>
                  </div>
                  {errors.phone && <p className="text-[11px] text-rose-400 mt-1">{errors.phone}</p>}
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs font-bold text-slate-200 mb-1.5">
                    البريد الإلكتروني (الإيميل) <span className="text-rose-400">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: '' });
                      }}
                      className={`w-full bg-slate-950 border rounded-xl pr-10 pl-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition-all ${
                        errors.email ? 'border-rose-500 focus:border-rose-400' : 'border-slate-800 focus:border-emerald-500'
                      }`}
                    />
                  </div>
                  {errors.email && <p className="text-[11px] text-rose-400 mt-1">{errors.email}</p>}
                </div>

                {/* Job Role & Experience Level */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-200 mb-1.5">
                      الوظيفة الحالية
                    </label>
                    <select
                      value={formData.currentRole}
                      onChange={(e) => setFormData({ ...formData, currentRole: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-3 py-3 text-xs focus:outline-none focus:border-emerald-500"
                    >
                      <option value="محاسب مالي">محاسب مالي (Financial Accountant)</option>
                      <option value="مراجع حسابات مبتدئ">مراجع حسابات مبتدئ (Junior Auditor)</option>
                      <option value="مراجع حسابات أول">مراجع حسابات أول (Senior Auditor)</option>
                      <option value="رئيس حسابات">رئيس حسابات (Chief Accountant)</option>
                      <option value="مدير مالي / مدير مراجعة">مدير مالي / مدير مراجعة</option>
                      <option value="صاحب مكتب محاسبة قانوني">صاحب مكتب محاسبة قانوني</option>
                      <option value="خريج جديد / طالب تجارة">خريج جديد / طالب تجارة</option>
                      <option value="أخرى">أخرى</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-200 mb-1.5">
                      عدد سنوات الخبرة
                    </label>
                    <select
                      value={formData.experienceYears}
                      onChange={(e) => setFormData({ ...formData, experienceYears: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-3 py-3 text-xs focus:outline-none focus:border-emerald-500"
                    >
                      <option value="أقل من سنة">أقل من سنة (حديث تخرج)</option>
                      <option value="1 - 3 سنوات">1 - 3 سنوات</option>
                      <option value="3 - 5 سنوات">3 - 5 سنوات</option>
                      <option value="5 - 10 سنوات">5 - 10 سنوات</option>
                      <option value="أكثر من 10 سنوات">أكثر من 10 سنوات</option>
                    </select>
                  </div>
                </div>

              </div>

              {/* Step 2: Payment Plan Option (Installment 50%-50% highlighted) */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
                  <span className="w-6 h-6 rounded-full bg-emerald-500 text-slate-950 font-bold text-xs flex items-center justify-center">2</span>
                  <div className="flex-1 flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white">اختر خطة السداد</h3>
                    <span className="text-[11px] text-teal-300 font-semibold bg-teal-950/80 border border-teal-500/30 px-2 py-0.5 rounded-full">
                      التقسيط 50% - 50% متاح الآن
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  
                  {/* Option 1: Early Bird Full */}
                  <div
                    onClick={() => setFormData({ ...formData, paymentPlanOption: 'early_bird_full' })}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                      formData.paymentPlanOption === 'early_bird_full'
                        ? 'bg-emerald-950/50 border-emerald-500 shadow-md shadow-emerald-500/10 ring-1 ring-emerald-500'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-white">الحجز المبكر (سداد كامل)</span>
                        {formData.paymentPlanOption === 'early_bird_full' && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        )}
                      </div>
                      <div className="flex items-baseline gap-2 mb-1.5">
                        <span className="text-lg font-black text-emerald-400 font-mono">6,000 ج.م</span>
                        <span className="text-xs text-slate-500 line-through">7,000 ج.م</span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed">
                        وفر 1,000 ج.م عند السداد بالكامل قبل 12 سبتمبر 2026.
                      </p>
                    </div>
                    <div className="mt-3 pt-2 border-t border-slate-800/80 text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      <span>خصم 1,000 ج.م + تأكيد فوري</span>
                    </div>
                  </div>

                  {/* Option 2: Early Bird Installment 50% + 50% */}
                  <div
                    onClick={() => setFormData({ ...formData, paymentPlanOption: 'early_bird_installment' })}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                      formData.paymentPlanOption === 'early_bird_installment' || formData.paymentPlanOption === 'installment_plan'
                        ? 'bg-emerald-950/50 border-emerald-500 shadow-md shadow-emerald-500/10 ring-1 ring-emerald-500'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-white">الحجز المبكر (تقسيط 50% - 50%)</span>
                        {(formData.paymentPlanOption === 'early_bird_installment' || formData.paymentPlanOption === 'installment_plan') && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        )}
                      </div>
                      <div className="flex items-baseline gap-2 mb-1.5">
                        <span className="text-lg font-black text-teal-300 font-mono">3,000 ج.م</span>
                        <span className="text-xs text-slate-400">دفعة أولى عند الحجز</span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed">
                        سدد 50% (3,000 ج.م) الآن والـ 50% المتبقية (3,000 ج.م) قبل 10 أكتوبر 2026.
                      </p>
                    </div>
                    <div className="mt-3 pt-2 border-t border-slate-800/80 text-[10px] text-teal-400 font-semibold flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>متاح مع الحجز المبكر (إجمالي 6,000 ج.م)</span>
                    </div>
                  </div>

                  {/* Option 3: Regular Full */}
                  <div
                    onClick={() => setFormData({ ...formData, paymentPlanOption: 'regular_full' })}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                      formData.paymentPlanOption === 'regular_full'
                        ? 'bg-emerald-950/50 border-emerald-500 shadow-md shadow-emerald-500/10 ring-1 ring-emerald-500'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-white">بعد الحجز المبكر (سداد كامل)</span>
                        {formData.paymentPlanOption === 'regular_full' && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        )}
                      </div>
                      <div className="flex items-baseline gap-2 mb-1.5">
                        <span className="text-lg font-black text-slate-200 font-mono">7,000 ج.م</span>
                        <span className="text-xs text-slate-500">سداد كامل</span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed">
                        السعر الأساسي للكورس بعد انتهاء فترة الخصم المبكر (12 سبتمبر 2026).
                      </p>
                    </div>
                    <div className="mt-3 pt-2 border-t border-slate-800/80 text-[10px] text-slate-400 flex items-center gap-1">
                      <span>السعر الأساسي المعتمد</span>
                    </div>
                  </div>

                  {/* Option 4: Regular Installment 50% + 50% */}
                  <div
                    onClick={() => setFormData({ ...formData, paymentPlanOption: 'regular_installment' })}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                      formData.paymentPlanOption === 'regular_installment'
                        ? 'bg-emerald-950/50 border-emerald-500 shadow-md shadow-emerald-500/10 ring-1 ring-emerald-500'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-white">بعد الحجز المبكر (تقسيط 50% - 50%)</span>
                        {formData.paymentPlanOption === 'regular_installment' && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        )}
                      </div>
                      <div className="flex items-baseline gap-2 mb-1.5">
                        <span className="text-lg font-black text-teal-300 font-mono">3,500 ج.م</span>
                        <span className="text-xs text-slate-400">دفعة أولى عند الحجز</span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed">
                        سدد 50% (3,500 ج.م) عند الحجز والـ 50% المتبقية (3,500 ج.م) قبل 10 أكتوبر 2026.
                      </p>
                    </div>
                    <div className="mt-3 pt-2 border-t border-slate-800/80 text-[10px] text-teal-400 font-semibold flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>متاح بعد الحجز المبكر (إجمالي 7,000 ج.م)</span>
                    </div>
                  </div>

                </div>
              </div>

              {/* Step 3: Contact via WhatsApp for Payment Link (Replaces Payment Method selection) */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
                  <span className="w-6 h-6 rounded-full bg-emerald-500 text-slate-950 font-bold text-xs flex items-center justify-center">3</span>
                  <h3 className="text-sm font-bold text-white">طريقة السداد وتأكيد الحجز</h3>
                </div>

                <div className="bg-gradient-to-br from-emerald-950/60 via-slate-900 to-teal-950/40 border border-emerald-500/40 rounded-2xl p-5 sm:p-6 shadow-inner">
                  <div className="flex items-start gap-3.5 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                      <MessageCircle className="w-5 h-5 fill-emerald-500/20" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-emerald-300 mb-1">
                        قم بالتواصل عبر الواتس اب لإرسال لينك السداد
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        بعد تسجيل بياناتك، يرجى التواصل معنا مباشرة على رقم الواتساب المعتمد <span className="font-bold text-white font-mono bg-slate-950/80 px-2 py-0.5 rounded border border-slate-800">01150469106</span> وسيقوم فريق التسجيل بإرسال لينك السداد المناسب لك فوراً (إنستاباي InstaPay، فودافون كاش ومحافظ إلكترونية، تحويل بنكي، فيزا/ماستركارد).
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-emerald-500/20">
                    <div className="text-xs text-slate-300">
                      <span className="text-slate-400">رقم الواتساب: </span>
                      <span className="font-bold text-emerald-300 font-mono text-sm" dir="ltr">+20 115 046 9106</span>
                    </div>

                    <a
                      href="https://wa.me/201150469106"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs transition-all shadow-md cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 fill-slate-950" />
                      <span>فتح محادثة واتساب الآن</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Optional Notes */}
              <div className="mb-8">
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  أي استفسار أو ملاحظات إضافية ترغب في توضيحها؟ (اختياري)
                </label>
                <textarea
                  rows={2}
                  placeholder="مثال: الاستفسار عن تفاصيل المحاضرات، مواعيد التسجيلات، أو آلية التقسيط..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-all"
                />
              </div>

              {/* Submit CTA */}
              <div className="space-y-3">
                <button
                  id="submit-registration-form-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-base rounded-2xl shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                      <span>جاري تسجيل البيانات...</span>
                    </span>
                  ) : (
                    <>
                      <span>تسجيل طلب الحجز في الكورس</span>
                      <ArrowLeft className="w-5 h-5" />
                    </>
                  )}
                </button>

                <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] text-slate-400 pt-1">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    بياناتك مشفرة ومحمية
                  </span>
                  <span>•</span>
                  <span>بداية الكورس: 5 أكتوبر 2026</span>
                  <span>•</span>
                  <span>انتهاء الخصم المبكر: 12 سبتمبر 2026</span>
                </div>
              </div>

            </form>
          ) : (
            
            /* Success Booking State */
            <div className="bg-slate-900 border-2 border-emerald-500/60 rounded-3xl p-6 sm:p-10 shadow-2xl text-center">
              
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block mb-1">
                تم تسجيل طلب الحجز بنجاح 🎉
              </span>
              
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
                أهلاً بك أ/ {submittedLead.fullNameArabic || submittedLead.fullName} في كورس المراجعة الخارجية!
              </h3>
              
              <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto mb-6 leading-relaxed">
                تم حفظ بياناتك بنجاح برقم تسجيل مرجعي: <span className="font-mono bg-slate-950 px-2 py-0.5 rounded border border-slate-800 text-white font-bold">{submittedLead.id}</span>
                <br />
                <span className="text-emerald-300 font-semibold block mt-1">
                  الخطة المختارة: {getPlanDetails(submittedLead.paymentPlanOption).title} ({getPlanDetails(submittedLead.paymentPlanOption).price.toLocaleString()} ج.م)
                </span>
              </p>

              {/* Action Required Box: Direct WhatsApp Payment Link Request */}
              <div className="bg-emerald-950/60 border border-emerald-500/40 rounded-2xl p-5 mb-6 text-right max-w-xl mx-auto shadow-inner">
                <div className="flex items-center gap-2 mb-2 text-emerald-300 font-bold text-sm">
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>خطوة أخيرة: قم بالتواصل عبر الواتس اب لإرسال لينك السداد</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed mb-4">
                  برجاء الضغط على الزر التالي لمراسلتنا عبر الواتساب وإرسال كود الحجز واستلام لينك السداد المناسب لك فوراً:
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-950/90 p-3.5 rounded-xl border border-slate-800">
                  <div>
                    <span className="text-slate-400 block text-[11px]">رقم الواتساب المعتمد للتواصل ولينك السداد:</span>
                    <span className="font-mono font-bold text-white text-base select-all">01150469106</span>
                  </div>
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button
                      onClick={() => copyToClipboard('01150469106')}
                      className="flex-1 sm:flex-none px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs flex items-center justify-center gap-1 cursor-pointer"
                    >
                      {copiedNumber ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedNumber ? 'تم النسخ' : 'نسخ الرقم'}</span>
                    </button>
                    
                    <a
                      id="success-whatsapp-chat-btn"
                      href={`https://wa.me/201150469106?text=${encodeURIComponent(`السلام عليكم، قمت بالتسجيل في كورس المراجعة الخارجية.\nكود التسجيل: ${submittedLead.id}\nالاسم: ${submittedLead.fullNameArabic || submittedLead.fullName}\nخطة السداد: ${getPlanDetails(submittedLead.paymentPlanOption).title}\nبرجاء إرسال لينك السداد لتأكيد الحجز.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-none px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-slate-950" />
                      <span>فتح محادثة واتساب</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
                <a
                  href={`https://wa.me/201150469106?text=${encodeURIComponent(`السلام عليكم، سجلت في كورس المراجعة الخارجية برقم ${submittedLead.id} باسم ${submittedLead.fullNameArabic || submittedLead.fullName}.\nأود الحصول على لينك السداد.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-500/20 text-sm transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-slate-950" />
                  <span>تواصل واتساب لإرسال لينك السداد</span>
                </a>

                <button
                  onClick={resetForm}
                  className="w-full sm:w-auto px-5 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  تسجيل شخص آخر
                </button>
              </div>

            </div>

          )}

        </div>

      </div>
    </section>
  );
};
