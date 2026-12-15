import Image from "next/image";
import { Star, MessageSquareQuote } from "lucide-react";

type Review = {
  id: number | string;
  name: string;
  country: string;
  rating: number;
  avatar: string;
  comment: string;
  date?: string;
};

type ApartmentReviewsProps = {
  reviews?: Review[];
  overallRating?: number;
  totalReviews?: number;
};

const DEFAULT_REVIEWS: Review[] = [
  {
    id: 1,
    name: "Sarah",
    country: "France",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300",
    comment:
      "Amazing apartment, everything was perfect. The host was very helpful and the location is excellent.",
    date: "July 2026",
  },
  {
    id: 2,
    name: "Mohammed",
    country: "Morocco",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43?w=300",
    comment:
      "Very clean apartment with modern furniture. High standards of Sahrawi hospitality. Highly recommended!",
    date: "June 2026",
  },
  {
    id: 3,
    name: "Emily",
    country: "United Kingdom",
    rating: 4.9,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300",
    comment:
      "One of the best stays I've ever booked. Quiet, comfortable, and beautiful minimalist interior design.",
    date: "May 2026",
  },
];

export default function ApartmentReviews({
  reviews = DEFAULT_REVIEWS,
  overallRating = 4.96,
  totalReviews = 327,
}: ApartmentReviewsProps) {
  return (
    <section className="mt-16 sm:mt-20">
      {/* HEADER SECTION */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F3040]">
            Guest Reviews
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-gray-500">
            Real feedback from verified Sahara Touch travelers
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto rounded-2xl border border-[#ECE7DE] bg-white px-5 py-3 shadow-sm">
          <Star className="fill-[#C9956B] text-[#C9956B]" size={22} />
          <div>
            <span className="font-serif text-xl font-bold text-[#0F3040]">
              {overallRating}
            </span>
            <span className="ml-1 text-xs text-gray-400">
              ({totalReviews} reviews)
            </span>
          </div>
        </div>
      </div>

      {/* REVIEWS GRID */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="flex flex-col justify-between rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
          >
            <div>
              {/* AUTHOR INFO */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-full border border-[#ECE7DE]">
                    <Image
                      src={review.avatar}
                      alt={review.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-bold text-[#0F3040]">
                      {review.name}
                    </h3>
                    <p className="text-xs text-gray-400">{review.country}</p>
                  </div>
                </div>
                <MessageSquareQuote size={20} className="text-[#C9956B]/40" />
              </div>

              {/* RATING STARS */}
              <div className="mt-4 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={15}
                    className={`${
                      i < Math.floor(review.rating)
                        ? "fill-[#C9956B] text-[#C9956B]"
                        : "text-gray-300"
                    }`}
                  />
                ))}
                {review.date && (
                  <span className="ml-2 text-[11px] text-gray-400">
                    {review.date}
                  </span>
                )}
              </div>

              {/* COMMENT */}
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-gray-600">
                "{review.comment}"
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ACTION */}
      <div className="mt-10 text-center">
        <button className="rounded-2xl border-2 border-[#C9956B] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-[#C9956B] transition hover:bg-[#C9956B] hover:text-white active:scale-95">
          Show all {totalReviews} reviews
        </button>
      </div>
    </section>
  );
}