import { createServerSupabaseClient } from "@/lib/supabase/server";

export type TransportListing = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  price: number;
  currency: string;
  rating: number;
  reviews_count: number;
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  is_featured: boolean;
  is_published: boolean;
  created_at: string;
  brand?: string;
  model?: string;
  year?: number;
  fuel?: string;
  transmission?: string;
  seats?: number;
  air_conditioning?: boolean;
  insurance_included?: boolean;
  images: string[];
};

interface SupabaseRawTransportListing {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  price: number | string;
  currency: string | null;
  rating: number | string | null;
  reviews_count: number | null;
  address: string | null;
  latitude: number | string | null;
  longitude: number | string | null;
  is_featured: boolean;
  is_published: boolean;
  created_at: string;
  car_details:
    | {
        brand?: string;
        model?: string;
        year?: number;
        fuel?: string;
        transmission?: string;
        seats?: number;
        air_conditioning?: boolean;
        insurance_included?: boolean;
      }
    | {
        brand?: string;
        model?: string;
        year?: number;
        fuel?: string;
        transmission?: string;
        seats?: number;
        air_conditioning?: boolean;
        insurance_included?: boolean;
      }[]
    | null;
  listing_images: {
    image_url: string;
    is_cover?: boolean | null;
    sort_order?: number | null;
  }[];
}

export class TransportsRepository {
  /**
   * Fetch all published transport listings
   */
  static async getAllTransports(): Promise<TransportListing[]> {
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
      .in("type", ["transport", "car"])
      .eq("is_published", true)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("TransportsRepository.getAllTransports Error:", error);
      return [];
    }

    return ((data as unknown as SupabaseRawTransportListing[]) || []).map((item) =>
      this.mapListingToTransport(item)
    );
  }

  /**
   * Fetch a single transport listing by ID
   */
  static async getTransportById(id: string): Promise<TransportListing | null> {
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
      .eq("id", id)
      .eq("is_published", true)
      .single();

    if (error || !data) {
      console.error("TransportsRepository.getTransportById Error:", error);
      return null;
    }

    return this.mapListingToTransport(data as unknown as SupabaseRawTransportListing);
  }

  /**
   * Fetch a single transport listing by Slug
   */
  static async getTransportBySlug(slug: string): Promise<TransportListing | null> {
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
      .eq("slug", slug)
      .eq("is_published", true)
      .single();

    if (error || !data) {
      console.error("TransportsRepository.getTransportBySlug Error:", error);
      return null;
    }

    return this.mapListingToTransport(data as unknown as SupabaseRawTransportListing);
  }

  private static mapListingToTransport(item: SupabaseRawTransportListing): TransportListing {
    const details = Array.isArray(item.car_details)
      ? item.car_details[0] || {}
      : item.car_details || {};

    const sortedImages =
      item.listing_images && item.listing_images.length > 0
        ? [...item.listing_images]
            .sort((a, b) => {
              if (a.is_cover !== b.is_cover) return a.is_cover ? -1 : 1;
              return (a.sort_order ?? 0) - (b.sort_order ?? 0);
            })
            .map((img) => img.image_url)
        : ["/images/transport-placeholder.jpg"];

    return {
      id: item.id,
      title: item.title,
      slug: item.slug,
      description: item.description,
      price: Number(item.price || 0),
      currency: item.currency || "MAD",
      rating: Number(item.rating || 5.0),
      reviews_count: Number(item.reviews_count || 0),
      address: item.address,
      latitude: item.latitude ? Number(item.latitude) : null,
      longitude: item.longitude ? Number(item.longitude) : null,
      is_featured: Boolean(item.is_featured),
      is_published: Boolean(item.is_published),
      created_at: item.created_at,
      brand: details.brand,
      model: details.model,
      year: details.year,
      fuel: details.fuel,
      transmission: details.transmission,
      seats: details.seats,
      air_conditioning: details.air_conditioning,
      insurance_included: details.insurance_included,
      images: sortedImages,
    };
  }
}