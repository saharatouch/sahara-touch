import { CalendarDays } from "lucide-react";

import PartnerHeader from "@/components/partner/PartnerHeader";
import PartnerPlaceholder from "@/components/partner/PartnerPlaceholder";

export default function PartnerBookingsPage() {
  return (
    <>
      <PartnerHeader
        title="Bookings"
        description="Keep upcoming guest requests organised in one workspace."
      />
      <PartnerPlaceholder
        icon={CalendarDays}
        title="Bookings will appear here"
        description="Booking management is planned for a later sprint."
      />
    </>
  );
}
