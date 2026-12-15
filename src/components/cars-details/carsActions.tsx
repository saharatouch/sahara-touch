"use client";

import { Plane, UserCheck, RefreshCw } from "lucide-react";

export default function CarsActions() {
  const highlights = [
    {
      title: "Livraison Aéroport",
      desc: "Remise des clés directement à l'Aéroport Hassan I / Agadir",
      icon: Plane,
    },
    {
      title: "Option Chauffeur",
      desc: "Chauffeur privé expérimenté disponible sur demande",
      icon: UserCheck,
    },
    {
      title: "Annulation Flexible",
      desc: "Remboursement à 100% jusqu'à 48h avant la prise en charge",
      icon: RefreshCw,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-3 border-b border-[#ECE7DE]">
      {highlights.map((h, i) => {
        const Icon = h.icon;
        return (
          <div
            key={i}
            className="flex items-start gap-3.5 rounded-2xl border border-[#ECE7DE] bg-[#F8F6F3]/40 p-4 transition hover:border-[#C9956B]/40"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5EFE8] text-[#C9956B]">
              <Icon size={20} />
            </div>
            <div>
              <h5 className="text-xs sm:text-sm font-bold text-[#0F3040]">{h.title}</h5>
              <p className="mt-0.5 text-xs leading-relaxed text-gray-500">{h.desc}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}