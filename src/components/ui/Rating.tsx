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
    <div className="flex items-center gap-2">
      <Star
        className="h-4 w-4 fill-yellow-400 text-yellow-400"
      />

      <span className="font-medium">
        {rating.toFixed(1)}
      </span>

      <span className="text-sm text-muted-foreground">
        ({reviews} reviews)
      </span>
    </div>
  );
}