import type { Listing } from "@/types/listing";
import type {
  ListingItem as BaseListingItem,
  ListingItemImage,
} from "@/components/listing/ListingCard";
import { getListingRoute } from "@/lib/routes";

// توحيد تسميات الأسعار لجميع الفئات المدعومة
const priceLabels: Record<string, string> = {
  apartment: "/ night",
  hotel: "/ night",
  car: "/ day",
  transfer: "/ trip",
  transport: "/ trip",
  camp: "/ night",
  tour: "/ person",
  experience: "/ person",
  event: "/ person",
};

export type ListingItem = BaseListingItem & {
  status?: string | null;
  is_published?: boolean;
  rejectionReason?: string | null;
  currency?: string;
  listing_images?: ListingItemImage[] | null;
  details?: Record<string, any>;
};

type ListingWithImages = Listing & {
  listing_images?: ListingItemImage[] | null;
  images?: any[];
  cover_image?: string | null;
  coverImage?: string | null;

  cities?: {
    name: string;
  } | null;

  categories?: {
    name: string;
  } | null;
};

// دالة توحيد وتطابق نوع الفئة لدعم جميع الأنواع الممكنة
function normalizeListingType(rawType?: string): string {
  if (!rawType) return "apartment";
  const t = rawType.toLowerCase().trim();

  if (t === "apartment" || t === "apartments") return "apartment";
  if (t === "hotel" || t === "hotels") return "hotel";
  if (t === "car" || t === "cars") return "car";
  if (t === "transfer" || t === "transfers" || t === "transport" || t === "transports") return "transport";
  if (t === "camp" || t === "camps") return "camp";
  if (t === "tour" || t === "tours" || t === "excursion" || t === "excursions") return "tour";
  if (t === "experience" || t === "experiences") return "experience";
  if (t === "event" || t === "events") return "event";

  return t;
}

// دالة مرنة لاستخراج رابط أي صورة
export function extractCoverUrl(listing: any): string | null {
  if (!listing) return null;

  if (typeof listing.image_url === "string" && listing.image_url.trim()) {
    return listing.image_url.trim();
  }
  if (typeof listing.cover_image === "string" && listing.cover_image.trim()) {
    return listing.cover_image.trim();
  }

  const rawImages = listing.listing_images || listing.images;
  if (Array.isArray(rawImages) && rawImages.length > 0) {
    const cover = rawImages.find((img: any) => img?.is_cover || img?.isCover) || rawImages[0];
    if (typeof cover === "string") return cover;
    if (cover?.image_url) return cover.image_url;
    if (cover?.url) return cover.url;
  }

  return null;
}

export function listingToListingItem(
  listing: ListingWithImages | any,
): ListingItem {
  const rawListImages = Array.isArray(listing.listing_images)
    ? listing.listing_images
    : Array.isArray(listing.images)
    ? listing.images
    : [];

  const images: ListingItemImage[] = rawListImages
    .filter(
      (image: any) =>
        image &&
        (typeof image === "string" ||
          (typeof image.image_url === "string" && image.image_url.trim() !== "")),
    )
    .map((img: any, idx: number) => {
      if (typeof img === "string") {
        return { id: String(idx), image_url: img, is_cover: idx === 0 };
      }
      return {
        id: String(img.id || idx),
        image_url: img.image_url || img.url || "",
        is_cover: Boolean(img.is_cover),
        sort_order: img.sort_order ?? idx,
      };
    })
    .sort((a: any, b: any) => (a.sort_order ?? 0) - (b.sort_order ?? 0));

  const cover = images.find((img) => img.is_cover === true) ?? images[0] ?? null;

  const orderedImages = cover
    ? [cover, ...images.filter((img) => img.id !== cover.id)]
    : [];

  const finalCoverUrl = cover?.image_url || extractCoverUrl(listing);

  const normalizedType = normalizeListingType(listing.type);
  const route = getListingRoute(normalizedType);

  const city =
    typeof listing.city === "string"
      ? listing.city
      : listing.cities?.name ?? listing.city?.name ?? undefined;

  // استخراج التفاصيل المخصصة لجميع الأنواع
  const details =
    listing.apartment_details?.[0] || listing.apartment_details ||
    listing.hotel_details?.[0] || listing.hotel_details ||
    listing.event_details?.[0] || listing.event_details ||
    listing.experience_details?.[0] || listing.experience_details ||
    listing.camp_details?.[0] || listing.camp_details ||
    listing.car_details?.[0] || listing.car_details || {};

  return {
    id: String(listing.id),
    type: normalizedType,
    title: listing.title || "Untitled Listing",
    city,
    description: listing.description || "",
    price: Number(listing.price ?? 0),
    currency: listing.currency || "MAD",
    status: listing.status ?? (listing.is_published ? "approved" : "pending"),
    is_published: Boolean(listing.is_published),
    rejectionReason: listing.rejection_reason || listing.rejectionReason || null,
    image_url: finalCoverUrl,
    images: orderedImages,
    listing_images: orderedImages,
    rating: Number(listing.rating ?? 0),
    reviews_count: Number(listing.reviews_count ?? 0),
    href: `${route}/${listing.id}`,
    priceLabel: priceLabels[normalizedType] ?? "",
    details,
    meta: undefined,
  };
}

export function listingsToListingItems(
  listings: (ListingWithImages | any)[],
): ListingItem[] {
  return (listings || []).map(listingToListingItem);
}