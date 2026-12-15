"use client";

import { useState } from "react";
import AdminListingCard from "./AdminListingCard";

interface AdminTabbedViewProps {
  pendingListings: any[];
  activeListings: any[];
  rejectedListings?: any[];
}

export default function AdminTabbedView({
  pendingListings = [],
  activeListings = [],
  rejectedListings = [],
}: AdminTabbedViewProps) {
  // 1️⃣ التبويب الافتراضي أصبح "active" بدلاً من "pending"
  const [activeTab, setActiveTab] = useState<"active" | "pending" | "rejected">("active");

  const currentListings =
    activeTab === "active"
      ? activeListings
      : activeTab === "pending"
      ? pendingListings
      : rejectedListings;

  return (
    <div className="space-y-6">
      {/* TABS NAVIGATION */}
      <div className="flex items-center gap-3 border-b border-[#ECE7DE] pb-3 overflow-x-auto">
        {/* 1. ACTIVE LISTINGS */}
        <button
          onClick={() => setActiveTab("active")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "active"
              ? "bg-[#0F3040] text-white shadow-md ring-2 ring-[#C9956B]"
              : "bg-white text-gray-600 border border-[#ECE7DE] hover:border-[#C9956B]"
          }`}
        >
          <span>Active Listings</span>
          <span className="bg-[#C9956B] text-white px-2 py-0.5 rounded-full text-[10px] font-extrabold">
            {activeListings.length}
          </span>
        </button>

        {/* 2. PENDING MODERATION */}
        <button
          onClick={() => setActiveTab("pending")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "pending"
              ? "bg-[#0F3040] text-white shadow-md ring-2 ring-[#C9956B]"
              : "bg-white text-gray-600 border border-[#ECE7DE] hover:border-[#C9956B]"
          }`}
        >
          <span>Pending Moderation</span>
          <span className="bg-[#0F3040]/10 text-[#0F3040] px-2 py-0.5 rounded-full text-[10px] font-extrabold">
            {pendingListings.length}
          </span>
        </button>

        {/* 3. REJECTED */}
        <button
          onClick={() => setActiveTab("rejected")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "rejected"
              ? "bg-rose-700 text-white shadow-md ring-2 ring-rose-400"
              : "bg-white text-rose-700 border border-rose-200 hover:bg-rose-50"
          }`}
        >
          <span>Rejected</span>
          <span className="bg-rose-200 text-rose-800 px-2 py-0.5 rounded-full text-[10px] font-extrabold">
            {rejectedListings.length}
          </span>
        </button>
      </div>

      {/* LISTINGS GRID */}
      {currentListings.length === 0 ? (
        <div className="p-12 text-center border border-dashed border-[#ECE7DE] bg-[#FAF8F5] rounded-2xl">
          <p className="text-gray-500 text-sm font-medium">No listings found in this section.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {currentListings.map((item) => (
            <AdminListingCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}