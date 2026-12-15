"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Heart,
  Search,
  LogOut,
  LayoutDashboard,
  Menu,
  X,
  ChevronDown,
  Download,
  Globe,
} from "lucide-react";

import { ROUTES } from "@/lib/routes";
import { createClient } from "@/lib/auth/client";
import { signOut } from "@/lib/auth/browser";
import { usePwaLanguage } from "@/components/PwaAndLanguageProvider";


type UserRole = "customer" | "partner" | "admin";

interface Profile {
  id: string;
  full_name: string | null;
  avatar_url: string | null;
  role: UserRole;
}

interface NavItem {
  label: string;
  href?: string;
  soon?: boolean;
  children?: { label: string; href: string; soon?: boolean }[];
}

const navItems: NavItem[] = [
  { label: "STAY", href: ROUTES.STAYS },
  { label: "CAR", href: ROUTES.CARS },
  {
    label: "EXPERIENCES",
    children: [
      { label: "Tours & Activities", href: ROUTES.EXPERIENCES },
      { label: "Desert Camps", href: ROUTES.CAMPS },
    ],
  },
  {
    label: "EVENTS",
    children: [{ label: "Gala & Events", href: ROUTES.EVENTS }],
  },
  {
    label: "SDRIVE",
    href: "/sdrive",
    soon: true,
    children: [
      { label: "Transfer", href: ROUTES.TRANSFERS, soon: true },
      { label: "Air Transport", href: ROUTES.TRANSFERS, soon: true },
    ],
  },
];

