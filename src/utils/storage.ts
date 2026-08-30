import { Lead, LeadStatus } from '../types';
import { INITIAL_LEADS } from '../data/courseData';

const STORAGE_KEY = 'external_audit_course_leads_v2';

export function getStoredLeads(): Lead[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_LEADS));
      return INITIAL_LEADS;
    }
    return JSON.parse(data);
  } catch (err) {
    console.error('Failed to load leads from localStorage', err);
    return INITIAL_LEADS;
  }
}

export function saveLeads(leads: Lead[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  } catch (err) {
    console.error('Failed to save leads to localStorage', err);
  }
}

export function addLead(newLead: Omit<Lead, 'id' | 'createdAt' | 'callLogs'>): Lead {
  const leads = getStoredLeads();
  const lead: Lead = {
    ...newLead,
    id: 'AUD-' + Math.floor(1000 + Math.random() * 9000),
    createdAt: new Date().toLocaleDateString('ar-EG', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }),
    callLogs: []
  };
  const updated = [lead, ...leads];
  saveLeads(updated);
  return lead;
}

export function updateLead(id: string, updates: Partial<Lead>): Lead[] {
  const leads = getStoredLeads();
  const updated = leads.map(l => (l.id === id ? { ...l, ...updates } : l));
  saveLeads(updated);
  return updated;
}

export function deleteLead(id: string): Lead[] {
  const leads = getStoredLeads();
  const updated = leads.filter(l => l.id !== id);
  saveLeads(updated);
  return updated;
}

export function resetToSampleData(): Lead[] {
  saveLeads(INITIAL_LEADS);
  return INITIAL_LEADS;
}

export interface LeadStats {
  total: number;
  new: number;
  contacted: number;
  pending_payment: number;
  confirmed: number;
  postponed: number;
  cancelled: number;
  collectedRevenue: number;
  totalRevenue: number;
}

export function getLeadStats(): LeadStats {
  const leads = getStoredLeads();
  const stats: LeadStats = {
    total: leads.length,
    new: 0,
    contacted: 0,
    pending_payment: 0,
    confirmed: 0,
    postponed: 0,
    cancelled: 0,
    collectedRevenue: 0,
    totalRevenue: 0
  };

  leads.forEach(l => {
    if (l.status === 'new') stats.new++;
    else if (l.status === 'contacted') stats.contacted++;
    else if (l.status === 'pending_payment') stats.pending_payment++;
    else if (l.status === 'confirmed') stats.confirmed++;
    else if (l.status === 'postponed') stats.postponed++;
    else if (l.status === 'cancelled') stats.cancelled++;

    stats.collectedRevenue += l.paidAmount || 0;
    stats.totalRevenue += l.totalAmount || 0;
  });

  return stats;
}

export function exportLeadsToCSV(): void {
  const leads = getStoredLeads();
  if (leads.length === 0) {
    alert('لا يوجد مسجلين لتصديرهم.');
    return;
  }

  const headers = [
    'كود التسجيل',
    'الاسم ثلاثي (عربي)',
    'الاسم ثلاثي (إنجليزي)',
    'الرقم القومي / رقم الهوية',
    'رقم الهاتف / الواتساب',
    'البريد الإلكتروني',
    'الوظيفة الحالية',
    'عدد سنوات الخبرة',
    'خطة السداد',
    'طريقة التحويل',
    'حالة الحجز',
    'المبلغ المدفوع (ج.م)',
    'إجمالي الرسوم (ج.م)',
    'تاريخ التسجيل',
    'الملاحظات وسجل المتابعة'
  ];

  const rows = leads.map(l => [
    `"${l.id}"`,
    `"${l.fullNameArabic || l.fullName || ''}"`,
    `"${l.fullNameEnglish || ''}"`,
    `"${l.nationalId || ''}"`,
    `"${l.countryCode ? l.countryCode + ' ' : ''}${l.phone}"`,
    `"${l.email}"`,
    `"${l.currentRole || ''}"`,
    `"${l.experienceYears || ''}"`,
    `"${l.paymentPlanOption === 'installment_plan' ? 'نظام التقسيط (50% + 50%)' : 'سداد كامل بالخصم المبكر (6,000 ج.م)'}"`,
    `"${l.preferredPayment}"`,
    `"${l.status}"`,
    l.paidAmount,
    l.totalAmount,
    `"${l.createdAt}"`,
    `"${(l.notes || '').replace(/"/g, '""')}"`
  ]);

  const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `External_Audit_Course_Registrations_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
