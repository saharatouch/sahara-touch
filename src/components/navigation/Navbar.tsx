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
    <span className="inline-flex items-center rounded-full border border-[#C9956B]/40 bg-[#C9956B]/15 px-1.5 py-0.5 text-[8px] font-bold tracking-wider text-[#C9956B] uppercase">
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
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownTimeout = useRef<NodeJS.Timeout | null>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 30);

      if (menuOpen && Math.abs(currentY - lastScrollY.current) > 10) {
        setMenuOpen(false);
        setMobileExpanded(null);
      }

      lastScrollY.current = currentY;
    };

    lastScrollY.current = window.scrollY;
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen]);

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
    setMobileExpanded(null);
  }

  function toggleMobileGroup(label: string) {
    setMobileExpanded((prev) => (prev === label ? null : label));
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
      className={`font-sans fixed inset-x-0 z-50 mx-auto transition-all duration-300 ease-in-out ${
        scrolled ? "top-2.5 max-w-[1100px] px-3" : "top-0 max-w-full px-0"
      }`}
    >
      <div
        className={`mx-auto flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? "h-11 rounded-full border border-white/10 bg-[#2C323A]/35 px-4 shadow-xl backdrop-blur-md"
            : "h-12 border-b border-white/5 bg-[#2C323A]/65 px-4 backdrop-blur-sm lg:px-8"
        }`}
      >
        {/* Logo */}
        <Link
          href="/"
          aria-label="Stouch home"
          className={`relative block shrink-0 aspect-[1012/339] transition-all duration-300 hover:scale-105 ${
            scrolled ? "w-[74px] sm:w-[82px]" : "w-[88px] sm:w-[104px]"
          }`}
        >
          <Image
            src="/images/logo.png"
            alt="Stouch"
            fill
            priority
            sizes="104px"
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
            sizes="82px"
            className={`object-contain transition-opacity duration-300 ${
              scrolled ? "opacity-100" : "opacity-0"
            }`}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-4 xl:gap-5 lg:flex">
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
                  className={`relative inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors duration-200 ${
                    active ? "text-[#C9956B]" : "text-gray-200 hover:text-[#C9956B]"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.soon && <SoonTag />}
                  <span
                    className={`absolute -bottom-1 left-0 h-[1.5px] rounded-full bg-[#C9956B] transition-all duration-300 ${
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
                <div className="flex items-center gap-0.5">
                  {item.href ? (
                    <Link
                      href={item.href}
                      className={`relative inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors duration-200 ${
                        active || activeDropdown === item.label
                          ? "text-[#C9956B]"
                          : "text-gray-200 hover:text-[#C9956B]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.soon && <SoonTag />}
                      <span
                        className={`absolute -bottom-1 left-0 h-[1.5px] rounded-full bg-[#C9956B] transition-all duration-300 ${
                          active ? "w-full" : "w-0"
                        }`}
                      />
                    </Link>
                  ) : (
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors duration-200 ${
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
                    className={`flex items-center text-[11px] font-semibold uppercase transition-colors duration-200 ${
                      active || activeDropdown === item.label
                        ? "text-[#C9956B]"
                        : "text-gray-200 hover:text-[#C9956B]"
                    }`}
                  >
                    <ChevronDown
                      size={12}
                      className={`transition-transform duration-200 ${
                        activeDropdown === item.label ? "rotate-180 text-[#C9956B]" : ""
                      }`}
                    />
                  </button>
                </div>

                {activeDropdown === item.label && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2.5 w-48 z-50">
                    <div className="flex flex-col rounded-xl border border-white/10 bg-[#2C323A]/95 p-1.5 shadow-xl backdrop-blur-xl animate-in fade-in slide-in-from-top-1 duration-150">
                      {item.children?.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          onClick={() => setActiveDropdown(null)}
                          className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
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
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
            aria-label="Toggle Arabic translation"
            className={`inline-flex h-7 items-center gap-1 rounded-full border px-2 text-[10px] font-semibold transition ${
              lang === "ar"
                ? "border-[#C9956B] bg-[#C9956B] text-white"
                : "border-white/10 bg-white/5 text-gray-200 hover:border-[#C9956B] hover:text-white"
            }`}
          >
            <Globe size={11} />
            <span>{isTranslating ? "..." : lang === "ar" ? "EN" : "AR"}</span>
          </button>

          {canInstall && (
            <button
              type="button"
              onClick={installApp}
              aria-label="Install app"
              className="inline-flex h-7 items-center gap-1 rounded-full border border-[#C9956B]/50 bg-[#C9956B]/15 px-2.5 text-[10px] font-semibold text-[#C9956B] transition active:scale-95 hover:bg-[#C9956B] hover:text-white"
            >
              <Download size={11} />
              <span>Install App</span>
            </button>
          )}

          <Link
            href="/search"
            aria-label="Search Sahara Touch"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-200 transition-all duration-300 hover:border-[#C9956B] hover:bg-[#C9956B] hover:text-white"
          >
            <Search size={13} />
          </Link>

          <Link
            href="/favorites"
            aria-label="View saved stays"
            className="hidden h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-200 transition-all duration-300 hover:border-[#C9956B] hover:bg-[#C9956B] hover:text-white sm:flex"
          >
            <Heart size={13} />
          </Link>

          {loadingAuth ? (
            <div className="h-7 w-14 animate-pulse rounded-full bg-white/10" />
          ) : profile ? (
            <div className="flex items-center gap-1.5">
              <Link
                href={getDashboardRoute()}
                className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-gray-200 transition duration-300 hover:border-[#C9956B] hover:text-[#C9956B] md:flex"
              >
                <LayoutDashboard size={12} />
                <span className="hidden xl:inline">Dashboard</span>
              </Link>

              <span className="hidden max-w-[90px] truncate text-[11px] font-medium text-gray-200 xl:block">
                {profile.full_name || "Account"}
              </span>

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="hidden h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-200 transition hover:border-red-400/50 hover:bg-red-500/80 hover:text-white disabled:opacity-50 sm:flex"
                aria-label="Sign out"
              >
                <LogOut size={13} />
              </button>
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden text-[11px] font-medium uppercase tracking-wider text-gray-200 transition hover:text-[#C9956B] md:block"
              >
                Sign In
              </Link>

              <Link
                href="/register"
                className="hidden rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:border-[#C9956B] hover:bg-white/10 lg:block"
              >
                Register
              </Link>

              <Link
                href={ROUTES.PARTNER}
                className="hidden rounded-full bg-[#C9956B] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-sm transition-all duration-300 hover:bg-[#B8865E] sm:block"
              >
                Become Partner
              </Link>
            </>
          )}

          <button
            type="button"
            onClick={() => {
              setMenuOpen((open) => {
                const next = !open;
                if (!next) setMobileExpanded(null);
                return next;
              });
            }}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/10 text-gray-100 transition-all duration-200 active:scale-95 hover:border-[#C9956B] hover:bg-[#C9956B]/20 hover:text-white lg:hidden"
          >
            {menuOpen ? <X size={15} /> : <Menu size={15} />}
          </button>
        </div>
      </div>

      {/* Modern React Mobile Dropdown (Auto-closes on scroll) */}
      {menuOpen && (
        <div className="mt-1.5 rounded-2xl border border-white/15 bg-[#23282F]/95 px-3 pb-3 pt-2.5 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-200 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isChildActive = item.children?.some(
                (child) => pathname === child.href
              );
              const isSelfActive = item.href ? pathname === item.href : false;
              const isActive = isSelfActive || isChildActive;
              const isExpanded = mobileExpanded === item.label || isChildActive;

              if (!hasChildren && item.href) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeMenu}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2 text-[11px] font-semibold uppercase tracking-wider transition-all duration-200 active:scale-[0.99] ${
                      isActive
                        ? "border-[#C9956B]/40 bg-[#C9956B]/15 text-[#C9956B]"
                        : "border-transparent text-gray-200 hover:border-white/10 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.soon && <SoonTag />}
                  </Link>
                );
              }

              return (
                <div
                  key={item.label}
                  className={`rounded-xl border transition-colors duration-200 ${
                    isActive
                      ? "border-[#C9956B]/30 bg-white/[0.04]"
                      : "border-white/5 bg-white/[0.02]"
                  }`}
                >
                  <div className="flex items-center justify-between px-3 py-2">
                    {item.href ? (
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider transition ${
                          isActive ? "text-[#C9956B]" : "text-gray-200 hover:text-white"
                        }`}
                      >
                        <span>{item.label}</span>
                        {item.soon && <SoonTag />}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => toggleMobileGroup(item.label)}
                        className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider transition ${
                          isActive ? "text-[#C9956B]" : "text-gray-200 hover:text-white"
                        }`}
                      >
                        <span>{item.label}</span>
                        {item.soon && <SoonTag />}
                      </button>
                    )}

                    <button
                      type="button"
                      aria-label={`Toggle ${item.label}`}
                      onClick={() => toggleMobileGroup(item.label)}
                      className="flex h-6 w-6 items-center justify-center rounded-lg text-gray-300 transition hover:bg-white/10 hover:text-[#C9956B]"
                    >
                      <ChevronDown
                        size={13}
                        className={`transition-transform duration-200 ${
                          isExpanded ? "rotate-180 text-[#C9956B]" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="flex flex-col gap-0.5 border-t border-white/10 px-2 py-1.5 animate-in fade-in duration-150">
                      {item.children?.map((child) => {
                        const childActive = pathname === child.href;
                        return (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={closeMenu}
                            className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-all duration-150 ${
                              childActive
                                ? "bg-[#C9956B]/20 text-[#C9956B]"
                                : "text-gray-300 hover:translate-x-0.5 hover:bg-white/5 hover:text-white"
                            }`}
                          >
                            <span>{child.label}</span>
                            {child.soon && <SoonTag />}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="my-1 border-t border-white/10" />

            <Link
              href="/favorites"
              onClick={closeMenu}
              className={`flex items-center justify-between rounded-xl px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider transition ${
                pathname === "/favorites"
                  ? "bg-[#C9956B]/15 text-[#C9956B]"
                  : "text-gray-200 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span>Saved Stays</span>
              <Heart size={12} className="text-[#C9956B]" />
            </Link>

            {profile && (
              <Link
                href={getDashboardRoute()}
                onClick={closeMenu}
                className="flex items-center justify-between rounded-xl px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-gray-200 transition hover:bg-white/5 hover:text-white"
              >
                <span>Dashboard</span>
                <LayoutDashboard size={12} className="text-[#C9956B]" />
              </Link>
            )}

            {!profile && !loadingAuth && (
              <div className="mt-1 flex flex-col gap-1.5 border-t border-white/10 pt-2">
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-center text-[11px] font-semibold uppercase tracking-wider text-white transition hover:border-[#C9956B]/60 hover:bg-white/10"
                >
                  Sign In
                </Link>
                <Link
                  href={ROUTES.PARTNER}
                  onClick={closeMenu}
                  className="rounded-full bg-[#C9956B] px-3 py-1.5 text-center text-[11px] font-semibold uppercase tracking-wider text-white shadow-sm transition hover:bg-[#B8865E] active:scale-[0.99]"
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
                className="mt-1 flex items-center justify-between rounded-xl px-3 py-1.5 text-left text-[11px] font-semibold uppercase tracking-wider text-red-400 transition hover:bg-red-500/10"
              >
                <span>Sign Out</span>
                <LogOut size={12} />
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}