function SoonTag() {
  return (
    <span className="inline-flex items-center rounded-full border border-[#C9956B]/40 bg-[#C9956B]/15 px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-[#C9956B] uppercase">
      Soon
    </span>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, setLang, canInstall, installApp, isTranslating } =
    usePwaLanguage();

  const [scrolled, setScrolled] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const supabase = createClient();

    async function loadProfile() {
      setLoadingAuth(true);

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setProfile(null);
        setLoadingAuth(false);
        return;
      }

      const { data } = await supabase
        .from("profiles")
        .select("id, full_name, avatar_url, role")
        .eq("id", user.id)
        .maybeSingle();

      setProfile(data ?? null);
      setLoadingAuth(false);
    }

    loadProfile();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      loadProfile();
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      await signOut();
      setProfile(null);
      router.refresh();
      router.push("/");
    } catch (error) {
      console.error("LOGOUT ERROR:", error);
      setLoggingOut(false);
    }
  }

  function closeMenu() {
    setMenuOpen(false);
    setActiveDropdown(null);
  }

  function getDashboardRoute() {
    if (!profile) return "/";

    switch (profile.role) {
      case "partner":
        return "/partner/dashboard";
      case "admin":
        return "/admin/dashboard";
      case "customer":
      default:
        return "/dashboard";
    }
  }

  const handleMouseEnter = (label: string) => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    dropdownTimeout.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  return (
    <header
      className={`${"font-sans"} fixed inset-x-0 z-50 mx-auto transition-all duration-300 ease-in-out ${
        scrolled ? "top-3 max-w-[1200px] px-4" : "top-0 max-w-full px-0"
      }`}
    >
      <div
        className={`mx-auto flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? "h-14 rounded-full border border-white/10 bg-[#2C323A]/25 px-6 shadow-2xl backdrop-blur-md"
            : "h-16 border-b border-white/5 bg-[#2C323A]/60 px-6 backdrop-blur-sm lg:px-12"
        }`}
      >
        {/* Logo: logo.png at top, logonavbar.png when scrolled */}
        <Link
          href="/"
          aria-label="Stouch home"
          className={`relative block shrink-0 aspect-[1012/339] transition-all duration-300 hover:scale-105 ${
            scrolled ? "w-[88px] sm:w-[100px]" : "w-[110px] sm:w-[130px]"
          }`}
        >
          <Image
            src="/images/logo.png"
            alt="Stouch"
            fill
            priority
            sizes="130px"
            className={`object-contain transition-opacity duration-300 ${
              scrolled ? "opacity-0" : "opacity-100"
            }`}
          />
          <Image
            src="/images/logonavbar.png"
            alt=""
            aria-hidden="true"
            fill
            priority
            sizes="100px"
            className={`object-contain transition-opacity duration-300 ${
              scrolled ? "opacity-100" : "opacity-0"
            }`}
          />
        </Link>

        {/* Desktop Navigation with Dropdowns */}
        <nav className="hidden items-center gap-6 xl:gap-8 lg:flex">
          {navItems.map((item) => {
            const hasChildren = Boolean(item.children?.length);
            const isChildActive = item.children?.some(
              (child) => pathname === child.href
            );
            const isSelfActive = item.href ? pathname === item.href : false;
            const active = isSelfActive || isChildActive;

            if (!hasChildren && item.href) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.2em] uppercase transition-colors duration-200 ${
                    active ? "text-[#C9956B]" : "text-gray-200 hover:text-[#C9956B]"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.soon && <SoonTag />}
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-[#C9956B] transition-all duration-300 ${
                      active ? "w-full" : "w-0"
                    }`}
                  />
                </Link>
              );
            }

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                <div className="flex items-center gap-1">
                  {item.href ? (
                    <Link
                      href={item.href}
                      className={`relative inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.2em] uppercase transition-colors duration-200 ${
                        active || activeDropdown === item.label
                          ? "text-[#C9956B]"
                          : "text-gray-200 hover:text-[#C9956B]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.soon && <SoonTag />}
                      <span
                        className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-[#C9956B] transition-all duration-300 ${
                          active ? "w-full" : "w-0"
                        }`}
                      />
                    </Link>
                  ) : (
                    <span
                      className={`inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.2em] uppercase transition-colors duration-200 ${
                        active || activeDropdown === item.label
                          ? "text-[#C9956B]"
                          : "text-gray-200 hover:text-[#C9956B]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.soon && <SoonTag />}
                    </span>
                  )}

                  <button
                    type="button"
                    aria-label={`${item.label} menu`}
                    onClick={() =>
                      setActiveDropdown((prev) =>
                        prev === item.label ? null : item.label
                      )
                    }
                    className={`flex items-center text-[12px] font-semibold uppercase transition-colors duration-200 ${
                      active || activeDropdown === item.label
                        ? "text-[#C9956B]"
                        : "text-gray-200 hover:text-[#C9956B]"
                    }`}
                  >
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        activeDropdown === item.label ? "rotate-180 text-[#C9956B]" : ""
                      }`}
                    />
                  </button>
                </div>

                {/* Dropdown Menu */}
                {activeDropdown === item.label && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-52 z-50">
                    <div className="flex flex-col rounded-2xl border border-white/10 bg-[#2C323A]/90 p-2 shadow-xl backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-200">
                      {item.children?.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          onClick={() => setActiveDropdown(null)}
                          className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                            pathname === child.href
                              ? "bg-white/10 text-[#C9956B]"
                              : "text-gray-200 hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          <span>{child.label}</span>
                          {child.soon && <SoonTag />}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
            aria-label="Toggle Arabic translation"
            className={`inline-flex h-8 items-center gap-1 rounded-full border px-2.5 text-[11px] font-semibold transition sm:h-9 ${
              lang === "ar"
                ? "border-[#C9956B] bg-[#C9956B] text-white"
                : "border-white/10 bg-white/5 text-gray-200 hover:border-[#C9956B] hover:text-white"
            }`}
          >
            <Globe size={13} />
            <span>{isTranslating ? "..." : lang === "ar" ? "EN" : "AR"}</span>
          </button>

          {canInstall && (
            <button
              type="button"
              onClick={installApp}
              aria-label="Install app"
              className="hidden items-center gap-1 rounded-full border border-[#C9956B]/50 bg-[#C9956B]/15 px-3 py-1.5 text-[11px] font-semibold text-[#C9956B] transition hover:bg-[#C9956B] hover:text-white md:inline-flex"
            >
              <Download size={13} />
              <span>Install App</span>
            </button>
          )}

          <Link
            href="/search"
            aria-label="Search Sahara Touch"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-200 transition-all duration-300 hover:border-[#C9956B] hover:bg-[#C9956B] hover:text-white sm:h-9 sm:w-9"
          >
            <Search size={15} />
          </Link>

          <Link
            href="/favorites"
            aria-label="View saved stays"
            className="hidden h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-200 transition-all duration-300 hover:border-[#C9956B] hover:bg-[#C9956B] hover:text-white sm:flex sm:h-9 sm:w-9"
          >
            <Heart size={15} />
          </Link>

          {loadingAuth ? (
            <div className="h-8 w-16 animate-pulse rounded-full bg-white/10" />
          ) : profile ? (
            <div className="flex items-center gap-2">
              <Link
                href={getDashboardRoute()}
                className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-gray-200 transition duration-300 hover:border-[#C9956B] hover:text-[#C9956B] md:flex"
              >
                <LayoutDashboard size={14} />
                <span className="hidden xl:inline">Dashboard</span>
              </Link>

              <span className="hidden max-w-[100px] truncate text-xs font-medium text-gray-200 xl:block">
                {profile.full_name || "Account"}
              </span>

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="hidden h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-200 transition hover:border-red-400/50 hover:bg-red-500/80 hover:text-white disabled:opacity-50 sm:flex sm:h-9 sm:w-9"
                aria-label="Sign out"
              >
                <LogOut size={15} />
              </button>
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden text-xs font-medium uppercase tracking-wider text-gray-200 transition hover:text-[#C9956B] md:block"
              >
                Sign In
              </Link>

              <Link
                href="/register"
                className="hidden rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:border-[#C9956B] hover:bg-white/10 lg:block"
              >
                Register
              </Link>

              <Link
                href={ROUTES.PARTNER}
                className="hidden rounded-full bg-[#C9956B] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow-md transition-all duration-300 hover:bg-[#B8865E] sm:block"
              >
                Become Partner
              </Link>
            </>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-200 transition hover:text-white lg:hidden sm:h-9 sm:w-9"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Accordion Dropdown */}
      {menuOpen && (
        <div className="mt-2 rounded-2xl border border-white/10 bg-[#2C323A]/90 px-4 pb-4 pt-2 shadow-2xl backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => {
              if (!item.children?.length && item.href) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeMenu}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition ${
                      pathname === item.href
                        ? "bg-white/10 text-[#C9956B]"
                        : "text-gray-200 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.soon && <SoonTag />}
                  </Link>
                );
              }

              return (
                <div key={item.label} className="flex flex-col">
                  <div className="flex items-center justify-between px-4 pt-3 pb-1">
                    {item.href ? (
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        className="text-[10px] font-bold tracking-widest text-[#C9956B] uppercase"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <span className="text-[10px] font-bold tracking-widest text-[#C9956B] uppercase">
                        {item.label}
                      </span>
                    )}
                    {item.soon && <SoonTag />}
                  </div>
                  {item.children?.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      onClick={closeMenu}
                      className={`ml-2 flex items-center justify-between rounded-xl px-4 py-2 text-xs font-medium transition ${
                        pathname === child.href
                          ? "bg-white/10 text-[#C9956B]"
                          : "text-gray-200 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span>{child.label}</span>
                      {child.soon && <SoonTag />}
                    </Link>
                  ))}
                </div>
              );
            })}

            <div className="my-2 border-t border-white/10" />

            {canInstall && (
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  installApp();
                }}
                className="flex items-center gap-2 rounded-xl px-4 py-2 text-left text-xs font-semibold uppercase tracking-wider text-[#C9956B] hover:bg-white/5"
              >
                <Download size={14} />
                <span>Install App</span>
              </button>
            )}

            <Link
              href="/favorites"
              onClick={closeMenu}
              className="rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gray-200 hover:bg-white/5 hover:text-white"
            >
              Saved Stays
            </Link>

            {profile && (
              <Link
                href={getDashboardRoute()}
                onClick={closeMenu}
                className="rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gray-200 hover:bg-white/5 hover:text-white"
              >
                Dashboard
              </Link>
            )}

            {!profile && !loadingAuth && (
              <div className="mt-2 flex flex-col gap-2 pt-2 border-t border-white/10">
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-center text-xs font-semibold uppercase tracking-wider text-white"
                >
                  Sign In
                </Link>
                <Link
                  href={ROUTES.PARTNER}
                  onClick={closeMenu}
                  className="rounded-full bg-[#C9956B] px-4 py-2 text-center text-xs font-semibold uppercase tracking-wider text-white"
                >
                  Become Partner
                </Link>
              </div>
            )}

            {profile && (
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  handleLogout();
                }}
                className="mt-2 text-left rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-wider text-red-400 hover:bg-red-500/10"
              >
                Sign Out
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}