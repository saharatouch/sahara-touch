import Link from "next/link";
import { Plus } from "lucide-react";

import PartnerHeader from "@/components/partner/PartnerHeader";
import PartnerListingsTabs from "@/components/partner/listings/PartnerListingsTabs";

import { requirePartner } from "@/lib/auth/permissions";
import { getPartnerListings } from "@/lib/supabase/services/listings";
import { listingsToListingItems } from "@/lib/listing-adapters";

export default async function PartnerListingsPage() {
  const partner = await requirePartner();

  let items: ReturnType<typeof listingsToListingItems> = [];
  let fetchError: string | null = null;

  try {
    const listings = (await getPartnerListings(partner.id)) || [];
    items = listingsToListingItems(listings);
  } catch (error) {
    console.error("Error loading partner listings:", error);
    fetchError =
      error instanceof Error
        ? error.message
        : "Failed to load listings. Please try again later.";
  }

  return (
    <div className="space-y-6 sm:space-y-8 pb-12">
      {/* HEADER SECTION */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between bg-white p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-[#ECE7DE] shadow-xs">
        <PartnerHeader
          title="My Listings"
          description="Manage and optimize your luxury stays, fleet, transfers, and desert tours."
        />

        <Link
          href="/partner/listings/new"
          className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#C9956B] to-[#B8865E] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-[#C9956B]/20 transition-all duration-300 hover:scale-[1.02] active:scale-95"
        >
          <Plus size={16} />
          <span>Add New Listing</span>
        </Link>
      </div>

      {/* ERROR OR TABS */}
      {fetchError ? (
        <div className="rounded-2xl sm:rounded-3xl border border-red-200 bg-red-50/50 p-6 text-center text-sm font-medium text-red-600">
          {fetchError}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl sm:rounded-3xl border border-dashed border-[#ECE7DE] bg-[#FAF8F5]/50 p-12 text-center text-sm font-medium text-gray-500">
          You have not created any luxury listings yet.
        </div>
      ) : (
        <PartnerListingsTabs items={items} />
      )}
    </div>
  );
}