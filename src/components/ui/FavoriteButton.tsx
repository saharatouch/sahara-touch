"use client";

import { Heart } from "lucide-react";
import { useFavorite } from "@/hooks/useFavorite";

type Props = {
  listingId: string;
};

export default function FavoriteButton({
  listingId,
}: Props) {
  const {
    favorite,
    loading,
    toggleFavorite,
  } = useFavorite(listingId);

  return (
    <button
      disabled={loading}
      onClick={toggleFavorite}
      className="
        flex
        h-11
        w-11
        items-center
        justify-center
        rounded-full
        bg-white/20
        backdrop-blur
        transition
        hover:bg-[#C9956B]
      "
    >
      <Heart
        size={20}
        className={
          favorite
            ? "fill-red-500 text-red-500"
            : "text-white"
        }
      />
    </button>
  );
}