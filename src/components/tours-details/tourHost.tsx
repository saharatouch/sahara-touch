"use client";

import Image from "next/image";
import { ShieldCheck, Star, MessageSquare, PhoneCall, Award } from "lucide-react";

type TourHostProps = {
  hostName?: string;
  hostImage?: string;
  isVerified?: boolean;
  rating?: number;
  toursCompleted?: number;
  phone?: string;
};

export default function TourHost({
  hostName = "Sahara Touch Guide",
  hostImage = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
  isVerified = true,
  rating = 4.9,
  toursCompleted = 140,
  phone = "+212 600 000 000",
}: TourHostProps) {
  return (
    <div className="rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-sm sm:p-8">
      <h3 className="text-xl font-bold text-[#0F3040] mb-6">Organisé par</h3>

      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        {/* Host Avatar & Info */}
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-full border-2 border-[#C9956B]">
            <Image
              src={hostImage}
              alt={hostName}
              fill
              unoptimized
              className="object-cover"
            />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-lg font-bold text-[#0F3040]">{hostName}</h4>
              {isVerified && (
                <ShieldCheck size={18} className="text-[#C9956B]" title="Guide Vérifié" />
              )}
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-3 text-xs font-semibold text-gray-500">
              <span className="flex items-center gap-1 text-[#0F3040]">
                <Star size={14} className="fill-[#C9956B] text-[#C9956B]" />
                {rating}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-gray-600">
                <Award size={14} className="text-[#C9956B]" />
                {toursCompleted}+ Circuits réussis
              </span>
            </div>
          </div>
        </div>

        {/* Contact Actions */}
        <div className="flex items-center gap-3">
          <a
            href={`https://wa.me/${phone.replace(/[^0-9]/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-2xl border border-[#ECE7DE] bg-[#F2EDE4]/50 px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0F3040] transition hover:bg-[#F2EDE4] active:scale-95"
          >
            <MessageSquare size={16} className="text-[#C9956B]" />
            <span>Contacter</span>
          </a>
          <a
            href={`tel:${phone}`}
            className="flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-2xl bg-[#0F3040] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md transition hover:bg-[#0F3040]/90 active:scale-95"
          >
            <PhoneCall size={16} className="text-[#C9956B]" />
            <span>Appeler</span>
          </a>
        </div>
      </div>
    </div>
  );
}