import type {
  ListingFilter,
  ListingStatus,
  ListingTypeMeta,
  PartnerListing,
} from "./types";

export const LISTING_TYPES: ListingTypeMeta[] = [
  {
    label: "Stay",
    shortLabel: "Stay",
    icon: "🏠",
    href: "/stay",
  },
  {
    label: "Cars",
    shortLabel: "Cars",
    icon: "🚗",
    href: "/cars",
  },
  {
    label: "Camps",
    shortLabel: "Camps",
    icon: "🏕️",
    href: "/camps",
  },
  {
    label: "Tours",
    shortLabel: "Tours",
    icon: "🏜️",
    href: "/tours",
  },
  {
    label: "Transfers",
    shortLabel: "Transfers",
    icon: "🚐",
    href: "/transfers",
  },
  {
    label: "Events",
    shortLabel: "Events",
    icon: "🎫",
    href: "/events",
  },
];

export function getListingTypeMeta(
  type: PartnerListing["type"]
): ListingTypeMeta {
  switch (type) {
    case "apartment":
      return {
        label: "Stay",
        shortLabel: "Stay",
        icon: "🏠",
        href: "/stay",
      };

    case "car":
      return {
        label: "Car",
        shortLabel: "Car",
        icon: "🚗",
        href: "/cars",
      };

    case "camp":
      return {
        label: "Camp",
        shortLabel: "Camp",
        icon: "🏕️",
        href: "/camps",
      };

    case "tour":
      return {
        label: "Tour",
        shortLabel: "Tour",
        icon: "🏜️",
        href: "/tours",
      };

    case "transfer":
      return {
        label: "Transfer",
        shortLabel: "Transfer",
        icon: "🚐",
        href: "/transfers",
      };

    case "event":
      return {
        label: "Event",
        shortLabel: "Event",
        icon: "🎫",
        href: "/events",
      };

    default:
      return {
        label: "Listing",
        shortLabel: "Listing",
        icon: "📍",
        href: "/",
      };
  }
}

export function getListingStatus(
  listing: PartnerListing
): ListingStatus {
  if (listing.is_published) {
    return "published";
  }

  return "pending";
}

export function getListingStatusLabel(
  status: ListingStatus
): string {
  switch (status) {
    case "published":
      return "Published";

    case "pending":
      return "Pending review";

    case "rejected":
      return "Rejected";

    case "draft":
      return "Draft";

    default:
      return "Pending review";
  }
}

export function getListingStatusClasses(
  status: ListingStatus
): string {
  switch (status) {
    case "published":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";

    case "pending":
      return "border-amber-200 bg-amber-50 text-amber-700";

    case "rejected":
      return "border-red-200 bg-red-50 text-red-700";

    case "draft":
      return "border-gray-200 bg-gray-50 text-gray-600";

    default:
      return "border-gray-200 bg-gray-50 text-gray-600";
  }
}

export function formatPrice(
  price: number,
  currency = "MAD"
): string {
  return `${price.toLocaleString("en-US")} ${currency}`;
}

export function formatListingDate(
  date: string
): string {
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export function filterListings(
  listings: PartnerListing[],
  filter: ListingFilter
): PartnerListing[] {
  if (filter === "all") {
    return listings;
  }

  return listings.filter(
    (listing) => listing.type === filter
  );
}