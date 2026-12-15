"use client";

import { Ticket, Calendar, ShieldCheck } from "lucide-react";

interface EventActionsProps {
  price?: number | string;
  date?: string;
  onBook?: () => void;
}

export default function EventActions({ price, date, onBook }: EventActionsProps) {
  // إظهار الثمن الحقيقي بدقة
  const renderPrice = () => {
    if (price === undefined || price === null) return "Sur Demande";
    if (price === 0 || price === "0") return "Gratuit";
    if (typeof price === "number") return `${price} MAD`;
    return price;
  };

  return (
    <div className="rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-sm">
      <div className="flex items-baseline justify-between border-b border-[#ECE7DE] pb-4">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Prix / Ticket
        </span>
        <span className="text-2xl font-black text-[#0F3040]">
          {renderPrice()}
        </span>
      </div>

      {date && (
        <div className="mt-4 flex items-center gap-2 text-xs font-medium text-gray-600">
          <Calendar size={16} className="text-[#C9956B]" />
          <span>{date}</span>
        </div>
      )}

      <button
        onClick={onBook}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0F3040] py-4 text-sm font-bold text-white shadow-md transition hover:bg-[#16445a]"
      >
        <Ticket size={18} />
        <span>Réserver Maintenant</span>
      </button>

      <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] font-medium text-gray-400">
        <ShieldCheck size={14} className="text-emerald-600" />
        <span>Confirmation instantanée</span>
      </div>
    </div>
  );
}