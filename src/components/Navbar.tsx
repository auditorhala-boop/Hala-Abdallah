import React, { useState, useEffect } from 'react';
import { 
  FileSpreadsheet, 
  Sparkles, 
  Users, 
  BookOpen, 
  CreditCard, 
  HelpCircle, 
  LayoutDashboard, 
  PhoneCall, 
  Menu, 
  X, 
  ArrowLeft,
  GraduationCap
} from 'lucide-react';
import { COURSE_INFO } from '../data/courseData';

interface NavbarProps {
  currentView: 'landing' | 'dashboard';
  onNavigate: (view: 'landing' | 'dashboard') => void;
  leadsCount: number;
  newLeadsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  leadsCount,
  newLeadsCount
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (currentView !== 'landing') {
      onNavigate('landing');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header 
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 shadow-lg shadow-black/20 py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo & Name */}
          <div 
            onClick={() => onNavigate('landing')} 
            className="flex items-center gap-3 cursor-pointer group"
            id="brand-logo-btn"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center shadow-lg shadow-emerald-500/20 text-white font-bold group-hover:scale-105 transition-transform">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-white group-hover:text-emerald-400 transition-colors">
                  كورس المراجعة الخارجية
                </span>
                <span className="text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.5 rounded">
                  ISAs & ACCA AA
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                التدريب العملي والتطبيقي | أ. هاله عبد الله
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-full border border-slate-800/60">
            <button 
              onClick={() => scrollToSection('syllabus-section')}
              className="px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-full transition-all flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
              المحاور التدريبية (ACCA AA)
            </button>
            <button 
              onClick={() => scrollToSection('target-audience')}
              className="px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-full transition-all flex items-center gap-1.5"
            >
              <Users className="w-3.5 h-3.5 text-cyan-400" />
              لمن الكورس؟
            </button>
            <button 
              onClick={() => scrollToSection('pricing-section')}
              className="px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-full transition-all flex items-center gap-1.5"
            >
              <CreditCard className="w-3.5 h-3.5 text-amber-400" />
              رسوم وخطط السداد
            </button>
            <button 
              onClick={() => scrollToSection('instructor-section')}
              className="px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-full transition-all flex items-center gap-1.5"
            >
              <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
              عن المدرب
            </button>
            <button 
              onClick={() => scrollToSection('faq-section')}
              className="px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-full transition-all flex items-center gap-1.5"
            >
              <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
              الأسئلة الشائعة
            </button>
          </nav>

          {/* Action CTAs: Dashboard Toggle & Register CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Dashboard Switcher Button */}
            <button
              id="toggle-dashboard-nav-btn"
              onClick={() => onNavigate(currentView === 'dashboard' ? 'landing' : 'dashboard')}
              className={`relative flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                currentView === 'dashboard'
                  ? 'bg-slate-800 text-emerald-400 border-emerald-500/50 shadow-inner'
                  : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-700 hover:border-slate-600'
              }`}
              title="لوحة تحكم إدارة وتأكيد المسجلين"
            >
              <LayoutDashboard className="w-4 h-4 text-emerald-400" />
              <span>{currentView === 'dashboard' ? 'عرض صفحة الكورس' : 'داشبورد المسجلين'}</span>
              
              {/* Badge for new leads */}
              {newLeadsCount > 0 && (
                <span className="flex items-center justify-center bg-emerald-500 text-slate-950 font-bold text-[10px] w-5 h-5 rounded-full animate-pulse">
                  {newLeadsCount}
                </span>
              )}
            </button>

            {/* Quick Register CTA (shown on landing page) */}
            {currentView === 'landing' ? (
              <button
                id="header-register-btn"
                onClick={() => scrollToSection('register-section')}
                className="hidden sm:flex items-center gap-1.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs sm:text-sm shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all hover:scale-[1.02]"
              >
                <span>احجز مقعدك</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            ) : null}

            {/* Mobile Menu Button */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl flex flex-col gap-2">
            <button 
              onClick={() => scrollToSection('syllabus-section')}
              className="p-2.5 text-right text-sm font-medium text-slate-200 hover:bg-slate-800 rounded-lg flex items-center justify-between"
            >
              <span>المحاور التدريبية (ACCA AA)</span>
              <BookOpen className="w-4 h-4 text-emerald-400" />
            </button>
            <button 
              onClick={() => scrollToSection('target-audience')}
              className="p-2.5 text-right text-sm font-medium text-slate-200 hover:bg-slate-800 rounded-lg flex items-center justify-between"
            >
              <span>الفئات المستهدفة</span>
              <Users className="w-4 h-4 text-cyan-400" />
            </button>
            <button 
              onClick={() => scrollToSection('pricing-section')}
              className="p-2.5 text-right text-sm font-medium text-slate-200 hover:bg-slate-800 rounded-lg flex items-center justify-between"
            >
              <span>باقات التدريب والرسوم</span>
              <CreditCard className="w-4 h-4 text-amber-400" />
            </button>
            <button 
              onClick={() => scrollToSection('instructor-section')}
              className="p-2.5 text-right text-sm font-medium text-slate-200 hover:bg-slate-800 rounded-lg flex items-center justify-between"
            >
              <span>عن المدرب</span>
              <GraduationCap className="w-4 h-4 text-indigo-400" />
            </button>
            <button 
              onClick={() => scrollToSection('faq-section')}
              className="p-2.5 text-right text-sm font-medium text-slate-200 hover:bg-slate-800 rounded-lg flex items-center justify-between"
            >
              <span>الأسئلة الشائعة</span>
              <HelpCircle className="w-4 h-4 text-slate-400" />
            </button>
            
            <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
              <button
                onClick={() => scrollToSection('register-section')}
                className="w-full py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-bold rounded-xl text-center text-sm shadow-md"
              >
                احجز مقعدك الآن (خصم 40%)
              </button>
            </div>
          </div>
        )}

      </div>
    </header>
  );
};
