import ListingImage from "@/components/ui/ListingImage";

type ImageGalleryProps = {
  images: string[];
  title: string;
};

export default function ImageGallery({
  images,
  title,
}: ImageGalleryProps) {
  const validImages = images.filter(Boolean);

  if (validImages.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed bg-muted/30">
        <p className="text-sm text-muted-foreground">No images available</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-4 gap-3">
      <div className="relative col-span-2 row-span-2 min-h-64 overflow-hidden rounded-2xl">
        <ListingImage
          src={validImages[0]}
          alt={title}
          className="object-cover"
          priority
        />
      </div>

      {validImages.slice(1, 5).map((image, index) => (
        <div
          key={index}
          className="relative h-40 min-h-40 overflow-hidden rounded-2xl"
        >
          <ListingImage
            src={image}
            alt={`${title} ${index + 2}`}
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}
