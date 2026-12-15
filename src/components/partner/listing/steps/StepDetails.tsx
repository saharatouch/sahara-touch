"use client";

import {
  Calendar,
  Clock,
  Music,
  Sparkles,
  Check,
  MapPin,
  Ticket,
  Layers,
} from "lucide-react";
import type { ListingFormData } from "../types";

interface StepDetailsProps {
  data: ListingFormData;
  onChange: (values: Partial<ListingFormData>) => void;
}

const EVENT_CATEGORIES = [
  { id: "Gala", label: "Gala & Dinner", icon: Sparkles },
  { id: "Concert", label: "Music & Concert", icon: Music },
  { id: "Festival", label: "Festival & Party", icon: Sparkles },
  { id: "Cultural", label: "Cultural Event", icon: MapPin },
  { id: "Other", label: "Other Celebration", icon: Sparkles },
];

export default function StepDetails({ data, onChange }: StepDetailsProps) {
  const isStay =
    data.type === "apartment" || (data.type as string) === "stay";

  return (
    <section className="space-y-8">
      {/* Header */}
      <div>
        <span className="text-sm font-semibold uppercase tracking-wider text-[#C9956B]">
          Step 4
        </span>
        <h2 className="mt-2 text-3xl font-bold text-[#111827]">
          Service details
        </h2>
        <p className="mt-2 text-gray-500">
          Set up the custom configurations for your service.
        </p>
      </div>

      {/* 🏠 STAY (APARTMENT) & CAMP STEP UI */}
      {(isStay || data.type === "camp") && (
        <div className="space-y-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-bold text-[#111827]">
            {isStay ? "Stay Capacity & Available Units" : "Camp Capacity & Setup"}
          </h3>

          <div className="grid gap-5 sm:grid-cols-2">
            <NumberField
              label={isStay ? "Bedrooms" : "Tents / Rooms"}
              value={data.bedrooms}
              min={0}
              onChange={(value) => onChange({ bedrooms: Math.max(0, value) })}
            />

            <NumberField
              label="Bathrooms"
              value={data.bathrooms}
              min={0}
              onChange={(value) => onChange({ bathrooms: Math.max(0, value) })}
            />

            {isStay && (
              <div className="sm:col-span-2 rounded-2xl border border-[#E9DCCF] bg-[#FBF7F2] p-5">
                <div className="flex items-start gap-3">
                  <Layers className="mt-0.5 size-5 shrink-0 text-[#C9956B]" />
                  <div className="flex-1">
                    <label className="block text-sm font-bold text-[#111827]">
                      Number of Identical Units Available
                    </label>
                    <p className="mt-1 text-xs text-gray-500">
                      How many identical stays/apartments of this type can be booked on the same dates?
                    </p>
                    <input
                      type="number"
                      min={1}
                      value={data.totalUnits || 1}
                      onChange={(e) =>
                        onChange({
                          totalUnits: Math.max(1, Number(e.target.value) || 1),
                        })
                      }
                      className="mt-3 w-full max-w-xs rounded-xl border border-gray-200 bg-white p-3.5 text-sm font-bold text-[#111827] outline-none transition focus:border-[#C9956B]"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="sm:col-span-2 rounded-2xl border border-gray-200 bg-gray-50/70 p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-[#111827]">
                    Maximum Guest Limit
                  </p>
                  <p className="mt-0.5 text-xs text-gray-500">
                    Restrict the maximum number of guests per booking.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onChange({ hasGuestLimit: !data.hasGuestLimit })
                  }
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                    data.hasGuestLimit
                      ? "bg-[#C9956B] text-white"
                      : "border border-gray-200 bg-white text-gray-700"
                  }`}
                >
                  {data.hasGuestLimit ? "Limited" : "No limit"}
                </button>
              </div>

              {data.hasGuestLimit && (
                <div className="mt-4 max-w-xs">
                  <NumberField
                    label="Max Guests"
                    value={data.guests || 1}
                    min={1}
                    onChange={(value) =>
                      onChange({ guests: Math.max(1, value || 1) })
                    }
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 🎉 EVENT STEP UI */}
      {data.type === "event" && (
        <div className="space-y-8">
          {/* Category Selector (Required) */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-4">
              <label className="text-base font-bold text-[#111827]">
                Event Category <span className="text-red-500">*</span>
              </label>
              <p className="text-xs text-gray-500 mt-0.5">
                Select the primary classification for your event.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {EVENT_CATEGORIES.map((cat) => {
                const isSelected = data.eventCategory === cat.id;
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onChange({ eventCategory: cat.id })}
                    className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                      isSelected
                        ? "border-[#C9956B] bg-[#FBF7F2] ring-1 ring-[#C9956B]"
                        : "border-gray-200 bg-white hover:border-[#C9956B]"
                    }`}
                  >
                    <div
                      className={`flex size-9 items-center justify-center rounded-lg ${
                        isSelected
                          ? "bg-[#C9956B] text-white"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      <Icon className="size-4" />
                    </div>
                    <span className="text-sm font-semibold text-[#111827]">
                      {cat.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ticket Limit & Inventory */}
          <div className="space-y-5 rounded-2xl border border-[#E9DCCF] bg-[#FBF7F2] p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <Ticket className="mt-0.5 size-5 shrink-0 text-[#C9956B]" />
                <div>
                  <h3 className="text-base font-bold text-[#111827]">
                    Ticket Availability
                  </h3>
                  <p className="mt-0.5 text-xs text-gray-600">
                    Limit the total number of tickets. Once sold out, the event automatically displays as{" "}
                    <span className="font-bold text-[#0F3040]">Complet</span>.
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onChange({ hasTicketLimit: false, totalTickets: null })
                  }
                  className={`rounded-xl border px-4 py-2 text-xs font-bold transition ${
                    !data.hasTicketLimit
                      ? "border-[#0F3040] bg-[#0F3040] text-white"
                      : "border-gray-200 bg-white text-gray-700 hover:border-[#0F3040]"
                  }`}
                >
                  Unlimited
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      hasTicketLimit: true,
                      totalTickets:
                        data.totalTickets && data.totalTickets > 0
                          ? data.totalTickets
                          : 50,
                    })
                  }
                  className={`rounded-xl border px-4 py-2 text-xs font-bold transition ${
                    data.hasTicketLimit
                      ? "border-[#C9956B] bg-[#C9956B] text-white"
                      : "border-gray-200 bg-white text-gray-700 hover:border-[#C9956B]"
                  }`}
                >
                  Limited Tickets
                </button>
              </div>
            </div>

            {data.hasTicketLimit && (
              <div className="max-w-xs pt-2">
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  Total Tickets Available <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min={1}
                  required
                  value={data.totalTickets ?? ""}
                  onChange={(e) =>
                    onChange({
                      totalTickets: Math.max(1, Number(e.target.value) || 1),
                    })
                  }
                  placeholder="e.g. 100"
                  className="w-full rounded-xl border border-gray-200 bg-white p-3.5 text-sm font-bold text-[#111827] outline-none transition focus:border-[#C9956B]"
                />
              </div>
            )}
          </div>

          {/* Dates & Schedule */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-[#111827]">
              Dates & Schedule
            </h3>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  Start Date <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={data.startDate}
                    onChange={(e) => onChange({ startDate: e.target.value })}
                    className="w-full rounded-xl border border-gray-200 bg-white p-4 pr-10 text-sm font-medium text-[#111827] outline-none transition focus:border-[#C9956B] focus:ring-1 focus:ring-[#C9956B]"
                  />
                  <Calendar className="pointer-events-none absolute right-4 top-4 size-5 text-gray-400" />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  End Date <span className="text-xs font-normal text-gray-400">(Optional)</span>
                </label>
                <div className="relative">
                  <input
                    type="date"
                    value={data.endDate}
                    onChange={(e) => onChange({ endDate: e.target.value })}
                    className="w-full rounded-xl border border-gray-200 bg-white p-4 pr-10 text-sm font-medium text-[#111827] outline-none transition focus:border-[#C9956B] focus:ring-1 focus:ring-[#C9956B]"
                  />
                  <Calendar className="pointer-events-none absolute right-4 top-4 size-5 text-gray-400" />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  Start Time <span className="text-xs font-normal text-gray-400">(Optional)</span>
                </label>
                <div className="relative">
                  <input
                    type="time"
                    value={data.startTime}
                    onChange={(e) => onChange({ startTime: e.target.value })}
                    className="w-full rounded-xl border border-gray-200 bg-white p-4 pr-10 text-sm font-medium text-[#111827] outline-none transition focus:border-[#C9956B] focus:ring-1 focus:ring-[#C9956B]"
                  />
                  <Clock className="pointer-events-none absolute right-4 top-4 size-5 text-gray-400" />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#111827]">
                  Featured Artists / Performers <span className="text-xs font-normal text-gray-400">(Optional)</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Band Name, DJ, Special Guests"
                  value={data.artists}
                  onChange={(e) => onChange({ artists: e.target.value })}
                  className="w-full rounded-xl border border-gray-200 bg-white p-4 text-sm font-medium text-[#111827] outline-none transition focus:border-[#C9956B] focus:ring-1 focus:ring-[#C9956B]"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 🚗 CAR STEP UI */}
      {data.type === "car" && (
        <div className="space-y-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-bold text-[#111827]">
            Vehicle & Rental Settings
          </h3>

          <div className="grid gap-5 sm:grid-cols-2">
            <TextField
              label="Brand"
              value={data.brand}
              placeholder="e.g. Toyota"
              onChange={(value) => onChange({ brand: value })}
            />

            <TextField
              label="Model"
              value={data.model}
              placeholder="e.g. Prado"
              onChange={(value) => onChange({ model: value })}
            />

            <SelectField
              label="Transmission"
              value={data.transmission}
              options={["Automatic", "Manual"]}
              onChange={(value) => onChange({ transmission: value })}
            />

            <SelectField
              label="Fuel"
              value={data.fuel}
              options={["Diesel", "Petrol (Essence)", "Hybrid", "Electric"]}
              onChange={(value) => onChange({ fuel: value })}
            />

            <div className="sm:col-span-2 rounded-2xl border border-[#E9DCCF] bg-[#FBF7F2] p-5">
              <div className="flex items-start gap-3">
                <Layers className="mt-0.5 size-5 shrink-0 text-[#C9956B]" />
                <div className="flex-1">
                  <label className="block text-sm font-bold text-[#111827]">
                    Number of Available Vehicles (Fleet Units)
                  </label>
                  <p className="mt-1 text-xs text-gray-500">
                    Specify how many identical units of this car model you have in your fleet.
                  </p>
                  <input
                    type="number"
                    min={1}
                    value={data.totalUnits || 1}
                    onChange={(e) =>
                      onChange({
                        totalUnits: Math.max(1, Number(e.target.value) || 1),
                      })
                    }
                    className="mt-3 w-full max-w-xs rounded-xl border border-gray-200 bg-white p-3.5 text-sm font-bold text-[#111827] outline-none transition focus:border-[#C9956B]"
                  />
                </div>
              </div>
            </div>

            {/* Minimum Rental Duration */}
            <div className="sm:col-span-2 rounded-2xl border border-[#E9DCCF] bg-[#FBF7F2] p-5">
              <label className="block text-sm font-bold text-[#111827]">
                Minimum Rental Duration (Days)
              </label>
              <p className="mt-1 text-xs text-gray-500">
                Set the minimum number of days required for a client booking.
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                {[1, 2, 3, 5, 7].map((days) => (
                  <button
                    key={days}
                    type="button"
                    onClick={() => onChange({ minRentalDays: days })}
                    className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                      data.minRentalDays === days
                        ? "border-[#C9956B] bg-[#C9956B] text-white shadow-sm"
                        : "border-gray-200 bg-white text-gray-700 hover:border-[#C9956B]"
                    }`}
                  >
                    {data.minRentalDays === days && <Check className="size-4" />}
                    {days} {days === 1 ? "Day" : "Days"}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 🎯 TOUR / TRANSFER STEP UI */}
      {(data.type === "tour" || data.type === "transfer") && (
        <div className="space-y-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-bold text-[#111827]">
            Duration & Group Size
          </h3>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#111827]">
                Trip Duration
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min={1}
                  value={data.durationValue || 1}
                  onChange={(e) => onChange({ durationValue: Number(e.target.value) })}
                  className="w-1/2 rounded-xl border border-gray-200 bg-white p-4 text-sm font-semibold outline-none focus:border-[#C9956B]"
                />
                <select
                  value={data.durationType || "hours"}
                  onChange={(e) => onChange({ durationType: e.target.value as "hours" | "days" })}
                  className="w-1/2 rounded-xl border border-gray-200 bg-white p-4 text-sm font-semibold outline-none focus:border-[#C9956B]"
                >
                  <option value="hours">Hours</option>
                  <option value="days">Days</option>
                </select>
              </div>
            </div>

            <NumberField
              label="Maximum Group Size"
              value={data.groupSize}
              min={1}
              onChange={(value) => onChange({ groupSize: value })}
            />
          </div>
        </div>
      )}
    </section>
  );
}

function TextField({
  label,
  value,
  placeholder,
  onChange,
}: {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[#111827]">{label}</label>
      <input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-gray-200 bg-white p-4 text-sm font-medium outline-none transition focus:border-[#C9956B]"
      />
    </div>
  );
}

function NumberField({
  label,
  value,
  min,
  onChange,
}: {
  label: string;
  value: number;
  min?: number;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[#111827]">{label}</label>
      <input
        type="number"
        min={min}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full rounded-xl border border-gray-200 bg-white p-4 text-sm font-medium outline-none transition focus:border-[#C9956B]"
      />
    </div>
  );
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[#111827]">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-gray-200 bg-white p-4 text-sm font-medium outline-none transition focus:border-[#C9956B]"
      >
        <option value="">Select {label.toLowerCase()}</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}