import type { ReactNode } from "react";

import PartnerHeader from "@/components/partner/PartnerHeader";
import PartnerSidebar from "@/components/partner/PartnerSidebar";

interface PartnerLayoutProps {
  children: ReactNode;
}

export default function PartnerLayout({
  children,
}: PartnerLayoutProps) {
  return (
    <div className="min-h-screen bg-[#F8F8F8]">
      <div className="flex">
        {/* Sidebar */}
        <PartnerSidebar />

        {/* Main Content */}
        <main className="flex-1">
          <PartnerHeader
            title="Partner Workspace"
            description="Manage your business with Sahara Touch."
          />

          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}