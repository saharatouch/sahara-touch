"use client";

type CarFormData = {
  brand: string;
  year: string;
  seats: number;
  transmission: string;
  fuel: string;
  gps: boolean;
  bluetooth: boolean;
};

type Props = {
  data: CarFormData;
  onChange: (data: CarFormData) => void;
};

export default function CarForm({ data, onChange }: Props) {
  function set(field: keyof CarFormData, value: string | number | boolean) {
    onChange({ ...data, [field]: value });
  }

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Car Details</h3>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium">Brand</label>
          <input
            type="text"
            value={data.brand}
            onChange={(e) => set("brand", e.target.value)}
            className="w-full rounded-xl border p-3 outline-none focus:border-[#C9A96E]"
            placeholder="e.g. Toyota"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">Year</label>
          <input
            type="text"
            value={data.year}
            onChange={(e) => set("year", e.target.value)}
            className="w-full rounded-xl border p-3 outline-none focus:border-[#C9A96E]"
            placeholder="e.g. 2024"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">Seats</label>
          <input
            type="number"
            min={1}
            max={20}
            value={data.seats}
            onChange={(e) => set("seats", Number(e.target.value))}
            className="w-full rounded-xl border p-3 outline-none focus:border-[#C9A96E]"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">Transmission</label>
          <select
            value={data.transmission}
            onChange={(e) => set("transmission", e.target.value)}
            className="w-full rounded-xl border p-3 outline-none focus:border-[#C9A96E]"
          >
            <option value="automatic">Automatic</option>
            <option value="manual">Manual</option>
          </select>
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">Fuel</label>
          <select
            value={data.fuel}
            onChange={(e) => set("fuel", e.target.value)}
            className="w-full rounded-xl border p-3 outline-none focus:border-[#C9A96E]"
          >
            <option value="gasoline">Gasoline</option>
            <option value="diesel">Diesel</option>
            <option value="hybrid">Hybrid</option>
            <option value="electric">Electric</option>
          </select>
        </div>
      </div>

      <h4 className="text-sm font-semibold">Features</h4>
      <div className="grid gap-3 sm:grid-cols-2">
        {([
          { key: "gps", label: "GPS" },
          { key: "bluetooth", label: "Bluetooth" },
        ] as const).map(({ key, label }) => (
          <label
            key={key}
            className="flex cursor-pointer items-center gap-3 rounded-xl border p-4"
          >
            <input
              type="checkbox"
              checked={data[key] as boolean}
              onChange={() => set(key, !data[key])}
              className="accent-[#C9A96E]"
            />
            <span className="text-sm font-medium">{label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
