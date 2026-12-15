"use client";

import { useState } from "react";
import Image from "next/image";
import { LayoutGrid, Image as ImageIcon, X, ChevronLeft, ChevronRight } from "lucide-react";

type GalleryProps = {
  images: string[];
  title: string;
};

export default function ApartmentGallery({ images = [], title }: GalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [isOpenModal, setIsOpenModal] = useState<boolean>(false);
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({});

  // تصفية وتجهيز الرابط لضمان الصلاحية
  const validImages = images.filter(
    (img) => typeof img === "string" && img.trim().length > 0
  );

  const handleError = (index: number) => {
    setImageErrors((prev) => ({ ...prev, [index]: true }));
  };

  if (!validImages || validImages.length === 0) {
    return (
      <div className="flex h-80 w-full flex-col items-center justify-center rounded-3xl border border-dashed border-[#ECE7DE] bg-white shadow-sm">
        <ImageIcon size={38} className="text-[#C9956B]/40" />
        <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
          No Photos Available
        </p>
      </div>
    );
  }

  const currentMainImage = validImages[selectedIndex] || validImages[0];

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev + 1) % validImages.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev - 1 + validImages.length) % validImages.length);
  };

  return (
    <>
      <div className="flex flex-col gap-4">
        {/* MAIN BIG FEATURED IMAGE */}
        <div
          onClick={() => setIsOpenModal(true)}
          className="group relative h-[380px] sm:h-[480px] lg:h-[540px] w-full cursor-pointer overflow-hidden rounded-[32px] border border-[#ECE7DE] bg-[#F2EDE4] shadow-sm transition"
        >
          {!imageErrors[selectedIndex] ? (
            /* unoptimized لضمان تحميل صور Supabase/S3 الخارجية دون الحاجة لإعدادات domain معقدة */
            <Image
              src={currentMainImage}
              alt={`${title} - Main View`}
              fill
              priority
              unoptimized
              sizes="(max-width: 1200px) 100vw, 1200px"
              onError={() => handleError(selectedIndex)}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            /* Fallback باستخدام img العادي في حال فشل Next/Image */
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={currentMainImage}
              alt={`${title} - Main View Fallback`}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              onError={(e) => {
                // إذا فشل العنصر العادي أيضاً، نكتفي بعرض Placeholder
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          )}

          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          {/* Counter Badge */}
          <button
            type="button"
            className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-2xl bg-white/90 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0F3040] shadow-md backdrop-blur-md transition group-hover:bg-white active:scale-95"
          >
            <LayoutGrid size={15} className="text-[#C9956B]" />
            <span>
              {selectedIndex + 1} / {validImages.length}
            </span>
          </button>
        </div>

        {/* THUMBNAILS CAROUSEL / ROW */}
        {validImages.length > 1 && (
          <div className="flex items-center gap-3 overflow-x-auto pb-1 pt-1 no-scrollbar">
            {validImages.map((img, idx) => {
              const isActive = idx === selectedIndex;

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`relative h-20 w-28 sm:h-24 sm:w-36 flex-shrink-0 cursor-pointer overflow-hidden rounded-2xl border-2 transition-all duration-300 ${
                    isActive
                      ? "border-[#C9956B] shadow-md scale-105"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  {!imageErrors[idx] ? (
                    <Image
                      src={img}
                      alt={`${title} thumbnail ${idx + 1}`}
                      fill
                      unoptimized
                      sizes="150px"
                      onError={() => handleError(idx)}
                      className="object-cover"
                    />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={img}
                      alt={`${title} thumbnail ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* MODERN LIGHTBOX MODAL */}
      {isOpenModal && (
        <div
          onClick={() => setIsOpenModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F3040]/90 p-4 backdrop-blur-xl animate-in fade-in duration-300"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setIsOpenModal(false)}
            className="absolute top-6 right-6 z-50 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 active:scale-95"
          >
            <X size={22} />
          </button>

          {/* Previous Button */}
          {validImages.length > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-4 z-50 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 active:scale-95 sm:left-8"
            >
              <ChevronLeft size={26} />
            </button>
          )}

          {/* Modal Image Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-[80vh] w-[90vw] max-w-5xl items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-black/40 shadow-2xl"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentMainImage}
              alt={title}
              className="max-h-[78vh] w-auto max-w-[88vw] rounded-2xl object-contain"
            />
          </div>

          {/* Next Button */}
          {validImages.length > 1 && (
            <button
              type="button"
              onClick={handleNext}
              className="absolute right-4 z-50 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 active:scale-95 sm:right-8"
            >
              <ChevronRight size={26} />
            </button>
          )}

          {/* Counter Badge */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md">
            {selectedIndex + 1} / {validImages.length}
          </div>
        </div>
      )}
    </>
  );
}