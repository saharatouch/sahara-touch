"use client";

import { Banknote, Info } from "lucide-react";

import type { ListingFormData } from "../types";

interface StepPricingProps {
  data: ListingFormData;
  onChange: (
    values: Partial<ListingFormData>
  ) => void;
}

export default function StepPricing({
  data,
  onChange,
}: StepPricingProps) {
  const price = data.price || 0;

  return (
    <section className="space-y-8">
      {/* Header */}

      <div>
        <span className="text-sm font-semibold uppercase tracking-wider text-[#C9956B]">
          Step 6
        </span>

        <h2 className="mt-2 text-3xl font-bold text-[#111827]">
          Set your pricing
        </h2>

        <p className="mt-2 max-w-2xl text-gray-500">
          Choose the price travelers will see
          when they view your listing.
        </p>
      </div>

      {/* Main pricing card */}

      <div className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8">
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl bg-[#FBF7F2]">
            <Banknote className="size-5 text-[#9A6B3F]" />
          </div>

          <div>
            <h3 className="font-semibold text-[#111827]">
              Base price
            </h3>

            <p className="text-sm text-gray-500">
              Your starting price for this
              service.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <label
            htmlFor="listing-price"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Price
          </label>

          <div className="flex overflow-hidden rounded-2xl border border-gray-200 bg-white transition focus-within:border-[#C9956B] focus-within:ring-4 focus-within:ring-[#C9956B]/10">
            <div className="flex min-w-[76px] items-center justify-center border-r border-gray-200 bg-gray-50 px-4 text-sm font-bold text-gray-600">
              MAD
            </div>

            <input
              id="listing-price"
              type="number"
              min="0"
              step="0.01"
              value={price}
              onChange={(event) => {
                const value =
                  event.target.value === ""
                    ? 0
                    : Number(event.target.value);

                onChange({
                  price: Math.max(0, value),
                });
              }}
              placeholder="0.00"
              className="min-w-0 flex-1 p-5 text-2xl font-semibold text-[#111827] outline-none"
            />
          </div>

          <p className="mt-2 text-sm text-gray-500">
            Enter the amount in Moroccan dirhams.
          </p>
        </div>
      </div>

      {/* Price preview */}

      <div className="rounded-3xl border border-[#E9DCCF] bg-[#FBF7F2] p-6">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 size-5 shrink-0 text-[#9A6B3F]" />

          <div>
            <h3 className="font-semibold text-[#111827]">
              Traveler price preview
            </h3>

            <p className="mt-1 text-sm leading-6 text-gray-600">
              Travelers will see your base
              price as:
            </p>

            <div className="mt-4 text-3xl font-bold text-[#9A6B3F]">
              {price.toLocaleString("en-US")} MAD
            </div>
          </div>
        </div>
      </div>

      {/* Pricing tips */}

      <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
        <h3 className="font-semibold text-[#111827]">
          Pricing tips
        </h3>

        <ul className="mt-3 space-y-2 text-sm leading-6 text-gray-600">
          <li>
            • Compare your price with similar
            services in your city.
          </li>

          <li>
            • Use clear and competitive pricing.
          </li>

          <li>
            • Make sure your price matches what
            is actually included in the service.
          </li>
        </ul>
      </div>
    </section>
  );
}
