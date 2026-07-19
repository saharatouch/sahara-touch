"use client";

import type { ListingType } from "@/types/listing";

interface StepServiceProps {
  value: ListingType;
  onChange: (value: ListingType) => void;
}

const services: {
  value: ListingType;
  label: string;
  description: string;
}[] = [
  {
    value: "apartment",
    label: "Apartment",
    description: "Rent apartments and holiday homes.",
  },
  {
    value: "car",
    label: "Car",
    description: "Offer cars for rent.",
  },
  {
    value: "camp",
    label: "Camp",
    description: "Desert camps and accommodation.",
  },
  {
    value: "tour",
    label: "Tour",
    description: "Tours and local experiences.",
  },
  {
    value: "event",
    label: "Event",
    description: "Events and activities.",
  },
  {
    value: "transfer",
    label: "Transfer",
    description: "Airport and city transfers.",
  },
];

export default function StepService({
  value,
  onChange,
}: StepServiceProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">
          Choose your service
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Select the type of service you want to publish.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {services.map((service) => (
          <button
            key={service.value}
            type="button"
            onClick={() => onChange(service.value)}
            className={`rounded-2xl border p-5 text-left transition ${
              value === service.value
                ? "border-black bg-black text-white"
                : "hover:border-black"
            }`}
          >
            <h3 className="font-semibold">
              {service.label}
            </h3>

            <p className="mt-2 text-sm opacity-80">
              {service.description}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}