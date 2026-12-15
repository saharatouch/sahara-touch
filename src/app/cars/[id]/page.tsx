import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CarFront, Sparkles, ShieldCheck, MapPin } from "lucide-react";

import Navbar from "@/components/navigation/Navbar";
import STContainer from "@/components/shared/STContainer";

import CarsHeader from "@/components/cars-details/carsHeader";
import CarsGallery from "@/components/cars-details/carsGallery";
import CarsActions from "@/components/cars-details/carsActions";
import CarsAmenities from "@/components/cars-details/carsAmenities";
import CarsDescription from "@/components/cars-details/carsDescription";
import CarsHost from "@/components/cars-details/carsHost";
import CarsReviews from "@/components/cars-details/carsReviews";
import CarsMap from "@/components/cars-details/carsMap";
import CarBookingCard from "@/components/cars-details/carBookingCard";
import MobileBookingBar from "@/components/cars-details/MobileBookingBar";

import { getCar } from "@/lib/cars";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

function parseCoordinate(value: unknown, min: number, max: number): number | null {
  if (value === null || value === undefined || value === "") return null;
  const num = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(num) || num < min || num > max) return null;
  return num;
}

function parseNonNegativeNumber(value: unknown, fallback = 0): number {
  const num = typeof value === "number" ? value : Number(value);
  return Number.isFinite(num) && num >= 0 ? num : fallback;
}

function parsePositiveInt(value: unknown, fallback: number): number {
  const num = typeof value === "number" ? value : Number(value);
  return Number.isInteger(num) && num > 0 ? num : fallback;
}

