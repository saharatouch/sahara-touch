"use client";

import { useState } from "react";
import {
  ShieldCheck,
  PhoneCall,
  MessageCircle,
  Star,
  Award,
  Copy,
  Check,
  UserCheck,
} from "lucide-react";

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
  const [imgError, setImgError] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const safeHostName = hostName?.trim() || "Hôte";
  const safeAgencyName = agencyName?.trim() || "Sahara Touch Fleet";
  const safeAvatarUrl = avatarUrl?.trim() || "/avatar-agency.png";
  const safePhone = phone?.trim() || "";
  const safeWhatsapp = whatsapp?.trim() || safePhone;
  const cleanWhatsappDigits = safeWhatsapp.replace(/[^0-9]/g, "");

  const handleCopyPhone = async () => {
    if (!safePhone || typeof navigator === "undefined" || !navigator.clipboard) {
      return;
    }
    try {
      await navigator.clipboard.writeText(safePhone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F3040]">
          Partenaire & Hôte
        </h3>
        <button
          type="button"
          onClick={() => setShowDetails((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#ECE7DE] bg-[#FAF8F5] px-3.5 py-1.5 text-xs font-semibold text-[#0F3040] transition hover:border-[#C9956B] hover:text-[#C9956B]"
        >
          <UserCheck size={14} className="text-[#C9956B]" />
          <span>{showDetails ? "Masquer les infos" : "Infos partenaire"}</span>
        </button>
      </div>

      <div className="rounded-3xl border border-[#ECE7DE] bg-white p-5 sm:p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="relative flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#C9956B] bg-[#F5EFE8]">
              {!imgError && safeAvatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={safeAvatarUrl}
                  alt={safeHostName}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="font-serif text-xl font-bold text-[#0F3040]">
                  {safeHostName.charAt(0).toUpperCase()}
                </span>
              )}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="font-serif text-lg sm:text-xl font-bold text-[#0F3040]">
                  {safeHostName}
                </h4>
                {verified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                    <ShieldCheck size={14} /> Vérifié
                  </span>
                )}
              </div>

              <p className="mt-0.5 text-xs sm:text-sm font-medium text-gray-500">
                {safeAgencyName}
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs sm:text-sm text-gray-600">
                <span className="flex items-center gap-1 font-bold text-[#0F3040]">
                  <Star
                    size={15}
                    className="fill-[#C9956B] text-[#C9956B]"
                  />
                  {Number(rating).toFixed(1)}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5 text-gray-600">
                  <Award size={15} className="text-[#C9956B]" />
                  {rentalsCount}+ locations réussies
                </span>
              </div>
            </div>
          </div>

          {/* Quick Contact Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            {cleanWhatsappDigits && (
              <a
                href={`https://wa.me/${cleanWhatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-2xl border border-emerald-500 bg-emerald-50 px-4 py-2.5 text-xs sm:text-sm font-bold text-emerald-700 transition hover:bg-emerald-100 active:scale-95"
              >
                <MessageCircle size={17} />
                <span>WhatsApp</span>
              </a>
            )}

            {safePhone && (
              <a
                href={`tel:${safePhone}`}
                className="flex items-center gap-2 rounded-2xl bg-[#0F3040] px-4 py-2.5 text-xs sm:text-sm font-bold text-white transition hover:bg-[#0A222E] active:scale-95"
              >
                <PhoneCall size={17} />
                <span>Appeler</span>
              </a>
            )}

            {safePhone && (
              <button
                type="button"
                onClick={handleCopyPhone}
                title="Copier le numéro"
                className="flex items-center gap-1.5 rounded-2xl border border-[#ECE7DE] bg-[#FAF8F5] px-3.5 py-2.5 text-xs font-semibold text-[#0F3040] transition hover:border-[#C9956B] hover:text-[#C9956B] active:scale-95"
              >
                {copiedPhone ? (
                  <>
                    <Check size={15} className="text-emerald-600" />
                    <span className="text-emerald-700">Copié</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} className="text-[#C9956B]" />
                    <span className="hidden sm:inline">Numéro</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Expandable Partner Note */}
        {showDetails && (
          <div className="mt-5 rounded-2xl border border-[#ECE7DE] bg-[#FAF8F5] p-4 text-xs sm:text-sm text-gray-600">
            <p className="font-semibold text-[#0F3040]">
              Engagement Qualité Sahara Touch
            </p>
            <p className="mt-1 leading-relaxed text-gray-500">
              Partenaire vérifié opérant sous les standards de qualité Sahara Touch : véhicule inspecté avant chaque remise, assistance réactive et accompagnement clair lors de la prise en charge.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}