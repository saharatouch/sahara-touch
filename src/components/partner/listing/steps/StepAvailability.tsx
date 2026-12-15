"use client";

import {
  CalendarCheck,
  Clock3,
  Info,
} from "lucide-react";

import type {
  ListingAvailability,
  ListingFormData,
} from "../types";

interface StepAvailabilityProps {
  data: ListingFormData;

  onChange: (
    values: Partial<ListingFormData>
  ) => void;
}

const DAYS = [
  {
    key: "monday",
    label: "Monday",
  },
  {
    key: "tuesday",
    label: "Tuesday",
  },
  {
    key: "wednesday",
    label: "Wednesday",
  },
  {
    key: "thursday",
    label: "Thursday",
  },
  {
    key: "friday",
    label: "Friday",
  },
  {
    key: "saturday",
    label: "Saturday",
  },
  {
    key: "sunday",
    label: "Sunday",
  },
] as const;

type DayKey =
  (typeof DAYS)[number]["key"];

export default function StepAvailability({
  data,
  onChange,
}: StepAvailabilityProps) {
  const availability =
    data.availability;

  function updateDay(
    day: DayKey,
    values: Partial<
      ListingAvailability[DayKey]
    >
  ) {
    onChange({
      availability: {
        ...availability,

        [day]: {
          ...availability[day],
          ...values,
        },
      },
    });
  }

  function copyMondayToAll() {
    const monday =
      availability.monday;

    const updated = {
      ...availability,

      monday: {
        ...monday,
      },

      tuesday: {
        ...availability.tuesday,
        ...monday,
      },

      wednesday: {
        ...availability.wednesday,
        ...monday,
      },

      thursday: {
        ...availability.thursday,
        ...monday,
      },

      friday: {
        ...availability.friday,
        ...monday,
      },

      saturday: {
        ...availability.saturday,
        ...monday,
      },

      sunday: {
        ...availability.sunday,
        ...monday,
      },
    };

    onChange({
      availability: updated,
    });
  }

 function isInvalid(day: DayKey) { 
const current = availability[day];
 if (!current.enabled)
 { return false; } 
return current.from > current.to; 
}

  const enabledDays =
    DAYS.filter(
      (day) =>
        availability[day.key]
          .enabled
    ).length;

  return (
    <section className="space-y-8">
      {/* Header */}

      <div>
        <span className="text-sm font-semibold uppercase tracking-wider text-[#C9956B]">
          Step 7
        </span>

        <h2 className="mt-2 text-3xl font-bold text-[#111827]">
          Set your availability
        </h2>

        <p className="mt-2 max-w-2xl text-gray-500">
          Tell travelers when your service
          is available for bookings.
        </p>
      </div>

      {/* Information */}

      <div className="flex items-start gap-3 rounded-2xl border border-[#E9DCCF] bg-[#FBF7F2] p-5">
        <Info className="mt-0.5 size-5 shrink-0 text-[#9A6B3F]" />

        <div>
          <h3 className="font-semibold text-[#111827]">
            Availability overview
          </h3>

          <p className="mt-1 text-sm leading-6 text-gray-600">
            Select the days and hours when
            travelers can request or book
            your service.
          </p>
        </div>
      </div>

      {/* Summary */}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-gray-100">
              <CalendarCheck className="size-5 text-gray-700" />
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Available days
              </p>

              <p className="text-xl font-bold">
                {enabledDays} / 7
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-gray-100">
              <Clock3 className="size-5 text-gray-700" />
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Schedule
              </p>

              <p className="text-xl font-bold">
                Weekly
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Schedule */}

      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 px-6 py-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-semibold text-[#111827]">
                Weekly schedule
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Choose your opening hours for
                each day.
              </p>
            </div>

            <button
              type="button"
              onClick={
                copyMondayToAll
              }
              className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold transition hover:bg-gray-50"
            >
              Copy Monday to all
            </button>
          </div>
        </div>

        <div className="divide-y divide-gray-100">
          {DAYS.map((day) => {
            const current =
              availability[
                day.key
              ];

            const invalid =
              isInvalid(day.key);

            return (
              <div
                key={day.key}
                className="p-5 md:p-6"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  {/* Day */}

                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={
                        current.enabled
                      }
                      aria-label={`Toggle ${day.label}`}
                      onClick={() =>
                        updateDay(
                          day.key,
                          {
                            enabled:
                              !current.enabled,
                          }
                        )
                      }
                      className={`relative h-7 w-12 rounded-full transition ${
                        current.enabled
                          ? "bg-[#C9956B]"
                          : "bg-gray-200"
                      }`}
                    >
                      <span
                        className={`absolute top-1 size-5 rounded-full bg-white shadow-sm transition ${
                          current.enabled
                            ? "left-6"
                            : "left-1"
                        }`}
                      />
                    </button>

                    <div>
                      <p className="font-semibold text-[#111827]">
                        {day.label}
                      </p>

                      <p className="text-xs text-gray-500">
                        {current.enabled
                          ? "Available"
                          : "Unavailable"}
                      </p>
                    </div>
                  </div>

                  {/* Time */}

                  {current.enabled && (
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-500">
                          From
                        </label>

                        <input
                          type="time"
                          value={
                            current.from
                          }
                          onChange={(
                            event
                          ) =>
                            updateDay(
                              day.key,
                              {
                                from: event
                                  .target
                                  .value,
                              }
                            )
                          }
                          className={`rounded-xl border bg-white px-4 py-3 text-sm outline-none transition focus:border-[#C9956B] ${
                            invalid
                              ? "border-red-300"
                              : "border-gray-200"
                          }`}
                        />
                      </div>

                      <div className="hidden pb-3 text-gray-400 sm:block">
                        —
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-500">
                          To
                        </label>

                        <input
                          type="time"
                          value={
                            current.to
                          }
                          onChange={(
                            event
                          ) =>
                            updateDay(
                              day.key,
                              {
                                to: event
                                  .target
                                  .value,
                              }
                            )
                          }
                          className={`rounded-xl border bg-white px-4 py-3 text-sm outline-none transition focus:border-[#C9956B] ${
                            invalid
                              ? "border-red-300"
                              : "border-gray-200"
                          }`}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {invalid && (
                  <p className="mt-3 text-sm text-red-600">
                    The closing time must
                    be later than the
                    opening time.
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Service specific information */}

      {(
        [
          "tour",
          "transfer",
          "event",
        ] as const
      ).includes(data.type as never) && (
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
          <h3 className="font-semibold text-[#111827]">
            Service schedule
          </h3>

          <p className="mt-1 text-sm leading-6 text-gray-500">
            These hours represent the
            periods when travelers can
            request your service. Specific
            booking times can be managed
            separately.
          </p>
        </div>
      )}

      {(
        [
          "apartment",
          "camp",
        ] as const
      ).includes(data.type as never) && (
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
          <h3 className="font-semibold text-[#111827]">
            Accommodation availability
          </h3>

          <p className="mt-1 text-sm leading-6 text-gray-500">
            The booking calendar will
            handle the actual check-in and
            check-out dates.
          </p>
        </div>
      )}

      {data.type === "car" && (
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
          <h3 className="font-semibold text-[#111827]">
            Vehicle availability
          </h3>

          <p className="mt-1 text-sm leading-6 text-gray-500">
            These hours indicate when the
            vehicle can be requested.
            Specific rental periods will
            be handled through bookings.
          </p>
        </div>
      )}
    </section>
  );
}