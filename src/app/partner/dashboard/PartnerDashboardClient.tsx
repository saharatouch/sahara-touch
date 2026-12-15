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

import { requirePartner } from "@/lib/auth/permissions";
import {
  getPartnerDashboard,
  getPartnerRecentBookings,
} from "@/lib/supabase/services/dashboard";

export default async function PartnerDashboardPage() {
  const partner = await requirePartner();

  const stats = await getPartnerDashboard(partner.id);
  const recentBookings = await getPartnerRecentBookings(partner.id, 5);

  return (
    <div className="space-y-6 sm:space-y-8 pt-2 sm:pt-4 pb-12">
      {/* 🌟 HERO BANNER (Adapted for all screens) */}
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#16191D] p-5 sm:p-8 text-white shadow-xl border border-[#C9956B]/30">
        <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 sm:w-96 sm:h-96 bg-[#C9956B]/20 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C9956B]/20 border border-[#C9956B]/40 text-[#C9956B] text-[9px] sm:text-[10px] font-extrabold tracking-widest uppercase backdrop-blur-md">
              <Sparkles size={11} className="animate-pulse" />
              <span>Sahara Touch Hub</span>
            </div>
            
            <h1 className="text-xl sm:text-3xl font-black tracking-tight text-white leading-tight">
              Welcome back,{" "}
              <span className="bg-gradient-to-r from-[#E6C5A8] via-[#C9956B] to-[#B8865E] bg-clip-text text-transparent">
                {partner.business_name || partner.full_name || "Partner"}
              </span>
            </h1>
            
            <p className="text-xs text-gray-300 font-light leading-relaxed hidden sm:block">
              Track your luxury desert lodges, guest reservations, and revenue performance in real-time.
            </p>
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

      {/* 📊 STATS GRID (2 cols on mobile, 4 on desktop) */}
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

      {/* ⚡ MAIN CONTENT GRID */}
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
    </div>
  );
}