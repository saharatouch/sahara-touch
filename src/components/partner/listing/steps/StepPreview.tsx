"use client";

import type { ListingFormData } from "../types";

interface Props {
  data: ListingFormData;
}

export default function StepPreview({
  data,
}: Props) {
  return (
    <div className="space-y-6">

      <h2 className="text-2xl font-bold">
        Preview
      </h2>

      <div className="rounded-2xl border p-6 space-y-4">

        <p>
          <strong>Type:</strong> {data.type}
        </p>

        <p>
          <strong>Title:</strong> {data.title}
        </p>

        <p>
          <strong>City:</strong> {data.city}
        </p>

        <p>
          <strong>Address:</strong> {data.address}
        </p>

        <p>
          <strong>Price:</strong> {data.price} MAD
        </p>

        <p>
          <strong>Description:</strong>
        </p>

        <p>{data.description}</p>

      </div>

    </div>
  );
}