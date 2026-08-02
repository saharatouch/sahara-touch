import { Star } from "lucide-react";

type RatingBadgeProps = {
  rating: number;
  reviews: number;
  className?: string;
};

export default function RatingBadge({
  rating,
  reviews,
  className = "",
}: RatingBadgeProps) {
  return (
    <div
      className={`
        inline-flex
        items-center
        gap-2
        rounded-full
        border
        border-white/20
        bg-white/90
        px-3
        py-2
        shadow-lg
        backdrop-blur-md
        ${className}
      `}
    >
      <Star
        className="h-4 w-4 fill-yellow-400 text-yellow-400"
      />

      <span className="text-sm font-semibold text-gray-900">
        {rating.toFixed(1)}
      </span>

      <span className="text-xs text-gray-500">
        ({reviews})
      </span>
    </div>
  );
}