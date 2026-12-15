"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { LayoutGrid, Image as ImageIcon, X, ChevronLeft, ChevronRight } from "lucide-react";

type CarsGalleryProps = {
  images?: unknown[];
  title?: string;
};

function normalizeImageSrc(item: unknown): string | null {
  if (typeof item === "string") {
    const trimmed = item.trim();
    return trimmed.length > 0 ? trimmed : null;
  }

  if (item && typeof item === "object") {
    const record = item as Record<string, unknown>;
    for (const key of ["url", "src", "image_url", "publicUrl"]) {
      const candidate = record[key];
      if (typeof candidate === "string" && candidate.trim().length > 0) {
        return candidate.trim();
      }
    }
  }

  return null;
}

export default function CarsGallery({ images = [], title = "Véhicule" }: CarsGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [isOpenModal, setIsOpenModal] = useState<boolean>(false);
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({});

  const validImages = (Array.isArray(images) ? images : [])
    .map(normalizeImageSrc)
    .filter((src): src is string => Boolean(src));

  const safeIndex =
    validImages.length > 0 ? Math.min(selectedIndex, validImages.length - 1) : 0;

  const handleError = (index: number) => {
    setImageErrors((prev) => ({ ...prev, [index]: true }));
  };

  const goNext = useCallback(() => {
    if (validImages.length <= 1) return;
    setSelectedIndex((prev) => (prev + 1) % validImages.length);
  }, [validImages.length]);

  const goPrev = useCallback(() => {
    if (validImages.length <= 1) return;
    setSelectedIndex((prev) => (prev - 1 + validImages.length) % validImages.length);
  }, [validImages.length]);

  useEffect(() => {
    if (!isOpenModal) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpenModal(false);
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpenModal, goNext, goPrev]);

  if (validImages.length === 0) {
    return (
      <div className="flex h-80 w-full flex-col items-center justify-center rounded-3xl border border-dashed border-[#ECE7DE] bg-white shadow-sm">
        <ImageIcon size={40} className="text-[#C9956B]/50" />
        <p className="mt-2.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-gray-400">
          Aucune photo disponible
        </p>
      </div>
    );
  }

  const currentMainImage = validImages[safeIndex];

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    goNext();
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    goPrev();
  };

  return (
    <>
      <div className="mt-6 flex flex-col gap-4">
        {/* MAIN BIG FEATURED CAR IMAGE */}
        <div
          onClick={() => setIsOpenModal(true)}
          className="group relative h-[380px] sm:h-[480px] lg:h-[540px] w-full cursor-pointer overflow-hidden rounded-[32px] border border-[#ECE7DE] bg-[#F2EDE4] shadow-sm transition"
        >
          {!imageErrors[safeIndex] ? (
            <Image
              src={currentMainImage}
              alt={`${title} - Vue principale`}
              fill
              priority
              unoptimized
              sizes="(max-width: 1200px) 100vw, 1200px"
              onError={() => handleError(safeIndex)}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={currentMainImage}
              alt={`${title} - Vue principale Fallback`}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              onError={(e) => {
                (e.target as HTMLElement).style.display = "none";
              }}
            />
          )}

          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          {/* Counter Badge */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsOpenModal(true);
            }}
            className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-2xl bg-white/95 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0F3040] shadow-md backdrop-blur-md transition group-hover:bg-white active:scale-95"
          >
            <LayoutGrid size={16} className="text-[#C9956B]" />
            <span>
              {safeIndex + 1} / {validImages.length}
            </span>
          </button>
        </div>

        {/* THUMBNAILS CAROUSEL / ROW */}
        {validImages.length > 1 && (
          <div className="flex items-center gap-3 overflow-x-auto pb-1 pt-1 no-scrollbar">
            {validImages.map((img, idx) => {
              const isActive = idx === safeIndex;

              return (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`relative h-20 w-28 sm:h-24 sm:w-36 flex-shrink-0 cursor-pointer overflow-hidden rounded-2xl border-2 transition-all duration-300 ${
                    isActive
                      ? "border-[#C9956B] shadow-md scale-105"
                      : "border-transparent opacity-65 hover:opacity-100"
                  }`}
                >
                  {!imageErrors[idx] ? (
                    <Image
                      src={img}
                      alt={`${title} miniature ${idx + 1}`}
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
                      alt={`${title} miniature ${idx + 1}`}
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
      {isOpenModal && currentMainImage && (
        <div
          onClick={() => setIsOpenModal(false)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0F3040]/92 p-4 backdrop-blur-xl animate-in fade-in duration-300"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setIsOpenModal(false)}
            aria-label="Fermer"
            className="absolute top-6 right-6 z-50 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 active:scale-95"
          >
            <X size={22} />
          </button>

          {/* Previous Button */}
          {validImages.length > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Image précédente"
              className="absolute left-4 z-50 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 active:scale-95 sm:left-8"
            >
              <ChevronLeft size={26} />
            </button>
          )}

          {/* Modal Image Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-[72vh] w-[90vw] max-w-5xl items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-black/40 shadow-2xl"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentMainImage}
              alt={title}
              className="max-h-[68vh] w-auto max-w-[88vw] rounded-2xl object-contain"
            />
          </div>

          {/* Next Button */}
          {validImages.length > 1 && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Image suivante"
              className="absolute right-4 z-50 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 active:scale-95 sm:right-8"
            >
              <ChevronRight size={26} />
            </button>
          )}

          {/* Modal Mini Thumbnails */}
          {validImages.length > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-4 flex max-w-full items-center gap-2 overflow-x-auto px-2 py-1"
            >
              {validImages.map((img, idx) => (
                <button
                  key={`modal-thumb-${idx}`}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`relative h-12 w-16 flex-shrink-0 overflow-hidden rounded-lg border transition ${
                    idx === safeIndex
                      ? "border-[#C9956B] ring-2 ring-[#C9956B]/50"
                      : "border-white/20 opacity-55 hover:opacity-100"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img}
                    alt={`${title} aperçu ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Counter Badge */}
          <div className="mt-3 rounded-full bg-white/10 px-5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md">
            {safeIndex + 1} / {validImages.length}
          </div>
        </div>
      )}
    </>
  );
}