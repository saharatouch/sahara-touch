import {
  getListingStatusClasses,
  getListingStatusLabel,
} from "./listingHelpers";

import type { ListingStatus } from "./types";

interface ListingStatusBadgeProps {
  status: ListingStatus;
}

export default function ListingStatusBadge({
  status,
}: ListingStatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${getListingStatusClasses(
        status
      )}`}
    >
      <span className="mr-1.5 size-1.5 rounded-full bg-current" />

      {getListingStatusLabel(status)}
    </span>
  );
}