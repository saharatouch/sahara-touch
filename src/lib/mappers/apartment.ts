import type { Apartment } from "@/types/apartment";
import type { ListingImage } from "@/types/listing";

type ApartmentListing = {
  id: string;
  slug: string | null;
  title: string;
  description: string | null;

  address: string | null;

  price: number | string | null;
  currency: string | null;

  rating: number | string | null;
  reviews_count: number | null;

  latitude: number | string | null;
  longitude: number | string | null;

  is_featured: boolean;
  is_published: boolean;
  
  // 🔴 1. إضافة الحقول هنا في نوع البيانات
  status?: string | null;
  owner_id?: string | null;

  created_at: string;
  updated_at: string;

  cities?: {
    name: string;
  } | null;

  apartment_details?: Array<{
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
  }>;

  listing_images?: ListingImage[];
};

export function mapListingToApartment(
  listing: ApartmentListing,
): Apartment {
  const details =
    listing.apartment_details?.[0] ?? null;

  /*
   * =====================================================
   * IMAGES
   * =====================================================
   *
   * IMPORTANT:
   * Only images stored in Supabase listing_images.
   *
   * No Unsplash.
   * No placehold.co.
   * No hard-coded images.
   */

  const images = [...(listing.listing_images ?? [])]
    .filter(
      (image) =>
        typeof image.image_url === "string" &&
        image.image_url.trim().length > 0,
    )
    .sort(
      (a, b) =>
        (a.sort_order ?? 0) -
        (b.sort_order ?? 0),
    );

  /*
   * =====================================================
   * COVER
   * =====================================================
   *
   * First priority:
   * image explicitly marked as cover.
   *
   * Fallback:
   * first uploaded image.
   *
   * If there are no images:
   * null.
   */

  const cover =
    images.find(
      (image) => image.is_cover === true,
    ) ??
    images[0] ??
    null;

  /*
   * =====================================================
   * GALLERY
   * =====================================================
   *
   * Put the cover FIRST.
   *
   * Then add all the other uploaded images.
   *
   * This prevents:
   *
   * cover = image 3
   * image 2 = image 2
   * image 3 = image 3
   *
   * and instead gives:
   *
   * gallery[0] = cover
   * gallery[1] = image 1
   * gallery[2] = image 2
   * ...
   */

  const gallery = cover
    ? [
        cover,
        ...images.filter(
          (image) => image.id !== cover.id,
        ),
      ]
    : [];

  return {
    /*
     * ===================================================
     * BASIC
     * ===================================================
     */

    id: listing.id,

    slug: listing.slug,

    title: listing.title,

    description: listing.description,

    city:
      listing.cities?.name ?? "",

    address:
      listing.address ?? "",

    /*
     * ===================================================
     * PRICE
     * ===================================================
     */

    price: Number(
      listing.price ?? 0,
    ),

    currency:
      listing.currency ?? "MAD",

    /*
     * ===================================================
     * RATING
     * ===================================================
     */

    rating: Number(
      listing.rating ?? 0,
    ),

    reviews_count: Number(
      listing.reviews_count ?? 0,
    ),

    /*
     * ===================================================
     * APARTMENT DETAILS
     * ===================================================
     */

    bedrooms:
      details?.bedrooms ?? 0,

    bathrooms:
      details?.bathrooms ?? 0,

    guests:
      details?.guests ?? 1,

    /*
     * ===================================================
     * AMENITIES
     * ===================================================
     */

    wifi:
      details?.wifi ?? false,

    parking:
      details?.parking ?? false,

    kitchen:
      details?.kitchen ?? false,

    air_conditioning:
      details?.air_conditioning ?? false,

    tv:
      details?.tv ?? false,

    washing_machine:
      details?.washing_machine ?? false,

    /*
     * ===================================================
     * LOCATION
     * ===================================================
     */

    latitude:
      listing.latitude !== null
        ? Number(listing.latitude)
        : null,

    longitude:
      listing.longitude !== null
        ? Number(listing.longitude)
        : null,

    /*
     * ===================================================
     * REAL COVER
     * ===================================================
     *
     * This is the actual image uploaded to Supabase.
     */

    image_url:
      cover?.image_url ?? null,

    /*
     * ===================================================
     * ADDITIONAL REAL IMAGES
     * ===================================================
     */

    image_url_2:
      gallery[1]?.image_url ?? null,

    image_url_3:
      gallery[2]?.image_url ?? null,

    image_url_4:
      gallery[3]?.image_url ?? null,

    /*
     * ===================================================
     * COMPLETE GALLERY
     * ===================================================
     *
     * ApartmentGallery uses this array.
     */

    images: gallery,

    /*
     * ===================================================
     * STATUS & OWNER
     * ===================================================
     */

    is_featured:
      listing.is_featured,

    is_published:
      listing.is_published,

    // 🔴 2. تمرير الحقول في كائن النتيجة المرجع
    status:
      listing.status ?? "pending",

    owner_id:
      listing.owner_id ?? null,

    /*
     * ===================================================
     * DATES
     * ===================================================
     */

    created_at:
      listing.created_at,

    updated_at:
      listing.updated_at,
  } as Apartment;
}