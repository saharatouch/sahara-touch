"use client";

import { useMemo, useState } from "react";

import { useRouter } from "next/navigation";

import { CalendarIcon } from "lucide-react";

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

export default function BookingCard({
  price,
  listingId,
}: BookingCardProps) {

  const router = useRouter();

  const [range, setRange] = useState<DateRange | undefined>();

  const [guests, setGuests] = useState(2);

  const nights = useMemo(() => {

    if (!range?.from || !range?.to) return 0;

    return differenceInCalendarDays(
      range.to,
      range.from
    );

  }, [range]);

  const subtotal = nights * price;

  const serviceFee = nights ? 50 : 0;

  const taxes = nights ? 30 : 0;

  const total = subtotal + serviceFee + taxes;

  return (

    <aside
      className="
      sticky
      top-28
      rounded-[34px]
      border
      border-[#ECE7DE]
      bg-white
      p-8
      shadow-[0_20px_60px_rgba(0,0,0,.08)]
    "
    >

      {/* PRICE */}

      <div>

        <span
          className="
          text-4xl
          font-bold
          tracking-tight
        "
        >
          {price} MAD
        </span>

        <span className="ml-2 text-gray-500">

          / night

        </span>

      </div>

      {/* DATE PICKER */}

      <div className="mt-8">

        <Popover>

          <PopoverTrigger
            render={
              <button

              className="
              flex
              w-full
              items-center
              justify-between
              rounded-2xl
              border
              border-[#ECE7DE]
              px-5
              py-5
              transition
              hover:border-[#C9956B]
            "

              >

              <div className="text-left">

                <p
                  className="
                  text-xs
                  uppercase
                  tracking-widest
                  text-gray-400
                "
                >
                  Check In / Check Out
                </p>

                <p className="mt-2 font-medium">

                  {range?.from
                    ? range.to
                      ? `${format(
                          range.from,
                          "MMM dd"
                        )} - ${format(
                          range.to,
                          "MMM dd"
                        )}`
                      : format(
                          range.from,
                          "MMM dd"
                        )
                    : "Select your dates"}

                </p>

              </div>

              <CalendarIcon
                size={20}
                className="text-[#C9956B]"
              />

              </button>
            }
          />

          <PopoverContent
            className="w-auto p-0"
            align="start"
          >

            <Calendar
              mode="range"
              selected={range}
              onSelect={setRange}
              numberOfMonths={2}
            />

          </PopoverContent>

        </Popover>

      </div>

      {/* Guests */}

      <div className="mt-5">

        <label
          className="
          mb-2
          block
          text-xs
          uppercase
          tracking-widest
          text-gray-400
        "
        >
          Guests
        </label>

        <select
          value={guests}
          onChange={(e) =>
            setGuests(Number(e.target.value))
          }
          className="
          h-14
          w-full
          rounded-2xl
          border
          border-[#ECE7DE]
          bg-white
          px-5
          font-medium
          outline-none
          transition
          hover:border-[#C9956B]
          focus:border-[#C9956B]
        "
        >

          {[1,2,3,4,5,6,7,8].map((g)=>(
            <option
              key={g}
              value={g}
            >
              {g} Guest{g>1?"s":""}
            </option>
          ))}

        </select>

      </div>

      {/* Summary */}

      <div
        className="
        mt-8
        space-y-5
        border-t
        border-[#ECE7DE]
        pt-7
      "
      >

        <div className="flex justify-between">

          <span className="text-gray-500">

            {price} MAD × {nights || 0} night{nights>1?"s":""}

          </span>

          <span>

            {subtotal} MAD

          </span>

        </div>

        <div className="flex justify-between">

          <span className="text-gray-500">

            Service Fee

          </span>

          <span>

            {serviceFee} MAD

          </span>

        </div>

        <div className="flex justify-between">

          <span className="text-gray-500">

            Taxes

          </span>

          <span>

            {taxes} MAD

          </span>

        </div>

        <div
          className="
          flex
          justify-between
          border-t
          border-[#ECE7DE]
          pt-5
          text-xl
          font-bold
        "

        >

          <span>Total</span>

          <span>

            {total} MAD

          </span>

        </div>

      </div>

      {/* Button */}

      <button
        disabled={!range?.from || !range?.to}
        onClick={() => {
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
        }}
        className="
        mt-8
        h-16
        w-full
        rounded-2xl
        bg-[#C9956B]
        text-lg
        font-semibold
        text-white
        transition-all
        duration-300
        hover:scale-[1.02]
        hover:bg-[#B8865E]
        disabled:cursor-not-allowed
        disabled:bg-gray-300
      "
      >

        Reserve Now

      </button>

      <p
        className="
        mt-4
        text-center
        text-sm
        text-gray-500
      "
      >

        You won&apos;t be charged yet

      </p>

    </aside>

  );

}
