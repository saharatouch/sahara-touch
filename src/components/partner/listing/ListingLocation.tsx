"use client";

type ListingLocationProps = {
  address: string | null;
  city: string;
};

export default function ListingLocation({
  address,
  city,
}: ListingLocationProps) {
  return (
    <div>
      <h3 className="mb-3 text-lg font-semibold">Location</h3>
      <div className="rounded-xl border bg-white p-4">
        <p className="font-medium">{city}</p>
        {address && (
          <p className="mt-1 text-sm text-muted-foreground">{address}</p>
        )}
      </div>
    </div>
  );
}
