"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Loader2, ShieldCheck, CalendarDays, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createBookingAction } from "@/actions/bookings";
import {
  getServiceCommission,
  type AdminCommissionSettings,
  type CommissionRule,
  type ServiceCategory,
} from "@/lib/commission";

type BookingCardProps = {
  listingId: string;
  partnerId: string;
  price: number;
  unit?: string;
  currency?: string;
  maxGuests?: number;
  serviceType?: ServiceCategory;
  commissionSettings?: AdminCommissionSettings | null;
  commissionRule?: CommissionRule | null;
};

function toSafeNumber(value: unknown, fallback = 0): number {
  const num = typeof value === "number" ? value : Number(value);
  return Number.isFinite(num) && num >= 0 ? num : fallback;
}

function toSafeMaxGuests(value: unknown, fallback = 5): number {
  const num = typeof value === "number" ? value : Number(value);
  return Number.isInteger(num) && num >= 1 ? num : fallback;
}

export default function BookingCard({
  listingId,
  partnerId,
  price,
  unit = "/night",
  currency = "MAD",
  maxGuests = 5,
  serviceType = "stay",
  commissionSettings = null,
  commissionRule,
}: BookingCardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const safePrice = toSafeNumber(price, 0);
  const safeMaxGuests = toSafeMaxGuests(maxGuests, 5);
  const safeCurrency =
    typeof currency === "string" && currency.trim().length > 0
      ? currency.trim()
      : "MAD";

  const [checkIn, setCheckIn] = useState<string>("");
  const [checkOut, setCheckOut] = useState<string>("");
  const [adults, setAdults] = useState<number>(1);
  const [children, setChildren] = useState<number>(0);
  const [specialRequests, setSpecialRequests] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const todayIso = useMemo(() => new Date().toISOString().split("T")[0], []);

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  }, [checkIn, checkOut]);

  const subtotal = nights * safePrice;

  // العمولة: 0 DH إذا لم تُحدد في إعدادات الأدمن أو كانت <= 0
  const serviceFee = useMemo(() => {
    if (nights <= 0) return 0;
    return getServiceCommission({
      baseAmount: subtotal,
      service: serviceType,
      settings: commissionSettings,
      directRule: commissionRule,
    });
  }, [nights, subtotal, serviceType, commissionSettings, commissionRule]);

  const totalPrice = subtotal + serviceFee;

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!listingId || !partnerId) {
      setErrorMsg("Informations de l'annonce incomplètes.");
      return;
    }

    if (!checkIn || !checkOut) {
      setErrorMsg("Veuillez choisir les dates de début et de fin.");
      return;
    }

    if (nights <= 0) {
      setErrorMsg("La date de départ doit être supérieure à la date d'arrivée.");
      return;
    }

    startTransition(async () => {
      try {
        const result = await createBookingAction({
          listingId,
          partnerId,
          checkIn,
          checkOut,
          nights,
          adults,
          children,
          subtotal,
          serviceFee,
          totalPrice,
          specialRequests: specialRequests.trim(),
        });

        if (result?.success) {
          const refParam = result.bookingNumber
            ? `?ref=${encodeURIComponent(String(result.bookingNumber))}`
            : "";
          router.push(`/bookings/success${refParam}`);
          return;
        }

        const msg =
          result?.error || "Une erreur est survenue lors de la réservation.";
        if (msg.toLowerCase().includes("connecté")) {
          const currentQuery = searchParams?.toString();
          const currentUrl = currentQuery
            ? `${pathname}?${currentQuery}`
            : pathname;
          router.push(`/login?redirect=${encodeURIComponent(currentUrl)}`);
          return;
        }

        setErrorMsg(msg);
      } catch {
        setErrorMsg("Une erreur inattendue s'est produite.");
      }
    });
  };

  return (
    <div className="rounded-3xl border border-[#ECE4D8] bg-white p-6 shadow-lg">
      {/* Price Header */}
      <div className="mb-6 border-b border-[#ECE4D8] pb-4">
        <div className="flex items-baseline gap-1.5">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#C9956B]">
            {safePrice.toLocaleString()}
          </h2>
          <span className="text-sm font-bold text-[#0F3040]">{safeCurrency}</span>
        </div>
        <p className="mt-1 text-sm text-gray-500">{unit}</p>
      </div>

      <form onSubmit={handleReserve} className="space-y-4">
        {/* Check-in */}
        <div>
          <label className="mb-2 flex items-center gap-1.5 text-sm font-medium text-[#2C323A]">
            <CalendarDays size={16} className="text-[#C9956B]" />
            <span>Check-in</span>
          </label>
          <input
            type="date"
            min={todayIso}
            value={checkIn}
            onChange={(e) => {
              const nextCheckIn = e.target.value;
              setCheckIn(nextCheckIn);
              if (checkOut && nextCheckIn && checkOut <= nextCheckIn) {
                setCheckOut("");
              }
            }}
            className="w-full rounded-xl border border-gray-200 bg-[#FAF8F5] p-3 text-sm text-[#0F3040] focus:border-[#C9956B] focus:outline-none"
            required
          />
        </div>

        {/* Check-out */}
        <div>
          <label className="mb-2 flex items-center gap-1.5 text-sm font-medium text-[#2C323A]">
            <CalendarDays size={16} className="text-[#C9956B]" />
            <span>Check-out</span>
          </label>
          <input
            type="date"
            min={checkIn || todayIso}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-[#FAF8F5] p-3 text-sm text-[#0F3040] focus:border-[#C9956B] focus:outline-none"
            required
          />
        </div>

        {/* Guests */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-2 flex items-center gap-1.5 text-sm font-medium text-[#2C323A]">
              <Users size={15} className="text-[#C9956B]" />
              <span>Adultes</span>
            </label>
            <select
              value={adults}
              onChange={(e) => setAdults(Number(e.target.value))}
              className="w-full rounded-xl border border-gray-200 bg-[#FAF8F5] p-3 text-sm text-[#0F3040] focus:border-[#C9956B] focus:outline-none"
            >
              {Array.from({ length: safeMaxGuests }, (_, i) => i + 1).map(
                (num) => (
                  <option key={num} value={num}>
                    {num} Adulte{num > 1 ? "s" : ""}
                  </option>
                )
              )}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#2C323A]">
              Enfants
            </label>
            <select
              value={children}
              onChange={(e) => setChildren(Number(e.target.value))}
              className="w-full rounded-xl border border-gray-200 bg-[#FAF8F5] p-3 text-sm text-[#0F3040] focus:border-[#C9956B] focus:outline-none"
            >
              {Array.from({ length: safeMaxGuests }, (_, i) => i).map((num) => (
                <option key={num} value={num}>
                  {num} Enfant{num > 1 ? "s" : ""}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Special Requests */}
        <div>
          <label className="mb-1.5 block text-xs font-medium text-gray-600">
            Demandes spéciales (optionnel)
          </label>
          <textarea
            rows={2}
            value={specialRequests}
            onChange={(e) => setSpecialRequests(e.target.value)}
            placeholder="Heure d'arrivée souhaitée, lit bébé..."
            className="w-full rounded-xl border border-gray-200 bg-[#FAF8F5] p-3 text-xs sm:text-sm text-[#0F3040] placeholder:text-gray-400 focus:border-[#C9956B] focus:outline-none"
          />
        </div>

        {/* Price Breakdown */}
        {nights > 0 && (
          <div className="mt-4 space-y-2 border-t border-gray-100 pt-4 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>
                {safePrice.toLocaleString()} {safeCurrency} × {nights}{" "}
                {nights > 1 ? "nuits" : "nuit"}
              </span>
              <span className="font-semibold text-[#2C323A]">
                {subtotal.toLocaleString()} {safeCurrency}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Commission plateforme</span>
              <span className="font-semibold text-[#2C323A]">
                {serviceFee === 0
                  ? "0 DH"
                  : `${serviceFee.toLocaleString()} ${safeCurrency}`}
              </span>
            </div>

            <div className="flex justify-between border-t border-gray-200 pt-2 text-base font-bold text-[#2C323A]">
              <span>Total</span>
              <span className="text-[#C9956B]">
                {totalPrice.toLocaleString()} {safeCurrency}
              </span>
            </div>
          </div>
        )}

        {/* Error message */}
        {errorMsg && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-medium text-rose-700">
            {errorMsg}
          </div>
        )}

        {/* Reserve Button */}
        <Button
          type="submit"
          disabled={isPending}
          className="mt-6 h-14 w-full rounded-2xl bg-[#C9956B] text-base sm:text-lg font-bold text-white hover:bg-[#B88D58] disabled:opacity-50"
        >
          {isPending ? (
            <span className="flex items-center gap-2">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Réservation...</span>
            </span>
          ) : (
            "Réserver maintenant"
          )}
        </Button>

        <p className="mt-2 text-center text-xs sm:text-sm text-gray-500">
          Aucun prélèvement immédiat.
        </p>

        <div className="flex items-center justify-center gap-1.5 pt-2 text-xs font-medium text-gray-400">
          <ShieldCheck size={16} className="text-emerald-600" />
          <span>Confirmation rapide & réservation sécurisée</span>
        </div>
      </form>
    </div>
  );
}