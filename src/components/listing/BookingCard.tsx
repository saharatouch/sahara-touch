"use client";

import { CalendarDays, ShieldCheck } from "lucide-react";

type BookingCardProps = {
  price: number;
  bookingUrl: string;
};

export default function BookingCard({
  price,
  bookingUrl,
}: BookingCardProps) {
  return (
    <aside className="sticky top-24">

      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl">

        <div className="border-b p-6">

          <p className="text-sm text-gray-500">
            Starting from
          </p>

          <h2 className="mt-2 text-4xl font-bold text-[#C9956B]">
            {price} MAD
          </h2>

          <p className="mt-1 text-gray-500">
            per night
          </p>

        </div>

        <div className="space-y-4 p-6">

          <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#C9956B] py-4 text-lg font-semibold text-white transition hover:bg-[#B8865E]">

            <CalendarDays className="h-5 w-5" />

            Reserve now

          </button>

          <a
            href={bookingUrl}
            className="block w-full rounded-2xl border py-4 text-center font-semibold transition hover:bg-gray-50"
          >
            Book instantly
          </a>

          <div className="rounded-2xl bg-[#F8F5F2] p-4">

            <div className="flex items-center gap-3">

              <ShieldCheck className="h-6 w-6 text-[#C9956B]" />

              <div>

                <p className="font-semibold">
                  Secure booking
                </p>

                <p className="text-sm text-gray-500">
                  Your payment is protected.
                </p>

              </div>

            </div>

          </div>

          <div className="space-y-3 text-sm">

            <div className="flex justify-between">

              <span>Cleaning fee</span>

              <span>Included</span>

            </div>

            <div className="flex justify-between">

              <span>Service fee</span>

              <span>Free</span>

            </div>

            <div className="flex justify-between border-t pt-3 font-semibold">

              <span>Total</span>

              <span>{price} MAD</span>

            </div>

          </div>

        </div>

      </div>

    </aside>
  );
}