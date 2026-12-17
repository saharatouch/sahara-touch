import { createClient } from "@/lib/supabase/server";
import { mapListingToApartment } from "@/lib/mappers/apartment";
import type { Apartment } from "@/types/apartment";

export type ApartmentFilterParams = {
  city?: string;
  propertyType?: string;
  minRating?: number;
  bedrooms?: number;
  search?: string;
  includeUnpublished?: boolean;
};

type ApartmentQuery = {
  id: string;
  slug: string | null;
  title: string;
  description: string | null;
  address: string | null;
  price: number;
  currency: string;
  rating: number;
  reviews_count: number;
  latitude: number | null;
  longitude: number | null;
  is_featured: boolean;
  is_published: boolean;
  status?: string | null;
  owner_id?: string | null;
  created_at: string;
  updated_at: string;
  cities: {
    name: string;
  } | null;
  apartment_details: Array<{
    bedrooms: number;
    bathrooms: number;
    guests: number;
    area: number | null;
    floor: number | null;
    check_in: string | null;
    check_out: string | null;
    wifi: boolean | null;
    parking: boolean | null;
    kitchen: boolean | null;
    air_conditioning: boolean | null;
    pool: boolean | null;
    tv: boolean | null;
    washing_machine: boolean | null;
    balcony: boolean | null;
    elevator: boolean | null;
    pet_friendly: boolean | null;
    smoking_allowed: boolean | null;
    created_at: string | null;
    updated_at: string | null;
  }>;
  listing_images: Array<{
    id: string;
    listing_id: string;
    image_url: string;
    alt_text: string | null;
    is_cover: boolean | null;
    sort_order: number | null;
    created_at: string | null;
  }>;
};

function isAuthenticListing(item: ApartmentQuery): boolean {
  const title = String(item.title ?? "").trim();
  const price = Number(item.price ?? 0);
  if (!item.id || !title || price <= 0) return false;

  const idLower = String(item.id).toLowerCase();
  const titleLower = title.toLowerCase();
  if (
    idLower.startsWith("mock") ||
    idLower.startsWith("demo") ||
    idLower.startsWith("test") ||
    titleLower.includes("[mock]") ||
    titleLower.includes("[demo]") ||
    titleLower.includes("[test]")
  ) {
    return false;
  }

  return true;
}

async function loadApartments(filters?: ApartmentFilterParams): Promise<Apartment[]> {
  const supabase = await createClient();

  let query = supabase
    .from("listings")
    .select(
      `
      id,
      slug,
      title,
      description,
      address,
      price,
      currency,
      rating,
      reviews_count,
      latitude,
      longitude,
      is_featured,
      is_published,
      status,
      owner_id,
      created_at,
      updated_at,
      cities (
        name
      ),
      apartment_details (
        bedrooms,
        bathrooms,
        guests,
        area,
        floor,
        check_in,
        check_out,
        wifi,
        parking,
        kitchen,
        air_conditioning,
        pool,
        tv,
        washing_machine,
        balcony,
        elevator,
        pet_friendly,
        smoking_allowed,
        created_at,
        updated_at
      ),
      listing_images (
        id,
        listing_id,
        image_url,
        alt_text,
        is_cover,
        sort_order,
        created_at
      )
      `
    );

  if (!filters?.includeUnpublished) {
    query = query.eq("is_published", true);
  }

  if (filters?.propertyType && filters.propertyType !== "All Types") {
    query = query.ilike("type", filters.propertyType);
  } else {
    query = query.in("type", ["apartment", "stay", "villa", "hotel"]);
  }

  if (filters?.minRating) {
    query = query.gte("rating", filters.minRating);
  }

  if (filters?.search) {
    query = query.ilike("title", `%${filters.search}%`);
  }

  query = query.order("created_at", { ascending: false });

  const { data, error } = await query;

  if (error) {
    console.error("GET APARTMENTS ERROR:", JSON.stringify(error, null, 2));
    return [];
  }

  let listings = ((data ?? []) as unknown as ApartmentQuery[]).filter(
    isAuthenticListing
  );

  if (!filters?.includeUnpublished) {
    listings = listings.filter((item) => {
      const status = (item.status ?? "").toLowerCase();
      return !status || status === "approved" || status === "published" || status === "active";
    });
  }

  if (filters?.city && filters.city !== "All Cities" && filters.city !== "All") {
    listings = listings.filter(
      (item) => item.cities?.name.toLowerCase() === filters.city?.toLowerCase()
    );
  }

  if (filters?.bedrooms && filters.bedrooms > 0) {
    listings = listings.filter((item) => {
      const details = item.apartment_details?.[0];
      return details ? details.bedrooms >= filters.bedrooms! : true;
    });
  }

  return listings.map((listing) => mapListingToApartment(listing));
}

export async function getApartments(filters?: ApartmentFilterParams): Promise<Apartment[]> {
  return loadApartments(filters);
}

export async function getFeaturedApartments(): Promise<Apartment[]> {
  const apartments = await loadApartments();
  return apartments
    .filter((apartment) => apartment.is_featured === true)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);
}

export async function getApartmentById(
  idOrSlug: string,
  options?: boolean | { allowPendingForUser?: string; isAdmin?: boolean }
): Promise<Apartment | null> {
  if (!idOrSlug) return null;
  const supabase = await createClient();

  const includeUnpublished = typeof options === "boolean" ? options : false;
  const allowPendingForUser =
    typeof options === "object" ? options?.allowPendingForUser : undefined;
  const isAdmin = typeof options === "object" ? options?.isAdmin === true : false;

  // 🟢 البحث سواء بالـ id أو بـ slug
  let query = supabase
    .from("listings")
    .select(
      `
      id,
      slug,
      title,
      description,
      address,
      price,
      currency,
      rating,
      reviews_count,
      latitude,
      longitude,
      is_featured,
      is_published,
      status,
      owner_id,
      created_at,
      updated_at,
      cities (
        name
      ),
      apartment_details (
        bedrooms,
        bathrooms,
        guests,
        area,
        floor,
        check_in,
        check_out,
        wifi,
        parking,
        kitchen,
        air_conditioning,
        pool,
        tv,
        washing_machine,
        balcony,
        elevator,
        pet_friendly,
        smoking_allowed,
        created_at,
        updated_at
      ),
      listing_images (
        id,
        listing_id,
        image_url,
        alt_text,
        is_cover,
        sort_order,
        created_at
      )
      `
    )
    .or(`id.eq.${idOrSlug},slug.eq.${idOrSlug}`);

  const { data, error } = await query.maybeSingle();

  if (error) {
    console.error("GET APARTMENT BY ID ERROR:", JSON.stringify(error, null, 2));
    return null;
  }

  if (!data) {
    return null;
  }

  const rawListing = data as unknown as ApartmentQuery;

  const isOwner =
    Boolean(allowPendingForUser) && rawListing.owner_id === allowPendingForUser;

  if (rawListing.is_published || includeUnpublished || isOwner || isAdmin) {
    return mapListingToApartment(rawListing);
  }

  return null;
}