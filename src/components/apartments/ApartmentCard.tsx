import Link from "next/link";
import Image from "next/image";
import type { Apartment } from "@/types/apartment";

type ApartmentCardProps = {
  apartment: Apartment;
};

export default function ApartmentCard({ apartment }: ApartmentCardProps) {
  const targetId = apartment.id || apartment.slug;

  // 🟢 استخراج رابط الصورة بأمان من جميع الأشكال المحتملة للـ Type/Mapper
  const extractImageUrl = (): string => {
    // 1. فحص صورة الغلاف المحددة أو أي صورة في مصفوفة الصور
    const rawImages = (apartment as any).images || (apartment as any).listing_images || [];
    
    if (Array.isArray(rawImages) && rawImages.length > 0) {
      const cover = rawImages.find((img: any) => img?.is_cover || img?.isCover);
      const targetImg = cover || rawImages[0];

      if (typeof targetImg === "string") return targetImg;
      if (targetImg?.image_url) return targetImg.image_url;
      if (targetImg?.url) return targetImg.url;
      if (targetImg?.src) return targetImg.src;
    }

    // 2. فحص الخصائص المباشرة فـ Object الشقة
    if (typeof apartment.image_url === "string" && apartment.image_url) {
      return apartment.image_url;
    }
    if (typeof (apartment as any).cover_image === "string" && (apartment as any).cover_image) {
      return (apartment as any).cover_image;
    }

    // 3. صورة افتراضية في حالة عدم وجود صورة
    return "/images/placeholder.jpg";
  };

  const coverImage = extractImageUrl();

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* رابط الانتقال لصفحة التفاصيل */}
      <Link
        href={`/apartments/${targetId}`}
        className="absolute inset-0 z-20"
        aria-label={`View details for ${apartment.title}`}
      />

      {/* حاوية الصورة */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
        <Image
          src={coverImage}
          alt={apartment.title || "Apartment image"}
          fill
          unoptimized={coverImage.startsWith("http")}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {apartment.is_featured && (
          <span className="absolute top-3 right-3 z-10 rounded-full bg-[#0F3040] px-3 py-1 text-xs font-semibold text-white shadow-md">
            Featured
          </span>
        )}
      </div>

      {/* تفاصيل الشقة */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C9956B]">
              {apartment.city || "Sahara Touch"}
            </span>
            {apartment.rating > 0 && (
              <div className="flex items-center gap-1 text-xs font-bold text-[#0F3040]">
                <span>⭐</span>
                <span>{apartment.rating.toFixed(1)}</span>
              </div>
            )}
          </div>

          <h3 className="mt-2.5 font-serif text-lg font-bold text-[#0F3040] transition-colors group-hover:text-[#C9956B] line-clamp-1">
            {apartment.title}
          </h3>

          {apartment.address && (
            <p className="mt-1 text-xs text-gray-500 line-clamp-1">
              {apartment.address}
            </p>
          )}
        </div>

        {/* السعر ورابط التفاصيل */}
        <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
          <div>
            <span className="text-xl font-bold text-[#0F3040]">
              {apartment.price} {apartment.currency || "MAD"}
            </span>
            <span className="text-xs text-gray-500"> / night</span>
          </div>

          <span className="text-xs font-bold text-[#C9956B] transition-transform group-hover:translate-x-1">
            View Details &rarr;
          </span>
        </div>
      </div>
    </div>
  );
}