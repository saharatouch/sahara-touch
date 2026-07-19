import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  CalendarDays,
  LayoutDashboard,
  List,
  Settings,
} from "lucide-react";

export type PartnerNavigationItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const partnerNavigation: PartnerNavigationItem[] = [
  { label: "Dashboard", href: "/partner/dashboard", icon: LayoutDashboard },
  { label: "My Listings", href: "/partner/listings", icon: List },
  { label: "Bookings", href: "/partner/bookings", icon: CalendarDays },
  { label: "Analytics", href: "/partner/analytics", icon: BarChart3 },
  { label: "Settings", href: "/partner/settings", icon: Settings },
];

export function isPartnerNavigationItemActive(pathname: string, href: string) {
  return pathname === href ||
    (href === "/partner/listings" && pathname.startsWith(`${href}/`));
}
