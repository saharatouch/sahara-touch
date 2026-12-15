"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { differenceInCalendarDays } from "date-fns";
import { createBookingAction } from "@/actions/bookings";
import {
  getServiceCommission,
  type AdminCommissionSettings,
  type CommissionRule,
  type ServiceCategory,
} from "@/lib/commission";

type BookingFormProps = {
  listingId: string;
  listingType: string;
  price: number;
  currency?: string;
  partnerId?: string | null;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
  initialDays?: number;
  initialSubtotal?: number;
  initialCommission?: number;
  initialTotal?: number;
  pickupTime?: string;
  returnTime?: string;
  commissionSettings?: AdminCommissionSettings | null;
  commissionRule?: CommissionRule | null;
};

function toSafeNumber(value: unknown, fallback = 0): number {
  const num = typeof value === "number" ? value : Number(value);
  return Number.isFinite(num) && num >= 0 ? num : fallback;
}

function mapServiceType(listingType: string): ServiceCategory {
  if (listingType === "car") return "car";
  if (listingType === "camp") return "camp";
  if (listingType === "event") return "event";
  if (listingType === "tour") return "tour";
  if (listingType === "transfer") return "transfer";
  return "stay";
}

export default function BookingForm({
  listingId,
  listingType,
  price,
  currency = "MAD",
  partnerId = null,
  initialCheckIn = "",
  initialCheckOut = "",
  initialGuests = 1,
  initialDays,
  initialSubtotal,
  initialCommission,
  initialTotal,
  pickupTime,
  returnTime,
  commissionSettings = null,
  commissionRule,
}: BookingFormProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const isCar = listingType === "car";

  const safePrice = toSafeNumber(price, 0);
  const safeCurrency = currency?.trim() || "MAD";

  const [error, setError] = useState("");
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(Math.max(1, toSafeNumber(initialGuests, 1)));
  const [note, setNote] = useState("");

  const calculatedUnits = useMemo(() => {
    if (!checkIn || !checkOut) {
      return initialDays && initialDays > 0 ? Math.floor(initialDays) : 0;
    }
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      return 0;
    }
    const diff = differenceInCalendarDays(end, start);
    return diff > 0 ? diff : 1;
  }, [checkIn, checkOut, initialDays]);

  const subtotal = useMemo(() => {
    if (calculatedUnits <= 0) return 0;
    if (
      typeof initialSubtotal === "number" &&
      Number.isFinite(initialSubtotal) &&
      initialSubtotal >= 0 &&
      checkIn === initialCheckIn &&
      checkOut === initialCheckOut
    ) {
      return initialSubtotal;
    }
    return calculatedUnits * safePrice;
  }, [
    calculatedUnits,
    initialSubtotal,
    checkIn,
    checkOut,
    initialCheckIn,
    initialCheckOut,
    safePrice,
  ]);

  const commissionFee = useMemo(() => {
    if (calculatedUnits <= 0) return 0;
    if (
      typeof initialCommission === "number" &&
      Number.isFinite(initialCommission) &&
      initialCommission >= 0 &&
      checkIn === initialCheckIn &&
      checkOut === initialCheckOut &&
      !commissionSettings &&
      !commissionRule
    ) {
      return initialCommission;
    }
    return getServiceCommission({
      baseAmount: subtotal,
      service: mapServiceType(listingType),
      settings: commissionSettings,
      directRule: commissionRule,
    });
  }, [
    calculatedUnits,
    initialCommission,
    checkIn,
    checkOut,
    initialCheckIn,
    initialCheckOut,
    commissionSettings,
    commissionRule,
    subtotal,
    listingType,
  ]);

  const totalPrice = useMemo(() => {
    if (calculatedUnits <= 0) return 0;
    if (
      typeof initialTotal === "number" &&
      Number.isFinite(initialTotal) &&
      initialTotal >= 0 &&
      checkIn === initialCheckIn &&
      checkOut === initialCheckOut &&
      !commissionSettings &&
      !commissionRule
    ) {
      return initialTotal;
    }
    return subtotal + commissionFee;
  }, [
    calculatedUnits,
    initialTotal,
    checkIn,
    checkOut,
    initialCheckIn,
    initialCheckOut,
    commissionSettings,
    commissionRule,
    subtotal,
    commissionFee,
  ]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!checkIn || !checkOut) {
      setError("Veuillez choisir les dates de début et de fin.");
      return;
    }

    if (calculatedUnits <= 0) {
      setError("La période sélectionnée est invalide.");
      return;
    }

    const composedNote =
      isCar && (pickupTime || returnTime)
        ? [
            pickupTime ? `Retrait: ${pickupTime}` : "",
            returnTime ? `Retour: ${returnTime}` : "",
            note.trim(),
          ]
            .filter(Boolean)
            .join(" | ")
        : note.trim();

    startTransition(async () => {
      try {
        const result = await createBookingAction({
          listingId,
          listingType,
          partnerId,
          checkIn,
          checkOut,
          nights: calculatedUnits,
          adults: isCar ? 1 : guests,
          subtotal,
          serviceFee: commissionFee,
          totalPrice,
          specialRequests: composedNote,
        });

        if (result?.success) {
          const refParam = result.bookingNumber
            ? `?ref=${encodeURIComponent(String(result.bookingNumber))}`
            : "";
          router.push(`/bookings/success${refParam}`);
          return;
        }

        const msg = result?.error || "Booking failed";
        if (msg.toLowerCase().includes("connecté")) {
          const currentQuery = searchParams?.toString();
          const currentUrl = currentQuery ? `${pathname}?${currentQuery}` : pathname;
          router.push(`/login?redirect=${encodeURIComponent(currentUrl)}`);
          return;
        }

        setError(msg);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Booking failed");
      }
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-2xl space-y-6 rounded-2xl border bg-white p-8 shadow-sm"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium">
            {isCar ? "Date de retrait" : "Check-in"}
          </label>
          <input
            type="date"
            required
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full rounded-xl border p-4 outline-none focus:border-[#C9A96E]"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">
            {isCar ? "Date de retour" : "Check-out"}
          </label>
          <input
            type="date"
            required
            min={checkIn || undefined}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full rounded-xl border p-4 outline-none focus:border-[#C9A96E]"
          />
        </div>
      </div>

      {isCar && (pickupTime || returnTime) && (
        <div className="rounded-xl border border-[#ECE7DE] bg-[#FAF8F5] px-4 py-3 text-sm text-[#0F3040]">
          {pickupTime && <span>Heure retrait : <strong>{pickupTime}</strong></span>}
          {pickupTime && returnTime && <span className="mx-3">•</span>}
          {returnTime && <span>Heure retour : <strong>{returnTime}</strong></span>}
        </div>
      )}

      {!isCar && (
        <div>
          <label className="mb-2 block text-sm font-medium">Guests</label>
          <input
            type="number"
            min={1}
            max={20}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="w-full rounded-xl border p-4 outline-none focus:border-[#C9A96E]"
          />
        </div>
      )}

      <div>
        <label className="mb-2 block text-sm font-medium">
          Note for the host (optional)
        </label>
        <textarea
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Any special requests?"
          className="w-full rounded-xl border p-4 outline-none focus:border-[#C9A96E]"
        />
      </div>

      <div className="space-y-2 rounded-xl bg-[#FBF7F2] p-5 text-sm">
        <div className="flex items-center justify-between text-gray-600">
          <span>
            {safePrice.toLocaleString()} {safeCurrency} × {calculatedUnits}{" "}
            {isCar
              ? calculatedUnits > 1
                ? "jours"
                : "jour"
              : calculatedUnits > 1
                ? "nuits"
                : "nuit"}
          </span>
          <span className="font-semibold text-[#0F3040]">
            {subtotal.toLocaleString()} {safeCurrency}
          </span>
        </div>

        <div className="flex items-center justify-between text-gray-600">
          <span>Commission plateforme</span>
          <span className="font-semibold text-[#0F3040]">
            {commissionFee === 0
              ? "0 DH"
              : `${commissionFee.toLocaleString()} ${safeCurrency}`}
          </span>
        </div>

        <div className="flex items-center justify-between border-t border-[#ECE7DE] pt-3">
          <span className="font-medium text-[#0F3040]">Total price</span>
          <span className="text-2xl font-bold text-[#C9956B]">
            {totalPrice.toLocaleString()} {safeCurrency}
          </span>
        </div>
      </div>

      {error && <p className="text-sm font-medium text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-xl bg-black py-4 text-lg font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-50"
      >
        {isPending ? "Submitting..." : "Confirm Booking"}
      </button>
    </form>
  );
}