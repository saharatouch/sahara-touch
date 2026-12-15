"use client";

import { useMemo, useState } from "react";
import {
  Calculator,
  CheckCircle2,
  Percent,
  RotateCcw,
  Save,
  Coins,
  Sparkles,
} from "lucide-react";
import {
  calculateBookingBreakdown,
  formatCommissionLabel,
  type AdminCommissionSettings,
  type CommissionRule,
  type CommissionType,
  type ServiceCategory,
} from "@/lib/commission";

interface CommissionSettingsClientProps {
  initialSettings?: AdminCommissionSettings | null;
  currency?: string;
  onSave?: (
    settings: AdminCommissionSettings
  ) => Promise<{ success: boolean; error?: string } | void> | void;
}

const SERVICE_ITEMS: {
  key: ServiceCategory;
  title: string;
  subtitle: string;
}[] = [
  {
    key: "stay",
    title: "Stays & Apartments",
    subtitle: "Private stays, apartments, and holiday homes",
  },
  {
    key: "car",
    title: "Car Rental",
    subtitle: "Daily or multi-day vehicle rentals",
  },
  {
    key: "camp",
    title: "Desert Camps",
    subtitle: "Sahara camps and desert accommodations",
  },
  {
    key: "tour",
    title: "Tours & Experiences",
    subtitle: "Guided excursions, activities, and local trips",
  },
  {
    key: "event",
    title: "Events & Tickets",
    subtitle: "Festivals, concerts, galas, and ticketed events",
  },
  {
    key: "transfer",
    title: "Transfers",
    subtitle: "Airport, city, and private transfers",
  },
  {
    key: "default",
    title: "Default Fallback",
    subtitle: "Used when a specific service has no custom rule",
  },
];

function buildNormalizedSettings(
  raw?: AdminCommissionSettings | null
): Record<string, CommissionRule> {
  const result: Record<string, CommissionRule> = {};
  for (const item of SERVICE_ITEMS) {
    const existing = raw?.[item.key];
    result[item.key] = {
      type: existing?.type === "fixed" ? "fixed" : "percentage",
      value:
        existing?.value !== null && existing?.value !== undefined
          ? Number(existing.value)
          : 0,
      isActive: existing?.isActive ?? true,
    };
  }
  return result;
}

