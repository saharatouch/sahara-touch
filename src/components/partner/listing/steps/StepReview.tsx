"use client";

import {
  Check,
  ImageIcon,
  MapPin,
  Sparkles,
  Tag,
} from "lucide-react";

import type { ListingFormData } from "../types";

interface StepReviewProps {
  data: ListingFormData;
}

const TYPE_LABELS: Record<
  ListingFormData["type"],
  string
> = {
  apartment: "Apartment",
  car: "Car",
  camp: "Desert Camp",
  tour: "Tour",
  event: "Event",
  transfer: "Transfer",
};

export default function StepReview({
  data,
}: StepReviewProps) {
  const coverImage =
    data.images.find(
      (image) => image.isCover
    ) ?? data.images[0];

  const availableDays =
    Object.entries(data.availability).filter(
      ([, day]) => day.enabled
    ).length;

  return (
    <section className="space-y-8">
      {/* Header */}

      <div>
        <span className="text-sm font-semibold uppercase tracking-wider text-[#C9956B]">
          Step 7
        </span>

        <h2 className="mt-2 text-3xl font-bold text-[#111827]">
          Review your listing
        </h2>

        <p className="mt-2 max-w-2xl text-gray-500">
          Everything looks good? Review the
          information below before publishing
          your service.
        </p>
      </div>

      {/* Preview */}

      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white">
        {/* Cover */}

        <div className="relative aspect-[16/7] overflow-hidden bg-gray-100">
          {coverImage ? (
            <img
              src={coverImage.imageUrl}
              alt={
                coverImage.altText ||
                data.title ||
                "Listing cover"
              }
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <div className="text-center text-gray-400">
                <ImageIcon className="mx-auto size-10" />

                <p className="mt-2 text-sm">
                  No cover photo
                </p>
              </div>
            </div>
          )}

          <div className="absolute left-5 top-5 rounded-full bg-black/75 px-4 py-2 text-xs font-semibold text-white backdrop-blur">
            {TYPE_LABELS[data.type]}
          </div>
        </div>

        {/* Main information */}

        <div className="space-y-6 p-6 md:p-8">
          <div>
            <h3 className="text-2xl font-bold text-[#111827]">
              {data.title ||
                "Untitled listing"}
            </h3>

            <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
              <MapPin className="size-4" />

              <span>
                {data.address ||
                  "Address not provided"}
              </span>
            </div>
          </div>

          {/* Description */}

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-400">
              Description
            </h4>

            <p className="mt-2 whitespace-pre-line text-sm leading-7 text-gray-600">
              {data.description ||
                "No description provided."}
            </p>
          </div>

          {/* Price */}

          <div className="rounded-2xl bg-[#FBF7F2] p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-white">
                <Tag className="size-5 text-[#9A6B3F]" />
              </div>

              <div>
                <p className="text-xs font-medium text-gray-500">
                  Starting price
                </p>

                <p className="text-xl font-bold text-[#111827]">
                  {data.price > 0
                    ? `${data.price.toLocaleString(
                        "en-US"
                      )} MAD`
                    : "Not set"}
                </p>
              </div>
            </div>
          </div>

          {/* Details */}

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-400">
              Service details
            </h4>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {data.type ===
                "apartment" ||
              data.type === "camp" ? (
                <>
                  <ReviewItem
                    label="Guests"
                    value={String(
                      data.guests
                    )}
                  />

                  <ReviewItem
                    label="Bedrooms"
                    value={String(
                      data.bedrooms
                    )}
                  />

                  <ReviewItem
                    label="Bathrooms"
                    value={String(
                      data.bathrooms
                    )}
                  />
                </>
              ) : null}

              {data.type === "car" ? (
                <>
                  <ReviewItem
                    label="Vehicle"
                    value={`${data.brand} ${data.model}`}
                  />

                  <ReviewItem
                    label="Year"
                    value={
                      data.year
                        ? String(data.year)
                        : "Not set"
                    }
                  />

                  <ReviewItem
                    label="Seats"
                    value={String(
                      data.seats
                    )}
                  />

                  <ReviewItem
                    label="Transmission"
                    value={
                      data.transmission ||
                      "Not set"
                    }
                  />

                  <ReviewItem
                    label="Fuel"
                    value={
                      data.fuel ||
                      "Not set"
                    }
                  />
                </>
              ) : null}

              {data.type === "tour" ||
              data.type === "transfer" ||
              data.type === "event" ? (
                <>
                  <ReviewItem
                    label="Duration"
                    value={
                      data.duration ||
                      "Not set"
                    }
                  />

                  <ReviewItem
                    label="Group size"
                    value={String(
                      data.groupSize
                    )}
                  />
                </>
              ) : null}
            </div>
          </div>

          {/* Amenities */}

          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-[#C9956B]" />

              <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-400">
                Features & amenities
              </h4>
            </div>

            {data.amenities.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {data.amenities.map(
                  (amenity) => (
                    <span
                      key={amenity}
                      className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700"
                    >
                      {amenity}
                    </span>
                  )
                )}
              </div>
            ) : (
              <p className="mt-3 text-sm text-gray-500">
                No amenities selected.
              </p>
            )}
          </div>

          {/* Photos */}

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-400">
              Photos
            </h4>

            <div className="mt-4 flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-gray-100">
                <ImageIcon className="size-5 text-gray-600" />
              </div>

              <div>
                <p className="text-sm font-semibold">
                  {data.images.length}{" "}
                  {data.images.length === 1
                    ? "photo"
                    : "photos"}
                </p>

                <p className="text-xs text-gray-500">
                  Your cover photo will be
                  displayed first.
                </p>
              </div>
            </div>
          </div>

          {/* Availability */}

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-400">
              Availability
            </h4>

            <div className="mt-4 rounded-2xl border border-gray-100 bg-gray-50 p-5">
              <p className="text-sm font-semibold text-[#111827]">
                {availableDays} days
                available per week
              </p>

              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {Object.entries(
                  data.availability
                ).map(
                  ([day, schedule]) => (
                    <div
                      key={day}
                      className="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm"
                    >
                      <span className="capitalize text-gray-600">
                        {day}
                      </span>

                      {schedule.enabled ? (
                        <span className="font-medium text-[#9A6B3F]">
                          {schedule.from} —{" "}
                          {schedule.to}
                        </span>
                      ) : (
                        <span className="text-gray-400">
                          Closed
                        </span>
                      )}
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ready message */}

      <div className="flex items-start gap-3 rounded-2xl border border-[#E9DCCF] bg-[#FBF7F2] p-5">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#C9956B] text-white">
          <Check className="size-5" />
        </div>

        <div>
          <h3 className="font-semibold text-[#111827]">
            Ready to publish
          </h3>

          <p className="mt-1 text-sm leading-6 text-gray-600">
            Your listing contains the main
            information travelers need. After
            publishing, it can be submitted for
            review.
          </p>
        </div>
      </div>
    </section>
  );
}

function ReviewItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3">
      <p className="text-xs text-gray-400">
        {label}
      </p>

      <p className="mt-1 text-sm font-semibold text-[#111827]">
        {value || "Not set"}
      </p>
    </div>
  );
}