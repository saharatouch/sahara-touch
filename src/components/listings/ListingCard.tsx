import Link from "next/link";
import Image from "next/image";
import { Heart, Star, MapPin } from "lucide-react";
import ListingStatusBadge from "./ListingStatusBadge"; // 👈 استيراد المكون الجديد
import type { ListingStatus } from "./types";

export type ListingCardProps = {
  id: string;
  title: string;
  location: string;
  image: string;
  price: number;
  rating: number;
  category: string;
  href: string;
  status?: ListingStatus; // 👈 استخدام النوع المعرف لديك
};

export default function ListingCard({
  title,
  location,
  image,
  price,
  rating,
  category,
  href,
  status,
}: ListingCardProps) {
  return (
    <Link
      href={href}
      className="
        group
        overflow-hidden
        rounded-[28px]
        border
        border-[#ECE4D8]
        bg-white
        transition-all
        duration-500
        hover:-translate-y-2
        hover:shadow-2xl
      "
    >
      <div className="relative h-[280px] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="
            object-cover
            transition
            duration-700
            group-hover:scale-110
          "
        />

        {/* فئة الإعلان وشارة الحالة (Status Badge) */}
        <div className="absolute left-5 top-5 flex items-center gap-2">
          <div className="rounded-full bg-white/90 px-4 py-2 text-xs font-semibold backdrop-blur text-neutral-800">
            {category}
          </div>

          {/* 👈 عرض الشارة هنا عند وجود الحالة */}
          {status && <ListingStatusBadge status={status} />}
        </div>

        <button
          className="
            absolute
            right-5
            top-5
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-full
            bg-white/90
            backdrop-blur
            transition
            hover:scale-110
          "
        >
          <Heart className="h-5 w-5 text-neutral-600" />
        </button>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-gray-500">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">{location}</span>
          </div>

          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-[#C9956B] text-[#C9956B]" />
            <span className="text-sm font-medium">{rating}</span>
          </div>
        </div>

        <h3 className="mt-4 text-2xl font-bold text-neutral-900">{title}</h3>

        <div className="mt-8 flex items-end justify-between">
          <div>
            <span className="text-3xl font-bold text-[#C9956B]">{price}</span>
            <span className="ml-1 text-gray-500">MAD</span>
          </div>

          <span
            className="
              rounded-xl
              bg-[#F7F4EF]
              px-4
              py-2
              text-sm
              font-semibold
              text-[#C9956B]
            "
          >
            View
          </span>
        </div>
      </div>
    </Link>
  );
}