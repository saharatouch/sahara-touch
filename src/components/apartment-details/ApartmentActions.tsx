"use client";

import { Share2 } from "lucide-react";

type Props = {
  title?: string;
};

export default function ApartmentActions({ title = "Sahara Touch" }: Props) {
  const handleShare = async () => {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title,
          url,
        });
      } catch {}
      return;
    }

    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
      alert("Link copied successfully.");
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label="Share listing"
      className="
        flex
        h-9
        w-9
        sm:h-10
        sm:w-10
        shrink-0
        items-center
        justify-center
        rounded-full
        border
        border-[#ECE7DE]
        bg-white
        text-[#0F3040]
        shadow-2xs
        transition-all
        duration-200
        hover:border-[#C9956B]
        hover:bg-[#C9956B]
        hover:text-white
        active:scale-95
      "
    >
      <Share2 size={16} />
    </button>
  );
}