import type { ReactNode } from "react";
import PartnerSidebar from "@/components/partner/PartnerSidebar";

interface PartnerLayoutProps {
  children: ReactNode;
}

export default function PartnerLayout({ children }: PartnerLayoutProps) {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#16191D] font-sans antialiased flex flex-col md:flex-row">
      {/* Persistent Luxury Responsive Sidebar */}
      <PartnerSidebar />

      {/* Main Content Area */}
      <main className="min-w-0 flex-1 overflow-y-auto bg-[#FAF8F5]">
        <div className="mx-auto max-w-[1600px] p-4 sm:p-6 lg:p-10">
          {children}
        </div>
      </main>
    </div>
  );
}