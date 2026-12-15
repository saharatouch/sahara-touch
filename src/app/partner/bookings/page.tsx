import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getPartnerBookings } from "@/lib/supabase/services/bookings";
import PartnerHeader from "@/components/partner/PartnerHeader";
import PartnerBookingsClient from "@/components/partner/bookings/PartnerBookingsClient";
import PartnerNotificationsCard from "@/components/partner/PartnerNotificationsCard";

export const metadata = {
  title: "Bookings | Sahara Touch Partner",
  description: "Keep upcoming guest requests organised in one workspace.",
};

export default async function PartnerBookingsPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?redirect=/partner/bookings");
  }

  const [bookings, { data: notificationsData }] = await Promise.all([
    getPartnerBookings(user.id),
    supabase
      .from("notifications")
      .select("id, booking_id, title, message, is_read, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(20),
  ]);

  const notifications = notificationsData ?? [];

  return (
    <div className="space-y-6 pb-12">
      <PartnerHeader
        title="Bookings"
        description="Keep upcoming guest requests organised in one workspace."
      />

      <PartnerNotificationsCard notifications={notifications} />

      <div className="mt-6">
        <PartnerBookingsClient initialBookings={bookings} />
      </div>
    </div>
  );
}