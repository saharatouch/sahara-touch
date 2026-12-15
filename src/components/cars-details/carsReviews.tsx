"use client";

import { useEffect, useState, useCallback } from "react";
import { Star, ThumbsUp, User as UserIcon, Send, Loader2 } from "lucide-react";
import { createClient } from "@/lib/auth/client";

type RealReviewItem = {
  id: string;
  rating: number;
  title: string | null;
  comment: string | null;
  created_at: string | null;
  is_verified: boolean | null;
  author_name: string;
  author_avatar: string | null;
  author_city: string | null;
};

type CarsReviewsProps = {
  listingId: string;
  rating: number;
  reviewCount: number;
};

export default function CarsReviews({
  listingId,
  rating,
  reviewCount,
}: CarsReviewsProps) {
  const [reviews, setReviews] = useState<RealReviewItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});

  // Form state for adding a real review
  const [newRating, setNewRating] = useState<number>(5);
  const [title, setTitle] = useState<string>("");
  const [comment, setComment] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const fetchReviews = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    setCurrentUserId(user?.id ?? null);

    const { data: reviewRows, error } = await supabase
      .from("reviews")
      .select("id, user_id, rating, title, comment, created_at, is_verified")
      .eq("listing_id", listingId)
      .order("created_at", { ascending: false });

    if (error || !reviewRows) {
      setReviews([]);
      setLoading(false);
      return;
    }

    const userIds = Array.from(
      new Set(reviewRows.map((r) => r.user_id).filter(Boolean))
    );

    let profilesMap: Record<
      string,
      { full_name?: string | null; avatar_url?: string | null; city?: string | null }
    > = {};

    if (userIds.length > 0) {
      const { data: profilesData } = await supabase
        .from("profiles")
        .select("id, full_name, avatar_url, city")
        .in("id", userIds);

      if (profilesData) {
        for (const p of profilesData) {
          profilesMap[p.id] = p;
        }
      }
    }

    const formatted: RealReviewItem[] = reviewRows.map((r) => {
      const prof = profilesMap[r.user_id] || {};
      return {
        id: r.id,
        rating: Number(r.rating || 5),
        title: r.title,
        comment: r.comment,
        created_at: r.created_at,
        is_verified: r.is_verified,
        author_name: prof.full_name?.trim() || "Client vérifié",
        author_avatar: prof.avatar_url || null,
        author_city: prof.city || null,
      };
    });

    setReviews(formatted);
    setLoading(false);
  }, [listingId]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  async function handleAddReview(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);

    if (!currentUserId) {
      setFeedback({
        type: "error",
        text: "Veuillez vous connecter pour publier un avis.",
      });
      return;
    }

    if (!comment.trim()) {
      setFeedback({
        type: "error",
        text: "Veuillez écrire votre commentaire avant d'envoyer.",
      });
      return;
    }

    setSubmitting(true);
    const supabase = createClient();

    const { error } = await supabase.from("reviews").insert({
      listing_id: listingId,
      user_id: currentUserId,
      rating: newRating,
      title: title.trim() || null,
      comment: comment.trim(),
    });

    if (error) {
      setFeedback({
        type: "error",
        text: error.message,
      });
      setSubmitting(false);
      return;
    }

    setTitle("");
    setComment("");
    setNewRating(5);
    setSubmitting(false);
    setFeedback({
      type: "success",
      text: "Votre avis a été enregistré avec succès.",
    });

    await fetchReviews();
  }

  const displayCount = reviews.length > 0 ? reviews.length : reviewCount;
  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((acc, item) => acc + (Number(item.rating) || 0), 0) /
          reviews.length
        ).toFixed(1)
      : Number(rating || 5).toFixed(1);

  return (
    <div className="space-y-8 py-8 border-b border-[#ECE7DE]">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F3040]">
          Avis des conducteurs
        </h3>
        <div className="flex items-center gap-1.5 rounded-full bg-[#F5EFE8] px-3.5 py-1 text-xs sm:text-sm font-bold text-[#0F3040]">
          <Star size={15} className="fill-[#C9956B] text-[#C9956B]" />
          <span>{averageRating}</span>
          <span className="text-gray-400">({displayCount})</span>
        </div>
      </div>

      {/* Reviews Grid */}
      {loading ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {[1, 2].map((n) => (
            <div
              key={n}
              className="h-36 animate-pulse rounded-3xl border border-[#ECE7DE] bg-white p-6"
            />
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <div className="rounded-3xl border border-[#ECE7DE] bg-white p-8 text-center text-sm text-gray-500">
          Aucun avis publié pour ce véhicule pour le moment.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {reviews.map((rev) => {
            const formattedDate = rev.created_at
              ? new Date(rev.created_at).toLocaleDateString("fr-FR", {
                  month: "long",
                  year: "numeric",
                })
              : "";
            const isLiked = Boolean(likedIds[rev.id]);

            return (
              <div
                key={rev.id}
                className="flex flex-col justify-between rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {rev.author_avatar ? (
                        <img
                          src={rev.author_avatar}
                          alt={rev.author_name}
                          className="h-10 w-10 rounded-full object-cover border border-[#ECE7DE]"
                        />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5EFE8] text-[#C9956B]">
                          <UserIcon size={18} />
                        </div>
                      )}
                      <div>
                        <h5 className="font-bold text-[#0F3040] text-sm">
                          {rev.author_name}
                        </h5>
                        <p className="text-[11px] text-gray-400">
                          {formattedDate}
                          {rev.author_city ? ` • ${rev.author_city}` : ""}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((starIdx) => (
                        <Star
                          key={starIdx}
                          size={14}
                          className={
                            starIdx <= rev.rating
                              ? "fill-[#C9956B] text-[#C9956B]"
                              : "text-gray-200"
                          }
                        />
                      ))}
                    </div>
                  </div>

                  {rev.title && (
                    <p className="mt-3 text-xs sm:text-sm font-bold text-[#0F3040]">
                      {rev.title}
                    </p>
                  )}

                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-gray-600">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setLikedIds((prev) => ({ ...prev, [rev.id]: !prev[rev.id] }))
                  }
                  className={`mt-4 flex w-fit items-center gap-1.5 text-xs font-semibold transition ${
                    isLiked
                      ? "text-[#C9956B]"
                      : "text-gray-400 hover:text-[#0F3040]"
                  }`}
                >
                  <ThumbsUp size={13} />
                  <span>Utile</span>
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Add a Real Review Form */}
      <form
        onSubmit={handleAddReview}
        className="rounded-3xl border border-[#ECE7DE] bg-white p-6 shadow-sm space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="font-serif text-lg sm:text-xl font-bold text-[#0F3040]">
            Laisser un avis
          </h4>

          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((starValue) => (
              <button
                key={starValue}
                type="button"
                onClick={() => setNewRating(starValue)}
                aria-label={`${starValue} étoiles`}
                className="p-1 transition hover:scale-110"
              >
                <Star
                  size={18}
                  className={
                    starValue <= newRating
                      ? "fill-[#C9956B] text-[#C9956B]"
                      : "text-gray-300"
                  }
                />
              </button>
            ))}
          </div>
        </div>

        <input
          type="text"
          placeholder="Titre de votre avis (optionnel)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full rounded-xl border border-[#ECE7DE] bg-[#FAF8F5] px-3.5 py-2.5 text-xs sm:text-sm text-[#0F3040] outline-none focus:border-[#C9956B]"
        />

        <textarea
          rows={3}
          required
          placeholder="Partagez votre expérience avec ce véhicule..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full rounded-xl border border-[#ECE7DE] bg-[#FAF8F5] px-3.5 py-2.5 text-xs sm:text-sm text-[#0F3040] outline-none focus:border-[#C9956B]"
        />

        {feedback && (
          <p
            className={`text-xs font-semibold ${
              feedback.type === "success" ? "text-emerald-700" : "text-red-600"
            }`}
          >
            {feedback.text}
          </p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-xl bg-[#C9956B] hover:bg-[#B8865E] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition disabled:opacity-60"
          >
            {submitting ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <Send size={15} />
            )}
            <span>{submitting ? "Envoi..." : "Publier l'avis"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}