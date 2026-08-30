import React, { useState, useEffect } from 'react';
import { PackageId, Lead } from './types';
import { getStoredLeads, getLeadStats } from './utils/storage';

// Landing Page Sections
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TargetAudienceSection } from './components/TargetAudienceSection';
import { SyllabusSection } from './components/SyllabusSection';
import { InstructorSection } from './components/InstructorSection';
import { PricingSection } from './components/PricingSection';
import { RegistrationSection } from './components/RegistrationSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';

// Admin / Sales Dashboard
import { Dashboard } from './components/Dashboard';

// Floating Icons
import { MessageCircle, LayoutDashboard, ArrowUp } from 'lucide-react';
import { COURSE_INFO } from './data/courseData';

export function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'dashboard'>('landing');
  const [selectedPlanId, setSelectedPlanId] = useState<PackageId>('vip');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [stats, setStats] = useState(() => getLeadStats());

  // Refresh lead counter
  const refreshStats = () => {
    setStats(getLeadStats());
  };

  useEffect(() => {
    refreshStats();
  }, [currentView]);

  // Back to Top trigger
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (currentView !== 'landing') {
      setCurrentView('landing');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectPlan = (planId: PackageId) => {
    setSelectedPlanId(planId);
    scrollToSection('register-section');
  };

  const handleLeadAdded = (_newLead: Lead) => {
    refreshStats();
  };

  const openFloatingWhatsApp = () => {
    const text = encodeURIComponent('السلام عليكم أستاذة هالة، أود الاستفسار عن كورس المراجعة الخارجية الشاملة وحجز مقعدي.');
    window.open(`https://wa.me/${COURSE_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {currentView === 'dashboard' ? (
        /* CRM Leads Dashboard */
        <Dashboard onBackToLanding={() => setCurrentView('landing')} />
      ) : (
        /* Main Landing Page */
        <div className="relative">
          
          {/* Top Navbar */}
          <Navbar
            currentView={currentView}
            onNavigate={setCurrentView}
            leadsCount={stats.total}
            newLeadsCount={stats.new}
          />

          {/* Landing Sections */}
          <main>
            <HeroSection 
              onRegisterClick={() => scrollToSection('register-section')} 
              onExploreSyllabus={() => scrollToSection('syllabus-section')}
            />
            <TargetAudienceSection 
              onRegisterClick={() => scrollToSection('register-section')}
            />
            <SyllabusSection 
              onRegisterClick={() => scrollToSection('register-section')}
            />
            <InstructorSection />
            <PricingSection onSelectPlan={handleSelectPlan} />
            <RegistrationSection
              selectedPlanId={selectedPlanId}
              onPlanChange={setSelectedPlanId}
              onLeadAdded={handleLeadAdded}
            />
            <FaqSection />
          </main>

          {/* Footer */}
          <Footer
            onOpenDashboard={() => setCurrentView('dashboard')}
            onScrollToSection={scrollToSection}
          />

          {/* Floating Action Buttons */}
          <div className="fixed bottom-6 left-6 z-40 flex flex-col items-center gap-3">
            
            {/* Quick Switch to Dashboard Float */}
            <button
              onClick={() => setCurrentView('dashboard')}
              className="relative p-3.5 bg-slate-900/90 hover:bg-slate-800 text-emerald-400 border border-emerald-500/40 rounded-full shadow-2xl backdrop-blur-md transition-all hover:scale-105 group cursor-pointer"
              title="لوحة تحكم المسجلين والحجوزات (CRM)"
            >
              <LayoutDashboard className="w-5 h-5" />
              {stats.new > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 text-slate-950 font-black rounded-full text-[10px] flex items-center justify-center animate-pulse">
                  {stats.new}
                </span>
              )}
            </button>

            {/* Direct WhatsApp Float */}
            <button
              onClick={openFloatingWhatsApp}
              className="p-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-full shadow-2xl shadow-emerald-500/40 transition-all hover:scale-110 cursor-pointer flex items-center justify-center"
              title="تواصل مباشر عبر واتساب"
            >
              <MessageCircle className="w-6 h-6" />
            </button>

            {/* Back to Top Float */}
            {showBackToTop && (
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-full shadow-lg transition-all cursor-pointer"
                title="الرجوع لأعلى الصفحة"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>
      )}

    </div>
  );
}

export default App;
