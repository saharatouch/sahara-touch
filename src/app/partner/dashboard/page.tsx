import { CalendarDays, List, Star, WalletCards } from "lucide-react";

import PartnerHeader from "@/components/partner/PartnerHeader";
import PartnerQuickActions from "@/components/partner/PartnerQuickActions";
import PartnerRecentActivity from "@/components/partner/PartnerRecentActivity";
import PartnerStats from "@/components/partner/PartnerStats";

export default function PartnerDashboardPage() {
  return (
    <div>
      <PartnerHeader
        title="Welcome back, partner"
        description="Here is a quick overview of your Sahara Touch workspace."
      />

      <section
        aria-label="Partner statistics"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <PartnerStats
          title="Listings"
          value="12"
          detail="Active services"
          icon={List}
        />
        <PartnerStats
          title="Bookings"
          value="34"
          detail="This month"
          icon={CalendarDays}
        />
        <PartnerStats
          title="Revenue"
          value="18,500 MAD"
          detail="This month"
          icon={WalletCards}
        />
        <PartnerStats
          title="Reviews"
          value="4.9 / 5"
          detail="Average rating"
          icon={Star}
        />
      </section>

      <div className="mt-8 space-y-8">
        <PartnerQuickActions />
        <PartnerRecentActivity />
      </div>
    </div>
  );
}
