import { Star } from "lucide-react";

type RatingProps = {
  rating: number;
  reviews: number;
};

export default function Rating({
  rating,
  reviews,
}: RatingProps) {
  return (
    <div
      className="
        inline-flex
        items-center
        gap-2
        rounded-full
        border
        border-[#ECE7DE]
        bg-[#FCFAF7]
        px-3
        py-1.5
      "
    >
      <Star
        size={15}
        className="
          fill-[#C9956B]
          text-[#C9956B]
        "
      />

      <span className="text-sm font-semibold text-gray-900">
        {rating.toFixed(1)}
      </span>

      <span className="text-sm text-gray-400">
        ({reviews})
      </span>

    </div>
  );
}