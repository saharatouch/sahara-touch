"use client";

import { Heart } from "lucide-react";
import { useState } from "react";

type FavoriteButtonProps = {
  defaultPressed?: boolean;
  disabled?: boolean;
  onPressedChange?: (pressed: boolean) => void;
};

export default function FavoriteButton({
  defaultPressed = false,
  disabled = false,
  onPressedChange,
}: FavoriteButtonProps) {
  const [favorite, setFavorite] = useState(defaultPressed);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        const nextFavorite = !favorite;
        setFavorite(nextFavorite);
        onPressedChange?.(nextFavorite);
      }}
      disabled={disabled}
      aria-pressed={favorite}
      aria-label={favorite ? "Remove from favorites" : "Save to favorites"}
      className="
        flex
        h-11
        w-11
        items-center
        justify-center
        rounded-full
        border
        border-white/20
        bg-white/80
        backdrop-blur-xl
        shadow-lg
        transition-all
        duration-300
        hover:scale-110
        hover:bg-white
        active:scale-95
        disabled:cursor-not-allowed
        disabled:opacity-60
      "
    >
      <Heart
        size={20}
        strokeWidth={2}
        className={`
          transition-all
          duration-300
          ${
            favorite
              ? "fill-[#C9956B] text-[#C9956B] scale-110"
              : "text-[#555555] hover:text-[#C9956B]"
          }
        `}
      />
    </button>
  );
}
