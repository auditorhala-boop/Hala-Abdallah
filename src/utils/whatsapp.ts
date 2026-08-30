import { Lead } from '../types';

export function sanitizePhoneNumber(phone: string, countryCode: string = '+20'): string {
  let clean = phone.replace(/[^0-9]/g, '');
  const cleanCode = countryCode.replace(/[^0-9]/g, '');
  
  if (clean.startsWith('00')) {
    clean = clean.substring(2);
  }
  
  if (clean.startsWith('0')) {
    clean = clean.substring(1);
    return cleanCode + clean;
  }
  
  if (!clean.startsWith(cleanCode)) {
    return cleanCode + clean;
  }
  
  return clean;
}

export type WhatsAppTemplateType = 
  | 'welcome' 
  | 'payment_reminder' 
  | 'confirmation' 
  | 'followup' 
  | 'payment_received' 
  | 'custom';

export function getWhatsAppTemplates(lead: Lead): { id: WhatsAppTemplateType; name: string; text: string }[] {
  return [
    {
      id: 'welcome',
      name: 'رسالة الترحيب وإرسال لينك وتفاصيل السداد',
      text: generateWhatsAppMessage(lead, 'welcome')
    },
    {
      id: 'followup',
      name: 'تذكير بالحجز المبكر قبل 12 سبتمبر',
      text: generateWhatsAppMessage(lead, 'followup')
    },
    {
      id: 'confirmation',
      name: 'تأكيد الحجز واستلام الرسوم',
      text: generateWhatsAppMessage(lead, 'confirmation')
    }
  ];
}

export function generateWhatsAppMessage(lead: Lead, templateType: WhatsAppTemplateType = 'welcome'): string {
  const studentName = lead.fullNameArabic || lead.fullName || 'زميلنا العزيز';
  const planName = lead.paymentPlanOption === 'installment_plan'
    ? 'نظام التقسيط الميسر (دفعة أولى 3,000 ج.م + 3,000 ج.م قبل 10 أكتوبر)'
    : 'سداد الحجز المبكر بالكامل (6,000 ج.م)';

  if (templateType === 'welcome') {
    return `أهلاً بحضرتك يا أستاذ/ة ${studentName} 🌸
معاك أ / هاله عبد الله وفريق عمل "كورس المراجعة الخارجية".

سعداء جداً بتسجيلك ورغبتك في الانضمام للكورس التدريبي العملي والتطبيقي وفق معايير المراجعة الدولية (ISAs) والمصرية ومنهج ACCA AA (54 ساعة تدريبية).

📌 خطة السداد المختارة: ${planName}
💰 إجمالي الرسوم: ${lead.totalAmount} ج.م

نرجو إفادتنا بوسيلة السداد المفضلة لإرسال لينك / حساب التحويل المناسب لتأكيد حجز مقعدك:
1️⃣ إنستاباي InstaPay
2️⃣ فودافون كاش / محافظ إلكترونية
3️⃣ تحويل بنكي (حساب بنكي)
4️⃣ فيزا / ماستركارد

تحت أمرك لأي استفسار بخصوص المواعيد أو المحتوى التدريبي!`;
  }

  if (templateType === 'payment_reminder' || templateType === 'followup') {
    return `السلام عليكم أ/ ${studentName}،
بنفكر حضرتك بمقعدك في "كورس المراجعة الخارجية مع أ. هاله عبد الله".
تذكير بأن الحجز المبكر ينتهي في 12 سبتمبر 2026، وبداية الكورس يوم 5 أكتوبر 2026.

📌 المبلغ المطلوب لتأكيد المقعد: ${lead.paymentPlanOption === 'installment_plan' ? '3,000 ج.م (الدفعة الأولى)' : '6,000 ج.م (الحجز المبكر)'}.

في انتظار إيصال التحويل لإضافتك لقناة التليجرام وجروب المتابعة وتأكيد مقعدك رسمياً! 📊`;
  }

  if (templateType === 'confirmation' || templateType === 'payment_received') {
    return `ألف مبروك أ/ ${studentName} 🎉
تم تأكيد حجزك في "كورس المراجعة الخارجية" بنجاح!

- كود التسجيل: ${lead.id}
- المبلغ المسدد: ${lead.paidAmount} ج.م
- بداية الكورس: الإثنين 5 أكتوبر 2026 (7:00 م بتوقيت القاهرة عبر Microsoft Teams)

تم إضافتك لقائمة المتدربين المعتمدة وسنرسل لك رابط دعوة Teams ورابط جروب التليجرام الخاص بالمحاضرات والماتريال. بالتوفيق الدائم!`;
  }

  return `مرحباً أ/ ${studentName}، بخصوص تسجيلك في كورس المراجعة الخارجية مع أ / هاله عبد الله...`;
}

export function openWhatsAppChat(
  lead: Lead, 
  templateType: WhatsAppTemplateType = 'welcome', 
  customText?: string
): void {
  const phone = sanitizePhoneNumber(lead.phone, lead.countryCode);
  const message = customText || generateWhatsAppMessage(lead, templateType);
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${phone}?text=${encoded}`;
  window.open(url, '_blank');
}

export function getDirectWhatsAppEnrollUrl(studentData?: { name?: string; phone?: string; plan?: string }): string {
  const baseNumber = '201150469106';
  let message = 'السلام عليكم أ/ هاله عبد الله، أود الاستفسار وإتمام الحجز في كورس المراجعة الخارجية (54 ساعة تدريبية)';
  if (studentData?.name) {
    message += `\nالاسم: ${studentData.name}`;
  }
  if (studentData?.plan) {
    message += `\nخطة السداد: ${studentData.plan}`;
  }
  return `https://wa.me/${baseNumber}?text=${encodeURIComponent(message)}`;
}

