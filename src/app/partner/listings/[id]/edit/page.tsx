import PartnerHeader from "@/components/partner/PartnerHeader";
import PartnerPlaceholder from "@/components/partner/PartnerPlaceholder";
import { Pencil, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function PartnerEditListingPage() {
  return (
    <div className="space-y-6 pb-12">
      <Link
        href="/partner/listings"
        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-[#16191D] transition-colors"
      >
        <ArrowLeft size={14} />
        <span>Back to listings</span>
      </Link>

      <div className="bg-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-[#ECE7DE] shadow-xs">
        <PartnerHeader
          title="Edit listing"
          description="Update pricing, photos, amenities, and available dates."
        />
      </div>

      <div className="rounded-2xl sm:rounded-3xl border border-[#ECE7DE] bg-white p-8 shadow-xs">
        <PartnerPlaceholder
          icon={Pencil}
          title="Edit functionality coming soon"
          description="Listing editing and dynamic updates will be enabled shortly."
        />
      </div>
    </div>
  );
}