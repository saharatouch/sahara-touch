import Link from "next/link";
import Image from "next/image";
import type { Apartment } from "@/types/apartment";

type ApartmentCardProps = {
  apartment: Apartment;
};

export default function ApartmentCard({ apartment }: ApartmentCardProps) {
  const targetId = apartment.id || apartment.slug;

  const extractImageUrl = (): string => {
    const rawImages =
      (apartment as any).images || (apartment as any).listing_images || [];

    if (Array.isArray(rawImages) && rawImages.length > 0) {
      const cover = rawImages.find(
        (img: any) => img?.is_cover || img?.isCover
      );
      const targetImg = cover || rawImages[0];

      if (typeof targetImg === "string") return targetImg;
      if (targetImg?.image_url) return targetImg.image_url;
      if (targetImg?.url) return targetImg.url;
      if (targetImg?.src) return targetImg.src;
    }

    if (typeof apartment.image_url === "string" && apartment.image_url) {
      return apartment.image_url;
    }
    if (
      typeof (apartment as any).cover_image === "string" &&
      (apartment as any).cover_image
    ) {
      return (apartment as any).cover_image;
    }

    return "/images/placeholder.jpg";
  };

  const coverImage = extractImageUrl();

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-[#ECE7DE] bg-white shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9956B]/40 hover:shadow-md">
      <Link
        href={`/apartments/${targetId}`}
        className="absolute inset-0 z-20"
        aria-label={`View details for ${apartment.title}`}
      />

      {/* Image Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2EFEA]">
        <Image
          src={coverImage}
          alt={apartment.title || "Apartment image"}
          fill
          unoptimized={coverImage.startsWith("http")}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {apartment.is_featured && (
          <span className="absolute top-1.5 end-1.5 z-10 rounded-full bg-[#0F3040]/90 px-1.5 py-0.5 text-[8px] font-semibold tracking-wider text-white uppercase shadow-2xs backdrop-blur-xs sm:text-[9px]">
            Featured
          </span>
        )}
      </div>

      {/* Apartment Details */}
      <div className="flex flex-1 flex-col justify-between p-2 sm:p-3">
        <div>
          <div className="flex items-center justify-between gap-1.5">
            <span className="truncate text-[8px] font-bold uppercase tracking-[0.14em] text-[#C9956B] sm:text-[9px]">
              {apartment.city || "Sahara Touch"}
            </span>
            {apartment.rating > 0 && (
              <div className="flex shrink-0 items-center gap-0.5 text-[9px] font-bold text-[#0F3040] sm:text-[10px]">
                <span>⭐</span>
                <span>{apartment.rating.toFixed(1)}</span>
              </div>
            )}
          </div>

          <h3 className="mt-0.5 line-clamp-1 font-serif text-xs font-semibold leading-snug text-[#0F3040] transition-colors group-hover:text-[#C9956B] sm:text-sm">
            {apartment.title}
          </h3>

          {apartment.address && (
            <p className="mt-0.5 line-clamp-1 text-[10px] text-[#716A63]">
              {apartment.address}
            </p>
          )}
        </div>

        {/* Price & Action */}
        <div className="mt-2 flex items-center justify-between gap-1.5 border-t border-[#ECE7DE] pt-2">
          <div className="min-w-0 truncate">
            <span className="font-serif text-sm font-bold text-[#0F3040] sm:text-base">
              {apartment.price.toLocaleString()} {apartment.currency || "MAD"}
            </span>
            <span className="text-[9px] text-[#716A63] sm:text-[10px]"> / night</span>
          </div>

          <span className="shrink-0 text-[10px] font-bold text-[#C9956B] transition-transform group-hover:translate-x-0.5 sm:text-[11px]">
            View &rarr;
          </span>
        </div>
      </div>
    </div>
  );
}