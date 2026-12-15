"use client";

import { useState } from "react";
import { Calendar, Users, ShieldCheck, ArrowRight, Check } from "lucide-react";

type TourActionsProps = {
  pricePerPerson?: number;
  currency?: string;
  tourTitle?: string;
};

export default function TourActions({
  pricePerPerson = 450,
  currency = "DH",
  tourTitle = "Circuit Touristique",
}: TourActionsProps) {
  const [guests, setGuests] = useState<number>(1);
  const [date, setDate] = useState<string>("");
  const [isBooked, setIsBooked] = useState<boolean>(false);

  const totalPrice = pricePerPerson * guests;

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBooked(true);
    setTimeout(() => setIsBooked(false), 4000);
  };

  return (
    <div className="sticky top-28 rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-xl sm:p-7">
      {/* Price Header */}
      <div className="flex items-baseline justify-between border-b border-[#ECE7DE] pb-5">
        <div>
          <span className="text-3xl font-extrabold text-[#0F3040]">{pricePerPerson}</span>
          <span className="text-lg font-bold text-[#C9956B] ml-1">{currency}</span>
          <span className="text-xs font-medium text-gray-500"> / personne</span>
        </div>
        <span className="rounded-full bg-[#C9956B]/10 px-3 py-1 text-xs font-bold text-[#C9956B]">
          Prix Garanti
        </span>
      </div>

      {/* Form */}
      <form onSubmit={handleBooking} className="mt-6 flex flex-col gap-4">
        {/* Date Selection */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#0F3040] mb-2">
            Date de départ
          </label>
          <div className="relative">
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4]/30 px-4 py-3.5 text-sm font-semibold text-[#0F3040] outline-none transition focus:border-[#C9956B] focus:bg-white"
            />
          </div>
        </div>

        {/* Guests Selection */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#0F3040] mb-2">
            Nombre de personnes
          </label>
          <div className="flex items-center justify-between rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4]/30 px-4 py-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#0F3040]">
              <Users size={18} className="text-[#C9956B]" />
              <span>{guests} {guests > 1 ? "Personnes" : "Personne"}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setGuests((p) => Math.max(1, p - 1))}
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-white border border-[#ECE7DE] text-lg font-bold text-[#0F3040] transition hover:bg-[#F2EDE4]"
              >
                -
              </button>
              <button
                type="button"
                onClick={() => setGuests((p) => p + 1)}
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-white border border-[#ECE7DE] text-lg font-bold text-[#0F3040] transition hover:bg-[#F2EDE4]"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="mt-2 flex flex-col gap-2 rounded-2xl bg-[#F2EDE4]/40 p-4 text-sm font-medium text-gray-700">
          <div className="flex justify-between">
            <span>{pricePerPerson} {currency} × {guests} pers.</span>
            <span>{totalPrice} {currency}</span>
          </div>
          <div className="flex justify-between font-bold text-[#0F3040] border-t border-[#ECE7DE] pt-2 mt-1">
            <span>Total</span>
            <span className="text-base text-[#C9956B]">{totalPrice} {currency}</span>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0F3040] py-4 text-sm font-bold uppercase tracking-wider text-white shadow-lg transition hover:bg-[#0F3040]/90 active:scale-95"
        >
          {isBooked ? (
            <>
              <Check size={18} className="text-green-400" />
              <span>Demande Envoyée !</span>
            </>
          ) : (
            <>
              <span>Réserver le Circuit</span>
              <ArrowRight size={18} className="text-[#C9956B]" />
            </>
          )}
        </button>
      </form>

      {/* Protection Note */}
      <div className="mt-5 flex items-center justify-center gap-2 text-center text-xs font-semibold text-gray-500">
        <ShieldCheck size={16} className="text-[#C9956B]" />
        <span>Paiement sécurisé & Annulation gratuite</span>
      </div>
    </div>
  );
}