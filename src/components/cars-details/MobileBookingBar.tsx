"use client";

import { useRouter } from "next/navigation";
import { Zap } from "lucide-react";

type MobileBookingBarProps = {
  carId?: string;
  pricePerDay: number;
  currency?: string;
  onReserveClick?: () => void;
};

export default function MobileBookingBar({
  carId,
  pricePerDay,
  currency = "MAD",
  onReserveClick,
}: MobileBookingBarProps) {
  const router = useRouter();
  const parsedPrice = Number(pricePerDay);
  const safePrice =
    Number.isFinite(parsedPrice) && parsedPrice >= 0 ? parsedPrice : 0;
  const safeCurrency =
    typeof currency === "string" && currency.trim().length > 0
      ? currency.trim()
      : "MAD";

  const handleClick = () => {
    if (onReserveClick) {
      onReserveClick();
      return;
    }

    if (carId) {
      const params = new URLSearchParams({
        id: carId,
        type: "car",
        price: String(safePrice),
        currency: safeCurrency,
      });
      router.push(`/bookings/new?${params.toString()}`);
      return;
    }

    router.push("/bookings/new");
  };

  return (
    <div
      suppressHydrationWarning
      className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-between border-t border-[#ECE7DE] bg-white/95 px-6 py-4 backdrop-blur-md xl:hidden"
    >
      <div suppressHydrationWarning>
        <div
          suppressHydrationWarning
          className="flex items-baseline gap-1.5"
        >
          <span
            suppressHydrationWarning
            className="font-serif text-2xl font-bold text-[#0F3040]"
          >
            {safePrice.toLocaleString("en-US")}
          </span>
          <span
            suppressHydrationWarning
            className="text-xs font-bold text-[#0F3040]"
          >
            {safeCurrency}
          </span>
          <span className="text-xs text-gray-500">/ jour</span>
        </div>
        <span className="flex items-center gap-1 text-[11px] font-semibold text-[#C9956B]">
          <Zap size={11} className="fill-[#C9956B]" /> Disponible aujourd&apos;hui
        </span>
      </div>

      <button
        type="button"
        onClick={handleClick}
        className="rounded-2xl bg-[#0F3040] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md transition hover:bg-[#0A222E] active:scale-95"
      >
        Réserver
      </button>
    </div>
  );
}