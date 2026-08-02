"use client";

interface Props {
  price: number;
  onChange: (price: number) => void;
}

export default function StepPricing({
  price,
  onChange,
}: Props) {
  return (
    <div className="space-y-6">

      <h2 className="text-2xl font-bold">
        Pricing
      </h2>

      <input
        type="number"
        value={price}
        onChange={(e) =>
          onChange(Number(e.target.value))
        }
        placeholder="Price"
        className="w-full rounded-xl border p-3"
      />

      <select className="w-full rounded-xl border p-3">
        <option>Per Night</option>
        <option>Per Day</option>
        <option>Per Person</option>
        <option>Per Tour</option>
      </select>

    </div>
  );
}