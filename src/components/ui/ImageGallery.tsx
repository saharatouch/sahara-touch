import ListingImage from "@/components/ui/ListingImage";
import { Camera } from "lucide-react";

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
      <div className="flex h-[500px] items-center justify-center rounded-[32px] border-2 border-dashed bg-[#F8F5F2]">
        <p className="text-gray-500">No images available</p>
      </div>
    );
  }

  const main = validImages[0];
  const gallery = validImages.slice(1, 5);

  return (
    <section className="overflow-hidden rounded-[32px]">

      <div className="grid gap-3 lg:grid-cols-[2fr_1fr]">

        {/* Main image */}

        <div className="group relative h-[520px] overflow-hidden rounded-[32px]">

          <ListingImage
            src={main}
            alt={title}
            priority
            className="object-cover transition duration-700 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

          <div className="absolute bottom-6 left-6">

            <span className="rounded-full bg-white/90 px-4 py-2 text-sm font-semibold backdrop-blur">

              Premium Stay

            </span>

          </div>

        </div>

        {/* Side images */}

        <div className="hidden gap-3 lg:grid">

          {gallery.map((image, index) => (

            <div
              key={index}
              className="group relative h-[123px] overflow-hidden rounded-3xl"
            >

              <ListingImage
                src={image}
                alt={`${title} ${index + 2}`}
                className="object-cover transition duration-500 group-hover:scale-110"
              />

            </div>

          ))}

        </div>

      </div>

      <div className="mt-5 flex items-center justify-end">

        <button className="flex items-center gap-2 rounded-2xl border bg-white px-5 py-3 font-semibold shadow-sm transition hover:shadow-lg">

          <Camera className="h-5 w-5" />

          View all photos

        </button>

      </div>

    </section>
  );
}