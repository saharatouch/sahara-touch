import PartnerHeader from "@/components/partner/PartnerHeader";
import PartnerPlaceholder from "@/components/partner/PartnerPlaceholder";
import { Pencil } from "lucide-react";

export default function PartnerEditListingPage() {
  return (
    <>
      <PartnerHeader
        title="Edit listing"
        description="Update your listing details."
      />
      <PartnerPlaceholder
        icon={Pencil}
        title="Edit functionality coming soon"
        description="Listing editing will be available in a future update."
      />
    </>
  );
}
