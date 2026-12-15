"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarIcon, ShieldCheck, Zap, Users as UsersIcon } from "lucide-react";
import { format, differenceInCalendarDays } from "date-fns";
import { DateRange } from "react-day-picker";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

type BookingCardProps = {
  price: number;
  listingId: string;
  partnerId?: string;
  unit?: string;
  maxGuests?: number;
};

export default function BookingCard({
  price,
  listingId,
  partnerId,
  unit = "/ night",
  maxGuests = 8,
}: BookingCardProps) {
  const router = useRouter();

  const [range, setRange] = useState<DateRange | undefined>();
  const [guests, setGuests] = useState(2);

  const safeMaxGuests = Math.max(1, maxGuests);
  const guestOptions = useMemo(
    () => Array.from({ length: safeMaxGuests }, (_, idx) => idx + 1),
    [safeMaxGuests]
  );

  const nights = useMemo(() => {
    if (!range?.from || !range?.to) return 0;
    const diff = differenceInCalendarDays(range.to, range.from);
    return diff > 0 ? diff : 0;
  }, [range]);

  const subtotal = nights * price;
  const serviceFee = nights > 0 ? 50 : 0;
  const taxes = nights > 0 ? Math.round(subtotal * 0.05) : 0;
  const total = subtotal + serviceFee + taxes;

  const handleReserve = () => {
    if (!range?.from || !range?.to || nights <= 0) return;

    const params = new URLSearchParams({
      id: listingId,
      type: "apartment",
      price: String(price),
      checkIn: range.from.toISOString(),
      checkOut: range.to.toISOString(),
      guests: String(guests),
    });

    if (partnerId) {
      params.set("partnerId", partnerId);
    }

    router.push(`/bookings/new?${params.toString()}`);
  };

  return (
    <aside className="w-full rounded-xl border border-[#ECE7DE] bg-white p-3.5 shadow-[0_10px_28px_rgba(15,48,64,0.06)] sm:rounded-2xl sm:p-5">
      {/* PRICE HEADER */}
      <div className="flex items-baseline justify-between gap-2 border-b border-[#ECE7DE] pb-3">
        <div className="min-w-0">
          <span className="font-serif text-xl font-bold tracking-tight text-[#0F3040] sm:text-2xl">
            {price.toLocaleString()} MAD
          </span>
          <span className="ms-1 text-[11px] font-medium text-gray-500 sm:text-xs">
            {unit}
          </span>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F5EFE8] px-2 py-0.5 text-[10px] font-semibold text-[#C9956B]">
          <Zap size={11} className="fill-[#C9956B]" /> Best Rate
        </span>
      </div>

      {/* INPUTS GROUP */}
      <div className="mt-3 space-y-2.5 sm:mt-4 sm:space-y-3">
        {/* DATE SELECTOR */}
        <div>
          <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-gray-500">
            Dates
          </label>
          <Popover>
            <PopoverTrigger className="flex w-full items-center justify-between gap-2 rounded-xl border border-[#ECE7DE] bg-[#F8F6F3]/60 px-3 py-2 text-start transition hover:border-[#C9956B] focus:outline-none focus:ring-2 focus:ring-[#C9956B]/20">
              <div className="min-w-0">
                <p className="text-[10px] font-medium text-gray-400">
                  Check In – Check Out
                </p>
                <p className="mt-0.5 truncate text-xs font-semibold text-[#0F3040]">
                  {range?.from ? (
                    range.to ? (
                      `${format(range.from, "MMM dd")} - ${format(range.to, "MMM dd")}`
                    ) : (
                      format(range.from, "MMM dd")
                    )
                  ) : (
                    <span className="font-normal text-gray-400">
                      Select travel dates
                    </span>
                  )}
                </p>
              </div>
              <CalendarIcon size={15} className="shrink-0 text-[#C9956B]" />
            </PopoverTrigger>

            <PopoverContent
              className="z-50 w-auto max-w-[calc(100vw-2rem)] border-[#ECE7DE] p-0 shadow-xl"
              align="center"
              sideOffset={6}
            >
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

        {/* GUESTS SELECTOR */}
        <div>
          <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-gray-500">
            Guests
          </label>
          <div className="relative">
            <select
              value={Math.min(guests, safeMaxGuests)}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full appearance-none rounded-xl border border-[#ECE7DE] bg-[#F8F6F3]/60 px-3 py-2 pe-8 text-xs font-semibold text-[#0F3040] outline-none transition hover:border-[#C9956B] focus:border-[#C9956B]"
            >
              {guestOptions.map((g) => (
                <option key={g} value={g}>
                  {g} Guest{g > 1 ? "s" : ""}
                </option>
              ))}
            </select>
            <UsersIcon
              size={15}
              className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-[#C9956B]"
            />
          </div>
        </div>
      </div>

      {/* PRICE BREAKDOWN */}
      {nights > 0 ? (
        <div className="mt-3 space-y-1.5 border-t border-[#ECE7DE] pt-3 text-xs sm:mt-4">
          <div className="flex justify-between text-gray-600">
            <span>
              {price.toLocaleString()} MAD × {nights} night{nights > 1 ? "s" : ""}
            </span>
            <span className="font-semibold text-[#0F3040]">
              {subtotal.toLocaleString()} MAD
            </span>
          </div>

          <div className="flex justify-between text-gray-600">
            <span>Service Fee</span>
            <span className="font-semibold text-[#0F3040]">{serviceFee} MAD</span>
          </div>

          <div className="flex justify-between text-gray-600">
            <span>Estimated Taxes</span>
            <span className="font-semibold text-[#0F3040]">{taxes} MAD</span>
          </div>

          <div className="flex justify-between border-t border-[#ECE7DE] pt-2 text-xs font-bold text-[#0F3040] sm:text-sm">
            <span>Total</span>
            <span className="text-sm text-[#C9956B] sm:text-base">
              {total.toLocaleString()} MAD
            </span>
          </div>
        </div>
      ) : (
        <div className="mt-3 rounded-xl bg-[#F8F6F3] px-3 py-2 text-center sm:mt-4">
          <p className="text-[11px] font-medium text-gray-500">
            Add dates to see total pricing and fees
          </p>
        </div>
      )}

      {/* CTA BUTTON */}
      <button
        type="button"
        disabled={nights <= 0}
        onClick={handleReserve}
        className="mt-3 flex h-10 w-full items-center justify-center rounded-xl bg-[#C9956B] px-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:bg-[#B8845A] active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none sm:mt-4 sm:h-11"
      >
        {nights > 0 ? "Reserve Now" : "Select Dates"}
      </button>

      {/* TRUST FOOTER */}
      <div className="mt-3 flex items-center justify-center gap-1 text-[10px] font-medium text-gray-500 sm:text-[11px]">
        <ShieldCheck size={14} className="shrink-0 text-emerald-600" />
        <span>You won&apos;t be charged yet</span>
      </div>
    </aside>
  );
}