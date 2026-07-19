import PartnerHeader from "@/components/partner/PartnerHeader";
import PartnerPlaceholder from "@/components/partner/PartnerPlaceholder";
import { Eye } from "lucide-react";

export default function PartnerListingDetailPage() {
  return (
    <>
      <PartnerHeader
        title="Listing details"
        description="View and manage this listing."
      />
      <PartnerPlaceholder
        icon={Eye}
        title="Listing details coming soon"
        description="Full listing management will be available in a future update."
      />
    </>
  );
}
