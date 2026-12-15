"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  X,
  MapPin,
  DollarSign,
  ExternalLink,
  Eye,
  ImageIcon,
  AlertCircle,
  RotateCcw,
} from "lucide-react";
import { approveListingAction, rejectListingAction } from "@/lib/actions/admin-listings";
import { getListingRoute } from "@/lib/routes";

export default function AdminListingCard({ item }: { item: any }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [imgError, setImgError] = useState(false);

  if (!item || typeof item !== "object") return null;

  const status = item.status || (item.is_published ? "approved" : "pending");
  const isApproved =
    status === "approved" || status === "published" || Boolean(item.is_published);
  const isRejected = status === "rejected";
  const isPending = !isApproved && !isRejected;

  const handleApprove = async () => {
    if (!item.id) return;
    setLoading(true);
    const res = await approveListingAction(String(item.id));
    if (res?.success) {
      router.refresh();
    }
    setLoading(false);
  };

  const handleReject = async () => {
    if (!item.id) return;
    setLoading(true);
    const res = await rejectListingAction(String(item.id));
    if (res?.success) {
      router.refresh();
    }
    setLoading(false);
  };

  // 🔍 دالة معالجة واستخراج روابط الصور من أعمق مستويات البيانات
  const extractImageUrl = (data: any): string | null => {
    if (!data) return null;

    // 1. إذا كان رابط نصي مباشر
    if (typeof data === "string") {
      const trimmed = data.trim();
      // التعامل مع نصوص JSON المخزنة كـ String
      if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
        try {
          return extractImageUrl(JSON.parse(trimmed));
        } catch {
          return null;
        }
      }
      if (
        trimmed.startsWith("http://") ||
        trimmed.startsWith("https://") ||
        trimmed.startsWith("/") ||
        trimmed.startsWith("data:image/")
      ) {
        return trimmed;
      }
    }

    // 2. إذا كانت مصفوفة من العناصر (Array)
    if (Array.isArray(data) && data.length > 0) {
      // البحث عن صورة الغلاف أو أول عنصر
      const cover = data.find((img: any) => img?.is_cover || img?.isCover || img?.is_primary);
      return extractImageUrl(cover || data[0]);
    }

    // 3. إذا كان أوبجكت (Object)
    if (typeof data === "object") {
      return (
        extractImageUrl(data.image_url) ||
        extractImageUrl(data.url) ||
        extractImageUrl(data.src) ||
        extractImageUrl(data.path) ||
        extractImageUrl(data.file_path) ||
        null
      );
    }

    return null;
  };

  // محاولة الفحص الشامل لجميع الحقول المحتملة في السجل
  const rawImage =
    extractImageUrl(item.image_url) ||
    extractImageUrl(item.cover_image) ||
    extractImageUrl(item.coverImage) ||
    extractImageUrl(item.listing_images) ||
    extractImageUrl(item.images) ||
    extractImageUrl(item.photos) ||
    extractImageUrl(item.media);

  // تحويل المسارات النسبية لروابط كاملة إذا كانت مرفوعة على Supabase Storage
  const formatFinalUrl = (url: string | null): string | null => {
    if (!url) return null;
    if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("data:")) {
      return url;
    }
    // إذا كان مسار تخزين داخلي من Supabase
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (supabaseUrl && url.startsWith("storage/v1/")) {
      return `${supabaseUrl}/${url}`;
    }
    return url;
  };

  const coverImage = formatFinalUrl(rawImage);

  const cityName =
    typeof item.city === "string"
      ? item.city
      : item.cities?.name || item.city?.name || null;

  const listingType = String(item.type || "apartment").toLowerCase();
  const routePrefix =
    typeof getListingRoute === "function"
      ? getListingRoute(listingType)
      : `/${listingType}s`;
  const previewUrl = item.id ? `${routePrefix}/${item.id}` : "#";

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4 rounded-2xl border border-[#ECE7DE] bg-white p-4 shadow-xs transition hover:border-[#C9956B]">
      {/* SECTION: IMAGE & DETAILED INFO */}
      <div className="flex items-center gap-4 w-full md:w-auto">
        {/* 🖼️ CARD IMAGE CONTAINER */}
        <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-[#F8F6F3] border border-[#ECE7DE]">
          {coverImage && !imgError ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={coverImage}
              alt={item.title || "Listing preview"}
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center text-gray-400 bg-gray-50 p-2 text-center">
              <ImageIcon size={20} className="text-[#C9956B]/60 mb-0.5" />
              <span className="text-[9px] font-medium text-gray-400">No Image</span>
            </div>
          )}
        </div>

        {/* DETAILS */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                isApproved
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : isRejected
                  ? "bg-rose-50 text-rose-700 border border-rose-200"
                  : "bg-amber-50 text-amber-700 border border-amber-200"
              }`}
            >
              {isApproved ? "Active / Approved" : isRejected ? "Rejected" : "Pending Review"}
            </span>

            <span className="text-[10px] uppercase font-bold text-[#C9956B] bg-[#C9956B]/10 px-2 py-0.5 rounded-md">
              {listingType}
            </span>

            <span className="text-xs text-gray-400">
              ID: {item.id ? String(item.id).slice(0, 8) : "—"}
            </span>
          </div>

          <h3 className="font-semibold text-sm text-[#1D1A17] line-clamp-1">
            {item.title || "Untitled Listing"}
          </h3>

          <div className="flex items-center gap-3 text-xs text-gray-500">
            {cityName && (
              <span className="flex items-center gap-1">
                <MapPin size={12} className="text-[#C9956B]" />
                {cityName}
              </span>
            )}
            <span className="flex items-center gap-1 font-semibold text-[#1D1A17]">
              <DollarSign size={12} className="text-[#C9956B]" />
              {item.price ?? 0} {item.currency || "MAD"}
            </span>
          </div>

          {isRejected && (item.rejection_reason || item.rejectionReason) && (
            <p className="text-[11px] text-rose-600 flex items-center gap-1 mt-0.5">
              <AlertCircle size={12} />
              <span>Reason: {item.rejection_reason || item.rejectionReason}</span>
            </p>
          )}
        </div>
      </div>

      {/* SECTION: ACTIONS */}
      <div className="flex items-center gap-2 w-full md:w-auto justify-end border-t md:border-t-0 pt-3 md:pt-0 border-gray-100">
        <Link
          href={previewUrl}
          target="_blank"
          className="flex items-center gap-1 rounded-xl bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-200"
        >
          <Eye size={14} />
          <span>Preview</span>
          <ExternalLink size={12} className="opacity-60" />
        </Link>

        {isPending && (
          <>
            <button
              onClick={handleApprove}
              disabled={loading}
              className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700 active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              <Check size={14} />
              <span>Approve</span>
            </button>
            <button
              onClick={handleReject}
              disabled={loading}
              className="flex items-center gap-1.5 rounded-xl bg-rose-50 border border-rose-200 px-4 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-100 active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              <X size={14} />
              <span>Reject</span>
            </button>
          </>
        )}

        {isApproved && (
          <button
            onClick={handleReject}
            disabled={loading}
            className="flex items-center gap-1.5 rounded-xl bg-rose-50 border border-rose-200 px-4 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-100 active:scale-95 disabled:opacity-50 cursor-pointer"
          >
            <X size={14} />
            <span>Reject</span>
          </button>
        )}

        {isRejected && (
          <button
            onClick={handleApprove}
            disabled={loading}
            className="flex items-center gap-1.5 rounded-xl bg-[#0F3040] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0F3040]/90 active:scale-95 disabled:opacity-50 cursor-pointer"
          >
            <RotateCcw size={14} />
            <span>Re-Approve</span>
          </button>
        )}
      </div>
    </div>
  );
}