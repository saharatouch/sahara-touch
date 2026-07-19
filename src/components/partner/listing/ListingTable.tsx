"use client";

import ListingBadge from "@/components/listing/ListingBadge";
import type { Listing } from "@/types/listing";

type ListingTableProps = {
  listings: Listing[];
};

export default function ListingTable({ listings }: ListingTableProps) {
  if (listings.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#C9A96E]/50 p-12 text-center">
        <p className="text-lg font-semibold">No listings yet</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Create your first listing to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border bg-white">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b bg-muted/50">
            <th className="px-4 py-3 font-medium">Title</th>
            <th className="px-4 py-3 font-medium">Type</th>
            <th className="px-4 py-3 font-medium">City</th>
            <th className="px-4 py-3 font-medium">Price</th>
            <th className="px-4 py-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {listings.map((listing) => (
            <tr key={listing.id} className="hover:bg-muted/30">
              <td className="px-4 py-3 font-medium">{listing.title}</td>
              <td className="px-4 py-3">
                <ListingBadge type={listing.type} />
              </td>
              <td className="px-4 py-3 text-muted-foreground">{listing.city}</td>
              <td className="px-4 py-3 font-semibold text-[#C9A96E]">
                {listing.price} MAD
              </td>
              <td className="px-4 py-3">
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    listing.published
                      ? "bg-green-100 text-green-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {listing.published ? "Published" : "Draft"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
