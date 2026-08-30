import React, { useState, useMemo } from 'react';
import { 
  Users, 
  UserCheck, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  DollarSign, 
  Search, 
  Filter, 
  Phone, 
  Mail, 
  MessageCircle, 
  Download, 
  Plus, 
  Trash2, 
  Edit3, 
  ArrowRight, 
  RefreshCw, 
  Calendar,
  CreditCard,
  Building,
  Sparkles,
  ExternalLink,
  ChevronDown,
  X,
  FileSpreadsheet,
  AlertCircle,
  IdCard,
  Layers,
  GraduationCap
} from 'lucide-react';
import { Lead, LeadStatus, PackageId, PaymentMethod, PaymentPlanOption } from '../types';
import { 
  getStoredLeads, 
  updateLead, 
  deleteLead, 
  addLead, 
  getLeadStats, 
  exportLeadsToCSV,
  resetToSampleData
} from '../utils/storage';
import { openWhatsAppChat } from '../utils/whatsapp';
import { PRICING_PLANS } from '../data/courseData';

interface DashboardProps {
  onBackToLanding: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onBackToLanding }) => {
  const [leads, setLeads] = useState<Lead[]>(() => getStoredLeads());
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [planFilter, setPlanFilter] = useState<string>('all');
  
  // Modals state
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newNoteText, setNewNoteText] = useState('');

  // New Lead Form State
  const [newLeadData, setNewLeadData] = useState({
    fullNameArabic: '',
    fullNameEnglish: '',
    nationalId: '',
    phone: '',
    email: '',
    countryCode: '+20',
    currentRole: 'محاسب مالي',
    experienceYears: '1 - 3 سنوات',
    paymentPlanOption: 'early_bird_full' as PaymentPlanOption,
    preferredPayment: 'instapay' as PaymentMethod,
    status: 'new' as LeadStatus,
    paidAmount: 0,
    totalAmount: 6000,
    currency: 'EGP' as 'EGP' | 'SAR' | 'USD',
    notes: ''
  });

  const refreshLeads = () => {
    setLeads(getStoredLeads());
  };

  const stats = useMemo(() => getLeadStats(), [leads]);

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = 
        !q ||
        (lead.fullName && lead.fullName.toLowerCase().includes(q)) ||
        (lead.fullNameArabic && lead.fullNameArabic.toLowerCase().includes(q)) ||
        (lead.fullNameEnglish && lead.fullNameEnglish.toLowerCase().includes(q)) ||
        (lead.nationalId && lead.nationalId.toLowerCase().includes(q)) ||
        (lead.phone && lead.phone.includes(q)) ||
        (lead.email && lead.email.toLowerCase().includes(q)) ||
        (lead.id && lead.id.toLowerCase().includes(q));

      const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
      const matchesPlan = planFilter === 'all' || lead.paymentPlanOption === planFilter;

      return matchesSearch && matchesStatus && matchesPlan;
    });
  }, [leads, searchQuery, statusFilter, planFilter]);

  const handleStatusChange = (leadId: string, newStatus: LeadStatus) => {
    updateLead(leadId, { status: newStatus });
    refreshLeads();
    if (selectedLead && selectedLead.id === leadId) {
      setSelectedLead({ ...selectedLead, status: newStatus });
    }
  };

  const handlePaidAmountChange = (leadId: string, amount: number) => {
    updateLead(leadId, { paidAmount: amount });
    refreshLeads();
    if (selectedLead && selectedLead.id === leadId) {
      setSelectedLead({ ...selectedLead, paidAmount: amount });
    }
  };

  const handleDeleteLead = (id: string, name: string) => {
    if (window.confirm(`هل أنت متأكد من حذف بيانات المسجل "${name}"؟`)) {
      deleteLead(id);
      refreshLeads();
      if (selectedLead?.id === id) {
        setSelectedLead(null);
      }
    }
  };

  const handleAddNote = () => {
    if (!selectedLead || !newNoteText.trim()) return;
    const currentNotes = selectedLead.notes || '';
    const timestamp = new Date().toLocaleDateString('ar-EG', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    const updatedNotes = currentNotes ? `${currentNotes}\n[${timestamp}]: ${newNoteText.trim()}` : `[${timestamp}]: ${newNoteText.trim()}`;
    
    updateLead(selectedLead.id, { notes: updatedNotes });
    refreshLeads();
    setSelectedLead({ ...selectedLead, notes: updatedNotes });
    setNewNoteText('');
  };

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeadData.fullNameArabic.trim() || !newLeadData.phone.trim()) {
      alert('يرجى ملء الاسم باللغة العربية ورقم الهاتف على الأقل');
      return;
    }

    const isInstallment = newLeadData.paymentPlanOption === 'installment_plan';
    const totalAmount = 6000;

    addLead({
      fullName: newLeadData.fullNameArabic.trim(),
      fullNameArabic: newLeadData.fullNameArabic.trim(),
      fullNameEnglish: newLeadData.fullNameEnglish.trim(),
      nationalId: newLeadData.nationalId.trim(),
      phone: newLeadData.phone.trim(),
      email: newLeadData.email.trim(),
      countryCode: newLeadData.countryCode,
      currentRole: newLeadData.currentRole,
      experienceYears: newLeadData.experienceYears,
      preferredPackage: 'early_bird',
      paymentPlanOption: newLeadData.paymentPlanOption,
      preferredPayment: newLeadData.preferredPayment,
      status: newLeadData.status,
      paidAmount: newLeadData.paidAmount,
      totalAmount,
      currency: 'EGP',
      notes: newLeadData.notes || 'إضافة يدوية من الداشبورد',
      source: 'إضافة يدوية من الداشبورد'
    });

    refreshLeads();
    setIsAddModalOpen(false);
    setNewLeadData({
      fullNameArabic: '',
      fullNameEnglish: '',
      nationalId: '',
      phone: '',
      email: '',
      countryCode: '+20',
      currentRole: 'محاسب مالي',
      experienceYears: '1 - 3 سنوات',
      paymentPlanOption: 'early_bird_full',
      preferredPayment: 'instapay',
      status: 'new',
      paidAmount: 0,
      totalAmount: 6000,
      currency: 'EGP',
      notes: ''
    });
  };

  const handleResetSampleData = () => {
    if (window.confirm('هل تريد استعادة البيانات التجريبية النموذجية لكورس المراجعة الخارجية؟')) {
      resetToSampleData();
      refreshLeads();
    }
  };

  const getStatusBadge = (status: LeadStatus) => {
    switch (status) {
      case 'new':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">جديد (بانتظار التواصل)</span>;
      case 'contacted':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">تم التواصل</span>;
      case 'pending_payment':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20">بانتظار إتمام التحويل</span>;
      case 'confirmed':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">حجز مؤكد بالكامل</span>;
      case 'postponed':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-700 text-slate-300 border border-slate-600">مؤجل للدفعة القادمة</span>;
      case 'cancelled':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">ملغي / غير مهتم</span>;
      default:
        return null;
    }
  };

  const getPlanBadge = (planOption?: PaymentPlanOption) => {
    if (planOption === 'installment_plan') {
      return (
        <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-teal-500/20 text-teal-300 border border-teal-500/40 inline-flex items-center gap-1">
          <span>تقسيط (50% + 50%)</span>
        </span>
      );
    }
    return (
      <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 inline-flex items-center gap-1">
        <span>سداد كامل (خصم مبكر)</span>
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      
      {/* Top Navbar for Dashboard */}
      <header className="bg-slate-900/90 border-b border-slate-800 sticky top-0 z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToLanding}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold transition-all"
            >
              <ArrowRight className="w-4 h-4" />
              <span>العودة لصفحة الكورس</span>
            </button>
            <div className="h-5 w-px bg-slate-800 hidden sm:block" />
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-white text-sm sm:text-base">لوحة متابعة حجوزات كورس المراجعة الخارجية</span>
              <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded font-bold">
                CRM
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={exportLeadsToCSV}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition-all cursor-pointer"
              title="تصدير لملف إكسيل"
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
              <span className="hidden sm:inline">تصدير Excel / CSV</span>
            </button>

            <button
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black rounded-xl shadow-md shadow-emerald-500/20 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>إضافة مسجل يدوياً</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* KPI Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          
          {/* Stat 1: Total */}
          <div className="bg-slate-900/80 border border-slate-800 p-4 sm:p-5 rounded-2xl">
            <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
              <span>إجمالي المسجلين</span>
              <Users className="w-4 h-4 text-slate-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white font-mono">
              {stats.total}
            </div>
            <span className="text-[11px] text-slate-500 mt-1 block">كورس المراجعة الخارجية</span>
          </div>

          {/* Stat 2: New Leads */}
          <div className="bg-slate-900/80 border border-amber-500/30 p-4 sm:p-5 rounded-2xl">
            <div className="flex items-center justify-between text-amber-400 text-xs mb-2">
              <span>بانتظار التواصل الأول</span>
              <Clock className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-amber-300 font-mono">
              {stats.new}
            </div>
            <span className="text-[11px] text-amber-400/70 mt-1 block">يتطلب فتح محادثة واتساب</span>
          </div>

          {/* Stat 3: Contacted / In Followup */}
          <div className="bg-slate-900/80 border border-blue-500/30 p-4 sm:p-5 rounded-2xl">
            <div className="flex items-center justify-between text-blue-400 text-xs mb-2">
              <span>جاري المتابعة</span>
              <MessageCircle className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-blue-300 font-mono">
              {stats.contacted}
            </div>
            <span className="text-[11px] text-blue-400/70 mt-1 block">تم التواصل وبانتظار الإيداع</span>
          </div>

          {/* Stat 4: Confirmed Bookings */}
          <div className="bg-slate-900/80 border border-emerald-500/30 p-4 sm:p-5 rounded-2xl">
            <div className="flex items-center justify-between text-emerald-400 text-xs mb-2">
              <span>حجوزات مؤكدة</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono">
              {stats.confirmed}
            </div>
            <span className="text-[11px] text-emerald-400/70 mt-1 block">تم سداد الرسوم وتأكيد المقعد</span>
          </div>

          {/* Stat 5: Collected Revenue */}
          <div className="bg-slate-900/80 border border-slate-800 p-4 sm:p-5 rounded-2xl col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between text-emerald-400 text-xs mb-2">
              <span>المبالغ المحصلة</span>
              <DollarSign className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-xl sm:text-2xl font-black text-white font-mono">
              {stats.collectedRevenue.toLocaleString()} <span className="text-xs font-normal text-slate-400">EGP</span>
            </div>
            <span className="text-[11px] text-slate-400 mt-1 block">
              من إجمالي متوقع: {stats.totalRevenue.toLocaleString()} EGP
            </span>
          </div>

        </div>

        {/* Filter and Search Bar */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Search Box */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="بحث بالاسم عربي/إنجليزي، الرقم القومي، الهاتف، الإيميل..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pr-9 pl-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
            {/* Status Filter */}
            <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-xs">
              <span className="text-slate-400">الحالة:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent text-white focus:outline-none font-bold cursor-pointer"
              >
                <option value="all" className="bg-slate-900">جميع الحالات ({stats.total})</option>
                <option value="new" className="bg-slate-900">جديد ({stats.new})</option>
                <option value="contacted" className="bg-slate-900">تم التواصل ({stats.contacted})</option>
                <option value="pending_payment" className="bg-slate-900">بانتظار التحويل ({stats.pending_payment})</option>
                <option value="confirmed" className="bg-slate-900">حجز مؤكد ({stats.confirmed})</option>
                <option value="postponed" className="bg-slate-900">مؤجل ({stats.postponed})</option>
                <option value="cancelled" className="bg-slate-900">ملغي ({stats.cancelled})</option>
              </select>
            </div>

            {/* Plan Filter */}
            <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-xs">
              <span className="text-slate-400">خطة السداد:</span>
              <select
                value={planFilter}
                onChange={(e) => setPlanFilter(e.target.value)}
                className="bg-transparent text-white focus:outline-none font-bold cursor-pointer"
              >
                <option value="all" className="bg-slate-900">جميع الخطط</option>
                <option value="early_bird_full" className="bg-slate-900">سداد كامل (خصم مبكر)</option>
                <option value="installment_plan" className="bg-slate-900">نظام تقسيط (50% + 50%)</option>
              </select>
            </div>

            <button
              onClick={refreshLeads}
              className="p-2 bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 rounded-xl"
              title="تحديث البيانات"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Leads Table */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse text-xs">
              <thead>
                <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 font-bold">
                  <th className="py-3.5 px-4">كود / الاسم (عربي & إنجليزي)</th>
                  <th className="py-3.5 px-4">الرقم القومي / الهوية</th>
                  <th className="py-3.5 px-4">رقم الهاتف & واتساب</th>
                  <th className="py-3.5 px-4">الوظيفة والخبرة</th>
                  <th className="py-3.5 px-4">خطة السداد</th>
                  <th className="py-3.5 px-4">حالة الحجز</th>
                  <th className="py-3.5 px-4">المدفوع / الإجمالي</th>
                  <th className="py-3.5 px-4 text-center">إجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {filteredLeads.length > 0 ? (
                  filteredLeads.map((lead) => (
                    <tr 
                      key={lead.id} 
                      className="hover:bg-slate-850/50 transition-colors cursor-pointer group"
                      onClick={() => setSelectedLead(lead)}
                    >
                      {/* Name & ID */}
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-white group-hover:text-emerald-400 transition-colors">
                          {lead.fullNameArabic || lead.fullName}
                        </div>
                        {lead.fullNameEnglish && (
                          <div className="text-[11px] text-slate-400 font-sans" dir="ltr">
                            {lead.fullNameEnglish}
                          </div>
                        )}
                        <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                          #{lead.id}
                        </div>
                      </td>

                      {/* National ID */}
                      <td className="py-3.5 px-4 font-mono text-slate-300">
                        {lead.nationalId || <span className="text-slate-600">غير مسجل</span>}
                      </td>

                      {/* Phone & Direct WA */}
                      <td className="py-3.5 px-4" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openWhatsAppChat(lead, lead.status === 'new' ? 'welcome' : 'payment_reminder')}
                            className="p-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-slate-950 transition-all"
                            title="فتح واتساب فوري"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-mono text-slate-300" dir="ltr">
                            {lead.countryCode} {lead.phone}
                          </span>
                        </div>
                      </td>

                      {/* Role */}
                      <td className="py-3.5 px-4">
                        <div className="text-slate-200">{lead.currentRole || 'محاسب'}</div>
                        <div className="text-[11px] text-slate-500">{lead.experienceYears || 'غير محدد'}</div>
                      </td>

                      {/* Payment Plan */}
                      <td className="py-3.5 px-4">
                        {getPlanBadge(lead.paymentPlanOption)}
                        <span className="block text-[10px] text-slate-400 mt-0.5">
                          {lead.preferredPayment === 'instapay' ? 'إنستاباي' : lead.preferredPayment === 'vodafone_cash' ? 'فودافون كاش' : lead.preferredPayment}
                        </span>
                      </td>

                      {/* Status Dropdown */}
                      <td className="py-3.5 px-4" onClick={(e) => e.stopPropagation()}>
                        <select
                          value={lead.status}
                          onChange={(e) => handleStatusChange(lead.id, e.target.value as LeadStatus)}
                          className="bg-slate-950 border border-slate-800 text-xs text-white rounded-lg px-2 py-1 focus:outline-none focus:border-emerald-500 cursor-pointer"
                        >
                          <option value="new">جديد</option>
                          <option value="contacted">تم التواصل</option>
                          <option value="pending_payment">بانتظار التحويل</option>
                          <option value="confirmed">حجز مؤكد</option>
                          <option value="postponed">مؤجل</option>
                          <option value="cancelled">ملغي</option>
                        </select>
                      </td>

                      {/* Payment */}
                      <td className="py-3.5 px-4 font-mono">
                        <span className={`font-bold ${lead.paidAmount >= lead.totalAmount ? 'text-emerald-400' : lead.paidAmount > 0 ? 'text-amber-400' : 'text-slate-400'}`}>
                          {lead.paidAmount.toLocaleString()}
                        </span>
                        <span className="text-slate-500"> / {lead.totalAmount.toLocaleString()} {lead.currency}</span>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-center" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            onClick={() => setSelectedLead(lead)}
                            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg"
                            title="عرض التفاصيل والملاحظات"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteLead(lead.id, lead.fullNameArabic || lead.fullName)}
                            className="p-1.5 bg-slate-800 hover:bg-rose-950 text-slate-400 hover:text-rose-400 rounded-lg"
                            title="حذف المسجل"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="py-12 text-center text-slate-400">
                      <Users className="w-10 h-10 mx-auto text-slate-600 mb-3" />
                      <p className="text-sm font-bold text-slate-300">لا توجد بيانات مطابقة لخيارات البحث أو الفلتر</p>
                      <p className="text-xs text-slate-500 mt-1">جرب تغيير شروط البحث أو إضافة مسجل جديد.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>إجمالي المعروض: {filteredLeads.length} من أصل {leads.length} مسجل</span>
            <button
              onClick={handleResetSampleData}
              className="text-xs text-slate-500 hover:text-slate-300 underline cursor-pointer"
            >
              استعادة بيانات التجربة النموذجية
            </button>
          </div>
        </div>

      </main>

      {/* MODAL 1: Lead Details & Notes Modal */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 relative">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedLead(null)}
              className="absolute top-6 left-6 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-mono bg-slate-800 text-emerald-400 px-2 py-0.5 rounded">
                  #{selectedLead.id}
                </span>
                {getStatusBadge(selectedLead.status)}
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                {selectedLead.fullNameArabic || selectedLead.fullName}
              </h3>
              {selectedLead.fullNameEnglish && (
                <p className="text-sm font-semibold text-slate-300 mt-0.5" dir="ltr">
                  {selectedLead.fullNameEnglish}
                </p>
              )}
              <p className="text-xs text-slate-400 mt-0.5">
                تاريخ التسجيل: {selectedLead.createdAt} • المصدر: {selectedLead.source || 'صفحة الهبوط'}
              </p>
            </div>

            {/* Quick Actions Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-6">
              <button
                onClick={() => openWhatsAppChat(selectedLead, 'welcome')}
                className="py-2.5 px-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>رسالة ترحيب وحجز</span>
              </button>

              <button
                onClick={() => openWhatsAppChat(selectedLead, 'payment_reminder')}
                className="py-2.5 px-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Clock className="w-4 h-4 text-amber-400" />
                <span>متابعة تأكيد الإيداع</span>
              </button>

              <button
                onClick={() => openWhatsAppChat(selectedLead, 'confirmation')}
                className="py-2.5 px-3 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>إشعار تأكيد الحجز</span>
              </button>
            </div>

            {/* Information Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs mb-6">
              <div>
                <span className="text-slate-500 block mb-0.5">الرقم القومي / جواز السفر:</span>
                <span className="text-white font-mono font-bold select-all">
                  {selectedLead.nationalId || 'غير مسجل'}
                </span>
              </div>

              <div>
                <span className="text-slate-500 block mb-0.5">رقم الهاتف / الواتساب:</span>
                <span className="text-white font-mono font-bold select-all" dir="ltr">
                  {selectedLead.countryCode} {selectedLead.phone}
                </span>
              </div>

              <div>
                <span className="text-slate-500 block mb-0.5">البريد الإلكتروني:</span>
                <span className="text-white font-mono select-all">
                  {selectedLead.email || 'غير مسجل'}
                </span>
              </div>

              <div>
                <span className="text-slate-500 block mb-0.5">المسمى والخبرة:</span>
                <span className="text-white">
                  {selectedLead.currentRole} ({selectedLead.experienceYears})
                </span>
              </div>

              <div>
                <span className="text-slate-500 block mb-0.5">خطة السداد:</span>
                <span className="text-emerald-400 font-bold">
                  {selectedLead.paymentPlanOption === 'installment_plan' ? 'نظام التقسيط (50% + 50%)' : 'سداد كامل بالخصم المبكر'}
                </span>
              </div>

              <div>
                <span className="text-slate-500 block mb-0.5">طريقة الدفع المفضلة:</span>
                <span className="text-white">
                  {selectedLead.preferredPayment === 'instapay' ? 'إنستاباي' : selectedLead.preferredPayment === 'vodafone_cash' ? 'فودافون كاش' : selectedLead.preferredPayment}
                </span>
              </div>

              <div className="sm:col-span-2">
                <span className="text-slate-500 block mb-0.5">المبلغ المسدد:</span>
                <div className="flex items-center gap-2 mt-1">
                  <input
                    type="number"
                    value={selectedLead.paidAmount}
                    onChange={(e) => handlePaidAmountChange(selectedLead.id, Number(e.target.value))}
                    className="w-28 bg-slate-900 border border-slate-700 text-white rounded px-2.5 py-1 font-mono text-xs font-bold"
                  />
                  <span className="text-slate-400">من إجمالي {selectedLead.totalAmount} {selectedLead.currency}</span>
                  {selectedLead.paidAmount >= selectedLead.totalAmount && (
                    <span className="text-emerald-400 font-bold text-[11px] mr-2">✓ تم سداد المبلغ بالكامل</span>
                  )}
                </div>
              </div>
            </div>

            {/* Notes & Logs */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-white block">سجل المحادثات والملاحظات:</span>
              
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 max-h-36 overflow-y-auto text-xs text-slate-300 whitespace-pre-wrap font-sans">
                {selectedLead.notes || 'لا توجد ملاحظات مسجلة حتى الآن.'}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="أضف ملاحظة جديدة (مثال: تم الاتصال ووعد بالتحويل غداً مساءً)..."
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleAddNote(); }}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
                <button
                  onClick={handleAddNote}
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs"
                >
                  إضافة
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* MODAL 2: Add Lead Manually */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-lg shadow-2xl p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-6 left-6 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold text-white mb-4">إضافة متدرب / مسجل جديد يدوياً</h3>

            <form onSubmit={handleCreateLead} className="space-y-4 text-right text-xs">
              
              <div>
                <label className="block font-bold text-slate-300 mb-1">الاسم ثلاثي باللغة العربية *</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: يوسف محمود علي"
                  value={newLeadData.fullNameArabic}
                  onChange={(e) => setNewLeadData({ ...newLeadData, fullNameArabic: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">الاسم ثلاثي باللغة الإنجليزية</label>
                <input
                  type="text"
                  dir="ltr"
                  placeholder="e.g. Youssef Mahmoud Ali"
                  value={newLeadData.fullNameEnglish}
                  onChange={(e) => setNewLeadData({ ...newLeadData, fullNameEnglish: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white text-left focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">الرقم القومي / الهوية</label>
                <input
                  type="text"
                  dir="ltr"
                  placeholder="29801010101010"
                  value={newLeadData.nationalId}
                  onChange={(e) => setNewLeadData({ ...newLeadData, nationalId: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white font-mono focus:outline-none focus:border-emerald-500 text-right"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">كود الدولة</label>
                  <select
                    value={newLeadData.countryCode}
                    onChange={(e) => setNewLeadData({ ...newLeadData, countryCode: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2 py-2.5 text-white focus:outline-none"
                  >
                    <option value="+20">🇪🇬 مصر (+20)</option>
                    <option value="+966">🇸🇦 السعودية (+966)</option>
                    <option value="+971">🇦🇪 الإمارات (+971)</option>
                    <option value="+965">🇰🇼 الكويت (+965)</option>
                    <option value="+1">🌐 أخرى</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block font-bold text-slate-300 mb-1">رقم الهاتف / واتساب *</label>
                  <input
                    type="tel"
                    required
                    dir="ltr"
                    placeholder="011XXXXXXXX"
                    value={newLeadData.phone}
                    onChange={(e) => setNewLeadData({ ...newLeadData, phone: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white font-mono focus:outline-none focus:border-emerald-500 text-right"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">البريد الإلكتروني</label>
                <input
                  type="email"
                  placeholder="user@example.com"
                  value={newLeadData.email}
                  onChange={(e) => setNewLeadData({ ...newLeadData, email: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">خطة السداد</label>
                  <select
                    value={newLeadData.paymentPlanOption}
                    onChange={(e) => setNewLeadData({ ...newLeadData, paymentPlanOption: e.target.value as PaymentPlanOption })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white focus:outline-none"
                  >
                    <option value="early_bird_full">سداد كامل (6,000 ج.م)</option>
                    <option value="installment_plan">تقسيط (3000 + 3000 ج.م)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">حالة الحجز الأولية</label>
                  <select
                    value={newLeadData.status}
                    onChange={(e) => setNewLeadData({ ...newLeadData, status: e.target.value as LeadStatus })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white focus:outline-none"
                  >
                    <option value="new">جديد</option>
                    <option value="contacted">تم التواصل</option>
                    <option value="pending_payment">بانتظار التحويل</option>
                    <option value="confirmed">حجز مؤكد</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">ملاحظات إضافية</label>
                <input
                  type="text"
                  placeholder="ملاحظات المتابعة..."
                  value={newLeadData.notes}
                  onChange={(e) => setNewLeadData({ ...newLeadData, notes: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-sm transition-all"
              >
                حفظ وإضافة للمسجلين
              </button>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
