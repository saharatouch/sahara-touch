export const listingRoutes = {
  apartment: "/apartments",
  car: "/cars",
  camp: "/camps",
  event: "/events",
  tour: "/tours",
  transfer: "/transfers",
} as const;

export function getListingRoute(type: string) {
  return (
    listingRoutes[type as keyof typeof listingRoutes] ?? "/"
  );
}