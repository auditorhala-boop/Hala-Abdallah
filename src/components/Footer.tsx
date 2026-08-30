import React from 'react';
import { 
  ShieldCheck, 
  MessageCircle, 
  Mail, 
  Phone, 
  Calendar, 
  CheckCircle, 
  GraduationCap, 
  Award,
  ArrowUp
} from 'lucide-react';
import { COURSE_INFO } from '../data/courseData';

interface FooterProps {
  onOpenDashboard: () => void;
  onScrollToSection: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDashboard, onScrollToSection }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 pt-16 pb-12 text-right">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Col 1: Brand & Bio */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-slate-950 font-black shadow-md shadow-emerald-500/20">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="font-extrabold text-white text-base block leading-none">
                  {COURSE_INFO.title}
                </span>
                <span className="text-[11px] text-emerald-400 font-medium">
                  المحاضر: {COURSE_INFO.instructor.name}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              كورس المراجعة الخارجية العملي والتطبيقي وفق معايير المراجعة الدولية والمصرية ومنهج ACCA AA لإعداد مراجعين محترفين لسوق العمل.
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs text-slate-300">
              <span className="flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-emerald-400" />
                شهادة معتمدة
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-teal-400" />
                {COURSE_INFO.duration}
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              روابط الصفحة السريعة
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button 
                  onClick={() => onScrollToSection('hero-section')}
                  className="hover:text-emerald-400 transition-colors"
                >
                  الرئيسية والعد التنازلي
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onScrollToSection('syllabus-section')}
                  className="hover:text-emerald-400 transition-colors"
                >
                  المنهج التفصيلي (٥ محاور ACCA AA)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onScrollToSection('target-audience')}
                  className="hover:text-emerald-400 transition-colors"
                >
                  الفئات المستهدفة
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onScrollToSection('instructor-section')}
                  className="hover:text-emerald-400 transition-colors"
                >
                  عن المحاضر والخبرات
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onScrollToSection('pricing-section')}
                  className="hover:text-emerald-400 transition-colors"
                >
                  باقات الاشتراك والتقسيط
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onScrollToSection('register-section')}
                  className="hover:text-emerald-400 transition-colors"
                >
                  استمارة التسجيل وتأكيد الحجز
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onScrollToSection('faq-section')}
                  className="hover:text-emerald-400 transition-colors"
                >
                  الأسئلة الشائعة
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Info */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              بيانات التواصل والمتابعة
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-center gap-2 text-slate-300">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a 
                  href="https://wa.me/201150469106" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors"
                  dir="ltr"
                >
                  واتساب: +20 115 046 9106
                </a>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <Calendar className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>مواعيد البث: الإثنين والخميس (7:00 م عبر Teams)</span>
              </li>
            </ul>

            <div className="mt-5 p-3 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-[11px] text-slate-400 block mb-1">المحاضر والمدرب المعتمد:</span>
              <span className="text-xs text-white font-semibold block">أ / هاله عبد الله (خبرة +18 سنة)</span>
            </div>
          </div>

          {/* Col 4: Admin Management Access */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              إدارة الكورس والمسجلين
            </h4>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              خاص بإدارة المبيعات والتسجيل لمتابعة المسجلين وتأكيد الحجوزات والتواصل عبر واتساب.
            </p>

            <button
              onClick={onOpenDashboard}
              className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-emerald-500/50 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm"
            >
              <span>فتح لوحة تحكم المسجلين (CRM)</span>
            </button>

            <button
              onClick={scrollToTop}
              className="w-full mt-3 py-2 px-3 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-850 text-slate-400 hover:text-white text-xs flex items-center justify-center gap-1.5"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>العودة للأعلى</span>
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800/80 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} دبلومة المراجعة الخارجية الشاملة. جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span>وفق معايير المراجعة الدولية (ISA)</span>
            <span>•</span>
            <span>تحديثات عام 2025 / 2026</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
