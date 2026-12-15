export type AppLang = "en" | "fr" | "ar";

const EN_TO_AR_MAP: Record<string, string> = {
  "Stay": "إقامة",
  "Stays": "الإقامات",
  "Car": "سيارة",
  "Cars": "السيارات",
  "Experiences": "التجارب",
  "Tours & Activities": "الجولات والأنشطة",
  "Desert Camps": "المخيمات الصحراوية",
  "Events": "الفعاليات",
  "Gala & Events": "سهرات وفعاليات",
  "Transfer": "نقل",
  "Air Transport": "نقل جوي",
  "Soon": "قريباً",
  "Dashboard": "لوحة التحكم",
  "Sign In": "تسجيل الدخول",
  "Register": "إنشاء حساب",
  "Become Partner": "كن شريكاً",
  "Sign Out": "تسجيل الخروج",
  "Account": "الحساب",
  "Saved Stays": "الإقامات المحفوظة",
  "Search": "بحث",
  "Install App": "تثبيت التطبيق",
  "Overview": "نظرة عامة",
  "Commissions": "العمولات",
  "Bookings": "الحجوزات",
  "Users & Partners": "المستخدمون والشركاء",
  "Live Operations": "عمليات مباشرة",
  "Admin Control Center": "مركز تحكم الإدارة",
};

const FR_TO_AR_MAP: Record<string, string> = {
  "Séjour": "إقامة",
  "Séjours": "الإقامات",
  "Voiture": "سيارة",
  "Voitures": "السيارات",
  "Expériences": "التجارب",
  "Événements": "الفعاليات",
  "Bientôt": "قريباً",
  "Tableau de bord": "لوحة التحكم",
  "Connexion": "تسجيل الدخول",
  "Inscription": "إنشاء حساب",
  "Devenir partenaire": "كن شريكاً",
  "Déconnexion": "تسجيل الخروج",
  "Compte": "الحساب",
  "Installer l'application": "تثبيت التطبيق",
};

const CACHE_PREFIX = "st_ar_tr_v1:";

function getCachedTranslation(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(CACHE_PREFIX + key);
  } catch {
    return null;
  }
}

function setCachedTranslation(key: string, value: string) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CACHE_PREFIX + key, value);
  } catch {
    // ignore storage quota errors
  }
}

export function translatePhraseToArabic(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return text;

  if (EN_TO_AR_MAP[trimmed]) return text.replace(trimmed, EN_TO_AR_MAP[trimmed]);
  if (FR_TO_AR_MAP[trimmed]) return text.replace(trimmed, FR_TO_AR_MAP[trimmed]);

  const cached = getCachedTranslation(trimmed);
  if (cached) return text.replace(trimmed, cached);

  return text;
}

export async function translateTextAuto(
  text: string,
  targetLang: AppLang
): Promise<string> {
  if (targetLang !== "ar") return text;

  const trimmed = text.trim();
  if (!trimmed || trimmed.length > 500) return text;

  // لا نترجم الأرقام أو الأسماء الخاصة القصيرة جداً
  if (/^[\d\s.,:/+\-€$£MAD%]+$/.test(trimmed)) return text;

  const localHit = translatePhraseToArabic(trimmed);
  if (localHit !== trimmed) {
    return text.replace(trimmed, localHit);
  }

  const cached = getCachedTranslation(trimmed);
  if (cached) {
    return text.replace(trimmed, cached);
  }

  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=ar&dt=t&q=${encodeURIComponent(
      trimmed
    )}`;
    const res = await fetch(url);
    if (!res.ok) return text;

    const data = await res.json();
    const translated = Array.isArray(data?.[0])
      ? data[0].map((part: [string]) => part[0]).join("")
      : "";

    if (translated && translated.trim()) {
      const clean = translated.trim();
      setCachedTranslation(trimmed, clean);
      return text.replace(trimmed, clean);
    }
  } catch {
    // في حال انقطاع الإنترنت أو حظر الطلب نرجع النص الأصلي بأمان
  }

  return text;
}