"use client";

import {
  Building2,
  Car,
  Tent,
  Compass,
  Ticket,
  Route,
  Check,
} from "lucide-react";
import type { ListingType } from "@/types/listing";

interface StepServiceProps {
  value: ListingType;
  onChange: (value: ListingType) => void;
}

const services: {
  value: ListingType;
  label: string;
  description: string;
  capacityHint: string;
  icon: typeof Building2;
}[] = [
  {
    value: "apartment",
    label: "Stay / Apartment",
    description:
      "Apartments, holiday homes and private stays.",
    capacityHint: "Unit count (total_units)",
    icon: Building2,
  },
  {
    value: "car",
    label: "Car",
    description:
      "Cars and vehicles available for rent.",
    capacityHint: "Fleet unit count (total_units)",
    icon: Car,
  },
  {
    value: "camp",
    label: "Desert Camp",
    description:
      "Desert camps and unique accommodation.",
    capacityHint: "Open availability",
    icon: Tent,
  },
  {
    value: "tour",
    label: "Tour",
    description:
      "Tours, excursions and local experiences.",
    capacityHint: "Open availability",
    icon: Compass,
  },
  {
    value: "event",
    label: "Event",
    description:
      "Events, activities and local entertainment.",
    capacityHint: "Ticket limit or open entry",
    icon: Ticket,
  },
  {
    value: "transfer",
    label: "Transfer",
    description:
      "Airport, city and private transfers.",
    capacityHint: "Open availability",
    icon: Route,
  },
];

export default function StepService({
  value,
  onChange,
}: StepServiceProps) {
  return (
    <section className="space-y-8">
      <div>
        <span className="text-sm font-semibold uppercase tracking-wider text-[#C9956B]">
          Step 1
        </span>

        <h2 className="mt-2 text-3xl font-bold text-[#111827]">
          What do you offer?
        </h2>

        <p className="mt-2 text-gray-500">
          Choose the type of service you want to
          publish on Sahara Touch.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {services.map((service) => {
          const selected = value === service.value;
          const Icon = service.icon;

          return (
            <button
              key={service.value}
              type="button"
              onClick={() => onChange(service.value)}
              className={`group rounded-2xl border p-6 text-left transition-all duration-200 ${
                selected
                  ? "border-[#C9956B] bg-[#C9956B] text-white shadow-lg"
                  : "border-gray-200 bg-white hover:border-[#C9956B] hover:shadow-md"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`flex size-11 items-center justify-center rounded-xl transition ${
                    selected
                      ? "bg-white/20 text-white"
                      : "bg-[#FAF8F5] text-[#0F3040] group-hover:bg-[#FBF7F2]"
                  }`}
                >
                  <Icon className="size-5" />
                </div>

                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    selected
                      ? "bg-white/20 text-white"
                      : "bg-[#FAF8F5] text-[#0F3040]/75"
                  }`}
                >
                  {selected && <Check className="size-3" />}
                  {service.capacityHint}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold">
                {service.label}
              </h3>

              <p
                className={`mt-1.5 text-sm leading-6 ${
                  selected ? "text-white/85" : "text-gray-500"
                }`}
              >
                {service.description}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}