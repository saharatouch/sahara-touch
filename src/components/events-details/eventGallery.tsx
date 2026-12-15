"use client";

import { useState } from "react";
import Image from "next/image";
import { LayoutGrid, X, ImageOff } from "lucide-react";

type EventGalleryProps = {
  images: unknown[];
  title: string;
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

export default function EventGallery({ images = [], title }: EventGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [isOpenModal, setIsOpenModal] = useState<boolean>(false);

  const safeImages = (Array.isArray(images) ? images : [])
    .map(normalizeImageSrc)
    .filter((src): src is string => Boolean(src));

  const totalImages = safeImages.length;
  const activeModalSrc = safeImages[selectedIndex] ?? safeImages[0] ?? null;

  const ImagePlaceholder = ({ label }: { label: string }) => (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#F2EDE4] p-4 text-center text-gray-400">
      <ImageOff size={26} className="mb-1.5 text-[#C9956B]/60" />
      <span className="text-xs font-medium text-gray-500">{label}</span>
    </div>
  );

  return (
    <>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {/* Main Image */}
        <div
          onClick={() => {
            if (safeImages[0]) {
              setSelectedIndex(0);
              setIsOpenModal(true);
            }
          }}
          className={`group relative h-72 overflow-hidden rounded-3xl border border-[#ECE7DE] bg-[#F2EDE4] sm:col-span-2 sm:h-96 ${
            safeImages[0] ? "cursor-pointer" : ""
          }`}
        >
          {safeImages[0] ? (
            <Image
              src={safeImages[0]}
              alt={title}
              fill
              priority
              unoptimized
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <ImagePlaceholder label="Pas d'image principale" />
          )}
        </div>

        {/* Thumbnails */}
        <div className="flex flex-col gap-4">
          {[1, 2].map((slotIndex) => {
            const img = safeImages[slotIndex] ?? null;
            const isLastThumbnail = slotIndex === 2 && totalImages > 3;

            return (
              <div
                key={slotIndex}
                onClick={() => {
                  if (img) {
                    setSelectedIndex(slotIndex);
                    setIsOpenModal(true);
                  }
                }}
                className={`group relative h-32 overflow-hidden rounded-3xl border border-[#ECE7DE] bg-[#F2EDE4] sm:h-[184px] ${
                  img ? "cursor-pointer" : ""
                }`}
              >
                {img ? (
                  <>
                    <Image
                      src={img}
                      alt={`${title} - ${slotIndex + 1}`}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {isLastThumbnail && (
                      <div className="absolute inset-0 flex items-center justify-center bg-[#0F3040]/70 text-sm font-bold text-white backdrop-blur-[2px]">
                        <LayoutGrid size={18} className="mr-2 text-[#C9956B]" />
                        +{totalImages - 3} photos
                      </div>
                    )}
                  </>
                ) : (
                  <ImagePlaceholder label="Aperçu non disponible" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal */}
      {isOpenModal && activeModalSrc && (
        <div
          onClick={() => setIsOpenModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F3040]/90 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setIsOpenModal(false)}
            className="absolute top-6 right-6 z-10 rounded-full bg-white/10 p-3 text-white"
          >
            <X size={20} />
          </button>

          <div onClick={(e) => e.stopPropagation()} className="relative flex max-h-[80vh] max-w-5xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeModalSrc}
              alt={title}
              className="max-h-[75vh] rounded-2xl object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </>
  );
}