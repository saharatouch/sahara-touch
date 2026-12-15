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
    <section className="space-y-8">
      {/* Header */}
      <div>
        <span className="text-sm font-semibold uppercase tracking-wider text-[#C9956B]">
          Step 2
        </span>

        <h2 className="mt-2 text-3xl font-bold text-[#111827]">
          Basic information
        </h2>

        <p className="mt-2 text-gray-500">
          Tell travelers what makes your service special.
        </p>
      </div>

      {/* Form */}
      <div className="space-y-6">
        {/* Title */}
        <div>
          <label
            htmlFor="listing-title"
            className="mb-2 block text-sm font-semibold text-[#111827]"
          >
            Listing title
          </label>

          <input
            id="listing-title"
            type="text"
            value={data.title}
            onChange={(event) =>
              onChange({
                title: event.target.value,
              })
            }
            placeholder="Beautiful apartment in Laayoune"
            className="w-full rounded-xl border border-gray-200 bg-white p-4 outline-none transition focus:border-[#C9956B] focus:ring-4 focus:ring-[#C9956B]/10"
          />

          <p className="mt-2 text-xs text-gray-500">
            Use a clear title that helps travelers understand your listing.
          </p>
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="listing-description"
            className="mb-2 block text-sm font-semibold text-[#111827]"
          >
            Description
          </label>

          <textarea
            id="listing-description"
            rows={7}
            value={data.description}
            onChange={(event) =>
              onChange({
                description: event.target.value,
              })
            }
            placeholder="Describe your service, what guests can expect, and what makes it special..."
            className="w-full resize-none rounded-xl border border-gray-200 bg-white p-4 outline-none transition focus:border-[#C9956B] focus:ring-4 focus:ring-[#C9956B]/10"
          />

          <div className="mt-2 flex justify-between text-xs text-gray-500">
            <span>Minimum 10 characters</span>
            <span>{data.description.length} characters</span>
          </div>
        </div>
      </div>

      {/* Preview */}
      {(data.title.trim() || data.description.trim()) && (
        <div className="rounded-2xl border border-[#E9DCCF] bg-[#FBF7F2] p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#9A6B3F]">
            Preview
          </p>

          <h3 className="mt-2 text-xl font-bold text-[#111827]">
            {data.title.trim() || "Your listing title"}
          </h3>

          <p className="mt-2 whitespace-pre-line text-sm leading-6 text-gray-600">
            {data.description.trim() || "Your listing description"}
          </p>
        </div>
      )}
    </section>
  );
}