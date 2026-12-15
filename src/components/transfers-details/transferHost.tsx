"use client";

import Image from "next/image";
import { ShieldCheck, PhoneCall, MessageCircle, Star, Award } from "lucide-react";

type CarsHostProps = {
  hostName?: string;
  agencyName?: string;
  avatarUrl?: string;
  rating?: number;
  rentalsCount?: number;
  verified?: boolean;
  phone?: string;
  whatsapp?: string;
};

export default function CarsHost({
  hostName = "Hôte",
  agencyName = "Sahara Touch Fleet",
  avatarUrl = "/avatar-agency.png",
  rating = 4.9,
  rentalsCount = 120,
  verified = true,
  phone = "+212 600 000 000",
  whatsapp = "+212 600 000 000",
}: CarsHostProps) {
  // Safe fallbacks in case props are explicitly passed as null/undefined/empty
  const safeHostName = hostName?.trim() || "Hôte";
  const safeAvatarUrl = avatarUrl?.trim() || "/avatar-agency.png";
  const safePhone = phone || "";
  const safeWhatsapp = whatsapp || "";

  return (
    <div className="py-8 border-b border-[#ECE7DE]">
      <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-[#C9956B]">
            <Image
              src={safeAvatarUrl}
              alt={safeHostName}
              fill
              className="object-cover"
            />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-serif text-lg font-bold text-[#0F3040]">
                {safeHostName}
              </h4>
              {verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                  <ShieldCheck size={12} /> Vérifié
                </span>
              )}
            </div>
            <p className="text-xs font-medium text-gray-500">{agencyName}</p>
            <div className="mt-1 flex items-center gap-3 text-xs text-gray-600">
              <span className="flex items-center gap-1 font-semibold text-[#0F3040]">
                <Star size={13} className="fill-[#C9956B] text-[#C9956B]" /> {rating}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-gray-500">
                <Award size={13} className="text-[#C9956B]" /> {rentalsCount}+ locations réussies
              </span>
            </div>
          </div>
        </div>

        {/* Quick Contact Buttons */}
        <div className="flex items-center gap-3">
          <a
            href={`https://wa.me/${safeWhatsapp.replace(/[^0-9]/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-2xl border border-emerald-500 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100"
          >
            <MessageCircle size={15} />
            <span>WhatsApp</span>
          </a>
          <a
            href={`tel:${safePhone}`}
            className="flex items-center gap-2 rounded-2xl bg-[#0F3040] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#0A222E]"
          >
            <PhoneCall size={15} />
            <span>Appeler</span>
          </a>
        </div>
      </div>
    </div>
  );
}