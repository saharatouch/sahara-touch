export type ServiceCategory =
  | "car"
  | "stay"
  | "apartment"
  | "camp"
  | "event"
  | "experience"
  | "tour"
  | "transfer"
  | "default"
  | (string & {});

export type CommissionType = "percentage" | "fixed";

export type CommissionRule = {
  /** القيمة التي يدخلها الأدمن (مثلاً 10 لنسبة 10% أو 50 لثمن ثابت 50 MAD) */
  value?: number | null;
  /** نوع العمولة: نسبة مئوية أو مبلغ ثابت */
  type?: CommissionType;
  /** تفعيل أو تعطيل العمولة لهذه الخدمة */
  isActive?: boolean;
};

export type AdminCommissionSettings = Partial<
  Record<ServiceCategory, CommissionRule | null>
>;

function resolveCategoryKey(
  service: ServiceCategory,
  settings: AdminCommissionSettings
): ServiceCategory {
  if (service === "apartment" && !settings.apartment && settings.stay) {
    return "stay";
  }
  if (service === "stay" && !settings.stay && settings.apartment) {
    return "apartment";
  }
  return service;
}

/**
 * حساب مبلغ العمولة لمبلغ أساسي معين حسب قاعدة واحدة.
 * إذا لم تكن القاعدة محددة أو القيمة <= 0 يرجع 0.
 */
export function calculateCommissionFromRule(
  baseAmount: number,
  rule?: CommissionRule | null
): number {
  const safeBase = Number(baseAmount);
  if (!Number.isFinite(safeBase) || safeBase <= 0) {
    return 0;
  }

  if (!rule || rule.isActive === false) {
    return 0;
  }

  const rawValue = rule.value;
  if (
    rawValue === null ||
    rawValue === undefined ||
    rawValue === ("" as unknown)
  ) {
    return 0;
  }

  const numericValue = Number(rawValue);
  if (!Number.isFinite(numericValue) || numericValue <= 0) {
    return 0;
  }

  const commissionType: CommissionType =
    rule.type === "fixed" ? "fixed" : "percentage";

  if (commissionType === "fixed") {
    return Math.round(numericValue * 100) / 100;
  }

  const computed = (safeBase * numericValue) / 100;
  return Math.round(computed * 100) / 100;
}

/**
 * إرجاع القاعدة الفعالة لخدمة معينة مع الرجوع إلى default عند الحاجة.
 */
export function resolveCommissionRule(params: {
  service?: ServiceCategory;
  settings?: AdminCommissionSettings | null;
  directRule?: CommissionRule | null;
}): CommissionRule | null {
  const { service = "default", settings, directRule } = params;

  if (directRule !== undefined) {
    return directRule;
  }

  if (!settings) {
    return null;
  }

  const resolvedKey = resolveCategoryKey(service, settings);
  return settings[resolvedKey] ?? settings[service] ?? settings.default ?? null;
}

/**
 * الدالة الرئيسية للاستعمال في صفحات الحجز (Car, Stay, Event...).
 */
export function getServiceCommission(params: {
  baseAmount: number;
  service?: ServiceCategory;
  settings?: AdminCommissionSettings | null;
  directRule?: CommissionRule | null;
}): number {
  const { baseAmount, service = "default", settings, directRule } = params;
  const matchedRule = resolveCommissionRule({ service, settings, directRule });
  return calculateCommissionFromRule(baseAmount, matchedRule);
}

/**
 * حساب تفاصيل المبلغ الأساسي والعمولة والمجموع النهائي.
 */
export function calculateBookingBreakdown(params: {
  baseAmount: number;
  service?: ServiceCategory;
  settings?: AdminCommissionSettings | null;
  directRule?: CommissionRule | null;
  includeCommissionInTotal?: boolean;
}) {
  const safeBase = Math.max(0, Number(params.baseAmount) || 0);
  const commissionAmount = getServiceCommission({
    baseAmount: safeBase,
    service: params.service,
    settings: params.settings,
    directRule: params.directRule,
  });

  const totalAmount =
    params.includeCommissionInTotal === false
      ? safeBase
      : Math.round((safeBase + commissionAmount) * 100) / 100;

  return {
    baseAmount: Math.round(safeBase * 100) / 100,
    commissionAmount,
    totalAmount,
  };
}

/**
 * تنسيق نصي للعمولة للعرض في الواجهة.
 */
export function formatCommissionLabel(
  rule?: CommissionRule | null,
  currency = "MAD"
): string {
  if (!rule || rule.isActive === false) return `0 ${currency}`;

  const val = Number(rule.value);
  if (!Number.isFinite(val) || val <= 0) return `0 ${currency}`;

  if (rule.type === "fixed") {
    return `${val.toLocaleString()} ${currency}`;
  }

  return `${val}%`;
}