import React, { useState } from 'react';
import { 
  BookOpen, 
  ChevronDown, 
  ChevronUp, 
  Clock, 
  FileSpreadsheet, 
  CheckCircle2, 
  Layers, 
  Search, 
  FolderOpen,
  ArrowLeft,
  Calendar
} from 'lucide-react';
import { COURSE_MODULES } from '../data/courseData';

interface SyllabusSectionProps {
  onRegisterClick: () => void;
}

export const SyllabusSection: React.FC<SyllabusSectionProps> = ({ onRegisterClick }) => {
  const [expandedModule, setExpandedModule] = useState<number | null>(1);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredModules = COURSE_MODULES.filter(m => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      m.title.toLowerCase().includes(q) ||
      m.description.toLowerCase().includes(q) ||
      m.topics.some(t => t.toLowerCase().includes(q)) ||
      m.standards.some(s => s.toLowerCase().includes(q)) ||
      m.workpapers.some(w => w.toLowerCase().includes(q))
    );
  });

  const toggleModule = (num: number) => {
    setExpandedModule(expandedModule === num ? null : num);
  };

  const expandAll = () => {
    setExpandedModule(-1); // special flag or just show all
  };

  const collapseAll = () => {
    setExpandedModule(null);
  };

  return (
    <section id="syllabus-section" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            <span>المنهج التدريبي التفصيلي</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-4">
            المنهج التفصيلي يغطي ٥ محاور تدريبية
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            يغطي الكورس منهج المراجعة الخارجية عبر ٥ أجزاء رئيسية، كل جزء مطابق لقسم من أقسام منهج ACCA AA الخمسة (من Section A إلى Section E) مع الربط المباشر بين معايير المراجعة المصرية ونظيرتها الدولية (ISA).
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="max-w-3xl mx-auto mb-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="ابحث في المحاور والمعايير وأوراق العمل..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500/60 rounded-xl pr-10 pl-4 py-2.5 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none transition-all"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={() => setExpandedModule(expandedModule === 999 ? null : 999)}
              className="text-xs font-medium px-3 py-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 rounded-lg transition-colors"
            >
              {expandedModule === 999 ? 'طي جميع المحاور' : 'فتح جميع المحاور'}
            </button>
          </div>
        </div>

        {/* Modules List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {filteredModules.length === 0 ? (
            <div className="text-center py-12 bg-slate-900/40 rounded-2xl border border-slate-800">
              <p className="text-slate-400 text-sm">لم يتم العثور على محاور تطابق بحثك "{searchQuery}"</p>
            </div>
          ) : (
            filteredModules.map((mod) => {
              const isOpen = expandedModule === 999 || expandedModule === mod.number;
              return (
                <div
                  key={mod.number}
                  id={`module-${mod.number}`}
                  className={`bg-slate-950/80 border rounded-2xl transition-all duration-200 overflow-hidden ${
                    isOpen 
                      ? 'border-emerald-500/40 shadow-lg shadow-emerald-500/5' 
                      : 'border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  {/* Module Header Toggle Button */}
                  <button
                    onClick={() => toggleModule(mod.number)}
                    className="w-full p-5 sm:p-6 text-right flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center font-bold text-sm sm:text-base shrink-0 transition-colors ${
                        isOpen 
                          ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20' 
                          : 'bg-slate-900 text-slate-300 border border-slate-800'
                      }`}>
                        <span>0{mod.number}</span>
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {mod.duration}
                          </span>
                          {mod.standards.map((std, i) => (
                            <span key={i} className="text-[10px] font-mono text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                              {std}
                            </span>
                          ))}
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                          {mod.title}
                        </h3>
                      </div>
                    </div>

                    <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-slate-400 shrink-0">
                      {isOpen ? <ChevronUp className="w-5 h-5 text-emerald-400" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </button>

                  {/* Expanded Content Body */}
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-slate-800/80 bg-slate-900/40 space-y-5 animate-fadeIn">
                      
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {mod.description}
                      </p>

                      {/* Topics List */}
                      <div>
                        <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5" />
                          الموضوعات الرئيسية المشروحة في هذا المحور:
                        </h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {mod.topics.map((t, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs text-slate-200 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/60">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                              <span className="leading-relaxed">{t}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Workpapers & Case Study Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                        
                        {/* Workpapers */}
                        <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400 shrink-0">
                            <FileSpreadsheet className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-xs font-bold text-slate-200 block mb-1">أوراق العمل المسلمة (Excel):</span>
                            <div className="flex flex-wrap gap-1.5">
                              {mod.workpapers.map((wp, wIdx) => (
                                <span key={wIdx} className="text-[11px] bg-slate-900 text-teal-300 border border-teal-500/20 px-2 py-0.5 rounded">
                                  📄 {wp}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Practical Case Study */}
                        <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0">
                            <FolderOpen className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-xs font-bold text-slate-200 block mb-1">الحالة العملية والتطبيق الواقعي:</span>
                            <p className="text-xs text-cyan-200 leading-relaxed">
                              {mod.caseStudy}
                            </p>
                          </div>
                        </div>

                      </div>

                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <button
            id="syllabus-register-cta-btn"
            onClick={onRegisterClick}
            className="inline-flex items-center gap-2.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold px-9 py-4 rounded-2xl text-base shadow-xl shadow-emerald-500/25 transition-all hover:scale-105 cursor-pointer"
          >
            <span>احجز مكانك الآن</span>
            <ArrowLeft className="w-5 h-5" />
          </button>
          <p className="text-xs text-slate-400 mt-2.5">
            احجز مقعدك بالخصم المبكر (6,000 ج.م) أو بنظام التقسيط الميسر 50% - 50%
          </p>
        </div>

      </div>
    </section>
  );
};
