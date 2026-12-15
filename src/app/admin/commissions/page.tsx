import Link from "next/link";
import { ArrowLeft, Coins } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import CommissionSettingsClient from "@/components/admin/CommissionSettingsClient";
import type { AdminCommissionSettings } from "@/lib/commission";

export const metadata = {
  title: "Commissions | Admin — Sahara Touch",
  description: "Configure service commissions across Sahara Touch.",
};

export default async function AdminCommissionsPage() {
  const supabase = await createClient();

  let initialSettings: AdminCommissionSettings | null = null;

  // محاولة قراءة الإعدادات من جدول platform_settings إذا كان موجوداً في Supabase
  try {
    const { data } = await supabase
      .from("platform_settings")
      .select("value")
      .eq("key", "commissions")
      .maybeSingle();

    if (data?.value && typeof data.value === "object") {
      initialSettings = data.value as AdminCommissionSettings;
    }
  } catch {
    initialSettings = null;
  }

  async function saveCommissionsAction(settings: AdminCommissionSettings) {
    "use server";

    const sb = await createClient();
    const { error } = await sb
      .from("platform_settings")
      .upsert(
        {
          key: "commissions",
          value: settings,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "key" }
      );

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true };
  }

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#0F3040] px-4 py-8 sm:px-6 lg:px-10 font-sans">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 rounded-xl border border-[#ECE7DE] bg-white px-3.5 py-2 text-xs font-bold text-[#0F3040] hover:border-[#C9956B] transition shadow-2xs"
          >
            <ArrowLeft size={14} className="text-[#C9956B]" />
            <span>Back to Admin</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ECE7DE] bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#C9956B]">
            <Coins size={12} />
            Admin Controls
          </span>
        </div>

        <CommissionSettingsClient
          initialSettings={initialSettings}
          currency="MAD"
          onSave={saveCommissionsAction}
        />
      </div>
    </main>
  );
}