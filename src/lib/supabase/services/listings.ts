import { createClient } from "@/lib/supabase/server";

export async function deleteListing(listingId: string, partnerId: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("listings")
    .delete()
    .eq("id", listingId)
    .eq("owner_id", partnerId);

  if (error) {
    console.error("DELETE LISTING ERROR:", error);
    return {
      success: false,
      error: error.message,
    };
  }

  return { success: true };
}

export async function getPartnerListings(partnerId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("listings")
    .select(`
      *,
      cities(name),
      categories(name),
      listing_images(
        id,
        listing_id,
        image_url,
        alt_text,
        is_cover,
        sort_order,
        created_at
      )
    `)
    .eq("owner_id", partnerId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("GET PARTNER LISTINGS:", error);
    return [];
  }

  return (data ?? []).map((listing) => {
    const images = Array.isArray(listing.listing_images)
      ? [...listing.listing_images].sort(
          (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)
        )
      : [];

    return {
      ...listing,
      status: listing.status ?? (listing.is_published ? "approved" : "pending"),
      is_published: Boolean(listing.is_published),
      listing_images: images,
    };
  });
}

export async function getFeaturedListings(type?: string) {
  const supabase = await createClient();

  let query = supabase
    .from("listings")
    .select(`
      *,
      cities(name),
      categories(name),
      listing_images(*)
    `)
    .eq("is_published", true)
    .eq("is_featured", true)
    .order("created_at", { ascending: false });

  if (type) {
    query = query.eq("type", type);
  }

  const { data, error } = await query;
  if (error) return [];
  return data ?? [];
}

export async function getListings(type?: string) {
  const supabase = await createClient();

  let query = supabase
    .from("listings")
    .select(`
      *,
      cities(name),
      categories(name),
      listing_images(*)
    `)
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (type) {
    query = query.eq("type", type);
  }

  const { data, error } = await query;
  if (error) return [];
  return data ?? [];
}

export async function getListingBySlug(slug: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("listings")
    .select(`
      *,
      cities(name),
      categories(name),
      listing_images(*),
      reviews(*)
    `)
    .eq("slug", slug)
    .single();

  if (error) return null;
  return data;
}