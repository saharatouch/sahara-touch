import { createServerSupabaseClient } from "@/lib/supabase/server";

export type CarListing = {
  id: string;
  owner_id: string | null;
  title: string;
  slug: string;
  description: string | null;
  price: number;
  currency: string;
  rating: number;
  reviews_count: number;
  address: string | null;
  cityName?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  is_featured: boolean;
  is_published: boolean;
  created_at: string;
  brand?: string;
  model?: string;
  year?: number;
  color?: string;
  fuel?: string;
  transmission?: string;
  seats?: number;
  doors?: number;
  luggage?: number;
  air_conditioning?: boolean;
  insurance_included?: boolean;
  unlimited_km?: boolean;
  deposit_amount?: number;
  images: string[];
};

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export class CarsRepository {
  static async getAllCars(): Promise<CarListing[]> {
    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase
      .from("listings")
      .select(`
        *,
        car_details (*),
        listing_images (
          image_url,
          is_cover,
          sort_order
        )
      `)
      .eq("type", "car")
      .eq("is_published", true)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("CarsRepository.getAllCars Error:", error);
      return [];
    }

    return (data || []).map(this.mapListingToCar);
  }

  static async getCarById(idOrSlug: string): Promise<CarListing | null> {
    const cleanValue = decodeURIComponent(idOrSlug || "").trim();
    if (!cleanValue) return null;

    const supabase = await createServerSupabaseClient();
    const isUuid = UUID_REGEX.test(cleanValue);

    let query = supabase
      .from("listings")
      .select(`
        *,
        car_details (*),
        listing_images (
          image_url,
          is_cover,
          sort_order
        )
      `)
      .eq("type", "car");

    query = isUuid ? query.eq("id", cleanValue) : query.eq("slug", cleanValue);

    const { data, error } = await query.maybeSingle();

    if (error || !data) {
      console.error("CarsRepository.getCarById Error:", error, { cleanValue });
      return null;
    }

    return this.mapListingToCar(data);
  }

  private static mapListingToCar(item: any): CarListing {
    const details = Array.isArray(item.car_details)
      ? item.car_details[0]
      : item.car_details || {};

    const sortedImages =
      item.listing_images && item.listing_images.length > 0
        ? [...item.listing_images]
            .sort((a: any, b: any) => {
              if (a.is_cover !== b.is_cover) return a.is_cover ? -1 : 1;
              return (a.sort_order ?? 0) - (b.sort_order ?? 0);
            })
            .map((img: any) => img.image_url)
        : ["/images/car-placeholder.jpg"];

    return {
      id: item.id,
      owner_id: item.owner_id ?? null,
      title: item.title,
      slug: item.slug,
      description: item.description,
      price: Number(item.price || 0),
      currency: item.currency || "MAD",
      rating: Number(item.rating || 5.0),
      reviews_count: Number(item.reviews_count || 0),
      address: item.address,
      cityName: item.city_name ?? item.city ?? null,
      latitude: item.latitude ?? null,
      longitude: item.longitude ?? null,
      is_featured: Boolean(item.is_featured),
      is_published: Boolean(item.is_published),
      created_at: item.created_at,
      brand: details.brand,
      model: details.model,
      year: details.year,
      color: details.color,
      fuel: details.fuel,
      transmission: details.transmission,
      seats: details.seats,
      doors: details.doors,
      luggage: details.luggage,
      air_conditioning: details.air_conditioning,
      insurance_included: details.insurance_included,
      unlimited_km: details.unlimited_km,
      deposit_amount: details.deposit_amount ?? item.deposit_amount,
      images: sortedImages,
    };
  }
}

export async function getAllCars(): Promise<CarListing[]> {
  return CarsRepository.getAllCars();
}

export async function getCar(idOrSlug: string): Promise<CarListing | null> {
  return CarsRepository.getCarById(idOrSlug);
}