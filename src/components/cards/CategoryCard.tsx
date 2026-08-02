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
      overflow-hidden
      rounded-[30px]
      border
      border-[#EDE7DE]
      bg-white
      p-8
      transition-all
      duration-500
      hover:-translate-y-2
      hover:border-[#C9956B]
      hover:shadow-[0_25px_70px_rgba(0,0,0,.10)]
    "
    >
      {/* Glow */}

      <div
        className="
        absolute
        -right-20
        -top-20
        h-52
        w-52
        rounded-full
        bg-[#C9956B]/5
        blur-3xl
        transition-all
        duration-500
        group-hover:bg-[#C9956B]/10
      "
      />

      {/* Icon */}

      <div
        className="
        relative
        flex
        h-[72px]
        w-[72px]
        items-center
        justify-center
        rounded-3xl
        bg-[#F8F4EE]
        transition-all
        duration-500
        group-hover:scale-110
        group-hover:bg-[#C9956B]
      "
      >
        <Icon
          size={34}
          className="
          text-[#C9956B]
          transition-all
          duration-500
          group-hover:text-white
        "
        />
      </div>

      {/* Content */}

      <div className="relative mt-9">

        <h3 className="text-[22px] font-bold tracking-tight text-[#181818]">
          {title}
        </h3>

        <p className="mt-3 text-[15px] leading-7 text-[#707070]">
          {subtitle}
        </p>

      </div>

      {/* Footer */}

      <div className="relative mt-10 flex items-center justify-between">

        <span className="text-sm font-semibold tracking-wide text-[#C9956B]">
          Explore
        </span>

        <div
          className="
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-full
          border
          border-[#ECE4D8]
          transition-all
          duration-300
          group-hover:border-[#C9956B]
          group-hover:bg-[#C9956B]
          group-hover:translate-x-1
        "
        >
          <ArrowRight
            size={18}
            className="
            text-[#C9956B]
            transition-all
            duration-300
            group-hover:text-white
          "
          />
        </div>

      </div>

    </Link>
  );
}