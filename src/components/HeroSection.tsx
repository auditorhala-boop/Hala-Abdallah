import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Sparkles, 
  FileSpreadsheet, 
  ShieldCheck, 
  Award, 
  ArrowLeft, 
  History,
  MessageCircle,
  Calendar,
  Layers,
  CheckCircle2
} from 'lucide-react';
import { COURSE_INFO } from '../data/courseData';
import { getDirectWhatsAppEnrollUrl } from '../utils/whatsapp';

interface HeroSectionProps {
  onRegisterClick: () => void;
  onExploreSyllabus: () => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}

function calculateTimeLeft(targetDateStr: string): TimeRemaining {
  const target = new Date(targetDateStr).getTime();
  const now = new Date().getTime();
  const difference = target - now;

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    isExpired: false
  };
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onRegisterClick,
  onExploreSyllabus
}) => {
  // Course start date: Oct 5, 2026 19:00:00 GMT+0300
  // Early bird deadline: Sep 12, 2026 23:59:59 GMT+0300
  const [courseStartTimer, setCourseStartTimer] = useState<TimeRemaining>(() => 
    calculateTimeLeft('2026-10-05T19:00:00+03:00')
  );
  
  const [earlyBirdTimer, setEarlyBirdTimer] = useState<TimeRemaining>(() => 
    calculateTimeLeft('2026-09-12T23:59:59+03:00')
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCourseStartTimer(calculateTimeLeft('2026-10-05T19:00:00+03:00'));
      setEarlyBirdTimer(calculateTimeLeft('2026-09-12T23:59:59+03:00'));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero-section" className="relative pt-28 pb-20 overflow-hidden">
      
      {/* Ambient background glow & grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[380px] bg-gradient-to-tr from-emerald-600/20 via-teal-500/10 to-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Badges & Batch Announcement */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
          <div className="inline-flex items-center gap-2 bg-emerald-950/80 border border-emerald-500/30 px-4 py-1.5 rounded-full text-xs font-semibold text-emerald-300 shadow-sm backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-spin" />
            <span>بداية الكورس: {COURSE_INFO.startDate}</span>
          </div>

          <div className="inline-flex items-center gap-2 bg-teal-950/80 border border-teal-500/40 px-4 py-1.5 rounded-full text-xs font-bold text-teal-300">
            <History className="w-3.5 h-3.5 text-teal-400" />
            <span>تخريج {COURSE_INFO.previousBatchesCount}</span>
          </div>
          
          <div className="inline-flex items-center gap-2 bg-slate-900/90 border border-slate-700/70 px-4 py-1.5 rounded-full text-xs font-medium text-slate-300">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span>معايير المراجعة الدولية (ISAs) + منهج ACCA AA</span>
          </div>
        </div>

        {/* Main Headline */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.25] mb-5">
            {COURSE_INFO.title}
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-emerald-300/90 font-medium leading-relaxed max-w-3xl mx-auto mb-4">
            {COURSE_INFO.subtitle}
          </p>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal max-w-3xl mx-auto">
            {COURSE_INFO.targetGoal}
          </p>
        </div>

        {/* Dual Countdown Timers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto mb-10">
          
          {/* 1. Countdown to Course Start */}
          <div className="bg-slate-900/85 border border-emerald-500/30 p-4 sm:p-5 rounded-2xl shadow-xl backdrop-blur-md relative overflow-hidden">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-300">
                <Calendar className="w-4 h-4 text-emerald-400" />
                <span>العد التنازلي لانطلاق الكورس:</span>
              </div>
              <span className="text-[11px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2.5 py-0.5 rounded-md font-bold">
                5 أكتوبر 2026
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-2">
                <span className="block text-xl sm:text-2xl font-black text-white font-mono">{courseStartTimer.days}</span>
                <span className="text-[10px] sm:text-xs text-slate-400">يوم</span>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-2">
                <span className="block text-xl sm:text-2xl font-black text-white font-mono">{courseStartTimer.hours}</span>
                <span className="text-[10px] sm:text-xs text-slate-400">ساعة</span>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-2">
                <span className="block text-xl sm:text-2xl font-black text-white font-mono">{courseStartTimer.minutes}</span>
                <span className="text-[10px] sm:text-xs text-slate-400">دقيقة</span>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-2">
                <span className="block text-xl sm:text-2xl font-black text-emerald-400 font-mono">{courseStartTimer.seconds}</span>
                <span className="text-[10px] sm:text-xs text-slate-400">ثانية</span>
              </div>
            </div>
            <div className="mt-2 text-[11px] text-center text-slate-400">
              بث مباشر تفاعلي عبر Microsoft Teams (الإثنين والخميس 7:00 م)
            </div>
          </div>

          {/* 2. Countdown to Early Bird Deadline */}
          <div className="bg-slate-900/85 border border-amber-500/30 p-4 sm:p-5 rounded-2xl shadow-xl backdrop-blur-md relative overflow-hidden">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-300">
                <Clock className="w-4 h-4 animate-pulse text-amber-400" />
                <span>انتهاء عرض الحجز المبكر (خصم 1,000 ج.م):</span>
              </div>
              <span className="text-[11px] bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2.5 py-0.5 rounded-md font-bold">
                12 سبتمبر 2026
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-2">
                <span className="block text-xl sm:text-2xl font-black text-amber-200 font-mono">{earlyBirdTimer.days}</span>
                <span className="text-[10px] sm:text-xs text-slate-400">يوم</span>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-2">
                <span className="block text-xl sm:text-2xl font-black text-amber-200 font-mono">{earlyBirdTimer.hours}</span>
                <span className="text-[10px] sm:text-xs text-slate-400">ساعة</span>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-2">
                <span className="block text-xl sm:text-2xl font-black text-amber-200 font-mono">{earlyBirdTimer.minutes}</span>
                <span className="text-[10px] sm:text-xs text-slate-400">دقيقة</span>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-2">
                <span className="block text-xl sm:text-2xl font-black text-amber-400 font-mono">{earlyBirdTimer.seconds}</span>
                <span className="text-[10px] sm:text-xs text-slate-400">ثانية</span>
              </div>
            </div>
            <div className="mt-2 text-[11px] text-center text-amber-300/80">
              سعر الحجز المبكر: 6,000 ج.م بدلاً من 7,000 ج.م (أو قسطين 3,000 + 3,000)
            </div>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto mb-12">
          <button
            id="hero-book-now-btn"
            onClick={onRegisterClick}
            className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-base px-7 py-4 rounded-xl shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all hover:scale-[1.02] cursor-pointer"
          >
            <span>سجل الآن وأكد حجز مقعدك</span>
            <ArrowLeft className="w-5 h-5" />
          </button>

          <a
            id="hero-whatsapp-direct-btn"
            href={getDirectWhatsAppEnrollUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 bg-emerald-950 hover:bg-emerald-900/80 text-emerald-300 border border-emerald-500/50 hover:border-emerald-400 font-bold text-base px-6 py-4 rounded-xl transition-all cursor-pointer shadow-md"
          >
            <MessageCircle className="w-5 h-5 text-emerald-400 fill-emerald-500/20" />
            <span>تواصل واتساب (01150469106)</span>
          </a>
        </div>

        {/* Key Features Cards Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto mb-12">
          
          <div className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl flex items-start gap-3.5 hover:border-emerald-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white mb-1">54 ساعة تدريبية</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                18 محاضرة تفاعلية (3 ساعات لكل محاضرة) مرتين أسبوعياً على Microsoft Teams.
              </p>
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl flex items-start gap-3.5 hover:border-teal-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white mb-1">أوراق عمل ودورات مستندية</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                نماذج فحص، مصادقات، ملف مراجعة كامل، وتدريب عملي على شركة فعلية.
              </p>
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl flex items-start gap-3.5 hover:border-cyan-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white mb-1">منهج ACCA AA (أقسام A-E)</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                تغطية شاملة للمعايير الدولية والمصرية وأخلاقيات المهنة وإعداد التقارير.
              </p>
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl flex items-start gap-3.5 hover:border-indigo-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white mb-1">امتحان تقييم وشهادة</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                شهادة إتمام معتمدة بعد اجتياز الامتحان الشامل والتطبيقات العملية.
              </p>
            </div>
          </div>

        </div>

        {/* Proof Stats Footer */}
        <div className="border-t border-slate-800/80 pt-8 max-w-5xl mx-auto flex flex-wrap items-center justify-around gap-6 text-center">
          <div>
            <span className="block text-2xl sm:text-3xl font-black text-white font-mono">7 دفعات</span>
            <span className="text-xs text-slate-400">سابقة تم تخريجها بنجاح واحترافية</span>
          </div>
          <div className="w-px h-8 bg-slate-800 hidden sm:block" />
          <div>
            <span className="block text-2xl sm:text-3xl font-black text-emerald-400 font-mono">+18 سنة</span>
            <span className="text-xs text-slate-400">خبرة المدربة أ / هاله عبد الله</span>
          </div>
          <div className="w-px h-8 bg-slate-800 hidden sm:block" />
          <div>
            <span className="block text-2xl sm:text-3xl font-black text-teal-300 font-mono">1 سنة كاملة</span>
            <span className="text-xs text-slate-400">إتاحة التسجيلات والماتريال على تليجرام</span>
          </div>
          <div className="w-px h-8 bg-slate-800 hidden sm:block" />
          <div>
            <span className="block text-2xl sm:text-3xl font-black text-amber-400 font-mono">54 ساعة</span>
            <span className="text-xs text-slate-400">تدريب عملي وتطبيقي مكثف</span>
          </div>
        </div>

      </div>
    </section>
  );
};

