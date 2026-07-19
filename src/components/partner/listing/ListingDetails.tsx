"use client";

type ListingDetailsProps = {
  title: string;
  description: string | null;
  city: string;
  type: string;
  price: number;
};

export default function ListingDetails({
  title,
  description,
  city,
  type,
  price,
}: ListingDetailsProps) {
  return (
    <div className="space-y-4">
      <div>
        <span className="rounded-full bg-[#C9A96E] px-3 py-1 text-xs font-semibold text-white">
          {type}
        </span>
      </div>
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="text-muted-foreground">📍 {city}</p>
      <p className="leading-7 text-muted-foreground">
        {description || "No description provided."}
      </p>
      <p className="text-2xl font-bold text-[#C9A96E]">{price} MAD</p>
    </div>
  );
}
