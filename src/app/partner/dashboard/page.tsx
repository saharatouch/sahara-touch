import Link from "next/link";
import {
  CalendarDays,
  List,
  Star,
  WalletCards,
  ArrowUpRight,
  PlusCircle,
  Sparkles,
} from "lucide-react";

import PartnerQuickActions from "@/components/partner/PartnerQuickActions";
import PartnerRecentActivity from "@/components/partner/PartnerRecentActivity";
import PartnerStats from "@/components/partner/PartnerStats";
import ProfileSettingsCard from "@/components/profile/ProfileSettingsCard";

import { requirePartner } from "@/lib/auth/permissions";
import { createClient } from "@/lib/supabase/server";
import {
  getPartnerDashboard,
  getPartnerRecentBookings,
} from "@/lib/supabase/services/dashboard";

export default async function PartnerDashboardPage() {
  const partner = await requirePartner();
  const supabase = await createClient();

  const [{ data: profileRow }, stats, recentBookings] = await Promise.all([
    supabase
      .from("profiles")
      .select("id, full_name, phone, avatar_url, role, city, business_name, bio")
      .eq("id", partner.id)
      .single(),
    getPartnerDashboard(partner.id),
    getPartnerRecentBookings(partner.id, 5),
  ]);

  const partnerProfile = {
    full_name: profileRow?.full_name ?? partner.full_name ?? null,
    phone: profileRow?.phone ?? null,
    avatar_url: profileRow?.avatar_url ?? null,
    city: profileRow?.city ?? null,
    business_name: profileRow?.business_name ?? partner.business_name ?? null,
    bio: profileRow?.bio ?? null,
    role: "partner",
  };

  return (
    <div className="space-y-6 sm:space-y-8 pt-2 sm:pt-4 pb-12">
      {/* HERO BANNER */}
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#16191D] p-5 sm:p-8 text-white shadow-xl border border-[#C9956B]/30">
        <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 sm:w-96 sm:h-96 bg-[#C9956B]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6">
          <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 max-w-2xl">
            {partnerProfile.avatar_url ? (
              <img
                src={partnerProfile.avatar_url}
                alt={partnerProfile.business_name || partnerProfile.full_name || "Partner"}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl object-cover border border-[#C9956B]/40 shrink-0"
              />
            ) : null}

            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C9956B]/20 border border-[#C9956B]/40 text-[#C9956B] text-[9px] sm:text-[10px] font-extrabold tracking-widest uppercase backdrop-blur-md">
                <Sparkles size={11} className="animate-pulse" />
                <span>Sahara Touch Hub</span>
              </div>

              <h1 className="text-xl sm:text-3xl font-black tracking-tight text-white leading-tight">
                Welcome back,{" "}
                <span className="bg-gradient-to-r from-[#E6C5A8] via-[#C9956B] to-[#B8865E] bg-clip-text text-transparent">
                  {partnerProfile.business_name || partnerProfile.full_name || "Partner"}
                </span>
              </h1>

              <p className="text-xs text-gray-300 font-light leading-relaxed hidden sm:block">
                Track your luxury desert lodges, guest reservations, and revenue performance in real-time.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0 pt-2 sm:pt-0">
            <Link
              href="/partner/listings/new"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl bg-gradient-to-r from-[#C9956B] to-[#B8865E] text-white text-xs font-bold uppercase tracking-wider hover:scale-[1.02] active:scale-95 transition-all duration-300 shadow-md shadow-[#C9956B]/25"
            >
              <PlusCircle size={15} />
              <span>Add New Listing</span>
            </Link>
          </div>
        </div>
      </div>

      {/* STATS GRID */}
      <section className="grid gap-3 sm:gap-5 grid-cols-2 lg:grid-cols-4">
        <PartnerStats
          title="Active Listings"
          value={stats.listings}
          detail={`${stats.activeListings} stays live`}
          icon={List}
        />

        <PartnerStats
          title="Total Reservations"
          value={stats.bookings}
          detail="All-time confirmed"
          icon={CalendarDays}
        />

        <PartnerStats
          title="Total Revenue"
          value={`${stats.revenue.toLocaleString()} MAD`}
          detail="Total gross earned"
          icon={WalletCards}
        />

        <PartnerStats
          title="Guest Score"
          value={stats.averageRating}
          detail="Verified reviews"
          icon={Star}
        />
      </section>

      {/* MAIN CONTENT GRID */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1 bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-[#ECE7DE] shadow-xs">
          <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-[#ECE7DE]">
            <h2 className="text-[11px] sm:text-xs font-black uppercase tracking-widest text-[#16191D]">
              Quick Management
            </h2>
          </div>
          <PartnerQuickActions />
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-[#ECE7DE] shadow-xs">
          <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-[#ECE7DE]">
            <div>
              <h2 className="text-sm sm:text-base font-bold text-[#16191D]">
                Recent Reservations
              </h2>
            </div>

            <Link
              href="/partner/bookings"
              className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#C9956B] hover:text-[#16191D] transition-colors"
            >
              <span>View All</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <PartnerRecentActivity bookings={recentBookings} />
        </div>
      </div>

      {/* PARTNER PROFILE & INFO */}
      <section className="pt-2">
        <ProfileSettingsCard initialProfile={partnerProfile} />
      </section>
    </div>
  );
}