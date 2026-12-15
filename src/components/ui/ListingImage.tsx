import Image from "next/image";

type ListingImageProps = {
  src: string | null | undefined;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

function isValidImageUrl(src: string | null | undefined) {
  if (typeof src !== "string" || src.trim().length === 0) {
    return false;
  }

  if (src.startsWith("blob:")) {
    return false;
  }

  if (
    src.startsWith("http://") ||
    src.startsWith("https://") ||
    src.startsWith("/")
  ) {
    return true;
  }

  return false;
}

export default function ListingImage({
  src,
  alt,
  className = "",
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  priority = false,
}: ListingImageProps) {
  const validImage = isValidImageUrl(src);

  if (!validImage || !src) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center bg-gray-100 ${className}`}
      >
        <div className="text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-white shadow-sm">
            <span className="text-2xl">📷</span>
          </div>

          <p className="mt-3 text-sm font-medium text-gray-400">
            No image
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden">
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        // 🔴 خاصية unoptimized تمنع Next.js من اعتراض الصورة وتحميلها مباشرة من المصدر
        unoptimized
        className={`object-cover ${className}`}
      />
    </div>
  );
}