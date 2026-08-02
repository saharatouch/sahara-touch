export const ROUTES = {
  HOME: "/",
  STAYS: "/apartments",
  CARS: "/cars",
  CAMPS: "/camps",
  EXPERIENCES: "/search?service=tours",
  EVENTS: "/events",
  TRANSFERS: "/transport",
  PARTNER: "/partner/dashboard",
  LOGIN: "/login",
  REGISTER: "/register",
} as const;

const listingRoutes = {
  apartment: ROUTES.STAYS,
  car: ROUTES.CARS,
  camp: ROUTES.CAMPS,
  event: ROUTES.EVENTS,
  tour: "/search?service=tours",
  transfer: ROUTES.TRANSFERS,
} as const;

export function getListingRoute(type: string): string {
  return (
    listingRoutes[type as keyof typeof listingRoutes] ?? "/"
  );
}
