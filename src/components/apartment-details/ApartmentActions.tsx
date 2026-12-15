"use client";

import { Share2 } from "lucide-react";
import FavoriteButton from "@/components/ui/FavoriteButton";

type Props = {
  listingId: string;
};

export default function ApartmentActions({
  listingId,
}: Props) {
  const handleShare = async () => {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Sahara Touch",
          url,
        });
      } catch {}
      return;
    }

    await navigator.clipboard.writeText(url);
    alert("Link copied successfully.");
  };

  return (
    <div className="flex items-center gap-3">

      <FavoriteButton
        listingId={listingId}
      />

      <button
        onClick={handleShare}
        className="
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-full
          border
          border-[#ECE7DE]
          bg-white
          shadow-sm
          transition-all
          duration-300
          hover:border-[#C9956B]
          hover:bg-[#C9956B]
          hover:text-white
        "
      >
        <Share2 size={20} />
      </button>

    </div>
  );
}
