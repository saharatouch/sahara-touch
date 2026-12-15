"use client";

import ImageGallery from "@/components/ui/ImageGallery";

type ListingImagesProps = {
  images: string[];
  title: string;
};

export default function ListingImages({
  images,
  title,
}: ListingImagesProps) {
  const validImages = images.filter(Boolean);

  return (
    <div>
      <h3 className="mb-3 text-lg font-semibold">
        Images
      </h3>

      {validImages.length > 0 ? (
        <ImageGallery
          title={title}
          images={validImages}
        />
      ) : (
        <div className="flex h-48 items-center justify-center rounded-2xl border border-dashed bg-muted/30">
          <p className="text-sm text-muted-foreground">
            No images uploaded
          </p>
        </div>
      )}
    </div>
  );
}