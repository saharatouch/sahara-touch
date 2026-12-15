"use client";

import {
  useMemo,
  useState,
  type FormEvent,
} from "react";
import { useRouter } from "next/navigation";

import {
  Check,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from "lucide-react";

import ProgressSteps from "./ProgressSteps";
import { useListingForm } from "./hooks/useListingForm";

import StepService from "./steps/StepService";
import StepBasicInfo from "./steps/StepBasicInfo";
import StepLocation from "./steps/StepLocation";
import StepDetails from "./steps/StepDetails";
import StepImages from "./steps/StepImages";
import StepAvailability from "./steps/StepAvailability";

import {
  publishListing,
  saveListingImages,
} from "@/app/partner/listings/actions";

import type { ListingFormData } from "./types";

interface City {
  id: string;
  name: string;
  region: string | null;
}

interface ListingFormProps {
  cities?: City[];
}

export default function ListingForm({
  cities = [],
}: ListingFormProps) {
  const router = useRouter();
  const form = useListingForm();

  const {
    step,
    totalSteps,
    data,
    update,
    nextStep,
    previousStep,
  } = form;

  const [isPublishing, setIsPublishing] = useState(false);
  const [publishError, setPublishError] = useState<string | null>(null);
  const [publishSuccess, setPublishSuccess] = useState(false);

  const steps = useMemo(
    () => [
      "service",
      "basic",
      "location",
      "details",
      "images",
      "pricing",
      "availability",
      "publish",
    ],
    []
  );

  /*
  |--------------------------------------------------------------------------
  | VALIDATION
  |--------------------------------------------------------------------------
  */

  function isStepValid() {
    switch (step) {
      case 1:
        return Boolean(data.type);

      case 2:
        return (
          data.title.trim().length >= 3 &&
          data.description.trim().length >= 10
        );

      case 3:
        return (
          Boolean(data.cityId) &&
          data.address.trim().length >= 3
        );

      case 4: {
        const isStay =
          data.type === "apartment" || (data.type as string) === "stay";

        if (isStay) {
          return (
            (data.totalUnits ?? 1) >= 1 &&
            (!data.hasGuestLimit || data.guests > 0) &&
            data.bedrooms >= 0 &&
            data.bathrooms >= 0
          );
        }

        if (data.type === "camp") {
          return (
            (!data.hasGuestLimit || data.guests > 0) &&
            data.bedrooms >= 0 &&
            data.bathrooms >= 0
          );
        }

        if (data.type === "car") {
          return (
            (data.totalUnits ?? 1) >= 1 &&
            data.brand.trim().length > 0 &&
            data.model.trim().length > 0 &&
            data.seats > 0 &&
            Boolean(data.transmission) &&
            Boolean(data.fuel)
          );
        }

        if (data.type === "event") {
          return (
            Boolean(data.eventCategory) &&
            Boolean(data.startDate) &&
            (!data.hasTicketLimit || (data.totalTickets ?? 0) > 0)
          );
        }

        if (data.type === "tour" || data.type === "transfer") {
          return (
            data.duration.trim().length > 0 &&
            data.groupSize > 0
          );
        }

        return true;
      }

      case 5:
        return true;

      case 6:
        return data.price > 0;

      case 7:
        return Object.values(data.availability).some(
          (day) => day.enabled
        );

      case 8:
        return (
          data.title.trim().length >= 3 &&
          data.description.trim().length >= 10 &&
          Boolean(data.cityId) &&
          data.address.trim().length >= 3 &&
          data.price > 0
        );

      default:
        return true;
    }
  }

  /*
  |--------------------------------------------------------------------------
  | NEXT
  |--------------------------------------------------------------------------
  */

  function handleNext() {
    setPublishError(null);

    if (!isStepValid()) {
      return;
    }

    nextStep();
  }

  /*
  |--------------------------------------------------------------------------
  | PUBLISH
  |--------------------------------------------------------------------------
  */

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setPublishError(null);
    setPublishSuccess(false);

    if (!isStepValid()) {
      return;
    }

    setIsPublishing(true);

    try {
      const { images, ...listingData } = data;

      const validImages = images.filter(
        (image) =>
          typeof image.imageUrl === "string" &&
          image.imageUrl.trim().length > 0
      );

      const result = await publishListing(listingData);

      if (!result.success || !result.listingId) {
        setPublishError(result.error || "Failed to create listing.");
        return;
      }

      const listingId = result.listingId;

      if (validImages.length > 0) {
        const imageResult = await saveListingImages(
          listingId,
          validImages.map((image, index) => ({
            imageUrl: image.imageUrl.trim(),
            altText:
              image.altText?.trim() || `Listing photo ${index + 1}`,
            isCover: image.isCover,
            sortOrder: index,
          }))
        );

        if (!imageResult.success) {
          setPublishError(
            imageResult.error || "Failed to save listing images."
          );
          return;
        }
      }

      setPublishSuccess(true);

      setTimeout(() => {
        router.push("/partner/listings");
        router.refresh();
      }, 1200);
    } catch (error) {
      console.error("Publish error:", error);
      setPublishError(
        error instanceof Error
          ? error.message
          : "An unexpected error occurred while publishing."
      );
    } finally {
      setIsPublishing(false);
    }
  }

  /*
  |--------------------------------------------------------------------------
  | SERVICE
  |--------------------------------------------------------------------------
  */

  function handleServiceChange(value: ListingFormData["type"]) {
    update({
      type: value,
    });
  }

  /*
  |--------------------------------------------------------------------------
  | RENDER STEP
  |--------------------------------------------------------------------------
  */

  function renderStep() {
    switch (steps[step - 1]) {
      case "service":
        return (
          <StepService
            value={data.type}
            onChange={handleServiceChange}
          />
        );

      case "basic":
        return (
          <StepBasicInfo
            data={data}
            onChange={update}
          />
        );

      case "location":
        return (
          <StepLocation
            data={data}
            cities={cities}
            onChange={update}
          />
        );

      case "details":
        return (
          <StepDetails
            data={data}
            onChange={update}
          />
        );

      case "images":
        return (
          <StepImages
            data={data}
            onChange={update}
          />
        );

      case "pricing":
        return (
          <StepPricing
            data={data}
            onChange={update}
          />
        );

      case "availability":
        return (
          <StepAvailability
            data={data}
            onChange={update}
          />
        );

      case "publish":
        return (
          <StepPublish
            data={data}
            cities={cities}
          />
        );

      default:
        return null;
    }
  }

  /*
  |--------------------------------------------------------------------------
  | UI
  |--------------------------------------------------------------------------
  */

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <ProgressSteps step={step} />

      <div className="mx-auto max-w-5xl">
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-10">
          {renderStep()}
        </div>

        {publishError && (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4">
            <p className="text-sm font-medium text-red-700">
              {publishError}
            </p>
          </div>
        )}

        {publishSuccess && (
          <div className="mt-6 rounded-2xl border border-green-200 bg-green-50 p-4">
            <div className="flex items-start gap-3">
              <Check className="mt-0.5 size-5 shrink-0 text-green-600" />
              <div>
                <p className="font-semibold text-green-800">
                  Listing published successfully
                </p>
                <p className="mt-1 text-sm text-green-700">
                  Redirecting to your dashboard...
                </p>
              </div>
            </div>
          </div>
        )}

        {/* NAVIGATION */}
        <div className="mt-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={previousStep}
            disabled={step === 1 || isPublishing}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="size-4" />
            Back
          </button>

          <div className="text-sm text-gray-500">
            {step} / {totalSteps}
          </div>

          {step < totalSteps ? (
            <button
              type="button"
              onClick={handleNext}
              disabled={!isStepValid() || isPublishing}
              className="inline-flex items-center gap-2 rounded-xl bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Continue
              <ChevronRight className="size-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={!isStepValid() || isPublishing || publishSuccess}
              className="inline-flex items-center gap-2 rounded-xl bg-[#C9956B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#B9855B] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isPublishing ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Publishing...
                </>
              ) : publishSuccess ? (
                <>
                  <Check className="size-4" />
                  Published
                </>
              ) : (
                <>
                  <Check className="size-4" />
                  Publish listing
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </form>
  );
}

/*
|--------------------------------------------------------------------------
| STEP 6 — PRICING
|--------------------------------------------------------------------------
*/

function StepPricing({
  data,
  onChange,
}: {
  data: ListingFormData;
  onChange: (values: Partial<ListingFormData>) => void;
}) {
  return (
    <section className="space-y-8">
      <div>
        <span className="text-sm font-semibold uppercase tracking-wider text-[#C9956B]">
          Step 6
        </span>

        <h2 className="mt-2 text-3xl font-bold text-[#111827]">
          Set your price
        </h2>

        <p className="mt-2 text-gray-500">
          Choose the price travelers will see for your service.
        </p>
      </div>

      <div className="rounded-3xl border border-gray-200 bg-[#FBF7F2] p-6">
        <div className="max-w-xl">
          <label
            htmlFor="listing-price"
            className="mb-3 block text-sm font-semibold text-[#111827]"
          >
            Price per night / service
          </label>

          <div className="relative">
            <input
              id="listing-price"
              type="number"
              min={0}
              step={1}
              value={data.price || ""}
              onChange={(event) =>
                onChange({
                  price: Number(event.target.value) || 0,
                })
              }
              placeholder="500"
              className="w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 pr-20 text-2xl font-bold outline-none transition focus:border-[#C9956B]"
            />

            <span className="absolute right-5 top-1/2 -translate-y-1/2 font-semibold text-gray-500">
              MAD
            </span>
          </div>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Set a competitive price that reflects the quality and value of your service.
          </p>
        </div>
      </div>
    </section>
  );
}

/*
|--------------------------------------------------------------------------
| STEP 8 — PUBLISH
|--------------------------------------------------------------------------
*/

interface StepPublishProps {
  data: ListingFormData;
  cities: City[];
}

function StepPublish({ data, cities }: StepPublishProps) {
  const city = cities.find((item) => item.id === data.cityId);
  const isStay =
    data.type === "apartment" || (data.type as string) === "stay";

  const enabledDays = Object.values(data.availability).filter(
    (day) => day.enabled
  ).length;

  const validImages = data.images.filter(
    (image) =>
      typeof image.imageUrl === "string" &&
      image.imageUrl.trim().length > 0
  );

  return (
    <section className="space-y-8">
      <div>
        <span className="text-sm font-semibold uppercase tracking-wider text-[#C9956B]">
          Step 8
        </span>

        <h2 className="mt-2 text-3xl font-bold text-[#111827]">
          Review & publish
        </h2>

        <p className="mt-2 max-w-2xl text-gray-500">
          Review all your listing information and uploaded photos before publishing.
        </p>
      </div>

      {/* PHOTOS */}
      <div className="rounded-3xl border border-gray-200 bg-white p-6">
        <div className="mb-5">
          <h3 className="text-lg font-semibold text-[#111827]">
            Listing photos
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Photos are optional. Add them to make your listing more attractive.
          </p>
        </div>

        {validImages.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {validImages.map((image, index) => (
              <div
                key={`${image.imageUrl}-${index}`}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50"
              >
                <img
                  src={image.imageUrl}
                  alt={
                    image.altText || `Listing photo ${index + 1}`
                  }
                  className="aspect-[4/3] w-full object-cover"
                />

                {image.isCover && (
                  <div className="border-t border-gray-200 px-3 py-2 text-xs font-semibold text-[#9A6B3F]">
                    Cover photo
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-8 text-center">
            <p className="text-sm text-gray-500">
              No photos added. Photos are optional.
            </p>
          </div>
        )}
      </div>

      {/* INFORMATION */}
      <div className="rounded-3xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-[#111827]">
            Listing information
          </h3>
        </div>

        <div className="divide-y divide-gray-100">
          <SummaryRow
            label="Service"
            value={formatType(data.type)}
          />

          <SummaryRow
            label="Title"
            value={data.title || "Not provided"}
          />

          <SummaryRow
            label="Description"
            value={data.description || "Not provided"}
          />

          <SummaryRow
            label="City"
            value={
              city
                ? `${city.name}${city.region ? ` — ${city.region}` : ""}`
                : "Not selected"
            }
          />

          <SummaryRow
            label="Address"
            value={data.address || "Not provided"}
          />

          <SummaryRow
            label="Price"
            value={
              data.price > 0
                ? `${data.price.toLocaleString("en-US")} MAD`
                : "Not provided"
            }
          />

          {(isStay || data.type === "car") && (
            <SummaryRow
              label="Available units"
              value={`${data.totalUnits || 1} ${
                (data.totalUnits || 1) === 1 ? "unit" : "units"
              }`}
            />
          )}

          {(isStay || data.type === "camp") && (
            <>
              <SummaryRow
                label="Guest limit"
                value={
                  data.hasGuestLimit
                    ? `${data.guests} guests`
                    : "No limit"
                }
              />

              <SummaryRow
                label="Bedrooms"
                value={String(data.bedrooms)}
              />

              <SummaryRow
                label="Bathrooms"
                value={String(data.bathrooms)}
              />

              {isStay && (
                <>
                  <SummaryRow label="Check-in" value="12:00" />
                  <SummaryRow label="Check-out" value="12:00" />
                </>
              )}
            </>
          )}

          {data.type === "car" && (
            <>
              <SummaryRow
                label="Vehicle"
                value={`${data.brand} ${data.model}`}
              />

              <SummaryRow
                label="Year"
                value={data.year ? String(data.year) : "Not provided"}
              />

              <SummaryRow
                label="Seats"
                value={String(data.seats)}
              />

              <SummaryRow
                label="Transmission"
                value={data.transmission || "Not provided"}
              />

              <SummaryRow
                label="Fuel"
                value={data.fuel || "Not provided"}
              />
            </>
          )}

          {data.type === "event" && (
            <>
              <SummaryRow
                label="Category"
                value={data.eventCategory || "Not selected"}
              />
              <SummaryRow
                label="Event date"
                value={
                  data.endDate
                    ? `${data.startDate} → ${data.endDate}`
                    : data.startDate || "Not provided"
                }
              />
              <SummaryRow
                label="Tickets"
                value={
                  data.hasTicketLimit && data.totalTickets
                    ? `${data.totalTickets} tickets (Limited)`
                    : "Unlimited"
                }
              />
            </>
          )}

          {(data.type === "tour" || data.type === "transfer") && (
            <>
              <SummaryRow
                label="Duration"
                value={data.duration || "Not provided"}
              />

              <SummaryRow
                label="Group size"
                value={String(data.groupSize)}
              />
            </>
          )}

          <SummaryRow
            label="Amenities"
            value={`${data.amenities.length} selected`}
          />

          <SummaryRow
            label="Availability"
            value={`${enabledDays} days per week`}
          />

          <SummaryRow
            label="Photos"
            value={`${validImages.length} ${
              validImages.length === 1 ? "photo" : "photos"
            }`}
          />

          <SummaryRow
            label="Map location"
            value={data.hasMapLocation ? "Added" : "Not added"}
          />
        </div>
      </div>

      {/* CONFIRMATION */}
      <div className="rounded-2xl border border-[#E9DCCF] bg-[#FBF7F2] p-5">
        <div className="flex gap-3">
          <Check className="mt-0.5 size-5 shrink-0 text-[#9A6B3F]" />
          <div>
            <h3 className="font-semibold text-[#111827]">
              Ready to publish
            </h3>
            <p className="mt-1 text-sm leading-6 text-gray-600">
              Please make sure all the information is correct before publishing your listing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/*
|--------------------------------------------------------------------------
| SUMMARY ROW
|--------------------------------------------------------------------------
*/

function SummaryRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-col gap-1 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-sm font-semibold text-[#111827] sm:max-w-[70%] sm:text-right">
        {value}
      </span>
    </div>
  );
}

/*
|--------------------------------------------------------------------------
| FORMAT TYPE
|--------------------------------------------------------------------------
*/

function formatType(type: ListingFormData["type"]) {
  const labels: Record<string, string> = {
    apartment: "Apartment",
    stay: "Stay",
    car: "Car",
    camp: "Desert Camp",
    tour: "Tour",
    event: "Event",
    transfer: "Transfer",
  };

  return labels[type] ?? type;
}