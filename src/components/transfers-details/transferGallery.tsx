"use client";

import { useState } from "react";
import Image from "next/image";
import { LayoutGrid, Image as ImageIcon, X } from "lucide-react";

type TransferGalleryProps = {
  images?: string[];
  title?: string;
};

export default function TransferGallery({
  images = [
    "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80",
  ],
  title = "Véhicule Transfert VIP",
}: TransferGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [isOpenModal, setIsOpenModal] = useState<boolean>(false);

  const currentMainImage = images[selectedIndex] || images[0];

  return (
    <>
      <div className="flex flex-col gap-4 mt-6">
        <div
          onClick={() => setIsOpenModal(true)}
          className="group relative h-[320px] sm:h-[420px] w-full cursor-pointer overflow-hidden rounded-[32px] border border-[#ECE7DE] bg-[#F2EDE4] shadow-sm transition"
        >
          <Image
            src={currentMainImage}
            alt={title}
            fill
            priority
            unoptimized
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <button
            type="button"
            className="absolute bottom-5 right-5 flex items-center gap-2 rounded-2xl bg-white/90 px-4 py-2 text-xs font-bold uppercase text-[#0F3040] backdrop-blur-md"
          >
            <LayoutGrid size={15} className="text-[#C9956B]" />
            <span>{selectedIndex + 1} / {images.length}</span>
          </button>
        </div>

        {images.length > 1 && (
          <div className="flex items-center gap-3 overflow-x-auto pb-1 no-scrollbar">
            {images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`relative h-20 w-32 flex-shrink-0 cursor-pointer overflow-hidden rounded-2xl border-2 transition ${
                  idx === selectedIndex ? "border-[#C9956B] scale-105" : "border-transparent opacity-60"
                }`}
              >
                <Image src={img} alt="" fill unoptimized className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {isOpenModal && (
        <div
          onClick={() => setIsOpenModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F3040]/90 p-4 backdrop-blur-xl"
        >
          <button
            type="button"
            onClick={() => setIsOpenModal(false)}
            className="absolute top-6 right-6 rounded-full bg-white/10 p-3 text-white"
          >
            <X size={22} />
          </button>
          <div className="relative flex h-[80vh] w-[90vw] max-w-5xl items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={currentMainImage} alt={title} className="max-h-[78vh] max-w-[88vw] rounded-2xl object-contain" />
          </div>
        </div>
      )}
    </>
  );
}