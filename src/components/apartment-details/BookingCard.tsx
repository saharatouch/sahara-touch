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
};

export default function BookingCard({ price, listingId }: BookingCardProps) {
  const router = useRouter();

  const [range, setRange] = useState<DateRange>();
  const [guests, setGuests] = useState(2);

  const nights = useMemo(() => {
    if (!range?.from || !range?.to) return 0;
    return differenceInCalendarDays(range.to, range.from);
  }, [range]);

  const subtotal = nights * price;
  const serviceFee = nights > 0 ? 50 : 0;
  const taxes = nights > 0 ? Math.round(subtotal * 0.05) : 0;
  const total = subtotal + serviceFee + taxes;

  const handleReserve = () => {
    if (!range?.from || !range?.to) return;

    const params = new URLSearchParams({
      id: listingId,
      type: "apartment",
      price: String(price),
      checkIn: range.from.toISOString(),
      checkOut: range.to.toISOString(),
      guests: String(guests),
    });

    router.push(`/bookings/new?${params.toString()}`);
  };

  return (
    <aside className="rounded-3xl border border-[#ECE7DE] bg-white p-7 shadow-[0_20px_50px_rgba(15,48,64,0.06)] transition-all">
      {/* PRICE HEADER */}
      <div className="flex items-baseline justify-between border-b border-[#ECE7DE] pb-6">
        <div>
          <span className="font-serif text-3xl font-bold tracking-tight text-[#0F3040]">
            {price.toLocaleString()} MAD
          </span>
          <span className="ml-1 text-sm text-gray-500 font-medium">/ night</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#F5EFE8] px-3 py-1 text-xs font-semibold text-[#C9956B]">
          <Zap size={13} className="fill-[#C9956B]" /> Best Rate
        </span>
      </div>

      {/* INPUTS GROUP */}
      <div className="mt-6 space-y-4">
        {/* DATE SELECTOR */}
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500">
            Dates
          </label>
          <Popover>
            <PopoverTrigger className="flex w-full items-center justify-between rounded-2xl border border-[#ECE7DE] bg-[#F8F6F3]/50 px-4 py-3.5 text-left transition hover:border-[#C9956B] focus:outline-none focus:ring-2 focus:ring-[#C9956B]/20">
              <div>
                <p className="text-xs text-gray-400 font-medium">Check In – Check Out</p>
                <p className="mt-0.5 text-sm font-semibold text-[#0F3040]">
                  {range?.from ? (
                    range.to ? (
                      `${format(range.from, "MMM dd")} - ${format(range.to, "MMM dd")}`
                    ) : (
                      format(range.from, "MMM dd")
                    )
                  ) : (
                    <span className="text-gray-400 font-normal">Select travel dates</span>
                  )}
                </p>
              </div>
              <CalendarIcon size={18} className="text-[#C9956B]" />
            </PopoverTrigger>

            <PopoverContent className="w-auto p-0 border-[#ECE7DE] shadow-xl" align="end">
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
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500">
            Guests
          </label>
          <div className="relative">
            <select
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full appearance-none rounded-2xl border border-[#ECE7DE] bg-[#F8F6F3]/50 px-4 py-3.5 text-sm font-semibold text-[#0F3040] outline-none transition hover:border-[#C9956B] focus:border-[#C9956B]"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((g) => (
                <option key={g} value={g}>
                  {g} Guest{g > 1 ? "s" : ""}
                </option>
              ))}
            </select>
            <UsersIcon size={18} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#C9956B]" />
          </div>
        </div>
      </div>

      {/* PRICE BREAKDOWN */}
      {nights > 0 ? (
        <div className="mt-6 space-y-3.5 border-t border-[#ECE7DE] pt-6 text-sm">
          <div className="flex justify-between text-gray-600">
            <span>{price.toLocaleString()} MAD × {nights} night{nights > 1 ? "s" : ""}</span>
            <span className="font-semibold text-[#0F3040]">{subtotal.toLocaleString()} MAD</span>
          </div>

          <div className="flex justify-between text-gray-600">
            <span>Service Fee</span>
            <span className="font-semibold text-[#0F3040]">{serviceFee} MAD</span>
          </div>

          <div className="flex justify-between text-gray-600">
            <span>Estimated Taxes</span>
            <span className="font-semibold text-[#0F3040]">{taxes} MAD</span>
          </div>

          <div className="flex justify-between border-t border-[#ECE7DE] pt-4 text-base font-bold text-[#0F3040]">
            <span>Total</span>
            <span className="text-lg text-[#C9956B]">{total.toLocaleString()} MAD</span>
          </div>
        </div>
      ) : (
        <div className="mt-6 rounded-2xl bg-[#F8F6F3] p-4 text-center">
          <p className="text-xs font-medium text-gray-500">
            Add dates to see total pricing and fees
          </p>
        </div>
      )}

      {/* CTA BUTTON */}
      <button
        disabled={!range?.from || !range?.to}
        onClick={handleReserve}
        className="mt-6 flex h-14 w-full items-center justify-center rounded-2xl bg-[#C9956B] text-sm font-bold uppercase tracking-wider text-white shadow-md transition-all hover:bg-[#B8845A] active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none"
      >
        {nights > 0 ? "Reserve Now" : "Select Dates"}
      </button>

      {/* TRUST FOOTER */}
      <div className="mt-5 flex items-center justify-center gap-2 text-xs font-medium text-gray-500">
        <ShieldCheck size={16} className="text-emerald-600" />
        <span>You won&apos;t be charged yet</span>
      </div>
    </aside>
  );
}