"use client";

type TransportFormData = {
  vehicleType: string;
  seats: number;
};

type Props = {
  data: TransportFormData;
  onChange: (data: TransportFormData) => void;
};

export default function TransportForm({ data, onChange }: Props) {
  function set(field: keyof TransportFormData, value: string | number) {
    onChange({ ...data, [field]: value });
  }

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Transport Details</h3>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium">Vehicle Type</label>
          <select
            value={data.vehicleType}
            onChange={(e) => set("vehicleType", e.target.value)}
            className="w-full rounded-xl border p-3 outline-none focus:border-[#C9A96E]"
          >
            <option value="sedan">Sedan</option>
            <option value="suv">SUV</option>
            <option value="van">Van</option>
            <option value="bus">Bus</option>
            <option value="4x4">4x4</option>
          </select>
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">Seats</label>
          <input
            type="number"
            min={1}
            max={50}
            value={data.seats}
            onChange={(e) => set("seats", Number(e.target.value))}
            className="w-full rounded-xl border p-3 outline-none focus:border-[#C9A96E]"
          />
        </div>
      </div>
    </div>
  );
}
