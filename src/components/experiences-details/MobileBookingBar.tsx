"use client";

import { useState } from "react";
import { Zap } from "lucide-react";

type MobileBookingBarProps = {
  pricePerDay: number;
  onReserveClick: () => void;
};

export default function MobileBookingBar({
  pricePerDay,
  onReserveClick,
}: MobileBookingBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-between border-t border-[#ECE7DE] bg-white/95 px-6 py-4 backdrop-blur-md lg:hidden">
      <div>
        <div className="flex items-baseline gap-1">
          <span className="font-serif text-2xl font-bold text-[#0F3040]">
            {pricePerDay.toLocaleString()} MAD
          </span>
          <span className="text-xs text-gray-500">/ jour</span>
        </div>
        <span className="flex items-center gap-1 text-[11px] font-semibold text-[#C9956B]">
          <Zap size={11} className="fill-[#C9956B]" /> Disponible aujourd'hui
        </span>
      </div>

      <button
        type="button"
        onClick={onReserveClick}
        className="rounded-2xl bg-[#0F3040] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md transition hover:bg-[#0A222E] active:scale-95"
      >
        Réserver
      </button>
    </div>
  );
}