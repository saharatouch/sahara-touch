"use client";

import type { ListingFormData } from "../types";

interface StepBasicInfoProps {
  data: ListingFormData;
  onChange: (values: Partial<ListingFormData>) => void;
}

export default function StepBasicInfo({
  data,
  onChange,
}: StepBasicInfoProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">
          Basic Information
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Tell travelers about your service.
        </p>
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Title
        </label>

        <input
          value={data.title}
          onChange={(e) =>
            onChange({ title: e.target.value })
          }
          className="w-full rounded-xl border p-3"
          placeholder="Amazing Desert Camp..."
        />
      </div>

      <div>
        <label className="mb-2 block font-medium">
          City
        </label>

        <input
          value={data.city}
          onChange={(e) =>
            onChange({ city: e.target.value })
          }
          className="w-full rounded-xl border p-3"
          placeholder="Laayoune"
        />
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Price (MAD)
        </label>

        <input
          type="number"
          value={data.price}
          onChange={(e) =>
            onChange({
              price: Number(e.target.value),
            })
          }
          className="w-full rounded-xl border p-3"
        />
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Description
        </label>

        <textarea
          rows={6}
          value={data.description}
          onChange={(e) =>
            onChange({
              description: e.target.value,
            })
          }
          className="w-full rounded-xl border p-3"
        />
      </div>
    </div>
  );
}