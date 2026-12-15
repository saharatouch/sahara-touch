"use client";

import { useState } from "react";
import {
  MapPin,
  Navigation,
  X,
  Crosshair,
  Sparkles,
} from "lucide-react";

import type { ListingFormData } from "../types";

interface City {
  id: string;
  name: string;
  region: string | null;
}

interface StepLocationProps {
  data: ListingFormData;
  cities: City[];
  onChange: (values: Partial<ListingFormData>) => void;
}

const LAAYOUNE_SPOTS: {
  label: string;
  address: string;
  latitude: number;
  longitude: number;
}[] = [
  {
    label: "Centre-Ville / Boulevard Mekka",
    address: "Boulevard Mekka, Centre-Ville, Laâyoune",
    latitude: 27.1536,
    longitude: -13.2033,
  },
  {
    label: "El Marsa (Port & Corniche)",
    address: "Avenue de la Plage, El Marsa, Laâyoune",
    latitude: 27.0956,
    longitude: -13.4167,
  },
  {
    label: "Foum El Oued Beach",
    address: "Plage Foum El Oued, Laâyoune",
    latitude: 27.1819,
    longitude: -13.3442,
  },
  {
    label: "Plateau / Al Wahda",
    address: "Quartier Al Wahda, Plateau, Laâyoune",
    latitude: 27.1452,
    longitude: -13.1895,
  },
];

