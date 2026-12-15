export const ROUTES = {
  HOME: "/",
  STAYS: "/apartments",
  CARS: "/cars",
  CAMPS: "/camps",
  EXPERIENCES: "/experiences",
  EVENTS: "/events",
  TRANSFERS: "/transport",
  AIR_TRANSPORT: "/air-transport",
  PARTNER: "/partner/dashboard",
  LOGIN: "/login",
  REGISTER: "/register",
} as const;

const listingRoutes = {
  apartment: ROUTES.STAYS,
  car: ROUTES.CARS,
  camp: ROUTES.CAMPS,
  event: ROUTES.EVENTS,
  tour: ROUTES.EXPERIENCES,
  transfer: ROUTES.TRANSFERS,
} as const;

export function getListingRoute(type: string): string {
  return (
    listingRoutes[type as keyof typeof listingRoutes] ??
    ROUTES.HOME
  );
}

/**
 * Details URL for a listing.
 *
 * IMPORTANT:
 * We use the Supabase listing UUID here.
 * The details repositories will search by ID.
 */
export function getListingDetailsRoute(
  type: string,
  id: string
): string {
  return `${getListingRoute(type)}/${id}`;
}