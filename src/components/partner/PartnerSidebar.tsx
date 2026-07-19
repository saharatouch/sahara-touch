"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import {
  isPartnerNavigationItemActive,
  partnerNavigation,
} from "./partner-navigation";

export default function PartnerSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden h-fit rounded-2xl border bg-white p-4 shadow-sm lg:sticky lg:top-24 lg:block">
      <div className="border-b border-border px-3 pb-4">
        <p className="text-xs font-semibold tracking-[0.16em] text-[#9A6B3F] uppercase">
          Sahara Touch
        </p>
        <h2 className="mt-1 text-lg font-semibold">Partner workspace</h2>
      </div>

      <nav className="mt-4 space-y-1" aria-label="Partner navigation">
        {partnerNavigation.map((link) => {
          const Icon = link.icon;
          const active = isPartnerNavigationItemActive(pathname, link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors",
                active
                  ? "bg-[#C9A96E] text-white"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="size-4" aria-hidden />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
