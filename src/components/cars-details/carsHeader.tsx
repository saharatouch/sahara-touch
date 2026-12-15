"use client";

import { useState } from "react";
import { Share2, Heart, Star, MapPin, ShieldCheck, Check } from "lucide-react";

type CarsHeaderProps = {
  title: string;
  category: string;
  location: string;
  rating: number;
  reviewCount: number;
  initialSaved?: boolean;
  onToggleSave?: (saved: boolean) => void;
};

export default function CarsHeader({
  title,
  category,
  location,
  rating,
  reviewCount,
  initialSaved = false,
  onToggleSave,
}: CarsHeaderProps) {
  const [isSaved, setIsSaved] = useState<boolean>(initialSaved);
  const [copied, setCopied] = useState<boolean>(false);

  const handleShare = async () => {
    const shareUrl =
      typeof window !== "undefined" ? window.location.href : "";

    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({
          title,
          text: `${title} — ${location}`,
          url: shareUrl,
        });
        return;
      }
    } catch {
      // Fallback to clipboard copy if user cancels native share
    }

    if (shareUrl && typeof navigator !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        setCopied(false);
      }
    }
  };

  const handleSave = () => {
    const nextState = !isSaved;
    setIsSaved(nextState);
    onToggleSave?.(nextState);
  };

  return (
    <div className="space-y-4 pb-6 border-b border-[#ECE7DE]">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-[#F5EFE8] px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#C9956B]">
            {category}
          </span>
          <h1 className="mt-2.5 font-serif text-3xl font-bold tracking-tight text-[#0F3040] sm:text-5xl">
            {title}
          </h1>
        </div>

        {/* Actions (Share / Save) */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleShare}
            className="flex items-center gap-2 rounded-full border border-[#ECE7DE] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F3040] transition hover:border-[#C9956B] hover:text-[#C9956B] active:scale-95"
          >
            {copied ? (
              <>
                <Check size={16} className="text-emerald-600" />
                <span className="text-emerald-700">Lien copié</span>
              </>
            ) : (
              <>
                <Share2 size={16} className="text-[#C9956B]" />
                <span>Partager</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleSave}
            aria-pressed={isSaved}
            className={`flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition active:scale-95 ${
              isSaved
                ? "border-[#C9956B] bg-[#F5EFE8] text-[#0F3040]"
                : "border-[#ECE7DE] bg-white text-[#0F3040] hover:border-[#C9956B] hover:text-[#C9956B]"
            }`}
          >
            <Heart
              size={16}
              className={
                isSaved
                  ? "fill-[#C9956B] text-[#C9956B]"
                  : "text-[#C9956B]"
              }
            />
            <span>{isSaved ? "Enregistré" : "Enregistrer"}</span>
          </button>
        </div>
      </div>

      {/* Details Bar */}
      <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-medium text-gray-600">
        <div className="flex items-center gap-1.5 text-[#0F3040]">
          <Star size={17} className="fill-[#C9956B] text-[#C9956B]" />
          <span className="font-bold">{Number(rating || 0).toFixed(1)}</span>
          <span className="text-gray-400">({reviewCount} avis)</span>
        </div>
        <span>•</span>
        <div className="flex items-center gap-1.5">
          <MapPin size={16} className="text-[#C9956B]" />
          <span>{location}</span>
        </div>
        <span>•</span>
        <div className="flex items-center gap-1.5 text-emerald-700">
          <ShieldCheck size={16} />
          <span>Assurance Tous Risques Disponible</span>
        </div>
      </div>
    </div>
  );
}