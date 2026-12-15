import Link from "next/link";
import { getApartments } from "@/lib/repositories/apartments";
import { createClient } from "@/lib/supabase/server";
import AdminStats from "@/components/admin/AdminStats";
import AdminApartmentsTable from "@/components/admin/AdminApartmentsTable";
import AdminCategoryTabs from "@/components/admin/AdminCategoryTabs";
import CommissionSettingsClient from "@/components/admin/CommissionSettingsClient";
import type { AdminCommissionSettings } from "@/lib/commission";
import {
  Car,
  Coins,
  Compass,
  LayoutDashboard,
  PartyPopper,
  Plane,
  Tent,
} from "lucide-react";

type AdminPageProps = {
  searchParams: Promise<{ tab?: string }>;
};

export default async function AdminDashboardPage({ searchParams }: AdminPageProps) {
  const params = await searchParams;
  const activeTab = params.tab || "apartments";

  const apartments = await getApartments({ includeUnpublished: true });

  const totalListings = apartments.length;
  const pendingListings = apartments.filter((a) => !a.is_published).length;

  let initialCommissions: AdminCommissionSettings | null = null;
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("platform_settings")
      .select("value")
      .eq("key", "commissions")
      .maybeSingle();

    if (data?.value && typeof data.value === "object") {
      initialCommissions = data.value as AdminCommissionSettings;
    }
  } catch {
    initialCommissions = null;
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
    <div className="space-y-8">
      {/* HEADER OVERVIEW */}
      <div className="border-b border-[#ECE7DE] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#C9956B] uppercase tracking-wider mb-1">
            <LayoutDashboard size={16} />
            <span>Executive Overview</span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-[#0F3040]">
            System Metrics & Performance
          </h1>
          <p className="text-sm text-[#0F3040]/65 mt-1">
            Real-time analytics across all Sahara Touch services and accommodations.
          </p>
        </div>

        <Link
          href="/admin?tab=commissions"
          className="inline-flex items-center gap-2 rounded-xl border border-[#ECE7DE] bg-white px-4 py-2.5 text-xs font-bold text-[#0F3040] hover:border-[#C9956B] transition self-start sm:self-auto shadow-2xs"
        >
          <Coins size={14} className="text-[#C9956B]" />
          <span>Commission Rules</span>
        </Link>
      </div>

      {/* TOP STATS CARDS */}
      <AdminStats
        stats={{
          totalListings,
          pendingListings,
          activeBookings: 24,
          totalRevenue: 68400,
        }}
      />

      {/* CATEGORY TABS & DYNAMIC CONTENT */}
      <div className="space-y-6 pt-2">
        <div className="flex flex-col gap-3">
          <h2 className="font-serif text-xl font-bold text-[#0F3040]">
            Services Management
          </h2>
          <AdminCategoryTabs activeTab={activeTab} />
        </div>

        {/* Dynamic Category Views */}
        {activeTab === "apartments" && (
          <AdminApartmentsTable apartments={apartments} />
        )}

        {activeTab === "commissions" && (
          <CommissionSettingsClient
            initialSettings={initialCommissions}
            currency="MAD"
            onSave={saveCommissionsAction}
          />
        )}

        {activeTab === "camps" && (
          <div className="rounded-3xl border border-[#ECE7DE] bg-white p-12 text-center shadow-2xs">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FAF8F5] border border-[#ECE7DE] text-[#C9956B]">
              <Tent size={30} />
            </div>
            <h3 className="mt-4 font-serif text-xl font-bold text-[#0F3040]">
              Desert Camps Management
            </h3>
            <p className="mt-1 text-sm text-[#0F3040]/60">
              Manage luxury Sahara camps, tent inventory, and desert stays.
            </p>
          </div>
        )}

        {activeTab === "cars" && (
          <div className="rounded-3xl border border-[#ECE7DE] bg-white p-12 text-center shadow-2xs">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FAF8F5] border border-[#ECE7DE] text-[#C9956B]">
              <Car size={30} />
            </div>
            <h3 className="mt-4 font-serif text-xl font-bold text-[#0F3040]">
              Car Rentals Management
            </h3>
            <p className="mt-1 text-sm text-[#0F3040]/60">
              Manage 4x4 Sahara fleets, luxury SUVs, and private rentals.
            </p>
          </div>
        )}

        {activeTab === "tours" && (
          <div className="rounded-3xl border border-[#ECE7DE] bg-white p-12 text-center shadow-2xs">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FAF8F5] border border-[#ECE7DE] text-[#C9956B]">
              <Compass size={30} />
            </div>
            <h3 className="mt-4 font-serif text-xl font-bold text-[#0F3040]">
              Desert Experiences & Tours
            </h3>
            <p className="mt-1 text-sm text-[#0F3040]/60">
              Guided dunes tours, luxury desert camping, and local activities.
            </p>
          </div>
        )}

        {activeTab === "events" && (
          <div className="rounded-3xl border border-[#ECE7DE] bg-white p-12 text-center shadow-2xs">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FAF8F5] border border-[#ECE7DE] text-[#C9956B]">
              <PartyPopper size={30} />
            </div>
            <h3 className="mt-4 font-serif text-xl font-bold text-[#0F3040]">
              Gala & Events Management
            </h3>
            <p className="mt-1 text-sm text-[#0F3040]/60">
              VIP Dinners, traditional Sahrawi galas, and exclusive private events.
            </p>
          </div>
        )}

        {activeTab === "transport" && (
          <div className="rounded-3xl border border-[#ECE7DE] bg-white p-12 text-center shadow-2xs">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FAF8F5] border border-[#ECE7DE] text-[#C9956B]">
              <Plane size={30} />
            </div>
            <h3 className="mt-4 font-serif text-xl font-bold text-[#0F3040]">
              Airport & Private Transport
            </h3>
            <p className="mt-1 text-sm text-[#0F3040]/60">
              Hassan I Airport shuttles, private VIP transfers, and inter-city logistics.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}