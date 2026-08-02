import Image from "next/image";

type ListingImageProps = {
  src: string | null | undefined;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};
const PLACEHOLDER =
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1600&q=80";

/**
 * Optimized image wrapper that gracefully falls back to a placeholder
 * when the source is missing or invalid. Uses next/image for optimization.
 */
export default function ListingImage({
  src,
  alt,
  className,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  priority = false,
}: ListingImageProps) {
  const source = src && src.trim() !== "" ? src : PLACEHOLDER;

  return (
    <Image
      src={source}
      alt={alt}
      className={className}
      sizes={sizes}
      priority={priority}
      fill
    />
  );
}