export default function StepLocation({
  data,
  cities,
  onChange,
}: StepLocationProps) {
  const isStay =
    data.type === "apartment" || (data.type as string) === "stay";

  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const selectedCity = cities.find((c) => c.id === data.cityId);
  const isLaayouneSelected =
    selectedCity?.name.toLowerCase().includes("laayoune") ||
    selectedCity?.name.toLowerCase().includes("laâyoune") ||
    selectedCity?.name.includes("العيون") ||
    !data.cityId;

  function enableMap() {
    onChange({
      hasMapLocation: true,
      latitude: data.latitude ?? 27.1536,
      longitude: data.longitude ?? -13.2033,
    });
  }

  function disableMap() {
    onChange({
      hasMapLocation: false,
      latitude: null,
      longitude: null,
    });
  }

  function applySpot(spot: (typeof LAAYOUNE_SPOTS)[number]) {
    setLocationError(null);

    const laayouneCity = cities.find(
      (c) =>
        c.name.toLowerCase().includes("laayoune") ||
        c.name.toLowerCase().includes("laâyoune") ||
        c.name.includes("العيون")
    );

    onChange({
      ...(laayouneCity ? { cityId: laayouneCity.id } : {}),
      address: data.address.trim() ? data.address : spot.address,
      hasMapLocation: true,
      latitude: spot.latitude,
      longitude: spot.longitude,
    });
  }

  function useCurrentBrowserLocation() {
    setLocationError(null);

    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setLocationError("Geolocation is not supported on this browser.");
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocating(false);
        onChange({
          hasMapLocation: true,
          latitude: Number(position.coords.latitude.toFixed(6)),
          longitude: Number(position.coords.longitude.toFixed(6)),
        });
      },
      () => {
        setLocating(false);
        setLocationError(
          "Could not read GPS location. You can pick a Laâyoune spot or enter coordinates manually."
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  return (
    <section className="space-y-8">
      {/* Header */}
      <div>
        <span className="text-sm font-semibold uppercase tracking-wider text-[#C9956B]">
          Step 3
        </span>

        <h2 className="mt-2 font-serif text-3xl font-bold text-[#0F3040]">
          Where is it located?
        </h2>

        <p className="mt-2 max-w-2xl text-[#0F3040]/70">
          Help travelers find your service easily across Laâyoune and Southern Morocco.
        </p>
      </div>

      {/* Location fields */}
      <div className="space-y-6 rounded-3xl border border-[#ECE7DE] bg-[#FAF8F5] p-6 sm:p-8">
        {/* City */}
        <div>
          <label
            htmlFor="listing-city"
            className="mb-2 block text-sm font-semibold text-[#0F3040]"
          >
            City <span className="text-rose-500">*</span>
          </label>

          <select
            id="listing-city"
            value={data.cityId}
            onChange={(event) =>
              onChange({
                cityId: event.target.value,
              })
            }
            className="w-full rounded-xl border border-[#ECE7DE] bg-white p-4 text-sm font-medium text-[#0F3040] outline-none transition focus:border-[#C9956B] focus:ring-4 focus:ring-[#C9956B]/10"
          >
            <option value="">Select a city</option>

            {cities.map((city) => (
              <option key={city.id} value={city.id}>
                {city.name}
                {city.region ? ` — ${city.region}` : ""}
              </option>
            ))}
          </select>

          {cities.length === 0 && (
            <p className="mt-2 text-sm text-amber-700">
              No active cities are currently available.
            </p>
          )}
        </div>

        {/* Quick Laâyoune Zones */}
        {isLaayouneSelected && (
          <div className="rounded-2xl border border-[#ECE7DE] bg-white p-4">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F3040]/70">
              <Sparkles className="size-3.5 text-[#C9956B]" />
              Quick Laâyoune & Coast Presets
            </div>
            <div className="flex flex-wrap gap-2">
              {LAAYOUNE_SPOTS.map((spot) => {
                const isCurrentSpot =
                  data.latitude !== null &&
                  data.longitude !== null &&
                  Math.abs(data.latitude - spot.latitude) < 0.005 &&
                  Math.abs(data.longitude - spot.longitude) < 0.005;

                return (
                  <button
                    key={spot.label}
                    type="button"
                    onClick={() => applySpot(spot)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      isCurrentSpot
                        ? "border-[#0F3040] bg-[#0F3040] text-white"
                        : "border-[#ECE7DE] bg-[#FAF8F5] text-[#0F3040] hover:border-[#C9956B]"
                    }`}
                  >
                    {spot.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Address */}
        <div>
          <label
            htmlFor="listing-address"
            className="mb-2 block text-sm font-semibold text-[#0F3040]"
          >
            Address <span className="text-rose-500">*</span>
          </label>

          <input
            id="listing-address"
            type="text"
            value={data.address}
            onChange={(event) =>
              onChange({
                address: event.target.value,
              })
            }
            placeholder="Street, district, landmark (e.g. Boulevard Mekka, Laâyoune)..."
            className="w-full rounded-xl border border-[#ECE7DE] bg-white p-4 text-sm font-medium text-[#0F3040] outline-none transition focus:border-[#C9956B] focus:ring-4 focus:ring-[#C9956B]/10"
          />

          <p className="mt-2 text-xs text-[#0F3040]/65">
            Add enough details to help travelers understand where the listing is located.
          </p>
        </div>
      </div>

      {/* Optional map for Stay / Apartment */}
      {isStay && (
        <div className="overflow-hidden rounded-3xl border border-[#ECE7DE] bg-white shadow-sm">
          {/* Map header */}
          <div className="border-b border-[#ECE7DE] bg-[#FAF8F5] p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#ECE7DE] bg-white">
                  <MapPin className="size-5 text-[#C9956B]" />
                </div>

                <div>
                  <h3 className="font-bold text-[#0F3040]">Map location</h3>

                  <p className="mt-1 text-sm leading-6 text-[#0F3040]/70">
                    Optional. Pin the exact location of your stay in Laâyoune so guests can find it easily.
                  </p>
                </div>
              </div>

              {data.hasMapLocation && (
                <button
                  type="button"
                  onClick={disableMap}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#ECE7DE] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F3040] transition hover:bg-rose-50 hover:text-rose-700"
                >
                  <X className="size-4" />
                  Remove map
                </button>
              )}
            </div>
          </div>

          {/* Map disabled */}
          {!data.hasMapLocation && (
            <div className="p-6">
              <div className="rounded-2xl border border-dashed border-[#ECE7DE] bg-[#FAF8F5] p-8 text-center">
                <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-[#ECE7DE] bg-white shadow-sm">
                  <MapPin className="size-6 text-[#C9956B]" />
                </div>

                <h4 className="mt-4 font-bold text-[#0F3040]">
                  Add your stay location
                </h4>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#0F3040]/70">
                  This is optional. You can select a Laâyoune preset, use your current position, or enter coordinates.
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={enableMap}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0F3040] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0F3040]/90"
                  >
                    <MapPin className="size-4 text-[#C9956B]" />
                    Add map location
                  </button>

                  <button
                    type="button"
                    onClick={() => applySpot(LAAYOUNE_SPOTS[0])}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#C9956B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#b8845a]"
                  >
                    <Navigation className="size-4" />
                    Use Laâyoune Centre
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Map enabled */}
          {data.hasMapLocation && (
            <div className="p-6">
              <div className="overflow-hidden rounded-2xl border border-[#ECE7DE]">
                {/* Map preview surface */}
                <div className="relative flex min-h-[280px] items-center justify-center bg-[#FAF8F5]">
                  <div
                    className="absolute inset-0 opacity-50"
                    style={{
                      backgroundImage:
                        "linear-gradient(#ECE7DE 1px, transparent 1px), linear-gradient(90deg, #ECE7DE 1px, transparent 1px)",
                      backgroundSize: "36px 36px",
                    }}
                  />

                  <div className="relative z-10 flex flex-col items-center px-4">
                    <div className="flex size-14 items-center justify-center rounded-full bg-[#C9956B] shadow-xl ring-8 ring-white">
                      <MapPin className="size-7 text-white" />
                    </div>

                    <div className="mt-3 rounded-2xl border border-[#ECE7DE] bg-white px-4 py-2.5 text-center shadow-md">
                      <p className="text-sm font-bold text-[#0F3040]">
                        {selectedCity?.name || "Laâyoune"}
                      </p>

                      <p className="mt-1 font-mono text-xs text-[#0F3040]/70">
                        {data.latitude !== null && data.longitude !== null
                          ? `${data.latitude.toFixed(5)}, ${data.longitude.toFixed(5)}`
                          : "Coordinates not set"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Coordinates & actions */}
                <div className="border-t border-[#ECE7DE] bg-white p-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-[#0F3040]/70">
                        Latitude
                      </label>

                      <input
                        type="number"
                        step="any"
                        value={data.latitude ?? ""}
                        onChange={(event) =>
                          onChange({
                            latitude:
                              event.target.value === ""
                                ? null
                                : Number(event.target.value),
                          })
                        }
                        placeholder="27.1536"
                        className="w-full rounded-xl border border-[#ECE7DE] bg-[#FAF8F5] px-4 py-3 text-sm font-medium text-[#0F3040] outline-none transition focus:border-[#C9956B] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-[#0F3040]/70">
                        Longitude
                      </label>

                      <input
                        type="number"
                        step="any"
                        value={data.longitude ?? ""}
                        onChange={(event) =>
                          onChange({
                            longitude:
                              event.target.value === ""
                                ? null
                                : Number(event.target.value),
                          })
                        }
                        placeholder="-13.2033"
                        className="w-full rounded-xl border border-[#ECE7DE] bg-[#FAF8F5] px-4 py-3 text-sm font-medium text-[#0F3040] outline-none transition focus:border-[#C9956B] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => applySpot(LAAYOUNE_SPOTS[0])}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#ECE7DE] bg-[#FAF8F5] px-4 py-2.5 text-xs font-bold text-[#0F3040] transition hover:border-[#C9956B]"
                    >
                      <Navigation className="size-4 text-[#C9956B]" />
                      Laâyoune Centre
                    </button>

                    <button
                      type="button"
                      onClick={() => applySpot(LAAYOUNE_SPOTS[1])}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#ECE7DE] bg-[#FAF8F5] px-4 py-2.5 text-xs font-bold text-[#0F3040] transition hover:border-[#C9956B]"
                    >
                      <Navigation className="size-4 text-[#C9956B]" />
                      El Marsa Coast
                    </button>

                    <button
                      type="button"
                      disabled={locating}
                      onClick={useCurrentBrowserLocation}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0F3040] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#0F3040]/90 disabled:opacity-50"
                    >
                      <Crosshair className="size-4 text-[#C9956B]" />
                      {locating ? "Detecting GPS..." : "Use my current location"}
                    </button>
                  </div>

                  {locationError && (
                    <p className="mt-3 text-xs font-medium text-rose-600">
                      {locationError}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Non-stay info */}
      {!isStay && (
        <div className="rounded-2xl border border-[#ECE7DE] bg-[#FAF8F5] p-5">
          <div className="flex gap-3">
            <MapPin className="mt-0.5 size-5 shrink-0 text-[#C9956B]" />

            <div>
              <h3 className="font-bold text-[#0F3040]">Location details</h3>

              <p className="mt-1 text-sm leading-6 text-[#0F3040]/70">
                City and address are sufficient for this service type.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}