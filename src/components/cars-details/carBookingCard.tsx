"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CalendarIcon,
  ShieldCheck,
  Gauge,
  Clock,
  RotateCcw,
  CarFront,
} from "lucide-react";
import { format, differenceInCalendarDays } from "date-fns";
import { DateRange } from "react-day-picker";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  getServiceCommission,
  type AdminCommissionSettings,
  type CommissionRule,
} from "@/lib/commission";

type CarBookingCardProps = {
  listingId: string;
  partnerId?: string | null;
  pricePerDay: number;
  currency?: string;
  depositAmount?: number;
  unlimitedKm?: boolean;
  checkoutHref?: string;
  commissionSettings?: AdminCommissionSettings | null;
  commissionRule?: CommissionRule | null;
};

const TIME_SLOTS = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "14:00",
  "16:00",
  "18:00",
];

function toSafeNumber(value: unknown, fallback = 0): number {
  const num = typeof value === "number" ? value : Number(value);
  return Number.isFinite(num) && num >= 0 ? num : fallback;
}

export default function CarBookingCard({
  listingId,
  partnerId,
  pricePerDay,
  currency = "MAD",
  depositAmount = 5000,
  unlimitedKm = true,
  checkoutHref = "/bookings/new",
  commissionSettings = null,
  commissionRule,
}: CarBookingCardProps) {
  const router = useRouter();

  const safePricePerDay = toSafeNumber(pricePerDay, 0);
  const safeDeposit = toSafeNumber(depositAmount, 5000);
  const safeCurrency =
    typeof currency === "string" && currency.trim().length > 0
      ? currency.trim()
      : "MAD";

  const [range, setRange] = useState<DateRange>();
  const [pickupTime, setPickupTime] = useState("10:00");
  const [returnTime, setReturnTime] = useState("10:00");

  const days = useMemo(() => {
    if (!range?.from || !range?.to) return 0;
    const diff = differenceInCalendarDays(range.to, range.from);
    return diff > 0 ? diff : 1;
  }, [range]);

  const rentalTotal = days * safePricePerDay;

  const commissionFee = useMemo(() => {
    if (days <= 0) return 0;
    return getServiceCommission({
      baseAmount: rentalTotal,
      service: "car",
      settings: commissionSettings,
      directRule: commissionRule,
    });
  }, [days, rentalTotal, commissionSettings, commissionRule]);

  const total = rentalTotal + commissionFee;

  const handleReset = () => {
    setRange(undefined);
    setPickupTime("10:00");
    setReturnTime("10:00");
  };

  const handleReserve = () => {
    if (!range?.from || !range?.to || !listingId) return;

    const checkInIso = range.from.toISOString().slice(0, 10);
    const checkOutIso = range.to.toISOString().slice(0, 10);

    const params = new URLSearchParams({
      id: listingId,
      type: "car",
      price: String(safePricePerDay),
      currency: safeCurrency,
      checkIn: checkInIso,
      checkOut: checkOutIso,
      pickupDate: range.from.toISOString(),
      returnDate: range.to.toISOString(),
      pickupTime,
      returnTime,
      days: String(days),
      subtotal: String(rentalTotal),
      commission: String(commissionFee),
      total: String(total),
    });

    if (partnerId) {
      params.set("partnerId", String(partnerId));
    }

    const baseRoute = (checkoutHref || "/bookings/new").trim();
    const separator = baseRoute.includes("?") ? "&" : "?";
    router.push(`${baseRoute}${separator}${params.toString()}`);
  };

  return (
    <aside className="rounded-3xl border border-[#ECE7DE] bg-white p-6 sm:p-7 shadow-[0_20px_50px_rgba(15,48,64,0.06)]">
      {/* TOP BADGE + PRICE */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ECE7DE] pb-5">
        <div className="flex items-baseline gap-1.5">
          <span className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#0F3040]">
            {safePricePerDay.toLocaleString()}
          </span>
          <span className="text-xs sm:text-sm font-bold text-[#0F3040]">
            {safeCurrency}
          </span>
          <span className="text-xs sm:text-sm font-medium text-gray-500">
            / jour
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5EFE8] px-3.5 py-1.5 text-xs font-semibold text-[#C9956B]">
          <Gauge size={15} />
          <span>{unlimitedKm ? "Km illimité" : "200 km/jour"}</span>
        </span>
      </div>

      {/* RENTAL CONTROLS */}
      <div className="mt-5 space-y-4">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-500">
              <CarFront size={14} className="text-[#C9956B]" />
              Dates de location
            </span>

            {(range?.from || range?.to) && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#C9956B] transition hover:underline"
              >
                <RotateCcw size={12} />
                <span>Réinitialiser</span>
              </button>
            )}
          </div>

          <Popover>
            <PopoverTrigger className="flex w-full items-center justify-between rounded-2xl border border-[#ECE7DE] bg-[#FAF8F5] px-4 py-3.5 text-left transition hover:border-[#C9956B] focus:outline-none focus:ring-2 focus:ring-[#C9956B]/20">
              <div>
                <p className="text-[11px] font-medium text-gray-400">
                  Départ – Restitution
                </p>
                <p className="mt-0.5 text-sm font-bold text-[#0F3040]">
                  {range?.from ? (
                    range.to ? (
                      `${format(range.from, "dd MMM")} → ${format(range.to, "dd MMM")}`
                    ) : (
                      format(range.from, "dd MMM")
                    )
                  ) : (
                    <span className="font-normal text-gray-400">
                      Choisir les dates
                    </span>
                  )}
                </p>
              </div>
              <CalendarIcon size={20} className="text-[#C9956B]" />
            </PopoverTrigger>

            <PopoverContent className="w-auto border-[#ECE7DE] p-0 shadow-xl" align="end">
              <Calendar
                mode="range"
                selected={range}
                onSelect={setRange}
                numberOfMonths={1}
                disabled={{ before: new Date() }}
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* PICKUP & RETURN HOURS */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-gray-600">
              Heure retrait
            </label>
            <div className="relative">
              <select
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                className="w-full appearance-none rounded-xl border border-[#ECE7DE] bg-[#FAF8F5] px-3 py-2.5 text-xs sm:text-sm font-semibold text-[#0F3040] outline-none transition hover:border-[#C9956B]"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
              <Clock
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#C9956B]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-gray-600">
              Heure retour
            </label>
            <div className="relative">
              <select
                value={returnTime}
                onChange={(e) => setReturnTime(e.target.value)}
                className="w-full appearance-none rounded-xl border border-[#ECE7DE] bg-[#FAF8F5] px-3 py-2.5 text-xs sm:text-sm font-semibold text-[#0F3040] outline-none transition hover:border-[#C9956B]"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
              <Clock
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#C9956B]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* PRIMARY ACTION */}
      <button
        type="button"
        disabled={!range?.from || !range?.to}
        onClick={handleReserve}
        className="mt-6 w-full rounded-2xl bg-[#0F3040] py-4 text-xs sm:text-sm font-bold uppercase tracking-widest text-white transition-all hover:bg-[#0A222E] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {range?.from && range?.to ? "Continuer la réservation" : "Sélectionner les dates"}
      </button>

      {/* PRICE SUMMARY */}
      {days > 0 && (
        <div className="mt-6 space-y-3 border-t border-[#ECE7DE] pt-5 text-sm text-gray-600">
          <div className="flex justify-between">
            <span>
              {safePricePerDay.toLocaleString()} {safeCurrency} × {days}{" "}
              {days > 1 ? "jours" : "jour"}
            </span>
            <span className="font-semibold text-[#0F3040]">
              {rentalTotal.toLocaleString()} {safeCurrency}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Commission plateforme</span>
            <span className="font-semibold text-[#0F3040]">
              {commissionFee === 0
                ? "0 DH"
                : `${commissionFee.toLocaleString()} ${safeCurrency}`}
            </span>
          </div>

          <div className="flex justify-between border-t border-[#ECE7DE] pt-3 text-base sm:text-lg font-bold text-[#0F3040]">
            <span>Total</span>
            <span className="text-[#C9956B]">
              {total.toLocaleString()} {safeCurrency}
            </span>
          </div>

          <p className="pt-1 text-xs text-gray-400">
            Caution de {safeDeposit.toLocaleString()} {safeCurrency} à la prise en charge.
          </p>
        </div>
      )}

      {/* TRUST NOTE */}
      <div className="mt-6 flex items-center justify-center gap-2 text-xs font-medium text-emerald-700">
        <ShieldCheck size={17} className="shrink-0 text-emerald-600" />
        <span>Annulation gratuite jusqu&apos;à 48h avant</span>
      </div>
    </aside>
  );
}