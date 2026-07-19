"use client";

type CampFormData = {
  capacity: number;
  breakfast: boolean;
  dinner: boolean;
};

type Props = {
  data: CampFormData;
  onChange: (data: CampFormData) => void;
};

export default function CampForm({ data, onChange }: Props) {
  function set(field: keyof CampFormData, value: number | boolean) {
    onChange({ ...data, [field]: value });
  }

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Camp Details</h3>

      <div>
        <label className="mb-2 block text-sm font-medium">Capacity (guests)</label>
        <input
          type="number"
          min={1}
          max={100}
          value={data.capacity}
          onChange={(e) => set("capacity", Number(e.target.value))}
          className="w-full rounded-xl border p-3 outline-none focus:border-[#C9A96E]"
        />
      </div>

      <h4 className="text-sm font-semibold">Meals</h4>
      <div className="grid gap-3 sm:grid-cols-2">
        {([
          { key: "breakfast", label: "Breakfast Included" },
          { key: "dinner", label: "Dinner Included" },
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
