"use client";

import { useState } from "react";
import { ShieldCheck, ArrowRight, Check, Plane, Users } from "lucide-react";

type TransferActionsProps = {
  fixedPrice?: number;
  currency?: string;
};

export default function TransferActions({
  fixedPrice = 250,
  currency = "DH",
}: TransferActionsProps) {
  const [flightNumber, setFlightNumber] = useState<string>("");
  const [date, setDate] = useState<string>("");
  const [passengers, setPassengers] = useState<number>(1);
  const [direction, setDirection] = useState<string>("Aéroport -> Hôtel");
  const [isBooked, setIsBooked] = useState<boolean>(false);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBooked(true);
    setTimeout(() => setIsBooked(false), 4000);
  };

  return (
    <div className="sticky top-28 rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-xl sm:p-7">
      <div className="flex items-baseline justify-between border-b border-[#ECE7DE] pb-5">
        <div>
          <span className="text-3xl font-extrabold text-[#0F3040]">{fixedPrice}</span>
          <span className="text-lg font-bold text-[#C9956B] ml-1">{currency}</span>
          <span className="text-xs font-medium text-gray-500"> / trajet</span>
        </div>
        <span className="rounded-full bg-[#C9956B]/10 px-3 py-1 text-xs font-bold text-[#C9956B]">
          Prix Fixe
        </span>
      </div>

      <form onSubmit={handleBooking} className="mt-6 flex flex-col gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#0F3040] mb-2">
            Type de Trajet
          </label>
          <select
            value={direction}
            onChange={(e) => setDirection(e.target.value)}
            className="w-full rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4]/30 px-4 py-3.5 text-sm font-semibold text-[#0F3040] outline-none"
          >
            <option value="Aéroport -> Hôtel">Arrivée: Aéroport → Hôtel/Logement</option>
            <option value="Hôtel -> Aéroport">Départ: Hôtel → Aéroport Hassan I</option>
            <option value="Aller-Retour">Aller-Retour Complet (500 DH)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#0F3040] mb-2">
            Date & Heure de Vol
          </label>
          <input
            type="datetime-local"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4]/30 px-4 py-3.5 text-sm font-semibold text-[#0F3040] outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#0F3040] mb-2">
            N° de Vol (Optionnel)
          </label>
          <input
            type="text"
            placeholder="ex: AT1420"
            value={flightNumber}
            onChange={(e) => setFlightNumber(e.target.value)}
            className="w-full rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4]/30 px-4 py-3.5 text-sm font-semibold text-[#0F3040] outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#0F3040] mb-2">
            Passagers
          </label>
          <div className="flex items-center justify-between rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4]/30 px-4 py-2">
            <span className="text-sm font-semibold text-[#0F3040]">{passengers} passager(s)</span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setPassengers((p) => Math.max(1, p - 1))}
                className="h-8 w-8 rounded-xl bg-white border border-[#ECE7DE] font-bold text-[#0F3040]"
              >
                -
              </button>
              <button
                type="button"
                onClick={() => setPassengers((p) => Math.min(6, p + 1))}
                className="h-8 w-8 rounded-xl bg-white border border-[#ECE7DE] font-bold text-[#0F3040]"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0F3040] py-4 text-sm font-bold uppercase tracking-wider text-white shadow-lg transition hover:bg-[#0F3040]/90 active:scale-95"
        >
          {isBooked ? (
            <>
              <Check size={18} className="text-green-400" />
              <span>Chauffeur Réservé !</span>
            </>
          ) : (
            <>
              <span>Réserver le Transfert</span>
              <ArrowRight size={18} className="text-[#C9956B]" />
            </>
          )}
        </button>
      </form>

      <div className="mt-5 flex items-center justify-center gap-2 text-center text-xs font-semibold text-gray-500">
        <ShieldCheck size={16} className="text-[#C9956B]" />
        <span>Accueil personnalisé avec pancarte à l'aéroport</span>
      </div>
    </div>
  );
}