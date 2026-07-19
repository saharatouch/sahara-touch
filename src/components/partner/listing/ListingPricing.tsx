"use client";

type ListingPricingProps = {
  price: number;
  type: string;
};

const priceLabels: Record<string, string> = {
  apartment: "per night",
  car: "per day",
  camp: "per night",
  event: "per person",
  tour: "per person",
  transfer: "per trip",
};

export default function ListingPricing({ price, type }: ListingPricingProps) {
  return (
    <div>
      <h3 className="mb-3 text-lg font-semibold">Pricing</h3>
      <div className="rounded-xl border bg-white p-4">
        <p className="text-2xl font-bold text-[#C9A96E]">
          {price} MAD
          <span className="ml-2 text-sm font-normal text-muted-foreground">
            {priceLabels[type] ?? "per unit"}
          </span>
        </p>
      </div>
    </div>
  );
}
