"use client";

import { Heart } from "lucide-react";
import { useState } from "react";

export default function FavoriteButton() {
  const [favorite, setFavorite] = useState(false);

  return (
    <button
      onClick={() => setFavorite(!favorite)}
      className="rounded-full bg-white p-2 shadow-md transition hover:scale-110"
    >
      <Heart
        className={`h-5 w-5 transition ${
          favorite
            ? "fill-red-500 text-red-500"
            : "text-gray-500"
        }`}
      />
    </button>
  );
}