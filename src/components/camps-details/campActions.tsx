"use client";

import { useState } from "react";
import { Users, ShieldCheck, ArrowRight, Check, Tent } from "lucide-react";

type CampActionsProps = {
  pricePerNight?: number;
  currency?: string;
};

export default function CampActions({
  pricePerNight = 750,
  currency = "DH",
}: CampActionsProps) {
  const [nights, setNights] = useState<number>(1);
  const [guests, setGuests] = useState<number>(2);
  const [date, setDate] = useState<string>("");
  const [isBooked, setIsBooked] = useState<boolean>(false);

  const totalPrice = pricePerNight * nights * Math.ceil(guests / 2);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBooked(true);
    setTimeout(() => setIsBooked(false), 4000);
  };

  return (
    <div className="sticky top-28 rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-xl sm:p-7">
      <div className="flex items-baseline justify-between border-b border-[#ECE7DE] pb-5">
        <div>
          <span className="text-3xl font-extrabold text-[#0F3040]">{pricePerNight}</span>
          <span className="text-lg font-bold text-[#C9956B] ml-1">{currency}</span>
          <span className="text-xs font-medium text-gray-500"> / nuit</span>
        </div>
        <span className="rounded-full bg-[#C9956B]/10 px-3 py-1 text-xs font-bold text-[#C9956B]">
          Dîner Inclus
        </span>
      </div>

      <form onSubmit={handleBooking} className="mt-6 flex flex-col gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#0F3040] mb-2">
            Date d'arrivée
          </label>
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4]/30 px-4 py-3.5 text-sm font-semibold text-[#0F3040] outline-none transition focus:border-[#C9956B] focus:bg-white"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F3040] mb-2">
              Nuits
            </label>
            <div className="flex items-center justify-between rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4]/30 px-3 py-2">
              <span className="text-sm font-semibold text-[#0F3040]">{nights}</span>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => setNights((p) => Math.max(1, p - 1))}
                  className="h-7 w-7 rounded-lg bg-white border border-[#ECE7DE] font-bold text-[#0F3040]"
                >
                  -
                </button>
                <button
                  type="button"
                  onClick={() => setNights((p) => p + 1)}
                  className="h-7 w-7 rounded-lg bg-white border border-[#ECE7DE] font-bold text-[#0F3040]"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F3040] mb-2">
              Personnes
            </label>
            <div className="flex items-center justify-between rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4]/30 px-3 py-2">
              <span className="text-sm font-semibold text-[#0F3040]">{guests}</span>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => setGuests((p) => Math.max(1, p - 1))}
                  className="h-7 w-7 rounded-lg bg-white border border-[#ECE7DE] font-bold text-[#0F3040]"
                >
                  -
                </button>
                <button
                  type="button"
                  onClick={() => setGuests((p) => p + 1)}
                  className="h-7 w-7 rounded-lg bg-white border border-[#ECE7DE] font-bold text-[#0F3040]"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-2 flex flex-col gap-2 rounded-2xl bg-[#F2EDE4]/40 p-4 text-sm font-medium text-gray-700">
          <div className="flex justify-between">
            <span>{pricePerNight} {currency} × {nights} nuit(s)</span>
            <span>{totalPrice} {currency}</span>
          </div>
          <div className="flex justify-between font-bold text-[#0F3040] border-t border-[#ECE7DE] pt-2 mt-1">
            <span>Total Estimé</span>
            <span className="text-base text-[#C9956B]">{totalPrice} {currency}</span>
          </div>
        </div>

        <button
          type="submit"
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0F3040] py-4 text-sm font-bold uppercase tracking-wider text-white shadow-lg transition hover:bg-[#0F3040]/90 active:scale-95"
        >
          {isBooked ? (
            <>
              <Check size={18} className="text-green-400" />
              <span>Réservation Demandée !</span>
            </>
          ) : (
            <>
              <span>Réserver le Camp</span>
              <ArrowRight size={18} className="text-[#C9956B]" />
            </>
          )}
        </button>
      </form>

      <div className="mt-5 flex items-center justify-center gap-2 text-center text-xs font-semibold text-gray-500">
        <ShieldCheck size={16} className="text-[#C9956B]" />
        <span>Confirmation rapide sans frais cachés</span>
      </div>
    </div>
  );
}