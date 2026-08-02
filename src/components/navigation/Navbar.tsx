"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Heart, Search } from "lucide-react";

import { ROUTES } from "@/lib/routes";

const links = [
  { href: ROUTES.STAYS, label: "STAYS" },
  { href: ROUTES.CARS, label: "CARS" },
  { href: ROUTES.EXPERIENCES, label: "EXPERIENCES" },
  { href: ROUTES.EVENTS, label: "EVENTS" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-[#0F172A]/75 py-1 shadow-xl backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between px-8">

        {/* Logo */}

        <Link
          href="/"
          className="shrink-0"
        >
          <Image
            src="/images/logo.png"
            alt="Sahara Touch"
            width={100}
            height={42}
            priority
            className="w-[98px] transition duration-300 hover:scale-105"
          />
        </Link>

        {/* Navigation */}

        <nav className="hidden items-center gap-12 lg:flex">

          {links.map((item) => {
            const active =
              pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-[14px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 hover:-translate-y-[1px]
                ${
                  active
                    ? "text-[#C9956B]"
                    : "text-white hover:text-[#C9956B]"
                }`}
              >
                {item.label}

                <span
                  className={`absolute -bottom-2 left-0 h-[2px] rounded-full bg-[#C9956B] transition-all duration-300 ${
                    active
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}

        </nav>

        {/* Right */}

        <div className="flex items-center gap-4">

          <Link
            href="/search"
            aria-label="Search Sahara Touch"
            className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            border
            border-white/10
            bg-white/5
            text-white
            transition-all
            duration-300
            hover:border-[#C9956B]
            hover:bg-[#C9956B]
          "
          >
            <Search size={18} />
          </Link>

          <Link
            href="/favorites"
            aria-label="View saved stays"
            className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            border
            border-white/10
            bg-white/5
            text-white
            transition-all
            duration-300
            hover:border-[#C9956B]
            hover:bg-[#C9956B]
          "
          >
            <Heart size={18} />
          </Link>

          <Link
            href="/login"
            className="text-[14px] text-white transition hover:text-[#C9956B]"
          >
            Sign In
          </Link>

          <Link
            href="/register"
            className="
            rounded-full
            border
            border-white/20
            bg-white/10
            px-5
            py-2.5
            text-[14px]
            font-medium
            text-white
            backdrop-blur-md
            transition-all
            duration-300
            hover:bg-white/20
          "
          >
            Register
          </Link>

          <Link
            href={ROUTES.PARTNER}
            className="
            rounded-full
            bg-[#C9956B]
            px-7
            py-2.5
            text-[14px]
            font-semibold
            text-white
            shadow-lg
            transition-all
            duration-300
            hover:-translate-y-[1px]
            hover:bg-[#B8865E]
            hover:shadow-xl
          "
          >
            Become Partner
          </Link>

        </div>

      </div>
    </header>
  );
}
