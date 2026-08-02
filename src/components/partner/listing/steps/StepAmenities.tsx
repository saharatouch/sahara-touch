"use client";

interface Props {
  amenities: string[];
  onChange: (amenities: string[]) => void;
}

const items = [
  "WiFi",
  "Parking",
  "Air Conditioning",
  "Breakfast",
  "Pool",
  "Restaurant",
  "Guide",
  "Airport Pickup",
];

export default function StepAmenities({
  amenities,
  onChange,
}: Props) {
  function toggle(item: string) {
    if (amenities.includes(item)) {
      onChange(amenities.filter((a) => a !== item));
    } else {
      onChange([...amenities, item]);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">
          Amenities
        </h2>

        <p className="text-gray-500">
          Select everything you offer.
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {items.map((item) => (
          <label
            key={item}
            className="flex items-center gap-3 rounded-xl border p-4 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={amenities.includes(item)}
              onChange={() => toggle(item)}
            />

            {item}
          </label>
        ))}
      </div>
    </div>
  );
}