export default function CommissionSettingsClient({
  initialSettings,
  currency = "MAD",
  onSave,
}: CommissionSettingsClientProps) {
  const [rules, setRules] = useState<Record<string, CommissionRule>>(() =>
    buildNormalizedSettings(initialSettings)
  );
  const [sampleAmount, setSampleAmount] = useState<number>(1000);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  function updateRule(key: string, patch: Partial<CommissionRule>) {
    setFeedback(null);
    setRules((prev) => ({
      ...prev,
      [key]: {
        ...(prev[key] ?? { type: "percentage", value: 0, isActive: true }),
        ...patch,
      },
    }));
  }

  function handleReset() {
    setFeedback(null);
    setRules(buildNormalizedSettings(initialSettings));
  }

  async function handleSaveSettings() {
    setSaving(true);
    setFeedback(null);

    const payload: AdminCommissionSettings = {};
    for (const item of SERVICE_ITEMS) {
      const r = rules[item.key];
      const cleanVal = Math.max(0, Number(r?.value) || 0);
      payload[item.key] = {
        type: r?.type === "fixed" ? "fixed" : "percentage",
        value: cleanVal,
        isActive: r?.isActive ?? true,
      };
    }

    try {
      if (onSave) {
        const res = await onSave(payload);
        if (res && !res.success) {
          setFeedback({
            type: "error",
            message: res.error || "Failed to save commission settings.",
          });
          return;
        }
      }

      setFeedback({
        type: "success",
        message: "Commission rules saved and active across booking flows.",
      });
    } catch {
      setFeedback({
        type: "error",
        message: "An unexpected error occurred while saving.",
      });
    } finally {
      setSaving(false);
    }
  }

  const activeCount = useMemo(
    () =>
      SERVICE_ITEMS.filter(
        (item) =>
          rules[item.key]?.isActive !== false &&
          Number(rules[item.key]?.value || 0) > 0
      ).length,
    [rules]
  );

  return (
    <div className="space-y-6">
      {/* Top Action & Summary Bar */}
      <div className="rounded-3xl bg-white border border-[#ECE7DE] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-2xs">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F5] border border-[#ECE7DE] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#C9956B]">
            <Coins size={12} />
            Platform Revenue Rules
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0F3040]">
            Service Commission Configuration
          </h2>
          <p className="text-xs text-[#0F3040]/65">
            Set percentage (%) or fixed ({currency}) commissions per service category.{" "}
            <span className="font-bold text-[#0F3040]">
              {activeCount} of {SERVICE_ITEMS.length}
            </span>{" "}
            rules currently generating commission.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#ECE7DE] bg-[#FAF8F5] text-xs font-bold text-[#0F3040] hover:border-[#C9956B] transition"
          >
            <RotateCcw size={14} className="text-[#C9956B]" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={handleSaveSettings}
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F3040] text-white text-xs font-bold hover:bg-[#0F3040]/90 disabled:opacity-50 transition shadow-xs"
          >
            <Save size={14} className="text-[#C9956B]" />
            <span>{saving ? "Saving..." : "Save Commissions"}</span>
          </button>
        </div>
      </div>

      {/* Live Preview Simulator */}
      <div className="rounded-3xl bg-white border border-[#ECE7DE] p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#ECE7DE] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex size-10 items-center justify-center rounded-xl bg-[#FAF8F5] border border-[#ECE7DE] text-[#C9956B]">
              <Calculator size={18} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#0F3040]">
                Live Commission Simulator
              </h3>
              <p className="text-[11px] text-[#0F3040]/60">
                Preview commission & total on a sample booking base amount.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="sim-amount"
              className="text-xs font-bold text-[#0F3040]/70"
            >
              Base Amount ({currency}):
            </label>
            <input
              id="sim-amount"
              type="number"
              min={0}
              step={50}
              value={sampleAmount}
              onChange={(e) =>
                setSampleAmount(Math.max(0, Number(e.target.value) || 0))
              }
              className="w-32 rounded-xl border border-[#ECE7DE] bg-[#FAF8F5] px-3 py-2 text-xs font-bold text-[#0F3040] outline-none focus:border-[#C9956B] focus:bg-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {SERVICE_ITEMS.map((item) => {
            const rule = rules[item.key];
            const breakdown = calculateBookingBreakdown({
              baseAmount: sampleAmount,
              directRule: rule,
              includeCommissionInTotal: true,
            });

            return (
              <div
                key={item.key}
                className="rounded-2xl bg-[#FAF8F5] border border-[#ECE7DE] p-3.5 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#0F3040] truncate">
                    {item.title}
                  </span>
                  <span className="rounded-full bg-white border border-[#ECE7DE] px-2 py-0.5 text-[10px] font-bold text-[#C9956B]">
                    {formatCommissionLabel(rule, currency)}
                  </span>
                </div>
                <p className="text-xs text-[#0F3040]/65">
                  Fee:{" "}
                  <span className="font-bold text-[#0F3040]">
                    {breakdown.commissionAmount.toLocaleString()} {currency}
                  </span>
                </p>
                <p className="text-[11px] text-[#0F3040]/50">
                  Total: {breakdown.totalAmount.toLocaleString()} {currency}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {feedback && (
        <div
          className={`rounded-2xl border px-4 py-3.5 text-xs font-semibold flex items-center gap-2 ${
            feedback.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-rose-50 border-rose-200 text-rose-800"
          }`}
        >
          {feedback.type === "success" && <CheckCircle2 size={15} />}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* Service Rules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SERVICE_ITEMS.map((item) => {
          const rule = rules[item.key] ?? {
            type: "percentage" as CommissionType,
            value: 0,
            isActive: true,
          };
          const isActive = rule.isActive !== false;

          return (
            <div
              key={item.key}
              className={`rounded-3xl border p-5 sm:p-6 transition shadow-2xs space-y-4 ${
                isActive
                  ? "bg-white border-[#ECE7DE]"
                  : "bg-[#FAF8F5]/70 border-[#ECE7DE] opacity-75"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-[#0F3040]">
                      {item.title}
                    </h3>
                    <span className="rounded-md bg-[#FAF8F5] border border-[#ECE7DE] px-2 py-0.5 font-mono text-[10px] text-[#0F3040]/60">
                      {item.key}
                    </span>
                  </div>
                  <p className="text-xs text-[#0F3040]/60 mt-0.5">
                    {item.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => updateRule(item.key, { isActive: !isActive })}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition ${
                    isActive
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : "bg-stone-100 text-stone-500 border-stone-200"
                  }`}
                >
                  {isActive ? "Active" : "Disabled"}
                </button>
              </div>

              {/* Type Switcher: Percentage vs Fixed */}
              <div className="grid grid-cols-2 gap-2 rounded-2xl bg-[#FAF8F5] border border-[#ECE7DE] p-1.5">
                <button
                  type="button"
                  onClick={() => updateRule(item.key, { type: "percentage" })}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
                    rule.type !== "fixed"
                      ? "bg-[#0F3040] text-white shadow-2xs"
                      : "text-[#0F3040]/70 hover:text-[#0F3040]"
                  }`}
                >
                  <Percent size={13} className="text-[#C9956B]" />
                  <span>Percentage (%)</span>
                </button>

                <button
                  type="button"
                  onClick={() => updateRule(item.key, { type: "fixed" })}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
                    rule.type === "fixed"
                      ? "bg-[#0F3040] text-white shadow-2xs"
                      : "text-[#0F3040]/70 hover:text-[#0F3040]"
                  }`}
                >
                  <Sparkles size={13} className="text-[#C9956B]" />
                  <span>Fixed ({currency})</span>
                </button>
              </div>

              {/* Value Input */}
              <div>
                <label className="block text-xs font-bold text-[#0F3040] mb-1.5">
                  {rule.type === "fixed"
                    ? `Fixed Commission Amount (${currency})`
                    : "Commission Rate (%)"}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min={0}
                    max={rule.type === "fixed" ? undefined : 100}
                    step="any"
                    disabled={!isActive}
                    value={rule.value ?? 0}
                    onChange={(e) =>
                      updateRule(item.key, {
                        value: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="w-full rounded-xl border border-[#ECE7DE] bg-[#FAF8F5] px-4 py-3 text-sm font-bold text-[#0F3040] outline-none focus:border-[#C9956B] focus:bg-white disabled:opacity-50 transition"
                  />
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#C9956B]">
                    {rule.type === "fixed" ? currency : "%"}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}