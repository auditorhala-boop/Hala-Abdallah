import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import { FAQS, COURSE_INFO } from '../data/courseData';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq-section" className="py-20 bg-slate-900/60 border-t border-slate-800/60 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>الأسئلة الشائعة والإجابات</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            كل ما يهمك معرفته قبل الالتحاق بالدبلومة
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            إجابات واضحة على أكثر التساؤلات تكراراً حول المواعيد والتسجيلات وشهادة الحضور.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  isOpen
                    ? 'bg-slate-950/90 border-emerald-500/50 shadow-md shadow-emerald-500/5'
                    : 'bg-slate-950/40 border-slate-800/80 hover:border-slate-700'
                }`}
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full py-4 px-5 text-right flex items-center justify-between gap-4 font-bold text-xs sm:text-sm text-white focus:outline-none cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <span className={`w-2 h-2 rounded-full ${isOpen ? 'bg-emerald-400' : 'bg-slate-600'}`} />
                    <span>{item.question}</span>
                  </span>
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                    isOpen ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-900 text-slate-400'
                  }`}>
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-900 font-sans">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* WhatsApp direct inquiries */}
        <div className="mt-10 p-5 rounded-2xl bg-gradient-to-r from-emerald-950/50 via-slate-900 to-slate-950 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-right">
          <div>
            <h4 className="text-sm font-bold text-white mb-0.5">لديك استفسار خاص لم تجده هنا؟</h4>
            <p className="text-xs text-slate-300">
              تواصل مباشرة مع المشرفة هالة عبر واتساب للرد على أسئلتك قبل التسجيل.
            </p>
          </div>
          <a
            href={`https://wa.me/${COURSE_INFO.whatsappNumber}?text=${encodeURIComponent('السلام عليكم أستاذة هالة، عندي استفسار بخصوص دبلومة المراجعة الخارجية.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-2 shrink-0 shadow-md shadow-emerald-500/20"
          >
            <MessageCircle className="w-4 h-4" />
            <span>محادثة واتساب مباشرة</span>
          </a>
        </div>

      </div>
    </section>
  );
};
