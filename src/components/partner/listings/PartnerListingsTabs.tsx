"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Edit3,
  Sparkles,
  Eye,
  Clock,
  CheckCircle2,
  XCircle,
  Building2,
  Car,
  Tent,
  Compass,
  Calendar,
  Navigation,
  LayoutGrid,
} from "lucide-react";

import ListingCard from "@/components/listing/ListingCard";
import DeleteListingButton from "@/components/partner/listings/DeleteListingButton";

interface ListingItem {
  id: string;
  title: string;
  type?: string;
  status?: string;
  is_published?: boolean;
  href?: string;
  [key: string]: any;
}

interface PartnerListingsTabsProps {
  items: ListingItem[];
}

// دالة لتوحيد أنواع الفئات (Handling plural vs singular)
function normalizeType(rawType?: string): string {
  if (!rawType) return "other";
  const t = rawType.toLowerCase().trim();
  if (t === "apartment" || t === "apartments") return "apartment";
  if (t === "car" || t === "cars") return "car";
  if (t === "transfer" || t === "transfers" || t === "transport") return "transfer";
  if (t === "camp" || t === "camps") return "camp";
  if (t === "tour" || t === "tours" || t === "excursion" || t === "excursions") return "tour";
  if (t === "event" || t === "events") return "event";
  return t;
}

export default function PartnerListingsTabs({ items }: PartnerListingsTabsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // 1. حساب عدد العناصر لكل فئة من الفئات الـ 6 المحددة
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

  // 2. تصفية العناصر حسب الفئة المختارة
  const filteredItems = useMemo(() => {
    if (selectedCategory === "all") return items;
    return items.filter(
      (item) => normalizeType(item.type) === selectedCategory
    );
  }, [items, selectedCategory]);

  // تعريف الفئات الـ 6 المحددة بوضوح
  const categories = [
    { id: "all", label: "All Listings", icon: LayoutGrid, count: categoryCounts.all },
    { id: "apartment", label: "Apartments", icon: Building2, count: categoryCounts.apartment },
    { id: "car", label: "Cars", icon: Car, count: categoryCounts.car },
    { id: "transfer", label: "Transfers", icon: Navigation, count: categoryCounts.transfer },
    { id: "camp", label: "Desert Camps", icon: Tent, count: categoryCounts.camp },
    { id: "tour", label: "Tours & Excursions", icon: Compass, count: categoryCounts.tour },
    { id: "event", label: "Events", icon: Calendar, count: categoryCounts.event },
  ];

  return (
    <div className="space-y-6">
      {/* FILTER TABS BAR */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-1 scrollbar-none border-b border-[#ECE7DE]">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = selectedCategory === cat.id;

          // إخفاء الفئة إذا لم يكن بها أي عنصر (باستثناء الكل "All Listings")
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

      {/* LISTINGS GRID */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl sm:rounded-3xl border border-dashed border-[#ECE7DE] bg-[#FAF8F5]/50 p-12 text-center text-sm font-medium text-gray-500">
          No listings found in this category.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const status = item.status ?? "pending";
            const isPublished = item.is_published ?? false;
            const itemType = normalizeType(item.type);

            return (
              <div
                key={item.id}
                className="relative flex flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border border-[#ECE7DE] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                {/* STATUS BADGE OVERLAY */}
                <div className="absolute top-4 right-4 z-10">
                  {status === "approved" || isPublished ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/90 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                      <CheckCircle2 size={13} />
                      <span>Approved</span>
                    </span>
                  ) : status === "rejected" ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/90 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                      <XCircle size={13} />
                      <span>Rejected</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/95 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-white shadow-sm animate-pulse">
                      <Clock size={13} />
                      <span>Pending Review</span>
                    </span>
                  )}
                </div>

                {/* LISTING CARD */}
                <div className="flex-1 p-2">
                  <ListingCard item={item} />
                </div>

                {/* ACTIONS BAR */}
                <div className="flex items-center justify-between border-t border-[#ECE7DE] bg-[#FAF8F5] px-4 py-3">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#C9956B] flex items-center gap-1.5">
                    <Sparkles size={12} />
                    <span>Sahara Touch</span>
                  </span>

                  <div className="flex items-center gap-1.5">
                    {/* PREVIEW BUTTON */}
                    <Link
                      href={item.href || `/${itemType}s/${item.id}`}
                      target="_blank"
                      title="Preview Listing"
                      className="inline-flex items-center justify-center rounded-xl border border-[#ECE7DE] bg-white p-2 text-xs font-bold text-[#0F3040] shadow-2xs transition-all hover:border-[#C9956B] hover:bg-[#FAF8F5]"
                    >
                      <Eye size={14} className="text-[#0F3040]" />
                    </Link>

                    {/* EDIT BUTTON */}
                    <Link
                      href={`/partner/listings/${item.id}/edit`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#ECE7DE] bg-white px-3 py-1.5 text-xs font-bold text-[#16191D] shadow-2xs transition-all hover:border-[#C9956B] hover:bg-[#FAF8F5]"
                    >
                      <Edit3 size={13} className="text-[#C9956B]" />
                      <span>Edit</span>
                    </Link>

                    {/* DELETE BUTTON */}
                    <DeleteListingButton
                      listingId={item.id}
                      listingTitle={item.title}
                    />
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