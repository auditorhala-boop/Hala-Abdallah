import React from 'react';
import { GraduationCap, Briefcase, Calculator, Building2, CheckCircle2, ArrowLeft } from 'lucide-react';

interface TargetAudienceProps {
  onRegisterClick: () => void;
}

export const TargetAudienceSection: React.FC<TargetAudienceProps> = ({ onRegisterClick }) => {
  const audiences = [
    {
      icon: GraduationCap,
      color: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/30 text-emerald-400',
      title: 'حديثو التخرج وطلاب المحاسبة',
      challenge: 'معاناة قلة الخبرة العملية والرفض المتكرر في مقابلات مكاتب المراجعة الكبرى لعدم معرفة أوراق العمل.',
      solution: 'اكتساب خبرة مراجعة عملية تعادل عامين من العمل في مكاتب المحاسبة، وتدريب حقيقي على برامج الفحص وأوراق العمل لتجاوز أي Technical Interview بثقة.',
      keyTakeaways: ['فهم مصطلحات وإجراءات المراجعة بالإنجليزية والعربية', 'التدريب على شيتات العمل الواقعية', 'تأهيل كامل للـ Big 4 والشركات الكبرى']
    },
    {
      icon: Briefcase,
      color: 'from-cyan-500/20 to-blue-500/10 border-cyan-500/30 text-cyan-400',
      title: 'مراجعو الحسابات المبتدئون (Junior Auditors)',
      challenge: 'القيام بمهام روتينية في المكتب دون فهم الصورة الكلية لخطة المراجعة والأهمية النسبية وإجراءات التقرير النهائي.',
      solution: 'الارتقاء لمستوى مراجع أول (Senior Auditor) عبر فهم استراتيجية المراجعة الشاملة وصياغة الملاحظات وتقييم المخاطر.',
      keyTakeaways: ['إتقان تقييم المخاطر واختبارات الرقابة (TOC)', 'إجراء الفحص التحليلي المتقدم', 'إعداد مسودة تقرير المراجع وفق ISAs']
    },
    {
      icon: Calculator,
      color: 'from-amber-500/20 to-orange-500/10 border-amber-500/30 text-amber-400',
      title: 'المحاسبون الماليون ورؤساء الحسابات',
      challenge: 'صعوبة التعامل مع مراجع الحسابات الخارجي وعدم معرفة ما يبحث عنه بالضبط وكيفية تجهيز ملف الإقفال السنوي.',
      solution: 'فهم عقلية ومنهجية المراجع الخارجي وتحضير المستندات والمصادقات مسبقاً وتفادي التحفظات على القوائم المالية لشركتك.',
      keyTakeaways: ['إعداد ملف مراجعة داخلي متكامل للشركة', 'فهم متطلبات معايير المحاسبة والمراجعة', 'تقليل الجهد والوقت وقت إقفال السنة المالية']
    },
    {
      icon: Building2,
      color: 'from-indigo-500/20 to-purple-500/10 border-indigo-500/30 text-indigo-400',
      title: 'أصحاب المكاتب والمتقدمون للزمالات المهنية',
      challenge: 'الحاجة إلى توحيد وتطوير نماذج وأوراق العمل في المكتب والتأهيل لاختبارات سجل المحاسبين والزمالات (ESAA, SOCPA).',
      solution: 'الحصول على منظومة متكاملة من أوراق العمل والنماذج المحدثة وفق أحدث المعايير الدولية المعمول بها في سوق العمل.',
      keyTakeaways: ['نماذج وورد وإكسل جاهزة ومحدثة 2026', 'أدوات تقييم نظام الجودة في مكاتب المراجعة', 'شرح تطبيقي لمعايير المراجعة الدولية بالكامل']
    }
  ];

  return (
    <section id="target-audience" className="py-20 bg-slate-900/40 relative border-t border-b border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold mb-4">
            <span>الفئات المستهدفة</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-4">
            هل هذه الدبلومة التدريبية مناسبة لك؟
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            تم تصميم محتوى دبلومة المراجعة الخارجية ليخدم مسارات مهنية محددة ويحقق نقلة نوعية وفارقة في مستواك الفني والمهني.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {audiences.map((aud, index) => {
            const Icon = aud.icon;
            return (
              <div 
                key={index}
                className="bg-slate-950/70 border border-slate-800/80 hover:border-slate-700 rounded-2xl p-6 sm:p-7 shadow-lg flex flex-col justify-between transition-all hover:translate-y-[-2px]"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-5">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${aud.color} border flex items-center justify-center`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {aud.title}
                    </h3>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800/60">
                      <span className="text-xs font-bold text-rose-300 block mb-1">التحدي الذي تواجهه:</span>
                      <p className="text-xs text-slate-300 leading-relaxed">{aud.challenge}</p>
                    </div>

                    <div className="bg-emerald-950/30 p-3 rounded-xl border border-emerald-500/20">
                      <span className="text-xs font-bold text-emerald-300 block mb-1">القيمة المكتسبة من الدبلومة:</span>
                      <p className="text-xs text-slate-300 leading-relaxed">{aud.solution}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800/60">
                  <span className="text-xs font-bold text-slate-400 block mb-2">أهم المخرجات:</span>
                  <ul className="space-y-1.5">
                    {aud.keyTakeaways.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Strip */}
        <div className="bg-gradient-to-r from-emerald-950/60 via-slate-900 to-teal-950/60 border border-emerald-500/30 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-right">
          <div>
            <h3 className="text-lg font-bold text-white mb-1">مستعد لبدء انطلاقتك المهنية كمراجع حسابات محترف؟</h3>
            <p className="text-xs text-slate-300">انضم لأكثر من 1,500 مراجع تم تدريبهم وتأهيلهم لسوق العمل بنجاح.</p>
          </div>
          <button
            onClick={onRegisterClick}
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-6 py-3 rounded-xl text-sm transition-all shadow-md shrink-0 cursor-pointer"
          >
            <span>سجل الآن بالخصم المبكر</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
