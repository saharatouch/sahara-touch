"use client";

import { Star, ThumbsUp, MessageCircle } from "lucide-react";

type ReviewItem = {
  id: string;
  author: string;
  date: string;
  rating: number;
  comment: string;
  avatar?: string;
};

type TourReviewsProps = {
  rating?: number;
  reviewsCount?: number;
  reviews?: ReviewItem[];
};

export default function TourReviews({
  rating = 4.9,
  reviewsCount = 12,
  reviews = [
    {
      id: "1",
      author: "Yassine B.",
      date: "Août 2026",
      rating: 5,
      comment: "Expérience magnifique ! Le guide était très passionné et nous a fait découvrir des paysages désertiques uniques.",
    },
    {
      id: "2",
      author: "Sarah L.",
      date: "Juillet 2026",
      rating: 5,
      comment: "Organisation parfaite, le repas traditionnel au camp était délicieux. À faire absolument !",
    },
  ],
}: TourReviewsProps) {
  return (
    <div className="rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-sm sm:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h3 className="text-xl font-bold text-[#0F3040]">Avis des voyageurs</h3>
          <div className="mt-2 flex items-center gap-2">
            <div className="flex items-center gap-1 font-extrabold text-[#0F3040] text-lg">
              <Star size={20} className="fill-[#C9956B] text-[#C9956B]" />
              <span>{rating}</span>
            </div>
            <span className="text-sm text-gray-500 font-medium">
              • ({reviewsCount} commentaires)
            </span>
          </div>
        </div>

        <button
          type="button"
          className="rounded-2xl border border-[#0F3040] bg-transparent px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0F3040] transition hover:bg-[#0F3040] hover:text-white active:scale-95"
        >
          Donner votre avis
        </button>
      </div>

      {/* Reviews List */}
      <div className="flex flex-col gap-6">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="rounded-2xl border border-[#ECE7DE]/70 bg-[#F2EDE4]/20 p-5 transition hover:bg-[#F2EDE4]/40"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0F3040] text-sm font-bold text-[#C9956B]">
                  {rev.author.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0F3040]">{rev.author}</h4>
                  <span className="text-xs text-gray-400">{rev.date}</span>
                </div>
              </div>

              <div className="flex items-center gap-1 font-bold text-xs text-[#0F3040]">
                <Star size={14} className="fill-[#C9956B] text-[#C9956B]" />
                <span>{rev.rating}.0</span>
              </div>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-gray-600">{rev.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}