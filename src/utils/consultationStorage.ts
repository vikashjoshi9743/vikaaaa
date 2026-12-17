import { Language } from '../context/LanguageContext';
import { ConsultationSubmission } from '../types';

export const CONSULTATION_DRAFT_KEY = 'pandit_sarwan_draft';
export const CONSULTATION_SUBMISSION_KEY = 'pandit_sarwan_consultation';

export interface ConsultationDraft {
  fullName?: string;
  dob?: string;
  birthTime?: string;
  birthTimeUnknown?: boolean;
  birthPlace?: string;
  country?: string;
  question?: string;
}

export function loadConsultationDraft(): ConsultationDraft | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSULTATION_DRAFT_KEY);
    return raw ? (JSON.parse(raw) as ConsultationDraft) : null;
  } catch {
    return null;
  }
}

export function saveConsultationDraft(draft: ConsultationDraft): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSULTATION_DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export function loadConsultationSubmission(): ConsultationSubmission | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSULTATION_SUBMISSION_KEY);
    return raw ? (JSON.parse(raw) as ConsultationSubmission) : null;
  } catch {
    return null;
  }
}

export function saveConsultationSubmission(submission: ConsultationSubmission): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSULTATION_SUBMISSION_KEY, JSON.stringify(submission));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export function hasSavedConsultationData(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return Boolean(
      window.localStorage.getItem(CONSULTATION_DRAFT_KEY) ||
        window.localStorage.getItem(CONSULTATION_SUBMISSION_KEY)
    );
  } catch {
    return false;
  }
}

export function clearSavedConsultationData(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(CONSULTATION_DRAFT_KEY);
    window.localStorage.removeItem(CONSULTATION_SUBMISSION_KEY);
  } catch {
    // Ignore storage restrictions
  }
}

export interface StoragePrivacyCopy {
  title: string;
  description: string;
  removeButton: string;
  removedNotice: string;
  activeNotice: string;
  emptyNotice: string;
}

export const STORAGE_PRIVACY_COPY: Record<Language, StoragePrivacyCopy> = {
  en: {
    title: 'Browser Storage Notice',
    description:
      'To keep your enquiry convenient, your entered name, birth details (date, time, place, country), and question preview are saved only in this browser’s local storage—never uploaded silently to any external server—so you can review, copy, or reopen your WhatsApp message without retyping. Your language preference (EN/HI/PA) is also remembered locally.',
    removeButton: 'Remove saved consultation data from this device',
    removedNotice: 'Saved consultation draft and enquiry data have been removed from this device.',
    activeNotice: 'Saved consultation details are currently stored on this device.',
    emptyNotice: 'No consultation details are currently saved on this device.',
  },
  hi: {
    title: 'ब्राउज़र स्टोरेज एवं डेटा सुरक्षा सूचना',
    description:
      'आपकी सुविधा के लिए आपका नाम, जन्म विवरण (तिथि, समय, स्थान, देश), संपर्क और परामर्श संदेश का प्रीव्यू केवल आपके इसी ब्राउज़र की लोकल स्टोरेज में सहेजा जाता है—इसे बिना आपकी अनुमति के किसी बाहरी सर्वर पर नहीं भेजा जाता—ताकि आप बिना दोबारा टाइप किए अपना WhatsApp संदेश देख सकें या कॉपी कर सकें। आपकी भाषा पसंद (EN/HI/PA) भी यहीं सहेजी जाती है।',
    removeButton: 'इस डिवाइस से सहेजा गया परामर्श डेटा हटाएं',
    removedNotice: 'आपके इस डिवाइस से सहेजा गया परामर्श डेटा हटा दिया गया है।',
    activeNotice: 'इस डिवाइस पर आपका पिछला परामर्श विवरण सहेजा हुआ है।',
    emptyNotice: 'फ़िलहाल इस डिवाइस पर कोई परामर्श डेटा सहेजा हुआ नहीं है।',
  },
  pa: {
    title: 'ਬ੍ਰਾਊਜ਼ਰ ਸਟੋਰੇਜ ਅਤੇ ਡੇਟਾ ਸੁਰੱਖਿਆ ਸੂਚਨਾ',
    description:
      'ਤੁਹਾਡੀ ਸਹੂਲਤ ਲਈ ਤੁਹਾਡਾ ਨਾਮ, ਜਨਮ ਵੇਰਵੇ (ਤਾਰੀਖ, ਸਮਾਂ, ਸਥਾਨ, ਦੇਸ਼), ਸੰਪਰਕ ਅਤੇ ਸਲਾਹ ਸੁਨੇਹਾ ਸਿਰਫ਼ ਇਸੇ ਬ੍ਰਾਊਜ਼ਰ ਦੀ ਲੋਕਲ ਸਟੋਰੇਜ ਵਿੱਚ ਸੁਰੱਖਿਅਤ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ—ਇਸ ਨੂੰ ਕਿਸੇ ਬਾਹਰੀ ਸਰਵਰ ਤੇ ਨਹੀਂ ਭੇਜਿਆ ਜਾਂਦਾ—ਤਾਂ ਜੋ ਤੁਸੀਂ ਬਿਨਾਂ ਦੁਬਾਰਾ ਲਿਖੇ WhatsApp ਸੁਨੇਹਾ ਵੇਖ ਜਾਂ ਕਾਪੀ ਕਰ ਸਕੋ। ਤੁਹਾਡੀ ਭਾਸ਼ਾ ਚੋਣ (EN/HI/PA) ਵੀ ਇੱਥੇ ਯਾਦ ਰੱਖੀ ਜਾਂਦੀ ਹੈ।',
    removeButton: 'ਇਸ ਡਿਵਾਈਸ ਤੋਂ ਸੁਰੱਖਿਅਤ ਸਲਾਹ ਡੇਟਾ ਹਟਾਓ',
    removedNotice: 'ਇਸ ਡਿਵਾਈਸ ਤੋਂ ਸੁਰੱਖਿਅਤ ਸਲਾਹ ਡੇਟਾ ਹਟਾ ਦਿੱਤਾ ਗਿਆ ਹੈ।',
    activeNotice: 'ਇਸ ਡਿਵਾਈਸ ਤੇ ਤੁਹਾਡਾ ਪਿਛਲਾ ਸਲਾਹ ਵੇਰਵਾ ਸੁਰੱਖਿਅਤ ਹੈ।',
    emptyNotice: 'ਫਿਲਹਾਲ ਇਸ ਡਿਵਾਈਸ ਤੇ ਕੋਈ ਸਲਾਹ ਡੇਟਾ ਸੁਰੱਖਿਅਤ ਨਹੀਂ ਹੈ।',
  },
};
