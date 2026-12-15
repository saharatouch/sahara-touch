import { createServerSupabaseClient } from "@/lib/supabase/server";
import { listingsToListingItems, ListingItem } from "@/lib/listing-adapters";

export async function getCampsListings(): Promise<ListingItem[]> {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("listings")
    .select(`
      id,
      title,
      slug,
      type,
      price,
      currency,
      rating,
      reviews_count,
      is_published,
      created_at,
      cities ( name ),
      listing_images ( id, image_url, is_cover, sort_order ),
      camp_details (*)
    `)
    .eq("type", "camp")
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("❌ Error fetching camps:", error.message);
    return [];
  }

  return listingsToListingItems(data || []);
}