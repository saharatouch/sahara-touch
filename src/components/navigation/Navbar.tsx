"use client"
import AuthButtons from "@/components/navigation/AuthButtons";
import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

import STContainer from "@/components/shared/STContainer"
import STLogo from "@/components/shared/STLogo"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Apartments", href: "/apartments" },
  { label: "Cars", href: "/cars" },
  { label: "Events", href: "/events" },
  { label: "Camps", href: "/camps" },
  { label: "Transport", href: "/transport" },
  { label: "My Bookings", href: "/bookings" },
] as const;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-white/80 shadow-sm backdrop-blur-md">
      <STContainer>
        <nav className="flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="shrink-0"
            onClick={() => setMobileOpen(false)}
          >
            <STLogo />
          </Link>

          <ul className="hidden items-center gap-6 lg:gap-8 md:flex">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
<div className="flex items-center gap-2">
  <AuthButtons />

  <Button
    variant="ghost"
    size="icon-sm"
    className="md:hidden"
    aria-label={mobileOpen ? "Close menu" : "Open menu"}
    aria-expanded={mobileOpen}
    onClick={() => setMobileOpen((open) => !open)}
  >
    {mobileOpen ? <X /> : <Menu />}
  </Button>
</div>
        </nav>

        <div
          className={cn(
            "overflow-hidden border-t border-border/60 transition-all md:hidden",
            mobileOpen ? "max-h-96 pb-4 opacity-100" : "max-h-0 opacity-0"
          )}
        >
          <ul className="flex flex-col gap-1 pt-2">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="block rounded-lg px-2 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  onClick={() => setMobileOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-3 border-t border-border/60 pt-3">
            <Button size="sm" className="w-full">
              Login
            </Button>
          </div>
        </div>
      </STContainer>
    </header>
  )
}
