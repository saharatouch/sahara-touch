import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type STLogoProps = {
  className?: string;
};

export default function STLogo({
  className,
}: STLogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "flex items-center shrink-0",
        className
      )}
    >
      <Image
        src="/images/logo.png"
        alt="Sahara Touch"
        width={120}
        height={120}
        priority
        className="
          h-12
          w-auto
          object-contain
          transition-all
          duration-300
        "
      />
    </Link>
  );
}