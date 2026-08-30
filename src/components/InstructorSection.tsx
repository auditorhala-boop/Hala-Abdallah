import React from 'react';
import { 
  GraduationCap, 
  Award, 
  Building, 
  CheckCircle2, 
  Sparkles, 
  BookOpen, 
  ShieldCheck,
  Star,
  Users
} from 'lucide-react';
import { COURSE_INFO } from '../data/courseData';

export const InstructorSection: React.FC = () => {
  const { instructor } = COURSE_INFO;

  return (
    <section id="instructor-section" className="py-20 bg-slate-900/60 border-t border-b border-slate-800/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-5xl mx-auto bg-slate-950/90 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          
          {/* Subtle background badge */}
          <div className="absolute top-0 left-0 translate-x-4 -translate-y-4 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            
            {/* Instructor Visual & Badges */}
            <div className="flex flex-col items-center text-center shrink-0">
              <div className="relative mb-4">
                <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl bg-gradient-to-tr from-emerald-500 via-teal-500 to-indigo-600 p-1 shadow-xl shadow-emerald-500/20">
                  <div className="w-full h-full rounded-[22px] bg-slate-900 flex flex-col items-center justify-center p-4 text-center overflow-hidden relative">
                    <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-2">
                      <GraduationCap className="w-10 h-10" />
                    </div>
                    <span className="text-xs font-bold text-white font-sans">{instructor.name}</span>
                    <span className="text-[10px] text-emerald-400">محاسب قانوني</span>
                  </div>
                </div>

                <div className="absolute -bottom-2 bg-slate-900 border border-emerald-500/40 text-emerald-300 text-[11px] font-bold px-3 py-0.5 rounded-full shadow-md flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>مراجع حسابات معتمد</span>
                </div>
              </div>

              <div className="flex items-center gap-1 text-amber-400 text-xs mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
                <span className="text-slate-300 mr-1.5 font-bold">4.98 / 5.0</span>
              </div>
            </div>

            {/* Instructor Details & Experience */}
            <div className="space-y-4 text-right flex-1">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold mb-2">
                  <span>مدرب ومحاضر الدبلومة</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {instructor.name}
                </h3>
                <p className="text-sm font-semibold text-emerald-400 mt-1">
                  {instructor.title}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {instructor.bio}
              </p>

              {/* Credentials Highlights */}
              <div className="pt-2">
                <span className="text-xs font-bold text-slate-200 block mb-2.5">المؤهلات والاعتمادات المهنية:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {instructor.credentials.map((cred, idx) => (
                    <div key={idx} className="flex items-start gap-2 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{cred}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats Bar */}
              <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center gap-6 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="font-bold text-white">{instructor.experienceYears}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span className="font-bold text-white">7 دفعات سابقة ناجحة</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-teal-400" />
                  <span className="font-bold text-white">{instructor.auditedCompaniesCount}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span className="font-bold text-white">+2,500 مراجع ومتدرب مؤهل</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
