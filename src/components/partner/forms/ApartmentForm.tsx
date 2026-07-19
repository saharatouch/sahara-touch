"use client";

type ApartmentFormData = {
  bedrooms: number;
  bathrooms: number;
  guests: number;
  wifi: boolean;
  parking: boolean;
  kitchen: boolean;
  airConditioning: boolean;
  tv: boolean;
  washingMachine: boolean;
};

type Props = {
  data: ApartmentFormData;
  onChange: (data: ApartmentFormData) => void;
};

export default function ApartmentForm({ data, onChange }: Props) {
  function toggle(field: keyof ApartmentFormData) {
    onChange({ ...data, [field]: !data[field] });
  }

  function set(field: keyof ApartmentFormData, value: number) {
    onChange({ ...data, [field]: value });
  }

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Apartment Details</h3>

      <div className="grid gap-4 sm:grid-cols-3">
        {(["bedrooms", "bathrooms", "guests"] as const).map((field) => (
          <div key={field}>
            <label className="mb-2 block text-sm font-medium capitalize">
              {field}
            </label>
            <input
              type="number"
              min={1}
              max={20}
              value={data[field]}
              onChange={(e) => set(field, Number(e.target.value))}
              className="w-full rounded-xl border p-3 outline-none focus:border-[#C9A96E]"
            />
          </div>
        ))}
      </div>

      <h4 className="text-sm font-semibold">Amenities</h4>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {([
          { key: "wifi", label: "WiFi" },
          { key: "parking", label: "Parking" },
          { key: "kitchen", label: "Kitchen" },
          { key: "airConditioning", label: "Air Conditioning" },
          { key: "tv", label: "TV" },
          { key: "washingMachine", label: "Washing Machine" },
        ] as const).map(({ key, label }) => (
          <label
            key={key}
            className="flex cursor-pointer items-center gap-3 rounded-xl border p-4"
          >
            <input
              type="checkbox"
              checked={data[key] as boolean}
              onChange={() => toggle(key)}
              className="accent-[#C9A96E]"
            />
            <span className="text-sm font-medium">{label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
