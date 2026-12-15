import { createServerSupabaseClient } from "@/lib/supabase/server";
import { listingsToListingItems, ListingItem } from "@/lib/listing-adapters";

/**
 * جلب جميع الفعاليات المنشورة
 */
export async function getEventsListings(): Promise<ListingItem[]> {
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
      event_details (*)
    `)
    .eq("type", "event")
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("❌ Error fetching events:", error.message);
    return [];
  }

  return listingsToListingItems(data || []);
}

/**
 * جلب تفاصيل فعالية واحدة عن طريق الـ ID
 */
export async function getEventById(id: string): Promise<ListingItem | null> {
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
      event_details (*)
    `)
    .eq("id", id)
    .eq("type", "event")
    .eq("is_published", true)
    .single();

  if (error || !data) {
    console.error(`❌ Error fetching event [ID: ${id}]:`, error?.message);
    return null;
  }

  const items = listingsToListingItems([data]);
  return items[0] || null;
}