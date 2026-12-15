"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarIcon, ShieldCheck, Fuel, Gauge, Clock } from "lucide-react";
import { format, differenceInCalendarDays } from "date-fns";
import { DateRange } from "react-day-picker";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

type CarBookingCardProps = {
  pricePerDay: number;
  carId: string;
  depositAmount?: number;
  unlimitedKm?: boolean;
};

export default function BookingCard({
  pricePerDay,
  carId,
  depositAmount = 5000,
  unlimitedKm = true,
}: CarBookingCardProps) {
  const router = useRouter();

  const [range, setRange] = useState<DateRange>();
  const [pickupTime, setPickupTime] = useState("10:00");
  const [returnTime, setReturnTime] = useState("10:00");

  const days = useMemo(() => {
    if (!range?.from || !range?.to) return 0;
    const diff = differenceInCalendarDays(range.to, range.from);
    return diff > 0 ? diff : 1; // Minimum 1 day rental
  }, [range]);

  const rentalTotal = days * pricePerDay;
  const insuranceFee = days > 0 ? days * 80 : 0; // Standard coverage option
  const total = rentalTotal + insuranceFee;

  const handleReserve = () => {
    if (!range?.from || !range?.to) return;

    const params = new URLSearchParams({
      id: carId,
      type: "car",
      price: String(pricePerDay),
      pickupDate: range.from.toISOString(),
      returnDate: range.to.toISOString(),
      pickupTime,
      returnTime,
    });

    router.push(`/bookings/cars/new?${params.toString()}`);
  };

  return (
    <aside className="rounded-3xl border border-[#ECE7DE] bg-white p-7 shadow-[0_20px_50px_rgba(15,48,64,0.06)]">
      {/* PRICE HEADER */}
      <div className="flex items-baseline justify-between border-b border-[#ECE7DE] pb-6">
        <div>
          <span className="font-serif text-3xl font-bold tracking-tight text-[#0F3040]">
            {pricePerDay.toLocaleString()} MAD
          </span>
          <span className="ml-1 text-sm font-medium text-gray-500">/ day</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#F5EFE8] px-3 py-1 text-xs font-semibold text-[#C9956B]">
          <Gauge size={13} /> {unlimitedKm ? "Unlimited Km" : "200 km/day"}
        </span>
      </div>

      {/* INPUTS GROUP */}
      <div className="mt-6 space-y-4">
        {/* DATE SELECTOR */}
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-500">
            Rental Period
          </label>
          <Popover>
            <PopoverTrigger className="flex w-full items-center justify-between rounded-2xl border border-[#ECE7DE] bg-[#F8F6F3]/50 px-4 py-3.5 text-left transition hover:border-[#C9956B] focus:outline-none focus:ring-2 focus:ring-[#C9956B]/20">
              <div>
                <p className="text-xs font-medium text-gray-400">Pick-up – Return</p>
                <p className="mt-0.5 text-sm font-semibold text-[#0F3040]">
                  {range?.from ? (
                    range.to ? (
                      `${format(range.from, "MMM dd")} - ${format(range.to, "MMM dd")}`
                    ) : (
                      format(range.from, "MMM dd")
                    )
                  ) : (
                    <span className="font-normal text-gray-400">Select rental dates</span>
                  )}
                </p>
              </div>
              <CalendarIcon size={18} className="text-[#C9956B]" />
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

        {/* TIME PICKERS */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-gray-500">Pick-up Time</label>
            <div className="relative">
              <select
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                className="w-full appearance-none rounded-xl border border-[#ECE7DE] bg-[#F8F6F3]/50 px-3 py-2.5 text-xs font-semibold text-[#0F3040] outline-none hover:border-[#C9956B]"
              >
                {["08:00", "09:00", "10:00", "11:00", "12:00", "14:00", "16:00", "18:00"].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <Clock size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#C9956B]" />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-gray-500">Return Time</label>
            <div className="relative">
              <select
                value={returnTime}
                onChange={(e) => setReturnTime(e.target.value)}
                className="w-full appearance-none rounded-xl border border-[#ECE7DE] bg-[#F8F6F3]/50 px-3 py-2.5 text-xs font-semibold text-[#0F3040] outline-none hover:border-[#C9956B]"
              >
                {["08:00", "09:00", "10:00", "11:00", "12:00", "14:00", "16:00", "18:00"].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <Clock size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#C9956B]" />
            </div>
          </div>
        </div>
      </div>

      {/* RESERVE BUTTON */}
      <button
        type="button"
        disabled={!range?.from || !range?.to}
        onClick={handleReserve}
        className="mt-6 w-full rounded-2xl bg-[#0F3040] py-4 text-xs font-bold uppercase tracking-widest text-white transition-all hover:bg-[#0A222E] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {range?.from && range?.to ? "Book Vehicle" : "Select Dates"}
      </button>

      {/* PRICE BREAKDOWN */}
      {days > 0 && (
        <div className="mt-6 space-y-3 border-t border-[#ECE7DE] pt-6 text-sm text-gray-600">
          <div className="flex justify-between">
            <span>{pricePerDay.toLocaleString()} MAD x {days} days</span>
            <span className="font-semibold text-[#0F3040]">{rentalTotal.toLocaleString()} MAD</span>
          </div>
          <div className="flex justify-between">
            <span>Basic Comprehensive Insurance</span>
            <span className="font-semibold text-[#0F3040]">{insuranceFee} MAD</span>
          </div>
          <div className="flex justify-between border-t border-[#ECE7DE] pt-3 text-base font-bold text-[#0F3040]">
            <span>Total</span>
            <span className="text-[#C9956B]">{total.toLocaleString()} MAD</span>
          </div>
          <p className="pt-2 text-xs text-gray-400">
            * Security deposit of {depositAmount.toLocaleString()} MAD required upon vehicle delivery.
          </p>
        </div>
      )}

      {/* TRUST FOOTER */}
      <div className="mt-6 flex items-center justify-center gap-2 text-xs font-medium text-emerald-700">
        <ShieldCheck size={16} className="text-emerald-600" />
        <span>Free cancellation up to 48h prior</span>
      </div>
    </aside>
  );
}