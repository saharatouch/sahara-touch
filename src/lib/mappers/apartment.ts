export function mapListingToApartment(listing: any) {
  const details = Array.isArray(listing.apartment_details)
    ? listing.apartment_details[0] ?? {}
    : listing.apartment_details ?? {};

  const images = Array.isArray(listing.listing_images)
    ? listing.listing_images
    : [];

  const sortedImages = [...images].sort(
    (a, b) => (a.sort_order ?? 999) - (b.sort_order ?? 999)
  );

  const cover =
    sortedImages.find((img: any) => img.is_cover) ??
    sortedImages[0];

  return {
    id: listing.id,
    slug: listing.slug,

    title: listing.title,
    description: listing.description,

    city: listing.cities?.name ?? "",

    price: Number(listing.price ?? 0),
    currency: listing.currency ?? "MAD",

    bedrooms: details.bedrooms ?? 0,
    bathrooms: details.bathrooms ?? 0,
    guests: details.guests ?? 1,

    image_url: cover?.image_url ?? "/images/placeholder.jpg",

    image_url_2: sortedImages[1]?.image_url ?? null,
    image_url_3: sortedImages[2]?.image_url ?? null,
    image_url_4: sortedImages[3]?.image_url ?? null,

    images: sortedImages,

    rating: Number(listing.rating ?? 0),
    reviews_count: Number(listing.reviews_count ?? 0),

    wifi: details.wifi ?? false,
    parking: details.parking ?? false,
    kitchen: details.kitchen ?? false,
    air_conditioning: details.air_conditioning ?? false,
    tv: details.tv ?? false,
    washing_machine: details.washing_machine ?? false,

    latitude: listing.latitude,
    longitude: listing.longitude,

    is_featured: listing.is_featured,
    is_published: listing.is_published,

    created_at: listing.created_at,
    updated_at: listing.updated_at,
  };
}