import { createClient } from "@/lib/supabase/server";
import { listingsToListingItems } from "@/lib/listing-adapters";

/**
 * جلب جميع الإعلانات بجميع أنواعها (Event, Experience, Transport, Camp, Hotel, Apartment, Car)
 */
export async function getAllAdminListings() {
  const supabase = await createClient();

  const { data: listings, error } = await supabase
    .from("listings")
    .select(`
      id,
      title,
      slug,
      type,
      price,
      currency,
      status,
      is_published,
      city_id,
      rejection_reason,
      created_at,
      cities (
        name
      ),
      listing_images (
        id,
        image_url,
        is_cover,
        sort_order
      ),
      event_details (*),
      experience_details (*),
      camp_details (*),
      car_details (*)
    `)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("❌ Error fetching admin listings:", error.message);
    return [];
  }

  return listingsToListingItems(listings || []);
}

/**
 * جلب الإعلانات حسب الحالة (approved / pending / rejected) بجميع أنواعها
 */
export async function getAdminListingsByStatus(status: "approved" | "pending" | "rejected") {
  const supabase = await createClient();

  let query = supabase
    .from("listings")
    .select(`
      id,
      title,
      slug,
      type,
      price,
      currency,
      status,
      is_published,
      city_id,
      rejection_reason,
      created_at,
      cities (
        name
      ),
      listing_images (
        id,
        image_url,
        is_cover,
        sort_order
      ),
      event_details (*),
      experience_details (*),
      camp_details (*),
      car_details (*)
    `);

  if (status === "approved") {
    query = query.or("status.eq.approved,is_published.eq.true");
  } else if (status === "rejected") {
    query = query.eq("status", "rejected");
  } else {
    // تشمل pending أو المعلقة التي لم تُنشر بعد
    query = query.or("status.eq.pending,and(status.is.null,is_published.eq.false)");
  }

  const { data, error } = await query.order("created_at", { ascending: false });

  if (error) {
    console.error(`❌ Error fetching ${status} listings:`, error.message);
    return [];
  }

  return listingsToListingItems(data || []);
}

/**
 * (اختياري) جلب الإعلانات المفلترة حسب نوع محدد (event, experience, transport, camp, car...)
 */
export async function getAdminListingsByType(type: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("listings")
    .select(`
      id,
      title,
      slug,
      type,
      price,
      currency,
      status,
      is_published,
      city_id,
      rejection_reason,
      created_at,
      cities (
        name
      ),
      listing_images (
        id,
        image_url,
        is_cover,
        sort_order
      ),
      event_details (*),
      experience_details (*),
      camp_details (*),
      car_details (*)
    `)
    .eq("type", type)
    .order("created_at", { ascending: false });

  if (error) {
    console.error(`❌ Error fetching ${type} listings:`, error.message);
    return [];
  }

  return listingsToListingItems(data || []);
}