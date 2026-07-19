import { Settings } from "lucide-react";

import PartnerHeader from "@/components/partner/PartnerHeader";
import PartnerPlaceholder from "@/components/partner/PartnerPlaceholder";

export default function PartnerSettingsPage() {
  return (
    <>
      <PartnerHeader
        title="Settings"
        description="Manage your partner preferences and workspace configuration."
      />
      <PartnerPlaceholder
        icon={Settings}
        title="Settings are being prepared"
        description="Partner account preferences will be available in a future sprint."
      />
    </>
  );
}
