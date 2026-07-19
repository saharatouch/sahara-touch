import Link from "next/link";
import { redirect } from "next/navigation";

import { getPartnerListings } from "@/lib/listings";
import { listingsToListingItems } from "@/lib/listing-adapters";
import { createServerSupabaseClient } from "@/lib/supabase/server";

import ListingGrid from "@/components/listing/ListingGrid";
import PartnerHeader from "@/components/partner/PartnerHeader";

export default async function PartnerListingsPage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/partner/listings");
  }

  const listings = await getPartnerListings(user.id);
  const items = listingsToListingItems(listings);

  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <PartnerHeader
          title="My listings"
          description="Manage the tourism services you offer on Sahara Touch."
        />

        <Link
          href="/partner/listings/new"
          className="shrink-0 rounded-xl bg-black px-6 py-3 text-center font-semibold text-white transition-colors hover:bg-neutral-800"
        >
          Add listing
        </Link>
      </div>

      <ListingGrid
        items={items}
        emptyMessage="You have not created any listings yet."
      />
    </div>
  );
}
