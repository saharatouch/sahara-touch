"use client";

import { Star } from "lucide-react";

export default function EventReviews({ rating = 4.9, reviewsCount = 64 }: { rating?: number; reviewsCount?: number }) {
  const reviews = [
    { author: "Fatima Z.", date: "Édition Précédente", rating: 5, comment: "Une ambiance culturelle incroyable. La musique Hassanie sous la grande tente était magique !" },
    { author: "Omar K.", date: "Édition Précédente", rating: 5, comment: "Superbe organisation et accueil très chaleureux. À ne pas manquer si vous êtes à Laâyoune." },
  ];

  return (
    <div className="rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-center justify-between gap-4 mb-8">
        <div>
          <h3 className="text-xl font-bold text-[#0F3040]">Avis des participants</h3>
          <div className="mt-2 flex items-center gap-2">
            <Star size={18} className="fill-[#C9956B] text-[#C9956B]" />
            <span className="font-extrabold text-[#0F3040]">{rating}</span>
            <span className="text-xs text-gray-500">({reviewsCount} avis)</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {reviews.map((rev, idx) => (
          <div key={idx} className="rounded-2xl border border-[#ECE7DE]/70 bg-[#F2EDE4]/20 p-5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-[#0F3040]">{rev.author}</span>
              <span className="text-xs text-gray-400">{rev.date}</span>
            </div>
            <p className="mt-2 text-sm text-gray-600">{rev.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}