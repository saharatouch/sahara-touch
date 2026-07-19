import { BarChart3 } from "lucide-react";

import PartnerHeader from "@/components/partner/PartnerHeader";
import PartnerPlaceholder from "@/components/partner/PartnerPlaceholder";

export default function PartnerAnalyticsPage() {
  return (
    <>
      <PartnerHeader
        title="Analytics"
        description="Follow the performance of your tourism services."
      />
      <PartnerPlaceholder
        icon={BarChart3}
        title="Analytics are on the way"
        description="Performance insights will be available here in a future dashboard sprint."
      />
    </>
  );
}
