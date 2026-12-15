"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Building2,
  Car,
  Tent,
  Compass,
  Calendar,
  Navigation,
  LayoutGrid,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  Edit3,
} from "lucide-react";

import ListingCard from "@/components/listing/ListingCard";
import type { ListingItem } from "@/lib/listing-adapters";

interface AdminListingsTabsProps {
  items: ListingItem[];
}

function normalizeType(rawType?: string): string {
  if (!rawType) return "other";
  const t = rawType.toLowerCase().trim();
  if (t === "apartment" || t === "apartments") return "apartment";
  if (t === "car" || t === "cars") return "car";
  if (t === "transfer" || t === "transfers") return "transfer";
  if (t === "camp" || t === "camps") return "camp";
  if (t === "tour" || t === "tours") return "tour";
  if (t === "event" || t === "events") return "event";
  return t;
}

export default function AdminListingsTabs({ items }: AdminListingsTabsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: items.length,
      apartment: 0,
      car: 0,
      transfer: 0,
      camp: 0,
      tour: 0,
      event: 0,
    };

    items.forEach((item) => {
      const type = normalizeType(item.type);
      if (counts[type] !== undefined) {
        counts[type] += 1;
      }
    });

    return counts;
  }, [items]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "all") return items;
    return items.filter(
      (item) => normalizeType(item.type) === selectedCategory
    );
  }, [items, selectedCategory]);

  const categories = [
    { id: "all", label: "All Listings", icon: LayoutGrid, count: categoryCounts.all },
    { id: "apartment", label: "Apartments", icon: Building2, count: categoryCounts.apartment },
    { id: "car", label: "Cars", icon: Car, count: categoryCounts.car },
    { id: "transfer", label: "Transfers", icon: Navigation, count: categoryCounts.transfer },
    { id: "camp", label: "Camps", icon: Tent, count: categoryCounts.camp },
    { id: "tour", label: "Tours", icon: Compass, count: categoryCounts.tour },
    { id: "event", label: "Events", icon: Calendar, count: categoryCounts.event },
  ];

  return (
    <div className="space-y-6">
      {/* FILTER TABS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#ECE7DE] scrollbar-none">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = selectedCategory === cat.id;

          if (cat.id !== "all" && cat.count === 0) return null;

          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                isActive
                  ? "bg-[#0F3040] text-white shadow-md"
                  : "bg-white text-[#525B64] border border-[#ECE7DE] hover:border-[#C9956B] hover:bg-[#FAF8F5]"
              }`}
            >
              <Icon size={15} className={isActive ? "text-[#D8B67A]" : "text-[#C9956B]"} />
              <span>{cat.label}</span>
              <span
                className={`ml-1 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-[#FAF8F5] text-[#8C7A6B] border border-[#ECE7DE]"
                }`}
              >
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* GRID DISPLAY */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#ECE7DE] bg-[#FAF8F5] p-12 text-center text-sm font-medium text-gray-500">
          No listings found in this category.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const status = item.status ?? "pending";
            const isPublished = item.is_published ?? false;

            return (
              <div
                key={item.id}
                className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#ECE7DE] bg-white shadow-xs transition-all hover:-translate-y-1 hover:shadow-md"
              >
                {/* STATUS BADGE */}
                <div className="absolute top-4 right-4 z-10">
                  {status === "approved" || isPublished ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-bold text-white shadow-xs">
                      <CheckCircle2 size={12} /> Approved
                    </span>
                  ) : status === "rejected" ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-500 px-3 py-1 text-[11px] font-bold text-white shadow-xs">
                      <XCircle size={12} /> Rejected
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-3 py-1 text-[11px] font-bold text-white shadow-xs animate-pulse">
                      <Clock size={12} /> Pending Review
                    </span>
                  )}
                </div>

                <div className="p-2 flex-1">
                  <ListingCard item={item} />
                </div>

                {/* ACTIONS */}
                <div className="flex items-center justify-between border-t border-[#ECE7DE] bg-[#FAF8F5] px-4 py-3">
                  <span className="text-[10px] font-extrabold uppercase text-[#C9956B]">
                    Sahara Touch
                  </span>
                  <div className="flex items-center gap-2">
                    {item.href && (
                      <Link
                        href={item.href}
                        target="_blank"
                        className="rounded-lg border border-[#ECE7DE] bg-white p-2 text-xs font-bold text-[#0F3040] hover:border-[#C9956B]"
                      >
                        <Eye size={14} />
                      </Link>
                    )}
                    <Link
                      href={`/admin/listings/${item.id}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#0F3040] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#164258]"
                    >
                      <Edit3 size={13} />
                      <span>Review</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}