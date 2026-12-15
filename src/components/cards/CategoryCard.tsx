import Link from "next/link";
import { ArrowRight, LucideIcon } from "lucide-react";

type CategoryCardProps = {
  title: string;
  subtitle: string;
  href: string;
  icon: LucideIcon;
};

export default function CategoryCard({
  title,
  subtitle,
  href,
  icon: Icon,
}: CategoryCardProps) {
  return (
    <Link
      href={href}
      className="
        group
        relative
        flex
        flex-col
        justify-between
        overflow-hidden
        rounded-2xl
        sm:rounded-3xl
        border
        border-[#EDE7DE]
        bg-white
        p-3.5
        sm:p-5
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-[#C9956B]
        hover:shadow-[0_15px_40px_rgba(0,0,0,.08)]
      "
    >
      {/* Glow */}
      <div
        className="
          absolute
          -right-12
          -top-12
          h-32
          w-32
          rounded-full
          bg-[#C9956B]/5
          blur-2xl
          transition-all
          duration-300
          group-hover:bg-[#C9956B]/10
        "
      />

      <div>
        {/* Icon */}
        <div
          className="
            relative
            flex
            h-10
            w-10
            sm:h-12
            sm:w-12
            items-center
            justify-center
            rounded-xl
            sm:rounded-2xl
            bg-[#F8F4EE]
            transition-all
            duration-300
            group-hover:scale-105
            group-hover:bg-[#C9956B]
          "
        >
          <Icon
            size={20}
            className="
              text-[#C9956B]
              transition-all
              duration-300
              group-hover:text-white
              sm:w-[22px]
              sm:h-[22px]
            "
          />
        </div>

        {/* Content */}
        <div className="relative mt-3 sm:mt-4">
          <h3 className="text-sm sm:text-base md:text-lg font-bold tracking-tight text-[#181818] line-clamp-1">
            {title}
          </h3>

          <p className="mt-1 text-[11px] sm:text-xs leading-relaxed text-[#707070] line-clamp-2">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="relative mt-4 flex items-center justify-between pt-2">
        <span className="text-[11px] sm:text-xs font-semibold tracking-wide text-[#C9956B]">
          Explore
        </span>

        <div
          className="
            flex
            h-7
            w-7
            sm:h-8
            sm:w-8
            items-center
            justify-center
            rounded-full
            border
            border-[#ECE4D8]
            transition-all
            duration-300
            group-hover:border-[#C9956B]
            group-hover:bg-[#C9956B]
            group-hover:translate-x-0.5
          "
        >
          <ArrowRight
            size={13}
            className="
              text-[#C9956B]
              transition-all
              duration-300
              group-hover:text-white
              sm:w-3.5
              sm:h-3.5
            "
          />
        </div>
      </div>
    </Link>
  );
}