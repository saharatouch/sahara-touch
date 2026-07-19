"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  isPartnerNavigationItemActive,
  partnerNavigation,
} from "./partner-navigation";

export default function PartnerMobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="mb-6 lg:hidden">
      <div className="flex items-center justify-between rounded-2xl border bg-white p-3 shadow-sm">
        <p className="px-2 text-sm font-semibold">Partner workspace</p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-expanded={isOpen}
          aria-controls="partner-mobile-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X /> : <Menu />}
          Menu
        </Button>
      </div>

      {isOpen ? (
        <nav
          id="partner-mobile-navigation"
          aria-label="Partner navigation"
          className="mt-2 rounded-2xl border bg-white p-2 shadow-sm"
        >
          {partnerNavigation.map((item) => {
            const Icon = item.icon;
            const isActive = isPartnerNavigationItemActive(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-[#C9A96E] text-white"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="size-4" aria-hidden />
                {item.label}
              </Link>
            );
          })}
        </nav>
      ) : null}
    </div>
  );
}
