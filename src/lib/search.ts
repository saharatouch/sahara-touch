export const SEARCH_SERVICES = [
  { value: "apartments", label: "Apartments" },
  { value: "cars", label: "Cars" },
  { value: "camps", label: "Camps" },
  { value: "events", label: "Events" },
  { value: "tours", label: "Tours" },
  { value: "transfers", label: "Airport Transfer" },
] as const;

export type SearchService = (typeof SEARCH_SERVICES)[number]["value"];

export const DEFAULT_SEARCH_SERVICE: SearchService = "apartments";

export function getServiceLabel(service: string) {
  return (
    SEARCH_SERVICES.find((item) => item.value === service)?.label ?? service
  );
}

export function buildSearchUrl(destination: string, service: SearchService) {
  const params = new URLSearchParams();

  if (destination.trim()) {
    params.set("destination", destination.trim());
  }

  params.set("service", service);

  const query = params.toString();
  return query ? `/search?${query}` : "/search";
}
