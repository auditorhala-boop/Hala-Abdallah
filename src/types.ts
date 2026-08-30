export type PackageId = 'early_bird' | 'installment' | 'regular' | 'corporate';

export type LeadStatus = 
  | 'new'              // جديد لم يتم التواصل
  | 'contacted'        // تم التواصل وبانتظار الرد / إرسال لينك السداد
  | 'confirmed'        // تم تأكيد الحجز ودفع الرسوم بالكامل
  | 'installment'      // مسدد القسط الأول (50%)
  | 'pending_payment'  // جاري إتمام التحويل
  | 'postponed'        // مؤجل
  | 'cancelled';       // غير مهتم / ملغي

export type PaymentMethod = 
  | 'instapay'
  | 'vodafone_cash'
  | 'bank_transfer'
  | 'card'
  | 'stc_pay'
  | 'tamara_tabby'
  | 'other';

export type PaymentPlanOption = 
  | 'early_bird_full'           // 6,000 ج.م سداد كامل بالخصم المبكر
  | 'early_bird_installment'    // تقسيط مع الحجز المبكر: 3,000 ج.م الآن + 3,000 ج.م قبل 10 أكتوبر
  | 'installment_plan'          // للتوافق: تقسيط 50% + 50%
  | 'regular_full'              // 7,000 ج.م سداد كامل بعد انتهاء الخصم المبكر
  | 'regular_installment';      // تقسيط بعد الخصم المبكر: 3,500 ج.م الآن + 3,500 ج.م قبل 10 أكتوبر

export interface CallLog {
  id: string;
  date: string;
  summary: string;
  author: string;
  nextFollowUp?: string;
}

export interface Lead {
  id: string;
  fullNameArabic: string;          // الاسم ثلاثي باللغة العربية (مطلوب)
  fullNameEnglish: string;         // الاسم ثلاثي باللغة الإنجليزية (مطلوب)
  fullName?: string;               // للتوافق
  email: string;                   // الايميل (مطلوب)
  phone: string;                   // رقم الهاتف / الواتساب (مطلوب)
  currentRole: string;             // الوظيفة الحالية (مطلوب)
  experienceYears: string;         // عدد سنوات الخبرة (مطلوب)
  nationalId: string;              // الرقم القومي (الهوية لغير المصريين) (مطلوب)
  paymentPlanOption: PaymentPlanOption;
  countryCode: string;
  preferredPackage?: PackageId;
  preferredPayment: PaymentMethod;
  status: LeadStatus;
  paidAmount: number;
  totalAmount: number;
  currency: 'EGP' | 'SAR' | 'USD';
  notes: string;
  callLogs: CallLog[];
  createdAt: string;
  source: string;
  tags?: string[];
  lastContactedAt?: string;
}

export interface ModuleItem {
  number: number;
  sectionCode: string;             // e.g. "ACCA AA — Section A"
  title: string;
  duration: string;
  description: string;
  topics: string[];
  workpapers: string[];
  standards: string[];
  caseStudy: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  price: number;
  originalPrice: number;
  currency: string;
  installmentOption?: string;
  deadlineText?: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  ctaText: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'about' | 'payment' | 'syllabus' | 'certificate';
}

