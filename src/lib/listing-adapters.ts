import type { Listing } from "@/types/listing";
import type { ListingItem } from "@/components/listing/ListingCard";
import { getListingRoute } from "@/lib/routes";

const priceLabels: Record<string, string> = {
  apartment: "/ night",
  car: "/ day",
  camp: "/ night",
  event: "/ person",
  tour: "/ person",
  transfer: "/ trip",
};

export function listingToListingItem(listing: Listing): ListingItem {
  return {
    id: listing.id,
    type: listing.type,
    title: listing.title,
    city: listing.city,
    description: listing.description,
    price: listing.price,
    image_url: listing.image_cover ?? "",
    rating: listing.rating,
    reviews_count: listing.reviews_count,
    href: `${getListingRoute(listing.type)}/${listing.id}`,
    priceLabel: priceLabels[listing.type],
  };
}

export function listingsToListingItems(listings: Listing[]): ListingItem[] {
  return listings.map(listingToListingItem);
}
