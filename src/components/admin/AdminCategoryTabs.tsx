"use client";

import Link from "next/link";
import {
  Building2,
  Car,
  Coins,
  Compass,
  PartyPopper,
  Plane,
  Tent,
} from "lucide-react";

type AdminCategoryTabsProps = {
  activeTab: string;
};

export default function AdminCategoryTabs({ activeTab }: AdminCategoryTabsProps) {
  const tabs = [
    {
      id: "apartments",
      label: "Listings & Stays",
      icon: Building2,
      href: "/admin?tab=apartments",
    },
    {
      id: "camps",
      label: "Desert Camps",
      icon: Tent,
      href: "/admin?tab=camps",
    },
    {
      id: "cars",
      label: "Car Rentals",
      icon: Car,
      href: "/admin?tab=cars",
    },
    {
      id: "tours",
      label: "Experiences & Tours",
      icon: Compass,
      href: "/admin?tab=tours",
    },
    {
      id: "events",
      label: "Gala & Events",
      icon: PartyPopper,
      href: "/admin?tab=events",
    },
    {
      id: "transport",
      label: "Airport Transport",
      icon: Plane,
      href: "/admin?tab=transport",
    },
    {
      id: "commissions",
      label: "Commissions",
      icon: Coins,
      href: "/admin?tab=commissions",
    },
  ];

  return (
    <div className="flex items-center gap-2.5 border-b border-[#ECE7DE] pb-3.5 overflow-x-auto">
      {tabs.map((tab) => {
        const IconComponent = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <Link
            key={tab.id}
            href={tab.href}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all whitespace-nowrap shadow-2xs ${
              isActive
                ? "bg-[#0F3040] text-white shadow-sm ring-2 ring-[#C9956B]/50"
                : "bg-white text-[#0F3040]/70 border border-[#ECE7DE] hover:border-[#C9956B] hover:text-[#0F3040]"
            }`}
          >
            <IconComponent
              size={15}
              className={isActive ? "text-[#C9956B]" : "text-[#0F3040]/50"}
            />
            <span>{tab.label}</span>
          </Link>
        );
      })}
    </div>
  );
}