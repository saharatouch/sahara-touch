"use client";

import { Button } from "@/components/ui/button";

type BookingCardProps = {
  price: number;
  unit?: string;
};

export default function BookingCard({
  price,
  unit = "/night",
}: BookingCardProps) {
  return (
    <div className="rounded-3xl border border-[#ECE4D8] bg-white p-6 shadow-lg">

      <div className="mb-6">
        <h2 className="text-4xl font-bold text-[#C9956B]">
          {price} MAD
        </h2>

        <p className="text-gray-500">
          {unit}
        </p>
      </div>

      <div className="space-y-4">

        <div>
          <label className="mb-2 block text-sm font-medium">
            Check-in
          </label>

          <input
            type="date"
            className="w-full rounded-xl border p-3"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Check-out
          </label>

          <input
            type="date"
            className="w-full rounded-xl border p-3"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Guests
          </label>

          <select className="w-full rounded-xl border p-3">
            <option>1 Guest</option>
            <option>2 Guests</option>
            <option>3 Guests</option>
            <option>4 Guests</option>
            <option>5+ Guests</option>
          </select>
        </div>

      </div>

      <Button
        className="mt-8 h-14 w-full rounded-2xl bg-[#C9956B] text-lg hover:bg-[#B88D58]"
      >
        Reserve Now
      </Button>

      <p className="mt-4 text-center text-sm text-gray-500">
        You won't be charged yet.
      </p>

    </div>
  );
}