function parseNonEmptyString(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function resolveSafeAvatarUrl(raw: unknown): string | undefined {
  const value = parseNonEmptyString(raw);
  if (!value) return undefined;
  if (value === "/avatar-agency.png") return "/images/logo.png";
  return value;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  if (!id || !id.trim()) {
    return { title: "Véhicule | Sahara Touch" };
  }

  const car = await getCar(id.trim());
  if (!car) {
    return { title: "Véhicule introuvable | Sahara Touch" };
  }

  const title = parseNonEmptyString(car.title) || "Véhicule Sahara Touch";
  const location =
    parseNonEmptyString(car.address) ||
    parseNonEmptyString(car.cityName) ||
    "Laâyoune, Sahara";

  return {
    title: `${title} — Location à ${location} | Sahara Touch`,
    description:
      parseNonEmptyString(car.description) ||
      `Réservez ${title} à ${location} avec Sahara Touch.`,
  };
}

export default async function CarDetailsPage({ params }: Props) {
  const { id } = await params;

  if (!id || typeof id !== "string" || !id.trim()) {
    notFound();
  }

  const car = await getCar(id.trim());

  if (!car) {
    notFound();
  }

  const safeTitle = parseNonEmptyString(car.title) || "Véhicule Sahara Touch";
  const safeLocation =
    parseNonEmptyString(car.address) ||
    parseNonEmptyString(car.cityName) ||
    "Laâyoune, Sahara";

  const safePrice = parseNonNegativeNumber(car.price, 0);
  const safeCurrency = parseNonEmptyString(car.currency) || "MAD";
  const safeDeposit = parseNonNegativeNumber(
    car.deposit_amount,
    5000
  );

  const safeRating = parseNonNegativeNumber(car.rating, 5.0);
  const safeReviewsCount = parseNonNegativeNumber(car.reviews_count, 0);

  const safeSeats = parsePositiveInt(car.seats, 5);
  const safeDoors = parsePositiveInt(car.doors, 4);

  const safeTransmission =
    parseNonEmptyString(car.transmission) || "Automatique";
  const safeFuel = parseNonEmptyString(car.fuel) || "Diesel";
  const safeMileage =
    car.unlimited_km === true ? "Kilométrage illimité" : "250 km / jour";

  const lat = parseCoordinate(car.latitude, -90, 90);
  const lng = parseCoordinate(car.longitude, -180, 180);

  const brandPart = parseNonEmptyString(car.brand);
  const modelPart = parseNonEmptyString(car.model);
  const carModelLabel = brandPart
    ? `${brandPart} ${modelPart || ""}`.trim()
    : "Véhicule de Luxe";

  const partnerId =
    parseNonEmptyString(car.owner_id) ||
    null;

  const hostName = null;
  const agencyName = null;
  const carRecord = car as unknown as Record<string, unknown>; const avatarUrl = resolveSafeAvatarUrl(carRecord.avatar_url);
  const phone = parseNonEmptyString(carRecord.phone ?? carRecord.host_phone);
  const whatsapp = parseNonEmptyString(carRecord.whatsapp ?? carRecord.host_whatsapp);
  const rentalsCount =
    carRecord.rentals_count !== undefined
      ? parseNonNegativeNumber(carRecord.rentals_count, 120)
      : undefined;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#FAF8F5] pb-28 pt-24 sm:pt-28">
        <STContainer>
          {/* Top Page Header Bar */}
          <header className="mb-6 rounded-3xl border border-[#ECE7DE] bg-white px-5 py-4 sm:px-7 sm:py-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/cars"
                  className="inline-flex items-center gap-2 rounded-full border border-[#ECE7DE] bg-[#FAF8F5] px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F3040] transition hover:border-[#C9956B] hover:text-[#C9956B]"
                >
                  <ArrowLeft size={16} className="text-[#C9956B]" />
                  <span>Retour aux véhicules</span>
                </Link>

                <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-gray-500">
                  <MapPin size={14} className="text-[#C9956B]" />
                  {safeLocation}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                {car.year && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5EFE8] px-3.5 py-1.5 text-[#0F3040]">
                    <CarFront size={14} className="text-[#C9956B]" />
                    Année {car.year}
                  </span>
                )}
                {car.color && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5EFE8] px-3.5 py-1.5 text-[#0F3040]">
                    <Sparkles size={14} className="text-[#C9956B]" />
                    {car.color}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1.5 text-emerald-700">
                  <ShieldCheck size={14} />
                  Véhicule Vérifié
                </span>
              </div>
            </div>
          </header>

          {/* Main Vehicle Header & Gallery */}
          <section className="rounded-3xl border border-[#ECE7DE] bg-white p-5 sm:p-8 shadow-sm">
            <CarsHeader
              title={safeTitle}
              category={carModelLabel}
              location={safeLocation}
              rating={safeRating}
              reviewCount={safeReviewsCount}
            />

            <CarsGallery images={car.images} title={safeTitle} />
          </section>

          {/* Details & Dedicated Car Booking Card */}
          <div className="mt-8 grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_410px] xl:gap-10">
            <div className="space-y-6 sm:space-y-8">
              <section className="rounded-3xl border border-[#ECE7DE] bg-white p-5 sm:p-8 shadow-sm">
                <div className="mb-2 flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#C9956B]" />
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0F3040]">
                    Avantages & Services Inclus
                  </h2>
                </div>
                <CarsActions />
              </section>

              <section className="rounded-3xl border border-[#ECE7DE] bg-white p-5 sm:p-8 shadow-sm">
                <CarsAmenities
                  transmission={safeTransmission}
                  fuelType={safeFuel}
                  seats={safeSeats}
                  doors={safeDoors}
                  mileage={safeMileage}
                  airConditioning={Boolean(car.air_conditioning)}
                  insuranceIncluded={Boolean(car.insurance_included)}
                />
              </section>

              <section className="rounded-3xl border border-[#ECE7DE] bg-white p-5 sm:p-8 shadow-sm">
                <CarsDescription
                  description={
                    parseNonEmptyString(car.description) ||
                    "Profitez d'une expérience de conduite exceptionnelle avec ce véhicule d'exception, idéal pour vos déplacements à Laâyoune et dans toute la région."
                  }
                />
              </section>

              <section className="rounded-3xl border border-[#ECE7DE] bg-white p-5 sm:p-8 shadow-sm">
                <CarsHost
                  hostName={hostName ?? undefined}
                  agencyName={agencyName ?? undefined}
                  avatarUrl={avatarUrl}
                  rating={safeRating}
                  rentalsCount={rentalsCount}
                  phone={phone}
                  whatsapp={whatsapp}
                />
              </section>

              <section className="rounded-3xl border border-[#ECE7DE] bg-white p-5 sm:p-8 shadow-sm">
                <CarsMap
                  latitude={lat}
                  longitude={lng}
                  title={safeTitle}
                  address={safeLocation}
                />
              </section>

              <section className="rounded-3xl border border-[#ECE7DE] bg-white p-5 sm:p-8 shadow-sm">
                <CarsReviews
                  listingId={car.id}
                  rating={safeRating}
                  reviewCount={safeReviewsCount}
                />
              </section>
            </div>

            {/* Right Column: Dedicated Car Booking Card */}
            <aside className="hidden xl:block">
              <div className="sticky top-28">
                <CarBookingCard
                  listingId={car.id}
                  partnerId={partnerId}
                  pricePerDay={safePrice}
                  currency={safeCurrency}
                  depositAmount={safeDeposit}
                  unlimitedKm={Boolean(car.unlimited_km)}
                  checkoutHref="/bookings/new"
                />
              </div>
            </aside>
          </div>
        </STContainer>
      </main>

      <MobileBookingBar
        carId={car.id}
        pricePerDay={safePrice}
        currency={safeCurrency}
      />
    </>
  );
}
