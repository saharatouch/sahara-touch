"use client";

import { useState } from "react";
import { ShieldCheck, ArrowRight, Check, Calendar } from "lucide-react";

type TransportActionsProps = {
  pricePerDay?: number;
  currency?: string;
};

export default function TransportActions({
  pricePerDay = 850,
  currency = "DH",
}: TransportActionsProps) {
  const [days, setDays] = useState<number>(1);
  const [pickupDate, setPickupDate] = useState<string>("");
  const [withDriver, setWithDriver] = useState<boolean>(false);
  const [isBooked, setIsBooked] = useState<boolean>(false);

  const driverOptionPrice = withDriver ? 200 * days : 0;
  const totalPrice = pricePerDay * days + driverOptionPrice;

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBooked(true);
    setTimeout(() => setIsBooked(false), 4000);
  };

  return (
    <div className="sticky top-28 rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-xl sm:p-7">
      <div className="flex items-baseline justify-between border-b border-[#ECE7DE] pb-5">
        <div>
          <span className="text-3xl font-extrabold text-[#0F3040]">{pricePerDay}</span>
          <span className="text-lg font-bold text-[#C9956B] ml-1">{currency}</span>
          <span className="text-xs font-medium text-gray-500"> / jour</span>
        </div>
        <span className="rounded-full bg-[#C9956B]/10 px-3 py-1 text-xs font-bold text-[#C9956B]">
          Km Illimité
        </span>
      </div>

      <form onSubmit={handleBooking} className="mt-6 flex flex-col gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#0F3040] mb-2">
            Date de prise en charge
          </label>
          <input
            type="date"
            required
            value={pickupDate}
            onChange={(e) => setPickupDate(e.target.value)}
            className="w-full rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4]/30 px-4 py-3.5 text-sm font-semibold text-[#0F3040] outline-none transition focus:border-[#C9956B]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#0F3040] mb-2">
            Durée (Jours)
          </label>
          <div className="flex items-center justify-between rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4]/30 px-4 py-2">
            <span className="text-sm font-semibold text-[#0F3040]">{days} jour(s)</span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setDays((p) => Math.max(1, p - 1))}
                className="h-8 w-8 rounded-xl bg-white border border-[#ECE7DE] font-bold text-[#0F3040]"
              >
                -
              </button>
              <button
                type="button"
                onClick={() => setDays((p) => p + 1)}
                className="h-8 w-8 rounded-xl bg-white border border-[#ECE7DE] font-bold text-[#0F3040]"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <label className="flex items-center gap-3 cursor-pointer rounded-2xl border border-[#ECE7DE] p-3.5 bg-[#F2EDE4]/20 transition hover:bg-[#F2EDE4]/40">
          <input
            type="checkbox"
            checked={withDriver}
            onChange={(e) => setWithDriver(e.target.checked)}
            className="h-4 w-4 rounded accent-[#C9956B]"
          />
          <span className="text-xs font-bold text-[#0F3040]">
            Ajouter un Chauffeur Sahraoui (+200 DH/jour)
          </span>
        </label>

        <div className="mt-2 flex flex-col gap-2 rounded-2xl bg-[#F2EDE4]/40 p-4 text-sm font-medium text-gray-700">
          <div className="flex justify-between">
            <span>Location ({days} jours)</span>
            <span>{pricePerDay * days} {currency}</span>
          </div>
          {withDriver && (
            <div className="flex justify-between text-xs text-[#C9956B]">
              <span>Option Chauffeur</span>
              <span>+{driverOptionPrice} {currency}</span>
            </div>
          )}
          <div className="flex justify-between font-bold text-[#0F3040] border-t border-[#ECE7DE] pt-2 mt-1">
            <span>Total</span>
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
              <span>Demande Envoyée !</span>
            </>
          ) : (
            <>
              <span>Réserver le Véhicule</span>
              <ArrowRight size={18} className="text-[#C9956B]" />
            </>
          )}
        </button>
      </form>

      <div className="mt-5 flex items-center justify-center gap-2 text-center text-xs font-semibold text-gray-500">
        <ShieldCheck size={16} className="text-[#C9956B]" />
        <span>Assurance Tous Risques Incluse</span>
      </div>
    </div>
  );
}