import { User } from "lucide-react";

import PartnerHeader from "@/components/partner/PartnerHeader";
import PartnerPlaceholder from "@/components/partner/PartnerPlaceholder";

export default function PartnerProfilePage() {
  return (
    <>
      <PartnerHeader
        title="Profile"
        description="Manage your partner identity and public information."
      />
      <PartnerPlaceholder
        icon={User}
        title="Profile settings coming soon"
        description="Partner profile management will be available in a future sprint."
      />
    </>
  );
}
