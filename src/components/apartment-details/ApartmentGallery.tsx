"use client";

import { Camera } from "lucide-react";

import ListingImage from "@/components/ui/ListingImage";

type ApartmentGalleryProps = {
  images: string[];
};

export default function ApartmentGallery({
  images,
}: ApartmentGalleryProps) {
  const gallery =
    images.length > 0
      ? images
      : ["/images/placeholder.jpg"];

  return (
    <section className="mb-10">

      <div
        className="
          grid
          gap-3
          overflow-hidden
          rounded-[32px]
          md:grid-cols-[2fr_1fr]
        "
      >

        {/* Main Image */}

        <div className="relative h-[520px] overflow-hidden rounded-[32px]">

          <ListingImage
            src={gallery[0]}
            alt="Apartment"
            priority
            className="
              object-cover
              transition-transform
              duration-700
              hover:scale-105
            "
          />

        </div>

        {/* Gallery */}

        <div className="grid grid-cols-2 gap-3">

          {gallery.slice(1, 5).map((image, index) => (

            <div
              key={index}
              className="
                relative
                h-[253px]
                overflow-hidden
                rounded-[24px]
              "
            >

              <ListingImage
                src={image}
                alt={`Gallery ${index + 1}`}
                className="
                  object-cover
                  transition-transform
                  duration-700
                  hover:scale-110
                "
              />

            </div>

          ))}

        </div>

      </div>

      <div className="mt-5 flex justify-end">

        <button
          className="
            flex
            items-center
            gap-2
            rounded-2xl
            border
            border-[#ECE7DE]
            bg-white
            px-6
            py-3
            font-medium
            shadow-sm
            transition-all
            duration-300
            hover:border-[#C9956B]
            hover:text-[#C9956B]
          "
        >

          <Camera size={18} />

          Show all photos

        </button>

      </div>

    </section>
  );
}