import { createClient } from "@/lib/supabase/server";

export async function getFeaturedListings(type?: string) {
  const supabase = await createClient();

  let query = supabase
    .from("listings")
    .select(
      `
      *,
      cities(name),
      categories(name),
      listing_images(*)
    `
    )
    .eq("is_published", true)
    .eq("is_featured", true)
    .order("created_at", { ascending: false });

  if (type) {
    query = query.eq("type", type);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Supabase Error:", error.message);
    return [];
  }

  return data ?? [];
}

export async function getListings(type?: string) {
  const supabase = await createClient();

  let query = supabase
    .from("listings")
    .select(
      `
      *,
      cities(name),
      categories(name),
      listing_images(*)
    `
    )
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (type) {
    query = query.eq("type", type);
  }

  const { data, error } = await query;

  if (error) {
    console.error(error.message);
    return [];
  }

  return data ?? [];
}

export async function getListingBySlug(slug: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("listings")
    .select(
      `
      *,
      cities(name),
      categories(name),
      listing_images(*),
      reviews(*)
    `
    )
    .eq("slug", slug)
    .single();

  if (error) {
    console.error(error.message);
    return null;
  }

  return data;
}