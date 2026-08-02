import { createClient } from "@/lib/supabase/server";
import { mapListingToApartment } from "@/lib/mappers/apartment";

const LISTING_SELECT = `
  *,
  cities(name),
  categories(name),
  listing_images(*),
  apartment_details(*)
`;

export async function getApartments() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("listings")
    .select(LISTING_SELECT)
    .eq("type", "apartment")
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
    return [];
  }

  return (data ?? []).map(mapListingToApartment);
}

export async function getFeaturedApartments() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("listings")
    .select(LISTING_SELECT)
    .eq("type", "apartment")
    .eq("is_featured", true)
    .eq("is_published", true)
    .limit(6);

  if (error) {
    console.error(error);
    return [];
  }

  return (data ?? []).map(mapListingToApartment);
}

export async function getApartmentById(id: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("listings")
    .select(LISTING_SELECT)
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    return null;
  }

  return mapListingToApartment(data);
}

export async function getApartmentBySlug(slug: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("listings")
    .select(LISTING_SELECT)
    .eq("slug", slug)
    .single();

  if (error) {
    console.error(error);
    return null;
  }

  return mapListingToApartment(data);
}