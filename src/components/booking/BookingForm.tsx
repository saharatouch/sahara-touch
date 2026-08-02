"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type BookingFormProps = {
  listingId: string;
  listingType: string;
  price: number;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
};

export default function BookingForm({
  listingId,
  listingType,
  price,
  initialCheckIn = "",
  initialCheckOut = "",
  initialGuests = 1,
}: BookingFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(initialGuests);
  const [note, setNote] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          listingId,
          listingType,
          price,
          checkIn,
          checkOut,
          guests,
          note,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Booking failed");
      }

      router.push("/bookings/success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Booking failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-2xl space-y-6 rounded-2xl border bg-white p-8 shadow-sm"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium">Check-in</label>
          <input
            type="date"
            required
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full rounded-xl border p-4 outline-none focus:border-[#C9A96E]"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">Check-out</label>
          <input
            type="date"
            required
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full rounded-xl border p-4 outline-none focus:border-[#C9A96E]"
          />
        </div>
      </div>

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

      <div className="rounded-xl bg-[#FBF7F2] p-5">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Total price</span>
          <span className="text-2xl font-bold text-[#C9A96E]">{price} MAD</span>
        </div>
      </div>

      {error && <p className="text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-black py-4 text-lg font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Confirm Booking"}
      </button>
    </form>
  );
}
